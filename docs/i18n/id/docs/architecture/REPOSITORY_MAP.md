# Repository Map (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Apa yang ada di mana: setiap direktori tingkat atas dan file root yang dilacak, dengan tujuan satu baris.**
>
> Gunakan peta ini untuk menjelajahi basis kode, lalu ikuti tautan ke dokumen khusus. Jumlah file berasal dari `git ls-files` dan berubah hampir di setiap rilis. Perlakukan mereka sebagai besarnya.

## Pohon tingkat atas

```
OmniRoute/
├── src/              # Next.js 16 app: dashboard, /api and /v1 routes, server libs, domain, i18n
├── open-sse/         # Streaming engine workspace (@omniroute/open-sse): handlers, executors, translator, services, MCP server
├── packages/         # npm workspaces: ui-kit (vendored Keak CI UI Kit) and browser-pool
├── @omniroute/       # Separately published npm packages (OpenCode plugins and provider)
├── bin/              # Published `omniroute` CLI, MCP/bridge entry points, self-host ops scripts (*.sh)
├── electron/         # Desktop app (Electron main/preload + helpers + icons)
├── public/           # Static assets served by Next.js (provider logos, PWA icons, sw.js, openapi.yaml copy)
├── skills/           # Agent Skills (SKILL.md) served by /api/agent-skills, MCP and A2A
├── tests/            # All test suites: unit, integration, e2e, homolog, fixtures, snapshots
├── scripts/          # Build, quality gates, i18n, release, ops, perf and one-off scripts (allow-listed subfolders)
├── config/           # Versioned config: i18n, payload rules, CLI manifest, quality-gate baselines, release inventories
├── changelog.d/      # Per-PR changelog fragments, aggregated into CHANGELOG.md at release time
├── docs/             # Public documentation (served at /docs via Fumadocs) + translated mirrors in docs/i18n/
├── examples/         # Example plugins and quickstart clients
├── deploy/           # Kubernetes deployment: Helm chart + Kustomize base/overlays
├── docker/           # Auxiliary container images (not the main image, which is the root Dockerfile)
├── contrib/          # Community recipes: Podman quadlets, VPS compose, Windows launchers, session-sync note
├── .github/          # GitHub Actions workflows, composite actions, issue/PR templates, CODEOWNERS, labels
├── .husky/           # Tracked git hooks: commit-msg, pre-commit, pre-push
├── .vale/            # Vale prose-lint vocabulary (styles/Vocab/OmniRoute/accept.txt)
├── .vscode/          # Shared VS Code workspace settings (settings.json)
└── (root files — see below)
```

Jalur lokal, dihasilkan, atau pribadi (semuanya diabaikan, tidak pernah dikomit, tidak dijelaskan lebih lanjut):

```
node_modules/            # npm dependencies
.build/                  # Next.js build output (default distDir .build/next, see next.config.mjs)
dist/                    # npm staging directory assembled by scripts/build/prepublish.ts
.source/                 # fumadocs-mdx output that feeds the /docs viewer
.husky/_/                # Husky runtime generated on install (core.hooksPath target)
coverage/ logs/ test-results/ playwright-report/   # coverage, runtime logs, Playwright output
.env                     # local secrets generated from .env.example
_*/                      # private local-only folders (anchored /_* ignore); never tracked
.claude/ .agents/        # local AI-assistant state and skills; never tracked
```

---

## File akar

Semua file yang dilacak di root repositori (`git ls-files | grep -v /`), dikelompokkan berdasarkan fungsi.

### Dokumentasi proyek

| Mengajukan               | Tujuan                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `README.md`              | Halaman arahan: ikhtisar fitur, mulai cepat, metode pemasangan                       |
| `CHANGELOG.md`           | Changelog per rilis (fragmen dari `changelog.d/` dilipat di sini)                    |
| `ROADMAP.md`             | Peta jalan publik                                                                    |
| `LICENSE`                | lisensi MIT                                                                          |
| `THIRD_PARTY_NOTICES.md` | Pemberitahuan untuk kode pihak ketiga yang dibundel (misalnya pengikatan wreq-js)    |
| `CONTRIBUTING.md`        | Panduan kontributor: penyiapan, penerapan konvensional, matriks pengujian, aliran PR |
| `SECURITY.md`            | Kebijakan pelaporan kerentanan                                                       |
| `CODE_OF_CONDUCT.md`     | Harapan perilaku masyarakat                                                          |
| `llm.txt`                | Ringkasan proyek teks biasa untuk perayap dan asisten LLM                            |

### Instruksi asisten AI

| Mengajukan  | Tujuan                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------ |
| `AGENTS.md` | Satu-satunya sumber kebenaran untuk setiap asisten AI : konvensi, gerbang kualitas, Aturan Keras |
| `CLAUDE.md` | Claude Code–delta tertentu; mengimpor `AGENTS.md`                                                |
| `GEMINI.md` | Delta khusus Gemini; menunjuk kembali ke `AGENTS.md`                                             |

Panduan bersarang juga ada di samping kode yang dijelaskannya: `open-sse/services/AGENTS.md` dan `src/lib/db/AGENTS.md`.

### Manifes paket dan rantai alat Node

| Mengajukan                 | Tujuan                                                                        |
| -------------------------- | ----------------------------------------------------------------------------- |
| `package.json`             | manifes npm: skrip, dependensi, `engines`, `workspaces`, diterbitkan `files`  |
| `package-lock.json`        | Pohon ketergantungan terkunci                                                 |
| `pnpm-workspace.yaml`      | daftar ruang kerja pnpm (`packages/*`, `open-sse`) dan daftar izin build asli |
| `.npmrc` / `.npmignore`    | npm config dan publikasikan pengecualian                                      |
| `.node-version` / `.nvmrc` | Pin versi node untuk pengelola versi                                          |
| `flake.nix` / `flake.lock` | Nix dev shell dan kuncinya                                                    |
| `Makefile`                 | pintasan `make` yang didelegasikan ke skrip npm                               |

