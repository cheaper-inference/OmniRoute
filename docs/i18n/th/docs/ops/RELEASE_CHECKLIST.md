# Release Checklist (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ขั้นตอนการเปิดตัวที่คล่องตัวซึ่งใช้ประโยชน์จากทักษะรหัส Claude สำหรับระบบอัตโนมัติ
>
> **ให้ queue/branch เป็นสีเขียวระหว่างการเปิดตัว:** ดู [RELEASE_GREEN.md](./RELEASE_GREEN.md) ( ครอบครัว `/green-prs` + `npm run check:release-green` + `/babysit` + ทุกคืน) ใช้งาน — นี้เป็นระยะและโดยเฉพาะอย่างยิ่ง** ก่อน** รายการตรวจสอบนี้ — ทำให้การเปิดตัว PR เป็นสีเขียว

## สรุปสั้น ๆ

```bash
# 1. เพิ่มเวอร์ชัน + สร้าง CHANGELOG (ทักษะ)
/version-bump-cc patch    # หรือ minor/major

# 2. เรียกใช้ด่านตรวจสอบคุณภาพภายในเครื่อง
npm run check              # lint + การทดสอบ
npm run test:coverage      # ด่านตรวจสอบความครอบคลุมทั้งหมด (60/60/60/60)

# 3. บิลด์และทดสอบเบื้องต้น
npm run build
npm run test:e2e           # ไม่บังคับ แต่แนะนำ

# 4. สร้างรีลีส (ทักษะ)
/generate-release-cc

# 5. นำขึ้นใช้งาน (ทักษะ)
/deploy-vps-both-cc        # หรือ akamai-cc / local-cc

# 6. เก็บหลักฐานการเผยแพร่ (ทักษะ)
/capture-release-evidences-cc
```

## npm Trusted Publishing (ค่าเริ่มต้นตั้งแต่ v3.8.51) — จัดทำตามคำขอ เป็นทางเลือกโดยตรง

`npm-publish.yml` เผยแพร่ผ่าน** สำนักพิมพ์ที่เชื่อถือได้ NPM (OIDC)** โดยค่าเริ่มต้น: งาน `stage-npm` (โฮสต์โดย github) แลกเปลี่ยน id-token ของ GitHub สำหรับข้อมูลรับรอง npm ที่มีอายุสั้นสำหรับการรันนั้น — ไม่มีโทเค็น npm ที่มีอายุยาวนานในความลับของพื้นที่เก็บข้อมูล ไม่มีพรอมต์ 2FA และแนบแหล่งที่มา นั่นคือการเลี่ยงการคว่ำบาตร npm ในขณะนี้ซึ่งโทเค็นที่ข้าม 2FA กำลังจะถูกยกเลิก โดยจะคืนค่าโฟลว์อัตโนมัติเต็มรูปแบบที่โปรเจ็กต์มีสูงถึง v3.8.48 ในขณะที่ยังคงรับประกัน WS1.3 (โทเค็นที่รั่วไหลไม่สามารถเผยแพร่เพียงอย่างเดียว — ได้ เนื่องจากไม่มีโทเค็น)

**การตั้งค่าครั้งเดียว (เจ้าของ):** npmjs.com แพ็คเกจ → `omniroute` การตั้งค่า → → ผู้เผยแพร่ที่เชื่อถือได้_ → GitHub: เจ้าของ `diegosouzapw`, repo `OmniRoute`, เวิร์กโฟลว์ `npm-publish.yml` (สภาพแวดล้อม: ไม่มี) ขั้นตอนอัตโนมัติจะล้มเหลวด้วย `ENEEDAUTH`: re-dispatch ด้วย `publish_mode=staged` (ด้านล่าง) หรือ `direct` จนกว่าจะมีอยู่

**จำเป็นก่อนทุกแท็ก:** ส่ง `npm-publish.yml` ด้วย `dry_run=true` ในการคอมมิตขั้นสุดท้าย สร้าง แพ็ค บูท และติดตั้ง tarball ในลักษณะเดียวกับที่เผยแพร่ โดยไม่ต้องเผยแพร่ สรุปการรันจะบันทึก SHA-256

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **สีเขียว** หมายถึง `publish` และทุกขาของ `validate-npm-install` สำเร็จ และงานการเผยแพร่ถูกข้ามไป
- **สีแดง** แปลว่าไม่มีแท็ก: แก้ไขสาขาที่ปล่อยและซ้อมหัวหน้าใหม่
- ซ้อมอีกครั้งเมื่อไฟล์ที่จัดส่งมีการเปลี่ยนแปลงนับตั้งแต่การซ้อม หรือเมื่อไฟล์นั้นเก่ากว่า 24 ชั่วโมง: `npm install` จะแก้ไขช่วงการขึ้นต่อกันในวันที่ไฟล์นั้นทำงาน
- แท็กดำเนินการเป็น `main` วิ่ง `git fetch origin main`. หาก `git diff --name-only <rehearsed commit> origin/main` แสดงรายการไฟล์ที่จัดส่ง ให้ซ้อม `main` ด้วย (`--ref main`)

### การเผยแพร่ตามขั้นตอน (ตามคำขอ — `publish_mode=staged`)

เวิร์กโฟลว์การเผยแพร่ npm จะไม่เผยแพร่โดยตรงอีกต่อไป: มันจะบู๊ต tarball ที่อัดแน่น (`check:pack-boot`) จากนั้นรัน `npm stage publish` — ไบต์ที่แน่นอนจะจอดอยู่ในรีจิสทรี** ไม่สามารถติดตั้งได้** จนกว่าเจ้าของจะอนุมัติ ประตู 2FA ของมนุษย์ย้ายไปที่ AFTER หลักฐาน ไม่ใช่ก่อนหน้านั้น

**ขั้นตอนของเจ้าของหลังจากขั้นตอนการทำงานเป็นสีเขียว:**

1. `npm stage list omniroute` — ค้นหารหัสขั้นตอน (พิมพ์ไว้ในสรุปเวิร์กโฟลว์ด้วย)
2. ตรวจสอบไบต์ที่จัดฉาก (แนะนำ): `npm stage download <id>` จากนั้นติดตั้ง tarball ที่ดาวน์โหลดมาลงในคำนำหน้าชั่วคราวแล้วบูตมัน (`npm run check:pack-boot` จะทำให้แพ็กเดียวกันโดยอัตโนมัติ→ install → boot verdict ใน CI)
3. `npm stage approve <id>` — พรอมต์ 2FA IS เผยแพร่ `npm stage reject <id>` ทิ้ง
4. หลังการเผยแพร่สุทธิ: ตัวตรวจสอบหลังการเผยแพร่ (WS1.4 ของแผน v3.8.49) จะติดตั้งเวอร์ชันที่เผยแพร่จากการลงทะเบียนสาธารณะในคอนเทนเนอร์ที่สะอาดและบูตมัน

