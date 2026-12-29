# Compliance & Audit (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **真実の情報源:** `src/lib/compliance/`、 `src/app/api/compliance/`

OmniRoute 、管理アクション、認証イベント、プロバイダー資格情報のライフサイクル変更、およびMCPツールの呼び出しを SQLite ベースの監査テーブルに記録します。このページでは、ログに記録される内容、保存場所、保存期間、 APIキーのオプトアウト方法、およびデータのクエリ方法について説明します。

実装は`src/lib/compliance/index.ts` (T-43 — "Compliance Controls") および`src/lib/compliance/providerAudit.ts`に存在します。監査書き込みは決してスローされません。失敗した場合、呼び出しはサイレントに取り込まれるため、監査ログがメインの要求フローを中断することはありません。

## 記録される内容

### 管理監査イベント（`audit_log`）

`logAuditEvent({ action, actor, target, details, ... })` の呼び出しごとに
1 行が生成されます。アクション文字列は `domain.verb`（または
`domain.verb.outcome`）パターンに従います。ツリー内で確認済みのアクション型は次のとおりです。

| Action                               | Source                                   |
| ------------------------------------ | ---------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`        |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`        |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`        |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`        |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`        |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`        |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`       |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`         |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`    |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`    |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`         |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`       |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`  |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`            |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts` |

各エントリには、`action`、`actor`（デフォルトは `"system"`）、`target`、
`details`/`metadata`（JSON）、`ip_address`、`resource_type`、`status`、
`request_id`、`timestamp` が記録されます。機密キー（`apiKey`、`accessToken`、
`refreshToken`、`password`、`*token`/`*secret`/`*apikey` に一致するものなど）は、
行が書き込まれる前に再帰的に `"[redacted]"` へ置換されます。

`api_key.auth.touch` 行には、リクエストログに到達しない API キーのメタデータおよび
検出読み取り（GET/HEAD）の成功が記録されます。対象となるのはキー、日時、正規化された
パスで、最大 1,000 行にまとめられ、上限が適用されます。`noLog` が設定されたキーと
環境キーはスキップされます。呼び出し元の IP アドレスとユーザーエージェントは、
`API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` 機能フラグがオンの場合にのみ追加されます
（デフォルトではオフ）。

### MCP ツール呼び出し（`mcp_tool_audit`）

すべての MCP ツール呼び出しは、`open-sse/mcp-server/audit.ts` を通じて 1 行を書き込みます。
スキーマは `src/lib/db/migrations/002_mcp_a2a_tables.sql` から取得されます。

| Column           | Notes                                       |
| ---------------- | ------------------------------------------- |
| `id`             | 自動インクリメント                          |
| `tool_name`      | MCP ツール識別子                            |
| `input_hash`     | 入力の sha256（ペイロードは保存されません） |
| `output_summary` | 短く切り詰められた概要                      |
| `duration_ms`    | 実時間                                      |
| `api_key_id`     | 呼び出し元（null 許容）                     |
| `success`        | `1` / `0`                                   |
| `error_code`     | 失敗時の終端エラーコード                    |
| `created_at`     | ISO タイムスタンプ                          |

### リクエスト / 使用状況ログ

これらは運用テレメトリ（厳密には管理監査ではありません）ですが、同じ保持
パイプラインを共有します。

- `usage_history` — リクエストごとの使用状況の集計
- `call_logs` — リクエストごとの完全なログ（以下の行数上限の対象）
- `proxy_logs` — プロキシ通信ログ（行数上限の対象）
- `request_detail_logs` — 従来の詳細なリクエストログ（存在する場合も引き続き削除対象）

## ストレージスキーマ

`audit_log` は、初回使用時に `ensureAuditLogSchema()` によって遅延作成されます。

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

インデックスは `timestamp`、`action`、`actor`、`resource_type`、
`status`、`request_id` に作成されます。レガシーDBに存在しない列は、必要に応じて
`ALTER TABLE` によって追加されます。

## 保持とクリーンアップ

2 つの個別の保持期間が尊重されます。

| 環境変数                    | デフォルト | に適用されます                                                    |
| --------------------------- | ---------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`        | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`        | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`   | `call_logs`用のロウキャップトリム                                 |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`   | `proxy_logs`用のロウキャップトリム                                |

`cleanupExpiredLogs()`保持パスを実行します。これは、 `src/instrumentation-node.ts`からのサーバーの起動後に待機されることなくスケジュールされるため、起動は、期限切れの大きな`usage_history`バックログがロールアップされて削除されるのを待ちません。パスはステートメントごとにUTC日に 1 日バックグラウンドで実行され、日をまたいで実行されます (毎日のロールアップと削除は引き続きSQLiteで同期的に実行されます)。また、スケジュールされた保持パスは、重複するのではなくその背後でシリアル化されます。実行ごとに、テーブルごとの削除数を含む`compliance.cleanup`監査イベントが記録され、使用履歴パスでは、削除された日ごとに 1 つの進行状況行が記録されます。プロキシ ログのトリミングは、長時間の書き込みロックを回避するためにバッチ処理 (`BATCH_SIZE = 5000`) されます。期限切れの`call_logs`行と`call_logs`上限を超える行は、一度に 500 行削除されます。これらの各バッチの後にパスがイベント ループに渡されるため、リクエストはその間に処理されます。

手動のリクエスト履歴のクリーンアップは、保持とは別のものです。 [リクエスト ログ] ページでは、 `POST /api/settings/purge-request-history`呼び出します。これにより、 `call_logs`、レガシー`request_detail_logs`、および`${DATA_DIR}/call_logs/`の下のローカル リクエスト アーティファクトが削除されます。

デフォルトは`src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`、 `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) で定義されます。

