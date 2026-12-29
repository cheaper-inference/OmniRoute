# Webhooks (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Nguồn của sự thật:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute có thể kích hoạt webhook HTTP trên các sự kiện nền tảng. Sử dụng chúng để tích hợp với Slack, PagerDuty, Datadog, dịch vụ cảnh báo nội bộ hoặc bất kỳ máy thu HTTP.

Người điều phối ký mỗi lần gửi bằng HMAC-SHA256, thử lại các lỗi tạm thời, theo dõi tình trạng phân phối trên mỗi webhook và tự động vô hiệu hóa các điểm cuối liên tục bị lỗi.

## Sự kiện được hỗ trợ

Loại `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) xác định các sự kiện được hỗ trợ:

| Sự kiện                   | Cháy khi                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Yêu cầu được ủy quyền hoàn tất thành công                                                              |
| `request.failed`          | Sau tất cả, yêu cầu được ủy quyền không thành công retries/fallback                                    |
| `quota.exceeded`          | Khóa API vượt qua ngưỡng budget/quota                                                                  |
| `proxy.set_aside`         | Thành viên nhóm proxy bị loại sau nhiều lần bị từ chối (chỉ chuyển đổi)                                |
| `proxy.pool.exhausted`    | Mọi thành viên của phạm vi nhóm proxy đều được đặt sang một bên                                        |
| `provider.reset_redeemed` | Tự động áp dụng đặt lại ngân hàng đã đổi tín dụng đặt lại hoặc đặt lại phiên Claude hàng tuần          |
| `provider.exhausted`      | Mọi tài khoản của nhà cung cấp đang hạ nhiệt (tối đa một lần cho mỗi nhà cung cấp cứ sau 10 phút)      |
| `connection.auth_failed`  | Một tài khoản xác thực không thành công hoặc cần xác thực lại (yêu cầu đăng ký rõ ràng)                |
| `token.refresh_failed`    | Làm mới mã thông báo OAuth không thành công đối với kết nối của nhà cung cấp (yêu cầu đăng ký rõ ràng) |
| `test.ping`               | Sự kiện tổng hợp được điểm cuối thử nghiệm sử dụng                                                     |

Đăng ký chấp nhận `"*"` cho các sự kiện tiêu chuẩn. Thêm `"token.refresh_failed"` một cách rõ ràng để nhận thông báo làm mới OAuth, kể cả khi đăng ký `"*"`. Cảnh báo làm mới mang theo nhà cung cấp, kết nối ID và phân loại `refresh_failed` cố định. Thông tin xác thực và chi tiết lỗi ngược dòng được loại trừ.

> Lưu ý: bộ điều phối API có dây, nhưng các địa điểm gọi sản xuất cho một số sự kiện không phải `test.ping` vẫn đang cập bến. Kiểm tra `grep dispatchEvent` để xem đường dẫn nào hiện đang gọi bộ điều phối trong bản phát hành của bạn.

### `connection.auth_failed`

Đặt tên cho một tài khoản (kết nối) của nhóm nhà cung cấp không xác thực được, để nhà điều hành biết về thông tin đăng nhập bị thu hồi trong khi bộ định tuyến tiếp tục phục vụ khách hàng từ các tài khoản khác. Hai nguồn gửi nó:

- `stage: "request"`: một yêu cầu trực tiếp đã nhận được phán quyết xác thực 401/403 cho tài khoản này và bộ định tuyến đã tiếp tục. Tối đa một lần cho mỗi tài khoản cứ sau 10 phút. Yêu cầu có mã thông báo được làm mới kịp thời và thử lại thành công sẽ không gửi gì cả.
- `needsReauth: true`: trạng thái của tài khoản được chuyển sang `expired` (mã thông báo làm mới bị từ chối, mã thông báo làm mới bị thiếu, thông tin đăng nhập bị thu hồi). Gửi một lần mỗi tập, không bao giờ bị trừ; `stage` là `"request"` khi một yêu cầu trực tiếp gửi tài khoản và `"refresh"` để làm mới lý lịch và kiểm tra tình trạng. Một nhà cung cấp đã nghỉ hưu không được báo cáo.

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

`account` là tên hiển thị của kết nối hoặc email ẩn của nó. `code` là một mã máy ngắn (mã lỗi ngược dòng hoặc lớp lỗi của OmniRoute); văn bản miễn phí bị loại bỏ. Tải trọng không bao giờ mang mã thông báo, mã thông báo làm mới hoặc nội dung phản hồi ngược dòng.

Giống như `token.refresh_failed`, sự kiện này không nằm trong phạm vi đăng ký `*` : webhook chỉ nhận được sự kiện này khi danh sách sự kiện của nó có tên `connection.auth_failed`.

## Ngành kiến trúc

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Nhân viên bắt đầu với máy chủ Node.js và tiếp tục việc giao hàng đang chờ xử lý sau khi khởi động lại. Mỗi lần phân phối được xếp hàng đều mang cùng một `X-Webhook-Id` trong tất cả các lần thử. Việc khởi động lại sau khi người nhận chấp nhận yêu cầu và trước khi SQLite ghi lại kết quả có thể gây ra sự trùng lặp. Người nhận có thể sử dụng ID để loại bỏ trùng lặp.

## Ký bằng HMAC

Khi một webhook có `secret`, OmniRoute ký nội dung JSON và gửi:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <sự kiện>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<HMAC-SHA256(secret, nội dung) dạng hex>
```

