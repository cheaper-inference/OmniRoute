# OmniRoute A2A Server Documentation (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — OmniRoute như một tác nhân định tuyến thông minh

Bề mặt A2A có hai giao diện:

- **JSON-RPC 2.0** tại `POST /a2a` (điểm truy cập chuẩn, được định nghĩa trong `src/app/a2a/route.ts`).
- **REST** trong `/api/a2a/*` dành cho bảng điều khiển và công cụ (trạng thái, danh sách tác vụ, hủy).

Các tác vụ được theo dõi bởi `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL mặc định là 5 phút). Các kỹ năng được điều phối thông qua `A2A_SKILL_HANDLERS` trong `src/lib/a2a/taskExecution.ts`.

## Khám phá tác nhân

```bash
curl http://localhost:20128/.well-known/agent.json
```

Trả về Agent Card mô tả các khả năng, kỹ năng và yêu cầu xác thực của OmniRoute.

Trường `version` của Agent Card được lấy từ `process.env.npm_package_version` (xem `src/app/.well-known/agent.json/route.ts:13`), vì vậy trường này luôn được tự động đồng bộ với `package.json` trong mỗi bản phát hành.

---

## Xác thực

Tất cả yêu cầu tới `/a2a` đều yêu cầu khóa API thông qua tiêu đề `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Nếu không có khóa API nào được cấu hình trên máy chủ, bước xác thực sẽ được bỏ qua.

## Kích hoạt

A2A được kiểm soát bằng nút chuyển đổi **Endpoints → A2A** và bị tắt theo mặc định. Khi bị tắt,
`GET /api/a2a/status` báo cáo `status: "disabled"` và `online: false`; các lệnh gọi JSON-RPC tới
`POST /a2a` trả về HTTP 503 với mã lỗi JSON-RPC `-32000`.

---

## Phương thức JSON-RPC 2.0

### `message/send` — Thực thi đồng bộ

Gửi tin nhắn đến một kỹ năng và chờ phản hồi đầy đủ.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a hello world in Python"}],
      "metadata": {"model": "auto", "combo": "fast-coding"}
    }
  }'
```

Đối với `smart-routing`, `metadata.combo` là ghi đè rõ ràng của `metadata.model` cho yêu cầu cổng; nó được gửi dưới dạng `model` thực, không phải dưới dạng trường `x-combo` JSON bị bỏ qua. Ủy quyền theo mục tiêu và khóa API thông thường của cổng vẫn được áp dụng. Một kết hợp không hợp lệ hoặc trống sẽ bị từ chối.

Kết quả cho thấy `requested_combo` (ý định của người gọi), `dispatched_model` (yêu cầu cổng thực tế), `response_model` (phản hồi của cổng) và `confirmed_combo`. Trường cuối cùng là `null` trừ khi cổng xác định rõ ràng một tổ hợp. quyết định A2A chỉ ghi lại việc thực thi thuộc tính cho một kết hợp đã được xác nhận, giữ lại yêu cầu chưa được xác nhận dưới dạng `requestedCombo`.

**Phản ứng:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": {
    "task": { "id": "uuid", "state": "completed" },
    "artifacts": [{ "type": "text", "content": "..." }],
    "metadata": {
      "routing_explanation": "Selected claude-sonnet via provider \"anthropic\" (latency: 1200ms, cost: $0.003)",
      "requested_combo": "fast-coding",
      "confirmed_combo": null,
      "dispatched_model": "fast-coding",
      "response_model": "claude-sonnet",
      "cost_envelope": { "estimated": 0.005, "actual": 0.003, "currency": "USD" },
      "resilience_trace": [
        { "event": "primary_selected", "provider": "anthropic", "timestamp": "..." }
      ],
      "policy_verdict": { "allowed": true, "reason": "within budget and quota limits" }
    }
  }
}
```

#### Chế độ không chặn — `configuration.returnImmediately`

`message/send` chờ kỹ năng theo mặc định. Với `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; tên nguyên mẫu `return_immediately` cũng được chấp nhận), phản hồi sẽ quay lại ngay khi tác vụ được tạo trong khi kỹ năng vẫn tiếp tục chạy. Thực hiện theo nhiệm vụ với `tasks/get` cho đến khi trạng thái của nó là `completed` (các tạo phẩm đang thực hiện nhiệm vụ), `failed` (một kỹ năng thất bại để lại một tạo tác `error` mang thông điệp; một nhiệm vụ tồn tại lâu hơn TTL của nó có một mảng `artifacts` trống và mục nhập `events` cuối cùng của nó mang thông báo, `Task expired` hoặc `TTL expired`) hoặc `cancelled`. Kết quả `metadata` của kỹ năng (đối với `smart-routing`: giải thích định tuyến, đường bao chi phí, phán quyết chính sách) không được lưu trữ trong tác vụ: `tasks/get` trả về các tạo phẩm và chỉ có câu trả lời chặn hoặc luồng mang siêu dữ liệu đó.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a long report"}],
      "configuration": {"returnImmediately": true}
    }
  }'
```

