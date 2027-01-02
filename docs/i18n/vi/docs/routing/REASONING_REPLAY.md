# REASONING_REPLAY (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Nguồn của sự thật:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute nắm bắt trợ lý `reasoning_content` được tạo bởi các mô hình chế độ tư duy và phát lại nó một cách minh bạch theo các yêu cầu nhiều lượt khi nhà cung cấp ngược dòng yêu cầu. Điều này giúp loại bỏ các lỗi HTTP 400 mà các nhà cung cấp nghiêm ngặt gặp phải khi lịch sử hội thoại của khách hàng thiếu lý do của lượt trước.

## Tại sao điều này tồn tại

Một số nhà cung cấp chế độ tư duy từ chối lượt tiếp theo trừ khi** tin nhắn trợ lý trước đó bao gồm `reasoning_content` gốc** . Ngược dòng trả về 400 với các thông báo như:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Nhưng các khách hàng thông thường (Cursor, Cline, Roo Code, OpenAI SDK) loại bỏ `reasoning_content` khỏi lịch sử mà chúng phát lại. OmniRoute khôi phục nó từ bộ đệm phía máy chủ để yêu cầu mà thượng nguồn nhìn thấy là nhất quán. Sự cố #1628 đã giới thiệu tính bền bỉ memory/SQLite lai để quá trình tồn tại của bộ đệm được khởi động lại.

## Ngành kiến trúc

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

Việc chụp xảy ra ở `open-sse/handlers/chatCore.ts` (hai địa điểm, tại hai địa điểm gọi `cacheReasoningFromAssistantMessage` ). Việc phát lại xảy ra trong `open-sse/translator/index.ts` sau khi ép buộc lược đồ nhưng trước khi gửi đi.

Các mục nhập cuộc gọi công cụ được lưu trữ trong `buildToolCallCacheKey()`, bản tóm tắt phạm vi yêu cầu, nhà cung cấp và mô hình cũng như id cuộc gọi công cụ, do đó, cùng một id được sử dụng bởi khóa, phiên hoặc mục tiêu API khác không chọn hoặc ghi đè mục nhập. Phạm vi đến từ `buildReasoningCacheScope()`: id khóa API, cộng với khóa phiên khi yêu cầu có. Do đó, cột `tool_call_id` và bảng điều khiển hiển thị thông báo này cho các mục nhập đó. Cả chụp và phát lại đều sử dụng nhận dạng provider/model được yêu cầu, trước khi bí danh vòng đời hoặc chuẩn hóa biến thể nỗ lực thay đổi mô hình ngược dòng, do đó cả hai bên đều khóa và xác thực cùng một mục nhập.

Các lượt trợ lý đơn giản (không gọi công cụ) được khóa khác nhau: `buildAssistantMessageCacheKey()` phân tích phạm vi phiên, nhà cung cấp và mô hình, cộng với bản ghi định dạng OpenAI được chuẩn hóa cho đến lượt đó, vì DeepSeek yêu cầu lý luận _mọi_ lượt trước khi `tools` có mặt. Đối với các mục tiêu API phản hồi (ví dụ `opencode-go/deepseek-v4-flash`, được định tuyến đến `/responses`), phần thượng nguồn mang `input`, không phải `messages`, do đó `translateRequest()` (`open-sse/translator/index.ts`) báo cáo bản ghi trục mà nó đã tiêu hóa thông qua tùy chọn gọi lại và các trang web chụp sẽ tiêu hóa cùng bản ghi đó. Thẻ phát lại Phản hồi chạy trên trục OpenAI cho mọi định dạng nguồn, vì vậy các ứng dụng khách Anthropic Messages (Claude → OpenAI → Phản hồi) cũng được phát lại.

## Lưu trữ — Bộ nhớ lai + SQLite

Đường dẫn nóng sử dụng `Map` trong bộ nhớ (LRU-by-creation) được hỗ trợ bởi bảng SQLite để khắc phục sự cố và hiển thị bảng điều khiển.

| Lớp   | Thực hiện                                         | Mục đích                                                      |
| ----- | ------------------------------------------------- | ------------------------------------------------------------- |
| Ký ức | `Map` trong `open-sse/services/reasoningCache.ts` | Tra cứu nhanh, đuổi già nhất ở 200                            |
| DB    | bảng `reasoning_cache` (`src/lib/db/`)            | Kiên trì trong quá trình khởi động lại, tăng số liệu thống kê |

