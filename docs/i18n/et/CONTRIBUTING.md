# Contributing to OmniRoute (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Täname huvi eest panustamise vastu! See juhend hõlmab kõike, mida alustamiseks vajate.

Ametliku muudatusepõhise töövoo jaoks alustage
[panustamise põhiteest](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). See seob teenusepakkuja, marsruutimise,
UI/UX-i, i18n-i, CLI, andmebaasi ning koostamise/juurutamise muudatused nende lepingute, suunatud testide, CI
katvuse ja vastavusse viimise sammudega.

---

## Arendusseadistus

### Eeldused

- **Node.js** `>=22.22.2 <23` või `>=24.0.0 <27` (soovitatav: 24 LTS)
- **npm** 10 +

> **Windows koos sõlmega 24:** kasutage praegust 24 LTS plaastri väljalaset (vähemalt 24.20.0). Varasemad väljaanded võivad pärast edukaid teste katkeda, kui `--test-force-exit` protsessi sulgeb. Node'i [Windows libuv parandus](https://github.com/nodejs/node/pull/61999) käsitleb seda käitusaegset krahhi; hoidke testiväited ja jooksja väljumise kontrollid lubatud.

- **Git**

### Klooni ja installi

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Kasutage installimiseks kassat, millel on oma sõltuvuspuu. CI npm-versiooni sobitamiseks kasutage nööpnõela [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` valmistab ette lukustatud Bun käivitatava faili, kontrollib installitud natiivseid käitusaegu, sünkroonib `.env` ja installib Husky konksud. Enne integratsioonikomplekti lokaalset käivitamist valmistage ette käivitatav fail OpenCode.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Keskkonnamuutujad

Käivitage `npm run env:sync`, et luua mallist `.env` või lisada puuduvad kirjed. See genereerib masinale ID soola uue keskkonna jaoks ja säilitab olemasolevad väärtused. Server annab JWT ja API võtmesaladused esimesel käivitamisel.

Peamised arendusmuutujad:

| Muutuv                 | Arenduse vaikeseade      | Kirjeldus                                                                                                                |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                  | Serveri port                                                                                                             |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Esiosa põhi URL                                                                                                          |
| `JWT_SECRET`           | (loodud käivitamisel)    | JWT allkirjastamise saladus                                                                                              |
| `INITIAL_PASSWORD`     | _(määramata)_            | Valikuline esmakäivituse parool; jätke liitumisviisardi jaoks määramata (ühekordne alglaadimisluba logides off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Logi paljusõnalisuse tase                                                                                                |

### Armatuurlaua sätted

Armatuurlaud pakub UI lüliteid funktsioonide jaoks, mida saab konfigureerida ka keskkonnamuutujate kaudu:

| Asukoha määramine | Lülita            | Kirjeldus                        |
| ----------------- | ----------------- | -------------------------------- |
| Seaded → Advanced | Silumisrežiim     | Luba silumistaotluste logid (UI) |
| Seaded → Üldine   | Külgriba nähtavus | Show/hide külgriba sektsioonid   |

Need sätted salvestatakse andmebaasi ja jäävad püsima ka taaskäivitamisel, alistades seadistamisel env var vaikeseaded.

### Kohalik jooksmine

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

Kaasautori järg teostab ainult kompileerimist: see ei koosta eraldiseisvat distributsiooni ega koosta valikulisi natiivseid pakendivarasid. Tarnitava komplekti kinnitamiseks kasutage tavalist tootmisjärku.

### Ehitage väljundi paigutus

| Kataloog  | Sisu                                                                            | Jälgitud |
| --------- | ------------------------------------------------------------------------------- | -------- |
| `src/`    | Rakenduse allikas (TypeScript / TSX)                                            | Jah      |
| `.build/` | Vahepealsed — `next build` väljund (gitignoositud, `distDir = .build/next`)     | Ei       |
| `dist/`   | Tarnitav — komplekt, mille on kokku pannud `assembleStandalone` (gitignoositud) | Ei       |

Ehitatav torujuhe on ühekordne:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

Lisaks puhastab `npm run build:release` esmalt mõlemad kataloogid ja kirjutab `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) juurutamise terviklikkuse valvurina.

