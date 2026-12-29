# Monitoring & Costs — Navigation Structure (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> นำไปใช้แล้วใน Group B (แผน 16) ดู `src/shared/constants/sidebarVisibility.ts`

---

## การนำทางระดับบนสุด

แถบด้านข้างของแดชบอร์ด (หลังจาก Group B) มีส่วนระดับบนสุดเรียงตามลำดับดังนี้:

```
หน้าแรก
ผู้ให้บริการ
คอมโบ
คีย์ API
การตั้งค่า
การวิเคราะห์
ค่าใช้จ่าย          ← ใหม่ (Group B, แผน 16)
การมอนิเตอร์        ← จัดระเบียบใหม่ (Group B, แผน 16)
...
```

---

## ส่วนต้นทุน (ใหม่ ระดับ 1)

คำนำหน้าเส้นทาง: `/dashboard/costs/`

| รายการ           | URL                                  | คำอธิบาย                              |
| ---------------- | ------------------------------------ | ------------------------------------- |
| ภาพรวม           | `/dashboard/costs`                   | แดชบอร์ดต้นทุนรวม (ย้ายจาก Analytics) |
| ราคา             | `/dashboard/costs/pricing`           | ตารางราคาต่อรุ่น                      |
| งบประมาณ         | `/dashboard/costs/budget`            | การแจ้งเตือน + เกณฑ์งบประมาณ          |
| การแบ่งปันโควต้า | `/dashboard/costs/quota-share`       | โควต้าแชร์พูลการใช้งาน +              |
| การกำหนดค่าแผน   | `/dashboard/costs/quota-share/plans` | การแทนที่แผนต่อผู้ให้บริการ           |

**เหตุผล** : ราคา งบประมาณ และการแบ่งปันโควต้า ก่อนหน้านี้อยู่ภายใต้ `Monitoring > Costs Parameters` การย้ายไปยังส่วนระดับบนสุดโดยเฉพาะทำให้สามารถค้นพบได้โดยไม่ต้องใช้เครื่องมือสังเกตการณ์

---

## ส่วนการมอนิเตอร์ (จัดระเบียบใหม่)

ขณะนี้ส่วนการมอนิเตอร์มี **กิจกรรมอยู่ด้านบนสุด** ตามด้วย **กลุ่มย่อย 3 กลุ่ม**:

```
การมอนิเตอร์
├── กิจกรรม              ← ฟีดไทม์ไลน์ (รายการระดับบนสุด)
├── กลุ่มบันทึก
│   ├── บันทึก (ทั้งหมด)
│   ├── บันทึกพร็อกซี
│   └── บันทึกคอนโซล
├── กลุ่มการตรวจสอบ
│   ├── บันทึกการตรวจสอบ
│   ├── การตรวจสอบ MCP
│   └── การตรวจสอบ A2A
└── กลุ่มระบบ
    ├── สถานะระบบ
    └── รันไทม์
```

### สิ่งที่เปลี่ยนแปลงจากโครงสร้างเดิม

| ก่อนหน้า                                                                                      | หลังจากเปลี่ยนแปลง                                |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| กิจกรรม = แท็บภายในบันทึกที่แสดงผลบันทึกการตรวจสอบ                                            | กิจกรรม = ฟีดเฉพาะ (`/dashboard/activity`)        |
| กลุ่มพารามิเตอร์ค่าใช้จ่ายในการมอนิเตอร์                                                      | ย้ายไปยังส่วนค่าใช้จ่าย                           |
| รายการแบบแบน: บันทึก, กิจกรรม (บันทึก), การตรวจสอบ, สถานะระบบ, รันไทม์, ราคา, งบประมาณ, โควตา | จัดโครงสร้างเป็น 3 กลุ่ม + ส่วนค่าใช้จ่ายโดยเฉพาะ |

---

## กิจกรรมเทียบกับบันทึกการตรวจสอบ

ตอนนี้ทั้งสองมีความแตกต่างกัน:

| มิติ                 | กิจกรรม (`/dashboard/activity`)                                   | บันทึกการตรวจสอบ (`/dashboard/audit`)     |
| -------------------- | ----------------------------------------------------------------- | ----------------------------------------- |
| **วัตถุประสงค์**     | ฟีดเหตุการณ์ที่ผู้ใช้เผชิญหน้ากัน ("เกิดอะไรขึ้นเมื่อเร็ว ๆ นี้") | บันทึกการปฏิบัติตามข้อกำหนด / ความปลอดภัย |
| **แหล่งข้อมูล**      | `GET /api/compliance/audit-log?level=high`                        | `GET /api/compliance/audit-log?level=all` |
| **รูปแบบ**           | ไทม์ไลน์ จัดกลุ่มตามวัน ไอคอน + กริยาที่มนุษย์อ่านได้             | ตารางเพจหนาแน่น 50/page                   |
| **ตัวกรอง**          | หมวดหมู่ประเภทเหตุการณ์                                           | แอ็คชั่น ความร้ายแรง นักแสดง ช่วงวันที่   |
| **ส่งออก**           | ไม่สามารถใช้ได้                                                   | การส่งออก JSON                            |
| **ตัวกรองนักแสดง**   | ไม่สามารถใช้ได้                                                   | กรองตามนักแสดงได้                         |
| **เหตุการณ์ที่แสดง** | การดำเนินการระดับสูงเท่านั้น (รายการที่อนุญาต)                    | กิจกรรมการตรวจสอบทั้งหมด                  |

