# OmniRoute Auto-Combo Engine (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **ユーザー向け**: すぐに始めたいですか?簡単な説明と例については、『[オートコンボ ユーザー ガイド』](../getting-started/AUTO-COMBO-GUIDE.md)を参照してください。

<!-- -->

> 適応スコアリングを備えた自己管理モデル チェーン+ゼロ構成自動ルーティング

## ゼロ構成自動ルーティング (`auto/`プレフィックス)

コンボを作成する必要はありません。 `auto`または`auto/`バリアントをクライアントで直接使用します。

### 簡単な例

| モデルID            | 行動                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 適格なプロバイダー モデル、 LKGP戦略、バランスのとれた重み                                                                                                    |
| `auto/coding`       | コーディングタスクの品質優先の重み付け                                                                                                                        |
| `auto/fast`         | 待ち時間が短く健全なプロバイダーを優先します                                                                                                                  |
| `auto/cheap`        | コスト節約の重み付け: 最後に確認された良好なプロバイダーのモデルにスコアを付けます。価格が最も重視されますが、厳密な安さ優先ではありません                    |
| `auto/subscription` | プランに含まれる割り当てのみ、ライブで検証済み。空のプールはHTTP 503 を返し、課金されたフォールバックは返されません                                           |
| `auto/thrifty`      | サブスクリプション→キーレス→無料→格安→プレミアム、一度に 1 段ずつ。請求できる                                                                                 |
| `auto/offline`      | クォータの可用性とプロバイダーの健全性 (`offline-friendly`パック) を優先します。オフラインではない推論—リクエストは引き続きリモートプロバイダーに送信されます |
| `auto/smart`        | 探索率 10% の品質優先の重み                                                                                                                                   |
| `auto/lkgp`         | 明示的なLKGP、デフォルト`auto`と同じ重みを持つ                                                                                                                |
| `auto/chaos`        | プロバイダーごとに 1 つのモデルを備えた並列パネル (デフォルトでは最大 5 つ)、1 つの回答を返します                                                             |

重みのバリアントではLKGPスティッキー性が維持されるため、 `fast`と`cheap`すべてのリクエストで最低のレイテンシや価格を保証するのではなく、優先順位を表現します。最後に既知の良好なプロバイダー内では、価格を最も重視するルートのみがモデルにスコアを付けます。他の人はプール内の最初のものを使用します。 `auto/chaos`複数のアップストリーム呼び出しを行います。 `auto/thrifty`有料の容量を使用できます。プラン クォータに戻るかどうかは、リセット時間だけでなく、更新された資格と接続のクールダウンによって決まります。 [「サブスクリプションファースト ルーティング」](./SUBSCRIPTION_LADDER.md)を参照してください。

Claude Code has its own order on plain `auto`: Claude Sonnet gets up to two tries, the second on another account if there is one, and then the request goes on in the usual order, starting with another provider if one fits the request. A Sonnet model that is too small for the request, or not known to read its images, does not go first. A conversation keeps the same Sonnet model while it answers. Picking a **Default Auto Variant** other than "Last Known Good Provider" (Settings → Routing) turns this off, but that default applies to plain `auto` from every client. Other clients and the `auto/…` routes keep their order. When the Vision Bridge moves an image request to a vision model, that still comes first.

### カテゴリ×層構成 (`auto/<category>:<tier>`)

