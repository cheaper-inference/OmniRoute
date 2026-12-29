# Webhooks (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **真実の情報源:** `src/lib/webhookDispatcher.ts`、 `src/lib/db/webhooks.ts`、 `src/app/api/webhooks/`

OmniRoute 、プラットフォーム イベントでHTTP Webhook を起動できます。これらを使用して、 Slack、 PagerDuty、Datadog、内部アラート サービス、または任意のHTTPレシーバーと統合します。

ディスパッチャは、各配信にHMAC-SHA256で署名し、一時的な障害が発生した場合は再試行し、Webhook ごとに配信の正常性を追跡し、失敗し続けるエンドポイントを自動的に無効にします。

## サポートされているイベント

`WebhookEvent`タイプ (`src/lib/webhooks/eventDescriptions.ts`) は、サポートされるイベントを定義します。

| イベント                  | 発火時期                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | プロキシされたリクエストが正常に完了しました                                                                  |
| `request.failed`          | プロキシされたリクエストはすべてretries/fallbackの後に失敗します                                              |
| `quota.exceeded`          | APIキーがbudget/quotaしきい値を超える                                                                         |
| `proxy.set_aside`         | プロキシ プール メンバーは、拒否が繰り返された後に確保されます (移行のみ)                                     |
| `proxy.pool.exhausted`    | プロキシ プール スコープのすべてのメンバーが確保されます                                                      |
| `provider.reset_redeemed` | バンク リセットの自動適用により、リセット クレジットまたはClaude毎週のセッション リセットが引き換えられました |
| `provider.exhausted`      | プロバイダーのすべてのアカウントがクールダウンしています (プロバイダーごとに最大 10 分に 1 回)                |
| `connection.auth_failed`  | 1 つのアカウントが認証に失敗したか、再認証が必要です (明示的なサブスクリプションが必要です)                   |
| `token.refresh_failed`    | プロバイダー接続でOAuthトークンの更新が失敗する (明示的なサブスクリプションが必要)                            |
| `test.ping`               | テストエンドポイントによって使用される合成イベント                                                            |

サブスクリプションでは、標準イベントの`"*"`受け入れます。 `"*"`でサブスクライブする場合を含め、 OAuth更新アラートを受信するには、 `"token.refresh_failed"`明示的に追加します。更新アラートには、プロバイダー、接続ID 、および固定`refresh_failed`分類が含まれます。資格情報とアップストリーム エラーの詳細は除外されます。

> 注: ディスパッチャーAPIは接続されていますが、一部の非`test.ping`イベントの本番呼び出しサイトはまだ着陸中です。 `grep dispatchEvent`をチェックして、現在リリースでどのパスがディスパッチャーを呼び出しているかを確認してください。

### `connection.auth_failed`

認証に失敗したプロバイダー プールの 1 つのアカウント (接続) に名前を付けます。これにより、ルーターが他のアカウントからクライアントにサービスを提供し続けている間に、オペレーターは取り消されたログインについて知ることができます。 2 つのソースがそれを送信します。

