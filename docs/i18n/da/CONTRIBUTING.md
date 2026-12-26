# Contributing to OmniRoute (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Udviklingsopsætning

### Forudsætninger

- **Node.js** `>=22.22.2 <23` eller `>=24.0.0 <27` (anbefalet: 24 LTS)
- **npm** 10 +

> **Windows med node 24:** brug den nuværende 24 LTS patch-udgivelse (mindst 24.20.0). Tidligere udgivelser kan afbryde efter vellykkede test, når `--test-force-exit` lukker processen. Nodes [Windows libuv rettelse](https://github.com/nodejs/node/pull/61999) adresserer dette runtime crash; hold testpåstandene og runner exit checks aktiveret.

- **Git**

### Klon og installer

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Brug en kasse med sit eget afhængighedstræ til installation. For at matche CI npm-version skal du bruge stiften i [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` forbereder den låste Bun -eksekverbare, verificerer de installerede native runtimes, synkroniserer `.env` og installerer Husky-hooks. Forbered OpenCode eksekverbare filen, før du kører integrationspakken lokalt.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Miljøvariabler

Kør `npm run env:sync` for at oprette `.env` fra skabelonen eller tilføje manglende poster. Det genererer maskinens ID salt til et nyt miljø og bevarer eksisterende værdier. Serveren leverer JWT og API nøglehemmelighederne ved første start.

Nøglevariabler for udvikling:

| Variabel               | Udviklingsstandard       | Beskrivelse                                                                                                                      |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Server port                                                                                                                      |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL til frontend                                                                                                            |
| `JWT_SECRET`           | (genereret ved opstart)  | JWT underskriver hemmelighed                                                                                                     |
| `INITIAL_PASSWORD`     | _(frakoblet)_            | Valgfri adgangskode til første opstart; Lad være deaktiveret for onboarding-guiden (engangs-bootstrap-token i logs off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Log verbosity niveau                                                                                                             |

### Indstillinger for instrumentbræt

Dashboardet giver UI -skift til funktioner, der også kan konfigureres via miljøvariabler:

| Indstilling af placering  | Skift                | Beskrivelse                                       |
| ------------------------- | -------------------- | ------------------------------------------------- |
| Indstillinger → Avanceret | Fejlretningstilstand | Aktiver logfiler for fejlretningsanmodninger (UI) |
| Indstillinger → Generelt  | Sidebar synlighed    | Show/hide sidebar sektioner                       |

Disse indstillinger gemmes i databasen og fortsætter på tværs af genstarter, og tilsidesætter env var-standarder, når de er indstillet.

### Kører lokalt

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

Bidragyder-builden udfører kun kompileringsvalidering: den samler ikke den selvstændige distribution eller bygger valgfri indbyggede pakkeaktiver. Brug den almindelige produktionsbygning, når du skal validere den forsendelige pakke.

### Byg outputlayout

| Vejviser  | Indhold                                                                     | Sporet |
| --------- | --------------------------------------------------------------------------- | ------ |
| `src/`    | Applikationskilde (TypeScript / TSX)                                        | Ja     |
| `.build/` | Mellemprodukter — `next build` output (gitignored, `distDir = .build/next`) | Ingen  |
| `dist/`   | Sendbart bundt — samlet af `assembleStandalone` (gitignored)                | Ingen  |

Byggepipelinen er et enkelt gennemløb:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` renser desuden begge mapper først og skriver `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) som en deploy integrity sentinel.

`npm run build:contributor` bruger backend-only build-profilen. Den stopper midlertidigt dashboard- UI -filer, mens den bygger, beholder API rutehandlere og gendanner de originale filer efter build. Brug `npm run build` til ændringer, der påvirker dashboardet UI eller til fuld udgivelsesvalidering; bidragyderprofilen er ikke en erstatning for udgivelsesbuilden.

> **VPS deploy note:** den eksterne billedmappe `/usr/lib/node_modules/omniroute/app/` er uændret. Deploy skills rsync indholdet af `dist/` ind i det. Kun in-repo build-outputstien blev flyttet (`app/` → `dist/`).

Standard URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-workflow

> ⚠️ **Commit ALDRIG direkte til `main`.** Brug altid feature-branches.
>
> **PR-base:** Brug den aktive `release/vX.Y.Z`-branch som mål (ikke `main`). Se
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) for modellen med
> én release pr. branch og tagging ved udgivelse.

```bash
# Opret en branch fra spidsen af den aktive release (eksempel: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... foretag ændringer ...
git commit -m "feat: beskriv din ændring"
git push -u origin feat/your-feature-name
# Åbn en Pull Request med base = release/v3.8.49
```

### Navngivning af branches

| Præfiks     | Formål                          |
| ----------- | ------------------------------- |
| `feat/`     | Nye funktioner                  |
| `fix/`      | Fejlrettelser                   |
| `refactor/` | Omstrukturering af kode         |
| `docs/`     | Dokumentationsændringer         |
| `test/`     | Tilføjelser/rettelser til tests |
| `chore/`    | Værktøjer, CI, afhængigheder    |

### Commitbeskeder

Følg [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: tilføj circuit breaker til provider-kald
fix: løs edge case i validering af JWT-hemmelighed
docs: opdater SECURITY.md med beskyttelse af PII
test: tilføj enhedstests for observerbarhed
refactor(db): konsolider tabeller til hastighedsbegrænsning
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Løbende tests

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

Dækningsnoter:

- `npm run test:coverage` rydder `coverage/` før du kører `c8`. Den måler kildedækning for hovedenhedens testsuite, udelukker `tests/**` og inkluderer `open-sse/**`.
- Dens `--check-coverage` flag håndhæver 60% statements/lines/functions/branches. Det er den absolutte bund i Hard Rule 9 i [`AGENTS.md`](../../../AGENTS.md), ikke bjælken, der afgør en pull-anmodning.
- Blokeringsbjælken er dækningsratchet: `coverage.*` metrikken i [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), bedømt efter CI** Dækning** check. Læs de aktuelle værdier fra den fil, ikke fra et dokument: udgivelsen strammer dem med `npm run quality:ratchet -- --update`. Et løb, der passerer 60%-gulvet, kan stadig svigte skralden.
- På en typisk udviklingsmaskine bliver den monolitiske `npm run test:coverage` muligvis ikke færdig. Hele suiten skriver titusvis af gigabyte af rå V8-dækning, og `c8` folder det hele i slutningen af kørslen. CI kører det ikke på den måde. Hver enhedsshard folder sin egen dækning, og Dækningsjobbet kombinerer shard-resultaterne i én rapport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), afsnittene "Enhedsdækning: flettet pr. shard" og "Dækningsskralden kører i `test-coverage`").
- For at læse resultatet, der afgør en pull-anmodning, skal du åbne dens** Dækning** check. Joboversigten indeholder dækningsrapporten og skralderesultatet, og `coverage-report` artefakten indeholder `coverage-summary.json` og `coverage-report.md`. Jobbet kører kun, når hver enhedsskår løb og passerede. På en udkast til pull-anmodning, på en pull-anmodning, klassificeres CI som at have ingen kodeændringer, eller efter et rødt skår,** Dækning** viser som sprunget over, uden resumé eller artefakter. På en ikke-draft pull-anmodning, der ændrer kode og blev åbnet fra en gren af dette lager, blev**PR Dækningskommentar** jobopslag rapporten som en kommentar. Da dækning ikke kørte, siger den kommentar, at dækningsartefakten ikke var tilgængelig.
- Hvis en PR ændrer produktionskode i `src/`, `open-sse/`, `electron/` eller `bin/`, skal den tilføje eller opdatere automatiserede test i samme PR
- `npm run coverage:report` udskriver den detaljerede fil-for-fil-rapport fra den seneste dækningskørsel
- `npm run test:coverage:legacy` bevarer den ældre metrik til historisk sammenligning
- Se `docs/ops/COVERAGE_PLAN.md` for den trinvise dækningsforbedring køreplan

### Træk anmodningskrav

Før du åbner en PR, skal du bruge [Bidrags Gyldne Vej](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) til at køre den fokuserede løkke for det, du har ændret. Den fulde enhedssuite (sønderdelt i CI, se [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, dækningsgulvet og skralde (se "Dækningsnoter" ovenfor), og produktionsopbygningen er CI ansvar — at køre dem lokalt tilføjer intet signal, som PR -tjek ikke allerede vil give dig, og på mindre maskiner kan det mætte værten (#8084):

- Kør testfilerne, der dækker din ændring: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Kør `npm run lint`
- Inkluder eller opdater automatiske test i den samme PR, når produktionskoden ændres
- I `node:test` filer skal du sætte hver `await` på øverste niveau (såsom `await import(...)`) før den første `test()` / `describe()`: under `--test-force-exit`, test registreret efter den kan stille og roligt aldrig køre (#18045; håndhæves af `npm run check:test-tla-order`)
- Inkluder de ændrede eller tilføjede testfiler i PR -beskrivelsen, når produktionskoden ændres
- Tjek SonarQube resultatet på PR, når projekthemmelighederne er konfigureret i CI

Aktuel teststatus:** 122 enhedstestfiler** dækker:

- Udbyder oversættere og formatkonvertering
- Hastighedsbegrænsning, kredsløbsafbryder og modstandsdygtighed
- Semantisk cache, idempotens, fremskridtssporing
- Databaseoperationer og skema (21 DB moduler)
- OAuth flows og autentificering
- API -slutpunktsvalidering (Zod v4)
- MCP serverværktøjer og håndhævelse af omfang
- Hukommelses- og færdighedssystemer

---

## Kodestil

- **ESLint** — Kør `npm run lint`, før du committer
- **Prettier** — Automatisk formateret via `lint-staged` ved commit (2 mellemrum, semikoloner, dobbelte anførselstegn, linjebredde på 100 tegn, afsluttende kommaer i es5-stil)
- **TypeScript** — Al kode i `src/` bruger `.ts`/`.tsx`; `open-sse/` bruger `.ts`/`.js`; dokumentér med TSDoc (`@param`, `@returns`, `@throws`)
- **Ingen `eval()`** — ESLint håndhæver `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod-validering** — Brug Zod v4-skemaer til al validering af API-input
- **Navngivning**: Filer = camelCase/kebab-case, komponenter = PascalCase, konstanter = UPPER_SNAKE

### Fejlhåndtering / tomme catch-blokke

Efterlad aldrig en `catch` uden forklaring. Klassificér den i én af to kategorier (dette
omsætter den faste regel "ignorer aldrig fejl i SSE-streams uden videre" til praksis):

- **Tilsigtet (vores egen best-effort-oprydning/-telemetri)** — en fejl her er forventet og
  harmløs; tilføj en begrundende kommentar på én linje, uden logning (logning ved hver anmodning
  er den støj, som denne konvention undgår).

  ```ts
  } catch {} // lukning af en controller, der allerede er lukket efter klientens afbrydelse, er forventet
  ```

- **Bør logges (ekstern kode/kode leveret af kalderen, eller når ignorering ændrer kontrolflowet)** — behold
  catch-blokken (lad den aldrig afbryde streamen), men udsend en kontekstuel `console.debug`/`warn`, så
  fejlen kan opdages.

  ```ts
  } catch (e) {
    console.debug("[STREAM] fejl i onFailure-callback:", e);
  }
  ```

Se `open-sse/utils/stream.ts` og `open-sse/utils/streamHandler.ts` for anvendte eksempler.

---

## Projektets struktur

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

## Tilføjelse af en ny udbyder

### Trin 1: Registrer udbyderkonstanter

Tilføj dem i `src/shared/constants/providers.ts` — Zod-valideres ved modulindlæsning.

### Trin 2: Tilføj en executor (hvis brugerdefineret logik er nødvendig)

Opret en executor i `open-sse/executors/your-provider.ts`, som udvider basisexecutoren.

### Trin 3: Tilføj en translator (hvis formatet ikke er OpenAI-format)

Opret translators til anmodninger/svar i `open-sse/translator/`.

### Trin 4: Tilføj OAuth-konfiguration (hvis OAuth-baseret)

Tilføj OAuth-legitimationsoplysninger i `src/lib/oauth/constants/oauth.ts` og en service i `src/lib/oauth/services/`.

Hvis upstream-udbyderen distribuerer en offentlig OAuth client_id/secret eller Firebase Web API-nøgle i sin offentlige CLI-/browserpakke, må du **ikke** indlejre den som en strengliteral. Brug `resolvePublicCred()` fra `open-sse/utils/publicCreds.ts`, og tilføj en maskeret bytepost i `EMBEDDED_DEFAULTS`. Den fulde obligatoriske arbejdsgang er dokumenteret i [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

I handlers/executors skal fejlmeddelelser, der når klienten, behandles via `buildErrorBody()` / `sanitizeErrorMessage()` fra `open-sse/utils/error.ts` — anbring aldrig rå `err.stack` eller `err.message` i en Response-body. Se [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Trin 5: Registrer modeller

Tilføj modeldefinitioner i `open-sse/config/providerRegistry.ts`.

### Trin 6: Tilføj tests

Skriv enhedstests i `tests/unit/`, som som minimum dækker:

- Registrering af udbyder
- Oversættelse af anmodninger/svar
- Fejlhåndtering

---

## Ret en gratis plan på 10 minutter

1. Åbn udbyderens officielle side. Kopier sætningen eller JSON feltet, der viser ændringen.
2. Find rækken i `open-sse/config/freeModelCatalog.data.ts`. Opdater `monthlyTokens`, `freeType` eller IDs efter behov. Opdater `// evidence:` -kommentaren med URL, dato og citat. Indstil `FREE_CATALOG_CURATED_AT` til den dato, hvor du tjekkede kilden.
3. For en række, der stadig giver gratis adgang, skal du køre hjælperen med den opdaterede udbyder og model IDs og den officielle kilde URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Tilføj JSON til `evidence` arrayet i `config/quality/free-catalog-evidence.json`, og erstatte enhver indgang for den række. Udfyld hver `TODO` med kildeuddraget, hvis du bliver bedt om det, et resumé, begrænsningerne og dit navn eller GitHub håndtag. Fjern rækkens gamle nøgle fra `debt` hvis den findes. Fjern forældede poster for model IDs, der blev fjernet, omdøbt eller markeret med `discontinued`.

4. I samme PR skal du opdatere udbyderens probe i `scripts/quality/catalog-drift/manifest.json`. Opdater den forventede sætning eller JSON -påstand, `excerpt.sha256_16` og `backs` efter behov. Tilføj en sonde, hvis udbyderen ikke har nogen. Brug en offentlig GET til en side eller API på udbyderens eget domæne. Hvis dagens kilde modsiger kataloget, og rettelsen må vente, skal du ikke ændre `backs` for at skjule den. Sig det i nummeret og i PR beskrivelsen. Hvis sonden stadig registrerer den samme ændring, efter at et problem er lukket som afsluttet, kommenterer detektoren, at sonden stadig ser den gamle basislinje.
5. Kør begge kontroller.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Åbn PR og føj `Closes #<issue>` til dens beskrivelse.

[Rapporter en ændring til en gratis plan](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Når problemskrivning er aktiveret, åbner den daglige detektor `catalog-drift` problemer, som alle kan opfange.

---

## Træk anmodningstjekliste

- [ ] Tester bestået (`npm test`)
- [ ] Linting-pas (`npm run lint`)
- [ ] Byg lykkes (`npm run build`)
- [ ] TypeScript typer tilføjet til nye offentlige funktioner og grænseflader
- [ ] Ingen hårdkodede hemmeligheder eller reserveværdier
- [ ] Offentlige upstream-legitimationsoplysninger indlejret via `resolvePublicCred()` (se [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), aldrig som bogstavelige
- [ ] Fejlsvar rute gennem `buildErrorBody()` / `sanitizeErrorMessage()` — ingen rå stak spor i svar bodies (se [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Shell-kommandoer (`exec` / `spawn`) videregiver runtime-værdier via `env`, ikke via strenginterpolation
- [ ] Alle input valideret med Zod skemaer
- [ ] Ændringslog** fragment** tilføjet under `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` for brugervendte ændringer (se [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** ikke** rediger `CHANGELOG.md` direkte; fragmenter aggregeres ved udgivelsestidspunktet og er aldrig i konflikt mellem PRs
- [ ] Dokumentation opdateret (hvis relevant)
- [ ] Ingen nye CodeQL / hemmelige scanningsadvarsler åbnet, eller hver enkelt afvist med teknisk begrundelse, der henviser til det relevante `docs/security/` dokument
- [ ] Ruter, der afføder underordnede processer (`/api/mcp/`, `/api/cli-tools/runtime/`) klassificeret som `isLocalOnlyPath()` i `src/server/authz/routeGuard.ts` — se [hård regel #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Ingen AI/bot `Co-authored-by` trailere i commit-beskeder (Hard Rule #16) — menneskelige samarbejdspartnere, hvis arbejde genbruges, krediteres med standard `Co-authored-by: Name <email>` -trailere

---

## Udgivelser

Udgivelser administreres via workflowet `/generate-release`. Når der oprettes en ny GitHub Release, bliver pakken **automatisk udgivet til npm** via GitHub Actions.

Til VPS-udrulninger skal du bruge `npm run build:release` (ikke `npm run build`) — kommandoen udfører et rent
genbyg, samler bundtet i `dist/` og skriver sentinel-filen `dist/BUILD_SHA`.
Brug derefter `/deploy-vps-*-cc`-skills, som synkroniserer `dist/` til den eksterne `app/`-mappe via rsync.

---

## Få hjælp

- **Arkitektur** : Se [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API reference** : Se [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Sikkerhedsdokumenter** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemer** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
