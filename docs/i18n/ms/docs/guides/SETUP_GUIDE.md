# 📖 Setup Guide — OmniRoute (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Rujukan persediaan lengkap untuk OmniRoute. Untuk versi ringkas, lihat [Mula Pantas dalam README](../README.md#-quick-start).

## Jadual Kandungan

- [Kaedah Pasang](#install-methods)
- [Konfigurasi Alat CLI](#cli-tool-configuration)
- [Persediaan Protokol (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Konfigurasi tamat masa](#timeout-configuration)
- [Mod Pisah-Port](#split-port-mode)
- [Linux (xbps-src)](#void-linux-xbps-src-template)
- [Mengemas kini](#updating)
- [Menyahpasang](#uninstalling)

---

<a id="install-methods"></a>

## Kaedah Pasang

### npm (disyorkan)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Papan pemuka dibuka pada `http://localhost:20128` dan API asas URL ialah `http://localhost:20128/v1`.

> **pengguna npm:** Perintah melangkau skrip pemasangan pakej dengan sengaja. Pakej-pakej tersebut sudah membawa fail asli terbina. Untuk cara menyemaknya, lihat [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pengguna pnpm:** bendera `--allow-build` diperlukan untuk mendayakan skrip binaan asli untuk `better-sqlite3` dan `@swc/core`. Perintah `pnpm approve-builds -g` tidak disokong untuk pemasangan global pada pnpm v11.

### Gerbang Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Pakej AUR](https://aur.archlinux.org/packages/omniroute-bin) memasang OmniRoute dan menyediakan perkhidmatan pengguna sistemd.

### Daripada Sumber

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **nota Windows :** Secara lalai, OmniRoute menggunakan `%APPDATA%\omniroute` apabila direktori `%USERPROFILE%\.omniroute` lama tidak ada. Tetapkan `DATA_DIR` untuk memilih lokasi direktori data yang berbeza.

<!-- -->

> **Nota:** `npm install` auto menjana `.env` daripada `.env.example` pada larian pertama. Pemasangan seterusnya tidak akan menimpa `.env` sedia ada, jadi penyesuaian dikekalkan. Untuk menyemai semula, padam `.env` sebelum dijalankan semula.

### Docker

Lihat [Panduan Docker](./DOCKER_GUIDE.md) untuk persediaan Docker lengkap termasuk profil Karang dan Caddy HTTPS.

### Apl Desktop (Electron)

OmniRoute menghantar pembungkus desktop yang dibina pada Electron 41 + pembina elektron 26.10. Skrip tersedia (akar ruang kerja):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Keluaran pemasang desktop dilampirkan pada Keluaran GitHub. Untuk menyelam dalam Electron penuh (tandatangan, jambatan IPC, distro), lihat [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Pelayan tanpa kepala (CI/automation)

Untuk persediaan tanpa pengawasan (Docker, Kubernetes, CI), gunakan:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Digabungkan dengan env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, dsb.), ini membolehkan anda memutarkan contoh OmniRoute boleh skrip sepenuhnya.

### CLI Pilihan

| Perintah                | Penerangan                                                               |
| ----------------------- | ------------------------------------------------------------------------ |
| `omniroute`             | Mulakan pelayan (`PORT=20128`, API dan papan pemuka pada port yang sama) |
| `omniroute setup`       | Memandu CLI onboarding untuk kata laluan dan pembekal pertama            |
| `omniroute doctor`      | Jalankan pemeriksaan kesihatan tempatan tanpa memulakan pelayan          |
| `omniroute providers`   | Temui, senaraikan, sahkan dan uji pembekal daripada CLI                  |
| `omniroute config`      | konfigurasi alat CLI senarai —, dapatkan, tetapkan, sahkan konfigurasi   |
| `omniroute status`      | Papan pemuka status luar talian versi —, DB, alatan, konfigurasi         |
| `omniroute logs`        | Log penggunaan strim daripada API (menyokong `--follow`)                 |
| `omniroute update`      | Semak atau gunakan kemas kini OmniRoute                                  |
| `omniroute provider`    | Urus sambungan pembekal — tambah, senaraikan, alih keluar, uji, lalai    |
| `omniroute --port 3000` | Tetapkan port canonical/API kepada 3000                                  |
| `omniroute --mcp`       | Mulakan pelayan MCP (pengangkutan stdio)                                 |
| `omniroute --no-open`   | Jangan buka penyemak imbas secara automatik                              |
| `omniroute --help`      | Tunjukkan bantuan                                                        |

Persediaan tanpa kepala boleh diskripkan dengan bendera atau pembolehubah persekitaran:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Jalankan diagnostik tempatan tanpa membuka papan pemuka:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Urus penyedia daripada SSH atau skrip tanpa membuka papan pemuka:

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

### 1) Sambungkan Pembekal dan Cipta Kunci API

1. Buka Papan Pemuka → `Providers` dan sambungkan sekurang-kurangnya satu pembekal ( kunci OAuth atau API ).
2. Buka Papan Pemuka → `Endpoints` dan buat kunci API.
3. (Pilihan) Buka Papan Pemuka → `Combos` dan tetapkan rantaian sandaran anda.

### 2) Halakan Alat Pengekodan Anda

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Jika editor anda tidak boleh menghantar `Authorization: Bearer ...`, gunakan asas keserasian token sebagai ganti:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Log permintaan dan sejarah penggunaan menyimpan laluan ini dengan `[redacted]` sebagai ganti kunci. Proksi terbalik atau log akses di hadapan OmniRoute masih melihat URL penuh, jadi lebih suka pengepala `Authorization` apabila editor boleh menghantarnya.

Berfungsi dengan Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode dan SDKs yang serasi dengan OpenAI.

#### Autokonfigurasi dengan `setup-*`

Daripada menampal URL asas dan kunci dengan tangan, biarkan OmniRoute menulis konfigurasi setiap alat sendiri daripada katalog model langsung. Satu arahan setiap alat:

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

Masing-masing menerima `--remote <url> --api-key <key>` untuk mengkonfigurasi alat setempat terhadap a** jauh** OmniRoute, tambah `--dry-run` untuk pratonton. Untuk melancarkan CLI dengan env yang betul disuntik dan tiada konfigurasi ditulis sama sekali, gunakan pelancar generik `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); pelancar per-alatan warisan `omniroute launch` (Claude Code) dan `omniroute launch-codex` (Codex) kekal tersedia.

Untuk jadual penuh (apa yang ditulis oleh setiap arahan, setiap bendera, tempatan vs jauh, konvensyen `/v1` URL asas), lihat** [CLI Integrasi](./CLI-INTEGRATIONS.md)** .

Untuk konfigurasi setiap alat terperinci (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot dan banyak lagi), lihat khusus** [Panduan Alat CLI](../reference/CLI-TOOLS.md)** .

---

## Persediaan Protokol (MCP + A2A)

### Persediaan MCP (Protokol Konteks Model)

Mulakan pengangkutan MCP dalam mod stdio:

```bash
omniroute --mcp
```

Aliran pengesahan yang disyorkan:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP Konfigurasi Pelanggan

**Claude Code:**

Claude Code menyambung melalui HTTP, yang `omniroute --mcp` (stdio) tidak bermula. Pengangkutan HTTP dimatikan secara lalai: dayakannya pada pelayan yang sedang berjalan dahulu. Apabila log masuk papan pemuka didayakan, permintaan tanpa bukti kelayakan mendapat `401`, jadi luluskan kunci API yang memegang `mcp:connect` (atau `manage`); kunci tanpa `manage`/`admin` juga memerlukan setiap skop alat (lihat [MCP Server → MCP skop alat](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Tambahkan pada tetapan MCP anda (stdio, dengan kunci supaya pemanggil mempunyai prinsipal):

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

Atau, apabila `mcpTransport` ialah `streamable-http` (tetapkan pada `/dashboard/mcp` atau dengan `omniroute mcp enable --transport streamable-http`), halakan entri pelayan MCP jauh pelanggan pada `http://localhost:20128/api/mcp/stream`.

Kunci bergerak sebagai `Authorization: Bearer <api-key>` (lihat [MCP Server → Akses jauh](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) untuk hos jauh; kunci jauh memerlukan `mcp:connect` serta skop read/write ).

**Dokumentasi MCP penuh:** [MCP Pelayan README](../../open-sse/mcp-server/README.md) alat —, konfigurasi IDE, pelanggan Python/TS/Go. Rujukan operator untuk alat CCR/dedup mampatan (penanda, prasyarat, skop setiap alat, penomboran dapatkan semula, diagnostik): [Enjin Mampatan → Prasyarat / panduan pengendali](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A Persediaan (Protokol Agen-ke-Ejen)

Sahkan Kad Ejen:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Hantar tugasan:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Dokumentasi A2A penuh:** [A2A Pelayan README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, kemahiran, penstriman, kitaran hayat tugas.

---

## Konfigurasi tamat masa

### Masa tamat Asas

Untuk kebanyakan penggunaan, anda hanya memerlukan dua pembolehubah ini:

| Pembolehubah             | Lalai                         | Tujuan                                                                                                                                                           |
| ------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                      | Garis dasar dikongsi untuk tamat masa permulaan respons huluan, tamat masa Undici tersembunyi, permintaan cap jari TLS dan tamat masa request/proxy jambatan API |
| `STREAM_IDLE_TIMEOUT_MS` | mewarisi `REQUEST_TIMEOUT_MS` | Jurang maksimum antara bahagian penstriman sebelum OmniRoute membatalkan strim SSE                                                                               |

Keserasian ke belakang dikekalkan: `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS`, dan vars tamat masa setiap lapisan yang lain masih berfungsi dan mengatasi garis dasar yang dikongsi.

### Nota Khusus Pembekal

Untuk Claude Code-compatible upstreams (`anthropic-compatible-cc-*`), OmniRoute memperoleh pengepala `X-Stainless-Timeout` keluar daripada tamat masa pengambilan yang diselesaikan supaya tamat masa baca pihak penyedia kekal sejajar dengan konfigurasi env anda.

Untuk proksi songsang yang serasi Claude Code pihak ketiga, OmniRoute mengekalkan set `anthropic-beta` lalai yang konservatif dan, apabila `Client Cache Control` dibiarkan pada `Auto`, hanya memajukan penanda `cache_control` yang disediakan oleh pelanggan. Dayakan togol setiap sambungan "Dayakan beta pemikiran suntingan" hanya apabila aliran huluan secara khusus memerlukan aliran pemikiran Claude yang disunting.

### Penggantian Tamat Masa Lanjutan

| Pembolehubah                             | Lalai                                       | Tujuan                                                                           |
| ---------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | mewarisi `REQUEST_TIMEOUT_MS`               | Tamat masa permulaan respons huluan digunakan sehingga pengepala respons tiba    |
| `FETCH_HEADERS_TIMEOUT_MS`               | mewarisi `FETCH_TIMEOUT_MS`                 | Had masa Undici untuk menerima pengepala respons huluan                          |
| `FETCH_BODY_TIMEOUT_MS`                  | mewarisi `FETCH_TIMEOUT_MS`                 | Had masa Undici antara ketulan badan hulu (`0` menyahdayakannya)                 |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Undici TCP connect tamat masa                                                    |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Tamat masa soket simpan-hidup terbiar Undici                                     |
| `TLS_CLIENT_TIMEOUT_MS`                  | mewarisi `FETCH_TIMEOUT_MS`                 | Tamat masa untuk permintaan cap jari TLS dibuat melalui `wreq-js`                |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | mewarisi `REQUEST_TIMEOUT_MS` atau `600000` | Tamat masa untuk pemajuan proksi `/v1` dari port API ke port papan pemuka        |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Permintaan masuk tamat masa pada pelayan jambatan API                            |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Tamat masa pengepala masuk pada pelayan jambatan API                             |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Simpan-hidup tamat masa pada pelayan jambatan API                                |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Tamat masa ketidakaktifan soket pada pelayan jambatan API (`0` menyahdayakannya) |

> **Nota:** Untuk permintaan penstriman, `FETCH_TIMEOUT_MS` hanya meliputi persediaan sambungan / menunggu respons huluan pertama. Setelah strim aktif, OmniRoute hanya akan menggugurkan pada gerai sebenar (`STREAM_IDLE_TIMEOUT_MS`) atau badan Undici tidak aktif (`FETCH_BODY_TIMEOUT_MS`).

### Keserasian Proksi Songsang

Jika anda menjalankan OmniRoute di belakang Nginx, Caddy, Cloudflare, atau proksi terbalik yang lain, pastikan tamat masa proksi juga lebih tinggi daripada tamat masa OmniRoute stream/fetch anda.

Proksi juga memotong sambungan yang senyap terlalu lama. Berapa lama jawapan kekal senyap bergantung pada jenisnya:

- A** aliran** tidak senyap. OmniRoute menghantar degupan jantung setiap 15 saat (`SSE_HEARTBEAT_INTERVAL_MS`, `0` mematikannya). Ia ialah Anthropic `ping`, bahagian OpenAI tanpa pilihan (sebahagian kosong pada laluan Gemini ) atau peristiwa `response.in_progress` Responses. Untuk format strim lain, degupan jantung ialah baris ulasan `:` dan ia dihantar hanya apabila `OMNIROUTE_SSE_COMMENTS=on`.
- A** bukan penstriman** jawapan diam sehingga siap. OmniRoute tidak menghantar apa-apa pada masa itu melainkan anda menetapkan `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Ia terpakai kepada `/v1/messages`, `/v1/responses` dan `/v1/chat/completions`.

Isyarat ini tidak ditambahkan apabila kereta sampingan Bifrost, atau pembekal yang ditetapkan dalam `OMNIROUTE_SELF_HOSTED_PROVIDERS`, menjawab `/v1/chat/completions` atau apabila Bifrost menstrim `/v1/messages`. Di sana, tetapkan had proksi di atas senyap paling lama di hulu.

| had                                        | Apa yang dipotong                                                | apa nak buat                                                                                                                                                                                                                                                           |
| ------------------------------------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (lalai 60 saat) | Sambungan tanpa bait daripada OmniRoute selama itu               | Strim kekal terbuka kerana degupan jantung. Untuk jawapan bukan penstriman, tetapkannya di atas jawapan anda yang paling perlahan atau tetapkan `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Panduan VM](../ops/VM_DEPLOYMENT_GUIDE.md) menggunakan `600s`.                    |
| Cloudflare (ralat 524)                     | Sambungan tanpa bait daripada OmniRoute selama 125 saat          | Tetapkan `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Lepas tu OmniRoute hantar `200` dulu. Ralat lewat kemudiannya tiba sebagai badan ralat JSON di bawah `200` itu. Hanya zon Perusahaan boleh menaikkan had, sehingga 6,000 saat.                                      |
| `requestTimeout` pelayan utama             | Permintaan yang pelanggan belum selesai menghantar selepas 300 s | tiada apa. Ia adalah lalai Nod, dan OmniRoute tidak menetapkannya pada pelayan utama. Ia tidak memotong permintaan yang lengkap dan menunggu jawapan yang perlahan. Dalam mod split-port port API menggunakan `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (jadual di atas). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` dimatikan secara lalai. Lihat [ENVIRONMENT.md](../reference/ENVIRONMENT.md) untuk teks penuh.

---

## Mod Port Berasingan

Jalankan API dan Papan Pemuka pada port berasingan untuk senario lanjutan (proksi songsang, rangkaian kontena):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:           http://localhost:20128/v1
# Papan Pemuka: http://localhost:20129
```

---

## Templat Linux (xbps-src) tidak sah

Untuk pengguna Void Linux, anda boleh membina pakej asli menggunakan `xbps-src`. Simpan blok ini sebagai `srcpkgs/omniroute/template`:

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

## Mengemas kini

Langkah-langkah ini mengemas kini npm install global (`npm install -g omniroute`). Perintah `omniroute update` menjalankan `npm install -g`.

1. **Sandarkan data anda.** Kemas kini membuat salinan fail program CLI sahaja. Ia tidak menyalin pangkalan data anda.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Semak versi baharu.**

   ```bash
   omniroute update --check
   ```

   Kod keluar ialah `0` apabila anda dikemas kini. Ia adalah `1` apabila versi yang lebih baharu wujud, atau apabila versi terkini tidak boleh dibaca.

3. **Gunakan kemas kini.**

   ```bash
   omniroute update --apply
   ```

   `--apply` tidak meminta pengesahan. Tambah `--dry-run` sebaliknya untuk melihat arahan pemasangan tanpa menjalankannya. Untuk mengemas kini dengan tangan, jalankan arahan yang sama yang dijalankan oleh pengemas kini:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Mulakan semula pelayan.** Pelayan yang sedang berjalan mengekalkan versi lama sehingga ia dimulakan semula.

   ```bash
   omniroute restart
   ```

   Jika anda memulakan pelayan dengan `--port`, berikan `--port` yang sama di sini. Jika systemd atau pm2 menjalankan pelayan, mulakan semula dengan alat itu.

Untuk mendapatkan pemulihan automatik, tambahkan bendera pada kemas kini itu sendiri: `omniroute update --apply --rollback-on-failure`. Jika versi baharu tidak bermula, pengemas kini meletakkan versi sebelumnya dan datanya kembali. Bendera tidak membaiki kemas kini yang telah gagal tanpanya. Ia berfungsi untuk npm install global pada Linux dengan perkhidmatan daemon. Lihat [Memulihkan daripada kemas kini yang gagal](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Untuk memulihkan sandaran data, hentikan pelayan dahulu. `omniroute restore` enggan berlari semasa pelayan sedang aktif.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Menyahpasang

| Perintah                 | Tindakan                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Mengalih keluar aplikasi sistem tetapi **mengekalkan DB dan konfigurasi anda** dalam `~/.omniroute`. |
| `npm run uninstall:full` | Mengalih keluar aplikasi DAN **memadam semua konfigurasi, kunci dan pangkalan data secara kekal**.   |

> Untuk arahan penyahpasangan terperinci bagi semua kaedah, lihat [UNINSTALL.md](./UNINSTALL.md).
