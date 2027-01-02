# Resilience Guide (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute có ba cơ chế phục hồi riêng biệt nhưng có liên quan với nhau. Mỗi cái có phạm vi và mục đích khác nhau. Giữ chúng riêng biệt khi gỡ lỗi hành vi định tuyến.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Nguồn: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Ưu tiên Env-vs-dashboard cho các chuyển đổi khả năng phục hồi.** Các nút chuyển đổi khả năng phục hồi chọn tham gia được chọn từ môi trường — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — chỉ cung cấp _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Một boolean vẫn tồn tại trong `resilienceSettings` (Bảng điều khiển →** Cài đặt khả năng phục hồi →** / `PATCH /api/resilience`, được lưu trữ trong `key_value`) thắng giá trị env: chuẩn hóa (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) giữ boolean được lưu trữ bất cứ khi nào nó tồn tại. Việc đặt một var env như vậy thành `true` khi triển khai trong đó bảng thông tin đã lưu `false` do đó không có gì thay đổi — lật nút chuyển đổi trong** Cài đặt → Khả năng phục hồi** (hoặc xóa trường được lưu trữ).

## 1. Bộ ngắt mạch của nhà cung cấp

**phạm vi:** toàn bộ nhà cung cấp (ví dụ: `glm`, `openai`, `anthropic`).

**Mục đích:** ngừng gửi lưu lượng truy cập đến nhà cung cấp liên tục bị lỗi ở cấp độ upstream/service.

**Thực hiện:**

- Lớp cốt lõi: `src/shared/utils/circuitBreaker.ts`
- Đấu dây: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Trạng thái API: `GET /api/monitoring/health`
- Đặt lại API: `POST /api/resilience/reset`
- Trình bao bọc: `open-sse/services/accountFallback.ts`
- bảng DB : `domain_circuit_breakers`

**Kỳ:**

- `CLOSED` — cho phép lưu lượng truy cập bình thường
- Lưu lượng truy cập `DEGRADED` — vẫn được cho phép, nhưng lỗi của nhà cung cấp nâng cao đang được theo dõi; trở về `CLOSED` khi đủ thành công, trong kiểm tra kết nối hợp lệ hoặc sau lần giữ `OPEN` lâu nhất cho loại lỗi cuối cùng (giá trị `cooldownByKind` của nó, nếu không thì `resetTimeout`, × `maxBackoffMultiplier`, ít nhất một lần hồi chiêu) mà không có lỗi mới
- nhà cung cấp `OPEN` — tạm thời bị chặn; định tuyến kết hợp bỏ qua nó
- `HALF_OPEN` — đã hết thời gian chờ thiết lập lại; cho phép yêu cầu thăm dò

**Các giá trị mặc định có thể định cấu hình (`open-sse/config/constants.ts`, được hiển thị trong Bảng điều khiển → Cài đặt → Khả năng phục hồi):**

| Lớp học  | Bị xuống cấp ở | Mở cửa lúc      | Đặt lại thời gian chờ |
| -------- | -------------- | --------------- | --------------------- |
| OAuth    | 5 lần thất bại | 8 lần thất bại  | thập niên 60          |
| Khóa API | 7 lần thất bại | 12 lần thất bại | 30 tuổi               |

`degradationThreshold` kiểm soát khi nhà cung cấp nhập `DEGRADED`; `failureThreshold` kiểm soát thời điểm nó mở và bị bỏ qua. `PROVIDER_PROFILES.local` (2 lỗi/15 giây) được xác định trong `open-sse/config/constants.ts` nhưng** chưa có dây** : `getProviderCategory()` chỉ trả về `oauth` hoặc `apikey`, vì vậy các nhà cung cấp địa phương sử dụng cấu hình khóa OAuth hoặc API.

**Mã chuyến đi:** chỉ các trạng thái cấp nhà cung cấp `[408, 500, 502, 503, 504]`. Thực hiện NOT trip đối với các lỗi cấp tài khoản (hầu hết 401/403/429 — thuộc về thời gian hồi chiêu hoặc khóa).

**Phục hồi lười biếng:** khi `OPEN` hết hạn, `getStatus()`, `canExecute()`, `getRetryAfterMs()` làm mới trạng thái thành `HALF_OPEN`. Các lần đọc tương tự (và lần thất bại tiếp theo) sẽ phân hủy `DEGRADED` cũ trở lại `CLOSED`. Không cần hẹn giờ nền.

---

### Chọn tham gia Thời gian hồi chiêu của nhà cung cấp toàn cầu (cổng cửa sổ)

Thứ tư,** chọn tham gia** lớp (`PROVIDER_COOLDOWN_ENABLED`, mặc định** tắt** ) lưu giữ bộ nhớ yêu cầu chéo của các nhà cung cấp không thành công trong `open-sse/services/providerCooldownTracker.ts`, được tư vấn bằng độ phân giải mục tiêu kết hợp để các yêu cầu kết hợp liên tiếp dừng việc gửi lại nhà cung cấp vừa thất bại. Các mục cấp nhà cung cấp tôn trọng cổng cửa sổ `PROVIDER_PROFILES` :

| Hồ sơ    | chuyến đi sau (`providerFailureThreshold`) | bên trong (`providerFailureWindowMs`) | nguội đi cho (`providerCooldownMs`) |
| -------- | -----------------------------------------: | ------------------------------------: | ----------------------------------: |
| OAuth    |                                       `10` |                               `15min` |                              `5min` |
| phím API |                                       `15` |                               `30min` |                             `10min` |

Dưới ngưỡng mà nhà cung cấp** không** được coi là làm mát; một thành công sẽ xóa cửa sổ. Thay vào đó, các mục cấp độ kết nối (`provider:connectionId`) giữ lại mức dự phòng `minRetryCooldownMs → maxRetryCooldownMs` theo cấp số nhân. Ghi đè: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Bảo vệ hồi quy: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Thời gian hồi kết nối

**Phạm vi:** nhà cung cấp duy nhất connection/account/key.

**Mục đích:** bỏ qua một khóa không hợp lệ trong khi các kết nối khác của cùng một nhà cung cấp vẫn tiếp tục phục vụ.

**Thực hiện:**

- Đánh dấu không có sẵn: `src/sse/services/auth.ts::markAccountUnavailable()`
- Lựa chọn: `getProviderCredentials*` trong cùng một tệp
- Thời gian hồi chiêu: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Cài đặt: `src/lib/resilience/settings.ts`

**Các trường trên mỗi kết nối:**

- dấu thời gian `rateLimitedUntil` — cho đến khi hết thời gian hồi chiêu
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- bộ đếm lùi số mũ `backoffLevel` —

**Thời gian hồi chiêu mặc định:**

- cơ sở OAuth : 5s
- Cơ sở khóa API: 3 giây
- Khóa API 429: ưu tiên văn bản đặt lại `Retry-After` /reset headers/parseable ngược dòng
- Rút lui: `baseCooldownMs * 2 ** failureIndex`

**Độ trễ thử lại của mỗi nhà cung cấp.** Trang chi tiết nhà cung cấp có** Trì hoãn thử lại** chọn (Tự động, 15 giây đến 1 giờ). Nó lưu `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, đến `PATCH /api/resilience`). Khi lỗi giới hạn tốc độ không có gợi ý thử lại ngược dòng, giá trị đó sẽ thay thế thời gian chờ theo tỷ lệ cho nhà cung cấp và đặt lại `backoffLevel` về 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Mức độ ưu tiên cho lỗi có giới hạn tốc độ, cao nhất trước tiên: gợi ý thử lại ngược dòng, sau đó là `providerSpecificData.rotationOverrides.rateLimitResetSeconds` trên mỗi kết nối, sau đó là độ trễ thử lại của mỗi nhà cung cấp, sau đó là env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, sau đó là thời gian chờ theo tỷ lệ. Tự động xóa trường. Nó chỉ ảnh hưởng đến lý do giới hạn tỷ lệ, không bao giờ ảnh hưởng đến trạng thái cuối.

**Trần `Retry-After` nội bộ cho mỗi nhà cung cấp.** Một `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` tùy chọn (số nguyên, 1–2592000, `PATCH /api/resilience`, trống theo mặc định) giới hạn một thời gian chờ nội bộ NEW xuất phát từ tiêu đề `Retry-After` ngược dòng: thời gian hồi chiêu connection/model trong `checkFallbackError()`, thời gian chờ nội bộ được đọc bởi các đường dẫn lỗi phát trực tuyến và không phát trực tuyến (`internalRetryAfterMs`), tạm dừng tình trạng khóa và thời gian hồi chiêu xoay Codex. Nó phân giải thành cấu hình hiệu quả dưới dạng `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Quy tắc:

- Chỉ các thời gian chờ được tạo sau khi lưu cài đặt mới bị giới hạn; thời gian hồi chiêu đã được lưu trữ sẽ hết hạn vào thời điểm ban đầu.
- Với mức trần được đặt, `Retry-After` được đọc một cách nghiêm ngặt: toàn bộ giây dương hoặc ngày HTTP trong tương lai. `60junk`, `-1`, `0`, `1.5` và ngày hết hạn sẽ bị loại bỏ và `X-RateLimit-Reset` hợp lệ khi đó vẫn áp dụng với thời lượng ban đầu (nó không bao giờ bị giới hạn).
- Thời gian hồi chiêu của quy tắc rõ ràng, đường dẫn hạn ngạch hàng ngày (TPD), hàng tuần và phiên, gợi ý nội dung/`RetryInfo` và việc trình bày lại cổng tổng hợp giữ đúng thời hạn của riêng chúng.
- `Retry-After` được gửi lại cho khách hàng không bị giới hạn bởi cài đặt này, có hoặc không có giá trị, trong các lỗi phát trực tuyến và không phát trực tuyến: nó vẫn giữ nguyên như đã gửi ngược dòng, chỉ tuân theo `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Một nhà cung cấp không có giá trị sẽ giữ chính xác hành vi trước đó. Không có cờ tính năng.

**Bảo vệ đàn chống sấm sét:** ngăn chặn các thất bại đồng thời do thời gian hồi chiêu kéo dài quá mức hoặc `backoffLevel` tăng gấp đôi.

**429 giới hạn đồng thời không leo lên thang lùi.** `429` có nội dung báo cáo giới hạn đồng thời ("quá nhiều yêu cầu đồng thời", "giới hạn đồng thời", "giới hạn yêu cầu song song", GLM `并发数过高`) có nghĩa là tài khoản vẫn khỏe nhưng bận. `checkFallbackError()` trả về lý do `concurrency_limited`: chuyển sang kết nối tiếp theo ngay bây giờ, làm mát kết nối này cho `CONCURRENCY_LIMIT_COOLDOWN_MS` (1 giây) cố định hoặc gợi ý thử lại ngược dòng, giữ `backoffLevel` không thay đổi và đặt `skipProviderBreaker`. Cơ quan hạn ngạch rõ ràng vẫn thắng, do đó cơ quan phù hợp với mẫu hạn ngạch vẫn là phán quyết về hạn ngạch. Phát hiện: `looksLikeConcurrencyLimit()` trong `src/shared/utils/classify429.ts`; phán quyết: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` của bộ ngắt) không thay đổi và vẫn đọc `rate_limit` cho các phần thân này.

**Nội dung phát trực tuyến không làm mát tài khoản.** Khi cơ quan giám sát gian hàng nội dung (`open-sse/utils/streamHandler.ts`) từ bỏ một luồng không gửi đầu ra mô hình kịp thời, `markAccountUnavailable()` ghi lại lỗi trên kết nối nhưng không đặt thời gian hồi chiêu: gian hàng thuộc về yêu cầu đó, thường là một lượt lý luận dài chưa có đầu ra. Người vận hành có thể chọn tham gia lại bằng `resilienceSettings.streamStallCooldown.enabled` ( `false` mặc định).

**Tín hiệu độ trễ chọn tham gia để chọn tài khoản `p2c`.** Mỗi lần thử được gửi đi sẽ ghi lại thời gian đến byte đầu tiên và kết quả trên mỗi kết nối (và trên mỗi mô hình + kết nối) trong một cửa sổ cuộn trong bộ nhớ: 20 mẫu cuối cùng trong vòng 15 phút (`open-sse/services/connectionLatencyTracker.ts`, được ghi từ `safeLogEvents()` trong `src/sse/handlers/chatHelpers.ts`). Khi `resilienceSettings.p2cLatency.weight` ở trên `0` (phạm vi 0-20, `0` = mặc định tắt), `compareP2CConnections()` trong `src/sse/services/auth.ts` sẽ cộng tổng điểm `weight` cho mỗi ứng cử viên của cặp. Một nửa trong số đó đến từ độ trễ so với ứng cử viên nhanh hơn (chậm gấp đôi chiếm toàn bộ một nửa) và một nửa đến từ tỷ lệ lỗi cuộn. Thuật ngữ này chỉ áp dụng khi cả hai ứng viên có ít nhất 3 mẫu, do đó, các tài khoản mới không bị phạt và mức trần của nó vẫn nằm dưới mức phạt bị chặn và hết hạn ngạch. Quy tắc đó có nghĩa là tài khoản chậm sẽ tiếp tục giành chiến thắng trước tài khoản chưa bao giờ được thử, vì vậy tài khoản chưa được thử sẽ không bao giờ nhận được mẫu đầu tiên. `p2cLatency.oneSidedFloorMs` (phạm vi 0-600000, `0` = mặc định tắt) chọn tham gia so sánh một chiều: khi chỉ một ứng viên có 3 mẫu, sẽ bị phạt độ trễ nếu TTFB trung bình của nó cao hơn sàn, được đo so với sàn (gấp đôi sàn chiếm toàn bộ một nửa), cộng với một nửa tỷ lệ lỗi. Ứng viên chưa được xét xử không bao giờ bị phạt. Nó không bổ sung mạch điện riêng: các tài khoản bị lỗi vẫn được xử lý bởi các lớp thời gian hồi chiêu, khóa và ngắt. Đặt nó bằng `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` hoặc `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` để thêm sàn một mặt.

**Khung lý luận khởi động lại ngân sách dành cho nội dung.** Một mô hình lý luận có thể suy nghĩ trong vài phút trước mã thông báo hiển thị đầu tiên của nó: Claude truyền phát các khung `thinking_delta` có văn bản suy nghĩ có thể trống và Responses API truyền phát hết mục lý luận này đến mục lý luận khác. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) nhận ra các khung này và cơ quan giám sát khởi động lại ngân sách của mình trên mỗi khung thay vì hủy lượt. Chúng vẫn không phải là đầu ra của mô hình, do đó, một lượt chỉ kết thúc bằng lý luận vẫn được báo cáo là trống và một lượt dừng lý luận và chỉ gửi nhịp tim vẫn khiến cơ quan giám sát vấp ngã.

