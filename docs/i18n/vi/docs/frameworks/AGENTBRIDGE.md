# AgentBridge (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge là proxy MITM (Người trung gian) của OmniRoute. Nó chặn lưu lượng truy cập HTTPS từ các tác nhân IDE AI, ghi lại nó trong Traffic Inspector và gửi các yêu cầu có ánh xạ mô hình thông qua công cụ định tuyến của OmniRoute. Ánh xạ mô hình hoạt động cho Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code và Open Code. Đối với Kiro, AgentBridge chỉ chặn `api.anthropic.com`, không chặn các máy chủ mà Kiro xuất bản. Cursor và Zed chỉ bị bắt, còn Trae vẫn đang bị điều tra. §4 có thông tin chi tiết cho từng tác nhân.

**Vị trí bảng điều khiển:** `/dashboard/tools/agent-bridge`** Nhóm thanh bên:** Công cụ (sau Cloud Agent)** Xem thêm:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — giám sát tất cả lưu lượng truy cập bị chặn trong thời gian thực; `docs/security/MITM-TPROXY-DECRYPT.md` (git; không được biên dịch thành `/docs`) — chế độ chụp giải mã trong suốt Linux TPROXY được điều khiển bởi tuyến `/api/tools/agent-bridge/tproxy`.

---

## §1 Tổng quan

### AgentBridge là gì?

Khi một tác nhân IDE (ví dụ: GitHub Copilot, Cursor, Claude Code) thực hiện cuộc gọi API, nó sẽ kết nối trực tiếp với nhà cung cấp AI ngược dòng (OpenAI, Anthropic, v.v.). AgentBridge chặn kết nối đó một cách minh bạch ở cấp độ TLS — mà không yêu cầu bất kỳ thay đổi cấu hình tác nhân nào. Yêu cầu có mô hình có ánh xạ đã lưu sẽ chuyển tới OmniRoute; mọi yêu cầu khác sẽ tiếp tục được gửi đến nhà cung cấp ban đầu không thay đổi.

Điều này có nghĩa là bạn có thể:

- **Định tuyến lại một đại lý đến nhà cung cấp khác** (đối với các tác nhân hỗ trợ ánh xạ, hãy xem §4): Copilot yêu cầu mô hình OpenAI ? Gửi nó tới Anthropic Claude, Gemini hoặc bất kỳ nhà cung cấp nào trong số 590 nhà cung cấp của OmniRoute.
- **Áp dụng ánh xạ mô hình** : `gemini-3-flash` → `claude-sonnet-4.7`, mà không thay đổi đại lý.
- **Quan sát tất cả lưu lượng đại lý** : mọi yêu cầu bị chặn sẽ được công bố tới [Thanh tra giao thông](./TRAFFIC_INSPECTOR.md).
- **Áp dụng khả năng phục hồi OmniRoute** : định tuyến kết hợp, bộ ngắt mạch, dự phòng và theo dõi chi phí cũng hoạt động cho các yêu cầu được ánh xạ.

### Định vị so với thị trường

| Tính năng               | 9 bộ định tuyến | chống api | llm-đánh chặn | **OmniRoute AgentBridge** |
| ----------------------- | :-------------: | :-------: | :-----------: | :-----------------------: |
| Antigravity             |        ✓        |     ✓     |       —       |             ✓             |
| GitHub Copilot          |        ✓        |     ✓     |       —       |             ✓             |
| Kiro (AWS)              |        ✓        |     ✓     |       —       |   Bị giới hạn (xem §4)    |
| OpenAI Codex            |        —        |     ✓     |       —       |             ✓             |
| Cursor IDE              |        ✓        |     ✓     |       —       |         Chỉ chụp          |
| công nghiệp Zed         |        —        |     ✓     |       —       |         Chỉ chụp          |
| Claude Code             |        —        |     —     |       ✓       |             ✓             |
| Mã mở                   |        —        |     —     |       ✓       |             ✓             |
| Trà                     |        —        |     —     |       —       |        🔍 điều tra        |
| Trang tổng quan UI      |        ✓        |     ✗     |       ✗       |             ✓             |
| Thanh tra giao thông    |        ✗        |     ✗     |       ✓       |             ✓             |
| định tuyến OmniRoute    |        ✗        |     ✗     |       ✗       |             ✓             |
| Ánh xạ mô hình UI       |        ✗        |     ✗     |       ✗       |             ✓             |
| Bỏ qua danh sách        |        ✗        |     ✗     |       ✓       |             ✓             |
| Chứng chỉ CA ngược dòng |        ✗        |     ✗     |       ✓       |             ✓             |

---

## §2 Kiến trúc

### 2.1 Tổng quan về thành phần

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### Máy chủ 2.2 MITM (`src/mitm/server.cjs`)

Máy chủ MITM lõi chạy như một tiến trình con Node.js CJS (để tránh viết lại cơ sở mã CJS hiện có). Nó:

- Nghe trên cổng 443 (yêu cầu đặc quyền hoặc `authbind`/`setcap`)
- Nhận đường hầm CONNECT từ OS (thông qua chuyển hướng `/etc/hosts` DNS )
- Tạo chứng chỉ TLS trên mỗi SNI được ký bởi AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Giải quyết tác nhân mục tiêu theo tiêu đề Máy chủ thông qua sổ đăng ký `targets/index.ts`
- Gửi đến lớp xử lý TypeScript thông qua HTTP đến `http://127.0.0.1:20128`

`TARGET_HOSTS` được tải từ `DATA_DIR/mitm/targets.json` (được viết bởi `targets/index.ts` khi khởi động), cho phép cập nhật động mà không cần khởi động lại máy chủ CJS.

