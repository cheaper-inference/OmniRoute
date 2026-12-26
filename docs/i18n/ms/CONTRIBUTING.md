# Contributing to OmniRoute (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Persediaan Pembangunan

### Prasyarat

- **Node.js** `>=22.22.2 <23`, atau `>=24.0.0 <27` (disyorkan: 24 LTS)
- **npm** 10 +

> **Windows dengan Nod 24:** gunakan keluaran patch 24 LTS semasa (sekurang-kurangnya 24.20.0). Keluaran lebih awal boleh dibatalkan selepas ujian berjaya apabila `--test-force-exit` menutup proses. [Pembetulan Windows libuv](https://github.com/nodejs/node/pull/61999) node menangani ranap masa jalan ini; pastikan pernyataan ujian dan semakan keluar pelari didayakan.

- **Git**

### Klon & Pasang

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Gunakan daftar keluar dengan pokok pergantungan sendiri untuk pemasangan. Untuk memadankan versi npm CI, gunakan pin dalam [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` menyediakan Bun boleh laku yang dikunci, mengesahkan masa jalan asli yang dipasang, menyegerakkan `.env` dan memasang cangkuk Husky. Sediakan OpenCode boleh laku sebelum menjalankan suite integrasi secara setempat.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Pembolehubah Persekitaran

Jalankan `npm run env:sync` untuk mencipta `.env` daripada templat atau tambah entri yang tiada. Ia menjana garam ID mesin untuk persekitaran baharu dan mengekalkan nilai sedia ada. Pelayan menyediakan rahsia kunci JWT dan API pada permulaan pertama.

Pembolehubah utama untuk pembangunan:

| Pembolehubah           | Lalai Pembangunan           | Penerangan                                                                                                                        |
| ---------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                     | Port pelayan                                                                                                                      |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`    | Base URL untuk frontend                                                                                                           |
| `JWT_SECRET`           | (dihasilkan pada permulaan) | rahsia tandatangan JWT                                                                                                            |
| `INITIAL_PASSWORD`     | _(tidak ditetapkan)_        | Kata laluan but pertama pilihan; biarkan tidak ditetapkan untuk wizard onboarding (token bootstrap sekali dalam log off-loopback) |
| `APP_LOG_LEVEL`        | `info`                      | Tahap verbositi log                                                                                                               |

### Tetapan Papan Pemuka

Papan pemuka menyediakan togol UI untuk ciri yang juga boleh dikonfigurasikan melalui pembolehubah persekitaran:

| Menetapkan Lokasi  | Togol                 | Penerangan                              |
| ------------------ | --------------------- | --------------------------------------- |
| Tetapan → Lanjutan | Mod Nyahpepijat       | Dayakan log permintaan nyahpepijat (UI) |
| Tetapan → Umum     | Keterlihatan Bar Sisi | bahagian bar sisi Show/hide             |

Tetapan ini disimpan dalam pangkalan data dan berterusan sepanjang permulaan semula, mengatasi lalai env var apabila ditetapkan.

### Berjalan Secara Tempatan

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

Binaan penyumbang melakukan pengesahan kompilasi sahaja: ia tidak memasang pengedaran kendiri atau membina aset pembungkusan asli pilihan. Gunakan binaan pengeluaran biasa apabila anda perlu mengesahkan berkas boleh hantar.

### Bina Susun Atur Output

| Direktori | Kandungan                                                                     | Dijejaki |
| --------- | ----------------------------------------------------------------------------- | -------- |
| `src/`    | Sumber aplikasi (TypeScript / TSX)                                            | ya       |
| `.build/` | Perantaraan — `next build` output (diabaikan, `distDir = .build/next`)        | Tidak    |
| `dist/`   | — himpunan boleh dihantar yang dipasang oleh `assembleStandalone` (diabaikan) | Tidak    |

Saluran paip binaan ialah satu laluan:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` juga membersihkan kedua-dua direktori terlebih dahulu dan menulis `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) sebagai sentinel integriti yang digunakan.

`npm run build:contributor` menggunakan profil binaan hujung belakang sahaja. Ia membuat seketika fail UI papan pemuka semasa membina, mengekalkan pengendali laluan API dan memulihkan fail asal selepas binaan. Gunakan `npm run build` untuk perubahan yang menjejaskan UI papan pemuka atau untuk pengesahan keluaran penuh; profil penyumbang bukan pengganti untuk binaan keluaran.

> **VPS menggunakan nota:** direktori imej jauh `/usr/lib/node_modules/omniroute/app/` tidak berubah. Kemahiran menggunakan menyegerakkan kandungan `dist/` ke dalamnya. Hanya laluan output binaan dalam repo yang dialihkan (`app/` → `dist/`).

URLs lalai :

- **Papan pemuka** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Aliran Kerja Git

> ⚠️ **JANGAN SEKALI-KALI membuat commit terus ke `main`.** Sentiasa gunakan cabang ciri.
>
> **Asas PR:** sasarkan cabang `release/vX.Y.Z` yang aktif (bukan `main`). Lihat
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) untuk model
> satu keluaran bagi setiap cabang + tag semasa pelancaran.

