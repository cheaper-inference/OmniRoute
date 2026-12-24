# Skills Framework (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Nguồn của sự thật:** `src/lib/skills/` và `src/app/api/skills/`

OmniRoute đưa ra một khung Kỹ năng có thể mở rộng cho phép các mô hình ngôn ngữ (và toán tử) tổng hợp các khả năng có thể sử dụng lại — từ các lần đọc hệ thống tệp và các yêu cầu HTTP đến thực thi mã hộp cát và các kỹ năng thị trường được quản lý.

Kỹ năng là một đơn vị công việc được xác định bằng lược đồ, được phiên bản hóa. OmniRoute có thể đưa các kỹ năng dưới dạng định nghĩa công cụ vào các yêu cầu gửi đi, chặn các cuộc gọi công cụ quay trở lại từ mô hình, chạy trình xử lý phù hợp và đối với các yêu cầu không phát trực tuyến khi bật vòng lặp công cụ do máy chủ sở hữu, hãy đưa kết quả trở lại mô hình để cuộc trò chuyện có thể tiếp tục (xem [Truyền phát và Vòng lặp công cụ do máy chủ sở hữu](#streaming-and-the-server-owned-tool-loop) ). Mô hình không bao giờ chỉ nhìn thấy phần triển khai — trên giao diện công cụ.

---

## Kỹ năng đặc vụ và kỹ năng Omni

OmniRoute có hai hệ thống kỹ năng riêng biệt nhưng bổ sung cho nhau:

| Kích thước            | **Kỹ năng đa năng** (tài liệu này)                                           | **Kỹ năng đại lý**                                                                       |
| :-------------------- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| Mục đích              | chèn công cụ LLM Thực thi hộp cát +                                          | danh mục SKILL.md để các đại lý bên ngoài khám phá và tiêu thụ                           |
| Nguồn sự thật         | thị trường `src/lib/skills/` +                                               | thư mục `src/lib/agentSkills/` + `skills/`                                               |
| Chế độ thời gian chạy | Được đưa vào các yêu cầu gửi đi, được thực thi trong các sự kiện gọi công cụ | Điểm cuối khám phá danh mục đánh dấu tĩnh + REST/MCP/A2A                                 |
| Ai sử dụng nó         | chính OmniRoute (định tuyến kết hợp, cuộc gọi LLM trong nước)                | Đại lý bên ngoài, khách hàng MCP, người điều phối A2A                                    |
| Đếm                   | Biến đổi (theo định hướng thị trường)                                        | 45 mục danh mục (23 API + 21 CLI + 1 cấu hình)                                           |
| Định dạng             | `SkillDefinition` với trình xử lý + lược đồ công cụ                          | `SKILL.md` frontmatter + markdown body                                                   |
| Khám phá              | công `/api/skills/*` REST + `omniroute_skills_*` MCP                         | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP cụ + A2A `list-capabilities` |

**Kỹ năng đa năng** là công cụ thực thi — chúng xác định OmniRoute _có thể làm gì khi LLM gọi một công cụ.

**Kỹ năng đại lý** là danh mục tài liệu — mà họ giải thích cho các tác nhân bên ngoài _cách sử dụng_ REST API và CLI của OmniRoute, với các tệp SKILL.md có cấu trúc có thể được đưa trực tiếp vào lời nhắc của tác nhân.

Để biết danh mục Kỹ năng đặc vụ, trình tạo, công cụ MCP và kỹ năng A2A, hãy xem [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Khái niệm

### Nguồn kỹ năng

Ba nguồn kỹ năng cùng tồn tại trong cùng một sổ đăng ký:

1. **Kỹ năng tích hợp** (`src/lib/skills/builtins.ts`) — được vận chuyển cùng với OmniRoute. Bao gồm các trường hợp phổ biến:
   - `file_read`, `file_write` — không gian làm việc hộp cát trên mỗi khóa API trong `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — gửi HTTP qua `safeOutboundFetch` với `guard: "public-only"`
   - `web_search` — nhà cung cấp dịch vụ tìm kiếm có thể cắm được với bộ nhớ đệm (`executeWebSearch`)
   - `eval_code` — Thực thi `node` hoặc `python` trong hộp cát Docker
   - `execute_command` — Lệnh shell-sandboxed của Docker
2. **SkillsMP** (Thị trường OmniRoute ) — được lấy từ `https://skillsmp.com/api/v1/skills/search`. Yêu cầu `skillsmpApiKey` trong Cài đặt.
3. **SkillsSH** (danh mục cộng đồng `skills.sh` ) — được lấy từ `https://skills.sh/api/search`. Không cần xác thực; nội dung SKILL.md được lấy từ GitHub raw.

Một "nhà cung cấp hoạt động" duy nhất kiểm soát danh mục cài đặt trang tổng quan từ (`src/lib/skills/providerSettings.ts`). Chuyển nó dưới** Cài đặt → Bộ nhớ & Kỹ năng** . Mặc định: `skillsmp`.

### Nhận dạng kỹ năng

Các kỹ năng được khóa bởi `name@version` trong sổ đăng ký trong bộ nhớ (`src/lib/skills/registry.ts`). Phiên bản phải là semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` hiểu các ràng buộc `^`, `~`, `>`, `>=`, `<`, `<=`, `==` và đối sánh chính xác.

### Chế độ kỹ năng

Mỗi kỹ năng có một chế độ thời gian chạy để kiểm soát thời điểm nó được đưa vào:

| Cách thức | Hành vi                                                                            |
| --------- | ---------------------------------------------------------------------------------- |
| `on`      | Luôn được chèn dưới dạng định nghĩa công cụ                                        |
| `off`     | Không bao giờ được tiêm, không bao giờ thực thi được                               |
| `auto`    | Tính điểm theo yêu cầu đến; chỉ được tiêm nếu điểm ≥ `AUTO_MIN_SCORE` (mặc định 3) |

`auto` là mặc định cho các kỹ năng được cài đặt trên thị trường. `enabled=true` và `mode="off"` cùng nhau có nghĩa là `enabled` — qua cột kế thừa cũng va chạm với `mode` để các đường dẫn mã cũ hơn luôn nhất quán (`src/app/api/skills/[id]/route.ts`).

Các kỹ năng chỉ được đưa vào các yêu cầu mà OmniRoute chạy không phát trực tuyến, do đó, yêu cầu với `"stream": true` thường không nhận được yêu cầu nào, bất kể chế độ nào. Xem [Truyền phát và Vòng lặp công cụ do máy chủ sở hữu](#streaming-and-the-server-owned-tool-loop).

### Trạng thái (thực thi)

Việc thực hiện kỹ năng được theo dõi trong bảng `skill_executions` với các trạng thái sau (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Bộ đệm đăng ký

`SkillRegistry` là một singleton có bộ đệm TTL 60 giây (`registry.ts:14`). `loadFromDatabase()` là bình thường và loại bỏ các cuộc gọi đồng thời thông qua `pendingLoad`. Bất kỳ thao tác ghi nào (`register`/`unregister`/`unregisterById`) đều làm mất hiệu lực bộ đệm. Tra cứu phiên bản qua `getSkillVersions(name)` và `resolveVersion(name, constraint)`.

### Tính năng tiêm nhận biết của nhà cung cấp

`injectSkills()` trong `src/lib/skills/injection.ts` là điểm đầu vào để biến các kỹ năng đã đăng ký thành định nghĩa công cụ dành riêng cho nhà cung cấp:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Tên công cụ được mã hóa thành `name@version` để người xử lý có thể chọn đúng phiên bản khi mô hình gọi lại.

### tính điểm AUTO

Khi `mode="auto"`, mỗi kỹ năng của ứng viên sẽ được tính điểm theo ngữ cảnh yêu cầu (`scoreAutoSkill()` trong `injection.ts`):

| Tín hiệu                                                   | Điểm                 |
| ---------------------------------------------------------- | -------------------- |
| Tên kỹ năng xuất hiện nguyên văn trong ngữ cảnh            | +6                   |
| Mỗi mã thông báo tên khớp với mã thông báo ngữ cảnh        | +2                   |
| Mỗi chuỗi con thẻ khớp với ngữ cảnh                        | +3                   |
| Mỗi mã thông báo mô tả phù hợp với ngữ cảnh                | +1                   |
| Lý do nền khớp với mã thông báo tên                        | + 2 mỗi mã thông báo |
| Lý do nền khớp với thẻ                                     | + 2 mỗi mã thông báo |
| Gợi ý nhà cung cấp trong thẻ khớp với nhà cung cấp yêu cầu | +2 / −2              |

Kỹ năng `AUTO_MAX_SKILLS = 5` hàng đầu với `score >= AUTO_MIN_SCORE = 3` được tiêm. Các mối quan hệ bị phá vỡ bởi `installCount` (desc), sau đó là tên theo bảng chữ cái (`injection.ts:225-235`).

### Công cụ chặn cuộc gọi

`handleToolCallExecution()` trong `src/lib/skills/interception.ts` được trình xử lý trò chuyện gọi ra sau khi luồng ngược dòng trả về phản hồi gọi công cụ:

1. `extractToolCalls()` đọc các hình dạng dành riêng cho nhà cung cấp (OpenAI `tool_calls` / Phản hồi `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Các bí danh công cụ tích hợp (ví dụ `omniroute_web_search` → `web_search`) được giải quyết trước tiên. Trình xử lý tích hợp chạy nội tuyến.
3. Mọi thứ khác đều đi qua `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Kết quả được ghép lại vào phản hồi: một mảng `tool_results` trên phần Hoàn thành trò chuyện, các mục `function_call_output` trên Phản hồi API và các khối văn bản trợ lý đơn giản trên Tin nhắn Anthropic, vì Anthropic chỉ chấp nhận các khối `tool_result` trong tin nhắn của người dùng. Ngoại lệ là `omniroute_web_search`, trở thành cặp `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` trong ngữ cảnh thực thi có thể được đặt thành `false` để chỉ cho phép chặn tích hợp (được sử dụng bởi các đường dẫn yêu cầu vô hiệu hóa rõ ràng các trình xử lý do người dùng xác định).

### Truyền trực tuyến và Vòng lặp công cụ do máy chủ sở hữu

Các kỹ năng và công cụ bộ nhớ tích hợp chỉ được đưa vào các yêu cầu OmniRoute chạy không phát trực tuyến (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute chỉ chặn các cuộc gọi công cụ trên đường dẫn không phát trực tuyến và ứng dụng khách phát trực tuyến tự chạy các công cụ của nó, do đó, yêu cầu với `"stream": true` sẽ không nhận được các công cụ được chèn và không bao giờ được trao một công cụ mà nó không khai báo. Ngoại lệ là ứng dụng khách API Phản hồi trực tuyến hoặc ứng dụng khách Claude được định tuyến đến Cursor, khai báo công cụ `web_search` OmniRoute thay thế bằng dự phòng của chính nó: OmniRoute chạy yêu cầu đó không phát trực tuyến và phát lại câu trả lời cuối cùng dưới dạng SSE (`open-sse/handlers/chatCore.ts`), do đó, nó tuân theo các quy tắc không phát trực tuyến bên dưới. Thay vào đó, tác nhân phát trực tuyến cần kỹ năng hoặc bộ nhớ có thể gọi chúng qua MCP bằng các công cụ `omniroute_skills_*` (xem [Công cụ MCP](#mcp-tools) ) và công cụ `omniroute_memory_*`.

Đối với yêu cầu không phát trực tuyến, điều gì xảy ra sau khi mô hình gọi một kỹ năng được chèn tùy thuộc vào cờ tính năng `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), cờ này bị tắt theo mặc định:

- **Tắt cờ (mặc định).** OmniRoute chạy kỹ năng và thêm kết quả vào phản hồi, như được mô tả trong [Tool Call Interception](#tool-call-interception), nhưng nó không gọi lại mô hình nên mô hình không bao giờ nhìn thấy kết quả. Khi hoàn thành trò chuyện, phản hồi vẫn kết thúc bằng lệnh gọi công cụ của mô hình (`finish_reason: "tool_calls"`) và mang đầu ra ở `tool_results`. Để tiếp tục, khách hàng phải gửi lại kết quả.
- **Gắn cờ.** Đối với Tin nhắn hoàn thành trò chuyện (`/v1/chat/completions`) và Anthropic (`/v1/messages`), OmniRoute sẽ gửi kết quả kỹ năng trở lại mô hình và trả về câu trả lời tiếp theo của mô hình (`src/lib/skills/serverOwnedToolLoop.ts`). Nó thực hiện tối đa 3 cuộc gọi tiếp theo (`MAX_FOLLOW_UPS`) trong ngân sách 120 giây (`LOOP_BUDGET_MS`). Vòng lặp dừng sớm và phản hồi mang kết quả kỹ năng đã thu thập được cho đến nay, khi mô hình cũng gọi một công cụ mà khách hàng đã khai báo, khi đầu ra của công cụ đạt đến giới hạn kích thước của nó hoặc khi hết số lượng theo dõi hoặc hết ngân sách thời gian.

Vòng lặp chỉ chạy cho hai APIs đó. Nó không bao giờ chạy cho các yêu cầu phát trực tuyến hoặc cho Phản hồi API (`/v1/responses`), bất kể cờ nói gì (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Việc chạy nó theo yêu cầu phát trực tuyến được theo dõi trong [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Hộp cát Docker

Các đường dẫn mã không tích hợp sẵn (`eval_code`, `execute_command`) chạy bên trong Docker thông qua `SandboxRunner` (`src/lib/skills/sandbox.ts`). Mỗi container được khởi chạy với:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (khi readOnly=true)
```

Các giá trị mặc định (`SandboxRunner.DEFAULT_CONFIG`):

| Trường           | Mặc định        | Ghi chú                                          |
| ---------------- | --------------- | ------------------------------------------------ |
| `cpuLimit`       | 100 (= 0.1 CPU) | Được chia cho 1000 trước khi truyền vào `--cpus` |
| `memoryLimit`    | 256 MB          | Giới hạn cứng                                    |
| `timeout`        | 30000 ms        | Dừng mềm qua `SIGTERM` + `docker kill`           |
| `networkEnabled` | `false`         | Trở thành `--network none`                       |
| `readOnly`       | `true`          | FS gốc chỉ đọc; `/tmp` và `/workspace` là tmpfs  |

`SandboxRunner.kill(id)` và `killAll()` được cung cấp để tắt; các container đang chạy được theo dõi trong `runningContainers: Map<string, ChildProcess>`.

### Biến môi trường của hộp cát

Được cấu hình thông qua `process.env` trong `src/lib/skills/builtins.ts`:

| Biến môi trường                   | Mặc định         | Mục đích                                                                                                         |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Giới hạn cho `file_read` và `file_write`                                                                         |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Giới hạn phần thân phản hồi của `http_request`                                                                   |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Giới hạn stdout/stderr được trả về cho bên gọi                                                                   |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Thời gian chờ mặc định cho các lệnh trong hộp cát; tối đa 60 s                                                   |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Cổng kiểm soát chính cho lưu lượng đi ra. Đặt thành `1` hoặc `true` để cho phép chọn tham gia theo từng lệnh gọi |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (xem bên dưới)   | Danh sách cho phép các image Docker, phân tách bằng dấu phẩy                                                     |

Các image được phép theo mặc định: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Mọi mục bổ sung thông qua `SKILLS_ALLOWED_SANDBOX_IMAGES` được hợp nhất với các giá trị mặc định; các image không xác định bị `normalizeImage()` từ chối.

> Lưu ý: không có biến môi trường `SKILLS_EXECUTION_TIMEOUT_MS` riêng biệt. Thời gian chờ của trình xử lý ngoài hộp cát được mã hóa cứng thành 30 s trong `SkillExecutor` (`executor.ts:13`) nhưng có thể được ghi đè khi chạy thông qua `skillExecutor.setTimeout(ms)`.

### Cách ly không gian làm việc

`file_read` và `file_write` phân giải mọi đường dẫn tương đối với một không gian làm việc riêng cho từng khóa API tại `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Việc duyệt ngược đường dẫn (`..`) và các phân đoạn bị cấm (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) bị từ chối trước khi thực hiện bất kỳ thao tác I/O đĩa nào.

### Tăng cường bảo mật HTTP

`http_request` (`builtins.ts:257`):

- Danh sách phương thức được phép: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Các header gửi đi bị chặn: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Chuyển hướng bị vô hiệu hóa (`allowRedirect: false`)
- Được định tuyến thông qua `safeOutboundFetch` với `guard: "public-only"` (các dải địa chỉ riêng/loopback bị chặn)
- Phản hồi bị cắt bớt tại `SKILLS_MAX_HTTP_RESPONSE_BYTES`; phía máy khách nhận được `truncated: true`

---

## Lưu trữ

Lược đồ nằm trong hai migration:

- `src/lib/db/migrations/016_create_skills.sql` — các bảng `skills` và `skill_executions` cơ sở, với các chỉ mục trên `(api_key_id, name)` và `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — thêm `mode`, `source_provider`, `tags` (JSON), `install_count` vào `skills`.

`skill_executions.status` bị ràng buộc ở cấp cơ sở dữ liệu: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Tất cả các điểm cuối đều nằm dưới `src/app/api/skills/`. Điểm cuối quản lý (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) yêu cầu** xác thực quản lý** thông qua `requireManagementAuth()`. Các luồng marketplace/install sử dụng `isAuthenticated()` nhẹ hơn (khóa phiên hoặc API ).

| Điểm cuối | Phương pháp | Mục đích |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Liệt kê các kỹ năng đã đăng ký. Hỗ trợ `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, phân trang |
| `/api/skills/[id]` | PUT | Cập nhật `enabled` hoặc `mode` |
| `/api/skills/[id]` | DELETE | Hủy đăng ký theo id |
| `/api/skills/install` | POST | Cài đặt một kỹ năng tùy chỉnh (lược đồ + mã xử lý) |
| `/api/skills/marketplace` | GET | Tìm kiếm danh mục SkillsMP (trả về các giá trị mặc định phổ biến khi `q` trống) |
| `/api/skills/marketplace/install` | POST | Cài đặt kỹ năng SkillsMP (yêu cầu nhà cung cấp hoạt động = `skillsmp`) |
| `/api/skills/skillssh` | GET | Tìm kiếm danh mục skills.sh (`?q=&limit=`, giới hạn ở mức 100) |
| `/api/skills/skillssh/install` | POST | Cài đặt kỹ năng skills.sh (yêu cầu nhà cung cấp hoạt động = `skillssh`) |
| `/api/skills/executions` | GET | Lịch sử thực hiện được phân trang (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Thực hiện một kỹ năng đã đăng ký đặc biệt |

Điểm cuối `POST /api/skills/executions` trả về HTTP `503` với `{ error: "Skills execution is disabled..." }` khi `settings.skillsEnabled === false` (`executor.ts:42-45`). Người vận hành có thể lật công tắc chính từ** Cài đặt → AI** .

### Ví dụ: cài đặt một kỹ năng tùy chỉnh

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

Chuỗi `handlerCode` là một** tra cứu tên xử lý** — không phải là mã thực thi được. Người thi hành ánh xạ nó thông qua `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Thay vào đó, các bản cài đặt Marketplace lưu trữ văn bản `SKILL.md` trong trường này: khi mô hình gọi một công cụ như vậy, OmniRoute sẽ trả về văn bản đó dưới dạng kết quả của công cụ, tối đa 32.000 ký tự và kèm theo thông báo khi nó bị cắt bớt. Nguồn do người dùng cung cấp tùy ý không được đánh giá và không có mã nào từ thị trường được thực thi.

---

## Công cụ MCP

Bốn công cụ MCP bao bọc bề mặt skill (`open-sse/mcp-server/tools/skillTools.ts`). Chúng được tự động đăng ký khi máy chủ MCP khởi động.

| Công cụ                       | Mô tả                                                             |
| ----------------------------- | ----------------------------------------------------------------- |
| `omniroute_skills_list`       | Liệt kê các skill, bộ lọc tùy chọn: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Bật/tắt một skill theo `skillId`                                  |
| `omniroute_skills_execute`    | Thực thi một skill với payload đầu vào                            |
| `omniroute_skills_executions` | Lịch sử thực thi gần đây (mặc định 50, tối đa 100)                |

Xem [MCP-SERVER.md](./MCP-SERVER.md) để biết cách thiết lập phương thức truyền tải và gán phạm vi.

---

## Thêm một kỹ năng tích hợp mới

1. **Xác định trình xử lý** trong `src/lib/skills/builtins.ts`. Chữ ký: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Đường dẫn mã hộp cát?** Gọi `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Sử dụng `normalizeImage()` đối với danh sách cho phép.
3. **Đường dẫn hệ thống tập tin?** Luôn đi qua `resolveWorkspacePath(input, context)` trước khi chạm vào đĩa.
4. **Cuộc gọi mạng?** Sử dụng `safeOutboundFetch` với `guard: "public-only"`; vệ sinh các tiêu đề thông qua `sanitizeHeaders()`.
5. **Đăng ký** bằng cách thêm mục vào `builtinSkills`.
6. **Bí danh công cụ tích hợp dây** (tùy chọn) trong `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) nếu mô hình ngược dòng phát ra một tên khác.
7. **Kiểm tra** trong `src/lib/skills/__tests__/` (Vitest).

---

## Thêm một skill tùy chỉnh (không tích hợp sẵn)

1. Đăng ký trình xử lý khi tiến trình khởi động:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Chèn skill thông qua `POST /api/skills/install` (trường `handlerCode` phải khớp với tên trình xử lý đã đăng ký).
3. Chuyển `mode` thành `on` hoặc `auto` thông qua `PUT /api/skills/[id]`.

---

## Mẹo vận hành

- **Công tắc chính:** `settings.skillsEnabled = false` chặn mọi hoạt động thực thi và trả về HTTP `503` trên `/api/skills/executions`. Registry vẫn tiếp tục tải.
- **Hạn chế lưu lượng đi:** giữ `SKILLS_SANDBOX_NETWORK_ENABLED` ở trạng thái chưa thiết lập (mặc định) để sandbox hoàn toàn cách ly mạng. `networkEnabled: true` trên từng lệnh gọi vẫn yêu cầu cổng kiểm soát chính.
- **Cho phép các image cụ thể:** đặt `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` để mở rộng danh sách cho phép.
- **Kiểm tra hoạt động thực thi:** `/dashboard/skills/executions` và `omniroute_skills_executions` đều truy vấn `skill_executions`. Các lần chạy thành công bao gồm `durationMs`; các lần thất bại bao gồm `errorMessage`.
- **Vô hiệu hóa bộ nhớ đệm:** gọi `skillRegistry.invalidateCache()` sau khi chỉnh sửa DB theo cách thủ công; nếu không, hãy chờ 60 giây.
- **Workspace ẩn danh:** khi `apiKeyId` trống, tất cả lệnh gọi đều được băm vào cùng một workspace `"anonymous"` — mã có nhận thức về việc chia sẻ phải luôn truyền một khóa thực.

---

## Vòng đời thực thi (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) là một** người độc thân** quản lý mọi lời gọi kỹ năng. Hiểu được vòng đời của nó là rất quan trọng để gỡ lỗi hết thời gian chờ, thử lại và trạng thái thực thi.

### Vòng đời 5 giai đoạn

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Cấu hình mặc định

| Cài đặt   | Mặc định      | Có thể cấu hình thông qua      |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Quan trọng** : Người thực thi là một — đơn lẻ gọi `setTimeout()` sẽ ảnh hưởng đến tất cả các lệnh gọi tiếp theo trên toàn cầu. Thời gian chờ cho mỗi kỹ năng hiện không được hỗ trợ; nếu bạn cần thời gian chờ khác nhau cho mỗi kỹ năng, hãy gửi các quy trình riêng biệt hoặc phân nhánh người thực thi.

### Giá trị trạng thái

Từ `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Ghi chú** : Trạng thái `TIMEOUT` được xác định trong enum nhưng** không thực sự được ghi vào DB** bởi trình thực thi hiện tại — thời gian chờ hiển thị dưới dạng `ERROR` với thông báo `"Skill execution timed out"`. Trạng thái enum được dành riêng để sử dụng trong tương lai.

### Kiểm tra thực thi

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Thử lại hành vi

Người thi hành không thử lại. Phương pháp `execute()` của nó chỉ thực hiện một lần thử. `maxRetries` vẫn là một trường của cấu hình kỹ năng (`SkillConfigSchema` trong `src/lib/skills/schemas.ts`, `3` mặc định), nhưng người thực thi không đọc nó.

Hiện tại, việc thử lại phải được thực hiện bên trong trình xử lý kỹ năng. Các kỹ năng tích hợp được đăng ký đối với người thực thi (ví dụ `registerBuiltinSkills(executor)`); bất kỳ trình xử lý nào bạn đăng ký đều có thể thực hiện vòng lặp thử lại của chính nó:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## Chi tiết về SkillMode

Enum `SkillMode` (`src/lib/skills/types.ts`) kiểm soát **thời điểm và cách thức** các skill được gọi:

```ts
enum SkillMode {
  AUTO = "auto", // LLM quyết định khi nào gọi skill
  MANUAL = "manual", // Chỉ được gọi khi người dùng yêu cầu rõ ràng
  HYBRID = "hybrid", // Chấm điểm AUTO + ghi đè thủ công
}
```

> **Lưu ý**: Codebase định nghĩa `SkillMode` (AUTO/MANUAL/HYBRID), trong khi trường `Skill.mode` sử dụng một cấu trúc khác (`"on" | "off" | "auto"`). Chúng có liên quan nhưng không giống nhau — `SkillMode` dành cho chính sách thực thi, còn `Skill.mode` dùng để bật/tắt từng skill.

### Khi nào nên sử dụng từng chế độ

| Chế độ   | Hành vi của LLM                                                                   | Trường hợp sử dụng                                    |
| -------- | --------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `AUTO`   | LLM có thể gọi skill khi nhận thấy cần thiết                                      | Các skill đa dụng (đọc tệp, yêu cầu HTTP)             |
| `MANUAL` | LLM không thể gọi skill; chỉ lệnh gọi API `executeSkill` rõ ràng mới kích hoạt nó | Các thao tác nhạy cảm (ghi cơ sở dữ liệu, thanh toán) |
| `HYBRID` | LLM có thể đề xuất skill; người dùng phải xác nhận                                | Các skill có tác dụng phụ nhưng không nguy hiểm       |

### Chấm điểm AUTO

Khi chế độ `AUTO` được kích hoạt, mỗi skill ứng viên được chấm điểm dựa trên ngữ cảnh yêu cầu
bởi `scoreAutoSkill()` trong `src/lib/skills/injection.ts` — một hệ thống điểm
nguyên có tính cộng dồn (khớp tên skill, mức độ trùng khớp token trong tên/thẻ/mô tả,
gợi ý về lý do chạy nền, điểm thưởng/phạt từ gợi ý nhà cung cấp). Tối đa
`AUTO_MAX_SKILLS = 5` skill có `score >= AUTO_MIN_SCORE = 3` được chèn dưới dạng
các công cụ có thể gọi; trường hợp bằng điểm được phân định theo `installCount`, sau đó theo tên. Xem bảng điểm đầy đủ
trong [**Tạo lược đồ công cụ → Chấm điểm AUTO**](#auto-scoring) ở phần trước của
tài liệu này; không có ngưỡng số thực kiểu `0.6` và không có việc chấm điểm trong `registry.ts`.

---

## Danh mục kỹ năng tích hợp

OmniRoute cung cấp một bộ kỹ năng tích hợp được tuyển chọn (`src/lib/skills/builtins.ts`). Những cái phổ biến nhất:

### Các danh mục tích hợp khác

| Loại        | Kỹ năng                                            | Cách thức |
| ----------- | -------------------------------------------------- | --------- |
| tập I/O     | `file_read`, `file_write`                          | AUTO      |
| HTTP        | `http_request`                                     | AUTO      |
| Tìm kiếm    | `web_search`                                       | AUTO      |
| Mã thực thi | `eval_code` ( JavaScript/Python được đóng hộp cát) | HYBRID    |
| Hệ thống    | `execute_command` (thực thi CLI trong hộp cát)     | MANUAL    |

### Thêm một kỹ năng tùy chỉnh

Xem [Plugin SDK & Tích hợp kỹ năng](./PLUGIN_SDK.md) để biết cách thêm kỹ năng tùy chỉnh thông qua hệ thống plugin.

---

## Xem thêm

- [MCP-SERVER.md](./MCP-SERVER.md) — đăng ký công cụ MCP và các phương thức truyền tải
- [A2A-SERVER.md](./A2A-SERVER.md) — vòng đời tác vụ A2A và điều phối kỹ năng
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — phần giới thiệu dành cho người dùng
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — quy trình xử lý yêu cầu và sơ đồ thành phần
- Mã nguồn: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Kiểm thử: `src/lib/skills/__tests__/integration.test.ts`
