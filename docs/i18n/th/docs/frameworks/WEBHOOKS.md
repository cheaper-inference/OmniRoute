# Webhooks (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **ที่มาของความจริง:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute สามารถยิง HTTP webhooks บนกิจกรรมแพลตฟอร์มได้ ใช้เพื่อทำงานร่วมกับ Slack, PagerDuty, Datadog บริการแจ้งเตือนภายใน หรือตัวรับ HTTP ใดๆ

ผู้มอบหมายงานลงนามการจัดส่งแต่ละครั้งด้วย HMAC-SHA256 ลองอีกครั้งเมื่อเกิดความล้มเหลวชั่วคราว ติดตามความสมบูรณ์ของการจัดส่งต่อเว็บฮุค และปิดใช้งานตำแหน่งข้อมูลอัตโนมัติที่ล้มเหลวอย่างต่อเนื่อง

## กิจกรรมที่รองรับ

ประเภท `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) กำหนดเหตุการณ์ที่สนับสนุน:

| เหตุการณ์                 | ไฟไหม้เมื่อ                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------------------- |
| `request.completed`       | คำขอพร็อกซีเสร็จสมบูรณ์แล้ว                                                                              |
| `request.failed`          | คำขอพร็อกซีล้มเหลวหลังจากทั้งหมด retries/fallback                                                        |
| `quota.exceeded`          | คีย์ API ข้ามเกณฑ์ budget/quota                                                                          |
| `proxy.set_aside`         | สมาชิกกลุ่มพร็อกซีถูกกันไว้หลังจากการปฏิเสธซ้ำแล้วซ้ำอีก (การเปลี่ยนผ่านเท่านั้น)                        |
| `proxy.pool.exhausted`    | สมาชิกของขอบเขตพูลพร็อกซีทุกคนถูกกันไว้                                                                  |
| `provider.reset_redeemed` | ใช้การรีเซ็ตแบบธนาคารโดยอัตโนมัติเพื่อแลกเครดิตการรีเซ็ตหรือการรีเซ็ตเซสชันรายสัปดาห์ Claude             |
| `provider.exhausted`      | ทุกบัญชีของผู้ให้บริการกำลังเย็นลง (สูงสุดหนึ่งครั้งต่อผู้ให้บริการทุกๆ 10 นาที)                         |
| `connection.auth_failed`  | บัญชีหนึ่งไม่ผ่านการรับรองความถูกต้องหรือต้องมีการรับรองความถูกต้องอีกครั้ง (ต้องสมัครสมาชิกอย่างชัดเจน) |
| `token.refresh_failed`    | การรีเฟรชโทเค็น OAuth ล้มเหลวสำหรับการเชื่อมต่อของผู้ให้บริการ (ต้องสมัครสมาชิกอย่างชัดเจน)              |
| `test.ping`               | เหตุการณ์สังเคราะห์ที่ใช้โดยจุดสิ้นสุดการทดสอบ                                                           |

การสมัครสมาชิกยอมรับ `"*"` สำหรับกิจกรรมมาตรฐาน เพิ่ม `"token.refresh_failed"` อย่างชัดเจนเพื่อรับการแจ้งเตือนการรีเฟรช OAuth รวมถึงเมื่อสมัครสมาชิกด้วย `"*"` การแจ้งเตือนการรีเฟรชจะมีผู้ให้บริการ การเชื่อมต่อ ID และการจัดหมวดหมู่ `refresh_failed` แบบคงที่ ไม่รวมรายละเอียดข้อมูลรับรองและข้อผิดพลาดอัปสตรีม

> หมายเหตุ: โปรแกรมเลือกจ่ายงาน API เป็นแบบต่อสาย แต่ไซต์การโทรจริงสำหรับเหตุการณ์ที่ไม่ใช่`test.ping` บางรายการยังคงเชื่อมโยงอยู่ ตรวจสอบ `grep dispatchEvent` เพื่อดูว่าเส้นทางใดเรียกใช้โปรแกรมเลือกจ่ายงานในรีลีสของคุณ

### `connection.auth_failed`

ตั้งชื่อบัญชีหนึ่ง (การเชื่อมต่อ) ของกลุ่มผู้ให้บริการที่ไม่ผ่านการรับรองความถูกต้อง เพื่อให้ผู้ปฏิบัติงานเรียนรู้เกี่ยวกับการเข้าสู่ระบบที่ถูกเพิกถอนในขณะที่เราเตอร์ยังคงให้บริการลูกค้าจากบัญชีอื่นๆ แหล่งที่มาสองแห่งส่งมา:

- `stage: "request"`: คำขอสดได้รับคำตัดสินการตรวจสอบสิทธิ์ 401/403 สำหรับบัญชีนี้ และเราเตอร์ก็ดำเนินต่อไป สูงสุดหนึ่งครั้งต่อบัญชีทุกๆ 10 นาที คำขอที่มีการรีเฟรชโทเค็นทันเวลาและลองอีกครั้งไม่สำเร็จจะไม่ส่งสิ่งใดเลย
- `needsReauth: true`: สถานะของบัญชีถูกย้ายไปที่ `expired` (โทเค็นการรีเฟรชที่ถูกปฏิเสธ, โทเค็นการรีเฟรชที่หายไป, การเข้าสู่ระบบที่ถูกเพิกถอน) ส่งครั้งเดียวต่อตอน ไม่เคยหักล้าง; `stage` คือ `"request"` เมื่อคำขอสดพักบัญชีไว้ และ `"refresh"` สำหรับการรีเฟรชเบื้องหลังและการตรวจสุขภาพ ไม่มีการรายงานผู้ให้บริการที่เกษียณอายุแล้ว

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` คือชื่อที่แสดงของการเชื่อมต่อ หรืออีเมลที่ถูกมาสก์ `code` เป็นรหัสเครื่องแบบสั้น (รหัสข้อผิดพลาดอัปสตรีมหรือคลาสข้อผิดพลาดของ OmniRoute) ข้อความอิสระถูกทิ้ง เพย์โหลดไม่เคยมีโทเค็น โทเค็นการรีเฟรช หรือเนื้อหาการตอบสนองอัปสตรีม

