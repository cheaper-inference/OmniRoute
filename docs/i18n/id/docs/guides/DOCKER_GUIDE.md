# 🐳 Docker Guide — OmniRoute (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Referensi lengkap deployment Docker. Untuk memulai dengan cepat, lihat [bagian Docker di README](../README.md#-docker).

## Daftar isi

- [Jalankan Cepat](#quick-run)
- [Dengan File Lingkungan](#with-environment-file)
- [Docker Menulis](#docker-compose)
- [Profil yang Tersedia](#available-profiles)
- [Pengerasan wadah](#container-hardening)
- [Mengonfigurasi alat host CLI saat OmniRoute berjalan di Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis sespan](#redis-sidecar)
- [Qdrant sespan](#qdrant-sidecar)
- [Komposisi Produksi](#production-compose)
- [Tahapan Dockerfile](#dockerfile-stages)
- [Variabel Lingkungan Kritis](#critical-environment-variables)
- [Docker Menulis dengan Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Terowongan Cepat](#cloudflare-quick-tunnel)
- [Tag Gambar](#image-tags)
- [Pembaruan dasbor di Docker](#dashboard-updates-in-docker)
- [Ketersediaan: SQLite default adalah replika tunggal](#availability-default-sqlite-is-single-replica)
- [kesalahan regional Gemini di dalam Docker](#gemini-regional-errors-inside-docker)
- [Catatan Penting](#important-notes)

---

## Lari Cepat

> **Self-host dalam satu perintah?** Lihat [Panduan Host Mandiri](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (gambar yang dipublikasikan + Redis, hanya loopback, tanpa pilihan profil). Quick Run di bawah ini adalah jalur kontainer tunggal untuk pengguna yang sudah menjalankan Redis di tempat lain.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Dengan File Lingkungan

```bash
# Copy and edit .env first
cp .env.example .env

docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  --env-file .env \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Docker Compose

```bash
# Profil dasar (tanpa alat CLI)
docker compose --profile base up -d

# Profil CLI (Claude Code, Codex, dan OpenClaw sudah disertakan)
docker compose --profile cli up -d

# Profil host (utamanya untuk Linux; memasang binary CLI host dalam mode hanya-baca)
docker compose --profile host up -d

# Profil web (Chromium/Playwright untuk penyedia sesi web)
docker compose --profile web up -d

# Gabungkan CLI + sidecar CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## Profil yang Tersedia

OmniRoute menyediakan profil Compose untuk bentuk deployment utama. Pilih profil yang sesuai dengan environment Anda.

| Profil          | Layanan          | Kapan digunakan                                                                                                                                           | Perintah                                     |
| --------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (bawaan) | `omniroute-base` | Server headless / runtime minimal, tanpa CLI penyedia yang disertakan                                                                                     | `docker compose --profile base up -d`        |
| `cli`           | `omniroute-cli`  | Alur kerja agentik yang memanggil `omniroute providers/setup/doctor` dan CLI yang disertakan (Codex, Claude Code, Droid, OpenClaw)                        | `docker compose --profile cli up -d`         |
| `host`          | `omniroute-host` | Host Linux yang menginginkan akses seperti `network_mode` ke CLI host dengan memasang `~/.local/bin`, `~/.codex`, `~/.claude`, dll. dalam mode hanya-baca | `docker compose --profile host up -d`        |
| `cliproxyapi`   | `cliproxyapi`    | Jalankan sidecar [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) pada port `8317` untuk melakukan proxy CLI upstream                          | `docker compose --profile cliproxyapi up -d` |
| `web`           | `omniroute-web`  | Penyedia sesi web yang memerlukan browser: `gemini-web`, `claude-web`, `claude-turnstile` (membangun `runner-web`, termasuk Chromium)                     | `docker compose --profile web up -d`         |

> Beberapa profil dapat digabungkan: `docker compose --profile cli --profile cliproxyapi up -d`.

## Pengerasan wadah

Layanan aplikasi `base`, `web`, `cli`, dan `host` di `docker-compose.yml` menggunakan `cap_drop: [ALL]` dan opsi keamanan `no-new-privileges:true`. Gambar dijalankan sebagai pengguna non-root `node` dan mendengarkan pada port tinggi, sehingga tidak memerlukan kemampuan Linux. Opsi keamanan mencegah proses mendapatkan hak istimewa melalui binari setuid.

Hanya profil `cli` yang memasang soket Docker untuk pembaruan otomatis. Lihat [Escape hatch: konfigurasikan CLIs milik container](#escape-hatch-configure-the-containers-own-clis-use-sparingly) untuk mengetahui implikasi keamanannya.

Sistem file root tetap dapat ditulis secara default. Profil `cli` menulis konfigurasi dan cache CLI di direktori home container, profil `web` menyimpan status sesi Chromium, dan runtime Next.js dapat menulis cache di luar `/app/data`.

Untuk mencoba sistem file root read-only dengan profil `base`, simpan ini sebagai `docker-compose.override.yml` di sebelah `docker-compose.yml`. Compose membaca override secara otomatis.

```yaml
services:
  omniroute-base:
    read_only: true
    tmpfs:
      - /tmp
```

```bash
docker compose --profile base up -d
```

Mount `/app/data` yang ada tetap dapat ditulisi. Uji beban kerja Anda sebelum menggunakan penggantian ini dalam produksi, karena beban kerja tersebut mungkin perlu menulis ke jalur lain.

## Mengonfigurasi alat host CLI saat OmniRoute berjalan di Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` dan dasbor** Simpan konfigurasi** tombol semua tulis file seperti `~/.codex/*.config.toml`. Jalur tersebut hanya berarti sesuatu pada mesin tempat CLI sebenarnya berjalan. Jalankan mereka di dalam wadah dan tulisannya mendarat di rumah wadah itu sendiri (`/home/node` — gambar berjalan `USER node`), di mana tidak ada host CLI yang akan membacanya dan dibuang saat wadah dibuat ulang.

OmniRoute mendeteksi ini dan menolak penulisan dengan instruksi alih-alih melaporkan keberhasilan yang tidak dapat Anda gunakan: CLI keluar `2`, dan API menjawab `422` dengan `containerEphemeralTarget: true`.

### Direkomendasikan: jalankan CLI di host, OmniRoute di Docker

Wadahnya menyajikan API; CLI mengonfigurasi alat host Anda.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Ini adalah pilihan yang tepat ketika Codex, Claude Code, Cursor atau sejenisnya dijalankan di laptop Anda — yang merupakan pengaturan biasa.

### Alternatif: ikat-pasang direktori konfigurasi host (profil `host` )

Jika Anda ingin container itu sendiri menulis konfigurasi host Anda, pasang direktori dan arahkan `CLI_CONFIG_HOME` ke root mount. Profil `host` sudah melakukan ini:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Bind mount inilah yang membuat jalur tersebut dapat dipercaya: OmniRoute membaca `/proc/self/mountinfo` dan mengizinkan penulisan ke jalur yang dipasang (dan ke direktori yang anaknya dipasang, yang persis seperti bentuk `/host-home` di atas) sambil tetap menolak jalur yang tidak dipasang.

### Escape hatch: konfigurasikan CLIs milik container (gunakan dengan hemat)

Ketika CLIs benar-benar berada di dalam wadah (profil `cli` ), penulisannya disengaja. Berikan `--allow-container-write` ke perintah `setup-*` apa pun, atau setel `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` untuk server. Penulisan dilanjutkan dengan peringatan bahwa ia tidak akan bertahan dalam wadah.

> **Peringatan keamanan profil — `cli` + `docker.sock` mount.** Profil `cli` mengikat `/var/run/docker.sock` sehingga pembaru otomatis dalam wadah dapat membuat ulang tumpukan dari daemon host (`src/lib/system/autoUpdate.ts` memeriksa soket tersebut dan melewati jalur Docker jika tidak ada). Soket itu adalah** batas kepercayaan host-root** : apa pun yang dapat menjangkaunya akan menggerakkan daemon host Docker sebagai root — yang dapat membuat, memeriksa, menghentikan, dan menghapus kontainer apa pun di host. Implikasi:
>
> 1. **Jangan pernah memaparkan port profil `cli` ke jaringan.** Publikasikan di `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — profil `cli` yang dapat dijangkau LAN mengubah RCE tingkat dasbor apa pun menjadi kompromi host penuh. 2.** Jangan ikat direktori host tambahan apa pun ke profil `cli`.** Soket Docker ditambah mount selanjutnya memberikan read/write penuh pada sistem file dan konfigurasi host Anda. Jika Anda memerlukan alat untuk melihat proyek, jalankan secara lokal dengan biner CLI — jangan pasang ke wadah `cli`.
>
> Jika Anda tidak memerlukan pembaruan otomatis dalam wadah, biarkan profil `cli` nonaktif (`COMPOSE_PROFILES=core,redis` atau lebih pendek). Profil lainnya tidak memasang soket Docker.
>
> Lihat `docs/security/MITM-TPROXY-DECRYPT.md` (git; tidak dikompilasi menjadi `/docs`) untuk model ancaman terkait MITM, dan `docs/security/SUPPLY_CHAIN.md` untuk rantai asal biner `codex`/`claude-code`/`droid`/`openclaw`.

## Sidecar Redis

OmniRoute mengandalkan Redis untuk mendukung pembatas laju terdistribusi dan cache bersama. Layanan `redis` **selalu didefinisikan** dalam `docker-compose.yml` (tidak memiliki pembatas profil) dan dimulai bersama profil lainnya.

| Detail                | Nilai                                   |
| --------------------- | --------------------------------------- |
| Image                 | `redis:7-alpine`                        |
| Nama container        | `omniroute-redis`                       |
| Port internal         | `6379`                                  |
| Port host (override)  | `REDIS_PORT` (default `6379`)           |
| Bind host (override)  | `REDIS_BIND_HOST` (default `127.0.0.1`) |
| Volume                | `omniroute-redis-data` → `/data`        |
| Pemeriksaan kesehatan | `redis-cli ping` (interval 10 detik)    |

Variabel lingkungan terkait:

- `REDIS_URL` — string koneksi yang diinjeksikan ke aplikasi (`redis://redis:6379` secara default).
- `REDIS_PORT` — pemetaan port sisi host untuk container Redis.
- `REDIS_BIND_HOST` — antarmuka host tempat port dipublikasikan. Default-nya adalah `127.0.0.1`.

> **Mengapa menggunakan loopback secara default:** sidecar berjalan tanpa `requirepass`, dan
> container aplikasi mengaksesnya melalui jaringan compose (`redis:6379`) — port yang dipublikasikan
> hanya disediakan untuk alat sisi host (`redis-cli`, `npm run dev` lokal). Mempublikasikannya pada
> `0.0.0.0` akan mengekspos Redis tanpa autentikasi ke setiap host di LAN Anda. Jika Anda menetapkan
> `REDIS_BIND_HOST=0.0.0.0`, tambahkan juga `--requirepass` ke `command:` layanan.

**Menonaktifkan Redis** tidak direkomendasikan (pembatas laju akan beralih ke fallback dalam memori dengan kemampuan yang lebih terbatas). Jika harus, hapus/beri komentar pada blok layanan `redis:` dalam `docker-compose.yml` atau skalakan menjadi nol:

```bash
docker compose up -d --scale redis=0
```

## Qdrant sespan

Profil `memory` menjalankan Qdrant sebagai penyimpanan vektor opsional. Lihat [Sistem memori](../frameworks/MEMORY.md) untuk mengetahui kapan menggunakannya.

Instalasi baru tidak memerlukan langkah tambahan: `docker compose --profile memory up -d` membuat volume kosong.

### Meningkatkan volume Qdrant yang ada

Qdrant tidak mendukung melewatkan versi minor pada satu node: setiap permulaan memigrasikan penyimpanan dari minor sebelumnya. Memulai gambar saat ini pada volume yang lebih lama dapat berhenti saat startup dengan `Failed to read segment state`. Langkahkan volume `omniroute-qdrant-data` melalui patch terbaru setiap minor sebelum Anda memulai file penulisan baru.

1. Hentikan sidecar dan simpan salinan volume di direktori saat ini:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Mulai setiap versi satu kali, secara berurutan. Perulangan berhenti pada versi pertama yang tidak dimulai atau belum siap:

   ```bash
   for version in v1.17.1 v1.18.3 v1.19.2 v1.20.4; do
     if ! docker run -d --name qdrant-upgrade -p 127.0.0.1:6333:6333 \
       -v omniroute-qdrant-data:/qdrant/storage "docker.io/qdrant/qdrant:$version"; then
       echo "Qdrant $version did not start. Free port 6333 and remove any leftover qdrant-upgrade container."
       break
     fi
     if ! timeout 300 bash -c 'until curl -fs -o /dev/null http://127.0.0.1:6333/readyz; do sleep 2; done'; then
       docker logs --tail 50 qdrant-upgrade
       echo "Qdrant $version did not become ready"
       break
     fi
     docker stop qdrant-upgrade && docker rm qdrant-upgrade
   done
   ```

3. Mulai sespan lagi: `docker compose --profile memory up -d`.

Lewati versi yang sudah dijalankan oleh volume Anda. OmniRoute v3.8.55 dan sebelumnya dikirimkan Qdrant v1.12.4, dan v3.8.56 dikirimkan v1.17.1; loop dimulai pada v1.17.1 karena membuka penyimpanan yang ditulis oleh v1.12.4.

Jika suatu langkah gagal, keluarkan wadah `qdrant-upgrade` dan pulihkan `qdrant-storage.tgz` ke dalam volume sebelum Anda mencoba lagi. OmniRoute tetap bekerja sementara itu: pengambilan kembali ke penyimpanan lokal ketika Qdrant tidak dapat dijangkau.

## Komposisi Produksi

Untuk snapshot produksi terisolasi yang berjalan bersama dev, gunakan `docker-compose.prod.yml`.

| Detil                 | Nilai                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------- |
| Mengajukan            | `docker-compose.prod.yml`                                                                    |
| Port dasbor bawaan    | `PROD_DASHBOARD_PORT=20130` (dipetakan ke internal `${DASHBOARD_PORT:-20128}`)               |
| Pelabuhan API bawaan  | `PROD_API_PORT=20131`                                                                        |
| Gambar                | `omniroute:prod` (dibangun dari target `runner-cli` )                                        |
| wadah Redis           | `omniroute-redis-prod` (`redis:8.8.6`, volume `redis-prod-data` khusus)                      |
| Volume datanya        | `omniroute-prod-data` (dinamai, bertahan selama pembangunan kembali)                         |
| Pemeriksaan kesehatan | `node healthcheck.mjs` + `redis-cli ping`, dengan `depends_on` berpagar pada kesehatan Redis |

Cara menggunakan:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Tumpukan prod berjalan secara paralel dengan penulisan dev (nama kontainer, port, dan volume yang berbeda), sehingga Anda dapat terus melakukan iterasi secara lokal sementara produksi tetap berjalan.

## Tahapan Dockerfile

Repositori mengirimkan Dockerfile multi-tahap (`Dockerfile`). Empat tahap dipaparkan; pilih `target` yang tepat untuk kasus penggunaan Anda.

| Panggung      | Gambar dasar          | Tujuan                                                                                                                                                                                                                                                                                      |
| ------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Menginstal deps (`npm ci --legacy-peer-deps`) dan menjalankan `npm run build` (Turbopack secara default — lihat sumber daya waktu pembuatan di bawah)                                                                                                                                       |
| `runner-base` | `node:26-trixie-slim` | Waktu proses produksi dengan keluaran mandiri Next.js.** Tidak ada penyedia CLIs yang dibundel.**                                                                                                                                                                                           |
| `runner-cli`  | `runner-base`         | Menambahkan `git`, `docker.io`, `docker-compose` dan global CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Pilih ini untuk alur kerja agenik.**                                                                                                                 |
| `runner-web`  | `runner-base`         | Menambahkan Playwright + browser Chromium (`--with-deps`) untuk penyedia sesi web: `gemini-web`, `claude-web`, `claude-turnstile`.** Pilih ini saat Anda menggunakan penyedia tersebut** — gambar biasa gagal pada waktu permintaan tanpanya (lihat catatan `-web` di bawah Saluran Rilis). |

Bangun target tertentu secara manual:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Varian hardened (DHI).

`Dockerfile.hardened` adalah gambar keikutsertaan untuk penerapan khusus proxy. Ini menyalin aplikasi OmniRoute dari gambar `runner-base` ke dalam runtime Node Docker Hardened Images (DHI) yang disematkan dan dijalankan sebagai UID/GID `1000:1000`. Varian ini belum memiliki tag yang dipublikasikan. Bangun secara lokal setelah masuk ke `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Runtime dikirimkan tanpa penyedia shell, npm, libsecret, atau paket CLIs. Fitur yang meluncurkan CLIs tersebut, menginstal layanan tertanam melalui npm, membaca gantungan kunci Linux melalui libsecret, atau menjalankan perintah melalui `sh` tidak tersedia. Bangun kembali dan terapkan ulang dari host untuk memperbarui gambar. Dasbor tidak dapat memperbaruinya pada tempatnya. Gambar melompati `check-permissions.sh`, sehingga tidak memperingatkan tentang volume data yang tidak dapat ditulis atau menerapkan perubahan jalur dasar waktu proses.

### Sumber daya waktu pembangunan

Tiga argumen build mengontrol biaya tahap `builder`. Itu hanya waktu pembuatan — `OMNIROUTE_MEMORY_MB` (di bawah) adalah kenop waktu proses yang terpisah.

| Bangun argumen              | Bawaan | Memengaruhi                                                                                               |
| --------------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0` dibangun dengan webpack: memori puncak lebih rendah, lebih lambat. `1` ikut serta Turbopack.          |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | Langit-langit tumpukan V8 (`--max-old-space-size`) untuk `next build` yang dihasilkan.                    |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | Memberi makan `CIRCLE_NODE_TOTAL`; Selanjutnya turunkan `workers = N - 1` untuk pengumpulan data halaman. |

`OMNIROUTE_BUILD_WORKERS` adalah orang yang membesarkan pembangun besar dan orang yang dicurigai ketika bangunan yang dibatasi mati** setelah** `✓ Compiled successfully`. Setiap pekerja data laman mempunyai prosesnya sendiri, begitu pula induk `next build` itu sendiri; reproduksi VPS langsung (masalah #7518) mengukur puncak setiap proses RSS pada ~ 4.5 GB independen dari flag `NODE_OPTIONS` heap (Turbopack dikompilasi dalam memori native/Rust di luar heap V8). Default `2` (→ 1 pekerja, total 2 proses) berukuran untuk 16 GB / 4 vCPU yang dihosting GitHub yang digunakan oleh pipa publikasi. Di `8` (→ 7 pekerja) pelari tersebut kehabisan memori dan buildkit gagal dalam langkah `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 pekerja) masih tidak cocok setelah RSS per proses diukur secara langsung, bukan disimpulkan. `tests/unit/docker-build-memory-budget.test.ts` melakukan aritmatika terhadap angka yang diukur dan gagal jika salah satu kenop melebihi pelari.

Turbopack dikompilasi dalam memori Rust asli yang hidup** di luar** tumpukan V8, jadi `OMNIROUTE_BUILD_MEMORY_MB` tidak mengikatnya. Pada host dengan plafon memori, build kemudian SIGKILLed oleh OOM killer tanpa teks kesalahan sama sekali — build tersebut berhenti di tengah-tengah `Creating an optimized production build`, yang terbaca seperti hang, bukan kehabisan memori. Itulah sebabnya `Dockerfile` defaultnya adalah webpack (`OMNIROUTE_USE_TURBOPACK=0`), tidak seperti `npm run dev` / `npm run build`, di mana Turbopack adalah kode defaultnya: `docker build .` kosong tanpa argumen build (yang dijalankan oleh Railway dan host sekali klik lainnya) tidak boleh mati secara diam-diam di pembuat yang dibatasi memori. Gambar yang dipublikasikan sudah melewati `OMNIROUTE_USE_TURBOPACK=0` secara eksplisit di `docker-publish.yml`. Pada pembuat yang memiliki banyak RAM, pilihlah Turbopack untuk pembuatan yang lebih cepat:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` diaktifkan, jadi `next build` menjalankan induknya** Dan** proses pekerja dan masing-masing menghormati `OMNIROUTE_BUILD_MEMORY_MB` secara terpisah. Ukuran plafon kontainer di atas kira-kira dua kali lipat nilainya, tidak hanya sekali.

Diukur pada pohon ini (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundel    | Langit-langit kontainer | Hasil                                      |
| --------- | ----------------------- | ------------------------------------------ |
| Turbopack | 8 GiB / 16 GiB          | OOM-terbunuh di keduanya, secara diam-diam |
| paket web | 8 GiB                   | membangun pekerja SIGKILLed                |
| paket web | 12 GiB                  | berhasil, mencapai puncaknya pada 11,1 GiB |

### Default waktu proses

Default yang diekspor oleh `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Perilaku memori di Docker:

- Gambar menetapkan `OMNIROUTE_MEMORY_MB=1024` dan memperoleh `NODE_OPTIONS=--max-old-space-size=1024` darinya.
- Proses server sebenarnya dimulai oleh peluncur mandiri, yang bertuliskan `OMNIROUTE_MEMORY_MB` dan menambahkan `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Node menggunakan nilai `--max-old-space-size` yang terakhir diulang, jadi pengaturan `OMNIROUTE_MEMORY_MB` mengontrol batas tumpukan Docker efektif.
- Karena gambar selalu menyetelnya, fallback yang dikalibrasi dengan RAM milik peluncur tidak pernah berlaku di bawah Docker. Naikkan secara eksplisit untuk beban kerja (tabel di bawah). `2048` masih terlalu kecil untuk agen pengkodean `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### RAM runtime untuk agen pengkodean

Default 1 GiB Docker adalah dashboard/light-chat floor, bukan ukuran produksi. Badan `POST /v1/responses` yang panjang (ratusan pesan, puluhan alat) menyimpan beberapa grafik dalam memori selama kompresi. Dua permintaan token ~ 3 MiB / ~ 750k yang tumpang tindih telah membatalkan V8 di a** 12 GiB** ruang lama (`FATAL ERROR: Reached heap limit`) dan juga mencapai 16 GiB cgroup OOM. Lihat [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Ukuran** cgroup `--memory` di atas heap** — buffer asli, SQLite, dan perantara kompresi berada di luar V8.

| Beban kerja                              | `OMNIROUTE_MEMORY_MB`   | Wadah / cgroup                    | Catatan                                                                                                     |
| ---------------------------------------- | ----------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Dasbor, satu obrolan ringan              | `1024` (gambar default) | ≥2 GiB                            |                                                                                                             |
| Satu agen pengkodean (Claude/Codex/Grok) | `8192`                  | ≥10 GiB                           | `/v1/responses` sesi tunggal yang khas                                                                      |
| Dua `/v1/responses` panjang bersamaan    | `10240`–`12288`         | ≥12–16 GiB                        | V8 yang diukur dibatalkan pada tumpukan ~ 12 GiB                                                            |
| Tiga + konteks panjang yang bersamaan    | jangan pada satu proses | membuat serial / lebih banyak RAM | Tiket masuk kelas berat default adalah 1 dalam penerbangan; menaikkannya tanpa RAM akan membatalkan kembali |

`omniroute serve` pada bare metal mengkalibrasi ~ 35% dari RAM (dijepit `[512, 4096]`) ketika `OMNIROUTE_MEMORY_MB` adalah** tidak disetel** . Docker selalu menyetel `1024`, sehingga kalibrasi tidak pernah berjalan pada gambar resmi.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Variabel Lingkungan Penting

Selain nilai default yang didokumentasikan dalam [ENVIRONMENT.md](../reference/ENVIRONMENT.md), variabel berikut paling penting saat dijalankan menggunakan Docker:

| Variabel                      | Tujuan                                                                                                                                                                                                                                                                              | Default                         |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Rahasia bersama untuk bridge WebSocket. **Wajib di lingkungan produksi** — atur ke string acak yang kuat.                                                                                                                                                                           | tidak diatur (harus disediakan) |
| `REDIS_URL`                   | String koneksi untuk backend pembatas laju/cache                                                                                                                                                                                                                                    | `redis://redis:6379`            |
| `REDIS_PORT`                  | Port sisi host untuk kontainer Redis bawaan                                                                                                                                                                                                                                         | `6379`                          |
| `REDIS_BIND_HOST`             | Antarmuka host tempat port Redis bawaan dipublikasikan (loopback kecuali jika Anda menambahkan AUTH)                                                                                                                                                                                | `127.0.0.1`                     |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Path host yang dipasang ke profil `cli` di `/workspace/omniroute` untuk alur kerja pembaruan mandiri                                                                                                                                                                                | `.` (direktori saat ini)        |
| `OMNIROUTE_MEMORY_MB`         | Batas maksimum heap Node saat runtime untuk server mandiri Docker; menggantikan nilai default image di atas. Agen pengodean: `8192`+ (lihat [RAM runtime](#runtime-ram-for-coding-agents)).                                                                                         | `1024`                          |
| `DASHBOARD_PORT` / `API_PORT` | Mengganti port yang diekspos untuk dasbor (20128) dan API (20129)                                                                                                                                                                                                                   | `20128` / `20129`               |
| `APP_BIND_HOST`               | Antarmuka host tempat docker-compose memublikasikan port dasbor/API/live-WS. Dengan `REQUIRE_API_KEY=false` (nilai default), `0.0.0.0` mengekspos proksi anonim `/v1` ke LAN — perluas akses hanya dengan `REQUIRE_API_KEY=true` atau dengan menempatkan reverse proxy di depannya. | `127.0.0.1`                     |
| `CLIPROXY_BIND_HOST`          | Antarmuka host tempat docker-compose memublikasikan sidecar `cliproxyapi` — volume datanya menyimpan kredensial penyedia.                                                                                                                                                           | `127.0.0.1`                     |
| `OMNIROUTE_PLUGINS_DIR`       | Direktori yang dibaca oleh pemindai plugin runtime dan menjadi lokasi instalasi. Atur variabel ini saat plugin dipasang dengan bind mount: nilai default mengikuti `HOME`, yang mungkin tidak diekspor oleh image.                                                                  | `~/.omniroute/plugins`          |
| `OMNIROUTE_BASE_PATH`         | Subpath URL saat aplikasi dipublikasikan di belakang reverse proxy (misalnya `/omniroute`)                                                                                                                                                                                          | _(kosong = root)_               |
| `NEXT_PUBLIC_BASE_URL`        | Origin browser publik, termasuk subpath (misalnya `https://host/omniroute`)                                                                                                                                                                                                         | tidak diatur                    |
| `PROD_DASHBOARD_PORT`         | Port dasbor sisi host untuk `docker-compose.prod.yml`                                                                                                                                                                                                                               | `20130`                         |
| `CLIPROXYAPI_PORT`            | Port sisi host untuk sidecar `cliproxyapi`                                                                                                                                                                                                                                          | `8317`                          |

## Membalikkan Proxy pada Subpath (Traefik / nginx)

Next.js `basePath` dikompilasi ke dalam bundel mandiri. OmniRoute mencatat nilai yang dipanggang dalam file sentinel di root aplikasi (ditulis selama `npm run build`; dibaca oleh `scripts/docker/ensure-docker-base-path.mjs`) dan membandingkannya dengan `OMNIROUTE_BASE_PATH` saat container dimulai. Ketika mereka berbeda dan gambar dibuat untuk root domain, titik masuk menulis ulang manifes mandiri, literal `basePath`/`assetPrefix` yang tertanam (16 berikutnya merender aset SSR URLs dari `assetPrefix` saja — patcher mencerminkan subjalur ke dalamnya), aset URLs `/_next/static` yang dipanggang (manifes referensi klien, impor media, halaman kesalahan yang dirender sebelumnya) dan klien `process.env` shim sebelum `node dev/run-standalone.mjs` berjalan.

### Buat build (disarankan)

Tetapkan kedua variabel di `.env`, lalu bangun kembali sehingga gambar dan waktu proses sesuai:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` meneruskan `OMNIROUTE_BASE_PATH` sebagai Docker build-arg dan sebagai variabel lingkungan runtime.

### Subjalur runtime + gambar root yang telah dibuat sebelumnya

Gambar `cheaperinference/omniroute:*` yang dipublikasikan dibuat untuk root domain. Anda masih dapat mengatur `OMNIROUTE_BASE_PATH` saat runtime; wadah menambal bundel satu kali saat startup. Pasangkan dengan asal publik yang cocok:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Konfigurasikan proxy terbalik untuk meneruskan** penuh** jalur eksternal (jangan hapus awalan). Traefik harus merutekan `PathPrefix(`/omniroute `)` ke container tanpa `StripPrefix`, sehingga Next.js menerima `/omniroute/...` dan menyajikan aset dari `/omniroute/_next/...`.

Pemeriksaan kesehatan Docker menyelidiki titik akhir siklus hidup `/healthz` ringan yang diawali dengan `OMNIROUTE_BASE_PATH` aktif. `/api/monitoring/health` tetap tersedia untuk diagnostik human/dashboard ; untuk mengarahkan container HEALTHCHECK kembali ke sana (misalnya untuk penegakan kesehatan mendalam), setel `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Jalan itu adalah a** dalam** periksa ( ringkasan pemantauan DB + ) — sesuai untuk Docker yang jarang `HEALTHCHECK` jika Anda ikut serta kembali, tetapi** bukan** untuk interval `livenessProbe` Kubernetes.

Untuk orkestrator (Kubernetes, Nomad, dll.):

| Menguji             | Lebih menyukai                                                      | Menghindari                                                               |
| ------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| keaktifan           | HTTP `GET /livez`, atau TCP di port utama (`PORT`, default `20128`) | `/api/monitoring/health` sebagai keaktifan                                |
| Kesiapan            | HTTP `GET /healthz`                                                 | Batas waktu ketat yang menganggap perulangan peristiwa sibuk sebagai mati |
| Dalam / kotak hitam | `/api/monitoring/health`                                            | —                                                                         |

`/healthz` melaporkan siklus hidup proses (`ok` / `starting` / `stopping`). `/livez` hanya proses yang hidup (200 setiap kali handler dapat dijalankan; ia tidak menunggu kesiapan). Keduanya masih berjalan pada loop peristiwa Node yang sama dengan penanganan permintaan, sehingga pekerjaan kompresi atau katalog yang terikat CPU dapat menundanya — busy ≠ dead. Lebih memilih keaktifan TCP jika waktu pemeriksaan HTTP habis. Panduan penyelidikan lengkap: [Panduan pemantauan — Rekomendasi penyelidikan Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Menulis dengan Caddy (HTTPS Auto-TLS)

OmniRoute dapat diekspos dengan aman menggunakan penyediaan SSL otomatis Caddy. Pastikan catatan DNS A domain Anda mengarah ke IP server Anda.

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    container_name: omniroute
    restart: unless-stopped
    volumes:
      - omniroute-data:/app/data
    environment:
      - PORT=20128
      # Browser-facing origin for OAuth callbacks, dashboard links, and generated public URLs.
      - NEXT_PUBLIC_BASE_URL=https://your-domain.com
      # Internal server-to-server URL for scheduled jobs / self-fetches.
      - BASE_URL=http://omniroute:20128
      - AUTH_COOKIE_SECURE=true

  caddy:
    image: caddy:latest
    container_name: caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    command: caddy reverse-proxy --from https://your-domain.com --to http://omniroute:20128

volumes:
  omniroute-data:
```

Caddy menetapkan header penerusan standar untuk kontainer upstream. OmniRoute menggunakan `NEXT_PUBLIC_BASE_URL` sebagai asal publik kanonik untuk panggilan balik OAuth dan tautan publik yang dihasilkan; penulisan dasbor yang diautentikasi menggunakan permintaan asal yang sama ditambah perlindungan CSRF terikat sesi. Hanya aktifkan `OMNIROUTE_TRUST_PROXY` untuk penerapan lanjutan di mana Anda sengaja ingin OmniRoute mendapatkan asal publik dari header yang diteruskan tepercaya, bukan konfigurasi eksplisit.

## Cloudflare Quick Tunnel

Dukungan dasbor untuk deployment Docker mencakup **Cloudflare Quick Tunnel** sekali klik di `Dashboard → Endpoints`. Saat pertama kali diaktifkan, `cloudflared` hanya diunduh ketika diperlukan, tunnel sementara ke endpoint `/v1` Anda saat ini dimulai, dan URL `https://*.trycloudflare.com/v1` yang dihasilkan ditampilkan langsung di bawah URL publik normal Anda.

Panel tunnel endpoint (Cloudflare, Tailscale, ngrok) dapat ditampilkan atau disembunyikan dari `Settings → Appearance` tanpa mengubah status tunnel yang aktif.

### Catatan Tunnel

- URL Quick Tunnel bersifat sementara dan berubah setelah setiap mulai ulang.
- Quick Tunnel tidak dipulihkan secara otomatis setelah OmniRoute atau kontainer dimulai ulang. Aktifkan kembali dari dasbor saat diperlukan.
- Instalasi terkelola saat ini mendukung Linux, macOS, dan Windows pada `x64` / `arm64`.
- Quick Tunnel terkelola secara default menggunakan transport HTTP/2 untuk menghindari peringatan buffer UDP QUIC yang mengganggu dalam lingkungan kontainer dengan sumber daya terbatas. Atur `CLOUDFLARED_PROTOCOL=quic` atau `auto` jika Anda menginginkan transport yang berbeda.
- Image Docker menyertakan root CA sistem dan meneruskannya ke `cloudflared` terkelola, sehingga menghindari kegagalan kepercayaan TLS ketika tunnel melakukan bootstrap di dalam kontainer.
- Atur `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` jika Anda ingin OmniRoute menggunakan biner yang sudah ada, alih-alih mengunduhnya.

## Tag Gambar

| Gambar                       | Menandai | Ukuran              | Keterangan                                                     |
| ---------------------------- | -------- | ------------------- | -------------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB dikompresi | Paling tinggi** diterbitkan** SemVer stabil (bukan git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB dikompresi | Sematkan tag kelas ini untuk GitOps                            |

Gambar yang sama dipublikasikan ke tiga repositori, dengan intisari per-arsitektur yang sama: `cheaperinference/omniroute` (Docker Hub, organisasi Inferensi Lebih Murah, mulai versi 3.8.53 dan seterusnya), `ghcr.io/cheaper-inference/omniroute` dan warisan `diegosouzapw/omniroute`, yang menyimpan riwayat penarikannya dan masih menerima setiap rilis. Penerapan `diegosouzapw/omniroute` yang ada terus diperbarui; mengganti nama gambar adalah opsional. Saluran pra-rilis `:next` / `:next-web` di bawah ini dipublikasikan hanya untuk `diegosouzapw/omniroute` dan GHCR.

Manifes multi-platform: `linux/amd64` + `linux/arm64` asli (Apple Silicon, AWS Graviton, Raspberry Pi). Docker memilih arsitektur yang cocok secara otomatis; lewati `--platform linux/amd64` jika Anda perlu memaksakan emulasi AMD64 pada host ARM.

<a id="release-channels"></a>

### Saluran Rilis

OmniRoute menerbitkan saluran Docker terpisah untuk rilis stabil, pengujian cabang rilis aktif, dan pembangunan pengembangan.

| Saluran                         | Sumber                                      | Mutabilitas                             | Penggunaan yang disarankan                                                                                                                           |
| ------------------------------- | ------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | rilis Signed/versioned                      | Kekal                                   | Penerapan produksi yang menyematkan rilis yang tepat                                                                                                 |
| `:latest` / `:latest-web`       | Paling tinggi** diterbitkan** SemVer stabil | Penunjuk stabil yang bisa berubah       | Mengikuti rilis stabil** setelah** pekerjaan penerbitan SemVer yang dilakukan —** bukan** lacak `main` atau komitmen `release/v*` yang belum dirilis |
| `:next` / `:next-web`           | Cabang `release/v*` default saat ini        | Penunjuk pra-rilis yang dapat diubah    | Menguji perbaikan yang telah ada di cabang rilis aktif tetapi belum dalam rilis stabil                                                               |
| `:main` / `:main-web`           | cabang `main`                               | Penunjuk pengembangan yang bisa berubah | Hanya pengujian pengembangan dan integrasi                                                                                                           |

#### Penyedia sesi web: gambar `-web`

Setiap saluran di atas berfungsi ganda sebagai tag `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), dibuat dari tahap `runner-web` — gambar yang sama ditambah Playwright dan browser Chromium. Gambar polos dikirimkan** tanpa** Kromium; `gemini-web`, `claude-web` dan `claude-turnstile` membutuhkannya.

Kegagalan ditunda, bukan waktu mulai: penyedia tersebut mencantumkan model mereka dan ditampilkan sebagai terhubung di dasbor, dan hanya permintaan pertama yang gagal

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Jika Anda menggunakan penyedia tersebut, tarik tag `-web` dari saluran tempat Anda berada — tidak ada perubahan lain. Pada instalasi npm/CLI (tidak ada gambar Docker ), bagian yang hilang adalah biner browser: jalankan `npx playwright install chromium` di host.

#### Menggunakan saluran pra-rilis

Saluran `next` dibangun kembali setiap kali push ke cabang `release/v*` default saat ini dan diterbitkan untuk AMD64 dan ARM64. Cabang pemeliharaan yang lebih lama tidak dapat menimpanya. Saluran ini menyediakan gambar yang dapat ditarik untuk perbaikan yang telah digabungkan ke dalam cabang rilis aktif sebelum tag stabil berikutnya dipotong.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Untuk Docker Compose, ganti tag gambar yang digunakan oleh profil yang dipilih, lalu tarik dan buat ulang layanan:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Keamanan dan kemunduran

`next` adalah saluran pra-rilis mengambang. Ini dapat berubah pada dorongan apa pun ke cabang rilis aktif dan memang demikian** tidak didukung untuk penggunaan produksi** . Sematkan intisari gambar saat mengevaluasi build tertentu:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Sebelum pengujian, buat cadangan volume data OmniRoute atau direktori data yang dipasang di bind. Untuk memutar kembali, pulihkan versi stabil yang digunakan sebelumnya atau cerna dan buat ulang penampung:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Build cabang rilis tidak akan pernah bisa memindahkan `latest`; hanya versi semantik stabil yang memenuhi syarat yang dapat mempromosikan penunjuk stabil. Gambar `next` mempertahankan pemeriksaan gambar rilis dan memblokir gerbang kerentanan KRITIS.

**`latest` bukan jaminan mata uang untuk git.** Perbaikan yang digabungkan pada `main` atau pada cabang `release/v*` yang aktif adalah** bukan** dalam `:latest` hingga gambar SemVer stabil diterbitkan dan tugas publikasi mempromosikan `:latest` (intisari yang sama seperti SemVer). Jika `latest` terlihat terhenti sementara GitHub sudah menunjukkan perbaikan, tarik `:next` untuk menguji cabang rilis atau tunggu tag SemVer.

| Anda ingin                                                                | Menggunakan                              |
| ------------------------------------------------------------------------- | ---------------------------------------- |
| GitOps / produksi yang tidak boleh melayang                               | Sematkan `:X.Y.Z` (atau intisari gambar) |
| Ikuti istal yang diterbitkan dan terima pembuatan ulang pada setiap rilis | `:latest`                                |
| Uji komitmen `release/v*` yang belum dirilis                              | `:next` (bukan produksi)                 |
| Uji `main`                                                                | `:main` (bukan produksi)                 |

## Pembaruan dasbor di Docker

Container dari image yang dipublikasikan tidak dapat mengganti dirinya sendiri. Ketika OmniRoute mendeteksi bahwa dirinya berjalan di dalam
container (tanpa checkout `.git`, bukan instalasi npm), banner pembaruan di dasbor utama menampilkan
perintah host yang harus dijalankan sebagai pengganti petunjuk npm/git, disertai tombol salin:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Nama layanan berasal dari `AUTO_UPDATE_SERVICE` (default `omniroute`, yaitu layanan dalam
`docker-compose.selfhost.yml`). `pull` hanya memindahkan tag mengambang (`latest`, `next`); jika menggunakan tag
`:X.Y.Z` yang disematkan, ubah tag tersebut terlebih dahulu.

### Pembaruan sekali klik dengan file pemicu host

Agar **Perbarui Sekarang** tetap berfungsi tanpa memasang `/var/run/docker.sock` (yang memberikan container
akses root pada host — lihat peringatan profil `cli` di atas), tetapkan `DOCKER_UPDATE_TRIGGER_FILE` pada
layanan OmniRoute dan jalankan pemantau pada host:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Path harus berada di dalam `DATA_DIR` (nilai relatif diresolusikan terhadapnya); nilai lain
akan ditolak. **Perbarui Sekarang** kemudian menulis `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` ke
file tersebut, memberikan respons `202`, dan dasbor melakukan polling terhadap `/api/system/version` hingga versi baru aktif
lalu memuat ulang. OmniRoute tidak pernah menjalankan perintah shell atau Docker dalam mode ini. Seperti setiap tindakan
pembaruan, permintaan hanya diterima dari klien loopback/LAN.

Direktori data yang dipasang dengan bind mount memberikan path stabil pada host untuk dipantau. Contoh unit `systemd`
(sesuaikan `/srv/omniroute` dengan direktori yang berisi file compose dan `data/` Anda):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Memantau permintaan pembaruan dasbor OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Menarik dan membuat ulang container OmniRoute

[Service]
Type=oneshot
WorkingDirectory=/srv/omniroute
ExecStartPre=/usr/bin/rm -f /srv/omniroute/data/update/docker-update.request
ExecStart=/bin/sh -c 'docker compose pull omniroute || (sleep 15 && docker compose pull omniroute)'
ExecStart=/usr/bin/docker compose up -d --force-recreate omniroute
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now omniroute-update.path
```

Layanan menghapus permintaan sebelum melakukan penarikan agar eksekusi yang gagal tidak berulang tanpa henti. Tanpa
`DOCKER_UPDATE_TRIGGER_FILE`, dasbor tetap menggunakan alur perintah manual.

## Ketersediaan: SQLite default adalah replika tunggal

Stok Docker / Kubernetes OmniRoute adalah** satu proses Node + satu penulis SQLite** . Ketersediaan tinggi adalah** tidak didukung** pada topologi itu.

| Kendala                                       | Konsekuensi                                                                                                                                                                                                                                                                                                                                               |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Replika tunggal                               | Melakukan** bukan** skalakan penerapan stok dengan mengarahkan replika ke satu file SQLite. SQLite membuat serialisasi penulisan, tetapi batas lokal proses dan cache OmniRoute tidak terkoordinasi, dan memulihkan database dapat meninggalkan proses lain yang menulis ke file lama. Pada volume jaringan seperti NFS atau CIFS, file masih bisa rusak. |
| Buat ulang / mulai ulang                      | **Pemadaman penuh** SSE dalam penerbangan, sesi dasbor, dan status dalam memori. Setiap klien yang terhubung terputus. Permintaan baru selama jendela titik akhir kosong mendapatkan proksi terbalik**`502 Bad Gateway: Unknown error`** , bukan OmniRoute JSON — klien tidak dapat membedakan ini dari kegagalan penyedia (#11015).                      |
| Perulangan acara yang sama seperti `/healthz` | Katalog yang sibuk atau tanda kompresi dapat menunda penyelidikan. Di Kubernetes, waktu tunggu aktif yang singkat dapat menyebabkan kubelet memulai ulang** hanya** replika.                                                                                                                                                                              |

**Matriks penyelidikan** (lihat juga [rekomendasi penyelidikan Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Menguji         | Target                                                      | Jangan gunakan                                                            |
| --------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| keaktifan       | TCP di `PORT` (default `20128`), atau HTTP `/healthz` lunak | `/api/monitoring/health`                                                  |
| Kesiapan        | HTTP `GET /healthz`                                         | Batas waktu ketat yang menganggap perulangan peristiwa sibuk sebagai mati |
| Dalam / manusia | `/api/monitoring/health`                                    | Keaktifan kubelet otomatis                                                |

**Peningkatan:** berharap setiap sesi turun. Tiriskan klien jika Anda bisa; tidak ada pembaruan bergulir pada SQLite default. kebijakan mulai ulang Docker memulai ulang wadah yang keluar. `HEALTHCHECK` pelaporan `unhealthy` tidak dengan sendirinya memulai ulang wadah yang sedang berjalan.

Manifes yang sudah jadi dan diagram Helm tersedia di `deploy/kubernetes/` dan `deploy/helm/omniroute/` — lihat [panduan penerapan Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Cuplikan Kubernetes untuk a** replika tunggal** (Diperlukan pembuatan ulang; jangan naikkan `replicas` pada satu file SQLite ):

```yaml
spec:
  replicas: 1
  strategy:
    type: Recreate
  template:
    spec:
      terminationGracePeriodSeconds: 90
      containers:
        - name: omniroute
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sleep", "15"]
          readinessProbe:
            httpGet:
              path: /healthz
              port: 20128
            periodSeconds: 5
          livenessProbe:
            tcpSocket:
              port: 20128
            periodSeconds: 20
```

`preStop` sleep memungkinkan kube menjatuhkan titik akhir Layanan sebelum SIGTERM jadi** baru** lalu lintas berhenti mencapai proses kematian. `/v1/responses` SSE dalam penerbangan dikuras hingga `SHUTDOWN_TIMEOUT_MS` (default 30 detik) melalui sewa masuk kelas berat (#11015). Permintaan baru yang masih mencapai proses get `503` + `Retry-After: 5`. Buat ulang celah titik akhir kosong hingga penggantinya Siap tetap merupakan pemadaman keras — yang merupakan topologi SQLite, bukan kesalahan konfigurasi probe.

Postgres eksternal / HA multi-penulis adalah** bukan** jalur stok yang terdokumentasi. Jika Anda memerlukan HA, simpan satu replika atau jalankan topologi yang telah diuji dan didokumentasikan oleh proyek secara terpisah. Pekerjaan Postgres/MySQL ada di [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Hingga dikirimkan, satu-satunya cara yang didukung untuk berkembang biak** besar** kapasitas `/v1/responses` adalah N proses independen (bagian selanjutnya), bukan `replicas > 1` pada satu volume.

## Scale-out: N proses independen

### kepemilikan rotasi token Codex

Salinan satu akun Codex tidak boleh menggunakan token penyegaran sekali pakai secara mandiri. Pada instans yang hanya menggunakan kredensial tersinkronisasi, atur `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Biarkan tidak disetel pada pemilik rotasi tunggal. Setiap proses masih memerlukan `DATA_DIR` sendiri; opsi ini tidak membagikan SQLite atau menyediakan sinkronisasi token atau kunci terdistribusi.

Contoh pasif membaca ulang koneksi ketika penyegaran diperlukan dan hanya mengadopsi token akses berbeda yang belum kedaluwarsa. Jika tidak, penyegaran dinonaktifkan tanpa kedaluwarsa atau menonaktifkan koneksi atau menghitung kegagalan pemutus penyegaran. Kegagalan otentikasi hulu yang sebenarnya masih menggunakan penghitungan kegagalan normal, cooldown eksponensial, dan kesalahan klien normal; penonaktifan akun tetap permanen. Sinkronkan token yang dirotasi pemilik sebelum token akses kedaluwarsa (proaktif refresh lead default adalah lima menit), atau impor ulang file autentikasi Codex. Impor pasif menyimpan token yang disediakan tanpa memvalidasinya di titik akhir token. Penyegaran dashboard/API manual mengembalikan `409 refresh_disabled`; login OAuth baru tidak berubah. Lihat [referensi lingkungan](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Satu proses Node adalah** satu tumpukan V8** . Dua ~ 3 MiB / ~ 750k-token coding-agent `POST /v1/responses` (RTK + Caveman) yang tumpang tindih membatalkan tumpukan itu di ~ 12 Gi (`FATAL ERROR: Reached heap limit`) dan dapat OOM a 16 Gi cgroup. Lihat [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Pengukuran tersebut adalah a** anggaran memori** peringatan, bukan produk hard-max dari dua `/v1/responses` panjang bersamaan. Penerimaan obrolan kelas berat dibatasi oleh anggaran byte penyerapan yang diturunkan secara otomatis (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) yang berukuran dari batas atas V8/cgroup yang sama — menimpanya ke atas (atau menyetel batas jumlah permintaan `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` lama) pada proses yang sudah berukuran besar sehingga membatalkan pembatalan. Obrolan kecil, `/healthz`, `/v1/models`, dan MCP adalah** bukan** di topi itu.

### Satu proses: lebih dari dua `/v1/responses` panjang

A** sehat** proses (tumpukan di bawah `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, default `0.75`)** mungkin** menjalankan lebih dari dua `POST /v1/responses` panjang secara bersamaan ketika anggaran byte dalam proses di seluruh proses (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) masih memiliki ruang. Badan pada atau di atas `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (default 256 KiB) mengambil sewa kelas berat yang sama dengan permintaan struktur-berat dan menggunakan pelarian [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Puluhan klien SSE panjang secara bersamaan (operator sering kali membutuhkan 40–50) adalah a** anggaran memori** pertanyaan — ukuran heap + primary/headroom slot + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — bukan batas produk “maks 2” yang sulit. Tumpukan yang ditekan masih berisi `503` yang dapat dicoba ulang sehingga #7849 tidak kembali.

Ke** perbanyak tumpukan** (ruang lama V8 independen)** Hari ini** :

| Melakukan                                                                                                                                                           | Tidak                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Berlari** containers/pods** , masing-masing dengan miliknya sendiri** memiliki** `DATA_DIR` / volume                                                                | Setel `replicas > 1` terhadap satu file SQLite                  |
| Ukuran ruang kepala sehat + dalam penerbangan yang berat dari anggaran heap / byte dalam penerbangan; 1–2 adalah #7849 default konservatif, bukan produk keras maks | Berikan satu proses 8 × RAM dan batas hitungan tak terbatas     |
| Opsional: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` untuk** penghitung kuota bersama**                                                                   | Perlakukan Redis sebagai SQLite — yang dibagikan, padahal bukan |
| Duplikat rahasia penyedia ke dalam setiap instance (atau terima dasbor yang dipartisi)                                                                              | Harapkan satu dasbor/satu log panggilan di seluruh instance     |
| Depan dengan penyeimbang beban apa pun; lengket dengan kunci atau sesi API sudah cukup                                                                              | Memerlukan middleware yang sadar ukuran khusus vendor           |

Afinitas sesi-ke-akun juga dapat dibagikan melalui Redis: setel `OMNIROUTE_SESSION_AFFINITY_STORE=redis` dan `REDIS_URL` pada setiap proses, dengan `REDIS_KEY_PREFIX` yang sama dan pengaturan `sessionAffinityTtlMs` positif. Pin menyelesaikan identitas akun penggunaan yang di-hash ke koneksi lokal yang memenuhi syarat setiap proses, sehingga akun OAuth dengan metadata identitas yang cocok tidak perlu memiliki koneksi yang cocok IDs. Identitas akun yang diketahui lebih diutamakan daripada IDs lokal yang bertentangan dalam penyelesaian pin dan penggusuran yang dijaga; catatan tanpa identitas (atau penelepon penggusuran tanpa identitas) mempertahankan penjaga ID warisan. Akun tanpa identitas penggunaan yang stabil masih memerlukan pencocokan IDs. kesalahan Redis atau panggilan melebihi 100 ms dikembalikan ke SQLite lokal. Setiap penyimpanan afinitas Redis membatasi operasi yang luar biasa pada 8, melewati Redis segera ketika penuh, dan melepaskan slot hanya ketika pekerjaan yang mendasarinya diselesaikan, bukan pada tenggat waktu pemanggil. Selama pemadaman Redis tidak ada kebenaran yang sama: setiap instance kembali ke afinitas lokalnya masing-masing, sesi dapat dipasang ulang satu kali per instance, dan instance mungkin berbeda. Kelengketan menyatu kembali melalui Redis ketika pulih. Batas waktu menunggu, bukan EVAL yang dikirim, yang mungkin muncul setelah fallback. Penulisan perutean membandingkan nilai persis yang diamati oleh keputusan perutean, bukan pembacaan waktu mutasi baru; kesalahan yang diamati atau pengamatan fallback SQLite dibandingkan dengan kunci Redis yang tidak ada. Pin yang usang diganti dalam satu CAS, sehingga perintah yang terlambat tidak dapat mengganti atau menghapus pin yang lebih baru dan berbeda. Redis membaca secara atom mengembalikan nilai dan server yang tersisa TTL; PTTL positif (atau tidak ada masa berlaku) yang menentukan keaktifan, bukan stempel waktu JSON penulis atau jam pembaca. Snapshot lokal memetakan sisa TTL ke tenggat waktu lokal; kunci JSON yang ada tetap dapat dibaca dan byte mentahnya dipertahankan untuk CAS. Redis adalah satu-satunya sumber kebenaran sementara ia menjawab. Peningkatan, sentuhan, dan penghapusan bersama yang dikonfirmasi menghapus entri lokal, jangan pernah menginstal atau menyegarkannya. SQLite di jalur Redis hanya menyimpan keputusan fallback instance ini dari kesalahan Redis, batas waktu, atau saturasi penerimaan, dibatasi TTL seperti sebelumnya. Pin lokal yang hilang pada pemadaman berikutnya memerlukan satu pilihan baru (satu kesalahan cache cepat), bukan akun yang salah atau dikeluarkan. Upsert yang ditolak akan mengembalikan pemenang bersama dan TTL yang tersisa secara atom: pilihan biasa memeriksa ulang tenggat waktu lokal yang dipetakan dan menggunakan pemenang yang memenuhi syarat yang masih aktif, menyentuh penggunaan dan mencatat akun tersebut tanpa penulisan bersama lainnya. Jika tidak tersedia, seleksi akan mempertahankan kandidat lokal, membiarkan pin bersama tidak berubah dan mengeluarkan satu pesan debug. CAS yang ditolak tidak menulis SQLite; kesalahan Redis, batas waktu, atau saturasi penerimaan menerapkan operasi lokal yang ada. Jika balasan mutasi yang dikirim tiba setelah waktu habis (diterima, ditolak, atau error), perbandingan dan penghapusan nilai serial yang tepat dan sinkron hanya menghapus baris fallback batas waktu tunggu yang identik dengan byte. Tidak ada penantian antara perbandingan dan penghapusan itu; penulisan pemadaman yang lebih baru dipertahankan. Penggusuran yang dijaga menghapus pin lokal akun yang gagal meskipun Redis tidak aktif, dan membersihkannya lagi setelah penggusuran bersama dikonfirmasi. Balasan yang dibagikan sebelumnya yang tertunda tidak dapat memulihkan pin lokal yang dikeluarkan karena keberhasilan yang dibagikan tidak pernah menulis SQLite. Penggantian pemadaman di kemudian hari dapat memasang ulang akun; penulisan bersama yang diterima kemudian hanya ada di Redis. Redis meleset jangan konsultasikan dengan status fallback lokal. Dengan driver dimatikan, pin yang baru dipilih mempertahankan bentuk SQLite JSON empat bidang yang lama; hanya perutean Redis yang menambahkan identitas akun yang di-hash. Pin yang diambil sebelumnya diperiksa ulang pada batas masa berlakunya. Redis pilihan non-sewa membaca ulang penyimpanan, tetapi perencanaan sewa sinkron masih dapat menggunakan pin yang dikeluarkan antara pengambilan awal dan perencanaan (jendela upaya terbaik yang diterima). Komitmen sewa tidak dapat berpindah akun setelah klaim yang tahan lama: pada bagian yang ditolak, komitmen sewa akan mempertahankan kandidat yang diklaim hanya untuk permintaan tersebut dan membiarkan pemenang bersama tidak tersentuh, sehingga kesepakatan antar instance dibatasi pada jalur tersebut. Tabel lainnya masih berlaku: ini tidak berbagi kelekatan sesi kombo, pin putaran Codex asli, semafor akun, penguncian, batas pembelanjaan, konfigurasi atau log panggilan.

Perangkat keras: `/v1/responses` panjang bersamaan per instance adalah a** anggaran memori** pertanyaan (tumpukan + inflight-byte / #10110). `N` independen `DATA_DIR` s masih mengalikan tumpukan: host RAM harus mencakup `N × cgroup`, bukan “satu 16 Gi pod dengan N = 8.” Jangan pernah `replicas > 1` pada satu file SQLite.

Buat sketsa (dua tumpukan, dua volume — bukan `deploy.replicas: 2`):

```yaml
services:
  omniroute-a:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-a-data:/app/data]
    ports: ["20128:20128"]
  omniroute-b:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-b-data:/app/data]
    ports: ["20138:20128"]
volumes:
  omniroute-a-data:
  omniroute-b-data:
```

Kepadatan dalam proses (kompresi dari isolat HTTP ) adalah [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Satu klaster logis pada status tahan lama bersama adalah [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## kesalahan regional Gemini di dalam Docker

Google AI Studio / Gemini API dapat mengembalikan HTTP 400 dengan FAILED_PRECONDITION dan `User location is not supported for the API use.` Permintaan yang berhasil pada host tidak membuktikan bahwa container menggunakan rute keluar yang sama. pemesanan DNS, konektivitas IPv4/IPv6, perutean VPN, dan proxy yang dikonfigurasi dapat berbeda. Periksa [wilayah yang didukung Google](https://ai.google.dev/gemini-api/docs/available-regions) serta rute koneksi sebenarnya; kesalahan ini saja tidak mengidentifikasi kunci API yang buruk.

### Lebih suka proxy khusus koneksi

Gunakan [konfigurasi proksi per koneksi](../ops/PROXY_GUIDE.md#4-level-proxy-system) OmniRoute untuk koneksi Gemini yang terpengaruh, lalu ulangi** Uji Koneksi** dan permintaan kecil dengan model yang sama. Hal ini membuat perubahan perutean tetap tercakup dalam koneksi tersebut. Verifikasi bahwa proksi dapat dijangkau dari kontainer, dan koneksi benar-benar memilihnya. Perubahan rute tidak menjamin kelayakan wilayah hulu.

### Bandingkan jaringan host dan container

Jaga agar kunci, model, dan permintaan tetap identik saat membandingkan hasil yang diautentikasi; jangan pernah menempelkan kredensial, kata sandi proksi, atau header otorisasi lengkap ke dalam suatu masalah. Pertama-tama periksa keluarga alamat mana yang ditawarkan oleh penyelesai OS, menggunakan perintah yang sama pada host dan di dalam wadah:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Ganti `omniroute` dengan layanan yang Anda jalankan (misalnya, `omniroute-web`). Perintah ini mencetak kelompok alamat tanpa kredensial atau alamat IP. `6` yang dikembalikan hanya menampilkan hasil IPv6 DNS : ya** bukan** buktikan rute IPv6 atau akses API yang dapat digunakan. Jika `curl` diinstal, bandingkan `curl -4 -I https://generativelanguage.googleapis.com` dengan `curl -6 -I https://generativelanguage.googleapis.com` di kedua lingkungan. Respons HTTP membuktikan konektivitas untuk probe tersebut, meskipun itu adalah kesalahan yang tidak diautentikasi; hanya permintaan model yang diautentikasi yang menguji kelayakan Gemini.

### Alternatif tingkat host: IPv6 yang berfungsi dan kebijakan penyelesai

Pelapor [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) memulihkan akses di lingkungannya dengan mengaktifkan container IPv6 dan mengubah pilihan alamat glibc. Perlakukan ini sebagai alternatif khusus lingkungan. Konfirmasikan aturan host IPv6, container egress/routing, dan firewall yang berfungsi sebelum menyesuaikan preferensi penyelesai. Alamat ULA pribadi dengan sendirinya tidak membentuk konektivitas IPv6 publik.

Untuk layanan yang sudah terpasang ke jaringan default Compose, fragmen ini mengaktifkan IPv6 di jaringan tersebut; pertahankan sisa layanan, port, volume, dan konfigurasi Anda:

```yaml
networks:
  default:
    enable_ipv6: true
```

Untuk jaringan bernama, aktifkan jaringan tersebut di jaringan tempat layanan tersebut bergabung. Docker dapat mengalokasikan subnet ULA ; pilih subnet yang eksplisit dan tidak tumpang tindih hanya jika jaringan Anda memerlukannya. Lihat opsi [jaringan Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) dan [Tulis jaringan](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Pada suatu** gambar berbasis glibc** , `/etc/gai.conf` dapat mengubah pilihan alamat. Repositori Dockerfile saat ini menggunakan Debian; gambar khusus berbasis musl tidak menggunakan mekanisme ini. Penyesuaian yang dilaporkan mengubah label ULA dari `label fc00::/7 6` menjadi `label fc00::/7 1`. Mulai dari tabel kebijakan lengkap gambar dan pertahankan entri lainnya: menambahkan entri `label` atau `precedence` akan menggantikan tabel default tersebut, sehingga file yang hanya berisi baris yang diubah saja tidak cukup. [Referensi konfigurasi glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) mendokumentasikan semantik tersebut. Ikat-pasang file yang ditinjau hanya-baca di `/etc/gai.conf` dan buat ulang layanan untuk menerapkannya.

Ini mengubah pilihan alamat OS** semua lalu lintas keluar dalam wadah itu** . Itu tidak memaksa setiap aplikasi untuk memilih IPv6: Urutan DNS node dan pemilihan koneksi juga penting. Secara khusus, `--dns-result-order=ipv4first` lebih memilih IPv4 dan bukan solusi untuk kegagalan IPv4-only. Lihat [Pemesanan Node DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Uji ulang Gemini dan penyedia Anda yang lain setelah terjadi perubahan tingkat host. Untuk memutar kembali, hapus pemasangan `gai.conf` khusus, pulihkan konfigurasi jaringan sebelumnya, dan buat ulang service/network yang terpengaruh selama masa pemeliharaan. Membuat ulang jaringan dapat mengganggu container lain yang terpasang padanya; jangan hapus volume data yang persisten.

## Catatan Penting

- **Mode WAL SQLite:** `docker stop` harus dibiarkan selesai agar OmniRoute dapat melakukan checkpoint terhadap perubahan terbaru kembali ke `storage.sqlite`. File Compose yang disertakan sudah menetapkan masa tenggang penghentian selama 40 detik. Jika Anda menjalankan image secara langsung, tetap gunakan `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Atur ke `true` jika pencadangan rutin/sebelum penulisan dikelola secara eksternal. Migrasi basis data yang sudah ada tetap memerlukan snapshot keamanan tahan lama tersendiri dan pengaman migrasi massal.
- **Persistensi Data:** Selalu mount volume ke `/app/data` agar basis data, kunci, dan konfigurasi Anda tetap tersimpan setelah container dimulai ulang.
- **Konfigurasi Port:** Timpa variabel lingkungan `PORT` untuk mengubah port default `20128`.

## Lihat Juga

- [Panduan Deployment VM](../ops/VM_DEPLOYMENT_GUIDE.md) — Penyiapan VM + nginx + Cloudflare
- [Panduan Deployment Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Deploy ke Fly.io
- [Konfigurasi Lingkungan](../reference/ENVIRONMENT.md) — Referensi lengkap `.env`