## `noLog`オプトアウト ( APIキーごと)

APIキーにはフラグを設定して、そのダウンストリーム通話トラフィックがログに記録されないようにすることができます。フラグは`api_keys`テーブル (`no_log INTEGER DEFAULT 0`) 上に存在し、ホットパス ルックアップのためにメモリ内セットにミラーリングされます。

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

ヘルパー (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` —メモリ内エントリを切り替えます
- `isNoLog(apiKeyId)` —リクエスト パスでチェックされました。 `api_keys.no_log`からの 30 秒のキャッシュ読み取りにフォールバックします
- `NO_LOG_API_KEY_IDS` (env、カンマ区切り) —起動時にメモリ内セットにプリロードされます。列を直接切り替えることができない場合に便利です

管理監査イベント (ログイン、プロバイダーの変更、 MCPツールの呼び出しなど) は、**ない**`noLog`の影響を受ける—のみ、リクエストごとのトラフィック ログがオプトアウトされます。

### リクエストごとのオプトアウト (`x-omniroute-no-log`)

クライアントは、専用のキーを作成せずに、ペイロードの永続性から単一の推論リクエストを選択できます。リクエストで`x-omniroute-no-log: true`送信します (`1`と`yes`も受け入れられ、大文字と小文字は区別されません)。これは、チャット ハンドラーを介して実行されるすべてのチャット ファミリ ルート (チャットの完了、応答、メッセージ、完了、および Gemini 互換パス) に適用されます。呼び出しログの行には、タイムスタンプ、モデル、プロバイダー、ステータス、期間、トークン数が引き続き書き込まれますが、 `request_body`、 `response_body`、リクエストの概要、およびパイプライン アーティファクトは省略されます。

ヘッダーはキー フラグを持つORedです。ログなしキーはヘッダーに関係なくログなしのままであり、ヘッダーはログなしキーのロギングを再度有効にすることはできません。ヘッダーは、リクエストがアップストリームに転送される前に削除されます。

このヘッダーは**ない**メモリ抽出またはセマンティック キャッシュを無効にします。リクエストがこれらのサブシステムにコンテンツを保持してはいけない場合は、 `x-omniroute-no-memory: true`と`x-omniroute-no-cache: true`一緒に送信します。

## REST API

| エンドポイント              | メソッド | 説明                                                     | 認証       |
| --------------------------- | -------- | -------------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`    | フィルター付きのページネーションされた管理者監査エントリ | management |
| `/api/mcp/audit`            | `GET`    | ページネーションされた MCP ツール監査エントリ            | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`    | 集計された MCP 監査統計                                  | (open-sse) |

現時点では CSV エクスポート用エンドポイントは提供されていません。ダッシュボードからエクスポートするか、SQLite データベースを直接クエリしてください。

### `/api/compliance/audit-log` のクエリ

サポートされているクエリパラメーター（すべて省略可能。テキストフィルターにはすべて `LIKE %value%` マッチングを使用）：

- `action`、`actor`、`target`、`resourceType`（または `resource_type`）、
  `status`、`requestId`（または `request_id`）
- `from` / `since`、`to` / `until` — ISO タイムスタンプ
- `limit`（デフォルト `50`、最小 `1`、最大 `500`）
- `offset`（デフォルト `0`、最大 `10_000`）

レスポンスは JSON 配列です。ページネーションのメタデータはヘッダーで返されます：
`x-total-count`、`x-page-limit`、`x-page-offset`。

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ダッシュボード

ダッシュボードでは **`/dashboard/audit`**
（`src/app/(dashboard)/dashboard/audit/page.tsx`）で監査データを確認できます。このページには 2 つのタブがあります：

- **コンプライアンス**（`ComplianceTab.tsx`）— `/api/compliance/audit-log` から取得した管理者監査イベント。イベントタイプ、重大度（info / warning / critical。アクションとステータスから導出）、日付範囲でフィルタリングできます。重大度は、アクション／ステータス文字列からクライアント側で計算されます。
- **MCP**（`McpAuditTab.tsx`）— `/api/mcp/audit` から取得した MCP ツール監査。ツール名および成功／失敗でフィルタリングできます。

どちらのタブもページネーションに対応しており、ページサイズは `50`（コンプライアンス）と `25`（MCP）です。

## プロバイダー認証情報ヘルパー

`src/lib/compliance/providerAudit.ts` は、プロバイダー管理ルートが認証情報イベントを生成する際に使用する整形ヘルパーを提供します：

- `summarizeProviderConnectionForAudit(connection)` — 接続スナップショットが `details` に書き込まれる前に、`apiKey`、`accessToken`、`refreshToken`、`idToken`、`providerSpecificData.consoleApiKey` を除去します。
- `getProviderAuditTarget(connection)` — `target` フィールド用に、安定した `"<provider>:<name|id>"` 文字列を構成します。
- `extractProviderWarnings(...payloads)` — プロバイダーのレスポンスからポリシー／安全性に関する警告（`[sanitizer]`、`prompt injection detected`、`content has been filtered`、`safety filter`、`policy violation`）を検索し、最大 5 件を抽出します。各項目は 400 文字に切り詰められます。

## ベストプラクティス

- PII（法務、医療など）を扱う API キーには `noLog: true` を指定してください。
- 保持ポリシーに合わせて `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` を調整してください。デフォルトの 7 日間は保守的な設定です。
- コンプライアンスプログラムで必要とされる頻度で、監査テーブルをプラットフォーム外にエクスポート（`sqlite3 dump`）してください。組み込みのアーカイブ機能はありません。
- ブルートフォース攻撃を検出するため、`auth.login.failed` と `auth.login.locked` の件数を追跡してください。
- 新しい管理者用エンドポイントを追加する際は、安定した `domain.verb.outcome` 形式のアクション文字列を指定して `logAuditEvent({ ... })` を呼び出し、`getAuditRequestContext(request)` を使用してリクエストコンテキストを渡してください。これにより、IP と `requestId` が自動的に記録されます。

## 関連項目

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII マスキング、プロンプトインジェクション
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP ツールカタログとスコープ
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — 環境変数の完全なリファレンス
- ソース: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
