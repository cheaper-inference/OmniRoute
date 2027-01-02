# Repository Map (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Perkara yang tinggal di mana: setiap direktori peringkat teratas dan fail akar yang dijejaki, dengan tujuan satu baris.**
>
> Gunakan peta ini untuk mencari jalan anda mengelilingi pangkalan kod, kemudian ikuti pautan ke dokumen khusus. Kiraan fail datang daripada `git ls-files` dan berubah dengan hampir setiap keluaran. Anggap mereka sebagai perintah magnitud.

## Pokok tingkat atas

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

Laluan setempat, terjana atau peribadi (semuanya didedahkan, tidak pernah dilakukan, tidak diterangkan lebih lanjut):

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

## Fail akar

Semua fail yang dijejaki pada akar repositori (`git ls-files | grep -v /`), dikumpulkan mengikut fungsi.

### Dokumentasi projek

| Fail                     | Tujuan                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `README.md`              | Halaman pendaratan: gambaran keseluruhan ciri, permulaan pantas, kaedah pemasangan |
| `CHANGELOG.md`           | Log perubahan setiap keluaran (serpihan daripada `changelog.d/` dilipat di sini)   |
| `ROADMAP.md`             | Pelan jalan awam                                                                   |
| `LICENSE`                | lesen MIT                                                                          |
| `THIRD_PARTY_NOTICES.md` | Notis untuk kod pihak ketiga yang digabungkan (contohnya pengikatan wreq-js)       |
| `CONTRIBUTING.md`        | Panduan penyumbang: persediaan, komitmen konvensional, matriks ujian, aliran PR    |
| `SECURITY.md`            | Dasar pelaporan kerentanan                                                         |
| `CODE_OF_CONDUCT.md`     | Jangkaan tingkah laku masyarakat                                                   |
| `llm.txt`                | Ringkasan projek teks biasa untuk perangkak dan pembantu LLM                       |

### Arahan pembantu AI

| Fail        | Tujuan                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Sumber kebenaran tunggal untuk setiap pembantu AI : konvensyen, pintu kualiti, Peraturan Keras |
| `CLAUDE.md` | Claude Code–delta khusus; mengimport `AGENTS.md`                                               |
| `GEMINI.md` | delta khusus Gemini; tunjuk balik pada `AGENTS.md`                                             |

Panduan bersarang juga wujud di sebelah kod yang mereka huraikan: `open-sse/services/AGENTS.md` dan `src/lib/db/AGENTS.md`.

### Manifes pakej dan rantai alat Nod

| Fail                       | Tujuan                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `package.json`             | npm manifes: skrip, kebergantungan, `engines`, `workspaces`, diterbitkan `files`       |
| `package-lock.json`        | Pokok pergantungan berkunci                                                            |
| `pnpm-workspace.yaml`      | senarai ruang kerja pnpm (`packages/*`, `open-sse`) dan senarai dibenarkan binaan asli |
| `.npmrc` / `.npmignore`    | npm config dan menerbitkan pengecualian                                                |
| `.node-version` / `.nvmrc` | Pin versi nod untuk pengurus versi                                                     |
| `flake.nix` / `flake.lock` | Nix dev shell dan kuncinya                                                             |
| `Makefile`                 | pintasan `make` yang mewakilkan kepada skrip npm                                       |

### TypeScript, Next.js dan docs build

| Fail                                      | Tujuan                                                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------ |
| `tsconfig.json`                           | Konfigurasi TypeScript asas dan alias laluan (`@/*`, `@omniroute/open-sse`)    |
| `tsconfig.typecheck-core.json`            | keping `npm run typecheck:core`                                                |
| `tsconfig.typecheck-noimplicit-core.json` | hirisan `npm run typecheck:noimplicit:core` ( `noImplicitAny` ketat).          |
| `tsconfig.typecheck-api.json`             | Potongan semakan taip laluan API (`scripts/check/check-api-typecheck.mjs`)     |
| `tsconfig.typecheck-dashboard.json`       | Potongan semak jenis papan pemuka (`npm run check:dashboard-typecheck`)        |
| `tsconfig.build.json`                     | Semakan jenis pengeluaran (`npm run typecheck:build`, `check:build-typecheck`) |
| `tsconfig.mitm.json`                      | MITM build config yang digunakan oleh `scripts/build/buildMitm.mjs`            |
| `next.config.mjs`                         | Next.js 16 config (output kendiri, alias binaan profil)                        |
| `source.config.ts`                        | Fumadocs `defineDocs` config: bahagian `docs/` yang disusun menjadi `/docs`    |
| `postcss.config.mjs`                      | saluran paip PostCSS / Tailwind                                                |

### Lint dan pemformatan

