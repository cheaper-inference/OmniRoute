# Tunnels Guide (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Sumber kebenaran:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute dapat mengekspos server lokalnya (`http://localhost:20128`) ke internet publik melalui tiga terowongan backend. Ini berguna untuk:

- panggilan balik OAuth dari penyedia cloud (Antigravity, Gemini, Cursor) yang memerlukan pengalihan yang dapat dijangkau secara publik URL.
- Berbagi instance lokal Anda dengan rekan satu tim tanpa menerapkan VM.
- Pengujian seluler, jarak jauh, atau lintas jaringan.

Ketiga backend dikelola dalam proses — OmniRoute starts/stops biner yang mendasarinya atau SDK dari dasbor atau REST API. Tidak diperlukan pengaturan proxy terbalik atau sistem.

## Ringkasan backend

| Backend                     | Persistensi                                                  | Biaya                           | Penyiapan                                                  |
| --------------------------- | ------------------------------------------------------------ | ------------------------------- | ---------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Sementara (URL berubah setiap kali dimulai ulang)            | Gratis                          | Tanpa penyiapan — menginstal `cloudflared` secara otomatis |
| **ngrok**                   | Stabil selama paket berbayar atau domain tetap dikonfigurasi | Tingkat gratis + berbayar       | Memerlukan akun ngrok + authtoken                          |
| **Tailscale Funnel**        | Stabil per node dalam tailnet Anda                           | Gratis untuk penggunaan pribadi | Memerlukan instalasi Tailscale + login + ACL Funnel        |

Implementasinya berada di `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, dan `src/lib/tailscaleTunnel.ts`. Ketiganya mengembalikan
objek `status` dengan bentuk yang sama dan memiliki bidang `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl`, dan `lastError`, sehingga dasbor dapat merendernya secara seragam.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` menjalankan `cloudflared` sebagai proses anak. Ini mendukung
dua mode, yang dipilih berdasarkan apakah konfigurasi named tunnel disediakan:

- **Quick tunnel (default).** Menjalankan `cloudflared tunnel --url
http://localhost:<apiPort>` dan mengurai URL `*.trycloudflare.com` yang ditetapkan
  dari stdout. URL bersifat sementara dan berubah setiap kali dimulai ulang.
- **Named tunnel (opsional).** Ketika `CLOUDFLARED_CONFIG` menunjuk ke
  `config.yml` cloudflared yang dikelola secara lokal, OmniRoute menjalankan `cloudflared tunnel --no-autoupdate
--config <path> run`, sehingga Anda mendapatkan **hostname bernama yang stabil**. Konfigurasi
  menyediakan UUID tunnel, `credentials-file`, dan perutean `ingress`, sehingga
  `--url` tidak diteruskan dan token dasbor Zero Trust tidak diperlukan. `run` membaca
  kredensial dari path absolut `credentials-file` dalam konfigurasi — `cert.pem` tidak
  diperlukan (berkas tersebut hanya digunakan untuk pengelolaan siklus hidup tunnel).

Perilaku utama:

- **Instalasi otomatis.** Saat pertama kali digunakan, OmniRoute mengunduh biner
  `cloudflared` terbaru dari rilis GitHub resmi (instalasi terkelola berada di bawah
  `DATA_DIR/cloudflared/`). SHA256 aset yang diunduh diverifikasi terhadap manifes
  rilis sebelum dieksekusi.
- **Supervisi proses.** PID cloudflared dan URL yang telah ditentukan disimpan ke
  `quick-tunnel-state.json` sehingga dasbor dapat melanjutkan status setelah dimuat ulang.

### Penyiapan named tunnel (hostname stabil)

1. Buat tunnel yang dikelola secara lokal dengan CLI cloudflared (satu kali):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Buat `~/.cloudflared/config.yml` yang merutekan hostname Anda ke port API lokal
   OmniRoute (default 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Arahkan OmniRoute ke konfigurasi tersebut dan mulai (ulang) tunnel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # opsional — mengganti hostname yang dilaporkan OmniRoute; jika tidak, dibaca dari
   # aturan ingress pertama dalam konfigurasi:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Aktifkan tunnel dengan cara yang sama seperti quick tunnel (REST / dasbor / CLI
   di bawah). Named tunnel tidak memancarkan URL publik untuk diekstrak, sehingga kesiapan
   dideteksi dari koneksi edge cloudflared yang telah terdaftar, dan `publicUrl`/`apiUrl`
   dilaporkan dari `CLOUDFLARED_HOSTNAME` (atau hostname ingress pertama dalam konfigurasi).

