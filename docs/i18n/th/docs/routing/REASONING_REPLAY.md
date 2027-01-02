# REASONING_REPLAY (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **ที่มาของความจริง:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute จับภาพผู้ช่วย `reasoning_content` ที่สร้างโดยโมเดลโหมดการคิด และเล่นซ้ำอย่างโปร่งใสในคำขอแบบหลายเทิร์นเมื่อผู้ให้บริการอัปสตรีมต้องการ วิธีนี้จะกำจัดข้อผิดพลาด HTTP 400 ที่ผู้ให้บริการที่เข้มงวดเกิดขึ้นเมื่อประวัติการสนทนาของลูกค้าขาดเหตุผลของเทิร์นก่อนหน้า

## ทำไมถึงมีสิ่งนี้

ผู้ให้บริการโหมดการคิดหลายรายปฏิเสธการติดตามผล เว้นแต่ว่า** ข้อความผู้ช่วยก่อนหน้ามี `reasoning_content` ดั้งเดิมด้วย** . อัปสตรีมส่งคืน 400 พร้อมข้อความเช่น:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

แต่ไคลเอนต์ทั่วไป (Cursor, Cline, Roo Code, OpenAI SDK) ดึง `reasoning_content` ออกจากประวัติที่พวกเขาเล่นซ้ำ OmniRoute กู้คืนจากแคชฝั่งเซิร์ฟเวอร์ ดังนั้นคำขอที่อัปสตรีมเห็นจึงสอดคล้องกัน ปัญหา #1628 ทำให้เกิดความคงอยู่ memory/SQLite แบบไฮบริด ดังนั้นแคชจึงรอดพ้นจากการรีสตาร์ทกระบวนการ

## สถาปัตยกรรม

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

การจับภาพเกิดขึ้นใน `open-sse/handlers/chatCore.ts` (สองไซต์ ที่ไซต์การโทร `cacheReasoningFromAssistantMessage` สองแห่ง) การเล่นซ้ำเกิดขึ้นใน `open-sse/translator/index.ts` หลังจากการบังคับสคีมา แต่ก่อนที่จะส่ง

รายการการเรียกเครื่องมือจะถูกเก็บไว้ภายใต้ `buildToolCallCacheKey()` ซึ่งเป็นส่วนย่อยของขอบเขตคำขอ ผู้ให้บริการและโมเดล และรหัสการเรียกเครื่องมือ ดังนั้น id เดียวกันที่ใช้โดยคีย์ API เซสชัน หรือเป้าหมายอื่นจะไม่เลือกหรือเขียนทับรายการ ขอบเขตมาจาก `buildReasoningCacheScope()`: รหัสคีย์ API บวกกับคีย์เซสชันเมื่อคำขอมี คอลัมน์ `tool_call_id` และแดชบอร์ดจึงแสดงรายการย่อยนี้สำหรับรายการเหล่านั้น ทั้งการบันทึกและเล่นซ้ำใช้ข้อมูลระบุตัวตน provider/model ที่ร้องขอ ก่อนที่นามแฝงวงจรการใช้งานหรือการปรับมาตรฐานตัวแปรความพยายามจะเปลี่ยนโมเดลอัปสตรีม ดังนั้นทั้งสองฝ่ายจึงคีย์และตรวจสอบความถูกต้องของรายการเดียวกัน

