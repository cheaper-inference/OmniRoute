# Contributing to OmniRoute (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Paldies par interesi sniegt ieguldījumu! Šajā rokasgrāmatā ir aprakstīts viss nepieciešamais, lai sāktu darbu.

Oficiālo katras izmaiņas darbplūsmu skatiet sadaļā
[Zelta ceļš ieguldījumu veikšanai](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Tajā pakalpojumu sniedzēja,
maršrutēšanas, UI/UX, i18n, CLI, datubāzes un būvēšanas/izvietošanas izmaiņas ir sasaistītas
ar to līgumiem, mērķētiem testiem, CI pārklājumu un saskaņošanas darbībām.

---

## Izstrādes iestatīšana

### Priekšnoteikumi

- **Node.js** `>=22.22.2 <23` vai `>=24.0.0 <27` (ieteicams: 24 LTS)
- **npm** 10 +

> **Windows ar 24. mezglu:** izmantojiet pašreizējo 24 LTS ielāpu (vismaz 24.20.0). Agrākie laidieni var tikt pārtraukti pēc veiksmīgiem testiem, kad `--test-force-exit` aizver procesu. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) risina šo izpildlaika avāriju; saglabājiet iespējotus testa apgalvojumus un skrējēja izejas pārbaudes.

- **Git**

### Klonēt un instalēt

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Instalēšanai izmantojiet kasi ar savu atkarības koku. Lai atbilstu CI npm versijai, izmantojiet [config/ci/toolchain.json](../../../config/ci/toolchain.json) tapu.

`setup:dev` sagatavo bloķēto Bun izpildāmo failu, pārbauda instalētos vietējos izpildlaikus, sinhronizē `.env` un instalē Husky āķus. Sagatavojiet OpenCode izpildāmo failu pirms integrācijas komplekta lokālas palaišanas.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Vides mainīgie

Palaidiet `npm run env:sync`, lai izveidotu `.env` no veidnes vai pievienotu trūkstošos ierakstus. Tas ģenerē mašīnas ID sāli jaunai videi un saglabā esošās vērtības. Serveris nodrošina JWT un API atslēgas noslēpumus pirmajā palaišanas reizē.

Galvenie attīstības mainīgie:

| Mainīgs                | Izstrādes noklusējums        | Apraksts                                                                                                                     |
| ---------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                      | Servera ports                                                                                                                |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`     | Pamata URL priekšgalam                                                                                                       |
| `JWT_SECRET`           | (ģenerēts startēšanas laikā) | JWT parakstīšanas noslēpums                                                                                                  |
| `INITIAL_PASSWORD`     | _(atiestatīts)_              | Izvēles pirmās palaišanas parole; atstājiet neiestatītu ievades vednim (vienreizēja sāknēšanas pilnvara žurnālos bez cilpas) |
| `APP_LOG_LEVEL`        | `info`                       | Žurnāla daudzveidības līmenis                                                                                                |

### Informācijas paneļa iestatījumi

Informācijas panelis nodrošina UI pārslēgšanu funkcijām, kuras var arī konfigurēt, izmantojot vides mainīgos:

| Atrašanās vietas iestatīšana | Pārslēgt            | Apraksts                                         |
| ---------------------------- | ------------------- | ------------------------------------------------ |
| Iestatījumi → Advanced       | Atkļūdošanas režīms | Iespējot atkļūdošanas pieprasījumu žurnālus (UI) |
| Iestatījumi → General        | Sānjoslas redzamība | Show/hide sānjoslas sadaļas                      |

Šie iestatījumi tiek glabāti datu bāzē un tiek saglabāti visā restartēšanas laikā, iestatot env var noklusējuma iestatījumus.

### Skriešana lokāli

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

Līdzautora būvējums veic tikai kompilēšanas validāciju: tā nemontē atsevišķu izplatīšanu vai neveido izvēles vietējā iepakojuma līdzekļus. Izmantojiet parasto ražošanas versiju, ja nepieciešams apstiprināt nosūtāmo komplektu.

### Veidot izvades izkārtojumu

| Direktorija | Saturs                                                                    | Izsekots |
| ----------- | ------------------------------------------------------------------------- | -------- |
| `src/`      | Lietojumprogrammas avots (TypeScript / TSX)                               | Jā       |
| `.build/`   | Starpprodukti — `next build` izvade (gitignored, `distDir = .build/next`) | Nē       |
| `dist/`     | Nosūtāms — komplekts, ko samontējis `assembleStandalone` (gitignorēts)    | Nē       |

Celtniecības cauruļvads ir vienā piegājienā:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` papildus vispirms attīra abus direktorijus un ieraksta `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kā izvietošanas integritātes kontrolieri.

`npm run build:contributor` izmanto tikai aizmugursistēmas veidošanas profilu. Veidošanas laikā tas īslaicīgi aptur informācijas paneļa UI failus, saglabā API maršruta apstrādātājus un atjauno sākotnējos failus pēc izveides. Izmantojiet `npm run build`, lai veiktu izmaiņas, kas ietekmē informācijas paneli UI, vai pilnīgai laidiena validācijai; līdzautora profils neaizstāj laidiena būvējumu.

> **VPS izvietošanas piezīme:** attālais attēlu direktorijs `/usr/lib/node_modules/omniroute/app/` nav mainīts. Izvietošanas prasmes rsync tajā `dist/` saturu. Tika pārvietots tikai repo būvējuma izvades ceļš (`app/` → `dist/`).

Noklusējuma URLs:

- **Informācijas panelis** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git darbplūsma

> ⚠️ **NEKAD neveiciet tiešu commit uz `main`.** Vienmēr izmantojiet funkciju zarus.
>
> **PR bāze:** mērķējiet uz aktīvo `release/vX.Y.Z` zaru (nevis `main`). Skatiet
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md), lai iepazītos ar
> modeli “release-per-branch + tag-at-ship”.

```bash
# Izveidot zaru no aktīvā release gala (piemērs: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... veikt izmaiņas ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Atveriet Pull Request ar base = release/v3.8.49
```

### Zaru nosaukumi

| Prefix      | Nolūks                      |
| ----------- | --------------------------- |
| `feat/`     | Jaunas funkcijas            |
| `fix/`      | Kļūdu labojumi              |
| `refactor/` | Koda pārstrukturēšana       |
| `docs/`     | Dokumentācijas izmaiņas     |
| `test/`     | Testu pievienošana/labošana |
| `chore/`    | Rīki, CI, atkarības         |

### Commit ziņojumi

Ievērojiet [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Tvērumi (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Skriešanas testi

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

Pārklājuma piezīmes:

- `npm run test:coverage` notīra `coverage/` pirms `c8` palaišanas. Tas mēra avota pārklājumu galvenajai vienības testa komplektam, neietver `tests/**` un ietver `open-sse/**`.
- Tā `--check-coverage` karodziņi ievieš 60% statements/lines/functions/branches. Tā ir [`AGENTS.md`](../../../AGENTS.md) 9. cietā noteikuma absolūtā zemākā robeža, nevis josla, kas izlemj pievilkšanas pieprasījumu.
- Bloķēšanas josla ir pārklājuma sprūdrata: `coverage.*` metrika [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), novērtēta pēc CI** Pārklājums** pārbaudiet. Lasiet pašreizējās vērtības no šī faila, nevis no dokumenta: laidiens tās pievelk ar `npm run quality:ratchet -- --update`. Skrējiens, kas šķērso 60% grīdu, joprojām var sabojāt sprūdratu.
- Parastajā izstrādes mašīnā monolītais `npm run test:coverage` var nebūt pabeigts. Viss komplekts ieraksta desmitiem gigabaitu neapstrādāta V8 pārklājuma, un `c8` to visu saloka darbības beigās. CI to nepalaiž tādā veidā. Katra vienības shards saloka savu pārklājumu, un pārklājuma uzdevums apvieno fragmenta rezultātus vienā pārskatā ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sadaļas "Vienības pārklājums: sapludināts katrā shardā" un "Aptvēruma sprūdrata darbojas `test-coverage`").
- Lai lasītu rezultātu, kas nosaka vilkšanas pieprasījumu, atveriet to** Pārklājums** pārbaudiet. Darba kopsavilkumā ir ietverts pārklājuma ziņojums un sprūdrata rezultāts, un `coverage-report` artefakts satur `coverage-summary.json` un `coverage-report.md`. Darbs darbojas tikai tad, kad katra vienības šķemba ir palaista un nokārtota. Uzmetuma izvilkšanas pieprasījuma gadījumā CI tiek klasificēts kā bez koda izmaiņu vai pēc sarkanas shard,** Pārklājums** rāda kā izlaistas, bez kopsavilkuma vai artefakta. Neuzmetuma izvilkšanas pieprasījumam, kas maina kodu un tika atvērts no šīs repozitorija filiāles, the**PR pārklājuma komentārs** darbs publicē ziņojumu kā komentāru. Kad pārklājums netika palaists, šajā komentārā teikts, ka pārklājuma artefakts nebija pieejams.
- Ja PR maina ražošanas kodu `src/`, `open-sse/`, `electron/` vai `bin/`, tai ir jāpievieno vai jāatjaunina automatizētie testi tajā pašā PR
- `npm run coverage:report` izdrukā detalizētu ziņojumu par katru failu no jaunākās pārklājuma darbības
- `npm run test:coverage:legacy` saglabā vecāko metriku vēsturiskam salīdzinājumam
- Skatiet `docs/ops/COVERAGE_PLAN.md`, lai uzzinātu pakāpenisku pārklājuma uzlabošanas ceļvedi

### Izvilkšanas pieprasījuma prasības

Pirms PR atvēršanas izmantojiet [ieguldījumu zelta ceļu](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), lai palaistu fokusēto cilpu par izmaiņām. CI ir atbildīgs par pilnu vienību komplektu (sadalīts CI, skatiet [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, pārklājuma grīdu un sprūdratu (skatiet iepriekš sadaļu "Piezīmes par pārklājumu") un ražošanas būvējumu. — to darbināšana lokāli nepievieno signālu, ko PR pārbaudes jums jau nedos, un mazākās iekārtās tas var piesātināt #8084:

- Palaidiet testa failus, kas aptver izmaiņas: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Palaist `npm run lint`
- Ikreiz, kad mainās ražošanas kods, iekļaujiet vai atjauniniet automatizētos testus tajā pašā PR
- `node:test` failos ievietojiet katru augstākā līmeņa `await` (piemēram, `await import(...)`) pirms pirmā `test()` / `describe()`: zem `--test-force-exit` testi, kas reģistrēti pēc tā, nevar klusi darboties nekad (#18045; uzspiež `npm run check:test-tla-order`)
- Mainot ražošanas kodu, iekļaujiet mainītos vai pievienotos testa failus PR aprakstā
- Pārbaudiet SonarQube rezultātu PR, kad CI ir konfigurēti projekta noslēpumi

Pašreizējais pārbaudes statuss:** 122 vienību testa faili** pārklājums:

- Nodrošinātājs tulkotāji un formātu konvertēšana
- Ātruma ierobežošana, ķēdes pārtraucējs un elastība
- Semantiskā kešatmiņa, idempotence, progresa izsekošana
- Datu bāzes darbības un shēma (21 DB modulis)
- OAuth plūsmas un autentifikācija
- API galapunkta validācija (Zod v4)
- MCP servera rīki un tvēruma izpilde
- Atmiņas un prasmju sistēmas

---

## Koda stils

- **ESLint** — Pirms komita izpildiet `npm run lint`
- **Prettier** — Komita laikā automātiski formatē, izmantojot `lint-staged` (2 atstarpes, semikoli, dubultās pēdiņas, 100 rakstzīmju platums, `es5` beigu komati)
- **TypeScript** — Viss `src/` kods izmanto `.ts`/`.tsx`; `open-sse/` izmanto `.ts`/`.js`; dokumentējiet ar TSDoc (`@param`, `@returns`, `@throws`)
- **Bez `eval()`** — ESLint ievēro `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod validācija** — Visai API ievades validācijai izmantojiet Zod v4 shēmas
- **Nosaukumi**: faili = camelCase/kebab-case, komponenti = PascalCase, konstantes = UPPER_SNAKE

### Kļūdu apstrāde / tukši catch bloki

Nekad neatstājiet `catch` bez paskaidrojuma. Klasificējiet to vienā no divām kategorijām (tādējādi tiek ieviests stingrais noteikums “nekad klusi neignorēt kļūdas SSE straumēs”):

- **Apzināta (mūsu pašu labāko centienu tīrīšana/telemetrija)** — kļūme šeit ir sagaidāma un nekaitīga; pievienojiet vienas rindiņas pamatojuma komentāru, neveiciet reģistrēšanu (reģistrēšana katra pieprasījuma laikā ir troksnis, no kura šī konvencija palīdz izvairīties).

  ```ts
  } catch {} // jau aizvērta kontrollera aizvēršana pēc klienta atvienošanās ir sagaidāma
  ```

- **Jāreģistrē (ārējs/zvanītāja nodrošināts kods vai kļūdas ignorēšana maina vadības plūsmu)** — saglabājiet `catch` (nekad neļaujiet tam pārtraukt straumi), bet izvadiet kontekstuālu `console.debug`/`warn`, lai kļūme būtu atklājama.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Skatiet `open-sse/utils/stream.ts` un `open-sse/utils/streamHandler.ts`, lai iepazītos ar pielietotajiem piemēriem.

---

## Projekta struktūra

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

## Jauna nodrošinātāja pievienošana

### 1. darbība: reģistrējiet nodrošinātāja konstantes

Pievienojiet `src/shared/constants/providers.ts` — validācija ar Zod tiek veikta moduļa ielādes laikā.

### 2. darbība: pievienojiet izpildītāju (ja nepieciešama pielāgota loģika)

Izveidojiet izpildītāju `open-sse/executors/your-provider.ts`, paplašinot bāzes izpildītāju.

### 3. darbība: pievienojiet tulkotāju (ja formāts nav OpenAI formāts)

Izveidojiet pieprasījumu/atbilžu tulkotājus direktorijā `open-sse/translator/`.

### 4. darbība: pievienojiet OAuth konfigurāciju (ja tiek izmantots OAuth)

Pievienojiet OAuth akreditācijas datus failā `src/lib/oauth/constants/oauth.ts` un pakalpojumu direktorijā `src/lib/oauth/services/`.

Ja augšupējais nodrošinātājs izplata publisku OAuth client_id/secret vai Firebase Web API key savā publiskajā CLI / pārlūkprogrammas komplektā, **neieguliet to kā virknes literāli**. Izmantojiet `resolvePublicCred()` no `open-sse/utils/publicCreds.ts` un pievienojiet maskētu baitu ierakstu kolekcijai `EMBEDDED_DEFAULTS`. Pilnā obligātā darbplūsma ir dokumentēta failā [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Apstrādātājos/izpildītājos kļūdu ziņojumiem, kas sasniedz klientu, ir jāizmanto `buildErrorBody()` / `sanitizeErrorMessage()` no `open-sse/utils/error.ts` — nekad neievietojiet neapstrādātu `err.stack` vai `err.message` objekta `Response` pamattekstā. Skatiet [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### 5. darbība: reģistrējiet modeļus

Pievienojiet modeļu definīcijas failā `open-sse/config/providerRegistry.ts`.

### 6. darbība: pievienojiet testus

Uzrakstiet vienību testus direktorijā `tests/unit/`, kas aptver vismaz:

- Nodrošinātāja reģistrāciju
- Pieprasījumu/atbilžu tulkošanu
- Kļūdu apstrādi

---

## Labojiet bezmaksas plānu 10 minūšu laikā

1. Atveriet pakalpojumu sniedzēja oficiālo lapu. Kopējiet teikumu vai JSON lauku, kas parāda izmaiņas.
2. Atrodiet rindu `open-sse/config/freeModelCatalog.data.ts`. Atjauniniet `monthlyTokens`, `freeType` vai IDs pēc vajadzības. Atjauniniet `// evidence:` komentāru ar URL, datumu un citātu. Iestatiet `FREE_CATALOG_CURATED_AT` uz datumu, kad pārbaudījāt avotu.
3. Rindai, kas joprojām nodrošina bezmaksas piekļuvi, palaidiet palīgu ar atjaunināto nodrošinātāju un modeli IDs un oficiālo avotu URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Pievienojiet JSON `evidence` masīvam `config/quality/free-catalog-evidence.json`, aizstājot jebkuru šīs rindas ierakstu. Aizpildiet katru `TODO` ar avota izrakstu, ja tas tiek pieprasīts, kopsavilkumu, ierobežojumus un savu vārdu vai GitHub rokturi. Noņemiet rindas veco atslēgu no `debt` ja tāda ir. Noņemiet novecojušos ierakstus modelim IDs, kas tika noņemti, pārdēvēti vai atzīmēti `discontinued`.

4. Tajā pašā PR atjauniniet pakalpojumu sniedzēja zondi `scripts/quality/catalog-drift/manifest.json`. Atjauniniet paredzamo frāzi vai JSON apgalvojumu, `excerpt.sha256_16` un `backs`, ja nepieciešams. Pievienojiet zondi, ja pakalpojumu sniedzējam tādas nav. Izmantojiet publisku GET lapai vai API pakalpojumu sniedzēja domēnā. Ja šodienas avots ir pretrunā ar katalogu un labojums ir jāgaida, nemainiet `backs`, lai to paslēptu. Sakiet to izdevumā un PR aprakstā. Ja zonde joprojām konstatē tās pašas izmaiņas pēc problēmas slēgšanas, detektors komentē, ka zonde joprojām redz veco bāzes līniju.
5. Palaidiet abas pārbaudes.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Atveriet PR un pievienojiet `Closes #<issue>` tā aprakstam.

[Ziņot par izmaiņām bezmaksas plānā](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kad problēmu rakstīšana ir iespējota, ikdienas detektors atklāj `catalog-drift` problēmas, kuras var uztvert ikviens.

---

## Pull Request Checklist

- [ ] Pārbaudes nokārtotas (`npm test`)
- [ ] Šķērsošanas caurlaides (`npm run lint`)
- [ ] Būvēšana ir veiksmīga (`npm run build`)
- [ ] TypeScript veidi pievienoti jaunām publiskām funkcijām un saskarnēm
- [ ] Nav šifrētu noslēpumu vai rezerves vērtību
- [ ] Publiskie augšupējie akreditācijas dati, kas iegulti, izmantojot `resolvePublicCred()` (skatiet [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nekad kā burti
- [ ] Kļūdu atbildes virzās caur `buildErrorBody()` / `sanitizeErrorMessage()` — atbildes ķermeņos nav neapstrādātas steka pēdas (skatiet [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Shell komandas (`exec` / `spawn`) nodod izpildlaika vērtības , izmantojot `env`, nevis virknes interpolāciju
- [ ] Visas ievades ir apstiprinātas ar Zod shēmām
- [ ] Izmaiņu žurnāls** fragments** pievienots zem `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` lietotājam paredzētām izmaiņām (sk. [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** nē** rediģēt `CHANGELOG.md` tieši; fragmenti tiek apkopoti izlaišanas laikā un nekad nav pretrunā starp PRs
- [ ] Dokumentācija atjaunināta (ja piemērojama)
- [ ] Nav atvērts neviens jauns CodeQL /Slepenās meklēšanas brīdinājums vai katrs no tiem ir noraidīts ar tehnisku pamatojumu, atsaucoties uz attiecīgo `docs/security/` dokumentu
- [ ] Maršruti , kas rada bērnu procesus (`/api/mcp/`, `/api/cli-tools/runtime/`) , kas klasificēti kā `isLocalOnlyPath()` in `src/server/authz/routeGuard.ts` — skatiet [cieto noteikumu #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Nav AI/bot `Co-authored-by` piekabju saistību ziņojumos (Hard Rule #16) — līdzstrādniekiem, kuru darbs tiek atkārtoti izmantots, tiek piešķirti standarta `Co-authored-by: Name <email>` piekabes

---

## Izlaides

Izlaides tiek pārvaldītas, izmantojot `/generate-release` darbplūsmu. Kad tiek izveidots jauns GitHub laidiens, pakotne tiek **automātiski publicēta npm** platformā, izmantojot GitHub Actions.

VPS izvietošanai izmantojiet `npm run build:release` (nevis `npm run build`) — tas veic tīru
pārbūvi, apkopo komplektu mapē `dist/` un izveido `dist/BUILD_SHA` indikatorfailu.
Pēc tam izmantojiet `/deploy-vps-*-cc` prasmes, kas ar rsync sinhronizē `dist/` ar attālo `app/` mapi.

---

## Palīdzības saņemšana

- **Arhitektūra** : Skatiet [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API atsauce** : Skatiet [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Drošības dokumenti** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops dokumenti** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **problēmas** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
