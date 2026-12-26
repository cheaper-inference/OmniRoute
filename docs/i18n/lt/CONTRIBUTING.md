# Contributing to OmniRoute (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Dėkojame, kad domitės galimybe prisidėti! Šiame vadove rasite viską, ko reikia norint pradėti.

Oficiali darbo eiga, taikoma kiekvienam pakeitimui, aprašyta
[Indėlio auksiniame kelyje](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Jame tiekėjų, maršruto parinkimo,
UI/UX, i18n, CLI, duomenų bazės ir kūrimo / diegimo pakeitimai susiejami su jų sutartimis, tiksliniais testais, CI
aprėptimi ir suderinimo veiksmais.

---

## Kūrimo sąranka

### Būtinos sąlygos

- **Node.js** `>=22.22.2 <23` arba `>=24.0.0 <27` (rekomenduojama: 24 LTS)
- **npm** 10 +

> **Windows su 24 mazgu:** naudokite dabartinį 24 LTS pataisos leidimą (bent 24.20.0). Ankstesni leidimai gali nutrūkti po sėkmingų bandymų, kai `--test-force-exit` uždaro procesą. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) sprendžia šią vykdymo laiko gedimą; palikite įjungtus bandymo teiginius ir bėgiko išėjimo patikras.

- **Git**

### Klonuoti ir įdiegti

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Diegimui naudokite kasą su savo priklausomybės medžiu. Kad atitiktumėte CI npm versiją, naudokite [config/ci/toolchain.json](../../../config/ci/toolchain.json) esantį kaištį.

`setup:dev` paruošia užrakintą Bun vykdomąjį failą, patikrina įdiegtas vietines vykdymo vietas, sinchronizuoja `.env` ir įdiegia Husky kabliukus. Prieš paleisdami integravimo rinkinį vietoje, paruoškite vykdomąjį failą OpenCode.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Aplinkos kintamieji

Paleiskite `npm run env:sync`, kad sukurtumėte `.env` iš šablono arba pridėtumėte trūkstamus įrašus. Jis generuoja mašinos ID druską naujai aplinkai ir išsaugo esamas vertybes. Serveris pateikia JWT ir API raktų paslaptis pirmą kartą paleidžiant.

Pagrindiniai plėtros kintamieji:

| Kintamasis             | Plėtros numatytoji vertė  | Aprašymas                                                                                                                                           |
| ---------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                   | Serverio prievadas                                                                                                                                  |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`  | Bazinė URL priekinei daliai                                                                                                                         |
| `JWT_SECRET`           | (sugeneruota paleidžiant) | JWT pasirašymo paslaptis                                                                                                                            |
| `INITIAL_PASSWORD`     | _(nustatyta)_             | Neprivalomas pirmojo įkrovos slaptažodis; palikite nenustatytą prisijungimo vedliui (vienkartinis įkrovos atpažinimo raktas žurnaluose negrįžtamai) |
| `APP_LOG_LEVEL`        | `info`                    | Žurnalo žodiškumo lygis                                                                                                                             |

### Prietaisų skydelio nustatymai

Prietaisų skydelyje pateikiami funkcijų, kurias taip pat galima konfigūruoti naudojant aplinkos kintamuosius, UI perjungikliai:

| Vietos nustatymas     | Perjungti                 | Aprašymas                                |
| --------------------- | ------------------------- | ---------------------------------------- |
| Nustatymai → Advanced | Derinimo režimas          | Įgalinti derinimo užklausų žurnalus (UI) |
| Nustatymai → General  | Šoninės juostos matomumas | Show/hide šoninės juostos sekcijos       |

Šie nustatymai saugomi duomenų bazėje ir išlieka paleidžiant iš naujo, o nustačius nepaisydami env var numatytųjų parametrų.

### Bėgimas vietoje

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

Bendraautorio versija atlieka tik kompiliavimo patvirtinimą: ji nesurenka atskiro platinimo ir nekuria pasirenkamų savosios pakuotės išteklių. Naudokite įprastą gamybos versiją, kai reikia patvirtinti siunčiamą paketą.

### Sukurkite išvesties išdėstymą

| Katalogas | Turinys                                                                | Stebimi |
| --------- | ---------------------------------------------------------------------- | ------- |
| `src/`    | Programos šaltinis (TypeScript / TSX)                                  | Taip    |
| `.build/` | Tarpiniai — `next build` išvestis (gitignore, `distDir = .build/next`) | Nr      |
| `dist/`   | Siunčiamas — paketas, surinktas `assembleStandalone` (gitignoruotas)   | Nr      |

Nutiesiamas dujotiekis vienu praėjimu:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` papildomai pirmiausia išvalo abu katalogus ir įrašo `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kaip diegimo vientisumo kontrolinį.

`npm run build:contributor` naudoja tik backend kūrimo profilį. Kuriant jis laikinai išjungia prietaisų skydelio UI failus, išlaiko API maršrutų tvarkykles ir atkuria originalius failus po kūrimo. Naudokite `npm run build` pakeitimams, turintiems įtakos prietaisų skydeliui UI, arba visiškam leidimo patvirtinimui; bendraautorio profilis nepakeičia leidimo versijos.

> **VPS deploy pastaba:** nuotolinio vaizdo katalogas `/usr/lib/node_modules/omniroute/app/` nepakitęs. Diegimo įgūdžiai į jį sinchronizuoja `dist/` turinį. Perkeltas tik in-repo kūrimo išvesties kelias (`app/` → `dist/`).

Numatytasis URLs:

- **Prietaisų skydelis** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git darbo eiga

> ⚠️ **NIEKADA neįrašykite pakeitimų tiesiogiai į `main`.** Visada naudokite funkcionalumo šakas.
>
> **PR bazė:** pasirinkite aktyvią `release/vX.Y.Z` šaką (ne `main`). Išleidimo šakų ir
> išleidimo metu kuriamų žymų modelis aprašytas
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Sukurkite šaką nuo aktyvios leidimo šakos viršūnės (pavyzdys: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... atlikite pakeitimus ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Atidarykite Pull Request, kurio bazė = release/v3.8.49
```