Các khung `reasoningContentEvent` nhị phân của Kiro có chữ ký không trống duy trì hoạt động suy luận này thông qua bộ thực thi dưới dạng một `reasoning_content` delta trống. Chữ ký không được chuyển tiếp. Siêu dữ liệu, khung không đầy đủ và chữ ký trống không khởi động lại ngân sách nội dung; thời gian chờ của luồng hoạt động độc lập và việc hủy ứng dụng khách vẫn được áp dụng (`open-sse/executors/kiro/reasoning.ts`).

**Trạng thái đầu cuối (thời gian hồi chiêu NOT ):**

- `banned` — được đặt bằng cách phát hiện từ khóa / tài khoản bị cấm (xem [BAN_DETECTION](../security/BAN_DETECTION.md) ). Từ chối theo yêu cầu ngược dòng (`request_rejected`, ví dụ Anthropic OAuth 403 "Yêu cầu không được phép") không bao giờ đặt nó: chúng được tính cho mỗi kết nối và mô hình và đưa mô hình đó ra khỏi vòng quay với thời gian hồi chiêu ngày càng tăng giới hạn ở `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 giờ) hoặc làm mát kết nối khi không biết mô hình — `open-sse/services/requestRejectedStreak.ts`
- `expired` (chuyển sang thiết bị đầu cuối sau khi thử lại giới hạn — `EXPIRED_RETRY_MAX = 3` với — lùi theo cấp số nhân để các lỗi OAuth nhất thời có thể tự phục hồi trước khi tài khoản bị vô hiệu hóa vĩnh viễn)
- `credits_exhausted`

Những điều này vẫn tồn tại cho đến khi thông tin xác thực thay đổi hoặc nhà điều hành đặt lại chúng. Không ghi đè trạng thái đầu cuối bằng trạng thái hồi chiêu tạm thời.

**Phục hồi lười biếng:** khi `rateLimitedUntil` đã qua, kết nối sẽ đủ điều kiện trở lại. Khi sử dụng thành công, `clearAccountError()` sẽ xóa tất cả các trường lỗi.

### Chọn không tham gia làm mát mỗi kết nối (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` giữ cho kết nối có thể định tuyến được qua mọi lỗi tạm thời. Lỗi vẫn được ghi lại (`lastError`, `errorCode`), nhưng:

- làm mát liên tục không bao giờ tồn tại: `buildMergedConnectionUpdate()` trong `src/lib/db/providers.ts` giảm `rateLimitedUntil` tương lai, `testStatus` nhất thời (`unavailable` / `rate_limited`) và `backoffLevel` thông qua `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), bất kỳ người viết nào tạo ra chúng; `setConnectionRateLimitUntil()` là không hoạt động;
- bật cờ sẽ xóa những gì đã tồn tại và `clearCoolingForOptedOutConnections()` sẽ quét các hàng như vậy khi khởi động;
- khóa mô hình (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), thời gian hồi chiêu Codex con (codex/spark), bộ ngắt mạch trong phạm vi kết nối, trình theo dõi thời gian hồi chiêu kết hợp trên mỗi kết nối, khối semaphore tài khoản và quá trình tạm dừng ngược dòng của trình quản lý giới hạn tốc độ đều đọc `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, bộ đệm 2 giây).

Các trạng thái đầu cuối (`banned`, `expired`, `credits_exhausted`, `deactivated`) vẫn ngắt kết nối và Claude "chặn mức sử dụng bổ sung" bảo vệ chi tiêu (`lastErrorSource: "extra_usage"`), đây là chính sách của nhà điều hành thay vì làm mát. Các cơ chế dành cho toàn nhà cung cấp (ngắt mạch của nhà cung cấp, thời gian hồi chiêu của nhà cung cấp) không bị ảnh hưởng.

### tường sử dụng Claude OAuth : đặt lại giới hạn phiên + làn đường có mức độ ưu tiên thấp hơn

**Phạm vi:** một kết nối đăng ký Claude (OAuth). Cả hai tính năng đều** chọn tham gia cho mỗi kết nối** (Chỉnh sửa kết nối → Claude phần → `lowPriorityMode` / `autoLimitReset` trong `providerSpecificData`, cả hai mặc định tắt) và phản chiếu các lệnh `/low-priority` và `/limit-reset` của Claude Code(hợp đồng dây được lấy từ Claude Code 2.1.263).

**Thực hiện:**

- Phân loại phản hồi + của máy trạng thái: `open-sse/services/claudeLowPriority.ts`
- Đặt lại ứng dụng khách status/claim : `open-sse/services/claudeLimitReset.ts`
- Móc thực thi (thử lại tiêu đề + cùng một tài khoản): `open-sse/executors/base.ts::execute()`
- Kiên trì chọn tham gia: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Cò súng:** tường sử dụng 5 giờ — a `429` có tiêu đề mang `anthropic-ratelimit-unified-status: rejected` và khi tài khoản đủ điều kiện, `anthropic-ratelimit-unified-slow-offer: treatment`. Không có gì được gửi trước bức tường đầu tiên 429; một vụ nổ 429 không có tiêu đề thống nhất sẽ đi theo con đường hồi chiêu thông thường.

**Làn đường có mức độ ưu tiên thấp hơn** (`lowPriorityMode`):

- Trên bức tường 429, người thực thi chấp nhận lời đề nghị và ngay lập tức thử lại** như nhau** tài khoản với `anthropic-usage-limit: slow`; làn đường vẫn hoạt động cho đến khi `anthropic-ratelimit-unified-reset` được thông báo (+ 60s ân sủng) và mọi yêu cầu trong cửa sổ đó đều mang tiêu đề. 429 bị chặn không bao giờ đạt tới `handleChatCore`, vì vậy kết nối là** không** đưa vào thời gian hồi chiêu và không bị xoay đi.
- `anthropic-ratelimit-unified-slow-status` ở các phản hồi sau: `active` / `not_needed` giữ làn đường; `slot_busy` (429) hoặc `529` đợi `anthropic-ratelimit-unified-slow-retry-after` của máy chủ (20 giây mặc định, kẹp 5–600 giây, ± 30% jitter) và thử lại, giới hạn bởi `anthropic-ratelimit-unified-slow-max-wait` (mặc định 20 phút, kẹp 1 phút–6 giờ) — qua khi làn đường kết thúc và thời gian chờ 10 phút sẽ chặn việc chấp nhận lại. Thời gian chờ cũng bị giới hạn bởi khoảng thời gian còn lại của thời gian chờ bắt đầu ngược dòng của yêu cầu (`resolveFetchStartTimeout`, 10 phút theo mặc định) trừ đi biên độ 5 giây: nếu không có giới hạn đó, thời gian chờ tối đa mặc định là 20 phút sẽ tồn tại lâu hơn yêu cầu và chế độ ngủ sẽ bị hủy bỏ giữa chừng, hiển thị `TimeoutError` thay vì quá trình làm mát `max_wait` kết thúc + duyên dáng.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, cuộn qua cửa sổ 5h hoặc `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (kết thúc dưới dạng `extra_usage` ở bất kỳ trạng thái nào, vì số tiền trả quá mức hiện đã bao phủ bức tường) kết thúc làn đường; phản hồi sau đó sẽ chuyển sang đường dẫn thời gian hồi chiêu bình thường. `budget_exhausted` được ghi nhớ cho đến khi thiết lập lại ngân sách được công bố (≤ 8 ngày).
- Quá trình kiểm tra tường diễn ra sau 400 lần thử lại theo hướng của người thực thi (chỉnh sửa ngữ cảnh, kẹp thinking/effort, tự động tìm hiểu thông số), do đó, bức tường 429 chỉ xuất hiện trên một trong những lần thử đó vẫn bị chặn thay vì tiếp cận đường dẫn thời gian hồi chiêu.
- Trạng thái nằm trong bộ nhớ cho mỗi kết nối (việc khởi động lại sẽ tốn thêm một bức tường 429 để chấp nhận lại).

**Đặt lại giới hạn phiên** (`autoLimitReset`, đã thử trước làn đường khi cả hai đều bật):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; khi `arm: "reset"` và `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` với `{ "program": "juniper_tide" }` (tổ chức UUID từ `providerSpecificData.organizationUUID`, dự phòng bootstrap).
- `result: reset|not_limited` → yêu cầu được thử lại ở tốc độ tối đa (không có tiêu đề chậm). `already_used` / `not_offered` ghi nhớ `next_available_at` (mặc định một tuần); bất kỳ thất bại nào sẽ lùi lại 15 phút. Việc thiết lập lại được thực hiện mỗi tuần một lần và vẫn được tính vào giới hạn hàng tuần.

Bộ bảo vệ hồi quy: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Tự động áp dụng đặt lại ngân hàng

**Phạm vi:** kết nối đăng ký Codex và Claude (OAuth).** Chọn tham gia** : cài đặt `bankedResetAutoApply` bị tắt và ở chế độ `dry-run` theo mặc định (Cài đặt → AI → Tự động áp dụng đặt lại ngân hàng).

**Mục đích:** chi tiêu sẽ tự đặt lại trong ngân hàng khi tài khoản gặp giới hạn sử dụng, thay vì đợi nhà điều hành nhấn "Đổi" trên trang Giới hạn nhà cung cấp.

| Loại tín dụng (`creditTypes`) | Những gì được chuộc                              | Nó chạy ở đâu                                                                     |
| ----------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------- |
| `codexCredits`                | tín dụng đặt lại Codex                           | công việc nền, cứ sau 60 giây                                                     |
| `claudeCredits`               | trợ cấp ngân hàng Claude (tín dụng `GRANT` )     | công việc nền, cứ sau 60 giây                                                     |
| `claudeSessionReset`          | Claude đặt lại giới hạn phiên hàng tuần (ở trên) | đường dẫn yêu cầu, thông qua chính sách tương tự như chuyển đổi cho mỗi tài khoản |

**Thực hiện:**

- Quyết định thuần túy (một bộ quy tắc cho cả hai đường dẫn): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Công việc nền: `src/lib/services/bankedResetAutoApply.ts` (bắt đầu bằng `src/instrumentation-node.ts`)
- cổng đường dẫn yêu cầu Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, được đăng ký thông qua `setClaudeLimitResetPolicy()` trong `open-sse/services/claudeLimitReset.ts`
- Lịch sử, mũ và webhook: `src/lib/usage/bankedResetAudit.ts`
- Lịch sử API: `GET /api/settings/banked-reset-auto/history?limit=50` (quản lý xác thực)

**Trình tự quyết định** (quy tắc thất bại đầu tiên là lý do được ghi lại):

1. Tắt tính năng, loại tín dụng hoặc tài khoản nằm ngoài phạm vi (`accountScope` `all` / `selected` cộng với bản đồ `connections` cho mỗi tài khoản).
2. Ngoài lịch trình UTC tùy chọn (`startHourUtc` > `endHourUtc` vượt qua nửa đêm).
3. Giới hạn trong 24 giờ qua: `maxPerAccountPerDay` (1), `maxPerDay` (3) và `minSpacingMinutes` (30) giữa hai lần quy đổi bất kỳ.
4. Trình kích hoạt: cửa sổ `session` hoặc `weekly` có tường bao quanh (đọc từ `getQuotaWindowStatus().reachedThreshold`, không phải `isAccountQuotaExhausted()`, chỉ báo cáo một tài khoản với mỗi cửa sổ đã chi tiêu) hoặc tín dụng hết hạn trong `expiringCreditHours` (24) trên tài khoản đã sử dụng ít nhất `expiringCreditMinUsedPercent` (50).
5. Bảo vệ thiết lập lại tự nhiên: bỏ qua khi khoảng thời gian 5 giờ có tường bao quanh được đặt lại trong `sessionResetGuardMinutes` (90) hoặc cửa sổ hàng tuần có tường bao quanh trong `weeklyResetGuardHours` (12).
6. Tầng hàng tuần: bỏ qua việc thiết lập lại 5 giờ khi mức còn lại hàng tuần thấp hơn `weeklyFloorPercent` (10).
7. chế độ `last-resort` : bỏ qua trong khi một tài khoản khác trong phạm vi của cùng một nhà cung cấp còn lại ít nhất `poolHeadroomPercent` (10) trong cả hai cửa sổ. Trình kích hoạt tín dụng hết hạn bỏ qua điều này.
8. `dry-run` ghi lại một hàng và không đổi được gì; đổi `last-resort` và `eager`.

Thiếu dữ liệu hạn ngạch không bao giờ mở khóa quy đổi: thời gian đặt lại không xác định hoặc bỏ qua mức sử dụng hàng tuần.

**thiết lập lại phiên Claude :** khi tắt tính năng này hoặc tắt `claudeSessionReset`, việc chuyển đổi `autoLimitReset` trên mỗi tài khoản sẽ quyết định chính xác như trước. Khi bật cả hai tính năng này, tính năng này sẽ thay thế các nút chuyển đổi cho mỗi tài khoản: tài khoản trong phạm vi chỉ có thể xác nhận quyền sở hữu khi chính sách cho phép và ở chế độ `dry-run`, không có xác nhận quyền sở hữu nào được đưa ra.

**Sự an toàn:** công việc đổi tối đa một tín dụng cho mỗi tích tắc, quyết định trước khi liệt kê các khoản tín dụng (tài khoản bị bỏ qua không bao giờ được liệt kê), sử dụng khóa tạm thời `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` và sao lưu tài khoản trong 1 giờ sau khi danh sách hoặc đổi quà không thành công. Mọi quyết định mua lại, thất bại và chạy thử đều được ghi vào `audit_log` (`action: "bankedReset.redeem"`, không có mã thông báo hoặc id tín dụng); giới hạn được tính từ các hàng đó, vì vậy chúng vẫn tồn tại khi khởi động lại. Việc quy đổi thành công cũng kích hoạt webhook `provider.reset_redeemed`.

Bộ bảo vệ hồi quy: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Mối quan hệ phiên (#7274)

**Phạm vi:** một phiên khách (tiêu đề `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) được ghim vào một kết nối, dành cho** bất kì** nhà cung cấp.

**Mục đích:** giữ một tác nhân nhiều lượt (Claude Code, aider, tác nhân tùy chỉnh) trên cùng một tài khoản theo yêu cầu, giảm mất ngữ cảnh giữa các tài khoản và lỗi 429 khởi động nguội lặp đi lặp lại trên các nhà cung cấp có trạng thái phiên trên mỗi tài khoản.

