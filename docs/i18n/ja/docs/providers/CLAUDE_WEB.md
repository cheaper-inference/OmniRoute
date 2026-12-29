# Providers — Claude Web (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web`認証された`claude.ai`ブラウザ セッションを通じて OpenAI 形式のチャット リクエストを送信します。エグゼキューターは、提供された Cookie を正規化し、1 つの認証された組織を解決し、会話状態を準備し、直接またはブラウザーのトランスポートを選択し、アップストリームのSSE応答を厳密に変換します。オーケストレーションは`open-sse/executors/claude-web.ts:320`にあります。

> **Web Cookie プロバイダーを初めて使用しますか?**
>
> 読む**`docs/getting-started/WEB-COOKIE-GUIDE.md`**このプロバイダー固有のガイドに従う前に、一般的なセットアップ プロセス、認証ガイダンス、制限事項、およびトラブルシューティングについて確認してください。

### モデルカタログ

プロバイダー レジストリは、次の 4 つの静的モデルIDs (`open-sse/config/providers/registry/claude/web/index.ts:17`) を正確に公開します。

| モデルID                 | 表示名                      |
| ------------------------ | --------------------------- |
| `claude-sonnet-5-5`      | Claudeソネット 5.5 (ウェブ) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (ウェブ)   |
| `claude-sonnet-5`        | Claudeソネット 5 (ウェブ)   |
| `claude-3-opus-20240229` | Claude Opus 3 (ウェブ)      |

他のモデルID 、 `claude.ai`に何かが送信される前に 400 で拒否されます。

> **廃止されたモデル:** `claude-sonnet-4-6`無料の claude.ai ピッカーでは提供されなくなりました (2026 年 12 月 7 日のキャプチャで廃止予定としてリストされ、2026 年 12 月 15 日までに削除されました)。そのため、レジストリにはありません。 `cw/claude-sonnet-4-6`に固定されたリクエストは 400 を返すようになりました。代わりに、リストされているモデルを使用してください (`claude-haiku-5-5`がデフォルトです)。

このプロバイダーには動的モデル検出が実装されていません。上のリストはランタイム カタログです。

> [!WARNING]
> **Claude Web は、無料の claude.ai ユーザーがClaudeにアクセスするための方法であり、有料ユーザーのための方法ではありません。**それを使用する有料アカウントは、利用規約に違反したため永久に禁止される可能性が非常に高くなります。そのため、このプロバイダーのモデル リストには、無料アカウントで使用できるモデルと、 Claudeコードが提供していない Opus 3 のみが含まれています。**有料ユーザーは、代わりにClaudeコードまたはAnthropic API使用することを強くお勧めします。** Opus 3 が必要な場合を除きます。

### 資格情報と組織の解決

完全な`claude.ai` Cookie ヘッダーまたは裸のセッション値のいずれかを指定します。裸の値は`sessionKey`に正規化されます。他の Cookie が指定された場合は保存されます。エグゼキューターは`cookie`または`apiKey`を通じて Cookie を受け入れ、接続データ (`open-sse/executors/claude-web.ts:72`) からオプションの`deviceId`および`orgId`値を読み取ります。

`orgId`が存在しない場合、実行者は`GET https://claude.ai/api/organizations`を呼び出し、認証されたClaude Web セッション (`open-sse/executors/claude-web.ts:141`) によって返された最初の組織を使用します。有効な組織が返されない場合はフェールクローズされ、拒否されたセッション承認を 401 として報告し、 Cloudflareチャレンジと認証失敗を区別します。

### 会話操作

オプションのトップレベル`claude_web`オブジェクトは厳密です。不明なフィールドは拒否されます。受け入れられるフィールドは`open-sse/executors/claude-web/session.ts:50`で定義されています。

| 分野                  | 意味                                                           |
| --------------------- | -------------------------------------------------------------- |
| `operation`           | デフォルトでは`completion` 。リトライターンに`retry`を使用する |
| `conversation_id`     | 既存の会話の明示的なUUID                                       |
| `parent_message_uuid` | 親アシスタント メッセージの明示的なUUID                        |
| `timezone`            | 有効なIANAタイムゾーン名                                       |
| `locale`              | 構造的に有効なロケール                                         |
| `tool_states`         | オプションのアカウント ツール状態配列、128 エントリに制限      |