การเลี้ยวของผู้ช่วยแบบธรรมดา (ไม่ใช่การเรียกใช้เครื่องมือ) จะมีการคีย์ที่แตกต่างกัน: `buildAssistantMessageCacheKey()` ย่อยขอบเขตเซสชัน ผู้ให้บริการ และโมเดล บวกกับการถอดเสียงรูปแบบ OpenAI ที่ทำให้เป็นมาตรฐานจนถึงเทิร์นนั้น เนื่องจาก DeepSeek ต้องการเหตุผลของ _every_ ก่อนเทิร์นเมื่อมี `tools` ปรากฏ สำหรับเป้าหมาย Responses-API (เช่น `opencode-go/deepseek-v4-flash` ที่ถูกกำหนดเส้นทางไปยัง `/responses`) ส่วนอัปสตรีมจะมี `input` ไม่ใช่ `messages` ดังนั้น `translateRequest()` (`open-sse/translator/index.ts`) จะรายงานการถอดเสียง Pivot ที่ย่อยผ่านตัวเลือกการโทรกลับ และไซต์ที่จับภาพจะย่อยการถอดเสียงเดียวกันนั้น บัตรผ่านการเล่นซ้ำของ Responses ทำงานบน OpenAI pivot สำหรับทุกรูปแบบต้นฉบับ ดังนั้นไคลเอ็นต์ Anthropic Messages (Claude → OpenAI → Responses) จะถูกเล่นซ้ำด้วยเช่นกัน

## พื้นที่เก็บข้อมูล — หน่วยความจำไฮบริด + SQLite

เส้นทางลัดใช้ `Map` ในหน่วยความจำ (LRU-by-creation) ที่สนับสนุนโดยตาราง SQLite สำหรับการกู้คืนข้อขัดข้องและการมองเห็นแดชบอร์ด

| ชั้น         | การนำไปปฏิบัติ                                    | วัตถุประสงค์                          |
| ---------- | ---------------------------------------------- | ---------------------------------- |
| หน่วยความจำ | `Map` ใน `open-sse/services/reasoningCache.ts` | การค้นหาที่รวดเร็ว ขับไล่ที่เก่าแก่ที่สุดที่ 200  |
| DB         | ตาราง `reasoning_cache` (`src/lib/db/`)        | ยังคงมีอยู่ตลอดการรีสตาร์ท สถิติการขับเคลื่อน |

เขียนไปทั้งคู่ อ่านคำแนะนำเกี่ยวกับหน่วยความจำก่อน จากนั้นจึงถอยกลับไปที่ DB ( การเข้าชม DB ได้รับการเลื่อนระดับกลับเข้าไปในหน่วยความจำ) ความล้มเหลว DB นั้นไม่ร้ายแรง — แคชในหน่วยความจำยังคงให้บริการเส้นทางร้อน

**ค่าเริ่มต้น:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- รายการหน่วยความจำสูงสุด: `200` (`MAX_MEMORY_ENTRIES`)
- การขับไล่: `createdAt` ที่เก่าที่สุดก่อน

## สคีมาฐานข้อมูล

การโยกย้าย: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

ดัชนี: `expires_at`, `provider`, `model`, `created_at`. `expires_at` ถูกจัดเก็บเป็น Unix epoch วินาที; เลเยอร์ SELECT ทำให้ค่าข้อความเดิมเป็นปกติผ่าน `EXPIRES_AT_EPOCH_SQL`

## การตรวจจับผู้ให้บริการ / โมเดล

เล่นซ้ำจะถูกเปิดใช้งานเมื่อ `requiresReasoningReplay(provider, model)` ส่งคืน `true` ฟังก์ชั่นตรวจสอบสองรายการใน `open-sse/services/reasoningCache.ts`

**ผู้ให้บริการ IDs (ตรงทั้งหมด ไม่คำนึงถึงตัวพิมพ์เล็กและใหญ่):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**รูปแบบ regex ของโมเดล (ไม่คำนึงถึงตัวพิมพ์เล็กและใหญ่):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` และ `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro, ส่วนต่อท้าย `-free` เสริม)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (Qwen4 preserve_thinking; ไม่รวมตัวแปร `-nothink` )
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

การเพิ่ม provider/model ที่เข้มงวดใหม่หมายถึงการต่อท้ายรายการใดรายการหนึ่งเหล่านี้และเขียนการทดสอบหน่วยเพื่อยืนยันการแทรกการเล่นซ้ำ คำอธิบาย PR ควรอ้างอิงสตริงอัปสตรีม 400 ที่แน่นอนที่กระตุ้นให้เกิดการเปลี่ยนแปลง

