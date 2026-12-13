# Resilience Guide (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute มีกลไกความยืดหยุ่นที่แตกต่างกันสามประการแต่เกี่ยวข้องกัน แต่ละคนมีขอบเขตและวัตถุประสงค์ที่แตกต่างกัน แยกพวกมันออกจากกันเมื่อทำการดีบักพฤติกรรมการกำหนดเส้นทาง

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> ที่มา: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **ลำดับความสำคัญของ Env-vs-dashboard สำหรับการสลับความยืดหยุ่น** การเลือกรับความยืดหยุ่นในการสลับเริ่มต้นจากสภาพแวดล้อม — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — จัดหาเฉพาะ _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) บูลีนยังคงอยู่ใน `resilienceSettings` (Dashboard →** การตั้งค่า → ความยืดหยุ่น** / `PATCH /api/resilience`, เก็บไว้ใน `key_value`) ชนะค่า env: การทำให้เป็นมาตรฐาน (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) เก็บบูลีนที่เก็บไว้เมื่อใดก็ตามที่มีอยู่ การตั้งค่า env var เป็น `true` ในการปรับใช้ที่แดชบอร์ดบันทึก `false` ไว้แล้ว ดังนั้นจึงไม่เปลี่ยนแปลงอะไรเลย — พลิกสลับเข้า** การตั้งค่า → ความยืดหยุ่น** (หรือล้างช่องที่เก็บไว้) แทน

## 1. ผู้ให้บริการเซอร์กิตเบรกเกอร์

**ขอบเขต:** ผู้ให้บริการทั้งหมด (เช่น `glm`, `openai`, `anthropic`)

**วัตถุประสงค์:** หยุดส่งการรับส่งข้อมูลไปยังผู้ให้บริการที่ล้มเหลวซ้ำแล้วซ้ำอีกในระดับ upstream/service

**การนำไปปฏิบัติ:**

- คลาสหลัก: `src/shared/utils/circuitBreaker.ts`
- สายไฟ: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- สถานะ API: `GET /api/monitoring/health`
- รีเซ็ต API: `POST /api/resilience/reset`
- กระดาษห่อ: `open-sse/services/accountFallback.ts`
- ตาราง DB : `domain_circuit_breakers`

**รัฐ:**

- `CLOSED` — อนุญาตการรับส่งข้อมูลปกติ
- ยังคงอนุญาตการรับส่งข้อมูล `DEGRADED` — แต่ความล้มเหลวของผู้ให้บริการระดับสูงกำลังถูกติดตาม กลับสู่ `CLOSED` เมื่อประสบความสำเร็จเพียงพอ ในการทดสอบการเชื่อมต่อที่ถูกต้อง หรือหลังจากการระงับ `OPEN` นานที่สุดสำหรับประเภทความล้มเหลวครั้งล่าสุด (ค่า `cooldownByKind` มิฉะนั้น `resetTimeout`, × `maxBackoffMultiplier` อย่างน้อยหนึ่งคูลดาวน์) โดยไม่มีความล้มเหลวใหม่
- ผู้ให้บริการ `OPEN` — ถูกบล็อกชั่วคราว การกำหนดเส้นทางคอมโบข้ามมัน
- `HALF_OPEN` หมดเวลารีเซ็ต — ผ่านไป; อนุญาตให้มีการร้องขอการสอบสวน

**ค่าเริ่มต้นที่กำหนดค่าได้ (`open-sse/config/constants.ts` เปิดเผยในแดชบอร์ด → การตั้งค่า → ความยืดหยุ่น):**

| ระดับ    | เสื่อมโทรมลง ณ | เปิดที่             | รีเซ็ตการหมดเวลา |
| -------- | -------------- | ------------------- | ---------------- |
| OAuth    | 5 ความล้มเหลว  | ความล้มเหลว 8 ครั้ง | 60s              |
| คีย์ API | 7 ความล้มเหลว  | 12 ความล้มเหลว      | 30s              |

`degradationThreshold` ควบคุมเมื่อผู้ให้บริการเข้าสู่ `DEGRADED`; `failureThreshold` ควบคุมเมื่อเปิดและถูกข้าม `PROVIDER_PROFILES.local` (2 ความล้มเหลว / 15 วินาที) ถูกกำหนดไว้ใน `open-sse/config/constants.ts` แต่** ยังไม่ได้ต่อสาย** : `getProviderCategory()` ส่งคืนเฉพาะ `oauth` หรือ `apikey` ดังนั้นผู้ให้บริการในพื้นที่จึงใช้โปรไฟล์ OAuth หรือคีย์ API

**รหัสการเดินทาง:** `[408, 500, 502, 503, 504]` สถานะระดับผู้ให้บริการเท่านั้น ทำ NOT trip เพื่อหาข้อผิดพลาดระดับบัญชี ( 401/403/429 — ส่วนใหญ่อยู่ในคูลดาวน์หรือล็อคเอาต์)

**การกู้คืนที่ขี้เกียจ:** เมื่อ `OPEN` หมดอายุ `getStatus()`, `canExecute()`, `getRetryAfterMs()` รีเฟรชสถานะเป็น `HALF_OPEN` การอ่านแบบเดียวกัน (และความล้มเหลวครั้งถัดไป) จะสลาย `DEGRADED` เก่ากลับไปเป็น `CLOSED` ไม่จำเป็นต้องจับเวลาพื้นหลัง

---

### เลือกใช้คูลดาวน์ผู้ให้บริการส่วนกลาง (ประตูหน้าต่าง)

หนึ่งในสี่** เลือกใช้** เลเยอร์ (`PROVIDER_COOLDOWN_ENABLED`, default** ปิด** ) เก็บหน่วยความจำคำขอข้ามของผู้ให้บริการที่ล้มเหลวใน `open-sse/services/providerCooldownTracker.ts` ปรึกษาโดยการแก้ไขเป้าหมายคอมโบ ดังนั้นคำขอคอมโบที่ต่อเนื่องกันจะหยุดการเดินผู้ให้บริการที่เพิ่งล้มเหลวอีกครั้ง รายการระดับผู้ให้บริการให้เกียรติประตูหน้าต่าง `PROVIDER_PROFILES` :

| ประวัติโดยย่อ | ทริปหลัง (`providerFailureThreshold`) | ข้างใน (`providerFailureWindowMs`) | เจ๋งสำหรับ (`providerCooldownMs`) |
| ------------- | ------------------------------------: | ---------------------------------: | --------------------------------: |
| OAuth         |                                  `10` |                            `15min` |                            `5min` |
| คีย์API       |                                  `15` |                            `30min` |                           `10min` |

ต่ำกว่าเกณฑ์ที่ผู้ให้บริการอยู่** ไม่** ถือว่าระบายความร้อน ความสำเร็จทำให้หน้าต่างว่างเปล่า รายการระดับการเชื่อมต่อ (`provider:connectionId`) จะเก็บ `minRetryCooldownMs → maxRetryCooldownMs` backoff แบบเอ็กซ์โปเนนเชียลแทน แทนที่: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}` ตัวป้องกันการถดถอย: `tests/unit/provider-cooldown-window-gate.test.ts`

## 2. คูลดาวน์การเชื่อมต่อ

**ขอบเขต:** ผู้ให้บริการรายเดียว connection/account/key.

**วัตถุประสงค์:** ข้ามคีย์ที่ไม่ถูกต้องไปหนึ่งคีย์ในขณะที่การเชื่อมต่ออื่นๆ สำหรับผู้ให้บริการรายเดียวกันยังคงให้บริการอยู่

**การนำไปปฏิบัติ:**

- ทำเครื่องหมายว่าไม่พร้อมใช้งาน: `src/sse/services/auth.ts::markAccountUnavailable()`
- การเลือก: `getProviderCredentials*` ในไฟล์เดียวกัน
- การคำนวณคูลดาวน์: `open-sse/services/accountFallback.ts::checkFallbackError()`
- การตั้งค่า: `src/lib/resilience/settings.ts`

**ฟิลด์ต่อการเชื่อมต่อ:**

- `rateLimitedUntil` — ประทับเวลาจนกว่าคูลดาวน์จะหมดลง
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ตัวนับแบ็คออฟเอ็กซ์โปเนนเชียล

**คูลดาวน์เริ่มต้น:**

- ฐาน OAuth : 5 วินาที
- ฐานคีย์ API: 3 วินาที
- API-key 429: ชอบข้อความรีเซ็ตอัปสตรีม `Retry-After`/reset headers/parseable
- แบ็คออฟ: `baseCooldownMs * 2 ** failureIndex`

**ต่อผู้ให้บริการลองใหม่ล่าช้า** หน้ารายละเอียดผู้ให้บริการมี** ลองล่าช้าอีกครั้ง** เลือก (อัตโนมัติ, 15 วินาที ถึง 1 ชั่วโมง) มันบันทึก `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600 ถึง `PATCH /api/resilience`) เมื่อข้อผิดพลาดขีดจำกัดอัตราไม่มีคำแนะนำในการลองอัปสตรีมใหม่ ค่านั้นจะแทนที่การถอยกลับที่ปรับขนาดสำหรับผู้ให้บริการ และรีเซ็ต `backoffLevel` เป็น 0 (`open-sse/services/rotationConfig.ts::overrideFor`) ลำดับความสำคัญของข้อผิดพลาดที่จำกัดอัตรา โดยสูงสุดอยู่ก่อน: คำแนะนำในการลองอัปสตรีมอีกครั้ง จากนั้นต่อการเชื่อมต่อ `providerSpecificData.rotationOverrides.rateLimitResetSeconds` จากนั้นต่อความล่าช้าในการลองใหม่ต่อผู้ให้บริการ จากนั้น env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` จากนั้นจึงปรับขนาดแบ็คออฟ อัตโนมัติลบฟิลด์ โดยจะมีผลกับเหตุผลในการจำกัดอัตราเท่านั้น โดยจะไม่ส่งผลต่อสถานะเทอร์มินัล

**เพดาน `Retry-After` ภายในต่อผู้ให้บริการ** `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` ที่เป็นตัวเลือก (จำนวนเต็ม 1–2592000, `PATCH /api/resilience` ว่างตามค่าเริ่มต้น) ผูกมัดการรอภายใน NEW ที่มาจากส่วนหัว `Retry-After` อัปสตรีม: คูลดาวน์ connection/model ใน `checkFallbackError()` การรอภายในที่อ่านโดยพาธข้อผิดพลาดในการสตรีมและไม่ใช่การสตรีม (`internalRetryAfterMs`) การหยุดชั่วคราวของสุขภาพคีย์ และคูลดาวน์การหมุน Codex โดยจะแปลงเป็นโปรไฟล์ที่มีประสิทธิภาพเป็น `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) กฎ:

- เฉพาะการรอที่สร้างขึ้นหลังจากบันทึกการตั้งค่าแล้วเท่านั้นที่จะต่อยอด คูลดาวน์ที่เก็บไว้จะหมดอายุตามเวลาเดิม
- ด้วยการตั้งค่าเพดาน `Retry-After` จะถูกอ่านอย่างเคร่งครัด: วินาทีที่เป็นบวกหรือวันที่ HTTP ในอนาคต `60junk`, `-1`, `0`, `1.5` และวันที่หมดอายุจะถูกยกเลิก และ `X-RateLimit-Reset` ที่ถูกต้องจะยังคงใช้กับระยะเวลาเดิม (ไม่เคยต่อยอด)
- คูลดาวน์กฎที่ชัดเจน เส้นทางโควต้ารายวัน (TPD) รายสัปดาห์และเซสชัน คำแนะนำ body/`RetryInfo` และการระบุเกตเวย์สังเคราะห์ใหม่จะรักษากำหนดเวลาของตัวเองไว้
- `Retry-After` ที่ส่งกลับไปยังไคลเอ็นต์ไม่ได้ถูกจำกัดด้วยการตั้งค่านี้ ไม่ว่าจะมีหรือไม่มีค่าก็ตาม ทั้งในข้อผิดพลาดในการสตรีมและไม่ใช่การสตรีม โดยจะยังคงเป็นการส่งอัปสตรีม โดยขึ้นอยู่กับ `CLIENT_RETRY_AFTER_MAX_SECONDS` เท่านั้น
- ผู้ให้บริการที่ไม่มีค่าจะเก็บพฤติกรรมก่อนหน้านี้ไว้อย่างแน่นอน ไม่มีแฟล็กคุณลักษณะ

**ป้องกันฝูงฟ้าผ่า:** ป้องกันความล้มเหลวที่เกิดขึ้นพร้อมกันจากการขยายคูลดาวน์มากเกินไปหรือการเพิ่มค่า `backoffLevel` เป็นสองเท่า

**ขีดจำกัดการเกิดพร้อมกัน 429 จะไม่ไต่ขึ้นบันไดแบ็คออฟ** `429` ที่เนื้อหารายงานขีดจำกัดการทำงานพร้อมกัน ("คำขอพร้อมกันมากเกินไป", "ขีดจำกัดการทำงานพร้อมกัน", "ขีดจำกัดคำขอแบบขนาน", GLM `并发数过高`) หมายความว่าบัญชีมีประสิทธิภาพดีแต่ไม่ว่าง `checkFallbackError()` ส่งคืนเหตุผล `concurrency_limited`: เฟลโอเวอร์ไปยังการเชื่อมต่อถัดไปตอนนี้ ทำให้การเชื่อมต่อนี้เย็นลงสำหรับ `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) คงที่หรือคำแนะนำในการลองอัปสตรีมใหม่ เก็บ `backoffLevel` ไม่เปลี่ยนแปลง และตั้งค่า `skipProviderBreaker` เนื้อความโควต้าที่ชัดเจนยังคงชนะ ดังนั้นเนื้อความที่ตรงกับรูปแบบโควต้าจะยังคงตัดสินโควต้า การตรวจจับ: `looksLikeConcurrencyLimit()` ใน `src/shared/utils/classify429.ts`; คำตัดสิน: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (ของเบรกเกอร์ `FailureKind`) ไม่มีการเปลี่ยนแปลงและยังคงอ่าน `rate_limit` สำหรับเนื้อหาเหล่านี้

**แผงขายเนื้อหาสตรีมไม่ทำให้บัญชีเย็นลง** เมื่อ content-stall watchdog (`open-sse/utils/streamHandler.ts`) ยอมแพ้กับสตรีมที่ไม่ได้ส่งเอาต์พุตโมเดลทันเวลา `markAccountUnavailable()` จะบันทึกข้อผิดพลาดในการเชื่อมต่อแต่ไม่ได้ตั้งค่าคูลดาวน์: แผงลอยเป็นของคำขอนั้น ซึ่งส่วนใหญ่มักจะเป็นการเปลี่ยนเหตุผลระยะยาวโดยยังไม่มีเอาต์พุต ผู้ดำเนินการสามารถเลือกกลับเข้าร่วมด้วย `resilienceSettings.streamStallCooldown.enabled` (ค่าเริ่มต้น `false`)

**สัญญาณเวลาในการตอบสนองสำหรับการเลือกบัญชี `p2c`** ความพยายามที่ส่งแต่ละครั้งจะบันทึกเวลาเป็นไบต์แรกและผลลัพธ์ต่อการเชื่อมต่อ (และต่อโมเดล + การเชื่อมต่อ) ในหน้าต่างกลิ้งในหน่วยความจำ: 20 ตัวอย่างสุดท้ายภายใน 15 นาที (`open-sse/services/connectionLatencyTracker.ts` บันทึกจาก `safeLogEvents()` ใน `src/sse/handlers/chatHelpers.ts`) เมื่อ `resilienceSettings.p2cLatency.weight` อยู่เหนือ `0` (ช่วง 0-20, ค่าเริ่มต้น `0` ปิด = ) `compareP2CConnections()` ใน `src/sse/services/auth.ts` จะเพิ่มคะแนน `weight` สูงสุดให้กับผู้สมัครแต่ละคนของคู่นั้น ครึ่งหนึ่งมาจากเวลาแฝงซึ่งเป็นอัตราส่วนต่อตัวเลือกที่เร็วกว่า (ช้าสองเท่าใช้เวลาครึ่งหนึ่งเต็ม) และอีกครึ่งหนึ่งมาจากอัตราข้อผิดพลาดแบบกลิ้ง คำนี้ใช้เฉพาะเมื่อผู้สมัครทั้งสองมีตัวอย่างอย่างน้อย 3 ตัวอย่าง ดังนั้นบัญชีใหม่จะไม่ถูกลงโทษ และเพดานยังคงอยู่ต่ำกว่าบทลงโทษที่ถูกบล็อคโควต้าและโควต้าหมด มันไม่ได้เพิ่มวงจรของตัวเอง: บัญชีที่ล้มเหลวยังคงได้รับการจัดการโดยเลเยอร์คูลดาวน์ การล็อกเอาต์ และเบรกเกอร์ ตั้งค่าด้วย `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`

**เฟรมการให้เหตุผลรีสตาร์ทงบประมาณแผงเนื้อหา** โมเดลการใช้เหตุผลสามารถคิดเป็นเวลาหลายนาทีก่อนโทเค็นที่มองเห็นได้ครั้งแรก: Claude สตรีมเฟรม `thinking_delta` ซึ่งข้อความการคิดอาจว่างเปล่า และ Responses API จะสตรีมรายการการให้เหตุผลทีละรายการ `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) จดจำเฟรมเหล่านี้ และโปรแกรมเฝ้าระวังจะรีสตาร์ทงบประมาณในแต่ละเฟรม แทนที่จะยกเลิกเทิร์น ยังคงไม่ใช่เอาต์พุตของโมเดล ดังนั้นเทิร์นที่ลงท้ายด้วยการใช้เหตุผลเพียงอย่างเดียวยังคงรายงานว่าว่างเปล่า และเทิร์นที่หยุดการให้เหตุผลและส่งเฉพาะการเต้นของหัวใจเท่านั้นที่ยังคงสะดุดกับสุนัขเฝ้าบ้าน