**Phản ứng:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Được gọi là `SendMessage`, yêu cầu tương tự sẽ trả lời `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Sau đó, một máy khách A2A 1.0 sẽ thực hiện nhiệm vụ bằng `GetTask` và dừng nó bằng `CancelTask`.

Một tác vụ tồn tại trong 5 phút: một tác vụ vẫn chạy khi TTL của nó hết hạn được đánh dấu `failed`. Kỹ năng `smart-routing` cũng giới hạn cuộc gọi ngược dòng của nó, theo mặc định là 30 giây; đặt `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` cho các yêu cầu dài hơn.

### `message/stream` — SSE Truyền phát

Tương tự như `message/send` nhưng trả về Sự kiện do máy chủ gửi để phát trực tuyến theo thời gian thực.

```bash
curl -N -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/stream",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Explain quantum computing"}]
    }
  }'
```

**sự kiện SSE :**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Trạng thái nhiệm vụ truy vấn

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Tên A2A 1.0 là `GetTask`, với nhiệm vụ trong `params.id`. Kết quả của nó là chính nhiệm vụ, không có trình bao bọc `task` : trạng thái ở `status.state` (`"TASK_STATE_COMPLETED"`), văn bản của một nhiệm vụ đã hoàn thành nằm ở `artifacts` và `status.message` và một nhiệm vụ thất bại cho biết lý do tại sao ở `status.message`.

### `tasks/cancel` — Hủy tác vụ

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Tên A2A 1.0 là `CancelTask`. Nó trả về tác vụ theo cách `GetTask` thực hiện, với trạng thái `"TASK_STATE_CANCELED"`.

---

## Kỹ năng có sẵn

OmniRoute bộc lộ 6 kỹ năng A2A có trong `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Mỗi mô-đun kỹ năng tồn tại trong `src/lib/a2a/skills/`.

| Kỹ năng               | ID                   | Sự miêu tả                                                                                                                                   | Thẻ                         | Ví dụ                                                      |
| :-------------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------- | :--------------------------------------------------------- |
| Định tuyến thông minh | `smart-routing`      | Định tuyến lời nhắc thông qua provider/combo tối ưu bằng cách sử dụng tính năng ghi điểm + của công cụ kết hợp OmniRoute                     | định tuyến, nhà cung cấp    | "Định tuyến lời nhắc này thông qua mô hình tốt nhất"       |
| Quản lý hạn ngạch     | `quota-management`   | Báo cáo trạng thái hạn ngạch của mỗi nhà cung cấp, giúp người gọi quyết định thời điểm throttle/switch                                       | hạn ngạch, nhà cung cấp     | "Kiểm tra hạn ngạch cho nhân loại"                         |
| Khám phá nhà cung cấp | `provider-discovery` | Liệt kê các nhà cung cấp đã cài đặt với các khả năng, cờ cấp miễn phí, trạng thái OAuth                                                      | nhà cung cấp, khám phá      | "Có những nhà cung cấp nào?"                               |
| Phân tích chi phí     | `cost-analysis`      | Ước tính chi phí của một request/conversation dựa trên danh mục + sử dụng gần đây                                                            | chi phí, cách sử dụng       | "Ước tính chi phí cho cuộc trò chuyện này"                 |
| Báo cáo sức khỏe      | `health-report`      | Tổng hợp bộ ngắt mạch, thời gian hồi chiêu, trạng thái khóa cho mỗi nhà cung cấp                                                             | sức khỏe, khả năng phục hồi | "Hiển thị tình trạng sức khỏe của tất cả các nhà cung cấp" |
| Liệt kê khả năng      | `list-capabilities`  | Trả về danh mục Kỹ năng đặc vụ gồm 45 mục đầy đủ (23 API + 21 CLI + 1 config) dưới dạng bảng đánh dấu với SKILL.md URLs thô để chèn ngữ cảnh | danh mục, khám phá, kỹ năng | "Liệt kê tất cả các khả năng OmniRoute "                   |

> Thẻ Đại lý phải được giữ phù hợp với danh mục nhà cung cấp 590 trực tiếp; số lượng nhà cung cấp và siêu dữ liệu free/no-auth có nguồn gốc từ sổ đăng ký thời gian chạy.

