# Tunnels Guide (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **真実の情報源:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`、 `src/app/api/tunnels/`

OmniRoute 、3 つのトンネル バックエンドを介してローカル サーバー (`http://localhost:20128`) をパブリック インターネットに公開できます。これは次の場合に役立ちます。

- パブリックに到達可能なリダイレクトURLを必要とするクラウド プロバイダー (Antigravity、 Gemini、 Cursor) からのOAuthコールバック。
- VMをデプロイせずに、ローカル インスタンスをチームメイトと共有します。
- モバイル、リモート、またはクロスネットワークのテスト。

3 つのバックエンドはすべてインプロセスで管理されます— OmniRoute starts/stops基礎となるバイナリ、またはダッシュボードからのSDKまたはREST API。リバースプロキシや systemd のセットアップは必要ありません。

## バックエンドの概要

| バックエンド                | 永続性                                               | コスト         | セットアップ                                            |
| --------------------------- | ---------------------------------------------------- | -------------- | ------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | 一時的（再起動のたびに URL が変わる）                | 無料           | 不要 — `cloudflared` を自動インストール                 |
| **ngrok**                   | 有料プランまたは固定ドメインが設定されている間は固定 | 無料枠 + 有料  | ngrok アカウント + authtoken が必要                     |
| **Tailscale Funnel**        | tailnet 内のノードごとに固定                         | 個人利用は無料 | Tailscale のインストール + ログイン + Funnel ACL が必要 |

実装は `src/lib/cloudflaredTunnel.ts`、`src/lib/ngrokTunnel.ts`、`src/lib/tailscaleTunnel.ts` にあります。3 つとも、`phase`、`running`、`publicUrl`、`apiUrl`、`targetUrl`、`lastError` フィールドを持つ共通形式の `status` オブジェクトを返すため、ダッシュボードでは同じ形式で表示できます。

## 1. Cloudflare Tunnel（Quick Tunnel + Named Tunnel）

`src/lib/cloudflaredTunnel.ts` は `cloudflared` を子プロセスとして実行します。名前付きトンネルの設定が指定されているかどうかに応じて、次の 2 つのモードをサポートします。

- **Quick tunnel（デフォルト）。** `cloudflared tunnel --url
http://localhost:<apiPort>` を実行し、割り当てられた `*.trycloudflare.com` URL
  を標準出力から解析します。URL は一時的で、再起動のたびに変わります。
- **Named tunnel（オプトイン）。** `CLOUDFLARED_CONFIG` がローカル管理の
  cloudflared `config.yml` を指している場合、OmniRoute は `cloudflared tunnel --no-autoupdate
--config <path> run` を実行し、**固定された名前付きホスト名**を提供します。設定ファイルがトンネル UUID、`credentials-file`、`ingress` ルーティングを提供するため、
  `--url` は渡されず、Zero Trust ダッシュボードのトークンも必要ありません。`run` は
  設定内の絶対 `credentials-file` パスから認証情報を読み取ります。`cert.pem`
  は不要です（これはトンネルのライフサイクル管理にのみ使用されます）。

主な動作:

- **自動インストール。** 初回使用時に、OmniRoute は公式 GitHub リリースから最新の `cloudflared`
  バイナリをダウンロードします（管理対象のインストール先は
  `DATA_DIR/cloudflared/`）。実行前に、ダウンロードしたアセットの SHA256 が
  リリースマニフェストに照らして検証されます。
- **プロセス監視。** cloudflared の PID と解決済み URL は
  `quick-tunnel-state.json` に永続化されるため、ダッシュボードを再読み込みしてもステータスを復元できます。

### Named tunnel のセットアップ（固定ホスト名）