เฟรม `reasoningContentEvent` ไบนารี่ของ Kiro ที่มีลายเซ็นที่ไม่ว่างเปล่าจะรักษากิจกรรมการใช้เหตุผลนี้ผ่านตัวดำเนินการเป็นเดลต้า `reasoning_content` ที่ว่างเปล่า ลายเซ็นจะไม่ถูกส่งต่อ ข้อมูลเมตา เฟรมที่ไม่สมบูรณ์ และลายเซ็นว่างเปล่าไม่ได้เริ่มงบประมาณเนื้อหาใหม่ การหมดเวลาใช้งานสตรีมอิสระและการยกเลิกไคลเอ็นต์ยังคงมีผล (`open-sse/executors/kiro/reasoning.ts`)

**สถานะเทอร์มินัล (คูลดาวน์NOT ):**

- `banned` — ตั้งค่าโดยการตรวจจับคำหลักที่ถูกแบน / การแบนบัญชี (ดู [BAN_DETECTION](../security/BAN_DETECTION.md) ) การปฏิเสธต่อคำขอต้นน้ำ (`request_rejected` เช่น Anthropic OAuth 403 "ไม่อนุญาตคำขอ") ไม่เคยตั้งค่า: จะถูกนับต่อการเชื่อมต่อและโมเดล และนำโมเดลนั้นออกจากการหมุนโดยมีคูลดาวน์ที่เพิ่มขึ้นต่อยอดที่ `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ชั่วโมง) หรือทำให้การเชื่อมต่อเย็นลงเมื่อไม่รู้จักโมเดล — `open-sse/services/requestRejectedStreak.ts`
- `expired` (เปลี่ยนไปใช้เทอร์มินัลหลังจากลองจำกัดขอบเขตแล้ว — `EXPIRED_RETRY_MAX = 3` พร้อมด้วย exponential backoff — ดังนั้นข้อผิดพลาด OAuth ชั่วคราวสามารถรักษาตัวเองได้ก่อนที่บัญชีจะถูกปิดการใช้งานอย่างถาวร)
- `credits_exhausted`

สิ่งเหล่านี้จะคงอยู่จนกว่าข้อมูลรับรองจะเปลี่ยนไปหรือผู้ปฏิบัติงานจะรีเซ็ตข้อมูลเหล่านั้น อย่าเขียนทับสถานะของเทอร์มินัลด้วยสถานะคูลดาวน์ชั่วคราว

**การกู้คืนที่ขี้เกียจ:** เมื่อ `rateLimitedUntil` ผ่านไป การเชื่อมต่อจะมีสิทธิ์อีกครั้ง เมื่อใช้สำเร็จ `clearAccountError()` จะล้างช่องข้อผิดพลาดทั้งหมด

### ผนังการใช้งาน Claude OAuth : เลนที่มีลำดับความสำคัญต่ำกว่า + รีเซ็ตขีดจำกัดเซสชัน

**ขอบเขต:** การเชื่อมต่อการสมัครสมาชิก Claude (OAuth) หนึ่งรายการ คุณสมบัติทั้งสองอย่างคือ** เลือกใช้ต่อการเชื่อมต่อ** (แก้ไขการเชื่อมต่อ → Claude ส่วน → `lowPriorityMode` / `autoLimitReset` ใน `providerSpecificData` ทั้งเป็นค่าเริ่มต้นปิด) และมิเรอร์คำสั่ง `/low-priority` และ `/limit-reset` ของรหัส Claude (สัญญาสายที่บันทึกจาก Claude Code 2.1.263)

**การนำไปปฏิบัติ:**

- การจำแนกประเภทการตอบสนอง + ของเครื่องสถานะ: `open-sse/services/claudeLowPriority.ts`
- รีเซ็ตไคลเอ็นต์ status/claim : `open-sse/services/claudeLimitReset.ts`
- ตะขอผู้ดำเนินการ (การฉีดส่วนหัว + ลองบัญชีเดียวกันอีกครั้ง): `open-sse/executors/base.ts::execute()`
- ความคงอยู่ของการเลือกใช้: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**สิ่งกระตุ้น:** กำแพงการใช้งาน 5 ชั่วโมง — a `429` ซึ่งส่วนหัวมี `anthropic-ratelimit-unified-status: rejected` และเมื่อบัญชีมีสิทธิ์ `anthropic-ratelimit-unified-slow-offer: treatment` ไม่มีการส่งสิ่งใดก่อนกำแพงแรกนั้น 429; การระเบิด 429 โดยไม่มีส่วนหัวแบบรวมจะผ่านเส้นทางคูลดาวน์ปกติ

**เลนที่มีลำดับความสำคัญต่ำกว่า** (`lowPriorityMode`):

- บนผนัง 429 ผู้ดำเนินการยอมรับข้อเสนอและลองอีกครั้งทันที** เดียวกัน** บัญชีกับ `anthropic-usage-limit: slow`; เลนจะยังคงทำงานอยู่จนกว่าจะมีการประกาศ `anthropic-ratelimit-unified-reset` (+ 60s Grace) และทุกคำขอในหน้าต่างนั้นจะมีส่วนหัว การสกัดกั้น 429 ไม่ถึง `handleChatCore` ดังนั้นการเชื่อมต่อจึงเป็นเช่นนั้น** ไม่** ติดคูลดาวน์และไม่หมุนออกไป
- `anthropic-ratelimit-unified-slow-status` ในการตอบกลับในภายหลัง: `active` / `not_needed` เก็บเลน; `slot_busy` (429) หรือ `529` รอ `anthropic-ratelimit-unified-slow-retry-after` ของเซิร์ฟเวอร์ (ค่าเริ่มต้น 20 วินาที, แคลมป์ 5–600 วินาที, ± 30% กระวนกระวายใจ) แล้วลองอีกครั้ง ขอบเขตด้วย `anthropic-ratelimit-unified-slow-max-wait` (ค่าเริ่มต้น 20 นาที, แคลมป์ 1 นาที–6 ชั่วโมง) — เลยผ่านไปที่เลนสิ้นสุดและบล็อกการยอมรับเย็นลง 10 นาที การรอยังถูกจำกัดด้วยสิ่งที่เหลืออยู่ของการหมดเวลาเริ่มต้นอัพสตรีมของคำขอ (`resolveFetchStartTimeout` โดยค่าเริ่มต้น 10 นาที) ลบด้วยระยะขอบ 5 วินาที: หากไม่มีการจำกัดดังกล่าว การรอสูงสุดเริ่มต้น 20 นาทีจะคงอยู่นานกว่าคำขอ และโหมดสลีปจะถูกยกเลิกกลางคัน โดยปรากฏ `TimeoutError` แทนที่จะเป็นการระบายความร้อนด้วย `max_wait` end + ที่สง่างาม
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible` โรลโอเวอร์หน้าต่าง 5h หรือ `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ซึ่งลงท้ายด้วย `extra_usage` ในสถานะใด ๆ เนื่องจากส่วนที่จ่ายเกินตอนนี้ครอบคลุมกำแพง) สิ้นสุดเลน การตอบสนองจะไหลไปสู่เส้นทางคูลดาวน์ปกติ `budget_exhausted` จะถูกจดจำจนกว่าจะมีการรีเซ็ตงบประมาณที่ประกาศ (≤ 8 วัน)
- การตรวจสอบผนังจะดำเนินการหลังจากความพยายามภายในที่ขับเคลื่อนด้วย 400 ของผู้ดำเนินการเอง (การแก้ไขบริบท, ที่หนีบ thinking/effort, การเรียนรู้อัตโนมัติของพารามิเตอร์) ดังนั้นกำแพง 429 ที่พื้นผิวเพียงหนึ่งครั้งในการลองใหม่เหล่านั้นยังคงถูกสกัดกั้น แทนที่จะไปถึงเส้นทางคูลดาวน์
- สถานะอยู่ในหน่วยความจำต่อการเชื่อมต่อ (การรีสตาร์ทมีค่าใช้จ่ายเพิ่มอีกหนึ่งกำแพง 429 เพื่อยอมรับอีกครั้ง)

**รีเซ็ตขีดจำกัดเซสชัน** (`autoLimitReset` ลองก่อนเลนเมื่อทั้งคู่เปิดอยู่):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` บล็อก; เมื่อ `arm: "reset"` และ `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` กับ `{ "program": "juniper_tide" }` (องค์กร UUID จาก `providerSpecificData.organizationUUID`, bootstrap ทางเลือก)
- `result: reset|not_limited` → คำขอจะถูกลองอีกครั้งด้วยความเร็วสูงสุด (ไม่มีส่วนหัวที่ช้า) `already_used` / `not_offered` memoise `next_available_at` (ค่าเริ่มต้นหนึ่งสัปดาห์); ความล้มเหลวใด ๆ จะถอยออกไป 15 นาที การรีเซ็ตจะเกิดขึ้นสัปดาห์ละครั้งและยังคงนับรวมในขีดจำกัดรายสัปดาห์

ยามการถดถอย: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`

### ใช้การรีเซ็ตแบบธนาคารโดยอัตโนมัติ

**ขอบเขต:** การเชื่อมต่อการสมัครสมาชิก Codex และ Claude (OAuth)** เลือกใช้** : การตั้งค่า `bankedResetAutoApply` ปิดอยู่และอยู่ในโหมด `dry-run` ตามค่าเริ่มต้น (การตั้งค่า → AI → ใช้การรีเซ็ตแบบธนาคารโดยอัตโนมัติ)

**วัตถุประสงค์:** ใช้จ่ายการรีเซ็ตแบบธนาคารด้วยตนเองเมื่อบัญชีถึงขีดจำกัดการใช้งาน แทนที่จะรอให้ผู้ให้บริการกด "แลก" ในหน้าขีดจำกัดของผู้ให้บริการ

| ประเภทสินเชื่อ (`creditTypes`) | สิ่งที่แลกมา                                    | มันวิ่งไปไหน.                                     |
| ------------------------------ | ----------------------------------------------- | ------------------------------------------------- |
| `codexCredits`                 | Codex รีเซ็ตเครดิต                              | งานพื้นหลังทุกๆ 60 วินาที                         |
| `claudeCredits`                | เงินช่วยเหลือจากธนาคาร Claude (เครดิต `GRANT` ) | งานพื้นหลังทุกๆ 60 วินาที                         |
| `claudeSessionReset`           | Claude รีเซ็ตขีดจำกัดเซสชันรายสัปดาห์ (ด้านบน)  | เส้นทางคำขอโดยใช้นโยบายเดียวกันกับการสลับต่อบัญชี |

**การนำไปปฏิบัติ:**

- การตัดสินใจที่แท้จริง (กฎเดียวที่กำหนดไว้สำหรับทั้งสองเส้นทาง): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- งานพื้นหลัง: `src/lib/services/bankedResetAutoApply.ts` (เริ่มใน `src/instrumentation-node.ts`)
- ประตูคำขอเส้นทาง Claude : `src/lib/usage/claudeSessionResetPolicy.ts` ลงทะเบียนผ่าน `setClaudeLimitResetPolicy()` ใน `open-sse/services/claudeLimitReset.ts`
- ประวัติ ตัวพิมพ์ใหญ่ และ webhook: `src/lib/usage/bankedResetAudit.ts`
- ประวัติ API: `GET /api/settings/banked-reset-auto/history?limit=50` (รับรองความถูกต้องการจัดการ)

**ลำดับการตัดสินใจ** (กฎข้อแรกที่ล้มเหลวคือเหตุผลที่บันทึกไว้):

1. ปิดคุณสมบัติ ปิดประเภทเครดิต หรือบัญชีอยู่นอกขอบเขต (`accountScope` `all` / `selected` บวกกับแผนที่ `connections` ต่อบัญชี)
2. นอกกำหนดการ UTC ที่เป็นทางเลือก (`startHourUtc` > `endHourUtc` ข้ามเที่ยงคืน)
3. ขีดจำกัดในช่วง 24 ชั่วโมงที่ผ่านมา: `maxPerAccountPerDay` (1), `maxPerDay` (3) และ `minSpacingMinutes` (30) ระหว่างการไถ่ถอนสองครั้งใดๆ
4. ทริกเกอร์: หน้าต่าง `session` หรือ `weekly` แบบมีกำแพง (อ่านจาก `getQuotaWindowStatus().reachedThreshold` ไม่ใช่ `isAccountQuotaExhausted()` ซึ่งจะรายงานเฉพาะบัญชีที่ใช้ไปทุกหน้าต่าง) หรือเครดิตจะหมดอายุภายใน `expiringCreditHours` (24) ในบัญชีที่ใช้อย่างน้อย `expiringCreditMinUsedPercent` (50)
5. Natural-reset guard: ข้ามเมื่อหน้าต่าง 5 ชั่วโมงที่มีกำแพงรีเซ็ตภายใน `sessionResetGuardMinutes` (90) หรือหน้าต่างรายสัปดาห์ที่มีกำแพงภายใน `weeklyResetGuardHours` (12)
6. ชั้นรายสัปดาห์: ข้ามการรีเซ็ต 5 ชั่วโมงเมื่อรายสัปดาห์ที่เหลือต่ำกว่า `weeklyFloorPercent` (10)
7. โหมด `last-resort` : ข้ามไปในขณะที่บัญชีอื่นที่อยู่ในขอบเขตของผู้ให้บริการรายเดียวกันมีเหลืออย่างน้อย `poolHeadroomPercent` (10) ในทั้งสองหน้าต่าง เครดิตที่หมดอายุจะกระตุ้นให้ข้ามสิ่งนี้
8. `dry-run` บันทึกแถวและไม่แลกอะไรเลย `last-resort` และ `eager` แลก

ข้อมูลโควต้าที่หายไปจะไม่ปลดล็อคการแลกรางวัล: ไม่ทราบเวลารีเซ็ตหรือข้ามการใช้งานรายสัปดาห์

**รีเซ็ตเซสชัน Claude :** เมื่อปิดฟีเจอร์หรือปิด `claudeSessionReset` การสลับ `autoLimitReset` ต่อบัญชีจะตัดสินใจเหมือนเดิมทุกประการ เมื่อเปิดทั้งสองอย่าง คุณลักษณะนี้จะมาแทนที่การสลับต่อบัญชี: บัญชีที่อยู่ในขอบเขตสามารถอ้างสิทธิ์ได้เฉพาะเมื่อนโยบายอนุญาตเท่านั้น และในโหมด `dry-run` จะไม่มีการอ้างสิทธิ์ใดๆ

**ความปลอดภัย:** งานจะแลกได้มากที่สุดหนึ่งเครดิตต่อขีด ตัดสินใจก่อนที่จะแสดงรายการเครดิต (บัญชีที่ข้ามจะไม่ปรากฏในรายการ) ใช้คีย์ idempotency `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` และสำรองบัญชีออกเป็นเวลา 1 ชั่วโมงหลังจากการลงรายการหรือการไถ่ถอนที่ล้มเหลว ทุกการตัดสินใจไถ่ถอน ความล้มเหลว และการทดลองดำเนินการจะถูกเขียนไปยัง `audit_log` (`action: "bankedReset.redeem"` ไม่มีโทเค็นหรือรหัสเครดิต) ตัวพิมพ์ใหญ่จะนับจากแถวเหล่านั้น ดังนั้นจึงสามารถรีสตาร์ทได้ การแลกที่สำเร็จจะทำให้ `provider.reset_redeemed` webhook เริ่มทำงานเช่นกัน

ยามการถดถอย: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`

### ความสัมพันธ์ของเซสชัน (#7274)