**Thực hiện:**

- độ phân giải TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Các ghim mới: `fill-first`, `priority` và `cost-optimized` ghim phiên mới vào tài khoản đủ điều kiện đầu tiên theo thứ tự ưu tiên (bỏ qua các tài khoản ở giới hạn đồng thời của chúng), do đó, mức độ ưu tiên thấp hơn chỉ ở trạng thái chuyển đổi dự phòng. `expiry-first` với `expiryFirstOrder: "deadline"` sẽ ghim nó vào tài khoản có hạn ngạch được đặt lại trước. Các chiến lược tài khoản khác và `expiry-first` theo thứ tự `rate` mặc định, ghim nó vào tài khoản ít được sử dụng gần đây nhất (`startsNewSessionsOnLru()`).
- Trích xuất tiêu đề (chung, bất kỳ nhà cung cấp nào): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Bảng pin liên tục: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Cài đặt: `sessionAffinityTtlMs` ( TTL chung tính bằng ms, `0` tắt) — `src/lib/db/settings.ts`. Được đổi tên từ `codexSessionAffinityTtlMs` chỉ dành cho Codex bằng cách di chuyển `124_generic_session_affinity_ttl.sql`, mang theo mọi Codex TTL được định cấu hình trước đó làm mặc định mới.

Trước #7274, `resolveSessionAffinityTtlMs()` được bảo lãnh cứng đến `0` cho mọi nhà cung cấp ngoại trừ `codex`, do đó, cài đặt TTL (và tiêu đề phiên) không có tác dụng ở bất kỳ nơi nào khác mặc dù cơ chế ghim và trích xuất tiêu đề đã không phụ thuộc vào nhà cung cấp. Bản sửa lỗi đã loại bỏ việc trả lại sớm đó; TTL hiện áp dụng thống nhất cho mọi nhà cung cấp sau khi được đặt trên toàn cầu ở trên `0`.

Ba tiêu đề mối quan hệ phiên không bao giờ được chuyển tiếp ngược dòng. Những người thực thi — ngược dòng xây dựng các tiêu đề ngược dòng của riêng họ từ đầu thay vì chuyển các tiêu đề máy khách qua, vì vậy đây chỉ là id tương quan nội bộ.

### Chuyển đổi dự phòng sau khi thông tin xác thực bị thu hồi (`revokedCredentialFailover`)

**Phạm vi:** một yêu cầu của khách hàng (mọi mục tiêu của yêu cầu kết hợp đều chia sẻ yêu cầu đó). Chọn tham gia; vắng mặt hoặc `any-account` giữ nguyên chuyển đổi dự phòng mặc định.

**Mục đích:** khi một tài khoản trả lời bằng lớp thu hồi 401 (`token_invalidated`, `token_revoked`, mã thông báo làm mới bị từ chối, tài khoản bị vô hiệu hóa), bộ định tuyến mặc định sẽ phát lại yêu cầu trên tài khoản tiếp theo. Đối với các ghế OAuth dùng chung một không gian làm việc ngược dòng (ví dụ: một số ghế ChatGPT Business/Team ), thao tác này sẽ phát lại cuộc trò chuyện bắt đầu trên ghế đã bị thu hồi trên một ghế anh chị em trong cùng một không gian làm việc. Những người vận hành muốn hiển thị 401 có thể hạn chế hoặc tắt tính năng chuyển đổi dự phòng đó.

- Cài đặt: `revokedCredentialFailover: { mode, providers }` — `mode` là `any-account` (mặc định), `other-workspace` (bỏ qua các tài khoản có cùng `providerSpecificData.workspaceId`, giá trị Codex gửi dưới dạng `chatgpt-account-id`) hoặc `none` (không có tài khoản nào khác của nhà cung cấp; khách hàng nhận được 401). `providers` ghi đè `mode` trên mỗi id nhà cung cấp. Lược đồ: `src/shared/validation/settingsSchemas.ts`; độ phân giải: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Thực thi: `src/sse/handlers/chat/revokedCredentialFailover.ts` (bộ phân loại và bảo vệ trong phạm vi yêu cầu), được nối vào `handleSingleModelChat` trong `src/sse/handlers/chat.ts`. Một mục tiêu kết hợp mà các khối bảo vệ được trả lời cục bộ bằng `revoked_credential_failover_blocked`, một mã trong phạm vi yêu cầu, do đó, tài khoản mà nó không bao giờ quay số sẽ không bị hạ nhiệt.
- Chỉ thay đổi chuyển đổi dự phòng theo yêu cầu. Tài khoản bị thu hồi vẫn được đánh dấu bằng `markAccountUnavailable` và đường dẫn làm mới như trước và yêu cầu sau đó được định tuyến bình thường. Các tài khoản không có id không gian làm việc sẽ không bao giờ được coi là tài khoản chia sẻ; sử dụng `none` khi điều đó quá dễ dãi.

Bảo vệ hồi quy: `tests/unit/revoked-credential-failover.test.ts`.

### Cho thuê kết nối phiên được quản lý độc quyền

**Phạm vi:** một HTTP client/session được quản lý đang hoạt động sở hữu một kết nối OmniRoute đủ điều kiện.

**Mục đích:** cung cấp quyền sở hữu kết nối độc quyền lâu dài cho những khách hàng cần hàng rào định tuyến cứng theo yêu cầu. Điều này khác với mối quan hệ phiên, là một ưu tiên liên tục mềm: hợp đồng thuê độc quyền duy trì trạng thái vòng đời trong SQLite, thực thi tính duy nhất của chủ sở hữu hoạt động và kết nối hoạt động toàn cầu, đồng thời từ chối thế hệ cũ trước khi nhà cung cấp gửi đi.

Tính năng này được chọn tham gia trên mỗi khóa API. Khóa được quản lý phải có phạm vi `lease:exclusive` và danh sách `allowedConnections` không trống rõ ràng. Bất kỳ ứng dụng khách HTTP nào cũng có thể sử dụng điểm cuối vòng đời; không yêu cầu tên khách hàng, tác nhân người dùng, nhà cung cấp, phương thức OAuth hoặc mô hình. Hợp đồng thuê sở hữu một kết nối chứ không phải một mô hình, do đó, việc thay đổi mô hình vẫn giữ nguyên ràng buộc trong khi kết nối thông thường vẫn đủ điều kiện. Các quy tắc về mô hình, hạn ngạch, máu, thời gian hồi chiêu và danh sách cho phép thông thường vẫn có hiệu lực và có thể chuyển cùng thế hệ sang một kết nối đủ điều kiện miễn phí khác.

Vòng đời là `POST /api/v1/session-leases` với các hành động JSON `acquire`, `renew` và `release`. Các yêu cầu suy luận được quản lý thể hiện giá trị `X-OmniRoute-Lease-Owner` mờ và `X-OmniRoute-Lease-Generation` chính xác. Chủ sở hữu sử dụng `vlo_` theo sau là 43 ký tự base64url; chỉ hàm băm SHA-256 của nó được lưu trữ. Mỗi hàng rào công văn cuối cùng cũng liên kết khóa API đã được xác thực ID và kết nối hoạt động ID. Tiêu đề kiểm soát hợp đồng thuê được xóa khỏi nhật ký, ảnh chụp nhanh yêu cầu được giữ lại và tiêu đề người thực thi ngược dòng.

Nếu định tuyến thông thường có các ứng viên được quản lý đủ điều kiện nhưng mọi ứng viên tự do đều bị thuê bởi một hợp đồng thuê đang hoạt động nước ngoài, OmniRoute trả về HTTP `429`, mã không có sẵn dung lượng thuê, trạng thái chờ dung lượng và `Retry-After` giới hạn bắt nguồn từ thời điểm hết hạn sớm nhất có liên quan. Tính đủ điều kiện trống thông thường không phải là tranh chấp cho thuê và giữ nguyên ngữ nghĩa lỗi định tuyến hiện có của nó.

Các cơ chế liên quan vẫn riêng biệt:

- chiếm chỗ phiên OAuth là phân phối mềm cục bộ theo quy trình cho các tài khoản OAuth.
- Tín hiệu tài khoản cấp giấy phép đồng thời yêu cầu và kết thúc khi yêu cầu hoàn tất.
- Hợp đồng thuê phiên được quản lý độc quyền là quyền sở hữu lâu dài trong vòng đời với hàng rào thế hệ.

---

## 3. Khóa mô hình

**Phạm vi:** bộ ba nhà cung cấp + kết nối + mô hình.

