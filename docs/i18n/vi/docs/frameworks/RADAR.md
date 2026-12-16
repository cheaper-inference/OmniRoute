# Radar Free-Model Catalog (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Nguồn sự thật:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Ranh giới bằng chứng của dịch vụ được lưu trữ:** các quy tắc phía máy chủ được mô tả tại đây đã được xác minh vào
> 2026-09-01 đối với máy chủ Radar riêng tư có chủ đích, tại bản sửa đổi chính xác
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Bản triển khai đó không được phân phối trong
> kho lưu trữ OSS này; khả dụng trên dịch vụ lưu trữ vẫn là một trạng thái vận hành riêng biệt.

Radar là một **tiện ích bổ sung tùy chọn** phủ một danh mục mô hình miễn phí được tuyển chọn mới nhất và có chữ ký lên trên đường cơ sở phát hành (`FREE_MODEL_BUDGETS` trong
`open-sse/config/freeModelCatalog.data.ts`). Tính năng này tồn tại vì hệ sinh thái cấp miễn phí thay đổi
nhanh hơn chu kỳ phát hành — các nhà cung cấp thêm, thu hẹp hoặc ngừng hạn mức miễn phí giữa các
lần phát hành, trong khi danh mục đường cơ sở chỉ có thể được làm mới khi một phiên bản mới được phát hành.

Danh mục phát hành khả dụng mà không cần đánh dấu sao GitHub. Radar làm mới các giới hạn và
trạng thái tại thời điểm đọc, đồng thời có thể thêm các mô hình mới được phát hiện giữa các lần phát hành. Người vận hành có thể ẩn và khôi phục các mô hình cục bộ. Xem [Quy tắc hợp nhất lớp phủ tại thời điểm đọc](#read-time-overlay-merge-rules).

## Trạng thái phân phối

| Khu vực             | Hành vi của máy khách                                                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Danh mục đã ký      | `RADAR_ENABLED` bật Radar. Việc chọn tham gia sẽ bắt đầu quá trình tải xuống ở phía máy chủ với xác minh Ed25519, bộ nhớ đệm cục bộ và tính năng ghi đè mô hình khi đọc. |
| Liên kết giới thiệu | Một nguồn cấp dữ liệu được ký riêng cung cấp các liên kết cố định và chiến dịch theo lịch làm mới riêng.                                                                 |
| Khuyến mãi          | Một nguồn cấp dữ liệu đã ký cung cấp trang Khuyến mãi. Các thẻ hiển thị số tiền, điều kiện, ngày tháng và trạng thái xác minh.                                           |
| Intel               | Một nguồn cấp dữ liệu đã ký riêng cung cấp thứ hạng, độ mới của danh mục và biến động danh mục. Trang Radar liên kết đến Intel khi có bộ nhớ đệm.                        |
| CLI                 | Các lệnh `omniroute radar status` và `omniroute radar sync` sử dụng API cục bộ.                                                                                          |

---

## Trình đọc thông báo công khai

Trình đọc thông báo chung tách biệt với cờ tính năng Radar. Trang chủ của dashboard và trình xem
Changelog lấy `news.json` công khai của repository thông qua một yêu cầu `GET` đơn giản đến
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Chúng không gửi cài đặt Radar, lời nhắc, cấu
hình nhà cung cấp, bản ghi sử dụng hoặc trạng thái loại bỏ cục bộ nào.

`news.json` sử dụng schema v2 khép kín được triển khai bởi `parseNewsPayload()`:

- `schemaVersion: 2` và một bộ sưu tập `items[]` có giới hạn;
- các giá trị `id` thông báo ổn định và duy nhất;
- các trường `active` và `publishedAt` theo định dạng ISO rõ ràng;
- nội dung tiếng Anh bắt buộc với nội dung bản địa hóa tùy chọn;
- các liên kết HTTPS không yêu cầu thông tin xác thực tùy chọn và biểu tượng nằm trong danh sách cho phép;
- lựa chọn thông báo đang hoạt động mới nhất trước, dự phòng locale về tiếng Anh và loại bỏ cục bộ theo từng ID.

Bộ phân tích tạm thời chấp nhận dạng đơn trước đây `{ active, title, message, ... }` để các fork cũ
có thể di chuyển mà không làm hỏng chế độ xem Changelog. Các feed không hợp lệ sẽ không có hiệu lực.
Mục nhập phát hành Radar được cung cấp với `active: false`; việc đổi thành `true` là một hành động
phát hành riêng sau khi hợp nhất và triển khai, đồng thời không thay đổi `RADAR_ENABLED` hay tùy chọn
đồng bộ feed độc lập.

### Mức độ nghiêm trọng và thời hạn (v3, tùy chọn)

Khi bật cờ tính năng `ANNOUNCEMENT_SEVERITY_ENABLED` (mặc định tắt), trình đọc cũng hiểu dạng biểu
diễn v3 của cùng kênh này, được phát hành tại `public/announcements/v3.json`
(`NEWS_V3_JSON_URL` trong `src/shared/utils/releaseNotes.ts`). Khi cờ này tắt, dashboard chỉ đọc
`news.json`, chính xác như trên, và không bao giờ yêu cầu tệp v3.

`parseSeverityNewsPayload()` xác thực schema v3 khép kín:

- `schemaVersion: 3`, các trường mục giống v2, cùng với `severity` bắt buộc là `info`, `warning`
  hoặc `critical` và `expiresAt` tùy chọn (ngày-giờ ISO, sau `publishedAt`);
- một mục `critical` phải có `expiresAt`; không có hộp thoại chặn, mục critical là một biểu ngữ được
  làm nổi bật và có thể loại bỏ;
- các giới hạn giống v2: ID duy nhất, liên kết HTTPS không yêu cầu thông tin xác thực, biểu tượng
  nằm trong danh sách cho phép và nội dung tiếng Anh bắt buộc.

Quy tắc đọc (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- yêu cầu v3 là một `GET` không yêu cầu thông tin xác thực với giới hạn kích thước tính theo byte
  (64 KiB) và giới hạn thời gian (5 s);
- feed v3 hợp lệ có quyền quyết định, kể cả khi rỗng, vì vậy một thông báo rút lại được công bố trong
  v3 sẽ không làm mục v2 xuất hiện trở lại; tệp v3 không khả dụng, quá lớn hoặc không hợp lệ sẽ dự
  phòng về `news.json`;
- v2 và dạng đơn trước đây giữ nguyên hành vi và được đọc là `info`;
- một mục hiển thị khi `publishedAt <= now < expiresAt`; dashboard đánh giá lại vào thời điểm xuất
  bản hoặc hết hạn tiếp theo (`nextNewsTransitionMs()`), vì vậy một thông báo có giới hạn thời gian
  sẽ rời khỏi trang đang mở mà không cần tải lại hoặc tạo yêu cầu mới;
- Trang chủ hiển thị một thông báo, được xếp hạng theo mức độ nghiêm trọng rồi đến ngày, bỏ qua các ID
  đã bị loại bỏ (việc loại bỏ vẫn theo từng ID); tab tin tức Changelog giữ thứ tự thời gian và nêu
  mức độ nghiêm trọng của từng mục.

Tệp v3 phải giữ nguyên các ID và trạng thái kích hoạt như `news.json` (các mục Radar vẫn là
`active: false`); `tests/unit/news-feed-contract.test.ts` cố định điều này.

---

<a id="flag-radar_enabled-default-off"></a>

## Cờ: `RADAR_ENABLED` (màn hình được bật theo mặc định; đồng bộ hóa cần chọn tham gia)

Cờ tính năng `RADAR_ENABLED` hiển thị các màn hình Radar theo mặc định
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, danh mục `policies`,
`defaultValue: "true"`). Việc tải xuống nguồn cấp dữ liệu cần có sự đồng ý riêng.

**Khi cờ được tắt rõ ràng:**

- Các thao tác đọc và ghi API Radar trả về `404` trước bước xác thực, bao gồm
  các endpoint trạng thái mô hình cục bộ.
- Các trang danh mục Radar, combo, ưu đãi và Intel hiển thị `notFound()`.
  Thiết lập có hướng dẫn sẽ hiển thị thông báo cờ đã bị tắt khi cố tải một nhà cung cấp.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) trả về baseline chưa bị thay đổi —
  cùng số lượng mục, cùng các giá trị, mọi mục đều được gắn thẻ `origin: "baseline"` —
  và không bao giờ đọc bộ nhớ đệm nguồn cấp dữ liệu.