> **Mô hình Root-CA (#6684).** Mô tả per-SNI-cert-signed-by-a-CA ở trên là mô hình CA gốc bền vững được thêm vào #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, sử dụng lại mật mã CA/leaf đã được chứng minh cho TPROXY trong `src/mitm/tproxy/dynamicCert.ts`) — nó thay thế lá tự ký tĩnh đơn cũ hơn (`src/mitm/cert/generate.ts`, vẫn chỉ nằm trong phạm vi các máy chủ phản trọng lực) mà cặp `server.crt`/`server.key` trần trên đĩa chỉ ra.** Hành vi di chuyển** : một bản cài đặt mới (không có `server.crt` trước đó) sẽ tự động lấy mô hình CA gốc; một bản cài đặt đã được tin cậy ở lá tĩnh cũ sẽ tiếp tục sử dụng nó cho đến khi người vận hành thiết lập `MITM_ROOT_CA_ENABLED=true` và khởi động lại cầu nối (`src/mitm/cert/migration.ts` là hàm quyết định thuần túy — một MITM CA đáng tin cậy có thể ký một lá cho** bất kì** máy chủ mạnh hơn về mặt vật chất so với lá SAN cố định cũ, do đó, công tắc không bao giờ ở chế độ im lặng đối với quá trình cài đặt đã được tin cậy). Chứng chỉ CA cài đặt vào cùng một khe lưu trữ tin cậy `omniroute-mitm.crt` mà lá cũ đã sử dụng (`cert/install.ts::installCaCert`) — không cần dọn dẹp tin cậy kép.

### 2.3 Đế xử lý (`src/mitm/handlers/base.ts`)

Tất cả các trình xử lý tác nhân đều mở rộng `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Mỗi trình xử lý gọi `hookBufferStart()` trước khi ủy quyền và `hookBufferUpdate()` khi hoàn tất. Những mục này đẩy các mục `InterceptedRequest` vào `globalTrafficBuffer` (xem [Thanh tra giao thông](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Đăng ký mục tiêu (`src/mitm/targets/`)

Mỗi tác nhân có một tệp mục tiêu khai báo:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Cơ quan đăng ký (`targets/index.ts`) xuất `ALL_TARGETS` và phát ra `DATA_DIR/mitm/targets.json` khi khởi động.

### 2.5 Danh sách chuyển tiếp và bỏ qua (`src/mitm/passthrough.ts`)

**Bỏ qua danh sách** (được chọn trước, được ưu tiên hơn so với mục tiêu):

- Các mẫu mặc định: máy chủ ngân hàng, nhà cung cấp `.gov.`, OAuth/SSO (Okta, Auth0), v.v.
- Mẫu người dùng: được lưu trữ trong bảng DB `agent_bridge_bypass`
- Các máy chủ bị bỏ qua nhận được đường hầm TCP trong suốt — TLS là** không bao giờ được giải mã**

**Mặc định chuyển qua** (không có mục tiêu phù hợp và không bỏ qua):

- Cũng nhận được một đường hầm TCP Các kết nối — không bao giờ bị hỏng
- Ngăn chặn AgentBridge làm gián đoạn lưu lượng HTTPS của hệ thống chung

Ưu tiên định tuyến:

```
bypass list → target match → passthrough
```

### 2.6 Chứng chỉ CA ngược dòng (`src/mitm/upstreamTrust.ts`)

Đối với môi trường mạng công ty có CA tùy chỉnh:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Khi được đặt, hãy định cấu hình bộ điều phối toàn cầu của `undici` với chứng chỉ CA bổ sung, cho phép AgentBridge tiếp cận các nhà cung cấp ngược dòng thông qua proxy chấm dứt TLS của công ty.

### 2.7 Che giấu bí mật (`src/mitm/maskSecrets.ts`)

Máy quét phòng sạch độc lập được áp dụng cho các nội dung yêu cầu và tiêu đề thông tin xác thực** trước** họ nhập bộ đệm Traffic Inspector hoặc bất kỳ nhật ký nào. Nó thực hiện một đường truyền tuyến tính duy nhất:

- Mã thông báo có tiền tố `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- thông tin xác thực RFC 6750 `Authorization: Bearer <token>`, với quyền ưu tiên toàn bộ mã thông báo
- Mã thông báo dài mờ đục chung (≥ 40 ký tự), bao gồm các dạng chấm và đệm

chữ thường `sanitizeHeaders()` được giữ lại tên, nối các giá trị mảng một cách xác định, loại bỏ danh sách từ chối hop-by-hop/framing được chia sẻ (bao gồm xác thực proxy), biên tập lại hoàn toàn `cookie` và `set-cookie` và ủy quyền các giá trị thông tin xác thực cho máy quét.

---

## §3 Thiết lập

### 3.1 Start/stop máy chủ MITM

Sử dụng Thẻ máy chủ AgentBridge tại `/dashboard/tools/agent-bridge`:

| Hoạt động             | Sự miêu tả                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Khởi động máy chủ     | Sinh ra `src/mitm/server.cjs` trên cổng 443. Theo mô hình CA gốc, nó tạo `ca.crt` trong lần khởi động đầu tiên và tin cậy chứng chỉ hoạt động khi có mật khẩu sudo                                                                                                                                                                                                            |
| Dừng máy chủ          | Tắt tiến trình con một cách duyên dáng                                                                                                                                                                                                                                                                                                                                        |
| Khởi động lại máy chủ | Dừng + bắt đầu (chọn các thay đổi mục tiêu và chứng chỉ được tạo lại)                                                                                                                                                                                                                                                                                                         |
| Chứng chỉ tin cậy     | Cài đặt chứng chỉ hoạt động vào kho tin cậy OS : `DATA_DIR/mitm/ca.crt` theo mô hình CA gốc, `DATA_DIR/mitm/server.crt` trên bản cài đặt lá kế thừa                                                                                                                                                                                                                           |
| Tải xuống chứng chỉ   | Tải xuống chứng chỉ hoạt động để cài đặt thủ công (`omniroute-mitm-ca.crt` = `ca.crt` hoặc `omniroute-mitm.crt` = `server.crt` trên bản cài đặt lá cũ)                                                                                                                                                                                                                        |
| Tái tạo chứng chỉ     | Không bao giờ thay đổi mô hình chứng chỉ. Cài đặt lá kế thừa: tạo ra một `server.crt`/`server.key` mới (khởi động lại máy chủ để phục vụ nó). Mô hình Root-CA: xoay `ca.crt`/`ca.key`, bị từ chối trong khi máy chủ chạy; một CA cũ đáng tin cậy trước tiên không được tin cậy (cần mật khẩu sudo) hoặc quá trình quay bị hủy bỏ. Khách hàng phải tin tưởng lại CA mới sau đó |

### 3.2 Tin tưởng vào chứng chỉ

Chứng chỉ AgentBridge CA phải được OS tin cậy trước khi IDEs chấp nhận kết nối MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (Móc khóa):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Hoặc sử dụng nút "Chứng chỉ tin cậy" trong bảng điều khiển (chạy lệnh thích hợp cho OS của bạn, với lời nhắc sudo nếu cần).

#### IDEs dựa trên điện tử bỏ qua cửa hàng tin cậy OS (`NODE_EXTRA_CA_CERTS`)

Một số IDEs — đáng chú ý**Antigravity IDE** và các ứng dụng có nguồn gốc từ mã Electron / VS khác — gói thời gian chạy Node.js của riêng chúng** không tham khảo cửa hàng tin cậy OS** cho `fetch` /HTTPS gửi đi. Tin tưởng vào CA ở cấp độ OS/NSS là đủ đối với bản chất của IDE** phụ trợ** (ví dụ: máy chủ ngôn ngữ Go sử dụng gói OS CA. Máy chủ trong Antigravity 2.25.0 trên macOS được báo cáo là từ chối CA đáng tin cậy của hệ điều hành, xem Các hạn chế đã biết trong §5), nhưng** giao diện Electron** vẫn sẽ không thành công TLS — nó hiển thị khi ứng dụng bị _đăng xuất_ hoặc hiển thị _"lỗi kết nối"_ mặc dù nhật ký MITM hiển thị các lệnh gọi bootstrap của chương trình phụ trợ trả về `200`. Cần có hai bước và cả hai đều quan trọng:

1. Trỏ thời gian chạy vào CA một cách rõ ràng:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Khởi chạy IDE từ vỏ đó.** Khởi động nó từ biểu tượng trên màn hình / Dock / menu Start** không** kế thừa xuất khẩu shell và `~/.config/environment.d/*.conf` chỉ áp dụng sau lần đăng nhập đồ họa mới. Thoát hoàn toàn IDE khóa đơn của — Electron đầu tiên có nghĩa là lần khởi chạy thứ hai chỉ tập trung vào quy trình hiện có và môi trường mới bị bỏ qua.

Bước + NSS cậy hệ điều hành ở trên vẫn cần thiết (ngăn xếp mạng Chrome được một số luồng xác thực sử dụng sẽ đọc kho lưu trữ NSS của mỗi người dùng và có các chân tĩnh riêng cho `*.googleapis.com` mà CA đáng tin cậy cục bộ sẽ ghi đè). `NODE_EXTRA_CA_CERTS` bao phủ đường dẫn Node `fetch` lên trên nó.

### 3.3 định tuyến DNS

Đối với mỗi tác nhân bạn muốn chặn, (các) máy chủ API của nó phải phân giải thành `127.0.0.1`. AgentBridge tự động quản lý các mục nhập `/etc/hosts` khi bạn chuyển đổi DNS cho một tác nhân trong Trình hướng dẫn cài đặt.

Ví dụ về mục nhập `/etc/hosts` cho GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Ánh xạ mô hình

Sử dụng Bảng ánh xạ mô hình trong mỗi thẻ tác nhân để xác định ánh xạ mục tiêu → nguồn:

| Mô hình nguồn (gốc đại lý) | Mô hình mục tiêu (OmniRoute) |
| -------------------------- | ---------------------------- |
| `gpt-4o`                   | `claude-sonnet-4.7`          |
| `*` (ký tự đại diện)       | `claude-haiku-4.7`           |

Ký tự đại diện `*` ánh xạ bất kỳ mô hình không được nhận dạng nào tới mục tiêu được chỉ định. Kiên trì trong bảng `agent_bridge_mappings`.

Proxy chỉ áp dụng ánh xạ cho các đường dẫn được liệt kê trong `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), được so sánh với toàn bộ đường dẫn. Antigravity là ngoại lệ: bất kỳ đường dẫn nào chứa `:generateContent` hoặc `:streamGenerateContent` đều khớp. Bất kỳ yêu cầu nào khác sẽ được chuyển đến nhà cung cấp riêng của đại lý không thay đổi. Đại lý được đánh dấu** Chỉ chụp** trong §4 không có đường dẫn như vậy: các yêu cầu của chúng xuất hiện trong Thanh tra giao thông, nhưng ánh xạ không ảnh hưởng đến chúng.

Đối với Antigravity, ánh xạ được lưu ở đây sẽ được ưu tiên hơn ánh xạ mà trang Mã CLI hoặc đồng bộ hóa mô hình lưu trữ cho cùng một mô hình và `*` được lưu ở đây hơn bất kỳ ánh xạ nào của chúng. Nỗ lực lập luận được đặt trên trang Mã CLI vẫn được áp dụng cho đến khi ánh xạ của thẻ Antigravity được lưu lại.

> **Mẹo — khám phá mô hình thực sự của đại lý IDs.** IDE có thể gửi tên mẫu khác với nhãn UI của nó và thay đổi giữa các phiên bản chính. Ví dụ**Antigravity 2** gửi `gemini-3.1-pro-low`, `gemini-pro-agent` và `gemini-3.1-flash-lite` qua dây — chứ không phải `gemini-2.5-pro` được hiển thị trong các tài liệu cũ hơn. Gửi một cuộc trò chuyện mà không có ánh xạ phù hợp tại chỗ: MITM ghi lại chính xác `model:` đến và chuyển yêu cầu đi. Ánh xạ giá trị bằng chữ đó, sau đó yêu cầu tiếp theo sẽ bị chặn và chuyển đến mục tiêu của bạn.

### 3.5 Thông báo rủi ro

AgentBridge chặn thông tin xác thực (mã thông báo OAuth, khóa API ) mà IDE sử dụng để xác thực với các nhà cung cấp ngược dòng. Đây là** bịt mặt trước khi đăng nhập** (xem §2.7) nhưng hiển thị với lớp MITM của OmniRoute. Lần kích hoạt đầu tiên của mỗi tác nhân sẽ hiển thị một phương thức thông báo rủi ro có thể loại bỏ.

### 3.6 Bảo trì & Chẩn đoán

Bảng điều khiển hiển thị một** Bảo trì & Chẩn đoán** thẻ (`AgentBridgeMaintenanceCard`, trong `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) hiển thị các tuyến MITM hoạt động mà trước đây không có UI. Phụ đề của nó: _"Tự kiểm tra đường dẫn chụp, hoàn tác trạng thái hệ thống còn sót lại và di chuyển thiết lập của bạn giữa các máy."_ Người trợ giúp khách hàng thẻ sống trong `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Cái nút           | Tuyến đường                            | Nó làm gì                                                                                                                                                                                         |
| ----------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Chẩn đoán**     | `GET /api/tools/agent-bridge/diagnose` | Chạy quy trình tự kiểm tra đường dẫn chụp và hiển thị báo cáo cho mỗi lần kiểm tra (gợi ý khắc phục ✓/✗ + ).                                                                                      |
| **Sửa**           | `POST /api/tools/agent-bridge/repair`  | Hoàn tác trạng thái hệ thống MITM mồ côi (các mục nhập giả mạo DNS, CA gốc, proxy hệ thống) bị bỏ lại do sự cố hoặc SIGKILL. — bình thường báo cáo "Không có gì để sửa chữa" khi trạng thái sạch. |
| **Xóa CA**        | `DELETE /api/tools/agent-bridge/cert`  | Không tin cậy và xóa MITM root CA khỏi kho tin cậy OS (rõ ràng, bình thường). Chỉ hiển thị khi CA hiện được tin cậy; yêu cầu nội tuyến "Xóa CA?" xác nhận.                                        |
| **Xuất cấu hình** | `GET /api/tools/agent-bridge/config`   | Tải xuống cấu hình di động JSON (xem §3.7).                                                                                                                                                       |
| **Nhập cấu hình** | `POST /api/tools/agent-bridge/config`  | Tải lên cấu hình JSON đã xuất trước đó (xem §3.7).                                                                                                                                                |

Mỗi thẻ đại lý cũng có thẻ riêng** Khôi phục mặc định** nút (`POST /api/tools/agent-bridge/agents/{id}/reset`) — hoàn tác bằng một cú nhấp chuột, cho mỗi tác nhân để loại bỏ giả mạo máy chủ của tác nhân đó, xóa ánh xạ mô hình đã lưu của nó và đặt lại trạng thái `dns_enabled`/`setup_completed` của nó, để IDE giao tiếp với thượng nguồn thực một lần nữa sau khi được khởi động lại hoàn toàn. Nó có** không** chạm vào máy chủ MITM được chia sẻ hoặc CA gốc (các tác nhân khác vẫn có thể phụ thuộc vào chúng) — những thứ đó vẫn có thể truy cập được thông qua Thẻ máy chủ và** Xóa CA** hành động trên. Trên Windows nó cũng nỗ lực hết sức để chạy `ipconfig /flushdns`, vì Windows DNS Client lưu trữ các mục nhập tệp máy chủ và sẽ không bỏ đi một giả mạo vừa bị xóa.

**Kiểm tra chẩn đoán** (`summarizeDiagnostics()` trong `src/mitm/inspector/diagnostics.ts`). Tuyến này chạy thăm dò hiệu quả cho từng loại và đưa các boolean vào bộ tóm tắt thuần túy; một phán quyết `healthy` duy nhất cộng với gợi ý cho mỗi lỗi được trả về:

| Kiểm tra tên       | Những gì nó xác minh                                              | Gợi ý về sự thất bại                                                                                                                                                  |
| ------------------ | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Quá trình máy chủ MITM đang hoạt động                             | "Máy chủ MITM không chạy. Khởi động nó từ tab AgentBridge."                                                                                                           |
| `server-reachable` | Máy chủ MITM chấp nhận các kết nối trên cổng của nó (đầu dò TCP ) | "Máy chủ MITM không chấp nhận kết nối trên cổng của nó. Hãy kiểm tra xem cổng đó có trống không và bạn có đặc quyền để ràng buộc nó không."                           |
| `cert-exists`      | Chứng chỉ MITM đã được tạo trên đĩa                               | "Chưa có chứng chỉ MITM nào được tạo. Tạo một chứng chỉ từ tab AgentBridge."                                                                                          |
| `cert-trusted`     | Root CA MITM nằm trong kho ủy thác OS                             | " CA gốc MITM không được cửa hàng OS tin cậy, vì vậy việc chặn TLS sẽ không thành công. Hãy tin cậy chứng chỉ từ tab AgentBridge."                                    |
| `dns-configured`   | Tên máy chủ mục tiêu bị giả mạo trong `/etc/hosts`                | "Tên máy chủ mục tiêu không bị giả mạo trong /etc/hosts, vì vậy lưu lượng truy cập không bao giờ đến được proxy. Hãy bật DNS cho (các) tác nhân mà bạn muốn nắm bắt." |

**Biểu ngữ trạng thái mồ côi:** khi trang phát hiện trạng thái bị bỏ lại do sự cố (DNS giả mạo / CA / proxy hệ thống), thẻ hiển thị biểu ngữ màu hổ phách — _"Phiên trước đã để lại trạng thái hệ thống (DNS giả mạo, CA hoặc proxy hệ thống). Chạy Sửa chữa để dọn sạch nó."_ — và làm nổi bật** Sửa** cái nút. `Repair` là tương tự lớp ứng dụng của cờ `--cleanup` của ProxyBridge(nó ủy quyền cho `repairMitm()` trong `src/mitm/manager.ts`).

> Gốc MITM CA được giữ cài đặt trên stop/start để tránh các lời nhắc sudo lặp lại (hành vi tương tự như mitmproxy/Charles), vì vậy việc xóa nó là một hành động rõ ràng** Xóa CA** hành động chứ không phải là điều gì đó xảy ra tự động khi dừng.

### 3.7 Cấu hình di động import/export

AgentBridge có thể tuần tự hóa** người vận hành có thể điều chỉnh được** trạng thái thành một blob JSON được phiên bản để có thể sao chép thiết lập trên các máy. Bộ nối tiếp là `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), được xác thực bởi `AgentBridgeConfigSchema`.

