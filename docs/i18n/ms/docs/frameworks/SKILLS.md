# Skills Framework (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Sumber kebenaran:** `src/lib/skills/` dan `src/app/api/skills/`

OmniRoute mendedahkan rangka kerja Kemahiran yang boleh diperluaskan yang membolehkan model bahasa (dan pengendali) menyusun keupayaan boleh guna semula — daripada pembacaan sistem fail dan permintaan HTTP kepada pelaksanaan kod kotak pasir dan kemahiran pasaran yang dipilih susun.

Kemahiran ialah unit kerja yang ditakrifkan dengan skema dan versi. OmniRoute boleh menyuntik kemahiran sebagai definisi alat ke dalam permintaan keluar, memintas panggilan alat yang datang semula daripada model, menjalankan pengendali yang sepadan dan, pada permintaan bukan penstriman dengan gelung alat milik pelayan dihidupkan, suapkan hasilnya kembali kepada model supaya perbualan boleh diteruskan (lihat [Penstriman dan Gelung Alat Milik Pelayan](#streaming-and-the-server-owned-tool-loop) ). Model tidak pernah melihat pelaksanaan — hanya antara muka alat.

---

## Kemahiran Ejen vs Kemahiran Omni

OmniRoute mempunyai dua sistem kemahiran yang berbeza tetapi saling melengkapi:

| Dimensi                   | **Kemahiran Omni** (doc ini)                                                | **Kemahiran Ejen**                                                                    |
| :------------------------ | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Tujuan                    | suntikan alat LLM perlaksanaan kotak pasir +                                | katalog SKILL.md untuk ditemui dan dimakan oleh ejen luar                             |
| Sumber kebenaran          | pasaran `src/lib/skills/` +                                                 | direktori `src/lib/agentSkills/` + `skills/`                                          |
| Mod masa jalan            | Disuntik ke dalam permintaan keluar, dilaksanakan pada acara panggilan alat | Katalog penurunan harga statik titik akhir penemuan + REST/MCP/A2A                    |
| Siapa yang menggunakannya | OmniRoute sendiri (penghalaan kombo, panggilan LLM masuk)                   | Ejen luar, pelanggan MCP, orkestra A2A                                                |
| Kira                      | Pembolehubah (didorong pasaran)                                             | 45 entri katalog (23 API + 21 CLI + 1 konfigurasi)                                    |
| Format                    | `SkillDefinition` dengan skema alat pengendali +                            | `SKILL.md` frontmatter + markdown body                                                |
| Penemuan                  | `/api/skills/*` REST + `omniroute_skills_*` MCP                             | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Kemahiran Omni** ialah enjin pelaksanaan — mereka mentakrifkan perkara yang boleh dilakukan oleh OmniRoute apabila LLM memanggil alat.

**Kemahiran Ejen** adalah katalog dokumentasi — yang mereka terangkan kepada ejen luar _cara menggunakan_ OmniRouteREST dan API CLI, dengan fail SKILL.md berstruktur yang boleh disalurkan terus ke gesaan ejen.

Untuk katalog Kemahiran Ejen, penjana, alat MCP dan kemahiran A2A, lihat [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Konsep

### Sumber Kemahiran

Tiga sumber kemahiran wujud bersama dalam daftar yang sama:

1. **Kemahiran terbina dalam** (`src/lib/skills/builtins.ts`) — dihantar dengan OmniRoute. Merangkumi kes biasa:
   - `file_read`, `file_write` — setiap ruang kerja kotak pasir kunci API di bawah `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — keluar HTTP melalui `safeOutboundFetch` dengan `guard: "public-only"`
   - pembekal carian boleh pasang `web_search` — dengan caching (`executeWebSearch`)
   - `eval_code` — `node` atau `python` kotak pasir Docker
   - `execute_command` — Perintah shell kotak pasir Docker
2. **SkillsMP** (Pasaran OmniRoute ) — diambil daripada `https://skillsmp.com/api/v1/skills/search`. Memerlukan `skillsmpApiKey` dalam Tetapan.
3. **SkillsSH** ( katalog komuniti `skills.sh` ) — diambil daripada `https://skills.sh/api/search`. Tiada pengesahan diperlukan; kandungan SKILL.md ditarik dari GitHub mentah.

Satu "pembekal aktif" mengawal katalog yang dipasang oleh papan pemuka dari (`src/lib/skills/providerSettings.ts`). Tukar di bawah** Tetapan → Memori & Kemahiran** . Lalai: `skillsmp`.

### Identiti Kemahiran

Kemahiran dikunci oleh `name@version` dalam registri dalam memori (`src/lib/skills/registry.ts`). Versi mestilah semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` memahami `^`, `~`, `>`, `>=`, `<`, `<=`, `==` dan kekangan padanan tepat.

### Mod Kemahiran

Setiap kemahiran mempunyai mod masa jalan yang mengawal apabila ia disuntik:

| Mod    | Tingkah laku                                                                             |
| ------ | ---------------------------------------------------------------------------------------- |
| `on`   | Sentiasa disuntik sebagai definisi alat                                                  |
| `off`  | Tidak pernah disuntik, tidak boleh dilaksanakan                                          |
| `auto` | Dinilai terhadap permintaan masuk; disuntik hanya jika skor ≥ `AUTO_MIN_SCORE` (lalai 3) |

`auto` ialah lalai untuk kemahiran yang dipasang di pasaran. `enabled=true` dan `mode="off"` bersama-sama bermaksud "berdaftar tetapi tidak aktif" — menogol `enabled` melalui lajur warisan juga menimpa `mode` supaya laluan kod yang lebih lama kekal konsisten (`src/app/api/skills/[id]/route.ts`).

Kemahiran hanya disuntik ke dalam permintaan yang OmniRoute berjalan tanpa penstriman, jadi permintaan dengan `"stream": true` biasanya tidak mendapat apa-apa, dalam apa jua mod. Lihat [Penstriman dan Gelung Alat Milik Pelayan](#streaming-and-the-server-owned-tool-loop).

### Status (pelaksanaan)

Pelaksanaan kemahiran dijejaki dalam jadual `skill_executions` dengan status berikut (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache Pendaftaran

`SkillRegistry` ialah singleton dengan cache TTL 60 saat (`registry.ts:14`). `loadFromDatabase()` adalah idempoten dan menghapuskan panggilan serentak melalui `pendingLoad`. Sebarang tulis (`register`/`unregister`/`unregisterById`) membatalkan cache. Cari versi melalui `getSkillVersions(name)` dan `resolveVersion(name, constraint)`.

### Suntikan Penyedia-Sedar

`injectSkills()` dalam `src/lib/skills/injection.ts` ialah titik masuk yang menukar kemahiran berdaftar menjadi definisi alat khusus pembekal:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Nama alat dikodkan sebagai `name@version` supaya pengendali boleh memilih versi yang betul apabila model memanggilnya semula.

### AUTO Pemarkahan

Apabila `mode="auto"`, setiap kemahiran calon dijaringkan terhadap konteks permintaan (`scoreAutoSkill()` dalam `injection.ts`):

| isyarat                                                        | mata             |
| -------------------------------------------------------------- | ---------------- |
| Nama kemahiran muncul secara verbatim dalam konteks            | +6               |
| Setiap token nama sepadan dengan token konteks                 | +2               |
| Setiap subrentetan teg sepadan dengan konteks                  | +3               |
| Setiap token penerangan sepadan dengan konteks                 | +1               |
| Sebab latar belakang sepadan dengan token nama                 | + 2 setiap token |
| Sebab latar belakang sepadan dengan teg                        | + 2 setiap token |
| Petunjuk pembekal dalam teg sepadan dengan penyedia permintaan | +2 / −2          |

Kemahiran `AUTO_MAX_SKILLS = 5` teratas dengan `score >= AUTO_MIN_SCORE = 3` disuntik. Ikatan diputuskan dengan `installCount` (desc), kemudian nama abjad (`injection.ts:225-235`).

### Pemintas Panggilan Alat

`handleToolCallExecution()` dalam `src/lib/skills/interception.ts` dipanggil oleh pengendali sembang selepas huluan mengembalikan respons panggilan alat:

1. `extractToolCalls()` membaca bentuk khusus pembekal (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Alias alat terbina dalam (cth `omniroute_web_search` → `web_search`) diselesaikan terlebih dahulu. Pengendali terbina dalam berjalan sebaris.
3. Apa-apa laluan lain melalui `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Keputusan disambung semula ke dalam respons: tatasusunan `tool_results` pada Penyiapan Sembang, item `function_call_output` pada Respons API, dan blok teks pembantu biasa pada Anthropic Mesej, kerana Anthropic menerima sekatan `tool_result` hanya dalam mesej pengguna. Pengecualian ialah `omniroute_web_search`, yang menjadi pasangan `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` dalam konteks pelaksanaan boleh ditetapkan kepada `false` untuk membenarkan hanya pemintasan terbina dalam (digunakan oleh laluan permintaan yang melumpuhkan pengendali yang ditentukan pengguna secara eksplisit).

### Penstriman dan Gelung Alat Milik Pelayan

Kemahiran dan alatan memori terbina dalam hanya disuntik ke dalam permintaan yang OmniRoute menjalankan bukan penstriman (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute memintas alat memanggil hanya pada laluan bukan penstriman, dan pelanggan penstriman menjalankan alatnya sendiri, jadi permintaan dengan `"stream": true` tidak mendapat alat yang disuntik dan tidak pernah diberikan alat yang tidak diisytiharkan. Pengecualian ialah klien API Responses penstriman atau klien Claude yang dihalakan ke Cursor, yang mengisytiharkan alat `web_search` OmniRoute menggantikan dengan sandarannya sendiri: OmniRoute menjalankan permintaan bukan penstriman dan memainkan semula jawapan akhir sebagai SSE (`open-sse/handlers/chatCore.ts`), jadi ia mengikut peraturan bukan penstriman di bawah. Ejen penstriman yang memerlukan kemahiran atau ingatan boleh memanggil mereka melalui MCP sebaliknya, dengan alat `omniroute_skills_*` (lihat [Alat MCP](#mcp-tools) ) dan alat `omniroute_memory_*`.

Pada permintaan bukan penstriman, perkara yang berlaku selepas model memanggil kemahiran yang disuntik bergantung pada bendera ciri `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), yang dimatikan secara lalai:

- **Tandakan dimatikan (lalai).** OmniRoute menjalankan kemahiran dan menambah hasil pada tindak balas, seperti yang diterangkan dalam [Pemintas Panggilan Alat](#tool-call-interception), tetapi ia tidak memanggil model sekali lagi, jadi model tidak pernah melihat hasilnya. Pada Selesai Sembang respons masih berakhir dengan panggilan alat model (`finish_reason: "tool_calls"`) dan membawa output dalam `tool_results`. Untuk meneruskan, pelanggan perlu menghantar semula keputusan itu sendiri.
- **Benderakan dihidupkan.** Untuk Pelengkapan Sembang (`/v1/chat/completions`) dan Anthropic Mesej (`/v1/messages`), OmniRoute menghantar hasil kemahiran kembali kepada model dan mengembalikan jawapan model seterusnya (`src/lib/skills/serverOwnedToolLoop.ts`). Ia membuat paling banyak 3 panggilan susulan (`MAX_FOLLOW_UPS`) dalam belanjawan 120 saat (`LOOP_BUDGET_MS`). Gelung berhenti awal, dan respons membawa hasil kemahiran yang dikumpulkan setakat ini, apabila model juga memanggil alat yang diisytiharkan oleh pelanggan, apabila output alat mencapai had saiznya, atau apabila kiraan susulan atau belanjawan masa kehabisan.

Gelung berjalan hanya untuk dua APIs tersebut. Ia tidak pernah dijalankan untuk permintaan penstriman atau untuk Respons API (`/v1/responses`), apa sahaja yang dinyatakan oleh bendera (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Menjalankannya pada permintaan penstriman dijejaki dalam [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Kotak Pasir Docker

Laluan kod bukan terbina dalam (`eval_code`, `execute_command`) dijalankan di dalam Docker melalui `SandboxRunner` (`src/lib/skills/sandbox.ts`). Setiap bekas dilancarkan dengan:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (apabila readOnly=true)
```

Nilai lalai (`SandboxRunner.DEFAULT_CONFIG`):

| Medan            | Lalai           | Catatan                                                  |
| ---------------- | --------------- | -------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Dibahagikan dengan 1000 sebelum dihantar kepada `--cpus` |
| `memoryLimit`    | 256 MB          | Had mutlak                                               |
| `timeout`        | 30000 ms        | Penamatan lembut melalui `SIGTERM` + `docker kill`       |
| `networkEnabled` | `false`         | Menjadi `--network none`                                 |
| `readOnly`       | `true`          | FS akar baca sahaja; `/tmp` dan `/workspace` ialah tmpfs |

`SandboxRunner.kill(id)` dan `killAll()` didedahkan untuk penutupan; bekas yang sedang berjalan dijejaki dalam `runningContainers: Map<string, ChildProcess>`.

### Pemboleh Ubah Persekitaran Kotak Pasir

Dikonfigurasikan melalui `process.env` dalam `src/lib/skills/builtins.ts`:

| Pemboleh Ubah Persekitaran        | Lalai            | Tujuan                                                                                                  |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Had untuk `file_read` dan `file_write`                                                                  |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Had untuk kandungan respons `http_request`                                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Had untuk stdout/stderr yang dikembalikan kepada pemanggil                                              |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Tamat masa lalai untuk perintah berkotak pasir; dihadkan kepada 60 s                                    |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Kawalan utama untuk trafik keluar. Tetapkan `1` atau `true` bagi membenarkan pengaktifan ikut panggilan |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (lihat di bawah) | Senarai imej Docker yang dibenarkan, dipisahkan dengan koma                                             |

Imej lalai yang dibenarkan: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Sebarang penambahan melalui `SKILLS_ALLOWED_SANDBOX_IMAGES` digabungkan dengan nilai lalai; imej yang tidak dikenali ditolak oleh `normalizeImage()`.

> Catatan: tiada pemboleh ubah persekitaran `SKILLS_EXECUTION_TIMEOUT_MS` yang berasingan. Tamat masa pengendali bukan kotak pasir dikodkan secara tetap kepada 30 s dalam `SkillExecutor` (`executor.ts:13`), tetapi boleh diganti semasa masa jalan melalui `skillExecutor.setTimeout(ms)`.

### Pengasingan Ruang Kerja

`file_read` dan `file_write` menyelesaikan setiap laluan secara relatif kepada ruang kerja bagi setiap kunci API di `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Perentasan laluan (`..`) dan segmen terlarang (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) ditolak sebelum sebarang I/O cakera.

### Pengukuhan HTTP

`http_request` (`builtins.ts:257`):

- Senarai kaedah yang dibenarkan: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Pengepala keluar yang disekat: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Ubah hala dinyahdayakan (`allowRedirect: false`)
- Dihalakan melalui `safeOutboundFetch` dengan `guard: "public-only"` (julat persendirian/gelung balik disekat)
- Respons dipenggal pada `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klien melihat `truncated: true`

---

## Storan

Skema berada dalam dua migrasi:

- `src/lib/db/migrations/016_create_skills.sql` — jadual asas `skills` dan `skill_executions`, dengan indeks pada `(api_key_id, name)` dan `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — menambahkan `mode`, `source_provider`, `tags` (JSON), `install_count` pada `skills`.

`skill_executions.status` dihadkan pada peringkat pangkalan data: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Semua titik akhir hidup di bawah `src/app/api/skills/`. Titik akhir pengurusan (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) memerlukan** pengesahan pengurusan** melalui `requireManagementAuth()`. Aliran marketplace/install menggunakan `isAuthenticated()` yang lebih ringan (sesi atau kunci API ).

| Titik akhir | Kaedah | Tujuan |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Senaraikan kemahiran berdaftar. Menyokong `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, penomboran |
| `/api/skills/[id]` | PUT | Kemas kini `enabled` atau `mode` |
| `/api/skills/[id]` | DELETE | Nyahdaftar mengikut id |
| `/api/skills/install` | POST | Pasang kemahiran tersuai (kod pengendali skema + ) |
| `/api/skills/marketplace` | GET | Cari katalog SkillsMP (mengembalikan lalai popular apabila `q` kosong) |
| `/api/skills/marketplace/install` | POST | Pasang kemahiran SkillsMP (memerlukan pembekal aktif = `skillsmp`) |
| `/api/skills/skillssh` | GET | Cari katalog skills.sh (`?q=&limit=`, dihadkan pada 100) |
| `/api/skills/skillssh/install` | POST | Pasang kemahiran skills.sh (memerlukan pembekal aktif = `skillssh`) |
| `/api/skills/executions` | GET | Sejarah pelaksanaan bernombor (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Laksanakan kemahiran berdaftar ad-hoc |

Titik akhir `POST /api/skills/executions` mengembalikan HTTP `503` dengan `{ error: "Skills execution is disabled..." }` apabila `settings.skillsEnabled === false` (`executor.ts:42-45`). Operator boleh membalikkan suis induk daripada** Tetapan → AI** .

### Contoh: pasang kemahiran tersuai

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

Rentetan `handlerCode` ialah a** carian nama pengendali** — bukan kod boleh laku. Pelaksana memetakannya melalui `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Pemasangan Marketplace menyimpan teks `SKILL.md` dalam medan ini sebaliknya: apabila model memanggil alat sedemikian, OmniRoute mengembalikan teks tersebut sebagai hasil alat, sehingga 32,000 aksara dan dengan notis apabila ia dipotong. Sumber yang dibekalkan pengguna sewenang-wenangnya tidak dinilai dan tiada kod daripada pasaran dilaksanakan.

---

## Alat MCP

Empat alat MCP membalut permukaan kemahiran (`open-sse/mcp-server/tools/skillTools.ts`). Alat-alat ini didaftarkan secara automatik apabila pelayan MCP dimulakan.

| Alat                          | Penerangan                                                           |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | Senaraikan kemahiran, penapis pilihan: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Dayakan/nyahdayakan kemahiran mengikut `skillId`                     |
| `omniroute_skills_execute`    | Laksanakan kemahiran dengan muatan input                             |
| `omniroute_skills_executions` | Sejarah pelaksanaan terkini (lalai 50, maksimum 100)                 |

Lihat [MCP-SERVER.md](./MCP-SERVER.md) untuk persediaan pengangkutan dan penetapan skop.

---

## Menambah Kemahiran Terbina Dalam Baharu

1. **Tentukan pengendali** dalam `src/lib/skills/builtins.ts`. Tandatangan: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Laluan kod kotak pasir?** Panggil `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Gunakan `normalizeImage()` terhadap senarai yang dibenarkan.
3. **Laluan sistem fail?** Sentiasa melalui `resolveWorkspacePath(input, context)` sebelum menyentuh cakera.
4. **Panggilan rangkaian?** Gunakan `safeOutboundFetch` dengan `guard: "public-only"`; bersihkan pengepala melalui `sanitizeHeaders()`.
5. **Daftar** dengan menambah entri pada `builtinSkills`.
6. **Alias alat terbina dalam wayar** (pilihan) dalam `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) jika model huluan mengeluarkan nama yang berbeza.
7. **Ujian** dalam `src/lib/skills/__tests__/` (Vitest).

---

## Menambah Kemahiran Tersuai (Bukan Terbina Dalam)

1. Daftarkan pengendali semasa proses dimulakan:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Masukkan kemahiran melalui `POST /api/skills/install` (medan `handlerCode` mesti sepadan dengan nama pengendali yang didaftarkan).
3. Tukar `mode` kepada `on` atau `auto` melalui `PUT /api/skills/[id]`.

---

## Petua Operasi

- **Suis induk:** `settings.skillsEnabled = false` menyekat semua pelaksanaan dan mengembalikan HTTP `503` pada `/api/skills/executions`. Daftar terus dimuatkan.
- **Sekat keluar rangkaian:** biarkan `SKILLS_SANDBOX_NETWORK_ENABLED` tidak ditetapkan (lalai) untuk pengkotakpasiran yang terasing sepenuhnya daripada rangkaian. `networkEnabled: true` bagi setiap panggilan masih memerlukan get induk.
- **Benarkan imej tertentu:** tetapkan `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` untuk memperluas senarai yang dibenarkan.
- **Audit pelaksanaan:** `/dashboard/skills/executions` dan `omniroute_skills_executions` kedua-duanya menanyakan `skill_executions`. Larian yang berjaya menyertakan `durationMs`; kegagalan menyertakan `errorMessage`.
- **Pembatalan cache:** panggil `skillRegistry.invalidateCache()` selepas pengeditan DB secara manual; jika tidak, tunggu 60 s.
- **Ruang kerja tanpa nama:** apabila `apiKeyId` kosong, semua panggilan dicincang kepada ruang kerja `"anonymous"` yang sama — kod yang mengambil kira perkongsian hendaklah sentiasa menghantar kunci sebenar.

---

## Kitaran Hayat Pelaksanaan (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) ialah a** bujang** yang menguruskan setiap doa kemahiran. Memahami kitaran hayatnya adalah penting untuk menyahpepijat tamat masa, percubaan semula dan keadaan pelaksanaan.

### Kitaran Hayat 5 Peringkat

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

### Konfigurasi Lalai

| Tetapan   | Lalai         | Boleh dikonfigurasikan melalui |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **penting** : Pelaksana ialah — tunggal yang memanggil `setTimeout()` mempengaruhi semua seruan berikutnya di seluruh dunia. Tamat masa setiap kemahiran tidak disokong pada masa ini; jika anda memerlukan tamat masa yang berbeza bagi setiap kemahiran, serahkan proses berasingan atau garpu pelaksana.

### Nilai Status

daripada `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Nota** : Status `TIMEOUT` ditakrifkan dalam enum tetapi ialah** sebenarnya tidak ditulis kepada DB** oleh pelaksanaan pelaksana semasa — tamat masa muncul sebagai `ERROR` dengan mesej `"Skill execution timed out"`. Status enum dikhaskan untuk kegunaan masa hadapan.

### Memeriksa Pelaksanaan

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

### Cuba semula Gelagat

Pelaksana tidak mencuba semula. Kaedah `execute()` membuat satu percubaan. `maxRetries` masih merupakan medan konfigurasi kemahiran (`SkillConfigSchema` dalam `src/lib/skills/schemas.ts`, lalai `3`), tetapi pelaksana tidak membacanya.

Buat masa ini, percubaan semula mesti dilaksanakan di dalam pengendali kemahiran itu sendiri. Kemahiran terbina dalam didaftarkan terhadap pelaksana (cth `registerBuiltinSkills(executor)`); mana-mana pengendali yang anda daftarkan boleh membungkus gelung cuba semula sendiri:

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

## SkillMode Secara Terperinci

Enum `SkillMode` (`src/lib/skills/types.ts`) mengawal **bila dan bagaimana** kemahiran dipanggil:

```ts
enum SkillMode {
  AUTO = "auto", // LLM menentukan masa untuk memanggil kemahiran
  MANUAL = "manual", // Hanya dipanggil melalui permintaan pengguna yang eksplisit
  HYBRID = "hybrid", // Penskoran AUTO + penggantian manual
}
```

> **Nota**: Pangkalan kod mentakrifkan `SkillMode` (AUTO/MANUAL/HYBRID), manakala medan `Skill.mode` menggunakan bentuk yang berbeza (`"on" | "off" | "auto"`). Kedua-duanya berkaitan tetapi tidak sama — `SkillMode` adalah untuk dasar pelaksana, manakala `Skill.mode` adalah untuk pengaktifan setiap kemahiran.

### Masa untuk Menggunakan Setiap Mod

| Mod      | Tingkah laku LLM                                                                                          | Kes penggunaan                                                  |
| -------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `AUTO`   | LLM boleh memanggil kemahiran apabila dianggap perlu                                                      | Kemahiran kegunaan umum (membaca fail, permintaan HTTP)         |
| `MANUAL` | LLM tidak boleh memanggil kemahiran; hanya panggilan API `executeSkill` yang eksplisit boleh memanggilnya | Operasi sensitif (menulis ke pangkalan data, pembayaran)        |
| `HYBRID` | LLM boleh mencadangkan kemahiran; pengguna mesti mengesahkannya                                           | Kemahiran yang mempunyai kesan sampingan tetapi tidak berbahaya |

### Penskoran AUTO

Apabila mod `AUTO` aktif, setiap kemahiran calon diberikan skor berdasarkan konteks
permintaan oleh `scoreAutoSkill()` dalam `src/lib/skills/injection.ts` — sebuah sistem
mata integer aditif (padanan nama kemahiran, pertindihan token nama/tag/perihalan,
petunjuk sebab latar belakang, bonus/penalti petunjuk penyedia). Sebanyak
`AUTO_MAX_SKILLS = 5` kemahiran teratas dengan `score >= AUTO_MIN_SCORE = 3` disuntik sebagai
alat yang boleh dipanggil, dengan skor seri ditentukan oleh `installCount` kemudian nama. Lihat jadual mata penuh
dalam [**Penjanaan Skema Alat → Penskoran AUTO**](#auto-scoring) yang terdahulu dalam
dokumen ini; tiada ambang apungan gaya `0.6` dan tiada penskoran `registry.ts`.

---

## Katalog Kemahiran Terbina dalam

OmniRoute dihantar dengan set susun atur kemahiran terbina dalam (`src/lib/skills/builtins.ts`). Yang paling biasa:

### Kategori Terbina Dalam Lain

| kategori    | Kemahiran                                       | Mod    |
| ----------- | ----------------------------------------------- | ------ |
| Failkan I/O | `file_read`, `file_write`                       | AUTO   |
| HTTP        | `http_request`                                  | AUTO   |
| Cari        | `web_search`                                    | AUTO   |
| Kod Exec    | `eval_code` ( JavaScript/Python kotak pasir )   | HYBRID |
| Sistem      | `execute_command` (pelaksanaan CLI kotak pasir) | MANUAL |

### Menambah Kemahiran Tersuai

Lihat [Plugin SDK & Integrasi Kemahiran](./PLUGIN_SDK.md) untuk cara menambah kemahiran tersuai melalui sistem pemalam.

---

## Lihat Juga

- [MCP-SERVER.md](./MCP-SERVER.md) — pendaftaran alat dan pengangkutan MCP
- [A2A-SERVER.md](./A2A-SERVER.md) — kitar hayat tugas dan penghantaran kemahiran A2A
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — pengenalan untuk pengguna
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — saluran pemprosesan permintaan dan peta komponen
- Sumber: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Ujian: `src/lib/skills/__tests__/integration.test.ts`
