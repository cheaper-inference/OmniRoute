# Contributing to OmniRoute (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Usanidi wa Maendeleo

### Masharti

- **Node.js** `>=22.22.2 <23`, au `>=24.0.0 <27` (inapendekezwa: 24 LTS)
- **npm** 10 +

> **Windows na Node 24:** tumia toleo la sasa la kiraka 24 LTS (angalau 24.20.0). Matoleo ya awali yanaweza kuacha baada ya majaribio ya mafanikio wakati `--test-force-exit` inafunga mchakato. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) inashughulikia ajali hii ya wakati wa utekelezaji; weka madai ya jaribio na ukaguzi wa kuondoka kwa mkimbiaji umewashwa.

- **Git**

### Clone & Sakinisha

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Tumia malipo na mti wake wa utegemezi kwa usakinishaji. Ili kulinganisha toleo la npm la CI, tumia kipini katika [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` hutayarisha Bun iliyofungwa inayoweza kutekelezeka, huthibitisha nyakati za asili zilizosakinishwa, kusawazisha `.env`, na kusakinisha vilabu vya Husky. Tayarisha OpenCode inayoweza kutekelezeka kabla ya kuendesha kitengo cha ujumuishaji ndani ya nchi.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Vigezo vya Mazingira

Endesha `npm run env:sync` ili kuunda `.env` kutoka kwa kiolezo au kuongeza maingizo yanayokosekana. Inazalisha chumvi ID mashine kwa mazingira mapya na kuhifadhi maadili yaliyopo. Seva hutoa siri kuu za JWT na API mwanzoni mwa kwanza.

Vigezo kuu vya maendeleo:

| Inaweza kubadilika     | Chaguomsingi la Maendeleo      | Maelezo                                                                                                                                            |
| ---------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                        | Mlango wa seva                                                                                                                                     |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`       | Msingi URL kwa frontend                                                                                                                            |
| `JWT_SECRET`           | (iliyotolewa wakati wa kuanza) | JWT kusaini siri                                                                                                                                   |
| `INITIAL_PASSWORD`     | _(haijawekwa)_                 | Nenosiri la hiari la boot ya kwanza; acha bila kuwekwa kwa mchawi wa upandaji (ishara ya wakati mmoja ya bootstrap kwenye kumbukumbu bila kitanzi) |
| `APP_LOG_LEVEL`        | `info`                         | Kiwango cha kitenzi cha logi                                                                                                                       |

### Mipangilio ya Dashibodi

Dashibodi hutoa vigeuzo UI kwa vipengele ambavyo vinaweza pia kusanidiwa kupitia anuwai za mazingira:

| Kuweka Mahali         | Geuza                      | Maelezo                                  |
| --------------------- | -------------------------- | ---------------------------------------- |
| Mipangilio → Advanced | Hali ya Utatuzi            | Washa kumbukumbu za ombi la utatuzi (UI) |
| Mipangilio → Jumla    | Mwonekano wa Upau wa kando | Show/hide sehemu za utepe                |

Mipangilio hii huhifadhiwa kwenye hifadhidata na huendelea katika uanzishaji upya, ikibatilisha chaguo-msingi za env var inapowekwa.

### Kukimbia Ndani ya Nchi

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

Muundo wa mchangiaji hutekeleza uthibitishaji wa mkusanyo pekee: haukusanyi usambazaji wa pekee au haujengi vipengee vya hiari vya upakiaji asilia. Tumia muundo wa kawaida wa uzalishaji unapohitaji kuthibitisha kifurushi kinachoweza kusafirishwa.

### Jenga Mpangilio wa Pato

| Orodha    | Yaliyomo                                                                   | Imefuatiliwa |
| --------- | -------------------------------------------------------------------------- | ------------ |
| `src/`    | Chanzo cha maombi (TypeScript / TSX)                                       | Ndiyo        |
| `.build/` | Pato la kati — `next build` (lililopuuzwa, `distDir = .build/next`)        | Hapana       |
| `dist/`   | — inayoweza kusafirishwa iliyokusanywa na `assembleStandalone` (imepuuzwa) | Hapana       |

Bomba la ujenzi ni kupita moja:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` pia husafisha saraka zote mbili kwanza na kuandika `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kama mlinzi wa uadilifu wa kupeleka.

`npm run build:contributor` hutumia wasifu wa kujenga nyuma-pekee. Inabandika faili za dashibodi UI kwa muda wakati wa kujenga, huweka vidhibiti vya njia API, na kurejesha faili asili baada ya ujenzi. Tumia `npm run build` kwa mabadiliko yanayoathiri UI dashibodi au kwa uthibitishaji kamili wa toleo; wasifu wa mchangiaji sio mbadala wa muundo wa toleo.

> **VPS tuma noti:** saraka ya picha ya mbali `/usr/lib/node_modules/omniroute/app/` haijabadilishwa. Ujuzi wa kupeleka husawazisha yaliyomo kwenye `dist/` ndani yake. Njia ya pato la ndani-repo pekee ndiyo iliyohamishwa (`app/` → `dist/`).

URLs chaguomsingi:

- **Dashibodi** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Mtiririko wa Kazi wa Git

> ⚠️ **USIWAHI kufanya commit moja kwa moja kwenye `main`.** Tumia matawi ya vipengele kila wakati.
>
> **Msingi wa PR:** lenga tawi amilifu la `release/vX.Y.Z` (si `main`). Angalia
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) kwa modeli ya
> toleo-kwa-kila-tawi + kuweka lebo-wakati-wa-kusambaza.

