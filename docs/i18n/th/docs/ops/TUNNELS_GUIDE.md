# Tunnels Guide (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **ที่มาของความจริง:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute สามารถเปิดเผยเซิร์ฟเวอร์ภายในเครื่อง (`http://localhost:20128`) ไปยังอินเทอร์เน็ตสาธารณะผ่านแบ็กเอนด์อุโมงค์สามแห่ง สิ่งนี้มีประโยชน์สำหรับ:

- OAuth โทรกลับจากผู้ให้บริการคลาวด์ (Antigravity, Gemini, Cursor) ที่ต้องการ URL เปลี่ยนเส้นทางที่เข้าถึงได้แบบสาธารณะ
- การแชร์อินสแตนซ์ในเครื่องของคุณกับเพื่อนร่วมทีมโดยไม่ต้องปรับใช้ VM
- การทดสอบอุปกรณ์เคลื่อนที่ ระยะไกล หรือข้ามเครือข่าย

แบ็กเอนด์ทั้งสามได้รับการจัดการในกระบวนการ — OmniRoute starts/stops ไบนารีหรือ SDK พื้นฐานจากแดชบอร์ดหรือ REST API ไม่จำเป็นต้องตั้งค่า Reverse-proxy หรือ systemd

## ภาพรวมแบ็กเอนด์

| แบ็กเอนด์                     | ความคงอยู่                                 | ค่าใช้จ่าย                | การตั้งค่า                                        |
| --------------------------- | ---------------------------------------- | ---------------------- | ---------------------------------------------- |
| **Cloudflare Quick Tunnel** | ชั่วคราว (URL เปลี่ยนทุกครั้งที่เริ่มใหม่)           | ฟรี                     | ไม่ต้องตั้งค่า — ติดตั้ง `cloudflared` โดยอัตโนมัติ       |
| **ngrok**                   | คงที่เมื่อกำหนดแผนแบบชำระเงินหรือโดเมนแบบตายตัว | ระดับฟรี + ชำระเงิน       | ต้องมีบัญชี ngrok + authtoken                      |
| **Tailscale Funnel**        | คงที่ต่อโหนดภายใน tailnet ของคุณ             | ฟรีสำหรับการใช้งานส่วนบุคคล | ต้องติดตั้งและเข้าสู่ระบบ Tailscale + ตั้งค่า Funnel ACL |

การนำไปใช้งานอยู่ใน `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` และ `src/lib/tailscaleTunnel.ts` ทั้งสามรายการส่งคืน
ออบเจ็กต์ `status` ที่มีโครงสร้างร่วมกัน โดยมีฟิลด์ `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` และ `lastError` เพื่อให้แดชบอร์ดแสดงผลทั้งหมดได้อย่างสอดคล้องกัน

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` เรียกใช้ `cloudflared` เป็นโปรเซสลูก โดยรองรับ
สองโหมด ซึ่งเลือกตามว่ามีการระบุการกำหนดค่า named tunnel หรือไม่:

- **Quick tunnel (ค่าเริ่มต้น)** เรียกใช้ `cloudflared tunnel --url
http://localhost:<apiPort>` และแยกวิเคราะห์ URL `*.trycloudflare.com` ที่ได้รับ
  จาก stdout โดย URL จะเป็นแบบชั่วคราวและเปลี่ยนทุกครั้งที่เริ่มใหม่
- **Named tunnel (เลือกใช้ได้)** เมื่อ `CLOUDFLARED_CONFIG` ชี้ไปยัง
  `config.yml` ของ cloudflared ที่จัดการภายในเครื่อง OmniRoute จะเรียกใช้ `cloudflared tunnel --no-autoupdate
--config <path> run` ทำให้คุณมี **ชื่อโฮสต์แบบระบุชื่อที่คงที่** การกำหนดค่า
  จะระบุ UUID ของอุโมงค์, `credentials-file` และการกำหนดเส้นทาง `ingress` ดังนั้นจึงไม่มี
  การส่ง `--url` และไม่จำเป็นต้องใช้โทเค็นจากแดชบอร์ด Zero Trust โดย `run` จะอ่าน
  ข้อมูลประจำตัวจากพาธสัมบูรณ์ของ `credentials-file` ในการกำหนดค่า — ไม่จำเป็นต้องมี `cert.pem`
  (ไฟล์ดังกล่าวใช้สำหรับการจัดการวงจรชีวิตของอุโมงค์เท่านั้น)