### Mengaktifkan / menonaktifkan melalui REST

Endpoint menggunakan isi `{action: "enable" | "disable"}`, bukan path
`start`/`stop` yang terpisah. Autentikasi pengelolaan (sesi admin atau kunci API admin)
diperlukan.

```bash
# Aktifkan
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Nonaktifkan
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Atau melalui dasbor: **Settings → Tunnels → Cloudflare**.

### Variabel lingkungan opsional

| Variabel                                             | Tujuan                                                                                                                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | Menimpa path biner. Jika ditetapkan dan valid, OmniRoute akan menggunakannya alih-alih mengunduhnya.                                                                                 |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protokol transportasi (default `http2`; juga mendukung `quic`, `auto`).                                                                                                              |
| `CLOUDFLARED_CONFIG`                                 | Path ke `config.yml` cloudflared yang dikelola secara lokal. Jika ditetapkan, OmniRoute menjalankan tunnel **bernama/persisten** (`tunnel --config <path> run`), bukan tunnel cepat. |
| `CLOUDFLARED_HOSTNAME`                               | Menimpa hostname publik yang dilaporkan oleh tunnel bernama (misalnya, `ai.example.com`). Jika tidak ditetapkan, nilainya dibaca dari hostname `ingress` pertama pada konfigurasi.   |

## 2. ngrok

`src/lib/ngrokTunnel.ts` menggunakan**`@ngrok/ngrok` SDK** (dalam proses, tidak ada subproses CLI ). Modul asli diimpor dengan lambat pada permulaan pertama sehingga platform tanpa biner bawaan tidak merusak aplikasi saat boot.

### Prasyarat

1. Daftar di <https://ngrok.com>.
2. Salin token asli Anda dari dasbor ngrok.
3. Berikan melalui:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, atau
   - Dasbor:** Pengaturan → Terowongan → ngrok** , atau
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, hanya diterima dari mesin ini atau jaringan lokalnya (loopback atau private LAN, tidak pernah melalui proxy terbalik). Dasbor jarak jauh mengaktifkan terowongan dengan `NGROK_AUTHTOKEN` server.

Jika tidak ada yang dikonfigurasi, status akan kembali `phase: "needs_auth"`.

### Aktifkan / nonaktifkan melalui REST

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

Responsnya mencakup `publicUrl` yang ditugaskan (misalnya `https://abcd-1234.ngrok-free.app`). Domain khusus, wilayah, dan aturan kebijakan harus dikonfigurasi di dasbor ngrok — OmniRoute sendiri hanya meneruskan target lokal URL ke SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` mengatur sistem `tailscale` CLI untuk mengekspos port API lokal melalui** Corong** ( jalan keluar internet publik Tailscale untuk dilayani). Ini mendukung siklus hidup penuh: instal, login, mulai daemon, aktifkan, nonaktifkan.

Implementasinya memanggil `tailscale funnel --bg <port>` (mode latar belakang). URL publik memiliki bentuk `https://<machine>.<tailnet>.ts.net/`.

### Prasyarat

1. Instal Tailscale (atau biarkan OmniRoute melakukannya — lihat titik akhir `install` di bawah).
2. Masuk (`tailscale login` atau melalui titik akhir `login` OmniRoute).
3. Aktifkan Corong untuk tailnet Anda di konsol admin Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Pada Linux dan macOS daemon (`tailscaled`) memerlukan `sudo` untuk mengontrol. Titik akhir POST menerima bidang `sudoPassword` opsional yang diteruskan ke `getCachedPassword` kata sandi OmniRoute( MITM / `setCachedPassword`) selama durasi panggilan. Windows menggunakan instalasi layanan default di `C:\Program Files\Tailscale\tailscale.exe`.