準備されたリクエストは、2 つのアップストリーム エンドポイント (`open-sse/executors/claude-web.ts:203`) のいずれかを使用します。

- 新しいターンまたは後続のターンは`POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`に投稿されます。
- 再試行は`POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`に投稿されます。

新しいターンには`create_conversation_params`が含まれます。キャッシュされたフォローアップまたは明示的にリンクされたフォローアップには`parent_message_uuid`が含まれ、 `create_conversation_params`は省略されます。再試行には会話と親メッセージの状態の両方が必要ですが、プロンプト (`open-sse/executors/claude-web/session.ts:254`) は送信されません。新しい会話は、 `/new`で認証されたUIを開きます。キャッシュされたフォローアップまたは明示的にリンクされたフォローアップでは、正確な会話ページ (`open-sse/executors/claude-web/session.ts:324`) が開きます。

会話状態は、 SHA-256アカウント スコープと正規の呼び出し元トランスクリプトによってキー化されたメモリ内キャッシュです。エントリは 30 分後に期限切れになり、キャッシュの上限は 5,000 エントリ (`open-sse/executors/claude-web/session.ts:12`) です。状態は、厳密なストリーム パーサーが`message_stop`観察した後にのみコミットされます。プロセスが再起動すると破棄されます。キャッシュ ミスが発生した場合、複数のメッセージ リクエストは、以前のメッセージを黙って削除するのではなく、1 つの回復プロンプトにシリアル化されます。

ロケールとタイム ゾーンでは次の優先順位が使用されます。要求`claude_web`値、接続値、ランタイム値、次にロケールの場合は`en-US` 、タイム ゾーンの場合は`UTC` (`open-sse/executors/claude-web/session.ts:218`) です。

### ツールとリクエストのペイロード

直接リクエストは、呼び出し元が提供する構造的に有効なOpenAI関数ツールのみを変換します。作成された静的なデフォルト ツール リスト (`open-sse/executors/claude-web/payload.ts:102`) はありません。

代わりに、ブラウザ リクエストは認証されたUIリクエストをキャプチャし、そのアカウント ツール、ツールの状態、およびパーソナライズされたスタイルを保持します。準備された会話、モデル、推論、プロンプト、およびメッセージのUUIDフィールドは、キャプチャされたリクエスト (`open-sse/executors/claude-web/browserTransport.ts:175`) をオーバーライドします。ブラウザー テンプレートは、アカウント、組織、Cookie、ロケール、タイム ゾーンのハッシュによってスコープが設定され、30 分後に期限切れになります (`open-sse/executors/claude-web/browserTransport.ts:11`、 `open-sse/executors/claude-web/browserTransport.ts:158`)。直接リクエストに呼び出し側ツールがない場合は、そのスコープ付きテンプレートを再利用できます。明示的な呼び出し元ツールが優先されます (`open-sse/executors/claude-web/browserTransport.ts:214`)。

### トランスポートの選択

デフォルトのパスは`sendClaudeWebDirect()`で、構成された Chrome 146 プロファイルと提供された Cookie (`open-sse/services/claudeTlsClient.ts:23`) を使用して`tlsFetchClaude()`を呼び出します。ソルバーを起動したり、代わりの Cookie を作成したりすることはありません。

`WEB_COOKIE_USE_BROWSER` `1`、 `true`、または`on`に設定して、アカウント スコープのブラウザ アダプターをプライマリ トランスポートにします。 `OMNIROUTE_BROWSER_POOL`同じ値のいずれかに設定すると、認識されたCloudflare 403 チャレンジが直接トランスポートからブラウザー アダプター (`open-sse/executors/claude-web.ts:195`) にフォールバックできるようになります。他のHTTP障害はそのフォールバックをトリガーしません。