### Šakų pavadinimai

| Priešdėlis  | Paskirtis                      |
| ----------- | ------------------------------ |
| `feat/`     | Naujos funkcijos               |
| `fix/`      | Klaidų taisymai                |
| `refactor/` | Kodo pertvarkymas              |
| `docs/`     | Dokumentacijos pakeitimai      |
| `test/`     | Testų papildymai ir pataisymai |
| `chore/`    | Įrankiai, CI, priklausomybės   |

### Įrašų pranešimai

Laikykitės [„Conventional Commits“](https://www.conventionalcommits.org/) standarto:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Sritys (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Vykdomi bandymai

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

Aprėpties pastabos:

- `npm run test:coverage` išvalo `coverage/` prieš paleisdamas `c8`. Jis matuoja pagrindinio įrenginio testavimo rinkinio šaltinio aprėptį, neįtraukia `tests/**` ir apima `open-sse/**`.
- Jo `--check-coverage` vėliavėlės užtikrina 60 % statements/lines/functions/branches. Tai yra absoliuti [`AGENTS.md`](../../../AGENTS.md) 9 griežtos taisyklės žemiausia riba, o ne juosta, kuri nusprendžia dėl traukimo prašymo.
- Blokavimo juosta yra aprėpties reketas: `coverage.*` metrika [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), vertinama pagal CI** Aprėptis** patikrinti. Skaitykite dabartines reikšmes iš to failo, o ne iš dokumento: leidimas jas sugriežtina naudojant `npm run quality:ratchet -- --update`. Važiuojant per 60 % grindų, reketas vis tiek gali sugesti.
- Įprastoje kūrimo mašinoje monolitinis `npm run test:coverage` gali nesibaigti. Visas rinkinys įrašo dešimtis gigabaitų neapdorotos V8 aprėpties, o `c8` visą tai sulanksto paleidimo pabaigoje. CI taip nepaleidžia. Kiekviena vieneto skeveldra sulenkia savo aprėptį, o aprėpties užduotis sujungia skeveldros rezultatus į vieną ataskaitą ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), skyriai „Vieno aprėptis: sujungta per skeveldrą“ ir „Aprėpties reketas veikia `test-coverage`“).
- Norėdami perskaityti rezultatą, kuris nusprendžia dėl ištraukimo užklausos, atidarykite jį** Aprėptis** patikrinti. Darbo suvestinėje pateikiama aprėpties ataskaita ir reketo rezultatas, o `coverage-report` artefakte yra `coverage-summary.json` ir `coverage-report.md`. Darbas vykdomas tik tada, kai paleidžiama ir praėjo kiekviena vieneto šukė. Ištraukimo užklausos juodraštyje, ištraukimo užklausoje CI klasifikuojamas kaip be kodo pakeitimų arba po raudonos skeveldros,** Aprėptis** rodomi kaip praleisti, be santraukos ar artefakto. Dėl ne juodraščio ištraukimo užklausos, kuri pakeičia kodą ir buvo atidaryta iš šios saugyklos filialo,**PR aprėpties komentaras** darbas paskelbia ataskaitą kaip komentarą. Kai aprėptis nebuvo paleista, komentare sakoma, kad aprėpties artefaktas nebuvo pasiekiamas.
- Jei PR pakeičia gamybos kodą `src/`, `open-sse/`, `electron/` arba `bin/`, jis turi pridėti arba atnaujinti automatinius testus tame pačiame PR
- `npm run coverage:report` spausdina išsamią ataskaitą po failo iš naujausios aprėpties paleidimo
- `npm run test:coverage:legacy` išsaugo senesnę metriką istoriniam palyginimui
- Žr. `docs/ops/COVERAGE_PLAN.md` laipsniško aprėpties tobulinimo planą

