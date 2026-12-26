# Contributing to OmniRoute (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Շնորհակալություն ներդրում կատարելու ձեր հետաքրքրության համար։ Այս ուղեցույցն ընդգրկում է այն ամենը, ինչ անհրաժեշտ է սկսելու համար։

Յուրաքանչյուր փոփոխության պաշտոնական աշխատանքային ընթացքի համար սկսեք
[Ներդրման ոսկե ուղուց](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)։ Այն մատակարարի, երթուղավորման,
UI/UX-ի, i18n-ի, CLI-ի, տվյալների բազայի և կառուցման/տեղակայման փոփոխությունները կապում է դրանց պայմանագրերի, նպատակային թեստերի, CI
ծածկույթի և համադրման քայլերի հետ։

---

## Զարգացման կարգավորում

### Նախադրյալներ

- **Node.js** `>=22.22.2 <23` կամ `>=24.0.0 <27` (խորհուրդ է տրվում՝ 24 LTS)
- **npm** 10 +

> **Windows հանգույց 24-ով:** օգտագործեք ընթացիկ 24 LTS կարկատանի թողարկումը (առնվազն 24.20.0): Ավելի վաղ թողարկումները կարող են ընդհատվել հաջող փորձարկումներից հետո, երբ `--test-force-exit` փակում է գործընթացը: Node-ի [Windows libuv շտկումը](https://github.com/nodejs/node/pull/61999) հասցեագրում է այս գործարկման խափանումը; միացված պահեք թեստի պնդումները և վազորդի ելքի ստուգումները:

- **Git**

### Կլոնավորում և տեղադրում

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Տեղադրման համար օգտագործեք դրամարկղ իր սեփական կախվածության ծառով: CI ի npm տարբերակին համապատասխանելու համար օգտագործեք փին [config/ci/toolchain.json](../../../config/ci/toolchain.json) ում:

`setup:dev` պատրաստում է կողպված Bun գործարկիչը, ստուգում է տեղադրված բնիկ գործարկման ժամանակները, համաժամացնում է `.env` և տեղադրում Husky կեռիկներ: Նախքան տեղական ինտեգրացիոն փաթեթը գործարկելը, պատրաստեք OpenCode գործարկիչը:

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Շրջակա միջավայրի փոփոխականներ

Գործարկեք `npm run env:sync` կաղապարից `.env` ստեղծելու կամ բացակայող գրառումները ավելացնելու համար: Այն առաջացնում է մեքենայի ID աղը նոր միջավայրի համար և պահպանում է առկա արժեքները: Սերվերը տրամադրում է JWT և API հիմնական գաղտնիքները առաջին մեկնարկին:

Զարգացման հիմնական փոփոխականները.

| Փոփոխական              | Զարգացման լռելյայն              | Նկարագրություն                                                                                                                                     |
| ---------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                         | Սերվերի նավահանգիստ                                                                                                                                |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`        | Հիմք URL ճակատային մասի համար                                                                                                                      |
| `JWT_SECRET`           | (ստեղծվել է գործարկման ժամանակ) | JWT ստորագրման գաղտնիք                                                                                                                             |
| `INITIAL_PASSWORD`     | _(չսահմանված)_                  | Ընտրովի առաջին բեռնման գաղտնաբառ; թողնել չկարգավորված ներբեռնման հրաշագործի համար (մեկանգամյա bootstrap թոքեն տեղեկամատյաններում անջատված օղակում) |
| `APP_LOG_LEVEL`        | `info`                          | Մատյանների խոսակցական մակարդակը                                                                                                                    |

### Վահանակի կարգավորումներ

Վահանակի վահանակը տրամադրում է UI անջատիչներ այն հնարավորությունների համար, որոնք կարող են կազմաձևվել նաև շրջակա միջավայրի փոփոխականների միջոցով.

| Տեղադրության կարգավորում    | Փոխարկել                         | Նկարագրություն                                   |
| --------------------------- | -------------------------------- | ------------------------------------------------ |
| Կարգավորումներ → Ընդլայնված | Վրիպազերծման ռեժիմ               | Միացնել վրիպազերծման հարցումների մատյանները (UI) |
| Կարգավորումներ → Ընդհանուր  | Կողային վահանակի տեսանելիություն | Show/hide կողագոտի հատվածներ                     |

Այս կարգավորումները պահվում են տվյալների բազայում և պահպանվում են վերագործարկումների ընթացքում՝ վերացնելով env var կանխադրվածները, երբ սահմանված է:

### Վազում տեղական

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

Աջակցողի կառուցումը կատարում է միայն կոմպիլյացիայի վավերացում. այն չի հավաքում ինքնուրույն բաշխումը կամ չի ստեղծում կամընտիր բնիկ փաթեթավորման ակտիվներ: Օգտագործեք սովորական արտադրության կառուցվածքը, երբ ձեզ անհրաժեշտ է վավերացնել առաքվող փաթեթը:

### Կառուցեք ելքային դասավորությունը

| տեղեկատու | Բովանդակություն                                                       | Հետևվել է |
| --------- | --------------------------------------------------------------------- | --------- |
| `src/`    | Հավելվածի աղբյուրը (TypeScript / TSX)                                 | Այո՛      |
| `.build/` | Միջանկյալներ — `next build` ելք (gitignored, `distDir = .build/next`) | Ոչ        |
| `dist/`   | Առաքվող — փաթեթ՝ հավաքված `assembleStandalone` ի կողմից (անտեսված)    | Ոչ        |

Կառուցման խողովակաշարը մեկ անցուղի է.

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` լրացուցիչ մաքրում է երկու դիրեկտորիաները և գրում է `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) որպես տեղակայման ամբողջականության պահակ:

`npm run build:contributor` օգտագործում է միայն backend-ի կառուցման պրոֆիլը: Այն ժամանակավորապես փակում է վահանակի UI ֆայլերը կառուցման ընթացքում, պահում է API երթուղու մշակողները և վերականգնում է սկզբնական ֆայլերը կառուցումից հետո: Օգտագործեք `npm run build` փոփոխությունների համար, որոնք ազդում են UI վահանակի վրա կամ ամբողջական թողարկման վավերացման համար. ներդրողի պրոֆիլը չի փոխարինում թողարկման կառուցմանը:

> **VPS deploy նշում.** հեռակառավարվող պատկերի տեղեկատու `/usr/lib/node_modules/omniroute/app/` անփոփոխ է: Տեղակայման հմտությունները համաժամեցնում են `dist/` ի բովանդակությունը դրա մեջ: Միայն ռեպո կառուցման ելքային ուղին է տեղափոխվել (`app/` → `dist/`):

Կանխադրված URLs:

- **Վահանակ** ՝ `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git աշխատանքային հոսք

> ⚠️ **ԵՐԲԵՔ commit մի արեք անմիջապես `main` ճյուղում։** Միշտ օգտագործեք ֆունկցիոնալ ճյուղեր։
>
> **PR-ի բազային ճյուղը՝** թիրախավորեք ակտիվ `release/vX.Y.Z` ճյուղը (ոչ թե `main`)։ Յուրաքանչյուր թողարկման համար առանձին ճյուղ + առաքման պահին tag մոդելի մասին տե՛ս
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md)։

