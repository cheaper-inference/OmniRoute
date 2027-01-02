# Cost & Spend Tracking (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/COST_TRACKING.md) · 🇪🇹 [am](../../../am/docs/guides/COST_TRACKING.md) · 🇸🇦 [ar](../../../ar/docs/guides/COST_TRACKING.md) · 🇦🇿 [az](../../../az/docs/guides/COST_TRACKING.md) · 🇧🇬 [bg](../../../bg/docs/guides/COST_TRACKING.md) · 🇧🇩 [bn](../../../bn/docs/guides/COST_TRACKING.md) · 🇧🇦 [bs](../../../bs/docs/guides/COST_TRACKING.md) · 🇨🇿 [cs](../../../cs/docs/guides/COST_TRACKING.md) · 🇩🇰 [da](../../../da/docs/guides/COST_TRACKING.md) · 🇩🇪 [de](../../../de/docs/guides/COST_TRACKING.md) · 🇬🇷 [el](../../../el/docs/guides/COST_TRACKING.md) · 🇪🇸 [es](../../../es/docs/guides/COST_TRACKING.md) · 🇪🇪 [et](../../../et/docs/guides/COST_TRACKING.md) · 🇮🇷 [fa](../../../fa/docs/guides/COST_TRACKING.md) · 🇫🇮 [fi](../../../fi/docs/guides/COST_TRACKING.md) · 🇫🇷 [fr](../../../fr/docs/guides/COST_TRACKING.md) · 🇮🇪 [ga](../../../ga/docs/guides/COST_TRACKING.md) · 🇮🇳 [gu](../../../gu/docs/guides/COST_TRACKING.md) · 🇳🇬 [ha](../../../ha/docs/guides/COST_TRACKING.md) · 🇮🇱 [he](../../../he/docs/guides/COST_TRACKING.md) · 🇮🇳 [hi](../../../hi/docs/guides/COST_TRACKING.md) · 🇭🇷 [hr](../../../hr/docs/guides/COST_TRACKING.md) · 🇭🇺 [hu](../../../hu/docs/guides/COST_TRACKING.md) · 🇦🇲 [hy](../../../hy/docs/guides/COST_TRACKING.md) · 🇮🇩 [id](../../../id/docs/guides/COST_TRACKING.md) · 🇳🇬 [ig](../../../ig/docs/guides/COST_TRACKING.md) · 🇮🇹 [it](../../../it/docs/guides/COST_TRACKING.md) · 🇬🇪 [ka](../../../ka/docs/guides/COST_TRACKING.md) · 🇰🇭 [km](../../../km/docs/guides/COST_TRACKING.md) · 🇮🇳 [kn](../../../kn/docs/guides/COST_TRACKING.md) · 🇰🇷 [ko](../../../ko/docs/guides/COST_TRACKING.md) · 🇱🇹 [lt](../../../lt/docs/guides/COST_TRACKING.md) · 🇱🇻 [lv](../../../lv/docs/guides/COST_TRACKING.md) · 🇮🇳 [ml](../../../ml/docs/guides/COST_TRACKING.md) · 🇮🇳 [mr](../../../mr/docs/guides/COST_TRACKING.md) · 🇲🇾 [ms](../../../ms/docs/guides/COST_TRACKING.md) · 🇲🇹 [mt](../../../mt/docs/guides/COST_TRACKING.md) · 🇲🇲 [my](../../../my/docs/guides/COST_TRACKING.md) · 🇳🇵 [ne](../../../ne/docs/guides/COST_TRACKING.md) · 🇳🇱 [nl](../../../nl/docs/guides/COST_TRACKING.md) · 🇳🇴 [no](../../../no/docs/guides/COST_TRACKING.md) · 🇮🇳 [or](../../../or/docs/guides/COST_TRACKING.md) · 🇮🇳 [pa](../../../pa/docs/guides/COST_TRACKING.md) · 🇵🇭 [phi](../../../phi/docs/guides/COST_TRACKING.md) · 🇵🇱 [pl](../../../pl/docs/guides/COST_TRACKING.md) · 🇵🇹 [pt](../../../pt/docs/guides/COST_TRACKING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/COST_TRACKING.md) · 🇷🇴 [ro](../../../ro/docs/guides/COST_TRACKING.md) · 🇷🇺 [ru](../../../ru/docs/guides/COST_TRACKING.md) · 🇱🇰 [si](../../../si/docs/guides/COST_TRACKING.md) · 🇸🇰 [sk](../../../sk/docs/guides/COST_TRACKING.md) · 🇸🇮 [sl](../../../sl/docs/guides/COST_TRACKING.md) · 🇷🇸 [sr](../../../sr/docs/guides/COST_TRACKING.md) · 🇸🇪 [sv](../../../sv/docs/guides/COST_TRACKING.md) · 🇰🇪 [sw](../../../sw/docs/guides/COST_TRACKING.md) · 🇮🇳 [ta](../../../ta/docs/guides/COST_TRACKING.md) · 🇮🇳 [te](../../../te/docs/guides/COST_TRACKING.md) · 🇹🇭 [th](../../../th/docs/guides/COST_TRACKING.md) · 🇹🇷 [tr](../../../tr/docs/guides/COST_TRACKING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/COST_TRACKING.md) · 🇵🇰 [ur](../../../ur/docs/guides/COST_TRACKING.md) · 🇺🇿 [uz](../../../uz/docs/guides/COST_TRACKING.md) · 🇻🇳 [vi](../../../vi/docs/guides/COST_TRACKING.md) · 🇳🇬 [yo](../../../yo/docs/guides/COST_TRACKING.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/COST_TRACKING.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/COST_TRACKING.md)

