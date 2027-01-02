# Compliance & Audit (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Nguồn của sự thật:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute ghi lại các hành động quản trị, sự kiện xác thực, các thay đổi trong vòng đời thông tin xác thực của nhà cung cấp và các lệnh gọi công cụ MCP vào các bảng kiểm tra được SQLite hỗ trợ. Trang này bao gồm những gì được ghi lại, nơi nó tồn tại, thời gian lưu giữ, cách các khóa API có thể chọn không tham gia và cách truy vấn dữ liệu.

Việc triển khai nằm trong `src/lib/compliance/index.ts` (T-43 — "Kiểm soát tuân thủ") và `src/lib/compliance/providerAudit.ts`. Ghi kiểm tra không bao giờ ném: nếu có lỗi, lệnh gọi sẽ bị nuốt trong âm thầm nên việc ghi nhật ký kiểm tra không thể phá vỡ luồng yêu cầu chính.

## Những gì được ghi lại

### Sự kiện kiểm toán hành chính (`audit_log`)

Mỗi cuộc gọi đến `logAuditEvent({ action, actor, target, details, ... })` tạo ra một hàng. Chuỗi hành động tuân theo mẫu `domain.verb` (hoặc `domain.verb.outcome`). Các loại hành động trong cây đã được xác nhận bao gồm:

| Hoạt động                            | Nguồn                                                               |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Mỗi mục ghi lại `action`, `actor` (mặc định là `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` và `timestamp`. Các khóa nhạy cảm (`apiKey`, `accessToken`, `refreshToken`, `password`, bất cứ thứ gì khớp với `*token`/`*secret`/`*apikey`, v.v.) được xử lý đệ quy thành `"[redacted]"` trước khi hàng được ghi.

Các hàng `api_key.auth.touch` ghi lại siêu dữ liệu khóa API thành công và các lần đọc khám phá (GET/HEAD) không bao giờ đạt đến nhật ký yêu cầu: khóa nào, thời điểm và đường dẫn chuẩn hóa, được kết hợp lại và giới hạn ở 1.000 hàng. Các khóa có `noLog` và khóa môi trường bị bỏ qua. Địa chỉ IP và tác nhân người dùng của người gọi chỉ được thêm khi cờ tính năng `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` bật (tắt theo mặc định).

### lệnh gọi công cụ MCP (`mcp_tool_audit`)

Mỗi lệnh gọi công cụ MCP ghi một hàng thông qua `open-sse/mcp-server/audit.ts`. Lược đồ (từ `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Cột              | Ghi chú                                      |
| ---------------- | -------------------------------------------- |
| `id`             | tự động tăng                                 |
| `tool_name`      | mã định danh công cụ MCP                     |
| `input_hash`     | sha256 của đầu vào (không lưu trữ tải trọng) |
| `output_summary` | tóm tắt ngắn gọn, cắt ngắn                   |
| `duration_ms`    | thời gian trên tường                         |
| `api_key_id`     | người gọi (nullable)                         |
| `success`        | `1` / `0`                                    |
| `error_code`     | mã lỗi thiết bị đầu cuối bị lỗi              |
| `created_at`     | dấu thời gian ISO                            |

### Nhật ký yêu cầu/sử dụng

Đây là phương pháp đo lường hoạt động từ xa (không phải kiểm tra quản trị viên nghiêm ngặt) nhưng có chung quy trình lưu giữ:

- `usage_history` — tổng hợp mức sử dụng theo yêu cầu
- `call_logs` — nhật ký đầy đủ theo yêu cầu (tùy thuộc vào giới hạn hàng, xem bên dưới)
- nhật ký lưu lượng proxy `proxy_logs` — (tùy thuộc vào giới hạn hàng)
- Nhật ký yêu cầu chi tiết cũ của `request_detail_logs` — (vẫn được cắt bớt nếu có)

## Lược đồ lưu trữ

`audit_log` được tạo theo cơ chế trì hoãn bởi `ensureAuditLogSchema()` trong lần sử dụng đầu tiên:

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

Các chỉ mục được tạo trên `timestamp`, `action`, `actor`, `resource_type`,
`status` và `request_id`. Các cột còn thiếu trong cơ sở dữ liệu cũ được thêm qua
`ALTER TABLE` khi cần.

## Lưu giữ & Dọn dẹp

Các biện pháp kiểm soát môi trường để lưu giữ nhật ký và giới hạn hàng là:

| biến thể Env                | Mặc định | Áp dụng cho                                      |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Trang trí nắp hàng cho `call_logs`               |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Trang trí nắp hàng cho `proxy_logs`              |

Cả khởi động và dọn dẹp lịch sử sử dụng theo lịch trình đều sử dụng `retention.usageHistory`, được mở rộng khi cần thiết để bao gồm các cửa sổ giới hạn sử dụng đang hoạt động. Nếu thẻ khởi động không thể đọc được chính sách đó thì thẻ sẽ bỏ qua việc xóa lịch sử sử dụng.

`cleanupExpiredLogs()` chạy thẻ lưu giữ. Nó được lên lịch sau khi máy chủ khởi động từ `src/instrumentation-node.ts` mà không phải chờ đợi, vì vậy quá trình khởi động không đợi một lượng lớn `usage_history` tồn đọng đã hết hạn được cuộn lại và xóa. Thẻ chạy trong nền một UTC ngày cho mỗi câu lệnh và tạo ra giữa các ngày (việc tổng hợp và xóa mỗi ngày vẫn thực thi đồng bộ trên SQLite) và thẻ lưu giữ theo lịch trình sẽ tuần tự hóa phía sau nó thay vì chồng chéo. Mỗi lần chạy sẽ ghi lại một sự kiện kiểm tra `compliance.cleanup` với số lần xóa trên mỗi bảng và thẻ lịch sử sử dụng sẽ ghi lại một dòng tiến trình cho mỗi ngày đã xóa. Việc cắt nhật ký proxy được thực hiện theo đợt (`BATCH_SIZE = 5000`) để tránh các khóa ghi dài. Các hàng `call_logs` đã hết hạn và các hàng trên giới hạn `call_logs` sẽ bị xóa 500 hàng mỗi lần. Quá trình chuyển đến vòng lặp sự kiện sau mỗi đợt này, vì vậy các yêu cầu sẽ được phân phát ở giữa.

Việc dọn dẹp lịch sử yêu cầu thủ công tách biệt với việc lưu giữ. Trang Nhật ký yêu cầu gọi `POST /api/settings/purge-request-history`, xóa `call_logs`, `request_detail_logs` cũ và các tạo phẩm yêu cầu cục bộ trong `${DATA_DIR}/call_logs/`.

Giá trị mặc định được xác định bằng `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Chọn không tham gia `noLog` (mỗi khóa API )

Khóa API có thể được gắn cờ để lưu lượng cuộc gọi xuôi dòng của chúng không được ghi lại. Cờ nằm trên bảng `api_keys` (`no_log INTEGER DEFAULT 0`) và được phản chiếu vào bộ nhớ trong để tra cứu đường dẫn nóng.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Người trợ giúp (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — chuyển đổi mục nhập trong bộ nhớ
- `isNoLog(apiKeyId)` — đã kiểm tra trên đường dẫn yêu cầu; quay trở lại thời gian đọc được lưu trong bộ nhớ đệm 30 giây từ `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, được phân tách bằng dấu phẩy) — được tải sẵn vào bộ nhớ trong khi khởi động; hữu ích khi bạn không thể chuyển đổi cột trực tiếp

Các sự kiện kiểm tra hành chính (đăng nhập, thay đổi nhà cung cấp, lệnh gọi công cụ MCP, v.v.) được** không** bị ảnh hưởng bởi `noLog` — chỉ ghi nhật ký lưu lượng truy cập theo yêu cầu mới được chọn không tham gia.

### Từ chối theo yêu cầu (`x-omniroute-no-log`)

Khách hàng có thể chọn một yêu cầu suy luận duy nhất để duy trì tải trọng mà không cần tạo khóa chuyên dụng. Gửi `x-omniroute-no-log: true` theo yêu cầu (`1` và `yes` cũng được chấp nhận, không phân biệt chữ hoa chữ thường). Nó áp dụng cho mọi tuyến trò chuyện trong gia đình chạy qua trình xử lý trò chuyện: Hoàn thành trò chuyện, Phản hồi, Tin nhắn, Hoàn thành và đường dẫn tương thích với Gemini. Hàng nhật ký cuộc gọi vẫn được ghi với dấu thời gian, mô hình, nhà cung cấp, trạng thái, thời lượng và số lượng mã thông báo, nhưng `request_body`, `response_body`, tóm tắt yêu cầu và tạo phẩm quy trình bị bỏ qua.

Tiêu đề là ORed với cờ khóa: khóa không ghi nhật ký vẫn không ghi nhật ký bất kể tiêu đề là gì và tiêu đề không thể bật lại tính năng ghi nhật ký cho khóa không ghi nhật ký. Tiêu đề bị loại bỏ trước khi yêu cầu được chuyển tiếp ngược dòng.

Tiêu đề này làm** không** vô hiệu hóa trích xuất bộ nhớ hoặc bộ đệm ngữ nghĩa. Gửi `x-omniroute-no-memory: true` và `x-omniroute-no-cache: true` cùng với nó khi yêu cầu không được duy trì nội dung trong các hệ thống con đó.

## REST API

| Điểm cuối                   | Phương pháp | Sự miêu tả                                                         | Xác thực   |
| --------------------------- | ----------- | ------------------------------------------------------------------ | ---------- |
| `/api/compliance/audit-log` | `GET`       | Các mục kiểm tra của quản trị viên được phân trang bằng các bộ lọc | sự quản lý |
| `/api/mcp/audit`            | `GET`       | Các mục kiểm tra công cụ MCP được phân trang                       | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`       | Số liệu thống kê kiểm tra MCP tổng hợp                             | (open-sse) |

Không có điểm cuối xuất CSV được xuất hôm nay xuất — từ bảng điều khiển hoặc truy vấn trực tiếp cơ sở dữ liệu SQLite.

### Truy vấn `/api/compliance/audit-log`

Các thông số truy vấn được hỗ trợ (tất cả đều tùy chọn, tất cả đều sử dụng kết hợp `LIKE %value%` cho bộ lọc văn bản):

- `action`, `actor`, `target`, `resourceType` (hoặc `resource_type`), `status`, `requestId` (hoặc `request_id`)
- dấu thời gian `from` / `since`, `to` / `until` — ISO hoặc chỉ một ngày (`YYYY-MM-DD`). Chỉ một cuộc hẹn hò bắt đầu vào lúc nửa đêm UTC tính bằng `from` / `since` và bao gồm cả ngày đó, tính bằng UTC, tính bằng `to` / `until`
- `limit` ( `50` mặc định, `1` tối thiểu, `500` tối đa)
- `offset` ( `0` mặc định, `10_000` tối đa)

Phản hồi là một mảng JSON. Siêu dữ liệu phân trang được trả về trong các tiêu đề: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Bảng điều khiển

Bảng điều khiển hiển thị dữ liệu kiểm toán tại **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Trang này có hai tab:

- **Tuân thủ** (`ComplianceTab.tsx`) — các sự kiện kiểm toán quản trị từ
  `/api/compliance/audit-log`. Lọc theo loại sự kiện, mức độ nghiêm trọng (thông tin / cảnh báo
  / nghiêm trọng, được suy ra từ hành động + trạng thái) và phạm vi ngày. Mức độ nghiêm trọng
  được tính toán phía máy khách từ các chuỗi hành động/trạng thái.
- **MCP** (`McpAuditTab.tsx`) — kiểm toán công cụ MCP từ `/api/mcp/audit`, với
  các bộ lọc theo tên công cụ và trạng thái thành công/thất bại.

Cả hai tab đều phân trang với kích thước trang là `50` (tuân thủ) và `25` (MCP).

## Các hàm trợ giúp thông tin xác thực của nhà cung cấp

`src/lib/compliance/providerAudit.ts` cung cấp các hàm trợ giúp định hình dữ liệu được các
route quản lý nhà cung cấp sử dụng khi phát ra sự kiện thông tin xác thực:

- `summarizeProviderConnectionForAudit(connection)` — loại bỏ `apiKey`,
  `accessToken`, `refreshToken`, `idToken` và
  `providerSpecificData.consoleApiKey` trước khi ảnh chụp nhanh kết nối được
  ghi vào `details`.
- `getProviderAuditTarget(connection)` — tạo một chuỗi ổn định
  `"<provider>:<name|id>"` cho trường `target`.
- `extractProviderWarnings(...payloads)` — quét phản hồi của nhà cung cấp để tìm
  các cảnh báo về chính sách/an toàn (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) và
  đưa ra tối đa 5 kết quả, mỗi kết quả được cắt ngắn còn 400 ký tự.

## Các phương pháp hay nhất

- Đánh dấu các khóa API xử lý PII (pháp lý, y tế, v.v.) bằng `noLog: true`.
- Điều chỉnh `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` để đáp ứng
  chính sách lưu giữ của bạn. Giá trị mặc định 7 ngày mang tính thận trọng.
- Xuất bảng kiểm toán ra ngoài nền tảng (`sqlite3 dump`) theo bất kỳ chu kỳ nào
  mà chương trình tuân thủ của bạn yêu cầu — không có tính năng lưu trữ tích hợp sẵn.
- Theo dõi số lượng `auth.login.failed` và `auth.login.locked` để phát hiện
  các cuộc tấn công vét cạn.
- Khi thêm các điểm cuối quản trị mới, hãy gọi `logAuditEvent({ ... })` với chuỗi hành động
  `domain.verb.outcome` ổn định và truyền ngữ cảnh yêu cầu qua
  `getAuditRequestContext(request)` để IP và `requestId` được ghi lại
  tự động.

## Xem thêm

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — che giấu PII, tấn công chèn prompt
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — danh mục công cụ MCP và phạm vi
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — tài liệu tham khảo đầy đủ về biến môi trường
- Mã nguồn: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