- `stage: "request"`: ライブ リクエストでこのアカウントの401/403認証判定が得られ、ルーターは次に進みました。アカウントごとに最大 10 分ごとに 1 回。トークンが時間内に更新され、再試行が成功したリクエストは何も送信しません。
- `needsReauth: true`: アカウントのステータスは`expired`に移動しました (拒否されたリフレッシュ トークン、不足しているリフレッシュ トークン、取り消されたログイン)。エピソードごとに 1 回送信され、決して重複しない。 `stage` 、ライブ リクエストがアカウントをパークした場合は`"request"` 、バックグラウンド更新とヘルス チェックの場合は`"refresh"`です。廃止されたプロバイダーは報告されません。

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account`は、接続の表示名、またはマスクされた電子メールです。 `code`は短いマシンコード (アップストリームエラーコードまたはOmniRouteのエラークラス) です。フリーテキストは削除されます。ペイロードは、トークン、リフレッシュ トークン、またはアップストリームの応答本文を伝送しません。

`token.refresh_failed`と同様に、このイベントは`*`サブスクリプションの対象ではありません。Webhook は、イベント リストの名前が`connection.auth_failed`ある場合にのみイベントを受信します。

## 建築

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

ワーカーはNode.jsサーバーで開始され、再起動後に保留中の配信を再開します。キューに入れられた各配信は、すべての試行で同じ`X-Webhook-Id`を伝送します。受信側が要求を受け入れた後、 SQLite結果を記録する前に再起動すると、重複が発生する可能性があります。受信者はID使用して重複を排除できます。

## HMAC署名

Webhook に`secret`がある場合、 OmniRoute JSON本文に署名し、以下を送信します。

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ヘッダー名には ( `X-OmniRoute-*`ではなく) `X-Webhook-*`プレフィックスが使用されます。署名値は`sha256=<hex>` —で、完全なプレフィックスを検証します。

`createWebhook`がシークレットなしで呼び出された場合、 DBモジュールはシークレット (`whsec_<48 hex>`) を生成するため、すべての Webhook がデフォルトで署名されます。

### 受信機で確認する

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

常に照合して検証してください**生**JSON解析前のリクエスト本文。

## 再試行と失敗のポリシー

キューに入れられた配信では、次のポリシーが使用されます。

- 試行ごとに 10 秒のタイムアウト (`AbortController`)。
- HTTP 2xx は成功としてカウントされます。
- HTTP 4xx およびブロックされた宛先は再試行せずに失敗します。リダイレクトは、各ホップで送信URLガードによってチェックされます。
- HTTP 5xx およびネットワーク エラーは、指数バックオフ: `2^attempt * 1000 ms` (1s、2s、4s) で再試行されます。
- 4 回の試行後、配信は失敗として記録されます。
- 配信ごとに`last_triggered_at`、 `last_status`更新され、 `failure_count`がリセットまたはインクリメントされます。
- `failure_count >= 10`を使用した Webhook は自動的に無効になります。

## データベース

テーブル`webhooks` (移行`011_webhooks.sql`):

| カラム              | タイプ  | 注意事項                                                        |
| ------------------- | ------- | --------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                            |
| `url`               | TEXT    | 宛先URL                                                         |
| `events`            | TEXT    | JSON配列;デフォルトの`["*"]`                                    |
| `secret`            | TEXT    | HMACシークレット (指定しない場合は自動生成)                     |
| `enabled`           | INT     | 0/1;デフォルトは 1                                              |
| `description`       | TEXT    | オプションの人間ラベル                                          |
| `created_at`        | TEXT    | `datetime('now')`                                               |
| `last_triggered_at` | TEXT    | 配信を試みるたびに更新されます                                  |
| `last_status`       | INT     | 最後の試行のHTTPステータス (0 =ネットワーク)                    |
| `failure_count`     | INT     | 成功すると 0 にリセットされ、失敗すると+ 1 にリセットされます。 |

配信履歴は、 `webhooks`行の集計カウンターに加えて、配信が最終結果に達すると専用の`webhook_deliveries`テーブル (移行`069_webhook_deliveries.sql`) に保存されます。 `webhook_delivery_queue`テーブルには、保留中のペイロード、試行回数、完了までの再試行スケジュールが保存されます。種類メタデータ (Slack / Discord / Telegram / カスタム ペイロード トランスフォーマー) は`070_webhooks_kind_metadata.sql`によって追加されました。

## REST API

すべてのエンドポイントには管理認証 (`requireManagementAuth`) が必要です。

| 終点                            | 方法   | 説明                                        |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | Webhook のリスト (マスクされたシークレット) |
| `/api/webhooks`                 | POST   | Webhook の作成                              |
| `/api/webhooks/[id]`            | GET    | Webhook の詳細 (完全な秘密)                 |
| `/api/webhooks/[id]`            | PUT    | フィールドを更新する                        |
| `/api/webhooks/[id]`            | DELETE | 取り除く                                    |
| `/api/webhooks/[id]/test`       | POST   | `test.ping`を起動する (再試行なし)          |
| `/api/webhooks/[id]/deliveries` | GET    | 1 つの Webhook に対する最近の配信試行       |
| `/api/webhooks/validate-url`    | POST   | プリフライトURL検証 (SSRFガード)            |

`GET /api/webhooks`リスト ページでの漏洩を避けるために、 `<first 10 chars>...`に対して秘密をマスクします。実際にシークレットが必要な場合は、 `[id]` GETを使用してください。

### Webhook の作成

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

`secret`が省略された場合、サーバーは`whsec_<hex>`シークレットを生成し、応答でそれを返します。

### Webhook をテストする

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }`を返します。再試行は行われません—は、受信者がペイロードと署名を受け入れるかどうかを迅速に検証するのに役立ちます。

## ダッシュボード

`/dashboard/webhooks` のダッシュボードページ（
`src/app/(dashboard)/dashboard/webhooks/page.tsx` を参照）では、以下の機能を提供します。

- イベントピッカーを使用した Webhook の作成・編集
- `enabled`、`failure_count`、`last_status` に基づくステータス表示（有効 / 無効 / エラー）
- ワンクリックでのテスト配信
- 手動での有効化・無効化切り替え

## ペイロードの例

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "OmniRoute からのテスト Webhook 配信",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` 以外のイベントのフィールド構造は、それらを発行する呼び出し元によって定義されます。`data` オブジェクトは前方互換性があるものとして扱ってください（フィールドは追加し、フィールドが存在しないことに依存しないでください）。

## ベストプラクティス

- **配信ごとに署名を検証する** — 必ず未加工のリクエストボディに対して検証してください。Webhook URL を推測した第三者による偽装 POST を防止できます。
- **約 5 秒以内に 2xx で応答する** — ディスパッチャーは 10 秒でタイムアウトします。受信側の処理が遅いと再試行回数を消費し、`failure_count` が増加します。
- **ハンドラーを冪等にする** — 再試行と少なくとも 1 回の配信セマンティクスにより、重複が発生する可能性があります。
- **必要最小限のイベントのみを購読する** — 実際に使用するイベントだけを指定してください。`"*"` を指定すると、管理下にない受信側にもコストが発生します。
- **`failure_count` を監視する** — エンドポイントは 10 回連続で失敗すると自動的に無効化されます。受信側を修正した後、`enabled: true` を指定して `PUT /api/webhooks/[id]` を呼び出すことでリセットできます。
- **シークレットを定期的にローテーションする** — 新しい `secret` を `PUT` し、その新しい値を受信側にデプロイしたうえで、テストエンドポイントを使用して確認してください。

## 関連項目

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — 管理 API の全仕様
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` を通じて通知されるプロバイダー障害の背後にあるサーキットブレーカー / クールダウンのセマンティクス
- ソース: `src/lib/webhookDispatcher.ts`、`src/lib/db/webhooks.ts`
