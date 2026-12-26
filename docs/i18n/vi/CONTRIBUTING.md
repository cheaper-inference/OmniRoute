# Contributing to OmniRoute (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Thiết lập phát triển

### Điều kiện tiên quyết

- **Node.js** `>=22.22.2 <23` hoặc `>=24.0.0 <27` (được khuyến nghị: 24 LTS)
- **npm** 10 +

> **Windows với Nút 24:** sử dụng bản phát hành bản vá 24 LTS hiện tại (ít nhất là 24.20.0). Các bản phát hành trước đó có thể bị hủy sau khi kiểm tra thành công khi `--test-force-exit` đóng quy trình. [Bản sửa lỗi Windows libuv](https://github.com/nodejs/node/pull/61999) của Node giải quyết sự cố thời gian chạy này; luôn bật các xác nhận kiểm tra và kiểm tra thoát của người chạy.

- **Git**

### Sao chép & Cài đặt

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Sử dụng thanh toán với cây phụ thuộc riêng để cài đặt. Để khớp với phiên bản npm của CI, hãy sử dụng mã pin trong [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` chuẩn bị tệp thực thi Bun bị khóa, xác minh thời gian chạy gốc đã cài đặt, đồng bộ hóa `.env` và cài đặt móc Husky. Chuẩn bị tệp thực thi OpenCode trước khi chạy bộ tích hợp cục bộ.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Biến môi trường

Chạy `npm run env:sync` để tạo `.env` từ mẫu hoặc thêm các mục còn thiếu. Nó tạo ra máy muối ID cho môi trường mới và bảo tồn các giá trị hiện có. Máy chủ cung cấp các bí mật khóa JWT và API trong lần khởi động đầu tiên.

Các biến chính cho sự phát triển:

| Biến                   | Mặc định phát triển      | Sự miêu tả                                                                                                                                |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Cổng máy chủ                                                                                                                              |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | URL cơ sở cho giao diện người dùng                                                                                                        |
| `JWT_SECRET`           | (được tạo khi khởi động) | bí mật ký JWT                                                                                                                             |
| `INITIAL_PASSWORD`     | _(chưa đặt)_             | Tùy chọn mật khẩu khởi động lần đầu; không đặt cho trình hướng dẫn giới thiệu (mã thông báo khởi động một lần trong nhật ký tắt vòng lặp) |
| `APP_LOG_LEVEL`        | `info`                   | Mức độ chi tiết của nhật ký                                                                                                               |

### Cài đặt trang tổng quan

Trang tổng quan cung cấp các nút chuyển đổi UI cho các tính năng cũng có thể được định cấu hình thông qua các biến môi trường:

| Cài đặt vị trí     | Chuyển đổi         | Sự miêu tả                      |
| ------------------ | ------------------ | ------------------------------- |
| Cài đặt → nâng cao | Chế độ gỡ lỗi      | Bật nhật ký yêu cầu gỡ lỗi (UI) |
| Cài đặt → Chung    | Hiển thị thanh bên | phần thanh bên Show/hide        |

Các cài đặt này được lưu trữ trong cơ sở dữ liệu và tồn tại trong suốt quá trình khởi động lại, ghi đè các giá trị mặc định của env var khi được đặt.

### Chạy cục bộ

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

Bản dựng cộng tác viên thực hiện xác thực chỉ biên dịch: nó không tập hợp bản phân phối độc lập hoặc xây dựng nội dung đóng gói gốc tùy chọn. Sử dụng bản dựng sản xuất thông thường khi bạn cần xác thực gói có thể chuyển được.

### Xây dựng bố cục đầu ra

| Thư mục   | Nội dung                                                                   | Đã theo dõi |
| --------- | -------------------------------------------------------------------------- | ----------- |
| `src/`    | Nguồn ứng dụng (TypeScript / TSX)                                          | Đúng        |
| `.build/` | Trung gian đầu ra — `next build` (gitignored, `distDir = .build/next`)     | KHÔNG       |
| `dist/`   | Gói — có thể vận chuyển được lắp ráp bởi `assembleStandalone` (gitignored) | KHÔNG       |

Đường dẫn xây dựng là một đường chuyền duy nhất:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

Ngoài ra,`npm run build:release` còn dọn sạch cả hai thư mục trước tiên và ghi `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) dưới dạng trọng điểm triển khai tính toàn vẹn.

`npm run build:contributor` sử dụng hồ sơ xây dựng chỉ phụ trợ. Nó tạm thời loại bỏ các tệp UI của bảng điều khiển trong khi xây dựng, giữ lại các trình xử lý tuyến đường API và khôi phục các tệp gốc sau khi xây dựng. Sử dụng `npm run build` cho những thay đổi ảnh hưởng đến UI trang tổng quan hoặc để xác thực bản phát hành đầy đủ; hồ sơ cộng tác viên không phải là sự thay thế cho bản phát hành.

> **lưu ý triển khai VPS :** thư mục hình ảnh từ xa `/usr/lib/node_modules/omniroute/app/` không thay đổi. Các kỹ năng triển khai rsync nội dung của `dist/` vào đó. Chỉ có đường dẫn đầu ra của bản dựng trong repo được di chuyển (`app/` → `dist/`).

URLs mặc định :

- **Trang tổng quan** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Quy trình làm việc với Git

> ⚠️ **KHÔNG BAO GIỜ commit trực tiếp vào `main`.** Luôn sử dụng các nhánh tính năng.
>
> **Nhánh cơ sở của PR:** nhắm đến nhánh `release/vX.Y.Z` đang hoạt động (không phải `main`). Xem
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) để biết mô hình
> mỗi bản phát hành một nhánh + gắn thẻ khi phát hành.