---

OmniRoute が各リクエストのコストをどのように見積もり、記録し、レポートするか — そして、なぜ
ダッシュボードの数値が請求額ではなく**節約額トラッカー**なのかを説明します。

関連項目: [ユーザーガイド](./USER_GUIDE.md) · [機能ギャラリー](./FEATURES.md)

---

## これは何か（そして何ではないか）

OmniRoute は、トークン数にモデルの料金レートを掛けることで、完了リクエストごとの USD コストを算出します。これらの数値は、**Costs** ダッシュボード、
`omniroute cost` / `omniroute usage` CLI、CSV/JSON エクスポート、API キーごとの予算に使用されます。

> **ダッシュボードの「コスト」は請求額ではなく、節約額トラッカーです。** OmniRoute が料金を請求することはありません
> — リクエストは、すでに接続済みのプロバイダー（ご自身の
> サブスクリプション、無料枠、API キー）へルーティングされます。すべて無料
> モデルの利用で累積した「合計コスト $290」は、有料 API に対しておよそ **$290 を支払わずに済んだ**ことを意味します。この数値は、同じトラフィックを
> 標準の定価で処理した場合にかかっていたコストの_見積もり_です。そのため、
> 利用がどこに集中しているか、より安価または無料のプロバイダーへのルーティングによって
> どれだけ節約できているかを確認できます。

この位置づけは、プロジェクトの [README](../../README.md) にも明記されています（「ダッシュボードの
『コスト』は請求額ではなく、節約額トラッカーです」）。

この数値は見積もりであるため、以下の点に注意してください。

- 各モデルについて OmniRoute が保持する料金表に依存します。料金
  エントリがないモデルのコストは `0` として計上されます（エクスプローラーでは「Legacy / Free」行として表示されます）。
- 無料枠やサブスクリプションのトラフィックにも_推定_コストが計上されます — これは
  支払うべき金額ではなく、節約できた金額です。

---

## コストの見積もり方法

### 価格設定のソース

コストは、 [`src/lib/db/settings/pricing.ts`](../../src/lib/db/settings/pricing.ts)のマージされた価格表からこの優先順位で取得されます (**高い順**):

1. **ユーザーによるオーバーライド**—価格は、ダッシュボードまたは`PATCH /api/pricing` ( `pricing`名前空間) 経由で設定されます。
2. **プロバイダカタログ**—プロバイダーが`/v1/models`内の独自のモデルに対して公開する価格。インポートまたは同期時にモデル リストとともに保存されます。カタログがユニットに関して一致していないため、レジストリ エントリが`catalogPricing`に設定されているプロバイダーのみが対象です。今日はFreeTheAiです。アカウントでモデルの価格が異なる場合は、各種類の最高レートが使用されます。
3. **models.dev の同期**—価格は`https://models.dev/api.json` ( `models_dev_pricing`名前空間) から取得されます。
4. **LiteLLM同期**—価格は、 LiteLLMのパブリック`model_prices_and_context_window.json` ( `pricing_synced`名前空間) から取得されます。
5. **ハードコードされたデフォルト**—料金は[`src/shared/constants/pricing/`](../../src/shared/constants/pricing/)で発送されます。