**Phạm vi khóa theo trạng thái:** trạng thái lỗi quyết định khóa sẽ ghi vào khóa nào
(`resolveLockoutScope()` trong `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — tín hiệu hạn mức hoặc quyền sử dụng — khóa **họ hạn mức**:
  đối với codex, toàn bộ phạm vi `codex` / `spark` (mọi mô hình `gpt-5*` của
  kết nối); đối với các nhà cung cấp khác, sử dụng
  `getQuotaScopedModelForProvider()`.
- `404` khóa mô hình cơ bản (`getModelLockKey()` thu hẹp `not_found`).
- Bất kỳ trạng thái nào khác — lỗi vận chuyển/máy chủ `5xx` và `502` do chính
  OmniRoute tổng hợp từ việc xác thực chất lượng — chỉ khóa **chính xác** bộ ba
  nhà cung cấp/kết nối/mô hình. Một luồng không hợp lệ trên một mô hình không
  phải là bằng chứng về hạn mức của tài khoản; trước quy tắc này, một phản hồi
  trống trên `codex/gpt-5.6-luna` đã loại mọi mô hình `gpt-5*` của kết nối đó
  khỏi định tuyến trong 2–30 phút (tăng dần), trong khi hạn mức của kết nối vẫn
  không bị ảnh hưởng.
- Tùy chọn `scope` rõ ràng của bên gọi luôn được ưu tiên (Antigravity truyền
  `"exact"`).

**Mục đích:** tránh vô hiệu hóa toàn bộ kết nối khi chỉ một mô hình không khả dụng
hoặc bị giới hạn hạn mức.

**Ví dụ:**

- Các nhà cung cấp có hạn mức theo từng mô hình trả về 429
- Các nhà cung cấp cục bộ trả về 404 cho một mô hình không tồn tại
- Lỗi quyền sử dụng theo chế độ/mô hình đặc thù của nhà cung cấp (ví dụ: các chế độ Grok)

**Triển khai:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Bảng điều khiển thời gian chờ mô hình (v3.8.0)

Giao diện: Cài đặt → Thời gian chờ mô hình (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Liệt kê các khóa đang hoạt động với: nhà cung cấp, kết nối, mô hình, lý do, expiresAt.
Nhà vận hành có thể bật lại thủ công một mô hình từ thẻ này.

**API REST:**

- `GET /api/resilience/model-cooldowns` — liệt kê các khóa đang hoạt động
- `DELETE /api/resilience/model-cooldowns` — bật lại thủ công. Body: `{provider, connection, model}`. Xác thực: management.

### Trình quản lý thời gian chờ

Giao diện: Giám sát → Trình quản lý thời gian chờ (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Một trang dành cho mọi kết nối đang bị loại khỏi định tuyến vì một lý do tạm thời, thay vì
phải mở từng trang nhà cung cấp. Trang này liệt kê thời gian chờ của kết nối, các khóa
mô hình và trạng thái kết thúc; xóa chúng theo từng kết nối, theo lựa chọn hoặc cho tất
cả kết nối của một nhà cung cấp; đồng thời chỉnh sửa các quy tắc thời gian chờ được tinh
chỉnh nhiều nhất: `streamStallCooldown.enabled` và thời gian chờ cơ sở
`connectionCooldown` cùng số bước backoff tối đa cho OAuth / API key (được lưu qua
`PATCH /api/resilience`). Các trạng thái kết thúc (`banned`, `expired`, `credits_exhausted`)
được liệt kê nhưng không bao giờ được xóa tại đây.

Thẻ **Quy tắc thời gian chờ lỗi** trên cùng trang chỉnh sửa các quy tắc lỗi của nhà
vận hành (`settings.providerErrorRules`) và các giá trị mặc định tổng quát theo từng
nhà cung cấp (`settings.providerErrorDefaults`) thông qua `PATCH /api/settings` — xem
"Quy tắc do nhà vận hành khai báo" trong §7 để biết cách chúng được đối sánh. Thời
lượng gồm Mặc định (không có thời gian chờ rõ ràng), 30 phút, 1 giờ, 5 giờ, 24 giờ hoặc
giá trị tùy chỉnh từ 1 đến 43.200 phút (30 ngày).

**API REST** (`src/lib/resilience/cooldownManager.ts`, xác thực: management):

- `GET /api/resilience/cooldowns[?provider=]` — các kết nối cùng trạng thái, thời gian chờ còn lại,
  cấp độ backoff, loại lỗi gần nhất và các khóa mô hình (không có thông tin xác thực)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` hoặc
  `{all: true, provider?}`; trả về `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Giao diện cài đặt khóa mô hình + khôi phục bằng suy giảm theo thành công (v3.8.23)

Khóa mô hình chuyển từ hành vi luôn bật được mã hóa cứng sang một tính năng có thể cấu
hình hoàn toàn, bật tùy chọn, với thẻ cài đặt riêng và quy trình khôi phục tự xử lý.

**Thẻ cài đặt:** Cài đặt → Khóa mô hình
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Thẻ này **khác** với `ModelCooldownsCard` chỉ đọc ở trên (chỉ
_liệt kê_ các khóa đang hoạt động) — thẻ mới _cấu hình các tham số_. Các giá trị mặc
định nằm trong `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Cài đặt                 | Mặc định                         | Ý nghĩa                                                           |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `enabled`               | `false`                          | Công tắc chính — khóa mô hình **tắt theo mặc định**.              |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Các trạng thái từ upstream được tính là lỗi theo phạm vi mô hình. |
| `baseCooldownMs`        | `120_000` (120 s)                | Thời lượng khóa ban đầu cho lỗi đầu tiên.                         |
| `maxCooldownMs`         | `1_800_000` (30 phút)            | Giới hạn thời gian chờ sau khi tăng cấp.                          |
| `maxBackoffSteps`       | `10`                             | Số bước tăng cấp backoff theo hàm mũ tối đa.                      |
| `useExponentialBackoff` | `true`                           | Có tăng thời gian chờ theo hàm mũ khi lỗi lặp lại hay không.      |

Các cài đặt được lưu qua kho cài đặt thông thường và được xác thực bằng schema cài đặt
resilience; thẻ này giới hạn `baseCooldownMs`/`maxCooldownMs` (với
`maxCooldownMs ≥ baseCooldownMs`) và `maxBackoffSteps`.

**Khôi phục bằng suy giảm theo thành công:** quá trình khôi phục **không** chỉ đơn
thuần là hết thời gian. Một phản hồi lành mạnh sẽ giảm dần số lỗi của mô hình, để một
mô hình đã khôi phục giữa thời gian chờ không tiếp tục tăng cấp (và được xóa khóa)
trước khi bộ hẹn giờ kết thúc. Khi mục tiêu combo thành công,
`open-sse/services/combo.ts` gọi `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), hàm này **chia đôi** `failureCount` được lưu
(`Math.floor(failureCount / 2)`); khi giá trị đạt `0`, toàn bộ mục khóa sẽ bị xóa.
Hàm tương ứng `recordModelLockoutFailure()` tăng số đếm (và tăng thời gian chờ) khi
xảy ra lỗi trong khoảng thời gian tăng cấp. Cơ chế suy giảm theo thành công này bổ sung
cho việc hết thời gian đơn thuần — một trong hai quy trình đều có thể bật lại mô hình.

### Thời gian hồi chiêu của mô hình phím chéo (chọn tham gia, tắt theo mặc định)

**Phạm vi:** mô hình + của nhà cung cấp, trên mọi connection/key của nhà cung cấp đó.

**Mục đích:** ngăn chặn việc nhân một lần mất điện tạm thời ngược dòng với kích thước của nhóm khóa. Khi một số khóa riêng biệt của nhà cung cấp trả lời cùng một mô hình có lỗi máy chủ tạm thời, việc xoay qua các khóa còn lại sẽ chỉ làm hỏng mọi nỗ lực đối với cùng một lỗi. Sau khi bộ bảo vệ ngắt, nó sẽ làm mát mô hình trên các phím ALL trong một thời gian ngắn để việc định tuyến tiến tới mô hình hoặc mục tiêu anh chị em ngay lập tức; các mô hình khác trên cùng một nhà cung cấp vẫn đủ điều kiện.

**Thực hiện:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), được ghi lại từ `markAccountUnavailable()` trong `src/sse/services/auth.ts`, được tham khảo bởi `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` trong `open-sse/services/accountFallback.ts`, và bị xóa bởi `clearModelLock()`, `decayModelFailureCount()` (phản hồi lành mạnh) và `clearAllModelLockouts()`. `scanTransientModelLock()` và trình trợ giúp thời gian hồi chiêu kết hợp phân loại lý do `cross_key_model_cooldown` là tạm thời đối với việc chờ thử lại kết hợp ngắn.

**Bất biến:**

- Tắt trừ khi `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` ( `false` mặc định).
- Các chuyến đi chỉ sau >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` mặc định)** riêng biệt** `connectionId` s không đạt được cùng một `(provider, model)` với trạng thái đủ điều kiện trong `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` mặc định).
- Một phím bị lỗi liên tục sẽ không bao giờ làm hỏng nó; cửa sổ lỗi sẽ đặt lại khi thời gian hồi chiêu bị ngắt.
- `429` không bao giờ được tính, ngay cả khi được liệt kê; chỉ chấp nhận mã 5xx tạm thời (mặc định `502,503,504`).
- Thời gian hồi chiêu là `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ( `45000` mặc định); hết hạn là lười biếng và failures/entries cũ được cắt bớt đọc và ghi, với bản đồ giới hạn để trạng thái không thể rò rỉ bộ nhớ.
- Bộ lọc nhà cung cấp tùy chọn: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (id chuẩn được phân tách bằng dấu phẩy, bỏ đặt = tất cả các nhà cung cấp).

Bảo vệ hồi quy: `tests/unit/cross-key-model-cooldown.test.ts`.

**Trạng thái:** các trạng thái khóa được lưu giữ **trong bộ nhớ** (các `Map` theo từng tiến trình) của
`ModelLockoutEntry`, được lập khóa theo `provider:connectionId:model`; các khóa theo phạm vi chính xác sử dụng
`provider:connectionId:exact:model`, không được lưu vào
DB — chúng sẽ bị mất khi khởi động lại. _Cài đặt_ được lưu trữ; _trạng thái_ khóa đang hoạt động là tạm thời.

---

## 4. Kiểm soát đồng thời chia sẻ hạn ngạch (v3.8.36)

Tài khoản đăng ký (GLM, MiniMax, v.v.) thường chỉ chấp nhận ~ 1–3 yêu cầu đồng thời; vượt quá mức đó sẽ kích hoạt 429 giây và thời gian hồi chiêu. Đây là vấn đề cấp tính dưới** chia sẻ hạn ngạch** (`qtSd/…`), trong đó một số khóa API chia sẻ một tài khoản ngược dòng. Ba lớp giữ cho tài khoản dùng chung không bị ngập.

### Giới hạn đồng thời trên mỗi kết nối (`max_concurrent`)

Mỗi kết nối nhà cung cấp có thể khai báo mức trần `max_concurrent` (`provider_connections.max_concurrent`, được đặt trong phương thức kết nối / API / DB). Để trống không có giới hạn. Đây là núm duy nhất điều khiển lớp tuần tự hóa bên dưới — đặt nó thành đồng thời thực sự của tài khoản (ví dụ GLM ~ 1, MiniMax ~ 2).

Trong một sự kết hợp với chiến lược được sắp xếp, một mục tiêu có tất cả các kết nối đều ở giới hạn sẽ được chuyển qua trong khi một mục tiêu khác có thể phục vụ yêu cầu. Khi một bước gọi không có kết nối, chiến lược tài khoản của nhà cung cấp sẽ chọn trong số các kết nối vẫn còn chỗ. Khi không có mục tiêu nào có thể hoặc khi tổ hợp có một mục tiêu duy nhất, một bước không có kết nối sẽ chờ một vị trí. Một bước đặt tên cho kết nối của nó hoặc chiến lược mở rộng thành một mục tiêu cho mỗi kết nối, sẽ không chờ đợi trừ khi nhà cung cấp của nó có hàng đợi tài khoản riêng: khi mỗi bước bị bỏ qua theo cách này, câu trả lời là `429 concurrency_limited`. Với `queueDepth` trên `0` trong combo, cả hai loại bước đều đợi đến `queueTimeoutMs` để có một vị trí trước khi combo tiếp tục.

### Giới hạn đồng thời cho mỗi mô hình (`modelConcurrency`)

Ngoài ra, một kết nối có thể khai báo mức trần đồng thời chính xác cho mỗi mô hình trong bản đồ `rateLimitOverrides` của nó:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Đặt nó ở chế độ kết nối (** Giới hạn tốc độ ghi đè → Giới hạn đồng thời trên mỗi mô hình** , một `model=cap` trên mỗi dòng) hoặc qua `PATCH /api/providers/[id]` có cùng hình dạng JSON. Ngữ nghĩa chính:

- **Kết nối trên toàn bộ so với mô hình cụ thể:** `maxConcurrent` vẫn là trần kết nối chung. Khi áp dụng cả hai, cả hai cổng đều được thu nhận nguyên tử trong cùng một cổng tổng hợp (`global → provider → account → model`); hành vi hiệu quả là giới hạn áp dụng chặt chẽ hơn.
- **Kết hợp khóa mô hình chính xác:** khóa là chuỗi mô hình được chuyển đến người thực thi sau khi định tuyến độ phân giải — thông thường là id mô hình ngược dòng trần (`glm-5`), không phải bí danh `provider/model` phía máy khách (`zai/glm-5` không khớp với `glm-5`). Giá trị là mức trần yêu cầu đồng thời số nguyên dương.
- **Xếp hàng cục bộ, không có khám phá:** các yêu cầu vượt quá xếp hàng cục bộ với ngữ nghĩa queue/timeout hiện có (lỗi nhập `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` đã nhập). OmniRoute không phát hiện hoặc suy ra chính sách ngược dòng — nó thực thi các mức trần chính xác mà nhà điều hành đã định cấu hình. Cổng mô hình bão hòa không bao giờ vô hiệu hóa nhà cung cấp và không bao giờ tạo ra khóa mô hình vĩnh viễn; hành vi 429/cooldown/fallback ngược dòng vẫn là lỗi dừng lại.
- **Phạm vi mỗi kết nối, mỗi quy trình:** giới hạn dành cho mỗi kết nối cơ sở dữ liệu và được giữ trong bộ nhớ, do đó, hai kết nối sử dụng lại cùng một khóa API ngược dòng không phối hợp với nhau.
- **Chưa được định cấu hình có nghĩa là không thay đổi:** bỏ qua bản đồ (hoặc để trống trường bảng thông tin) sẽ không thêm cổng mô hình. Cấu hình ví dụ mà không xác nhận bất kỳ giới hạn nào của nhà cung cấp phổ quát:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Giới hạn yêu cầu hàng ngày trên mỗi kết nối (`rpd`)

`rateLimitOverrides.rpd` giới hạn số lượng yêu cầu trò chuyện mà một kết nối gửi mỗi ngày. Đặt nó ở chế độ kết nối (** Giới hạn tỷ lệ ghi đè → RPD** ) hoặc thông qua API; `0` hoặc trường trống có nghĩa là không có giới hạn:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Cài lại:** `rolling` (mặc định) đếm 24 giờ qua; `fixed` bắt đầu một ngày mới tại `rpdResetTime` (UTC, `00:00` mặc định ).
- **Cửa sổ:** `rpdWindowHours` (1–24, mặc định 24) rút ngắn thời gian áp dụng giới hạn. Lăn đếm mà nhiều giờ trở lại. Đã sửa lỗi đếm các cửa sổ có độ dài đó từ `rpdResetTime` và bắt đầu từ đó mỗi ngày: `5` từ `00:00` đặt lại vào lúc 05, 10, 15, 20 và 00 giờ.
- **Những gì được tính:** mọi nỗ lực trò chuyện được giao cho nhà cung cấp, bao gồm cả những lần thử nghiệm thất bại và thử nghiệm mô hình bảng điều khiển. Một yêu cầu mà hàng đợi cục bộ từ chối sẽ trả lại vị trí của nó.
- **Ở nắp:** kết nối được `rate_limited_until` = thiết lập lại tiếp theo và yêu cầu sẽ chuyển đến một tài khoản hoặc mục tiêu kết hợp khác. Không còn gì, khách hàng sẽ gặp lỗi giới hạn tỷ lệ. Đó là sự từ chối cục bộ: không có cầu dao bị hỏng, không có khóa mô hình.
- **Thay đổi nắp** bỏ tạm dừng cái cũ đã viết và giữ số đếm. Thời gian hồi chiêu dài hơn do nhà cung cấp đặt ra sẽ không bao giờ được rút ngắn hoặc nâng lên.
- **Khởi động lại:** số lượng được lưu giữ trong `key_value` (không gian tên `rpdCounters`), được viết trong vòng 15 giây và khi tắt máy.

### Tuần tự hóa yêu cầu chia sẻ hạn ngạch

Khi công văn chia sẻ hạn ngạch nhắm mục tiêu kết nối khai báo `max_concurrent` dương, các yêu cầu đồng thời tới kết nối đó** tài khoản** được tuần tự hóa thông qua một semaphore trên mỗi kết nối (khóa `qsconn:<connectionId>`): yêu cầu vượt mức** chờ trong hàng đợi** thay vì làm ngập tài khoản. Đó là** mở không thành công** — hàng đợi bão hòa hoặc hết thời gian chờ sẽ tiếp tục mà không có thời điểm thay vì từ chối yêu cầu có thể gửi đi. Chuyển đổi trong** Cài đặt → Khả năng phục hồi → Hạn ngạch chia sẻ đồng thời trên mỗi kết nối** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, bật mặc định). Nếu không có giới hạn `max_concurrent` thì hành vi sẽ không thay đổi.

> Cổng định tuyến chia sẻ hạn ngạch (`selectQuotaShareTarget`, DRR + P2C) tự mở không thành công và chỉ _deprioritizes_ một kết nối giới hạn — với một nhóm kết nối duy nhất mà nó không thể giới hạn cứng, vì vậy semaphore này thực sự chứa lũ.

### Thử lại nhận biết thời gian hồi chiêu của combo

Đối với mọi chiến lược kết hợp ngoại trừ xoay vòng, kết hợp và đường ống (khi được bật), một yêu cầu sẽ kết tinh 429 cho thời gian hồi chiêu tạm thời SHORT sẽ chờ nó và gửi lại thay vì trả lại 429 — điều này bao gồm các cửa sổ TPM/RPM cấp Gemini (~ 60s thử lại sau) trên các kết hợp nhiều mô hình, ví dụ: cả hai mục tiêu của tổ hợp 2 mô hình đều đạt giới hạn tốc độ cho mỗi mô hình. Giới hạn bởi `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) trong** Cài đặt → Khả năng phục hồi** ; `COMBO_COOLDOWN_WAIT_*` env vars đặt giá trị mặc định cho đến khi giá trị được lưu ở đó. Nó không bao giờ đợi vì lý do `quota_exhausted` (bị khóa đến nửa đêm) hoặc auth/not-found. Với `comboTimeoutMs` được đặt, thời gian chờ không thể kết thúc trước thời hạn đó sẽ không bắt đầu (#18998): kết hợp trả lời ngay lập tức với phản hồi đầu cuối thay vì `COMBO_TIMEOUT` 504.

Mục tiêu bị khóa hết trong khi mục tiêu chậm hơn vẫn từ chối đã được miễn phí, do đó, combo sẽ bắt đầu một hiệp phụ ngay lập tức thay vì đợi hiệp chậm hơn. Vòng bổ sung không được tính vào `maxAttempts`, nhưng các cuộc gọi của nó được tính vào `maxGlobalAttempts`. Nếu thất bại, lần chờ tiếp theo sẽ dành cho các mục tiêu vẫn bị khóa khi nó bắt đầu và lần chờ đó sẽ được tính. Không có vòng bổ sung khi không được phép chờ đợi hoặc khi `comboTimeoutMs` rời đi ít thời gian hơn vòng trước.

Tính năng quay vòng vẫn sử dụng tính năng chờ này cho một lượt Codex gốc được ghim vào một kết nối.

Một sự kết hợp có thể chọn không tham gia với `config.comboCooldownWaitEnabled: false`. Chỉ `false` theo nghĩa đen mới vô hiệu hóa các thời gian chờ kết hợp được chia sẻ này (thời gian hồi chiêu sau khi gửi và thời gian chờ circuit-open/model-lock trước khi gửi) và phần mở rộng thời gian chờ theo ngân sách chờ của chúng. Thiếu hoặc `true` duy trì chính sách toàn cầu; `true` không thể kích hoạt tính năng chờ bị vô hiệu hóa trên toàn cầu. Một `targetTimeoutMs` rõ ràng vẫn thắng. Việc chọn không tham gia này không thay đổi thời gian chờ gửi trước khi gửi mã pin riêng biệt của Codex.

Cổng tương tự bao gồm trường hợp trước khi gửi đi (#16319): khi mọi mục tiêu của một tổ hợp đều bị bỏ qua trước khi thực hiện bất kỳ nỗ lực nào vì mô hình của nó nằm trong tình trạng khóa tạm thời trong thời gian ngắn, đường dẫn không thử sẽ đợi khóa trong cùng một mức trần và gửi lại, thay vì trả lời `503 ALL_TARGETS_SKIPPED` không có gợi ý. Khi không được phép chờ đợi (hết trần, nỗ lực hoặc hết ngân sách hoặc tắt tính năng), phản hồi của thiết bị đầu cuối sẽ nâng cấp lên `429 rate_limit_error` mang `retry_after` / `reset_at` kể từ thời điểm hết hạn khóa tạm thời sớm nhất; hạn ngạch, khóa xác thực và khóa không tìm thấy giữ nguyên 503 không có gợi ý.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Kiểm soát tiếp nhận hàng đợi request (v3.8.49 · issue #6593)

**Phạm vi**: hàng đợi rate-limit cục bộ theo từng provider+connection (`open-sse/services/rateLimitManager.ts`, được hỗ trợ bởi Bottleneck), nằm một tầng bên dưới ba cơ chế ở trên.

**`maxWaitMs` giới hạn thời gian chờ trong hàng đợi; `executionMaxWaitMs` giới hạn thời gian thực thi.**
Hai giá trị này được tách biệt một cách có chủ đích, và không giá trị nào cung cấp cho giá trị nào.

`resilienceSettings.requestQueue.maxWaitMs` là **ngân sách chờ-trong-hàng-đợi**: nó
bao gồm thời gian chờ một slot của provider rồi sau đó nằm ở trạng thái QUEUED, và bộ đếm thời gian của nó
được xóa ngay khoảnh khắc job rời khỏi QUEUED và bắt đầu thực thi
(`rateLimitManager.ts`, `wrappedFn`). Một request vượt quá ngân sách này sẽ không bao giờ chạm tới
upstream. Mặc định 30000ms, được cung cấp bởi `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
trong `src/lib/resilience/settings.ts` và được ghim bởi
`tests/unit/ratelimit-admission-control-6593.test.ts`, nên một thay đổi đối với nó sẽ
làm test đó chuyển đỏ thay vì để đoạn văn này lặng lẽ trở nên lỗi thời.

`resilienceSettings.requestQueue.executionMaxWaitMs` là thứ mà Bottleneck
nhận vào dưới dạng `expiration` của job, bộ đếm thời gian của nó chỉ bắt đầu sau khi dispatch. Nó là
một lớp phòng vệ cuối cùng cho các executor không có timeout upstream riêng, và nó
được nâng lên bằng timeout fetch-start của chính executor khi giá trị đó dài hơn, nhờ đó nó
không thể cắt ngang một phản hồi đang truyền khỏe mạnh. Mặc định 600000ms (10 phút).

Việc đưa ngân sách hàng đợi vào `expiration` chính là thứ từng giết các gateway
non-incremental giữa chừng — chúng chạy hợp lệ trong nhiều phút trước khi có byte đầu tiên —
và đó là lý do một expiration được hiển thị dưới dạng `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) trong khi ngân sách hàng đợi mang
mã queue-timeout. Ghi đè một trong hai giá trị qua `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) hoặc qua dashboard
(**Settings → Resilience**). Cả hai đều được kẹp trong khoảng 1ms–24h khi chuẩn hóa.

**Thứ tự ưu tiên, cho cả hai:** biến env chỉ cung cấp giá trị _mặc định_. Một giá trị
được lưu bền trong `resilienceSettings.requestQueue` (dashboard / API patch, lưu
trong `key_value`) sẽ thắng nó, và một
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` theo từng connection sẽ thắng giá trị đó. Do đó, việc đặt
biến env trên một deployment đã có giá trị được lưu bền sẽ
không thay đổi gì cả — thay vào đó hãy xóa hoặc cập nhật cài đặt đã lưu.

Thời gian nằm trong hàng đợi bị giới hạn bởi `maxWaitMs`; `maxQueueDepth` bên dưới giới hạn
số lượng caller có thể nằm trong hàng đợi cùng một lúc.

**Các lần retry do body chỉ định: pacing vs lockout.** Một body 429 có thể tự nêu thời gian chờ của nó
(Gemini `RetryInfo.retryDelay`, đoạn text "retry after Ns"), thứ mà
`updateFromResponseBody` đọc. Một thời gian chờ vừa với `maxWaitMs` của connection
là pacing: limiter làm rỗng reservoir của nó trong khoảng thời gian đó và các call đang xếp hàng
được dispatch khi nó được nạp lại. Một thời gian chờ dài hơn `maxWaitMs` không phải thứ mà
hàng đợi có thể ngồi chờ hết — Gemini trả về `retryDelay: "86399s"` cho một daily quota đã cạn. `Retry-After` được chuyển tiếp trên response 429 được dựng lại (#16528)
đã khiến fallback engine khóa model trong khoảng thời gian đó, nhưng việc tạm dừng
limiter cho nó nữa vẫn sẽ làm bế tắc bất kỳ call nào chạm tới key sớm
(chẳng hạn sau một lần reset resilience) trong suốt `maxWaitMs`. Khi một thời gian chờ như vậy đến từ một detail `RetryInfo` có kiểu của Google
(nguồn gốc `google_rpc_retry_info`) và limiter của key đã
được scoped theo model (xem `getLimiterKey`), response 429 sẽ trở thành một
model lockout trên connection đó (`lockModelForLongBodyRetry` trong
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, giới hạn tối đa 24h), và
limiter được giữ nguyên không tạm dừng. Việc chọn account sẽ bỏ qua lock đó qua
`isModelLocked()`, và cổng pre-dispatch của combo cũng vậy đối với các target được ghim vào
connection đó. Trên antigravity, nơi limiter theo từng quota family, lock nằm
trên chính xác model đó, giống như các quota lock khác của nó. Tên mà client yêu cầu
cũng bị khóa khi một alias đã phân giải nó thành model đó, vì các lượt kiểm tra đó dùng
tên được yêu cầu; nó bị khóa một cách chính xác (`lockExactModel`), nên một alias
vượt qua một quota family của antigravity hoặc một scope của codex sẽ không bao giờ khóa chính nó. Một
gợi ý dạng văn xuôi, một `retryDelay` không có kiểu, hoặc một
limiter được chia sẻ bởi toàn bộ connection sẽ giữ nguyên hành vi tạm dừng. Khi limiter mà
đường xử lý 429 vừa dựng lại có tạm dừng, một caller mà thời gian hàng đợi còn lại kết thúc
trước khi khoảng tạm dừng kết thúc sẽ bị từ chối ngay lập tức với mã queue-timeout
(`checkLimiterPause`) thay vì chờ hết khoảng thời gian đó; điểm kết thúc được ghi lại
được neo trước khi limiter được dựng, tại nơi Bottleneck bắt đầu đồng hồ refresh
của nó, và bất kỳ thay đổi nào sau đó đối với reservoir sẽ quên nó đi. Được bao phủ bởi
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` và
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — giới hạn tiếp nhận dạng opt-in (mới).** `resilienceSettings.requestQueue.maxQueueDepth`
giới hạn số lượng request có thể nằm trong hàng đợi (chưa được dispatch) cho một
provider+connection tại một thời điểm. Khi hàng đợi đã giữ `maxQueueDepth`
request, một request mới bị từ chối nhanh với một lỗi có kiểu
`code: "RATE_LIMIT_QUEUE_FULL"` **trước khi** nó kịp chạm tới `limiter.schedule()`
— nhờ đó việc từ chối diễn ra rẻ và xảy ra trước bất kỳ công đoạn
prompt-compression / translation nào ở downstream cho request đó. Mặc định `0` =
tắt, giữ nguyên hành vi hàng đợi không giới hạn hiện có; giới hạn trong khoảng 0–100000.
Ghi đè qua `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) hoặc
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Bản thân lượt kiểm tra tiếp nhận là một pure function
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) nên
nó có thể được unit-test mà không cần một limiter Bottleneck thật.