เช่นเดียวกับ `token.refresh_failed` กิจกรรมนี้ไม่ครอบคลุมอยู่ในการสมัครสมาชิก `*` : webhook จะได้รับเฉพาะเมื่อรายการกิจกรรมชื่อ `connection.auth_failed` เท่านั้น

## สถาปัตยกรรม

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

ผู้ปฏิบัติงานเริ่มต้นด้วยเซิร์ฟเวอร์ Node.js และดำเนินการต่อโดยรอการส่งมอบหลังจากรีสตาร์ท การจัดส่งแต่ละครั้งที่อยู่ในคิวจะมี `X-Webhook-Id` เท่ากันในความพยายามทั้งหมด การรีสตาร์ทหลังจากที่ผู้รับยอมรับคำขอ และก่อนที่ SQLite จะบันทึก ผลลัพธ์อาจทำให้เกิดการซ้ำกัน ผู้รับสามารถใช้ ID เพื่อขจัดข้อมูลซ้ำซ้อนได้

## การลงนามด้วย HMAC

เมื่อ webhook มี `secret` OmniRoute จะลงนาม body แบบ JSON และส่ง:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ชื่อ header ใช้คำนำหน้า `X-Webhook-*` (ไม่ใช่ `X-OmniRoute-*`) ค่าลายเซ็น
> อยู่ในรูปแบบ `sha256=<hex>` — ให้ตรวจสอบคำนำหน้าทั้งหมดด้วย

หากเรียก `createWebhook` โดยไม่มี secret โมดูล DB จะสร้าง secret ให้
(`whsec_<48 hex>`) ดังนั้น webhook ทั้งหมดจะถูกลงนามโดยค่าเริ่มต้น

### การตรวจสอบที่ฝั่งตัวรับ

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ตรวจสอบกับเนื้อหาคำขอ **ดิบ** เสมอ ก่อนแปลง JSON ใดๆ

## นโยบายการลองซ้ำและความล้มเหลว

การจัดส่งที่อยู่ในคิวใช้นโยบายต่อไปนี้:

- หมดเวลา 10 วินาทีต่อความพยายาม (`AbortController`)
- HTTP 2xx นับเป็นความสำเร็จ
- HTTP 4xx และปลายทางที่ถูกบล็อกล้มเหลวโดยไม่ต้องลองอีกครั้ง การเปลี่ยนเส้นทางจะถูกตรวจสอบโดยตัวป้องกัน URL ขาออกในแต่ละการกระโดด
- ข้อผิดพลาด HTTP 5xx และเครือข่ายถูกลองใหม่โดยใช้ Exponential Backoff: `2^attempt * 1000 ms` (1s, 2s, 4s)
- หลังจากพยายามสี่ครั้ง การจัดส่งจะถูกบันทึกว่าล้มเหลว
- การจัดส่งแต่ละครั้งจะอัปเดต `last_triggered_at`, `last_status` และรีเซ็ตหรือเพิ่ม `failure_count`
- Webhook ที่มี `failure_count >= 10` ถูกปิดใช้งานโดยอัตโนมัติ

## ฐานข้อมูล

ตาราง `webhooks` (การโยกย้าย `011_webhooks.sql`):

| คอลัมน์             | พิมพ์   | หมายเหตุ                                             |
| ------------------- | ------- | ---------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                 |
| `url`               | TEXT    | ปลายทาง URL                                          |
| `events`            | TEXT    | อาร์เรย์JSON ; `["*"]` เริ่มต้น                      |
| `secret`            | TEXT    | ความลับ HMAC (สร้างขึ้นอัตโนมัติหากไม่ได้รับ)        |
| `enabled`           | INT     | 0/1; ค่าเริ่มต้นเป็น 1                               |
| `description`       | TEXT    | ป้ายกำกับของมนุษย์ที่เป็นตัวเลือก                    |
| `created_at`        | TEXT    | `datetime('now')`                                    |
| `last_triggered_at` | TEXT    | อัปเดตทุกครั้งที่พยายามจัดส่ง                        |
| `last_status`       | INT     | สถานะ HTTP ของความพยายามครั้งล่าสุด (0 เครือข่าย = ) |
| `failure_count`     | INT     | รีเซ็ตเป็น 0 เมื่อสำเร็จ + 1 เมื่อล้มเหลว            |

ประวัติการจัดส่งจะยังคงอยู่ในตาราง `webhook_deliveries` เฉพาะ (การโยกย้าย `069_webhook_deliveries.sql`) เมื่อการส่งมอบถึงผลลัพธ์สุดท้าย นอกเหนือจากตัวนับรวมในแถว `webhooks` ตาราง `webhook_delivery_queue` จะจัดเก็บเพย์โหลดที่ค้างอยู่ จำนวนความพยายาม และกำหนดการลองอีกครั้งจนกว่าจะเสร็จสิ้น ข้อมูลเมตาชนิด (Slack / Discord / Telegram / custom payload Transformers) ถูกเพิ่มโดย `070_webhooks_kind_metadata.sql`

## REST API

endpoint ทั้งหมดต้องใช้การยืนยันตัวตนสำหรับการจัดการ (`requireManagementAuth`)

| Endpoint                        | Method | คำอธิบาย                                  |
| ------------------------------- | ------ | ----------------------------------------- |
| `/api/webhooks`                 | GET    | แสดงรายการ webhook (ปกปิดข้อมูลลับ)       |
| `/api/webhooks`                 | POST   | สร้าง webhook                             |
| `/api/webhooks/[id]`            | GET    | รายละเอียด webhook (ข้อมูลลับแบบเต็ม)     |
| `/api/webhooks/[id]`            | PUT    | อัปเดตฟิลด์                               |
| `/api/webhooks/[id]`            | DELETE | ลบ                                        |
| `/api/webhooks/[id]/test`       | POST   | ส่ง `test.ping` (ไม่ลองใหม่)              |
| `/api/webhooks/[id]/deliveries` | GET    | การพยายามส่งล่าสุดของ webhook หนึ่งรายการ |
| `/api/webhooks/validate-url`    | POST   | ตรวจสอบ URL ล่วงหน้า (การป้องกัน SSRF)    |

