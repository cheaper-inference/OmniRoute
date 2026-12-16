# Remote Mode (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

OmniRoute 自体を別の場所（VPS、ホームサーバー、Tailnet 上の別マシン）で実行しながら、手元のノート PC で `omniroute` CLI を実行できます。
一度 `omniroute connect` でログインすれば、それ以降は **すべての** CLI コマンドがそのリモートサーバーを対象にします。コマンドも出力も同じで、リモートに対して実行される点だけが異なります。

別のツールをインストールする必要はありません。リモートモードで使用するのは、通常の `omniroute` CLI とスコープ付きの **アクセストークン** です。

```bash
npm install -g omniroute                 # 通常の CLI
omniroute connect 192.168.0.15           # ログイン（パスワード → スコープ付きトークン）
omniroute models list                    # ← リモートサーバーのモデルを一覧表示
omniroute configure codex                # ← リモートカタログからローカルの Codex プロファイルを書き込む
```

---

## 仕組み

```
あなたのノート PC                         リモートの OmniRoute（VPS）
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  （パスワード → トークン）   │
│  コンテキスト: vps │ ───────────────►  │ スコープ付きアクセストークンを発行 │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ 各管理ルートでトークンのスコープを │
│ 設定をローカルに   │ ◄───────────────  │ 確認                             │
│ 書き込む           │                   └───────────────────────────────┘
└────────────────────┘
```

- **コンテキスト**には、それぞれ 1 台のサーバーが保存されます（`~/.omniroute/config.json`、`chmod 600`）。
  `omniroute contexts use <name>` でアクティブなサーバーを切り替えます。`default` はローカルです。
- **アクセストークン**（`oma_live_…`）は、管理コマンドを認可します。
  推論 API キー（`sk-…`、`/v1/chat/completions` で使用）とは別のものです。
- サーバー側には、トークンの SHA-256 ハッシュのみが保存されます。平文は作成時に **一度だけ** 表示されます。

---

## 接続中

### 管理パスワード（ブートストラップ）を使用する場合

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

パスワード フローにより、**管理者**デフォルトではトークンが使用されます (パスワードを保持しているため、すでにフル コントロールを持っています)。 `--scope`によるダウンスコープ:

```bash
omniroute connect 192.168.0.15 --scope write
```

オプション: `--port <p>` (ホストに何もない場合)、 `--name <ctx>` (コンテキスト名)、 `--scope read|write|admin`。完全なURLはそのまま受け入れられます: `omniroute connect https://omni.example.com`。

サーバーでダッシュボードの 2 要素認証が有効になっている場合 ([設定] →セキュリティ])、パスワードのみが拒否されます。その後、 CLI認証アプリからコード (またはリカバリ コード) を要求します。非対話型で使用する場合は、 `--totp <code>`を使用して前に渡します。

パスワード フローは、ダッシュボードのサインイン ポリシーに従います。 OIDC唯一のサインイン パスである場合、またはパスキーのみのログインがオンになっている場合、ダッシュボード パスワード ログインと同様に、 `omniroute connect`は`403`で拒否されます。パスキーのみモードでも、ホスト自体から動作します。代わりに、事前に生成されたトークンを使用してください (次のセクション)。

### 事前に生成されたトークンを使用する

ダッシュボードで (または`omniroute tokens create`を使用して) スコープ付きトークンを生成し、それを貼り付けます。 —パスワードは必要ありません。

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI `GET /api/cli/whoami`経由でそれを検証し、アクティブなコンテキストとして保存します。

---

## スコープ

階層化された 3 つのレベルがあります（`admin ⊃ write ⊃ read`）。

| スコープ | 実行可能な操作                                                                |
| -------- | ----------------------------------------------------------------------------- |
| `read`   | 一覧表示／確認 — `models list`、`providers status`、`logs`、`usage`、`cost`   |
| `write`  | read **+** 設定／適用 — `setup-codex`、`keys add`、`config set`、コンボ       |
| `admin`  | write **+** 管理 — `tokens` CRUD、プロバイダー追加、サービス、ポリシー、oauth |

サーバーは、HTTP メソッド（`GET`→read、変更操作→write）と、機密性の高い操作対象に対する admin 許可リスト（`/api/cli/tokens`、`/api/providers` の変更操作、`/api/oauth`、`/api/services`、…）に基づいて、各ルートに必要なスコープを推測します。
スコープが不十分なトークンには、明確なメッセージとともに `403` が返されます。

