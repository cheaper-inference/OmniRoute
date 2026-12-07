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

## Danh mục Gate và hồ sơ thực thi

### Tiếp nhận ứng viên

Các workflow CI và Quality Gates đều phát ra một kết luận ổn định: `Gate / CI` và
`Gate / Quality`. Chính sách tiếp nhận có phiên bản của chúng liệt kê mọi job thượng nguồn
là bắt buộc hoặc mang tính khuyến nghị. Một job bắt buộc áp dụng phải thành công: kết quả
bị thiếu, bị hủy, bị bỏ qua, đang chờ và không xác định không thể thiết lập PASS. Phân loại
chỉ-doc hoặc chỉ-catalog hợp lệ có thể khiến một làn mã không áp dụng; một PR không có mã
thay vào đó phải thực hiện job `test-doc-pinned` (điều kiện `pr-without-code`);
PR nháp không phải là ứng viên được chấp nhận. Nhãn `hotfix` không miễn trừ yêu cầu về
bằng chứng.

Cả hai workflow đều bao phủ các PR vào các nhánh main/release, các lần push lên `main`,
dispatch thủ công và các sự kiện merge-group. Push, dispatch và merge-group chạy toàn bộ
phần lựa chọn. Các lần push lên `release/**` không khởi động chúng (2026-10-18): mỗi thay
đổi đã chạy ma trận trên PR của nó và tổ hợp sau khi merge là nhiệm vụ của Release-Green
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork và merge group sử dụng hosted runner cho
các job vốn sẽ chọn self-hosted runner; phải xác minh đủ năng lực hosted trước khi triển khai.

Một PR thông thường chạy phần lựa chọn nhanh. Các làn `full-code` của chính sách tiếp nhận
(package artifact, Electron smoke, Bun SQLite, ecosystem và protocol clients) chỉ chạy trên
bản nháp hàng đợi Mergify hoặc trong một lần chạy đầy đủ:
`gh workflow run ci.yml --ref <branch>`. Bộ kiểm thử tích hợp (`test-integration`, hai shard)
đã rời các làn đó vào ngày 2026-11-28 và chạy trên mọi PR mã đã sẵn sàng: khi nó chỉ chạy
trong lô omni-queue, một PR làm hỏng kiểm thử tích hợp vẫn xanh riêng lẻ nhưng đỏ trong lô.

Browser E2E (`test-e2e`, chín shard, điều kiện `e2e-surface`) đã rời các làn đó vào ngày
2026-11-29 vì cùng lý do: #21442 thay đổi một modal của dashboard, bỏ qua E2E trong CI
riêng của nó và làm hỏng một đặc tả trong lô omni-queue. Một lần chạy đầy đủ vẫn chạy nó
cho mọi diff có mã không chỉ chứa kiểm thử. Một PR đã sẵn sàng sẽ chạy nó, và `Gate / CI`
sẽ yêu cầu nó, khi diff chạm vào bề mặt E2E; các PR khác bỏ qua nó. Bề mặt này là một đầu
ra của bộ phân loại, `e2eSurface`
(`touchesE2eSurface()` trong `scripts/quality/classify-pr-changes.mjs`), được cả `if` của
job và điều kiện tiếp nhận đọc. Nó đọc những gì PR thay đổi trên đầu tip cơ sở: các tệp của
merge commit mà lần chạy checkout, so với parent đầu tiên của nó
(`scripts/quality/pr-merge-files.mjs`, được truyền cùng với `--e2e-surface-from`). Các cờ
khác đọc `base.sha..head.sha`, và trên một PR đứng sau cơ sở, diff đó cũng liệt kê theo thứ
tự đảo ngược những gì cơ sở đã thay đổi kể từ điểm phân nhánh (#21344, chậm hơn 103 commit:
333 tệp so với 8). Khi không thể đọc danh sách của merge commit, `e2eSurface` là `true`.
Bề mặt này gồm:

- giao diện: miền thay đổi `ui` (`src/app/(dashboard)/**` và
  `src/shared/components/**`), phần còn lại của `src/app/**` nhưng không bao gồm
  `src/app/api/**` và không bao gồm các route handler (các trang bên ngoài dashboard, các
  layout, `globals.css`, các trang lỗi) và bộ kit được vendored `packages/ui-kit/**`, trong
  mỗi trường hợp đều không bao gồm các kiểm thử và tài liệu của chúng;
- các entry mà mọi trang đều đi qua: `src/proxy.ts` và `src/server/authz/**` (pipeline authz
  quyết định quyền truy cập vào mọi trang, bao gồm cả đường dẫn đến `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (việc nâng cấp `next`, `react` hoặc
  `@playwright/test` làm thay đổi ứng dụng hoặc runner của chính bộ kiểm thử),
  `src/i18n/request.ts` và `src/i18n/routeNamespaces.generated.json`, không bao gồm các kiểm
  thử và tài liệu của chúng;
- các tệp của chính bộ kiểm thử: `tests/e2e/**` nhưng không bao gồm các tệp `*.test.*` ở đó
  (`ecosystem`, `protocol-clients` và `system-failover` thuộc các job khác; `testMatch` của
  Playwright là `**/*.spec.ts`, vì vậy những gì được tính là các spec và các module nằm cạnh
  chúng mà chúng import), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` và
  `scripts/dev/run-next-playwright.mjs` (server mà Playwright khởi động).

Cố ý loại ra, để một PR như vậy vẫn đáp ứng các spec E2E trước trong lô omni-queue:

- chỉ riêng `package.json`: các script của nó thường xuyên thay đổi và không làm thay đổi ứng
  dụng (việc nâng cấp dependency cũng thay đổi `package-lock.json`, tệp này được tính);
- `public/**`: các tệp tĩnh mà server phục vụ nguyên trạng;
- `src/i18n/messages/**`: diff chỉ-catalog không phải là mã, nên bản build mà job E2E cần
  không chạy cho nó, và đợt dịch thuộc về bản phát hành;
- các hook và store dùng chung bên ngoài những đường dẫn đó: không có tiền tố đường dẫn nào
  phân định được chúng nếu không có đồ thị import;
- mã backend: `src/app/api/**` và mọi Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) ở nơi khác bên dưới `src/app/**`, chẳng hạn
  `src/app/a2a/route.ts` và `src/app/healthz/route.ts`. Một handler bên dưới
  `src/app/(dashboard)/**` vẫn thuộc miền `ui`.

Các PR phải thực hiện chín shard trước `Gate / CI` do điều kiện này, ngoài các PR tính năng
trên bề mặt:

- PR phát hành vào `main`, ngay khi rời trạng thái nháp: merge commit của nó mang toàn bộ
  chu kỳ;
- các PR đồng bộ ngược (`main` vào `release/vX.Y.Z` tiếp theo) mà merge của chúng mang theo
  một tệp giao diện hoặc một trong các entry nêu trên;
- PR tự động từ `chore/derived-refresh` khi nó thay đổi `config/quality/e2e-timings.json`.

Mỗi receipt JSON xác định SHA đã checkout, lần chạy workflow và attempt.
CLI từ chối trường hợp SHA của checkout không khớp với SHA của sự kiện. Các kiểm thử workflow
ràng buộc việc thuộc chính sách với danh sách `needs` của job kết luận, để một lane mới hoặc
bị loại bỏ không thể âm thầm biến mất. Các receipt bao phủ workflow của chính chúng, không
bao phủ việc phát hành, triển khai hoặc nội bộ của một scanner mang tính khuyến nghị hiện có.
Việc kích hoạt cả hai tên kiểm tra trong các quy tắc nhánh là một thay đổi quản trị riêng;
việc thêm các job này tự nó không bảo vệ một nhánh.

### Hàng đợi merge

> **2026-11-19: hàng đợi hợp nhất Mergify đã ngừng hoạt động** (quyết định của chủ sở hữu). `.mergify.yml` không
> còn định nghĩa hàng đợi và từ chối các lệnh Mergify hợp nhất hoặc viết lại một pull request.
> Các PR phát hành được hợp nhất thủ công theo ruleset của repository "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) cho đến khi omni-queue chạy ở chế độ live, và sau đó
> thông qua omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Cách workflow xử lý các bản nháp Mergify được mô tả bên dưới
> vẫn nằm trong `ci.yml` và `quality.yml`, nhưng không còn bản nháp Mergify nào được mở nữa.

Nhãn `queue` gửi một PR vào hàng đợi Mergify (`.mergify.yml`). Mergify mở một PR nháp trên
một nhánh `mergify/merge-queue/`, CI chạy toàn bộ lựa chọn ở đó, và PR gốc được hợp nhất
khi `Gate / CI`, `Gate / Quality` và `Merge integrity (changelog + generated skills)` đạt.

Sau khi lấy PR ra khỏi hàng đợi, một lần push không phải lúc nào cũng đưa PR vào hàng đợi lại. Hãy bình luận
`@mergifyio queue` trên PR đó.

### Chỉnh sửa tiêu đề/nội dung PR và thay đổi đích

`ci.yml`, `quality.yml` và `api-route-typecheck.yml` lắng nghe sự kiện `pull_request` `edited`
mà GitHub gửi cho hai trường hợp khác nhau:

- **Thay đổi base** (thay đổi đích, như trong mỗi lần đóng băng phát hành). Sự kiện chứa
  `changes.base`. Lần chạy sẽ xác thực head trên base mới giống như một lần `synchronize`,
  trong nhóm đồng thời dùng chung, nên hủy lần chạy cũ trên base trước đó.
- **Chỉnh sửa tiêu đề hoặc nội dung** (`changes.title` hoặc `changes.body`, không có `changes.base`). Các bot thực hiện
  việc này nhiều lần trên mỗi pull request: Mergify ghi tóm tắt hàng đợi vào các bản nháp của mình, CodeRabbit ghi
  tóm tắt của nó, ứng dụng Blacksmith ghi phần chân trang. Lần chạy như vậy nhận một nhóm đồng thời riêng
  (`-metadata-edit-<run_id>`), nên không thể hủy lần chạy thực trên cùng head, và mọi job đều bị bỏ qua, bao gồm cả
  `Merge integrity`. Lần chạy kết thúc với trạng thái `skipped`.

Một sự kiện `edited` không chỉ rõ thay đổi nào sẽ chạy mọi thứ.

Một job bị bỏ qua được đặt tên bằng biểu thức `name:` chưa được đánh giá, vì vậy mỗi job mà một
consumer đọc bằng tên (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) đều có một tên biểu thức. Khi đó job bị bỏ qua của một lần chạy chỉnh sửa
không bao giờ nhận được tên bắt buộc, và check của lần chạy thực vẫn là check mới nhất với tên đó
đối với các quy tắc nhánh, Mergify và omni-queue. Một check bị bỏ qua có tên bắt buộc sẽ được các quy tắc nhánh
đọc là đã đạt và được Mergify đọc là thất bại, điều đã khiến #18961 bị lấy khỏi hàng đợi trong một trường hợp
(2026-11-04). omni-queue không cho phép một lần chạy kết thúc với trạng thái `skipped` thay thế các lần chạy thực
trên head đó ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Hợp đồng này được cố định bởi `tests/unit/ci-mergify-candidate.test.mjs` và
`tests/unit/merge-queue/workflows.test.mjs`.

