# Contributing to OmniRoute (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Utviklingsoppsett

### Forutsetninger

- **Node.js** `>=22.22.2 <23` eller `>=24.0.0 <27` (anbefalt: 24 LTS)
- **npm** 10 +

> **Windows med node 24:** bruk gjeldende 24 LTS patch-utgivelse (minst 24.20.0). Tidligere utgivelser kan avbryte etter vellykkede tester når `--test-force-exit` lukker prosessen. Nodes [Windows libuv fix](https://github.com/nodejs/node/pull/61999) adresserer dette kjøretidskrasj; hold testpåstandene og løperutgangskontrollene aktivert.

- **Git**

### Klon og installer

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Bruk en kasse med eget avhengighetstre for installasjon. For å matche CI npm-versjon, bruk pinnen i [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` klargjør den låste kjørbare Bun -filen, verifiserer de installerte opprinnelige kjøretidene, synkroniserer `.env` og installerer Husky-hooks. Forbered OpenCode kjørbar før du kjører integrasjonspakken lokalt.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Miljøvariabler

Kjør `npm run env:sync` for å lage `.env` fra malen eller legg til manglende oppføringer. Det genererer maskinen ID salt for et nytt miljø og bevarer eksisterende verdier. Serveren sørger for JWT og API nøkkelhemmelighetene ved første start.

Nøkkelvariabler for utvikling:

| Variabel               | Utviklingsstandard       | Beskrivelse                                                                                                                        |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Serverport                                                                                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL for frontend                                                                                                              |
| `JWT_SECRET`           | (generert ved oppstart)  | JWT signeringshemmelighet                                                                                                          |
| `INITIAL_PASSWORD`     | _(uaktivert)_            | Valgfritt passord for første oppstart; la være uaktivert for onboarding-veiviseren (engangs bootstrap-token i logger off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Logg detaljeringsnivå                                                                                                              |

### Dashboard-innstillinger

Dashbordet gir UI -vekslere for funksjoner som også kan konfigureres via miljøvariabler:

| Angi plassering          | Veksle              | Beskrivelse                                  |
| ------------------------ | ------------------- | -------------------------------------------- |
| Innstillinger → Advanced | Feilsøkingsmodus    | Aktiver logg for feilsøkingsforespørsel (UI) |
| Innstillinger → Generelt | Sidefelts synlighet | Show/hide sidefeltseksjoner                  |

Disse innstillingene lagres i databasen og vedvarer ved omstart, og overstyrer standardverdier for env var når de er angitt.

### Kjører lokalt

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

Bidragsyterbygget utfører kun kompileringsvalidering: den setter ikke sammen den frittstående distribusjonen eller bygger valgfrie native emballasje-elementer. Bruk det vanlige produksjonsbygget når du trenger å validere pakken som kan sendes.

### Bygg utdataoppsett

| Katalog   | Innhold                                                                      | Sporet |
| --------- | ---------------------------------------------------------------------------- | ------ |
| `src/`    | Applikasjonskilde (TypeScript / TSX)                                         | Ja     |
| `.build/` | Mellomprodukter — `next build` -utgang (gitignored, `distDir = .build/next`) | Ingen  |
| `dist/`   | Sendbar bunt — satt sammen av `assembleStandalone` (gitignored)              | Ingen  |

Byggerørledningen er en enkelt passering:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` renser i tillegg begge katalogene først og skriver `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) som en distribusjonsintegritetsvakt.

`npm run build:contributor` bruker byggeprofilen kun for backend. Den stopper midlertidig UI filer på dashbord mens du bygger, beholder API rutebehandlere og gjenoppretter de originale filene etter byggingen. Bruk `npm run build` for endringer som påvirker dashbordet UI eller for full utgivelsesvalidering; bidragsyterprofilen er ikke en erstatning for utgivelsesbygget.

> **VPS distribusjonsmerknad:** den eksterne bildekatalogen `/usr/lib/node_modules/omniroute/app/` er uendret. Deploy skills rsync innholdet av `dist/` inn i det. Bare in-repo build-utdatabanen ble flyttet (`app/` → `dist/`).

Standard URLs:

- **Dashbord** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-arbeidsflyt

> ⚠️ **Commit ALDRI direkte til `main`.** Bruk alltid funksjonsgrener.
>
> **PR-base:** Bruk den aktive `release/vX.Y.Z`-grenen som mål (ikke `main`). Se
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) for modellen med
> én gren per utgivelse + tagging ved lansering.

```bash
# Opprett en gren fra spissen av den aktive utgivelsesgrenen (eksempel: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... gjør endringer ...
git commit -m "feat: beskriv endringen din"
git push -u origin feat/your-feature-name
# Åpne en pull-forespørsel med base = release/v3.8.49
```

### Navngivning av grener

| Prefiks     | Formål                     |
| ----------- | -------------------------- |
| `feat/`     | Nye funksjoner             |
| `fix/`      | Feilrettinger              |
| `refactor/` | Omstrukturering av kode    |
| `docs/`     | Dokumentasjonsendringer    |
| `test/`     | Nye/rettede tester         |
| `chore/`    | Verktøy, CI, avhengigheter |

### Commit-meldinger

Følg [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: legg til effektbryter for leverandørkall
fix: løs kanttilfelle ved validering av JWT-hemmelighet
docs: oppdater SECURITY.md med beskyttelse av PII
test: legg til enhetstester for observerbarhet
refactor(db): slå sammen tabeller for hastighetsbegrensning
```

Omfang (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Kjører tester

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

Dekningsnotater:

- `npm run test:coverage` sletter `coverage/` før du kjører `c8`. Den måler kildedekning for hovedenhetens testsuite, ekskluderer `tests/**` og inkluderer `open-sse/**`.
- Dens `--check-coverage` flagg håndhever 60 % statements/lines/functions/branches. Det er den absolutte bunnen av Hard Rule 9 i [`AGENTS.md`](../../../AGENTS.md), ikke linjen som bestemmer en pull-forespørsel.
- Blokkeringslinjen er dekningsratchet: `coverage.*` -beregningene i [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), bedømt av CI** Dekning** sjekke. Les gjeldende verdier fra den filen, ikke fra et dokument: utgivelsen strammer dem med `npm run quality:ratchet -- --update`. Et løp som passerer 60 %-gulvet kan fortsatt svikte skralle.
- På en typisk utviklingsmaskin kan det hende at den monolittiske `npm run test:coverage` ikke blir ferdig. Hele suiten skriver titalls gigabyte med rå V8-dekning, og `c8` bretter alt på slutten av løpet. CI kjører det ikke på den måten. Hver enhet shard bretter sin egen dekning, og Dekning-jobben kombinerer shard-resultatene til én rapport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), seksjoner "Enhet dekning: slått sammen per shard" og "Dekningsskalle kjører i `test-coverage`").
- For å lese resultatet som avgjør en pull-forespørsel, åpne dens** Dekning** sjekke. Jobbsammendraget inneholder dekningsrapporten og ratchet-resultatet, og `coverage-report` artefakten inneholder `coverage-summary.json` og `coverage-report.md`. Jobben kjører bare når hver enhetsskår løp og passerte. På en draft pull-forespørsel, på en pull-forespørsel, klassifiseres CI som å ha ingen kodeendringer, eller etter en rød shard,** Dekning** viser som hoppet over, uten oppsummering eller artefakter. På en ikke-draft pull-forespørsel som endrer kode og ble åpnet fra en gren av dette depotet, ble**PR Dekningskommentar** jobb legger ut rapporten som en kommentar. Når dekningen ikke kjørte, sier den kommentaren at dekningsartefakten ikke var tilgjengelig.
- Hvis en PR endrer produksjonskode i `src/`, `open-sse/`, `electron/` eller `bin/`, må den legge til eller oppdatere automatiserte tester i samme PR
- `npm run coverage:report` skriver ut den detaljerte fil-for-fil-rapporten fra den siste dekningskjøringen
- `npm run test:coverage:legacy` bevarer den eldre metrikken for historisk sammenligning
- Se `docs/ops/COVERAGE_PLAN.md` for trinnvis dekningsforbedring

### Trekk forespørselskrav

Før du åpner en PR, bruk [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) til å kjøre den fokuserte loopen for det du endret. Den komplette enhetspakken (delt i CI, se [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, dekningsgulvet og skralle (se "Dekningsnotater" ovenfor), og produksjonsoppbyggingen er CI ansvar — kjører dem lokalt legger ikke til noe signal som PR -sjekkene ikke allerede vil gi deg, og på mindre maskiner kan det mette verten (#8084):

- Kjør testfilene som dekker endringen din: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Kjør `npm run lint`
- Inkluder eller oppdater automatiserte tester i samme PR når produksjonskoden endres
- I `node:test` filer, sett hver `await` på toppnivå (som `await import(...)`) før den første `test()` / `describe()`: under `--test-force-exit`, tester som er registrert etter at den stille kan aldri kjøres (#18045; håndheves av `npm run check:test-tla-order`)
- Inkluder de endrede eller tilføyde testfilene i PR -beskrivelsen når produksjonskoden ble endret
- Sjekk SonarQube resultatet på PR når prosjekthemmelighetene er konfigurert i CI

Gjeldende teststatus:** 122 enhetstestfiler** dekker:

- Tilbyder oversettere og formatkonvertering
- Hastighetsbegrensning, kretsbryter og spenst
- Semantisk cache, idempotens, fremdriftssporing
- Databaseoperasjoner og skjema (21 DB moduler)
- OAuth strømmer og autentisering
- API endepunktvalidering (Zod v4)
- MCP serververktøy og håndhevelse av omfang
- Minne- og ferdighetssystemer

---

## Kodestil

- **ESLint** — Kjør `npm run lint` før du committer
- **Prettier** — Formateres automatisk via `lint-staged` ved commit (2 mellomrom, semikolon, doble anførselstegn, linjebredde på 100 tegn, avsluttende kommaer i es5-stil)
- **TypeScript** — All kode i `src/` bruker `.ts`/`.tsx`; `open-sse/` bruker `.ts`/`.js`; dokumenter med TSDoc (`@param`, `@returns`, `@throws`)
- **Ingen `eval()`** — ESLint håndhever `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod-validering** — Bruk Zod v4-skjemaer for all validering av API-inndata
- **Navngivning**: Filer = camelCase/kebab-case, komponenter = PascalCase, konstanter = UPPER_SNAKE

### Feilhåndtering / tomme catch-blokker

La aldri en `catch` være uforklart. Klassifiser den i én av to kategorier (dette gjør
den absolutte regelen «aldri ignorer feil i SSE-strømmer i stillhet» operativ):

- **Tilsiktet (vår egen best-effort-opprydding/-telemetri)** — en feil her er forventet og
  ufarlig; legg til en begrunnende kommentar på én linje, uten logging (logging for hver forespørsel er
  støyen denne konvensjonen unngår).

  ```ts
  } catch {} // det er forventet at en allerede lukket kontroller lukkes etter at klienten kobler fra
  ```

- **Skal logges (ekstern kode / kode levert av kalleren, eller ignoreringen endrer kontrollflyten)** — behold
  catch-blokken (la den aldri bryte strømmen), men skriv en kontekstuell melding med `console.debug`/`warn`, slik at
  feilen kan oppdages.

  ```ts
  } catch (e) {
    console.debug("[STREAM] feil i onFailure-tilbakekall:", e);
  }
  ```

Se `open-sse/utils/stream.ts` og `open-sse/utils/streamHandler.ts` for anvendte eksempler.

---

## Prosjektstruktur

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

## Legge til en ny leverandør

### Trinn 1: Registrer leverandørkonstanter

Legg til i `src/shared/constants/providers.ts` — Zod-validert ved modulinnlasting.

### Trinn 2: Legg til en eksekutor (hvis egendefinert logikk er nødvendig)

Opprett en eksekutor i `open-sse/executors/your-provider.ts` som utvider basiseksekutoren.

### Trinn 3: Legg til en oversetter (hvis formatet ikke er OpenAI)

Opprett oversettere for forespørsler/svar i `open-sse/translator/`.

### Trinn 4: Legg til OAuth-konfigurasjon (hvis OAuth-basert)

Legg til OAuth-legitimasjon i `src/lib/oauth/constants/oauth.ts` og en tjeneste i `src/lib/oauth/services/`.

Hvis oppstrømsleverandøren distribuerer en offentlig OAuth `client_id`/hemmelighet eller Firebase Web API-nøkkel i sin offentlige CLI-/nettleserpakke, skal den **ikke** bygges inn som en strengliteral. Bruk `resolvePublicCred()` fra `open-sse/utils/publicCreds.ts`, og legg til en maskert byteoppføring i `EMBEDDED_DEFAULTS`. Den fullstendige obligatoriske arbeidsflyten er dokumentert i [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

I handlere/eksekutorer må feilmeldinger som når klienten, gå gjennom `buildErrorBody()` / `sanitizeErrorMessage()` fra `open-sse/utils/error.ts` — legg aldri rå `err.stack` eller `err.message` i en Response-kropp. Se [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Trinn 5: Registrer modeller

Legg til modelldefinisjoner i `open-sse/config/providerRegistry.ts`.

### Trinn 6: Legg til tester

Skriv enhetstester i `tests/unit/` som minst dekker:

- Registrering av leverandør
- Oversettelse av forespørsler/svar
- Feilhåndtering

---

## Fiks en gratis plan på 10 minutter

1. Åpne leverandørens offisielle side. Kopier setningen eller JSON feltet som viser endringen.
2. Finn raden i `open-sse/config/freeModelCatalog.data.ts`. Oppdater `monthlyTokens`, `freeType` eller IDs etter behov. Oppdater `// evidence:` -kommentaren med URL, dato og sitat. Sett `FREE_CATALOG_CURATED_AT` til datoen du sjekket kilden.
3. For en rad som fortsatt gir gratis tilgang, kjør hjelperen med den oppdaterte leverandøren og modellen IDs og den offisielle kilden URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Legg til JSON til `evidence` matrisen i `config/quality/free-catalog-evidence.json`, og erstatte enhver oppføring for den raden. Fyll hver `TODO` med kildeutdraget hvis du blir bedt om det, et sammendrag, begrensningene og navnet ditt eller GitHub håndtaket ditt. Fjern radens gamle nøkkel fra `debt` hvis den finnes. Fjern foreldede poster for modellen IDs som ble fjernet, omdøpt eller merket `discontinued`.

4. I samme PR oppdaterer du leverandørens probe i `scripts/quality/catalog-drift/manifest.json`. Oppdater den forventede frasen eller JSON -påstanden, `excerpt.sha256_16`, og `backs` etter behov. Legg til en sonde hvis leverandøren ikke har noen. Bruk en offentlig GET til en side eller API på leverandørens eget domene. Hvis dagens kilde motsier katalogen og rettelsen må vente, ikke endre `backs` for å skjule den. Si det i utgaven og i PR beskrivelsen. Hvis sonden fortsatt oppdager den samme endringen etter at et problem er lukket som fullført, kommenterer detektoren at sonden fortsatt ser den gamle grunnlinjen.
5. Kjør begge sjekkene.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Åpne PR og legg til `Closes #<issue>` i beskrivelsen.

[Rapporter en endring til en gratis plan](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Når problemskriving er aktivert, åpner den daglige detektoren `catalog-drift` problemer som alle kan plukke opp.

---

## Trekk forespørselssjekkliste

- [ ] Tester bestått (`npm test`)
- [ ] Lintingpasninger (`npm run lint`)
- [ ] Bygget lykkes (`npm run build`)
- [ ] TypeScript typer lagt til for nye offentlige funksjoner og grensesnitt
- [ ] Ingen hardkodede hemmeligheter eller reserveverdier
- [ ] Offentlig oppstrøms legitimasjon innebygd via `resolvePublicCred()` (se [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), aldri som bokstavelig
- [ ] Feilsvar ruter gjennom `buildErrorBody()` / `sanitizeErrorMessage()` — ingen rå stabelspor i responslegemer (se [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Shell-kommandoer (`exec` / `spawn`) sender kjøretidsverdier via `env`, ikke via strenginterpolasjon
- [ ] Alle innganger validert med Zod skjemaer
- [ ] Endringslogg** fragment** lagt til under `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` for brukervendte endringer (se [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** ikke** rediger `CHANGELOG.md` direkte; fragmenter aggregeres ved utgivelsestidspunktet og kommer aldri i konflikt mellom PRs
- [ ] Dokumentasjon oppdatert (hvis aktuelt)
- [ ] Ingen nye CodeQL / Secret-Scanning-varsler åpnet, eller hver enkelt avvist med teknisk begrunnelse med henvisning til det relevante `docs/security/` dokumentet
- [ ] Ruter som skaper barneprosesser (`/api/mcp/`, `/api/cli-tools/runtime/`) klassifisert som `isLocalOnlyPath()` i `src/server/authz/routeGuard.ts` — se [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Ingen AI/bot `Co-authored-by` trailere i commit-meldinger (Hard Rule #16) — menneskelige samarbeidspartnere hvis arbeid blir gjenbrukt, blir kreditert med standard `Co-authored-by: Name <email>` trailere

---

## Publisering

Publiseringer administreres via arbeidsflyten `/generate-release`. Når en ny GitHub-utgivelse opprettes, blir pakken **automatisk publisert til npm** via GitHub Actions.

For distribusjon til VPS-er bruker du `npm run build:release` (ikke `npm run build`) — den utfører en ren
ombygging, setter sammen pakken i `dist/` og skriver markørfilen `dist/BUILD_SHA`.
Bruk deretter `/deploy-vps-*-cc`-ferdighetene, som synkroniserer `dist/` til den eksterne `app/`-katalogen med rsync.

---

## Få hjelp

- **Arkitektur** : Se [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referanse** : Se [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Sikkerhetsdokumenter** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops-dokumenter** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemer** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
