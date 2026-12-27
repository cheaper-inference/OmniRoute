# Quality Gates Reference (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

เอกสารนี้เป็นแหล่งอ้างอิงหลักที่มีผลบังคับใช้สำหรับเกตตรวจสอบคุณภาพ CI ทั้งหมดใน OmniRoute
โดยอธิบายแต่ละเกต สิ่งที่เกตตรวจสอบ งาน CI ที่เกตทำงานอยู่ นโยบายที่ใช้ว่าเป็น
ค่าฐานแบบ ratchet หรือผ่าน/ไม่ผ่าน รวมถึงเกตนั้นบล็อกบิลด์หรือมีไว้เพื่อให้คำแนะนำ

สำหรับสรุปแบบย่อและนโยบาย allowlist โปรดดูส่วน "Quality Gates & Ratchets"
ใน `AGENTS.md` สำหรับการประเมินเชิงวิพากษ์ การจัดระดับวุฒิภาวะ และแผนการจำลองระบบเดียวกัน
โดยไม่ขึ้นกับเครื่องมือ โปรดดู
[คู่มือ Quality Gate](../ops/QUALITY_GATE_PLAYBOOK.md)

---

## เกตสินค้าคงคลังและโปรไฟล์การดำเนินการ

### การรับสมัครผู้สมัคร

เวิร์กโฟลว์ CI และ Quality Gates ต่างก็ส่งคำตัดสินที่เสถียร: `Gate / CI` และ `Gate / Quality` นโยบายการรับเข้าศึกษาตามเวอร์ชันจะระบุงานขั้นต้นทุกงานตามความจำเป็นหรือตามคำแนะนำ งานที่จำเป็นที่เกี่ยวข้องจะต้องสำเร็จ: ขาดหายไป ยกเลิก ข้าม รอดำเนินการ และผลลัพธ์ที่ไม่รู้จักไม่สามารถสร้าง PASS ได้ การจัดหมวดหมู่เอกสารเท่านั้นหรือแค็ตตาล็อกเท่านั้นที่ถูกต้องอาจทำให้ช่องโค้ดใช้ไม่ได้ PR ที่ไม่มีโค้ดจะเป็นหนี้งาน `test-doc-pinned` (เงื่อนไข `pr-without-code`) แทน ร่าง PR ไม่ถือเป็นผู้สมัครที่ได้รับการยอมรับ ฉลาก `hotfix` จะไม่ละทิ้งหลักฐาน

เวิร์กโฟลว์ทั้งสองครอบคลุม PRs ลงในสาขา main/release, พุชไปที่ `main`, การจัดส่งแบบแมนนวล และเหตุการณ์การรวมกลุ่ม พุช จัดส่ง และรวมกลุ่มดำเนินการเลือกทั้งหมด การพุชไปที่ `release/**` ไม่ได้เริ่มต้น (18-10-2569): การเปลี่ยนแปลงแต่ละครั้งได้รันเมทริกซ์บน PR ของมันแล้วและชุดค่าผสมที่รวมเข้าด้วยกันนั้นเป็นงานของ Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane) ทางแยกและกลุ่มรวมใช้นักวิ่งที่โฮสต์สำหรับงานที่เลือกนักวิ่งที่โฮสต์เอง ต้องตรวจสอบความจุที่โฮสต์เพียงพอก่อนเปิดตัว

PR ธรรมดาจะรันการเลือกอย่างรวดเร็ว เลน `full-code` ของนโยบายการรับเข้า (สิ่งประดิษฐ์ของแพ็คเกจ, Electron ควัน, Bun SQLite ระบบนิเวศ และไคลเอนต์โปรโตคอล) ทำงานเฉพาะบนร่างคิว Mergify หรือรันเต็ม: `gh workflow run ci.yml --ref <branch>` ชุดการรวม (`test-integration` สองส่วน) ออกจากเลนเหล่านั้นในวันที่ 28-11-2569 และทำงานบนโค้ดที่พร้อมใช้งานทุกอัน PR: ในขณะที่มันทำงานเฉพาะในชุดคิว omni เท่านั้น PR ที่ทำลายการทดสอบการรวมระบบจะเป็นสีเขียวในตัวมันเองและสีแดงในชุด

เบราว์เซอร์ E2E (`test-e2e`, เก้าส่วน, เงื่อนไข `e2e-surface`) ทิ้งไว้ในวันที่ 29-11-2569 ด้วยเหตุผลเดียวกัน: #21442 เปลี่ยนโมดอลแดชบอร์ด, ข้าม E2E ด้วยตัวมันเอง CI และล้มเหลวในข้อมูลจำเพาะในชุด omni-queue การรันแบบเต็มยังคงรันสำหรับทุกส่วนต่างด้วยโค้ดที่ไม่ใช่แบบทดสอบเท่านั้น PR ที่พร้อมจะรันมัน และ `Gate / CI` ต้องการมัน เมื่อส่วนต่างสัมผัสกับพื้นผิว E2E PRs อื่น ๆ ข้ามไป พื้นผิวเป็นเอาต์พุตลักษณนามหนึ่งตัว `e2eSurface` (`touchesE2eSurface()` ใน `scripts/quality/classify-pr-changes.mjs`) อ่านโดยทั้ง `if` ของงานและเงื่อนไขการรับเข้า มันจะอ่านสิ่งที่ PR เปลี่ยนแปลงที่ด้านบนของส่วนปลายฐาน: ไฟล์ของการผสานคอมมิตการรันจะตรวจสอบกับพาเรนต์ตัวแรก (`scripts/quality/pr-merge-files.mjs` ส่งผ่านด้วย `--e2e-surface-from`) แฟล็กอื่นๆ อ่าน `base.sha..head.sha` และบน PR ที่อยู่ด้านหลังฐานซึ่งต่างยังแสดงรายการ ย้อนกลับ สิ่งที่ฐานเปลี่ยนแปลงไปตั้งแต่จุดสาขา (#21344, 103 กระทำข้างหลัง: 333 ไฟล์ต่อ 8) เมื่อไม่สามารถอ่านรายการการคอมมิตการผสานได้ `e2eSurface` คือ `true` พื้นผิว:

- อินเทอร์เฟซ: โดเมนการเปลี่ยนแปลง `ui` (`src/app/(dashboard)/**` และ `src/shared/components/**`) ส่วนที่เหลือของ `src/app/**` ที่ไม่มี `src/app/api/**` และไม่มีตัวจัดการเส้นทาง (หน้านอกแดชบอร์ด โครงร่าง `globals.css` หน้าข้อผิดพลาด) และชุดขาย `packages/ui-kit/**` ในแต่ละกรณีโดยไม่มีการทดสอบและเอกสาร
- รายการทุกหน้าต้องผ่าน: `src/proxy.ts` และ `src/server/authz/**` (ไปป์ไลน์ authz ตัดสินใจเข้าถึงทุกหน้า รวมถึงวิธีไปยัง `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (การชนของ `next`, `react` หรือ `@playwright/test` เปลี่ยนแอปหรือตัวรันของชุดโปรแกรมเอง), `src/i18n/request.ts` และ `src/i18n/routeNamespaces.generated.json` โดยไม่มีการทดสอบและเอกสาร
- ไฟล์ของชุดของตัวเอง: `tests/e2e/**` ไม่มีไฟล์ `*.test.*` ที่นั่น (`ecosystem`, `protocol-clients` และ `system-failover` เป็นของงานอื่น ๆ Playwright `testMatch` คือ `**/*.spec.ts` ดังนั้นสิ่งที่นับคือข้อกำหนดและโมดูลข้างๆที่พวกเขานำเข้า) `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` และ `scripts/dev/run-next-playwright.mjs` (เซิร์ฟเวอร์ Playwright เริ่มทำงาน)

ไม่ได้ตั้งใจ ดังนั้น PR ดังกล่าวยังคงตรงตามข้อกำหนด E2E ก่อนในชุด omni-queue:

- `package.json` เพียงอย่างเดียว: สคริปต์ของมันเปลี่ยนแปลงบ่อยและไม่เปลี่ยนแอป (การพึ่งพายังเปลี่ยน `package-lock.json` ซึ่งนับด้วย)
- `public/**`: ไฟล์สแตติกที่เซิร์ฟเวอร์ทำหน้าที่เหมือนเดิม
- `src/i18n/messages/**`: ส่วนต่างเฉพาะแค็ตตาล็อกไม่ใช่โค้ด ดังนั้นบิลด์ที่งาน E2E ต้องการไม่ทำงาน และ wave การแปลเป็นของ release
- hooks และร้านค้าที่ใช้ร่วมกันนอกเส้นทางเหล่านั้น: ไม่มีคำนำหน้าเส้นทางใดที่คั่นพวกเขาโดยไม่มีกราฟการนำเข้า
- รหัสแบ็กเอนด์: `src/app/api/**` และตัวจัดการเส้นทาง Next ทุกตัว (`route.ts`, `.tsx`, `.js`, `.mjs`) ที่อื่นภายใต้ `src/app/**` เช่น `src/app/a2a/route.ts` และ `src/app/healthz/route.ts` ตัวจัดการภายใต้ `src/app/(dashboard)/**` จะยังคงอยู่ในโดเมน `ui`

PRs ที่เป็นหนี้เก้าชาร์ดก่อน `Gate / CI` ตั้งแต่เงื่อนไขนี้ นอกเหนือจากคุณลักษณะ PRs บนพื้นผิว:

- การปล่อย PR ถึง `main` เมื่อมันออกจากร่าง: คอมมิตการผสานจะดำเนินการทั้งวงจร
- sync-back PRs (`main` ไปยัง `release/vX.Y.Z` ถัดไป) ซึ่งการผสานนำไฟล์อินเทอร์เฟซหรือรายการใดรายการหนึ่งด้านบน
- หุ่นยนต์ PR จาก `chore/derived-refresh` เมื่อมันเปลี่ยน `config/quality/e2e-timings.json`

ใบเสร็จรับเงิน JSON แต่ละใบจะระบุ SHA ที่เช็คเอาท์ การรันเวิร์กโฟลว์ และความพยายาม CLI ปฏิเสธ checkout/event SHA ที่ไม่ตรงกัน การทดสอบเวิร์กโฟลว์เชื่อมโยงการเป็นสมาชิกนโยบายกับรายการ `needs` ของงานตัดสิน ดังนั้นเลนใหม่หรือที่ถูกลบออกไม่สามารถหายไปอย่างเงียบๆ ได้ ใบเสร็จรับเงินครอบคลุมขั้นตอนการทำงานของตนเอง ไม่ใช่การเผยแพร่ การปรับใช้ หรือภายในของเครื่องสแกนที่ปรึกษาที่มีอยู่ การเปิดใช้งานชื่อเช็คทั้งสองในกฎสาขาเป็นการเปลี่ยนแปลงการดูแลระบบที่แยกจากกัน การเพิ่มงานเหล่านี้ไม่ได้ป้องกันสาขา

### รวมคิว

> **19-11-2569: คิวผสาน Mergify ถูกยกเลิกแล้ว** (การตัดสินใจของเจ้าของ). `.mergify.yml` ไม่ได้กำหนดคิวอีกต่อไปและปฏิเสธคำสั่ง Mergify ที่รวมหรือเขียนคำขอดึงใหม่ Release PRs ถูกรวมเข้าด้วยกันด้วยมือภายใต้ชุดกฎของพื้นที่เก็บข้อมูล "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`) จนกระทั่ง omni-queue ทำงานในโหมดแสดงสด และผ่าน omni-queue หลังจากนั้น ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) การจัดการเวิร์กโฟลว์ของ Mergify แบบร่างที่อธิบายด้านล่างยังคงอยู่ในรูป `ci.yml` และ `quality.yml` แต่ไม่มีการเปิด Mergify แบบร่างอีกต่อไป

ป้ายกำกับ `queue` จะส่ง PR ไปยังคิว Mergify (`.mergify.yml`) Mergify จะเปิดแบบร่าง PR บนสาขา `mergify/merge-queue/`, CI รันการเลือกแบบเต็มที่นั่น และ PR ดั้งเดิมจะรวมเข้าด้วยกันเมื่อ `Gate / CI`, `Gate / Quality` และ `Merge integrity (changelog + generated skills)` ผ่าน

หลังจากการถอนคิว การพุชจะไม่ส่ง PR ใหม่เสมอไป ความคิดเห็น `@mergifyio queue` กับมัน

### PR title/body แก้ไขและกำหนดเป้าหมายใหม่

`ci.yml`, `quality.yml` และ `api-route-typecheck.yml` ฟังเหตุการณ์ `pull_request` `edited` ซึ่ง GitHub ส่งสำหรับสองสิ่งที่แตกต่างกัน:

- **การเปลี่ยนแปลงฐาน** (เป็นเป้าหมายใหม่ เช่นเดียวกับการหยุดปล่อยทุกครั้ง) เหตุการณ์ดำเนิน `changes.base` การรันจะตรวจสอบส่วนหัวบนฐานใหม่ทุกประการเหมือนกับ `synchronize` ในกลุ่มการทำงานพร้อมกันที่ใช้ร่วมกัน ดังนั้นจึงยกเลิกการรันเก่าบนฐานเก่า
- **การแก้ไขชื่อเรื่องหรือเนื้อหา** (`changes.title` หรือ `changes.body` ไม่ใช่ `changes.base`) บอทสร้างหลายรายการต่อคำขอดึง: Mergify เขียนสรุปคิวลงในแบบร่าง CodeRabbit สรุป จากนั้นแอป Blacksmith จะอยู่ส่วนท้าย การรันดังกล่าวต้องใช้กลุ่มการทำงานพร้อมกันของตัวเอง (`-metadata-edit-<run_id>`) ดังนั้นจึงไม่สามารถยกเลิกการรันจริงบนเฮดเดียวกันได้ และทุกงานจะถูกข้าม รวม `Merge integrity` ด้วย การรันจะสรุป `skipped`

เหตุการณ์ `edited` ที่ไม่ตั้งชื่อการเปลี่ยนแปลงใด ๆ จะรันทุกอย่าง

งานที่ข้ามจะถูกตั้งชื่อตามนิพจน์ `name:` ที่ไม่ได้รับการประเมิน ดังนั้นแต่ละงานที่ผู้บริโภคตรวจสอบจะอ่านตามชื่อ (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) จึงมีชื่อนิพจน์ งานที่ข้ามไปของการรันการแก้ไขจะไม่ใช้ชื่อที่ต้องการ และการตรวจสอบของการรันจริงจะเป็นชื่อใหม่ล่าสุดของชื่อนั้นสำหรับกฎสาขา Mergify และ omni-queue การตรวจสอบที่ข้ามด้วยชื่อที่ต้องการจะอ่านว่าส่งผ่านไปยังกฎของสาขาและระบุว่าล้มเหลวในการผสาน ซึ่งยกเลิกคิว #18961 ในหนึ่งรายการ (2026-11-04) omni-queue ไม่อนุญาตให้การรันที่สรุปว่า `skipped` เข้ามาแทนที่การรันจริงบนส่วนหัวนั้น ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ) สัญญาถูกปักหมุดโดย `tests/unit/ci-mergify-candidate.test.mjs` และ `tests/unit/merge-queue/workflows.test.mjs`

### หลักฐานที่เก็บไว้ในตัวลดการยอมรับ

`scripts/quality/validate-release-acceptance.mjs` ลดแผนที่ให้มาและรายการของมัน ไม่ได้กำหนดว่าแผนครอบคลุมไปป์ไลน์การปล่อยที่สมบูรณ์ รายงานตั้งค่าไว้อย่างชัดเจน `releaseAcceptance: false` แม้ว่าแผนนั้นจะเป็น `VERIFIED` ก็ตาม เวิร์กโฟลว์ `release-acceptance.yml` ยังคงใช้การติดตั้งเงา ไม่ใช่บิลด์จริง แพ็คเกจ การบูต หรือใบเสร็จรับเงินโปรโมชัน

CLI กำหนดให้ `--evidence-root` เพื่อตรวจสอบหลักฐานที่เก็บไว้ ไฟล์ได้รับการแก้ไขเป็น `<evidence-root>/<artifact_id>/<member>` และแฮชเป็น SHA-256 บันทึก PASS ที่ไม่มีหลักฐาน ไฟล์สูญหายหรือมีการเปลี่ยนแปลง เส้นทางที่ไม่ปลอดภัย หรือลิงก์สัญลักษณ์จะป้องกันการตรวจสอบ ไฟล์ที่หายไปไม่เท่ากับบันทึกที่สำเร็จที่ว่างเปล่า การตรวจสอบ SHA/run/attempt ที่มีอยู่ยังคงเป็นอิสระ: ไบต์ที่ตรงกันไม่สามารถช่วยเหลือใบเสร็จเก่าได้ ความสมบูรณ์ของไฟล์ไม่ใช่ข้อพิสูจน์ถึงความถูกต้องของการดำเนินการหรือการส่งเสริมสิ่งประดิษฐ์

### สินค้าคงคลังสแกนแบบคงที่

สินค้าคงคลัง npm-alias เวอร์ชันและการเป็นสมาชิก static-scan อยู่ใน `config/quality/gate-manifest.json` เรียกใช้ `npm run check:gate-manifest` เพื่อตรวจสอบชื่อสคริปต์และคำสั่งที่ตรงกับ `package.json`; การเพิ่ม การลบ และการดริฟต์คำสั่งจะล้มเหลวทั้งงาน hook ในเครื่องและงานการเปลี่ยนแปลงการจัดประเภทใน CI นามแฝงไม่ใช่งานเวิร์กโฟลว์ อินสแตนซ์เมทริกซ์ หรือกรณีทดสอบ: จำนวนเหล่านี้ต้องไม่แสดงให้ใช้แทนกันได้

ใช้ `npm run quality:scan -- --list` หรือ `npm run quality:scan:fast -- --list` เพื่อตรวจสอบนามแฝงที่เลือกโดยไม่ต้องดำเนินการ รันเนอร์เรียกใช้จุดเข้าใช้งาน npm ดังนั้นรันไทม์ (รวมถึง Bun ที่กำหนดค่าไว้) จึงยังคงอยู่ รายการบันทึกนามแฝงภายนอกโปรไฟล์เหล่านั้นตามที่เรียกใช้แยกต่างหาก และคำสั่งการบำรุงรักษาไม่ได้รับอนุญาตในโปรไฟล์การสแกนแบบอ่านอย่างเดียว

โปรไฟล์เหล่านี้ครอบคลุมเฉพาะการสแกนแบบคงที่เท่านั้น พวกเขาไม่รับรองการทดสอบผลิตภัณฑ์ ความครอบคลุม บรรจุภัณฑ์ การตรวจสอบภายนอก หรือการยอมรับการเปิดตัวเต็มรูปแบบของผู้สมัคร การรับเวิร์กโฟลว์ใช้ `config/quality/admission-policy.json` และ `scripts/quality/admission-verdict.mjs` ที่เชื่อมโยง โปรไฟล์ผู้สังเกตการณ์การเปิดตัวยังคงแยกจากกัน ตรวจสอบเช็คและใบเสร็จรับเงินที่เกี่ยวข้องอย่างอิสระ คำสั่งสแตติกของผู้สังเกตการณ์แบบเต็มจะถูกประกาศใน `config/quality/release-green-static-profile.json` รวมถึง `audit:deps` การเลือกการทดสอบการกลายพันธุ์ และการตรวจสอบการแปล ตัวโหลดตรวจสอบคำสั่ง npm กับ package.json และการประกาศ CI/Quality แบบโมเดล มันปฏิเสธการดริฟท์แทนที่จะดำเนินการโทเค็นเชลล์เป็นอาร์กิวเมนต์ เอาต์พุต SKIP/INCOMPLETE ของสแกนเนอร์ที่จำเป็นไม่สามารถสร้าง PASS ได้ โปรไฟล์จะบันทึกข้อยกเว้นภายนอกและไม่ได้แทนที่ความครอบคลุมที่โฮสต์ เมทริกซ์ทดสอบ แพ็กเกจ หรือหลักฐานการใช้งาน รายการร้อยแก้วด้านล่างเป็นข้อมูลอ้างอิง ไม่ใช่ข้อพิสูจน์ว่าประตูวิ่งจริง

สคริปต์อยู่ภายใต้ `scripts/check/` (ประตูนโยบาย) และ `scripts/quality/` (เครื่องมือวงล้อ) แหล่งที่มาของความจริง CI คือ `.github/workflows/ci.yml`

### ปล่อยเส้นทางด่วน PR (`quality.yml`)

`.github/workflows/quality.yml` เติมเต็ม CI บน main/release PRs, พุชไปที่ `main`, จัดส่งและรวมกลุ่ม PRs ใช้การตรวจสอบด่วนแบบกรองพาธ โครงสร้างที่ซ้ำกันที่ปิดใช้งานอย่างถาวรถูกลบออก การตรวจสอบ build/package/boot จริงจะยังคงอยู่ใน CI ชุดหน่วยและ vitest ทำงานเฉพาะใน CI (`Unit Tests (N/16)` และ `Vitest`)

| งาน                                              | ขอบเขต                                                                                                          | การปิดกั้น          |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- | ------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; การอ้างอิงเอกสาร API และเอกสารทั้งหมด                                                            | ใช่                 |
| `Fast Quality Gates`                             | รหัส PRs; การตรวจสอบแบบคงที่ไม่มีการรันงาน ci.yml, วงล้อรหัสใหม่, วงล้อ TS7, การทดสอบพี่น้องที่ถูกลืม (คำแนะนำ) | ใช่                 |
| `Impacted unit tests (TIA shadow)`               | รหัส PRs; หน่วยทดสอบผลกระทบการเปลี่ยนแปลงเพื่อเป็นหลักฐานสำหรับ #8084 (นอก `Gate / Quality`)                    | เลขที่              |
| `Merge integrity (changelog + generated skills)` | PRs ที่ไม่ใช่ร่าง ; บันทึกการเปลี่ยนแปลงและการซิงค์ทักษะที่สร้างขึ้น                                            | ใช่ รวมทั้งส้อมด้วย |

#### รายงานผลการตรวจพี่น้องที่ถูกลืม

`npm run check:forgotten-sibling-tests` ทำงานเป็นขั้นตอนคำแนะนำของ `Fast Quality Gates` และนำตัวแก้ไขการนำเข้ากลับมาใช้ใหม่เบื้องหลังแมปการทดสอบผลกระทบ สำหรับทุกโมดูลการผลิตที่เปลี่ยนแปลง ระบบจะรายงานลูกโซ่ `changed module/symbol -> static consumer -> candidate sibling test` ที่กำหนดไว้ เมื่อการทดสอบผู้สมัครไม่อยู่ในส่วนต่างคำขอดึง สรุป Markdown และผลลัพธ์ JSON จะยังคงอยู่เป็นส่วนเวิร์กโฟลว์ `forgotten-sibling-tests` สำหรับการสอบเทียบก่อนที่จะเริ่มใช้การบล็อกใดๆ

การส่งออกซ้ำแบบ Barrel และการนำเข้าแบบไดนามิกเป็นเพียงการวินิจฉัยความละเอียดเท่านั้น พวกเขาไม่เคยสร้างการค้นพบที่ปิดกั้น ตรวจสอบข้อยกเว้นอยู่ใน `config/quality/forgotten-sibling-allowlist.json` แต่ละรายการจะต้องตั้งชื่อการทดสอบผู้บริโภคและผู้สมัคร ให้เหตุผลเฉพาะ และเชื่อมโยงปัญหา GitHub หรือคำขอดึง รายการที่มีรูปแบบไม่ถูกต้องปิดไม่สำเร็จ ข้อยกเว้นไม่สามารถระงับการทดสอบผู้สมัครที่ถูกลบหรือส่วนต่างที่เพิ่ม `.skip`/`.todo`; การยืนยันที่อ่อนแอลงและการมาสก์อื่น ๆ ยังคงเป็นของเกต `check:test-masking` ที่ปิดกั้นอย่างอิสระ

### งาน: `lint`

รันสำหรับการเปลี่ยนแปลงโค้ดใน PRs ที่ยอมรับเป็น `main` หรือ `release/**` บล็อกผสานเมื่อล้มเหลว

| สคริปต์ (`npm run ...`)           | ตรวจสอบ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | การปิดกั้น                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | เวอร์ชัน Node.js อยู่ในช่วงที่รองรับ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ใช่                                       |
| `check:cycles`                    | การนำเข้าแบบวงกลมทั่วทั้ง `src/` + `open-sse/` (อิง AST, tsconfig `paths` แก้ไขแล้ว) Bare ออก 1 เมื่อใดก็ตามที่มีรอบใด ๆ อยู่ (ปิดล้มเหลวตั้งแต่ #15281) และแสดงรายการ SCCs `check:cycles:ratchet` (สิ่งที่ CI ทำงาน) บล็อกเมื่อจำนวนเกินเพดาน `metrics.cycles` ใน `quality-baseline.json` — ปัจจุบัน 14, `direction: down` ดังนั้นจึงสามารถตกได้เท่านั้น (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ใช่ (วงล้อ)                               |
| `check:boundary`                  | การเชื่อมต่อ `open-sse → src` : การนำเข้าไฟล์ต่อไฟล์ที่ไม่ซ้ำกันจากเอ็นจิ้นไปยังแอป (`scripts/quality/measure-boundary.mjs`; รายการขอบคืองานค้างในการแก้ไข v4 core/module-split ) รายงานคำแนะนำ Bare = (เหมือนกับ `quality:boundary`) `check:boundary:ratchet` (สิ่งที่ CI ทำงาน รวมถึงใน `quality.yml` fast-gates ratchet loop) บล็อกเมื่อจำนวนเกินเพดาน `metrics.boundaryOpenSseToSrc` ใน `quality-baseline.json` — seeded ที่ 771 ที่วัดได้ `direction: down`; `--update` ลดระดับลงเท่านั้น ฐานสัมพัทธ์บน PRs (`--base-ref` ดูด้านล่าง)                                                                                                                                                                                                                                                                                                    | ใช่ (วงล้อ)                               |
| `check:route-validation:t06`      | มีสกีมา Zod ในทุกเส้นทาง (นโยบายระดับ 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ใช่                                       |
| `check:any-budget:t11`            | จำนวน `@ts-expect-error // any` ไม่เกินงบประมาณ (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ใช่                                       |
| `check:provider-consistency`      | ผู้ให้บริการทุกรายใน `providers.ts` มีรายการที่ตรงกันใน `providerRegistry.ts` (และในทางกลับกัน ภายในรายการที่อนุญาต)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ใช่                                       |
| `check:model-lifecycle`           | ตารางเส้นทางที่ดูแลรักษาด้วยมือทั้งสามตารางจะสอดคล้องกับสแน็ปช็อตวงจรการใช้งานที่เช็คอิน (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ไม่มีคะแนน id ที่เลิกใช้ซึ่ง `REGISTRY` สามารถกำหนดเส้นทางได้ ทุกเป้าหมาย `BUILT_IN_ALIASES` มีอยู่ใน `REGISTRY` และไม่มีอยู่ในสแน็ปช็อต id ที่เลิกใช้แล้ว รหัสที่เลิกใช้งานทุกรหัสที่ยังอยู่ใน `REGISTRY` จะถูกส่งต่อหรือแสดงเป็น `allowedRetiredInCatalog`; และไม่มีแหล่งที่มาหรือเป้าหมาย `DEFAULT_DEGRADATION_MAP` ปรากฏขึ้นในสแน็ปช็อตนั้น สิ่งนี้ไม่ได้พิสูจน์ว่าปัจจุบันโมเดลให้บริการโดยอัพสตรีมแบบสด ออฟไลน์ — เปรียบเทียบกับ `config/quality/model-lifecycle.json` รีเฟรชด้วยมือด้วย `npm run quality:refresh-model-lifecycle` (เครือข่าย ไม่ได้ต่อสายเข้ากับ CI) `allowedRetiredInCatalog` เป็นวงล้อที่เหนื่อยหน่าย: เพิ่มรายการที่มีปัญหาในการติดตามเท่านั้น                                | ใช่                                       |
| `check:fetch-targets`             | ทุก `fetch("/api/...")` ใน `src/` ฝั่งไคลเอ็นต์จะแปลงเป็น `route.ts` จริง                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ใช่                                       |
| `check:deps`                      | `npm install` -able deps ทั้งหมดในทุก ๆ `package.json` ใน repo อยู่ใน `dependency-allowlist.json`; แพ็คเกจใหม่ที่ไม่ได้ปักหมุดหรือ slopsquatted ถูกตั้งค่าสถานะ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ใช่                                       |
| `audit:deps`                      | การตรวจสอบ npm ของไฟล์ล็อคอิสระทั้งห้าไฟล์ (root, Electron, ปลั๊กอิน OpenCode v1/v2 และผู้ให้บริการ) คำแนะนำระดับสูงและสำคัญจะบล็อกคำขอดึงที่เปลี่ยน `package.json` หรือ `package-lock.json` ของรูทเหล่านั้น และทุก ๆ การรันที่ไม่ใช่ PR (Release-Green ทุกคืนจะเปิดฐาน-สีแดง) คำขอดึงอื่นๆ จะได้รับคำเตือน ข้อยกเว้นที่ได้รับการตรวจสอบและหมดอายุใน `config/quality/dependency-audit-exceptions.json` (แชร์กับ `check:vuln-ratchet`) สามารถครอบคลุมคำแนะนำที่ไม่สำคัญของแพ็คเกจสำหรับนักพัฒนาเท่านั้น ดู "ข้อยกเว้นคำแนะนำในการพึ่งพา" ด้านล่าง การตรวจสอบที่ขาดหายไปหรือล้มเหลวคือ INCOMPLETE และบล็อก แฮชการล็อกตามขอบเขตและรายงานจะยังคงอยู่                                                                                                                                                                                              | ใช่                                       |
| `check:lockfile`                  | ความสมบูรณ์ของทุก `package-lock.json` ที่ถูกติดตาม (แพ็คเกจ root, Electron และ OpenCode ) รีจิสทรี — https, แฮชความสมบูรณ์, ไม่มีการแทนที่โฮสต์                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ใช่                                       |
| `check:licenses`                  | รายการที่อนุญาตของใบอนุญาต SPDX สำหรับการขึ้นต่อกันของการผลิต                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ใช่                                       |
| `check:tracked-artifacts`         | ไม่มีการสร้างสิ่งประดิษฐ์ / ลิงก์สัญลักษณ์ `node_modules` ที่คอมมิต (ยังรันใน husky pre-commit; pre-push นั้นเบาโดยเจตนา — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ใช่                                       |
| `check:ai-attribution`            | ไม่มีตัวอย่าง AI/bot `Co-Authored-By` หรือส่วนท้ายของการสร้าง AI ใน PR คอมมิต ชื่อ หรือเนื้อหา — Hard Rule #16 (ใน `quality.yml` fast-gates loop สำหรับ PR→ `release/**` — อ่านเพย์โหลดเหตุการณ์ no-op off PRs — และขั้นตอน PR-only ใน `ci.yml` lint สำหรับ PR→ `main`; นอกจากนี้ อนุญาตให้มีผู้เขียนร่วม `commit-msg` #14436                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:vitest-exclusions`         | การแยก Vitest ทุกรายการจะตั้งชื่อปัญหาการติดตามและปรากฏใน `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ใช่                                       |
| `check:file-size`                 | ไฟล์ต้นฉบับ (`.ts`/`.tsx` ใน `src/`, `open-sse/`, `electron/`, `bin/`) จะอยู่ภายใน `cap` และไฟล์ทดสอบ (`*.test.ts(x)`) ภายใน `testCap`; ไฟล์ที่ถูกแช่แข็งใน `file-size-baseline.json` (`frozen` / `testFrozen`) จะต้องไม่ใหญ่เกินขนาดที่บันทึกไว้                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ใช่                                       |
| `check:error-helper`              | การตอบสนองข้อผิดพลาดใน executors/handlers ใช้ `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | ใช่                                       |
| `check:migration-numbering`       | ชื่อไฟล์การย้ายข้อมูล: ซีรีส์ `001`–`241` เก่าถูกระงับ และไฟล์ใหม่คือ `YYYYMMDDHHMMSS_<description>.sql` เมื่อเทียบกับฐาน PR จะปฏิเสธการย้ายข้อมูลที่ถูกลบออก การเปลี่ยนชื่อโดยไม่มีรายการความเข้ากันได้ และการย้ายที่ไม่อยู่ในลำดับหรือแก้ไขซึ่งสคีมาสุดท้ายไม่เปลี่ยน นอกจากนี้ยังรันใน hook pre-commit ของ Husky เมื่อการคอมมิตแบ่งไฟล์ภายใต้ `src/lib/db/migrations/` (ชื่อ รายการซ้ำ และซีรีส์ที่ตรึงไว้เท่านั้น การเปรียบเทียบกับฐานจะยังคงอยู่ใน CI — #20578)                                                                                                                                                                                                                                                                                                                                                                          |
| `check:public-creds`              | ไม่มีตัวอักษร OAuth `client_id`/`client_secret` หรือ Firebase Web คีย์ภายนอก `publicCreds.ts` (กฎยาก #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ใช่                                       |
| `check:db-rules`                  | ไม่มี SQL แบบดิบภายนอกโมดูล `src/lib/db/` ไม่มีการนำเข้าบาร์เรลจาก `localDb.ts` (กฎยาก #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ใช่                                       |
| `check:known-symbols`             | ผู้ดำเนินการของผู้ให้บริการ กลยุทธ์การกำหนดเส้นทาง และนักแปลที่ลงทะเบียนในตารางการจัดส่งตรงกับไฟล์บนดิสก์ — ไม่มีสัญลักษณ์ที่ถูกละเลยหรือไม่ได้ประกาศ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ใช่                                       |
| `check:route-guard-membership`    | ทุกเส้นทางที่สร้างกระบวนการลูกจะถูกจำแนกตาม `isLocalOnlyPath()` (กฎยาก #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ใช่                                       |
| `check:test-discovery`            | ไฟล์ `*.test.ts` / `*.spec.ts` ทุกไฟล์ใน repo จะถูกรวบรวมโดยผู้ทดสอบอย่างน้อยหนึ่งคน (วงล้อ: รายการเด็กกำพร้าใน `test-discovery-baseline.json` สามารถย่อขนาดได้เท่านั้น)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ใช่                                       |
| `check:test-tla-order`            | ไม่มีไฟล์ `node:test` ภายใต้ `tests/unit` ที่ลงทะเบียนการทดสอบ เข้าสู่ระดับบนสุด `await` จากนั้นลงทะเบียนเพิ่มเติม (#18045; ratchet: `test-tla-order-allowlist.json` สามารถย่อขนาดได้เท่านั้น)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | ใช่                                       |
| `check:agent-skills-sync`         | อาร์ติแฟกต์ทักษะตัวแทนที่สร้างขึ้นตรงกับแค็ตตาล็อกแหล่งที่มา (ไม่มีการเบี่ยงเบน) โหมดวางจำหน่ายจะตรวจสอบทุกทักษะ คุณลักษณะ PR (โหมด `pr` ) ตรวจสอบเฉพาะทักษะที่มีข้อความที่สร้างขึ้นซึ่งแก้ไข — ดู [ไฟล์ที่สร้างขึ้นและพื้นฐานที่ได้รับ](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:provider-asset-provenance` | ผู้ให้บริการ logos/assets มีรายการแหล่งที่มาที่บันทึกไว้                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `lint:json`                       | ไฟล์กำหนดค่า JSON จะแยกวิเคราะห์และเป็นไปตามกฎ repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `typecheck:core`                  | การรวบรวม TypeScript โดยไม่มีข้อผิดพลาด (คำเตือนคำแนะนำเท่านั้น)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | ใช่                                       |
| `typecheck:noimplicit:core`       | การมองไปข้างหน้าอย่างเข้มงวด `noImplicitAny` — ; ไซต์การโทรที่มีอยู่แล้วจำนวนมากยังต้องการคำอธิบายประกอบ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | **ที่ปรึกษา** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` กำหนดขอบเขตไว้ที่ `src/app/(dashboard)/**` (#7033) — รายการที่อนุญาต 27 ไฟล์ที่รวบรวมไว้ของ `typecheck:core` ไม่รวมแดชบอร์ดใด ๆ TSX และ `next build` ไม่เคยพิมพ์ตรวจสอบมันเช่นกัน (`next.config.mjs` ตั้งค่า `ignoreBuildErrors: true`) ดังนั้นการถดถอยตัวระบุเด็กกำพร้าที่นั่น (#6625/#6909) ไม่สามารถมองเห็นได้ CI แตกต่างกับเส้นฐานการนับ per-file/per-TS-code ที่แช่แข็ง (`config/quality/dashboard-typecheck-baseline.json` รูปแบบการบังคับใช้เก่าเช่นเดียวกับ `check:known-symbols`) — เฉพาะข้อผิดพลาด NEW ที่เกินกว่าการนับพื้นฐานที่ล้มเหลวเกต วงล้อลงด้วย `--update` เมื่อแก้ไขข้อผิดพลาดที่มีอยู่แล้ว                                                                                                                                                                                                                         | ใช่                                       |
| `check:build-typecheck`           | ตรวจสอบประเภทการผลิตทั้งแอป `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) รายการ 27 ไฟล์ที่อนุญาตของ Surface `typecheck:core` และประตูแดชบอร์ดไม่ครอบคลุม แตกต่างกับ `config/quality/build-typecheck-baseline.json`; การนับใหม่หรือที่เพิ่มขึ้นต่อ- (ไฟล์, รหัส) ล้มเหลว การนับที่ต่ำกว่าขอให้คุณวงล้อ `--update` ปฏิเสธในขณะที่การรันมีคู่ใหม่หรือคู่ที่ยกขึ้น เว้นแต่ว่า `--force-regressions` จะถูกส่งผ่าน และปฏิเสธไฟล์ที่ถูกปิดเสียงใหม่ เว้นแต่ว่าจะส่งผ่าน `--force-nocheck` ดังนั้นการขยายเส้นฐานให้กว้างขึ้นให้เป็นสีเขียวและให้ความเงียบถาวรจึงเป็นการกระทำโดยเจตนาที่แยกจากกัน `--force` เปลือยถูกปฏิเสธ นอกจากนี้ ยังสแกนขอบเขตบิลด์สำหรับ `@ts-nocheck` กับ `config/quality/ts-nocheck-baseline.json` เนื่องจากไฟล์ที่ใช้งานจะไม่รายงานการวินิจฉัยเลย มิฉะนั้นจะมองไม่เห็นทุกเกต | ใช่                                       |

#### โปรแกรมตรวจสอบการพิมพ์สองโปรแกรมตอบต่างกัน

`typecheck:core` และ `check:build-typecheck` คอมไพล์โปรแกรมที่แตกต่างกันภายใต้ตัวเลือกที่แตกต่างกัน และไฟล์เดียวกันสามารถล้างได้ในไฟล์หนึ่งและเต็มไปด้วยข้อผิดพลาดในอีกไฟล์หนึ่ง

`tsconfig.build.json` ตั้งค่า `"strict": false` ดังนั้น `noImplicitAny` จึงปิดอยู่ การกำหนดค่าหลักจะรวบรวมรายการที่อนุญาต 27 ไฟล์ที่คัดสรรแล้วพร้อมตัวเลือกที่เข้มงวดกว่าและเป็นไปตามกราฟการนำเข้าของแต่ละรายการ ดังนั้นไฟล์ที่ไม่เคยปรากฏในโปรแกรมบิลด์จะยังคงถูกตรวจสอบอยู่ที่นั่น

ผลที่ตามมามีความสำคัญเมื่อตัดสินว่าไฟล์ถูกพิมพ์หรือไม่:** การวินิจฉัยเป็นศูนย์ภายใต้ `check:build-typecheck` ไม่ได้หมายความว่าเป็นศูนย์** . การปอก `@ts-nocheck` จากไฟล์ 26 ไฟล์แสดงให้เห็นว่า 23 ไฟล์นั้นสะอาดในโปรแกรมบิลด์ สิบหกรายการพบข้อผิดพลาดโดยนัยประมาณ 120 รายการในส่วนที่เข้มงวด ตรวจสอบทั้งสองอย่างก่อนที่จะเรียกไฟล์ให้สะอาด

### งาน: `quality-gate`

ทำงานหลังจาก `lint` (อ่านรายงาน ESLint ของงาน lint) ควบคู่ไปกับ unit shards และ `test-coverage`: มันไม่รอการครอบคลุม บล็อกผสานเมื่อล้มเหลว

| สคริปต์                      | ตรวจสอบ                                                                                                                                                            | การปิดกั้น           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `quality:collect`            | ปล่อย `quality-metrics.json` (ESLint warning/error นับจากรายงานของงาน lint, ความครอบคลุมของ OpenAPI และ i18n UI ; ไม่มีรายงานความครอบคลุมในงานนี้)                 | ใช่ (ต้นทางของวงล้อ) |
| `quality:ratchet`            | แต่ละเมตริกใน `quality-baseline.json` ยกเว้น `coverage.*` ไม่ได้ถดถอย (`--allow-missing --except coverage.`; ESLint คำเตือน ≤ baseline)                            | ใช่                  |
| `check:duplication`          | การทำสำเนาโค้ด (jscpd@4) ไม่เกินค่าพื้นฐานใน `quality-baseline.json`                                                                                               | ใช่                  |
| `check:complexity`           | ความซับซ้อนของไซโคลมาติกระดับไฟล์ไม่เกินขีดจำกัด (core ESLint `complexity` + `max-lines-per-function`)                                                             | ใช่                  |
| `check:cognitive-complexity` | วงล้อความซับซ้อนทางปัญญา (`eslint-plugin-sonarjs`) — แยก ESLint ผ่าน; CI รันทั้งสองแบบรวมเป็นขั้นตอน `check:complexity-ratchets` เดียว                             | ใช่                  |
| `check:dead-code`            | วงล้อส่งออก / ไฟล์ที่ไม่ได้ใช้ (knip) จะไม่ถดถอยเทียบกับพื้นฐาน                                                                                                    | ใช่                  |
| `check:compression-budget`   | การบีบอัดงบประมาณเกณฑ์มาตรฐาน — ต่อพื้นประหยัดโทเค็นต่อเครื่องยนต์ต้องไม่ถดถอย                                                                                     | ใช่                  |
| `check:type-coverage`        | วงล้อชนิดเปอร์เซ็นต์ (`type-coverage`) ไม่ถดถอย ส่วนใหญ่ย่อย `typecheck:noimplicit:core`                                                                           | ใช่                  |
| `check:codeql-ratchet`       | จำนวนการแจ้งเตือน CodeQL ที่เปิดไม่ถดถอย (อ่านผ่าน `gh api`; ข้ามอย่างสง่างามโดยไม่มีโทเค็น) จังหวะการรีเฟรช — และทริกเกอร์แบบแมนนวล: ดู "CodeQL ratchet" ด้านล่าง | ใช่                  |
| `check:type-scale-ratchet`   | ขนาดประเภท Kit: ขนาดต่ำกว่า 12 px และ `font-bold` ใน `src/` จะลดลงเท่านั้น (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ยังอยู่ในฮุกที่กระทำล่วงหน้าด้วย       | ใช่                  |

#### วงล้อความคุ้มครองทำงานใน `test-coverage`

ตัวชี้วัด `coverage.*` ของ `quality-baseline.json` ไม่ได้ถูกตัดสินใน `quality-gate` งาน `test-coverage` ("ความครอบคลุม") จะตัดสินตัวเองทันทีหลังจากขั้นตอนที่สร้างรายงานที่ผสาน (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` เก็บหน่วยเมตริกที่ชื่อขึ้นต้นด้วยคำนำหน้า ส่วน `--except <prefix>` เก็บหน่วยเมตริกอื่นๆ ทั้งหมด (`scripts/quality/lib/metric-filter.mjs`) ด้วย `--only coverage.` ตัวสะสมจะอ่านสรุปความครอบคลุมและไม่มีอะไรอื่น: ไม่มีการเดิน ESLint และไม่มีสิ่งประดิษฐ์ที่เป็นขุย ดังนั้น `test-coverage` จึงไม่ขึ้นอยู่กับ `lint`
- การรันใน `test-coverage` นั้นเข้มงวด: ไม่มี `--allow-missing` ดังนั้นการวัด `coverage.*` ของเส้นพื้นฐานที่รายงานไม่มีอยู่จึงทำให้งานล้มเหลว ตัวกรองที่ไม่เลือกเมตริกพื้นฐาน (พิมพ์ผิดในคำนำหน้า) จะออกจาก 2 แทนที่จะส่งผ่านโดยมีเมตริกเป็นศูนย์
- ทุกตัวชี้วัดของเส้นฐานจะถูกตัดสินโดยงานใดงานหนึ่งจากสองงานเท่านั้น `tests/unit/build/quality-ratchet-coverage-split.test.mjs` อ่านค่าพื้นฐานและ `ci.yml` และล้มเหลวเมื่อทั้งสองส่วนทับซ้อนกันหรือละเมตริกไว้

เหตุใดจึงแยก: `quality-gate` เคยรอ `test-coverage` เพียงเพื่ออ่านสรุปความครอบคลุม ซึ่งทำให้งานทั้งหมดอยู่ที่จุดสิ้นสุดของเส้นทางวิกฤติ CI และ `--allow-missing` ของมันเปลี่ยนรายงานความครอบคลุมที่ขาดไปเป็นวงล้อความครอบคลุมที่ถูกข้าม เฟืองที่กำหนดได้ในขณะนี้จะทำงานไม่ว่าอะไรจะเกิดขึ้นกับชิ้นส่วนหน่วยหรืองานการครอบคลุม การถดถอยความครอบคลุมล้มเหลวในงาน `test-coverage` (ตรวจสอบ "ความครอบคลุม") ไม่ใช่ "Quality Ratchet" อีกต่อไป

#### ความครอบคลุมของหน่วย: รวมต่อส่วนแบ่งข้อมูล

ส่วนแบ่ง `test-unit` แต่ละส่วนจะพับการครอบคลุม V8 ดิบของตัวเอง และ `test-coverage` จะพับผลลัพธ์ 16 รายการลงในรายงานที่ตัดสินใจ ในทุกเหตุการณ์ (คำขอดึง, การพุช, ผู้สมัครแบบ omni-queue, `merge_group`, การจัดส่ง):

- แต่ละชาร์ดรันชุดด้วยการครอบคลุม V8 แบบดิบ ปิดผนึก (`prepare-v8-coverage.mjs pack`) พับสิ่งประดิษฐ์ที่ปิดผนึกเป็นการรวมบางส่วน (`prepare-v8-coverage.mjs merge-shard` พร้อมการรับเข้า การตรวจสอบ และการพับ `prepare` ใช้) และอัปโหลดเป็น `coverage-partial-<attempt>-<shard>` บางส่วนมีรายการดิบที่ปิดผนึกซึ่งถูกพับมาจาก (`pack-manifest.json`, byte for byte) ชิ้นส่วนสีเขียวไม่ได้อัปโหลดสิ่งอื่นใด ส่วนสีแดงยังคงอัปโหลดไฟล์ Raw เป็น `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` เลือกผู้ผลิตของแต่ละชาร์ดด้วย `select-v8-coverage.mjs <receipt> 16 partial` (ความพยายามครั้งล่าสุดของชาร์ด ประสบความสำเร็จด้วยการบรรจุ ผสานและอัปโหลดขั้นตอนการทำ: กฎที่สิ่งประดิษฐ์ดิบปฏิบัติตามภายใต้นโยบายการรับของตัวเอง `v8-shard-partial-provenance-v1`) ดาวน์โหลด 16 บางส่วนเหล่านั้นด้วยรหัสสิ่งประดิษฐ์ พับมัน (`prepare-v8-coverage.mjs combine`) และแสดงรายงาน c8 ด้วยเกณฑ์และวงล้อความครอบคลุมด้านบน

มันปิดไม่สำเร็จ `combine` หยุดงานก่อนที่ c8 จะทำงานเมื่อบางส่วนหายไป มีความพยายามอีกครั้ง เรียกใช้หรือผู้สมัคร ถูกแก้ไข (แพ็กหรือแฮชดิบ) เป็นสิ่งประดิษฐ์ดิบภายใต้ชื่อของบางส่วน ไม่ใช่ใบเสร็จรับเงินที่เลือก ถูกผสานภายใต้รูทการชำระเงินอื่นที่ไม่ใช่รูทอื่น หรือระบุอินพุตดิบ ไบต์ หรือแหล่งที่มาของผู้สมัครนอกเหนือจากรายการปิดผนึกที่มันมีอยู่ `prepare` และ `merge-shard` ปฏิเสธบางส่วนภายใต้ชื่อ raw artifact และทุกชาร์ดที่คาดหวังจะต้องนำมาซึ่งการครอบคลุมที่มีเครื่องมือ การตรวจสอบกับไฟล์ Manifest ที่ปิดผนึกถือเป็นการประกาศ: เป็นการพิสูจน์ว่าบางส่วนและไฟล์ Manifest ที่อยู่ในนั้นสอดคล้องกัน ไม่ใช่ว่าบางส่วนถูกพับออกจากไฟล์ Raw เหล่านั้น ดังนั้นการปลอมแปลงบางส่วนและปิดผนึกอีกครั้งด้วยไฟล์ Manifest ที่ตรงกันจะผ่านไป เช่นเดียวกับสิ่งประดิษฐ์ดิบที่ปลอมแปลงผ่านมาก่อน `tests/unit/build/v8-shard-partials.test.mjs` และ `tests/unit/build/v8-partial-selection.test.mjs` ปักหมุดการปฏิเสธ `tests/unit/build/ci-coverage-per-shard.test.mjs` ปักหมุดเวิร์กโฟลว์และรันขั้นตอนตั้งแต่ต้นจนจบ

วัดจากการวิ่งจริง (46251359087 และ 46277472990): บางส่วนมีน้ำหนัก 25–29 MB โดยที่สิ่งประดิษฐ์ดิบของชิ้นส่วนมีน้ำหนัก 2.6–2.8 GB ชิ้นส่วนทำงานนานกว่า 40–70 วินาที: `merge-shard` ใช้เวลา 55–90 วินาที และการอัปโหลดแบบดิบที่แทนที่จะใช้เวลา 15–26 วินาที ชิ้นส่วนที่ช้าที่สุดที่วัดด้วยการผสานภายในใช้เวลา 27.8 นาที ประมาณ 7 ชิ้นภายใต้ขีดจำกัด `test-unit` ที่ 35 (ในทุกเหตุการณ์) ขั้นตอนการผสานมีสองเพดาน ดังนั้นการผสานที่ค้างอยู่จึงล้มเหลวในขั้นตอนนี้ และชาร์ดยังคงเก็บไฟล์ Raw ไว้: คำสั่งรันภายใต้ `timeout --kill-after=30s 300` ภายในเชลล์ของงาน และ `timeout-minutes` 6 นาทีของขั้นตอนยังคงเป็นแบ็คสต็อปของ runner agent เพดานของตัวแทนเพียงอย่างเดียวไม่ทำงานเมื่อส่วนที่ 3 ของผู้สมัคร b156 หยุดทำงาน (งาน 142010779551 ยกเลิกที่ขีดจำกัดงานใน 30 นาทีต่อมา) ฮีปของมันคือ 2,048 MB ต่อ V8 แยก: เธรดหลักและเธรดการตรวจสอบสูงสุด 4 เธรดจะอยู่ภายใน 16 GB ของนักวิ่ง โดยที่ 8192 MB แต่ละอันอนุญาตให้ 40 GB เวลากลับมาใน `test-coverage`: มันไม่ดาวน์โหลดสิ่งประดิษฐ์ดิบอีกต่อไป (126–259 s; 211 MB ของบางส่วนแทนที่จะเป็น 21.8 GB) จะไม่ปล่อยดิสก์นักวิ่งก่อนอีกต่อไป (52–147 วินาที; นักวิ่งที่โฮสต์มี 87 GB ฟรีก่อนที่ขั้นตอนนั้นจะรัน) และไม่รันการพับแบบดิบอีกต่อไป ซึ่งทำให้ Merge + รายงานเกต + 711–764 วิ; `combine` ใช้เวลา 26–29 วินาที

**การเปลี่ยนแปลงหนึ่งครั้งในตัวเลข** การพับต่อชาร์ดเห็นด้วยกับการพับเต็มของอินพุตดิบทุกจำนวนในการนับการดำเนินการที่ทุกออฟเซ็ตของทุกฟังก์ชัน (ฟังก์ชัน 87,079 ฟังก์ชันเมื่อเปรียบเทียบกับการรันครั้งนั้น ไม่มีที่มีการนับที่แตกต่างกัน) และอื่นๆ ในคำสั่ง บรรทัด และฟังก์ชัน ซึ่งเหมือนกัน มันไม่เห็นด้วยกับวิธีการซ้อนช่วงที่อยู่ติดกัน: ไลบรารีผสานจะรวมช่วงที่อยู่ติดกันซึ่งมีจำนวนเท่ากันในทุกขั้นตอน ดังนั้นการซ้อนจะขึ้นอยู่กับลำดับที่ตัวอย่างมาบรรจบกัน และ c8 นับหนึ่งสาขาต่อช่วง ในการรันครั้งนั้น จำนวนพับต่อชาร์ดนับสาขาที่ครอบคลุมเพิ่มขึ้น 1,360 สาขา และสาขาทั้งหมดเพิ่มขึ้น 1,359 สาขา: 84.86% กลายเป็น 84.93% (+ 0.07 จุด) เป็นการเปลี่ยนวิธีการเพียงครั้งเดียว ไม่ใช่เสียงรบกวน: การเรียงลำดับอินพุตเดียวกันของการพับเต็มใหม่จะย้ายจำนวนสาขาสูงสุด 5 ใน 10,838 ในตัวอย่างไฟล์ดิบ 159 ไฟล์ วงล้อความครอบคลุมไม่เคลื่อนที่ด้วยเหตุนี้: `coverage.branches` (เส้นฐาน 65.08, ทิศทางขึ้น) จะล้มเหลวเมื่อลดลงเท่านั้น และ `--require-tighten` เป็นเพียงคำแนะนำ ในขณะที่ `_policy.requireTighten` คือ `false` (เฟสความเร็ว) เส้นฐานจะถูกวัดอีกครั้งโดยการเปิดตัว ไม่ใช่จากการเปลี่ยนแปลงนี้

**ตัดสินใจเปลี่ยนอย่างไร** จนกระทั่งสวิตช์ การผสานต่อชิ้นส่วนจะทำงานในเงามืดตามคำขอดึง ถัดจากการพับเต็ม และ `scripts/ci/compare-v8-coverage-shadow.mjs` เปรียบเทียบทั้งสอง (สิ่งประดิษฐ์ `coverage-shadow-compare` เก็บไว้ 14 วัน) `acceptable` ของมันยังกำหนดให้ผลรวมของสาขาอยู่ภายในลำดับสัญญาณรบกวนที่วัดได้ (0.05% ของการอ้างอิง) ซึ่งผลต่างการซ้อนด้านบนเกินจากการสร้าง ดังนั้นเกณฑ์ของสวิตช์คือ `equivalent`: อินพุต สคริปต์ ฟังก์ชัน และแมปแหล่งที่มาเดียวกัน การนับเดียวกันในทุกออฟเซ็ต และคำสั่ง บรรทัดและฟังก์ชันเหมือนกัน การพับเต็ม (`prepare` ซึ่ง `select-v8-coverage.mjs` ยังคงให้บริการเมื่อไม่มีการตั้งชื่อชนิด) และการเปรียบเทียบยังคงอยู่สำหรับการใช้งานในท้องถิ่น: พับสิ่งประดิษฐ์ดิบที่ปิดผนึกเดียวกันทั้งสองวิธีแล้วเปรียบเทียบ

**ขีดจำกัดที่ทราบ** บางส่วนไม่มีหลักฐานการเปลี่ยนแปลง ดังนั้น `combine` จึงไม่สามารถฉายเค้าโครงของแหล่งที่มาของส่วนแบ่งข้อมูลหนึ่งไปยังอีกแหล่งหนึ่งได้ โดยจะปฏิเสธการรวมบางส่วนภายใต้รูทการชำระเงินที่แตกต่างกันที่ด้านหน้า (`partial-checkout-roots-differ`) นักวิ่งที่เป็นเจ้าภาพจะตรวจสอบภายใต้เส้นทางเดียว ดังนั้นชาร์ดจึงไม่เคยต่างกัน ตัวแปรพื้นที่เก็บข้อมูลที่ส่งส่วนแบ่งการทดสอบของคำขอดึงไปยังสล็อตที่โฮสต์โดยตัวเอง (ปิดไปตั้งแต่ปี 2026-10-28) เรียกใช้พวกมันภายใต้เส้นทางที่แตกต่างกัน: เปิดอยู่ งานความครอบคลุมของคำขอดึงทุกครั้งจะล้มเหลวด้วยการปฏิเสธนั้นจนกว่าบางส่วนจะมีหลักฐานนั้น (`docs/ops/RUNNER_BOX.md`)

เป็นที่ทราบกันว่ามีกรณีหนึ่งที่เปลี่ยนจำนวนการดำเนินการ: ตัวอย่างระดับฟังก์ชัน (ไม่มีรายละเอียดบล็อก) ที่มีการนับ V8 รายงานฟังก์ชันที่ไม่มีรายละเอียดบล็อกเฉพาะเมื่อไม่เคยรัน และไม่มีฟังก์ชันใดที่มีการนับปรากฏในตัวอย่างฟังก์ชันจริง 171,000 ตัวอย่าง การผสานส่วนเพิ่มจะเก็บจำนวนตัวอย่างสองตัวอย่างแรกไว้ ดังนั้นผลลัพธ์จะขึ้นอยู่กับว่าตัวอย่างใดพบกันก่อน

### งาน: `quality-extended`

งานผสม โดยไม่มีระดับงาน `continue-on-error`: ขั้นตอนที่ผ่าน `--ratchet` ทำให้งานล้มเหลวในการถดถอยที่วัดเทียบกับ `quality-baseline.json` คำแนะนำเฉพาะ `check:circular-deps` และขั้นตอนการติดตั้งสแกนเนอร์ (ระดับขั้นตอน `continue-on-error: true`) เครื่องสแกนภายนอกติดตั้งผ่าน `gh release download`; `check:secrets` ข้ามตัวเอง (ออก 0) เมื่อ gitleaks หายไป ในขณะที่ `check:vuln-ratchet`, `check:workflows` และ `check:openapi-breaking` ล้มเหลวในการปิดเมื่อการวัดหายไป

| สคริปต์                  | ตรวจสอบ                                                                                                                                                                                                                | การปิดกั้น                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:circular-deps`    | ไม่มีการพึ่งพาแบบวงกลม (dpdm)                                                                                                                                                                                          | **ที่ปรึกษา**                                |
| `check:bundle-size`      | ขนาดมัดไม่เกินฝา; ขนาดที่ไม่สามารถวัดได้ก็ล้มเหลวเช่นกัน                                                                                                                                                               | **การบล็อกด้วย --ratchet**                   |
| `check:secrets`          | การสแกนความลับ (gitleaks) — ข้ามหากไม่มีไบนารี                                                                                                                                                                         | **การบล็อกด้วย --ratchet**                   |
| `check:vuln-ratchet`     | ช่องโหว่ในการพึ่งพา (osv-scanner) จะไม่ถดถอย — `--ratchet` ล้มเหลวเนื่องจาก INCOMPLETE (ทางออก 2) หากไม่ได้วัด                                                                                                         | **การบล็อกด้วย --ratchet**                   |
| `check:workflows`        | ผ้าสำลีเวิร์กโฟลว์ (actionlint + zizmor); เครื่องสแกน missing/broken รายงานที่ไม่ถูกต้อง หรือบรรทัดฐานวงล้อที่ขาดหายไปจะล้มเหลวเนื่องจาก INCOMPLETE การค้นพบที่ถูกต้องเป็นไปตามนโยบาย strict/advisory/ratchet ที่เลือก | จำเป็นต้องดำเนินการ; วงล้อ zizmor บล็อกใน CI |
| `check:openapi-breaking` | สัญญา API สาธารณะกับเหตุการณ์ที่ปักหมุดไว้ (PR merge-base, push before, merge-group base; scheduled/manual checkout parent ลำดับแรก); การวัดที่จำเป็นล้มเหลวในการปิด                                                   | **การบล็อกด้วย --ratchet**                   |

### งาน: `docs-sync-strict`

เรียกใช้สำหรับเอกสารหรือการเปลี่ยนแปลงรหัสใน PRs ที่ยอมรับเป็น `main` หรือ `release/**` บล็อกผสานเมื่อล้มเหลว งาน `docs-gates` ใน `quality.yml` ยังรัน `check:docs-all` สำหรับการเปลี่ยนแปลงเหล่านั้นด้วย

| สคริปต์                        | ตรวจสอบ                                                                                                                                      | การปิดกั้น                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | Meta-gate ที่รันประตูย่อย 6 ประตูด้านล่างตามลำดับ                                                                                            | ใช่                          |
| ↳ `check:docs-sync`            | ความสอดคล้องของเวอร์ชัน CHANGELOG และ OpenAPI, มิเรอร์ `llm.txt` ที่เข้มงวดเมื่อ PR แก้ไขรูท และการตรวจสอบมิเรอร์แบบเต็มในโหมดรีลีส          | ใช่                          |
| ↳ `check:docs-counts`          | การนับร้อยแก้ว (จำนวนผู้ให้บริการ จำนวนการอพยพ ฯลฯ) สองโหมด: `pr` บนคุณสมบัติ PRs, `release` ที่อื่น — ดู "ค่าที่ได้รับ" ด้านล่าง            | ใช่                          |
| ↳ `check:env-doc-sync`         | ทุก env var ใน `.env.example` ได้รับการบันทึกไว้ในตารางเอกสาร และในทางกลับกัน                                                                | ใช่                          |
| ↳ `check:deprecated-versions`  | ตั้งค่าสถานะเวอร์ชันที่มีสาเหตุมาจาก OmniRoute (3.6.x และรุ่นก่อนหน้า) อย่างชัดเจน ไม่สนใจวันที่                                             | กับ `--strict` เท่านั้น      |
| ↳ `check:doc-links`            | ลิงก์มาร์กดาวน์ภายในในเอกสารแก้ไขเป็นไฟล์จริง (แบบฟอร์ม `[text]`/`(path)` )                                                                  | ใช่                          |
| ↳ `check:fabricated-docs`      | เส้นทาง, env vars, คำสั่ง CLI, ชื่อ hook และเส้นทางไฟล์ที่อ้างถึงในเอกสารมีอยู่ใน codebase ฮาร์ดเกตผ่าน `--strict`; ซอฟต์เฟลโดยไม่มีแฟล็ก    | ใช่ (ผ่าน `--strict` ใน CI)  |
| `check:cli-i18n`               | ปุ่ม CLI `t()` มีอยู่ใน `bin/cli/locales/en.json` (ทั้งสองโหมด); ความเท่าเทียมกันของ pt-BR / zh-CN / zh-TW กับ `en.json` ในโหมดรีลีสเท่านั้น | ใช่                          |
| `check:openapi-coverage`       | ข้อมูลจำเพาะ OpenAPI ครอบคลุมอย่างน้อยพื้นวงล้อของเส้นทางจริง                                                                                | ใช่                          |
| `check:openapi-security-tiers` | คำอธิบายประกอบระดับความปลอดภัยใน `openapi.yaml` สอดคล้องกับการจัดประเภท `routeGuard.ts`                                                      | **การปิดกั้น (ทิศทางเดียว)** |
| `check:openapi-routes`         | ทุกเส้นทางใน `openapi.yaml` แก้ไขเป็น `route.ts` จริง (ป้องกันภาพหลอน)                                                                       | ใช่                          |
| `check:docs-symbols`           | การอ้างอิง `/api/...` ทุกรายการใน `docs/**/*.md` จะแก้ไขเป็น `route.ts` จริง (ป้องกันภาพหลอน)                                                | ใช่                          |
| `i18n translation drift`       | `docs/i18n/**` mirrors เทียบกับ `.i18n-state.json` ที่ปรึกษา — บน PRs (มิเรอร์ได้รับการรีเฟรชโดยคลื่นการแปล) เข้มงวดในการพุชและทุกคืน        | **ที่ปรึกษา** บน PRs         |

#### มิเรอร์การแปลเป็นไฟล์ที่ได้รับ (โหมด PR เทียบกับโหมด release)

คลื่นการแปล (`docs/i18n-*` / `chore/i18n-*` รวมถึง `i18n-mirror-refresh.yml` ที่กำหนดเวลาไว้ ) และการรีเฟรชรีลีสจะเขียนมิเรอร์ที่แปลและ `.i18n-state.json` ใหม่ คุณลักษณะ PRs ที่เปลี่ยนรูท `llm.txt` ยังส่งสำเนาเชิงกลด้วย ประตูกระจกแก้ไขโหมดผ่าน `scripts/check/lib/gateMode.mjs` ตามลำดับนี้ `--mode=pr|release`, `OMNIROUTE_GATE_MODE` จากนั้นเหตุการณ์ Actions Local run เริ่มต้นเป็น `release`

- `check:docs-sync` รันทุกการเช็คอินในโหมดรีลีส โหมด PR จะตรวจสอบเวอร์ชัน package.json/OpenAPI, รูทส่วนหัว CHANGELOG และเอกสารที่ถูกแทนที่ สาขาหลักที่ประกาศให้เป็นผู้เขียนการแปลใน `config/quality/derived-paths/*.json` จะทำการตรวจสอบมิเรอร์ทั้งสองอย่างเข้มงวด PR ที่แก้ไข `llm.txt` หรือสำเนาของมันจะรันการตรวจสอบ `llm.txt` อย่างเข้มงวด และ PR ที่แก้ไขมิเรอร์ CHANGELOG ที่แปลแล้วจะรันการตรวจสอบ CHANGELOG อย่างเข้มงวด งานเอกสารทั้งสองใช้พาเรนต์แรกของการดำเนินการผสาน Actions PR เป็นฐาน diff เมื่อ PR เปลี่ยนรูท `llm.txt` ให้รัน `node scripts/i18n/sync-llm-mirrors.mjs` และคอมมิตเอาต์พุตด้วยการเปลี่ยนแปลงรูท สำหรับ PRs อื่นๆ การตรวจสอบความสอดคล้องจะยอมรับการเคลื่อนตัว `llm.txt` ที่สืบทอดมาเมื่อมีมิเรอร์ทุกตัวอยู่ เก็บตัวแยก `---` ไว้และถือทั้งเนื้อหารากหรือเนื้อหาที่มิเรอร์ส่วนใหญ่ใช้ร่วมกัน
- `check:pr-derived-paths` อนุญาตให้ทำสำเนาเชิงกลเหล่านี้ควบคู่ไปกับการเปลี่ยนแปลงรูท `llm.txt` เมื่อสำเนาที่คอมมิตตรงกับเอาต์พุตของเครื่องถ่ายเอกสารจากเวอร์ชันพื้นฐาน รวมถึงส่วนหัวของโลแคลด้วย การแปลอื่นๆ เป็นไปตามกฎตระกูลที่ได้รับมาที่มีอยู่
- hook การคอมมิตล่วงหน้าจะรัน `check-docs-sync.mjs --mode=pr` เนื่องจากการรันโลคัลธรรมดาจะมีค่าเริ่มต้นเป็นโหมด release โดยที่มิเรอร์เก่าที่สืบทอดมาจากฐานจะบล็อกทุกการคอมมิตที่ตามมาจนกว่า wave การแปลจะทำงาน กฎเดียวกันนี้ใช้กับเกตการรับรู้โหมดใดๆ ที่ทำงานโดย Husky hook โดยที่ hook ผ่าน `--mode=pr` และโหมด release จะทำงานเพื่อให้คำตัดสินที่เข้มงวด
- การทดสอบหน่วยเนื้อหามิเรอร์ (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) โหมดการเปิดตัว — ยืนยันทุกสถานที่ โหมด PR ยืนยันเฉพาะมิเรอร์ที่เป็นปัจจุบันด้วยแหล่งที่มาภาษาอังกฤษตาม `.i18n-state.json` (แฮชทั้งไฟล์ หรือแฮชส่วนที่บันทึกไว้ของส่วนที่หมุดทดสอบ) และข้ามอันเก่าพร้อมเหตุผล การตรวจสอบที่มา `target_hash` จะทำงานสำหรับทุกภาษาในทั้งสองโหมด ความสดเป็นไปตามส่วน `## ` หน่วยแฮช `run-translation.mjs` ส่วนที่ยาว (รายการเกตของไฟล์นี้มีประมาณครึ่งหนึ่ง) หมายถึงการแก้ไขใดๆ ในนั้นจะทำให้มิเรอร์เหล่านั้นค้าง และการยืนยันโหมด PR ของมันจะข้ามไปจนถึงคลื่นลูกถัดไป จุดยึดที่แหล่งข้อมูลภาษาอังกฤษไม่มีอีกต่อไปจะกลับไปเป็นการเปรียบเทียบทั้งไฟล์
- `i18n translation drift` คำแนะนำ — เกี่ยวกับ PRs เข้มงวดในการกด ทุกคืน และการตัดการปล่อย ดังนั้นมิเรอร์เก่าจึงไม่สามารถจัดส่งในการปล่อยได้

`scripts/i18n/sync-llm-mirrors.mjs` (ส่งออกเป็น `syncLlmMirrors()` ด้วย `--dry-run`) เขียนใหม่มิเรอร์ `llm.txt` ใน PR ที่เปลี่ยนแหล่งที่มา การรีเฟรชรีลีส เวฟการแปล และ `i18n-mirror-refresh.yml` ที่กำหนดเวลาไว้ก็รันเช่นกัน การรีเฟรชตามกำหนดเวลาจะตรวจจับดริฟท์ที่สืบทอดมาด้วยการรันแบบแห้งและซิงค์สำเนาก่อน `check:docs-all`

สิบสอง README SVGs ภายใต้ `docs/diagrams/` ถูกสร้างขึ้น (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` สร้างใหม่ทั้งหมด) แต่ละรายการมีการทดสอบหน่วยเปรียบเทียบไบต์ (`tests/unit/docs/readme-*-svg.test.ts`, งาน `test-unit`) ซึ่งจะล้มเหลวเมื่อไฟล์ที่คอมมิตค้างอยู่ในโหมดรีลีส ใน PR, `check:generated-artifacts` ตัดสิน SVG การแก้ไข PR และการดริฟท์ของฐานถูกปล่อยให้รีเฟรชการเปิดตัว (ดูที่ [Generated files and พื้นฐานที่ได้รับ](#generated-files-and-derived-baselines-written-at-release) ) — และ `check:docs-counts` อ่านตัวเลขที่เป็นที่ยอมรับจากโหนด `<text>` ของพวกเขา — ซึ่งเป็นสาเหตุที่ขั้นตอนการสรุปทำให้ทุกสตริงที่เค้าร่างในไฟล์เป็นสิ่งที่มองไม่เห็น `<text>` การตรวจสอบหมายเลขมาตรฐาน SVG จะอ่านไฟล์ที่อยู่ในรายการ `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` และ `tier-flow-light.svg`; การอ้างสิทธิ์ฟรีตลอดไปรายการแค็ตตาล็อกการเกิดซ้ำพูลและการให้คะแนนปัจจัยยังอ่าน `promise-pillars.svg`, `free-tier-budget.svg` และ `strategies-grid.svg` จำนวนตัวสร้างเหล่านี้ดึงออกมา (ผลรวมของผู้ให้บริการ, เครื่องมือ MCP, กลยุทธ์การกำหนดเส้นทาง, ผู้ให้บริการฟรีตลอดไป, …) มาจากข้อเท็จจริงสแนปชอต `docs/reference/derived-facts.json` ถึง `scripts/docs/readmeFacts.mjs` ไม่ใช่จากตัวอักษร ดังนั้น การสร้างไดอะแกรมใหม่บนสาขาใดๆ จะสร้างไฟล์ที่คอมมิตอีกครั้ง `free-tier-budget.svg` ดึงแถวจากสแน็ปช็อตเดียวกัน (`code.freeTierBudget` แค็ตตาล็อกสรุปบันทึกการตรวจสอบข้อเท็จจริง) ดังนั้นการเปลี่ยนแปลงใน `FREE_MODEL_BUDGETS` จะมาถึงการ์ดในการรีเฟรชครั้งถัดไป แทนที่จะเปลี่ยนเป็น CI เป็นสีแดง

### ค่าที่ได้รับ: โหมดเกต `pr` และ `release`

คุณลักษณะ PR ไม่เคยเขียนค่าที่ขึ้นอยู่กับสถานะของฐาน: ผู้ให้บริการ การโยกย้าย จำนวนเครื่องมือ MCP และกลยุทธ์ หมายเลข README SVG สแน็ปช็อตข้อเท็จจริง ขั้นตอนหนึ่งจะคำนวณใหม่ทั้งหมด `npm run release:refresh-derived` รันโดยรีลีสและโดยรีเฟรชที่ได้รับทุกคืน PR ดังนั้น** ระหว่างรีลีส ฐานจะอยู่เบื้องหลังโค้ดสดตามการออกแบบ** และเกตหรือการทดสอบที่เปรียบเทียบแผนผังกับโค้ดสดจะเป็นสีแดงในทุก ๆ PR หลังจากที่พี่น้องเพิ่มผู้ให้บริการ ประตูที่ตัดสินค่าที่ได้รับจึงทำงานในโหมดใดโหมดหนึ่งจากสองโหมด ซึ่งแก้ไขโดย `scripts/check/lib/gateMode.mjs` (ชนะนัดแรก):

1. `--mode=pr|release` บนบรรทัดคำสั่ง
2. ตัวแปรสภาพแวดล้อม `OMNIROUTE_GATE_MODE` (`pr` หรือ `release`);
3. อัตโนมัติ จากเหตุการณ์การดำเนินการ GitHub : `pull_request` ที่ส่วนหัวไม่ใช่ `release/v*`, `merge_group` หรือการกดไปที่ `omni-queue/**` → `pr`; ทุกอย่างอื่น (พุช, กำหนดเวลา, จัดส่ง, การเปิดตัว PR `release/v* → main`, การรันในเครื่องใดๆ) → `release`

`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ใดที่ล้มเหลวในแต่ละโหมด:

| โหมด      | ล้มเหลว                                                                                                                                                                                                                                                                                                                                                                                                | ต้องการข้อเท็จจริงสด |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `release` | การตรวจสอบทุกครั้ง ความเท่าเทียมกันอย่างเข้มงวดกับข้อเท็จจริงที่รวบรวมจากแผนผัง (พฤติกรรมที่เกตมีอยู่เสมอ): จำนวนเก่า เวอร์ชัน พื้นที่ครอบคลุม หรือหมายเลข SVG เป็นการดริฟท์ STRICT                                                                                                                                                                                                                    | ใช่                  |
| `pr`      | เฉพาะสิ่งที่การเปลี่ยนแปลงทำ ซึ่งแตกต่างกับฐาน PR ที่มีตัวแยกการอ้างสิทธิ์เดียวกัน: (1) ค่าที่ได้รับการจัดการที่ไม่มีอยู่ในฐานสำหรับการตรวจสอบและไฟล์นั้น ("PR แก้ไขหมายเลขที่ได้รับการจัดการ — คืนค่าบรรทัดเป็นข้อความฐาน"); (2) ต้องเรียกร้องค่าสินไหมทดแทนที่ฐานบรรทุกและศีรษะสูญหาย ค่าคงที่ของเนื้อหาที่ไม่จำเป็นต้องเรียกใช้ข้อเท็จจริงในโหมดเผยแพร่ การตรวจสอบเฉพาะรุ่นจะถูกแสดงรายการและข้ามไป | เลขที่               |

ไฟล์คำแนะนำตัวแทนดำเนินการ** เลขที่** จำนวนที่ได้รับทั้งหมด: `AGENTS.md`, `llm.txt` (และสำเนา `docs/i18n/*/llm.txt` ของมัน), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` และทุก ๆ `skills/*/SKILL.md` ชี้ไปที่แหล่งที่มา (เช่น `ROUTING_STRATEGY_VALUES` ใน `src/shared/constants/routingStrategies.ts`) และไปที่ `npm run facts` แทน ค่าคงที่ "ไม่มีการนับที่ได้รับ (ไฟล์คำสั่งเอเจนต์ …)" ไม่ผ่านการนับ (ผู้ให้บริการ การโยกย้าย เครื่องมือและขอบเขต MCP กลยุทธ์การกำหนดเส้นทาง ปัจจัยการให้คะแนน แพ็กโหมด) ในทั้งสองโหมด ดังนั้นการรีเฟรชรีลีสจึงไม่จำเป็นต้องเขียนไฟล์คำสั่งใหม่

ในโหมด `pr` สาขาตัวเขียนอาจแก้ไขค่าที่ได้รับการจัดการ: `chore/derived-*` (การรีเฟรชทุกคืน PR), `release/v*` และคลื่นการแปล `docs/i18n-*` และ `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`) คิวแบทช์ (`merge_group`, Mergifyร่าง, `omni-queue/**`) จะไม่ถูกตัดสินอีกครั้ง: พวกเขารวม PRs ประตูที่ตัดสินแล้วทีละคน