```bash
# Unda tawi kutoka kwenye ncha ya toleo amilifu (mfano: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... fanya mabadiliko ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Fungua Pull Request yenye msingi = release/v3.8.49
```

### Utoaji wa Majina kwa Matawi

| Kiambishi Awali | Madhumuni                         |
| --------------- | --------------------------------- |
| `feat/`         | Vipengele vipya                   |
| `fix/`          | Marekebisho ya hitilafu           |
| `refactor/`     | Kupanga upya msimbo               |
| `docs/`         | Mabadiliko ya nyaraka             |
| `test/`         | Nyongeza/marekebisho ya majaribio |
| `chore/`        | Zana, CI, vitegemezi              |

### Ujumbe wa Commit

Fuata [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Mawanda (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Kuendesha Mitihani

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

Maelezo ya chanjo:

- `npm run test:coverage` husafisha `coverage/` kabla ya kukimbia `c8`. Hupima chanjo ya chanzo kwa kitengo kikuu cha jaribio, haijumuishi `tests/**`, na inajumuisha `open-sse/**`.
- Bendera zake `--check-coverage` hutekeleza 60% statements/lines/functions/branches. Hiyo ni sakafu kabisa ya Kanuni Ngumu 9 katika [`AGENTS.md`](../../../AGENTS.md), sio bar inayoamua ombi la kuvuta.
- Upau wa kuzuia ni safu ya kufunika: vipimo vya `coverage.*` katika [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), kuhukumiwa na CI** Chanjo** angalia. Soma maadili ya sasa kutoka kwa faili hiyo, sio kutoka kwa hati: kutolewa hukaza `npm run quality:ratchet -- --update`. Uendeshaji unaopita sakafu ya 60% bado unaweza kushindwa.
- Kwenye mashine ya maendeleo ya kawaida `npm run test:coverage` ya monolithic haiwezi kumaliza. Kikundi kizima huandika makumi ya gigabaiti za ufunikaji mbichi wa V8, na `c8` huikunja yote mwishoni mwa kipindi. CI haiendeshi hivyo. Kila shard ya kitengo hukunja ufunikaji wake, na kazi ya Kufunika inachanganya matokeo ya shard katika ripoti moja ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sehemu "Ufunikaji wa kitengo: kuunganishwa kwa kila shard" na "Ratchet ya chanjo inaendesha `test-coverage`").
- Ili kusoma matokeo ambayo huamua ombi la kuvuta, fungua yake** Chanjo** angalia. Muhtasari wa kazi hubeba ripoti ya chanjo na matokeo ya ratchet, na vizalia vya programu `coverage-report` vinashikilia `coverage-summary.json` na `coverage-report.md`. Kazi inaendeshwa tu wakati kila shard ya kitengo ilikimbia na kupita. Kwa ombi la kuvuta rasimu, kwa ombi la kuvuta CI inaainisha kuwa haina mabadiliko ya nambari, au baada ya shard nyekundu,** Chanjo** inaonyesha kama kurukwa, bila muhtasari au vizalia vya programu. Kwa ombi lisilo la rasimu la kuvuta ambalo hubadilisha msimbo na kufunguliwa kutoka kwa tawi la hazina hii, faili ya**PR Maoni ya Chanjo** kazi huchapisha ripoti kama maoni. Wakati Coverage haikutekelezwa, maoni hayo yanasema vizalia vya programu vya chanjo havikupatikana.
- PR ikibadilisha msimbo wa uzalishaji katika `src/`, `open-sse/`, `electron/`, au `bin/`, ni lazima iongeze au isasishe majaribio ya kiotomatiki katika PR sawa.
- `npm run coverage:report` huchapisha ripoti ya kina ya faili-kwa-faili kutoka kwa uwasilishaji wa hivi punde
- `npm run test:coverage:legacy` huhifadhi kipimo cha zamani kwa ulinganisho wa kihistoria
- Tazama `docs/ops/COVERAGE_PLAN.md` kwa ramani ya barabara ya uboreshaji wa chanjo kwa awamu

### Vuta Mahitaji ya Ombi

Kabla ya kufungua PR, tumia [Njia ya Dhahabu ya Mchango](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ili kutekeleza kitanzi kilicholengwa kwa ulichobadilisha. Kitengo kamili cha kitengo (kilichogawanywa katika CI, angalia [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, sakafu ya chanjo na ratchet (ona "Maelezo ya uhifadhi" hapo juu), na muundo wa uzalishaji ni jukumu la CI— kuziendesha ndani hakuongezi ishara kwamba ukaguzi wa PR hautakupa tayari, na kwenye mashine ndogo inaweza kueneza mwenyeji #8084( )

- Endesha faili za majaribio ambazo hufunika mabadiliko yako: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Endesha `npm run lint`
- Jumuisha au usasishe majaribio ya kiotomatiki katika PR sawa wakati msimbo wa uzalishaji unapobadilika
- Katika faili `node:test`, weka kila `await` ya kiwango cha juu (kama vile `await import(...)`) kabla ya `test()` / `describe()` ya kwanza : chini ya `--test-force-exit`, majaribio yaliyosajiliwa baada ya hayawezi kamwe kukimbia kimya kimya (#18045; kutekelezwa na `npm run check:test-tla-order`)
- Jumuisha faili za majaribio zilizobadilishwa au zilizoongezwa katika maelezo ya PR msimbo wa uzalishaji ulipobadilishwa
- Angalia matokeo ya SonarQube kwenye PR wakati siri za mradi zimesanidiwa katika CI

Hali ya mtihani wa sasa:** 122 faili za majaribio ya vitengo** kifuniko:

- Watafsiri watoa huduma na ubadilishaji wa umbizo
- Kupunguza viwango, kivunja mzunguko, na uthabiti
- Akiba ya kisemantiki, kutokuwa na uwezo, ufuatiliaji wa maendeleo
- Uendeshaji wa hifadhidata na schema (moduli 21 DB )
- OAuth mtiririko na uthibitishaji
- uthibitishaji wa mwisho wa API (Zod v4)
- zana za seva MCP na utekelezaji wa upeo
- Mifumo ya Kumbukumbu na Ustadi

---

## Mtindo wa Msimbo

- **ESLint** — Endesha `npm run lint` kabla ya kufanya commit
- **Prettier** — Huumbizwa kiotomatiki kupitia `lint-staged` wakati wa commit (nafasi 2, semikholoni, nukuu mbili, upana wa herufi 100, koma za mwisho za es5)
- **TypeScript** — Msimbo wote wa `src/` hutumia `.ts`/`.tsx`; `open-sse/` hutumia `.ts`/`.js`; andika nyaraka kwa TSDoc (`@param`, `@returns`, `@throws`)
- **Hakuna `eval()`** — ESLint hutekeleza `no-eval`, `no-implied-eval`, `no-new-func`
- **Uthibitishaji wa Zod** — Tumia skima za Zod v4 kwa uthibitishaji wote wa data ingizo ya API
- **Utoaji wa majina**: Faili = camelCase/kebab-case, vipengele = PascalCase, konstanti = UPPER_SNAKE

### Ushughulikiaji wa hitilafu / vizuizi tupu vya catch

Kamwe usiache `catch` bila maelezo. Iainishe katika mojawapo ya makundi mawili (hii huweka
katika vitendo kanuni thabiti ya "kamwe usipuuze hitilafu kimyakimya katika mitiririko ya SSE"):

- **Ya kukusudia (usafishaji/telemetria yetu ya juhudi bora)** — kushindwa hapa kunatarajiwa na
  hakusababishi madhara; ongeza maoni ya mstari mmoja yanayoeleza sababu, bila kurekodi kumbukumbu (kurekodi kila ombi ndilo
  jambo lisilo na maana ambalo kanuni hii huepuka).

  ```ts
  } catch {} // kufunga kidhibiti ambacho tayari kimefungwa baada ya mteja kukata muunganisho kunatarajiwa
  ```

- **Inapaswa kurekodiwa (msimbo wa nje/uliotolewa na mwitaji, au kupuuza kunabadilisha mtiririko wa udhibiti)** — hifadhi
  catch (kamwe usiiruhusu ivunje mtiririko) lakini toa `console.debug`/`warn` yenye muktadha ili
  hitilafu iweze kugundulika.

  ```ts
  } catch (e) {
    console.debug("[STREAM] hitilafu ya callback ya onFailure:", e);
  }
  ```

Tazama `open-sse/utils/stream.ts` na `open-sse/utils/streamHandler.ts` kwa mifano iliyotekelezwa.

---

## Muundo wa Mradi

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

## Kuongeza Mtoa Huduma Mpya

### Hatua ya 1: Sajili Konstanti za Mtoa Huduma

Ongeza kwenye `src/shared/constants/providers.ts` — huthibitishwa na Zod wakati moduli inapopakiwa.

### Hatua ya 2: Ongeza Kitekelezaji (ikiwa mantiki maalum inahitajika)

Unda kitekelezaji katika `open-sse/executors/your-provider.ts` kinachopanua kitekelezaji cha msingi.

### Hatua ya 3: Ongeza Kitafsiri (ikiwa si umbizo la OpenAI)

Unda vitafsiri vya ombi/jibu katika `open-sse/translator/`.

### Hatua ya 4: Ongeza Usanidi wa OAuth (ikiwa unategemea OAuth)

Ongeza vitambulisho vya OAuth katika `src/lib/oauth/constants/oauth.ts` na huduma katika `src/lib/oauth/services/`.

Ikiwa mtoa huduma wa chanzo anasambaza OAuth client_id/secret ya umma au ufunguo wa Firebase Web API ndani ya CLI yake ya umma / kifurushi cha kivinjari, **usiiweke** kama thamani ya mfuatano iliyoandikwa moja kwa moja. Tumia `resolvePublicCred()` kutoka `open-sse/utils/publicCreds.ts` na uongeze ingizo la baiti lililofichwa kwenye `EMBEDDED_DEFAULTS`. Mtiririko kamili wa lazima wa kazi umeandikwa katika [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Ndani ya vishughulikiaji/vitekelezaji, ujumbe wa hitilafu unaomfikia mteja lazima upitie `buildErrorBody()` / `sanitizeErrorMessage()` kutoka `open-sse/utils/error.ts` — usiweke kamwe `err.stack` au `err.message` ghafi katika mwili wa Response. Tazama [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Hatua ya 5: Sajili Modeli

Ongeza ufafanuzi wa modeli katika `open-sse/config/providerRegistry.ts`.

### Hatua ya 6: Ongeza Majaribio

Andika majaribio ya vipengele katika `tests/unit/` yanayojumuisha angalau:

- Usajili wa mtoa huduma
- Utafsiri wa ombi/jibu
- Ushughulikiaji wa hitilafu

---

## Rekebisha mpango bila malipo kwa dakika 10

1. Fungua ukurasa rasmi wa mtoa huduma. Nakili sehemu ya sentensi au JSON inayoonyesha mabadiliko.
2. Tafuta safu katika `open-sse/config/freeModelCatalog.data.ts`. Sasisha `monthlyTokens`, `freeType`, au IDs inavyohitajika. Sasisha maoni ya `// evidence:` na URL, tarehe, na nukuu. Weka `FREE_CATALOG_CURATED_AT` hadi tarehe uliyoangalia chanzo.
3. Kwa safu mlalo ambayo bado inatoa ufikiaji usiolipishwa, endesha msaidizi ukitumia mtoa huduma na modeli iliyosasishwa IDs na chanzo rasmi URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Ongeza JSON kwenye safu ya `evidence` katika `config/quality/free-catalog-evidence.json`, ukibadilisha ingizo lolote la safu hiyo. Jaza kila `TODO` na dondoo ya chanzo ikiombwa, muhtasari, vikwazo, na jina lako au mpini wa GitHub. Ondoa kitufe cha zamani cha safu kutoka `debt` ikiwa iko. Ondoa rekodi za zamani za muundo wa IDs ambazo ziliondolewa, kubadilishwa jina au kutiwa alama `discontinued`.

4. Katika PR sawa, sasisha uchunguzi wa mtoa huduma katika `scripts/quality/catalog-drift/manifest.json`. Sasisha kifungu cha maneno kinachotarajiwa au dai la JSON, `excerpt.sha256_16`, na `backs` kama inavyotumika. Ongeza uchunguzi ikiwa mtoa huduma hana. Tumia GET ya umma kwa ukurasa au API kwenye kikoa cha mtoaji mwenyewe. Ikiwa chanzo cha leo kinapingana na katalogi na urekebishaji lazima usubiri, usibadilishe `backs` ili kuificha. Sema hivyo katika suala hilo na katika maelezo PR. Ikiwa uchunguzi bado utagundua mabadiliko sawa baada ya suala kufungwa kama kukamilika, kigunduzi kinatoa maoni kwamba uchunguzi bado unaona msingi wa zamani.
5. Endesha hundi zote mbili.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Fungua PR na uongeze `Closes #<issue>` kwa maelezo yake.

[Ripoti mabadiliko kwenye mpango usiolipishwa](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Wakati uandishi wa suala umewezeshwa, kigunduzi cha kila siku hufungua masuala `catalog-drift` ambayo mtu yeyote anaweza kuchukua.

---

## Orodha Hakiki ya Pull Request

- [ ] Majaribio yanafaulu (`npm test`)
- [ ] Ukaguzi wa lint unafaulu (`npm run lint`)
- [ ] Uundaji unafaulu (`npm run build`)
- [ ] Aina za TypeScript zimeongezwa kwa functions na interfaces mpya za umma
- [ ] Hakuna siri au thamani mbadala zilizowekwa moja kwa moja kwenye msimbo
- [ ] Vitambulisho vya upstream vya umma vimepachikwa kupitia `resolvePublicCred()` (tazama [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), kamwe si kama literals
- [ ] Majibu ya hitilafu yanapitia `buildErrorBody()` / `sanitizeErrorMessage()` — hakuna stack traces ghafi katika response bodies (tazama [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Amri za shell (`exec` / `spawn`) hupitisha thamani za wakati wa utekelezaji kupitia `env`, si kupitia string interpolation
- [ ] Ingizo zote zimethibitishwa kwa Zod schemas
- [ ] **Kipande** cha changelog kimeongezwa chini ya `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` kwa mabadiliko yanayoonekana kwa watumiaji (tazama [`changelog.d/README.md`](../../../changelog.d/README.md)) — **usihariri** `CHANGELOG.md` moja kwa moja; vipande huunganishwa wakati wa toleo na kamwe havikinzani kati ya PRs
- [ ] Nyaraka zimesasishwa (ikiwa inahusika)
- [ ] Hakuna arifa mpya za CodeQL / Secret-Scanning zilizofunguliwa, au kila moja imekataliwa kwa uhalalisho wa kiufundi unaorejelea hati husika ya `docs/security/`
- [ ] Routes zinazoanzisha child processes (`/api/mcp/`, `/api/cli-tools/runtime/`) zimeainishwa kama `isLocalOnlyPath()` katika `src/server/authz/routeGuard.ts` — tazama [Kanuni Kali #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Hakuna trailers za AI/bot za `Co-authored-by` katika commit messages (Kanuni Kali #16) — washirika wanadamu ambao kazi yao imetumika tena wanatambuliwa kwa trailers za kawaida za `Co-authored-by: Name <email>`

---

## Kutoa Toleo

Matoleo yanasimamiwa kupitia mtiririko wa kazi wa `/generate-release`. GitHub Release mpya inapoundwa, kifurushi **huchapishwa kiotomatiki kwenye npm** kupitia GitHub Actions.

Kwa upelekaji kwenye VPS, tumia `npm run build:release` (si `npm run build`) — hufanya ujenzi upya ulio safi, hukusanya kifurushi kwenye `dist/`, na huandika kiashiria cha `dist/BUILD_SHA`.
Kisha tumia stadi za `/deploy-vps-*-cc` ambazo husawazisha `dist/` kupitia rsync hadi kwenye saraka ya mbali ya `app/`.

---

## Kupata Msaada

- **Usanifu** : Angalia [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Rejea** : Angalia [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Hati za usalama** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Hati za Ops** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Masuala** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