同じprovider/modelの場合、優先度の高い層の値が、下位層の一致するフィールドを上書きします。上位層に存在しないフィールドでも、下位層から取得することができます。両方の独立した同期ジョブが同時に実行される場合でも、順序は固定されます。 `GET /api/pricing?includeSources=1` `pricing`および`sourceMap`を返します。これらのモデルごとのラベル (`user`、 `catalog`、 `modelsDev`、 `litellm`、 `default`) は、そのモデルを含む最も優先度の高い層を識別します。

**LiteLLM同期**はオプトインであり、デフォルトでは無効になっています。その環境変数 ( [`.env.example`](../../.env.example)参照) は次のとおりです。

| 環境変数                | デフォルト | 目的                                                                      |
| ----------------------- | ---------- | ------------------------------------------------------------------------- |
| `PRICING_SYNC_ENABLED`  | `false`    | バックグラウンドでのLiteLLM価格同期を有効にします。                       |
| `PRICING_SYNC_INTERVAL` | `86400`    | 同期間隔 (秒単位) (毎日)。                                                |
| `PRICING_SYNC_SOURCES`  | `litellm`  | この同期のみのソース選択。 `litellm`と`freetheai`がサポートされています。 |

**models.dev の同期**LiteLLM同期とは別のものであり、これもデフォルトでは無効になっています。設定 (models.dev 同期) で有効にするか、次の変数を使用します。

| 環境変数                   | デフォルト | 目的                                                                                                                                                   |
| -------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `MODELS_DEV_SYNC_ENABLED`  | _(未設定)_ | 設定を解除すると、設定が切り替わります。 `1/true/on/yes`強制的にオンになり、 `0/false/off/no`強制的にオフになります (設定で有効になっている場合でも)。 |
| `MODELS_DEV_SYNC_INTERVAL` | `86400`    | デフォルトの models.dev 同期間隔 (秒単位) (毎日)。                                                                                                     |

`PRICING_SYNC_SOURCES`行います**ない**models.dev を有効にする; LiteLLM同期のみを制御します。ユーザー オーバーライドを削除しても、同期された名前空間はクリアされません。次に利用可能な価格設定レイヤーが有効になります。価格のないモデルの場合は、手動オーバーライドを追加する前に、同期設定と`sourceMap`の両方を確認してください。

### コストの計算式

コストは、 [`src/lib/usage/costCalculator.ts`](../../src/lib/usage/costCalculator.ts) (`computeCostFromPricing` / `calculateCost`) のトークン数と 100 万トークンあたりのレートからリクエストごとに計算されます。

- **入力トークン**(キャッシュ読み取りとキャッシュ作成トークンを除く) × `input`レート。
- **キャッシュ読み取りトークン**× `cached`レート (入力レートに戻ります)。
- **キャッシュ作成トークン**× `cache_creation`レート (入力レートに戻ります)。
- **出力トークン**× `output`レート。
- **推論トークン**× `reasoning`レート (出力レートにフォールバック)。

すべてのレートは、1,000,000 トークンあたりのUSDとして解釈されます。 Codex 「高速」/「優先」または「フレックス」サービス層は、コスト乗数 (`getCodexFastCostMultiplier`) —を適用します。たとえば、フレックスは 50% のトークン割引で請求され、次のように表示されます。**フレックス節約**ダッシュボード内。

モデル名が最初に正規化される ( `openai/`や`accounts/fireworks/models/`などのプロバイダー パスのプレフィックスが削除される) ため、履歴行は依然として価格と一致します。

### 支出の記録方法

- リクエストごとのコストはリクエストの完了時に計算されます。共有クォータの消費は、 [`src/lib/quota/spendRecorder.ts`](../../src/lib/quota/spendRecorder.ts)を介して次のイベント ループ ティックでスケジュールされます。
- API キーの使用量は、 [`SpendBatchWriter`](../../src/lib/spend/batchWriter.ts)によってバッチでバッファリングおよびフラッシュされます (デフォルトのフラッシュ間隔は 60 秒、エントリ バッファーは 1,000 件)。以下を介して調整可能:

  | 環境変数                            | デフォルト | 目的                                                     |
  | ----------------------------------- | ---------- | -------------------------------------------------------- |
  | `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` | `60000`    | フラッシュ間隔 (ミリ秒単位)。                            |
  | `OMNIROUTE_SPEND_MAX_BUFFER_SIZE`   | `1000`     | フラッシュする前にバッファリングされるエントリの最大数。 |

