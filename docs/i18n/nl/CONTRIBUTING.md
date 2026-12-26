# Contributing to OmniRoute (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Ontwikkeling instellen

### Vereisten

- **Node.js** `>=22.22.2 <23` of `>=24.0.0 <27` (aanbevolen: 24 LTS)
- **npm** 10 +

> **Windows met knooppunt 24:** gebruik de huidige 24 LTS -patchrelease (minstens 24.20.0). Eerdere releases kunnen na succesvolle tests worden afgebroken wanneer `--test-force-exit` het proces sluit. De [Windows libuv-fix](https://github.com/nodejs/node/pull/61999) van Node verhelpt deze runtime-crash; houd de testbeweringen en runner-exitcontroles ingeschakeld.

- **Git**

### Klonen en installeren

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Gebruik een kassa met een eigen afhankelijkheidsboom voor installatie. Om de npm-versie van CI te matchen, gebruikt u de pin in [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` bereidt het vergrendelde uitvoerbare Bun bestand voor, verifieert de geïnstalleerde native runtimes, synchroniseert `.env` en installeert Husky-hooks. Bereid het uitvoerbare bestand OpenCode voor voordat u de integratiesuite lokaal uitvoert.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Omgevingsvariabelen

Voer `npm run env:sync` uit om `.env` te maken op basis van de sjabloon of om ontbrekende vermeldingen toe te voegen. Het genereert de machine ID zout voor een nieuwe omgeving en behoudt bestaande waarden. De server voorziet de JWT en API sleutelgeheimen bij de eerste start.

Belangrijkste variabelen voor ontwikkeling:

| Variabel               | Ontwikkeling standaard      | Beschrijving                                                                                                                                        |
| ---------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                     | Serverpoort                                                                                                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`    | Basis URL voor frontend                                                                                                                             |
| `JWT_SECRET`           | (gegenereerd bij opstarten) | JWT ondertekeningsgeheim                                                                                                                            |
| `INITIAL_PASSWORD`     | _(uitgeschakeld)_           | Optioneel wachtwoord voor eerste keer opstarten; laat deze niet ingesteld voor de onboarding-wizard (eenmalig bootstrap-token in logs off-loopback) |
| `APP_LOG_LEVEL`        | `info`                      | Niveau van breedsprakigheid registreren                                                                                                             |

### Dashboardinstellingen

Het dashboard biedt UI -schakelaars voor functies die ook kunnen worden geconfigureerd via omgevingsvariabelen:

| Locatie instellen          | Schakelaar                   | Beschrijving                                            |
| -------------------------- | ---------------------------- | ------------------------------------------------------- |
| Instellingen → Geavanceerd | Foutopsporingsmodus          | Logboeken voor foutopsporingsverzoeken inschakelen (UI) |
| Instellingen → Algemeen    | Zichtbaarheid van de zijbalk | Show/hide zijbalksecties                                |

Deze instellingen worden opgeslagen in de database en blijven behouden bij opnieuw opstarten, waarbij de standaardwaarden van env var worden overschreven wanneer deze zijn ingesteld.

### Lokaal uitgevoerd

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

De bijdrager-build voert alleen-compilatie-validatie uit: het stelt de zelfstandige distributie niet samen en bouwt geen optionele systeemeigen verpakkingsactiva. Gebruik de reguliere productiebuild wanneer u de verzendbare bundel moet valideren.

### Bouw uitvoerlay-out

| Directory | Inhoud                                                                       | Bijgehouden |
| --------- | ---------------------------------------------------------------------------- | ----------- |
| `src/`    | Applicatiebron (TypeScript / TSX)                                            | Ja          |
| `.build/` | Tussenproducten — `next build` uitvoer (gitignored, `distDir = .build/next`) | Nee         |
| `dist/`   | Verzendbare bundel — samengesteld door `assembleStandalone` (gitignored)     | Nee         |

De build-pijplijn is een enkele doorgang:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` reinigt bovendien eerst beide mappen en schrijft `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) als een integriteitswachter.

`npm run build:contributor` gebruikt het buildprofiel dat alleen in de backend beschikbaar is. Het stopt tijdelijk UI bestanden op het dashboard tijdens het bouwen, houdt API routehandlers bij en herstelt de originele bestanden na de build. Gebruik `npm run build` voor wijzigingen die van invloed zijn op het dashboard UI of voor volledige releasevalidatie; het bijdragerprofiel is geen vervanging voor de releasebuild.

> **VPS implementatie opmerking:** de externe afbeeldingsmap `/usr/lib/node_modules/omniroute/app/` is ongewijzigd. De implementatievaardigheden synchroniseren de inhoud van `dist/` erin. Alleen het build-uitvoerpad in de repository is verplaatst (`app/` → `dist/`).

Standaard URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-workflow

> ⚠️ **Commit NOOIT rechtstreeks naar `main`.** Gebruik altijd featurebranches.
>
> **PR-basis:** richt de PR op de actieve `release/vX.Y.Z`-branch (niet op `main`). Zie
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) voor het
> model met één release per branch en een tag bij de oplevering.

