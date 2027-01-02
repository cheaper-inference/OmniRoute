# 🌐 OmniRoute Proxy Guide (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/PROXY_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/PROXY_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/PROXY_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/PROXY_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/PROXY_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/PROXY_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/PROXY_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/PROXY_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/PROXY_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/PROXY_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/PROXY_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/PROXY_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/PROXY_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/PROXY_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/PROXY_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/PROXY_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/PROXY_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/PROXY_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/PROXY_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/PROXY_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/PROXY_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/PROXY_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/PROXY_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/PROXY_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/PROXY_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/PROXY_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/PROXY_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/PROXY_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/PROXY_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/PROXY_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/PROXY_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/PROXY_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/PROXY_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/PROXY_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/PROXY_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/PROXY_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/PROXY_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/PROXY_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/PROXY_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/PROXY_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/PROXY_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/PROXY_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/PROXY_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/PROXY_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/PROXY_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/PROXY_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/PROXY_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/PROXY_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/PROXY_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/PROXY_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/PROXY_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/PROXY_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/PROXY_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/PROXY_GUIDE.md)

---

> **地理的なブロックを回避し、個人情報を保護しながら、あらゆるプロキシ経由で AI トラフィックをルーティング — 複雑な設定は一切不要です。**

OmniRoute には、上流の AI プロバイダーへのトラフィックを HTTP、HTTPS、または SOCKS5 プロキシ経由でルーティングできる、フル機能のプロキシ管理システムが含まれています。ブロック対象地域にいる場合、IP ローテーションが必要な場合、ステルスフィンガープリンティングを使用したい場合など、このガイドでは必要な情報をすべて説明します。

---

## 目次

