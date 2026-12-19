# Tunnels Guide (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Haqiqat manbai:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute o'zining mahalliy serverini (`http://localhost:20128`) uchta tunnel orqa tomoni orqali umumiy Internetga chiqarishi mumkin. Bu quyidagilar uchun foydalidir:

- bulutli provayderlardan (Antigravity, Gemini, Cursor)OAuth qayta qo'ng'iroqlari, ular ommaga ochiq URL qayta yo'naltirishga muhtoj.
- VM ishlatmasdan mahalliy namunangizni jamoadoshlaringiz bilan baham ko'ring.
- Mobil, masofaviy yoki tarmoqlararo sinov.

Barcha uchta backend jarayon davomida boshqariladi — OmniRoute starts/stops asosiy ikkilik yoki SDK asboblar panelidan yoki REST API. Teskari proksi yoki tizimni sozlash talab qilinmaydi.

## Bekendlar haqida qisqacha

| Bekend                      | Doimiylik                                                | Narx                            | Sozlash                                                             |
| --------------------------- | -------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Vaqtinchalik (har qayta ishga tushirishda URL o‘zgaradi) | Bepul                           | Talab qilinmaydi — `cloudflared` avtomatik o‘rnatiladi              |
| **ngrok**                   | Pullik tarif yoki doimiy domen sozlanganida barqaror     | Bepul tarif + pullik            | ngrok hisobi + authtoken talab qilinadi                             |
| **Tailscale Funnel**        | Tailnet ichidagi har bir tugun uchun barqaror            | Shaxsiy foydalanish uchun bepul | Tailscale o‘rnatilishi + tizimga kirish + Funnel ACL talab qilinadi |

Amalga oshirishlar `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` va `src/lib/tailscaleTunnel.ts` fayllarida joylashgan.
Har uchalasi `phase`, `running`, `publicUrl`, `apiUrl`, `targetUrl` va
`lastError` maydonlariga ega umumiy shakldagi `status` obyektini qaytaradi, shu
sababli boshqaruv paneli ularni bir xil ko‘rinishda namoyish qilishi mumkin.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` `cloudflared`ni ichki jarayon sifatida ishga
tushiradi. U nomlangan tunnel konfiguratsiyasi taqdim etilgan-etilmaganiga qarab
tanlanadigan ikkita rejimni qo‘llab-quvvatlaydi:

- **Tezkor tunnel (standart).** `cloudflared tunnel --url
http://localhost:<apiPort>` buyrug‘ini ishga tushiradi va tayinlangan
  `*.trycloudflare.com` URL manzilini stdout’dan ajratib oladi. URL manzillar
  vaqtinchalik bo‘lib, har bir qayta ishga tushirishda o‘zgaradi.
- **Nomlangan tunnel (ixtiyoriy).** `CLOUDFLARED_CONFIG` lokal tarzda
  boshqariladigan cloudflared `config.yml` fayliga ishora qilsa, OmniRoute
  `cloudflared tunnel --no-autoupdate --config <path> run` buyrug‘ini ishga
  tushiradi va sizga **barqaror, nomlangan xost nomi** beradi. Konfiguratsiya
  tunnel UUID’si, `credentials-file` va `ingress` marshrutlashini taqdim etadi,
  shu sababli `--url` uzatilmaydi va Zero Trust boshqaruv paneli tokeni talab
  qilinmaydi. `run` hisob ma’lumotlarini konfiguratsiyadagi mutlaq
  `credentials-file` yo‘lidan o‘qiydi — `cert.pem` talab qilinmaydi (u faqat
  tunnelning hayotiy siklini boshqarish uchun ishlatiladi).

Asosiy xatti-harakatlar:

- **Avtomatik o‘rnatish.** Birinchi foydalanishda OmniRoute eng so‘nggi
  `cloudflared` binar faylini rasmiy GitHub relizlaridan yuklab oladi
  (boshqariladigan o‘rnatish `DATA_DIR/cloudflared/` ostida joylashadi).
  Yuklab olingan artefaktning SHA256 qiymati ishga tushirishdan oldin reliz
  manifesti bilan solishtirib tekshiriladi.
- **Jarayonni nazorat qilish.** Boshqaruv paneli sahifa qayta yuklanganidan keyin
  holatni tiklashi uchun cloudflared PID’i va aniqlangan URL
  `quick-tunnel-state.json` fayliga saqlanadi.