1. cloudflared CLI を使用して、ローカル管理のトンネルを作成します（初回のみ）。

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. ホスト名を OmniRoute のローカル API ポート（デフォルトは 20128）へルーティングする
   `~/.cloudflared/config.yml` を作成します。

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute に設定ファイルを指定し、トンネルを（再）起動します。

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # 任意 — OmniRoute が報告するホスト名を上書きします。指定しない場合は
   # 設定の最初の ingress ルールから読み取られます。
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Quick tunnel と同じ方法（以下の REST／ダッシュボード／CLI）でトンネルを有効化します。Named tunnel は取得可能な公開 URL を出力しないため、cloudflared がエッジ接続を登録したことによって準備完了を検出し、`publicUrl`／`apiUrl` は `CLOUDFLARED_HOSTNAME`（または設定内の最初の ingress ホスト名）から報告されます。

### REST による有効化／無効化

このエンドポイントは個別の `start`／`stop` パスではなく、`{action: "enable" | "disable"}` ボディを使用します。管理認証（管理者セッションまたは管理者 API キー）が必要です。

```bash
# 有効化
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# ステータス
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# 無効化
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

またはダッシュボードから: **Settings → Tunnels → Cloudflare**。

### 任意の環境変数

| 変数                                                 | 用途                                                                                                                                                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | バイナリのパスを上書きします。設定されており有効な場合、OmniRoute はダウンロードする代わりにそのバイナリを使用します。                                                                        |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | トランスポートプロトコル（デフォルトは `http2`。`quic`、`auto` も指定可能）。                                                                                                                 |
| `CLOUDFLARED_CONFIG`                                 | ローカルで管理されている cloudflared の `config.yml` へのパス。設定すると、OmniRoute はクイックトンネルではなく、**名前付き／永続的な**トンネル（`tunnel --config <path> run`）を実行します。 |
| `CLOUDFLARED_HOSTNAME`                               | 名前付きトンネルで報告される公開ホスト名（例：`ai.example.com`）を上書きします。未設定の場合は、設定内の最初の `ingress` ホスト名から読み取ります。                                           |

## 2. ngrok

`src/lib/ngrokTunnel.ts`**`@ngrok/ngrok` SDK** (プロセス内、 CLIサブプロセスなし)。ネイティブ モジュールは初回起動時に遅延してインポートされるため、事前に構築されたバイナリのないプラットフォームでは起動時にアプリが中断されません。

### 前提条件

1. <https://ngrok.com>にサインアップしてください。
2. ngrokダッシュボードから認証トークンをコピーします。
3. 次のいずれかの方法で提供してください。
   - `.env`: `NGROK_AUTHTOKEN=<token>`、または
   - ダッシュボード:**設定→トンネル→ ngrok** 、 または
   - RESTボディ (ワンショット): `{"action":"enable","authToken":"<token>"}`、このマシンまたはそのローカル ネットワークからのみ受け入れられます (ループバックまたはプライベートLAN、リバース プロキシを経由することはありません)。リモート ダッシュボードは、サーバーの`NGROK_AUTHTOKEN`とのトンネルを有効にします。

どちらも設定されていない場合、ステータスは`phase: "needs_auth"`を返します。

### REST経由で有効/無効にする

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

応答には、割り当てられた`publicUrl` (例: `https://abcd-1234.ngrok-free.app`) が含まれます。カスタム ドメイン、リージョン、およびポリシー ルールは、 ngrokダッシュボードで構成する必要があります。 — OmniRoute自体は、ローカル ターゲットURL SDKに転送するだけです。

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts`システム`tailscale` CLIを調整して、ローカルAPIポートを公開します。**漏斗**(Tailscaleのサーブ用のパブリックインターネット出力)。インストール、ログイン、デーモンの起動、有効化、無効化といったライフサイクル全体をサポートします。

この実装は`tailscale funnel --bg <port>` (バックグラウンド モード) を呼び出します。パブリックURL形状は`https://<machine>.<tailnet>.ts.net/`です。

### 前提条件

1. Tailscaleをインストールします (またはOmniRouteにインストールさせます—については、以下の`install`エンドポイントを参照してください)。
2. サインインします (`tailscale login`またはOmniRouteの`login`エンドポイント経由)。
3. Tailscale管理コンソールでテールネットのファネルを有効にします。
   <https://login.tailscale.com/admin/settings/features>.

