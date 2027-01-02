# AgentBridge (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge、 OmniRouteのMITM (中間者) プロキシです。 IDE AIエージェントからのHTTPSトラフィックをインターセプトし、トラフィック インスペクターに記録し、 OmniRouteのルーティング エンジンを通じてモデル マッピングを持つリクエストを送信します。モデル マッピングは、 Antigravity、 GitHub Copilot、 GHE Copilot、 OpenAI Codex、 Claude Codeおよびオープン コードで機能します。 Kiroの場合、 AgentBridge `api.anthropic.com`のみをインターセプトし、 Kiroが公開するホストはインターセプトしません。 CursorとZedは捕獲のみ、トレイはまだ調査中です。 §4 には各エージェントの詳細が記載されています。

**ダッシュボードの場所:** `/dashboard/tools/agent-bridge`**サイドバーグループ:**ツール (クラウド エージェントの後)**以下も参照してください。** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) —、傍受されたすべてのトラフィックをリアルタイムで監視します。 `docs/security/MITM-TPROXY-DECRYPT.md` (git; `/docs`にはコンパイルされていません) — Linux TPROXY `/api/tools/agent-bridge/tproxy`ルートによって駆動される透過復号化キャプチャ モード。

---

## §1 概要

### AgentBridgeとは何ですか？

IDEエージェント ( GitHub Copilot、 Cursor、 Claude Code) がAPI呼び出しを行うと、上流のAIプロバイダー (OpenAI、 Anthropicなど) に直接接続します。 AgentBridgeエージェント構成の変更を必要とせずに、 TLSレベル—でその接続を透過的にインターセプトします。モデルにマッピングが保存されているリクエストはOmniRouteに送られます。他のリクエストは変更されずに元のプロバイダーに継続されます。

つまり、次のことが可能になります。

- **エージェントを別のプロバイダーに再ルーティングする**(マッピングをサポートするエージェントについては、§4 を参照): Copilot OpenAIモデルを要求していますか? Anthropic Claude、 Gemini、またはOmniRouteの 590 プロバイダーのいずれかに送信します。
- **モデルマッピングを適用する**: `gemini-3-flash` → `claude-sonnet-4.7`、エージェントを変更せずに。
- **すべてのエージェントのトラフィックを監視する**: 傍受されたすべてのリクエストは[Traffic Inspector](./TRAFFIC_INSPECTOR.md)に公開されます。
- **OmniRouteレジリエンスを適用する**: コンボ ルーティング、サーキット ブレーカー、フォールバック、コスト トラッキングは、マップされたリクエストに対しても機能します。

### ポジショニングと市場の比較

| 特徴                     | 9ルーター | アンチAPI | llm-インターセプター | **OmniRoute AgentBridge** |
| ------------------------ | :-------: | :-------: | :------------------: | :-----------------------: |
| Antigravity              |     ✓     |     ✓     |          —           |             ✓             |
| GitHub Copilot           |     ✓     |     ✓     |          —           |             ✓             |
| Kiro (AWS)               |     ✓     |     ✓     |          —           |    限定的 (§4 を参照)     |
| OpenAI Codex             |     —     |     ✓     |          —           |             ✓             |
| Cursor IDE               |     ✓     |     ✓     |          —           |      キャプチャのみ       |
| Zedインダストリーズ      |     —     |     ✓     |          —           |      キャプチャのみ       |
| Claude Code              |     —     |     —     |          ✓           |             ✓             |
| オープンコード           |     —     |     —     |          ✓           |             ✓             |
| トレイ                   |     —     |     —     |          —           |         🔍調査中          |
| ダッシュボードUI         |     ✓     |     ✗     |          ✗           |             ✓             |
| 交通監視官               |     ✗     |     ✗     |          ✓           |             ✓             |
| OmniRouteルーティング    |     ✗     |     ✗     |          ✗           |             ✓             |
| モデルマッピングUI       |     ✗     |     ✗     |          ✗           |             ✓             |
| バイパスリスト           |     ✗     |     ✗     |          ✓           |             ✓             |
| アップストリームCA証明書 |     ✗     |     ✗     |          ✓           |             ✓             |

---

## §2 アーキテクチャ

### 2.1 コンポーネントの概要

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 MITMサーバー (`src/mitm/server.cjs`)

コアMITMサーバーは、 Node.js CJS子プロセスとして実行されます (既存のCJSコードベースの書き換えを避けるため)。それ：

- ポート 443 でリッスンします (特権または`authbind`/`setcap`が必要です)
- OSからCONNECTトンネルを受信します ( `/etc/hosts` DNSリダイレクト経由)。
- AgentBridge CA (`DATA_DIR/mitm/ca.crt`) によって署名された SNI ごとのTLS証明書を生成します
- `targets/index.ts`レジストリを介してホストヘッダーによってターゲットエージェントを解決します
- HTTPから`http://127.0.0.1:20128`を経由してTypeScriptハンドラー層にディスパッチします

