# Webhooks (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md)

---

> **事實來源：** `src/lib/webhookDispatcher.ts`, , `src/lib/db/webhooks.ts`, , , , , , `src/app/api/webhooks/`

OmniRoute可以在平台事件上觸發HTTP webhook。使用它們與Slack、 PagerDuty、 Datadog、內部警報服務或任何HTTP接收器整合。

排程器使用HMAC-SHA256對每個交付進行簽名，重試暫時性故障，追蹤每個 Webhook 的交付運作狀況，並自動停用不斷失敗的端點。

## 支持的活動

`WebhookEvent`類型 (`src/lib/webhooks/eventDescriptions.ts`) 定義支援的事件：

| 事件                      | 觸發時                                                       |
| ------------------------- | ------------------------------------------------------------ |
| `request.completed`       | 代理請求成功完成                                             |
| `request.failed`          | 代理請求在所有retries/fallback之後失敗                       |
| `quota.exceeded`          | API密鑰跨越budget/quota閾值                                  |
| `proxy.set_aside`         | 代理池成員在多次拒絕後被擱置（僅限過渡）                     |
| `proxy.pool.exhausted`    | 代理池範圍的每個成員都被預留                                 |
| `provider.reset_redeemed` | 自動應用銀行重置已兌換重置積分或Claude每週會話重置           |
| `provider.exhausted`      | 提供者的每個帳戶正在冷卻（每個提供者每 10 分鐘最多冷卻一次） |
| `connection.auth_failed`  | 1個帳戶認證失敗或需要重新認證（需要明確訂閱）                |
| `token.refresh_failed`    | 提供者連線的OAuth令牌刷新失敗（需要明確訂閱）                |
| `test.ping`               | 測試端點使用的綜合事件                                       |

訂閱接受標準事件的`"*"` 。明確添加`"token.refresh_failed"`以接收OAuth刷新警報，包括使用`"*"`訂閱時。刷新警報帶有提供者、連接ID和固定`refresh_failed`分類。憑證和上游錯誤詳細資訊被排除在外。

> 注意：調度程序API已連接，但某些非`test.ping`事件的生產呼叫站點仍在登陸。檢查`grep dispatchEvent`以查看哪些路徑目前在您的版本中呼叫調度程序。

### `connection.auth_failed`

命名未通過身份驗證的提供者池的一個帳戶（連接），以便操作員了解已撤銷的登錄，同時路由器繼續為其他帳戶的用戶端提供服務。有兩個來源發送它：

- `stage: "request"`：即時請求獲得了該帳戶的401/403身份驗證判決，並且路由器繼續前進。每個帳戶每 10 分鐘最多一次。令牌及時刷新且重試成功的請求不發送任何內容。
- `needsReauth: true`: the account's status moved to `expired` (a rejected refresh token, a missing refresh token, a revoked login). Sent once per episode, never deduped; `stage` is `"request"` when a live request parked the account and `"refresh"` for background refreshes and health checks. A retired provider is not reported.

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

`account`是連接的顯示名稱或其屏蔽電子郵件。 `code`是一個短機器碼（上游錯誤代碼或OmniRoute的錯誤類別）；自由文字被刪除。有效負載從不攜帶令牌、刷新令牌或上游回應主體。

與`token.refresh_failed`一樣， `*`訂閱不涵蓋此事件：Webhook 僅當其事件清單名稱為`connection.auth_failed`時才會接收該事件。

## 建築學

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

工作線程從Node.js伺服器啟動，並在重新啟動後恢復掛起的交付。每個排隊的交付在所有嘗試中都攜帶相同的`X-Webhook-Id` 。在接收方接受請求之後、 SQLite記錄結果之前重新啟動可能會導致重複。接收者可以使用ID進行重複資料刪除。

## HMAC 簽署

當 Webhook 具有 `secret` 時，OmniRoute 會簽署 JSON 內文並傳送：

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> 標頭名稱使用 `X-Webhook-*` 前綴（而非 `X-OmniRoute-*`）。簽章
> 值為 `sha256=<hex>`——請驗證完整前綴。

若呼叫 `createWebhook` 時未提供 secret，DB 模組會產生一個
（`whsec_<48 hex>`），因此所有 Webhook 預設都會經過簽署。

### 在接收端驗證

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

請務必在進行任何 JSON 解析之前，使用**原始**請求內文進行驗證。

## 重試與失敗政策

排隊交付使用以下策略：

- 每次嘗試 10 秒超時 (`AbortController`)。
- HTTP 2xx 視為成功。
- HTTP 4xx 和被阻止的目的地失敗，無需重試。重定向由出站URL防護在每一跳進行檢查。
- HTTP 5xx 和網路錯誤以指數退避重試： `2^attempt * 1000 ms` （1s、2s、4s）。
- 經過四次嘗試後，交付被記錄為失敗。
- 每次交付都會更新`last_triggered_at`、 `last_status`，並重置或遞增`failure_count`。
- 帶有`failure_count >= 10`的 Webhook 將自動停用。