### Bằng chứng được lưu giữ trong bộ rút gọn chấp nhận

`scripts/quality/validate-release-acceptance.mjs` rút gọn một kế hoạch được cung cấp và các
manifest của kế hoạch đó; nó không xác lập rằng kế hoạch bao phủ toàn bộ pipeline phát hành.
Các báo cáo của nó đặt rõ `releaseAcceptance: false`, ngay cả khi kế hoạch đó là
`VERIFIED`. Workflow `release-acceptance.yml` vẫn sử dụng các fixture mô phỏng, không phải
biên nhận build, package, boot hoặc promotion thực tế.

CLI yêu cầu `--evidence-root` để xác minh bằng chứng được lưu giữ. Các tệp được phân giải
theo dạng `<evidence-root>/<artifact_id>/<member>` và được băm bằng SHA-256. Một bản ghi PASS
không có bằng chứng, một tệp bị thiếu hoặc bị thay đổi, một đường dẫn không an toàn hoặc một symlink sẽ ngăn
việc xác minh. Tệp bị thiếu không tương đương với nhật ký thành công rỗng. Các kiểm tra SHA/run/attempt
hiện có vẫn độc lập: các byte khớp nhau không thể cứu một biên nhận đã cũ. Tính toàn vẹn của tệp không phải là bằng chứng
về tính xác thực của quá trình thực thi hoặc việc promotion artifact.

### Danh mục kiểm kê static scan

Danh mục bí danh npm được version hóa và việc xác định thành viên static-scan nằm trong
`config/quality/gate-manifest.json`. Chạy `npm run check:gate-manifest` để xác thực tên
script và các lệnh chính xác dựa trên `package.json`; việc thêm, xóa và thay đổi lệnh sẽ làm thất bại cả
hook cục bộ lẫn các job phân loại thay đổi trong CI.
Một bí danh không phải là một job workflow, một instance của matrix hoặc một test case: các số lượng này
không được trình bày như những thứ có thể thay thế cho nhau.

Dùng `npm run quality:scan -- --list` hoặc `npm run quality:scan:fast -- --list`
để kiểm tra các bí danh được chọn mà không thực thi chúng. Runner gọi entrypoint npm, vì vậy runtime của nó
(bao gồm Bun khi được cấu hình) vẫn được giữ nguyên.
Manifest ghi nhận các bí danh nằm ngoài những profile đó là được gọi riêng, và các lệnh bảo trì bị cấm
trong các profile scan chỉ đọc.

Các profile này chỉ bao phủ static scan. Chúng không chứng nhận các product test,
coverage, packaging, external check hoặc việc chấp nhận phát hành đầy đủ của một candidate.
Việc workflow được nhận vào sử dụng `config/quality/admission-policy.json` được liên kết và
`scripts/quality/admission-verdict.mjs`. Các profile release-observer vẫn tách biệt;
hãy kiểm tra riêng các check và biên nhận áp dụng cho chúng. Các lệnh static đầy đủ của observer được khai báo trong
`config/quality/release-green-static-profile.json`, bao gồm `audit:deps`, lựa chọn mutation-test
và các kiểm tra bản dịch. Loader xác thực các lệnh npm dựa trên package.json và các khai báo CI/Quality
được mô hình hóa; nó từ chối sự sai lệch thay vì thực thi các token shell dưới dạng đối số. Kết quả SKIP/INCOMPLETE
bắt buộc của scanner không thể xác lập PASS. Profile ghi nhận các loại trừ bên ngoài của nó và không thay thế
coverage được hosted, các test matrix, bằng chứng package hoặc deployment. Danh mục bằng văn bản bên dưới
chỉ là tài liệu tham khảo, không phải bằng chứng rằng một gate thực sự đã chạy.

Các script nằm trong `scripts/check/` (policy gate) và `scripts/quality/` (ratchet engine).
Nguồn sự thật của CI là `.github/workflows/ci.yml`.

### Đường dẫn nhanh cho PR phát hành (`quality.yml`)

`.github/workflows/quality.yml` bổ sung cho CI trên các PR `main/release`, các lần push vào `main`,
dispatch và các nhóm merge. PR sử dụng các kiểm tra nhanh được lọc theo đường dẫn. Bản build trùng lặp
bị vô hiệu hóa vĩnh viễn đã được gỡ bỏ; các bước kiểm tra build/package/boot thực tế vẫn nằm trong CI.
Bộ kiểm thử đơn vị và vitest chỉ chạy trong CI (`Unit Tests (N/16)` và `Vitest`).

| Job                                              | Phạm vi                                                                                                                                                        | Chặn merge     |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | PR tài liệu/code; tham chiếu tài liệu API và docs-all                                                                                                          | Có             |
| `Fast Quality Gates`                             | PR code; các kiểm tra tĩnh mà không có job nào trong ci.yml chạy, các ratchet cho code mới, ratchet TS7, các kiểm thử anh em bị bỏ quên (chỉ mang tính tư vấn) | Có             |
| `Impacted unit tests (TIA shadow)`               | PR code; các kiểm thử đơn vị bị thay đổi tác động, làm bằng chứng cho #8084 (nằm ngoài `Gate / Quality`)                                                       | Không          |
| `Merge integrity (changelog + generated skills)` | PR không ở trạng thái nháp; đồng bộ changelog và skill được tạo tự động                                                                                        | Có, kể cả fork |

#### Báo cáo các kiểm thử anh em bị bỏ quên

`npm run check:forgotten-sibling-tests` chạy dưới dạng một bước mang tính tư vấn của `Fast Quality Gates` và sử dụng lại
trình phân giải import phía sau bản đồ tác động của kiểm thử.
Với mỗi mô-đun production bị thay đổi, lệnh này báo cáo các chuỗi xác định
`changed module/symbol -> static consumer -> candidate sibling test` khi kiểm thử ứng viên
không có trong diff của pull request. Bản tóm tắt Markdown và kết quả JSON được lưu giữ dưới dạng
artifact workflow `forgotten-sibling-tests` để hiệu chỉnh trước khi triển khai cơ chế chặn merge.

Việc tái xuất từ barrel và các import động chỉ là chẩn đoán phân giải; chúng không bao giờ tạo ra
phát hiện chặn merge. Các ngoại lệ đã được xem xét nằm trong
`config/quality/forgotten-sibling-allowlist.json`. Mỗi mục phải nêu consumer và kiểm thử ứng viên,
đưa ra lý do cụ thể, đồng thời liên kết đến một issue hoặc pull request trên GitHub. Các mục sai định dạng sẽ
mặc định bị từ chối. Ngoại lệ không thể vô hiệu hóa một kiểm thử ứng viên đã bị xóa hoặc một diff
thêm `.skip`/`.todo`; việc làm suy yếu assertion và các hình thức che giấu khác vẫn do gate
`check:test-masking`, vốn chặn merge độc lập, phụ trách.

### Job: `lint`

Chạy khi có thay đổi code trong các PR được chấp nhận vào `main` hoặc `release/**`. Chặn merge nếu thất bại.