> Tên header sử dụng tiền tố `X-Webhook-*` (không phải `X-OmniRoute-*`). Giá trị chữ ký
> có dạng `sha256=<hex>` — hãy xác minh toàn bộ tiền tố.

Nếu `createWebhook` được gọi mà không có secret, mô-đun DB sẽ tạo một secret
(`whsec_<48 hex>`) để tất cả webhook đều được ký theo mặc định.

### Xác minh tại trình nhận

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Luôn xác minh dựa trên nội dung yêu cầu **thô**, trước khi thực hiện bất kỳ thao tác phân tích cú pháp JSON nào.

## Chính sách thử lại và thất bại

Việc giao hàng theo hàng đợi sử dụng chính sách sau:

- Thời gian chờ 10 giây cho mỗi lần thử (`AbortController`).
- HTTP 2xx được coi là thành công.
- HTTP 4xx và các đích đến bị chặn sẽ không thành công nếu không thử lại. Các chuyển hướng được kiểm tra bởi bộ phận bảo vệ URL gửi đi ở mỗi bước nhảy.
- HTTP 5xx và các lỗi mạng được thử lại với thời gian chờ theo cấp số nhân: `2^attempt * 1000 ms` (1 giây, 2 giây, 4 giây).
- Sau bốn lần thử, việc giao hàng được ghi nhận là không thành công.
- Mỗi lần phân phối sẽ cập nhật `last_triggered_at`, `last_status` và đặt lại hoặc tăng `failure_count`.
- Webhook có `failure_count >= 10` sẽ tự động bị tắt.

## Cơ sở dữ liệu

Bảng `webhooks` (di chuyển `011_webhooks.sql`):

| Cột                 | Kiểu    | Ghi chú                                                |
| ------------------- | ------- | ------------------------------------------------------ |
| `id`                | TEXT PK | UUID                                                   |
| `url`               | TEXT    | Điểm đến URL                                           |
| `events`            | TEXT    | mảng JSON ; `["*"]` mặc định                           |
| `secret`            | TEXT    | bí mật HMAC (được tạo tự động nếu không được cung cấp) |
| `enabled`           | INT     | 0/1; mặc định là 1                                     |
| `description`       | TEXT    | Nhãn người tùy chọn                                    |
| `created_at`        | TEXT    | `datetime('now')`                                      |
| `last_triggered_at` | TEXT    | Cập nhật mỗi lần thử giao hàng                         |
| `last_status`       | INT     | trạng thái HTTP của lần thử cuối cùng (mạng 0 = )      |
| `failure_count`     | INT     | Đặt lại về 0 nếu thành công, + 1 nếu thất bại          |

Lịch sử phân phối được lưu giữ trong bảng `webhook_deliveries` chuyên dụng (di chuyển `069_webhook_deliveries.sql`) khi quá trình phân phối đạt đến kết quả cuối cùng, ngoài các bộ đếm tổng hợp trên hàng `webhooks`. Bảng `webhook_delivery_queue` lưu trữ các tải trọng đang chờ xử lý, số lần thử và lịch trình thử lại cho đến khi hoàn thành. Siêu dữ liệu loại (Slack / Discord / Telegram / máy biến áp tải trọng tùy chỉnh) đã được thêm bởi `070_webhooks_kind_metadata.sql`.