**ขอบเขต:** เซสชันไคลเอนต์หนึ่งรายการ (ส่วนหัว `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) ถูกตรึงไว้ที่การเชื่อมต่อเดียวสำหรับ** ใดๆ** ผู้ให้บริการ

**วัตถุประสงค์:** รักษาตัวแทนแบบหลายรอบ (รหัส Claude, aider, ตัวแทนแบบกำหนดเอง) ในบัญชีเดียวกันข้ามคำขอ ลดการสูญเสียบริบทข้ามบัญชีและการเริ่มต้นเย็น 429 ซ้ำกับผู้ให้บริการที่มีสถานะเซสชันต่อบัญชี

**การนำไปปฏิบัติ:**

- ความละเอียด TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- ปักหมุด selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- หมุดใหม่: `fill-first`, `priority` และ `cost-optimized` ปักหมุดเซสชันใหม่ไปยังบัญชีที่มีสิทธิ์บัญชีแรกตามลำดับความสำคัญ (ข้ามบัญชีตามขีดจำกัดการทำงานพร้อมกัน) ดังนั้นลำดับความสำคัญที่ต่ำกว่าจะยังคงเฟลโอเวอร์เท่านั้น กลยุทธ์บัญชีอื่นๆ ปักหมุดไว้ที่บัญชีที่ใช้ล่าสุดน้อยที่สุด (`startsNewSessionsOnLru()`)
- การแยกส่วนหัว (ทั่วไป ผู้ให้บริการใดๆ): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- ตารางพินที่คงอยู่: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- การตั้งค่า: `sessionAffinityTtlMs` ( TTL ทั่วโลกในหน่วย ms, `0` ปิดการใช้งาน) — `src/lib/db/settings.ts` เปลี่ยนชื่อจาก `codexSessionAffinityTtlMs` ของ Codex เท่านั้นโดยการย้าย `124_generic_session_affinity_ttl.sql` ซึ่งดำเนินการผ่าน Codex TTL ที่กำหนดค่าไว้ก่อนหน้านี้เป็นค่าเริ่มต้นใหม่

ก่อนหน้า #7274, `resolveSessionAffinityTtlMs()` ฮาร์ดประกันเป็น `0` สำหรับผู้ให้บริการทุกรายยกเว้น `codex` ดังนั้นการตั้งค่า TTL (และส่วนหัวของเซสชัน) จึงไม่มีผลกระทบใด ๆ แม้ว่ากลไกการปักหมุดและการแยกส่วนหัวจะไม่เชื่อเรื่องพระเจ้าของผู้ให้บริการแล้วก็ตาม การแก้ไขได้ลบการกลับมาก่อนกำหนดนั้น ขณะนี้ TTL ใช้เหมือนกันกับผู้ให้บริการทุกรายเมื่อตั้งค่าทั่วโลกไว้เหนือ `0`

ส่วนหัวที่สัมพันธ์กับเซสชันทั้งสามจะไม่ถูกส่งต่อ ตัวดำเนินการ — อัปสตรีมจะสร้างส่วนหัวอัปสตรีมของตนเองตั้งแต่เริ่มต้น แทนที่จะส่งส่วนหัวของไคลเอ็นต์ผ่าน ดังนั้นนี่จึงเป็นรหัสความสัมพันธ์ภายในเท่านั้น

### สัญญาเช่าการเชื่อมต่อเซสชันที่ได้รับการจัดการพิเศษ

**ขอบเขต:** หนึ่ง HTTP ที่ได้รับการจัดการที่ใช้งานอยู่ client/session เป็นเจ้าของการเชื่อมต่อ OmniRoute ที่มีสิทธิ์หนึ่งการเชื่อมต่อ

**วัตถุประสงค์:** มอบความเป็นเจ้าของการเชื่อมต่อพิเศษที่คงทนสำหรับลูกค้าที่ต้องการรั้วการกำหนดเส้นทางที่เข้มงวดข้ามคำขอ สิ่งนี้แตกต่างจากความสัมพันธ์ของเซสชัน ซึ่งเป็นการตั้งค่าความต่อเนื่องแบบนุ่มนวล: การเช่าแบบเอกสิทธิ์เฉพาะบุคคลยังคงอยู่ในสถานะวงจรการใช้งานใน SQLite บังคับใช้เจ้าของที่ใช้งานอยู่ทั่วโลกและการเชื่อมต่อที่ใช้งานอยู่เฉพาะ และปฏิเสธการสร้างเก่าก่อนที่จะส่งผู้ให้บริการ

คุณลักษณะนี้เลือกใช้ตามคีย์ API คีย์ที่ได้รับการจัดการจะต้องมีขอบเขต `lease:exclusive` และรายการ `allowedConnections` ที่ไม่ว่างเปล่าอย่างชัดเจน ไคลเอ็นต์ HTTP ใดๆ สามารถใช้จุดสิ้นสุดวงจรการใช้งานได้ ไม่จำเป็นต้องมีชื่อไคลเอ็นต์, user-agent, ผู้ให้บริการ, วิธี OAuth หรือโมเดล สัญญาเช่าเป็นเจ้าของการเชื่อมต่อ ไม่ใช่แบบจำลอง ดังนั้นการเปลี่ยนแปลงแบบจำลองจะยังคงมีผลผูกพันในขณะที่การเชื่อมต่อยังคงมีสิทธิ์ตามปกติ โมเดลปกติ โควต้า สุขภาพ คูลดาวน์ และกฎรายการที่อนุญาตยังคงมีผลบังคับใช้และอาจเปลี่ยนรุ่นเดียวกันเป็นการเชื่อมต่อที่มีสิทธิ์แบบฟรีอื่น

วงจรชีวิตคือ `POST /api/v1/session-leases` โดยมีการดำเนินการ JSON `acquire`, `renew` และ `release` คำขออนุมานที่มีการจัดการจะแสดงค่า `X-OmniRoute-Lease-Owner` ทึบแสงและ `X-OmniRoute-Lease-Generation` ที่แน่นอน เจ้าของใช้ `vlo_` ตามด้วยอักขระ base64url 43 ตัว เก็บเฉพาะแฮช SHA-256 เท่านั้น ทุกรั้วการจัดส่งขั้นสุดท้ายยังผูกคีย์ API ที่ผ่านการรับรองความถูกต้อง ID และการเชื่อมต่อที่ใช้งานอยู่ ID ส่วนหัวการควบคุมการเช่าจะถูกลบออกจากบันทึก สแนปช็อตคำขอที่เก็บไว้ และส่วนหัวของตัวดำเนินการอัปสตรีม

หากการกำหนดเส้นทางแบบธรรมดามีผู้สมัครที่ได้รับการจัดการที่มีสิทธิ์ แต่ผู้สมัครอิสระทุกรายถูกครอบครองโดยสัญญาเช่าที่ใช้งานอยู่ต่างประเทศ OmniRoute ส่งคืน HTTP `429` รหัสการเช่า-ความจุ-ไม่พร้อมใช้งาน สถานะกำลังรอความจุ และขอบเขต `Retry-After` ที่ได้มาจากการหมดอายุที่เกี่ยวข้องเร็วที่สุด สิทธิ์ว่างธรรมดาไม่ใช่การโต้แย้งการเช่า และยังคงรักษาซีแมนทิกส์ข้อผิดพลาดในการกำหนดเส้นทางที่มีอยู่

กลไกที่เกี่ยวข้องยังคงแยกจากกัน:

- การเข้าใช้งานเซสชัน OAuth คือการแจกแจงแบบ soft ภายในกระบวนการสำหรับบัญชี OAuth
- เซมาฟอร์บัญชีให้อนุญาตคำขอพร้อมกันและสิ้นสุดเมื่อคำขอเสร็จสมบูรณ์
- สัญญาเช่าเซสชั่นที่ได้รับการจัดการพิเศษเป็นการเป็นเจ้าของวงจรชีวิตที่คงทนพร้อมกรอบการสร้าง

---

## 3. การล็อกโมเดล

**ขอบเขต:** ทริปเปิล provider + connection + model

**ขอบเขตคีย์ตามสถานะ:** สถานะที่ล้มเหลวจะเป็นตัวกำหนดว่าการล็อกจะเขียนไปยังคีย์ใด
(`resolveLockoutScope()` ใน `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — สัญญาณโควตาหรือสิทธิ์การใช้งาน — ล็อก **ตระกูลโควตา**:
  สำหรับ codex จะเป็นขอบเขต `codex` / `spark` ทั้งหมด (โมเดล `gpt-5*` ทุกโมเดลของ
  connection) สำหรับ provider อื่น ๆ จะใช้ `getQuotaScopedModelForProvider()`
- `404` จะล็อกโมเดลพื้นฐาน (`getModelLockKey()` จะจำกัดให้แคบลงเป็น `not_found`)
- สถานะอื่น ๆ — ความล้มเหลวด้านการขนส่ง/เซิร์ฟเวอร์ `5xx` และ `502` ที่ OmniRoute
  สร้างขึ้นเองจากการตรวจสอบคุณภาพ — จะล็อกเฉพาะทูเพิล
  provider/connection/model ที่ **ตรงกันทุกประการ** เท่านั้น สตรีมที่มีปัญหาของโมเดลหนึ่ง
  ไม่ใช่หลักฐานเกี่ยวกับโควตาของบัญชี ก่อนมีกฎนี้ การตอบกลับว่างเปล่าหนึ่งครั้งบน
  `codex/gpt-5.6-luna` จะนำโมเดล `gpt-5*` ทุกโมเดลของ connection นั้นออกจากการกำหนดเส้นทาง
  เป็นเวลา 2–30 นาที (โดยเพิ่มระดับขึ้นเรื่อย ๆ) ทั้งที่โควตาของโมเดลยังไม่ได้รับผลกระทบ
- ตัวเลือก `scope` ที่ caller ระบุอย่างชัดเจนจะมีผลเหนือกว่าเสมอ (Antigravity ส่งค่า `"exact"`)

**วัตถุประสงค์:** หลีกเลี่ยงการปิดใช้งาน connection ทั้งหมดเมื่อมีเพียงโมเดลเดียวที่ไม่พร้อมใช้งานหรือมีโควตาจำกัด

**ตัวอย่าง:**

- provider ที่มีโควตาแยกตามโมเดลและส่งคืน 429
- provider ภายในเครื่องที่ส่งคืน 404 สำหรับโมเดลที่ไม่มีอยู่หนึ่งโมเดล
- ความล้มเหลวด้านสิทธิ์การใช้งานโหมด/โมเดลเฉพาะของ provider (เช่น โหมดของ Grok)

**การใช้งาน:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`

### แดชบอร์ดการพักโมเดล (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

แสดงรายการการล็อกที่กำลังทำงานอยู่พร้อมด้วย: provider, connection, model, เหตุผล, expiresAt ผู้ปฏิบัติงานสามารถเปิดใช้งานโมเดลอีกครั้งด้วยตนเองจากการ์ดนี้

**REST API:**

- `GET /api/resilience/model-cooldowns` — แสดงรายการการล็อกที่กำลังทำงานอยู่
- `DELETE /api/resilience/model-cooldowns` — เปิดใช้งานอีกครั้งด้วยตนเอง Body: `{provider, connection, model}` Auth: management

### ตัวจัดการการพัก

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)

หน้าเดียวสำหรับทุก connection ที่ถูกนำออกจากการกำหนดเส้นทางด้วยเหตุผลชั่วคราว แทนการเปิดหน้า provider แต่ละหน้า โดยจะแสดงรายการการพักของ connection การล็อกโมเดล และสถานะสิ้นสุด สามารถล้างสถานะเหล่านี้แยกตาม connection ตามรายการที่เลือก หรือสำหรับทุก connection ของ provider และแก้ไขกฎการพักที่มีการปรับแต่งบ่อยที่สุด ได้แก่ `streamStallCooldown.enabled` และการพักพื้นฐาน `connectionCooldown` รวมถึงจำนวนขั้นตอนการเพิ่ม backoff สูงสุดของ OAuth / API-key (บันทึกผ่าน `PATCH /api/resilience`) สถานะสิ้นสุด (`banned`, `expired`, `credits_exhausted`) จะแสดงในรายการ แต่จะไม่ถูกล้างจากที่นี่

การ์ด **กฎการพักสำหรับข้อผิดพลาด** ในหน้าเดียวกันใช้แก้ไขกฎข้อผิดพลาดของผู้ปฏิบัติงาน (`settings.providerErrorRules`) และค่าเริ่มต้นแบบ catch-all ราย provider (`settings.providerErrorDefaults`) ผ่าน `PATCH /api/settings` — ดูหัวข้อ "กฎที่ผู้ปฏิบัติงานประกาศ" ภายใต้ §7 สำหรับวิธีที่กฎเหล่านี้จับคู่ ระยะเวลาคือค่าเริ่มต้น (ไม่มีการพักที่ระบุอย่างชัดเจน), 30 นาที, 1 ชั่วโมง, 5 ชั่วโมง, 24 ชั่วโมง หรือกำหนดเองตั้งแต่ 1 ถึง 43,200 นาที (30 วัน)

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — connection พร้อมสถานะ เวลาการพักที่เหลือ ระดับ backoff ประเภทข้อผิดพลาดล่าสุด และการล็อกโมเดล (ไม่มีข้อมูลรับรอง)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` หรือ `{all: true, provider?}`; ส่งคืน `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI การตั้งค่าการล็อกโมเดล + การกู้คืนด้วยการลดระดับเมื่อสำเร็จ (v3.8.23)

การล็อกโมเดลเปลี่ยนจากพฤติกรรมที่เปิดใช้งานตลอดเวลาและกำหนดค่าตายตัวในโค้ด มาเป็นฟีเจอร์ที่กำหนดค่าได้อย่างสมบูรณ์และเลือกเปิดใช้งานได้ พร้อมการกู้คืนแบบซ่อมแซมตัวเอง

**การ์ดการตั้งค่า:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)
การ์ดนี้ **แตกต่าง** จาก `ModelCooldownsCard` แบบอ่านอย่างเดียวด้านบน (ซึ่งใช้เพียง
_แสดงรายการ_ การล็อกที่กำลังทำงานอยู่) — การ์ดใหม่นี้ใช้_กำหนดค่าพารามิเตอร์_ ค่าเริ่มต้นอยู่ใน
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| การตั้งค่า              | ค่าเริ่มต้น                      | ความหมาย                                                                  |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------- |
| `enabled`               | `false`                          | สวิตช์หลัก — การล็อกโมเดล **ปิดใช้งานตามค่าเริ่มต้น**                     |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | สถานะจาก upstream ที่นับเป็นความล้มเหลหระดับโมเดล                         |
| `baseCooldownMs`        | `120_000` (120 s)                | ระยะเวลาการล็อกเริ่มต้นสำหรับความล้มเหลวครั้งแรก                          |
| `maxCooldownMs`         | `1_800_000` (30 min)             | ขีดจำกัดของระยะเวลาการพักที่เพิ่มระดับแล้ว                                |
| `maxBackoffSteps`       | `10`                             | จำนวนขั้นตอนสูงสุดของการเพิ่มระดับแบบ exponential backoff                 |
| `useExponentialBackoff` | `true`                           | กำหนดว่าจะเพิ่มระยะเวลาการพักแบบเลขชี้กำลังเมื่อเกิดความล้มเหลวซ้ำหรือไม่ |

การตั้งค่าจะคงอยู่ผ่าน settings store ปกติและตรวจสอบความถูกต้องผ่าน resilience settings schema การ์ดจะจำกัดค่า `baseCooldownMs`/`maxCooldownMs` (โดย `maxCooldownMs ≥ baseCooldownMs`) และ `maxBackoffSteps`

**การกู้คืนด้วยการลดระดับเมื่อสำเร็จ:** การกู้คืนไม่ได้อาศัยเพียงการหมดเวลาของตัวจับเวลา การตอบกลับที่ปกติจะลดจำนวนความล้มเหลวของโมเดลลง ทำให้โมเดลที่กลับมาทำงานได้ระหว่างช่วงเวลานั้นหยุดการเพิ่มระดับ (และถูกล้าง) ก่อนที่ตัวจับเวลาจะหมด เมื่อเป้าหมาย combo สำเร็จ `open-sse/services/combo.ts` จะเรียก `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`) ซึ่งจะ **หาร** ค่า `failureCount` ที่จัดเก็บไว้ลงครึ่งหนึ่ง (`Math.floor(failureCount / 2)`); เมื่อค่าลดลงถึง `0` รายการการล็อกจะถูกลบออกทั้งหมด เมธอดคู่กันคือ `recordModelLockoutFailure()` ซึ่งจะเพิ่มจำนวน (และเพิ่มระดับระยะเวลาการพัก) เมื่อเกิดความล้มเหลวภายในช่วงเวลาการเพิ่มระดับ การลดระดับเมื่อสำเร็จนี้ทำงานเพิ่มเติมจากการหมดเวลาของตัวจับเวลาตามปกติ — ทั้งสองเส้นทางสามารถเปิดใช้งานโมเดลอีกครั้งได้

**สถานะ:** lockout ถูกเก็บไว้ **ในหน่วยความจำ** (เป็น `Map` แยกตามโปรเซสของ
`ModelLockoutEntry` โดยใช้ `provider:connectionId:model` เป็นคีย์ ส่วน lock ที่มีขอบเขต
ตรงกันทุกประการใช้ `provider:connectionId:exact:model`) และจะไม่ถูกบันทึกลงใน
DB — ข้อมูลเหล่านี้จะสูญหายเมื่อรีสตาร์ต ระบบจะบันทึก _การตั้งค่า_ ไว้ แต่
_สถานะ_ lockout ที่กำลังทำงานอยู่เป็นข้อมูลชั่วคราว

---

## 4. การควบคุมการแบ่งปันโควต้า (v3.8.36)

บัญชีสมัครสมาชิก (GLM, MiniMax ฯลฯ ) มักจะยอมรับเฉพาะคำขอ ~ 1–3 ที่เกิดขึ้นพร้อมกันเท่านั้น เกินกว่านั้นจะทำให้เกิด 429 วินาทีและคูลดาวน์ นี่คือเฉียบพลันภายใต้** โควต้าแบ่งปัน** (`qtSd/…`) คอมโบ โดยที่คีย์ API หลายคีย์ใช้บัญชีอัปสตรีมร่วมกัน สามชั้นป้องกันไม่ให้บัญชีที่ใช้ร่วมกันถูกน้ำท่วม

### ขีดจำกัดการทำงานพร้อมกันต่อการเชื่อมต่อ (`max_concurrent`)

การเชื่อมต่อของผู้ให้บริการแต่ละรายสามารถประกาศเพดาน `max_concurrent` (`provider_connections.max_concurrent` ตั้งค่าใน modal การเชื่อมต่อ / API / DB) ปล่อยว่างไว้ไม่มีขีดจำกัด นี่คือปุ่มเดียวที่ขับเคลื่อนเลเยอร์การทำให้เป็นอนุกรมด้านล่าง — ตั้งค่าเป็นการทำงานพร้อมกันที่แท้จริงของบัญชี (เช่น GLM ~ 1, MiniMax ~ 2)

### ขีดจำกัดการทำงานพร้อมกันต่อรุ่น (`modelConcurrency`)

การเชื่อมต่อยังสามารถประกาศเพดานการทำงานพร้อมกันต่อรุ่นที่แน่นอนเพิ่มเติมภายในแผนที่ `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

ตั้งไว้ในโมดอลการเชื่อมต่อ (** ขีดจำกัดอัตราจะแทนที่ → ขีดจำกัดการทำงานพร้อมกันต่อโมเดล** , หนึ่ง `model=cap` ต่อบรรทัด) หรือผ่าน `PATCH /api/providers/[id]` ที่มีรูปร่าง JSON เหมือนกัน ความหมายที่สำคัญ:

- **การเชื่อมต่อทั่วทั้งเทียบกับเฉพาะรุ่น:** `maxConcurrent` ยังคงเป็นเพดานการเชื่อมต่อที่ใช้ร่วมกัน เมื่อทั้งสองใช้ เกตทั้งสองจะได้รับอะตอมในเกตคอมโพสิตเดียวกัน (`global → provider → account → model`) พฤติกรรมที่มีประสิทธิผลคือขีดจำกัดที่เข้มงวดยิ่งขึ้น
- **การจับคู่คีย์โมเดลที่ตรงกันทุกประการ:** กุญแจสำคัญคือสตริงโมเดลที่ส่งผ่านไปยังตัวดำเนินการหลังจากการกำหนดเส้นทางความละเอียด — โดยปกติแล้วจะเป็นรหัสโมเดลอัปสตรีมเปลือย (`glm-5`) ไม่ใช่นามแฝง `provider/model` ฝั่งไคลเอ็นต์ (`zai/glm-5` ไม่ตรงกับ `glm-5`) ค่าเป็นเพดานคำขอจำนวนเต็มบวกพร้อมกัน
- **การรอคิวในพื้นที่ ไม่มีการค้นพบ:** คำขอส่วนเกินเข้าคิวภายในเครื่องด้วยซีแมนทิกส์ queue/timeout ที่มีอยู่ (พิมพ์ข้อผิดพลาดการรับเข้า `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ) OmniRoute ไม่พบหรืออนุมานนโยบายอัปสตรีม — จะบังคับใช้เพดานที่แน่นอนตามที่ผู้ปฏิบัติงานกำหนดค่าไว้ ประตูโมเดลอิ่มตัวจะไม่ปิดการใช้งานผู้ให้บริการ และไม่เคยสร้างการล็อกโมเดลถาวร พฤติกรรม 429/cooldown/fallback ของอัปสตรีมยังคงเป็นแบ็คสต็อปข้อผิดพลาด
- **ขอบเขตต่อการเชื่อมต่อ ต่อกระบวนการ:** ตัวพิมพ์ใหญ่ต่อการเชื่อมต่อฐานข้อมูลและเก็บไว้ในหน่วยความจำ ดังนั้นการเชื่อมต่อสองรายการที่ใช้คีย์ API อัปสตรีมเดียวกันซ้ำจึงไม่ทำงานร่วมกัน
- **ไม่ได้กำหนดค่าหมายถึงไม่เปลี่ยนแปลง:** การละเว้นแผนที่ (หรือปล่อยให้ฟิลด์แดชบอร์ดว่าง) จะไม่มีการเพิ่มประตูแบบจำลอง ตัวอย่างการกำหนดค่าโดยไม่ต้องยืนยันขีดจำกัดของผู้ให้บริการสากล:

```text
glm-5=1
glm-4.7=3
```

### การซีเรียลไลซ์คำขอแบ่งใช้โควต้า

เมื่อการจัดส่งโควต้าแชร์กำหนดเป้าหมายการเชื่อมต่อที่ประกาศค่าบวก `max_concurrent` ให้ส่งคำขอไปพร้อมกัน** บัญชี** ถูกทำให้เป็นอนุกรมผ่านเซมาฟอร์ต่อการเชื่อมต่อ (คีย์ `qsconn:<connectionId>`): คำขอที่มากเกินไป** รออยู่ในคิว** แทนที่จะท่วมบัญชี มันคือ** เปิดไม่สำเร็จ** — คิวที่อิ่มตัวหรือการหมดเวลาจะดำเนินการโดยไม่มีช่อง แทนที่จะปฏิเสธคำขอที่สามารถจัดส่งได้ สลับเข้า** การตั้งค่า → ความยืดหยุ่น → โควต้าแบ่งปันต่อการเชื่อมต่อพร้อมกัน** (`resilienceSettings.quotaShareConcurrencyLimit.enabled` เป็นค่าเริ่มต้น) หากไม่มี `max_concurrent` cap พฤติกรรมจะไม่เปลี่ยนแปลง

> ประตูการกำหนดเส้นทางการแบ่งโควต้า (`selectQuotaShareTarget`, DRR + P2C) นั้นเปิดไม่ได้และมีเพียง _deprioritizes_ การเชื่อมต่อ at-cap — พร้อมด้วยพูลการเชื่อมต่อเดี่ยวซึ่งไม่สามารถจำกัดได้ยาก ดังนั้นเซมาฟอร์นี้จึงเป็นสิ่งที่มีน้ำท่วมจริง

### ลองอีกครั้งโดยคำนึงถึงคูลดาวน์คอมโบ

สำหรับทุกกลยุทธ์คอมโบ (เมื่อเปิดใช้งาน) คำขอที่จะตกผลึก 429 สำหรับคูลดาวน์ชั่วคราว SHORT จะรอและจัดส่งใหม่แทนที่จะส่งคืน 429 — ซึ่งจะครอบคลุมหน้าต่าง TPM/RPM คลาส Gemini (~ 60 วินาทีลองใหม่หลังจาก) ในคอมโบหลายรุ่น เช่น เป้าหมายทั้งสองของคอมโบ 2 โมเดลที่มีอัตราจำกัดต่อโมเดล ล้อมรอบด้วย `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) ใน** การตั้งค่า → ความยืดหยุ่น** . มันไม่เคยรอ `quota_exhausted` (ล็อคจนถึงเที่ยงคืน) หรือเหตุผล auth/not-found ด้วยการตั้งค่า `comboTimeoutMs` การรอที่ไม่สามารถเสร็จสิ้นก่อนกำหนดเวลานั้นจะไม่เริ่มต้น (#18998): คอมโบจะตอบพร้อมกันด้วยการตอบสนองของเทอร์มินัลแทนที่จะเป็น `COMBO_TIMEOUT` 504

คำสั่งผสมสามารถเลือกไม่ใช้ `config.comboCooldownWaitEnabled: false` ได้ เฉพาะ `false` ตามตัวอักษรเท่านั้นที่ปิดใช้งานการรอคอมโบที่ใช้ร่วมกันเหล่านี้ (คูลดาวน์หลังการจัดส่งและการรอ circuit-open/model-lock ก่อนการจัดส่ง) และส่วนขยายการหมดเวลาการรองบประมาณรอ Missing หรือ `true` รักษานโยบายสากลไว้ `true` ไม่สามารถเปิดใช้งานการรอที่ปิดใช้งานทั่วโลกได้ `targetTimeoutMs` ที่ชัดเจนยังคงชนะ การเลือกไม่รับนี้จะไม่เปลี่ยนการรอก่อนการจัดส่งแบบ Native-Codex ที่แยกต่างหาก

เกตเดียวกันครอบคลุมกรณีก่อนการจัดส่ง (#16319): เมื่อทุกเป้าหมายของคอมโบถูกข้ามก่อนที่จะพยายามใดๆ เกิดขึ้น เนื่องจากโมเดลอยู่ในการล็อกเอาต์ชั่วคราวระยะสั้น พาธการพยายามเป็นศูนย์จะรอการล็อกไว้ใต้เพดานเดียวกันและจัดส่งใหม่ แทนที่จะตอบ `503 ALL_TARGETS_SKIPPED` ที่ไม่มีคำใบ้ เมื่อไม่อนุญาตให้รอ (เพดาน ความพยายามหรืองบประมาณหมด หรือคุณลักษณะปิด) การตอบสนองของเทอร์มินัลจะอัปเกรดเป็น `429 rate_limit_error` ที่มี `retry_after` / `reset_at` จากการหมดอายุการล็อกชั่วคราวที่เร็วที่สุด โควต้า การตรวจสอบสิทธิ์ และการล็อกที่ไม่พบ จะคงค่า Hint-less 503 ไว้

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. การควบคุมการเข้าคิวของ Request (v3.8.49 · issue #6593)

**ขอบเขต**: คิว rate-limit ภายในเครื่องต่อ provider+connection (`open-sse/services/rateLimitManager.ts`
ซึ่งทำงานบน Bottleneck) อยู่ชั้นถัดลงไปจากกลไกทั้งสามข้างต้น

**`maxWaitMs` กำหนดขอบเขตการรอในคิว; `executionMaxWaitMs` กำหนดขอบเขตการทำงาน**
ทั้งสองถูกแยกออกจากกันโดยเจตนา และไม่มีตัวใดส่งค่าให้กัน

`resilienceSettings.requestQueue.maxWaitMs` คือ **งบประมาณการรอในคิว**: ครอบคลุม
การรอ slot ของ provider แล้วรออยู่ในสถานะ QUEUED และตัวจับเวลาจะถูกล้าง
ทันทีที่งานออกจากสถานะ QUEUED และเริ่มทำงาน
(`rateLimitManager.ts`, `wrappedFn`) request ที่เกินค่านี้จะไม่มีวันไปถึง
upstream ค่าเริ่มต้น 30000ms กำหนดโดย `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
ใน `src/lib/resilience/settings.ts` และถูกปักหมุดโดย
`tests/unit/ratelimit-admission-control-6593.test.ts` ดังนั้นการเปลี่ยนค่านี้
จะทำให้ test นั้นเป็นสีแดง แทนที่จะทิ้งย่อหน้านี้ให้ล้าสมัยอย่างเงียบ ๆ

`resilienceSettings.requestQueue.executionMaxWaitMs` คือค่าที่ Bottleneck
รับเข้าไปเป็น `expiration` ของงาน ซึ่งตัวจับเวลาจะเริ่มหลังจาก dispatch เท่านั้น
เป็นตัวกันชนสำรองสำหรับ executor ที่ไม่มี upstream timeout ของตัวเอง
และจะถูกยกขึ้นให้เท่ากับ fetch-start timeout ของ executor เองหากค่านั้นสูงกว่า
จึงไม่สามารถตัด response ที่กำลังทำงานอยู่อย่างสมบูรณ์กลางคันได้ ค่าเริ่มต้น
600000ms (10 นาที)

การส่งงบประมาณคิวเข้าไปใน `expiration` คือสิ่งที่เคยฆ่า gateway แบบ non-incremental
กลางเที่ยวบิน — เพราะพวกมันทำงานเป็นหลายนาทีอย่างถูกต้องก่อนจะได้ byte แรก —
และเป็นเหตุผลที่ expiration จะถูกเปิดเผยเป็น `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ในขณะที่งบประมาณคิวใช้
รหัส queue-timeout แทน สามารถ override ค่าใดก็ได้ผ่าน `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) หรือ dashboard
(**Settings → Resilience**) ทั้งคู่ถูก clamp ให้อยู่ในช่วง 1ms–24h เมื่อถูก normalize

**ลำดับความสำคัญ สำหรับทั้งคู่:** env var จะให้เพียง _ค่าเริ่มต้น_ เท่านั้น ค่า
ที่บันทึกไว้ใน `resilienceSettings.requestQueue` (dashboard / API patch จัดเก็บ
ใน `key_value`) จะชนะ และค่า
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` ต่อ connection จะชนะอีกที ดังนั้นการตั้ง
env var บน deployment ที่มีค่าที่บันทึกไว้แล้วจึง
ไม่เปลี่ยนแปลงอะไรเลย — ให้ล้างหรืออัปเดตค่าที่บันทึกไว้แทน

ระยะเวลาอยู่ในคิวถูกจำกัดโดย `maxWaitMs`; `maxQueueDepth` ด้านล่างจำกัดว่า
จะมี caller คิวอยู่พร้อมกันได้กี่ตัว

**การ retry ที่ระบุในบอดี: pacing vs lockout** บอดีของ 429 สามารถระบุเวลารอ
ของตัวเองได้ (Gemini `RetryInfo.retryDelay` ข้อความ "retry after Ns") ซึ่ง
`updateFromResponseBody` จะอ่าน เวลารอที่พอดีกับ `maxWaitMs` ของ connection
คือ pacing: limiter จะล้าง reservoir ของตัวเองตามเวลานั้นและ call ที่คิวอยู่
จะ dispatch เมื่อ reservoir เติมเต็ม เวลารอที่นานกว่า `maxWaitMs` ไม่ใช่สิ่งที่
คิวจะรอครบได้ — Gemini ตอบ quota รายวันที่หมดแล้วด้วย
`retryDelay: "86399s"` `Retry-After` ที่ถูก relay บน 429 ที่สร้างใหม่ (#16528)
ทำให้ fallback engine ล็อกโมเดลตามช่วงเวลานั้นอยู่แล้ว แต่การหยุด limiter
ไปด้วยจะยังทำให้ call ใดก็ตามที่มาถึง key เร็วเกินไป (เช่น หลังการ reset
resilience) หยุดชะงักตลอดทั้ง `maxWaitMs` เมื่อเวลารอเช่นนี้มาจาก detail
แบบ `RetryInfo` ของ Google ที่มีชนิด (provenance แบบ `google_rpc_retry_info`)
และ limiter ของ key นั้น scope อยู่กับโมเดลแล้ว (ดู `getLimiterKey`) 429 จะกลายเป็น
การล็อกโมเดลบน connection นั้นแทน (`lockModelForLongBodyRetry` ใน
`open-sse/services/rateLimitManager/bodyRetryPause.ts` จำกัดสูงสุดที่ 24h) และ
limiter จะไม่ถูกหยุด การเลือก account จะข้ามเมื่อพบการล็อกนั้นผ่าน
`isModelLocked()` เช่นเดียวกับ gate ก่อน dispatch ของ combo สำหรับ target ที่
ปักหมุดกับ connection นั้น บน antigravity ซึ่ง limiter เป็นต่อ quota family
การล็อกจะอยู่บนโมเดลที่แน่นอน เหมือนการล็อก quota อื่น ๆ ของมัน ชื่อที่
client ขอมาก็ถูกล็อกด้วยเมื่อ alias ถูก resolve ไปที่โมเดลนั้น เพราะการตรวจสอบ
เหล่านั้นใช้ชื่อที่ร้องขอ; มันถูกล็อกแบบแน่นอน (`lockExactModel`) ดังนั้น alias
ที่ข้าม quota family ของ antigravity หรือ scope ของ codex จะไม่ล็อกของตัวเอง
คำใบ้แบบ prose, `retryDelay` ที่ไม่มีชนิด หรือ
limiter ที่ใช้ร่วมกันทั้ง connection จะคงการหยุดชั่วคราวไว้ เมื่อ limiter ที่
เส้นทาง 429 เพิ่งสร้างใหม่ถูกหยุดจริง caller ที่เวลาคิวที่เหลือจะสิ้นสุดก่อน
การหยุดจะถูกปฏิเสธทันทีด้วยรหัส queue-timeout (`checkLimiterPause`)
แทนที่จะรอจนครบเวลานั้น; เวลาสิ้นสุดที่บันทึกไว้ถูกยึดก่อนที่ limiter จะถูกสร้าง
ตรงจุดที่ Bottleneck เริ่มนาฬิกา refresh ของมัน และการเปลี่ยนแปลงใด ๆ ของ
reservoir ในภายหลังจะลืมมันไป ครอบคลุมโดย
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` และ
`tests/unit/rate-limit-body-retry-pause.test.ts`

**`maxQueueDepth` — เพดานการยอมรับแบบ opt-in (ใหม่)** `resilienceSettings.requestQueue.maxQueueDepth`
จำกัดว่ามี request ได้สูงสุดเท่าใดที่นั่งคิวอยู่ (ยังไม่ได้ dispatch) สำหรับ
provider+connection เดียวพร้อมกัน เมื่อคิวมี request ครบ `maxQueueDepth`
แล้ว request ใหม่จะถูกปฏิเสธอย่างรวดเร็วด้วย error ที่มีชนิด
`code: "RATE_LIMIT_QUEUE_FULL"` **ก่อน** ที่มันจะไปถึง `limiter.schedule()`
เสียอีก — การปฏิเสธจึงถูกและเกิดก่อนงาน
prompt-compression / translation ขั้นปลายทางใด ๆ สำหรับ request นั้น ค่าเริ่มต้น `0` =
ปิดใช้งาน ซึ่งคงพฤติกรรมคิวไม่จำกัดเดิมไว้; จำกัดช่วง 0–100000
override ผ่าน `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) หรือ
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch)

การตรวจสอบการยอมรับเข้าคิวเองเป็น pure function
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) จึง
ทำ unit test ได้โดยไม่ต้องมี Bottleneck limiter จริง

> RFC ที่เปิด #6593 ยังเสนอแฟล็ก `bypassCompressionOnRateLimit`
> ไว้ด้วย อย่างไรก็ตาม pipeline ใน `open-sse/services/compression/` ของ repo นี้
> เป็นการบีบอัด prompt/context บน LLM request ฝั่งขาออก (`chatCore.ts`
> บริเวณบล็อก `resolveCompressionSettings`/`selectCompressionStrategy`)
> ไม่ใช่ HTTP response compression บน body ของ 429 ที่สร้างขึ้น — จึงไม่มี
> code path ที่ตรงกับแฟล็ก bypass ตามตัวอักษร นอกจากนี้ ขั้นตอนการบีบอัด prompt
> ยังทำงาน _ก่อน_ `withRateLimit()` ใน request pipeline อยู่แล้ว ดังนั้น
> การสลับลำดับเพื่อข้ามขั้นตอนนี้เมื่อเกิดการปฏิเสธแบบ queue-full เป็นการเปลี่ยนแปลง
> ที่แยกออกไปและใหญ่กว่าขอบเขตของ issue นี้ จึงตั้งใจ **ไม่** implement
> ไว้ที่นี่ และทิ้งไว้เป็นงานต่อเนื่อง หากการประหยัด CPU ที่ได้คุ้มกับ
> ความเสี่ยงจากการสลับลำดับ

### ตาข่ายนิรภัยเปิดใช้ Rate-Limit อัตโนมัติ และการป้องกัน Connection (`rateLimitProtection`)

**ตาข่ายนิรภัยเปิดใช้อัตโนมัติ** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders` ค่าเริ่มต้น `true`):
โดยค่าเริ่มต้น OmniRoute จะเปิดใช้การป้องกันด้วย rate-limit queue ให้กับ provider connection ทุกตัวที่ใช้งานอยู่และเป็นประเภท API key (`getProviderCategory(provider) === "apikey"` โดยอัตโนมัติ สิ่งนี้ช่วยให้มั่นใจว่า request ขาเข้าที่ส่งไปยัง upstream API key ที่ไวต่อ rate limit จะถูกจัดคิวและควบคุมอัตราผ่าน Bottleneck แทนที่จะพุ่งชนจนเกิด 429 error จาก upstream ตาข่ายนิรภัยนี้สามารถเขียนทับได้ผ่าน environment variable `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` เพื่อปิด, `true`/`1`/`on` เพื่อบังคับเปิด) ซึ่งมีความสำคัญเหนือกว่าการตั้งค่าบน dashboard ที่บันทึกไว้ (**Settings → Resilience** / `PATCH /api/resilience`)

**ความหมายของ `rateLimitProtection` ระดับ connection:**
การป้องกัน rate limit ระดับ connection ถูกติดตามผ่านฟิลด์ boolean `rateLimitProtection` บน provider connection (บันทึกเป็น `rate_limit_protection` ใน SQLite):

- **เปิดอย่างชัดเจน (`rateLimitProtection === true`)**: เปิดใช้การป้องกัน rate limit สำหรับ connection นี้อย่างชัดเจน โดยไม่ขึ้นกับประเภทของ provider หรือสถานะของตาข่ายนิรภัยเปิดใช้อัตโนมัติ
- **ปิดอย่างชัดเจน (`rateLimitProtection === false`)**: ปิดการป้องกันแบบชัดเจน แต่ **ไม่ได้** ถอน connection แบบ API key ที่ใช้งานอยู่ออกจากตาข่ายนิรภัยเปิดใช้อัตโนมัติระดับ global ใน `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) ค่า `false` และ `undefined` มีความหมายเทียบเท่ากัน: เฉพาะ `rateLimitProtection === true` เท่านั้นที่ถือเป็นการ override อย่างชัดเจน หาก `rateLimitProtection` เป็น `false` (หรือไม่ได้ตั้งค่า) connection แบบ API key ที่ใช้งานอยู่จะยังตรงเงื่อนไขการเปิดใช้อัตโนมัติและยังคงอยู่ภายใต้การป้องกัน rate limit
- **ไม่มีการ opt-out ระดับ connection**: ขณะนี้ผู้ดูแลระบบยังไม่สามารถระบุว่า "connection แบบ API key ที่ใช้งานอยู่เพียงตัวเดียวนี้ต้องทำงานโดยไม่มีการป้องกันด้วย rate-limit queue" ในขณะที่ยังเปิดใช้ auto-enable สำหรับตัวอื่นอยู่ หากต้องการให้ connection แบบ API key ทำงานโดยไม่มี rate-limit queue ทั้งหมด จะต้องปิดตาข่ายนิรภัยในระดับ global (`RATE_LIMIT_AUTO_ENABLE=false` หรือ `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)

**เส้นทางการเขียนที่รองรับ:**

- **`POST /api/rate-limits`**: เส้นทางการเขียนสำหรับจัดการที่รองรับ เพื่อสลับค่า `rateLimitProtection` ของ connection (`{ connectionId: string, enabled: boolean }`) การเรียกด้วย `enabled: true` จะเปิดการป้องกันแบบชัดเจน การเรียกด้วย `enabled: false` จะลบการป้องกันแบบชัดเจนออก (แม้ว่า connection แบบ API key ที่ใช้งานอยู่จะยังคงอยู่ภายใต้ตาข่ายนิรภัยระดับ global หากเปิดใช้ auto-enable อยู่)
- **`PUT /api/providers/[id]`**: ตั้งใจ **ไม่** รับหรือสลับค่า `rateLimitProtection` (#11278) การอัปเดต metadata ของ provider connection ผ่าน `PUT /api/providers/[id]` จะไม่เปลี่ยนแปลงสถานะการป้องกัน rate limit ที่บันทึกไว้เสมอ

---

## 6. โปรแกรมเฝ้าระวังปริมาณงานสตรีมช้า (#9709)

ตัวป้องกัน `resilienceSettings.streamRecovery.throughputWatchdog` ซึ่งเป็นอุปกรณ์เสริมจะตรวจจับอัปสตรีมที่ยังคงส่งชิ้นส่วนอยู่ แต่สร้างเอาต์พุตของผู้ช่วยที่ต่ำกว่าอัตราเอาต์พุตที่มีประโยชน์ที่กำหนดค่าไว้ มันจงใจแตกต่างจากการหมดเวลาที่ไม่ได้ใช้งาน: การเต้นของหัวใจและข้อมูลเมตาจะไม่รีเซ็ตตัวจับเวลาและไม่นับเป็นความคืบหน้า นอกจากนี้ยังแตกต่างจากกำหนดเวลาความพยายามอย่างหนัก (#9153) ซึ่งยังคงเป็นเพดานความปลอดภัยที่สมบูรณ์โดยไม่คำนึงถึงคุณภาพของผลผลิต

สุนัขเฝ้าบ้านต้องอบอุ่นร่างกายก่อนตามด้วยหน้าต่างกลิ้งทั้งหมดก่อนจึงจะยกเลิกได้ โดยนับส่วนเดลต้าข้อความจากเหตุการณ์เอาต์พุต API การเสร็จสิ้นการแชทและการตอบกลับ (พร็อกซีไบต์ UTF-8 แบบอนุรักษ์นิยม) ละเว้นเหตุการณ์เฉพาะการใช้งานเท่านั้นและว่างเปล่า และระงับการตัดสินในขณะที่เหตุการณ์การเรียกใช้เครื่องมือหรือการให้เหตุผลอยู่ระหว่างดำเนินการ มันถูกปิดใช้งานโดยค่าเริ่มต้นและสามารถเปิดใช้งานได้ด้วย `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ค่า env นั้นจะส่งเฉพาะค่าเริ่มต้น — `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean ที่บันทึกไว้เท่านั้นที่จะชนะ ดูบันทึกย่อลำดับความสำคัญของ env-vs-dashboard ที่ด้านบนของคู่มือนี้) หน้าต่าง การอุ่นเครื่อง อัตราขั้นต่ำ และเอาท์พุตที่วัดได้ขั้นต่ำนั้นถูกล้อมรอบด้วยเลเยอร์การปรับสภาพปกติของการตั้งค่าความยืดหยุ่นปกติ

เมื่อเปิดใช้งาน การยกเลิกโปรแกรมเฝ้าระวังจะถูกนำไปใช้กับความพยายามอัปสตรีมที่ใช้งานอยู่เท่านั้น ก่อนไบต์ที่ไคลเอ็นต์มองเห็นได้ เส้นทางการกู้คืนก่อนเวลาของบัญชีเดียวกันที่มีอยู่อาจเปิดความพยายามอีกครั้ง หลังจากคอมมิตแล้ว สตรีมจะไม่ถูกเล่นซ้ำแบบสุ่มสี่สุ่มห้า เฉพาะสัญญาการต่อเนื่องกลางสตรีมที่ปลอดภัยที่มีอยู่เท่านั้นที่สามารถต่อส่วนต่อท้ายได้ การสรุปผลยังคงเป็นแบบช็อตเดียว ดังนั้นการบัญชีการใช้งานและการปล่อยเซมาฟอร์จะไม่ซ้ำกัน

---

## 7. การระบุสถานะจาก upstream ใหม่ (ข้อผิดพลาดโควตาที่ระบุสถานะผิด)

**ขอบเขต:** upstream gateway หนึ่งตัวที่รายงานโควตาชั่วคราวหมดด้วยสถานะ HTTP ที่ไม่ถูกต้อง

**วัตถุประสงค์:** แก้ไขสถานะที่ทำให้เข้าใจผิด **ก่อน** การจัดประเภท เพื่อให้ผู้ใช้ปลายทาง (fallback engine, การรวมผลแบบ combo และการตอบกลับไปยังไคลเอ็นต์) เห็นลักษณะที่ควรลองใหม่ของความล้มเหลวอย่างถูกต้อง

Gateway บางตัวส่งสัญญาณว่าโควตาหมดชั่วคราวด้วยสถานะ HTTP ที่ไม่ควรลองใหม่ `agentrouter.org` ส่ง `403` (บางครั้งเป็น `400`) พร้อมเนื้อหาภาษาจีน (`用户额度不足` / `额度不足`) แทน `429` มาตรฐาน ไคลเอ็นต์อย่าง Claude
Code ถือว่า `403` เป็นความล้มเหลวถาวรและยุติเซสชัน และหากไม่มีการแก้ไข
fallback engine จะจัดประเภทเป็น `AUTH_ERROR` แทนที่จะเป็นเหตุการณ์โควตา

**การนำไปใช้:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — รายการกฎแยกตามผู้ให้บริการ (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`) ซึ่งจับคู่ผ่าน `applyStatusRestatement()`
- จุดเรียกใช้: บล็อก `providerFailure:` ใน `open-sse/handlers/chatCore.ts`
  (ประมาณบรรทัด 3654) ทันทีหลังจาก `parseUpstreamError()` แยกวิเคราะห์การตอบกลับจาก upstream ที่มีสถานะ HTTP เป็นข้อผิดพลาด (`!providerResponse.ok`) และก่อนที่จะเริ่มการจัดประเภทใด ๆ เพื่อให้ผู้ใช้ปลายทางทุกตัวเห็นสถานะที่แก้ไขแล้ว ข้อผิดพลาดที่ฝังอยู่ภายในสตรีม SSE ที่มีสถานะ `200` จะใช้เส้นทางการแยกวิเคราะห์สตรีมแยกต่างหากในภายหลัง และ **ยังไม่** อยู่ภายใต้ hook นี้ — เป็นข้อจำกัดที่ทราบแล้ว และยังไม่จำเป็นสำหรับ misstatus ของ agentrouter ซึ่งแสดงออกมาเป็นสถานะ HTTP ที่เป็นข้อผิดพลาด
- สิทธิ์ในการลองใหม่: `429` อยู่ใน `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`) ดังนั้นข้อผิดพลาดที่ระบุสถานะใหม่จะมีช่วงเวลาสำหรับลองใหม่จริง แทนที่จะแสดงเป็น `403` ที่ไม่สามารถดำเนินการต่อได้
- ค่า `defaultRetryAfterMs` แบบสังเคราะห์ `60s` (`upstreamStatusRestatement.ts`)
  เป็นเพียงค่าที่การตอบกลับซึ่งระบุสถานะใหม่แจ้งแก่ **ไคลเอ็นต์** เท่านั้น ไม่ใช่ระยะเวลาคูลดาวน์/ล็อกเอาต์ภายในของการเชื่อมต่อ — ระยะเวลาดังกล่าวถูกควบคุมแยกต่างหากโดยกลไกที่จัดการข้อผิดพลาดซึ่งถูกระบุสถานะใหม่จริง ๆ (Connection Cooldown ที่ใช้ backoff เพิ่มขึ้นตามลำดับ §2 ค่าเริ่มต้น `3s` สำหรับผู้ให้บริการแบบ API-key หรือ Model Lockout §3 สำหรับผู้ให้บริการที่ใช้โควตาต่อโมเดล เช่น agentrouter) Router อาจมีสิทธิ์ลองใหม่ภายในได้เร็วกว่าช่วงเวลา 60s ที่ประกาศแก่ไคลเอ็นต์ — เป็น headroom ที่ตั้งใจไว้ ไม่ใช่บั๊ก

