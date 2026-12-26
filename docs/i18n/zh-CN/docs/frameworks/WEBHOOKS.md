# Webhooks (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **事实来源：** `src/lib/webhookDispatcher.ts`, , , `src/lib/db/webhooks.ts`, , , , , , `src/app/api/webhooks/`

OmniRoute可以在平台事件上触发HTTP webhook。使用它们与Slack、 PagerDuty、 Datadog、内部警报服务或任何HTTP接收器集成。

调度程序使用HMAC-SHA256对每个交付进行签名，重试暂时性故障，跟踪每个 Webhook 的交付运行状况，并自动禁用不断失败的端点。

## 支持的活动

`WebhookEvent`类型 (`src/lib/webhooks/eventDescriptions.ts`) 定义支持的事件：

| 事件                      | 触发时                                                       |
| ------------------------- | ------------------------------------------------------------ |
| `request.completed`       | 代理请求成功完成                                             |
| `request.failed`          | 代理请求在所有retries/fallback之后失败                       |
| `quota.exceeded`          | API密钥跨越budget/quota阈值                                  |
| `proxy.set_aside`         | 代理池成员在多次拒绝后被搁置（仅限过渡）                     |
| `proxy.pool.exhausted`    | 代理池范围的每个成员都被预留                                 |
| `provider.reset_redeemed` | 自动应用银行重置已兑换重置积分或Claude每周会话重置           |
| `provider.exhausted`      | 提供者的每个帐户正在冷却（每个提供者每 10 分钟最多冷却一次） |
| `connection.auth_failed`  | 1个账户认证失败或需要重新认证（需要显式订阅）                |
| `token.refresh_failed`    | 提供者连接的OAuth令牌刷新失败（需要显式订阅）                |
| `test.ping`               | 测试端点使用的综合事件                                       |

订阅接受标准事件的`"*"` 。显式添加`"token.refresh_failed"`以接收OAuth刷新警报，包括使用`"*"`订阅时。刷新警报带有提供者、连接ID和固定`refresh_failed`分类。凭证和上游错误详细信息被排除在外。

> 注意：调度程序API已连接，但某些非`test.ping`事件的生产调用站点仍在登陆。检查`grep dispatchEvent`以查看当前在您的版本中哪些路径调用调度程序。

### `connection.auth_failed`

命名未通过身份验证的提供者池的一个帐户（连接），以便操作员了解已撤销的登录，同时路由器继续为其他帐户的客户端提供服务。有两个来源发送它：

- `stage: "request"`：实时请求获得了该帐户的401/403身份验证判决，并且路由器继续前进。每个账户每 10 分钟最多一次。令牌及时刷新且重试成功的请求不发送任何内容。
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

`account`是连接的显示名称或其屏蔽电子邮件。 `code`是一个短机器代码（上游错误代码或OmniRoute的错误类别）；自由文本被删除。有效负载从不携带令牌、刷新令牌或上游响应主体。

与`token.refresh_failed`一样， `*`订阅不涵盖此事件：Webhook 仅当其事件列表名为`connection.auth_failed`时才会接收该事件。

## 建筑学

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

工作线程从Node.js服务器启动，并在重新启动后恢复挂起的交付。每个排队的交付在所有尝试中都携带相同的`X-Webhook-Id` 。在接收方接受请求之后、 SQLite记录结果之前重新启动可能会导致重复。接收方可以使用ID进行重复数据删除。

## HMAC 签名

当 webhook 配置了 `secret` 时，OmniRoute 会对 JSON 正文进行签名并发送：

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> 标头名称使用 `X-Webhook-*` 前缀（而不是 `X-OmniRoute-*`）。签名值为 `sha256=<hex>`——请验证完整前缀。

如果调用 `createWebhook` 时未提供密钥，数据库模块会生成一个密钥（`whsec_<48 hex>`），因此默认情况下所有 webhook 都会被签名。

### 在接收端验证

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

始终应在进行任何 JSON 解析之前，使用**原始**请求正文进行验证。

## 重试和失败政策

排队交付使用以下策略：

- 每次尝试 10 秒超时 (`AbortController`)。
- HTTP 2xx 视为成功。
- HTTP 4xx 和被阻止的目的地失败，无需重试。重定向由出站URL防护在每一跳进行检查。
- HTTP 5xx 和网络错误以指数退避重试： `2^attempt * 1000 ms` （1s、2s、4s）。
- 经过四次尝试后，交付被记录为失败。
- 每次交付都会更新`last_triggered_at`、 `last_status`，并重置或递增`failure_count`。
- 带有`failure_count >= 10`的 Webhook 将自动禁用。