```bash
# Tạo nhánh từ đầu nhánh phát hành đang hoạt động (ví dụ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... thực hiện thay đổi ...
git commit -m "feat: mô tả thay đổi của bạn"
git push -u origin feat/your-feature-name
# Mở Pull Request với base = release/v3.8.49
```

### Quy tắc đặt tên nhánh

| Tiền tố     | Mục đích                        |
| ----------- | ------------------------------- |
| `feat/`     | Tính năng mới                   |
| `fix/`      | Sửa lỗi                         |
| `refactor/` | Tái cấu trúc mã nguồn           |
| `docs/`     | Thay đổi tài liệu               |
| `test/`     | Bổ sung/sửa kiểm thử            |
| `chore/`    | Công cụ, CI, các phần phụ thuộc |

### Thông điệp commit

Tuân theo [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: thêm circuit breaker cho các lệnh gọi đến nhà cung cấp
fix: xử lý trường hợp biên khi xác thực JWT secret
docs: cập nhật SECURITY.md với biện pháp bảo vệ PII
test: thêm các kiểm thử đơn vị về khả năng quan sát
refactor(db): hợp nhất các bảng giới hạn tốc độ
```

Phạm vi (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Chạy thử nghiệm

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Ghi chú bảo hiểm:

- `npm run test:coverage` xóa `coverage/` trước khi chạy `c8`. Nó đo mức độ bao phủ nguồn cho bộ thử nghiệm đơn vị chính, không bao gồm `tests/**` và bao gồm `open-sse/**`.
- Cờ `--check-coverage` của nó thực thi 60% statements/lines/functions/branches. Đó là tầng tuyệt đối của Quy tắc cứng 9 trong [`AGENTS.md`](../../../AGENTS.md), không phải thanh quyết định yêu cầu kéo.
- Thanh chặn là phạm vi bao phủ: số liệu `coverage.*` trong [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), được đánh giá bởi CI** Bảo hiểm** kiểm tra. Đọc các giá trị hiện tại từ tệp đó, không phải từ tài liệu: bản phát hành thắt chặt chúng bằng `npm run quality:ratchet -- --update`. Chạy vượt qua tầng 60% vẫn có thể làm hỏng bánh cóc.
- Trên một máy phát triển điển hình, `npm run test:coverage` nguyên khối có thể không hoàn thành. Toàn bộ bộ phần mềm ghi hàng chục gigabyte vùng phủ sóng V8 thô và `c8` sẽ gấp tất cả số đó vào cuối quá trình chạy. CI không chạy theo cách đó. Mỗi phân đoạn đơn vị sẽ gấp phạm vi bảo hiểm của riêng mình và công việc Bảo hiểm kết hợp các kết quả phân đoạn thành một báo cáo ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), các phần "Phạm vi bảo hiểm đơn vị: được hợp nhất trên mỗi phân đoạn" và "Bánh cóc bảo hiểm chạy trong `test-coverage`").
- Để đọc kết quả quyết định yêu cầu kéo, hãy mở nó** Bảo hiểm** kiểm tra. Bản tóm tắt công việc chứa báo cáo phạm vi bảo hiểm và kết quả bánh cóc, đồng thời tạo phẩm `coverage-report` chứa `coverage-summary.json` và `coverage-report.md`. Công việc chỉ chạy khi mọi phân đoạn đơn vị đều chạy và vượt qua. Theo yêu cầu kéo nháp, theo yêu cầu kéo, CI phân loại là không có thay đổi mã hoặc sau phân đoạn màu đỏ,** Bảo hiểm** hiển thị dưới dạng bị bỏ qua, không có tóm tắt hoặc tạo tác. Trên một yêu cầu kéo không phải bản nháp thay đổi mã và được mở từ một nhánh của kho lưu trữ này,**PR Bảo hiểm Bình luận** job đăng báo cáo dưới dạng bình luận. Khi Bảo hiểm không chạy, nhận xét đó cho biết tạo phẩm bảo hiểm không có sẵn.
- Nếu PR thay đổi mã sản xuất trong `src/`, `open-sse/`, `electron/` hoặc `bin/`, nó phải thêm hoặc cập nhật các thử nghiệm tự động trong cùng một PR
- `npm run coverage:report` in báo cáo chi tiết theo từng tệp từ lần chạy bảo hiểm mới nhất
- `npm run test:coverage:legacy` bảo tồn số liệu cũ hơn để so sánh lịch sử
- Xem `docs/ops/COVERAGE_PLAN.md` để biết lộ trình cải thiện phạm vi bảo hiểm theo từng giai đoạn

### Yêu cầu yêu cầu kéo

Trước khi mở PR, hãy sử dụng [Con đường vàng đóng góp](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) để chạy vòng lặp tập trung cho những gì bạn đã thay đổi. Bộ đơn vị đầy đủ (được phân chia trong CI, xem [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, tầng phủ sóng và bánh cóc (xem "Ghi chú bảo hiểm" ở trên) và bản dựng sản xuất là trách nhiệm của CI— chạy chúng cục bộ sẽ không thêm tín hiệu nào khi kiểm tra PR sẽ chưa cung cấp cho bạn và trên các máy nhỏ hơn, nó có thể bão hòa máy chủ (#8084):

- Chạy các tệp kiểm tra bao gồm thay đổi của bạn: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Chạy `npm run lint`
- Bao gồm hoặc cập nhật các thử nghiệm tự động trong cùng một PR bất cứ khi nào mã sản xuất thay đổi
- Trong các tệp `node:test`, đặt mọi `await` cấp cao nhất (chẳng hạn như `await import(...)`) trước `test()` / `describe()` đầu tiên: dưới `--test-force-exit`, các bài kiểm tra được đăng ký sau nó có thể không bao giờ chạy âm thầm (#18045; được thực thi bởi `npm run check:test-tla-order`)
- Bao gồm các tệp thử nghiệm đã thay đổi hoặc được thêm vào trong mô tả PR khi mã sản xuất thay đổi
- Kiểm tra kết quả SonarQube trên PR khi bí mật dự án được định cấu hình trong CI

Tình trạng kiểm tra hiện tại:** 122 tập tin kiểm tra đơn vị** bao gồm:

- Nhà cung cấp dịch giả và chuyển đổi định dạng
- Giới hạn tốc độ, ngắt mạch và khả năng phục hồi
- Bộ nhớ đệm ngữ nghĩa, tính tạm thời, theo dõi tiến trình
- Lược đồ và hoạt động cơ sở dữ liệu (21 mô-đun DB )
- luồng OAuth và xác thực
- Xác thực điểm cuối API (Zod v4)
- công cụ máy chủ MCP và thực thi phạm vi
- Hệ thống trí nhớ và kỹ năng

---

## Phong cách mã nguồn

- **ESLint** — Chạy `npm run lint` trước khi commit
- **Prettier** — Tự động định dạng qua `lint-staged` khi commit (thụt lề 2 khoảng trắng, dấu chấm phẩy, dấu ngoặc kép, độ rộng 100 ký tự, dấu phẩy cuối theo es5)
- **TypeScript** — Toàn bộ mã trong `src/` sử dụng `.ts`/`.tsx`; `open-sse/` sử dụng `.ts`/`.js`; viết tài liệu bằng TSDoc (`@param`, `@returns`, `@throws`)
- **Không dùng `eval()`** — ESLint áp dụng các quy tắc `no-eval`, `no-implied-eval`, `no-new-func`
- **Xác thực bằng Zod** — Sử dụng schema Zod v4 để xác thực toàn bộ đầu vào API
- **Quy tắc đặt tên**: Tệp = camelCase/kebab-case, component = PascalCase, hằng số = UPPER_SNAKE

### Xử lý lỗi / khối catch rỗng

Không bao giờ để một `catch` mà không giải thích. Hãy phân loại nó vào một trong hai nhóm (cụ thể hóa
quy tắc nghiêm ngặt "không bao giờ âm thầm bỏ qua lỗi trong luồng SSE"):

- **Có chủ đích (hoạt động dọn dẹp/đo từ xa theo nỗ lực tối đa của chính chúng ta)** — lỗi ở đây là điều được dự kiến và
  vô hại; thêm một dòng chú thích nêu lý do, không ghi log (quy ước này nhằm tránh việc ghi log cho mọi
  request gây nhiễu).

  ```ts
  } catch {} // việc đóng một controller đã đóng sau khi client ngắt kết nối là điều được dự kiến
  ```

- **Nên ghi log (mã bên ngoài/do bên gọi cung cấp, hoặc việc bỏ qua làm thay đổi luồng điều khiển)** — giữ lại
  catch (không bao giờ để nó làm gián đoạn luồng) nhưng phát ra `console.debug`/`warn` có ngữ cảnh để
  lỗi có thể được phát hiện.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Xem `open-sse/utils/stream.ts` và `open-sse/utils/streamHandler.ts` để biết các ví dụ đã áp dụng.

---

## Cấu trúc dự án

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Thêm Nhà cung cấp Mới

### Bước 1: Đăng ký các Hằng số của Nhà cung cấp

Thêm vào `src/shared/constants/providers.ts` — được Zod xác thực khi mô-đun tải.

### Bước 2: Thêm Executor (nếu cần logic tùy chỉnh)

Tạo executor trong `open-sse/executors/your-provider.ts`, kế thừa executor cơ sở.

### Bước 3: Thêm Translator (nếu không dùng định dạng OpenAI)

Tạo các translator cho yêu cầu/phản hồi trong `open-sse/translator/`.

### Bước 4: Thêm Cấu hình OAuth (nếu dựa trên OAuth)

Thêm thông tin xác thực OAuth trong `src/lib/oauth/constants/oauth.ts` và dịch vụ trong `src/lib/oauth/services/`.

Nếu nhà cung cấp thượng nguồn phân phối OAuth client_id/secret công khai hoặc khóa Firebase Web API bên trong CLI / gói trình duyệt công khai của họ, **không** nhúng dưới dạng chuỗi ký tự. Sử dụng `resolvePublicCred()` từ `open-sse/utils/publicCreds.ts` và thêm một mục byte đã che vào `EMBEDDED_DEFAULTS`. Quy trình bắt buộc đầy đủ được ghi lại trong [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Bên trong các handler/executor, thông báo lỗi gửi đến máy khách phải đi qua `buildErrorBody()` / `sanitizeErrorMessage()` từ `open-sse/utils/error.ts` — tuyệt đối không đưa trực tiếp `err.stack` hoặc `err.message` vào phần thân Response. Xem [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Bước 5: Đăng ký các Mô hình

Thêm định nghĩa mô hình trong `open-sse/config/providerRegistry.ts`.

### Bước 6: Thêm Kiểm thử

Viết các kiểm thử đơn vị trong `tests/unit/`, tối thiểu bao gồm:

- Đăng ký nhà cung cấp
- Chuyển đổi yêu cầu/phản hồi
- Xử lý lỗi

---

## Sửa gói miễn phí trong 10 phút

1. Mở trang chính thức của nhà cung cấp. Sao chép câu hoặc trường JSON thể hiện sự thay đổi.
2. Tìm hàng trong `open-sse/config/freeModelCatalog.data.ts`. Cập nhật `monthlyTokens`, `freeType` hoặc IDs nếu cần. Cập nhật nhận xét `// evidence:` với URL, ngày và trích dẫn. Đặt `FREE_CATALOG_CURATED_AT` thành ngày bạn kiểm tra nguồn.
3. Đối với một hàng vẫn cấp quyền truy cập miễn phí, hãy chạy trình trợ giúp với nhà cung cấp và mô hình được cập nhật IDs cũng như nguồn chính thức URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Thêm JSON vào mảng `evidence` trong `config/quality/free-catalog-evidence.json`, thay thế bất kỳ mục nhập nào cho hàng đó. Điền vào mỗi `TODO` đoạn trích nguồn nếu được yêu cầu, một bản tóm tắt, các giới hạn và tên hoặc địa chỉ GitHub của bạn. Xóa khóa cũ của hàng khỏi `debt` nếu có. Xóa các bản ghi cũ cho mô hình IDs đã bị xóa, đổi tên hoặc đánh dấu `discontinued`.

4. Trong cùng một PR, hãy cập nhật thăm dò của nhà cung cấp trong `scripts/quality/catalog-drift/manifest.json`. Cập nhật cụm từ dự kiến hoặc xác nhận JSON, `excerpt.sha256_16` và `backs` nếu có. Thêm một đầu dò nếu nhà cung cấp không có. Sử dụng GET công khai cho một trang hoặc API trên miền riêng của nhà cung cấp. Nếu nguồn hôm nay mâu thuẫn với danh mục và việc sửa lỗi phải chờ, đừng thay đổi `backs` để ẩn nó. Nói như vậy trong vấn đề và trong phần mô tả PR. Nếu đầu dò vẫn phát hiện ra sự thay đổi tương tự sau khi một vấn đề được đóng lại như đã hoàn thành, thì bộ phát hiện sẽ nhận xét rằng đầu dò vẫn nhìn thấy đường cơ sở cũ.
5. Chạy cả hai kiểm tra.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Mở PR và thêm `Closes #<issue>` vào mô tả của nó.

[Báo cáo thay đổi đối với gói miễn phí](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Khi tính năng ghi vấn đề được bật, trình phát hiện hàng ngày sẽ mở ra các vấn đề `catalog-drift` mà bất kỳ ai cũng có thể xử lý.

---

## Danh sách kiểm tra Pull Request

- [ ] Các bài kiểm thử đều đạt (`npm test`)
- [ ] Kiểm tra lint đạt (`npm run lint`)
- [ ] Build thành công (`npm run build`)
- [ ] Đã thêm kiểu TypeScript cho các hàm và interface công khai mới
- [ ] Không có secret hoặc giá trị dự phòng được hardcode
- [ ] Thông tin xác thực upstream công khai được nhúng qua `resolvePublicCred()` (xem [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), tuyệt đối không dùng giá trị literal
- [ ] Các phản hồi lỗi được xử lý qua `buildErrorBody()` / `sanitizeErrorMessage()` — không đưa stack trace thô vào nội dung phản hồi (xem [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Các lệnh shell (`exec` / `spawn`) truyền giá trị tại thời điểm chạy qua `env`, không dùng phép nội suy chuỗi
- [ ] Tất cả đầu vào đều được xác thực bằng schema Zod
- [ ] Đã thêm **fragment** changelog vào `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` đối với các thay đổi ảnh hưởng đến người dùng (xem [`changelog.d/README.md`](../../../changelog.d/README.md)) — **không** chỉnh sửa trực tiếp `CHANGELOG.md`; các fragment được tổng hợp khi phát hành và không bao giờ gây xung đột giữa các PR
- [ ] Đã cập nhật tài liệu (nếu áp dụng)
- [ ] Không phát sinh cảnh báo CodeQL / Secret-Scanning mới, hoặc mỗi cảnh báo đều đã được loại bỏ kèm giải thích kỹ thuật có tham chiếu đến tài liệu liên quan trong `docs/security/`
- [ ] Các route khởi chạy tiến trình con (`/api/mcp/`, `/api/cli-tools/runtime/`) được phân loại là `isLocalOnlyPath()` trong `src/server/authz/routeGuard.ts` — xem [Quy tắc bắt buộc #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Không có trailer `Co-authored-by` của AI/bot trong thông điệp commit (Quy tắc bắt buộc #16) — các cộng tác viên là con người có công việc được tái sử dụng phải được ghi nhận bằng trailer `Co-authored-by: Name <email>` tiêu chuẩn

---

## Phát hành

Các bản phát hành được quản lý thông qua quy trình làm việc `/generate-release`. Khi một GitHub Release mới được tạo, package sẽ được **tự động xuất bản lên npm** thông qua GitHub Actions.

Để triển khai lên VPS, hãy sử dụng `npm run build:release` (không dùng `npm run build`) — lệnh này thực hiện build lại từ đầu, tập hợp bundle vào `dist/` và ghi tệp đánh dấu `dist/BUILD_SHA`.
Sau đó, hãy sử dụng các skill `/deploy-vps-*-cc` để đồng bộ `dist/` bằng rsync tới thư mục `app/` trên máy chủ từ xa.

---

## Nhận trợ giúp

- **Ngành kiến trúc** : Xem [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **tham khảo API** : Xem [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Tài liệu bảo mật** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Tài liệu hoạt động** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Vấn đề** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