| Script (`npm run ...`)            | Xác thực                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Chặn                                        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Phiên bản Node.js nằm trong phạm vi được hỗ trợ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Có                                          |
| `check:cycles`                    | Các import vòng tròn trên toàn bộ `src/` + `open-sse/` (dựa trên AST, đã phân giải `paths` trong tsconfig). Chế độ cơ bản thoát với mã 1 bất cứ khi nào tồn tại chu kỳ (cơ chế fail-closed kể từ #15281) và liệt kê các SCC. `check:cycles:ratchet` (được CI chạy) sẽ chặn khi số lượng vượt quá giới hạn `metrics.cycles` trong `quality-baseline.json` — hiện là 14, `direction: down`, nên chỉ có thể giảm (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Có (ratchet)                                |
| `check:boundary`                  | Mức độ liên kết `open-sse → src`: các import duy nhất giữa các tệp từ engine vào ứng dụng (`scripts/quality/measure-boundary.mjs`; danh sách cạnh là backlog khắc phục v4 core/module-split). Chế độ cơ bản = báo cáo mang tính khuyến nghị (giống `quality:boundary`). `check:boundary:ratchet` (được CI chạy, đồng thời nằm trong vòng lặp ratchet fast-gates của `quality.yml`) sẽ chặn khi số lượng vượt quá giới hạn `metrics.boundaryOpenSseToSrc` trong `quality-baseline.json` — được khởi tạo ở mức 771 đã đo được, `direction: down`; `--update` chỉ có thể hạ mức này; tương đối theo base trên các PR (`--base-ref`, xem bên dưới)                                                                                                                                                                                                                                                                                                                                                             | Có (ratchet)                                |
| `check:route-validation:t06`      | Các schema Zod hiện diện trên tất cả các route (chính sách Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Có                                          |
| `check:any-budget:t11`            | Số lượng `@ts-expect-error // any` không vượt quá ngân sách (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Có                                          |
| `check:provider-consistency`      | Mọi provider trong `providers.ts` đều có mục tương ứng trong `providerRegistry.ts` (và ngược lại, trong phạm vi allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Có                                          |
| `check:model-lifecycle`           | Ba bảng định tuyến được duy trì thủ công luôn nhất quán với ảnh chụp vòng đời đã được đưa vào repository (#11503): `FITNESS_TABLE` (`taskFitness.ts`) không chấm điểm id đã ngừng hoạt động nào mà `REGISTRY` có thể định tuyến; mọi đích của `BUILT_IN_ALIASES` đều có trong `REGISTRY` và không có trong ảnh chụp các id đã ngừng hoạt động; mọi id đã ngừng hoạt động vẫn còn trong `REGISTRY` đều được chuyển tiếp hoặc liệt kê trong `allowedRetiredInCatalog`; và không có nguồn hoặc đích nào của `DEFAULT_DEGRADATION_MAP` xuất hiện là đã ngừng hoạt động trong ảnh chụp đó. Điều này không chứng minh rằng một model hiện được upstream đang hoạt động phục vụ. Ngoại tuyến — so sánh với `config/quality/model-lifecycle.json`, được làm mới thủ công bằng `npm run quality:refresh-model-lifecycle` (cần mạng; không được tích hợp vào CI). `allowedRetiredInCatalog` là một ratchet giảm dần: chỉ thêm mục khi có issue theo dõi.                                                             | Có                                          |
| `check:fetch-targets`             | Mọi `fetch("/api/...")` trong `src/` phía client đều phân giải đến một `route.ts` thực                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Có                                          |
| `check:deps`                      | Tất cả dependency có thể cài đặt bằng `npm install` trong mọi `package.json` của repository đều có trong `dependency-allowlist.json`; các package mới không được ghim phiên bản hoặc bị slopsquat sẽ bị gắn cờ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Có                                          |
| `audit:deps`                      | npm audit trên cả năm lockfile độc lập (root, Electron, plugin OpenCode v1/v2 và provider). Các cảnh báo mức độ cao và nghiêm trọng sẽ chặn pull request thay đổi `package.json` hoặc `package-lock.json` của các root đó, cũng như mọi lần chạy không phải PR (Release-Green chạy hằng đêm sẽ mở base-red); các pull request khác sẽ nhận cảnh báo. Các ngoại lệ đã được xem xét và có thời hạn trong `config/quality/dependency-audit-exceptions.json` (dùng chung với `check:vuln-ratchet`) có thể áp dụng cho các cảnh báo không nghiêm trọng đã được liệt kê của package chỉ dành cho môi trường phát triển; xem mục "Các ngoại lệ cảnh báo dependency" bên dưới. Audit bị thiếu hoặc không thành công được xem là CHƯA HOÀN TẤT và sẽ chặn. Hash lockfile và báo cáo theo từng phạm vi được lưu giữ.                                                                                                                                                                                                 | Có                                          |
| `check:lockfile`                  | Tính toàn vẹn của `package-lock.json` — sổ đăng ký https, các hàm băm tính toàn vẹn, không ghi đè máy chủ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Yes                                         |
| `check:licenses`                  | Danh sách cho phép giấy phép SPDX cho các phần phụ thuộc production                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Yes                                         |
| `check:tracked-artifacts`         | Không có tạo tác build / liên kết tượng trưng `node_modules` được commit (cũng chạy trong husky pre-commit; pre-push cố ý thực hiện nhẹ — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes                                         |
| `check:ai-attribution`            | Không có trailer `Co-Authored-By` của AI/bot hoặc chân trang tạo bởi AI trong các commit, tiêu đề hay nội dung PR — Quy tắc nghiêm ngặt #16 (trong vòng lặp fast-gates của `quality.yml` cho PR→`release/**` — đọc payload của sự kiện, không thực hiện gì ngoài PR — và một bước chỉ dành cho PR trong lint của `ci.yml` cho PR→`main`; đồng thời là hook `commit-msg` của husky; cho phép đồng tác giả là con người; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:vitest-exclusions`         | Mọi loại trừ Vitest đều nêu một issue theo dõi và xuất hiện trong `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Yes                                         |
| `check:file-size`                 | Các tệp mã nguồn (`.ts`/`.tsx` trong `src/`, `open-sse/`, `electron/`, `bin/`) phải nằm trong giới hạn `cap` và các tệp kiểm thử (`*.test.ts(x)`) trong giới hạn `testCap`; các tệp được cố định trong `file-size-baseline.json` (`frozen` / `testFrozen`) không được tăng vượt quá kích thước đã ghi nhận                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Yes                                         |
| `check:error-helper`              | Các phản hồi lỗi trong executor/handler sử dụng `buildErrorBody()` / `sanitizeErrorMessage()` (Quy tắc nghiêm ngặt #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Có                                          |
| `check:migration-numbering`       | Tên tệp migration: chuỗi cũ `001`–`241` đã được đóng băng và các tệp mới có dạng `YYYYMMDDHHMMSS_<description>.sql`. So với cơ sở của PR, kiểm tra này từ chối migration bị xóa, migration bị đổi tên mà không có mục tương thích, và migration không đúng thứ tự hoặc đã chỉnh sửa khiến schema cuối cùng không tương đương. Kiểm tra này cũng chạy trong hook pre-commit của husky khi commit đưa một tệp thuộc `src/lib/db/migrations/` vào stage (chỉ kiểm tra tên, trùng lặp và chuỗi đã đóng băng; việc so sánh với cơ sở vẫn được thực hiện trong CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:public-creds`              | Không có OAuth `client_id`/`client_secret` dạng literal hoặc khóa Web của Firebase bên ngoài `publicCreds.ts` (Quy tắc nghiêm ngặt #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Có                                          |
| `check:db-rules`                  | Không có SQL thô bên ngoài các module `src/lib/db/`; không import qua barrel từ `localDb.ts` (Quy tắc nghiêm ngặt #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Có                                          |
| `check:known-symbols`             | Các executor của provider, chiến lược định tuyến và translator được đăng ký trong các bảng dispatch phải khớp với các tệp trên đĩa — không có symbol mồ côi hoặc chưa được khai báo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Có                                          |
| `check:route-guard-membership`    | Mọi route khởi chạy một tiến trình con đều được phân loại bằng `isLocalOnlyPath()` (Quy tắc nghiêm ngặt #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Có                                          |
| `check:test-discovery`            | Mọi tệp `*.test.ts` / `*.spec.ts` trong kho lưu trữ đều được ít nhất một bộ chạy kiểm thử thu thập (cơ chế ratchet: danh sách mồ côi trong `test-discovery-baseline.json` chỉ có thể thu hẹp)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Có                                          |
| `check:test-tla-order`            | Không có tệp `node:test` nào trong `tests/unit` đăng ký một kiểm thử, chạm đến `await` cấp cao nhất, rồi đăng ký thêm kiểm thử (#18045; cơ chế ratchet: `test-tla-order-allowlist.json` chỉ có thể thu hẹp)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Có                                          |
| `check:agent-skills-sync`         | Các tạo tác agent-skills được tạo khớp với danh mục nguồn (không có sai lệch). Chế độ phát hành kiểm tra mọi kỹ năng; một PR tính năng (chế độ `pr`) chỉ kiểm tra những kỹ năng có văn bản được tạo mà PR đó chỉnh sửa — xem [Các tệp được tạo và các baseline dẫn xuất](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | Logo/tài sản của provider có mục nguồn gốc được ghi nhận                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lint:json`                       | Các tệp cấu hình JSON được phân tích cú pháp và đáp ứng các quy tắc lint của kho lưu trữ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `typecheck:core`                  | Biên dịch TypeScript không có lỗi (chỉ các cảnh báo mang tính tham khảo)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Có                                          |
| `typecheck:noimplicit:core`       | `noImplicitAny` nghiêm ngặt — định hướng cho tương lai; nhiều vị trí gọi đã tồn tại vẫn cần được chú thích                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Khuyến nghị** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` giới hạn trong `src/app/(dashboard)/**` (#7033) — allowlist 27 tệp được tuyển chọn của `typecheck:core` không bao gồm bất kỳ TSX dashboard nào, và `next build` cũng không bao giờ kiểm tra kiểu cho chúng (`next.config.mjs` đặt `ignoreBuildErrors: true`), vì vậy các hồi quy định danh mồ côi ở đó (#6625/#6909) không xuất hiện trong CI. So sánh các khác biệt với đường cơ sở số lượng lỗi cố định theo từng tệp/mã TS (`config/quality/dashboard-typecheck-baseline.json`, cùng mẫu thực thi lỗi thời như `check:known-symbols`) — chỉ các lỗi MỚI vượt quá số lượng trong đường cơ sở mới làm cổng kiểm tra thất bại; giảm dần bằng `--update` khi một lỗi đã tồn tại được sửa.                                                                                                                                                                                                                                                                                                             | Có                                          |
| `check:build-typecheck`           | Kiểm tra kiểu production trên toàn bộ ứng dụng qua `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), là phạm vi mà allowlist 27 tệp của `typecheck:core` và cổng dashboard không bao phủ. So sánh các khác biệt với `config/quality/build-typecheck-baseline.json`; số lượng theo từng cặp (tệp, mã) mới hoặc tăng sẽ làm kiểm tra thất bại, số lượng giảm yêu cầu bạn giảm dần đường cơ sở. `--update` từ chối chạy khi lần chạy chứa một cặp mới hoặc tăng, trừ khi truyền `--force-regressions`, và từ chối một tệp mới bị tắt kiểm tra trừ khi truyền `--force-nocheck`, vì vậy việc mở rộng đường cơ sở để đạt trạng thái xanh và cấp quyền tắt vĩnh viễn là hai hành động có chủ đích riêng biệt. Một `--force` đơn lẻ sẽ bị từ chối. Đồng thời quét phạm vi build để tìm `@ts-nocheck` theo `config/quality/ts-nocheck-baseline.json`, vì một tệp sử dụng nó sẽ không báo bất kỳ chẩn đoán nào và nếu không sẽ không hiển thị trong mọi cổng kiểm tra. | Có                                          |

#### Hai chương trình typecheck cho các kết quả khác nhau

`typecheck:core` và `check:build-typecheck` biên dịch các chương trình khác nhau với
các tùy chọn khác nhau, và cùng một tệp có thể không có lỗi ở chương trình này nhưng
lại đầy lỗi ở chương trình kia.

`tsconfig.build.json` đặt `"strict": false`, vì vậy `noImplicitAny` bị tắt. Cấu hình
core biên dịch allowlist 27 tệp được tuyển chọn với các tùy chọn nghiêm ngặt hơn và
theo dõi đồ thị import của từng mục, vì vậy các tệp không bao giờ xuất hiện trong
chương trình build vẫn được kiểm tra ở đó.

Hệ quả này rất quan trọng khi đánh giá một tệp đã được định kiểu hay chưa: **không có
chẩn đoán nào dưới `check:build-typecheck` không có nghĩa là không có lỗi nào**. Loại
bỏ `@ts-nocheck` khỏi 26 tệp cho thấy 23 tệp trong số đó không có lỗi trong chương
trình build; mười sáu tệp trong số đó lại phát sinh khoảng 120 lỗi implicit-any trong
chương trình nghiêm ngặt. Hãy kiểm tra cả hai trước khi kết luận một tệp không có lỗi.

### Job: `quality-gate`

Chạy sau `lint` (đọc báo cáo ESLint của job lint), song song với các shard unit và
`test-coverage`: job này không chờ coverage. Chặn merge khi thất bại.

| Script                       | Xác thực                                                                                                                                                                               | Chặn                    |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | Phát ra `quality-metrics.json` (số lượng cảnh báo/lỗi ESLint từ báo cáo của tác vụ lint, độ bao phủ OpenAPI và i18n UI; không có báo cáo độ bao phủ trong tác vụ này)                  | Có (phía trước ratchet) |
| `quality:ratchet`            | Mỗi chỉ số trong `quality-baseline.json` ngoại trừ `coverage.*` không bị suy giảm (`--allow-missing --except coverage.`; số cảnh báo ESLint ≤ baseline)                                | Có                      |
| `check:duplication`          | Mức độ trùng lặp mã (jscpd@4) không vượt quá baseline trong `quality-baseline.json`                                                                                                    | Có                      |
| `check:complexity`           | Độ phức tạp cyclomatic ở cấp tệp không vượt quá giới hạn (ESLint core `complexity` + `max-lines-per-function`)                                                                         | Có                      |
| `check:cognitive-complexity` | Ratchet độ phức tạp nhận thức (`eslint-plugin-sonarjs`) — một lượt chạy ESLint riêng; CI chạy cả hai được hợp nhất thành một bước `check:complexity-ratchets` duy nhất                 | Có                      |
| `check:dead-code`            | Ratchet các export / tệp không được sử dụng (knip) không suy giảm so với baseline                                                                                                      | Có                      |
| `check:compression-budget`   | Ngân sách benchmark nén — mức sàn tiết kiệm token theo từng engine không được suy giảm                                                                                                 | Có                      |
| `check:type-coverage`        | Ratchet phần trăm kiểu ( `type-coverage`) không suy giảm; phần lớn thay thế `typecheck:noimplicit:core`                                                                                | Có                      |
| `check:codeql-ratchet`       | Số lượng cảnh báo CodeQL đang mở không suy giảm (đọc qua `gh api`; bỏ qua an toàn khi không có token) — chu kỳ làm mới và trình kích hoạt thủ công: xem phần "Ratchet CodeQL" bên dưới | Có                      |
| `check:type-scale-ratchet`   | Thang tỷ lệ kiểu của Kit: chỉ các kích thước dưới 12 px và `font-bold` trong `src/` mới được giảm (`typeScaleSubFloorSizes`, `typeScaleFontBold`); cũng có trong hook pre-commit       | Có                      |

#### Ratchet độ bao phủ chạy trong `test-coverage`

Các chỉ số `coverage.*` của `quality-baseline.json` không được đánh giá trong `quality-gate`. Tác vụ
`test-coverage` ("Độ bao phủ") tự đánh giá chúng, ngay sau bước xây dựng báo cáo đã hợp nhất
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` giữ lại các chỉ số có tên bắt đầu bằng tiền tố, `--except <prefix>`
  giữ lại mọi chỉ số khác (`scripts/quality/lib/metric-filter.mjs`). Với `--only coverage.`
  bộ thu thập chỉ đọc bản tóm tắt độ bao phủ và không đọc gì khác: không duyệt ESLint và không có
  tạo tác lint, vì vậy `test-coverage` không phụ thuộc vào `lint`.
- Lần chạy trong `test-coverage` là nghiêm ngặt: không có `--allow-missing`, do đó nếu một chỉ số
  `coverage.*` của baseline không có trong báo cáo thì tác vụ sẽ thất bại. Bộ lọc không chọn được chỉ số
  baseline nào (tiền tố bị gõ sai) sẽ thoát với mã 2 thay vì vượt qua với không chỉ số nào.
- Mọi chỉ số của baseline được đánh giá bởi chính xác một trong hai tác vụ;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` đọc baseline và `ci.yml`, sau đó
  thất bại khi hai phần giao nhau hoặc bỏ sót một chỉ số.

Lý do tách: trước đây `quality-gate` phải chờ `test-coverage` chỉ để đọc tóm tắt độ bao phủ, khiến
toàn bộ tác vụ nằm ở cuối đường găng CI, và `--allow-missing` biến báo cáo độ bao phủ bị thiếu thành
một ratchet độ bao phủ bị bỏ qua. Các ratchet xác định hiện chạy bất kể điều gì xảy ra với các shard
unit hoặc tác vụ độ bao phủ. Một hồi quy về độ bao phủ sẽ làm tác vụ `test-coverage` thất bại (kiểm tra
"Độ bao phủ"), không còn là "Ratchet chất lượng".

#### Độ bao phủ unit: hợp nhất theo từng shard

Mỗi shard `test-unit` gộp độ bao phủ V8 thô của riêng mình, còn `test-coverage` gộp 16
kết quả thành báo cáo dùng để quyết định. Trên mọi sự kiện (pull request, push, ứng viên
omni-queue, `merge_group`, dispatch):

- mỗi shard chạy bộ kiểm thử với độ bao phủ V8 thô, niêm phong nó (`prepare-v8-coverage.mjs pack`),
  gộp tạo tác đã niêm phong thành một bản tổng hợp từng phần (`prepare-v8-coverage.mjs merge-shard`,
  với bước tiếp nhận, xác minh và gộp mà `prepare` sử dụng) rồi tải lên dưới tên
  `coverage-partial-<attempt>-<shard>`. Phần này chứa manifest thô đã niêm phong mà nó được gộp từ đó
  (`pack-manifest.json`, từng byte một). Shard thành công không tải lên gì khác; shard thất bại
  vẫn tải các tệp thô của nó lên dưới tên `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` chọn trình tạo của từng shard bằng `select-v8-coverage.mjs <receipt> 16
partial` (lần thử mới nhất của shard, đã thành công, với các bước đóng gói, gộp và tải lên hoàn tất:
  quy tắc mà các tạo tác thô đã tuân theo, theo chính sách biên nhận riêng
  `v8-shard-partial-provenance-v1`), tải xuống 16 phần này theo ID tạo tác, gộp chúng
  (`prepare-v8-coverage.mjs combine`) và kết xuất báo cáo c8 với các ngưỡng cùng ratchet độ bao phủ
  ở trên.

Nó thất bại theo hướng đóng an toàn. `combine` dừng job trước khi c8 chạy khi một partial bị thiếu, thuộc về attempt, run hoặc candidate khác, đã bị thay đổi (hash đã đóng gói hoặc hash thô của nó), là một artifact thô dưới tên của partial, không phải partial được receipt chọn, được hợp nhất dưới một thư mục gốc checkout khác với các partial còn lại, hoặc khai báo các đầu vào thô, byte hay nguồn candidate khác với manifest đã niêm phong mà nó chứa. `prepare` và `merge-shard` từ chối một partial dưới tên của artifact thô, và mọi shard được kỳ vọng đều phải mang coverage đã instrument. Việc kiểm tra manifest đã niêm phong có tính khai báo: nó chứng minh rằng partial và manifest mà partial chứa khớp nhau, chứ không chứng minh partial được tạo từ các tệp thô đó, vì vậy một partial bị giả mạo rồi niêm phong lại với manifest khớp vẫn vượt qua, giống như một artifact thô bị giả mạo trước đây. `tests/unit/build/v8-shard-partials.test.mjs` và
`tests/unit/build/v8-partial-selection.test.mjs` cố định các trường hợp từ chối;
`tests/unit/build/ci-coverage-per-shard.test.mjs` cố định workflow và chạy các bước của nó từ đầu đến cuối.

Đo trên các lần chạy thực tế (46251359087 và 46277472990): một partial có dung lượng 25–29 MB, trong khi artifact thô của shard có dung lượng 2.6–2.8 GB. Một shard chạy lâu hơn 40–70 giây: `merge-shard` mất 55–90 giây, còn thao tác tải lên dữ liệu thô mà nó thay thế mất 15–26 giây. Shard chậm nhất được đo khi có merge bên trong mất 27,8 phút, thấp hơn khoảng 7 phút so với giới hạn 35 phút của `test-unit` (trong mọi event). Bước merge có hai giới hạn, vì vậy một merge bị treo sẽ làm bước thất bại nhưng shard vẫn giữ các tệp thô: lệnh chạy dưới `timeout --kill-after=30s 300` bên trong shell của job, còn `timeout-minutes` 6 phút của bước vẫn là cơ chế dự phòng của agent runner. Chỉ riêng giới hạn của agent đã không kích hoạt khi shard 3 của candidate b156 bị treo (job 142010779551, bị hủy khi đạt giới hạn job 30 phút sau đó). Heap của nó là 2048 MB cho mỗi isolate V8: luồng chính và tối đa 4 luồng xác minh vẫn nằm trong mức 16 GB của runner, trong khi trước đây cho phép mỗi luồng 8192 MB, tương đương 40 GB. Thời gian được hoàn lại trong `test-coverage`: bước này không còn tải xuống các artifact thô (126–259 giây; 211 MB partial thay vì 21.8 GB), không còn giải phóng dung lượng đĩa của runner trước đó (52–147 giây; một runner được lưu trữ có 87 GB trống trước khi bước đó chạy), và không còn thực hiện phép gộp dữ liệu thô, vốn khiến Merge + report + gate mất 711–764 giây; `combine` mất 26–29 giây.

**Một thay đổi trong các con số.** Phép gộp theo từng shard khớp với phép gộp đầy đủ của mọi đầu vào thô về số lần thực thi tại mọi offset của mọi hàm (đã so sánh 87.079 hàm trong lần chạy đó, không hàm nào có số đếm khác), và tương tự đối với statements, lines và functions, vốn giống hệt nhau. Nó không khớp về cách các range liền kề được lồng vào nhau: thư viện merge nối các range liền kề có cùng số đếm ở mỗi bước, vì vậy việc lồng phụ thuộc vào thứ tự các mẫu gặp nhau, còn c8 đếm một branch cho mỗi range. Trong lần chạy đó, phép gộp theo từng shard đếm nhiều hơn 1.360 branch được bao phủ và tổng cộng nhiều hơn 1.359 branch: 84,86% trở thành 84,93% (+0,07 điểm). Đây là một thay đổi một lần của phương pháp, không phải nhiễu: việc sắp xếp lại cùng các đầu vào của phép gộp đầy đủ làm số branch thay đổi tối đa 5 trên 10.838 trong một mẫu gồm 159 tệp thô. Coverage ratchet không thay đổi vì việc này: `coverage.branches` (baseline 65.08, hướng tăng) chỉ thất bại khi có sụt giảm, còn `--require-tighten` chỉ mang tính khuyến nghị trong khi `_policy.requireTighten` là `false` (giai đoạn velocity). Baseline được release đo lại, không phải thay đổi này.

**Cách quyết định chuyển đổi.** Trước khi chuyển đổi, phép merge theo từng shard chạy ở chế độ shadow trên các pull request, song song với phép gộp đầy đủ, và `scripts/ci/compare-v8-coverage-shadow.mjs` so sánh hai kết quả (artifact `coverage-shadow-compare`, được giữ trong 14 ngày). Trường `acceptable` của nó cũng yêu cầu tổng branch nằm trong mức nhiễu do thứ tự đã đo (0,05% của giá trị tham chiếu), nhưng sự khác biệt về lồng range ở trên vượt quá mức đó theo cách tất yếu, nên tiêu chí để chuyển đổi là `equivalent`: cùng đầu vào, script, hàm và source map, cùng số đếm tại mọi offset, còn statements, lines và functions thì giống hệt nhau. Phép gộp đầy đủ
(`prepare`, được `select-v8-coverage.mjs` tiếp tục phục vụ khi không chỉ rõ kind) và phép so sánh vẫn được giữ lại để dùng cục bộ: gộp cùng các artifact thô đã niêm phong theo cả hai cách rồi so sánh.

**Giới hạn đã biết.** Một partial không chứa bằng chứng về transform, vì vậy `combine` không thể chiếu bố cục của một shard đối với một source sang shard khác: ngay từ đầu nó từ chối các partial được merge dưới các thư mục gốc checkout khác nhau (`partial-checkout-roots-differ`). Các runner được lưu trữ checkout dưới cùng một đường dẫn, nên các shard ở đó không bao giờ khác nhau. Biến repository gửi các shard test của một pull request đến các slot tự lưu trữ (đã tắt từ 2026-10-28) chạy chúng dưới các đường dẫn khác nhau: khi bật, job Coverage của mọi pull request như vậy sẽ thất bại với lỗi từ chối đó cho đến khi partial chứa bằng chứng này (`docs/ops/RUNNER_BOX.md`).

Có một trường hợp được biết là làm thay đổi số lần thực thi: một mẫu ở cấp hàm (không có chi tiết block) chứa một số đếm. V8 chỉ báo cáo các hàm không có chi tiết block khi chúng chưa từng chạy, và không có mẫu nào trong 171 nghìn mẫu hàm thực tế chứa số đếm; phép merge tăng dần sẽ giữ số đếm của hai mẫu đầu tiên như vậy, vì thế kết quả sẽ phụ thuộc vào việc mẫu nào gặp nhau trước.

### Job: `quality-extended`

Job hỗn hợp, không có `continue-on-error` ở cấp job: một bước truyền `--ratchet` sẽ làm job thất bại khi có hồi quy được đo so với `quality-baseline.json`. Chỉ `check:circular-deps` và bước cài đặt scanner là mang tính khuyến nghị (`continue-on-error: true` ở cấp bước). Các scanner bên ngoài được cài đặt qua `gh release download`; `check:secrets` tự bỏ qua (exit 0) khi thiếu gitleaks, trong khi `check:vuln-ratchet`, `check:workflows` và `check:openapi-breaking` thất bại theo hướng đóng an toàn khi thiếu phép đo.

| Script                   | Validates                                                                                                                                                                                                                                 | Blocking                                            |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `check:circular-deps`    | Không có dependency vòng (dpdm)                                                                                                                                                                                                           | **Khuyến nghị**                                     |
| `check:bundle-size`      | Kích thước bundle không vượt quá giới hạn; kích thước không thể đo được cũng khiến kiểm tra thất bại                                                                                                                                      | **Chặn với --ratchet**                              |
| `check:secrets`          | Quét secret (gitleaks) — bỏ qua nếu tệp nhị phân không tồn tại                                                                                                                                                                            | **Chặn với --ratchet**                              |
| `check:vuln-ratchet`     | Các lỗ hổng dependency (osv-scanner) không bị thoái lui — `--ratchet` khiến kiểm tra thất bại với trạng thái INCOMPLETE (mã thoát 2) nếu chưa được đo                                                                                     | **Chặn với --ratchet**                              |
| `check:workflows`        | Kiểm tra lint workflow (actionlint + zizmor); scanner bị thiếu/bị hỏng, báo cáo không hợp lệ hoặc thiếu baseline ratchet sẽ thất bại với trạng thái INCOMPLETE. Các phát hiện hợp lệ tuân theo chính sách strict/advisory/ratchet đã chọn | Bắt buộc thực thi; ratchet của zizmor chặn trong CI |
| `check:openapi-breaking` | Contract API công khai dựa trên các commit sự kiện đã ghim (merge-base của PR, commit trước đó khi push, base của merge-group; checkout theo lịch/thủ công lấy parent đầu tiên); phép đo bắt buộc sẽ thất bại an toàn                     | **Chặn với --ratchet**                              |

### Job: `docs-sync-strict`

Chạy cho các thay đổi về tài liệu hoặc mã nguồn trong các PR được chấp nhận vào `main` hoặc `release/**`. Chặn việc merge khi thất bại.  
Job `docs-gates` trong `quality.yml` cũng chạy `check:docs-all` cho các thay đổi đó.

| Script                         | Validates                                                                                                                                                                              | Blocking                           |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check:docs-all`               | Meta-gate chạy tuần tự 6 sub-gate bên dưới                                                                                                                                             | Có                                 |
| ↳ `check:docs-sync`            | Tính nhất quán phiên bản của CHANGELOG và OpenAPI, các bản mirror `llm.txt` strict khi PR chỉnh sửa thư mục gốc, và kiểm tra mirror đầy đủ trong chế độ release                        | Có                                 |
| ↳ `check:docs-counts`          | Các số liệu trong phần văn bản (số lượng provider, số lượng migration, v.v.). Hai chế độ: `pr` trên các PR tính năng, `release` ở những nơi khác — xem "Giá trị dẫn xuất" bên dưới     | Có                                 |
| ↳ `check:env-doc-sync`         | Mọi biến môi trường trong `.env.example` đều được ghi lại trong một bảng tài liệu và ngược lại                                                                                         | Có                                 |
| ↳ `check:deprecated-versions`  | Gắn cờ các phiên bản được quy rõ là của OmniRoute (3.6.x và cũ hơn). Bỏ qua ngày tháng.                                                                                                | Chỉ với `--strict`                 |
| ↳ `check:doc-links`            | Các liên kết markdown nội bộ trong tài liệu trỏ đến các tệp thực (`[text]`/`(path)`)                                                                                                   | Có                                 |
| ↳ `check:fabricated-docs`      | Các route, biến môi trường, lệnh CLI, tên hook và đường dẫn tệp được trích dẫn trong tài liệu phải tồn tại trong codebase. Gate cứng với `--strict`; thất bại mềm nếu không có cờ này. | Có (thông qua `--strict` trong CI) |
| `check:cli-i18n`               | Các key `t()` của CLI tồn tại trong `bin/cli/locales/en.json` (cả hai chế độ); tính tương đồng của pt-BR / zh-CN / zh-TW với `en.json` chỉ trong chế độ release                        | Có                                 |
| `check:openapi-coverage`       | Đặc tả OpenAPI bao phủ ít nhất một ngưỡng sàn đã áp dụng ratchet của các route thực tế                                                                                                 | Có                                 |
| `check:openapi-security-tiers` | Các chú thích security tier trong `openapi.yaml` nhất quán với các phân loại của `routeGuard.ts`                                                                                       | **Khuyến nghị**                    |
| `check:openapi-routes`         | Mọi path trong `openapi.yaml` đều phân giải đến một `route.ts` thực (chống hallucination)                                                                                              | Có                                 |
| `check:docs-symbols`           | Mọi tham chiếu `/api/...` trong `docs/**/*.md` đều phân giải đến một `route.ts` thực (chống hallucination)                                                                             | Có                                 |
| `i18n translation drift`       | Các mirror trong `docs/i18n/**` so với `.i18n-state.json` — khuyến nghị trên PR (mirror được làm mới bởi translation wave), strict khi push và chạy hằng đêm                           | **Khuyến nghị** trên PRs           |

#### Translation mirrors là các tệp dẫn xuất (chế độ PR so với chế độ release)

Làn sóng dịch (`docs/i18n-*` / `chore/i18n-*`, bao gồm
`i18n-mirror-refresh.yml` được lập lịch) và quá trình làm mới bản phát hành sẽ viết lại các bản
sao đã dịch và `.i18n-state.json`.
Các PR tính năng thay đổi `llm.txt` ở thư mục gốc cũng commit các bản sao cơ học của tệp này. Các cổng kiểm tra bản sao
xác định chế độ thông qua `scripts/check/lib/gateMode.mjs` theo thứ tự: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, sau đó là sự kiện Actions. Các lần chạy cục bộ mặc định dùng `release`.

- `check:docs-sync` chạy mọi kiểm tra ở chế độ release. Chế độ PR kiểm tra các phiên bản trong package.json/OpenAPI,
  tiêu đề CHANGELOG ở thư mục gốc và các tài liệu đã bị thay thế. Một nhánh head được khai báo là người viết bản dịch trong `config/quality/derived-paths/*.json` sẽ chạy nghiêm ngặt cả hai kiểm tra bản sao. Một PR chỉnh sửa
  `llm.txt` hoặc các bản sao của nó sẽ chạy kiểm tra nghiêm ngặt `llm.txt`, còn PR chỉnh sửa các bản sao CHANGELOG đã dịch sẽ chạy kiểm tra CHANGELOG nghiêm ngặt. Cả hai job tài liệu đều sử dụng parent đầu tiên của
  merge commit PR trong Actions làm cơ sở khác biệt. Khi một PR thay đổi `llm.txt` ở thư mục gốc, hãy chạy
  `node scripts/i18n/sync-llm-mirrors.mjs` và commit đầu ra cùng với thay đổi ở thư mục gốc. Với các
  PR khác, kiểm tra tính nhất quán cho phép sai lệch `llm.txt` kế thừa khi mọi bản sao đều tồn tại,
  vẫn giữ dấu phân cách `---` và chứa phần nội dung ở thư mục gốc hoặc phần nội dung được đa số bản sao chia sẻ.
- `check:pr-derived-paths` cho phép các bản sao cơ học này cùng với thay đổi `llm.txt` ở thư mục gốc khi
  các bản sao đã commit khớp với đầu ra của trình sao chép từ các phiên bản cơ sở, bao gồm cả tiêu đề locale
  của chúng. Các bản dịch khác tuân theo các quy tắc nhóm dẫn xuất hiện có.
- Hook pre-commit chạy `check-docs-sync.mjs --mode=pr` vì một lần chạy cục bộ thông thường mặc định dùng
  chế độ release, trong đó một bản sao cũ kế thừa từ cơ sở có thể chặn mọi commit tiếp theo
  cho đến khi làn sóng dịch chạy. Quy tắc tương tự áp dụng cho mọi cổng nhận biết chế độ được chạy bởi hook Husky,
  trong đó hook truyền `--mode=pr` và các lần chạy ở chế độ release cung cấp kết quả nghiêm ngặt.
- Các bài kiểm thử đơn vị nội dung bản sao (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — chế độ release xác nhận mọi locale. Chế độ PR chỉ xác nhận các bản sao
  hiện khớp với nguồn tiếng Anh theo `.i18n-state.json` (hash toàn tệp hoặc hash phần được ghi nhận
  của phần mà bài kiểm thử cố định) và bỏ qua các bản sao cũ kèm lý do. Các kiểm tra nguồn gốc
  `target_hash` chạy cho mọi locale ở cả hai chế độ. Tính mới được xác định theo từng phần `## `,
  đơn vị `run-translation.mjs` tính hash; một phần dài (bản kiểm kê cổng của tệp này chiếm khoảng một nửa)
  có nghĩa là bất kỳ chỉnh sửa nào trong phần đó cũng khiến các bản sao tương ứng trở nên cũ,
  và các xác nhận ở chế độ PR sẽ bỏ qua chúng cho đến làn sóng tiếp theo. Một anchor mà nguồn tiếng Anh không còn chứa
  sẽ quay về so sánh toàn tệp.
- `i18n translation drift` — mang tính khuyến nghị trên PR, nghiêm ngặt khi push, chạy hằng đêm và khi cắt
  bản phát hành, để một bản sao cũ không thể được phát hành.

`scripts/i18n/sync-llm-mirrors.mjs` (cũng được export dưới dạng `syncLlmMirrors()`, với `--dry-run`)
viết lại các bản sao `llm.txt` trong PR thay đổi nguồn của chúng. Quá trình làm mới bản phát hành,
làn sóng dịch và `i18n-mirror-refresh.yml` được lập lịch cũng chạy lệnh này. Quá trình làm mới theo lịch
phát hiện sai lệch kế thừa bằng một lần chạy thử và đồng bộ các bản sao trước `check:docs-all`.

Mười hai SVG README bên dưới `docs/diagrams/` được tạo tự động (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` tạo lại toàn bộ). Mỗi tệp có một bài kiểm thử đơn vị so sánh từng byte
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) sẽ thất bại khi tệp đã commit cũ ở chế độ release;
trong một PR, `check:generated-artifacts` đánh giá một SVG mà PR chỉnh sửa, còn sai lệch của cơ sở được để cho quá trình
làm mới bản phát hành xử lý (xem [Các tệp được tạo và các đường cơ sở dẫn xuất được ghi tại thời điểm phát hành](#generated-files-and-derived-baselines-written-at-release)) — và `check:docs-counts` đọc các số chuẩn từ các nút `<text>` của chúng — đó là lý do bước
chuyển sang outline giữ mọi chuỗi đã outline trong tệp dưới dạng `<text>` vô hình. Kiểm tra số chuẩn SVG đọc
các tệp được liệt kê trong `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, cùng với `public/images/tier-flow-dark.svg` và `tier-flow-light.svg`;
các thông tin về free-forever, catalog-entry, recurring-pool và scoring-factors cũng đọc
`promise-pillars.svg`, `free-tier-budget.svg` và `strategies-grid.svg`. Các số liệu mà những
trình tạo này vẽ (tổng số provider, công cụ MCP, chiến lược định tuyến, provider free-forever, …) đến
từ ảnh chụp dữ kiện `docs/reference/derived-facts.json` thông qua `scripts/docs/readmeFacts.mjs`,
không phải từ các giá trị literal, vì vậy việc tạo lại một sơ đồ trên bất kỳ nhánh nào cũng tái tạo
được tệp đã commit. `free-tier-budget.svg` lấy các hàng của nó từ cùng ảnh chụp (`code.freeTierBudget`, phần tóm tắt
catalog mà bộ thăm dò dữ kiện ghi nhận), vì vậy thay đổi đối với `FREE_MODEL_BUDGETS` sẽ đến thẻ
ở lần làm mới tiếp theo thay vì khiến CI chuyển sang đỏ.

### Các giá trị dẫn xuất: chế độ cổng `pr` và `release`

Một PR tính năng không bao giờ ghi một giá trị phụ thuộc vào trạng thái của cơ sở: số lượng provider, migration,
công cụ MCP và chiến lược, các số liệu SVG README, ảnh chụp dữ kiện. Một bước sẽ tính toán lại toàn bộ
chúng, `npm run release:refresh-derived`, được chạy bởi bản phát hành và PR làm mới dữ liệu dẫn xuất
hằng đêm. Vì vậy, **giữa các bản phát hành, cơ sở chậm hơn mã đang hoạt động theo đúng thiết kế**,
và một cổng hoặc bài kiểm thử so sánh cây mã với mã đang hoạt động sẽ đỏ trên mọi PR sau khi một nhánh
anh em thêm một provider. Do đó, các cổng đánh giá giá trị dẫn xuất chạy ở một trong hai chế độ,
được xác định bởi `scripts/check/lib/gateMode.mjs` (khớp đầu tiên được ưu tiên):

1. `--mode=pr|release` trên dòng lệnh;
2. biến môi trường `OMNIROUTE_GATE_MODE` (`pr` hoặc `release`);
3. tự động, từ sự kiện GitHub Actions: một `pull_request` có head không phải `release/v*`,
   một `merge_group`, hoặc một lần push tới `omni-queue/**` → `pr`; mọi trường hợp khác (push, schedule,
   dispatch, PR phát hành `release/v* → main`, mọi lần chạy cục bộ) → `release`.

`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) thất bại như thế nào trong từng chế độ:

| Chế độ    | Thất bại                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Cần dữ kiện trực tiếp |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Mọi kiểm tra, so sánh bằng tuyệt đối với các dữ kiện được thu thập từ cây thư mục (hành vi mà gate luôn có): số lượng, phiên bản, mức sàn độ bao phủ hoặc số SVG lỗi thời đều là sai lệch STRICT                                                                                                                                                                                                                                                                                | Có                    |
| `pr`      | Chỉ những gì thay đổi đã thực hiện, được so sánh với base của PR bằng cùng các bộ trích xuất khai báo: (1) một giá trị được quản lý không tồn tại trong base đối với kiểm tra và tệp đó ("PR đã chỉnh sửa một số được quản lý — hãy khôi phục dòng này về văn bản trong base"); (2) một khai báo bắt buộc mà base có nhưng head đã làm mất. Các bất biến nội dung không cần dữ kiện vẫn chạy như trong chế độ release; các kiểm tra chỉ dành cho release được liệt kê và bỏ qua | Không                 |

Các tệp hướng dẫn agent hoàn toàn **không** chứa bất kỳ số lượng dẫn xuất nào: `AGENTS.md`, `llm.txt` (và
các bản sao `docs/i18n/*/llm.txt` của tệp này), bản fork `AGENTS.md` của bs,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` và mọi `skills/*/SKILL.md` đều trỏ tới nguồn (ví dụ `ROUTING_STRATEGY_VALUES` trong `src/shared/constants/routingStrategies.ts`) và tới `npm run facts` thay thế. Bất biến "Không có số lượng dẫn xuất (tệp hướng dẫn agent …)" sẽ thất bại nếu phát hiện một số lượng tại đó (providers, migrations, công cụ và phạm vi MCP, chiến lược định tuyến, yếu tố chấm điểm, các gói chế độ) trong cả hai chế độ, vì vậy quá trình làm mới release không bao giờ phải ghi lại một tệp hướng dẫn.

Trong chế độ `pr`, các nhánh ghi có thể chỉnh sửa các giá trị được quản lý: `chore/derived-*` (PR làm mới hằng đêm), `release/v*`, và các đợt dịch `docs/i18n-*` và `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Các lô hàng đợi (`merge_group`, bản nháp Mergify,
`omni-queue/**`) không được đánh giá lại: chúng tổng hợp các PR mà gate đã đánh giá từng PR một.

Mã thoát: `0` sạch · `1` sai lệch STRICT (hoặc sai lệch mềm với `--strict`) hoặc vi phạm giá trị được quản lý · `2` hạ tầng — không thể thu thập các dữ kiện mã (thăm dò tsx thất bại hoặc hết thời gian; thời gian chờ là `OMNIROUTE_FACTS_TIMEOUT_MS`, mặc định 600000 ms) hoặc, trong CI, không thể phân giải base của diff PR. Mã thoát 2 không bao giờ là sai lệch tài liệu: hãy chạy lại job hoặc khắc phục môi trường.

Mỗi chế độ chạy ở đâu:

| Địa điểm                                                                                                                | Chế độ                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PR tính năng — job `ci.yml` `docs-sync-strict`, bước "Độ chính xác của tài liệu" trong `quality.yml`                    | `pr` (tự động); job truyền base dưới dạng `BASE_SHA` và checkout với `fetch-depth: 2`                                                                                                                        |
| `merge_group`, các ứng viên `omni-queue/**`, toàn bộ danh sách cổng kiểm tra của merge train                            | `pr`                                                                                                                                                                                                         |
| PR phát hành (`release/v* → main`), các lần push, các lần chạy theo lịch và thủ công                                    | `release`                                                                                                                                                                                                    |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                            | Các mục HARD chạy với `OMNIROUTE_GATE_MODE=pr` ("base có gây lỗi không?"); mục DRIFT `derived-refresh` chạy `npm run release:refresh-derived -- --check` (chế độ xem nghiêm ngặt, không bao giờ mở base-red) |
| Release (các phase 0a và 1 của `/generate-release`; việc kết nối skill là một thay đổi riêng được chủ sở hữu phê duyệt) | `npm run release:refresh-derived` ghi các tệp dẫn xuất; các bước kiểm tra riêng của PR phát hành sau đó chạy ở chế độ `release`                                                                              |
| `nightly-derived-refresh.yml` (hằng ngày, `release/vX.Y.Z` cao nhất, bị bỏ qua trong thời gian đóng băng phát hành)     | `npm run release:refresh-derived -- --profile=nightly`; khi có diff, giữ MỘT PR mở từ `chore/derived-refresh`; không bao giờ merge                                                                           |

Các lệnh phía sau cơ chế này:

- `npm run facts` in mọi số liệu dẫn xuất dưới dạng JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` in một giá trị, `--snapshot` đọc snapshot đã commit thay vì cây
  hiện tại. Thoát với mã 2 khi không thể thu thập các số liệu.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) tính toán lại các
  tệp dẫn xuất trong một lượt, theo thứ tự này (ID bước cho `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (áp dụng kế hoạch ghi lại của cổng số lượng vào tài liệu, sau đó chuyển sang các bản sao
  `docs/i18n/` tương ứng), `readme-diagrams`, `skills` (`SKILL.md` được tạo), `e2e-timings` (bị bỏ qua cho đến khi cây mã
  cung cấp `syncE2eTimings`), `ui-keys` (loại bỏ các khóa đã bị xóa khỏi `en.json` và, với
  `--rewritten-since=<ref>` — mặc định là `origin/main` — xếp lại các giá trị tiếng Anh đã được viết lại kể từ
  bản phát hành gần nhất; các giá trị được dịch trong cùng lượt bằng backend được cấu hình
  trong môi trường hoặc trong `.env` (`OMNIROUTE_TRANSLATION_*`, chỉ những khóa đó được đọc) hoặc
  bằng công cụ Google. Khi không có backend, lệnh không bao giờ ghi các đánh dấu `__MISSING__`: profile phát hành
  sẽ thất bại, nightly bỏ qua các khóa, còn `--allow-untranslated` sẽ cố ý ghi chúng), `llm-mirrors` và `verify-generated` (sau khi ghi, `check:generated-artifacts`
  và `check:agent-skills-sync` ở chế độ release phải vượt qua; bị bỏ qua trong `--check` và khi `--only`
  loại nó ra; lỗi sẽ thoát với mã 2). Bước
  `changelog` là tùy chọn (`--with-changelog`, chỉ dành cho profile phát hành). `--profile=nightly`
  không bao giờ chạm vào xác nhận phiên bản. Với `-- --check`, lệnh không ghi gì và thoát với mã 1 khi bất kỳ tệp nào
  sẽ thay đổi hoặc một giá trị được quản lý cần chỉnh sửa thủ công (liệt kê cả hai); thoát với mã 2 khi
  cơ sở hạ tầng gặp lỗi. `--json` in kết quả dưới dạng JSON. Bước `docker-pulls` cộng tổng số lượt
  pull của `diegosouzapw/omniroute` và `cheaperinference/omniroute` trên Docker Hub rồi ghi
  badge đã định dạng vào `docs/badges/docker-pulls.json`. Bước này bị bỏ qua trong `--check`, và
  quá trình làm mới tiếp tục với tệp badge hiện có nguyên vẹn nếu một yêu cầu tới Docker Hub thất bại.
- `docs/reference/derived-facts.json` là snapshot của các số liệu mà lần làm mới gần nhất đã sử dụng. Chỉ
  quá trình làm mới mới ghi tệp này. Các trình tạo SVG của README đọc tệp này, còn các bài kiểm thử đơn vị
  tại thời điểm PR sẽ so sánh tài liệu đã commit và các tệp được tạo với tệp này — không bao giờ với mã hiện tại.
  So sánh trực tiếp duy nhất của bộ kiểm thử là "quá trình làm mới bản phát hành khép kín chu trình" trong
  `tests/unit/check-docs-counts-sync.test.ts`: với các số liệu hiện tại, kế hoạch ghi lại của quá trình làm mới
  được áp dụng trong bộ nhớ không còn drift STRICT nào mà nó không báo cáo, và việc lập kế hoạch lại không tạo ra thay đổi nào.

Để tái tạo cục bộ (lần chạy cục bộ mặc định là `release`):

```bash
npm run check:docs-counts                                       # release: nghiêm ngặt, số liệu hiện tại
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # những gì một PR tính năng được đánh giá
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # những gì bản phát hành sẽ ghi lại
```

Khi không có base có thể phân giải (không có `BASE_SHA`/`BASE_REF`, không có `origin/release/v<version>` cục bộ), lần chạy
`pr` cục bộ sẽ in cảnh báo và bỏ qua diff thay vì thất bại.

### Job: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                | Blocking                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | Độ bao phủ khóa i18n của UI ≥ 65%                                                                                                                                                        | Có (cả hai chế độ)      |
| `check:ui-icu`                    | Mọi thông báo của mọi catalog UI đều biên dịch được bằng `IntlMessageFormat`                                                                                                             | Có (cả hai chế độ)      |
| `check-ui-value-drift` (inline)   | Một **giá trị** tiếng Anh được viết lại không để lại bản dịch cũ                                                                                                                         | Có (chỉ chế độ release) |
| `check-new-key-coverage` (inline) | Một khóa tiếng Anh **mới** được dịch trong mọi locale — marker `__MISSING__:` sẽ bị từ chối                                                                                              | Có (chỉ chế độ release) |
| `check-key-completeness` (inline) | Mọi catalog UI (và, với `--catalog=cli`, mọi catalog CLI) chứa chính xác tập khóa của `en.json`; ở chế độ `pr`, mỗi catalog mà PR thay đổi sẽ được đối chiếu với chính nó tại merge base | Có (cả hai chế độ)      |
| `check-translation-ratio`         | Tỷ lệ bản dịch thực theo locale (giống tiếng Anh / placeholder / thiếu, sau khi loại khỏi allowlist) không được vượt quá `config/quality/i18n-translation-baseline.json` + slack         | Có (chỉ chế độ release) |

Cần `fetch-depth: 0` — cổng kiểm tra value-drift so sánh `en.json` với merge base.

**Hai chế độ (kể từ 2026-11-13).** Một feature PR thêm hoặc viết lại các khóa trong `en.json` (và
`bin/cli/locales/en.json`) nhưng không chạm đến locale nào khác; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) sẽ đánh trượt một feature PR
làm điều đó. Các locale khác được hoàn tất một lần trong mỗi bản phát hành bởi `release:refresh-derived`,
gọi `syncUiKeys()` trong `scripts/i18n/sync-ui-keys.mjs` (thêm các khóa còn thiếu, loại bỏ các khóa đã
xóa, đánh dấu các bản dịch của tiếng Anh được viết lại bằng `rewrittenSinceRef`, dịch), hoặc bởi một đợt
dịch. Các cổng kiểm tra đọc chế độ từ `scripts/check/lib/gateMode.mjs`: ở chế độ `pr` (feature PR,
`merge_group`, `omni-queue/**`), các cổng chế độ release ở trên sẽ in `SKIP reason=pr-mode` và thoát
với mã 0; ở chế độ `release` (release PR, các lần push lên `main`, `workflow_dispatch`, các lần chạy
cục bộ), chúng vẫn nghiêm ngặt như trước, và trên release PR, các cổng nhận biết diff sẽ được cung cấp
`BASE_REF=origin/main`, để đánh giá mọi khóa mà chu kỳ đã thêm hoặc viết lại. Xem trước kết quả của
feature PR cục bộ bằng `--mode=pr`.

Một PR vẫn thay đổi các catalog locale ở chế độ `pr` (một đợt dịch, lần refresh release, một bản sửa
chỉ dành cho bản dịch) sẽ không bị bỏ qua: `check-key-completeness` đánh giá từng catalog mà PR đã
thay đổi dựa trên chính catalog đó tại merge base (`scripts/i18n/lib/touched-catalogs.mjs`) và sẽ
thất bại nếu catalog làm mất một khóa, nếu `en.json` không có một khóa, nếu một bản dịch thực bị
chuyển thành marker `__MISSING__:` hoặc thành văn bản tiếng Anh, hoặc nếu một giá trị không còn nội
suy các placeholder/tag của một chuỗi tiếng Anh mà PR không chạm đến. Một catalog mới trong PR phải
chứa toàn bộ tập khóa của `en.json`. Điều đó bao quát, đối với các catalog mà PR chạm đến, những gì
các cổng kiểm tra tỷ lệ và tính tương đương CLI sẽ thấy.

Các bài kiểm thử đơn vị về tính tương đương locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) tuân theo cùng các chế độ thông qua `tests/_helpers/localeParityMode.ts`: ở
chế độ `pr`, chúng bỏ qua các assertion về tính tương đương khóa và để việc kiểm tra tính tương đương
placeholder của các khóa có tiếng Anh thay đổi kể từ merge base cho lần refresh release (mọi khóa khi
checkout nông của job kiểm thử đơn vị không thể đọc được merge base). Helper đó là lệnh bỏ qua có điều
kiện theo chế độ **duy nhất được chấp thuận**: `check:test-masking` đếm `.skip(` và `{ skip: true }`
nhưng không đếm `{ skip: "<reason>" }` đã tính toán mà nó trả về, vì vậy
`tests/unit/locale-parity-mode.test.ts` khóa danh sách các bài kiểm thử được phép sử dụng helper này —
việc thêm một bài là một chỉnh sửa danh sách cần được review.

#### `check-ui-value-drift` — cổng kiểm tra bản dịch cũ

Phát hiện hồi quy i18n duy nhất mà các cổng kiểm tra khác về mặt cấu trúc không thể thấy: một giá trị
tiếng Anh được viết lại nhưng các bản dịch bắt nguồn từ tiếng Anh _trước đó_ vẫn giữ nguyên, khiến
người dùng không nói tiếng Anh tiếp tục đọc nội dung có cách diễn đạt chắc chắn nhưng nay đã sai.

Tính năng này đã được triển khai thực tế. `oauthModal.googleOAuthWarning` được viết lại khi helper
đăng nhập Antigravity được bổ sung (#5203); **39 trong số 43 locale** vẫn giữ văn bản yêu cầu người
vận hành "sao chép URL đầy đủ và dán vào bên dưới" — một quy trình không thể hoàn tất đối với nhà
cung cấp đó. Vấn đề không được phát hiện cho đến #8463 vì:

- `sync-ui-keys` chỉ bổ sung các khóa **không tồn tại**, không bao giờ xử lý các khóa **đã cũ**;
- `check-ui-keys-coverage` đếm sự _hiện diện_ của khóa, vì vậy một bản dịch cũ vẫn được tính là đã bao phủ;
- `check-translation-drift` theo dõi các bản sao tài liệu `docs/i18n/<locale>/**.md` —
  nó không bao giờ đọc `src/i18n/messages/*.json`. Nó chạy trong job `docs-sync-strict`: mang tính
  tham khảo trên các PR, nghiêm ngặt khi push và chạy hằng đêm; đợt dịch làm mới các bản sao, không
  phải feature PR.

**Nhận biết theo diff, không dựa trên baseline.** Nó so sánh `en.json` tại merge base với
working tree; với mỗi key có giá trị tiếng Anh thay đổi, mọi locale vẫn giữ bản dịch chưa
được chạm đến đều bị xem là cũ. Cách này cố ý **đóng băng phần nợ đã tồn tại** — một diff
không thể cho biết bản dịch cũ bắt nguồn từ phiên bản tiếng Anh nào, nên gate chỉ đánh giá
những gì thay đổi hiện tại tác động đến. Phương án thay thế (baseline hash theo từng key) sẽ
tốn một file được tạo tự động khoảng 600 KB, lớn gấp 3 lần baseline lớn nhất hiện có, và
bị thay đổi trong mỗi PR i18n.

Có hai cách để đáp ứng yêu cầu này:

1. cập nhật các bản dịch bị ảnh hưởng, hoặc
2. đặt chúng thành `__MISSING__:<new english>` — khi đó runtime sẽ cung cấp tiếng Anh đã
   được sửa (`src/i18n/request.ts::deepMergeFallback`, #7258) và key sẽ được đưa vào hàng
   đợi dịch.

Nếu **ý nghĩa** của chuỗi đã thay đổi, hãy ưu tiên **đổi tên key**: key mới không thể kế thừa
một bản dịch cũ. Đó là mẫu mà #8463 đã sử dụng.

```bash
npm run i18n:check-value-drift          # nghiêm ngặt (CI chạy chế độ này)
npm run i18n:check-value-drift:warn     # chỉ báo cáo
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Thoát với mã 0 cùng `SKIP reason=base-unresolved` khi không thể đọc catalog cơ sở (bản sao
shallow không có base ref), tương tự `check-openapi-breaking`. Chỉ ở chế độ release: một PR
tính năng viết lại tiếng Anh rồi dừng ở đó; quá trình làm mới bản release sẽ đánh dấu các
bản dịch bị bỏ lại phía sau
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, cùng
`findStaleTranslations`).

### Công việc: `i18n`

Ma trận xác thực i18n đầy đủ (mỗi locale một job). Toàn bộ job chỉ mang tính tham khảo.

| Script                          | Xác thực                             | Chặn                                                       |
| ------------------------------- | ------------------------------------ | ---------------------------------------------------------- |
| `validate_translation.py quick` | Tính đầy đủ của bản dịch theo locale | **Tham khảo** (`continue-on-error: true` trên toàn bộ job) |

### Công việc: `pr-test-policy`

Chỉ chạy trên các pull request.

| Script                 | Xác thực                                                                                                                     | Chặn |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---- |
| `check:pr-test-policy` | Các PR thay đổi mã production trong `src/`, `open-sse/`, `electron/` hoặc `bin/` phải thêm hoặc cập nhật test (Hard Rule #8) | Có   |
| `check:test-masking`   | Các file test đã thay đổi không làm giảm tổng số assert hoặc thêm các tautology `assert.ok(true)`                            | Có   |
| `check:pr-evidence`    | Nội dung PR dẫn chứng test/VPS cho thay đổi (cơ chế hóa Hard Rule #18 bằng cách grep phần mô tả PR — dễ lỗi, xem Backlog)    | Có   |

### Công việc: `test-vitest`

Chạy sau `build`. Nếu thất bại sẽ chặn việc merge.

| Suite            | Xác thực                                                 | Chặn                                                                                                               |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | Có                                                                                                                 |
| `test:vitest:ui` | Test component UI — vitest runner                        | **Chặn** — các lỗi đã tồn tại trước đó được loại trừ rõ ràng trong `vitest.config.ts`; lỗi mới sẽ làm job thất bại |

### Công việc: `test-doc-pinned`

Chạy trên pull request không có mã thay đổi tài liệu hoặc catalog thông báo
(`code != 'true'` và `docs == 'true'` hoặc `i18n == 'true'`). Nếu thất bại sẽ chặn việc
merge (điều kiện tiếp nhận `pr-without-code`, phản ánh `if` của job).

PR như vậy bỏ qua các job unit, Vitest và integration, nhưng một số test đọc tài liệu hoặc
catalog dưới dạng file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Cho đến 2026-11-28, chúng chỉ chạy trong batch omni-queue,
khi đó một PR tài liệu làm hỏng một test sẽ khiến toàn bộ batch chuyển sang trạng thái đỏ.

| Script                                        | Thực hiện                                                                                                                                      |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Liệt kê các file test được theo dõi có tên tài liệu hoặc catalog đã thay đổi, hoặc một thư mục chứa tài liệu hoặc catalog đó                   |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Chạy danh sách đó bằng các lệnh của `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` và `test:vitest:ui`, được đọc từ `package.json` |

Các file đã thay đổi được đọc từ merge commit của pull request, với parent đầu tiên được so
sánh với merge (`git diff --name-only --no-renames HEAD^1 HEAD`): đó là những gì PR thay đổi
trên phần tip của base, bao gồm cả hai path của một lần đổi tên. Job không sử dụng SHA của
event và không fetch gì, đồng thời sẽ thất bại nếu checkout không phải là merge có hai parent.

Một test được xem là gọi tên một file khi sử dụng literal path, một import (tương đối hoặc
thông qua các alias `@/` và `@omniroute/open-sse/`), hoặc một template có interpolation,
trong đó thư mục tĩnh được tính đến (`docs/i18n/${locale}/...` gọi tên `docs/i18n`). Một
cấp helper được theo dõi: một module không phải test trong `tests/` hoặc `scripts/` gọi tên
file đã thay đổi sẽ ghim mọi test import module đó hoặc gọi tên path của nó. Việc chọn test
ưu tiên chạy thừa hơn là bỏ sót. Một file không được suite nào của job này thu thập (chẳng
hạn một e2e spec hoặc test của một sub-package) sẽ được liệt kê trong phần tóm tắt của job
nhưng không được chạy.

Một lựa chọn trống sẽ kết thúc tác vụ trước khi cài đặt bất kỳ thứ gì. Khi có mã trong diff, tác vụ sẽ bỏ qua: các tác vụ
unit, Vitest và integration chạy mọi bài kiểm thử.

Những gì lựa chọn này vẫn chưa thể phát hiện, và do đó vẫn chỉ chạy trong batch:

- một tài liệu được tiếp cận thông qua từ hai mô-đun trợ giúp trở lên (một trợ giúp của một trợ giúp);
- một tài liệu được đọc bởi một script mà bài kiểm thử khởi chạy nhưng không chỉ định đường dẫn của script dưới dạng
  literal, hoặc bởi một mô-đun nằm dưới `src/` hoặc `open-sse/` mà bài kiểm thử import.

### Các workflow chạy hằng đêm (được lên lịch, mang tính khuyến nghị)

Các workflow này chạy theo lịch cron (và `workflow_dispatch`), không bao giờ chạy trên PR. Tất cả đều mang tính khuyến nghị.

| Workflow               | Xác thực                                                                                                                                                                         | Chặn            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | các bài kiểm thử thuộc tính fast-check với seed ngẫu nhiên + số lần chạy cao                                                                                                     | **Khuyến nghị** |
| `nightly-resilience`   | ngưỡng tăng trưởng heap, tiêm lỗi hỗn loạn, tải/soak bằng k6                                                                                                                     | **Khuyến nghị** |
| `nightly-llm-security` | bộ bảo vệ chống injection của promptfoo (chế độ chặn) + các probe của garak (bỏ qua nếu không có secret của provider)                                                            | **Khuyến nghị** |
| `nightly-schemathesis` | fuzzing hợp đồng OpenAPI (schemathesis) đối với một OmniRoute đang hoạt động bằng `docs/openapi.yaml` — phát hiện các vi phạm đặc tả / lỗi 500 chưa được xử lý (Giai đoạn 8 B.4) | **Khuyến nghị** |
| `nightly-mutation`     | điểm số mutation-testing của Stryker trên lane unit nhanh — các mutant còn tồn tại cho thấy các assert còn yếu                                                                   | **Khuyến nghị** |
| `nightly-compat`       | ma trận tương thích engine Node trên các phạm vi `engines.node` được hỗ trợ                                                                                                      | **Khuyến nghị** |

Các đường cơ sở hiệu năng (heap, TTFB, thời gian build) được ghi nhận chứ không dùng làm điều kiện chặn: xem [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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
| `bank-ratchet-shrinks` hàng đêm tạm dừng (nó sẽ thu hẹp khoảng cách đo được và hoàn tác khoảng không)                                                                                                               | `.github/workflows/nightly-release-green.yml`                                                          |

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

#### cổng chẵn lẻ thiết lập khóa `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, công việc `i18n-ui-coverage`). So sánh bộ khóa lá của mỗi `src/i18n/messages/<locale>.json` với `en.json` và không thành công trên bất kỳ lá nào vắng mặt hoặc bổ sung, bất kể khóa được thêm vào khi nào. Phần giữ chỗ `__MISSING__:` được tính là có mặt (nội dung của chúng là công việc của cổng tỷ lệ). Nó là sự bổ sung tuyệt đối của hai cổng diff-based/percentage : `check-ui-keys-coverage` thực thi 80% sàn cho mỗi ngôn ngữ (43 khóa vắng mặt trong số ~ 13.000 vẫn đọc 99,7%) và `check-new-key-coverage` chỉ đánh giá các khóa mà PR thêm vào `en.json`. Một lô ngôn ngữ được tạo từ `en.json` của ngày nhánh của nó bị cắt và dịch trong nhiều ngày trong khi cơ sở tiếp tục thêm khóa; lô PR không tự thêm khóa, vì vậy cả hai anh em đều giữ im lặng khi lô 1 (#13044) thiếu 43 khóa ở 9 ngôn ngữ và lô 2 (#13660) thiếu 10 phím ở 8 ngôn ngữ (2026-09-15). Sửa màu đỏ bằng `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; một lá `extra` có nghĩa là nguồn đã loại bỏ nó — `sync-ui-keys` loại bỏ nó (`--prune-extra`, mặc định). `--warn` báo cáo mà không bị lỗi. `--catalog=cli` chạy cùng một so sánh với `bin/cli/locales` (`npm run i18n:check-keys:cli`); cả hai bước đều tồn tại trong job `i18n-ui-coverage`. Kiểm tra tuyệt đối chỉ ở chế độ phát hành: một tính năng PR nhìn thấy `SKIP reason=pr-mode` và bản sửa lỗi chạy trong bản làm mới bản phát hành hoặc một đợt dịch, không bao giờ ở tính năng PR; Thay vào đó, một PR thay đổi danh mục ngôn ngữ sẽ được đánh giá dựa trên cơ sở hợp nhất (xem "Hai chế độ" trong công việc `i18n-ui-coverage`).

#### `check-new-key-coverage` — cổng i18n khóa mới

Anh chị em của `check-ui-value-drift`. Cái đó bắt được một giá trị tiếng Anh** viết lại** trong khi các bản dịch của nó bị bỏ lại phía sau; cái này bắt được một phím tiếng Anh** đã thêm** trong khi một số địa phương không bao giờ nhận được nó.

`check-ui-keys-coverage` không thể nhìn thấy lớp này: nó thực thi tỷ lệ phần trăm sàn cho mỗi ngôn ngữ và 11 khóa vắng mặt trong số 13.000 ~ để lại mức độ phù hợp ở mức 99,9%. Tỷ lệ phần trăm trên mỗi ngôn ngữ không thể biểu thị "tính năng này được vận chuyển chưa được dịch" — toàn bộ tính năng có thể đến một ngôn ngữ mới mà không có văn bản và không bao giờ di chuyển số.

Sự việc mà nó mã hóa: Giai đoạn 3 của Dàn nhạc Canvas đã dịch 11 khóa của nó trên 42 ngôn ngữ tồn tại vào thời điểm đó. Vài giờ sau, lô ngôn ngữ EU (#13044) đã đưa repo tới 51 ngôn ngữ và chín ngôn ngữ mới (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) chưa bao giờ nhận được chúng. `deepMergeFallback` thay thế tiếng Anh cho một khóa vắng mặt, do đó chế độ lỗi là UI chưa được dịch thay vì UI — thực trống và im lặng theo cấu trúc.

Giống như anh chị em của nó vậy** nhận biết khác biệt** , so sánh tiếng Anh tại cơ sở hợp nhất với cây đang hoạt động, do đó, các khoảng trống tồn tại từ trước vẫn bị đóng băng và cổng không cần di chuyển để bật.

**Điểm đánh dấu `__MISSING__:<english>` không đáp ứng được yêu cầu đó (kể từ ngày 17 tháng 9 năm 2026).** Nó từng là — trì hoãn được ghi lại trong thời gian chạy để sửa — tiếng Anh cho đến khi tám tính năng PRs vào ngày 16 tháng 9 năm 2026 đã thêm 61 khóa và đóng dấu điểm đánh dấu vào tất cả 65 ngôn ngữ thay vì dịch: cổng này chấp nhận mọi ngôn ngữ, không có gì chặn PRs và cổng tỷ lệ dịch thực chặn sau đó không thành công ở mẹo phát hành cho mọi người (pt-BR 3,2 % > 2,5 % + 0,5). Điểm đánh dấu hiện được đánh giá là bản dịch vắng mặt. Chế độ phát hành chỉ kể từ ngày 13-11-2026: một tính năng PR nhìn thấy `SKIP reason=pr-mode` và khi phát hành PR (`BASE_REF=origin/main`), cổng sẽ đánh giá mọi khóa mà chu trình được thêm vào. Sửa màu đỏ trong quá trình làm mới bản phát hành hoặc sóng dịch bằng `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` hoặc tất cả các ngôn ngữ song song với `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, an toàn tách rời, từ chối bắt đầu mà không có `OMNIROUTE_TRANSLATION_*` env). Khóa phải giữ nguyên tiếng Anh (tên product/engine/flag được ghim) thuộc về `scripts/i18n/untranslatable-keys.json`, không bao giờ nằm sau điểm đánh dấu. `vi` cấm hoàn toàn các điểm đánh dấu (`tests/unit/i18n-vi-completeness.test.ts`).

#### cổng kiểm tra đỗ `check-vitest-exclusions` —

Một tệp trong danh sách `exclude` của `vitest.config.ts` là một tệp thử nghiệm không chạy và nó có vẻ như được đưa ra cho bất kỳ ai đọc cây. Sáu mươi hai tệp được tích lũy đằng sau nhận xét `// #8618 — pre-existing failure; remove this exclusion when fixed`. Vấn đề #8618 đã bị đóng vào ngày 11 tháng 8 năm 2026 trong khi danh sách mà nó theo dõi tăng từ 45 mục lên 62, mỗi mục mới kế thừa một nhận xét chỉ ra một vấn đề đã chết. Khi danh sách cuối cùng được đo từng tệp (#13204),** 51 trong số 62 cái được truyền qua cây hiện tại mà không thay đổi nguồn** .

Cổng yêu cầu mọi loại trừ phân giải thành tệp thực để (a) đặt tên cho vấn đề theo dõi và (b) xuất hiện trong `config/quality/vitest-exclusions.json` với trạng thái được đo của nó, do đó, việc thêm một loại trừ sẽ là một khác biệt có thể xem lại trong một tệp chuyên dụng thay vì thêm một dòng trong mảng 60 mục nhập. Nó cố tình không chạy lại các bài kiểm tra bị loại trừ — tốn ~ 10 phút và thuộc một công việc định kỳ; hồ sơ hàng tồn kho khi mỗi lần được đo lần cuối.
