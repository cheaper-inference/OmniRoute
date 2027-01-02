# CLI Machine-ID Token (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## ภาพรวม

คำสั่ง OmniRoute CLI จะยืนยันตัวตนกับ API การจัดการภายในเครื่องโดยใช้โทเค็น
`HMAC-SHA256(machine-id, salt)` ซึ่งส่งผ่านส่วนหัวคำขอ `x-omniroute-cli-token`

วิธีนี้ช่วยให้คำสั่งย่อยของ CLI (`omniroute status`, `omniroute providers` เป็นต้น)
สามารถเรียกใช้เอนด์พอยต์การจัดการได้โดยผู้ใช้ไม่จำเป็นต้องระบุ JWT หรือ
รหัสผ่านทุกครั้งที่เรียกใช้

## มันทำงานอย่างไร

1. `getMachineTokenSync()` อ่านเครื่องฮาร์ดแวร์ ID ผ่าน `node-machine-id` (ถอยกลับไปเป็นสตริงว่างเมื่อเกิดความล้มเหลว ปิดการใช้งาน CLI auth)
2. โดยจะคำนวณ `HMAC-SHA256(machine_id, salt)` และส่งคืนโทเค็นย่อย 64-char hex digest — แบบเต็มซึ่งเป็นโทเค็นที่กำหนดขึ้นและไม่สามารถย้อนกลับได้ซึ่งเชื่อมโยงกับเครื่องนี้
3. CLI ส่งโทเค็นเป็น `x-omniroute-cli-token` ไปยังเซิร์ฟเวอร์ของเครื่องนี้เท่านั้น: a loopback URL (`localhost`, `127.0.0.0/8` หรือ loopback IPv6) บนพอร์ตของเซิร์ฟเวอร์นั้น เหล่านี้คือพอร์ตใน `PORT` (20128 เมื่อไม่ได้ตั้งค่า), `DASHBOARD_PORT` และ `API_PORT` และพอร์ตที่เซิร์ฟเวอร์ที่ทำงานอยู่เขียนใน `<DATA_DIR>/server/.ports/` โปรแกรมอื่นสามารถรับสายบนพอร์ตอื่นได้ ดังนั้นให้ใช้คีย์ API หรือบริบทตรงนั้น โทเค็นที่คุณตั้งค่าใน `OMNIROUTE_CLI_TOKEN` จะไปที่ลูปแบ็คใดๆ URL คำขอที่มีโทเค็นจะใช้ `redirect: error` ดังนั้นการเปลี่ยนเส้นทางในเครื่องจึงไม่สามารถส่งต่อไปยังต้นทางอื่นได้ บริบทระยะไกลใช้โทเค็นการเข้าถึงที่กำหนดขอบเขตแทน หากการสืบทอดไม่พร้อมใช้งาน CLI จะละเว้นส่วนหัวและ `omniroute doctor` จะรายงานความล้มเหลวแทนที่จะถือว่าโทเค็นว่างนั้นถูกต้อง
4. เซิร์ฟเวอร์ (`src/server/authz/policies/management.ts`) คำนวณโทเค็นที่คาดหวังใหม่ด้วยเกลือเดียวกัน และเปรียบเทียบผ่าน `timingSafeEqual` เพื่อป้องกันการแยกตามเวลา

## คุณสมบัติด้านความปลอดภัย

| คุณสมบัติ                           | รายละเอียด                                                                                                                                      |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **ย้อนกลับเท่านั้น**                  | ยอมรับเฉพาะเมื่อมีการประทับตราตำแหน่งเพียร์ที่เชื่อถือได้ของเซิร์ฟเวอร์ (ได้มาจากที่อยู่เพียร์ TCP จริง) ระบุว่าวนกลับ ส่วนหัว `Host` ที่ควบคุมโดยไคลเอ็นต์ไม่เคยเชื่อถือได้สำหรับท้องถิ่น |
| **การเปรียบเทียบเวลาคงที่**          | `crypto.timingSafeEqual` ป้องกันการโจมตีตามเวลา                                                                                                   |
| **ไม่สามารถย้อนกลับได้**             | เอาต์พุต HMAC ไม่สามารถกู้คืนรหัสเครื่องได้                                                                                                              |
| **บนเส้นทาง `always` -protected** | ยอมรับ เช่นเดียวกับเส้นทางการจัดการอื่นๆ: โทเค็นจะถูกตรวจสอบก่อน `isAlwaysProtectedPath()` ซึ่งจะล็อกเส้นทางเหล่านี้ไว้เมื่อปิดใช้งานการเข้าสู่ระบบเท่านั้น                 |
| **ส่งออกไม่ได้**                    | โทเค็นจะไม่ถูกเขียนลงดิสก์หรือบันทึก                                                                                                                    |

