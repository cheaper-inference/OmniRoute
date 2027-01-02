# Remote Mode (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Jalankan `omniroute` CLI di laptop Anda sementara OmniRoute sendiri berjalan di tempat lain (a VPS, server rumah, mesin lain di Tailnet Anda). Anda masuk sekali dengan `omniroute connect`, dan sejak saat itu perintah CLI menargetkan server jarak jauh itu — perintah yang sama, keluaran yang sama, baru saja dijalankan terhadap remote. Beberapa hanya dapat bertindak pada mesin yang mereka jalankan: lihat [Perintah yang ada di mesin Anda](#commands-that-stay-on-your-machine).

Tidak ada alat kedua untuk dipasang: mode jarak jauh adalah `omniroute` CLI plus scoped biasa** token akses** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Cara kerjanya

```
laptop Anda                              OmniRoute jarak jauh (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (kata sandi → token)      │
│  konteks: vps      │ ───────────────►  │ membuat token akses dengan    │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ setiap rute manajemen, cakupan │
│ menulis konfigurasi│ ◄───────────────  │ diperiksa sesuai cakupan token│
│ SECARA LOKAL       │                   └───────────────────────────────┘
└────────────────────┘
```

- **Konteks** menyimpan satu server untuk masing-masing konteks (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` mengganti server aktif; `default` bersifat lokal.
- **Token akses** (`oma_live_…`) mengotorisasi perintah manajemen. Token ini
  berbeda dari kunci API inferensi (`sk-…`, digunakan untuk `/v1/chat/completions`).
- Hanya hash SHA-256 dari token yang disimpan di sisi server. Token dalam bentuk teks biasa ditampilkan
  **sekali saja**, saat dibuat.

---

## Menghubungkan

### Dengan kata sandi manajemen (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Aliran kata sandi mencetak an** admin** token secara default (Anda memegang kata sandi, jadi Anda sudah memiliki kendali penuh). Downscope dengan `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opsi: `--port <p>` (jika host tidak memilikinya), `--name <ctx>` (nama konteks), `--scope read|write|admin`. URL penuh dihormati apa adanya: `omniroute connect https://omni.example.com`.

Ketika server mengaktifkan otentikasi dua faktor dasbor (Pengaturan → Keamanan), kata sandi saja ditolak: CLI kemudian meminta kode dari aplikasi pengautentikasi (atau kode pemulihan). Sebarkan terlebih dahulu dengan `--totp <code>` untuk penggunaan non-interaktif.

Alur kata sandi mengikuti kebijakan masuk dasbor. Ketika OIDC adalah satu-satunya jalur masuk, atau login hanya kunci sandi diaktifkan, `omniroute connect` ditolak dengan `403` dengan cara yang sama seperti login kata sandi dasbor; dalam mode hanya kunci sandi, ini masih berfungsi dari host itu sendiri. Gunakan token yang sudah dibuat sebelumnya (bagian selanjutnya).

### Dengan token yang sudah dibuat sebelumnya

Hasilkan token cakupan di dasbor (atau dengan `omniroute tokens create`) dan tempelkan — tanpa perlu kata sandi:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI memvalidasinya melalui `GET /api/cli/whoami` dan menyimpannya sebagai konteks aktif.

---

## Lingkup

Tiga tingkat, hierarki (`admin ⊃ write ⊃ read`):

| Cakupan | Bisa                                                                               |
| ------- | ---------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`          |
| `write` | membaca**+** configure/apply — `setup-codex`, `config set`, kombo                  |
| `admin` | menulis**+** kelola — `tokens` CRUD, tambahkan penyedia, layanan, kebijakan, oauth |

Server menyimpulkan cakupan yang dibutuhkan setiap rute dari metode HTTP (`GET` → baca, mutasi → tulis) ditambah daftar izin admin untuk permukaan sensitif (`/api/cli/tokens`, `/api/providers` dan `/api/provider-nodes` mutasi, `/api/oauth`, `/api/services`, …). Lihat [Otentikasi Manajemen](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Token dengan cakupan yang tidak memadai mendapat `403` dengan pesan yang jelas.

> Rute yang memunculkan proses (`/api/services/*`, `/api/mcp/*`,…) tetap ada** hanya loopback** — token jarak jauh tidak akan pernah bisa menjangkau mereka, apa pun cakupannya.

---

## Perintah yang tetap ada di mesin Anda

Perintah-perintah ini bekerja pada database, file, atau proses mesin yang dijalankannya:

| Memerintah                                                                                                                                                         | Untuk server jarak jauh, gunakan                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` mencapainya untuk node yang kompatibel) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                             |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                                |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                               |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                    |
| `status`                                                                                                                                                           | `health`                                                                       |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | perintah yang sama, di mesin itu                                               |

Saat Anda memberi nama server jarak jauh dengan `--context` atau `--base-url`, server tersebut berhenti, tidak mengubah apa pun, dan mencetak perintah untuk digunakan. Jika hanya berasal dari konteks aktif atau dari lingkungan, `keys add`, `keys list`, `keys remove` dan `providers rotate` juga berhenti; yang lain bertindak berdasarkan mesin Anda dan berkata demikian.

`keys add`, `keys list`, `keys remove`, `providers rotate` dan perintah `combo` beralih ke database mesin Anda hanya jika targetnya adalah server mesin Anda sendiri dan server tersebut tidak aktif. Ketiga perintah `keys` juga melakukannya ketika server tersebut tidak memiliki rute yang dibutuhkan. Server mesin Anda sendiri berarti alamat loopback pada `PORT` (default `20128`), `DASHBOARD_PORT` atau `API_PORT`. Port loopback lainnya mungkin merupakan terowongan ke server jauh, sehingga dihitung sebagai satu. Terowongan di salah satu port mesin Anda tidak dapat dibedakan: tutuplah sebelum Anda menjalankan perintah ini.

Jika Anda mengubah `PORT` setelah menyimpan konteks, konteks `default` mempertahankan port lama dan dihitung sebagai server jarak jauh juga. Simpan konteks dengan port baru dan alihkan ke port tersebut:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Menghubungkan Antigravity pada instalasi jarak jauh

Antigravity menggunakan layar persetujuan firstparty/nativeapp milik Google. Google hanya
merilis kode otorisasi ketika **pengalihan loopback**
(`http://127.0.0.1:<port>/callback`) **dapat dijangkau dari browser yang
menyetujui proses masuk**. Pada instalasi VPS jarak jauh, loopback tersebut berada di
server, bukan di komputer Anda, sehingga layar persetujuan **macet selamanya dan tidak pernah
menghasilkan kode** — mekanisme cadangan standar "tempel URL callback" tidak memiliki apa pun
untuk ditempelkan. (Ini merupakan batasan dari sisi Google: kondisi macet yang sama terjadi pada setiap proxy
yang menggunakan klien desktop Antigravity bawaan, bukan hanya OmniRoute.)

Dasbor mendeteksi hal ini sebelum Anda terjebak: membuka **Providers → Antigravity →
Connect** dari alamat non-localhost akan mengganti pemberitahuan umum "salin URL callback"
dengan dua solusi di bawah ini, masing-masing dengan host dan port Anda yang sudah diisikan.
(Alamat LAN juga termasuk — `192.168.x.x` bukan localhost dalam konteks callback ini.)

Ada dua cara yang didukung untuk menghubungkan Antigravity ke OmniRoute jarak jauh.

### Opsi A — pembantu login lokal (direkomendasikan)

Jalankan OAuth di **komputer Anda sendiri**, tempat `127.0.0.1` dapat dijangkau. Pembantu
berkomunikasi langsung dengan Google, sehingga persetujuan dapat diselesaikan di tempat yang tidak
dapat dilakukan oleh versi dasbor.

**Jika Anda sudah terhubung** (`omniroute connect <host>`), tidak ada yang perlu
disalin — pembantu akan mengirimkan kredensial ke instalasi tersebut untuk Anda:

```bash
# Di mesin LOKAL Anda (memerlukan Node.js + browser):
omniroute connect 192.168.0.15        # sekali — membuat token konteks dengan cakupan admin
npx omniroute login antigravity
#   ↳ membuka persetujuan Google, menangkap callback pada port loopback lokal,
#     menukarkannya, dan mengirim kredensial melalui POST ke konteks aktif:
#
#   Antigravity terhubung di http://192.168.0.15:20128 (koneksi abc123).
#   Tidak ada yang perlu ditempelkan — Anda dapat menutup terminal ini.
```

Pengiriman dilakukan secara otomatis setiap kali konteks aktif mengarah ke mesin lain.
Paksa salah satu perilaku dengan `--push` / `--no-push`, atau arahkan ke konteks tertentu
dengan `--context <name>`.

**Jika mesin Anda tidak dapat menjangkau VPS** (terhalang firewall, tanpa SSH, komputer
terisolasi), pembantu tetap berfungsi — pembantu hanya _memerlukan_ Google. Gunakan `--no-push`,
atau biarkan saja pengiriman gagal: pembantu akan beralih untuk mencetak blob alih-alih membuang
otorisasi yang sudah Anda selesaikan.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Kemudian, di dasbor **jarak jauh**: **Providers → Antigravity → Connect**, lalu tempelkan
blob `omniroute-cred-v1.…` ke kolom **Step 2** (kolom tersebut menerima URL
callback maupun blob kredensial). OmniRoute akan mendekodenya, menjalankan proses onboarding Cloud Code
di sisi server, dan menyimpan koneksi.

> Blob tersebut berisi refresh token — perlakukan seperti kata sandi. Pada jalur pengiriman, blob
> dikirim satu kali melalui koneksi terautentikasi milik konteks Anda; pada jalur penempelan, blob dikirim melalui
> koneksi dasbor Anda. Apa pun jalurnya, blob disimpan dalam keadaan terenkripsi, dan
> pengiriman yang berhasil tidak pernah mencetaknya ke terminal Anda.

Flag: `--no-browser` (mencetak URL alih-alih membukanya secara otomatis), `--port <n>`
(menetapkan port loopback), `--timeout <ms>`, `--push` / `--no-push` (mengesampingkan
pengiriman otomatis), `--context <name>` (menargetkan konteks tertentu).

### Opsi B — tunnel penerusan lokal SSH

Jika Anda memiliki akses SSH ke VPS, teruskan port dasbor agar
callback loopback kembali menuju server melalui tunnel:

```bash
# Di mesin LOKAL Anda:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# lalu buka http://localhost:20128 di browser LOKAL Anda dan hubungkan Antigravity
# seperti biasa — pengalihan 127.0.0.1:20128/callback kini mencapai VPS melalui SSH.
```

Karena Anda mengakses dasbor sebagai `localhost:20128`, persetujuan Google
dapat diselesaikan dan callback dikirimkan ke server melalui tunnel yang sama —
tidak memerlukan blob. Biarkan tunnel tetap terbuka sampai koneksi ditampilkan sebagai aktif.

Tidak seperti penyedia dengan loopback tetap di bawah ini, **satu penerusan sudah cukup** dalam kasus ini:
callback Antigravity menggunakan port dasbor itu sendiri, sehingga tidak ada port kedua
khusus penyedia yang perlu diteruskan.

> Alternatif yang sepenuhnya headless (tanpa pembantu, tanpa tunnel) adalah mengonfigurasi kredensial web Google OAuth **milik Anda sendiri**
>
> - URL dasar publik; lihat variabel lingkungan OAuth
>   penyedia. Kedua opsi di atas tidak memerlukan penyiapan Google tambahan.

---

## Menghubungkan Codex / Grok pada instalasi jarak jauh (penyedia loopback tetap)

Codex, xAI (`xai-oauth`) dan Grok CLI (`grok-cli`) daftarkan a** tetap** loopback `redirect_uri` dengan aplikasi OAuth hulunya. OmniRoute tidak dapat mengubahnya — penyedia selalu mengirimkan browser kembali ke alamat hardcode yang sama:

| Penyedia    | Memperbaiki panggilan balik yang dialihkan oleh penyedia |
| ----------- | -------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                    |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                        |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                        |

`localhost` ada artinya** mesin yang menjalankan browser** , sementara server panggilan balik OmniRoute PKCE mendengarkan di** server** putaran balik. Buka dasbor di alamat LAN seperti `http://192.168.0.15:20128` dan keduanya tidak pernah bertemu: kode otorisasi dikirimkan ke `localhost:1455` laptop Anda sendiri, di mana tidak ada yang mendengarkan, dan penyedia gagal masuk tanpa memunculkan kesalahan.

Dasbor mendeteksi ini sebelum membuka popup dan menampilkan perintah terowongan alih-alih membiarkan login gagal secara diam-diam (#8046).

### Perbaiki — ke depan** keduanya** pelabuhan

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Dibutuhkan dua penerusan, dan hanya satu penerusan yang masih gagal:

- **`20128`** (port dasbor) menjadikan origin true-localhost, yang membuat OmniRoute memulai server panggilan balik PKCE sama sekali — dan LAN origin tidak pernah mencapai cabang itu.
- **`1455`** (port panggilan balik tetap penyedia) adalah tempat browser dikirim kembali; itu harus melakukan terowongan ke loopback server.

Tukar `1455` dengan `56121`/`56122` saat menghubungkan xAI atau Grok CLI, dan `20128` untuk port dasbor Anda yang sebenarnya. Biarkan terowongan tetap terbuka hingga koneksi terlihat aktif.

> **Tidak ada akses SSH ?** Codex dan Grok CLI juga menerima token yang ditempelkan — the** Tempel Kunci API** /** Impor auth.json** tab pada dialog koneksi. Jalur tersebut tidak memiliki panggilan balik loopback, sehingga dapat berfungsi dari sumber mana pun. Codex juga menerima token akses kosong atau blob sesi `~/.codex/auth.json`. Token akses pribadi Codex buram (`at-...`) masuk ke dalam** Token akses** tab. Akun diperiksa sebelum token disimpan. Token memiliki masa pakai yang terbatas dan harus dirotasi, meskipun penerbit tidak menawarkan masa berlaku. Menghapus koneksi lokal tidak mencabut token upstream. Cabut di <https://chatgpt.com/admin/access-tokens>. Ini adalah kompatibilitas dengan kredensial resmi untuk penerapan pribadi tepercaya, bukan dukungan. Halaman token akses khusus saat ini menjelaskan ruang kerja Bisnis dan Perusahaan; dokumen otentikasi Codex generik masih menjelaskan Perusahaan.

---

## Mengelola token

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ mencetak rahasia SEKALI — salin sekarang
omniroute tokens list                 # ditutupi: id, nama, cakupan, prefix, status, kedaluwarsa
omniroute tokens revoke <id|prefix>   # cabut seketika
omniroute tokens scopes               # menjelaskan ketiga cakupan
```

Perintah `tokens` memerlukan kredensial **admin**. Anda juga dapat mengelola token di dashboard di bawah **Settings → Access Tokens** (buat, cabut, salin sekali).

Sebuah token tidak pernah dapat diterbitkan dengan hak akses yang lebih besar daripada yang dimiliki pembuatnya. Token `admin` hanya dapat dibuat oleh operator — sesi dashboard, CLI lokal di server itu sendiri, atau `omniroute connect` dengan kata sandi. Kredensial mesin (token akses `admin`, atau kunci API dengan cakupan `manage`/`admin`) hanya dapat menerbitkan token `write` dan `read`; jika meminta `--scope admin`, mereka mendapat `403`. Menonaktifkan login tidak membuka penerbitan: token akses pada cakupan apa pun adalah kredensial yang diterima rute yang selalu terautentikasi, sehingga panggilan anonim mendapat `401` pada cakupan apa pun.

---

## Mengonfigurasi pengkodean CLI dari katalog jarak jauh

`omniroute configure` membaca** server aktif** katalog model langsung dan menulis konfigurasi** milikmu** mesin.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Pemilih hanya menyimpan model IDs (tidak pernah URLs atau kredensial) di file `model-preferences.json` lokal, yang dicakup berdasarkan konteks dan target CLI. Favorit ditampilkan sebelum pilihan terkini; gunakan `--unfavorite` untuk menghapus model yang dipilih dari daftar context/target itu.

Profil tertulis mereferensikan kunci inferensi dengan env var (`OMNIROUTE_API_KEY`) — rahasianya tidak pernah ditulis ke disk. Untuk pengaturan Codex dasar satu kali (blok `[model_providers.omniroute]` ), lihat [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Meluncurkan CLI terhadap remote (tidak ada konfigurasi tertulis)

`omniroute run <target>` juga menghormati konteks aktif: basis jarak jauh URL dan kredensial konteks dimasukkan ke dalam proses yang dihasilkan saja.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Target: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (sumber tunggal: `bin/cli/cli-manifest.mjs`). Qwen dan Gemini dijalankan dengan rumah terisolasi sementara yang dihapus saat keluar, sehingga peluncuran tidak pernah menyentuh — atau bocor ke — konfigurasi alat pribadi Anda.

### Perintah pengaturan per-CLI

Setiap CLI yang didukung memiliki perintah pengaturan sadar jarak jauh (semuanya mengikuti konteks aktif, atau `--remote <url> --api-key <key>`). Alat memerlukan kunci API, karena token akses bukan untuk model. Perintah untuk menyimpan kunci dalam pengaturan alat mengambil perintah pertama yang ada: `--api-key`, kunci API disimpan dalam konteks, `OMNIROUTE_API_KEY`.

| CLI         | Memerintah                 | Apa yang ditulisnya                                                                                                                                                                     |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profil `~/.codex/<name>.config.toml` (per model)                                                                                                                                        |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per model)                                                                                                                                   |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — penyedia yang kompatibel dengan `omniroute` openai dengan setiap model katalog (jalankan `opencode -m omniroute/<model>`)                          |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` ( mode CLI ) + mencetak pengaturan ekstensi Kode VS untuk ditempel (kompatibel dengan OpenAI, Base URL** tanpa** `/v1`)                      |
| Kode Kilo   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kode `kilocode.*` pengaturan — Kompatibel dengan OpenAI, Basis URL** dengan** `/v1`                                                          |
| Melanjutkan | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** dengan** `/v1`, kunci melalui `${{ secrets.OMNIROUTE_API_KEY }}`                             |
| Cursor      | `omniroute setup-cursor`   | mencetak langkah-langkah dalam aplikasi (Pengaturan → Model → Override OpenAI Base URL** dengan** `/v1` + kunci + model). Cursor config hanya berupa panel obrolan SQLite — buram       |
| Kode Roo    | `omniroute setup-roo`      | menulis Roo import JSON (`~/.omniroute/roo-settings.json`) + set `roo-cline.autoImportSettingsPath` + mencetak langkah-langkah UI (kompatibel dengan OpenAI, Base URL** dengan** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — penyedia `openai-compat`, `base_url`** dengan** `/v1`, kunci melalui `$OMNIROUTE_API_KEY`                                                                |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** dengan** `/v1`, kunci dibaca oleh Zed dari `$OMNIROUTE_API_KEY` (tidak pernah ditulis)       |
| Angsa       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** tanpa** `/v1` + `GOOSE_MODEL`) + env resep                                                                     |
| Pembantu    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** tanpa** `/v1` + `model: openai/<id>`) resep + env (`aider --message --yes`)                                                                    |
| Kode Qwen   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` entri + `OMNIROUTE_API_KEY` di `~/.qwen/.env`                                                                                        |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode juga memiliki yang lebih kaya** plugin** integrasi: `omniroute setup opencode` (sekarang sadar jarak jauh melalui `--remote`) menginstal `@omniroute/opencode-plugin`. `setup-opencode` adalah alternatif ringan yang kompatibel dengan openai. Kunci API direferensikan melalui `{env:OMNIROUTE_API_KEY}` — tidak pernah ditulis ke disk.
>
> Di OpenCode v2, gunakan `@omniroute/opencode-plugin-v2` sebagai gantinya: katalog yang sama, kontrak pemuat berbeda. Ia membaca kunci dari penyimpanan kredensial OpenCode sendiri ketika integrasi terhubung, sehingga gateway jarak jauh tidak memerlukan kunci di `opencode.json` sama sekali.

---

## Mengelola konteks (beralih antar server)

A** konteks** adalah server tersimpan (baseUrl + credential + scope). `omniroute connect` membuatnya dan mengaktifkannya; sejak saat itu perintah menargetkannya. Kelola dan beralih di antara keduanya dengan `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Ganti server** perintah — mengikuti konteks aktif, kecuali [yang ada di mesin Anda](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Pilih server dari satu perintah** tanpa beralih. `--context` memberi nama server yang disimpan, `--base-url` mengambil alamat apa pun, dan `--api-key` adalah kunci untuk mengirim. Mereka bekerja sebelum dan sesudah perintah:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Urutannya adalah: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, konteks aktif. `launch`, `launch-codex`, `fcc-claude` dan perintah `setup-*` tidak membaca `OMNIROUTE_BASE_URL`. Dalam perintah yang juga memiliki `--port`, `--base-url` dan `--context` menang atasnya.
- Kredensial suatu konteks hanya diberikan kepada server konteks tersebut.
- Nilai kosong dan konteks yang tidak disimpan adalah kesalahan, dan tidak ada permintaan yang dikirim.
- Perintah yang mengirimkan perubahan ke server lain, atau meminta Anda mengonfirmasinya, terlebih dahulu mencetak alamat di stderr: `Server: https://staging.example.com:20128`. `--quiet` menyembunyikannya.
- Beberapa perintah menggunakan salah satu dari nama ini untuk sesuatu yang lain. Setelah `nodes add`, `--base-url` adalah alamat node; setelah `cost`, `--api-key` hanya menampilkan kunci dengan nama atau id itu. Sebelum perintah, keduanya masih memilih server dan kuncinya.

**Tambahkan konteks secara manual** (bukan `connect`), periksa, atau ganti nama:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Hapus konteks** — meminta konfirmasi; berikan `--yes` untuk melewatinya (diperlukan untuk skrip/shell non-interaktif, yang jika tidak akan ditolak dengan aman):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) tidak dapat dihapus. Menghapus konteks aktif kembali ke `default`. Tip: menghapus konteks hanya menghilangkan** lokal** kredensial yang disimpan — mencabut token di server dengan `omniroute tokens revoke <id>` untuk benar-benar mematikan akses.

**Ekspor / impor** konteks (misalnya untuk memindahkannya antar mesin). Ekspor menghilangkan kredensial secara default, termasuk kredensial yang disimpan oleh file fallback. Gunakan `--include-secrets` secara eksplisit ketika cadangan kredensial portabel diperlukan:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` menyelesaikan referensi gantungan kunci sebelum mengekspor dan gagal jika kredensial yang direferensikan tidak dapat dibaca. `--no-secrets` selalu diutamakan. File ekspor ditulis secara atom dengan mode `0600`. Perlakukan ekspor yang mengandung rahasia secara eksplisit sebagai materi rahasia. Pada sistem tanpa kepala tanpa gantungan kunci OS yang dapat digunakan, CLI kembali ke `config.json` dengan mode `0600` dan mencetak peringatan satu kali; ekspor default tetap disunting dalam mode ini.

---

## Pemeriksaan menyeluruh cepat

Siklus hidup yang dapat disalin-tempel untuk memverifikasi penyiapan jarak jauh dari awal — hubungkan, buat
token dengan cakupan tertentu, teruskan perintah, beralih kembali, lalu bongkar penyiapan. Ganti
`192.168.0.15` dengan host/IP server Anda (Tailscale, LAN, atau URL publik
`https://…`).

```bash
# 1. Hubungkan (kata sandi → token admin, disimpan sebagai konteks yang menjadi aktif)
omniroute connect 192.168.0.15                 # atau: --key oma_live_xxxx  (tanpa kata sandi)
omniroute contexts current                     # menampilkan server jarak jauh + cakupan

# 2. Gunakan — perintah pengelolaan kini dijalankan terhadap server jarak jauh
omniroute tokens create --name laptop --scope read   # buat token dengan cakupan lebih sempit
omniroute tokens list                                 # daftar tersamarkan, dari server jarak jauh

# 3. Beralih bolak-balik
omniroute contexts use default                 # → lokal
omniroute contexts use 192-168-0-15            # → jarak jauh lagi (nama dari `contexts list`)

# 4. Bongkar penyiapan. CATATAN: `contexts remove` hanya menghapus kredensial LOKAL —
#    perintah ini TIDAK mencabut token di server. Cabut terlebih dahulu di sisi server jika Anda
#    ingin benar-benar memutus akses.
omniroute tokens revoke <id|prefix>            # memutus akses di server
omniroute contexts remove 192-168-0-15 --yes   # hapus konteks lokal (meskipun aktif → kembali ke default), tanpa konfirmasi
```

> `--yes` membuat `contexts remove` bersifat noninteraktif (diperlukan dalam skrip/CI; tanpa
> opsi ini, shell noninteraktif akan menolak secara aman alih-alih menunggu tanpa batas). Menghapus konteks
> **aktif** akan otomatis kembali ke `default`.

---

## Catatan keamanan

- Teks polos token hanya ditampilkan sekali; hanya hash SHA-256 yang disimpan (sama seperti kunci API).
- `omniroute connect` menggunakan kembali penguncian akibat percobaan login berulang + pencatatan audit.
- Utamakan HTTPS atau Tailnet untuk transportasi; host tanpa skema secara default menggunakan `http://`
  demi kemudahan LAN/Tailscale — berikan URL `https://…` lengkap untuk TLS.
- File konteks lokal yang direkomendasikan adalah `~/.omniroute/config.json` (`chmod 600`)
  yang hanya berisi `credentialRef`; token itu sendiri disimpan di keychain OS
  (`keytar`) dan tidak pernah dicetak dalam log. Instalasi headless tanpa
  keychain native yang berfungsi menggunakan file `0600` yang sama sebagai fallback eksplisit dan
  menampilkan peringatan satu kali. Gunakan `omniroute contexts migrate --yes` setelah memasang
  backend keychain.

---

## Endpoint API (referensi)

| Method | Route                 | Auth                | Scope                             |
| ------ | --------------------- | ------------------- | --------------------------------- |
| POST   | `/api/cli/connect`    | password; 2FA if on | — (publik, dilindungi kata sandi) |
| GET    | `/api/cli/whoami`     | access token        | read                              |
| GET    | `/api/cli/tokens`     | access token        | admin                             |
| POST   | `/api/cli/tokens`     | access token        | admin                             |
| DELETE | `/api/cli/tokens/:id` | access token        | admin                             |

Lihat [openapi.yaml](../openapi.yaml) untuk skema lengkap.