`npm run build:contributor` kasutab ainult taustaprogrammi ehitusprofiili. See sulgeb ajutiselt armatuurlaua UI failid ehitamise ajal, säilitab API marsruudi töötlejad ja taastab pärast ehitamist algsed failid. Kasutage `npm run build` muudatuste jaoks, mis mõjutavad armatuurlauda UI või versiooni täielikuks kinnitamiseks; kaasautori profiil ei asenda versiooni järgu.

> **VPS juurutamise märkus:** kaugkujutise kataloog `/usr/lib/node_modules/omniroute/app/` on muutumatu. Juurutusoskused sünkroonivad sellesse `dist/` sisu. Teisaldatud on ainult reposisene ehituse väljundtee (`app/` → `dist/`).

Vaikimisi URLs:

- **Armatuurlaud** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Giti töövoog

> ⚠️ **ÄRA KUNAGI commiti otse harusse `main`.** Kasuta alati funktsionaalsusharusid.
>
> **PR-i baasharu:** sihi aktiivset haru `release/vX.Y.Z` (mitte `main`). Harupõhise väljalaske
> ja avaldamisel sildistamise mudelit kirjeldab
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Loo haru aktiivse väljalaske tipust (näide: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... tee muudatused ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Ava Pull Request, mille base = release/v3.8.49
```

### Harude nimetamine

| Prefiks     | Otstarve                     |
| ----------- | ---------------------------- |
| `feat/`     | Uued funktsioonid            |
| `fix/`      | Veaparandused                |
| `refactor/` | Koodi ümberstruktureerimine  |
| `docs/`     | Dokumentatsiooni muudatused  |
| `test/`     | Testide lisamised/parandused |
| `chore/`    | Tööriistad, CI, sõltuvused   |

### Commiti sõnumid

Järgi standardit [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Ulatused (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Testide jooksmine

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

Kattemärkmed:

- `npm run test:coverage` tühjendab `coverage/` enne `c8` käivitamist. See mõõdab põhiseadme testkomplekti allika katvust, ei sisalda `tests/**` ja sisaldab `open-sse/**`.
- Selle `--check-coverage` lipud jõustavad 60% statements/lines/functions/branches. See on [`AGENTS.md`](../../../AGENTS.md) kõva reegli 9 absoluutne alammäär, mitte riba, mis otsustab tõmbetaotluse.
- Blokeerimisriba on katvuse põrkmehhanism: `coverage.*` mõõdikud [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), mida hinnatakse CI** Katvus** kontrollida. Lugege praeguseid väärtusi sellest failist, mitte dokumendist: väljalase pingutab neid nupuga `npm run quality:ratchet -- --update`. Jooks, mis läbib 60% põrandat, võib põrkmehhanismi siiski ebaõnnestuda.
- Tavalisel arendusmasinal ei pruugi monoliitne `npm run test:coverage` lõppeda. Kogu komplekt kirjutab kümneid gigabaiteid töötlemata V8 katvust ja `c8` voldib selle töö lõpus kokku. CI seda nii ei käivita. Iga üksuse killu voldib oma katvuse ja Katvuse töö ühendab killu tulemused üheks aruandeks ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), jaotised "Ühiku katvus: ühendatud killu kohta" ja "Katvuse põrkratas töötab `test-coverage`").
- Tõmbetaotluse otsustava tulemuse lugemiseks avage see** Katvus** kontrollida. Töö kokkuvõte sisaldab katvuse aruannet ja põrkmehhanismi tulemust ning `coverage-report` artefakt sisaldab `coverage-summary.json` ja `coverage-report.md`. Töö töötab ainult siis, kui iga üksuse killu jooksis ja läbis. Tõmbetaotluse mustandi korral liigitab CI koodimuudatusteta või punase killu järel,** Katvus** kuvatakse vahelejäetuna, ilma kokkuvõtte või artefaktita. Mitte-mustandi tõmbetaotlusel, mis muudab koodi ja mis avati selle hoidla harust, on the**PR katvuse kommentaar** tööpostitab aruande kommentaarina. Kui katvus ei käivitunud, ütleb see kommentaar, et katvuse artefakt polnud saadaval.
- Kui PR muudab tootmiskoodi `src/`, `open-sse/`, `electron/` või `bin/`, peab see lisama või värskendama automaatteste samas PR
- `npm run coverage:report` prindib üksikasjaliku fail-failipõhise aruande viimasest levialast
- `npm run test:coverage:legacy` säilitab ajaloolise võrdluse jaoks vanema mõõdiku
- Katvuse järkjärgulise parandamise tegevuskava leiate saidilt `docs/ops/COVERAGE_PLAN.md`

### Tõmbetaotluse nõuded

Enne PR avamist kasutage [panuse kuldset rada](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), et käivitada fookustsükkel, mida muutsite. Täielik ühikukomplekt (killutatud CI, vt [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, katvuse põrand ja põrkmehhanism (vt ülalpool jaotist "Katvuse märkused") ning tootmisversioon on CI vastutusel. — nende kohapeal käitamine ei lisa signaali, mida PR -kontrollid teile juba ei anna, ja väiksematel masinatel võib see hosti küllastada: (#8084).

- Käivitage muudatust hõlmavad testfailid: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Jookse `npm run lint`
- Kaasake või värskendage automaatteste samasse PR, kui tootmiskood muutub
- Pange `node:test` failides kõik tipptasemel `await` (nt `await import(...)`) enne esimest `test()` / `describe()`: `--test-force-exit` all ei saa pärast seda registreeritud testid vaikselt kunagi käivitada (#18045; jõustab `npm run check:test-tla-order`)
- Tootmiskoodi muutmisel lisage muudetud või lisatud testfailid PR kirjeldusse
- Kontrollige SonarQube tulemust PR, kui projekti saladused on CI konfigureeritud

Testi praegune olek:** 122 ühikut testfaile** katab:

- Pakkuja tõlkijad ja vormingu teisendamine
- Kiiruse piiramine, kaitselüliti ja vastupidavus
- Semantiline vahemälu, idempotentsus, edenemise jälgimine
- Andmebaasi toimingud ja skeem (21 DB moodulit)
- OAuth vood ja autentimine
- API lõpp-punkti valideerimine (Zod v4)
- MCP serveri tööriistad ja ulatuse jõustamine
- Mälu ja oskuste süsteemid

---

## Koodistiil

- **ESLint** — Käivita `npm run lint` enne commitimist
- **Prettier** — Automaatselt vormindatud `lint-staged` abil commitimisel (2 tühikut, semikoolonid, kahekordsed jutumärgid, 100 märgi laius, es5 järgnevad komad)
- **TypeScript** — Kogu `src/` kood kasutab `.ts`/`.tsx`; `open-sse/` kasutab `.ts`/`.js`; dokumendi TSDoc-ga (`@param`, `@returns`, `@throws`)
- **Keelatud `eval()`** — ESLint rakendab `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod valideerimine** — Kasuta Zod v4 skeeme kõigi API sisendi valideerimiseks
- **Nimetamine**: Failid = camelCase/kebab-case, komponendid = PascalCase, konstantid = UPPER_SNAKE

### Vigade töötlemine / tühjad catch-blokid

Ära jäta `catch` kunagi selgitamata. Klasifitseeri see kahe kategooriasse (operationaliseerib kange reegli "mitte kunagi vaikselt loe SSE voogudes vigu"):

- **Intentsionaalne (oma parima püüdluse puhastus/telemeetria)** — ebaõnnestumine siin on oodatud ja
  kahjutus; lisa ühe rea põhjendav kommentaar, logimata (iga päringu logimine on see müra, mida see konventsioon vältib).

  ```ts
  } catch {} // juba suletud kontrolleri sulgemine kliendi discconnecti järel on oodatud
  ```

- **Peab logima (väline/hüvitaja kood, või niitamine muudab kontrollivoolu)** — hoia
  catch (kunagi lase see voogu murda) aga emiteeri kontekstuaalne `console.debug`/`warn`, et
  ebaõnnestumine on avastatav.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Vaata `open-sse/utils/stream.ts` ja `open-sse/utils/streamHandler.ts` rakendatud näidete jaoks.

---

## Projekti struktuur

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

## Uue tarnija lisamine

### 1. samm: Registreeri tarnija konstandid

Lisa `src/shared/constants/providers.ts` — Zod-valideeritud moduli laadimisel.

### 2. samm: Lisa käivitaja (kui on vaja kohandatud loogikat)

Loo käivitaja `open-sse/executors/your-provider.ts`, laiendades baaskäivitajat.

### 3. samm: Lisa tõlkija (kui formaat pole OpenAI)

Loo päringu/vastuse tõlkijad `open-sse/translator/` kataloogi.

### 4. samm: Lisa OAuth konfiguratsioon (kui põhineb OAuth-il)

Lisa OAuth volikirjad `src/lib/oauth/constants/oauth.ts` ja teenus `src/lib/oauth/services/` kataloogi.

Kui ülemine tarnija levitab avalikku OAuth kliendi_id/secret või Firebase Web API võtit oma avalikus CLI / brauseri paketis, **ära** pea seda sõna-sõnalt stringina. Kasuta `resolvePublicCred()` funktsiooni `open-sse/utils/publicCreds.ts` failist ja lis maskeeritud baitide kiri `EMBEDDED_DEFAULTS` massiivi. Täielik kohustuslik töövoog on dokumenteeritud [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) dokumendis.

Käitlejate/käivitajate sees peavad kliendini jõudvad veateated läbima `buildErrorBody()` / `sanitizeErrorMessage()` funktsioonid `open-sse/utils/error.ts` failist — ära pane kunagi tooret `err.stack` või `err.message` Response kehasse. Vaata [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) dokumenti.

### 5. samm: Registreeri mudelid

Lisa määratlused `open-sse/config/providerRegistry.ts` failis.

### 6. samm: Lisa testid

Kirjuta üksiktestid `tests/unit/` kataloogi, kattes vähemalt:

- Tarnija registreerimine
- Päringu/vastuse tõlkimine
- Vigade käsitlemine

---

## Parandage tasuta pakett 10 minutiga

1. Avage teenusepakkuja ametlik leht. Kopeerige muudatust näitav lause või JSON väli.
2. Leidke `open-sse/config/freeModelCatalog.data.ts` rida. Vajadusel värskendage `monthlyTokens`, `freeType` või IDs. Värskendage `// evidence:` kommentaari URL, kuupäeva ja tsitaadiga. Määrake `FREE_CATALOG_CURATED_AT` allika kontrollimise kuupäevaks.
3. Rea jaoks, mis annab endiselt tasuta juurdepääsu, käivitage abimees koos värskendatud pakkuja ja mudeliga IDs ning ametliku allikaga URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Lisage JSON `evidence` massiivi `config/quality/free-catalog-evidence.json`, asendades selle rea kõik kirjed. Soovi korral täitke iga `TODO` allika väljavõtte, kokkuvõtte, piirangute ja oma nime või GitHub käepidemega. Eemaldage rea vana võti `debt`, kui see on olemas. Eemaldage mudeli IDs aegunud kirjed, mis eemaldati, nimetati ümber või märgiti `discontinued`.

4. Värskendage samas PR teenusepakkuja sondi `scripts/quality/catalog-drift/manifest.json`. Värskendage eeldatavat fraasi või JSON väidet, `excerpt.sha256_16` ja `backs` vastavalt vajadusele. Lisage sond, kui pakkujal seda pole. Kasutage teenusepakkuja enda domeeni lehe avalikku GET või API. Kui tänane allikas on kataloogiga vastuolus ja parandus peab ootama, ärge muutke selle peitmiseks `backs` d. Öelge see väljaandes ja PR kirjelduses. Kui sond tuvastab pärast probleemi lõpetamist endiselt sama muutust, kommenteerib detektor, et sond näeb endiselt vana lähtejoont.
5. Käivitage mõlemad kontrollid.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Avage PR ja lisage selle kirjeldusse `Closes #<issue>`.

[Teatage tasuta paketi muudatusest](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kui probleemide kirjutamine on lubatud, avab igapäevane detektor `catalog-drift` probleeme, mida igaüks saab tuvastada.

---

## Tõmmake päringu kontrollnimekiri

- [ ] Testid läbisid (`npm test`)
- [ ] Linting passid (`npm run lint`)
- [ ] Ehitamine õnnestub (`npm run build`)
- [ ] TypeScript tüübid on lisatud uute avalike funktsioonide ja liideste jaoks
- [ ] Ei mingeid kodeeritud saladusi ega varuväärtusi
- [ ] `resolvePublicCred()` kaudu manustatud avalikud ülesvoolu mandaadid (vt [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), mitte kunagi literaalidena
- [ ] Vea vastused suunatakse läbi `buildErrorBody()` / `sanitizeErrorMessage()` — vastuse kehades pole töötlemata pinu jälgi (vt [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Shellikäsud (`exec` / `spawn`) edastavad käitusaja väärtused `env`, mitte stringi interpolatsiooni kaudu
- [ ] Kõik sisendid on kinnitatud Zod skeemidega
- [ ] Muudatuste logi** fragment** lisatud `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` alla kasutajale suunatud muudatuste jaoks (vt [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** mitte** muuda `CHANGELOG.md` otse; fragmendid koondatakse vabastamise ajal ja need ei ole kunagi vastuolus PRs vahel
- [ ] Dokumentatsiooni uuendatud (kui see on kohaldatav)
- [ ] Ühtegi uut CodeQL / salajase skannimise märguannet ei avatud või neist ei loobutud tehnilise põhjendusega, mis viitab asjakohasele `docs/security/` dokile
- [ ] Marsruudid , mis tekitavad alamprotsesse (`/api/mcp/`, `/api/cli-tools/runtime/`) klassifitseeritud `isLocalOnlyPath()` `src/server/authz/routeGuard.ts` — vt [kõva reeglit #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Kinnitussõnumites pole AI/bot `Co-authored-by` treilereid (Hard Rule #16) — kaastöötajaid, kelle tööd taaskasutatakse, tunnustatakse standardsete `Co-authored-by: Name <email>` treileritega

---

## Avaldamine

Avaldusi haldab töövoog `/generate-release`. Kui luuakse uus GitHub Release, avaldatakse pakett **automaatselt npm-i** GitHub Actions'i kaudu.

VPS desployimiseks kasuta käsku `npm run build:release` (mitte `npm run build`) — see teostab puhta
taastöötluse, koondab kimpude kokku kausta `dist/` ja kirjutab lähtefaili `dist/BUILD_SHA`.
Seejärel kasuta töövooge `/deploy-vps-*-cc`, mis kasutavad rsync-i `dist/` edastamiseks kaugserveri kataloogi `app/`.

---

## Abi saamine

- **Arhitektuur** : Vt [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API viide** : Vt [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Turvadokumendid** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Opsi dokumendid** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Probleemid** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