รหัสออก: `0` clean · `1` STRICT drift (หรือ soft drift ด้วย `--strict`) หรือการละเมิดค่าที่ได้รับการจัดการ · โครงสร้างพื้นฐาน `2` — ไม่สามารถรวบรวมข้อเท็จจริงของโค้ดได้ (โพรบ tsx ล้มเหลวหรือหมดเวลาใช้งาน การหมดเวลาคือ `OMNIROUTE_FACTS_TIMEOUT_MS` ค่าเริ่มต้น 600000 ms) หรือใน CI ฐาน PR ไม่สามารถแก้ไขได้ ทางออกที่ 2 ไม่เคยทำให้เกิดความแตกต่างของเอกสาร: รันงานใหม่หรือแก้ไขสภาพแวดล้อม

โดยที่แต่ละโหมดทำงาน:

| ที่ไหน                                                                                                             | โหมด                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| คุณลักษณะ PR — `ci.yml` job `docs-sync-strict` ขั้นตอน `quality.yml` "ความถูกต้องของเอกสาร"                        | `pr` (อัตโนมัติ); งานผ่านฐานเป็น `BASE_SHA` และเช็คเอาท์ด้วย `fetch-depth: 2`                                                                                                           |
| `merge_group`, ผู้สมัคร `omni-queue/**`, รายการประตูเต็มของรถไฟผสาน                                                | `pr`                                                                                                                                                                                    |
| ปล่อย PR (`release/v* → main`) การพุช การกำหนดเวลา และการรันแบบแมนนวล                                              | `release`                                                                                                                                                                               |
| Release-สีเขียว (`scripts/quality/validate-release-green.mjs`)                                                     | รายการ HARD ทำงานด้วย `OMNIROUTE_GATE_MODE=pr` ("ฐานแตกหรือไม่"); รายการ DRIFT `derived-refresh` รัน `npm run release:refresh-derived -- --check` (มุมมองที่เข้มงวด ไม่เคยเปิดฐานสีแดง) |
| ปล่อย (`/generate-release` เฟส 0a และ 1; การเดินสายทักษะเป็นการเปลี่ยนแปลงที่ได้รับการอนุมัติจากเจ้าของแยกต่างหาก) | `npm run release:refresh-derived` เขียนไฟล์ที่ได้รับ การตรวจสอบของ release PR จากนั้นทำงานในโหมด `release`                                                                              |
| `nightly-derived-refresh.yml` (รายวัน, สูงสุด `release/vX.Y.Z`, ข้ามภายใต้ release-freeze)                         | `npm run release:refresh-derived -- --profile=nightly`; ในทางกลับกันมันทำให้ ONE PR เปิดจาก `chore/derived-refresh`; ไม่เคยผสาน                                                         |