OpenRouter スタイルのサフィックスは分離されています**どのようなルートですか**(カテゴリー)から**それを最適化する方法**(tier) なので、自由に作成できます (#4235 Phase B、 `open-sse/services/autoCombo/suffixComposition.ts`)。

- **カテゴリー**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`。 `vision`/`multimodal`ビジョン対応モデルを維持します。 `reasoning` reasoning/thinkingモデルを保持します。 `coding`および`chat`機能フィルターを追加しません。非チャット カテゴリでは、階層をオーバーライドする前に品質優先の重みを選択します。
- **階層**(スコアリングの重み/プール フィルターを選択します): `fast` (高速出荷) · `cheap` (エイリアス`floor`、コスト節約) · `reliable` (サーキット ブレーカーの健全性+レイテンシの安定性) · `free` / `pro` ( `classifyTier` —無料層とプレミアムを介してモデル層ごとにプールをフィルターします)。 `subscription`と`thrifty`、接続ベースの[サブスクリプション ラダー](./SUBSCRIPTION_LADDER.md)を適用します。

| 例                     | に解決します                                                 |
| ---------------------- | ------------------------------------------------------------ |
| `auto/coding:fast`     | 適格なプール、低レイテンシの重み                             |
| `auto/coding:cheap`    | 適格なプール、コストセーバーの重み (別名`auto/coding:floor`) |
| `auto/reasoning:pro`   | reasoning/thinkingモデルのみ、プレミアム層                   |
| `auto/vision`          | 品質第一のウェイトを備えたビジョン対応モデル                 |
| `auto/multimodal:free` | マルチモーダル対応モデル、無料利用枠のみ                     |

有効な`auto/<category>[:<tier>]`オンデマンドで解決されます。厳選されたサブセットが`/v1/models`およびダッシュボード ( `open-sse/services/autoCombo/builtinCatalog.ts`の`AUTO_SUFFIX_VARIANTS` ) でアドバタイズされます。 Category/tierフィルタリングは**デフォルトでフェールクローズされる**: 適合するモデルが一致しない場合、ルートは[HTTP 503 で拒否され](#when-an-auto-route-is-refused-http-503)ます。フィルターは`open-sse/services/autoCombo/virtualFactory.ts`の`narrowPoolByCategoryTier`です。

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true`フィルターが何も一致しない場合、レガシーcategory/tierフォールバックを完全なプールに復元します。これにより、要求された層または機能の制約が破棄される可能性があります。モデル ファミリ フィルターはそのフォールバックを使用せず、サブスクリプションのみのルーティングには検証済みのプランに含まれるキャパシティが依然として必要であり、オペレーターの設定またはAPIキーのアカウント除外によって閉じられたルートは閉じられたままになります。

### モデルファミリーと階層

`auto/<family>`、接続されているプロバイダーからの 1 つのファミリーのモデルのみを保持します。例外は`auto/zai`で、これは z.ai プロバイダーのモデルを保持します。ファミリは`open-sse/services/autoCombo/modelFamily.ts`の`MODEL_FAMILIES`です。 `/v1/models`とダッシュボードには、接続されたアカウントがサービスを提供できる各ファミリーがリストされます。

いくつかの家族は、より広い家族の 1 つの系統です。

| より広い家族  | キープする           | その中の一行                                                     |
| ------------- | -------------------- | ---------------------------------------------------------------- |
| `auto/gpt`    | すべてのGPTモデル    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | すべてのGeminiモデル | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Claudeファミリ (`auto/claude-opus`、 `auto/claude-sonnet`、 `auto/claude-haiku`、および`auto/claude-fable`) はモデルを共有しません。

ファミリはカテゴリと同じ階層を持ちます。その後、ルートは両方の部分に一致するモデルを保持します。

| 例                          | に解決します                                             |
| --------------------------- | -------------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol モデル、プランがそれらをカバーするアカウントのみ |
| `auto/claude-opus:cheap`    | Claude Opusモデル、コスト削減の重み                      |
| `auto/gpt:free`             | GPTモデル、無料利用枠のみ                                |

有効な`auto/<family>:<tier>`オンデマンドで解決されますが、ベア ファミリのみがリストされます。階層がない場合、ファミリーはデフォルトの重みを使用します。接続されたモデルが適合しない場合、ルートは[HTTP 503 で拒否され](#when-an-auto-route-is-refused-http-503)ます。

> **ライブモデルインテリジェンス:**自動ルーティングフィットネスはライブ情報によって通知されます**アリーナELO** +**モデル.dev** `ARENA_ELO_SYNC_ENABLED`フラグがオンの場合はデータを階層化します (それ以外の場合は静的フィットネス マップに戻ります)。

**使用方法:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**何が起こるのですか：**

1. OmniRoute `src/sse/handlers/chat.ts`内の`auto/`プレフィックスを検出します
2. すべてをクエリします**アクティブなプロバイダー接続**データベースから
3. 資格情報、モデルの可視性、および適格性フィルターを適用します
4. 利用可能なモデルから論理的なprovider/model候補を構築し、ディスパッチに適格なアカウントのホワイトリストを維持します
5. を構築します**仮想コンボ**メモリ内 ( DBには保存されません)
6. 選択したバリアントのウェイト プロファイル+ LKGP戦略を使用したルート

既知のツール呼び出し専用モデル ( OpenRouterのScaleDown Toolcall および Toolcall Fast、Kilo Code のScaleDown Toolcall) は、カタログ フォールバックを含め、自動的に検出される候補から除外されます。最終的なテキスト応答を生成できません。直接のモデルリクエストと明示的に設定されたコンボターゲットは引き続き利用可能です。

**主要なプロパティ:**

- ✅**常時オン:**切り替えもコンボ作成も設定も必要ありません
- ✅**動的：**現在接続されているプロバイダーを自動的に反映します
- ✅**セッションの持続性:** LKGP、最後に成功したプロバイダーが優先されるようにします。
- ✅**マルチアカウント対応:**論理的なprovider/model候補は適格なアカウントのホワイトリストを保持します
- ✅**保存されたコンボは必要ありません:**仮想構成はメモリ内に残ります。通常のルーティング メトリクスとランタイム状態は引き続き維持可能

### `auto`ルートが拒否された場合 (HTTP 503)

一部の`auto`ルートは次のとおりです。**閉まっている**: 誰もサービスを提供できない場合、 OmniRouteアクティブなカタログの残りの部分からルートを埋める代わりに、 HTTP 503 に応答します。リクエストはプロバイダーに到達せず、グローバル フォールバック モデルもリクエストに応答しません。空のルートは次の場合に閉じられます。

- モデル ファミリ (`auto/glm`)、機能 (`auto/vision`)、または`free`/`pro`層 (`auto/coding:free`)、あるいは`auto/subscription`によってフィルターします。
- オペレータの設定により、誰がサービスを提供できるかが決まります。 `freeAccessPolicy: "strict"`常に行い、 `hidePaidModels`、モデル可視性リスト、および`excludeTosAvoid`、接続されているアカウントのモデル (一時停止されているモデルや`auto`が省略したモデルであっても) をスキップするときに行います。
- APIキーはそのチャネルのアカウントを除外します (次のセクションを参照)。

他の空のルートは引き続きアクティブな接続に展開されます。

クォータの読み取り値が欠落しているだけで閉じられたルートが空のままになる場合、リクエストは最初にクォータを要求し、必要に応じてアカウントの期限切れのサインインを更新します。最大 2.5 秒待機し、拒否される前にルートを再度確認します。

独自のフィルターを持たず、設定またはキーによってのみ閉じられたルートも、ロックされたモデルが戻るのを待機します。デフォルトでは最大 90 秒ですが、[コンボが待機するの](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry)はロックのみです。 OmniRoute (たとえば、OpenAIやMistral) でモデルごとの制限がないプロバイダーからの 429 によって残されたロックは、それらの 1 つではありません。このようなロックや一時停止されたアカウントの場合、拒否は即座に行われ、残りの時間が残ります。

メッセージにはアカウント名を指定せずに理由が示されます。理由は、キーが使用できるアカウントのみを調べます。

| 理由                                                                      | 何が役立つのか                                                                                                        |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 残りの割り当てはまだ不明です                                              | しばらくしてからもう一度お試しください。問題が解決しない場合は、アカウントに再度サインインしてください                |
| 一致するアカウントは一時停止されています                                  | 一時停止が終了したらもう一度お試しください                                                                            |
| 一致するアカウントには割り当てが残っていません                            | リセット後にもう一度お試しください                                                                                    |
| 接続されたアカウントは、 ToS 「回避」とマークされたプロバイダーに属します | [コンボ] ページで [ ToSとマークされたプロバイダーを含める: 自動で回避] をオンにするか、モデルを直接リクエストします。 |
| 現在のルーティング設定またはキーは誰も残さない                            | 変更するか、別のアカウントを接続してください                                                                          |
| 一致する接続プロバイダーがありません                                      | 接続するか、別のルートを使用してください                                                                              |

待機時間がわかっている場合、応答には`Retry-After`が含まれます。 `x-should-retry: false`、待ち時間が不明であるか、60 秒を超えているため、クライアントにリクエストを繰り返さないように指示します。待機中のストリーミング リクエストは、すでに接続が開いている可能性があります。これらのヘッダーなしで、エラー イベントと同じ理由を受け取ります。

`auto`ルートのモデル エイリアスは、同じ拒否、クォータの待機、および同じ除外アカウントを受け取ります。ルート自体がロックされたモデルを待機する場合は、すぐに拒否される場合があります。

保存されたコンボのステップは拒否されません。そのルートが空の場合、次のステップが応答します。応答できるステップがない場合でも、グローバル フォールバック モデルは応答できます。プレーンな`auto`ステップは、最初にクォータを待ちます。 `auto/…`ステップではそうではありません。キーによってルートから除外されたアカウントは、ステップとしても、グローバル フォールバック モデルとしてもルートから除外されます。

### キーごとの候補制御 (#7819、レベル 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = `auto/`の後のサフィックス、またはベースチャネルのリテラル`auto` ) は**読み取り専用**ライブ到達可能性で修飾された`auto/*`チャネルの現在の候補プールをリストするエンドポイント。既存の復元読み取りを再利用します (決して raw ブレーカー`state`ではありません)。

- プロバイダーサーキットブレーカー— `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- 解決された`provider_connections`行の接続クールダウン— `rateLimitedUntil` / `testStatus` (ルートがすでにアカウントを使用している間、 `unavailable`ステータスは一時停止よりも約 1 分長く続くことがあります)
- モデル ロックアウト— `isModelLocked(provider, connectionId, model)`

各候補は、このAPIキーの`excluded`フラグも保持します。除外は API キーごとに保存されます (`auto_candidate_overrides`テーブル、移行`128`) — OmniRouteは`users`テーブルのないシングルテナントであるため、 `apiKeyId`呼び出し元ごとの実際の最も近い ID —であり、純粋な単体テスト済みの`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) を介して`open-sse/services/autoCombo/virtualFactory.ts`の候補プール チョークポイントで適用されます。フィルターは**フェールオープン**: 未設定のapiKeyId/channelまたはDBアップの失敗は両方ともプールをフィルタリングしないままにするため、オーバーライドが設定されていないオペレーターには、この機能の前とバイト同一のルーティングが表示されます。キーがチャネル上のアカウントを除外すると、空のプールは空のままになります。リクエストは除外されたアカウントに到達する代わりに[拒否され](#when-an-auto-route-is-refused-http-503)ます。

**続報に延期:**候補ごとの重み付け+明示的な順序付け (レベル 3 の—既存のweighted/priority戦略パスにフィード)、および`auto/*`チャネルごとの特定の`combo.ts`戦略の固定 (レベル 4)。シングルテナント モデルの場合、オーバーライドを API キーごとに維持するかグローバルにするかに関する未解決の質問については、 #7819プランを参照してください。

**舞台裏:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**実装ファイル:**

| ファイル                                                  | 目的                                                   |
| --------------------------------------------------------- | ------------------------------------------------------ |
| `open-sse/services/autoCombo/autoPrefix.ts`               | プレフィックスパーサー (`parseAutoPrefix`)             |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 仮想`AutoComboConfig`オブジェクトを作成します          |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | プロバイダー レジストリをモックするためのテスト フック |
| `src/sse/handlers/chat.ts`                                | 統合: 自動プレフィックスショートサーキット             |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto`システムエントリー              |

## 保存されたオートコンボのアカウント設定

Intelligent Auto エディターはオプションで**アカウント設定**セクション。各接続は、優先、通常 (デフォルト)、予約、または除外することができます。複数の接続で層を共有できます。最初の適格層内で自動選択され、そこでのscoring/router動作が維持されます。失敗した試行は残りの具体的なアカウントに移行し、通常の前に優先され、予約されます。除外された接続は、このコンボでは決して使用されません。

設定は、接続IDをキーとした`config.accountPreferences`として保存されます。

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

省略されたマップまたは空のマップは、既存のルーティングを保持します。設定では、無効な接続の有効化、API キー アクセスの許可、クォータでブロックされた候補者の復元、または予算チェックのバイパスは行われません。各試行は具体的な接続に制限されるため、アカウント フォールバックはコンボ ルーターの背後にある階層をジャンプできません。既存のセッション アフィニティは、適格なアカウントを保持することができます。ネイティブ ターンにバインドされているアカウントを除外すると、サイレントにアカウントを変更するのではなく、そのターンが停止します。

構成された環境設定では、アカウント対応の自動パスが使用されます。バインドされていないコンテキスト キャッシュ、スマート パイプライン、カオスおよびシャドウ ショートカットはディスパッチされません。これらのリクエストでは投機的なヘッジが無効になっているため、リザーブアカウントは優先アカウントと競合できません。他のコンボ戦略はこの設定を解釈しません。コンボを Auto から変更すると、後で元に戻すために保存された設定が保持されます。

## 実際のモデル ID に一致するコンボ名

`name`が裸のモデル ID と同一であるコンボ (たとえば、 `gpt-5.5`という名前のコンボ) は、**意図的でサポートされているパターン**、バグではありません。これは、 [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940)に記載されているモデル ID ごとのプロバイダー フォールバックのメカニズムです。コンボの解決はベアモデル ID の解決 ( `src/sse/services/model.ts`の`getComboForModel()` ) の前にチェックされるため、ベア ID `gpt-5.5`のリクエストは、単一プロバイダー—に直接ではなく、コンボのターゲット (例`acme-responses/gpt-5.5`、 `backup-responses/gpt-5.5`) 経由でルーティングされます。これは、 [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227)用に構築されたコンボ書き換え前優先順位を再利用し、 `tests/unit/responses-combo-resolution-3227.test.ts`および`tests/unit/combo-name-codex-responses-rewrite.test.ts`によって回帰テストされます。

コンボを作成したり、実際のモデル ID をシャドウする名前に名前変更したりすると、**決して拒否されませんでした**—これを行うと、この文書化されたワークフローが壊れてしまいます。代わりに (#8530)、 `POST /api/combos`および`PUT /api/combos/[id]` (新しい) 名前が実際のモデル ID と衝突する場合に、非ブロッキング`warning`フィールドを応答に付加します。

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

`scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) は起動時に、モデル ID をシャドウするすべての既存のコンボを列挙する 1 行の`[STARTUP]`警告もログに記録するため、( #6940ごとに意図的にではなく) 誤ってこれにヒットしたオペレーターには信号が送られます。検出ヘルパーは`src/lib/combos/modelNameCollision.ts`にあります。

## クライアントからのカスタム コンボの呼び出し

永続化コンボ (設定→コンボ) は、クライアントがコンボを送信する場合にのみ使用されます。**正確な名前**`model`フィールド—では、コンボ名のあいまいまたは部分一致はなく、 `auto/`プレフィックスも含まれません。解決順序 ( `src/sse/services/model.ts`の`getComboForModel()` ):

1. コンボ名が完全に一致 (`model: "my-combo"`)、
2. `combo/<name>`プレフィックス (`model: "combo/my-combo"`)、
3. →コンボ グロブ マッピング (`/api/model-combo-mappings`) をモデル化します。

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

よくある 2 つの落とし穴:

- **`auto`あなたのコンボを使用しません。** `auto`/`auto/*`、独自のゼロ構成候補プールを構築し、コンボの名前が文字通り`auto`である場合にのみ、永続化されたコンボを参照します (推奨されません)。コンボを介してルーティングするには、 `auto`ではなく、正確な名前—を送信します。
- **`openrouter/auto`は本物の有料OpenRouter製品です**(「Auto Best Available」)、 OmniRouteエイリアスではありません。これは、 OpenRouterレジストリ (`open-sse/config/providers/registry/openrouter/index.ts`) の単一の静的モデル エントリであり、別途請求されます。 `auto`プールから除外するには、[設定→ルーティング→有料モデルを非表示] を使用します。

この文書の元々の混乱については、 [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992)と[#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111)参照してください。

### 優先チャットコンボの確認済み過負荷フォールバック

明示的な`kind: "model"`ステップが 2 つだけある優先コンボで`config.fallbackOnlyOnConfirmedOverload`を`true`に設定します。この設定はデフォルトではオフになっており、他のコンボでは何も変更されません。これは、展開されたネストされたコンボ参照、他のエンドポイント ルート、またはグローバル コンボのデフォルトではなく、トップレベルのチャット コンボを直接呼び出すときに適用されます。

2 番目のステップは、OpenAI 互換のJSONからの構造化`provider_overloaded`拒否、または出力前のSSEエラーの後にのみ適格です。 HTTPステータスのみ、認証情報の欠落、ポリシーと予算のエラー、コンテンツ、推論、またはツール呼び出し後のエラーは対象外です。短い境界付きプローブは、未知の形式を不適格なものとして扱います。このコンボには、グローバル フォールバックや投機的ディスパッチはありません。どちらのレッグでも通常の認証、接続選択、リクエスト ポリシーのチェックが実行されるため、レート制限されたアカウントは同じモデルの次のアカウントに引き継がれます。確認されたオーバーロードは、他のアカウントを試行することなく、そのレッグをすぐに終了します。 2 番目のモデルは、ユニバーサルハンドオフメモや要約なしで、元のメッセージを取得します。

### プロンプトからコンボを選択します

`PROMPT_TAG_ROUTING_ENABLED`オンにすると (デフォルトではオフになっています)、ユーザー メッセージの先頭にある`[tag]`により、応答するコンボに名前が付けられます。クライアントは 1 つのモデルを選択したままにし、次のように入力しながらコンボを切り替えます。

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

このリクエストは`audit-pro`コンボに送られ、プロバイダーは`review the patch`を受け取ります。

- タグは、 `combo/`の有無にかかわらず、コンボ名です。大文字と小文字は、2 つのコンボが同じ名前を持つ場合にのみカウントされます。それ以外の場合は、
- 最新のタグは、別のタグが入力されるまで保持されます。クライアントは、エージェント クライアントと同様に、会話全体を送信する必要があります。
- A tag that names no combo is plain text: `[see the docs]` stays in the prompt. So does the name of an inactive combo, of a combo with no chat models, or of one the API key may not use.
- リクエストではコンボまたは`auto`ルートを要求する必要があります。モデルの→コンボ マッピングがそれをコンボに送信する場合も、具体的なモデルが常に勝ちます。
- 固定されたAPIキー、 `X-Route-Model`、事前リクエスト フック、タスクまたは Web 検索ルーティング、および推論ルールにより、選択が維持されます。
- 一部のプロバイダーは空のメッセージを拒否するため、タグだけのメッセージでもコンボが選択されますが、テキストは保持されます。

プロンプトを作成できる人は誰でも、 APIキーで使用できる任意のコンボを選択できます。他の人がプロンプトを作成するときは、キーのコンボを制限します。

<a id="how-it-works-persisted-auto-combos"></a>

## 仕組み (永続的なオートコンボ)

オートコンボ エンジンは、次を使用してprovider/model候補を動的にスコア付けします。** 16 の宣言された要素**( `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`で定義)。デフォルトの重みの合計は`1.0`になります。カスタム重みは`normalizeScoringWeights()`によって再正規化されます。 `cacheAffinity`、 `resetWindowAffinity` 、 `reliability` 3 つの因子の重みはデフォルトでゼロです。モード パックは`reliability`に`0.03`、または`reliability-first`の`0.04`の重みを与えます。 `quality` 、デフォルトで`0.03` `quality-first`に運び、 `0.02`他のパックに運びます。 `cacheAffinity` 、加重スコアの外側でプロンプト キャッシュの重複排除もゲートします。

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> ソース: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) ( `npm run docs:render-diagrams`経由で再生成)。ファイル名は歴史的なものです。ソース図とレンダリングされた図には、 `DEFAULT_WEIGHTS`で宣言された 16 個の要素すべてが示されています。

| 要素                  | デフォルトの重み | 説明                                                                                                                                                                                                                               |
| :-------------------- | :--------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429           | 残りのクォータ / レート制限のヘッドルーム [0..1]                                                                                                                                                                                   |
| `health`              | 0.1605           | サーキット ブレーカーからのヘルス スコア (CLOSED= 1.0、 HALF_OPEN= 0.5、 OPEN= 0.0)                                                                                                                                                |
| `costInv`             | 0.1429           | 逆数**ブレンド**コスト (60% 入力+ 40% 出力トークン価格、正規化) —安く、 =が高いスコア                                                                                                                                              |
| `latencyInv`          | 0.1143           | 逆 p95 レイテンシは、 —プールが高速になり、 =スコアが高くなるように正規化されました。                                                                                                                                              |
| `taskFit`             | 0.0762           | タスクタイプの適合性 (コーディング、レビュー、計画、分析、デバッグ、ドキュメント)                                                                                                                                                  |
| `stability`           | 0.0476           | 遅延標準偏差からの分散ベースの安定性—応答時間の変動スコアが低い候補                                                                                                                                                                |
| `tierPriority`        | 0.0476           | アカウント層の優先順位— Ultra = 1.0、Pro = 0.67、Standard = 0.33、Free = 0.0                                                                                                                                                       |
| `tierAffinity`        | 0.0476           | 候補者の層とマニフェストで推奨される層の間の親和性                                                                                                                                                                                 |
| `specificityMatch`    | 0.0476           | リクエストの特異性 (マニフェスト ヒント) とモデル層の一致                                                                                                                                                                          |
| `contextAffinity`     | 0.0476           | リクエストのコンテキスト ウィンドウのニーズとモデルのコンテキスト ウィンドウの間の親和性                                                                                                                                           |
| `sessionAvailability` | 0.0476           | このセッションの候補接続のOAuthセッション可用性 (`getOAuthSessionAvailability()`; 非 OAuth 接続スコア 1.0)                                                                                                                         |
| `connectionDensity`   | 0.0476           | 同じプロバイダーの接続間で負荷を分散します (集中防止)                                                                                                                                                                              |
| `cacheAffinity`       | 0.00             | このリクエストのプロンプト キャッシュ プレフィックス (`open-sse/services/combo/promptCacheAffinity.ts`) をすでに保持している可能性が最も高い接続に対するランデブー ハッシュ アフィニティ。デフォルトでは無効になっています (#8008) |
| `resetWindowAffinity` | 0.00             | クォータ リセット ウィンドウが有利な接続に対するバイアス (デフォルトでは無効)                                                                                                                                                      |
| `quality`             | 0.03             | ルーティング イベント品質トラッカーからのフィードバック駆動の出力品質信号。所見のない候補者には中立の 0.5 が与えられます。                                                                                                         |
| `reliability`         | 0.00             | 10 サンプルの下限の 24 時間の使用履歴から観察された成功シェア`1 - failureRate`(それ以外の場合はリアルタイム メトリクス)。観測値のない候補は 1.0 と読み取られます。デフォルトでは無効になっています                                 |

コールド リスタート後はメモリ内の`quality`トラッカー (`open-sse/services/routing/quality.ts`) が空になるため、最初の観測結果が得られるまでは、すべての候補が中立の`0.5`をスコアします。

> **読み取り不能なクォータ (#15347)。**プロバイダーにクォータ フェッチャーがあるが、読み取り可能なものを何も返さない場合 (フェッチの失敗、認証情報の欠落、メッセージのみの使用、または解析可能な`windows`や有限`percentUsed`( `percentUsed: null`を含む) がない不正なスナップショット)、候補者は`quota`軸で`0`スコアし、その最終スコアには`UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`) が乗算され、同じソフト ペナルティになります。パターンを接続ステータスペナルティとして使用します。失敗した使用状況の読み取りは、プロバイダーではなくテレメトリに関する証拠であるため、100%-usedが確認されたものを含む実際の読み取り値よりも厳密にランク付けされますが、ハードブロックされたり削除されたりすることはありません。上限のないプロバイダーは、 `unlimited: true`を報告し、フル クォータとしてスコアを記録します。クォータ フェッチャーが登録されていないプロバイダーにはテレメトリ ソースがまったくなく、デフォルトの`100`が維持されます。

**和：** `DEFAULT_WEIGHTS`で宣言された`0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` ;ユーザー設定の重みは、スコアリングの前に`normalizeScoringWeights()`によって分布に再正規化されます。

## モードパック

`open-sse/services/autoCombo/modePacks.ts`には 6 つの事前定義された重みプロファイル。各パックはデフォルトの重みを完全に置き換えて、選択を 1 つの目標に偏らせます。すべてのパックの合計はすでに`1.0` (小数点第 4 位で表示される`0.9999` ) になるため、パックがアクティブなときに`normalizeScoringWeights()`を修正する意味はありません—以下の値は、四捨五入してスコアラーが適用する値です。

| 要素                  | 高速発送   | コスト削減 | 品質第一   | オフライン対応 | 信頼性第一 | カオスモード |
| :-------------------- | :--------- | :--------- | :--------- | :------------- | :--------- | :----------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752     | **0.3324**     | 0.1133     | 0.0376       |
| `health`              | 0.2667     | 0.1810     | 0.1714     | 0.2667         | **0.3524** | **0.4000**   |
| `costInv`             | 0.0276     | **0.3324** | 0.0276     | 0.0752         | 0.0181     | 0.0140       |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476     | 0.0476         | 0.0476     | 0.0186       |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524** | 0.0000         | 0.0952     | 0.1905       |
| `stability`           | 0.0000     | 0.0476     | 0.1429     | 0.0952         | 0.1905     | 0.1714       |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276     | 0.0376         | 0.0276     | 0.0040       |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000     | 0.0000         | 0.0000     | 0.0000       |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000     | 0.0000         | 0.0000     | 0.0000       |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000     | 0.0000         | 0.0000     | 0.0186       |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476     | 0.0476         | 0.0476     | 0.0476       |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000     | 0.0000         | 0.0000     | 0.0000       |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476     | 0.0476         | 0.0476     | 0.0476       |
| `quality`             | 0.02       | 0.02       | **0.03**   | 0.02           | 0.02       | 0.02         |
| `reliability`         | 0.03       | 0.03       | 0.03       | 0.03           | **0.04**   | 0.03         |

注:

- **パックには`quality`と`reliability`が含まれます**(`quality 0.02`、 `quality-first 0.03`; `reliability 0.03`、 `reliability-first 0.04`) 、ウェイト マップを完全に置き換えます (`weights = pack`、マージではありません)。 `DEFAULT_WEIGHTS` `quality 0.03 / reliability 0`を伝送します。 `balanced`/`default`を選択するとこれらのデフォルトが維持され、パックを選択すると上記のパックの値が使用されます。コールド プール (まだ観測されていないため、 `quality 0.5`および`reliability 1`) では、これら 2 つの要素により、汎用パック (`0.03 + 0.01`) の下に`+0.04`が追加され、 `quality-first`の下に`+0.045`追加され、 `reliability-first`の下に`+0.05`追加されます。
- `tierAffinity`、 `specificityMatch`および`resetWindowAffinity` 、すべてのパックで明示的に`0`です。
- 各パックの重点の概要:
  - **高速発送**→ latencyInv 0.3048 + health 0.2667 (低遅延、健全な接続)
  - **コスト削減**→ costInv 0.3324 (最も安いトークンが勝ち)
  - **品質第一**→ taskFit 0.3524 +安定性 0.1429 +品質 0.03、どのパックの中でも最高 (タスクに最適なモデル、一貫性)
  - **オフライン対応**→クォータ 0.3324 + health 0.2667 ( speed/costに関係なく最大ヘッドルーム)
  - **信頼性第一**→健全性 0.3524 +安定性 0.1905 +信頼性 0.04、どのパックの中でも最高 (驚きは最も少ない)
  - **カオスモード**→ health 0.4000 + taskFit 0.1905 ( `auto/chaos`パネル メンバーに割り当てる重みパック。並列ファンアウトはこれらの重みを読み取らず、これは障害挿入プロファイルではありません。 [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out)を参照)

### リクエストごとの制御 (ヘッダー) — #6023 / #6024 / #6025 / #3470

`auto`コンボを操作可能**リクエストごとに**コンボの保存された設定を変更することなく、3 つのヘッダーを介して。これらは`auto`戦略にのみ、またそれらを運ぶリクエストにのみ適用されます。コンボの保存された`modePack`/`budgetCap`/`budgetFallback`は、ヘッダーが存在しない場合に使用されます。

| ヘッダ                        | 受け入れる                                                                                                                                                                                               | 効果                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | プリセットのエイリアス (`fast`、 `balanced`、 `quality`、 `cheap`、 `reliable`、 `offline`) または生のパック名 (`ship-fast`、 `cost-saver`、 `quality-first`、 `offline-friendly`、 `reliability-first`) | このリクエストのスコアリングの重みをオーバーライドします。 `balanced`/`default`はデフォルトの重みを強制します (パックなし)。不明な値は無視されます (構成は保持されます)。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `X-OmniRoute-Budget`          | 正の数 (リクエストごとの最大USD )                                                                                                                                                                        | ハードコスト上限: 推定コストがそれを超える候補者は、選択前にフィルタリングされます。いつ何が起こるか**毎**それを超える候補は、以下の`X-OmniRoute-Budget-Fallback`によって制御されます。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (デフォルト、エイリアス: `cheapest-viable`、 `soft`) または`strict` (エイリアス: `block`、 `hard`)                                                                                            | `cheapest`: まだ上限を超えているにもかかわらず、世界的に最も安価な候補に戻ります (従来の動作)。 `strict`: —の選択を拒否します。リクエストは静かに過剰消費するのではなく、 `HTTP 402`で高速に失敗します。不明な値は無視されます。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `X-OmniRoute-Effort`          | `auto` (他の値は予約されています)                                                                                                                                                                        | OpenAIチャット完了ターゲットでは、ゲートウェイは、現在のターンより前の最後のユーザー メッセージ、コンテキストの長さ、およびツールの結果から`auto`を`low`、 `medium` 、または`high`に解決します。ツール ループ内の作業を安定させるために、最後のユーザー メッセージ以降のイベントは無視されます。明示的なクライアント制御が優先されます。ブール値`exclude`のみを含む`reasoning`オブジェクトは可視性を制御するため、各コンボ ターゲットは引き続きそのエフォートを適用できます。ゲートウェイは`exclude`保持し、そのオブジェクトを受け入れるターゲットに`reasoning.effort`を追加します。ヘッダーはClaudeまたはGeminiターゲットには影響しません ( `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`参照)。たとえば、 `reasoning: {"exclude": true}`の場合、 `-medium`プライマリと`-xhigh`フォールバックは両方とも隠れた推論を要求しますが、異なるエフォート レベルを使用します。 `reasoning: {"exclude": true, "effort": "low"}`を送信すると、両方の試行で`low`が保持されます。可視性フラグだけでは、リクエストが適応的な取り組みに組み込まれることはありません。 |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

解決策は純粋な関数 (`open-sse/services/autoCombo/requestControls.ts`) です。解決された値は、エンジンの既存の`config.modePack` / `config.budgetCap` / `config.budgetFallback`入力にフィードされます。コンボに保存された`config.budgetFallback` (「厳密」 | 「最も安い」) は永続的なポリシーを設定します。単一のリクエストの場合、ヘッダーはそれをオーバーライドします。

ソフト バジェットの場合、ルーター戦略に関係なく、最初の選択と再試行には同じ適格なモデルのセットが使用されます。少なくとも 1 つのモデルが適合する場合、推定コストが上限を超えるモデルには失敗しません。最初の候補がどれも適合しない場合は、推定値が最も低いモデルのみが最初の再試行順序に残ります。それ以外の場合は適格な同族リカバリでも、コンボにリストされていない兄弟を使用できますが、上限内の既知の推定値 (またはソフト フォールバックが適用される場合は最低推定値以下) に限ります。予算が厳しい場合、回復の見積もりも上限内に把握しておく必要があります。

## すべてのルーティング戦略

OmniRouteのコンボ エンジンがサポート**22 のルーティング戦略**( `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`で宣言)。 Auto Combo エンジン自体は`auto`戦略の下で公開されます。他のものは持続的なコンボに使用できます。

| 戦略                | 説明                                                                                                                                                                                                                                                                                                                                                                          |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | 明示的な優先順位を持つ最初のターゲットの順序付きリスト                                                                                                                                                                                                                                                                                                                        |
| `weighted`          | ターゲットの重みによるリクエストごとの比例ランダム描画。他のターゲットはフォールバックになります (以下を参照)                                                                                                                                                                                                                                                                 |
| `round-robin`       | ターゲットをスティッキー バッチで順番に循環します (デフォルトではターゲットごとに 3 回成功します。以下を参照)。                                                                                                                                                                                                                                                               |
| `context-relay`     | 優先順位と、会話が別のアカウントに移動するときの引き継ぎの概要                                                                                                                                                                                                                                                                                                                |
| `fill-first`        | 次のターゲットに進む前に、各ターゲットの割り当てを満たしてください                                                                                                                                                                                                                                                                                                            |
| `p2c`               | 2 つのターゲットをサンプルし、より健全で高速なターゲットを優先します                                                                                                                                                                                                                                                                                                          |
| `random`            | リクエストに応じて新鮮なフィッシャー・イェーツをシャッフルします。連続したリクエストは同じターゲットで開始できます                                                                                                                                                                                                                                                            |
| `least-used`        | このコンボで記録されたリクエストが最も少ないターゲットを選択します (モデル+アカウントごと)                                                                                                                                                                                                                                                                                    |
| `cost-optimized`    | 最初にカタログ入力トークンの最低価格を試してください。不明な価格は最後に残ります（最終的なリクエストコストではありません）                                                                                                                                                                                                                                                    |
| `reset-aware` ⭐    | 残りのセッションと週ごとのクォータ、およびリセットの緊急性をスコアします。近い関係は回転する                                                                                                                                                                                                                                                                                  |
| `reset-window`      | クォータ ウィンドウが最も早くリセットされるターゲットを優先する                                                                                                                                                                                                                                                                                                               |
| `expiry-first`      | クォータが未使用のまま期限切れになるアカウントを最初に使用します—最も近いリセット期限で最も多く残っているものが最初に使用されます。                                                                                                                                                                                                                                           |
| `headroom`          | クォータのヘッドルームが最も多く残っているターゲットを選択します                                                                                                                                                                                                                                                                                                              |
| `quota-weighted`    | クォータの可用性と実行中の負荷に基づいてリクエストを分散します。セッションアフィニティを維持する                                                                                                                                                                                                                                                                              |
| `strict-random`     | コンボごとにデッキをシャッフル: すべてのターゲットは再シャッフルする前に 1 回使用されます。あるサイクルの最後が次のサイクルを開始することはありません                                                                                                                                                                                                                         |
| `auto`              | 自動コンボ スコアリング (16 要素) —使用する**推奨**                                                                                                                                                                                                                                                                                                                           |
| `lkgp`              | Last-Known-Good Path (最後に成功したプロバイダーにピン留めし、ルールにフォールバックします)                                                                                                                                                                                                                                                                                   |
| `context-optimized` | 最初に既知の最大のコンテキスト ウィンドウを試します (解決されたモデル機能の制限)                                                                                                                                                                                                                                                                                              |
| `cache-optimized`   | プロンプト プレフィックスをキャッシュに保持する可能性が高い適格な接続を優先します (`open-sse/services/combo/promptCacheAffinity.ts`、 #8008)                                                                                                                                                                                                                                  |
| `fusion` 🧬         | モデルのパネルを並行してファンアウトし、審査員によって 1 つの答えを合成します (下記を参照)                                                                                                                                                                                                                                                                                    |
| `pipeline`          | ターゲットを順番に実行し、各ステップの出力を次のステップの入力にスレッドします。最終的な答えのみが返されます (#6396)                                                                                                                                                                                                                                                          |
| `jev`               | ユーザーがランク付けした好みのリスト。 Jev は、このリクエストに対してどのエントリが実行されるかを許可します。勝者が先で、残りは順番を守ります。有料: `COMBO_JEV_STRATEGY_ENABLED`がオンの場合にのみ呼び出されます (デフォルトはオフ)。各呼び出しは、境界付きの抜粋、または検索クエリまたはページURLを api.typesafe.ai に送信します。利用できない場合は注文に戻ります (#15276) |

⭐ = v3.8.0 の新機能 · 🧬 = v3.8.36 の新機能

`jev`戦略は、 `COMBO_JEV_STRATEGY_ENABLED`が有効な場合にのみ、有料のTypeSafe呼び出しを行います。保存されたTypeSafeキーだけでは有効になりません。フラグをオフにすると、コンボは呼び出し (`open-sse/services/combo/jevAsk.ts`) を行わずにオペレーターの順序を維持します。 OmniRoute送信するユーザー テキストを見つけられなかった場合も、コンボは呼び出しを行わずにその順序を維持します。 `messages`、 `input`、 `prompt`のみを読み取るため、再ランク、 `input`がリストである埋め込みリクエスト、テキストのない会話内の画像、チャットのみに`jev`選択したコンボでの検索またはページ取得がカバーされます。

コンボは、 `search`または`web-fetch`ルートとして`jev`選択することもできます。このルートは、検索クエリまたはページURLを api.typesafe.ai に送信しますが、結果やページ テキストは送信されません。 URLは、そのユーザー情報、そのフラグメント、および`open-sse/services/combo/jevWebCapabilities.ts`の許可リストにないクエリ パラメーターがありません。そのパスはそのまま送信されます。 Jev が選択したプロバイダーが最初に実行され、他のすべてのターゲットはフォールバックとして注文に残ります。

### 優先順位と互換性の要求

`priority`コンボに保存された順序から始まります。これはベースラインであり、最初に構成されたターゲットがすべてのリクエストに対して試行されることを保証するものではありません。

たとえば、短いリクエストでは保存された順序を維持できますが、長いリクエストでは最初にランクの低いモデルを試すことができます。リクエストがターゲットの既知のコンテキスト制限を超えると推定され、複数の候補が残っている場合、互換性フィルターは適合すると思われるターゲットを昇格させることができます。見積もりには、入力予算と要求された出力予算の両方を含めることができます。プロモートされたターゲットは保存された順序を維持し、サイズが小さいか不明なコンテキスト ウィンドウを持つターゲットも同様に保存された順序でそれに続きます。サイズが小さいコンテキスト ウィンドウや不明なコンテキスト ウィンドウは、それ自体では厳密な除外にはなりません。 1 つのケースでは、依然としてフィッティング ターゲットの順序が変更されます。推定値が手動コンテキスト オーバーライドを超えているが、その 5 倍を超えていない場合、保存されたオーバーライドを持つフィッティング ターゲットが最初に実行され、次にその手動オーバーライド ターゲット、次にカタログのみから制限が得られるフィッティング ターゲットが続きます。保存されたオーバーライドは、自動モデル検出およびオペレーター編集によって取得される場合があります。

コンボ オプション`demoteZeroOutputHeadroom`はデフォルトでオフになっており、要求された出力の順序も変更できます。これをオンにすると、リクエストが推論を要求し、推論ターゲットの既知の出力上限が`max_tokens`に等しい場合、推論は回答が開始される前にバジェット全体を使用する可能性があるため、既知のより大きな上限を持つ後続のターゲットがその前に試行されます。コンボの詳細設定でこれをオンにするか (「最初に、より多くの出力ルームを持つモデルを試してください」)、コンボの`config`で設定します。グローバル コンボはデフォルトであり、プロバイダー オーバーライドはそれを拒否します。

このオプションは順序を変更するだけです。クライアントの`max_tokens`引き上げることは決してないので、それ自体で、より大きな上限 (`open-sse/services/reasoningTokenBuffer.ts`) を持つターゲットに同じ値を送信します。大きい天井は 2 つの場合に使用されます。

- OpenAI 形式のリクエストは、数値的思考バジェットを備えたクロード形式のターゲットに送信されます。トランスレーターは、その予算をターゲットの上限 (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`) まで`max_tokens`に追加します。
- `OMNIROUTE_REASONING_MIN_BUDGET`要求された値を超えて設定されています。次に、 OmniRoute `max_tokens`そのフロア、ターゲットの天井まで上げます。

変更を制限するものは次の 5 つです。

- クォータを使い果たした場合にのみ前進するように設定された目標はそのままの位置を維持し、その後の目標がそれを上回ることはありません。
- `weighted`コンボでは、ステップのウェイトが`0`であるターゲットは決して先に進みません。それはフォールバックのままです。
- 未知のコンテキスト ウィンドウを持つターゲットは、適合することがわかっているコンテキスト ウィンドウを決して通過しません。
- ターゲットがあるコンテキスト グループから別のコンテキスト グループに移動することはありません。リクエストがターゲットの既知のコンテキスト制限を超えると推定される場合、保存されたコンテキスト オーバーライドを持つフィッティング ターゲットは、出力ルームが残っていなくても、カタログのみのターゲットよりも先に進むグループを形成します。 `priority`と`auto`推定値が手動コンテキスト オーバーライドを超え、その 5 倍を超えない場合にのみグループを分割します (`open-sse/services/combo/comboStructure.ts`)。
- `outputLimitAdvisory: true`保存された順序を保持します。

このオプションは、 `round-robin`、 `jev`、 `fusion`、および`pipeline`コンボには効果がありません。また、 `nestedComboMode: "execute"`を使用してネストされたコンボを実行するコンボのエントリの順序も変更しません。ネストされたコンボは独自の設定に従います。 `cost-optimized`、 `least-used`、 `random`などの戦略では、プロンプトキャッシュ アフィニティが後で実行され、ターゲットを再度並べ替えることができます。 `context-relay`では、クライアントがトップレベルまたは`metadata` (`open-sse/services/combo/targetResolution.ts`) で`prompt_cache_key`送信するときにのみ発生します。

これとは別に、 `evalRouting`が有効になっている場合は、互換性フィルターが実行される前に、対象となる最近の評価結果によってターゲットを並べ替えることができます。

順序の変更を調査するときは、実際のリクエストに対して試行されたターゲットを保存されたリストと比較します。 eval 駆動のルーティングだけでなく、ターゲットのコンテキスト ウィンドウやオーバーライドもチェックします。 `Trying model N/M`ログには、構成されたスロットではなく、リクエストの試行順序内の位置が示されます。 MCPツール`omniroute_simulate_route`構成されたリストからフォールバック ツリーを報告します。コスト計算にはリクエスト本文ではなくトークン見積もりを受け入れ、ライブリクエスト互換性フィルターは実行しません。したがって、短いプローブまたはシミュレーションでは、長いリクエストとは異なる順序が表示される可能性があります。

### `weighted`セマンティクス

`weighted`は**リクエストごとの比例ランダム抽選**(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`)、イコライザーではありません:

- それぞれのリクエストが描画されます**1つ**確率`weight / totalWeight`のステップ。残りのステップは、そのリクエストのフォールバック チェーンとして重みの降順で並べられます。
- 重みが`0` (または欠落) であるステップは、**描かれたことがない**他のステップの重みは> 0 —ですが、描画されたステップが失敗した後のフォールバックとしてのみ機能します。ときのみ**全て**重みが 0 の場合、選択は均一になります。
- ターゲットがすべて使用不可—プロバイダー サーキット ブレーカー`OPEN`、接続クールダウン、モデル ロックアウト—であるステップは、それが発生する前 (`open-sse/services/combo/targetResolution.ts`) に描画から削除されるため、単一の正常なステップが一時的にすべてのリクエストを獲得できます。
- `stickyWeightedLimit` (コンボ構成、デフォルトでは`1` =オフ) は、再描画する前に、その回数の連続成功に対して描画されたステップを固定します。

厳密なローテーションを行うには、 `round-robin`を使用します。 `weighted`に等しい重みを付けると、厳密な—バランスではなく統計的な—が得られます。

### エージェントパイプラインモード

少なくとも 2 つのモデルを含む`pipeline`コンボは、 `config.agenticOrchestration.enabled`を使用してplanner/executorルーティングを選択できます。最初のターゲットが計画と最終的な答えを所有します。 2 番目のターゲットはクライアント ネイティブ ツール呼び出しを発行します。 OmniRoute、リクエスト プロトコルからツール結果の継続を検出し、プランナーに別のツール ラウンドが必要かどうかを尋ね、実行者またはプランナーのいずれかをクライアント側の最終ステップに動的にします。

オプションの`config.agenticOrchestration.contextCompaction`、各プランナーまたはエグゼキューターがディスパッチされる前に、個別のペイロード バジェットを適用します。明示的に有効にします。

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

これらは、トークン コンテキスト ウィンドウや保証されたアップストリーム制限ではなく、オペレーターによって選択されたシリアル化されたJSON文字バジェットです。正確なモデルIDsはデフォルトをオーバーライドします。しきい値を超えると、圧縮によって同一のツール定義が削除され、大きすぎるツールの証拠がダイジェストでトリミングされ、古い完全な履歴グループが目標比率に向けて削除されます。 system/developer命令、最新のユーザー要求、並列calls/resultsを含む最後のツール ラウンド、およびGeminiの主要なルーティング命令が保持されます。最上位の命令とツール設定は保持されます。省略マーカーは削除された履歴を記録します。これは決定論的なトリミングであり、意味論的な要約ではありません。固定されたコンテキストが依然としてバジェットを超えている場合、リクエストはモデルに接続する前に 413 を返します。圧縮が無効になっているか、しきい値を下回っている場合、リクエストは変更されずに通過します。

On tool-result continuations, OmniRoute also stops execution when two consecutive completed rounds repeat the same tool calls with unchanged results, or when every explicitly marked result in two consecutive rounds failed. Changed results permit repeated calls (for example, polling). The guard resets on a fresh user request, groups parallel calls into one round, and supports Anthropic, Chat Completions, Responses and Gemini histories. The planner receives the reason and owns the final answer even if it requests another tool round.

2 番目のターゲット以降の追加モデルは、順序付けされたエグゼキュータ バックアップです。失敗したHTTP応答またはトランスポート例外は次の実行者に進み、同じプランナーの決定とネイティブ ツールを保持しますが、その実行者独自のステップ プロンプトと解決された接続が保持されます。最初の成功した応答は、 SSEストリーミングを含めて変更されずに返されます。ストリームが正常に開始された後の失敗は、ここでは再試行できません。すべてのエグゼキュータが失敗した場合は、最後の失敗が返されます。クライアントはディスパッチを中止します。

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

エグゼキュータは、1 つの応答で複数の独立した呼び出しを発行する場合があります。依存呼び出しは、後のクライアント ツールの結果ターンで処理され、プランナーがすべての結果を確認します。 `maxToolRounds`デフォルトは`8`で、 `1`–`32`を受け入れます。到達したら、プランナーは利用可能な最良の最終答えを導き出す必要があります。内部プランナーの決定はバッファリングされますが、選択されたクライアント側の応答は元のストリーミング設定を保持します。

### `round-robin`スティッキー バッチとアカウントの拡張

ラウンドロビンは、ステップごとに 1 つのリクエストではなくバッチ処理されます。

- `stickyRoundRobinLimit` (コンボ構成、次に`comboStickyRoundRobinLimit`、次に`settings.stickyRoundRobinLimit`、デフォルト**3** ) は、ローテーションする前に、同じ回数の連続成功の間、同じターゲットを維持します。 1 リクエストのローテーションの場合は、コンボ オーバーライドを`1`に設定します。コンボエディターには、有効な値とその値がどのレイヤーから来たのかが表示されます。
- `connectionAwareExpansion` (コンボ構成、次に設定、デフォルト**間違い**) ローテーションの前に、プロバイダーレベルの各ステップをアカウントごとのターゲットに拡張します。グループ B 戦略 (優先順位、加重、ラウンドロビン、ランダム、p2c、最小使用、コスト最適化、lkgp、フィルファースト、厳密ランダム、コンテキスト最適化、キャッシュ最適化、コンテキストリレー、フュージョン、パイプライン、jev) は、これがオンになるまでプロバイダー レベルのビューを保持します。コンボエディターは継承/オン/オフを公開します。継承はグローバルデフォルト (オフ) を使用します。
- プロンプトキャッシュローカリティルーティング (`promptCacheAffinityEnabled`、デフォルト)**真実**) 固定された接続の順序を変更して、一致するキャッシュ キーが 1 つのアカウントに残るようにします。これは、固定されたアカウントごとのステップにわたるラウンドロビンおよび加重ローテーションよりも優先されます。厳密な回転が必要な場合は、設定→ Combo のデフォルトでオフにしてください。コンボごとのオーバーライドはありません。

1 つのモデルで複数のアカウントをローテーションする場合は、**動的アカウントの 1 ステップ**(空の`connectionId`、プール全体) スティッキー制限`1`があり、3 つの固定された`connectionId`ではありません。固定されたステップとアフィニティは、 RRカウンターが進んでいる間でも同じアカウントに折りたたまれます。

### 推論抑制 (オプトイン)

デフォルトでは、コンボは最初のイベントが推論を伝える瞬間にストリーミング ターゲットをコミットします。しばらくの間理由を考えてからカットされるターゲットはすでにストリームをコミットしているため、コンボはきれいにフェイルオーバーできません。ホールドバックは、それを要求するコンボのギャップを埋めます。

- 機能フラグ`COMBO_REASONING_HOLDBACK_ENABLED`が必要です (デフォルト**オフ**) と`retainReasoningBeforeAnswer: true`コンボに組み込む**自分の**構成。設定→ Combo のデフォルトでは決して許可されません。
- 範囲: プレーンテキストの履歴 (ツール、ツールの結果、メディアなし)、バインドされたセッションや固定モデルなし、および順次ディスパッチ (ヘッジなし、保護された優先ターゲットなし) を含むストリーミング、単一選択のチャット完了リクエスト。それ以外は今日の動作を維持します。これはターゲットごとの最初の出力ゲート内で実行されるため、 `0`超えるターゲットごとのタイムアウトも必要です。タイムアウトが無効になっていると、ホールドバックは適用されず (推論ストリームは通常どおり)、ランナーはターゲットを指定する警告をログに記録します。
- ターゲットが推論、ロール イベント、またはコメントのみを送信している間、ストリームは保持されます。最初の応答トークン、ツール呼び出し、拒否、終了理由、または認識されないフレームがコミットされ、保持されているすべてのバイトが順番にクライアントに 1 回到達します。せいぜい**64 KiB**が保持され、ターゲットの残りの最初の出力予算が引き続き適用されます。
- 推論中にターゲットがカットされたり、タイムアウトになったり、上限を超えたりすると、コンボは次のターゲットに移動します。推論のみを行った後でターンが出力制限 (`finish_reason` `length`、または生の`max_tokens`) で終了した場合も同じことが起こります。そのターゲットは何もクライアントに到達せず、後のターゲットが応答しない場合、コンボは集約された`502`エラーを返します。カットまたはタイムアウトのみがドラフトとして残ります。オーバーフローと出力制限は決して転送しません。ドラフトは、コンボの`reasoningCheckpointProviders`にプロバイダーがリストされているターゲットにのみ転送され、認証情報形式の文字列が編集された先頭のシステム メッセージ内で信頼できないJSONデータとして引用されます。リストされていないターゲット、またはツールを呼び出す可能性のあるリクエストは、元の本文を取得します。署名、暗号化、または非表示の推論が下書きに含まれることはありません。
- ドラフトはリクエストに対してのみメモリ内に存在します。これはログに記録されることはなく、転送するディスパッチはログなしリクエストのように処理されます。通話ログ、パイプライン キャプチャ、または保持されたリクエスト ペイロードは、それを運ぶ本体を保持します (使用量カウンターと結果は記録されます)。

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### 切断されたストリームの再開 (オプトイン)

上記のホールドバックは、推論中のカットを処理します。答えの一部がクライアントに到達した後のカットは別のケースです。コンボは次のターゲットでそれを再開できます。

- 機能フラグ`COMBO_STREAM_CHECKPOINT_ENABLED`が必要です (デフォルト**オフ**)、コンボの`resumeStreamFromCheckpoint: true`**自分の**config と空ではない`reasoningCheckpointProviders`;リストされたプロバイダーの後のターゲットのみが引き継ぐことができます。 `retainReasoningBeforeAnswer`は必要ありません。
- スコープはホールドバックと同じです (ストリーミング、単一選択のチャット完了、プレーンテキストの履歴、バインドされていないセッションまたはピン留めされたモデル、順次ディスパッチ)。
- `maxGlobalAttempts`の 1 つのスロットを使用して、カットごとに 1 つの置換が通常のゲートで許可されます。配信されたテキストから正確なアンカーをエコーする必要があります。クライアントはその後に続くものだけを受け取ります。一致するアンカーがない場合、または何らかの障害が発生した場合、クライアントはプレフィックスを保持し、元の障害を取得します。

詳細、制限、および同じターゲット継続に対する優先順位: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in)。

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Fusion 戦略

`fusion` は、単一のターゲットを選択**しない**唯一の戦略です。プロンプトを
**すべてのパネルモデルへ並列に**展開し、設定可能な**ジャッジモデル**が
すべてのパネル応答から単一の最終回答を合成します。アップストリームの `decolua/9router`
（OpenRouter の Fusion 設計）から移植されており、実装は `open-sse/services/fusion.ts` にあります。

仕組み：

0. **ツール付きリクエストのバイパス** — 空でない `tools` 配列を持ち、かつ
   `tool_choice` が明示的に `"none"` ではないリクエストは、パネルを完全にスキップします。
   そのリクエストは単一モデル（設定されたジャッジ、または `panel[0]`）へ直接ルーティングされ、
   `tools`/`tool_choice` は変更されずに渡されます。パネルメンバーはツールへアクセスできず、
   ジャッジの合成指示ではツール呼び出しを出力しないよう促されるため、エージェント型／ツール呼び出し型クライアントは、
   合成された文章ではなく、実際のツール呼び出し判断を受け取れます（#6771）。
1. **ファンアウト**（ツールなしのリクエストのみ）— プロンプトはすべてのパネルモデルへ
   同時に送信され、ツールを取り除いたうえで非ストリーミングが強制されます（ジャッジが合成するには
   完全な文章が必要なためです）。
2. **クォーラム猶予付き収集** — `minPanel` 件の回答が到着するとすぐに、遅れているモデル向けの
   短い猶予タイマーが開始されます。その後、収集できた回答を使用して Fusion が続行されます。
   これにより、最も遅いモデルが実時間に与えるペナルティを抑えつつ、ハードタイムアウトによる上限も設けられます。
3. **ジャッジによる合成** — パネルの回答は匿名化され（`Source 1`、`Source 2`、… — これにより
   ジャッジはモデルのブランドではなく内容を評価します）、ジャッジへ渡されます。ジャッジは、
   合意点／矛盾／部分的な網羅／固有の洞察／見落としを分析したうえで、信頼できる回答を
   **1 つ**作成します。ジャッジ呼び出しではクライアントの元の `stream` フラグとツールが維持されるため、
   ストリーミングと後段でのツール利用は引き続き機能します。
4. **グレースフルデグラデーション** — パネル回答が 0 件 → `503`、生き残った回答がちょうど 1 件 →
   その回答を直接返します（合成対象がないため）。単一モデルのパネルも直接回答します。

パネルメンバーには、別のコンボを参照する `combo-ref` ステップ（`{kind: "combo-ref", comboName: "..."}`）も
使用できます。この場合、参照先コンボ自身のターゲットをファンアウトするのではなく、そのコンボへの完全な再帰ディスパッチを行う
**1 つのブラックボックス型パネル音声**として解決されます。また、`combo-ref` を使用する他のすべての戦略ですでに使用されているものと
同じ深度／循環保護が適用されます（#6764）。

### 設定

コンボの `config` blob で設定します（スキーマ移行は不要です。既存の
`combos` テーブルを再利用します）。

| フィールド                               | 型       | デフォルト         | 目的                                                                        |
| :--------------------------------------- | :------- | :----------------- | :-------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | 最初のパネルモデル | 最終回答を合成するモデル                                                    |
| `config.fusionTuning.minPanel`           | `number` | `2`                | 猶予タイマーを開始する前に必要な成功回答数（`[2, panelSize]` の範囲に制限） |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`             | クォーラム到達後、遅れているモデルを待機する時間                            |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`            | 1 つの停止したモデルによってリクエストが滞留しないようにする絶対上限        |

デフォルト値は `FUSION_DEFAULTS`（`open-sse/services/fusion.ts`）で定義されています。

### 例

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

その後は、他のコンボと同様に呼び出します：`{"model":"fusion-panel","messages":[...]}`。

## 仮想オートコンボファクトリー

オート コンボ エンジンには、事前定義されたコンボは必要ありません。代わりに、 `open-sse/services/autoCombo/virtualFactory.ts`その場で候補を構築します。

1. `getProviderConnections({ isActive: true })`をプルします (すべての有効な接続)
2. 有効な資格情報 (APIキーまたは`hasUsableOAuthToken()`経由の期限切れでないOAuthトークン) を持つものにフィルターします。
3. モデルの可用性に関する`getProviderRegistry()`との相互参照+価格設定
4. 各タプル`(provider, model, connection)`に対して、 `VirtualAutoComboCandidate`を構築します
5. `connection.defaultModel` (またはレジストリの最初のモデル) をディスパッチターゲットとして選択します
6. 16 要素`scorePool()`とバリアントのウェイト パックを使用して各候補をスコアリングします
7. 結果として得られる`handleComboChat()`のメモリ内`AutoComboConfig`を返します— DBに永続化されません

これはつまり**`auto/*`が有効になっている新しいプロバイダーを追加すると、候補プールが自動的に拡張されます**—手動によるコンボ編集は必要ありません。仮想コンボはリクエストごとに再構築されるため、新しく追加された接続または新しく正常な接続はすぐに選択されます。

候補ビルダーは、現在のSQLite値が変更されていない場合にのみ、デコードされた同期カタログ行とカスタム カタログ行を再利用します。候補プールはキャッシュされないため、カタログの編集と削除は次のビルドに反映されます。

## 自己修復

- **一時的な除外**：スコア < 0.2 → 5 分間除外（段階的バックオフ、最大 30 分）
- **サーキットブレーカー対応**：OPEN → 自動的に除外、HALF_OPEN → プローブリクエスト
- **インシデントモード**：50% 超が OPEN → 探索を無効化し、安定性を最大化
- **クールダウン後の復旧**：除外解除後、最初のリクエストはタイムアウトを短縮した「プローブ」として実行

## 盗賊の探索

リクエスト (構成可能) の 5% は、探索のためにランダムなプロバイダーにルーティングされます。インシデントモードでは無効になります。

使用可能なアカウントをすでに持っている会話は、ランダムな抽選には関与しません。移動には上流のプロンプト キャッシュが消費されるため、探索も近いスコア間のローテーションも会話を移動しません。より安価なモデルが入手可能な場合でも、開始時のモデルに残ります。別のモデルの価格上の優位性は、そのモデルの移動には考慮されず、より高い価格は依然としてそのモデルに対して考慮されます。別の候補者のスコアがその利点を持たずに少なくとも 0.1 高い場合 (たとえば、両方が測定され、もう一方の方がはるかに速い場合)、そのモデルがリクエストの予算を超えている場合、またはそのアカウントが一時停止されている場合、クォータ外、またはAPIキーのリスト外である場合、モデルを変更します。レイテンシが測定されていないモデルは、想定されたレイテンシでスコア付けされます。その比較のどちらかの側を仮定すると、もう一方のモデルは使用されているモデルより速くないとみなされます。新しい会話は引き続き参加し、 `disableSessionStickiness`オンになっているときはすべてのリクエストも参加します。これは、 `rules`ルーターと`score`ルーターに適用されます。

## API

がある**専用の`POST /api/combos/auto`エンドポイントがない**—オートコンボは 2 つの方法で消費されます。

1. **ゼロ構成 (推奨):** `model: "auto"`または`model: "auto/<variant>"`を使用してチャット完了リクエストを送信します。仮想ファクトリーは、 —リクエストごとにコンボを構築します。永続性はなく、 API呼び出しも必要ありません。

2. **`strategy: "auto"`との継続的なコンボ:** `POST /api/combos`介して通常のコンボを作成し、 `strategy: "auto"`と`config.auto.weights` / `config.auto.candidatePool`を設定します。同じスコアリング エンジンが使用されます。コンボは`combos`に保存され、 IDによって再利用できます。

検出のために、 `GET /api/combos/auto`、解決された候補プールと候補プールのウィンドウ全体の`context_length` / `max_output_tokens` — MAXを含むすべてのバリアントをリストします。クライアント (opencode プラグインなど) は、 `0`の代わりにこれらの値をアドバタイズする必要があります。コンテキストがゼロの場合、opencode の自動圧縮が完全に無効になり、ゲートウェイの履歴パージによってコンテキストが破壊されるまでセッションが増加します。自動コンボ コンボ コンテキスト プレフィルターがサイズの大きなリクエストを大きなウィンドウの候補にルーティングするため、 MAX安全にアドバタイズできます。

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### 自動ルーター戦略

永続化された`strategy: "auto"`コンボは、 `config.routerStrategy` (または従来の`config.auto.routerStrategy`) を次のいずれかに設定できます。

- `rules` —デフォルトの加重スコアリング
- `score` —、構成された最も高い加重スコアを選択します。正確な同順位は、設定された候補の順序を保持します。完全にランク付けされたプールからの既存の`explorationRate`サンプル。進行中の会話は、より低い価格を考慮せずに、別の会話が少なくとも 0.1 高いスコアを獲得しない限り、そのモデルに残ります。
- `cost` / `eco` —最も安い健康プロバイダー
- `latency` / `fast` —信頼性ペナルティを伴う最小の p95 レイテンシー
- `sla-aware` / `sla` — p95 レイテンシー、エラー率、およびオプションのコストを満たす候補を優先しますSLOs
- `lkgp` —最後に既知の良好なプロバイダーを最初に
- `nadir` — [Nadir](https://getnadir.com)の決定を尋ねますAPIプロンプトに必要なプール内のモデル。オプトイン、 `rules`へのフェールオープン
- `decision` —構成されたディサイダー (TypeSafe System One、独自の決定URL、またはコンボ独自のモデルの 1 つ) に、プール内のどのモデルがリクエストに適合するかを尋ねます。デフォルトオフの`COMBO_DECISION_ROUTER_ENABLED`フラグの背後で、 `rules`へのフェールオープン

### ルーター戦略の詳細

自動コンボ エンジンは 7 つのプラグイン可能なものを公開します**RouterStrategy** `config.routerStrategy` (または従来の`config.auto.routerStrategy`) 経由で交換できる実装。各戦略は、 `RoutingContext` (タスク タイプ、 tool/visionヒント、トークン推定値、オプションのSLAポリシー、オプションの最後に正常に使用されたプロバイダー) を指定して、候補プールから 1 つのプロバイダーを選択します。

#### 1. `rules` (デフォルト) — 16 要素加重スコアリング

既存のスコアリング エンジンをラップします。 `OPEN`サーキット ブレーカーの候補をフィルターで除外し、現在のタスク タイプと`getTaskFitness()`で`scorePool()`を実行し、最高スコアのプロバイダーを選択します。

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**いつ使用するか**： デフォルト。すべての信号にわたってバランスの取れたトレードオフが必要な場合に使用します。

**エイリアス**: `rules` (エイリアスなし)

---

#### 2. `cost` / `eco` —最も安い健康プロバイダー

候補者プールを`costPer1MTokens` (昇順) で並べ替え、最も安いものを選択します。最初に`OPEN`候補を除外します。

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**いつ使用するか**: コスト重視のワークロード、バッチ処理、またはバックグラウンド ジョブ。

**別名**: `cost`、 `eco`

---

#### 3. `latency` / `fast` —で最も低い p95 レイテンシー (信頼性ペナルティあり)

`p95LatencyMs + (errorRate * 1000)`で並べ替えます。エラー率ペナルティにより、名目上の遅延が低い場合でも、信頼性の低いプロバイダーは確実に下位にランク付けされます。

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**いつ使用するか**: リアルタイム チャット、オートコンプリート、インタラクティブ コーディング アシスタントなど、遅延に敏感なワークロード。

**別名**: `latency`、 `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO準拠

構成されたSLOポリシーをどの程度満たしているかによって各候補をスコアリングします。

| 要素               | 重さ | 式                                                |
| ------------------ | ---- | ------------------------------------------------- |
| レイテンシースコア | 35%  | `threshold / max(value, ε)`                       |
| エラースコア       | 35%  | `threshold / max(value, ε)`                       |
| 健康スコア         | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| コストスコア       | 10%  | `threshold / max(value, ε)`または逆正規化         |
| 安定性スコア       | 5%   | 逆正規化レイテンシ stddev                         |

`hardConstraints: true`の場合、候補は主に次の基準で並べ替えられます。**違反スコア**(どのSLOどれだけ超えるか)、次に複合スコアによって決定します。それ以外の場合は、単なる複合スコアです。

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLAフィールド**(コンボ構成で設定):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**いつ使用するか**: レイテンシー、エラー率、またはコスト予算が厳密に設定された運用ワークロード。

**別名**: `sla-aware`、 `sla`

---

#### 5. `lkgp` —最後に確認された正常なプロバイダーが最初

を試します**最後に確認された良好なプロバイダー**(設定されている場合) まず、 `rules`戦略に戻ります。同じプロバイダーが会話内のフォローアップ リクエストを処理する—セッションの固定性に役立ちます。

価格が最大の重みを持つ場合 ( `cost-saver`パック、または同じことを行うカスタムの重み)、そのプロバイダーのモデルにスコアが付けられ、最適なものが選択されます。速度は、これらのモデルごとに遅延が測定された 1 回だけカウントされます。別の会話が明らかに勝利しない限り、会話は現在のモデルに留まります。他の重みを使用する場合は、プール内の最初のモデルが選択されます。

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**いつ使用するか**: 同じプロバイダーにフォローアップ リクエストを処理してもらいたい複数ターンの会話 (キャッシュ、コンテキストの継続性、価格の一貫性など)。

**エイリアス**: `lkgp` (エイリアスなし)

---

#### 6. Nadir による`nadir` —プロンプト対応モデルの選択

上記のすべての戦略は、独自のテレメトリーによって候補者をランク付けします。誰もリクエストを読みません。 `nadir`、最後のユーザー ターンとプールのモデル ID を[Nadir](https://getnadir.com)の決定API (`POST /v1/bucket`) に送信し、Nadir がそのメニューから選択したモデルにルーティングします (`simple` →最も安価な有能なモデル、 `complex` →フロンティア モデル)。そのモデルを提供する接続は引き続き`rules`によって選択されるため、クォータ、健全性、コストによってどのアカウントが決定されるかが決まります。

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY`と`OMNIROUTE_NADIR_BASE_URL`は、2 つの文字列の env フォールバックです。 `baseUrl`、セルフホスト型 Nadir にのみ必要です (後続の`/v1`は許容されます)。キーレス コールは、 IPごとにレート制限されている Nadir の匿名層に到達します。キー ( [create one](https://app.getnadir.com/dashboard/api-keys) ) を使用すると、各決定が Nadir ダッシュボードに記録され、Nadir リクエストとしてカウントされます。毎月最初の 50 件は無料で、その後はリクエストごとに前払い残高 ([現在の価格](https://getnadir.com/pricing)) から料金が引かれます。残高が空の場合、Nadir はHTTP 402 に応答し、ログ行には`balance_empty`理由が含まれ、コンボは補充するまで`rules`でルーティングされます。完全なセットアップと検証: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/)。

ボックスに残るもの: 最後のユーザー メッセージのテキスト (最初の 16,000 文字)、候補モデル ID、および`source: "omniroute"`チャネル タグ。システムプロンプト、履歴、ツール、ヘッダーはありません。

障害動作はフェールオープンです。タイムアウト (デフォルトは 2000 ミリ秒)、 non-2xx、到達不能ホスト、不正な応答、またはプール外の選択は`rules`決定に解決され、理由には接頭辞`NadirStrategy: fallback (…)`が付きます。呼び出しが失敗した後、戦略はネットワークを 30 秒間スキップするため、停止の場合はリクエストごとに 1 つではなく、30 秒ごとに 1 つのタイムアウトが発生します。 401、402、または 403 (不正なキーまたは空の残高) の後、5 分間待機します。ルーティング イベントは、Nadir が実際に選択を行った場合にのみ`strategy: "nadir"`を報告します。

**いつ使用するか**: モデル層 (小規模、中規模、およびフロンティア モデル) にまたがるプール上の混合難易度トラフィック。ここで、常にフロンティアが削減したいコストです。

**エイリアス**: `nadir` (エイリアスなし)

---

#### 7. `decision` —プラガブル ディサイダーがモデルを選択します

`decision`尋ねます**決定者**プール内のどのモデルがリクエストに適合するかを判断し、プールをそのモデルに絞り込み、 `rules`に接続を選択させます (クォータ、ヘルス、コストは引き続きアカウントを選択します)。決定子は、ルーターのノブが`config` (ダッシュボードに書き込まれる内容) の上部にある場合、または`config.auto.decision` `config.auto.routerStrategy`の隣にある場合、コンボの決定ブロック— `config.decision`に設定されます。

| `decider`     | 誰が答えるのか                                                                                                 | ニーズ                                 |
| ------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `systemone`   | TypeSafeシステム 1 (`POST https://api.typesafe.ai/v1/systemone`)、デフォルト モデル`jev-latest`                | `typesafe`接続または env キー          |
| `http`        | `baseUrl`での独自の決定者: `wire: "systemone"` (`{baseUrl}/v1/systemone`) または`"openai-chat"` (チャット完了) | `baseUrl` + `model`;キーはオプション   |
| `combo-model` | プロバイダー モデルの 1 つ。フュージョン ジャッジのようにプロセス内で呼び出されます。                          | `model`を`provider/model` (コンボなし) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

フィールド (保存時とリクエスト時に厳密なスキーマによって検証されます):

- `decider` — `systemone`、 `http`または`combo-model`。
- `model` — TypeSafeモデル、 URLの意思決定モデル、またはコンボモデル呼び出しの`provider/model` (最大 200 文字)。
- `baseUrl` — `http`のみ: `http(s)` URL最大 500 文字で、認証情報、クエリ、またはフラグメントは含まれません。このOmniRouteを指すURL (ループバック+ `PORT`) は拒否されます。
- `wire` — `http`のみ: `systemone` (デフォルト) または`openai-chat`。
- `connectionId` —キーが使用される保存された接続 (呼び出し元のAPIキーの許可された接続内でのみ)。これがないと、 `systemone` `typesafe`接続を読み取り、すべてのネットワーク ディサイダーは`OMNIROUTE_DECISION_API_KEY`にフォールバックします。 `apiKey`フィールドはありません。キーがコンボに格納されることはありません。
- `timeoutMs` —整数、100 ～ 5000、デフォルトは 2000。
- `minConfidence` — 0–1;信頼性の低い答えは`rules`にフォールバックします (信頼性がないことを報告するディサイダーは 0 としてカウントされます)。
- `descriptions` —最大 50 エントリ (キーは最大 300、テキストは最大 1000 文字)、モデル ID または`provider/model`によってキー化されます。 unset エントリは、生成されたコストランクの説明を取得します。

**フラグ。** `COMBO_DECISION_ROUTER_ENABLED` (デフォルトは`false`) はすべてのディサイダーをゲートします。オフの間、 `decision`コンボは資格情報を読み取らず、呼び出しも行わず、 `rules`でルーティングします。ログには`fallback (disabled)`と書かれています。保存されたキーだけではオンになることはありません。決定ブロックのないコンボはまったく影響を受けません。

**箱から出るもの。**最後のユーザー メッセージのテキスト (最大 8000 文字、 chat/Claude `messages`または Responses `input`) とその説明を含むモデル ID のメニューのみ。システムプロンプト、応答`instructions`、ツール、履歴、ヘッダー、またはアカウントデータは決して含まれません。ネットワーク呼び出しは、再試行なし、リダイレクトなし、および 64 KB応答制限なしでプロバイダーのアウトバウンド ガードを通過します。 `combo-model`呼び出しは非ストリーミング、ツール不要の`temperature: 0`で、256 トークンのバジェットがあります。決定コール内で開始された決定は拒否されます。

**Failure behavior** is fail-open: any failure resolves to the `rules` decision, and the reason reads `decision(<decider>): fallback (<reason>)`, with `<reason>` one of `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` or `no_user_text`. After a timeout, HTTP error or network error the endpoint is skipped for 30 s. A successful pick reads `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. No URL, key, prompt or upstream body reaches the log.

コンボ ビルダーは、ルーター戦略が`decision`の場合に、生成された説明をプレースホルダーとして使用してこれらのフィールドを表示します。**テストの決定**未保存の設定 (同じフラグ) で`POST /api/combos/decision-preview` 1 回呼び出すボタン。

**いつ使用するか**: 混合難易度トラフィック。特に Nadir ではなく、選択した分類子によってリクエストごとに層を選択します。

**エイリアス**: `decision` (エイリアスなし)

---

### カスタムルーター戦略

パブリックAPIを介して独自の`RouterStrategy`実装を登録できます。

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

次に、それを使用します。

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### ルーター戦略選択ガイド

| 使用事例                     | 戦略        | 理由                                   |
| ---------------------------- | ----------- | -------------------------------------- |
| バランスのとれたワークロード | `rules`     | デフォルトの—すべての要素を考慮します  |
| コストを最小限に抑える       | `cost`      | 常に最安のものを選ぶ                   |
| 遅延を最小限に抑える         | `latency`   | 最も信頼できるプロバイダーを選択します |
| 厳格なSLOs                   | `sla-aware` | p95/error/costしきい値によるフィルター |
| マルチターンチャット         | `lkgp`      | セッションのスティッキー性             |
| 混合難易度                   | `nadir`     | プロンプトごとにモデル層を選択します   |
| 独自の分類子                 | `decision`  | 決定者がモデルを選択します             |

SLA 対応フィールド:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## タスク適性

6つのタスクタイプ（`coding`、`review`、`planning`、`analysis`、`debugging`、`documentation`）にわたり、30以上のモデルを評価します。ワイルドカードパターンをサポートします（例：`*-coder` → コーディングスコアが高い）。

## 自動バリアントの要約

`autoPrefix.ts`の`AutoVariant`は宣言します**7つの値**(`coding`、 `fast`、 `cheap`、 `offline`、 `smart`、 `lkgp`、 `chaos`)。 Togetherとベア`auto` ( `parseAutoPrefix()`によって`variant: undefined`として処理される) および 2 つのフラット層オーバーレイ`auto/subscription`と`auto/thrifty` ( `builtinCatalog.ts`の`FLAT_TIER_OVERLAY_IDS` ) があります。** 10フラットモデルIDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

これらに加えて、 `auto/<category>[:<tier>]`および [`auto/<family>[:<tier>]`](#model-families-and-tiers) 構成と、 `builtinCatalog.ts`の`auto/best-*` / `auto/pro-*`エイリアスも解決されます。

## ティアと Auto-Combo の関係

16要素のスコアリング関数（`open-sse/services/autoCombo/scoring.ts`）では、ティアへの所属を2つのシグナルとして扱います：`tierPriority`（0.0476）と `tierAffinity`（0.0476）です。`DEFAULT_WEIGHTS` の完全なセットについては、上記の正規の[スコアリング要素テーブル](#how-it-works-persisted-auto-combos)を参照してください。パックごとのオーバーライド（ship-fast/cost-saver/quality-first/offline-friendly）は、「パックごとの重みプロファイル」テーブルに記載されています。

ティアだけでは、**必ずしも** Tier 1 が最初になるわけではありません。Tier 1 のレイテンシーが悪い場合や、コストと品質のバランスが最適でない場合は、Tier 2 が選ばれます。ティア順を強制するには、コンボ戦略 `priority` を使用し、プロバイダーをティア順に並べてください。

Tier 1（サブスクリプション）を強く優先するには、`tierPriority` の重みを増やします：

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

ティアの定義とプロバイダーの分類については、[`docs/guides/TIERS.md`](../guides/TIERS.md)を参照してください。

## テストとカバレッジ

### 決定論的ルーティング決定マトリックス (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts`ルーティングを証明します**決断**公開戦略の一部を、模擬アップストリームを使用した実際のコンボ パイプラインを通じてエンドツーエンドでカバーします。対象範囲は次のとおりです。

- 22 の公開`ROUTING_STRATEGY_VALUES`戦略のうち 18 (順序付け、重み付け、コスト、コンテキスト、融合など)。 `quota-weighted`、 `cache-optimized`、 `pipeline` 、および`jev`は行列によって実行されず、独自の単体テストに依存します。
- `quota-share` (内部) エンドツーエンド: 実際の`selectQuotaShareTarget`シーム (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`) を介したDRR公平性+飽和の優先順位の解除。
- `context-relay`すべてのターゲット数にわたるユニバーサル ハンドオフをカバーします。

このスイートは、 `--test-concurrency=1`および`--test-force-exit`を使用してCI (`test:integration`ジョブ) で実行されるため、確定的であり、ライブ認証情報は必要ありません。

### ゲート付きライブスモーク ( CI —リアルプロバイダーのNOT )

| 指示                                   | 何をするのか                                                                                     |
| :------------------------------------- | :----------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | `RUN_COMBO_LIVE=1`を使用したインプロセス実際のルーティング。ライブOmniRoute DBのスナップショット |
| `npm run test:combo:live:vps`          | HTTPライブOmniRouteサーバーに対して呼び出します ( `COMBO_LIVE_BASE_URL`を設定)                   |
| `npm run test:combo:live:vps:failover` | 意図的なフェイルオーバーシナリオでも同様                                                         |

これらのスモーク テストは、実際のワイヤ パス (コンボ→プロバイダー→完了) を実行します。これらはライブ認証情報とVPSアクセスを必要とするため、意図的にCIから除外されています。

---

## ファイル

| ファイル                                                  | 目的                                                                                              |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 因子スコアリング関数、 `DEFAULT_WEIGHTS`、プールノルム                                         |
| `open-sse/services/autoCombo/taskFitness.ts`              | モデル×タスクのフィットネス ルックアップ                                                          |
| `open-sse/services/autoCombo/engine.ts`                   | 選択ロジック、バンディット、予算上限                                                              |
| `open-sse/services/autoCombo/selfHealing.ts`              | 除外、プローブ、インシデントモード                                                                |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 つの重量プロファイル (高速出荷、コスト削減、品質第一、オフライン対応、信頼性第一、カオスモード) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/`プレフィックス パーサー+ 6 つのバリアント                                                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | ライブ接続からメモリ内`AutoComboConfig`を構築します                                               |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | プロバイダー レジストリをモックするためのテスト フック                                            |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 戦略)                                                               |
| `src/sse/handlers/chat.ts`                                | 統合: 自動プレフィックスショートサーキット                                                        |