```bash
# Ճյուղ ստեղծեք ակտիվ թողարկման վերջին կետից (օրինակ՝ release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... կատարեք փոփոխությունները ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Բացեք Pull Request՝ base = release/v3.8.49
```

### Ճյուղերի անվանումներ

| Նախածանց    | Նպատակ                          |
| ----------- | ------------------------------- |
| `feat/`     | Նոր գործառույթներ               |
| `fix/`      | Սխալների ուղղումներ             |
| `refactor/` | Կոդի վերակազմավորում            |
| `docs/`     | Փաստաթղթերի փոփոխություններ     |
| `test/`     | Թեստերի ավելացումներ/ուղղումներ |
| `chore/`    | Գործիքներ, CI, կախվածություններ |

### Commit հաղորդագրություններ

Հետևեք [Conventional Commits](https://www.conventionalcommits.org/) ձևաչափին՝

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Տիրույթներ (v3.8)՝ `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`։

---

## Վազքային թեստեր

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

Ծածկույթի նշումներ.

- `npm run test:coverage` մաքրում է `coverage/` `c8` գործարկելուց առաջ: Այն չափում է աղբյուրի ծածկույթը հիմնական միավորի թեստային փաթեթի համար, բացառում է `tests/**` և ներառում է `open-sse/**`:
- Նրա `--check-coverage` դրոշներն ապահովում են 60% statements/lines/functions/branches. Դա [`AGENTS.md`](../../../AGENTS.md) ում Hard Rule 9-ի բացարձակ հատակն է, ոչ թե այն բարը, որը որոշում է ձգման հարցումը:
- Արգելափակող գիծը ծածկույթն է. `coverage.*` չափումները [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ում, դատված CI ով** Ծածկույթ** ստուգել. Կարդացեք ընթացիկ արժեքները այդ ֆայլից, այլ ոչ թե փաստաթղթից. թողարկումը խստացնում է դրանք `npm run quality:ratchet -- --update` ով: Վազքը, որն անցնում է 60% հատակը, դեռևս կարող է ձախողել արգելանիվը:
- Տիպիկ զարգացման մեքենայի վրա մոնոլիտ `npm run test:coverage` կարող է չավարտվել: Ամբողջ հավաքակազմը գրում է տասնյակ գիգաբայթ հում V8 ծածկույթ, և `c8` ամբողջը ծալում է վազքի վերջում: CI այդպես չի աշխատում: Յուրաքանչյուր միավորի բեկորը ծալում է իր ծածկույթը, և Ծածկույթի աշխատանքը միավորում է բեկորի արդյունքները մեկ հաշվետվության մեջ ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), բաժիններ «Միավորի ծածկույթ. միաձուլված յուրաքանչյուր բեկորի համար» և «Ծածկույթի արգելանիվն աշխատում է `test-coverage` ով»):
- Արդյունքը կարդալու համար, որը որոշում է ձգման հարցումը, բացեք այն** Ծածկույթ** ստուգել. Աշխատանքի ամփոփագիրը պարունակում է լուսաբանման հաշվետվությունը և զրահի արդյունքը, իսկ `coverage-report` արտեֆակտը պարունակում է `coverage-summary.json` և `coverage-report.md`: Աշխատանքն աշխատում է միայն այն ժամանակ, երբ յուրաքանչյուր միավորի բեկորը վազեց և անցավ: Նախագծի ձգման հարցումի դեպքում, pull-ի հարցումով, CI ը դասակարգվում է որպես կոդի փոփոխություններ չունեցող կամ կարմիր բեկորից հետո,** Ծածկույթ** ցուցադրվում է որպես բաց թողնված՝ առանց ամփոփագրի կամ արտեֆակտի: Ոչ սևագիր քաշելու հարցումով, որը փոխում է կոդը և բացվել է այս պահոցի մասնաճյուղից,**PR Ծածկույթ Մեկնաբանություն** Աշխատանքը հրապարակում է հաշվետվությունը որպես մեկնաբանություն: Երբ Coverage-ը չաշխատեց, այդ մեկնաբանությունն ասում է, որ ծածկույթի արտեֆակտը հասանելի չէր:
- Եթե PR փոխում է արտադրության կոդը `src/`, `open-sse/`, `electron/` կամ `bin/` ում, այն պետք է ավելացնի կամ թարմացնի ավտոմատ թեստերը նույն PR ում:
- `npm run coverage:report` տպում է մանրամասն ֆայլ առ ֆայլ հաշվետվություն վերջին լուսաբանման գործարկումից
- `npm run test:coverage:legacy` պահպանում է ավելի հին չափանիշը պատմական համեմատության համար
- Ծածկույթի փուլային բարելավման ճանապարհային քարտեզի համար տես `docs/ops/COVERAGE_PLAN.md`

