# 📖 Setup Guide — OmniRoute (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Tài liệu tham khảo thiết lập đầy đủ cho OmniRoute. Để xem phiên bản nhanh, hãy tham khảo [Khởi động nhanh trong README](../README.md#-quick-start).

## Mục lục

- [Phương pháp cài đặt](#install-methods)
- [Cấu hình công cụ CLI](#cli-tool-configuration)
- [Thiết lập giao thức (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Cấu hình thời gian chờ](#timeout-configuration)
- [Chế độ chia cổng](#split-port-mode)
- [Linux vô hiệu (xbps-src)](#void-linux-xbps-src-template)
- [Đang cập nhật](#updating)
- [Gỡ cài đặt](#uninstalling)

---

<a id="install-methods"></a>

## Phương pháp cài đặt

### npm (được khuyến nghị)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Bảng điều khiển mở tại `http://localhost:20128` và API cơ sở URL là `http://localhost:20128/v1`.

> **người dùng npm:** Lệnh bỏ qua các tập lệnh cài đặt gói có mục đích. Các gói đã mang các tệp gốc dựng sẵn. Để biết cách kiểm tra chúng, hãy xem [npm install-scripts bị chặn](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **người dùng pnpm:** cờ `--allow-build` là bắt buộc để kích hoạt tập lệnh xây dựng gốc cho `better-sqlite3` và `@swc/core`. Lệnh `pnpm approve-builds -g` không được hỗ trợ cho cài đặt toàn cầu trên pnpm v11.

### Vòm Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Gói AUR](https://aur.archlinux.org/packages/omniroute-bin) cài đặt OmniRoute và cung cấp dịch vụ người dùng systemd.

### Từ nguồn

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **lưu ý Windows :** Theo mặc định, OmniRoute sử dụng `%APPDATA%\omniroute` khi không có thư mục `%USERPROFILE%\.omniroute` kế thừa. Đặt `DATA_DIR` để chọn vị trí thư mục dữ liệu khác.

<!-- -->

> **Ghi chú:** `npm install` tự động tạo `.env` từ `.env.example` trong lần chạy đầu tiên. Các lần cài đặt tiếp theo sẽ không ghi đè `.env` hiện có, do đó các tùy chỉnh được giữ nguyên. Để gieo lại, hãy xóa `.env` trước khi chạy lại.

### Docker

Xem [Hướng dẫn Docker](./DOCKER_GUIDE.md) để biết cách thiết lập Docker hoàn chỉnh bao gồm Cấu hình soạn thảo và Caddy HTTPS.

### Ứng dụng dành cho máy tính để bàn (Electron)

OmniRoute cung cấp một trình bao bọc máy tính để bàn được xây dựng trên Electron 41 + electron-builder 26.10. Các tập lệnh có sẵn (root không gian làm việc):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Các bản phát hành của trình cài đặt trên máy tính để bàn được đính kèm với Bản phát hành GitHub. Để biết thông tin chi tiết về Electron đầy đủ (ký tên, cầu IPC, bản phân phối), hãy xem [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Máy chủ không đầu (CI/automation)

Đối với các thiết lập không giám sát (Docker, Kubernetes, CI), hãy sử dụng:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Kết hợp với các env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, v.v.), điều này cho phép bạn tạo ra một phiên bản OmniRoute hoàn toàn có thể viết được.

### Tùy chọn CLI

| Yêu cầu                 | Sự miêu tả                                                                  |
| ----------------------- | --------------------------------------------------------------------------- |
| `omniroute`             | Khởi động máy chủ (`PORT=20128`, API và bảng điều khiển trên cùng một cổng) |
| `omniroute setup`       | Hướng dẫn giới thiệu CLI về mật khẩu và nhà cung cấp đầu tiên               |
| `omniroute doctor`      | Chạy kiểm tra tình trạng cục bộ mà không cần khởi động máy chủ              |
| `omniroute providers`   | Khám phá, liệt kê, xác thực và kiểm tra các nhà cung cấp từ CLI             |
| `omniroute config`      | Cấu hình công cụ CLI Danh sách —, nhận, đặt, xác thực cấu hình              |
| `omniroute status`      | Bảng điều khiển trạng thái ngoại tuyến phiên bản —, DB, công cụ, cấu hình   |
| `omniroute logs`        | Truyền nhật ký sử dụng từ API (hỗ trợ `--follow`)                           |
| `omniroute update`      | Kiểm tra hoặc áp dụng các bản cập nhật OmniRoute                            |
| `omniroute provider`    | Quản lý kết nối nhà cung cấp — thêm, liệt kê, xóa, kiểm tra, mặc định       |
| `omniroute --port 3000` | Đặt cổng canonical/API thành 3000                                           |
| `omniroute --mcp`       | Khởi động máy chủ MCP (stdio Transport)                                     |
| `omniroute --no-open`   | Không tự động mở trình duyệt                                                |
| `omniroute --help`      | Hiển thị trợ giúp                                                           |

Thiết lập không đầu có thể được viết kịch bản bằng cờ hoặc biến môi trường:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Chạy chẩn đoán cục bộ mà không cần mở bảng thông tin:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Quản lý nhà cung cấp từ SSH hoặc tập lệnh mà không cần mở bảng điều khiển:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## Cấu hình công cụ CLI

### 1) Kết nối nhà cung cấp và tạo khóa API

1. Mở Bảng điều khiển → `Providers` và kết nối ít nhất một nhà cung cấp (khóa OAuth hoặc API ).
2. Mở Bảng điều khiển → `Endpoints` và tạo khóa API.
3. (Tùy chọn) Mở Trang tổng quan → `Combos` và đặt chuỗi dự phòng của bạn.

### 2) Trỏ công cụ mã hóa của bạn

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Nếu trình soạn thảo của bạn không thể gửi `Authorization: Bearer ...`, thay vào đó hãy sử dụng cơ sở tương thích được mã hóa:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Nhật ký yêu cầu và lịch sử sử dụng lưu trữ các đường dẫn này bằng `[redacted]` thay cho khóa. Proxy ngược hoặc nhật ký truy cập phía trước OmniRoute vẫn nhìn thấy URL đầy đủ, vì vậy hãy ưu tiên tiêu đề `Authorization` bất cứ khi nào người chỉnh sửa có thể gửi nó.

Hoạt động với Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode và SDKs tương thích với OpenAI.

#### Tự động cấu hình với `setup-*`

Thay vì dán URL cơ sở và khóa bằng tay, hãy để OmniRoute viết cấu hình riêng của từng công cụ từ danh mục mô hình trực tiếp. Một lệnh cho mỗi công cụ:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Mỗi người chấp nhận `--remote <url> --api-key <key>` để định cấu hình một công cụ cục bộ dựa trên** xa** OmniRoute, cộng với `--dry-run` để xem trước. Để khởi chạy CLI với đúng env được chèn và không có cấu hình nào được ghi, hãy sử dụng trình khởi chạy chung `omniroute run <target>` (claude, codex, aider, ngỗng, opencode, qwen, gemini); các trình khởi chạy trên mỗi công cụ cũ `omniroute launch` (Claude Code) và `omniroute launch-codex` (Codex) vẫn khả dụng.

Để biết bảng đầy đủ (mỗi lệnh ghi nội dung gì, mọi cờ, quy ước `/v1` cục bộ và từ xa, URL cơ sở), hãy xem** [tích hợp CLI](./CLI-INTEGRATIONS.md)** .

Để biết cấu hình chi tiết cho mỗi công cụ (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot, v.v.), hãy xem phần dành riêng** [Hướng dẫn công cụ CLI](../reference/CLI-TOOLS.md)** .

---

## Thiết lập giao thức (MCP + A2A)

### Thiết lập MCP (Giao thức bối cảnh mô hình)

Bắt đầu vận chuyển MCP ở chế độ stdio:

```bash
omniroute --mcp
```

Luồng xác thực được đề xuất:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Cấu hình máy khách MCP

**Claude Code:**

Claude Code kết nối qua HTTP, `omniroute --mcp` (stdio) không bắt đầu. Truyền tải HTTP bị tắt theo mặc định: trước tiên hãy bật nó trên máy chủ đang chạy. Khi đăng nhập trang tổng quan được bật, một yêu cầu không có thông tin xác thực sẽ nhận được `401`, vì vậy hãy chuyển khóa API chứa `mcp:connect` (hoặc `manage`); một khóa không có `manage`/`admin` cũng cần phạm vi của từng công cụ (xem [phạm vi công cụ MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Thêm vào cài đặt MCP của bạn (stdio, với khóa để người gọi có hiệu trưởng):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Hoặc, khi `mcpTransport` là `streamable-http` (đặt nó trên `/dashboard/mcp` hoặc với `omniroute mcp enable --transport streamable-http`), hãy trỏ mục nhập máy chủ MCP từ xa của khách hàng vào `http://localhost:20128/api/mcp/stream`.

Khóa di chuyển dưới dạng `Authorization: Bearer <api-key>` (xem [MCP Server → Truy cập từ xa](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) dành cho máy chủ từ xa; khóa từ xa cần `mcp:connect` cộng với phạm vi read/write của nó).

**Tài liệu MCP đầy đủ:** [MCP Server README](../../open-sse/mcp-server/README.md) công cụ —, cấu hình IDE, máy khách Python/TS/Go. Tham chiếu toán tử cho các công cụ nén CCR/dedup (điểm đánh dấu, điều kiện tiên quyết, phạm vi của mỗi công cụ, phân trang truy xuất, chẩn đoán): [Điều kiện tiên quyết / hướng dẫn vận hành → của Công cụ nén](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Thiết lập A2A (Giao thức giữa tác nhân với tác nhân)

Xác minh thẻ đại lý:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Gửi một nhiệm vụ:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Tài liệu A2A đầy đủ:** [Máy chủ A2A README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, kỹ năng, phát trực tuyến, vòng đời tác vụ.

---

## Cấu hình thời gian chờ

### Thời gian chờ cơ bản

Đối với hầu hết các hoạt động triển khai, bạn chỉ cần hai biến sau:

| Biến                     | Mặc định                     | Mục đích                                                                                                                                                            |
| ------------------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                     | Đường cơ sở được chia sẻ cho thời gian chờ bắt đầu phản hồi ngược dòng, thời gian chờ Undici ẩn, yêu cầu dấu vân tay TLS và thời gian chờ request/proxy của cầu API |
| `STREAM_IDLE_TIMEOUT_MS` | kế thừa `REQUEST_TIMEOUT_MS` | Khoảng cách tối đa giữa các đoạn phát trực tuyến trước khi OmniRoute hủy bỏ luồng SSE                                                                               |

Khả năng tương thích ngược được duy trì: `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` hiện có và các biến thời gian chờ trên mỗi lớp khác vẫn hoạt động và ghi đè đường cơ sở được chia sẻ.

### Ghi chú dành riêng cho nhà cung cấp

Đối với các luồng ngược dòng tương thích Claude Code(`anthropic-compatible-cc-*`), OmniRoute lấy tiêu đề `X-Stainless-Timeout` gửi đi từ thời gian chờ tìm nạp đã giải quyết để thời gian chờ đọc phía nhà cung cấp luôn phù hợp với cấu hình env của bạn.

Đối với các proxy ngược tương thích Claude Code của bên thứ ba, OmniRoute giữ nguyên bộ `anthropic-beta` mặc định và khi `Client Cache Control` được để lại trên `Auto`, chỉ chuyển tiếp các điểm đánh dấu `cache_control` do khách hàng cung cấp. Chỉ bật nút chuyển đổi "Bật phiên bản beta tư duy làm lại" trên mỗi kết nối khi thượng nguồn đặc biệt yêu cầu các luồng suy nghĩ Claude được làm lại.

### Ghi đè thời gian chờ nâng cao

| Biến                                     | Mặc định                                   | Mục đích                                                                                |
| ---------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | kế thừa `REQUEST_TIMEOUT_MS`               | Thời gian chờ bắt đầu phản hồi ngược dòng được sử dụng cho đến khi tiêu đề phản hồi đến |
| `FETCH_HEADERS_TIMEOUT_MS`               | kế thừa `FETCH_TIMEOUT_MS`                 | Giới hạn thời gian Undici để nhận tiêu đề phản hồi ngược dòng                           |
| `FETCH_BODY_TIMEOUT_MS`                  | kế thừa `FETCH_TIMEOUT_MS`                 | Giới hạn thời gian Undici giữa các khối cơ thể ngược dòng (`0` vô hiệu hóa nó)          |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP thời gian kết nối                                                            |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici hết thời gian chờ ổ cắm duy trì sự sống                                          |
| `TLS_CLIENT_TIMEOUT_MS`                  | kế thừa `FETCH_TIMEOUT_MS`                 | Hết thời gian chờ cho các yêu cầu vân tay TLS được thực hiện thông qua `wreq-js`        |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | kế thừa `REQUEST_TIMEOUT_MS` hoặc `600000` | Đã hết thời gian chờ để chuyển tiếp proxy `/v1` từ cổng API sang cổng bảng điều khiển   |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Hết thời gian chờ yêu cầu đến trên máy chủ cầu nối API                                  |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Hết thời gian chờ tiêu đề đến trên máy chủ cầu nối API                                  |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Thời gian chờ duy trì trên máy chủ cầu API                                              |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Hết thời gian chờ không hoạt động của ổ cắm trên máy chủ cầu API (`0` vô hiệu hóa nó)   |

> **Ghi chú:** Đối với các yêu cầu phát trực tuyến, `FETCH_TIMEOUT_MS` chỉ bao gồm thiết lập kết nối/chờ phản hồi ngược dòng đầu tiên. Khi luồng hoạt động, OmniRoute sẽ chỉ hủy khi ngừng hoạt động thực tế (`STREAM_IDLE_TIMEOUT_MS`) hoặc cơ thể Undici không hoạt động (`FETCH_BODY_TIMEOUT_MS`).

### Khả năng tương thích proxy ngược

Nếu bạn chạy OmniRoute phía sau Nginx, Caddy, Cloudflare hoặc proxy ngược khác, hãy đảm bảo thời gian chờ của proxy cũng cao hơn thời gian chờ OmniRoute stream/fetch của bạn.

Proxy cũng cắt kết nối im lặng quá lâu. Một câu trả lời im lặng trong bao lâu tùy thuộc vào loại của nó:

- MỘT** suối** không im lặng. OmniRoute gửi nhịp tim cứ sau 15 giây (`SSE_HEARTBEAT_INTERVAL_MS`, `0` tắt nó). Đó là một đoạn Anthropic `ping`, một đoạn OpenAI không có lựa chọn nào (một đoạn trống trên tuyến Gemini ) hoặc một sự kiện `response.in_progress` Phản hồi. Đối với các định dạng luồng khác, nhịp tim là dòng nhận xét `:` và nó chỉ được gửi khi `OMNIROUTE_SSE_COMMENTS=on`.
- MỘT** không phát trực tuyến** câu trả lời là im lặng cho đến khi nó sẵn sàng. OmniRoute không gửi gì trong thời gian đó trừ khi bạn đặt `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Nó áp dụng cho `/v1/messages`, `/v1/responses` và `/v1/chat/completions`.

Các tín hiệu này không được thêm vào khi một sidecar Bifröst hoặc nhà cung cấp được đặt trong `OMNIROUTE_SELF_HOSTED_PROVIDERS`, trả lời `/v1/chat/completions` hoặc khi Bifröst phát `/v1/messages`. Ở đó, đặt giới hạn proxy trên khoảng thời gian im lặng dài nhất của thượng nguồn.

| Giới hạn                                      | Những gì nó cắt                                            | phải làm gì                                                                                                                                                                                                                                               |
| --------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (mặc định 60 giây) | Một kết nối không có byte từ OmniRoute trong thời gian dài | Luồng vẫn mở vì nhịp tim. Đối với các câu trả lời không phát trực tuyến, hãy đặt câu trả lời đó phía trên câu trả lời chậm nhất của bạn hoặc đặt `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Hướng dẫn VM](../ops/VM_DEPLOYMENT_GUIDE.md) sử dụng `600s`.        |
| Cloudflare (lỗi 524)                          | Kết nối không có byte từ OmniRoute trong 125 giây          | Đặt `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Sau thời gian đó OmniRoute gửi `200` trước. Sau đó, lỗi muộn sẽ xuất hiện dưới dạng nội dung lỗi JSON bên dưới `200` đó. Chỉ khu vực Doanh nghiệp mới có thể nâng giới hạn lên tới 6.000 giây.              |
| `requestTimeout` của máy chủ chính            | Một yêu cầu mà client chưa gửi xong sau 300 giây           | Không có gì. Đây là mặc định của Node và OmniRoute không đặt nó trên máy chủ chính. Nó không cắt bỏ một yêu cầu đã hoàn tất và chờ đợi một câu trả lời chậm. Trong chế độ chia cổng, cổng API sử dụng `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (bảng trên). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` bị tắt theo mặc định. Xem [ENVIRONMENT.md](../reference/ENVIRONMENT.md) để biết toàn văn.

---

## Chế độ chia cổng

Chạy API và Dashboard trên các cổng riêng biệt cho các tình huống nâng cao (reverse proxy, mạng container):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Mẫu Linux (xbps-src)

Đối với người dùng Void Linux, bạn có thể xây dựng gói gốc bằng cách sử dụng `xbps-src`. Lưu khối này dưới dạng `srcpkgs/omniroute/template`:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## Đang cập nhật

Các bước này cập nhật npm install toàn cầu (`npm install -g omniroute`). Lệnh `omniroute update` chạy `npm install -g`.

1. **Sao lưu dữ liệu của bạn.** Bản cập nhật chỉ tạo một bản sao của các tệp chương trình CLI. Nó không sao chép cơ sở dữ liệu của bạn.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Kiểm tra phiên bản mới.**

   ```bash
   omniroute update --check
   ```

   Mã thoát là `0` khi bạn cập nhật. Đó là `1` khi có phiên bản mới hơn hoặc khi không thể đọc được phiên bản mới nhất.

3. **Áp dụng bản cập nhật.**

   ```bash
   omniroute update --apply
   ```

   `--apply` không yêu cầu xác nhận. Thay vào đó hãy thêm `--dry-run` để xem lệnh cài đặt mà không cần chạy nó. Để cập nhật bằng tay, hãy chạy lệnh tương tự mà trình cập nhật chạy:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Khởi động lại máy chủ.** Máy chủ đang chạy sẽ giữ phiên bản cũ cho đến khi khởi động lại.

   ```bash
   omniroute restart
   ```

   Nếu bạn khởi động máy chủ bằng `--port`, hãy đưa `--port` tương tự vào đây. Nếu systemd hoặc pm2 chạy máy chủ, hãy khởi động lại nó bằng công cụ đó.

Để khôi phục tự động, hãy thêm cờ vào bản cập nhật: `omniroute update --apply --rollback-on-failure`. Nếu phiên bản mới không khởi động, trình cập nhật sẽ khôi phục phiên bản trước đó và dữ liệu của nó. Cờ không sửa chữa bản cập nhật đã bị lỗi nếu không có nó. Nó hoạt động cho npm install toàn cầu trên Linux với dịch vụ daemon. Xem [Khôi phục từ bản cập nhật không thành công](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Để khôi phục bản sao lưu dữ liệu, trước tiên hãy dừng máy chủ. `omniroute restore` từ chối chạy khi máy chủ đang hoạt động.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Gỡ cài đặt

| Lệnh                     | Hành động                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Xóa ứng dụng khỏi hệ thống nhưng **giữ lại DB và các cấu hình của bạn** trong `~/.omniroute`. |
| `npm run uninstall:full` | Xóa ứng dụng VÀ **xóa vĩnh viễn toàn bộ cấu hình, khóa và cơ sở dữ liệu**.                    |

> Để xem hướng dẫn gỡ cài đặt chi tiết cho tất cả các phương thức, hãy xem [UNINSTALL.md](./UNINSTALL.md).
