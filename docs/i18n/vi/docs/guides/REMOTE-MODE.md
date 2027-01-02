# Remote Mode (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Chạy `omniroute` CLI trên máy tính xách tay của bạn trong khi OmniRoute tự chạy ở một nơi khác (a VPS, máy chủ gia đình, một máy khác trên Tailnet của bạn). Bạn đăng nhập một lần bằng `omniroute connect` và từ đó trở đi, các lệnh CLI nhắm mục tiêu vào máy chủ từ xa — cùng các lệnh, cùng một đầu ra, chỉ được thực thi đối với điều khiển từ xa. Một số chỉ có thể hoạt động trên máy mà chúng chạy trên đó: xem [Các lệnh vẫn còn trên máy của bạn](#commands-that-stay-on-your-machine).

Không có công cụ thứ hai để cài đặt: chế độ từ xa là `omniroute` CLI plus có phạm vi thông thường** mã thông báo truy cập** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Cách hoạt động

```
máy tính xách tay của bạn                 OmniRoute từ xa (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (mật khẩu → token)         │
│  ngữ cảnh: vps     │ ───────────────►  │ cấp một access token có phạm vi│
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ mọi route quản lý đều được kiểm│
│ ghi cấu hình       │ ◄───────────────  │ tra theo phạm vi của token     │
│ CỤC BỘ             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Ngữ cảnh** lưu trữ một máy chủ cho mỗi ngữ cảnh (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` chuyển máy chủ đang hoạt động; `default` là cục bộ.
- **Access token** (`oma_live_…`) cấp quyền cho các lệnh quản lý. Chúng
  khác với khóa API suy luận (`sk-…`, được dùng cho `/v1/chat/completions`).
- Chỉ mã băm SHA-256 của token được lưu trữ phía máy chủ. Giá trị thuần văn bản chỉ được hiển thị
  **một lần**, tại thời điểm tạo.

---

## Đang kết nối

### Với mật khẩu quản lý (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Luồng mật khẩu tạo ra một** quản trị viên** mã thông báo theo mặc định (bạn giữ mật khẩu, do đó bạn có toàn quyền kiểm soát). Downscope với `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Tùy chọn: `--port <p>` (khi máy chủ không có), `--name <ctx>` (tên ngữ cảnh), `--scope read|write|admin`. Một URL đầy đủ được vinh danh như hiện tại: `omniroute connect https://omni.example.com`.

Khi máy chủ đã bật xác thực hai yếu tố trên trang tổng quan (Cài đặt → Security), riêng mật khẩu sẽ bị từ chối: CLI sau đó sẽ yêu cầu mã từ ứng dụng xác thực (hoặc mã khôi phục). Chuyển nó lên trước `--totp <code>` để sử dụng không tương tác.

Luồng mật khẩu tuân theo chính sách đăng nhập của trang tổng quan. Khi OIDC là đường dẫn đăng nhập duy nhất hoặc đăng nhập chỉ bằng mật mã được bật, `omniroute connect` bị từ chối bằng `403` giống như cách đăng nhập mật khẩu trang tổng quan; ở chế độ chỉ có mật khẩu, nó vẫn hoạt động từ chính máy chủ. Thay vào đó, hãy sử dụng mã thông báo được tạo trước (phần tiếp theo).

### Với mã thông báo được tạo trước

Tạo mã thông báo có phạm vi trong bảng điều khiển (hoặc với `omniroute tokens create`) và dán nó — mà không cần mật khẩu:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI xác thực nó thông qua `GET /api/cli/whoami` và lưu nó dưới dạng ngữ cảnh hoạt động.

---

## Phạm vi

Ba cấp độ, phân cấp (`admin ⊃ write ⊃ read`):

