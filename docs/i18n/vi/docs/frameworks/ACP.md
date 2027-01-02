# ACP registry and registered CLI launchers (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute phân tách **khả năng phát hiện CLI**, **Agent Client Protocol gốc** và
**các bộ điều hợp stdio cũ**. Việc tìm thấy một tệp nhị phân đã cài đặt không chứng minh được
khả năng xác thực, tính tương thích với mô hình hoặc mức độ sẵn sàng xử lý lời nhắc của nó.

Bảng điều khiển sử dụng `GET /api/acp/agents` và `POST /api/acp/agents` để quản lý danh mục
và đăng ký tác nhân tùy chỉnh. Đây là các tuyến quản lý chỉ dành cho cục bộ, không phải
API công khai để khởi chạy tiến trình hoặc gửi lời nhắc. `AcpManager` nội bộ
không tự động trở thành phương án dự phòng cho nhà cung cấp HTTP.

## Hợp đồng đã đăng ký

`config/cli-tools-manifest.json` là nguồn thông tin chính xác cho các tệp nhị phân khởi chạy, đối số và chế độ phụ trợ được tích hợp sẵn. Cơ quan đăng ký lấy định nghĩa của nó từ bảng kê khai đó. Phát hiện được lưu trữ trong 60 giây.

- `acp`: hợp đồng Gemini ra mắt `gemini --acp`. Mục Antigravity CLI riêng biệt (`agy`) thăm dò `agy --version` và khởi chạy `agy acp`. Cả hai đều sử dụng ACP JSON-RPC được phân tách bằng dòng mới thông qua TypeScript SDK chính thức.
- `stdio-adapter`: các hợp đồng đã đăng ký khác giữ lại bộ chuyển đổi đầu vào dòng mới, đầu ra xuất chuẩn kế thừa. Khoảng thời gian nhàn rỗi đầu ra hai giây sẽ kết thúc phản hồi của nó. Bộ chuyển đổi này làm** không** chứng nhận hỗ trợ ACP gốc cho những CLIs đó.