## 資料庫

表`webhooks` （遷移`011_webhooks.sql`）：

| 柱子                | 類型    | 筆記                              |
| ------------------- | ------- | --------------------------------- |
| `id`                | TEXT PK | UUID                              |
| `url`               | TEXT    | 目的地URL                         |
| `events`            | TEXT    | JSON數組；預設`["*"]`             |
| `secret`            | TEXT    | HMAC秘密（如果未給出則自動產生）  |
| `enabled`           | INT     | 0/1;預設為 1                      |
| `description`       | TEXT    | 可選的人體標籤                    |
| `created_at`        | TEXT    | `datetime('now')`                 |
| `last_triggered_at` | TEXT    | 每次交付嘗試都會更新              |
| `last_status`       | INT     | 最後一次嘗試的HTTP狀態（0 =網路） |
| `failure_count`     | INT     | 成功時重設為 0，失敗時+ 1         |

當交付達到最終結果時，除了`webhooks`行上的聚合計數器之外，交付歷史記錄也會保留在專用`webhook_deliveries`表（遷移`069_webhook_deliveries.sql`）中。 `webhook_delivery_queue`表儲存待處理的有效負載、嘗試計數和重試計劃，直到完成。種類元資料（Slack / Discord / Telegram / 自訂負載轉換器）由`070_webhooks_kind_metadata.sql`新增。

## REST API

所有端點都需要管理身份驗證（`requireManagementAuth`）。

| 端點                            | 方法   | 描述                         |
| ------------------------------- | ------ | ---------------------------- |
| `/api/webhooks`                 | GET    | 列出 webhooks（隱藏秘密）    |
| `/api/webhooks`                 | POST   | 創建網路鉤子                 |
| `/api/webhooks/[id]`            | GET    | Webhook 詳細資料（完全秘密） |
| `/api/webhooks/[id]`            | PUT    | 更新字段                     |
| `/api/webhooks/[id]`            | DELETE | 消除                         |
| `/api/webhooks/[id]/test`       | POST   | 觸發`test.ping` （不重試）   |
| `/api/webhooks/[id]/deliveries` | GET    | 最近嘗試傳送一個 Webhook     |
| `/api/webhooks/validate-url`    | POST   | 飛行前URL驗證（SSRF防護）    |

`GET /api/webhooks`向`<first 10 chars>...`隱藏秘密，以避免在清單頁面上洩漏。當您確實需要秘密時，請使用`[id]` GET 。

### 創建網路鉤子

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

如果省略`secret` ，伺服器會產生`whsec_<hex>`金鑰並在回應中傳回它。

### 測試網路鉤子

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

返回`{ delivered, status, error }`。不嘗試重試—對於快速驗證接收器是否接受有效負載和簽章很有用。

## 儀表板

位於 `/dashboard/webhooks` 的儀表板頁面（請參閱
`src/app/(dashboard)/dashboard/webhooks/page.tsx`）提供：

- 使用事件選擇器建立／編輯 webhook
- 根據 `enabled`、`failure_count` 和 `last_status` 顯示狀態指示（啟用／停用／錯誤）
- 一鍵測試傳遞
- 手動啟用／停用切換

## Payload 範例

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
    "message": "來自 OmniRoute 的測試 webhook 傳遞",
    "webhookId": "<uuid>"
  }
}
```

非 `test.ping` 事件的欄位結構由發出這些事件的呼叫端定義；請將 `data` 物件視為具備向前相容性（可新增欄位，不要依賴欄位不存在）。

## 最佳實務

- **針對原始 body 驗證每次傳遞的簽章** — 防止任何猜到您 webhook URL 的人傳送偽造的 POST。
- **在約 5 秒內回應 2xx** — 分派器會在 10 s 後逾時。回應緩慢的接收端會耗盡重試次數，並提高 `failure_count`。
- **讓處理常式具備冪等性** — 重試和至少一次傳遞語意表示可能出現重複事件。
- **只訂閱必要事件** — 僅列出您實際處理的事件；`"*"` 會增加您無法控制之接收端的成本。
- **監控 `failure_count`** — 端點在連續失敗 10 次後會自動停用；修復接收端後，使用 `enabled: true` 呼叫 `PUT /api/webhooks/[id]` 即可重設。
- **定期輪替密鑰** — 透過 `PUT` 設定新的 `secret`，將新值部署至接收端，並透過測試端點確認。

## 另請參閱

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — 完整的管理 API 介面
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — 透過 `request.failed` 呈現的提供者失敗背後之斷路器／冷卻語意
- 原始碼：`src/lib/webhookDispatcher.ts`、`src/lib/db/webhooks.ts`