`TARGET_HOSTS`は`DATA_DIR/mitm/targets.json` (起動時に`targets/index.ts`によって書き込まれる) からロードされるため、 CJSサーバーを再起動せずに動的更新が可能になります。

> **ルート CA モデル (#6684)。**上記の per-SNI-cert-signed-by-a-CA の説明は、 #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`、 `src/mitm/tproxy/dynamicCert.ts`のTPROXYですでに証明されているCA/leaf暗号を再利用) で追加された永続的なルート CA モデルです。`src/mitm/cert/generate.ts` —、裸の`server.crt`/ディスク上の`server.key`ペアが示します。**移行動作**: 新規インストール (事前の`server.crt`なし) では、ルート CA モデルが自動的に取得されます。古い静的リーフをすでに信頼しているインストールは、オペレーターが`MITM_ROOT_CA_ENABLED=true`を設定してブリッジを再起動するまで、そのリーフを使用し続けます (`src/mitm/cert/migration.ts`は純粋な決定関数です—リーフに署名できる信頼できるMITM CA**どれでも**ホストは古い固定 SAN リーフよりも大幅に強力であるため、すでに信頼されているインストールに対してスイッチがサイレントになることはありません。 CA cert は、古いリーフ (`cert/install.ts::installCaCert`) が使用したのと同じ`omniroute-mitm.crt` trust-store スロットにインストールされます—デュアルトラストのクリーンアップは必要ありません。

### 2.3 ハンドラーベース (`src/mitm/handlers/base.ts`)

すべてのエージェント ハンドラーは`MitmHandlerBase`を拡張します。

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

各ハンドラーは、プロキシ処理の前に`hookBufferStart()`呼び出し、完了時に`hookBufferUpdate()`呼び出します。これらは、 `InterceptedRequest`エントリを`globalTrafficBuffer`にプッシュします ( [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4 を参照)。

### 2.4 ターゲット レジストリ (`src/mitm/targets/`)

各エージェントには宣言的なターゲット ファイルがあります。

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

レジストリ (`targets/index.ts`) は`ALL_TARGETS`をエクスポートし、起動時に`DATA_DIR/mitm/targets.json`を発行します。

### 2.5 パススルーおよびバイパス リスト (`src/mitm/passthrough.ts`)

**バイパスリスト**(最初にチェックされ、ターゲットの一致よりも優先されます):

- デフォルトのパターン: バンキング ホスト、 `.gov.`、 OAuth/SSOプロバイダー (Okta、Auth0) など。
- ユーザー パターン: DBテーブル`agent_bridge_bypass`に保存
- バイパスされたホストは透過的なTCPトンネルを受信します— TLSは**決して復号化されていない**

**パススルーのデフォルト**(ターゲットが一致せず、バイパスされていない):

- TCPトンネルも受信します—接続が切断されることはありません
- AgentBridge一般的なシステムHTTPSトラフィックを中断するのを防ぎます。

ルーティングの優先順位:

```
bypass list → target match → passthrough
```

### 2.6 アップストリームCA証明書 (`src/mitm/upstreamTrust.ts`)

カスタムCAを使用した企業ネットワーク環境の場合:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

設定すると、追加のCA証明書を使用して`undici`のグローバル ディスパッチャが構成され、 AgentBridge企業のTLS終端プロキシを介して上流プロバイダに到達できるようになります。

### 2.7 シークレットマスキング (`src/mitm/maskSecrets.ts`)

独立したクリーンルーム スキャナーがリクエスト本文と認証情報ヘッダーに適用されます**前に**これらは、Traffic Inspector のバッファまたは任意のログに入ります。単一の線形パスを実行します。

- `sk-` / `ak-` / `pk-`プレフィックス付きトークン (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>`資格情報 (トークン全体が優先)
- ドットとパディング形式を含む、汎用の長い不透明トークン (≥ 40 文字)

`sanitizeHeaders()`、保持されている名前を小文字にし、配列値を決定論的に結合し、共有hop-by-hop/framing拒否リスト (プロキシ認証を含む) を削除し、 `cookie`および`set-cookie`完全に編集し、資格情報の値をスキャナーに委任します。

---

## §3 セットアップ

### 3.1 Start/stop MITMサーバー

`/dashboard/tools/agent-bridge`でAgentBridgeサーバー カードを使用します。

| アクション             | 説明                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| サーバーの起動         | ポート 443 で`src/mitm/server.cjs`生成します。ルート CA モデルでは、初回起動時に`ca.crt`を作成し、sudo パスワードが使用可能な場合はアクティブな証明書を信頼します。                                                                                                                                                                                                                                                            |
| サーバーを停止する     | 子プロセスを正常にシャットダウンします                                                                                                                                                                                                                                                                                                                                                                                         |
| サーバーを再起動します | + start を停止します (ターゲットの変更と再生成された証明書を取得します)                                                                                                                                                                                                                                                                                                                                                        |
| トラスト証明書         | アクティブな証明書をOSトラスト ストアにインストールします。ルート CA モデルでは`DATA_DIR/mitm/ca.crt`、レガシー リーフ インストールでは`DATA_DIR/mitm/server.crt`。                                                                                                                                                                                                                                                            |
| 証明書をダウンロード   | 手動インストール用のアクティブな証明書をダウンロードします (`omniroute-mitm-ca.crt` = `ca.crt`、またはレガシーリーフ インストールの`omniroute-mitm.crt` = `server.crt` )                                                                                                                                                                                                                                                       |
| 証明書を再生成する     | 証明書モデルは決して変更しないでください。レガシー リーフ インストール: 新しい`server.crt`/`server.key`を作成します (サーバーを再起動してサービスを提供します)。ルート CA モデル: `ca.crt`/`ca.key`をローテーションしますが、サーバーの実行中は拒否されます。信頼できる古いCAが最初に信頼されなくなる (sudo パスワードが必要になる) か、ローテーションが中止されます。クライアントはその後、新しいCA再度信頼する必要があります |

### 3.2 証明書を信頼する

IDEs MITM接続を受け入れる前に、 AgentBridge CA証明書がOSによって信頼される必要があります。

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (キーチェーン):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

または、ダッシュボードの「信頼する証明書」ボタンを使用します (必要に応じて sudo プロンプトを使用して、 OSに適切なコマンドを実行します)。

#### Electron ベースのIDEs OSトラスト ストア (`NODE_EXTRA_CA_CERTS`) を無視します。

特にいくつかのIDEs —**Antigravity IDE** 、およびその他のElectron / VSコード派生アプリ—独自のNode.jsランタイムがバンドルされています。** OSトラスト ストアを参照しません**送信用`fetch` /HTTPS。 IDEのネイティブにとっては、 OS/NSSレベルでCA信頼するだけで十分です**バックエンド**(例: OS CAバンドルを使用する Go 言語サーバーmacOS上のAntigravity 2.25.0 のものは、OS の信頼されたCA拒否すると報告されています。§5 の既知の制限を参照してください)。**Electronフロントエンド**それでも失敗しますTLS — MITMログには、バックエンドのブートストラップ呼び出しが`200`を返していることが示されているにもかかわらず、アプリが_ログアウト_しているか、_「接続エラー」_が表示されていることが表面化します。 2 つの手順が必要ですが、どちらも重要です。

1. ランタイムを明示的にCAに指定します。

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **そのシェルからIDEを起動します。**デスクトップアイコン/Dock/スタートメニューから起動すると**ない**シェルのエクスポートを継承し、 `~/.config/environment.d/*.conf`新たなグラフィカル ログイン後にのみ適用されます。最初のIDE完全に終了する— Electronのシングルトン ロックは、2 回目の起動では既存のプロセスにフォーカスするだけで、新しい環境は無視されることを意味します。

上記の OS-trust + NSSステップは引き続き必要です (一部の認証フローで使用される Chromium ネットワーク スタックはユーザーごとのNSSストアを読み取り、ローカルで信頼されたCAがオーバーライドする`*.googleapis.com`用の独自の静的ピンを持っています)。 `NODE_EXTRA_CA_CERTS`、その上のノード`fetch`パスをカバーします。

### 3.3 DNSルーティング

インターセプトするエージェントごとに、そのAPIホストが`127.0.0.1`に解決される必要があります。セットアップ ウィザードでエージェントのDNS切り替えると、 AgentBridge `/etc/hosts`エントリを自動的に管理します。

GitHub Copilotの`/etc/hosts`エントリの例:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 モデルのマッピング

各エージェント カードのモデル マッピング テーブルを使用して、ソース→ターゲット マッピングを定義します。

| ソースモデル (エージェントネイティブ) | 対象機種（OmniRoute） |
| ------------------------------------- | --------------------- |
| `gpt-4o`                              | `claude-sonnet-4.7`   |
| `*` (ワイルドカード)                  | `claude-haiku-4.7`    |

ワイルドカード`*`、認識されないモデルを指定されたターゲットにマップします。 `agent_bridge_mappings`テーブルに永続化されます。

The proxy applies mappings only to the paths listed in `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), compared as whole paths. Antigravity is the exception: any path that contains `:generateContent` or `:streamGenerateContent` matches. Any other request goes to the agent's own provider unchanged. Agents marked **Capture only** in §4 have no such path: their requests appear in the Traffic Inspector, but a mapping has no effect on them.

Antigravityの場合、ここに保存されたマッピングは、 CLIコード ページまたはモデル同期が同じモデルに対して保存したマッピングよりも優先され、ここに保存された`*`それらのマッピングよりも優先されます。 CLIコード ページに設定された推論作業は、 Antigravityカードのマッピングが再度保存されるまで引き続き適用されます。

> **Tip — discover the agent's real model IDs.** An IDE may send model names that differ from its UI labels and that change between major versions. For example **Antigravity 2** sends `gemini-3.1-pro-low`, `gemini-pro-agent`, and `gemini-3.1-flash-lite` over the wire — not the `gemini-2.5-pro` shown in older docs. Send one chat with no matching mapping in place: the MITM logs the exact incoming `model:` and passes the request through. Map that literal value, then the next request is intercepted and routed to your target.

### 3.5 リスク通知

AgentBridge IDE上流プロバイダーとの認証に使用する資格情報 (OAuthトークン、 APIキー) をインターセプトします。これらは**ロギング前にマスクされる**(§2.7 を参照) ただし、 OmniRouteのMITM層には表示されます。各エージェントの最初のアクティブ化では、無視可能なリスク通知モーダルが表示されます。

### 3.6 メンテナンスと診断

ダッシュボードには、**メンテナンスと診断**以前はUIを持たなかった動作可能なMITMルートを表面化するカード (`AgentBridgeMaintenanceCard`、 `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`内)。サブタイトル: _「キャプチャ パイプラインをセルフテストし、残ったシステム状態を元に戻し、セットアップをマシン間で移動します。」_ カード クライアント ヘルパーは`src/lib/inspector/agentBridgeMaintenanceApi.ts`に存在します。

| ボタン                   | ルート                                 | 何をするのか                                                                                                                                                                                                      |
| ------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **診断する**             | `GET /api/tools/agent-bridge/diagnose` | キャプチャ パイプラインの自己テストを実行し、チェックごとのレポート (✓/✗ +修復ヒント) を表示します。                                                                                                              |
| **修理**                 | `POST /api/tools/agent-bridge/repair`  | クラッシュまたはSIGKILLによって残された孤立したMITMシステム状態 (DNSスプーフィング エントリ、ルートCA、システム プロキシ) を元に戻します。冪等—、状態がクリーンな場合に「修復するものはありません」と報告します。 |
| **CAを削除する**         | `DELETE /api/tools/agent-bridge/cert`  | MITMルートCAを信頼せず、 OSトラスト ストアから削除します (明示的、冪等)。 CAが現在信頼されている場合にのみ表示されます。インライン「Remove CA?」が必要です。確認。                                                |
| **設定のエクスポート**   | `GET /api/tools/agent-bridge/config`   | ポータブル構成JSONをダウンロードします (§3.7 を参照)。                                                                                                                                                            |
| **構成をインポートする** | `POST /api/tools/agent-bridge/config`  | 以前にエクスポートした構成JSONをアップロードします (§3.7 を参照)。                                                                                                                                                |

各エージェントカードには独自のカードもあります**デフォルトに戻す**ボタン (`POST /api/tools/agent-bridge/agents/{id}/reset`) —ワンクリックでエージェントごとに元に戻すことができ、そのエージェントのホストのみのスプーフィングを解除し、保存されたモデル マッピングをクリアし、その`dns_enabled`/`setup_completed`状態をリセットします。これにより、完全に再起動すると、 IDE再び実際のアップストリームと通信します。それはあります**ない**共有MITMサーバーまたはルートCAにアクセスします (他のエージェントはまだそれらに依存している可能性があります) —これらは、サーバー カードおよび**CA削除する**上記のアクション。 Windowsでは、 Windows DNSクライアントがホスト ファイル エントリをキャッシュし、それ以外の場合は削除されたばかりのスプーフィングをドロップしないため、ベスト エフォートで`ipconfig /flushdns`が実行されます。

**診断チェック**( `src/mitm/inspector/diagnostics.ts`の`summarizeDiagnostics()` )。ルートはそれぞれに対して効果的なプローブを実行し、ブール値を純粋なサマライザーに供給します。単一の`healthy`判定と失敗ごとのヒントが返されます。

| 名前を確認する     | 検証する内容                                                  | 失敗のヒント                                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | MITMサーバープロセスがアクティブです                          | "The MITM server is not running. Start it from the AgentBridge tab."                                                                                                         |
| `server-reachable` | MITMサーバーはそのポート (TCPプローブ) で接続を受け入れます。 | 「 MITMサーバーは、そのポートでの接続を受け入れていません。ポートが空いていること、およびポートをバインドする権限があることを確認してください。」                            |
| `cert-exists`      | MITM証明書がディスク上に生成されました                        | "No MITM certificate has been generated yet. Generate one from the AgentBridge tab."                                                                                         |
| `cert-trusted`     | MITMルートCAはOSトラストストア内にあります                    | "The MITM root CA is not trusted by the OS store, so TLS interception will fail. Trust the certificate from the AgentBridge tab."                                            |
| `dns-configured`   | `/etc/hosts`でターゲットのホスト名が偽装されている            | 「 /etc/hostsではターゲットのホスト名がスプーフィングされないため、トラフィックがプロキシに到達することはありません。キャプチャするエージェントに対してDNSを有効にします。」 |

**孤児国家のバナー:**ページがクラッシュによって残された状態 (DNS spoof / CA / システム プロキシ) を検出すると、カードにオレンジ色のバナー— _「前のセッションによってシステム状態が残されました (DNS spoof、 CA、またはシステム プロキシ)。修復を実行してクリーンアップしてください。」_ —が表示され、**修理**ボタン。 `Repair`、 ProxyBridgeの`--cleanup`フラグのアプリケーション層の類似物です ( `src/mitm/manager.ts`の`repairMitm()`に委任されます)。

> MITMルートCA、繰り返しの sudo プロンプト ( mitmproxy/Charlesと同じ動作) を避けるためにstop/start全体にインストールされたままであるため、これを削除することは明示的です。** CA削除する**停止時に自動的に起こるものではなく、アクションです。

### 3.7 ポータブル構成import/export

AgentBridgeシリアル化できます**オペレータによる調整が可能**状態をバージョン管理されたJSON blob に保存することで、セットアップをマシン間で複製できるようになります。シリアライザーは`src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`) で、 `AgentBridgeConfigSchema`によって検証されます。

エクスポートには、正確に 3 つの部分が含まれています (組み込みのデフォルトは意図的に**NOT**エクスポートされるため、インポートによって重複したり競合したりすることはありません):

| 分野             | ソース                                                        | 注意事項                                                                    |
| ---------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `bypassPatterns` | ユーザー定義のバイパス パターン (`agent_bridge_bypass`)       | デフォルトのbank/gov/oktaパターンは除外されます                             |
| `customHosts`    | Traffic Inspector カスタム ホスト (`inspector_custom_hosts`)  | 各： `{ host, kind: "llm"\|"app"\|"custom", label? }`                       |
| `agentMappings`  | エージェントごとのモデル マッピング (`agent_bridge_mappings`) | マッピングを持つすべてのエージェントの`{ [agentId]: [{ source, target }] }` |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**インポート動作**(`POST /api/tools/agent-bridge/config`): バイパス パターンとエージェントごとのマッピング**卸売りを交換する**;カスタムホストが追加されました**べき等に**(`INSERT OR IGNORE`)。 1 つのエージェントに対して同じモデルを複数回マップするファイルは`400`で拒否され、何も保存されません。応答では、それぞれの適用数が報告されます。

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

とは何ですか**NOT**構成内: サーバーの実行状態、証明書パス、エージェントごとのDNS状態、アップストリームCAパス、およびTPROXY設定—これらはhost/runtime状態であり、移植可能な設定ではありません。

---

## §4 エージェントごとのリファレンス

| #   | エージェント            | 状態               | ホストが傍受されました                                             | モデルマッピングの適用先                                                          | 認証タイプ     |
| --- | ----------------------- | ------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**         | ✅サポートあり     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                      | Firebase OAuth |
| 2   | **Kiro (AWS)**          | 限定(1)            | `api.anthropic.com`                                                | `/v1/messages`                                                                    | AWS SigV4      |
| 3   | **GitHub Copilot**      | ✅サポートあり     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                                 | GitHub OAuth   |
| 4   | **OpenAI Codex**        | ✅サポートあり (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`             | OpenAIキー     |
| 5   | **Cursor IDE**          | キャプチャのみ (3) | `api2.cursor.sh`                                                   | —                                                                                 | Cursor OAuth   |
| 6   | **Zedインダストリーズ** | キャプチャのみ (4) | `api.zed.dev`                                                      | —                                                                                 | Zed OAuth      |
| 7   | **Claude Code**         | ✅サポートあり (1) | `api.anthropic.com` (オプトイン)                                   | `/v1/messages`                                                                    | Anthropicキー  |
| 8   | **オープンコード**      | ✅サポートあり     | `opencode.ai`                                                      | `/zen/go/v1`および`/zen/v1`の下の`/chat/completions`、 `/responses`、 `/messages` | APIキー        |
| 9   | **トレイ**              | 🔍調査中           | TBD — §8 を参照                                                    | —                                                                                 | TBD            |
| 10  | **GHE Copilot**         | ✅サポートあり (5) | GHE Copilot接続のホスト                                            | GitHub Copilotと同じパス                                                          | GitHub OAuth   |

マッピング列は、エージェント独自のアプリケーションではなく、偽のサーバーを使用してプロキシ経由で各パスを送信することによってチェックされました。

1. KiroとClaude Code `api.anthropic.com`を共有します。 `User-Agent` `claude-cli/`または`claude-code/`で始まるリクエストはClaude Codeに属します。そのホストへのその他のリクエストはすべてKiroに属します。 Claude Codeカードにはターゲットとのマッピングがありませんが、 Claude Code Kiroカードのマッピングを使用するため、 Claude Codeでカードを停止するには両方のカードをクリアする必要があります。 Kiro自身の[ファイアウォールのドキュメントに](https://kiro.dev/docs/privacy-and-security/firewalls/)は`api.anthropic.com`が記載されていません。 `runtime.<region>.kiro.dev`と`q.<region>.amazonaws.com`がリストされていますが、 AgentBridgeこれらをインターセプトしません。
2. HTTPリクエストのみ。 Codex最初にWebSocketを試みます。プロキシは`426`でそれを拒否し、 CodexセッションにHTTP使用します ( Codex 0.180.0 のソースを参照)。 16 MiBを超えて拡張される zstd ボディはマッピングされません。
3. Cursor IDE Connect/gRPC protobuf を介して`api2.cursor.sh`と通信しますが、プロキシはこれを読み取りません。
4. OmniRoute独自のZedプロバイダーは`cloud.zed.dev`を呼び出しますが、 AgentBridgeこれをインターセプトしません。
5. **DNSを開始する**エージェントには固定ホストがないため、これらのホストは`/etc/hosts`に追加されません。自分でエントリを追加します。

### セットアップ ウィザードの手順 (エージェントごと)

各エージェント カードには 3 ステップのセットアップ ウィザードがあります。

1. **前提条件を確認する**—サーバーは実行されていますか?証明書は信頼されますか? IDEはインストールされていますか (自動検出)?
2. **DNSを有効にする**— `/etc/hosts`エントリを追加します (sudo が必要)。どの行が追加されるかを正確に示します。
3. **地図モデル**—オプションのモデル マッピング テーブル。ワイルドカードを使用できます。

### エージェントの検出

エージェント 1 ～ 8 の場合、 AgentBridge IDEインストールの自動検出を試みます。

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

検出には、OS 固有のパスとバイナリ チェックが使用されます (たとえば、 Copilotの場合は`code --list-extensions | grep github.copilot`、 Antigravityの場合は`~/.config/antigravity/` )。

---

## §5 セキュリティ

### 厳格なルールが適用される

| ルール                            | 応用                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | すべてのハンドラー エラーは、応答またはバッファーに入る前にサニタイズされます。            |
| **#13**シェル環境渡し             | `/etc/hosts`編集では`env`オプションを使用します—パスの文字列補間は行いません               |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/`、認証前に強制されるLOCAL_ONLY + SPAWN_CAPABLE —ループバックです |

### 機密性の高いホストのバイパス リスト

バイパス リストにより、金融機関、 OAuth/SSOプロバイダー、その他の機密ホストが確実に保護されます。**決して復号化されていない**。彼らのTLSトラフィックは、透過的なTCPトンネルとして通過します— OmniRoute平文を見ることはありません。

デフォルトのバイパス パターンは次のとおりです。

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`、 `*.icloud.com` (Apple システム サービス)

ユーザーが追加したバイパス パターンは`agent_bridge_bypass`テーブルに保存され、すべてより優先されます。

### 秘密のマスキング

`src/mitm/maskSecrets.ts`の`maskSecrets()`が適用されます。

- `TrafficBuffer.push()`の前のすべてのリクエスト本文
- ロギングまたはブロードキャスト前のすべてのヘッダー

パターン: `sk-`/`ak-`/`pk-`プレフィックス トークン、 `Bearer`トークン、および汎用トークン≥ 40 文字。

### アップストリームCA証明書

`AGENTBRIDGE_UPSTREAM_CA_CERT`が設定されている場合、ファイルは起動時に読み込まれます。パスは存在するがファイルを読み取ることができない場合、 AgentBridge明確なエラーをログに記録し、起動を拒否します (企業環境でのサイレントTLS障害を防止します)。

### 既知の制限事項

- **ポート 443 には特権が必要です**: Linuxでは、 AgentBridge Node バイナリ上で`setcap 'cap_net_bind_service=+ep'`必要とするか、 `authbind`経由で実行する必要があります。セットアップ ウィザードには、OS 固有の手順が表示されます。
- **IDE再起動が必要です**: DNSリダイレクト後、新しいホスト解決を有効にするには、 IDE再起動する必要があります。
- **ハードコードされたOAuthトークン**: 一部のエージェント (Kiro、 Antigravity) は、 OAuthリフレッシュ トークンをローカルに保存します。これらは、 AgentBridge —に対して透過的であり、各リクエスト内のベアラー トークンが認識され、ロギング前にマスクされます。
- **Electronフロントエンドには`NODE_EXTRA_CA_CERTS`が必要です**: バンドルされたNode/Electronランタイムでフロントエンドが実行されるIDEsは、 OS/NSSトラスト ストアを無視するため、 `NODE_EXTRA_CA_CERTS`を設定したシェルから起動する必要があります (§3.2 を参照)。欠落している場合の症状: IDEバックエンドは認証します (MITM `200`を示します) が、 UIはログアウトされたままになります。
- **Antigravity 2.25.0 on macOS: the language server does not accept the bridge CA**: in a report on Antigravity 2.25.0 (#18016), the Go `language_server` fails with `x509: certificate signed by unknown authority` while `security verify-cert` and `curl` accept the bridge certificate on the same machine. The binary carries an embedded Google root list and has no flag for custom roots. Its strings name a `ca_cert_path` field, but nothing was found that sets it. No supported way to make that build accept the bridge CA is known, so AgentBridge cannot intercept it. Other Antigravity versions and other platforms were not checked.
- **マッピングは、 OmniRouteエージェント自身のホストに到達するプロバイダーをターゲットにすることはできません**: たとえば、 DNSがリダイレクトされるマシン上でOmniRouteが実行される場合、 Codex `codex/`モデル (`chatgpt.com`) にマップされます。その後、 OmniRoute自身のリクエストがプロキシに返されます。証明書では失敗します。 OmniRouteブリッジCAを指す`NODE_EXTRA_CA_CERTS`で開始された場合、 OmniRouteが要求するモデルもマップされている場合、リクエストは通過するか、際限なく繰り返されます。別のホストのプロバイダーにマップします。
- **同じIDEの複数のインストールは独立しています**: システム インストール (例: `/usr/share/antigravity/antigravity`) とユーザーローカルの「フル」インストール (例: `~/AntigravityIDE_Full/antigravity-ide`) は、独自のランタイムを持つ別個のプロセスです—はそれぞれ、 CA挿入して再起動する必要があります。再起動する前に、バイナリ パスでどれが実行されているかを特定します。
- **ID はルーティングされたモデルではなく、エージェントのシステム プロンプトによって設定されます**: エージェントのモデルを別のプロバイダーに再マップする場合、 IDEがシステム プロンプトにそれを挿入するため、応答は依然としてエージェントのネイティブ ID を主張します (たとえば、 Antigravity 「I am powered by Gemini」と応答します)。モデルにそれが誰であるかを尋ねるのではなく、 `call_logs` / `proxy_logs` (`provider`、 `model`、 `target_format`) で実際のバックエンドを確認します。

---

## §6 トラブルシューティング

### ポート 443 の競合

別のプロセスがすでにポート 443 でリッスンしている場合 (Web サーバー、 VPNなど):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Or move the other service to a different port. AgentBridge itself cannot move: the DNS redirect sends the agent's hosts to `127.0.0.1` but keeps the destination port, so the proxy has to listen on 443. OmniRoute always starts it there, and `MITM_LOCAL_PORT` does not change that.

### 証明書が信頼されていません

AgentBridgeの開始後にIDE TLSエラーが表示された場合:

1. 証明書がインストールされていることを確認します: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) または`certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. 一部のアプリは独自の信頼ストアを維持します (Firefox、 Linux上の Chrome)。 「Trust Cert」を再度実行し、 NSS/Firefox-specific証明書ストアを確認します。
3. —信頼した後でIDE再起動します。 進行中のTLSセッションは古い信頼状態を使用します。

### IDEログアウトしました / 信頼されたCAにもかかわらず「接続エラー」

症状: DNSをリダイレクトし、 CAを信頼した後、Electron ベースのIDE (例Antigravity) が開きます。**ログアウトしました**または、 authentication/connectionエラーが表示されますが、 MITMログには、 `200`を返すブートストラップ呼び出し (`loadCodeAssist`、 `fetchAvailableModels`、…) が表示されます。

原因: IDEの**バンドルされたNode/ElectronランタイムはOSトラスト ストアを無視します**。ネイティブ バックエンド (Go 言語サーバー) はOS CAを信頼して認証しますが、 Electronフロントエンドは—行わないため、 UIはオフラインであると認識します。

言語サーバーのログ ( macOS上の`~/Library/Logs/Antigravity/language_server.log` ) に`x509: certificate signed by unknown authority`が表示される場合、バックエンド自体がCA拒否するため、以下の修正は適用されません。 §5 の既知の制限を参照してください。

修正 (両方の手順): `NODE_EXTRA_CA_CERTS=<ca.crt>`をエクスポート**そのシェルからIDE再起動します**、デスクトップアイコンからではありません。最初のIDE完全に終了する— Electronのシングルトン ロックは、2 回目の起動では既存のプロセスにフォーカスするだけで、新しい環境は無視されることを意味します。 §3.2 を参照してください。これは、スタンドアロン エージェントがMITMを介して動作するが、 IDEバリアントが同じ設定で失敗するオープン アップストリーム レポートを反映しています。

### DNSは伝播されない

`/etc/hosts`が更新されたことを確認します。

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

DNSキャッシュをフラッシュします。

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDEが検出されませんでした

自動検出では共通のインストール パスが使用されます。検出に失敗したが、 IDEがインストールされている場合:

- IDEバイナリが標準以外の場所にあるかどうかを確認する
- セットアップ ウィザードはまだ機能します—検出の失敗は、バッジにインストール パスが表示されないことを意味します。

### ハンドラーエラー (アップストリームフェッチの失敗)

AgentBridgeインターセプトしてもすべてのリクエストが失敗した場合:

1. 少なくとも 1 つのプロバイダーが`/dashboard/providers`に接続されていることを確認します
2. OmniRouteサーバーのログを確認します: `.env`の`APP_LOG_LEVEL=debug`
3. `OMNIROUTE_BASE_URL`正しいルーター エンドポイントを指していることを確認します (デフォルト: `http://127.0.0.1:20128`)

---

## §7 APIリファレンス

すべてのルートは`LOCAL_ONLY` (ループバックのみ、認証前に強制される) および`SPAWN_CAPABLE`です。 `src/server/authz/routeGuard.ts`を参照してください。

ベースパス: `/api/tools/agent-bridge/`

| 方法                | パス                                           | 説明                                                                                                                                      |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | グローバルサーバー状態+エージェントごとdetection/status                                                                                   |
| GET                 | `/api/tools/agent-bridge/agents`               | 登録されているエージェントのリスト (ID、名前、ホスト、実行可能性、状態)                                                                   |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | 1 つのエージェントの状態 (ターゲット設定+検出+保存状態)                                                                                   |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | エージェントの`setup_completed`を更新する                                                                                                 |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | エージェント (`installed`、 `version?`、 `path?`) の検出プローブを実行します。                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | エージェントの場合はEnable/disable DNS (`{enabled: boolean}`)                                                                             |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | エージェントのモデルマッピング                                                                                                            |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | モデルマッピングを置き換える                                                                                                              |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | デフォルトに戻す: このエージェントのDNSのスプーフィングを解除し、そのマッピングをクリアし、その状態をリセットします (§3.6 を参照)         |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restartサーバー (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                        |
| GET                 | `/api/tools/agent-bridge/cert`                 | 証明書ステータス (`exists`、 `trusted`、 `path`)                                                                                          |
| POST                | `/api/tools/agent-bridge/cert`                 | MITM root CA信頼 (インストール)                                                                                                           |
| DELETE              | `/api/tools/agent-bridge/cert`                 | MITM root CA —冪等を信頼しない (削除) (§3.6 を参照)                                                                                       |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | 証明書モデルを変更せずにアクティブな証明書を再生成します (レガシー リーフ、またはルート CA ローテーション— §3.1 を参照)                   |
| GET                 | `/api/tools/agent-bridge/cert/download`        | アクティブなPEM証明書をストリーミングしてダウンロードします (ルート CA モデルでは`ca.crt`、レガシー リーフ インストールでは`server.crt` ) |
| GET                 | `/api/tools/agent-bridge/bypass`               | バイパス パターンのリスト (`default` + `user`)                                                                                            |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | ユーザー定義のバイパス パターンを完全に置き換えます。サーバーは起動時にそれらを読み取ります                                               |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | 単一のユーザー定義のバイパス パターンを削除する                                                                                           |
| GET                 | `/api/tools/agent-bridge/diagnose`             | キャプチャ パイプラインのセルフテスト (§3.6 を参照)                                                                                       |
| POST                | `/api/tools/agent-bridge/repair`               | 孤立したMITMシステム状態を元に戻す (§3.6 を参照)                                                                                          |
| GET                 | `/api/tools/agent-bridge/config`               | ポータブル構成JSONをエクスポートします (§3.7 を参照)                                                                                      |
| POST                | `/api/tools/agent-bridge/config`               | ポータブル構成JSONをインポートします (§3.7 を参照)                                                                                        |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | 上流のCAパスを構成する                                                                                                                    |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | +が永続的なアップストリームCAパスを検証する                                                                                               |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | 上流のCAパス—が持続しない検証専用 (ドライラン)                                                                                            |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY透過復号化キャプチャ モード— `docs/security/MITM-TPROXY-DECRYPT.md`を参照 (git; `/docs`にコンパイルされていない)                    |

完全なOpenAPIスキーマ: `docs/openapi.yaml` →タグ`AgentBridge`。

---

## §8 ロードマップ

### Trae の調査

Trae は比較的新しい AI コーディングアシスタントです。ハンドラーを実装する前に、以下を行います。

1. VS Code / JetBrains のマーケットプレイス、またはスタンドアロンアプリとしてバイナリ／拡張機能を特定する
2. mitmproxy でトラフィックをキャプチャし、API ホストとエンドポイントの形式を確認する
3. 認証メカニズムを特定する
4. 利用規約と API の検出可能性に基づいて、実施可否を評価する

調査が完了するまで、ダッシュボードの Trae カードには「調査中」バッジと「実現可能性を報告」リンクが表示されます。`src/mitm/handlers/trae.ts` のハンドラースタブは、構造化された `Not yet implemented` エラーをスローします。

### バックログ対象エージェント（MITM 必須 — カスタムベース URL は未サポート）

以下のツールは現行バージョンでカスタムベース URL をサポートしていないため、MITM が唯一の傍受手段となります。実現可能性の評価は保留中です。

- **Windsurf**（Codeium/Cognition）
- **Amp**（Sourcegraph）
- **Amazon Q / Kiro CLI**（AWS Bedrock — Kiro IDE とは別）
- **Cowork**（Anthropic デスクトップ）

注: GitHub Copilot CLI ≥v1.0.19 は `COPILOT_PROVIDER_BASE_URL` をサポートしています。このツールでは MITM ではなく直接設定を使用してください。