## 数据库

表`webhooks` （迁移`011_webhooks.sql`）：

| 柱子                | 类型    | 笔记                              |
| ------------------- | ------- | --------------------------------- |
| `id`                | TEXT PK | UUID                              |
| `url`               | TEXT    | 目的地URL                         |
| `events`            | TEXT    | JSON数组；默认`["*"]`             |
| `secret`            | TEXT    | HMAC秘密（如果未给出则自动生成）  |
| `enabled`           | INT     | 0/1;默认为 1                      |
| `description`       | TEXT    | 可选的人体标签                    |
| `created_at`        | TEXT    | `datetime('now')`                 |
| `last_triggered_at` | TEXT    | 每次交付尝试都会更新              |
| `last_status`       | INT     | 最后一次尝试的HTTP状态（0 =网络） |
| `failure_count`     | INT     | 成功时重置为 0，失败时+为 1       |

当交付达到最终结果时，除了`webhooks`行上的聚合计数器之外，交付历史记录也会保留在专用`webhook_deliveries`表（迁移`069_webhook_deliveries.sql`）中。 `webhook_delivery_queue`表存储待处理的有效负载、尝试计数和重试计划，直到完成。种类元数据（Slack / Discord / Telegram / 自定义负载转换器）由`070_webhooks_kind_metadata.sql`添加。

## REST API

所有端点都需要管理身份验证（`requireManagementAuth`）。

| 端点                            | 方法   | 描述                         |
| ------------------------------- | ------ | ---------------------------- |
| `/api/webhooks`                 | GET    | 列出 webhooks（隐藏秘密）    |
| `/api/webhooks`                 | POST   | 创建网络钩子                 |
| `/api/webhooks/[id]`            | GET    | Webhook 详细信息（完全秘密） |
| `/api/webhooks/[id]`            | PUT    | 更新字段                     |
| `/api/webhooks/[id]`            | DELETE | 消除                         |
| `/api/webhooks/[id]/test`       | POST   | 触发`test.ping` （不重试）   |
| `/api/webhooks/[id]/deliveries` | GET    | 最近尝试传送一个 Webhook     |
| `/api/webhooks/validate-url`    | POST   | 飞行前URL验证（SSRF防护）    |

`GET /api/webhooks`向`<first 10 chars>...`隐藏秘密，以避免在列表页面上泄露。当您确实需要秘密时，请使用`[id]` GET 。

### 创建网络钩子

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

如果省略`secret` ，服务器会生成`whsec_<hex>`密钥并在响应中返回它。

### 测试网络钩子

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

返回`{ delivered, status, error }`。不尝试重试—对于快速验证接收器是否接受有效负载和签名很有用。

## 仪表板

位于 `/dashboard/webhooks` 的仪表板页面（参见
`src/app/(dashboard)/dashboard/webhooks/page.tsx`）提供以下功能：

- 使用事件选择器创建/编辑 webhook
- 根据 `enabled`、`failure_count` 和 `last_status` 显示状态指示器（活跃 / 未激活 / 错误）
- 一键测试投递
- 手动启用/禁用切换

## 载荷示例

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
    "message": "来自 OmniRoute 的测试 webhook 投递",
    "webhookId": "<uuid>"
  }
}
```

非 `test.ping` 事件的字段结构由发出这些事件的调用位置定义；请将 `data` 对象视为向前兼容（可以添加字段，不要依赖字段不存在这一特性）。

## 最佳实践

- **验证每次投递的签名**，并与原始正文进行比对——这样可防止任何猜到你的 webhook URL 的人发送伪造的 POST 请求。
- **在约 5 秒内响应 2xx**——分发器的超时时间为 10 秒。响应缓慢的接收方会消耗重试次数，并使 `failure_count` 增加。
- **确保处理程序具有幂等性**——重试和至少一次投递语义意味着可能出现重复投递。
- **尽量减少订阅**——仅列出你实际使用的事件；`"*"` 会增加你无法控制的接收方的开销。
- **监控 `failure_count`**——端点连续失败 10 次后会自动禁用；修复接收方后，通过调用 `PUT /api/webhooks/[id]` 并设置 `enabled: true` 来重置。
- **定期轮换密钥**——通过 `PUT` 设置新的 `secret`，将新值部署到接收方，然后通过测试端点进行确认。

## 另请参阅

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — 完整的管理 API 接口
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — 通过 `request.failed` 暴露的提供者故障背后的断路器 / 冷却语义
- 源代码：`src/lib/webhookDispatcher.ts`、`src/lib/db/webhooks.ts`