## Salt เริ่มต้น (สุ่มสำหรับแต่ละการติดตั้ง)

เมื่อไม่ได้ตั้งค่า `OMNIROUTE_CLI_SALT` ระบบจะใช้ salt ซึ่งเป็นสตริงเลขฐานสิบหกแบบสุ่มความยาว 64 อักขระ โดยสร้างขึ้นหนึ่งครั้งและจัดเก็บถาวรไว้ที่ `<DATA_DIR>/cli-token-salt.json` (โหมด `0600`) — ไม่ใช่ค่าคงที่ `omniroute-cli-auth-v1` ที่อยู่ในซอร์สโค้ด ทั้ง `getActiveSalt()` ใน `src/lib/machineToken.ts` และโค้ดคู่กันใน `bin/cli/utils/cliToken.mjs` จะอ่านไฟล์เดียวกัน ดังนั้นเซิร์ฟเวอร์และการเรียกใช้ CLI ทุกครั้งในการติดตั้งนี้จึงใช้ค่าเดียวกัน ค่าคงที่ที่อยู่ในซอร์สโค้ดจะถูกใช้เป็นทางเลือกสุดท้ายเท่านั้น ในกรณีที่ยังไม่สามารถใช้ salt ที่จัดเก็บถาวรหรือ salt จากตัวแปรสภาพแวดล้อมได้ (ตัวอย่างเช่น การติดตั้งใหม่ที่มีเฉพาะ CLI ก่อนที่เซิร์ฟเวอร์จะเคยทำงาน) วิธีนี้ช่วยแก้จุดอ่อนของค่าเริ่มต้นแบบค่าคงที่เดิม เนื่องจากโดยทั่วไปผู้ใช้ทุกคนในระบบสามารถอ่าน `/etc/machine-id` ได้ มิฉะนั้นผู้ใช้ภายในเครื่องรายใดก็ตามจะสามารถสร้างโทเค็นเดียวกันสำหรับทุกการติดตั้งที่ไม่เคยตั้งค่า `OMNIROUTE_CLI_SALT` ได้

หากไม่สามารถอ่านหรือสร้าง salt ได้ ทั้งเซิร์ฟเวอร์และ CLI จะแสดงคำเตือนหนึ่งครั้งต่อแต่ละโปรเซสก่อนใช้ค่าทางเลือกเพื่อความเข้ากันได้ดังกล่าว คำเตือนจะไม่มี salt, โทเค็น, พาธระบบไฟล์ หรือข้อผิดพลาดดิบ ให้กู้คืนสิทธิ์การเข้าถึง `DATA_DIR` หรือตั้งค่า `OMNIROUTE_CLI_SALT` จากนั้นรีสตาร์ตโปรเซสที่ได้รับผลกระทบ คำเตือนนี้ทำให้มองเห็นความล้มเหลวได้ แต่ไม่ได้ทำให้ salt ทางเลือกที่เปิดเผยต่อสาธารณะกลายเป็นค่าลับหรือปิดใช้งานการยืนยันตัวตนของ CLI salt ที่จัดเก็บถาวรซึ่งยังใช้งานได้และค่าที่กำหนดทับอย่างชัดเจนผ่านตัวแปรสภาพแวดล้อมจะยังคงให้ค่าโทเค็นเดิมต่อไป

## การหมุนเวียนค่า Salt