> RFC đã mở #6593 cũng đề xuất một cờ `bypassCompressionOnRateLimit`.
> Pipeline `open-sse/services/compression/` của repo này là nén prompt/ngữ cảnh
> trên request LLM đi ra (`chatCore.ts`, quanh khối
> `resolveCompressionSettings`/`selectCompressionStrategy`), chứ không phải nén
> HTTP response trên các body 429 được tổng hợp — không tồn tại đường code
> tương ứng cho một cờ bypass theo đúng nghĩa đen. Bước nén prompt đó cũng hiện
> chạy _trước_ `withRateLimit()` trong pipeline request, vì vậy việc sắp xếp
> lại thứ tự để bỏ qua nó khi bị từ chối do hàng đợi đầy là một thay đổi riêng
> biệt và lớn hơn so với phạm vi của issue này; nó đã cố tình **không** được
> triển khai ở đây và được để lại làm công việc tiếp theo nếu lợi ích tiết
> kiệm CPU xứng đáng với rủi ro của việc sắp xếp lại thứ tự.

### Cơ chế an toàn tự động bật giới hạn tốc độ & Bảo vệ kết nối (`rateLimitProtection`)

**Cơ chế an toàn tự động bật** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, mặc định `true`):
Theo mặc định, OmniRoute tự động bật bảo vệ hàng đợi giới hạn tốc độ cho tất cả các kết nối provider API-key đang hoạt động (`getProviderCategory(provider) === "apikey"`). Điều này đảm bảo các request đến những upstream API key nhạy cảm về tốc độ được đưa vào hàng đợi và điều tiết thông qua Bottleneck thay vì bùng phát thành các lỗi 429 từ upstream. Cơ chế an toàn này có thể bị ghi đè qua biến môi trường `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` để tắt, `true`/`1`/`on` để bắt buộc bật), biến này được ưu tiên hơn cài đặt dashboard đã lưu trữ (**Cài đặt → Khả năng phục hồi** / `PATCH /api/resilience`).

**Ngữ nghĩa của `rateLimitProtection` theo từng kết nối:**
Bảo vệ giới hạn tốc độ theo từng kết nối được theo dõi qua trường boolean `rateLimitProtection` trên các kết nối provider (được lưu trữ dưới dạng `rate_limit_protection` trong SQLite):

- **Bật tường minh (`rateLimitProtection === true`)**: Bảo vệ giới hạn tốc độ được bật một cách tường minh cho kết nối này, bất kể danh mục provider hay việc cơ chế an toàn tự động bật có đang bật hay không.
- **Tắt tường minh (`rateLimitProtection === false`)**: Tắt bảo vệ tường minh, nhưng **không** loại một kết nối API-key đang hoạt động ra khỏi cơ chế an toàn tự động bật toàn cục. Trong `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` và `undefined` là tương đương nhau: chỉ `rateLimitProtection === true` mới được coi là ghi đè tường minh. Nếu `rateLimitProtection` là `false` (hoặc chưa được đặt), một kết nối API-key đang hoạt động vẫn khớp với điều kiện tự động bật và vẫn được bảo vệ giới hạn tốc độ.
- **Không có tùy chọn từ chối theo từng kết nối**: Hiện tại người vận hành không thể biểu thị "chỉ riêng kết nối API-key đang hoạt động này phải chạy mà không có bảo vệ hàng đợi giới hạn tốc độ" trong khi vẫn giữ tự động bật cho các kết nối khác. Để chạy hoàn toàn các kết nối API-key mà không có hàng đợi giới hạn tốc độ, cơ chế an toàn phải được tắt trên toàn cục (`RATE_LIMIT_AUTO_ENABLE=false` hoặc `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Các đường ghi được hỗ trợ:**

- **`POST /api/rate-limits`**: Đường ghi quản lý được hỗ trợ để bật/tắt `rateLimitProtection` cho một kết nối (`{ connectionId: string, enabled: boolean }`). Gọi endpoint này với `enabled: true` sẽ bật bảo vệ tường minh; gọi với `enabled: false` sẽ gỡ bỏ bảo vệ tường minh (dù các kết nối API-key đang hoạt động vẫn được bao phủ bởi cơ chế an toàn toàn cục nếu tự động bật đang bật).
- **`PUT /api/providers/[id]`**: Cố tình **không** chấp nhận hoặc đảo `rateLimitProtection` (#11278). Việc cập nhật metadata kết nối provider qua `PUT /api/providers/[id]` sẽ không bao giờ thay đổi trạng thái bảo vệ giới hạn tốc độ đã lưu trữ.

---

## 6. Watchdog thông lượng luồng chậm (#9709)

Bộ bảo vệ tùy chọn `resilienceSettings.streamRecovery.throughputWatchdog` phát hiện một upstream vẫn đang gửi các phần dữ liệu nhưng tạo ra đầu ra của assistant thấp hơn tốc độ đầu ra hữu ích đã cấu hình. Bộ bảo vệ này được thiết kế khác biệt rõ ràng với thời gian chờ không hoạt động: heartbeat và siêu dữ liệu không đặt lại bất kỳ bộ hẹn giờ nào và không được tính là tiến trình. Nó cũng khác với thời hạn tuyệt đối của lần thử (#9153), vốn vẫn là giới hạn an toàn tuyệt đối bất kể chất lượng đầu ra.

Watchdog yêu cầu một khoảng thời gian khởi động, sau đó là một cửa sổ cuốn hoàn chỉnh, trước khi có thể hủy. Nó đếm các delta văn bản từ Chat Completions và các sự kiện đầu ra của Responses API (một đại diện byte UTF-8 thận trọng), bỏ qua các sự kiện chỉ chứa thông tin sử dụng và các sự kiện rỗng, đồng thời tạm dừng đánh giá khi các sự kiện gọi công cụ hoặc suy luận đang diễn ra. Tính năng này bị tắt theo mặc định và có thể được bật bằng `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true`
(giá trị env đó chỉ khởi tạo giá trị mặc định — một boolean
`resilienceSettings.streamRecovery.throughputWatchdog.enabled` đã lưu sẽ được ưu tiên;
xem ghi chú về thứ tự ưu tiên giữa env và dashboard ở đầu hướng dẫn này); cửa sổ, thời gian khởi động, tốc độ tối thiểu và đầu ra tối thiểu có thể đo được được giới hạn bởi lớp chuẩn hóa resilience-settings thông thường.

Khi được bật, việc hủy bởi watchdog chỉ được áp dụng cho lần thử upstream đang hoạt động. Trước khi có bất kỳ byte nào hiển thị với client, đường dẫn khôi phục sớm cho cùng tài khoản hiện có có thể mở lại lần thử. Sau khi commit, luồng sẽ không bao giờ được phát lại một cách mù quáng; chỉ hợp đồng tiếp tục giữa luồng an toàn hiện có mới có thể ghép một hậu tố. Việc hoàn tất vẫn chỉ diễn ra một lần, vì vậy việc hạch toán mức sử dụng và giải phóng semaphore không bị lặp lại.

---

## 7. Tái lập trạng thái upstream (lỗi quota bị gán sai)

**Phạm vi:** một gateway upstream báo hết quota tạm thời với HTTP status không chính xác.

**Mục đích:** điều chỉnh status gây hiểu nhầm **TRƯỚC** khi phân loại, để các thành phần downstream (engine fallback, tổng hợp combo, phản hồi gửi đến client) nhận biết đúng bản chất có thể retry của lỗi.

Một số gateway báo hiệu tình trạng hết quota TẠM THỜI bằng HTTP
status không thể retry. `agentrouter.org` trả về `403` (đôi khi là `400`) cùng
body tiếng Trung (`用户额度不足` / `额度不足`) thay vì `429` chuẩn. Các client như Claude
Code coi `403` là lỗi vĩnh viễn và hủy session; nếu không điều chỉnh,
engine fallback sẽ phân loại lỗi này thành `AUTH_ERROR` thay vì một
sự kiện quota.

**Triển khai:**

- Trình so khớp + đăng ký: `open-sse/config/upstreamStatusRestatement.ts` — một danh sách quy tắc cho mỗi nhà cung cấp (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), được khớp thông qua `applyStatusRestatement()`.
- Vị trí gọi: block `providerFailure:` trong `open-sse/handlers/chatCore.ts`
  (xung quanh dòng 3654), ngay sau khi `parseUpstreamError()` phân tích
  phản hồi upstream có HTTP status lỗi (`!providerResponse.ok`), và trước khi
  bất kỳ quá trình phân loại nào chạy, để mọi thành phần downstream đều nhận
  status đã được điều chỉnh. Các lỗi được nhúng trong stream SSE `200` đi theo
  một nhánh phân tích stream riêng ở phía sau và **hiện chưa** được hook này
  bao phủ — đây là một hạn chế đã biết, chưa cần xử lý cho misstatus của
  agentrouter (vốn xuất hiện dưới dạng HTTP status lỗi).
- Khả năng retry: `429` nằm trong `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), vì vậy lỗi đã được tái lập
  status mang theo một khoảng thời gian retry thực sự thay vì xuất hiện như
  `403` không thể phục hồi.
