# Contributing to OmniRoute (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Setup ng Pag-unlad

### Mga kinakailangan

- **Node.js** `>=22.22.2 <23`, o `>=24.0.0 <27` (inirerekomenda: 24 LTS)
- **npm** 10 +

> **Windows na may Node 24:** gamitin ang kasalukuyang 24 LTS patch release (hindi bababa sa 24.20.0). Maaaring i-abort ang mga naunang release pagkatapos ng matagumpay na mga pagsubok kapag isinara ng `--test-force-exit` ang proseso. [Windows libuv fix](https://github.com/nodejs/node/pull/61999) ng Node ay tumutugon sa runtime crash na ito; panatilihing naka-enable ang mga paninindigan sa pagsubok at paglabas ng runner.

- **Git**

### I-clone at I-install

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Gumamit ng checkout na may sarili nitong dependency tree para sa pag-install. Upang tumugma sa npm na bersyon ng CI, gamitin ang pin sa [config/ci/toolchain.json](../../../config/ci/toolchain.json).

Inihahanda `setup:dev` ang naka-lock Bun executable, bini-verify ang naka-install na native runtime, sini-sync `.env`, at nag-i-install ng Husky hooks. Ihanda ang OpenCode executable bago patakbuhin ang integration suite nang lokal.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Mga variable ng kapaligiran

Patakbuhin ang `npm run env:sync` upang lumikha ng `.env` mula sa template o magdagdag ng mga nawawalang entry. Binubuo nito ang machine ID salt para sa isang bagong kapaligiran at pinapanatili ang mga umiiral na halaga. Ang server ay nagbibigay ng JWT at API key secrets sa unang pagsisimula.

Mga pangunahing variable para sa pag-unlad:

| Variable               | Default ng Pag-unlad     | Paglalarawan                                                                                                                                   |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Port ng server                                                                                                                                 |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL para sa frontend                                                                                                                      |
| `JWT_SECRET`           | (binuo sa startup)       | JWT signing secret                                                                                                                             |
| `INITIAL_PASSWORD`     | _(unset)_                | Opsyonal na password sa unang boot; iwanang hindi nakatakda para sa onboarding wizard (isang beses na bootstrap token sa mga log off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Mag-log verbosity level                                                                                                                        |

### Mga Setting ng Dashboard

Nagbibigay ang dashboard ng UI toggle para sa mga feature na maaari ding i-configure sa pamamagitan ng mga variable ng kapaligiran:

| Pagtatakda ng Lokasyon | I-toggle           | Paglalarawan                                          |
| ---------------------- | ------------------ | ----------------------------------------------------- |
| Mga Setting → Advanced | Debug Mode         | Paganahin ang mga log ng kahilingan sa pag-debug (UI) |
| → ang mga setting      | Sidebar Visibility | Show/hide sidebar na mga seksyon                      |

Ang mga setting na ito ay naka-store sa database at nagpapatuloy sa mga pag-restart, na na-override ang mga env var default kapag nakatakda.

### Tumatakbo sa Lokal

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

Ang build ng contributor ay nagsasagawa ng compile-only validation: hindi nito binubuo ang standalone distribution o bumuo ng mga opsyonal na asset ng native packaging. Gamitin ang regular na production build kapag kailangan mong i-validate ang shippable bundle.

### Bumuo ng Output Layout

| Direktoryo | Mga nilalaman                                                                 | Sinusubaybayan |
| ---------- | ----------------------------------------------------------------------------- | -------------- |
| `src/`     | Pinagmulan ng application (TypeScript / TSX)                                  | Oo             |
| `.build/`  | Mga intermediate — `next build` na output (giignore, `distDir = .build/next`) | Hindi          |
| `dist/`    | Naipapadalang bundle — na binuo ng `assembleStandalone` (giignore)            | Hindi          |

Ang build pipeline ay isang solong pass:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

Bukod pa rito, nililinis muna `npm run build:release` ang parehong mga direktoryo at isinusulat `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) bilang isang integrity sentinel sa pag-deploy.

Ginagamit ng `npm run build:contributor` ang backend-only build profile. Pansamantala itong nag-stub ng mga file UI sa dashboard habang gumagawa, pinapanatili ang mga humahawak ng ruta API, at nire-restore ang mga orihinal na file pagkatapos ng build. Gamitin ang `npm run build` para sa mga pagbabagong nakakaapekto sa dashboard UI o para sa buong pagpapatunay ng release; ang profile ng contributor ay hindi isang kapalit para sa release build.

> **VPS deploy note:** ang malayuang direktoryo ng imahe `/usr/lib/node_modules/omniroute/app/` ay hindi nagbabago. Ang mga kasanayan sa pag-deploy ay nag-sync ng mga nilalaman ng `dist/` dito. Tanging ang in-repo build output path ang inilipat (`app/` → `dist/`).

Default na URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Daloy ng Trabaho sa Git

> ⚠️ **HUWAG KAILANMAN direktang mag-commit sa `main`.** Palaging gumamit ng mga feature branch.
>
> **Base ng PR:** i-target ang aktibong branch na `release/vX.Y.Z` (hindi ang `main`). Tingnan ang
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) para sa
> modelong isang release kada branch + pag-tag sa pag-release.

```bash
# Gumawa ng branch mula sa pinakabagong tip ng aktibong release (halimbawa: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... gawin ang mga pagbabago ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Magbukas ng Pull Request na may base = release/v3.8.49
```

### Pagpapangalan ng Branch

| Prefix      | Layunin                        |
| ----------- | ------------------------------ |
| `feat/`     | Mga bagong feature             |
| `fix/`      | Mga pag-aayos ng bug           |
| `refactor/` | Muling pagsasaayos ng code     |
| `docs/`     | Mga pagbabago sa dokumentasyon |
| `test/`     | Mga idinagdag/inayos na test   |
| `chore/`    | Tooling, CI, mga dependency    |

### Mga Mensahe ng Commit

Sundin ang [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Mga scope (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Pagpapatakbo ng mga Pagsusulit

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

Mga tala sa saklaw:

- nililinis ng `npm run test:coverage` `coverage/` bago patakbuhin `c8`. Sinusukat nito ang source coverage para sa pangunahing unit test suite, hindi kasama `tests/**`, at may kasamang `open-sse/**`.
- Ang mga `--check-coverage` flag nito ay nagpapatupad ng 60% statements/lines/functions/branches. Iyon ang ganap na palapag ng Hard Rule 9 sa [`AGENTS.md`](../../../AGENTS.md), hindi ang bar na nagpapasya sa isang pull request.
- Ang blocking bar ay ang coverage ratchet: ang `coverage.*` metrics sa [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), hinuhusgahan ng CI** Saklaw** suriin. Basahin ang kasalukuyang mga halaga mula sa file na iyon, hindi mula sa isang doc: ang release ay humihigpit sa mga ito gamit ang `npm run quality:ratchet -- --update`. Ang isang run na pumasa sa 60% floor ay maaari pa ring mabigo sa ratchet.
- Sa isang tipikal na makina ng pag-unlad ang monolitikong `npm run test:coverage` ay maaaring hindi matapos. Nagsusulat ang buong suite ng sampu-sampung gigabytes ng raw V8 coverage, at tinitiklop `c8` ang lahat ng ito sa pagtatapos ng run. Hindi ito pinapatakbo CI sa ganoong paraan. Ang bawat unit shard ay nakatiklop ng sarili nitong saklaw, at ang Coverage job ay pinagsasama ang mga resulta ng shard sa isang ulat ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), mga seksyong "Unit coverage: merged per shard" at "The coverage ratchet runs in `test-coverage`").
- Upang basahin ang resulta na nagpapasya sa isang pull request, buksan ito** Saklaw** suriin. Ang buod ng trabaho ay naglalaman ng ulat sa saklaw at ang resulta ng ratchet, at ang `coverage-report` artifact ay mayroong `coverage-summary.json` at `coverage-report.md`. Ang trabaho ay tumatakbo lamang kapag ang bawat unit shard ay tumakbo at pumasa. Sa isang draft na pull request, sa isang pull request, ang CI ay inuuri bilang walang pagbabago sa code, o pagkatapos ng red shard,** Saklaw** mga palabas bilang nilaktawan, na walang buod o artifact. Sa isang non-draft pull request na nagbabago ng code at binuksan mula sa isang sangay ng repositoryong ito, ang**PR Komento sa Saklaw** Ipino-post ng trabaho ang ulat bilang komento. Kapag hindi tumakbo ang Coverage, sinasabi ng komentong iyon na hindi available ang coverage artifact.
- Kung binago ng isang PR ang production code sa `src/`, `open-sse/`, `electron/`, o `bin/`, dapat itong magdagdag o mag-update ng mga awtomatikong pagsubok sa parehong PR
- Ini-print ng `npm run coverage:report` ang detalyadong ulat ng file-by-file mula sa pinakabagong coverage run
- Pinapanatili ng `npm run test:coverage:legacy` ang mas lumang sukatan para sa makasaysayang paghahambing
- Tingnan ang `docs/ops/COVERAGE_PLAN.md` para sa phased na roadmap ng pagpapabuti ng coverage

### Pull Request Requirements

Bago magbukas ng PR, gamitin ang [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) para patakbuhin ang nakatutok na loop para sa binago mo. Ang buong unit suite (sharded sa CI, tingnan [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, ang coverage floor at ratchet (tingnan ang "Mga tala sa saklaw" sa itaas), at ang production build ay responsibilidad ng CI— na patakbuhin ang mga ito nang lokal ay hindi nagdaragdag ng signal na hindi na ibibigay sa iyo ng mga PR checks, at sa mas maliliit na makina maaari itong mababad sa host (#8084):

- Patakbuhin ang mga test file na sumasaklaw sa iyong pagbabago: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- tumakbo `npm run lint`
- Isama o i-update ang mga automated na pagsubok sa parehong PR sa tuwing nagbabago ang production code
- Sa `node:test` file, ilagay ang bawat top-level `await` (gaya ng `await import(...)`) bago ang unang `test()` / `describe()`: sa ilalim ng `--test-force-exit`, ang mga pagsubok na nakarehistro pagkatapos na ito ay hindi maaaring tumakbo nang tahimik (#18045; ipinapatupad ng `npm run check:test-tla-order`)
- Isama ang binago o idinagdag na mga test file sa paglalarawan PR kapag nagbago ang production code
- Suriin ang resulta ng SonarQube sa PR kapag ang mga lihim ng proyekto ay na-configure sa CI

Kasalukuyang katayuan ng pagsubok:** 122 unit test files** sumasaklaw:

- Mga tagapagsalin ng provider at conversion ng format
- Paglilimita sa rate, circuit breaker, at katatagan
- Semantic cache, idempotency, pagsubaybay sa pag-unlad
- Mga pagpapatakbo ng database at schema (21 DB modules)
- OAuth daloy at pagpapatunay
- API endpoint validation (Zod v4)
- MCP server tool at pagpapatupad ng saklaw
- Mga sistema ng Memorya at Kasanayan

---

## Estilo ng Code

- **ESLint** — Patakbuhin ang `npm run lint` bago mag-commit
- **Prettier** — Awtomatikong fina-format sa pamamagitan ng `lint-staged` kapag nagko-commit (2 espasyo, mga semicolon, mga dobleng panipi, 100-character na lapad, es5 trailing comma)
- **TypeScript** — Gumagamit ang lahat ng code sa `src/` ng `.ts`/`.tsx`; gumagamit ang `open-sse/` ng `.ts`/`.js`; idokumento gamit ang TSDoc (`@param`, `@returns`, `@throws`)
- **Walang `eval()`** — Ipinapatupad ng ESLint ang `no-eval`, `no-implied-eval`, `no-new-func`
- **Pagpapatunay gamit ang Zod** — Gumamit ng mga Zod v4 schema para sa pagpapatunay ng lahat ng input ng API
- **Pagpapangalan**: Mga file = camelCase/kebab-case, mga component = PascalCase, mga constant = UPPER_SNAKE

### Pangangasiwa ng error / mga walang-lamang catch block

Huwag kailanman mag-iwan ng `catch` nang walang paliwanag. Uriin ito sa isa sa dalawang kategorya (isinasagawa nito
ang mahigpit na panuntunang "huwag kailanman tahimik na balewalain ang mga error sa mga SSE stream"):

- **Sinadya (sarili nating best-effort na cleanup/telemetry)** — inaasahan at
  hindi nakapipinsala ang pagkabigo rito; magdagdag ng isang linyang komento na nagpapaliwanag, nang walang logging (ang pag-log sa bawat request ang
  ingay na iniiwasan ng kumbensiyong ito).

  ```ts
  } catch {} // inaasahan ang pagsasara ng nakasara nang controller pagkatapos madiskonekta ang client
  ```

- **Dapat i-log (external/caller-supplied na code, o binabago ng pagbalewala ang control flow)** — panatilihin
  ang catch (huwag kailanman hayaang sirain nito ang stream) ngunit maglabas ng may-kontekstong `console.debug`/`warn` upang
  matukoy ang pagkabigo.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Tingnan ang `open-sse/utils/stream.ts` at `open-sse/utils/streamHandler.ts` para sa mga inilapat na halimbawa.

---

## Istruktura ng Proyekto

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

## Pagdaragdag ng Bagong Provider

### Hakbang 1: Irehistro ang mga Constant ng Provider

Idagdag sa `src/shared/constants/providers.ts` — bina-validate ng Zod sa pag-load ng module.

### Hakbang 2: Magdagdag ng Executor (kung kailangan ng custom na lohika)

Gumawa ng executor sa `open-sse/executors/your-provider.ts` na nag-e-extend sa base executor.

### Hakbang 3: Magdagdag ng Translator (kung hindi OpenAI ang format)

Gumawa ng mga translator ng request/response sa `open-sse/translator/`.

### Hakbang 4: Magdagdag ng Config ng OAuth (kung nakabatay sa OAuth)

Idagdag ang mga credential ng OAuth sa `src/lib/oauth/constants/oauth.ts` at ang service sa `src/lib/oauth/services/`.

Kung namamahagi ang upstream provider ng pampublikong OAuth client_id/secret o Firebase Web API key sa loob ng pampublikong CLI / browser bundle nito, **huwag** itong i-embed bilang string literal. Gamitin ang `resolvePublicCred()` mula sa `open-sse/utils/publicCreds.ts` at magdagdag ng naka-mask na byte entry sa `EMBEDDED_DEFAULTS`. Nakadokumento ang buong kinakailangang workflow sa [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Sa loob ng mga handler/executor, ang mga mensahe ng error na nakararating sa client ay dapat dumaan sa `buildErrorBody()` / `sanitizeErrorMessage()` mula sa `open-sse/utils/error.ts` — huwag kailanman ilagay ang raw na `err.stack` o `err.message` sa body ng Response. Tingnan ang [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Hakbang 5: Irehistro ang mga Model

Idagdag ang mga depinisyon ng model sa `open-sse/config/providerRegistry.ts`.

### Hakbang 6: Magdagdag ng mga Test

Sumulat ng mga unit test sa `tests/unit/` na sumasaklaw, bilang minimum, sa:

- Pagpaparehistro ng provider
- Pagsasalin ng request/response
- Pangangasiwa ng error

---

## Ayusin ang isang libreng plano sa loob ng 10 minuto

1. Buksan ang opisyal na pahina ng provider. Kopyahin ang pangungusap o JSON field na nagpapakita ng pagbabago.
2. Hanapin ang row sa `open-sse/config/freeModelCatalog.data.ts`. I-update `monthlyTokens`, `freeType`, o ang IDs kung kinakailangan. I-update ang `// evidence:` comment gamit ang URL, petsa, at quote. Itakda ang `FREE_CATALOG_CURATED_AT` sa petsa kung kailan mo tiningnan ang pinagmulan.
3. Para sa isang row na nagbibigay pa rin ng libreng access, patakbuhin ang helper kasama ang na-update na provider at modelong IDs at ang opisyal na source URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Idagdag ang JSON sa `evidence` array sa `config/quality/free-catalog-evidence.json`, palitan ang anumang entry para sa row na iyon. Punan ang bawat `TODO` ng source excerpt kung hiniling, isang buod, mga limitasyon, at ang iyong pangalan o GitHub handle. Alisin ang lumang key ng row mula sa `debt` kung naroroon. Alisin ang mga lipas na record para sa modelong IDs na inalis, pinalitan ng pangalan, o minarkahang `discontinued`.

4. Sa parehong PR, i-update ang probe ng provider sa `scripts/quality/catalog-drift/manifest.json`. I-update ang inaasahang parirala o JSON assertion, `excerpt.sha256_16`, at `backs` kung naaangkop. Magdagdag ng probe kung wala ang provider. Gumamit ng pampublikong GET sa isang page o API sa sariling domain ng provider. Kung ang source ngayon ay sumasalungat sa catalog at ang pag-aayos ay kailangang maghintay, huwag baguhin `backs` upang itago ito. Sabihin ito sa isyu at sa paglalarawan PR. Kung natukoy pa rin ng probe ang parehong pagbabago pagkatapos isara ang isang isyu bilang nakumpleto, komento ng detector na nakikita pa rin ng probe ang lumang baseline.
5. Patakbuhin ang parehong mga tseke.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Buksan ang PR at idagdag `Closes #<issue>` sa paglalarawan nito.

[Mag-ulat ng pagbabago sa isang libreng plano](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kapag naka-enable ang pagsusulat ng isyu, magbubukas ang pang-araw-araw na detector ng mga `catalog-drift` na isyu na maaaring makuha ng sinuman.

---

## Checklist ng Pull Request

- [ ] Pumapasa ang mga test (`npm test`)
- [ ] Pumapasa ang linting (`npm run lint`)
- [ ] Matagumpay ang build (`npm run build`)
- [ ] Nagdagdag ng mga TypeScript type para sa mga bagong pampublikong function at interface
- [ ] Walang naka-hardcode na mga secret o fallback value
- [ ] Ang mga pampublikong upstream credential ay naka-embed sa pamamagitan ng `resolvePublicCred()` (tingnan ang [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), at hindi kailanman bilang mga literal
- [ ] Ang mga error response ay dumaraan sa `buildErrorBody()` / `sanitizeErrorMessage()` — walang mga raw stack trace sa mga response body (tingnan ang [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Ang mga shell command (`exec` / `spawn`) ay nagpapasa ng mga runtime value sa pamamagitan ng `env`, hindi sa pamamagitan ng string interpolation
- [ ] Napatunayan ang bisa ng lahat ng input gamit ang mga Zod schema
- [ ] Nagdagdag ng **fragment** ng changelog sa ilalim ng `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` para sa mga pagbabagong nakikita ng user (tingnan ang [`changelog.d/README.md`](../../../changelog.d/README.md)) — **huwag** direktang i-edit ang `CHANGELOG.md`; pinagsasama-sama ang mga fragment sa oras ng release at hindi kailanman nagkakasalungatan sa pagitan ng mga PR
- [ ] Na-update ang dokumentasyon (kung naaangkop)
- [ ] Walang bagong nabuksang alerto mula sa CodeQL / Secret-Scanning, o ang bawat isa ay na-dismiss nang may teknikal na katwiran na tumutukoy sa nauugnay na dokumento sa `docs/security/`
- [ ] Ang mga route na naglulunsad ng mga child process (`/api/mcp/`, `/api/cli-tools/runtime/`) ay inuri bilang `isLocalOnlyPath()` sa `src/server/authz/routeGuard.ts` — tingnan ang [Mahigpit na Panuntunan #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Walang mga AI/bot na `Co-authored-by` trailer sa mga commit message (Mahigpit na Panuntunan #16) — ang mga taong collaborator na muling ginamit ang gawa ay kinikilala gamit ang karaniwang `Co-authored-by: Name <email>` na mga trailer

---

## Paglalabas ng Release

Pinamamahalaan ang mga release sa pamamagitan ng workflow na `/generate-release`. Kapag gumawa ng bagong GitHub Release, **awtomatikong inilalathala sa npm** ang package sa pamamagitan ng GitHub Actions.

Para sa mga pag-deploy sa VPS, gamitin ang `npm run build:release` (hindi ang `npm run build`) — nagsasagawa ito ng malinis na
muling pag-build, binubuo ang bundle sa `dist/`, at isinusulat ang sentinel na `dist/BUILD_SHA`.
Pagkatapos, gamitin ang mga skill na `/deploy-vps-*-cc`, na gumagamit ng rsync upang ilipat ang `dist/` sa remote na direktoryong `app/`.

---

## Pagkuha ng Tulong

- **Arkitektura** : Tingnan [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Sanggunian** : Tingnan [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Mga doc ng seguridad** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Mga isyu** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
