# Account-Ban / Banned-Keyword Detection (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute quét các phản hồi lỗi ngược dòng để tìm các tín hiệu cho biết nhà cung cấp** tài khoản đã chết vĩnh viễn** (bị treo/hủy kích hoạt/bị cấm ToS) và khi khớp, sẽ chuyển kết nối đó thành một** trạng thái `banned` đầu cuối** vì vậy nó không còn được chọn cho các yêu cầu. Đây là những gì** Cài đặt → Khả năng phục hồi → Từ khóa bị cấm** cấu hình thẻ cài đặt ("Từ khóa bổ sung kích hoạt phát hiện lệnh cấm tài khoản vĩnh viễn. Từ khóa tích hợp luôn được áp dụng.").

Trang này ghi lại danh sách tích hợp, quy trình phát hiện, phạm vi của nó, cách thêm từ khóa tùy chỉnh một cách an toàn và cách khôi phục kết nối bị gắn cờ. Bản thân trạng thái đầu cuối là một phần của mô hình khả năng phục hồi — xem [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Trạng thái đầu cuối").

**Nguồn của sự thật:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), cộng với `open-sse/services/errorClassifier.ts` cho lớp xác minh không đầu cuối (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) và cho nhánh 403 sử dụng nó.

## Từ khóa tích hợp

7 chuỗi con này luôn được áp dụng (không phân biệt chữ hoa chữ thường), bất kể danh sách tùy chỉnh nào:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Danh sách này phát triển khi các nhà cung cấp thay đổi cách diễn đạt lệnh cấm của họ. Bản sao có thẩm quyền là `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; coi khối ở trên như một ảnh chụp nhanh.

### Không phải là lệnh cấm: lời nhắc xác minh có thể thực hiện được bởi nhà điều hành

`verify your account to continue`** đã từng là** trong danh sách trên. Đây không phải là tín hiệu cấm và hiện tồn tại trong `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, được phân loại là `PROJECT_ROUTE_ERROR` có thể phục hồi thay vì chấm dứt kết nối.

Google Cloud Code / Antigravity trả lại dưới dạng `403 VALIDATION_REQUIRED`. Đó là** tạm thời và kích hoạt trên các tài khoản lành mạnh, đủ hạn ngạch** — được đo trong quá trình triển khai trực tiếp (25/09/2026, `proxy_logs`): một kết nối Antigravity trả về 33 trong số 403 này trong vòng 10 phút và giữ nguyên `active`, trong khi một kết nối anh chị em nắm giữ 100% hạn ngạch trên tất cả 17 cửa sổ đã bị cấm vĩnh viễn bởi một** đơn** một. Sự khác biệt duy nhất là nỗ lực nào đã được thực hiện.

Sự khác biệt quan trọng vì kết quả khớp cuối cùng là `permanent: true` (thời gian hồi chiêu 1 năm, không bao giờ tự động phục hồi), trong khi người vận hành xóa lời nhắc xác minh trong trình duyệt. Việc giữ cụm từ trong danh sách cấm cũng khiến nhánh mã đám mây 403 có thể phục hồi trong `classifyProviderError` không thể truy cập được đối với từ ngữ này, vì `accountDeactivated` được đánh giá — đầu tiên nên việc khôi phục tuyến đường dự án được thêm cho Hỗ trợ mã Gemini trong [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) và [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) không bao giờ có thể chạy.

