# Tunnels Guide (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Sumber kebenaran:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute boleh mendedahkan pelayan setempatnya (`http://localhost:20128`) kepada internet awam melalui tiga hujung belakang terowong. Ini berguna untuk:

- panggilan balik OAuth daripada pembekal awan (Antigravity, Gemini, Cursor) yang memerlukan URL ubah hala yang boleh dicapai secara umum.
- Berkongsi contoh tempatan anda dengan rakan sepasukan tanpa menggunakan VM.
- Ujian mudah alih, jauh atau merentas rangkaian.

Ketiga-tiga hujung belakang diuruskan dalam proses — OmniRoute starts/stops binari asas atau SDK daripada papan pemuka atau REST API. Tiada persediaan proksi terbalik atau sistemd diperlukan.

## Ringkasan bahagian belakang

| Bahagian belakang           | Kegigihan                                                        | Kos                             | Persediaan                                               |
| --------------------------- | ---------------------------------------------------------------- | ------------------------------- | -------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Sementara (URL berubah setiap kali dimulakan semula)             | Percuma                         | Tiada — memasang `cloudflared` secara automatik          |
| **ngrok**                   | Stabil apabila pelan berbayar atau domain tetap dikonfigurasikan | Peringkat percuma + berbayar    | Memerlukan akaun ngrok + authtoken                       |
| **Tailscale Funnel**        | Stabil bagi setiap nod dalam tailnet anda                        | Percuma untuk kegunaan peribadi | Memerlukan pemasangan Tailscale + log masuk + ACL Funnel |

Pelaksanaannya terletak dalam `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` dan `src/lib/tailscaleTunnel.ts`. Ketiga-tiganya
mengembalikan objek `status` dengan bentuk yang sama serta medan `phase`,
`running`, `publicUrl`, `apiUrl`, `targetUrl` dan `lastError`, supaya papan
pemuka boleh memaparkannya secara seragam.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` menjalankan `cloudflared` sebagai proses anak. Ia
menyokong dua mod, yang dipilih berdasarkan sama ada konfigurasi terowong bernama
disediakan:

- **Terowong pantas (lalai).** Menjalankan `cloudflared tunnel --url
http://localhost:<apiPort>` dan menghuraikan URL `*.trycloudflare.com` yang
  diperuntukkan daripada stdout. URL bersifat sementara dan berubah pada setiap
  permulaan semula.
- **Terowong bernama (pilihan).** Apabila `CLOUDFLARED_CONFIG` menunjuk kepada
  `config.yml` cloudflared yang diurus secara setempat, OmniRoute menjalankan
  `cloudflared tunnel --no-autoupdate --config <path> run`, yang memberikan anda
  **nama hos stabil yang dinamakan**. Konfigurasi tersebut membekalkan UUID
  terowong, `credentials-file` dan penghalaan `ingress`, jadi tiada `--url`
  dihantar dan tiada token papan pemuka Zero Trust diperlukan. `run` membaca
  bukti kelayakan daripada laluan mutlak `credentials-file` dalam konfigurasi —
  `cert.pem` tidak diperlukan (ia hanya digunakan untuk pengurusan kitar hayat
  terowong).

Tingkah laku utama:

- **Pemasangan automatik.** Pada penggunaan pertama, OmniRoute memuat turun
  binari `cloudflared` terkini daripada keluaran GitHub rasmi (pemasangan terurus
  terletak di bawah `DATA_DIR/cloudflared/`). SHA256 bagi aset yang dimuat turun
  disahkan menggunakan manifes keluaran sebelum pelaksanaan.
- **Penyeliaan proses.** PID cloudflared dan URL yang telah dikenal pasti
  disimpan dalam `quick-tunnel-state.json` supaya papan pemuka boleh menyambung
  semula status merentas muat semula.

### Persediaan terowong bernama (nama hos stabil)