### TypeScript, Next.js dan pembuatan dokumen

| Mengajukan                                | Tujuan                                                                                   |
| ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Konfigurasi TypeScript dasar dan alias jalur (`@/*`, `@omniroute/open-sse`)              |
| `tsconfig.typecheck-core.json`            | irisan `npm run typecheck:core`                                                          |
| `tsconfig.typecheck-noimplicit-core.json` | irisan `npm run typecheck:noimplicit:core` ( `noImplicitAny` ketat).                     |
| `tsconfig.typecheck-api.json`             | Potongan pemeriksaan tipe rute API (`scripts/check/check-api-typecheck.mjs`)             |
| `tsconfig.typecheck-dashboard.json`       | Irisan pemeriksaan ketik dasbor (`npm run check:dashboard-typecheck`)                    |
| `tsconfig.build.json`                     | Pemeriksaan jenis produksi (`npm run typecheck:build`, `check:build-typecheck`)          |
| `tsconfig.mitm.json`                      | konfigurasi build MITM yang digunakan oleh `scripts/build/buildMitm.mjs`                 |
| `next.config.mjs`                         | Next.js 16 config (output mandiri, alias profil build)                                   |
| `source.config.ts`                        | Konfigurasi Fumadocs `defineDocs` : bagian `docs/` mana yang dikompilasi menjadi `/docs` |
| `postcss.config.mjs`                      | pipa PostCSS / Tailwind                                                                  |

### Serat dan pemformatan

| Mengajukan                                | Tujuan                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Konfigurasi datar ESLint utama (`npm run lint`, dengan `config/quality/eslint-suppressions.json`)             |
| `eslint.complexity-ratchets.config.mjs`   | Konfigurasi mandiri yang digunakan oleh ratchet kompleksitas dan kompleksitas kognitif dalam satu ESLint pass |
| `eslint.complexity.config.mjs`            | Konfigurasi mandiri hanya dengan inti `complexity` + `max-lines-per-function` (digunakan oleh pengujian)      |
| `prettier.config.mjs` / `.prettierignore` | aturan dan pengecualian Prettier                                                                              |
| `.editorconfig`                           | Default editor (lekukan 2 spasi)                                                                              |
| `.markdownlint.json`                      | Lint penurunan harga penasihat (`npm run lint:md`), file yang dilewatinya di `.markdownlint-cli2.jsonc`       |
| `.vale.ini`                               | Serat prosa penasehat (`npm run lint:prose`), kosakata dalam `.vale/`                                         |

### Tes, evaluasi dan liputan