| Fail                                      | Tujuan                                                                                                |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Konfigurasi rata ESLint utama (`npm run lint`, dengan `config/quality/eslint-suppressions.json`)      |
| `eslint.complexity-ratchets.config.mjs`   | Konfigurasi kendiri yang digunakan oleh raket kerumitan dan kerumitan kognitif dalam satu pas ESLint  |
| `eslint.complexity.config.mjs`            | Konfigurasi kendiri dengan hanya teras `complexity` + `max-lines-per-function` (digunakan oleh ujian) |
| `prettier.config.mjs` / `.prettierignore` | peraturan dan pengecualian Prettier                                                                   |
| `.editorconfig`                           | Editor lalai (lekukan 2 ruang)                                                                        |
| `.markdownlint.json`                      | Penanda tanda turun lint (`npm run lint:md`), fail yang dilangkau dalam `.markdownlint-cli2.jsonc`    |
| `.vale.ini`                               | Prosa nasihat (`npm run lint:prose`), kosa kata dalam `.vale/`                                        |

### Ujian, penilaian dan liputan

| Fail                          | Tujuan                                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | suite jsdom Vitest : `npm run test:vitest:ui` (papan pemuka `.tsx`, cangkuk, ujian memory/skills )  |
| `vitest.mcp.config.ts`        | Suite Vitest nod: `npm run test:vitest` ( pelayan MCP, autoCombo, kombo, API `.spec.ts`)            |
| `vitest.quarantine.config.ts` | Menjalankan fail yang dikuarantin yang disenaraikan dalam `config/quality/vitest-exclusions.json`   |
| `vitest.e2e-live.config.ts`   | Suite Vitest pelayan langsung (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                       |
| `stryker.conf.mjs`            | Ujian mutasi Stryker (`npm run test:mutation`; mengira `tap.testFiles` daripada `mutate`)           |
| `stryker.disablebail.mjs`     | Varian Stryker tanpa jaminan, untuk ukuran ujian lebihan                                            |
| `promptfooconfig.yaml`        | suite keselamatan LLM promptfoo                                                                     |
| `codecov.yml`                 | Tetapan liputan tampalan Codecov                                                                    |

### Docker dan penempatan

| Fail                              | Tujuan                                                                              |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| `Dockerfile`                      | Imej berbilang peringkat (`builder` → `runner-base` → `runner-web` / `runner-cli*`) |
| `Dockerfile.bun`                  | Imej alternatif pada masa jalan Bun (dibina oleh `docker-publish.yml`)              |
| `docker-compose.yml`              | Karang lalai dengan profil (asas, web, cli, hos, memori, cliproxyapi, …)            |
| `docker-compose.prod.yml`         | Asingkan contoh gambar pengeluaran pada port 20130                                  |
| `docker-compose.selfhost.yml`     | Hos kendiri gelung balik satu arahan (berpasangan dengan `.env.selfhost.example`)   |
| `docker-compose.ollama-local.yml` | Docker OmniRoute bercakap dengan Ollama asli hos                                    |
| `.dockerignore`                   | pengecualian konteks binaan Docker                                                  |
| `fly.toml`                        | Konfigurasi apl Fly.io (port 20128, volum `/data` )                                 |

### Keselamatan, rantaian bekalan dan bot repositori

| Fail                                         | Tujuan                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks peraturan imbasan rahsia dan senarai yang dibenarkan                               |
| `.trivyignore`                               | Penindasan risiko yang diterima untuk imbasan imej bekas                                    |
| `.zizmor.yml`                                | zizmor GitHub Tindakan konfigurasi audit keselamatan                                        |
| `socket.yml`                                 | Konfigurasi apl Socket.dev (laluan diabaikan; bukan gerbang CI )                            |
| `sonar-project.properties`                   | konfigurasi projek SonarQube/SonarCloud                                                     |
| `knip.json`                                  | Knip konfigurasi files/exports/deps yang tidak digunakan (suapan `npm run check:dead-code`) |
| `.size-limit.json`                           | Belanjawan bersaiz bundle                                                                   |
| `.mergify.yml`                               | Konfigurasi gabungan-gilir gabungan                                                         |
| `.coderabbit.yaml`                           | konfigurasi semakan CodeRabbit                                                              |
| `.cbmignore`                                 | Abaikan senarai untuk indeks kod pangkalan kod-memori-mcp                                   |
| `.gitignore` / `.gitattributes` / `.mailmap` | Abaikan peraturan, pengakhiran baris LF untuk skrip, identiti pengarang kanonik             |

### Templat persekitaran, keadaan dan suapan

| Fail                        | Tujuan                                                                      |
| --------------------------- | --------------------------------------------------------------------------- |
| `.env.example`              | Templat disalin ke `.env` pada pemasangan pertama; senarai rujukan env vars |
| `.env.selfhost.example`     | Templat untuk `docker-compose.selfhost.yml`                                 |
| `.env.homolog.example`      | Templat untuk pelari homologasi (`npm run homolog`)                         |
| `.env.devin-bridge.example` | Contoh fail env untuk persediaan jambatan Devin                             |
| `.i18n-state.json`          | Keadaan terjemahan tambahan (cincang sumber bagi setiap dokumen dan tempat) |
| `news.json`                 | Suapan pengumuman setempat (skema v2) dibaca oleh papan pemuka              |

---

## aplikasi `src/` — Next.js

Kira-kira 4,550 fail yang dikesan. Laluan alias `@/*` → `src/*`.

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

### Penghala Apl `src/app/` —

| Laluan                                                              | Tujuan                                                                                                                                                                    |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | API serasi OpenAI awam : sembang, pelengkapan, respons, mesej, benam, imej, audio, video, muzik, kedudukan semula, penyederhanaan, carian, fail, kelompok, ws, model, …   |
| `app/api/v1beta/`                                                   | Titik akhir gaya Gemini                                                                                                                                                   |
| `app/api/` (folder lain)                                            | Laluan pengurusan dan pentadbir: pembekal, kombo, tetapan, kunci, penggunaan, log, mcp, a2a, acp, memori, kemahiran, evals, webhooks, terowong, pemalam, radar, alatan, … |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — lihat [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                               |
| `app/api/tools/traffic-inspector/`                                  | Pemeriksa Trafik REST API — lihat [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                              |
| `app/(dashboard)/dashboard/`                                        | Satu folder bagi setiap bahagian papan pemuka (penyedia, kombo, log, penggunaan, kos, cache, pemampatan, memori, taman permainan, alat carian, tetapan, alatan, …)        |
| `app/(dashboard)/home/`                                             | Skrin utama dan widgetnya                                                                                                                                                 |
| `app/docs/`                                                         | Pemapar dokumen memaparkan bahagian Fumadocs yang disenaraikan dalam `source.config.ts`                                                                                   |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Reka letak akar, kemasukan akar (ubah hala), manifes PWA, CSS global                                                                                                      |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Sempadan ralat dan sandaran                                                                                                                                               |

laluan API ikut `Route → CORS → Zod validation → optional auth → policy → handler`; lihat [ARCHITECTURE.md](ARCHITECTURE.md) dan [API_REFERENCE.md](../reference/API_REFERENCE.md).

Skrin Radar boleh dilihat secara lalai. Penyegerakan suapan bermula selepas persetujuan daripada skrin Radar atau Peringkat Percuma. Lihat [pengaktifan Radar](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### perpustakaan pelayan `src/lib/` —

Kira-kira 90 subfolder ditambah kira-kira 90 modul peringkat atas. Kumpulan utama:

| Kawasan                            | Folder / fail                                                                                                       | Menyelam dalam-dalam                                                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Pangkalan data                     | modul domain `db/` —, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                               | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Penggunaan, kuota dan perbelanjaan | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Pembekal dan model                 | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth dan kelayakan                | `oauth/` (penyedia/, perkhidmatan/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`               | `resolvePublicCred()` (dokumen pengendali, tidak disampaikan secara terbuka)                                                                   |
| Keselamatan dan tadbir urus        | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Ciri-ciri ejen                     | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Pemalam dan perkhidmatan           | `plugins/`, `services/` (pemasang perkhidmatan terbenam dan penyelia)                                               | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Penghalaan dan daya tahan          | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proksi dan rangkaian               | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, modul terowong                                 | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Pekerjaan dan penjadualan          | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Kebolehlihatan dan eksport         | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| penyepaduan CLI dan IDE            | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Sumber konteks                     | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Ciri-ciri lain                     | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Modul peringkat atas yang patut diketahui:

| Fail                                                           | Tujuan                                                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Caching respons dan idempotensi                                     |
| `webhookDispatcher.ts`                                         | Penghantaran webhook yang ditandatangani HMAC                       |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Pengurus terowong                                                   |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Semakan kesihatan kelayakan latar belakang dan litar muat semula    |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Penstrim pembersih tindak balas                                     |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Proses kitaran hayat                                                |
| `*.stub.ts`                                                    | Rintisan profil binaan ditukar dengan alias dalam `next.config.mjs` |

### pangkalan data `src/lib/db/` —

| Laluan                | Tujuan                                                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling)                                                                                  |
| `db/migrations/`      | Penghijrahan `.sql` bernombor, idempoten (291 fail pada masa penulisan; penomboran pengawal `check-migration-numbering.mjs` ) |
| `db/migrationRunner/` | Pelari migrasi                                                                                                                |
| `db/adapters/`        | penyesuai pemacu SQLite (better-sqlite3, nod:sqlite, bun:sqlite, sql.js)                                                      |
| `db/repositories/`    | pelaksanaan repositori SQLite (kombo, pratetap taman permainan, konfigurasi penghalaan)                                       |
| `db/<domain>.ts`      | Kira-kira 231 modul domain (penyedia, kombo, apiKeys, tetapan, penggunaan, …) — sentiasa mengimportnya secara langsung        |

### `src/domain/`, `src/server/`, `src/shared/`

| Laluan                                                         | Tujuan                                                                                                                                                          |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Enjin dasar                                                                                                                                                     |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Keputusan sandaran, dasar sekat masuk, peraturan kos                                                                                                            |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Cache kuota dan ketekunan syot kilat                                                                                                                            |
| `domain/assessment/`                                           | Penilaian model (penilai, pengkategori, penyembuh diri)                                                                                                         |
| `server/authz/`                                                | Saluran paip kebenaran dan pengawal laluan (`routeGuard.ts`) — lihat [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | resolusi asal Public/MCP/WS dan CORS — lihat [CORS.md](../security/CORS.md)                                                                                     |
| `server/ws/`                                                   | Pelayan WebSocket papan pemuka langsung                                                                                                                         |
| `shared/components/`                                           | Komponen papan pemuka dan penyesuai atas `packages/ui-kit` — lihat [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                         |
| `shared/constants/`                                            | Katalog pembekal (`providers.ts`), strategi penghalaan, alat CLI, peta ikon, senarai penafian pengepala huluan, …                                               |
| `shared/validation/`                                           | skema Zod dan pembantu pengesahan                                                                                                                               |
| `shared/utils/`                                                | Pemutus litar, pengesahan kunci API, tamat masa ambil, bendera ciri, …                                                                                          |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Perisian tengah kemasukan sembang, pembantu rangkaian, perkhidmatan pelanggan, cangkuk React                                                                    |

---

## ruang kerja enjin penstriman `open-sse/` —

npm workspace `@omniroute/open-sse` (kira-kira 2,390 fail yang dijejaki). Ia melakukan pemprosesan permintaan dan pelaksanaan pembekal. Gambaran keseluruhan: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Laluan                                                                                         | Tujuan                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Strategi penghalaan kombo — lihat [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                 |
| `autoCombo/`                                                                                   | Pemarkahan Auto-Kombo dan pek mod                                                                                                                           |
| `accountFallback.ts` + `accountFallback/`                                                      | Cooldown sambungan dan model lockout — lihat [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                     |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Penjejakan had kadar dan penghuraian pengepala                                                                                                              |
| `compression/`                                                                                 | Enjin mampatan (`engines/`), pek peraturan (`rules/`), `eval/`, `harness/`, `riskGate/` — lihat [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Penyegaran token, perakaunan penggunaan, caching, lorong kemasukan, kumpulan sesi, akaun Codex, pembantu laluan                                             |
| `__tests__/`                                                                                   | Suite Vitest yang terletak bersama (dikumpul oleh konfigurasi Vitest )                                                                                      |
| `AGENTS.md`                                                                                    | Panduan ejen untuk folder ini                                                                                                                               |

Corak: modul `X.ts` yang besar di sebelah folder `X/` bermakna modul telah dipecahkan kepada fail yang lebih kecil (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Laluan                | Tujuan                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `server.ts`           | kitaran hayat pelayan MCP                                                                    |
| `httpTransport.ts`    | Pengangkutan HTTP dan SSE yang boleh distrim                                                 |
| `scopeEnforcement.ts` | Pemeriksaan skop setiap alat                                                                 |
| `audit.ts`            | Pengelogan audit panggilan alat                                                              |
| `schemas/`            | Definisi dan skop alat                                                                       |
| `tools/`              | Pelaksanaan alat (ingatan, kemahiran, pemampatan,…)                                          |
| `toolSearch/`         | Carian alat                                                                                  |
| `README.md`           | Nota seni bina dalaman; katalog penuh ada dalam [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm ruang kerja

| Laluan                   | Tujuan                                                                                                                                                                                                                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: petikan terjual Kit CI UI Keak, digunakan sebagai sumber. `UPSTREAM.md` menyematkan komit huluan, `PATCHES.md` menyenaraikan patch tempatan. `src/` disegerakkan hanya oleh `scripts/dev/sync-ui-kit.sh` dan dikawal oleh `npm run check:ui-kit-snapshot`. Lihat [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: antara muka kolam pelayar dan pelaksanaan (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Disenaraikan dalam `workspaces`; kolam penyemak imbas masa jalan yang digunakan oleh get laluan tinggal di `open-sse/services/`                                    |

## `@omniroute/` — pakej yang diterbitkan secara berasingan

Ini bukan ruang kerja npm. Setiap satu mempunyai `package.json` dan fail kunci sendiri; folder dihantar dalam tarball `omniroute` (`files: ["@omniroute/"]`).

| Laluan                           | Tujuan                                                                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | pemalam OpenCode (penemuan model, pengesahan `/connect` ); digunakan oleh `omniroute setup-opencode` — lihat [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | pemalam OpenCode untuk v2 Janji API — lihat [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                                  |
| `@omniroute/opencode-provider/`  | Penjana konfigurasi statik; ditandai ditamatkan dalam `package.json` sendiri yang memihak kepada `opencode-plugin`                                    |

---

## `bin/` — CLI dan skrip ops

| Laluan                                                                      | Tujuan                                                                                         |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Entri CLI utama (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                |
| `reset-password.mjs`                                                        | perduaan `omniroute-reset-password`                                                            |
| `mcp-server.mjs`                                                            | titik masuk MCP stdio                                                                          |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Jambatan bantu / titik masuk MCP                                                               |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM menyelesaikan cangkuk yang memetakan alias laluan tsconfig untuk pemasangan global         |
| `nodeRuntimeSupport.mjs`                                                    | Semakan versi Node.js yang disokong                                                            |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Skrip pemulihan insiden hos sendiri (kongsi `_ops-common.sh`)                                  |
| `cold-start-bench.sh`                                                       | Tanda aras permulaan sejuk — lihat [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                 |
| `cli/commands/`                                                             | Satu modul bagi setiap perintah CLI (kira-kira 100, termasuk penyepaduan `setup-*` )           |
| `cli/api-commands/`                                                         | Dihasilkan daripada `docs/openapi.yaml` oleh `npm run build:cli-api` — jangan edit             |
| `cli/locales/`                                                              | katalog mesej CLI (67 tempat)                                                                  |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                    |
| `cli/tray/`                                                                 | Dulang sistem dan autostart ( hujung belakang Windows PowerShell, systray pada macOS/Linux)    |
| `cli/runtime/`                                                              | Resolusi masa jalan asli (`sqliteRuntime.mjs`, `magicBytes.mjs`), penyelia proses              |
| `cli/*.mjs`                                                                 | Pembantu yang dikongsi (args, klien API, dir data, penyulitan, stor pembekal, stor tetapan, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | dalaman dan konvensyen CLI                                                                     |

Lihat [CLI-TOOLS.md](../reference/CLI-TOOLS.md) dan [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## apl desktop `electron/` —

| Laluan                                                     | Tujuan                                                                                 |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `main.js`                                                  | proses utama Electron (tetingkap, pelayan terbenam, dulang, kemas kini)                |
| `preload.js`                                               | jambatan IPC terdedah kepada pemapar                                                   |
| `lib/`                                                     | Kitaran hayat tetingkap, kesediaan pelayan, pengawas kesihatan, keutamaan pelayan jauh |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Tetingkap gesaan pelayan jauh                                                          |
| `processTree.js`, `sqlite-inspection.js`                   | Pembersihan proses kanak-kanak dan pembantu pemeriksaan SQLite                         |
| `package.json` / `package-lock.json`                       | konfigurasi pembina elektron dan kebergantungan Electron                               |
| `assets/`                                                  | Ikon apl dan dulang (`.ico`, `.icns`, `.png`)                                          |
| `README.md`                                                | Nota dalaman — lihat [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                  |

## `public/` — aset statik

| Laluan                                      | Tujuan                                                                                                                |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logo penyedia dimuatkan oleh id (`/providers/<id>.svg`); asal dalam `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Pelayar dan ikon PWA                                                                                                  |
| `sw.js`                                     | Pekerja perkhidmatan — lihat [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                   |
| `openapi.yaml`                              | Salinan `docs/openapi.yaml` yang dijana oleh `npm run gen:public-openapi`                                             |
| `images/`, `sponsors/`, `deyin.svg`         | Gambar rajah aliran peringkat, sepanduk penaja, karya seni README                                                     |

## `skills/` — Kemahiran Ejen

46 kemahiran, satu folder setiap satu dengan `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), tambah `skills/README.md`. `src/lib/agentSkills/catalog.ts` membacanya pada masa jalan dan mendedahkannya melalui `/api/agent-skills`, MCP dan A2A. Kebanyakan manifes dijana oleh `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` menyemak drift). Lihat [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## binaan `scripts/` —, pagar dan perkakas

Kira-kira 435 fail yang dikesan. Skrip baharu dimasukkan ke dalam salah satu subfolder yang dibenarkan oleh `AGENTS.md`; kod sekali sahaja masuk dalam `scripts/ad-hoc/`.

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

Pintu masuk yang kerap digunakan:

| Skrip                                                               | Tujuan                                                                                                |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | pelari `npm run dev` / `npm start`                                                                    |
| `build/build-next-isolated.mjs`                                     | Membina Next.js selepas semakan pergantungan asli dalam `npm run build` dan `npm run build:fast`      |
| `build/colocate-standalone.mjs`                                     | Menggabungkan pekerja kendiri selepas Next.js berjaya dalam `npm run build`                           |
| `build/prepublish.ts`                                               | `npm run build:cli`: memasang npm `dist/`                                                             |
| `build/postinstall.mjs`                                             | npm `postinstall` cangkuk                                                                             |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                          |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (menjana semula PROVIDER_REFERENCE.md)                               |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (menghasilkan `src/app/docs/lib/openapi.generated.ts`)                           |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (cermin dokumen)                                                                   |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                             |
| `release/aggregate-changelog.mjs`                                   | Melipat serpihan `changelog.d/` menjadi `CHANGELOG.md`                                                |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (pintu ketepatan dokumen)                                             |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (sekat laluan `_*` akar yang dijejaki)                              |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (ratchet metrik melawan `config/quality/`)                                  |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                    |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                |
| `dev/new-worktree.sh`                                               | Mencipta worktree pembangunan terpencil — lihat [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Menyegerakkan `packages/ui-kit/src` ke komit huluan yang disematkan                                   |

Inventori dan dasar gerbang: [QUALITY_GATES.md](QUALITY_GATES.md).

## konfigurasi versi `config/` — dan keadaan get

| Laluan                                   | Tujuan                                                                                                              |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Tempat yang disokong (sumber kiraan tempat) dan skemanya                                                            |
| `payloadRules.json`                      | Peraturan muatan huluan (`open-sse/services/payloadRules.ts`)                                                       |
| `cli-tools-manifest.json`                | Manifes alat CLI yang boleh disepadukan (`bin/cli/cli-manifest.mjs`)                                                |
| `alibaba-free-tier-allowlist.json`       | Alibaba senarai dibenarkan model peringkat bebas                                                                    |
| `ci/toolchain.json`                      | versi rantai alat CI                                                                                                |
| `quality/quality-baseline.json`          | Garis dasar ratchet berbilang metrik (liputan, amaran, pertindihan, …)                                              |
| `quality/*-baseline.json`                | Garis dasar beku untuk gerbang individu (kerumitan, pertindihan, saiz fail, kepingan semak taip, penemuan ujian, …) |
| `quality/*-allowlist.json`               | Senarai dibenarkan pintu (pergantungan, lesen, atribusi AI, ujian adik-beradik yang dilupakan, …)                   |
| `quality/eslint-suppressions.json`       | Penindasan ESLint beku digunakan oleh `npm run lint`                                                                |
| `quality/gate-manifest.json`             | Manifes gerbang disemak oleh `scripts/quality/gate-manifest.mjs`                                                    |
| `quality/vitest-exclusions.json`         | Inventori kuarantin untuk `vitest.quarantine.config.ts`                                                             |
| `quality/release-acceptance.schema.json` | Skema bukti pelepasan-penerimaan — lihat [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)               |
| `release/`                               | Penyesuaian Changelog dan manifes asli wreq-js, inventori lesen dan notis                                           |

## serpihan log perubahan `changelog.d/` —

PR menambah satu serpihan dan bukannya mengedit `CHANGELOG.md`: `features/`, `fixes/` atau `maintenance/`, bernama `<PR-number>-<slug>.md`. Pada masa keluaran `scripts/release/aggregate-changelog.mjs` melipatnya menjadi `CHANGELOG.md` dan memadamkannya; `npm run check:changelog-integrity` mengesahkan mereka. Butiran dalam `changelog.d/README.md`.

---

## `docs/` — dokumentasi awam

Bahagian yang disenaraikan dalam `source.config.ts` disusun ke dalam tapak `/docs` (dengan beberapa halaman keselamatan pengendali sahaja dikecualikan); `docs/meta.json` menetapkan susunan bar sisi. Mulakan pada [README.md](../README.md).

| Laluan                  | Kandungan                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`      | Permulaan pantas, hos sendiri, pembekal, peringkat percuma, Auto-Kombo dan panduan kuki web                                                                                |
| `guides/`               | Panduan pengendali dan pembangun: persediaan, Docker, Electron, PWA, Termux, CLIs, i18n, penyelesaian masalah, panduan pengguna                                            |
| `architecture/`         | Seni bina, rujukan asas kod, resipi pengubahsuaian, authz, ketahanan, gerbang kualiti, sistem reka bentuk, peta ini                                                        |
| `reference/`            | rujukan API, pembolehubah persekitaran, bendera ciri, alat CLI, peringkat percuma, rujukan penyedia yang dijana, penyedia yang dialih keluar                               |
| `frameworks/`           | MCP, A2A, ACP, kemahiran, ingatan, pemalam, ejen awan, webhooks, evals, eksport log, Radar, Taman Permainan, …                                                             |
| `routing/`              | Kombo Auto, replay/routing penaakulan, bahagian kuota, tangga langganan, kos sifar yang ketat, …                                                                           |
| `security/`             | Pengawal, pembersihan ralat, CORS, SSO, dasar jalan keluar, peringkat pengawal laluan, rantaian bekalan, …                                                                 |
| `compression/`          | Panduan mampatan, enjin, RTK, format peraturan, pek bahasa, penyuntingan konteks                                                                                           |
| `ops/`                  | Aliran keluaran, percabangan, gabungan kereta api, penempatan (VM, Fly.io, Kubernetes), pangkalan data, proksi, pokok kerja, butiran Peraturan Keras                       |
| `providers/`            | Panduan setiap pembekal (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                              |
| `comparison/`           | OmniRoute berbanding dengan alternatif                                                                                                                                     |
| `integrations/`         | Nota integrasi (fal.ai asli, MarkItDown MCP); tidak disusun menjadi `/docs`                                                                                                |
| `openapi.yaml`          | sumber OpenAPI ; suapan `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` dan `bin/cli/api-commands/`                                                         |
| `diagrams/`             | Sumber ikan duyung (`.mmd`), menghasilkan SVGs (`exported/`) dan README SVGs daripada `scripts/docs/gen-readme-*`                                                          |
| `assets/`               | Bahasa-bendera SVGs dan aset README lain                                                                                                                                   |
| `screenshots/`          | Tangkapan skrin yang digunakan oleh README dan panduan                                                                                                                     |
| `i18n/`                 | Cermin yang diterjemahkan: satu folder setiap tempat (66) dengan dokumen akar dan subset `docs/` ; dihasilkan oleh `npm run i18n:run` — lihat [I18N.md](../guides/I18N.md) |
| `*.md` peringkat atasan | `README.md` (indeks dokumen), `DEVELOPER-ENVIRONMENT.md` dan beberapa nota kendiri                                                                                         |

Titik kemasukan utama: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (dijana oleh `npm run gen:provider-reference`).

---

## suite ujian `tests/` —

Kira-kira 9,670 fail yang dikesan. Fail ujian berada di sini, bukan dalam akar projek. Pengecualian: folder `__tests__/` terletak bersama dalam `src/` dan `open-sse/` yang dikumpulkan oleh konfigurasi Vitest.

| Laluan                                                 | Kandungan                                                                                                                                                                       | pelari                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Ujian unit (lebih 9,000 fail): banyak di peringkat atas, serta folder domain (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Pelari ujian nod (`npm run test:unit`); `*.tsx` melalui `test:vitest:ui`                |
| `tests/unit/serial/`                                   | Ujian sensitif CPU dijalankan dengan serentak 1                                                                                                                                 | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suites di dalam pokok unit                                                                                                                                               | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Ujian integrasi berbilang modul dan DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                            | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + suite langsung `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                         | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` terhadap contoh yang sedang berjalan                                                                                                                           | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Suite homologasi (`api/`, `ui/` dengan konfigurasi Playwright sendiri)                                                                                                          | `npm run homolog` — lihat [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                     |
| `tests/load/`                                          | Muatkan dan rendam skrip (k6)                                                                                                                                                   | Aliran kerja daya tahan setiap malam                                                    |
| `tests/_setup/`                                        | `--import` / fail persediaan (dir data terpencil, pengawal jalan keluar, polifill Vitest UI )                                                                                   | Dimuat oleh pelari                                                                      |
| `tests/_helpers/`, `tests/helpers/`                    | Pembantu ujian yang dikongsi (gambar emas, sesi pengurusan, …)                                                                                                                  | Diimport melalui ujian                                                                  |
| `tests/fixtures/`                                      | Data perlawanan dan lekapan proses kanak-kanak                                                                                                                                  | Diimport melalui ujian                                                                  |
| `tests/snapshots/`                                     | Fail emas untuk `tests/helpers/goldenSnapshot.ts`                                                                                                                               | Diimport melalui ujian                                                                  |
| `tests/manual/`                                        | fail `.http` untuk panggilan REST manual                                                                                                                                        | Manual                                                                                  |
| `tests/security/`                                      | Skrip shell keselamatan                                                                                                                                                         | Lekapan manual / ujian unit                                                             |
| `tests/types/`                                         | Lekapan kontrak peringkat jenis                                                                                                                                                 | —                                                                                       |

Matriks penuh: `CONTRIBUTING.md` → "Ujian Berjalan" dan [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Laluan                                             | Tujuan                                                                                                                     |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Carta helm (`Chart.yaml`, `values.yaml`, templat untuk penggunaan, perkhidmatan, kemasukan, PVC, rahsia, peta konfigurasi) |
| `deploy/kubernetes/base/`                          | Kustomize base (ruang nama, penempatan, perkhidmatan, PVC, peta konfigurasi, dasar rangkaian, `secret.example.yaml`)       |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Tindanan khusus kluster (kelas storan, sumber, kuar)                                                                       |
| `deploy/kubernetes/components/`                    | Ikut serta Ingress untuk ingress-nginx atau Traefik, masing-masing dengan peraturan membenarkan NetworkPolicy              |

Lihat [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## imej tambahan `docker/` —

| Laluan                              | Tujuan                                                                                                                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Imej penyemak imbas tanpa kepala dengan proksi CDP untuk ChatGPT Web executor — lihat [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | imej jambatan Devin, mengarang fail, olok-olok dan pengawal rangkaian                                                               |
| `docker/vnc-browser/`               | Chromium dengan VNC untuk sesi penyemak imbas interaktif                                                                            |

Imej utama ialah `Dockerfile` akar ; lihat [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## resipi komuniti `contrib/` — (tidak disokong secara rasmi)

| Laluan                  | Tujuan                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Kuadlet Podman (bekas, isipadu, rangkaian, Redis)                                                                                           |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                         |
| `contrib/windows/`      | pelancar `.bat` untuk berlari dari pembayaran Windows                                                                                       |
| `contrib/session-sync/` | README untuk sambungan penyemak imbas penyegerak sesi pihak ketiga — lihat [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Laluan                          | Tujuan                                                                  |
| ------------------------------- | ----------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Pemalam arahan minimum — lihat [PLUGINS.md](../frameworks/PLUGINS.md)   |
| `examples/plugins/`             | Contoh pemalam: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Coretan pelanggan: curl, Node.js (axios), PHP, Python                   |

---

## `.github/` — GitHub

| Laluan                                                       | Tujuan                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), imbasan keselamatan (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), suite `nightly-*.yml` yang dijadualkan, penerbitan (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), aliran kerja keluaran dan penyelenggaraan |
| `.github/actions/npm-ci-retry/`                              | Tindakan komposit: `npm ci` dengan cache dan cuba semula                                                                                                                                                                                                                                         |
| `.github/actions/prepare-unit-storage/`                      | Tindakan komposit: membebaskan ruang cakera pelari, kemudian memasang kebergantungan                                                                                                                                                                                                             |
| `.github/ISSUE_TEMPLATE/`                                    | Borang isu pepijat, ciri dan liputan ujian                                                                                                                                                                                                                                                       |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Templat PR lalai serta varian bugfix/feature                                                                                                                                                                                                                                                     |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Pemilik kod, pautan penajaan, kemas kini pergantungan                                                                                                                                                                                                                                            |
| `.github/labels.yml`                                         | Takrif label digunakan oleh `npm run labels:sync`                                                                                                                                                                                                                                                |
| `.github/copilot-instructions.md`                            | arahan GitHub Copilot (permukaan arahan ejen)                                                                                                                                                                                                                                                    |

peta kerja CI : [QUALITY_GATES.md](QUALITY_GATES.md).

## cangkuk `.husky/` — git

| Fail         | Tujuan                                                                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pre-commit` | Semakan identiti Git, berperingkat lint, manifes gerbang, penyegerakan dokumen, sebarang belanjawan, ratchet skala jenis, artifak terjejak dan semakan syot kilat ui-kit |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` pada mesej komit                                                                                                                |
| `pre-push`   | Sengaja ringan: cek kewarasan PATH/npm yang keluar dari 0                                                                                                                |

Masa jalan cangkuk dalam `.husky/_/` dijana semasa pemasangan dan tidak dijejaki.

---

## Petua navigasi

- **Penyumbang baharu?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Mengubah sesuatu yang biasa** (penyedia, laluan, modul DB, alat MCP, kemahiran A2A )? Ikuti [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Menambah pembekal?** Semak [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) dahulu, kemudian semak silang [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Berjalan secara tempatan?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Menggunakan?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Melepaskan?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Pintu yang berkualiti gagal?** [QUALITY_GATES.md](QUALITY_GATES.md) dan [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).
