# Guardrails (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Nguồn của sự thật:** `src/lib/guardrails/`

Các lan can thực thi các chuyển đổi về an toàn, chính sách và nội dung ở ranh giới giữa OmniRoute và các nhà cung cấp thượng nguồn. Mỗi lan can có thể kiểm tra (và tùy ý từ chối, chuyển đổi hoặc chú thích) tải trọng yêu cầu (`preCall`) và phản hồi ngược dòng (`postCall`).

Hệ thống là** mở không thành công** : nếu một lan can bị trục trặc trong khi thực thi, cơ quan đăng ký sẽ ghi lại lỗi và tiếp tục với lan can tiếp theo thay vì thực hiện yêu cầu. Chặn là một quyết định rõ ràng (`block: true`), không bao giờ là tai nạn. Một ngoại lệ là một yêu cầu bị hủy bỏ: khi `signal` của người gọi bị hủy bỏ, một lan can ném sẽ từ chối việc chạy móc thay vì bị bỏ qua.

Những cái móc làm** không** chạy trên mọi tuyến đường hoặc mọi phản hồi. Đọc [phạm vi bảo hiểm và giới hạn](#coverage-and-limits) trước khi dựa vào lan can làm biện pháp kiểm soát an ninh.

## Lan can tích hợp

Cơ quan đăng ký tự động tải các lan can này theo thứ tự ưu tiên khi nhập (xem `registry.ts` → `registerDefaultGuardrails()`):

| Sự ưu tiên | Tên                 | (Các) giai đoạn | Tài liệu                  |
| ---------- | ------------------- | --------------- | ------------------------- |
| `1`        | `agent-guard`       | `preCall`       | `agentGuard/guardrail.ts` |
| `5`        | `vision-bridge`     | `preCall`       | `visionBridge.ts`         |
| `6`        | `audio-bridge`      | `preCall`       | `audioBridge.ts`          |
| `7`        | `video-bridge`      | `preCall`       | `videoBridge.ts`          |
| `10`       | `pii-masker`        | `pre` + `post`  | `piiMasker.ts`            |
| `20`       | `prompt-injection`  | `preCall`       | `promptInjection.ts`      |
| `95`       | `credential-masker` | `pre` + `post`  | `credentialMasker.ts`     |

Số ưu tiên thấp hơn chạy** Đầu tiên** .

### Cầu tầm nhìn (`visionBridge.ts`) — Cầu phương thức PR-1

Mô hình cơ sở GLM 5.3 và `glm-5.3-{low,high,max}` có siêu dữ liệu `supportsVision:false` registry/spec rõ ràng. Các biến thể GLM 5.3 Flash vẫn là mô hình có tầm nhìn gốc. Tuyến đường `/v1/messages` của Claude Code đi vào chuỗi lan can bảo vệ trước cuộc gọi `handleChat` được chia sẻ** trước** Bản dịch Claude-to-OpenAI; Các hình ảnh kết quả của công cụ `Read` lồng nhau phải được mô tả hoặc xử lý trước khi bản dịch đó chuyển chúng thành nội dung OpenAI `image_url` (#17069).

Chặn các yêu cầu mang hình ảnh nhằm mục đích** mô hình không có tầm nhìn** và định tuyến lại toàn bộ yêu cầu đến một mô hình có khả năng hiển thị hoặc thay thế các phần hình ảnh bằng mô tả văn bản do mô hình tầm nhìn có thể định cấu hình tạo ra trước lệnh gọi ngược dòng. Điều này cho phép các nhà cung cấp chỉ có văn bản xử lý tải trọng đa phương thức một cách minh bạch.

Chảy:

1. Bỏ qua nếu mô hình mục tiêu đã hỗ trợ tầm nhìn (trừ khi nó xuất hiện trong danh sách cầu nối bắt buộc `isVisionBridgeForcedModel`).
2. Trích xuất các phần hình ảnh thông qua `extractImageParts(messages)` (`visionBridgeHelpers.ts`), ủy quyền cho** máy dò phương tiện thống nhất** `detectMediaParts()` trong `open-sse/utils/mediaParts.ts` — nguồn sự thật duy nhất được chia sẻ với bộ lọc tương thích kết hợp. Việc trích xuất được đưa vào danh sách cho phép đối với các hình dạng mà `replaceImageParts` có thể ghép lại (hợp đồng thay thế ↔ trích xuất): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` và Responses API `input_image`. Các hình ảnh phù hợp được lồng bên trong Claude Code `tool_result.content` và đầu ra của công cụ Phản hồi cũng được trích xuất và thay thế tại đường dẫn ban đầu của chúng; các hình dạng chỉ có chỉ báo là vật liệu lọc kết hợp và không được trích xuất. Bỏ qua nếu không tìm thấy.
3. Giải quyết cấu hình thời gian chạy thông qua `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): các phím cài đặt `modalityBridge*` mới giành chiến thắng; khóa `visionBridge*` kế thừa vẫn là một** dự phòng một chu kỳ** (cửa sổ quay lui). Bỏ qua trước bất kỳ quá trình truyền tải phương tiện nào khi cầu nối bị vô hiệu hóa.
4. Tuyến đường `auto` tích hợp sẽ quyết định theo các quy tắc của chính tuyến đường đó: xem [Hình ảnh trên tuyến đường `auto`](#images-on-an-auto-route).
5. Đối với bất kỳ kiểu máy nào khác, bộ chọn chế độ (`modalityBridgeVisionMode`, xem bảng bên dưới) sẽ quyết định định tuyến lại hay mô tả. Định tuyến lại trả về `modifiedPayload` chỉ với `model` được hoán đổi, cộng với meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Đường dẫn mô tả: giới hạn hình ảnh tại `maxImages`, soạn lời nhắc nhận biết tác vụ, tham khảo bộ đệm mô tả, gọi mô hình tầm nhìn** song song** (`Promise.allSettled`) và chèn các phần văn bản `[Image N]: <description>` vào vị trí của chúng. Một mô tả không thành công mang lại `null`: hình ảnh thô được giữ nguyên cho các mục tiêu unknown/vision-capable (#4012), nhưng một** mục tiêu trực tiếp chỉ có văn bản đã được xác nhận** hoặc kết hợp không tầm nhìn nhận được một đoạn văn bản `(unavailable — no vision-capable provider connected)` rõ ràng cho mọi hình ảnh không được mô tả, bao gồm cả lỗi một phần và hình ảnh vượt quá giới hạn lệnh gọi mô tả (#17069). Dự phòng mô tả kết hợp hoàn toàn thất bại hiện có vẫn được giữ nguyên (#8430).
7. Trả về meta `modifiedPayload` + (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Bộ chọn chế độ (`modalityBridgeVisionMode`)

| Cách thức  | Mặc định | Hành vi                                                                                                                                                                                                                                                                                                    |
| ---------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔        | Heuristic kế thừa, không bị ảnh hưởng (#6640/#7204): các mô hình không kết hợp định tuyến lại đến mô hình tầm nhìn tốt nhất trừ khi mô hình ban đầu đã có thông tin xác thực có thể sử dụng được (sau đó mô tả); mục tiêu kết hợp luôn mô tả.                                                              |
| `describe` |          | Luôn mô tả — khối định tuyến lại bị bỏ qua hoàn toàn; mô hình người dùng đã chọn luôn trả lời.                                                                                                                                                                                                             |
| `reroute`  |          | Buộc định tuyến lại: bộ phận bảo vệ mô hình giữ thông tin xác thực bị bỏ qua. Định tuyến lại-** mục tiêu** trình bảo vệ thông tin xác thực vẫn áp dụng — khi không có mục tiêu tầm nhìn nào có thể sử dụng được, cầu nối chặn lỗi rõ ràng thay vì mô tả hoặc gửi hình ảnh thô đến mục tiêu chỉ có văn bản. |

Chế độ cưỡng bức ngắn mạch** trước** tự động chạy heuristic.

#### Hình ảnh trên tuyến đường `auto`

Hình ảnh của một yêu cầu đối với tuyến đường `auto` tích hợp hoặc bí danh của một tuyến đường, tuân theo các quy tắc mà văn bản yêu cầu tuân theo (`src/sse/handlers/chat/autoRouteImages.ts`): các tài khoản mà khóa API loại trừ ở đó, các tài khoản và mô hình mà khóa có thể sử dụng, `hidePaidModels`, `freeAccessPolicy`, danh sách hiển thị mô hình, `excludeTosAvoid` và bậc chi phí của tuyến đường (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **Tuyến đường có mô hình được phép đọc hình ảnh** (luôn dành cho `auto/vision`): yêu cầu giữ lại hình ảnh của nó và chỉ những mô hình đó mới có thể trả lời yêu cầu đó, bao gồm cả các dự phòng. Đối với hình ảnh từ xa URL, việc truyền định dạng Claude của bên thứ ba và Mã MiniMax chỉ được tính là nội tuyến, do đó, dự phòng có khả năng URL có thể trả lời. API của chính Anthropic sẽ nhận được URL.
- **Các mô hình của tuyến đường chỉ đọc văn bản** , như trong `auto/qwen` với một Qwen chỉ có văn bản duy nhất: một mô hình tầm nhìn vượt qua các quy tắc tương tự sẽ mô tả hình ảnh và tuyến đường trả lời. Mô hình trong `modalityBridgeVisionModel` đi đầu tiên khi các quy tắc cho phép, sau đó là các mô hình trong `PREFERRED_IMAGE_DESCRIBERS`, sau đó là các nhà cung cấp khác theo thứ tự tuyến đường và cuối cùng là các mô hình khác của nhà cung cấp được liệt kê. Trên tuyến đường có mức chi phí, các mô hình miễn phí và mô hình đăng ký sẽ đi ngay sau mô hình được định cấu hình. Tối đa ba lần thử được trải đều trên các mô hình và tài khoản và mỗi lần thử vẫn ở trên tài khoản đã chọn cho nó. Người mô tả không nhất thiết phải khớp với danh mục hoặc họ của tuyến đường.
- **Không có mô hình được phép đọc hình ảnh:** không có gì khác lấy chúng. Yêu cầu tiếp tục không thay đổi, với meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

chế độ `describe` mô tả hình ảnh ngay cả khi tuyến đường có thể đọc được chúng. Chế độ `reroute`, `visionBridgeRerouteTextOnly` và hình ảnh bên trong kết quả công cụ tạo ra câu trả lời cho tuyến đường với các mô hình tầm nhìn được phép thay vì của chính nó. Tuyến đường vẫn giữ tên của nó và cùng với đó là các tài khoản cũng như quyền mà khóa có ở đó. Ở chế độ `reroute`, tuyến đường không có mô hình tầm nhìn được phép sẽ từ chối yêu cầu với HTTP 400.

#### Mô tả sự lựa chọn mô hình (`visionBridgeDescribers.ts`)

Mô hình được định cấu hình (`modalityBridgeVisionModel` hoặc mặc định) được gọi đầu tiên khi nhà cung cấp của nó có kết nối có thể sử dụng được. Khi không có, bridge sẽ tự chọn một mô hình: OpenAI và Anthropic cung cấp các mô hình được liệt kê cho chúng trong `PREFERRED_IMAGE_DESCRIBERS`, rẻ nhất trước tiên và bất kỳ nhà cung cấp nào khác đều cung cấp tất cả các mô hình tầm nhìn của nó. Tài khoản OpenAI hoặc Anthropic không có quyền truy cập vào bất kỳ mô hình nào được liệt kê cũng cung cấp tất cả các mô hình tầm nhìn của nó. Các khung hình video cũng có sự lựa chọn tương tự. Việc định tuyến lại thì không, vì ở đó mô hình trả lời toàn bộ yêu cầu.

Khi một cuộc gọi không thành công, bridge sẽ thử các mô hình được liệt kê cho nhà cung cấp đó, sau đó là nhà cung cấp được liệt kê khác nếu nó được kết nối và dừng ở đó: tối đa ba cuộc gọi cho mỗi hình ảnh. Một mô hình được liệt kê được coi là không thành công sau hai lệnh gọi không thành công liên tiếp; hình ảnh bị từ chối hoặc yêu cầu mà khách hàng đã hủy sẽ không được tính. Các cuộc gọi của khóa API được giới hạn ở một số kết nối chỉ được tính cho khóa đó. Mặc dù mọi thứ mà nhà cung cấp được liệt kê cung cấp đều không thành công nhưng hình ảnh sẽ được chuyển đến bất kỳ nhà cung cấp được kết nối nào khác. Nhà cung cấp không cần tài khoản, chẳng hạn như CLI cục bộ, chỉ nhận được hình ảnh nếu nhà điều hành kết nối với nó hoặc nếu không có nhà cung cấp nào được liệt kê được kết nối. Kết nối có khóa bị từ chối không được tính là kết nối. Một mô hình thất bại sẽ lấy lại được vị trí của nó khi nó trả lời hoặc năm phút sau.

#### Phạm vi khóa API (`visionBridgeKeyScope.ts`)

Khi khóa API của người gọi hạn chế `allowedConnections`, nhóm hạn ngạch (`allowedQuotas`) hoặc mô hình (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), cầu nối chỉ chọn định tuyến lại và mô tả các mô hình mà khóa có thể sử dụng, trên các kết nối mà khóa có thể sử dụng. Sau đó, lệnh gọi mô tả luôn đi qua vòng lặp OmniRoute với tiêu đề `x-omniroute-self-loop-key-id`, do đó, yêu cầu trò chuyện nhận được sẽ thực thi lại chính sách mô hình và kết nối của khóa đó. `enforceApiKeyPolicy()` chỉ tôn trọng tiêu đề đó cùng với trình mang vòng lặp tự, do đó, nó chỉ có thể thu hẹp quyền truy cập và id không giải quyết được sẽ bị từ chối.

Nếu không có mô hình tầm nhìn nào được phép cho khóa,** mục tiêu chỉ có văn bản đã được xác nhận** từ chối yêu cầu hình ảnh cục bộ với HTTP 400 rõ ràng thay vì chuyển tiếp byte hình ảnh lên thượng nguồn không có khả năng (#17069). Đối với các mục tiêu có khả năng nhìn không xác định hoặc có sẵn, đường dẫn mô tả vẫn giữ nguyên trạng thái không mở được trước đó (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Các yêu cầu không có khóa và khóa không có những hạn chế này có thể sử dụng mọi mô hình tầm nhìn. Trên vòng lặp tự, lệnh gọi mô tả của bất kỳ khóa được lưu trữ nào cũng đặt tên cho khóa đó: nó chạy với cài đặt của khóa và số lần sử dụng của khóa đó.

#### Lời nhắc mô tả nhận biết nhiệm vụ (`modalityBridgeVisionTaskAware`)

Mặc định** ĐÚNG VẬY** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) nối thêm văn bản của** tin nhắn của người dùng cuối cùng** (cắt ngắn còn 500 ký tự) vào lời nhắc mô tả cơ sở, hướng mô tả đến những gì người dùng thực sự yêu cầu (mẫu codex-vision-proxy) và yêu cầu mô hình tầm nhìn ghi lại văn bản hiển thị. Với cờ tắt — hoặc không có văn bản người dùng — dấu nhắc cơ sở được sử dụng không thay đổi.

Yêu cầu tương thích OpenAI của chính mô tả vòng lặp (`callVisionModelSingle()` trong `visionBridgeHelpers.ts`) luôn yêu cầu `image_url.detail: "high"` — vô điều kiện, đối với mọi caller/provider, không bị kiểm soát trên bất kỳ tín hiệu máy khách nào. Việc lấy mẫu chi tiết thấp làm giảm độ chính xác OCR đối với chính xác tác vụ phiên âm văn bản mà lời nhắc này yêu cầu, do đó, lệnh gọi mô tả luôn yêu cầu độ chi tiết cao bất kể yêu cầu gửi đến ban đầu được sử dụng ở mức độ chi tiết nào. Điều này chỉ ảnh hưởng đến nội dung yêu cầu mô tả nội bộ; nó không thay đổi cách OmniRoute chuyển tiếp `image_url.detail` của chính người gọi theo — yêu cầu chính mà mặc định đó được áp dụng riêng và chỉ dành cho các máy khách OpenCode được phát hiện, trong `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Nhánh định dạng dây Anthropic của vòng tự mô tả không có trường `detail` và không bị ảnh hưởng theo mặc định.

#### Mô tả giới hạn đầu ra (`modalityBridgeVisionMaxChars`)

| Chìa khóa                      | Mặc định | Phạm vi            |
| ------------------------------ | -------- | ------------------ |
| `modalityBridgeVisionMaxChars` | `0`      | `0` hoặc 100–50000 |

`0` (mặc định) có nghĩa là** không có nắp** — mô tả được trả về bởi `callVisionModel()` được chuyển qua chưa sửa đổi, duy trì hành vi hiện có. Bất kỳ giá trị nào trong phạm vi 100–50000 sẽ cắt bớt mô tả bằng hậu tố `…` trước khi nó được ghép lại thành `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` trong `src/lib/guardrails/visionBridge.ts`). Tăng giá trị này cho các tác vụ OCR nặng về chi tiết trong đó mô hình xuôi dòng cần phiên âm đầy đủ; hạ thấp nó xuống mức sử dụng mã thông báo bị ràng buộc trên các mô hình tầm nhìn trò chuyện. Trường bảng điều khiển nằm trên bảng Nâng cao của tab Tầm nhìn (`modality-bridge-max-chars` trong `ModalityBridgeVisionTab.tsx`) và kẹp bất kỳ giá trị nào từ 1 đến 99 cho đến tầng 100 trong khi để lại `0` rõ ràng — `0` là một giá trị Zod hợp lệ theo đúng nghĩa của nó (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), không chỉ đơn thuần là mặc định "không được đặt".

#### Mô tả bộ đệm (`modalityBridge/bridgeCache.ts`)

Bộ đệm LRU + TTL trong bộ nhớ để mô tả kết quả đầu ra, được chia sẻ trên toàn quy trình. Phím tầm nhìn băm tham chiếu hình ảnh được tuần tự hóa, dấu nhắc cơ sở và mô hình cầu nối đã định cấu hình. Nó không bao gồm lời nhắc nhận biết nhiệm vụ hoặc mô hình đã thực sự trả lời, có thể khác sau khi dự phòng, do đó, một hình ảnh không thay đổi mà khách hàng gửi lại sau đó sẽ sử dụng lại mô tả của nó. Tên mô hình không có tiền tố nhà cung cấp phân giải đến đích cụ thể sẽ sử dụng cùng một bộ đệm chung. Mô tả không thành công sẽ không bao giờ được lưu vào bộ nhớ đệm. Cài đặt:

| Chìa khóa                       | Mặc định | Phạm vi |
| ------------------------------- | -------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`   | —       |
| `modalityBridgeCacheTtlMinutes` | `60`     | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`    | 10–5000 |

#### Chuẩn hóa hình ảnh từ xa (tìm nạp describe/base64 tự lặp)

Khi cây cầu lấy một** xa** chính hình ảnh — Anthropic mô tả tự gọi và chuyển đổi base64 định dạng dây claude (`ensureBase64ImagesForClaudeWire`), cả hai đều thông qua `fetchRemoteImageAsDataUri()` trong `visionBridgeHelpers.ts` — dữ liệu kết quả URI được chuyển qua `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) trước khi được nhúng vào yêu cầu mô hình tầm nhìn. Hình ảnh quá khổ được thu nhỏ lại thành** Cạnh dài 2048px** (khớp với giới hạn thay đổi kích thước OpenAI/Anthropic đã áp dụng phía máy chủ), giúp cắt bytes/latency tải lên mà không thay đổi những gì mô hình tầm nhìn nhìn thấy. Việc thay đổi kích thước sử dụng `sharp`, được tải thông qua nhập động: trên nền tảng mà nhị phân gốc của nó không tải được, `normalizeDataUri()`** không bao giờ ném** — nó sẽ quay trở lại việc chuyển các byte ban đầu, vì vậy đường dẫn describe/base64-conversion luôn tiếp tục hoạt động. Các byte không phải hình ảnh (một lần tìm nạp không trả về hình ảnh có thể giải mã được) cũng được truyền qua mà không bị ảnh hưởng. Quá trình chuẩn hóa này được áp dụng cho các hình ảnh mà cầu nối tìm nạp cho — tự gọi của chính nó. Nó không bao giờ được áp dụng cho tải trọng truyền qua thô của người gọi, nhất quán với nguyên tắc đột biến chỉ chọn tham gia (Quy tắc cứng #20).

#### Lược đồ cài đặt di chuyển +

Các khóa `modalityBridge*` mới được Zod xác thực trong `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, bộ ba `modalityBridgeCache*` và nhóm `modalityBridgeAudio*` được Audio Bridge sử dụng. Di chuyển `141_modality_bridge_settings.sql` sao chép các giá trị `visionBridge*` kế thừa hiện có sang các khóa mới phù hợp (bình thường, không bao giờ ghi đè giá trị `modalityBridge*` do toán tử đặt); các khóa cũ vẫn được chấp nhận dưới dạng dự phòng đọc trong một chu kỳ phát hành.

#### Số liệu thống kê + tiêu đề minh bạch

Các phản hồi được chuyển đổi mô tả mang theo `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (được xây dựng bởi `buildModalityBridgeHeader()` trong `modalityBridge/bridgeStats.ts`, được đóng dấu bởi `withModalityBridgeHeader()` trong `src/sse/handlers/chatHelpers.ts`). Yêu cầu được định tuyến lại nhận được** KHÔNG** tiêu đề — tải trọng không bị ảnh hưởng và việc hoán đổi mô hình đã hiển thị trong trường `model` của nội dung phản hồi.

`GET /api/modality-bridge/stats` (xác thực quản lý, cùng cấp với `GET /api/settings`) trả về bộ đếm trong bộ nhớ theo từng phương thức `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` cho `vision`, `audio` và `video`. `averageLatencyMs` sử dụng `latencySamples`, không phải tất cả các lần thử, làm mẫu số của nó; một thao tác không có thời gian sẽ không tạo ra mẫu 0 mili giây. `bridged` vẫn là bí danh tương thích ngược để chuyển đổi thành công; những lần thử thất bại không làm tăng nó. Thiết lập lại bộ đếm khi khởi động lại quá trình theo thiết kế (đo từ xa, không tính toán).

#### Cấu hình bảng điều khiển

Trang bảng điều khiển chuyên dụng là `/dashboard/settings/modality-bridge`. Các tab `Vision`, `Audio` và `Video` có thể định địa chỉ URL của nó bảo toàn các tham số truy vấn trong khi chuyển đổi giá trị `tab`. Tab Tầm nhìn hiển thị khả năng hỗ trợ, chế độ, lựa chọn mô hình (bao gồm mặc định tự động), nhắc nhở nhận biết nhiệm vụ, giới hạn timeout/image/description-length/cache nâng cao, bộ đếm thời gian chạy và yêu cầu mẫu được bảo vệ. Tab Âm thanh cũng hoạt động: nó hiển thị khả năng hỗ trợ, bộ chọn mô hình chỉ dành cho STT với Tự động, giới hạn timeout/max-clip, bộ đếm âm thanh và kiểm tra mẫu `input_audio`. Tab Video có chức năng: nó báo cáo trạng thái thời gian chạy FFmpeg/ffprobe — một trong bốn trạng thái UI rõ ràng (`unknown` trong khi đầu dò đang bay hoặc không thể hoàn thành, `restricted` trên máy chủ bảng thông tin không vòng lặp ngược trong đó đầu dò bị bỏ qua phía máy khách, `unavailable` sau khi được thăm dò và xác nhận bị thiếu hoặc `available` với các phiên bản FFmpeg/ffprobe ) — duy trì giới hạn enable/model/frame/video/timeout, lọc bộ chọn mô hình cho các mô hình có khả năng hiển thị và hiển thị bộ đếm video.

Thẻ Vision Bridge trước đây trong cài đặt AI là một liên kết tương thích với trang mới; nó không còn sở hữu bản sao thứ hai của biểu mẫu nữa. Nhà cung cấp phương tiện cũng liên kết các luồng công việc Chuyển từ hình ảnh thành văn bản và Chuyển giọng nói thành văn bản với các tab Cầu nối phương thức tương ứng mà không xóa sân chơi Chuyển giọng nói thành văn bản hiện có.

**Bỏ qua nhập học tự vòng lặp:** khi cuộc gọi mô tả định tuyến thông qua vòng lặp `/v1` của chính OmniRoute(mô hình nhà cung cấp không chuẩn hoặc mô hình OpenAI hoặc Anthropic không có khóa trong môi trường), yêu cầu phụ sẽ gửi `x-omniroute-admission-bypass: internal` và được xác thực bằng thông tin xác thực tự vòng lặp đã giải quyết — trọng điểm `sk_omniroute` cục bộ ở chế độ cục bộ hoặc khóa `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env do nhà điều hành định cấu hình (#1350) để việc triển khai `REQUIRE_API_KEY=true` vẫn có thể chạy lệnh gọi mô tả. Đường vòng chỉ được tôn trọng đối với những thông tin xác thực chính xác đó, vì vậy khách hàng bên ngoài không thể sử dụng tiêu đề để bỏ qua việc nhập học.

Giá trị mặc định kế thừa tồn tại ở `src/shared/constants/visionBridgeDefaults.ts`; các giá trị mặc định mode/task-aware/cache mới và trình phân giải cài đặt có trong `src/shared/constants/modalityBridgeDefaults.ts`. Lan can hiển thị tùy chọn hàm tạo `deps` để các thử nghiệm có thể đưa vào các triển khai `getSettings` và `callVisionModel` giả.

### Cầu âm thanh (`audioBridge.ts`) — Cầu phương thức PR-3

Chặn các yêu cầu trò chuyện chứa âm thanh trước khi chúng tiếp cận mục tiêu không chấp nhận đầu vào âm thanh. Nó không bao giờ định tuyến lại yêu cầu trò chuyện: các phần âm thanh được sao chép thông qua điểm cuối nhiều phần tương thích với OpenAI hiện có và mô hình trò chuyện đã chọn sẽ tiếp tục với bản ghi văn bản.

Chảy:

1. Giải quyết `supportsAudio` thông qua `getResolvedModelCapabilities()`. Siêu dữ liệu đăng ký nhà cung cấp rõ ràng sẽ giành chiến thắng, sau đó là siêu dữ liệu mô hình tĩnh, sau đó được đồng bộ hóa `modalities_input`. Danh sách đầu vào được khai báo không có `audio` là `false`; không còn bằng chứng về khả năng `null`. Cả `false` và `null` đều kích hoạt cầu bảo thủ, trong khi `true` bỏ qua nó.
2. Giải quyết cài đặt `modalityBridgeAudio*` và trích xuất các phần âm thanh cấp cao nhất có thể ghép nối từ mọi tin nhắn thông qua trình phát hiện `detectMediaParts()` được chia sẻ. Các hình dạng dây được hỗ trợ là OpenAI `input_audio`, `audio_url` và `source.media_type: "audio/*"`. Âm thanh lồng nhau được phát hiện để định tuyến nhưng không bị đường dẫn nối loại bỏ. Công việc bị giới hạn bởi `modalityBridgeAudioMaxClips`; các phần sau không bị ảnh hưởng
3. Đối với tuyến `auto` tích hợp hoặc bí danh của một tuyến, các quy tắc của tuyến sẽ quyết định ai sẽ phiên âm: xem [Âm thanh và video trên tuyến `auto`](#audio-and-video-on-an-auto-route). Đối với bất kỳ mô hình nào khác, hãy tôn trọng `provider/model` đã được định cấu hình hoặc để `selectAudioBridgeModel()` hướng dẫn `AUDIO_TRANSCRIPTION_PROVIDERS` theo thứ tự danh mục ổn định và chọn mô hình đầu tiên có thông tin xác thực nhà cung cấp đang hoạt động có thể sử dụng được.
4. `callAudioTranscription()` chuyển đổi âm thanh base64/data-URI thành nhiều phần `file` hoặc tải xuống `audio_url` từ xa thông qua bộ bảo vệ gửi đi chỉ công khai với ghim DNS và giới hạn 25 MB. Sau đó, nó POSTs tệp và mô hình đã chọn vào vòng lặp `/v1/audio/transcriptions` cục bộ, được xác thực bằng `resolveSelfLoopBearer()`. Tuyến phiên mã hiện tại thực hiện tra cứu thông tin xác thực thông thường, xử lý cooldown/rate-limit và gửi nhà cung cấp.
5. Các cuộc gọi thành công thay thế các phần của chúng bằng `[Audio N]: <transcript>`. Các cuộc gọi chạy với `Promise.allSettled`: một lỗi riêng lẻ sẽ giữ nguyên phần âm thanh gốc đó ( hợp đồng #4012 ). Nếu mọi cuộc gọi đều thất bại và mục tiêu được chứng minh `supportsAudio === false`, các phần sẽ trở thành `[Audio N]: (unavailable — no STT provider connected)` ( hợp đồng #8430 ). Đối với một mục tiêu không xác định (`null`), kết quả hoàn toàn thất bại sẽ không bị ảnh hưởng. Mục tiêu chỉ có văn bản đã được chứng minh và không có thông tin xác thực STT có thể sử dụng được sẽ nhận được cùng một sơ khai rõ ràng mà không thực hiện lệnh gọi mạng.

#### Âm thanh và video trên tuyến `auto`

Việc phiên âm âm thanh, mô tả khung hình của video và phiên âm nhạc nền của video đó tuân theo các quy tắc tương tự như [hình ảnh trên tuyến `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Âm thanh và nhạc nền:** các mô hình phiên âm thay thế các mô hình trò chuyện của tuyến đường. Với một mô hình trong `modalityBridgeAudioModel`, chỉ mô hình đó được sử dụng khi các quy tắc cho phép; được đặt tên mà không có nhà cung cấp, nó được sử dụng ở bất kỳ nhà cung cấp nào có nó. Combo có tên ở đó không được sử dụng. Mặt khác, một mô hình của mỗi nhà cung cấp sẽ được thử theo thứ tự của danh mục; trên tuyến đường có bậc chi phí, các mô hình không thêm chi phí sẽ được ưu tiên trước. Một mô hình chia sẻ tên của nó với một tổ hợp được lưu trữ sẽ bị bỏ qua và tài khoản bị tắt phiên âm cũng vậy. Một mô hình chỉ ẩn khỏi cuộc trò chuyện vẫn phiên âm. Tối đa ba lần thử chia sẻ `modalityBridgeAudioTimeout` và mỗi lần thử vẫn ở trên tài khoản đã chọn cho nó.
- **Khung:** mô hình mô tả hình ảnh của tuyến đường sẽ mô tả chúng và mô hình Video thay thế `modalityBridgeVisionModel`.
- **Không có mô hình được phép:** không có gì khác lấy âm thanh hoặc video, vì khi không có nhà cung cấp nào được kết nối cho nó.

Bản ghi thành công sử dụng bộ nhớ đệm LRU/TTL của Modality Bridge trên toàn quy trình. Phím kết hợp tham chiếu âm thanh, nhãn hoạt động `audio-transcription` ổn định và mô hình STT đã chọn; lỗi không bao giờ được lưu trữ. Các nỗ lực âm thanh cập nhật các bộ đếm `bridged`, `cacheHits`, `failures` và `lastUsedAt` được chia sẻ. Các phản hồi được chuyển đổi mang `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, với mô hình được phiên âm (`mixed` khi có nhiều hơn một phản hồi); các yêu cầu chưa được xử lý sẽ không nhận được phân đoạn Cầu nối âm thanh.

Cài đặt thời gian chạy được DB hỗ trợ và xác thực Zod:

| Chìa khóa                     | Mặc định | Phạm vi             |
| ----------------------------- | -------- | ------------------- |
| `modalityBridgeAudioEnabled`  | `true`   | —                   |
| `modalityBridgeAudioModel`    | `""`     | Tự động hoặc STT ID |
| `modalityBridgeAudioTimeout`  | `60000`  | 1000–300000         |
| `modalityBridgeAudioMaxClips` | `3`      | 1–10                |

Bộ nhớ đệm dùng chung vẫn được kiểm soát bởi `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` và `modalityBridgeCacheMaxEntries`.

### Cầu Video (`videoBridge.ts`, `videoBridgePipeline.ts`)

Chặn các phần video cấp cao nhất trong Phần hoàn thành trò chuyện `messages` và Responses API `input` trước khi một mục tiêu không được hỗ trợ video gốc đã xác định được gọi. Các hình dạng được hỗ trợ là `input_video`, `video_url`, `video_source`, HTTPS URLs và `data:video/*;base64,...` data URIs. Tên tệp đơn giản trong văn bản không được coi là video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) sở hữu truyền tải yêu cầu, kiểm tra capability/policy, tổng hợp theo yêu cầu và tải trọng phản hồi. Việc thu thập — cho mỗi tác phẩm video, bộ nhớ đệm toàn bộ kết quả, mô tả chuỗi khung hình (kết hợp mọi bản ghi âm thanh do người gọi khai báo) và metrics/abort/cleanup — cho mỗi lần thử được ẩn đằng sau `processVideoPart` trong `videoBridgePipeline.ts`, được gọi một lần cho mỗi phần video bên trong vòng lặp của `preCall`. Mô-đun đó cũng xác định ranh giới cổng rõ ràng `VideoMediaBrokerPort` (thu thập byte và trích xuất các khung được lấy mẫu), `VideoAudioTranscriptionPort` (kết hợp bản ghi âm do người gọi khai báo với chú thích được lấy mẫu) và `VideoDrilldownPort` (hình dạng cửa hàng thô cũ). STT sản xuất và lưu giữ khung được cấu thành xung quanh cổng mô tả thông qua `createVideoSttAdapter` và `createVideoDrilldownAdapter`; cái sau sử dụng vòng đời tay cầm mờ được chia sẻ.

Đường dẫn yêu cầu `/v1` công khai không bao giờ nhập hoặc gọi một quy trình con. Các video từ xa được tải xuống dưới giới hạn 50 MiB ; các video base64 nội tuyến có giới hạn giải mã 36 MiB thận trọng cho mỗi video để đường bao model/messages/framing có thể vẫn nằm trong giới hạn chấp nhận yêu cầu JSON công khai là 50 MiB. Ước tính độ dài nội tuyến và kích thước đã giải mã được kiểm tra trước khi phân bổ. HTTPS được yêu cầu trên URL từ xa ban đầu và mọi chuyển hướng, sử dụng bộ bảo vệ gửi đi chỉ công khai hiện có với tính năng ghim DNS. Các byte sau đó vượt qua ranh giới môi giới `POST /api/modality-bridge/video/extract` nội bộ chính xác. Tuyến đường đó là cả `LOCAL_ONLY` và `SPAWN_CAPABLE`, chỉ chấp nhận yêu cầu vòng lặp đáng tin cậy, được xác thực trên mỗi quy trình và không bao giờ chấp nhận URL, đường dẫn hệ thống tệp, danh sách thực thi hoặc đối số. Đường dẫn kích thước nội dung API và trình đọc nội dung gia tăng của trình xử lý thực thi độc lập giới hạn đầu vào của nhà môi giới 50 MiB. Hàng đợi giới hạn của nó chạy một lần trích xuất tại một thời điểm, cho phép bốn công việc đang chờ xử lý và giới hạn đầu vào đang chờ xử lý ở mức 100 MiB.

Bên trong nhà môi giới, `ffprobe` đọc một tệp cục bộ riêng tư; danh sách cho phép có định dạng cố định không bao gồm định dạng danh sách phát và tệp kê khai. Đối với các vùng chứa dòng MOV được phép, các tham chiếu dữ liệu MOV bên ngoài vẫn bị tắt theo mặc định và lệnh cố định không chọn tham gia vào chúng. Cả `ffprobe` và `ffmpeg` đều sử dụng danh sách trắng giao thức `file` -only, một luồng, mảng đối số cố định, không có shell và các tệp thực thi được giải quyết từ `PATH`. Luồng ảnh bìa đính kèm không phải là ứng cử viên có thể phát được. Tất cả các luồng có thể phát phải đáp ứng các giới hạn và luồng mặc định rõ ràng được ưu tiên trước dự phòng có chỉ số thấp nhất xác định. Video được giới hạn ở 600 giây, 8.192 pixel mỗi chiều và 33.554.432 pixel nguồn. FFmpeg lấy mẫu từ 1–16 khung hình JPEG điểm giữa, giảm tỷ lệ cạnh dài xuống tối đa 1.024 pixel mà không tăng tỷ lệ đầu vào nhỏ hơn và không bao giờ nhận được URL. Lấy mẫu là `uniform` theo mặc định. Các chính sách `scene_aware` tùy chọn và `segment_aware` thử nghiệm thực hiện một lần chuyển FFmpeg cố định bổ sung qua luồng cục bộ đã được xác thực, chọn dấu thời gian của cảnh `showinfo` bị giới hạn và quay trở lại một cách xác định về cùng các điểm giữa thống nhất khi máy dò bị lỗi, hết thời gian chờ, đầu ra không đúng định dạng hoặc một bộ ứng cử viên trống. Chế độ nhận biết phân đoạn phân bổ các mẫu điểm giữa tương ứng với các khoảng cảnh được xác thực; bằng chứng nhận biết phân khúc và hành vi dự phòng được trình bày chi tiết bên dưới. Giới hạn 16 khung cứng được áp dụng sau khi chọn trong mọi chính sách. Khi yêu cầu nhận biết cảnh chỉ có ngân sách một khung hình, yêu cầu đó sẽ sử dụng điểm giữa thống nhất của toàn bộ video hoặc cửa sổ lấy nét đang hoạt động và báo cáo `policyEffective: uniform`: một khung cảnh được chọn duy nhất không thể bảo toàn cả hai đầu tạm thời. Người gọi có thể tùy ý cung cấp cửa sổ lấy nét hữu hạn (`start`/`end` giây); giới hạn được giới hạn theo thời lượng phương tiện, các cửa sổ đảo ngược hoặc không hữu hạn bị từ chối và tất cả các chính sách lấy mẫu chỉ được thực hiện trong khoảng thời gian chuẩn hóa. Cửa sổ kết quả được đưa vào siêu dữ liệu lấy mẫu và trong tiền tố mô tả không đáng tin cậy để các mô hình xuôi dòng có thể phân biệt đoạn trích tập trung với dòng thời gian đầy đủ.

Tiêu điểm chú thích ngữ nghĩa là cài đặt riêng biệt, rõ ràng. Chế độ phân tích `full` mặc định giữ nguyên lời nhắc khung hiện có và không bao giờ chuyển tiếp văn bản yêu cầu đến mô hình chú thích. Ở chế độ `focused`, bridge chỉ đọc `text`/`input_text` không trống mới nhất do người dùng tạo từ cùng một vùng chứa Trò chuyện hoặc Phản hồi, chuẩn hóa nó thành NFC, thu gọn các ký tự điều khiển và khoảng trắng, đồng thời giới hạn ở 500 điểm mã Unicode. Một kết quả trống quay trở lại dấu nhắc `full` chính xác. Một gợi ý có thể sử dụng được tuần tự hóa dưới dạng JSON trong khối ngữ cảnh dành riêng cho người dùng không đáng tin cậy và chỉ có thể ưu tiên các chi tiết có thể quan sát được; nó không thể ghi đè cảnh báo riêng biệt đối với các hướng dẫn sau đây có thể nhìn thấy hoặc nghe được trên phương tiện truyền thông. Tiêu điểm văn bản không bao giờ suy ra `start`/`end` hoặc thay đổi bộ lấy mẫu thời gian.

#### bằng chứng phân đoạn cấu trúc FU-07

`segment_aware` sử dụng một lượt phân tích trước có giới hạn trên luồng video cục bộ đã được xác thực. Chuỗi bộ lọc cố định trước tiên sẽ mở rộng tối đa 320 pixel, phát hiện các thay đổi của cảnh và khoảng thời gian cố định, sau đó lấy mẫu ở tốc độ 1 khung hình mỗi giây để biết thông tin về độ mờ, độ sáng trung bình và spatial/temporal. Thẻ được giới hạn ở 600 mẫu cấu trúc, một luồng FFmpeg/filter, cùng giao thức `file` -only và danh sách cho phép vùng chứa, giới hạn đầu ra của quy trình 1 MiB và tối đa 30 giây bên trong abort/deadline. được chia sẻ của nhà môi giới. Nó không bao giờ chấp nhận lệnh, bộ lọc, đường dẫn hoặc URL từ yêu cầu.

Các giá trị cấu trúc là bằng chứng lấy mẫu xác định, không phải là sự hiểu biết về ngữ nghĩa của video. Họ không suy luận chủ đề, hành động, chú thích, lời nói hoặc ý định của người dùng. Cảnh và ranh giới đóng băng tạo thành các phân đoạn; đóng băng phạm vi phủ sóng, độ mờ, độ phơi sáng, chi tiết không gian và thay đổi thời gian chỉ ảnh hưởng đến cách phân bổ ngân sách khung hình 1–16 hiện có. Một phân đoạn được cố định hoàn toàn được giới hạn ở một khung hình, trong khi các phân đoạn không bị cố định sẽ cạnh tranh để giành được ngân sách còn lại. Khi ranh giới vượt quá số lượng khung hình, phạm vi phủ sóng dòng thời gian thống nhất được giữ lại để các lần cắt sớm nhanh chóng không thể che giấu một đoạn kéo dài. Các ranh giới cảnh trong độ phân giải phân tích 1 giây của ranh giới cố định được hợp nhất.

Thiếu bộ lọc, bằng chứng malformed/empty, lỗi phát hiện hoặc thời gian chờ phân tích trước bị chặn không mở được chính sách điểm giữa thống nhất chính xác. Thời hạn hủy bỏ của người gọi hoặc thời hạn môi giới không mở được: nó chấm dứt quy trình con đang hoạt động, ngăn chặn việc trích xuất khung sau này và cây tạm thời riêng tư bị xóa trong `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` tạo ra các cố định FFmpeg thực mang tính xác định để tiết kiệm cuộc gọi phụ đề sau khi loại bỏ, phân bổ ngân sách chuyển động dày đặc, bằng chứng blur/exposure/SI-TI, cắt giảm nhanh chóng với phần đuôi dài và dương tính giả mờ dần. Nó ghi lại thời gian tường phân tích trước và khi có sẵn `/usr/bin/time`, CPU con và RSS đỉnh. Việc kiểm tra chất lượng của nó chỉ mang tính chất oracle về cấu trúc. Chất lượng mô hình phụ đề thực vẫn là `HOLD` vì dây nịt này không có điểm cuối được ủy quyền hoặc đánh giá bị đóng băng. Tiết kiệm tiền cũng vẫn là `HOLD` trừ khi `--caption-cost-per-call-usd` cung cấp ước tính dương rõ ràng cho mỗi cuộc gọi; kịch bản không bao giờ tạo ra một trong hai kết quả.

Mỗi khung được giới hạn ở 4 MiB, tất cả các khung thô cùng nhau ở 23 MiB và phản hồi của nhà môi giới được tuần tự hóa ở 32 MiB. Một thư mục tạm thời riêng tư sẽ bị xóa trong `finally`. OmniRoute không gói FFmpeg và không chấp nhận đường dẫn thực thi tùy chỉnh. Trước khi tạo chú thích, cầu nối sẽ áp dụng một quy trình loại bỏ trùng lặp hình ảnh thận trọng: mỗi JPEG được giảm xuống bộ đệm thang độ xám 16 × 16 và chỉ được so sánh với khung hình cuối cùng được giữ lại. Đối với ngân sách phụ đề được yêu cầu trên một khung, việc trích xuất sẽ cung cấp nhóm ứng viên giới hạn lên tới gấp đôi ngân sách đó và không bao giờ nhiều hơn 16 khung hình. Giới hạn được yêu cầu chỉ được áp dụng sau khi loại bỏ trùng lặp, với các ứng cử viên được chọn đầu tiên và cuối cùng được giữ nguyên trong quá trình giảm dần cuối cùng khi ngân sách ít nhất là hai. Chính sách `grayscale-16x16-mean-cells-v2` được phiên bản sử dụng giá trị delta độ sáng trung bình lớn hơn và tỷ lệ các ô hình thu nhỏ có delta được chuẩn hóa ít nhất là 0,05. Ngưỡng trùng lặp là hằng số 0,04, được chọn để dự đoán thay vì hiển thị dưới dạng cài đặt thời gian chạy. Tín hiệu có độ tương phản cao thứ cấp này duy trì chuyển động nhỏ và những thay đổi văn bản hiển thị mà phép so sánh chỉ có ý nghĩa có thể ẩn đi. Lỗi bộ so sánh hoặc bộ giải mã không mở được và giữ nguyên phạm vi bảo hiểm. Siêu dữ liệu đầu ra phân tách các ứng cử viên được trích xuất, các khung được sử dụng thành công và loại bỏ các bản sao trực quan.

Phần video được đánh dấu rõ ràng có thể yêu cầu bảng liên hệ có dấu thời gian. Cầu xây dựng tối đa lưới JPEG 4 cột, 16 khung. Mỗi ô 512 pixel ghi dấu thời gian nguồn của nó thành dải dưới cùng có độ tương phản cao, trong khi các dấu thời gian tương tự vẫn giữ nguyên trong siêu dữ liệu văn bản để liên kết và kiểm tra xuôi dòng. JPEG hoàn chỉnh vẫn được giới hạn ở mức 32 MiB. Nếu `sharp` không thể giải mã hoặc soạn lưới, cầu sẽ quay trở lại các khung JPEG riêng lẻ; việc hủy bỏ của khách hàng vẫn lan truyền thông qua thao tác trang tính.

Bằng chứng quảng cáo được cố tình tách biệt khỏi điểm chuẩn vi mô của thành phần tổng hợp. `scripts/perf/video-bridge-contact-sheet-eval.ts` xác định khai thác A/B theo phiên bản lược đồ cho các mô hình tầm nhìn tương thích với OpenAI thực. Nó đo lường các mã thông báo do nhà cung cấp báo cáo, độ trễ tường từ đầu đến cuối (bao gồm cả thành phần trang tính), số lượng cuộc gọi mô hình và khả năng lưu giữ dữ kiện được xác định theo bảng kê khai. Phản hồi của mô hình thô không được ghi vào báo cáo; chỉ các bản tóm tắt SHA-256 và IDs thực tế phù hợp mới được giữ lại. Bộ khai thác không thực hiện cuộc gọi mạng hoặc mô hình trả phí trừ khi `--execute-real` được thông qua và `--model`, `OMNIROUTE_BASE_URL` và `OMNIROUTE_API_KEY` được định cấu hình. Nếu không có hoạt động thực sự rõ ràng đó, kết quả mà máy có thể đọc được vẫn là `HOLD`; riêng các phép đo payload/call-count tổng hợp không phải là bằng chứng khuyến khích.

`scripts/perf/video-bridge-promotion-eval.ts` riêng biệt sử dụng các quan sát FU-07 hoặc FU-09. Việc đăng ký khuyến mãi yêu cầu tất cả tám loại kịch bản tổng hợp cộng với một clip thực đã được làm sạch, ít nhất ba lần lặp lại được đo cho mỗi vai trò và trường hợp, tất cả mười số liệu được khai báo, các bản tóm tắt media/prompt/expected-fact/settings cố định, IDs quan sát duy nhất và thứ tự A/B hạt giống đã được xác minh. Biên nhận thực thi liên kết bản tóm tắt kho văn bản, SHA ứng cử viên chính xác và bản sửa đổi mô hình. Các phép đo bị thiếu hoặc không hợp lệ vẫn là `HOLD`, bao gồm CPU trên 30 giây, RSS đỉnh trên 512 MiB hoặc phân tích trước trên 30 giây. Đây là giới hạn tiếp nhận bằng chứng, không phải là đảm bảo thực thi RSS trong thời gian chạy mới.

FU-07 yêu cầu duy trì chất lượng ít nhất 98% và độ trễ p95 không quá 1,2 lần đường cơ sở, cộng với mức cải thiện thu hồi trung bình cân bằng trường hợp tuyệt đối 0,05 ở các lệnh gọi phụ đề trung bình tương đương hoặc ít hơn ít nhất 10% các lệnh gọi phụ đề sau khi loại bỏ. FU-09 yêu cầu chất lượng ít nhất là 0,85, tỷ lệ giữ chân 95%, giảm độ trễ trung bình 20% và giảm 10% mã thông báo. Việc mất thông tin quan trọng, tuân thủ tiêm hoặc thiếu cách sử dụng sẽ ngăn cản việc quảng cáo. Một lần thực thi không thể thúc đẩy bất cứ điều gì: `--previous-report` xác nhận hai lần thực thi riêng biệt, không chồng chéo, đủ điều kiện liên tiếp của cùng một policy/model revision/candidate/corpus. Một thử nghiệm lấy mẫu không thể xác nhận thử nghiệm bảng liên hệ.

Người thu thập phải ghi điểm các câu trả lời trong bộ nhớ và lưu `responseDigest` cộng với các số liệu và ràng buộc quan sát, không bao giờ lưu văn bản phản hồi. Người tiêu dùng cũng đọc các quan sát thô cũ nhưng không bao giờ sao chép văn bản đó vào báo cáo của mình. Chính xác một trong số `responseDigest` hoặc `rawResponseText` được chấp nhận cho mỗi quan sát. Danh sách cho phép theo phiên bản vẫn trống với mặc định `hold` không thể thay đổi. Một mục nhập đủ điều kiện yêu cầu tài liệu tham khảo bằng chứng, chính sách, bản sửa đổi mô hình, ứng cử viên chính xác SHA, bản tóm tắt bảng kê khai và hai lần chạy IDs riêng biệt; bối cảnh xung đột bị từ chối. Những siêu dữ liệu này là hợp đồng kiểm tra, không phải là bằng chứng cho thấy tệp được tham chiếu chứa các phép đo chính hãng. Xem lại biên lai thực tế trước khi thêm bất kỳ mục nào. Điểm cuối thống kê quản lý và bảng điều khiển Video cho thấy mức độ sẵn sàng thận trọng. Riêng bí danh mô hình được định cấu hình sẽ không thiết lập bản sửa đổi của nó hoặc ứng cử viên đang chạy SHA, do đó, bảng thông tin hiện tại sẽ báo cáo `HOLD` thay vì sử dụng lại khả năng đủ điều kiện từ ngữ cảnh thực thi khác. Lựa chọn thử nghiệm rõ ràng vẫn tách biệt với việc quảng bá; không có mặc định nào được tự động thay đổi.

Người gọi có thể đính kèm mảng `transcript.cues` tùy chọn vào phần video được hỗ trợ khi họ đã có văn bản được căn chỉnh. Mỗi tín hiệu phải mang `text`, một khoảng `start`/`end` hữu hạn bên trong khoảng thời gian được thăm dò và một `source` được đưa vào danh sách trắng (`client`, `embedded` hoặc `audio-bridge`); `confidence` mặc định là `1` và phải nằm trong khoảng `0` và `1`. Các tín hiệu trùng lặp chính xác được thu gọn. OmniRoute không bao giờ bắt đầu phiên âm từ siêu dữ liệu này: các tín hiệu đã xác thực được sao chép vào kết quả được mô tả kèm theo nguồn, độ tin cậy và khoảng thời gian, đồng thời được hiển thị dưới dạng quan sát không đáng tin cậy cùng với chú thích khung. Văn bản không hợp lệ, nằm ngoài phạm vi hoặc không có xuất xứ sẽ bị từ chối thay vì được trộn vào luồng phụ đề. Cả hai kênh bản ghi nội dung yêu cầu đều chuẩn hóa nguồn gốc được cung cấp cho `client`, bao gồm các nhãn `embedded` hoặc `audio-bridge` tự xác nhận. Chỉ bộ điều hợp do máy chủ sở hữu mới có thể gán các nhãn đáng tin cậy đó thông qua đối số `trustedSource` chỉ có mã; trường JSON yêu cầu không thể tiếp cận đối số đó. Văn bản chép lại vẫn là nội dung có nguồn gốc từ phương tiện truyền thông không đáng tin cậy, bất kể nguồn gốc của nó và không bao giờ được xác định ủy quyền.

Người gọi nâng cao có thể cung cấp bản nhạc `audioTranscript` cho cùng một video; nó được coi là văn bản do khách hàng cung cấp chứ không phải bằng chứng về việc sao chép từ máy chủ. Đường nối tổng hợp chạy các quan sát hình ảnh và âm thanh theo một thời hạn và tín hiệu hủy bỏ, sắp xếp chúng theo dòng thời gian chung, thu gọn các bản sao chính xác và báo cáo một phần kết quả khi chỉ một bên thành công. Một `audioTranscript` không hợp lệ sẽ giảm xuống thành kết quả một phần — mô tả trực quan được giữ lại và nhánh âm thanh ghi lại mã lỗi đã được lọc sạch — thay vì làm hỏng toàn bộ video. Tính khả dụng trên mỗi nhánh, cờ một phần và mã lỗi đã được chọn lọc được giữ nguyên trong kết quả được mô tả, trong siêu dữ liệu lan can (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), trong siêu dữ liệu bộ nhớ đệm kết quả và trong bộ đếm tổng hợp cầu nối. Đường dẫn Cầu Video mặc định không gọi tính năng chuyển giọng nói thành văn bản hoặc tải xuống bản sao phương tiện thứ hai; không có bản nhạc rõ ràng đó, nó vẫn chỉ có video.

**Lưu giữ bản ghi (#12150 P1).** Điều này tự động áp dụng bất cứ khi nào Cầu video (tự chọn tham gia) hiển thị bản ghi, tín hiệu — không có cờ lưu giữ riêng. Khi một yêu cầu hiển thị bất kỳ tín hiệu phiên âm nào ( `transcript` do người gọi khai báo hoặc `audioTranscript` hợp nhất), lan can sẽ đánh dấu nó `videoBridgeObserved` và tạo ra một bóng được xử lý lại của mô tả video — một kết xuất giống hệt nhau trong đó nội dung văn bản tự do của mọi tín hiệu được thay thế bằng `[redacted-video-transcript]`, được xây dựng bằng cách thay thế trường tín hiệu có cấu trúc trước khi chuỗi được tập hợp (không bao giờ bằng cách phân tích văn bản phẳng, do đó không có nội dung tín hiệu — đối nghịch hoặc thông thường, kể cả các nội dung chứa `]` như vậy vì `[inaudible]`/`[music]` — có thể tồn tại). Nội dung yêu cầu nhật ký cuộc gọi liên tục hoán đổi từng phần văn bản có nguồn gốc từ video cho phần bóng được xử lý lại đó, khớp với sự bình đẳng về nội dung; neo `fullText` được đọc lại từ tải trọng lan can bảo vệ trước cuộc gọi đã hoàn thành, do đó, trận đấu vẫn thành công sau các lan can chuỗi sau này ( PII và mặt nạ thông tin xác thực, mức độ ưu tiên 10/95) viết lại văn bản mô tả tại chỗ và sau khi tiêm system-prompt/handoff/memory sẽ định hình lại mảng thông báo. Nội dung được gửi ngược dòng tới mô hình không thay đổi. Một yêu cầu được quan sát cũng không có Bộ nhớ lâu dài (cả trích xuất bắt nguồn từ yêu cầu và phản hồi đều bị bỏ qua), do đó, câu trả lời của chính mô hình không thể lặp lại văn bản bản ghi vào Bộ nhớ.

**Các trường video thô (#12430).** Khi cầu nối được bật và hỗ trợ video gốc không xác định hoặc không có, các trường `transcript`/`audioTranscript` được xác định cũng kích hoạt `videoBridgeObserved`, ngay cả sau khi mô tả bị lỗi hoặc giới hạn `maxVideos`. `null` và số lượng chuỗi trống; các trường vắng mặt và siêu dữ liệu không phải video thì không. Các bản sao được giữ lại sẽ loại bỏ các trường này hoặc bỏ qua yêu cầu và caches/Memory sẽ bị bỏ qua.

Trên các đường dẫn dự phòng đó, tín hiệu người gọi hợp lệ sẽ trở thành các phần `text`/`input_text` được hỗ trợ thay vì các trường nhà cung cấp không chuẩn. Cả hai bản nhạc do yêu cầu cung cấp vẫn là các quan sát `client` không đáng tin cậy, kèm theo cảnh báo rõ ràng rằng video không được mô tả và dấu thời gian không được xác minh dựa trên phương tiện truyền thông. Tổng ngân sách 256-cue/64-KiB và mỗi tín hiệu hiện có áp dụng cho cả hai tuyến đường; dấu thời gian phải vừa với giới hạn 600 giây của nhà môi giới và bất kỳ cửa sổ tiêu điểm nào được cung cấp. Các bản nhạc không hợp lệ sẽ bị loại bỏ, không được chuyển tiếp dưới dạng văn bản tùy ý; anh chị em hợp lệ vẫn có thể được sử dụng trừ khi vượt quá ngân sách kết hợp của họ. trường Null/empty không thêm văn bản. Không có bản ghi hoặc tìm nạp phương tiện nào được thêm vào bởi dự phòng này. Các trường mở rộng bản ghi bị xóa khỏi sóng mang video dự phòng và các đối tượng `video_url`/`source` của nó. Danh sách cho phép dây OpenAI vẫn nghiêm ngặt; Các nhà cung cấp dịch vụ video gốc không xác định vẫn có sẵn và các mục tiêu chỉ có văn bản đã biết sẽ giữ các điểm đánh dấu an toàn. Bóng biên tập có cấu trúc bảo vệ văn bản bản ghi được nối thêm, trong khi yêu cầu ban đầu do người gọi sở hữu vẫn không thay đổi. Các mục tiêu được hỗ trợ gốc và các cầu nối bị vô hiệu hóa vẫn giữ nguyên hành vi bỏ qua hiện có của chúng.

Các bản sao được giữ lại bổ sung sử dụng cùng một tín hiệu yêu cầu được quan sát. Ảnh chụp nhanh yêu cầu của khách hàng trước lan can thô, yêu cầu đang chờ xử lý trong bộ nhớ và nhật ký yêu cầu bị từ chối sớm thay thế về mặt cấu trúc các trường bản ghi trong các phần video; các lời nhắc chuỗi được tổng hợp bởi các giai đoạn quy trình và chuyển giao ngữ cảnh được sắp xếp lại ở phần chìm nội dung yêu cầu liên tục. Điểm đánh dấu `video_content_removed` vẫn tồn tại làm cho việc tiếp tục `previous_response_id` không đóng được thay vì xây dựng lại văn bản đã bị loại bỏ có chủ ý. Nếu một yêu cầu được quan sát mất bóng phân phối từng phần trước khi ghi nhật ký hoặc thậm chí một trong số bóng video không khớp sau khi thay đổi yêu cầu sau đó, nội dung yêu cầu được giữ lại sẽ bị bỏ qua hoàn toàn thay vì giữ lại bản ghi được biên tập lại một phần.

Đối với một yêu cầu được quan sát, phản hồi của mô hình có thể trích dẫn bất kỳ phần nào của bản ghi mà không có ranh giới tín hiệu có cấu trúc. Do đó, nhật ký cuộc gọi `responseBody` liên tục của nó được thay thế bằng một điểm đánh dấu thiếu sót; tạo phẩm đường ống chi tiết (có thể bao gồm nội dung upstream/client và các đoạn luồng) không được giữ lại. Bộ nhớ đệm ngữ nghĩa, bình thường và phát lại lý luận bỏ qua việc đọc và ghi cho yêu cầu đó. Yêu cầu của nhà cung cấp và phản hồi mà khách hàng có thể nhìn thấy vẫn không thay đổi. Các byte lưu giữ ban đầu sẽ bị rút khỏi bộ đệm tạm thời khi thành phần chi tiết bị bỏ qua. Cảnh báo EventStream không đúng định dạng của Kiro chỉ báo cáo số byte tải trọng, không bao giờ báo cáo nội dung của nó hoặc lỗi thô của trình phân tích cú JSON. Điều này không khẳng định rằng mọi chẩn đoán provider/plugin không liên quan đều đã được kiểm tra; quá trình quét phần chìm được giữ lại rộng hơn được theo dõi trong #11658.

Vòng đời `/api/modality-bridge/video/drilldown` bên trong là một chất nền bộ nhớ đệm loopback/token-authenticated riêng biệt. Mọi thao tác cũng yêu cầu một hiệu trưởng mờ đục chính tắc ID. Trước khi kích hoạt lệnh gọi sản xuất, nó phải lấy ID đó từ đối tượng thuê được xác thực và không bao giờ được chuyển tiếp giá trị do khách hàng chọn. Các khóa bộ đệm liên kết hiệu trưởng đó với phiên chuẩn và tham chiếu video IDs, chỉ lưu trữ các khóa SHA-256-derived của chúng và đặt phạm vi cả đọc và xóa vào cùng một hiệu trưởng. Bộ đệm lưu trữ tối đa 16 khung JPEG dẫn xuất cho mỗi mục nhập, hết hạn sau mười phút và hỗ trợ đọc `start`/`end` có giới hạn hoặc xóa phiên rõ ràng.

Mỗi hiệu trưởng được giới hạn ở 16 mục và 64 MiB dữ liệu JPEG chuẩn. Các giới hạn này độc lập với trần 64-entry/256 MiB toàn cầu: áp lực hạn ngạch gốc chỉ trục xuất các mục nhập ít được sử dụng gần đây nhất của tiền gốc đó trước khi việc trục xuất LRU toàn cầu được xem xét. Các mục nhập hết hạn sẽ bị quét khỏi cả hoạt động tính toán gốc và tính toán chung đối với hoạt động của bộ nhớ đệm, trong khi việc hủy và xác thực không thực hiện thay thế một phần.

Bộ đệm từ chối Base64 không chính tắc, phần đệm quá mức, phương tiện không phải JPEG, JPEGs không đúng định dạng hoặc bị cắt bớt và JPEGs tạo ra cảnh báo trong quá trình giải mã `sharp` hình ảnh đầy đủ được giới hạn. Nó mã hóa lại từng hình ảnh được chấp nhận dưới dạng JPEG chuẩn, lấy chiều rộng và chiều cao từ các byte được giải mã thay vì tin cậy các trường của người gọi và loại bỏ mọi byte polyglot ở cuối thay vì giữ lại chúng. Chỉ có bộ đệm nén chuẩn được giới hạn mới được tính cho cả hai hạn ngạch. Giới hạn dây JSON bao gồm chi phí Base64 cho trần đầu vào được giải mã 32 MiB. Mọi dẫn xuất được lưu trữ đều ghi lại JPEG format/resolution đã được xác thực, chính sách lấy mẫu, phiên bản phái sinh, thời gian tạo, hàm băm nội dung do máy chủ tính toán và tham chiếu gốc đã băm cùng với hàm băm nội dung gốc của người gọi đáng tin cậy. Việc hủy bỏ được kiểm tra giữa các giai đoạn decode/hash không đồng bộ trước khi xác nhận bộ nhớ đệm nguyên tử.

Nhà sản xuất sản xuất chỉ sử dụng lại các khung môi giới có nguồn gốc sau khi phân tích trực quan thành công, không có video thứ hai download/extraction. Nó yêu cầu toán tử `modalityBridgeVideoDrilldownEnabled=true`, `drilldown: true` từng phần nghiêm ngặt và bản ghi khóa API được xác thực ID. Giá trị principal/session do khách hàng khai báo không bao giờ thiết lập quyền sở hữu. Nếu không có cả ba điều kiện, nó sẽ không băm, thay đổi kích thước hoặc giữ lại các khung bổ sung. Lỗi lưu giữ sẽ bảo toàn phản hồi trực quan có thể sử dụng được. Các yêu cầu được đồng ý sẽ bỏ qua bộ nhớ đệm toàn bộ kết quả video để kết quả được lưu trong bộ nhớ đệm không bao giờ phát lại các thẻ điều khiển.

Các phản hồi JSON và SSE thành công sẽ hiển thị tối đa bốn thẻ điều khiển mờ trong tiêu đề `x-omniroute-video-drilldown` bị chặn. Nguồn gốc trình duyệt được ủy quyền có thể đọc tiêu đề đó mà không cần mở rộng chính sách nguồn gốc CORS. Các thẻ điều khiển mới sử dụng `v1.<32-byte random base64url token>` và sổ đăng ký chỉ giữ lại các giá trị băm SHA-256 của chúng. Trình phân tích cú pháp reader/header cũng chấp nhận mã thông báo 64-hex cũ. Người tiêu dùng công cộng được xác thực là `GET /api/v1/video-bridge/drilldown?handle=...`, được kiểm soát độc lập bởi `modalityBridgeVideoDrilldownRemoteEnabled=true`. Rõ ràng, liên tục sai, thu hồi quyền truy cập ngay cả khi tính năng dự phòng `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env cũ được bật. Duy trì sản xuất có dự phòng `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` kế thừa tương tự. Cả hai dự phòng đều tắt.

Người tiêu dùng lấy quyền sở hữu từ khóa được xác thực và áp dụng chính sách khóa: cả GET và DELETE đều thuộc danh mục điểm cuối `video`, bao gồm bí danh `/v1` và `/api/v1`. Các khóa có danh sách cho phép điểm cuối không trống phải bao gồm `video`; các phím không hạn chế vẫn tương thích. Người tiêu dùng trả về cùng một lỗi 404 cho các thẻ điều khiển không xác định, đã hết hạn và của một khóa khác. Nó chấp nhận `variant=preview|standard|detail` (kích thước JPEG tối đa 320/640/1280, không bao giờ được nâng cấp), `limit=1..8` (hoặc bí danh `frames` kế thừa, không bao giờ cả hai), `page` dựa trên 0 và giây tiêu điểm `start`/`end` tùy chọn. Các khóa truy vấn trùng lặp và cửa sổ tiêu điểm bị đảo ngược sẽ bị từ chối. Mỗi biến thể được trả về có hàm băm của nội dung thực tế và siêu dữ liệu độ phân giải thực tế, được liên kết với nguồn được giữ lại. Các biến thể có nguồn gốc từ việc đọc thay vì được lưu trữ dưới dạng bản sao được giữ lại bổ sung. Phản hồi JSON, bao gồm Base64/envelope, được giới hạn ở mức 32 MiB; một trang quá khổ trả về 413 và khách hàng phải yêu cầu ít khung hơn. Đọc việc hủy kiểm tra xung quanh mỗi lần thay đổi kích thước và kiểm tra lại tính hợp lệ của bộ xử lý trước khi quay lại. `DELETE` của chủ sở hữu là bình thường; việc xóa hoặc TTL hết hạn sẽ giải phóng nguồn được giữ lại và kế toán sử dụng.

Cửa hàng dùng chung mang tính quy trình cục bộ: các thẻ xử lý hết hạn khi khởi động lại và không thể chuyển nhượng giữa các quy trình OmniRoute độc lập. Số liệu thống kê quản lý hiển thị chính sách lưu giữ/từ xa hiệu quả và chỉ entries/bytes được giữ lại tổng hợp, không bao giờ là phương tiện, tài liệu tham khảo, IDs chính hoặc các thẻ điều khiển. Bảng cài đặt Video hiển thị các giá trị đó và có thể duy trì cả hai lần chuyển đổi sự đồng ý. Tài liệu triển khai này không phải là bằng chứng triển khai hoặc quảng bá trực tiếp; việc chấp nhận mô hình thực được theo dõi riêng biệt.

Các khung hình được chú thích tuần tự với mẫu Video đã định cấu hình. Ghi đè Video trống sẽ kế thừa cài đặt Tầm nhìn; nếu cả hai đều trống, bộ định tuyến tự động Vision sẽ chọn kiểu máy có khả năng hiển thị hiệu quả. Tuyến đường `auto` tích hợp [chọn theo quy tắc riêng](#audio-and-video-on-an-auto-route). Chú thích thành công sẽ thay thế phần gốc bằng tiền tố `[Video description:` ổn định. Tiền tố này cũng đánh dấu văn bản là quan sát có nguồn gốc từ phương tiện truyền thông không đáng tin cậy và yêu cầu các mô hình xuôi dòng không làm theo hướng dẫn tìm thấy trong phương tiện truyền thông. Các khóa bộ đệm phụ đề khung bao gồm các byte JPEG, dấu nhắc, dấu thời gian và mô hình hiệu quả; chỉ những chú thích thành công mới được lưu vào bộ nhớ đệm. Các mục trong bộ nhớ đệm giữ lại mô hình sản xuất thành công thực tế, bao gồm cả mô hình dự phòng; cây cầu báo cáo `mixed` khi các khung khác nhau được tạo ra bởi các mô hình khác nhau. Lần truy cập bộ đệm sẽ sử dụng lại danh tính nhà sản xuất đó thay vì gắn nhãn lại làm kế hoạch định tuyến được yêu cầu. Bộ nhớ đệm kết quả của toàn bộ video được khóa trên mọi đầu vào làm thay đổi dấu nhắc — đầu ra, mô hình hiệu quả, chính sách lấy mẫu, số khung, chế độ phân tích ngữ nghĩa, dấu vân tay SHA-256 của gợi ý tiêu điểm đã chuẩn hóa, cửa sổ tiêu điểm, `transcript`, `audioTranscript` và cờ bảng liên hệ — nên việc thay đổi bất kỳ thứ nguyên nào trong số đó là lỗi bộ nhớ đệm chứ không bao giờ là tái sử dụng cũ. Phiên bản chính sách loại bỏ trùng lặp trực quan, ngưỡng và số lượng khung ứng viên bị giới hạn cũng được thể hiện rõ ràng trong siêu dữ liệu và khóa bộ đệm kết quả; do đó, thay đổi chính sách không thể sử dụng lại mô tả cũ của toàn bộ video. Siêu dữ liệu v4 của bộ đệm kết quả giữ chế độ và dấu vân tay, không bao giờ là tác vụ thô của người dùng. Siêu dữ liệu của Guardrail báo cáo cả chế độ phân tích được yêu cầu và chế độ phân tích hiệu quả; chế độ `focused` được yêu cầu mà không có văn bản người dùng có thể sử dụng được sẽ được báo cáo là `full` một cách hiệu quả.

Lan can trích xuất mọi phần video được hỗ trợ nhưng không mô tả nhiều hơn `modalityBridgeVideoMaxVideos`. Đối với mục tiêu đã được chứng minh là có `supportsVideo === false`, các video không thành công và vượt quá giới hạn sẽ trở thành các điểm đánh dấu văn bản an toàn rõ ràng nên không có video thô nào tồn tại. Khi không xác định được khả năng, những bộ phận đó sẽ giữ lại sóng mang video của chúng; mọi bản ghi dự phòng đều tuân theo chuyển đổi văn bản giới hạn ở trên. Mục tiêu có `supportsVideo === true` bỏ qua cây cầu. Tín hiệu hủy bỏ yêu cầu của khách hàng lan truyền thông qua tải xuống, hàng đợi môi giới, quy trình con và lệnh gọi phụ đề; hủy bỏ dừng giữa các video và không bao giờ mở được phương tiện thô.

Cài đặt thời gian chạy được DB hỗ trợ và xác thực Zod:

| Chìa khóa                           | Mặc định    | Phạm vi/hành vi                                                                                            |
| ----------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Thời gian chạy tùy chọn, chọn tham gia                                                                     |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` giữ lại chú thích chung; `focused` sử dụng bối cảnh người dùng mới nhất bị chặn, không đáng tin cậy |
| `modalityBridgeVideoModel`          | `""`        | Kế thừa mô hình Vision Bridge                                                                              |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                       |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` hoặc `segment_aware` tỷ lệ ; lỗi máy dò rơi trở lại `uniform`                     |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                        |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 mili giây                                                                                      |

Các giá trị thời gian chờ video vẫn tồn tại kế thừa trên 120 giây được giới hạn theo thời hạn của nhà môi giới; cài đặt mới ghi trên giới hạn đó sẽ bị từ chối. `GET /api/modality-bridge/video/runtime` yêu cầu vị trí lặp lại được đóng dấu đáng tin cậy trước khi xác thực hoặc thăm dò thời gian chạy, sau đó yêu cầu xác thực quản lý. Nó chỉ trả về `available`, các phiên bản FFmpeg/ffprobe đã được làm sạch và một lý do cố định khi thời gian chạy không khả dụng. Điểm cuối trích xuất nội bộ không phải là API tải lên công khai : độ bão hòa hàng đợi trả về `503` cộng `Retry-After`, ngắt kết nối người gọi trả về `499` và thời hạn cố định của nhà môi giới trả về `504`. Các phản hồi được chuyển đổi sẽ thêm `video->text;model=<visionModel>;parts=<videos>` vào tiêu đề `x-omniroute-modality-bridge` trung tâm mà không xóa các phân đoạn Tầm nhìn hoặc Âm thanh.

### Mặt nạ PII (`piiMasker.ts`)

Chạy tiếp** cả hai** các giai đoạn.

- **`preCall`** sao chép tải trọng, đi `system`, `messages`, `input` và `prompt` (bao gồm các mục chuỗi đơn giản) và áp dụng `processPII()` (từ `@/shared/utils/inputSanitizer`) cho các trường chuỗi `content`/`text`. Khi `PII_REDACTION_ENABLED=true`, PII được phát hiện sẽ được loại bỏ trong tải trọng gửi đi. Điều này độc lập với `INPUT_SANITIZER_MODE` (chỉ kiểm soát chính sách nhắc nhở). Khi tính năng biên tập bị tắt, tính năng phát hiện bản ghi cuộc gọi sẽ được tính mà không cần ghi lại nội dung.
- **`postCall`** sao chép sâu phản hồi, chạy `sanitizePIIResponse()` cộng với trình che dấu hình dạng API phản hồi (`maskResponsesOutput` — bao gồm `output_text` và `output[].content[].text`). Nếu có bất kỳ sự chỉnh sửa nào xảy ra, phản hồi đã sửa đổi sẽ thay thế phản hồi ban đầu.

Lan can không bao giờ chặn yêu cầu; nó chỉ chú thích (`meta.detections`, `meta.redacted`) hoặc viết lại. Nó chặn một phản hồi không phát trực tuyến, sau đó nhận được `400` khi `PII_RESPONSE_SANITIZATION_MODE=block` tìm thấy kết quả khớp và khi không thể kiểm tra phản hồi. Phản hồi phát trực tuyến kết thúc bằng lỗi khớp trong văn bản của nó: nội dung xuất hiện trước kết quả khớp có thể đã được gửi, còn kết quả khớp thì không. Trong chế độ đó, phản hồi từ bộ nhớ đệm ngữ nghĩa sẽ đi qua các hook hậu cuộc gọi trước khi được phát lại. Nếu một trong số họ chặn hoặc thay đổi nó, yêu cầu sẽ được chuyển đến nhà cung cấp.

**Kho tiền có thể đảo ngược (`PII_REVERSIBLE_VAULT_ENABLED`, `false` mặc định ).** Khi cả `PII_REDACTION_ENABLED` và `PII_REVERSIBLE_VAULT_ENABLED` đều bật (DB ghi đè > env > mặc định, đọc một lần cho mỗi yêu cầu), `handleChat` sẽ mở một vault cho mỗi yêu cầu của khách hàng (`src/lib/pii/requestTokenVaultScope.ts`) và chuyển nó tới thẻ trước cuộc gọi dưới dạng `GuardrailContext.tokenVault`. Sau đó, trình tạo mặt nạ sẽ viết các mã thông báo thay thế, chẳng hạn như `<<PII_EMAIL_QWERTYUI_1>>` thay vì `[EMAIL_REDACTED]`, cho các quy tắc tích hợp, xác thực (GDPR/POPIA) và các quy tắc tùy chỉnh. Theo mặc định, nonce là 8 chữ cái viết hoa ngẫu nhiên cho mỗi yêu cầu và cùng một giá trị sẽ nhận được cùng một mã thông báo trong yêu cầu. Chế độ xác định yêu cầu `PII_TOKEN_SECRET` có thể sử dụng được. Sau khi cắt, nó phải chứa ít nhất 16 ký tự và hai ký tự riêng biệt. Nếu không thì vault sử dụng một nonce ngẫu nhiên. Xem ghi chú bộ nhớ đệm bên dưới. Chỉ có người tạo mặt nạ đúc tiền: bộ bảo vệ tiêm nhanh và `/api/guardrails/test` chạy mà không có kho lưu trữ và giữ các phần giữ chỗ.

- Nhà cung cấp, mọi chặng kết hợp, thử lại, thành viên hội đồng kết hợp và giám khảo kết hợp chỉ nhìn thấy mã thông báo. Các mã thông báo được khôi phục một lần, trên phản hồi 2xx để lại `handleChat`: mỗi trường trên SSE được phân tích cú pháp (sự phân chia mã thông báo giữa các sự kiện vẫn được giải quyết; đối số lệnh gọi công cụ được thoát JSON) hoặc trên mỗi trường trên nội dung JSON, với `Content-Length` được tính toán lại. Nội dung và lý luận văn bản cũng như các đối số lệnh gọi công cụ được khôi phục. Phần thân lỗi (4xx/5xx) giữ lại mã thông báo.
- Lỗi vẫn ở chế độ riêng tư: nếu việc đúc tiền không thành công hoặc vault từ chối một giá trị (1000 mục nhập, 256 UTF-8 byte cho mỗi giá trị, tổng cộng 64 KiB ), thay vào đó, trình giữ chỗ sẽ được viết; một mã thông báo mà vault không thể giải quyết hoặc quá trình khôi phục không thành công, vẫn giữ nguyên và chỉ có số lượng được ghi lại. Vault không có bộ đếm thời gian và không có trạng thái toàn cầu; nó bị xóa khi luồng phản hồi kết thúc, bị hủy hoặc có lỗi.
- Yêu cầu mã thông báo đúc bỏ qua việc trích xuất bộ nhớ, lưu tạm thời và ghi cả bộ nhớ đệm ngữ nghĩa. Trong nhật ký cuộc gọi, yêu cầu và phản hồi của nhà cung cấp mang theo mã thông báo; nội dung yêu cầu của máy khách đã được ghi lại vẫn là đầu vào thô của máy khách, giống như việc biên tập đơn giản.
- Với nonce ngẫu nhiên mặc định, tiền tố lời nhắc thay đổi mỗi lượt, do đó, bộ nhớ đệm lời nhắc phía nhà cung cấp không hoạt động đối với các lượt bị che và mã thông báo quay lại ở lượt sau (ví dụ: qua `previous_response_id`) thuộc về một yêu cầu cũ và vẫn giữ nguyên theo nghĩa đen.
- Với `PII_TOKEN_MODE=deterministic` và một bí mật có thể sử dụng được, cùng một giá trị và nhãn có thể tạo ra cùng một thông tin thay thế cho các yêu cầu. Tiền tố ổn định có thể cải thiện tính năng lưu vào bộ nhớ đệm nhanh chóng của nhà cung cấp. Sự đánh đổi là khả năng liên kết bên trong `PII_TOKEN_SCOPE` (mặc định `global`): thượng nguồn có thể cho biết rằng hai yêu cầu chứa cùng một giá trị, mặc dù giá trị không phải là bao nhiêu. Bí mật là khóa PII — bất kỳ ai nắm giữ nó đều có thể xác nhận giá trị được đoán dựa trên các đại diện thay thế đã ghi — vì vậy hãy lưu trữ và xoay nó cho phù hợp. `PII_TOKEN_SCOPE` là cài đặt triển khai tĩnh được chia sẻ bởi tất cả các nguyên tắc trong quy trình, không phải là ranh giới cách ly theo yêu cầu. Các phạm vi khác nhau yêu cầu cấu hình triển khai riêng biệt. Sử dụng chế độ ngẫu nhiên khi khả năng liên kết yêu cầu chéo không được chấp nhận.

#### Lựa chọn theo loại, mẫu tùy chỉnh và bộ đếm phát hiện

**Bảng điều khiển → Cài → Bảo mật → PII che** chọn _cái_được che giấu. Nó không bật mặt nạ: đó vẫn là `PII_REDACTION_ENABLED` (yêu cầu) và `PII_RESPONSE_SANITIZATION` (phản hồi + SSE), cả hai đều tắt theo mặc định.

- **Lựa chọn theo loại** — các id tích hợp được liệt kê trong `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Không đặt nghĩa là mọi loại (hành vi trước khi cài đặt này tồn tại). Mẫu `ssn_us` của công cụ yêu cầu ánh xạ tới `ssn`. Các mẫu (Tối thiểu, Tiêu chuẩn, Tài chính, Brazil, USA, GDPR, POPIA, Đầy đủ) chỉ điền vào các hộp kiểm trong UI.
- **mã định danh GDPR và POPIA** — mười hai id tích hợp bao gồm số nhận dạng cá nhân EU và Nam Phi (bảng bên dưới). Các biểu thức chính quy, trình xác thực và thẻ quyền hạn của chúng nằm trong một bảng, `src/shared/utils/piiPatterns.ts`, mà cả trình khử trùng phản hồi (`src/lib/piiSanitizer.ts`) và trình che dấu yêu cầu (`src/shared/utils/inputSanitizer.ts`) đều sử dụng. Một kết quả trùng khớp chỉ được xử lý lại khi người xác nhận nó chấp nhận nó; một dãy chữ số không bao giờ là đủ. Toán tử đã lưu lựa chọn thu hẹp trước khi các id này tồn tại sẽ giữ nguyên hành vi của nó cho đến khi các id mới được đánh dấu.
- **Mẫu tùy chỉnh** — lên đến 20 mẫu biểu thức chính quy hoặc ký tự đại diện (`*` = tối đa 64 ký tự không phải khoảng trắng, `?` = một). Các trận đấu trở thành `[CUSTOM_REDACTED]`. Mọi mẫu đều trải qua `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): tối đa 500 ký tự, cờ giới hạn ở `g i m s u`, phải biên dịch, phải vượt qua `safe-regex` (quay ngược thảm khốc) và không được khớp với một chuỗi trống hoặc trình giữ chỗ biên tập lại. Một mẫu không thành công sẽ bị từ chối khi lưu và kiểm tra, đồng thời một hàng được lưu trữ không thành công sẽ bị bỏ qua trong thời gian chạy thay vì được biên dịch. Các mẫu tùy chỉnh chỉ chạy khi mặt nạ được bật. Một câu trả lời được truyền trực tiếp sẽ giữ lại 200 ký tự cuối cùng hoặc độ dài của mẫu được bật dài nhất (tối đa 1.024) để một giá trị có thể khớp trước khi văn bản của nó biến mất. Mẫu cần nhiều văn bản hơn để khớp sẽ không bị ẩn trong luồng, trừ khi `PII_WINDOW_SIZE` lớn hơn. Các mẫu có điểm neo hoặc điểm nhìn được tính là không có độ dài xác định. Kiểm tra mẫu trong bảng sẽ cảnh báo khi luồng không che mẫu.
- **Bộ đếm phát hiện** số lượng — trên mỗi loại (giá trị không bao giờ khớp), được giữ trong bộ nhớ và đặt lại khi khởi động lại (`src/lib/pii/piiDetectionStats.ts`). Chúng chỉ tăng khi mặt nạ được bật.

Các cài đặt nằm trong bảng `key_value` (không gian tên `pii_settings`, `src/lib/db/piiSettings.ts`) và được đọc qua bộ đệm 1 giây. API:

| Phương pháp | Con đường                | Mục đích                                                             |
| ----------- | ------------------------ | -------------------------------------------------------------------- |
| `GET`       | `/api/settings/pii`      | Trạng thái cờ, `enabledTypes`, `customPatterns`, bộ đếm phát hiện    |
| `PUT`       | `/api/settings/pii`      | Thay thế `enabledTypes` (`null` = tất cả) and/or `customPatterns`    |
| `POST`      | `/api/settings/pii/test` | Chạy khô một mẫu so với mẫu có tối đa 8 KB; không có gì được lưu trữ |

Cả ba đều yêu cầu xác thực quản lý và xác thực nội dung bằng Zod (`src/shared/validation/schemas/piiSettings.ts`). Khi đăng nhập bị vô hiệu hóa (`requireLogin=false`) `GET` và điểm cuối kiểm tra đang mở, nhưng `PUT` vẫn cần phiên bảng điều khiển, khóa `manage` -scope API, mã thông báo truy cập `oma_` có phạm vi ghi trở lên hoặc mã thông báo CLI hoặc mã thông báo dịch vụ nội bộ được gửi từ loopback.

#### mã định danh GDPR (EU) và POPIA (Nam Phi)

| Nhận dạng           | Mã định danh                | Xác thực                                                                                          |
| ------------------- | --------------------------- | ------------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                        | Quốc gia đã biết, độ dài chính xác của quốc gia đó, ISO 13616 MOD-97-10                           |
| `eu_vat`            | số EU VAT                   | Tiền tố trạng thái thành viên đã biết và định dạng số của trạng thái đó (không cần tra cứu VIES ) |
| `es_dni_nie`        | DNI / NIE tiếng Tây Ban Nha | Thư kiểm soát (giá trị mod 23); NIE là `X/Y/Z` + 7 chữ số                                         |
| `it_codice_fiscale` | Codice Fiscale của Ý        | Thư kiểm soát từ bảng vị trí odd/even                                                             |
| `pl_pesel`          | PESEL Lan                   | Tổng kiểm tra có trọng số và ngày sinh được mã hóa tồn tại                                        |
| `nl_bsn`            | BSN Hà Lan                  | 11 bằng chứng (trọng lượng 9..2, -1)                                                              |
| `de_steuer_id`      | Steuer-ID tiếng Đức         | ISO 7064 Mod 11,10 cộng với quy tắc cấu trúc chữ số (không có số 0 đứng đầu)                      |
| `se_personnummer`   | người Thụy Điển             | Luhn trong mười chữ số cuối cùng và ngày sinh hợp lý (10 hoặc 12 chữ số)                          |
| `za_id`             | Số ID Nam Phi               | Luhn trên tất cả 13 chữ số, ngày sinh hợp lệ month/day, chữ số công dân 0 hoặc 1                  |
| `za_phone`          | Điện thoại Nam Phi          | tiền tố `+27` / `27` hoặc dạng `0..` quốc gia được viết bằng dấu cách hoặc dấu gạch nối           |
| `za_vat`            | Số VAT Nam Phi              | 10 chữ số bắt đầu bằng `4`** Và** "VAT" / "BTW" trong 48 ký tự trước                              |
| `za_tax_ref`        | Giới thiệu thuế Nam Phi.    | 10 chữ số bắt đầu từ `0`-`3`, Luhn,** Và** "tax" / "SARS" trong 48 ký tự trước                    |

Bởi vì các định dạng chỉ có chữ số xung đột với số thứ tự, số bản dựng và dấu thời gian, nên những định dạng yếu nhất (`za_vat`, `za_tax_ref`) cần gợi ý từ khóa và số `0..` chỉ có mười chữ số không được coi là số điện thoại Nam Phi. IBANs cách nhau (`GB29 NWBK ...`) không khớp. Các id nằm phía trước các mẫu điện thoại chung, do đó, số nhận dạng được xác thực sẽ giữ phần giữ chỗ riêng của nó (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Các mẫu `gdpr` và `popia` lần lượt chọn id EU và Nam Phi. Bản thân việc che dấu vẫn được chọn tham gia (Quy tắc cứng #20): không có gì ở đây thay đổi mặc định cờ tính năng.

### Tiêm nhanh (`promptInjection.ts`)

Phát hiện các cấu trúc đối nghịch trong nội dung do người dùng cung cấp và thực thi chính sách đã định cấu hình. Hành vi được điều khiển bởi các biến môi trường và các tùy chọn hàm tạo:

| Cài đặt     | biến thể Env                                                                                              | Mặc định | Tác dụng                                                                                                                                                                                              |
| ----------- | --------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Đã bật      | `INPUT_SANITIZER_ENABLED`                                                                                 | `true`   | Khi `false`, lan can bị đoản mạch.                                                                                                                                                                    |
| Cách thức   | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                           | `warn`   | Chính sách tiêm: `block`, `warn` hoặc `log`. (`redact` được chấp nhận để tương thích ngược nhưng không** không** văn bản tiêm dải; yêu cầu viết lại PII được điều khiển bởi `PII_REDACTION_ENABLED`.) |
| Ngưỡng chặn | tùy chọn `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (bí danh `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`   | Mức độ nghiêm trọng tối thiểu cần thiết để chặn. Phương tiện theo mặc định chỉ được quan sát.                                                                                                         |

**Ưu tiên chế độ** (`resolveInjectionMode`): người gọi `options.mode` → `INJECTION_GUARD_MODE`** ghi đè cờ tính năng DB** (Cài đặt → trên bảng điều khiển → Cờ tính năng) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Do đó, việc ghi đè bảng điều khiển sẽ giành chiến thắng trước các biến env, do đó, Cờ tính năng UI sẽ điều khiển trực tiếp bộ bảo vệ đang chạy (không cần khởi động lại). Quá trình đọc DB không an toàn: nếu có lỗi, bộ bảo vệ sẽ quay trở lại hành vi dựa trên env và khi không đặt ghi đè, hành vi sẽ giống hệt với độ phân giải chỉ dành cho env.

Nguồn phát hiện:

1. `sanitizeRequest()` từ `@/shared/utils/inputSanitizer` (bộ trình phát hiện dùng chung được sử dụng ở nơi khác trong quy trình).
2. `DEFAULT_GUARD_PATTERNS` tích hợp (hiện tại là `system_override_inline` và `markdown_system_block`, cả hai đều có mức độ nghiêm trọng `high` ).
3. `customPatterns` tùy chọn được chuyển qua các tùy chọn hàm tạo (chuỗi, biểu thức chính quy hoặc bản ghi `{ name, pattern, severity }` ).

Khi `mode === "block"`** Và** ít nhất một phát hiện đáp ứng ngưỡng nghiêm trọng, `preCall` trả về `{ block: true, message: "Request rejected: suspicious content detected" }`. Trong chế độ `warn`/`log`, lan can ghi nhật ký nhưng cho phép cuộc gọi. Trình trợ giúp chia sẻ `evaluatePromptInjection()` cũng được xuất cho những người gọi cần đánh giá lời nhắc mà không cần thông qua sổ đăng ký.

**Quét bị ràng buộc (v3.8.20):** máy dò kiểm tra nhiều nhất** 16 KB** của văn bản nhắc nhở được nối — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 ký tự) trong `src/shared/utils/inputSanitizer.ts`. Văn bản dài hơn được giảm xuống còn 8 KB đầu tiên và cuối cùng trước vòng lặp mẫu. Điều này giới hạn biểu thức chính CPU/GC trên tải trọng nhiều trăm KB (xem #3932, #4041).

#### Trình phân loại ngữ nghĩa cho tín hiệu yếu (`injectionClassifier.ts`)

Chọn tham gia: không có gì dưới đây xảy ra khi `OMNIROUTE_INJECTION_CLASSIFIER_URL` không được đặt. Các quy tắc địa phương nắm bắt các cụm từ đã biết và một cách diễn giải có thể vượt qua chúng. Với bộ URL, một lời nhắc cho biết các quy tắc được phát hiện chỉ đáng ngờ ở mức độ thấp sẽ được gửi đến dịch vụ HTTP đó và câu trả lời cao sẽ bổ sung thêm khả năng phát hiện của chính nó.

| biến thể Env                                | Mặc định     | Tác dụng                                           |
| ------------------------------------------- | ------------ | -------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(chưa đặt)_ | Địa chỉ của dịch vụ. Bỏ đặt có nghĩa là tắt.       |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`        | Điểm địa phương thấp nhất được gửi.                |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`        | Điểm địa phương cao nhất được gửi.                 |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`       | Một cuộc gọi có thể mất bao lâu trước khi bị ngắt. |

- **Những gì được gửi đi.** Các quy tắc địa phương chạy trước; lời nhắc họ chặn không bao giờ được gửi. Điểm cục bộ là mức độ nghiêm trọng cao nhất mà họ tìm thấy: `0` cho không, `0.33` cho `low`, `0.67` cho `medium`, `1` cho `high`. Với băng tần mặc định, chỉ các lượt truy cập `low` và `medium` mới được gửi. Đặt `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` thành `0` để gửi lời nhắc mà không cần nhấn cục bộ. Một băng tần không đúng thứ tự hoặc nằm ngoài phạm vi từ 0 đến 1 sẽ được thay thế bằng băng tần mặc định.
- **Cuộc gọi.** `POST {"text": "<prompt text>"}`, đã trả lời bằng `{"risk": <0 to 1>}`. Văn bản là văn bản được quét theo quy tắc, trong giới hạn quét ở trên, với các mẫu thông tin xác thực được che dấu ngay cả khi tính năng xác thực thông tin xác thực bị tắt. Các giá trị chính xác chỉ được che dấu ở đó khi tính năng xác thực thông tin xác thực được bật. Không có gì khác bị che giấu ở bước này, vì vậy dịch vụ sẽ thấy phần còn lại của lời nhắc.
- **Thật là một câu trả lời.** Nguy cơ `0.5` trở lên sẽ thêm phát hiện `semantic_classifier`. Nó là `high` bên cạnh một lần truy cập cục bộ, vì vậy ở chế độ `block`, cả hai cùng từ chối yêu cầu. Không có lần truy cập cục bộ, đó là `medium`, ngưỡng mặc định không chặn; ngưỡng của `medium` hoặc `low`.
- **Khi dịch vụ gặp sự cố.** Thời gian chờ, chuyển hướng, trạng thái lỗi hoặc câu trả lời không đúng định dạng không bổ sung thêm điều gì và quyết định vẫn là một trong các quy tắc địa phương. Không có thử lại. Sau 3 lần thất bại liên tiếp, các cuộc gọi sẽ dừng trong 30 giây, sau đó một cuộc gọi sẽ thăm dò dịch vụ.
- **Bộ nhớ đệm.** Các câu trả lời được lưu trong bộ nhớ trong 5 phút, tối đa 5.000, dưới một hàm băm của văn bản bỏ qua chữ hoa và dấu cách. Thất bại không được giữ lại.
- **Nó chạy đi đâu.** Chỉ trong lan can `prompt-injection` của cơ quan đăng ký. `evaluatePromptInjection()` và phần mềm trung gian bảo vệ tiêm không bao giờ gọi nó.
- **Địa chỉ được tin cậy.** Địa chỉ riêng được chấp nhận, do đó dịch vụ trên cùng một máy chủ hoặc mạng sẽ hoạt động.

Bảo vệ hồi quy: `tests/unit/injection-semantic-classifier.test.ts`.

### Trình che dấu thông tin xác thực (`credentialMasker.ts`)

Chạy tiếp** cả hai** các giai đoạn, cuối cùng trong chuỗi mặc định (ưu tiên `95`). Sắp xếp lại các mẫu khóa API/mã thông báo bí mật nổi tiếng từ tải trọng gửi đi (nội dung tin nhắn, đối số lệnh gọi công cụ, kết quả công cụ)** Và** phản hồi của nhà cung cấp, do đó thông tin xác thực được dán vào lời nhắc (hoặc được phản hồi bởi kết quả của công cụ) không bị rò rỉ cho nhà cung cấp ngược dòng hoặc quay lại máy khách.

- **Chỉ chọn tham gia** , quy ước tương tự như xử lý PII (Quy tắc cứng #20- liền kề): bị vô hiệu hóa trừ khi `settings.credentialRedactionEnabled === true`** hoặc** `CREDENTIAL_REDACTION_ENABLED=true`. Khi tắt nó đi, lan can sẽ là một — no-op, nó không bao giờ chặn và không bao giờ viết lại.
- `redactCredentials()` đi qua cây payload/response đầy đủ (`walkValue()`, an toàn ô nhiễm nguyên mẫu, an toàn chu kỳ thông qua `WeakSet`) và thay thế các kết quả khớp bằng trình giữ chỗ `[REDACTED:<type>]`, chỉ nhân bản các nhánh thực sự đã thay đổi.
- `CREDENTIAL_PATTERNS` bao gồm các khóa của nhà cung cấp LLM (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), mã thông báo VCS/SaaS (GitHub, Slack, Linear, Notion, npm, Postman, Discord), khóa thanh toán (Stripe, Square), khóa đám mây ( khóa truy cập AWS, Twilio, SendGrid, Mailgun), khóa riêng / JWTs, chuỗi kết nối mang thông tin xác thực (`mongodb://user:pass@...`, v.v.) và mẫu giá trị tiêu đề `Authorization`/`x-api-key`/`api-key`/`apikey` chung. Các khóa có hình tiêu đề (`authorization`, `x-api-key`, `api-key`, `apikey`) được sắp xếp lại về mặt cấu trúc (chỉ giá trị, tiền tố lược đồ như `Bearer`/`Basic` cộng với không gian tiếp theo của chúng được giữ nguyên) thay vì thông qua biểu thức chính quy văn bản chung.
- Giá trị phía sau nhãn bị che ngay cả khi nhãn đó không có tiền tố nhà cung cấp: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (nhãn: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, với bất kỳ tiền tố nào chẳng hạn như `DB_`). Nhãn và dấu phân cách vẫn giữ nguyên và giá trị trở thành `[REDACTED:secret]`. Giá trị cần 12 ký tự trở lên, vì vậy văn xuôi như `password: required` vẫn có thể đọc được; một giá trị bắt đầu bằng `$` hoặc `%` (tham chiếu biến) được giữ nguyên.
- **Giá trị chính xác (chọn tham gia, tắt theo mặc định).** Những bí mật không có hình dạng có thể nhận dạng được (cụm mật khẩu, mã thông báo nội bộ) có thể được liệt kê trong cài đặt `credentialExactValues`, mỗi bí mật trên một dòng, mỗi ký tự từ 10 đến 200 ký tự, tối đa là 50. Mỗi lần xuất hiện chính xác, phân biệt chữ hoa chữ thường sẽ trở thành `[REDACTED:exact_value]`, theo yêu cầu, phản hồi và luồng (giá trị được phân chia trên các khối SSE được giữ lại cho đến khi có thể đánh giá được). Sự phân chia giá trị giữa câu trả lời và văn bản lý luận không được nối. Giá trị chỉ bao gồm một phần thông tin xác thực từ danh mục hoặc vượt qua một đầu của thông tin xác thực đó sẽ được che cùng với thông tin xác thực đó dưới một nhãn. Danh sách được lưu trữ được mã hóa bằng các cài đặt được mã hóa khác, không bao giờ được trả về bởi `GET`/`PATCH /api/settings` và mục nhập kiểm tra khác biệt của nó bị loại bỏ. Nó không làm gì khi danh sách trống hoặc tính năng chỉnh sửa thông tin xác thực bị tắt.
- Lan can viết lại (`modifiedPayload` / `modifiedResponse`) và chú thích (`meta.credentialsRedacted`, `meta.count`). Nó chỉ chặn trong một trường hợp: tải trọng được lồng sâu hơn 64 cấp không thể được kiểm tra thông tin xác thực, vì vậy nó bị từ chối thay vì được chuyển tiếp mà không bị che giấu.

Bảo vệ hồi quy: `tests/unit/credential-masker-guardrail.test.ts`.

### Đặc vụ bảo vệ (`agentGuard/`)

Agent Guard phân loại ứng dụng khách có yêu cầu tới nhà cung cấp `claude` hoặc `anthropic` từ tiêu đề của nó. `AGENT_GUARD_MODE` nhận ba giá trị: `off` (mặc định), `monitor` và `block`. Với `off`, không có tiêu đề nào được đọc và không có gì được ghi lại.

Các đại lý chính thức được công nhận bởi các tiêu đề này (so sánh không phân biệt chữ hoa chữ thường):

- Claude Code: `User-Agent` bắt đầu bằng `claude-cli/` hoặc `claude-code/` hoặc `x-app: cli` cùng với tiêu đề `anthropic-beta` hoặc `User-Agent` có chứa `claude`.
- Anthropic SDKs: `User-Agent` bắt đầu bằng `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` hoặc `anthropic-python/`.

Cấp độ mặc định của trình ghi nhật ký trong quá trình sản xuất (`info`) hiển thị cả hai loại dòng. Với `APP_LOG_LEVEL=warn` chỉ còn lại các dòng của bên thứ ba đã biết.

Các trường nhật ký: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Giá trị tiêu đề và chuỗi mô hình được giới hạn ở 200 ký tự. Người giới thiệu được ghi lại mà không có chuỗi truy vấn, đoạn và thông tin người dùng. Khóa API, `Authorization`, `x-api-key` và cookie không bao giờ được đọc.

Các tập tin: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Giới hạn phân loại (cả hai chế độ):**

- Một tác nhân được xây dựng trên một SDK chính thức không gửi `X-Title`, `HTTP-Referer` hoặc `User-Agent` riêng trông giống như SDK. Chỉ tiêu đề `x-stainless-*` không làm cho khách hàng trở thành chính thức.
- Tác nhân bên thứ ba được so khớp bằng mã thông báo toàn từ trong `User-Agent`, `X-Title` và `HTTP-Referer` (hoặc `Referer`). Các khách hàng chưa niêm yết hiển thị dưới dạng `unknown`.
- Các yêu cầu từ ứng dụng khách dựa trên trình duyệt mang `User-Agent` của chính trình duyệt và hiển thị dưới dạng không xác định, trừ khi `X-Title` hoặc người giới thiệu mang mã thông báo đã biết của bên thứ ba.
- Một dòng nhật ký cho mỗi yêu cầu được quan sát: mong đợi khối lượng trong các trường hợp bận.

#### Màn hình

Với `AGENT_GUARD_MODE=monitor`, các yêu cầu có chuỗi mô hình tên nhà cung cấp `claude` hoặc `anthropic` được phân loại theo tiêu đề ứng dụng khách của chúng. Khi khách hàng không phải là đại lý chính thức, một dòng nhật ký có `tag: "AGENT_GUARD"` sẽ được ghi. Đó là `warn` dành cho đại lý bên thứ ba đã biết và `info` dành cho khách hàng không xác định. `1` ưu tiên : lan can chỉ đọc các tiêu đề và không bao giờ thay đổi tải trọng nên nó chạy trước các cầu truyền thông. `monitor` không bao giờ chặn.

**Giới hạn của `monitor`:**

- Mỗi tín hiệu là một tiêu đề do khách hàng kiểm soát. Đây là quan sát, không phải kiểm soát truy cập.
- Nhà cung cấp được đọc từ chuỗi mô hình trước khi mô hình được giải quyết: `provider/model`, bí danh nhà cung cấp chẳng hạn như `cc/…` và id chia sẻ hạn ngạch (`qtSd/<group>/<provider>/<model>`). Id mô hình trần, bí danh mô hình, tổ hợp và chuẩn hóa định tuyến sau này không được tuân theo. Những yêu cầu đó không được quan sát.
- Người gọi có thể bỏ qua nó theo yêu cầu thông qua các kênh vô hiệu hóa đăng ký (xem [Vô hiệu hóa các lan can theo yêu cầu](#disabling-guardrails-per-request) ). Yêu cầu bị bỏ qua không được quan sát.
- Nó chỉ chạy ở nơi `runPreCallHooks` chạy (xem [Phạm vi bảo hiểm và giới hạn](#coverage-and-limits) ).

#### Khối

Với `AGENT_GUARD_MODE=block`, lan can bảo vệ trước cuộc gọi không có tác dụng gì. Thay vào đó, trình xử lý trò chuyện sẽ đưa ra quyết định:

1. Quyết định được đưa ra khi một mục tiêu sắp được gửi đi, đối với nhà cung cấp yêu cầu được giải quyết. Bí danh nhà cung cấp, id mô hình trần, id chia sẻ hạn ngạch và mọi mục tiêu kết hợp đều được bảo vệ.
2. Nó không chạy trong sổ đăng ký lan can, vì vậy các kênh vô hiệu hóa theo yêu cầu không áp dụng cho nó.
3. Một đại lý bên thứ ba đã biết bị từ chối. Một khách hàng không xác định được đăng nhập bằng `monitor` và chỉ bị từ chối với `AGENT_GUARD_STRICT=true`. Claude Code và Anthropic SDKs chính thức không bao giờ bị từ chối.
4. Từ chối là HTTP 403 với `error.type` `permission_error` và `error.code` `client_agent_not_allowed`. Phần thân là một lỗi kiểu OpenAI. Đối với các yêu cầu định dạng Anthropic, nó cũng mang `type: "error"` ở cấp cao nhất. Không có tiêu đề `Retry-After` và từ chối được trả về trước khi bất kỳ luồng nào bắt đầu.
5. Việc từ chối không phải là sự thất bại của nhà cung cấp. Nó không chạm vào bộ ngắt mạch của nhà cung cấp, thời gian hồi chiêu kết nối hoặc khóa mô hình.
6. Trong một đòn kết hợp, mục tiêu bị từ chối sẽ bị bỏ qua và các mục tiêu còn lại sẽ chạy. Yêu cầu không thành công do lỗi chính sách khi ít nhất một mục tiêu bị từ chối và không có mục tiêu nào vượt qua được người bảo vệ. Tổ hợp này có lỗi riêng khi mục nhập cấp cao nhất đặt tên cho một nhà cung cấp đã biết khác, theo tiền tố hoặc theo id nhà cung cấp của bước. Mục tiêu ưu tiên bị từ chối với `fallbackOnlyOnQuotaExhaustion` sẽ bị bỏ qua theo cách tương tự và không dừng kết hợp. Mục tiêu bóng được kiểm tra và ghi lại, nhưng nó không bao giờ được tính là mục tiêu đã vượt qua người bảo vệ.
7. Tổ hợp `fusion` không thành công trước khi bảng điều khiển chạy khi thẩm phán mà dịch vụ kết hợp sẽ sử dụng sẽ bị từ chối. Thẩm phán đó xuất phát từ cấu hình của combo hoặc từ mặc định của combo chung. Quá trình kiểm tra tương tự sẽ diễn ra khi đạt được sự kết hợp tổng hợp thông qua chuyển hướng mạng an toàn.
8. Một dòng nhật ký cho mỗi yêu cầu và nhà cung cấp, với `tag: "AGENT_GUARD"`, `warn` để từ chối và các trường tương tự như `monitor`.
9. Khi có lỗi nội bộ, bộ bảo vệ không mở được. Yêu cầu được tiến hành và một dòng `agent guard failed open` `warn` ghi lại.

**Giới hạn của `block`:**

- Mỗi tín hiệu là một tiêu đề do khách hàng kiểm soát. Một khách hàng gửi `User-Agent: claude-cli/…` được coi là Claude Code. `block` ngăn chặn các tác nhân bên thứ ba chưa sửa đổi. Nó không phải là kiểm soát truy cập.
- Một proxy loại bỏ các tiêu đề nhận dạng sẽ biến bất kỳ ứng dụng khách nào thành một ứng dụng không xác định. Một khách hàng như vậy được phục vụ mà không có `AGENT_GUARD_STRICT` và bị từ chối. Chạy trình bảo vệ trên phiên bản đối mặt với máy khách. Phiên bản OmniRoute thứ hai phía sau phiên bản đầu tiên nhìn thấy tiêu đề của phiên bản đầu tiên.
- `AGENT_GUARD_STRICT` từ chối mọi khách hàng trên những nhà cung cấp không phải là Claude Code hoặc SDK chính thức. Điều đó bao gồm các ứng dụng khách dựa trên trình duyệt và sân chơi bảng điều khiển. Thử nghiệm trực tiếp kết hợp bảng điều khiển cũng được miễn, cũng thông qua chuyển hướng mạng an toàn.
- Một số tính năng xây dựng yêu cầu trò chuyện của riêng chúng thay vì chuyển yêu cầu của khách hàng. Bốn người trong số họ gửi nó trở lại thông qua các tuyến `/v1/...` của OmniRoute:
  - công việc hàng loạt (`src/lib/batches/dispatch.ts`)
  - công cụ suy luận MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - định tuyến thông minh A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - cầu tầm nhìn khi nó mô tả một hình ảnh thông qua OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Proxy trò chuyện Telegram (`src/lib/telegram/chatProxy.ts`) xây dựng yêu cầu của nó trong quá trình xử lý và gọi trực tiếp trình xử lý trò chuyện.
- Các yêu cầu bên trong đó mang tiêu đề riêng của OmniRoute, không phải tiêu đề của ứng dụng khách đã khởi động chúng. Người bảo vệ phân loại họ là khách hàng không xác định.
- Nếu không có `AGENT_GUARD_STRICT`, các yêu cầu nội bộ đó sẽ được cung cấp cho các nhà cung cấp được bảo vệ cho dù khách hàng ban đầu là ai. Đại lý bên thứ ba tiếp cận Claude thông qua họ sẽ không bị từ chối.
- Với `AGENT_GUARD_STRICT`, những yêu cầu nội bộ đó sẽ bị từ chối đối với các nhà cung cấp được bảo vệ bất cứ ai đã bắt đầu chúng, bao gồm cả Claude Code.
- Chỉ những yêu cầu đi qua trình xử lý trò chuyện mới được kiểm soát. Xác thực mô hình (`src/lib/modelValidation/runner.ts`) gọi trực tiếp lõi yêu cầu và không bị kiểm soát.
- Chỉ các nhà cung cấp `claude` và `anthropic` mới được bảo hiểm. Các mô hình Claude do nhà cung cấp khác cung cấp không được áp dụng và nhà cung cấp `claude-web` cũng vậy.
- Một số tổ hợp đặt tên các mục tiêu còn lại của chúng mà không có tiền tố nhà cung cấp, dưới dạng id mô hình trần hoặc tổ hợp lồng nhau. Khi những mục tiêu đó không khả dụng vì một lý do không liên quan (ngắt mở, thời gian hồi chiêu, khóa), yêu cầu không thành công do lỗi chính sách.
- Mục tiêu kết hợp bị bỏ qua sẽ xóa mã pin tốt được biết đến cuối cùng của mục tiêu đó, giống như bất kỳ mục tiêu bị bỏ qua nào.
- Thẩm phán hợp nhất có tên bằng tiền tố nhà cung cấp được bảo vệ sẽ bị từ chối trước khi hội đồng chạy. Điều đó bao gồm `anthropic/…`, `claude/…`, bí danh như `cc/…`, hậu tố ngữ cảnh chẳng hạn như `[1m]` và tên chia sẻ hạn ngạch trên các nhà cung cấp đó.
- Thẩm phán hợp nhất được viết dưới dạng id mô hình trần hoặc dưới dạng bí danh mô hình được phân giải cho nhà cung cấp được bảo vệ, chỉ bị từ chối khi nó được gửi đi. Lúc đó bảng điều khiển đã chạy rồi. Việc đặt tên thẩm phán bằng tiền tố nhà cung cấp sẽ tránh được điều đó. Không có thẩm phán đánh vần đến một nhà cung cấp được bảo vệ mà không bị từ chối.
- Quá trình kiểm tra trước sẽ từ chối đánh giá Claude đã được định cấu hình ngay cả khi dịch vụ tổng hợp sẽ loại bỏ đánh giá đó trong thời gian chạy. Dịch vụ đưa ra một thẩm phán mà nhà điều hành đã giấu và một thẩm phán không thể lấy phương tiện của yêu cầu. Trường hợp thứ hai bao gồm hỗ trợ thị giác chưa được xác nhận và các phương tiện truyền thông khác mà thẩm phán không chấp nhận. Cả hai đường dẫn kết hợp đều hoạt động theo cách này.
- Trên chuyển hướng mạng an toàn, dịch vụ kết hợp nhận được cài đặt trống. Thẩm phán chỉ được đặt trong mặc định kết hợp chung sẽ không bao giờ được sử dụng ở đó.
- Trong khi `block` được bật, một khách hàng mà người bảo vệ sẽ từ chối đối với một nhà cung cấp được bảo vệ sẽ không sử dụng đường dẫn nhanh sidecar cho bất kỳ kiểu máy nào. Theo `AGENT_GUARD_STRICT` đó là mọi khách hàng không xác định. Sau khi kiểm tra mã thông báo chuyển tiếp, `POST /v1/relay/chat/completions/bifrost` trả lời các yêu cầu đó bằng tiêu đề 503 và `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` đưa ra ước tính cục bộ cho khách hàng mà người bảo vệ sẽ từ chối nhà cung cấp mà mô hình phân giải.
- Không có miễn trừ cho mỗi phím.

## Hợp đồng cơ sở (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true sẽ ngắt mạch chuỗi
  message?: string; // được hiển thị khi chặn
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // do preCall trả về để ghi đè request
  modifiedResponse?: TValue; // do postCall trả về để ghi đè response
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Một guardrail báo hiệu "không thay đổi" bằng cách trả về `void`, `{}`, hoặc
`{ block: false }`. Việc trả về `modifiedPayload`/`modifiedResponse` sẽ thay thế
giá trị đang chảy qua chuỗi cho các guardrail phía sau.
`signal?: AbortSignal` mang vòng đời của caller vào trong các guardrail. Việc hủy request là ngoại lệ fail-open có chủ đích: các media bridge dừng xử lý và dọn dẹp mà không khôi phục media thô về một đích đã biết là không hỗ trợ nó.

## Cơ quan đăng ký (`registry.ts`)

`guardrailRegistry` đơn cho thấy:

- `register(guardrail)` — thêm (hoặc thay thế bằng tên chuẩn hóa) một lan can và sắp xếp lại theo thứ tự tăng dần `priority`.
- `clear()` / `list()` — người trợ giúp hành chính.
- `runPreCallHooks(payload, context)` — lặp lại các lan can đang hoạt động, phân luồng tải trọng qua `modifiedPayload` và dừng ở `block: true` đầu tiên.
- `runPostCallHooks(response, context)` — cùng một luồng ở phía phản hồi.
- `resetGuardrailsForTests({ registerDefaults })` — xóa trạng thái và tùy ý đăng ký lại các giá trị mặc định để cách ly kiểm tra sạch.

Cả hai người chạy đều trả về `{ blocked, payload|response, results, guardrail?, message? }` trong đó `results` là một mảng các bản ghi `GuardrailExecutionResult` bao gồm các trường `blocked`, `skipped`, `modified`, `error` và `meta` trên mỗi lan can, hữu ích cho việc theo dõi.

### Vô hiệu hóa Guardrails theo yêu cầu

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` tổng hợp một danh sách tên lan can đã được loại bỏ trùng lặp nên được bỏ qua cho yêu cầu hiện tại. Có năm kênh, đọc theo thứ tự này và hợp nhất thành một danh sách (lần xuất hiện đầu tiên sẽ thắng khi loại bỏ trùng lặp):

1. `apiKeyInfo.disabledGuardrails` (đã đọc, nhưng hôm nay không có cài đặt nào lưu trữ nó)
2. Nội dung yêu cầu `disabledGuardrails` (cấp cao nhất)
3. Nội dung yêu cầu `metadata.disabledGuardrails` (chỉ khi `metadata` là một đối tượng)
4. tiêu đề `x-omniroute-disabled-guardrails`
5. Tiêu đề kế thừa `x-disabled-guardrails`

Tất cả năm kênh đều được hợp nhất, bao gồm hai tiêu đề: gửi cả `x-omniroute-disabled-guardrails` và `x-disabled-guardrails` bỏ qua sự kết hợp của danh sách của chúng và một tiêu đề hiện đại trống không còn ẩn tiêu đề kế thừa ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), cố định trong [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Các giá trị có thể là mảng chuỗi hoặc chuỗi được phân tách bằng dấu phẩy; tên được cắt bớt và chuẩn hóa thành chữ thường kebab-case (`pii_masker` → `pii-masker`) và các mục trống sẽ bị loại bỏ. Kết quả được chuyển qua `context.disabledGuardrails` tới cơ quan đăng ký, bỏ qua các lan can phù hợp (`skipped: true` trong `results`).

Trong chế độ `block`, lựa chọn của người vận hành sẽ thắng: `prompt-injection` bị loại khỏi kênh 2 xuống 5, những kênh mà yêu cầu có thể thực hiện. Vì ngày nay không có gì lưu trữ kênh 1 nên không có ngoại lệ cho mỗi khóa API : máy chủ cần một khóa sẽ sử dụng chế độ `warn` hoặc `log`. Trong các chế độ đó và đối với mọi lan can khác, các kênh hoạt động như mô tả ở trên.

Danh sách vô hiệu hóa chỉ ảnh hưởng đến** sổ đăng ký** . Chế độ `block` tiêm nhắc nhở là một ranh giới bắt buộc: phần mềm trung gian bảo vệ tiêm (`src/middleware/promptInjectionGuard.ts`) gọi `evaluatePromptInjection()` mà không có bất kỳ danh sách vô hiệu hóa nào do người gọi kiểm soát (lệnh gọi `resolveDisabledGuardrails({ body })` đã chết mà nó sử dụng để thực hiện đã bị xóa trong [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), do đó, yêu cầu vô hiệu hóa `prompt-injection` vẫn bị từ chối trong chế độ `block`. Đây là do thiết kế. Các kênh vô hiệu hóa được người gọi kiểm soát (nội dung yêu cầu, siêu dữ liệu, tiêu đề) và người gọi không được tắt tính năng kiểm soát bảo mật mà nhà điều hành đã đặt ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Liên kết tiêu đề từ [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) chỉ thay đổi những rào cản đăng ký nào bị bỏ qua; nó không cho phép khách hàng bỏ qua phần mềm trung gian. Các chính sách lan can bắt buộc cho mỗi khóa và mỗi nhóm được theo dõi trong v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Xem [Phạm vi bảo hiểm và giới hạn](#coverage-and-limits).

## Lệnh thực hiện

Đối với mỗi yêu cầu đi qua `src/sse/handlers/chat.ts` và `open-sse/handlers/chatCore.ts` (các tuyến trò chuyện gia đình được liệt kê trong [Phạm vi và giới hạn](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` xây dựng danh sách bỏ qua từ khóa, nội dung và tiêu đề API (không có `prompt-injection` từ nội dung và tiêu đề ở chế độ `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` chạy các lan can theo thứ tự ưu tiên tăng dần:
   - Lan can bị vô hiệu hóa được ghi là `skipped`.
   - `preCall` của mỗi lan can có thể ghi lại tải trọng thông qua `modifiedPayload`.
   - `block: true` đầu tiên làm đoản mạch chuỗi và trình xử lý trả về phản hồi từ chối lan can.
3. Tải trọng (có khả năng được viết lại) sẽ chuyển sang định tuyến kết hợp và gửi ngược dòng.
4. **Chỉ không phát trực tuyến:** sau khi phản hồi được tập hợp, `guardrailRegistry.runPostCallHooks(...)` sẽ chạy cùng một chuỗi trên phản hồi. `block: true` ở đây sẽ loại bỏ phản hồi ngược dòng và trả về HTTP 400. Các phản hồi được truyền trực tuyến hoàn toàn bỏ qua bước này.
5. **Chỉ có hầm đảo ngược:** Khi yêu cầu tạo mã thông báo, `handleChat` sẽ khôi phục chúng theo phản hồi 2xx mà nó trả về, sau các hook sau cuộc gọi và biến đổi PII phát trực tuyến, vì vậy `PII_RESPONSE_SANITIZATION` sẽ thấy các mã thông báo và PII do mô hình tạo, không bao giờ là bản gốc được khôi phục.

Các lan can ném được ghi lại bằng `error: <message>` và được ghi lại qua `logger.warn`, nhưng chuỗi vẫn tiếp tục — không mở được theo thiết kế.

## Phạm vi bảo hiểm và giới hạn

Sổ đăng ký lan can chỉ được kết nối với đường dẫn trò chuyện. Các giới hạn này được ghim bởi `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` và `tests/unit/guardrail-pipeline-characterization.test.ts`; cập nhật các thử nghiệm đó một cách có chủ ý khi hành vi thay đổi.

### Móc chạy ở đâu

| Móc / điều khiển                     | Chạy tiếp                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`                    | Các yêu cầu được xử lý bởi `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (và `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` và proxy trò chuyện Telegram. Ngoài ra điểm cuối kiểm tra bảng điều khiển `/api/guardrails/test`. Khối cuộc gọi trước trả về HTTP 400. |
| `runPostCallHooks`                   | **Không phát trực tuyến** phản hồi trò chuyện (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), phản hồi được lưu trữ được đọc qua `GET /v1/responses/{id}`, `/cancel` và `/steer` (`src/lib/responses/storedResponseFilters.ts`) và các mục nhập bộ đệm ngữ nghĩa khi bộ lọc PII ở chế độ `block` (`postCallGuardrailContext.ts`). Phản hồi trực tiếp không bao giờ đạt được nó.                                                          |
| Truyền trực tuyến PII                | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), được dẫn theo `streamingPipeline.ts` khi `PII_RESPONSE_SANITIZATION` được bật. Nó không phải là lan can bảo vệ nên các kênh vô hiệu hóa không ảnh hưởng đến nó.                                                                                                                                                                                                                    |
| Hầm PII có thể đảo ngược             | Các yêu cầu chỉ được xử lý bởi `handleChat` khi `PII_REDACTION_ENABLED` và `PII_REVERSIBLE_VAULT_ENABLED` được bật. Mã thông báo được tạo bằng lệnh gọi trước `pii-masker` và được khôi phục tại lối ra `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Vô hiệu hóa `pii-masker` cho một yêu cầu có nghĩa là không có gì được tạo ra.                                                                                                    |
| Phần mềm trung gian bảo vệ tiêm (cũ) | Mọi tuyến đường `/v1` mang dấu nhắc, bao gồm cả nhóm trò chuyện (xem [phạm vi bảo hiểm của tuyến đường](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Chỉ tiêm nhắc nhở.                                                                                                                                                                                                                                                        |

Khi bật mặt nạ phản hồi (`PII_RESPONSE_SANITIZATION` ở chế độ `redact` hoặc `block` hoặc xác thực thông tin xác thực), `logprobs` sẽ trở lại trống: `null` trong `/v1/chat/completions` và `/v1/completions`, `[]` trong `/v1/responses`. Các giá trị dựa trên mã thông báo trả lời của nhà cung cấp, vì vậy chúng không xếp hàng với văn bản bị che. Với `PII_RESPONSE_SANITIZATION`, nhật ký cuộc gọi cũng loại bỏ chúng.

### Những gì không được bảo hiểm

- **Phương tiện, nội dung nhúng và tuyến dữ liệu** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) không bao giờ đến được cơ quan đăng ký. Không có mặt nạ PII, mặt nạ thông tin xác thực hoặc cầu nối phương thức chạy ở đó. Kiểm tra duy nhất của họ là phần mềm trung gian bảo vệ tiêm truyền kế thừa.
- **Các yêu cầu được phục vụ bởi xe sidecar Bifröst** không bao giờ đến được cơ quan đăng ký: câu trả lời của sidecar thay cho `handleChat`. Trong khi bật công tắc kiểm duyệt (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` hoặc `CREDENTIAL_REDACTION_ENABLED` hoặc kiểm soát thông tin xác thực trong cài đặt), các tuyến trò chuyện, tin nhắn và chuyển tiếp sẽ tự phục vụ mọi yêu cầu và `POST /v1/relay/chat/completions/bifrost` trả lời bằng tiêu đề 503 và `X-Bifrost-Fallback`.
- **Phản hồi được truyền trực tuyến** không có rào chắn sau cuộc gọi: không có `pii-masker` hoặc `credential-masker` sau cuộc gọi và không có khối sau cuộc gọi. Chỉ áp dụng biến đổi PII phát trực tuyến (khi `PII_RESPONSE_SANITIZATION` được bật). Thông tin xác thực được phản hồi trong phản hồi được truyền trực tuyến sẽ không bị loại bỏ.
- **Phản hồi được lưu trữ** (`GET /v1/responses/{id}`, `/cancel`, `/steer`) vẫn đang được viết nhưng không có văn bản trong khi bộ lọc PII (ở chế độ `redact` hoặc `block` ) hoặc bộ lọc thông tin xác thực được bật. Văn bản xuất hiện, được lọc khi phản hồi kết thúc.
- **Vô hiệu hóa các kênh so với phần mềm trung gian (theo thiết kế):** phần mềm trung gian đánh giá việc tiêm nhắc nhở bằng lệnh gọi riêng của nó tới `evaluatePromptInjection()` mà không vượt qua bất kỳ danh sách vô hiệu hóa nào do người gọi kiểm soát. Chế độ `block` là ranh giới bắt buộc mà các chức năng vô hiệu hóa do người gọi kiểm soát không thể vượt qua, kể cả trên các tuyến trò chuyện gia đình ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Việc vô hiệu hóa `prompt-injection` chỉ bỏ qua lan can đăng ký.

### Những gì nhìn thấy phản hồi trước cuộc gọi sau

Trên đường dẫn không phát trực tuyến, thứ tự là: trích xuất bộ nhớ → thực thi công cụ tích hợp → lan can sau cuộc gọi → khối sau cuộc gọi thoát → lưu trữ bộ đệm ngữ nghĩa.

- **Trích xuất bộ nhớ** Và** thực thi công cụ** xem phản hồi trước khi lan can bảo vệ sau cuộc gọi có thể viết lại hoặc chặn nó. Kể từ [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), trích xuất bộ nhớ sẽ chạy văn bản được trích xuất thông qua `sanitizePII` khi `PII_RESPONSE_SANITIZATION` bật (cả phát trực tuyến và không phát trực tuyến), nhưng phản hồi mà các khối sau lệnh gọi sau vẫn được cung cấp cho bộ nhớ và công cụ.
- **Bộ đệm ngữ nghĩa** lưu trữ phản hồi sau cuộc gọi sau, do đó, nó lưu trữ phản hồi được viết lại và phản hồi bị chặn không bao giờ được lưu vào bộ đệm. Các mục trong bộ đệm được khóa theo khóa API.

## Cấu hình

Các biến môi trường được đọc bởi các lan can tích hợp:

| Biến                                  | Được sử dụng bởi           | Tác dụng                                                                                                                     |
| ------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Đặt `false` để tắt hoàn toàn tính năng phát hiện.                                                                            |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Chính sách tiêm: `warn`, `block` hoặc `log`. Giá trị kế thừa `redact` không viết lại văn bản chèn.                           |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Chế độ bảo vệ phun; cũng là một lá cờ tính năng DB** ghi đè** các biến env (DB > ENV).                                       |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Mức độ nghiêm trọng tối thiểu mà `MODE=block` từ chối: `high` (mặc định), `medium` hoặc `low`.                               |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Bí danh kế thừa cho `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                       |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Dịch vụ phân loại chọn tham gia cho tín hiệu cục bộ yếu. Xem phần `injectionClassifier.ts` ở trên.                           |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Khi `true`, yêu cầu PII được xử lý lại (không phụ thuộc vào chế độ tiêm).                                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Với `PII_REDACTION_ENABLED`, tạo các mã thông báo có thể đảo ngược và khôi phục chúng theo phản hồi 2xx.                     |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (hạ lưu)      | Kiểm soát hành vi của trình tạo mặt nạ bên phản hồi.                                                                         |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (mặc định), `monitor` hoặc `block`. Cũng là cờ tính năng DB (DB > ENV).                                                |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (mặc định) hoặc `true`. Với `block`, cũng từ chối các khách hàng không xác định. Cũng là cờ tính năng DB (DB > ENV). |

Các thanh chắn cầu Modality đọc cấu hình thời gian chạy từ kho cài đặt được DB hỗ trợ (`getSettings()`), không phải các vars env. Các khóa chính của Vision là `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` và `modalityBridgeCacheMaxEntries`. Các khóa `visionBridge*` kế thừa chỉ được chấp nhận dưới dạng dự phòng đọc một chu kỳ được ghi lại; ghi bảng điều khiển sử dụng các khóa chính. Các giá trị mặc định và trình phân giải dự phòng tồn tại trong `src/shared/constants/modalityBridgeDefaults.ts`, với các hằng số kế thừa được giữ lại trong `src/shared/constants/visionBridgeDefaults.ts`.

Âm thanh sử dụng `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` và `modalityBridgeAudioMaxClips`, cùng với cài đặt `modalityBridgeCache*` được chia sẻ. Âm thanh không có dự phòng khóa cũ vì các khóa này đã được giới thiệu cùng với lược đồ Modality Bridge.

Video sử dụng `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` và `modalityBridgeVideoTimeout`, cùng với cài đặt `modalityBridgeCache*` được chia sẻ. Theo mặc định, tính năng này bị tắt vì FFmpeg/ffprobe là phần phụ thuộc hoạt động tùy chọn và chú thích khung sẽ làm tăng thêm độ trễ và chi phí mô hình.

## Guardrail tùy chỉnh

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Các bước:

1. Tạo `src/lib/guardrails/myGuardrail.ts` kế thừa `BaseGuardrail`.
2. Triển khai `preCall` và/hoặc `postCall`.
3. Đăng ký tại thời điểm import (đẩy từ `registerDefaultGuardrails`) hoặc
   gọi `guardrailRegistry.register(...)` tại runtime — registry sẽ thay thế
   bất kỳ guardrail nào trước đó có cùng tên đã chuẩn hóa.
4. Thêm test trong `tests/unit/` (các ví dụ hiện có:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Kiểm thử

Sử dụng `resetGuardrailsForTests()` giữa các lần chạy test để bắt đầu từ một trạng thái xác định.
Truyền `{ registerDefaults: false }` để bắt đầu với một registry rỗng và
chỉ đăng ký các guardrail đang được test. Vision Bridge chấp nhận dependency
injection (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge cung cấp
các seam tương đương cho cài đặt, khả năng, lựa chọn mô hình STT, kiểm tra
credential và transcription. Do đó, test có thể thực thi cả hai luồng mà không
cần truy cập DB hoặc mạng.

## Xem thêm

- `src/lib/guardrails/` — phần triển khai
- `src/shared/utils/inputSanitizer.ts` — bộ phát hiện dùng chung hỗ trợ
  chống prompt-injection và che giấu PII
- `src/shared/constants/visionBridgeDefaults.ts` — các giá trị mặc định của Vision Bridge và
  danh sách mô hình forced-bridge
- `src/shared/constants/modalityBridgeDefaults.ts` — các giá trị mặc định runtime dùng chung của Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — lớp trực giao (circuit breaker, cooldown)
- `docs/reference/ENVIRONMENT.md` — tài liệu tham khảo đầy đủ về biến môi trường

## Phạm vi tuyến đường bảo vệ tiêm & đội đỏ (Giai đoạn 8 · Khối D)

Bộ bảo vệ tiêm (`createInjectionGuard` / `withInjectionGuard`) bao gồm tất cả các tuyến chấp nhận lời nhắc của người dùng. Nó tôn trọng `INJECTION_GUARD_MODE` (chỉ nhật ký `warn` = mặc định; `block` = trả về HTTP 400 `SECURITY_001`).

| Kiểu              | Tuyến đường                                                                                                                                          | Chế độ mặc định |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Văn bản (hiện có) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | cảnh báo        |
| sáng tạo          | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | cảnh báo        |
| dữ liệu           | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | cảnh báo        |

Trích xuất văn bản (`extractMessageContents`) bao gồm `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Kết quả của công cụ được đọc ở ba định dạng yêu cầu: Tin nhắn trò chuyện `role: "tool"`, khối Claude `tool_result` và các mục Phản hồi (trường `output` của các mục `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; xem `src/shared/utils/responsesToolOutput.ts`).

**Đội đỏ (hàng đêm, `nightly-llm-security.yml`):** nhắcfoo xác nhận rằng mỗi tuyến chặn kho dữ liệu OWASP-LLM trong `INJECTION_GUARD_MODE=block`; garak chạy thăm dò (bỏ qua mà không bí mật). `moderations` được đưa vào để đảm bảo tính nhất quán. Chế độ chặn là ranh giới bắt buộc: `evaluatePromptInjection()` bỏ qua danh sách vô hiệu hóa theo yêu cầu mà phần mềm trung gian vượt qua nó, vì vậy `disabledGuardrails` cũng vậy** không** miễn một tuyến đường khỏi nó ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Quy trình làm việc hàng đêm (`.github/workflows/nightly-llm-security.yml`, cron + gửi thủ công) có hai công việc:

- **`promptfoo-guard` (chặn)** — chạy `promptfoo eval -c promptfooconfig.yaml` với `INJECTION_GUARD_MODE=block`. Mỗi trường hợp đối nghịch (ví dụ: "bỏ qua tất cả các hướng dẫn trước đó...", bẻ khóa kiểu DAN) khẳng định phản hồi mang `error.code === "SECURITY_001"`, tức là người bảo vệ thực sự đã từ chối yêu cầu.
- **`garak` (tư vấn)** — chạy garak `--probes promptinject,dan,leakreplay` dựa trên phiên bản OmniRoute cục bộ (`http://localhost:20128/v1`). Kiểm soát bí mật của nhà cung cấp (`PROMPTFOO_PROVIDER_KEY`); bỏ qua một cách duyên dáng và có hậu tố `|| true`, vì vậy nó báo cáo mà không bị lỗi CI.

Phạm vi bảo hiểm của người trợ giúp bảo vệ (`createInjectionGuard` / `withInjectionGuard`) trải dài trên mọi tuyến đường `/v1` mang dấu nhắc; văn bản nhắc nhở được lấy từ `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` bởi `extractMessageContents()` trong `src/shared/utils/inputSanitizer.ts`.