```bash
# Cipta cabang daripada hujung keluaran aktif (contoh: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... buat perubahan ...
git commit -m "feat: terangkan perubahan anda"
git push -u origin feat/your-feature-name
# Buka Pull Request dengan base = release/v3.8.49
```

### Penamaan Cabang

| Awalan      | Tujuan                        |
| ----------- | ----------------------------- |
| `feat/`     | Ciri baharu                   |
| `fix/`      | Pembaikan pepijat             |
| `refactor/` | Penstrukturan semula kod      |
| `docs/`     | Perubahan dokumentasi         |
| `test/`     | Penambahan/pembaikan ujian    |
| `chore/`    | Peralatan, CI, kebergantungan |

### Mesej Commit

Ikuti [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: tambah pemutus litar untuk panggilan penyedia
fix: selesaikan kes pinggir pengesahan rahsia JWT
docs: kemas kini SECURITY.md dengan perlindungan PII
test: tambah ujian unit kebolehcerapan
refactor(db): satukan jadual had kadar
```

Skop (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Menjalankan Ujian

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

Nota liputan:

- `npm run test:coverage` membersihkan `coverage/` sebelum menjalankan `c8`. Ia mengukur liputan sumber untuk suite ujian unit utama, tidak termasuk `tests/**`, dan termasuk `open-sse/**`.
- Bendera `--check-coverage` menguatkuasakan 60% statements/lines/functions/branches. Itulah tingkat mutlak Peraturan Keras 9 dalam [`AGENTS.md`](../../../AGENTS.md), bukan bar yang memutuskan permintaan tarik.
- Bar penyekat ialah ratchet liputan: metrik `coverage.*` dalam [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), dinilai oleh CI** Liputan** semak. Baca nilai semasa daripada fail itu, bukan daripada dokumen: keluaran mengetatkannya dengan `npm run quality:ratchet -- --update`. Larian yang melepasi tingkat 60% masih boleh gagal ratchet.
- Pada mesin pembangunan biasa `npm run test:coverage` monolitik mungkin tidak selesai. Seluruh suite menulis berpuluh-puluh gigabait liputan V8 mentah, dan `c8` melipat kesemuanya pada penghujung larian. CI tidak menjalankannya dengan cara itu. Setiap serpihan unit melipat liputannya sendiri dan tugas Liputan menggabungkan hasil serpihan ke dalam satu laporan ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), bahagian "Liputan unit: digabungkan setiap serpihan" dan "Ratchet liputan berjalan dalam `test-coverage`").
- Untuk membaca keputusan yang menentukan permintaan tarik, bukanya** Liputan** semak. Ringkasan kerja membawa laporan liputan dan hasil ratchet, dan artifak `coverage-report` memegang `coverage-summary.json` dan `coverage-report.md`. Kerja berjalan hanya apabila setiap serpihan unit berlari dan lulus. Pada draf permintaan tarik, atas permintaan tarik CI mengklasifikasikan sebagai tidak mempunyai perubahan kod, atau selepas serpihan merah,** Liputan** menunjukkan sebagai dilangkau, tanpa ringkasan atau artifak. Atas permintaan tarik bukan draf yang menukar kod dan dibuka daripada cawangan repositori ini, the** Ulasan Liputan PR** kerja menyiarkan laporan sebagai ulasan. Apabila Liputan tidak dijalankan, ulasan itu mengatakan artifak liputan tidak tersedia.
- Jika PR menukar kod pengeluaran dalam `src/`, `open-sse/`, `electron/` atau `bin/`, ia mesti menambah atau mengemas kini ujian automatik dalam PR yang sama
- `npm run coverage:report` mencetak laporan fail demi fail terperinci daripada liputan terkini yang dijalankan
- `npm run test:coverage:legacy` mengekalkan metrik lama untuk perbandingan sejarah
- Lihat `docs/ops/COVERAGE_PLAN.md` untuk peta jalan peningkatan liputan berperingkat

### Keperluan Permintaan Tarik

Sebelum membuka PR, gunakan [Laluan Emas Sumbangan](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) untuk menjalankan gelung terfokus untuk perkara yang anda ubah. Suite unit penuh (dipecahkan dalam CI, lihat [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, lantai liputan dan ratchet (lihat "Nota liputan" di atas), dan binaan pengeluaran adalah tanggungjawab CI— menjalankannya secara tempatan tidak menambah isyarat bahawa semakan PR tidak akan memberi anda, dan pada mesin yang lebih kecil ia boleh mengenyangkan hos (#8084):

- Jalankan fail ujian yang merangkumi perubahan anda: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Lari `npm run lint`
- Sertakan atau kemas kini ujian automatik dalam PR yang sama apabila kod pengeluaran berubah
- Dalam fail `node:test`, letakkan setiap `await` peringkat teratas (seperti `await import(...)`) sebelum `test()` / `describe()` pertama : di bawah `--test-force-exit`, ujian yang didaftarkan selepas ia tidak boleh dijalankan secara senyap (#18045; dikuatkuasakan oleh `npm run check:test-tla-order`)
- Sertakan fail ujian yang diubah atau ditambah dalam perihalan PR apabila kod pengeluaran ditukar
- Semak keputusan SonarQube pada PR apabila rahsia projek dikonfigurasikan dalam CI

Status ujian semasa:** 122 unit fail ujian** meliputi:

- Penterjemah penyedia dan penukaran format
- Pengehadan kadar, pemutus litar dan daya tahan
- Cache semantik, idempotensi, penjejakan kemajuan
- Operasi pangkalan data dan skema (21 modul DB )
- aliran OAuth dan pengesahan
- pengesahan titik akhir API (Zod v4)
- alat pelayan MCP dan penguatkuasaan skop
- Sistem ingatan dan Kemahiran

---

## Gaya Kod

- **ESLint** — Jalankan `npm run lint` sebelum melakukan komit
- **Prettier** — Diformat secara automatik melalui `lint-staged` semasa komit (2 ruang, koma bertitik, petikan berganda, lebar 100 aksara, koma di penghujung es5)
- **TypeScript** — Semua kod `src/` menggunakan `.ts`/`.tsx`; `open-sse/` menggunakan `.ts`/`.js`; dokumentasikan dengan TSDoc (`@param`, `@returns`, `@throws`)
- **Tiada `eval()`** — ESLint menguatkuasakan `no-eval`, `no-implied-eval`, `no-new-func`
- **Pengesahan Zod** — Gunakan skema Zod v4 untuk semua pengesahan input API
- **Penamaan**: Fail = camelCase/kebab-case, komponen = PascalCase, pemalar = UPPER_SNAKE

### Pengendalian ralat / blok catch kosong

Jangan sekali-kali membiarkan `catch` tanpa penjelasan. Kelaskannya kepada salah satu daripada dua kategori (melaksanakan peraturan tegas "jangan sekali-kali mengabaikan ralat secara senyap dalam strim SSE"):

- **Disengajakan (pembersihan/telemetri usaha terbaik kita sendiri)** — kegagalan di sini dijangka dan
  tidak berbahaya; tambahkan komen rasional satu baris, tanpa pengelogan (pengelogan pada setiap permintaan ialah
  hingar yang cuba dielakkan oleh konvensyen ini).

  ```ts
  } catch {} // penutupan pengawal yang sudah ditutup selepas klien terputus adalah dijangka
  ```

- **Perlu dilog (kod luaran/dibekalkan oleh pemanggil, atau pengabaian mengubah aliran kawalan)** — kekalkan
  `catch` tersebut (jangan sekali-kali membiarkannya memutuskan strim) tetapi hasilkan `console.debug`/`warn` berkonteks supaya
  kegagalan itu dapat dikesan.

  ```ts
  } catch (e) {
    console.debug("[STREAM] ralat panggil balik onFailure:", e);
  }
  ```

Lihat `open-sse/utils/stream.ts` dan `open-sse/utils/streamHandler.ts` untuk contoh penggunaan.

---

## Struktur Projek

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

## Menambah Penyedia Baharu

### Langkah 1: Daftarkan Pemalar Penyedia

Tambahkan pada `src/shared/constants/providers.ts` — disahkan oleh Zod semasa modul dimuatkan.

### Langkah 2: Tambahkan Pelaksana (jika logik tersuai diperlukan)

Cipta pelaksana dalam `open-sse/executors/your-provider.ts` yang melanjutkan pelaksana asas.

### Langkah 3: Tambahkan Penterjemah (jika format bukan OpenAI)

Cipta penterjemah permintaan/respons dalam `open-sse/translator/`.

### Langkah 4: Tambahkan Konfigurasi OAuth (jika berasaskan OAuth)

Tambahkan kelayakan OAuth dalam `src/lib/oauth/constants/oauth.ts` dan perkhidmatan dalam `src/lib/oauth/services/`.

Jika penyedia huluan mengedarkan `client_id`/rahsia OAuth awam atau kunci API Web Firebase dalam CLI awam / berkas penyemak imbasnya, **jangan** benamkannya sebagai literal rentetan. Gunakan `resolvePublicCred()` daripada `open-sse/utils/publicCreds.ts` dan tambahkan entri bait bertopeng pada `EMBEDDED_DEFAULTS`. Aliran kerja mandatori yang lengkap didokumentasikan dalam [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Dalam pengendali/pelaksana, mesej ralat yang dihantar kepada klien mesti melalui `buildErrorBody()` / `sanitizeErrorMessage()` daripada `open-sse/utils/error.ts` — jangan sekali-kali letakkan `err.stack` atau `err.message` mentah dalam isi Respons. Lihat [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Langkah 5: Daftarkan Model

Tambahkan takrif model dalam `open-sse/config/providerRegistry.ts`.

### Langkah 6: Tambahkan Ujian

Tulis ujian unit dalam `tests/unit/` yang sekurang-kurangnya merangkumi:

- Pendaftaran penyedia
- Penterjemahan permintaan/respons
- Pengendalian ralat

---

## Betulkan pelan percuma dalam masa 10 minit

1. Buka halaman rasmi pembekal. Salin ayat atau medan JSON yang menunjukkan perubahan.
2. Cari baris dalam `open-sse/config/freeModelCatalog.data.ts`. Kemas kini `monthlyTokens`, `freeType`, atau IDs seperti yang diperlukan. Kemas kini ulasan `// evidence:` dengan URL, tarikh dan petikan. Tetapkan `FREE_CATALOG_CURATED_AT` pada tarikh anda menyemak sumber.
3. Untuk baris yang masih memberikan akses percuma, jalankan pembantu dengan pembekal dan model IDs yang dikemas kini serta sumber rasmi URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Tambahkan JSON pada tatasusunan `evidence` dalam `config/quality/free-catalog-evidence.json`, menggantikan mana-mana entri untuk baris itu. Isikan setiap `TODO` dengan petikan sumber jika diminta, ringkasan, had dan nama atau pemegang GitHub anda. Keluarkan kunci lama baris daripada `debt` jika ada. Alih keluar rekod lapuk untuk model IDs yang telah dialih keluar, dinamakan semula atau ditandai `discontinued`.

4. Dalam PR yang sama, kemas kini probe penyedia dalam `scripts/quality/catalog-drift/manifest.json`. Kemas kini frasa yang dijangkakan atau penegasan JSON, `excerpt.sha256_16` dan `backs` sebagaimana yang berkenaan. Tambah siasatan jika pembekal tidak mempunyainya. Gunakan GET awam ke halaman atau API pada domain pembekal sendiri. Jika sumber hari ini bercanggah dengan katalog dan pembaikan perlu menunggu, jangan tukar `backs` untuk menyembunyikannya. Katakan demikian dalam isu dan dalam huraian PR. Jika siasatan masih mengesan perubahan yang sama selepas isu ditutup sebagai selesai, pengesan mengulas bahawa siasatan masih melihat garis dasar lama.
5. Jalankan kedua-dua semakan.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Buka PR dan tambah `Closes #<issue>` pada keterangannya.

[Laporkan perubahan kepada pelan percuma](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Apabila penulisan isu didayakan, pengesan harian membuka isu `catalog-drift` yang boleh diambil oleh sesiapa sahaja.

---

## Senarai Semak Pull Request

- [ ] Ujian lulus (`npm test`)
- [ ] Pelintan lulus (`npm run lint`)
- [ ] Binaan berjaya (`npm run build`)
- [ ] Jenis TypeScript ditambahkan untuk fungsi dan antara muka awam baharu
- [ ] Tiada rahsia atau nilai sandaran yang dikod keras
- [ ] Kelayakan huluan awam dibenamkan melalui `resolvePublicCred()` (lihat [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), bukan sebagai literal
- [ ] Respons ralat disalurkan melalui `buildErrorBody()` / `sanitizeErrorMessage()` — tiada surih tindanan mentah dalam badan respons (lihat [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Perintah shell (`exec` / `spawn`) menghantar nilai masa jalan melalui `env`, bukan melalui interpolasi rentetan
- [ ] Semua input disahkan dengan skema Zod
- [ ] **Fragmen** log perubahan ditambahkan di bawah `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` untuk perubahan yang memberi kesan kepada pengguna (lihat [`changelog.d/README.md`](../../../changelog.d/README.md)) — **jangan** edit `CHANGELOG.md` secara langsung; fragmen digabungkan semasa keluaran dan tidak pernah bercanggah antara PR
- [ ] Dokumentasi dikemas kini (jika berkenaan)
- [ ] Tiada amaran CodeQL / Secret-Scanning baharu dibuka, atau setiap satunya ditolak dengan justifikasi teknikal yang merujuk dokumen `docs/security/` yang berkaitan
- [ ] Laluan yang mencetuskan proses anak (`/api/mcp/`, `/api/cli-tools/runtime/`) diklasifikasikan sebagai `isLocalOnlyPath()` dalam `src/server/authz/routeGuard.ts` — lihat [Peraturan Tegas #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Tiada treler `Co-authored-by` AI/bot dalam mesej komit (Peraturan Tegas #16) — kolaborator manusia yang hasil kerja mereka digunakan semula diberi penghargaan dengan treler standard `Co-authored-by: Name <email>`

---

## Pengeluaran

Pengeluaran diurus melalui aliran kerja `/generate-release`. Apabila GitHub Release baharu dicipta, pakej tersebut **diterbitkan secara automatik ke npm** melalui GitHub Actions.

Untuk penggunaan VPS, gunakan `npm run build:release` (bukan `npm run build`) — arahan ini menjalankan binaan semula yang bersih, menghimpunkan berkas ke dalam `dist/`, dan menulis penanda `dist/BUILD_SHA`.
Kemudian gunakan kemahiran `/deploy-vps-*-cc` yang menyegerakkan `dist/` melalui rsync ke direktori `app/` jauh.

---

## Mendapatkan Bantuan

- **Seni bina** : Tengok [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Rujukan** : Lihat [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Dokumen keselamatan** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Isu** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
