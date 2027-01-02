# Compliance & Audit (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **ที่มาของความจริง:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute บันทึกการดำเนินการของผู้ดูแลระบบ เหตุการณ์การรับรองความถูกต้อง การเปลี่ยนแปลงวงจรอายุข้อมูลประจำตัวของผู้ให้บริการ และการเรียกใช้เครื่องมือ MCP ไปยังตารางการตรวจสอบที่สนับสนุน SQLite หน้านี้ครอบคลุมถึงสิ่งที่ได้รับการบันทึกไว้ สถานที่ที่ใช้งาน ระยะเวลาที่เก็บรักษาไว้ วิธีเลือกไม่ใช้คีย์ API และวิธีการสืบค้นข้อมูล

การใช้งานอาศัยอยู่ใน `src/lib/compliance/index.ts` (T-43 — "Compliance Controls") และ `src/lib/compliance/providerAudit.ts` การเขียนการตรวจสอบจะไม่เกิดข้อผิดพลาด: เมื่อเกิดความล้มเหลวใดๆ การโทรจะถูกกลืนหายไปอย่างเงียบๆ ดังนั้นการบันทึกการตรวจสอบจะไม่ทำให้โฟลว์คำขอหลักเสียหาย

## สิ่งที่ได้รับการบันทึกไว้

### เหตุการณ์การตรวจสอบการบริหารระบบ (`audit_log`)

ทุกครั้งที่เรียก `logAuditEvent({ action, actor, target, details, ... })` จะสร้างหนึ่งแถว สตริงการดำเนินการเป็นไปตามรูปแบบ `domain.verb` (หรือ `domain.verb.outcome`) ประเภทการดำเนินการในแผนผังที่ได้รับการยืนยัน ได้แก่:

| การกระทำ                             | แหล่งที่มา                                                             |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

