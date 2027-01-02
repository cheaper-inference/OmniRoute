# 📖 Setup Guide — OmniRoute (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> OmniRoute の完全なセットアップリファレンスです。簡易版については、[README のクイックスタート](../README.md#-quick-start)を参照してください。

## 目次

- [インストール方法](#install-methods)
- [CLIツールの構成](#cli-tool-configuration)
- [プロトコルのセットアップ (MCP + A2A)](#protocol-setup-mcp--a2a)
- [タイムアウト設定](#timeout-configuration)
- [分割ポートモード](#split-port-mode)
- [ボイドLinux (xbps-src)](#void-linux-xbps-src-template)
- [更新中](#updating)
- [アンインストールする](#uninstalling)

---

<a id="install-methods"></a>

## インストール方法

### npm (推奨)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

ダッシュボードは`http://localhost:20128`およびAPIで開きます。ベースURLは`http://localhost:20128/v1`です。

> **npm ユーザー:**このコマンドは、パッケージのインストール スクリプトを意図的にスキップします。パッケージには、事前に構築されたネイティブ ファイルがすでに含まれています。それらを確認する方法については、 [「 npm install-scripts block 」を](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)参照してください。

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm ユーザー:** `--allow-build`フラグは、 `better-sqlite3`および`@swc/core`のネイティブ ビルド スクリプトを有効にするために必要です。 `pnpm approve-builds -g`コマンドは、pnpm v11 でのグローバル インストールではサポートされていません。

### アーチLinux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AURパッケージは](https://aur.archlinux.org/packages/omniroute-bin)OmniRouteをインストールし、systemd ユーザー サービスを提供します。

### ソースから

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windowsメモ:**デフォルトでは、レガシー`%USERPROFILE%\.omniroute`ディレクトリが存在しない場合、 OmniRoute `%APPDATA%\omniroute`を使用します。別のデータ ディレクトリの場所を選択するように`DATA_DIR`を設定します。

<!-- -->

> **注記：** `npm install`、最初の実行時に`.env.example`から`.env`自動生成します。後続のインストールでは既存の`.env`が上書きされないため、カスタマイズは保持されます。再シードするには、再実行する前に`.env`を削除します。

### Docker

Compose プロファイルと Caddy HTTPSを含む完全なDockerセットアップについては、 [Dockerガイド](./DOCKER_GUIDE.md)を参照してください。

### デスクトップ アプリ (Electron)

OmniRoute Electron 41 + electric-builder 26.10 に基づいて構築されたデスクトップ ラッパーを出荷します。利用可能なスクリプト (ワークスペース ルート):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

デスクトップ インストーラーのリリースは、 GitHubリリースに添付されています。 Electron完全な詳細 (署名、 IPCブリッジ、ディストリビューション) については、 [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_」を参照してください。

### ヘッドレスサーバー (CI/automation)

無人セットアップ (Docker、 Kubernetes、 CI) の場合は、次を使用します。

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

環境変数 (`INITIAL_PASSWORD`、 `OMNIROUTE_WS_BRIDGE_SECRET`など) と組み合わせると、完全にスクリプト可能なOmniRouteインスタンスを起動できます。

### CLIオプション

| 指示                    | 説明                                                                          |
| ----------------------- | ----------------------------------------------------------------------------- |
| `omniroute`             | サーバーを起動します (同じポート上の`PORT=20128`、 API、およびダッシュボード) |
| `omniroute setup`       | パスワードと最初のプロバイダーに関するガイド付きCLIオンボーディング           |
| `omniroute doctor`      | サーバーを起動せずにローカルヘルスチェックを実行する                          |
| `omniroute providers`   | CLIからプロバイダーを検出、リスト、検証、テストします                         |
| `omniroute config`      | CLIツール構成—リスト、構成の取得、設定、検証                                  |
| `omniroute status`      | オフライン ステータス ダッシュボード—バージョン、 DB、ツール、構成            |
| `omniroute logs`        | APIから使用状況ログをストリーミングします ( `--follow`をサポート)             |
| `omniroute update`      | OmniRouteアップデートを確認または適用する                                     |
| `omniroute provider`    | プロバイダー接続の管理—追加、リスト、削除、テスト、デフォルト                 |
| `omniroute --port 3000` | canonical/APIポートを 3000 に設定します                                       |
| `omniroute --mcp`       | MCPサーバー (stdio トランスポート) を開始します。                             |
| `omniroute --no-open`   | ブラウザを自動的に開かない                                                    |
| `omniroute --help`      | ヘルプを表示する                                                              |

ヘッドレス セットアップは、フラグまたは環境変数を使用してスクリプト化できます。

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

ダッシュボードを開かずにローカル診断を実行します。

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

ダッシュボードを開かずに、 SSHまたはスクリプトからプロバイダーを管理します。

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## CLIツールの構成

### 1) プロバイダーに接続し、 APIキーを作成する

1. ダッシュボード→ `Providers`を開き、少なくとも 1 つのプロバイダー (OAuthまたはAPIキー) に接続します。
2. ダッシュボード→ `Endpoints`を開き、 APIキーを作成します。
3. (オプション) ダッシュボード→ `Combos`を開き、フォールバック チェーンを設定します。

### 2) コーディングツールを指定する

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

エディターが`Authorization: Bearer ...`送信できない場合は、代わりにトークン化された互換性ベースを使用します。

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

リクエスト ログと使用履歴には、キーの代わりに`[redacted]`を使用してこれらのパスが保存されます。 OmniRouteの前にあるリバース プロキシまたはアクセス ログでは、依然として完全なURLが参照されるため、エディターが送信できる場合は常に`Authorization`ヘッダーを優先します。

Claude Code、 Codex CLI、 Cursor、 Cline、 OpenClaw、 OpenCode、および OpenAI 互換のSDKsで動作します。

#### `setup-*`による自動構成

ベースのURLとキーを手動で貼り付ける代わりに、 OmniRouteライブ モデル カタログから各ツールの独自の構成を書き込ませます。ツールごとに 1 つのコマンド:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

それぞれが`--remote <url> --api-key <key>`受け入れて、ローカル ツールを構成します。**リモート**OmniRoute、および`--dry-run`をプレビューします。適切な環境が挿入され、構成がまったく書き込まれていない状態でCLI起動するには、汎用ランチャー`omniroute run <target>` (claude、codex、aider、goose、opencode、qwen、gemini) を使用します。従来のツールごとのランチャー`omniroute launch` (Claude Code) および`omniroute launch-codex` (Codex) は引き続き使用できます。

完全な表 (各コマンドが書き込む内容、すべてのフラグ、ローカルとリモート、ベース URL の`/v1`規則) については、を参照してください。** [CLI統合](./CLI-INTEGRATIONS.md)**。

ツールごとの詳細な設定 (Claude Code、 Codex CLI、 Cursor、 Cline、 OpenClaw、 Kilo Code、 Copilotなど) については、専用の**[CLIツールガイド](../reference/CLI-TOOLS.md)**。

---

## プロトコルのセットアップ (MCP + A2A)

### MCPセットアップ (モデル コンテキスト プロトコル)

stdio モードでMCPトランスポートを開始します。

```bash
omniroute --mcp
```

推奨される検証フロー:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCPクライアント構成

**Claude Code:**

Claude Code HTTP経由で接続しますが、 `omniroute --mcp` (stdio) は起動しません。 HTTPトランスポートはデフォルトではオフになっています。最初に実行中のサーバーで有効にしてください。ダッシュボード ログインが有効な場合、資格情報のないリクエストは`401`を取得するため、 `mcp:connect` (または`manage`) を保持するAPIキーを渡します。 `manage`/`admin`のないキーには、各ツールのスコープも必要です ( [MCPサーバー→ MCPツール スコープ](../frameworks/MCP-SERVER.md#mcp-tool-scopes)」を参照)。

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

MCP設定に追加します (stdio、呼び出し元がプリンシパルを持つようにキーを使用):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

または、 `mcpTransport`が`streamable-http`の場合 ( `/dashboard/mcp`または`omniroute mcp enable --transport streamable-http`で設定)、クライアントのリモートMCPサーバー エントリを`http://localhost:20128/api/mcp/stream`に指定します。

キーは`Authorization: Bearer <api-key>`として送信されます ( [MCPサーバー→リモート ホストのリモート アクセス」](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass)を参照。リモート キーには`mcp:connect`とそのread/writeスコープが必要です)。

**完全なMCPドキュメント:** [MCPサーバーREADME](../../open-sse/mcp-server/README.md) —ツール、 IDE config、 Python/TS/Goクライアント。圧縮CCR/dedupツールのオペレーター リファレンス (マーカー、前提条件、ツールごとのスコープ、検索ページネーション、診断):[圧縮エンジン→前提条件 / オペレーター ガイド](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup)。

### A2Aセットアップ (エージェント間プロトコル)

エージェント カードを確認します。

```bash
curl http://localhost:20128/.well-known/agent.json
```

タスクを送信します。

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**完全なA2Aドキュメント:** [A2AサーバーREADME](../../src/lib/a2a/README.md) — JSON-RPC 2.0、スキル、ストリーミング、タスクのライフサイクル。

---

## タイムアウト設定

### 基本的なタイムアウト

ほとんどの展開では、次の 2 つの変数のみが必要です。

| 変数                     | デフォルト                       | 目的                                                                                                                                                           |
| ------------------------ | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                         | アップストリームの応答開始タイムアウト、非表示の Undici タイムアウト、 TLSフィンガープリント要求、およびAPIブリッジrequest/proxyタイムアウトの共有ベースライン |
| `STREAM_IDLE_TIMEOUT_MS` | `REQUEST_TIMEOUT_MS`を継承します | OmniRoute SSEストリームを中止するまでのストリーミング チャンク間の最大ギャップ                                                                                 |

下位互換性は維持されます。既存の`FETCH_TIMEOUT_MS`、 `API_BRIDGE_PROXY_TIMEOUT_MS`、およびその他のレイヤーごとのタイムアウト変数は引き続き機能し、共有ベースラインをオーバーライドします。

### プロバイダー固有の注意事項

Claude Code互換のアップストリーム (`anthropic-compatible-cc-*`) の場合、 OmniRoute解決されたフェッチ タイムアウトからアウトバウンド`X-Stainless-Timeout`ヘッダーを派生するため、プロバイダー側の読み取りタイムアウトは環境設定と一致した状態になります。

サードパーティのClaude Code互換リバース プロキシの場合、 OmniRouteデフォルトの`anthropic-beta`セットを控えめに保ち、 `Client Cache Control` `Auto`上に残されている場合、クライアント提供の`cache_control`マーカーのみを転送します。アップストリームが特に編集されたClaude思考ストリームを必要とする場合にのみ、接続ごとの「編集思考ベータを有効にする」トグルを有効にします。

### 高度なタイムアウトオーバーライド

| 変数                                     | デフォルト                                     | 目的                                                                                  |
| ---------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | `REQUEST_TIMEOUT_MS`を継承します               | 応答ヘッダーが到着するまでに使用されるアップストリーム応答開始タイムアウト            |
| `FETCH_HEADERS_TIMEOUT_MS`               | `FETCH_TIMEOUT_MS`を継承します                 | アップストリーム応答ヘッダーを受信するための Undici 時間制限                          |
| `FETCH_BODY_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS`を継承します                 | 上流のボディチャンク間の Undici 時間制限 (`0`無効化されます)                          |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                        | Undici TCP接続タイムアウト                                                            |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                         | Undici アイドル キープアライブ ソケット タイムアウト                                  |
| `TLS_CLIENT_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS`を継承します                 | `wreq-js`経由で行われたTLSフィンガープリント要求のタイムアウト                        |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | `REQUEST_TIMEOUT_MS`または`600000`を継承します | APIポートからダッシュボード ポートへの`/v1`プロキシ転送のタイムアウト                 |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`     | APIブリッジ サーバーでの受信リクエストのタイムアウト                                  |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                        | APIブリッジ サーバーでの受信ヘッダーのタイムアウト                                    |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                         | APIブリッジ サーバーでのキープアライブ タイムアウト                                   |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                            | APIブリッジ サーバーでのソケットの非アクティブ タイムアウト (`0`により無効化されます) |

> **注記：**ストリーミング要求の場合、 `FETCH_TIMEOUT_MS`接続のセットアップと最初のアップストリーム応答の待機のみをカバーします。ストリームがアクティブになると、 OmniRoute実際のストール (`STREAM_IDLE_TIMEOUT_MS`) または Undici 本体の非アクティブ (`FETCH_BODY_TIMEOUT_MS`) の場合にのみ中止されます。

### リバースプロキシの互換性

Nginx、Caddy、 Cloudflare、または別のリバース プロキシの背後でOmniRoute実行する場合は、プロキシのタイムアウトがOmniRoute stream/fetchタイムアウトよりも大きいことを確認してください。

プロキシは、沈黙状態が長時間続く接続も切断します。回答が沈黙する期間は、その種類によって異なります。

- あ**ストリーム**黙っていない。 OmniRoute 15 秒ごとにハートビートを送信します (`SSE_HEARTBEAT_INTERVAL_MS`、 `0`ハートビートをオフにします)。これは、 Anthropic `ping`、選択肢のないOpenAIチャンク ( Geminiルート上の空のチャンク)、または Responses `response.in_progress`イベントです。他のストリーム形式の場合、ハートビートは`:`コメント行であり、 `OMNIROUTE_SSE_COMMENTS=on`の場合にのみ送信されます。
- あ**非ストリーミング**答えは準備ができるまで沈黙します。 `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`を設定しない限り、 OmniRouteその間何も送信しません。これは、 `/v1/messages`、 `/v1/responses`および`/v1/chat/completions`に適用されます。

これらの信号は、Bifrost サイドカーまたは`OMNIROUTE_SELF_HOSTED_PROVIDERS`に設定されたプロバイダーが`/v1/chat/completions`に応答するとき、または Bifrost が`/v1/messages`をストリーミングするときに追加されません。そこで、アップストリームの最長沈黙を超えるプロキシ制限を設定します。

| 限界                                            | 何を切るのか                                                | 何をするか                                                                                                                                                                                                                                        |
| ----------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (デフォルトは 60 秒) | OmniRouteからのバイトがそれほど長くない接続                 | ハートビートのため、ストリームは開いたままになります。非ストリーミング回答の場合は、最も遅い回答の上に設定するか、 `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`を設定します。 [VMガイドは](../ops/VM_DEPLOYMENT_GUIDE.md)`600s`を使用します。               |
| Cloudflare (エラー 524)                         | 125 秒間OmniRouteからのバイトがなかった接続                 | `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`を設定します。その後、 OmniRoute最初に`200`を送信します。その後、遅延エラーが`200`の下のJSONエラー本体として到着します。エンタープライズ ゾーンのみが制限を最大 6,000 秒まで引き上げることができます。    |
| メインサーバーの`requestTimeout`                | クライアントが 300 秒経っても送信を完了していないリクエスト | 何もない。これはノードのデフォルトであり、 OmniRouteメイン サーバーにこれを設定しません。完了したリクエストはカットされず、遅い応答を待ちます。分割ポート モードでは、 APIポートは`API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`を使用します (上記の表)。 |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS`はデフォルトではオフになっています。全文については[ENVIRONMENT.md](../reference/ENVIRONMENT.md)参照してください。

---

## ポート分割モード

高度なシナリオ（リバースプロキシ、コンテナネットワーク）のために、API とダッシュボードを別々のポートで実行します：

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:             http://localhost:20128/v1
# ダッシュボード: http://localhost:20129
```

---

## Void Linux (xbps-src) テンプレート

Void Linuxユーザーの場合は、 `xbps-src`を使用してネイティブ パッケージを構築できます。このブロックを`srcpkgs/omniroute/template`として保存します。

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## 更新中

これらの手順により、グローバルnpm install (`npm install -g omniroute`) が更新されます。 `omniroute update`コマンドは`npm install -g`を実行します。

1. **データをバックアップします。**更新では、 CLIプログラム ファイルのコピーのみが作成されます。データベースはコピーされません。

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **新しいバージョンを確認してください。**

   ```bash
   omniroute update --check
   ```

   最新の状態の場合、終了コードは`0`です。新しいバージョンが存在する場合、または最新バージョンが読み込めない場合は`1`です。

3. **アップデートを適用します。**

   ```bash
   omniroute update --apply
   ```

   `--apply`確認を求めません。インストール コマンドを実行せずに表示するには、代わりに`--dry-run`を追加します。手動で更新するには、アップデーターが実行するのと同じコマンドを実行します。

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **サーバーを再起動します。**実行中のサーバーは、再起動するまで古いバージョンを保持します。

   ```bash
   omniroute restart
   ```

   `--port`を使用してサーバーを起動した場合は、ここで同じ`--port`指定します。 systemd または pm2 がサーバーを実行している場合は、そのツールを使用してサーバーを再起動します。

自動リカバリを取得するには、更新自体にフラグ`omniroute update --apply --rollback-on-failure`を追加します。新しいバージョンが起動しない場合、アップデーターは以前のバージョンとそのデータを戻します。このフラグがないと、既に失敗した更新は修復されません。これは、デーモン サービスを使用してLinux上のグローバルnpm installに対して機能します。 [「失敗したアップデートからの回復」を](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure)参照してください。

データのバックアップを復元するには、まずサーバーを停止します。 `omniroute restore`サーバーが稼働している間は実行を拒否します。

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## アンインストール

| コマンド                 | 操作                                                                            |
| ------------------------ | ------------------------------------------------------------------------------- |
| `npm run uninstall`      | システムアプリを削除しますが、`~/.omniroute` 内の **DB と設定は保持されます**。 |
| `npm run uninstall:full` | アプリを削除し、さらに **すべての設定、キー、データベースを完全に消去します**。 |

> すべての方法についての詳細なアンインストール手順は、[UNINSTALL.md](./UNINSTALL.md) を参照してください。