Quá trình xuất bao gồm chính xác ba phần (các giá trị mặc định tích hợp được cố ý**NOT** đã xuất, do đó việc nhập không bao giờ trùng lặp hoặc chống lại chúng):

| Cánh đồng        | Nguồn                                                             | Ghi chú                                                          |
| ---------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| `bypassPatterns` | các mẫu bỏ qua do người dùng xác định (`agent_bridge_bypass`)     | các mẫu bank/gov/okta mặc định được loại trừ                     |
| `customHosts`    | Máy chủ tùy chỉnh Thanh tra giao thông (`inspector_custom_hosts`) | mỗi: `{ host, kind: "llm"\|"app"\|"custom", label? }`            |
| `agentMappings`  | ánh xạ mô hình cho mỗi tác nhân (`agent_bridge_mappings`)         | `{ [agentId]: [{ source, target }] }` cho mọi tác nhân có ánh xạ |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Hành vi nhập khẩu** (`POST /api/tools/agent-bridge/config`): mẫu bỏ qua và ánh xạ trên mỗi tác nhân** thay thế bán buôn** ; máy chủ tùy chỉnh được thêm vào** bình thường** (`INSERT OR IGNORE`). Một tệp ánh xạ cùng một mô hình nhiều lần cho một tác nhân sẽ bị từ chối `400` và không có gì được lưu trữ. Phản hồi báo cáo số lượng mỗi loại đã được áp dụng:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Là gì**NOT** trong cấu hình: trạng thái chạy máy chủ, đường dẫn chứng chỉ, trạng thái DNS trên mỗi tác nhân, đường dẫn CA ngược dòng và cài đặt TPROXY — đó là trạng thái host/runtime, không phải tùy chọn di động.