### Chi tiết kỹ năng `list-capabilities`

Kỹ năng `list-capabilities` đặc biệt hữu ích cho các tác nhân bên ngoài cần khám phá những gì OmniRoute bộc lộ trước khi gửi cuộc gọi API. Nó trả về một tạo phẩm bảng đánh dấu có cấu trúc:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Mỗi hàng bao gồm cột `rawUrl` để các tổng đài viên có thể tìm nạp toàn bộ SKILL.md ngay lập tức. Trường `metadata.totalSkills` phản ánh kích thước danh mục (45 ngày nay). Thực hiện: `src/lib/a2a/skills/listCapabilities.ts`. Xem thêm [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (phụ trợ)

Điểm cuối JSON-RPC `/a2a` là điểm vào A2A chuẩn. Điểm cuối REST bên dưới cung cấp quyền truy cập phụ trợ cho bảng thông tin và công cụ bên ngoài:

| Điểm cuối                    | Phương pháp | Sự miêu tả                                                       | Xác thực                                                                                                 |
| :--------------------------- | :---------- | :--------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET         | Trạng thái máy chủ, kỹ năng đã đăng ký                           | (công cộng)                                                                                              |
| `/api/a2a/tasks`             | GET         | Liệt kê các nhiệm vụ với bộ lọc                                  | quản lý hoặc khóa API (xem bên dưới)                                                                     |
| `/api/a2a/tasks/[id]`        | GET         | Nhận nhiệm vụ bằng ID                                            | quản lý hoặc khóa API (xem bên dưới)                                                                     |
| `/api/a2a/tasks/[id]/cancel` | POST        | Hủy tác vụ đang chạy                                             | quản lý hoặc khóa API (xem bên dưới)                                                                     |
| `/.well-known/agent.json`    | GET         | Thẻ đại lý (khám phá A2A )                                       | (công khai, được lưu trong bộ nhớ đệm 3600 giây)                                                         |
| `/api/a2a/tasks`             | POST        | Phái đoàn trong nước đến đội OmniConductor (Nhạc trưởng PRD RF5) | giống như `GET`, cộng với `OMNIROUTE_API_KEY` nếu được đặt trong khi `REQUIRE_API_KEY` tắt; `a2aEnabled` |

Ai đi qua các tuyến `/api/a2a/tasks*` tùy thuộc vào cài đặt đăng nhập và khóa API:

- `requireLogin=true` (mặc định): phần mềm trung gian chỉ thừa nhận thông tin xác thực quản lý (phiên bảng điều khiển, khóa `manage` -scope API, mã thông báo truy cập `oma_` ) và `OMNIROUTE_API_KEY`. Khóa suy luận đơn giản nhận được `403`. Trong tiêu đề `Authorization` phần mềm trung gian chỉ lấy `OMNIROUTE_API_KEY` là `Bearer <key>`; một phím trống hoặc một tab sau `Bearer` nhận được `401`.
- `requireLogin=false` hoặc cửa sổ lặp lại trước khi tham gia: với `REQUIRE_API_KEY=true` mọi khóa OmniRoute API hợp lệ hoặc thông tin xác thực quản lý đều được chấp nhận và người gọi ẩn danh sẽ nhận được `401`; với `REQUIRE_API_KEY` tắt các tuyến đường đang mở.
- `POST /api/a2a/tasks` cũng yêu cầu `OMNIROUTE_API_KEY` trong tiêu đề `Authorization` khi biến đó được đặt và `REQUIRE_API_KEY` bị tắt. Các tiêu đề khác, chẳng hạn như `x-api-key`, không được tính ở đó. Khi đăng nhập hoặc trước khi đăng nhập, khóa sẽ được chuyển có hoặc không có tiền tố `Bearer` ; khi đăng nhập, chỉ `Bearer <key>` mới vượt qua được phần mềm trung gian.

Trong trường hợp cần có thông tin xác thực, mã thông báo `read` -scope `oma_` chỉ hoạt động cho `GET`.

**Đoàn trưởng trong nước (`POST /api/a2a/tasks`):** các đại lý A2A bên ngoài ủy quyền công việc mã hóa cho nhóm OmniConductor thông qua OmniRoute. Nội dung: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — chỉ các kỹ năng của đội nhạc trưởng (những kỹ năng được thông báo trên Thẻ đại lý) mới có thể được ủy quyền; `metadata.conductor.repo.url` là bắt buộc (nhóm hoạt động trên kho git). Tuyến đường chuyển sang `POST /v1/tasks` của trung tâm bằng cách sử dụng `CONDUCTOR_ORCHESTRATOR_TOKEN` phía máy chủ (dự phòng `CONDUCTOR_HUB_TOKEN`) và trả về `201 { conductor_task_id, state: "submitted" }`; trạng thái nhiệm vụ quay trở lại qua gương SSE→A2A (RF1) và hiển thị qua `GET /api/a2a/tasks?skill=conductor`.

---

## Thêm một kỹ năng mới

1. **Tạo tập tin kỹ năng:** `src/lib/a2a/skills/<your-skill>.ts`

   Xuất hàm không đồng bộ `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Thực hiện theo hình dạng của các kỹ năng hiện có như `smartRouting.ts`. Nếu kỹ năng gọi lại OmniRoute qua HTTP, hãy tạo tiêu đề bằng `buildSelfLoopHeaders(caller)` từ `src/lib/a2a/selfLoopAuth.ts` để cuộc gọi chạy bằng khóa của người gọi A2A chứ không phải `OMNIROUTE_API_KEY` và chuyển `redirect: "error"` đến `fetch` để chuyển hướng không bao giờ lấy được khóa. Người trợ giúp chỉ xây dựng các tiêu đề; mỗi kỹ năng sẽ tự thiết lập chính sách chuyển hướng. Nó ném `UnsafeSelfLoopTargetError` thay vì đính kèm khóa khi URL cơ sở được giải quyết là http đơn giản bên ngoài mạng riêng (loopback, vùng chứa hoặc tên dịch vụ và địa chỉ riêng đều được) hoặc giữ thông tin xác thực, do đó, một kỹ năng nuốt các cuộc gọi bị từ chối phải ghi lại lỗi đó.

2. **Đăng ký xử lý:** trong `src/lib/a2a/taskExecution.ts`, thêm một mục vào `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Hiển thị trong Thẻ đại lý:** trong `src/lib/a2a/agentCardMetadata.ts` (được chia sẻ bởi `/.well-known/agent.json` và `/.well-known/agent-card.json`), nối vào mảng `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Viết bài kiểm tra:** `tests/unit/a2a-<your-skill>.test.ts`. Che đường dẫn lỗi + đường dẫn hạnh phúc.

5. **Tài liệu** kỹ năng mới trong bảng `Available Skills` của tệp này.

---

## TTL của tác vụ

Các tác vụ hết hạn sau `ttlMinutes` (mặc định 5 phút) — được cấu hình trong hàm khởi tạo `A2ATaskManager` tại `src/lib/a2a/taskManager.ts:82`. Để tùy chỉnh, hãy phân nhánh phần khởi tạo `A2ATaskManager` và truyền một giá trị khác (ví dụ: `new A2ATaskManager(15)` để đặt TTL là 15 phút). Một khoảng thời gian chạy nền sẽ quét các tác vụ đã hết hạn sau mỗi 60 giây.

---

## Vòng đời của tác vụ

```
đã gửi → đang xử lý → hoàn tất
                      → thất bại
                      → đã hủy
```

- Theo mặc định, các tác vụ hết hạn sau 5 phút (xem [TTL của tác vụ](#task-ttl))
- Các trạng thái kết thúc: `completed`, `failed`, `cancelled`
- Nhật ký sự kiện theo dõi mọi lần chuyển đổi trạng thái

---

## Mã lỗi

| Mã     | Ý nghĩa                                   |
| :----- | :---------------------------------------- |
| -32700 | Lỗi phân tích cú pháp (JSON không hợp lệ) |
| -32600 | Yêu cầu không hợp lệ / Chưa được ủy quyền |
| -32601 | Không tìm thấy phương thức hoặc kỹ năng   |
| -32602 | Tham số không hợp lệ                      |
| -32603 | Lỗi nội bộ                                |
| -32000 | Điểm cuối A2A đã bị vô hiệu hóa           |

---

## Ví dụ tích hợp

### Python (yêu cầu)

```python
import requests

resp = requests.post("http://localhost:20128/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {
        "skill": "smart-routing",
        "messages": [{"role": "user", "content": "Hello"}]
    }
}, headers={"Authorization": "Bearer YOUR_KEY"})

result = resp.json()["result"]
print(result["artifacts"][0]["content"])
print(result["metadata"]["routing_explanation"])
```

### TypeScript (tìm nạp)

```typescript
const resp = await fetch("http://localhost:20128/a2a", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_KEY",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: "1",
    method: "message/send",
    params: {
      skill: "smart-routing",
      messages: [{ role: "user", content: "Hello" }],
    },
  }),
});
const { result } = await resp.json();
console.log(result.metadata.routing_explanation);
```