### Apa yang Mengaktifkan dan Menghentikan perubahan

OmniRoute mengelola satu entri di Tailscale: `/` pada port 443, menunjuk ke port API sendiri.

**Memungkinkan** membuka entri itu. Ketika port 443 sudah digunakan oleh entri Tailscale lain, atau ketika entri saat ini tidak dapat dibaca, ia menjawab `409` dengan alasannya dan tidak mengubah apa pun.

**Berhenti** menutup entri itu, lalu membaca entri itu lagi untuk mengonfirmasinya. Jika hal tersebut tidak dapat dikonfirmasi, ia menjawab `500`, terowongan tetap ditandai sebagai diaktifkan, dan Anda dapat memeriksa statusnya dengan `tailscale funnel status`. Jawabannya memiliki dua bidang lagi:

| Bidang   | Nilai            | Arti                                                                                    |
| -------- | ---------------- | --------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Corong ditutup                                                                          |
| `funnel` | `closed_port`    | Corong ditutup, dan Corong kini nonaktif untuk seluruh port 443                         |
| `funnel` | `open_elsewhere` | Entri OmniRoute ditutup, tetapi entri lainnya membiarkan port 443 tetap terbuka         |
| `daemon` | `stopped`        | OmniRoute telah memulai `tailscaled`, dan itu berakhir                                  |
| `daemon` | `not_ours`       | OmniRoute tidak memulai `tailscaled`, jadi tetap berjalan                               |
| `daemon` | `needs_password` | OmniRoute memulai `tailscaled`, tetapi membutuhkan `sudoPassword` untuk menghentikannya |
| `daemon` | `unverified`     | Tidak pasti apakah OmniRoute dimulai `tailscaled`, atau berakhir                        |
| `daemon` | `kept_in_use`    | OmniRoute memulai `tailscaled`, tetapi sesuatu yang lain disajikan melaluinya           |

Di Windows, Tailscale adalah layanan seluruh mesin dan OmniRoute tidak pernah menghentikannya.

### titik akhir REST

Tailscale memiliki permukaan yang lebih kaya dibandingkan backend lainnya karena instalasi, login, daemon, dan terowongan merupakan urusan yang terpisah.