### Nomlangan tunnelni sozlash (barqaror xost nomi)

1. cloudflared CLI yordamida lokal boshqariladigan tunnel yarating (bir marta):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Xost nomingizni OmniRoute’ning lokal API portiga (standart qiymat 20128)
   yo‘naltiruvchi `~/.cloudflared/config.yml` faylini yarating:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute’ni konfiguratsiyaga yo‘naltiring va tunnelni (qayta) ishga tushiring:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # ixtiyoriy — OmniRoute xabar qiladigan xost nomini almashtiradi; aks holda
   # konfiguratsiyaning birinchi ingress qoidasidan o‘qiladi:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Tunnelni tezkor tunnel kabi yoqing (quyidagi REST / boshqaruv paneli / CLI
   orqali). Nomlangan tunnel ajratib olish uchun ochiq URL chiqarmaydi, shu
   sababli tayyorlik cloudflared’ning ro‘yxatdan o‘tgan chekka ulanishi orqali
   aniqlanadi, `publicUrl`/`apiUrl` esa `CLOUDFLARED_HOSTNAME` (yoki
   konfiguratsiyadagi birinchi ingress xost nomi) asosida xabar qilinadi.

### REST orqali yoqish / o‘chirish

Endpoint alohida `start`/`stop` yo‘llari o‘rniga
`{action: "enable" | "disable"}` tanasidan foydalanadi. Boshqaruv
autentifikatsiyasi (administrator seansi yoki administrator API kaliti) talab
qilinadi.

```bash
# Yoqish
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Holat
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# O‘chirish
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Yoki boshqaruv paneli orqali: **Settings → Tunnels → Cloudflare**.

### Ixtiyoriy muhit o‘zgaruvchilari

| Oʻzgaruvchi                                          | Maqsadi                                                                                                                                                                                      |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Binar fayl yoʻlini almashtiradi. Agar belgilangan va yaroqli boʻlsa, OmniRoute uni yuklab olish oʻrniga ishlatadi.                                                                           |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transport protokoli (standart qiymat: `http2`; shuningdek, `quic`, `auto`).                                                                                                                  |
| `CLOUDFLARED_CONFIG`                                 | Mahalliy boshqariladigan cloudflared `config.yml` fayliga yoʻl. Belgilanganda, OmniRoute tezkor tunnel oʻrniga **nomlangan/doimiy** tunnelni (`tunnel --config <path> run`) ishga tushiradi. |
| `CLOUDFLARED_HOSTNAME`                               | Nomlangan tunnel xabar qiladigan ochiq host nomini almashtiradi (masalan, `ai.example.com`). Belgilanmagan boʻlsa, konfiguratsiyadagi birinchi `ingress` host nomidan oʻqiladi.              |

## 2. ngrok

`src/lib/ngrokTunnel.ts` dan foydalanadi**`@ngrok/ngrok` SDK** (jarayonda, CLI subprocess yo'q). Mahalliy modul birinchi ishga tushirishda dangasa import qilinadi, shuning uchun oldindan o'rnatilgan ikkiliksiz platformalar yuklashda dasturni buzmaydi.

### Old shartlar

1. <https://ngrok.com> da ro'yxatdan o'ting.
2. Auttokeningizni ngrok boshqaruv panelidan nusxa oling.
3. Buni quyidagi orqali taqdim eting:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, yoki
   - Boshqaruv paneli:** Sozlamalar → Tunnels → ngrok** , yoki
   - REST tanasi (bir martalik): `{"action":"enable","authToken":"<token>"}`, faqat ushbu mashinadan yoki uning mahalliy tarmog'idan qabul qilinadi (loopback yoki shaxsiy LAN, hech qachon teskari proksi orqali emas). Masofaviy boshqaruv paneli serverning `NGROK_AUTHTOKEN` bilan tunnelga kirish imkonini beradi.

Agar ikkalasi ham sozlanmagan bo'lsa, holat `phase: "needs_auth"` qaytaradi.

### REST orqali yoqish / o'chirish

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

Javobda tayinlangan `publicUrl` (masalan, `https://abcd-1234.ngrok-free.app`) mavjud. Maxsus domenlar, hududlar va siyosat qoidalari ngrok asboblar panelida sozlanishi kerak — OmniRoute o‘zi faqat mahalliy maqsad URL SDK ga yo‘naltiradi.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` mahalliy API portini **Funnel** (Tailscale’ning serve uchun ommaviy internetga chiqish vositasi) orqali ochish uchun tizimdagi `tailscale` CLI’ni boshqaradi. U toʻliq hayot siklini qoʻllab-quvvatlaydi: oʻrnatish, tizimga kirish, demonni ishga tushirish, yoqish va oʻchirish.

