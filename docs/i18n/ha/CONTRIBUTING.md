# Contributing to OmniRoute (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Na gode da sha’awarku ta ba da gudummawa! Wannan jagorar ta ƙunshi duk abin da kuke buƙata domin farawa.

Don tsarin aiki na hukuma na kowane canji, ku fara da
[Hanyar Zinariya ta Ba da Gudummawa](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Tana danganta sauye-sauyen mai samarwa, tsarin turawa,
UI/UX, i18n, CLI, ma’ajiyar bayanai, da ginawa/turawa zuwa kwangilolinsu, gwaje-gwajen da aka mayar da hankali a kansu, ɗaukar nauyin CI,
da matakan daidaitawa.

---

## Saitin Ci gaba

### Abubuwan da ake bukata

- **Node.js** `>=22.22.2 <23`, ko `>=24.0.0 <27` (an shawarta: 24 LTS)
- **npm** 10 +

> **Windows tare da Node 24:** yi amfani da sakin facin 24 LTS na yanzu (akalla 24.20.0). Tun da farko za a iya zubar da ciki bayan gwaje-gwaje masu nasara lokacin da `--test-force-exit` ya rufe aikin. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) yana magance wannan karon lokacin gudu; ci gaba da tabbatar da gwajin gwajin da tabbatar da fitowar mai gudu.

- **Git**

