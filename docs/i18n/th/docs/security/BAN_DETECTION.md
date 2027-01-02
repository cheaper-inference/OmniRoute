# Account-Ban / Banned-Keyword Detection (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute จะสแกนการตอบสนองข้อผิดพลาดอัปสตรีมเพื่อหาสัญญาณที่ระบุผู้ให้บริการ** บัญชีนี้ตายอย่างถาวร** (ถูกระงับ / ปิดใช้งาน / ถูกแบน ToS) และเมื่อตรงกัน จะย้ายการเชื่อมต่อนั้นไปยัง** สถานะเทอร์มินัล `banned`** ดังนั้นจึงไม่ได้เลือกไว้สำหรับคำขออีกต่อไป นี่คือสิ่งที่** การตั้งค่า → ความยืดหยุ่น → คำหลักที่ถูกแบน** การ์ดการตั้งค่ากำหนดค่า ("คำหลักเพิ่มเติมที่ทริกเกอร์การตรวจจับการแบนบัญชีถาวร คำหลักในตัวจะใช้เสมอ")

หน้านี้บันทึกรายการบิวท์อิน โฟลว์การตรวจจับ ขอบเขต วิธีเพิ่มคีย์เวิร์ดที่กำหนดเองอย่างปลอดภัย และวิธีการกู้คืนการเชื่อมต่อที่ถูกตั้งค่าสถานะ สถานะเทอร์มินัลนั้นเป็นส่วนหนึ่งของโมเดลความยืดหยุ่น — ดู [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("สถานะเทอร์มินัล")

**ที่มาของความจริง:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`) บวก `open-sse/services/errorClassifier.ts` สำหรับคลาสการตรวจสอบที่ไม่ใช่เทอร์มินัล (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) และสำหรับสาขา 403 ที่ใช้งานมัน

## คำหลักในตัว

สตริงย่อย 7 รายการเหล่านี้นำไปใช้เสมอ (ไม่คำนึงถึงตัวพิมพ์เล็กและตัวพิมพ์ใหญ่) โดยไม่คำนึงถึงรายการที่กำหนดเองใดๆ:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> รายการนี้พัฒนาขึ้นเมื่อผู้ให้บริการเปลี่ยนถ้อยคำที่ห้าม สำเนาที่เชื่อถือได้คือ `ACCOUNT_DEACTIVATED_SIGNALS` ใน `open-sse/services/accountFallback.ts`; ถือว่าบล็อกด้านบนเป็นภาพรวม

### ไม่ใช่การห้าม: ข้อความแจ้งการยืนยันที่ดำเนินการโดยผู้ปฏิบัติงาน

`verify your account to continue`** เคยเป็น** ในรายการด้านบน ไม่ใช่สัญญาณแบนและตอนนี้อยู่ใน `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` ซึ่งจัดประเภทเป็น `PROJECT_ROUTE_ERROR` ที่กู้คืนได้ แทนที่จะยุติการเชื่อมต่อ

Google Cloud Code / Antigravity ส่งคืนเป็น `403 VALIDATION_REQUIRED` มันคือ** ชั่วคราวและเริ่มทำงานในบัญชีที่มีโควต้าครบถ้วนและมีประสิทธิภาพ** — วัดจากการปรับใช้สด (25-09-2569, `proxy_logs`): การเชื่อมต่อ Antigravity หนึ่งรายการส่งคืน 33 รายการจาก 403 เหล่านี้ภายใน 10 นาทีและคงอยู่ `active` ในขณะที่การเชื่อมต่อแบบพี่น้องที่ถือโควต้า 100% บนทั้ง 17 หน้าต่างถูกแบนอย่างถาวรโดย** เดี่ยว** หนึ่ง. ข้อแตกต่างเพียงอย่างเดียวคือการพยายามเสิร์ฟครั้งใด

ความแตกต่างมีความสำคัญเนื่องจากการจับคู่เทอร์มินัลคือ `permanent: true` (คูลดาวน์ 1 ปี ไม่มีการกู้คืนอัตโนมัติ) ในขณะที่ผู้ปฏิบัติงานล้างข้อความแจ้งการยืนยันในเบราว์เซอร์ การเก็บวลีไว้ในรายการแบนยังทำให้สาขาคลาวด์โค้ด 403 ที่กู้คืนได้ใน `classifyProviderError` ไม่สามารถเข้าถึงได้สำหรับถ้อยคำนี้ เนื่องจาก `accountDeactivated` ได้รับการประเมินก่อน — ดังนั้นการกู้คืนเส้นทางโปรเจ็กต์ที่เพิ่มสำหรับ Gemini Code Assist ใน [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) และ [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) จะไม่สามารถทำงานได้

สามที่อยู่ติดกัน,** แยก** ตารางสัญญาณ _not_ เป็นส่วนหนึ่งของการตรวจจับคำหลักที่ถูกแบน:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota หมดลง (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) เทอร์มินัล → `credits_exhausted`
- `OAUTH_INVALID_TOKEN_SIGNALS` —** ไม่ใช่เทอร์มินัล** ; การรีเฟรชโทเค็นสามารถกู้คืนได้
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** ไม่ใช่เทอร์มินัล** ; ผู้ดำเนินการจะต้องตรวจสอบบัญชีต้นทางอีกครั้ง อาศัยอยู่ใน `open-sse/services/errorClassifier.ts` (อีกสองตัวอาศัยอยู่ใน `accountFallback.ts`) ดูหัวข้อด้านบน

หมายเหตุ: วลีชั่วคราวทั่วไป เช่น**`rate limit`** / `429` ได้รับการจัดการโดยพาธจำกัดอัตรา / คูลดาวน์การเชื่อมต่อ และ are** ไม่** สัญญาณห้าม

## กระแสการตรวจจับ

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- การแข่งขันคือก** สตริงย่อยที่ไม่คำนึงถึงขนาดตัวพิมพ์** ค้นหาคำตอบ** ร่างกาย** (`isAccountDeactivated`, `accountFallback.ts`).
- ก** ในตัว** คำหลักนับเฉพาะในคำพูดของผู้ให้บริการเท่านั้น หน้า HTML มาจากพร็อกซีหรือ CDN ที่อยู่หน้าผู้ให้บริการ ดังนั้นจึงไม่ใช่คำตัดสิน คีย์เวิร์ดที่ข้อผิดพลาดเกิดขึ้นซ้ำระหว่างเครื่องหมายคำพูด (`Unknown value: '...'`) ไม่ใช่คีย์เวิร์ดอย่างใดอย่างหนึ่งเช่นกัน** กำหนดเอง** คำหลักก็ไม่มีข้อยกเว้น
- เทอร์มินัล `banned` แบบถาวรจะเริ่มทำงานบนเนื้อหาสัญญาณที่ถูกแบนที่สถานะ HTTP ใดๆ** ยกเว้น 408, 429 และ 5xx** (สถานะชั่วคราวที่อ้างอิงเฉพาะวลีการแบนเท่านั้น ไม่ใช่การแบน) ผ่าน `markAccountUnavailable` → `checkFallbackError` ยิ่งแคบ.**`deactivated`** ป้ายกำกับถูกเขียนโดยเส้นทาง `chatCore.ts` แบบอินไลน์บน**HTTP 401/403** (จำแนกผ่าน `classifyProviderError` → `ACCOUNT_DEACTIVATED`) เมื่อการเชื่อมต่อไม่มีคีย์ API สำรองและการตั้งค่าด้านบนจะปิดการเชื่อมต่อ เมื่อการตั้งค่าปิดหรืออยู่นอกขอบเขต พาธนั้นจะเขียน `banned` และปล่อย `isActive` ไว้เหมือนเดิม โปรดทราบว่าเส้นทาง `markAccountUnavailable()` เขียนสถานะเทอร์มินัล _different_ —**`expired`** — สำหรับสัญญาณ `ACCOUNT_DEACTIVATED` เดียวกัน (ผ่าน `resolveTerminalConnectionStatus`) ดังนั้นการแบนเดียวกันสามารถปรากฏเป็น `deactivated` หรือ `expired` ขึ้นอยู่กับเส้นทางที่จัดการการตอบสนอง (ความคิดเห็นโค้ดเก่าบอกว่า "เมื่อเนื้อหา 401 มีสตริงเหล่านี้" — ที่ understates พฤติกรรมปัจจุบัน)
- การเชื่อมต่อ `banned` ไม่รวมอยู่ในการเลือกทุกที่ที่สถานะของเทอร์มินัลถูกกรอง (`isTerminalConnectionStatus`, คำสั่งผสม `QUOTA_BLOCKING_CONNECTION_STATUSES`)

## ขอบเขต — ผู้ให้บริการใดที่ถูกสแกน

**ผู้ให้บริการทั้งหมด** การตรวจสอบจะดำเนินการในไปป์ไลน์การจัดการข้อผิดพลาดทั่วไปที่ทุกคำขออัปสตรีมที่ล้มเหลวจะไหลผ่าน —** ไม่** รั้วรอบขอบชิดกับเครื่องขูด OAuth/subscription สถานะเทอร์มินัลผลลัพธ์คือต่อ** การเชื่อมต่อ** ไม่ใช่ต่อผู้ให้บริการ

ที่กล่าวว่า _strings_ ในตัวนั้นมุ่งเน้นไปที่ผู้ให้บริการ subscription/OAuth ที่มีความเสี่ยงในการแบนจริง (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity) ผู้ให้บริการคีย์ API จะเดินทางไปที่ตัวตรวจจับก็ต่อเมื่อเนื้อหาข้อผิดพลาดมีสตริงย่อยตัวใดตัวหนึ่งอย่างแท้จริง

`autoDisableBannedScope` (`all` | `subscription`, ค่าเริ่มต้น `all`) ควบคุมว่าการจับคู่จะพลิก `isActive=false` ด้วยหรือไม่ `subscription` หมายถึงที่นั่งแบบล็อกอิน (การสมัครสมาชิกแบบชำระเงินและบัญชีฟรี รวมถึงเซสชันคุกกี้ทางเว็บ) ยังคงบันทึก `testStatus=banned` สำหรับคีย์ API แบบชำระเงินล่วงหน้า แต่ปล่อยคีย์เหล่านั้นไว้ในกลุ่มการกำหนดเส้นทาง การออกแบบที่ทนทานเป็นการแทนที่ต่อผู้ให้บริการและต่อบัญชี global enum เป็นการตัดครั้งแรก

เมื่อปิด `autoDisableBannedAccounts` (ค่าเริ่มต้น) หรืออยู่นอกขอบเขต บัญชีที่ถูกปฏิเสธจะเก็บ `isActive=true` ไว้ ยังคงไม่ได้รับการรับส่งข้อมูล เนื่องจากสถานะ `banned` เพียงอย่างเดียวจะแยกออกจากการเลือก และการทดสอบความสมบูรณ์ของข้อมูลรับรองเป็นระยะจะข้ามไป: การทดสอบข้อมูลรับรองที่ผ่านไม่ได้พิสูจน์ว่าอัปสตรีมยกเลิกการปฏิเสธ งานเบื้องหลังที่เรียกใช้อัปสตรีมด้วยตนเอง (การซิงค์โมเดล การตรวจสอบสภาพโมเดล การปิงโควต้าและการปลุก รีเซ็ตเครดิต การเช็คอินรายวัน) ข้ามบัญชี `banned` เช่นกัน การรีเฟรชโทเค็น การทดสอบการเชื่อมต่อที่ล้มเหลว หรือคูลดาวน์ใหม่ไม่ได้แทนที่สถานะ `banned` ของบัญชีที่เปิดทิ้งไว้

## คำหลักที่ถูกแบนแบบกำหนดเอง

เพิ่มหรือลบคำหลักใน** การตั้งค่า → ความยืดหยุ่น → คำหลักที่ถูกแบน** (ยังคงเป็นการตั้งค่า `customBannedSignals` ทั่วโลกผ่าน `PATCH /api/settings`) พวกเขาเป็น** เพิ่มไปยัง** รายการในตัว — ไม่เคยแทนที่ — และ hot-reload เมื่อบันทึก (และเมื่อเริ่มต้น) ผ่าน `setCustomBannedSignals()` คำหลักแต่ละคำมีความยาวสูงสุด 200 อักขระ ไม่มีการจำกัดความยาวอาร์เรย์

**⚠ ความเสี่ยงเชิงบวกที่เป็นเท็จ — เลือกวลีที่เฉพาะเจาะจง** การตรวจจับคือการจับคู่สตริงย่อยดิบบนเนื้อหาการตอบสนองทั้งหมด และการจับคู่คือ** ถาวร** (คูลดาวน์ 1 ปี, การกู้คืนด้วยตนเอง) คำหลักแบบกว้างสามารถแบนการเชื่อมต่อที่สมบูรณ์ได้:

- **แย่:** `quota`, `limit`, `error`, `denied` — ปรากฏในข้อผิดพลาดชั่วคราวจำนวนมาก
- **ดี:** ประโยคห้ามเต็ม เช่น `your account has been suspended for`, `account permanently banned`, `violation of our terms`

ต้องการวลีที่ชัดเจนที่ยาวที่สุดที่ผู้ให้บริการส่งคืนเมื่อถูกแบนจริง หากมีข้อสงสัย ให้ดู `lastError` ของการเชื่อมต่อก่อน จากนั้นจึงเพิ่มถ้อยคำให้ตรงกัน

## การกู้คืนการเชื่อมต่อที่ถูกตั้งค่าสถานะ

เทอร์มินัล `banned` / `deactivated` ระบุ** ไม่เคยกู้คืนอัตโนมัติ** (พวกมันถูกแยกออกจากขีดการกู้คืนเชิงรุก — เฉพาะคูลดาวน์ `unavailable` เท่านั้นที่กู้คืนได้ด้วยตัวเอง) ผู้ดำเนินการจะต้องเคลียร์อย่างชัดเจน:

1. **ทดสอบการเชื่อมต่ออีกครั้ง** — แดชบอร์ด** ทดสอบ** การกระทำ (`POST /api/providers/{id}/test`); โพรบที่สำเร็จจะรีเซ็ต `testStatus` เป็น `active` และล้างฟิลด์ข้อผิดพลาด
2. **ตรวจสอบความถูกต้องอีกครั้ง / แก้ไขข้อมูลประจำตัว** — สำหรับผู้ให้บริการ OAuth ให้ลงชื่อเข้าใช้อีกครั้ง สำหรับผู้ให้บริการคีย์ API ให้บันทึกคีย์ใหม่ เส้นทาง create/import ของผู้ให้บริการตั้งค่า `isActive = true` การรีเฟรชโทเค็นเพียงอย่างเดียวไม่สามารถล้างบัญชีที่เหลืออยู่ได้
3. **เปิดใช้งานการเชื่อมต่ออีกครั้ง** — หากปิดการใช้งานอัตโนมัติ ตั้งค่า `isActive = false` (ขอบเขต `all` หรือ `subscription` สำหรับการเชื่อมต่อ OAuth/cookie/session ) ให้สลับเปิดใหม่หลังจากแก้ไขบัญชีแล้ว หากบัญชีเปิดอยู่ ให้สลับปิดแล้วเปิดใหม่อีกครั้ง ไม่ว่าจะด้วยวิธีใด การทดสอบข้อมูลรับรองเป็นระยะครั้งถัดไปอาจล้างสถานะ ยกเว้นในบัญชีการเข้ารหัส Kimi ซึ่งการปฏิเสธไม่มีการทดสอบการเชื่อมต่อถูกล้าง

ไม่มีปุ่ม "ล้างการตั้งค่าสถานะแบน" แยกต่างหาก การกู้คืน — คือการทดสอบซ้ำ การรับรองความถูกต้องใหม่ หรือเปิดใช้งานอีกครั้ง ซึ่งตรงกับกฎสถานะเทอร์มินัลทั่วไปใน [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md)

## การแยกการตรวจสอบออกจากกัน (การทดสอบโมเดลทั้งหมด)

**ความล้มเหลวที่เกิดจากการตรวจสอบ** (การส่งคำขอทดสอบโมเดลทั้งหมด / ตรวจสอบสถานะ ซึ่งทำงานภายใน `runAsProbe`) จะไม่นำการเชื่อมต่อออกจากพูล (#9817): ระบบจะ **บันทึกไว้เพื่อให้มองเห็นได้** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`) แต่ข้าม **ทุก** การเปลี่ยนแปลงสถานะการกำหนดเส้นทาง — ระยะพัก สถานะปลายทาง (`banned` / `deactivated` / `credits_exhausted`) การล็อกแยกตามโมเดล ตัวตัดวงจรของผู้ให้บริการ แคชโควตา 5 นาที การรีเฟรชโทเค็น OAuth และการปิดใช้งานอัตโนมัติ เฉพาะความล้มเหลวในเส้นทางคำขอจริงเท่านั้นที่จะทำให้ปิดใช้งาน ข้อผิดพลาดที่บันทึกไว้ทำให้บัญชีที่ถูกทำเครื่องหมายปรากฏในแดชบอร์ด ขณะที่บัญชีนั้นยังคงให้บริการทราฟฟิกต่อไป