---

## §4 Tham chiếu cho mỗi tác nhân

| #   | Đại lý              | Trạng thái         | Máy chủ bị chặn                                                    | Ánh xạ mô hình áp dụng cho                                                    | Loại xác thực  |
| --- | ------------------- | ------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**     | ✅ được hỗ trợ     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                  | Firebase OAuth |
| 2   | **Kiro (AWS)**      | Giới hạn (1)       | `api.anthropic.com`                                                | `/v1/messages`                                                                | AWS SigV4      |
| 3   | **GitHub Copilot**  | ✅ được hỗ trợ     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                             | GitHub OAuth   |
| 4   | **OpenAI Codex**    | ✅ được hỗ trợ (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`         | phím OpenAI    |
| 5   | **Cursor IDE**      | Chỉ chụp (3)       | `api2.cursor.sh`                                                   | —                                                                             | Cursor OAuth   |
| 6   | **công nghiệp Zed** | Chỉ chụp (4)       | `api.zed.dev`                                                      | —                                                                             | Zed OAuth      |
| 7   | **Claude Code**     | ✅ được hỗ trợ (1) | `api.anthropic.com` (chọn tham gia)                                | `/v1/messages`                                                                | phím Anthropic |
| 8   | **Mã mở**           | ✅ được hỗ trợ     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` dưới `/zen/v1` và `/zen/go/v1` | phím API       |
| 9   | **Trà**             | 🔍 điều tra        | TBD — xem §8                                                       | —                                                                             | TBD            |
| 10  | **GHE Copilot**     | ✅ được hỗ trợ (5) | máy chủ của kết nối GHE Copilot của bạn                            | đường dẫn tương tự như GitHub Copilot                                         | GitHub OAuth   |

Cột ánh xạ đã được kiểm tra bằng cách gửi từng đường dẫn qua proxy bằng máy chủ giả chứ không phải bằng ứng dụng riêng của tác nhân.

1. Kiro và Claude Code chia sẻ `api.anthropic.com`. Yêu cầu có `User-Agent` bắt đầu bằng `claude-cli/` hoặc `claude-code/` thuộc về Claude Code; bất kỳ yêu cầu nào khác đối với máy chủ đó đều thuộc về Kiro. Mặc dù thẻ Claude Code không có ánh xạ với mục tiêu, Claude Code sử dụng ánh xạ của thẻ Kiro, do đó, việc dừng chúng để Claude Code sẽ xóa cả hai thẻ. [Tài liệu tường lửa](https://kiro.dev/docs/privacy-and-security/firewalls/) của Kiro không liệt kê `api.anthropic.com`; nó liệt kê `runtime.<region>.kiro.dev` và `q.<region>.amazonaws.com`, AgentBridge không chặn.
2. chỉ yêu cầu HTTP. Codex thử WebSocket trước; proxy từ chối nó bằng `426` và sau đó Codex sử dụng HTTP cho phiên (đọc trong nguồn của Codex 0.180.0). Phần thân zstd mở rộng vượt quá 16 MiB không được ánh xạ.
3. Cursor IDE nói chuyện với `api2.cursor.sh` qua Connect/gRPC protobuf mà proxy không đọc được.
4. Nhà cung cấp Zed riêng của OmniRoute gọi `cloud.zed.dev`, AgentBridge không chặn.
5. **Bắt đầu DNS** không thêm các máy chủ này vào `/etc/hosts`, vì tác nhân không có máy chủ cố định. Thêm các mục cho mình.

### Các bước hướng dẫn thiết lập (mỗi tác nhân)

Mỗi thẻ đại lý có trình hướng dẫn thiết lập gồm 3 bước:

1. **Xác minh điều kiện tiên quyết** Máy chủ — đang chạy? Chứng chỉ đáng tin cậy? cài đặt IDE (tự động phát hiện)?
2. **Kích hoạt DNS** — Thêm các mục `/etc/hosts` (yêu cầu sudo). Hiển thị chính xác những dòng sẽ được thêm vào.
3. **Mô hình bản đồ** — Bảng ánh xạ mô hình tùy chọn. Ký tự đại diện được chấp nhận.

### Phát hiện tác nhân

Đối với các tác nhân 1–8, AgentBridge cố gắng tự động phát hiện cài đặt IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Tính năng phát hiện sử dụng các đường dẫn dành riêng cho hệ điều hành và kiểm tra nhị phân (ví dụ: `code --list-extensions | grep github.copilot` cho Copilot, `~/.config/antigravity/` cho Antigravity).

---

## §5 Bảo mật

### Áp dụng quy tắc cứng

| Luật lệ                           | Ứng dụng                                                                                             |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Tất cả các lỗi xử lý đều được loại bỏ trước khi phản hồi hoặc nhập bộ đệm                            |
| **#13** Shell env-pass            | chỉnh sửa `/etc/hosts` sử dụng tùy chọn `env` — không nội suy chuỗi đường dẫn                        |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` là LOCAL_ONLY + SPAWN_CAPABLE — loopback được thực thi trước khi xác thực |

### Danh sách bỏ qua cho các máy chủ nhạy cảm

Danh sách bỏ qua đảm bảo rằng các tổ chức tài chính, nhà cung cấp OAuth/SSO và các máy chủ nhạy cảm khác được** không bao giờ được giải mã** . Lưu lượng TLS của họ đi qua dưới dạng một đường hầm TCP trong suốt — OmniRoute không bao giờ nhìn thấy bản rõ.

Các mẫu bỏ qua mặc định bao gồm:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Dịch vụ hệ thống của Apple)

Các mẫu bỏ qua do người dùng thêm được lưu trữ trong bảng `agent_bridge_bypass` và được ưu tiên hơn mọi thứ.

### Mặt nạ bí mật

`maskSecrets()` từ `src/mitm/maskSecrets.ts` được áp dụng:

- Trên mọi nội dung yêu cầu trước `TrafficBuffer.push()`
- Trên mọi tiêu đề trước khi đăng nhập hoặc phát sóng

Các mẫu: mã thông báo tiền tố `sk-`/`ak-`/`pk-`, mã thông báo `Bearer` và mã thông báo chung ≥ 40 ký tự.

### Chứng chỉ CA ngược dòng

Khi `AGENTBRIDGE_UPSTREAM_CA_CERT` được đặt, tệp sẽ được đọc khi khởi động. Nếu đường dẫn tồn tại nhưng tệp không thể đọc được, AgentBridge sẽ ghi lại một lỗi rõ ràng và từ chối khởi động (ngăn chặn các lỗi TLS im lặng trong môi trường công ty).

### Những hạn chế đã biết

- **Cổng 443 yêu cầu đặc quyền** : Trên Linux, AgentBridge cần `setcap 'cap_net_bind_service=+ep'` trên nhị phân Node hoặc chạy qua `authbind`. Trình hướng dẫn cài đặt hiển thị các hướng dẫn dành riêng cho hệ điều hành.
- **yêu cầu khởi động lại IDE** : Sau khi chuyển hướng DNS, IDE phải được khởi động lại để độ phân giải máy chủ mới có hiệu lực.
- **Mã thông báo OAuth được mã hóa cứng** : Một số tác nhân (Kiro, Antigravity) lưu trữ mã thông báo làm mới OAuth cục bộ. Những điều này minh bạch đối với AgentBridge — nó nhìn thấy mã thông báo Bearer trong mỗi yêu cầu, được che dấu trước khi ghi nhật ký.
- **giao diện Electron cần `NODE_EXTRA_CA_CERTS`** : IDEs có giao diện người dùng chạy trên thời gian chạy Node/Electron đi kèm sẽ bỏ qua kho tin cậy OS/NSS và phải được khởi chạy từ một trình bao có bộ `NODE_EXTRA_CA_CERTS` (xem §3.2). Triệu chứng khi bị thiếu: phần phụ trợ IDE xác thực (MITM hiển thị `200` s) nhưng UI vẫn đăng xuất.
- **Antigravity 2.25.0 trên macOS: máy chủ ngôn ngữ không chấp nhận cầu nối CA** : trong một báo cáo về Antigravity 2.25.0 (#18016), Go `language_server` không thành công với `x509: certificate signed by unknown authority` trong khi `security verify-cert` và `curl` chấp nhận chứng chỉ cầu nối trên cùng một máy. Tệp nhị phân mang danh sách gốc Google được nhúng và không có cờ cho các gốc tùy chỉnh. Chuỗi của nó đặt tên cho trường `ca_cert_path`, nhưng không tìm thấy gì đặt ra trường đó. Không có cách nào được hỗ trợ để làm cho bản dựng đó chấp nhận cầu nối CA đã biết, vì vậy AgentBridge không thể chặn nó. Các phiên bản Antigravity khác và các nền tảng khác chưa được kiểm tra.
- **Ánh xạ không thể nhắm mục tiêu nhà cung cấp mà OmniRoute tiếp cận tại máy chủ của chính đại lý** : ví dụ Codex được ánh xạ tới mô hình `codex/` (`chatgpt.com`), khi OmniRoute chạy trên máy có DNS được chuyển hướng. Yêu cầu riêng của OmniRoute sau đó sẽ quay lại proxy. Nó không thành công trên chứng chỉ. Nếu OmniRoute được bắt đầu bằng `NODE_EXTRA_CA_CERTS` trỏ đến cầu CA thì yêu cầu sẽ được thực hiện hoặc lặp lại không ngừng khi mô hình mà OmniRoute yêu cầu cũng được ánh xạ. Ánh xạ tới nhà cung cấp tại máy chủ khác.
- **Nhiều lượt cài đặt của cùng một IDE là độc lập** : cài đặt hệ thống (ví dụ `/usr/share/antigravity/antigravity`) và cài đặt "Đầy đủ" cục bộ của người dùng (ví dụ `~/AntigravityIDE_Full/antigravity-ide`) là các quy trình riêng biệt có thời gian chạy riêng — mỗi quy trình phải được khởi chạy lại bằng CA được chèn. Xác định cái nào đang chạy theo đường dẫn nhị phân của nó trước khi khởi chạy lại.
- **Danh tính được thiết lập bởi lời nhắc hệ thống của tác nhân, không phải mô hình định tuyến** : khi bạn ánh xạ lại mô hình của tác nhân sang một nhà cung cấp khác, câu trả lời vẫn xác nhận danh tính gốc của tác nhân (ví dụ: Antigravity trả lời "Tôi được cung cấp bởi Gemini") vì IDE đưa thông tin đó vào dấu nhắc hệ thống. Xác nhận phần phụ trợ thực sự trong `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), không phải bằng cách hỏi người mẫu đó là ai.

---

## §6 Khắc phục sự cố

### Xung đột cổng 443

Nếu một quy trình khác đang lắng nghe trên cổng 443 (máy chủ web, VPN, v.v.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Hoặc di chuyển dịch vụ khác sang một cổng khác. Bản thân AgentBridge không thể di chuyển: chuyển hướng DNS gửi máy chủ của tác nhân đến `127.0.0.1` nhưng vẫn giữ cổng đích, vì vậy proxy phải lắng nghe trên 443. OmniRoute luôn khởi động nó ở đó và `MITM_LOCAL_PORT` không thay đổi điều đó.

### Chứng chỉ không đáng tin cậy

Nếu IDE hiển thị lỗi TLS sau khi khởi động AgentBridge:

1. Xác minh chứng chỉ đã được cài đặt: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) hoặc `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Một số ứng dụng duy trì kho tin cậy của riêng chúng (Firefox, Chrome trên Linux). Chạy lại "Chứng chỉ tin cậy" và kiểm tra cửa hàng chứng chỉ NSS/Firefox-specific.
3. Khởi động lại IDE sau khi tin cậy TLS — chuyến bay sử dụng trạng thái tin cậy cũ.

### IDE đã đăng xuất/"lỗi kết nối" mặc dù CA đáng tin cậy

Triệu chứng: sau khi chuyển hướng DNS và tin tưởng CA, IDE dựa trên Electron (ví dụ Antigravity) sẽ mở ra** đăng xuất** hoặc hiển thị lỗi authentication/connection, tuy nhiên nhật ký MITM hiển thị các cuộc gọi bootstrap (`loadCodeAssist`, `fetchAvailableModels`, …) trả về `200`.

Nguyên nhân: IDE's** thời gian chạy Node/Electron đi kèm bỏ qua kho tin cậy OS** . Phần phụ trợ gốc (máy chủ ngôn ngữ Go) tin cậy OS CA và xác thực, nhưng giao diện Electron không — nên UI tin rằng nó đang ngoại tuyến.

Nếu nhật ký máy chủ ngôn ngữ (`~/Library/Logs/Antigravity/language_server.log` trên macOS) hiển thị `x509: certificate signed by unknown authority` thì phần phụ trợ sẽ từ chối CA và cách khắc phục bên dưới không áp dụng. Xem Các hạn chế đã biết trong §5.

Khắc phục (cả hai bước): xuất `NODE_EXTRA_CA_CERTS=<ca.crt>`** và khởi chạy lại IDE từ shell đó** , không phải từ biểu tượng trên màn hình. Thoát hoàn toàn IDE khóa đơn của — Electron đầu tiên có nghĩa là lần khởi chạy thứ hai chỉ tập trung vào quy trình hiện có và môi trường mới bị bỏ qua. Xem §3.2. Điều này phản ánh một báo cáo ngược dòng mở trong đó một tác nhân độc lập hoạt động thông qua MITM nhưng biến thể IDE không thành công trong cùng một thiết lập.

### DNS không được truyền bá

Kiểm tra xem `/etc/hosts` đã được cập nhật chưa:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Xóa bộ đệm DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE không được phát hiện

Tự động phát hiện sử dụng các đường dẫn cài đặt phổ biến. Nếu phát hiện không thành công nhưng IDE đã được cài đặt:

- Kiểm tra xem nhị phân IDE có ở vị trí không chuẩn không
- Trình hướng dẫn cài đặt vẫn hoạt động, lỗi phát hiện — chỉ có nghĩa là huy hiệu sẽ không hiển thị đường dẫn cài đặt

### Lỗi trình xử lý (tìm nạp ngược dòng không thành công)

Nếu AgentBridge chặn nhưng tất cả yêu cầu đều thất bại:

1. Xác minh ít nhất một nhà cung cấp được kết nối tại `/dashboard/providers`
2. Kiểm tra nhật ký máy chủ OmniRoute : `APP_LOG_LEVEL=debug` trong `.env`
3. Xác minh `OMNIROUTE_BASE_URL` trỏ đến điểm cuối của bộ định tuyến chính xác (mặc định: `http://127.0.0.1:20128`)

---

## §7 tham chiếu API

Tất cả các tuyến là `LOCAL_ONLY` (chỉ vòng lặp, được thực thi trước auth) và `SPAWN_CAPABLE`. Xem `src/server/authz/routeGuard.ts`.

Đường dẫn cơ sở: `/api/tools/agent-bridge/`

| Phương pháp         | Con đường                                      | Sự miêu tả                                                                                                                   |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Trạng thái máy chủ toàn cầu + trên mỗi tác nhân detection/status                                                             |
| GET                 | `/api/tools/agent-bridge/agents`               | Liệt kê các đại lý đã đăng ký (id, tên, máy chủ, khả năng tồn tại, trạng thái)                                               |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Trạng thái của một tác nhân (cấu hình mục tiêu + phát hiện trạng thái lưu trữ + )                                            |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Cập nhật `setup_completed` cho đại lý                                                                                        |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Chạy thăm dò phát hiện tác nhân (`installed`, `version?`, `path?`)                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS cho đại lý (`{enabled: boolean}`)                                                                         |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Ánh xạ mô hình cho đại lý                                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Thay thế ánh xạ mô hình                                                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Khôi phục mặc định: loại bỏ DNS của tác nhân này, xóa ánh xạ của nó, đặt lại trạng thái của nó (xem §3.6)                    |
| POST                | `/api/tools/agent-bridge/server`               | máy chủ Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                           |
| GET                 | `/api/tools/agent-bridge/cert`                 | Trạng thái chứng chỉ (`exists`, `trusted`, `path`)                                                                           |
| POST                | `/api/tools/agent-bridge/cert`                 | Tin cậy (cài đặt) MITM root CA                                                                                               |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Không tin cậy (xóa) gốc MITM CA — idempotent (xem §3.6)                                                                      |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Tạo lại chứng chỉ đang hoạt động mà không thay đổi mô hình chứng chỉ (lá kế thừa hoặc xoay vòng CA gốc — xem §3.1)           |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Truyền phát chứng chỉ PEM đang hoạt động để tải xuống (`ca.crt` theo mô hình CA gốc, `server.crt` trên bản cài đặt lá cũ)    |
| GET                 | `/api/tools/agent-bridge/bypass`               | Liệt kê các mẫu bỏ qua (`default` + `user`)                                                                                  |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Thay thế bán buôn các mẫu bỏ qua do người dùng xác định; máy chủ đọc chúng khi nó khởi động                                  |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Xóa một mẫu bỏ qua do người dùng xác định                                                                                    |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Tự kiểm tra đường ống thu giữ (xem §3.6)                                                                                     |
| POST                | `/api/tools/agent-bridge/repair`               | Hoàn tác trạng thái hệ thống MITM mồ côi (xem §3.6)                                                                          |
| GET                 | `/api/tools/agent-bridge/config`               | Xuất cấu hình di động JSON (xem §3.7)                                                                                        |
| POST                | `/api/tools/agent-bridge/config`               | Nhập cấu hình di động JSON (xem §3.7)                                                                                        |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Nhận cấu hình đường dẫn CA ngược dòng                                                                                        |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Xác thực + duy trì đường dẫn CA ngược dòng                                                                                   |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Chỉ xác thực (chạy thử) đường dẫn CA ngược dòng — không tồn tại                                                              |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | chế độ chụp giải mã trong suốt TPROXY — xem `docs/security/MITM-TPROXY-DECRYPT.md` (git; không được biên dịch thành `/docs`) |

Lược đồ OpenAPI đầy đủ: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Lộ trình

### Trà điều tra

Trae là một trợ lý mã hóa AI tương đối mới. Trước khi thực hiện một trình xử lý:

1. Xác định binary/extension trong các thị trường Mã VS / JetBrains hoặc dưới dạng một ứng dụng độc lập
2. Nắm bắt lưu lượng truy cập bằng mitmproxy để khám phá máy chủ API và hình dạng điểm cuối
3. Xác định cơ chế xác thực
4. Đánh giá go/no-go dựa trên khả năng khám phá TOS và API

Cho đến khi cuộc điều tra hoàn tất, thẻ Trae trong trang tổng quan sẽ hiển thị huy hiệu "Đang điều tra" cùng với liên kết "Báo cáo khả năng tồn tại". Sơ khai trình xử lý tại `src/mitm/handlers/trae.ts` đưa ra lỗi `Not yet implemented` có cấu trúc.

### Đại lý tồn đọng (MITM yêu cầu — không hỗ trợ URL cơ sở tùy chỉnh)

Các công cụ sau không hỗ trợ URLs cơ sở tùy chỉnh trong các phiên bản hiện tại của chúng, khiến MITM trở thành đường dẫn chặn duy nhất. Đang chờ đánh giá khả năng tồn tại:

- **Windsurf** (Codeium/Cognition)
- **Bộ khuếch đại** (Nguồn ảnh)
- **Amazon Q / Kiro CLI** (AWS Bedrock — tách biệt với Kiro IDE)
- **đồng nghiệp** (máy tính để bàn Anthropic )

Lưu ý: GitHub Copilot CLI ≥ v1.0.19 hỗ trợ `COPILOT_PROVIDER_BASE_URL` — sử dụng cấu hình trực tiếp thay vì MITM cho công cụ đó.