Viết đi đến cả hai. Đọc tham khảo bộ nhớ trước, sau đó quay lại DB (lần truy cập DB được đưa trở lại bộ nhớ). Lỗi DB không nghiêm trọng — bộ đệm trong bộ nhớ tiếp tục phục vụ đường dẫn nóng.

**Mặc định:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Mục bộ nhớ tối đa: `200` (`MAX_MEMORY_ENTRIES`)
- Trục xuất: `createdAt` lâu đời nhất đầu tiên

## Lược đồ cơ sở dữ liệu

Di chuyển: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

Các chỉ mục: `expires_at`, `provider`, `model`, `created_at`. `expires_at` được lưu trữ dưới dạng giây kỷ nguyên Unix; lớp SELECT bình thường hóa các giá trị văn bản cũ thông qua `EXPIRES_AT_EPOCH_SQL`.

## Phát hiện nhà cung cấp/mô hình

Tính năng phát lại được bật khi `requiresReasoningReplay(provider, model)` trả về `true`. Hàm kiểm tra hai danh sách trong `open-sse/services/reasoningCache.ts`.

**Nhà cung cấp IDs (khớp chính xác, không phân biệt chữ hoa chữ thường):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**Mẫu biểu thức chính quy mô hình (không phân biệt chữ hoa chữ thường):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` và `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro, hậu tố `-free` tùy chọn)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (các biến thể Qwen4 preserve_thinking; `-nothink` vẫn bị loại trừ)
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Việc thêm một provider/model nghiêm ngặt mới có nghĩa là thêm vào một trong các danh sách này và viết một bài kiểm tra đơn vị xác nhận việc tiêm lại. Mô tả PR phải trích dẫn chính xác chuỗi 400 ngược dòng đã thúc đẩy sự thay đổi.

## REST API

Bộ đệm hiển thị hai điểm cuối dưới `src/app/api/cache/reasoning/route.ts`. Cả hai đều yêu cầu xác thực quản lý (`isAuthenticated` từ `@/shared/utils/apiAuth`).

| Phương pháp | Điểm cuối                                                 | Sự miêu tả                                             |
| ----------- | --------------------------------------------------------- | ------------------------------------------------------ |
| GET         | `/api/cache/reasoning`                                    | Thống kê các mục được phân trang +                     |
| GET         | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Danh sách đã lọc (`limit` được kẹp vào `[1, 200]`)     |
| DELETE      | `/api/cache/reasoning`                                    | Xóa mọi thứ (bộ nhớ + DB) và đặt lại số lượng hit/miss |
| DELETE      | `/api/cache/reasoning?provider=deepseek`                  | Chỉ xóa các mục nhập cho một nhà cung cấp              |
| DELETE      | `/api/cache/reasoning?toolCallId=call_abc`                | Xóa một mục duy nhất                                   |

**hình dạng phản hồi GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## Ghi chú hoạt động

- **Dọn dẹp:** `cleanupReasoningCache()` xóa các mục bộ nhớ đã hết hạn và chạy `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')`. Nhân viên kiểm tra sức khỏe gọi đây là định kỳ.
- **Phục hồi sự cố:** Sau khi khởi động lại, bộ nhớ trống nhưng DB vẫn giữ các mục chưa hết hạn. Việc tra cứu đầu tiên cho một `tool_call_id` nhất định là một lần truy cập DB ; tra cứu tiếp theo là lần truy cập bộ nhớ.
- **Lưu ý nâng cấp:** các mục vẫn tồn tại trước khi thay đổi không gian tên provider/model sử dụng thông báo trước đó và không còn khớp nữa; chúng vẫn ở SQLite cho đến khi 2 h TTL của chúng hết hạn và sau đó được dọn sạch.
- **Không có lý do, không có bộ đệm:** `cacheReasoningFromAssistantMessage` trả về `0` khi tin nhắn trợ lý không có trường `reasoning_content` / `reasoning`, vì vậy những phản hồi không cần suy nghĩ sẽ không mất phí.
- **Viết cũng bị kiểm soát:** cả hai đều gọi các trang web trong `chatCore.ts` (không phát trực tuyến và phát trực tuyến) chỉ gọi `cacheReasoningFromAssistantMessage()` khi `requiresReasoningReplay(provider, model)` là `true` — cùng một vị từ kiểm tra bên đọc. Các lượt cài đặt không bao giờ liên quan đến nhà cung cấp dịch vụ phát lại sẽ ngừng trả tiền cho việc ghi, cập nhật chỉ mục và try/catch trên mọi phản hồi có lý do.
- **Nhà cung cấp không nghiêm ngặt:** Khi `requiresReasoningReplay` là `false` và định dạng đích là OpenAI, người dịch** dải** bất kỳ trường `reasoning_content` từ các tin nhắn gửi đi — OpenAI Chat Completions đều không chấp nhận nó.
- **Bảo tồn cơ hội Qwen4:** Mặc định `preserve_thinking` của Qwen4 được bật và NVIDIA/Inferway chấp nhận `reasoning_content` được lặp lại ở các lượt công cụ tiếp theo. Các mô hình này lưu giữ lý luận client/translated thực hoặc được ghi lại về lịch sử công cụ định dạng OpenAI và phát lại suy nghĩ được lưu trong bộ nhớ đệm về lịch sử công cụ mục tiêu Claude, trong khi các biến thể `-nothink` vẫn bị loại trừ và các máy chủ không nghiêm ngặt không nhận được trình giữ chỗ tổng hợp khi thiếu bộ nhớ đệm cho một trong hai định dạng mục tiêu.

