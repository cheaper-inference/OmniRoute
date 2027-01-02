# Quality Gates Reference (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Tài liệu này là tài liệu tham chiếu chính thức cho tất cả các cổng chất lượng CI trong OmniRoute.
Tài liệu mô tả từng cổng, nội dung được xác thực, công việc CI nơi cổng đó chạy, việc cổng có sử dụng
đường cơ sở ratchet hay chính sách đạt/không đạt, cũng như việc cổng chặn bản dựng hay chỉ mang tính tư vấn.

Để xem bản tóm tắt ngắn và chính sách danh sách cho phép, hãy xem phần "Quality Gates & Ratchets"
trong `AGENTS.md`. Để xem đánh giá chuyên sâu, phân loại mức độ trưởng thành và kế hoạch
tái triển khai không phụ thuộc công cụ của cùng hệ thống này, hãy xem
[Hướng dẫn về Cổng Chất lượng](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Hồ sơ thực hiện và kiểm kê cổng

### Tuyển sinh ứng viên

Mỗi quy trình công việc CI và Cổng chất lượng đều đưa ra phán quyết ổn định: `Gate / CI` và `Gate / Quality`. Chính sách tuyển sinh theo phiên bản của họ liệt kê mọi công việc ngược dòng theo yêu cầu hoặc tư vấn. Một công việc bắt buộc phải thành công: các kết quả bị thiếu, bị hủy, bị bỏ qua, đang chờ xử lý và không xác định thì không thể thiết lập PASS. Phân loại chỉ tài liệu hoặc danh mục hợp lệ có thể khiến làn mã không thể áp dụng được; thay vào đó, một PR không có mã sẽ nợ công việc `test-doc-pinned` (điều kiện `pr-without-code`); bản nháp PR không phải là ứng cử viên được chấp nhận. Nhãn `hotfix` không từ bỏ bằng chứng.

Cả hai quy trình công việc đều bao gồm PRs vào các nhánh main/release, đẩy tới `main`, gửi thủ công và các sự kiện nhóm hợp nhất. Đẩy, gửi và nhóm hợp nhất chạy toàn bộ lựa chọn. Các lần đẩy tới `release/**` không khởi động chúng (2026-10-18): mỗi thay đổi đã chạy ma trận trên PR của nó và sự kết hợp được hợp nhất là công việc của Release-Green ( làn đường được lưu trữ `docs/ops/RUNNER_BOX.md` → ). Nhóm phân nhánh và hợp nhất sử dụng các trình chạy được lưu trữ cho các công việc mà chọn các trình chạy tự lưu trữ; đủ dung lượng lưu trữ phải được xác minh trước khi triển khai.

Một PR bình thường chạy lựa chọn nhanh. Các làn `full-code` của chính sách tiếp nhận (tạo phẩm gói, Electron smoke, Bun SQLite, hệ sinh thái và ứng dụng khách giao thức) chỉ chạy trên bản nháp hàng đợi Hợp nhất hoặc chạy đầy đủ: `gh workflow run ci.yml --ref <branch>`. Bộ tích hợp (`test-integration`, hai phân đoạn) đã rời khỏi các làn đó vào ngày 28 tháng 11 năm 2026 và chạy trên mọi mã sẵn sàng PR: trong khi nó chỉ chạy trong lô hàng đợi đa năng, một PR đã phá vỡ bài kiểm tra tích hợp sẽ có màu xanh lá cây và màu đỏ trong lô.

Trình duyệt E2E (`test-e2e`, chín phân đoạn, điều kiện `e2e-surface`) đã rời bỏ chúng vào ngày 29-11-2026 vì lý do tương tự: #21442 đã thay đổi phương thức trang tổng quan, bỏ qua E2E trên CI của chính nó và không thực hiện được thông số kỹ thuật trong lô hàng đợi đa năng. Một lần chạy đầy đủ vẫn chạy nó cho mọi khác biệt với mã không chỉ dành cho thử nghiệm. Một PR sẵn sàng chạy nó và `Gate / CI` yêu cầu nó khi vi sai chạm vào bề mặt E2E ; PRs khác bỏ qua nó. Bề mặt là một đầu ra của bộ phân loại, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), được đọc bởi cả `if` của công việc và điều kiện đầu vào. Nó đọc những gì PR thay đổi ở đầu mẹo cơ sở: các tệp hợp nhất cam kết quá trình chạy sẽ kiểm tra, dựa trên tệp gốc đầu tiên của nó (`scripts/quality/pr-merge-files.mjs`, được truyền bằng `--e2e-surface-from`). Các cờ khác đọc `base.sha..head.sha` và trên một PR phía sau cơ sở của nó mà diff cũng liệt kê, đảo ngược, những gì cơ sở đã thay đổi kể từ điểm nhánh (#21344, 103 cam kết đằng sau: 333 tệp so với 8). Khi không thể đọc được danh sách cam kết hợp nhất, `e2eSurface` là `true`. Bề mặt:

- giao diện: miền thay đổi `ui` (`src/app/(dashboard)/**` và `src/shared/components/**`), phần còn lại của `src/app/**` không có `src/app/api/**` và không có trình xử lý tuyến đường (các trang bên ngoài bảng điều khiển, bố cục, `globals.css`, các trang lỗi) và bộ công cụ được cung cấp `packages/ui-kit/**`, trong mỗi trường hợp không có kiểm tra và tài liệu của chúng;
- các mục mà mỗi trang đi qua: `src/proxy.ts` và `src/server/authz/**` (đường dẫn authz quyết định quyền truy cập vào mọi trang, bao gồm cả đường dẫn đến `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (một phần của `next`, `react` hoặc `@playwright/test` thay đổi ứng dụng hoặc trình chạy riêng của bộ phần mềm), `src/i18n/request.ts` và `src/i18n/routeNamespaces.generated.json`, không có kiểm tra và tài liệu của chúng;
- các tệp riêng của bộ phần mềm: `tests/e2e/**` không có tệp `*.test.*` ở đó (`ecosystem`, `protocol-clients` và `system-failover` thuộc về các công việc khác; `testMatch` của Playwright là `**/*.spec.ts`, vì vậy điều quan trọng là thông số kỹ thuật và các mô-đun bên cạnh chúng mà chúng nhập), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` và `scripts/dev/run-next-playwright.mjs` (máy chủ Playwright khởi động).

Bị cố ý bỏ đi, vì vậy một PR như vậy vẫn đáp ứng các thông số kỹ thuật E2E đầu tiên trong lô hàng đợi đa dạng:

- riêng `package.json` : các tập lệnh của nó thay đổi thường xuyên và không thay đổi ứng dụng (một phần phụ thuộc cũng thay đổi `package-lock.json`, điều này được tính);
- `public/**`: các tệp tĩnh mà máy chủ phục vụ như hiện tại;
- `src/i18n/messages/**`: một khác biệt chỉ dành cho danh mục không phải là mã, do đó, nhu cầu xây dựng công việc E2E không chạy cho nó và làn sóng dịch thuộc về bản phát hành;
- các móc được chia sẻ và lưu trữ bên ngoài các đường dẫn đó: không có tiền tố đường dẫn nào phân định chúng mà không có biểu đồ nhập;
- mã phụ trợ: `src/app/api/**` và mọi trình xử lý tuyến tiếp theo (`route.ts`, `.tsx`, `.js`, `.mjs`) ở những nơi khác dưới `src/app/**`, chẳng hạn như `src/app/a2a/route.ts` và `src/app/healthz/route.ts`. Trình xử lý dưới `src/app/(dashboard)/**` vẫn ở trong miền `ui`.

PRs nợ chín mảnh trước `Gate / CI` vì điều kiện này, bên cạnh tính năng PRs trên bề mặt:

- bản phát hành PR thành `main`, sau khi nó rời khỏi bản nháp: cam kết hợp nhất của nó mang toàn bộ chu trình;
- PRs đồng bộ hóa lại (`main` vào `release/vX.Y.Z` tiếp theo ) có sự hợp nhất mang lại một tệp giao diện hoặc một trong các mục ở trên;
- robot PR từ `chore/derived-refresh` khi nó thay đổi `config/quality/e2e-timings.json`.

Mỗi biên nhận JSON xác định SHA đã kiểm xuất, lần chạy và lần thử quy trình công việc. CLI từ chối checkout/event SHA không khớp. Kiểm tra quy trình làm việc liên kết tư cách thành viên chính sách với danh sách `needs` của công việc phán quyết để làn đường mới hoặc làn đường bị xóa không thể biến mất một cách âm thầm. Biên nhận bao gồm quy trình làm việc của riêng họ, không phải xuất bản, triển khai hoặc nội bộ của máy quét tư vấn hiện có. Kích hoạt cả hai tên kiểm tra trong quy tắc chi nhánh là một thay đổi quản trị riêng biệt; việc thêm những công việc này bản thân nó không bảo vệ một chi nhánh.

### Hợp nhất hàng đợi

> **19-11-2026: hàng đợi hợp nhất Hợp nhất đã ngừng hoạt động** (quyết định của chủ sở hữu). `.mergify.yml` không còn xác định hàng đợi và từ chối các lệnh Hợp nhất hợp nhất hoặc viết lại yêu cầu kéo. Bản phát hành PRs được hợp nhất bằng tay theo bộ quy tắc kho lưu trữ "Yêu cầu cổng xanh trên bản phát hành đang hoạt động" (`Gate / CI` + `Gate / Quality`) cho đến khi hàng đợi omni chạy ở chế độ trực tiếp và sau đó thông qua hàng đợi omni ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Quy trình xử lý quy trình làm việc của các bản nháp Hợp nhất được mô tả bên dưới vẫn ở dạng `ci.yml` và `quality.yml`, nhưng không có bản nháp Hợp nhất nào được mở nữa.

Nhãn `queue` gửi PR đến hàng đợi Hợp nhất (`.mergify.yml`). Hợp nhất mở một bản nháp PR trên một nhánh `mergify/merge-queue/`, CI chạy toàn bộ lựa chọn ở đó và PR ban đầu hợp nhất khi `Gate / CI`, `Gate / Quality` và `Merge integrity (changelog + generated skills)` vượt qua.

Sau một lần dequeue, một lần đẩy không phải lúc nào cũng yêu cầu PR. Bình luận `@mergifyio queue` về nó.

### PR title/body chỉnh sửa và nhắm mục tiêu lại

`ci.yml`, `quality.yml` và `api-route-typecheck.yml` lắng nghe sự kiện `pull_request` `edited` mà GitHub gửi cho hai việc khác nhau:

- **Một sự thay đổi cơ sở** (nhắm mục tiêu lại, như ở mỗi lần đóng băng phát hành). Sự kiện này mang theo `changes.base`. Quá trình chạy sử dụng nhóm đồng thời được chia sẻ nên nó sẽ hủy hoạt động chạy cũ trên cơ sở cũ. Giống như `synchronize`, nó kiểm tra sự hợp nhất thử nghiệm của GitHub với PR, nhưng việc nhắm mục tiêu lại không phải lúc nào cũng xây dựng lại sự hợp nhất đó: ở trạng thái đóng băng phát hành, GitHub giữ một thời gian trẻ hơn 12 giờ và quá trình chạy sẽ kiểm tra lại cơ sở cũ. `scripts/release/rehome-open-prs.mjs` đợi 12 giờ đó và `--recheck` của nó liệt kê PRs có CI chạy lần cuối trên cơ sở cũ. Quy tắc nằm trong `scripts/release/lib/test-merge.mjs`.
- **Chỉnh sửa tiêu đề hoặc nội dung** (`changes.title` hoặc `changes.body`, không có `changes.base`). Các bot thực hiện một số lần cho mỗi yêu cầu kéo: Mergify ghi tóm tắt hàng đợi của nó vào bản nháp, CodeRabbit bản tóm tắt của nó, ứng dụng Blacksmith ghi vào phần chân trang của nó. Quá trình chạy như vậy có nhóm tương tranh của riêng nó (`-metadata-edit-<run_id>`), vì vậy nó không thể hủy hoạt động thực sự trên cùng một đầu và mọi công việc đều bị bỏ qua, bao gồm cả `Merge integrity`. Cuộc chạy kết thúc `skipped`.

Một sự kiện `edited` không thay đổi tên sẽ chạy mọi thứ.

Hai bước kiểm tra đọc văn bản sẽ chạy lại khi chỉnh sửa tiêu đề hoặc nội dung, trong một quy trình công việc nhỏ của riêng chúng, `pr-metadata-checks.yml` (kiểm tra `PR metadata checks`): `check-ai-attribution.mjs` trên tiêu đề và nội dung, và `check-pr-evidence.mjs` trên nội dung. Nó bỏ qua các bản nháp và đóng các yêu cầu kéo. Không có quy tắc nhánh hoặc hàng đợi nào yêu cầu điều đó và nó không thay đổi phán quyết của `Gate / CI`: một yêu cầu kéo có màu đỏ ở đó vì phần thân của nó vẫn cần một cú đẩy sau khi chỉnh sửa.

Một công việc bị bỏ qua được đặt tên theo biểu thức `name:` chưa được đánh giá của nó, vì vậy mỗi công việc mà người tiêu dùng đọc séc theo tên (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) đều có một tên biểu thức. Công việc bị bỏ qua của một lần chạy chỉnh sửa sau đó sẽ không bao giờ lấy tên được yêu cầu và kiểm tra của lần chạy thực vẫn là tên mới nhất của tên đó cho các quy tắc nhánh, Hợp nhất và hàng đợi đa dạng. Kiểm tra bị bỏ qua với tên được yêu cầu sẽ được đọc là được chuyển đến quy tắc nhánh và không thể Hợp nhất, điều này đã loại bỏ #18961 trên một (2026-11-04). omni-queue không cho phép lượt chạy kết thúc `skipped` thay thế lượt chạy thực trên đầu đó ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Hợp đồng được ghim bởi `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` và `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Bằng chứng được giữ lại trong bộ giảm chấp nhận

`scripts/quality/validate-release-acceptance.mjs` giảm kế hoạch được cung cấp và các bảng kê khai của nó; nó không chứng minh rằng kế hoạch bao gồm toàn bộ quy trình phát hành. Báo cáo của nó đặt rõ ràng `releaseAcceptance: false`, ngay cả khi kế hoạch đó là `VERIFIED`. Quy trình làm việc `release-acceptance.yml` vẫn sử dụng các thiết bị cố định bóng, không phải biên lai xây dựng, gói, khởi động hoặc khuyến mãi thực.

CLI yêu cầu `--evidence-root` xác minh bằng chứng được lưu giữ. Các tệp được phân giải dưới dạng `<evidence-root>/<artifact_id>/<member>` và được băm dưới dạng SHA-256. Bản ghi PASS không có bằng chứng, tệp bị thiếu hoặc bị thay đổi, đường dẫn không an toàn hoặc liên kết tượng trưng sẽ ngăn cản việc xác minh. Tệp bị thiếu không tương đương với nhật ký thành công trống. Kiểm tra SHA/run/attempt hiện tại vẫn độc lập: các byte phù hợp không thể giải cứu biên nhận cũ. Tính toàn vẹn của tệp không phải là bằng chứng về tính xác thực thực thi hoặc quảng cáo tạo phẩm.

### Kiểm kê quét tĩnh

Khoảng không quảng cáo bí danh npm được phiên bản và tư cách thành viên quét tĩnh có trong `config/quality/gate-manifest.json`. Chạy `npm run check:gate-manifest` để xác thực tên tập lệnh và các lệnh chính xác đối với `package.json`; việc bổ sung, xóa và trôi lệnh đều thất bại cả công việc hook cục bộ và công việc phân loại thay đổi trong CI. Bí danh không phải là công việc trong quy trình làm việc, phiên bản ma trận hoặc trường hợp kiểm thử: các số đếm này không được trình bày dưới dạng có thể hoán đổi cho nhau.

Sử dụng `npm run quality:scan -- --list` hoặc `npm run quality:scan:fast -- --list` để kiểm tra các bí danh đã chọn mà không thực thi chúng. Trình chạy gọi điểm vào npm, do đó thời gian chạy của nó (bao gồm cả Bun được định cấu hình) được giữ nguyên. Tệp kê khai ghi lại các bí danh bên ngoài các cấu hình đó dưới dạng được gọi riêng và các lệnh bảo trì bị cấm trong cấu hình quét chỉ đọc.

Những cấu hình này chỉ bao gồm quét tĩnh. Họ không chứng nhận các thử nghiệm sản phẩm, phạm vi bảo hiểm, bao bì, kiểm tra bên ngoài hoặc sự chấp nhận phát hành hoàn toàn của ứng viên. Việc tiếp nhận quy trình làm việc sử dụng `config/quality/admission-policy.json` và `scripts/quality/admission-verdict.mjs` được liên kết. Hồ sơ người quan sát phát hành vẫn riêng biệt; kiểm tra các séc và biên lai hiện hành của họ một cách độc lập. Các lệnh tĩnh đầy đủ của người quan sát được khai báo trong `config/quality/release-green-static-profile.json`, bao gồm `audit:deps`, lựa chọn kiểm tra đột biến và kiểm tra dịch thuật. Trình tải xác thực các lệnh npm dựa trên các khai báo package.json và CI/Quality được mô hình hóa; nó từ chối sự trôi dạt thay vì thực thi mã thông báo shell làm đối số. Đầu ra SKIP/INCOMPLETE của máy quét được yêu cầu không thể thiết lập PASS. Hồ sơ ghi lại các loại trừ bên ngoài của nó và không thay thế phạm vi bảo hiểm được lưu trữ trên máy chủ, ma trận kiểm tra, gói hoặc bằng chứng triển khai. Kho văn xuôi dưới đây là tài liệu tham khảo, không phải bằng chứng cho thấy một cánh cổng đã thực sự chạy.

Các tập lệnh tồn tại dưới `scripts/check/` (cổng chính sách) và `scripts/quality/` (công cụ bánh cóc). Nguồn sự thật của CI là `.github/workflows/ci.yml`.

### Phát hành đường dẫn nhanh PR (`quality.yml`)

`.github/workflows/quality.yml` bổ sung CI trên main/release PRs, đẩy tới `main`, gửi và hợp nhất các nhóm. PRs sử dụng kiểm tra nhanh được lọc theo đường dẫn. Bản dựng trùng lặp bị vô hiệu hóa vĩnh viễn đã bị xóa; séc build/package/boot thực vẫn ở CI. Bộ đơn vị và vitest chỉ chạy bằng CI (`Unit Tests (N/16)` và `Vitest`).

| Công việc                                        | Phạm vi                                                                                                                            | Chặn               |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRs; tài liệu API ref và docs-all                                                                                        | Đúng               |
| `Fast Quality Gates`                             | Mã PRs; kiểm tra tĩnh không có công việc ci.yml nào chạy, bánh cóc mã mới, bánh cóc TS7, kiểm tra anh chị em bị lãng quên (tư vấn) | Đúng               |
| `Impacted unit tests (TIA shadow)`               | Mã PRs; đơn vị kiểm tra tác động của sự thay đổi, làm bằng chứng cho #8084 (bên ngoài `Gate / Quality`)                            | KHÔNG              |
| `Merge integrity (changelog + generated skills)` | PRs không dự thảo ; đồng bộ hóa thay đổi và kỹ năng được tạo                                                                       | Có, bao gồm cả nĩa |

#### Báo cáo kiểm tra anh chị em bị lãng quên

`npm run check:forgotten-sibling-tests` chạy như một bước tư vấn của `Fast Quality Gates` và sử dụng lại trình phân giải nhập đằng sau bản đồ tác động thử nghiệm. Đối với mỗi mô-đun sản xuất đã thay đổi, nó sẽ báo cáo các chuỗi `changed module/symbol -> static consumer -> candidate sibling test` xác định khi bài kiểm tra ứng viên không có trong khác biệt yêu cầu kéo. Tóm tắt Markdown và kết quả JSON được giữ lại dưới dạng cấu phần công việc `forgotten-sibling-tests` để hiệu chỉnh trước khi triển khai chặn.

Tái xuất thùng và nhập khẩu động chỉ là chẩn đoán giải pháp; họ không bao giờ tạo ra một phát hiện chặn. Đã xem xét các trường hợp ngoại lệ trực tiếp trong `config/quality/forgotten-sibling-allowlist.json`. Mỗi mục nhập phải nêu tên bài kiểm tra của người tiêu dùng và ứng viên, đưa ra lý do cụ thể và liên kết một vấn đề GitHub hoặc yêu cầu kéo. Các mục không đúng định dạng không đóng được. Các ngoại lệ không thể ngăn chặn một bài kiểm tra ứng viên đã bị xóa hoặc một khác biệt bổ sung `.skip`/`.todo`; khẳng định sự suy yếu và việc che giấu khác vẫn thuộc quyền sở hữu của cổng `check:test-masking` chặn độc lập.

### Công việc: `lint`

Chạy để thay đổi mã trong PRs được thừa nhận thành `main` hoặc `release/**`. Khối hợp nhất khi thất bại.

| Kịch bản (`npm run ...`)          | Xác thực                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Chặn                                   |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `check:node-runtime`              | phiên bản Node.js nằm trong phạm vi được hỗ trợ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Đúng                                   |
| `check:cycles`                    | Nhập thông tư trên tất cả `src/` + `open-sse/` (dựa trên AST, tsconfig `paths` đã giải quyết). Bare thoát 1 bất cứ khi nào có bất kỳ chu kỳ nào tồn tại (đóng không thành công kể từ #15281) và liệt kê SCCs. `check:cycles:ratchet` (những gì CI chạy) chặn khi số lượng vượt quá trần `metrics.cycles` trong `quality-baseline.json` — hiện là 14, `direction: down`, vì vậy nó chỉ có thể giảm (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Có (bánh cóc)                          |
| `check:boundary`                  | khớp nối `open-sse → src` : nhập tệp từ tệp này sang tệp duy nhất từ công cụ vào ứng dụng (`scripts/quality/measure-boundary.mjs`; danh sách cạnh là tồn đọng khắc phục v4 core/module-split ). Báo cáo tư vấn = trần (giống như `quality:boundary`). `check:boundary:ratchet` (những gì CI chạy, cũng trong vòng lặp ratchet cổng nhanh `quality.yml` ) chặn khi số lượng vượt quá trần `metrics.boundaryOpenSseToSrc` trong `quality-baseline.json` — được gieo ở mức đo được 771, `direction: down`; `--update` chỉ làm giảm nó; tương đối cơ sở trên PRs (`--base-ref`, xem bên dưới)                                                                                                                                                                                                                                                                                                                                                                                                          | Có (bánh cóc)                          |
| `check:route-validation:t06`      | Lược đồ Zod hiện diện trên tất cả các tuyến (Chính sách cấp 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Đúng                                   |
| `check:any-budget:t11`            | số lượng `@ts-expect-error // any` không vượt quá ngân sách (catraca cấp 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Đúng                                   |
| `check:provider-consistency`      | Mọi nhà cung cấp trong `providers.ts` đều có mục nhập phù hợp trong `providerRegistry.ts` (và ngược lại, trong danh sách cho phép)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Đúng                                   |
| `check:model-lifecycle`           | Ba bảng định tuyến được duy trì bằng tay luôn nhất quán với ảnh chụp nhanh vòng đời đã đăng ký (#11503): `FITNESS_TABLE` (`taskFitness.ts`) không có id đã ngừng hoạt động mà `REGISTRY` có thể định tuyến; mọi mục tiêu `BUILT_IN_ALIASES` đều có trong `REGISTRY` và không có trong ảnh chụp nhanh id đã ngừng hoạt động; mọi id đã nghỉ hưu vẫn còn trong `REGISTRY` đều được chuyển tiếp hoặc liệt kê trong `allowedRetiredInCatalog`; và không có nguồn hoặc mục tiêu `DEFAULT_DEGRADATION_MAP` xuất hiện trong ảnh chụp nhanh đó. Điều này không chứng minh rằng một mô hình hiện đang được phục vụ bởi một tuyến thượng nguồn trực tiếp. — ngoại tuyến so sánh với `config/quality/model-lifecycle.json`, được làm mới bằng tay với `npm run quality:refresh-model-lifecycle` (mạng; không được nối vào CI). `allowedRetiredInCatalog` là một bánh cóc bị cháy: chỉ thêm một mục nhập có vấn đề về theo dõi.                                                                                | Đúng                                   |
| `check:fetch-targets`             | Mọi `fetch("/api/...")` trong `src/` phía máy khách sẽ phân giải thành `route.ts` thực                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Đúng                                   |
| `check:deps`                      | All `npm install`-able deps across every `package.json` in the repo are in `dependency-allowlist.json`; new unpinned or slopsquatted packages flagged                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Đúng                                   |
| `audit:deps`                      | kiểm tra npm của tất cả năm tệp khóa độc lập (root, Electron, OpenCode plugin v1/v2 và nhà cung cấp). Các tư vấn cao và quan trọng chặn yêu cầu kéo làm thay đổi `package.json` hoặc `package-lock.json` của các gốc đó và mọi lần chạy không phải PR (Release-Green hàng đêm mở ra màu đỏ cơ bản); các yêu cầu kéo khác nhận được cảnh báo. Các ngoại lệ đã được xem xét, hết hạn trong `config/quality/dependency-audit-exceptions.json` (được chia sẻ với `check:vuln-ratchet`) có thể bao gồm các tư vấn được liệt kê, không quan trọng về gói chỉ dành cho nhà phát triển; xem "Ngoại lệ tư vấn phụ thuộc" bên dưới. Kiểm tra thiếu hoặc thất bại là INCOMPLETE và chặn. Báo cáo và băm khóa trên mỗi phạm vi được giữ lại.                                                                                                                                                                                                                                                                   | Đúng                                   |
| `check:lockfile`                  | Tính toàn vẹn của mọi `package-lock.json` được theo dõi (gói root, Electron và OpenCode ) sổ đăng ký — https, băm toàn vẹn, địa chỉ khớp với tên gói, không có ghi đè máy chủ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Đúng                                   |
| `check:licenses`                  | danh sách cho phép giấy phép SPDX cho các phụ thuộc sản xuất                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Đúng                                   |
| `check:tracked-artifacts`         | Không có tạo phẩm xây dựng/liên kết tượng trưng `node_modules` đã cam kết (cũng chạy trong cam kết trước husky; đẩy trước là cố ý nhẹ — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Đúng                                   |
| `check:ai-attribution`            | Không có đoạn giới thiệu AI/bot `Co-Authored-By` hoặc chân trang do AI tạo ra trong cam kết PR, tiêu đề hoặc nội dung — Quy tắc cứng #16 (trong vòng lặp cổng nhanh `quality.yml` cho PR→ `release/**` — đọc trọng tải sự kiện, không tắt PRs — và một bước chỉ PR trong `ci.yml` lint cho PR→ `main`; cũng là hook `commit-msg` khàn; cho phép đồng tác giả con người; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Có (nếu có)                            |
| `check:vitest-exclusions`         | Mỗi loại trừ Vitest đặt tên cho một vấn đề theo dõi và xuất hiện trong `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Đúng                                   |
| `check:file-size`                 | Các tệp nguồn (`.ts`/`.tsx` trong `src/`, `open-sse/`, `electron/`, `bin/`) nằm trong `cap` và các tệp kiểm tra (`*.test.ts(x)`) trong `testCap`; các tập tin bị đóng băng trong `file-size-baseline.json` (`frozen` / `testFrozen`) không được vượt quá kích thước đã ghi của chúng                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Đúng                                   |
| `check:error-helper`              | Phản hồi lỗi trong executors/handlers sử dụng `buildErrorBody()` / `sanitizeErrorMessage()` (Quy tắc cứng #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Đúng                                   |
| `check:migration-numbering`       | Tên tệp di chuyển: dòng `001`–`241` cũ bị đóng băng và các tệp mới là `YYYYMMDDHHMMSS_<description>.sql`. Đối với cơ sở PR, nó từ chối một di chuyển đã bị loại bỏ, một di chuyển được đổi tên mà không có mục nhập tương thích và một di chuyển không đúng thứ tự hoặc đã chỉnh sửa có lược đồ cuối cùng không thay đổi. Cũng chạy trong hook pre-commit khàn khàn khi cam kết tạo một tệp trong `src/lib/db/migrations/` (chỉ tên, bản sao và chuỗi cố định; so sánh với cơ sở vẫn ở CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Đúng                                   |
| `check:public-creds`              | Không có khóa Web OAuth `client_id`/`client_secret` hoặc Firebase theo nghĩa đen bên ngoài `publicCreds.ts` (Quy tắc cứng #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Đúng                                   |
| `check:db-rules`                  | Không có SQL thô bên ngoài các mô-đun `src/lib/db/` ; không nhập khẩu thùng từ `localDb.ts` (Quy tắc cứng #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Đúng                                   |
| `check:known-symbols`             | Trình thực thi, chiến lược định tuyến và trình dịch của nhà cung cấp đã đăng ký trong bảng điều phối của họ khớp với các tệp trên đĩa — không có ký hiệu mồ côi hoặc không được khai báo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Đúng                                   |
| `check:route-guard-membership`    | Mỗi tuyến đường sinh ra một tiến trình con được phân loại theo `isLocalOnlyPath()` (Quy tắc cứng #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Đúng                                   |
| `check:test-discovery`            | Mỗi tệp `*.test.ts` / `*.spec.ts` trong repo được thu thập bởi ít nhất một người chạy thử nghiệm (ratchet: danh sách mồ côi trong `test-discovery-baseline.json` chỉ có thể thu nhỏ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Đúng                                   |
| `check:test-tla-order`            | Không có tệp `node:test` trong `tests/unit` đăng ký kiểm tra, đạt `await` cấp cao nhất, sau đó đăng ký thêm (#18045; ratchet: `test-tla-order-allowlist.json` chỉ có thể thu nhỏ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Đúng                                   |
| `check:agent-skills-sync`         | Các tạo phẩm kỹ năng của tác nhân được tạo khớp với danh mục nguồn của chúng (không bị trôi). Chế độ phát hành kiểm tra mọi kỹ năng; một tính năng PR ( chế độ `pr` ) chỉ kiểm tra các kỹ năng có văn bản được tạo ra mà nó chỉnh sửa — xem [Các tệp được tạo và các đường cơ sở dẫn xuất](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Có (nếu có)                            |
| `check:provider-asset-provenance` | Nhà cung cấp logos/assets có mục nhập xuất xứ được ghi lại                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Đúng                                   |
| `lint:json`                       | Tệp cấu hình JSON phân tích cú pháp và đáp ứng các quy tắc repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Đúng                                   |
| `typecheck:core`                  | biên dịch TypeScript không có lỗi (chỉ cảnh báo tư vấn)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Đúng                                   |
| `typecheck:noimplicit:core`       | `noImplicitAny` — nghiêm ngặt hướng tới tương lai; nhiều trang web cuộc gọi có sẵn vẫn cần chú thích                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **tư vấn** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s curated 27-file allowlist does not include any dashboard TSX, and `next build` never type-checks it either (`next.config.mjs` sets `ignoreBuildErrors: true`), so orphaned-identifier regressions there (#6625/#6909) were invisible to CI. Diffs against a frozen per-file/per-TS-code count baseline (`config/quality/dashboard-typecheck-baseline.json`, same stale-enforcement pattern as `check:known-symbols`) — only NEW errors beyond the baselined count fail the gate; ratchet down with `--update` when a pre-existing error is fixed.                                                                                                                                                                                                                                                                                                                                                                            | Đúng                                   |
| `check:build-typecheck`           | Kiểm tra loại sản xuất toàn bộ ứng dụng đối với `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), danh sách cho phép 27 tệp của `typecheck:core` trên bề mặt và cổng trang tổng quan không bao gồm. Khác với `config/quality/build-typecheck-baseline.json`; số lượng mới hoặc tăng lên trên mỗi (tệp, mã) không thành công, số lượng thấp hơn yêu cầu bạn phải ratchet. `--update` từ chối trong khi quá trình chạy chứa cặp mới hoặc cặp nâng cấp trừ khi `--force-regressions` được thông qua và từ chối tệp mới bị tắt tiếng trừ khi `--force-nocheck` được thông qua, do đó, việc mở rộng đường cơ sở để có màu xanh lục và cấp quyền im lặng vĩnh viễn là hai hành động có chủ ý riêng biệt. Một `--force` trần bị từ chối. Đồng thời quét phạm vi xây dựng cho `@ts-nocheck` dựa trên `config/quality/ts-nocheck-baseline.json`, bởi vì một tệp sử dụng nó không báo cáo bất kỳ chẩn đoán nào cả và nếu không thì sẽ vô hình đối với mọi cổng. | Đúng                                   |

#### Hai chương trình đánh máy trả lời khác nhau

`typecheck:core` và `check:build-typecheck` biên dịch các chương trình khác nhau theo các tùy chọn khác nhau và cùng một tệp có thể sạch ở một tệp nhưng lại đầy lỗi ở tệp kia.

`tsconfig.build.json` đặt `"strict": false`, vì vậy `noImplicitAny` bị tắt. Cấu hình lõi biên dịch danh sách cho phép gồm 27 tệp được tuyển chọn với các tùy chọn chặt chẽ hơn và tuân theo biểu đồ nhập của từng mục nhập, do đó, các tệp không bao giờ xuất hiện trong chương trình xây dựng vẫn được kiểm tra ở đó.

Hậu quả quan trọng khi đánh giá liệu một tập tin có được gõ hay không:** chẩn đoán bằng không theo `check:build-typecheck` không có nghĩa là không** . Việc loại bỏ `@ts-nocheck` khỏi 26 tệp cho thấy 23 tệp trong số đó sạch trong chương trình xây dựng; 16 trong số đó nổi lên khoảng 120 lỗi tiềm ẩn trong lỗi nghiêm ngặt. Kiểm tra cả hai trước khi gọi một tập tin sạch.

### Công việc: `quality-gate`

Chạy sau `lint` (nó đọc báo cáo ESLint của công việc lint), song song với các phân đoạn đơn vị và `test-coverage`: nó không chờ phủ sóng. Khối hợp nhất khi thất bại.

| Kịch bản                     | Xác thực                                                                                                                                                                                   | Chặn                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| `quality:collect`            | Phát ra `quality-metrics.json` (ESLint warning/error được tính từ báo cáo của công việc lint, mức độ phù hợp của OpenAPI và i18n UI ; không có báo cáo mức độ phù hợp trong công việc này) | Có (ngược dòng bánh cóc) |
| `quality:ratchet`            | Mỗi số liệu trong `quality-baseline.json` ngoại trừ `coverage.*` đều chưa hồi quy (`--allow-missing --except coverage.`; ESLint cảnh báo đường cơ sở ≤ )                                   | Đúng                     |
| `check:duplication`          | Sao chép mã (jscpd@4) không vượt quá đường cơ sở trong `quality-baseline.json`                                                                                                             | Đúng                     |
| `check:complexity`           | Độ phức tạp chu kỳ ở cấp độ tệp không vượt quá giới hạn (lõi ESLint `complexity` + `max-lines-per-function`)                                                                               | Đúng                     |
| `check:cognitive-complexity` | Nhận thức phức tạp ratchet (`eslint-plugin-sonarjs`) — ESLint pass riêng biệt; CI chạy cả hai được hợp nhất thành bước `check:complexity-ratchets` duy nhất                                | Đúng                     |
| `check:dead-code`            | Các tệp xuất / tệp ratchet (knip) không được sử dụng không hồi quy so với đường cơ sở                                                                                                      | Đúng                     |
| `check:compression-budget`   | Ngân sách chuẩn nén — sàn tiết kiệm mã thông báo cho mỗi động cơ không được thoái lui                                                                                                      | Đúng                     |
| `check:type-coverage`        | Bánh cóc gõ phần trăm (`type-coverage`) không thoái lui; phần lớn bao gồm `typecheck:noimplicit:core`                                                                                      | Đúng                     |
| `check:codeql-ratchet`       | Số lượng cảnh báo CodeQL mở không hồi quy (đọc qua `gh api`; bỏ qua duyên dáng mà không cần mã thông báo) nhịp làm mới — và kích hoạt thủ công: xem "CodeQL ratchet" bên dưới              | Đúng                     |
| `check:type-scale-ratchet`   | Tỷ lệ loại công cụ: kích thước dưới 12 px và `font-bold` trong `src/` chỉ giảm xuống (`typeScaleSubFloorSizes`, `typeScaleFontBold`); cũng có trong hook pre-commit                        | Đúng                     |

#### Bánh cóc bảo hiểm chạy trong `test-coverage`

Số liệu `coverage.*` của `quality-baseline.json` không được đánh giá bằng `quality-gate`. Công việc `test-coverage` ("Bảo hiểm") tự đánh giá chúng, ngay sau bước xây dựng báo cáo đã hợp nhất (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` giữ các số liệu có tên bắt đầu bằng tiền tố, `--except <prefix>` giữ mọi số liệu khác (`scripts/quality/lib/metric-filter.mjs`). Với `--only coverage.` trình thu thập đọc bản tóm tắt bảo hiểm và không có gì khác: không có ESLint walk và không có tạo tác lint, vì vậy `test-coverage` không phụ thuộc vào `lint`.
- Việc chạy trong `test-coverage` rất nghiêm ngặt: nó không có `--allow-missing`, do đó số liệu `coverage.*` của đường cơ sở mà báo cáo không mang theo sẽ không thực hiện được công việc. Bộ lọc không chọn số liệu cơ sở (lỗi đánh máy trong tiền tố) sẽ thoát ra 2 thay vì chuyển với số liệu bằng 0.
- Mọi số liệu của đường cơ sở được đánh giá bởi chính xác một trong hai công việc; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` đọc đường cơ sở và `ci.yml` và không thành công khi hai lát cắt chồng lên nhau hoặc loại bỏ một số liệu.

Tại sao lại chia tách: `quality-gate` thường đợi `test-coverage` chỉ để đọc bản tóm tắt phạm vi bảo hiểm, điều này đặt toàn bộ công việc ở cuối đường dẫn quan trọng của CI và `--allow-missing` của nó đã biến một báo cáo phạm vi bảo hiểm vắng mặt thành một bánh cóc bảo hiểm bị bỏ qua. Các bánh cóc xác định bây giờ chạy bất cứ điều gì xảy ra với các phân đoạn đơn vị hoặc công việc bảo hiểm. Hồi quy phạm vi bảo hiểm không thực hiện được công việc `test-coverage` (kiểm tra "Phạm vi bảo hiểm"), không còn là "Bánh cóc chất lượng".

#### Phạm vi bảo hiểm của đơn vị: được hợp nhất trên mỗi phân đoạn

Mỗi phân đoạn `test-unit` xếp phạm vi phủ sóng V8 thô của riêng nó và `test-coverage` xếp 16 kết quả vào báo cáo quyết định. Trên mọi sự kiện (yêu cầu kéo, đẩy, ứng cử viên trong hàng đợi, `merge_group`, gửi):

- mỗi phân đoạn chạy bộ phần mềm với phạm vi phủ sóng V8 thô, niêm phong nó (`prepare-v8-coverage.mjs pack`), gấp tạo phẩm được niêm phong thành một tập hợp một phần (`prepare-v8-coverage.mjs merge-shard`, với sự thừa nhận, xác minh và cách sử dụng `prepare` gấp) và tải nó lên dưới dạng `coverage-partial-<attempt>-<shard>`. Phần mang bản kê khai thô được niêm phong mà nó được gấp từ (`pack-manifest.json`, byte cho byte). Phân đoạn màu xanh lá cây không tải lên gì khác; phân đoạn màu đỏ vẫn tải lên các tệp thô của nó dưới dạng `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` chọn nhà sản xuất của từng phân đoạn với `select-v8-coverage.mjs <receipt> 16 partial` (nỗ lực mới nhất của phân đoạn, thành công, với các bước đóng gói, hợp nhất và tải lên được thực hiện: quy tắc mà các tạo phẩm thô tuân theo, theo chính sách nhận riêng của nó `v8-shard-partial-provenance-v1`), tải xuống 16 phần đó theo id tạo tác, gấp chúng (`prepare-v8-coverage.mjs combine`) và hiển thị báo cáo c8 với các ngưỡng và phạm vi bảo hiểm ở trên.

Nó không đóng được. `combine` dừng công việc trước khi c8 chạy khi một phần bị thiếu, là của một lần thử, lần chạy hoặc ứng cử viên khác, đã bị thay đổi (băm được đóng gói hoặc băm thô), là một tạo phẩm thô dưới tên của một phần, không phải là một phần mà biên nhận đã chọn, được hợp nhất dưới một gốc kiểm tra khác so với các gốc khác hoặc nêu rõ đầu vào thô, byte hoặc nguồn ứng cử viên khác với bản kê khai được niêm phong mà nó mang theo. `prepare` và `merge-shard` từ chối một phần dưới tên của tạo tác thô và mọi phân đoạn được mong đợi đều phải đưa ra mức độ bao phủ được thiết bị đo lường. Việc kiểm tra đối với bản kê khai được niêm phong có tính khai báo: nó chứng minh rằng một phần và bản kê khai mà nó chứa phù hợp với nhau, chứ không phải một phần được gấp lại từ các tệp thô đó, do đó, một phần được giả mạo và niêm phong lại bằng một bản kê khai phù hợp sẽ được chuyển đi, giống như một tạo tác thô giả mạo đã được thông qua trước đó. `tests/unit/build/v8-shard-partials.test.mjs` và `tests/unit/build/v8-partial-selection.test.mjs` ghim những lời từ chối; `tests/unit/build/ci-coverage-per-shard.test.mjs` ghim quy trình làm việc và chạy các bước của nó từ đầu đến cuối.

Được đo trên các lần chạy thực (46251359087 và 46277472990): một phần nặng 25–29 MB trong đó tạo tác thô của mảnh nặng 2,6–2,8 GB. Một phân đoạn chạy lâu hơn 40–70 giây: `merge-shard` mất 55–90 giây và quá trình tải lên thô mà nó thay thế mất 15–26 giây. Phân đoạn chậm nhất được đo bằng quá trình hợp nhất bên trong mất 27,8 phút, thấp hơn khoảng 7 phút so với giới hạn `test-unit` là 35 (trên mọi sự kiện). Bước hợp nhất có hai mức trần, do đó, việc hợp nhất treo không thực hiện được bước này và phân đoạn vẫn giữ các tệp thô của nó: lệnh chạy dưới `timeout --kill-after=30s 300` bên trong vỏ của công việc và `timeout-minutes` 6 phút của bước này vẫn giữ vai trò là điểm dừng của tác nhân chạy. Riêng trần của đặc vụ không nổ khi mảnh 3 của ứng viên b156 bị treo (công việc 142010779551, bị hủy ở giới hạn công việc 30 phút sau). Vùng heap của nó là 2048 MB trên mỗi V8 cô lập: luồng chính và tối đa 4 luồng xác minh nằm trong 16 GB của người chạy, trong đó 8192 MB mỗi luồng cho phép 40 GB. Thời gian quay trở lại tính bằng `test-coverage`: nó không còn tải xuống các tạo phẩm thô (126–259 giây; 211 MB các phần thay vì 21,8 GB), không còn giải phóng đĩa chạy trước (52–147 giây; một trình chạy được lưu trữ có 87 GB trống trước khi bước đó chạy) và không còn chạy phần thô, điều này khiến cổng + báo cáo Hợp nhất + mất 711–764 giây; `combine` mất 26–29 giây.

**Một sự thay đổi trong các con số.** Lần gấp trên mỗi phân đoạn phù hợp với lần gấp đầy đủ của mọi đầu vào thô trên số lần thực thi ở mỗi phần bù của mọi hàm (87.079 hàm được so sánh trong lần chạy đó, không có hàm nào có số lượng khác), v.v. trên các câu lệnh, dòng và hàm giống hệt nhau. Nó không đồng ý về cách lồng các phạm vi liền kề: thư viện hợp nhất nối các phạm vi liền kề có số lượng bằng nhau ở mỗi bước, do đó việc lồng nhau phụ thuộc vào thứ tự các mẫu gặp nhau và c8 tính một nhánh cho mỗi phạm vi. Trong lần chạy đó, nếp gấp trên mỗi phân đoạn đã đếm được thêm 1.360 nhánh được che phủ và tổng cộng có thêm 1.359 nhánh: 84,86% trở thành 84,93% (+ 0,07 điểm). Đó là sự thay đổi phương thức một lần, không gây nhiễu: việc sắp xếp lại các đầu vào giống nhau của toàn bộ đã di chuyển số nhánh của nó tối đa là 5 trên 10.838 trên một mẫu gồm 159 tệp thô. Bánh cóc bảo hiểm không di chuyển vì nó: `coverage.branches` (đường cơ sở 65,08, hướng lên) chỉ thất bại khi giảm và `--require-tighten` là lời khuyên trong khi `_policy.requireTighten` là `false` (pha vận tốc). Đường cơ sở được đo lại bằng bản phát hành, không bao giờ bằng sự thay đổi này.

**Việc chuyển đổi đã được quyết định như thế nào.** Cho đến khi chuyển đổi, việc hợp nhất mỗi phân đoạn chạy trong bóng tối đối với các yêu cầu kéo, bên cạnh màn hình đầu tiên đầy đủ và `scripts/ci/compare-v8-coverage-shadow.mjs` đã so sánh cả hai (tạo phẩm `coverage-shadow-compare`, được giữ trong 14 ngày). `acceptable` của nó cũng yêu cầu tổng số nhánh phải nằm trong mức nhiễu thứ tự đo được (0,05% của tham chiếu), mà chênh lệch lồng nhau ở trên vượt quá do xây dựng, do đó, tiêu chí của chuyển đổi là `equivalent`: cùng đầu vào, tập lệnh, hàm và bản đồ nguồn, cùng số đếm ở mọi phần bù và các câu lệnh, dòng và hàm giống hệt nhau. Việc gấp đầy đủ (`prepare`, mà `select-v8-coverage.mjs` vẫn phục vụ khi không có loại nào được đặt tên) và việc so sánh vẫn được sử dụng tại địa phương: gấp các hiện vật thô được niêm phong giống nhau theo cả hai cách và so sánh.

**Giới hạn đã biết.** Một phần không mang theo bằng chứng biến đổi, vì vậy `combine` không thể chiếu bố cục nguồn của phân đoạn này lên phân đoạn khác: nó từ chối các phần được hợp nhất dưới các gốc kiểm tra khác nhau ở phía trước (`partial-checkout-roots-differ`). Những người chạy được lưu trữ sẽ kiểm tra theo một đường dẫn, vì vậy các phân đoạn ở đó không bao giờ khác nhau. Biến kho lưu trữ gửi các phân đoạn thử nghiệm của yêu cầu kéo đến các vị trí tự lưu trữ (tắt kể từ ngày 28 tháng 10 năm 2026) chạy chúng theo các đường dẫn khác nhau: được bật, công việc Bảo hiểm của mọi yêu cầu kéo như vậy sẽ không thành công với việc từ chối đó cho đến khi các phần mang theo bằng chứng đó (`docs/ops/RUNNER_BOX.md`).

Một trường hợp được biết là thay đổi số lượng thực thi: một mẫu cấp chức năng (không có chi tiết khối) mang số lượng. V8 chỉ báo cáo các chức năng không có chi tiết khối khi chúng chưa bao giờ chạy và không có chức năng nào có số lượng xuất hiện trong 171 nghìn mẫu chức năng thực; việc hợp nhất gia tăng sẽ giữ số lượng của hai mẫu đầu tiên như vậy, do đó kết quả sẽ phụ thuộc vào mẫu nào gặp nhau trước.

### Công việc: `quality-extended`

Công việc hỗn hợp, không có cấp độ công việc `continue-on-error`: một bước vượt qua `--ratchet` sẽ không thực hiện được công việc trong hồi quy đo được so với `quality-baseline.json`. Chỉ `check:circular-deps` và bước cài đặt máy quét là mang tính tư vấn ( `continue-on-error: true` cấp độ). Các máy quét bên ngoài cài đặt qua `gh release download`; `check:secrets` tự bỏ qua (thoát 0) khi không có gitleaks, trong khi `check:vuln-ratchet`, `check:workflows` và `check:openapi-breaking` không đóng khi thiếu phép đo của chúng.

| Kịch bản                 | Xác thực                                                                                                                                                                                                                                              | Chặn                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:circular-deps`    | Không có phụ thuộc vòng tròn (dpdm)                                                                                                                                                                                                                   | **tư vấn**                                   |
| `check:bundle-size`      | Kích thước gói không vượt quá giới hạn; một kích thước không thể đo lường được cũng thất bại                                                                                                                                                          | **Chặn bằng --ratchet**                      |
| `check:secrets`          | Quét bí mật (gileaks) — bỏ qua nếu không có nhị phân                                                                                                                                                                                                  | **Chặn bằng --ratchet**                      |
| `check:vuln-ratchet`     | Lỗ hổng phụ thuộc (osv-scanner) không hồi quy — `--ratchet` không thành công như INCOMPLETE (thoát 2) nếu không đo được                                                                                                                               | **Chặn bằng --ratchet**                      |
| `check:workflows`        | Tìm lỗi mã nguồn quy trình làm việc (actionlint + zizmor); máy quét missing/broken, báo cáo không hợp lệ hoặc đường cơ sở bánh cóc bị thiếu không thành công vì INCOMPLETE. Các phát hiện hợp lệ tuân theo chính sách strict/advisory/ratchet đã chọn | Yêu cầu thực hiện; chặn bánh cóc zizmor ở CI |
| `check:openapi-breaking` | Hợp đồng API công khai chống lại các cam kết sự kiện được ghim (PR merge-base, push before, merge-group base; scheduled/manual kiểm tra cha mẹ đầu tiên); phép đo yêu cầu không đóng được                                                             | **Chặn bằng --ratchet**                      |

#### Phạm vi quét bí mật và lịch sử Git

`check:secrets` quét danh sách thư mục giới hạn (`SECRET_SCAN_DIRS`) cộng với, trong thư mục tạm thời, các tệp được theo dõi tại thư mục gốc của kho lưu trữ. Danh sách bao gồm `tests/` và `docs/`. Thư mục gốc tạm thời giúp `node_modules/` và mọi thư mục khác không được truy cập, vì vậy cổng vẫn nằm trong giới hạn thời gian của công việc. Kiểm tra hồi quy không thành công khi một trong các vị trí này bị loại khỏi quá trình quét. Các giá trị giả đã biết trong các thiết bị thử nghiệm và ví dụ tài liệu đều được đưa vào danh sách cho phép riêng lẻ trong `.gitleaks.toml`, mỗi giá trị đều có lý do riêng; một giá trị mới vẫn được tính là một phát hiện.

Lịch sử Git đầy đủ là** không** quét theo lịch trình. Quá trình quét cây làm việc CI bao gồm mọi vị trí được theo dõi ở trên và quá trình quét `--staged` trước cam kết bao gồm các tệp được phân loại của từng cam kết, nhưng không yêu cầu phạm vi lịch sử. Quá trình duyệt lịch sử `gitleaks git` định kỳ sẽ quét lại mọi đốm màu lịch sử trên mỗi lần chạy, sẽ cần đường cơ sở riêng cho các thiết bị thử nghiệm có đường dẫn đã thay đổi kể từ khi chúng được cam kết và phát triển không giới hạn khi lịch sử phát triển; chi phí liên tục đó không được chấp nhận cho cổng này. Nếu nghi ngờ có rò rỉ trong lịch sử, hãy chạy `gitleaks git` cục bộ dựa trên phạm vi bị ảnh hưởng và xoay thông tin xác thực.

### Công việc: `docs-sync-strict`

Chạy để thay đổi tài liệu hoặc mã trong PRs được thừa nhận thành `main` hoặc `release/**`. Khối hợp nhất khi thất bại. Công việc `docs-gates` trong `quality.yml` cũng chạy `check:docs-all` cho những thay đổi đó.

| Kịch bản                       | Xác thực                                                                                                                                                                | Chặn                               |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check:docs-all`               | Cổng meta chạy tuần tự 6 cổng phụ bên dưới                                                                                                                              | Đúng                               |
| ↳ `check:docs-sync`            | Tính nhất quán của phiên bản CHANGELOG và OpenAPI, phản chiếu `llm.txt` nghiêm ngặt khi PR chỉnh sửa thư mục gốc và kiểm tra nhân bản đầy đủ ở chế độ phát hành         | Đúng                               |
| ↳ `check:docs-counts`          | Đếm trong văn xuôi (số lượng nhà cung cấp, số lượng di chuyển, v.v.). Hai chế độ: `pr` trên tính năng PRs, `release` ở nơi khác — xem "Giá trị phái sinh" bên dưới      | Đúng                               |
| ↳ `check:env-doc-sync`         | Mọi env var trong `.env.example` đều được ghi lại trong bảng tài liệu và ngược lại                                                                                      | Đúng                               |
| ↳ `check:deprecated-versions`  | Các phiên bản cờ được gán rõ ràng cho OmniRoute (3.6.x trở về trước). Bỏ qua ngày tháng.                                                                                | Chỉ với `--strict`                 |
| ↳ `check:doc-links`            | Liên kết đánh dấu nội bộ trong tài liệu phân giải thành tệp thực (dạng `[text]`/`(path)` )                                                                              | Đúng                               |
| ↳ `check:fabricated-docs`      | Các tuyến đường, env vars, lệnh CLI, tên hook và đường dẫn tệp được trích dẫn trong tài liệu đều tồn tại trong cơ sở mã. Cổng cứng qua `--strict`; lỗi mềm không có cờ. | Có (thông qua `--strict` trong CI) |
| `check:cli-i18n`               | khóa CLI `t()` tồn tại trong `bin/cli/locales/en.json` (cả hai chế độ); pt-BR / zh-CN / zh-TW chẵn lẻ với `en.json` chỉ ở chế độ phát hành                              | Đúng                               |
| `check:openapi-coverage`       | thông số kỹ thuật OpenAPI bao gồm ít nhất một tầng của các tuyến đường thực                                                                                             | Đúng                               |
| `check:openapi-security-tiers` | Chú thích cấp độ bảo mật trong `openapi.yaml` nhất quán với phân loại `routeGuard.ts`                                                                                   | **Chặn (một hướng)**               |
| `check:openapi-routes`         | Mọi đường dẫn trong `openapi.yaml` đều chuyển thành `route.ts` thực (chống ảo giác)                                                                                     | Đúng                               |
| `check:docs-symbols`           | Mọi tham chiếu `/api/...` trong `docs/**/*.md` đều chuyển thành `route.ts` thực (chống ảo giác)                                                                         | Đúng                               |
| `i18n translation drift`       | gương `docs/i18n/**` vs `.i18n-state.json` — tư vấn về PRs (gương được làm mới bởi làn sóng dịch), nghiêm ngặt về đẩy và hàng đêm                                       | **tư vấn** trên PRs                |

#### Gương dịch là các tệp dẫn xuất (chế độ PR so với chế độ phát hành)

Sóng dịch (`docs/i18n-*` / `chore/i18n-*`, bao gồm `i18n-mirror-refresh.yml` theo lịch trình ) và làm mới bản phát hành viết lại các bản dịch và `.i18n-state.json`. Tính năng PRs thay đổi gốc `llm.txt` cũng cam kết các bản sao cơ học của nó. Các cổng phản chiếu giải quyết chế độ của chúng thông qua `scripts/check/lib/gateMode.mjs` theo thứ tự này, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, sau đó là sự kiện Hành động. Chạy cục bộ mặc định là `release`.

- `check:docs-sync` chạy mọi kiểm tra trong chế độ phát hành. chế độ PR kiểm tra các phiên bản package.json/OpenAPI, tiêu đề CHANGELOG gốc và tài liệu thay thế. Nhánh chính được khai báo là người viết dịch trong `config/quality/derived-paths/*.json` thực hiện cả hai quá trình kiểm tra nhân bản một cách nghiêm ngặt. Một PR chỉnh sửa `llm.txt` hoặc các bản sao của nó sẽ chạy kiểm tra `llm.txt` nghiêm ngặt và một PR chỉnh sửa các bản sao CHANGELOG đã dịch sẽ chạy kiểm tra CHANGELOG nghiêm ngặt. Cả hai công việc tài liệu đều sử dụng cha mẹ đầu tiên của cam kết hợp nhất Hành động PR làm cơ sở khác biệt. Khi PR thay đổi gốc `llm.txt`, hãy chạy `node scripts/i18n/sync-llm-mirrors.mjs` và cam kết đầu ra của nó với thay đổi gốc. Đối với PRs khác, kiểm tra tính nhất quán cho phép độ trôi `llm.txt` kế thừa khi mọi gương tồn tại, giữ dấu phân cách `---` của nó và mang phần thân gốc hoặc phần thân mà hầu hết các gương đều dùng chung.
- `check:pr-derived-paths` cho phép các bản sao cơ học này cùng với thay đổi `llm.txt` gốc khi các bản sao đã cam kết khớp với đầu ra của máy photocopy từ các phiên bản cơ sở, bao gồm cả tiêu đề ngôn ngữ của chúng. Các bản dịch khác tuân theo các quy tắc về họ dẫn xuất hiện có.
- Móc xác nhận trước chạy `check-docs-sync.mjs --mode=pr` vì một lệnh chạy cục bộ đơn giản được mặc định ở chế độ phát hành, trong đó một bản sao cũ được kế thừa từ cơ sở sẽ chặn mọi lần xác nhận tiếp theo cho đến khi đợt dịch chạy. Quy tắc tương tự áp dụng cho bất kỳ cổng nhận biết chế độ nào do Husky hook điều hành, với hook đi qua `--mode=pr` và chạy ở chế độ phát hành đưa ra phán quyết nghiêm ngặt.
- Kiểm tra đơn vị nội dung phản chiếu (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) chế độ phát hành — xác nhận mọi ngôn ngữ. Chế độ PR chỉ xác nhận các bản sao hiện tại có nguồn tiếng Anh theo `.i18n-state.json` (băm toàn bộ tệp hoặc phần băm được ghi của phần mà các chân kiểm tra) và bỏ qua các phần cũ có lý do. Việc kiểm tra xuất xứ `target_hash` chạy cho mọi ngôn ngữ ở cả hai chế độ. Độ mới tính trên mỗi `##` cộng với phần khoảng trắng, giá trị băm `run-translation.mjs` đơn vị; một phần dài (khoảng không quảng cáo tại cổng của tệp này chiếm khoảng một nửa) có nghĩa là bất kỳ chỉnh sửa nào trong đó sẽ khiến các bản sao đó trở nên cũ kỹ và các xác nhận ở chế độ PR của chúng sẽ bỏ qua cho đến đợt tiếp theo. Một mỏ neo mà nguồn tiếng Anh không còn chứa sẽ quay trở lại so sánh toàn bộ tệp.
- `i18n translation drift` — tư vấn về PRs, nghiêm ngặt về việc đẩy, hàng đêm và cắt giảm phát hành, vì vậy một chiếc gương cũ không thể xuất xưởng trong một bản phát hành.

`scripts/i18n/sync-llm-mirrors.mjs` (cũng được xuất dưới dạng `syncLlmMirrors()`, với `--dry-run`) viết lại các gương `llm.txt` trong PR để thay đổi nguồn của chúng. Việc làm mới bản phát hành, làn sóng dịch và `i18n-mirror-refresh.yml` đã lên lịch cũng chạy nó. Quá trình làm mới theo lịch trình sẽ phát hiện sự trôi dạt kế thừa bằng cách chạy thử và đồng bộ hóa các bản sao trước `check:docs-all`.

Mười hai README SVGs dưới `docs/diagrams/` được tạo ra (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` tái tạo tất cả chúng). Mỗi cái có một bài kiểm tra đơn vị so sánh byte (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) không thành công khi tệp đã cam kết cũ ở chế độ phát hành; trong PR, `check:generated-artifacts` đánh giá SVG các chỉnh sửa PR và độ trôi của cơ sở được để lại cho bản làm mới bản phát hành (xem [Các tệp được tạo và đường cơ sở dẫn xuất](#generated-files-and-derived-baselines-written-at-release) ) — và `check:docs-counts` đọc các số chuẩn từ các nút `<text>` của chúng — đó là lý do tại sao bước phác thảo giữ mọi chuỗi được phác thảo trong tệp dưới dạng ẩn `<text>`. Kiểm tra số chuẩn SVG đọc các tệp được liệt kê trong `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` và `tier-flow-light.svg`; các yêu cầu về yếu tố tính điểm, mục nhập danh mục, nhóm định kỳ và yếu tố tính điểm cũng được đọc là `promise-pillars.svg`, `free-tier-budget.svg` và `strategies-grid.svg`. Số lượng mà các trình tạo này rút ra (tổng số nhà cung cấp, công cụ MCP, chiến lược định tuyến, nhà cung cấp miễn phí mãi mãi, …) đến từ ảnh chụp nhanh sự kiện `docs/reference/derived-facts.json` đến `scripts/docs/readmeFacts.mjs`, không phải từ nghĩa đen, do đó, việc tạo lại sơ đồ trên bất kỳ nhánh nào sẽ tái tạo tệp đã cam kết. `free-tier-budget.svg` vẽ các hàng của nó từ cùng một ảnh chụp nhanh (`code.freeTierBudget`, danh mục tóm tắt các bản ghi thăm dò sự kiện), do đó, thay đổi đối với `FREE_MODEL_BUDGETS` sẽ đến thẻ ở lần làm mới tiếp theo thay vì chuyển sang màu đỏ CI.

### Giá trị dẫn xuất: chế độ cổng `pr` và `release`

Một tính năng PR không bao giờ ghi một giá trị phụ thuộc vào trạng thái cơ sở của nó: nhà cung cấp, di chuyển, số lượng công cụ MCP và chiến lược, số README SVG, ảnh chụp nhanh sự kiện. Một bước sẽ tính toán lại tất cả chúng, `npm run release:refresh-derived`, được điều hành bởi bản phát hành và bởi PR làm mới hàng đêm. Vì thế** giữa các bản phát hành, cơ sở nằm đằng sau mã trực tiếp theo thiết kế** và một cổng hoặc bài kiểm tra so sánh cây với mã trực tiếp sẽ có màu đỏ trên mỗi PR sau khi anh chị em thêm nhà cung cấp. Do đó, các cổng đánh giá các giá trị dẫn xuất sẽ chạy theo một trong hai chế độ, được giải quyết bằng `scripts/check/lib/gateMode.mjs` (trận đầu tiên thắng):

1. `--mode=pr|release` trên dòng lệnh;
2. biến môi trường `OMNIROUTE_GATE_MODE` (`pr` hoặc `release`);
3. tự động, từ sự kiện Hành động GitHub : một `pull_request` có đầu không phải là `release/v*`, `merge_group` hoặc đẩy tới `omni-queue/**` → `pr`; mọi thứ khác (đẩy, lên lịch, điều phối, phát hành PR `release/v* → main`, bất kỳ hoạt động cục bộ nào) → `release`.

Những gì `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) thất bại ở mỗi chế độ:

| Cách thức | Thất bại                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Cần sự thật trực tiếp |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Mọi kiểm tra, sự bình đẳng nghiêm ngặt đối với các dữ kiện được thu thập từ cây (hành vi mà cổng luôn có): số lượng cũ, phiên bản, tầng phủ sóng hoặc số SVG là STRICT drift                                                                                                                                                                                                                                                                                      | Đúng                  |
| `pr`      | Chỉ những gì thay đổi đã làm, khác với cơ sở PR với cùng một trình trích xuất xác nhận quyền sở hữu: (1) một giá trị được quản lý không tồn tại trong cơ sở cho kiểm tra và tệp đó ("PR đã chỉnh sửa một số được quản lý — khôi phục dòng về văn bản cơ sở"); (2) yêu cầu bồi thường bắt buộc về phần đế được mang theo và phần đầu bị mất. Bất biến nội dung không cần dữ kiện sẽ chạy như trong chế độ phát hành; kiểm tra chỉ phát hành được liệt kê và bỏ qua | KHÔNG                 |

Các tập tin hướng dẫn tác nhân mang theo** KHÔNG** tổng số dẫn xuất: `AGENTS.md`, `llm.txt` (và các bản sao `docs/i18n/*/llm.txt` của nó), nhánh bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` và mọi `skills/*/SKILL.md` đều trỏ đến nguồn (ví dụ `ROUTING_STRATEGY_VALUES` trong `src/shared/constants/routingStrategies.ts`) và thay vào đó là `npm run facts`. Bất biến "Không có số lượng dẫn xuất (tệp hướng dẫn tác nhân …)" không đếm được ở đó (nhà cung cấp, di chuyển, công cụ và phạm vi MCP, chiến lược định tuyến, hệ số tính điểm, gói chế độ) trong cả hai chế độ, do đó, việc làm mới bản phát hành không bao giờ phải viết lại tệp hướng dẫn.

Trong chế độ `pr` các nhánh nhà văn có thể chỉnh sửa các giá trị được quản lý: `chore/derived-*` (làm mới hàng đêm PR), `release/v*` và các sóng dịch `docs/i18n-*` và `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Các lô hàng đợi (`merge_group`, Hợp nhất các bản nháp, `omni-queue/**`) không được đánh giá lại: chúng tính tổng PRs cổng đã được đánh giá từng cái một.

Mã thoát: `0` clean · `1` STRICT drift (hoặc soft drift với `--strict`) hoặc vi phạm giá trị được quản lý · cơ sở hạ tầng `2` — không thể thu thập thông tin thực tế về mã (thăm dò tsx không thành công hoặc đã hết thời gian chờ; thời gian chờ là `OMNIROUTE_FACTS_TIMEOUT_MS`, mặc định là 600000 ms) hoặc, trong CI, cơ sở khác biệt PR không thể giải quyết được. Lối ra 2 không bao giờ là sự phân kỳ tài liệu: chạy lại công việc hoặc sửa chữa môi trường.

Nơi mỗi chế độ chạy:

| Ở đâu                                                                                                                        | Cách thức                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tính năng PR — `ci.yml` job `docs-sync-strict`, bước `quality.yml` "Độ chính xác của tài liệu"                               | `pr` (tự động); công việc chuyển cơ sở dưới dạng `BASE_SHA` và kiểm tra bằng `fetch-depth: 2`                                                                                                                      |
| `merge_group`, `omni-queue/**` ứng cử viên, danh sách cổng đầy đủ của tàu hợp nhất                                           | `pr`                                                                                                                                                                                                               |
| Phát hành PR (`release/v* → main`), đẩy, chạy theo lịch trình và thủ công                                                    | `release`                                                                                                                                                                                                          |
| Phát hành-Xanh (`scripts/quality/validate-release-green.mjs`)                                                                | các mục HARD chạy với `OMNIROUTE_GATE_MODE=pr` ("cơ sở có bị hỏng không?"); mục DRIFT `derived-refresh` chạy `npm run release:refresh-derived -- --check` (chế độ xem nghiêm ngặt, không bao giờ mở màu đỏ cơ bản) |
| Phát hành (`/generate-release` giai đoạn 0a và 1; hệ thống dây kỹ năng là một thay đổi riêng biệt được chủ sở hữu phê duyệt) | `npm run release:refresh-derived` ghi các tập tin dẫn xuất; bản phát hành PR sẽ tự kiểm tra sau đó chạy ở chế độ `release`                                                                                         |
| `nightly-derived-refresh.yml` (hàng ngày, `release/vX.Y.Z` cao nhất, bị bỏ qua khi phát hành-đóng băng)                      | `npm run release:refresh-derived -- --profile=nightly`; về mặt khác, nó giữ ONE PR mở từ `chore/derived-refresh`; không bao giờ hợp nhất                                                                           |

Các lệnh đằng sau nó:

- `npm run facts` in mọi số dẫn xuất dưới dạng JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` in một giá trị, `--snapshot` đọc ảnh chụp nhanh đã cam kết thay vì cây trực tiếp. Lối ra 2 khi không thể thu thập được dữ kiện.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) tính toán lại các tệp dẫn xuất trong một lần, theo thứ tự sau (id bước cho `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (ảnh chụp nhanh), `docker-pulls`, `numbers` (kế hoạch viết lại của cổng đếm được áp dụng cho tài liệu, sau đó được chuyển đến gương `docs/i18n/` của chúng), `readme-diagrams`, `skills` (được tạo `SKILL.md`), `e2e-timings` (bỏ qua cho đến khi cây xuất xưởng `syncE2eTimings`), `ui-keys` (mận khô) các khóa `en.json` bị loại bỏ và, với `--rewritten-since=<ref>` — mặc định `origin/main` — xếp hàng lại các giá trị tiếng Anh được viết lại kể từ lần phát hành cuối cùng; các giá trị được dịch trong cùng một lần chạy bởi chương trình phụ trợ được định cấu hình trong môi trường hoặc trong `.env` (`OMNIROUTE_TRANSLATION_*`, chỉ những khóa đó được đọc) hoặc bởi công cụ Google không bao giờ ghi các điểm đánh dấu `__MISSING__` : hồ sơ phát hành không thành công, hàng đêm bỏ qua các khóa và `--allow-untranslated` cố ý ghi chúng), `llm-mirrors` và `verify-generated` (sau). một lệnh ghi, `check:generated-artifacts` và `check:agent-skills-sync` trong chế độ phát hành phải được bỏ qua trong `--check` và khi `--only` loại bỏ nó thì lỗi là thoát 2). Bước `changelog` là chọn tham gia (`--with-changelog`, chỉ phát hành hồ sơ). `--profile=nightly` không bao giờ chạm vào yêu cầu phiên bản. Với `-- --check` nó không ghi gì và thoát 1 khi bất kỳ tệp nào thay đổi hoặc giá trị được quản lý cần chỉnh sửa thủ công (liệt kê cả hai); lối ra 2 do lỗi cơ sở hạ tầng. `--json` in kết quả dưới dạng JSON. Bước `docker-pulls` tính tổng số lần kéo của `diegosouzapw/omniroute` và `cheaperinference/omniroute` trên Docker Hub và ghi huy hiệu được định dạng vào `docs/badges/docker-pulls.json`. Bước này được bỏ qua trong `--check` và quá trình làm mới tiếp tục với mọi tệp huy hiệu hiện có còn nguyên vẹn nếu yêu cầu Docker Hub không thành công.
- `docs/reference/derived-facts.json` là ảnh chụp nhanh các dữ kiện được sử dụng trong lần làm mới gần đây nhất. Chỉ có làm mới viết nó. Trình tạo README SVG đọc nó và kiểm tra đơn vị thời gian PR so sánh các tài liệu đã cam kết và các tệp được tạo với nó — không bao giờ có mã trực tiếp. So sánh trực tiếp duy nhất của bộ phần mềm này là "việc làm mới bản phát hành sẽ kết thúc chu trình" trong `tests/unit/check-docs-counts-sync.test.ts`: với các sự kiện trực tiếp, kế hoạch viết lại của lần làm mới được áp dụng trong bộ nhớ không để lại sự trôi dạt STRICT mà nó không báo cáo và việc lập kế hoạch lại không thay đổi gì.

Để sao chép cục bộ (chạy cục bộ mặc định là `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Nếu không có cơ sở có thể phân giải được (không `BASE_SHA`/`BASE_REF`, không `origin/release/v<version>` cục bộ), chạy `pr` cục bộ sẽ in cảnh báo và bỏ qua khác biệt thay vì thất bại.

### Công việc: `i18n-ui-coverage`

| Kịch bản                             | Xác thực                                                                                                                                                                                              | Chặn                      |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage` (nội tuyến) | Độ bao phủ của khóa UI i18n là ≥ 65%                                                                                                                                                                  | Có (cả hai chế độ)        |
| `check:ui-icu`                       | Mọi tin nhắn của mọi danh mục UI đều được biên dịch bằng `IntlMessageFormat`                                                                                                                          | Có (cả hai chế độ)        |
| `check-ui-value-drift` (nội tuyến)   | Tiếng Anh được viết lại** giá trị** không để lại bản dịch cũ                                                                                                                                          | Có (chỉ chế độ phát hành) |
| `check-new-key-coverage` (nội tuyến) | MỘT** mới** Khóa tiếng Anh được dịch sang mọi ngôn ngữ — điểm đánh dấu `__MISSING__:` bị từ chối                                                                                                      | Có (chỉ chế độ phát hành) |
| `check-key-completeness` (nội tuyến) | Mọi danh mục UI (và, với `--catalog=cli`, mọi danh mục CLI ) đều mang chính xác bộ khóa của nó `en.json`; ở chế độ `pr`, mỗi danh mục PR đã thay đổi so với chính nó ở cơ sở hợp nhất                 | Có (cả hai chế độ)        |
| `check-translation-ratio`            | Tỷ lệ bản dịch thực trên mỗi ngôn ngữ (giống hệt tiếng Anh / phần giữ chỗ / các trang bị thiếu ngoài danh sách cho phép) không được vượt quá độ trễ `config/quality/i18n-translation-baseline.json` + | Có (chỉ chế độ phát hành) |

Cần `fetch-depth: 0` —, cổng trôi giá trị khác `en.json` so với cơ sở hợp nhất.

**Hai chế độ (kể từ 2026-11-13).** Một tính năng PR thêm hoặc viết lại các khóa bằng `en.json` (và `bin/cli/locales/en.json`) và không chạm vào ngôn ngữ nào khác; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) không đáp ứng được tính năng PR đó. Các ngôn ngữ khác được hoàn thành một lần cho mỗi bản phát hành bởi `release:refresh-derived`, gọi `syncUiKeys()` bằng `scripts/i18n/sync-ui-keys.mjs` (thêm các khóa bị thiếu, cắt bỏ các khóa bị bỏ, đánh dấu các bản dịch tiếng Anh được viết lại bằng `rewrittenSinceRef`, dịch) hoặc bằng một làn sóng dịch. Các cổng đọc chế độ từ `scripts/check/lib/gateMode.mjs`: ở chế độ `pr` (tính năng PRs, `merge_group`, `omni-queue/**`) các cổng chế độ giải phóng phía trên in `SKIP reason=pr-mode` và thoát 0; trong chế độ `release` (bản phát hành PR, đẩy tới `main`, `workflow_dispatch`, chạy cục bộ) chúng vẫn nghiêm ngặt như trước và trên bản phát hành PR những người nhận biết khác biệt nhận được `BASE_REF=origin/main`, vì vậy họ đánh giá mọi khóa trong chu trình được thêm hoặc viết lại. Xem trước phán quyết tính năng-PR cục bộ với `--mode=pr`.

Một PR vẫn thay đổi danh mục ngôn ngữ ở chế độ `pr` (làn sóng dịch, làm mới bản phát hành, bản sửa lỗi chỉ dịch) không bị bỏ qua: `check-key-completeness` đánh giá từng danh mục mà nó đã thay đổi so với cùng một danh mục ở cơ sở hợp nhất (`scripts/i18n/lib/touched-catalogs.mjs`) và không tìm được khóa mà danh mục bị mất, thiếu khóa `en.json`, bản dịch thực sự được chuyển thành điểm đánh dấu `__MISSING__:` hoặc thành văn bản tiếng Anh hoặc một giá trị không còn nội suy placeholders/tags của chuỗi tiếng Anh mà PR không chạm vào. Một danh mục mới trong PR phải mang toàn bộ bộ khóa `en.json`. Điều đó bao gồm, đối với các danh mục mà PR chạm vào, tỷ lệ và cổng chẵn lẻ CLI sẽ thấy như thế nào.

Các thử nghiệm đơn vị chẵn lẻ miền địa phương (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) tuân theo các chế độ tương tự thông qua `tests/_helpers/localeParityMode.ts`: trong chế độ `pr`, chúng bỏ qua các xác nhận chẵn lẻ khóa và để bản phát hành làm mới tính chẵn lẻ giữ chỗ của các khóa có tiếng Anh đã thay đổi kể từ cơ sở hợp nhất (mọi khóa khi quá trình kiểm tra nông của công việc kiểm tra đơn vị không thể đọc được). Người giúp đỡ đó chính là** chỉ một** chế độ bị xử phạt-bỏ qua có điều kiện: `check:test-masking` tính `.skip(` và `{ skip: true }` nhưng không trả về `{ skip: "<reason>" }` được tính toán, vì vậy `tests/unit/locale-parity-mode.test.ts` ghim danh sách các bài kiểm tra được phép sử dụng nó — thêm một bài kiểm tra là một chỉnh sửa được xem xét vào danh sách đó.

#### cổng dịch cũ `check-ui-value-drift` —

Nắm bắt được một hồi quy i18n mà các cổng khác về mặt cấu trúc không thể nhìn thấy: một giá trị tiếng Anh được viết lại và các bản dịch bắt nguồn từ tiếng Anh _previous_ được giữ lại, vì vậy những người dùng không phải tiếng Anh vẫn tiếp tục đọc bản sao có từ ngữ tự tin nhưng giờ đã sai.

Điều này được vận chuyển thực sự. `oauthModal.googleOAuthWarning` được viết lại khi trình trợ giúp đăng nhập Antigravity hạ cánh (#5203);** 39 trên 43 địa phương** giữ văn bản yêu cầu người vận hành "sao chép toàn bộ URL và dán vào bên dưới" — một luồng không thể hoàn thành đối với nhà cung cấp đó. Nó không được chú ý cho đến khi #8463 vì:

- `sync-ui-keys` chỉ chèn lấp các khóa** vắng mặt** , không bao giờ là những cái đó** cũ kỹ** ;
- `check-ui-keys-coverage` đếm khóa _hiện diện_, do đó, bản dịch cũ sẽ được coi là đã được che đậy;
- `check-translation-drift` theo dõi tài liệu `docs/i18n/<locale>/**.md` phản ánh — nó không bao giờ đọc `src/i18n/messages/*.json`. Nó chạy trong công việc `docs-sync-strict`: tư vấn về PRs, nghiêm ngặt về việc thúc đẩy và hàng đêm; sóng dịch làm mới các gương chứ không phải tính năng PR.

**Nhận biết khác biệt, không được hỗ trợ cơ bản.** Nó so sánh `en.json` ở cơ sở hợp nhất với cây đang làm việc; đối với mọi khóa có giá trị tiếng Anh thay đổi, bất kỳ ngôn ngữ nào vẫn giữ bản dịch nguyên đều là cũ. Điều này cố tình** đóng băng khoản nợ hiện có** — a diff không thể tiết lộ bản dịch lâu đời đến từ tiếng Anh cổ nào, vì vậy cổng chỉ đánh giá những gì thay đổi hiện tại chạm đến. Giải pháp thay thế (đường cơ sở băm cho mỗi khóa) sẽ tiêu tốn một tệp được tạo ~ 600 KB, 3 × đường cơ sở lớn nhất hiện có, chạy trên mỗi i18n PR.

Hai cách để thỏa mãn nó:

1. cập nhật các bản dịch bị ảnh hưởng, hoặc
2. đặt chúng thành `__MISSING__:<new english>` — trong thời gian chạy, sau đó phục vụ tiếng Anh đã sửa (`src/i18n/request.ts::deepMergeFallback`, #7258) và các hàng đợi chính để dịch.

Nếu chuỗi của** nghĩa** đã thay đổi, thích hơn** đổi tên chìa khóa** : khóa mới không thể kế thừa bản dịch cũ. Đó là mẫu #8463 được sử dụng.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Thoát 0 với `SKIP reason=base-unresolved` khi không thể đọc được danh mục cơ sở (bản sao nông không có tham chiếu cơ sở), phản chiếu `check-openapi-breaking`. Chỉ chế độ phát hành: một tính năng PR viết lại tiếng Anh và dừng ở đó; việc làm mới bản phát hành đánh dấu các bản dịch mà nó để lại (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, cùng `findStaleTranslations`).

### Công việc: `i18n`

Ma trận xác thực i18n đầy đủ (một công việc cho mỗi ngôn ngữ). Toàn bộ công việc là tư vấn.

| Kịch bản                        | Xác thực                               | Chặn                                                           |
| ------------------------------- | -------------------------------------- | -------------------------------------------------------------- |
| `validate_translation.py quick` | Tính đầy đủ của bản dịch theo ngôn ngữ | **tư vấn** (`continue-on-error: true` trong toàn bộ công việc) |

### Công việc: `pr-test-policy`

Chỉ chạy trên các yêu cầu kéo.

| Kịch bản               | Xác thực                                                                                                                                         | Chặn |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---- |
| `check:pr-test-policy` | PRs thay đổi mã sản xuất trong `src/`, `open-sse/`, `electron/` hoặc `bin/` phải bao gồm hoặc cập nhật các thử nghiệm (Quy tắc cứng #8)          | Đúng |
| `check:test-masking`   | Các tệp kiểm tra đã thay đổi không làm giảm số lượng xác nhận ròng hoặc thêm các tautology `assert.ok(true)`                                     | Đúng |
| `check:pr-evidence`    | nội dung PR trích dẫn bằng chứng test/VPS cho sự thay đổi (cơ giới hóa #18 Quy tắc cứng bằng cách grepping PR văn xuôi — mong manh, xem Backlog) | Đúng |

### Công việc: `test-vitest`

Chạy theo `build`. Khối hợp nhất khi thất bại.

| Suite            | Xác thực                                | Chặn                                                                                                                    |
| ---------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | máy chủ MCP, autoCombo, bộ đệm — vitest | Đúng                                                                                                                    |
| `test:vitest:ui` | kiểm tra thành phần UI — vitest Á hậu   | **Chặn** Các lỗi tồn tại từ trước — được loại trừ rõ ràng trong `vitest.config.ts`; thất bại mới làm thất bại công việc |

### Công việc: `test-doc-pinned`

Chạy theo yêu cầu kéo không có mã để thay đổi tài liệu hoặc danh mục thư (`code != 'true'` và `docs == 'true'` hoặc `i18n == 'true'`). Các khối hợp nhất khi thất bại (điều kiện nhập học `pr-without-code`, phản ánh `if` của công việc).

PR như vậy bỏ qua các công việc đơn vị, Vitest và tích hợp, nhưng một số thử nghiệm đọc tài liệu hoặc danh mục dưới dạng tệp (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Cho đến ngày 28 tháng 11 năm 2026, chúng chỉ chạy trong lô hàng đợi đa dạng, trong đó một tài liệu PR bị hỏng sẽ khiến toàn bộ lô có màu đỏ.

| Kịch bản                                      | Làm                                                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Liệt kê các tệp kiểm tra được theo dõi có tên tài liệu hoặc danh mục đã thay đổi hoặc thư mục chứa nó                                |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Chạy danh sách đó với các lệnh `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` và `test:vitest:ui`, đọc từ `package.json` |

Các tệp đã thay đổi được đọc từ cam kết hợp nhất của yêu cầu kéo, tệp gốc đầu tiên chống lại hợp nhất (`git diff --name-only --no-renames HEAD^1 HEAD`): PR thay đổi những gì ở đầu mẹo cơ sở, với cả hai đường dẫn đổi tên. Công việc không có tên sự kiện SHA và không tìm nạp gì, đồng thời sẽ không thành công nếu quá trình kiểm tra không phải là sự hợp nhất giữa hai cha mẹ.

Kiểm tra đặt tên tệp theo ký tự đường dẫn, bằng cách nhập (tương đối hoặc thông qua bí danh `@/` và `@omniroute/open-sse/` ) hoặc theo mẫu có nội suy, có thư mục tĩnh được tính (`docs/i18n/${locale}/...` tên `docs/i18n`). Tuân theo một cấp độ trợ giúp: một mô-đun không kiểm tra trong `tests/` hoặc `scripts/` đặt tên cho tệp đã thay đổi sẽ ghim mọi kiểm tra nhập nó hoặc đặt tên cho đường dẫn của nó. Việc lựa chọn có lỗi ở phía chạy thử nghiệm. Một tệp không có bộ công việc này thu thập (thông số e2e, bản kiểm tra gói phụ) được liệt kê trong bản tóm tắt công việc và không được chạy.

Lựa chọn trống sẽ kết thúc công việc trước bất kỳ cài đặt nào. Với mã trong phần khác biệt, công việc sẽ bị bỏ qua: các công việc đơn vị, Vitest và tích hợp sẽ chạy mọi thử nghiệm.

Những gì lựa chọn vẫn không thể nhìn thấy và do đó vẫn chỉ chạy theo đợt:

- một tài liệu đạt được thông qua hai hoặc nhiều mô-đun trợ giúp (người trợ giúp của người trợ giúp);
- một tài liệu được đọc bởi một tập lệnh mà bài kiểm tra sẽ tạo ra mà không đặt tên đường dẫn của tập lệnh dưới dạng chữ hoặc theo một mô-đun trong `src/` hoặc `open-sse/` mà bài kiểm tra nhập vào.

### Quy trình làm việc hàng đêm (theo lịch trình, tư vấn)

Chúng chạy theo lịch trình cron (và `workflow_dispatch`), không bao giờ chạy trên PRs. Tất cả đều mang tính chất tư vấn.

| Quy trình làm việc     | Xác thực                                                                                                                                                                          | Chặn       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `nightly-property`     | kiểm tra thuộc tính nhanh bằng số lần chạy cao + hạt giống ngẫu nhiên                                                                                                             | **tư vấn** |
| `nightly-resilience`   | cổng tăng trưởng đống, tiêm lỗi hỗn loạn, k6 load/soak                                                                                                                            | **tư vấn** |
| `nightly-llm-security` | bộ bảo vệ tiêm nhắcfoo (chế độ chặn) đầu dò + garak (bỏ qua mà không có bí mật của nhà cung cấp)                                                                                  | **tư vấn** |
| `nightly-schemathesis` | làm mờ hợp đồng OpenAPI (lược đồ) đối với OmniRoute trực tiếp bằng cách sử dụng `docs/openapi.yaml` — vi phạm thông số kỹ thuật bề mặt/500 giây chưa được xử lý (Giai đoạn 8 B.4) | **tư vấn** |
| `nightly-mutation`     | Điểm kiểm tra đột biến của Stryker trên làn đường đơn vị nhanh — các đột biến sống sót trên bề mặt khẳng định yếu                                                                 | **tư vấn** |
| `nightly-compat`       | Ma trận tương thích của công cụ nút trên các phạm vi `engines.node` được hỗ trợ                                                                                                   | **tư vấn** |

Release-Green (`nightly-release-green.yml`) cũng chạy `check:fresh-install-natives` trong các lần quét theo lịch trình của nó, không bao giờ chạy theo chế độ đẩy. Nó giải quyết các phần phụ thuộc đã khai báo của chúng tôi theo cách `npm install -g omniroute` thực hiện mà không cần lockfile hoặc `overrides` của chúng tôi và không tải xuống gói nào. Gói gốc có thể phân giải thành nhiều phiên bản là HARD. Gói gốc mới hơn `package-lock.json` chỉ được liệt kê. Khi npm không giải quyết được, mục này được báo cáo là DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` giữ `ci.yml`, `preview-artifact.yml`, Release-Green và `preflight-build.sh` trên gói mà `npm-publish.yml` gửi: cùng các tập lệnh thay đổi nội dung của nó, theo cùng thứ tự và cùng các tùy chọn khởi động. `check:pack-boot` tạo các lệnh CLI cho gói riêng của nó và sau đó khôi phục các tệp đã cam kết.

Đường cơ sở hiệu suất (đống, TTFB, thời gian xây dựng) được ghi lại, không bị kiểm soát: xem [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Giai đoạn vận tốc (2026-08-30 → v4.0 LTS): mỗi đường cơ sở được nới lỏng thêm 20%

Quyết định của chủ sở hữu (2026-08-30): cho đến khi mô-đun hóa v4.0, tốc độ vận chuyển quan trọng hơn việc giữ hạn mức nợ. Mọi** số** Đường cơ sở bánh cóc đã được nới lỏng 20% trong một lần vượt qua có thể kiểm tra và giai đoạn được khai báo trong `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Điều gì đã thay đổi                                                                                                                                                                                                 | Ở đâu                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — số lượng thấp hơn là tốt hơn × 1,2, tỷ lệ phần trăm cao hơn là tốt hơn ÷ 1,2 (tầng phủ sóng 60 được giữ, `eslintErrors` giữ nguyên 0, `eslintWarnings` 0 → 20% số lượng ngăn chặn bị đóng băng) | `quality-baseline.json` ( ghi chú `_relax_velocity_2026_08_30` liệt kê mọi trước → sau)                |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                    | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, mỗi `frozen[*]` / `testFrozen[*]` giới hạn × 1.2                                                                                                                                                  | `file-size-baseline.json`                                                                              |
| số lượng mỗi tệp / mỗi mã TS × 1.2                                                                                                                                                                                  | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                 | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` trở thành tư vấn trong khi `_policy.requireTighten === false`                                                                                                                                   | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` hàng đêm tạm dừng (nó sẽ thu hẹp lại số đo và hoàn tác khoảng không)                                                                                                                         | `.github/workflows/nightly-release-green.yml`                                                          |

Danh sách cho phép (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) là** không** ngân sách và không được chạm tới. cổng chính sách Pass/fail (bí mật, quy tắc SQL, hợp đồng docs/env, tính chẵn lẻ i18n, kiểm tra đơn vị) không thay đổi — kiểm tra màu đỏ vẫn là kiểm tra màu đỏ.

**Dụng cụ**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — thư giãn một lần (`scripts/quality/relax-baselines.mjs`); từ chối chạy hai lần với cùng một ghi chú.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — đo mọi cổng số theo cách CI thực hiện và in khoảng trống còn lại trên mỗi cổng (`scripts/quality/baseline-headroom.mjs`). Công việc `baseline-headroom` hàng đêm xuất bản bảng trong bản tóm tắt chạy quy trình công việc và tải lên báo cáo JSON/Markdown của nó dưới dạng `baseline-headroom-<run_id>`, được giữ lại trong 90 ngày. Các hàng cảnh báo và quan trọng xác định các cổng trong phạm vi 10% giới hạn của chúng hoặc đã vượt quá giới hạn đó. Xem xét các báo cáo này như là lời cảnh báo sớm về việc ngân sách đang bị tiêu tốn; kiểm tra ghi chú `_rebaseline_*` của cổng vi phạm. Công việc không còn tạo hoặc cập nhật một vấn đề cố định nữa; #12149 lưu giữ lịch sử báo cáo trước đó.

**Chế độ mã mới (Clean-as-You-Code) — kể từ ngày 30 tháng 8 năm 2026, chỉ đường dẫn nhanh PR**

Trong các sự kiện `pull_request` `quality.yml` chuyển `--base-ref <PR base SHA>` tới `check:file-size`, `check:complexity-ratchets` và `check:dead-code`. Đối với `check:complexity-ratchets` và `check:dead-code` cổng so sánh HEAD với cơ sở hợp nhất** bị giới hạn ở các tập tin mà PR đã chạm vào** (`scripts/check/newCodeMode.mjs`: cơ sở hợp nhất được cụ thể hóa trong một `git worktree` vứt đi, ESLint/knip chạy ở đó và trên HEAD, số lượng trên mỗi tệp sẽ khác nhau):

- **chặn** — PR đã thêm các vi phạm cyclomatic/cognitive hoặc xuất chết trong các tệp mà nó đã thay đổi (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` trong nhật ký);
- **tư vấn** — tổng toàn cầu so với đường cơ sở cố định. Sự trôi dạt được kế thừa không bao giờ tạo ra một PR vô tội; sự trôi dạt được đóng băng lại khi đối chiếu phát hành và được giám sát bởi công việc của phòng chính.

`check:file-size` sử dụng tham chiếu cơ sở theo các thuật ngữ riêng của nó (`scripts/check/check-file-size.mjs`, #8522): nó kiểm tra mọi nguồn và tệp kiểm tra trong cây, đọc số dòng của từng người tại cơ sở PR với `git show` và chỉ thất bại một tệp khi nó vượt quá mức lớn hơn trần cơ sở của nó (`frozen` / `testFrozen` hoặc `cap` / `testCap` đối với một tệp bên ngoài đường cơ sở) và kích thước cơ sở của nó. Do đó, một tệp đã trôi dạt trên cơ sở sẽ không bao giờ chuyển sang màu đỏ PR vô tội.

`check:boundary:ratchet` áp dụng quy tắc tương tự cho số duy nhất của nó (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): trên các sự kiện PR cả cổng nhanh `quality.yml` và công việc `ci.yml` lint đều vượt qua cơ sở PR SHA, cam kết cơ sở được đo từ xuất `git archive` và PR chỉ thất bại khi số cạnh `open-sse → src` của nó vượt quá số lớn hơn của `metrics.boundaryOpenSseToSrc` và số lượng trên cơ sở. Cơ sở trôi dạt trên trần được báo cáo (`base drift herdado`) nhưng không bao giờ tạo ra một PR vô hại ; đẩy → main giữ mức trần tuyệt đối và SHA cơ sở không thể giải quyết được sẽ quay trở lại với nó kèm theo một cảnh báo. Trong một lỗi tương đối, cổng liệt kê tối đa mười cạnh nhập không có trong cơ sở dưới dạng `[boundary] new edge: <from> → <to>` trước phán quyết và báo cáo số lượng nó đã bỏ qua. Trong Hành động GitHub, mỗi cạnh được liệt kê cũng tạo ra một chú thích lỗi, được liên kết với tệp đang nhập khi đường dẫn của nó vừa với giới hạn hiển thị 200 ký tự và không chứa dấu hiệu lệnh quy trình công việc `##[` kế thừa.

Một ứng cử viên trong hàng đợi (đẩy tới `omni-queue/**`, xem [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) được xử lý tương tự như yêu cầu kéo: cả hai quy trình công việc đều vượt qua cơ sở ứng viên (`needs.changes.outputs.candidateBase`) dưới dạng `--base-ref` và `check:ts7-diagnostics-ratchet` cũng chạy ngược lại nó. Đối với hai cổng mã mới, cơ sở so sánh là chính SHA đó, không phải là cha mẹ đầu tiên của cam kết hợp nhất hàng đầu, do đó mọi yêu cầu kéo của lô đều được đánh giá.

Các lần chạy `workflow_dispatch`, quét màu xanh lá cây phát hành và công việc khoảng không hàng đêm không có cơ sở PR và giữ mức so sánh tuyệt đối (toàn cầu). Hiện tại, phạm vi bảo hiểm, sao chép và phạm vi bảo hiểm loại vẫn duy trì trên toàn cầu (các công cụ của họ không tạo ra sự khác biệt trên mỗi tệp với giá rẻ) các ứng cử viên — cho cùng một cách xử lý.

**Chốt giai đoạn ở v4.0 (LTS = chặt hơn trước chứ không phải "trở lại bình thường")**

1. Trên mẹo `release/v4.0.0` thuần túy: `npm run quality:headroom --json` cho bản ghi, sau đó `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — của mỗi cổng kiểm tra máy mỗi đường cơ sở đều giảm xuống giá trị đo được.
2. Xóa `_policy` khỏi `quality-baseline.json` (tái trang bị `--require-tighten` và ngân hàng hàng đêm), khôi phục `THRESHOLD = 36` (hoặc cao hơn) trong `check-openapi-coverage.mjs`.
3. Thắt chặt hơn mức đo lường ở những nơi mà quá trình mô-đun hóa đã mang lại hiệu quả: kích thước tệp `cap` trở về 1000 (hoặc 800), mức phủ sóng + 5, xuất khẩu chết 0 cho các gói được mô-đun hóa.

## Baseline Ratchet (`quality-baseline.json`)

Công cụ ratchet (`scripts/quality/check-quality-ratchet.mjs`) đọc `quality-baseline.json`
và so sánh tệp này với `quality-metrics.json` vừa được thu thập. Bất kỳ chỉ số nào bị suy giảm
vượt quá epsilon của nó sẽ khiến bản dựng thất bại. Trong `ci.yml`, công cụ này chạy hai lần trên
các phần không giao nhau của baseline: `--only coverage.` trong `test-coverage` và
`--except coverage.` trong `quality-gate` (xem
[Coverage ratchet chạy trong `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Các chỉ số hiện được theo dõi:

| Chỉ số                | Hướng  | Ý nghĩa                             |
| --------------------- | ------ | ----------------------------------- |
| `eslintWarnings`      | `down` | Số cảnh báo ESLint không được tăng  |
| `coverage.statements` | `up`   | Độ bao phủ câu lệnh không được giảm |
| `coverage.lines`      | `up`   | Độ bao phủ dòng không được giảm     |
| `coverage.functions`  | `up`   | Độ bao phủ hàm không được giảm      |
| `coverage.branches`   | `up`   | Độ bao phủ nhánh không được giảm    |

Để cập nhật baseline sau một cải thiện thực sự:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Cờ `--update` ghi các giá trị đo được hiện tại vào `quality-baseline.json`.
Việc ghi nhận một cải thiện là công việc phát hành/hằng đêm, không phải công việc của một PR
tính năng: `--require-tighten` (Giai đoạn 6A.5) chỉ khiến một cải thiện chưa được ghi nhận thất bại
trong chế độ phát hành (push, schedule, PR phát hành, các lần chạy cục bộ). Trong một PR tính năng
(chế độ cổng `pr`), nó in cải thiện dưới dạng thông tin và vẫn thành công; một sự suy giảm sẽ thất
bại ở cả hai chế độ. Trong giai đoạn tăng tốc, nó chỉ mang tính khuyến nghị ở mọi nơi
(`_policy.requireTighten: false`). Xem
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: chu kỳ làm mới và kích hoạt thủ công

**Phạm vi.** Trên một pull request (`CODEQL_RATCHET_SCOPE: auto` trong `ci.yml` → `quality-gate` và
`quality.yml` → `lint-guard`), cổng đánh giá những gì PR giới thiệu: các cảnh báo CodeQL đang mở từ
lần phân tích riêng của PR (`refs/pull/N/head`, tại commit đầu), mà số cảnh báo của chúng không
đang mở trên nhánh cơ sở. Nó chỉ thất bại khi PR giới thiệu ít nhất một cảnh báo và tổng số trên
nhánh cơ sở cộng với các cảnh báo được giới thiệu vượt qua `metrics.codeqlAlerts.value`. Nó chờ tối
đa `CODEQL_RATCHET_WAIT_SECONDS` (900 trong cả hai workflow; `--wait` được ưu tiên hơn giá trị này),
thăm dò mỗi 60 giây để chờ kết quả phân tích của head. Lỗi 5xx sẽ được thử lại một lần. Khi không có
kết quả phân tích hoặc gặp một lỗi API khác, nó chuyển sang phạm vi phát hành bên dưới và nêu rõ
điều đó trong nhật ký. Khi số lượng trên nhánh cơ sở đã vượt ngưỡng, phạm vi PR in một chú thích
`::warning` ("release over the CodeQL ceiling: N > M") trên bước kiểm tra PR nhưng không khiến PR
thất bại. Tái hiện kết quả đánh giá PR cục bộ bằng
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Phạm vi phát hành chặn ở đâu.** Phạm vi phát hành tính các cảnh báo đang mở của nhánh mặc định
so với ngưỡng. Nó chỉ chặn các lần push lên `main`: `ci.yml` và `quality.yml` chỉ chạy khi push
lên `main` và `omni-queue/**`, bước này là `continue-on-error` trên một ứng viên omni-queue,
và Release-Green ghi nhận nó dưới dạng một mục DRIFT, mục này không bao giờ mở base-red. Vì vậy,
trước `main`, một bản phát hành vượt ngưỡng không chặn điều gì: hai PR, mỗi PR thêm một cảnh báo
vào baseline ở mức 5, đều thành công, và bản phát hành đạt 7 mà không có bước kiểm tra đỏ nào, chỉ
có `::warning` trên các PR sau đó. Tùy chọn `validate-release-green.mjs --codeql-hard` (mặc định
tắt; tùy quyết định của chủ sở hữu) khiến số lượng đo được vượt ngưỡng trở thành HARD, do đó mở
issue base-red để giữ các lần merge. Một phép đo bị bỏ qua vẫn là DRIFT. Việc bật tùy chọn này
trong `nightly-release-green.yml` cũng cần `security-events: read` và `GH_TOKEN` trên bước xác
thực. Nếu thiếu chúng, ratchet sẽ bỏ qua và mục này báo cáo "not measured".

Phạm vi phát hành đọc **trạng thái repo, được làm mới theo lịch — không phải theo từng PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` báo cáo
`state: configured`, `schedule: weekly`: đây là quá trình quét default-setup của GitHub, không phải
phân tích sau mỗi lần push. Hệ quả là sau khi một PR **SỬA** các cảnh báo được merge, phạm vi phát
hành vẫn tiếp tục đọc số lượng cũ, cao hơn cho đến khi lần quét theo lịch tiếp theo chạy. Các PR
đang mở được đánh giá trong phạm vi PR, vì vậy số lượng phát hành cũ không còn khiến chúng bị đỏ.

**Làm mới thủ công**: `gh workflow run codeql.yml --ref release/vX.Y.Z` chạy lại quá trình phân tích
và công bố lại các cảnh báo trong vài phút. Trước tiên hãy đọc `.github/workflows/codeql.yml`
— phần đầu tệp giải thích rằng workflow này chỉ có `workflow_dispatch` **vì nó xung đột với
"setup mặc định" của GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Việc khôi phục các trigger `push`/`pull_request`/
`schedule` trước hết cần **hành động của chủ sở hữu**: Settings → Code security →
CodeQL: Default → Advanced. Không thêm trigger `schedule:` nếu chưa chuyển đổi đó — nó
chỉ tạo ra các lần chạy thất bại.

**Siết chặt baseline sau khi số lượng giảm** — `node scripts/check/check-codeql-ratchet.mjs
--update` ghi số lượng mới được đo vào `quality-baseline.json` →
`metrics.codeqlAlerts.value`, để ratchet không âm thầm cho phép số lượng tăng trở lại đến ngưỡng
cũ. Ví dụ thực tế (2026-09-02/03): PR #12502 đã sửa 7 cảnh báo thực tế
(13 → 6 cảnh báo mở được đo); PR #12530 siết chặt baseline cố định từ 11 → 6 để khớp; sau đó
6 cảnh báo còn lại được loại bỏ với phần giải thích riêng cho từng cảnh báo, giảm xuống còn 0
cảnh báo mở.

**Việc loại bỏ cảnh báo là quyết định của người vận hành (Quy tắc cứng #14)** — không bao giờ
loại bỏ cảnh báo CodeQL mà không ghi lại phần giải thích kỹ thuật trong bình luận loại bỏ:
`won't fix` cho yêu cầu từ giao thức upstream, `used in tests` cho fixture kiểm thử, `false positive`
cho dương tính giả mà CodeQL không thể nhận diện (tiền lệ:
`docs/security/ERROR_SANITIZATION.md`).

---

## Chính sách thử lại kiểm thử (WS5.4, v3.8.49)

Thử lại được áp dụng theo từng runner, không bao giờ áp dụng đại trà trên toàn cục — thử lại đại trà sẽ biến các hồi quy thực sự
thành các lỗi chập chờn vô hình:

| Runner           | Chính sách                                                                                                                                                | Lý do                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` chỉ trong CI, với `trace: on-first-retry`                                                                                                    | Thời gian trình duyệt/mạng thực sự không xác định; mọi lần thử lại kèm trace đều biến lỗi chập chờn thành một hiện vật có thể chẩn đoán |
| Vitest           | KHÔNG thử lại trên toàn cục. Kiểm thử được chứng minh là chập chờn sẽ có lần thử lại riêng cho từng kiểm thử (hiển thị trong diff, được xem xét trong PR) | Giữ danh sách cách ly trong repository, không bao giờ bị che giấu                                                                       |
| node:test (unit) | KHÔNG thử lại, trong bất kỳ trường hợp nào                                                                                                                | Kiểm thử đơn vị chập chờn là lỗi trong chính kiểm thử đó — hãy sửa, đừng chạy lại nó                                                    |

Các SLO mục tiêu sau khi có dữ liệu đo lường lỗi chập chờn (WS5.2/5.3): tỷ lệ lỗi chập chờn <1% trên mỗi kiểm thử
(ngưỡng “sửa ngay”), tỷ lệ đạt ≥95% trên mỗi pipeline. Các giá trị tham chiếu trong ngành —
hiệu chỉnh lại dựa trên số liệu của chính chúng ta.

## Độ trôi ratchet ở cấp bản phát hành (WS5.5, v3.8.49)

Khi một ratchet (kích thước tệp, độ phức tạp, cảnh báo eslint) bị hồi quy trên đầu mút bản phát hành THUẦN TÚY
— tức là SỰ KẾT HỢP của các lần merge gây ra hồi quy, còn không PR riêng lẻ nào tái hiện được
hồi quy trên nhánh của chính nó — việc khắc phục thuộc trách nhiệm của **release captain, thực hiện một lần, trên
nhánh phát hành**: ưu tiên trích xuất/tái cấu trúc; chỉ tái lập baseline khi có mục giải trình
được ghi lại đầy đủ. Không bao giờ đẩy độ trôi do kết hợp sang PR của người đóng góp, và không bao giờ
tái lập baseline theo từng PR (điều đó che giấu các hồi quy thực sự). Trước tiên phải phân biệt nguyên nhân: tái hiện
trạng thái đỏ trên đầu mút thuần túy trong một worktree thăm dò trước khi cho rằng PR của bạn đã gây ra nó.

## Các tệp được tạo và đường cơ sở dẫn xuất (được ghi khi phát hành)

Kế hoạch 2026-11-13 ("các số liệu và văn bản dẫn xuất chỉ được phân giải khi phát hành"): một PR tính năng thay đổi
**nguồn** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, danh mục skill, danh mục gói miễn phí, một đặc tả e2e mới. PR này không tạo lại các tệp được tính toán từ nguồn đó và cũng không ghi nhận một cải thiện đã đo được vào đường cơ sở. Các tệp đó được viết lại một lần bởi quá trình làm mới bản phát hành (`release:refresh-derived`) hoặc bởi một PR làm mới hằng đêm. Trước thay đổi này, mỗi PR cùng nhóm đều chứa bản sao đã tạo lại của riêng mình và xung đột với lần hợp nhất tiếp theo (2026-11-13: 30 trong số 321 PR đang mở đã viết lại `PROVIDER_REFERENCE.md`, 26–28 PR đã viết lại các sơ đồ README).

**Bộ kiểm tra.** `check:pr-derived-paths` (job `pr-test-policy`) làm một PR tính năng thất bại nếu PR đó chạm đến một tệp thuộc một nhóm trong `config/quality/derived-paths/`:

| Nhóm        | Tệp                                                                                                                                                                                                                                                 | Được viết lại bởi                                                                                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; mười hai SVG README được tạo; `skills/*/references/**`; các tệp `SKILL.md` không có khối tùy chỉnh | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (hằng đêm), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                   | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Các trình ghi (`release/v*`, `chore/derived-*` và `chore/bank-ratchet-*` đối với các đường cơ sở) được miễn kiểm tra; PR chỉ thay đổi một nhóm cùng với các thành phần đi kèm của nhóm đó cũng được miễn (đối với `generated`: các script tạo, các bài kiểm thử của chúng, các đầu vào agent-skill — `src/shared/constants/agentSkills.ts`, tài liệu `skills/**` viết thủ công, `docs/openapi.yaml` — và `changelog.d/**`), ví dụ như thay đổi bố cục hero cùng với SVG được tạo lại, hoặc bản sửa skill mà bài kiểm thử của nó đọc các tệp `SKILL.md` đã được tạo lại. Một `SKILL.md` có khối `<!-- skill:custom-start -->` viết thủ công không thuộc nhóm này: khối tùy chỉnh của nó vẫn có thể được chỉnh sửa cùng với một tính năng.

Việc dọn dẹp phần mồ côi cũng không được đánh giá theo các nhóm: một PR có thể xóa `docs/i18n/<locale>/<doc>` khi merge base có bản sao đó và `<doc>` không còn tồn tại trong head của PR, đồng thời chỉ có thể chỉnh sửa `.i18n-state.json` để loại các tài liệu đó khỏi `sources`. Bộ kiểm tra liệt kê các tệp đó dưới `orphan-cleanup`. Việc xóa bản sao của một tài liệu vẫn còn tồn tại vẫn là vi phạm: không có pipeline nào khác theo dõi trạng thái đó, và các bản sao `llm.txt` và `CHANGELOG.md` có trình ghi riêng.

**Các bước kiểm tra, theo chế độ cổng** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kiểm tra                                                                              | `release` (push, schedule, release PR, local)                        | `pr` (feature PR, queue batch)                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                             | mọi skill phải bằng đầu ra của generator                             | chỉ các skill có văn bản được tạo (bên ngoài custom block) hoặc `references/` mà PR chỉnh sửa; nếu không thì `SKIP reason=pr-mode`                                                                                 |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history)           | mọi SVG phải bằng generator của nó; mọi spec phải có một mục timings | chỉ các artifact mà PR chỉnh sửa; các artifact còn lại là `SKIP reason=pr-mode`; không có diff base → mọi artifact đều được đánh giá (fail-closed)                                                                 |
| Các bài kiểm tra so sánh byte SVG của README (`tests/unit/docs/readme-*-svg.test.ts`) | mọi SVG                                                              | chỉ SVG mà PR chỉnh sửa, khi base được phân giải; `test-unit` checkout PR nông không có base, nên bài kiểm tra sẽ bỏ qua với `SKIP reason=base-unresolved` và `check:generated-artifacts` chịu trách nhiệm so sánh |
| Tính đầy đủ của e2e timings (`tests/unit/balance-e2e-shards.test.ts`)                 | mọi spec phải có một mục                                             | cùng quy tắc như các bài kiểm tra SVG (spec mới chạy với trọng số median)                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                                         | cải thiện chưa được bank sẽ thất bại (trừ `_policy`)                 | cải thiện được báo cáo, không bao giờ là lỗi; hồi quy vẫn thất bại                                                                                                                                                 |

Chế độ release giữ nguyên các kết luận, mã thoát và thông báo mà các kiểm tra này có trước khi tách; nhiều nhất
một dòng được thêm vào, nêu tên chế độ đã phân giải (`[agent-skills-sync] mode=release (auto: local run)`).
Các bài kiểm tra bỏ qua thông qua tùy chọn `{ skip: releaseOnlyUnlessTouched(...) }` của node:test, được
`check:test-masking` liệt kê trong một khối chỉ báo cáo (đây không phải `.skip(` cũng không phải `{ skip: true }`, nên
không được tính là một skip cứng). `check:generated-artifacts` chạy ở nơi base có thể được phân giải: job
`lint` (`fetch-depth: 0`), ngay sau `check:agent-skills-sync`. Khi chạy cục bộ,
`npm run check:generated-artifacts -- --mode=pr` cho biết bước đó đánh giá những gì trên một PR. Việc
đối chiếu tổng số provider của `check:docs-counts` ("Provider reference total (doc vs live modules)") là một phần của
counts gate và tuân theo các chế độ riêng của gate đó.

Cố ý không thuộc một nhóm nào: các tệp chính sách do con người quyết định (`gate-manifest.json`, các allowlist,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) và các giới hạn mà một
feature PR có thể phải chỉnh sửa cùng với mã nguồn (`quality-baseline.json` metric entries, các baseline
typecheck/file-size/complexity, `eslint-suppressions.json` — được loại bỏ bởi lần chạy ESLint pre-commit khi một PR sửa một vi phạm đã bị đóng băng). `src/i18n/routeNamespaces.generated.json` cũng được
tạo tự động nhưng vẫn nằm trong các feature PR: ứng dụng import tệp này khi chạy, nên không thể chờ đến lần làm mới.

## Ghi nhận các mức giảm ratchet — chiều đi xuống (#8584)

Ratchet chỉ tự động một nửa, và đó lại là nửa không phù hợp. **Nâng** giới hạn là một
thao tác chỉnh sửa JSON thủ công mất mười giây và là cách nhanh nhất để gỡ chặn một PR đang đỏ.
**Hạ** giới hạn yêu cầu ai đó chạy `--update` và commit kết quả — và trước khi
job `bank-ratchet-shrinks` được đưa vào, không workflow nào thực hiện việc đó. Hệ quả đo được
(2026-07-25): 18 tệp bị đóng băng đã bằng hoặc thấp hơn giới hạn 800 dòng dành cho tệp mới, trường hợp tệ nhất
là 132× (`src/shared/validation/schemas.ts`, 19 dòng nhưng mang giới hạn 2,523); trần
độ phức tạp đã tăng từ `1794 → 2169` qua khoảng 37 ghi chú tái lập baseline, với đúng một
lần giảm (−1); và câu "siết lại qua `--update` trong chu kỳ tiếp theo" đã được viết 31 lần nhưng chỉ được
thực hiện một lần. Một giới hạn tồn tại lâu hơn đoạn mã từng khiến nó được thiết lập sẽ âm thầm biến mọi
đợt phân rã đã hoàn tất thành dư địa tăng trưởng cho người tiếp theo chỉnh sửa tệp.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** khép kín vòng lặp đó:

|           |                                                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------- |
| Chạy khi  | `schedule` (3×/ngày) + `workflow_dispatch` — chủ ý **không** chạy khi `push`                                            |
| Đo lường  | `release/vX.Y.Z` cao nhất, cùng cơ chế phân giải + biện pháp bảo vệ chống chèn như `release-green`                      |
| Ghi       | `check:file-size --update` và `check:complexity-ratchets --update` (theo thiết kế, cả hai chỉ có thể giảm)              |
| Xác minh  | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                |
| Phân phối | một PR luôn được cập nhật theo trạng thái mới nhất nhắm vào nhánh phát hành — được force-update, không bao giờ gây spam |

Việc ghi nhận được thực hiện theo lô thay vì theo mỗi lần push vì nó không có yêu cầu về độ trễ (mức giảm
được ghi nhận trong vòng 8 giờ là chấp nhận được), trong khi chạy theo từng lần merge sẽ liên tục dựng lại nhánh PR
trong các chiến dịch merge và phải trả chi phí cho một lượt quét ESLint đầy đủ mỗi lần. Việc phát hiện vẫn diễn ra khi
push (`release-green`); chỉ việc ghi nhận mới được thực hiện theo lô.

### Bộ xác minh an toàn

Job ghi vào các baseline mà không có người giám sát, vì vậy `verify-ratchet-bank.mjs` là yếu tố giúp
việc đó trở nên chấp nhận được. Nó tạo diff giữa cây sau `--update` và `HEAD`, đồng thời **hủy job
trước khi bất kỳ commit nào tồn tại** — không mở PR — trừ khi mọi thay đổi đều thuộc một trong các trường hợp sau:

- một mục số `frozen` / `testFrozen` được **hạ xuống** hoặc **xóa**
- `complexity-baseline.json` → `count` được **hạ xuống**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` được **hạ xuống**

Mọi thay đổi khác đều thất bại: nâng một con số, thêm một mục, thay đổi `cap`/`testCap`, hoặc
xóa/viết lại ghi chú `_rebaseline_*` (các ghi chú đó là dấu vết kiểm toán giải thích lý do tồn tại của từng
mức trần và được lưu bên trong cùng đối tượng `frozen` với các mục tệp).
Một bot có thể nâng giới hạn sẽ còn tệ hơn hiện trạng. Biện pháp bảo vệ chống hồi quy:
`tests/unit/verify-ratchet-bank.test.ts`.

Job không bao giờ push lên `release/*` — một người sẽ merge PR, vì vậy phép đo sai
không thể được đưa vào mà chưa qua xem xét.

## Chính sách danh sách cho phép

Mọi cổng không thể thất bại do vi phạm từ trước đều sử dụng danh sách cho phép cố định (ví dụ: `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Chính sách là:

**Khắc phục nguyên nhân gốc rễ; chỉ sử dụng danh sách cho phép khi vi phạm đã tồn tại từ trước và không thể khắc phục được trong cùng một PR.**

Khi thêm một mục vào danh sách cho phép:

1. Bao gồm một nhận xét với sự biện minh.
2. Tham khảo vấn đề theo dõi (ví dụ: `// #3498 — Phase 2 feature, not yet implemented`).
3. Xóa mục nhập trong cùng một PR đã sửa lỗi vi phạm — một mục nhập cũ không còn ngăn chặn một vi phạm đang hoạt động nữa chính là một khiếm khuyết (việc thực thi cũ 6A.3 sẽ không vượt qua được cổng trên một mục nhập danh sách cho phép mồ côi sau khi được triển khai).

LÀM** không** thêm các mục trong danh sách cho phép để vượt qua bài kiểm tra nhanh hơn. Cổng xanh với danh sách cho phép ngày càng tăng là cảm giác sai lầm về chất lượng.

### Khi một cổng bị lỗi trên PR của bạn

1. **Đọc đầu ra cổng một cách cẩn thận** — nó sẽ cho bạn biết chính xác tệp hoặc biểu tượng nào đã vi phạm quy tắc.
2. **Khắc phục vi phạm** — hầu hết các cổng đều là các bước kiểm tra hệ thống tệp xác định sẽ vượt qua ngay khi mã đúng.
3. **Nếu vi phạm đã có từ trước** (tức là bạn không giới thiệu mà giờ cổng lại che): thêm mục danh sách cho phép kèm theo nhận xét biện minh và vấn đề theo dõi.
4. **Nếu cổng là một cái bánh cóc** (phạm vi bao phủ, cảnh báo ESLint, trùng lặp, độ phức tạp): thay đổi của bạn đã làm cho số liệu trở nên tồi tệ hơn. Khắc phục sự cố cơ bản hoặc (hiếm khi) chạy `npm run quality:ratchet -- --update` nếu thay đổi là có chủ ý và độ suy giảm số liệu có thể chấp nhận được — nhưng hãy ghi lại lý do trong mô tả PR.
5. **Cổng tư vấn** (`continue-on-error: true`) là — thông tin, chúng không chặn việc hợp nhất mà xuất hiện trong bản tóm tắt CI. Hãy sửa chúng bằng mọi cách.

---

## Thêm một cổng mới

1. Tạo `scripts/check/check-<name>.mjs` (hoặc `.ts`). Các cổng chính sách thoát với mã 0/1.
   Các cổng kiểu ratchet xuất một chỉ số vào `quality-metrics.json` thông qua `collect-metrics.mjs`.
2. Thêm `"check:<name>": "node scripts/check/check-<name>.mjs"` vào `package.json`.
3. Kết nối cổng đó trong `.github/workflows/ci.yml` dưới job phù hợp
   (chính sách → `lint` hoặc `docs-sync-strict`; ratchet → `quality-gate`).
4. Nếu cổng có danh sách cho phép, hãy áp dụng `reportStaleEntries()` từ
   `scripts/check/lib/allowlist.mjs` để các mục lỗi thời được tự động phát hiện.
5. Viết một bài kiểm thử trong `tests/unit/build/` bao quát logic phát hiện của cổng.
6. Cập nhật tài liệu này (thêm một hàng vào bảng job liên quan).

---

## Công cụ cho agent: LSP-in-the-loop (tùy chọn)

Ngoài các cổng CI, OmniRoute còn cung cấp một bộ khung `agent-lsp` **tùy chọn**
(một `.mcp.json` ở cấp dự án, Fase 7 Task 15). Tạo `.mcp.json`
để cung cấp máy chủ ngôn ngữ TypeScript cho các agent lập trình, nhờ đó chúng phân giải các ký hiệu /
chẩn đoán **trước khi** viết mã — một công cụ đồng hành theo nguyên tắc biên dịch-trước-khi-tuyên-bố dành cho
`typecheck:core`, giúp loại bỏ lỗi "ký hiệu bịa đặt" ngay từ nguồn. Công cụ này được chủ ý
không tự động tải (bạn tự chọn và xác minh cầu nối MCP↔LSP); một mục cấu hình bị lỗi chỉ ghi nhật ký
lỗi kết nối và không bao giờ làm gián đoạn các phiên làm việc.

---

## Backlog hợp lý hóa (đánh giá ROI — Giai đoạn 9 Đợt 3)

Bản kiểm kê này đã được đối soát với `ci.yml` vào ngày 2026-06-17 (phiên bản trước đã bỏ sót
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Một cuộc đánh giá ROI trên tập hợp đã đối soát
đã xác định các ứng viên hợp lý hóa sau đây. **Các phép gộp là những thay đổi CI mang tính cơ học; các thao tác bật/tắt/xóa là quyết định chính sách dành riêng cho người vận hành.** Chưa có nội dung nào dưới đây được áp dụng.

**Cũng chưa được ghi nhận ở trên** (mang tính tư vấn, tín hiệu thấp): job `docs-lint`
(markdownlint + Vale, toàn bộ job `continue-on-error`) và các workflow trình quét độc lập
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` có trong
`quality-baseline.json` nhưng chưa được kết nối với một ratchet chặn trong `ci.yml` — chỉ số này hiện đang mồ côi.

### Gộp / loại trùng lặp (mang tính cơ học, rủi ro thấp hơn)

Mỗi ứng viên đã được xác thực với trạng thái gate đang hoạt động vào ngày 2026-06-17 (tin tưởng nhưng vẫn xác minh);
một số phép gộp "hiển nhiên" hóa ra che giấu nợ kỹ thuật và **không phải là các thay đổi có thể áp dụng trực tiếp**.

- **`check:docs-sync` chạy hai lần** — độc lập trong job `lint` và một lần nữa bên trong `check:docs-all` (`docs-sync-strict`) cùng hook pre-commit của husky. ✅ **ĐÃ HOÀN TẤT** — đã xóa lệnh gọi độc lập trong `lint`.
- **Quét CVE** — ❌ **KHÔNG phải là phép gộp sạch.** `audit:deps` chặn các cảnh báo mức cao và nghiêm trọng (trong các lần chạy không phải PR và trên các pull request thay đổi manifest dependency) cũng như các lần audit không đầy đủ trên cả năm lockfile. `check:vuln-ratchet` (osv) thất bại khi có _hồi quy_ so với baseline đã commit và từ chối các phép đo bị thiếu khi được yêu cầu. Giữ cả hai để duy trì ngưỡng mức độ nghiêm trọng cố định của npm, các biên nhận audit độc lập theo package và kiểm tra baseline OSV.

### Ngoại lệ cảnh báo dependency

`config/quality/dependency-audit-exceptions.json` chứa các cảnh báo mà `audit:deps` và
`check:vuln-ratchet` tạm bỏ qua trong thời gian chưa thể đưa bản sửa vào (`scripts/lib/dependency-audit-exceptions.mjs`).
Một mục nêu rõ một package dưới một phiên bản nhất định, các ID GHSA mà mục đó bao phủ, các dev parent được phép yêu cầu package đó, một `expiresAt`, issue theo dõi và lý do. Một mục chỉ được áp dụng khi:

- mọi bản sao của package thấp hơn bản sửa trong lockfile đó đều là `dev: true` và chỉ được yêu cầu bởi các dev parent được liệt kê (một đường dẫn production sẽ khiến gate thất bại);
- cảnh báo đã được liệt kê và không ở mức nghiêm trọng (một cảnh báo mới hoặc nghiêm trọng vẫn chặn);
- mục đó chưa hết hạn và các bản phát hành mới nhất trong `retireWhenLatest` vẫn chưa phụ thuộc vào major đã được sửa.

Việc thêm hoặc gia hạn một mục là quyết định của chủ sở hữu. Mục hiện tại: `tar` dưới 8.0.0 (#21921).

- **Phát hiện chu trình** — ✅ **ĐÃ HOÀN TẤT** (#15159 G-01/G-02). Nội dung cũ ở đây gọi `check:cycles` là gate "xanh, được chọn lọc" và biện minh cho việc giữ ở trạng thái chặn vì `check:circular-deps` (dpdm) báo cáo 91 chu trình. Màu xanh đó là **màu xanh giả**: `check:cycles` chỉ quét 5 thư mục con (450 tệp), chỉ khớp `import|export … from` tĩnh và loại bỏ mọi chỉ định `@/` và `@omniroute/open-sse/`, nên không thể phát hiện các chu trình dynamic-import + alias chiếm phần lớn repo. Đã sửa: gate hiện duyệt qua `src` + `open-sse` (5023 tệp), thu thập các chỉ định từ TypeScript AST (do đó `import("…")` được tính còn `typeof import("…")` ở vị trí type thì không) và phân giải `paths` của tsconfig. Nó phát hiện **14** chu trình, không phải 0. Vì không thể sửa 14 chu trình có sẵn trong một gate PR, `check:cycles` hiện là một **ratchet** (`--ratchet`, ngưỡng `metrics.cycles.value = 14` trong `quality-baseline.json`, `direction: down`) — chặn mọi _hồi quy_ và số lượng chỉ có thể giảm. CI chạy `npm run check:cycles:ratchet`. Việc giảm dần được thực hiện cùng **A-01**. `check:circular-deps` (dpdm) vẫn mang tính tư vấn như một ý kiến thứ hai rộng hơn.
- **Độ phức tạp** — ✅ **ĐÃ HOÀN TẤT** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): một lượt duyệt ESLint, đếm theo ruleId để các baseline cyclomatic+max-lines và cognitive vẫn độc lập; các `check:complexity` / `check:cognitive-complexity` riêng lẻ vẫn được giữ lại cho `--update` cục bộ.
- **Chống ảo giác `/api`** — ✅ **ĐÃ HOÀN TẤT** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): một bản kiểm kê FS duy nhất của `src/app/api`, openapi-routes + docs-symbols vẫn báo cáo độc lập; các lệnh riêng lẻ vẫn được giữ cho các lần chạy cục bộ.
- **`check:node-runtime` chạy trong 11 job** — ⚠️ **ROI thấp.** Mỗi lần chạy là một runner riêng và việc kiểm tra mất <1 giây; tổng mức tiết kiệm khoảng 10 giây, đổi lại mất một guard rẻ tiền ở mỗi job. Không đáng để xáo trộn.
- **`typecheck:noimplicit:core` trên CI lint** — ✅ **đã xóa khỏi job lint** (trước đây là advisory `continue-on-error`); bề mặt type bị chặn là `typecheck:core` + `check:type-coverage`. Script cục bộ vẫn được giữ lại.

### Bật / quyết định (chính sách của người vận hành)

- `check:openapi-security-tiers` (advisory) — ❌ **Không thể bật một cách sạch sẽ.** Lệnh này thoát với mã 0 nhưng cảnh báo rằng một số route `traffic-inspector` dưới `LOCAL_ONLY_API_PREFIXES` thiếu chú thích `x-loopback-only: true`. Để thực thi, trước tiên cần thêm các chú thích đó vào `openapi.yaml`.
- `typecheck:noimplicit:core` (advisory) — phần lớn đã được ratchet `check:type-coverage` đang chặn thay thế. Hãy chuyển thành ratchet hoặc xóa lượt chạy `tsc` thứ hai dư thừa.
- `test:vitest:ui` (hiện **đang chặn**) — các lỗi có sẵn được loại trừ rõ ràng trong `vitest.config.ts` bằng các chú thích theo dõi `// #8618`; lỗi mới sẽ khiến job thất bại.
- `check:secrets` (gitleaks, ratchet chặn bị đóng băng ở 3 false-positive đã được ghi nhận) — cho phép 3 trường hợp này để đạt 0 hoặc hạ xuống advisory. Có phần trùng lặp với GitHub native secret-scanning + `check:public-creds`.
- `check:pr-evidence` (đang chặn, grep nội dung dạng văn bản trong phần thân PR) — rủi ro false-positive cao; nếu xóa sẽ làm yếu việc thực thi Hard Rule #18, vì vậy đây thực sự là một quyết định chính sách.
- `semgrep` (advisory độc lập) — trùng lặp với CodeQL đối với các nhóm OWASP; hãy kết nối baseline của nó với một ratchet hoặc xóa.

## Tài liệu liên quan

- Chuỗi cung ứng (xuất xứ, SBOM, Trivy, Thẻ điểm): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### cổng chẵn lẻ thiết lập khóa `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, công việc `i18n-ui-coverage`). So sánh bộ khóa lá của mỗi `src/i18n/messages/<locale>.json` với `en.json` và không thành công trên bất kỳ lá nào vắng mặt hoặc bổ sung, bất kể khóa được thêm vào khi nào. Phần giữ chỗ `__MISSING__:` được tính là có mặt (nội dung của chúng là công việc của cổng tỷ lệ). Nó là sự bổ sung tuyệt đối của hai cổng diff-based/percentage : `check-ui-keys-coverage` thực thi 80% sàn cho mỗi ngôn ngữ (43 khóa vắng mặt trong số ~ 13.000 vẫn đọc 99,7%) và `check-new-key-coverage` chỉ đánh giá các khóa mà PR thêm vào `en.json`. Một lô ngôn ngữ được tạo từ `en.json` của ngày nhánh của nó bị cắt và dịch trong nhiều ngày trong khi cơ sở tiếp tục thêm khóa; lô PR không tự thêm khóa, vì vậy cả hai anh em đều giữ im lặng khi lô 1 (#13044) thiếu 43 khóa ở 9 ngôn ngữ và lô 2 (#13660) thiếu 10 phím ở 8 ngôn ngữ (2026-09-15). Sửa màu đỏ bằng `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; một lá `extra` có nghĩa là nguồn đã loại bỏ nó — `sync-ui-keys` loại bỏ nó (`--prune-extra`, mặc định). `--warn` báo cáo mà không bị lỗi. `--catalog=cli` chạy cùng một so sánh với `bin/cli/locales` (`npm run i18n:check-keys:cli`); cả hai bước đều tồn tại trong job `i18n-ui-coverage`. Kiểm tra tuyệt đối chỉ ở chế độ phát hành: một tính năng PR nhìn thấy `SKIP reason=pr-mode` và bản sửa lỗi chạy trong bản làm mới bản phát hành hoặc một đợt dịch, không bao giờ ở tính năng PR; Thay vào đó, một PR thay đổi danh mục ngôn ngữ sẽ được đánh giá dựa trên cơ sở hợp nhất (xem "Hai chế độ" trong công việc `i18n-ui-coverage`).

### `check-new-key-coverage` — cổng i18n khóa mới

Anh chị em của `check-ui-value-drift`. Cái đó bắt được một giá trị tiếng Anh** viết lại** trong khi các bản dịch của nó bị bỏ lại phía sau; cái này bắt được một phím tiếng Anh** đã thêm** trong khi một số địa phương không bao giờ nhận được nó.

`check-ui-keys-coverage` không thể nhìn thấy lớp này: nó thực thi tỷ lệ phần trăm sàn cho mỗi ngôn ngữ và 11 khóa vắng mặt trong số 13.000 ~ để lại mức độ phù hợp ở mức 99,9%. Tỷ lệ phần trăm trên mỗi ngôn ngữ không thể biểu thị "tính năng này được vận chuyển chưa được dịch" — toàn bộ tính năng có thể đến một ngôn ngữ mới mà không có văn bản và không bao giờ di chuyển số.

Sự việc mà nó mã hóa: Giai đoạn 3 của Dàn nhạc Canvas đã dịch 11 khóa của nó trên 42 ngôn ngữ tồn tại vào thời điểm đó. Vài giờ sau, lô ngôn ngữ EU (#13044) đã đưa repo tới 51 ngôn ngữ và chín ngôn ngữ mới (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) chưa bao giờ nhận được chúng. `deepMergeFallback` thay thế tiếng Anh cho một khóa vắng mặt, do đó chế độ lỗi là UI chưa được dịch thay vì UI — thực trống và im lặng theo cấu trúc.

Giống như anh chị em của nó vậy** nhận biết khác biệt** , so sánh tiếng Anh tại cơ sở hợp nhất với cây đang hoạt động, do đó, các khoảng trống tồn tại từ trước vẫn bị đóng băng và cổng không cần di chuyển để bật.

**Điểm đánh dấu `__MISSING__:<english>` không đáp ứng được yêu cầu đó (kể từ ngày 17 tháng 9 năm 2026).** Nó từng là — trì hoãn được ghi lại trong thời gian chạy để sửa — tiếng Anh cho đến khi tám tính năng PRs vào ngày 16 tháng 9 năm 2026 đã thêm 61 khóa và đóng dấu điểm đánh dấu vào tất cả 65 ngôn ngữ thay vì dịch: cổng này chấp nhận mọi ngôn ngữ, không có gì chặn PRs và cổng tỷ lệ dịch thực chặn sau đó không thành công ở mẹo phát hành cho mọi người (pt-BR 3,2 % > 2,5 % + 0,5). Điểm đánh dấu hiện được đánh giá là bản dịch vắng mặt. Chế độ phát hành chỉ kể từ ngày 13-11-2026: một tính năng PR nhìn thấy `SKIP reason=pr-mode` và khi phát hành PR (`BASE_REF=origin/main`), cổng sẽ đánh giá mọi khóa mà chu trình được thêm vào. Sửa màu đỏ trong quá trình làm mới bản phát hành hoặc sóng dịch bằng `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` hoặc tất cả các ngôn ngữ song song với `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, an toàn tách rời, từ chối bắt đầu mà không có `OMNIROUTE_TRANSLATION_*` env). Khóa phải giữ nguyên tiếng Anh (tên product/engine/flag được ghim) thuộc về `scripts/i18n/untranslatable-keys.json`, không bao giờ nằm sau điểm đánh dấu. `vi` cấm hoàn toàn các điểm đánh dấu (`tests/unit/i18n-vi-completeness.test.ts`).

### cổng kiểm tra đỗ `check-vitest-exclusions` —

Một tệp trong danh sách `exclude` của `vitest.config.ts` là một tệp thử nghiệm không chạy và nó có vẻ như được đưa ra cho bất kỳ ai đọc cây. Sáu mươi hai tệp được tích lũy đằng sau nhận xét `// #8618 — pre-existing failure; remove this exclusion when fixed`. Vấn đề #8618 đã bị đóng vào ngày 11 tháng 8 năm 2026 trong khi danh sách mà nó theo dõi tăng từ 45 mục lên 62, mỗi mục mới kế thừa một nhận xét chỉ ra một vấn đề đã chết. Khi danh sách cuối cùng được đo từng tệp (#13204),** 51 trong số 62 cái được truyền qua cây hiện tại mà không thay đổi nguồn** .

Cổng yêu cầu mọi loại trừ phân giải thành tệp thực để (a) đặt tên cho vấn đề theo dõi và (b) xuất hiện trong `config/quality/vitest-exclusions.json` với trạng thái được đo của nó, do đó, việc thêm một loại trừ sẽ là một khác biệt có thể xem lại trong một tệp chuyên dụng thay vì thêm một dòng trong mảng 60 mục nhập. Nó cố tình không chạy lại các bài kiểm tra bị loại trừ — tốn ~ 10 phút và thuộc một công việc định kỳ; hồ sơ hàng tồn kho khi mỗi lần được đo lần cuối.
