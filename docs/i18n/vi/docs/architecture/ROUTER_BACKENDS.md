# Router Backends & Embedded Services — architecture contract (ADR) (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Trạng thái:** Đã chấp nhận ·** Bối cảnh:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Hợp đồng:** `domain/routing/routerBackends.ts` (đăng ký đã nhập mã — có [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

ADR này xác định mối liên hệ giữa các công cụ tương thích với `ts` (gốc), `bifrost`, `cliproxy`, `9router` và VibeProxy, vì vậy những người đóng góp ngừng kết hợp hai thứ khác biệt về mặt kiến trúc. Nó ghi lại sổ đăng ký đã đánh máy được giới thiệu bởi công việc đăng ký phụ trợ bộ định tuyến như là nguồn thông tin chính xác duy nhất cho mô hình đó.

## Điểm khác biệt cốt lõi — hai trục trực giao

Vai trò của một engine được mô tả bằng **hai trục độc lập**, được mã hóa cùng nhau trong `RouterBackendDefinition` của registry:

1. **Vòng đời** (`RouterBackendLifecycle`) — _engine chạy như thế nào_:
   - `in-process` — chạy bên trong tiến trình Node của OmniRoute (pipeline TS gốc).
   - `supervised` — một tiến trình con cục bộ mà OmniRoute cài đặt/khởi động/dừng/kiểm tra tình trạng thông qua `ServiceSupervisor`, sau đó sử dụng dưới dạng một kết nối nhà cung cấp.
   - `external` — một endpoint HTTP mà OmniRoute gửi yêu cầu tới nhưng **không** quản lý (được cấu hình bằng URL cơ sở qua biến môi trường).
   - `disabled` — đã đăng ký nhưng không thể được chọn.
2. **Trục lựa chọn** (backend định tuyến relay) — _relay có gửi yêu cầu tới đó hay không_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` trong
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Sai lầm cần tránh: coi "dịch vụ nhúng" và "backend định tuyến" là cùng một danh sách. Chúng không giống nhau. Một engine `supervised` (9router/cliproxy) là một **kết nối nhà cung cấp được pipeline gốc sử dụng**, không phải một backend gửi yêu cầu relay thay thế. `bifrost` thì ngược lại — đây là một backend gửi yêu cầu relay mà (trước đây) chỉ ở dạng `external`.

## Cơ quan đăng ký — nguồn duy nhất của sự thật

Hợp đồng `domain/routing/routerBackends.ts` (mã có [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) khai báo mọi công cụ một lần, với vòng đời, khả năng, nhận dạng dịch vụ, cổng mặc định, cấu hình tình trạng và hỗ trợ đo từ xa. Người tiêu dùng tra cứu động cơ thông qua `getRouterBackend(id)`, `listRouterBackends()` và `listRouterBackendsByCapability(cap)` thay vì vỏ đặc biệt cho mỗi sidecar.

| Phần phụ trợ | Vòng đời     | Dịch vụ (trục A) | Phần phụ trợ rơle (trục B)     | Sức khỏe      | Cổng mặc định |
| ------------ | ------------ | ---------------- | ------------------------------ | ------------- | ------------- |
| `ts`         | `in-process` | —                | `ts` (bản địa)                 | —             | —             |
| `bifrost`    | `external`¹  | —¹               | `bifrost` / `auto`             | `/health`     | —             |
| `cliproxy`   | `supervised` | `cliproxy`       | — (nhà cung cấp)               | `/v1/models`  | 8317          |
| `9router`    | `supervised` | `9router`        | — (nhà cung cấp)               | `/api/health` | 20130         |
| `vibeproxy`  | `external`   | —                | — (bộ chuyển đổi nhà cung cấp) | `/v1/models`  | —             |

¹ Quảng cáo của Biblast lên dịch vụ nhúng `supervised` (installable/startable từ `/api/services/bifrost/`) được theo dõi trong [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; cho đến khi hợp nhất, Biblast là `external` -only (chỉ có thể truy cập thông qua `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) cho phép người gọi lọc theo những gì một công cụ thực sự có thể làm thay vì mã hóa cứng các nhánh cho mỗi id.

## Trục A — các dịch vụ nhúng (phía tiến trình được giám sát)

- **Registry của các tiến trình được giám sát:** `src/lib/services/bootstrap.ts` `SERVICES[]`
  (hiện tại: `9router`, `cliproxy`).
- **Thành phần quản lý vòng đời:** `src/lib/services/ServiceSupervisor.ts` — `start()` khởi chạy
  tiến trình con, chờ `waitForHealthy()` thành công, thu stdout/stderr vào một bộ đệm vòng;
  `stop()` thực hiện SIGTERM→SIGKILL; tất cả đều được tuần tự hóa bằng một khóa.
- **Kiểu union trạng thái** (`src/lib/services/types.ts`):
  `not_installed | stopped | starting | running | stopping | error`, cùng với
  `HealthState = healthy | unhealthy | unknown` trực giao.
- **Tại sao lại là một tiến trình riêng biệt (thay vì SDK trong cùng tiến trình)?** Việc cô lập tiến trình
  cho phép kiểm soát độc lập việc cài đặt/khởi động/dừng/tình trạng/nhật ký của từng sidecar và cho phép áp dụng
  cơ chế bảo vệ việc khởi chạy qua loopback. Việc mô hình hóa một adapter trong cùng tiến trình là công việc trong tương lai —
  cờ khả năng `native-hot-path` là nơi điều này sẽ được biểu thị.