จุดตัดสินใจเพียงจุดเดียวคือ `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`) ซึ่งถูกเรียกใช้จาก **ทุก** ตำแหน่งที่อาจเปลี่ยนแปลงสถานะการกำหนดเส้นทางจากความล้มเหลวที่เกิดจากการตรวจสอบ:

- `markAccountUnavailable` (`auth.ts`) — บันทึกเท่านั้น (`lastError` เป็นข้อความดิบ,
  `lastErrorType`, `errorCode`, `lastErrorAt`; โดยตั้งใจ **ไม่** บันทึก
  `backoffLevel` เพราะจะทริกเกอร์การลดสถานะอัตโนมัติในเวลาคัดเลือกและล้าง
  ระเบียนนี้)
- `maybeAutoDisableBannedAccount` — ไม่มีการปิดใช้งานอัตโนมัติ
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (บันทึกเท่านั้น
  ไม่มีสถานะปลายทาง `credits_exhausted`), GEO_BLOCKED (ไม่มีการยกเว้น 24 ชั่วโมง),
  MODEL_NOT_FOUND (ไม่มี `lockModel`), การสลับบัญชีสำรองเมื่อ codex ได้รับ 429
  (ไม่มี `markCodexScopeRateLimited`, ไม่มีการคงค่า `rate_limited_until`, ไม่มี
  การล้างความสัมพันธ์ของเซสชัน), `persistCodexQuotaState` (ไม่มีการเขียนสถานะโควตา
  และไม่มีการทำให้แคชใช้ไม่ได้), `recordKeyHealthStatus` (ไม่แตะต้องตัวหมุนเวียนสถานะ
  ของคีย์)
