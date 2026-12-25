# Skills Framework (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Sumber kebenaran:** `src/lib/skills/` dan `src/app/api/skills/`

OmniRoute memperlihatkan kerangka Keterampilan yang dapat diperluas yang memungkinkan model bahasa (dan operator) menyusun kemampuan yang dapat digunakan kembali — dari pembacaan sistem file dan permintaan HTTP hingga eksekusi kode sandbox dan keterampilan pasar yang dikurasi.

Keterampilan adalah unit kerja yang berversi dan ditentukan skema. OmniRoute dapat memasukkan keterampilan sebagai definisi alat ke dalam permintaan keluar, mencegat panggilan alat yang kembali dari model, menjalankan pengendali yang cocok, dan, pada permintaan non-streaming dengan putaran alat milik server diaktifkan, memasukkan hasilnya kembali ke model sehingga percakapan dapat dilanjutkan (lihat [Streaming dan Perulangan Alat Milik Server](#streaming-and-the-server-owned-tool-loop) ). Model tidak pernah melihat implementasi — hanya antarmuka alat.

---

## Keterampilan Agen vs Keterampilan Omni

OmniRoute memiliki dua sistem keterampilan yang berbeda namun saling melengkapi:

| Dimensi                   | **Keterampilan Omni** (dokumen ini)                                             | **Keterampilan Agen**                                                                 |
| :------------------------ | :------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------ |
| Tujuan                    | injeksi alat LLM eksekusi sandbox +                                             | Katalog SKILL.md untuk ditemukan dan dikonsumsi oleh agen eksternal                   |
| Sumber kebenaran          | pasar `src/lib/skills/` +                                                       | direktori `src/lib/agentSkills/` + `skills/`                                          |
| Mode waktu proses         | Dimasukkan ke dalam permintaan keluar, dieksekusi pada peristiwa panggilan alat | Katalog penurunan harga statis titik akhir penemuan + REST/MCP/A2A                    |
| Siapa yang menggunakannya | OmniRoute itu sendiri (perutean kombo, panggilan LLM masuk)                     | Agen eksternal, klien MCP, orkestrator A2A                                            |
| Menghitung                | Variabel (didorong oleh pasar)                                                  | 45 entri katalog (23 API + 21 CLI + 1 config)                                         |
| Format                    | `SkillDefinition` dengan skema alat penangan +                                  | `SKILL.md` frontmatter + penurunan harga badan                                        |
| Penemuan                  | `/api/skills/*` REST + `omniroute_skills_*` MCP                                 | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Keterampilan Omni** adalah mesin eksekusi — mereka menentukan apa yang OmniRoute _dapat lakukan_ ketika LLM memanggil suatu alat.

**Keterampilan Agen** adalah katalog dokumentasi — yang mereka jelaskan kepada agen eksternal _cara menggunakan_ OmniRouteREST dan API CLI, dengan file SKILL.md terstruktur yang dapat dimasukkan langsung ke perintah agen.

Untuk katalog Keahlian Agen, generator, alat MCP, dan keterampilan A2A, lihat [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Konsep

### Sumber Keterampilan

Tiga sumber keterampilan hidup berdampingan dalam registri yang sama:

1. **Keterampilan bawaan** (`src/lib/skills/builtins.ts`) — dikirimkan bersama OmniRoute. Tutupi kasus-kasus umum:
   - `file_read`, `file_write` — ruang kerja sandbox per kunci API di bawah `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — keluar HTTP melalui `safeOutboundFetch` dengan `guard: "public-only"`
   - `web_search` — penyedia pencarian pluggable dengan caching (`executeWebSearch`)
   - `eval_code` — Eksekusi `node` atau `python` dengan sandbox Docker
   - `execute_command` — Perintah shell dengan kotak pasir Docker
2. **SkillsMP** ( OmniRoute Marketplace) — diambil dari `https://skillsmp.com/api/v1/skills/search`. Membutuhkan `skillsmpApiKey` di Pengaturan.
3. **SkillsSH** (katalog komunitas `skills.sh` ) — diambil dari `https://skills.sh/api/search`. Tidak diperlukan autentikasi; konten SKILL.md diambil dari GitHub mentah.

Satu "penyedia aktif" mengontrol dari katalog mana dasbor dipasang (`src/lib/skills/providerSettings.ts`). Ganti ke bawah** Pengaturan → Memori & Keterampilan** . Bawaan: `skillsmp`.

### Identitas Keterampilan

Keterampilan dikunci oleh `name@version` di registri dalam memori (`src/lib/skills/registry.ts`). Versi harus semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` memahami `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, dan batasan pencocokan tepat.

### Modus Keterampilan

Setiap skill memiliki mode runtime yang mengontrol kapan disuntikkan:

| Mode   | Perilaku                                                                                                |
| ------ | ------------------------------------------------------------------------------------------------------- |
| `on`   | Selalu disuntikkan sebagai definisi alat                                                                |
| `off`  | Tidak pernah disuntikkan, tidak pernah dapat dieksekusi                                                 |
| `auto` | Mencetak gol terhadap permintaan yang masuk; disuntikkan hanya jika skor ≥ `AUTO_MIN_SCORE` (default 3) |

`auto` adalah default untuk keterampilan yang dipasang di pasar. `enabled=true` dan `mode="off"` bersama-sama berarti "terdaftar tetapi tidak aktif" — beralih `enabled` melalui kolom lama juga meningkatkan `mode` sehingga jalur kode lama tetap konsisten (`src/app/api/skills/[id]/route.ts`).

Keterampilan disuntikkan hanya ke dalam permintaan yang OmniRoute jalankan non-streaming, sehingga permintaan dengan `"stream": true` biasanya tidak mendapatkan apa pun, apa pun modenya. Lihat [Streaming dan Tool Loop Milik Server](#streaming-and-the-server-owned-tool-loop).

### Status (eksekusi)

Eksekusi keterampilan dilacak di tabel `skill_executions` dengan status berikut (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Tembolok Registri

`SkillRegistry` adalah singleton dengan cache TTL 60 detik (`registry.ts:14`). `loadFromDatabase()` idempoten dan menghapus panggilan bersamaan melalui `pendingLoad`. Setiap penulisan (`register`/`unregister`/`unregisterById`) akan membuat cache tidak valid. Cari versi melalui `getSkillVersions(name)` dan `resolveVersion(name, constraint)`.

### Injeksi Sadar Penyedia

`injectSkills()` di `src/lib/skills/injection.ts` adalah titik masuk yang mengubah keterampilan terdaftar menjadi definisi alat khusus penyedia:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Nama alat dikodekan sebagai `name@version` sehingga pawang dapat memilih versi yang tepat ketika model memanggilnya kembali.

### AUTO Penilaian

Ketika `mode="auto"`, setiap keterampilan kandidat diberi skor berdasarkan konteks permintaan (`scoreAutoSkill()` di `injection.ts`):

| Sinyal                                                       | Poin          |
| ------------------------------------------------------------ | ------------- |
| Nama keterampilan muncul kata demi kata dalam konteks        | +6            |
| Setiap token nama cocok dengan token konteks                 | +2            |
| Setiap substring tag cocok dengan konteks                    | +3            |
| Setiap token deskripsi cocok dengan konteks                  | +1            |
| Alasan latar belakang cocok dengan token nama                | + 2 per token |
| Alasan latar belakang cocok dengan tag                       | + 2 per token |
| Petunjuk penyedia dalam tag cocok dengan penyedia permintaan | +2 / −2       |

Keterampilan `AUTO_MAX_SKILLS = 5` terbaik dengan `score >= AUTO_MIN_SCORE = 3` disuntikkan. Ikatan diputus oleh `installCount` (desc), lalu nama alfabet (`injection.ts:225-235`).

### Intersepsi Panggilan Alat

`handleToolCallExecution()` di `src/lib/skills/interception.ts` dipanggil oleh pengendali obrolan setelah upstream mengembalikan respons pemanggilan alat:

1. `extractToolCalls()` membaca bentuk khusus penyedia (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Alias alat bawaan (misalnya `omniroute_web_search` → `web_search`) diselesaikan terlebih dahulu. Pengendali bawaan dijalankan secara inline.
3. Ada lagi yang dirutekan `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Hasil disambungkan kembali ke respons: array `tool_results` pada Penyelesaian Obrolan, item `function_call_output` pada Responses API, dan blok teks asisten biasa pada Pesan Anthropic, karena Anthropic hanya menerima blok `tool_result` dalam pesan pengguna. Pengecualiannya adalah `omniroute_web_search`, yang menjadi pasangan `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` dalam konteks eksekusi dapat disetel ke `false` untuk hanya mengizinkan intersepsi bawaan (digunakan oleh jalur permintaan yang secara eksplisit menonaktifkan penangan yang ditentukan pengguna).

### Streaming dan Tool Loop Milik Server

Keterampilan dan alat memori bawaan hanya dimasukkan ke dalam permintaan yang OmniRoute jalankan non-streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute mencegat panggilan alat hanya di jalur non-streaming, dan klien streaming menjalankan alatnya sendiri, sehingga permintaan dengan `"stream": true` tidak mendapatkan alat yang disuntikkan dan tidak pernah menyerahkan alat yang tidak dideklarasikannya. Pengecualiannya adalah klien streaming Responses API, atau klien Claude yang dialihkan ke Cursor, yang mendeklarasikan alat `web_search` OmniRoute gantikan dengan fallbacknya sendiri: OmniRoute menjalankan permintaan non-streaming tersebut dan memutar ulang jawaban akhir sebagai SSE (`open-sse/handlers/chatCore.ts`), sehingga mengikuti aturan non-streaming di bawah. Agen streaming yang membutuhkan keterampilan atau memori dapat memanggil mereka melalui MCP, dengan alat `omniroute_skills_*` (lihat [MCP Tools](#mcp-tools) ) dan alat `omniroute_memory_*`.

Pada permintaan non-streaming, apa yang terjadi setelah model memanggil keterampilan yang disuntikkan bergantung pada tanda fitur `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), yang dinonaktifkan secara default:

- **Tandai tidak aktif (default).** OmniRoute menjalankan keterampilan dan menambahkan hasilnya ke respons, seperti yang dijelaskan dalam [Intersepsi Panggilan Alat](#tool-call-interception), tetapi tidak memanggil model lagi, sehingga model tidak pernah melihat hasilnya. Pada Penyelesaian Obrolan, responsnya masih diakhiri dengan pemanggilan alat model (`finish_reason: "tool_calls"`) dan membawa keluaran dalam `tool_results`. Untuk melanjutkan, klien harus mengirimkan sendiri hasilnya.
- **Tandai.** Untuk Penyelesaian Obrolan (`/v1/chat/completions`) dan Pesan Anthropic (`/v1/messages`), OmniRoute mengirimkan hasil keterampilan kembali ke model dan mengembalikan jawaban model berikutnya (`src/lib/skills/serverOwnedToolLoop.ts`). Itu membuat paling banyak 3 panggilan tindak lanjut (`MAX_FOLLOW_UPS`) dalam anggaran 120 detik (`LOOP_BUDGET_MS`). Perulangan berhenti lebih awal, dan respons membawa hasil keterampilan yang dikumpulkan sejauh ini, saat model juga memanggil alat yang dinyatakan klien, saat keluaran alat mencapai batas ukurannya, atau saat jumlah tindak lanjut atau anggaran waktu habis.

Perulangan hanya berjalan untuk kedua APIs tersebut. Itu tidak pernah berjalan untuk permintaan streaming atau untuk Responses API (`/v1/responses`), apa pun yang tertulis di bendera (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Menjalankannya pada permintaan streaming dilacak di [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox Docker

Jalur kode non-bawaan (`eval_code`, `execute_command`) dijalankan di dalam Docker melalui `SandboxRunner` (`src/lib/skills/sandbox.ts`). Setiap kontainer diluncurkan dengan:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (ketika readOnly=true)
```

Nilai default (`SandboxRunner.DEFAULT_CONFIG`):

| Bidang           | Default         | Catatan                                                  |
| ---------------- | --------------- | -------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Dibagi 1000 sebelum diteruskan ke `--cpus`               |
| `memoryLimit`    | 256 MB          | Batas keras                                              |
| `timeout`        | 30000 ms        | Penghentian lunak melalui `SIGTERM` + `docker kill`      |
| `networkEnabled` | `false`         | Menjadi `--network none`                                 |
| `readOnly`       | `true`          | FS root hanya-baca; `/tmp` dan `/workspace` adalah tmpfs |

`SandboxRunner.kill(id)` dan `killAll()` diekspos untuk penghentian; kontainer yang sedang berjalan dilacak dalam `runningContainers: Map<string, ChildProcess>`.

### Variabel Lingkungan Sandbox

Dikonfigurasi melalui `process.env` di `src/lib/skills/builtins.ts`:

| Variabel Lingkungan               | Default          | Tujuan                                                                                              |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Batas untuk `file_read` dan `file_write`                                                            |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Batas untuk isi respons `http_request`                                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Batas stdout/stderr yang dikembalikan kepada pemanggil                                              |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Batas waktu default untuk perintah dalam sandbox; dibatasi hingga 60 dtk                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Gerbang utama untuk trafik keluar. Atur ke `1` atau `true` untuk mengizinkan aktivasi per panggilan |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (lihat di bawah) | Daftar gambar Docker yang diizinkan, dipisahkan dengan koma                                         |

Gambar yang diizinkan secara default: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Setiap tambahan melalui `SKILLS_ALLOWED_SANDBOX_IMAGES` digabungkan dengan nilai default; gambar yang tidak dikenal ditolak oleh `normalizeImage()`.

> Catatan: tidak ada variabel lingkungan `SKILLS_EXECUTION_TIMEOUT_MS` yang terpisah. Batas waktu pengendali non-sandbox ditetapkan secara permanen ke 30 dtk dalam `SkillExecutor` (`executor.ts:13`), tetapi dapat ditimpa saat runtime melalui `skillExecutor.setTimeout(ms)`.

### Isolasi Ruang Kerja

`file_read` dan `file_write` menyelesaikan setiap jalur relatif terhadap ruang kerja per kunci API di `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Traversal jalur (`..`) dan segmen terlarang (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) ditolak sebelum operasi I/O disk apa pun.

### Penguatan HTTP

`http_request` (`builtins.ts:257`):

- Daftar metode yang diizinkan: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Header keluar yang diblokir: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Pengalihan dinonaktifkan (`allowRedirect: false`)
- Dirutekan melalui `safeOutboundFetch` dengan `guard: "public-only"` (rentang privat/loopback diblokir)
- Respons dipotong pada `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klien melihat `truncated: true`

---

## Penyimpanan

Skema tersedia dalam dua migrasi:

- `src/lib/db/migrations/016_create_skills.sql` — tabel dasar `skills` dan `skill_executions`, dengan indeks pada `(api_key_id, name)` dan `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — menambahkan `mode`, `source_provider`, `tags` (JSON), `install_count` ke `skills`.

`skill_executions.status` dibatasi pada tingkat basis data: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Semua titik akhir berada di bawah `src/app/api/skills/`. Titik akhir manajemen (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) memerlukan** autentikasi manajemen** melalui `requireManagementAuth()`. Aliran marketplace/install menggunakan `isAuthenticated()` yang lebih ringan (tombol sesi atau API ).

| Titik akhir | Metode | Tujuan |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Daftar keterampilan terdaftar. Mendukung `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination |
| `/api/skills/[id]` | PUT | Perbarui `enabled` atau `mode` |
| `/api/skills/[id]` | DELETE | Batalkan pendaftaran berdasarkan id |
| `/api/skills/install` | POST | Instal keterampilan khusus (skema + kode penangan) |
| `/api/skills/marketplace` | GET | Cari katalog SkillsMP (mengembalikan default populer ketika `q` kosong) |
| `/api/skills/marketplace/install` | POST | Instal keterampilan SkillsMP (membutuhkan penyedia aktif = `skillsmp`) |
| `/api/skills/skillssh` | GET | Telusuri katalog skills.sh (`?q=&limit=`, dibatasi hingga 100) |
| `/api/skills/skillssh/install` | POST | Instal keterampilan skills.sh (membutuhkan penyedia aktif = `skillssh`) |
| `/api/skills/executions` | GET | Riwayat eksekusi paginasi (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Jalankan keterampilan terdaftar ad-hoc |

Titik akhir `POST /api/skills/executions` mengembalikan HTTP `503` dengan `{ error: "Skills execution is disabled..." }` ketika `settings.skillsEnabled === false` (`executor.ts:42-45`). Operator dapat mematikan saklar utama** Pengaturan → AI** .

### Contoh: memasang keterampilan khusus

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

String `handlerCode` adalah a** pencarian nama handler** — bukan kode yang dapat dieksekusi. Pelaksana memetakannya melalui `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Penginstalan Marketplace menyimpan teks `SKILL.md` di bidang ini: ketika model memanggil alat tersebut, OmniRoute mengembalikan teks tersebut sebagai hasil alat, hingga 32.000 karakter dan dengan pemberitahuan ketika teks tersebut terpotong. Sumber yang disediakan pengguna secara sewenang-wenang tidak dievaluasi, dan tidak ada kode dari pasar yang dieksekusi.

---

## Alat MCP

Empat alat MCP membungkus antarmuka skill (`open-sse/mcp-server/tools/skillTools.ts`). Alat-alat tersebut didaftarkan secara otomatis saat server MCP dimulai.

| Alat                          | Deskripsi                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Menampilkan daftar skill, dengan filter opsional: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Mengaktifkan/menonaktifkan skill berdasarkan `skillId`                          |
| `omniroute_skills_execute`    | Menjalankan skill dengan payload input                                          |
| `omniroute_skills_executions` | Riwayat eksekusi terbaru (default 50, maksimum 100)                             |

Lihat [MCP-SERVER.md](./MCP-SERVER.md) untuk penyiapan transport dan penetapan cakupan.

---

## Menambahkan Keterampilan Bawaan Baru

1. **Tentukan pengendalinya** di `src/lib/skills/builtins.ts`. Tanda tangan: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Jalur kode dalam kotak pasir?** Hubungi `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Gunakan `normalizeImage()` terhadap daftar yang diizinkan.
3. **Jalur sistem file?** Selalu melewati `resolveWorkspacePath(input, context)` sebelum menyentuh disk.
4. **Panggilan jaringan?** Gunakan `safeOutboundFetch` dengan `guard: "public-only"`; membersihkan header melalui `sanitizeHeaders()`.
5. **Daftar** dengan menambahkan entri ke `builtinSkills`.
6. **Alias alat bawaan kawat** (opsional) di `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) jika model upstream menggunakan nama yang berbeda.
7. **Tes** di `src/lib/skills/__tests__/` (Vitest).

---

## Menambahkan Skill Kustom (Non-Bawaan)

1. Daftarkan handler saat proses dimulai:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Tambahkan skill melalui `POST /api/skills/install` (bidang `handlerCode` harus cocok dengan nama handler yang terdaftar).
3. Alihkan `mode` ke `on` atau `auto` melalui `PUT /api/skills/[id]`.

---

## Kiat Operasional

- **Sakelar utama:** `settings.skillsEnabled = false` memblokir semua eksekusi dan mengembalikan HTTP `503` pada `/api/skills/executions`. Registry tetap dimuat.
- **Batasi akses keluar:** biarkan `SKILLS_SANDBOX_NETWORK_ENABLED` tidak disetel (default) untuk sandbox yang sepenuhnya terisolasi dari jaringan. `networkEnabled: true` per panggilan tetap memerlukan gerbang utama.
- **Izinkan image tertentu:** setel `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` untuk memperluas daftar yang diizinkan.
- **Audit eksekusi:** `/dashboard/skills/executions` dan `omniroute_skills_executions` sama-sama mengueri `skill_executions`. Eksekusi yang berhasil menyertakan `durationMs`; kegagalan menyertakan `errorMessage`.
- **Invalidasi cache:** panggil `skillRegistry.invalidateCache()` setelah pengeditan DB secara manual; jika tidak, tunggu 60 dtk.
- **Workspace anonim:** ketika `apiKeyId` kosong, semua panggilan di-hash ke workspace `"anonymous"` yang sama — kode yang menangani penggunaan bersama harus selalu meneruskan kunci yang sebenarnya.

---

## Siklus Hidup Eksekusi (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) adalah a** lajang** yang mengelola setiap pemanggilan keterampilan. Memahami siklus hidupnya sangat penting untuk waktu tunggu debug, percobaan ulang, dan status eksekusi.

### Siklus Hidup 5 Tahap

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Konfigurasi Bawaan

| Pengaturan | Bawaan         | Dapat dikonfigurasi melalui    |
| ---------- | -------------- | ------------------------------ |
| `timeout`  | `30000` (30an) | `skillExecutor.setTimeout(ms)` |

> **Penting** : Pelaksana adalah pemanggilan — tunggal `setTimeout()` mempengaruhi semua pemanggilan berikutnya secara global. Batas waktu per keterampilan saat ini tidak didukung; jika Anda memerlukan waktu tunggu yang berbeda per keterampilan, kirimkan proses terpisah atau potong pelaksananya.

### Nilai Status

Dari `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Catatan** : Status `TIMEOUT` didefinisikan dalam enum tetapi** tidak sebenarnya ditulis ke DB** oleh implementasi pelaksana saat ini, batas waktu — muncul sebagai `ERROR` dengan pesan `"Skill execution timed out"`. Status enum dicadangkan untuk penggunaan di masa mendatang.

### Memeriksa Eksekusi

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Coba lagi Perilaku

Pelaksana tidak mencoba lagi. Metode `execute()` -nya melakukan satu upaya. `maxRetries` masih merupakan bidang konfigurasi keterampilan (`SkillConfigSchema` di `src/lib/skills/schemas.ts`, default `3`), tetapi pelaksana tidak membacanya.

Untuk saat ini, percobaan ulang harus diterapkan di dalam pengendali keterampilan itu sendiri. Keterampilan bawaan didaftarkan terhadap pelaksana (misalnya `registerBuiltinSkills(executor)`); penangan mana pun yang Anda daftarkan dapat membungkus loop percobaan ulangnya sendiri:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode secara Mendetail

Enum `SkillMode` (`src/lib/skills/types.ts`) mengontrol **kapan dan bagaimana** skill dipanggil:

```ts
enum SkillMode {
  AUTO = "auto", // LLM memutuskan kapan akan memanggil skill
  MANUAL = "manual", // Hanya dipanggil melalui permintaan eksplisit pengguna
  HYBRID = "hybrid", // Penilaian AUTO + pengesampingan manual
}
```

> **Catatan**: Basis kode mendefinisikan `SkillMode` (AUTO/MANUAL/HYBRID), sedangkan bidang `Skill.mode` menggunakan bentuk yang berbeda (`"on" | "off" | "auto"`). Keduanya saling berkaitan, tetapi tidak identik — `SkillMode` digunakan untuk kebijakan eksekutor, sedangkan `Skill.mode` digunakan untuk pengaktifan per skill.

### Kapan Menggunakan Setiap Mode

| Mode     | Perilaku LLM                                                                                          | Kasus penggunaan                                         |
| -------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `AUTO`   | LLM dapat memanggil skill ketika dianggap perlu                                                       | Skill serbaguna (membaca file, permintaan HTTP)          |
| `MANUAL` | LLM tidak dapat memanggil skill; hanya panggilan API `executeSkill` eksplisit yang dapat memanggilnya | Operasi sensitif (penulisan basis data, pembayaran)      |
| `HYBRID` | LLM dapat menyarankan skill; pengguna harus mengonfirmasi                                             | Skill yang memiliki efek samping, tetapi tidak berbahaya |

### Penilaian AUTO

Saat mode `AUTO` aktif, setiap kandidat skill dinilai berdasarkan konteks permintaan
oleh `scoreAutoSkill()` di `src/lib/skills/injection.ts` — sebuah sistem poin
bilangan bulat aditif (kecocokan nama skill, tumpang tindih token nama/tag/deskripsi,
petunjuk alasan latar belakang, bonus/penalti petunjuk penyedia). Sebanyak
`AUTO_MAX_SKILLS = 5` skill teratas dengan `score >= AUTO_MIN_SCORE = 3` disisipkan sebagai
alat yang dapat dipanggil, dengan hasil seri ditentukan berdasarkan `installCount`, lalu nama. Lihat tabel poin lengkap
di [**Pembuatan Skema Alat → Penilaian AUTO**](#auto-scoring) pada bagian sebelumnya dalam
dokumen ini; tidak ada ambang batas bilangan pecahan bergaya `0.6` dan tidak ada penilaian di `registry.ts`.

---

## Katalog Keterampilan Bawaan

OmniRoute dikirimkan dengan serangkaian keterampilan bawaan (`src/lib/skills/builtins.ts`). Yang paling umum:

### Kategori Bawaan Lainnya

| Kategori       | Keterampilan                                       | Mode   |
| -------------- | -------------------------------------------------- | ------ |
| File I/O       | `file_read`, `file_write`                          | AUTO   |
| HTTP           | `http_request`                                     | AUTO   |
| Mencari        | `web_search`                                       | AUTO   |
| Kode Eksekutif | `eval_code` (kotak pasir JavaScript/Python)        | HYBRID |
| Sistem         | `execute_command` (eksekusi CLI dalam kotak pasir) | MANUAL |

### Menambahkan Keterampilan Khusus

Lihat [Plugin SDK & Integrasi Keterampilan](./PLUGIN_SDK.md) untuk mengetahui cara menambahkan keterampilan khusus melalui sistem plugin.

---

## Lihat Juga

- [MCP-SERVER.md](./MCP-SERVER.md) — pendaftaran alat dan transport MCP
- [A2A-SERVER.md](./A2A-SERVER.md) — siklus hidup tugas dan pengiriman keterampilan A2A
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — pengantar bagi pengguna
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — alur permintaan dan peta komponen
- Sumber: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Pengujian: `src/lib/skills/__tests__/integration.test.ts`