1. Cipta terowong yang diurus secara setempat menggunakan CLI cloudflared
   (sekali sahaja):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Tulis `~/.cloudflared/config.yml` yang menghalakan nama hos anda ke port API
   setempat OmniRoute (lalai 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Halakan OmniRoute kepada konfigurasi tersebut dan mulakan (semula) terowong:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # pilihan — menggantikan nama hos yang dilaporkan oleh OmniRoute; jika tidak, dibaca daripada
   # peraturan ingress pertama dalam konfigurasi:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Dayakan terowong dengan cara yang sama seperti terowong pantas (REST / papan
   pemuka / CLI di bawah). Terowong bernama tidak memancarkan URL awam untuk
   diekstrak, jadi kesediaan dikesan daripada sambungan pinggir cloudflared yang
   telah didaftarkan, dan `publicUrl`/`apiUrl` dilaporkan daripada
   `CLOUDFLARED_HOSTNAME` (atau nama hos ingress pertama dalam konfigurasi).

### Dayakan / nyahdayakan melalui REST

Titik akhir menggunakan isi `{action: "enable" | "disable"}`, bukannya laluan
`start`/`stop` yang berasingan. Pengesahan pengurusan (sesi pentadbir atau kunci
API pentadbir) diperlukan.

```bash
# Dayakan
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Nyahdayakan
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Atau melalui papan pemuka: **Tetapan → Terowong → Cloudflare**.

### Pemboleh ubah persekitaran pilihan

| Pemboleh ubah                                        | Tujuan                                                                                                                                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | Mengatasi laluan binari. Jika ditetapkan dan sah, OmniRoute menggunakannya dan bukannya memuat turun.                                                                                                  |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protokol pengangkutan (lalai `http2`; turut menyokong `quic`, `auto`).                                                                                                                                 |
| `CLOUDFLARED_CONFIG`                                 | Laluan ke `config.yml` cloudflared yang diurus secara setempat. Apabila ditetapkan, OmniRoute menjalankan terowong **bernama/berterusan** (`tunnel --config <path> run`) dan bukannya terowong pantas. |
| `CLOUDFLARED_HOSTNAME`                               | Mengatasi nama hos awam yang dilaporkan bagi terowong bernama (cth. `ai.example.com`). Apabila tidak ditetapkan, nama hos dibaca daripada `ingress` pertama dalam konfigurasi.                         |

## 2. ngrok

`src/lib/ngrokTunnel.ts` menggunakan**`@ngrok/ngrok` SDK** (dalam proses, tiada subproses CLI ). Modul asli diimport secara malas pada permulaan pertama supaya platform tanpa binari prabina tidak memecahkan apl semasa but.

### Prasyarat

1. Daftar di <https://ngrok.com>.
2. Salin authtoken anda dari papan pemuka ngrok.
3. Sediakannya sama ada melalui:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, atau
   - Papan pemuka:** Tetapan → Terowong → ngrok** , atau
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, diterima hanya daripada mesin ini atau rangkaian setempatnya (loopback atau private LAN, tidak sekali-kali melalui proksi terbalik). Papan pemuka jauh membolehkan terowong dengan `NGROK_AUTHTOKEN` pelayan.

Jika kedua-duanya tidak dikonfigurasikan, status mengembalikan `phase: "needs_auth"`.

### Dayakan / lumpuhkan melalui REST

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

Respons termasuk `publicUrl` yang diberikan (cth `https://abcd-1234.ngrok-free.app`). Domain tersuai, wilayah dan peraturan dasar mesti dikonfigurasikan dalam papan pemuka ngrok — OmniRoute itu sendiri hanya memajukan URL sasaran setempat ke SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` mengatur sistem `tailscale` CLI untuk mendedahkan port API tempatan melalui** corong** ( laluan keluar internet awam Tailscale untuk dilayan). Ia menyokong kitaran hayat penuh: pasang, log masuk, mula daemon, dayakan, lumpuhkan.

Pelaksanaan menggunakan `tailscale funnel --bg <port>` (mod latar belakang). URL awam mempunyai bentuk `https://<machine>.<tailnet>.ts.net/`.

### Prasyarat

1. Pasang Tailscale (atau biarkan OmniRoute melakukannya — lihat titik akhir `install` di bawah).
2. Log masuk (`tailscale login` atau melalui titik akhir `login` OmniRoute).
3. Dayakan Corong untuk tailnet anda dalam konsol pentadbir Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Pada Linux dan macOS daemon (`tailscaled`) memerlukan `sudo` untuk mengawal. Titik akhir POST menerima medan `sudoPassword` pilihan yang dimajukan ke cache kata laluan MITM OmniRoute(`getCachedPassword` / `setCachedPassword`) untuk tempoh panggilan. Windows menggunakan pemasangan perkhidmatan lalai di `C:\Program Files\Tailscale\tailscale.exe`.

