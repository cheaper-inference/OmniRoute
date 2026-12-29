# 🗜️ Prompt Compression Guide — OmniRoute (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> 対象となるコンテキストを自動的に圧縮し、15～95%削減します。概要については、[README の「Compression」セクション](../README.md#%EF%B8%8F-prompt-compression--save-15-95-eligible-tokens-automatically)を参照してください。

## 概要

OmniRoute は、リクエストが上流プロバイダーに到達する**前に**プロアクティブに実行される、モジュール式のプロンプト圧縮パイプラインを実装しています。つまり、ワークフローを変更することなく、透過的にトークンを節約できます。

```
クライアントリクエスト
  → 圧縮戦略セレクター
    → コンボによるオーバーライド？ → コンボ設定を使用
    → 自動トリガーのしきい値？ → 自動モードを使用
    → デフォルトモード？ → グローバル設定を使用
    → オフ？ → 圧縮をスキップ
  → 選択された圧縮モード
    → オフ：圧縮なし
    → Lite：安全な空白・書式のクリーンアップ（約15%）
    → Standard：片言化による冗長表現の削除（約30%）
    → Aggressive：履歴の経過時間に応じた処理＋要約（約50%）
    → Ultra：ヒューリスティックな枝刈り＋コードブロックの間引き（約75%）
    → RTK：コマンドを認識したターミナル／ツール出力のフィルタリング（上流で60～90%の範囲）
    → Stacked：順序付けされたマルチエンジンパイプライン。通常は RTK の後に Caveman（対象範囲で78～95%）
  → 圧縮済みリクエスト → プロバイダー
```

---

## 圧縮モード

### オフ

圧縮は適用されません。すべてのメッセージは変更されずに通過します。

### Lite モード（約15%削減、1ms未満のレイテンシ）

最も安全なモード — 書式をクリーンアップします。ツール結果の切り詰めは非可逆であるため、デフォルトのパス（`allow-lossy`、`engine:lite`、または名前付きコンボによるオプトインがない場合）は、`compressToolResults: false` を使用して Lite で実行されます。これにより、以前のツール結果は変更されずにプロバイダーへ渡されます。

| 手法                     | 説明                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `collapseWhitespace`     | 連続する空行と末尾のスペースを結合します                                                   |
| `dedupSystemPrompt`      | 重複するシステムメッセージを削除します                                                     |
| `compressToolResults`    | 以前のツール結果を Lite の上限まで切り詰めます（非可逆: リクエストによるオプトイン時のみ） |
| `removeRedundantContent` | 繰り返される指示を削除します                                                               |
| `replaceImageUrls`       | base64 画像データ URI を短縮します                                                         |

**最適な用途:** 常時利用、安全性が重要なワークフロー。

### Standard モード（約30%削減）