คำสั่งเบื้องหลัง:

- `npm run facts` พิมพ์ทุกหมายเลขที่ได้รับเป็น JSON (`scripts/release/facts.mjs`) `--key=code.mcpTools` พิมพ์ค่าเดียว `--snapshot` อ่านสแน็ปช็อตที่คอมมิตแทนแผนผังสด ทางออกที่ 2 เมื่อไม่สามารถรวบรวมข้อเท็จจริงได้
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) คำนวณไฟล์ที่ได้รับอีกครั้งในครั้งเดียว ตามลำดับนี้ (รหัสขั้นตอนสำหรับ `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (สแน็ปช็อต), `docker-pulls`, `numbers` (แผนการเขียนใหม่ของเกตนับที่ใช้กับเอกสาร จากนั้นส่งต่อไปยังกระจก `docs/i18n/` ), `readme-diagrams`, `skills` (สร้าง `SKILL.md`), `e2e-timings` (ข้ามจนกว่าต้นไม้จะส่ง `syncE2eTimings`), `ui-keys` (คีย์พรุน `en.json` ลดลงและด้วย `--rewritten-since=<ref>` — ค่าเริ่มต้น `origin/main` — จัดคิวค่าภาษาอังกฤษใหม่เขียนใหม่ตั้งแต่รีลีสครั้งล่าสุด ค่าจะถูกแปลในการรันเดียวกันโดยแบ็กเอนด์ที่กำหนดค่าในสภาพแวดล้อมหรือใน `.env` (`OMNIROUTE_TRANSLATION_*` เฉพาะคีย์เหล่านั้นเท่านั้นที่จะถูกอ่าน) หรือโดยกลไก Google หากไม่มีแบ็กเอนด์ก็จะไม่เขียน `__MISSING__` เครื่องหมาย: โปรไฟล์การเปิดตัวล้มเหลว การข้ามคีย์ทุกคืน และ `--allow-untranslated` เขียนโดยตั้งใจ) `llm-mirrors` และ `verify-generated` (หลังจากเขียน `check:generated-artifacts` และ `check:agent-skills-sync` ในโหมดรีลีสจะต้องผ่าน ข้ามใน `--check` และเมื่อ `--only` ปล่อยมันออกไป ความล้มเหลวคือทางออก 2) ขั้นตอน `changelog` คือการเลือกเข้าร่วม (`--with-changelog`, โปรไฟล์ release เท่านั้น) `--profile=nightly` ไม่เคยแตะการอ้างสิทธิ์เวอร์ชัน ด้วย `-- --check` จะไม่เขียนอะไรเลยและออกจาก 1 เมื่อไฟล์ใด ๆ มีการเปลี่ยนแปลงหรือค่าที่ได้รับการจัดการจำเป็นต้องแก้ไขด้วยตนเอง (แสดงทั้งสองรายการ) ทางออก 2 เมื่อโครงสร้างพื้นฐานขัดข้อง `--json` พิมพ์ผลลัพธ์เป็น JSON ขั้นตอน `docker-pulls` จะรวมจำนวนการดึงของ `diegosouzapw/omniroute` และ `cheaperinference/omniroute` บน Docker Hub และเขียนป้ายสถานะที่จัดรูปแบบไปที่ `docs/badges/docker-pulls.json` ขั้นตอนถูกข้ามไปใน `--check` และการรีเฟรชจะดำเนินต่อไปโดยที่ไฟล์ป้ายสถานะที่มีอยู่ยังคงอยู่หากคำขอ Docker Hub ล้มเหลว
- `docs/reference/derived-facts.json` คือสแน็ปช็อตของข้อเท็จจริงที่ใช้การรีเฟรชครั้งล่าสุด เฉพาะการรีเฟรชเท่านั้นที่เขียนมัน เครื่องกำเนิด README SVG อ่านมัน และการทดสอบหน่วย PR-time จะเปรียบเทียบเอกสารที่คอมมิตและไฟล์ที่สร้างขึ้นด้วย — ไม่เคยกับโค้ดสด การเปรียบเทียบสดครั้งเดียวของชุดคือ "การรีเฟรชรีลีสปิดรอบ" ใน `tests/unit/check-docs-counts-sync.test.ts`: ด้วยข้อเท็จจริงที่ใช้งานอยู่ แผนการเขียนซ้ำของการรีเฟรชที่ใช้ในหน่วยความจำทำให้ไม่มีการดริฟท์ STRICT ซึ่งไม่ได้รายงาน และการวางแผนใหม่จะไม่เปลี่ยนแปลงอะไรเลย

หากต้องการทำซ้ำในเครื่อง (การรันในเครื่องมีค่าเริ่มต้นเป็น `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

หากไม่มีฐานที่แก้ไขได้ (ไม่มี `BASE_SHA`/`BASE_REF`, ไม่มีในเครื่อง `origin/release/v<version>`) การเรียกใช้ `pr` ในเครื่องจะพิมพ์คำเตือนและข้ามส่วนต่างแทนที่จะล้มเหลว

### งาน: `i18n-ui-coverage`

| สคริปต์                            | ตรวจสอบ                                                                                                                                                              | การปิดกั้น                   |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check-ui-keys-coverage` (อินไลน์) | ความครอบคลุมของคีย์UI i18n คือ ≥ 65%                                                                                                                                 | ใช่ (ทั้งสองโหมด)            |
| `check:ui-icu`                     | ทุกข้อความของทุกแค็ตตาล็อก UI จะคอมไพล์ด้วย `IntlMessageFormat`                                                                                                      | ใช่ (ทั้งสองโหมด)            |
| `check-ui-value-drift` (อินไลน์)   | เป็นภาษาอังกฤษที่เขียนใหม่** ค่า** ไม่ทิ้งคำแปลเก่าๆ ไว้เบื้องหลัง                                                                                                   | ใช่ (โหมดวางจำหน่ายเท่านั้น) |
| `check-new-key-coverage` (อินไลน์) | ก** ใหม่** คีย์ภาษาอังกฤษได้รับการแปลในทุกสถานที่ — เครื่องหมาย `__MISSING__:` ถูกปฏิเสธ                                                                             | ใช่ (โหมดวางจำหน่ายเท่านั้น) |
| `check-key-completeness` (อินไลน์) | ทุกแค็ตตาล็อก UI (และด้วย `--catalog=cli` ทุกแค็ตตาล็อก CLI ) มีชุดคีย์ของ `en.json`; ในโหมด `pr` แต่ละแค็ตตาล็อกที่ PR เปลี่ยนกับตัวเองที่ฐานผสาน                   | ใช่ (ทั้งสองโหมด)            |
| `check-translation-ratio`          | อัตราส่วนการแปลตามจริงต่อภาษา (เหมือนกับภาษาอังกฤษ / ตัวยึดตำแหน่ง / การหายไปนอกรายการที่อนุญาต) ต้องไม่เกิน `config/quality/i18n-translation-baseline.json` + slack | ใช่ (โหมดวางจำหน่ายเท่านั้น) |

ต้องการ `fetch-depth: 0` — ประตูค่าดริฟท์จะแตกต่าง `en.json` กับฐานที่ผสาน

**สองโหมด (ตั้งแต่ 11-11-2569)** คุณลักษณะ PR เพิ่มหรือเขียนคีย์ใหม่ใน `en.json` (และ `bin/cli/locales/en.json`) และไม่แตะภาษาอื่น `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) ล้มเหลวในฟีเจอร์ PR ที่ทำ สถานที่อื่นๆ จะเสร็จสมบูรณ์หนึ่งครั้งต่อการเปิดตัวโดย `release:refresh-derived` ซึ่งเรียก `syncUiKeys()` ใน `scripts/i18n/sync-ui-keys.mjs` (เพิ่มคีย์ที่หายไป ตัดอันที่ทิ้ง ทำเครื่องหมายการแปลภาษาอังกฤษที่เขียนใหม่ด้วย `rewrittenSinceRef` การแปล) หรือโดยคลื่นการแปล ประตูอ่านโหมดจาก `scripts/check/lib/gateMode.mjs`: ในโหมด `pr` (คุณสมบัติ PRs, `merge_group`, `omni-queue/**`) ประตูโหมดการเปิดตัวด้านบนพิมพ์ `SKIP reason=pr-mode` และทางออก 0; ในโหมด `release` (release PR, pushes to `main`, `workflow_dispatch`, local run) พวกมันเข้มงวดเหมือนเดิม และใน release PR ตัว diff-aware จะได้รับ `BASE_REF=origin/main` ดังนั้นพวกเขาจะตัดสินทุกคีย์ที่วงจรเพิ่มหรือเขียนใหม่ ดูตัวอย่างคำตัดสินของฟีเจอร์-PR ในเครื่องด้วย `--mode=pr`

