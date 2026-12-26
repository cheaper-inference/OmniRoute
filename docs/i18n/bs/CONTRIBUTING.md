# Contributing to OmniRoute (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Hvala vam na interesovanju za doprinos! Ovaj vodič pokriva sve što vam je potrebno za početak.

Za zvanični workflow po promjeni, počnite sa
[Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). On mapira promjene providera, rutiranja,
UI/UX-a, i18n-a, CLI-ja, baze podataka i build/deploy procesa na njihove ugovore, fokusirane testove, CI
pokrivenost i korake usklađivanja.

---

## Development Setup

### Preduvjeti

- **Node.js** `>=22.22.2 <23` ili `>=24.0.0 <27` (preporučeno: 24 LTS)
- **npm** 10 +

> **Windows sa čvorom 24:** koristite trenutno izdanje 24 LTS zakrpe (najmanje 24.20.0). Ranija izdanja mogu se prekinuti nakon uspješnih testova kada `--test-force-exit` zatvori proces. Nodeov [Windows libuv popravak](https://github.com/nodejs/node/pull/61999) adresira ovaj rušenje tokom izvođenja; neka testne tvrdnje i izlazne provjere pokretača budu uključene.

- **Git**

### Kloniraj i instaliraj

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Koristite checkout sa vlastitim stablom zavisnosti za instalaciju. Za podudaranje CI inom npm verzijom, koristite pin u [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` priprema zaključani Bun izvršni fajl, provjerava instalirana izvorna vremena izvođenja, sinkronizira `.env` i instalira Husky kuke. Pripremite OpenCode izvršnu datoteku prije lokalnog pokretanja integracijskog paketa.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Varijable okruženja

Pokrenite `npm run env:sync` da kreirate `.env` iz predloška ili dodate unose koji nedostaju. Generiše mašinsku ID sol za novo okruženje i čuva postojeće vrednosti. Server daje tajne ključeva JWT i API pri prvom pokretanju.

Ključne varijable za razvoj:

| Varijabilna            | Development Default          | Opis                                                                                                                                                      |
| ---------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                      | Port servera                                                                                                                                              |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`     | Baza URL za frontend                                                                                                                                      |
| `JWT_SECRET`           | (generira se pri pokretanju) | JWT tajna potpisivanja                                                                                                                                    |
| `INITIAL_PASSWORD`     | _(nepostavljeno)_            | Opciona lozinka za prvo pokretanje; ostavite nepodešenim za čarobnjaka za uključivanje (jednokratni token za pokretanje u evidenciji bez povratne petlje) |
| `APP_LOG_LEVEL`        | `info`                       | Nivo opširnosti dnevnika                                                                                                                                  |

### Postavke kontrolne table

Kontrolna ploča pruža UI prekidače za funkcije koje se također mogu konfigurirati putem varijabli okruženja:

| Postavljanje lokacije | Prebaci                      | Opis                                                  |
| --------------------- | ---------------------------- | ----------------------------------------------------- |
| Postavke → Advanced   | Režim za otklanjanje grešaka | Omogući dnevnike zahtjeva za otklanjanje grešaka (UI) |
| Postavke → General    | Vidljivost bočne trake       | Show/hide sekcije bočne trake                         |

Ove postavke se pohranjuju u bazi podataka i traju tijekom ponovnih pokretanja, nadjačavajući zadane vrijednosti env var kada su postavljene.

### Trčanje lokalno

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

Contributor build vrši provjeru valjanosti samo za kompajliranje: ne sastavlja samostalnu distribuciju niti gradi opcionu izvornu opremu za pakovanje. Koristite redovnu produkcijsku verziju kada trebate potvrditi paket koji se može isporučiti.

### Izradite izlazni izgled

| Imenik    | Sadržaj                                                                                   | Tracked |
| --------- | ----------------------------------------------------------------------------------------- | ------- |
| `src/`    | Izvor aplikacije (TypeScript / TSX)                                                       | Da      |
| `.build/` | Intermedijari — `next build` izlaz (gitignored, `distDir = .build/next`)                  | br      |
| `dist/`   | Paket — koji se može isporučiti sastavljen od strane `assembleStandalone` (gitignorirano) | br      |

Cjevovod izgradnje je jedan prolaz:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` dodatno čisti oba direktorija i upisuje `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kao stražar integriteta implementacije.

`npm run build:contributor` koristi profil izgradnje samo za pozadinu. Privremeno zatvara UI fajlove na kontrolnoj tabli tokom izgradnje, čuva rukovaoce ruta API i vraća originalne datoteke nakon izgradnje. Koristite `npm run build` za promjene koje utječu na kontrolnu ploču UI ili za potpunu validaciju izdanja; profil saradnika nije zamjena za verziju izdanja.

> **napomena o implementaciji VPS :** udaljeni direktorij slika `/usr/lib/node_modules/omniroute/app/` je nepromijenjen. Vještine postavljanja rsync sadržaj `dist/` u njega. Premještena je samo izlazna staza in-repo građenja (`app/` → `dist/`).

Zadani URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git Workflow

> ⚠️ **NIKADA ne commit-ujte direktno u `main`.** Uvijek koristite feature grane.
>
> **PR baza:** ciljajte aktivnu `release/vX.Y.Z` granu (ne `main`). Pogledajte
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) za
> model release-per-branch + tag-at-ship.

```bash
# Grana od vrha aktivnog release-a (primjer: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... unesite izmjene ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Otvorite Pull Request sa bazom = release/v3.8.49
```

### Imenovanje grana

| Prefiks     | Svrha                      |
| ----------- | -------------------------- |
| `feat/`     | Nove funkcionalnosti       |
| `fix/`      | Ispravci bugova            |
| `refactor/` | Restrukturiranje koda      |
| `docs/`     | Izmjene dokumentacije      |
| `test/`     | Dodavanje/ispravci testova |
| `chore/`    | Tooling, CI, zavisnosti    |

### Poruke commit-a

Pratite [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scope-ovi (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Running Tests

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

Napomene o pokrivenosti:

- `npm run test:coverage` briše `coverage/` prije pokretanja `c8`. On mjeri pokrivenost izvora za glavni testni paket jedinice, isključuje `tests/**` i uključuje `open-sse/**`.
- Njegove `--check-coverage` zastavice provode 60% statements/lines/functions/branches. To je apsolutni donji nivo tvrdog pravila 9 u [`AGENTS.md`](AGENTS.md), a ne traka koja odlučuje o zahtjevu za povlačenjem.
- Blokirajuća traka je mjerač pokrivenosti: `coverage.*` metrika u [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), ocijenjena po CI** Pokrivenost** provjeriti. Čitajte trenutne vrijednosti iz te datoteke, a ne iz dokumenta: izdanje ih pooštrava pomoću `npm run quality:ratchet -- --update`. Vožnja koja prijeđe 60% poda još uvijek može pokvariti čegrtaljku.
- Na tipičnoj razvojnoj mašini monolitni `npm run test:coverage` možda neće završiti. Cijeli paket zapisuje desetine gigabajta sirove pokrivenosti V8, a `c8` sve to preklapa na kraju pokretanja. CI ga ne pokreće na taj način. Svaka dionica jedinice presavija vlastitu pokrivenost, a posao pokrivenosti kombinuje rezultate šarda u jedan izvještaj ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), odjeljci "Pokrivenost jedinice: spojeno po dionici" i "Razvoj pokrivenosti radi u `test-coverage`").
- Da biste pročitali rezultat koji odlučuje o zahtjevu za povlačenjem, otvorite ga** Pokrivenost** provjeriti. Sažetak posla nosi izvještaj o pokrivenosti i rezultat začepljenja, a `coverage-report` artefakt sadrži `coverage-summary.json` i `coverage-report.md`. Posao se pokreće samo kada je svaki dio jedinice pokrenut i prošao. Na zahtjevu za povlačenje nacrta, na zahtjevu za povlačenjem CI se klasificira kao da nema promjena koda, ili nakon crvenog dijela,** Pokrivenost** prikazuje kao preskočeno, bez sažetka ili artefakta. Na zahtjev za povlačenje bez nacrta koji mijenja kod i otvoren je iz grane ovog spremišta, the**PR Komentar pokrivenosti** posao objavljuje izvještaj kao komentar. Kada se pokrivenost nije pokrenula, taj komentar kaže da artefakt pokrivenosti nije bio dostupan.
- Ako PR promijeni proizvodni kod u `src/`, `open-sse/`, `electron/` ili `bin/`, mora dodati ili ažurirati automatske testove u istom PR
- `npm run coverage:report` ispisuje detaljan izvještaj fajl-po-datoteku iz najnovijeg pokretanja pokrivenosti
- `npm run test:coverage:legacy` čuva stariju metriku za istorijsko poređenje
- Pogledajte `docs/ops/COVERAGE_PLAN.md` za mapu puta poboljšanja pokrivenosti u fazama

### Zahtjevi zahtjeva za povlačenjem

Prije otvaranja PR, koristite [Zlatnu stazu doprinosa](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) da pokrenete fokusiranu petlju za ono što ste promijenili. Kompletan paket jedinica (isječen u CI, vidi [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, podna površina i ratchet (pogledajte "Napomene o pokrivenosti" iznad), i proizvodna verzija su odgovornost CI-a — njihovo lokalno pokretanje ne dodaje nikakav signal koji vam PR provjere već neće dati, a na manjim mašinama može zasiti host: (#8084).

- Pokrenite test datoteke koje pokrivaju vašu promjenu: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Trči `npm run lint`
- Uključite ili ažurirajte automatizirane testove u istom PR kad god se proizvodni kod promijeni
- U `node:test` datotekama, stavite svaki `await` najvišeg nivoa (kao što je `await import(...)`) prije prvog `test()` / `describe()`: pod `--test-force-exit`, testovi registrirani nakon što se ne mogu u tišini nikada pokrenuti (#18045; provodi `npm run check:test-tla-order`)
- Uključite promijenjene ili dodane testne datoteke u opis PR kada se promijeni proizvodni kod
- Provjerite SonarQube rezultat na PR kada su tajne projekta konfigurirane u CI

Trenutni status testa:** 122 fajla za jedinični test** pokrivaju:

- Provajder prevodioci i konverzija formata
- Ograničavanje brzine, prekidač i otpornost
- Semantička predmemorija, idempotencija, praćenje napretka
- Operacije baze podataka i shema (21 DB modul)
- OAuth tokovi i autentikacija
- API provjera krajnje točke (Zod v4)
- MCP serverski alati i primjena opsega
- Sistemi pamćenja i vještina

---

## Stil koda

- **ESLint** — Pokrenite `npm run lint` prije commit-ovanja
- **Prettier** — Automatsko formatiranje putem `lint-staged` pri commit-ovanju (2 razmaka, tačka-zarez, dvostruki navodnici, širina od 100 znakova, es5 trailing zarezi)
- **TypeScript** — Sav kod u `src/` koristi `.ts`/`.tsx`; `open-sse/` koristi `.ts`/`.js`; dokumentujte pomoću TSDoc-a (`@param`, `@returns`, `@throws`)
- **Bez `eval()`** — ESLint nameće `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod validacija** — Koristite Zod v4 sheme za svu validaciju API ulaza
- **Imenovanje**: Datoteke = camelCase/kebab-case, komponente = PascalCase, konstante = UPPER_SNAKE

### Obrada grešaka / prazni catch blokovi

Nikada ne ostavljajte `catch` neobjašnjenim. Klasifikujte ga u jednu od dvije kategorije (operacionalizuje strogo pravilo "nikada ne gutajte greške u tišini u SSE stream-ovima"):

- **Namjerno (naše vlastito čišćenje/telemetrija na principu "best-effort")** — ovdje je neuspjeh očekivan i bezopasan; dodajte komentar sa objašnjenjem u jednoj liniji, bez logovanja (logovanje pri svakom zahtjevu je upravo onaj šum koji ova konvencija izbjegava).

  ```ts
  } catch {} // zatvaranje već zatvorenog kontrolera nakon diskonekcije klijenta je očekivano
  ```

- **Treba logovati (eksterni kod/kod koji šalje pozivač, ili ako gutanje greške mijenja tok kontrole)** — zadržite catch (nikada ne dopustite da prekine stream), ali emitujte kontekstualni `console.debug`/`warn` kako bi se neuspjeh mogao otkriti.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Pogledajte `open-sse/utils/stream.ts` i `open-sse/utils/streamHandler.ts` za primjere primjene.

---

## Struktura projekta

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

## Dodavanje novog providera

### Korak 1: Registracija konstanti providera

Dodajte u `src/shared/constants/providers.ts` — Zod-validirano prilikom učitavanja modula.

### Korak 2: Dodavanje executora (ako je potrebna prilagođena logika)

Kreirajte executor u `open-sse/executors/your-provider.ts` koji proširuje bazni executor.

### Korak 3: Dodavanje translatora (ako format nije OpenAI)

Kreirajte translate-ore za zahtjeve/odgovore u `open-sse/translator/`.

### Korak 4: Dodavanje OAuth konfiguracije (ako se bazira na OAuth-u)

Dodajte OAuth kredencijale u `src/lib/oauth/constants/oauth.ts` i servis u `src/lib/oauth/services/`.

Ako upstream provider distribuira javni OAuth client_id/secret ili Firebase Web API ključ unutar svog javnog CLI-ja / browser bundle-a, **nemojte** ga ugrađivati kao string literal. Koristite `resolvePublicCred()` iz `open-sse/utils/publicCreds.ts` i dodajte maskirani byte unos u `EMBEDDED_DEFAULTS`. Kompletan obavezni workflow je dokumentovan u [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Unutar handlera/executora, poruke o greškama koje stižu do klijenta moraju proći kroz `buildErrorBody()` / `sanitizeErrorMessage()` iz `open-sse/utils/error.ts` — nikada ne stavljajte sirovi `err.stack` ili `err.message` u tijelo Response-a. Pogledajte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Korak 5: Registracija modela

Dodajte definicije modela u `open-sse/config/providerRegistry.ts`.

### Korak 6: Dodavanje testova

Napišite unit testove u `tests/unit/` koji pokrivaju najmanje:

- Registraciju providera
- Translaciju zahtjeva/odgovora
- Obradu grešaka

---

## Popravite besplatni plan za 10 minuta

1. Otvorite zvaničnu stranicu provajdera. Kopirajte rečenicu ili JSON polje koje pokazuje promjenu.
2. Pronađite red u `open-sse/config/freeModelCatalog.data.ts`. Ažurirajte `monthlyTokens`, `freeType` ili IDs po potrebi. Ažurirajte komentar `// evidence:` sa URL, datumom i citatom. Postavite `FREE_CATALOG_CURATED_AT` na datum kada ste provjerili izvor.
3. Za red koji i dalje daje slobodan pristup, pokrenite pomoćnik s ažuriranim provajderom i modelom IDs i službenim izvorom URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Dodajte JSON u `evidence` niz u `config/quality/free-catalog-evidence.json`, zamjenjujući bilo koji unos za taj red. Popunite svaki `TODO` izvornim izvodom ako se to traži, sažetkom, ograničenjima i vašim imenom ili GitHub ručkom. Uklonite stari ključ reda iz `debt` ako postoji. Uklonite zastarele zapise za model IDs koji su uklonjeni, preimenovani ili označeni `discontinued`.

4. U istoj PR, ažurirajte sondu provajdera u `scripts/quality/catalog-drift/manifest.json`. Ažurirajte očekivanu frazu ili JSON tvrdnju, `excerpt.sha256_16` i `backs` prema potrebi. Dodajte sondu ako je provajder nema. Koristite javni GET na stranici ili API na vlastitoj domeni provajdera. Ako je današnji izvor u suprotnosti s katalogom i popravak mora čekati, nemojte mijenjati `backs` da ga sakrijete. Recite to u izdanju i u opisu PR. Ako sonda i dalje otkrije istu promjenu nakon što je problem zatvoren kao dovršen, detektor komentira da sonda još uvijek vidi staru osnovnu liniju.
5. Izvršite obje provjere.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Otvorite PR i dodajte `Closes #<issue>` u njegov opis.

[Prijavite promjenu besplatnog plana](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kada je pisanje problema omogućeno, dnevni detektor otvara `catalog-drift` probleme koje svako može otkriti.

---

## Kontrolna lista za Pull Request

- [ ] Testovi prolaze (`npm test`)
- [ ] Provjera lintinga prolazi (`npm run lint`)
- [ ] Build je uspješan (`npm run build`)
- [ ] Dodani su TypeScript tipovi za nove javne funkcije i interfejse
- [ ] Nema hardkodiranih tajni ili rezervnih vrijednosti
- [ ] Javni pristupni podaci uzvodnog sistema ugrađeni su putem `resolvePublicCred()` (pogledajte [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), nikada kao literali
- [ ] Odgovori s greškama prolaze kroz `buildErrorBody()` / `sanitizeErrorMessage()` — nema neobrađenih stack traceova u tijelima odgovora (pogledajte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Shell komande (`exec` / `spawn`) prosljeđuju vrijednosti tokom izvršavanja putem `env`, a ne putem interpolacije stringova
- [ ] Svi ulazi validirani su pomoću Zod schema
- [ ] **Fragment** dnevnika promjena dodan je u `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` za promjene vidljive korisnicima (pogledajte [`changelog.d/README.md`](../../../changelog.d/README.md)) — **nemojte** direktno uređivati `CHANGELOG.md`; fragmenti se objedinjuju prilikom izdavanja i nikada ne uzrokuju konflikte između PR-ova
- [ ] Dokumentacija je ažurirana (ako je primjenjivo)
- [ ] Nisu otvorena nova CodeQL upozorenja / upozorenja skeniranja tajni ili je svako od njih odbačeno uz tehničko obrazloženje koje upućuje na relevantni dokument u `docs/security/`
- [ ] Rute koje pokreću podređene procese (`/api/mcp/`, `/api/cli-tools/runtime/`) klasificirane su kao `isLocalOnlyPath()` u `src/server/authz/routeGuard.ts` — pogledajte [Strogo pravilo #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Nema AI/bot `Co-authored-by` završnih redova u porukama commita (Strogo pravilo #16) — ljudski saradnici čiji se rad ponovo koristi navode se standardnim `Co-authored-by: Name <email>` završnim redovima

---

## Objavljivanje (Releasing)

Objave se upravljaju putem `/generate-release` workflow-a. Kada se kreira novi GitHub Release, paket se **automatski objavljuje na npm** putem GitHub Actions.

Za VPS deploymente, koristite `npm run build:release` (ne `npm run build`) — on vrši čisto ponovno građenje (Rebuild), sastavlja bundle u `dist/` i zapisuje `dist/BUILD_SHA` sentinel.
Zatim koristite `/deploy-vps-*-cc` skill-ove koji rsync-uju `dist/` u udaljeni `app/` direktorij.

---

## Dobivanje pomoći

- **Arhitektura** : Vidi [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Reference** : Vidi [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Sigurnosni dokumenti** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemi** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