### Clone & Shigar

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Yi amfani da wurin biya tare da bishiyar dogaronta don shigarwa. Don daidaita sigar npm na CI, yi amfani da fil a cikin [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` tana shirya Bun ɗin da aka kulle, yana tabbatar da shigar lokacin aiki na asali, yana daidaita `.env`, kuma yana shigar da hooks Husky. Shirya OpenCode mai aiwatarwa kafin gudanar da ɗakin haɗin kai a cikin gida.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Canje-canjen Muhalli

Gudun `npm run env:sync` don ƙirƙirar `.env` daga samfuri ko ƙara abubuwan da suka ɓace. Yana haifar da na'urar ID gishiri don sabon yanayi kuma yana adana dabi'un da ke akwai. Sabar tana tanadar da maɓalli na JWT da API a farkon farawa.

Mabuɗin maɓalli don haɓakawa:

| Mai canzawa            | Default na ci gaba       | Bayani                                                                                                                     |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | tashar jiragen ruwa                                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Tushen URL don gaba                                                                                                        |
| `JWT_SECRET`           | (an ƙirƙira a farawa)    | JWT sa hannu                                                                                                               |
| `INITIAL_PASSWORD`     | _(Ba a saita ba)_        | Kalmar wucewa ta farko ta zaɓi; bar unset ga mayen hawan jirgi (alamar bootstrap na lokaci ɗaya a cikin logs off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Shiga matakin magana                                                                                                       |

### Saitunan Dashboard

Dashboard ɗin yana ba da jujjuyawar UI don fasalulluka waɗanda kuma za'a iya saita su ta masu canjin yanayi:

| Saitin Wuri           | Juyawa                | Bayani                                    |
| --------------------- | --------------------- | ----------------------------------------- |
| Saitunan → Na ci gaba | Yanayin gyara kuskure | Kunna rajistan ayyukan gyara kuskure (UI) |
| Saituna → Gabaɗaya    | Ganuwa na gefen gefe  | sassan labarun Show/hide                  |

Ana adana waɗannan saituna a cikin ma'ajin bayanai kuma suna dagewa cikin sake farawa, suna ƙetare kurakuran env var lokacin da aka saita.

### Gudun Gida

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

Gina mai ba da gudummawa yana aiwatar da ingantaccen tattarawa-kawai: baya haɗa rarraba kai tsaye ko gina kadarorin marufi na asali na zaɓi. Yi amfani da ginin samarwa na yau da kullun lokacin da kuke buƙatar tabbatar da tarin jigilar kaya.

### Gina Fitar da Fitowa

| Jagora    | Abubuwan da ke ciki                                                       | Ana bin sawu |
| --------- | ------------------------------------------------------------------------- | ------------ |
| `src/`    | Tushen aikace-aikacen (TypeScript / TSX)                                  | Ee           |
| `.build/` | Matsakaicin fitarwar — `next build` (gitignored, `distDir = .build/next`) | A'a          |
| `dist/`   | Bundle — mai jigilar kaya wanda `assembleStandalone` ya tara (gitignored) | A'a          |

Gina bututun wucewa guda ɗaya ne:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` kuma yana wanke kundayen adireshi biyu da farko kuma ya rubuta `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) azaman aika saƙon gaskiya.

`npm run build:contributor` yana amfani da bayanan ginin baya-kawai. Yana toshe fayilolin UI dashboard na ɗan lokaci yayin gini, yana riƙe masu sarrafa hanyar API, kuma yana maido da ainihin fayilolin bayan ginin. Yi amfani da `npm run build` don canje-canjen da suka shafi dashboard UI ko don cikakken ingantaccen fitarwa; bayanin mai ba da gudummawa ba shine maye gurbin ginin sakin ba.

> **VPS deploy note:** `/usr/lib/node_modules/omniroute/app/` na hoton nesa ba ya canzawa. Ƙwarewar ƙaddamar da abubuwan da ke cikin `dist/` a ciki. Hanyar fitarwar in-repo kawai ta motsa (`app/` → `dist/`).

Default URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Tsarin Aikin Git

> ⚠️ **KADA KA TAƁA yin commit kai tsaye zuwa `main`.** Koyaushe yi amfani da rassan fasali.
>
> **Tushen PR:** saita reshen `release/vX.Y.Z` da ke aiki a matsayin manufa (ba `main` ba). Duba
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) don tsarin
> sakin-kowane-reshe + sanya-tag-lokacin-fitarwa.

```bash
# Ƙirƙiri reshe daga ƙarshen reshen sakin da ke aiki (misali: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... yi canje-canje ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Buɗe Pull Request tare da base = release/v3.8.49
```

### Sanya Sunan Reshe

| Prefix      | Manufa                   |
| ----------- | ------------------------ |
| `feat/`     | Sabbin fasaloli          |
| `fix/`      | Gyaran kurakurai         |
| `refactor/` | Sake tsara lamba         |
| `docs/`     | Canje-canjen takardu     |
| `test/`     | Ƙarin/gyaran gwaje-gwaje |
| `chore/`    | Kayan aiki, CI, dogarori |

### Saƙonnin Commit

Bi [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: ƙara circuit breaker don kiran masu samarwa
fix: warware matsalar gefen tabbatar da sirrin JWT
docs: sabunta SECURITY.md da kariyar PII
test: ƙara gwaje-gwajen raka'a na observability
refactor(db): haɗa jadawalan iyakance ƙima
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Gwajin Gudu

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

Bayanan kula:

- `npm run test:coverage` yana share `coverage/` kafin ya gudana `c8`. Yana auna ɗaukar hoto don babban rukunin gwajin naúrar, ban da `tests/**`, kuma ya haɗa da `open-sse/**`.
- Tutocinta na `--check-coverage` suna tilasta 60% statements/lines/functions/branches. Wannan shine cikakken bene na Hard Rule 9 a cikin [`AGENTS.md`](../../../AGENTS.md), ba sandar da ke yanke shawarar jan buƙatun ba.
- Wurin toshewa shine ratchet ɗaukar hoto: ma'aunin `coverage.*` a cikin [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), wanda CI yayi hukunci** Rufewa** duba. Karanta ƙimar halin yanzu daga waccan fayil ɗin, ba daga doc ba: sakin yana ƙarfafa su da `npm run quality:ratchet -- --update`. Gudun da ya wuce bene 60% na iya gazawa.
- A kan na'ura mai haɓakawa na yau da kullun `npm run test:coverage` ɗaya ɗaya bazai ƙare ba. Gabaɗayan rukunin yana rubuta dubun gigabytes na ɗanyen ɗaukar hoto na V8, kuma `c8` yana ninka duka a ƙarshen gudu. CI baya tafiyar da ita haka. Kowane naúrar shard na ninka ɗaukar hoto, kuma aikin ɗaukar hoto yana haɗa sakamakon shard zuwa rahoto ɗaya ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sassan "Unit ɗaukar hoto: merged per shard" da "The ɗaukar hoto ratchet gudanar a `test-coverage`").
- Don karanta sakamakon da ya yanke shawarar buƙatun ja, buɗe shi** Rufewa** duba. Takaitaccen aikin yana ɗaukar rahoton ɗaukar hoto da sakamakon ratchet, kuma kayan aikin `coverage-report` yana riƙe da `coverage-summary.json` da `coverage-report.md`. Aikin yana gudana ne kawai lokacin da kowace naúrar shard ta gudu kuma ta wuce. A kan daftarin buƙatun, akan buƙatun ja, CI yana ƙira da cewa ba shi da canjin lambar, ko kuma bayan jajayen shard,** Rufewa** yana nunawa kamar yadda aka tsallake, ba tare da taƙaice ko kayan tarihi ba. A kan buƙatun ja da ba daftarin aiki ba wanda ya canza lamba kuma an buɗe shi daga reshe na wannan ma'ajiyar, da**PR Coverage Comment** aiki yana aika rahoton azaman sharhi. Lokacin da ɗaukar hoto bai gudana ba, wannan sharhin ya ce ba a samu kayan aikin ɗaukar hoto ba.
- Idan PR ya canza lambar samarwa a cikin `src/`, `open-sse/`, `electron/`, ko `bin/`, dole ne ya ƙara ko sabunta gwaje-gwaje na atomatik a cikin PR ɗaya.
- `npm run coverage:report` tana buga cikakken rahoton fayil-by-fayil daga sabon ɗaukar hoto
- `npm run test:coverage:legacy` tana adana tsofaffin awo don kwatanta tarihi
- Duba `docs/ops/COVERAGE_PLAN.md` don taswirar inganta taswirar ɗaukar hoto

### Bukatun Jawo Bukatun

Kafin buɗe PR, yi amfani da [Tafarkin Zinare na Taimako](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) don gudanar da madaidaicin madaidaicin abin da kuka canza. Cikakken naúrar suite (sharded a CI, duba [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, filin ɗaukar hoto da ratchet (duba "bayanin kula da bayanai" a sama), kuma ginin samarwa shine alhakin CI yana tafiyar da su a cikin gida yana ƙara wani sigina PR cak ɗin ba zai riga ya ba ku —, kuma akan ƙananan inji zai iya saturate mai watsa shiri (#8084):

- Gudanar da fayilolin gwaji waɗanda ke rufe canjin ku: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Run `npm run lint`
- Haɗa ko sabunta gwaje-gwaje na atomatik a cikin PR ɗaya duk lokacin da lambar samarwa ta canza
- A cikin fayilolin `node:test`, sanya kowane babban matakin `await` (kamar `await import(...)`) kafin farkon `test()` / `describe()`: ƙarƙashin `--test-force-exit`, gwaje-gwajen da aka yi rajista bayan shi shiru ba zai taɓa gudana ba (#18045; `npm run check:test-tla-order` ya tilasta shi)
- Haɗa fayilolin gwaji da aka canza ko ƙara a cikin bayanin PR lokacin da aka canza lambar samarwa
- Duba sakamakon SonarQube akan PR lokacin da aka saita sirrin aikin a cikin CI

Matsayin gwaji na yanzu:** Fayilolin gwajin raka'a 122** rufe:

- Masu fassarori masu ba da jujjuyawar tsari
- Ƙayyadaddun ƙididdigewa, mai watsewar kewayawa, da juriya
- Cache na Semantic, ƙarfin hali, bin diddigin ci gaba
- Ayyukan bayanai da tsari (Modules 21 DB )
- OAuth yana gudana da tabbatarwa
- Tabbatar da ƙarshen API (Zod v4)
- MCP kayan aikin sabar da aiwatar da iyaka
- Ƙwaƙwalwar Ƙwaƙwalwar Ƙwararren Ƙwararren Ƙwararren Ƙwararren Ƙwaƙwalwa

---

## Salon Rubuta Lamba

- **ESLint** — Gudanar da `npm run lint` kafin yin commit
- **Prettier** — Ana tsara shi ta atomatik ta hanyar `lint-staged` yayin commit (sarari 2, semicolons, double quotes, faɗin haruffa 100, es5 trailing commas)
- **TypeScript** — Duk lambar `src/` tana amfani da `.ts`/`.tsx`; `open-sse/` yana amfani da `.ts`/`.js`; yi rubutun bayani da TSDoc (`@param`, `@returns`, `@throws`)
- **Ba a yarda da `eval()` ba** — ESLint yana tilasta `no-eval`, `no-implied-eval`, `no-new-func`
- **Tabbatarwa ta Zod** — Yi amfani da Zod v4 schemas don tabbatar da duk bayanan shigar API
- **Sanya suna**: Fayiloli = camelCase/kebab-case, components = PascalCase, constants = UPPER_SNAKE

### Sarrafa kurakurai / tubalan catch marasa komai

Kada a taɓa barin `catch` ba tare da bayani ba. Rarraba shi cikin ɗaya daga cikin rukuni biyu (wannan yana aiwatar da
ƙaƙƙarfan ƙa'idar "kada a taɓa haɗiye kurakurai a ɓoye cikin rafukan SSE"):

- **Da gangan (namu aikin tsaftacewa/telemetry na iya ƙoƙari)** — ana tsammanin gazawa a nan kuma
  ba ta da illa; ƙara sharhin dalili na layi ɗaya, ba tare da logging ba (logging a kan kowace buƙata shi ne
  hayaniyar da wannan ƙa'ida take kauce wa).

  ```ts
  } catch {} // ana tsammanin rufe controller da aka riga aka rufe bayan client ya yanke haɗi
  ```

- **Ya kamata a yi logging (lambar waje/wadda mai kira ya bayar, ko kuma haɗiye kuskuren yana sauya control flow)** — bar
  catch ɗin (kada a taɓa barinsa ya katse rafin) amma fitar da `console.debug`/`warn` mai bayanin mahallin domin
  a iya gano gazawar.

  ```ts
  } catch (e) {
    console.debug("[STREAM] kuskuren onFailure callback:", e);
  }
  ```

Duba `open-sse/utils/stream.ts` da `open-sse/utils/streamHandler.ts` don misalan da aka aiwatar.

---

## Tsarin Aikin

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

## Ƙara Sabon Mai Samarwa

### Mataki na 1: Yi Rijistar Constants na Mai Samarwa

Ƙara zuwa `src/shared/constants/providers.ts` — ana tabbatar da ingancinsa da Zod yayin loda module.

### Mataki na 2: Ƙara Executor (idan ana buƙatar logic na musamman)

Ƙirƙiri executor a `open-sse/executors/your-provider.ts` wanda ya gaji base executor.

### Mataki na 3: Ƙara Translator (idan tsarin ba na OpenAI ba ne)

Ƙirƙiri translators na request/response a `open-sse/translator/`.

### Mataki na 4: Ƙara Tsarin OAuth (idan yana amfani da OAuth)

Ƙara bayanan shaidar OAuth a `src/lib/oauth/constants/oauth.ts` da service a `src/lib/oauth/services/`.

Idan upstream provider yana rarraba client_id/secret na OAuth na jama'a ko Firebase Web API key a cikin CLI / browser bundle ɗinsa na jama'a, **kar a** saka shi a matsayin string literal. Yi amfani da `resolvePublicCred()` daga `open-sse/utils/publicCreds.ts` sannan ka ƙara masked byte entry zuwa `EMBEDDED_DEFAULTS`. An rubuta cikakken tsarin aikin da dole a bi a [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

A cikin handlers/executors, saƙonnin kuskure da za su isa ga client dole ne su bi ta `buildErrorBody()` / `sanitizeErrorMessage()` daga `open-sse/utils/error.ts` — kada a taɓa saka ainihin `err.stack` ko `err.message` a jikin Response. Duba [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Mataki na 5: Yi Rijistar Models

Ƙara ma'anar models a `open-sse/config/providerRegistry.ts`.

### Mataki na 6: Ƙara Tests

Rubuta unit tests a `tests/unit/` waɗanda aƙalla za su rufe:

- Rijistar mai samarwa
- Fassarar request/response
- Sarrafa kuskure

---

## Gyara shirin kyauta a cikin mintuna 10

1. Bude shafin hukuma na mai bayarwa. Kwafi jumlar ko filin JSON wanda ke nuna canjin.
2. Nemo jere a cikin `open-sse/config/freeModelCatalog.data.ts`. Sabunta `monthlyTokens`, `freeType`, ko IDs kamar yadda ake buƙata. Sabunta sharhin `// evidence:` tare da URL, kwanan wata, da ƙididdiga. Saita `FREE_CATALOG_CURATED_AT` zuwa ranar da kuka bincika tushen.
3. Don jeri wanda har yanzu yana ba da damar shiga kyauta, gudanar da mataimaki tare da sabunta mai samarwa da ƙirar IDs da tushen hukuma URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Ƙara JSON zuwa tsararrun `evidence` a cikin `config/quality/free-catalog-evidence.json`, maye gurbin kowane shigarwa na wannan jere. Cika kowane `TODO` tare da abin da aka samo asali idan an buƙata, taƙaitawa, iyakoki, da sunan ku ko hannun GitHub. Cire tsohon maɓallin jere daga `debt` idan akwai. Cire tsofaffin bayanan ƙira na IDs waɗanda aka cire, aka sake suna, ko alamar `discontinued`.

4. A cikin wannan PR, sabunta binciken mai bayarwa a cikin `scripts/quality/catalog-drift/manifest.json`. Sabunta jumlar da ake tsammani ko iznin JSON, `excerpt.sha256_16`, da `backs` kamar yadda ya dace. Ƙara bincike idan mai badawa ba shi da kowa. Yi amfani da GET na jama'a zuwa shafi ko API akan yankin mai samarwa. Idan tushen yau ya saba wa kasida kuma gyara ya jira, kar a canza `backs` don ɓoye shi. Fadi haka a cikin mas’alar da bayanin PR. Idan binciken har yanzu yana gano canji iri ɗaya bayan an rufe batun kamar yadda aka kammala, mai ganowa yayi sharhi cewa binciken yana ganin tsohon tushe.
5. Gudu biyu cak.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Bude PR kuma ƙara `Closes #<issue>` zuwa bayaninsa.

[Bayar da rahoton canji zuwa shirin kyauta](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Lokacin da aka kunna fitowar fitowar, mai gano kullun yana buɗe lamuran `catalog-drift` waɗanda kowa zai iya ɗauka.

---

## Jerin Dubawa na Pull Request

- [ ] Gwaje-gwaje sun yi nasara (`npm test`)
- [ ] Binciken lint ya yi nasara (`npm run lint`)
- [ ] Gina ya yi nasara (`npm run build`)
- [ ] An ƙara nau'ikan TypeScript don sabbin public functions da interfaces
- [ ] Babu secrets ko fallback values da aka rubuta kai tsaye
- [ ] An saka public upstream credentials ta hanyar `resolvePublicCred()` (duba [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), ba a taɓa saka su kai tsaye a matsayin literals ba
- [ ] Error responses suna bi ta `buildErrorBody()` / `sanitizeErrorMessage()` — babu raw stack traces a cikin response bodies (duba [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Shell commands (`exec` / `spawn`) suna aika runtime values ta `env`, ba ta hanyar string interpolation ba
- [ ] An tantance dukkan inputs da Zod schemas
- [ ] An ƙara **fragment** na changelog a ƙarƙashin `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` don canje-canjen da masu amfani za su gani (duba [`changelog.d/README.md`](../../../changelog.d/README.md)) — **kada** a gyara `CHANGELOG.md` kai tsaye; ana haɗa fragments lokacin release kuma ba sa taɓa cin karo tsakanin PRs
- [ ] An sabunta takardu (idan ya dace)
- [ ] Ba a buɗe sabbin faɗakarwar CodeQL / Secret-Scanning ba, ko kuma an yi watsi da kowannensu tare da hujjar fasaha mai nuni zuwa takardar `docs/security/` da ta dace
- [ ] An rarraba routes da ke ƙaddamar da child processes (`/api/mcp/`, `/api/cli-tools/runtime/`) a matsayin `isLocalOnlyPath()` a cikin `src/server/authz/routeGuard.ts` — duba [Ƙa'ida Mai Tsauri #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Babu trailers na AI/bot na `Co-authored-by` a cikin commit messages (Ƙa'ida Mai Tsauri #16) — ana yaba wa human collaborators waɗanda aka sake amfani da aikinsu da daidaitattun trailers na `Co-authored-by: Name <email>`

---

## Fitar da Sabbin Sigogi

Ana sarrafa fitar da sabbin sigogi ta hanyar workflow ɗin `/generate-release`. Lokacin da aka ƙirƙiri sabon GitHub Release, ana **buga package ɗin zuwa npm ta atomatik** ta hanyar GitHub Actions.

Don deploy zuwa VPS, yi amfani da `npm run build:release` (ba `npm run build` ba) — yana yin sabon
build mai tsabta, ya haɗa bundle ɗin cikin `dist/`, sannan ya rubuta sentinel ɗin `dist/BUILD_SHA`.
Daga nan sai a yi amfani da skills na `/deploy-vps-*-cc`, waɗanda ke amfani da rsync don tura `dist/` zuwa directory ɗin `app/` na remote.

---

## Samun Taimako

- **Gine-gine** : See [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Reference** : ga [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Dokokin tsaro** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), za , [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Batutuwa** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