PR ที่ยังคงเปลี่ยนแค็ตตาล็อกโลแคลในโหมด `pr` (คลื่นการแปล การรีเฟรชรีลีส การแก้ไขเฉพาะการแปลเท่านั้น) จะไม่ถูกข้าม: `check-key-completeness` จะตัดสินแต่ละแค็ตตาล็อกที่มีการเปลี่ยนแปลงเทียบกับแค็ตตาล็อกเดียวกันที่ฐานผสาน (`scripts/i18n/lib/touched-catalogs.mjs`) และล้มเหลวในคีย์ที่แค็ตตาล็อกหายไป คีย์ `en.json` ขาด การแปลจริงกลายเป็นเครื่องหมาย `__MISSING__:` หรือเป็นข้อความภาษาอังกฤษ หรือค่าที่ไม่สอดแทรก placeholders/tags ของสตริงภาษาอังกฤษอีกต่อไป PR ไม่ได้สัมผัส แค็ตตาล็อกใหม่ใน PR ต้องมีชุดคีย์ `en.json` ทั้งหมด ซึ่งครอบคลุมถึงอัตราส่วนและเกตความเท่าเทียมกันของ CLI ที่จะเห็นสำหรับแคตตาล็อก PR

การทดสอบหน่วย locale-parity (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) ทำตามโหมดเดียวกันผ่าน `tests/_helpers/localeParityMode.ts`: ในโหมด `pr` พวกเขาจะข้ามการยืนยันคีย์-พาริตี้ และปล่อยให้รีลีสรีเฟรชพาริตีตัวยึดตำแหน่งของคีย์ที่ภาษาอังกฤษเปลี่ยนไปตั้งแต่ฐานผสาน (ทุกคีย์เมื่อการชำระเงินแบบตื้นของงานทดสอบหน่วยไม่สามารถอ่านได้) ตัวช่วยนั้นคือ.** เท่านั้น** การข้ามแบบมีเงื่อนไขของโหมดที่ได้รับอนุมัติ: `check:test-masking` นับ `.skip(` และ `{ skip: true }` แต่ไม่ใช่ `{ skip: "<reason>" }` ที่คำนวณแล้วที่ส่งคืน ดังนั้น `tests/unit/locale-parity-mode.test.ts` จะปักหมุดรายการการทดสอบที่อนุญาตให้ใช้ — การเพิ่มรายการหนึ่งเป็นการแก้ไขที่ได้รับการตรวจสอบแล้วในรายการนั้น

#### `check-ui-value-drift` — ประตูการแปลเก่า

จับการถดถอย i18n อย่างหนึ่งที่ประตูอื่นๆ ไม่สามารถมองเห็นได้ในเชิงโครงสร้าง: ค่าภาษาอังกฤษจะถูกเขียนใหม่และคำแปลที่ได้มาจาก _previous_ English ยังคงอยู่ข้างหลัง ดังนั้นผู้ใช้ที่ไม่ได้ใช้ภาษาอังกฤษจึงอ่านสำเนาด้วยถ้อยคำอย่างมั่นใจ ซึ่งตอนนี้เป็นสำเนาที่ผิด

