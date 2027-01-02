# Tunnels Guide (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Nguồn của sự thật:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute có thể hiển thị máy chủ cục bộ của nó (`http://localhost:20128`) với Internet công cộng thông qua ba đường hầm phụ trợ. Điều này hữu ích cho:

- lệnh gọi lại OAuth từ các nhà cung cấp đám mây (Antigravity, Gemini, Cursor) cần chuyển hướng URL có thể truy cập công khai.
- Chia sẻ phiên bản cục bộ của bạn với đồng đội mà không cần triển khai VM.
- Thử nghiệm trên thiết bị di động, từ xa hoặc qua mạng.

Tất cả ba chương trình phụ trợ đều được quản lý trong quá trình — OmniRoute starts/stops nhị phân cơ bản hoặc SDK từ bảng điều khiển hoặc REST API. Không cần thiết lập proxy ngược hoặc systemd.

## Tổng quan về các backend

| Backend                     | Tính ổn định                                       | Chi phí                | Thiết lập                                          |
| --------------------------- | -------------------------------------------------- | ---------------------- | -------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Tạm thời (URL thay đổi sau mỗi lần khởi động lại)  | Miễn phí               | Không cần — tự động cài đặt `cloudflared`          |
| **ngrok**                   | Ổn định khi cấu hình gói trả phí hoặc miền cố định | Gói miễn phí + trả phí | Yêu cầu tài khoản ngrok + authtoken                |
| **Tailscale Funnel**        | Ổn định theo từng nút trong tailnet của bạn        | Miễn phí cho cá nhân   | Yêu cầu cài đặt Tailscale + đăng nhập + ACL Funnel |

Các phần triển khai nằm trong `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` và `src/lib/tailscaleTunnel.ts`. Cả ba đều trả về một
đối tượng `status` có cấu trúc chung với các trường `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` và `lastError`, nhờ đó bảng điều khiển có thể hiển thị chúng
một cách thống nhất.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` chạy `cloudflared` dưới dạng tiến trình con. Nó hỗ trợ
hai chế độ, được chọn dựa trên việc có cung cấp cấu hình đường hầm được đặt tên hay không:

- **Đường hầm nhanh (mặc định).** Chạy `cloudflared tunnel --url
http://localhost:<apiPort>` và phân tích URL `*.trycloudflare.com` được cấp
  từ stdout. Các URL là tạm thời và thay đổi sau mỗi lần khởi động lại.
- **Đường hầm được đặt tên (tùy chọn).** Khi `CLOUDFLARED_CONFIG` trỏ đến một
  `config.yml` của cloudflared được quản lý cục bộ, OmniRoute chạy `cloudflared tunnel --no-autoupdate
--config <path> run`, cung cấp cho bạn một **tên máy chủ ổn định, có tên xác định**. Tệp cấu hình
  cung cấp UUID đường hầm, `credentials-file` và định tuyến `ingress`, vì vậy
  không truyền `--url` và không cần token của bảng điều khiển Zero Trust. `run` đọc
  thông tin xác thực từ đường dẫn tuyệt đối `credentials-file` trong tệp cấu hình — không cần
  `cert.pem` (tệp đó chỉ được dùng để quản lý vòng đời đường hầm).

Các hành vi chính:

- **Tự động cài đặt.** Trong lần sử dụng đầu tiên, OmniRoute tải xuống tệp nhị phân
  `cloudflared` mới nhất từ các bản phát hành GitHub chính thức (bản cài đặt được quản lý nằm trong
  `DATA_DIR/cloudflared/`). SHA256 của tài nguyên đã tải xuống được xác minh dựa trên
  bản kê khai phát hành trước khi thực thi.
- **Giám sát tiến trình.** PID của cloudflared và URL đã phân giải được lưu vào
  `quick-tunnel-state.json` để bảng điều khiển có thể khôi phục trạng thái sau khi tải lại.