แต่ละรายการจะจับ `action`, `actor` (ค่าเริ่มต้นคือ `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` และ `timestamp` คีย์ที่มีความละเอียดอ่อน (`apiKey`, `accessToken`, `refreshToken`, `password`, สิ่งใดก็ตามที่ตรงกัน `*token`/`*secret`/`*apikey` ฯลฯ ) จะถูกทำซ้ำซ้ำเป็น `"[redacted]"` ก่อนที่จะเขียนแถว

แถว `api_key.auth.touch` บันทึกข้อมูลเมตาของคีย์ API ที่ประสบความสำเร็จและการอ่านการค้นพบ (GET/HEAD) ซึ่งไม่เคยเข้าถึงบันทึกคำขอ: คีย์ใด เมื่อใด และเส้นทางที่ทำให้เป็นมาตรฐาน รวมกันและต่อยอดที่ 1,000 แถว คีย์ที่มี `noLog` และคีย์สภาพแวดล้อมจะถูกข้ามไป ที่อยู่ IP ของผู้โทรและตัวแทนผู้ใช้จะถูกเพิ่มเฉพาะเมื่อเปิดการตั้งค่าสถานะคุณลักษณะ `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` เท่านั้น (ปิดโดยค่าเริ่มต้น)

### การเรียกเครื่องมือ MCP (`mcp_tool_audit`)

การเรียกใช้เครื่องมือ MCP ทุกรายการจะเขียนแถวผ่าน `open-sse/mcp-server/audit.ts` สคีมา (จาก `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| คอลัมน์            | หมายเหตุ                               |
| ---------------- | ------------------------------------- |
| `id`             | การเพิ่มอัตโนมัติ                          |
| `tool_name`      | ตัวระบุเครื่องมือ MCP                      |
| `input_hash`     | sha256 ของอินพุต (ไม่มีเพย์โหลดเก็บไว้)      |
| `output_summary` | บทสรุปสั้น ๆ ที่ถูกตัดทอน                    |
| `duration_ms`    | เวลาติดผนัง                             |
| `api_key_id`     | ผู้โทร (เป็นโมฆะ)                        |
| `success`        | `1` / `0`                             |
| `error_code`     | รหัสข้อผิดพลาดของเทอร์มินัลเมื่อเกิดความล้มเหลว |
| `created_at`     | การประทับเวลา ISO                      |

### บันทึกคำขอ / การใช้งาน

สิ่งเหล่านี้คือการวัดและส่งข้อมูลทางไกลในการดำเนินงาน (ไม่ใช่การตรวจสอบของผู้ดูแลระบบอย่างเคร่งครัด) แต่ใช้ไปป์ไลน์การเก็บรักษาเดียวกัน:

- `usage_history` — รวมการใช้งานต่อคำขอ
- `call_logs` — บันทึกตามคำขอแบบเต็ม (ขึ้นอยู่กับแถวหมวก ดูด้านล่าง)
- บันทึกการรับส่งข้อมูลพร็อกซี`proxy_logs` — (ขึ้นอยู่กับแถวหมวก)
- บันทึกคำขอโดยละเอียด `request_detail_logs` — แบบเดิม (ยังคงถูกตัดออกหากมี)

## สคีมาพื้นที่จัดเก็บข้อมูล

`audit_log` จะถูกสร้างแบบล่าช้าโดย `ensureAuditLogSchema()` เมื่อมีการใช้งานครั้งแรก:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

ดัชนีจะถูกสร้างขึ้นบน `timestamp`, `action`, `actor`, `resource_type`,
`status` และ `request_id` คอลัมน์ที่ขาดหายไปในฐานข้อมูลรุ่นเก่าจะถูกเพิ่มผ่าน
`ALTER TABLE` ตามความจำเป็น

## การเก็บรักษาและการล้างข้อมูล

การควบคุมสภาพแวดล้อมสำหรับการเก็บรักษาบันทึกและการจำกัดแถวคือ:

| สภาพแวดล้อมที่หลากหลาย         | ค่าเริ่มต้น  | นำไปใช้กับ                                         |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | แผ่นปิดแถวสำหรับ `call_logs`                        |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | แผ่นปิดแถวสำหรับ `proxy_logs`                       |

การล้างประวัติการใช้งานเริ่มต้นและตามกำหนดเวลาใช้ `retention.usageHistory` ขยายตามความจำเป็นเพื่อให้ครอบคลุมหน้าต่างจำกัดการใช้งานที่ใช้งานอยู่ หากบัตรผ่านเริ่มต้นไม่สามารถอ่านนโยบายดังกล่าวได้ ระบบจะข้ามการลบประวัติการใช้งาน

`cleanupExpiredLogs()` รันบัตรผ่านการเก็บรักษา มีกำหนดเวลาหลังจากเซิร์ฟเวอร์เริ่มทำงานจาก `src/instrumentation-node.ts` โดยไม่ต้องรอ ดังนั้นการเริ่มต้นระบบจึงไม่รอให้มีการรวบรวมและลบ `usage_history` backlog ขนาดใหญ่ที่หมดอายุแล้ว บัตรผ่านจะทำงานในพื้นหลังหนึ่ง UTC วันต่อคำสั่งและให้ผลตอบแทนระหว่างวัน (การสรุปและการลบในแต่ละวันยังคงดำเนินการพร้อมกันบน SQLite) และบัตรผ่านการเก็บรักษาที่กำหนดเวลาไว้จะทำให้เป็นอนุกรมด้านหลังแทนที่จะทับซ้อนกัน การรันแต่ละครั้งจะบันทึกเหตุการณ์การตรวจสอบ `compliance.cleanup` ด้วยจำนวนการลบต่อตาราง และบัตรผ่านประวัติการใช้งานจะบันทึกหนึ่งบรรทัดความคืบหน้าต่อวันที่ถูกลบ การตัดบันทึกพร็อกซีเป็นชุด (`BATCH_SIZE = 5000`) เพื่อหลีกเลี่ยงการล็อกการเขียนที่ยาวนาน แถว `call_logs` ที่หมดอายุและแถวเหนือขีดจำกัด `call_logs` จะถูกลบครั้งละ 500 รายการ บัตรผ่านจะส่งผลต่อลูปเหตุการณ์หลังจากแต่ละชุด ดังนั้นคำขอจะได้รับบริการในระหว่างนั้น

การล้างประวัติคำขอด้วยตนเองจะแยกจากการเก็บรักษา หน้าบันทึกคำขอเรียก `POST /api/settings/purge-request-history` ซึ่งจะลบ `call_logs`, `request_detail_logs` ดั้งเดิม และสิ่งประดิษฐ์คำขอในเครื่องภายใต้ `${DATA_DIR}/call_logs/`

ค่าเริ่มต้นถูกกำหนดไว้ใน `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`)

## การเลือกไม่ใช้`noLog` (ต่อคีย์ API )

สามารถตั้งค่าสถานะคีย์API ได้ ดังนั้นการรับส่งข้อมูลการโทรดาวน์สตรีมจะไม่ถูกบันทึก แฟล็กอาศัยอยู่บนตาราง `api_keys` (`no_log INTEGER DEFAULT 0`) และถูกมิเรอร์ลงในชุดหน่วยความจำในหน่วยความจำสำหรับการค้นหาเส้นทางลัด

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

ผู้ช่วยเหลือ (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — สลับรายการในหน่วยความจำ
- `isNoLog(apiKeyId)` — ตรวจสอบบนเส้นทางคำขอ ย้อนกลับไปที่การอ่านแคช 30 วินาทีจาก `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, คั่นด้วยเครื่องหมายจุลภาค) — โหลดล่วงหน้าไว้ในชุดหน่วยความจำในเครื่องขณะบู๊ต; มีประโยชน์เมื่อคุณไม่สามารถสลับคอลัมน์ได้โดยตรง

เหตุการณ์การตรวจสอบด้านการดูแลระบบ (การเข้าสู่ระบบ การเปลี่ยนแปลงผู้ให้บริการ การเรียกเครื่องมือ MCP ฯลฯ)** ไม่** ได้รับผลกระทบจาก `noLog` — การเลือกไม่บันทึกการรับส่งข้อมูลตามคำขอเท่านั้น

### การยกเลิกตามคำขอ (`x-omniroute-no-log`)

ไคลเอนต์สามารถเลือกคำขออนุมานเดียวโดยไม่คงอยู่ของเพย์โหลดโดยไม่ต้องสร้างคีย์เฉพาะ ส่ง `x-omniroute-no-log: true` ตามคำขอ (ยอมรับ `1` และ `yes` โดยไม่คำนึงถึงขนาดตัวพิมพ์) โดยใช้ได้กับทุกเส้นทางตระกูลแชทที่ดำเนินการผ่านตัวจัดการแชท: การแชทเสร็จสิ้น การตอบกลับ ข้อความ การสำเร็จ และเส้นทางที่เข้ากันได้กับ Gemini แถวบันทึกการโทรยังคงเขียนด้วยการประทับเวลา โมเดล ผู้ให้บริการ สถานะ ระยะเวลา และจำนวนโทเค็น แต่ `request_body`, `response_body`, สรุปคำขอ และส่วนของไปป์ไลน์จะถูกละเว้น

ส่วนหัวคือ ORed พร้อมกับแฟล็กคีย์: คีย์ที่ไม่มีการบันทึกจะยังคงไม่มีการบันทึกโดยไม่คำนึงถึงส่วนหัว และส่วนหัวไม่สามารถเปิดใช้งานการบันทึกอีกครั้งสำหรับคีย์ที่ไม่มีการบันทึกได้ ส่วนหัวถูกถอดออกก่อนที่จะส่งต่อคำขอต้นทาง

ส่วนหัวนี้ทำ** ไม่** ปิดใช้งานการแยกหน่วยความจำหรือแคชความหมาย ส่ง `x-omniroute-no-memory: true` และ `x-omniroute-no-cache: true` ไปข้างๆ เมื่อคำขอต้องไม่มีเนื้อหาอยู่ในระบบย่อยเหล่านั้นด้วย

## REST API

| จุดสิ้นสุด                      | วิธี    | คำอธิบาย                               | การรับรองความถูกต้อง |
| --------------------------- | ----- | ------------------------------------- | ----------------- |
| `/api/compliance/audit-log` | `GET` | รายการตรวจสอบผู้ดูแลระบบแบ่งหน้าพร้อมตัวกรอง | การจัดการ          |
| `/api/mcp/audit`            | `GET` | รายการตรวจสอบเครื่องมือ MCP ที่มีการแบ่งหน้า  | (เปิด-sse)         |
| `/api/mcp/audit/stats`      | `GET` | สถิติการตรวจสอบ MCP แบบรวม              | (เปิด-sse)         |

ไม่มีการจัดส่งปลายทางการส่งออก CSV ในวันนี้ การส่งออก — จากแดชบอร์ดหรือสอบถามฐานข้อมูล SQLite โดยตรง

### กำลังสอบถาม `/api/compliance/audit-log`

พารามิเตอร์การสืบค้นที่รองรับ (ไม่บังคับทั้งหมด ใช้การจับคู่ `LIKE %value%` สำหรับตัวกรองข้อความ):

- `action`, `actor`, `target`, `resourceType` (หรือ `resource_type`), `status`, `requestId` (หรือ `request_id`)
- `from` / `since`, `to` / `until` — ISO การประทับเวลา หรือวันที่เพียงอย่างเดียว (`YYYY-MM-DD`) วันที่เพียงอย่างเดียวเริ่มต้นตอนเที่ยงคืน UTC ใน `from` / `since` และรวมทั้งวันนั้นใน UTC ใน `to` / `until`
- `limit` (ค่าเริ่มต้น `50`, ขั้นต่ำ `1`, สูงสุด `500`)
- `offset` (ค่าเริ่มต้น `0`, สูงสุด `10_000`)

การตอบสนองคืออาร์เรย์ JSON ข้อมูลเมตาการแบ่งหน้าจะถูกส่งกลับในส่วนหัว: `x-total-count`, `x-page-limit`, `x-page-offset`

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## แดชบอร์ด

แดชบอร์ดแสดงข้อมูลการตรวจสอบที่ **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) โดยหน้าดังกล่าวมีสองแท็บ:

- **การปฏิบัติตามข้อกำหนด** (`ComplianceTab.tsx`) — เหตุการณ์การตรวจสอบของผู้ดูแลระบบจาก
  `/api/compliance/audit-log` กรองตามประเภทเหตุการณ์ ระดับความรุนแรง (ข้อมูล / คำเตือน
  / วิกฤต ซึ่งอนุมานจาก action + status) และช่วงวันที่ โดยระดับความรุนแรงจะ
  คำนวณฝั่งไคลเอนต์จากสตริง action/status
- **MCP** (`McpAuditTab.tsx`) — การตรวจสอบเครื่องมือ MCP จาก `/api/mcp/audit` พร้อม
  ตัวกรองตามชื่อเครื่องมือและสถานะสำเร็จ/ล้มเหลว

ทั้งสองแท็บแบ่งหน้าโดยใช้ขนาดหน้าที่ `50` (การปฏิบัติตามข้อกำหนด) และ `25` (MCP)

## ตัวช่วยสำหรับข้อมูลรับรองของผู้ให้บริการ

`src/lib/compliance/providerAudit.ts` มีตัวช่วยในการจัดรูปแบบข้อมูลซึ่งใช้โดย
route สำหรับการจัดการผู้ให้บริการเมื่อมีการส่งเหตุการณ์เกี่ยวกับข้อมูลรับรอง:

- `summarizeProviderConnectionForAudit(connection)` — ลบ `apiKey`,
  `accessToken`, `refreshToken`, `idToken` และ
  `providerSpecificData.consoleApiKey` ออกก่อนเขียนสแนปช็อตการเชื่อมต่อลงใน
  `details`
- `getProviderAuditTarget(connection)` — ประกอบสตริง
  `"<provider>:<name|id>"` ที่คงที่สำหรับฟิลด์ `target`
- `extractProviderWarnings(...payloads)` — สแกนการตอบกลับของผู้ให้บริการเพื่อหา
  คำเตือนด้านนโยบาย/ความปลอดภัย (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) และ
  แสดงผลการตรวจพบสูงสุด 5 รายการ โดยแต่ละรายการจะถูกตัดให้เหลือ 400 อักขระ

## แนวทางปฏิบัติที่ดีที่สุด

- ทำเครื่องหมาย API key ที่จัดการ PII (ข้อมูลทางกฎหมาย การแพทย์ ฯลฯ) ด้วย `noLog: true`
- ปรับแต่ง `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` ให้ตรงกับ
  นโยบายการเก็บรักษาข้อมูลของคุณ โดยค่าเริ่มต้น 7 วันเป็นค่าที่รัดกุม
- ส่งออกตารางการตรวจสอบไปไว้นอกแพลตฟอร์ม (`sqlite3 dump`) ตามรอบเวลาใดก็ตาม
  ที่โปรแกรมการปฏิบัติตามข้อกำหนดของคุณกำหนด — ไม่มีระบบจัดเก็บถาวรในตัว
- ติดตามจำนวน `auth.login.failed` และ `auth.login.locked` เพื่อตรวจจับ
  การโจมตีแบบ brute-force
- เมื่อเพิ่ม endpoint สำหรับผู้ดูแลระบบใหม่ ให้เรียก `logAuditEvent({ ... })` ด้วยสตริง action
  แบบ `domain.verb.outcome` ที่คงที่ และส่งบริบทของคำขอผ่าน
  `getAuditRequestContext(request)` เพื่อให้บันทึก IP และ `requestId`
  โดยอัตโนมัติ

## ดูเพิ่มเติม

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — การปกปิด PII, การแทรกพรอมต์
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — แค็ตตาล็อกเครื่องมือและขอบเขตของ MCP
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — เอกสารอ้างอิงตัวแปรสภาพแวดล้อมฉบับเต็ม
- ซอร์ส: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