Xem tài liệu ra mắt chính thức cho [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) và [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Máy khách sử dụng [ACP SDK chính thức](https://github.com/agentclientprotocol/typescript-sdk) để khởi tạo, tạo phiên, yêu cầu nhắc nhở, thông báo và hủy.

Các định nghĩa về tác nhân tùy chỉnh vẫn là hợp đồng khởi chạy do quản trị viên kiểm soát. Việc đăng ký một nhị phân và các đối số cấp quyền xử lý các đặc quyền thực thi cục bộ của người dùng máy chủ; đăng ký không phải là một hộp cát. Các thăm dò phiên bản chỉ chấp nhận cờ phiên bản được công nhận và thực thi đã đăng ký.

## Ra mắt nội bộ API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` giải quyết các đối số và tệp thực thi từ định nghĩa đã đăng ký và chấp nhận `cwd` và `env` làm tùy chọn khởi chạy. Mã ứng dụng đáng tin cậy có thể chuyển đối số thứ ba riêng biệt với `httpMcpServers` và lệnh gọi lại cập nhật công cụ cho phiên gốc. Khoản trợ cấp mặc định trống. Tác nhân phải quảng cáo hỗ trợ HTTP MCP trước khi nhận được bất kỳ bộ mô tả máy chủ nào trong `session/new`. Người quản lý nắm bắt khoản trợ cấp khi khởi chạy và sử dụng các giá trị tương tự để tạo phiên. Sự ra mắt của Antigravity sử dụng `--process-per-session` cho khoản trợ cấp như vậy.

Con kế thừa cùng danh sách cho phép hệ điều hành, thiết bị đầu cuối, ngôn ngữ và chứng chỉ như trình khởi chạy CLI. Bí mật Server/provider không được sao chép từ môi trường gốc. Thông tin xác thực mà CLI đã chọn cần phải được chuyển một cách rõ ràng hoặc được cung cấp thông qua xác thực cục bộ của chính CLI đó. Đứa trẻ vẫn có quyền hệ thống tệp của người dùng cục bộ và có thể đọc cấu hình của chính nó.

## Vòng đời và giới hạn gốc

1. Sinh ra tệp nhị phân đã đăng ký, khởi tạo ACP và tạo phiên bắt nguồn từ thư mục làm việc đã chọn. Khởi tạo có giới hạn mười giây.
2. Gửi lời nhắc và thu thập thông báo văn bản chỉ cho phiên đó. `sendPromptResult` trả về văn bản đã chụp và lý do được báo cáo trong phản hồi RPC của lời nhắc gốc. `sendPrompt` trả về văn bản cho phần phụ trợ.
3. Sử dụng một thời hạn nhanh chóng, bao gồm mọi hoạt động khởi tạo chưa hoàn thành; mặc định là 120 giây. Lời nhắc đồng thời trong cùng một quá trình bị từ chối.
4. Khi hết thời gian chờ, hãy thử `session/cancel` và chấm dứt quá trình. Cửa sổ 100 mili giây được giới hạn cho phép xóa thông báo trước khi chấm dứt.
5. Đóng trạng thái vận chuyển và xóa phiên khi khởi tạo không thành công, kết nối đóng, quá trình thoát hoặc người gọi tắt nó.

Yêu cầu cấp phép công cụ bị từ chối. Không có khả năng của hệ thống tập tin hoặc máy khách đầu cuối nào được quảng cáo. Những hạn chế này không tạo hộp cát cho chính tệp nhị phân con hoặc thay thế cài đặt ủy quyền của chính CLI.

Cả văn bản gốc và stdout/stderr kế thừa đều giữ lại tối đa 1 MiB ký tự, giữ nguyên đầu ra mới nhất kèm theo thông báo cắt bớt. Một khung dây gốc riêng lẻ được giới hạn ở 2 MiB byte trước khi phân tích cú SDK. Đặt lại bộ đệm cho mỗi lời nhắc.

`kill(sessionId)` gửi SIGTERM, sau đó SIGKILL sau năm giây nếu quá trình chưa thoát. Hết thời gian chờ của lời nhắc kế thừa sẽ giải phóng trình nghe và bộ hẹn giờ nhưng vẫn để phiên có sẵn cho lời nhắc khác; người gọi vẫn chịu trách nhiệm về `kill()` hoặc `killAll()` khi kết thúc.

## Sự kiện và kiểm tra

Người quản lý phát ra `stdout`, `stderr` và `exit`, mỗi cái có `sessionId`. `sessionError` báo cáo lỗi vận chuyển đã được vệ sinh. Sự kiện `error` tương thích chỉ được phát ra khi nó có người đăng ký, do đó, một tệp nhị phân bị thiếu có thể gây ra lỗi EventEmitter chưa được xử lý.

Lệnh gọi lại cập nhật công cụ tùy chọn sẽ quan sát các thông báo `tool_call` và `tool_call_update` cho lượt hiện tại của phiên gốc. Mỗi bản cập nhật mang lệnh gọi công cụ ID và có thể bao gồm dữ liệu kết quả hoặc lỗi. Công nhân thực hiện lệnh gọi công cụ và nhận kết quả trực tiếp. Hãy coi tất cả tải trọng được quan sát là dữ liệu không đáng tin cậy.

- `getSession(sessionId)` trả về phiên được quản lý hoặc `undefined`.
- `getActiveSessions()` không bao gồm các phiên đã dừng hoặc đang dừng.
- `sendInput(sessionId, input)` chỉ khả dụng cho bộ điều hợp kế thừa trực tiếp; ACP gốc từ chối đầu vào thô để bảo vệ luồng JSON-RPC của nó.
- `killAll()` chấm dứt mọi phiên được quản lý bởi phiên bản đó.

## Ranh giới xác thực

Các fixture tất định bao phủ quá trình bắt tay gốc, đầu ra văn bản, quyền bị từ chối,
hủy bỏ, lời nhắc đồng thời, khởi tạo thất bại, tiến trình thoát, giới hạn đầu ra
và sự cô lập bí mật. Các trường hợp hồi quy hiện có về bộ đệm/listener cũ
vẫn được bao phủ. Những kiểm thử này không chứng minh khả năng đăng nhập Gemini trực tiếp
hoặc suy luận thành công từ nhà cung cấp; những việc đó yêu cầu một kiểm thử khói
được ủy quyền riêng trong môi trường đích.

## Tài liệu liên quan

- [Các giao thức tác nhân](./AGENT_PROTOCOLS_GUIDE.md)
- [Các hợp đồng khởi chạy CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Các công cụ CLI](../reference/CLI-TOOLS.md)
- [Máy chủ A2A](./A2A-SERVER.md)
- [Các tác nhân đám mây](./CLOUD_AGENT.md)