[Caveman](https://github.com/JuliusBrussee/caveman) に着想を得ており、意味を維持しながら不要語や冗長な表現を削除します。

- 不要語を削除します（"please"、"I think"、"basically"、"actually"）
- 冗長な表現を簡潔にします（"in order to" → "to"、"as a result of" → "because"）
- 丁寧な婉曲表現を削除します（"Would you mind..."、"If you could possibly..."）
- コーディングプロンプト向けに調整された30以上の正規表現ルール

**最適な用途:** 日常的なコーディングワークフロー、コストを重視するチーム。

### Aggressive モード（約50%削減）

長時間のセッション向けのスマートな履歴管理です。

- **メッセージの経年化** — 古いメッセージほど段階的に圧縮されます
- **ツール結果の圧縮** — 長いツール出力を切り詰めるか省略します（先頭/末尾の行、マッチ行のフィルタリング、JSON キーの圧縮）
- **構造整合性ガード** — `tool_use` と `tool_result` のペアが整合した状態を維持します
- **コンテキストウィンドウの認識** — モデルごとのトークン上限を尊重します

**最適な用途:** 長時間のデバッグセッション、大規模なコードベース。

### Ultra モード（約75%削減）

トークンが重要となるシナリオ向けの最大圧縮です。

- **ヒューリスティックな枝刈り** — スコアベースで文章のトークンを削減します
- **構造の維持** — フェンス付きコードブロック、インラインコード、URL、識別子は墓標化して再構成し、逐語的に維持します。削除されることはありません
- **オプションの SLM ティア** — 設定時には、小規模なローカルモデルで枝刈りを調整できます
- Aggressive モードとは独立しており、メッセージの経年化、ツール結果の圧縮、フォールバック要約は実行しません（SLM ティアの障害のみ、Aggressive を経由するフォールバックパスに切り替えられます）

**最適な用途:** コンテキスト制限に繰り返し達している場合。

### RTK モード（上流側の範囲で60〜90%）

RTK モードは、コーディングエージェントのセッションに現れる冗長なツール出力向けに最適化されています。

- `git status`、`git diff`、`git log`、テストランナー、TypeScript/Vite/Webpack のビルド、ESLint/Biome/Prettier、npm の監査/インストール、Docker ログ、インフラ出力、一般的なシェル出力などのコマンド/出力クラスを検出します
- `open-sse/services/compression/engines/rtk/filters/` の JSON フィルターパックを適用します
- プロジェクトまたはグローバルの `filters.toml` ファイルから RTK TOML スキーマ v1 のフィルターをインポートし、インラインテストによる検証とプロジェクトファイルの信頼ゲーティングを行います
- インライン検証サンプル付きの組み込みフィルターを56個提供します
- ANSI 制御シーケンス、プログレスバー、重複行、アクションにつながらないノイズを削除します
- 失敗、エラー、警告、変更されたファイル、概要、長い出力の末尾を保持します
- 信頼ゲート付きのプロジェクトフィルター、グローバルフィルター、オプションの伏字化済み生出力リカバリに対応します

**最適な用途:** シェル、ビルド、テスト、git、grep、ファイル出力のトランスクリプトを含むエージェントセッション。

### Stacked モード（対象範囲で78〜95%）

Stacked モードは、複数の圧縮エンジンを決定的な順序で実行します。デフォルトのパイプラインは次のとおりです。

```txt
RTK -> Caveman
```

この順序により、まずターミナル/ツール出力をコンパクトにし、その後、残った自然言語のプロンプトに Caveman の意味的な簡潔化を適用します。Stacked パイプラインは、グローバルに、またはルーティングコンボに割り当てられた圧縮コンボを通じて設定できます。

**最適な用途:** 大量のツールログと、人間による指示またはアシスタントの要約が混在するコンテキスト。

## アップストリームの削減率計算

OmniRoute は、圧縮による削減効果を、アップストリームプロジェクトのベンチマークと
OmniRoute 独自のエンジン構成という2つの情報源に基づいて文書化しています。

| 情報源  | ここで使用するアップストリーム README の数値                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------------ |
| Caveman | 出力トークンを `~75%` 削減、ベンチマークでの平均出力削減率 `65%`、範囲 `22-87%`、入力圧縮ツールでは `~46%`         |
| RTK     | コマンド出力を `60-90%` 削減。サンプルセッションでは `~118,000 -> ~23,900` トークン、つまり `79.7%` 削減（`~80%`） |

ツール／コンテキストのペイロードが重複する場合、デフォルトの OmniRoute コンボではエンジンを次の順序で重ねます。

```txt
RTK -> Caveman
```

合計削減率は加算ではなく、乗算で求めます。

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

この `78-95%` という数値は、RTK と Caveman の両方が同じ入力／コンテキストのペイロードを削減できる場合に適用されます。
Caveman のレスポンス出力モードは別機能です。有効にした場合は、Caveman 独自の出力削減率（平均 `65%`、
代表値 `~75%`、範囲 `22-87%`）を使用してください。請求額全体の削減率は、プロンプトと出力の構成比によって異なります。

### 「対象になる」の実際の意味

15-95% という代表的な範囲は実際のものですが、適用されるのは、繰り返される
エラー行、同じ警告を大量に出力するビルドログ、過大な `grep`／ファイル読み取りダンプなど、**冗長または過度に詳細な**
コンテンツだけです。すべてのリクエストでこれほど削減されるという意味では
**ありません**。

実測で検証済みです（`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`）。同一の
エラー行を300行含む Anthropic 形式の `tool_result` ブロックに対して `stacked`（RTK + Caveman）を
実行したところ、**トークンを 95.93% 削減／文字数を 96.26% 削減**でき、提示された範囲内に
十分収まりました。しかし、通常の非冗長なツール出力（整理された `grep` の一致結果一覧、
短いファイル読み取り、通常の会話テキスト）に対して同じパイプラインを実行すると、正しく
**ほぼゼロの削減率**になります。これは、除去できる反復がなく、`validateCompression()`（`validation.ts`）が、
コードブロック、URL、見出し、バージョン、または ALL-CAPS の定数識別子を削除または変更する
書き換えを許可しないためです。

これはバグではなく、想定された安全な動作です。主に整理されたファイルを読み取ったり grep したりするコーディングセッションでは、
圧縮を完全に有効にしていても全体の削減率は控えめになります。一方、失敗を繰り返す
ループや冗長な出力を行うリンターに遭遇するセッションでは、そのトラフィックに対して 78-95% の範囲全体の
削減効果が得られます。単一セッションの総削減率が低いことだけを根拠に、圧縮の設定ミスだと判断しないでください。
まず、元のツール出力が実際に冗長だったかどうかを確認してください。

---

## トークン削減の可視化

```
圧縮なし:               LLM に送信されるトークンは 47K
Lite:                    送信されるトークンは 40K          （15% 削減 — 安全、常時有効）
Standard:                送信されるトークンは 33K          （30% 削減 — caveman-speak ルール）
Aggressive:              送信されるトークンは 24K          （50% 削減 — エージング + 要約）
Ultra:                   送信されるトークンは 12K          （75% 削減 — ヒューリスティックな枝刈り）
RTK:                     送信されるトークンは 19K-5K       （コマンド／ツール出力を 60-90% 削減）
Stacked:                 送信されるトークンは 10K-2.5K     （対象となる RTK+Caveman の範囲で 78-95% 削減）
```

---

## 設定

### ダッシュボード

`Dashboard → Context & Cache` に移動します。

- **Caveman** — モード選択、言語パック、プレビュー、グローバルデフォルト
- **RTK** — コマンドフィルターのプレビュー、RTK の安全設定、フィルターカタログ
- **Compression Combos** — ルーティングコンボに割り当てる名前付きエンジンパイプライン
- **Auto-Trigger Threshold** — トークン数がしきい値を超えたときに圧縮を自動的に有効化

### コンボごとのオーバーライド

`Dashboard → Context & Cache → Compression Combos` で、ルーティング
コンボに圧縮コンボを割り当てます。

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

これにより、有料サブスクリプションではライトモードを維持しながら、無料／コーディングプロバイダーで
スタックされた圧縮を使用できます。

この「コンボごとのオーバーライド」割り当ては、**ルーティングコンボの圧縮モード**
オーバーライド（Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — フィールドのスキーマでは
`rtk`、`stacked`、`omniglyph` も受け付けます）とは別の制御です。このオーバーライドは名前付きの
圧縮コンボパイプラインを選択するものではなく、`resolveCompressionPlan` が参照する
`compressionMode` フィールドを設定するだけです。これはコンボカード（`Dashboard → Combos`）で設定できるほか、
#6760 以降は、上記で説明したパイプライン割り当てチェックボックスのすぐ隣にある
`Dashboard → Context & Cache → Compression Combos` の「ルーティングに割り当て」リストで、ルーティングコンボごとに設定できます。
どちらの画面で設定しても、同じ `PUT /api/combos/{id}` エンドポイントを通じて永続化されます。

### リクエストごとのオーバーライド

`x-omniroute-compression` リクエストヘッダーを送信すると、単一のリクエストに対する圧縮プランを
オーバーライドできます。これは最も優先度が高く、ルーティングコンボのオーバーライド、アクティブなプロファイル、
自動トリガー、パネルの Default よりも優先されます。不明な値は無視されます（リクエストが拒否されることはありません）。
また、グローバルマスタースイッチがすべてを制御するため、圧縮がグローバルにオフの場合、ヘッダーでオンにすることはできません。値は次のとおりです。

| Value         | Effect                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `off`         | このリクエストでは圧縮しません。                                                                                         |
| `default`     | パネルから導出された Default プロファイル（アクティブなプロファイルは無視します）。ロッシーエンジンはオフのままです。    |
| `safe`        | ヘッダーを省略した場合と同じです。                                                                                       |
| `allow-lossy` | サマリー、関連性フィルター、スタイルの書き換えを含む、このリクエストのオペレータープランを維持します。                   |
| `engine:<id>` | 有効化されている場合に単一のエンジンを使用します。例：`engine:rtk`。このエンジンに対するリクエストごとのオプトインです。 |
| `<combo>`     | 名前で最初に大文字と小文字を区別せずに照合し、次に ID で照合する名前付きコンボです。                                     |

`allow-lossy`、`engine:<id>`、または名前付きコンボが指定されていない場合、ロッシーエンジンは適用されません。ロッシーな
Default、自動トリガー、またはルーティングオーバーライドがダウングレードされた場合、OmniRoute は設定済みの
スタックパイプラインから認識されたロスレスステップを、設定された順序で維持します。設定済みのロスレスステップが
1 つも残らない場合にのみ、`session-dedup → lite` にフォールバックします。

設定パネルの **Effective pipeline** プレビューには、通常の保存時プランが表示されます。自動トリガーを実行できる場合は、
同じプレビューに条件付きの有効なパイプラインも表示されるため、パネルとヘッダーなしのランタイム解決の整合性が保たれます。

適用されたプランは、`X-OmniRoute-Compression: <mode>; source=<source>` レスポンスヘッダーに返されます。
ここで `<source>` は `request-header`、`routing-override`、`active-profile`、`auto-trigger`、`default`、`off` のいずれかです。

### API

```bash
# 圧縮設定を取得
curl http://localhost:20128/api/settings/compression

# 圧縮設定を更新
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"defaultMode":"stacked","autoTriggerMode":"stacked","autoTriggerTokens":32000}'

# 特定の RTK/stacked ペイロードをプレビュー
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# RTK フィルターパックを一覧表示
curl http://localhost:20128/api/context/rtk/filters

# オプションのコマンドメタデータを指定して RTK を直接テスト
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## 保護されるもの

圧縮エンジンは、以下を**常に保持します：**

- ✅ コードブロック（フェンス形式およびインライン）
- ✅ URLおよびファイルパス
- ✅ JSON構造および構造化データ
- ✅ 識別子および保護対象の技術トークン
- ✅ 数式
- ✅ ツール／関数呼び出しの定義
- ✅ システムプロンプト（liteモード）

RTKのraw-outputリカバリーは、何らかのデータが永続化される前に、一般的なAPIキー、bearerトークン、Slackトークン、AWSアクセスキー、パスワード、トークン、およびシークレットを編集して隠します。

---

## 圧縮統計

圧縮されたリクエストにはすべて、サーバーログに統計情報が含まれます。

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## フェーズ別ロードマップ

| フェーズ   | モード                                                                                                                                               | ステータス      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| フェーズ1  | Off、Lite                                                                                                                                            | ✅ リリース済み |
| フェーズ2  | Standard、Aggressive、Ultra                                                                                                                          | ✅ リリース済み |
| フェーズ3  | RTK、Stacked、Compression Combos                                                                                                                     | ✅ リリース済み |
| フェーズ4  | Output Styles、SLM-tier Ultra、evalハーネス                                                                                                          | ✅ リリース済み |
| フェーズ4C | 適応型コンテキスト予算（「ダイヤル」）— 計算エンジン + API（`PUT /api/settings/compression`の`contextBudget`）+ ダッシュボードのモード／ポリシー制御 | ✅ リリース済み |

---

## 謝辞

Standardモードの圧縮ルールは、**[JuliusBrussee](https://github.com/JuliusBrussee)**による**[Caveman](https://github.com/JuliusBrussee/caveman)**（⭐ 51K+）— 話題となった「少ないトークンで用が足りるのに、なぜ多くのトークンを使うのか」というプロジェクト — に着想を得ています。Cavemanは、出力トークンを`~75%`削減、ベンチマーク平均で出力を`65%`削減、出力の削減幅は`22-87%`、入力圧縮ツールでは`~46%`削減と報告しています。

RTKモードは、**[RTK AI](https://github.com/rtk-ai)**による**[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** — ターミナル、ビルド、テスト、git、およびツール出力のフィルタリングに対応する高性能なコマンド出力圧縮プロジェクト — に着想を得ています。RTKは`60-90%`の削減を報告しており、READMEのサンプルセッションでは`~80%`の削減が示されています。

---

## 高度な圧縮システム

上記で説明した 7 つのモード（このソースは `codex-responses` モードと
`omniglyph` モードも受け付けますが、このガイドでは扱いません）以外にも、以下のセクションでは
これらのモード内または併用して機能する機能を説明します。Tool Result Compression と Progressive Aging
は aggressive engine のステップ 1 と 2（Aggressive mode および
積み重ねられたパイプラインの `aggressive` ステップ）であり、Stacked Pipeline は Stacked mode の
実行方法です。Cache-Aware Compression は、圧縮が有効な間、キャッシュプロバイダー向けに
`aggressive` と `ultra` を `standard` にダウングレードします。また、Caveman Output Mode と Output Styles は、
デフォルトでは無効なオプトインのシステムプロンプト指示であり、リクエストを圧縮するのではなく
モデルの出力形式を調整します。

### Cache-Aware Compression

一部のプロバイダー（プロンプトキャッシュを使用する Anthropic など）は **プロンプトキャッシュ**を
サポートしています。これにより、プロンプトの一部をキャッシュしてコストとレイテンシを削減できます。
キャッシュが有効な場合、aggressive compression はキャッシュされているトークンを変更して
キャッシュを無効化するため、パフォーマンスを**悪化させる**可能性があります。

`cachingAware.ts` モジュールは、**キャッシュコンテキストを検出**し、
それに応じて**圧縮戦略を調整**することでこの問題を解決します。

#### 仕組み

1. **キャッシュコンテキストを検出** — リクエストボディで `cache_control` マーカーをスキャンします
2. **キャッシュプロバイダーを特定** — 対象プロバイダーがキャッシュをサポートしているか確認します
3. **戦略を調整** — キャッシュプロバイダー向けに `aggressive`/`ultra` を `standard` にダウングレードします
4. **システムプロンプトをスキップ** — システムプロンプトは通常キャッシュされるため、圧縮しません

戦略ヘルパーは `deterministicOnly` フラグも返しますが、プランビルダーが使用するのは
戦略のみです。現在、このフラグを下流で読み取る処理はありません。

#### コード例

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← キャッシュマーカー
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### 使用するタイミング

Cache-aware compression は**常に有効**であり、設定は必要ありません。圧縮が有効で、
対象プロバイダーがプロンプトキャッシュをサポートしている場合（Anthropic、OpenAI など）に
適用されます。明示的な `cache_control` マーカーは必須ではありません。キャッシュプロバイダーだけで
ダウングレードが発生し、マーカーだけでは発生しません（マーカーの検出は戦略の決定ではなく、
キャッシュのテレメトリーに使用されます）。

OpenRouter がキャッシュプロバイダーとして扱われるのは `anthropic/*` モデルの場合のみです。Claude Code のリクエストでは `cache_control` ブレークポイント（最大 4 個）が維持され、ガードによってプレフィックスが保護されます。一方、それ以外のすべての OpenRouter ファミリー（`openai/`、`google/`、`qwen/` など）は、引き続きストリップされ、ガードされません。

#### プレフィックスの安定性 (ローリング ブレークポイント)

プロバイダーは、キャッシュされたプレフィックスを、ブレークポイントが置かれている場所—ではなくコンテンツによって照合しますが、どのプレフィックスがキャッシュされるかはブレークポイントによって決定されます。**まったく**。クライアントがターンごとにブレークポイントを移動すると (Claudeコードは最後から 2 番目のメッセージをマークします)、マークされたブロック上で異なる動作をする変換により、マーカーが進むにつれて初期のメッセージが変化する本文が生成されます。その後、プロバイダーは、まだ—一致する最後のブレークポイントまでのみ一致し、通常はシステム プロンプト—と一致し、それ以降のすべてを再請求します。

したがって、圧縮は継続する必要があります。**コンテンツの純粋な機能**: `cache_control`はそのまま引き継がれるメタデータであり、ブロックをスキップする理由にはなりません。このルールはメッセージごとのエンジンをバインドします。 `session-dedup` (このセッションですでに送信されたコンテンツ)、 `read-lifecycle` (後のread/write同じパスに触れた後のみ)、およびプログレッシブ エージング (ターン距離) はメッセージ単独の関数ではないため、これらの ID は決定論的なメモ ホワイトリスト (`open-sse/services/compression/resultMemo.ts:59`) の外にあります。この理由により、 `open-sse/services/compression/engines/rtk/index.ts`マーク付き`tool_result`マークなしのものとまったく同じように圧縮します (回帰: `tests/unit/compression/rtk-cache-control-preserve.test.ts`)。また、ライブ ゾーン (`liveZone.ts`) は、凍結されたバイト安定プレフィックスを再利用し、現在のリクエストのマーカーのみをオーバーレイすることによって、同じルールを 1 レベル上に適用します。

### Progressive Aging

長い会話では多くのメッセージターンが蓄積されますが、古いターンほど関連性が低くなります。
`progressiveAging.ts` モジュールは、**ターン間の距離に応じてメッセージを劣化**させます
（距離は会話の末尾から測定します）。同梱されているデフォルト値
（`verbatim: 2, light: 2, moderate: 3`）では、次のように動作します。

- **直近 2 ターン（距離 ≤ 2）**: そのまま保持
- **距離 3**: Caveman 圧縮（フィラーを削除）
- **距離 4 以上**: アシスタントメッセージは要約され、ユーザーメッセージは最初の
  1 行に短縮され、120 文字に制限されます。それ以外のロールは変更されません。システムプロンプト、
  すでにエージングされたメッセージ、最新のユーザーメッセージは、距離に関係なく常にそのまま保持されます。
  完全に削除されるものはありません。同梱のデフォルト値では `light`
  と `verbatim` が同じであるため、`light` バンドには到達しません。

#### コード例

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... さらに 50 ターン ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // 直近 3 ターン: そのまま
  light: 8, // 距離 <= 8: 軽い圧縮
  moderate: 20, // 距離 <= 20: caveman 圧縮
  fullSummary: 5, // 型では必須だが、バンド分けコードでは読み取られない
  // 距離 > 20: 要約（アシスタント）/ 最初の行を保持（ユーザー）
});

// saved = 削減されたトークン数
```

#### 使用するタイミング

Progressive aging は `aggressive` mode で**常に有効**です。これは
`compressAggressive()` のステップ 2 です。Ultra mode では実行されません。特に次の用途で
効果を発揮します。

- 長時間にわたるコーディングセッション
- 数日間に及ぶ会話
- 多数のツール呼び出しを伴うエージェントワークフロー

### Caveman Output Mode

Caveman output mode は、モデル自身に簡潔な出力を求める**システムプロンプト指示**を追加します。
`lite` レベルでは完全な文章を維持した簡潔な回答を求め、`full` では
「賢い原始人のように簡潔に返答する」よう求め、`ultra` では電文形式の出力を求めます。
ただし、これらの指示は要求するだけであり、その出力を保証するものではありません。リクエストは
`applyOutputStyles()`（`open-sse/services/compression/outputStyles/apply.ts`）を通じて指示を受け取ります。
`open-sse/handlers/chatCore.ts` はまず、後方互換シム
（`open-sse/services/compression/outputStyles/backCompat.ts` の
`resolveOutputStyleSelection()`）を使用して選択を解決します。このシムは、
`outputStyles` が空の場合、`cavemanOutputMode` が有効であれば、
`cavemanOutputMode.intensity` における `terse-prose` output style にマッピングします
（以下の Back-compat を参照）。空でない `outputStyles` の選択はそのまま使用され、
その後は `cavemanOutputMode.enabled` と `intensity` は効果を持ちませんが、
`autoClarity` トグルは引き続き適用されます。`outputMode.ts` には指示文
（`CAVEMAN_INSTRUCTION_BY_LANGUAGE`）、コンテンツバイパス、インジェクションで使用する配置ヘルパーが
含まれています。ただし、独自の `applyCavemanOutputMode()` インジェクターを本番環境で呼び出す処理はありません。

#### 仕組み

このモードは入力を圧縮しません。システムプロンプトに指示ブロックを追加し
（以下の「インジェクションの仕組み」を参照）、リクエストで選択された入力圧縮モードがあれば、
ブロックを含むようになった本文に対して、その後も実行されます。すべてのレベルの末尾にある
共有境界条項の前に、英語の `full` レベルには次の内容が記載されています。

> 「賢い原始人のように簡潔に回答する。冠詞（a/an/the）、フィラー（just/really/basically/actually/simply）、社交辞令、婉曲表現を省く。断片的な文でもよい。短い同義語を使う（extensive ではなく big、implement ではなく fix）。技術的な内容はすべて保持し、コード、エラー、URL、識別子は正確に維持する。」

これは特に次の用途で効果的です。

- コード生成（より簡潔な出力 = より少ないトークン）
- 迅速なQ&A（手の込んだ説明は不要）
- バッチ処理（スループットを最大化）

#### 使用するタイミング

Caveman出力モードは**オプトイン**です。圧縮をオンにした状態（`enabled: true`、Compression Settingsページのマスタートグル）で、`cavemanOutputMode.enabled` によって有効にします。`intensity` では `lite`、`full`、`ultra` のいずれかを選択します。

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

圧縮コンボの**Output Mode**トグル（`outputMode`、レベルは `outputModeIntensity`）は、そのコンボが適用されるリクエストに対して同じスイッチを設定します。また、`omniroute_set_compression_engine` MCPツールは、ブール値の `outputMode` 引数を通じてこの設定を書き込みます。空でない `outputStyles` の選択は、このスイッチより優先されます。ダッシュボードで**簡潔な文章**出力スタイルを有効にすると、同じブロックが注入されます（以下の「出力スタイル」を参照）。

### 出力スタイル（カタログ）

上記のCaveman出力モードは、**従来の単一スタイルの経路**です。Phase 4ではこれを、組み合わせ可能な出力スタイルのカタログへと一般化しました。カタログは
`open-sse/services/compression/outputStyles/catalog.ts` の `OUTPUT_STYLE_CATALOG` にあります。各スタイルは、モデル自身により低コストな出力を求めるシステムプロンプト指示であり、複数のスタイルを同時に有効化でき、カタログの順序で注入されます。

| スタイル                           | `id`            | 内容                                                                                                                                                                                                                                                                                                                    | 指示言語                                      |
| ---------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 簡潔な文章                         | `terse-prose`   | フィラー、冠詞、婉曲表現を省き、技術的な内容は正確に維持する。従来のCaveman出力モードと同じテキスト（ここでは再掲せず参照）。                                                                                                                                                                                           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| コードを減らす                     | `less-code`     | YAGNIの段階的アプローチ：動作する最小限の変更にし、要求されていない抽象化は行わない。                                                                                                                                                                                                                                   | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| ポニーテール（怠惰なシニア開発者） | `ponytail`      | 「最良のコードとは、書かれなかったコードである」：書き直しより再利用、症状より根本原因、最短の動作する差分。                                                                                                                                                                                                            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| ADHDがある（アクション優先）       | `i-have-adhd`   | まずアクション（説明より前にコマンド/パス/スニペット）、範囲を限定した番号付き手順、具体的な次のステップを1つ、前置き/要約/締めくくりはなし。[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)（MIT）を元に調整。                                                                                             | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| 反スロップUIフィルター             | `antislop-ui`   | すべての視覚的手法は目的（階層、アイデンティティ、可読性）に関するテストに合格する必要がある。デフォルトのグラデーション/ガラス/グローは禁止、パレットは制限し、テンプレートレイアウトは使わない。両方の反スロップスタイルは、操作不能なコントロールを置かないこと/根拠のない主張を作らないことに関する境界も追加する。 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| 反スロップ文言・人間性フィルター   | `antislop-copy` | 具体的な文言（em dash、汎用的なCTA、流行語、チャットボット的な締めくくり、捏造した事実を使わない）に加え、ユーザーに関するルールも適用する：WCAG AAコントラスト、視認可能なフォーカス、キーボードでの操作性、空/読み込み中/エラー状態、モバイルでのリフロー。                                                           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| 簡潔なCJK（文言）                  | `terse-cjk`     | `full`/`ultra` では文言で回答する。`lite` では、機能語、社交辞令、装飾を使わず、簡潔な回答のみを求める。                                                                                                                                                                                                                | zh（ロケール制限あり。以下を参照）            |

各スタイルには3つの強度レベル（`lite`、`full`、`ultra`）があり、すべてのレベルは共有境界条項（`outputMode.ts` の `SHARED_BOUNDARIES`）で終わります。この条項により、コードブロック、ファイルパス、コマンド、エラー、URLが正確に維持されます。`terse-prose` と `terse-cjk` のレベルテキストでは、この一覧に識別子も追加されます。

`terse-cjk` は2か所で `zh` にロケール制限されています。Compression Settingsページでは、ダッシュボードUIの言語が中国語（`zh-CN` または `zh-TW`）の場合にのみ、その行が表示されます。また、`applyOutputStyles()` は、リクエストで解決された言語（以下の「言語選択」を参照）が `zh` の場合にのみ、これを注入します。行を非表示にしても、保存済みの `terse-cjk` 選択は解除されません。設定APIは任意のスタイルIDを受け付け、ページ上で他のスタイルを保存してもその選択は保持されます。リクエスト時には、`applyOutputStyles()` の言語チェックだけがロケール制限として機能します。

#### インジェクションの仕組み

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) はカタログに照らして選択を解決します（不明な ID やロケールが一致しないスタイルはエラーにせず破棄されます。スタイルが 1 つも解決されない選択では本文は変更されず、`no_styles` としてスキップされます）。選択された命令をカタログ順に連結し、境界句を **1 回だけ** 追加します（`less-code` または `ponytail` が選択されている場合は、安全句 `SAFETY_BOUNDARIES` またはその翻訳も追加されます）。さらに、ブロックの先頭に単一の冪等性マーカー（`[OmniRoute Output Styles]`）を付けるため、再適用しても何も起こりません。解決された言語（以下の言語選択を参照）に翻訳がある場合は、英語ではなくローカライズされた命令が挿入されます。

冪等性チェックは、コンテンツをバイパスする前に実行されます。 `[OmniRoute Output Styles]`マーカーが最上位の`system`フィールド、文字列コンテンツを含むシステム メッセージ、または対応する要求形式の応答`instructions`フィールドにすでに表示されている場合、本文は`already_applied`として変更されません。の**自動明瞭度バイパス**トグル (`cavemanOutputMode.autoClarity`、デフォルトでオン) は、セキュリティ、不可逆的なアクション、明確化、または順序依存のキーワードについてユーザーのテキストをチェックします。アシスタントの応答、ツール出力をスキップし、ユーザー テキスト内の`<system-reminder>`セグメントを利用します。元のリマインダー テキストは引き続きモデルに届きます。デフォルトでは、最新の人間のテキストが毎ターン決定します。 `cavemanOutputMode.cacheStableDecision`オン (デフォルトではオフ、 `PUT /api/settings/compression`を通じて設定) の場合、ターゲットがプロンプト キャッシュをサポートするリクエスト、またはキャッシュ マーカーを運ぶリクエストにより、最初の人間のプロンプトが会話の選択肢を設定できるようになります。その後のテキスト プロンプトでは、同じシステム プレフィックスとスタイルの既存の安全境界が維持されます。 Auto-Clarity をオフにすると、キーワード チェックがスキップされます。メディアを運ぶリクエストは、マルチモーダルな基盤を維持するためにスタイル インジェクションをスキップします。

バイパスによってメッセージのあるターンが通過できる場合、 `placeSystemInstruction()`最初に一致した場所を使用します。

1. 先頭にある文字列コンテンツの system メッセージ：そのテキストの後にブロックを追加します。
2. トップレベルの `system` フィールド：文字列のテキストの後にブロックを追加するか、コンテンツブロック配列に新しいテキストブロックとして追加します。
3. それより後にある、文字列コンテンツを持つ最初の system メッセージ：そのテキストの後にブロックを追加します。
4. `cacheStableDecision`が有効になっている、システム プロンプトなしのキャッシュ可能なClaudeメッセージ リクエスト: 新しいトップレベルの`system`フィールドにより、プレフィックス内のブロックが保持されます。
5. `cacheStableDecision`が有効になっている、システム プロンプトなしのキャッシュ可能なチャット完了リクエスト: 先頭のシステム メッセージによってブロックが同じ位置に維持されます。
6. それ以外の場合は、末尾のシステム メッセージを追加します。 Claude翻訳は、ルートのシステム ターン ポリシーに従ってこれを処理します。

応答本文の場合、Auto-Clarity は`input`文字列をチェックするか、人間のユーザーが`input`配列を返します。ブロックは`instructions`文字列に追加されるか、本体に`input`が含まれ、 `instructions`文字列がない場合は`instructions`になります。文字列`instructions`フィールドも文字列または配列`input`も持たない本体は変更されず、 `no_messages`としてスキップされます。

#### 有効化する方法

ダッシュボードで、**Compression Context → Compression Settings**
(`/dashboard/context/settings`) に移動し、Output styles セクションを開きます。各スタイルが 1 行ずつ表示され、オン／オフのトグルとレベルセレクターを使用できます。スタイルは圧縮自体（ページのマスタートグル `enabled`）がオンの場合に挿入されます。**Auto-Clarity Bypass** トグルは **Caveman** ページ（`/dashboard/context/caveman`）の **Output Mode** カードにあります。プログラムからは、圧縮設定に次のように選択が保存されます。

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

後方互換性のため、`outputStyles` が空の間は、従来の `cavemanOutputMode.enabled` 設定によって、`cavemanOutputMode.intensity` に設定された値で `terse-prose` が選択されます。ブロックはその後、`[OmniRoute Output Styles]` マーカーで始まります。従来の `applyCavemanOutputMode()` インジェクターでは、`[OmniRoute Caveman Output Mode]` が書き込まれていました。マーカーより下のテキストは、en、pt-BR、es、de、fr、it、ru、id、vi では従来の挿入内容と一致します。ja と zh では境界句の前に追加のスペースが 1 つ入ります。`terse-prose` は pt-BR、es、de、fr、it、ru、zh、ja、id、vi に翻訳されるため、解決された言語が `hu` のリクエストでは、従来のインジェクターがハンガリー語のテキストを使用していた場合でも、英語のテキストが使用されます。

出力スタイルの言語選択 ( `outputStyles/apply.ts`の`resolveOutputStyleLanguage()` ): `languageConfig.enabled`がオンの場合、 `autoDetect` `messages`または応答`input`から人間のユーザー テキストをサンプリングし、Caveman エンジンの言語検出器 (`detectCompressionLanguage()`) を実行します。最新のテキストを含むユーザー プロンプト、または`cavemanOutputMode.cacheStableDecision`がオンの場合はキャッシュ可能なリクエストの最初のプロンプトを読み取ります。検出器は、漢文字を含みカナを含まないテキストに対して`zh`を返します。それ以外の場合は、 `it`、 `pt-BR`、 `es`、 `de`、 `fr`、 `ru`、 `ja`、 `hu` 、 `id`のうち最も多くのヒントが一致するものを返し、分類できない—テキストに一致しない場合は`en`が英語になり、 `defaultLanguage`取得されず、スタイルが`vi`テキストを出荷しても`vi`は検出されません。リクエストに人間のユーザー テキストが含まれていない場合、または`autoDetect`がオフの場合、 `defaultLanguage`適用され、次に英語が適用されます。 `languageConfig.enabled`オフにすると、圧縮コンボがリクエストに適用されない限り、言語は英語—になります (リクエストのルーティング コンボに割り当てられたコンボ、または組み込みスタック パイプラインの場合はデフォルトの圧縮コンボchatCoreフォールバックします)。コンボを適用すると、そのリクエストに対して`languageConfig.enabled`がオンになり、コンボの言語パックから`defaultLanguage`が設定されます (コンボのパックの 1 つである場合は保存された値、そうでない場合はコンボの最初の言語パック)。 Pack (デフォルトは`en`) ですが、保存された`autoDetect` (デフォルトでオン) は引き続き適用されます。 Caveman 入力エンジンは、ルールパック言語をテキスト部分ごとに異なる方法で—選択し、自動検出がオフの場合は`enabledPacks`でゲートされます。

スタイル × 言語マトリックスは
`tests/unit/compression/output-styles-i18n-matrix.test.ts` によって固定されています。カタログ内のすべてのスタイルには、テストの `BASELINE_LANGUAGES` にエントリが必要です。ロケールによる制限のないスタイルは、`KNOWN_ENGLISH_ONLY` に記載されていない限り pt-BR 翻訳を提供する必要があります（ロケール制限付きの `terse-cjk` はこのルールの対象外です）。`KNOWN_ENGLISH_ONLY` には翻訳がまったくないスタイルだけを含めることができ、翻訳が1つでもあるスタイルを記載するとテストに失敗します。また、`BASELINE_LANGUAGES` エントリに記載された言語を失ったスタイルもテストに失敗します。スタイルを追加するには、[EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style) を参照してください。

### ツール結果の圧縮

`open-sse/services/compression/toolResultCompressor.ts` の `compressToolResult()` は、ツール結果のテキストを**5つの戦略**で圧縮します。次の順序で試行され、コンテンツに一致する有効な戦略のうち、最初のものが結果を決定します。

1. **`fileContent`**: 3行以上のコンテンツで、先頭のインデントを無視したときに少なくとも1行が `import `、`export `、`function `、`class `、`const `、`let `、`var ` または `return ` で始まる場合（キーワードの後にスペースが必要）、あるいは `if`、`for`、`while` の後に `(` または ` (` が続く場合に該当します。最初の20行と最後の5行を保持し、省略した中間部分を示します。
2. **`grepSearch`**: `<path>:<digits>:` という形式の行が少なくとも1行あり、最初のコロンより前のテキストに空白がないコンテンツが該当します。そのような行だけを最大30行保持し、それ以降の一致件数と一致したファイルの一覧を続けます。それ以外の行はすべて削除されます。この形式の行が1行でもあれば戦略が発動するため、`12:30:45` のようなタイムスタンプで始まるログ行も該当します。
3. **`shellOutput`**: ANSI CSI シーケンス（カラーコードのように、`ESC[` に続いて数字またはセミコロン、さらに英字が続くもの）またはテキスト内のどこかに空白が続く `$` を含む出力が該当します。これらのシーケンスを削除し（`ESC[?25l` や OSC ウィンドウタイトルシーケンスなど、その他のエスケープは保持されます）、最後の50行を保持し、連続して繰り返される行をまとめます。このチェックは `json` と `errorMessage` より前に実行されるため、`shellOutput` が有効な場合、このような `$` を含む JSON やエラー出力がそれらの戦略に到達することはありません。
4. **`json`**: 2,000文字を超え、（任意の空白の後に）`{` または `[` で始まり、パース可能な JSON ペイロードが要約されます。7個を超える要素を持つ配列では最初の5個と最後の2個、および合計件数を保持します。オブジェクトでは最初の20個のキーを保持し、ネストされたオブジェクトまたは配列の各値を `{…N keys}` プレースホルダーに置き換えます（配列の場合、N はその長さです）。さらに、最初の20個より後で削除されたキーの数を示す `_remaining_<N>_keys` マーカーを追加します。スカラー値は全体をそのままコピーされるため、ネストされた値を持たない20個以下のキーのオブジェクトは再インデントされるだけです。minify されたものは文字数が増え、変更されないままになります。
5. **`errorMessage`**: 大文字と小文字を問わず、どこかに `error:`、`error `（`no error found` のように、単語の後にスペースが続くもの）、`[error]`、`exception:`、`exception `、`[exception]`、または `traceback` を含む出力が該当します。最初の行、次の10行、最後の3行を保持し、その間の行を `… [N frames elided] …` マーカーに置き換えます。マーカーは、最初の行に続く行が13行を超える場合にのみ表示されるため、14行以下のエラー出力は短縮されません（12行または13行の場合は、最後の3行がすでに保持された行と重複します）。

いずれかの戦略が一致すると、何も節約しない場合でも後続の戦略は試行されません。一致した戦略で推定トークン数（長さ ÷ 4、切り上げ）がまったく節約されない場合（たとえば、25行以下のコード風ファイルや、2,000文字を超えていても7個以下の要素しかない JSON 配列など）、aggressive エンジンは元のツール結果を保持します。両方の呼び出し元（`compressAggressive()` と `compressAnthropicToolResultBlock()`）は `saved` が0以下の場合に元の結果を保持しますが、`compressToolResult()` 自体はその戦略の出力を返します。ツール結果の処理が最終的な判定とは限りません。エンジンのフォールバック要約機能は、8,192文字（`maxTokensPerMessage` が2,048で、その4倍）を超える `tool` または `function` メッセージをさらに短縮できます。

#### 使用する場合

ツール結果の圧縮は、aggressive エンジン（`open-sse/services/compression/aggressive.ts` の `compressAggressive()`）のステップ1です。そのため、Aggressive モードと、積み重ねられたパイプライン内の `aggressive` ステップで実行されます。OpenAI 形式の `tool` および `function` メッセージと、Anthropic の `tool_result` ブロック内のテキストを圧縮します。各戦略には `aggressive.toolStrategies` 配下に個別のスイッチがあり、すべてデフォルトで有効です。ダッシュボードでは、圧縮が有効でデフォルトモードが Aggressive の場合、Caveman ページの**Advanced**ビューにスイッチがあります。

### 積み重ねられたパイプライン

積み重ねモードでは、**複数のエンジンを順番に**実行します。通常は最初に RTK（ツール出力を60〜90%削減）、次に残りのテキストに Caveman（入力を約46%削減）を適用します。組み合わせると、**対象範囲の78〜95%**（前述の「Upstream Savings Math」を参照）となります。計算式は `1 - (1 - 0.60..0.90) × (1 - 0.46)` で、平均すると約89%です。

#### 仕組み

```
入力（1000トークン）
  → RTK（コマンド対応フィルター） → 200トークン
    → Caveman（フィラー削除） → 108トークン
  → 出力（108トークン、約89%削減）
```

#### 使用する場合

次の用途では積み重ねモードを使用します。

- ツール中心のワークフロー（エージェント型コーディング、調査）
- コスト重視のバッチ処理
- トークン削減を最大化する必要がある場合

積み重ねパイプラインは、グローバルの `stackedPipeline` 圧縮設定、またはルーティングコンボに割り当てられた名前付き圧縮コンボ（前述の「Per-Combo Override」を参照）を通じて設定します。自動コンボの `modePack` を通じて設定するものではありません（このフィールドは自動コンボのモデル選択の重み付けだけを変更するものであり、`stacked` は有効な pack 名ではありません）。

---

## コンボごとの圧縮オーバーライド

ユースケースごとに動作を微調整するため、グローバルな圧縮モードを**コンボ単位**でオーバーライドできます。

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

これは次のような場合に便利です。

- **コーディング用コンボ**: 長時間のセッションには `aggressive` モードを使用
- **簡単なQ&A用コンボ**: 高速な応答には `lite` モードを使用
- **ツールを多用するコンボ**: 削減効果を最大化するには `stacked` モードを使用
- **本番環境用コンボ**: キャッシュプロバイダーではオーバーライドを無効のままにしてください — 常時有効なキャッシュ対応の調整により、`aggressive`/`ultra` は自動的に `standard` にダウングレードされます（選択可能な `cache-aware` モードはありません）

---

## 関連項目

- [環境設定](../reference/ENVIRONMENT.md) — 圧縮に関する環境変数
- [アーキテクチャガイド](../architecture/ARCHITECTURE.md) — 圧縮パイプラインの内部構造
- [ユーザーガイド](../guides/USER_GUIDE.md) — 圧縮の始め方
- [RTK圧縮](./RTK_COMPRESSION.md) — RTKフィルター、信頼モデル、検証ゲート、生出力の復元
- [圧縮エンジン](./COMPRESSION_ENGINES.md) — Caveman、RTK、stacked、API、MCP、ダッシュボード
- [圧縮ルール形式](./COMPRESSION_RULES_FORMAT.md) — JSONルールパック形式
- [圧縮言語パック](./COMPRESSION_LANGUAGE_PACKS.md) — 言語固有のCavemanルール