- Mỗi mô-đun đồng bộ hóa trả về `{ status: "disabled" }` trước khi liên hệ với dịch vụ nguồn cấp dữ liệu.

---

## Đồng bộ dữ liệu là tùy chọn riêng — cam kết về quyền riêng tư

Tùy chọn tham gia đồng bộ được lưu trong `radar_settings.opt_in` (`src/lib/db/radar.ts`,
bản di chuyển `136_radar_cache_settings.sql`). `syncRadar()` kiểm tra cờ và sự đồng thuận trước khi liên hệ với dịch vụ nguồn cấp dữ liệu:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Trước khi tham gia, bộ lập lịch vẫn ở trạng thái không hoạt động, danh mục cung cấp phiên bản cơ sở của bản phát hành, còn các trình đọc nguồn cấp dữ liệu không cung cấp dữ liệu và siêu dữ liệu đã lưu trong bộ nhớ đệm.

Khi cờ và tùy chọn tham gia đều được bật, quá trình đồng bộ phía máy chủ sẽ tải các nguồn cấp dữ liệu Radar đã xuất bản qua HTTPS. Yêu cầu danh mục sử dụng `x-omniroute-radar-schema: 2`. Các bên tự lưu trữ có thể xuất bản một hiện vật v1 được ký riêng cho các máy khách không cung cấp tiêu đề schema.