ลักษณะการทำงานสำคัญ:

- **การติดตั้งอัตโนมัติ** เมื่อใช้งานครั้งแรก OmniRoute จะดาวน์โหลดไบนารี `cloudflared`
  เวอร์ชันล่าสุดจาก GitHub releases อย่างเป็นทางการ (การติดตั้งที่จัดการโดยระบบอยู่ภายใต้
  `DATA_DIR/cloudflared/`) โดยจะตรวจสอบ SHA256 ของไฟล์ที่ดาวน์โหลดกับ
  release manifest ก่อนดำเนินการ
- **การกำกับดูแลโปรเซส** PID ของ cloudflared และ URL ที่ได้จะถูกบันทึกไว้ใน
  `quick-tunnel-state.json` เพื่อให้แดชบอร์ดสามารถแสดงสถานะต่อเนื่องเมื่อโหลดใหม่

### การตั้งค่า Named tunnel (ชื่อโฮสต์แบบคงที่)

1. สร้างอุโมงค์ที่จัดการภายในเครื่องด้วย cloudflared CLI (ทำครั้งเดียว):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. เขียนไฟล์ `~/.cloudflared/config.yml` เพื่อกำหนดเส้นทางชื่อโฮสต์ของคุณไปยังพอร์ต
   API ภายในเครื่องของ OmniRoute (ค่าเริ่มต้นคือ 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. กำหนดให้ OmniRoute ใช้การกำหนดค่าดังกล่าว แล้วเริ่มหรือเริ่มอุโมงค์ใหม่:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # ไม่บังคับ — เขียนทับชื่อโฮสต์ที่ OmniRoute รายงาน มิฉะนั้นจะอ่านจาก
   # กฎ ingress แรกของการกำหนดค่า:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   เปิดใช้งานอุโมงค์ด้วยวิธีเดียวกับ quick tunnel (REST / แดชบอร์ด / CLI
   ด้านล่าง) Named tunnel จะไม่ส่ง URL สาธารณะออกมาให้ดึงข้อมูล ดังนั้นระบบจึงตรวจสอบ
   ความพร้อมจากการเชื่อมต่อ edge ที่ลงทะเบียนของ cloudflared และรายงาน `publicUrl`/`apiUrl`
   จาก `CLOUDFLARED_HOSTNAME` (หรือชื่อโฮสต์ ingress แรกของการกำหนดค่า)

### เปิด / ปิดใช้งานผ่าน REST

Endpoint ใช้ body แบบ `{action: "enable" | "disable"}` ไม่ใช่พาธ
`start`/`stop` แยกกัน และจำเป็นต้องมีการยืนยันตัวตนเพื่อการจัดการ (เซสชันผู้ดูแลระบบหรือคีย์ API ของผู้ดูแลระบบ)