| Phạm vi | Có thể làm được                                                                  |
| ------- | -------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`        |
| `write` | đọc**+** configure/apply — `setup-codex`, `config set`, combo                    |
| `admin` | viết**+** quản lý — `tokens` CRUD, thêm nhà cung cấp, dịch vụ, chính sách, oauth |

Máy chủ suy ra phạm vi mà mỗi tuyến đường yêu cầu từ phương thức HTTP (`GET` → read, đột biến → write) cộng với danh sách cho phép của quản trị viên đối với các bề mặt nhạy cảm ( đột biến `/api/cli/tokens`, `/api/providers` và `/api/provider-nodes`, `/api/oauth`, `/api/services`, …). Xem [Xác thực quản lý](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Mã thông báo không đủ phạm vi sẽ nhận được `403` với thông báo rõ ràng.

> Các tuyến sinh ra các tiến trình (`/api/services/*`, `/api/mcp/*`, …) ở lại** chỉ vòng lặp** — mã thông báo từ xa không bao giờ có thể tiếp cận họ, bất kể phạm vi.

---

## Các lệnh vẫn còn trên máy của bạn

Các lệnh này hoạt động trên cơ sở dữ liệu, tệp hoặc tiến trình của máy mà chúng chạy trên đó:

| Yêu cầu                                                                                                                                                            | Đối với máy chủ từ xa, sử dụng                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` sẽ đạt được nút tương thích) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                  |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                     |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                    |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                         |
| `status`                                                                                                                                                           | `health`                                                            |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | lệnh tương tự, trên máy đó                                          |

Khi bạn đặt tên cho máy chủ từ xa bằng `--context` hoặc `--base-url`, chúng sẽ dừng lại, không thay đổi gì và in lệnh để sử dụng thay thế. Khi nó chỉ xuất phát từ bối cảnh hoạt động hoặc từ môi trường, `keys add`, `keys list`, `keys remove` và `providers rotate` cũng dừng lại; những người khác hành động trên máy của bạn và nói như vậy.

Các lệnh `keys add`, `keys list`, `keys remove`, `providers rotate` và `combo` chỉ chuyển sang cơ sở dữ liệu trên máy của bạn khi mục tiêu là máy chủ của chính máy của bạn và máy chủ đó tắt. Ba lệnh `keys` cũng thực hiện điều đó khi máy chủ đó không có tuyến đường mà họ cần. Máy chủ riêng của máy của bạn có nghĩa là địa chỉ lặp lại trên `PORT` (mặc định `20128`), `DASHBOARD_PORT` hoặc `API_PORT`. Bất kỳ cổng loopback nào khác có thể là một đường hầm dẫn đến máy chủ từ xa, vì vậy nó được tính là một cổng. Không thể phân biệt được đường hầm trên một trong các cổng của máy của bạn: hãy đóng nó lại trước khi bạn chạy các lệnh này.

Nếu bạn thay đổi `PORT` sau khi lưu ngữ cảnh, ngữ cảnh `default` sẽ giữ cổng cũ và cũng được tính là máy chủ từ xa. Lưu bối cảnh với cổng mới và chuyển sang cổng đó:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Kết nối Antigravity trên bản cài đặt từ xa

Antigravity sử dụng màn hình đồng ý firstparty/nativeapp của Google. Google chỉ
trả về mã ủy quyền khi **chuyển hướng loopback**
(`http://127.0.0.1:<port>/callback`) **có thể được truy cập từ trình duyệt
phê duyệt đăng nhập**. Trên bản cài đặt VPS từ xa, loopback đó nằm trên máy chủ,
không phải trên máy của bạn, vì vậy màn hình đồng ý **bị treo vĩnh viễn và không
bao giờ phát ra mã** — phương án dự phòng thông thường là "dán URL callback"
không có gì để dán. (Đây là hạn chế từ phía Google: tình trạng treo tương tự xảy
ra trong bất kỳ proxy nào sử dụng ứng dụng desktop Antigravity đi kèm, không chỉ
OmniRoute.)

Dashboard phát hiện điều này trước khi bạn bị kẹt: khi mở **Providers → Antigravity →
Connect** từ một địa chỉ không phải localhost, thông báo chung "sao chép URL callback"
sẽ được thay thế bằng hai biện pháp khắc phục bên dưới, trong đó host và cổng của
bạn đã được điền sẵn. (Địa chỉ LAN cũng được tính — `192.168.x.x` không phải là
localhost đối với callback này.)

Có hai cách được hỗ trợ để kết nối Antigravity với OmniRoute từ xa.

### Tùy chọn A — trình trợ giúp đăng nhập cục bộ (khuyến nghị)

Chạy OAuth trên **máy tính của chính bạn**, nơi có thể truy cập `127.0.0.1`. Trình
trợ giúp giao tiếp trực tiếp với Google, vì vậy quá trình đồng ý có thể hoàn tất
ở nơi mà phiên bản trên dashboard không thể thực hiện được.

**Nếu bạn đã kết nối** (`omniroute connect <host>`), bạn không cần sao chép gì cả —
trình trợ giúp sẽ chuyển thông tin xác thực tới bản cài đặt đó cho bạn:

```bash
# Trên máy CỤC BỘ của bạn (cần Node.js + trình duyệt):
omniroute connect 192.168.0.15        # một lần — tạo context token có phạm vi quản trị viên
npx omniroute login antigravity
#   ↳ mở màn hình đồng ý của Google, thu callback trên một cổng loopback cục bộ,
#     trao đổi callback và POST thông tin xác thực tới context đang hoạt động:
#
#   Antigravity đã được kết nối trên http://192.168.0.15:20128 (kết nối abc123).
#   Không cần dán gì — bạn có thể đóng terminal này.
```

Việc đẩy dữ liệu diễn ra tự động mỗi khi context đang hoạt động trỏ tới một máy
khác. Buộc bật hoặc tắt tính năng này bằng `--push` / `--no-push`, hoặc nhắm tới
một context cụ thể bằng `--context <name>`.

**Nếu máy của bạn không thể truy cập VPS** (bị tường lửa chặn, không có SSH, máy
làm việc cách ly mạng), trình trợ giúp vẫn hoạt động — nó chỉ thực sự _cần_
Google. Sử dụng `--no-push`, hoặc cứ để thao tác đẩy thất bại: trình trợ giúp sẽ
chuyển sang in blob thay vì loại bỏ một phiên ủy quyền mà bạn đã hoàn tất.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Sau đó, trên dashboard **từ xa**: **Providers → Antigravity → Connect**, rồi dán
blob `omniroute-cred-v1.…` vào trường **Step 2** (trường này chấp nhận URL
callback hoặc blob thông tin xác thực). OmniRoute sẽ giải mã blob, chạy quy trình
onboarding Cloud Code ở phía máy chủ và lưu kết nối.

> Blob chứa refresh token — hãy bảo vệ nó như mật khẩu. Khi sử dụng phương thức
> đẩy, blob được gửi một lần qua kết nối đã xác thực của context; khi sử dụng
> phương thức dán, blob được gửi qua kết nối dashboard của bạn. Trong cả hai
> trường hợp, blob được lưu trữ ở trạng thái mã hóa và một lần đẩy thành công sẽ
> không bao giờ in blob ra terminal của bạn.

Các cờ: `--no-browser` (in URL thay vì tự động mở), `--port <n>`
(cố định cổng loopback), `--timeout <ms>`, `--push` / `--no-push` (ghi đè cơ chế
gửi tự động), `--context <name>` (nhắm tới một context cụ thể).

### Tùy chọn B — đường hầm chuyển tiếp cục bộ SSH

Nếu bạn có quyền truy cập SSH vào VPS, hãy chuyển tiếp cổng dashboard để callback
loopback được định tuyến trở lại máy chủ thông qua đường hầm:

```bash
# Trên máy CỤC BỘ của bạn:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# sau đó mở http://localhost:20128 trong trình duyệt CỤC BỘ và kết nối Antigravity
# như bình thường — chuyển hướng 127.0.0.1:20128/callback giờ đây sẽ đến VPS qua SSH.
```

Vì bạn truy cập dashboard dưới dạng `localhost:20128`, quá trình đồng ý của
Google sẽ hoàn tất và callback được chuyển tới máy chủ qua cùng đường hầm đó —
không cần blob. Hãy giữ đường hầm mở cho đến khi kết nối hiển thị là đang hoạt
động.

Không giống các provider sử dụng loopback cố định bên dưới, **chỉ cần một lần
chuyển tiếp** trong trường hợp này: callback Antigravity sử dụng chính cổng
dashboard, vì vậy không cần tạo đường hầm cho cổng thứ hai dành riêng cho
provider.

> Một phương án thay thế hoàn toàn headless (không cần trình trợ giúp, không cần
> đường hầm) là cấu hình thông tin xác thực Google OAuth **của riêng bạn** cùng
> một URL cơ sở công khai; hãy xem các biến môi trường OAuth của provider. Hai
> tùy chọn bên trên không yêu cầu thiết lập Google bổ sung.

---

## Kết nối Codex / Grok khi cài đặt từ xa (nhà cung cấp vòng lặp cố định)

Codex, xAI (`xai-oauth`) và Grok CLI (`grok-cli`) đăng ký một** đã sửa** loopback `redirect_uri` với ứng dụng OAuth ngược dòng của họ. OmniRoute không thể thay đổi nó — nhà cung cấp luôn gửi trình duyệt trở lại cùng một địa chỉ được mã hóa cứng:

| nhà cung cấp | Đã sửa lỗi gọi lại mà nhà cung cấp chuyển hướng đến |
| ------------ | --------------------------------------------------- |
| `codex`      | `http://localhost:1455/auth/callback`               |
| `xai-oauth`  | `http://127.0.0.1:56121/callback`                   |
| `grok-cli`   | `http://127.0.0.1:56122/callback`                   |

`localhost` có nghĩa là** máy chạy trình duyệt** , trong khi máy chủ gọi lại PKCE của OmniRoute lắng nghe trên** máy chủ** vòng lặp lại. Mở trang tổng quan tại một địa chỉ LAN như `http://192.168.0.15:20128` và cả hai không bao giờ gặp nhau: mã ủy quyền được gửi đến `localhost:1455` của máy tính xách tay của bạn, nơi không có gì lắng nghe và nhà cung cấp không đăng nhập được mà không gặp lỗi.

Trang tổng quan phát hiện điều này trước khi mở cửa sổ bật lên và hiển thị lệnh đường hầm thay vì để quá trình đăng nhập thất bại trong im lặng (#8046).

### Sửa — về phía trước** cả hai** cổng

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Cần có hai chuyển tiếp và chỉ chuyển tiếp một vẫn không thành công:

- **`20128`** (cổng bảng điều khiển) tạo nguồn gốc true-localhost, đó là điều khiến OmniRoute khởi động máy chủ gọi lại PKCE — a nguồn gốc LAN không bao giờ đến được nhánh đó.
- **`1455`** (cổng gọi lại cố định của nhà cung cấp) là nơi trình duyệt được gửi trở lại; nó phải đi qua vòng lặp của máy chủ.

Hoán đổi `1455` cho `56121`/`56122` khi kết nối xAI hoặc Grok CLI và `20128` cho cổng bảng điều khiển thực tế của bạn. Giữ đường hầm mở cho đến khi kết nối hiển thị là đang hoạt động.

> **Không có quyền truy cập SSH ?** Codex và Grok CLI cũng chấp nhận mã thông báo được dán —** Dán khóa API** /** Nhập auth.json** tab trên hộp thoại kết nối. Đường dẫn đó không có lệnh gọi lại vòng lặp, vì vậy nó hoạt động từ bất kỳ nguồn gốc nào. Codex cũng chấp nhận mã thông báo truy cập trần hoặc blob phiên `~/.codex/auth.json`. Mã thông báo truy cập cá nhân Codex mờ đục (`at-...`) nằm trong** Mã thông báo truy cập** tab. Tài khoản được kiểm tra trước khi mã thông báo được lưu. Mã thông báo có thời gian tồn tại hữu hạn và phải được luân chuyển, ngay cả khi nhà phát hành không đề nghị hết hạn. Việc xóa kết nối cục bộ không thu hồi mã thông báo ngược dòng. Thu hồi nó tại <https://chatgpt.com/admin/access-tokens>. Đây là khả năng tương thích với thông tin xác thực chính thức cho hoạt động triển khai riêng tư đáng tin cậy chứ không phải chứng thực. Trang mã thông báo truy cập chuyên dụng hiện mô tả không gian làm việc của Doanh nghiệp và Doanh nghiệp; tài liệu xác thực Codex chung vẫn mô tả Enterprise.

---

## Quản lý token

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ in bí mật MỘT LẦN — hãy sao chép ngay
omniroute tokens list                 # che bớt: id, tên, phạm vi, tiền tố, trạng thái, hạn dùng
omniroute tokens revoke <id|prefix>   # thu hồi ngay lập tức
omniroute tokens scopes               # giải thích ba phạm vi
```

Các lệnh `tokens` yêu cầu thông tin xác thực **admin**. Bạn cũng có thể quản lý token trong dashboard tại **Settings → Access Tokens** (tạo, thu hồi, sao chép một lần).

Một token không bao giờ có thể được đúc với quyền lớn hơn người tạo nó đang có. Token `admin` chỉ có thể được tạo bởi operator — phiên dashboard, CLI cục bộ trên chính máy chủ, hoặc `omniroute connect` kèm mật khẩu. Thông tin xác thực máy (access token `admin`, hoặc khóa API có phạm vi `manage`/`admin`) chỉ có thể đúc token `write` và `read`; nếu yêu cầu `--scope admin`, chúng nhận `403`. Việc tắt đăng nhập không mở đường đúc token: access token ở bất kỳ phạm vi nào là thông tin xác thực mà các route luôn xác thực chấp nhận, nên một lệnh gọi ẩn danh nhận `401` ở mọi phạm vi.

---

## Định cấu hình CLI mã hóa từ danh mục từ xa

`omniroute configure` đọc** máy chủ đang hoạt động** danh mục mô hình trực tiếp và viết cấu hình trên** của bạn** máy móc.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Bộ chọn chỉ giữ mô hình IDs (không bao giờ URLs hoặc thông tin xác thực) trong tệp `model-preferences.json` cục bộ, trong phạm vi theo ngữ cảnh và mục tiêu CLI. Mục yêu thích được hiển thị trước các lựa chọn gần đây; sử dụng `--unfavorite` để xóa mô hình đã chọn khỏi danh sách context/target đó.

Hồ sơ bằng văn bản tham chiếu khóa suy luận bằng env var (`OMNIROUTE_API_KEY`) — bí mật không bao giờ được ghi vào đĩa. Để biết thiết lập Codex cơ sở một lần (khối `[model_providers.omniroute]` ), hãy xem [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Khởi chạy CLI từ xa (không có cấu hình được viết)

`omniroute run <target>` cũng tôn trọng bối cảnh hoạt động: URL cơ sở từ xa và thông tin xác thực bối cảnh chỉ được đưa vào quy trình được sinh ra.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Mục tiêu: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (nguồn duy nhất: `bin/cli/cli-manifest.mjs`). Qwen và Gemini chạy với một ngôi nhà biệt lập tạm thời được gỡ bỏ khi thoát ra, vì vậy việc khởi chạy không bao giờ chạm vào — hoặc rò rỉ vào — cấu hình công cụ cá nhân của bạn.

### Các lệnh thiết lập Per-CLI

Mỗi CLI được hỗ trợ đều có lệnh thiết lập nhận biết từ xa (tất cả đều tôn trọng ngữ cảnh hoạt động hoặc `--remote <url> --api-key <key>`). Một công cụ cần có khóa API vì mã thông báo truy cập không dành cho mô hình. Các lệnh lưu khóa trong cài đặt của công cụ sẽ lấy lệnh đầu tiên tồn tại: `--api-key`, khóa API được lưu trong ngữ cảnh, `OMNIROUTE_API_KEY`.

| CLI            | Yêu cầu                    | Nó viết gì                                                                                                                                                                  |
| -------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex          | `omniroute setup-codex`    | hồ sơ `~/.codex/<name>.config.toml` (mỗi mô hình)                                                                                                                           |
| Claude Code    | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (mỗi mô hình)                                                                                                                     |
| OpenCode       | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — nhà cung cấp tương thích `omniroute` openai với mọi mô hình danh mục (chạy `opencode -m omniroute/<model>`)                            |
| Cline          | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` ( chế độ CLI ) + in cài đặt tiện ích mở rộng Mã VS để dán (Tương thích với OpenAI, Base URL** không có** `/v1`)                  |
| Mã Kilo        | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Mã cài đặt `kilocode.*` — Tương thích với OpenAI, Base URL** với** `/v1`                                                         |
| Tiếp tục       | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** với** `/v1`, khóa qua `${{ secrets.OMNIROUTE_API_KEY }}`                         |
| Cursor         | `omniroute setup-cursor`   | in các bước trong ứng dụng (Cài đặt → Models → Ghi đè OpenAI Base URL** với** mô hình + khóa `/v1` + ). Cấu hình Cursor chỉ là bảng trò chuyện SQLite — mờ đục              |
| Mã Roo         | `omniroute setup-roo`      | ghi Roo import JSON (`~/.omniroute/roo-settings.json`) + set `roo-cline.autoImportSettingsPath` + in các bước UI (Tương thích với OpenAI, Base URL** với** `/v1`)           |
| Crush          | `omniroute setup-crush`    | `~/.config/crush/crush.json` — nhà cung cấp `openai-compat`, `base_url`** với** `/v1`, khóa qua `$OMNIROUTE_API_KEY`                                                        |
| Zed            | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** với** `/v1`, khóa được Zed đọc từ `$OMNIROUTE_API_KEY` (không bao giờ được viết) |
| Ngỗng          | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** không có** `/v1` + `GOOSE_MODEL`) + env công thức                                                  |
| Người trợ giúp | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** không có** `/v1` + `model: openai/<id>`) + env công thức (`aider --message --yes`)                                                 |
| Qwen           | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` mục + `OMNIROUTE_API_KEY` trong `~/.qwen/.env`                                                                           |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode cũng phong phú hơn** phần bổ trợ** tích hợp: `omniroute setup opencode` (hiện nhận biết từ xa qua `--remote`) cài đặt `@omniroute/opencode-plugin`. `setup-opencode` là giải pháp thay thế nhẹ tương thích với openai. Khóa API được tham chiếu qua `{env:OMNIROUTE_API_KEY}` — không bao giờ được ghi vào đĩa.
>
> Trên OpenCode v2, thay vào đó hãy sử dụng `@omniroute/opencode-plugin-v2` : cùng một danh mục, hợp đồng trình tải khác nhau. Nó đọc khóa từ kho thông tin xác thực của chính OpenCode khi tích hợp được kết nối, do đó, một cổng từ xa không cần khóa nào trong `opencode.json`.

---

## Quản lý bối cảnh (chuyển đổi giữa các máy chủ)

MỘT** bối cảnh** là một máy chủ đã lưu ( phạm vi + thông tin xác thực baseUrl + ). `omniroute connect` tạo một cái và kích hoạt nó; từ đó trở đi các lệnh nhắm vào nó. Quản lý và chuyển đổi giữa chúng bằng `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Chuyển đổi máy chủ** Các lệnh — tuân theo ngữ cảnh đang hoạt động, ngoại trừ [các lệnh vẫn còn trên máy của bạn](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Chọn máy chủ của một lệnh** mà không cần chuyển đổi. `--context` đặt tên cho máy chủ đã lưu, `--base-url` lấy bất kỳ địa chỉ nào và `--api-key` là chìa khóa để gửi. Chúng hoạt động trước và sau lệnh:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Thứ tự là: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, bối cảnh hoạt động. `launch`, `launch-codex`, `fcc-claude` và các lệnh `setup-*` không đọc `OMNIROUTE_BASE_URL`. Trong một lệnh cũng có `--port`, `--base-url` và `--context` giành chiến thắng.
- Thông tin xác thực của ngữ cảnh chỉ được chuyển đến máy chủ của ngữ cảnh đó.
- Giá trị trống và ngữ cảnh không được lưu là lỗi và không có yêu cầu nào được gửi.
- Lệnh gửi thay đổi đến máy chủ khác hoặc yêu cầu bạn xác nhận thay đổi, trước tiên hãy in địa chỉ trên stderr: `Server: https://staging.example.com:20128`. `--quiet` ẩn nó.
- Một số lệnh sử dụng một trong những tên này cho mục đích khác. Sau `nodes add`, `--base-url` là địa chỉ của nút; sau `cost`, `--api-key` chỉ hiển thị khóa có tên hoặc id đó. Trước lệnh thì cả 2 vẫn chọn server và key.

**Thêm ngữ cảnh theo cách thủ công** (thay vì `connect`), kiểm tra hoặc đổi tên:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Xóa bối cảnh** — nhắc xác nhận; vượt qua `--yes` để bỏ qua nó (bắt buộc đối với các tập lệnh/shell không tương tác, nếu không sẽ từ chối một cách an toàn):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) không thể xóa được. Việc xóa bối cảnh hoạt động sẽ quay trở lại `default`. Mẹo: việc xóa ngữ cảnh chỉ làm giảm** địa phương** thông tin xác thực đã lưu — thu hồi mã thông báo trên máy chủ bằng `omniroute tokens revoke <id>` để thực sự tắt quyền truy cập.

**Xuất/nhập khẩu** bối cảnh (ví dụ để di chuyển chúng giữa các máy). Theo mặc định, việc xuất bỏ qua thông tin xác thực, bao gồm thông tin xác thực được lưu trữ bởi tệp dự phòng. Sử dụng `--include-secrets` một cách rõ ràng khi cần một bản sao lưu mang thông tin xác thực di động:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` giải quyết các tham chiếu chuỗi khóa trước khi xuất và không thành công nếu không thể đọc được bất kỳ thông tin xác thực được tham chiếu nào. `--no-secrets` luôn được ưu tiên. Các tệp xuất được ghi nguyên tử với chế độ `0600`. Hãy coi việc xuất khẩu mang bí mật rõ ràng là tài liệu bí mật. Trên các hệ thống không đầu không có móc khóa OS có thể sử dụng được, CLI sẽ quay trở lại `config.json` với chế độ `0600` và in cảnh báo một lần; việc xuất mặc định vẫn được xử lý lại ở chế độ này.

---

## Kiểm tra nhanh từ đầu đến cuối

Một quy trình có thể sao chép-dán để xác minh thiết lập từ xa từ đầu — kết nối, tạo một
token có phạm vi, định tuyến một lệnh, chuyển trở lại và dọn dẹp. Thay
`192.168.0.15` bằng host/IP của máy chủ của bạn (Tailscale, LAN hoặc một URL
`https://…` công khai).

```bash
# 1. Kết nối (mật khẩu → token quản trị, được lưu dưới dạng context và trở thành context đang hoạt động)
omniroute connect 192.168.0.15                 # hoặc: --key oma_live_xxxx  (không cần mật khẩu)
omniroute contexts current                     # hiển thị máy chủ từ xa + phạm vi

# 2. Sử dụng — các lệnh quản lý giờ đây chạy trên máy chủ từ xa
omniroute tokens create --name laptop --scope read   # tạo một token có phạm vi hẹp hơn
omniroute tokens list                                 # danh sách được che, từ máy chủ từ xa

# 3. Chuyển đổi qua lại
omniroute contexts use default                 # → cục bộ
omniroute contexts use 192-168-0-15            # → lại từ xa (tên lấy từ `contexts list`)

# 4. Dọn dẹp. LƯU Ý: `contexts remove` chỉ xóa thông tin xác thực CỤC BỘ —
#    lệnh này KHÔNG thu hồi token trên máy chủ. Trước tiên, hãy thu hồi ở phía máy chủ nếu bạn
#    muốn thực sự vô hiệu hóa quyền truy cập.
omniroute tokens revoke <id|prefix>            # vô hiệu hóa quyền truy cập trên máy chủ
omniroute contexts remove 192-168-0-15 --yes   # xóa context cục bộ (ngay cả khi đang hoạt động → quay về default), không hỏi xác nhận
```

> `--yes` khiến `contexts remove` chạy không tương tác (bắt buộc trong script/CI; nếu không có
> tùy chọn này, shell không tương tác sẽ từ chối một cách an toàn thay vì bị treo). Khi xóa
> context **đang hoạt động**, hệ thống sẽ tự động quay về `default`.

---

## Ghi chú bảo mật

- Token dạng văn bản thuần chỉ được hiển thị một lần; chỉ hàm băm SHA-256 được lưu trữ (tương tự như khóa API).
- `omniroute connect` sử dụng lại cơ chế khóa khi đăng nhập do thử sai quá nhiều lần cùng chức năng ghi nhật ký kiểm tra.
- Nên ưu tiên HTTPS hoặc Tailnet cho phương thức truyền tải; máy chủ không kèm giao thức sẽ mặc định dùng `http://`
  để thuận tiện cho LAN/Tailscale — hãy truyền URL `https://…` đầy đủ để sử dụng TLS.
- Tệp ngữ cảnh cục bộ được ưu tiên là `~/.omniroute/config.json` (`chmod 600`),
  chỉ chứa một `credentialRef`; bản thân token được lưu trong kho khóa của hệ điều hành
  (`keytar`) và không bao giờ được in trong nhật ký. Các bản cài đặt không giao diện không có
  kho khóa gốc hoạt động sẽ sử dụng chính tệp `0600` đó làm phương án dự phòng rõ ràng và
  đưa ra cảnh báo một lần. Sử dụng `omniroute contexts migrate --yes` sau khi cài đặt
  phần phụ trợ kho khóa.

---

## Các endpoint API (tham khảo)

| Phương thức | Route                 | Xác thực              | Phạm vi                         |
| ----------- | --------------------- | --------------------- | ------------------------------- |
| POST        | `/api/cli/connect`    | mật khẩu; 2FA nếu bật | — (công khai, yêu cầu mật khẩu) |
| GET         | `/api/cli/whoami`     | access token          | đọc                             |
| GET         | `/api/cli/tokens`     | access token          | quản trị                        |
| POST        | `/api/cli/tokens`     | access token          | quản trị                        |
| DELETE      | `/api/cli/tokens/:id` | access token          | quản trị                        |

Xem [openapi.yaml](../openapi.yaml) để biết đầy đủ các schema.