```bash
# Maak een branch vanaf de tip van de actieve releasebranch (voorbeeld: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... breng wijzigingen aan ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Open een Pull Request met base = release/v3.8.49
```

### Branchnamen

| Voorvoegsel | Doel                              |
| ----------- | --------------------------------- |
| `feat/`     | Nieuwe functionaliteit            |
| `fix/`      | Bugfixes                          |
| `refactor/` | Herstructurering van code         |
| `docs/`     | Documentatiewijzigingen           |
| `test/`     | Toevoegingen/correcties van tests |
| `chore/`    | Tooling, CI, afhankelijkheden     |

### Commitberichten

Volg [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: voeg een circuitonderbreker toe voor provideraanroepen
fix: los een randgeval bij de validatie van het JWT-secret op
docs: werk SECURITY.md bij met bescherming van PII
test: voeg unittests voor observability toe
refactor(db): consolideer tabellen voor rate limiting
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Tests uitvoeren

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

Dekkingsopmerkingen:

- `npm run test:coverage` wist `coverage/` voordat `c8` wordt uitgevoerd. Het meet de brondekking voor de testsuite van de hoofdeenheid, sluit `tests/**` uit en omvat `open-sse/**`.
- De `--check-coverage` vlaggen dwingen 60% statements/lines/functions/branches. af. Dat is de absolute bodem van Hard Rule 9 in [`AGENTS.md`](../../../AGENTS.md), niet de balk die beslist over een pull-verzoek.
- De blokkeerbalk is de dekkingsratel: de `coverage.*` statistieken in [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), beoordeeld door de CI** Dekking** rekening. Lees de huidige waarden uit dat bestand, niet uit een document: de release scherpt ze aan met `npm run quality:ratchet -- --update`. Een run die de 60%-vloer passeert, kan nog steeds mislukken.
- Op een typische ontwikkelingsmachine eindigt de monolithische `npm run test:coverage` mogelijk niet. De hele suite schrijft tientallen gigabytes aan onbewerkte V8-dekking, en `c8` vouwt alles aan het einde van de run op. CI voert het niet op die manier uit. Elke eenheidsscherf vouwt zijn eigen dekking op, en de taak Coverage combineert de shardresultaten in één rapport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), secties "Eenheidsdekking: samengevoegd per scherf" en "De dekkingsratel draait in `test-coverage`").
- Als u het resultaat wilt lezen dat een pull-aanvraag beslist, opent u het bestand** Dekking** rekening. Het taakoverzicht bevat het dekkingsrapport en het ratelresultaat, en het `coverage-report` artefact bevat `coverage-summary.json` en `coverage-report.md`. De taak wordt alleen uitgevoerd als elke eenheidshard is uitgevoerd en geslaagd. Bij een concept-pull-verzoek classificeert de CI bij een pull-verzoek dat er geen codewijzigingen zijn, of na een rode scherf:** Dekking** wordt weergegeven als overgeslagen, zonder samenvatting of artefact. Op een niet-concept pull-verzoek dat de code verandert en werd geopend vanuit een vertakking van deze repository, werd het**PR dekkingsopmerking** job plaatst het rapport als commentaar. Toen de dekking niet werd uitgevoerd, zegt die opmerking dat het dekkingsartefact niet beschikbaar was.
- Als een PR de productiecode in `src/`, `open-sse/`, `electron/` of `bin/` wijzigt, moet deze geautomatiseerde tests in dezelfde PR toevoegen of bijwerken
- `npm run coverage:report` drukt het gedetailleerde rapport per bestand af van de laatste dekkingsrun
- `npm run test:coverage:legacy` behoudt de oudere metriek voor historische vergelijking
- Zie `docs/ops/COVERAGE_PLAN.md` voor de routekaart voor gefaseerde verbetering van de dekking