- [プロキシを使用する理由](#why-use-proxies)
- [アーキテクチャの概要](#architecture-overview)
- [4レベルのプロキシシステム](#4-level-proxy-system)
- [プロキシ レジストリ (CRUD)](#proxy-registry-crud)
- [1プロキシ無料マーケットプレイス](#1proxy-free-proxy-marketplace)
- [プロキシのローテーション](#rotation-strategies)
- [検出防止とステルス](#anti-detection--stealth)
- [アップストリームプロキシモード](#upstream-proxy-modes)
- [ダッシュボードUI](#dashboard-ui)
- [APIリファレンス](#api-reference)
- [環境変数](#environment-variables)
- [トラブルシューティング](#troubleshooting)

---

## プロキシを使用する理由

多くの AI プロバイダーは、地域に基づいてアクセスを制限しています。**ロシア、中国、イラン、キューバ、トルコ**などの国にいる開発者は、次のようなエラーに遭遇します。

```
unsupported_country_region_territory
```

ブロック対象地域外であっても、プロキシは次の用途に役立ちます。

| ユースケース          | 説明                                                                |
| --------------------- | ------------------------------------------------------------------- |
| **地域制限の回避**    | ブロック対象国から OpenAI、Anthropic、Codex、Copilot にアクセスする |
| **IP ローテーション** | レート制限を回避するため、複数の IP にリクエストを分散する          |
| **プライバシー**      | 上流プロバイダーから実際の IP を隠す                                |
| **コンプライアンス**  | 特定の管轄区域を経由してトラフィックをルーティングする              |
| **テスト**            | 異なる地域からのリクエストをシミュレートする                        |

---

## アーキテクチャの概要

```
┌───────────────────────────────────────────────────────────────┐
│                       OmniRoute サーバー                       │
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │ プロキシ     │    │ プロキシ      │    │ プロキシ           │  │
│  │ レジストリ   │───▶│ ディスパッチャー│───▶│ Fetch（undici）   │  │
│  │（SQLite）    │    │（キャッシュ済み）│    │                  │  │
│  └─────────────┘    └──────────────┘    └────────┬─────────┘  │
│         ▲                                        │            │
│         │                                        ▼            │
│  ┌──────┴──────┐                        ┌──────────────────┐  │
│  │ 1proxy 同期  │                        │ 上流             │  │
│  │（無料プール） │                        │ プロバイダー API   │  │
│  └─────────────┘                        └──────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### 主要コンポーネント

| コンポーネント               | ファイル                                     | 役割                                                                        |
| ---------------------------- | -------------------------------------------- | --------------------------------------------------------------------------- |
| **プロキシレジストリ**       | `src/lib/db/proxies.ts`                      | プロキシエントリとスコープ割り当ての CRUD                                   |
| **プロキシディスパッチャー** | `open-sse/utils/proxyDispatcher.ts`          | キャッシュ機能を備えた `undici` ProxyAgent/SOCKS ディスパッチャーを作成する |
| **プロキシ Fetch**           | `open-sse/utils/proxyFetch.ts`               | プロキシディスパッチャーを注入して `fetch()` をラップする                   |
| **設定ルート**               | `src/app/api/settings/proxy/route.ts`        | 従来のプロキシ設定 API（GET/PUT/DELETE）                                    |
| **管理ルート**               | `src/app/api/v1/management/proxies/route.ts` | レジストリ CRUD API（GET/POST/PATCH/DELETE）                                |
| **1proxy DB**                | `src/lib/db/oneproxy.ts`                     | 無料プロキシマーケットプレイスの永続化                                      |

---

## 新しいアカウントのデフォルトのプロキシ状態

で**設定→プロキシ→グローバル構成**、 使用**新しい接続に対してデフォルトでプロキシを有効にする**新しく追加されたプロバイダー アカウントの初期プロキシ状態を選択します。

新しい設定は、新しく追加されたプロバイダー アカウントの初期プロキシ状態を制御します。既存のアカウントが変更されたり、グローバル プロキシ スイッチが置き換えられることはありません。その初期値は以前の動作を保持します。デフォルトでプロキシが無効になっている状態で今後アカウントを作成するには、これを一度オフにします。

設定は、既存の設定APIを通じて`defaultNewConnectionProxyEnabled`として保存されます。保存しない場合、デフォルトは`true`になります。 `false`の保存は、再起動しなくても、後続の新しいアカウントに有効になります。 `POST /api/providers`オプションの厳密なブール値`proxyEnabled`を受け入れます。明示的な`true`または`false` 、作成時のデフォルトよりも優先されます。重複アカウントまたはOAuth再接続を省略すると、そのアカウントの保存された状態が保持されます。個々のアカウントは後からでも有効または無効にすることができます。

選択的プロバイダー転送では、新しいアカウントに対して宛先インストールのデフォルトが使用され、既存のアカウントを置き換えるときに宛先ポリシーが保持されます。プロキシ トグルは移植可能な転送フィールドではありません。完全バックアップ復元と履歴JSON/SQL移行では、保存されたアカウント値や従来のスキーマのデフォルトなどの既存の復元セマンティクスが保持されます。設定を完全に復元すると、この設定も復元できます。

この設定は、プロキシを割り当てたり、プロキシが正常であるか使用中であることを確立したりするものではありません。実際のルーティングは、依然としてグローバル プロキシ スイッチと適用可能なプロキシ構成に依存します。永続化アカウントのない合成プロバイダー、アカウント作成前のOAuthトラフィック、 environment/systemプロキシ、および外部バックエンドのネットワーキングは、その範囲外です。

## 4レベルのプロキシシステム

OmniRouteは、優先順位に従って解決される**4つの独立したスコープ**でのプロキシ設定をサポートしています。

```
優先順位による解決順序（最高 → 最低）:

  1. 🔵 アカウント/接続プロキシ  →  APIキー/OAuth接続ごと
  2. 🟡 プロバイダープロキシ     →  プロバイダーごと（例: すべてのOpenAIトラフィック）
  3. 🟠 コンボプロキシ           →  コンボ/ルーティング設定ごと
  4. 🟢 グローバルプロキシ       →  すべてのトラフィック、すべてのプロバイダー
```

### 解決の仕組み

OmniRouteがアップストリームプロバイダーにリクエストを送信すると、`resolveProxyForConnectionFromRegistry()`が呼び出され、各レベルが順番に確認されます。

1. **アカウントレベル** — この特定の接続IDにプロキシが割り当てられているか？
2. **プロバイダーレベル** — このプロバイダー（例: `openai`）にプロキシが割り当てられているか？
3. **グローバルレベル** — グローバルプロキシが設定されているか？
4. **プロキシなし** — プロバイダーに直接接続します。

最初に一致した設定が使用されます。つまり、グローバルプロキシをフォールバックとして設定し、特定のプロバイダーや接続に対して上書きできます。

### プロキシ経由となる対象

| トラフィックの種類 | プロキシ経由？ | 備考                                         |
| ------------------ | -------------- | -------------------------------------------- |
| チャット補完       | ✅             | すべての`/v1/chat/completions`リクエスト     |
| 埋め込み           | ✅             | `/v1/embeddings`                             |
| 画像生成           | ✅             | `/v1/images/generations`                     |
| 音声（TTS/STT）    | ✅             | `/v1/audio/*`                                |
| OAuthトークン交換  | ✅             | `unsupported_country_region_territory`を解決 |
| 接続テスト         | ✅             | 「接続をテスト」ボタンでプロキシを使用       |
| トークン更新       | ✅             | バックグラウンドでのOAuth更新                |
| モデル同期         | ✅             | モデルの一覧取得と検出                       |

---

## プロキシ レジストリ (CRUD)

プロキシ レジストリは、すべてのプロキシを保存するSQLiteテーブル (`proxy_registry`) です。各プロキシには次のものがあります。

| 分野       | タイプ | 説明                                    |
| ---------- | ------ | --------------------------------------- |
| `id`       | UUID   | 一意の識別子                            |
| `name`     | 弦     | 人間が読めるラベル                      |
| `type`     | 弦     | プロトコル: `http`、 `https`、 `socks5` |
| `host`     | 弦     | プロキシのホスト名またはIP              |
| `port`     | 整数   | ポート番号                              |
| `username` | 弦     | 認証ユーザー名 (保存時に暗号化される)   |
| `password` | 弦     | 認証パスワード (保存時は暗号化されます) |
| `region`   | 弦     | 地理的地域ラベル                        |
| `notes`    | 弦     | 自由記述メモ                            |
| `status`   | 弦     | `active`または`inactive`                |
| `source`   | 弦     | `manual`または`oneproxy`                |

### プロキシの作成

**ダッシュボード経由:**

1. に行く**設定→プロキシ**
2. クリック**プロキシの追加**
3. タイプ、ホスト、ポート、およびオプションの認証資格情報を入力します。
4. 保存

**API経由:**

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "name": "US Proxy",
    "type": "http",
    "host": "proxy.example.com",
    "port": 8080,
    "username": "user",
    "password": "pass",
    "region": "US"
  }'
```

### プロキシの更新

```bash
curl -X PATCH http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "proxy-uuid-here",
    "host": "new-proxy.example.com",
    "port": 9090
  }'
```

HTTP、 HTTPSおよびSOCKS5の場合は、保存された資格情報を保持するために`username`および`password`を省略します。明示的に空の文字列を指定すると、そのフィールドがクリアされます。

### リレーの編集

Cloudflare、 Vercelおよび Deno の場合は、同じリレーの信頼できるエンドポイントにのみホストを変更します。 OmniRoute 、そのリレーの資格情報を構成されたホストに送信します。通常の編集では、暗号化された表現も含めて保存されます。ダッシュボードはオペレーターのメモを個別に編集します。空のメモまたは null メモは、そのテキストのみを消去します。 1,000 文字の制限には、プライベート メタデータが含まれます。バックエンドを切り替えるには、別のエントリを作成します。

### プロキシの削除

```bash
# Fails if proxy is assigned to any scope
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid"

# Force delete (removes assignments too)
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid&force=1"
```

### プロキシのリスト表示

```bash
curl "http://localhost:20128/api/v1/management/proxies?limit=50&offset=0"
```

### スコープへのプロキシの割り当て

```bash
# Assign to global scope
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "global", "proxy": {"type":"http","host":"proxy.example.com","port":8080}}'

# Assign to a specific provider
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "provider", "id": "openai", "proxy": {"type":"socks5","host":"socks.example.com","port":1080}}'

# Assign to a specific connection/key
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "key", "id": "connection-uuid", "proxy": {"type":"http","host":"key-proxy.com","port":3128}}'
```

### 有効なプロキシの解決

特定の接続にどのプロキシが使用されるかを確認します。

```bash
curl "http://localhost:20128/api/settings/proxy?resolve=connection-uuid"
```

解決されたプロキシとそのレベル (`account`、 `provider`、または`global`) およびソースを返します。

### 一括割り当て

1 つのプロキシを複数のプロバイダーまたは接続に一度に割り当てます。

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies/bulk-assign \
  -H "Content-Type: application/json" \
  -d '{
    "scope": "provider",
    "scopeIds": ["openai", "anthropic", "codex"],
    "proxyId": "proxy-uuid"
  }'
```

### Import/Export

プロキシは**Backup/Restore**システム。 OmniRoute構成をエクスポートする場合:

1. に行く**ダッシュボード→設定→バックアップ**
2. クリック**輸出**—プロキシ レジストリと割り当てが含まれます
3. 復元するには、クリックします**輸入**そしてバックアップファイルをアップロードします

プロキシレジストリもサポートしています**ホストの+ポートによる upsert** —すでに存在するプロキシ (同じホストとポート) をインポートすると、複製は作成されずに更新されます。

### レガシーの移行

古いバージョン (プレレジストリ) でプロキシを構成した場合、 OmniRouteそれらを自動的に移行します。

```
Legacy key_value store → proxy_registry + proxy_assignments
```

これは、アップグレード後の最初の起動時に 1 回発生します。 `migrateLegacyProxyConfigToRegistry({ force: true })`を使用して再実行します。

---

## 1proxy 無料プロキシマーケットプレイス

> 🆕 **[@oyi77](https://github.com/oyi77) による提供** — PR [#1847](https://github.com/cheaper-inference/OmniRoute/pull/1847)（Issue [#1788](https://github.com/cheaper-inference/OmniRoute/issues/1788)）

OmniRoute は **[1proxy](https://1proxy-api.aitradepulse.com)** コミュニティプラットフォームと統合し、世界中から提供される **数百件の無料かつ検証済みのプロキシ** にアクセスできるようにします。独自のプロキシインフラストラクチャを持たないユーザーに最適です。

### 仕組み

```
┌─────────────┐     同期      ┌─────────────────┐    ローテーション     ┌──────────┐
│  1proxy API │ ────────────▶ │  proxy_registry  │ ────────────▶ │ プロバイダー │
│  (外部)      │   最大500件   │  source=oneproxy │    品質順で    │   API    │
└─────────────┘    のプロキシ   └─────────────────┘               └──────────┘
```

1. **同期** — OmniRoute が 1proxy API から検証済みプロキシを取得
2. **保存** — プロキシは同じ `proxy_registry` テーブルに `source = 'oneproxy'` として保存
3. **フィルタリング** — プロトコル、国、品質スコアでフィルタリング
4. **ローテーション** — 品質、ランダム、または順次戦略を使用して最適なプロキシを選択
5. **自動低下** — 失敗したプロキシの品質スコアを減少させ、しきい値を下回ると非アクティブとしてマーク

### プロキシの同期

**ダッシュボード経由:**

1. **Settings → 1proxy** タブに移動
2. **"Sync Now"** をクリック
3. 統計情報を確認：プロキシ総数、アクティブ数、平均品質、国別内訳

**API 経由:**

```bash
# 同期を開始
curl -X POST http://localhost:20128/api/settings/oneproxy \
  -H "Content-Type: application/json" \
  -d '{}'

# レスポンス:
# { "success": true, "added": 127, "updated": 45, "failed": 2, "total": 172 }
```

### プロキシのフィルタリング

```bash
# プロトコルでフィルタリング
curl "http://localhost:20128/api/settings/oneproxy?protocol=socks5"

# 国でフィルタリング
curl "http://localhost:20128/api/settings/oneproxy?countryCode=US"

# 最小品質スコアでフィルタリング
curl "http://localhost:20128/api/settings/oneproxy?minQuality=80"

# フィルターを組み合わせる
curl "http://localhost:20128/api/settings/oneproxy?protocol=http&countryCode=DE&minQuality=70"
```

### プロキシの品質スコア

各 1proxy プロキシにはメタデータが付属します。

| フィールド      | 説明                                               |
| --------------- | -------------------------------------------------- |
| `qualityScore`  | 1proxy の検証による 0～100 の評価                  |
| `latencyMs`     | 測定されたネットワーク遅延                         |
| `anonymity`     | `transparent`、`anonymous`、または `elite`         |
| `googleAccess`  | プロキシが Google サービスにアクセスできるかどうか |
| `countryCode`   | 2文字の ISO 国コード                               |
| `lastValidated` | 最終検証時のタイムスタンプ                         |

品質スコアは動的に調整されます。

- **リクエストの失敗** によりスコアが 10 ポイント減少
- **スコアが 10 以下に低下** → プロキシを `inactive` としてマーク
- 非アクティブなプロキシはローテーションから除外

### ローテーション戦略

```bash
# 品質順でローテーション（最良のプロキシを最初に使用）— デフォルト
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -H "Content-Type: application/json" \
  -d '{"strategy": "quality"}'

# ランダムローテーション
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "random"}'

# 順次（最後に検証された時刻が最も古いものから）
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "sequential"}'
```

### サーキットブレーカー

1proxy の同期には組み込みのサーキットブレーカーがあります。

- **5回連続で同期に失敗**すると、それ以降の同期試行がブロックされます
- `resetOneproxyCircuitBreaker()` を実行するか、サーバーを再起動してリセット
- 同期ステータスは `GET /api/settings/oneproxy?action=status` で確認できます

### 1proxy プロキシの消去

```bash
# 1proxy プロキシを1件削除
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?id=proxy-uuid"

# すべての 1proxy プロキシを消去（手動プロキシには影響しません）
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?clearAll=1"
```

---

## 検知回避とステルス

OmniRouteは単にプロキシ経由でトラフィックをルーティングするだけでなく、トラフィックを正規のものに見せます。

### TLSフィンガープリントの偽装

`wreq-js` を使用してブラウザーのようなTLSフィンガープリントを生成し、ブラウザー以外のTLSハンドシェイクを検出するボット検知システムを回避します。

### CLIフィンガープリントの一致

**CLI Fingerprint Toggle**（`Settings → Security`）は、HTTPヘッダーとJSON本文のフィールドを並べ替え、ネイティブCLIバイナリ（Claude Code、Codexなど）の正確なシグネチャに一致させます。これはプロキシに加えて機能します。

```
自分のIP（ブロック済み） → プロキシIP（US） → プロバイダーAPI
                           + TLSスプーフィング
                           + CLIフィンガープリント
```

**IPマスキング**と**リクエストの真正性**を同時に実現できます。

### プロキシIPの保持

ダッシュボードの色分けされたバッジで、現在有効なプロキシレベルを確認できます。

| バッジ | レベル       | 意味                                                   |
| ------ | ------------ | ------------------------------------------------------ |
| 🟢     | グローバル   | すべてのトラフィックがこのプロキシを経由する           |
| 🟡     | プロバイダー | このプロバイダーのトラフィックのみがプロキシ経由になる |
| 🔵     | 接続         | この特定のキーまたはアカウントがこのプロキシを使用する |

バッジには、確認用に解決済みのプロキシIPも表示されます。

---

## アップストリームプロキシモード

CLIProxyAPI パターンを使用するプロバイダー向けに、OmniRoute は 3 つのアップストリームプロキシモードをサポートしています。

| モード        | 説明                                                           |
| ------------- | -------------------------------------------------------------- |
| `native`      | OmniRoute がプロキシルーティングを直接処理します（デフォルト） |
| `cliproxyapi` | 外部の CLIProxyAPI インスタンスに処理を委任します              |
| `fallback`    | 最初に native を試し、失敗した場合は CLIProxyAPI を使用します  |

プロバイダーごとに設定します。

```bash
curl -X PUT "http://localhost:20128/api/upstream-proxy/openai" \
  -H "Content-Type: application/json" \
  -d '{"mode": "native", "enabled": true}'
```

---

## ダッシュボード UI

### 設定 → プロキシタブ

- **グローバルプロキシ**の設定（すべてのトラフィックに対して一度だけ設定）
- **プロバイダーごとのプロキシ**によるオーバーライド
- **接続ごとのプロキシ**の割り当て
- 設定済みプロキシ経由の**接続テスト**
- 有効なプロキシレベルを示す**色分けされたバッジ**

### 設定 → 1proxy タブ

- 無料プロキシを取得するための**今すぐ同期**ボタン
- **統計カード**：合計、アクティブ、平均品質、最終同期
- **フィルター**：プロトコル、国コード、最低品質
- ホスト、プロトコル、国、品質スコア、レイテンシー、匿名性、Google へのアクセス可否を表示する**プロキシテーブル**
- 成功／失敗の追跡と連続失敗回数を表示する**同期ステータス**パネル
- すべての 1proxy エントリーを削除する**すべてクリア**

---

## API リファレンス

### プロキシ設定 API

| メソッド | エンドポイント                                 | 説明                       |
| -------- | ---------------------------------------------- | -------------------------- |
| `GET`    | `/api/settings/proxy`                          | プロキシ設定全体を取得     |
| `GET`    | `/api/settings/proxy?level=global`             | グローバルプロキシを取得   |
| `GET`    | `/api/settings/proxy?level=provider&id=openai` | プロバイダープロキシを取得 |
| `GET`    | `/api/settings/proxy?resolve=connectionId`     | 有効なプロキシを解決       |
| `PUT`    | `/api/settings/proxy`                          | プロキシ設定を更新         |
| `DELETE` | `/api/settings/proxy?level=provider&id=openai` | 指定レベルのプロキシを削除 |

### プロキシレジストリ API

| メソッド | エンドポイント                                    | 説明                       |
| -------- | ------------------------------------------------- | -------------------------- |
| `GET`    | `/api/v1/management/proxies`                      | すべてのプロキシを一覧表示 |
| `GET`    | `/api/v1/management/proxies?id=uuid`              | ID でプロキシを取得        |
| `GET`    | `/api/v1/management/proxies?id=uuid&where_used=1` | プロキシの割り当てを取得   |
| `POST`   | `/api/v1/management/proxies`                      | プロキシを作成             |
| `PATCH`  | `/api/v1/management/proxies`                      | プロキシを更新             |
| `DELETE` | `/api/v1/management/proxies?id=uuid`              | プロキシを削除             |
| `DELETE` | `/api/v1/management/proxies?id=uuid&force=1`      | 強制削除                   |
| `POST`   | `/api/v1/management/proxies/bulk-assign`          | 一括割り当て               |
| `GET`    | `/api/v1/management/proxies/assignments`          | 割り当てを一覧表示         |
| `GET`    | `/api/v1/management/proxies/health`               | プロキシのヘルス統計を取得 |

### トンネル API

プロキシ経由でアウトバウンドトラフィックをルーティングする代わりに、OmniRoute インスタンスを公開インターネットに公開する方法（Cloudflare/ngrok/Tailscale）については、[TUNNELS_GUIDE.md](./TUNNELS_GUIDE.md) を参照してください。トンネル REST API は `/api/tunnels/{cloudflared,ngrok,tailscale}/*` 配下にあり、上記のアウトバウンドプロキシチェーンとは独立しています。

### 1proxy API

| メソッド | エンドポイント                         | 説明                         |
| -------- | -------------------------------------- | ---------------------------- |
| `GET`    | `/api/settings/oneproxy`               | 1proxy のプロキシを一覧表示  |
| `GET`    | `/api/settings/oneproxy?action=stats`  | 統計と同期ステータスを取得   |
| `GET`    | `/api/settings/oneproxy?action=status` | 同期ステータスのみを取得     |
| `POST`   | `/api/settings/oneproxy`               | 同期を開始                   |
| `POST`   | `/api/settings/oneproxy/rotate`        | 次のプロキシにローテーション |
| `DELETE` | `/api/settings/oneproxy?id=uuid`       | 1 件を削除                   |
| `DELETE` | `/api/settings/oneproxy?clearAll=1`    | すべてクリア                 |

### アップストリームプロキシ API

| メソッド | エンドポイント                    | 説明                                 |
| -------- | --------------------------------- | ------------------------------------ |
| `GET`    | `/api/upstream-proxy/:providerId` | アップストリームプロキシ設定を取得   |
| `PUT`    | `/api/upstream-proxy/:providerId` | アップストリームプロキシモードを設定 |
| `DELETE` | `/api/upstream-proxy/:providerId` | アップストリームプロキシ設定を削除   |

---

## 環境変数

| 変数                  | デフォルト | 説明                                                                   |
| --------------------- | ---------- | ---------------------------------------------------------------------- |
| `ENABLE_SOCKS5_PROXY` | `true`     | SOCKS5プロキシのサポートを有効化（`.env.example`のデフォルトは`true`） |

---

## トラブルシューティング

### 「SOCKS5 proxy is disabled」

`.env`ファイルで`ENABLE_SOCKS5_PROXY=true`を設定し、再起動してください。

### プロキシ経由で「socket hang up」エラーが発生する

アイドル状態の接続を切断する安価なプロキシでは、これは正常な動作です。OmniRouteでは、以下の方法ですでに対処しています。

- プロキシ接続のキープアライブを無効化（`keepAliveTimeout: 1`）
- パイプライン処理を無効化（`pipelining: 0`）
- ディスパッチャーをキャッシュし、ハンドシェイクの繰り返しを回避

問題が解消しない場合は、別のプロキシを試すか、1proxyのローテーション機能を使用してください。

### OAuth中に「unsupported_country_region_territory」が発生する

OAuthフローを開始する**前に**プロキシが設定されていることを確認してください。OmniRouteは、設定されたプロキシを経由してOAuthトークン交換を行います。最初にグローバルプロキシまたはプロバイダーレベルのプロキシを設定してから、接続してください。

### プロキシが使用されない

解決の優先順位を確認してください。

1. `GET /api/settings/proxy?resolve=your-connection-id`で確認する
2. プロキシの`status`が`active`（`inactive`ではない）であることを確認する
3. プロキシ割り当てのスコープが接続と一致していることを確認する

### 1proxyの同期に失敗する

同期ステータスを確認してください。

```bash
curl "http://localhost:20128/api/settings/oneproxy?action=status"
```

`consecutiveFailures >= 5`の場合、サーキットブレーカーが作動しています。サーバーを再起動してリセットするか、手動でリセットされるまで待ってください。

---

## データベーススキーマ

### `proxy_registry`テーブル

```sql
CREATE TABLE proxy_registry (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'http',
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  username TEXT DEFAULT '',
  password TEXT DEFAULT '',
  region TEXT,
  notes TEXT,
  status TEXT DEFAULT 'active',
  source TEXT NOT NULL DEFAULT 'manual',    -- 'manual'または'oneproxy'
  quality_score INTEGER,                     -- 0～100（1proxyのみ）
  latency_ms INTEGER,                        -- ミリ秒（1proxyのみ）
  anonymity TEXT,                            -- transparent/anonymous/elite
  google_access INTEGER DEFAULT 0,           -- Googleにアクセス可能か？（1proxy）
  last_validated TEXT,                       -- ISOタイムスタンプ（1proxy）
  country_code TEXT,                         -- ISO 2文字コード（1proxy）
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### `proxy_assignments`テーブル

```sql
CREATE TABLE proxy_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proxy_id TEXT NOT NULL REFERENCES proxy_registry(id),
  scope TEXT NOT NULL,        -- 'global'、'provider'、'account'、'combo'
  scope_id TEXT,              -- プロバイダーID、接続ID、またはコンボID
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(scope, scope_id)
);
```

---

## プロキシのヘルスチェック（v3.8.16以降）

OmniRouteの**プロキシ高速失敗**メカニズム（`src/lib/proxyHealth.ts`）は、簡易TCP接続チェックによって2秒未満で停止中のプロキシを検出し、リクエストごとのオーバーヘッドを避けるために**結果をキャッシュ**します。

### 動作の仕組み

```
リクエスト ──▶ ProxyHealthCache.get(url)
                 │
                 ├─ キャッシュヒット＋有効？  ──▶ キャッシュされたステータスを返す
                 │
                 └─ キャッシュミス／期限切れ？  ──▶ host:portにTCP接続
                                                    （タイムアウト：FAST_FAIL_TIMEOUT_MS）
                                                    ──▶ HEALTH_CACHE_TTL_MSの間キャッシュ
                                                    ──▶ 結果を返す
```

この仕組みがない場合、停止中のプロキシは失敗するまで、すべてのリクエストを`PROXY_TIMEOUT_MS`の全期間（デフォルトは30秒）ブロックします。

### 調整可能な環境変数

| 変数                         | デフォルト | 用途                                    |
| ---------------------------- | ---------- | --------------------------------------- |
| `PROXY_FAST_FAIL_TIMEOUT_MS` | `2000`     | ヘルスチェックごとのTCP接続タイムアウト |
| `PROXY_HEALTH_CACHE_TTL_MS`  | `30000`    | ヘルスチェック結果をキャッシュする期間  |

**推奨値：**

| シナリオ                      | 高速失敗タイムアウト | キャッシュTTL | 理由                                                                             |
| ----------------------------- | -------------------- | ------------- | -------------------------------------------------------------------------------- |
| 高スループットAPIゲートウェイ | 1500ms               | 60000ms       | 積極的に早期失敗させ、キャッシュを長くしてチェック回数を削減                     |
| 地理的に分散したノード        | 3000ms               | 15000ms       | 低速なネットワークには長い時間が必要。キャッシュを短くして迅速にフェイルオーバー |
| 開発／テスト                  | 1000ms               | 10000ms       | ローカルプロキシで迅速に反復                                                     |
| ステルス／検出回避            | 2500ms               | 45000ms       | レート制限を引き起こす可能性がある短時間での繰り返しチェックを回避               |

### プロキシのヘルス状態を確認する

```ts
import { getAllProxyHealthStatuses, invalidateProxyHealth } from "omniroute/proxyHealth";

const statuses = getAllProxyHealthStatuses();
for (const s of statuses) {
  console.log(`${s.proxyUrl} → healthy=${s.healthy}, stale=${s.stale}`);
}

// 特定のプロキシを強制的に再チェック
invalidateProxyHealth("http://user:pass@203.0.113.7:8080");
```

キャッシュエントリが`HEALTH_CACHE_TTL_MS`を超過し、次のリクエストで新しいチェックが実行される場合、`stale`フラグは`true`になります。

### プロキシタイプごとのデフォルト

ヘルスチェックでは、URLスキームに基づいて適切なデフォルト値が使用されます。

| スキーム                   | デフォルトポート |
| -------------------------- | ---------------- |
| `http://`                  | 8080             |
| `https://`                 | 443              |
| `socks5://` / `socks5h://` | 1080             |

URL内のカスタムポート（`http://host:9999`）は、常にスキームのデフォルトより優先されます。

---

## プロキシ分析と可観測性

OmniRoute はプロキシごとの使用状況を追跡し、オペレーターがルーティングパターン、レイテンシの急増、繰り返し発生する障害を診断できるようにします。

### 追跡される項目

設定済みのプロキシを経由するすべてのリクエストについて、OmniRoute は以下を記録します。

| メトリクス   | 説明                                                      |
| ------------ | --------------------------------------------------------- |
| `proxy_url`  | 完全なプロキシ URL（認証情報はマスキング済み）            |
| `provider`   | アップストリームプロバイダー ID（openai、anthropic など） |
| `latency_ms` | プロキシハンドシェイクを含む合計往復時間                  |
| `connect_ms` | TCP 接続時間のみ                                          |
| `status`     | アップストリームから返された HTTP ステータスコード        |
| `error`      | リクエストが失敗した場合のエラークラス                    |
| `timestamp`  | ISO 8601 UTC                                              |

### データへのアクセス

```bash
# 最近のプロキシイベント
curl -H "Authorization: Bearer $OMNIROUTE_KEY" \
  "http://localhost:20128/api/usage/proxy-logs?limit=100"
```

実際のエンドポイントは `/api/usage/proxy-logs` です（`src/app/api/usage/proxy-logs/route.ts` を参照）。このエンドポイントは以下をサポートします。

- `GET /api/usage/proxy-logs` — プロキシログを取得
- `DELETE /api/usage/proxy-logs` — すべてのプロキシログを消去

必要に応じて、集計統計を SQL を使用して `proxy_logs` テーブルから直接照会できます。ダッシュボード UI でも集計ビューが提供される場合があります。

### 一般的なパターン

**不安定なプロキシを検出する**（成功と失敗を繰り返す場合）：

```sql
SELECT proxy_url,
       COUNT(*) AS total,
       SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) AS errors,
       ROUND(100.0 * SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) / COUNT(*), 1) AS error_pct
FROM proxy_logs
WHERE timestamp > datetime('now', '-1 hour')
GROUP BY proxy_url
HAVING error_pct > 5
ORDER BY error_pct DESC;
```

**低速なプロキシを特定する**（p95 レイテンシが 2 秒を超える場合）：

```sql
WITH ranked AS (
  SELECT proxy_url, latency_ms,
         PERCENT_RANK() OVER (PARTITION BY proxy_url ORDER BY latency_ms) AS pct
  FROM proxy_logs
  WHERE timestamp > datetime('now', '-24 hour')
)
SELECT proxy_url, latency_ms
FROM ranked
WHERE pct >= 0.95
ORDER BY latency_ms DESC;
```

---

## ローテーション戦略の決定ツリー

複数のプロキシがスコープに割り当てられている場合、OmniRoute は**ローテーション戦略**を使用して、各リクエストに使用するプロキシを選択します。戦略はスコープレベル（グローバル、プロバイダーごと、アカウントごと、組み合わせごと）で設定されます。

### 利用可能な戦略

| 戦略                    | 使用する状況                             | トレードオフ                                                         |
| ----------------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| `quality`（デフォルト） | 品質が混在するプロキシを使用する本番環境 | 高評価のプロキシを優先するため、低評価のものが使用されない場合がある |
| `random`                | 負荷分散、プライバシー                   | 均等に分散するが、品質シグナルは無視する                             |
| `sequential`            | デバッグ、決定論的テスト                 | プロキシを順番に巡回するため、動作を理解しやすい                     |

### 決定ツリー

```
                    プロキシの品質スコアがありますか？
                    │
        ┌───────────┴───────────┐
        │                       │
       はい                    いいえ
        │                       │
   すべてのプロキシの           │
   品質はほぼ同じですか？       │
        │                       │
   ┌────┴────┐                  │
   │         │                  │
  はい      いいえ             使用
   │         │              `random`
   │         │              （均等な分散により
   │         │              時間の経過とともに
   │         │              品質データを蓄積）
   │         │
   │    `quality` を使用
   │    （品質が混在する場合に
   │    最適）
   │
`random` を使用
（負荷を均等に
分散）
```

## 自身のプロキシに対する自動障害除外

1proxy マーケットプレースプールでは、失敗したプロキシがすでに独自に自動劣化します（[プロキシ品質スコア](#proxy-quality-scores)を参照）。レジストリに**自分で**追加したプロキシについては、バックグラウンドのヘルススケジューラー（`src/lib/proxyHealth/scheduler.ts`）が、何も削除せずに同じ「チェーンから停止中のメンバーを自動的に除外する」動作を提供します。

```bash
# .env — 3回連続でプローブに失敗したプロキシをソフト無効化し、プローブへの応答を
# 再開すると自動的に再有効化します。
PROXY_AUTO_DISABLE=true
PROXY_AUTO_REMOVE_AFTER=3
```

マルチプロキシチェーンでの動作は次のとおりです。

1. スケジューラーは、`PROXY_HEALTH_INTERVAL_MS` ごと（デフォルトは10分、最短1分）に登録済みのすべてのプロキシをプローブします。
2. **確定的な**失敗（実際の接続失敗。タイムアウトやプローブ対象自身の5xxはカウントされません。[プロキシヘルスチェック](#proxy-health-checking-v3816)を参照）が `PROXY_AUTO_REMOVE_AFTER` 回連続すると、そのプロキシの `status` が `dead` に設定されます。
3. `dead` は、プール／ローテーションの解決で使用される有効ステータスフィルターが除外するステータスの1つです。そのため、スコープのローテーション（ラウンドロビン／ランダム／スティッキー／レイテンシー／セッション — [ローテーション戦略の判断ツリー](#rotation-strategy-decision-tree)を参照）は、新しいリクエストにそのプロキシを直ちに割り当てなくなります。プール内の他のプロキシには影響せず、プール全体が密かに直接接続へフォールバックすることもありません — [4段階プロキシシステム](#4-level-proxy-system)のフェイルクローズガードを参照してください。
4. スケジューラーは同じ間隔で `dead` プロキシのプローブを継続します。次のプローブが成功すると `status` が `active` に戻り、ローテーションに再参加します — 手動で再追加する必要はありません。

これは意図的に**オプトインかつ非破壊的**な動作です。デフォルトでは、スケジューラーは失敗をカウントしてログに記録するだけです（`decision.ts` のポリシーCを参照）。また、`PROXY_AUTO_DISABLE` が行を削除することはありません — 行の削除には、別途用意された、より積極的な `PROXY_AUTO_REMOVE` フラグを使用します。両方が `true` に設定されている場合は、`PROXY_AUTO_REMOVE` が優先されます（まもなく削除されるプロキシを、その途中でソフト無効化しても意味がないためです）。すべての変数の一覧については、[環境設定](../reference/ENVIRONMENT.md)リファレンスを参照してください。

---

> 📖 **関連ドキュメント:**
>
> - [ユーザーガイド](../guides/USER_GUIDE.md) — 一般的なセットアップと設定
> - [APIリファレンス](../reference/API_REFERENCE.md) — APIの完全なドキュメント
> - [環境設定](../reference/ENVIRONMENT.md) — すべての環境変数
