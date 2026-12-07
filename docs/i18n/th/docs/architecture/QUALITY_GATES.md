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

## บัญชีรายการ Gate และโปรไฟล์การทำงาน

### การรับผู้สมัคร

เวิร์กโฟลว์ CI และ Quality Gates ต่างออกผลตัดสินที่คงที่: `Gate / CI` และ
`Gate / Quality` นโยบายการรับเวอร์ชันดังกล่าวแจกแจงงานต้นทางทุกงานว่าเป็นงานที่จำเป็นหรือเป็นงานให้คำแนะนำ งานที่จำเป็นและใช้บังคับต้องทำงานสำเร็จ: ผลลัพธ์ที่ขาดหาย ถูกยกเลิก ถูกข้าม ค้างอยู่ และไม่ทราบค่า ไม่สามารถยืนยัน PASS ได้ การจัดประเภท docs-only หรือ catalog-only ที่ถูกต้องสามารถทำให้เลนโค้ดไม่เกี่ยวข้องได้ ส่วน PR ที่ไม่มีโค้ดจะต้องทำงาน `test-doc-pinned` (เงื่อนไข `pr-without-code`) แทน; PR แบบร่างไม่ถือเป็นผู้สมัครที่ยอมรับได้ ป้ายกำกับ `hotfix` ไม่ยกเว้นหลักฐาน

เวิร์กโฟลว์ทั้งสองครอบคลุม PR ที่เข้าสู่สาขา main/release, การ push ไปยัง `main`, การ dispatch ด้วยตนเอง
และเหตุการณ์ merge-group การ push, dispatch และ merge-group จะเรียกใช้การคัดเลือกแบบเต็ม การ push ไปยัง
`release/**` จะไม่เริ่มเวิร์กโฟลว์เหล่านี้ (2026-10-18): การเปลี่ยนแปลงแต่ละรายการได้รันเมทริกซ์ไปแล้วบน PR
และการรวมผลที่ merge แล้วเป็นหน้าที่ของ Release-Green (`docs/ops/RUNNER_BOX.md` → เลน Hosted)
Fork และ merge group ใช้ runner แบบ hosted สำหรับงานที่ปกติเลือก runner แบบ self-hosted;
ต้องตรวจสอบว่ามีความจุของ hosted เพียงพอก่อนเปิดใช้งาน

PR ปกติจะรันการคัดเลือกแบบเร็ว เลน `full-code` ของนโยบายการรับ (แพ็กเกจอาร์ติแฟกต์, Electron smoke, Bun SQLite, ไคลเอนต์ระบบนิเวศและโปรโตคอล) จะรันเฉพาะบน draft ของคิว Mergify หรือการรันแบบเต็ม:
`gh workflow run ci.yml --ref <branch>` ชุดทดสอบการผสานรวม (`test-integration`, สอง shard) ออกจากเลนเหล่านั้นเมื่อ 2026-11-28 และรันบน PR โค้ดที่พร้อมทุกตัว: ในช่วงที่รันเฉพาะในแบตช์ omni-queue PR ที่ทำให้การทดสอบการผสานรวมล้มเหลวจะเป็นสีเขียวเมื่อรันเดี่ยว และเป็นสีแดงในแบตช์

Browser E2E (`test-e2e`, เก้า shard, เงื่อนไข `e2e-surface`) ออกจากเลนเหล่านั้นเมื่อ 2026-11-29 ด้วยเหตุผลเดียวกัน: #21442 เปลี่ยน modal ของแดชบอร์ด ข้าม E2E ใน CI ของตัวเอง และทำให้สเปกล้มเหลวในแบตช์ omni-queue การรันแบบเต็มยังคงรันสิ่งนี้สำหรับ diff ทุกชุดที่มีโค้ดและไม่ใช่ tests-only
PR ที่พร้อมจะรันสิ่งนี้ และ `Gate / CI` จะกำหนดให้ต้องผ่าน เมื่อ diff แตะ E2E surface; PR อื่นจะข้าม การตรวจสอบ surface ใช้ผลลัพธ์จาก classifier เพียงตัวเดียว คือ `e2eSurface`
(`touchesE2eSurface()` ใน `scripts/quality/classify-pr-changes.mjs`) ซึ่งอ่านโดยทั้ง `if` ของงานและเงื่อนไขการรับ โดยอ่านสิ่งที่ PR เปลี่ยนแปลงเมื่อเทียบกับปลายฐาน: ไฟล์ของ merge commit ที่การรัน checkout โดยเทียบกับ parent ตัวแรก
(`scripts/quality/pr-merge-files.mjs` ซึ่งส่งด้วย `--e2e-surface-from`) ส่วนแฟล็กอื่นอ่าน
`base.sha..head.sha` และเมื่อ PR ตามหลังฐาน diff ดังกล่าวก็จะแสดงสิ่งที่ฐานเปลี่ยนแปลงนับจากจุดแยกสาขาในลำดับย้อนกลับด้วย (#21344 ตามหลังอยู่ 103 commits: 333 ไฟล์เทียบกับ 8) เมื่อไม่สามารถอ่านรายการของ merge commit ได้ `e2eSurface` จะเป็น `true` surface ประกอบด้วย:

- อินเทอร์เฟซ: โดเมนการเปลี่ยนแปลง `ui` (`src/app/(dashboard)/**` และ
  `src/shared/components/**`), ส่วนที่เหลือของ `src/app/**` ซึ่งไม่รวม `src/app/api/**` และไม่รวม route handlers (หน้าเว็บนอกแดชบอร์ด, layouts, `globals.css`, หน้า error) และชุดเครื่องมือที่ vendored ไว้ `packages/ui-kit/**` โดยในแต่ละกรณีไม่รวมการทดสอบและเอกสารของสิ่งเหล่านั้น;
- รายการที่ทุกหน้าเว็บต้องผ่าน: `src/proxy.ts` และ `src/server/authz/**` (ไปป์ไลน์ authz เป็นผู้ตัดสินการเข้าถึงทุกหน้า รวมถึงเส้นทางไปยัง `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (การอัปเดต `next`, `react` หรือ `@playwright/test` เปลี่ยนแอปหรือ runner ของชุดทดสอบเอง), `src/i18n/request.ts` และ `src/i18n/routeNamespaces.generated.json` โดยไม่รวมการทดสอบและเอกสารของสิ่งเหล่านั้น;
- ไฟล์ของชุดทดสอบเอง: `tests/e2e/**` โดยไม่รวมไฟล์ `*.test.*` ภายในนั้น (`ecosystem`,
  `protocol-clients` และ `system-failover` เป็นของงานอื่น; `testMatch` ของ Playwright คือ
  `**/*.spec.ts` ดังนั้นสิ่งที่นับรวมคือสเปกและโมดูลข้างเคียงที่สเปกเหล่านั้น import),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` และ `scripts/dev/run-next-playwright.mjs` (เซิร์ฟเวอร์ที่ Playwright เริ่มทำงาน)

สิ่งต่อไปนี้ถูกตัดออกโดยตั้งใจ เพื่อให้ PR ดังกล่าวยังคงทดสอบตามสเปก E2E ก่อนในแบตช์ omni-queue:

- `package.json` เพียงอย่างเดียว: สคริปต์ในไฟล์นี้เปลี่ยนแปลงบ่อยและไม่เปลี่ยนแอป (การอัปเดต dependency จะเปลี่ยน `package-lock.json` ด้วย ซึ่งถือว่านับรวม);
- `public/**`: ไฟล์ static ที่เซิร์ฟเวอร์ให้บริการตามสภาพเดิม;
- `src/i18n/messages/**`: diff แบบ catalog-only ไม่ใช่โค้ด ดังนั้น build ที่งาน E2E ต้องใช้จะไม่รันสำหรับกรณีนี้ และระลอกการแปลเป็นหน้าที่ของ release;
- hooks และ stores ที่ใช้ร่วมกันนอกเส้นทางเหล่านั้น: ไม่มี prefix ของเส้นทางใดที่ใช้กำหนดขอบเขตได้หากไม่มีกราฟการ import;
- โค้ด backend: `src/app/api/**` และ Next route handler ทุกตัว
  (`route.ts`, `.tsx`, `.js`, `.mjs`) ที่อยู่ส่วนอื่นภายใต้ `src/app/**` เช่น `src/app/a2a/route.ts`
  และ `src/app/healthz/route.ts` ส่วน handler ที่อยู่ใต้ `src/app/(dashboard)/**` ยังคงอยู่ในโดเมน `ui`

PR ที่ต้องรันเก้า shard ก่อน `Gate / CI` เนื่องจากเงื่อนไขนี้ นอกเหนือจาก feature PR ที่อยู่บน surface:

- release PR ไปยัง `main` เมื่อออกจากสถานะ draft: merge commit ของ PR นี้ครอบคลุมทั้งรอบ;
- sync-back PR (`main` เข้าไปยัง `release/vX.Y.Z` ถัดไป) ซึ่งการ merge นำไฟล์อินเทอร์เฟซหรือรายการใดรายการหนึ่งข้างต้นเข้ามา;
- PR จากบอตจาก `chore/derived-refresh` เมื่อมีการเปลี่ยนแปลง `config/quality/e2e-timings.json`

ใบรับรอง JSON แต่ละรายการระบุ SHA ที่ checkout, workflow run และ attempt
CLI จะปฏิเสธกรณีที่ SHA ของ checkout/event ไม่ตรงกัน การทดสอบเวิร์กโฟลว์จะผูกสมาชิกภาพของนโยบายเข้ากับรายการ `needs` ของงาน verdict เพื่อไม่ให้เลนใหม่หรือเลนที่ถูกลบหายไปอย่างเงียบ ๆ ใบรับรองครอบคลุมเวิร์กโฟลว์ของตนเอง ไม่รวมการเผยแพร่ การ deploy หรือภายในของ scanner ให้คำแนะนำที่มีอยู่แล้ว การเปิดใช้งานชื่อการตรวจสอบทั้งสองรายการในกฎของ branch เป็นการเปลี่ยนแปลงด้านการดูแลระบบแยกต่างหาก; การเพิ่มงานเหล่านี้ไม่ได้ทำให้ branch ได้รับการปกป้องโดยตัวมันเอง

### คิวการผสานรวม

> **2026-11-19: Mergify merge queue ถูกยกเลิกใช้งานแล้ว** (เป็นการตัดสินใจของเจ้าของ) `.mergify.yml` ไม่ได้กำหนดคิวอีกต่อไป และปฏิเสธคำสั่ง Mergify ที่ใช้ merge หรือเขียน pull request ใหม่
> PR รีลีสจะถูก merge ด้วยตนเองภายใต้กฎของ repository "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) จนกว่า omni-queue จะทำงานในโหมด live และหลังจากนั้น
> จะใช้ omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)) การจัดการ draft ของ Mergify ใน workflow ที่อธิบายด้านล่างยังคงอยู่ใน `ci.yml` และ `quality.yml` แต่จะไม่มีการเปิด Mergify draft อีกต่อไป

ป้ายกำกับ `queue` จะส่ง PR ไปยังคิว Mergify (`.mergify.yml`) Mergify จะเปิด draft PR บน
สาขา `mergify/merge-queue/` โดย CI จะทำงานด้วยชุดการตรวจสอบทั้งหมดที่นั่น และ PR ต้นฉบับจะถูก merge
เมื่อ `Gate / CI`, `Gate / Quality` และ `Merge integrity (changelog + generated skills)` ผ่าน

หลังจากนำออกจากคิวแล้ว การ push จะไม่ส่ง PR กลับเข้าคิวเสมอไป ให้แสดงความคิดเห็น `@mergifyio queue` บน PR นั้น

### การแก้ไขชื่อเรื่อง/เนื้อหา PR และการเปลี่ยนเป้าหมาย

`ci.yml`, `quality.yml` และ `api-route-typecheck.yml` จะรับฟังเหตุการณ์ `pull_request` `edited`
ซึ่ง GitHub ส่งมาสำหรับสองกรณีที่แตกต่างกัน:

- **การเปลี่ยน base** (การเปลี่ยนเป้าหมาย เช่นเดียวกับทุกช่วง release-freeze) เหตุการณ์จะมี
  `changes.base` การรันจะตรวจสอบ head บน base ใหม่เช่นเดียวกับ `synchronize` ในกลุ่ม concurrency
  ที่ใช้ร่วมกัน ดังนั้นจึงยกเลิกการรันเก่าบน base เดิม
- **การแก้ไขชื่อเรื่องหรือเนื้อหา** (`changes.title` หรือ `changes.body` โดยไม่มี `changes.base`) บอตจะทำสิ่งนี้หลายครั้งต่อ pull request: Mergify จะเขียนสรุปคิวลงใน draft ของตน, CodeRabbit จะเขียนสรุปของตน และแอป Blacksmith จะเขียนส่วนท้ายของตน การรันดังกล่าวจะใช้กลุ่ม concurrency ของตัวเอง (`-metadata-edit-<run_id>`) จึงไม่สามารถยกเลิกการรันจริงบน head เดียวกันได้ และทุก job จะถูกข้าม รวมถึง `Merge integrity` ด้วย การรันจะสิ้นสุดด้วยสถานะ `skipped`

เหตุการณ์ `edited` ที่ไม่ได้ระบุการเปลี่ยนแปลงใดจะรันทุกอย่าง

