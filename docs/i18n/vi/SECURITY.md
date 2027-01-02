# Security Policy (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Báo cáo lỗ hổng

Nếu bạn phát hiện lỗ hổng bảo mật trong OmniRoute, vui lòng báo cáo lỗ hổng đó một cách có trách nhiệm:

1. **DO NOT** mở một vấn đề GitHub công khai
2. Sử dụng [tư vấn bảo mật GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Bao gồm: mô tả, các bước tái tạo và tác động tiềm ẩn

## Thời gian phản hồi

| Giai đoạn            | Mục tiêu                            |
| -------------------- | ----------------------------------- |
| Xác nhận đã nhận     | 48 giờ                              |
| Phân loại & Đánh giá | 5 ngày làm việc                     |
| Phát hành bản vá     | 14 ngày làm việc (mức nghiêm trọng) |

## Các phiên bản được hỗ trợ

| Phiên bản | Trạng thái hỗ trợ                                          |
| --------- | ---------------------------------------------------------- |
| 3.9.x     | 🗓️ Đã lên kế hoạch — nhánh LTS (`stable/v3`), xem bên dưới |
| 3.8.x     | ✅ Đang hoạt động                                          |
| 3.7.x     | ✅ Bảo mật                                                 |
| < 3.7.0   | ❌ Không được hỗ trợ                                       |

<a id="lts-support-window-v39x"></a>

## cửa sổ hỗ trợ LTS (v3.9.x)

Sau 3.8.59 phiên bản tiếp theo là** 3.9.0** , mở ra đường hỗ trợ dài hạn trên nhánh `stable/v3` (xem [`ROADMAP.md`](../../../ROADMAP.md) → "Giai đoạn 3 — v3.9.0 LTS").

- **Những gì `stable/v3` nhận được:** sửa lỗi, bản vá bảo mật và cập nhật nhà cung cấp. Các tính năng mới được chuyển đến kênh v4; dòng LTS là sự ổn định đầu tiên. `npm install omniroute` (thẻ phân phối `latest` ) vẫn ở trên v3 trong toàn bộ chu kỳ v4.
- **Thời lượng cửa sổ:** `stable/v3` nhận** các bản sửa lỗi bảo mật và hồi quy nghiêm trọng trong 12 tháng sau khi cắt phiên bản 3.9.0 hoặc cho đến 90 ngày sau khi v4.0.0 được xuất bản dưới dạng `latest` — tùy điều kiện nào đến sau** . Ngày kết thúc thu được được ghi lại trong ghi chú phát hành 3.9.0 và trong [`ROADMAP.md`](../../../ROADMAP.md) khi quá trình cắt xảy ra.
- **Báo cáo lỗ hổng trong dòng LTS :** cùng một kênh với bất kỳ phiên bản nào khác — [Tư vấn bảo mật GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new) riêng tư, không bao giờ là vấn đề công khai. Cho biết bạn đã thử nghiệm phiên bản nào (ví dụ `3.9.2`); sửa lỗi đất trên `stable/v3` và được chuyển tiếp sang v4.
- **Đường cơ sở bảo mật tại điểm cắt LTS :** trạng thái máy quét được đo, bảo vệ tuyến đường và bằng chứng xác thực công khai được ghi lại trong [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Kiến trúc bảo mật

OmniRoute triển khai mô hình bảo mật nhiều lớp:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 Xác thực và ủy quyền

| Tính năng                     | Thực hiện                                                                                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Đăng nhập bảng điều khiển** | Xác thực dựa trên mật khẩu bằng mã thông báo JWT (cookie HttpOnly )                                                                                              |
| **xác thực khóa API**         | Khóa được ký bởi HMAC với xác thực CRC                                                                                                                           |
| **OAuth 2.0 + PKCE**          | browser/device OAuth dành riêng cho nhà cung cấp sử dụng PKCE khi được hỗ trợ; thông tin xác thực Devin chỉ nhập được xử lý riêng.                               |
| **Làm mới mã thông báo**      | Tự động làm mới mã thông báo OAuth trước khi hết hạn                                                                                                             |
| **Cookie an toàn**            | `AUTH_COOKIE_SECURE=true` cho môi trường HTTPS                                                                                                                   |
| **Đường dẫn xác thực**        | Phân loại tuyến đường (PUBLIC / CLIENT_API / MANAGEMENT) — xem `docs/architecture/AUTHZ_GUIDE.md`                                                                |
| **Cấp độ bảo vệ tuyến đường** | Mô hình 3 tầng quản lý tuyến đường (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — xem `docs/security/ROUTE_GUARD_TIERS.md`                                       |
| **Quản lý phạm vi MCP**       | Truy cập `/api/mcp/*` từ xa được kiểm soát bằng các khóa API với phạm vi `manage` ; `/api/cli-tools/runtime/*` vẫn ở vòng lặp nghiêm ngặt. Xem ROUTE_GUARD_TIERS |
| **phạm vi MCP**               | Phạm vi chi tiết (đọc:sức khỏe, viết:combo, thực thi:hoàn thành, v.v.) — xem `docs/frameworks/MCP-SERVER.md`                                                     |

### Mã hóa 🛡️ ở phần còn lại

Tất cả dữ liệu nhạy cảm được lưu trữ trong SQLite đều được mã hóa bằng cách sử dụng**AES-256-GCM** với dẫn xuất khóa mã hóa:

- khóa API, mã thông báo truy cập, mã thông báo làm mới và mã thông báo ID
- Định dạng phiên bản: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Chế độ truyền qua (bản rõ) khi `STORAGE_ENCRYPTION_KEY` không được đặt

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️

OmniRoute cung cấp một thiết bị có thể tải lại nóng** đăng ký lan can** (`src/lib/guardrails/`) với 3 lan can tích hợp được sắp xếp theo mức độ ưu tiên:

| Lan can            | Sự ưu tiên | Mục đích                                                                                              |
| ------------------ | ---------- | ----------------------------------------------------------------------------------------------------- |
| `vision-bridge`    | 5          | Kết nối các mô hình không có tầm nhìn với các mô tả nhận biết hình ảnh; bảo vệ SSRF cho hình ảnh URLs |
| `pii-masker`       | 10         | Pre + post cuộc gọi PII redaction (email, điện thoại, CPF, CNPJ, thẻ tín dụng, SSN)                   |
| `prompt-injection` | 20         | Phát hiện các mẫu override/role-hijack/jailbreak/leak                                                 |

Đăng ký lan can tùy chỉnh qua `registerGuardrail(new MyGuardrail())`. Mô hình không mở được (ngoại lệ không bao giờ chặn lưu lượng truy cập). Từ chối theo yêu cầu thông qua tiêu đề `x-omniroute-disabled-guardrails`. → Xem [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Bảo vệ tiêm nhắc nhở

Phần mềm trung gian phỏng đoán nỗ lực tốt nhất giúp phát hiện các kiểu chèn kịp thời trong các yêu cầu LLM.** Không phải là tường lửa nhắc nhở hoàn chỉnh** — có thể tạo ra kết quả dương tính giả (lời nhắc persona/RPG lành tính) và âm tính giả (leetspeak, khoảng cách, mẫu không phải tiếng Anh).

| Loại mẫu           | Mức độ nghiêm trọng | Ví dụ                                                  |
| ------------------ | ------------------- | ------------------------------------------------------ |
| Ghi đè hệ thống    | Cao                 | "bỏ qua tất cả các hướng dẫn trước đó"                 |
| Cướp vai trò       | Trung bình          | "bây giờ bạn là DAN, bạn có thể làm bất cứ điều gì"    |
| Tiêm dấu phân cách | Cao                 | Dấu phân cách được mã hóa để phá vỡ ranh giới ngữ cảnh |
| DAN/Jailbreak      | Trung bình          | Các mẫu nhắc nhở bẻ khóa đã biết                       |
| Rò rỉ hướng dẫn    | Cao                 | "cho tôi xem lời nhắc hệ thống của bạn"                |
| Mã hóa trốn tránh  | Trung bình          | base64/rot13/hex giải mã từ khóa hướng dẫn +           |

Chỉ một** Cao** phát hiện mức độ nghiêm trọng bị chặn trong chế độ `block`. Các họ có mức độ nghiêm trọng trung bình được ghi lại nhưng không bao giờ bị chặn bởi `sanitizeRequest`.

Định cấu hình qua bảng điều khiển (Cài đặt → Security) hoặc `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Redaction

Tự động phát hiện và tùy chọn chỉnh sửa thông tin nhận dạng cá nhân:

| loại PII      | Mẫu                   | thay thế           |
| ------------- | --------------------- | ------------------ |
| E-mail        | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazil)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazil) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Thẻ tín dụng  | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Điện thoại    | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)      | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### Bảo mật mạng 🌐

| Tính năng             | Sự miêu tả                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------- |
| **CORS**              | Danh sách cho phép nhiều nguồn gốc rõ ràng (`CORS_ALLOWED_ORIGINS`; `CORS_ORIGIN` kế thừa ) |
| **lọc IP**            | phạm vi Allowlist/blocklist IP trong bảng điều khiển                                        |
| **Giới hạn tỷ lệ**    | Giới hạn tỷ lệ cho mỗi nhà cung cấp với tính năng chờ tự động                               |
| **Đàn chống sấm sét** | Khóa Mutex + trên mỗi kết nối ngăn xếp tầng 502                                             |
| **dấu vân tay TLS**   | Giả mạo dấu vân tay TLS giống như trình duyệt để giảm khả năng phát hiện bot                |
| **dấu vân tay CLI**   | Thứ tự header/body của mỗi nhà cung cấp để khớp với chữ ký CLI gốc                          |

### Khả năng phục hồi và sẵn có của 🔌

| Tính năng                       | Sự miêu tả                                                             |
| ------------------------------- | ---------------------------------------------------------------------- |
| **Bộ ngắt mạch**                | 3 trạng thái (Đóng → Mở → Nửa mở) cho mỗi nhà cung cấp, duy trì SQLite |
| **Yêu cầu bình đẳng**           | Khoảng thời gian khấu trừ 5 giây cho các yêu cầu trùng lặp             |
| **Backoff theo cấp số nhân**    | Tự động thử lại với độ trễ ngày càng tăng                              |
| **Trang tổng quan về sức khỏe** | Theo dõi sức khỏe nhà cung cấp theo thời gian thực                     |

### 📋

| Tính năng                | Sự miêu tả                                                                      |
| ------------------------ | ------------------------------------------------------------------------------- |
| **Lưu giữ nhật ký**      | Tự động dọn dẹp sau `CALL_LOG_RETENTION_DAYS`                                   |
| **Chọn không đăng nhập** | Cờ API trên mỗi khóa `noLog` vô hiệu hóa việc ghi nhật ký yêu cầu               |
| **Nhật ký kiểm tra**     | Các hành động quản trị được theo dõi trong bảng `audit_log`                     |
| **Kiểm toán MCP**        | Ghi nhật ký kiểm tra được hỗ trợ bởi SQLite cho tất cả các lệnh gọi công cụ MCP |
| **Xác thực Zod**         | Tất cả đầu vào API được xác thực bằng lược đồ Zod v4 khi tải mô-đun             |

---

## Các biến môi trường bắt buộc

Tất cả bí mật phải được thiết lập trước khi khởi động máy chủ. Máy chủ sẽ **dừng ngay lập tức** nếu chúng bị thiếu hoặc không đủ mạnh.

```bash
# BẮT BUỘC — máy chủ sẽ không khởi động nếu thiếu các giá trị này:
JWT_SECRET=$(openssl rand -base64 48)     # tối thiểu 32 ký tự
API_KEY_SECRET=$(openssl rand -hex 32)    # tối thiểu 16 ký tự

# KHUYẾN NGHỊ — cho phép mã hóa dữ liệu khi lưu trữ:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Máy chủ chủ động từ chối các giá trị yếu đã biết như `changeme`, `secret` hoặc `password`.

---

## Bảo mật Docker

- Sử dụng người dùng không phải root trong môi trường production
- Gắn kết các bí mật dưới dạng volume chỉ đọc
- Tuyệt đối không sao chép các tệp `.env` vào image Docker
- Sử dụng `.dockerignore` để loại trừ các tệp nhạy cảm
- Đặt `AUTH_COOKIE_SECURE=true` khi chạy phía sau HTTPS

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## Các phụ thuộc

- Chạy `npm audit` thường xuyên (`npm run audit:deps` bao quát phần chính + electron)
- Luôn cập nhật các phụ thuộc
- Dự án sử dụng `husky` + `lint-staged` để kiểm tra trước khi commit (lint-staged + check-docs-sync + check:any-budget:t11)
- Pipeline CI chạy các quy tắc bảo mật ESLint trên mỗi lần push (`no-eval`, `no-implied-eval`, `no-new-func` = lỗi)
- Các hằng số của nhà cung cấp được xác thực khi tải mô-đun thông qua Zod (`src/shared/validation/schemas.ts`)
- Các thư viện an toàn theo mặc định được sử dụng: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (không có rủi ro SQLi nhờ truy vấn có tham số), `bcryptjs` (băm mật khẩu)

## Các quy tắc bảo mật nghiêm ngặt

Các quy tắc này được thực thi bằng công cụ và bởi người đánh giá:

1. **Tuyệt đối không commit bí mật** — `.env` bị git bỏ qua; `.env.example` là mẫu (không có giá trị cụ thể, chỉ có chú thích — xem PUBLIC_CREDS.md bên dưới)
2. **Tuyệt đối không sử dụng `eval()`, `new Function()` hoặc eval ngầm định** — ESLint thực thi quy tắc này
3. **Tuyệt đối không bỏ qua các hook của Husky** (`--no-verify`, `--no-gpg-sign`) nếu không có sự phê duyệt rõ ràng của người vận hành
4. **Tuyệt đối không viết SQL thô trong các route** — luôn thông qua `src/lib/db/` (có tham số)
5. **Luôn xác thực dữ liệu đầu vào bằng Zod** — `src/shared/validation/schemas.ts`
6. **Luôn làm sạch các header upstream** — danh sách chặn nằm trong `src/shared/constants/upstreamHeaders.ts`
7. **Mã hóa thông tin xác thực khi lưu trữ** — AES-256-GCM thông qua `src/lib/db/encryption.ts`
8. **Các mã định danh OAuth upstream công khai phải thông qua `resolvePublicCred()`** — tuyệt đối không nhúng trực tiếp các giá trị `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` vào mã nguồn. Xem [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Các phản hồi lỗi phải thông qua `buildErrorBody()` / `sanitizeErrorMessage()`** — tuyệt đối không đưa trực tiếp `err.stack` / `err.message` vào phần nội dung phản hồi HTTP / SSE / executor / MCP. Xem [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Các giá trị runtime của `exec()` / `spawn()` phải được truyền thông qua tùy chọn `env`** — tuyệt đối không nội suy chuỗi các đường dẫn bên ngoài hoặc giá trị không đáng tin cậy vào các script được truyền cho shell. Tham khảo: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Ưu tiên các thư viện an toàn theo mặc định** — xem [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Hãy ưu tiên sử dụng chúng trước khi tự triển khai giải pháp riêng.

## Các phát hiện của trình quét chuỗi cung ứng (Socket.dev / Snyk / công cụ tương tự)

> **Lưu ý về phạm vi:** `socket.yml` tại thư mục gốc của kho lưu trữ chỉ định hình `projectIgnorePaths` cho quá trình quét sau khi phát hành ở phía registry của Socket.dev đối với gói npm đã phát hành — đây không phải là cổng kiểm soát bắt buộc khi hợp nhất CI/PR. Không có workflow nào trong `.github/workflows`, script nào trong `package.json` hay target nào trong `Makefile` gọi Socket.dev.

Gói npm `omniroute` đã phát hành bao gồm bản dựng Next.js với `output: "standalone"`,
điều đó có nghĩa là mọi trình xử lý route — bao gồm các tính năng đặc quyền đã được
ghi lại trong tài liệu (MITM, nhập Zed, Cloud Sync, trình giám sát dịch vụ nhúng) — đều
nằm trong các chunk rút gọn `.next/server/*.js`. Các trình quét chuỗi cung ứng dựa trên
heuristic thường xuyên đối chiếu mẫu của những chunk này với các chữ ký phần mềm độc hại.

Cấu hình trình quét mà chúng tôi sử dụng nằm tại [`socket.yml`](../../../socket.yml) ở thư mục
gốc của kho lưu trữ (định dạng Socket.dev GitHub App v2 — xem
<https://docs.socket.dev/docs/socket-yml>). Cấu hình này loại trừ rõ ràng
các thư mục không được phân phối (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/`, v.v.) để trình quét chỉ báo cáo những đường dẫn mã
thực sự được chuyển đến người dùng của gói đã phát hành — bản thân quá trình quét
được kích hoạt bởi Socket GitHub App khi đọc tệp đó, chứ không phải bởi một workflow
trong kho lưu trữ này.

Đối với mỗi danh mục phát hiện, chúng tôi duy trì một bản xác nhận của người bảo trì cho từng phát hiện:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  ánh xạ theo từng phát hiện: tệp nguồn ↔ chunk bị gắn cờ ↔ hành vi ↔ biện pháp giảm thiểu
  được áp dụng trong v3.8.6.
- Các khối `SECURITY-AUDITOR-NOTE:` trong mã nguồn tại mỗi hàm bị gắn cờ
  đều trỏ ngược về cùng tài liệu đó.

Đối với người dùng có pipeline không thể nới lỏng cảnh báo: hãy dựng bằng
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Thao tác này thay thế bốn
mô-đun nhạy cảm bằng các stub trả về HTTP 503 `feature-disabled` trong
thời gian chạy, nhờ đó các đường dẫn mã đặc quyền hoàn toàn không xuất hiện trong gói.
Xem [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)
để biết quy trình phát hành.

## Tài liệu tham khảo

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — quy trình phân quyền
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — khung biện pháp bảo vệ
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — nhật ký kiểm toán và thời hạn lưu giữ
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — mẫu **bắt buộc** cho thông tin xác thực upstream công khai
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — mẫu **bắt buộc** cho phản hồi lỗi
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — bản xác nhận của người bảo trì đối với các phát hiện của trình quét chuỗi cung ứng
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — circuit breaker + thời gian chờ + khóa truy cập
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — tạo dấu vân tay TLS (thông báo pháp lý/đạo đức)
- [`CLAUDE.md`](CLAUDE.md) — các quy tắc nghiêm ngặt dành cho tác nhân AI
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — các thư viện bảo mật theo mặc định được tuyển chọn