### Thiết lập đường hầm được đặt tên (tên máy chủ ổn định)

1. Tạo một đường hầm được quản lý cục bộ bằng CLI cloudflared (chỉ một lần):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Tạo `~/.cloudflared/config.yml` để định tuyến tên máy chủ của bạn đến cổng API
   cục bộ của OmniRoute (mặc định là 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Trỏ OmniRoute đến tệp cấu hình và (khởi động lại) đường hầm:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # tùy chọn — ghi đè tên máy chủ mà OmniRoute báo cáo; nếu không, tên này được đọc từ
   # quy tắc ingress đầu tiên của tệp cấu hình:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Bật đường hầm theo cách tương tự như đường hầm nhanh (REST / bảng điều khiển / CLI
   bên dưới). Đường hầm được đặt tên không phát ra URL công khai để thu thập, vì vậy
   trạng thái sẵn sàng được phát hiện từ kết nối biên đã đăng ký của cloudflared, còn
   `publicUrl`/`apiUrl` được báo cáo từ `CLOUDFLARED_HOSTNAME` (hoặc tên máy chủ
   ingress đầu tiên trong tệp cấu hình).

### Bật / tắt qua REST

Endpoint sử dụng phần thân `{action: "enable" | "disable"}`, không phải các đường dẫn
`start`/`stop` riêng biệt. Yêu cầu xác thực quản trị (phiên quản trị viên hoặc khóa API
quản trị viên).

```bash
# Bật
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Trạng thái
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Tắt
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Hoặc qua bảng điều khiển: **Settings → Tunnels → Cloudflare**.

### Các biến môi trường tùy chọn

| Biến                                                 | Mục đích                                                                                                                                                                                                   |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Ghi đè đường dẫn tệp nhị phân. Nếu được đặt và hợp lệ, OmniRoute sẽ sử dụng tệp này thay vì tải xuống.                                                                                                     |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Giao thức truyền tải (mặc định là `http2`; cũng hỗ trợ `quic`, `auto`).                                                                                                                                    |
| `CLOUDFLARED_CONFIG`                                 | Đường dẫn đến tệp `config.yml` của cloudflared được quản lý cục bộ. Khi được đặt, OmniRoute sẽ chạy một đường hầm **được đặt tên/duy trì lâu dài** (`tunnel --config <path> run`) thay vì đường hầm nhanh. |
| `CLOUDFLARED_HOSTNAME`                               | Ghi đè tên máy chủ công khai được báo cáo của đường hầm được đặt tên (ví dụ: `ai.example.com`). Khi không được đặt, giá trị được đọc từ tên máy chủ `ingress` đầu tiên trong cấu hình.                     |

## 2. ngrok

`src/lib/ngrokTunnel.ts` sử dụng**`@ngrok/ngrok` SDK** (đang xử lý, không có quy trình con CLI ). Mô-đun gốc được nhập một cách lười biếng trong lần khởi động đầu tiên để các nền tảng không có tệp nhị phân dựng sẵn sẽ không làm hỏng ứng dụng khi khởi động.

### Điều kiện tiên quyết

1. Đăng ký tại <https://ngrok.com>.
2. Sao chép mã thông báo xác thực của bạn từ bảng điều khiển ngrok.
3. Cung cấp nó thông qua:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, hoặc
   - Bảng điều khiển:** Cài đặt → Đường hầm → ngrok** , hoặc
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, chỉ được chấp nhận từ máy này hoặc mạng cục bộ của nó (loopback hoặc LAN riêng tư, không bao giờ thông qua proxy ngược). Bảng điều khiển từ xa sẽ kích hoạt đường hầm với `NGROK_AUTHTOKEN` của máy chủ.

Nếu cả hai đều không được định cấu hình, trạng thái sẽ trả về `phase: "needs_auth"`.

### Bật/tắt qua REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Phản hồi bao gồm `publicUrl` được chỉ định (ví dụ `https://abcd-1234.ngrok-free.app`). Các miền, vùng và quy tắc chính sách tùy chỉnh phải được định cấu hình trong bảng điều khiển ngrok — OmniRoute chỉ chuyển tiếp URL mục tiêu cục bộ tới SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` điều phối hệ thống `tailscale` CLI để hiển thị cổng API cục bộ thông qua** Kênh** (đầu ra internet công cộng của Tailscale để phục vụ). Nó hỗ trợ toàn bộ vòng đời: cài đặt, đăng nhập, khởi động daemon, bật, tắt.