ชื่อของ job ที่ถูกข้ามจะใช้ expression `name:` ที่ยังไม่ได้ประเมิน ดังนั้นแต่ละ job ที่ consumer อ่าน check
ด้วยชื่อ (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) จะมีชื่อจาก expression การรันแก้ไขที่ job ถูกข้ามจึงไม่ใช้ชื่อที่จำเป็น และ check ของการรันจริงจะยังคงเป็นรายการล่าสุดของชื่อนั้นสำหรับ branch rules, Mergify และ omni-queue check ที่ถูกข้ามซึ่งมีชื่อที่จำเป็นจะถูก branch rules อ่านเป็นผ่าน และถูก Mergify อ่านเป็นไม่ผ่าน ซึ่งทำให้ #18961 ถูกนำออกจากคิวในกรณีหนึ่ง (2026-11-04)
omni-queue จะไม่อนุญาตให้การรันที่สิ้นสุดด้วย `skipped` มาแทนที่การรันจริงบน head นั้น
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired))
สัญญานี้ถูกตรึงไว้โดย `tests/unit/ci-mergify-candidate.test.mjs` และ
`tests/unit/merge-queue/workflows.test.mjs`

### หลักฐานที่คงไว้ใน acceptance reducer

`scripts/quality/validate-release-acceptance.mjs` จะลดรูป plan และ manifest ที่ระบุให้มา โดยไม่ได้ยืนยันว่า plan นั้นครอบคลุม pipeline รีลีสทั้งหมด
รายงานของสคริปต์จะตั้งค่า `releaseAcceptance: false` อย่างชัดเจน แม้ว่า plan นั้นจะเป็น
`VERIFIED` ก็ตาม workflow `release-acceptance.yml` ยังคงใช้ shadow fixture ไม่ใช่ receipt จริงจากการ build, package, boot หรือ promotion

CLI ต้องการ `--evidence-root` เพื่อตรวจสอบหลักฐานที่คงไว้ ไฟล์จะถูกแก้ไขเส้นทางเป็น `<evidence-root>/<artifact_id>/<member>` และแฮชด้วย SHA-256 หาก record ที่เป็น PASS ไม่มีหลักฐาน, ไฟล์สูญหายหรือถูกเปลี่ยนแปลง, path ไม่ปลอดภัย หรือเป็น symlink จะทำให้การตรวจสอบไม่ผ่าน ไฟล์ที่สูญหายไม่เทียบเท่ากับ log ว่างที่สำเร็จ การตรวจสอบ SHA/run/attempt ที่มีอยู่ยังคงเป็นอิสระต่อกัน: byte ที่ตรงกันไม่สามารถกู้คืน receipt ที่เก่าได้ ความสมบูรณ์ของไฟล์ไม่ใช่หลักฐานยืนยันความถูกต้องของการประมวลผลหรือการโปรโมต artifact

### รายการสินค้าคงคลังของการสแกนแบบ static

รายการ npm-alias ที่มีการกำหนดเวอร์ชันและสมาชิกของ static scan อยู่ใน
`config/quality/gate-manifest.json` รัน `npm run check:gate-manifest` เพื่อตรวจสอบชื่อสคริปต์และคำสั่งที่ตรงกันทุกประการกับ `package.json`; การเพิ่ม การลบ และการเปลี่ยนแปลงคำสั่งจะทำให้ทั้ง local hook และ job จัดประเภทการเปลี่ยนแปลงใน CI ไม่ผ่าน
Alias ไม่ใช่ workflow job, matrix instance หรือ test case: ต้องไม่นำจำนวนเหล่านี้มาแสดงเสมือนว่าเป็นสิ่งเดียวกัน

ใช้ `npm run quality:scan -- --list` หรือ `npm run quality:scan:fast -- --list`
เพื่อตรวจสอบ alias ที่เลือกโดยไม่ต้องรัน alias เหล่านั้น runner จะเรียกใช้ npm entrypoint ดังนั้น runtime ของมัน (รวมถึง Bun เมื่อมีการกำหนดค่าไว้) จะยังคงเดิม
manifest จะบันทึก alias ที่อยู่นอก profile เหล่านั้นว่าเป็นรายการที่ถูกเรียกใช้แยกต่างหาก และคำสั่งบำรุงรักษาจะไม่อนุญาตใน profile การสแกนแบบอ่านอย่างเดียว

profile เหล่านี้ครอบคลุมเฉพาะ static scan เท่านั้น ไม่ได้ยืนยัน product test, coverage,
packaging, external check หรือ release acceptance ทั้งหมดของ candidate การรับ workflow เข้าใช้งานจะใช้
`config/quality/admission-policy.json` ที่เชื่อมโยงไว้และ `scripts/quality/admission-verdict.mjs` profile ของ release-observer ยังคงแยกจากกัน ให้ตรวจสอบ check และ receipt ที่ใช้บังคับกับ profile เหล่านั้นอย่างเป็นอิสระ static command ของ full observer ถูกประกาศไว้ใน `config/quality/release-green-static-profile.json` ซึ่งรวมถึง `audit:deps`, การเลือก mutation-test และ check การแปล loader จะตรวจสอบคำสั่ง npm กับ package.json และคำประกาศ CI/Quality ที่จำลองไว้ โดยจะปฏิเสธความคลาดเคลื่อนแทนที่จะเรียกใช้ shell token เป็น argument ผลลัพธ์ SKIP/INCOMPLETE ของ scanner ที่จำเป็นไม่สามารถยืนยัน PASS ได้ profile จะบันทึกสิ่งที่ไม่นับรวมจากภายนอกไว้ และจะไม่แทนที่หลักฐานจาก coverage ที่โฮสต์ไว้, test matrix, package หรือ deployment รายการสินค้าคงคลังในเนื้อหาด้านล่างเป็นข้อมูลอ้างอิง ไม่ใช่หลักฐานว่า gate ทำงานจริง

สคริปต์อยู่ภายใต้ `scripts/check/` (policy gate) และ `scripts/quality/` (ratchet engine)
แหล่งข้อมูลหลักของ CI คือ `.github/workflows/ci.yml`

### เส้นทางด่วนสำหรับ Release PR (`quality.yml`)

`.github/workflows/quality.yml` ช่วยเสริม CI สำหรับ PR ไปยัง main/release, การ push ไปยัง `main`,
การ dispatch และกลุ่ม merge โดย PR จะใช้การตรวจสอบแบบรวดเร็วที่กรองตามพาธ การ build ซ้ำที่ถูก
ปิดใช้งานถาวรถูกนำออกแล้ว ส่วนการตรวจสอบ build/package/boot จริงยังคงอยู่ใน CI
ชุดทดสอบยูนิตและ vitest จะทำงานเฉพาะใน CI (`Unit Tests (N/16)` และ `Vitest`)

| Job                                              | Scope                                                                                                                                       | Blocking             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | PR ด้านเอกสาร/โค้ด; การอ้างอิงเอกสาร API และ docs-all                                                                                       | ใช่                  |
| `Fast Quality Gates`                             | PR ด้านโค้ด; การตรวจสอบแบบ static ที่ไม่มี job ใน ci.yml, การบังคับใช้กับโค้ดใหม่, การบังคับใช้ TS7, การทดสอบ sibling ที่ถูกลืม (แจ้งเตือน) | ใช่                  |
| `Impacted unit tests (TIA shadow)`               | PR ด้านโค้ด; การทดสอบยูนิตที่การเปลี่ยนแปลงส่งผลกระทบ เพื่อเป็นหลักฐานสำหรับ #8084 (อยู่นอก `Gate / Quality`)                               | ไม่ใช่               |
| `Merge integrity (changelog + generated skills)` | PR ที่ไม่ใช่ฉบับร่าง; การซิงค์ changelog และ generated skill                                                                                | ใช่ รวมถึง fork ด้วย |

#### รายงานการทดสอบ sibling ที่ถูกลืม

`npm run check:forgotten-sibling-tests` จะทำงานเป็นขั้นตอนแจ้งเตือนของ `Fast Quality Gates` และนำ
ตัวแก้ไขการนำเข้าที่อยู่เบื้องหลังแผนผังผลกระทบของการทดสอบกลับมาใช้ใหม่
สำหรับทุกโมดูล production ที่มีการเปลี่ยนแปลง ระบบจะรายงานสายโซ่
`changed module/symbol -> static consumer -> candidate sibling test` ที่กำหนดผลลัพธ์ได้แน่นอน
เมื่อไม่มีการทดสอบ candidate อยู่ใน diff ของ pull request โดยจะเก็บสรุป Markdown และผลลัพธ์ JSON ไว้เป็น
อาร์ติแฟกต์เวิร์กโฟลว์ `forgotten-sibling-tests` เพื่อปรับเทียบก่อนการเปิดใช้แบบบล็อกการรวมใด ๆ

การ export ซ้ำผ่าน barrel และการนำเข้าแบบไดนามิกเป็นเพียงการวินิจฉัยการแก้ไขเท่านั้น
โดยจะไม่สร้างผลการตรวจสอบที่บล็อกการรวมไม่ว่าในกรณีใด ข้อยกเว้นที่ผ่านการตรวจทานแล้วอยู่ใน
`config/quality/forgotten-sibling-allowlist.json` แต่ละรายการต้องระบุ consumer และการทดสอบ
candidate ตั้งเหตุผลที่เฉพาะเจาะจง และใส่ลิงก์ไปยัง GitHub issue หรือ pull request รายการที่มีรูปแบบไม่ถูกต้อง
จะทำให้การตรวจสอบล้มเหลวโดยปฏิเสธการอนุญาต ข้อยกเว้นไม่สามารถปิดบังการทดสอบ candidate ที่ถูกลบ
หรือ diff ที่เพิ่ม `.skip`/`.todo` ได้ การลดความเข้มงวดของ assertion และการอำพรางรูปแบบอื่น ๆ ยังคงอยู่ภายใต้การดูแลของ
gate `check:test-masking` ซึ่งบล็อกการรวมอย่างอิสระ

### Job: `lint`

ทำงานเมื่อมีการเปลี่ยนแปลงโค้ดใน PR ที่ได้รับอนุญาตให้ไปยัง `main` หรือ `release/**` และจะบล็อกการรวมเมื่อทำงานล้มเหลว