**ทางเลือกฉุกเฉิน:** `workflow_dispatch` ด้วย `publish_mode=direct` จะกู้คืน `npm publish` แบบเดิมทันที (ใช้เฉพาะในกรณีที่การจัดเตรียมตัวเองทำงานผิดปกติ บันทึกสาเหตุ)

**การชุบแข็งครั้งเดียว (เจ้าของ npmjs.com):** กำหนดค่าผู้เผยแพร่ที่เชื่อถือได้สำหรับ `omniroute` ในโหมดเฉพาะขั้นตอน ดังนั้นโทเค็นที่มีอายุการใช้งานยาวนานที่รั่วไหลจะไม่สามารถ `npm publish` โดยตรงจากทุกที่ — CI สามารถแสดงได้เท่านั้น เฉพาะรุ่น 2FA ของเจ้าของเท่านั้น

**Playbook สิ่งประดิษฐ์ที่เสียหาย (ไม่เปลี่ยนแปลง):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` เป็นตัวสะท้อนเริ่มต้น (นาที ย้อนกลับได้); `npm unpublish` ภายในหน้าต่าง 72h/no-dependents เท่านั้นและไม่เคยเป็นการเคลื่อนไหวครั้งแรก Docker: อย่าเขียนแท็กเวอร์ชันใหม่ — rollback กำลังเปลี่ยน `latest` ไปที่สรุปย่อยที่ดีครั้งล่าสุด

**Docker Hub `latest` (จำเป็นสำหรับการเผยแพร่ SemVer ที่เสถียรทุกรายการ):** เวิร์กโฟลว์ `docker-publish` ต้องติดแท็ก** ทั้งคู่** `X.Y.Z` และเมื่อ `should-promote-latest.sh` เห็นด้วย นี่คือความเสถียรสูงสุด SemVer, `:latest` ด้วย** ย่อยเดียวกัน** . หลังเลิกงาน: Hub `latest` digest เท่ากับ SemVer digest ใหม่และ `last_updated` ถูกย้าย อย่าทิ้ง `:latest` ไว้บนบิลด์เก่า ในขณะที่บันทึกประจำรุ่นพูดถึงการแก้ไขที่มีอยู่บน git เท่านั้น เขียนการเริ่มต้นอย่างรวดเร็วใช้ `:latest`; GitOps ควรปักหมุด `X.Y.Z` ต่อไป ดู [ช่องทางการเผยแพร่Docker](../guides/DOCKER_GUIDE.md#release-channels) และ #10317

**พื้นที่เก็บข้อมูลองค์กร Docker Hub (`cheaperinference/omniroute`):** Docker Hub ไม่สามารถย้ายที่เก็บระหว่างเนมสเปซได้ ดังนั้น `diegosouzapw/omniroute` จะเก็บประวัติการดึงและทุกรีลีส และงาน `mirror-org-dockerhub` ของ `docker-publish` จะคัดลอกแต่ละเวอร์ชันที่เผยแพร่ (และ `:latest` เมื่อเลื่อนระดับ) จาก `ghcr.io/cheaper-inference/omniroute` ไปยังที่เก็บขององค์กร ต้องการความลับ `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` หากไม่มีงานเหล่านั้น งานยังคงเป็นสีเขียวโดยมีคำเตือน " ข้ามกระจก Docker Hub org" และรีจิสทรีอื่นๆ จะเผยแพร่ตามปกติ หากต้องการเผยแพร่เวอร์ชันที่เผยแพร่ในภายหลัง ให้เรียกใช้** การดำเนินการ → Mirror อิมเมจ Docker ไปยัง Docker Hub org → Run เวิร์กโฟลว์** ด้วย `version=X.Y.Z` (และ `promote_latest` สำหรับเวอร์ชันเสถียรสูงสุด): จะคัดลอกรูปภาพที่มีอยู่ ไม่มีการสร้างใหม่ ภาพรวม Docker Hub ของที่เก็บนั้นได้รับการตั้งค่าด้วยตนเอง: API ที่แก้ไขจะปฏิเสธโทเค็นการเข้าถึงองค์กร วางเนื้อหาของ `deploy/dockerhub/README.md` ซึ่งเป็นไฟล์เดียวกับที่เวิร์กโฟลว์การเผยแพร่ส่งไปที่ `diegosouzapw/omniroute`

ขั้นตอนการทำงานเดียวกันยังคัดลอกทุกรีลีสไปยังแพ็คเกจ GHCR ดั้งเดิม `ghcr.io/diegosouzapw/omniroute` จนถึง 30-06-2027 ดังนั้นการติดตั้งยังคงถูกปักหมุดไว้เพื่อให้อัปเดตอยู่เสมอ ดัชนีมีคำอธิบาย "moved to `ghcr.io/cheaper-inference/omniroute`" มันต้องการความลับ `GHCR_LEGACY_TOKEN` (โทเค็นการเข้าถึงส่วนบุคคลแบบคลาสสิกของ `diegosouzapw` ด้วย `write:packages`); หากไม่มีงานนั้นก็จะข้ามไปโดยมีคำเตือน "Legacy GHCR มิเรอร์ข้าม"

### ภาพผู้สมัครสำหรับการเปิดตัวแบบแช่แข็ง

`docker-publish` ข้ามการพุชไปยังสาขา release เมื่อหยุดเป็นสาขาเริ่มต้นแล้ว ก่อนที่จะติดแท็ก ให้รันด้วยตนเอง** รูปภาพผู้สมัคร Docker** โดยที่ `ref` ตั้งค่าเป็นสาขาที่ปล่อยแช่แข็งหรือกระทำการแบบเต็ม SHA เวิร์กโฟลว์จะสร้างอิมเมจ ทดสอบควันเข้าสู่ระบบและพาสคีย์ และตามค่าเริ่มต้นจะคงอิมเมจไว้เป็นอาร์ติแฟกต์ที่ทำงาน 3 วันโดยไม่ต้องเผยแพร่

### ภาพตลาด DigitalOcean

เมื่อเวิร์กโฟลว์ถึงสาขาเริ่มต้น [เวิร์กโฟลว์รูปภาพ DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) ก็สามารถดำเนินการได้สำเร็จ** เผยแพร่ไปยัง Docker Hub** เรียกใช้แท็กที่เสถียร ตัวแปรที่เก็บ `DO_MARKETPLACE_AUTO` มีค่าเริ่มต้นเป็นการจัดส่งแบบแมนนวลเฉพาะเมื่อไม่ได้ตั้งค่าหรือ `off` ใช้ `build` สำหรับสแน็ปช็อตและการทดสอบควัน HTTPS หรือ `submit` เพื่อส่งสแน็ปช็อตที่ทดสอบเพื่อตรวจสอบด้วย รันเวอร์ชันข้ามอัตโนมัติด้วยสแน็ปช็อตที่มีอยู่

จัดส่งด้วยตนเองพร้อมกับเวอร์ชันที่วางจำหน่ายเพื่อสร้างใหม่ ค่าเริ่มต้นของ `submit=false` บิลด์และการทดสอบควัน `submit=true` ก็ส่งเช่นกัน ทริกเกอร์ทั้งสองต้องการไดเจสต์ที่ตรงกันสำหรับแท็ก release และ `cheaperinference/omniroute:latest` ดู [ชุดรูปภาพ](../../deploy/digitalocean/README.md) สำหรับข้อมูลรับรองและการยืนยันรายการ

## ช่องทางด่วนสำหรับ Hotfix (ป้ายกำกับ `hotfix`)

PR ที่ติดป้ายกำกับ `hotfix` จะข้ามเมทริกซ์ CI ขนาดใหญ่ (E2E แบบ 9 ชาร์ด, coverage ratchet,
quality-gate, quality-extended) และคงเฉพาะเกตที่รวดเร็วและให้สัญญาณชัดเจน ได้แก่ build,
ชาร์ดของ unit, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
และการทดสอบ boot-smoke จาก tarball (`check:pack-boot`) เป้าหมาย: ผ่านภายใน ≤15 นาที แทนที่จะใช้เวลาประมาณ ~33 นาที

**นโยบายการเข้าใช้ — ต้องครบทั้งสี่ข้อ (อิงรูปแบบช่องทางฉุกเฉินของ Chromium/VS Code/Node):**

1. **ความรุนแรง**: ระบบ production ใช้งานไม่ได้ — อาร์ติแฟกต์ที่เผยแพร่แล้วแครชขณะบูต /
   เป็นการแก้ไขด้านความปลอดภัย / ผู้ใช้รีลีสทุกรายได้รับผลกระทบ "สำคัญ" ไม่ได้แปลว่า "ใช้งานไม่ได้"
2. **อำนาจอนุมัติ**: มีเพียงเจ้าของ repository เท่านั้นที่ติดป้ายกำกับ `hotfix` ป้ายกำกับนี้ถือเป็น
   การอนุมัติ — ห้ามเปิดใช้เองบน campaign PR
3. **หลักฐาน**: เนื้อหา PR ต้องลิงก์ไปยังการรันชุดใหญ่ครั้งก่อนที่ผ่านทั้งหมด (ชุดที่งานซึ่งถูกข้าม
   จะตรวจสอบซ้ำ) รวมถึงการทดสอบของการแก้ไขนี้เองที่แสดงผลล้มเหลวก่อนแล้วจึงผ่าน
4. **ขอบเขต**: ใช้สำหรับ cherry-pick เท่านั้น — เฉพาะการแก้ไขขั้นต่ำ ห้าม refactor และห้ามพ่วงการเปลี่ยนแปลงอื่น

ส่วน coverage/ratchet ที่ถูกข้ามจะได้รับการตรวจสอบซ้ำในการรันเต็มรูปแบบครั้งถัดไปบน
release branch (คงสถานะผ่านของรีลีสอย่างต่อเนื่อง) — ช่องทางนี้ข้ามเพียงการรอ ไม่เคยข้ามการตรวจสอบ
diff ที่เปลี่ยนเฉพาะการทดสอบ (ไฟล์ทั้งหมดอยู่ภายใต้ `tests/` และไม่มีไฟล์ใดอยู่ภายใต้ `tests/e2e/`) จะข้ามเมทริกซ์ E2E
โดยอัตโนมัติ โดยไม่ต้องใช้ป้ายกำกับใดๆ

## รายการตรวจสอบโดยละเอียด

### ก่อนเผยแพร่

- [ ] PRs ทั้งหมดที่กำหนดเป้าหมายไปยังรุ่นนี้จะถูกรวมเข้ากับ `release/vX.Y.0`
- [ ] รายการ Linear/issue ที่เปิดอยู่ทั้งหมดสำหรับเวอร์ชันนี้ถูกปิดหรือผลักดันไปยังเหตุการณ์สำคัญถัดไป
- [ ] CI green บนสาขา `release/vX.Y.0`
- [ ] ไม่มีเครื่องหมาย `TODO(release)` ในรหัส: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` อิมเมจฐานเป็นปัจจุบัน (ปัจจุบัน `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### เวอร์ชันและบันทึกการเปลี่ยนแปลง

- [ ] เรียกใช้ `/version-bump-cc <patch|minor|major>` (ทักษะ Claude Code )
  - กระแทก `package.json`, `electron/package.json`
  - สร้าง `CHANGELOG.md` ใหม่จากคอมมิตตั้งแต่แท็กสุดท้าย
  - อัพเดตป้าย README.md
- [ ] ตรวจสอบ CHANGELOG.md ด้วยตนเองและล้างข้อความคอมมิตหากจำเป็น
- [ ] ตรวจสอบให้แน่ใจว่าส่วน semver ล่าสุดใน `CHANGELOG.md` เท่ากับเวอร์ชัน `package.json`
- [ ] ให้ `## [Unreleased]` เป็นส่วนบันทึกการเปลี่ยนแปลงแรกสำหรับงานที่กำลังจะมาถึง
- [ ] อัปเดต `docs/openapi.yaml` → `info.version` ต้องเท่ากับเวอร์ชัน `package.json`

### คุณภาพของรหัส

- [ ] ข้อผิดพลาด `npm run lint` — 0 (มีคำเตือนอยู่แล้ว)
- [ ] `npm run typecheck:core` — สะอาด
- [ ] `npm run typecheck:noimplicit:core` — สะอาด (เข้มงวด)
- [ ] `npm run check:cycles:ratchet` — ภายในเพดาน `metrics.cycles` ที่แช่แข็ง ( `check:cycles` เปลือยออก 1 ในทุกรอบ #15281)
- [ ] `npm run check:any-budget:t11` — ภายในงบประมาณ
- [ ] `npm run check:route-validation:t06` — สะอาด
- [ ] `npm run check:node-runtime` — รองรับ runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, ต่อ `SUPPORTED_NODE_RANGE` ใน `src/shared/utils/nodeRuntimeSupport.ts`; สอดคล้องกับ `package.json` `engines`)

### การทดสอบ

- [ ] `npm run test:unit` — ผ่าน
- [ ] `npm run test:vitest` — ผ่าน (เซิร์ฟเวอร์MCP, autoCombo, แคช)
- [ ] `npm run test:coverage` ประตู — 60/60/60/60 พอใจ (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (หากมีการเปลี่ยนแปลง ให้แตะ DB / handlers)
- [ ] `npm run test:combo:matrix` — pass (เมทริกซ์กลยุทธ์คำสั่งผสม: พิสูจน์การตัดสินใจเลือกกลยุทธ์การกำหนดเส้นทางสาธารณะทั้ง 22 รายการอย่างมีการกำหนด; ทำงานเมื่อแตะการกำหนดเส้นทางคำสั่งผสม การแก้ไขกลยุทธ์ หรือตรรกะทางเลือก)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (ควันต้นน้ำจริงที่มีรั้วรอบขอบชิด; แหล่งที่มาของสแน็ปช็อต DB แบบอ่านอย่างเดียวจาก VPS `root@192.168.0.15`; เข้าถึงผู้ให้บริการจริง, เครดิตค่าใช้จ่าย; ไม่เคยทำงานใน CI; ข้ามอย่างหมดจดโดยไม่มีเกต)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: สถานการณ์ 7 HTTP กับเซิร์ฟเวอร์ `.15` แบบสดผ่านโหนดธรรมดา ESM; ต้องใช้ `ssh root@192.168.0.15`; creates/deletes เฉพาะคอมโบ `__live_test__*` เท่านั้น เข้าถึงผู้ให้บริการจริง; ไม่เคยทำงานใน CI)
- [ ] `npm run test:e2e` — ผ่าน (การเปลี่ยนแปลง UI )
- [ ] `npm run test:protocols:e2e` — ผ่าน (การเปลี่ยนแปลง MCP/A2A )
- [ ] `npm run test:ecosystem` — ผ่าน

### ตะขอ (ผ่านการตรวจสอบฮัสกี้)

Husky hooks อยู่ใน `.husky/` และทำงานโดยอัตโนมัติในการดำเนินการ git

- **กระทำล่วงหน้า:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **ดันล่วงหน้า:** ประตูกำหนดอย่างรวดเร็ว — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (เปิดใช้งาน 2026-06-13) จงใจแยก `test:unit` (ช้า ครอบคลุมโดยงาน CI `test-unit` )
  - รัน `npm run test:unit` ด้วยตนเองก่อนที่จะพุชสาขาการเผยแพร่

หาก hook ล้มเหลว: แก้ไขปัญหาที่เกิดขึ้น อย่าเลี่ยงผ่าน `--no-verify`

### ข้อตกลงทั่วไป

คอมมิตแบบ release-bound ทั้งหมดจะต้องเป็นไปตามรูปแบบ `type(scope): subject`

**ประเภทที่ถูกต้อง:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**ขอบเขตที่ถูกต้อง:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

การเปลี่ยนแปลงที่ไม่สมบูรณ์: เพิ่มส่วนท้ายของ `BREAKING CHANGE:` หรือ `!` หลังขอบเขต (เช่น `feat(api)!: drop /v0`)

### เอกสารประกอบ

- [ ] `npm run check:docs-sync` pass (ทำงานอัตโนมัติโดยการคอมมิตล่วงหน้า)
- [ ] `npm run check:docs-all` ผ่านไป คำแนะนำ `check:deprecated-versions` จะระบุเวอร์ชันที่มีการระบุแหล่งที่มาของ OmniRoute (3.6.x และเก่ากว่า) อย่างชัดเจน และไม่สนใจวันที่
- [ ] `npm run check:env-doc-sync` ออกจาก 0 รหัส — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` สัญญา env ยังคงเหมือนเดิม
- [ ] `npm run check:doc-links` ออกจาก 0 — ไม่มีการอ้างอิง markdown ภายในที่เสียหายหลังจากการปรับโครงสร้างใหม่
- [ ] `docs/architecture/ARCHITECTURE.md` ได้รับการตรวจสอบแล้วสำหรับ storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` ได้รับการตรวจสอบสำหรับ env var และดริฟท์การปฏิบัติงาน
- [ ] หาก `.env.example` เปลี่ยนไป: อัปเดต `docs/reference/ENVIRONMENT.md` แล้ว
- [ ] หากคุณสมบัติใหม่มี UI: `docs/guides/USER_GUIDE.md` กล่าวถึง
- [ ] หากฟีเจอร์ใหม่มี API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` อัปเดตแล้ว
- [ ] หากคุณลักษณะใหม่เป็นโมดูล: มี `docs/<MODULE>.md` เฉพาะอยู่
- [ ] หากทำลายการเปลี่ยนแปลง: `docs/guides/TROUBLESHOOTING.md` มีบันทึกการย้ายข้อมูล

### i18n

- [ ] `npm run i18n:check` ออกจากสถานะการแปล 0 — (`.i18n-state.json`) โดยซิงค์กับเอกสารต้นฉบับ (ไม่มีแหล่งที่มาแบบลอยในโหมดเข้มงวด คำแนะนำในโหมดเตือนนั้นยอมรับได้สำหรับการปรับแต่งเอกสารในนาทีสุดท้าย แต่ควรเป็น 0 ก่อนที่จะติดแท็ก)
- [ ] `npm run i18n:check-ui-coverage` ออกจาก 0 — ทุก ๆ UI locale ที่หรือสูงกว่าพื้นที่ครอบคลุม 80%
- [ ] `npm run i18n:sync-ui:dry` รายงานคีย์ที่หายไป 0 คีย์ในทุกสถานที่เป้าหมาย 66 แห่ง (ทุกสถานที่ยกเว้นแหล่งที่มา `en` )
- [ ] หากเอกสารภาษาอังกฤษต้นฉบับมีการเปลี่ยนแปลง ให้รัน `npm run i18n:run` (ต้องใช้ `OMNIROUTE_TRANSLATION_API_KEY` ใน `.env`) ก่อนที่จะแท็ก
- [ ] การสนับสนุนการแปลสามารถเลื่อนออกไปเป็นรุ่นถัดไปได้หากเป็นผู้เยาว์ (ติดตามใน CHANGELOG)

### การย้ายฐานข้อมูล

- [ ] หาก `src/lib/db/migrations/` มีไฟล์ใหม่:
  - [ ] การโยกย้ายแต่ละครั้งเป็นแบบ idempotent (`CREATE TABLE IF NOT EXISTS` ฯลฯ )
  - [ ] การโยกย้ายรวมอยู่ในธุรกรรม
  - [ ] เรียงลำดับเลขให้ถูกต้อง (ไม่มีช่องว่างตามลำดับ)
- [ ] ทดสอบการติดตั้งใหม่: ลบ `~/.omniroute/omniroute.db` และรัน `npm run dev`
- [ ] ทดสอบการติดตั้งที่มีอยู่: สำรองข้อมูล DB เรียกใช้การย้ายข้อมูล ตรวจสอบสคีมา
- [ ] ไฟล์WAL (`-wal`, `-shm`) ได้รับการจัดการอย่างถูกต้องหากการย้ายข้อมูลเขียนตารางใหม่

### แคตตาล็อกผู้ให้บริการ (ผ่านการตรวจสอบ Zod)

- [ ] สคีมา `src/shared/constants/providers.ts` Zod ใช้ได้ในเวลาโหลด
  - [ ] ผู้ให้บริการทั้งหมดมีช่องที่ต้องกรอก (`id`, `label`, `kind` ฯลฯ)
  - [ ] `freeNote` มีไว้สำหรับผู้ให้บริการฟรีรายใหม่
  - [ ] ผู้ให้บริการ OAuth ได้ลงทะเบียน `oauthConfig` ใน `src/lib/oauth/constants/oauth.ts` แล้ว
- [ ] หากเพิ่มผู้ให้บริการใหม่: ผู้ดำเนินการที่เกี่ยวข้องใน `open-sse/executors/`
- [ ] หากไม่ใช่รูปแบบ OpenAI: ตัวแปลใน `open-sse/translator/`
- [ ] รุ่นที่ลงทะเบียนใน `open-sse/config/providerRegistry.ts`
- [ ] การทดสอบหน่วยใน `tests/unit/` ครอบคลุมการจำแนกประเภทและการกำหนดเส้นทางของผู้ให้บริการ

### เดสก์ท็อป (Electron)

หาก `electron/` เปลี่ยนไป:

- [ ] `npm run electron:smoke:packaged` ผ่านไป
- [ ] บิลด์ที่ทดสอบอย่างน้อยหนึ่งรายการของ `:win`, `:mac`, `:linux`
- [ ] ใบรับรองการลงนามรหัสไม่หมดอายุ (หากลงนาม)
- [ ] เวอร์ชัน `electron/package.json` ตรงกับรูท `package.json`
- [ ] ตัวชี้ช่องอัปเดตอัตโนมัติอัปเดตหากปล่อยเป็น `stable`

### สร้างเค้าโครง

พื้นที่เก็บข้อมูลใช้ไดเร็กทอรีเอาต์พุตที่แตกต่างกันสามไดเร็กทอรี — ไม่เคยปะปนกัน:

| ไดเรกทอรี  | วัตถุประสงค์                                       | ติดตาม?          |
| --------- | ----------------------------------------------- | --------------- |
| `src/`    | แหล่งที่มาของแอปพลิเคชัน (TypeScript / TSX)          | ใช่              |
| `.build/` | สร้างตัวกลาง — เอาต์พุต `next build` (`distDir`)    | ไม่ (gitignored) |
| `dist/`   | มัด npm ที่จัดส่งได้ — ประกอบโดย `assembleStandalone` | ไม่ (gitignored) |

> **หมายเหตุผู้ประกอบการ:** ไดเร็กทอรีรูปภาพ VPS ระยะไกลยังคงอยู่ `/usr/lib/node_modules/omniroute/app/` เท่านั้น** ใน repo** ย้ายเอาต์พุตบิลด์แล้ว (`app/` → `dist/`) การปรับใช้ทักษะ rsync เนื้อหา `dist/` ใน `app/` dir — ระยะไกล ไม่จำเป็นต้องเปลี่ยนเส้นทาง VPS

**โฟลว์บิวด์เดียว:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

ทำ NOT รัน `npm run build` ตามด้วย `npm run build:cli` แยกต่างหากสำหรับการปรับใช้ — ใช้ `npm run build:release` ซึ่งสร้าง + sentinel ที่สร้างใหม่ทั้งหมดในคำสั่งเดียว

### การตรวจสอบสิ่งประดิษฐ์

- [ ] `npm run build:release` สำเร็จและ `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` หรือสารตกค้างในท้องถิ่นอื่น ๆ
- [ ] `dist/server.js` มีอยู่หลังจากบิลด์
- [ ] แพ็คเกจรันไทม์แบบโลคอลเสริม: `npm run dev:candidate -- validate` หลังจาก `npm run dev:candidate -- build` บูท tarball ที่อัดแน่นบน `DATA_DIR` ที่แยกออกมา และตรวจสอบ `/api/health` + `/v1/models` (ดู [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### การแท็กและการเปิดตัว

- [ ] ก่อนที่จะรวม release PR: ทุกขาของ** การตรวจสอบการติดตั้ง Docker** ประสบความสำเร็จบนหัวของมัน การปิด PR จะยกเลิกการรันที่ยังคงอยู่ในคิวหรือกำลังดำเนินการอยู่
- [ ] ก่อนแท็ก: การซ้อม `npm-publish.yml` (`dry_run=true`) จะเป็นสีเขียวสำหรับการคอมมิตแท็ก ( [รายละเอียด](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] ในส่วนหัวของ release PR งาน `Lint`, `Build` และ `Unit Tests` เสร็จสิ้นเป็น `success` `Gate / CI` จะผ่านไปเช่นกันเมื่อถูกข้าม
- [ ] หลังจากการผสาน ให้รัน `git fetch origin main` และเปรียบเทียบไฟล์: `git diff --name-only <release PR head> origin/main` ไม่มีเอาต์พุตหมายความว่า `main` มีไฟล์เดียวกันกับ PR ก่อนแท็ก ให้รอทุกงานของการรัน `main` เนื่องจากบางงานรันเฉพาะที่นั่น เช่น `Ecosystem E2E` และ `Electron Package Smoke` ข้อยกเว้นคือ `Unit Tests` ซึ่งส่งต่อไปยัง PR แล้ว และงานที่ต้องการ: `Coverage`, `SonarQube`, `Gate / CI` และ `CI Dashboard` อ่านสิ่งเหล่านั้นเมื่อการวิ่งสิ้นสุดลง งานสีแดงจะหยุดแท็กจนกว่าจะมีคนอ่าน เอาต์พุตใดๆ หมายถึงการรอการรันทั้งหมด ไม่ว่าจะด้วยวิธีใด การซ้อม npm และการติดตั้ง Docker ด้านบนยังคงอยู่
- [ ] เรียกใช้ `/generate-release-cc` ( ทักษะ Claude Code ):
  - สร้างแท็ก `vX.Y.Z`
  - พุชแท็กและสาขา
  - เปิด GitHub Release พร้อมเนื้อหาการเปลี่ยนแปลง
  - แนบตัวติดตั้ง Electron (ถ้าสร้าง)

สถิติการเผยแพร่มาจาก `CHANGELOG.md` ของแท็ก ดังนั้นโปรดตรวจสอบผลรวมก่อนที่จะแท็ก เนื้อความที่ร่างไว้ก่อนการกระทบยอดครั้งล่าสุดสามารถนับอย่างอื่นได้ Render ทั้งสองไฟล์เข้าด้วยกัน** หลังจากการแท็ก** และหยุดหากการเรนเดอร์ล้มเหลว บัญชีแยกประเภทแบบเต็มสามารถเกินขีดจำกัดเนื้อหา 125,000 อักขระของ GitHub ดังนั้นจึงไปอยู่ในไฟล์แนบ และเนื้อหาจะเก็บร่างที่รวบรวมไว้พร้อมกับสถิติที่ติดแท็ก

- [ ] หรือด้วยตนเอง:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

อาร์กิวเมนต์ที่สามคือร่าง Markdown ที่คัดสรรแล้ว: บันทึกการอัพเกรด ไฮไลท์ และเครดิต หากไม่มีเนื้อหาจะมีเพียงสถิติที่แท็กและตัวชี้ไปยังไฟล์แนบ

ใช้ไดเร็กทอรีเอาต์พุตใหม่ แบบร่างต้องมีหนึ่งส่วน `Release by the numbers` พร้อมด้วยแถวผู้สนับสนุนทั้งสองแถว หากมีเลเบล `Entries by type` ที่อยู่ติดกัน จะต้องตามด้วยตาราง ตัวแสดงภาพจะแทนที่ตารางที่สร้างขึ้นด้วยเวอร์ชันที่ติดแท็ก และเก็บไฮไลต์โดยรอบไว้ มันไม่เคยอ่านบันทึกการเปลี่ยนแปลงแผนผังการทำงานหรือคำนวณผลรวมของผู้มีส่วนร่วมใหม่ ตรวจสอบเนื้อหาและเนื้อหาที่แสดงผลก่อนที่จะเผยแพร่หรืออัปเดต GitHub Release ห้ามเผยแพร่ฉบับร่างก่อนหน้านี้

### ปรับใช้

ทักษะการปรับใช้ใช้ light rsync flow — no `npm pack`, no `npm i -g`:

- [ ] ใช้ทักษะการปรับใช้ที่ตรงกับเป้าหมาย:
  - `/deploy-vps-local-cc` — ท้องถิ่น VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — เอกมัย VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — ทั้งคู่
- [ ] ก่อนที่จะปรับใช้ ให้ยืนยัน `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] บิลด์ต้องทำงานโดยที่ `node_modules` เป็นจริง (การชำระเงินหลักหรือ `npm ci`'d worktree — NOT เวิร์กทรีแบบเชื่อมโยง)
- [ ] อินสแตนซ์ที่ปรับใช้การทดสอบควัน:
  - เปิด `/dashboard/health` → ตรวจสอบสตริงเวอร์ชันที่ตรงกับรีลีส
  - เรียกใช้คำขอ `/v1/chat/completions` กับผู้ให้บริการที่รู้จัก
  - ตรวจสอบ `/api/monitoring/health` ส่งคืนเซอร์กิตเบรกเกอร์ `CLOSED`
  - ยืนยันการขนส่ง MCP ตอบสนอง (`/mcp` HTTP, `/mcp-sse` SSE)

### หลังการเปิดตัว

- [ ] ก่อนที่จะเปิด PR ที่นำ `main` กลับไปสู่สาขารุ่นถัดไป ให้รันกฎแค็ตตาล็อกที่ PR จะเผชิญ รันบนสาขาของ PR เอง (บนสาขา release จะพิมพ์ `SKIP`) โดยที่ `BASE_SHA` ตั้งค่าไว้ที่ส่วนปลายของสาขา release: `node scripts/i18n/check-key-completeness.mjs --mode=pr` จากนั้นอีกครั้งด้วย `--catalog=cli` เปิด PR พร้อมสำหรับการตรวจสอบ ไม่ใช่แบบร่าง
- [ ] เรียกใช้ `/capture-release-evidences-cc` (ทักษะ Claude Code )
  - จับภาพ WebP screenshots/recordings ของคุณสมบัติใหม่
  - แนบไปกับบันทึกประจำรุ่น / โพสต์ในบล็อก
- [ ] อัปเดตการสนทนา GitHub / Discord พร้อมประกาศการเปิดตัว
- [ ] เปิดเหตุการณ์สำคัญสำหรับเวอร์ชันถัดไป
- [ ] หากสำคัญ: ปักหมุดการสนทนาหรือโพสต์ใน `news.json` สำหรับแบนเนอร์ในแอป

### ประตูเปิดตัวสาธารณะด้วยเรดาร์

การประกาศ Radar มีเจตนามุ่งมั่นกับ `active: false` การเปิดใช้งานเป็นการเปลี่ยนแปลงแยกต่างหากหลังจากทุกรายการด้านล่างมีหลักฐานครบถ้วน:

- [ ] Radar PRs แบบเรียงซ้อนทั้งหมดถูกผสานเข้าด้วยกัน และ CI ปลายรุ่นจะเป็นสีเขียว
- [ ] ปรับใช้และยืนยันว่าหน้าจอเรดาร์มองเห็นได้โดยค่าเริ่มต้น และการซิงค์ฟีดจะไม่มีการใช้งานจนกว่าจะเลือกใช้
- [ ] สูบบุหรี่ `GET /planos`, `/termos`, `/privacidade` และ `/reembolso` บนโฮสต์ Radar ที่มีชื่อ
- [ ] ผู้ดำเนินการบันทึก identity/contact/address และการตรวจสอบทางกฎหมายที่ได้รับการอนุมัติจากเจ้าของในบริการส่วนตัว
- [ ] ออกกำลังกาย Stripe Checkout และ webhook ที่ลงนามแล้วในโหมดทดสอบเท่านั้น
- [ ] ดำเนินการส่งอีเมลธุรกรรมที่เข้ารหัสหนึ่งครั้งด้วย sender/domain ที่ได้รับอนุมัติ
- [ ] พิสูจน์การคืนค่าการสำรองข้อมูลและดำเนินการวิจัยภายใต้การดูแลและจำกัดงบประมาณหนึ่งครั้ง
- [ ] อนุมัตินโยบายทบทวน BRL/PIX ก่อนรับหลักฐานการบริจาค
- [ ] เปิดใช้งานการชำระเงินสาธารณะหลังจากประตูก่อนหน้าเท่านั้น จากนั้นเปิดใช้งาน `news.json` ID ใหม่
- [ ] ตรวจสอบว่าแบนเนอร์หน้าแรกใช้สำเนาที่แปลเป็นภาษาท้องถิ่นและ ID ใหม่ปรากฏขึ้นอีกครั้งหลังจาก ID เก่าถูกละทิ้ง

## การทดสอบ smoke สำหรับ Embedded Services (v3.8.4+)

ก่อนเผยแพร่รีลีสใดๆ ที่มีการเปลี่ยนแปลง embedded services ให้ตรวจสอบว่า:

### การบูตด้วยฐานข้อมูลใหม่ (ตรวจจับการชนกันของ migration — เพิ่มหลัง hotfix v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — รอให้บูต 10 วินาที
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` ส่งคืน `"9router"` (ต้องไม่ใช่ 404 และไม่ใช่ 500) ยืนยันว่าใช้ migration `071_services.sql` และ seed แถวข้อมูลแล้ว
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` ส่งคืน 3 แถว
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` ส่งคืน 2 แถว (ยืนยันว่าใช้ `070_webhooks_kind_metadata.sql` แล้ว)
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` ผ่าน — ป้องกันการชนกันในอนาคต

### 9Router

- [ ] `POST /api/services/9router/install` ส่งคืน 200 พร้อม `installedVersion` ภายในเวลาไม่เกิน 2 นาที
- [ ] `POST /api/services/9router/start` ส่งคืน 200 และ `state: "running"` ภายในเวลาไม่เกิน 30 วินาที
- [ ] `GET /api/services/9router/status` รายงาน `health: "healthy"`
- [ ] `POST /v1/chat/completions` พร้อม `"model": "9router/auto/..."` ส่งคืน 200 (การกำหนดเส้นทางแบบ end-to-end ผ่าน 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` แสดงผล UI ดั้งเดิมของ 9Router ภายในพร็อกซี (ไม่มี iframe ที่ชี้ไปยัง `127.0.0.1:port` โดยตรง)
- [ ] `POST /api/services/9router/rotate-key` ส่งคืน `{ keyRotated: true }` และบริการรีสตาร์ตอย่างเรียบร้อย
- [ ] `POST /api/services/9router/stop` ส่งคืน 200 และ `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` ส่งคืนสตรีม SSE พร้อมอีเวนต์ `snapshot` ที่มีบรรทัดล่าสุด
- [ ] การติดตั้งในสภาพแวดล้อมที่ไม่มี `npm` ใน PATH ส่งคืน 500 พร้อมข้อความแสดงข้อผิดพลาดที่เข้าใจง่าย (ไม่มี stack trace)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` ส่งคืน 200 ภายในเวลาไม่เกิน 2 นาที
- [ ] `POST /api/services/cliproxy/start` ส่งคืน 200 และ `state: "running"` ภายในเวลาไม่เกิน 30 วินาที
- [ ] `GET /api/services/cliproxy/status` รายงาน `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` ส่งคืน 200 และ `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` ส่งคืนสตรีม SSE

### การทดสอบการถดถอยด้านความปลอดภัย

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` ส่งคืน `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` ส่งคืน `403 LOCAL_ONLY`
- [ ] การตอบกลับข้อผิดพลาดจาก `/api/services/*` ต้องไม่มี `err.stack` หรือพาธไฟล์แบบสัมบูรณ์

## การตรวจสอบ v3.8.0 +

ก่อนที่จะจัดส่งรุ่น v3.8.x ใดๆ ให้ตรวจสอบรายการเพิ่มเติมเหล่านี้:

- [ ] บูท `omniroute --tray` บน macOS (systray2 ติดตั้งใน `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` บูทบน Linux (ต้องใช้ DISPLAY; ข้อผิดพลาดที่สง่างามหากไม่ได้ตั้งค่า)
- [ ] บูท `omniroute --tray` บน Windows (PowerShell NotifyIcon ไม่มีไบนารีเพิ่มเติม)
- [ ] `omniroute config tray enable` สร้างรายการเริ่มต้นอัตโนมัติ ปิดการใช้งาน ลบมัน
- [ ] `npm install -g omniroute@<this-version>` รัน postinstall โดยไม่มีทางออกร้ายแรง
- [ ] เส้นทางการอัปเดตเก็บตัวเลือก deps: `omniroute update --apply` และตัวอัปเดตอัตโนมัติรัน `npm install -g … --include=optional` ดังนั้น `optionalDependencies` (better-sqlite3, keytar และ llmlingua SLM stack: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) รอดพ้นจากการอัปเดต เทียร์ `modelPath` SLM แบบพิเศษยังต้องการโมเดล Tinybert ซึ่งจะดาวน์โหลดอัตโนมัติไปที่ `${DATA_DIR}/models/llmlingua` เมื่อใช้ครั้งแรก หลังการติดตั้ง (`scripts/build/colocateOptionals.mjs`) จากนั้นจะระบุตำแหน่งการปิดตัวเลือก SLM ลงใน `dist/node_modules` เพื่อให้ผู้ปฏิบัติงานแก้ไขอินสแตนซ์ SINGLE `@huggingface/transformers` ^4.3.2 — บันเดิลการติดตามแบบสแตนด์อโลนจะรวมเฉพาะหม้อแปลงเท่านั้น ไม่ใช่ตัวเลือกที่นำเข้าแบบไดนามิก ดังนั้นหากไม่มีสิ่งนี้ ผู้ปฏิบัติงานจะโหลด llmlingua-2 กับหม้อแปลงของรูทและระดับ SLM จะเปิดล้มเหลวโดยไม่แจ้งให้ทราบ
- [ ] `omniroute status` ทำงานโดยไม่มี `.env` (เส้นทางโทเค็น CLI, ย้อนกลับเท่านั้น)
- [ ] `curl http://localhost:20128/api/shutdown` ส่งคืน 401 (เส้นทางที่มีการป้องกันเสมอ)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` ส่งคืน 401 (ตัวป้องกันลูปแบ็ค)
- [ ] รันไทม์SQLite แก้ไขเป็น `bundled` ในการรันครั้งแรก (ไบนารีที่รวมกลุ่มใช้ได้สำหรับแพลตฟอร์ม)
- [ ] รันไทม์SQLite จะกลับไปเป็น `runtime` เมื่อ `node_modules/better-sqlite3` ถูกลบ
- [ ] ตัวกรอง MCP อัจฉริยะบีบอัดเอาต์พุต `playwright-mcp browser_snapshot` จริง (ลด ≥ 50%)
- [ ] ไฟล์ `skills/omniroute*/SKILL.md` ทั้ง 10 ไฟล์สามารถดึงข้อมูลแบบสาธารณะผ่าน GitHub URL แบบดิบได้
- [ ] วิซาร์ดการเริ่มต้นใช้งานจะแสดงขั้นตอนการแนะนำระดับ "วิธีการทำงาน" ในการตั้งค่าใหม่
- [ ] วิดเจ็ตความครอบคลุมระดับแดชบอร์ดในหน้าแรกแสดงจำนวน configured/active

---

## 3.9.0 LTS cut (ซ้อมใน 3.8.58)

หลังจาก v3.8.59 เวอร์ชันถัดไปคือ 3.9.0 และส่วนปลายของมันจะเป็นสองกิ่งที่มีอายุยืนยาว: `stable/v3` (บรรทัด v3 LTS, npm `latest`) และ `develop` (v4, ชนกับ 4.0.0, npm `nightly`) โมเดล branch/channel, พอร์ตส่งต่อ และป้ายกำกับอยู่ในรูป [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; แผนอยู่ใน [ROADMAP](../../ROADMAP.md) (ระยะที่ 3) การตัดจะดำเนินการเพียงครั้งเดียว 3.8.58 ซ้อมจนจบโดยใช้ทางแยก และ 3.8.59 ปิดท้ายด้วย [รายการตรวจสอบ GO/NO-GO](./LTS_GO_NO_GO.md)

### การทดลองเรียกใช้ (อ่านอย่างเดียว ปลอดภัยเมื่อใดก็ได้)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ไม่ได้ดำเนินการอะไรเลย: มันจะอ่าน git และ `gh` และพิมพ์เงื่อนไขเบื้องต้นของ — ของลำดับทั้งหมด (แหล่งที่มาแก้ไขแล้ว แหล่งเก็บข้อมูลต้นทางมีประวัติเต็ม — โคลนแบบตื้นไม่สามารถผลัก `stable/v3` ได้ ฝ่ายรับจะปฏิเสธแพ็กที่พาเรนต์กราฟต์แรก ดังนั้นให้ตัดจากโคลนแบบเต็มหรือ `git fetch --unshallow origin` ก่อน — แท็กก่อนหน้ามีอยู่ `package.json` เป็นเวอร์ชันเป้าหมาย ปัญหา `release-freeze` เปิดอยู่ ไม่มี เปิดปัญหา `Release branch not green` บนสาขารีลีสที่มีอยู่ — สาขาที่ไม่มีรายงาน `?` ไม่ทราบ ไม่เคยเป็นสีเขียว — omni-queue มาถึงรีลีส PRs (G11: `config/merge-queue/config.json` ถูกต้อง `bases` จัดการสาขารีลีส `mode` `live` มีป้ายกำกับอยู่) ชุดกฎ `release/*` ยังคงบล็อกการลบและบังคับกด และ `stable/v3` และ `develop` ยังไม่มี) ทั้งสอง ขั้นตอนสาขา ซึ่งทริกเกอร์เวิร์กโฟลว์ที่อยู่เฉยๆ และเงื่อนไข `if:` กลายเป็นจริง (และซึ่งยังคงควบคุมโดยตัวแปรที่เก็บหรือปักหมุดไว้ที่ที่เก็บตามรูปแบบบัญญัติ) แท็ก dist ที่คาดหวัง (`latest` → 3.9.0, `next` และ `nightly` ว่างเปล่า) และการย้อนกลับ ออกจาก `0` = `RESULT: READY`, `1` = เงื่อนไขเบื้องต้นในการบล็อกล้มเหลว (`✗`) ข้อผิดพลาดการใช้งาน `2` = `--advisory <id,...>` ดาวน์เกรดการตรวจสอบเป็นคำเตือน (`!`) โดยไม่ซ่อนมัน

รัน dry-run ของ real cut ในขณะที่ release freeze 3.9.0 ยังคงเปิดอยู่ — กิ่งก้านจะถูกสร้างขึ้นหลังจากแท็กและก่อนที่ Phase 12c จะยกเลิกการ freeze

### 3.8.58 การซ้อม (เฉพาะทางแยก)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

การพัฒนา bump commit ถูกสร้างขึ้นด้วย git plumbing (ไม่มีการแตะแผนผังการทำงาน) และกระแทกไฟล์ทั้ง 5 ไฟล์เหมือนกับ commit-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` และ `docs/openapi.yaml` หลังจากนั้น ส่วน `[4.0.0]` CHANGELOG และกระจก i18n จะถูกเปิดบน `develop` ก่อน PR แรก สคริปต์ไม่เคยเปลี่ยน npm dist-tags — ซักซ้อมสิ่งเหล่านั้นบนแพ็คเกจเริ่มต้น

### สิ่งประดิษฐ์ตัวอย่าง PR (สร้างครั้งเดียวเลื่อนระดับไบต์เดียวกัน)

`.github/workflows/preview-artifact.yml` สร้าง tarball ที่ใช้งานจริงหนึ่งรายการจากส่วนหัว PR และตรวจสอบความถูกต้องของ build นั้น (#8084 ชิ้น (a)) PRs ที่เก็บเดียวกันเท่านั้น ไม่มีอะไรถูกเผยแพร่

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

การรันทำ `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, แพ็ค tarball, รัน `npm run check:pack-boot` (ความลับปลอม, dir ข้อมูลชั่วคราว), แพ็กใหม่และล้มเหลว เว้นแต่การแยกย่อยจะเหมือนกัน จากนั้นบันทึก `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, Bundler, build Policy — `scripts/release/artifact-identity.mjs`) และยืนยัน tarball ในงานแยกต่างหาก การโปรโมตการแสดงตัวอย่างหมายถึงการติดตั้ง tarball นั้น: ไม่ต้องสร้างใหม่จากแหล่งที่มา

### การตัด (3.9.0 หลังจาก GO)

1. GO บันทึกไว้ใน [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md)
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` พิมพ์ `RESULT: READY`
3. สร้างสาขาบน `origin` ด้วยมือด้วยคำสั่งที่ dry-run พิมพ์ — สคริปต์ปฏิเสธที่จะพุชไปที่ `origin` หากต้องการนำ Commitment ที่ได้รับการตรวจสอบแล้วกลับมาใช้ใหม่ ให้รันการซ้อม `--execute` บนทิป 3.9.0 โดยเทียบกับ fork ของคุณก่อน มันพิมพ์ทั้ง SHAs และสามารถส่งคอมมิตเดียวกันได้:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. ป้องกัน `stable/v3` และ `develop` (กฎตั้งค่าคิวรวม + ) ก่อนที่ PR แรกจะลงจอด
5. เวิร์กโฟลว์ที่อยู่เฉยๆ จะเปิดขึ้นตามการมีอยู่ของสาขา: `forward-port.yml` (พุชไปที่ `stable/v3`), `validate-stable-pr.yml` (PRs ถึง `stable/v3`) และ `nightly-v4-build.yml` (สร้าง `develop`) ก่อนที่จะใช้งานจริง ให้ตั้งค่าความลับของที่เก็บ `secrets.FORWARD_PORT_TOKEN` (เพื่อให้ CI ทำงานบนพอร์ตส่งต่อ PRs) การเผยแพร่ทุกคืนจะปิดอยู่จนกว่าเจ้าของจะตั้งค่าตัวแปรพื้นที่เก็บข้อมูล `vars.NIGHTLY_PUBLISH` เป็น `true` และ npm Trusted Publishing ยอมรับ `nightly-v4-build.yml` ความละเอียดของช่องสัญญาณคือ `scripts/release/dist-tag.mjs` ซึ่งเป็นตัวแก้ไขแบบเดียวกัน `npm-publish.yml` ใช้
6. ตรวจสอบช่อง: `npm view omniroute dist-tags --json` แสดง `latest` = 3.9.0 และไม่มี `next` / `nightly` จนกว่า v4 จะเผยแพร่
7. ย้อนกลับหากจำเป็น: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` และ `npm dist-tag add omniroute@3.8.59 latest`

---

## การย้อนกลับเวอร์ชัน

หากรีลีสมีปัญหาร้ายแรง:

1. `gh release edit vX.Y.Z --prerelease` (ทำเครื่องหมายว่าไม่ใช่เวอร์ชันล่าสุด)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (เฉพาะเมื่อผู้ใช้ยังไม่ได้นำไปใช้)
3. หรือ: ทำ hotfix บน `release/vX.Y.0` → ออก patch release `vX.Y.(Z+1)`
4. แจ้งให้ทราบใน GitHub Discussions และ Discord ทันที

## กฎที่ต้องปฏิบัติตามอย่างเคร่งครัด

- ห้าม commit ไปยัง `main` โดยตรง
- ห้ามใช้ `git push --force` กับ branch `main` หรือ `release/*`
- ห้ามข้าม Husky hooks (`--no-verify`)
- ห้าม commit secret, credential หรือไฟล์ `.env`
- Coverage ต้องคงไว้ที่ ≥60/60/60/60 (statements/lines/functions/branches)
- ต้องเพิ่มหรืออัปเดต test เสมอเมื่อเปลี่ยนแปลง production code ใน `src/`, `open-sse/`, `electron/` หรือ `bin/`

## การตรวจสอบการซิงค์อัตโนมัติ

เรียกใช้ตัวตรวจสอบการซิงค์เอกสารในเครื่องก่อนเปิด PR:

```bash
npm run check:docs-sync
```

CI จะเรียกใช้การตรวจสอบนี้ใน `.github/workflows/ci.yml` (lint job) ด้วย