ข้อผิดพลาดถาวร (`无权访问模型` ของ agentrouter — ไม่มีสิทธิ์เข้าถึงโมเดลนี้) จะไม่ถูกระบุสถานะใหม่ **โดยเด็ดขาด**: `excludeMarkers` จะยับยั้งกฎแม้ `textMarkers` จะจับคู่ได้ ดังนั้นข้อผิดพลาดจะคงสถานะเดิมไว้ และไม่มีการลองใหม่อย่างไม่สิ้นสุด กฎการจัดประเภทของผู้ให้บริการที่ตรงกัน
(`agentrouter-model-access-denied` ใน `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, มี base cooldown ที่ประกาศไว้เป็น
`6h`) จะถูกตรวจสอบโดย `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_ก่อน_ การคืนค่าก่อนกำหนด `FORBIDDEN` แบบทั่วไปของหมวด apikey โดยมีเงื่อนไขว่าต้อง
`honorsRuleLockScope(provider)` (#10334 — ขณะนี้มีเฉพาะ agentrouter ผ่าน allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` ใน `providerErrorRules.ts`) ค่า cooldown 6h ที่กฎประกาศไว้จะส่งต่อมาเป็น `fallbackResult.baseCooldownMs` แต่ยังคงเข้าสู่เส้นทาง lockout ต่อโมเดลสำหรับโควตาต่อโมเดลที่มีอยู่เดิม (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()` ซึ่ง #10334 ไม่ได้เปลี่ยนแปลง ยกเว้นแหล่งที่มาของ cooldown): ค่านี้จะถูกจำกัดไม่ให้เกิน `mlSettings.maxCooldownMs` ของผู้ปฏิบัติการ (ค่าเริ่มต้น `1_800_000ms` / 30min) เช่นเดียวกับ model lockout อื่น ๆ ทั้งหมด และ_เหตุผลของ lockout ที่บันทึกไว้_ยังคงเป็นค่า hardcoded เดิม `"forbidden"` ไม่ใช่ `"auth_error"` ของกฎ — สิ่งที่ได้รับการเคารพตลอดทั้งระบบมีเพียงระยะเวลา cooldown ไม่ใช่สตริงเหตุผล การเชื่อมต่อเองยังคงทำงานอยู่ และโมเดลพี่น้องบนการเชื่อมต่อเดียวกันจะไม่ได้รับผลกระทบ

ข้อผิดพลาดโควตาที่ระบุสถานะใหม่ (`额度不足`) จะไปถึงกฎของผู้ให้บริการใน production
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"` โดยไม่ประกาศ cooldown ของตัวเอง — ค่าเริ่มต้น scaled backoff ของเลเยอร์ persistence จะถูกนำมาใช้) ตั้งแต่ #10334 เป็นต้นมา `scope` บน
`ProviderErrorRuleMatch` จะถูกใช้ตั้งแต่ต้นจนจบ **แต่**เฉพาะผู้ให้บริการใน allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` เท่านั้น (`providerErrorRules.ts` —
ปัจจุบันมีเพียง `"agentrouter"` ซึ่งควบคุมผ่าน `honorsRuleLockScope()`) สำหรับผู้ให้บริการรายอื่นทั้งหมด `scope` ยังคงมีไว้เพื่อให้ข้อมูลเท่านั้น เช่นเดียวกับก่อน #10334
`checkFallbackError` จะแสดง scope ของกฎที่ตรงกันเป็น
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) คือ guard ที่ใช้ร่วมกันเพื่อยืนยันว่า
`ruleScope` ปลอดภัยอย่างแท้จริงที่จะนำมาใช้เป็นสัญญาณระดับการเชื่อมต่อที่กู้คืนได้เอง (scope `"connection"`, reason `quota_exhausted`, ต้องไม่เป็น `permanent` และต้องไม่เป็น `creditsExhausted` — เป็นการป้องกันกรณีในอนาคตที่กฎจับคู่ scope `"connection"` เข้ากับสถานะบัญชีถาวร) มีผู้ใช้สองส่วนเรียกใช้ฟังก์ชันนี้:

- **การคงอยู่** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  แทนที่จะเข้าสู่สาขาการล็อกเอาต์แบบ **ต่อโมเดล** ของ passthrough-provider
  (agentrouter คือ `passthroughModels: true` → `hasPerModelQuota()`
  คืนค่า `true`) ระบบจะใช้ **คูลดาวน์การเชื่อมต่อชั่วคราว** —
  `testStatus: "unavailable"` + `rateLimitedUntil` และจะไม่กำหนดสถานะสิ้นสุด
  (`credits_exhausted`/`banned`/`expired`) — ดังนั้นการเชื่อมต่อจะกู้คืนตัวเอง
  เมื่อพ้นช่วงคูลดาวน์ แทนที่จะต้องรีเซ็ตข้อมูลรับรองด้วยตนเอง
  ข้ามขั้นตอนนี้สำหรับการเชื่อมต่อที่มี `disableCooling: true` (#2997):
  ตัวเลือกไม่ใช้คูลดาวน์นี้จะไปเข้าสู่การล็อกเอาต์แบบต่อโมเดลแทน
  (เป็นข้อแลกเปลี่ยนที่มีการบันทึกไว้ — ดูคอมเมนต์ในโค้ดเหนือสาขานี้)
- **การกำหนดเส้นทางคอมโบภายในคำขอเดียวกัน** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): guard เดียวกันนี้จะทำเครื่องหมาย
  การเชื่อมต่อไว้ในชุด `exhaustedConnections` ที่อยู่ในหน่วยความจำ โดยใช้คีย์
  `${provider}:${connectionId}` การทำเช่นนี้จะข้ามเฉพาะ target ที่เหลือของคำขอเดียวกัน
  ซึ่ง _ตัวมันเองมี `connectionId` ที่ตรงกันอย่างแน่นอน_ อยู่ในอ็อบเจ็กต์ target ของตัวเอง
  (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `if (provider &&
connectionId)` ก่อนการค้นหา `exhaustedConnections`) — คอมโบแบบรายการโมเดลทั่วไป
  ซึ่ง target พี่น้องไม่มี `connectionId` ที่ถูกตรึงไว้เป็นของตัวเอง และจะมีการแก้ค่าเพียง
  รายการเดียวต่อการ dispatch จากเฮดเดอร์ `X-OmniRoute-Selected-Connection-Id`
  ของ response จะไม่พบคีย์ที่ตรงกันนี้ สำหรับกรณีทั่วไปดังกล่าว การป้องกันจริงไม่ให้ leg
  ที่เหลือนำบัญชีที่เพิ่งใช้จนหมดกลับมาใช้ซ้ำ **ไม่ใช่** ชุด Set นี้ — แต่เป็นชั้นการคงอยู่
  ที่กล่าวไว้ข้างต้น (`rateLimitedUntil` ของการเชื่อมต่อมีค่าเป็นเวลาในอนาคต)
  ร่วมกับ guard เดียวกันนี้ที่ระงับ `transientRateLimitedProviders` สำหรับความล้มเหลว
  (ดู "การออกแบบสองขั้นตอน" และคอมเมนต์ในโค้ดของสาขา
  `isAgentrouterConnectionQuotaScope` ใน `targetExhaustion.ts`): เมื่อ Set นี้ไม่ได้ถูกทำเครื่องหมาย
  `allowRateLimitedConnection` ของ `combo.ts` ที่บังคับให้อนุญาต
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) จะไม่ทำงานสำหรับ leg
  ที่เหลือของ provider ดังนั้นตัวกรอง `rateLimitedUntil` ของการเลือกข้อมูลรับรอง
  (`src/sse/services/auth.ts:1238`) จะทำงานตามปกติ และ leg ที่เหลือจะเลือกการเชื่อมต่อ
  agentrouter อื่นที่ยังมีสิทธิ์ใช้งาน หรือจะล้มเหลวโดยไม่มีข้อมูลรับรองที่พร้อมใช้งาน —
  ระบบจะไม่บังคับย้อนกลับไปยังการเชื่อมต่อที่สาขานี้เพิ่งใช้คูลดาวน์

### การออกแบบสองขั้นตอน: การเขียนสถานะใหม่ แล้วจึงจัดประเภท

การเขียนสถานะใหม่ (`upstreamStatusRestatement.ts`) และกฎการจัดประเภทของ provider
(`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) เป็นรีจิสทรีที่แยกจากกัน โดยทั้งคู่ใช้รหัส provider
และเครื่องหมายข้อความเป็นคีย์ แต่ทำงานในตำแหน่งที่ต่างกันและมีวัตถุประสงค์ต่างกัน:
การเขียนสถานะใหม่จะแก้ไขสถานะ HTTP ตั้งแต่เนิ่น ๆ ใน `chatCore.ts`;
ส่วนกฎการจัดประเภทจะเลือก `reason` สำรองและล็อก `scope`
(`model` / `provider` / `connection`) ภายใน `checkFallbackError()`
(`open-sse/services/accountFallback.ts`)

กฎการจัดประเภทจะเห็นเฉพาะ **ข้อความ** ข้อผิดพลาดแบบเต็มเท่านั้น
(จำเป็นสำหรับการจับคู่เครื่องหมายใน body เช่น `额度不足`) สำหรับ provider
ที่อยู่ใน allowlist `FULL_TEXT_RULE_PROVIDERS` ใน `providerErrorRules.ts`
— ปัจจุบันมีเพียง `"agentrouter"` เท่านั้น สำหรับ provider อื่นทุกตัวใน
**แค็ตตาล็อก built-in**, `checkFallbackError` จะส่งให้ `getProviderErrorRuleMatch`
เฉพาะข้อผิดพลาดที่มีโครงสร้าง (`{code, type}`) ซึ่งเพียงพอสำหรับกฎที่อิงเฮดเดอร์/
สถานะ/โค้ด แต่จะมองไม่เห็นเครื่องหมายในข้อความของ body
ตัวช่วย `resolveRuleMatchBody()` จะเป็นผู้เลือกสิ่งนี้: ใช้ข้อความข้อผิดพลาดแบบเต็ม
สำหรับ provider ที่อยู่ใน allowlist และใช้ข้อผิดพลาดที่มีโครงสร้างสำหรับ provider อื่น
การเพิ่ม provider แบบ **built-in** ลงใน `FULL_TEXT_RULE_PROVIDERS`
เป็นการเลือกเปิดใช้แบบเจาะจงต่อ provider อย่างชัดเจน — มีไว้เพื่อให้เส้นทางเริ่มต้น
สำหรับ provider ทุกตัวที่ไม่อยู่ในรายการยังคงเหมือนเดิมทุกไบต์

`scope` ของกฎ (`model` / `provider` / `connection`) เป็นการเลือกเปิดใช้อีกส่วนหนึ่ง
ที่แยกจาก `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` จะแสดงค่านี้เป็น
`fallbackResult.ruleScope` เท่านั้น และผู้ใช้ปลายทางจะยอมรับค่านี้ในลักษณะอื่นนอกเหนือจาก
ป้ายข้อมูล เมื่อเป็น provider ที่อยู่ใน allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` ในไฟล์เดียวกันเท่านั้น (ควบคุมผ่าน
`honorsRuleLockScope()` — ปัจจุบันมีเพียง `"agentrouter"` เท่านั้น)
ดู "ข้อผิดพลาดโควตาที่เขียนสถานะใหม่" ด้านบน สำหรับสิ่งที่การจับคู่
`scope: "connection"` จะทำเมื่อ provider อยู่ใน allowlist นั้น

**#11104 — กฎที่ผู้ดำเนินการประกาศจะข้าม allowlist ทั้งสองรายการ** ผู้ดำเนินการสามารถ
ประกาศกฎต่อ provider ขณะรันไทม์ผ่าน `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
โดยไม่ต้องแก้ไขไฟล์นี้ การบังคับให้กฎของผู้ดำเนินการต้องอยู่ภายใต้
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — allowlist
ที่มีไว้เพื่อปกป้องพฤติกรรม **เริ่มต้น** ของกฎจากแค็ตตาล็อก built-in — จะทำให้กลไก
settings ใช้งานไม่ได้สำหรับ provider ทุกตัว ยกเว้นตัวที่อยู่ในรายการอยู่แล้ว
เนื่องจากการประกาศกฎถือเป็นการเลือกเปิดใช้โดยชัดแจ้งของผู้ดำเนินการอยู่แล้ว
ทั้ง `resolveRuleMatchBody()` และ `honorsRuleLockScope()` จะตรวจสอบ
`hasOperatorRuleForProvider()` ก่อน: provider ที่มีกฎของผู้ดำเนินการจะได้รับข้อความ
ข้อผิดพลาดดิบ และจะใช้ `scope` ที่ประกาศไว้ โดยไม่คำนึงว่าจะปรากฏอยู่ใน allowlist
รายการใดรายการหนึ่งหรือไม่

**กฎที่ผู้ดำเนินการประกาศ** (`OperatorProviderErrorRule`): แต่ละกฎมี `status`
ที่เป็นตัวเลือก และ `match` ที่เป็นตัวเลือก (สตริงย่อยแบบไม่คำนึงถึงตัวพิมพ์เล็กใหญ่
ของข้อความข้อผิดพลาด ไม่ใช่ RegExp จึงไม่สามารถทำให้เกิด ReDoS ได้) และต้องกำหนด
อย่างน้อยหนึ่งรายการจากสองรายการนี้ เมื่อกำหนดทั้งคู่ จะใช้เงื่อนไข AND;
ฟิลด์ที่เว้นไว้จะจับคู่กับค่าใดก็ได้ ดังนั้น `{match: "insufficient_quota"}`
จะจับคู่กับสถานะใดก็ตามที่มีโค้ดดังกล่าว กฎแรกที่จับคู่ได้จะเป็นกฎที่ถูกใช้
`cooldownMs` รับค่าได้สูงสุด 30 วัน และมีกฎรวมได้ไม่เกิน 50 กฎ

**ค่าเริ่มต้นแบบครอบคลุมทั้งหมด** (`settings.providerErrorDefaults`, ต้องเปิดใช้โดยกำหนดค่าผ่าน
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
โดย `cooldownMs` ตั้งแต่ 1 นาทีถึง 30 วัน ค่าเริ่มต้นจะมีผลเฉพาะเมื่อไม่มีกฎของ
ผู้ดำเนินการและไม่มีกฎจากแค็ตตาล็อกในตัวที่ตรงกัน และมีผลเฉพาะกับข้อผิดพลาด 402, 403, 408,
429 และ 5xx เท่านั้น ข้อผิดพลาดด้านรูปแบบคำขอ (400, 404, 409, 413, 422) และ
401 ที่ไม่มีรายละเอียดเพิ่มเติมยังคงใช้การจัดการของตนเอง หากไม่ได้ระบุ `reason` ไว้
เหตุผลจะมาจากสถานะในลักษณะเดียวกับที่ `classifyError` ทำ การประกาศค่าเริ่มต้นถือเป็น
กฎของผู้ดำเนินการสำหรับ `hasOperatorRuleForProvider()` ดังนั้น `scope` (ค่าเริ่มต้นคือ
`"connection"`) จะได้รับการเคารพ ระยะเวลาคูลดาวน์ที่มีผลของค่าเริ่มต้นจะเป็นค่าที่ยาวกว่า
ระหว่าง `cooldownMs` กับคำแนะนำการลองใหม่ของผู้ให้บริการเอง (`Retry-After`,
`x-ratelimit-reset` หรือคำแนะนำการรีเซ็ตใน body ซึ่งเป็นคำแนะนำเดียวกับที่ engine
เคารพเมื่อเปิดใช้การตั้งค่าคูลดาวน์การเชื่อมต่อ "use upstream retry hints") ดังนั้น
ค่าเริ่มต้นจึงสามารถขยายคำแนะนำจาก upstream ที่สั้นกว่าได้ แต่จะไม่ตัดระยะเวลาการรีเซ็ตจริง
ให้สั้นลง กฎของผู้ดำเนินการที่ระบุไว้อย่างชัดเจนจะใช้ `cooldownMs` ตามที่กำหนดทุกประการ
ทั้งกฎและค่าเริ่มต้นไม่สามารถข้ามตัวป้องกันคูลดาวน์การเชื่อมต่อใน
`markAccountUnavailable` ได้ กล่าวคือ คูลดาวน์ที่กำลังทำงานอยู่และยาวกว่าจะไม่ถูกลดลง
และสถานะปลายทางจะไม่ถูกเขียนทับ ตัวตรวจจับข้อความในตัวที่ทำงานก่อนหน้านี้ใน
`checkFallbackError` (เครดิตหมด โควต้ารายวัน บัญชีถูกปิดใช้งาน) ยังคงมีลำดับความสำคัญสูงกว่า
สำหรับวลีของตนเอง

**ช่องว่างที่ทราบ — `providerRuleRegistry` ไม่เคยถูกตรวจสอบสำหรับ HTTP 400**
แขนง `BAD_REQUEST` ของ `checkFallbackError` จัดประเภทสถานะ 400 ทั้งหมดผ่านอาร์เรย์แพตเทิร์น
ของตนเอง (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` เป็นต้นใน `accountFallback.ts`) และส่งค่ากลับก่อนที่จะไปถึง
แขนง `configuredRule`/`getProviderErrorRuleMatch` ด้านบน กฎจากแค็ตตาล็อกในตัว
(หรือกฎของผู้ดำเนินการ) ที่มี `status: 400` จึงถูกต้องตามไวยากรณ์แต่จะไม่ทำงาน ปัจจุบันไม่มี
กฎที่กำหนดเป้าหมายเป็น 400 ดังนั้นจึงไม่ส่งผลกระทบต่อการทำงานจริง — แต่กฎ 400 ในอนาคต
จำเป็นต้องแก้ไขแขนงนี้ก่อน ซึ่งเป็นการเปลี่ยนแปลงที่ใหญ่กว่าการเพิ่มกฎ เนื่องจากจะ
จัดประเภท 400 ใหม่สำหรับผู้ให้บริการทุกรายที่อาศัยพฤติกรรมของอาร์เรย์แพตเทิร์นอยู่แล้ว
และอยู่นอกขอบเขตของการเพิ่มกฎสำหรับผู้ให้บริการรายเดียว

### การเพิ่ม gateway ที่รายงานโควต้าผิด

1. ลงทะเบียนอาร์เรย์กฎหนึ่งรายการใน `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`) โดยให้ `textMarkers`
   เฉพาะเจาะจงกับผู้ให้บริการ ห้ามนำวลีภาษาอังกฤษทั่วไปที่ชนกับ
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) กลับมาใช้ซ้ำ
2. ลงทะเบียนกฎการจัดประเภทเพิ่มเติมใน
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) ได้ตามต้องการ
   เพื่อเลือกขอบเขตการล็อกที่ถูกต้อง (`connection` สำหรับโควต้าที่ครอบคลุมทั้งบัญชี
   `model` สำหรับข้อผิดพลาดเฉพาะโมเดล) ขั้นตอนนี้จะมีผลในการทำงานจริงเฉพาะกับผู้ให้บริการ
   ที่กฎจำเป็นต้องใช้ข้อความข้อผิดพลาดทั้งหมด (ตัวระบุใน body): ให้เพิ่มรหัสผู้ให้บริการใน
   `FULL_TEXT_RULE_PROVIDERS` ในไฟล์เดียวกัน — มิฉะนั้น `checkFallbackError` จะส่งให้กฎ
   ตรวจสอบได้เพียงข้อผิดพลาดแบบมีโครงสร้าง `{code, type}` และกฎที่ตรวจสอบข้อความใน body
   จะไม่ตรงกับทราฟฟิกจริง กฎที่จับคู่โดยอาศัย `status`/`headers` เพียงอย่างเดียว
   (เช่นของ Opencode หรือ Minimax) ไม่จำเป็นต้องเปิดใช้ตัวเลือกนี้ แยกกันนั้น หากกฎ
   ประกาศ `scope: "connection"` และจุดประสงค์คือคูลดาวน์ที่ครอบคลุมทั้งการเชื่อมต่อจริง
   พร้อมการข้ามคอมโบในคำขอเดียวกัน (ไม่ใช่เพียงป้ายกำกับเพื่อให้ข้อมูล) ให้เพิ่มรหัส
   ผู้ให้บริการใน `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ในไฟล์เดียวกัน — ตัวเลือกนี้เป็น
   สิ่งที่ควบคุมการใช้งานในรูปแบบ `isAgentrouterConnectionQuotaScope()` ใน
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) และ
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`) หากไม่มีตัวเลือกนี้ `scope`
   จะยังคงส่งต่อผ่าน `fallbackResult.ruleScope` แต่จะไม่มีการดำเนินการใด ๆ กับค่านี้
3. เพิ่มการทดสอบยูนิตโดยจำลองตาม
   `tests/unit/upstream-status-restatement.test.ts`
   และ `tests/unit/agentrouter-error-rules.test.ts` (รวมตัวป้องกัน
   not-permanent / not-creditsExhausted และ — หากผู้ให้บริการจำเป็นต้องใช้ allowlist —
   การทดสอบที่ยืนยันว่า `resolveRuleMatchBody()` ส่งคืนข้อความทั้งหมดเฉพาะสำหรับ
   ผู้ให้บริการรายนั้น)

ไม่จำเป็นต้องแก้ไข `chatCore.ts`, `classifyError` หรือ combo

#### ล็อกแบบแบ่งตาม egress-bucket (#10880)

ผู้ให้บริการใน `EGRESS_BUCKETED_LOCK_PROVIDERS` (ตระกูล opencode) จะถูกถือว่าเป็น
upstream ที่แบ่ง bucket ตาม IP (free tier ของ opencode แบ่งตาม IP ไม่ใช่ตามบัญชี —
ดู #9611): สถานะ 429 ที่จัดประเภทเป็น `quota_exhausted`
**หรือ** `rate_limit_exceeded` จะทำให้การเชื่อมต่อของตระกูลที่อยู่ใน allowlist
ทุกการเชื่อมต่อ ซึ่งมี IP egress ที่ทราบล่าสุดตรงกับ IP ของการเชื่อมต่อที่ล้มเหลว
เข้าสู่คูลดาวน์ ก่อนที่การหมุนเวียนจะลองใช้การเชื่อมต่อเหล่านั้น
— เพื่อหลีกเลี่ยงการเรียก upstream ที่ล้มเหลวแน่นอนจำนวน N-1 ครั้ง
(รูปแบบเดียวกับ #10460/#10525) การรวม `rate_limit_exceeded` ไว้เป็นสิ่งที่ตั้งใจ:
บนเส้นทาง `markAccountUnavailable` กฎเฉพาะของ opencode จะไม่ตรงกัน (ไม่มีการส่ง
headers/body ไปยัง `checkFallbackError`, opencode ไม่ได้อยู่ใน
`FULL_TEXT_RULE_PROVIDERS`) ดังนั้น 429 ที่ body มีข้อความโควต้าสมาชิก
("monthly usage limit reached") จะถูกจัดประเภทเป็น `quota_exhausted` โดย fallback
ของข้อความโควต้า (`buildSubscriptionQuotaFallback`, `accountFallback.ts`;
คูลดาวน์ 1 ชั่วโมง) ก่อนที่จะไปถึงกฎ `status_429` — ขณะที่ 429 ที่ไม่มีข้อความโควต้า
(การจำกัดอัตราแบบปกติ) จะถูกจัดประเภทผ่านกฎ `status_429` เป็น
`rate_limit_exceeded` และยังคงทำให้ตระกูล IP เข้าสู่คูลดาวน์ สำหรับผู้ให้บริการใน
allowlist การจำกัดอัตราตาม IP ให้สัญญาณเดียวกันกับโควต้าที่หมดแล้ว ข้อจำกัดที่สมเหตุสมผลคือ:

- **พยายามอย่างดีที่สุด**: lock จะค้นหา `egress_ip` ล่าสุดที่ทราบของการเชื่อมต่อจาก `proxy_logs`
  (ภายในช่วงเวลา 24 ชั่วโมง, ทำงานแบบ synchronous และไม่มีแคช) หากแคชยังว่าง (ไม่เคย
  ตรวจสอบ egress IP มาก่อน) หรือไม่พบแถว การเชื่อมต่อที่ล้มเหลวจะยังคงถูกทำให้เย็นลงโดย
  branch (บันทึกเช่นเดียวกับในปัจจุบัน) เพียงแต่จะไม่มีการล็อก sibling
- **ไม่มีวันเป็นสถานะสิ้นสุด**: cooldown เป็นหน้าต่างโควตาที่ต่ออายุได้
  (`testStatus: "unavailable"`); จะไม่มีการอนุมานสถานะถาวรจากสัญญาณระดับ IP
  การเชื่อมต่อที่มี `disableCooling` จะข้าม branch นี้ทั้งหมด
- **Granularity ของ lock เปลี่ยนไปสำหรับ family ที่อยู่ใน allowlist**: นี่คือการเปลี่ยน scope
  ไม่ใช่เพียงการปรับปรุง sibling เท่านั้น opencode เป็น provider แบบ `passthroughModels`
  ดังนั้นก่อน branch นี้ 429 จะทำให้เกิดการล็อกระดับ MODEL; ตอนนี้จะทำให้เกิด cooldown
  ระดับการเชื่อมต่อ — รวมถึงกรณีที่ operator ใช้การเชื่อมต่อเพียงรายการเดียวโดยไม่มี sibling
  เลยด้วย นี่คือ granularity ที่ตารางกฎของ opencode ประกาศไว้อยู่แล้วว่าถูกต้อง
  (`scope: "connection"`, `providerErrorRules.ts`) แต่ไม่เคยถูกใช้งานจนถึงตอนนี้ เพราะ
  opencode ไม่ได้อยู่ใน `HONORS_RULE_LOCK_SCOPE_PROVIDERS` branch นี้จะเขียน cooldown ของ
  การเชื่อมต่อที่ล้มเหลวและ `backoffLevel` ด้วยตัวเอง โดยเลียนแบบ branch
  agentrouter ที่มี scope ระดับการเชื่อมต่อ จากนั้นจึง return — การบล็อกระดับโมเดลและ
  generic path ด้านล่างจะไม่ถูกเรียกใช้งาน
- **รวม Combo ด้วย**: เช่นเดียวกับ branch ของ agentrouter scope นี้จงใจไม่สนใจการลดระดับ
  `persistUnavailableState`/`isCombo` ที่ caller แบบ combo ใช้กับ 429 การล็อกระดับโมเดล
  ไม่ใช่รูปแบบที่อ่อนกว่าของ scope นี้ แต่เป็นหน่วยที่ไม่ถูกต้อง: เนื่องจากไม่ได้บอกอะไร
  เกี่ยวกับ IP ที่ใช้งานจนหมดโควตา การหมุนเวียน combo จึงยังคงเรียกใช้งานหนึ่งครั้งที่
  รับประกันว่าจะล้มเหลวต่อ sibling แต่ละรายการ
- **ความปลอดภัยของ sibling**: sibling ที่อยู่ในสถานะสิ้นสุดแล้ว (banned/credits_exhausted)
  หรืออยู่ใน cooldown ที่ยาวนานกว่าอยู่แล้ว จะไม่ถูกเขียนทับ
- **Allowlist แบบจำกัดเฉพาะ**: การขยาย `EGRESS_BUCKETED_LOCK_PROVIDERS` เป็นการตัดสินใจ
  โดย owner อย่างชัดเจน จะไม่มีการเชื่อมต่อทั่วไป (pattern #10334/#10419) query สำหรับ
  sibling จะอ้างอิง allowlist เดียวกันนั้น แทนที่จะเขียนซ้ำเป็น SQL literal ดังนั้นการขยาย
  allowlist จึงยังคงเป็นการเปลี่ยนแปลงเพียงบรรทัดเดียว
- **การหมุนเวียน Egress IP ทั้งสองทิศทาง**: หน้าต่างการค้นหา (24 ชั่วโมง) กว้างกว่า TTL
  ของแคช egress-IP (5 นาที) มาก ดังนั้น "IP ล่าสุดที่ทราบ" จึงเป็นประวัติ ไม่ใช่สถานะปัจจุบัน
  หาก proxy ของการเชื่อมต่อหมุนเวียนภายในหน้าต่างดังกล่าว lock อาจ **พลาด** IP ที่แชร์กัน
  อยู่จริง (IP ที่บันทึกไว้คือ IP ใหม่ซึ่งยังไม่ถูกใช้จนหมดโควตา) — และในทางกลับกันก็อาจ
  **ทำให้ sibling ที่หมุนเวียนออกจาก** IP ที่ใช้จนหมดโควตาไปแล้วเย็นลงได้ กรณีที่สอง
  ทำให้ sibling นั้นเสีย cooldown ไปหนึ่งหน้าต่าง ทั้งสองกรณียอมรับได้ในฐานะข้อจำกัดแบบ
  พยายามอย่างดีที่สุดของการค้นหาจากประวัติ
- **ต้นทุน**: การสแกน `proxy_logs` ที่มีขอบเขตจำนวนสองครั้ง (กรองตามหน้าต่างเวลาผ่าน
  `idx_pl_timestamp`) และทำเฉพาะเมื่อเกิด 429 เท่านั้น ไม่ต้องเพิ่มดัชนีใหม่
  (migration 134 YAGNI) วัดจากสำเนา DB ที่มีทราฟฟิกจริงและมีขนาดปานกลาง โดย instance
  ที่มี throughput สูงจะมีจำนวนแถวในหน้าต่างเวลาเดียวกันมากขึ้นตามสัดส่วน

## คุณสมบัติความยืดหยุ่นอื่นๆ

- **22 กลยุทธ์การกำหนดเส้นทาง** (ลำดับความสำคัญ, ถ่วงน้ำหนัก, ปัดเศษ, ถ่ายทอดบริบท, เติมก่อน, p2c, สุ่ม, ใช้น้อยที่สุด, เพิ่มประสิทธิภาพต้นทุน, รีเซ็ตรับรู้, รีเซ็ตหน้าต่าง, วันหมดอายุก่อน, ห้องว่าง, ถ่วงน้ำหนักโควต้า, สุ่มเข้มงวด, อัตโนมัติ, lkgp, เพิ่มประสิทธิภาพบริบท, เพิ่มประสิทธิภาพแคช, ฟิวชั่น, ไปป์ไลน์, jev) — ดู [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **รีเซ็ตเส้นทางที่รับรู้** (v3.8.0) — จัดลำดับความสำคัญของการเชื่อมต่อตามเวลารีเซ็ตโควต้า
- **การลดระดับโหมดพื้นหลัง** การตอบสนอง — API `background: true` ลดระดับลงเพื่อซิงค์พร้อมคำเตือน
- **การตรวจจับขีดจำกัดเครื่องมือแบบไดนามิก** — ถอยกลับผู้ให้บริการเมื่อถึงขีดจำกัดการนับเครื่องมือ
- **ทางเลือกฉุกเฉิน** — ควบคุมโดย `OMNIROUTE_EMERGENCY_FALLBACK`; โอเปอเรเตอร์สามารถแทนที่ได้จากหน้า Feature Flags โดยไม่ต้องรีสตาร์ท

---

## เมื่อ OmniRoute ไม่สามารถเข้าถึงได้

เซอร์กิตเบรกเกอร์ของผู้ให้บริการ คูลดาวน์การเชื่อมต่อ และการล็อกโมเดลทั้งหมดจะทำงานภายในเกตเวย์ หากไคลเอ็นต์ไม่สามารถเข้าถึงเกตเวย์ จะได้รับข้อผิดพลาดในการเชื่อมต่อ OmniRoute ไม่สามารถสกัดกั้นความล้มเหลวนั้นได้ ลูกค้าตัดสินใจว่าจะลองอีกครั้งหรือไม่และจะแสดงข้อความใด

ปัจจุบัน OmniRoute ไม่มีทางเลือกสำรองฝั่งไคลเอ็นต์และไม่มีการกำหนดนโยบายไว้ กำหนดค่าเส้นทางอื่นในไคลเอนต์หรือด้านหน้าเกตเวย์

- `GET /api/health` ตรวจสอบความมีชีวิตชีวาโดยไม่มีการรับรองความถูกต้อง
- `GET /api/health/ping` ตรวจสอบความพร้อม รวมถึงว่าฐานข้อมูลตอบสนองหรือไม่
- `GET /api/monitoring/health` ให้ภาพรวมด้านสุขภาพที่ลึกซึ้งยิ่งขึ้นแก่ผู้โทรที่ได้รับการรับรอง
- `omniroute launch <tool>` ตรวจสอบ `/api/monitoring/health` ก่อนที่จะเริ่มต้นไคลเอนต์ สามารถเริ่มเกตเวย์ภายในเครื่องได้โดยอัตโนมัติ ด้วย `--no-start` เกตเวย์ที่ไม่สามารถเข้าถึงได้จะส่งผลให้เกิด `GatewayUnreachable` และโค้ดออก `69`

หากต้องการยกเลิกการเชื่อมต่อไคลเอ็นต์จาก OmniRoute ให้ทำตาม [เปลี่ยนกลับการกำหนดค่าไคลเอ็นต์](../guides/UNINSTALL.md#revert-client-configuration)

---

## การดีบัก

- Weighted combo ตอบกลับด้วย `503 all_targets_cooling_down` (มีการตั้งค่า `Retry-After`, `diagnostics.excluded` แสดงรายการทุก target พร้อม `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool ได้รับการกำหนดค่าและเชื่อมต่อแล้ว เพียงแต่ทุก target ถูกแยกออกโดยตัวจับเวลา resilience; คำเตือน `[COMBO] Weighted selection: every target excluded before dispatch — …` จะระบุเหตุผลและวินาทีที่เหลือ ส่วน `404 no_executable_targets` จาก combo เดียวกันหมายความว่าไม่มีตัวจับเวลา resilience เกี่ยวข้อง (ไม่มีอะไรให้รัน หรือทุกบัญชีไม่ผ่านการตรวจสอบความพร้อมใช้งาน) สร้างขึ้นใน `open-sse/services/combo/pinRecovery.ts` จากรายการ exclusion ที่รวบรวมใน `targetResolution.ts`
- ทุก key ของ provider ถูกข้าม → ตรวจสอบทั้งสถานะ circuit breaker และ `rateLimitedUntil`/`testStatus` ของแต่ละการเชื่อมต่อ
- Provider ถูกแยกออกถาวรหลังช่วงเวลารีเซ็ต → โค้ดอ่าน `state` ดิบแทนที่จะใช้ `getStatus()`/`canExecute()`
- key หนึ่งล้มเหลว แต่ key อื่นควรทำงาน → ควรใช้ connection cooldown แทน circuit breaker
- โมเดลเดียวล้มเหลว → ควรใช้ model lockout แทน connection cooldown
- สถานะควรกู้คืนตัวเองแต่ไม่ทำ → ตรวจสอบ timestamp ในอนาคต + เส้นทางการอ่านที่รีเฟรชสถานะที่หมดอายุ สถานะถาวรต้องมีการเปลี่ยนแปลงด้วยตนเอง

---

## ยืนยันรุ่นที่ไม่มีวางจำหน่าย

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` จะปิดอยู่ตามค่าเริ่มต้นและสามารถเปิดใช้งานได้โดยไม่ต้องรีสตาร์ท โดยใช้กับการเชื่อมต่อ OpenAI แบบคีย์เดียวที่คงอยู่และการเชื่อมต่อที่เข้ากันได้กับจุดสิ้นสุดการแชทอัปสตรีมหรือตำแหน่งข้อมูลการตอบกลับที่ตรวจสอบได้ HTTP 404 ที่ชัดเจนต้องระบุโมเดลที่แน่นอนที่ส่งไปยังอัปสตรีม คำขออิสระสองคำขอภายใน 24 ชั่วโมงยืนยันว่าไม่มีการเชื่อมต่อ การแก้ไข จุดสิ้นสุด และโมเดลนั้น การยืนยันจะหมดอายุใน 30 วันหลังจากการสังเกตครั้งที่สอง การตอบสนองที่สำเร็จซึ่งได้รับการยอมรับสำหรับขอบเขตเดียวกันจะล้างข้อมูลดังกล่าว และการเปลี่ยนแปลงข้อมูลรับรองหรือจุดสิ้นสุดจะทำให้การเชื่อมต่อที่อัปเดตมีการแก้ไขใหม่ โพรบยังคงสามารถตรวจสอบโมเดลได้ และความล้มเหลวของโพรบจะไม่ส่งผลต่อการยืนยัน

การกำหนดเส้นทางข้ามเป้าหมายที่ยืนยันแล้ว และยังคงสามารถเลือกการเชื่อมต่ออื่นหรือเป้าหมายคอมโบได้ หากไม่มีเป้าหมายยังคงมีสิทธิ์เนื่องจากไม่มีการยืนยัน การแชทโดยตรงจะส่งคืน `404 model_not_found` การหมดอายุไม่เคยส่ง `Retry-After` ให้กับลูกค้า การมองเห็นแคตตาล็อกและคูลดาวน์ปกติจะได้รับการจัดการแยกกัน

## ข้อมูลอ้างอิงด่วนเกี่ยวกับสถานะรันไทม์ — agent

> ย้ายคำต่อคำจาก `AGENTS.md` → "Resilience Runtime State" (PR #12743) เพื่อให้คำแนะนำตัวแทนอยู่ภายใต้งบประมาณบริบท 40,000 เป็นมุมมองแบบย่อและหันหน้าเข้าหาตัวแทนของส่วนต่างๆ ข้างต้น ส่วนที่มีหมายเลขยังคงเป็นข้อมูลอ้างอิงแบบเต็ม

OmniRoute มีกลไกความล้มเหลวชั่วคราวที่เกี่ยวข้องกันสามประการแต่แตกต่างกันอย่างชัดเจน แยกขอบเขตออกจากกันเมื่อทำการดีบักพฤติกรรมการกำหนดเส้นทาง ดู [แผนภาพความยืดหยุ่น 3 ชั้น](../diagrams/exported/resilience-3layers.svg) (ที่มา: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) สำหรับแผนที่โดยสรุป

### ผู้ให้บริการเซอร์กิตเบรกเกอร์

**ขอบเขต** : ผู้ให้บริการทั้งหมด เช่น `glm`, `openai`, `anthropic`

**วัตถุประสงค์** : หยุดการส่งการรับส่งข้อมูลไปยังผู้ให้บริการที่ล้มเหลวซ้ำแล้วซ้ำอีกในระดับ upstream/service ดังนั้นผู้ให้บริการที่ไม่ดีรายหนึ่งจะไม่ทำให้ทุกคำขอช้าลง

**การนำไปปฏิบัติ** : :

- คลาสหลัก: `src/shared/utils/circuitBreaker.ts`
- การเดินสายแชท gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- สถานะรันไทม์ API: `src/app/api/monitoring/health/route.ts`
- Wrapper ที่ใช้ร่วมกัน: `open-sse/services/accountFallback.ts`
- ตารางสถานะคงอยู่: `domain_circuit_breakers`

**รัฐ** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: อนุญาตให้สัญจรปกติได้
- `DEGRADED`: ความล้มเหลวของแบนด์การเตือนล่วงหน้า — ข้ามขีดจำกัดการย่อยสลาย แต่ยังไม่ถึงขีดจำกัดของเบรกเกอร์ รถยังสัญจรไปมา แผงหน้าปัดแสดงคำเตือน การทดสอบการเชื่อมต่อที่ถูกต้องหรือหน้าต่างเงียบที่ไม่มีความล้มเหลวใหม่จะส่งคืนเป็น `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` มีหน้าต่าง)
- `OPEN`: ผู้ให้บริการถูกบล็อกชั่วคราว; ผู้โทรจะได้รับการตอบสนองการเปิดวงจรของผู้ให้บริการหรือการกำหนดเส้นทางแบบคอมโบข้ามไปยังเป้าหมายอื่น
- `HALF_OPEN`: หมดเวลาการรีเซ็ตแล้ว อนุญาตให้มีการร้องขอการสอบสวน ความสำเร็จปิดเบรกเกอร์ ความล้มเหลวเปิดมันอีกครั้ง

**ค่าเริ่มต้น** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES` บริโภคผ่าน `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` ใน `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` ใน `src/sse/handlers/chatHelpers.ts`) เบรกเกอร์ผู้ให้บริการทั้งหมดทำงานบน `circuitBreakerThreshold` / `circuitBreakerReset`:

| ประวัติโดยย่อ | ลดลงที่ | เปิดที่ (`circuitBreakerThreshold`) | รีเซ็ต (`circuitBreakerReset`) |
| ------------- | ------: | ----------------------------------: | -----------------------------: |
| OAuth         |     `5` |                                 `8` |                          `60s` |
| คีย์API       |     `7` |                                `12` |                          `30s` |

โปรไฟล์ `local` (`2` faileds / `15s`) มีอยู่ใน `PROVIDER_PROFILES` ด้วย แต่ไม่ได้ต่อเข้ากับเบรกเกอร์: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) ยอมรับเฉพาะ `oauth` หรือ `apikey` และ `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ส่งคืนหนึ่งในสองตัวนั้น (ผู้ให้บริการที่ไม่ได้ลงทะเบียนจะได้รับ `apikey`)

`PROVIDER_PROFILES` ยังกำหนด `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) และ `providerCooldownMs` (5/10/1 min) — OAuth/API key/local โดยที่ค่าท้องถิ่นเป็นค่าเฉื่อยด้วยเหตุผลเดียวกันกับข้างต้น: พลังเหล่านี้** ประตูหน้าต่างของคูลดาวน์ผู้ให้บริการส่วนกลางที่เลือกใช้** (`PROVIDER_COOLDOWN_ENABLED` ปิดค่าเริ่มต้น) — รายการระดับผู้ให้บริการใน `open-sse/services/providerCooldownTracker.ts` จะนับเป็นการระบายความร้อนหลังจาก `providerFailureThreshold` ล้มเหลวภายใน `providerFailureWindowMs` เท่านั้น จากนั้นจะเย็นลงสำหรับ `providerCooldownMs` พวกมันคือ NOT ซึ่งเป็นเกณฑ์ของไลฟ์เบรกเกอร์ — ไม่ได้ปรับแต่งพวกมันโดยคาดหวังพฤติกรรมของเบรกเกอร์ ทุกค่าดีฟอลต์สามารถลบล้างได้ผ่าน `OMNIROUTE_PROVIDER_BREAKER_*` และ `OMNIROUTE_CIRCUIT_BREAKER_*` env vars ตารางอ้างอิงที่แม่นยำรันไทม์อาศัยอยู่ใน `docs/architecture/RESILIENCE_GUIDE.md`

