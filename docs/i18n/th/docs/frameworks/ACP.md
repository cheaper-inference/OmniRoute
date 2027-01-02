# ACP registry and registered CLI launchers (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute แยก **การค้นหา CLI**, **Agent Client Protocol แบบเนทีฟ** และ
**อะแดปเตอร์ stdio แบบเดิม** ออกจากกัน การพบไบนารีที่ติดตั้งแล้วไม่ได้พิสูจน์ว่า
มีการยืนยันตัวตน ความเข้ากันได้ของโมเดล หรือความพร้อมในการจัดการพรอมต์

แดชบอร์ดใช้ `GET /api/acp/agents` และ `POST /api/acp/agents` สำหรับคลังรายการ
และการลงทะเบียนเอเจนต์แบบกำหนดเอง เส้นทางเหล่านี้เป็นเส้นทางการจัดการเฉพาะภายในเครื่อง ไม่ใช่
API สาธารณะสำหรับสร้างโปรเซสหรือส่งพรอมต์ `AcpManager` ภายใน
จะไม่กลายเป็นทางเลือกสำรองของผู้ให้บริการ HTTP โดยอัตโนมัติ

## สัญญาที่ลงทะเบียน

`config/cli-tools-manifest.json` เป็นแหล่งที่มาของความจริงสำหรับไบนารีการเรียกใช้งาน อาร์กิวเมนต์ และโหมดแบ็กเอนด์ในตัว รีจิสทรีได้รับคำจำกัดความจากรายการนั้น การตรวจจับถูกแคชเป็นเวลา 60 วินาที

- `acp`: สัญญา Gemini เปิดตัว `gemini --acp` รายการ Antigravity CLI (`agy`) ที่แยกกันจะตรวจสอบ `agy --version` และเรียกทำงาน `agy acp` ทั้งสองใช้ ACP JSON-RPC ที่คั่นด้วยการขึ้นบรรทัดใหม่ผ่าน TypeScript SDK อย่างเป็นทางการ
- `stdio-adapter`: สัญญาที่ลงทะเบียนอื่นๆ จะยังคงใช้อะแดปเตอร์ newline-input, stdout-output แบบเดิม ระยะเวลาไม่ได้ใช้งานเอาต์พุตสองวินาทีจะสิ้นสุดการตอบสนอง อะแดปเตอร์นี้ทำ** ไม่** รับรองการสนับสนุน ACP ดั้งเดิมสำหรับ CLIs เหล่านั้น