> プロセスを起動するルート（`/api/services/*`、`/api/mcp/*`、…）は、
> **ループバック限定**のままです。スコープにかかわらず、リモートトークンからアクセスすることはできません。

---

## リモートインストール上の Antigravity への接続

Antigravity は Google の firstparty/nativeapp 同意画面を使用します。Google が認証コードを発行するのは、**ループバックリダイレクト**（`http://127.0.0.1:<port>/callback`）に、**サインインを承認するブラウザから到達できる場合**に限られます。リモート VPS にインストールした場合、このループバックはユーザーのマシンではなくサーバー上に存在するため、同意画面は**永遠に停止したまま、コードを発行しません**。そのため、通常の「コールバック URL を貼り付ける」フォールバックでも、貼り付けるものがありません。（これは Google 側の制約です。同梱の Antigravity デスクトップクライアントを使用するすべてのプロキシで同じ停止が発生し、OmniRoute に限った問題ではありません。）

ダッシュボードは、操作不能になる前にこれを検出します。localhost 以外のアドレスから **Providers → Antigravity → Connect** を開くと、一般的な「コールバック URL をコピー」する案内の代わりに、以下の 2 つの解決方法が表示され、ホストとポートはあらかじめ入力されています。（LAN アドレスも該当します。このコールバックに関しては、`192.168.x.x` は localhost ではありません。）

Antigravity をリモートの OmniRoute に接続する方法は、次の 2 つです。

### オプション A — ローカルログインヘルパー（推奨）

`127.0.0.1` に到達できる**ご自身のコンピューター**上で OAuth を実行します。ヘルパーは Google と直接通信するため、ダッシュボード版では完了できない同意処理を完了できます。

**すでに接続済みの場合**（`omniroute connect <host>`）、コピーするものはありません。ヘルパーが認証情報を対象のインストール環境へ自動的に送信します。

```bash
# ローカルマシン上で実行（Node.js とブラウザが必要）:
omniroute connect 192.168.0.15        # 初回のみ — 管理者スコープのコンテキストトークンを発行
npx omniroute login antigravity
#   ↳ Google の同意画面を開き、ローカルのループバックポートでコールバックを受信し、
#     コードを交換して、認証情報をアクティブなコンテキストへ POST します:
#
#   Antigravity connected on http://192.168.0.15:20128 (connection abc123).
#   貼り付けるものはありません。このターミナルを閉じても構いません。
```

アクティブなコンテキストが別のマシンを指している場合、プッシュは自動的に実行されます。`--push` / `--no-push` でいずれかの動作を強制するか、`--context <name>` で特定のコンテキストを指定できます。

**ご自身のマシンから VPS に到達できない場合**（ファイアウォール、SSH なし、ネットワークから隔離された端末など）でも、ヘルパーは機能します。必ず必要なのは Google への接続だけです。`--no-push` を使用するか、そのままプッシュを失敗させてください。すでに完了した認証を破棄する代わりに、認証情報 blob の出力へフォールバックします。

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

次に、**リモート**ダッシュボードで **Providers → Antigravity → Connect** を開き、`omniroute-cred-v1.…` blob を **Step 2** フィールドに貼り付けます（コールバック URL または認証情報 blob のどちらも受け付けます）。OmniRoute はそれをデコードし、サーバー側で Cloud Code のオンボーディングを実行して、接続を永続化します。

> blob にはリフレッシュトークンが含まれているため、パスワードと同様に取り扱ってください。プッシュ経由の場合は、コンテキストの認証済み接続を介して一度だけ送信されます。貼り付け経由の場合は、ダッシュボード接続を介して送信されます。どちらの場合も保存時には暗号化され、プッシュが成功した場合はターミナルに出力されません。

フラグ: `--no-browser`（自動的に開く代わりに URL を出力）、`--port <n>`（ループバックポートを固定）、`--timeout <ms>`、`--push` / `--no-push`（自動送信の動作を上書き）、`--context <name>`（特定のコンテキストを指定）。

### オプション B — SSH ローカルフォワードトンネル

VPS に SSH でアクセスできる場合は、ダッシュボードのポートを転送し、ループバックコールバックがトンネル経由でサーバーに到達するようにします。