เฉพาะสถานะความล้มเหลวระดับผู้ให้บริการเท่านั้นที่ควรเดินทางกับเบรกเกอร์ของผู้ให้บริการ:

```ts
(408, 500, 502, 503, 504);
```

อย่าสะดุดเบรกเกอร์ผู้ให้บริการทั้งหมดเพื่อหาข้อผิดพลาด account/key/model ปกติ เช่น กรณีส่วนใหญ่ `401`, `403` หรือ `429` สิ่งเหล่านี้มักจะอยู่ในคูลดาวน์การเชื่อมต่อหรือการล็อคโมเดล `403` ผู้ให้บริการคีย์ API ทั่วไปควรสามารถกู้คืนได้ เว้นแต่จะถูกจัดประเภทเป็นข้อผิดพลาดเทอร์มินัล provider/account

เบรกเกอร์ใช้การกู้คืนแบบ Lazy ไม่ใช่ตัวจับเวลาในเบื้องหลัง เมื่อ `OPEN` หมดอายุ การอ่าน เช่น `getStatus()`, `canExecute()` และ `getRetryAfterMs()` จะรีเฟรชสถานะเป็น `HALF_OPEN` ดังนั้นแดชบอร์ดและตัวสร้างตัวเลือกคอมโบจะไม่แยกผู้ให้บริการที่หมดอายุออกตลอดไป