ดูเอกสารการเปิดตัวอย่างเป็นทางการสำหรับ [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) และ [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) ไคลเอ็นต์ใช้ [ACP SDK อย่างเป็นทางการ](https://github.com/agentclientprotocol/typescript-sdk) สำหรับการกำหนดค่าเริ่มต้น การสร้างเซสชัน คำร้องขอพร้อมต์ การแจ้งเตือน และการยกเลิก

คำจำกัดความของเอเจนต์แบบกำหนดเองยังคงเป็นสัญญาการเปิดตัวที่ควบคุมโดยผู้ดูแลระบบ การลงทะเบียนไบนารี่และอาร์กิวเมนต์ให้สิทธิ์ในการประมวลผลสิทธิ์การดำเนินการในเครื่องของผู้ใช้เซิร์ฟเวอร์ การลงทะเบียนไม่ใช่แซนด์บ็อกซ์ โพรบเวอร์ชันยอมรับเฉพาะไฟล์เรียกทำงานที่ลงทะเบียนไว้และแฟล็กเวอร์ชันที่รู้จักเท่านั้น

## API การเปิดตัวภายใน

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` แก้ไขไฟล์เรียกทำงานและอาร์กิวเมนต์จากคำจำกัดความที่ลงทะเบียนไว้ และยอมรับ `cwd` และ `env` เป็นตัวเลือกการเรียกใช้งาน รหัสแอปพลิเคชันที่เชื่อถือได้สามารถส่งผ่านอาร์กิวเมนต์ที่สามแยกต่างหากด้วย `httpMcpServers` และการเรียกกลับการอัปเดตเครื่องมือสำหรับเซสชันดั้งเดิม เงินช่วยเหลือเริ่มต้นว่างเปล่า เอเจนต์ต้องโฆษณาการสนับสนุน HTTP MCP ก่อนที่จะได้รับตัวอธิบายเซิร์ฟเวอร์ใดๆ ใน `session/new` ผู้จัดการจะรับเงินช่วยเหลือเมื่อเปิดตัวและใช้ค่าเดียวกันสำหรับการสร้างเซสชัน การเปิดตัวของ Antigravity ใช้ `--process-per-session` สำหรับทุนดังกล่าว

รายการย่อยสืบทอดระบบปฏิบัติการ เทอร์มินัล สถานที่ และใบรับรองที่อนุญาตเหมือนกับตัวเรียกใช้งาน CLI ข้อมูลลับ Server/provider จะไม่ถูกคัดลอกจากสภาพแวดล้อมหลัก ข้อมูลรับรองที่จำเป็นโดย CLI ที่เลือกจะต้องส่งผ่านอย่างชัดเจนหรือระบุผ่านการรับรองความถูกต้องในเครื่องของ CLI นั้น เด็กยังคงมีสิทธิ์ระบบไฟล์ของผู้ใช้ในเครื่องและอาจอ่านการกำหนดค่าของตัวเองได้

## วงจรชีวิตและขีดจำกัดดั้งเดิม

1. วางไข่ไบนารีที่ลงทะเบียน เริ่มต้น ACP และสร้างเซสชันที่รูทที่ไดเร็กทอรีการทำงานที่เลือก การเริ่มต้นมีขีดจำกัดสิบวินาที
2. ส่งข้อความแจ้งและรวบรวมการแจ้งเตือนทางข้อความสำหรับเซสชันนั้นเท่านั้น `sendPromptResult` ส่งคืนข้อความที่บันทึกไว้และเหตุผลที่รายงานในการตอบกลับ RPC พร้อมท์ดั้งเดิม `sendPrompt` ส่งคืนข้อความสำหรับแบ็กเอนด์อย่างใดอย่างหนึ่ง
3. ใช้กำหนดเวลาพร้อมท์เดียว รวมถึงการกำหนดค่าเริ่มต้นที่ยังไม่เสร็จสิ้น ค่าเริ่มต้นคือ 120 วินาที พร้อมท์ที่เกิดขึ้นพร้อมกันในกระบวนการเดียวกันจะถูกปฏิเสธ
4. ในการหมดเวลาดั้งเดิม ให้ลอง `session/cancel` และยุติกระบวนการ หน้าต่างที่มีขอบเขต 100 ms ช่วยให้สามารถล้างการแจ้งเตือนก่อนที่จะยุติ
5. ปิดสถานะการขนส่งและลบเซสชันเมื่อการกำหนดค่าเริ่มต้นล้มเหลว การเชื่อมต่อปิด กระบวนการออก หรือผู้เรียกปิดการทำงาน

คำขออนุญาตเครื่องมือถูกปฏิเสธ ไม่มีการโฆษณาความสามารถของระบบไฟล์หรือเทอร์มินัลไคลเอ็นต์ ข้อจำกัดเหล่านี้จะไม่แซนด์บ็อกซ์ไบนารีย่อยหรือแทนที่การตั้งค่าการให้สิทธิ์ของ CLI เอง

ทั้งข้อความดั้งเดิมและ stdout/stderr แบบดั้งเดิมจะรักษาอักขระได้สูงสุด 1 MiB โดยคงเอาต์พุตใหม่ล่าสุดไว้พร้อมการแจ้งเตือนการตัดทอน แต่ละ wire frame ดั้งเดิมจะถูกจำกัดไว้ที่ 2 MiB ไบต์ ก่อนที่จะแยกวิเคราะห์ SDK บัฟเฟอร์รีเซ็ตต่อพร้อมท์

`kill(sessionId)` ส่ง SIGTERM จากนั้น SIGKILL หลังจากผ่านไปห้าวินาทีหากกระบวนการยังไม่ออก การหมดเวลาพร้อมท์แบบเดิมจะปล่อยตัวฟังและตัวจับเวลา แต่ปล่อยให้เซสชันพร้อมใช้งานสำหรับพร้อมท์อื่น ผู้โทรยังคงรับผิดชอบต่อ `kill()` หรือ `killAll()` เมื่อดำเนินการเสร็จสิ้น

## เหตุการณ์และการตรวจสอบ

ผู้จัดการส่งเสียง `stdout`, `stderr` และ `exit` โดยแต่ละรายการมี `sessionId` `sessionError` รายงานข้อผิดพลาดในการขนส่งที่ถูกสุขลักษณะ เหตุการณ์ `error` ที่เข้ากันได้จะถูกส่งออกมาเมื่อมีสมาชิกเท่านั้น ดังนั้นไบนารีที่หายไปจึงไม่ทำให้เกิดข้อผิดพลาด EventEmitter ที่ไม่สามารถจัดการได้

การเรียกกลับการอัปเดตเครื่องมือทางเลือกจะสังเกตการแจ้งเตือน `tool_call` และ `tool_call_update` สำหรับเทิร์นปัจจุบันของเซสชันเริ่มต้น การอัปเดตแต่ละครั้งจะมีการเรียกเครื่องมือ ID และอาจรวมถึงผลลัพธ์หรือข้อมูลข้อผิดพลาด ผู้ปฏิบัติงานทำการเรียกเครื่องมือและรับผลลัพธ์โดยตรง ถือว่าเพย์โหลดที่สังเกตทั้งหมดเป็นข้อมูลที่ไม่น่าเชื่อถือ

- `getSession(sessionId)` ส่งคืนเซสชันที่ได้รับการจัดการหรือ `undefined`
- `getActiveSessions()` ไม่รวมเซสชันที่หยุดหรือหยุด
- `sendInput(sessionId, input)` ใช้ได้เฉพาะกับอะแด็ปเตอร์รุ่นเก่าเท่านั้น Native ACP ปฏิเสธอินพุตดิบเพื่อปกป้องสตรีม JSON-RPC
- `killAll()` ยุติทุกเซสชันที่จัดการโดยอินสแตนซ์นั้น

## ขอบเขตการตรวจสอบความถูกต้อง

ฟิกซ์เจอร์แบบกำหนดผลลัพธ์แน่นอนครอบคลุมการจับมือแบบเนทีฟ เอาต์พุตข้อความ การปฏิเสธ
สิทธิ์ การยกเลิก พรอมต์ที่ทำงานพร้อมกัน การเริ่มต้นที่ล้มเหลว การสิ้นสุดของโปรเซส
ขีดจำกัดเอาต์พุต และการแยกความลับออกจากกัน รวมถึงยังครอบคลุมกรณีถดถอยเดิม
ของบัฟเฟอร์/ลิสเทนเนอร์ การทดสอบเหล่านี้ไม่ได้แสดงให้เห็นถึงการเข้าสู่ระบบ Gemini จริง
หรือการอนุมานผ่านผู้ให้บริการที่สำเร็จ ซึ่งต้องใช้การทดสอบแบบ smoke test ที่ได้รับอนุญาต
แยกต่างหากในสภาพแวดล้อมเป้าหมาย

## เอกสารที่เกี่ยวข้อง

- [โปรโตคอลเอเจนต์](./AGENT_PROTOCOLS_GUIDE.md)
- [สัญญาการเรียกใช้งาน CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [เครื่องมือ CLI](../reference/CLI-TOOLS.md)
- [เซิร์ฟเวอร์ A2A](./A2A-SERVER.md)
- [เอเจนต์บนคลาวด์](./CLOUD_AGENT.md)