### Vereisten voor pull-aanvragen

Voordat u een PR opent, gebruikt u het [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) om de gerichte lus uit te voeren voor wat u hebt gewijzigd. De volledige unitsuite (opgedeeld in CI, zie [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, de dekkingsvloer en ratel (zie "Coverage notes" hierboven), en de productiebuild zijn de verantwoordelijkheid van CI— ze lokaal uitvoeren voegt geen signaal toe dat de PR -controles je niet al zullen geven, en op kleinere machines kan het de host (#8084) verzadigen:

- Voer de testbestanden uit die betrekking hebben op uw wijziging: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Voer `npm run lint` uit
- Voeg geautomatiseerde tests toe of update deze in dezelfde PR wanneer de productiecode verandert
- Plaats in `node:test` bestanden elke `await` op het hoogste niveau (zoals `await import(...)`) vóór de eerste `test()` / `describe()`: onder `--test-force-exit` kunnen tests die daarna worden geregistreerd nooit stilletjes worden uitgevoerd (#18045; afgedwongen door `npm run check:test-tla-order`)
- Neem bij wijziging van de productiecode de gewijzigde of toegevoegde testbestanden op in de PR -beschrijving
- Controleer het SonarQube resultaat op de PR wanneer de projectgeheimen zijn geconfigureerd in CI

Huidige teststatus:** 122 unit-testbestanden** bekleding:

- Aanbiedervertalers en formaatconversie
- Snelheidsbeperking, stroomonderbreker en veerkracht
- Semantische cache, idempotentie, voortgangsregistratie
- Databasebewerkingen en schema (21 DB modules)
- OAuth -stromen en authenticatie
- API eindpuntvalidatie (Zod v4)
- MCP -servertools en scopehandhaving
- Geheugen- en vaardighedensystemen

---

## Codestijl

- **ESLint** — Voer `npm run lint` uit voordat je commit
- **Prettier** — Wordt bij het committen automatisch geformatteerd via `lint-staged` (2 spaties, puntkomma's, dubbele aanhalingstekens, regelbreedte van 100 tekens, afsluitende komma's volgens es5)
- **TypeScript** — Alle code in `src/` gebruikt `.ts`/`.tsx`; `open-sse/` gebruikt `.ts`/`.js`; documenteer met TSDoc (`@param`, `@returns`, `@throws`)
- **Geen `eval()`** — ESLint handhaaft `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod-validatie** — Gebruik Zod v4-schema's voor alle validatie van API-invoer
- **Naamgeving**: bestanden = camelCase/kebab-case, componenten = PascalCase, constanten = UPPER_SNAKE

### Foutafhandeling / lege catch-blokken

Laat een `catch` nooit onverklaard. Deel deze in een van de volgende twee categorieën in (dit operationaliseert
de harde regel "slik fouten in SSE-streams nooit stilzwijgend in"):

- **Opzettelijk (onze eigen best-effort-opruiming/telemetrie)** — een fout is hier te verwachten en
  onschadelijk; voeg een commentaarregel toe met de reden, zonder logging (logging bij elk verzoek is de
  ruis die met deze conventie wordt vermeden).

  ```ts
  } catch {} // het sluiten van een reeds gesloten controller nadat de client de verbinding heeft verbroken, is te verwachten
  ```

- **Moet worden gelogd (externe/door de aanroeper aangeleverde code, of het inslikken verandert de besturingsstroom)** — behoud
  de catch (laat deze nooit de stream onderbreken), maar genereer een contextuele `console.debug`/`warn`, zodat de
  fout kan worden ontdekt.

  ```ts
  } catch (e) {
    console.debug("[STREAM] fout in onFailure-callback:", e);
  }
  ```

Zie `open-sse/utils/stream.ts` en `open-sse/utils/streamHandler.ts` voor toegepaste voorbeelden.

---

## Projectstructuur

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

## Een nieuwe provider toevoegen

### Stap 1: Providerconstanten registreren

Voeg ze toe aan `src/shared/constants/providers.ts` — gevalideerd met Zod bij het laden van de module.

### Stap 2: Executor toevoegen (indien aangepaste logica nodig is)

Maak een executor in `open-sse/executors/your-provider.ts` die de basisexecutor uitbreidt.

### Stap 3: Translator toevoegen (indien geen OpenAI-indeling)

Maak translators voor verzoeken en antwoorden in `open-sse/translator/`.

### Stap 4: OAuth-configuratie toevoegen (indien gebaseerd op OAuth)

Voeg OAuth-inloggegevens toe in `src/lib/oauth/constants/oauth.ts` en een service in `src/lib/oauth/services/`.

Als de upstreamprovider een openbare OAuth-`client_id`/`secret` of Firebase Web API-sleutel in zijn openbare CLI-/browserbundel distribueert, neem deze dan **niet** op als een letterlijke tekenreeks. Gebruik `resolvePublicCred()` uit `open-sse/utils/publicCreds.ts` en voeg een gemaskeerde bytevermelding toe aan `EMBEDDED_DEFAULTS`. De volledige verplichte workflow is gedocumenteerd in [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Binnen handlers/executors moeten foutmeldingen die de client bereiken, worden verwerkt via `buildErrorBody()` / `sanitizeErrorMessage()` uit `open-sse/utils/error.ts` — plaats nooit onbewerkte `err.stack` of `err.message` in de body van een Response. Zie [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Stap 5: Modellen registreren

Voeg modeldefinities toe in `open-sse/config/providerRegistry.ts`.

### Stap 6: Tests toevoegen

Schrijf unittests in `tests/unit/` die minimaal het volgende afdekken:

- Providerregistratie
- Vertaling van verzoeken en antwoorden
- Foutafhandeling

---

## Bevestig een gratis abonnement in 10 minuten

1. Open de officiële pagina van de provider. Kopieer de zin of JSON veld waarin de wijziging wordt weergegeven.
2. Zoek de rij in `open-sse/config/freeModelCatalog.data.ts`. Update `monthlyTokens`, `freeType` of de IDs indien nodig. Werk de `// evidence:` -opmerking bij met de URL, date en quote. Stel `FREE_CATALOG_CURATED_AT` in op de datum waarop u de bron hebt gecontroleerd.
3. Voor een rij die nog steeds gratis toegang verleent, voert u de helper uit met de bijgewerkte provider en model IDs en de officiële bron URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Voeg de JSON toe aan de `evidence` array in `config/quality/free-catalog-evidence.json` en vervang alle vermeldingen voor die rij. Vul elke `TODO` desgevraagd met het bronuittreksel, een samenvatting, de beperkingen en uw naam of GitHub handle. Verwijder de oude sleutel van de rij uit `debt` indien aanwezig. Verwijder verouderde records voor model IDs die zijn verwijderd, hernoemd of gemarkeerd `discontinued`.

4. Werk in dezelfde PR de probe van de provider in `scripts/quality/catalog-drift/manifest.json` bij. Werk de verwachte zin of JSON -definitie, `excerpt.sha256_16` en `backs` indien van toepassing. Voeg een probe toe als de provider er geen heeft. Gebruik een publieke GET naar een pagina of API op het eigen domein van de provider. Als de bron van vandaag de catalogus tegenspreekt en de oplossing moet wachten, verander dan `backs` niet om deze te verbergen. Zeg dat in het nummer en in de PR -beschrijving. Als de probe nog steeds dezelfde verandering detecteert nadat een probleem als voltooid is gesloten, merkt de detector op dat de probe nog steeds de oude basislijn ziet.
5. Voer beide controles uit.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Open de PR en voeg `Closes #<issue>` toe aan de beschrijving ervan.

[Meld een wijziging in een gratis abonnement](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Wanneer het schrijven van problemen is ingeschakeld, opent de dagelijkse detector `catalog-drift` problemen die iedereen kan oppikken.

---

## Checklist voor pull requests

- [ ] Tests slagen (`npm test`)
- [ ] Linting slaagt (`npm run lint`)
- [ ] Build slaagt (`npm run build`)
- [ ] TypeScript-typen toegevoegd voor nieuwe openbare functies en interfaces
- [ ] Geen hardgecodeerde geheimen of terugvalwaarden
- [ ] Openbare upstream-inloggegevens ingesloten via `resolvePublicCred()` (zie [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), nooit als letterlijke waarden
- [ ] Foutreacties worden verwerkt via `buildErrorBody()` / `sanitizeErrorMessage()` — geen onbewerkte stacktraces in responsbody's (zie [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Shell-opdrachten (`exec` / `spawn`) geven runtimewaarden door via `env`, niet via tekenreeksinterpolatie
- [ ] Alle invoer gevalideerd met Zod-schema's
- [ ] **Fragment** voor de changelog toegevoegd onder `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` voor gebruikersgerichte wijzigingen (zie [`changelog.d/README.md`](../../../changelog.d/README.md)) — bewerk `CHANGELOG.md` **niet** rechtstreeks; fragmenten worden bij een release samengevoegd en veroorzaken nooit conflicten tussen pull requests
- [ ] Documentatie bijgewerkt (indien van toepassing)
- [ ] Geen nieuwe CodeQL- of Secret-Scanning-meldingen geopend, of elke melding afgewezen met een technische onderbouwing die verwijst naar het relevante document in `docs/security/`
- [ ] Routes die onderliggende processen starten (`/api/mcp/`, `/api/cli-tools/runtime/`) geclassificeerd als `isLocalOnlyPath()` in `src/server/authz/routeGuard.ts` — zie [harde regel #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Geen AI-/bottrailers met `Co-authored-by` in commitberichten (harde regel #16) — menselijke medewerkers van wie werk wordt hergebruikt, worden vermeld met standaardtrailers in de vorm `Co-authored-by: Name <email>`

---

## Releases uitbrengen

Releases worden beheerd via de `/generate-release`-workflow. Wanneer er een nieuwe GitHub Release wordt aangemaakt, wordt het pakket via GitHub Actions **automatisch naar npm gepubliceerd**.

Gebruik voor VPS-deployments `npm run build:release` (niet `npm run build`) — deze opdracht voert een schone
rebuild uit, stelt de bundel samen in `dist/` en schrijft het sentinelbestand `dist/BUILD_SHA`.
Gebruik vervolgens de `/deploy-vps-*-cc`-skills, die `dist/` via rsync naar de externe map `app/` synchroniseren.

---

## Hulp krijgen

- **Architectuur** : Zie [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referentie** : Zie [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Beveiligingsdocumenten** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops-documenten** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemen** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
