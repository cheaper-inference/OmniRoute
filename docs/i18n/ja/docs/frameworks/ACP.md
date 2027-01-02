# ACP registry and registered CLI launchers (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute は、**CLI 検出**、**ネイティブ Agent Client Protocol**、および
**レガシー stdio アダプター**を分離しています。インストール済みのバイナリが見つかっても、
その認証、モデル互換性、またはプロンプトを処理する準備が整っていることを証明するものではありません。

ダッシュボードは、インベントリとカスタムエージェントの登録に `GET /api/acp/agents` と
`POST /api/acp/agents` を使用します。これらはローカル専用の管理ルートであり、
プロセスの起動やプロンプトの送信に使用する公開 API ではありません。内部の
`AcpManager` が自動的に HTTP プロバイダーのフォールバックになることはありません。

## 登録された契約

`config/cli-tools-manifest.json`、組み込みの起動バイナリ、引数、およびバックエンド モードの信頼できる情報源です。レジストリはそのマニフェストから定義を取得します。検出は 60 秒間キャッシュされます。

- `acp`: Geminiコントラクトが`gemini --acp`を起動します。別のAntigravity CLIエントリ (`agy`) は`agy --version`を調査し、 `agy acp`を起動します。どちらも、公式のTypeScript SDKを通じて、改行区切りのACP JSON-RPC を使用します。
- `stdio-adapter`: 他の登録されたコントラクトは、従来の改行入力、標準出力出力アダプターを保持します。 2 秒間の出力アイドル期間が経過すると、応答が終了します。このアダプターは、**ない**これらのCLIsに対するネイティブACPサポートを証明します。

[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/)および[Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/)の公式起動ドキュメントを参照してください。クライアントは、初期化、セッションの作成、プロンプト要求、通知、およびキャンセルに[公式のACP SDK](https://github.com/agentclientprotocol/typescript-sdk)使用します。

カスタム エージェント定義は引き続き管理者によって制御される起動コントラクトです。バイナリと引数を登録すると、サーバー ユーザーのローカル実行権限が付与されます。登録はサンドボックスではありません。バージョン プローブは、登録された実行可能ファイルと認識されたバージョン フラグのみを受け入れます。

## 内部起動API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)`、登録された定義から実行可能ファイルと引数を解決し、起動オプションとして`cwd`と`env`を受け入れます。信頼できるアプリケーション コードは、 `httpMcpServers`を使用して別の 3 番目の引数と、ネイティブ セッションのツール更新コールバックを渡すことができます。デフォルトの許可は空です。エージェントは、 `session/new`でサーバー記述子を受信する前に、 HTTP MCPサポートをアドバタイズする必要があります。マネージャーは起動時に許可を取得し、セッションの作成に同じ値を使用します。 Antigravityの起動では、そのような付与に`--process-per-session`を使用します。

子は、 CLIランチャーと同じオペレーティング システム、端末、ロケール、および証明書のホワイトリストを継承します。 Server/providerシークレットは親環境からコピーされません。選択したCLIに必要な資格情報は、明示的に渡すか、そのCLI自体のローカル認証を通じて提供する必要があります。子には引き続きローカル ユーザーのファイルシステム権限があり、独自の構成を読み取ることができます。

## ネイティブのライフサイクルと制限

1. 登録されたバイナリを生成し、 ACPを初期化し、選択した作業ディレクトリをルートとするセッションを作成します。初期化には 10 秒の制限があります。
2. プロンプトを送信し、そのセッションのみのテキスト通知を収集します。 `sendPromptResult`キャプチャされたテキストと、ネイティブ プロンプトRPC応答で報告された理由を返します。 `sendPrompt`いずれかのバックエンドのテキストを返します。
3. 未完了の初期化も含めて、1 つのプロンプト期限を使用します。デフォルトは 120 秒です。同じプロセス内の同時プロンプトは拒否されます。
4. ネイティブ タイムアウトが発生すると、 `session/cancel`試行し、プロセスを終了します。制限された 100 ミリ秒のウィンドウにより、終了前に通知がフラッシュされます。
5. 初期化が失敗した場合、接続が閉じられた場合、プロセスが終了した場合、または呼び出し元がプロセスを強制終了した場合には、トランスポート状態を閉じてセッションを削除します。

ツールの許可リクエストは拒否されます。ファイルシステムまたは端末クライアントの機能はアドバタイズされません。これらの制限は、子バイナリ自体をサンドボックス化したり、 CLI自体の認証設定を置き換えたりするものではありません。

ネイティブ テキストとレガシーstdout/stderrどちらも最大 1 MiBの文字を保持し、切り捨て通知付きで最新の出力を保持します。個々のネイティブ ワイヤー フレームは、 SDK解析の前に 2 MiBバイトに制限されます。プロンプトごとにバッファがリセットされます。

`kill(sessionId)` SIGTERM送信し、プロセスが終了していない場合は 5 秒後にSIGKILLを送信します。従来のプロンプト タイムアウトでは、リスナーとタイマーは解放されますが、セッションは別のプロンプトに使用できる状態のままになります。呼び出し元は、終了しても`kill()`または`killAll()`に対する責任を負い続けます。

## イベントと視察

マネージャーは、それぞれ`sessionId`を含む`stdout`、 `stderr`、および`exit`を発行します。 `sessionError`サニタイズされたトランスポート エラーを報告します。互換性`error`イベントは、サブスクライバーがある場合にのみ生成されるため、バイナリが欠落していても未処理のEventEmitterエラーが発生することはありません。

オプションのツール更新コールバックは、元のセッションの現在のターンの`tool_call`および`tool_call_update`通知を監視します。各更新にはツール呼び出しIDが含まれており、結果データまたはエラー データが含まれる場合があります。ワーカーはツール呼び出しを実行し、その結果を直接受け取ります。観察されたすべてのペイロードを信頼できないデータとして扱います。

- `getSession(sessionId)`管理対象セッションまたは`undefined`を返します。
- `getActiveSessions()`、停止したセッションまたは停止中のセッションは除外されます。
- `sendInput(sessionId, input)`、ライブレガシーアダプターでのみ使用できます。ネイティブACP JSON-RPC ストリームを保護するために生の入力を拒否します。
- `killAll()`そのインスタンスによって管理されているすべてのセッションを終了します。

## 検証範囲

決定論的フィクスチャーは、ネイティブハンドシェイク、テキスト出力、拒否された権限、
キャンセル、並行プロンプト、初期化失敗、プロセス終了、出力制限、およびシークレット分離を
網羅します。既存のレガシーバッファー／リスナーのリグレッションも引き続き網羅されます。
これらのテストは、実際の Gemini ログインやプロバイダー推論の成功を実証するものではありません。
それらには、対象環境で個別に認可されたスモークテストが必要です。

## 関連ドキュメント

- [エージェントプロトコル](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI 起動コントラクト](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI ツール](../reference/CLI-TOOLS.md)
- [A2A サーバー](./A2A-SERVER.md)
- [クラウドエージェント](./CLOUD_AGENT.md)