Việc triển khai gọi `tailscale funnel --bg <port>` (chế độ nền). URL công khai có hình dạng `https://<machine>.<tailnet>.ts.net/`.

### Điều kiện tiên quyết

1. Cài đặt Tailscale (hoặc để OmniRoute làm việc đó — xem điểm cuối `install` bên dưới).
2. Đăng nhập (`tailscale login` hoặc qua điểm cuối `login` của OmniRoute).
3. Bật Kênh cho tailnet của bạn trong bảng điều khiển dành cho quản trị viên Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Trên Linux và macOS, daemon (`tailscaled`) yêu cầu `sudo` điều khiển. Điểm cuối POST chấp nhận trường `sudoPassword` tùy chọn được chuyển tiếp đến bộ đệm mật khẩu MITM của OmniRoute(`getCachedPassword` / `setCachedPassword`) trong suốt thời gian của cuộc gọi. Windows sử dụng cài đặt dịch vụ mặc định tại `C:\Program Files\Tailscale\tailscale.exe`.

### Những gì kích hoạt và dừng thay đổi

OmniRoute quản lý một mục trong Tailscale: `/` trên cổng 443, trỏ đến cổng API của chính nó.

**Cho phép** mở mục đó. Khi cổng 443 đã được sử dụng bởi một mục nhập Tailscale khác hoặc khi không thể đọc được các mục nhập hiện tại, nó sẽ trả lời `409` kèm theo lý do và không thay đổi gì.

**Dừng lại** đóng mục nhập đó, sau đó đọc lại các mục nhập để xác nhận nó. Nếu điều đó không thể được xác nhận, nó sẽ trả lời `500`, đường hầm vẫn được đánh dấu là đã bật và bạn có thể kiểm tra trạng thái bằng `tailscale funnel status`. Câu trả lời có thêm hai trường:

| Cánh đồng | Giá trị          | Nghĩa                                                                           |
| --------- | ---------------- | ------------------------------------------------------------------------------- |
| `funnel`  | `closed`         | Kênh đã đóng                                                                    |
| `funnel`  | `closed_port`    | Kênh đã đóng và Kênh hiện đã tắt cho toàn bộ cổng 443                           |
| `funnel`  | `open_elsewhere` | Mục nhập của OmniRoute đã bị đóng, nhưng một mục khác vẫn giữ cổng 443 mở       |
| `daemon`  | `stopped`        | OmniRoute đã bắt đầu `tailscaled` và nó đã kết thúc                             |
| `daemon`  | `not_ours`       | OmniRoute không khởi động `tailscaled` nên nó vẫn chạy                          |
| `daemon`  | `needs_password` | OmniRoute đã bắt đầu `tailscaled`, nhưng cần `sudoPassword` để dừng nó          |
| `daemon`  | `unverified`     | Không chắc chắn rằng OmniRoute đã bắt đầu `tailscaled` hay nó đã kết thúc       |
| `daemon`  | `kept_in_use`    | OmniRoute đã bắt đầu `tailscaled`, nhưng một thứ khác được phục vụ thông qua nó |

Trên Windows, Tailscale là dịch vụ của toàn bộ máy và OmniRoute không bao giờ dừng nó.

### điểm cuối REST

Tailscale có bề mặt phong phú hơn các chương trình phụ trợ khác vì việc cài đặt, đăng nhập, daemon và đường hầm là những mối quan tâm riêng biệt.

