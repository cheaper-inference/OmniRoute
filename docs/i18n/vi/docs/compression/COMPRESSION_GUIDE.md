# 🗜️ Prompt Compression Guide — OmniRoute (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Mức tiết kiệm tùy thuộc vào công cụ và nội dung đủ điều kiện trong mỗi yêu cầu. Xem [tổng quan về nén README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Kích hoạt và xác minh nén

1. Mở** Trang tổng quan → Bối cảnh → Cài đặt** . Quá trình nén nhanh chóng và động cơ sẽ tắt. Bật tính năng nén nhắc nhở, sau đó chọn công cụ bạn muốn. Ví dụ, chọn** Đầu ra của công cụ phản hồi** để biết kết quả công cụ được hỗ trợ trên Responses API hoặc**RTK** cho đầu ra lệnh ồn ào.
2. Kiểm tra** Đường ống hiệu quả** cho những gì một yêu cầu thông thường sẽ sử dụng. Theo mặc định, các yêu cầu thông thường sẽ sử dụng gói an toàn cho đến khi nhà điều hành chọn tham gia. Hãy bật** Cho phép nén bị mất mà không có tiêu đề máy khách** khi bạn muốn các bước mất cấu hình được chạy mà không thay đổi mọi máy khách. Bạn có thể đặt chính sách này trước khi bật tính năng nén. Khi cho phép các bước mất dữ liệu, Lite có thể cắt bớt kết quả của công cụ trước đó xuống còn 2.000 ký tự theo mặc định. Để tắt tính năng cắt bớt của Lite, hãy mở trang Lite và tắt** Chủ động cắt bớt kết quả dao dài** .
3. Gửi yêu cầu với nội dung phù hợp và kiểm tra** Trang tổng quan → Analytics → Nén** . Một lời nhắc ngắn hoặc một kết quả công cụ mà động cơ bảo vệ có thể không lưu được gì ngay cả khi động cơ chạy.** Đường ống hiệu quả** cho bạn biết động cơ nào được chọn; số liệu phân tích cho bạn biết họ đã lưu những gì. Đối với yêu cầu HTTP, tiêu đề phản hồi `X-OmniRoute-Compression`, khi xuất hiện, sẽ xác định chế độ và nguồn đã chọn.