ตั้งค่า `OMNIROUTE_CLI_SALT` เพื่อหมุนเวียนโทเค็นที่คำนวณได้โดยไม่ต้องแก้ไขโค้ด — ค่านี้
จะมีลำดับความสำคัญเหนือค่า Salt ต่อการติดตั้งที่บันทึกไว้เสมอ หลังจากหมุนเวียนแล้ว โปรเซส CLI
ทั้งหมดบนเครื่องนี้จะใช้โทเค็นใหม่โดยอัตโนมัติ มีประโยชน์ในกรณีที่รายการโปรเซสรั่วไหล
ซึ่งอาจเปิดเผยค่าที่คำนวณไว้ก่อนหน้านี้

```bash
# การหมุนเวียนแบบถาวร (เพิ่มลงในโปรไฟล์เชลล์)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# ตรวจสอบว่ากำลังใช้โทเค็นใหม่
omniroute status
```

## รูปแบบเดิม (SHA-256, 32 อักขระ) — ยังคงรองรับ

ก่อนหน้ารูปแบบ HMAC ข้างต้น CLI จะคำนวณโทเค็นเป็น
`SHA-256(machineId + salt).hex[0..32]` (คำนำหน้าขนาด 32 อักขระ) ใน
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` ใน `src/lib/machineToken.ts`)

เพื่อให้เข้ากันได้กับเวอร์ชันก่อนหน้า เซิร์ฟเวอร์จึงรองรับ **ทั้งสอง** รูปแบบ: ตัวตรวจสอบจะสร้าง
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` และเปรียบเทียบ
เฮดเดอร์ขาเข้ากับแต่ละค่าด้วย `timingSafeEqual`
(`src/server/authz/policies/management.ts` และ `src/lib/middleware/cliTokenAuth.ts`)
ดังนั้น โทเค็นจะใช้ได้หากตรงกับ **อย่างใดอย่างหนึ่ง** ระหว่างไดเจสต์ HMAC ขนาด 64 อักขระ
หรือคำนำหน้า SHA-256 แบบเดิมขนาด 32 อักขระ

**การปิดใช้งาน:** ตั้งค่า `OMNIROUTE_DISABLE_CLI_TOKEN=true` (ผ่าน env หรือ `.env`) เพื่อปิดใช้งานกลไกโทเค็น CLI
ทั้งหมด จากนั้นการเข้าถึงทุกครั้งจะต้องใช้คีย์ API ที่ระบุอย่างชัดเจน สำหรับโฮสต์ที่มีผู้ใช้หลายคน
ขอแนะนำให้ตั้งค่านี้ เนื่องจาก `machine-id` เป็นค่าต่ออุปกรณ์ (ไม่ใช่ต่อผู้ใช้) และผู้ใช้อื่น
บนโฮสต์เดียวกันอาจคำนวณโทเค็นเดียวกันได้

## ไฟล์

| ไฟล์                                       | วัตถุประสงค์                               |
| ----------------------------------------- | --------------------------------------- |
| `src/lib/machineToken.ts`                 | โทเค็นที่ได้รับ (`getMachineTokenSync`)      |
| `bin/cli/utils/cliToken.mjs`              | กระจกมองข้าง CLI รุ่นเดียวกัน                |
| `<DATA_DIR>/cli-token-salt.json`          | ยังคงมีเกลือแบบสุ่มต่อการติดตั้ง                 |
| `<DATA_DIR>/server/.ports/`               | Pid และพอร์ตของเซิร์ฟเวอร์ที่ทำงานอยู่          |
| `src/lib/runtime/serverPortsFile.ts`      | เขียนไฟล์ใน `server/.ports/`              |
| `src/server/authz/headers.ts`             | ค่าคงที่`CLI_TOKEN_HEADER`                 |
| `src/server/authz/policies/management.ts` | การตรวจสอบฝั่งเซิร์ฟเวอร์                    |
| `src/server/authz/routeGuard.ts`          | ตรวจสอบโฮสต์ Loopback (`isLoopbackHost`) |

## ดูเพิ่มเติม

- `docs/security/ROUTE_GUARD_TIERS.md` — ระดับการป้องกันเส้นทาง
- `docs/architecture/AUTHZ_GUIDE.md` — กระบวนการให้สิทธิ์ฉบับเต็ม