コストでは、プロバイダーが報告した正確な料金 (`provider_cost_usd`)、次にカタログ価格のリクエスト スナップショット (`calculated_cost_usd`)、そして現在のカタログからのトークンの再価格が優先されます。保存されたコストは、トークン数によって再度請求されることはありません。従来のトークンのみの行は、カタログ価格が変更されると引き続き変更されます。

### OCRと埋め込み

- 成功した`/v1/ocr`リクエストは、リクエストされたページ範囲や返されたページ オブジェクトの数ではなく、アップストリーム`usage_info.pages_processed`を使用します。推定値はページ× `ocr_cost_per_page` (絶対USD/page、**ない**USD/million)。
- ドキュメントまたは境界ボックスの注釈を含むリクエストには、別の`ocr_cost_per_annotated_page`料金が必要です。それがなければコストは不明のままです。通常のOCR料金は黙って置き換えられるわけではありません。
- LiteLLM sync は、そのアップストリーム`annotation_cost_per_page`フィールドを`ocr_cost_per_annotated_page`にマップし、絶対USD/page値と注釈のみのエントリ (明示的なゼロを含む) を保持します。指定された正規フィールドが優先されます。無効なエイリアス値は無視されます。ユーザー価格の上書きは、通常の優先順位を維持します。 [LiteLLMのOCR価格設定キーを](https://docs.litellm.ai/docs/providers/mistral_batches#batch-ocr-cost-tracking)参照してください。
- OCR使用量には、ページ数、単価、計算されたUSDコスト、 APIキー、および選択された接続が保存されます。ページがトークンとして表現されることはありません。通話ログには、ドキュメントURLs、 PDFバイト、または抽出されたテキストではなく、請求メタデータが含まれます。
- 成功した`/v1/embeddings`リクエストは、同じミリ秒内に完了した個別のバッチを含む、物理バッチごとに 1 つの使用量行を記録します。プロバイダーが報告した料金は、トークンの見積もりよりも優先されます。コンボ ラッパーには料金はかかりません。
- 使用履歴、コスト分析、 provider/accountウィンドウ、API キーの使用制限、リクエストコスト台帳、および毎日の使用量ロールアップには、これらの料金が含まれます。ログなしキーは、ソース テキストを保持せずに数値アカウンティングを保持します。
- 使用量や料金が不足している場合は、**未知**無料ではありません: 応答コスト ヘッダーが省略され、既存の価格未定の使用ポリシーが限定されたAPIキーに適用されます。明示的に設定されたゼロ レートは、有効なゼロコスト使用法のままです。

これはフォワードのみの会計です。使用履歴が書き込まれなかった古いOCR/embeddingコールは、この移行から再構築できません。カタログの見積もりはUSD見積もりであり、請求書ではなく、通貨換算、税金、割引は含まれません。

### スピーチと画像

- `/v1/audio/transcriptions`、 `/v1/audio/speech`およびイメージ生成の試みが成功すると、数値計算が共有されます。直接呼び出しとコンボ呼び出しでは、呼び出し元のAPIキーと選択された接続が伝えられます。コンボ ラッパーは 2 番目の借方を追加することはありません。
- プロバイダーが報告したUSD、明示的なゼロ料金を含むカタログ見積もりよりも有利です。 OpenRouterのJSON `usage.cost`は`cost_usd`に正規化されます。それ以外の場合、測定されたトークンはトークン価格を使用し、トランスクリプション秒数は秒あたりの価格を使用し、音声入力は Unicode 文字数を使用し、定額イメージは要求された`n`ではなく実際に返された数値を使用します。
- バイナリOpenRouter TTSはJSON使用法本体がありません。音声が完了するか、発信者がキャンセルした後、 OmniRouteはその生成IDを**同じ**設定されたOpenRouterオリジン。 EUリクエストがグローバル オリジンにフォールバックすることはありません。これは、制限された読み取り専用の検索です。アカウンティングのために合成は再試行されません。音声の終了後に請求レコードが表示される場合があります。検索の再試行は、ネットワークの期限を含めて最大約 52 秒間バックグラウンドで実行されます。
- その検索中、音声応答には`X-OmniRoute-Cost-Status: pending`が含まれますが、応答コスト ヘッダーはありません。最終的な料金は、調整後に使用履歴、分析、およびキー台帳に表示されます。メタデータが利用できない場合は、設定された料金表スナップショットが使用されます。それ以外の場合、コストは不明のままです。
- 秒数、文字数、画像数には個別の請求単位フィールドがあり、トークン数を偽ることはありません。アカウンティングには数値の使用のみが保持され、音声テキスト、トランスクリプト、または画像バイトは保持されません。既存の価格のないイメージの免除は変更されていません。本当に欠落しているイメージの料金表は、限定されたキーを新たにロックすることはなく、応答では通話が無料であると宣言するのではなく、コスト ヘッダーが省略されます。価格設定ストアの障害が発生した場合でも、フェールクローズ適用の使用状況の証拠が保持されます。

過去のspeech/imageチャージが発明されたり埋め戻されたりすることはありません。プロバイダーへの請求は、請求書および料金が報告されていない通話の参照として残ります。

---

## ダッシュボード: [コスト] ページ

の**コスト**ページは`/dashboard/costs` (`src/app/(dashboard)/dashboard/costs/`) にあります。その主な見解は、**コストの概要**タブ (`src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx`)。 `GET /api/usage/analytics`からすべてをロードします。

それが示すもの:

- **タイルを使う**—、_Today (1d)_、_7d_、_30d_、および選択した期間の推定支出額を示します。範囲セレクター: `7d`、 `30d`、 `90d`、 `all`。
- **ヘッドライン指標**ウィンドウ内の—リクエスト、アクティブなプロバイダー、アクティブなモデル、リクエストあたりの平均コスト。
- **コストエクスプローラー**—でグループ化されたsortable/filterableテーブル**プロバイダー**、**モデル**、**APIキー**、**アカウント**、 または**サービス層**、コスト、リクエスト、トークン、平均cost/request、および全体の割合 (%) を含みます。
- **トークンの使用法**—合計/入力/出力トークンと入力:出力の比率。
- **ルーティング効率**—フォールバック数、フォールバック率、および要求されたモデルのカバレッジ。
- **月次予報**—、今月のこれまでの支出に、月の残りの日ごとの最近の日次平均を加えたものです。
- **期間比較**— % ウィンドウの前半と後半の間の変化。
- **チャート**—日次コスト傾向、プロバイダー シェア (パイ)、トップ プロバイダー、トップ モデル、 APIキー別のコスト、アカウント別のコスト、週次の使用パターン、アクティビティ ヒートマップ。
- **輸出**—現在のウィンドウを次のようにダウンロードします**CSV**または**JSON** (ゼロ以外のコスト データがあるとボタンが表示されます)。

トラフィックに料金が設定されていない場合、行は`$0`ではなく「Legacy / Free」ラベルとしてレンダリングされ、節約トラッカー モデルを反映します。

### 関連コストのサブページ

Costs エリアには以下もホストされます (すべて`/dashboard/costs/`の下にあります)。

- **価格設定**(`/dashboard/costs/pricing`) —モデルごとの価格を表示および上書きします (共有の「価格」タブを表示します)。
- **予算**(`/dashboard/costs/budget`) —スコープごとの支出制限を設定します (共有予算タブを表示します)。
- **クォータシェア**(`/dashboard/costs/quota-share`) —共有クォータ プールとバーンレート ビュー。

---

## APIエンドポイント

特に明記されていない限り、これらはすべて管理認証 (loopback/JWT、 `requireManagementAuth`経由) を必要とします。

### 使用量とコストの分析

| 方法  | 終点                     | 目的                                                                                                                                                                   |
| ----- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET` | `/api/usage/analytics`   | 完全なcost/usage分析: provider/model/API key/account/tier.による概要、毎日の傾向 クエリ: `range`、 `startDate`、 `endDate`、 `apiKeyIds`、 `billingType`、 `presets`。 |
| `GET` | `/api/usage/utilization` | プロバイダーごとのクォータ使用率の経時変化。クエリ: `range` (`1h`/`24h`/`7d`/`30d`)、 `provider`。                                                                     |
| `GET` | `/api/usage/history`     | 生の使用履歴行。                                                                                                                                                       |
| `GET` | `/api/usage/call-logs`   | リクエストごとの通話ログ (モデル、トークン、コスト、レイテンシー、ステータス)。                                                                                        |
| `GET` | `/api/usage/quota`       | プロバイダーの割り当てステータス。                                                                                                                                     |
| `GET` | `/api/usage/proxy-logs`  | プロキシリクエストのログ。                                                                                                                                             |

`billingType`は`all` (デフォルト)、 `api`または`subscription`であり、分析ページでも同じ選択肢があります。 `subscription`、定額プラン、Web セッション、 OAuthサインイン、およびClinePassをカバーします。 `api`、サインイン後もプリペイド クレジットを消費するClineや Kilo Code など、他のすべてをカバーします。アーカイブされた日は接続が維持されないため、プロバイダーのみで分類されますCodex上のAPIキーからのトラフィックは、その日がアーカイブされるまでは`api`としてカウントされ、アーカイブされるとそれ以降は`subscription`としてカウントされます。

### 予算

| 方法   | 終点                     | 目的                                                                           |
| ------ | ------------------------ | ------------------------------------------------------------------------------ |
| `GET`  | `/api/usage/budget`      | 1 つのAPIキーのコスト概要+予算チェック (`apiKeyId`クエリ パラメーターが必要)。 |
| `POST` | `/api/usage/budget`      | daily/weekly/monthly USDは、 APIキーの+警告しきい値を制限します。              |
| `GET`  | `/api/usage/budget/bulk` | APIキー全体の一括予算概要。                                                    |

> 予算API範囲は次のとおりです。**APIキー**(`apiKeyId`)。 `GET /api/usage/budget`によって返される制限には`dailyLimitUsd`、 `weeklyLimitUsd`、 `monthlyLimitUsd`、 `warningThreshold`、および累計 (`totalCostToday`、 `totalCostMonth`、...) が含まれます。

### 価格設定

| 方法     | 終点                    | 目的                                                                                                                                                                   |
| -------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/pricing`          | 5 層の価格設定 (ユーザー、プロバイダー カタログ、models.dev、 LiteLLM、デフォルト) を統合しました。 `?includeSources=1` `pricing` + `sourceMap`を返します。            |
| `PATCH`  | `/api/pricing`          | `{ provider: { model: { input, output, cached, … } } }`の価格を上書きします。                                                                                          |
| `DELETE` | `/api/pricing`          | ユーザー価格の上書きを削除します (オプションで`?provider=&model=`によって範囲指定されます)。同期されたレートまたは組み込みのデフォルトはフォールバックとして残ります。 |
| `GET`    | `/api/pricing/defaults` | デフォルトのper-1Mフォールバック レートを表示します。                                                                                                                  |
| `GET`    | `/api/pricing/models`   | 価格はモデルによって決まります。                                                                                                                                       |
| `POST`   | `/api/pricing/sync`     | 外部ソース (LiteLLM) から手動同期をトリガーします。                                                                                                                    |
| `GET`    | `/api/pricing/sync`     | 現在の同期ステータス。                                                                                                                                                 |
| `DELETE` | `/api/pricing/sync`     | LiteLLM に同期された価格設定のみをクリア (`pricing_synced`)。 models.dev データは別のものです。                                                                        |

### その他のコスト関連のエンドポイント

| 方法  | 終点                          | 目的                                                                 |
| ----- | ----------------------------- | -------------------------------------------------------------------- |
| `GET` | `/api/free-tier/summary`      | 無料モデルのトークンの合計、今月使用されたもの、および残りの無料枠。 |
| `GET` | `/api/quota/pools/[id]/usage` | 共有クォータ プールの使用法。                                        |

---

## CLI

OmniRouteのCLI、コスト、使用量、および価格設定コマンド ( [`bin/cli/commands/registry.mjs`](../../bin/cli/commands/registry.mjs)に登録されている) を公開します。

### `omniroute cost`

`/api/usage/analytics`から集計されたコスト レポート。

```bash
omniroute cost                          # last 30d, grouped by provider
omniroute cost --period 7d              # last 7 days
omniroute cost --group-by model         # group by provider | model | combo | api-key | day
omniroute cost --since 2026-06-01 --until 2026-06-13
omniroute cost --api-key <name-or-id> --limit 50
```

`--since`および`--until`、日付または`2026-06-13T12:00:00Z`などのUTCタイムスタンプを受け取ります。 `--until`の日付だけでは、その日全体が含まれますUTCでは、 `--until 2026-06-13` 6 月 13 日の終わりまで実行されます`/api/usage/analytics`と`/api/usage/requests-by-provider-date`の`endDate`パラメーターは同じように機能します。

列: グループ、リクエスト、トークンin/out、コスト (USD)、および合計の %。総計行は最後に出力されます ( `--quiet`または`--output json`で抑制されます)。

`--group-by combo`通話ログを読み取るため、コンボを通過し、通話ログの保持期間内にあるリクエストのみをカバーします。

### `omniroute usage`

```bash
omniroute usage analytics --period 30d [--provider <id>]   # per-provider cost summary
omniroute usage logs [--limit 100] [--follow] [--api-key <name-or-id>] [--search <q>]
omniroute usage quota [--provider <id>] [--check]
omniroute usage agy [--json]
omniroute usage utilization
omniroute usage history [--limit 100]
omniroute usage proxy-logs [--limit 100]

# Budgets: each one belongs to an API key, <key> is its name or ID
omniroute usage budget list
omniroute usage budget get [key]
omniroute usage budget set <amount> --scope <key> [--period daily|weekly|monthly]
omniroute usage budget reset <key> [--yes]   # removes every limit, asks first without --yes
```

Antigravity CLIにサインインするマシンで`omniroute usage agy`実行します。 `agy usage`から[ネイティブ クォータ レポート](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.22)を転送します。 `--json`と`--output json`どちらもネイティブJSON応答を返します。レポートは、ローカルCLIにサインインしたアカウントに属します。購入したクレジット残高については、ネイティブ[`/credits`パネル](https://antigravity.google/docs/cli/commands/credits/)を開きます。クレジットの使用はオプトインです。対象となる個人アカウントのAntigravity CLI設定で[`useG1Credits`](https://antigravity.google/docs/cli/credits/#settings-configuration)を有効にし、プランの割り当てがなくなった後にクレジットを使用できるようにします。

### `omniroute pricing`

```bash
omniroute pricing list [--provider <p>] [--model <m>] [--limit 200]
omniroute pricing get <model>
omniroute pricing sync [--provider <p>] [--force]   # POST /api/pricing/sync
omniroute pricing diff [--model <m>]
omniroute pricing defaults show
omniroute pricing defaults set [--input <p>] [--output-price <p>] [--cache-read <p>] [--cache-write <p>]
```

> `pricing list` ID またはエイリアスで`--provider`一致し、モデル ID の一部で`--model`一致します。 `pricing diff`、変更した価格のみを上流の価格の隣に出力します。
>
> `pricing defaults show` `GET /api/pricing/defaults`読みます。個々のモデルの価格を編集するには、代わりに**価格設定**ダッシュボード ページまたは`PATCH /api/pricing`。

---

## トラブルシューティング

- **すべてのコストが $0 / 「Legacy / Free」と表示される。** 使用中のモデルに料金情報がありません。外部同期を有効化（`PRICING_SYNC_ENABLED=true`）して `omniroute pricing sync` を実行するか、Pricing ページまたは `PATCH /api/pricing` から料金を手動で設定してください。
- **過去に使用したモデルの料金が正しくない。** 料金を修正してください（上書きまたは再同期）。分析データを読み取るたびにトークン数からコストが再計算されるため、見積額は過去分にも遡って更新されます。
- **支出額の反映がリアルタイムより遅れる。** キーごとの支出額はバッチ処理されます。より新しい数値が必要な場合は、`OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` を小さくしてください。

---

ダッシュボード全体における位置づけについては、[ユーザーガイド](./USER_GUIDE.md)および[機能ギャラリー](./FEATURES.md)を参照してください。

## 安価な推論PAYGバランス

プロバイダー制限には、安価な推論アカウントの利用可能な ZQA 金額と予約済みのUSD金額を表示できます。

1. [[安価な推論APIキー]](https://api.cheaperinference.com/dashboard/keys)を開き、 OmniRouteで使用される既存のキーを編集します。
2. 有効にする**アカウントデータの読み取り**(`account:read`) して保存します。保つ**推論を実行する**このキーがモデルリクエストも処理する場合に有効になります。
3. OmniRouteで、開きます**プロバイダーの割り当て→プロバイダーの制限**そしてリフレッシュしてください**より安価な推論**。プロバイダーが置換キー値を発行した場合は、更新する前に、保存されているプロバイダー接続を更新します。

このカードは、次の目的で使用可能な`available_usd`を使用します。**利用可能**および以下の機内保留を表示します**予約済み**。