```bash
# เปิดใช้งาน
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# สถานะ
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# ปิดใช้งาน
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

หรือผ่านแดชบอร์ด: **การตั้งค่า → อุโมงค์ → Cloudflare**

### ตัวแปรสภาพแวดล้อมที่เลือกใช้ได้

| ตัวแปร                                                | วัตถุประสงค์                                                                                                                                           |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | แทนที่พาธของไบนารี หากตั้งค่าไว้และใช้งานได้ OmniRoute จะใช้ไบนารีดังกล่าวแทนการดาวน์โหลด                                                                         |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | โปรโตคอลการรับส่งข้อมูล (ค่าเริ่มต้นคือ `http2`; รองรับ `quic` และ `auto` ด้วย)                                                                                |
| `CLOUDFLARED_CONFIG`                                 | พาธไปยัง `config.yml` ของ cloudflared ที่จัดการภายในเครื่อง เมื่อตั้งค่าแล้ว OmniRoute จะเรียกใช้ทันเนลแบบ **มีชื่อ/ถาวร** (`tunnel --config <path> run`) แทนทันเนลด่วน |
| `CLOUDFLARED_HOSTNAME`                               | แทนที่ชื่อโฮสต์สาธารณะที่รายงานโดยทันเนลแบบมีชื่อ (เช่น `ai.example.com`) หากไม่ได้ตั้งค่า ระบบจะอ่านจากชื่อโฮสต์ `ingress` รายการแรกในไฟล์กำหนดค่า                        |

## 2. ngrok

`src/lib/ngrokTunnel.ts` ใช้**`@ngrok/ngrok` SDK** (อยู่ระหว่างดำเนินการ ไม่มีกระบวนการย่อย CLI ) โมดูลเนทิฟจะถูกนำเข้าอย่างเกียจคร้านในการเริ่มต้นครั้งแรก ดังนั้นแพลตฟอร์มที่ไม่มีไบนารีที่สร้างไว้ล่วงหน้าจะไม่ทำให้แอปเสียหายเมื่อบูต

### ข้อกำหนดเบื้องต้น

1. สมัครได้ที่ <https://ngrok.com>.
2. คัดลอกโทเค็นการรับรองความถูกต้องของคุณจากแดชบอร์ด ngrok
3. ระบุผ่านทาง:
   - `.env`: `NGROK_AUTHTOKEN=<token>` หรือ
   - แดชบอร์ด:** การตั้งค่า อุโมงค์ → → ngrok** , หรือ
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}` ยอมรับจากเครื่องนี้หรือเครือข่ายท้องถิ่นเท่านั้น (loopback หรือ private LAN ไม่เคยผ่านพร็อกซีย้อนกลับ) แดชบอร์ดระยะไกลเปิดใช้งานช่องสัญญาณด้วย `NGROK_AUTHTOKEN` ของเซิร์ฟเวอร์

หากไม่ได้กำหนดค่าทั้งคู่ สถานะจะส่งคืน `phase: "needs_auth"`

### เปิด / ปิดผ่าน REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

การตอบกลับจะรวมถึง `publicUrl` ที่ได้รับมอบหมายด้วย (เช่น `https://abcd-1234.ngrok-free.app`) โดเมน ภูมิภาค และกฎนโยบายที่กำหนดเองต้องได้รับการกำหนดค่าในแดชบอร์ด ngrok — OmniRoute เองจะส่งต่อเฉพาะเป้าหมายโลคัล URL ไปยัง SDK เท่านั้น

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` จัดระบบระบบ `tailscale` CLI เพื่อแสดงพอร์ต API ในเครื่องผ่านทาง** ช่องทาง** (ทางออกอินเทอร์เน็ตสาธารณะของ Tailscale เพื่อให้บริการ) รองรับวงจรการใช้งานเต็มรูปแบบ: ติดตั้ง, เข้าสู่ระบบ, เริ่มต้น daemon, เปิดใช้งาน, ปิดการใช้งาน

การใช้งานจะเรียกใช้ `tailscale funnel --bg <port>` (โหมดพื้นหลัง) สาธารณะ URL มีรูปร่าง `https://<machine>.<tailnet>.ts.net/`

### ข้อกำหนดเบื้องต้น

1. ติดตั้ง Tailscale (หรือให้ OmniRoute ทำ — ดูจุดสิ้นสุด `install` ด้านล่าง)
2. ลงชื่อเข้าใช้ (`tailscale login` หรือผ่านจุดสิ้นสุด `login` ของ OmniRoute)
3. เปิดใช้งาน Funnel สำหรับ tailnet ของคุณในคอนโซลผู้ดูแลระบบ Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