- การรีเฟรช OAuth — ทั้งการรีเฟรชเชิงรุกในคลาสฐานของตัวดำเนินการ
  (`base.ts` `execute()` โดยไม่ใช้การหมุนเวียน refresh token) และเส้นทางตอบสนองต่อ 401/403
  ใน `chatCore` (ไม่มีการปิดใช้งานเป็น `expired`)
- `chat.ts` — ตัวตัดวงจรของผู้ให้บริการและแคชโควตา 5 นาที
  (`markAccountExhaustedFrom429`) จะไม่ถูกลดระดับ

ข้อผิดพลาดที่บันทึกไว้ทำให้บัญชีที่ถูกทำเครื่องหมายปรากฏในแดชบอร์ด ขณะที่บัญชีนั้นยังคงให้บริการทราฟฟิกต่อไป หมายเหตุ: ระเบียนการตรวจสอบจะเก็บข้อความข้อผิดพลาดแบบ **ดิบ**
(ไม่ถูกตัด) ซึ่งต่างจากเส้นทางจริงที่ตัดข้อความด้วย `slice(0,100)`

ผู้ปฏิบัติงานที่ใช้การทดสอบทั้งหมดเป็นเครื่องมือบำรุงรักษาสามารถคืนค่าพฤติกรรมเดิม
(ถือว่าการตรวจสอบเป็นการสร้างผลลัพธ์จริง) ได้ด้วยวิธีใดวิธีหนึ่งต่อไปนี้:

- การตั้งค่า `probeCanDisable` (`POST /api/settings` พร้อม
  `{"probeCanDisable": true}` หรือแก้ไขฐานข้อมูล `key_value` โดยตรง) หรือ
- แฟล็กฟีเจอร์ **`PROBE_CAN_DISABLE=true`** (กำหนดผ่าน env หรือฐานข้อมูล โดยมีลำดับความสำคัญเหนือ
  การตั้งค่า)

กลไกป้องกันความล้มเหลว: หากการค้นหาแฟล็กหรือการตั้งค่าเกิดข้อผิดพลาด การแยกการตรวจสอบจะยังคงเปิดอยู่

## ไฟล์ต้นฉบับ

| ประเด็น                           | ไฟล์                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| ตารางสัญญาณ + การจับคู่              | `open-sse/services/accountFallback.ts`                                                                        |
| การกำหนดสถานะสิ้นสุด / การคงข้อมูล    | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| ขอบเขตการปิดใช้งานอัตโนมัติ           | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| การจำแนกประเภทแบบอินไลน์           | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| การยกเว้นการกู้คืนสถานะสิ้นสุด          | `src/lib/quota/connectionRecovery.ts`                                                                         |
| การโหลดคีย์เวิร์ดแบบกำหนดเองขณะรันไทม์ | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| UI การตั้งค่า                       | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