Amalga oshirish `tailscale funnel --bg <port>` buyrugʻini chaqiradi (fon rejimi). Ommaviy URL `https://<machine>.<tailnet>.ts.net/` shakliga ega.

### Dastlabki talablar

1. Tailscale’ni oʻrnating (yoki buni OmniRoute’ga topshiring — quyidagi `install` endpointiga qarang).
2. Tizimga kiring (`tailscale login` yoki OmniRoute’ning `login` endpointi orqali).
3. Tailscale administrator konsolida tailnet’ingiz uchun Funnel’ni yoqing:
   <https://login.tailscale.com/admin/settings/features>.

Linux va macOS’da demonni (`tailscaled`) boshqarish uchun `sudo` talab qilinadi. POST endpointlari ixtiyoriy `sudoPassword` maydonini qabul qiladi; u soʻrov davomida OmniRoute’ning MITM parol keshiga (`getCachedPassword` / `setCachedPassword`) uzatiladi. Windows `C:\Program Files\Tailscale\tailscale.exe` manzilidagi standart xizmat oʻrnatilishidan foydalanadi.

### REST endpointlari

Oʻrnatish, tizimga kirish, demon va tunnel alohida masalalar boʻlgani sababli, Tailscale boshqa backend’larga qaraganda kengroq imkoniyatlarga ega.

| Endpoint                              | Metod  | Maqsad                                                                            |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Umumlashtirilgan tunnel holati (`phase`, `tunnelUrl`, `apiUrl` va boshqalar)      |
| `/api/tunnels/tailscale/check`        | `GET`  | Quyi darajadagi tekshiruv: oʻrnatilganmi? tizimga kirilganmi? demon ishlayaptimi? |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale’ni oʻrnatish (SSE orqali uzatiladigan jarayon hodisalari) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS’da `tailscaled` ni ishga tushirish                                    |
| `/api/tunnels/tailscale/login`        | `POST` | Kirish jarayonini boshlash; brauzerda ochish uchun `authUrl` qaytaradi            |
| `/api/tunnels/tailscale/enable`       | `POST` | API porti uchun Funnel’ni ishga tushirish                                         |
| `/api/tunnels/tailscale/disable`      | `POST` | Funnel’ni toʻxtatish                                                              |

Barcha Tailscale endpointlari boshqaruv autentifikatsiyasini talab qiladi (`routeUtils.ts ::
requireTailscaleAuth` ga qarang).

Yoqish misoli:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Agar Funnel administrator konsolida yoqilmagan boʻlsa, javob brauzerda ochish uchun `enableUrl` bilan birga `funnelNotEnabled: true` ni oʻz ichiga oladi.

### Ixtiyoriy muhit oʻzgaruvchilari

| Oʻzgaruvchi     | Maqsad                                         |
| --------------- | ---------------------------------------------- |
| `TAILSCALE_BIN` | `tailscale` ikkilik fayli yoʻlini almashtirish |

## Yakuniy nuqta xulosasi

| Yakuniy nuqta                         | Usul   | Tana                                | Avtor     |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | boshqaruv |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | boshqaruv |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | boshqaruv |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | boshqaruv |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | boshqaruv |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | boshqaruv |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | boshqaruv |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | boshqaruv |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | boshqaruv |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | boshqaruv |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | boshqaruv |

Markaziy `/api/settings/tunnels` so'nggi nuqtasi yo'q — har bir backend mustaqildir.

ngrok `POST` tanadagi `authToken` faqat loopback yoki xususiy LAN dan qabul qiladi; masofaviy qo'ng'iroq qiluvchi `403` oladi va serverning `NGROK_AUTHTOKEN` bilan tunnelni faollashtiradi.

## OAuth qayta chaqiruviga oid jihatlar