อันนี้ส่งจริง.. `oauthModal.googleOAuthWarning` ถูกเขียนใหม่เมื่อตัวช่วยเข้าสู่ระบบ Antigravity ลงจอด (#5203);** 39 จาก 43 แห่ง** เก็บข้อความบอกโอเปอเรเตอร์ให้ "คัดลอก URL แบบเต็มแล้ววางไว้ด้านล่าง" — โฟลว์ที่ไม่สามารถดำเนินการให้เสร็จสิ้นได้สำหรับผู้ให้บริการรายนั้น มันไม่มีใครสังเกตเห็นจนกระทั่ง #8463 เพราะ:

- `sync-ui-keys` จะทดแทนเฉพาะคีย์ที่เป็น** ไม่มา** ไม่เคยเป็นแบบนั้น** เหม็นอับ** ;
- `check-ui-keys-coverage` นับคีย์ _presence_ ดังนั้นคะแนนการแปลเก่าจึงถือว่าครอบคลุม
- `check-translation-drift` ติดตามเอกสารประกอบ `docs/i18n/<locale>/**.md` สะท้อน — มันไม่เคยอ่าน `src/i18n/messages/*.json` มันทำงานใน job `docs-sync-strict`: คำแนะนำเกี่ยวกับ PRs เข้มงวดในการพุชและทุกคืน คลื่นการแปลจะรีเฟรชมิเรอร์ ไม่ใช่ฟีเจอร์ PR

**รับรู้ความแตกต่าง ไม่ได้รับการสนับสนุนพื้นฐาน** โดยจะเปรียบเทียบ `en.json` ที่ฐานผสานกับแผนผังการทำงาน สำหรับคีย์ทุกอันที่ค่าภาษาอังกฤษเปลี่ยนไป สถานที่ใดๆ ที่ยังคงมีคำแปลที่ยังไม่ได้ถูกแตะต้องนั้นจะไม่เก่า นี้จงใจ** ระงับหนี้ที่มีอยู่แล้ว** — a diff ไม่สามารถเปิดเผยว่าคำแปลที่มีมายาวนานในภาษาอังกฤษโบราณมาจากภาษาใด ดังนั้นประตูจะตัดสินเฉพาะการเปลี่ยนแปลงที่เกิดขึ้นในปัจจุบันเท่านั้น ทางเลือกอื่น (พื้นฐานแฮชต่อคีย์) จะมีราคาไฟล์ที่สร้าง ~ 600 KB, 3 × เป็นพื้นฐานที่ใหญ่ที่สุดที่มีอยู่ โดยปั่นป่วนทุกๆ i18n PR

สองวิธีเพื่อตอบสนองความต้องการ:

1. อัปเดตคำแปลที่ได้รับผลกระทบหรือ
2. ตั้งค่าเป็น `__MISSING__:<new english>` — รันไทม์จากนั้นให้บริการภาษาอังกฤษที่แก้ไข (`src/i18n/request.ts::deepMergeFallback`, #7258) และคิวคีย์สำหรับการแปล

ถ้าเป็นเชือก** ความหมาย** เปลี่ยนแล้วชอบ** เปลี่ยนชื่อคีย์** : คีย์ใหม่ไม่สามารถสืบทอดการแปลเก่าได้ นั่นคือรูปแบบ #8463 ใช้

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

ออกจาก 0 ด้วย `SKIP reason=base-unresolved` เมื่อไม่สามารถอ่านแค็ตตาล็อกฐานได้ (โคลนแบบตื้นที่ไม่มีการอ้างอิงฐาน) การทำมิเรอร์ `check-openapi-breaking` โหมดวางจำหน่ายเท่านั้น: คุณลักษณะ PR เขียนภาษาอังกฤษใหม่และหยุดอยู่ตรงนั้น การรีเฟรชรีลีสจะทำเครื่องหมายการแปลที่ทิ้งไว้ (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, เดียวกัน `findStaleTranslations`)

### งาน: `i18n`

เมทริกซ์การตรวจสอบ i18n แบบเต็ม (หนึ่งงานต่อสถานที่) งานทั้งหมดเป็นที่ปรึกษา

| สคริปต์                         | ตรวจสอบ                        | การปิดกั้น                                             |
| ------------------------------- | ------------------------------ | ------------------------------------------------------ |
| `validate_translation.py quick` | ความสมบูรณ์ของการแปลต่อสถานที่ | **ที่ปรึกษา** (`continue-on-error: true` ในงานทั้งหมด) |

### งาน: `pr-test-policy`

ทำงานตามคำขอดึงเท่านั้น

| สคริปต์                | ตรวจสอบ                                                                                                                       | การปิดกั้น |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs ที่เปลี่ยนรหัสการผลิตใน `src/`, `open-sse/`, `electron/` หรือ `bin/` จะต้องรวมหรืออัปเดตการทดสอบ (Hard Rule #8)           | ใช่        |
| `check:test-masking`   | ไฟล์ทดสอบที่เปลี่ยนแปลงไม่ลดจำนวนการยืนยันสุทธิหรือเพิ่ม `assert.ok(true)` tautologies                                        | ใช่        |
| `check:pr-evidence`    | เนื้อความ PR อ้างอิงหลักฐาน test/VPS สำหรับการเปลี่ยนแปลง (กลไกฮาร์ดกฎ #18 โดย grepping PR ร้อยแก้ว — เปราะบาง ดูที่ Backlog) | ใช่        |

### งาน: `test-vitest`

วิ่งตาม `build` บล็อกผสานเมื่อล้มเหลว

| ห้องสวีท         | ตรวจสอบ                                                         | การปิดกั้น                                                                                                               |
| ---------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | เซิร์ฟเวอร์MCP (110 เครื่องมือ), autoCombo, แคช — vitest runner | ใช่                                                                                                                      |
| `test:vitest:ui` | การทดสอบส่วนประกอบ UI — vitest runner                           | **การปิดกั้น** ความล้มเหลวที่มีอยู่แล้ว — ถูกแยกออกอย่างชัดเจนใน `vitest.config.ts`; ความล้มเหลวครั้งใหม่ทำให้งานล้มเหลว |

### งาน: `test-doc-pinned`

ทำงานบนคำขอดึงโดยไม่มีโค้ดที่เปลี่ยนแปลงเอกสารหรือแค็ตตาล็อกข้อความ (`code != 'true'` และ `docs == 'true'` หรือ `i18n == 'true'`) บล็อกการผสานเมื่อล้มเหลว (เงื่อนไขการรับเข้า `pr-without-code` ซึ่งสะท้อนถึงงาน `if`)

PR ดังกล่าวจะข้ามงานหน่วย Vitest และบูรณาการ แต่การทดสอบบางอย่างอ่านเอกสารหรือแค็ตตาล็อกเป็นไฟล์ (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`) จนถึงวันที่ 28-11-2569 พวกเขาดำเนินการเฉพาะในกลุ่มคิวแบบ omni-queue เท่านั้น โดยที่เอกสาร PR ที่ทำลายหนึ่งรายการทำให้ทั้งชุดเป็นสีแดง

| สคริปต์                                       | ทำ                                                                                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | แสดงรายการไฟล์ทดสอบที่ถูกติดตามซึ่งตั้งชื่อเอกสารหรือแค็ตตาล็อกที่เปลี่ยนแปลง หรือไดเร็กทอรีที่มีไฟล์นั้น                         |
| `scripts/quality/run-doc-pinned-tests.mjs`    | รันรายการนั้นด้วยคำสั่งของ `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` และ `test:vitest:ui` อ่านจาก `package.json` |

ไฟล์ที่เปลี่ยนแปลงจะถูกอ่านจากการคอมมิตการผสานของคำขอการดึง โดยพาเรนต์แรกจะต่อต้านการผสาน (`git diff --name-only --no-renames HEAD^1 HEAD`): สิ่งที่ PR เปลี่ยนแปลงที่ด้านบนของส่วนปลายฐาน โดยมีทั้งสองเส้นทางของการเปลี่ยนชื่อ งานตั้งชื่อว่าไม่มีเหตุการณ์ SHA และไม่ได้ดึงข้อมูลใดๆ เลย และจะล้มเหลวหากการชำระเงินไม่ใช่การผสานสองพาเรนต์

การทดสอบตั้งชื่อไฟล์ตามตัวอักษรพาธ โดยการนำเข้า (แบบสัมพันธ์ หรือผ่านนามแฝง `@/` และ `@omniroute/open-sse/` ) หรือโดยเทมเพลตที่มีการประมาณค่า ซึ่งนับจำนวนไดเร็กทอรีแบบคงที่ ( ชื่อ `docs/i18n/${locale}/...` `docs/i18n`) มีผู้ช่วยเหลือระดับหนึ่ง: โมดูลที่ไม่ใช่การทดสอบภายใต้ `tests/` หรือ `scripts/` ที่ตั้งชื่อไฟล์ที่เปลี่ยนแปลงจะปักหมุดทุกการทดสอบที่นำเข้าหรือตั้งชื่อเส้นทาง การเลือกผิดพลาดขณะทำการทดสอบ ไฟล์ที่ไม่มีชุดของงานนี้รวบรวม (ข้อมูลจำเพาะ e2e การทดสอบแพ็คเกจย่อย) จะแสดงอยู่ในสรุปงานและไม่ได้รัน

การเลือกว่างจะสิ้นสุดงานก่อนการติดตั้งใดๆ ด้วยโค้ดในส่วนต่าง งานจะข้ามไป: งานหน่วย, Vitest และบูรณาการจะทำการทดสอบทุกครั้ง

สิ่งที่เลือกยังคงไม่สามารถมองเห็นได้ และยังคงทำงานเฉพาะในชุดงานเท่านั้น:

- เอกสารที่เข้าถึงผ่านโมดูลตัวช่วยตั้งแต่สองโมดูลขึ้นไป (ตัวช่วยของตัวช่วย)
- เอกสารที่อ่านโดยสคริปต์ที่การทดสอบวางไข่โดยไม่ต้องตั้งชื่อเส้นทางของสคริปต์เป็นตัวอักษรหรือโดยโมดูลภายใต้ `src/` หรือ `open-sse/` ที่การทดสอบนำเข้า

### ขั้นตอนการทำงานทุกคืน (ตามกำหนดเวลา การให้คำปรึกษา)

สิ่งเหล่านี้ทำงานตามกำหนดเวลา cron (และ `workflow_dispatch`) ไม่เคยทำงานบน PRs ล้วนเป็นที่ปรึกษา

| ขั้นตอนการทำงาน        | ตรวจสอบ                                                                                                                                         | การปิดกั้น    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | การทดสอบคุณสมบัติตรวจสอบอย่างรวดเร็วด้วยการสุ่มจำนวนการรันเมล็ด + สูง                                                                           | **ที่ปรึกษา** |
| `nightly-resilience`   | ประตูการเจริญเติบโตแบบฮีป, การฉีดความผิดพลาดแบบเคออส, k6 load/soak                                                                              | **ที่ปรึกษา** |
| `nightly-llm-security` | promptfoo injector guard (โหมดบล็อก) โพรบ + garak (ข้ามโดยไม่มีความลับของผู้ให้บริการ)                                                          | **ที่ปรึกษา** |
| `nightly-schemathesis` | OpenAPI สัญญาคลุมเครือ (แผนผัง) กับ OmniRoute แบบสดโดยใช้ `docs/openapi.yaml` — ละเมิดข้อกำหนดพื้นผิว / 500s ที่ไม่สามารถจัดการได้ (Fase 8 B.4) | **ที่ปรึกษา** |
| `nightly-mutation`     | คะแนนการทดสอบการกลายพันธุ์ของสไตรเกอร์เหนือเลนยูนิตที่รวดเร็ว — การกลายพันธุ์ที่รอดชีวิตแสดงการยืนยันที่อ่อนแอ                                  | **ที่ปรึกษา** |
| `nightly-compat`       | เมทริกซ์ความเข้ากันได้ของ Node Engine ในช่วง `engines.node` ที่รองรับ                                                                           | **ที่ปรึกษา** |

เส้นฐานด้านประสิทธิภาพ (ฮีป, TTFB, เวลาบิวด์) จะถูกบันทึก ไม่ใช่รั้วรอบขอบชิด: ดู [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`)

---

## ระยะความเร็ว (30-08-2569 → v4.0 LTS): ทุกเส้นพื้นฐานคลายตัวลง 20%

การตัดสินใจของเจ้าของ (30-08-2569): จนถึงการปรับให้เป็นโมดูลเวอร์ชัน 4.0 ความเร็วในการจัดส่งมีความสำคัญมากกว่าการจำกัดวงเงินหนี้ ทั้งหมด** ตัวเลข** เส้นฐานของวงล้อถูกคลายลง 20% ในการส่งผ่านที่ตรวจสอบได้ครั้งเดียว และเฟสถูกประกาศเป็น `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| สิ่งที่เปลี่ยนแปลงไป                                                                                                                                                                   | ที่ไหน                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — นับต่ำลงดีกว่า × 1.2, เปอร์เซ็นต์สูงกว่าดีกว่า ÷ 1.2 (พื้นที่ครอบคลุม 60 เก็บไว้, `eslintErrors` ยังคงเป็น 0, `eslintWarnings` 0 → 20% ของจำนวนการปราบปรามแช่แข็ง) | `quality-baseline.json` (บันทึกย่อ `_relax_velocity_2026_08_30` แสดงรายการทุก ๆ ก่อน → หลัง)           |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, ทุกบรรทัด `frozen[*]` / `testFrozen[*]` สูงสุด × 1.2                                                                                                                 | `file-size-baseline.json`                                                                              |
| ต่อไฟล์ / ต่อรหัส TS นับ × 1.2                                                                                                                                                         | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` เป็นที่ปรึกษาในขณะที่ `_policy.requireTighten === false`                                                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` หยุดชั่วคราวทุกคืน (มันจะธนาคารการหดตัวที่วัดได้และยกเลิก headroom)                                                                                             | `.github/workflows/nightly-release-green.yml`                                                          |

รายการที่อนุญาต (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) คือ** ไม่** งบประมาณและไม่ถูกแตะต้อง ประตูนโยบาย Pass/fail (ความลับ, กฎ SQL, สัญญา docs/env, ความเท่าเทียมกันของ i18n, การทดสอบหน่วย) ไม่มีการเปลี่ยนแปลง — การทดสอบสีแดงยังคงเป็นการทดสอบสีแดง

**เครื่องมือ**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — การพักผ่อนแบบช็อตเดียว (`scripts/quality/relax-baselines.mjs`); ปฏิเสธที่จะทำงานสองครั้งด้วยโน้ตเดียวกัน
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — วัดทุกเกตตัวเลขในแบบที่ CI ทำ และพิมพ์ headroom ที่เหลือต่อเกต (`scripts/quality/baseline-headroom.mjs`) งาน `baseline-headroom` ทุกคืนจะเผยแพร่ตารางในสรุปการรันเวิร์กโฟลว์ และอัปโหลดรายงาน JSON/Markdown เป็น `baseline-headroom-<run_id>` โดยเก็บไว้เป็นเวลา 90 วัน คำเตือนและแถววิกฤติระบุประตูภายใน 10% ของขีดจำกัดหรือเกินไปแล้ว ตรวจสอบรายงานเหล่านี้เป็นการเตือนล่วงหน้าเกี่ยวกับงบประมาณที่ใช้ไป ตรวจสอบบันทึก `_rebaseline_*` ของประตูที่กระทำผิด งานไม่สร้างหรืออัปเดตปัญหาถาวรอีกต่อไป #12149 จะเก็บรักษาประวัติการรายงานก่อนหน้านี้

**โหมดโค้ดใหม่ (Clean-as-You-Code) — ตั้งแต่ 30-08-2569, PR fast-path เท่านั้น**

ในเหตุการณ์ `pull_request` `quality.yml` ส่งผ่าน `--base-ref <PR base SHA>` ไปที่ `check:file-size`, `check:complexity-ratchets` และ `check:dead-code` สำหรับ `check:complexity-ratchets` และ `check:dead-code` ประตูจะเปรียบเทียบ HEAD กับฐานผสาน** จำกัดเฉพาะไฟล์ที่ PR สัมผัส** (`scripts/check/newCodeMode.mjs`: การผสานฐานเกิดขึ้นจริงใน `git worktree` แบบใช้แล้วทิ้ง ESLint/knip ทำงานที่นั่นและบน HEAD จำนวนต่อไฟล์จะแตกต่างกัน):

- **การปิดกั้น** — PR เพิ่มการละเมิด cyclomatic/cognitive หรือการส่งออกที่ไม่ทำงานในไฟล์ที่มีการเปลี่ยนแปลง (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` ในบันทึก);
- **ที่ปรึกษา** — ผลรวมทั่วโลกเทียบกับค่าพื้นฐานที่แช่แข็ง การดริฟท์ที่สืบทอดมาไม่เคยทำให้ PR ผู้บริสุทธิ์แดง; การดริฟท์จะถูกแช่แข็งอีกครั้งเมื่อมีการกระทบยอดการรีลีสและเฝ้าดูโดยงานเฮดรูม

`check:file-size` ใช้การอ้างอิงฐานตามเงื่อนไขของตัวเอง (`scripts/check/check-file-size.mjs`, #8522): มันจะตรวจสอบทุกแหล่งที่มาและไฟล์ทดสอบในแผนผัง อ่านจำนวนบรรทัดของแต่ละคนที่ฐาน PR ด้วย `git show` และล้มเหลวเฉพาะไฟล์เมื่อมันขยายเกินเพดานฐานที่ใหญ่กว่า (`frozen` / `testFrozen` หรือ `cap` / `testCap` สำหรับไฟล์ที่อยู่นอกพื้นฐาน) และขนาดฐานของมัน ไฟล์ที่ลอยอยู่บนฐานแล้วจึงไม่ทำให้ PR บริสุทธิ์เป็นสีแดง

`check:boundary:ratchet` ใช้กฎเดียวกันกับหมายเลขเดียว (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): ในเหตุการณ์ PR ทั้ง `quality.yml` fast-gates และ `ci.yml` lint job ส่งผ่าน PR base SHA คอมมิตฐานจะถูกวัดจากการส่งออก `git archive` และ PR จะล้มเหลวเฉพาะเมื่อจำนวน `open-sse → src` edge เกินค่าที่มากกว่าของ `metrics.boundaryOpenSseToSrc` และจำนวนบนฐาน มีการรายงานฐานดริฟท์เหนือเพดาน (`base drift herdado`) แต่ไม่เคยทำให้ PR บริสุทธิ์เป็นสีแดง push → main จะคงเพดานสัมบูรณ์ไว้ และ SHA ฐานที่ไม่สามารถแก้ไขได้จะถอยกลับไปพร้อมกับคำเตือน ในกรณีที่เกิดความล้มเหลวแบบสัมพันธ์ ประตูจะแสดงรายการขอบการนำเข้าสูงสุดสิบรายการที่ไม่มีอยู่ในฐานเป็น `[boundary] new edge: <from> → <to>` ก่อนการพิจารณาตัดสิน และรายงานจำนวนที่ละเว้น ในการดำเนินการ GitHub แต่ละ Edge ที่อยู่ในรายการยังสร้างคำอธิบายประกอบข้อผิดพลาด ซึ่งเชื่อมโยงกับไฟล์ที่นำเข้าเมื่อเส้นทางพอดีกับขีดจำกัดการแสดง 200 อักขระ และไม่มีเครื่องหมายคำสั่งเวิร์กโฟลว์ `##[` แบบเดิม

ตัวเลือก omni-queue (การพุชไปที่ `omni-queue/**` ดูที่ [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) จะได้รับการปฏิบัติเช่นเดียวกับคำขอดึง: เวิร์กโฟลว์ทั้งสองส่งผ่านฐานผู้สมัคร (`needs.changes.outputs.candidateBase`) เป็น `--base-ref` และ `check:ts7-diagnostics-ratchet` ก็วิ่งสวนทางกับมันเช่นกัน สำหรับเกตโค้ดใหม่สองตัว ฐานการเปรียบเทียบคือ SHA เอง ไม่ใช่พาเรนต์แรกของการคอมมิตการรวมระดับสูงสุด ดังนั้นทุกคำขอดึงของแบตช์จะถูกตัดสิน

`workflow_dispatch` ทำงาน การกวาดสีเขียวแบบ release และงาน headroom ทุกคืนไม่มีฐาน PR และเก็บการเปรียบเทียบแบบสัมบูรณ์ (ทั่วโลก) ความครอบคลุม การทำซ้ำ และการครอบคลุมประเภทยังคงอยู่ในระดับโลกในขณะนี้ (เครื่องมือของพวกเขาไม่ได้สร้างความแตกต่างต่อไฟล์ในราคาถูก) ผู้สมัคร — สำหรับการรักษาแบบเดียวกัน

**ปิดเฟสที่ v4.0 (LTS = แน่นกว่าเดิม ไม่ใช่ "กลับสู่ภาวะปกติ")**

1. ในเคล็ดลับ `release/v4.0.0` ล้วนๆ: `npm run quality:headroom --json` สำหรับบันทึก จากนั้น `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update` `--update` — ของประตูตรวจสอบแต่ละประเภทแต่ละบรรทัดพื้นฐานจะลดลงเป็นค่าที่วัดได้
2. ลบ `_policy` ออกจาก `quality-baseline.json` (ติดอาวุธ `--require-tighten` และการธนาคารทุกคืน) กู้คืน `THRESHOLD = 36` (หรือสูงกว่า) ใน `check-openapi-coverage.mjs`
3. กระชับเกินกว่าที่วัดได้เมื่อโมดูลาร์ได้รับผลตอบแทน: ขนาดไฟล์ `cap` กลับไปเป็น 1,000 (หรือ 800), พื้นครอบคลุม + 5, การส่งออกที่ไม่ทำงาน 0 สำหรับแพ็คเกจแบบโมดูลาร์

## Baseline ของ Ratchet (`quality-baseline.json`)

เอ็นจิน ratchet (`scripts/quality/check-quality-ratchet.mjs`) อ่าน `quality-baseline.json`
และเปรียบเทียบกับ `quality-metrics.json` ที่เพิ่งรวบรวมมา เมตริกใดก็ตามที่ถดถอย
เกินค่า epsilon จะทำให้บิลด์ล้มเหลว ใน `ci.yml` เอ็นจินจะทำงานสองครั้งกับส่วนที่ไม่ทับซ้อนกันของ
baseline: `--only coverage.` ใน `test-coverage` และ `--except coverage.` ใน `quality-gate` (ดู
[ratchet ของ coverage ทำงานใน `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage))

เมตริกที่ติดตามอยู่ในปัจจุบัน:

| เมตริก                | ทิศทาง | ความหมาย                                |
| --------------------- | ------ | --------------------------------------- |
| `eslintWarnings`      | `down` | จำนวนคำเตือนของ ESLint ต้องไม่เพิ่มขึ้น |
| `coverage.statements` | `up`   | coverage ของ statement ต้องไม่ลดลง      |
| `coverage.lines`      | `up`   | coverage ของบรรทัดต้องไม่ลดลง           |
| `coverage.functions`  | `up`   | coverage ของฟังก์ชันต้องไม่ลดลง         |
| `coverage.branches`   | `up`   | coverage ของ branch ต้องไม่ลดลง         |

หากต้องการอัปเดต baseline หลังจากมีการปรับปรุงที่แท้จริง:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

แฟล็ก `--update` จะเขียนค่าที่วัดได้ในปัจจุบันลงใน `quality-baseline.json`
การบันทึกการปรับปรุงเป็นงานของ release/nightly ไม่ใช่งานของ feature PR: `--require-tighten`
(ระยะที่ 6A.5) จะทำให้การปรับปรุงที่ยังไม่ได้บันทึกล้มเหลวเฉพาะในโหมด release เท่านั้น (push, schedule, release PR,
การรันในเครื่อง) ใน feature PR (โหมดเกต `pr`) ระบบจะแสดงการปรับปรุงเป็นข้อมูลและผ่านการตรวจสอบ
ส่วนการถดถอยจะทำให้ล้มเหลวในทั้งสองโหมด ในช่วง velocity ระบบจะเป็นเพียงการแจ้งเตือนในทุกที่
(`_policy.requireTighten: false`) ดู
[ไฟล์ที่สร้างขึ้นและ baseline ที่ได้จากการคำนวณซึ่งเขียนใน release](#generated-files-and-derived-baselines-written-at-release)

### Ratchet ของ CodeQL: ความถี่ในการรีเฟรชและทริกเกอร์ด้วยตนเอง

**ขอบเขต** เมื่อเป็น pull request (`CODEQL_RATCHET_SCOPE: auto` ใน `ci.yml` → `quality-gate` และ
`quality.yml` → `lint-guard`) เกตจะประเมินสิ่งที่ PR นั้นเพิ่มเข้ามา: การแจ้งเตือน CodeQL ที่เปิดอยู่จาก
การวิเคราะห์ของ PR เอง (`refs/pull/N/head` ที่ commit ล่าสุด) ซึ่งหมายเลขการแจ้งเตือนนั้นยังไม่เปิดอยู่บน
branch ฐาน ระบบจะล้มเหลวเฉพาะเมื่อ PR เพิ่มการแจ้งเตือนอย่างน้อยหนึ่งรายการ และจำนวนบนฐานรวมกับรายการที่เพิ่มเข้ามา
มีค่าผ่าน `metrics.codeqlAlerts.value` ระบบจะรอสูงสุด
`CODEQL_RATCHET_WAIT_SECONDS` (900 ในทั้งสอง workflow; `--wait` มีผลเหนือค่านี้) โดย polling ทุก 60 วินาที
เพื่อรอการวิเคราะห์ของ head ข้อผิดพลาด 5xx จะลองใหม่หนึ่งครั้ง หากไม่มีการวิเคราะห์ หรือเกิดข้อผิดพลาด API อื่น
ระบบจะย้อนกลับไปใช้ขอบเขต release ด้านล่างและระบุเรื่องนี้ใน log เมื่อฐานมีจำนวนเกินเพดานอยู่แล้ว ขอบเขต PR
จะแสดงคำอธิบายประกอบ `::warning` ("release over the CodeQL ceiling: N > M") บนการตรวจสอบ PR โดยไม่ทำให้ PR ล้มเหลว
จำลองผลการตัดสินของ PR ในเครื่องได้ด้วย
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`

**ขอบเขต release ที่บล็อกการทำงาน** ขอบเขต release จะนับการแจ้งเตือนที่เปิดอยู่ของ branch เริ่มต้นเทียบกับเพดาน
โดยจะบล็อกเฉพาะการ push ไปยัง `main` เท่านั้น: `ci.yml` และ `quality.yml` จะทำงานเมื่อ push
เฉพาะบน `main` และ `omni-queue/**` ขั้นตอนนี้ใช้ `continue-on-error` กับ candidate ของ omni-queue
และ Release-Green จะบันทึกเป็นรายการ DRIFT ซึ่งจะไม่เปิด base-red ดังนั้นก่อนถึง `main` release ที่เกินเพดานจะไม่บล็อกอะไร:
PR สองรายการที่เพิ่มการแจ้งเตือนรายการละหนึ่งรายการให้กับฐานที่มี 5 รายการจะผ่านทั้งคู่
และ release จะไปถึง 7 โดยไม่มีการตรวจสอบสีแดง มีเพียง `::warning` บน PR ถัด ๆ ไป
`validate-release-green.mjs --codeql-hard` ซึ่งเปิดใช้โดยสมัครใจ (ปิดไว้เป็นค่าเริ่มต้น; ขึ้นอยู่กับการตัดสินใจของเจ้าของ)
จะทำให้จำนวนที่วัดได้ซึ่งเกินเพดานเป็น HARD ดังนั้นจึงเปิด issue แบบ base-red ที่ระงับการ merge ไว้
การวัดที่ถูกข้ามจะยังคงเป็น DRIFT การเปิดใช้ใน `nightly-release-green.yml` ยังต้องมี `security-events: read`
และ `GH_TOKEN` ในขั้นตอน validation หากไม่มีสิ่งเหล่านี้ ratchet จะข้ามการทำงาน และรายการจะแจ้งว่า "not
measured"

ขอบเขต release อ่าน **สถานะของ repo ซึ่งรีเฟรชตาม schedule — ไม่ใช่ต่อ PR**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` รายงานว่า
`state: configured`, `schedule: weekly`: เป็นการสแกน default-setup ของ GitHub ไม่ใช่
การวิเคราะห์ต่อการ push แต่ละครั้ง ผลที่ตามมาคือ หลังจาก PR ที่ **แก้ไข** การแจ้งเตือนถูก merge แล้ว
ขอบเขต release จะยังคงอ่านจำนวนเดิมที่สูงกว่า จนกว่าการสแกนตาม schedule ครั้งถัดไปจะทำงาน
PR ที่เปิดอยู่จะถูกประเมินในขอบเขต PR ดังนั้นจำนวน release ที่ล้าสมัยจะไม่ทำให้ PR เหล่านั้นเป็นสีแดงอีกต่อไป

**การรีเฟรชด้วยตนเอง**: `gh workflow run codeql.yml --ref release/vX.Y.Z` จะรัน
การวิเคราะห์อีกครั้งและเผยแพร่การแจ้งเตือนใหม่ภายในไม่กี่นาที อ่าน `.github/workflows/codeql.yml`
ก่อน — ส่วนหัวของไฟล์อธิบายว่าไฟล์นี้เป็นแบบ `workflow_dispatch`-only **เนื่องจากขัดแย้งกับ
"การตั้งค่าเริ่มต้น" ของ GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`) การคืนทริกเกอร์ `push`/`pull_request`/
`schedule` ต้องมี **การดำเนินการของเจ้าของก่อน**: Settings → Code security →
CodeQL: Default → Advanced อย่าเพิ่มทริกเกอร์ `schedule:` โดยไม่เปิดสวิตช์นั้น —
เพราะจะทำให้เกิดเพียงการรันที่ล้มเหลว

**ปรับ baseline ให้เข้มงวดขึ้นหลังจากจำนวนลดลง** — `node scripts/check/check-codeql-ratchet.mjs
--update` จะเขียนจำนวนใหม่ที่วัดได้ลงใน `quality-baseline.json` →
`metrics.codeqlAlerts.value` เพื่อไม่ให้ ratchet อนุญาตให้เกิดการถดถอยกลับขึ้นไปถึงเพดานเดิมอย่างเงียบ ๆ
ตัวอย่างการทำงาน (2026-09-02/03): PR #12502 แก้ไขการแจ้งเตือนจริง 7 รายการ
(วัดการแจ้งเตือนที่เปิดอยู่ได้ลดจาก 13 → 6); PR #12530 ปรับ baseline ที่หยุดตรึงไว้ให้เข้มงวดขึ้นจาก 11 → 6 ให้ตรงกัน;
จากนั้นการแจ้งเตือนที่เหลือ 6 รายการถูก dismiss พร้อมเหตุผลแยกตามการแจ้งเตือน จนเหลือ 0 รายการที่เปิดอยู่

**การ dismiss ขึ้นอยู่กับการตัดสินใจของผู้ปฏิบัติงาน (กฎตายตัวข้อ #14)** — ห้าม dismiss การแจ้งเตือน CodeQL
โดยไม่บันทึกเหตุผลทางเทคนิคไว้ในความคิดเห็นของการ dismiss: `won't fix` สำหรับข้อกำหนดของ upstream-protocol,
`used in tests` สำหรับ test fixture, `false positive` สำหรับ sanitizer ที่ CodeQL มองไม่เห็น
(ตัวอย่างก่อนหน้า: `docs/security/ERROR_SANITIZATION.md`)

---

## นโยบายการลองทดสอบซ้ำ (WS5.4, v3.8.49)

การลองซ้ำจะกำหนดแยกตาม runner ไม่ใช่การลองซ้ำแบบครอบคลุมทั่วทั้งระบบ — การลองซ้ำแบบครอบคลุม
จะเปลี่ยน regression จริงให้กลายเป็น flake ที่มองไม่เห็น:

| Runner           | นโยบาย                                                                                                                                              | เหตุผล                                                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Playwright (e2e) | `retries: 2` ใน CI เท่านั้น พร้อม `trace: on-first-retry`                                                                                           | จังหวะเวลาของเบราว์เซอร์/เครือข่ายไม่แน่นอนโดยแท้จริง การลองซ้ำพร้อม trace จะเปลี่ยน flake ให้เป็นอาร์ติแฟกต์ที่วิเคราะห์หาสาเหตุได้ |
| Vitest           | ไม่มีการลองซ้ำทั่วโลก การทดสอบที่พิสูจน์แล้วว่าเกิด flake จะได้รับการลองซ้ำแบบระบุเฉพาะการทดสอบอย่างชัดเจน (มองเห็นได้ใน diff และผ่านการรีวิวใน PR) | ทำให้รายการ quarantine อยู่ใน repo และไม่เคยคลุมเครือ                                                                                |
| node:test (unit) | ไม่ลองซ้ำ ไม่ว่าในกรณีใด                                                                                                                            | การทดสอบระดับ unit ที่เกิด flake เป็นบั๊กในตัวการทดสอบ — แก้ไข อย่ารันใหม่แบบสุ่ม                                                    |

SLO เป้าหมายเมื่อมี telemetry ของ flake แล้ว (WS5.2/5.3): อัตรา flake ต่อการทดสอบ <1%
(เกณฑ์ "แก้ไขทันที") อัตราผ่านต่อ pipeline ≥95% ค่าอ้างอิงจากอุตสาหกรรม —
ปรับเทียบใหม่กับการวัดผลของเราเอง

## การเลื่อนถอยของ Ratchet ระดับรีลีส (WS5.5, v3.8.49)

เมื่อ ratchet (ขนาดไฟล์, ความซับซ้อน, คำเตือน eslint) ถดถอยบนปลายรีลีสที่เป็น PURE
กล่าวคือ เกิดการถดถอยจากผลรวมของการ merge และไม่มี PR ใดเพียงรายการเดียวที่ทำให้เกิด
การถดถอยซ้ำได้บน branch ของตนเอง การแก้ไขนั้นเป็นหน้าที่ของ **release captain เพียงครั้งเดียวบน
release branch**: ให้เลือกการแยกโค้ด/refactor เป็นอันดับแรก และ rebaseline เฉพาะเมื่อมีรายการ
เหตุผลที่บันทึกไว้เท่านั้น ห้ามผลักภาระการเลื่อนถอยจากผลรวมไปยัง PR ของ contributor และห้าม
rebaseline แยกตาม PR (เพราะจะซ่อน regression ที่เกิดขึ้นจริง) ให้แยกแยะสาเหตุก่อน: ทำให้สถานะ
แดงเกิดซ้ำบนปลายรีลีสที่เป็น pure ใน probe worktree ก่อนสันนิษฐานว่า PR ของคุณเป็นสาเหตุ

## ไฟล์ที่สร้างขึ้นและค่า baseline ที่ได้มา (เขียนเมื่อรีลีส)

แผนวันที่ 2026-11-13 ("ตัวเลขและข้อความที่ได้มาจะถูกแก้ไขให้เสร็จสิ้นเมื่อรีลีสเท่านั้น"): PR ฟีเจอร์จะเปลี่ยนแปลง
**แหล่งข้อมูล** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, แคตตาล็อกทักษะ,
แคตตาล็อก free tier และ e2e spec ใหม่ แต่จะไม่สร้างไฟล์ที่คำนวณจากแหล่งข้อมูลนี้ขึ้นใหม่ และ
จะไม่บันทึกการปรับปรุงที่วัดได้ลงใน baseline ไฟล์เหล่านั้นจะถูกเขียนใหม่ครั้งเดียวโดย
การรีเฟรชเมื่อรีลีส (`release:refresh-derived`) หรือโดย PR รีเฟรชรายคืน ก่อนหน้านี้ PR ที่อยู่
ร่วมกันทุกอันจะมีสำเนาที่สร้างขึ้นใหม่ของตัวเอง และเกิดข้อขัดแย้งกับการ merge ครั้งถัดไป
(2026-11-13: มี PR ที่เปิดอยู่ 30 จาก 321 รายการเขียน `PROVIDER_REFERENCE.md` ใหม่ และ 26–28 รายการ
เขียนไดอะแกรมใน README ใหม่)

**ตัวตรวจสอบ** `check:pr-derived-paths` (งาน `pr-test-policy`) จะทำให้ PR ฟีเจอร์ล้มเหลวหากแตะ
ไฟล์ในตระกูลที่อยู่ใน `config/quality/derived-paths/`:

| ตระกูล      | ไฟล์                                                                                                                                                                                                                                                               | เขียนใหม่โดย                                                                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; SVG ของ README ที่สร้างขึ้นใหม่ทั้งสิบสองไฟล์; `skills/*/references/**`; ไฟล์ `SKILL.md` ที่ไม่มีบล็อกที่กำหนดเอง | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

ผู้เขียน (`release/v*`, `chore/derived-*` และ `chore/bank-ratchet-*` สำหรับ baseline) ได้รับการยกเว้น เช่นเดียวกับ
PR ที่เปลี่ยนแปลงเพียงตระกูลเดียวพร้อมไฟล์ประกอบ (สำหรับ `generated`: สคริปต์ generator, การทดสอบของสคริปต์เหล่านั้น,
อินพุตของ agent-skill — `src/shared/constants/agentSkills.ts`, เอกสาร `skills/**` ที่เขียนด้วยมือ,
`docs/openapi.yaml` — และ `changelog.d/**`) เช่น การเปลี่ยนเลย์เอาต์ hero พร้อม SVG ที่สร้างขึ้นใหม่
หรือการแก้ไข skills ซึ่งการทดสอบอ่านไฟล์ `SKILL.md` ที่สร้างขึ้นใหม่ ไฟล์ `SKILL.md` ที่มีบล็อก
`<!-- skill:custom-start -->` ที่เขียนด้วยมือจะไม่อยู่ในตระกูลนี้: บล็อกที่กำหนดเองจะยังคงแก้ไขได้
ถัดจากฟีเจอร์

การล้าง orphan จะไม่ถูกตัดสินโดยตระกูลเหล่านี้เช่นกัน: PR อาจลบ `docs/i18n/<locale>/<doc>` ได้
เมื่อ merge base มี mirror ดังกล่าว และ `<doc>` ไม่มีอยู่ใน head ของ PR อีกต่อไป และอาจแก้ไข
`.i18n-state.json` ได้เฉพาะเพื่อลบเอกสารดังกล่าวออกจาก `sources` ตัวตรวจสอบจะแสดงไฟล์เหล่านั้นไว้ภายใต้
`orphan-cleanup` การลบ mirror ของเอกสารที่ยังคงมีอยู่นั้นยังถือเป็นการละเมิด: ไม่มี pipeline อื่น
ติดตามสถานะดังกล่าว และ mirror ของ `llm.txt` และ `CHANGELOG.md` มีผู้เขียนของตัวเอง

**การตรวจสอบในแต่ละโหมด gate** (`scripts/check/lib/gateMode.mjs`; ตัวช่วย
`scripts/check/lib/derivedArtifactScope.mjs`):

| การตรวจสอบ                                                                        | `release` (push, schedule, release PR, local)                       | `pr` (feature PR, queue batch)                                                                                                                                                                                               |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                         | ทักษะทุกอย่างต้องตรงกับผลลัพธ์ของตัวสร้าง                           | เฉพาะทักษะที่ข้อความซึ่งสร้างขึ้น (นอกบล็อกกำหนดเอง) หรือ `references/` ถูกแก้ไขโดย PR เท่านั้น; มิฉะนั้น `SKIP reason=pr-mode`                                                                                              |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history)       | SVG ทุกไฟล์ต้องตรงกับตัวสร้าง; ทุกสเปกต้องมีรายการ timings          | เฉพาะอาร์ติแฟกต์ที่ PR แก้ไขเท่านั้น; ส่วนที่เหลือ `SKIP reason=pr-mode`; หากไม่มี diff base → พิจารณาอาร์ติแฟกต์ทุกไฟล์ (ปิดการทำงานเมื่อไม่แน่ใจ)                                                                          |
| การทดสอบเปรียบเทียบไบต์ของ SVG ใน README (`tests/unit/docs/readme-*-svg.test.ts`) | SVG ทุกไฟล์                                                         | เฉพาะ SVG ที่ PR แก้ไข เมื่อสามารถแก้ไข base ได้; ดังนั้นใน `test-unit` checkout แบบตื้นของ PR จะไม่มี base การทดสอบจึงข้ามด้วย `SKIP reason=base-unresolved` และ `check:generated-artifacts` เป็นผู้รับผิดชอบการเปรียบเทียบ |
| ความครบถ้วนของ e2e timings (`tests/unit/balance-e2e-shards.test.ts`)              | ทุกสเปกต้องมีรายการ                                                 | ใช้กฎเดียวกับการทดสอบ SVG (สเปกใหม่จะทำงานด้วยน้ำหนักค่ามัธยฐาน)                                                                                                                                                             |
| `check-quality-ratchet.mjs --require-tighten`                                     | การปรับปรุงที่ยังไม่ได้บันทึกเข้าธนาคารจะล้มเหลว (ยกเว้น `_policy`) | รายงานการปรับปรุง แต่จะไม่ล้มเหลว; การถดถอยยังคงล้มเหลว                                                                                                                                                                      |

โหมด release จะคงผลการตัดสิน รหัสทางออก และข้อความของการตรวจสอบเหล่านี้ไว้เช่นเดิมก่อนการแยกโหมด; อย่างมากจะเพิ่มหนึ่งบรรทัดเพื่อระบุโหมดที่แก้ไขได้ (`[agent-skills-sync] mode=release (auto: local run)`) การทดสอบจะข้ามผ่านตัวเลือก `{ skip: releaseOnlyUnlessTouched(...) }` ของ node:test ซึ่ง `check:test-masking` จะแสดงไว้ในบล็อกรายงานเท่านั้น (ไม่ใช่ `.skip(` หรือ `{ skip: true }` จึงไม่นับเป็นการข้ามแบบถาวร) `check:generated-artifacts` จะทำงานเมื่อสามารถแก้ไข base ได้: ใน job `lint` (`fetch-depth: 0`) ทันทีหลัง `check:agent-skills-sync` เมื่อทำงานในเครื่อง
`npm run check:generated-artifacts -- --mode=pr` จะแสดงสิ่งที่ขั้นตอนดังกล่าวพิจารณาบน PR การตรวจสอบยอดรวมของผู้ให้บริการใน `check:docs-counts` ("Provider reference total (doc vs live modules)") เป็นส่วนหนึ่งของ gate การนับ และใช้โหมดของ gate ดังกล่าวเอง

ไม่จัดอยู่ในกลุ่มใดโดยตั้งใจ: ไฟล์นโยบายที่ผู้คนเป็นผู้ตัดสิน (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) และเพดานที่ feature PR อาจต้องแก้ไขพร้อมกับโค้ด (`quality-baseline.json` รายการเมตริก, baseline ของ typecheck/file-size/complexity, `eslint-suppressions.json` — ถูกตัดรายการโดยการทำงานของ ESLint ก่อน commit เมื่อ PR แก้ไข violation ที่ถูกตรึงไว้) `src/i18n/routeNamespaces.generated.json` ก็เป็นไฟล์ที่สร้างขึ้นเช่นกัน แต่ยังคงอยู่ใน feature PR: แอปนำเข้าไฟล์นี้ขณะทำงาน จึงไม่สามารถรอการรีเฟรชได้

## การเก็บสะสมการลดค่า Ratchet — ทิศทางขาลง (#8584)

ratchet เป็นระบบอัตโนมัติเพียงครึ่งเดียว และเป็นครึ่งที่ผิดเสียด้วย การ **เพิ่ม** cap คือการแก้ไข
JSON ด้วยตนเองซึ่งใช้เวลาสิบวินาที และเป็นวิธีที่เร็วที่สุดในการปลดล็อก PR ที่เป็นสีแดง
การ **ลด** cap ต้องมีผู้รัน `--update` และ commit ผลลัพธ์ — และก่อนที่จะมี job
`bank-ratchet-shrinks` ก็ไม่มี workflow ใดรันคำสั่งนี้ ผลที่วัดได้
(2026-07-25): มีไฟล์ frozen 18 ไฟล์ที่มีขนาดไม่เกิน cap 800 บรรทัดสำหรับไฟล์ใหม่อยู่แล้ว โดยกรณีที่แย่ที่สุด
อยู่ที่ 132 เท่า (`src/shared/validation/schemas.ts` มี 19 บรรทัดแต่ถือ cap ไว้ที่ 2,523);
เพดานความซับซ้อนขยับจาก `1794 → 2169` ตลอดบันทึก rebaseline ประมาณ 37 รายการ โดยลดลงเพียง
ครั้งเดียว (−1); และมีการเขียนว่า "ปรับให้เข้มงวดผ่าน `--update` ในรอบถัดไป" 31 ครั้ง แต่ทำจริง
เพียงครั้งเดียว cap ที่ยังคงอยู่หลังจากโค้ดที่ทำให้ต้องมี cap นั้นหมดไปแล้ว จะเปลี่ยนทุกการแยกส่วนโค้ด
ที่เสร็จสมบูรณ์ให้กลายเป็นโควตาการเติบโตสำหรับผู้ที่มาแก้ไขไฟล์นั้นเป็นรายถัดไปโดยไม่ส่งสัญญาณเตือน

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** ปิดวงจรดังกล่าว:

|          |                                                                                                             |
| -------- | ----------------------------------------------------------------------------------------------------------- |
| รันเมื่อ | `schedule` (3×/วัน) + `workflow_dispatch` — ตั้งใจ **ไม่** ใช้ `push`                                       |
| วัดผล    | `release/vX.Y.Z` ที่สูงที่สุด โดยใช้การ resolve และ injection guard แบบเดียวกับ `release-green`             |
| เขียน    | `check:file-size --update` และ `check:complexity-ratchets --update` (ทั้งสองลดค่าได้อย่างเดียวตามโครงสร้าง) |
| ตรวจสอบ  | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                    |
| ส่งมอบ   | PR ที่เป็นปัจจุบันเสมอเพียงรายการเดียวไปยัง release branch — อัปเดตแบบบังคับและไม่สร้างสแปม                 |

การเก็บสะสมจะทำเป็นชุดแทนที่จะทำทุกครั้งที่ push เพราะไม่มีข้อกำหนดด้าน latency (เก็บสะสมการลดค่า
ภายใน 8 ชั่วโมงก็เพียงพอ) ขณะที่การรันทุกครั้งที่ merge จะสร้าง PR branch ใหม่ซ้ำหลายครั้ง
ระหว่างแคมเปญ merge และเสียค่าใช้จ่ายในการรัน ESLint แบบเต็มทุกครั้ง การตรวจจับยังคงทำเมื่อ
push (`release-green`); มีเพียงการเก็บสะสมเท่านั้นที่ทำเป็นชุด

### ตัวตรวจสอบความปลอดภัย

job นี้เขียนลง baseline โดยไม่มีผู้ดูแล ดังนั้น `verify-ratchet-bank.mjs` จึงเป็นสิ่งที่ทำให้
การดำเนินการดังกล่าวยอมรับได้ มันจะ diff tree หลัง `--update` กับ `HEAD` และ **ยุติ job
ก่อนที่จะมี commit ใดเกิดขึ้น** — โดยไม่เปิด PR — เว้นแต่ทุกการเปลี่ยนแปลงจะเป็นหนึ่งในรายการต่อไปนี้:

- รายการตัวเลข `frozen` / `testFrozen` ที่ถูก **ลดค่า** หรือ **ลบออก**
- `complexity-baseline.json` → `count` ถูก **ลดค่า**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` ถูก **ลดค่า**

สิ่งอื่นทั้งหมดจะถือว่าล้มเหลว: การเพิ่มตัวเลข, การเพิ่มรายการ, การเปลี่ยน `cap`/`testCap` หรือ
การลบ/เขียนบันทึก `_rebaseline_*` ใหม่ (บันทึกเหล่านี้คือ audit trail ที่อธิบายว่าเหตุใดเพดานแต่ละค่า
จึงมีอยู่ และถูกจัดเก็บภายใน object `frozen` เดียวกับรายการไฟล์)
บอตที่สามารถเพิ่ม cap ได้จะแย่กว่าสถานะปัจจุบันอย่างชัดเจน ตัวป้องกัน regression:
`tests/unit/verify-ratchet-bank.test.ts`

job นี้จะไม่ push ไปยัง `release/*` — มนุษย์เป็นผู้ merge PR ดังนั้นผลการวัดที่ผิดพลาด
จึงไม่สามารถถูกรวมเข้าไปโดยไม่ได้รับการตรวจสอบได้

## นโยบายรายการที่อนุญาต

ทุกประตูที่ไม่สามารถล้มเหลวในการละเมิดที่มีอยู่แล้วจะใช้รายการที่อนุญาตแบบแช่แข็ง (เช่น `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`) นโยบายคือ:

**แก้ไขต้นเหตุ; ใช้รายการที่อนุญาตเฉพาะเมื่อมีการละเมิดอยู่แล้วและไม่สามารถแก้ไขได้ใน PR เดียวกัน**

เมื่อเพิ่มรายการลงในรายการที่อนุญาต ให้ทำดังนี้

1. รวมความคิดเห็นพร้อมเหตุผล
2. อ้างอิงถึงปัญหาการติดตาม (เช่น `// #3498 — Phase 2 feature, not yet implemented`)
3. ลบรายการใน PR เดียวกันที่แก้ไขการละเมิด — รายการเก่าที่ไม่ระงับการละเมิดที่ใช้งานอยู่อีกต่อไปถือเป็นข้อบกพร่อง (การบังคับใช้เก่าของ 6A.3 จะทำให้เกตล้มเหลวในรายการที่อนุญาตที่ถูกละเลยเมื่อนำไปใช้งาน)

ทำ** ไม่** เพิ่มรายการที่อนุญาตเพื่อให้การทดสอบผ่านเร็วขึ้น ประตูสีเขียวที่มีรายการที่อนุญาตเพิ่มขึ้นถือเป็นความรู้สึกผิดๆ เกี่ยวกับคุณภาพ

### เมื่อเกตล้มเหลวบน PR ของคุณ

1. **อ่านเอาต์พุตเกตอย่างระมัดระวัง** — จะบอกคุณอย่างชัดเจนว่าไฟล์หรือสัญลักษณ์ใดละเมิดกฎ
2. **แก้ไขการละเมิด** — gate ส่วนใหญ่เป็นการตรวจสอบระบบไฟล์ที่กำหนดซึ่งจะผ่านทันทีที่โค้ดถูกต้อง
3. **หากมีการละเมิดอยู่ก่อนแล้ว** (เช่น คุณไม่ได้แนะนำมัน แต่ตอนนี้เกตครอบคลุมมันแล้ว): เพิ่มรายการที่อนุญาตพร้อมความคิดเห็นที่ให้เหตุผลและปัญหาการติดตาม
4. **หากประตูเป็นวงล้อ** (ความครอบคลุม คำเตือน ESLint การทำซ้ำ ความซับซ้อน): การเปลี่ยนแปลงของคุณทำให้การวัดแย่ลง แก้ไขปัญหาที่ซ่อนอยู่ หรือเรียกใช้ `npm run quality:ratchet -- --update` (ไม่บ่อยนัก) หากการเปลี่ยนแปลงนั้นเกิดขึ้นโดยเจตนาและการลดประสิทธิภาพของหน่วยเมตริกนั้นยอมรับได้ — แต่บันทึกสาเหตุไว้ในคำอธิบาย PR
5. **ประตูที่ปรึกษา** (`continue-on-error: true`) เป็น — ที่ให้ข้อมูลซึ่งไม่ได้บล็อกการผสาน แต่ปรากฏในสรุป CI แก้ไขมันต่อไป

---

## การเพิ่มเกตใหม่

1. สร้าง `scripts/check/check-<name>.mjs` (หรือ `.ts`) เกตเชิงนโยบายจะจบการทำงานด้วยรหัส 0/1
   ส่วนเกตแบบ ratchet จะส่งเมตริกไปยัง `quality-metrics.json` ผ่าน `collect-metrics.mjs`
2. เพิ่ม `"check:<name>": "node scripts/check/check-<name>.mjs"` ลงใน `package.json`
3. เชื่อมต่อเกตใน `.github/workflows/ci.yml` ภายใต้ job ที่เหมาะสม
   (นโยบาย → `lint` หรือ `docs-sync-strict`; ratchet → `quality-gate`)
4. หากเกตมี allowlist ให้ใช้ `reportStaleEntries()` จาก
   `scripts/check/lib/allowlist.mjs` เพื่อให้ตรวจจับรายการที่ค้างอยู่ได้โดยอัตโนมัติ
5. เขียนการทดสอบใน `tests/unit/build/` ซึ่งครอบคลุมตรรกะการตรวจจับของเกต
6. อัปเดตเอกสารนี้ (เพิ่มแถวในตาราง job ที่เกี่ยวข้อง)

---

## เครื่องมือสำหรับเอเจนต์: LSP-in-the-loop (เลือกใช้ได้)

นอกเหนือจากเกต CI แล้ว OmniRoute ยังมาพร้อมโครงร่าง `agent-lsp` แบบ **เลือกใช้ได้**
(`.mcp.json` ระดับโปรเจกต์, Fase 7 Task 15) ให้สร้าง `.mcp.json`
เพื่อเปิดให้เอเจนต์เขียนโค้ดเข้าถึงเซิร์ฟเวอร์ภาษา TypeScript เพื่อให้เอเจนต์สามารถตรวจหาสัญลักษณ์ /
การวินิจฉัย **ก่อน** เขียนโค้ด — เป็นกลไกตรวจสอบก่อนกล่าวอ้างว่า compile ได้ ซึ่งทำงานเสริมกับ
`typecheck:core` และลดข้อผิดพลาดประเภท "สัญลักษณ์ที่แต่งขึ้น" ได้ตั้งแต่ต้นทาง กลไกนี้ตั้งใจ
ไม่ให้โหลดโดยอัตโนมัติ (คุณเป็นผู้เลือกและตรวจสอบบริดจ์ MCP↔LSP) รายการที่เสียจะเพียงบันทึก
ข้อผิดพลาดในการเชื่อมต่อ และจะไม่ทำให้เซสชันหยุดทำงาน

---

## Backlog การปรับลดความซ้ำซ้อน (การทบทวน ROI — ระยะที่ 9 คลื่นที่ 3)

รายการนี้ได้รับการตรวจสอบเทียบกับ `ci.yml` เมื่อวันที่ 2026-06-17 (เวอร์ชันก่อนหน้าไม่ได้ระบุ
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`) การทบทวน ROI ของชุดที่ตรวจสอบแล้ว
ระบุรายการที่อาจปรับลดความซ้ำซ้อนดังต่อไปนี้ **การ merge เป็นการเปลี่ยนแปลง CI เชิงกลไก ส่วนการสลับ/การลบเป็นการตัดสินใจเชิงนโยบายที่สงวนไว้สำหรับผู้ปฏิบัติงาน** ยังไม่มีรายการใดด้านล่างถูกนำไปใช้

**นอกจากนี้ยังไม่ได้จัดทำเอกสารข้างต้น** (เป็นคำแนะนำ สัญญาณต่ำ): job `docs-lint`
(markdownlint + Vale โดยทั้ง job ใช้ `continue-on-error`) และ workflow scanner แบบแยกเดี่ยว
`semgrep.yml` / `codeql.yml` / `scorecard.yml` มี `semgrepFindings: 0` อยู่ใน
`quality-baseline.json` แต่ยังไม่ได้เชื่อมกับ ratchet ที่บล็อกการทำงานใน `ci.yml` — ขณะนี้เมตริกนี้จึงไม่มีการใช้งานจริง

### Merge / การกำจัดรายการซ้ำ (เชิงกลไก ความเสี่ยงต่ำกว่า)

ผู้สมัครแต่ละรายการได้รับการตรวจสอบเทียบกับสถานะ gate ที่ใช้งานจริงเมื่อวันที่ 2026-06-17 (เชื่อใจแต่ต้องตรวจสอบ);
การ merge ที่ดูเหมือนชัดเจนหลายรายการกลับซ่อนหนี้ทางเทคนิคไว้ และ **ไม่ใช่การแทนที่แบบนำไปใช้ได้ทันที**

- **`check:docs-sync` ทำงานซ้ำสองครั้ง** — ทำงานแยกเดี่ยวใน job `lint` และทำงานอีกครั้งภายใน `check:docs-all` (`docs-sync-strict`) รวมถึงใน husky pre-commit hook ✅ **เสร็จแล้ว** — ลบการเรียกใช้จาก `lint` แบบแยกเดี่ยวแล้ว
- **การสแกน CVE** — ❌ **ไม่ใช่การ merge ที่สะอาด** `audit:deps` จะบล็อกคำแนะนำระดับ high และ critical (ในการรันที่ไม่ใช่ PR และใน pull request ที่มีการเปลี่ยนแปลง dependency manifest) รวมถึงการ audit ที่ไม่สมบูรณ์ใน lockfile ทั้งห้าไฟล์ `check:vuln-ratchet` (osv) จะล้มเหลวเมื่อเกิด _regression_ เทียบกับ baseline ที่ commit ไว้ และปฏิเสธการวัดที่ขาดหายเมื่อจำเป็น คงทั้งสองรายการไว้เพื่อรักษาเกณฑ์ความรุนแรงของ npm ที่กำหนดตายตัว ใบรับรองการ audit ของแต่ละแพ็กเกจที่เป็นอิสระต่อกัน และการตรวจสอบ baseline ของ OSV

### ข้อยกเว้นคำแนะนำด้าน dependency

`config/quality/dependency-audit-exceptions.json` เก็บคำแนะนำที่ `audit:deps` และ
`check:vuln-ratchet` แยกไว้ระหว่างที่ยังไม่สามารถนำการแก้ไขขึ้นระบบได้ (`scripts/lib/dependency-audit-exceptions.mjs`)
รายการหนึ่งจะระบุแพ็กเกจที่ต่ำกว่าเวอร์ชันหนึ่ง, รหัส GHSA ที่ครอบคลุม, dev parents ที่อนุญาตให้ต้องใช้แพ็กเกจดังกล่าว, `expiresAt`, issue สำหรับติดตาม และเหตุผล รายการจะมีผลเฉพาะเมื่อ:

- สำเนาทุกชุดของแพ็กเกจที่ต่ำกว่าเวอร์ชันแก้ไขใน lockfile นั้นเป็น `dev: true` และถูก require โดย dev parents ที่ระบุไว้เท่านั้น (หากมีเส้นทาง production gate จะล้มเหลว);
- มีการระบุคำแนะนำไว้และไม่ใช่ระดับ critical (คำแนะนำใหม่หรือระดับ critical ยังคงบล็อกการทำงาน);
- ยังไม่หมดอายุ และรีลีสล่าสุดใน `retireWhenLatest` ยังไม่ขึ้นต่อกับ major ที่ได้รับการแก้ไข

การเพิ่มหรือขยายรายการเป็นการตัดสินใจของเจ้าของรายการ รายการปัจจุบัน: `tar` ที่ต่ำกว่า 8.0.0 (#21921)

- **การตรวจจับ cycle** — ✅ **เสร็จแล้ว** (#15159 G-01/G-02) ข้อความเดิมในส่วนนี้เรียก `check:cycles` ว่าเป็น gate "สีเขียวที่คัดสรรแล้ว" และให้เหตุผลว่าควรคงไว้เป็น blocking เนื่องจาก `check:circular-deps` (dpdm) รายงาน 91 cycles สีเขียวนั้นเป็น **สีเขียวลวง**: `check:cycles` สแกน 5 ไดเรกทอรีย่อย (450 ไฟล์), จับคู่เฉพาะ `import|export … from` แบบ static และตัด specifier ของ `@/` และ `@omniroute/open-sse/` ออกทั้งหมด จึงไม่สามารถมองเห็น cycle แบบ dynamic-import + alias ที่มีอยู่เป็นส่วนใหญ่ใน repo ได้ แก้ไขแล้ว: gate จะเดินสำรวจ `src` + `open-sse` (5023 ไฟล์), รวบรวม specifier จาก TypeScript AST (ดังนั้น `import("…")` จะถูกนับ แต่ `typeof import("…")` ในตำแหน่ง type จะไม่ถูกนับ) และ resolve `paths` ของ tsconfig พบ **14** cycles ไม่ใช่ 0 เนื่องจากไม่สามารถแก้ cycle ที่มีอยู่ก่อนแล้ว 14 รายการใน gate PR ได้ `check:cycles` จึงเป็น **ratchet** (`--ratchet`, เพดาน `metrics.cycles.value = 14` ใน `quality-baseline.json`, `direction: down`) — จะบล็อกเฉพาะ _regression_ และจำนวนจะลดลงได้เท่านั้น CI รัน `npm run check:cycles:ratchet` การลดจำนวน cycle ดำเนินควบคู่กับ **A-01** `check:circular-deps` (dpdm) ยังคงเป็นคำแนะนำเพื่อใช้เป็นความเห็นที่สองซึ่งครอบคลุมกว่า
- **Complexity** — ✅ **เสร็จแล้ว** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ใช้การเดินสำรวจ ESLint เพียงครั้งเดียว และนับตาม ruleId เพื่อให้ baseline ของ cyclomatic+max-lines และ cognitive ยังคงแยกจากกัน; `check:complexity` / `check:cognitive-complexity` แต่ละรายการยังคงมีไว้สำหรับ `--update` แบบ local
- **การป้องกันการหลอนของ `/api`** — ✅ **เสร็จแล้ว** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): ใช้ inventory ของ FS สำหรับ `src/app/api` เพียงครั้งเดียว ส่วน openapi-routes + docs-symbols ยังคงรายงานแยกจากกัน; แต่ละรายการยังคงมีไว้สำหรับการรันแบบ local
- **`check:node-runtime` ทำงานใน 11 jobs** — ⚠️ **ROI ต่ำ** แต่ละรายการใช้ runner แยกกัน และ check ใช้เวลาน้อยกว่า 1 วินาที; ประหยัดเวลารวมประมาณ 10 วินาที แต่ต้องแลกกับการสูญเสีย guard ราคาถูกในแต่ละ job ไม่คุ้มกับความเปลี่ยนแปลงที่ต้องทำ
- **`typecheck:noimplicit:core` บน CI lint** — ✅ **ลบออกจาก job lint แล้ว** (เดิมเป็น advisory ที่ใช้ `continue-on-error`); surface ของ type ที่เป็น blocking คือ `typecheck:core` + `check:type-coverage` ส่วนสคริปต์ local ยังคงไว้

### Flip / การตัดสินใจ (นโยบายของผู้ปฏิบัติงาน)

- `check:openapi-security-tiers` (advisory) — ❌ **ไม่สามารถสลับได้อย่างสะอาด** โดยจะจบการทำงานด้วยรหัส 0 แต่เตือนว่า route ของ `traffic-inspector` หลายรายการภายใต้ `LOCAL_ONLY_API_PREFIXES` ขาด annotation `x-loopback-only: true` การบังคับใช้จำเป็นต้องเพิ่ม annotation เหล่านั้นลงใน `openapi.yaml` ก่อน
- `typecheck:noimplicit:core` (advisory) — ส่วนใหญ่ถูกครอบคลุมโดย ratchet ของ `check:type-coverage` ที่เป็น blocking แล้ว สลับให้เป็น ratchet หรือลบการทำงาน `tsc` รอบที่ซ้ำซ้อน
- `test:vitest:ui` (ขณะนี้เป็น **blocking**) — failure ที่มีอยู่ก่อนแล้วถูกยกเว้นไว้อย่างชัดเจนใน `vitest.config.ts` พร้อมคอมเมนต์ติดตาม `// #8618`; failure ใหม่จะทำให้ job ล้มเหลว
- `check:secrets` (gitleaks, ratchet แบบ blocking ที่หยุดไว้ที่ false-positive ซึ่งมีเอกสารกำกับ 3 รายการ) — เพิ่มทั้ง 3 รายการลง allowlist เพื่อให้ลดลงเหลือ 0 หรือลดระดับเป็น advisory มีความซ้ำซ้อนกับ GitHub native secret-scanning + `check:public-creds`
- `check:pr-evidence` (blocking, ใช้การค้นหาข้อความในเนื้อหา PR) — มีความเสี่ยง false-positive สูง; หากลบออกจะทำให้การบังคับใช้ Hard Rule #18 อ่อนลง ดังนั้นนี่จึงเป็นการตัดสินใจเชิงนโยบายอย่างแท้จริง
- `semgrep` (advisory แบบแยกเดี่ยว) — มีความซ้ำซ้อนกับ CodeQL สำหรับตระกูล OWASP; เชื่อม baseline เข้ากับ ratchet หรือลบออก

## เอกสารที่เกี่ยวข้อง

- ห่วงโซ่อุปทาน (แหล่งที่มา, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — พาริตี้เกตชุดคีย์

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, งาน `i18n-ui-coverage`) เปรียบเทียบชุดคีย์ลีฟของทุก `src/i18n/messages/<locale>.json` กับ `en.json` และล้มเหลวกับลีฟที่ขาดหายไปหรือลีฟพิเศษ ไม่ว่าคีย์จะถูกเพิ่มเมื่อใด ตัวยึดตำแหน่ง `__MISSING__:` นับเป็นปัจจุบัน (เนื้อหาคือธุรกิจของประตูอัตราส่วน) มันเป็นส่วนเสริมที่สมบูรณ์ของประตู diff-based/percentage ทั้งสอง: `check-ui-keys-coverage` บังคับใช้พื้น 80 % ต่อสถานที่ (คีย์ที่หายไป 43 รายการจาก ~ 13,000 ยังคงอ่านได้ 99.7 %) และ `check-new-key-coverage` ตัดสินเฉพาะคีย์ที่ PR เพิ่มใน `en.json` ชุดสถานที่ถูกสร้างขึ้นจาก `en.json` ของวันที่สาขาถูกตัดและแปลเป็นเวลาวันในขณะที่ฐานยังคงเพิ่มคีย์ แบทช์ PR ไม่ได้เพิ่มคีย์เอง ดังนั้นพี่น้องทั้งสองจึงเงียบเมื่อแบทช์ 1 (#13044) ลงคีย์ 43 คีย์สั้นในเก้าโลแคลและแบทช์ 2 (#13660) 10 คีย์สั้นในแปด (2026-09-15) แก้ไขสีแดงด้วย `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` leaf หมายความว่าแหล่งที่มาทิ้งมัน — `sync-ui-keys` ทิ้งมัน (`--prune-extra` เป็นค่าเริ่มต้น) `--warn` รายงานโดยไม่ล้มเหลว `--catalog=cli` รันการเปรียบเทียบแบบเดียวกันกับ `bin/cli/locales` (`npm run i18n:check-keys:cli`); ทั้งสองขั้นตอนอยู่ใน job `i18n-ui-coverage` การตรวจสอบแบบสัมบูรณ์คือโหมดรีลีสเท่านั้น: คุณลักษณะ PR เห็น `SKIP reason=pr-mode` และการแก้ไขรันในการรีเฟรชรีลีสหรือเวฟการแปล ไม่เคยอยู่ในคุณลักษณะ PR; PR ที่เปลี่ยนแคตตาล็อกสถานที่ให้แต่ละแห่งตัดสินโดยเทียบกับฐานผสานแทน (ดู "สองโหมด" ใต้ job `i18n-ui-coverage`)

#### `check-new-key-coverage` — เกต i18n คีย์ใหม่

พี่น้องของ `check-ui-value-drift`. อันนั้นจับค่าภาษาอังกฤษได้นั่นเอง** เขียนใหม่** ขณะที่คำแปลถูกทิ้งไว้ข้างหลัง อันนี้จับคีย์ภาษาอังกฤษนั่นคือ** เพิ่ม** ในขณะที่บางพื้นที่ไม่เคยได้รับมัน

`check-ui-keys-coverage` ไม่เห็นคลาสนี้: บังคับใช้เปอร์เซ็นต์ขั้นต่ำต่อโลแคล และคีย์ที่หายไปสิบเอ็ดคีย์จาก ~ 13,000 ออกจากความครอบคลุมที่ 99.9% เปอร์เซ็นต์ต่อภาษาไม่สามารถแสดง "คุณลักษณะนี้จัดส่งโดยไม่ได้แปล" — คุณลักษณะทั้งหมดสามารถเข้าสู่ตำแหน่งใหม่โดยไม่มีข้อความและไม่ต้องย้ายหมายเลข

เหตุการณ์ที่มีการเข้ารหัส: ระยะที่ 3 ของ Orchestration Canvas แปลคีย์ทั้ง 11 คีย์ใน 42 ตำแหน่งที่มีอยู่ในขณะนั้น ชั่วโมงต่อมากลุ่มภาษาสหภาพยุโรป (#13044) ได้นำ repo ไปที่ 51 สถานที่ และผู้มาใหม่เก้าคน (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ไม่เคยได้รับพวกเขา `deepMergeFallback` แทนที่ภาษาอังกฤษสำหรับคีย์ที่ขาดไป ดังนั้นโหมดความล้มเหลวจึงไม่ได้แปล UI แทนที่จะเป็น UI — ที่ว่างเปล่าจริง และเงียบกริบจากการสร้าง

เหมือนเป็นพี่น้องกันเลย** ต่างตระหนักดี** โดยเปรียบเทียบภาษาอังกฤษที่ฐานผสานกับแผนผังการทำงาน ดังนั้นช่องว่างที่มีอยู่แล้วจึงถูกแช่แข็งไว้ และไม่จำเป็นต้องมีการโยกย้ายเพื่อเปิดประตู

**เครื่องหมาย `__MISSING__:<english>` ไม่เป็นไปตามนั้น (ตั้งแต่ 17-09-2569)** มันเคยเป็นเอกสารการเลื่อนเวลา — รันไทม์กลับมาเพื่อแก้ไขภาษาอังกฤษ — จนกระทั่งแปดฟีเจอร์ PRs ในวันที่ 2026-09-16 ได้เพิ่ม 61 คีย์และประทับเครื่องหมายลงในสถานที่ทั้งหมด 65 แห่งแทนที่จะแปล: เกตนี้ยอมรับทุกอัน ไม่มีอะไรปิดกั้น PRs และเกตอัตราส่วนการแปลจริงที่บล็อกนั้นล้มเหลวในเคล็ดลับการเปิดตัวสำหรับทุกคน (pt-BR 3.2 % > 2.5 % + 0.5) ขณะนี้เครื่องหมายถูกตัดสินว่าเป็นคำแปลที่ขาดไป โหมด Release เฉพาะตั้งแต่วันที่ 13-11-2569 เท่านั้น: คุณลักษณะ PR เห็น `SKIP reason=pr-mode` และในการเปิดตัว PR (`BASE_REF=origin/main`) ประตูจะตัดสินทุกคีย์ที่รอบเพิ่ม แก้ไขสีแดงในการรีเฟรชรีลีสหรือคลื่นการแปลด้วย `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` หรือสถานที่ทั้งหมดขนานกับ `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, ปฏิเสธที่จะเริ่มต้นโดยไม่มี `OMNIROUTE_TRANSLATION_*` env) คีย์ที่ต้องยังคงเป็นภาษาอังกฤษ (ชื่อ product/engine/flag ที่ปักหมุดไว้) จะอยู่ใน `scripts/i18n/untranslatable-keys.json` โดยไม่เคยอยู่หลังเครื่องหมาย `vi` แบนเครื่องหมายทันที (`tests/unit/i18n-vi-completeness.test.ts`)

#### `check-vitest-exclusions` — ประตูทดสอบที่จอดอยู่

ไฟล์ในรายการ `exclude` ของ `vitest.config.ts` เป็นการทดสอบที่ไม่ได้ทำงาน และดูเหมือนว่าจะครอบคลุมถึงใครก็ตามที่อ่านแผนผัง `// #8618 — pre-existing failure; remove this exclusion when fixed` มีไฟล์หกสิบสองไฟล์สะสมอยู่ด้านหลังความคิดเห็น ปัญหา #8618 ถูกปิดในวันที่ 11-08-2569 ในขณะที่รายการที่ติดตามเพิ่มขึ้นจาก 45 รายการเป็น 62 รายการ โดยรายการใหม่แต่ละรายการสืบทอดความคิดเห็นที่ชี้ไปที่ปัญหาที่ตายแล้ว ในที่สุดเมื่อรายการถูกวัดทีละไฟล์ (#13204)** 51 จาก 62 รายการส่งผ่านไปยังแผนผังปัจจุบันโดยไม่มีการเปลี่ยนแปลงแหล่งที่มา** .

เกตต้องการการยกเว้นทุกรายการที่แก้ไขเป็นไฟล์จริงเพื่อ (ก) ตั้งชื่อปัญหาการติดตามและ (ข) ปรากฏใน `config/quality/vitest-exclusions.json` พร้อมสถานะที่วัดได้ ดังนั้นการเพิ่มหนึ่งรายการจึงเป็นส่วนต่างที่ตรวจสอบได้ในไฟล์เฉพาะ แทนที่จะเป็นอีกหนึ่งบรรทัดในอาร์เรย์ 60 รายการ โดยจงใจไม่รันการทดสอบที่แยกออก — อีกครั้งซึ่งมีราคา ~ 10 นาทีและอยู่ในงานเป็นระยะ บันทึกสินค้าคงคลังเมื่อมีการวัดครั้งล่าสุด