### Perkara yang Dayakan dan Hentikan berubah

OmniRoute menguruskan satu entri dalam Tailscale: `/` pada port 443, menunjuk ke port API sendiri.

**Dayakan** membuka entri itu. Apabila port 443 sudah digunakan oleh entri Tailscale lain, atau apabila entri semasa tidak boleh dibaca, ia menjawab `409` dengan alasan dan tidak mengubah apa-apa.

**Berhenti** menutup entri itu, kemudian membaca entri sekali lagi untuk mengesahkannya. Jika itu tidak dapat disahkan, ia menjawab `500`, terowong kekal ditandakan sebagai didayakan dan anda boleh menyemak keadaan dengan `tailscale funnel status`. Jawapannya mempunyai dua lagi medan:

| Padang   | Nilai            | Maknanya                                                                                 |
| -------- | ---------------- | ---------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Corong ditutup                                                                           |
| `funnel` | `closed_port`    | Corong ditutup dan Corong kini dimatikan untuk keseluruhan port 443                      |
| `funnel` | `open_elsewhere` | Kemasukan OmniRoute ditutup, tetapi satu lagi mengekalkan port 443 terbuka               |
| `daemon` | `stopped`        | OmniRoute telah memulakan `tailscaled`, dan ia berakhir                                  |
| `daemon` | `not_ours`       | OmniRoute tidak memulakan `tailscaled`, jadi ia terus berjalan                           |
| `daemon` | `needs_password` | OmniRoute memulakan `tailscaled`, tetapi memerlukan `sudoPassword` untuk menghentikannya |
| `daemon` | `unverified`     | Tidak pasti bahawa OmniRoute memulakan `tailscaled`, atau ia berakhir                    |
| `daemon` | `kept_in_use`    | OmniRoute memulakan `tailscaled`, tetapi sesuatu yang lain disampaikan melaluinya        |

Pada Windows, Tailscale ialah perkhidmatan seluruh mesin dan OmniRoute tidak pernah menghentikannya.

### titik akhir REST

Tailscale mempunyai permukaan yang lebih kaya daripada bahagian belakang yang lain kerana pemasangan, log masuk, daemon dan terowong adalah kebimbangan yang berasingan.

| Titik akhir                           | Kaedah | Tujuan                                                                              |
| ------------------------------------- | ------ | ----------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Status terowong teragregat (`phase`, `tunnelUrl`, `apiUrl`, dsb.)                   |
| `/api/tunnels/tailscale/check`        | `GET`  | Semakan peringkat bawah: dipasang? log masuk? daemon berlari?                       |
| `/api/tunnels/tailscale/install`      | `POST` | Pasang Tailscale (peristiwa kemajuan strim SSE) — Linux/macOS                       |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Mulakan `tailscaled` pada Linux/macOS                                               |
| `/api/tunnels/tailscale/login`        | `POST` | Mulakan aliran log masuk; mengembalikan `authUrl` untuk dibuka dalam penyemak imbas |
| `/api/tunnels/tailscale/enable`       | `POST` | Mulakan Corong untuk port API                                                       |
| `/api/tunnels/tailscale/disable`      | `POST` | Hentikan Corong                                                                     |

Semua titik akhir Tailscale memerlukan pengesahan pengurusan (lihat `routeUtils.ts :: requireTailscaleAuth`).

Contoh membolehkan:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Jika Corong tidak didayakan dalam konsol pentadbir, respons termasuk `funnelNotEnabled: true` ditambah `enableUrl` untuk dibuka dalam penyemak imbas.

### Pilihan env vars

| Pembolehubah    | Tujuan                              |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | Mengatasi laluan binari `tailscale` |

## Ringkasan titik akhir

| Titik akhir                           | Kaedah | Badan                               | Pengesahan |
| ------------------------------------- | ------ | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | pengurusan |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | pengurusan |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | pengurusan |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | pengurusan |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | pengurusan |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | pengurusan |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | pengurusan |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | pengurusan |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | pengurusan |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | pengurusan |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | pengurusan |

Tiada titik akhir `/api/settings/tunnels` pusat — setiap hujung belakang adalah bebas.