| Mengajukan                    | Tujuan                                                                                             |
| ----------------------------- | -------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` (dasbor `.tsx`, kait, tes memory/skills )             |
| `vitest.mcp.config.ts`        | Node Vitest suite: `npm run test:vitest` ( server MCP, autoCombo, kombo, API `.spec.ts`)           |
| `vitest.quarantine.config.ts` | Menjalankan file yang dikarantina yang terdaftar di `config/quality/vitest-exclusions.json`        |
| `vitest.e2e-live.config.ts`   | Suite Vitest server langsung (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                      |
| `stryker.conf.mjs`            | Pengujian mutasi Stryker (`npm run test:mutation`; menghitung `tap.testFiles` dari `mutate`)       |
| `stryker.disablebail.mjs`     | Varian Stryker tanpa jaminan, untuk pengukuran uji-redundansi                                      |
| `promptfooconfig.yaml`        | paket keamanan LLM promptfoo                                                                       |
| `codecov.yml`                 | Pengaturan cakupan patch Codecov                                                                   |

### Docker dan penerapan

| Mengajukan                        | Tujuan                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------ |
| `Dockerfile`                      | Gambar multi-tahap (`builder` → `runner-base` → `runner-web` / `runner-cli*`)  |
| `Dockerfile.bun`                  | Gambar alternatif pada runtime Bun (dibuat oleh `docker-publish.yml`)          |
| `docker-compose.yml`              | Penulisan default dengan profil (basis, web, cli, host, memori, cliproxyapi,…) |
| `docker-compose.prod.yml`         | Pisahkan instance snapshot produksi pada port 20130                            |
| `docker-compose.selfhost.yml`     | Self-host loopback satu perintah (berpasangan dengan `.env.selfhost.example`)  |
| `docker-compose.ollama-local.yml` | Docker OmniRoute berbicara dengan Ollama asli host                             |
| `.dockerignore`                   | pengecualian konteks build Docker                                              |
| `fly.toml`                        | Konfigurasi aplikasi Fly.io (port 20128, volume `/data` )                      |

### Bot keamanan, rantai pasokan, dan repositori

| Mengajukan                                   | Tujuan                                                                                     |
| -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `.gitleaks.toml`                             | aturan dan daftar izin pemindaian rahasia gitleaks                                         |
| `.trivyignore`                               | Penekanan risiko yang diterima untuk pemindaian gambar kontainer                           |
| `.zizmor.yml`                                | zizmor GitHub Tindakan konfigurasi audit keamanan                                          |
| `socket.yml`                                 | Konfigurasi aplikasi Socket.dev (jalur diabaikan; bukan gerbang CI )                       |
| `sonar-project.properties`                   | konfigurasi proyek SonarQube/SonarCloud                                                    |
| `knip.json`                                  | Knip konfigurasi files/exports/deps yang tidak digunakan (umpan `npm run check:dead-code`) |
| `.size-limit.json`                           | Anggaran sebesar paket                                                                     |
| `.mergify.yml`                               | Gabungkan konfigurasi antrian gabungan                                                     |
| `.coderabbit.yaml`                           | konfigurasi ulasan CodeRabbit                                                              |
| `.cbmignore`                                 | Abaikan daftar untuk indeks kode codebase-memory-mcp                                       |
| `.gitignore` / `.gitattributes` / `.mailmap` | Abaikan aturan, akhiran baris LF untuk skrip, identitas penulis kanonik                    |

### Templat lingkungan, status, dan umpan

| Mengajukan                  | Tujuan                                                                      |
| --------------------------- | --------------------------------------------------------------------------- |
| `.env.example`              | Templat disalin ke `.env` pada instalasi pertama; daftar referensi env vars |
| `.env.selfhost.example`     | Templat untuk `docker-compose.selfhost.yml`                                 |
| `.env.homolog.example`      | Templat untuk pelari homologasi (`npm run homolog`)                         |
| `.env.devin-bridge.example` | Contoh file env untuk pengaturan jembatan Devin                             |
| `.i18n-state.json`          | Status terjemahan tambahan (hash sumber per dokumen dan lokal)              |
| `news.json`                 | Umpan pengumuman yang dilokalkan (skema v2) dibaca oleh dasbor              |

---

## aplikasi `src/` — Next.js

Sekitar 4.550 file yang dilacak. Alias jalur `@/*` → `src/*`.

```
src/
├── app/                  # App Router: pages, layouts and route handlers (file-convention loaded)
│   ├── (dashboard)/      # Route group for the dashboard: dashboard/<section>/ pages + home widgets
│   ├── api/              # HTTP routes: v1/ (OpenAI-compatible), v1beta/ (Gemini-style), management routes
│   ├── docs/             # Embedded docs viewer (lib/openapi.generated.ts is generated)
│   ├── a2a/ .well-known/ # A2A JSON-RPC entry point and Agent Card discovery
│   ├── healthz/ livez/ readyz/ status/   # Health probes and status page
│   ├── landing/ login/ auth/ authorize/ callback/ connect/   # Public, auth and OAuth pages
│   ├── miniapp/          # Telegram Mini App page
│   └── 400/ … 503/       # Static HTTP error pages
├── lib/                  # Server-side libraries and domain modules (largest folder)
├── shared/               # Code shared by server and client: components, constants, validation, utils
├── sse/                  # Next.js side of the SSE pipeline: handlers/ (chat*), services/ (auth, leases, quotas)
├── mitm/                 # MITM / TPROXY capture: cert/, dns/, handlers/, targets/, inspector/, tproxy/ (C addon)
├── server/               # Server-only: authz/ (route guard pipeline), auth/, cors/, origin/, ws/
├── domain/               # Policy engine, fallback, cost rules, lockout, quota cache, assessment/
├── i18n/                 # next-intl: messages/ (67 locales), global-error-messages/ (generated), routeNamespaces.generated.json
├── store/                # Zustand client stores (theme, notifications, …)
├── hooks/                # Client hooks (live dashboard, compression preview, breaker health)
├── types/                # Ambient and shared type declarations
├── models/               # Compatibility barrel re-exporting db functions
├── middleware/           # promptInjectionGuard.ts (facade over the guardrail system)
├── scripts/              # backfillAggregation.ts (`npm run backfill-aggregation`)
├── proxy.ts              # Next.js 16 proxy: headless gate + authz pipeline for dashboard, /api and /v1-style paths
├── instrumentation.ts    # Next.js instrumentation hook (delegates Node-only work)
└── instrumentation-node.ts   # Node-only startup work
```

### `src/app/` — Aplikasi Router

| Jalur                                                               | Tujuan                                                                                                                                                                                         |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | API publik yang kompatibel dengan OpenAI : obrolan, penyelesaian, tanggapan, pesan, penyematan, gambar, audio, video, musik, peringkat ulang, moderasi, pencarian, file, kumpulan, ws, model,… |
| `app/api/v1beta/`                                                   | Titik akhir gaya Gemini                                                                                                                                                                        |
| `app/api/` (folder lain)                                            | Rute manajemen dan admin: penyedia, kombo, pengaturan, kunci, penggunaan, log, mcp, a2a, acp, memori, keterampilan, eval, webhook, terowongan, plugin, radar, alat,…                           |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — lihat [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                    |
| `app/api/tools/traffic-inspector/`                                  | Inspektur Lalu Lintas REST API — lihat [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                              |
| `app/(dashboard)/dashboard/`                                        | Satu folder per bagian dasbor (penyedia, kombo, log, penggunaan, biaya, cache, kompresi, memori, taman bermain, alat pencarian, pengaturan, alat,…)                                            |
| `app/(dashboard)/home/`                                             | Layar beranda dan widgetnya                                                                                                                                                                    |
| `app/docs/`                                                         | Penampil dokumen merender bagian Fumadocs yang tercantum di `source.config.ts`                                                                                                                 |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Tata letak root, entri root (pengalihan), manifes PWA, CSS global                                                                                                                              |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Batasan kesalahan dan fallback                                                                                                                                                                 |

rute API ikuti `Route → CORS → Zod validation → optional auth → policy → handler`; lihat [ARCHITECTURE.md](ARCHITECTURE.md) dan [API_REFERENCE.md](../reference/API_REFERENCE.md).

Layar Radar terlihat secara default. Sinkronisasi umpan dimulai setelah persetujuan dari layar Radar atau Tingkat Gratis. Lihat [Aktivasi radar](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### perpustakaan server `src/lib/` —

Sekitar 90 subfolder ditambah sekitar 90 modul tingkat atas. Kelompok utama:

| Daerah                              | Folder/file                                                                                                         | Menyelam lebih dalam                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Basis data                          | modul domain `db/` —, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                               | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Penggunaan, kuota, dan pembelanjaan | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Penyedia dan model                  | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth dan kredensial                | `oauth/` (penyedia/, layanan/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                    | `resolvePublicCred()` (dokumen operator, tidak disajikan secara publik)                                                                        |
| Keamanan dan tata kelola            | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Fitur agen                          | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Plugin dan layanan                  | `plugins/`, `services/` (pemasang dan penyelia layanan tertanam)                                                    | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Perutean dan ketahanan              | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proxy dan jaringan                  | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, modul terowongan                               | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Pekerjaan dan penjadwalan           | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Observabilitas dan ekspor           | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| integrasi CLI dan IDE               | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Sumber konteks                      | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Fitur lainnya                       | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Modul tingkat atas yang perlu diketahui:

| Mengajukan                                                     | Tujuan                                                                 |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Caching respons dan idempotensi                                        |
| `webhookDispatcher.ts`                                         | Pengiriman webhook bertanda tangan HMAC                                |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Manajer terowongan                                                     |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Pemeriksaan kesehatan kredensial latar belakang dan sirkuit penyegaran |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Pembersih respons streaming                                            |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Siklus hidup proses                                                    |
| `*.stub.ts`                                                    | Rintisan profil build ditukar dengan alias di `next.config.mjs`        |

### basis data `src/lib/db/` —

| Jalur                 | Tujuan                                                                                                               |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (penjurnalan WAL )                                                                       |
| `db/migrations/`      | Migrasi `.sql` idempoten bernomor (291 file pada saat penulisan; penomoran penjaga `check-migration-numbering.mjs` ) |
| `db/migrationRunner/` | Pelari migrasi                                                                                                       |
| `db/adapters/`        | adaptor driver SQLite (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                              |
| `db/repositories/`    | implementasi repositori SQLite (kombo, preset taman bermain, konfigurasi perutean)                                   |
| `db/<domain>.ts`      | Sekitar 231 modul domain (penyedia, kombo, apiKeys, pengaturan, penggunaan,…) — selalu mengimpornya secara langsung  |

### `src/domain/`, `src/server/`, `src/shared/`

| Jalur                                                          | Tujuan                                                                                                                                               |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Mesin kebijakan                                                                                                                                      |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Keputusan mundur, kebijakan lockout, aturan biaya                                                                                                    |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Cache kuota dan persistensi snapshot                                                                                                                 |
| `domain/assessment/`                                           | Penilaian model (penilai, pengkategorisasi, penyembuh diri)                                                                                          |
| `server/authz/`                                                | Pipa otorisasi dan penjaga rute (`routeGuard.ts`) — lihat [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | resolusi asal Public/MCP/WS dan CORS — lihat [CORS.md](../security/CORS.md)                                                                          |
| `server/ws/`                                                   | Server WebSocket dasbor langsung                                                                                                                     |
| `shared/components/`                                           | Komponen dasbor dan adaptor melalui `packages/ui-kit` — lihat [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                   |
| `shared/constants/`                                            | Katalog penyedia (`providers.ts`), strategi perutean, alat CLI, peta ikon, daftar penolakan header hulu,…                                            |
| `shared/validation/`                                           | skema Zod dan pembantu validasi                                                                                                                      |
| `shared/utils/`                                                | Pemutus sirkuit, autentikasi kunci API, waktu tunggu pengambilan, tanda fitur,…                                                                      |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Middleware penerimaan obrolan, pembantu jaringan, layanan klien, React hooks                                                                         |

---

## ruang kerja mesin streaming `open-sse/` —

npm workspace `@omniroute/open-sse` (sekitar 2.390 file yang dilacak). Itu melakukan pemrosesan permintaan dan eksekusi penyedia. Ikhtisar: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

```
open-sse/
├── handlers/       # Request handlers: chatCore.ts + chatCore/, responses, embeddings, audio, imageGeneration/,
│                   #   videoGeneration/, search/, fal/, mediaGeneration/, sseParser/, responseSanitizer/, …
├── executors/      # Provider-specific HTTP dispatch, registered in executors/registry.ts; base/ holds shared recovery helpers
├── translator/     # Format conversion: request/, response/, helpers/, image/, registry.ts, bootstrap.ts
├── transformer/    # responsesTransformer.ts (Responses API ↔ Chat Completions TransformStream)
├── services/       # Combo routing, rate limits, fallback, caching, usage, token refresh, compression (see below)
├── config/         # Provider registry (config/providers/registry/<id>/), constants, model/media registries
├── mcp-server/     # MCP server: tools/, schemas/, toolSearch/, transports, audit, scopes, __tests__/
├── utils/          # Stream, error, TLS, proxy-fetch and logging utilities
├── vendor/         # codex-chatgpt-web/ — vendored adapter (provenance in vendor.json)
├── lib/            # DeepSeek proof-of-work worker and hash
├── shared/         # zedAuth.ts
├── index.ts        # Workspace entry
└── package.json · tsconfig.json · types.d.ts
```

### `open-sse/services/`

| Jalur                                                                                          | Tujuan                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Strategi perutean kombo — lihat [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                  |
| `autoCombo/`                                                                                   | Penilaian Kombo Otomatis dan paket mode                                                                                                                    |
| `accountFallback.ts` + `accountFallback/`                                                      | Cooldown koneksi dan penguncian model — lihat [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                   |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Pelacakan batas kecepatan dan penguraian header                                                                                                            |
| `compression/`                                                                                 | Mesin kompresi (`engines/`), paket aturan (`rules/`), `eval/`, `harness/`, `riskGate/` — lihat [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Penyegaran token, akuntansi penggunaan, caching, jalur masuk, kumpulan sesi, akun Codex, pembantu perutean                                                 |
| `__tests__/`                                                                                   | Suite Vitest yang berlokasi bersama (dikumpulkan oleh konfigurasi Vitest )                                                                                 |
| `AGENTS.md`                                                                                    | Panduan agen untuk folder ini                                                                                                                              |

Pola: modul besar `X.ts` di sebelah folder `X/` berarti modul tersebut dipecah menjadi file yang lebih kecil (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Jalur                 | Tujuan                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `server.ts`           | siklus hidup server MCP                                                                          |
| `httpTransport.ts`    | Transportasi HTTP dan SSE yang dapat dialirkan                                                   |
| `scopeEnforcement.ts` | Pemeriksaan cakupan per alat                                                                     |
| `audit.ts`            | Pencatatan audit panggilan alat                                                                  |
| `schemas/`            | Definisi dan cakupan alat                                                                        |
| `tools/`              | Implementasi alat (memori, keterampilan, kompresi,…)                                             |
| `toolSearch/`         | Pencarian alat                                                                                   |
| `README.md`           | Catatan arsitektur internal; katalog lengkap ada di [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm ruang kerja

| Jalur                    | Tujuan                                                                                                                                                                                                                                                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: snapshot vendor Keak CI UI Kit, digunakan sebagai sumber. `UPSTREAM.md` menyematkan komit upstream, `PATCHES.md` mencantumkan patch lokal. `src/` disinkronkan hanya oleh `scripts/dev/sync-ui-kit.sh` dan dijaga oleh `npm run check:ui-kit-snapshot`. Lihat [DESIGN_SYSTEM](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: antarmuka dan implementasi kumpulan browser (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Terdaftar di `workspaces`; kumpulan browser runtime yang digunakan oleh gateway berada di `open-sse/services/`                                             |

## `@omniroute/` — paket yang diterbitkan secara terpisah

Ini bukan ruang kerja npm. Masing-masing memiliki `package.json` dan lockfile sendiri; folder dikirimkan dalam tarball `omniroute` (`files: ["@omniroute/"]`).

| Jalur                            | Tujuan                                                                                                                                        |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | plugin OpenCode (penemuan model, `/connect` auth); digunakan oleh `omniroute setup-opencode` — lihat [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | plugin OpenCode untuk Janji v2 API — lihat [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                           |
| `@omniroute/opencode-provider/`  | Generator konfigurasi statis; ditandai tidak digunakan lagi dalam `package.json` nya sendiri dan mendukung `opencode-plugin`                  |

---

## `bin/` — CLI dan skrip ops

| Jalur                                                                       | Tujuan                                                                                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `omniroute.mjs`                                                             | Entri CLI utama (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                              |
| `reset-password.mjs`                                                        | `omniroute-reset-password` biner                                                                             |
| `mcp-server.mjs`                                                            | titik masuk MCP stdio                                                                                        |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Jembatan bantu / titik masuk MCP                                                                             |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM menyelesaikan kait yang memetakan alias jalur tsconfig untuk instalasi global                            |
| `nodeRuntimeSupport.mjs`                                                    | Pemeriksaan versi Node.js yang didukung                                                                      |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Skrip pemulihan insiden yang dihosting sendiri (bagikan `_ops-common.sh`)                                    |
| `cold-start-bench.sh`                                                       | Tolok ukur cold-start — lihat [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                    |
| `cli/commands/`                                                             | Satu modul per perintah CLI (sekitar 100, termasuk integrasi `setup-*` )                                     |
| `cli/api-commands/`                                                         | Dihasilkan dari `docs/openapi.yaml` oleh `npm run build:cli-api` — jangan diedit                             |
| `cli/locales/`                                                              | katalog pesan CLI (67 lokal)                                                                                 |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                                  |
| `cli/tray/`                                                                 | Baki sistem dan mulai otomatis (Windows PowerShell backend, systray di macOS/Linux)                          |
| `cli/runtime/`                                                              | Resolusi runtime asli (`sqliteRuntime.mjs`, `magicBytes.mjs`), pengawas proses                               |
| `cli/*.mjs`                                                                 | Pembantu bersama (args, klien API, direktori data, enkripsi, penyimpanan penyedia, penyimpanan pengaturan,…) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI internal dan konvensi                                                                                    |

Lihat [CLI-TOOLS.md](../reference/CLI-TOOLS.md) dan [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## aplikasi desktop `electron/` —

| Jalur                                                      | Tujuan                                                                                  |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `main.js`                                                  | proses utama Electron (jendela, server tertanam, baki, pembaruan)                       |
| `preload.js`                                               | jembatan IPC diekspos ke penyaji                                                        |
| `lib/`                                                     | Siklus hidup jendela, kesiapan server, pengawas kesehatan, preferensi server jarak jauh |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Jendela prompt server jarak jauh                                                        |
| `processTree.js`, `sqlite-inspection.js`                   | Pembersihan proses anak dan pembantu inspeksi SQLite                                    |
| `package.json` / `package-lock.json`                       | konfigurasi pembangun elektron dan ketergantungan Electron                              |
| `assets/`                                                  | Ikon aplikasi dan baki (`.ico`, `.icns`, `.png`)                                        |
| `README.md`                                                | Catatan internal — lihat [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)               |

## `public/` — aset statis

| Jalur                                       | Tujuan                                                                                                                 |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logo penyedia dimuat berdasarkan id (`/providers/<id>.svg`); asal di `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Ikon peramban dan PWA                                                                                                  |
| `sw.js`                                     | Pekerja layanan — lihat [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                         |
| `openapi.yaml`                              | Salinan `docs/openapi.yaml` yang dihasilkan oleh `npm run gen:public-openapi`                                          |
| `images/`, `sponsors/`, `deyin.svg`         | Diagram alur tingkat, spanduk sponsor, karya seni README                                                               |

## `skills/` — Keterampilan Agen

46 keterampilan, masing-masing satu folder dengan `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), ditambah `skills/README.md`. `src/lib/agentSkills/catalog.ts` membacanya saat runtime dan memaparkannya melalui `/api/agent-skills`, MCP dan A2A. Kebanyakan manifes dihasilkan oleh `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` memeriksa penyimpangan). Lihat [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — build, gerbang dan perkakas

Sekitar 435 file yang dilacak. Skrip baru masuk ke salah satu subfolder yang diizinkan oleh `AGENTS.md`; kode satu kali masuk `scripts/ad-hoc/`.

```
scripts/
├── check-permissions.sh   # Container ENTRYPOINT (copied to /app by the Dockerfile)
├── postinstall.mjs        # Native-runtime warm-up run after scripts/build/postinstall.mjs
├── start-ws-server.mjs    # Starts the live-dashboard WebSocket server as a separate process
├── build/                 # Build, standalone assembly, npm pack/publish, postinstall, MITM, Electron prep
├── check/                 # Quality gates behind most `npm run check:*` scripts; lib/ holds shared helpers
├── quality/               # Ratchets, gate manifest, impact map, mutation tooling, release acceptance
├── ci/                    # Steps invoked only by workflows (Docker publish, Release-Green, scanners)
├── dev/                   # Dev runners (run-next, Playwright/protocol/ecosystem runners) and runtime helpers shipped in the package
├── docs/                  # README SVG/diagram generators, OpenAPI module, provider reference, wiki sync
├── i18n/                  # UI and docs translation pipeline, coverage checks, glossary/, lib/
├── release/               # Changelog aggregation, contributors, merge train, LTS cut, publish verification
├── ops/                   # Canary deploy, OpenCode free relay, runner janitor, allowlist sync
├── perf/                  # Benchmarks and one-off performance A/B scripts
├── cli/                   # CLI tooling (API-command generator, SSO, CLI smoke tests, media MCP)
├── homolog/               # Homologation against a running instance + promptfoo config generation
├── features/              # Feature-triage engine and its lib/
├── router-eval/           # Offline router evaluation (`npm run eval:router*`)
├── compression/           # Compression benchmark (`npm run bench:compression`, runs on Bun)
├── compression-eval/      # Compression quality evaluation (`npm run eval:compression`)
├── devin-bridge/          # Shell entry points for the Devin bridge (build, launch, tests)
├── docker/                # Base-path patching for the standalone server inside containers
├── integrations/          # MarkItDown MCP launchers — see docs/integrations/MARKITDOWN_MCP.md
├── launchers/             # Double-click launchers and desktop-shortcut creators (Windows/macOS/Linux)
├── packs/                 # Optional-pack manifest and installer (shipped in the npm package)
├── test/                  # Live smoke scripts (combo-live, OpenCode/ChatGPT Web)
├── sre/                   # On-call rotation, log redaction, TCP close analyzer
├── vps/                   # Start/stop the release runner
├── skills/                # Agent Skills generator CLI
├── research/              # Free-tier budget card SVG generator
└── ad-hoc/                # One-shot diagnostics and migrations
```

Titik masuk yang sering digunakan:

| Naskah                                                              | Tujuan                                                                                                    |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | pelari `npm run dev` / `npm start`                                                                        |
| `build/build-next-isolated.mjs`                                     | Membangun Next.js setelah pemeriksaan ketergantungan asli di `npm run build` dan `npm run build:fast`     |
| `build/colocate-standalone.mjs`                                     | Menggabungkan pekerja mandiri setelah Next.js berhasil di `npm run build`                                 |
| `build/prepublish.ts`                                               | `npm run build:cli`: merakit npm `dist/`                                                                  |
| `build/postinstall.mjs`                                             | npm `postinstall` kait                                                                                    |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                              |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (meregenerasi PROVIDER_REFERENCE.md)                                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (menghasilkan `src/app/docs/lib/openapi.generated.ts`)                               |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (cermin dokumen)                                                                       |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                 |
| `release/aggregate-changelog.mjs`                                   | Lipat fragmen `changelog.d/` menjadi `CHANGELOG.md`                                                       |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (gerbang akurasi dokumen)                                                 |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (memblokir jalur root `_*` yang dilacak)                                |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metrik ratchet terhadap `config/quality/`)                                     |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                        |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                    |
| `dev/new-worktree.sh`                                               | Membuat pohon kerja pengembangan terisolasi — lihat [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Menyinkronkan `packages/ui-kit/src` ke penerapan upstream yang disematkan                                 |

Inventaris dan kebijakan gerbang: [QUALITY_GATES.md](QUALITY_GATES.md).

## konfigurasi versi `config/` — dan status gerbang

| Jalur                                    | Tujuan                                                                                                                                        |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Lokal yang didukung (sumber jumlah lokal) dan skemanya                                                                                        |
| `payloadRules.json`                      | Aturan muatan hulu (`open-sse/services/payloadRules.ts`)                                                                                      |
| `cli-tools-manifest.json`                | Manifes alat CLI yang dapat diintegrasikan (`bin/cli/cli-manifest.mjs`)                                                                       |
| `alibaba-free-tier-allowlist.json`       | daftar model tingkat gratis Alibaba yang diizinkan                                                                                            |
| `ci/toolchain.json`                      | versi rantai alat CI                                                                                                                          |
| `quality/quality-baseline.json`          | Garis dasar ratchet multi-metrik (cakupan, peringatan, duplikasi,…)                                                                           |
| `quality/*-baseline.json`                | Garis dasar yang dibekukan untuk masing-masing gerbang (kompleksitas, duplikasi, ukuran file, irisan pemeriksaan ketik, penemuan pengujian,…) |
| `quality/*-allowlist.json`               | Daftar gerbang yang diizinkan (dependensi, lisensi, atribusi AI, tes saudara yang terlupakan,…)                                               |
| `quality/eslint-suppressions.json`       | Penindasan ESLint beku diterapkan oleh `npm run lint`                                                                                         |
| `quality/gate-manifest.json`             | Manifes gerbang diperiksa oleh `scripts/quality/gate-manifest.mjs`                                                                            |
| `quality/vitest-exclusions.json`         | Inventaris karantina untuk `vitest.quarantine.config.ts`                                                                                      |
| `quality/release-acceptance.schema.json` | Skema bukti penerimaan rilis — lihat [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                             |
| `release/`                               | Rekonsiliasi changelog dan manifes asli wreq-js, inventaris lisensi, dan pemberitahuan                                                        |

## `changelog.d/` — fragmen log perubahan

PR menambahkan satu fragmen alih-alih mengedit `CHANGELOG.md`: `features/`, `fixes/` atau `maintenance/`, bernama `<PR-number>-<slug>.md`. Pada waktu rilis `scripts/release/aggregate-changelog.mjs` melipatnya menjadi `CHANGELOG.md` dan menghapusnya; `npm run check:changelog-integrity` memvalidasinya. Detail di `changelog.d/README.md`.

---

## dokumentasi publik `docs/` —

Bagian yang terdaftar di `source.config.ts` dikompilasi ke dalam situs `/docs` (dengan beberapa halaman keamanan khusus operator dikecualikan); `docs/meta.json` mengatur urutan sidebar. Mulai dari [README.md](../README.md).

| Jalur               | Isi                                                                                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`  | Mulai cepat, host mandiri, penyedia, tingkatan gratis, Kombo Otomatis, dan panduan cookie web                                                                          |
| `guides/`           | Panduan operator dan pengembang: pengaturan, Docker, Electron, PWA, Termux, CLIs, i18n, pemecahan masalah, panduan pengguna                                            |
| `architecture/`     | Arsitektur, referensi basis kode, resep modifikasi, authz, ketahanan, gerbang kualitas, sistem desain, peta ini                                                        |
| `reference/`        | referensi API, variabel lingkungan, tanda fitur, alat CLI, tingkatan gratis, referensi penyedia yang dihasilkan, penyedia yang dihapus                                 |
| `frameworks/`       | MCP, A2A, ACP, keterampilan, memori, plugin, agen cloud, webhook, eval, ekspor log, Radar, Taman Bermain,…                                                             |
| `routing/`          | Kombo Otomatis, penalaran replay/routing, pembagian kuota, tangga berlangganan, tanpa biaya yang ketat,…                                                               |
| `security/`         | Pagar pembatas, sanitasi kesalahan, CORS, SSO, kebijakan jalan keluar, tingkatan penjaga rute, rantai pasokan,…                                                        |
| `compression/`      | Panduan kompresi, mesin, RTK, format aturan, paket bahasa, pengeditan konteks                                                                                          |
| `ops/`              | Aliran rilis, percabangan, penggabungan kereta, penerapan (VM, Fly.io, Kubernetes), database, proxy, pohon kerja, detail Aturan Keras                                  |
| `providers/`        | Panduan per penyedia (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                             |
| `comparison/`       | OmniRoute dibandingkan dengan alternatif                                                                                                                               |
| `integrations/`     | Catatan integrasi (asli fal.ai, MarkItDown MCP); tidak dikompilasi menjadi `/docs`                                                                                     |
| `openapi.yaml`      | sumber OpenAPI ; memberi makan `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` dan `bin/cli/api-commands/`                                              |
| `diagrams/`         | Sumber putri duyung (`.mmd`), diterjemahkan SVGs (`exported/`) dan README SVGs dari `scripts/docs/gen-readme-*`                                                        |
| `assets/`           | SVGs bendera bahasa dan aset README lainnya                                                                                                                            |
| `screenshots/`      | Tangkapan layar yang digunakan oleh README dan panduan                                                                                                                 |
| `i18n/`             | Cermin yang diterjemahkan: satu folder per lokal (66) dengan dokumen root dan subset `docs/` ; diproduksi oleh `npm run i18n:run` — lihat [I18N.md](../guides/I18N.md) |
| `*.md` tingkat atas | `README.md` (indeks dokumen), `DEVELOPER-ENVIRONMENT.md` dan beberapa catatan mandiri                                                                                  |

Titik masuk utama: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (dihasilkan oleh `npm run gen:provider-reference`).

---

## rangkaian pengujian `tests/` —

Sekitar 9.670 file yang dilacak. File pengujian ada di sini, bukan di root proyek. Pengecualian: folder `__tests__/` yang terletak bersama di `src/` dan `open-sse/` yang dikumpulkan oleh konfigurasi Vitest.

| Jalur                                                  | Isi                                                                                                                                                                                | Pelari                                                                                  |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Tes unit (lebih dari 9.000 file): banyak di tingkat atas, ditambah folder domain (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`,…) | Pelari uji simpul (`npm run test:unit`); `*.tsx` melalui `test:vitest:ui`               |
| `tests/unit/serial/`                                   | Tes sensitif CPU dijalankan dengan konkurensi 1                                                                                                                                    | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suite di dalam pohon unit                                                                                                                                                   | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Tes integrasi multi-modul dan DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                     | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + suite langsung `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                            | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` terhadap instance yang sedang berjalan                                                                                                                            | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Rangkaian homologasi (`api/`, `ui/` dengan konfigurasi Playwright sendiri)                                                                                                         | `npm run homolog` — lihat [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                     |
| `tests/load/`                                          | Memuat dan merendam skrip (k6)                                                                                                                                                     | Alur kerja ketahanan malam                                                              |
| `tests/_setup/`                                        | `--import` / file setup (dir data terisolasi, penjaga jalan keluar, Vitest UI polyfills)                                                                                           | Dimuat oleh para pelari                                                                 |
| `tests/_helpers/`, `tests/helpers/`                    | Pembantu pengujian bersama (snapshot emas, sesi manajemen,…)                                                                                                                       | Diimpor melalui tes                                                                     |
| `tests/fixtures/`                                      | Data perlengkapan dan perlengkapan proses anak                                                                                                                                     | Diimpor melalui tes                                                                     |
| `tests/snapshots/`                                     | File emas untuk `tests/helpers/goldenSnapshot.ts`                                                                                                                                  | Diimpor melalui tes                                                                     |
| `tests/manual/`                                        | file `.http` untuk panggilan REST manual                                                                                                                                           | petunjuk                                                                                |
| `tests/security/`                                      | Skrip shell keamanan                                                                                                                                                               | Perlengkapan manual / unit-test                                                         |
| `tests/types/`                                         | Perlengkapan kontrak tingkat tipe                                                                                                                                                  | —                                                                                       |

Matriks lengkap: `CONTRIBUTING.md` → "Running Tests" dan [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Jalur                                              | Tujuan                                                                                                            |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Bagan helm (`Chart.yaml`, `values.yaml`, templat untuk penerapan, layanan, masuknya, PVC, rahasia, configmap)     |
| `deploy/kubernetes/base/`                          | Basis kustomisasi (namespace, penerapan, layanan, PVC, configmap, kebijakan jaringan, `secret.example.yaml`)      |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Hamparan khusus klaster (kelas penyimpanan, sumber daya, pemeriksaan)                                             |
| `deploy/kubernetes/components/`                    | Ikut serta dalam Ingress untuk ingress-nginx atau Traefik, masing-masing dengan aturan izin NetworkPolicy sendiri |

Lihat [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — gambar tambahan

| Jalur                               | Tujuan                                                                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Gambar browser tanpa kepala dengan proksi CDP untuk pelaksana web ChatGPT — lihat [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin menjembatani gambar, menulis file, mengolok-olok dan penjaga jaringan                                                     |
| `docker/vnc-browser/`               | Chromium dengan VNC untuk sesi browser interaktif                                                                               |

Gambar utama adalah root `Dockerfile`; lihat [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## resep komunitas `contrib/` — (tidak didukung secara resmi)

| Jalur                   | Tujuan                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Quadlet Podman (kontainer, volume, jaringan, Redis)                                                                                   |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                   |
| `contrib/windows/`      | peluncur `.bat` untuk dijalankan dari checkout Windows                                                                                |
| `contrib/session-sync/` | README untuk ekstensi browser sinkronisasi sesi pihak ketiga — lihat [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Jalur                           | Tujuan                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Plugin perintah minimal — lihat [PLUGINS.md](../frameworks/PLUGINS.md)        |
| `examples/plugins/`             | Contoh plugin: langfuse, request-logger, theme-manager, selamat datang-banner |
| `examples/quickstart/`          | Cuplikan klien: curl, Node.js (axios), PHP, Python                            |

---

## integrasi `.github/` — GitHub

| Jalur                                                        | Tujuan                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), pemindaian keamanan (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), suite `nightly-*.yml` terjadwal, penerbitan (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), alur kerja rilis dan pemeliharaan |
| `.github/actions/npm-ci-retry/`                              | Tindakan gabungan: `npm ci` dengan cache dan coba lagi                                                                                                                                                                                                                            |
| `.github/actions/prepare-unit-storage/`                      | Tindakan gabungan: mengosongkan ruang disk runner, lalu menginstal dependensi                                                                                                                                                                                                     |
| `.github/ISSUE_TEMPLATE/`                                    | Formulir masalah bug, fitur, dan cakupan pengujian                                                                                                                                                                                                                                |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Template PR default ditambah varian bugfix/feature                                                                                                                                                                                                                                |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Pemilik kode, tautan sponsor, pembaruan ketergantungan                                                                                                                                                                                                                            |
| `.github/labels.yml`                                         | Definisi label diterapkan oleh `npm run labels:sync`                                                                                                                                                                                                                              |
| `.github/copilot-instructions.md`                            | instruksi GitHub Copilot (permukaan instruksi agen)                                                                                                                                                                                                                               |

peta pekerjaan CI : [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git kait

| Mengajukan   | Tujuan                                                                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Pemeriksaan identitas Git, lint-staged, manifes gerbang, sinkronisasi dokumen, anggaran berapa pun, ratchet skala tipe, artefak terlacak, dan pemeriksaan snapshot ui-kit |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` pada pesan komit                                                                                                                 |
| `pre-push`   | Sengaja ringan: pemeriksaan kewarasan PATH/npm yang keluar 0                                                                                                              |

Runtime hook di `.husky/_/` dibuat saat instalasi dan tidak dilacak.

---

## Kiat navigasi

- **Kontributor baru?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Mengubah sesuatu yang umum** (penyedia, rute, modul DB, alat MCP, keterampilan A2A )? Ikuti [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Menambahkan penyedia?** Periksa [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) terlebih dahulu, lalu periksa ulang [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Berjalan secara lokal?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Menyebarkan?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Melepaskan?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Gerbang kualitas gagal?** [QUALITY_GATES.md](QUALITY_GATES.md) dan [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).