### Քաշեք խնդրանքի պահանջները

Նախքան PR բացելը, օգտագործեք [Contribution Golden Path-ը](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ՝ ձեր փոխածի համար կենտրոնացված օղակը գործարկելու համար: Ամբողջ միավորի փաթեթը (հատված CI ով, տե՛ս [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, ծածկույթի հատակը և զրահը (տես վերևում գտնվող «Ծածկույթի նշումները») և արտադրության կառուցումը CI ի պատասխանատվությունն է, — դրանք տեղական գործարկելը ազդանշան չի տալիս, որ PR ստուգումները արդեն չեն տա ձեզ, իսկ ավելի փոքր մեքենաներում այն կարող է հագեցնել հյուրընկալողը (#8084):

- Գործարկեք փորձնական ֆայլերը, որոնք ծածկում են ձեր փոփոխությունը՝ `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Run `npm run lint`
- Ներառեք կամ թարմացրեք ավտոմատ թեստերը նույն PR ում, երբ արտադրության ծածկագիրը փոխվում է
- `node:test` ֆայլերում դրեք ամեն վերին մակարդակի `await` (օրինակ՝ `await import(...)`) առաջին `test()` / `describe()` առաջ: `--test-force-exit` տակ, այն հետո գրանցված թեստերը երբեք չեն կարող լուռ գործարկել (#18045, ուժի մեջ է `npm run check:test-tla-order` կողմից)
- Ներառեք փոփոխված կամ ավելացված թեստային ֆայլերը PR նկարագրության մեջ, երբ արտադրության կոդը փոխվի
- Ստուգեք SonarQube արդյունքը PR ում, երբ նախագծի գաղտնիքները կազմաձևված են CI ում

Թեստի ընթացիկ կարգավիճակը.** 122 միավոր թեստային ֆայլեր** ծածկում:

- Մատակարարի թարգմանիչներ և ձևաչափի փոխակերպում
- Փոխարժեքի սահմանափակում, անջատիչ և ճկունություն
- Իմաստային քեշ, անզորություն, առաջընթացի հետևում
- Տվյալների բազայի գործառնություններ և սխեման (21 DB մոդուլ)
- OAuth հոսքերը և նույնականացումը
- API վերջնակետի վավերացում (Zod v4)
- MCP սերվերի գործիքներ և շրջանակի կիրարկում
- Հիշողության և հմտությունների համակարգեր

---

## Կոդի ոճ

- **ESLint** — Նախքան commit կատարելը գործարկեք `npm run lint`
- **Prettier** — Commit-ի ժամանակ ավտոմատ ձևաչափվում է `lint-staged`-ի միջոցով (2 բացատ, կետ-ստորակետեր, կրկնակի չակերտներ, տողի առավելագույն լայնությունը՝ 100 նիշ, es5 վերջնաստորակետեր)
- **TypeScript** — `src/`-ի ամբողջ կոդն օգտագործում է `.ts`/`.tsx`, իսկ `open-sse/`-ն օգտագործում է `.ts`/`.js`; փաստաթղթավորեք TSDoc-ով (`@param`, `@returns`, `@throws`)
- **Առանց `eval()`-ի** — ESLint-ը պարտադրում է `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod վավերացում** — API-ի բոլոր մուտքային տվյալների վավերացման համար օգտագործեք Zod v4 սխեմաներ
- **Անվանումներ**: Ֆայլեր = camelCase/kebab-case, բաղադրիչներ = PascalCase, հաստատուններ = UPPER_SNAKE

### Սխալների մշակում / դատարկ catch բլոկներ

Երբեք մի թողեք `catch`-ն առանց բացատրության։ Դասակարգեք այն հետևյալ երկու կատեգորիաներից մեկում (սա գործնականում կիրառում է «երբեք անաղմուկ մի անտեսեք SSE հոսքերի սխալները» խիստ կանոնը).

- **Դիտավորյալ (մեր սեփական՝ հնարավորության սահմաններում կատարվող մաքրում/հեռաչափություն)** — այստեղ ձախողումը սպասելի է և
  անվնաս է․ ավելացրեք հիմնավորման մեկտողանի մեկնաբանություն՝ առանց գրանցամատյանում գրառելու (յուրաքանչյուր հարցման ժամանակ գրանցումը հենց այն
  աղմուկն է, որից այս պայմանավորվածությունը խուսափում է)։

  ```ts
  } catch {} // հաճախորդի անջատումից հետո արդեն փակված controller-ը փակելու փորձը սպասելի է
  ```

- **Պետք է գրանցել (արտաքին/կանչող կողմի տրամադրած կոդ, կամ անտեսումը փոխում է կառավարման հոսքը)** — պահպանեք
  catch-ը (երբեք թույլ մի տվեք, որ այն խափանի հոսքը), բայց արտածեք համատեքստային `console.debug`/`warn`, որպեսզի
  ձախողումը հնարավոր լինի հայտնաբերել։

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure հետկանչի սխալ՝", e);
  }
  ```

Կիրառման օրինակների համար տե՛ս `open-sse/utils/stream.ts` և `open-sse/utils/streamHandler.ts`։

---

## Ծրագրի կառուցվածքը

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

## Նոր պրովայդերի ավելացում

### Քայլ 1․ Գրանցեք պրովայդերի հաստատունները

Ավելացրեք `src/shared/constants/providers.ts`-ում․ մոդուլի բեռնման ժամանակ վավերացվում է Zod-ով։

### Քայլ 2․ Ավելացրեք կատարիչ (եթե անհրաժեշտ է հատուկ տրամաբանություն)

Ստեղծեք հիմնական կատարիչը ընդլայնող կատարիչ `open-sse/executors/your-provider.ts`-ում։

### Քայլ 3․ Ավելացրեք փոխակերպիչ (եթե ձևաչափը OpenAI չէ)

Ստեղծեք հարցման/պատասխանի փոխակերպիչներ `open-sse/translator/`-ում։

### Քայլ 4․ Ավելացրեք OAuth-ի կազմաձևում (եթե հիմնված է OAuth-ի վրա)

Ավելացրեք OAuth-ի հավատարմագրերը `src/lib/oauth/constants/oauth.ts`-ում, իսկ ծառայությունը՝ `src/lib/oauth/services/`-ում։

Եթե վերին հոսքի պրովայդերն իր հանրային CLI / դիտարկիչի փաթեթի ներսում տարածում է հանրային OAuth client_id/secret կամ Firebase Web API բանալի, **մի՛** ներդրեք այն որպես տողային լիտերալ։ Օգտագործեք `resolvePublicCred()`-ը՝ `open-sse/utils/publicCreds.ts`-ից, և `EMBEDDED_DEFAULTS`-ում ավելացրեք քողարկված բայթային գրառում։ Ամբողջ պարտադիր աշխատանքային ընթացքը փաստաթղթավորված է [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)-ում։

Մշակիչների/կատարիչների ներսում հաճախորդին հասնող սխալի հաղորդագրությունները պետք է անցնեն `buildErrorBody()` / `sanitizeErrorMessage()` ֆունկցիաներով՝ `open-sse/utils/error.ts`-ից․ երբեք չտեղադրեք չմշակված `err.stack` կամ `err.message` Response-ի մարմնում։ Տե՛ս [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)։

### Քայլ 5․ Գրանցեք մոդելները

Ավելացրեք մոդելների սահմանումները `open-sse/config/providerRegistry.ts`-ում։

### Քայլ 6․ Ավելացրեք թեստեր

Գրեք միավորային թեստեր `tests/unit/`-ում՝ առնվազն ընդգրկելով՝

- Պրովայդերի գրանցումը
- Հարցման/պատասխանի փոխակերպումը
- Սխալների մշակումը

---

## Ամրագրեք անվճար պլանը 10 րոպեում

1. Բացեք մատակարարի պաշտոնական էջը: Պատճենեք նախադասությունը կամ JSON դաշտը, որը ցույց է տալիս փոփոխությունը:
2. Գտեք տողը `open-sse/config/freeModelCatalog.data.ts` ում: Անհրաժեշտության դեպքում թարմացրեք `monthlyTokens`, `freeType` կամ IDs : Թարմացրեք `// evidence:` մեկնաբանությունը URL ով, ամսաթվով և մեջբերումով: Սահմանեք `FREE_CATALOG_CURATED_AT` ամսաթիվը, երբ ստուգել եք աղբյուրը:
3. Մի շարքի համար, որը դեռևս տրամադրում է անվճար մուտք, գործարկեք օգնականը թարմացված մատակարարի և մոդելի IDs ի և URL պաշտոնական աղբյուրի հետ:

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   JSON ավելացրեք `evidence` զանգվածին `config/quality/free-catalog-evidence.json` ում՝ փոխարինելով այդ տողի ցանկացած մուտք: Լրացրեք յուրաքանչյուր `TODO` աղբյուրի քաղվածքով, եթե պահանջվում է, ամփոփումով, սահմանափակումներով և ձեր անունով կամ GitHub բռնակով: Հեռացրեք տողի հին բանալին `debt` ից, եթե առկա է: Հեռացրեք IDs մոդելի հնացած գրառումները, որոնք հեռացվել, վերանվանվել կամ նշվել են `discontinued`:

4. Նույն PR ում թարմացրեք մատակարարի հետաքննությունը `scripts/quality/catalog-drift/manifest.json` ում: Թարմացրեք ակնկալվող արտահայտությունը կամ JSON պնդումը, `excerpt.sha256_16` և `backs` ըստ անհրաժեշտության: Ավելացրեք հետաքննություն, եթե մատակարարը չունի: Օգտագործեք հանրային GET էջի կամ API մատակարարի սեփական տիրույթում: Եթե այսօրվա աղբյուրը հակասում է կատալոգին, և շտկումը պետք է սպասել, մի փոխեք `backs` թաքցնելու համար: Այդպես ասեք թողարկման մեջ և PR նկարագրության մեջ։ Եթե խնդիրն ավարտվելուց հետո զոնդը դեռ հայտնաբերում է նույն փոփոխությունը, դետեկտորը մեկնաբանում է, որ զոնդը դեռ տեսնում է հին ելակետը:
5. Գործարկել երկու ստուգումները:

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Բացեք PR ն և ավելացրեք `Closes #<issue>` դրա նկարագրությանը:

[Հաղորդեք անվճար պլանի փոփոխության մասին](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) : Երբ խնդիրների գրումը միացված է, ամենօրյա դետեկտորը բացում է `catalog-drift` խնդիրները, որոնք յուրաքանչյուրը կարող է վերցնել:

---

## Pull Request-ի ստուգաթերթ

- [ ] Թեստերն անցնում են (`npm test`)
- [ ] Լինտինգն անցնում է (`npm run lint`)
- [ ] Կառուցումը հաջողվում է (`npm run build`)
- [ ] Նոր հանրային ֆունկցիաների և ինտերֆեյսների համար ավելացվել են TypeScript տիպեր
- [ ] Չկան կոդում ուղղակիորեն գրված գաղտնիքներ կամ պահուստային արժեքներ
- [ ] Հանրային վերին հոսքի հավատարմագրերը ներդրված են `resolvePublicCred()`-ի միջոցով (տե՛ս [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), երբեք՝ որպես լիտերալներ
- [ ] Սխալների պատասխաններն անցնում են `buildErrorBody()` / `sanitizeErrorMessage()`-ի միջոցով. պատասխանների մարմիններում չկան չմշակված stack trace-եր (տե՛ս [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Shell հրամանները (`exec` / `spawn`) կատարման ժամանակի արժեքները փոխանցում են `env`-ի միջոցով, ոչ թե տողային ինտերպոլյացիայով
- [ ] Բոլոր մուտքային տվյալները վավերացված են Zod սխեմաներով
- [ ] Օգտատերերին տեսանելի փոփոխությունների համար `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md`-ում ավելացվել է փոփոխությունների մատյանի **հատված** (տե՛ս [`changelog.d/README.md`](../../../changelog.d/README.md)). մի՛ խմբագրեք `CHANGELOG.md`-ն անմիջապես. թողարկման ժամանակ հատվածները համախմբվում են և երբեք չեն հակասում տարբեր PR-ների միջև
- [ ] Փաստաթղթերը թարմացվել են (եթե կիրառելի է)
- [ ] CodeQL-ի / Secret-Scanning-ի նոր զգուշացումներ չեն բացվել, կամ յուրաքանչյուրն անտեսվել է՝ համապատասխան `docs/security/` փաստաթղթին հղում կատարող տեխնիկական հիմնավորմամբ
- [ ] Դուստր պրոցեսներ գործարկող երթուղիները (`/api/mcp/`, `/api/cli-tools/runtime/`) դասակարգված են որպես `isLocalOnlyPath()`՝ `src/server/authz/routeGuard.ts`-ում. տե՛ս [Խիստ կանոն #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Commit-ի հաղորդագրություններում չկան AI-ի/բոտի `Co-authored-by` վերջնատողեր (Խիստ կանոն #16). մարդկային համահեղինակները, որոնց աշխատանքը վերաօգտագործվել է, նշվում են ստանդարտ `Co-authored-by: Name <email>` վերջնատողերով

---

## Թողարկումներ

Թողարկումները կառավարվում են `/generate-release` աշխատանքային հոսքի միջոցով։ Երբ ստեղծվում է նոր GitHub Release, փաթեթը GitHub Actions-ի միջոցով **ավտոմատ հրապարակվում է npm-ում**։

VPS-ում տեղակայելու համար օգտագործեք `npm run build:release` (`npm run build`-ի փոխարեն)․ այն կատարում է մաքուր
վերակառուցում, փաթեթը հավաքում է `dist/`-ում և ստեղծում `dist/BUILD_SHA` ստուգիչ ֆայլը։
Այնուհետև օգտագործեք `/deploy-vps-*-cc` հմտությունները, որոնք rsync-ի միջոցով `dist/`-ը համաժամացնում են հեռակա `app/` պանակի հետ։

---

## Օգնություն ստանալը

- **Ճարտարապետություն** Տե՛ս [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Հղում** Տե՛ս [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Անվտանգության փաստաթղթեր** ՝ [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Գործողությունների փաստաթղթեր** ՝ [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Հարցեր** ՝ [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