### คูลดาวน์การเชื่อมต่อ

**ขอบเขต** : ผู้ให้บริการรายหนึ่ง connection/account/key.

**วัตถุประสงค์** : ข้าม key/account ที่ไม่ดีหนึ่งรายการชั่วคราวในขณะที่อนุญาตให้การเชื่อมต่ออื่นสำหรับผู้ให้บริการรายเดียวกันให้บริการคำขอต่อไป

**การนำไปปฏิบัติ** : :

- เส้นทาง Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- บัญชี selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- การคำนวณคูลดาวน์: `open-sse/services/accountFallback.ts::checkFallbackError()`
- การตั้งค่า: `src/lib/resilience/settings.ts`

ช่องสำคัญเกี่ยวกับการเชื่อมต่อของผู้ให้บริการ:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

ในระหว่างการเลือกบัญชี การเชื่อมต่อจะถูกข้ามในขณะที่:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

คูลดาวน์ยังขี้เกียจ: เมื่อ `rateLimitedUntil` อยู่ในอดีต การเชื่อมต่อจะมีสิทธิ์อีกครั้ง เมื่อใช้สำเร็จ `clearAccountError()` จะล้าง `testStatus`, `rateLimitedUntil`, ฟิลด์ข้อผิดพลาด และ `backoffLevel`