### Hợp đồng route vòng đời (`/api/services/<tool>/…`)

Các mã trạng thái được thiết kế **riêng theo trạng thái/động từ/đường dẫn** — đây là hợp đồng,
không phải sự thiếu nhất quán:

| Lời gọi                      | Điều kiện                                 | Trạng thái                           |
| ---------------------------- | ----------------------------------------- | ------------------------------------ |
| `POST .../start`             | dịch vụ `not_installed`                   | **409** (điều kiện tiên quyết)       |
| `POST .../stop`              | đã dừng                                   | **200** (không thao tác, lũy đẳng)   |
| `GET .../status`             | OK                                        | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | lỗi khởi chạy tiến trình                  | **503** (tạm thời)                   |
| `GET .../status`, `.../stop` | lỗi không được bắt                        | **500**                              |
| `GET /api/services/<x>/logs` | công cụ `<x>` không xác định              | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | thiếu `X-Reveal-Confirm: yes`             | **403** (chỉ 9router)                |
| **bất kỳ** `/api/services/*` | bên gọi không thuộc loopback/LAN riêng tư | **403 LOCAL_ONLY**                   |

Tất cả nội dung lỗi đều được định dạng bởi `createErrorResponse()` →
`{ error: { message, type }, requestId }`, trong đó `type` được suy ra từ trạng thái
(`500→server_error`, `404→not_found`, `409→conflict`, còn lại là `invalid_request`) và là
giá trị phân biệt mà máy có thể xử lý. Các thông báo được làm sạch trước
(`sanitizeErrorMessage()`, Quy tắc Cứng #12).

**Cơ chế bảo vệ loopback** là nguồn phổ biến nhất gây ra `403`: `/api/services/` nằm trong
`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) và
`src/server/authz/policies/management.ts` từ chối mọi bên gọi không thuộc loopback / LAN riêng tư
**trước bước xác thực**, vì các route này khởi chạy tiến trình con (Quy tắc Cứng 15
và 17). Truy cập chúng thông qua một tunnel công khai sẽ trả về `403` theo thiết kế.

## Phần phụ trợ định tuyến chuyển tiếp trục B — (phía điều phối)

Đường dẫn proxy chuyển tiếp `/api/v1/relay/chat/completions` chọn một chương trình phụ trợ điều phối. `/v1/chat/completions` và `/v1/messages` đọc cùng một cài đặt thông qua `src/shared/services/bifrost/bifrostRouting.ts` và giữ một số yêu cầu trên đường dẫn gốc: xem [Điểm cuối Biblast](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Lựa chọn** (`resolveRelayRoutingBackend`): một chuyển đổi env toàn cầu duy nhất — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Nếu không được đặt, `auto` khi Bifrost được định cấu hình + được bật, nếu không thì `ts`.
- **Hành vi:**
  - `bifrost` (bắt buộc): Lỗi Biblast → cứng `502`, không có dự phòng. Một yêu cầu vẫn nguyên gốc (công tắc chỉnh sửa được bật hoặc nhân viên bảo vệ sẽ từ chối khách hàng) được phân phối bởi quy trình gốc.
  - `auto`: thử Biblast, trên failure/cooldown âm thầm chuyển sang bản gốc.
  - `ts` /hậu dự phòng: đường dẫn `open-sse` translator/executor gốc.
- **Thời gian hồi chiêu:** thời gian hồi chiêu lỗi per-`baseUrl` bằng `bifrostCooldown.ts`.

Lựa chọn là** tất cả hoặc không có gì ở cấp độ chuyển tiếp ngày hôm nay** — không có trao đổi công cụ theo nhà cung cấp hoặc theo yêu cầu trên `release/v3.8.43`. Cổng theo yêu cầu đang được thêm vào bởi công việc sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), cho phép `auto` chỉ định tuyến các nhà cung cấp đủ điều kiện trong bảng kê khai thông qua Biblast.

## Tích hợp dashboard

Dashboard dịch vụ thăm dò `GET /api/services/<tool>/status` mỗi 5 giây thông qua
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
trả về `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Không có provider ngữ cảnh khả dụng dùng chung —
mỗi component gọi hook cho từng công cụ. Khi `!res.ok`, hook hiện chỉ hiển thị một
thông báo `HTTP <status>` đơn thuần; việc ánh xạ trường `error.type` sang phần giải thích
dễ hiểu cho người dùng là một cải tiến UX đang được theo dõi, không phải thay đổi về hợp đồng.

## Hệ quả

- Các engine mới chỉ cần đăng ký một lần trong `ROUTER_BACKENDS`; các consumer nhận được chúng thông qua
  các truy vấn capability mà không cần thêm nhánh mới cho từng id.
- Câu hỏi "Đây là dịch vụ hay routing backend?" được trả lời bằng trường `lifecycle`, chứ không phải
  dựa vào danh sách mà một id tình cờ xuất hiện trong đó.
- Cơ chế giám sát Bifrost (#5817) và quá trình di chuyển hot path sang native (#5670) được xây dựng dựa trên
  hợp đồng dùng chung này thay vì xử lý đặc biệt từng sidecar.