Ba liền kề,** chia** bảng tín hiệu _not_ là một phần của việc phát hiện từ khóa bị cấm:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota đã cạn kiệt (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → thiết bị đầu cuối `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** không có thiết bị đầu cuối** ; việc làm mới mã thông báo có thể phục hồi.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** không có thiết bị đầu cuối** ; nhà điều hành phải xác minh lại tài khoản ngược dòng. Sống ở `open-sse/services/errorClassifier.ts` (hai người còn lại sống ở `accountFallback.ts`). Xem phần trên.

Lưu ý: các cụm từ thoáng qua phổ biến như**`rate limit`** / `429` được xử lý theo đường dẫn giới hạn tốc độ/thời gian hồi chiêu kết nối và được** không** tín hiệu cấm

## Luồng phát hiện

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Trận đấu là một** chuỗi con không phân biệt chữ hoa chữ thường** tìm kiếm trên phản hồi** thân hình** (`isAccountDeactivated`, `accountFallback.ts`).
- MỘT** tích hợp sẵn** từ khóa chỉ được tính theo lời nói của chính nhà cung cấp. Trang HTML đến từ proxy hoặc CDN trước nhà cung cấp nên đây không phải là phán quyết. Một từ khóa mà lỗi chỉ lặp lại giữa các dấu ngoặc kép (`Unknown value: '...'`) cũng không phải là một từ khóa.** Phong tục** từ khóa không có ngoại lệ.
- Thiết bị đầu cuối `banned` vĩnh viễn kích hoạt trên phần thân tín hiệu bị cấm ở bất kỳ trạng thái HTTP** ngoại trừ 408, 429 và 5xx** (trạng thái nhất thời chỉ trích dẫn một cụm từ cấm không phải là lệnh cấm), qua `markAccountUnavailable` → `checkFallbackError`. Càng hẹp**`deactivated`** nhãn được viết bởi đường dẫn `chatCore.ts` nội tuyến trên**HTTP 401 / 403** (được phân loại qua `classifyProviderError` → `ACCOUNT_DEACTIVATED`) khi kết nối không có khóa API dự phòng và cài đặt ở trên sẽ tắt kết nối. Khi cài đặt bị tắt hoặc nằm ngoài phạm vi của nó, đường dẫn đó ghi `banned` và để nguyên `isActive`. Lưu ý đường dẫn `markAccountUnavailable()` ghi trạng thái đầu cuối _other_ —**`expired`** — cho cùng một tín hiệu `ACCOUNT_DEACTIVATED` (thông qua `resolveTerminalConnectionStatus`), do đó, cùng một lệnh cấm có thể xuất hiện dưới dạng `deactivated` hoặc `expired` tùy thuộc vào đường dẫn nào xử lý phản hồi. (Nhận xét mã cũ hơn cho biết "khi nội dung 401 chứa các chuỗi này" — thể hiện rõ hành vi hiện tại.)
- Kết nối `banned` bị loại khỏi lựa chọn ở mọi nơi trạng thái thiết bị đầu cuối được lọc (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Phạm vi — mà nhà cung cấp được quét

**Tất cả các nhà cung cấp.** Quá trình kiểm tra diễn ra trong quy trình xử lý lỗi chung mà mọi yêu cầu ngược dòng không thành công đều chảy qua —.** không** có cổng vào máy cạp OAuth/subscription. Trạng thái đầu cuối kết quả là mỗi** sự liên quan** , không phải theo nhà cung cấp.

Điều đó nói lên rằng, _strings_ tích hợp hướng tới các nhà cung cấp subscription/OAuth có rủi ro bị cấm thực sự (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Nhà cung cấp khóa API sẽ chỉ ngắt trình phát hiện nếu phần thân lỗi của nó thực sự chứa một trong các chuỗi con.

`autoDisableBannedScope` (`all` | `subscription`, `all` mặc định ) kiểm soát liệu một trận đấu có lật `isActive=false` hay không. `subscription` có nghĩa là chỗ ngồi kiểu đăng nhập (đăng ký trả phí và tài khoản miễn phí, bao gồm cả phiên cookie web). Nó vẫn ghi lại `testStatus=banned` cho các khóa API trả trước nhưng để chúng trong nhóm định tuyến. Thiết kế bền vững là tùy chọn ghi đè cho mỗi nhà cung cấp và mỗi tài khoản; enum toàn cầu là lần cắt đầu tiên.

Khi `autoDisableBannedAccounts` tắt (mặc định) hoặc nằm ngoài phạm vi, tài khoản bị từ chối sẽ giữ `isActive=true`. Nó vẫn không nhận được lưu lượng truy cập nào, vì chỉ riêng trạng thái `banned` đã loại trừ nó khỏi lựa chọn và kiểm tra tình trạng chứng chỉ định kỳ sẽ bỏ qua nó: kiểm tra chứng chỉ vượt qua không chứng minh được rằng thượng nguồn đã dỡ bỏ việc từ chối. Các công việc nền tự gọi ngược dòng (đồng bộ hóa mô hình, kiểm tra tình trạng mô hình, ping và đánh thức hạn ngạch, đặt lại tín dụng, đăng ký hàng ngày) cũng bỏ qua tài khoản `banned`. Việc làm mới mã thông báo, kiểm tra kết nối không thành công hoặc thời gian hồi chiêu mới không thay thế trạng thái `banned` của tài khoản vẫn còn.

## Từ khóa bị cấm tùy chỉnh

Thêm hoặc xóa từ khóa trong** Cài đặt → Khả năng phục hồi → Từ khóa bị cấm** (vẫn tồn tại dưới dạng cài đặt `customBannedSignals` chung thông qua `PATCH /api/settings`). Họ là** thêm vào** danh sách tích hợp — không bao giờ thay thế — và tải lại nóng khi lưu (và khi khởi động) thông qua `setCustomBannedSignals()`. Mỗi từ khóa được giới hạn ở 200 ký tự; không có giới hạn độ dài mảng.

**⚠ Rủi ro dương tính giả — chọn cụm từ cụ thể.** Phát hiện là kết quả khớp chuỗi con thô trên toàn bộ nội dung phản hồi và kết quả khớp là** Vĩnh viễn** (Thời gian hồi chiêu 1 năm, phục hồi thủ công). Một từ khóa rộng có thể cấm một kết nối hoàn toàn lành mạnh:

- **Xấu:** `quota`, `limit`, `error`, `denied` — xuất hiện ở nhiều lỗi nhất thời.
- **Tốt:** các câu cấm hoàn toàn, ví dụ `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Thích cụm từ dài nhất rõ ràng mà nhà cung cấp trả lại khi có lệnh cấm thực sự. Khi nghi ngờ, trước tiên hãy xem `lastError` của kết nối, sau đó thêm từ ngữ chính xác.

## Khôi phục kết nối được gắn cờ

Trạng thái `banned` / `deactivated` của thiết bị đầu cuối** không bao giờ tự động phục hồi** (chúng bị loại khỏi dấu tích phục hồi chủ động — chỉ có thời gian hồi chiêu `unavailable` tự phục hồi). Một nhà điều hành phải xóa chúng một cách rõ ràng:

1. **Kiểm tra lại kết nối** — bảng điều khiển** Bài kiểm tra** hành động (`POST /api/providers/{id}/test`); thăm dò thành công sẽ đặt lại `testStatus` thành `active` và xóa các trường lỗi.
2. **Xác thực lại/chỉnh sửa thông tin xác thực** — dành cho nhà cung cấp OAuth, đăng nhập lại; đối với nhà cung cấp khóa API, hãy lưu khóa mới. Các tuyến đường create/import của nhà cung cấp được đặt `isActive = true`. Chỉ làm mới mã thông báo không xóa được tài khoản còn sót lại.
3. **Kích hoạt lại kết nối** — nếu tự động tắt bộ `isActive = false` (phạm vi `all` hoặc `subscription` cho kết nối OAuth/cookie/session ), hãy bật lại sau khi sửa tài khoản. Nếu tài khoản vẫn được bật, hãy tắt và bật lại. Dù bằng cách nào, bài kiểm tra chứng chỉ định kỳ tiếp theo có thể xóa trạng thái, ngoại trừ trên các tài khoản Mã hóa Kimi, những tài khoản bị từ chối không xóa được bài kiểm tra kết nối.

Không có nút "xóa cờ cấm" riêng biệt. — recovery được kiểm tra lại, xác thực lại hoặc kích hoạt lại, khớp với quy tắc trạng thái đầu cuối chung trong [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Cách ly lần thăm dò (kiểm tra tất cả mô hình)

Một **lỗi có nguồn gốc từ lần thăm dò** (các lượt điều phối kiểm tra tất cả mô
hình / kiểm tra tình trạng được thực thi bên trong `runAsProbe`) không bao giờ
loại kết nối khỏi nhóm (#9817): lỗi được **ghi lại để có thể theo dõi**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`) nhưng bỏ qua
**mọi** thay đổi định tuyến — thời gian chờ, trạng thái kết thúc (`banned` /
`deactivated` / `credits_exhausted`), khóa theo mô hình, bộ ngắt mạch của nhà
cung cấp, bộ nhớ đệm hạn ngạch 5 phút, làm mới token OAuth và tự động vô hiệu hóa.
Chỉ lỗi trên đường dẫn yêu cầu thực mới gây vô hiệu hóa. Lỗi đã ghi chính là yếu
tố giúp tài khoản bị gắn cờ hiển thị trên bảng điều khiển trong khi tài khoản đó
vẫn tiếp tục phục vụ lưu lượng.

Điểm quyết định duy nhất là `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), được **mọi** vị trí có khả năng thay đổi
trạng thái định tuyến do lỗi có nguồn gốc từ lần thăm dò tham chiếu:

- `markAccountUnavailable` (`auth.ts`) — chỉ ghi lại (`lastError` là văn bản thô,
  `lastErrorType`, `errorCode`, `lastErrorAt`; chủ ý **không** có
  `backoffLevel`, vì trường này sẽ kích hoạt cơ chế tự suy giảm tại thời điểm lựa
  chọn và xóa bản ghi)
- `maybeAutoDisableBannedAccount` — không tự động vô hiệu hóa
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (chỉ ghi lại,
  không đặt trạng thái kết thúc `credits_exhausted`), GEO_BLOCKED (không loại trừ
  trong 24 giờ), MODEL_NOT_FOUND (không gọi `lockModel`), cơ chế chuyển đổi dự
  phòng bằng cách xoay vòng tài khoản khi codex gặp lỗi 429 (không gọi
  `markCodexScopeRateLimited`, không lưu `rate_limited_until`, không xóa quan hệ
  liên kết phiên), `persistCodexQuotaState` (không ghi trạng thái hạn ngạch,
  không vô hiệu hóa bộ nhớ đệm), `recordKeyHealthStatus` (không tác động đến bộ
  xoay vòng tình trạng khóa)
- Làm mới OAuth — cả quá trình làm mới chủ động trong lớp cơ sở của trình thực thi
  (`base.ts` `execute()`, không tiêu thụ lượt xoay vòng refresh-token) lẫn đường
  dẫn phản ứng với lỗi 401/403 trong `chatCore` (không vô hiệu hóa với trạng thái
  `expired`)
- `chat.ts` — bộ ngắt mạch của nhà cung cấp và bộ nhớ đệm hạn ngạch 5 phút
  (`markAccountExhaustedFrom429`) không bao giờ bị suy giảm

Lỗi đã ghi chính là yếu tố giúp tài khoản bị gắn cờ hiển thị trên bảng điều khiển
trong khi tài khoản đó vẫn tiếp tục phục vụ lưu lượng. Lưu ý: bản ghi thăm dò lưu
văn bản lỗi **thô** (không cắt), khác với thao tác cắt ngắn `slice(0,100)` trên
đường dẫn thực.

Người vận hành sử dụng tính năng kiểm tra tất cả như một công cụ bảo trì có thể
khôi phục hành vi trước đây (lần thăm dò được tính là một lượt tạo thực) bằng một
trong hai cách:

- cài đặt `probeCanDisable` (`POST /api/settings` với
  `{"probeCanDisable": true}`, hoặc chỉnh sửa trực tiếp cơ sở dữ liệu `key_value`), hoặc
- cờ tính năng **`PROBE_CAN_DISABLE=true`** (ghi đè qua biến môi trường hoặc cơ sở
  dữ liệu; được ưu tiên hơn cài đặt).

Cơ chế an toàn: nếu quá trình tra cứu cờ hoặc cài đặt phát sinh lỗi, chế độ cách
ly vẫn BẬT.

## Tệp nguồn

| Vấn đề                             | Tệp                                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Bảng tín hiệu + đối sánh           | `open-sse/services/accountFallback.ts`                                                                        |
| Kết thúc / lưu trạng thái          | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Phạm vi tự động vô hiệu hóa        | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Phân loại nội tuyến                | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Loại trừ khôi phục trạng thái cuối | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Tải từ khóa tùy chỉnh khi chạy     | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Giao diện cài đặt                  | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
