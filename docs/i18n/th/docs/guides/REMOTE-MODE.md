# Remote Mode (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

เรียกใช้ `omniroute` CLI บนแล็ปท็อปของคุณในขณะที่ OmniRoute ทำงานอยู่ที่อื่น (a VPS, โฮมเซิร์ฟเวอร์, เครื่องอื่นบน Tailnet ของคุณ) คุณเข้าสู่ระบบครั้งเดียวด้วย `omniroute connect` จากนั้นคำสั่ง CLI จะกำหนดเป้าหมายเซิร์ฟเวอร์ระยะไกล — คำสั่งเดียวกัน ซึ่งเป็นเอาต์พุตเดียวกัน เพิ่งดำเนินการกับรีโมต บางส่วนสามารถดำเนินการกับเครื่องที่ตนทำงานอยู่เท่านั้น: โปรดดูที่ [คำสั่งที่อยู่บนเครื่องของคุณ](#commands-that-stay-on-your-machine)

ไม่มีเครื่องมือที่สองในการติดตั้ง: โหมดระยะไกลคือ `omniroute` CLI ปกติบวกกับขอบเขต** โทเค็นการเข้าถึง** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## วิธีการทำงาน

```
แล็ปท็อปของคุณ                          OmniRoute ระยะไกล (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (รหัสผ่าน → โทเค็น)       │
│  บริบท: vps        │ ───────────────►  │ ออกโทเค็นการเข้าถึงที่กำหนด  │
│  baseUrl, โทเค็น   │  Authorization: Bearer oma_live_…                 │
│                    │ ───────────────►  │ ทุกเส้นทางจัดการ ตรวจสอบสิทธิ์│
│ เขียนการกำหนดค่า   │ ◄───────────────  │ ตามขอบเขตของโทเค็นแต่ละรายการ│
│ ภายในเครื่อง       │                   └───────────────────────────────┘
└────────────────────┘
```

- **บริบท** แต่ละรายการจัดเก็บเซิร์ฟเวอร์หนึ่งเครื่อง (`~/.omniroute/config.json`, `chmod 600`)
  `omniroute contexts use <name>` ใช้สลับเซิร์ฟเวอร์ที่ใช้งานอยู่ ส่วน `default` คือเครื่องภายใน
- **โทเค็นการเข้าถึง** (`oma_live_…`) ใช้อนุญาตคำสั่งการจัดการ โดยแตกต่างจาก
  คีย์ API สำหรับการอนุมาน (`sk-…` ซึ่งใช้กับ `/v1/chat/completions`)
- ฝั่งเซิร์ฟเวอร์จะจัดเก็บเฉพาะแฮช SHA-256 ของโทเค็น ส่วนข้อความธรรมดาจะแสดง
  **เพียงครั้งเดียว** ตอนสร้าง

---

## กำลังเชื่อมต่อ

### ด้วยรหัสผ่านการจัดการ (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

การไหลของรหัสผ่าน mints an** ผู้ดูแลระบบ** โทเค็นตามค่าเริ่มต้น (คุณถือรหัสผ่าน ดังนั้นคุณจึงสามารถควบคุมได้เต็มที่) ดาวน์สโคปด้วย `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

ตัวเลือก: `--port <p>` (เมื่อโฮสต์ไม่มี), `--name <ctx>` (ชื่อบริบท), `--scope read|write|admin` URL แบบเต็มได้รับเกียรติตามที่เป็น: `omniroute connect https://omni.example.com`

เมื่อเซิร์ฟเวอร์เปิดใช้งานการตรวจสอบสิทธิ์แบบสองปัจจัยของแดชบอร์ด (การตั้งค่าความปลอดภัย → ) รหัสผ่านเพียงอย่างเดียวจะถูกปฏิเสธ จากนั้น CLI จะขอรหัสจากแอปตัวตรวจสอบความถูกต้อง (หรือรหัสกู้คืน) ส่งผ่านด้านหน้าด้วย `--totp <code>` สำหรับการใช้งานแบบไม่โต้ตอบ

ขั้นตอนของรหัสผ่านเป็นไปตามนโยบายการลงชื่อเข้าใช้ของแดชบอร์ด เมื่อ OIDC เป็นเส้นทางการลงชื่อเข้าใช้เพียงเส้นทางเดียว หรือเปิดการเข้าสู่ระบบด้วยรหัสผ่านเท่านั้น `omniroute connect` จะถูกปฏิเสธด้วย `403` เช่นเดียวกับการเข้าสู่ระบบด้วยรหัสผ่านแดชบอร์ด ในโหมดพาสคีย์เท่านั้น มันยังคงทำงานจากโฮสต์เอง ใช้โทเค็นที่สร้างไว้ล่วงหน้าแทน (ส่วนถัดไป)

### ด้วยโทเค็นที่สร้างไว้ล่วงหน้า

สร้างโทเค็นที่กำหนดขอบเขตในแดชบอร์ด (หรือด้วย `omniroute tokens create`) และวาง — โดยไม่ต้องใช้รหัสผ่าน:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI ตรวจสอบความถูกต้องผ่าน `GET /api/cli/whoami` และบันทึกเป็นบริบทที่ใช้งานอยู่

---

## ขอบเขต

สามระดับ ตามลำดับชั้น (`admin ⊃ write ⊃ read`):

| ขอบเขต  | สามารถทำได้                                                                |
| ------- | ------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost` |
| `write` | อ่าน**+** configure/apply — `setup-codex`, `config set`, คอมโบ             |
| `admin` | เขียน**+** จัดการ — `tokens` CRUD, เพิ่มผู้ให้บริการ, บริการ, นโยบาย, oauth        |

เซิร์ฟเวอร์อนุมานขอบเขตที่แต่ละเส้นทางต้องการจากวิธี HTTP (`GET` → อ่าน, การกลายพันธุ์→ เขียน) รวมถึงรายการที่อนุญาตของผู้ดูแลระบบสำหรับพื้นผิวที่ละเอียดอ่อน (`/api/cli/tokens`, การกลายพันธุ์ `/api/providers`, `/api/oauth`, `/api/services`, …) โทเค็นที่มีขอบเขตไม่เพียงพอจะได้รับ `403` พร้อมข้อความที่ชัดเจน

> เส้นทางที่วางไข่กระบวนการ (`/api/services/*`, `/api/mcp/*`, …) ยังคงอยู่** ย้อนกลับเท่านั้น** — โทเค็นระยะไกลไม่สามารถเข้าถึงได้ โดยไม่คำนึงถึงขอบเขต

---

## คำสั่งที่อยู่บนเครื่องของคุณ

คำสั่งเหล่านี้ใช้ได้กับฐานข้อมูล ไฟล์ หรือกระบวนการของเครื่องที่คำสั่งเหล่านี้ทำงาน:

| สั่งการ                                                                                                                                                    | สำหรับเซิร์ฟเวอร์ระยะไกล ให้ใช้                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` เข้าถึงได้สำหรับโหนดที่เข้ากันได้) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                               |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                  |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                 |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                      |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | คำสั่งเดียวกันบนเครื่องนั้น                                              |

เมื่อคุณตั้งชื่อเซิร์ฟเวอร์ระยะไกลด้วย `--context` หรือ `--base-url` เซิร์ฟเวอร์เหล่านั้นจะหยุดทำงาน ไม่เปลี่ยนแปลงอะไรเลย และพิมพ์คำสั่งเพื่อใช้แทน เมื่อมันมาจากบริบทที่ใช้งานอยู่หรือจากสภาพแวดล้อมเท่านั้น `keys add`, `keys list`, `keys remove` และ `providers rotate` ก็หยุดเช่นกัน คนอื่นๆ ทำงานกับเครื่องของคุณและพูดเช่นนั้น

`keys add`, `keys list`, `keys remove`, `providers rotate` และคำสั่ง `combo` จะเปลี่ยนไปยังฐานข้อมูลของเครื่องของคุณเฉพาะเมื่อเป้าหมายคือเซิร์ฟเวอร์ของเครื่องของคุณและเซิร์ฟเวอร์นั้นปิดอยู่ คำสั่ง `keys` สามคำสั่งยังทำเมื่อเซิร์ฟเวอร์นั้นไม่มีเส้นทางที่ต้องการ เซิร์ฟเวอร์ของเครื่องของคุณหมายถึงที่อยู่ย้อนกลับบน `PORT` (ค่าเริ่มต้น `20128`), `DASHBOARD_PORT` หรือ `API_PORT` พอร์ตลูปแบ็คอื่นๆ อาจเป็นช่องทางไปยังเซิร์ฟเวอร์ระยะไกล ดังนั้นจึงนับเป็นหนึ่งพอร์ต ไม่สามารถแยกช่องสัญญาณบนพอร์ตใดพอร์ตหนึ่งในเครื่องของคุณได้ ให้ปิดช่องดังกล่าวก่อนเรียกใช้คำสั่งเหล่านี้

หากคุณเปลี่ยน `PORT` หลังจากบันทึกบริบท บริบท `default` จะเก็บพอร์ตเก่าไว้และนับเป็นเซิร์ฟเวอร์ระยะไกลด้วย บันทึกบริบทด้วยพอร์ตใหม่และเปลี่ยนไปใช้:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## การเชื่อมต่อ Antigravity บนการติดตั้งระยะไกล

Antigravity ใช้หน้าจอขอความยินยอมแบบ firstparty/nativeapp ของ Google โดย Google จะ
ส่งคืนรหัสการอนุญาตก็ต่อเมื่อ **loopback redirect**
(`http://127.0.0.1:<port>/callback`) **สามารถเข้าถึงได้จากเบราว์เซอร์ที่
อนุมัติการลงชื่อเข้าใช้** เท่านั้น สำหรับการติดตั้งบน VPS ระยะไกล loopback ดังกล่าวอยู่บน
เซิร์ฟเวอร์ ไม่ใช่บนเครื่องของคุณ ดังนั้นหน้าจอขอความยินยอมจึง **ค้างตลอดไปและไม่
ส่งรหัสออกมาเลย** — วิธีสำรองตามปกติที่ให้ "วาง URL ของ callback" จึงไม่มีสิ่งใดให้
วาง (นี่เป็นข้อจำกัดจากฝั่ง Google: อาการค้างแบบเดียวกันนี้เกิดขึ้นกับพร็อกซีใดๆ
ที่ใช้ไคลเอนต์เดสก์ท็อป Antigravity ที่ให้มาด้วย ไม่ใช่เฉพาะ OmniRoute)

แดชบอร์ดจะตรวจพบปัญหานี้ก่อนที่คุณจะติดค้าง: เมื่อเปิด **Providers → Antigravity →
Connect** จากที่อยู่ซึ่งไม่ใช่ localhost ข้อความทั่วไปที่ระบุให้ "คัดลอก URL ของ callback"
จะถูกแทนที่ด้วยวิธีแก้ไขสองวิธีด้านล่าง โดยกรอกโฮสต์และพอร์ตของคุณไว้ให้แล้ว
(ที่อยู่ LAN ก็นับเช่นกัน — ในบริบทของ callback นี้ `192.168.x.x` ไม่ถือเป็น localhost)

มีสองวิธีที่รองรับสำหรับเชื่อมต่อ Antigravity กับ OmniRoute ระยะไกล

### ตัวเลือก A — ตัวช่วยเข้าสู่ระบบภายในเครื่อง (แนะนำ)

เรียกใช้ OAuth บน **คอมพิวเตอร์ของคุณเอง** ซึ่งสามารถเข้าถึง `127.0.0.1` ได้ ตัวช่วย
จะติดต่อกับ Google โดยตรง ทำให้กระบวนการขอความยินยอมเสร็จสมบูรณ์ในจุดที่เวอร์ชัน
ของแดชบอร์ดไม่สามารถทำได้

**หากคุณเชื่อมต่ออยู่แล้ว** (`omniroute connect <host>`) ก็ไม่จำเป็นต้อง
คัดลอกสิ่งใด — ตัวช่วยจะส่งข้อมูลประจำตัวไปยังการติดตั้งนั้นให้คุณ:

```bash
# บนเครื่อง LOCAL ของคุณ (ต้องมี Node.js และเบราว์เซอร์):
omniroute connect 192.168.0.15        # ทำครั้งเดียว — สร้าง context token ที่มีขอบเขตสิทธิ์ระดับผู้ดูแลระบบ
npx omniroute login antigravity
#   ↳ เปิดหน้าขอความยินยอมของ Google รับ callback ผ่านพอร์ต loopback ภายในเครื่อง
#     แลกเปลี่ยน callback และ POST ข้อมูลประจำตัวไปยัง context ที่ใช้งานอยู่:
#
#   เชื่อมต่อ Antigravity บน http://192.168.0.15:20128 แล้ว (การเชื่อมต่อ abc123)
#   ไม่ต้องวางสิ่งใด — คุณสามารถปิดเทอร์มินัลนี้ได้
```

การส่งจะเกิดขึ้นโดยอัตโนมัติเมื่อ context ที่ใช้งานอยู่ชี้ไปยังเครื่องอื่น
คุณสามารถบังคับการทำงานได้ทั้งสองแบบด้วย `--push` / `--no-push` หรือระบุ
context ที่ต้องการด้วย `--context <name>`

**หากเครื่องของคุณไม่สามารถเข้าถึง VPS ได้** (ถูกไฟร์วอลล์กั้น, ไม่มี SSH, หรือเครื่อง
ถูกแยกออกจากเครือข่าย) ตัวช่วยก็ยังใช้งานได้ — สิ่งเดียวที่ตัวช่วย _จำเป็นต้อง_
เข้าถึงคือ Google ใช้ `--no-push` หรือปล่อยให้การส่งล้มเหลวก็ได้: ตัวช่วยจะเปลี่ยนไป
แสดง blob แทนที่จะทิ้งการอนุญาตที่คุณดำเนินการเสร็จแล้ว

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

จากนั้นไปที่แดชบอร์ด **ระยะไกล**: **Providers → Antigravity → Connect** แล้ววาง
blob `omniroute-cred-v1.…` ลงในช่อง **Step 2** (ช่องนี้รับได้ทั้ง URL ของ
callback หรือ blob ข้อมูลประจำตัว) OmniRoute จะถอดรหัส blob เรียกใช้กระบวนการ
เริ่มต้นใช้งาน Cloud Code ที่ฝั่งเซิร์ฟเวอร์ และบันทึกการเชื่อมต่อแบบถาวร

> blob มี refresh token อยู่ — ให้ปฏิบัติต่อ blob เสมือนเป็นรหัสผ่าน ในกรณีที่ใช้การส่ง
> ข้อมูลดังกล่าวจะถูกส่งเพียงครั้งเดียวผ่านการเชื่อมต่อที่ผ่านการตรวจสอบสิทธิ์ของ context
> ส่วนในกรณีที่ใช้การวาง ข้อมูลจะถูกส่งผ่านการเชื่อมต่อของแดชบอร์ด ไม่ว่าจะใช้วิธีใด
> ข้อมูลจะถูกจัดเก็บแบบเข้ารหัส และเมื่อส่งสำเร็จ ระบบจะไม่แสดงข้อมูลดังกล่าวใน
> เทอร์มินัลของคุณ

แฟล็ก: `--no-browser` (แสดง URL แทนการเปิดโดยอัตโนมัติ), `--port <n>`
(กำหนดพอร์ต loopback แบบตายตัว), `--timeout <ms>`, `--push` / `--no-push` (แทนที่
การตั้งค่าการส่งอัตโนมัติ), `--context <name>` (กำหนดเป้าหมายเป็น context ที่ระบุ)

### ตัวเลือก B — ทันเนล SSH แบบ local-forward

หากคุณมีสิทธิ์เข้าถึง VPS ผ่าน SSH ให้ส่งต่อพอร์ตแดชบอร์ดเพื่อให้
loopback callback เชื่อมกลับไปยังเซิร์ฟเวอร์ผ่านทันเนล:

```bash
# บนเครื่อง LOCAL ของคุณ:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# จากนั้นเปิด http://localhost:20128 ในเบราว์เซอร์ LOCAL ของคุณและเชื่อมต่อ Antigravity
# ตามปกติ — ตอนนี้ redirect ไปยัง 127.0.0.1:20128/callback จะไปถึง VPS ผ่าน SSH
```

เนื่องจากคุณเข้าถึงแดชบอร์ดผ่าน `localhost:20128` กระบวนการขอความยินยอมของ Google
จึงเสร็จสมบูรณ์ และ callback จะถูกส่งไปยังเซิร์ฟเวอร์ผ่านทันเนลเดียวกัน —
ไม่จำเป็นต้องใช้ blob เปิดทันเนลค้างไว้จนกว่าการเชื่อมต่อจะแสดงสถานะว่าใช้งานอยู่

ต่างจากผู้ให้บริการที่ใช้ fixed-loopback ด้านล่าง ในกรณีนี้ **ส่งต่อเพียงรายการเดียวก็พอ**:
callback ของ Antigravity ใช้พอร์ตเดียวกับแดชบอร์ด จึงไม่มีพอร์ตเฉพาะของผู้ให้บริการ
พอร์ตที่สองซึ่งต้องสร้างทันเนล

> อีกทางเลือกหนึ่งสำหรับระบบ headless โดยสมบูรณ์ (ไม่ใช้ตัวช่วยและไม่ใช้ทันเนล) คือ
> กำหนดค่าข้อมูลประจำตัว Google OAuth สำหรับเว็บของ **คุณเอง** พร้อม public base URL
> โปรดดู environment variables สำหรับ OAuth ของผู้ให้บริการ ตัวเลือกสองข้อด้านบน
> ไม่จำเป็นต้องตั้งค่า Google เพิ่มเติม

---

## การเชื่อมต่อ Codex / Grok บนการติดตั้งระยะไกล (ผู้ให้บริการลูปแบ็คคงที่)

Codex, xAI (`xai-oauth`) และ Grok CLI (`grok-cli`) ลงทะเบียน** ที่ตายตัว** loopback `redirect_uri` ด้วยแอป upstream OAuth OmniRoute ไม่สามารถเปลี่ยนได้ — ผู้ให้บริการจะส่งเบราว์เซอร์กลับไปยังที่อยู่ฮาร์ดโค้ดเดียวกันเสมอ:

| ผู้ให้บริการ    | แก้ไขการโทรกลับที่ผู้ให้บริการเปลี่ยนเส้นทางไป   |
| ----------- | ------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback` |
| `xai-oauth` | `http://127.0.0.1:56121/callback`     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`     |

`localhost` นั่นหมายถึง** เครื่องที่ใช้เบราว์เซอร์** ในขณะที่เซิร์ฟเวอร์โทรกลับ PKCE ของ OmniRoute ฟังบน** เซิร์ฟเวอร์** ย้อนกลับ เปิดแดชบอร์ดที่ที่อยู่ LAN เช่น `http://192.168.0.15:20128` และทั้งสองไม่เคยพบกัน: รหัสการอนุญาตจะถูกส่งไปยัง `localhost:1455` ของแล็ปท็อปของคุณ โดยที่ไม่มีอะไรรับฟัง และผู้ให้บริการล้มเหลวในการลงชื่อเข้าใช้โดยไม่แสดงข้อผิดพลาด

แดชบอร์ดตรวจพบสิ่งนี้ก่อนที่จะเปิดป๊อปอัปและแสดงคำสั่งช่องสัญญาณแทนที่จะปล่อยให้การเข้าสู่ระบบล้มเหลวโดยไม่แจ้งให้ทราบ (#8046)

### แก้ไข — ไปข้างหน้า** ทั้งคู่** พอร์ต

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

จำเป็นต้องมีการส่งต่อสองครั้ง และการส่งต่อเพียงอันเดียวยังคงล้มเหลว:

- **`20128`** (พอร์ตแดชบอร์ด) ทำให้ต้นกำเนิดเป็นจริง-localhost ซึ่งเป็นสิ่งที่ทำให้ OmniRoute เริ่มต้นเซิร์ฟเวอร์การติดต่อกลับ PKCE เลย — ต้นกำเนิด LAN ไม่เคยเข้าถึงสาขานั้น
- **`1455`** (พอร์ตการโทรกลับคงที่ของผู้ให้บริการ) คือที่ที่เบราว์เซอร์ถูกส่งกลับไป มันจะต้องผ่านช่องสัญญาณไปยังลูปแบ็คของเซิร์ฟเวอร์

สลับ `1455` สำหรับ `56121`/`56122` เมื่อเชื่อมต่อ xAI หรือ Grok CLI และ `20128` สำหรับพอร์ตแดชบอร์ดจริงของคุณ เปิดอุโมงค์ไว้จนกว่าการเชื่อมต่อจะแสดงว่าใช้งานอยู่

> **ไม่มีการเข้าถึง SSH ?** Codex และ Grok CLI ยังยอมรับโทเค็นที่วาง — the** วางคีย์ API** /** นำเข้า auth.json** แท็บบนกล่องโต้ตอบการเชื่อมต่อ เส้นทางนั้นไม่มีการเรียกกลับแบบย้อนกลับ ดังนั้นจึงทำงานได้จากทุกจุดเริ่มต้น Codex ยังยอมรับโทเค็นการเข้าถึงเปล่าหรือหยดเซสชัน `~/.codex/auth.json` เพิ่มเติม โทเค็นการเข้าถึงส่วนบุคคล Codex แบบทึบ (`at-...`) จะเข้าไปอยู่ใน** โทเค็นการเข้าถึง** แท็บ บัญชีจะถูกตรวจสอบก่อนที่จะบันทึกโทเค็น โทเค็นมีอายุการใช้งานที่จำกัด และควรหมุนเวียน แม้ว่าผู้ออกจะเสนอให้ไม่มีวันหมดอายุก็ตาม การลบการเชื่อมต่อภายในจะไม่เพิกถอนโทเค็นอัปสตรีม เพิกถอนได้ที่ https://chatgpt.com/admin/access-tokens. นี่คือความเข้ากันได้กับข้อมูลรับรองอย่างเป็นทางการสำหรับการปรับใช้ส่วนตัวที่เชื่อถือได้ ไม่ใช่การรับรอง หน้าโทเค็นการเข้าถึงเฉพาะในปัจจุบันอธิบายถึงพื้นที่ทำงานทางธุรกิจและองค์กร เอกสารการตรวจสอบสิทธิ์ Codex ทั่วไปยังคงอธิบาย Enterprise

---

## การจัดการโทเค็น

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ แสดงความลับเพียงครั้งเดียว — คัดลอกตอนนี้
omniroute tokens list                 # ซ่อนค่าบางส่วน: id, name, scope, prefix, status, expiry
omniroute tokens revoke <id|prefix>   # เพิกถอนทันที
omniroute tokens scopes               # อธิบายขอบเขตทั้งสาม
```

คำสั่ง `tokens` ต้องใช้ข้อมูลรับรองระดับ **admin** นอกจากนี้ยังจัดการโทเค็นได้ในแดชบอร์ดที่ **Settings → Access Tokens** (สร้าง เพิกถอน คัดลอกได้ครั้งเดียว)

โทเค็นจะไม่มีวันถูกสร้างด้วยสิทธิ์ที่มากกว่าที่ผู้สร้างมี โทเค็น `admin` จะสร้างได้เฉพาะผู้ดูแลระบบเท่านั้น ได้แก่ เซสชันแดชบอร์ด CLI ในเครื่องบนเซิร์ฟเวอร์เอง หรือ `omniroute connect` ที่ใช้รหัสผ่าน ข้อมูลรับรองของเครื่อง (โทเค็นการเข้าถึง `admin` หรือ API key ที่มีขอบเขต `manage`/`admin`) สร้างได้เฉพาะโทเค็น `write` และ `read` หากขอ `--scope admin` จะได้รับ `403` การปิดการล็อกอินไม่ได้เปิดช่องให้สร้างโทเค็นได้ เพราะโทเค็นการเข้าถึงทุกขอบเขตเป็นข้อมูลรับรองที่เส้นทางที่ยืนยันตัวตนแล้วยอมรับ ดังนั้นการเรียกแบบไม่ระบุตัวตนจะได้รับ `401` ในทุกขอบเขต

---

## การตั้งค่า CLI สำหรับเขียนโค้ดจากแคตตาล็อกระยะไกล

`omniroute configure` อ่านแคตตาล็อกโมเดลสดของ **เซิร์ฟเวอร์ที่ใช้งานอยู่** และเขียนการตั้งค่าลงบนเครื่องของ **คุณ**

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …   （รายการผู้ให้บริการ）
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ เขียน ~/.codex/glm52.config.toml แล้ว
#   วิธีใช้:  codex --profile glm52

# แบบไม่โต้ตอบ
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# เก็บโมเดลที่ใช้บ่อยไว้ด้านบนสุดของตัวเลือกแบบโต้ตอบ
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

ตัวเลือกจะเก็บเฉพาะรหัสโมเดล (ไม่เก็บ URL หรือข้อมูลรับรอง) ไว้ในไฟล์ `model-preferences.json` ในเครื่อง โดยแยกตามบริบทและเป้าหมาย CLI รายการโปรดจะแสดงก่อนการเลือกล่าสุด ใช้ `--unfavorite` เพื่อลบโมเดลที่เลือกออกจากรายการของบริบท/เป้าหมายนั้น

โปรไฟล์ที่เขียนออกไปจะอ้างอิงคีย์การอนุมานผ่านตัวแปรสภาพแวดล้อม (`OMNIROUTE_API_KEY`) ดังนั้นความลับจะไม่ถูกเขียนลงดิสก์ สำหรับการตั้งค่า Codex พื้นฐานครั้งเดียว (บล็อก `[model_providers.omniroute]`) ดู [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md)

### เปิด CLI ไปยังเซิร์ฟเวอร์ระยะไกล (ไม่เขียนการตั้งค่า)

`omniroute run <target>` ก็ใช้บริบทที่ใช้งานอยู่เช่นกัน URL ฐานของระยะไกลและข้อมูลรับรองของบริบทจะถูกฉีดเข้าไปในโพรเซสที่เปิดขึ้นเท่านั้น

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → ระยะไกล
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# ดูตัวอย่างว่าจะเปิดอะไรบ้างแบบแม่นยำ (แสดงเฉพาะชื่อคีย์ของตัวแปรสภาพแวดล้อม ไม่แสดงค่า):
omniroute run codex --dry-run --json
```

เป้าหมาย: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (แหล่งข้อมูลเดียว: `bin/cli/cli-manifest.mjs`) Qwen และ Gemini ทำงานใน home ชั่วคราวที่แยกจากกันซึ่งจะถูกลบเมื่อออก ดังนั้นการเปิดแต่ละครั้งจะไม่แตะต้องหรือรั่วไหลเข้าไปในการตั้งค่าเครื่องมือส่วนตัวของคุณ

### คำสั่งตั้งค่าแยกตาม CLI

CLI ที่รองรับแต่ละตัวมีคำสั่งตั้งค่าที่รู้จักระยะไกล (ทุกคำสั่งเคารพบริบทที่ใช้งานอยู่ หรือใช้ `--remote <url> --api-key <key>`)

| CLI         | Command                    | สิ่งที่เขียน                                                                                                                                                         |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | โปรไฟล์ `~/.codex/<name>.config.toml` (ต่อโมเดล)                                                                                                                  |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (ต่อโมเดล)                                                                                                             |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — ผู้ให้บริการ `omniroute` ที่เข้ากันได้กับ OpenAI พร้อมทุกโมเดลในแคตตาล็อก (รันด้วย `opencode -m omniroute/<model>`)                       |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (โหมด CLI) + แสดงการตั้งค่าส่วนขยาย VS Code ให้วาง (เข้ากันได้กับ OpenAI, Base URL **ไม่มี** `/v1`)                             |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + การตั้งค่า `kilocode.*` ของ VS Code — เข้ากันได้กับ OpenAI, Base URL **มี** `/v1`                                               |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI `cn`) — `provider: openai`, `apiBase` **มี** `/v1`, คีย์ระบุผ่าน `${{ secrets.OMNIROUTE_API_KEY }}`               |
| Cursor      | `omniroute setup-cursor`   | แสดงขั้นตอนในแอป (Settings → Models → Override OpenAI Base URL ใส่ Base URL **มี** `/v1` + คีย์ + โมเดล) การตั้งค่าของ Cursor เป็น SQLite ที่อ่านยาก จึงใช้ได้เฉพาะแผงแชต       |
| Roo Code    | `omniroute setup-roo`      | เขียน JSON สำหรับนำเข้า Roo (`~/.omniroute/roo-settings.json`) + ตั้งค่า `roo-cline.autoImportSettingsPath` + แสดงขั้นตอนบน UI (เข้ากันได้กับ OpenAI, Base URL **มี** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — ผู้ให้บริการ `openai-compat`, `base_url` **มี** `/v1`, คีย์ผ่าน `$OMNIROUTE_API_KEY`                                                     |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **มี** `/v1`, คีย์ที่ Zed อ่านจาก `$OMNIROUTE_API_KEY` (ไม่ได้เขียนลงไฟล์)       |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **ไม่มี** `/v1` + `GOOSE_MODEL`) + สูตร env                                                 |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **ไม่มี** `/v1` + `model: openai/<id>`) + สูตร env (`aider --message --yes`)                                                |
| Qwen Code   | `omniroute setup-qwen`     | รายการ V4 `modelProviders.openai` ใน `~/.qwen/settings.json` + `OMNIROUTE_API_KEY` ใน `~/.qwen/.env`                                                            |

```bash
# OpenCode (ผู้ให้บริการที่เข้ากันได้กับ OpenAI, โมเดลทั้งหมดในแคตตาล็อก, VPS ระยะไกล)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # เก็บเฉพาะโมเดลที่ตรงกัน
opencode -m omniroute/glm/glm-5.2 "..."          # ส่งออก OMNIROUTE_API_KEY ก่อน
```

---

> OpenCode ยังมีการเชื่อมต่อแบบ **plugin** ที่ครบกว่า: `omniroute setup opencode` (รองรับ `--remote` แล้ว) จะติดตั้ง `@omniroute/opencode-plugin`
> `setup-opencode` เป็นทางเลือกที่เบากว่าซึ่งเข้ากันได้กับ OpenAI API key ถูกอ้างอิงผ่าน `{env:OMNIROUTE_API_KEY}` และไม่เคยถูกเขียนลงดิสก์
>
> บน OpenCode v2 ให้ใช้ `@omniroute/opencode-plugin-v2` แทน แคตตาล็อกเหมือนกัน แต่สัญญาของ loader ต่างกัน โดยจะอ่านคีย์จากที่เก็บข้อมูลรับรองของ OpenCode เองเมื่อเชื่อมต่อการผสานรวมไว้แล้ว ดังนั้นเกตเวย์ระยะไกลจึงไม่ต้องมีคีย์อยู่ใน `opencode.json` เลย

---

## การจัดการบริบท (สลับระหว่างเซิร์ฟเวอร์)

ก** บริบท** เป็นเซิร์ฟเวอร์ที่บันทึกไว้ (ขอบเขต baseUrl ข้อมูลรับรอง + + ) `omniroute connect` สร้างหนึ่งรายการและทำให้แอ็คทีฟ จากนั้นคำสั่งจะกำหนดเป้าหมายมัน จัดการและสลับระหว่างพวกเขาด้วย `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**สลับเซิร์ฟเวอร์** คำสั่ง — เป็นไปตามบริบทที่ใช้งานอยู่ ยกเว้น [คำสั่งที่อยู่บนเครื่องของคุณ](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**เพิ่มบริบทด้วยตนเอง** (แทน `connect`) ตรวจสอบหรือเปลี่ยนชื่อ:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**ลบบริบท** — แจ้งให้ยืนยัน; ส่ง `--yes` เพื่อข้ามไป (จำเป็นสำหรับสคริปต์ / เชลล์ที่ไม่โต้ตอบ ซึ่งปฏิเสธอย่างปลอดภัย):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) ไม่สามารถลบออกได้ การลบบริบทที่ใช้งานอยู่จะกลับไปเป็น `default` เคล็ดลับ: การลบบริบทจะปล่อยเฉพาะ** ท้องถิ่น** ข้อมูลรับรองที่บันทึกไว้ — เพิกถอนโทเค็นบนเซิร์ฟเวอร์ด้วย `omniroute tokens revoke <id>` เพื่อฆ่าการเข้าถึงจริง

**ส่งออก/นำเข้า** บริบท (เช่น เพื่อย้ายไปมาระหว่างเครื่อง) การส่งออกจะละเว้นข้อมูลรับรองตามค่าเริ่มต้น รวมถึงข้อมูลรับรองที่จัดเก็บไว้ในไฟล์สำรองด้วย ใช้ `--include-secrets` อย่างชัดเจนเมื่อจำเป็นต้องสำรองข้อมูลรับรองแบบพกพา:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` แก้ไขการอ้างอิงพวงกุญแจก่อนส่งออก และจะล้มเหลวหากไม่สามารถอ่านข้อมูลประจำตัวที่อ้างอิงได้ `--no-secrets` มีความสำคัญเหนือกว่าเสมอ ไฟล์ส่งออกจะถูกเขียนแบบอะตอมมิกด้วยโหมด `0600` ถือว่าการส่งออกที่เป็นความลับอย่างชัดเจนเป็นวัสดุที่เป็นความลับ บนระบบที่ไม่มีส่วนหัวที่ไม่มีพวงกุญแจ OS ที่ใช้งานได้ CLI จะถอยกลับไปเป็น `config.json` ด้วยโหมด `0600` และพิมพ์คำเตือนครั้งเดียว การส่งออกเริ่มต้นยังคงถูกแก้ไขในโหมดนี้

---

## การตรวจสอบแบบครบวงจรอย่างรวดเร็ว

วงจรการทำงานที่สามารถคัดลอกและวางได้ เพื่อยืนยันการตั้งค่าระยะไกลตั้งแต่ต้น — เชื่อมต่อ สร้าง
โทเค็นที่มีขอบเขต กำหนดเส้นทางคำสั่ง สลับกลับ และรื้อถอน แทนที่
`192.168.0.15` ด้วยโฮสต์/IP ของเซิร์ฟเวอร์ของคุณ (Tailscale, LAN หรือ URL
`https://…` สาธารณะ)

```bash
# 1. เชื่อมต่อ (รหัสผ่าน → โทเค็น admin ซึ่งบันทึกเป็นบริบทและกำหนดให้ใช้งานอยู่)
omniroute connect 192.168.0.15                 # หรือ: --key oma_live_xxxx  (ไม่ใช้รหัสผ่าน)
omniroute contexts current                     # แสดงเซิร์ฟเวอร์ระยะไกล + ขอบเขต

# 2. ใช้งาน — ตอนนี้คำสั่งจัดการจะทำงานกับเซิร์ฟเวอร์ระยะไกล
omniroute tokens create --name laptop --scope read   # สร้างโทเค็นที่มีขอบเขตแคบลง
omniroute tokens list                                 # รายการที่ปกปิดข้อมูลแล้ว จากเซิร์ฟเวอร์ระยะไกล

# 3. สลับไปมา
omniroute contexts use default                 # → ภายในเครื่อง
omniroute contexts use 192-168-0-15            # → กลับไปยังเซิร์ฟเวอร์ระยะไกลอีกครั้ง (ชื่อจาก `contexts list`)

# 4. รื้อถอน หมายเหตุ: `contexts remove` จะลบเฉพาะข้อมูลประจำตัวในเครื่อง —
#    คำสั่งนี้จะไม่เพิกถอนโทเค็นบนเซิร์ฟเวอร์ หากต้องการ
#    ยุติการเข้าถึงจริง ให้เพิกถอนบนเซิร์ฟเวอร์ก่อน
omniroute tokens revoke <id|prefix>            # ยุติการเข้าถึงบนเซิร์ฟเวอร์
omniroute contexts remove 192-168-0-15 --yes   # ลบบริบทภายในเครื่อง (แม้กำลังใช้งานอยู่ → จะกลับไปใช้ default), ไม่ถามยืนยัน
```

> `--yes` ทำให้ `contexts remove` ทำงานแบบไม่โต้ตอบ (จำเป็นในสคริปต์/CI; หากไม่ระบุ
> เชลล์ที่ไม่โต้ตอบจะปฏิเสธอย่างปลอดภัยแทนที่จะค้าง) การลบบริบทที่
> **ใช้งานอยู่**จะเปลี่ยนกลับไปใช้ `default` โดยอัตโนมัติ

---

## หมายเหตุด้านความปลอดภัย

- โทเค็นในรูปแบบข้อความธรรมดาจะแสดงเพียงครั้งเดียว โดยจะจัดเก็บถาวรเฉพาะแฮช SHA-256 เท่านั้น (เช่นเดียวกับ API keys)
- `omniroute connect` ใช้กลไกล็อกเอาต์เมื่อพยายามเข้าสู่ระบบแบบ brute-force และการบันทึก audit log ร่วมกับระบบเข้าสู่ระบบ
- ควรใช้ HTTPS หรือ Tailnet สำหรับการรับส่งข้อมูล โดยค่าเริ่มต้น โฮสต์เปล่าจะใช้ `http://`
  เพื่อความสะดวกในการใช้งานผ่าน LAN/Tailscale — ให้ส่ง URL แบบเต็มในรูปแบบ `https://…` เพื่อใช้ TLS
- ไฟล์บริบทภายในเครื่องที่แนะนำคือ `~/.omniroute/config.json` (`chmod 600`)
  ซึ่งมีเพียง `credentialRef` เท่านั้น ส่วนตัวโทเค็นจะถูกเก็บไว้ในพวงกุญแจของระบบปฏิบัติการ
  (`keytar`) และจะไม่ถูกพิมพ์ลงในล็อก การติดตั้งแบบ headless ที่ไม่มี
  พวงกุญแจแบบเนทีฟซึ่งใช้งานได้ จะใช้ไฟล์ `0600` เดียวกันเป็นทางเลือกสำรองอย่างชัดเจนและ
  แสดงคำเตือนหนึ่งครั้ง ใช้ `omniroute contexts migrate --yes` หลังจากติดตั้ง
  แบ็กเอนด์พวงกุญแจแล้ว

---

## จุดปลายทาง API (ข้อมูลอ้างอิง)

| Method | Route                 | Auth                    | Scope                    |
| ------ | --------------------- | ----------------------- | ------------------------ |
| POST   | `/api/cli/connect`    | รหัสผ่าน; 2FA หากเปิดใช้งาน | — (สาธารณะ, ต้องใช้รหัสผ่าน) |
| GET    | `/api/cli/whoami`     | access token            | read                     |
| GET    | `/api/cli/tokens`     | access token            | admin                    |
| POST   | `/api/cli/tokens`     | access token            | admin                    |
| DELETE | `/api/cli/tokens/:id` | access token            | admin                    |

ดู [openapi.yaml](../openapi.yaml) สำหรับสคีมาแบบเต็ม