```bash
# ローカルマシン上で実行:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# 次に、ローカルブラウザで http://localhost:20128 を開き、通常どおり Antigravity に接続します
# — これで 127.0.0.1:20128/callback へのリダイレクトが SSH 経由で VPS に到達します。
```

ダッシュボードへ `localhost:20128` としてアクセスするため、Google の同意処理が完了し、同じトンネルを介してコールバックがサーバーへ送信されます。blob は不要です。接続がアクティブと表示されるまで、トンネルを開いたままにしてください。

以下の固定ループバックプロバイダーとは異なり、ここでは**転送は 1 つで十分です**。Antigravity のコールバックはダッシュボードのポート自体を使用するため、プロバイダー固有の 2 つ目のポートをトンネルする必要はありません。

> 完全なヘッドレス環境向けの代替方法（ヘルパーもトンネルも使用しない方法）として、**独自の** Google OAuth ウェブ認証情報と公開ベース URL を設定できます。プロバイダーの OAuth 環境変数を参照してください。上記 2 つのオプションでは、Google 側で追加設定を行う必要はありません。

---

## リモート インストールでのCodex / Grokの接続 (固定ループバック プロバイダー)

Codex、 xAI (`xai-oauth`) およびGrok CLI (`grok-cli`) は a を登録します**修理済み**アップストリームのOAuthアプリを使用して`redirect_uri`ループバックします。 OmniRoute変更できませ—プロバイダーは常にブラウザを同じハードコードされたアドレスに送り返します。

| プロバイダー | プロバイダーがリダイレクトするコールバックを修正 |
| ------------ | ------------------------------------------------ |
| `codex`      | `http://localhost:1455/auth/callback`            |
| `xai-oauth`  | `http://127.0.0.1:56121/callback`                |
| `grok-cli`   | `http://127.0.0.1:56122/callback`                |

`localhost`意味があります**ブラウザを実行しているマシン**、一方、 OmniRouteのPKCEコールバック サーバーは**サーバーの**ループバック。 `http://192.168.0.15:20128`のようなLANアドレスでダッシュボードを開くと、この 2 つは決して一致しません。認証コードは自分のラップトップの`localhost:1455`に配信されますが、そこでは何もリッスンされておらず、プロバイダーはエラーを表示せずにサインインに失敗します。