## Quyền sở hữu của Muse Opaque-Reasoning

Muse (`muse-code`) trả về lý do không rõ ràng ràng buộc của người gọi (`encrypted_content`). Việc phát lại nó dưới một tài khoản khác hoặc thông tin xác thực được nhắc lại không thành công ngược dòng, vì vậy các yêu cầu OAuth gốc sử dụng quyền sở hữu cấp phiên thay vì xoay vòng theo yêu cầu (`src/sse/services/museSessionOwnership.ts`, được thi hành trong `src/sse/handlers/chat.ts`). Các kết nối khóa API được chọn rõ ràng và các cấu hình chỉ khóa API vẫn giữ nguyên định tuyến hiện tại mà không có chế độ sở hữu này.

- Cung cấp phiên ID ổn định trong mỗi lượt: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` hoặc `x-codex-session-id`; cách khác, sử dụng `prompt_cache_key`, `session_id`, `conversation_id` hoặc `metadata.session_id` trong nội dung (theo thứ tự ưu tiên đó). IDs bị thiếu hoặc trống trả về 400 khi có hai hoặc nhiều tài khoản OAuth gốc đang hoạt động; với một tài khoản OAuth duy nhất thì không có gì để xoay vòng, vì vậy yêu cầu như vậy sẽ tiếp tục bỏ ghim định tuyến. Phạm vi bao gồm khóa API OmniRoute ID người gọi.
- Các phiên độc lập mới được luân chuyển vòng quanh các tài khoản OAuth gốc đang hoạt động được chính sách kết nối khóa API cho phép, được sắp xếp theo kết nối ID. Vòng tròn bỏ qua các tài khoản đang trong thời gian hồi chiêu kết nối, với trạng thái đầu cuối (`banned`, `expired`, `credits_exhausted`) hoặc bị khóa mô hình đối với mô hình được yêu cầu; Muse ghi lại thời gian hồi chiêu và trạng thái ngắt dòng của các lỗi ngược dòng như các nhà cung cấp khác. Kết nối bắt buộc rõ ràng sẽ bỏ qua vòng tròn cho phiên mới nhưng không thể ghi đè chủ sở hữu hiện có.
- Cho đến khi chủ sở hữu gửi phản hồi thành công, phiên mà chủ sở hữu không còn khả dụng sẽ được xác nhận lại trên tài khoản hoạt động tốt. Sau phản hồi thành công đầu tiên, phiên vẫn được ghim vào chủ sở hữu đó cho đến khi không hoạt động trong 30 ngày (`MUSE_SESSION_IDLE_TTL_MS`).
- Mọi lượt tiếp tục và kết quả công cụ vẫn được ghim vào chủ sở hữu phiên: kết nối, nhận dạng tài khoản và tạo thông tin xác thực suy luận, được kiểm tra lại trước các lần thử ngược dòng, bao gồm cả các lần thử làm mới thông tin xác thực. Các phản hồi gọi tham chiếu IDs/item và IDs gọi công cụ Hoàn thành trò chuyện phải được ghi lại cho phiên và thế hệ đó.
- Các bản ghi SQLite `key_value` trong không gian tên `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) vẫn duy trì quyền sở hữu và con trỏ xoay khi khởi động lại. Mỗi yêu cầu và phản hồi đã cung cấp sẽ làm mới dấu hoạt động của phiên; một phiên không hoạt động dài hơn `MUSE_SESSION_IDLE_TTL_MS` sẽ bị cắt bớt (mã pin của chủ sở hữu, cờ được phục vụ và các giá trị băm opaque/reference được ghi lại), nhiều nhất là 10 phút một lần và theo các đợt giới hạn, do đó, việc phát lại lịch sử sau này không được đóng với tư cách là chủ sở hữu không xác định. Các bản ghi chứa kết nối IDs và băm của danh tính tài khoản, thông tin xác thực, nội dung không rõ ràng và các tham chiếu tiếp tục, không phải bí mật hoặc lịch sử hội thoại. Khách hàng phải giữ lại và gửi toàn bộ lịch sử cũng như lý luận không rõ ràng của mình.
- Lý do không xác định hoặc không rõ ràng từ bên ngoài, chủ sở hữu bị mất, tài khoản chủ sở hữu không khả dụng hoặc thay đổi thế hệ có lịch sử được ghi lại không đóng được bằng 4xx/503 — rõ ràng không bao giờ tắt chuyển đổi dự phòng trên nhiều tài khoản và không bao giờ bỏ lý do.
- Khóa cùng một tài khoản được nhắc lại chỉ được chấp nhận khi phiên ghi lại không có lịch sử có thể phát lại; các phiên được ghi lại tiếp tục bị đóng không thành công cho đến khi bắt đầu mới.
- Một phản hồi ngược dòng trống (`upstream_empty_response` / `empty_response`, không có gì phát ra cho người gọi) được thử lại tối đa hai lần trên cùng một chủ sở hữu, sau 0,5 giây rồi 1,5 giây (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`). Nếu tất cả các lần thử đều trống, 502 ban đầu sẽ được trả lại mà không có thời gian hồi chiêu hoặc dấu ngắt, do đó, một câu trả lời không chính xác sẽ không bao giờ khóa chủ sở hữu.
- Tất cả các yêu cầu `muse-code` đều bỏ qua việc đọc và ghi trong bộ đệm ngữ nghĩa, bao gồm cả ghi trực tuyến, do đó, đầu ra không rõ ràng được lưu trong bộ nhớ đệm không thể có được chủ sở hữu phiên khác.

Bộ bảo vệ hồi quy: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` và `tests/unit/chatcore-semantic-cache.test.ts`.

## Tiếp tục luồng cắt ở mục tiêu tiếp theo (chọn tham gia)

Một sự kết hợp cam kết một mục tiêu phát trực tuyến ngay sau khi nó tạo ra đầu ra, do đó, một lần cắt sau đó được sử dụng để tiếp cận khách hàng coi như không thành công. Đối với các combo được chọn tham gia, bản thân combo đó có thể tiếp tục câu trả lời ở mục tiêu tiếp theo. Điều này tách biệt với bộ đệm lý luận ở trên (nó không bao giờ ghi vào nó) và với quá trình khôi phục cùng mục tiêu trong `open-sse/services/streamRecovery.ts`.

- **Cho phép:** cờ tính năng `COMBO_STREAM_CHECKPOINT_ENABLED` (mặc định** tắt** ) và, trong tổ hợp** sở hữu** config, `resumeStreamFromCheckpoint: true` cộng với một `reasoningCheckpointProviders` không trống. Cài đặt → Combo mặc định không bao giờ cấp một trong hai.
- **phạm vi:** yêu cầu Phát trực tiếp, một lựa chọn Hoàn thành trò chuyện với lịch sử văn bản thuần túy (không có công cụ, kết quả công cụ hoặc phương tiện), không có phiên bị ràng buộc hoặc mô hình được ghim, gửi tuần tự (không phòng ngừa rủi ro, không có mục tiêu ưu tiên được bảo vệ) và mục tiêu sau này có nhà cung cấp được liệt kê. Bất cứ điều gì khác giữ nguyên hành vi của ngày hôm nay. Phản hồi, Tin nhắn và luồng gốc Gemini không được tiếp tục.
- **Điểm kiểm tra:** trong khi luồng chảy, mọi sự kiện hoàn chỉnh đều được chuyển tiếp không thay đổi và văn bản cũng như lý do đơn giản của nó được lưu trong bộ nhớ (nhiều nhất là** 64 KiB** , không bao giờ đăng nhập). Lý do đã ký, mã hóa hoặc ẩn đánh dấu điểm kiểm tra chưa hoàn chỉnh và điểm kiểm tra chưa hoàn chỉnh sẽ không bao giờ được chuyển tiếp.
- **Việc cắt:** khung `stream_error` của cổng, lỗi truyền tải hoặc phần thân kết thúc mà không có thiết bị đầu cuối. Thất bại đó được giữ lại cho đến khi combo biết liệu việc nối lại có hiệu quả hay không. Một cuộc gọi công cụ, một lời từ chối, một số lựa chọn, một thiết bị đầu cuối hợp pháp, một ngắt kết nối máy khách hoặc bất kỳ khung nào mà tổ hợp không nhận ra sẽ kết thúc yêu cầu: luồng tiếp tục không bị ảnh hưởng.
- **Sự thay thế:** một lần gửi đi, tới mục tiêu được liệt kê tiếp theo mà các cổng thông thường của tổ hợp thừa nhận, sử dụng một vị trí trong ngân sách nỗ lực chung và không thử lại tổ hợp, nhóm hoặc vận chuyển. Nó nhận được văn bản được gửi và lý do là dữ liệu không đáng tin cậy được trích dẫn trong thông báo hệ thống hàng đầu (các chuỗi hình thông tin xác thực được sắp xếp lại) và một thông tin chính xác** neo** : 64 điểm mã cuối cùng của văn bản được gửi. Nếu không có văn bản nào được gửi đi, người thay thế chỉ đơn giản trả lời theo lý do.
- **Đường may:** toàn bộ sự thay thế được đọc trước (nhiều nhất là** 64 KiB** Và** 30 giây** từ phần cắt) và phải có một thiết bị đầu cuối đã biết (`stop` hoặc `length`), không có lệnh gọi công cụ và một lựa chọn duy nhất. Khi văn bản đã được gửi đi, các ký tự đầu tiên của nó phải bằng chính xác neo (không chuẩn hóa Unicode hoặc khoảng trắng); tiếng vang được loại bỏ một lần. Sau đó, máy khách chỉ nhận được các từ sau neo, trong danh tính (`id`, `model`, `created`) của luồng mà nó đã đọc, một đoạn cuối, đoạn giới thiệu sử dụng của phần thay thế nếu nó đã gửi một đoạn và một `[DONE]` duy nhất. Lý do riêng của người thay thế không được chuyển tiếp.
- **Khi nó không hoạt động:** không có mục tiêu nào được liệt kê, mỏ neo bị thiếu, thiết bị thay thế không thành công hoặc quá khổ hoặc điểm kiểm tra không đầy đủ. Máy khách giữ lại tiền tố đã có và nhận được lỗi ban đầu đã được xử lý.
- **Ưu tiên:** nếu việc phục hồi cùng một mục tiêu đã giải quyết được vết cắt, thì combo sẽ không thấy vết cắt và không làm gì cả. Để cắt, kết hợp có thể tiếp tục, việc nối lại kết hợp được ưu tiên hơn so với việc tiếp tục giữa luồng cùng mục tiêu (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): kết hợp đánh dấu công văn bằng trường nội dung bên trong bị loại bỏ trước yêu cầu ngược dòng và trình xử lý ngược dòng bỏ qua phần tiếp tục đó (thử lại trước khi bất kỳ đầu ra nào không bị ảnh hưởng).
- **Kế toán:** mỗi lần thử thực sự, bao gồm cả một lần thay thế không mang lại kết quả gì cho khách hàng, được gửi đi thông qua đường dẫn một mô hình thông thường và được ghi lại dưới dạng yêu cầu kết hợp.

Bảo vệ hồi quy: `tests/unit/combo-stream-checkpoint.test.ts`.

## Xem thêm

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ngắt mạch, thời gian hồi chiêu, khóa mô hình
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — chẩn đoán ngược dòng 400s
- Nguồn: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Di chuyển: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- tuyến đường API : `src/app/api/cache/reasoning/route.ts`
- Vấn đề ban đầu: #1628