บน Linux และ macOS daemon (`tailscaled`) ต้องใช้ `sudo` เพื่อควบคุม จุดสิ้นสุด POST ยอมรับฟิลด์ตัวเลือก `sudoPassword` ซึ่งส่งต่อไปยังแคชรหัสผ่าน MITM ของ OmniRoute(`getCachedPassword` / `setCachedPassword`) ตลอดระยะเวลาการโทร Windows ใช้การติดตั้งบริการเริ่มต้นที่ `C:\Program Files\Tailscale\tailscale.exe`

### สิ่งที่เปิดใช้งานและหยุดการเปลี่ยนแปลง

OmniRoute จัดการหนึ่งรายการใน Tailscale: `/` บนพอร์ต 443 โดยชี้ไปที่พอร์ต API ของตัวเอง

**เปิดใช้งาน** จะเปิดรายการนั้น เมื่อพอร์ต 443 ถูกใช้อยู่แล้วโดยรายการ Tailscale อื่น หรือเมื่อรายการปัจจุบันไม่สามารถอ่านได้ มันจะตอบ `409` พร้อมเหตุผลและไม่เปลี่ยนแปลงอะไรเลย

**หยุด** ปิดรายการนั้น จากนั้นอ่านรายการอีกครั้งเพื่อยืนยัน หากไม่สามารถยืนยันได้ ระบบจะตอบกลับ `500` อุโมงค์จะยังคงทำเครื่องหมายว่าเปิดใช้งานอยู่ และคุณสามารถตรวจสอบสถานะได้ด้วย `tailscale funnel status` คำตอบมีอีกสองช่อง:

| สนาม     | ค่า               | ความหมาย                                                      |
| -------- | ---------------- | ------------------------------------------------------------- |
| `funnel` | `closed`         | ช่องทางถูกปิด                                                    |
| `funnel` | `closed_port`    | Funnel ปิดอยู่ และขณะนี้ Funnel ปิดอยู่สำหรับพอร์ต 443 ทั้งหมด            |
| `funnel` | `open_elsewhere` | รายการของ OmniRoute ถูกปิด แต่อีกรายการหนึ่งยังคงเปิดพอร์ต 443 ไว้      |
| `daemon` | `stopped`        | OmniRoute ได้เริ่มต้นแล้ว `tailscaled` และสิ้นสุดลง                   |
| `daemon` | `not_ours`       | OmniRoute ไม่ได้เริ่ม `tailscaled` ดังนั้นมันจึงทำงานต่อไป              |
| `daemon` | `needs_password` | OmniRoute เริ่มต้น `tailscaled` แต่ต้องการ `sudoPassword` เพื่อหยุดมัน |
| `daemon` | `unverified`     | ไม่แน่ใจว่า OmniRoute เริ่มต้น `tailscaled` หรือสิ้นสุดแล้ว              |
| `daemon` | `kept_in_use`    | OmniRoute เริ่มต้น `tailscaled` แต่มีอย่างอื่นให้บริการผ่านมัน            |

บน Windows Tailscale เป็นบริการของทั้งเครื่องและ OmniRoute ไม่เคยหยุดมัน

### จุดสิ้นสุด REST

Tailscale มีพื้นผิวที่สมบูรณ์กว่าแบ็กเอนด์อื่นๆ เนื่องจากการติดตั้ง การเข้าสู่ระบบ daemon และ tunnel เป็นข้อกังวลที่แยกจากกัน