ダッシュボードはポップアップを開く前にこれを検出し、ログインをサイレントに失敗させるのではなく (#8046)、トンネル コマンドを表示します。

### —前方に修正**両方**ポート

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

2 つの転送が必要ですが、1 つだけを転送しても失敗します。

- **`20128`** (ダッシュボード ポート) はオリジンを true-localhost にします。これにより、 OmniRoute —でPKCEコールバック サーバーを開始しますが、 LANオリジンはそのブランチに到達しません。
- **`1455`** (プロバイダーの固定コールバック ポート) はブラウザーが送り返される場所です。サーバーのループバックまでトンネリングする必要があります。

xAIまたはGrok CLIに接続する場合は、 `1455` `56121`/`56122`に置き換え、実際のダッシュボード ポートには`20128`置き換えます。接続がアクティブであると表示されるまで、トンネルを開いたままにしてください。

> **SSHアクセスがありませんか?** CodexおよびGrok CLI 、貼り付けられたトークンも受け入れます—** APIキーを貼り付けます**/** auth.jsonをインポートする**接続ダイアログのタブ。このパスにはループバック コールバックがないため、どの起点からでも機能します。 Codexさらに、ベア アクセス トークンまたは`~/.codex/auth.json`セッション BLOB を受け入れます。不透明なCodexパーソナル アクセス トークン (`at-...`) は、**アクセストークン**タブ。トークンが保存される前にアカウントがチェックされます。トークンの有効期間は有限であるため、発行者が有効期限を提示していない場合でも、ローテーションする必要があります。ローカル接続を削除しても、アップストリーム トークンは取り消されません。 https://chatgpt.com/admin/access-tokens.で取り消す これは、信頼できるプライベート展開の公式資格情報との互換性であり、承認ではありません。専用のアクセス トークン ページでは現在、ビジネス ワークスペースとエンタープライズ ワークスペースについて説明しています。一般的なCodex認証ドキュメントでは依然として Enterprise について説明されています。

---

## トークンの管理

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ シークレットは一度だけ表示されます。今すぐコピーしてください
omniroute tokens list                 # マスク済み: id、name、scope、prefix、status、expiry
omniroute tokens revoke <id|prefix>   # 即座に失効させる
omniroute tokens scopes               # 3 つのスコープを説明
```

`tokens` コマンドには **admin** の認証情報が必要です。ダッシュボードの **設定 → Access Tokens** でもトークンを管理できます（作成、失効、一度だけのコピー）。

トークンは、作成者が持つ権限を超える権限で発行されることは決してありません。`admin` トークンは、オペレーターだけが作成できます。つまり、ダッシュボードセッション、サーバー上のローカル CLI、またはパスワードを使用した `omniroute connect` です。マシン用の認証情報（`admin` アクセストークン、または `manage`/`admin` スコープを持つ API キー）が発行できるのは `write` と `read` のトークンのみです。`--scope admin` を要求すると `403` が返されます。ログインを無効にしてもトークンの発行は解放されません。任意のスコープのアクセストークンは、常に認証を要求するルートで受け付けられる認証情報であるため、匿名の呼び出しはどのスコープでも `401` になります。

---

## リモートカタログからのコーディング CLI の設定

`omniroute configure` は、**アクティブなサーバー** のライブモデルカタログを読み取り、**お使いの** マシンに設定を書き込みます。

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …   （プロバイダー一覧）
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ ~/.codex/glm52.config.toml を書き込みました
#   使い方:  codex --profile glm52

# 非対話モード
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# よく使うモデルを対話型ピッカーの先頭に残す
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

ピッカーは、ローカルの `model-preferences.json` ファイルにモデル ID のみを保存します（URL や認証情報は保存しません）。保存範囲はコンテキストと CLI のターゲットごとです。お気に入りは最近の選択より前に表示されます。選択したモデルをそのコンテキストやターゲットの一覧から削除するには `--unfavorite` を使用します。

生成されたプロファイルは推論用キーを環境変数（`OMNIROUTE_API_KEY`）で参照するため、シークレットがディスクに書き込まれることはありません。Codex の初回セットアップ（`[model_providers.omniroute]` ブロック）については、[CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md) を参照してください。

### リモートに対して CLI を起動する（設定は書き込まれません）

`omniroute run <target>` も、アクティブなコンテキストを利用します。リモートのベース URL とコンテキストの認証情報は、起動されたプロセスにのみ注入されます。

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → リモート
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# 起動されるものを正確にプレビュー（環境変数のキー名のみ、値は表示しない）:
omniroute run codex --dry-run --json
```

ターゲット: `claude`、`codex`、`aider`、`goose`、`opencode`、`qwen`、`gemini`（単一のソース: `bin/cli/cli-manifest.mjs`）。Qwen と Gemini は、終了時に削除される一時的な分離ホームで実行されるため、起動によって個人のツール設定に触れたり、漏れ込んだりすることは決してありません。

### CLI ごとのセットアップコマンド

サポートされている各 CLI には、リモートに対応したセットアップコマンドがあります（すべてアクティブなコンテキストを利用するか、`--remote <url> --api-key <key>` を指定します）。

| CLI         | Command                    | 書き込み内容                                                                                                                                                                     |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` のプロファイル（モデルごと）                                                                                                                       |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json`（モデルごと）                                                                                                                          |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — カタログのすべてのモデルを持つ `omniroute` OpenAI 互換プロバイダー（`opencode -m omniroute/<model>` で実行）                                |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json`（CLI モード）＋ 貼り付け用の VS Code 拡張機能の設定を表示（OpenAI 互換、Base URL は **`/v1` なし**）                                  |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json`（CLI）＋ VS Code の `kilocode.*` 設定 — OpenAI 互換、Base URL は **`/v1` あり**                                                                  |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml`（VS Code/JetBrains ＋ `cn` CLI）— `provider: openai`、`apiBase` は **`/v1` あり**、キーは `${{ secrets.OMNIROUTE_API_KEY }}` で指定                    |
| Cursor      | `omniroute setup-cursor`   | アプリ内の手順を表示（Settings → Models → Override OpenAI Base URL で **`/v1` あり** の URL ＋ キー ＋ モデルを設定）。Cursor の設定は不透明な SQLite のため、チャットパネルのみ |
| Roo Code    | `omniroute setup-roo`      | Roo のインポート用 JSON（`~/.omniroute/roo-settings.json`）を書き込み、`roo-cline.autoImportSettingsPath` を設定し、UI の手順を表示（OpenAI 互換、Base URL は **`/v1` あり**）   |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` プロバイダー、`base_url` は **`/v1` あり**、キーは `$OMNIROUTE_API_KEY` 経由                                                      |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`、`api_url` は **`/v1` あり**、キーは Zed が `$OMNIROUTE_API_KEY` から読み取る（書き込まれません）  |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml`（`GOOSE_PROVIDER=openai` ＋ `OPENAI_HOST` は **`/v1` なし** ＋ `GOOSE_MODEL`）＋ 環境変数のレシピ                                                  |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml`（`openai-api-base` は **`/v1` なし** ＋ `model: openai/<id>`）＋ 環境変数のレシピ（`aider --message --yes`）                                                 |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` の V4 `modelProviders.openai` エントリ ＋ `~/.qwen/.env` 内の `OMNIROUTE_API_KEY`                                                                        |

```bash
# OpenCode（OpenAI 互換プロバイダー、カタログの全モデル、リモート VPS）
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # 一致するモデルのみ残す
opencode -m omniroute/glm/glm-5.2 "..."          # 先に OMNIROUTE_API_KEY をエクスポート
```

---

> OpenCode にはより高機能な **プラグイン** 連携もあります。`omniroute setup opencode`（`--remote` でリモートに対応済み）は `@omniroute/opencode-plugin` をインストールします。
> `setup-opencode` は軽量な OpenAI 互換の代替手段です。API キーは `{env:OMNIROUTE_API_KEY}` で参照され、ディスクに書き込まれることはありません。
>
> OpenCode v2 では、代わりに `@omniroute/opencode-plugin-v2` を使用してください。カタログは同じですが、ローダーのコントラクトが異なります。連携が接続されている場合、OpenCode 自身の認証情報ストアからキーを読み取るため、リモートゲートウェイでは `opencode.json` にキーを一切置く必要がありません。

---

## コンテキストの管理（サーバー間の切り替え）

**コンテキスト**とは、保存されたサーバー（baseUrl + 認証情報 + スコープ）のことです。`omniroute connect` はコンテキストを作成し、それをアクティブにします。それ以降のすべてのコマンドはそのコンテキストをターゲットとします。`omniroute contexts` を使用して、コンテキストを管理したり、切り替えたりできます。

```bash
omniroute contexts list            # すべてのコンテキストを表示します。アクティブなコンテキストには ● が付きます。
omniroute contexts current         # アクティブなサーバー、認証ステータス、スコープを表示します。
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**サーバーを切り替える** — 以降のすべてのコマンドはアクティブなコンテキストに従います。

```bash
omniroute contexts use vps         # → すべてのコマンドがリモートVPSに送信されるようになります。
omniroute tokens list              #   (VPSに対して実行されます)

omniroute contexts use default     # → localhostに戻ります。
omniroute tokens list              #   (ローカルサーバーに対して実行されます)
```

`connect` の代わりに、**コンテキストを手動で追加**したり、検査したり、名前を変更したりできます。

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # 特定のコンテキストの詳細をすべて表示します。
omniroute contexts rename staging stg
```

**コンテキストを削除する** — 確認を求められます。これをスキップするには `--yes` を渡します（スクリプトや非対話型シェルでは必須です。これがないと安全に拒否されます）。

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) は削除できません。アクティブなコンテキストを削除すると、`default` にフォールバックします。ヒント: コンテキストを削除しても、**ローカルに**保存された認証情報が削除されるだけです。実際にアクセスを停止するには、サーバー上で `omniroute tokens revoke <id>` を使用してトークンを失効させてください。

コンテキストを**エクスポート/インポート**します（例: マシン間で移動する場合）。エクスポートでは、デフォルトで認証情報が省略されます。これには、ファイルフォールバックによって保存された認証情報も含まれます。ポータブルな認証情報を含むバックアップが必要な場合は、明示的に `--include-secrets` を使用してください。

```bash
omniroute contexts export --out contexts.json     # 編集済み; デフォルトの出力先: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # 上書きします; 既存のものを保持するには --merge を使用します。
omniroute contexts migrate --yes                  # 従来のプレーンテキストトークンをキーチェーンに移動します。
```

`--include-secrets` は、エクスポートする前にキーチェーン参照を解決し、参照された認証情報のいずれかが読み取れない場合は失敗します。`--no-secrets` は常に優先されます。エクスポートファイルは、モード `0600` でアトミックに書き込まれます。明示的な秘密情報を含むエクスポートは、秘密情報として扱ってください。使用可能なOSキーチェーンがないヘッドレスシステムでは、CLIはモード `0600` の `config.json` にフォールバックし、一度限りの警告を出力します。このモードでは、デフォルトのエクスポートは編集されたままになります。

---

## クイック・エンドツーエンドチェック

リモートセットアップをゼロから検証するためにコピー＆ペーストで実行できる一連の手順です。接続し、
スコープ付きトークンを発行し、コマンドをルーティングし、ローカルに切り替えてから後片付けします。
`192.168.0.15` は、サーバーのホスト名/IP（Tailscale、LAN、または公開
`https://…` URL）に置き換えてください。

```bash
# 1. 接続（パスワード → admin トークン。アクティブになるコンテキストとして保存）
omniroute connect 192.168.0.15                 # または：--key oma_live_xxxx（パスワード不要）
omniroute contexts current                     # リモートサーバーとスコープを表示

# 2. 使用 — 管理コマンドはリモートに対して実行される
omniroute tokens create --name laptop --scope read   # より限定的なトークンを発行
omniroute tokens list                                 # リモートからマスク済みリストを取得

# 3. ローカルとリモートを切り替える
omniroute contexts use default                 # → ローカル
omniroute contexts use 192-168-0-15            # → 再びリモート（名前は `contexts list` で確認）

# 4. 後片付け。注意：`contexts remove` はローカルの認証情報のみを削除する —
#    サーバー上のトークンは失効しない。アクセスを実際に無効化する場合は、
#    先にサーバー側でトークンを失効させる。
omniroute tokens revoke <id|prefix>            # サーバー上のアクセスを無効化
omniroute contexts remove 192-168-0-15 --yes   # ローカルコンテキストを削除（アクティブでも → default にフォールバック）。確認なし
```

> `--yes` を指定すると、`contexts remove` は非対話形式になります（スクリプト/CI では必須です。
> 指定しない場合、非対話型シェルは停止したままになるのではなく、安全のため削除を拒否します）。
> **アクティブな**コンテキストを削除すると、自動的に `default` にフォールバックします。

---

## セキュリティに関する注意事項

- トークンの平文は一度だけ表示され、SHA-256 ハッシュのみが永続化されます（API キーと同様）。
- `omniroute connect` は、ログイン時の総当たり攻撃に対するロックアウト機能と監査ログを再利用します。
- 通信には HTTPS または Tailnet を推奨します。ホストのみを指定した場合、LAN/Tailscale での利便性のためデフォルトで `http://`
  が使用されます。TLS を使用するには完全な `https://…` URL を渡してください。
- 推奨されるローカルコンテキストファイルは `~/.omniroute/config.json`（`chmod 600`）で、
  `credentialRef` のみが含まれます。トークン自体は OS の
  キーチェーン（`keytar`）に保存され、ログに出力されることはありません。利用可能な
  ネイティブキーチェーンが存在しないヘッドレス環境では、明示的なフォールバックとして同じ `0600`
  ファイルを使用し、警告を一度だけ表示します。キーチェーンバックエンドをインストールした後、
  `omniroute contexts migrate --yes` を使用してください。

---

## API エンドポイント（リファレンス）

| Method | Route                 | Auth                | Scope                       |
| ------ | --------------------- | ------------------- | --------------------------- |
| POST   | `/api/cli/connect`    | password; 2FA if on | —（public, password-gated） |
| GET    | `/api/cli/whoami`     | access token        | read                        |
| GET    | `/api/cli/tokens`     | access token        | admin                       |
| POST   | `/api/cli/tokens`     | access token        | admin                       |
| DELETE | `/api/cli/tokens/:id` | access token        | admin                       |

完全なスキーマについては、[openapi.yaml](../openapi.yaml) を参照してください。