LinuxおよびmacOSでは、デーモン (`tailscaled`) の制御には`sudo`が必要です。 POSTエンドポイントは、通話中にOmniRouteのMITMパスワード キャッシュ (`getCachedPassword` / `setCachedPassword`) に転送されるオプションの`sudoPassword`フィールドを受け入れます。 Windows `C:\Program Files\Tailscale\tailscale.exe`にインストールされたデフォルトのサービスを使用します。

### 変更を有効にするものと停止するもの

OmniRoute Tailscaleの 1 つのエントリ : `/`ポート 443 で管理し、独自のAPIポートを指します。

**有効にする**そのエントリを開きます。ポート 443 が別のTailscaleエントリによってすでに使用されている場合、または現在のエントリを読み取れない場合、 `409`にその理由を応答し、何も変更しません。

**停止**そのエントリを閉じてから、エントリを再度読んで確認します。それを確認できない場合は、 `500`と応答し、トンネルは有効としてマークされたままになり、 `tailscale funnel status`で状態を確認できます。答えにはさらに 2 つのフィールドがあります。

| 分野     | 価値             | 意味                                                                                       |
| -------- | ---------------- | ------------------------------------------------------------------------------------------ |
| `funnel` | `closed`         | ファネルは閉じています                                                                     |
| `funnel` | `closed_port`    | ファネルが閉じられ、ポート 443 全体でファネルがオフになりました。                          |
| `funnel` | `open_elsewhere` | OmniRouteのエントリは閉じられていますが、別のエントリがポート 443 を開いたままにしています |
| `daemon` | `stopped`        | OmniRoute `tailscaled`を開始していましたが、終了しました                                   |
| `daemon` | `not_ours`       | OmniRoute `tailscaled`を開始しなかったため、実行を続けます                                 |
| `daemon` | `needs_password` | OmniRoute `tailscaled`を開始しましたが、それを停止するには`sudoPassword`が必要です         |
| `daemon` | `unverified`     | OmniRoute `tailscaled`を開始したのか、終了したのかは定かではありません                     |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled`を開始しましたが、それを通じて他のものが提供されます                 |

Windowsでは、 Tailscaleはマシン全体のサービスであり、 OmniRouteそれを停止することはありません。

### RESTエンドポイント

Tailscale、インストール、ログイン、デーモン、トンネルが別個の関心事であるため、他のバックエンドよりも豊富な機能を備えています。

| 終点                                  | 方法   | 目的                                                                                               |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | 集約されたトンネルのステータス (`phase`、 `tunnelUrl`、 `apiUrl`など)                              |
| `/api/tunnels/tailscale/check`        | `GET`  | 下位レベルのチェック: インストールされていますか?ログインしましたか？デーモンが実行されていますか? |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscaleのインストール (SSE ストリーミングの進行状況イベント) — Linux/macOS                       |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOSで`tailscaled`開始する                                                                  |
| `/api/tunnels/tailscale/login`        | `POST` | ログインフローを開始します。ブラウザで開くために`authUrl`を返します                                |
| `/api/tunnels/tailscale/enable`       | `POST` | APIポートのファネルを開始します                                                                    |
| `/api/tunnels/tailscale/disable`      | `POST` | ファネルを停止する                                                                                 |

すべてのTailscaleエンドポイントには管理認証が必要です ( `routeUtils.ts :: requireTailscaleAuth`参照)。

有効化の例:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

ファネルが管理コンソールで有効になっていない場合、応答には`funnelNotEnabled: true`とブラウザで開くための`enableUrl`が含まれます。

### オプションの環境変数

| 変数            | 目的                                         |
| --------------- | -------------------------------------------- |
| `TAILSCALE_BIN` | `tailscale`バイナリ パスをオーバーライドする |

## エンドポイントの概要

| 終点                                  | 方法   | 体                                  | 認証 |
| ------------------------------------- | ------ | ----------------------------------- | ---- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | 管理 |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | 管理 |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | 管理 |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | 管理 |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | 管理 |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | 管理 |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | 管理 |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | 管理 |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | 管理 |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | 管理 |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | 管理 |

There is no central `/api/settings/tunnels` endpoint — each backend is independent.

The ngrok `POST` accepts an `authToken` in the body only from loopback or the private LAN; a remote caller gets `403` and enables the tunnel with the server's `NGROK_AUTHTOKEN`.

## OAuth コールバックに関する考慮事項

トンネル経由で OmniRoute を公開する場合、ダッシュボードおよび OAuth フローでは、
`localhost` ではなく**公開**ホスト名を基準にコールバック URL を構築する必要があります。
そうしないと、OAuth プロバイダーは、そのサーバーから到達できない URL にユーザーを
リダイレクトするため、ハンドシェイクが失敗します。

ダッシュボードでの編集や設定の保存では、トンネルのホスト名を
`NEXT_PUBLIC_BASE_URL` に固定する必要はありません。認証済みダッシュボードは、
セッションに紐付けられた CSRF トークンを使用して同一オリジンへの安全でない
リクエストを送信するため、ログイン後は一時的な Cloudflare Quick Tunnel の
ホストでも通常の UI 管理に使用できます。

次のように設定します。

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

OAuth を開始する前に OmniRoute を再起動してください。一時的な Cloudflare Quick
Tunnel では再起動のたびに URL が変わるため、本番環境で OAuth を使用する場合は、
予約済みドメインを使用する ngrok または Tailscale Funnel を推奨します。

## ヘルスチェックと監視

ダッシュボードの **Settings → Tunnels** にトンネルの状態が表示されます。

- アクティブなバックエンドと現在の `phase`（`stopped`、`starting`、`running`、
  `needs_auth`、`error`）。
- 現在の公開 URL と、そこから生成された API URL（`<publicUrl>/v1`）。
- トンネルの転送先となるローカルターゲット URL。
- 最後のエラーメッセージ（存在する場合）。

プログラムから監視する場合は、バックエンドごとの `GET` エンドポイントを
ポーリングしてください。複数のバックエンドを同時に実行することも可能で、
OmniRoute はそれぞれを個別に追跡します。

## トラブルシューティング

### 「クラウドフレアバイナリが見つかりません」

OmniRoute、最初の使用時に自動インストールを試みます。インストールがブロックされている場合 (ネットワークが制限されており、 GitHubアクセスがない場合)、次から`cloudflared`手動でダウンロードします。
<https://github.com/cloudflare/cloudflared/releases>とセット
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### 「ngrok: 認証トークンが必要です」

`phase: "needs_auth"`認証トークンが見つからなかったことを意味します。 `.env`に`NGROK_AUTHTOKEN`設定するか、ダッシュボード経由で構成するか、このマシンまたはそのローカル ネットワークから、enable POST本体で`authToken`を渡します。

### 「テールスケール: ファネルが有効になっていません」

有効化応答に`funnelNotEnabled: true`が含まれる場合、テールネットのファンネルは無効になります。返された`enableUrl` (または管理コンソールの機能ページ) を開き、ファネルをオンに切り替えます。

### 「ポート 443 は別のTailscaleエントリによってすでに使用されています」

`tailscale serve status`を実行して、ポート 443 を使用しているものを確認します。そのエントリを別のポートに移動するか、オフにしてから、ファネルを再度有効にします。

### トンネルURL OAuthを破る変更

予約済みドメインでngrok使用するか、 Tailscale Funnel使用します (どちらもノードごとに安定しています)。 Cloudflareクイック トンネルは設計上一時的であるため、存続期間の長いOAuthコールバックには推奨されません。

### Linux/macOSでTailscaleに対するアクセス許可が拒否されました

`tailscaled` rootが必要です。関連するPOSTエンドポイントに`sudoPassword`提供するか、デーモンを自分で実行します (`sudo systemctl start tailscaled`)。

## 関連項目

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — 外向きトラフィック用のアウトバウンドプロキシ（1proxy、SOCKS5、HTTP）。
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` を含む環境変数の完全な一覧。
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md)、
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — 安定した公開ホスティングを実現するための、トンネリングに代わる手段。
- ソース: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`、
  `src/app/api/tunnels/`。