## REST API

แคชเปิดเผยจุดปลายสองจุดภายใต้ `src/app/api/cache/reasoning/route.ts` ทั้งสองต้องการการตรวจสอบสิทธิ์การจัดการ (`isAuthenticated` จาก `@/shared/utils/apiAuth`)

| วิธี     | จุดสิ้นสุด                                                    | คำอธิบาย                                           |
| ------ | --------------------------------------------------------- | ------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | สถิติ + รายการแบ่งหน้า                                |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | รายการที่กรองแล้ว (`limit` ถูกบีบเป็น `[1, 200]`)       |
| DELETE | `/api/cache/reasoning`                                    | ล้างทุกอย่าง (หน่วยความจำ + DB) และรีเซ็ตจำนวน hit/miss |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | ล้างเฉพาะรายการสำหรับผู้ให้บริการรายเดียว                |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | ลบรายการเดียว                                      |

**รูปร่างการตอบสนองของ GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## หมายเหตุการปฏิบัติงาน

- **การล้างข้อมูล:** `cleanupReasoningCache()` ล้างรายการหน่วยความจำที่หมดอายุและรัน `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')` เจ้าหน้าที่ตรวจสุขภาพโทรมาเป็นระยะๆ
- **การกู้คืนความเสียหาย:** หลังจากรีสตาร์ท หน่วยความจำจะว่างเปล่า แต่ DB ยังคงมีรายการที่ยังไม่หมดอายุ การค้นหาครั้งแรกสำหรับ `tool_call_id` ที่กำหนดคือการเข้าชม DB การค้นหาครั้งต่อไปคือการเข้าถึงหน่วยความจำ
- **หมายเหตุการอัพเกรด:** รายการที่มีอยู่ก่อนการเปลี่ยนแปลงเนมสเปซ provider/model ใช้การแยกย่อยก่อนหน้าและไม่ตรงกันอีกต่อไป จะยังคงอยู่ใน SQLite จนกว่า 2 h TTL จะหมดอายุ จากนั้นจึงทำความสะอาด
- **ไม่มีเหตุผล ไม่มีแคช:** `cacheReasoningFromAssistantMessage` ส่งคืน `0` เมื่อข้อความผู้ช่วยไม่มีฟิลด์ `reasoning_content` / `reasoning` ดังนั้นการตอบกลับโดยไม่คิดจึงไม่มีค่าใช้จ่าย
- **การเขียนก็มีรั้วรอบขอบชิดเช่นกัน:** ไซต์การโทรทั้งสองใน `chatCore.ts` (ไม่ใช่สตรีมมิ่งและสตรีมมิ่ง) เรียก `cacheReasoningFromAssistantMessage()` เมื่อ `requiresReasoningReplay(provider, model)` คือ `true` — ซึ่งเป็นเพรดิเคตเดียวกันในการตรวจสอบด้านการอ่าน การติดตั้งที่ไม่เคยแตะต้องผู้ให้บริการเล่นซ้ำจะหยุดจ่ายเงินสำหรับการเขียน การอัปเดตดัชนี และ try/catch ในทุกคำตอบที่มีเหตุผล
- **ผู้ให้บริการที่ไม่เข้มงวด:** เมื่อ `requiresReasoningReplay` คือ `false` และรูปแบบเป้าหมายคือ OpenAI นักแปล** แถบ** ช่อง `reasoning_content` ใดๆ จากข้อความขาออก — OpenAI Chat Completions ไม่ยอมรับช่องดังกล่าว
- **การอนุรักษ์ฉวยโอกาส Qwen4:** ค่าเริ่มต้น `preserve_thinking` ของ Qwen4 เปิดอยู่ และ NVIDIA/Inferway ยอมรับ `reasoning_content` สะท้อนกลับเมื่อเปลี่ยนเครื่องมือติดตามผล โมเดลเหล่านี้เก็บ client/translated จริงหรือการให้เหตุผลที่บันทึกไว้ในประวัติเครื่องมือรูปแบบ OpenAI และเล่นซ้ำความคิดที่แคชไว้บนประวัติเครื่องมือเป้าหมายของ Claude ในขณะที่ตัวแปร `-nothink` ยังคงถูกแยกออก และโฮสต์ที่ไม่เข้มงวดจะไม่ได้รับตัวยึดตำแหน่งแบบสังเคราะห์บนแคชที่พลาดสำหรับรูปแบบเป้าหมายใดรูปแบบหนึ่ง

