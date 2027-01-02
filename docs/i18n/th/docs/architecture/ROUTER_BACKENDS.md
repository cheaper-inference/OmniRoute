# Router Backends & Embedded Services — architecture contract (ADR) (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **สถานะ:** ยอมรับแล้ว ·** บริบท:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** สัญญา:** `domain/routing/routerBackends.ts` (รหัส — ที่พิมพ์รีจิสทรีลงจอดด้วย [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

ADR นี้ระบุว่ากลไกที่เข้ากันได้ `ts` (เนทีฟ), `bifrost`, `cliproxy`, `9router` และ VibeProxy เกี่ยวข้องกันอย่างไร ดังนั้นผู้มีส่วนร่วมจึงหยุดรวมสองสิ่งที่มีความแตกต่างทางสถาปัตยกรรมเข้าด้วยกัน โดยจะบันทึกรีจิสทรีที่พิมพ์ซึ่งแนะนำโดยงานเราเตอร์-แบ็กเอนด์-รีจิสทรีว่าเป็นแหล่งข้อมูลเดียวสำหรับโมเดลนั้น

## ความแตกต่างหลัก — สองแกนที่เป็นอิสระต่อกัน

บทบาทของเอนจินอธิบายด้วย **สองแกนที่เป็นอิสระต่อกัน** ซึ่งเข้ารหัสไว้ร่วมกันใน
`RouterBackendDefinition` ของรีจิสทรี:

1. **วงจรชีวิต** (`RouterBackendLifecycle`) — _เอนจินทำงานอย่างไร_:
   - `in-process` — ทำงานภายในโปรเซส Node ของ OmniRoute (ไปป์ไลน์ TS แบบเนทีฟ)
   - `supervised` — โปรเซสลูกภายในเครื่องที่ OmniRoute ติดตั้ง/เริ่ม/หยุด/ตรวจสอบสถานะ
     ผ่าน `ServiceSupervisor` แล้วใช้งานในฐานะการเชื่อมต่อกับผู้ให้บริการ
   - `external` — ปลายทาง HTTP ที่ OmniRoute ส่งคำขอไปให้ แต่ **ไม่ได้** จัดการ
     (กำหนดค่าด้วย URL ฐานจากตัวแปรสภาพแวดล้อม)
   - `disabled` — ลงทะเบียนแล้วแต่ไม่สามารถเลือกได้
2. **แกนการเลือก** (แบ็กเอนด์การกำหนดเส้นทางของรีเลย์) — _รีเลย์ส่งคำขอไปยังเอนจินนั้นหรือไม่_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` ใน
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`

ข้อผิดพลาดที่ต้องหลีกเลี่ยงคือ การถือว่า "บริการแบบฝังตัว" และ "แบ็กเอนด์การกำหนดเส้นทาง"
เป็นรายการเดียวกัน ซึ่งไม่ใช่เช่นนั้น เอนจินแบบ `supervised` (9router/cliproxy) คือ
**การเชื่อมต่อกับผู้ให้บริการที่ไปป์ไลน์เนทีฟใช้** ไม่ใช่แบ็กเอนด์ทางเลือกสำหรับ
การส่งคำขอของรีเลย์ ส่วน `bifrost` เป็นกรณีตรงกันข้าม กล่าวคือ เป็นแบ็กเอนด์สำหรับ
การส่งคำขอของรีเลย์ที่ (ในอดีต) รองรับเฉพาะ `external`

## รีจิสทรี — แหล่งเดียวของความจริง