ngrok `POST` menerima `authToken` dalam badan hanya dari loopback atau LAN persendirian; pemanggil jauh mendapat `403` dan mendayakan terowong dengan `NGROK_AUTHTOKEN` pelayan.

## Pertimbangan panggil balik OAuth

Apabila anda mendedahkan OmniRoute melalui terowong, papan pemuka dan aliran OAuth mesti
membina URL panggil balik menggunakan nama hos **awam**, bukan `localhost`. Jika tidak,
penyedia OAuth akan mengubah hala pengguna kembali ke URL yang tidak dapat dicapai oleh pelayannya,
dan jabat tangan akan gagal.

Pengeditan papan pemuka dan penyimpanan tetapan tidak memerlukan nama hos terowong ditetapkan dalam
`NEXT_PUBLIC_BASE_URL`. Papan pemuka yang disahkan menghantar permintaan tidak selamat
sama-asal dengan token CSRF yang terikat pada sesi, jadi hos Cloudflare Quick Tunnel
sementara masih boleh digunakan untuk pengurusan UI biasa selepas log masuk.

Tetapkan:

```bash
NEXT_PUBLIC_BASE_URL=https://<hos-terowong-anda>
```

dan mulakan semula OmniRoute sebelum memulakan OAuth. Untuk Cloudflare Quick
Tunnel sementara, URL berubah selepas setiap mula semula, jadi utamakan ngrok dengan domain
yang dikhaskan atau Tailscale Funnel untuk penggunaan OAuth dalam pengeluaran.

## Kesihatan dan pemantauan

Papan pemuka memaparkan keadaan terowong di bawah **Tetapan → Terowong**:

- Bahagian belakang yang aktif dan `phase` semasa (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- URL awam semasa dan URL API yang diterbitkan (`<publicUrl>/v1`).
- URL sasaran setempat yang menerima pemajuan daripada terowong.
- Mesej ralat terakhir, jika ada.

Untuk pemantauan secara pengaturcaraan, tinjau endpoint `GET` bagi setiap bahagian belakang. Menjalankan lebih
daripada satu bahagian belakang secara serentak dibenarkan; OmniRoute akan menjejaki setiap satunya
secara bebas.

## Menyelesaikan masalah

### "perduaan berawan tidak ditemui"

OmniRoute cuba memasang automatik pada penggunaan pertama. Jika pemasangan disekat (rangkaian terhad, tiada akses GitHub ), muat turun `cloudflared` secara manual daripada
<https://github.com/cloudflare/cloudflared/releases> dan tetapkan
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken diperlukan"

`phase: "needs_auth"` bermakna tiada autoken ditemui. Tetapkan `NGROK_AUTHTOKEN` dalam `.env`, konfigurasikannya melalui papan pemuka atau, daripada mesin ini atau rangkaian setempatnya, lulus `authToken` dalam badan POST dayakan.

### "skala ekor: corong tidak didayakan"

Apabila respons dayakan termasuk `funnelNotEnabled: true`, Corong dilumpuhkan untuk tailnet anda. Buka `enableUrl` yang dikembalikan (atau halaman ciri konsol pentadbir) dan hidupkan Corong.

### "Port 443 sudah digunakan oleh kemasukan Tailscale yang lain"

Jalankan `tailscale serve status` untuk melihat perkara yang menggunakan port 443. Alihkan entri itu ke port lain atau matikannya, kemudian dayakan Corong itu semula.

### Terowong URL berubah pecah OAuth

Gunakan ngrok dengan domain terpelihara atau Tailscale Funnel (kedua-duanya stabil per nod). Terowong Pantas Cloudflare bersifat sementara mengikut reka bentuk dan tidak disyorkan untuk panggilan balik OAuth yang berpanjangan.

### Kebenaran dinafikan pada Linux/macOS untuk Tailscale

`tailscaled` perlukan root. Sediakan `sudoPassword` ke titik akhir POST yang berkaitan, atau jalankan daemon sendiri (`sudo systemctl start tailscaled`).

## Lihat juga

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proksi keluar (1proxy, SOCKS5, HTTP) untuk
  trafik keluar.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — senarai penuh pemboleh ubah persekitaran termasuk
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternatif kepada penerowongan untuk pengehosan
  awam yang stabil.
- Sumber: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