## Muse ทึบแสง-เหตุผลความเป็นเจ้าของ

Muse (`muse-code`) ส่งคืนเหตุผลทึบแสงที่ผูกกับผู้โทร (`encrypted_content`) การเล่นซ้ำภายใต้บัญชีอื่นหรือข้อมูลประจำตัวที่ถูกเตือนจะล้มเหลวในอัปสตรีม ดังนั้นคำขอ OAuth ดั้งเดิมจึงใช้การเป็นเจ้าของระดับเซสชันแทนการหมุนเวียนต่อคำขอ (`src/sse/services/museSessionOwnership.ts` บังคับใช้ใน `src/sse/handlers/chat.ts`) การเชื่อมต่อคีย์ API ที่เลือกไว้อย่างชัดเจนและการกำหนดค่าเฉพาะคีย์ API จะคงเส้นทางที่มีอยู่ไว้โดยไม่มีโหมดความเป็นเจ้าของนี้

- จัดหาเซสชันที่เสถียร ID ในทุกเทิร์น: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` หรือ `x-codex-session-id`; หรือใช้ `prompt_cache_key`, `session_id`, `conversation_id` หรือ `metadata.session_id` ในร่างกาย (ตามลำดับก่อนหน้านั้น) IDs ที่หายไปหรือว่างเปล่าจะคืนค่า 400 เมื่อมีบัญชี OAuth ดั้งเดิมสองบัญชีขึ้นไปที่ใช้งานอยู่ ด้วยบัญชี OAuth เดียว ไม่มีอะไรให้หมุนเวียนไป ดังนั้นคำขอดังกล่าวจะยกเลิกการปักหมุดการกำหนดเส้นทาง ขอบเขตรวมถึง OmniRoute API-key ID ของผู้เรียก
- เซสชันอิสระใหม่แบบหมุนเวียนข้ามบัญชี OAuth ดั้งเดิมที่ใช้งานอยู่ซึ่งได้รับอนุญาตตามนโยบายการเชื่อมต่อคีย์ API ซึ่งเรียงลำดับโดยการเชื่อมต่อ ID Round-robin ข้ามบัญชีที่อยู่ในคูลดาวน์การเชื่อมต่อ โดยมีสถานะเทอร์มินัล (`banned`, `expired`, `credits_exhausted`) หรือล็อคโมเดลสำหรับโมเดลที่ร้องขอ Muse ความล้มเหลวต้นน้ำจะบันทึกคูลดาวน์และสถานะเบรกเกอร์เช่นเดียวกับผู้ให้บริการรายอื่น การเชื่อมต่อที่บังคับอย่างชัดเจนจะข้ามการวนซ้ำสำหรับเซสชันใหม่ แต่ไม่สามารถแทนที่เจ้าของที่มีอยู่ได้
- จนกว่าเจ้าของจะตอบสนองได้สำเร็จ เซสชันที่เจ้าของไม่พร้อมใช้งานจะถูกอ้างสิทธิ์อีกครั้งในบัญชีที่ดี หลังจากการตอบกลับสำเร็จครั้งแรก เซสชันจะยังคงตรึงอยู่กับเจ้าของรายนั้นจนกว่าจะไม่มีการใช้งานเป็นเวลา 30 วัน (`MUSE_SESSION_IDLE_TTL_MS`)
- การต่อเนื่องและผลลัพธ์ของเครื่องมือทุกครั้งจะถูกตรึงไว้ที่เจ้าของเซสชัน: การเชื่อมต่อ ข้อมูลประจำตัวของบัญชี และการสร้างข้อมูลรับรองการอนุมาน ได้รับการตรวจสอบอีกครั้งก่อนที่จะพยายามอัปสตรีม รวมถึงการลองรีเฟรชข้อมูลรับรองอีกครั้ง การอ้างอิงการเรียก IDs/item และการเรียกเครื่องมือ Chat Completions การเรียก IDs จะต้องได้รับการบันทึกสำหรับเซสชันและรุ่นนั้น
- SQLite `key_value` บันทึกในเนมสเป `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) ยังคงเป็นเจ้าของและเคอร์เซอร์หมุนตลอดการรีสตาร์ท การอ้างสิทธิ์และการตอบกลับแต่ละครั้งจะรีเฟรชการประทับกิจกรรมของเซสชัน เซสชันที่ไม่ได้ใช้งานนานกว่า `MUSE_SESSION_IDLE_TTL_MS` ที่ถูกตัดแต่ง (หมุดเจ้าของ แฟล็กแสดงผล และแฮช opaque/reference ที่บันทึกไว้) มากที่สุดหนึ่งครั้งทุกๆ 10 นาทีและอยู่ในแบทช์ที่มีขอบเขต ดังนั้นการเล่นซ้ำประวัติในภายหลังจึงล้มเหลวในการปิดในฐานะเจ้าของที่ไม่รู้จัก บันทึกประกอบด้วยการเชื่อมต่อ IDs และแฮชของข้อมูลประจำตัวบัญชี ข้อมูลรับรอง เนื้อหาที่ไม่ชัดเจน และการอ้างอิงต่อเนื่อง ไม่ใช่ความลับหรือประวัติการสนทนา ลูกค้าจะต้องเก็บรักษาและส่งประวัติทั้งหมดและเหตุผลที่คลุมเครือ
- การให้เหตุผลที่ไม่ชัดเจนหรือไม่ทราบสาเหตุ เจ้าของหายไป บัญชีเจ้าของไม่พร้อมใช้งาน หรือการเปลี่ยนแปลงรุ่นที่มีประวัติที่บันทึกไว้ล้มเหลวในการปิดด้วย 4xx/503 — ที่ชัดเจน ไม่เคยเฟลโอเวอร์ข้ามบัญชีแบบเงียบ และไม่เคยทิ้งการให้เหตุผล
- รหัสบัญชีเดียวกันที่ถูกเรียกคืนจะถูกนำมาใช้เฉพาะเมื่อเซสชันบันทึกไม่มีประวัติการเล่นซ้ำ เซสชันที่บันทึกไว้จะปิดไม่สำเร็จจนกว่าจะเริ่มใหม่
- การตอบสนองต้นทางที่ว่างเปล่า (`upstream_empty_response` / `empty_response` ไม่มีการปล่อยสัญญาณไปยังผู้โทร) จะถูกลองอีกครั้งสูงสุดสองครั้งกับเจ้าของคนเดียวกัน หลังจาก 0.5 วินาที จากนั้น 1.5 วินาที (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`) หากความพยายามทั้งหมดว่างเปล่า 502 ดั้งเดิมจะถูกส่งคืนโดยไม่มีคูลดาวน์หรือเครื่องหมายเบรกเกอร์ ดังนั้นการตอบกลับที่ไม่สม่ำเสมอจะไม่ล็อคเจ้าของ
- คำขอ `muse-code` ทั้งหมดจะเลี่ยงการอ่านและเขียน semantic-cache รวมถึงการเขียนแบบสตรีมมิ่ง ดังนั้นเอาต์พุตทึบแสงที่แคชไว้จึงไม่สามารถรับเจ้าของเซสชันรายอื่นได้

ตัวป้องกันการถดถอย: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` และ `tests/unit/chatcore-semantic-cache.test.ts`

## ดำเนินการสตรีมตัดต่อที่เป้าหมายถัดไป (เลือกใช้)

คอมโบส่งเป้าหมายการสตรีมทันทีที่สร้างเอาท์พุต ดังนั้นการตัดที่เกิดขึ้นในภายหลังจึงใช้เพื่อเข้าถึงไคลเอนต์โดยถือว่าล้มเหลว สำหรับคอมโบที่เลือกใช้ คอมโบนั้นสามารถกลับมาตอบต่อที่เป้าหมายถัดไปได้ สิ่งนี้แยกจากแคชการให้เหตุผลด้านบน (ไม่เคยเขียนลงไป) และจากการกู้คืนเป้าหมายเดียวกันใน `open-sse/services/streamRecovery.ts`

- **เปิดใช้งาน:** แฟล็กคุณลักษณะ `COMBO_STREAM_CHECKPOINT_ENABLED` (default** ปิด** ) และในคอมโบ** เป็นเจ้าของ** config, `resumeStreamFromCheckpoint: true` บวก `reasoningCheckpointProviders` ที่ไม่ว่างเปล่า การตั้งค่าค่าเริ่มต้น → Combo จะไม่ให้อย่างใดอย่างหนึ่ง
- **ขอบเขต:** คำขอการแชทแบบตัวเลือกเดียวแบบสตรีมมิ่งพร้อมประวัติข้อความธรรมดา (ไม่มีเครื่องมือ ผลลัพธ์ของเครื่องมือหรือสื่อ) ไม่มีเซสชันที่ผูกไว้หรือโมเดลที่ปักหมุด การจัดส่งตามลำดับ (ไม่มีการป้องกันความเสี่ยง ไม่มีเป้าหมายที่มีลำดับความสำคัญที่ได้รับการป้องกัน) และเป้าหมายในภายหลังที่มีผู้ให้บริการอยู่ในรายการ สิ่งอื่นใดที่ยังคงพฤติกรรมของวันนี้ การตอบกลับ ข้อความ และสตรีมดั้งเดิม Gemini จะไม่ดำเนินการต่อ
- **ด่าน:** ในขณะที่สตรีมไหลไป ทุกเหตุการณ์ที่สมบูรณ์จะถูกส่งต่อโดยไม่มีการเปลี่ยนแปลง และข้อความและเหตุผลธรรมดาจะถูกเก็บไว้ในหน่วยความจำ (มากที่สุด** 64 KiB** ไม่เคยเข้าสู่ระบบ) การให้เหตุผลที่ลงนาม เข้ารหัส หรือซ่อนเร้น แสดงว่าจุดตรวจสอบไม่สมบูรณ์ และจุดตรวจสอบที่ไม่สมบูรณ์จะไม่ถูกส่งต่อ
- **การตัด:** เฟรม `stream_error` ของเกตเวย์ ข้อผิดพลาดในการขนส่ง หรือเนื้อหาที่สิ้นสุดโดยไม่มีเทอร์มินัล ความล้มเหลวนั้นจะถูกระงับไว้จนกว่าคอมโบจะรู้ว่าการเริ่มต้นใหม่ได้ผลหรือไม่ การเรียกเครื่องมือ การปฏิเสธ ทางเลือกหลายทาง เทอร์มินัลที่ถูกต้อง การตัดการเชื่อมต่อของไคลเอ็นต์ หรือเฟรมใดๆ ที่คอมโบไม่รู้จักถือเป็นการสิ้นสุดการอ้างสิทธิ์: สตรีมจะดำเนินต่อไปโดยไม่ถูกแตะต้อง
- **การทดแทน:** การส่งหนึ่งครั้งไปยังเป้าหมายที่ระบุไว้ถัดไปที่ประตูปกติของคอมโบยอมรับ โดยใช้หนึ่งช่องของงบความพยายามที่ใช้ร่วมกัน และไม่มีการลองคอมโบ ครอบครัว หรือการขนส่งอีกครั้ง ได้รับข้อความที่ส่งและการให้เหตุผลเป็นข้อมูลที่ไม่น่าเชื่อถือที่ยกมาในข้อความระบบชั้นนำ (สตริงรูปข้อมูลรับรองถูกแก้ไข) และ** สมอ** : รหัส 64 จุดสุดท้ายของข้อความที่ส่ง ถ้าไม่มีการส่งข้อความ การแทนที่ก็จะเป็นการตอบจากเหตุผลเท่านั้น
- **ตะเข็บ:** การแทนที่ทั้งหมดจะถูกอ่านก่อน (สูงสุด** 64 KiB** และ** 30 วิ** จากการตัด) และต้องมีเทอร์มินัลที่รู้จัก (`stop` หรือ `length`) ไม่มีการเรียกเครื่องมือและมีตัวเลือกเดียว เมื่อส่งข้อความแล้ว อักขระตัวแรกจะต้องเท่ากับจุดยึดทุกประการ (ไม่มี Unicode หรือการทำให้เป็นมาตรฐานของช่องว่าง) เสียงสะท้อนจะถูกลบออกหนึ่งครั้ง จากนั้นไคลเอ็นต์จะได้รับเฉพาะคำที่อยู่หลังจุดยึด ในตัวตน (`id`, `model`, `created`) ของสตรีมที่อ่านอยู่แล้ว ชิ้นส่วนเทอร์มินัลหนึ่งชิ้น ตัวอย่างการใช้งานของการเปลี่ยนทดแทนหากส่งมา และ `[DONE]` ชิ้นเดียว การให้เหตุผลของผู้ทดแทนจะไม่ถูกส่งต่อ
- **เมื่อมันไม่ได้ผล:** ไม่มีเป้าหมายที่ระบุไว้ สมอเรือหายไป การทดแทนที่ล้มเหลวหรือเกินขนาด หรือจุดตรวจสอบที่ไม่สมบูรณ์ ลูกค้าเก็บคำนำหน้าที่มีอยู่แล้ว และได้รับข้อผิดพลาดเดิมที่ผ่านการฆ่าเชื้อแล้ว
- **ลำดับความสำคัญ:** หากการกู้คืนเป้าหมายเดียวกันแก้ไขการตัดแล้ว คอมโบจะไม่เห็นการตัดและไม่ทำอะไรเลย สำหรับการตัด คอมโบอาจดำเนินการต่อ การเริ่มต้นใหม่ของคอมโบจะมีความสำคัญเหนือกว่าการต่อเนื่องกลางสตรีมเป้าหมายเดียวกัน (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): คอมโบทำเครื่องหมายการจัดส่งด้วยฟิลด์เนื้อหาภายในที่ถูกปล้นก่อนคำขออัพสตรีม และตัวจัดการอัปสตรีมจะข้ามการต่อเนื่องนั้น (ลองอีกครั้งก่อนที่เอาต์พุตใดๆ จะไม่ได้รับผลกระทบ)
- **การบัญชี:** ความพยายามจริงแต่ละครั้ง รวมถึงการทดแทนที่ไม่ได้ผลใดๆ แก่ลูกค้า จะถูกส่งผ่านพาธโมเดลเดี่ยวปกติและบันทึกเป็นคำขอคอมโบ

ตัวป้องกันการถดถอย: `tests/unit/combo-stream-checkpoint.test.ts`

## ดูเพิ่มเติม

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — เซอร์กิตเบรกเกอร์, คูลดาวน์, การล็อกโมเดล
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — กำลังวินิจฉัยอัปสตรีม 400s
- ที่มา: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- การโยกย้าย: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- เส้นทาง API : `src/app/api/cache/reasoning/route.ts`
- ฉบับเดิม: #1628