- `defaultRetryAfterMs` tổng hợp `60s` (`upstreamStatusRestatement.ts`)
  chỉ là giá trị mà phản hồi đã được tái lập thông báo cho **client**; bản thân
  giá trị này không phải thời lượng cooldown/lockout nội bộ của connection —
  thời lượng đó được quản lý riêng bởi cơ chế thực sự xử lý lỗi đã được tái lập
  (Connection Cooldown với exponential backoff tăng dần, §2, cơ sở là
  `3s` đối với các provider dùng API key; hoặc Model Lockout, §3, đối với các
  provider có quota theo model như agentrouter). Router có thể đủ điều kiện
  retry nội bộ sớm hơn khoảng thời gian `60s` được quảng bá cho client — đây là
  khoảng đệm có chủ đích, không phải lỗi.

Các lỗi vĩnh viễn (`无权访问模型` — không có quyền truy cập model này) của
agentrouter **KHÔNG BAO GIỜ** được tái lập status: `excludeMarkers` sẽ vô hiệu
hóa quy tắc ngay cả khi `textMarkers` khớp, vì vậy lỗi vẫn giữ nguyên status
ban đầu và không có gì retry vô hạn. Quy tắc phân loại provider tương ứng
(`agentrouter-model-access-denied` trong `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, cooldown cơ sở được khai báo là
`6h`) được `checkFallbackError` (`open-sse/services/accountFallback.ts`)
kiểm tra _trước_ khi thực hiện early-return `FORBIDDEN` chung theo category
apikey, với điều kiện `honorsRuleLockScope(provider)` (#10334 — hiện chỉ
dành riêng cho agentrouter thông qua allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` trong `providerErrorRules.ts`). Cooldown 6h
được khai báo trong quy tắc được truyền qua dưới dạng
`fallbackResult.baseCooldownMs`, nhưng vẫn đi vào path lockout theo quota
model hiện có (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, không thay đổi bởi #10334 ngoại trừ nguồn
cooldown): giá trị này bị giới hạn xuống `mlSettings.maxCooldownMs` của
operator (mặc định `1_800_000ms` / 30 phút), giống như mọi model lockout
khác, và _lý do lockout được lưu trữ_ vẫn là chuỗi hardcode có sẵn
`"forbidden"`, không phải `"auth_error"` của quy tắc — chỉ thời lượng cooldown
được tôn trọng xuyên suốt, không phải chuỗi lý do. Connection vẫn hoạt động;
các model anh em trên cùng connection không bị ảnh hưởng.

Các lỗi quota đã được tái lập (`额度不足`) đi tới một quy tắc provider trong
production (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, không tự khai báo cooldown — mặc định backoff theo tỷ lệ của
tầng persistence sẽ được áp dụng). Kể từ #10334, `scope` trên
`ProviderErrorRuleMatch` ĐƯỢC sử dụng xuyên suốt, nhưng **chỉ** đối với các
provider nằm trong allowlist `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — hiện chỉ có `"agentrouter"`, được kiểm soát thông qua
`honorsRuleLockScope()`). Đối với mọi provider khác, `scope` vẫn chỉ mang tính
thông tin, hoàn toàn giống như trước #10334.
`checkFallbackError` đưa scope của quy tắc khớp vào
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) là guard dùng chung để xác nhận rằng
`ruleScope` thực sự an toàn khi được coi là tín hiệu áp dụng trên toàn
connection và có thể tự phục hồi (scope `"connection"`, reason
`quota_exhausted`, không bao giờ là `permanent`, không bao giờ là
`creditsExhausted` — nhằm phòng vệ trước trường hợp trong tương lai một quy
tắc ghép scope `"connection"` với trạng thái tài khoản vĩnh viễn). Có hai
consumer gọi hàm này:

- **Kiên trì** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): thay vì rơi vào nhà cung cấp chuyển tiếp** mỗi mô hình** nhánh khóa (agentrouter là `passthroughModels: true` → `hasPerModelQuota()` trả về `true`), nó áp dụng một** thời gian hồi chiêu kết nối tạm thời** — `testStatus: "unavailable"` + `rateLimitedUntil`, không bao giờ có trạng thái đầu cuối (`credits_exhausted`/`banned`/`expired`) — nên kết nối sẽ tự phục hồi sau khi hết thời gian hồi chiêu thay vì yêu cầu đặt lại thông tin xác thực thủ công. Bị bỏ qua đối với các kết nối với `disableCooling: true` (#2997): việc chọn không tham gia đó cũng bỏ qua việc khóa mỗi kiểu máy, do đó kết nối vẫn có thể định tuyến được (xem phần "Chọn không tham gia làm mát mỗi kết nối" bên dưới).
- **Định tuyến kết hợp yêu cầu tương tự** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): cùng một người bảo vệ đánh dấu kết nối vào bộ `exhaustedConnections` trong bộ nhớ, có khóa `${provider}:${connectionId}`. Điều này chỉ bỏ qua mục tiêu CÙNG-YÊU CẦU còn lại mà bản thân nó đã mang `connectionId` chính xác đó trên đối tượng mục tiêu của chính nó (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` trước khi tra cứu `exhaustedConnections` ) — một kết hợp danh sách mô hình đơn giản, trong đó các mục tiêu anh em không mang `connectionId` được ghim của riêng chúng và một mục tiêu chỉ được giải quyết mỗi lần gửi từ tiêu đề `X-OmniRoute-Selected-Connection-Id` của phản hồi, không bao giờ chạm vào kết quả khớp chính đó. Đối với trường hợp phổ biến đó, biện pháp bảo vệ thực sự chống lại nhánh còn lại sử dụng lại tài khoản vừa cạn kiệt là NOT Set — này là lớp kiên trì ở trên ( `rateLimitedUntil` của kết nối hiện đang ở trong tương lai) kết hợp với cùng một bộ bảo vệ này ngăn chặn `transientRateLimitedProviders` do lỗi (xem "Thiết kế hai giai đoạn" và nhận xét mã trên nhánh `isAgentrouterConnectionQuotaScope` trong `targetExhaustion.ts`): với Set đó không được đánh dấu, `combo.ts` lực lượng cho phép (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) sẽ thực hiện `allowRateLimitedConnection` kích hoạt các nhánh còn lại của nhà cung cấp, do đó NOT bộ lọc `rateLimitedUntil` của lựa chọn thông tin xác thực (`src/sse/services/auth.ts:1238`) được tôn trọng bình thường và nhánh còn lại chọn một kết nối bộ định tuyến tác nhân khác, vẫn đủ điều kiện hoặc không thành công do không có thông tin xác thực sẵn có — nó không buộc phải quay trở lại kết nối mà nhánh này vừa nguội đi.

### Thiết kế hai giai đoạn: diễn giải lại trạng thái, sau đó phân loại

Việc diễn giải lại trạng thái (`upstreamStatusRestatement.ts`) và các quy tắc
phân loại provider (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) là hai registry riêng biệt cùng dựa trên id provider
và các dấu hiệu văn bản, nhưng chúng chạy ở những nơi khác nhau và phục vụ các
mục đích khác nhau: việc diễn giải lại viết lại HTTP status sớm trong `chatCore.ts`;
các quy tắc phân loại chọn `reason` dự phòng và khóa `scope`
(`model` / `provider` / `connection`) bên trong `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Các quy tắc phân loại chỉ nhìn thấy **toàn bộ văn bản** lỗi (cần thiết để khớp
các dấu hiệu trong body như `额度不足`) đối với các provider được liệt kê trong
allowlist `FULL_TEXT_RULE_PROVIDERS` trong `providerErrorRules.ts` — hiện tại chỉ có
`"agentrouter"`. Với mọi provider **tích hợp sẵn trong catalog** khác,
`checkFallbackError` chỉ truyền cho `getProviderErrorRuleMatch` lỗi có cấu trúc
(`{code, type}`), đủ cho các quy tắc dựa trên header/status/code nhưng không nhìn thấy
các dấu hiệu trong phần văn bản của body. Helper `resolveRuleMatchBody()` thực hiện
việc lựa chọn này: toàn bộ văn bản lỗi đối với provider trong allowlist, còn đối với
các provider khác thì dùng lỗi có cấu trúc. Việc thêm một provider **tích hợp sẵn**
vào `FULL_TEXT_RULE_PROVIDERS` là một opt-in rõ ràng theo từng provider — cơ chế này
tồn tại để đường dẫn mặc định cho mọi provider không có trong danh sách vẫn được giữ
nguyên từng byte.

`scope` của một quy tắc (`model` / `provider` / `connection`) là một opt-in riêng
biệt với `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` chỉ hiển thị nó dưới dạng
`fallbackResult.ruleScope`, và các consumer phía sau chỉ thực sự tuân theo nó như
bất kỳ thứ gì khác ngoài nhãn mang tính thông tin đối với các provider nằm trong
allowlist `HONORS_RULE_LOCK_SCOPE_PROVIDERS` trong cùng tệp (được kiểm soát thông qua
`honorsRuleLockScope()` — hiện nay chỉ có `"agentrouter"`). Xem "Lỗi hạn mức đã được
diễn giải lại" ở trên để biết một kết quả khớp `scope: "connection"` thực sự thực hiện
điều gì sau khi provider nằm trong allowlist đó.

**#11104 — các quy tắc do operator khai báo bỏ qua cả hai allowlist.** Operator có thể
khai báo một quy tắc theo từng provider trong thời gian chạy thông qua
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
mà không cần chỉnh sửa tệp này. Việc buộc một quy tắc của operator phải qua
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — các allowlist được
thiết kế để bảo vệ hành vi **mặc định** của các quy tắc catalog tích hợp sẵn — sẽ
khiến cơ chế settings trở nên vô hiệu đối với mọi provider ngoại trừ những provider
đã được liệt kê ở đó, vì việc khai báo quy tắc vốn đã là opt-in rõ ràng của operator.
Cả `resolveRuleMatchBody()` và `honorsRuleLockScope()` đều kiểm tra
`hasOperatorRuleForProvider()` trước: provider có quy tắc của operator sẽ nhận văn bản
lỗi thô và `scope` đã khai báo sẽ được tôn trọng, bất kể provider đó có xuất hiện trong
một trong hai allowlist hay không.

**Các quy tắc do operator khai báo** (`OperatorProviderErrorRule`): mỗi quy tắc có
`status` tùy chọn và `match` tùy chọn (một chuỗi con đơn giản, không phân biệt hoa
thường của văn bản lỗi, không bao giờ là RegExp, nên không thể gây ra ReDoS), đồng thời
phải thiết lập ít nhất một trong hai trường này. Khi cả hai được thiết lập, chúng được
kết hợp bằng AND; trường bị bỏ qua sẽ khớp với mọi giá trị, vì vậy
`{match: "insufficient_quota"}` sẽ khớp với mọi status chứa mã đó. Quy tắc đầu tiên
khớp sẽ được chọn. `cooldownMs` chấp nhận tối đa 30 ngày; tổng số quy tắc tối đa là 50.

**Mặc định tổng quát** (`settings.providerErrorDefaults`, tùy chọn bật, được thiết lập thông qua
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
với `cooldownMs` từ 1 phút đến 30 ngày. Mặc định chỉ được áp dụng khi không có quy tắc
operator nào và cũng không có quy tắc catalog tích hợp nào khớp, đồng thời chỉ áp dụng cho
các lỗi 402, 403, 408, 429 và 5xx. Các lỗi về hình dạng request (400, 404, 409, 413, 422)
và lỗi 401 không kèm thông tin khác vẫn giữ cách xử lý riêng. Khi không có `reason` tường
minh, lý do được lấy từ status, giống như cách `classifyError` thực hiện. Việc khai báo một
mặc định được tính là một quy tắc operator đối với `hasOperatorRuleForProvider()`, vì vậy
`scope` của nó (mặc định là `"connection"`) sẽ được tôn trọng. Thời gian cooldown hiệu lực
của một mặc định là giá trị dài hơn giữa `cooldownMs` của nó và gợi ý retry riêng của
provider (`Retry-After`, `x-ratelimit-reset` hoặc gợi ý reset trong body, cùng gợi ý mà engine
tôn trọng khi bật cài đặt connection-cooldown "use upstream retry hints"), do đó một mặc
định có thể kéo dài một gợi ý upstream ngắn nhưng không bao giờ rút ngắn một thời điểm reset
thực tế. Một quy tắc operator tường minh giữ nguyên `cooldownMs` chính xác của nó. Cả quy tắc
lẫn mặc định đều không bỏ qua các guard connection-cooldown trong `markAccountUnavailable`:
một cooldown đang hoạt động và dài hơn không bao giờ bị rút ngắn, đồng thời status terminal
không bao giờ bị ghi đè. Các bộ phát hiện văn bản tích hợp chạy sớm hơn trong
`checkFallbackError` (hết credits, hết quota hằng ngày, tài khoản bị vô hiệu hóa) vẫn được ưu
tiên đối với các cụm từ tương ứng của chúng.

**Khoảng thiếu đã biết — `providerRuleRegistry` không bao giờ được tham chiếu cho HTTP 400.**
Nhánh `BAD_REQUEST` của `checkFallbackError` phân loại status 400 hoàn toàn thông qua các
mảng pattern riêng của nó (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, v.v. trong `accountFallback.ts`) và trả về trước khi đến được
nhánh `configuredRule`/`getProviderErrorRuleMatch` ở phía trên. Một quy tắc catalog tích hợp
(hoặc quy tắc operator) có `status: 400` là hợp lệ về cú pháp nhưng sẽ không bao giờ được
kích hoạt. Hiện tại không có quy tắc nào nhắm đến 400, nên production không bị ảnh hưởng —
nhưng một quy tắc 400 trong tương lai trước tiên cần chạm vào nhánh này; đây là thay đổi lớn
hơn việc thêm một quy tắc vì nó sẽ phân loại lại 400 cho mọi provider vốn đã dựa vào hành vi
mảng pattern, và nằm ngoài phạm vi của việc thêm quy tắc cho một provider.

### Thêm một gateway khai báo sai quota

1. Đăng ký một mảng quy tắc trong `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Giữ `textMarkers`
   riêng theo provider; không bao giờ dùng lại các cụm từ tiếng Anh chung có thể xung đột với
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Tùy chọn đăng ký các quy tắc phân loại trong
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) để chọn phạm vi khóa phù
   hợp (`connection` cho quota trên toàn tài khoản, `model` cho lỗi trên từng model). Bước này
   chỉ có hiệu lực trong production đối với các provider mà quy tắc cần toàn bộ văn bản lỗi
   (marker trong body): thêm id của provider vào `FULL_TEXT_RULE_PROVIDERS` trong cùng tệp —
   nếu không, `checkFallbackError` chỉ truyền cho quy tắc lỗi có cấu trúc
   `{code, type}`, và quy tắc dựa trên văn bản body sẽ không bao giờ khớp với traffic thực tế.
   Các quy tắc chỉ khớp theo `status`/`headers` (như của Opencode hoặc Minimax) không cần bật
   tùy chọn này. Ngoài ra, nếu quy tắc khai báo `scope: "connection"` và mục đích là cooldown
   thực sự trên toàn connection kèm bỏ qua combo trong cùng request (không chỉ là nhãn thông
   tin), hãy thêm id của provider vào `HONORS_RULE_LOCK_SCOPE_PROVIDERS` trong cùng tệp —
   đây là phần kiểm soát việc tiêu thụ theo kiểu `isAgentrouterConnectionQuotaScope()` trong
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) và
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); nếu không, `scope`
   vẫn được truyền qua `fallbackResult.ruleScope` nhưng không có thành phần nào hành động
   theo nó.