ลักษณะการทำงานคูลดาวน์การเชื่อมต่อเริ่มต้น:

- คูลดาวน์พื้นฐานของ OAuth : `5s`
- คูลดาวน์พื้นฐานของคีย์ API: `3s`
- `429` ของคีย์ API ควรเลือกใช้คำแนะนำในการลองอัปสตรีมอีกครั้ง (`Retry-After`, ส่วนหัวรีเซ็ต หรือข้อความรีเซ็ตที่แยกวิเคราะห์ได้) เมื่อพร้อมใช้งาน
- ความล้มเหลวที่กู้คืนได้ซ้ำๆ จะใช้การแบ็คออฟแบบเอกซ์โปเนนเชียล:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Anti-thundering-herd guard ป้องกันความล้มเหลวที่เกิดขึ้นพร้อมกันบนการเชื่อมต่อเดียวกันจากการขยายคูลดาวน์ซ้ำๆ หรือ `backoffLevel` เพิ่มขึ้นสองเท่า

สถานะของเทอร์มินัลไม่ใช่คูลดาวน์ `banned`, `expired` (ซึ่งกลายเป็นเทอร์มินัลเฉพาะหลังจากที่ N พยายามลองใหม่ผ่าน `EXPIRED_RETRY_MAX`) และ `credits_exhausted` มีจุดประสงค์เพื่อให้ใช้งานไม่ได้จนกว่า credentials/settings จะเปลี่ยนหรือผู้ดำเนินการรีเซ็ต อย่าเขียนทับสถานะของเทอร์มินัลด้วยสถานะคูลดาวน์ชั่วคราว

