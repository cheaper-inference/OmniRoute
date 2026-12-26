# Contributing to OmniRoute (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Utvecklingsinställningar

### Förutsättningar

- **Node.js** `>=22.22.2 <23`, eller `>=24.0.0 <27` (rekommenderas: 24 LTS)
- **npm** 10 +

> **Windows med nod 24:** använd den nuvarande 24 LTS patchversionen (minst 24.20.0). Tidigare utgåvor kan avbrytas efter framgångsrika tester när `--test-force-exit` stänger processen. Nodes [Windows libuv fix](https://github.com/nodejs/node/pull/61999) adresserar denna runtime krasch; håll testpåståenden och löparavgångskontroller aktiverade.

- **Git**

### Klona och installera

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Använd en kassa med ett eget beroendeträd för installation. För att matcha CI npm-version, använd stiftet i [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` förbereder den låsta körbara Bun -filen, verifierar de installerade inbyggda körtiderna, synkroniserar `.env` och installerar Husky-hooks. Förbered OpenCode filen innan du kör integrationssviten lokalt.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Miljövariabler

Kör `npm run env:sync` för att skapa `.env` från mallen eller lägg till saknade poster. Det genererar maskinens ID salt för en ny miljö och bevarar befintliga värden. Servern tillhandahåller JWT och API nyckelhemligheterna vid första start.

Nyckelvariabler för utveckling:

| Variabel               | Utveckling Standard      | Beskrivning                                                                                                                  |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Serverport                                                                                                                   |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL för frontend                                                                                                        |
| `JWT_SECRET`           | (genereras vid start)    | JWT undertecknande hemlighet                                                                                                 |
| `INITIAL_PASSWORD`     | _(avstängd)_             | Valfritt lösenord för första start; lämna inaktiverat för introduktionsguiden (engångsbootstrap-token i loggar off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Logga mångfaldsnivå                                                                                                          |

### Inställningar för instrumentpanelen

Instrumentpanelen tillhandahåller UI -växlar för funktioner som också kan konfigureras via miljövariabler:

| Ställa in plats          | Växla                 | Beskrivning                                 |
| ------------------------ | --------------------- | ------------------------------------------- |
| Inställningar → Advanced | Felsökningsläge       | Aktivera loggar för felsökningsbegäran (UI) |
| Inställningar → Allmänt  | Sidofältets synlighet | Show/hide sidofältssektioner                |

Dessa inställningar lagras i databasen och kvarstår vid omstarter, och åsidosätter standardinställningarna för env var när de ställs in.

### Kör lokalt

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

Contributor build utför enbart kompileringsvalidering: den sätter inte ihop den fristående distributionen eller bygger valfria inbyggda förpackningstillgångar. Använd den vanliga produktionsversionen när du behöver validera det leveransbara paketet.

### Bygg utdatalayout

| Katalog   | Innehåll                                                                    | Spåras |
| --------- | --------------------------------------------------------------------------- | ------ |
| `src/`    | Applikationskälla (TypeScript / TSX)                                        | Ja     |
| `.build/` | Mellanprodukter — `next build` output (gitignored, `distDir = .build/next`) | Inga   |
| `dist/`   | Leveransbart paket — monterat av `assembleStandalone` (gitignored)          | Inga   |

Byggpipelinen är en enda pass:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` rensar dessutom båda katalogerna först och skriver `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) som en deploy integrity sentinel.

`npm run build:contributor` använder byggprofilen endast för backend. Den stoppar tillfälligt instrumentpanelens UI filer medan den bygger, behåller API rutthanterare och återställer de ursprungliga filerna efter bygget. Använd `npm run build` för ändringar som påverkar instrumentpanelen UI eller för fullständig versionsvalidering; bidragsgivarens profil är inte en ersättning för versionen.

> **VPS deploy note:** fjärrbildkatalogen `/usr/lib/node_modules/omniroute/app/` är oförändrad. Deploy skills rsync innehållet i `dist/` in i det. Endast in-repo build-utgångsvägen flyttades (`app/` → `dist/`).

Standard URLs:

- **Instrumentbräda** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-arbetsflöde

> ⚠️ **Gör ALDRIG en commit direkt till `main`.** Använd alltid funktionsgrenar.
>
> **PR-bas:** välj den aktiva grenen `release/vX.Y.Z` som mål (inte `main`). Se
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) för modellen med
> en gren per version och taggning vid lansering.

```bash
# Skapa en gren från den aktiva versionsgrenens senaste commit (exempel: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... gör ändringar ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Öppna en Pull Request med base = release/v3.8.49
```

### Namngivning av grenar

| Prefix      | Syfte                        |
| ----------- | ---------------------------- |
| `feat/`     | Nya funktioner               |
| `fix/`      | Felrättningar                |
| `refactor/` | Omstrukturering av kod       |
| `docs/`     | Dokumentationsändringar      |
| `test/`     | Tillägg/rättningar av tester |
| `chore/`    | Verktyg, CI, beroenden       |

### Commit-meddelanden

Följ [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: lägg till kretsbrytare för leverantörsanrop
fix: åtgärda specialfall vid validering av JWT-hemlighet
docs: uppdatera SECURITY.md med skydd för personuppgifter
test: lägg till enhetstester för observerbarhet
refactor(db): konsolidera tabeller för hastighetsbegränsning
```

Omfattningar (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Löpande tester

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

Anmärkningar om täckning:

- `npm run test:coverage` rensar `coverage/` innan du kör `c8`. Den mäter källtäckning för huvudenhetens testsvit, exkluderar `tests/**` och inkluderar `open-sse/**`.
- Dess `--check-coverage` flaggor upprätthåller 60 % statements/lines/functions/branches. Det är det absoluta golvet i Hard Rule 9 i [`AGENTS.md`](../../../AGENTS.md), inte stapeln som avgör en pull-förfrågan.
- Blockeringsfältet är täckningsspärren: `coverage.*` måtten i [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), bedömd av CI** Rapportering** kontrollera. Läs de aktuella värdena från den filen, inte från ett dokument: releasen skärper dem med `npm run quality:ratchet -- --update`. En körning som passerar 60%-golvet kan fortfarande misslyckas med spärrhaken.
- På en typisk utvecklingsmaskin kanske den monolitiska `npm run test:coverage` inte slutar. Hela sviten skriver tiotals gigabyte av obearbetad V8-täckning, och `c8` lägger ihop allt i slutet av körningen. CI kör det inte på det sättet. Varje enhetsskärva viker sin egen täckning och Täckningsjobbet kombinerar skärresultaten till en rapport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), avsnitten "Enhetstäckning: sammanfogad per skärva" och "Täckningsspärren körs i `test-coverage`").
- För att läsa resultatet som avgör en pull-begäran, öppna dess** Rapportering** kontrollera. Jobbsammanfattningen innehåller täckningsrapporten och spärrresultatet, och `coverage-report` artefakten innehåller `coverage-summary.json` och `coverage-report.md`. Jobbet körs bara när varje enhetsbit sprang och passerade. På en draft pull-begäran, på en pull-begäran klassificeras CI som att den inte har några kodändringar, eller efter en röd skärva,** Rapportering** visas som överhoppad, utan sammanfattning eller artefakt. På en icke-utkast-pull-förfrågan som ändrar kod och öppnades från en gren av detta arkiv,**PR Täckningskommentar** jobb publicerar rapporten som en kommentar. När täckning inte kördes, säger den kommentaren att täckningsartefakten inte var tillgänglig.
- Om en PR ändrar produktionskod i `src/`, `open-sse/`, `electron/` eller `bin/`, måste den lägga till eller uppdatera automatiserade tester i samma PR
- `npm run coverage:report` skriver ut den detaljerade fil-för-fil-rapporten från den senaste täckningskörningen
- `npm run test:coverage:legacy` bevarar det äldre måttet för historisk jämförelse
- Se `docs/ops/COVERAGE_PLAN.md` för färdplanen för stegvis förbättring av täckningen

### Pull Request Requirements

Innan du öppnar en PR, använd [bidragets gyllene väg](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) för att köra den fokuserade loopen för det du ändrade. Hela enhetssviten (delad i CI, se [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, täckningsgolvet och spärrhaken (se "Täckningsanteckningar" ovan), och produktionsuppbyggnaden är CI ansvar — att köra dem lokalt lägger till ingen signal som PR kontrollerna inte redan ger dig, och på mindre maskiner kan det mätta värden (#8084):

- Kör testfilerna som täcker din ändring: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Kör `npm run lint`
- Inkludera eller uppdatera automatiserade tester i samma PR närhelst produktionskoden ändras
- I `node:test` filer, lägg varje toppnivå `await` (som `await import(...)`) före den första `test()` / `describe()`: under `--test-force-exit`, tester som registrerats efter det kan tyst aldrig köras (#18045; framtvingas av `npm run check:test-tla-order`)
- Inkludera de ändrade eller tillagda testfilerna i PR -beskrivningen när produktionskoden ändrades
- Kontrollera SonarQube resultatet på PR när projekthemligheterna är konfigurerade i CI

Aktuell teststatus:** 122 enhetstestfiler** beläggning:

- Leverantör översättare och formatkonvertering
- Hastighetsbegränsning, strömbrytare och motståndskraft
- Semantisk cache, idempotens, framstegsspårning
- Databasoperationer och schema (21 DB moduler)
- OAuth flöden och autentisering
- API slutpunktsvalidering (Zod v4)
- MCP -serververktyg och tillämpning av omfattning
- Minne och färdighetssystem

---

## Kodstil

- **ESLint** — Kör `npm run lint` innan du committar
- **Prettier** — Formateras automatiskt via `lint-staged` vid commit (2 blanksteg, semikolon, dubbla citattecken, radbredd på 100 tecken, avslutande kommatecken enligt es5)
- **TypeScript** — All kod i `src/` använder `.ts`/`.tsx`; `open-sse/` använder `.ts`/`.js`; dokumentera med TSDoc (`@param`, `@returns`, `@throws`)
- **Ingen `eval()`** — ESLint upprätthåller `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod-validering** — Använd scheman från Zod v4 för all validering av API-indata
- **Namngivning**: Filer = camelCase/kebab-case, komponenter = PascalCase, konstanter = UPPER_SNAKE

### Felhantering/tomma catch-block

Lämna aldrig en `catch` oförklarad. Klassificera den i en av två kategorier (omsätter
den strikta regeln ”ignorera aldrig fel i SSE-strömmar utan förklaring” i praktiken):

- **Avsiktligt (vår egen upprensning/telemetri enligt bästa förmåga)** — ett fel här är förväntat och
  ofarligt; lägg till en kort motiverande kommentar på en rad, utan loggning (loggning vid varje begäran är det
  brus som denna konvention undviker).

  ```ts
  } catch {} // det är förväntat att en redan stängd controller stängs efter att klienten kopplat från
  ```

- **Bör loggas (extern kod/kod från anroparen, eller när ignoreringen ändrar kontrollflödet)** — behåll
  `catch`-blocket (låt det aldrig bryta strömmen), men skriv ut ett kontextuellt `console.debug`/`warn` så att
  felet går att upptäcka.

  ```ts
  } catch (e) {
    console.debug("[STREAM] fel i onFailure-callback:", e);
  }
  ```

Se `open-sse/utils/stream.ts` och `open-sse/utils/streamHandler.ts` för tillämpade exempel.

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

## Lägga till en ny leverantör

### Steg 1: Registrera leverantörskonstanter

Lägg till dem i `src/shared/constants/providers.ts` — Zod-valideras när modulen läses in.

### Steg 2: Lägg till en exekverare (om anpassad logik behövs)

Skapa en exekverare i `open-sse/executors/your-provider.ts` som utökar basexekveraren.

### Steg 3: Lägg till en översättare (om formatet inte är OpenAI-kompatibelt)

Skapa översättare för förfrågningar/svar i `open-sse/translator/`.

### Steg 4: Lägg till OAuth-konfiguration (om OAuth används)

Lägg till OAuth-autentiseringsuppgifter i `src/lib/oauth/constants/oauth.ts` och en tjänst i `src/lib/oauth/services/`.

Om uppströmsleverantören distribuerar ett offentligt OAuth-client_id/client secret eller en Firebase Web API-nyckel i sitt offentliga CLI-/webbläsarpaket ska du **inte** bädda in den som en strängliteral. Använd `resolvePublicCred()` från `open-sse/utils/publicCreds.ts` och lägg till en maskerad bytepost i `EMBEDDED_DEFAULTS`. Det fullständiga obligatoriska arbetsflödet dokumenteras i [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

I hanterare/exekverare måste felmeddelanden som når klienten gå via `buildErrorBody()` / `sanitizeErrorMessage()` från `open-sse/utils/error.ts` — lägg aldrig rå `err.stack` eller `err.message` i en Response-kropp. Se [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Steg 5: Registrera modeller

Lägg till modelldefinitioner i `open-sse/config/providerRegistry.ts`.

### Steg 6: Lägg till tester

Skriv enhetstester i `tests/unit/` som minst omfattar:

- Registrering av leverantören
- Översättning av förfrågningar/svar
- Felhantering

---

## Fixa en gratis plan på 10 minuter

1. Öppna leverantörens officiella sida. Kopiera meningen eller JSON -fältet som visar ändringen.
2. Hitta raden i `open-sse/config/freeModelCatalog.data.ts`. Uppdatera `monthlyTokens`, `freeType` eller IDs efter behov. Uppdatera `// evidence:` -kommentaren med URL, datum och citat. Ställ in `FREE_CATALOG_CURATED_AT` till det datum då du kontrollerade källan.
3. För en rad som fortfarande ger fri åtkomst, kör hjälparen med den uppdaterade leverantören och modellen IDs och den officiella källan URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Lägg till JSON till `evidence` matrisen i `config/quality/free-catalog-evidence.json`, ersätt valfri post för den raden. Fyll varje `TODO` med källutdraget om så begärs, en sammanfattning, begränsningarna och ditt namn eller GitHub handtag. Ta bort radens gamla nyckel från `debt` om den finns. Ta bort inaktuella poster för modellen IDs som har tagits bort, bytt namn eller markerats med `discontinued`.

4. I samma PR uppdaterar du leverantörens sond i `scripts/quality/catalog-drift/manifest.json`. Uppdatera den förväntade frasen eller JSON -påståendet, `excerpt.sha256_16` och `backs` som tillämpligt. Lägg till en sond om leverantören inte har någon. Använd en offentlig GET till en sida eller API på leverantörens egen domän. Om dagens källa motsäger katalogen och korrigeringen måste vänta, ändra inte `backs` för att dölja den. Säg det i numret och i PR -beskrivningen. Om sonden fortfarande upptäcker samma förändring efter att ett problem avslutats som slutfört, kommenterar detektorn att sonden fortfarande ser den gamla baslinjen.
5. Kör båda kontrollerna.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Öppna PR och lägg till `Closes #<issue>` till dess beskrivning.

[Rapportera en ändring av en kostnadsfri plan](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). När problemskrivning är aktiverat öppnar den dagliga detektorn `catalog-drift` problem som vem som helst kan plocka upp.

---

## Dra checklista för begäran

- [ ] Tester godkända (`npm test`)
- [ ] Linting pass (`npm run lint`)
- [ ] Bygget lyckas (`npm run build`)
- [ ] TypeScript typer har lagts till för nya offentliga funktioner och gränssnitt
- [ ] Inga hårdkodade hemligheter eller reservvärden
- [ ] Offentliga uppströmsuppgifter inbäddade via `resolvePublicCred()` (se [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), aldrig som bokstavliga
- [ ] Felsvar leder genom `buildErrorBody()` / `sanitizeErrorMessage()` — inga råa stackspår i svarskroppar (se [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Skalkommandon (`exec` / `spawn`) skickar körtidsvärden via `env`, inte via stränginterpolation
- [ ] Alla ingångar validerade med Zod scheman
- [ ] Ändringslogg** fragment** läggs till under `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` för användarvända ändringar (se [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** inte** redigera `CHANGELOG.md` direkt; fragment aggregeras vid releasetidpunkten och kommer aldrig i konflikt mellan PRs
- [ ] Dokumentationen uppdaterad (om tillämpligt)
- [ ] Inga nya CodeQL / Secret-Scanning-varningar öppnade, eller var och en avvisades med teknisk motivering som hänvisar till relevant `docs/security/` dokument
- [ ] Rutter som skapar underordnade processer (`/api/mcp/`, `/api/cli-tools/runtime/`) klassificerade som `isLocalOnlyPath()` i `src/server/authz/routeGuard.ts` — se [hård regel #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Inga AI/bot `Co-authored-by` trailers i commit-meddelanden (Hard Rule #16) — mänskliga kollaboratörer vars arbete återanvänds krediteras med standard `Co-authored-by: Name <email>` -trailers

---

## Lansering

Lanseringar hanteras via arbetsflödet `/generate-release`. När en ny GitHub Release skapas publiceras paketet **automatiskt till npm** via GitHub Actions.

För distributioner till VPS använder du `npm run build:release` (inte `npm run build`) – det utför en ren ombyggnad, sammanställer paketet i `dist/` och skriver sentinel-filen `dist/BUILD_SHA`.
Använd sedan färdigheterna `/deploy-vps-*-cc`, som synkroniserar `dist/` med fjärrkatalogen `app/` via rsync.

---

## Få hjälp

- **Arkitektur** : Se [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API referens** : Se [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Säkerhetsdokument** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **frågor** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