## REST API

Tất cả các điểm cuối đều yêu cầu xác thực quản lý (`requireManagementAuth`).

| Điểm cuối                       | Phương pháp | Sự miêu tả                                   |
| ------------------------------- | ----------- | -------------------------------------------- |
| `/api/webhooks`                 | GET         | Liệt kê webhooks (bí mật bị che giấu)        |
| `/api/webhooks`                 | POST        | Tạo webhook                                  |
| `/api/webhooks/[id]`            | GET         | Chi tiết webhook (hoàn toàn bí mật)          |
| `/api/webhooks/[id]`            | PUT         | Cập nhật các trường                          |
| `/api/webhooks/[id]`            | DELETE      | Di dời                                       |
| `/api/webhooks/[id]/test`       | POST        | Bắn `test.ping` (không thử lại)              |
| `/api/webhooks/[id]/deliveries` | GET         | Những lần thử gửi gần đây cho một webhook    |
| `/api/webhooks/validate-url`    | POST        | Xác thực URL trước chuyến bay (bảo vệ SSRF ) |

`GET /api/webhooks` che giấu bí mật về `<first 10 chars>...` để tránh bị rò rỉ trên các trang danh sách. Sử dụng `[id]` GET khi bạn thực sự cần bí mật.

### Tạo webhook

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

Nếu `secret` bị bỏ qua, máy chủ sẽ tạo bí mật `whsec_<hex>` và trả về nó trong phản hồi.

### Kiểm tra webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Trả về `{ delivered, status, error }`. Không có lần thử lại nào được thử — hữu ích để nhanh chóng xác thực rằng người nhận chấp nhận tải trọng và chữ ký.

## Bảng điều khiển

Trang bảng điều khiển tại `/dashboard/webhooks` (xem
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) cung cấp:

- Tạo/chỉnh sửa webhook bằng trình chọn sự kiện
- Chỉ báo trạng thái (đang hoạt động / không hoạt động / bị lỗi) dựa trên `enabled`,
  `failure_count` và `last_status`
- Gửi thử nghiệm chỉ bằng một lần nhấp
- Nút bật/tắt thủ công

## Ví dụ payload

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
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Cấu trúc trường cho các sự kiện không phải `test.ping` được xác định bởi các vị trí gọi phát ra
chúng; hãy coi đối tượng `data` là tương thích về sau (có thể thêm trường, không phụ thuộc vào
việc trường nào đó không tồn tại).

## Các phương pháp hay nhất

- **Xác minh chữ ký trong mỗi lần gửi** dựa trên phần thân thô — giúp ngăn chặn
  các yêu cầu POST giả mạo từ bất kỳ ai đoán được URL webhook của bạn.
- **Phản hồi bằng mã 2xx trong vòng khoảng 5 giây** — bộ điều phối hết thời gian chờ sau 10 giây. Các
  bên nhận chậm sẽ làm tiêu tốn số lần thử lại và tăng `failure_count`.
- **Thiết kế các trình xử lý có tính lũy đẳng** — cơ chế thử lại và ngữ nghĩa gửi ít nhất một lần
  đồng nghĩa với việc có thể xuất hiện dữ liệu trùng lặp.
- **Chỉ đăng ký tối thiểu** — chỉ liệt kê những sự kiện bạn thực sự sử dụng; `"*"` sẽ
  làm tăng chi phí trên các bên nhận mà bạn không kiểm soát.
- **Theo dõi `failure_count`** — các endpoint sẽ tự động bị vô hiệu hóa sau 10 lần
  thất bại liên tiếp; đặt lại bằng cách gọi `PUT /api/webhooks/[id]` với `enabled: true`
  sau khi đã khắc phục bên nhận.
- **Luân chuyển secret định kỳ** — dùng `PUT` để đặt `secret` mới, triển khai giá trị mới
  tới bên nhận và xác nhận qua endpoint thử nghiệm.

## Xem thêm

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — toàn bộ bề mặt API quản lý
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ngữ nghĩa circuit breaker / cooldown
  đằng sau các lỗi nhà cung cấp được hiển thị qua `request.failed`
- Mã nguồn: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
