# Contributing to OmniRoute (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Terima kasih atas minat Anda untuk berkontribusi! Panduan ini mencakup semua hal yang Anda perlukan untuk memulai.

Untuk alur kerja resmi bagi setiap perubahan, mulailah dengan
[Alur Utama Kontribusi](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Panduan tersebut memetakan perubahan penyedia, perutean,
UI/UX, i18n, CLI, basis data, serta build/deploy ke kontrak, pengujian terfokus, cakupan CI,
dan langkah-langkah rekonsiliasinya.

---

## Pengaturan Pengembangan

### Prasyarat

- **Node.js** `>=22.22.2 <23`, atau `>=24.0.0 <27` (disarankan: 24 LTS)
- **npm** 10 +

> **Windows dengan Node 24:** gunakan rilis patch 24 LTS saat ini (setidaknya 24.20.0). Rilis sebelumnya dapat dibatalkan setelah pengujian berhasil ketika `--test-force-exit` menutup prosesnya. [Perbaikan Windows libuv](https://github.com/nodejs/node/pull/61999) Node mengatasi kerusakan runtime ini; tetap aktifkan pernyataan pengujian dan pemeriksaan keluar pelari.

- **Git**

### Kloning & Instal

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Gunakan checkout dengan pohon ketergantungannya sendiri untuk instalasi. Untuk mencocokkan versi npm CI, gunakan pin di [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` menyiapkan Bun yang dapat dieksekusi yang terkunci, memverifikasi runtime asli yang diinstal, menyinkronkan `.env`, dan menginstal kait Husky. Siapkan OpenCode yang dapat dieksekusi sebelum menjalankan rangkaian integrasi secara lokal.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Variabel Lingkungan

Jalankan `npm run env:sync` untuk membuat `.env` dari templat atau menambahkan entri yang hilang. Ini menghasilkan garam ID mesin untuk lingkungan baru dan mempertahankan nilai-nilai yang ada. Server menyediakan rahasia kunci JWT dan API pada permulaan pertama.

Variabel kunci untuk pengembangan:

| Variabel               | Default Pengembangan      | Keterangan                                                                                                                     |
| ---------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                   | Pelabuhan server                                                                                                               |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`  | Basis URL untuk frontend                                                                                                       |
| `JWT_SECRET`           | (dihasilkan saat startup) | rahasia penandatanganan JWT                                                                                                    |
| `INITIAL_PASSWORD`     | _(tidak disetel)_         | Kata sandi boot pertama opsional; biarkan tidak disetel untuk wizard orientasi (token bootstrap satu kali di log off-loopback) |
| `APP_LOG_LEVEL`        | `info`                    | Catat tingkat verbositas                                                                                                       |

### Pengaturan Dasbor

Dasbor menyediakan tombol UI untuk fitur yang juga dapat dikonfigurasi melalui variabel lingkungan:

| Mengatur Lokasi       | Beralih                | Keterangan                         |
| --------------------- | ---------------------- | ---------------------------------- |
| Pengaturan → Lanjutan | Modus Debug            | Aktifkan log permintaan debug (UI) |
| Pengaturan → Umum     | Visibilitas Bilah Sisi | bagian sidebar Show/hide           |

Pengaturan ini disimpan dalam database dan bertahan selama restart, mengesampingkan default env var ketika diatur.

### Berjalan Secara Lokal

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

Build kontributor hanya melakukan validasi kompilasi: build ini tidak merakit distribusi mandiri atau membuat aset pengemasan asli opsional. Gunakan build produksi reguler saat Anda perlu memvalidasi paket yang dapat dikirim.

### Bangun Tata Letak Keluaran

| Direktori | Isi                                                                        | Dilacak |
| --------- | -------------------------------------------------------------------------- | ------- |
| `src/`    | Sumber aplikasi (TypeScript / TSX)                                         | Ya      |
| `.build/` | Keluaran — `next build` perantara (gitignored, `distDir = .build/next`)    | TIDAK   |
| `dist/`   | Bundel — yang dapat dikirim dirakit oleh `assembleStandalone` (gitignored) | TIDAK   |

Pipeline build adalah single pass:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` juga membersihkan kedua direktori terlebih dahulu dan menulis `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) sebagai penjaga integritas penerapan.

`npm run build:contributor` menggunakan profil build khusus backend. Ini untuk sementara menghentikan file UI dasbor saat membangun, mempertahankan penangan rute API, dan memulihkan file asli setelah pembuatan. Gunakan `npm run build` untuk perubahan yang memengaruhi dasbor UI atau untuk validasi rilis penuh; profil kontributor bukan pengganti versi rilis.

> **catatan penerapan VPS :** direktori gambar jarak jauh `/usr/lib/node_modules/omniroute/app/` tidak berubah. Keterampilan penyebaran menyinkronkan konten `dist/` ke dalamnya. Hanya jalur keluaran build dalam repo yang dipindahkan (`app/` → `dist/`).

URLs bawaan :

- **Dasbor** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Alur Kerja Git

> ⚠️ **JANGAN PERNAH melakukan commit langsung ke `main`.** Selalu gunakan branch fitur.
>
> **Basis PR:** targetkan branch `release/vX.Y.Z` yang aktif (bukan `main`). Lihat
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) untuk model
> satu branch per rilis + tag saat peluncuran.

```bash
# Buat branch dari ujung rilis aktif (contoh: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... lakukan perubahan ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Buka Pull Request dengan base = release/v3.8.49
```

### Penamaan Branch

| Prefiks     | Tujuan                         |
| ----------- | ------------------------------ |
| `feat/`     | Fitur baru                     |
| `fix/`      | Perbaikan bug                  |
| `refactor/` | Restrukturisasi kode           |
| `docs/`     | Perubahan dokumentasi          |
| `test/`     | Penambahan/perbaikan pengujian |
| `chore/`    | Peralatan, CI, dependensi      |

### Pesan Commit

Ikuti [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: tambahkan circuit breaker untuk pemanggilan penyedia
fix: selesaikan kasus khusus validasi rahasia JWT
docs: perbarui SECURITY.md dengan perlindungan PII
test: tambahkan pengujian unit observabilitas
refactor(db): gabungkan tabel batas laju
```

Cakupan (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Tes Berjalan

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Catatan cakupan:

- `npm run test:coverage` menghapus `coverage/` sebelum menjalankan `c8`. Ini mengukur cakupan sumber untuk rangkaian pengujian unit utama, tidak termasuk `tests/**`, dan mencakup `open-sse/**`.
- Bendera `--check-coverage` -nya menerapkan 60% statements/lines/functions/branches. Itu adalah batas mutlak Aturan Keras 9 di [`AGENTS.md`](../../../AGENTS.md), bukan bilah yang memutuskan permintaan penarikan.
- Bilah pemblokiran adalah ratchet cakupan: metrik `coverage.*` dalam [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), dinilai berdasarkan CI** Cakupan** memeriksa. Baca nilai saat ini dari file itu, bukan dari dokumen: rilis akan memperketatnya dengan `npm run quality:ratchet -- --update`. Lari yang melewati lantai 60% masih bisa gagal dalam ratchet.
- Pada mesin pengembangan biasa, `npm run test:coverage` monolitik mungkin tidak selesai. Seluruh rangkaian menulis puluhan gigabyte cakupan V8 mentah, dan `c8` melipat semuanya di akhir proses. CI tidak menjalankannya seperti itu. Setiap unit shard melipatgandakan cakupannya sendiri, dan tugas Cakupan menggabungkan hasil shard menjadi satu laporan ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), bagian "Cakupan unit: digabungkan per shard" dan "Ratchet cakupan berjalan di `test-coverage`").
- Untuk membaca hasil yang menentukan permintaan tarik, buka** Cakupan** memeriksa. Ringkasan pekerjaan berisi laporan cakupan dan hasil ratchet, dan artefak `coverage-report` berisi `coverage-summary.json` dan `coverage-report.md`. Pekerjaan hanya berjalan ketika setiap unit pecahan berlari dan lolos. Pada permintaan penarikan draf, pada permintaan penarikan, CI diklasifikasikan sebagai tidak memiliki perubahan kode, atau setelah pecahan merah,** Cakupan** ditampilkan sebagai dilewati, tanpa ringkasan atau artefak. Pada permintaan tarik non-draf yang mengubah kode dan dibuka dari cabang repositori ini, file**PR Komentar Liputan** pekerjaan memposting laporan sebagai komentar. Ketika Cakupan tidak berjalan, komentar tersebut mengatakan artefak cakupan tidak tersedia.
- If a PR changes production code in `src/`, `open-sse/`, `electron/`, or `bin/`, it must add or update automated tests in the same PR
- `npm run coverage:report` mencetak laporan rinci file demi file dari cakupan terbaru
- `npm run test:coverage:legacy` mempertahankan metrik lama untuk perbandingan historis
- Lihat `docs/ops/COVERAGE_PLAN.md` untuk peta jalan peningkatan cakupan secara bertahap

### Persyaratan Permintaan Tarik

Sebelum membuka PR, gunakan [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) untuk menjalankan loop terfokus untuk apa yang Anda ubah. Rangkaian unit lengkap (dipecah dalam CI, lihat [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, cakupan lantai dan ratchet (lihat "Catatan Cakupan" di atas), dan pembuatan produksi adalah tanggung jawab CI— menjalankannya secara lokal tidak menambahkan sinyal yang belum diberikan oleh pemeriksaan PR kepada Anda, dan pada mesin yang lebih kecil hal ini dapat memenuhi host (#8084):

- Jalankan file pengujian yang mencakup perubahan Anda: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Jalankan `npm run lint`
- Sertakan atau perbarui pengujian otomatis di PR yang sama setiap kali kode produksi berubah
- Dalam file `node:test`, letakkan setiap `await` tingkat atas (seperti `await import(...)`) sebelum `test()` / `describe()` pertama : di bawah `--test-force-exit`, pengujian yang didaftarkan setelahnya tidak akan pernah berjalan secara diam-diam (#18045; diberlakukan oleh `npm run check:test-tla-order`)
- Sertakan file pengujian yang diubah atau ditambahkan dalam deskripsi PR ketika kode produksi diubah
- Periksa hasil SonarQube di PR ketika rahasia proyek dikonfigurasi di CI

Status tes saat ini:** 122 file pengujian unit** penutup:

- Penyedia penerjemah dan konversi format
- Pembatasan laju, pemutus sirkuit, dan ketahanan
- Cache semantik, idempotensi, pelacakan kemajuan
- Operasi dan skema database (21 modul DB )
- aliran OAuth dan otentikasi
- validasi titik akhir API (Zod v4)
- alat server MCP dan penegakan cakupan
- Sistem Memori dan Keterampilan

---

## Gaya Kode

- **ESLint** — Jalankan `npm run lint` sebelum melakukan commit
- **Prettier** — Diformat otomatis melalui `lint-staged` saat commit (2 spasi, titik koma, tanda kutip ganda, lebar 100 karakter, koma penutup es5)
- **TypeScript** — Semua kode `src/` menggunakan `.ts`/`.tsx`; `open-sse/` menggunakan `.ts`/`.js`; dokumentasikan dengan TSDoc (`@param`, `@returns`, `@throws`)
- **Tanpa `eval()`** — ESLint memberlakukan `no-eval`, `no-implied-eval`, `no-new-func`
- **Validasi Zod** — Gunakan skema Zod v4 untuk semua validasi input API
- **Penamaan**: File = camelCase/kebab-case, komponen = PascalCase, konstanta = UPPER_SNAKE

### Penanganan kesalahan / blok catch kosong

Jangan pernah membiarkan `catch` tanpa penjelasan. Klasifikasikan ke dalam salah satu dari dua kategori (menerapkan
aturan tegas "jangan pernah mengabaikan kesalahan secara diam-diam dalam aliran SSE"):

- **Disengaja (pembersihan/telemetri best-effort milik kita sendiri)** — kegagalan di sini memang diharapkan dan
  tidak berbahaya; tambahkan komentar alasan satu baris, tanpa logging (logging pada setiap permintaan merupakan
  gangguan yang ingin dihindari oleh konvensi ini).

  ```ts
  } catch {} // menutup controller yang sudah ditutup setelah klien terputus memang diharapkan
  ```

- **Harus dicatat (kode eksternal/yang disediakan pemanggil, atau pengabaian mengubah alur kontrol)** — pertahankan
  catch (jangan pernah membiarkannya merusak aliran), tetapi keluarkan `console.debug`/`warn` kontekstual agar
  kegagalan dapat ditemukan.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Lihat `open-sse/utils/stream.ts` dan `open-sse/utils/streamHandler.ts` untuk contoh penerapannya.

---

## Struktur Proyek

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Menambahkan Provider Baru

### Langkah 1: Daftarkan Konstanta Provider

Tambahkan ke `src/shared/constants/providers.ts` — divalidasi dengan Zod saat modul dimuat.

### Langkah 2: Tambahkan Executor (jika memerlukan logika khusus)

Buat executor di `open-sse/executors/your-provider.ts` dengan memperluas executor dasar.

### Langkah 3: Tambahkan Translator (jika formatnya bukan OpenAI)

Buat translator permintaan/respons di `open-sse/translator/`.

### Langkah 4: Tambahkan Konfigurasi OAuth (jika berbasis OAuth)

Tambahkan kredensial OAuth di `src/lib/oauth/constants/oauth.ts` dan layanan di `src/lib/oauth/services/`.

Jika provider upstream mendistribusikan `client_id`/secret OAuth publik atau kunci Firebase Web API di dalam CLI publik / bundle browser-nya, **jangan** menyematkannya sebagai literal string. Gunakan `resolvePublicCred()` dari `open-sse/utils/publicCreds.ts` dan tambahkan entri byte yang disamarkan ke `EMBEDDED_DEFAULTS`. Alur kerja wajib selengkapnya didokumentasikan di [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Di dalam handler/executor, pesan kesalahan yang sampai ke klien harus diproses melalui `buildErrorBody()` / `sanitizeErrorMessage()` dari `open-sse/utils/error.ts` — jangan pernah memasukkan `err.stack` atau `err.message` mentah ke dalam body Response. Lihat [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Langkah 5: Daftarkan Model

Tambahkan definisi model di `open-sse/config/providerRegistry.ts`.

### Langkah 6: Tambahkan Pengujian

Tulis pengujian unit di `tests/unit/` yang sekurang-kurangnya mencakup:

- Pendaftaran provider
- Translasi permintaan/respons
- Penanganan kesalahan

---

## Perbaiki paket gratis dalam 10 menit

1. Buka halaman resmi penyedia. Salin kalimat atau kolom JSON yang menunjukkan perubahan.
2. Temukan baris di `open-sse/config/freeModelCatalog.data.ts`. Perbarui `monthlyTokens`, `freeType`, atau IDs sesuai kebutuhan. Perbarui komentar `// evidence:` dengan URL, tanggal, dan kutipan. Setel `FREE_CATALOG_CURATED_AT` ke tanggal Anda memeriksa sumbernya.
3. Untuk baris yang masih memberikan akses gratis, jalankan helper dengan penyedia dan model yang diperbarui IDs dan sumber resmi URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Tambahkan JSON ke array `evidence` di `config/quality/free-catalog-evidence.json`, ganti entri apa pun untuk baris itu. Isi setiap `TODO` dengan kutipan sumber jika diminta, ringkasan, batasan, dan nama atau pegangan GitHub Anda. Hapus kunci lama baris dari `debt` jika ada. Hapus catatan usang untuk model IDs yang telah dihapus, diganti namanya, atau ditandai `discontinued`.

4. Di PR yang sama, perbarui probe penyedia di `scripts/quality/catalog-drift/manifest.json`. Perbarui frasa yang diharapkan atau pernyataan JSON, `excerpt.sha256_16`, dan `backs` sebagaimana berlaku. Tambahkan pemeriksaan jika penyedia tidak memilikinya. Gunakan GET publik ke halaman atau API di domain penyedia sendiri. Jika sumber saat ini bertentangan dengan katalog dan perbaikan harus menunggu, jangan ubah `backs` untuk menyembunyikannya. Katakan demikian di terbitan dan di deskripsi PR. Jika probe masih mendeteksi perubahan yang sama setelah masalah ditutup sebagai selesai, detektor berkomentar bahwa probe masih melihat garis dasar yang lama.
5. Jalankan kedua pemeriksaan.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Buka PR dan tambahkan `Closes #<issue>` ke deskripsinya.

[Laporkan perubahan pada paket gratis](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Saat penulisan masalah diaktifkan, detektor harian membuka masalah `catalog-drift` yang dapat diambil oleh siapa saja.

---

## Daftar Periksa Pull Request

- [ ] Pengujian lulus (`npm test`)
- [ ] Linting lulus (`npm run lint`)
- [ ] Build berhasil (`npm run build`)
- [ ] Tipe TypeScript ditambahkan untuk fungsi dan antarmuka publik baru
- [ ] Tidak ada rahasia atau nilai fallback yang di-hardcode
- [ ] Kredensial upstream publik disematkan melalui `resolvePublicCred()` (lihat [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), tidak pernah sebagai literal
- [ ] Respons kesalahan diproses melalui `buildErrorBody()` / `sanitizeErrorMessage()` — tidak ada stack trace mentah dalam isi respons (lihat [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Perintah shell (`exec` / `spawn`) meneruskan nilai runtime melalui `env`, bukan melalui interpolasi string
- [ ] Semua input divalidasi dengan skema Zod
- [ ] **Fragmen** changelog ditambahkan di bawah `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` untuk perubahan yang terlihat oleh pengguna (lihat [`changelog.d/README.md`](../../../changelog.d/README.md)) — **jangan** mengedit `CHANGELOG.md` secara langsung; fragmen diagregasikan saat rilis dan tidak pernah berkonflik antar-PR
- [ ] Dokumentasi diperbarui (jika berlaku)
- [ ] Tidak ada peringatan CodeQL / Secret-Scanning baru yang dibuka, atau setiap peringatan ditolak dengan justifikasi teknis yang merujuk pada dokumen `docs/security/` yang relevan
- [ ] Rute yang menjalankan proses turunan (`/api/mcp/`, `/api/cli-tools/runtime/`) diklasifikasikan sebagai `isLocalOnlyPath()` dalam `src/server/authz/routeGuard.ts` — lihat [Aturan Ketat #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Tidak ada trailer `Co-authored-by` dari AI/bot dalam pesan commit (Aturan Ketat #16) — kolaborator manusia yang karyanya digunakan kembali diberi kredit dengan trailer standar `Co-authored-by: Name <email>`

---

## Rilis

Rilis dikelola melalui alur kerja `/generate-release`. Saat GitHub Release baru dibuat, paket akan **secara otomatis dipublikasikan ke npm** melalui GitHub Actions.

Untuk deployment VPS, gunakan `npm run build:release` (bukan `npm run build`) — perintah ini melakukan build ulang secara bersih, menyusun bundle ke dalam `dist/`, dan menulis sentinel `dist/BUILD_SHA`.
Kemudian gunakan skill `/deploy-vps-*-cc` yang menyinkronkan `dist/` melalui rsync ke direktori `app/` jarak jauh.

---

## Mendapatkan Bantuan

- **Arsitektur** : Lihat [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Referensi API** : Lihat [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Dokumen keamanan** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Dokumen operasi** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Masalah** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