สัญญา `domain/routing/routerBackends.ts` (โค้ดลงด้วย [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) ประกาศทุกเอ็นจิ้นครั้งเดียว พร้อมด้วยวงจรการใช้งาน ความสามารถ เอกลักษณ์ของบริการ พอร์ตเริ่มต้น การกำหนดค่าความสมบูรณ์ และการสนับสนุนการวัดและส่งข้อมูลทางไกล ผู้บริโภคค้นหาเครื่องยนต์ผ่าน `getRouterBackend(id)`, `listRouterBackends()` และ `listRouterBackendsByCapability(cap)` แทนที่จะใช้เคสพิเศษแต่ละคัน

| แบ็กเอนด์     | วงจรชีวิต      | บริการ (แกน A) | รีเลย์แบ็คเอนด์ (แกน B)      | สุขภาพ         | พอร์ตเริ่มต้น |
| ----------- | ------------ | ------------- | ------------------------ | ------------- | --------- |
| `ts`        | `in-process` | —             | `ts` (พื้นเมือง)            | —             | —         |
| `bifrost`   | `external`¹  | —¹            | `bifrost` / `auto`       | `/health`     | —         |
| `cliproxy`  | `supervised` | `cliproxy`    | — (ผู้ให้บริการ)             | `/v1/models`  | 8317      |
| `9router`   | `supervised` | `9router`     | — (ผู้ให้บริการ)             | `/api/health` | 20130     |
| `vibeproxy` | `external`   | —             | — (อะแดปเตอร์ของผู้ให้บริการ) | `/v1/models`  | —         |

¹ การโปรโมตของ Bifrost เป็นบริการฝังตัว `supervised` (installable/startable จาก `/api/services/bifrost/`) ถูกติดตามใน [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; จนกว่าจะรวมเข้าด้วยกัน Bifrost คือ `external` -only (เข้าถึงได้ผ่าน `BIFROST_BASE_URL` เพียงอย่างเดียว)

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) ให้ผู้เรียกกรองตามสิ่งที่กลไกสามารถทำได้จริง แทนที่จะเข้ารหัสยากต่อสาขา id

## บริการฝังตัวของ Axis A — (ด้านกระบวนการที่มีการดูแล)

- **การลงทะเบียนของกระบวนการที่ได้รับการดูแล:** `src/lib/services/bootstrap.ts` `SERVICES[]` (วันนี้: `9router`, `cliproxy`)
- **เจ้าของวงจรชีวิต:** `src/lib/services/ServiceSupervisor.ts` — `start()` วางไข่เด็ก ประตูบน `waitForHealthy()` แตะ stdout/stderr ลงในบัฟเฟอร์แหวน `stop()` SIGTERM→SIGKILL; ทั้งหมดต่อเนื่องกันภายใต้การล็อค
- **สหภาพของรัฐ** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` บวกมุมตั้งฉาก `HealthState = healthy | unhealthy | unknown`
- **เหตุใดจึงมีกระบวนการแยกกัน (ไม่ใช่ in-proc SDK)** การแยกกระบวนการคือสิ่งที่ทำให้ install/start/stop/health/logs สามารถควบคุมได้อย่างอิสระต่อไซด์คาร์ และอนุญาตให้ใช้การป้องกันการวางไข่แบบย้อนกลับ การสร้างโมเดลอะแด็ปเตอร์ in-proc ถือเป็นงานในอนาคต — แฟล็กความสามารถ `native-hot-path` คือตำแหน่งที่จะแสดง

### สัญญาเส้นทางวงจรการใช้งาน (`/api/services/<tool>/…`)

รหัสสถานะคือ**state/verb/path-specific โดยการออกแบบ** — นี่คือสัญญา ไม่ใช่ความไม่สอดคล้องกัน:

| เรียก                         | เงื่อนไข                        | สถานะ                                |
| ---------------------------- | ----------------------------- | ------------------------------------ |
| `POST .../start`             | บริการ `not_installed`         | **409** (เงื่อนไขเบื้องต้น)               |
| `POST .../stop`              | หยุดแล้ว                        | **200** (ไอดีเอ็มโพเทนต์ ไม่มีสหกรณ์)      |
| `GET .../status`             | OK                            | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | วางไข่ล้มเหลว                   | **503** (ชั่วคราว)                     |
| `GET .../status`, `.../stop` | ข้อผิดพลาดที่ไม่ถูกตรวจจับ           | **500**                              |
| `GET /api/services/<x>/logs` | เครื่องมือที่ไม่รู้จัก `<x>`           | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | ไม่มี `X-Reveal-Confirm: yes`   | **403** (9เราเตอร์เท่านั้น)              |
| **ใดๆ** `/api/services/*`    | ผู้โทรไม่ใช่ loopback/private-LAN | **403 LOCAL_ONLY**                   |

เนื้อความข้อผิดพลาดทั้งหมดถูกสร้างขึ้นโดย `createErrorResponse()` → `{ error: { message, type }, requestId }` โดยที่ `type` มาจากสถานะ (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) และเป็นตัวแบ่งแยกที่ดำเนินการได้ด้วยเครื่องจักร ข้อความได้รับการฆ่าเชื้อล่วงหน้า (`sanitizeErrorMessage()`, Hard Rule #12)

**ยามย้อนกลับ** เป็นแหล่งที่พบมากที่สุดของ `403`: `/api/services/` อยู่ใน `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) และ `src/server/authz/policies/management.ts` ปฏิเสธผู้โทรที่ไม่ใช่ลูปแบ็ค / ไม่ใช่ส่วนตัว LAN** ก่อนการตรวจสอบสิทธิ์** เนื่องจากเส้นทางเหล่านี้วางไข่กระบวนการลูก (กฎยาก 15 และ 17) การเข้าถึงพวกเขาผ่านอุโมงค์สาธารณะนั้น `403` ตามการออกแบบ

## แบ็คเอนด์การกำหนดเส้นทางรีเลย์ Axis B — (ด้านการจัดส่ง)

เส้นทางพร็อกซีรีเลย์ `/api/v1/relay/chat/completions` เลือกแบ็กเอนด์การจัดส่ง `/v1/chat/completions` และ `/v1/messages` อ่านการตั้งค่าเดียวกันผ่าน `src/shared/services/bifrost/bifrostRouting.ts` และเก็บคำขอบางส่วนไว้ในไปป์ไลน์ดั้งเดิม: ดู [จุดสิ้นสุด Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes)

- **การคัดเลือก** (`resolveRelayRoutingBackend`): env สลับระดับโลกเดียว — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`} หากไม่ได้ตั้งค่า `auto` เมื่อกำหนดค่า Bifrost แล้ว + เปิดใช้งาน มิฉะนั้น `ts`
- **พฤติกรรม:**
  - `bifrost` (บังคับ): ความล้มเหลวของ Bifrost → ยาก `502` ไม่มีทางเลือกอื่น คำขอที่ยังคงอยู่แบบเนทิฟ (สวิตช์การเขียนเปิดอยู่ หรือเจ้าหน้าที่รักษาความปลอดภัยจะปฏิเสธไคลเอ็นต์) จะให้บริการโดยไปป์ไลน์ดั้งเดิม
  - `auto`: ลอง Bifrost บน failure/cooldown จะตกไปถึงเจ้าของภาษาอย่างเงียบๆ
  - `ts` / post-fallback: ไปป์ไลน์ `open-sse` translator/executor ดั้งเดิม
- **คูลดาวน์:** ต่อคูลดาวน์ความล้มเหลวของ `baseUrl` ใน `bifrostCooldown.ts`

การคัดเลือกก็คือ** ทั้งหมดหรือไม่มีอะไรเลยในระดับรีเลย์วันนี้** — ไม่มีการสลับเอ็นจิ้นต่อผู้ให้บริการหรือตามคำขอบน `release/v3.8.43` ประตูต่อคำขอถูกเพิ่มโดยงาน sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`) ซึ่งช่วยให้ `auto` กำหนดเส้นทางเฉพาะผู้ให้บริการที่มีสิทธิ์แสดงรายการผ่าน Bifrost

## การผสานรวมแดชบอร์ด

แดชบอร์ดบริการจะสำรวจ `GET /api/services/<tool>/status` ทุก 5 วินาทีผ่าน
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`
โดยส่งคืน `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }` ไม่มีตัวให้บริการ availability-context ที่ใช้ร่วมกัน —
แต่ละคอมโพเนนต์จะเรียก hook แยกตามแต่ละเครื่องมือ ในกรณี `!res.ok` ปัจจุบัน hook จะแสดงเพียง
`HTTP <status>` แบบไม่มีรายละเอียด การแมปฟิลด์ `error.type` กับคำอธิบายที่ผู้ใช้เข้าใจได้เป็น
การปรับปรุง UX ที่มีการติดตามไว้แล้ว ไม่ใช่การเปลี่ยนแปลงสัญญา

## ผลที่ตามมา

- เอนจินใหม่ลงทะเบียนเพียงครั้งเดียวใน `ROUTER_BACKENDS` ผู้ใช้งานจะเข้าถึงเอนจินเหล่านั้นผ่านการค้นหา
  ความสามารถ โดยไม่ต้องเพิ่มเงื่อนไขแยกตาม id ใหม่
- คำถามที่ว่า "นี่คือบริการหรือ routing backend?" พิจารณาจากฟิลด์ `lifecycle` ไม่ใช่
  จากการที่ id ปรากฏอยู่ในรายการใด
- การกำกับดูแล Bifrost (#5817) และการย้าย native hot-path (#5670) ต่อยอดจาก
  สัญญาที่ใช้ร่วมกันนี้ แทนการจัดการ sidecar แต่ละตัวเป็นกรณีพิเศษ