| สคริปต์ (`npm run ...`)           | ตรวจสอบ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | บล็อก                                     |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | เวอร์ชัน Node.js อยู่ภายในช่วงที่รองรับ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `check:cycles`                    | การนำเข้าแบบวนรอบระหว่างทั้งหมดของ `src/` + `open-sse/` (อิง AST และแก้ไข `paths` ของ tsconfig แล้ว) Bare จะออกด้วยรหัส 1 เมื่อมีวงจรใด ๆ อยู่เสมอ (fail-closed ตั้งแต่ #15281) และแสดงรายการ SCC `check:cycles:ratchet` (สิ่งที่ CI เรียกใช้) จะบล็อกเมื่อจำนวนเกินเพดาน `metrics.cycles` ใน `quality-baseline.json` — ปัจจุบันคือ 14, `direction: down` ดังนั้นค่าจะลดลงได้เท่านั้น (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ใช่ (ratchet)                             |
| `check:boundary`                  | การเชื่อมโยง `open-sse → src`: การนำเข้าแบบไฟล์ต่อไฟล์ที่ไม่ซ้ำกันจาก engine ไปยังแอป (`scripts/quality/measure-boundary.mjs`; รายการ edge คือ backlog สำหรับการแก้ไข v4 core/module-split) Bare = รายงานเชิงแจ้งเตือน (เช่นเดียวกับ `quality:boundary`) `check:boundary:ratchet` (สิ่งที่ CI เรียกใช้ และอยู่ในลูป ratchet ของ fast-gates ใน `quality.yml` ด้วย) จะบล็อกเมื่อจำนวนเกินเพดาน `metrics.boundaryOpenSseToSrc` ใน `quality-baseline.json` — ตั้งต้นที่ค่าที่วัดได้ 771, `direction: down`; `--update` จะลดค่าได้เท่านั้น; ใช้ค่าที่สัมพันธ์กับ base บน PR (`--base-ref` ดูด้านล่าง)                                                                                                                                                                                                                                                                                                                                                   | ใช่ (ratchet)                             |
| `check:route-validation:t06`      | มีสคีมา Zod ในทุก route (นโยบาย Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `check:any-budget:t11`            | จำนวน `@ts-expect-error // any` ไม่เกินงบประมาณ (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ใช่                                       |
| `check:provider-consistency`      | provider ทุกตัวใน `providers.ts` มีรายการที่ตรงกันใน `providerRegistry.ts` (และกลับกัน ภายใน allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `check:model-lifecycle`           | ตารางการกำหนดเส้นทางที่ดูแลด้วยตนเองทั้งสามตารางยังคงสอดคล้องกับสแนปช็อตวงจรชีวิตที่ commit ไว้ (#11503): `FITNESS_TABLE` (`taskFitness.ts`) จะให้คะแนนเฉพาะ id ที่ `REGISTRY` สามารถกำหนดเส้นทางได้และยังไม่ถูกเลิกใช้งาน; เป้าหมายของ `BUILT_IN_ALIASES` ทุกตัวมีอยู่ใน `REGISTRY` และไม่มีอยู่ในสแนปช็อต id ที่เลิกใช้งานแล้ว; id ที่เลิกใช้งานแล้วซึ่งยังอยู่ใน `REGISTRY` ทุกตัวยังคงถูกส่งต่อหรืออยู่ใน `allowedRetiredInCatalog`; และไม่มี source หรือ target ของ `DEFAULT_DEGRADATION_MAP` ใดปรากฏเป็นรายการที่เลิกใช้งานแล้วในสแนปช็อตนั้น การตรวจสอบนี้ไม่ได้พิสูจน์ว่าโมเดลกำลังให้บริการโดย upstream ที่ทำงานอยู่ในขณะนี้ Offline — เปรียบเทียบกับ `config/quality/model-lifecycle.json` ซึ่งรีเฟรชด้วยตนเองโดยใช้ `npm run quality:refresh-model-lifecycle` (ใช้เครือข่าย; ไม่ได้เชื่อมเข้ากับ CI) `allowedRetiredInCatalog` เป็น ratchet สำหรับลดรายการค้าง: เพิ่มรายการได้เฉพาะเมื่อมี issue สำหรับติดตามเท่านั้น                   | ใช่                                       |
| `check:fetch-targets`             | `fetch("/api/...")` ทุกตัวใน `src/` ฝั่งไคลเอนต์แก้ไปยัง `route.ts` ที่มีอยู่จริง                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ใช่                                       |
| `check:deps`                      | dependency ทั้งหมดที่ติดตั้งได้ด้วย `npm install` ใน `package.json` ทุกไฟล์ของ repo ต้องอยู่ใน `dependency-allowlist.json`; จะแจ้งเตือนแพ็กเกจใหม่ที่ไม่ได้ระบุเวอร์ชันหรือเป็น slopsquatted                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ใช่                                       |
| `audit:deps`                      | การตรวจสอบ npm audit ของ lockfile อิสระทั้งห้าไฟล์ (root, Electron, ปลั๊กอิน OpenCode v1/v2 และ provider) คำแนะนำด้านความปลอดภัยระดับสูงและวิกฤตจะบล็อก pull request ที่แก้ไข `package.json` หรือ `package-lock.json` ของ root เหล่านั้น รวมถึงการรันที่ไม่ใช่ PR ทุกครั้ง (การรัน Release-Green ทุกคืนจะเปิด base-red); pull request อื่น ๆ จะได้รับคำเตือน ข้อยกเว้นที่ผ่านการตรวจสอบและมีวันหมดอายุใน `config/quality/dependency-audit-exceptions.json` (ใช้ร่วมกับ `check:vuln-ratchet`) สามารถครอบคลุมคำแนะนำที่ไม่สำคัญซึ่งระบุไว้ของแพ็กเกจที่ใช้เฉพาะในการพัฒนาได้; ดู "ข้อยกเว้นคำแนะนำด้าน dependency" ด้านล่าง การตรวจสอบที่ขาดหายไปหรือล้มเหลวถือว่าไม่สมบูรณ์และจะบล็อก ระบบจะเก็บแฮชของ lockfile และรายงานแยกตามขอบเขตไว้                                                                                                                                                                                                            | ใช่                                       |
| `check:lockfile`                  | ความสมบูรณ์ของ `package-lock.json` — รีจิสทรี https, แฮช integrity, ไม่มีการแทนที่โฮสต์                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `check:licenses`                  | รายการใบอนุญาตที่อนุญาตตาม SPDX สำหรับ dependencies ใน production                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ใช่                                       |
| `check:tracked-artifacts`         | ไม่มี build artifacts / symlinks ของ `node_modules` ที่ commit ไว้ (ทำงานใน husky `pre-commit` ด้วย; `pre-push` ตั้งใจให้ทำงานแบบเบา — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ใช่                                       |
| `check:ai-attribution`            | ไม่มี trailer `Co-Authored-By` ของ AI/bot หรือ footer การสร้างโดย AI ใน commit, title หรือ body ของ PR — กฎเข้มงวดข้อ #16 (อยู่ในลูป fast-gates ของ `quality.yml` สำหรับ PR→`release/**` — อ่าน event payload และไม่ทำงานนอก PR — และเป็นขั้นตอนเฉพาะ PR ใน lint ของ `ci.yml` สำหรับ PR→`main`; รวมถึง hook `commit-msg` ของ husky; อนุญาตผู้ร่วมเขียนที่เป็นมนุษย์; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | exclusion ของ Vitest ทุกรายการต้องระบุ issue สำหรับติดตาม และต้องปรากฏใน `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ใช่                                       |
| `check:file-size`                 | ไฟล์ซอร์ส (`.ts`/`.tsx` ใน `src/`, `open-sse/`, `electron/`, `bin/`) ต้องมีขนาดไม่เกิน `cap` และไฟล์ทดสอบ (`*.test.ts(x)`) ต้องมีขนาดไม่เกิน `testCap`; ไฟล์ที่ถูกตรึงไว้ใน `file-size-baseline.json` (`frozen` / `testFrozen`) ต้องไม่ขยายเกินขนาดที่บันทึกไว้                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ใช่                                       |
| `check:error-helper`              | การตอบกลับข้อผิดพลาดใน executors/handlers ใช้ `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | ใช่                                       |
| `check:migration-numbering`       | ชื่อไฟล์ Migration: ซีรีส์เดิม `001`–`241` ถูกตรึงไว้ และไฟล์ใหม่ใช้รูปแบบ `YYYYMMDDHHMMSS_<description>.sql` เมื่อเปรียบเทียบกับฐานของ PR ระบบจะปฏิเสธ Migration ที่ถูกลบ ไฟล์ที่ถูกเปลี่ยนชื่อโดยไม่มีรายการความเข้ากันได้ และไฟล์ที่เรียงลำดับไม่ถูกต้องหรือถูกแก้ไขจนสคีมาสุดท้ายไม่ให้ผลลัพธ์เดียวกัน นอกจากนี้ยังทำงานใน hook husky pre-commit เมื่อ commit มีการเตรียมไฟล์ภายใต้ `src/lib/db/migrations/` (ตรวจสอบเฉพาะชื่อ ไฟล์ซ้ำ และซีรีส์ที่ถูกตรึงไว้ ส่วนการเปรียบเทียบกับฐานยังคงทำใน CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `check:public-creds`              | ไม่มี OAuth `client_id`/`client_secret` หรือคีย์ Web ของ Firebase แบบระบุค่าโดยตรงอยู่นอก `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ใช่                                       |
| `check:db-rules`                  | ไม่มี SQL โดยตรงอยู่นอกโมดูล `src/lib/db/` และไม่มีการนำเข้าแบบ barrel จาก `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ใช่                                       |
| `check:known-symbols`             | executors ของ Provider, กลยุทธ์การกำหนดเส้นทาง และ translator ที่ลงทะเบียนไว้ในตาราง dispatch ต้องตรงกับไฟล์บนดิสก์ — ต้องไม่มีสัญลักษณ์ที่ไม่มีเจ้าของหรือไม่ได้ประกาศ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `check:route-guard-membership`    | ทุกเส้นทางที่สร้างโปรเซสลูกต้องถูกจัดประเภทโดย `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `check:test-discovery`            | ไฟล์ `*.test.ts` / `*.spec.ts` ทุกไฟล์ใน repo ถูกรวบรวมโดย test runner อย่างน้อยหนึ่งตัว (ratchet: รายการ orphan ใน `test-discovery-baseline.json` ลดลงได้เท่านั้น)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | ใช่                                       |
| `check:test-tla-order`            | ไม่มีไฟล์ `node:test` ภายใต้ `tests/unit` ที่ลงทะเบียนการทดสอบ พบ `await` ระดับบนสุด แล้วลงทะเบียนการทดสอบเพิ่มเติม (#18045; ratchet: `test-tla-order-allowlist.json` ลดลงได้เท่านั้น)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ใช่                                       |
| `check:agent-skills-sync`         | อาร์ติแฟกต์ agent-skills ที่สร้างขึ้นตรงกับแค็ตตาล็อกต้นทาง (ไม่มี drift) โหมด release จะตรวจสอบทุก skill ส่วน PR ฟีเจอร์ (โหมด `pr`) จะตรวจสอบเฉพาะ skill ที่ข้อความที่สร้างขึ้นถูกแก้ไข — ดู [ไฟล์ที่สร้างขึ้นและ baseline ที่ได้มา](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:provider-asset-provenance` | โลโก้/แอสเซ็ตของ provider มีรายการ provenance ที่บันทึกไว้                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `lint:json`                       | ไฟล์คอนฟิก JSON แยกวิเคราะห์ได้และเป็นไปตามกฎ lint ของ repo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `typecheck:core`                  | การคอมไพล์ TypeScript โดยไม่มีข้อผิดพลาด (คำเตือนที่เป็นข้อมูลเท่านั้น)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ใช่                                       |
| `typecheck:noimplicit:core`       | `noImplicitAny` แบบเข้มงวด — มุ่งรองรับอนาคต แต่จุดเรียกใช้ที่มีอยู่เดิมจำนวนมากยังต้องเพิ่มคำอธิบายประเภท                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | **เชิงแนะนำ** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ที่จำกัดขอบเขตไว้ที่ `src/app/(dashboard)/**` (#7033) — allowlist ของไฟล์ 27 ไฟล์ที่คัดสรรไว้สำหรับ `typecheck:core` ไม่มีไฟล์ TSX ของ dashboard รวมอยู่เลย และ `next build` ก็ไม่ตรวจสอบประเภทเช่นกัน (`next.config.mjs` ตั้งค่า `ignoreBuildErrors: true`) ดังนั้นการถดถอยของตัวระบุที่ไม่มีเจ้าของในส่วนนั้น (#6625/#6909) จึงไม่ปรากฏใน CI เปรียบเทียบความแตกต่างกับ baseline จำนวนต่อไฟล์/ต่อโค้ด TS ที่ตรึงไว้ (`config/quality/dashboard-typecheck-baseline.json` ซึ่งใช้รูปแบบการบังคับใช้ข้อมูลเก่าเช่นเดียวกับ `check:known-symbols`) — เฉพาะข้อผิดพลาดใหม่ที่เกินจำนวนใน baseline เท่านั้นที่จะทำให้ gate ไม่ผ่าน; ลดค่า baseline ด้วย `--update` เมื่อแก้ไขข้อผิดพลาดที่มีอยู่เดิมแล้ว                                                                                                                                                                                                                                           | ใช่                                       |
| `check:build-typecheck`           | การตรวจสอบประเภทสำหรับ production ของทั้งแอปผ่าน `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) ซึ่งไม่อยู่ในขอบเขตของ allowlist 27 ไฟล์ของ `typecheck:core` และ dashboard gate เปรียบเทียบความแตกต่างกับ `config/quality/build-typecheck-baseline.json`; หากจำนวนต่อคู่ (ไฟล์, โค้ด) เพิ่มขึ้นหรือมีคู่ใหม่ จะทำให้ไม่ผ่าน ส่วนจำนวนที่ลดลงจะแจ้งให้คุณลดค่า baseline ด้วย `--update` จะปฏิเสธการทำงานขณะที่มีคู่ใหม่หรือคู่ที่มีจำนวนเพิ่มขึ้น เว้นแต่จะส่ง `--force-regressions` และจะปฏิเสธไฟล์ที่ถูกทำให้เงียบใหม่ เว้นแต่จะส่ง `--force-nocheck` ดังนั้นการขยาย baseline เพื่อให้ผ่านและการอนุญาตให้ปิดเสียงอย่างถาวรจึงเป็นการกระทำที่ตั้งใจแยกจากกัน ไม่ยอมรับ `--force` แบบเปล่า ๆ นอกจากนี้ยังสแกนขอบเขตการ build เพื่อหา `@ts-nocheck` โดยเทียบกับ `config/quality/ts-nocheck-baseline.json` เนื่องจากไฟล์ที่ใช้สิ่งนี้จะไม่รายงานการวินิจฉัยใด ๆ เลย และมิฉะนั้นจะไม่ปรากฏต่อ gate ใด ๆ | ใช่                                       |

#### โปรแกรมตรวจสอบประเภทสองโปรแกรมให้คำตอบแตกต่างกัน

`typecheck:core` และ `check:build-typecheck` คอมไพล์โปรแกรมคนละชุดภายใต้ตัวเลือกที่แตกต่างกัน
ดังนั้นไฟล์เดียวกันอาจไม่มีข้อผิดพลาดในโปรแกรมหนึ่ง แต่มีข้อผิดพลาดเต็มไปหมดในอีกโปรแกรมหนึ่ง

`tsconfig.build.json` ตั้งค่า `"strict": false` ทำให้ `noImplicitAny` ปิดอยู่ ส่วนการตั้งค่าหลัก
คอมไพล์ allowlist ที่คัดสรรไว้จำนวน 27 ไฟล์ด้วยตัวเลือกที่เข้มงวดกว่า และติดตามกราฟการนำเข้าของแต่ละ
รายการ ดังนั้นไฟล์ที่ไม่เคยปรากฏในโปรแกรม build ก็ยังได้รับการตรวจสอบที่นั่น

ผลลัพธ์นี้สำคัญเมื่อตัดสินว่าไฟล์มีการระบุประเภทแล้วหรือไม่: **การวินิจฉัยเป็นศูนย์
ภายใต้ `check:build-typecheck` ไม่ได้หมายความว่าเป็นศูนย์** การนำ `@ts-nocheck` ออกจาก
26 ไฟล์แสดงให้เห็นว่า 23 ไฟล์ไม่มีข้อผิดพลาดในโปรแกรม build; ในจำนวนนี้สิบหกไฟล์แสดงข้อผิดพลาด
implicit-any ประมาณ 120 รายการในโปรแกรมที่เข้มงวดกว่า ตรวจสอบทั้งสองโปรแกรมก่อนจะระบุว่าไฟล์สะอาด

### งาน: `quality-gate`

ทำงานหลัง `lint` (อ่านรายงาน ESLint ของงาน lint) โดยทำงานขนานกับแต่ละชาร์ดของ unit และ
`test-coverage`: งานนี้ไม่รอ coverage และจะบล็อกการ merge เมื่อไม่ผ่าน

| สคริปต์                      | ตรวจสอบ                                                                                                                                                                    | บล็อก                  |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `quality:collect`            | สร้าง `quality-metrics.json` (จำนวนคำเตือน/ข้อผิดพลาดของ ESLint จากรายงานของงาน lint, ความครอบคลุมของ OpenAPI และ i18n UI; ไม่มีรายงานความครอบคลุมในงานนี้)                | ใช่ (อยู่ก่อน ratchet) |
| `quality:ratchet`            | แต่ละเมตริกใน `quality-baseline.json` ยกเว้น `coverage.*` ต้องไม่มีการถดถอย (`--allow-missing --except coverage.`; คำเตือน ESLint ≤ ค่า baseline)                          | ใช่                    |
| `check:duplication`          | การทำซ้ำของโค้ด (jscpd@4) ต้องไม่เกินค่า baseline ใน `quality-baseline.json`                                                                                               | ใช่                    |
| `check:complexity`           | ความซับซ้อนแบบไซโคลแมติกระดับไฟล์ต้องไม่เกินเพดาน (ESLint core `complexity` + `max-lines-per-function`)                                                                    | ใช่                    |
| `check:cognitive-complexity` | ratchet ของความซับซ้อนเชิงการรับรู้ (`eslint-plugin-sonarjs`) — การตรวจสอบ ESLint แยกต่างหาก; CI เรียกใช้ทั้งสองรายการรวมเป็นขั้นตอน `check:complexity-ratchets` เดียว     | ใช่                    |
| `check:dead-code`            | ratchet ของเอ็กซ์พอร์ต/ไฟล์ที่ไม่ได้ใช้งาน (knip) ต้องไม่ถดถอยเมื่อเทียบกับ baseline                                                                                       | ใช่                    |
| `check:compression-budget`   | งบประมาณการเปรียบเทียบประสิทธิภาพการบีบอัด — ค่าขั้นต่ำของการประหยัดโทเค็นแยกตามเอนจินต้องไม่ถดถอย                                                                         | ใช่                    |
| `check:type-coverage`        | ratchet ของเปอร์เซ็นต์ที่มีการระบุชนิดข้อมูล (`type-coverage`) ต้องไม่ถดถอย; โดยมากครอบคลุม `typecheck:noimplicit:core` แล้ว                                               | ใช่                    |
| `check:codeql-ratchet`       | จำนวนการแจ้งเตือน CodeQL ที่เปิดอยู่ต้องไม่ถดถอย (อ่านผ่าน `gh api`; ข้ามอย่างสุภาพเมื่อไม่มีโทเค็น) — ดูรอบการรีเฟรชและทริกเกอร์ด้วยตนเองได้ที่ "CodeQL ratchet" ด้านล่าง | ใช่                    |
| `check:type-scale-ratchet`   | สเกลชนิดข้อมูลของ Kit: ขนาดที่ต่ำกว่า 12 px และ `font-bold` ใน `src/` เท่านั้นต้องลดลง (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ยังทำงานใน hook ก่อน commit ด้วย   | ใช่                    |

#### ratchet ของความครอบคลุมทำงานใน `test-coverage`

เมตริก `coverage.*` ของ `quality-baseline.json` จะไม่ถูกตัดสินใน `quality-gate` งาน
`test-coverage` ("ความครอบคลุม") จะตัดสินเมตริกเหล่านี้ด้วยตัวเอง ทันทีหลังขั้นตอนที่สร้าง
รายงานที่รวมแล้ว (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` จะคงไว้เฉพาะเมตริกที่ชื่อขึ้นต้นด้วย prefix ส่วน `--except <prefix>`
  จะคงไว้ทุกเมตริกอื่น (`scripts/quality/lib/metric-filter.mjs`) เมื่อใช้ `--only coverage.`
  ตัวรวบรวมจะอ่านเฉพาะสรุปความครอบคลุมและไม่อ่านสิ่งอื่น: ไม่มีการไล่ดู ESLint และไม่มีอาร์ติแฟกต์
  ของ lint ดังนั้น `test-coverage` จึงไม่ขึ้นต่อกับ `lint`
- การทำงานใน `test-coverage` เป็นแบบเข้มงวด: ไม่มี `--allow-missing` ดังนั้นเมตริก `coverage.*` ของ
  baseline ที่รายงานไม่มีจะทำให้งานล้มเหลว ฟิลเตอร์ที่ไม่เลือกเมตริกของ baseline เลย (prefix พิมพ์ผิด)
  จะจบการทำงานด้วยรหัส 2 แทนที่จะผ่านโดยมีเมตริกเป็นศูนย์
- ทุกเมตริกของ baseline จะถูกตัดสินโดยหนึ่งในสองงานเท่านั้น;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` จะอ่าน baseline และ `ci.yml` แล้ว
  ล้มเหลวเมื่อส่วนทั้งสองทับซ้อนกันหรือปล่อยเมตริกใดไว้โดยไม่ถูกตรวจสอบ

เหตุผลที่แยก: เดิม `quality-gate` ต้องรอ `test-coverage` เพียงเพื่ออ่านสรุปความครอบคลุม
ซึ่งทำให้งานทั้งหมดไปอยู่ท้ายเส้นทางวิกฤตของ CI และ `--allow-missing`
ทำให้รายงานความครอบคลุมที่หายไปกลายเป็นการข้าม ratchet ของความครอบคลุม ปัจจุบัน ratchet
ที่กำหนดแน่นอนจะทำงานกับสิ่งที่เกิดขึ้นจริง ไม่ว่าจะเป็นชาร์ดย่อยของยูนิตหรือ
งานความครอบคลุมก็ตาม การถดถอยของความครอบคลุมจะทำให้งาน `test-coverage` ล้มเหลว (ตรวจสอบที่
"ความครอบคลุม") ไม่ใช่ "Quality Ratchet" อีกต่อไป

#### ความครอบคลุมของยูนิต: รวมผลแยกตามชาร์ด

ชาร์ด `test-unit` แต่ละรายการจะรวมความครอบคลุม V8 ดิบของตัวเอง และ `test-coverage` จะรวมผลลัพธ์ทั้ง 16
รายการเป็นรายงานที่ใช้ตัดสิน ในทุกอีเวนต์ (pull request, push, ตัวเลือก omni-queue,
`merge_group`, dispatch):

- แต่ละชาร์ดจะเรียกใช้ชุดทดสอบพร้อมความครอบคลุม V8 ดิบ ปิดผนึกข้อมูล (`prepare-v8-coverage.mjs pack`),
  รวมอาร์ติแฟกต์ที่ปิดผนึกแล้วเป็นผลรวมบางส่วนหนึ่งรายการ (`prepare-v8-coverage.mjs merge-shard`,
  โดยใช้ admission, verification และ fold เดียวกับที่ `prepare` ใช้) และอัปโหลดเป็น
  `coverage-partial-<attempt>-<shard>` ผลรวมบางส่วนจะมี manifest ดิบที่ปิดผนึกแล้วซึ่งใช้ในการรวม
  (`pack-manifest.json`, ไบต์ต่อไบต์) ชาร์ดที่ผ่านจะไม่อัปโหลดสิ่งอื่น; ชาร์ดที่ล้มเหลวยังคง
  อัปโหลดไฟล์ดิบเป็น `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` จะเลือกตัวสร้างของแต่ละชาร์ดด้วย `select-v8-coverage.mjs <receipt> 16
partial` (attempt ล่าสุดของชาร์ดที่สำเร็จ โดยขั้นตอนการแพ็ก การรวม และการอัปโหลดเสร็จสิ้นแล้ว:
  กฎที่อาร์ติแฟกต์ดิบปฏิบัติตาม ภายใต้นโยบาย receipt ของตัวเอง
  `v8-shard-partial-provenance-v1`) ดาวน์โหลด partial ทั้ง 16 รายการตามรหัสอาร์ติแฟกต์ รวมรายการเหล่านั้น
  (`prepare-v8-coverage.mjs combine`) และสร้างรายงาน c8 ด้วยค่า threshold และ ratchet ของความครอบคลุมด้านบน

ทำงานแบบปิดกั้นเมื่อเกิดข้อผิดพลาด `combine` จะหยุดงานก่อนที่ c8 จะทำงานเมื่อ partial ขาดหาย เป็นของ attempt, run หรือ candidate อื่น ถูกแก้ไข (แฮชแบบ packed หรือ raw เปลี่ยนไป) เป็น raw artifact ที่ใช้ชื่อเดียวกับ partial ไม่ใช่ partial ที่ receipt เลือกไว้ ถูก merge ภายใต้ checkout root ที่ต่างจากรายการอื่น หรือระบุ raw inputs, bytes หรือ candidate sources ที่ไม่ตรงกับ sealed manifest ที่แนบมากับมัน `prepare` และ `merge-shard` จะปฏิเสธ partial ที่ใช้ชื่อเดียวกับ raw artifact และทุก shard ที่คาดไว้ต้องนำ coverage ที่ผ่านการ instrument มาให้ด้วย การตรวจสอบกับ sealed manifest เป็นแบบประกาศ: พิสูจน์ว่า partial กับ manifest ที่แนบมานั้นสอดคล้องกัน ไม่ได้พิสูจน์ว่า partial ถูกสร้างจาก raw files เหล่านั้น ดังนั้น partial ที่ถูกปลอมแปลงแล้วปิดผนึกใหม่ด้วย manifest ที่ตรงกันจึงผ่านได้ เช่นเดียวกับที่ raw artifact ที่ถูกปลอมแปลงเคยผ่านมาก่อน `tests/unit/build/v8-shard-partials.test.mjs` และ
`tests/unit/build/v8-partial-selection.test.mjs` ระบุการปฏิเสธเหล่านี้ไว้;
`tests/unit/build/ci-coverage-per-shard.test.mjs` ระบุ workflow และรันขั้นตอนทั้งหมดตั้งแต่ต้นจนจบ

จากการวัดในการรันจริง (46251359087 และ 46277472990): partial มีขนาด 25–29 MB ขณะที่ raw
artifact ของ shard มีขนาด 2.6–2.8 GB shard ใช้เวลานานขึ้น 40–70 วินาที: `merge-shard` ใช้เวลา
55–90 วินาที ส่วนการอัปโหลด raw ที่ถูกแทนที่ใช้เวลา 15–26 วินาที shard ที่ช้าที่สุดเมื่อรวม merge
ไว้ภายในใช้เวลา 27.8 นาที ซึ่งน้อยกว่าขีดจำกัดของ `test-unit` ที่ 35 นาทีประมาณ 7 นาที (ในทุก event)
ขั้นตอน merge มีเพดานสองระดับ ดังนั้น merge ที่ค้างจะทำให้ขั้นตอนล้มเหลว และ shard ยังคงเก็บ raw
files ไว้: คำสั่งทำงานภายใต้ `timeout --kill-after=30s 300` ใน shell ของ job และ `timeout-minutes`
6 นาทีของขั้นตอนยังคงเป็นกลไกสำรองของ runner agent เพดานของ agent เพียงอย่างเดียวไม่ทำงานเมื่อ
shard 3 ของ candidate b156 ค้าง (job 142010779551 ถูกยกเลิกเมื่อถึงขีดจำกัดของ job ในอีก 30 นาทีต่อมา)
heap ของแต่ละ V8 isolate มีขนาด 2048 MB: main thread และ verification threads สูงสุด 4 ตัวจะยังอยู่
ภายใน runner ขนาด 16 GB ขณะที่การให้แต่ละตัวมี 8192 MB จะต้องใช้ 40 GB เวลาที่เพิ่มขึ้นนี้ได้คืนมาใน
`test-coverage`: ไม่ต้องดาวน์โหลด raw artifacts อีกต่อไป (126–259 วินาที; partials มีขนาด 211 MB
แทนที่จะเป็น 21.8 GB) ไม่ต้องเคลียร์ดิสก์ของ runner ก่อนอีกต่อไป (52–147 วินาที;
hosted runner มีพื้นที่ว่าง 87 GB ก่อนขั้นตอนนั้นทำงาน) และไม่ต้องทำ raw fold อีกต่อไป ซึ่งทำให้
Merge + report + gate ใช้เวลา 711–764 วินาที; `combine` ใช้เวลา 26–29 วินาที

**การเปลี่ยนแปลงเพียงอย่างเดียวในตัวเลข** per-shard fold ให้ผลตรงกับ full fold ของ raw input ทุกตัว
ในด้าน execution count ที่ทุก offset ของทุกฟังก์ชัน (เปรียบเทียบ 87,079 ฟังก์ชันในการรันนั้น
ไม่มีฟังก์ชันใดมี count ต่างกัน) และตรงกันใน statements, lines และ functions ซึ่งเหมือนกันทั้งหมด
แต่ไม่ตรงกันในวิธีการซ้อนกันของช่วงที่อยู่ติดกัน: ไลบรารี merge จะรวมช่วงที่อยู่ติดกันและมี count
เท่ากันในทุกขั้นตอน ดังนั้นการซ้อนกันจึงขึ้นอยู่กับลำดับที่ samples มาพบกัน และ c8 จะนับหนึ่ง branch
ต่อหนึ่งช่วง ในการรันนั้น per-shard fold นับ covered branches เพิ่มขึ้น 1,360 รายการ และ branches
ทั้งหมดเพิ่มขึ้น 1,359 รายการ: 84.86% กลายเป็น 84.93% (+0.07 จุด) นี่เป็นการเปลี่ยนวิธีแบบเกิดขึ้น
ครั้งเดียว ไม่ใช่ noise: การเรียงลำดับ input เดิมของ full fold ใหม่ทำให้ branch count เปลี่ยนมากที่สุด
เพียง 5 จาก 10,838 ในตัวอย่าง raw files 159 รายการ coverage ratchet ไม่ได้เปลี่ยนตาม:
`coverage.branches` (baseline 65.08, direction up) จะล้มเหลวเฉพาะเมื่อค่าลดลง และ `--require-tighten`
เป็นเพียงคำแนะนำขณะที่ `_policy.requireTighten` เป็น `false` (ช่วง velocity) baseline จะถูกวัดใหม่
โดย release ไม่ใช่โดยการเปลี่ยนแปลงนี้

**วิธีตัดสินใจเปลี่ยนระบบ** ก่อนการเปลี่ยนระบบ per-shard merge จะทำงานแบบ shadow บน pull
requests ควบคู่กับ full fold และ `scripts/ci/compare-v8-coverage-shadow.mjs` จะเปรียบเทียบทั้งสอง
(artifact `coverage-shadow-compare` เก็บไว้ 14 วัน) ค่า `acceptable` ของมันยังกำหนดให้ branch
totals ต้องอยู่ภายใน order noise ที่วัดได้ (0.05% ของ reference) ซึ่งความแตกต่างด้านการซ้อนกัน
ข้างต้นเกินเกณฑ์นี้โดยโครงสร้าง ดังนั้นเกณฑ์ของการเปลี่ยนระบบจึงเป็น `equivalent`: input, scripts,
functions และ source maps เดียวกัน, count เดียวกันที่ทุก offset และ statements, lines และ functions
เหมือนกัน full fold
(`prepare` ซึ่ง `select-v8-coverage.mjs` ยังคงให้บริการเมื่อไม่ระบุ kind) และการเปรียบเทียบยังคงมีไว้
สำหรับใช้ในเครื่อง: fold sealed raw artifacts ชุดเดียวกันด้วยทั้งสองวิธีแล้วเปรียบเทียบกัน

**ข้อจำกัดที่ทราบ** partial ไม่มีหลักฐานการ transform ดังนั้น `combine` จึงไม่สามารถฉาย layout ของ
source จาก shard หนึ่งไปยังอีก shard หนึ่งได้: จะปฏิเสธ partial ที่ถูก merge ภายใต้ checkout roots
ต่างกันตั้งแต่ต้น (`partial-checkout-roots-differ`) hosted runners จะ checkout ภายใต้ path เดียว
ดังนั้น shard ที่ทำงานบนระบบนั้นจะไม่ต่างกัน ตัวแปรของ repository ที่ส่ง test shards ของ pull request
ไปยัง self-hosted slots (ปิดใช้งานตั้งแต่ 2026-10-28) จะรัน shard เหล่านั้นภายใต้ path ต่างกัน:
หากเปิดใช้งาน Coverage job ของ pull request ดังกล่าวทุกตัวจะล้มเหลวด้วยการปฏิเสธนั้นจนกว่า partials
จะมีหลักฐานดังกล่าว (`docs/ops/RUNNER_BOX.md`)

มีกรณีหนึ่งที่ทราบว่าจะเปลี่ยน execution counts: sample ระดับฟังก์ชัน (ไม่มีรายละเอียดระดับ block)
ที่มี count V8 จะรายงานฟังก์ชันที่ไม่มีรายละเอียดระดับ block เฉพาะเมื่อฟังก์ชันนั้นไม่เคยทำงาน และไม่พบ
sample ของฟังก์ชันจริงที่มี count เลยใน 171,000 รายการ; incremental merge จะเก็บ count ของสอง
sample แรกในกรณีดังกล่าว ดังนั้นผลลัพธ์จะขึ้นอยู่กับว่า sample ใดมาพบกันก่อน

### งาน: `quality-extended`

งานแบบผสมที่ไม่มี `continue-on-error` ระดับ job: ขั้นตอนที่ส่ง `--ratchet` จะทำให้ job ล้มเหลวเมื่อ
พบ regression ที่วัดได้เมื่อเทียบกับ `quality-baseline.json` มีเพียง `check:circular-deps` และ
ขั้นตอนติดตั้ง scanner เท่านั้นที่เป็น advisory (`continue-on-error: true` ระดับ step) external
scanners ติดตั้งผ่าน `gh release download`; `check:secrets` จะข้ามตัวเอง (exit 0) เมื่อไม่มี
gitleaks ขณะที่ `check:vuln-ratchet`, `check:workflows` และ `check:openapi-breaking` จะล้มเหลว
แบบปิดกั้นเมื่อไม่มี measurement

| สคริปต์                  | ตรวจสอบ                                                                                                                                                                                                                         | การบล็อก                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `check:circular-deps`    | ไม่มีการพึ่งพากันแบบวนรอบ (dpdm)                                                                                                                                                                                                | **คำแนะนำ**                                    |
| `check:bundle-size`      | ขนาด Bundle ต้องไม่เกินขีดจำกัด หากไม่สามารถวัดขนาดได้ก็ถือว่าไม่ผ่าน                                                                                                                                                           | **บล็อกเมื่อใช้ --ratchet**                    |
| `check:secrets`          | การสแกน Secret (gitleaks) — ข้ามหากไม่มีไบนารี                                                                                                                                                                                  | **บล็อกเมื่อใช้ --ratchet**                    |
| `check:vuln-ratchet`     | ช่องโหว่ของ Dependency (osv-scanner) ต้องไม่ถดถอย — `--ratchet` จะล้มเหลวเป็น INCOMPLETE (exit 2) หากยังไม่มีการวัด                                                                                                             | **บล็อกเมื่อใช้ --ratchet**                    |
| `check:workflows`        | การตรวจสอบ Workflow (actionlint + zizmor); หากไม่มีหรือ Scanner ทำงานผิดพลาด, รายงานไม่ถูกต้อง หรือไม่มี Baseline ของ ratchet จะล้มเหลวเป็น INCOMPLETE ผลการตรวจสอบที่ถูกต้องจะเป็นไปตามนโยบาย strict/advisory/ratchet ที่เลือก | จำเป็นต้องดำเนินการ; zizmor ratchet บล็อกใน CI |
| `check:openapi-breaking` | Contract ของ Public API เทียบกับ Commit ของ Event ที่ตรึงไว้ (PR merge-base, push ก่อนหน้า, merge-group base; scheduled/manual checkout ใช้ Parent แรก); การวัดผลที่จำเป็นจะล้มเหลวแบบปิดกั้น                                   | **บล็อกเมื่อใช้ --ratchet**                    |

### งาน: `docs-sync-strict`

ทำงานเมื่อมีการเปลี่ยนแปลงเอกสารหรือโค้ดใน PR ที่ได้รับอนุญาตให้เข้าสู่ `main` หรือ `release/**` และจะบล็อกการ Merge หากล้มเหลว  
งาน `docs-gates` ใน `quality.yml` จะเรียกใช้ `check:docs-all` สำหรับการเปลี่ยนแปลงดังกล่าวด้วย

| สคริปต์                        | ตรวจสอบ                                                                                                                                                                            | การบล็อก                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | Meta-gate ที่เรียกใช้ Sub-gate 6 รายการด้านล่างตามลำดับ                                                                                                                            | ใช่                         |
| ↳ `check:docs-sync`            | ความสอดคล้องของเวอร์ชัน CHANGELOG และ OpenAPI, Mirror ของ `llm.txt` แบบเข้มงวดเมื่อ PR แก้ไขไฟล์ต้นทาง และการตรวจสอบ Mirror ทั้งหมดในโหมด Release                                  | ใช่                         |
| ↳ `check:docs-counts`          | จำนวนที่ระบุใน Prose (จำนวน Provider, จำนวน Migration และอื่น ๆ) มี 2 โหมด: `pr` ใน Feature PR และ `release` ในกรณีอื่น — ดู "ค่าที่อนุมาน" ด้านล่าง                               | ใช่                         |
| ↳ `check:env-doc-sync`         | ตัวแปรสภาพแวดล้อมทุกตัวใน `.env.example` ต้องมีการบันทึกไว้ในตารางเอกสาร และในทางกลับกัน                                                                                           | ใช่                         |
| ↳ `check:deprecated-versions`  | แจ้งเตือนเวอร์ชันที่ระบุอย่างชัดเจนว่าเป็นของ OmniRoute (3.6.x และก่อนหน้า) โดยไม่สนใจวันที่                                                                                       | เฉพาะเมื่อใช้ `--strict`    |
| ↳ `check:doc-links`            | ลิงก์ Markdown ภายในเอกสารต้องชี้ไปยังไฟล์จริงได้ (`[text]`/`(path)`)                                                                                                              | ใช่                         |
| ↳ `check:fabricated-docs`      | Route, ตัวแปรสภาพแวดล้อม, คำสั่ง CLI, ชื่อ Hook และเส้นทางไฟล์ที่อ้างถึงในเอกสารต้องมีอยู่ใน Codebase ใช้ `--strict` เพื่อเป็น Gate แบบเข้มงวด หากไม่ใช้ Flag จะล้มเหลวแบบไม่บล็อก | ใช่ (ผ่าน `--strict` ใน CI) |
| `check:cli-i18n`               | Key ของ CLI `t()` ต้องมีอยู่ใน `bin/cli/locales/en.json` (ทั้งสองโหมด); ความสอดคล้องของ pt-BR / zh-CN / zh-TW กับ `en.json` เฉพาะในโหมด Release เท่านั้น                           | ใช่                         |
| `check:openapi-coverage`       | Specification ของ OpenAPI ต้องครอบคลุม Route จริงอย่างน้อยตามค่าขั้นต่ำที่กำหนดด้วย Ratchet                                                                                        | ใช่                         |
| `check:openapi-security-tiers` | Annotation ของระดับความปลอดภัยใน `openapi.yaml` ต้องสอดคล้องกับการจัดประเภทใน `routeGuard.ts`                                                                                      | **คำแนะนำ**                 |
| `check:openapi-routes`         | Path ทุกตัวใน `openapi.yaml` ต้องชี้ไปยัง `route.ts` จริง (ป้องกันการสร้างข้อมูลขึ้นเอง)                                                                                           | ใช่                         |
| `check:docs-symbols`           | การอ้างอิง `/api/...` ทุกแห่งใน `docs/**/*.md` ต้องชี้ไปยัง `route.ts` จริง (ป้องกันการสร้างข้อมูลขึ้นเอง)                                                                         | ใช่                         |
| `i18n translation drift`       | Mirror ใน `docs/i18n/**` เทียบกับ `.i18n-state.json` — เป็นคำแนะนำใน PR (Mirror จะได้รับการอัปเดตโดย Translation Wave), และเข้มงวดเมื่อ Push และทำงานทุกคืน                        | **คำแนะนำ** ใน PR           |

#### Mirror ของ Translation เป็นไฟล์ที่อนุมานขึ้น (โหมด PR เทียบกับโหมด Release)

คลื่นการแปล (`docs/i18n-*` / `chore/i18n-*` รวมถึง
`i18n-mirror-refresh.yml` ที่ทำงานตามกำหนดเวลา) และการรีเฟรชรีลีสจะเขียนมิเรอร์ที่แปลแล้วและ `.i18n-state.json` ใหม่
PR ฟีเจอร์ที่เปลี่ยน `llm.txt` ที่รูทจะคอมมิตสำเนาเชิงกลของไฟล์นั้นด้วย เกตมิเรอร์
จะแก้โหมดผ่าน `scripts/check/lib/gateMode.mjs` ตามลำดับนี้: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE` จากนั้นจึงเป็นอีเวนต์ของ Actions การรันภายในเครื่องจะมีค่าเริ่มต้นเป็น `release`

- `check:docs-sync` จะรันทุกการตรวจสอบในโหมดรีลีส โหมด PR จะตรวจสอบเวอร์ชันใน package.json/OpenAPI
  หัวข้อ CHANGELOG ที่รูท และเอกสารที่ถูกแทนที่แล้ว สาขา head ที่ประกาศเป็นผู้เขียนคำแปลใน `config/quality/derived-paths/*.json` จะรันการตรวจสอบมิเรอร์ทั้งสองรายการอย่างเข้มงวด PR ที่แก้ไข
  `llm.txt` หรือสำเนาของมันจะรันการตรวจสอบ `llm.txt` อย่างเข้มงวด และ PR ที่แก้ไขมิเรอร์ CHANGELOG
  ที่แปลแล้วจะรันการตรวจสอบ CHANGELOG อย่างเข้มงวด งานเอกสารทั้งสองงานจะใช้ parent แรกของ
  คอมมิต merge PR ของ Actions เป็นฐานของ diff เมื่อ PR เปลี่ยน `llm.txt` ที่รูท ให้รัน
  `node scripts/i18n/sync-llm-mirrors.mjs` และคอมมิตผลลัพธ์พร้อมกับการเปลี่ยนแปลงที่รูท สำหรับ PR อื่น
  การตรวจสอบความสอดคล้องจะยอมให้ `llm.txt` ที่สืบทอดมาจากฐานคลาดเคลื่อนได้ เมื่อมีมิเรอร์อยู่ครบทุกไฟล์
  มีตัวคั่น `---` และมีเนื้อหาของรูทหรือเนื้อหาที่มิเรอร์ส่วนใหญ่ใช้ร่วมกัน
- `check:pr-derived-paths` อนุญาตให้มีสำเนาเชิงกลเหล่านี้พร้อมกับการเปลี่ยนแปลง `llm.txt` ที่รูท เมื่อสำเนาที่คอมมิตไว้ตรงกับผลลัพธ์ของตัวคัดลอกจากเวอร์ชันฐาน รวมถึงส่วนหัว locale ของสำเนาเหล่านั้น
  คำแปลอื่น ๆ จะปฏิบัติตามกฎตระกูล derived ที่มีอยู่
- ฮุก pre-commit จะรัน `check-docs-sync.mjs --mode=pr` เนื่องจากการรันภายในเครื่องแบบปกติจะมีค่าเริ่มต้นเป็น
  โหมดรีลีส ซึ่งมิเรอร์เก่าที่สืบทอดมาจากฐานจะทำให้ทุกคอมมิตถัดไปถูกบล็อกจนกว่าคลื่นการแปลจะทำงาน กฎเดียวกันนี้ใช้กับเกตที่รับรู้โหมดใด ๆ ซึ่งรันโดยฮุกของ Husky โดยฮุกจะส่ง `--mode=pr`
  และการรันในโหมดรีลีสจะให้ผลการตัดสินอย่างเข้มงวด
- การทดสอบยูนิตเนื้อหามิเรอร์ (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — โหมดรีลีสจะยืนยันทุก locale ส่วนโหมด PR จะยืนยันเฉพาะมิเรอร์ที่
  เป็นปัจจุบันกับแหล่งภาษาอังกฤษตาม `.i18n-state.json` (แฮชทั้งไฟล์ หรือแฮชส่วนที่บันทึกไว้ของส่วนที่การทดสอบตรึงไว้) และข้ามส่วนที่เก่าพร้อมเหตุผล การตรวจสอบแหล่งที่มาของ `target_hash` จะทำงานกับทุก locale
  ในทั้งสองโหมด ความใหม่จะพิจารณาเป็นรายส่วน `## ` และยูนิต `run-translation.mjs` จะคำนวณแฮช ดังนั้นส่วนที่ยาว
  (รายการเกตของไฟล์นี้มีขนาดประมาณครึ่งหนึ่งของไฟล์) หมายความว่าการแก้ไขใด ๆ ในส่วนนั้นจะทำให้มิเรอร์เหล่านั้นเก่า
  และการยืนยันในโหมด PR จะข้ามมิเรอร์เหล่านั้นจนกว่าจะถึงคลื่นถัดไป anchor ที่แหล่งภาษาอังกฤษไม่มีอีกต่อไปจะ
  เปลี่ยนกลับไปใช้การเปรียบเทียบทั้งไฟล์
- `i18n translation drift` — เป็นคำแนะนำบน PR แต่เป็นการตรวจสอบอย่างเข้มงวดเมื่อ push, ในการรันทุกคืน และในการตัดรีลีส เพื่อไม่ให้มิเรอร์เก่าส่งออกไปในรีลีส

`scripts/i18n/sync-llm-mirrors.mjs` (ซึ่งส่งออกเป็น `syncLlmMirrors()` ด้วย และรองรับ `--dry-run`)
จะเขียนมิเรอร์ `llm.txt` ใหม่ใน PR ที่เปลี่ยนแหล่งที่มาของมิเรอร์เหล่านั้น การรีเฟรชรีลีส คลื่นการแปล และ
`i18n-mirror-refresh.yml` ที่ทำงานตามกำหนดเวลาก็รันสิ่งนี้เช่นกัน การรีเฟรชตามกำหนดเวลาจะตรวจหา drift ที่สืบทอดมา
ด้วยการ dry run และซิงก์สำเนาก่อน `check:docs-all`

SVG README จำนวนสิบสองไฟล์ภายใต้ `docs/diagrams/` เป็นไฟล์ที่สร้างขึ้น (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` จะสร้างทั้งหมดใหม่) แต่ละไฟล์มีการทดสอบยูนิตเปรียบเทียบไบต์
(`tests/unit/docs/readme-*-svg.test.ts`, งาน `test-unit`) ซึ่งจะล้มเหลวเมื่อไฟล์ที่คอมมิตไว้เก่าในโหมดรีลีส ใน PR
`check:generated-artifacts` จะตัดสิน SVG ที่ PR แก้ไข ส่วน drift ของฐานจะปล่อยให้การรีเฟรชรีลีสดำเนินการ (ดู [ไฟล์ที่สร้างขึ้นและฐาน derived ที่เขียนในรีลีส](#generated-files-and-derived-baselines-written-at-release)) — และ `check:docs-counts` จะอ่านตัวเลข canonical จากโหนด `<text>` ของไฟล์เหล่านั้น — ด้วยเหตุนี้
ขั้นตอนการทำเส้นขอบจึงเก็บสตริงที่มีเส้นขอบทั้งหมดไว้ในไฟล์ในรูป `<text>` ที่มองไม่เห็น การตรวจสอบตัวเลข canonical ของ SVG จะอ่านไฟล์ที่ระบุไว้ใน
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg` รวมถึง `public/images/tier-flow-dark.svg` และ `tier-flow-light.svg`;
ข้อกล่าวอ้างเกี่ยวกับ free-forever, catalog-entry, recurring-pool และ scoring-factors ยังอ่าน
`promise-pillars.svg`, `free-tier-budget.svg` และ `strategies-grid.svg` ด้วย ตัวเลขที่
ตัวสร้างเหล่านี้วาด (จำนวน provider, เครื่องมือ MCP, กลยุทธ์การกำหนดเส้นทาง, provider แบบ free-forever, …) มาจาก
สแนปช็อตข้อเท็จจริง `docs/reference/derived-facts.json` ผ่าน `scripts/docs/readmeFacts.mjs`
ไม่ใช่จากค่าคงที่ ดังนั้นการสร้างไดอะแกรมใหม่บนสาขาใด ๆ จะสร้างไฟล์ที่คอมมิตไว้ซ้ำได้
`free-tier-budget.svg` วาดแถวต่าง ๆ จากสแนปช็อตเดียวกัน (`code.freeTierBudget` ซึ่งเป็นสรุปแค็ตตาล็อกที่โพรบข้อเท็จจริงบันทึกไว้) ดังนั้นการเปลี่ยนแปลง `FREE_MODEL_BUDGETS` จะไปถึงการ์ดในการรีเฟรชครั้งถัดไป แทนที่จะทำให้ CI เป็นสีแดง

### ค่า derived: โหมดเกต `pr` และ `release`

PR ฟีเจอร์จะไม่เขียนค่าที่ขึ้นอยู่กับสถานะของฐาน ได้แก่ จำนวน provider, migration,
เครื่องมือ MCP และกลยุทธ์ ตัวเลข SVG ของ README และสแนปช็อตข้อเท็จจริง ขั้นตอนหนึ่งจะคำนวณทั้งหมดใหม่
โดยใช้ `npm run release:refresh-derived` ซึ่งรันโดยรีลีสและโดย PR รีเฟรช derived รายคืน ดังนั้น **ระหว่างรีลีส
ฐานจะล้าหลังโค้ดที่ใช้งานจริงโดยตั้งใจ** และเกตหรือการทดสอบที่เปรียบเทียบ tree กับโค้ดที่ใช้งานจริงจะเป็นสีแดง
ในทุก PR หลังจาก sibling เพิ่ม provider เข้ามา เกตที่ตัดสินค่า derived จึงทำงานในหนึ่งในสองโหมด
ซึ่งแก้ไขโดย `scripts/check/lib/gateMode.mjs` (ใช้รายการแรกที่ตรงกัน):

1. `--mode=pr|release` บนบรรทัดคำสั่ง;
2. ตัวแปรสภาพแวดล้อม `OMNIROUTE_GATE_MODE` (`pr` หรือ `release`);
3. กำหนดโดยอัตโนมัติจากเหตุการณ์ของ GitHub Actions: `pull_request` ที่ head ไม่ใช่ `release/v*`,
   `merge_group` หรือการ push ไปยัง `omni-queue/**` → `pr`; ทุกอย่างอื่น (push, schedule,
   dispatch, PR สำหรับรีลีส `release/v* → main` และการรันภายในเครื่อง) → `release`

สิ่งที่ `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ทำให้ล้มเหลวในแต่ละโหมด:

| โหมด      | ทำให้ล้มเหลว                                                                                                                                                                                                                                                                                                                                                                                                               | ต้องใช้ข้อเท็จจริงปัจจุบัน |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | ตรวจสอบทุกอย่าง โดยต้องเท่ากับข้อเท็จจริงที่รวบรวมจาก tree อย่างเข้มงวด (พฤติกรรมที่ gate มีมาโดยตลอด): จำนวน เวอร์ชัน ขอบเขตล่างของ coverage หรือหมายเลขใน SVG ที่ไม่เป็นปัจจุบัน ถือเป็นการคลาดเคลื่อนแบบ STRICT                                                                                                                                                                                                         | ใช่                        |
| `pr`      | เฉพาะสิ่งที่การเปลี่ยนแปลงทำ โดยเปรียบเทียบกับ base ของ PR ด้วยตัวดึง claim เดียวกัน: (1) ค่าที่มีการจัดการซึ่งไม่มีอยู่ใน base สำหรับ check และไฟล์นั้น ("PR edited a managed number — restore the line to the base text"); (2) claim ที่จำเป็นซึ่ง base มีอยู่ แต่ head สูญหายไป ข้อกำหนดคงที่ของเนื้อหาที่ไม่ต้องใช้ข้อเท็จจริงจะทำงานเช่นเดียวกับในโหมด release; ส่วน check ที่มีเฉพาะใน release จะแสดงรายการและข้ามไป | ไม่ใช่                     |

ไฟล์คำสั่งสำหรับเอเจนต์ไม่มีจำนวนที่คำนวณจากข้อมูลใด ๆ เลย: `AGENTS.md`, `llm.txt` (รวมถึง
สำเนา `docs/i18n/*/llm.txt`), สำเนาแยกของ bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` และทุกไฟล์ `skills/*/SKILL.md` จะชี้ไปยังแหล่งที่มา (เช่น
`ROUTING_STRATEGY_VALUES` ใน `src/shared/constants/routingStrategies.ts`) และไปยัง
`npm run facts` แทน ข้อกำหนดคงที่ "No derived counts (agent-instruction file …)" จะทำให้
จำนวนในไฟล์เหล่านั้นล้มเหลว (providers, migrations, เครื่องมือและ scopes ของ MCP,
routing strategies, scoring factors และ mode packs) ในทั้งสองโหมด ดังนั้นการรีเฟรชสำหรับ
release จึงไม่จำเป็นต้องเขียนทับไฟล์คำสั่ง

ในโหมด `pr` สาขาที่เป็นผู้เขียนอาจแก้ไขค่าที่มีการจัดการได้: `chore/derived-*` (PR รีเฟรช
ประจำคืน), `release/v*` และชุดการแปล `docs/i18n-*` กับ `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`) แบตช์ของคิว (`merge_group`, ดราฟต์ของ
Mergify, `omni-queue/**`) จะไม่ถูกตัดสินซ้ำ เพราะเป็นการรวม PR ที่ gate ได้ตัดสิน
ทีละรายการไปแล้ว

รหัสทางออก: `0` สะอาด · `1` การคลาดเคลื่อนแบบ STRICT (หรือการคลาดเคลื่อนแบบ soft เมื่อใช้
`--strict`) หรือการละเมิดค่าที่มีการจัดการ · `2` โครงสร้างพื้นฐาน — ไม่สามารถรวบรวมข้อเท็จจริง
จากโค้ดได้ (โพรบ tsx ล้มเหลวหรือหมดเวลา; ระยะหมดเวลาคือ `OMNIROUTE_FACTS_TIMEOUT_MS`
ค่าเริ่มต้น 600000 ms) หรือใน CI ไม่สามารถแก้ไข base ของ diff ของ PR ได้ รหัสทางออก 2
ไม่ใช่ความแตกต่างของเอกสาร: ให้รันงานอีกครั้งหรือแก้ไขสภาพแวดล้อม

แต่ละโหมดทำงานที่ใด:

| ที่ไหน                                                                                                           | โหมด                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, ขั้นตอน "Docs accuracy" ใน `quality.yml`                           | `pr` (อัตโนมัติ); job จะส่งค่า base เป็น `BASE_SHA` และ checkout ด้วย `fetch-depth: 2`                                                                                                                  |
| `merge_group`, candidate ของ `omni-queue/**`, รายการ gate ทั้งหมดของ merge train                                 | `pr`                                                                                                                                                                                                    |
| Release PR (`release/v* → main`), การ push, การรันตามกำหนดเวลาและการรันด้วยตนเอง                                 | `release`                                                                                                                                                                                               |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                     | รายการ HARD จะทำงานด้วย `OMNIROUTE_GATE_MODE=pr` ("base ทำให้เสียหรือไม่?"); รายการ DRIFT `derived-refresh` จะรัน `npm run release:refresh-derived -- --check` (มุมมองแบบ strict และจะไม่เปิด base-red) |
| Release (`/generate-release` เฟส 0a และ 1; การเชื่อมต่อ skill เป็นการเปลี่ยนแปลงที่เจ้าของอนุมัติแยกต่างหาก)     | `npm run release:refresh-derived` จะเขียนไฟล์ derived; จากนั้น checks ของ release PR เองจะทำงานในโหมด `release`                                                                                         |
| `nightly-derived-refresh.yml` (รายวัน ใช้ `release/vX.Y.Z` ที่สูงที่สุด และจะข้ามเมื่ออยู่ภายใต้ release-freeze) | `npm run release:refresh-derived -- --profile=nightly`; หากมี diff จะเปิด PR เดียวจาก `chore/derived-refresh` ค้างไว้; จะไม่ merge เด็ดขาด                                                              |

คำสั่งที่อยู่เบื้องหลังมีดังนี้:

- `npm run facts` จะแสดงตัวเลข derived ทุกตัวเป็น JSON (`scripts/release/facts.mjs`)
  `--key=code.mcpTools` จะแสดงค่าหนึ่งค่า ส่วน `--snapshot` จะอ่าน snapshot ที่ commit ไว้แทน
  live tree โดยจะออกด้วยรหัส 2 เมื่อไม่สามารถรวบรวม facts ได้
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) จะคำนวณ
  ไฟล์ derived ใหม่ทั้งหมดในรอบเดียว ตามลำดับนี้ (step id สำหรับ `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (ใช้แผนการเขียนใหม่ของ counts gate กับเอกสาร จากนั้นส่งต่อไปยัง mirror ใน
  `docs/i18n/`), `readme-diagrams`, `skills` (`SKILL.md` ที่สร้างขึ้น), `e2e-timings` (ข้ามจนกว่า tree
  จะมี `syncE2eTimings`), `ui-keys` (ลบคีย์ที่ `en.json` ลบออก และเมื่อใช้
  `--rewritten-since=<ref>` — ค่าเริ่มต้นคือ `origin/main` — จะจัดคิวค่า
  ภาษาอังกฤษที่ถูกเขียนใหม่ตั้งแต่ release ล่าสุดอีกครั้ง; ค่าดังกล่าวจะถูกแปลในการรันเดียวกันโดย backend
  ที่กำหนดค่าไว้ใน environment หรือใน `.env` (`OMNIROUTE_TRANSLATION_*` โดยจะอ่านเฉพาะคีย์เหล่านี้)
  หรือโดย Google engine หากไม่มี backend จะไม่เขียน marker `__MISSING__` เด็ดขาด: release profile
  จะล้มเหลว, nightly จะข้ามคีย์เหล่านั้น และ `--allow-untranslated` จะเขียนค่าเหล่านั้นโดยตั้งใจ), `llm-mirrors` และ `verify-generated`
  (หลังการเขียน `check:generated-artifacts` และ `check:agent-skills-sync` ในโหมด release ต้องผ่าน;
  จะข้ามใน `--check` และเมื่อ `--only` ไม่รวมขั้นตอนนี้; หากล้มเหลวจะออกด้วยรหัส 2) ขั้นตอน
  `changelog` เป็นแบบเลือกใช้ (`--with-changelog` ใช้ได้เฉพาะ release profile) `--profile=nightly`
  จะไม่แตะต้อง claim ของเวอร์ชัน เมื่อใช้ `-- --check` จะไม่เขียนสิ่งใดและจะออกด้วยรหัส 1
  เมื่อมีไฟล์ใดก็ตามที่จะเปลี่ยนแปลงหรือค่าที่มีการจัดการต้องแก้ไขด้วยตนเอง (โดยจะแสดงรายการทั้งสองอย่าง);
  จะออกด้วยรหัส 2 เมื่อเกิดความล้มเหลวของโครงสร้างพื้นฐาน `--json` จะแสดงผลลัพธ์เป็น JSON ขั้นตอน
  `docker-pulls` จะรวมจำนวน pull ของ `diegosouzapw/omniroute` และ `cheaperinference/omniroute`
  บน Docker Hub และเขียน badge ที่จัดรูปแบบแล้วไปยัง `docs/badges/docker-pulls.json` ขั้นตอนนี้จะข้ามใน
  `--check` และการ refresh จะดำเนินต่อโดยคงไฟล์ badge เดิมไว้หากคำขอไปยัง Docker Hub ล้มเหลว
- `docs/reference/derived-facts.json` คือ snapshot ของ facts ที่ refresh ครั้งล่าสุดใช้ มีเพียง
  refresh เท่านั้นที่เขียนไฟล์นี้ ตัวสร้าง README SVG จะอ่านไฟล์นี้ และ unit tests ระหว่าง PR จะเปรียบเทียบ
  เอกสารที่ commit ไว้และไฟล์ที่สร้างขึ้นกับไฟล์นี้ — ไม่ใช่กับ live code ชุดทดสอบมีการเปรียบเทียบ live
  เพียงครั้งเดียวคือ "release refresh ปิดวงจร" ใน
  `tests/unit/check-docs-counts-sync.test.ts`: เมื่อใช้ live facts แผนการเขียนใหม่ของ refresh
  ที่นำไปใช้ในหน่วยความจำจะไม่เหลือ STRICT drift ที่ไม่ได้รายงาน และการวางแผนใหม่จะไม่ทำให้เกิดการเปลี่ยนแปลงใด ๆ

เมื่อต้องการทำซ้ำในเครื่อง (การรันในเครื่องจะใช้ `release` เป็นค่าเริ่มต้น):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # สิ่งที่ feature PR จะถูกใช้ตัดสิน
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # สิ่งที่ release จะเขียนใหม่
```

หากไม่มี base ที่แก้ไขหาได้ (ไม่มี `BASE_SHA`/`BASE_REF` และไม่มี `origin/release/v<version>` ในเครื่อง)
การรัน `pr` ในเครื่องจะแสดงคำเตือนและข้าม diff แทนที่จะล้มเหลว

### Job: `i18n-ui-coverage`

| สคริปต์                           | ตรวจสอบ                                                                                                                                                                                    | บล็อก                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `check-ui-keys-coverage` (inline) | ความครอบคลุมคีย์ i18n ของ UI ≥ 65%                                                                                                                                                         | ใช่ (ทั้งสองโหมด)       |
| `check:ui-icu`                    | ทุกข้อความของแค็ตตาล็อก UI ทุกชุดคอมไพล์ด้วย `IntlMessageFormat`                                                                                                                           | ใช่ (ทั้งสองโหมด)       |
| `check-ui-value-drift` (inline)   | การเขียน **ค่า** ภาษาอังกฤษใหม่จะไม่เหลือคำแปลเก่าค้างอยู่                                                                                                                                 | ใช่ (เฉพาะโหมด release) |
| `check-new-key-coverage` (inline) | คีย์ภาษาอังกฤษ **ใหม่** ได้รับการแปลในทุก locale — ไม่ยอมรับเครื่องหมาย `__MISSING__:`                                                                                                     | ใช่ (เฉพาะโหมด release) |
| `check-key-completeness` (inline) | แค็ตตาล็อก UI ทุกชุด (และเมื่อใช้ `--catalog=cli` แค็ตตาล็อก CLI ทุกชุด) มีชุดคีย์ตรงกับ `en.json` ทุกประการ; ในโหมด `pr` แต่ละแค็ตตาล็อกที่ PR แก้ไขจะถูกตรวจเทียบกับตัวเองที่ merge base | ใช่ (ทั้งสองโหมด)       |
| `check-translation-ratio`         | อัตราส่วนการแปลจริงต่อ locale (ค่าที่เหมือนภาษาอังกฤษ / placeholder / รายการที่ขาดหายไปซึ่งอยู่นอก allowlist) ต้องไม่เกิน `config/quality/i18n-translation-baseline.json` + slack          | ใช่ (เฉพาะโหมด release) |

ต้องใช้ `fetch-depth: 0` — gate ตรวจสอบ value-drift จะเปรียบเทียบ `en.json` กับ merge base

**สองโหมด (ตั้งแต่ 2026-11-13)** Feature PR จะเพิ่มหรือเขียนคีย์ใหม่ใน `en.json` (และ
`bin/cli/locales/en.json`) และจะไม่แก้ไข locale อื่น; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) จะล้มเหลวหาก feature PR
ทำเช่นนั้น Locale อื่นจะดำเนินการให้เสร็จครั้งเดียวต่อ release โดย `release:refresh-derived` ซึ่งเรียก
`syncUiKeys()` ใน `scripts/i18n/sync-ui-keys.mjs` (เพิ่มคีย์ที่ขาด ตัดคีย์ที่ถูกลบ ทำเครื่องหมาย
คำแปลของภาษาอังกฤษที่เขียนใหม่ด้วย `rewrittenSinceRef` แล้วจึงแปล) หรือโดย translation wave
gate ต่าง ๆ จะอ่านโหมดจาก `scripts/check/lib/gateMode.mjs`: ในโหมด `pr` (feature PR,
`merge_group`, `omni-queue/**`) gate ของโหมด release ข้างต้นจะพิมพ์ `SKIP reason=pr-mode` และจบการทำงานด้วย
0; ในโหมด `release` (release PR, การ push ไปยัง `main`, `workflow_dispatch`, การรันภายในเครื่อง)
gate เหล่านี้จะเข้มงวดเหมือนเดิม และใน release PR การตรวจสอบที่คำนึงถึง diff จะได้รับ
`BASE_REF=origin/main` ดังนั้นจึงตัดสินทุกคีย์ที่ cycle นี้เพิ่มหรือเขียนใหม่ สามารถดูผลตัดสินของ feature-PR
ภายในเครื่องได้ด้วย `--mode=pr`

PR ที่ยังคงแก้ไขแค็ตตาล็อก locale ในโหมด `pr` (translation wave, การ refresh ของ release, การแก้ไขเฉพาะการแปล)
จะไม่ถูกข้าม: `check-key-completeness` จะตรวจแค็ตตาล็อกแต่ละชุดที่ถูกแก้ไขเทียบกับแค็ตตาล็อกชุดเดียวกัน
ที่ merge base (`scripts/i18n/lib/touched-catalogs.mjs`) และจะล้มเหลวหากพบคีย์ที่แค็ตตาล็อกสูญหาย คีย์ที่
`en.json` ไม่มี คำแปลจริงที่เปลี่ยนเป็นเครื่องหมาย `__MISSING__:` หรือเปลี่ยนเป็นข้อความภาษาอังกฤษ
หรือค่าที่ไม่สามารถ interpolate placeholder/tag ของสตริงภาษาอังกฤษที่ PR ไม่ได้แก้ไขได้อีกต่อไป แค็ตตาล็อกที่เพิ่มใหม่ใน PR
ต้องมีชุดคีย์ทั้งหมดของ `en.json` ซึ่งครอบคลุมสิ่งที่ gate อัตราส่วนและ CLI-parity จะเห็นสำหรับแค็ตตาล็อกที่ PR แก้ไข

การทดสอบยูนิต locale-parity (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) ใช้โหมดเดียวกันผ่าน `tests/_helpers/localeParityMode.ts`: ในโหมด
`pr` จะข้ามการยืนยันความสอดคล้องของคีย์ และให้ release refresh รับผิดชอบความสอดคล้องของ placeholder
ของคีย์ที่ภาษาอังกฤษเปลี่ยนแปลงตั้งแต่ merge base (ทุกคีย์เมื่อ checkout แบบ shallow ของ job ทดสอบยูนิตไม่สามารถอ่านได้)
helper นี้คือการข้ามแบบมีเงื่อนไขตามโหมดที่ได้รับอนุญาตเพียงรายการเดียว:
`check:test-masking` นับ `.skip(` และ `{ skip: true }` แต่ไม่นับ
`{ skip: "<reason>" }` ที่ส่งคืนมา ดังนั้น `tests/unit/locale-parity-mode.test.ts` จึงตรึงรายการ
การทดสอบที่อนุญาตให้ใช้ helper นี้ — การเพิ่มรายการหนึ่งรายการถือเป็นการแก้ไขรายการที่ต้องผ่านการรีวิว

#### `check-ui-value-drift` — gate ตรวจสอบคำแปลเก่าค้าง

ตรวจจับ regression ด้าน i18n ประเภทหนึ่งที่ gate อื่นไม่สามารถมองเห็นได้ในเชิงโครงสร้าง: มีการเขียนค่าภาษาอังกฤษใหม่
แต่คำแปลที่สร้างจากภาษาอังกฤษ _ก่อนหน้า_ ยังคงค้างอยู่ ทำให้ผู้ใช้ที่ไม่ใช่ภาษาอังกฤษยังคงเห็นข้อความที่ใช้ถ้อยคำอย่างมั่นใจ
แต่ปัจจุบันไม่ถูกต้อง

ฟีเจอร์นี้ถูกนำไปใช้งานจริงแล้ว `oauthModal.googleOAuthWarning` ถูกเขียนใหม่เมื่อ helper สำหรับการเข้าสู่ระบบ
Antigravity ถูกเพิ่มเข้ามา (#5203); **39 จาก 43 locale** ยังคงมีข้อความบอกผู้ปฏิบัติงานให้
"คัดลอก URL ทั้งหมดแล้ววางด้านล่าง" — ซึ่งเป็นขั้นตอนที่ไม่สามารถดำเนินการให้เสร็จสิ้นสำหรับ provider นั้นได้ เรื่องนี้
ไม่ถูกสังเกตจนกระทั่ง #8463 เนื่องจาก:

- `sync-ui-keys` จะเติมเฉพาะคีย์ที่ **ไม่มีอยู่** เท่านั้น ไม่ใช่คีย์ที่ **เก่าแล้ว**;
- `check-ui-keys-coverage` นับการมีอยู่ของคีย์ ดังนั้นคำแปลเก่าจึงได้คะแนนว่าครอบคลุม;
- `check-translation-drift` ติดตามมิเรอร์เอกสาร `docs/i18n/<locale>/**.md` —
  ไม่เคยอ่าน `src/i18n/messages/*.json` เลย โดยทำงานใน job `docs-sync-strict`: เป็น advisory บน PR
  และเข้มงวดเมื่อ push และทำงาน nightly; translation wave จะ refresh มิเรอร์เหล่านี้ ไม่ใช่ feature PR

**รับรู้ความแตกต่าง ไม่อิง baseline** เปรียบเทียบ `en.json` ที่ merge base กับ working tree โดยสำหรับทุกคีย์ที่ค่าภาษาอังกฤษเปลี่ยนแปลง locale ใดก็ตามที่ยังมีคำแปลเดิมซึ่งไม่ได้ถูกแตะต้องจะถือว่าล้าสมัย วิธีนี้จงใจ **ตรึงหนี้เดิมที่มีอยู่** — diff ไม่สามารถบอกได้ว่าคำแปลเก่ามาจากภาษาอังกฤษเวอร์ชันใด ดังนั้น gate จะตรวจเฉพาะสิ่งที่การเปลี่ยนแปลงปัจจุบันแตะต้องเท่านั้น ทางเลือกอื่น (baseline แบบแฮชต่อคีย์) จะต้องใช้ไฟล์ที่สร้างขึ้นขนาดประมาณ 600 KB ซึ่งใหญ่กว่า baseline ที่มีอยู่ใหญ่ที่สุดถึง 3 เท่า และเปลี่ยนแปลงทุกครั้งที่มี i18n PR

มีสองวิธีที่จะทำให้ผ่าน:

1. อัปเดตคำแปลที่ได้รับผลกระทบ หรือ
2. ตั้งค่าเป็น `__MISSING__:<new english>` — จากนั้น runtime จะให้บริการภาษาอังกฤษที่แก้ไขแล้ว
   (`src/i18n/request.ts::deepMergeFallback`, #7258) และคิวคีย์ดังกล่าวไว้สำหรับการแปล

หาก **ความหมาย** ของสตริงเปลี่ยนแปลง ให้เลือก **เปลี่ยนชื่อคีย์**: คีย์ใหม่จะไม่สามารถสืบทอดคำแปลที่ล้าสมัยได้ นี่คือรูปแบบที่ #8463 ใช้

```bash
npm run i18n:check-value-drift          # แบบเข้มงวด (สิ่งที่ CI เรียกใช้)
npm run i18n:check-value-drift:warn     # รายงานเท่านั้น
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

ออกด้วยรหัส 0 พร้อม `SKIP reason=base-unresolved` เมื่อไม่สามารถอ่าน catalog ของ base ได้ (shallow
clone ที่ไม่มี base ref) โดยทำงานในลักษณะเดียวกับ `check-openapi-breaking` โหมด release เท่านั้น: feature PR
จะเขียนภาษาอังกฤษใหม่แล้วหยุดเพียงเท่านั้น ส่วนการรีเฟรชใน release จะทำเครื่องหมายคำแปลที่ถูกทิ้งไว้
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>` ซึ่งใช้ `findStaleTranslations` เดียวกัน)

### งาน: `i18n`

เมทริกซ์การตรวจสอบ i18n แบบเต็ม (หนึ่งงานต่อหนึ่ง locale) งานทั้งหมดเป็นเพียงคำแนะนำ

| สคริปต์                         | ตรวจสอบ                       | มีผลบล็อก                                                |
| ------------------------------- | ----------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | ความครบถ้วนของคำแปลต่อ locale | **เป็นคำแนะนำ** (`continue-on-error: true` ในงานทั้งหมด) |

### งาน: `pr-test-policy`

ทำงานเฉพาะบน pull request

| สคริปต์                | ตรวจสอบ                                                                                                                                      | มีผลบล็อก |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PR ที่เปลี่ยนโค้ด production ใน `src/`, `open-sse/`, `electron/` หรือ `bin/` ต้องมีหรืออัปเดตการทดสอบ (กฎเข้มงวดข้อ #8)                      | ใช่       |
| `check:test-masking`   | ไฟล์ทดสอบที่เปลี่ยนแปลงไม่ลดจำนวน assert สุทธิหรือเพิ่ม tautology `assert.ok(true)`                                                          | ใช่       |
| `check:pr-evidence`    | เนื้อหา PR อ้างอิงหลักฐานจากการทดสอบ/VPS สำหรับการเปลี่ยนแปลง (ทำให้กฎเข้มงวดข้อ #18 เป็นกลไกโดยค้นหาข้อความใน PR — เปราะบาง โปรดดู Backlog) | ใช่       |

### งาน: `test-vitest`

ทำงานหลัง `build` และบล็อกการ merge หากล้มเหลว

| ชุดทดสอบ         | ตรวจสอบ                                                            | มีผลบล็อก                                                                                                           |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | เซิร์ฟเวอร์ MCP (110 เครื่องมือ), autoCombo, cache — ตัวรัน vitest | ใช่                                                                                                                 |
| `test:vitest:ui` | การทดสอบคอมโพเนนต์ UI — ตัวรัน vitest                              | **มีผลบล็อก** — ความล้มเหลวที่มีอยู่ก่อนถูกยกเว้นอย่างชัดเจนใน `vitest.config.ts`; ความล้มเหลวใหม่จะทำให้งานล้มเหลว |

### งาน: `test-doc-pinned`

ทำงานบน pull request ที่ไม่มีโค้ดซึ่งเปลี่ยนเอกสารหรือ message catalog
(`code != 'true'` และ `docs == 'true'` หรือ `i18n == 'true'`) บล็อกการ merge หากล้มเหลว
(เงื่อนไขการรับเข้า `pr-without-code` ซึ่งสอดคล้องกับ `if` ของงาน)

PR ดังกล่าวจะข้ามงาน unit, Vitest และ integration แต่การทดสอบบางส่วนอ่านเอกสารหรือ
catalog ในรูปแบบไฟล์ (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`) จนถึงวันที่ 2026-11-28 การทดสอบเหล่านี้ทำงานเฉพาะในชุด omni-queue
ซึ่งทำให้ docs PR ที่ทำให้การทดสอบรายการใดรายการหนึ่งล้มเหลวทำให้ทั้งชุดเป็นสีแดง

| สคริปต์                                       | ทำอะไร                                                                                                                                         |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | แสดงรายการไฟล์ทดสอบที่ติดตามซึ่งระบุชื่อเอกสารหรือ catalog ที่เปลี่ยนแปลง หรือไดเรกทอรีที่มีสิ่งนั้นอยู่                                       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | เรียกใช้รายการดังกล่าวด้วยคำสั่งของ `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` และ `test:vitest:ui` ซึ่งอ่านจาก `package.json` |

ไฟล์ที่เปลี่ยนแปลงจะอ่านจาก merge commit ของ pull request โดยใช้ parent ตัวแรกเทียบกับ
merge (`git diff --name-only --no-renames HEAD^1 HEAD`): สิ่งที่ PR เปลี่ยนแปลงบน base
tip พร้อมทั้งสองพาธของการเปลี่ยนชื่อ งานนี้ไม่ระบุ SHA ของ event และไม่ fetch สิ่งใด และจะล้มเหลว
หาก checkout ไม่ใช่ merge แบบสอง parent

การทดสอบจะระบุไฟล์ด้วย literal ของพาธ, ด้วย import (แบบ relative หรือผ่าน alias `@/` และ
`@omniroute/open-sse/`) หรือด้วย template ที่มี interpolation ซึ่งไดเรกทอรีแบบคงที่ของ template จะถูกนับ
(`docs/i18n/${locale}/...` ระบุชื่อ `docs/i18n`) ระบบจะติดตาม helper หนึ่งระดับ: โมดูลที่ไม่ใช่ไฟล์ทดสอบภายใต้
`tests/` หรือ `scripts/` ซึ่งระบุชื่อไฟล์ที่เปลี่ยนแปลง จะ pin การทดสอบทุกไฟล์ที่ import โมดูลนั้นหรือระบุพาธของมัน
การคัดเลือกจะเลือกทำการทดสอบโดยเผื่อไว้ก่อน ไฟล์ที่ไม่มีชุดทดสอบใดของงานนี้รวบรวมได้ (เช่น e2e spec หรือ
การทดสอบของ sub-package) จะแสดงอยู่ในสรุปงานและจะไม่ถูกรัน

การเลือกที่ว่างเปล่าจะจบงานก่อนการติดตั้งใด ๆ เมื่อมีโค้ดอยู่ใน diff งานจะข้าม: งาน unit, Vitest และ integration จะรันทดสอบทุกชุด

สิ่งที่การเลือกยังมองไม่เห็น และจึงยังคงรันเฉพาะในชุดแบตช์:

- เอกสารที่เข้าถึงผ่านโมดูลตัวช่วยตั้งแต่สองโมดูลขึ้นไป (ตัวช่วยของตัวช่วย);
- เอกสารที่อ่านโดยสคริปต์ที่การทดสอบเรียกใช้โดยไม่ได้ระบุพาธของสคริปต์เป็นค่าลิเทอรัล หรือโดยโมดูลภายใต้ `src/` หรือ `open-sse/` ที่การทดสอบนำเข้า

### เวิร์กโฟลว์รายคืน (ทำงานตามกำหนดเวลา, ให้คำแนะนำ)

เวิร์กโฟลว์เหล่านี้ทำงานตามกำหนดเวลา cron (และ `workflow_dispatch`) และไม่ทำงานบน PR ทั้งหมดเป็นการให้คำแนะนำ

| เวิร์กโฟลว์            | ตรวจสอบ                                                                                                                                                                | การบล็อก       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | การทดสอบพร็อพเพอร์ตีด้วย fast-check โดยใช้ seed แบบสุ่ม + จำนวนรอบการทำงานสูง                                                                                          | **ให้คำแนะนำ** |
| `nightly-resilience`   | เกณฑ์การเติบโตของ heap, การฉีดข้อผิดพลาดแบบ chaos, การทดสอบโหลด/ความทนทานด้วย k6                                                                                       | **ให้คำแนะนำ** |
| `nightly-llm-security` | การป้องกันการฉีดของ promptfoo (โหมด block) + โพรบของ garak (ข้ามเมื่อไม่มี provider secret)                                                                            | **ให้คำแนะนำ** |
| `nightly-schemathesis` | การทำ fuzzing สัญญา OpenAPI (schemathesis) กับ OmniRoute ที่ทำงานอยู่โดยใช้ `docs/openapi.yaml` — ตรวจพบการละเมิดสเปก / ข้อผิดพลาด 500 ที่ไม่ได้จัดการ (ระยะที่ 8 B.4) | **ให้คำแนะนำ** |
| `nightly-mutation`     | คะแนนการทดสอบ mutation ของ Stryker ใน lane การทดสอบ unit แบบเร็ว — mutant ที่รอดจะแสดงให้เห็น assert ที่อ่อนแอ                                                         | **ให้คำแนะนำ** |
| `nightly-compat`       | เมทริกซ์ความเข้ากันได้ของ engine ของ Node ในช่วง `engines.node` ที่รองรับ                                                                                              | **ให้คำแนะนำ** |

ค่าฐานประสิทธิภาพ (heap, TTFB, เวลา build) จะถูกบันทึกไว้ ไม่ได้ใช้เป็นเกณฑ์กั้น: ดู [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`)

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

`workflow_dispatch` ทำงาน การกวาดสีเขียวแบบ release และงาน headroom ทุกคืนไม่มีฐาน PR และเก็บการเปรียบเทียบแบบสัมบูรณ์ (ทั่วโลก) ความครอบคลุม การทำซ้ำ และการครอบคลุมประเภทยังคงอยู่ในระดับโลกในขณะนี้ (เครื่องมือของพวกเขาไม่ได้สร้างความแตกต่างต่อไฟล์ในราคาถูก) ผู้สมัคร — สำหรับการปฏิบัติแบบเดียวกัน

**ปิดเฟสที่ v4.0 (LTS = แน่นกว่าเดิม ไม่ใช่ "กลับสู่ภาวะปกติ")**

1. ในเคล็ดลับ `release/v4.0.0` ล้วนๆ: `npm run quality:headroom --json` สำหรับบันทึก จากนั้น `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update` `--update` — ของประตูตรวจสอบแต่ละประเภทแต่ละบรรทัดพื้นฐานจะลดลงเป็นค่าที่วัดได้
2. ลบ `_policy` ออกจาก `quality-baseline.json` (ติดตั้งอาวุธ `--require-tighten` และการธนาคารทุกคืน) กู้คืน `THRESHOLD = 36` (หรือสูงกว่า) ใน `check-openapi-coverage.mjs`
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