| Điểm cuối                             | Phương pháp | Mục đích                                                                 |
| ------------------------------------- | ----------- | ------------------------------------------------------------------------ |
| `/api/tunnels/tailscale`              | `GET`       | Trạng thái đường hầm tổng hợp (`phase`, `tunnelUrl`, `apiUrl`, v.v.)     |
| `/api/tunnels/tailscale/check`        | `GET`       | Kiểm tra cấp độ thấp hơn: đã cài đặt? đăng nhập? daemon đang chạy?       |
| `/api/tunnels/tailscale/install`      | `POST`      | Cài đặt Tailscale (Sự kiện tiến trình phát trực tuyến SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST`      | Bắt đầu `tailscaled` trên Linux/macOS                                    |
| `/api/tunnels/tailscale/login`        | `POST`      | Bắt đầu luồng đăng nhập; trả về `authUrl` để mở trong trình duyệt        |
| `/api/tunnels/tailscale/enable`       | `POST`      | Bắt đầu Kênh cho cổng API                                                |
| `/api/tunnels/tailscale/disable`      | `POST`      | Dừng kênh                                                                |

Tất cả các điểm cuối Tailscale đều yêu cầu xác thực quản lý (xem `routeUtils.ts :: requireTailscaleAuth`).

Ví dụ kích hoạt:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Nếu Kênh không được bật trong bảng điều khiển dành cho quản trị viên thì phản hồi sẽ bao gồm `funnelNotEnabled: true` cộng với `enableUrl` để mở trong trình duyệt.

### Các biến env tùy chọn

| Biến            | Mục đích                              |
| --------------- | ------------------------------------- |
| `TAILSCALE_BIN` | Ghi đè đường dẫn nhị phân `tailscale` |

## Tóm tắt điểm cuối

| Điểm cuối                             | Phương pháp | Thân hình                           | xác thực   |
| ------------------------------------- | ----------- | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`       | —                                   | sự quản lý |
| `/api/tunnels/cloudflared`            | `POST`      | `{action: "enable" \| "disable"}`   | sự quản lý |
| `/api/tunnels/ngrok`                  | `GET`       | —                                   | sự quản lý |
| `/api/tunnels/ngrok`                  | `POST`      | `{action, authToken?}`              | sự quản lý |
| `/api/tunnels/tailscale`              | `GET`       | —                                   | sự quản lý |
| `/api/tunnels/tailscale/check`        | `GET`       | —                                   | sự quản lý |
| `/api/tunnels/tailscale/install`      | `POST`      | `{sudoPassword?}` (SSE)             | sự quản lý |
| `/api/tunnels/tailscale/start-daemon` | `POST`      | `{sudoPassword?}`                   | sự quản lý |
| `/api/tunnels/tailscale/login`        | `POST`      | `{hostname?}`                       | sự quản lý |
| `/api/tunnels/tailscale/enable`       | `POST`      | `{sudoPassword?, hostname?, port?}` | sự quản lý |
| `/api/tunnels/tailscale/disable`      | `POST`      | `{sudoPassword?}`                   | sự quản lý |

Không có điểm cuối `/api/settings/tunnels` trung tâm — mỗi phần phụ trợ đều độc lập.

ngrok `POST` chỉ chấp nhận `authToken` trong nội dung từ loopback hoặc LAN riêng tư; người gọi từ xa nhận được `403` và kích hoạt đường hầm bằng `NGROK_AUTHTOKEN` của máy chủ.

## Những điều cần lưu ý về callback OAuth

Khi bạn cung cấp quyền truy cập OmniRoute thông qua một đường hầm, bảng điều khiển và các luồng OAuth phải
tạo URL callback dựa trên tên máy chủ **công khai**, không phải `localhost`. Nếu không,
nhà cung cấp OAuth sẽ chuyển hướng người dùng trở lại một URL mà máy chủ của họ không thể truy cập,
khiến quá trình bắt tay thất bại.

Việc chỉnh sửa trên bảng điều khiển và lưu cài đặt không yêu cầu cố định tên máy chủ đường hầm trong
`NEXT_PUBLIC_BASE_URL`. Bảng điều khiển đã xác thực gửi các yêu cầu không an toàn cùng nguồn
kèm theo token CSRF được liên kết với phiên, vì vậy các máy chủ Cloudflare Quick Tunnel tạm thời
vẫn có thể được sử dụng để quản lý giao diện người dùng thông thường sau khi đăng nhập.

Đặt:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

và khởi động lại OmniRoute trước khi bắt đầu OAuth. Với Cloudflare Quick
Tunnel tạm thời, URL sẽ thay đổi sau mỗi lần khởi động lại, vì vậy khi sử dụng OAuth trong môi trường production,
hãy ưu tiên ngrok với tên miền dành riêng hoặc Tailscale Funnel.

## Tình trạng hoạt động và giám sát

Bảng điều khiển hiển thị trạng thái đường hầm trong **Settings → Tunnels**:

- Các backend đang hoạt động và `phase` hiện tại (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- URL công khai hiện tại và URL API được suy ra (`<publicUrl>/v1`).
- URL đích cục bộ mà đường hầm đang chuyển tiếp đến.
- Thông báo lỗi gần nhất, nếu có.

Để giám sát bằng chương trình, hãy thăm dò các endpoint `GET` tương ứng của từng backend. Có thể chạy đồng thời
nhiều backend; OmniRoute sẽ theo dõi từng backend
một cách độc lập.

## Khắc phục sự cố

### "không tìm thấy nhị phân cloudflared"

OmniRoute cố gắng tự động cài đặt trong lần sử dụng đầu tiên. Nếu quá trình cài đặt bị chặn (mạng bị hạn chế, không có quyền truy cập GitHub ), hãy tải xuống `cloudflared` theo cách thủ công từ
<https://github.com/cloudflare/cloudflared/releases> và thiết lập
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: yêu cầu mã thông báo xác thực"

`phase: "needs_auth"` có nghĩa là không tìm thấy mã thông báo xác thực. Đặt `NGROK_AUTHTOKEN` trong `.env`, định cấu hình nó thông qua bảng điều khiển hoặc từ máy này hoặc mạng cục bộ của nó, chuyển `authToken` trong phần nội dung kích hoạt POST.

### "tailscale: kênh chưa được bật"

Khi phản hồi bật bao gồm `funnelNotEnabled: true`, Kênh sẽ bị tắt đối với tailnet của bạn. Mở `enableUrl` được trả về (hoặc trang tính năng của bảng điều khiển dành cho quản trị viên) và bật Kênh.

### "Cổng 443 đã được sử dụng bởi một mục Tailscale khác"

Chạy `tailscale serve status` để xem cổng nào sử dụng cổng 443. Di chuyển mục đó sang cổng khác hoặc tắt nó đi, sau đó bật lại Kênh.

### Đường hầm URL thay đổi phá vỡ OAuth

Sử dụng ngrok với miền dành riêng hoặc Tailscale Funnel (cả hai đều ổn định trên mỗi nút). Đường hầm nhanh Cloudflare theo thiết kế là phù du và không được khuyến nghị cho các lệnh gọi lại OAuth tồn tại lâu dài.

### Quyền bị từ chối trên Linux/macOS cho Tailscale

`tailscaled` cần root. Cung cấp `sudoPassword` cho điểm cuối POST có liên quan hoặc tự chạy daemon (`sudo systemctl start tailscaled`).

## Xem thêm

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proxy đầu ra (1proxy, SOCKS5, HTTP) cho
  lưu lượng đi ra ngoài.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — danh sách đầy đủ các biến môi trường, bao gồm
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — các phương án thay thế cho đường hầm để lưu trữ
  công khai ổn định.
- Mã nguồn: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