| จุดสิ้นสุด                                | วิธี     | วัตถุประสงค์                                                   |
| ------------------------------------- | ------ | ----------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | สถานะอุโมงค์รวม (`phase`, `tunnelUrl`, `apiUrl` ฯลฯ )         |
| `/api/tunnels/tailscale/check`        | `GET`  | การตรวจสอบระดับล่าง: ติดตั้งแล้ว? เข้าสู่ระบบ? ปีศาจทำงานเหรอ?        |
| `/api/tunnels/tailscale/install`      | `POST` | ติดตั้ง Tailscale (เหตุการณ์ความคืบหน้าที่สตรีมด้วย SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | เริ่ม `tailscaled` บน Linux/macOS                             |
| `/api/tunnels/tailscale/login`        | `POST` | เริ่มต้นขั้นตอนการเข้าสู่ระบบ ส่งคืน `authUrl` เพื่อเปิดในเบราว์เซอร์      |
| `/api/tunnels/tailscale/enable`       | `POST` | เริ่มต้นช่องทางสำหรับพอร์ต API                                    |
| `/api/tunnels/tailscale/disable`      | `POST` | หยุดช่องทาง                                                   |

จุดสิ้นสุด Tailscale ทั้งหมดต้องมีการตรวจสอบสิทธิ์การจัดการ (ดู `routeUtils.ts :: requireTailscaleAuth`)

ตัวอย่างเปิดใช้งาน:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

หากไม่ได้เปิดใช้งาน Funnel ในคอนโซลผู้ดูแลระบบ การตอบสนองจะรวม `funnelNotEnabled: true` บวก `enableUrl` เพื่อเปิดในเบราว์เซอร์

### ตัวเลือก env vars

| ตัวแปร           | วัตถุประสงค์                   |
| --------------- | --------------------------- |
| `TAILSCALE_BIN` | แทนที่เส้นทางไบนารี `tailscale` |

## สรุปจุดสิ้นสุด

| จุดสิ้นสุด                                | วิธี     | ร่างกาย                              | การรับรองความถูกต้อง |
| ------------------------------------- | ------ | ----------------------------------- | ----------------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | การจัดการ          |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | การจัดการ          |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | การจัดการ          |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | การจัดการ          |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | การจัดการ          |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | การจัดการ          |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | การจัดการ          |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | การจัดการ          |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | การจัดการ          |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | การจัดการ          |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | การจัดการ          |

ไม่มีจุดสิ้นสุด `/api/settings/tunnels` ส่วนกลาง — แต่ละแบ็กเอนด์มีความเป็นอิสระ

ngrok `POST` ยอมรับ `authToken` ในร่างกายเฉพาะจาก loopback หรือส่วนตัว LAN; ผู้โทรระยะไกลได้รับ `403` และเปิดใช้งานช่องสัญญาณด้วย `NGROK_AUTHTOKEN` ของเซิร์ฟเวอร์

## ข้อควรพิจารณาเกี่ยวกับ Callback ของ OAuth

เมื่อคุณเปิดให้เข้าถึง OmniRoute ผ่าน Tunnel แดชบอร์ดและขั้นตอน OAuth จะต้อง
สร้าง URL สำหรับ Callback โดยอ้างอิง Hostname **สาธารณะ** ไม่ใช่ `localhost` มิฉะนั้น
ผู้ให้บริการ OAuth จะเปลี่ยนเส้นทางผู้ใช้กลับไปยัง URL ที่เซิร์ฟเวอร์ของผู้ให้บริการไม่สามารถเข้าถึงได้
และการจับมือเชื่อมต่อจะล้มเหลว

การแก้ไขผ่านแดชบอร์ดและการบันทึกการตั้งค่าไม่จำเป็นต้องกำหนด Hostname ของ Tunnel แบบตายตัวใน
`NEXT_PUBLIC_BASE_URL` แดชบอร์ดที่ผ่านการยืนยันตัวตนจะส่งคำขอแบบ Same-origin ที่ไม่ปลอดภัย
พร้อมโทเค็น CSRF ที่ผูกกับเซสชัน ดังนั้น Host ของ Cloudflare Quick Tunnel
แบบชั่วคราวจึงยังสามารถใช้สำหรับการจัดการ UI ตามปกติหลังจากเข้าสู่ระบบแล้วได้

ตั้งค่า:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

แล้วรีสตาร์ต OmniRoute ก่อนเริ่มต้น OAuth สำหรับ Cloudflare Quick
Tunnel แบบชั่วคราว URL จะเปลี่ยนหลังการรีสตาร์ตทุกครั้ง ดังนั้นสำหรับการใช้งาน OAuth
ในระบบ Production ควรเลือกใช้ ngrok พร้อมโดเมนที่จองไว้ หรือ Tailscale Funnel

## สถานะการทำงานและการตรวจสอบ

แดชบอร์ดแสดงสถานะของ Tunnel ภายใต้ **Settings → Tunnels**:

- Backend ที่ทำงานอยู่และ `phase` ปัจจุบัน (`stopped`, `starting`, `running`,
  `needs_auth`, `error`)
- URL สาธารณะปัจจุบันและ URL ของ API ที่คำนวณได้ (`<publicUrl>/v1`)
- URL เป้าหมายภายในเครื่องที่ Tunnel กำลังส่งต่อไป
- ข้อความแสดงข้อผิดพลาดล่าสุด หากมี

สำหรับการตรวจสอบด้วยโปรแกรม ให้ Poll Endpoint `GET` ของแต่ละ Backend สามารถใช้งาน
Backend มากกว่าหนึ่งรายการพร้อมกันได้ โดย OmniRoute จะติดตามแต่ละรายการ
แยกจากกัน

## การแก้ไขปัญหา

### "ไม่พบไบนารี cloudflared"

OmniRoute พยายามติดตั้งอัตโนมัติในการใช้งานครั้งแรก หากการติดตั้งถูกบล็อก (เครือข่ายจำกัด ไม่มีการเข้าถึง GitHub ) ให้ดาวน์โหลด `cloudflared` ด้วยตนเอง
<https://github.com/cloudflare/cloudflared/releases> และตั้งค่า
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: ต้องมีการตรวจสอบสิทธิ์"

`phase: "needs_auth"` หมายความว่าไม่พบ authtoken ตั้ง `NGROK_AUTHTOKEN` ใน `.env` กำหนดค่าผ่านแดชบอร์ด หรือจากเครื่องนี้หรือเครือข่ายท้องถิ่น ให้ส่ง `authToken` ในเนื้อหาที่เปิดใช้งาน POST

### "tailscale: ไม่ได้เปิดใช้งานช่องทาง"

เมื่อการตอบสนองการเปิดใช้งานรวม `funnelNotEnabled: true` Funnel จะถูกปิดใช้งานสำหรับ tailnet ของคุณ เปิด `enableUrl` ที่ส่งคืน (หรือหน้าคุณลักษณะคอนโซลผู้ดูแลระบบ) และสลับช่องทาง

### "พอร์ต 443 ถูกใช้แล้วโดยรายการ Tailscale อื่น"

เรียกใช้ `tailscale serve status` เพื่อดูว่าสิ่งใดใช้พอร์ต 443 ย้ายรายการนั้นไปยังพอร์ตอื่นหรือปิด จากนั้นเปิดใช้งาน Funnel อีกครั้ง

### การเปลี่ยนแปลงของอุโมงค์ URL ทำลาย OAuth

ใช้ ngrok กับโดเมนที่สงวนไว้หรือ Tailscale Funnel (ทั้งแบบเสถียรต่อโหนด) Cloudflare Quick Tunnels เป็นเพียงการออกแบบชั่วคราว และไม่แนะนำสำหรับการเรียกกลับ OAuth ที่มีอายุการใช้งานยาวนาน

### การอนุญาตถูกปฏิเสธใน Linux/macOS สำหรับ Tailscale

`tailscaled` ต้องการรูท จัดเตรียม `sudoPassword` ให้กับจุดสิ้นสุด POST ที่เกี่ยวข้อง หรือรัน daemon ด้วยตัวเอง (`sudo systemctl start tailscaled`)

## ดูเพิ่มเติม

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — พร็อกซีขาออก (1proxy, SOCKS5, HTTP) สำหรับ
  ทราฟฟิกขาออก
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — รายการตัวแปรสภาพแวดล้อมทั้งหมด รวมถึง
  `NEXT_PUBLIC_BASE_URL`
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — ทางเลือกแทนการทำทันเนลสำหรับการโฮสต์
  สาธารณะที่เสถียร
- ซอร์ส: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`