Dịch vụ nguồn cấp dữ liệu nhìn thấy địa chỉ IP nguồn. Nếu bạn cho phép [Mở khóa bằng sao](#star-unlock), OmniRoute chỉ gửi GitHub token đến Radar để xác minh lượt đánh dấu sao. Dịch vụ này gửi pass đã lưu, trong đó có GitHub user ID và login của bạn, cùng mỗi lần đồng bộ danh mục, chương trình khuyến mãi, ưu đãi hoặc Intel. Các yêu cầu health và referrals không kèm pass.

Radar sync không bao giờ gửi prompt, phản hồi, cuộc trò chuyện, thông tin xác thực của nhà cung cấp, lưu lượng mô hình, thời gian hoạt động, độ trễ hoặc cấu hình nhà cung cấp cục bộ. OmniRoute xác minh từng phản hồi nguồn cấp dữ liệu trước khi lưu payload của phản hồi vào bộ nhớ đệm. Xem [Mô hình bảo mật](#security-model).

Bộ lập lịch kiểm tra danh mục, ưu đãi cũ và Intel khoảng một lần mỗi ngày. Đối với các nguồn cấp dữ liệu này, một phiên bản khớp có thể gia hạn `fetchedAt` mà không thay thế payload đã lưu trong bộ nhớ đệm. Referrals và promotions có thời hạn mới là sáu giờ. Referrals cũng có thể được làm mới khi đọc. Việc tắt đồng bộ sẽ xóa các bộ nhớ đệm nguồn cấp dữ liệu đã ký, star pass và GitHub token. Các tùy chỉnh mô hình cục bộ được giữ nguyên.

---

## Quy tắc truy cập và an toàn được hiển thị trước khi bật tùy chọn

Bảng điều khiển không hoạt động hiển thị các quy tắc truy cập đồng bộ hóa và quyền riêng tư trước nút bật tùy chọn. Xem [Mở khóa bằng sao](#star-unlock) để biết các quy tắc truy cập của máy chủ nguồn cấp dữ liệu.  
Các chương trình khuyến mãi có ngày kết thúc sẽ hết hạn vào thời điểm được ghi trong nguồn cấp dữ liệu.

---

## Kích hoạt từ đầu đến cuối và thiết lập có hướng dẫn

1. Mở `/dashboard/radar` và chọn **Giữ cho danh mục luôn được cập nhật**, hoặc chấp nhận
   các bản cập nhật trực tiếp trên `/dashboard/free-tiers`. Cả hai thao tác đều lưu sự đồng ý bằng
   `POST /api/radar/settings` và `{ optIn: true }`.
2. Chờ trang đồng bộ danh mục hoặc chọn **Đồng bộ ngay**, sau đó xác nhận phiên bản và thời gian tìm nạp được hiển thị. Một
   `GET /api/radar/status` đã xác thực sẽ hiển thị trạng thái chọn tham gia
   và trạng thái bộ nhớ đệm cho từng nguồn cấp dữ liệu. `POST /api/radar/sync-all` có thể làm mới tất cả nguồn cấp dữ liệu.
3. Mở `/dashboard/radar/setup?provider=<provider>` và làm theo hướng dẫn thiết lập của nhà cung cấp. Lưu kết nối của bạn thông qua trang tổng quan Nhà cung cấp, quay lại Radar và chọn **Kiểm tra kết nối**.
4. Mở `/dashboard/radar/combos` sau khi các kết nối nhà cung cấp tương thích đã hoạt động.
   Xem xét nhóm được đề xuất và tạo một tổ hợp.
5. Tải lại Radar và trang thiết lập để xác nhận sự đồng ý, danh mục được lưu trong bộ nhớ đệm và kết nối nhà cung cấp vẫn được duy trì.

## Liên kết bảng quản trị riêng tư

`RADAR_ADMIN_URL` tùy chọn thêm **Quản trị Radar ↗** ngay sau mục Radar hướng đến người dùng
trong phần thanh bên Chi phí. Giá trị này cố ý không có mặc định: khi biến này chưa được thiết lập
hoặc không hợp lệ, thanh bên tĩnh, bảng lệnh và màn hình tùy chỉnh thanh bên sẽ không chứa mục
quản trị hay URL riêng tư.

Giá trị được phân giải ở phía máy chủ và chỉ được chuyển tiếp thông qua phản hồi
`GET /api/settings` được xác thực bằng quyền quản lý đến một phiên dashboard đã xác thực, hoặc đến
chủ sở hữu vòng lặp cục bộ đáng tin cậy trong quá trình khởi tạo cục bộ không cần đăng nhập. Xác thực
CLI, dịch vụ nội bộ và khóa API có phạm vi quản lý không nhận được giá trị này. Trình duyệt xác thực
lại phản hồi trước khi tạo liên kết bên ngoài, liên kết này được mở với `noopener noreferrer`.

Sử dụng URL tunnel/tailnet HTTPS không yêu cầu thông tin xác thực. HTTP thuần chỉ được chấp nhận cho
một chuyển tiếp SSH vòng lặp cục bộ như `http://127.0.0.1:9351`; các scheme khác, thông tin xác thực
được nhúng, URL không đúng định dạng và đích HTTP từ xa sẽ bị vô hiệu hóa an toàn, khiến thao tác
điều hướng không có hiệu lực.

---

## Mô hình bảo mật

### Chữ ký Ed25519 trên các byte chính xác

Payload của feed được ký bằng Ed25519. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) xác minh chữ ký trên **chính xác các byte của phản hồi**
nhận được qua mạng — payload không bao giờ được tuần tự hóa lại trước khi xác minh, vì vậy việc
mã hóa lại từng byte một không thể âm thầm làm mất hiệu lực hoặc vượt qua bước kiểm tra chữ ký.
Xác minh thất bại (`invalid_signature`) sẽ hủy quá trình đồng bộ trước khi payload được
phân tích cú pháp hoặc lưu vào bộ nhớ đệm.

### Khóa công khai được ghim + xoay vòng

Các khóa công khai dùng để xác minh được ghim trong `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). Khóa đang ký hiện nay được đặt ở đầu, và một khóa dự phòng
ngoại tuyến đã được ghim ngay sau đó, vì vậy việc xoay vòng không cần chờ bản phát hành
client. Feed được xác minh khi bất kỳ khóa nào đã ghim chấp nhận chữ ký của feed đó. Khi
xoay vòng, khóa ký mới được chuyển lên đầu và khóa cũ vẫn được giữ lại cho đến khi mọi feed
được lưu trong bộ nhớ đệm đã được ký lại. `RADAR_FEED_PUBKEY` thay thế toàn bộ mảng,
vì vậy một fork sẽ không kế thừa khóa dự phòng.

### Ghi đè env thân thiện với fork

Hai biến env cho phép các fork và bên tự lưu trữ trỏ client đến feed riêng của họ thay vì
dịch vụ OmniRoute mặc định — xem
[Cách tự lưu trữ feed](#how-to-self-host-a-feed) bên dưới:

| Biến                | Mục đích                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Ghi đè URL cơ sở của feed (mặc định là `https://radar.omniroute.online`).                                      |
| `RADAR_FEED_PUBKEY` | Ghi đè khóa công khai được ghim (base64-DER SPKI hoặc PEM), thay thế mảng tích hợp sẵn bằng một khóa duy nhất. |

### Ngưỡng phiên bản

`syncRadar()` từ chối feed đã tải xuống nếu `version` không mới hơn строго so với phiên bản
hiện đang được lưu trong bộ nhớ đệm (`compareVersions()`, phép so sánh dạng `YYYY.MM.DD.n`
phân tách bằng dấu chấm) — `{ status: "stale" }`. Điều này ngăn một endpoint feed bị xâm
phạm hoặc cấu hình sai đưa client quay lại payload cũ hơn với chữ ký khác.

### Hai ngày tháng và lý do giữ cả hai

Feed được lưu trong bộ nhớ đệm chứa hai ngày tháng riêng biệt, và việc nhầm lẫn chúng chính là
lý do cần giữ cả hai:

| Trường        | Lấy từ                      | Trả lời cho câu hỏi                                  |
| ------------- | --------------------------- | ---------------------------------------------------- |
| `generatedAt` | nội dung feed đã ký         | **dữ liệu** cũ đến mức nào                           |
| `fetchedAt`   | đồng hồ của bản cài đặt này | bản cài đặt này xác nhận bộ nhớ đệm lần cuối khi nào |

Một feed được tải xuống vài phút trước có thể chứa các số liệu đã cũ vài tuần, vì vậy chỉ
`fetchedAt` không thể cho người vận hành biết liệu lớp phủ có mới hơn baseline mà nó dựa
trên hay không. Cả hai đều được lưu trong `radar_feed_cache`, được trả về bởi
`getRadarCatalog().meta`, và được báo cáo riêng trong `GET /api/radar/status`. Một bản ghi
được lưu trong bộ nhớ đệm trước khi cột `generated_at` tồn tại (migration 163) sẽ được đọc
lại dưới dạng `null` — trạng thái không xác định vẫn là không xác định thay vì mượn thời
điểm tải xuống. `radar_referrals_cache` đã có `generated_at` riêng kể từ migration 142.

Ngưỡng phiên bản ở trên so sánh `version`, không phải ngày nào trong hai ngày này.

Bảng điều khiển hiển thị `Last fetched`. Bộ nhớ đệm offers và Intel chỉ lưu `fetchedAt`, vì
vậy các mục tương ứng trong `GET /api/radar/status` không có `generatedAt`.

### Xác thực schema

Các byte đã tải xuống được phân tích cú pháp và xác thực dựa trên
`RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, một schema Zod) **sau khi** xác minh
chữ ký. Schema không khớp sẽ trả về `{ status: "invalid_schema" }` và bộ nhớ đệm được
giữ nguyên. Payload đã lưu trong bộ nhớ đệm được xác thực lại một cách phòng vệ trong mỗi
lần đọc (`getRadarCatalog()`) — một hàng trong bộ nhớ đệm bị hỏng hoặc được chỉnh sửa
thủ công sẽ quay về baseline thay vì được cung cấp.

### Giới hạn kích thước phản hồi (10 MB)

`syncRadar()` áp dụng **giới hạn cứng 10 MB** cho phần thân phản hồi của feed — feed đã ký
là một tài liệu JSON có kích thước cỡ KB, vì vậy mọi nội dung vượt quá giới hạn này cho thấy
`RADAR_FEED_URL` bị cấu hình sai hoặc có chủ đích gây hại (hoặc upstream đang cung cấp dữ
liệu rác), chứ không phải một catalog hợp lệ. Việc thực thi giới hạn gồm hai lớp:

1. Kiểm tra trước `Content-Length` sẽ bỏ qua hoàn toàn việc đọc phần thân khi header đã khai báo
   giá trị vượt quá giới hạn.
2. Kiểm tra tổng đang chạy trong khi đọc phần thân thực thi giới hạn ngay cả khi
   `Content-Length` không tồn tại hoặc khai báo thấp hơn kích thước thực — không bao giờ tin
   cậy header đó một mình. Việc nối các chunk đã tích lũy sẽ bảo toàn chính xác các byte cần
   thiết cho bước kiểm tra chữ ký Ed25519 sau đó.

Vượt quá giới hạn sẽ trả về `{ status: "too_large" }` và giữ nguyên bộ nhớ đệm, tuân theo
cùng một mẫu không phá hủy như mọi lỗi đồng bộ khác
(`invalid_signature`, `invalid_schema`, `stale`).

---

## Các cấp: `community` và `live`

Lược đồ danh mục chấp nhận `community` và `live`. Các nguồn cấp dữ liệu cũ hơn vẫn có thể cung cấp một ảnh chụp `community`. Khi cơ chế thực thi star đang hoạt động, yêu cầu đến nguồn cấp dữ liệu live cần có pass hợp lệ. Nếu dịch vụ từ chối yêu cầu vì thiếu pass hợp lệ, quá trình đồng bộ có thể trả về `star_required` và giữ nguyên bộ nhớ đệm hiện tại.

### Cách OmniRoute đọc cấp được cung cấp

`syncRadar()` chấp nhận `community` hoặc `live` từ tiêu đề phản hồi `x-omniroute-feed-tier`. Nếu tiêu đề bị thiếu hoặc không hợp lệ, nó sử dụng trường `tier` trong phần nội dung đã ký. OmniRoute lưu giá trị đã xác định vào bộ nhớ đệm và hiển thị giá trị đó trên bảng điều khiển.

## Mở khóa bằng sao

Feed `GET /health` báo cáo `starGate` với `mode` (`off` hoặc `enforce`) và
`enforceAfter` (dấu thời gian hoặc `null`). Hiện tại, cổng đang ở trạng thái
`off`. Quyền truy cập chỉ thay đổi khi máy chủ feed đặt `mode` thành `enforce` và
đã đến dấu thời gian `enforceAfter`, nếu có. Khi `enforceAfter` được đặt thành
`null`, việc thực thi bắt đầu ngay lập tức.

Khi việc thực thi bắt đầu, các bản cập nhật catalog trực tiếp, chương trình
khuyến mãi, ưu đãi và Intel yêu cầu bạn đánh dấu sao cho [kho GitHub OmniRoute](https://github.com/cheaper-inference/OmniRoute).
Các trang công khai, tổng số catalog và phương pháp luận, lượt giới thiệu và tình
trạng feed vẫn có thể truy cập mà không cần đánh dấu sao. Catalog bản phát hành
cũng vẫn khả dụng. Định tuyến, `/v1/models` và `auto` sử dụng catalog bản phát hành.

### Ủy quyền và xác minh

1. Chọn **Unlock with GitHub** trên bảng điều khiển Radar hoặc Free Tiers khi
   thẻ mở khóa xuất hiện. Trong terminal, chạy `omniroute radar star`.
2. Nhập mã được hiển thị tại [github.com/login/device](https://github.com/login/device)
   và ủy quyền cho thiết bị. Quy trình thiết bị GitHub không yêu cầu phạm vi OAuth.
3. OmniRoute gửi token đến máy chủ feed của Radar. Radar kiểm tra việc bạn đã đánh
   dấu sao và trả về một pass đã ký. Bảng điều khiển sẽ thử đồng bộ lại khi kiểm
   tra thành công và tính năng đồng bộ được bật. Nếu Radar không tìm thấy lượt đánh
   dấu sao, hãy đánh dấu sao cho kho lưu trữ rồi chọn **Check again** hoặc sử dụng
   `--recheck` để dùng lại token đã lưu.

OmniRoute gọi `POST https://github.com/login/device/code` để yêu cầu mã và
`POST https://github.com/login/oauth/access_token` để thăm dò token. Radar xử lý
việc kiểm tra lượt đánh dấu sao cho kho lưu trữ trên máy chủ feed của mình. Trong
quá trình đồng bộ, OmniRoute cố gắng gia hạn pass khi pass sắp hết hạn hoặc sau
khi feed báo cáo pass đã hết hạn.

### Lưu trữ và xóa

OmniRoute lưu pass, token GitHub, thông tin đăng nhập và thời hạn của pass trong
bảng SQLite cục bộ `radar_settings`. Ứng dụng mã hóa pass và token khi lưu trữ
nếu `STORAGE_ENCRYPTION_KEY` được cấu hình. Nếu không có khóa đó, ứng dụng lưu
chúng dưới dạng văn bản thuần túy. Máy chủ feed không lưu trữ token hoặc pass.

Để xóa quyền ủy quyền, chạy `omniroute radar star --forget` hoặc gửi
`DELETE /api/radar/star` có xác thực đến bảng điều khiển. Cả hai cách đều xóa
pass và token đã lưu, cùng với thông tin đăng nhập và thời hạn của pass. Việc tắt
đồng bộ Radar cũng xóa chúng.

### Tùy chọn CLI

| Tùy chọn    | Hành vi                                                            |
| ----------- | ------------------------------------------------------------------ |
| `--status`  | Hiển thị trạng thái mở khóa hiện tại.                              |
| `--forget`  | Xóa quyền ủy quyền cục bộ.                                         |
| `--recheck` | Xác minh lại lượt đánh dấu sao bằng token đã lưu.                  |
| `--json`    | Ghi kết quả dưới dạng JSON. Gửi lời nhắc trên thiết bị đến stderr. |

Sử dụng một trong `--status`, `--forget` hoặc `--recheck` cho mỗi lần gọi.
`--json` có thể được kết hợp với bất kỳ tùy chọn nào trong số đó.

### Các route của bảng điều khiển cục bộ

Các route này yêu cầu xác thực và cờ `RADAR_ENABLED` được bật.

| Phương thức | Route                     | Hành vi                                                    |
| ----------- | ------------------------- | ---------------------------------------------------------- |
| `POST`      | `/api/radar/star/start`   | Bắt đầu ủy quyền thiết bị và trả về mã người dùng.         |
| `POST`      | `/api/radar/star/poll`    | Thăm dò trạng thái ủy quyền và xác minh lượt đánh dấu sao. |
| `POST`      | `/api/radar/star/recheck` | Xác minh lượt đánh dấu sao bằng token đã lưu.              |
| `DELETE`    | `/api/radar/star`         | Xóa quyền ủy quyền đã lưu.                                 |

---

## Quy tắc hợp nhất lớp phủ tại thời điểm đọc

`applyFeed()` (`src/lib/radar/applyFeed.ts`) hợp nhất feed đã lưu trong bộ nhớ đệm **lên trên**
baseline tĩnh **tại thời điểm đọc**, bên trong `getRadarCatalog()`. Mảng baseline
(`FREE_MODEL_BUDGETS`) không bao giờ bị thay đổi — một `MergedEntry[]` được tính mới trong mỗi lần gọi.

Bốn quy tắc, theo thứ tự ưu tiên:

1. **Feed không bao giờ ghi đè lên một override cục bộ.** Theo từng trường: nếu operator đã
   tùy chỉnh một trường trên một entry (`localOverrides` map, được lập khóa theo `provider:modelId`),
   giá trị feed cho trường cụ thể đó sẽ bị bỏ qua — giá trị của operator được ưu tiên.
2. **`enabled: false` vô hiệu hóa entry, kèm thông tin nguồn gốc.** Một entry trong feed tắt
   một entry sẽ đặt `enabled: false` và `disabledBy: "radar"` trên kết quả đã hợp nhất,
   để UI có thể giải thích _vì sao_ một entry chuyển từ khả dụng sang bị vô hiệu hóa.
3. **Một entry do người dùng thêm nhưng không có trong feed vẫn được giữ nguyên.** Các entry
   chỉ tồn tại trong baseline (hoặc được thêm cục bộ) và không có entry tương ứng trong feed
   sẽ được truyền qua mà không thay đổi.
4. **Một entry đã bị tombstone không bao giờ được khôi phục.** Nếu operator đã xóa rõ ràng
   một entry (tập `tombstones`), việc feed thêm lại `provider:modelId` đó trong một phiên bản
   sau sẽ không đưa entry trở lại.

Các trường có thể chỉnh sửa và tombstone được lưu trong
`radar_local_model_state` (migration `153_radar_local_model_state.sql`). Bộ điều hợp DB công khai
(`src/lib/db/radar.ts`) chuyển các hàng đó thành map `localOverrides` và tập `tombstones` được
`applyFeed()` sử dụng; `getRadarCatalog()` trong production tải trạng thái đó sau khi các bước
kiểm tra flag, bộ nhớ đệm và schema đã vượt qua. Chỉ `displayName` và `enabled` có thể được
operator chỉnh sửa. Danh tính provider/model, nguồn gốc feed, hạn mức, capabilities, ToS
và dữ liệu thiết lập không thể được ghi thông qua bề mặt này.

Dashboard cung cấp bốn hành động cục bộ:

- **Chỉnh sửa** thay đổi tên hiển thị cục bộ và trạng thái enabled.
- **Đặt lại các thay đổi cục bộ** xóa cả hai trường có thể chỉnh sửa mà không thay đổi tombstone.
- **Ẩn** tạo một tombstone, vì vậy các bản cập nhật feed sau đó không thể tạo lại hàng này.
- **Khôi phục** xóa tombstone; mọi override được lưu riêng vẫn tiếp tục có hiệu lực.

Feed có `enabled: false` vẫn là ngoại lệ an toàn: giá trị này được ưu tiên hơn
`enabled: true` cục bộ đã lỗi thời, giữ entry đã hợp nhất ở trạng thái bị vô hiệu hóa và
ghi lại `disabledBy: "radar"`.

Các bản công bố catalog sử dụng `schemaVersion: 2`. `contextWindow` và từng trường trong số
`tools`, `vision` và `thinking` độc lập có kiểu `number | null` / `boolean | null`: `null` có
nghĩa là chưa biết, còn `false` có nghĩa là một nguồn provider chính thức được D16 xác nhận
đã nêu rõ capability không tồn tại. Các flag registry/model-spec nội bộ của OmniRoute không bao
giờ được trực tiếp nâng thành dữ kiện của feed. Client vẫn chấp nhận snapshot v1; vì builder cũ
sử dụng `false` làm giá trị giữ chỗ cho trạng thái không có, `false` của v1 được chuẩn hóa thành
chưa biết, trong khi `true` của v1 vẫn là dữ kiện thực tế. Các phiên bản schema không xác định
sẽ fail closed và bộ nhớ đệm hợp lệ gần nhất vẫn khả dụng. Mọi model v2 có context/capability
khác null phải chứa `metadataEvidenceUrls[]` HTTPS không yêu cầu thông tin xác thực; nếu không,
việc xác thực schema sẽ thất bại và bộ nhớ đệm sẽ không được thay thế. Bảng catalog hiển thị cả
ba trạng thái lần lượt là `✓`, `✕` và `?`.

### Các combo có hướng dẫn và quyền truy cập MCP

Các giá trị `familyId` đã xác nhận được giữ nguyên qua lớp phủ tại thời điểm đọc và điều khiển
module thuần `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Một family chỉ
được đề xuất khi có ít nhất hai provider khác nhau đang có kết nối hoạt động và cung cấp đúng
model ID đã được tuyển chọn. Model bị vô hiệu hóa, provider không hoạt động, model ID bị thiếu,
family chỉ có một thành viên và các kết quả khớp alias/prefix không rõ ràng đều fail closed.
Các đề xuất sử dụng chiến lược `priority` hiện có, sắp xếp theo ngân sách hàng tháng định kỳ
lớn nhất trước; UI chỉ tạo chúng thông qua `POST /api/combos`.

UI có hướng dẫn nằm tại `/dashboard/radar/combos`. UI này chỉ đọc các endpoint cục bộ
`GET /api/radar/catalog` và `GET /api/combos/builder/options`. UI không bao giờ kích hoạt đồng
bộ Radar, đọc thông tin xác thực của provider hoặc ghi trực tiếp vào cơ sở dữ liệu combo.

Client MCP có thể đọc cùng projection cục bộ bằng `omniroute_radar_catalog` (`read:radar`). Các
bộ lọc tùy chọn `provider`, `familyId` và `enabledOnly` được đánh giá sau một lần đọc cục bộ
`GET /api/radar/catalog`. Kết quả đóng của nó bao gồm metadata catalog cùng provider/model,
tên hiển thị, `familyId`, hạn mức, capabilities, trạng thái enabled, origin và `disabledBy`;
URL thiết lập, các bước, kết nối, địa chỉ e-mail, key và dữ liệu giới thiệu không bao giờ được
trả về. Công cụ này chỉ đọc và không bao giờ gọi `/api/radar/sync`.
Khi feed được lưu trong bộ nhớ đệm cũ hơn catalog đã cài đặt, `meta.olderThanRelease` là `true`
và công cụ trả về các model từ catalog đã cài đặt với các override cục bộ và tombstone đã được
áp dụng.

### Dấu hiệu nguồn gốc

Mỗi entry đã hợp nhất đều có trường `origin` được UI hiển thị dưới dạng badge:

- `"baseline"` — không thay đổi so với catalog release tĩnh.
- `"radar"` — một hoặc nhiều trường đã được feed làm mới.
- `"local"` — operator có ít nhất một override cục bộ trên entry này (các override cục bộ luôn
  được ưu tiên hơn feed theo quy tắc 1, bất kể feed chỉ định gì).

## Các bề mặt cục bộ — không bao giờ là proxy nguồn cấp dữ liệu

Các nhóm route Radar cục bộ dưới đây hỗ trợ giao diện người dùng bên dưới `src/app/api/radar/`:

| Route                                 | Method | Purpose                                                                                                                                      |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Trả về danh mục đã hợp nhất (`getRadarCatalog()`) từ bộ nhớ đệm cục bộ.                                                                      |
| `/api/radar/sync`                     | POST   | Kích hoạt `syncRadar()` ở phía máy chủ; trả về trạng thái kết quả.                                                                           |
| `/api/radar/settings`                 | GET    | Trả về `{ optIn }`.                                                                                                                          |
| `/api/radar/settings`                 | POST   | Thiết lập trạng thái tham gia từ `{ optIn: boolean }`.                                                                                       |
| `/api/radar/referrals`                | GET    | Trả về `{ fixed, campaigns, tier }` từ bộ nhớ đệm cục bộ — xem [Liên kết giới thiệu](#referral-links-free-credits) bên dưới.                 |
| `/api/radar/promotions`               | GET    | Trả về `{ promotions, meta }` từ bộ nhớ đệm khuyến mãi cục bộ.                                                                               |
| `/api/radar/promotions/sync`          | POST   | Chạy `syncRadarPromotions()` ở phía máy chủ khi đã tham gia.                                                                                 |
| `/api/radar/promotions/{id}/feedback` | POST   | Gửi bình chọn ẩn danh `works` hoặc `ended` khi đã tham gia đồng bộ Radar.                                                                    |
| `/api/radar/offers`                   | GET    | Trả về các mục đang hoạt động từ bộ nhớ đệm ưu đãi cũ.                                                                                       |
| `/api/radar/offers/sync`              | POST   | Chạy `syncRadarOffers()` ở phía máy chủ khi đã tham gia.                                                                                     |
| `/api/radar/intel`                    | GET    | Trả về Intel cục bộ đã được xác minh và siêu dữ liệu bộ nhớ đệm của nó.                                                                      |
| `/api/radar/intel/sync`               | POST   | Kích hoạt `syncRadarIntel()` ở phía máy chủ khi đã tham gia.                                                                                 |
| `/api/radar/status`                   | GET    | Trả về trạng thái chỉ đọc của cài đặt/bộ nhớ đệm cục bộ cho danh mục, liên kết giới thiệu, ưu đãi và Intel, không kèm thông tin bí mật.      |
| `/api/radar/sync-all`                 | POST   | Chạy đồng bộ ở phía máy chủ cho danh mục, liên kết giới thiệu, ưu đãi cũ, khuyến mãi và Intel. Trả về trạng thái cho từng nguồn cấp dữ liệu. |
| `/api/radar/local-model-state`        | GET    | Liệt kê các giá trị ghi đè và tombstone đã lưu để dùng cho các điều khiển chỉnh sửa/khôi phục.                                               |
| `/api/radar/local-model-state`        | PATCH  | Thiết lập hoặc xóa các trường ghi đè `displayName`/`enabled` đã được xác thực.                                                               |
| `/api/radar/local-model-state`        | PUT    | Tạo hoặc xóa tombstone với `{ provider, modelId, tombstoned }`.                                                                              |
| `/api/radar/local-model-state`        | DELETE | Xóa các trường ghi đè có thể chỉnh sửa trong khi vẫn giữ lại mọi tombstone.                                                                  |

Trình duyệt giao tiếp với máy chủ OmniRoute cục bộ. Việc tải các nguồn cấp dữ liệu diễn ra ở phía máy chủ trong
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` và
`intelSync.ts`.

Tất cả endpoint Radar trả về `404` khi `RADAR_ENABLED` bị tắt (xem
[Flag](#flag-radar_enabled-default-off) ở trên), đồng thời định tuyến các phản hồi lỗi qua
`buildErrorBody()`/`sanitizeErrorMessage()` theo quy tắc làm sạch lỗi trên toàn repo
(`docs/security/ERROR_SANITIZATION.md`).

### Xác thực

Tất cả endpoint Radar yêu cầu xác thực thông qua `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — cookie phiên dashboard hoặc khóa API có phạm vi quản lý, cùng một cổng bảo vệ phần còn lại của `/api/settings/*`. Kiểm tra cờ tắt
`404` luôn chạy **trước** kiểm tra xác thực, vì vậy một cài đặt có `RADAR_ENABLED`
tắt vẫn hoàn toàn giống về byte (không hiện lời nhắc xác thực chỉ để biết bề mặt này không tồn tại);
khi cờ được bật, một yêu cầu chưa xác thực sẽ nhận `401` trước khi có bất kỳ thao tác đọc hoặc ghi DB nào.

`GET /api/free-tier/summary` cung cấp danh mục free-tier được dashboard sử dụng.
Lớp phủ Radar hiện tại có sẵn cho mọi caller. Danh mục bản phát hành đóng vai trò dự phòng
khi không có lớp phủ hiện tại.
Các tổng số hiện có và `perModel` tuân theo `?excludeTosAvoid=1`. Mức sử dụng
của instance và số token còn lại chỉ khả dụng khi đã xác thực.

- `source` cung cấp `kind` của catalog (`release` hoặc `radar`), `version`,
  `generatedAt` và `servedAt` theo UTC. Đối với bản phát hành, `version` là `null` và
  `generatedAt` là ngày biên tập catalog bản phát hành.
- `realTokens` đếm các token định kỳ đủ điều kiện, trong đó mỗi hạn ngạch dùng chung chỉ được tính một lần,
  không bao gồm các mục ToS-`avoid`. `socialGatedTokens` báo cáo tổng riêng các token
  nằm sau cổng mạng xã hội. Cả hai đều sử dụng catalog được cung cấp và áp dụng các
  quy tắc tiêu đề công khai bất kể bộ lọc truy vấn.
- `rowSum` chứa phương thức `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` và `retiredShare`. Phương thức này cộng các hạn ngạch định kỳ theo từng dòng,
  bao gồm cả các ưu đãi đã kết thúc nhưng vẫn đủ điều kiện. `rowSumSource` xác định nguồn cấp dữ liệu hoặc phép tính
  bản phát hành. Nguồn cấp dữ liệu thiếu hoặc sử dụng phương thức không được hỗ trợ sẽ dùng phép tính bản phát hành.
  Client chỉ nên hiển thị tổng theo dòng cùng với `realTokens` khi `rowSumSource`
  khớp với `source.kind`.
- `priceReference` là `{ yearlyUsd, lifetimeUsd, checkedAt }` khi nguồn cấp dữ liệu Radar được cung cấp
  có chứa thông tin tham chiếu hợp lệ. Nếu không, giá trị là `null`. `checkedAt` sử dụng
  `YYYY-MM-DD`.
- Mỗi dòng `perModel` bao gồm `inRelease` để cho biết model có thuộc catalog model miễn phí
  được phát hành hay không, và `routable` để cho biết provider có thuộc registry cục bộ hay không.
- `activePromotions` báo cáo `{ tokens, count, nextExpiry, asOf }` từ bộ nhớ đệm khuyến mãi cục bộ. Giá trị này là `null` khi Radar bị tắt hoặc bộ nhớ đệm không khả dụng.
  Các quy tắc đủ điều kiện được liệt kê trong [Khuyến mãi](#promotions).

### Cách gửi thông tin về khuyến mãi

Sử dụng [biểu mẫu gửi thông tin khuyến mãi Radar trên GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
để cho chúng tôi biết về ưu đãi của provider. Nhập tên provider, liên kết đến ưu đãi trên trang web riêng của provider và
nội dung của ưu đãi. Nếu provider không có trang ưu đãi, hãy liên kết đến trang chủ của họ và giải thích
nơi bạn nhìn thấy ưu đãi trong phần chi tiết.

Thêm ngày kết thúc nếu bạn biết, nơi bạn nhìn thấy ưu đãi và một liên kết nguồn riêng nếu bạn
có. Hoàn tất cả hai xác nhận. Ô chọn phần thưởng là tùy chọn.
Các trường liên kết giới thiệu và điều khoản chương trình giới thiệu đều là tùy chọn và công khai.

Một người sẽ kiểm tra từng thông tin gửi đến trước khi bất kỳ ưu đãi nào được công bố.

### Chính sách câu lạc bộ ưu đãi

1. Một bài đăng là thông tin gửi đến, không phải bằng chứng. Chúng tôi kiểm tra mọi ưu đãi trước khi đưa lên danh sách. Nếu tìm thấy ưu đãi trên chính trang web của provider, ưu đãi sẽ nhận huy hiệu "Đã xác minh" cùng ngày chúng tôi kiểm tra. Nếu không tìm thấy trên đó, ưu đãi vẫn có thể được đưa vào danh sách nhưng sẽ được đánh dấu là chưa xác minh.
2. Những gì được chấp nhận: credit đăng ký, credit định kỳ, khuyến mãi có thời hạn, model miễn phí trong một khoảng thời gian giới hạn, phần thưởng từ chương trình giới thiệu chính thức của provider và các thỏa thuận do chúng tôi tự đàm phán.
3. Những gì không bao giờ được chấp nhận: mã của bên thứ ba, khóa dùng chung, liên kết rút gọn, liên kết nằm ngoài miền của provider, thủ thuật dùng nhiều tài khoản, kẽ hở thanh toán, các ưu đãi "kết nối ví của bạn" và bất kỳ thứ gì cần phần mềm của bên thứ ba. Chỉ ưu đãi thực. Không thủ thuật.
4. Một số liên kết là liên kết giới thiệu. Phần lớn là liên kết của chúng tôi. Nếu bạn đề xuất một ưu đãi được chúng tôi chấp thuận và gửi kèm liên kết giới thiệu của riêng bạn, chúng tôi sẽ hiển thị liên kết của bạn trên ưu đãi đó trong 7 ngày, miễn là điều khoản của chương trình cho phép đăng công khai. Sau đó, ưu đãi sẽ trở lại liên kết của chúng tôi hoặc trang chính thức. Mọi liên kết giới thiệu đều ghi "Liên kết giới thiệu" bên cạnh nút, với liên kết chính thức ở ngay bên cạnh. Chúng tôi chỉ liệt kê các chương trình giới thiệu có điều khoản cho phép đăng công khai.
5. Khuyến mãi không làm thay đổi số token miễn phí của chúng tôi. Khi một khuyến mãi đang hoạt động, khuyến mãi đó sẽ hiển thị như một phần bổ sung có nhãn bên trên số liệu chính thức và biến mất khi khuyến mãi kết thúc. Chỉ các khuyến mãi được provider nêu dưới dạng token mới được tính vào phần bổ sung đó. Credit bằng đô la vẫn được giữ dưới dạng đô la.
6. Bot chỉ tìm các ưu đãi. Một người phê duyệt từng ưu đãi, lần lượt từng ưu đãi một. Bot chỉ gỡ một ưu đãi khi ưu đãi đó hết hạn hoặc khi trang chúng tôi đã kiểm tra không hoạt động hai lần liên tiếp.
7. Theo mặc định, chúng tôi không lưu tên, tên tài khoản hoặc nội dung của người gửi thông tin. Muốn nhận phần thưởng? Hãy chọn ô trong biểu mẫu gửi thông tin, thêm liên kết giới thiệu của bạn hoặc thực hiện cả hai. Người đầu tiên gửi một ưu đãi được xác nhận là hợp lệ sẽ nhận phần thưởng khi ưu đãi được đăng. Liên kết giới thiệu bạn gửi sẽ được giữ trên ưu đãi trong 7 ngày (xem mục 4), và mọi khoản chương trình trả cho lượt đăng ký thông qua liên kết đó sẽ thuộc về bạn. Cả hai trường liên quan đến giới thiệu đều công khai, giống như phần còn lại của issue.
8. Bất kỳ ai cũng có thể đánh dấu một ưu đãi là "Hoạt động" hoặc "Đã kết thúc". Số lượt đánh dấu sẽ xuất hiện trên thẻ và được đặt lại mỗi lần chúng tôi kiểm tra lại ưu đãi. Ba lượt bình chọn "Đã kết thúc" trở lên, nhiều hơn số lượt "Hoạt động", sẽ đưa ưu đãi lên đầu danh sách kiểm tra và thêm ghi chú "Chúng tôi đang kiểm tra". Lượt bình chọn không bao giờ tự gỡ một ưu đãi. Chúng tôi không lưu thông tin người bình chọn. Mỗi lượt bình chọn chỉ lưu một ID đã xáo trộn, và giới hạn chống lạm dụng giữ một dạng đã xáo trộn của địa chỉ IP của bạn trong 10 phút.

## Khuyến mãi

Mở **Khuyến mãi** trong Radar để xem các ưu đãi từ nguồn cấp dữ liệu đã ký `GET /v1/promotions/latest`.
Trang bảng điều khiển là `/dashboard/radar/offers`. Trang này ẩn các mục khi chúng đến
thời điểm kết thúc và hiển thị ngày bắt đầu và ngày kết thúc khi nguồn cấp dữ liệu cung cấp.

Mỗi thẻ liệt kê các điều kiện, bao gồm cả những ràng buộc như yêu cầu thẻ hoặc số điện thoại.
Các ưu đãi chỉ có thể sử dụng bên trong công cụ của nhà cung cấp sẽ có huy hiệu **Chỉ sử dụng bên trong công cụ**.
Các thẻ hiển thị **Đã xác minh trên trang của nhà cung cấp** hoặc **Chưa xác minh** dựa trên `verified`.
Ngày kiểm tra xuất hiện riêng sau **Đã kiểm tra trên trang của nhà cung cấp vào** hoặc
**Đã kiểm tra thủ công vào**, tùy thuộc vào phương thức kiểm tra.
Các khoản tín dụng được nêu bằng đô la sẽ được hiển thị bằng đô la.
Khi một thẻ có liên kết giới thiệu, **Liên kết giới thiệu** sẽ xuất hiện bên cạnh **Đăng ký**.
Liên kết **Trang chính thức (không giới thiệu)** nằm ngay bên cạnh đó.

Trình duyệt đọc `GET /api/radar/promotions` để tải bộ nhớ đệm cục bộ. Trình duyệt có thể yêu cầu
làm mới thông qua `POST /api/radar/promotions/sync`. `syncRadarPromotions()` tải nguồn cấp dữ liệu
sau khi người dùng đồng ý và xác minh chữ ký trước khi phân tích cú pháp rồi lưu vào bộ nhớ đệm.
Bộ lập lịch theo giờ làm mới bộ nhớ đệm khuyến mãi khi bộ nhớ đệm đã cũ ít nhất sáu giờ.
Phiên bản nguồn cấp dữ liệu giống nhau sẽ cập nhật thời gian tìm nạp. Việc làm mới thất bại vẫn giữ bộ nhớ đệm khả dụng.

`GET /api/free-tier/summary` đếm riêng các khuyến mãi đang hoạt động trong `activePromotions`.
Một ưu đãi đủ điều kiện nếu đã bắt đầu, có ngày kết thúc trong tương lai, cung cấp token API và không có
ràng buộc. Tổng số chấp nhận lượng token theo ngày, theo tháng và một lần. Lượng theo ngày sử dụng
30 ngày. Với mỗi nhà cung cấp, tổng số lấy giá trị lớn nhất đủ điều kiện. Cả hai trạng thái xác minh đều có thể đủ điều kiện. Giá trị định kỳ,
`rowSum` và `socialGatedTokens` được tính từ danh mục gói miễn phí.

## Intel Radar, huy hiệu người ủng hộ và CLI

Intel là một artifact được ký tại `GET /v1/intel/latest`. `RadarIntelFeedSchema` đóng chỉ chấp nhận
các thứ hạng ELO do Radar sở hữu, được giám tuyển riêng tư từ những so sánh đã xác nhận, cùng các
chênh lệch về tuổi/số lượng danh mục mang tính thực tế được suy ra từ các snapshot danh mục đã ký.
Phương pháp được cố định với mức xếp hạng ban đầu là 1000 và K=32. Một bảng xếp hạng trống là hợp lệ
khi chưa có so sánh nào được xác nhận; client không bao giờ tự tạo bảng xếp hạng.

`syncRadarIntel()` tải feed công khai sau khi người dùng đồng ý tham gia và xác minh chính xác các byte
phản hồi bằng Ed25519 trước khi xác thực theo schema. Phiên bản mới hơn sẽ thay thế snapshot cục bộ,
còn phiên bản bằng nhau chỉ cập nhật thời điểm tìm nạp. Upstream `404` trả về `{ status: "unpublished" }`
và xóa bộ nhớ đệm Intel. Các lỗi HTTP khác giữ nguyên bộ nhớ đệm. Trang Radar chính hiển thị liên kết
Intel khi trạng thái cục bộ báo có bộ nhớ đệm khả dụng. Khi mở trực tiếp `/dashboard/radar/intel`, trang
sẽ hiển thị trạng thái trống nếu không có snapshot khả dụng.

Huy hiệu `radar-supporter` ghi nhận những người ủng hộ Radar từ sớm. Các phần thưởng hiện có vẫn được
ghi lại. Radar sync không còn cấp huy hiệu này.

CLI cung cấp `omniroute radar status` và `omniroute radar sync`. Cả hai đều giao tiếp với API OmniRoute
cục bộ. `status` đọc `GET /api/radar/status`. `sync` gửi một `POST /api/radar/sync-all` và in kết quả
cho từng feed.

---

## Liên kết giới thiệu (tín dụng miễn phí)

Radar đồng bộ các liên kết giới thiệu từ feed độc lập `GET /v1/referrals/latest` theo
lịch riêng. Feed này có thể truy cập mà không cần GitHub star.

```ts
// Phần thân phản hồi GET /v1/referrals/latest (được ký Ed25519, dùng cùng khóa
// được ghim như feed catalog):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — mang tính xác định: max(updatedAt) trên các liên kết
                                  // giới thiệu, vì vậy hai yêu cầu giống hệt nhau tạo ra đúng
                                  // các byte/chữ ký đã ký giống nhau
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure mở rộng RadarReferral với các trường công khai tùy chọn.
```

Phần thân không có trường `tier`. Header phản hồi `x-omniroute-feed-tier` là
nguồn xác định tier được cung cấp
(`referralsSync.ts::syncRadarReferrals`); nếu header bị thiếu/không được nhận diện thì
hạ cấp xuống `"community"`, giả định có ít đặc quyền nhất. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) xác thực toàn bộ phần thân. Cả hai danh sách đều sử dụng
`RadarReferralWithDisclosureSchema`, mở rộng `RadarReferralSchema` với các trường
`officialUrl`, `userBenefit`, `projectBenefit` và `termsUrl` tùy chọn. Bộ phân tích bỏ qua
trường tùy chọn bị sai định dạng và giữ lại phần còn lại của mục. Mỗi URL giới thiệu phải sử dụng HTTPS.

Trường `referrals` OLD được nhúng trong catalog trên `RadarFeedSchema` (`feedSchema.ts`)
được giữ lại để tương thích ngược với các feed catalog đã được lưu trong bộ nhớ đệm,
nhưng `getRadarReferrals()` không còn đọc trường này — xem [Bộ truy cập](#accessor)
bên dưới.

### Đồng bộ

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) là module DUY NHẤT
truy cập mạng để xử lý các liên kết giới thiệu, phản chiếu chính xác hợp đồng của
`syncRadar()`: cờ tắt → `disabled`; opt-in là false → `opt_out`; tải
`${RADAR_FEED_URL}/v1/referrals/latest`
(cùng các override fork `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` như catalog), xác minh
chữ ký Ed25519 trên đúng các byte phản hồi (`verifyFeedBytes`), xác thực theo
`RadarReferralsFeedSchema`, và lưu vào bảng `radar_referrals_cache`
(migration `142_radar_referrals_cache.sql`) — một bảng hoàn toàn tách biệt với
`radar_feed_cache` của catalog. Giới hạn phản hồi 10 MB và mốc `generatedAt` sẽ
từ chối feed đến có tuổi cũ hơn feed đã lưu trong bộ nhớ đệm, nhằm ngăn việc phát lại
một artifact đã ký cũ hơn. Timestamp bằng nhau vẫn được chấp nhận: máy chủ cố ý cung cấp
các biến thể giới thiệu community và live cùng một `generatedAt` mang tính xác định,
vì vậy payload đã ký và tier được cung cấp có thể thay đổi mà không cần thay đổi tập hợp
liên kết bên dưới. Không bao giờ ném lỗi — luôn trả về một đối tượng trạng thái; lỗi không
bao giờ chứa stack trace trong `reason`.

Hai trigger giữ cho bộ nhớ đệm liên kết giới thiệu luôn được làm mới, cả hai đều độc lập
với chu kỳ 24 giờ của catalog:

- **Đồng bộ khi đọc** — sau khi opt-in, `GET /api/radar/referrals` gọi `syncRadarReferrals()`
  trực tiếp khi bộ nhớ đệm bị thiếu hoặc đã cũ ít nhất `REFERRALS_STALE_MS` (6 giờ,
  `shouldSyncReferralsOnRead()`), trước khi cung cấp phản hồi. Đây là cơ chế giúp các
  liên kết cố định luôn "current" ngay khi tải dashboard tiếp theo, mà không phải chờ
  bất kỳ bộ hẹn giờ nền nào.
- **Đồng bộ phụ từ bộ lập lịch** — `radarSchedulerTick()` (`scheduler.ts`) độc lập
  đánh giá độ cũ của các liên kết giới thiệu trong cùng tick hàng giờ được dùng cho
  catalog, gọi `syncRadarReferrals()` khi đến hạn. Việc này chạy bất kể catalog có
  đến hạn trong tick đó hay không, và không bao giờ ảnh hưởng đến cấu trúc của
  `RadarTickResult` (chỉ là side effect best-effort, được nuốt khi có lỗi).

### Bộ truy cập

`src/lib/radar/index.ts` xuất hai bộ truy cập chỉ đọc. Chúng trả về kết quả rỗng
khi cờ bị tắt, quá trình đồng bộ không có sự đồng ý, hoặc bộ nhớ đệm bị thiếu hay
không hợp lệ.

- `getRadarReferrals()` đọc các liên kết cố định và campaign từ `radar_referrals_cache`
  và xác thực chúng bằng `RadarReferralsFeedSchema`. `filterLiveCampaigns()` giữ lại
  các campaign không có ngày kết thúc và những campaign có `validUntil` trong tương lai.
  Một campaign sẽ bị loại khỏi phản hồi đúng vào thời điểm kết thúc.
- `getDefaultReferralFor(provider)` → liên kết giới thiệu `fixed` có `isDefault: true`
  dành cho provider đó, hoặc `null`. Chỉ xem xét `fixed` — campaign không bao giờ được
  dùng làm liên kết "mặc định" của provider.

Quy tắc thực tế về việc "liên kết giới thiệu nào là mặc định cho một provider" nằm
trong `findDefaultReferral()` (`src/lib/radar/referrals.ts`), một hàm thuần nhỏ
**không import DB** — an toàn khi import vào một component `"use client"`.
`getRadarReferrals`/`getDefaultReferralFor` (trong `index.ts`) kéo theo
`@/lib/db/radar` và vì vậy vẫn chỉ dành cho phía máy chủ; dashboard providers import
trực tiếp `referrals.ts` thay vì `index.ts` (xem bên dưới) để tránh đóng gói
`better-sqlite3` vào trình duyệt.

### `GET /api/radar/referrals`

Tuân theo chính xác cùng thứ tự kiểm tra điều kiện như mọi route Radar khác:
`RADAR_ENABLED` tắt → `404` (được kiểm tra trước, giữ nguyên byte giống hệt);
chưa xác thực → `401`; nếu không thì kích hoạt đồng bộ khi đọc (xem bên trên) khi
dữ liệu cũ, sau đó trả về `200` với `{ fixed, campaigns, tier }` — `tier` lấy trực tiếp
từ dòng bộ nhớ đệm (có thể vừa được làm mới) và chỉ mang tính thông tin. Không bao giờ
proxy trực tiếp feed server — mã nguồn riêng của route không chứa lệnh gọi `fetch(`;
mạng chỉ được truy cập bên trong `syncRadarReferrals()`, theo cùng nguyên tắc
chỉ sử dụng bộ nhớ đệm cục bộ như `/api/radar/catalog`.

### Giao diện dashboard — tab "Tín dụng miễn phí" trên `/dashboard/radar`

Tái sử dụng trang Radar hiện có (`src/app/(dashboard)/dashboard/radar/page.tsx`) làm
tab thứ hai thay vì một route mới — giảm phạm vi routing/i18n cho một tính năng vốn là
biến thể của dữ liệu mà trang đã tải. Sau khi opt-in, thanh tab cung cấp
**Catalog** (bảng hiện có) và **Tín dụng miễn phí**:

- Các thẻ có `requiredAction` bắt đầu bằng `Referral link · Prefer no referral?` hiển thị
  **Liên kết giới thiệu** bên cạnh **Đăng ký**, cùng với **Trang chính thức (không giới thiệu)**.
  Liên kết chính thức là thao tác chính khi `userBenefit` không tồn tại hoặc là `null`. Điều khoản
  chương trình có liên kết riêng nếu có.
- Các thẻ có hành động bắt đầu bằng `No referral ·` chỉ hiển thị liên kết chính thức. Các thẻ
  cũ hiển thị hướng dẫn hiện có và liên kết **Nhận credit**.
- Các chiến dịch hiển thị ngày kết thúc nếu có. Liên kết mở trong tab mới với `noopener noreferrer`.

### Tiêu đề nhà cung cấp

Tên nhà cung cấp liên kết đến trang web chính thức. Khi có liên kết giới thiệu,
`ReferralDisclosure` hiển thị **Liên kết giới thiệu** bên cạnh **Đăng ký**. Trang chính thức
là thao tác chính. Điều khoản chương trình có liên kết riêng nếu có.

`ProviderDetailPageClient` đọc danh sách cố định từ `GET /api/radar/referrals`.
Một mục Radar cung cấp các liên kết trong tiêu đề khi `kind` là `fixo`, `isDefault` là `true`,
`referralDisclosureOf(requiredAction)` trả về `"referral"` và `officialUrl` có giá trị.
URL chính thức và liên kết giới thiệu của mục này được ưu tiên hơn các liên kết trong danh mục.

Nếu không có mục Radar nào đáp ứng điều kiện, `resolveProviderHeaderLinks()` sử dụng
`website` trong danh mục và `referral` tùy chọn. Trường hợp này bao phủ Radar bị vô hiệu hóa,
đồng bộ hóa không có sự đồng ý, bộ nhớ đệm trống và nhà cung cấp không có liên kết giới thiệu mặc định.
Các liên kết nhà tài trợ cũ sử dụng URL trong danh mục.

`ProviderSchema` xác thực trường `referral` tùy chọn trên các hằng số nhà cung cấp:

- `url` là URL giới thiệu HTTPS.
- `userBenefitKey` là khóa trong thông báo giao diện tiếng Anh hoặc `null`.
- `termsUrl` là URL HTTPS bắt buộc cho điều khoản chương trình.

## Cách tự lưu trữ một feed

Một fork hoặc bên tự lưu trữ muốn toàn quyền kiểm soát danh mục có thể chạy dịch vụ
feed riêng mà không cần chạm vào mã client:

1. Cung cấp endpoint `GET /v1/catalog/latest` trả về phần thân JSON đáp ứng
   `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) — cấp cao nhất gồm `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` và `totals`. Tuân thủ `x-omniroute-radar-schema: 2`; máy chủ tương thích
   chuyển tiếp nên mặc định các request không có nó về một artifact v1 được ký riêng.
2. Ký chính xác các byte phản hồi bằng một cặp khóa Ed25519 và trả về chữ ký
   được mã hóa base64 trong header phản hồi `x-omniroute-feed-signature`.
3. Đặt `RADAR_FEED_URL` thành base URL mới và `RADAR_FEED_PUBKEY` thành khóa công khai
   tương ứng (base64-DER SPKI hoặc PEM) — xem
   [tài liệu tham chiếu biến môi trường](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Khi các màn hình Radar đã được bật, đăng ký tham gia qua
   `POST /api/radar/settings` (`{ optIn: true }`).

Không cần thay đổi mã nào khác — `verifyFeedBytes()` tự động nhận cấu hình ghi đè
(`getFeedPublicKeys()` trong `src/lib/radar/pinnedKeys.ts`), đồng thời việc so sánh
phiên bản, xác thực schema và các quy tắc hợp nhất được áp dụng giống hệt cho feed
tự lưu trữ.

Các liên kết giới thiệu (xem [Liên kết giới thiệu (tín dụng miễn phí)](#referral-links-free-credits)
ở trên) là một artifact riêng, tùy chọn: một fork chỉ cung cấp `/v1/catalog/latest`
vẫn hoạt động đầy đủ — `syncRadarReferrals()` chuyển sang `{ status: "error" }` khi nhận
`404` từ `/v1/referrals/latest` và bộ nhớ đệm đơn giản là vẫn trống, vì vậy
`GET /api/radar/referrals` tiếp tục trả về `{ fixed: [], campaigns: [], tier: null }`
thay vì làm hỏng phần còn lại của trang. Để cung cấp thêm các liên kết giới thiệu, hãy
cung cấp `GET /v1/referrals/latest` đáp ứng `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) và ký bằng cùng một cặp khóa Ed25519 như
catalog feed.

Các chương trình khuyến mãi sử dụng artifact tùy chọn `GET /v1/promotions/latest`. Cung cấp
cấu trúc được `parseRadarPromotionsFeed()` trong `src/lib/radar/promotionsSchema.ts`
chấp nhận. Đặt header phản hồi `x-omniroute-feed-tier` thành `live` và ký chính xác các
byte bằng cùng một khóa.

Intel cũng là tùy chọn theo cách tương tự. Bên tự lưu trữ có thể cung cấp
`GET /v1/intel/latest` bằng `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`)
và ký chính xác các byte bằng khóa Ed25519 dùng chung. Phản hồi `404` từ endpoint này
sẽ xóa bộ nhớ đệm Intel cục bộ.

---

## Tài liệu liên quan

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — mẫu
  phản hồi lỗi mà các route `/api/radar/*` tuân theo.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — tài liệu tham chiếu `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.
