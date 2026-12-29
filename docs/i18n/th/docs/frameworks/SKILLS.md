# Skills Framework (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **ที่มาของความจริง:** `src/lib/skills/` และ `src/app/api/skills/`

OmniRoute เปิดเผยเฟรมเวิร์กทักษะที่ขยายได้ซึ่งช่วยให้โมเดลภาษา (และตัวดำเนินการ) เขียนความสามารถที่นำมาใช้ซ้ำได้ — จากการอ่านระบบไฟล์และการร้องขอ HTTP ไปจนถึงการเรียกใช้โค้ดแบบแซนด์บ็อกซ์และทักษะด้านตลาดที่รวบรวมไว้

ทักษะคือหน่วยงานที่กำหนดเวอร์ชันและกำหนดสคีมา OmniRoute สามารถแทรกทักษะเป็นคำจำกัดความของเครื่องมือลงในคำขอขาออก สกัดกั้นการเรียกเครื่องมือที่กลับมาจากโมเดล รันตัวจัดการที่ตรงกัน และสำหรับคำขอที่ไม่ใช่การสตรีมโดยเปิดลูปเครื่องมือที่เซิร์ฟเวอร์เป็นเจ้าของ ฟีดผลลัพธ์กลับไปยังโมเดลเพื่อให้การสนทนาสามารถดำเนินต่อไปได้ (ดู [การสตรีมและลูปเครื่องมือที่เป็นเจ้าของเซิร์ฟเวอร์](#streaming-and-the-server-owned-tool-loop) ) โมเดลไม่เคยเห็นการใช้งาน — เฉพาะอินเทอร์เฟซของเครื่องมือเท่านั้น

---

## ทักษะตัวแทน vs ทักษะ Omni

OmniRoute มีระบบทักษะที่แตกต่างแต่เสริมกันสองระบบ:

| มิติ             | **ทักษะออมนิ** (เอกสารนี้)                                       | **ทักษะตัวแทน**                                                                                  |
| :--------------- | :--------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| วัตถุประสงค์     | การฉีดเครื่องมือ LLM การดำเนินการ + แบบแซนด์บ็อกซ์               | แค็ตตาล็อก SKILL.md สำหรับตัวแทนภายนอกในการค้นหาและใช้งาน                                        |
| ที่มาของความจริง | ตลาด `src/lib/skills/` +                                         | `src/lib/agentSkills/` + ไดเรกทอรี `skills/`                                                     |
| โหมดรันไทม์      | แทรกเข้าไปในคำขอขาออก ดำเนินการกับเหตุการณ์การเรียกใช้เครื่องมือ | แค็ตตาล็อกมาร์กดาวน์แบบคงที่ + REST/MCP/A2A จุดสิ้นสุดการค้นพบ                                   |
| ใครใช้บ้าง       | OmniRoute เอง (การกำหนดเส้นทางแบบผสม, การโทร LLM ขาเข้า)         | ตัวแทนภายนอก ไคลเอนต์ MCP ผู้ควบคุม A2A                                                          |
| นับ              | ตัวแปร (ขับเคลื่อนด้วยตลาด)                                      | รายการแค็ตตาล็อก 45 รายการ (23 API + 21 CLI + 1 config)                                          |
| รูปแบบ           | `SkillDefinition` พร้อมตัวจัดการสกีมา + ของเครื่องมือ            | `SKILL.md` frontmatter + markdown                                                                |
| การค้นพบ         | `/api/skills/*` REST + `omniroute_skills_*` MCP เครื่องมือ       | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP เครื่องมือ + A2A `list-capabilities` |

**ทักษะออมนิ** เป็นเอ็นจิ้นการดำเนินการ — ซึ่งกำหนดสิ่งที่ OmniRoute _can do_ เมื่อ LLM เรียกใช้เครื่องมือ

**ทักษะตัวแทน** เป็นแค็ตตาล็อกเอกสารประกอบ — พวกเขาอธิบายให้ตัวแทนภายนอกทราบ _วิธีใช้ REST API และ CLI ของ OmniRoute พร้อมไฟล์ SKILL.md ที่มีโครงสร้างซึ่งสามารถป้อนเข้าสู่พรอมต์ของตัวแทนได้โดยตรง

สำหรับแค็ตตาล็อก Agent Skills ตัวสร้าง เครื่องมือ MCP และทักษะ A2A โปรดดูที่ [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md)

---

## แนวคิด

### แหล่งทักษะ

แหล่งที่มาของทักษะสามแหล่งมีอยู่ร่วมกันในรีจิสทรีเดียวกัน:

1. **ทักษะในตัว** (`src/lib/skills/builtins.ts`) — จัดส่งมาพร้อมกับ OmniRoute ครอบคลุมกรณีทั่วไป:
   - `file_read`, `file_write` — ต่อ API-key พื้นที่ทำงานแซนด์บ็อกซ์ภายใต้ `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — ขาออก HTTP ถึง `safeOutboundFetch` ด้วย `guard: "public-only"`
   - `web_search` ผู้ให้บริการค้นหา — ที่เสียบได้พร้อมแคช (`executeWebSearch`)
   - `eval_code` — การดำเนินการ Docker-sandboxed `node` หรือ `python`
   - `execute_command` — คำสั่งเชลล์ Docker-sandboxed
2. **SkillsMP** (ตลาด OmniRoute ) — ดึงมาจาก `https://skillsmp.com/api/v1/skills/search` ต้องใช้ `skillsmpApiKey` ในการตั้งค่า
3. **SkillsSH** (แค็ตตาล็อกชุมชน `skills.sh` ) — ดึงมาจาก `https://skills.sh/api/search` ไม่จำเป็นต้องมีการตรวจสอบสิทธิ์ เนื้อหา SKILL.md ถูกดึงมาจาก GitHub raw

"ผู้ให้บริการที่ใช้งานอยู่" เดียวควบคุมว่าแค็ตตาล็อกการติดตั้งแดชบอร์ดจาก (`src/lib/skills/providerSettings.ts`) ใด สลับมันไว้ข้างใต้** การตั้งค่า → หน่วยความจำและทักษะ** . ค่าเริ่มต้น: `skillsmp`

### เอกลักษณ์ของทักษะ

ทักษะต่างๆ ได้รับการคีย์โดย `name@version` ในรีจีสทรีในหน่วยความจำ (`src/lib/skills/registry.ts`) เวอร์ชันต้องเป็น semver (`^\d+\.\d+\.\d+$`) `resolveVersion()` เข้าใจ `^`, `~`, `>`, `>=`, `<`, `<=`, `==` และข้อจำกัดการจับคู่แบบตรงทั้งหมด

### โหมดทักษะ

แต่ละทักษะมีโหมดรันไทม์ที่ควบคุมเมื่อถูกฉีด:

| โหมด   | พฤติกรรม                                                                           |
| ------ | ---------------------------------------------------------------------------------- |
| `on`   | ฉีดเป็นคำจำกัดความของเครื่องมือเสมอ                                                |
| `off`  | ไม่เคยฉีด ไม่เคยปฏิบัติการ                                                         |
| `auto` | ให้คะแนนกับคำขอที่เข้ามา ฉีดเฉพาะในกรณีที่คะแนน ≥ `AUTO_MIN_SCORE` (ค่าเริ่มต้น 3) |

`auto` เป็นค่าเริ่มต้นสำหรับทักษะที่ติดตั้งใน Marketplace `enabled=true` และ `mode="off"` รวมกันหมายถึง "ลงทะเบียนแล้ว แต่ไม่ได้ใช้งาน" — การสลับ `enabled` ผ่านคอลัมน์แบบเดิมยังกระแทก `mode` ดังนั้น codepath ที่เก่ากว่าจึงมีความสอดคล้อง (`src/app/api/skills/[id]/route.ts`)

ทักษะต่างๆ จะถูกแทรกเข้าไปในคำขอที่ OmniRoute รันโดยไม่สตรีมเท่านั้น ดังนั้น คำขอที่มี `"stream": true` มักจะไม่ได้รับเลย ไม่ว่าจะอยู่ในโหมดใดก็ตาม ดู [การสตรีมและ Tool Loop ที่เซิร์ฟเวอร์เป็นเจ้าของ](#streaming-and-the-server-owned-tool-loop)

### สถานะ (การประหารชีวิต)

การดำเนินการทักษะจะถูกติดตามในตาราง `skill_executions` โดยมีสถานะต่อไปนี้ (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### แคชรีจิสทรี

`SkillRegistry` เป็นซิงเกิลตันที่มีแคช TTL 60 วินาที (`registry.ts:14`) `loadFromDatabase()` เป็น idempotent และลดการโทรพร้อมกันผ่าน `pendingLoad` การเขียนใด ๆ (`register`/`unregister`/`unregisterById`) จะทำให้แคชใช้ไม่ได้ ค้นหาเวอร์ชันผ่าน `getSkillVersions(name)` และ `resolveVersion(name, constraint)`

### การฉีดผู้ให้บริการ Aware

`injectSkills()` ใน `src/lib/skills/injection.ts` เป็นจุดเริ่มต้นที่จะเปลี่ยนทักษะที่ลงทะเบียนไว้เป็นคำจำกัดความเครื่องมือเฉพาะของผู้ให้บริการ:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

ชื่อเครื่องมือถูกเข้ารหัสเป็น `name@version` เพื่อให้ตัวจัดการสามารถเลือกเวอร์ชันที่ถูกต้องได้เมื่อโมเดลเรียกกลับ

### การให้คะแนน AUTO

เมื่อ `mode="auto"` ทักษะของผู้สมัครแต่ละคนจะถูกให้คะแนนตามบริบทของคำขอ (`scoreAutoSkill()` ใน `injection.ts`):

| สัญญาณ                                           | คะแนน         |
| ------------------------------------------------ | ------------- |
| ชื่อทักษะจะปรากฏเป็นคำต่อคำในบริบท               | +6            |
| โทเค็นชื่อแต่ละรายการจะตรงกับโทเค็นบริบท         | +2            |
| สตริงย่อยแท็กแต่ละรายการตรงกับบริบท              | +3            |
| โทเค็นคำอธิบายแต่ละรายการจะตรงกับบริบท           | +1            |
| เหตุผลเบื้องหลังตรงกับโทเค็นชื่อ                 | + 2 ต่อโทเค็น |
| เหตุผลเบื้องหลังตรงกับแท็ก                       | + 2 ต่อโทเค็น |
| คำใบ้ของผู้ให้บริการในแท็กตรงกับผู้ให้บริการคำขอ | +2 / −2       |

ทักษะ `AUTO_MAX_SKILLS = 5` ชั้นนำที่มี `score >= AUTO_MIN_SCORE = 3` จะถูกฉีดเข้าไป ความสัมพันธ์จะแยกออกด้วย `installCount` (รายละเอียด) ตามด้วยชื่อตามตัวอักษร (`injection.ts:225-235`)

### การสกัดกั้นการเรียกเครื่องมือ

`handleToolCallExecution()` ใน `src/lib/skills/interception.ts` ถูกเรียกใช้โดยตัวจัดการแชทหลังจากที่อัปสตรีมส่งคืนการตอบกลับการเรียกใช้เครื่องมือ:

1. `extractToolCalls()` อ่านรูปร่างเฉพาะของผู้ให้บริการ (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`)
2. นามแฝงของเครื่องมือในตัว (เช่น `omniroute_web_search` → `web_search`) จะได้รับการแก้ไขก่อน ตัวจัดการในตัวทำงานแบบอินไลน์
3. สิ่งอื่นใดที่กำหนดเส้นทางผ่าน `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`
4. ผลลัพธ์จะถูกต่อกลับเข้าไปในการตอบกลับ: อาร์เรย์ `tool_results` ในการแชทเสร็จสิ้น รายการ `function_call_output` ในการตอบกลับ API และบล็อกข้อความผู้ช่วยธรรมดาบน Anthropic Messages เนื่องจาก Anthropic ยอมรับการบล็อก `tool_result` ในข้อความผู้ใช้เท่านั้น ข้อยกเว้นคือ `omniroute_web_search` ซึ่งจะกลายเป็นคู่ `server_tool_use` + `web_search_tool_result`

`customSkillExecutionEnabled` ในบริบทการดำเนินการสามารถตั้งค่าเป็น `false` เพื่ออนุญาตเฉพาะการสกัดกั้นในตัวเท่านั้น (ใช้โดยเส้นทางคำขอที่ปิดใช้งานตัวจัดการที่ผู้ใช้กำหนดอย่างชัดเจน)

### การสตรีมและ Tool Loop ที่เซิร์ฟเวอร์เป็นเจ้าของ

ทักษะและเครื่องมือหน่วยความจำในตัวจะถูกฉีดเข้าไปในคำขอที่ OmniRoute เรียกใช้แบบไม่สตรีม (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) เท่านั้น OmniRoute สกัดกั้นการเรียกใช้เครื่องมือบนเส้นทางที่ไม่ใช่การสตรีมเท่านั้น และไคลเอ็นต์การสตรีมจะเรียกใช้เครื่องมือของตัวเอง ดังนั้นคำขอที่มี `"stream": true` จะไม่ได้รับเครื่องมือที่ถูกแทรก และไม่เคยส่งมอบเครื่องมือที่ไม่ได้ประกาศ ข้อยกเว้นคือไคลเอ็นต์ API แบบสตรีมมิงการตอบสนอง หรือไคลเอ็นต์ Claude ที่ถูกกำหนดเส้นทางไปยัง Cursor ซึ่งประกาศว่าเครื่องมือ `web_search` OmniRoute แทนที่ด้วยทางเลือกสำรองของตัวเอง: OmniRoute เรียกใช้คำขอนั้นโดยไม่สตรีมและเล่นซ้ำคำตอบสุดท้ายเป็น SSE (`open-sse/handlers/chatCore.ts`) ดังนั้นจึงเป็นไปตามกฎการไม่สตรีมด้านล่าง เอเจนต์การสตรีมที่ต้องการทักษะหรือหน่วยความจำสามารถเรียกใช้ผ่าน MCP แทนได้ โดยใช้เครื่องมือ `omniroute_skills_*` (ดูที่ [MCP Tools](#mcp-tools) ) และเครื่องมือ `omniroute_memory_*`

ในคำขอที่ไม่ใช่การสตรีม สิ่งที่เกิดขึ้นหลังจากโมเดลเรียกใช้ทักษะที่แทรกไว้จะขึ้นอยู่กับแฟล็กคุณลักษณะ `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) ซึ่งปิดอยู่ตามค่าเริ่มต้น:

- **ปิดการตั้งค่าสถานะ (ค่าเริ่มต้น)** OmniRoute รันทักษะและเพิ่มผลลัพธ์ให้กับการตอบกลับ ตามที่อธิบายไว้ใน [Tool Call Interception](#tool-call-interception) แต่จะไม่เรียกโมเดลอีกครั้ง ดังนั้นโมเดลจะไม่เห็นผลลัพธ์เลย ในการแชทเสร็จสิ้น การตอบสนองยังคงสิ้นสุดด้วยการเรียกเครื่องมือของโมเดล (`finish_reason: "tool_calls"`) และดำเนินการเอาต์พุตเป็น `tool_results` หากต้องการดำเนินการต่อ ลูกค้าจะต้องส่งผลกลับมาเอง
- **ติดธง** สำหรับการเสร็จสิ้นการแชท (`/v1/chat/completions`) และข้อความ Anthropic (`/v1/messages`) OmniRoute ส่งผลทักษะกลับไปยังโมเดล และส่งคืนคำตอบถัดไปของโมเดล (`src/lib/skills/serverOwnedToolLoop.ts`) ทำการโทรติดตามผลได้สูงสุด 3 ครั้ง (`MAX_FOLLOW_UPS`) ภายในงบประมาณ 120 วินาที (`LOOP_BUDGET_MS`) การวนซ้ำจะหยุดก่อนเวลา และการตอบสนองจะนำผลลัพธ์ทักษะที่รวบรวมมาจนถึงตอนนี้ เมื่อแบบจำลองเรียกใช้เครื่องมือที่ไคลเอนต์ประกาศ เมื่อเอาท์พุตของเครื่องมือถึงขีดจำกัดขนาด หรือเมื่อจำนวนการติดตามผลหรืองบประมาณเวลาหมดลง

การวนซ้ำจะทำงานสำหรับสองตัวนั้น APIs เท่านั้น มันไม่เคยทำงานสำหรับการร้องขอสตรีมมิ่งหรือการตอบกลับ API (`/v1/responses`) ไม่ว่าธงจะพูดอะไร (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`) การรันบนคำขอสตรีมมิ่งนั้นถูกติดตามใน [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478)

---

## แซนด์บ็อกซ์ Docker

เส้นทางโค้ดที่ไม่ใช่แบบบิวท์อิน (`eval_code`, `execute_command`) จะทำงานภายใน Docker ผ่าน `SandboxRunner` (`src/lib/skills/sandbox.ts`) ทุกคอนเทนเนอร์จะเริ่มทำงานด้วย:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (เมื่อ readOnly=true)
```

ค่าเริ่มต้น (`SandboxRunner.DEFAULT_CONFIG`):

| ฟิลด์            | ค่าเริ่มต้น     | หมายเหตุ                                                        |
| ---------------- | --------------- | --------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | หารด้วย 1000 ก่อนส่งให้ `--cpus`                                |
| `memoryLimit`    | 256 MB          | ขีดจำกัดแบบตายตัว                                               |
| `timeout`        | 30000 ms        | ยุติแบบนุ่มนวลผ่าน `SIGTERM` + `docker kill`                    |
| `networkEnabled` | `false`         | เปลี่ยนเป็น `--network none`                                    |
| `readOnly`       | `true`          | FS รากเป็นแบบอ่านอย่างเดียว; `/tmp` และ `/workspace` เป็น tmpfs |

มีการเปิดเผย `SandboxRunner.kill(id)` และ `killAll()` สำหรับการปิดระบบ โดยคอนเทนเนอร์ที่กำลังทำงานจะถูกติดตามใน `runningContainers: Map<string, ChildProcess>`

### ตัวแปรสภาพแวดล้อมของแซนด์บ็อกซ์

กำหนดค่าผ่าน `process.env` ใน `src/lib/skills/builtins.ts`:

| ตัวแปรสภาพแวดล้อม                 | ค่าเริ่มต้น      | วัตถุประสงค์                                                                           |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | ขีดจำกัดสำหรับ `file_read` และ `file_write`                                            |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | ขีดจำกัดสำหรับเนื้อหาการตอบกลับของ `http_request`                                      |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | ขีดจำกัดสำหรับ stdout/stderr ที่ส่งกลับไปยังผู้เรียก                                   |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | การหมดเวลาเริ่มต้นสำหรับคำสั่งในแซนด์บ็อกซ์; จำกัดสูงสุดที่ 60 s                       |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | เกตหลักสำหรับทราฟฟิกขาออก ตั้งเป็น `1` หรือ `true` เพื่ออนุญาตให้เลือกใช้เป็นรายคำสั่ง |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (ดูด้านล่าง)     | รายการอิมเมจ Docker ที่อนุญาต โดยคั่นด้วยจุลภาค                                        |

อิมเมจที่อนุญาตโดยค่าเริ่มต้น: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine` รายการที่เพิ่มผ่าน `SKILLS_ALLOWED_SANDBOX_IMAGES` จะถูกรวมเข้ากับค่าเริ่มต้น ส่วนอิมเมจที่ไม่รู้จักจะถูกปฏิเสธโดย `normalizeImage()`

> หมายเหตุ: ไม่มีตัวแปรสภาพแวดล้อม `SKILLS_EXECUTION_TIMEOUT_MS` แยกต่างหาก การหมดเวลาของตัวจัดการที่ไม่ใช่แซนด์บ็อกซ์ถูกกำหนดตายตัวไว้ที่ 30 s ใน `SkillExecutor` (`executor.ts:13`) แต่สามารถเขียนทับขณะรันไทม์ได้ผ่าน `skillExecutor.setTimeout(ms)`

### การแยกพื้นที่ทำงาน

`file_read` และ `file_write` จะแปลงทุกเส้นทางโดยอ้างอิงกับพื้นที่ทำงานเฉพาะคีย์ API ที่ `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` การไล่ย้อนเส้นทาง (`..`) และเซกเมนต์ต้องห้าม (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) จะถูกปฏิเสธก่อนการดำเนินการ I/O บนดิสก์ใดๆ

### การเสริมความแข็งแกร่งให้ HTTP

`http_request` (`builtins.ts:257`):

- รายการเมธอดที่อนุญาต: `GET, HEAD, POST, PUT, PATCH, DELETE`
- เฮดเดอร์ขาออกที่ถูกบล็อก: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- ปิดใช้งานการเปลี่ยนเส้นทาง (`allowRedirect: false`)
- กำหนดเส้นทางผ่าน `safeOutboundFetch` โดยใช้ `guard: "public-only"` (บล็อกช่วงแอดเดรสส่วนตัว/ลูปแบ็ก)
- การตอบกลับจะถูกตัดให้ไม่เกิน `SKILLS_MAX_HTTP_RESPONSE_BYTES`; ไคลเอนต์จะเห็น `truncated: true`

---

## พื้นที่จัดเก็บข้อมูล

สคีมาอยู่ในการย้ายฐานข้อมูลสองรายการ:

- `src/lib/db/migrations/016_create_skills.sql` — ตารางพื้นฐาน `skills` และ `skill_executions` พร้อมดัชนีบน `(api_key_id, name)` และ `(skill_id, status, created_at)`
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — เพิ่ม `mode`, `source_provider`, `tags` (JSON), `install_count` ให้กับ `skills`

`skill_executions.status` ถูกจำกัดในระดับฐานข้อมูล: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`

---

## REST API

จุดสิ้นสุดทั้งหมดอยู่ภายใต้ `src/app/api/skills/` ต้องการจุดสิ้นสุดการจัดการ (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`)** รับรองความถูกต้องการจัดการ** ผ่านทาง `requireManagementAuth()` โฟลว์ marketplace/install ใช้ `isAuthenticated()` ที่เบากว่า (เซสชันหรือคีย์ API )

| จุดสิ้นสุด | วิธี | วัตถุประสงค์ |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | รายชื่อทักษะที่ลงทะเบียน รองรับ `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, การแบ่งหน้า |
| `/api/skills/[id]` | PUT | อัพเดต `enabled` หรือ `mode` |
| `/api/skills/[id]` | DELETE | ยกเลิกการลงทะเบียนด้วย ID |
| `/api/skills/install` | POST | ติดตั้งทักษะที่กำหนดเอง (โค้ดตัวจัดการ + schema) |
| `/api/skills/marketplace` | GET | ค้นหาแค็ตตาล็อก SkillsMP (ส่งคืนค่าเริ่มต้นยอดนิยมเมื่อ `q` ว่างเปล่า) |
| `/api/skills/marketplace/install` | POST | ติดตั้งทักษะ SkillsMP (ต้องใช้ผู้ให้บริการที่ใช้งานอยู่ = `skillsmp`) |
| `/api/skills/skillssh` | GET | ค้นหาแคตตาล็อก skills.sh (`?q=&limit=` ต่อยอดที่ 100) |
| `/api/skills/skillssh/install` | POST | ติดตั้งทักษะ skills.sh (ต้องใช้ผู้ให้บริการที่ใช้งานอยู่ = `skillssh`) |
| `/api/skills/executions` | GET | ประวัติการดำเนินการแบบแบ่งหน้า (`?apiKeyId=`) |
| `/api/skills/executions` | POST | ดำเนินการทักษะเฉพาะกิจที่ลงทะเบียนไว้ |

จุดสิ้นสุด `POST /api/skills/executions` ส่งคืน HTTP `503` ด้วย `{ error: "Skills execution is disabled..." }` เมื่อ `settings.skillsEnabled === false` (`executor.ts:42-45`) ผู้ประกอบการสามารถพลิกสวิตช์หลักจาก** การตั้งค่า → AI** .

### ตัวอย่าง: ติดตั้งทักษะแบบกำหนดเอง

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

สตริง `handlerCode` คือ a** การค้นหาชื่อตัวจัดการ** — ไม่ใช่โค้ดที่ปฏิบัติการได้ ผู้ดำเนินการแมปมันผ่าน `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) การติดตั้ง Marketplace จะจัดเก็บข้อความ `SKILL.md` ในช่องนี้แทน: เมื่อโมเดลเรียกใช้เครื่องมือดังกล่าว OmniRoute จะส่งกลับข้อความนั้นเป็นผลลัพธ์ของเครื่องมือ สูงสุด 32,000 อักขระ และแจ้งให้ทราบเมื่อถูกตัดทอน แหล่งที่มาที่ผู้ใช้ระบุโดยพลการจะไม่ได้รับการประเมิน และไม่มีการดำเนินการโค้ดจากตลาดกลาง

---

## เครื่องมือ MCP

เครื่องมือ MCP สี่รายการทำหน้าที่ครอบคลุมส่วนการทำงานของทักษะ (`open-sse/mcp-server/tools/skillTools.ts`) โดยจะได้รับการลงทะเบียนโดยอัตโนมัติเมื่อเซิร์ฟเวอร์ MCP เริ่มทำงาน

| เครื่องมือ                    | คำอธิบาย                                                         |
| ----------------------------- | ---------------------------------------------------------------- |
| `omniroute_skills_list`       | แสดงรายการทักษะ โดยมีตัวกรองเสริม: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | เปิด/ปิดใช้งานทักษะด้วย `skillId`                                |
| `omniroute_skills_execute`    | เรียกใช้ทักษะด้วยเพย์โหลดอินพุต                                  |
| `omniroute_skills_executions` | ประวัติการเรียกใช้ล่าสุด (ค่าเริ่มต้น 50, สูงสุด 100)            |

ดูการตั้งค่าการรับส่งข้อมูลและการกำหนดขอบเขตได้ที่ [MCP-SERVER.md](./MCP-SERVER.md)

---

## การเพิ่มทักษะในตัวใหม่

1. **กำหนดตัวจัดการ** ใน `src/lib/skills/builtins.ts` ลายเซ็น: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **เส้นทางโค้ดแซนด์บ็อกซ์?** โทร `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. ใช้ `normalizeImage()` กับรายการที่อนุญาต
3. **เส้นทางระบบไฟล์?** ให้ผ่าน `resolveWorkspacePath(input, context)` ก่อนสัมผัสดิสก์เสมอ
4. **โทรผ่านเครือข่าย?** ใช้ `safeOutboundFetch` กับ `guard: "public-only"`; ฆ่าเชื้อส่วนหัวผ่าน `sanitizeHeaders()`
5. **ลงทะเบียน** โดยเพิ่มรายการลงใน `builtinSkills`
6. **นามแฝงเครื่องมือในตัว Wire** (เป็นทางเลือก) ใน `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) หากโมเดลอัปสตรีมส่งชื่ออื่น
7. **การทดสอบ** ใน `src/lib/skills/__tests__/` (Vitest)

---

## การเพิ่มทักษะแบบกำหนดเอง (ไม่ใช่ทักษะในตัว)

1. ลงทะเบียนตัวจัดการเมื่อเริ่มต้นโปรเซส:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. เพิ่มทักษะผ่าน `POST /api/skills/install` (ฟิลด์ `handlerCode` ต้องตรงกับชื่อตัวจัดการที่ลงทะเบียนไว้)
3. สลับ `mode` เป็น `on` หรือ `auto` ผ่าน `PUT /api/skills/[id]`

---

## เคล็ดลับการปฏิบัติงาน

- **สวิตช์หลัก:** `settings.skillsEnabled = false` จะบล็อกการเรียกใช้ทั้งหมดและส่งคืน HTTP `503` บน `/api/skills/executions` โดยรีจิสทรียังคงโหลดต่อไป
- **จำกัดการรับส่งข้อมูลขาออก:** ไม่ต้องกำหนด `SKILLS_SANDBOX_NETWORK_ENABLED` (ค่าเริ่มต้น) เพื่อให้แซนด์บ็อกซ์แยกขาดจากเครือข่ายโดยสมบูรณ์ การตั้งค่า `networkEnabled: true` ในแต่ละครั้งยังคงต้องได้รับอนุญาตจากเกตหลัก
- **อนุญาตอิมเมจเฉพาะ:** ตั้งค่า `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` เพื่อขยายรายการที่อนุญาต
- **ตรวจสอบการเรียกใช้:** ทั้ง `/dashboard/skills/executions` และ `omniroute_skills_executions` จะคิวรี `skill_executions` การทำงานที่สำเร็จจะมี `durationMs` ส่วนการทำงานที่ล้มเหลวจะมี `errorMessage`
- **การทำให้แคชใช้ไม่ได้:** เรียก `skillRegistry.invalidateCache()` หลังแก้ไขฐานข้อมูลด้วยตนเอง มิฉะนั้นให้รอ 60 วินาที
- **พื้นที่ทำงานแบบไม่ระบุตัวตน:** เมื่อ `apiKeyId` ว่างเปล่า การเรียกทั้งหมดจะถูกแฮชไปยังพื้นที่ทำงาน `"anonymous"` เดียวกัน — โค้ดที่คำนึงถึงการแชร์ควรส่งคีย์จริงเสมอ

---

## วงจรการดำเนินการ (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) คือ a** ซิงเกิลตัน** ที่จัดการทุกการเรียกใช้ทักษะ การทำความเข้าใจวงจรการใช้งานเป็นสิ่งสำคัญสำหรับการหมดเวลาการแก้ไข การลองใหม่ และสถานะการดำเนินการ

### วงจรชีวิต 5 ขั้น

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### การกำหนดค่าเริ่มต้น

| การตั้งค่า | ค่าเริ่มต้น   | กำหนดค่าได้ผ่านทาง             |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **สำคัญ** : ตัวดำเนินการเป็นซิงเกิลตัน — ที่เรียก `setTimeout()` ส่งผลต่อการเรียกใช้ที่ตามมาทั้งหมดทั่วโลก ขณะนี้ยังไม่รองรับการหมดเวลาต่อทักษะ หากคุณต้องการการหมดเวลาที่แตกต่างกันต่อทักษะ ให้ส่งกระบวนการแยกกันหรือแยกผู้ดำเนินการ

### ค่าสถานะ

จาก `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **บันทึก** : สถานะ `TIMEOUT` ถูกกำหนดไว้ในแจงนับ แต่เป็น** ไม่ได้เขียนลงใน DB จริงๆ** โดยการใช้งานตัวดำเนินการปัจจุบัน — หมดเวลาจะแสดงเป็น `ERROR` พร้อมข้อความ `"Skill execution timed out"` การแจงนับสถานะถูกสงวนไว้สำหรับใช้ในอนาคต

### การตรวจสอบการดำเนินการ

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### ลองพฤติกรรมอีกครั้ง

ผู้ดำเนินการไม่ลองอีกครั้ง เมธอด `execute()` ของมันจะพยายามเพียงครั้งเดียว `maxRetries` ยังคงเป็นฟิลด์ของการกำหนดค่าทักษะ (`SkillConfigSchema` ใน `src/lib/skills/schemas.ts`, ค่าเริ่มต้น `3`) แต่ผู้ดำเนินการไม่ได้อ่าน

ในตอนนี้ จะต้องดำเนินการลองใหม่ในตัวจัดการทักษะเอง ทักษะในตัวมีการลงทะเบียนกับผู้ดำเนินการ (เช่น `registerBuiltinSkills(executor)`); ตัวจัดการใดที่คุณลงทะเบียนสามารถล้อมลูปการลองใหม่ของตัวเองได้:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## รายละเอียดของ SkillMode

enum `SkillMode` (`src/lib/skills/types.ts`) ควบคุมว่า **สกิลจะถูกเรียกใช้เมื่อใดและอย่างไร**:

```ts
enum SkillMode {
  AUTO = "auto", // LLM ตัดสินใจว่าจะเรียกใช้สกิลเมื่อใด
  MANUAL = "manual", // เรียกใช้เฉพาะเมื่อผู้ใช้ร้องขออย่างชัดเจนเท่านั้น
  HYBRID = "hybrid", // การให้คะแนนแบบ AUTO พร้อมการแทนที่ด้วยตนเอง
}
```

> **หมายเหตุ**: โค้ดเบสกำหนด `SkillMode` (AUTO/MANUAL/HYBRID) ไว้ ขณะที่ฟิลด์ `Skill.mode` ใช้รูปแบบที่แตกต่างกัน (`"on" | "off" | "auto"`) ทั้งสองเกี่ยวข้องกันแต่ไม่เหมือนกัน — `SkillMode` ใช้สำหรับนโยบายของตัวดำเนินการ ส่วน `Skill.mode` ใช้สำหรับการเปิดใช้งานของแต่ละสกิล

### ควรใช้แต่ละโหมดเมื่อใด

| โหมด     | พฤติกรรมของ LLM                                                                       | กรณีการใช้งาน                                              |
| -------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `AUTO`   | LLM สามารถเรียกใช้สกิลได้เมื่อเห็นว่าจำเป็น                                           | สกิลอเนกประสงค์ (การอ่านไฟล์ คำขอ HTTP)                    |
| `MANUAL` | LLM ไม่สามารถเรียกใช้สกิลได้ โดยจะเรียกใช้ผ่าน API `executeSkill` อย่างชัดเจนเท่านั้น | การดำเนินการที่ละเอียดอ่อน (การเขียนฐานข้อมูล การชำระเงิน) |
| `HYBRID` | LLM สามารถแนะนำสกิลได้ แต่ผู้ใช้ต้องยืนยัน                                            | สกิลที่มีผลข้างเคียงแต่ไม่เป็นอันตราย                      |

### การให้คะแนน AUTO

เมื่อโหมด `AUTO` ทำงาน สกิลที่เป็นตัวเลือกแต่ละรายการจะได้รับการให้คะแนนเทียบกับบริบทของคำขอ
โดย `scoreAutoSkill()` ใน `src/lib/skills/injection.ts` — เป็นระบบคะแนนจำนวนเต็ม
แบบสะสม (การตรงกันของชื่อสกิล การทับซ้อนของโทเค็นชื่อ/แท็ก/คำอธิบาย
คำใบ้เหตุผลเบื้องหลัง โบนัส/ค่าปรับจากคำใบ้ของผู้ให้บริการ) สกิล
`AUTO_MAX_SKILLS = 5` อันดับแรกที่มี `score >= AUTO_MIN_SCORE = 3` จะถูกแทรกเป็น
เครื่องมือที่เรียกใช้ได้ โดยกรณีคะแนนเท่ากันจะตัดสินด้วย `installCount` แล้วตามด้วยชื่อ ดูตารางคะแนนฉบับเต็ม
ได้ใน [**การสร้างสคีมาของเครื่องมือ → การให้คะแนน AUTO**](#auto-scoring) ก่อนหน้านี้ใน
เอกสารนี้ ไม่มีเกณฑ์แบบเลขทศนิยม `0.6` และไม่มีการให้คะแนนใน `registry.ts`

---

## แคตตาล็อกทักษะในตัว

OmniRoute มาพร้อมกับชุดทักษะในตัวที่ได้รับการดูแลจัดการ (`src/lib/skills/builtins.ts`) สิ่งที่พบบ่อยที่สุด:

### หมวดหมู่บิวท์อินอื่นๆ

| หมวดหมู่      | ทักษะ                                               | โหมด   |
| ------------- | --------------------------------------------------- | ------ |
| ไฟล์ I/O      | `file_read`, `file_write`                           | AUTO   |
| HTTP          | `http_request`                                      | AUTO   |
| ค้นหา         | `web_search`                                        | AUTO   |
| รหัสดำเนินการ | `eval_code` (แซนด์บ็อก JavaScript/Python)           | HYBRID |
| ระบบ          | `execute_command` (การดำเนินการ CLI แบบแซนด์บ็อกซ์) | MANUAL |

### การเพิ่มทักษะที่กำหนดเอง

ดู [ปลั๊กอิน SDK และการรวมทักษะ](./PLUGIN_SDK.md) สำหรับวิธีเพิ่มทักษะที่กำหนดเองผ่านระบบปลั๊กอิน

---

## ดูเพิ่มเติม

- [MCP-SERVER.md](./MCP-SERVER.md) — การลงทะเบียนเครื่องมือ MCP และรูปแบบการรับส่งข้อมูล
- [A2A-SERVER.md](./A2A-SERVER.md) — วงจรชีวิตของงาน A2A และการส่งต่อไปยังสกิล
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — บทนำสำหรับผู้ใช้
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — ไปป์ไลน์คำขอและแผนผังคอมโพเนนต์
- ซอร์ส: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- การทดสอบ: `src/lib/skills/__tests__/integration.test.ts`