### Ištraukimo užklausos reikalavimai

Prieš atidarydami PR, naudokite [indėlio auksinį kelią,](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) kad paleistumėte sufokusuotą ciklą tam, ką pakeitėte. Už visą vienetų rinkinį (suskaldytas CI, žr. [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, aprėpties grindys ir reketas (žr. „Aprėpties pastabos“ aukščiau) ir gamybos versijos yra CI atsakomybė — jų vykdymas vietoje neprideda jokio signalo, kurio PR patikrinimai dar neduos, o mažesniuose įrenginiuose jis gali prisotinti pagrindinį #8084:

- Paleiskite bandomuosius failus, apimančius jūsų pakeitimą: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Paleisti `npm run lint`
- Įtraukite arba atnaujinkite automatinius testus į tą patį PR, kai pasikeičia gamybos kodas
- `node:test` failuose kiekvieną aukščiausio lygio `await` (pvz., `await import(...)`) įdėkite prieš pirmąjį `test()` / `describe()`: po `--test-force-exit` testai, užregistruoti po jo, negali tyliai paleisti (#18045; vykdoma `npm run check:test-tla-order`)
- Pakeitus gamybos kodą įtraukite pakeistus arba pridėtus bandomuosius failus į PR aprašą
- Patikrinkite SonarQube rezultatą PR, kai projekto paslaptys sukonfigūruotos CI

Dabartinė bandymo būsena:** 122 vienetų testo failai** danga:

- Tiekėjo vertėjai ir formatų konvertavimas
- Greičio ribojimas, grandinės pertraukiklis ir atsparumas
- Semantinė talpykla, idempotencija, progreso sekimas
- Duomenų bazės operacijos ir schema (21 DB modulis)
- OAuth srautai ir autentifikavimas
- API galutinio taško patvirtinimas (Zod v4)
- MCP serverio įrankiai ir apimties vykdymas
- Atminties ir įgūdžių sistemos

---

## Kodo stilius

- **ESLint** — prieš patvirtindami pakeitimus paleiskite `npm run lint`
- **Prettier** — patvirtinant pakeitimus automatiškai formatuojama per `lint-staged` (2 tarpai, kabliataškiai, dvigubos kabutės, 100 simbolių eilutės plotis, es5 baigiamieji kableliai)
- **TypeScript** — visas `src/` kodas naudoja `.ts`/`.tsx`; `open-sse/` naudoja `.ts`/`.js`; dokumentuokite naudodami TSDoc (`@param`, `@returns`, `@throws`)
- **Jokio `eval()`** — ESLint užtikrina `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod validavimas** — visų API įvesčių validavimui naudokite Zod v4 schemas
- **Pavadinimai**: failai = camelCase/kebab-case, komponentai = PascalCase, konstantos = UPPER_SNAKE

### Klaidų apdorojimas / tušti catch blokai

Niekada nepalikite `catch` be paaiškinimo. Priskirkite jį vienai iš dviejų kategorijų (taip praktiškai
įgyvendinama griežta taisyklė „SSE srautuose niekada tyliai nepraleisti klaidų“):

- **Tyčinis (mūsų pačių neprivalomas valymas / telemetrija)** — gedimas čia yra tikėtinas ir
  nekenksmingas; pridėkite vienos eilutės paaiškinamąjį komentarą, bet neregistruokite žurnale (registravimas
  kiekvienai užklausai sukeltų triukšmą, kurio šiuo susitarimu siekiama išvengti).

  ```ts
  } catch {} // po kliento atsijungimo tikėtina, kad bus uždaromas jau uždarytas valdiklis
  ```

- **Reikėtų registruoti žurnale (išorinis / kvietėjo pateiktas kodas arba klaidos praleidimas pakeičia valdymo eigą)** — palikite
  catch bloką (niekada neleiskite jam nutraukti srauto), bet pateikite kontekstinį `console.debug`/`warn`, kad
  gedimą būtų galima aptikti.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback klaida:", e);
  }
  ```

Pritaikymo pavyzdžių rasite `open-sse/utils/stream.ts` ir `open-sse/utils/streamHandler.ts`.

---

## Projekto struktūra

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

## Naujo teikėjo pridėjimas

### 1 veiksmas: užregistruokite teikėjo konstantas

Pridėkite jas į `src/shared/constants/providers.ts` — įkeliant modulį jos patikrinamos naudojant Zod.

### 2 veiksmas: pridėkite vykdyklę (jei reikalinga pasirinktinė logika)

Sukurkite vykdyklę faile `open-sse/executors/your-provider.ts`, išplėsdami bazinę vykdyklę.

### 3 veiksmas: pridėkite transformatorių (jei naudojamas ne OpenAI formatas)

Sukurkite užklausų ir atsakymų transformatorius kataloge `open-sse/translator/`.

### 4 veiksmas: pridėkite OAuth konfigūraciją (jei naudojamas OAuth)

Pridėkite OAuth prisijungimo duomenis faile `src/lib/oauth/constants/oauth.ts`, o paslaugą — kataloge `src/lib/oauth/services/`.

Jei pirminis teikėjas platina viešą OAuth `client_id` / paslaptį arba Firebase Web API raktą savo viešame CLI / naršyklės pakete, **neįterpkite** jo kaip eilutės literalo. Naudokite `resolvePublicCred()` iš `open-sse/utils/publicCreds.ts` ir pridėkite užmaskuotų baitų įrašą į `EMBEDDED_DEFAULTS`. Visa privaloma darbo eiga aprašyta dokumente [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Apdorojimo funkcijose / vykdyklėse klientą pasiekiantys klaidų pranešimai turi būti apdorojami naudojant `buildErrorBody()` / `sanitizeErrorMessage()` iš `open-sse/utils/error.ts` — niekada nedėkite neapdoroto `err.stack` ar `err.message` į Response turinį. Žr. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### 5 veiksmas: užregistruokite modelius

Pridėkite modelių aprašus faile `open-sse/config/providerRegistry.ts`.

### 6 veiksmas: pridėkite testus

Parašykite vienetinius testus kataloge `tests/unit/`, kurie apimtų bent:

- Teikėjo registravimą
- Užklausų / atsakymų transformavimą
- Klaidų tvarkymą

---

## Pataisykite nemokamą planą per 10 minučių

1. Atidarykite oficialų teikėjo puslapį. Nukopijuokite sakinį arba JSON lauką, kuriame rodomas pakeitimas.
2. Raskite `open-sse/config/freeModelCatalog.data.ts` eilutę. Jei reikia, atnaujinkite `monthlyTokens`, `freeType` arba IDs. Atnaujinkite `// evidence:` komentarą naudodami URL, datą ir citatą. Nustatykite `FREE_CATALOG_CURATED_AT` į datą, kai patikrinote šaltinį.
3. Eilutei, kuri vis dar suteikia nemokamą prieigą, paleiskite pagalbinę priemonę naudodami atnaujintą teikėją ir modelį IDs bei oficialų šaltinį URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Pridėkite JSON prie `evidence` masyvo `config/quality/free-catalog-evidence.json`, pakeisdami bet kurį tos eilutės įrašą. Užpildykite kiekvieną `TODO` šaltinio ištrauka, jei prašoma, santrauka, apribojimais ir savo vardu arba GitHub rankena. Pašalinkite seną eilutės raktą iš `debt` jei yra. Pašalinkite pasenusius modelio IDs įrašus, kurie buvo pašalinti, pervardyti arba pažymėti `discontinued`.

4. Tame pačiame PR atnaujinkite teikėjo zondą `scripts/quality/catalog-drift/manifest.json`. Atnaujinkite numatomą frazę arba JSON tvirtinimą, `excerpt.sha256_16` ir `backs`, jei taikoma. Pridėkite zondą, jei teikėjas jo neturi. Naudokite viešą GET puslapiui arba API teikėjo domene. Jei šiandieninis šaltinis prieštarauja katalogui ir pataisymas turi palaukti, nekeiskite `backs` kad jį paslėptumėte. Pasakykite tai numeryje ir PR aprašyme. Jei zondas vis tiek aptinka tą patį pakeitimą, kai problema bus baigta, detektorius komentuoja, kad zondas vis dar mato seną bazinę liniją.
5. Atlikite abu patikrinimus.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Atidarykite PR ir pridėkite `Closes #<issue>` prie jo aprašymo.

[Praneškite apie nemokamo plano pakeitimą](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kai įjungtas problemų rašymas, kasdienis detektorius atveria `catalog-drift` problemas, kurias gali pastebėti bet kas.

---

## Ištraukite užklausų kontrolinį sąrašą

- [ ] Testai išlaikyti (`npm test`)
- [ ] Pūkavimo leidimai (`npm run lint`)
- [ ] Sukūrimas sėkmingas (`npm run build`)
- [ ] TypeScript tipai pridėti naujoms viešosioms funkcijoms ir sąsajoms
- [ ] Jokių užkoduotų paslapčių ar atsarginių verčių
- [ ] Viešieji kredencialai, įterpti per `resolvePublicCred()` (žr. [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), niekada kaip raidės
- [ ] Klaidų atsakymai nukreipiami per `buildErrorBody()` / `sanitizeErrorMessage()` — atsakymo elementuose nėra neapdorotų krūvos pėdsakų (žr. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Apvalkalo komandos (`exec` / `spawn`) perduoda vykdymo reikšmes per `env`, o ne per eilutės interpoliaciją
- [ ] Visi įėjimai patvirtinti naudojant Zod schemas
- [ ] Pakeitimų žurnalas** fragmentas** įtraukta į `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md`, kad būtų atlikti vartotojui skirti pakeitimai (žr. [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** ne** tiesiogiai redaguoti `CHANGELOG.md` ; fragmentai yra sujungiami išleidimo metu ir niekada neprieštarauja PRs
- [ ] Atnaujinta dokumentacija (jei taikoma)
- [ ] Nauji CodeQL / slapto nuskaitymo įspėjimai neatidaryti arba atmesti su techniniu pagrindimu, nurodant atitinkamą `docs/security/` dokumentą
- [ ] Maršrutai , kurie sukuria antrinius procesus (`/api/mcp/`, `/api/cli-tools/runtime/`) klasifikuojamus kaip `isLocalOnlyPath()` `src/server/authz/routeGuard.ts` — žr. [griežtą taisyklę #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Įsipareigojimo pranešimuose nėra AI/bot `Co-authored-by` priekabų (kieta taisyklė #16) — bendradarbiams, kurių darbas naudojamas pakartotinai, priskiriami standartiniai `Co-authored-by: Name <email>` anonsai

---

## Leidimų publikavimas

Leidimai valdomi naudojant `/generate-release` darbo eigą. Sukūrus naują GitHub leidimą, paketas per GitHub Actions **automatiškai publikuojamas npm**.

Diegimams VPS aplinkoje naudokite `npm run build:release` (ne `npm run build`) — ši komanda atlieka švarų
perkompiliavimą, suformuoja paketą kataloge `dist/` ir įrašo kontrolinį failą `dist/BUILD_SHA`.
Tada naudokite `/deploy-vps-*-cc` įgūdžius, kurie per rsync nukopijuoja `dist/` į nuotolinį katalogą `app/`.

---

## Pagalbos gavimas

- **Architektūra** : Žiūrėkite [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API nuoroda** : Žr. [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Saugumo dokumentai** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Operacijų dokumentai** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemos** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