OmniRouteʼni tunnel orqali ochganingizda, boshqaruv paneli va OAuth jarayonlari
qayta chaqiruv URL manzillarini `localhost` emas, **ommaviy** host nomi asosida
yaratishi kerak. Aks holda, OAuth provayderi foydalanuvchini o‘z serverlari
yetib bora olmaydigan URL manziliga qayta yo‘naltiradi va ulanish jarayoni
muvaffaqiyatsiz tugaydi.

Boshqaruv panelidagi o‘zgartirishlar va sozlamalarni saqlash uchun tunnel host
nomini `NEXT_PUBLIC_BASE_URL` ichida qatʼiy belgilash shart emas.
Autentifikatsiyadan o‘tgan boshqaruv paneli bir xil manbaga tegishli xavfli
so‘rovlarni seansga bog‘langan CSRF tokeni bilan yuboradi, shu sababli tizimga
kirgandan so‘ng vaqtinchalik Cloudflare Quick Tunnel hostlaridan odatiy
interfeys boshqaruvi uchun foydalanish mumkin.

Quyidagini o‘rnating:

```bash
NEXT_PUBLIC_BASE_URL=https://<tunnel-hostingiz>
```

va OAuthʼni boshlashdan oldin OmniRouteʼni qayta ishga tushiring. Vaqtinchalik
Cloudflare Quick Tunnel uchun URL har bir qayta ishga tushirishdan keyin
o‘zgaradi, shuning uchun amaliy muhitda OAuthʼdan foydalanish uchun
rezervlangan domenga ega ngrok yoki Tailscale Funnelʼni afzal ko‘ring.

## Holat va monitoring

Boshqaruv panelida tunnel holati **Settings → Tunnels** bo‘limida ko‘rsatiladi:

- Faol backend(lar) va joriy `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Joriy ommaviy URL va undan hosil qilingan API URL (`<publicUrl>/v1`).
- Tunnel trafikni yo‘naltirayotgan lokal maqsad URL manzili.
- Agar mavjud bo‘lsa, so‘nggi xato xabari.

Dasturiy monitoring uchun har bir backendga tegishli `GET` endpointlarini
muntazam so‘rab turing. Bir vaqtning o‘zida bir nechta backendni ishga
tushirishga ruxsat beriladi; OmniRoute ularning har birini mustaqil kuzatadi.

## Muammolarni bartaraf qilish; nosozliklarni TUZATISH

### "bulutli ikkilik topilmadi"

OmniRoute birinchi foydalanishda avtomatik o'rnatishga harakat qiladi. Agar o'rnatish bloklangan bo'lsa (tarmoq cheklangan, GitHub kirish imkoni yo'q), `cloudflared` qo'lda yuklab oling
<https://github.com/cloudflare/cloudflared/releases> va o'rnating
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: auttoken talab qilinadi"

`phase: "needs_auth"` hech qanday auttoken topilmaganligini bildiradi. `NGROK_AUTHTOKEN` ni `.env`-ga o'rnating, uni asboblar paneli orqali sozlang yoki ushbu mashinadan yoki uning mahalliy tarmog'idan `authToken` yoqish POST korpusiga o'tkazing.

### "tailscale: huni yoqilmagan"

Yoqish javobi `funnelNotEnabled: true` o'z ichiga olgan bo'lsa, tailnet uchun Huni o'chirib qo'yiladi. Qaytarilgan `enableUrl` (yoki administrator konsolining funksiya sahifasini) oching va Hunini yoqing.

### Tunnel URL o'zgarishlar OAuth buziladi

Zaxiralangan domen yoki Tailscale Funnel bilan ngrok foydalaning (har bir tugun uchun ham barqaror). Cloudflare Tez tunnellar dizayni bo'yicha vaqtinchalik va uzoq muddatli OAuth qo'ng'iroqlari uchun tavsiya etilmaydi.

### Tailscale uchun Linux/macOS da ruxsat rad etildi

`tailscaled` ildizga muhtoj. Tegishli POST so'nggi nuqtasiga `sudoPassword` taqdim eting yoki demonni o'zingiz ishga tushiring (`sudo systemctl start tailscaled`).

## Shuningdek qarang

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — chiquvchi trafik uchun tashqi proksi (1proxy, SOCKS5, HTTP).
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` bilan birga muhit o‘zgaruvchilarining to‘liq ro‘yxati.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — barqaror ommaviy xosting uchun tunnellashga muqobil variantlar.
- Manba: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