ブラウザー アダプターは、同じプールされたPlaywrightコンテキスト内に Cookie を保持し、上記のスコープ付きハッシュ キーを使用して、そのコンテキスト (`open-sse/executors/claude-web/browserTransport.ts:444`) から補完を送信します。ブラウザーで解決された Cookie が直接のTLSクライアントにエクスポートされることはありません。ブラウザーの再試行には、同じ実際のPlaywrightコンテキスト (`open-sse/executors/claude-web/browserTransport.ts:467`) にバインドされた期限切れでないUIテンプレートが必要です。ブラウザーの応答読み取りは、認証されたページで増分的に実行され、要求のキャンセルが受け入れられ、16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`) を超えるとすぐに上流の本文がキャンセルされます。

エグゼキューターは、編集された監査投影を共有リクエスト ロガーに返します。組織、会話、メッセージUUIDs、プロンプト テキスト、ツール定義、Cookie、およびデバイス識別子 (`open-sse/executors/claude-web.ts:237`、 `open-sse/executors/claude-web.ts:252`) は除外されます。トランスポート例外も、スローされたメッセージではなく、一般的な接続エラーを返します。

### SSE動作

`createClaudeWebResponse()` 、 LFまたはCRLFフレーミングと複数行の`data:`フィールドを処理します。テキスト デルタを`content`にマッピングし、思考デルタを`reasoning_content`にマッピングし、既知のメタデータ イベントを`claude_web`応答拡張にマッピングします。各メタデータ イベントは、独自のフィールド ホワイトリスト (`open-sse/executors/claude-web/stream.ts:37`) を通じて投影されます。会話、親メッセージ、アシスタント メッセージ、操作のメタデータも`X-OmniRoute-Claude-Web-*`ヘッダー (`open-sse/executors/claude-web/stream.ts:364`) で返されます。

パーサーは、不正な形式のJSON、上流の`error`イベント、不明なイベント タイプ、無効な順序付け、コンテンツ ブロックの不一致、または`message_stop`前のEOFで失敗して終了します。ストリーミング出力は 1 つの終了チャンクと 1 つの`[DONE]`を出力します。バッファされた出力では同じパーサーが使用されます。パーサーは`message_stop`直ちに端末として扱い、後続のアップストリーム データをキャンセルし、ダウンストリームのキャンセルをアップストリーム リーダー (`open-sse/executors/claude-web/stream.ts:461`、 `open-sse/executors/claude-web/stream.ts:563`) に伝播します。未終了のSSEラインと蓄積されたイベントの上限は 1 MiB (`open-sse/executors/claude-web/stream.ts:17`、 `open-sse/executors/claude-web/stream.ts:62`) です。

### ファイル

| ファイル                                                 | 目的                                         |
| -------------------------------------------------------- | -------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | 静的プロバイダー モデル レジストリ           |
| `open-sse/executors/claude-web.ts`                       | エグゼキュータのオーケストレーション         |
| `open-sse/executors/claude-web/payload.ts`               | ペイロードとツールの変換                     |
| `open-sse/executors/claude-web/session.ts`               | ターンステートとトランスクリプトのキャッシュ |
| `open-sse/executors/claude-web/transport.ts`             | ダイレクトトランスポートアダプター           |
| `open-sse/executors/claude-web/browserTransport.ts`      | アカウントスコープのブラウザアダプター       |
| `open-sse/executors/claude-web/stream.ts`                | 厳密なSSE翻訳                                |
| `open-sse/services/claudeTlsClient.ts`                   | ネイティブTLSトランスポート                  |
| `open-sse/services/browserPool.ts`                       | プールされたPlaywrightコンテキスト           |

### テスト

実際の資格情報を使用せずに決定論的なClaude Web スイートを実行します。

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

`tests/unit/claude-web-auto-refresh.test.ts`内の Playwright に依存するケースは明示的にスキップされます。このリポジトリは現在、認証済みのClaude Web ライブテスト スクリプトを定義していないため、スキップされたケースは実行時の証明ではありません。

### 設定

1. OmniRoute `npm run dev`またはビルド済みインストールで開始します。
2. ダッシュボード→プロバイダー→プロバイダーの追加 を開きます。
3. 「Web Cookie」カテゴリとClaude Web」を選択します。
4. 認証された`claude.ai`リクエストからコピーした完全な Cookie ヘッダーを貼り付けます。