`GET /api/webhooks` จะปกปิดข้อมูลลับเป็น `<first 10 chars>...` เพื่อหลีกเลี่ยงการรั่วไหล
บนหน้ารายการ ให้ใช้ GET ของ `[id]` เมื่อต้องการข้อมูลลับจริงๆ

### สร้าง webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "การแจ้งเตือน Slack"
  }'
```

หากไม่ได้ระบุ `secret` เซิร์ฟเวอร์จะสร้างข้อมูลลับ `whsec_<hex>` และส่งคืน
ในผลลัพธ์การตอบกลับ

### ทดสอบ webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

ส่งคืน `{ delivered, status, error }` โดยจะไม่มีการลองใหม่ — มีประโยชน์สำหรับ
การตรวจสอบอย่างรวดเร็วว่าฝั่งผู้รับยอมรับ payload และลายเซ็นหรือไม่

## แดชบอร์ด

หน้าแดชบอร์ดที่ `/dashboard/webhooks` (ดู
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) มีความสามารถดังต่อไปนี้:

- สร้าง/แก้ไข webhook พร้อมตัวเลือกเหตุการณ์
- ตัวบ่งชี้สถานะ (ทำงาน / ไม่ทำงาน / เกิดข้อผิดพลาด) โดยอิงจาก `enabled`,
  `failure_count` และ `last_status`
- ทดสอบการส่งได้ในคลิกเดียว
- สลับเปิด/ปิดด้วยตนเอง

## ตัวอย่าง Payload

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

รูปแบบฟิลด์สำหรับเหตุการณ์ที่ไม่ใช่ `test.ping` ถูกกำหนดโดยตำแหน่งการเรียกใช้ที่ส่ง
เหตุการณ์เหล่านั้น ให้ถือว่าออบเจ็กต์ `data` รองรับการเปลี่ยนแปลงในอนาคต (เพิ่มฟิลด์ได้ แต่อย่าพึ่งพา
การไม่มีอยู่ของฟิลด์)

## แนวทางปฏิบัติที่ดีที่สุด

- **ตรวจสอบลายเซ็นของการส่งทุกครั้ง** เทียบกับเนื้อหาดิบของคำขอ — เพื่อป้องกัน
  POST ปลอมจากผู้ที่คาดเดา URL ของ webhook ของคุณได้
- **ตอบกลับด้วย 2xx ภายในประมาณ 5 วินาที** — ตัวจัดส่งจะหมดเวลาที่ 10 วินาที ตัวรับที่ช้า
  จะใช้โควตาการลองส่งซ้ำและทำให้ `failure_count` เพิ่มขึ้น
- **ทำให้ตัวจัดการเป็น idempotent** — การลองส่งซ้ำและความหมายของการส่งแบบอย่างน้อยหนึ่งครั้ง
  หมายความว่าอาจเกิดข้อมูลซ้ำได้
- **สมัครรับเหตุการณ์ให้น้อยที่สุด** — ระบุเฉพาะเหตุการณ์ที่คุณใช้งานจริงเท่านั้น `"*"` จะ
  เพิ่มภาระให้กับตัวรับที่คุณไม่ได้ควบคุม
- **เฝ้าดู `failure_count`** — endpoint จะถูกปิดใช้งานโดยอัตโนมัติเมื่อเกิดข้อผิดพลาดติดต่อกัน 10 ครั้ง
  รีเซ็ตโดยเรียก `PUT /api/webhooks/[id]` พร้อม `enabled: true`
  หลังจากแก้ไขตัวรับแล้ว
- **หมุนเวียน secret เป็นระยะ** — ใช้ `PUT` เพื่อกำหนด `secret` ใหม่ นำค่าใหม่ไปใช้
  ที่ตัวรับ และยืนยันผ่าน endpoint สำหรับการทดสอบ

## ดูเพิ่มเติม

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ขอบเขตทั้งหมดของ API สำหรับการจัดการ
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ความหมายของ circuit breaker / cooldown
  ที่อยู่เบื้องหลังข้อผิดพลาดของ provider ซึ่งแสดงผ่าน `request.failed`
- ซอร์ส: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