3. Thêm các unit test mô phỏng theo
   `tests/unit/upstream-status-restatement.test.ts`
   và `tests/unit/agentrouter-error-rules.test.ts` (bao gồm các guard
   not-permanent / not-creditsExhausted, và — nếu provider cần allowlist — một test xác nhận
   `resolveRuleMatchBody()` chỉ trả về toàn bộ văn bản cho provider đó).

Không cần thay đổi `chatCore.ts`, `classifyError` hoặc combo.

#### Khóa xô đi ra (#10880)

Các nhà cung cấp trong `EGRESS_BUCKETED_LOCK_PROVIDERS` (họ mã mở) được coi là thượng nguồn được phân loại trong nhóm IP (cấp miễn phí mã mở được phân loại theo IP, không phải được phân loại theo tài khoản — hãy xem #9611): a status-429 được phân loại `quota_exhausted`** hoặc** `rate_limit_exceeded` hạ nhiệt mọi kết nối trong danh sách cho phép của gia đình có IP đầu ra được biết gần đây nhất khớp với kết nối bị lỗi, trước khi vòng xoay có thể thử chúng — tránh các cuộc gọi ngược dòng được đảm bảo N-1 không thành công (hình dạng giống như #10460/#10525). `rate_limit_exceeded` được đưa vào một cách có chủ ý: trên đường dẫn `markAccountUnavailable` các quy tắc dành riêng cho mã mở không bao giờ khớp (không có headers/body được giao cho `checkFallbackError`, mã mở không có trong `FULL_TEXT_RULE_PROVIDERS`), do đó, 429 có nội dung mang văn bản hạn ngạch đăng ký ("đã đạt đến giới hạn sử dụng hàng tháng") được phân loại `quota_exhausted` theo dự phòng văn bản hạn ngạch (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; thời gian hồi chiêu 1h) trước khi quy tắc `status_429` đạt đến — trong khi quy tắc không có hạn ngạch 429 (đơn giản giới hạn tốc độ) phân loại thông qua quy tắc `status_429` là `rate_limit_exceeded` và vẫn hạ nhiệt họ IP. Đối với nhà cung cấp có trong danh sách cho phép, giới hạn tốc độ nhóm IP có cùng tín hiệu với hạn mức đã hết. Giới hạn trung thực:

- **nỗ lực tốt nhất** : khóa giải quyết `egress_ip` được biết đến lần cuối của kết nối từ `proxy_logs` (cửa sổ 24h, đồng bộ, không có bộ đệm). Bộ nhớ đệm nguội (egress IP chưa bao giờ được thăm dò) hoặc không có hàng → kết nối bị lỗi vẫn được nhánh làm mát (được ghi như ngày hôm nay), chỉ có điều không có anh chị em nào bị khóa.
- **Không bao giờ thiết bị đầu cuối** : thời gian hồi chiêu là khoảng thời gian gia hạn hạn ngạch (`testStatus: "unavailable"`); trạng thái cố định không bao giờ được lấy từ tín hiệu cấp IP. kết nối `disableCooling` bỏ qua nhánh hoàn toàn.
- **Khóa các thay đổi về mức độ chi tiết của nhóm có trong danh sách cho phép** : đây là một sự thay đổi phạm vi, không chỉ là tối ưu hóa anh chị em. opencode là nhà cung cấp `passthroughModels`, vì vậy trước chi nhánh này, 429 đã tạo ra khóa cho mỗi MODEL; giờ đây nó tạo ra thời gian hồi chiêu kết nối — bao gồm cả việc một nhà điều hành chạy một kết nối duy nhất không có anh chị em nào cả. Đó là mức độ chi tiết mà bảng quy tắc mã mở đã tuyên bố là đúng (`scope: "connection"`, `providerErrorRules.ts`), cho đến nay chưa bao giờ được tôn trọng vì mã mở không có trong `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Nhánh ghi chính thời gian hồi chiêu + `backoffLevel` của kết nối không thành công, phản chiếu nhánh bộ định tuyến tác nhân trong phạm vi kết nối và trả về — khối trên mỗi mô hình và đường dẫn chung bên dưới không bao giờ đạt được.
- **Đã bao gồm combo** : giống như nhánh bộ định tuyến tác nhân, phạm vi cố tình bỏ qua việc hạ cấp `persistUnavailableState`/`isCombo` mà lệnh gọi kết hợp áp dụng cho 429. Khóa trên mỗi mô hình không phải là dạng yếu hơn của phạm vi này, đó là đơn vị sai: nó không nói gì về việc cạn kiệt IP, do đó, vòng quay kết hợp sẽ tiếp tục ghi một cuộc gọi được đảm bảo không thành công cho mỗi anh chị em.
- **An toàn anh chị em** : anh chị em đã kết thúc (banned/credits_exhausted) hoặc đã ở thời gian hồi chiêu lâu hơn sẽ không bao giờ bị ghi đè.
- **Danh sách cho phép độc quyền** : mở rộng `EGRESS_BUCKETED_LOCK_PROVIDERS` là quyết định rõ ràng của chủ sở hữu; không có hệ thống dây chung (mẫu #10334/#10419). Truy vấn anh chị em liên kết cùng danh sách cho phép đó thay vì lặp lại nó dưới dạng chữ SQL, do đó, việc mở rộng nó chỉ là thay đổi một dòng.
- **Xoay IP đầu ra, cả hai hướng** : cửa sổ tra cứu (24h) rộng hơn nhiều so với bộ nhớ đệm egress-IP TTL (5 phút), vì vậy " IP được biết đến lần cuối " là lịch sử, không phải trạng thái hiện tại. If a connection's proxy rotated within the window the lock may **miss** a genuinely shared IP (the recorded IP is the new, unexhausted one) — and symmetrically it may **cool a sibling that has since rotated away** from the exhausted IP. Trường hợp thứ hai khiến anh chị em đó mất một khoảng thời gian hồi chiêu; cả hai đều được chấp nhận giới hạn nỗ lực tốt nhất của việc tra cứu dựa trên lịch sử.
- **Trị giá** : hai lần quét giới hạn của `proxy_logs` (được lọc qua cửa sổ `idx_pl_timestamp`), chỉ ở tần số 429. Không có chỉ mục mới (di chuyển 134 YAGNI). Được đo trên bản sao DB lưu lượng truy cập thực có kích thước vừa phải; một phiên bản có thông lượng cao sẽ giữ được nhiều hàng hơn trong cùng một cửa sổ theo tỷ lệ tương ứng.

---

## Các tính năng phục hồi khác

- **22 chiến lược định tuyến** (ưu tiên, có trọng số, quay vòng, chuyển tiếp ngữ cảnh, điền trước, p2c, ngẫu nhiên, ít được sử dụng nhất, tối ưu hóa chi phí, nhận biết lại, cửa sổ đặt lại, hết hạn trước, khoảng trống, trọng số hạn ngạch, ngẫu nhiên nghiêm ngặt, tự động, lkgp, tối ưu hóa theo ngữ cảnh, tối ưu hóa bộ đệm, tổng hợp, đường ống, jev) — xem [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Định tuyến nhận biết lại** (v3.8.0) — ưu tiên các kết nối theo thời gian đặt lại hạn ngạch.
- **Suy thoái chế độ nền** — một yêu cầu Responses API đi qua phần Hoàn thành trò chuyện sẽ mất `background: true` và hoàn thành một cách đồng bộ, kèm theo cảnh báo trong nhật ký. Các nhà cung cấp sử dụng Responses API trực tiếp chưa hỗ trợ nó: xem [Khắc phục sự cố](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Phát hiện giới hạn công cụ động** — hỗ trợ các nhà cung cấp khi đạt đến giới hạn số lượng công cụ.
- **Dự phòng khẩn cấp** — được điều khiển bởi `OMNIROUTE_EMERGENCY_FALLBACK`; người vận hành có thể ghi đè nó từ trang Cờ tính năng mà không cần khởi động lại. Mục tiêu kết hợp và thăm dò tự động (kiểm tra tài khoản trên trang tổng quan, kiểm tra trực tiếp kết hợp, đánh giá) không bao giờ thực hiện, do đó, kiểm tra sẽ báo cáo lỗi của chính tài khoản được kiểm tra.

---

## Khi bản thân OmniRoute không thể truy cập được

Bộ ngắt mạch của nhà cung cấp, thời gian hồi chiêu kết nối và khóa mô hình đều chạy bên trong cổng. Nếu máy khách không thể truy cập vào cổng, nó sẽ gặp lỗi kết nối. OmniRoute không thể chặn được thất bại đó. Máy khách quyết định có thử lại hay không và hiển thị thông báo nào.

OmniRoute thất bại nhanh chóng và không có dự phòng tự động phía khách hàng. Gửi yêu cầu thẳng đến nhà cung cấp trong khi cổng ngừng hoạt động sẽ bỏ qua ngân sách, chính sách chính, biện pháp bảo vệ và nhật ký yêu cầu, đồng thời sẽ lập hóa đơn cho tài khoản nhà cung cấp của chính người dùng mà không cần thông báo trước. Để sử dụng ứng dụng khách không có OmniRoute, hãy chuyển đổi nó một cách rõ ràng:

- `omniroute config disconnect claude` (hoặc `codex`) hướng khách hàng quay lại nhà cung cấp của chính họ. Nó hoạt động với cổng đã dừng: nó chỉ chỉnh sửa tệp cấu hình của máy khách và sử dụng lại các bản sao lưu trong `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (hoặc `codex`) trỏ máy khách trở lại OmniRoute với các cài đặt được lưu trong khi nó được kết nối.

- `GET /api/health` kiểm tra tính sống động mà không cần xác thực.
- `GET /api/health/ping` kiểm tra tính sẵn sàng, bao gồm cả việc cơ sở dữ liệu có phản hồi hay không.
- `GET /api/monitoring/health` cung cấp cho người gọi được xác thực cái nhìn tổng quan hơn về sức khỏe.
- `omniroute launch <tool>` thăm dò `/api/monitoring/health` trước khi khởi động máy khách. Nó có thể tự động khởi động một cổng cục bộ. Với `--no-start`, một cổng không thể truy cập sẽ dẫn đến `GatewayUnreachable` và mã thoát `69`.

Để ngắt kết nối máy khách khỏi OmniRoute, hãy làm theo [Hoàn nguyên cấu hình máy khách](../guides/UNINSTALL.md#revert-client-configuration).

---

## Gỡ lỗi

- Combo weighted trả về `503 all_targets_cooling_down` (`Retry-After` được thiết lập, `diagnostics.excluded` liệt kê mọi target với `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool đã được cấu hình và kết nối, chỉ là mọi target đều đang bị loại trừ bởi một bộ đếm thời gian resilience; cảnh báo `[COMBO] Weighted selection: every target excluded before dispatch — …` nêu rõ các lý do và số giây còn lại. Một lỗi `404 no_executable_targets` từ cùng combo đó nghĩa là không có bộ đếm thời gian resilience nào liên quan (không có gì để chạy, hoặc mọi tài khoản đều không vượt qua được bài kiểm tra khả dụng). Được xây dựng trong `open-sse/services/combo/pinRecovery.ts` từ các loại trừ thu thập được trong `targetResolution.ts`.
- Mọi key của một provider đều bị bỏ qua → kiểm tra cả trạng thái circuit breaker LẪN `rateLimitedUntil`/`testStatus` của từng kết nối.
- Provider bị loại trừ vĩnh viễn sau cửa sổ reset → code đang đọc `state` thô thay vì `getStatus()`/`canExecute()`.
- Một key lỗi, các key khác vẫn hoạt động → ưu tiên connection cooldown hơn circuit breaker.
- Chỉ một model lỗi → ưu tiên model lockout hơn connection cooldown.
- Trạng thái lẽ ra phải tự phục hồi nhưng không → kiểm tra timestamp ở tương lai + đường đọc làm mới trạng thái đã hết hạn. Các trạng thái vĩnh viễn yêu cầu thay đổi thủ công.

---

## Đã xác nhận không có mẫu

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` bị tắt theo mặc định và có thể được bật mà không cần khởi động lại. Nó áp dụng cho các kết nối OpenAI một khóa, liên tục và các kết nối tương thích với điểm cuối Phản hồi hoặc hoàn thành trò chuyện ngược dòng có thể xác minh được. HTTP 404 rõ ràng phải xác định mô hình chính xác được gửi lên thượng nguồn. Hai yêu cầu độc lập trong vòng 24 giờ xác nhận sự vắng mặt của kết nối, bản sửa đổi, điểm cuối và mô hình đó. Xác nhận hết hạn sau 30 ngày kể từ lần quan sát thứ hai. Một phản hồi thành công được chấp nhận cho cùng một phạm vi sẽ xóa nó và các thay đổi về thông tin xác thực hoặc điểm cuối sẽ cung cấp cho kết nối đã cập nhật một bản sửa đổi mới. Các đầu dò vẫn có thể kiểm tra mô hình và các lỗi của chúng không góp phần xác nhận.

Định tuyến bỏ qua các mục tiêu đã xác nhận và vẫn có thể chọn mục tiêu kết nối hoặc kết hợp khác. Nếu không có mục tiêu nào đủ điều kiện vì đã xác nhận vắng mặt, trò chuyện trực tiếp sẽ trả về `404 model_not_found`. Hết hạn không bao giờ cung cấp `Retry-After` cho khách hàng. Khả năng hiển thị danh mục và thời gian hồi chiêu thông thường được quản lý riêng.

<a id="runtime-state--agent-quick-reference"></a>

## Tham khảo nhanh về trạng thái thời gian chạy của đại lý —

> Đã chuyển nguyên văn từ `AGENTS.md` → "Trạng thái thời gian chạy khả năng phục hồi" (PR #12743) để hướng dẫn đại lý vẫn ở trong ngân sách ngữ cảnh 40k. Đó là cái nhìn cô đọng, hướng về tác nhân của các phần trên; các phần được đánh số vẫn là tài liệu tham khảo đầy đủ.

OmniRoute có ba cơ chế lỗi tạm thời có liên quan nhưng khác biệt. Giữ phạm vi của chúng riêng biệt khi gỡ lỗi hành vi định tuyến. Xem [sơ đồ khả năng phục hồi 3 lớp](../diagrams/exported/resilience-3layers.svg) (nguồn: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) để có bản đồ tổng quát.

### Bộ ngắt mạch của nhà cung cấp

**Phạm vi** : toàn bộ nhà cung cấp, ví dụ `glm`, `openai`, `anthropic`.

**Mục đích** : dừng gửi lưu lượng truy cập đến một nhà cung cấp liên tục bị lỗi ở cấp độ upstream/service, để một nhà cung cấp không tốt sẽ không làm chậm mọi yêu cầu.

**Thực hiện** :

- Lớp cốt lõi: `src/shared/utils/circuitBreaker.ts`
- Trò chuyện gate/execution nối dây: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Trạng thái thời gian chạy API: `src/app/api/monitoring/health/route.ts`
- Trình bao bọc được chia sẻ: `open-sse/services/accountFallback.ts`
- Bảng trạng thái bền vững: `domain_circuit_breakers`

**tiểu bang** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: cho phép lưu lượng truy cập bình thường.
- `DEGRADED`: lỗi — của dải cảnh báo sớm đã vượt qua ngưỡng xuống cấp nhưng chưa đến ngưỡng ngắt; giao thông vẫn lưu thông, bảng điều khiển hiển thị cảnh báo. Kiểm tra kết nối hợp lệ hoặc một cửa sổ yên tĩnh không có lỗi mới sẽ trả về `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` có cửa sổ).
- `OPEN`: nhà cung cấp tạm thời bị chặn; người gọi nhận được phản hồi mở mạch của nhà cung cấp hoặc chuyển hướng định tuyến kết hợp sang mục tiêu khác.
- `HALF_OPEN`: hết thời gian thiết lập lại; cho phép yêu cầu thăm dò. Thành công đóng cầu dao lại, thất bại lại mở nó ra.

**Mặc định** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, được tiêu thụ qua `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` trong `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` trong `src/sse/handlers/chatHelpers.ts`). Bộ ngắt toàn bộ nhà cung cấp chạy trên `circuitBreakerThreshold` / `circuitBreakerReset`:

| Hồ sơ    | xuống cấp ở | mở tại (`circuitBreakerThreshold`) | đặt lại (`circuitBreakerReset`) |
| -------- | ----------: | ---------------------------------: | ------------------------------: |
| OAuth    |         `5` |                                `8` |                           `60s` |
| phím API |         `7` |                               `12` |                           `30s` |

Cấu hình `local` (`2` thất bại / `15s`) cũng tồn tại trong `PROVIDER_PROFILES`, nhưng nó không được kết nối với bộ ngắt: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) chỉ chấp nhận `oauth` hoặc `apikey` và `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) trả về một trong hai (nhà cung cấp chưa đăng ký nhận được `apikey`).

`PROVIDER_PROFILES` cũng định nghĩa `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) và `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, trong đó các giá trị cục bộ trơ vì lý do tương tự như trên: những giá trị này cung cấp năng lượng cho** cổng cửa sổ của thời gian hồi chiêu Nhà cung cấp toàn cầu chọn tham gia** (`PROVIDER_COOLDOWN_ENABLED`, tắt mặc định) — một mục nhập cấp nhà cung cấp trong `open-sse/services/providerCooldownTracker.ts` chỉ được tính là làm mát sau khi `providerFailureThreshold` gặp lỗi bên trong `providerFailureWindowMs` và sau đó làm mát cho `providerCooldownMs`. Chúng là NOT ngưỡng của bộ ngắt trực tiếp — không điều chỉnh chúng theo hành vi của bộ ngắt trực tiếp. Mọi giá trị mặc định đều có thể được ghi đè thông qua các vars `OMNIROUTE_PROVIDER_BREAKER_*` và `OMNIROUTE_CIRCUIT_BREAKER_*` env; bảng tham chiếu chính xác về thời gian chạy nằm trong `docs/architecture/RESILIENCE_GUIDE.md`.

Chỉ các trạng thái lỗi ở cấp nhà cung cấp mới có thể ngắt bộ ngắt nhà cung cấp:

```ts
(408, 500, 502, 503, 504);
```

Không ngắt toàn bộ bộ ngắt của nhà cung cấp đối với các lỗi account/key/model thông thường như hầu hết các trường hợp `401`, `403` hoặc `429`. Chúng thường thuộc về thời gian hồi chiêu kết nối hoặc khóa mô hình. Nhà cung cấp khóa API chung `403` phải có thể phục hồi được trừ khi nó được phân loại là lỗi provider/account đầu cuối.

Bộ ngắt sử dụng tính năng phục hồi lười biếng, không phải bộ đếm thời gian nền. Khi `OPEN` hết hạn, các lần đọc như `getStatus()`, `canExecute()` và `getRetryAfterMs()` sẽ làm mới trạng thái thành `HALF_OPEN`, do đó, bảng điều khiển và trình tạo kết hợp ứng viên sẽ không tiếp tục loại trừ nhà cung cấp đã hết hạn mãi mãi.

### Thời gian hồi chiêu kết nối

**Phạm vi** : một nhà cung cấp connection/account/key.

**Mục đích** : tạm thời bỏ qua một key/account xấu trong khi cho phép các kết nối khác của cùng một nhà cung cấp tiếp tục phân phát yêu cầu.

**Thực hiện** :

- đường dẫn Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Tài khoản selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Tính toán thời gian hồi chiêu: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Cài đặt: `src/lib/resilience/settings.ts`

Các trường quan trọng trên kết nối nhà cung cấp:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Trong quá trình chọn tài khoản, kết nối bị bỏ qua trong khi:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Thời gian hồi chiêu cũng rất lười: khi `rateLimitedUntil` ở trong quá khứ, kết nối sẽ đủ điều kiện trở lại. Khi sử dụng thành công, `clearAccountError()` sẽ xóa `testStatus`, `rateLimitedUntil`, các trường lỗi và `backoffLevel`.

Hành vi hồi chiêu kết nối mặc định:

- Thời gian hồi chiêu cơ bản của OAuth : `5s`.
- Thời gian hồi chiêu cơ sở của khóa API: `3s`.
- Khóa API `429` nên ưu tiên gợi ý thử lại ngược dòng (`Retry-After`, đặt lại tiêu đề hoặc văn bản đặt lại có thể phân tích cú pháp) khi có sẵn.
- Các lỗi có thể phục hồi lặp đi lặp lại sử dụng thời gian chờ theo cấp số nhân:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Bộ phận bảo vệ chống sấm sét ngăn chặn các lỗi đồng thời trên cùng một kết nối liên tục kéo dài thời gian hồi chiêu hoặc `backoffLevel` tăng gấp đôi.

Trạng thái cuối không phải là thời gian hồi chiêu. `banned`, `expired` (chỉ trở thành thiết bị đầu cuối sau khi N lần thử lại giới hạn thông qua `EXPIRED_RETRY_MAX`) và `credits_exhausted` dự định sẽ không khả dụng cho đến khi credentials/settings thay đổi hoặc người vận hành đặt lại chúng. Không ghi đè trạng thái đầu cuối bằng trạng thái hồi chiêu tạm thời.

### Khóa mẫu

**Phạm vi** : nhà cung cấp mô hình + kết nối +.

**Mục đích** : tránh vô hiệu hóa toàn bộ kết nối khi chỉ có một kiểu máy không khả dụng hoặc bị giới hạn hạn ngạch cho kết nối đó.

Ví dụ:

- Nhà cung cấp hạn ngạch cho mỗi mô hình trả về `429`.
- Các nhà cung cấp địa phương trả lại `404` cho một mô hình bị thiếu.
- Lỗi cấp phép mode/model dành riêng cho nhà cung cấp, chẳng hạn như các chế độ Grok đã chọn.

Khóa mô hình tồn tại trong `open-sse/services/accountFallback.ts` và cho phép kết nối tương tự tiếp tục phục vụ các mô hình khác.

### Hướng dẫn gỡ lỗi

- Nếu tất cả các khóa của một nhà cung cấp bị bỏ qua, hãy kiểm tra cả trạng thái ngắt của nhà cung cấp và `rateLimitedUntil`/`testStatus` của mỗi kết nối.
- Nếu nhà cung cấp bị loại trừ vĩnh viễn sau khoảng thời gian đặt lại, hãy kiểm tra xem mã có đang đọc `state` thô thay vì sử dụng `getStatus()`/`canExecute()` hay không.
- Nếu một khóa nhà cung cấp bị lỗi nhưng các khóa khác vẫn hoạt động, hãy ưu tiên thời gian chờ kết nối hơn là ngắt kết nối.
- Nếu chỉ có một mô hình bị lỗi, hãy ưu tiên khóa mô hình hơn là thời gian chờ kết nối.
- Nếu một trạng thái tự phục hồi thì trạng thái đó sẽ có thời gian chờ timestamp/reset trong tương lai và đường dẫn đọc làm mới trạng thái đã hết hạn. Trạng thái cố định yêu cầu thay đổi thông tin xác thực hoặc cấu hình thủ công.

---

## TLS Fingerprinting & Stealth

Tính năng stealth theo từng provider (JA3/JA4, CCH, obfuscation) được tài liệu riêng — xem `docs/security/STEALTH_GUIDE.md` (git; không được biên dịch vào `/docs`).

---

## Kiểm thử khả năng phục hồi (Phase 8 · Block C)

Ngoài các unit test cho logic phục hồi, có ba bài test vận hành runtime dưới
các điều kiện lỗi/áp lực thực tế (tất cả đều là integration/nightly — không bài nào chặn PR):

| Test        | Nội dung                                                                                                                                                             | Chạy                                     |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Node fake-upstream chèn độ trễ/reset/timeout/503 thực; xác nhận rằng circuit breaker mở/phục hồi và `checkFallbackError` phân loại 503 là fallback có thể khôi phục. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 stream trên mỗi `createSSEStream` với `--expose-gc`; thất bại nếu heap tăng vượt ngưỡng trần (OOM guard #3069).                                                 | `npm run test:heap`                      |
| k6 soak     | Tải liên tục vào `/api/monitoring/health`; ngưỡng p95/tỉ lệ lỗi.                                                                                                     | `k6 run tests/load/k6-soak.js` (nightly) |

Được điều phối bởi `.github/workflows/nightly-resilience.yml` (cron + dispatch). Trong
`test:integration` mặc định, chaos và heap sẽ tự bỏ qua (khi không có `RUN_CHAOS_INT`/`--expose-gc`).

---

## Xem thêm

- [Hướng dẫn Kiến trúc](./ARCHITECTURE.md) — Kiến trúc hệ thống và cơ chế bên trong
- [Hướng dẫn Người dùng](../guides/USER_GUIDE.md) — Providers, combo, tích hợp CLI
- [Engine Auto-Combo](../routing/AUTO-COMBO.md) — Chấm điểm 16 yếu tố, các mode pack