### รายการที่อนุญาตสำหรับการดำเนินการระดับสูง

กำหนดไว้ใน `src/lib/audit/highLevelActions.ts` ควบคุมว่าเหตุการณ์ใดจะปรากฏในตัวดึงข้อมูลกิจกรรม รายการที่อนุญาตประกอบด้วย:

- ข้อมูลประจำตัวของผู้ให้บริการที่สร้าง ใช้ อัปเดต เพิกถอน นำเข้าหรือส่งออก และบล็อกความพยายาม SSRF
- คีย์API ที่สร้าง สร้างใหม่ ลบ ห้าม ยกเลิกการแบน เปิดใช้งานหรือปิดใช้งาน และการเปลี่ยนแปลงขอบเขต
- คอมโบที่สูญเสียหรือยังคงใช้โมเดลที่ออกจากแค็ตตาล็อกของผู้ให้บริการ ซึ่งพบได้จากการซิงค์โมเดล การสร้าง แก้ไข และลบคำสั่งผสมจะไม่บันทึกเหตุการณ์ใดๆ
- การลงชื่อเข้าใช้ด้วยรหัสผ่าน การพยายามล้มเหลวส่วนใหญ่และการออกจากระบบ เหตุการณ์ `auth.passkey.*`, `auth.mfa.*` และ `cli.connect.*` อยู่ในบันทึกการตรวจสอบเท่านั้น
- การอัปเดตการตั้งค่า รวมถึงการอัปเดตที่ล้มเหลว
- เว็บฮุค create/update/delete
- การเปลี่ยนแปลงโควต้า การวางแผน และการจัดเก็บ (การดำเนินการ `quota.*`, กลุ่ม B)
- โทเค็นการซิงค์ที่สร้างหรือเพิกถอน และการเปิดเผยคีย์ API ของบริการ

เหตุการณ์ที่ไม่อยู่ในรายการนี้จะปรากฏเฉพาะในบันทึกการตรวจสอบเท่านั้น

### เพิ่มการกระทำระดับสูงใหม่

แก้ไข `src/lib/audit/highLevelActions.ts` และเพิ่มสตริงการกระทำลงใน `HIGH_LEVEL_ACTIONS` ต้องใช้ PR (รายการเป็นรหัส ไม่สามารถกำหนดค่า DB ได้) คุณสามารถเพิ่มไอคอนที่เกี่ยวข้องลงใน `src/lib/audit/activityIcons.ts` ได้

---

## การเปลี่ยนเส้นทาง: `/dashboard/logs/activity`

พาธเดิม `/dashboard/logs/activity` จะถูกเปลี่ยนเส้นทางอย่างถาวร (HTTP 308) ไปยัง
`/dashboard/activity` ผ่าน `permanentRedirect()` ใน
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`

ID เดิมของแถบด้านข้าง `logs-activity` ยังคงถูกเก็บไว้ใน `HIDEABLE_SIDEBAR_ITEM_IDS`
(แต่ถูกลบออกจาก `SIDEBAR_DEFINITIONS`) เพื่อหลีกเลี่ยงไม่ให้ค่าที่ตั้งไว้ล่วงหน้าของผู้ใช้ซึ่ง
อ้างอิง ID เดิมเกิดความเสียหาย

---

## i18n

Namespace ที่เพิ่มโดย Group B:

| คีย์ Namespace          | ครอบคลุม                                                        |
| ----------------------- | --------------------------------------------------------------- |
| `sidebar.costsSection`  | ป้ายกำกับส่วนค่าใช้จ่าย                                         |
| `sidebar.activity`      | รายการกิจกรรมในแถบด้านข้าง                                      |
| `sidebar.logsGroup`     | ป้ายกำกับกลุ่มย่อยบันทึก                                        |
| `sidebar.systemGroup`   | ป้ายกำกับกลุ่มย่อยระบบ                                          |
| `sidebar.costsOverview` | รายการภาพรวมค่าใช้จ่าย                                          |
| `activity.*`            | สตริงทั้งหมดในหน้ากิจกรรม (ชื่อ คำกริยา ตัวกรอง สถานะว่างเปล่า) |

โลเคลที่เป็นแหล่งข้อมูลหลัก: `pt-BR` และ `en` โลเคลอื่นๆ ทั้ง 40 รายการจะใช้
ภาษาอังกฤษเป็นภาษาสำรองผ่านกลไก fallback ของ `next-intl` (กำหนดค่าไว้ใน `src/i18n/config.ts`)
