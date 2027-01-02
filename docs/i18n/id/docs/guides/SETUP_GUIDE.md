# 📖 Setup Guide — OmniRoute (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Referensi penyiapan lengkap untuk OmniRoute. Untuk versi ringkas, lihat [Mulai Cepat di README](../README.md#-quick-start).

## Daftar isi

- [Metode Instalasi](#install-methods)
- [Konfigurasi Alat CLI](#cli-tool-configuration)
- [Pengaturan Protokol (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Konfigurasi Batas Waktu](#timeout-configuration)
- [Mode Port Terpisah](#split-port-mode)
- [Batalkan Linux (xbps-src)](#void-linux-xbps-src-template)
- [Memperbarui](#updating)
- [Menghapus instalasi](#uninstalling)

---

<a id="install-methods"></a>

## Metode Instalasi

### npm (disarankan)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Dasbor terbuka di `http://localhost:20128` dan basis API URL adalah `http://localhost:20128/v1`.

> **pengguna npm:** Perintah ini sengaja melewatkan skrip instalasi paket. Paket-paket tersebut sudah membawa file asli bawaan. Untuk cara memeriksanya, lihat [npm install-scriptsblocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pengguna pnpm:** flag `--allow-build` diperlukan untuk mengaktifkan skrip build asli untuk `better-sqlite3` dan `@swc/core`. Perintah `pnpm approve-builds -g` tidak didukung untuk instalasi global pada pnpm v11.

### Lengkungan Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Paket AUR](https://aur.archlinux.org/packages/omniroute-bin) menginstal OmniRoute dan menyediakan layanan pengguna systemd.

### Dari Sumber

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **catatan Windows :** Secara default, OmniRoute menggunakan `%APPDATA%\omniroute` ketika direktori `%USERPROFILE%\.omniroute` lama tidak ada. Atur `DATA_DIR` untuk memilih lokasi direktori data yang berbeda.

<!-- -->

> **Catatan:** `npm install` secara otomatis menghasilkan `.env` dari `.env.example` saat pertama kali dijalankan. Penginstalan selanjutnya tidak akan menimpa `.env` yang sudah ada, sehingga penyesuaian tetap dipertahankan. Untuk melakukan seed ulang, hapus `.env` sebelum menjalankannya kembali.

### Docker

Lihat [Panduan Docker](./DOCKER_GUIDE.md) untuk pengaturan Docker lengkap termasuk profil Tulis dan Caddy HTTPS.

### Aplikasi Desktop (Electron)

OmniRoute mengirimkan pembungkus desktop yang dibangun di atas Electron 41 + electron-builder 26.10. Skrip yang tersedia (root ruang kerja):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Rilis penginstal desktop dilampirkan pada Rilis GitHub. Untuk penyelaman mendalam Electron selengkapnya (penandatanganan, jembatan IPC, distro), lihat [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Server tanpa kepala (CI/automation)

Untuk penyiapan tanpa pengawasan (Docker, Kubernetes, CI), gunakan:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Dikombinasikan dengan env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, dll.), ini memungkinkan Anda menjalankan instance OmniRoute yang sepenuhnya dapat skrip.

### CLI Pilihan

| Memerintah              | Keterangan                                                           |
| ----------------------- | -------------------------------------------------------------------- |
| `omniroute`             | Mulai server (`PORT=20128`, API dan dashboard pada port yang sama)   |
| `omniroute setup`       | Orientasi CLI yang dipandu untuk kata sandi dan penyedia pertama     |
| `omniroute doctor`      | Jalankan pemeriksaan kesehatan lokal tanpa memulai server            |
| `omniroute providers`   | Temukan, daftar, validasi, dan uji penyedia dari CLI                 |
| `omniroute config`      | konfigurasi alat CLI daftar —, dapatkan, setel, validasi konfigurasi |
| `omniroute status`      | Dasbor status offline versi —, DB, alat, konfigurasi                 |
| `omniroute logs`        | Streaming log penggunaan dari API (mendukung `--follow`)             |
| `omniroute update`      | Periksa atau terapkan pembaruan OmniRoute                            |
| `omniroute provider`    | Kelola koneksi penyedia — tambahkan, daftar, hapus, uji, default     |
| `omniroute --port 3000` | Setel port canonical/API ke 3000                                     |
| `omniroute --mcp`       | Mulai server MCP (stdio transport)                                   |
| `omniroute --no-open`   | Jangan membuka browser secara otomatis                               |
| `omniroute --help`      | Tunjukkan bantuan                                                    |

Penyiapan tanpa kepala dapat dibuat skripnya dengan flag atau variabel lingkungan:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Jalankan diagnostik lokal tanpa membuka dasbor:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Kelola penyedia dari SSH atau skrip tanpa membuka dasbor:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## Konfigurasi Alat CLI

### 1) Hubungkan Penyedia dan Buat Kunci API

1. Buka Dasbor → `Providers` dan sambungkan setidaknya satu penyedia ( kunci OAuth atau API ).
2. Buka Dasbor → `Endpoints` dan buat kunci API.
3. (Opsional) Buka Dasbor → `Combos` dan atur rantai cadangan Anda.

### 2) Arahkan Alat Pengkodean Anda

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Jika editor Anda tidak dapat mengirim `Authorization: Bearer ...`, gunakan basis kompatibilitas yang diberi token:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Log permintaan dan riwayat penggunaan menyimpan jalur ini dengan `[redacted]` sebagai pengganti kunci. Proksi terbalik atau log akses di depan OmniRoute masih melihat URL secara lengkap, jadi pilihlah header `Authorization` kapan pun editor dapat mengirimkannya.

Bekerja dengan Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode, dan SDKs yang kompatibel dengan OpenAI.

#### Konfigurasi otomatis dengan `setup-*`

Daripada menempelkan URL dasar dan kunci dengan tangan, biarkan OmniRoute menulis konfigurasi masing-masing alat dari katalog model langsung. Satu perintah per alat:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Masing-masing menerima `--remote <url> --api-key <key>` untuk mengkonfigurasi alat lokal terhadap a** terpencil** OmniRoute, ditambah `--dry-run` untuk melihat pratinjau. Untuk meluncurkan CLI dengan env yang tepat disuntikkan dan tidak ada konfigurasi tertulis sama sekali, gunakan peluncur generik `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); peluncur per alat lama `omniroute launch` (Claude Code) dan `omniroute launch-codex` (Codex) tetap tersedia.

Untuk tabel lengkap (apa yang ditulis setiap perintah, setiap flag, lokal vs jarak jauh, konvensi `/v1` URL dasar), lihat** [Integrasi CLI](./CLI-INTEGRATIONS.md)** .

Untuk detail konfigurasi per alat (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot, dan lainnya), lihat panduan khusus** [Panduan Alat CLI](../reference/CLI-TOOLS.md)** .

---

## Pengaturan Protokol (MCP + A2A)

### Pengaturan MCP (Protokol Konteks Model)

Mulai transportasi MCP dalam mode stdio:

```bash
omniroute --mcp
```

Alur validasi yang disarankan:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Konfigurasi Klien MCP

**Claude Code:**

Claude Code terhubung melalui HTTP, yang mana `omniroute --mcp` (stdio) tidak dimulai. Transportasi HTTP dinonaktifkan secara default: aktifkan terlebih dahulu di server yang sedang berjalan. Saat login dasbor diaktifkan, permintaan tanpa kredensial akan diterima `401`, jadi teruskan kunci API yang berisi `mcp:connect` (atau `manage`); kunci tanpa `manage`/`admin` juga memerlukan cakupan masing-masing alat (lihat [cakupan alat MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Tambahkan ke pengaturan MCP Anda (stdio, dengan kunci sehingga pemanggil memiliki kepala sekolah):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Atau, jika `mcpTransport` adalah `streamable-http` (setel pada `/dashboard/mcp` atau dengan `omniroute mcp enable --transport streamable-http`), arahkan entri server MCP jarak jauh klien ke `http://localhost:20128/api/mcp/stream`.

Kuncinya berpindah sebagai `Authorization: Bearer <api-key>` (lihat [MCP Server → Akses jarak jauh](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) untuk host jarak jauh; kunci jarak jauh memerlukan `mcp:connect` ditambah cakupan read/write-nya).

**Dokumentasi MCP lengkap:** [MCP Server README](../../open-sse/mcp-server/README.md) alat —, konfigurasi IDE, klien Python/TS/Go. Referensi operator untuk alat kompresi CCR/dedup (penanda, prasyarat, cakupan per alat, penomoran halaman pengambilan, diagnostik): [Mesin Kompresi → Prasyarat / panduan operator](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A Setup (Protokol Agen-ke-Agen)

Verifikasi Kartu Agen:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Kirim tugas:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Dokumentasi A2A lengkap:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, keterampilan, streaming, siklus hidup tugas.

---

## Konfigurasi Batas Waktu

### Batas Waktu Dasar

Untuk sebagian besar penerapan, Anda hanya memerlukan dua variabel berikut:

| Variabel                 | Bawaan                        | Tujuan                                                                                                                                                            |
| ------------------------ | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                      | Garis dasar bersama untuk batas waktu mulai respons upstream, batas waktu Undici tersembunyi, permintaan sidik jari TLS, dan batas waktu API bridge request/proxy |
| `STREAM_IDLE_TIMEOUT_MS` | mewarisi `REQUEST_TIMEOUT_MS` | Kesenjangan maksimum antara potongan streaming sebelum OmniRoute membatalkan aliran SSE                                                                           |

Kompatibilitas mundur dipertahankan: `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS`, dan var batas waktu per lapisan lainnya yang ada masih berfungsi dan menggantikan garis dasar bersama.

### Catatan Khusus Penyedia

Untuk upstream yang kompatibel dengan Claude Code(`anthropic-compatible-cc-*`), OmniRoute memperoleh header `X-Stainless-Timeout` keluar dari batas waktu pengambilan yang telah diselesaikan sehingga batas waktu baca sisi penyedia tetap selaras dengan konfigurasi env Anda.

Untuk proksi terbalik yang kompatibel dengan Claude Code pihak ketiga, OmniRoute mempertahankan `anthropic-beta` default yang disetel tetap konservatif dan, ketika `Client Cache Control` dibiarkan di `Auto`, hanya meneruskan penanda `cache_control` yang disediakan klien. Aktifkan tombol per koneksi "Aktifkan redact-thinking beta" hanya ketika upstream secara khusus memerlukan aliran pemikiran Claude yang disunting.

### Penggantian Batas Waktu Lanjutan

| Variabel                                 | Bawaan                                      | Tujuan                                                                         |
| ---------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------ |
| `FETCH_TIMEOUT_MS`                       | mewarisi `REQUEST_TIMEOUT_MS`               | Batas waktu mulai respons hulu digunakan hingga header respons tiba            |
| `FETCH_HEADERS_TIMEOUT_MS`               | mewarisi `FETCH_TIMEOUT_MS`                 | Batas waktu Undici untuk menerima header respons upstream                      |
| `FETCH_BODY_TIMEOUT_MS`                  | mewarisi `FETCH_TIMEOUT_MS`                 | Batas waktu Undici antara potongan tubuh hulu (`0` menonaktifkannya)           |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Batas waktu koneksi TCP habis                                                  |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Batas waktu soket tetap hidup yang tidak aktif                                 |
| `TLS_CLIENT_TIMEOUT_MS`                  | mewarisi `FETCH_TIMEOUT_MS`                 | Batas waktu untuk permintaan sidik jari TLS yang dilakukan melalui `wreq-js`   |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | mewarisi `REQUEST_TIMEOUT_MS` atau `600000` | Batas waktu untuk penerusan proksi `/v1` dari port API ke port dasbor          |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Batas waktu permintaan masuk di server jembatan API                            |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Batas waktu header masuk di server jembatan API                                |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Batas waktu tetap hidup di server jembatan API                                 |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Batas waktu ketidakaktifan soket di server jembatan API (`0` menonaktifkannya) |

> **Catatan:** Untuk permintaan streaming, `FETCH_TIMEOUT_MS` hanya mencakup pengaturan koneksi/menunggu respons upstream pertama. Setelah aliran aktif, OmniRoute hanya akan dibatalkan pada kondisi terhenti sebenarnya (`STREAM_IDLE_TIMEOUT_MS`) atau tubuh Undici tidak aktif (`FETCH_BODY_TIMEOUT_MS`).

### Kompatibilitas Proksi Terbalik

Jika Anda menjalankan OmniRoute di belakang Nginx, Caddy, Cloudflare, atau proksi terbalik lainnya, pastikan batas waktu proksi juga lebih tinggi daripada batas waktu OmniRoute stream/fetch Anda.

Proksi juga memutus koneksi yang tidak bersuara terlalu lama. Berapa lama suatu jawaban tetap diam tergantung pada jenisnya:

- A** sungai kecil** tidak diam. OmniRoute mengirimkan detak jantung setiap 15 detik (`SSE_HEARTBEAT_INTERVAL_MS`, `0` mematikannya). Ini adalah Anthropic `ping`, potongan OpenAI tanpa pilihan (potongan kosong di rute Gemini ), atau peristiwa Responses `response.in_progress`. Untuk format streaming lainnya, detak jantungnya adalah baris komentar `:`, dan dikirim hanya ketika `OMNIROUTE_SSE_COMMENTS=on`.
- A** non-streaming** jawabannya diam sampai siap. OmniRoute tidak mengirimkan apa pun pada waktu itu kecuali Anda menyetel `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Ini berlaku untuk `/v1/messages`, `/v1/responses` dan `/v1/chat/completions`.

Sinyal-sinyal ini tidak ditambahkan ketika sespan Bifrost, atau penyedia mengatur `OMNIROUTE_SELF_HOSTED_PROVIDERS`, menjawab `/v1/chat/completions`, atau ketika Bifrost mengalirkan `/v1/messages`. Di sana, tetapkan batas proxy di atas keheningan terpanjang di upstream.

| Membatasi                                     | Apa yang dipotongnya                                               | Apa yang harus dilakukan                                                                                                                                                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (default 60 detik) | Koneksi tanpa byte dari OmniRoute selama itu                       | Aliran tetap terbuka karena detak jantung. Untuk jawaban non-streaming, setel di atas jawaban paling lambat Anda, atau setel `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Panduan VM](../ops/VM_DEPLOYMENT_GUIDE.md) menggunakan `600s`.                                                       |
| Cloudflare (kesalahan 524)                    | Koneksi tanpa byte dari OmniRoute selama 125 detik                 | Tetapkan `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Setelah itu OmniRoute mengirimkan `200` terlebih dahulu. Kesalahan yang terlambat kemudian muncul sebagai isi kesalahan JSON di bawah `200` itu. Hanya zona Perusahaan yang dapat menaikkan batas hingga 6.000 detik.               |
| `requestTimeout` dari server utama            | Permintaan yang belum selesai dikirim oleh klien setelah 300 detik | Tidak ada apa-apa. Ini adalah Node default, dan OmniRoute tidak mengaturnya di server utama. Itu tidak memotong permintaan yang sudah selesai dan menunggu jawaban yang lambat. Dalam mode port terpisah, port API menggunakan `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabel di atas). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` dinonaktifkan secara default. Lihat [ENVIRONMENT.md](../reference/ENVIRONMENT.md) untuk teks lengkapnya.

---

## Mode Port Terpisah

Jalankan API dan Dasbor pada port terpisah untuk skenario lanjutan (proksi terbalik, jaringan kontainer):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:    http://localhost:20128/v1
# Dasbor: http://localhost:20129
```

---

## Templat Batal Linux (xbps-src).

Untuk pengguna Void Linux, Anda dapat membuat paket asli menggunakan `xbps-src`. Simpan blok ini sebagai `srcpkgs/omniroute/template`:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## Memperbarui

Langkah-langkah ini memperbarui npm install global (`npm install -g omniroute`). Perintah `omniroute update` menjalankan `npm install -g`.

1. **Cadangkan data Anda.** Pembaruan hanya membuat salinan file program CLI. Itu tidak menyalin database Anda.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Periksa versi baru.**

   ```bash
   omniroute update --check
   ```

   Kode keluarnya adalah `0` ketika Anda up-to-date. Ini adalah `1` ketika ada versi yang lebih baru, atau ketika versi terbaru tidak dapat dibaca.

3. **Terapkan pembaruan.**

   ```bash
   omniroute update --apply
   ```

   `--apply` tidak meminta konfirmasi. Tambahkan `--dry-run` sebagai gantinya untuk melihat perintah install tanpa menjalankannya. Untuk memperbarui secara manual, jalankan perintah yang sama dengan yang dijalankan oleh pembaru:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Mulai ulang servernya.** Server yang berjalan mempertahankan versi lama hingga dimulai ulang.

   ```bash
   omniroute restart
   ```

   Jika Anda memulai server dengan `--port`, berikan `--port` yang sama di sini. Jika systemd atau pm2 menjalankan server, restart dengan alat itu.

Untuk mendapatkan pemulihan otomatis, tambahkan tanda pada pembaruan itu sendiri: `omniroute update --apply --rollback-on-failure`. Jika versi baru tidak dimulai, pembaru akan mengembalikan versi sebelumnya dan datanya. Bendera tidak memperbaiki pembaruan yang sudah gagal tanpanya. Ia berfungsi untuk npm install global di Linux dengan layanan daemon. Lihat [Memulihkan dari pembaruan yang gagal](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Untuk memulihkan cadangan data, hentikan server terlebih dahulu. `omniroute restore` menolak untuk dijalankan saat server aktif.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Menghapus Instalasi

| Perintah                 | Tindakan                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Menghapus aplikasi sistem tetapi **mempertahankan basis data dan konfigurasi Anda** di `~/.omniroute`. |
| `npm run uninstall:full` | Menghapus aplikasi DAN secara permanen **menghapus semua konfigurasi, kunci, dan basis data**.         |

> Untuk petunjuk terperinci tentang penghapusan instalasi pada semua metode, lihat [UNINSTALL.md](./UNINSTALL.md).
