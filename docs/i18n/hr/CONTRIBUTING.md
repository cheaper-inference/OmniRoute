# Contributing to OmniRoute (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Hvala vam na interesu za doprinos! Ovaj vodič pokriva sve što vam je potrebno za početak.

Za službeni tijek rada po promjeni, počnite s
[Zlatnom stazom doprinosa](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Ona mapira promjene pružatelja, usmjeravanja,
UI/UX-a, i18n-a, CLI-ja, baze podataka i izgradnje/postavljanja na njihove ugovore, fokusirane testove, CI
pokrivenost i korake usklađivanja.

---

## Postavljanje razvoja

### Preduvjeti

- **Node.js** `>=22.22.2 <23` ili `>=24.0.0 <27` (preporučeno: 24 LTS)
- **npm** 10 +

> **Windows s čvorom 24:** koristite trenutno izdanje zakrpe 24 LTS (barem 24.20.0). Ranija izdanja mogu prekinuti nakon uspješnih testova kada `--test-force-exit` zatvori proces. Nodeov [Windows libuv popravak](https://github.com/nodejs/node/pull/61999) rješava ovo rušenje vremena izvođenja; ostavite testne tvrdnje i izlazne provjere pokretača uključenima.

- **Git**

### Kloniraj i instaliraj

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Koristite naplatu s vlastitim stablom ovisnosti za instalaciju. Za podudaranje CI-ove npm verzije, koristite pin u [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` priprema zaključanu Bun izvršnu datoteku, provjerava instalirana izvorna vremena izvođenja, sinkronizira `.env` i instalira Husky kuke. Prije lokalnog pokretanja integracijskog paketa pripremite OpenCode izvršnu datoteku.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Varijable okoline

Pokrenite `npm run env:sync` da kreirate `.env` iz predloška ili dodate unose koji nedostaju. Generira stroj ID sol za novo okruženje i čuva postojeće vrijednosti. Poslužitelj osigurava tajne ključa JWT i API pri prvom pokretanju.

Ključne varijable za razvoj:

| Varijabilna            | Zadano za razvoj             | Opis                                                                                                                                                     |
| ---------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                      | Port poslužitelja                                                                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`     | Baza URL za sučelje                                                                                                                                      |
| `JWT_SECRET`           | (generira se pri pokretanju) | JWT signing secret                                                                                                                                       |
| `INITIAL_PASSWORD`     | _(nije postavljeno)_         | Izborna lozinka za prvo pokretanje; ostavite nepostavljeno za čarobnjaka za uključivanje (jednokratni bootstrap token u zapisnicima bez povratne petlje) |
| `APP_LOG_LEVEL`        | `info`                       | Razina opširnosti dnevnika                                                                                                                               |

### Postavke nadzorne ploče

Nadzorna ploča nudi UI prekidače za značajke koje se također mogu konfigurirati putem varijabli okruženja:

| Postavljanje lokacije | Prebacivanje                | Opis                                                     |
| --------------------- | --------------------------- | -------------------------------------------------------- |
| Postavke → Napredno   | Način otklanjanja pogrešaka | Omogući zapisnike zahtjeva za otklanjanje pogrešaka (UI) |
| Postavke → Općenito   | Vidljivost bočne trake      | Show/hide bočne trake                                    |

Te su postavke pohranjene u bazi podataka i ostaju postojane tijekom ponovnih pokretanja, nadjačavajući zadane env var kada su postavljene.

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

Izrada suradnika izvodi provjeru valjanosti samo kompajliranjem: ne sastavlja samostalnu distribuciju niti ne izrađuje opcionalna izvorna sredstva za pakiranje. Upotrijebite redovitu proizvodnu verziju kada trebate potvrditi isporučivi paket.

### Izrada izlaznog izgleda

| Imenik    | Sadržaj                                                                    | Prati se |
| --------- | -------------------------------------------------------------------------- | -------- |
| `src/`    | Izvor aplikacije (TypeScript / TSX)                                        | Da       |
| `.build/` | Međuprodukti — `next build` izlaz (gitignored, `distDir = .build/next`)    | Ne       |
| `dist/`   | Paket koji se može isporučiti — sastavio `assembleStandalone` (gitignored) | Ne       |

Cjevovod izgradnje je jedan prolaz:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` dodatno prvo čisti oba direktorija i zapisuje `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kao čuvar integriteta implementacije.

`npm run build:contributor` koristi profil izgradnje samo za pozadinu. Privremeno uklanja UI datoteke nadzorne ploče tijekom izgradnje, zadržava API rukovatelje rutama i vraća izvorne datoteke nakon izgradnje. Koristite `npm run build` za promjene koje utječu na nadzornu ploču UI ili za potpunu provjeru valjanosti izdanja; profil suradnika nije zamjena za verziju izdanja.

> **napomena o implementaciji VPS :** udaljeni direktorij slika `/usr/lib/node_modules/omniroute/app/` je nepromijenjen. Vještine implementacije rsync sadržaj `dist/` -a u njega. Premješten je samo izlazni put izgradnje unutar repoa (`app/` → `dist/`).

Zadani URLs:

- **Nadzorna ploča** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git Radni Tijek

> ⚠️ **NIKAD ne commita direktno na `main`.** Uvijek koristite feature grane.
>
> **Baza PR-a:** ciljajte na aktivnu `release/vX.Y.Z` granu (ne `main`). Pogledajte
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) za model jedne release grane po izdanju + označavanja pri isporuci.

```bash
# Granaj od aktivnog vrha release grane (primjer: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... unesite izmjene ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Otvorite Pull Request s bazom = release/v3.8.49
```

### Imenovanje Grana

| Prefiks     | Svrha                      |
| ----------- | -------------------------- |
| `feat/`     | Nove funkcionalnosti       |
| `fix/`      | Ispravci grešaka           |
| `refactor/` | Restrukturiranje koda      |
| `docs/`     | Izmjene dokumentacije      |
| `test/`     | Dodavanje/ispravci testova |
| `chore/`    | Alati, CI, ovisnosti       |

### Poruke Commita

Slijedite [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Opsezi (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Izvođenje testova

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

- `npm run test:coverage` briše `coverage/` prije pokretanja `c8`. Mjeri pokrivenost izvora za testni paket glavne jedinice, isključuje `tests/**` i uključuje `open-sse/**`.
- Njegove zastavice `--check-coverage` provode 60% statements/lines/functions/branches. To je apsolutni prag tvrdog pravila 9 u [`AGENTS.md`](../../../AGENTS.md), a ne traka koja odlučuje o zahtjevu za povlačenjem.
- Blokirajuća traka je stopa pokrivenosti: `coverage.*` metrika u [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), procijenjena CI** Pokrivenost** provjeriti. Pročitajte trenutne vrijednosti iz te datoteke, ne iz dokumenta: izdanje ih pooštrava pomoću `npm run quality:ratchet -- --update`. Trčanje koje prijeđe granicu od 60% još uvijek može zatajiti čegrtaljku.
- Na tipičnom razvojnom stroju monolitni `npm run test:coverage` možda neće završiti. Cijeli paket zapisuje desetke gigabajta sirove V8 pokrivenosti, a `c8` sve to presavija na kraju rada. CI to ne pokreće na taj način. Svaki segment jedinice presavija svoju pokrivenost, a posao pokrivenosti kombinira rezultate segmenta u jedno izvješće ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), odjeljci "Pokrivenost jedinice: spojeno po segmentu" i "Ratchet pokrivenosti radi u `test-coverage`").
- Da biste pročitali rezultat koji odlučuje o zahtjevu za povlačenjem, otvorite ga** Pokrivenost** provjeriti. Sažetak posla sadrži izvješće o pokrivenosti i rezultat ratchet-a, a `coverage-report` artefakt sadrži `coverage-summary.json` i `coverage-report.md`. Posao se pokreće samo kada se svaki šard jedinice pokrene i prođe. Na nacrtu zahtjeva za povlačenjem, na zahtjevu za povlačenjem CI klasificira kao da nema promjena koda ili nakon crvene krhotine,** Pokrivenost** prikazuje se kao preskočeno, bez sažetka ili artefakta. Na zahtjevu za povlačenjem koji nije nacrt koji mijenja kod i otvoren je iz ogranka ovog repozitorija, the**PR Komentar pokrivenosti** posao objavljuje izvješće kao komentar. Kada pokrivenost nije pokrenuta, taj komentar kaže da artefakt pokrivenosti nije bio dostupan.
- Ako PR promijeni proizvodni kod u `src/`, `open-sse/`, `electron/` ili `bin/`, mora dodati ili ažurirati automatizirane testove u istom PR
- `npm run coverage:report` ispisuje detaljno izvješće od datoteke do datoteke iz posljednjeg praćenja
- `npm run test:coverage:legacy` čuva stariju metriku za povijesnu usporedbu
- Pogledajte `docs/ops/COVERAGE_PLAN.md` za plan poboljšanja pokrivenosti u fazama

### Zahtjevi za zahtjev za povlačenje

Prije otvaranja PR upotrijebite [Zlatni put doprinosa](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) za pokretanje fokusirane petlje za ono što ste promijenili. Cijeli paket jedinica (razdijeljen u CI, pogledajte [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, pod za pokrivenost i čegrtaljka (pogledajte "Napomene o pokrivenosti" gore), i proizvodna izvedba odgovornost su CI— njihovo lokalno pokretanje ne dodaje nikakav signal koji vam PR provjere već neće dati, a na manjim strojevima može zasititi host (#8084):

- Pokrenite testne datoteke koje pokrivaju vašu promjenu: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Pokrenite `npm run lint`
- Uključite ili ažurirajte automatizirane testove u isti PR kad god se proizvodni kod promijeni
- U `node:test` datotekama stavite svaki `await` najviše razine (kao što je `await import(...)`) ispred prvog `test()` / `describe()`: pod `--test-force-exit`, testovi registrirani nakon njega se ne mogu tiho pokrenuti (#18045; provodi `npm run check:test-tla-order`)
- Uključite promijenjene ili dodane testne datoteke u PR opis kada se proizvodni kod promijeni
- Provjerite SonarQube rezultat na PR kada su tajne projekta konfigurirane u CI

Trenutačni status testa:** 122 jedinice test datoteke** pokrivanje:

- Prevoditelji usluga i pretvorba formata
- Ograničenje brzine, prekidač strujnog kruga i otpornost
- Semantički cache, idempotencija, praćenje napretka
- Operacije baze podataka i shema (21 DB modul)
- OAuth tokovi i provjera autentičnosti
- API provjera krajnje točke (Zod v4)
- MCP poslužiteljski alati i provedba opsega
- Sustavi pamćenja i vještina

---

## Stil koda

- **ESLint** — Pokrenite `npm run lint` prije commitanja
- **Prettier** — Automatsko formatiranje putem `lint-staged` pri commitu (2 razmaka, točka-zarez, dvostruki navodnici, širina 100 znakova, es5 trailing zarezi)
- **TypeScript** — Sav kôd u `src/` koristi `.ts`/`.tsx`; `open-sse/` koristi `.ts`/`.js`; dokumentirajte uz TSDoc (`@param`, `@returns`, `@throws`)
- **Bez `eval()`** — ESLint provodi `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod validacija** — Koristite Zod v4 sheme za svu validaciju API ulaznih podataka
- **Imenovanje**: Datoteke = camelCase/kebab-case, komponente = PascalCase, konstante = UPPER_SNAKE

### Rukovanje greškama / prazni catch blokovi

Nikada ne ostavljajte `catch` bez objašnjenja. Svrstajte ga u jednu od dvije kategorije (operacionalizira
strogo pravilo "nikada tiho ne gutajte greške u SSE streamovima"):

- **Namjerno (naše vlastito cleanup/telemetrija prema najboljim mogućnostima)** — neuspjeh ovdje je očekivan i
  bezopasan; dodajte jednolinirani komentar s obrazloženjem, bez logiranja (logiranje na svakom zahtjevu je
  buka koju ova konvencija izbjegava).

  ```ts
  } catch {} // zatvaranje već zatvorenog controllera nakon prekida veze s klijentom je očekivano
  ```

- **Treba logirati (vanjski/kod koji daje pozivatelj, ili gutanje mijenja kontrolni tok)** — zadržite
  catch (nikada ne dopustite da prekine stream) ali emitirajte kontekstualni `console.debug`/`warn` kako bi
  neuspjeh bio otkriven.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Pogledajte `open-sse/utils/stream.ts` i `open-sse/utils/streamHandler.ts` za primijenjene primjere.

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

## Dodavanje Novog Pružatelja Usluge

### Korak 1: Registracija Konstanti Pružatelja

Dodajte u `src/shared/constants/providers.ts` — Zod-validacija se izvodi pri učitavanju modula.

### Korak 2: Dodavanje Izvršitelja (ako je potrebna prilagođena logika)

Stvorite izvršitelja u `open-sse/executors/your-provider.ts` nasljeđivanjem baznog izvršitelja.

### Korak 3: Dodavanje Prevoditelja (ako format nije OpenAI)

Stvorite prevoditelje zahtjeva/odgovora u `open-sse/translator/`.

### Korak 4: Dodavanje OAuth Konfiguracije (ako se temelji na OAuth-u)

Dodajte OAuth vjerodajnice u `src/lib/oauth/constants/oauth.ts` i uslugu u `src/lib/oauth/services/`.

Ako uzvodni pružatelj usluge distribuira javni OAuth `client_id`/tajnu ili Firebase Web API ključ unutar svog javnog CLI-ja / bundle-a za preglednik, **nemojte** ga ugraditi kao string literal. Koristite `resolvePublicCred()` iz `open-sse/utils/publicCreds.ts` i dodajte maskirani unos bajtova u `EMBEDDED_DEFAULTS`. Cjelokupni obavezni tijek rada dokumentiran je u [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Unutar handlera/izvršitelja, poruke o pogreškama koje dospijevaju do klijenta moraju proći kroz `buildErrorBody()` / `sanitizeErrorMessage()` iz `open-sse/utils/error.ts` — nikada ne stavljajte sirovi `err.stack` ili `err.message` u tijelo odgovora (Response body). Pogledajte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Korak 5: Registracija Modela

Dodajte definicije modela u `open-sse/config/providerRegistry.ts`.

### Korak 6: Dodavanje Testova

Napišite jedinične testove u `tests/unit/` koji pokrivaju minimalno:

- Registraciju pružatelja usluge
- Prevođenje zahtjeva/odgovora
- Rukovanje pogreškama

---

## Ispravite besplatni plan u 10 minuta

1. Otvorite službenu stranicu pružatelja usluga. Kopirajte rečenicu ili JSON polje koje prikazuje promjenu.
2. Pronađite redak u `open-sse/config/freeModelCatalog.data.ts`. Ažurirajte `monthlyTokens`, `freeType` ili IDs prema potrebi. Ažurirajte `// evidence:` komentar sa URL, datumom i citatom. Postavite `FREE_CATALOG_CURATED_AT` na datum kada ste provjerili izvor.
3. Za redak koji još uvijek daje slobodan pristup, pokrenite pomoćnik s ažuriranim pružateljem i modelom IDs i službenim izvorom URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Dodajte JSON nizu `evidence` u `config/quality/free-catalog-evidence.json`, zamjenjujući svaki unos za taj red. Ispunite svaki `TODO` izvornim izvatkom ako je potrebno, sažetkom, ograničenjima i vašim imenom ili GitHub oznakom. Uklonite stari ključ retka iz `debt` ako postoji. Uklonite stare zapise za model IDs koji su uklonjeni, preimenovani ili označeni `discontinued`.

4. U istom PR ažurirajte probu pružatelja usluga u `scripts/quality/catalog-drift/manifest.json`. Ažurirajte očekivanu frazu ili JSON tvrdnju, `excerpt.sha256_16` i `backs` prema potrebi. Dodajte sondu ako je pružatelj nema. Koristite javni GET za stranicu ili API na vlastitoj domeni pružatelja usluga. Ako je današnji izvor u suprotnosti s katalogom i popravak mora čekati, nemojte mijenjati `backs` da biste ga sakrili. Recite to u broju i u opisu PR. Ako sonda i dalje otkriva istu promjenu nakon što je problem zatvoren kao dovršen, detektor komentira da sonda i dalje vidi staru osnovnu liniju.
5. Pokrenite obje provjere.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Otvorite PR i dodajte `Closes #<issue>` u njegov opis.

[Prijavite promjenu besplatnog plana](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kada je omogućeno pisanje problema, dnevni detektor otvara `catalog-drift` probleme koje svatko može pokupiti.

---

## Kontrolni popis za Pull Request

- [ ] Testovi prolaze (`npm test`)
- [ ] Linting prolazi (`npm run lint`)
- [ ] Izgradnja je uspješna (`npm run build`)
- [ ] Dodani su TypeScript tipovi za nove javne funkcije i sučelja
- [ ] Nema tvrdo kodiranih tajni ni pričuvnih vrijednosti
- [ ] Javne vjerodajnice uzvodnih sustava ugrađene su putem `resolvePublicCred()` (pogledajte [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), nikada kao literali
- [ ] Odgovori o pogreškama prolaze kroz `buildErrorBody()` / `sanitizeErrorMessage()` — nema neobrađenih tragova stoga u tijelima odgovora (pogledajte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Naredbe ljuske (`exec` / `spawn`) prosljeđuju vrijednosti tijekom izvođenja putem `env`, a ne interpolacijom niza
- [ ] Svi su ulazni podaci validirani Zod shemama
- [ ] **Fragment** dnevnika promjena dodan je u `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` za promjene vidljive korisnicima (pogledajte [`changelog.d/README.md`](../../../changelog.d/README.md)) — **nemojte** izravno uređivati `CHANGELOG.md`; fragmenti se objedinjuju pri objavi izdanja i nikada ne uzrokuju sukobe među PR-ovima
- [ ] Dokumentacija je ažurirana (ako je primjenjivo)
- [ ] Nisu otvorena nova upozorenja alata CodeQL / Secret-Scanning ili je svako odbačeno uz tehničko obrazloženje koje upućuje na relevantni dokument u `docs/security/`
- [ ] Rute koje pokreću podređene procese (`/api/mcp/`, `/api/cli-tools/runtime/`) klasificirane su kao `isLocalOnlyPath()` u `src/server/authz/routeGuard.ts` — pogledajte [Strogo pravilo #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Nema AI/bot najavnih redaka `Co-authored-by` u porukama predaje (Strogo pravilo #16) — ljudskim suradnicima čiji se rad ponovno koristi odaje se priznanje standardnim najavnim redcima `Co-authored-by: Name <email>`

---

## Objavljivanje

Objavama se upravlja putem tijeka rada `/generate-release`. Kada se stvori novo GitHub izdanje, paket se **automatski objavljuje na npm** putem GitHub Actions.

Za VPS deploy, koristite `npm run build:release` (ne `npm run build`) — izvodi čisto
ponovno izgradnju, sastavlja paket u `dist/` i zapisuje sentinel datoteku `dist/BUILD_SHA`.
Zatim koristite vještine `/deploy-vps-*-cc` koje rsync-aju `dist/` u udaljeni direktorij `app/`.

---

## Dobivanje pomoći

- **Arhitektura** : Vidi [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referenca** : Vidi [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Sigurnosni dokumenti** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Operativni dokumenti** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemi** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