### การล็อกโมเดล

**ขอบเขต** : ผู้ให้บริการการเชื่อมต่อ + รุ่น +

**วัตถุประสงค์** : หลีกเลี่ยงการปิดการใช้งานการเชื่อมต่อทั้งหมดเมื่อมีเพียงรุ่นเดียวที่ไม่พร้อมใช้งานหรือถูกจำกัดโควต้าสำหรับการเชื่อมต่อนั้น

ตัวอย่าง:

- ผู้ให้บริการโควต้าต่อรุ่นที่ส่งคืน `429`
- ผู้ให้บริการในพื้นที่ส่งคืน `404` สำหรับโมเดลที่ขาดหายไปหนึ่งโมเดล
- ความล้มเหลวในการอนุญาต mode/model เฉพาะผู้ให้บริการ เช่น โหมด Grok ที่เลือก

การล็อกโมเดลอยู่ใน `open-sse/services/accountFallback.ts` และปล่อยให้การเชื่อมต่อเดียวกันนี้ให้บริการกับโมเดลอื่นๆ ต่อไป

### คำแนะนำการดีบัก

- หากข้ามคีย์ทั้งหมดสำหรับผู้ให้บริการ ให้ตรวจสอบสถานะเบรกเกอร์ของผู้ให้บริการและ `rateLimitedUntil`/`testStatus` ของการเชื่อมต่อแต่ละรายการ
- หากผู้ให้บริการปรากฏว่าแยกออกอย่างถาวรหลังหน้าต่างรีเซ็ต ให้ตรวจสอบว่าโค้ดอ่าน raw `state` แทนที่จะใช้ `getStatus()`/`canExecute()` หรือไม่
- หากรหัสผู้ให้บริการตัวใดตัวหนึ่งล้มเหลว แต่ตัวอื่นควรใช้งานได้ แนะนำให้ใช้คูลดาวน์การเชื่อมต่อมากกว่าตัวแยกผู้ให้บริการ
- หากมีโมเดลเดียวล้มเหลว ให้เลือกการล็อกโมเดลมากกว่าคูลดาวน์การเชื่อมต่อ
- หากสถานะควรกู้คืนตัวเอง ควรมีการหมดเวลา timestamp/reset ในอนาคตและเส้นทางการอ่านที่รีเฟรชสถานะที่หมดอายุ สถานะถาวรจำเป็นต้องมีข้อมูลประจำตัวด้วยตนเองหรือการเปลี่ยนแปลงการกำหนดค่า

---

## การระบุลายนิ้วมือ TLS และการซ่อนตัว (Stealth)

การซ่อนตัวเฉพาะผู้ให้บริการ (JA3/JA4, CCH, obfuscation) มีเอกสารแยกต่างหาก — ดู `docs/security/STEALTH_GUIDE.md` (git; ไม่ได้คอมไพล์รวมอยู่ใน `/docs`)

---

## การทดสอบความทนทาน (Phase 8 · Block C)

นอกเหนือจาก unit test สำหรับตรรกะด้านความทนทานแล้ว ยังมีการทดสอบอีกสามรายการที่ทดสอบ runtime ภายใต้สภาวะที่มีภาระหนัก/ข้อขัดข้องจริง (ทั้งหมดเป็น integration/nightly — ไม่มีตัวไหนบล็อก PR):

| การทดสอบ    | รายละเอียด                                                                                                                                                             | วิธีรัน                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | โหนด fake-upstream ฉีด latency/reset/timeout/503 จริงเข้าไป; ตรวจสอบว่า circuit breaker เปิด/ฟื้นตัว และ `checkFallbackError` จัดประเภท 503 เป็น fallback ที่กู้คืนได้ | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | สตรีม ~500 รายการต่อ `createSSEStream` ภายใต้ `--expose-gc`; ล้มเหลวหาก heap เติบโตเกินเพดานที่กำหนด (ตัวป้องกัน OOM #3069)                                            | `npm run test:heap`                      |
| k6 soak     | โหลดต่อเนื่องยิงไปยัง `/api/monitoring/health`; มีเกณฑ์ p95/error                                                                                                      | `k6 run tests/load/k6-soak.js` (nightly) |

ประสานงานโดย `.github/workflows/nightly-resilience.yml` (cron + dispatch) ใน `test:integration` แบบค่าเริ่มต้น การทดสอบ chaos และ heap จะข้ามตัวเอง (หากไม่มี `RUN_CHAOS_INT`/`--expose-gc`)

---

## ดูเพิ่มเติม

- [คู่มือสถาปัตยกรรม](./ARCHITECTURE.md) — สถาปัตยกรรมระบบและการทำงานภายใน
- [คู่มือผู้ใช้](../guides/USER_GUIDE.md) — ผู้ให้บริการ คอมโบ และการผสานรวม CLI
- [กลไก Auto-Combo](../routing/AUTO-COMBO.md) — การให้คะแนน 16 ปัจจัย ชุดโหมด (mode packs)