| Titik akhir                           | Metode | Tujuan                                                                 |
| ------------------------------------- | ------ | ---------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Status terowongan gabungan (`phase`, `tunnelUrl`, `apiUrl`, dll.)      |
| `/api/tunnels/tailscale/check`        | `GET`  | Pemeriksaan tingkat bawah: terpasang? masuk? daemon berjalan?          |
| `/api/tunnels/tailscale/install`      | `POST` | Instal Tailscale (peristiwa kemajuan yang dialirkan SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Mulai `tailscaled` di Linux/macOS                                      |
| `/api/tunnels/tailscale/login`        | `POST` | Mulai alur login; mengembalikan `authUrl` untuk dibuka di browser      |
| `/api/tunnels/tailscale/enable`       | `POST` | Mulai Corong untuk port API                                            |
| `/api/tunnels/tailscale/disable`      | `POST` | Hentikan Corong                                                        |

Semua titik akhir Tailscale memerlukan autentikasi manajemen (lihat `routeUtils.ts :: requireTailscaleAuth`).

Contoh mengaktifkan:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Jika Corong tidak diaktifkan di konsol Admin, responsnya mencakup `funnelNotEnabled: true` ditambah `enableUrl` untuk dibuka di browser.

### Variabel env opsional

| Variabel        | Tujuan                        |
| --------------- | ----------------------------- |
| `TAILSCALE_BIN` | Ganti jalur biner `tailscale` |

## Ringkasan titik akhir

| Titik akhir                           | Metode | Tubuh                               | Penulis     |
| ------------------------------------- | ------ | ----------------------------------- | ----------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | pengelolaan |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | pengelolaan |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | pengelolaan |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | pengelolaan |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | pengelolaan |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | pengelolaan |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | pengelolaan |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | pengelolaan |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | pengelolaan |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | pengelolaan |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | pengelolaan |

Tidak ada titik akhir `/api/settings/tunnels` pusat — setiap backend bersifat independen.

ngrok `POST` menerima `authToken` di badan hanya dari loopback atau LAN pribadi; penelepon jarak jauh mendapat `403` dan mengaktifkan terowongan dengan `NGROK_AUTHTOKEN` server.

## Pertimbangan callback OAuth

Saat Anda mengekspos OmniRoute melalui tunnel, dashboard dan alur OAuth harus
membuat URL callback berdasarkan nama host **publik**, bukan `localhost`. Jika
tidak, penyedia OAuth akan mengarahkan pengguna kembali ke URL yang tidak dapat
dijangkau oleh servernya sehingga proses handshake gagal.

Pengeditan dashboard dan penyimpanan pengaturan tidak mengharuskan nama host tunnel
ditetapkan secara permanen dalam `NEXT_PUBLIC_BASE_URL`. Dashboard yang telah
diautentikasi mengirim permintaan unsafe dari origin yang sama dengan token CSRF
yang terikat pada sesi, sehingga host Cloudflare Quick Tunnel yang temporer tetap
dapat digunakan untuk pengelolaan UI normal setelah login.

Tetapkan:

```bash
NEXT_PUBLIC_BASE_URL=https://<host-tunnel-Anda>
```

lalu mulai ulang OmniRoute sebelum memulai OAuth. Untuk Cloudflare Quick Tunnel
yang temporer, URL berubah setelah setiap kali dimulai ulang. Oleh karena itu,
untuk penggunaan OAuth produksi, sebaiknya gunakan ngrok dengan domain yang
dicadangkan atau Tailscale Funnel.

## Kesehatan dan pemantauan

Dashboard menampilkan status tunnel di **Pengaturan → Tunnel**:

- Backend aktif dan `phase` saat ini (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- URL publik saat ini dan URL API yang diturunkan (`<publicUrl>/v1`).
- URL target lokal yang menjadi tujuan penerusan tunnel.
- Pesan kesalahan terakhir, jika ada.

Untuk pemantauan terprogram, lakukan polling pada endpoint `GET` masing-masing
backend. Menjalankan lebih dari satu backend secara bersamaan diperbolehkan;
OmniRoute akan melacak masing-masing secara independen.

## Pemecahan masalah

### "biner cloudflared tidak ditemukan"

OmniRoute mencoba menginstal otomatis pada penggunaan pertama. Jika instalasi diblokir (jaringan terbatas, tidak ada akses GitHub ), unduh `cloudflared` secara manual dari
<https://github.com/cloudflare/cloudflared/releases> dan atur
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: diperlukan autentikasi"

`phase: "needs_auth"` berarti tidak ada token asli yang ditemukan. Setel `NGROK_AUTHTOKEN` di `.env`, konfigurasikan melalui dasbor, atau, dari mesin ini atau jaringan lokalnya, teruskan `authToken` di isi aktifkan POST.

### "skala ekor: corong tidak diaktifkan"

Jika respons pengaktifan menyertakan `funnelNotEnabled: true`, Corong dinonaktifkan untuk tailnet Anda. Buka `enableUrl` yang dikembalikan (atau halaman fitur konsol admin) dan aktifkan Corong.

### "Port 443 sudah digunakan oleh entri Tailscale lain"

Jalankan `tailscale serve status` untuk melihat apa yang menggunakan port 443. Pindahkan entri tersebut ke port lain atau matikan, lalu aktifkan kembali Corong.

### Perubahan terowongan URL merusak OAuth

Gunakan ngrok dengan domain yang dicadangkan atau Tailscale Funnel (keduanya stabil per node). Cloudflare Quick Tunnels bersifat sementara dan tidak direkomendasikan untuk callback OAuth yang berumur panjang.

### Izin ditolak di Linux/macOS untuk Tailscale

`tailscaled` membutuhkan root. Berikan `sudoPassword` ke titik akhir POST yang relevan, atau jalankan daemon sendiri (`sudo systemctl start tailscaled`).

## Lihat juga

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proksi keluar (1proxy, SOCKS5, HTTP) untuk
  lalu lintas keluar.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — daftar lengkap variabel lingkungan termasuk
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternatif selain tunneling untuk hosting
  publik yang stabil.
- Sumber: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