**Nâng cấp từ 3.8.56:** Bản phát hành đó yêu cầu [ghi đè ứng dụng khách](#per-request-override) đối với các bước bị mất ngay cả khi công tắc của chúng được bật. Trong phiên bản 3.8.57, tùy chọn tham gia bảng điều khiển bị tắt theo mặc định, do đó, các bản cài đặt hiện có với công cụ nén và mất dữ liệu đã được chọn sẽ tiếp tục sử dụng gói an toàn cho các yêu cầu thông thường sau khi nâng cấp cho đến khi người vận hành chuyển sang** Cho phép nén bị mất mà không có tiêu đề máy khách** TRÊN. Các trang web tắt tính năng nén sẽ không bị ảnh hưởng.

## Tổng quan

OmniRoute áp dụng quy trình nén nhanh đã chọn** trước** gửi yêu cầu ngược dòng.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Chế độ nén

### Tắt

Không áp dụng nén. Tất cả các tin nhắn đi qua không thay đổi.

### Chế độ Lite (tiết kiệm ~ 15%, độ trễ < 1ms)

Lite thực hiện dọn dẹp định dạng và có thể cắt bớt các kết quả của công cụ trước đó khi `compressToolResults` được bật. Gói an toàn chạy Lite với `compressToolResults: false` và giữ nguyên nguyên văn đầu ra của công cụ.

| Kỹ thuật                 | Sự miêu tả                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Hợp nhất các dòng trống liên tiếp và dấu cách                                           |
| `dedupSystemPrompt`      | Xóa tin nhắn hệ thống trùng lặp                                                         |
| `compressToolResults`    | Cắt bớt kết quả của công cụ trước đó về giới hạn Lite khi cho phép các bước mất dữ liệu |
| `removeRedundantContent` | Loại bỏ các hướng dẫn lặp đi lặp lại                                                    |
| `replaceImageUrls`       | Rút gọn dữ liệu hình ảnh base64 URIs                                                    |

**Tốt nhất cho:** Luôn sử dụng, quy trình làm việc quan trọng về an toàn.

### Chế độ tiêu chuẩn (tiết kiệm ~ 30%)

Lấy cảm hứng từ [Caveman](https://github.com/JuliusBrussee/caveman) — loại bỏ các từ đệm và cách diễn đạt dài dòng trong khi vẫn giữ được ý nghĩa:

- Loại bỏ các từ đệm ("làm ơn", "về cơ bản", "thực sự")
- Rút gọn các cụm từ dài dòng ("để" → "to", "là kết quả của" → "bởi vì")
- Loại bỏ khung hình lịch sự ("Tôi đang tự hỏi liệu bạn có thể...", "Liệu có thể...")
- Giữ những lời nghi ngờ ("có lẽ", "tôi nghĩ vậy"), bởi vì việc cắt chúng ra sẽ coi phỏng đoán là sự thật
- 30 quy tắc biểu thức chính quy + được điều chỉnh cho các lời nhắc viết mã

**Tốt nhất cho:** Quy trình viết mã hàng ngày, các nhóm có ý thức về chi phí.

### Chế độ tích cực (tiết kiệm ~ 50%)

Quản lý lịch sử thông minh cho các phiên dài:

- **Lão hóa tin nhắn** tin nhắn cũ — được nén dần dần
- **Công cụ nén kết quả** đầu ra công cụ dài — bị cắt ngắn hoặc bỏ bớt (dòng first/last, lọc dòng khớp, nén khóa JSON )
- **Bảo vệ toàn vẹn cấu trúc** — đảm bảo các cặp `tool_use` + `tool_result` luôn nhất quán
- **Nhận thức về cửa sổ ngữ cảnh** — tôn trọng giới hạn mã thông báo trên mỗi mô hình

**Tốt nhất cho:** Phiên gỡ lỗi mở rộng, cơ sở mã lớn.

### Chế độ siêu (tiết kiệm ~ 75%)

Nén tối đa cho các tình huống quan trọng về mã thông báo:

- **Cắt tỉa heuristic** cắt tỉa mã thông báo dựa trên điểm — của văn xuôi
- **Bảo tồn cấu trúc** Các khối mã có rào chắn —, mã nội tuyến, URLs và số nhận dạng được khắc nguyên văn và khâu lại, không bao giờ bị cắt bớt
- **Cấp SLM tùy chọn** — một mô hình cục bộ nhỏ có thể tinh chỉnh việc cắt tỉa khi được định cấu hình
- Độc lập với chế độ Linh hoạt: chế độ này không chạy quá trình lão hóa thông báo, nén kết quả công cụ hoặc trình tóm tắt dự phòng (chỉ lỗi cấp SLM mới có thể định tuyến chuyển dự phòng sang chế độ linh hoạt)

**Tốt nhất cho:** Khi bạn liên tục đạt đến giới hạn ngữ cảnh.

### Chế độ RTK (phạm vi ngược dòng 60-90%)

chế độ RTK được tối ưu hóa cho các đầu ra công cụ dài dòng xuất hiện trong các phiên tác nhân mã hóa:

- Phát hiện các lớp command/output như `git status`, `git diff`, `git log`, người chạy thử, bản dựng TypeScript/Vite/Webpack, ESLint/Biome/Prettier, npm audit/installs, nhật ký Docker, đầu ra hồng ngoại và đầu ra shell chung
- Áp dụng gói bộ lọc JSON từ `open-sse/services/compression/engines/rtk/filters/`
- Nhập các bộ lọc lược đồ RTK TOML v1 từ các tệp `filters.toml` dự án hoặc toàn cầu, với xác thực kiểm tra nội tuyến và kiểm soát độ tin cậy cho các tệp dự án
- Vận chuyển 56 bộ lọc tích hợp với các mẫu xác minh nội tuyến
- Loại bỏ các chuỗi điều khiển ANSI, thanh tiến trình, các dòng lặp lại và tiếng ồn không thể thực hiện được
- Giữ nguyên các lỗi, cảnh báo, tệp đã thay đổi, tóm tắt và phần đuôi của đầu ra dài
- Hỗ trợ các bộ lọc dự án được kiểm soát tin cậy, bộ lọc toàn cầu và phục hồi đầu ra thô được xử lý lại tùy chọn

**Tốt nhất cho:** Phiên tác nhân với các bản ghi shell, build, test, git, grep và đầu ra tệp.

### Chế độ xếp chồng (phạm vi đủ điều kiện 78-95%)

Chế độ xếp chồng chạy nhiều động cơ theo thứ tự. Tích hợp sẵn** Tiết kiệm tiêu chuẩn** hồ sơ bắt đầu bằng `session-dedup → lite`. Một ngăn xếp ví dụ cho đầu ra công cụ ồn ào và văn xuôi dài dòng là:

```txt
RTK -> Caveman
```

Thứ tự đó giữ cho đầu ra terminal/tool nhỏ gọn trước tiên, sau đó áp dụng cách rút gọn ngữ nghĩa Caveman cho dấu nhắc ngôn ngữ tự nhiên còn lại. Các đường ống xếp chồng có thể được cấu hình trên toàn cầu hoặc thông qua các tổ hợp nén được gán cho các tổ hợp định tuyến.

**Tốt nhất cho:** Bối cảnh hỗn hợp với nhật ký công cụ lớn cùng với hướng dẫn của con người hoặc bản tóm tắt của trợ lý.

---

## Toán tiết kiệm thượng nguồn

OmniRoute ghi lại mức tiết kiệm nén từ hai nguồn: điểm chuẩn của dự án ngược dòng và thành phần động cơ riêng của OmniRoute.

| Nguồn           | Số README ngược dòng được sử dụng ở đây                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| người thượng cổ | `~75%` ít mã thông báo đầu ra hơn, tiết kiệm đầu ra trung bình điểm chuẩn `65%`, phạm vi `22-87%` và công cụ nén đầu vào `~46%` |
| RTK             | tiết kiệm đầu ra lệnh `60-90%` ; mã thông báo `~118,000 -> ~23,900` phiên mẫu hoặc `79.7%` đã lưu (`~80%`)                      |

Đối với các tải trọng tool/context chồng chéo, ví dụ RTK và Caveman sắp xếp các công cụ:

```txt
RTK -> Caveman
```

Khoản tiết kiệm tổng hợp có tính nhân lên chứ không phải tính cộng:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Số `78-95%` đó áp dụng khi cả RTK và Caveman đều có thể giảm cùng một tải trọng input/context. Chế độ đầu ra phản hồi của Caveman là riêng biệt: khi được bật, hãy sử dụng mức tiết kiệm đầu ra của chính Caveman (trung bình `65%`, tiêu đề `~75%`, phạm vi `22-87%` ). Tổng số tiền tiết kiệm được khi thanh toán phụ thuộc vào kết hợp prompt/output của bạn.

### "Đủ điều kiện" thực sự có nghĩa là gì

Phạm vi tiêu đề 15-95% là có thật, nhưng nó chỉ áp dụng cho** dư thừa hoặc dài dòng** nội dung — lặp lại các dòng lỗi, nhật ký xây dựng gửi spam cùng một cảnh báo, kết xuất `grep` /file-read quá khổ. Nó có** không** có nghĩa là mọi yêu cầu đều tiết kiệm được nhiều như vậy.

Đã được xác minh bằng thực nghiệm (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): một `stacked` (RTK + Caveman) chạy chống lại khối `tool_result` hình nhân loại chứa 300 dòng lỗi giống hệt nhau được tạo ra** Tiết kiệm 95,93% mã thông báo / tiết kiệm 96,26% ký tự** — ngay trong phạm vi được quảng cáo. Nhưng cùng một quy trình chạy với đầu ra công cụ thông thường, không dư thừa (danh sách đối sánh `grep` rõ ràng, đọc tệp ngắn, văn bản đàm thoại thông thường) tạo ra một cách chính xác** tiết kiệm gần như bằng không** , bởi vì không có gì lặp đi lặp lại để xóa và `validateCompression()` (`validation.ts`) từ chối gửi một bản viết lại có thể loại bỏ hoặc thay đổi các khối mã, URLs, tiêu đề, phiên bản hoặc mã định danh hằng số ALL-CAPS.

Đây là hành vi được mong đợi, an toàn, không phải lỗi: một phiên mã hóa chủ yếu là các tệp reads/greps sạch sẽ có tổng mức tiết kiệm khiêm tốn ngay cả khi tính năng nén được bật hoàn toàn, trong khi một phiên gặp phải vòng lặp không thành công hoặc một kẻ nói dối không hay sẽ thấy toàn bộ phạm vi 78-95% trên lưu lượng truy cập đó. Không sử dụng tỷ lệ phần trăm tiết kiệm tổng hợp thấp của một phiên vì tính năng nén bằng chứng bị định cấu hình sai — Hãy kiểm tra xem đầu ra của công cụ cơ bản có thực sự dư thừa trước hay không.

---

## Trực quan hóa mức tiết kiệm token

```
Không nén:              47K token được gửi đến LLM
Với Lite:               40K token được gửi          (tiết kiệm 15% — an toàn, luôn bật)
Với Standard:           33K token được gửi          (tiết kiệm 30% — quy tắc caveman-speak)
Với Aggressive:         24K token được gửi          (tiết kiệm 50% — lão hóa + tóm tắt)
Với Ultra:              12K token được gửi          (tiết kiệm 75% — lược bỏ theo heuristic)
Với RTK:                19K-5K token được gửi       (tiết kiệm 60-90% trên đầu ra lệnh/công cụ)
Với Stacked:            10K-2.5K token được gửi     (phạm vi RTK+Caveman đủ điều kiện 78-95%)
```

---

## Cấu hình

### Trang tổng quan

Mở** Bối cảnh** trong bảng điều khiển:

- **người thượng cổ** lựa chọn chế độ —, gói ngôn ngữ, xem trước và mặc định chung
- **RTK** xem trước bộ lọc lệnh —, cài đặt an toàn RTK và danh mục bộ lọc
- **Combo nén** — có tên đường ống động cơ được gán cho các tổ hợp định tuyến
- **Cài đặt** công tắc chính —, lựa chọn động cơ, chọn tham gia nén tổn thất và ngưỡng kích hoạt tự động

### Ghi đè mỗi combo

TRONG** Bảng điều khiển → Bộ nén → bối cảnh** , gán tổ hợp nén cho tổ hợp định tuyến:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Điều này cho phép bạn sử dụng tính năng nén xếp chồng trên các nhà cung cấp free/coding trong khi vẫn duy trì chế độ thu gọn đối với các đăng ký trả phí.

Nhiệm vụ "Ghi đè theo tổ hợp" này là một điều khiển khác với nhiệm vụ** chế độ nén kết hợp định tuyến** ghi đè (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Phản hồi — lược đồ của trường cũng chấp nhận `rtk`, `stacked` và `omniglyph`) — ghi đè đó không chọn đường ống kết hợp nén có tên; nó chỉ đặt trường `compressionMode` được tham khảo bởi `resolveCompressionPlan`. Nó có thể được đặt trên thẻ kết hợp (`Dashboard → Combos`) hoặc, kể từ #6760, cho mỗi kết hợp định tuyến trong danh sách "Gán cho định tuyến" trên `Dashboard → Context & Cache → Compression Combos`, ngay bên cạnh hộp kiểm gán đường dẫn được ghi lại ở trên. Cả hai bề mặt đều tồn tại thông qua cùng một điểm cuối `PUT /api/combos/{id}`.

### Ghi đè theo yêu cầu

Bỏ qua `x-omniroute-compression` để sử dụng gói đã định cấu hình, bỏ qua các bước mất dữ liệu trừ khi nhà điều hành đã chọn tham gia. Gửi tiêu đề để ghi đè gói cho yêu cầu HTTP hoặc trên bắt tay Codex Responses WebSocket để đặt ghi đè cho mỗi lần bật kết nối đó. Các công tắc tắt chung và tắt từng phím vẫn được áp dụng; tiêu đề không thể bật lại tính năng nén. Khóa có danh sách công cụ rõ ràng sẽ giới hạn các công cụ mà yêu cầu có thể sử dụng.

| Giá trị       | Tác dụng                                                                                                               |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `off`         | Không nén cho yêu cầu này.                                                                                             |
| `default`     | Cấu hình mặc định bắt nguồn từ bảng điều khiển (bỏ qua cấu hình đang hoạt động). Động cơ tổn thất bị bỏ đi.            |
| `safe`        | Sử dụng gói đã định cấu hình đã loại bỏ các bước gây tổn thất.                                                         |
| `allow-lossy` | Giữ nguyên sơ đồ điều hành của yêu cầu này, bao gồm các bản tóm tắt, bộ lọc mức độ liên quan và các bản viết lại kiểu. |
| `engine:<id>` | Một công cụ duy nhất khi được bật, ví dụ `engine:rtk`. Đây là tùy chọn tham gia theo yêu cầu cho công cụ đó.           |
| `<combo>`     | Một tổ hợp được đặt tên, trước tiên khớp theo tên (không phân biệt chữ hoa chữ thường), sau đó theo id.                |

Ví dụ: `x-omniroute-compression: engine:codex-responses` chọn kích hoạt** Đầu ra của công cụ phản hồi** động cơ. `x-omniroute-compression: allow-lossy` giữ kế hoạch được cấu hình. Các tên chế độ trần như `standard` không phải là bộ chọn trừ khi cấu hình nén đã lưu có tên đó. Các giá trị không được nhận dạng sẽ bị bỏ qua, do đó yêu cầu tuân theo chính sách đã định cấu hình.

Khi ghi đè Mặc định, tự động kích hoạt hoặc định tuyến bị hạ cấp, OmniRoute sẽ giữ các bước không mất dữ liệu được nhận dạng từ quy trình xếp chồng đã định cấu hình theo thứ tự. Nó chỉ quay trở lại `session-dedup → lite` khi không còn bước lossless được cấu hình nào tồn tại.

Bảng điều khiển Cài đặt** Đường ống hiệu quả** bản xem trước hiển thị kế hoạch cho các yêu cầu thông thường và nếu được định cấu hình, một kế hoạch riêng cho các yêu cầu đáp ứng ngưỡng kích hoạt tự động.

Kế hoạch đã áp dụng được phản ánh trở lại trong tiêu đề phản hồi `X-OmniRoute-Compression: <mode>; source=<source>`, trong đó `<source>` là một trong `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` hoặc `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Nội dung được bảo vệ

Công cụ nén **luôn bảo toàn:**

- ✅ Khối mã (có hàng rào và nội dòng)
- ✅ URL và đường dẫn tệp
- ✅ Cấu trúc JSON và dữ liệu có cấu trúc
- ✅ Định danh và token kỹ thuật được bảo vệ
- ✅ Biểu thức toán học
- ✅ Định nghĩa lệnh gọi công cụ/hàm
- ✅ Lời nhắc hệ thống (trong chế độ lite)

Tính năng khôi phục đầu ra thô của RTK sẽ che giấu các khóa API phổ biến, bearer token, Slack token, khóa truy cập AWS,
mật khẩu, token và thông tin bí mật trước khi bất kỳ thứ gì được lưu trữ.

---

## Thống kê nén

Mọi yêu cầu nén đều bao gồm số liệu thống kê trong nhật ký máy chủ:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Lộ trình theo giai đoạn

| Giai đoạn    | Chế độ                                                                                                                                                                                           | Trạng thái      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| Giai đoạn 1  | Tắt, Nhẹ                                                                                                                                                                                         | ✅ Đã phát hành |
| Giai đoạn 2  | Tiêu chuẩn, Mạnh, Cực mạnh                                                                                                                                                                       | ✅ Đã phát hành |
| Giai đoạn 3  | RTK, Xếp chồng, Tổ hợp nén                                                                                                                                                                       | ✅ Đã phát hành |
| Giai đoạn 4  | Kiểu đầu ra, Ultra cấp SLM, bộ công cụ đánh giá                                                                                                                                                  | ✅ Đã phát hành |
| Giai đoạn 4C | Ngân sách ngữ cảnh thích ứng ("núm điều chỉnh") — công cụ tính toán + API (`contextBudget` trên `PUT /api/settings/compression`) + các tùy chọn kiểm soát chế độ/chính sách trên bảng điều khiển | ✅ Đã phát hành |

---

## Lời cảm ơn

Các quy tắc nén của chế độ Tiêu chuẩn được lấy cảm hứng từ **[Caveman](https://github.com/JuliusBrussee/caveman)** của **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — dự án lan truyền mạnh mẽ với phương châm "tại sao dùng nhiều token khi ít token vẫn làm được việc". Caveman báo cáo số token đầu ra ít hơn `~75%`, mức tiết kiệm đầu ra trung bình trong điểm chuẩn là `65%`, phạm vi đầu ra là `22-87%` và một công cụ nén đầu vào `~46%`.

Chế độ RTK được lấy cảm hứng từ **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** của **[RTK AI](https://github.com/rtk-ai)** — dự án nén đầu ra lệnh hiệu năng cao dành cho terminal, quy trình build, kiểm thử, git và lọc đầu ra công cụ. RTK báo cáo mức tiết kiệm `60-90%`, với phiên mẫu trong README cho thấy tiết kiệm được `~80%`.

---

## Hệ thống nén tiên tiến

Ngoài 7 chế độ được mô tả ở trên (nguồn cũng chấp nhận các chế độ `codex-responses` và `omniglyph` mà hướng dẫn này không đề cập), các phần bên dưới bao gồm các tính năng hoạt động bên trong hoặc bên cạnh các chế độ đó: Nén kết quả công cụ và Lão hóa lũy tiến là bước 1 và 2 của công cụ tích cực (Chế độ linh hoạt và bước `aggressive` của đường ống xếp chồng), Đường ống xếp chồng là cách chạy chế độ Xếp chồng, Nén nhận biết bộ đệm hạ cấp `aggressive` và `ultra` xuống `standard` đối với các nhà cung cấp bộ nhớ đệm trong khi nén bật, Chế độ đầu ra Caveman và Kiểu đầu ra là các hướng dẫn chọn tham gia của lời nhắc hệ thống, tắt theo mặc định, định hình đầu ra của mô hình thay vì nén yêu cầu.

### Nén nhận biết bộ đệm

Một số nhà cung cấp (như Anthropic với bộ nhớ đệm nhanh chóng) hỗ trợ** bộ nhớ đệm nhanh chóng** , cho phép họ lưu vào bộ nhớ đệm các phần của lời nhắc để giảm chi phí và độ trễ. Khi bộ nhớ đệm được bật, tính năng nén mạnh mẽ thực sự có thể** đau** hiệu suất vì nó thay đổi mã thông báo được lưu trong bộ đệm, làm mất hiệu lực bộ đệm.

Mô-đun `cachingAware.ts` giải quyết vấn đề này bằng cách** phát hiện bối cảnh bộ nhớ đệm** Và** điều chỉnh chiến lược nén** tương ứng.

#### Nó hoạt động như thế nào

1. **Phát hiện bối cảnh bộ nhớ đệm** — Quét phần thân yêu cầu để tìm các điểm đánh dấu `cache_control`
2. **Xác định nhà cung cấp bộ nhớ đệm** — Kiểm tra xem nhà cung cấp mục tiêu có hỗ trợ bộ đệm không
3. **Điều chỉnh chiến lược** — Hạ cấp `aggressive`/`ultra` xuống `standard` dành cho nhà cung cấp bộ nhớ đệm
4. **Bỏ qua lời nhắc hệ thống** — Lời nhắc hệ thống thường được lưu vào bộ nhớ đệm, vì vậy đừng nén chúng

Trình trợ giúp chiến lược cũng trả về cờ `deterministicOnly`, nhưng trình xây dựng kế hoạch chỉ sử dụng chiến lược — không có gì ở phía dưới đọc cờ ngày hôm nay.

#### Ví dụ về mã

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Khi nào nên sử dụng

Nén nhận biết bộ đệm là** luôn bật** — không cần cấu hình. Nó khởi động bất cứ khi nào quá trình nén được bật và nhà cung cấp mục tiêu hỗ trợ bộ nhớ đệm nhanh chóng (Anthropic, OpenAI, v.v.); Không bắt buộc phải có các điểm đánh dấu `cache_control` rõ ràng — một mình nhà cung cấp bộ nhớ đệm kích hoạt việc hạ cấp và chỉ riêng các điểm đánh dấu thì không bao giờ làm được (việc phát hiện điểm đánh dấu cung cấp dữ liệu đo từ xa về bộ nhớ đệm chứ không phải quyết định chiến lược).

OpenRouter chỉ được tính là nhà cung cấp bộ nhớ đệm cho các mô hình `anthropic/*` : các yêu cầu giữ các điểm dừng `cache_control` mà khách hàng đã gửi (tối đa là 4) và bộ bảo vệ bảo vệ tiền tố, trong khi mọi họ OpenRouter khác (`openai/`, `google/`, `qwen/`, …) vẫn bị loại bỏ và không được bảo vệ.

#### Tính ổn định của tiền tố (điểm dừng cuộn)

Nhà cung cấp khớp tiền tố được lưu trong bộ nhớ đệm theo nội dung, không phải theo vị trí của điểm dừng — mà điểm dừng quyết định tiền tố nào được lưu vào bộ nhớ đệm** tất cả** . Khi khách hàng di chuyển điểm dừng của nó mỗi lượt (Claude Code đánh dấu thông báo từ thứ hai đến cuối cùng), một phép biến đổi hoạt động khác nhau trên khối được đánh dấu sẽ tạo ra phần thân có các thông báo ban đầu thay đổi khi điểm đánh dấu tiến lên. Sau đó, nhà cung cấp chỉ khớp với điểm dừng cuối cùng vẫn khớp với — thường là lời nhắc của hệ thống — và lập hóa đơn lại mọi thứ sau đó.

Compression therefore has to stay a **pure function of the content**: `cache_control` is metadata that is carried through untouched, never a reason to skip a block. That rule binds the per-message engines; `session-dedup` (content already sent this session), `read-lifecycle` (only after a later read/write touches the same path) and progressive aging (turn distance) are not functions of the message alone, which is why those ids are outside the deterministic memo whitelist (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` compresses a marked `tool_result` exactly like an unmarked one for this reason (regression: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), and the live zone (`liveZone.ts`) enforces the same rule one level up by reusing a frozen, byte-stable prefix and overlaying only the current request's markers.

### Lão hóa tiến bộ

Những cuộc trò chuyện dài sẽ tích lũy nhiều lượt nhắn tin, nhưng những lượt cũ hơn sẽ trở nên ít liên quan hơn. mô-đun `progressiveAging.ts`** làm suy giảm tin nhắn theo khoảng cách lần lượt** (khoảng cách được đo từ khi kết thúc cuộc trò chuyện). Với các giá trị mặc định được vận chuyển (`verbatim: 2, light: 2, moderate: 3`):

- **2 lượt cuối (khoảng cách ≤ 2)** : Được giữ nguyên văn
- **Khoảng cách 3** : Nén Caveman (loại bỏ phụ)
- **Khoảng cách 4 +** : Tóm tắt tin nhắn trợ lý; tin nhắn của người dùng giảm xuống dòng đầu tiên, giới hạn ở 120 ký tự; các vai trò khác không bị ảnh hưởng. Lời nhắc của hệ thống, tin nhắn cũ và tin nhắn mới nhất của người dùng luôn được giữ nguyên nguyên văn bất kể khoảng cách. Không có gì bị loại bỏ hoàn toàn và không thể truy cập được dải `light` với các giá trị mặc định được vận chuyển (`light` bằng `verbatim`).

#### Ví dụ về mã

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Khi nào nên sử dụng

Lão hóa tiến triển là** luôn bật** đối với chế độ `aggressive` — đây là bước 2 của `compressAggressive()`. Chế độ Ultra không chạy nó. Nó đặc biệt hiệu quả đối với:

- Phiên mã hóa chạy dài
- Cuộc trò chuyện nhiều ngày
- Quy trình công việc đại lý với nhiều lệnh gọi công cụ

### Chế độ đầu ra Caveman

Chế độ đầu ra Caveman bổ sung** hướng dẫn nhắc nhở hệ thống** yêu cầu chính mô hình cung cấp đầu ra ngắn gọn — cấp độ `lite` yêu cầu các câu trả lời ngắn gọn giữ nguyên các câu đầy đủ, `full` yêu cầu mô hình "trả lời ngắn gọn như người tiền sử thông minh" và `ultra` yêu cầu đầu ra bằng điện báo; hướng dẫn chỉ yêu cầu, họ không thể đảm bảo điều đó. Các yêu cầu nhận chúng thông qua `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` trước tiên giải quyết lựa chọn bằng shim tương thích ngược (`resolveOutputStyleSelection()` trong `open-sse/services/compression/outputStyles/backCompat.ts`), trong khi `outputStyles` trống, ánh xạ `cavemanOutputMode` đã bật sang kiểu đầu ra `terse-prose` tại `cavemanOutputMode.intensity` (xem Back-compat bên dưới); một lựa chọn `outputStyles` không trống được sử dụng nguyên trạng và `cavemanOutputMode.enabled` và `intensity` khi đó không có hiệu lực, trong khi chuyển đổi `autoClarity` của nó vẫn được áp dụng. `outputMode.ts` chứa các văn bản hướng dẫn (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), bỏ qua nội dung và trình trợ giúp vị trí mà tính năng tiêm sử dụng; kim phun `applyCavemanOutputMode()` của riêng nó không có lệnh gọi sản xuất.

#### Nó hoạt động như thế nào

Chế độ này không nén đầu vào. Nó thêm một khối lệnh vào dấu nhắc hệ thống (xem Cách hoạt động của tính năng chèn bên dưới) và mọi chế độ nén đầu vào được chọn cho yêu cầu vẫn chạy sau đó, trên phần thân hiện mang khối đó. Trước mệnh đề ranh giới chung mà mọi cấp độ đều kết thúc, cấp độ `full` tiếng Anh có nội dung:

> "Trả lời ngắn gọn như người thượng cổ thông minh. Bỏ bài viết (a/an/the), phụ (just/really/basically/actually/simply), lời nói vui, phòng ngừa rủi ro. Đoạn OK. Từ đồng nghĩa ngắn (lớn không mở rộng, sửa lỗi không triển khai). Giữ tất cả nội dung kỹ thuật, mã, lỗi, URLs, số nhận dạng chính xác."

Điều này đặc biệt hiệu quả đối với:

- Tạo mã (đầu ra terser = ít mã thông báo hơn)
- Hỏi đáp nhanh (không cần giải thích phức tạp)
- Xử lý hàng loạt (tối đa hóa thông lượng)

#### Khi nào nên sử dụng

Chế độ đầu ra Caveman là** chọn tham gia** . Khi bật tính năng nén (`enabled: true`, nút bật tắt chính trên trang Cài đặt nén), hãy bật tính năng này bằng `cavemanOutputMode.enabled`; `intensity` chọn `lite`, `full` hoặc `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Một tổ hợp nén** Chế độ đầu ra** chuyển đổi (`outputMode`, cấp độ trong `outputModeIntensity`) đặt cùng một công tắc cho các yêu cầu mà kết hợp áp dụng và công cụ `omniroute_set_compression_engine` MCP ghi nó thông qua đối số `outputMode` boolean của nó. Lựa chọn `outputStyles` không trống sẽ được ưu tiên hơn công tắc này. Trong bảng điều khiển, việc bật** văn xuôi ngắn gọn** kiểu đầu ra chèn cùng một khối (xem Kiểu đầu ra bên dưới).

### Kiểu đầu ra (danh mục)

Chế độ đầu ra Caveman ở trên là** con đường kiểu đơn kế thừa** . Giai đoạn 4 đã khái quát nó thành một danh mục gồm các kiểu đầu ra có thể kết hợp: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Mỗi kiểu là một hướng dẫn do hệ thống nhắc nhở, yêu cầu chính mô hình đó để có đầu ra rẻ hơn; các kiểu có thể được kích hoạt cùng nhau và được đưa vào theo thứ tự danh mục.

| Phong cách                                        | `id`            | Nó làm gì                                                                                                                                                                                                                                                                                            | Ngôn ngữ hướng dẫn                              |
| ------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| văn xuôi ngắn gọn                                 | `terse-prose`   | Thả filler/articles/hedging; giữ chính xác nội dung kỹ thuật. Văn bản giống với chế độ đầu ra nguyên thủy (được tham chiếu, không được gõ lại).                                                                                                                                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi   |
| Ít mã hơn                                         | `less-code`     | thang YAGNI : thay đổi hoạt động nhỏ nhất, không có sự trừu tượng không được yêu cầu.                                                                                                                                                                                                                | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi   |
| Tóc đuôi ngựa (nhà phát triển cao cấp lười biếng) | `ponytail`      | "Mã tốt nhất là mã không bao giờ được viết": tái sử dụng > viết lại, nguyên nhân gốc rễ của triệu chứng >, cách làm việc khác biệt ngắn nhất.                                                                                                                                                        | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi   |
| Tôi có ADHD (hành động trước tiên)                | `i-have-adhd`   | Hành động trước (command/path/snippet trước văn xuôi), các bước giới hạn được đánh số, ONE bước tiếp theo cụ thể, không preamble/recap/closers. Chuyển thể từ [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                                     | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi   |
| Bộ lọc UI chống trượt                             | `antislop-ui`   | Mọi kỹ thuật hình ảnh đều phải vượt qua bài kiểm tra mục đích (thứ bậc, nhận dạng, khả năng đọc); không có gradients/glass/glow mặc định, bảng màu giới hạn, không có bố cục mẫu. Cả hai kiểu chống trượt đều bổ sung thêm ranh giới xác nhận quyền sở hữu không kiểm soát/không bịa đặt.            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi   |
| Bản sao chống trượt và bộ lọc con người           | `antislop-copy` | Bản sao cụ thể (không có dấu gạch ngang, CTAs chung, từ thông dụng, công cụ kết thúc chatbot, sự kiện được phát minh) cộng với các quy tắc về con người: độ tương phản WCAG AA, tiêu điểm hiển thị, phạm vi tiếp cận bàn phím, trạng thái empty/loading/error, chỉnh lại dòng trên thiết bị di động. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi   |
| Terse CJK (文言)                                  | `terse-cjk`     | câu trả lời `full`/`ultra` bằng tiếng Trung cổ (文言); `lite` chỉ yêu cầu những câu trả lời ngắn gọn mà không có từ chức năng, lời nói vui vẻ hay tô điểm.                                                                                                                                           | zh (được kiểm soát theo ngôn ngữ, xem bên dưới) |

Mỗi kiểu đều có ba mức cường độ — `lite`, `full`, `ultra` — và mọi cấp độ đều kết thúc bằng mệnh đề ranh giới chung (`SHARED_BOUNDARIES` trong `outputMode.ts`), giữ cho các khối mã, đường dẫn tệp, lệnh, lỗi và URLs luôn chính xác. Văn bản cấp độ `terse-prose` và `terse-cjk` thêm số nhận dạng vào danh sách đó.

`terse-cjk` được định vị địa phương cho `zh` ở hai nơi. Trang Cài đặt nén chỉ liệt kê hàng của nó khi ngôn ngữ UI của trang tổng quan là tiếng Trung Quốc (`zh-CN` hoặc `zh-TW`) và `applyOutputStyles()` chỉ chèn nó khi ngôn ngữ được giải quyết của yêu cầu (xem Lựa chọn ngôn ngữ bên dưới) là `zh`. Việc ẩn hàng không xóa lựa chọn `terse-cjk` đã lưu: cài đặt API chấp nhận bất kỳ id kiểu nào và việc lưu các kiểu khác trên trang sẽ giữ nguyên nó. Tại thời điểm yêu cầu, kiểm tra ngôn ngữ `applyOutputStyles()` là cổng ngôn ngữ duy nhất.

#### Cách thức hoạt động của tiêm

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) giải quyết lựa chọn dựa trên danh mục (id không xác định và kiểu không khớp với miền địa phương bị loại bỏ, không bao giờ có lỗi; lựa chọn giải quyết không có kiểu nào khiến phần nội dung không thay đổi, bị bỏ qua dưới dạng `no_styles`), nối các hướng dẫn đã chọn theo thứ tự danh mục, nối thêm mệnh đề ranh giới** một lần** (cộng với mệnh đề an toàn, `SAFETY_BOUNDARIES` hoặc bản dịch của nó, khi `less-code` hoặc `ponytail` được chọn) và bắt đầu khối bằng một dấu hiệu bình thường duy nhất (`[OmniRoute Output Styles]`), vì vậy việc áp dụng lại là không thể thực hiện được. Khi ngôn ngữ đã giải quyết (xem phần Lựa chọn ngôn ngữ bên dưới) có bản dịch, hướng dẫn bản địa hóa sẽ được đưa vào thay vì tiếng Anh.

Kiểm tra idempotency chạy trước khi bỏ qua nội dung. Nếu điểm đánh dấu `[OmniRoute Output Styles]` đã xuất hiện trong trường `system` cấp cao nhất, thông báo hệ thống có nội dung chuỗi hoặc trường `instructions` Phản hồi cho định dạng yêu cầu tương ứng, thì nội dung sẽ không thay đổi dưới dạng `already_applied`. các** Tự động bỏ qua rõ ràng** chuyển đổi (`cavemanOutputMode.autoClarity`, bật theo mặc định) kiểm tra văn bản của người dùng để tìm các từ khóa bảo mật, hành động không thể đảo ngược, làm rõ hoặc nhạy cảm với thứ tự. Nó bỏ qua các câu trả lời của trợ lý, đầu ra của công cụ và khai thác các phân đoạn `<system-reminder>` bên trong văn bản của người dùng. Văn bản nhắc nhở ban đầu vẫn đến được mô hình. Theo mặc định, văn bản mới nhất của con người sẽ quyết định ở mỗi lượt. Khi bật `cavemanOutputMode.cacheStableDecision` (tắt theo mặc định; đặt thông qua `PUT /api/settings/compression`), một yêu cầu có mục tiêu hỗ trợ bộ nhớ đệm nhắc nhở hoặc mang dấu nhắc bộ nhớ đệm cho phép lời nhắc đầu tiên của con người đặt lựa chọn cho cuộc trò chuyện. Sau đó, các lời nhắc văn bản sẽ giữ nguyên tiền tố hệ thống và các ranh giới an toàn hiện có của kiểu. Tắt Tự động làm rõ sẽ bỏ qua việc kiểm tra từ khóa. Các yêu cầu mang phương tiện truyền thông vẫn bỏ qua việc chèn kiểu để duy trì nền tảng đa phương thức.

Khi đường vòng cho phép rẽ với các tin nhắn đi qua, `placeSystemInstruction()` sử dụng vị trí khớp đầu tiên:

1. Thông báo hệ thống hàng đầu có nội dung chuỗi: khối được thêm vào sau văn bản của nó.
2. Trường `system` cấp cao nhất: khối được thêm vào sau văn bản của chuỗi hoặc được thêm dưới dạng khối văn bản mới vào mảng khối nội dung.
3. Thông báo hệ thống đầu tiên sau này có nội dung chuỗi: khối được thêm vào sau văn bản của nó.
4. Yêu cầu Claude Messages có thể lưu trong bộ nhớ đệm mà không cần lời nhắc hệ thống, với `cacheStableDecision` được bật: trường `system` cấp cao nhất mới giữ khối ở tiền tố.
5. Yêu cầu Hoàn thành trò chuyện có thể lưu trong bộ nhớ đệm mà không cần lời nhắc hệ thống, đã bật `cacheStableDecision` : thông báo hệ thống hàng đầu sẽ giữ khối ở cùng một vị trí.
6. Nếu không thì hãy thêm một thông báo hệ thống theo sau. Bản dịch Claude xử lý nó theo chính sách chuyển hệ thống của tuyến đường.

Đối với nội dung Phản hồi, tính năng Tự động làm rõ sẽ kiểm tra chuỗi `input` hoặc người dùng chuyển sang mảng `input`. Khối được nối vào chuỗi `instructions` hoặc trở thành `instructions` nếu phần thân mang `input` và không có chuỗi `instructions`. Phần nội dung không có trường `instructions` chuỗi cũng như không có chuỗi hoặc mảng `input` được giữ nguyên và bị bỏ qua dưới dạng `no_messages`.

#### Cách kích hoạt

Trong bảng điều khiển:** Bối cảnh nén Cài đặt nén →** (`/dashboard/context/settings`), Phần kiểu đầu ra: một hàng cho mỗi kiểu với chuyển đổi on/off và bộ chọn cấp độ. Kiểu được chèn trong khi tính năng nén được bật (chuyển đổi chính của trang, `enabled`). các** Tự động bỏ qua rõ ràng** chuyển đổi đang ở trên** người thượng cổ** trang (`/dashboard/context/caveman`), trong đó** Chế độ đầu ra** thẻ. Theo lập trình, cấu hình nén vẫn duy trì lựa chọn dưới dạng:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Tương thích ngược: trong khi `outputStyles` trống, cài đặt `cavemanOutputMode.enabled` kế thừa sẽ ánh xạ tới `terse-prose` tại `cavemanOutputMode.intensity`. Sau đó, khối bắt đầu bằng điểm đánh dấu `[OmniRoute Output Styles]`, trong đó bộ tiêm `applyCavemanOutputMode()` kế thừa đã viết `[OmniRoute Caveman Output Mode]`. Bên dưới điểm đánh dấu, văn bản khớp với nội dung kế thừa trong en, pt-BR, es, de, fr, it, ru, id và vi; trong ja và zh nó có thêm một khoảng trắng trước mệnh đề ranh giới. `terse-prose` dịch sang pt-BR, es, de, fr, it, ru, zh, ja, id và vi, do đó, một yêu cầu có ngôn ngữ được giải quyết là `hu` sẽ nhận được văn bản tiếng Anh trong đó trình tiêm kế thừa đã sử dụng văn bản tiếng Hungary của nó.

Lựa chọn ngôn ngữ kiểu đầu ra (`resolveOutputStyleLanguage()` trong `outputStyles/apply.ts`): khi bật `languageConfig.enabled`, `autoDetect` lấy mẫu văn bản người dùng từ `messages` hoặc Phản hồi `input` và chạy trình phát hiện ngôn ngữ của công cụ Caveman (`detectCompressionLanguage()`). Nó đọc lời nhắc người dùng chứa văn bản mới nhất hoặc lời nhắc đầu tiên trong yêu cầu có thể lưu vào bộ nhớ đệm khi `cavemanOutputMode.cacheStableDecision` được bật. Trình phát hiện trả về `zh` cho văn bản có ký tự Hán và không có kana; nếu không nó sẽ trả về bất kỳ cái nào trong số `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` và `id` có nhiều gợi ý trùng khớp nhất và `en` khi không có văn bản — nào khớp thì nó không thể phân loại thành tiếng Anh, không bao giờ `defaultLanguage` và `vi` không bao giờ được phát hiện mặc dù các kiểu gửi văn bản `vi`. Khi yêu cầu không có văn bản của người dùng hoặc khi tắt `autoDetect`, `defaultLanguage` sẽ được áp dụng, sau đó là tiếng Anh. Khi tắt `languageConfig.enabled`, ngôn ngữ là — tiếng Anh trừ khi tổ hợp nén áp dụng cho yêu cầu (tổ hợp được gán cho tổ hợp định tuyến của yêu cầu hoặc tổ hợp nén mặc định chatCore chuyển sang cho đường ống xếp chồng tích hợp): áp dụng tổ hợp sẽ bật `languageConfig.enabled` cho yêu cầu đó và đặt `defaultLanguage` từ gói ngôn ngữ của tổ hợp (giá trị đã lưu nếu đó là một trong các gói của tổ hợp, nếu không thì gói đầu tiên của tổ hợp, mặc định là `en`), trong khi `autoDetect` đã lưu (bật theo mặc định) vẫn được áp dụng. Công cụ nhập liệu Caveman chọn ngôn ngữ gói quy tắc — khác nhau cho mỗi phần văn bản và khi tắt tính năng tự động phát hiện, hãy kiểm soát `enabledPacks`.

Ma trận ngôn ngữ kiểu × được ghim bởi `tests/unit/compression/output-styles-i18n-matrix.test.ts`: mọi kiểu danh mục đều cần một mục nhập trong `BASELINE_LANGUAGES` của bài kiểm tra; một kiểu không được kiểm soát ngôn ngữ phải gửi một bản dịch pt-BR ( `terse-cjk` được kiểm soát theo ngôn ngữ được miễn quy tắc này) trừ khi nó được liệt kê trong `KNOWN_ENGLISH_ONLY`, kiểu này chỉ có thể chứa các kiểu không có bản dịch nào — một kiểu được liệt kê có bất kỳ bản dịch nào không vượt qua bài kiểm tra; và một kiểu không vượt qua bài kiểm tra khi nó mất ngôn ngữ mà mục nhập `BASELINE_LANGUAGES` của nó liệt kê. Để thêm kiểu, hãy xem [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Công cụ nén kết quả

`compressToolResult()` trong `open-sse/services/compression/toolResultCompressor.ts` nén văn bản kết quả công cụ bằng** 5 chiến lược** . Nó thử chúng theo thứ tự này và chiến lược được kích hoạt đầu tiên có kiểm tra khớp với nội dung sẽ quyết định kết quả:

1. **`fileContent`** : nội dung từ 3 dòng trở lên trong đó ít nhất một dòng, bỏ qua thụt đầu dòng, bắt đầu bằng `import`, `export`, `function`, `class`, `const`, `let`, `var` hoặc `return` (từ khóa cộng với khoảng trắng) hoặc với `if`, `for` hoặc `while` theo sau là `(` hoặc một khoảng trắng theo sau là `(`, giữ nguyên 20 dòng đầu tiên và 5 dòng cuối cùng, với phần giữa được đánh dấu bỏ qua.
2. **`grepSearch`** : nội dung có ít nhất một dòng có dạng `<path>:<digits>:`, trong đó văn bản trước dấu hai chấm đầu tiên không có khoảng trắng, chỉ giữ lại những dòng đó, tối đa là 30, theo sau là số lượng bất kỳ kết quả trùng khớp nào khác và danh sách các tệp phù hợp; mọi dòng khác đều bị loại bỏ. Một dòng như vậy là đủ để kích hoạt chiến lược, do đó, một dòng nhật ký bắt đầu bằng dấu thời gian chẳng hạn như `12:30:45` cũng được tính.
3. **`shellOutput`** : đầu ra chứa một chuỗi ANSI CSI (`ESC[` rồi đến các chữ số hoặc dấu chấm phẩy rồi đến một chữ cái, như trong mã màu) hoặc một `$` theo sau là khoảng trắng ở bất kỳ vị trí nào trong văn bản sẽ làm mất các chuỗi đó (các ký tự thoát khác, chẳng hạn như `ESC[?25l` hoặc chuỗi tiêu đề cửa sổ OSC, được giữ lại) và giữ lại 50 dòng cuối cùng, với các dòng lặp lại liên tiếp được thu gọn. Bởi vì kiểm tra này chạy trước `json` và `errorMessage`, JSON hoặc đầu ra lỗi có chứa `$` như vậy không bao giờ đạt được chúng khi `shellOutput` được bật.
4. **`json`** : tải trọng JSON trên 2.000 ký tự bắt đầu bằng `{` hoặc `[` (sau khoảng trắng tùy chọn) và các phân tích cú pháp được tóm tắt: một mảng gồm hơn 7 mục giữ 5 mục đầu tiên và 2 mục cuối cùng cùng tổng số lượng của nó, đồng thời một đối tượng giữ 20 khóa đầu tiên, với mỗi đối tượng lồng nhau hoặc giá trị mảng được thay thế bằng phần giữ chỗ `{…N keys}` (đối với một mảng, N là độ dài của nó) và điểm đánh dấu `_remaining_<N>_keys` đếm các khóa bị bỏ qua 20 khóa đầu tiên. được sao chép toàn bộ, do đó, một đối tượng có 20 khóa trở xuống không có giá trị lồng nhau chỉ được thụt lề lại — một đối tượng được rút gọn sẽ nhận được các ký tự và không thay đổi.
5. **`errorMessage`** : đầu ra chứa, ở bất kỳ đâu và trong bất kỳ trường hợp chữ cái nào, `error:`, `error` (từ theo sau là khoảng trắng, như trong `no error found`), `[error]`, `exception:`, `exception` theo sau là khoảng trắng, `[exception]` hoặc `traceback` giữ dòng đầu tiên, 10 dòng tiếp theo và 3 dòng cuối cùng, với điểm đánh dấu `… [N frames elided] …` thay cho các dòng giữa chúng. Điểm đánh dấu chỉ xuất hiện khi có hơn 13 dòng theo sau dòng đầu tiên, do đó lỗi đầu ra từ 14 dòng trở xuống không được rút ngắn (ở mức 12 hoặc 13 dòng, 3 dòng lặp lại cuối cùng đã được giữ lại).

Sau khi một chiến lược phù hợp, ngay cả một chiến lược không tiết kiệm được gì, các chiến lược sau đó sẽ không được thử. Khi chiến lược so khớp không lưu mã thông báo ước tính (độ dài ÷ 4, làm tròn), — chẳng hạn như tệp giống mã có 25 dòng trở xuống hoặc mảng JSON trên 2.000 ký tự với 7 mục trở xuống — công cụ tích cực sẽ giữ kết quả công cụ ban đầu: cả hai người gọi (`compressAggressive()` và `compressAnthropicToolResultBlock()`) giữ nguyên bản gốc khi `saved` bằng 0 hoặc thấp hơn, trong khi bản thân `compressToolResult()` vẫn trả về kết quả đầu ra của chiến lược đó. Bước kết quả công cụ không phải là từ cuối cùng: trình tóm tắt dự phòng của công cụ vẫn có thể rút ngắn tin nhắn `tool` hoặc `function` dài hơn 8.192 ký tự (`maxTokensPerMessage`, 2.048, lần 4).

#### Khi nào nên sử dụng

Nén kết quả công cụ là bước 1 của công cụ tích cực (`compressAggressive()` trong `open-sse/services/compression/aggressive.ts`), do đó, nó chạy ở chế độ Linh hoạt và ở bước `aggressive` của một đường ống xếp chồng lên nhau. Nó nén các tin nhắn `tool` và `function` có hình dạng OpenAI cũng như văn bản bên trong các khối Anthropic `tool_result`. Mỗi chiến lược đều có công tắc riêng theo `aggressive.toolStrategies`, tất cả đều được bật theo mặc định. Trong bảng điều khiển, các công tắc nằm trong trang Caveman** Trình độ cao** xem trong khi tính năng nén được bật và chế độ mặc định là Linh hoạt.

### Đường ống xếp chồng lên nhau

Chế độ xếp chồng chạy** nhiều động cơ theo trình tự** — thường là RTK trước tiên (tiết kiệm 60-90% đầu ra công cụ), sau đó là Caveman trên văn bản còn lại ( tiết kiệm đầu vào ~ 46%). Sáng tác, đó là** Phạm vi đủ điều kiện 78-95%** (xem Toán tiết kiệm ngược dòng ở trên): `1 - (1 - 0.60..0.90) × (1 - 0.46)` trung bình ≈ 89%.

#### Nó hoạt động như thế nào

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Khi nào nên sử dụng

Sử dụng chế độ xếp chồng cho:

- Quy trình làm việc nặng về công cụ (mã hóa tác nhân, nghiên cứu)
- Xử lý hàng loạt nhạy cảm với chi phí
- Khi bạn cần tiết kiệm token tối đa

Các đường ống xếp chồng được định cấu hình thông qua cài đặt nén `stackedPipeline` chung hoặc thông qua tổ hợp nén có tên được gán cho tổ hợp định tuyến (xem Ghi đè mỗi tổ hợp ở trên) — không thông qua `modePack` tự động kết hợp (trường đó chỉ tính lại lựa chọn mô hình kết hợp tự động và `stacked` không phải là tên gói hợp lệ).

---

## Ghi đè chế độ nén cho từng combo

Bạn có thể ghi đè chế độ nén toàn cục **cho từng combo** để tinh chỉnh hành vi
cho các trường hợp sử dụng khác nhau:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Điều này hữu ích cho:

- **Combo lập trình**: Sử dụng chế độ `aggressive` cho các phiên dài
- **Combo hỏi đáp nhanh**: Sử dụng chế độ `lite` để phản hồi nhanh
- **Combo sử dụng nhiều công cụ**: Sử dụng chế độ `stacked` để tiết kiệm tối đa
- **Combo production**: không bật ghi đè đối với các nhà cung cấp có bộ nhớ đệm — cơ chế điều chỉnh nhận biết bộ nhớ đệm luôn bật sẽ tự động hạ `aggressive`/`ultra` xuống `standard`
  (không có chế độ `cache-aware` để lựa chọn)

---

## Xem thêm

- [Cấu hình môi trường](../reference/ENVIRONMENT.md) — Các biến môi trường về nén
- [Hướng dẫn kiến trúc](../architecture/ARCHITECTURE.md) — Cơ chế nội bộ của quy trình nén
- [Hướng dẫn sử dụng](../guides/USER_GUIDE.md) — Bắt đầu sử dụng tính năng nén
- [Nén RTK](./RTK_COMPRESSION.md) — Bộ lọc RTK, mô hình tin cậy, cổng xác minh, khôi phục đầu ra thô
- [Các công cụ nén](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, API, MCP, bảng điều khiển
- [Định dạng quy tắc nén](./COMPRESSION_RULES_FORMAT.md) — Định dạng gói quy tắc JSON
- [Gói ngôn ngữ nén](./COMPRESSION_LANGUAGE_PACKS.md) — Các quy tắc Caveman dành riêng cho từng ngôn ngữ
