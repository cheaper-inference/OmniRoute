# Contributing to OmniRoute (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

សូមអរគុណចំពោះចំណាប់អារម្មណ៍របស់អ្នកក្នុងការចូលរួមចំណែក! មគ្គុទ្ទេសក៍នេះគ្របដណ្តប់លើអ្វីៗទាំងអស់ដែលអ្នកត្រូវការ ដើម្បីចាប់ផ្តើម។

សម្រាប់លំហូរការងារផ្លូវការតាមការផ្លាស់ប្តូរនីមួយៗ សូមចាប់ផ្តើមជាមួយ
[គន្លងស្តង់ដារសម្រាប់ការចូលរួមចំណែក](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)។ វាផ្គូផ្គងការផ្លាស់ប្តូរលើ provider, routing,
UI/UX, i18n, CLI, មូលដ្ឋានទិន្នន័យ និង build/deploy ទៅនឹងកិច្ចសន្យា ការធ្វើតេស្តជាក់លាក់ វិសាលភាព CI
និងជំហានផ្ទៀងផ្ទាត់របស់វា។

---

## ការរៀបចំការអភិវឌ្ឍន៍

### តម្រូវការជាមុន

- **Node.js** `>=22.22.2 <23` ឬ `>=24.0.0 <27` (បានណែនាំ៖ 24 LTS)
- **npm** 10 +

> **Windows ជាមួយ Node 24:** ប្រើការចេញផ្សាយបំណះ 24 LTS បច្ចុប្បន្ន (យ៉ាងហោចណាស់ 24.20.0) ។ ការចេញផ្សាយមុននេះអាចបោះបង់បន្ទាប់ពីការធ្វើតេស្តជោគជ័យនៅពេលដែល `--test-force-exit` បិទដំណើរការ។ [Windows libuv fix](https://github.com/nodejs/node/pull/61999) របស់ Node ដោះស្រាយការគាំងដំណើរការនេះ; រក្សាការអះអាងសាកល្បង និងការត្រួតពិនិត្យការចាកចេញរបស់អ្នករត់ត្រូវបានបើក។

- **ហ្គីត**

### ក្លូន និងដំឡើង

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ប្រើការដកប្រាក់ជាមួយនឹងមែកធាងអាស្រ័យរបស់ខ្លួនសម្រាប់ការដំឡើង។ ដើម្បីផ្គូផ្គងកំណែ npm របស់ CI សូមប្រើម្ជុលក្នុង [config/ci/toolchain.json](../../../config/ci/toolchain.json) ។

`setup:dev` រៀបចំ Bun ដែលអាចប្រតិបត្តិបានចាក់សោ ផ្ទៀងផ្ទាត់ពេលវេលាដំណើរការដើមដែលបានដំឡើង ធ្វើសមកាលកម្ម `.env` និងដំឡើងទំពក់ Husky ។ រៀបចំ OpenCode ដែលអាចប្រតិបត្តិបាន មុនពេលដំណើរការឈុតរួមបញ្ចូលនៅក្នុងមូលដ្ឋាន។

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### អថេរបរិស្ថាន

ដំណើរការ `npm run env:sync` ដើម្បីបង្កើត `.env` ពីគំរូ ឬបន្ថែមធាតុដែលបាត់។ វាបង្កើតអំបិល ID ម៉ាស៊ីនសម្រាប់បរិស្ថានថ្មី និងរក្សាតម្លៃដែលមានស្រាប់។ ម៉ាស៊ីនមេផ្តល់អាថ៌កំបាំងគន្លឹះ JWT និង API នៅពេលចាប់ផ្តើមដំបូង។

អថេរសំខាន់ៗសម្រាប់ការអភិវឌ្ឍន៍៖

| អថេរ                   | លំនាំដើមនៃការអភិវឌ្ឍន៍        | ការពិពណ៌នា                                                                                            |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | ច្រកម៉ាស៊ីនមេ                                                                                           |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | មូលដ្ឋាន URL សម្រាប់ផ្នែកខាងមុខ                                                                           |
| `JWT_SECRET`           | (បង្កើតនៅពេលចាប់ផ្តើម)      | JWT ចុះហត្ថលេខាសម្ងាត់                                                                                  |
| `INITIAL_PASSWORD`     | _(មិនកំណត់)_                | ពាក្យសម្ងាត់ចាប់ផ្ដើមដំបូងជាជម្រើស; ទុកឱ្យអ្នកជំនួយការបើកដំណើរការដោយមិនកំណត់ (សញ្ញាសម្ងាត់ចាប់ផ្ដើមពេលមួយក្នុងកំណត់ហេតុបិទរង្វិលជុំ) |
| `APP_LOG_LEVEL`        | `info`                   | កំណត់ហេតុកម្រិតពាក្យសំដី                                                                                    |

### ការកំណត់ផ្ទាំងគ្រប់គ្រង

ផ្ទាំងគ្រប់គ្រងផ្តល់នូវការបិទបើក UI សម្រាប់លក្ខណៈពិសេសដែលអាចត្រូវបានកំណត់រចនាសម្ព័ន្ធតាមរយៈអថេរបរិស្ថានផងដែរ៖

| ការកំណត់ទីតាំង | បិទបើក             | ការពិពណ៌នា                        |
| ---------- | ----------------- | ------------------------------- |
| ការកំណត់ →   | របៀបបំបាត់កំហុស       | បើកដំណើរការកំណត់ហេតុសំណើបំបាត់កំហុស (UI) |
| ការកំណត់ →   | ភាពមើលឃើញរបារចំហៀង | ផ្នែករបារចំហៀង Show/hide          |

ការកំណត់ទាំងនេះត្រូវបានរក្សាទុកក្នុងមូលដ្ឋានទិន្នន័យ ហើយបន្តនៅទូទាំងការចាប់ផ្តើមឡើងវិញ ដោយបដិសេធ env var defaults នៅពេលកំណត់។

### ដំណើរការក្នុងស្រុក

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

ការស្ថាបនាអ្នករួមចំណែកអនុវត្តការបញ្ជាក់តែការចងក្រងប៉ុណ្ណោះ៖ វាមិនប្រមូលផ្តុំការចែកចាយដាច់ដោយឡែក ឬបង្កើតទ្រព្យសម្បត្តិវេចខ្ចប់ដើមជាជម្រើសទេ។ ប្រើការបង្កើតផលិតកម្មធម្មតានៅពេលដែលអ្នកត្រូវការធ្វើឱ្យមានសុពលភាពនៃកញ្ចប់ដែលអាចបញ្ជូនបាន។

### បង្កើតប្លង់លទ្ធផល

| ថតឯកសារ   | មាតិកា                                                              | បានតាមដាន |
| --------- | ------------------------------------------------------------------ | --------- |
| `src/`    | ប្រភពកម្មវិធី (TypeScript / TSX)                                       | បាទ       |
| `.build/` | កម្រិតមធ្យមទិន្នផល — `next build` (gitignored, `distDir = .build/next`) | ទេ        |
| `dist/`   | បណ្តុំ — ដែលអាចដឹកជញ្ជូនបានប្រមូលផ្តុំដោយ `assembleStandalone` (gitignored)   | ទេ        |

ការសាងសង់បំពង់គឺជាច្រកតែមួយ៖

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` បន្ថែមទៀតសម្អាតថតទាំងពីរជាមុនហើយសរសេរ `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ជាការដាក់ពង្រាយបញ្ជូនភាពសុចរិត។

`npm run build:contributor` ប្រើទម្រង់ស្ថាបនាសម្រាប់តែផ្នែកខាងក្រោយប៉ុណ្ណោះ។ វារារាំងឯកសារ UI ផ្ទាំងគ្រប់គ្រងជាបណ្ដោះអាសន្ន ខណៈពេលកំពុងសាងសង់ រក្សាឧបករណ៍ដោះស្រាយផ្លូវ API និងស្ដារឯកសារដើមឡើងវិញបន្ទាប់ពីការស្ថាបនា។ ប្រើ `npm run build` សម្រាប់ការផ្លាស់ប្តូរដែលប៉ះពាល់ដល់ផ្ទាំងគ្រប់គ្រង UI ឬសម្រាប់សុពលភាពនៃការចេញផ្សាយពេញលេញ។ កម្រងព័ត៌មានអ្នករួមចំណែកមិនមែនជាការជំនួសសម្រាប់ការបង្កើតការចេញផ្សាយនោះទេ។

> **VPS ដាក់ពង្រាយចំណាំ៖** ថតរូបភាពពីចម្ងាយ `/usr/lib/node_modules/omniroute/app/` មិនផ្លាស់ប្តូរទេ។ ជំនាញដាក់ពង្រាយ rsync មាតិកានៃ `dist/` ចូលទៅក្នុងវា។ មានតែផ្លូវលទ្ធផលបង្កើត in-repo ប៉ុណ្ណោះដែលត្រូវបានផ្លាស់ប្តូរ (`app/` → `dist/`) ។

URLs លំនាំដើម៖

- **ផ្ទាំងគ្រប់គ្រង** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## លំហូរការងារ Git

> ⚠️ **កុំ commit ដោយផ្ទាល់ទៅ `main` ឱ្យសោះ។** ត្រូវប្រើ feature branches ជានិច្ច។
>
> **មូលដ្ឋាន PR៖** កំណត់គោលដៅទៅកាន់ branch `release/vX.Y.Z` ដែលកំពុងសកម្ម (មិនមែន `main`)។ សូមមើល
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) សម្រាប់ម៉ូដែល
> release-per-branch + tag-at-ship។

```bash
# បង្កើត branch ពីចំណុចចុងក្រោយនៃ release ដែលកំពុងសកម្ម (ឧទាហរណ៍៖ release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ធ្វើការផ្លាស់ប្ដូរ ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# បើក Pull Request ដោយកំណត់ base = release/v3.8.49
```

### ការដាក់ឈ្មោះ Branch

| បុព្វបទ       | គោលបំណង                  |
| ----------- | ----------------------- |
| `feat/`     | មុខងារថ្មី                 |
| `fix/`      | ការកែកំហុស                |
| `refactor/` | ការរៀបចំរចនាសម្ព័ន្ធកូដឡើងវិញ |
| `docs/`     | ការផ្លាស់ប្ដូរឯកសារ         |
| `test/`     | ការបន្ថែម/កែតម្រូវតេស្ត     |
| `chore/`    | ឧបករណ៍, CI, dependencies |

### សារ Commit

អនុវត្តតាម [Conventional Commits](https://www.conventionalcommits.org/)៖

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8)៖ `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`។

---

## ដំណើរការសាកល្បង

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

កំណត់ចំណាំគ្របដណ្តប់៖

- `npm run test:coverage` ជម្រះ `coverage/` មុនពេលដំណើរការ `c8`។ វាវាស់វែងការគ្របដណ្តប់ប្រភពសម្រាប់ឈុតតេស្តឯកតាសំខាន់ មិនរាប់បញ្ចូល `tests/**` និងរួមបញ្ចូល `open-sse/**`។
- ទង់ `--check-coverage` របស់វាអនុវត្ត 60% statements/lines/functions/branches. នោះគឺជាជាន់ដាច់ខាតនៃច្បាប់រឹង 9 ក្នុង [`AGENTS.md`](../../../AGENTS.md) មិនមែនជារបារដែលសម្រេចសំណើទាញនោះទេ។
- របារទប់ស្កាត់គឺជា ratchet គ្របដណ្តប់: រង្វាស់ `coverage.*` ក្នុង [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) វិនិច្ឆ័យដោយ CI** គ្របដណ្តប់** ពិនិត្យ។ អានតម្លៃបច្ចុប្បន្នពីឯកសារនោះ មិនមែនមកពីឯកសារទេ៖ ការចេញផ្សាយរឹតបន្តឹងពួកវាជាមួយ `npm run quality:ratchet -- --update`។ ការរត់ដែលឆ្លងកាត់ជាន់ 60% នៅតែអាចបរាជ័យ។
- នៅលើម៉ាស៊ីនអភិវឌ្ឍន៍ធម្មតា `npm run test:coverage` monolithic ប្រហែលជាមិនបញ្ចប់ទេ។ ឈុតទាំងមូលសរសេររាប់សិបជីហ្គាបៃនៃការគ្របដណ្តប់ V8 ឆៅ ហើយ `c8` បត់វាទាំងអស់នៅចុងបញ្ចប់នៃការរត់។ CI មិនដំណើរការវាតាមរបៀបនោះទេ។ ឯកតា shard នីមួយៗបត់ការគ្របដណ្ដប់របស់ខ្លួន ហើយការងារ Coverage រួមបញ្ចូលគ្នានូវលទ្ធផល shard ទៅជារបាយការណ៍មួយ ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sections "Unit coverage: merged per shard" និង "The coverage ratchet runs in `test-coverage`")។
- ដើម្បីអានលទ្ធផលដែលសម្រេចសំណើរទាញ សូមបើកវា។** គ្របដណ្តប់** ពិនិត្យ។ សេចក្តីសង្ខេបការងារមានរបាយការណ៍គ្របដណ្តប់ និងលទ្ធផល ratchet ហើយវត្ថុបុរាណ `coverage-report` មាន `coverage-summary.json` និង `coverage-report.md`។ ការងារដំណើរការតែនៅពេលដែលរាល់អង្គភាព shard រត់ហើយឆ្លងកាត់។ នៅលើសំណើទាញព្រាង លើសំណើទាញ CI ចាត់ថ្នាក់ថាមិនមានការផ្លាស់ប្តូរកូដ ឬបន្ទាប់ពី shard ក្រហម** គ្របដណ្តប់** បង្ហាញថាបានរំលង ដោយគ្មានការសង្ខេប ឬវត្ថុបុរាណ។ នៅលើសំណើរទាញដែលមិនមែនជាសេចក្តីព្រាងដែលផ្លាស់ប្តូរលេខកូដ និងត្រូវបានបើកពីសាខានៃឃ្លាំងនេះ**PR សេចក្តីអធិប្បាយគ្របដណ្តប់** ការងារប្រកាសរបាយការណ៍ជាមតិយោបល់។ នៅពេលដែលការគ្របដណ្តប់មិនដំណើរការ មតិនោះនិយាយថាវត្ថុបុរាណនៃការគ្របដណ្តប់មិនមានទេ។
- ប្រសិនបើ PR ផ្លាស់ប្តូរលេខកូដផលិតកម្មនៅក្នុង `src/`, `open-sse/`, `electron/`, ឬ `bin/` នោះវាត្រូវតែបន្ថែម ឬធ្វើបច្ចុប្បន្នភាពការធ្វើតេស្តស្វ័យប្រវត្តិនៅក្នុង PR ដូចគ្នា
- `npm run coverage:report` បោះពុម្ពរបាយការណ៍លម្អិតដោយឯកសារពីដំណើរការគ្របដណ្តប់ចុងក្រោយបំផុត។
- `npm run test:coverage:legacy` រក្សារង្វាស់ចាស់សម្រាប់ការប្រៀបធៀបជាប្រវត្តិសាស្ត្រ
- សូមមើល `docs/ops/COVERAGE_PLAN.md` សម្រាប់ផែនទីផ្លូវកែលម្អការគ្របដណ្តប់ជាដំណាក់កាល

### ទាញតម្រូវការសំណើ

មុនពេលបើក PR សូមប្រើ [ផ្លូវមាសការរួមចំណែក](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ដើម្បីដំណើរការរង្វិលជុំដែលផ្តោតអារម្មណ៍សម្រាប់អ្វីដែលអ្នកបានផ្លាស់ប្តូរ។ ឈុតឯកតាពេញលេញ ( sharded in CI, see [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, the coverage floor and ratchet (មើល "ការគ្របដណ្តប់" ខាងលើ) និងការកសាងផលិតកម្មគឺជាទំនួលខុសត្រូវរបស់ CI— ដែលដំណើរការពួកវាក្នុងមូលដ្ឋានបន្ថែមថាគ្មានសញ្ញាដែលការត្រួតពិនិត្យ PR នឹងមិនផ្តល់ឱ្យអ្នកទេ ហើយនៅលើម៉ាស៊ីនតូចៗ វាអាចឆ្អែតម៉ាស៊ីន): (#8084

- ដំណើរការឯកសារសាកល្បងដែលគ្របដណ្តប់ការផ្លាស់ប្តូររបស់អ្នក៖ `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- រត់ `npm run lint`
- រួមបញ្ចូល ឬធ្វើបច្ចុប្បន្នភាពការធ្វើតេស្តស្វ័យប្រវត្តិនៅក្នុង PR ដូចគ្នា នៅពេលណាដែលលេខកូដផលិតកម្មផ្លាស់ប្តូរ
- នៅក្នុងឯកសារ `node:test` ដាក់រាល់ `await` កម្រិតកំពូល (ដូចជា `await import(...)`) មុនពេល `test()` / `describe()` ដំបូង : នៅក្រោម `--test-force-exit` ការធ្វើតេស្តដែលបានចុះឈ្មោះបន្ទាប់ពីវាមិនដំណើរការដោយស្ងៀមស្ងាត់ (#18045; អនុវត្តដោយ `npm run check:test-tla-order`)
- រួមបញ្ចូលឯកសារសាកល្បងដែលបានផ្លាស់ប្តូរ ឬបន្ថែមនៅក្នុងការពិពណ៌នា PR នៅពេលដែលលេខកូដផលិតកម្មបានផ្លាស់ប្តូរ
- ពិនិត្យមើលលទ្ធផល SonarQube នៅលើ PR នៅពេលដែលអាថ៌កំបាំងគម្រោងត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅក្នុង CI

ស្ថានភាពសាកល្បងបច្ចុប្បន្ន៖** ឯកសារសាកល្បងចំនួន ១២២ ឯកតា** គ្របដណ្តប់៖

- អ្នកបកប្រែអ្នកផ្តល់សេវា និងការបំប្លែងទម្រង់
- ការកំណត់អត្រា ការបំបែកសៀគ្វី និងភាពធន់
- ឃ្លាំងសម្ងាត់ semantic, ភាពទន់ខ្សោយ, ការតាមដានវឌ្ឍនភាព
- ប្រតិបត្តិការមូលដ្ឋានទិន្នន័យ និងគ្រោងការណ៍ (21 ម៉ូឌុល DB )
- OAuth លំហូរ និងការផ្ទៀងផ្ទាត់
- ការផ្ទៀងផ្ទាត់ចំណុចបញ្ចប់API (Zod v4)
- ឧបករណ៍ម៉ាស៊ីនមេMCP និងការអនុវត្តវិសាលភាព
- ប្រព័ន្ធចងចាំ និងជំនាញ

---

## រចនាប័ទ្មកូដ

- **ESLint** — ដំណើរការ `npm run lint` មុនពេល commit
- **Prettier** — ត្រូវបានធ្វើទ្រង់ទ្រាយដោយស្វ័យប្រវត្តិតាមរយៈ `lint-staged` នៅពេល commit (ចន្លោះ 2, សញ្ញា semicolon, សញ្ញាសម្រង់ទ្វេ, ទទឹង 100 តួអក្សរ, សញ្ញាក្បៀសនៅខាងចុងតាម es5)
- **TypeScript** — កូដទាំងអស់ក្នុង `src/` ប្រើ `.ts`/`.tsx`; `open-sse/` ប្រើ `.ts`/`.js`; សរសេរឯកសារពន្យល់ដោយប្រើ TSDoc (`@param`, `@returns`, `@throws`)
- **ហាមប្រើ `eval()`** — ESLint អនុវត្តច្បាប់ `no-eval`, `no-implied-eval`, `no-new-func`
- **ការផ្ទៀងផ្ទាត់ដោយ Zod** — ប្រើ schema របស់ Zod v4 សម្រាប់ការផ្ទៀងផ្ទាត់ input របស់ API ទាំងអស់
- **ការដាក់ឈ្មោះ**: ឯកសារ = camelCase/kebab-case, component = PascalCase, constant = UPPER_SNAKE

### ការដោះស្រាយកំហុស / ប្លុក catch ទទេ

កុំទុក `catch` ដោយគ្មានការពន្យល់។ ចាត់ថ្នាក់វាទៅក្នុងក្រុមមួយក្នុងចំណោមពីរ (ដើម្បីអនុវត្ត
ច្បាប់តឹងរ៉ឹង «មិនត្រូវលេបកំហុសដោយស្ងៀមស្ងាត់នៅក្នុង SSE stream ឡើយ»)៖

- **ដោយចេតនា (ការសម្អាត/telemetry បែបប្រឹងប្រែងឱ្យអស់ពីលទ្ធភាពរបស់យើងផ្ទាល់)** — ការបរាជ័យនៅទីនេះត្រូវបានរំពឹងទុក និង
  មិនបង្កគ្រោះថ្នាក់ឡើយ; បន្ថែម comment មួយបន្ទាត់ដែលពន្យល់ពីហេតុផល ដោយមិនចាំបាច់ logging (ការធ្វើ logging រាល់ request គឺជា
  ទិន្នន័យរំខានដែលអនុសញ្ញានេះចង់ជៀសវាង)។

  ```ts
  } catch {} // ការបិទ controller ដែលបានបិទរួចហើយ បន្ទាប់ពី client ផ្ដាច់ការតភ្ជាប់ គឺជាអ្វីដែលបានរំពឹងទុក
  ```

- **គួរធ្វើ log (កូដខាងក្រៅ/កូដដែល caller ផ្ដល់ឱ្យ ឬការលេបកំហុសធ្វើឱ្យលំហូរនៃការគ្រប់គ្រងផ្លាស់ប្ដូរ)** — រក្សា
  catch ទុក (កុំឱ្យវាបង្អាក់ stream) ប៉ុន្តែបញ្ចេញ `console.debug`/`warn` ដែលមានបរិបទ ដើម្បីឱ្យ
  អាចស្វែងរកការបរាជ័យបាន។

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

សូមមើល `open-sse/utils/stream.ts` និង `open-sse/utils/streamHandler.ts` សម្រាប់ឧទាហរណ៍ដែលបានអនុវត្ត។

---

## រចនាសម្ព័ន្ធគម្រោង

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

## ការបន្ថែមអ្នកផ្តល់សេវាថ្មី

### ជំហានទី 1៖ ចុះឈ្មោះថេររបស់អ្នកផ្តល់សេវា

បន្ថែមទៅក្នុង `src/shared/constants/providers.ts` — ត្រូវបានផ្ទៀងផ្ទាត់ដោយ Zod នៅពេលផ្ទុកម៉ូឌុល។

### ជំហានទី 2៖ បន្ថែម Executor (ប្រសិនបើត្រូវការឡូជីខលផ្ទាល់ខ្លួន)

បង្កើត executor នៅក្នុង `open-sse/executors/your-provider.ts` ដោយពង្រីកពី executor មូលដ្ឋាន។

### ជំហានទី 3៖ បន្ថែម Translator (ប្រសិនបើមិនមែនជាទម្រង់ OpenAI)

បង្កើត translator សម្រាប់ request/response នៅក្នុង `open-sse/translator/`។

### ជំហានទី 4៖ បន្ថែមការកំណត់រចនាសម្ព័ន្ធ OAuth (ប្រសិនបើផ្អែកលើ OAuth)

បន្ថែមព័ត៌មានសម្ងាត់ OAuth នៅក្នុង `src/lib/oauth/constants/oauth.ts` និងសេវាកម្មនៅក្នុង `src/lib/oauth/services/`។

ប្រសិនបើអ្នកផ្តល់សេវាខាងដើមចែកចាយ OAuth client_id/secret សាធារណៈ ឬ Firebase Web API key នៅក្នុង CLI / browser bundle សាធារណៈរបស់ខ្លួន **កុំ** បង្កប់វាជា string literal។ ប្រើ `resolvePublicCred()` ពី `open-sse/utils/publicCreds.ts` ហើយបន្ថែមធាតុ byte ដែលបានបិទបាំងទៅក្នុង `EMBEDDED_DEFAULTS`។ លំហូរការងារចាំបាច់ពេញលេញត្រូវបានចងក្រងជាឯកសារនៅក្នុង [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)។

នៅខាងក្នុង handlers/executors សារកំហុសដែលទៅដល់ម៉ាស៊ីនភ្ញៀវត្រូវតែឆ្លងកាត់ `buildErrorBody()` / `sanitizeErrorMessage()` ពី `open-sse/utils/error.ts` — កុំដាក់ `err.stack` ឬ `err.message` ដើមនៅក្នុង Response body។ សូមមើល [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)។

### ជំហានទី 5៖ ចុះឈ្មោះម៉ូដែល

បន្ថែមនិយមន័យម៉ូដែលនៅក្នុង `open-sse/config/providerRegistry.ts`។

### ជំហានទី 6៖ បន្ថែមតេស្ត

សរសេរ unit tests នៅក្នុង `tests/unit/` ដែលយ៉ាងហោចណាស់គ្របដណ្តប់លើ៖

- ការចុះឈ្មោះអ្នកផ្តល់សេវា
- ការបម្លែង request/response
- ការដោះស្រាយកំហុស

---

## ជួសជុលគម្រោងឥតគិតថ្លៃក្នុងរយៈពេល 10 នាទី។

1. បើកទំព័រផ្លូវការរបស់អ្នកផ្តល់សេវា។ ចម្លងប្រយោគ ឬវាល JSON ដែលបង្ហាញការផ្លាស់ប្តូរ។
2. ស្វែងរកជួរនៅក្នុង `open-sse/config/freeModelCatalog.data.ts`។ ធ្វើបច្ចុប្បន្នភាព `monthlyTokens`, `freeType` ឬ IDs តាមតម្រូវការ។ ធ្វើបច្ចុប្បន្នភាពមតិយោបល់ `// evidence:` ជាមួយ URL កាលបរិច្ឆេទ និងសម្រង់។ កំណត់ `FREE_CATALOG_CURATED_AT` ទៅកាលបរិច្ឆេទដែលអ្នកបានពិនិត្យប្រភព។
3. សម្រាប់ជួរដែលនៅតែផ្តល់សិទ្ធិចូលប្រើដោយឥតគិតថ្លៃ ដំណើរការជំនួយជាមួយអ្នកផ្តល់សេវា និងម៉ូដែល IDs ដែលបានធ្វើបច្ចុប្បន្នភាព និងប្រភពផ្លូវការ URL។

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   បន្ថែម JSON ទៅអារេ `evidence` ក្នុង `config/quality/free-catalog-evidence.json` ដោយជំនួសធាតុណាមួយសម្រាប់ជួរនោះ។ បំពេញរាល់ `TODO` ជាមួយនឹងការដកស្រង់ប្រភពប្រសិនបើមានការស្នើសុំ សេចក្តីសង្ខេប ដែនកំណត់ និងឈ្មោះរបស់អ្នក ឬចំណុចទាញ GitHub ។ ដកសោចាស់របស់ជួរដេកចេញពី `debt` ប្រសិនបើមាន។ លុបកំណត់ត្រាចាស់សម្រាប់ម៉ូដែល IDs ដែលត្រូវបានដកចេញ ប្តូរឈ្មោះ ឬសម្គាល់ `discontinued`។

4. នៅក្នុង PR ដូចគ្នា ធ្វើបច្ចុប្បន្នភាពការស៊ើបអង្កេតរបស់អ្នកផ្តល់សេវានៅក្នុង `scripts/quality/catalog-drift/manifest.json`។ ធ្វើបច្ចុប្បន្នភាពឃ្លាដែលរំពឹងទុក ឬការអះអាង JSON `excerpt.sha256_16` និង `backs` តាមដែលអាចអនុវត្តបាន។ បន្ថែមការស៊ើបអង្កេតប្រសិនបើអ្នកផ្តល់សេវាមិនមាន។ ប្រើ GET សាធារណៈទៅកាន់ទំព័រ ឬ API នៅលើដែនផ្ទាល់ខ្លួនរបស់អ្នកផ្តល់សេវា។ ប្រសិនបើប្រភពថ្ងៃនេះផ្ទុយពីកាតាឡុក ហើយការជួសជុលត្រូវរង់ចាំ កុំប្តូរ `backs` ដើម្បីលាក់វា។ និយាយដូច្នេះនៅក្នុងបញ្ហានិងនៅក្នុងការពិពណ៌នា PR ។ ប្រសិនបើការស៊ើបអង្កេតនៅតែរកឃើញការផ្លាស់ប្តូរដដែល បន្ទាប់ពីបញ្ហាត្រូវបានបិទដូចដែលបានបញ្ចប់ អ្នករាវរកបានបញ្ចេញយោបល់ថាការស៊ើបអង្កេតនៅតែឃើញបន្ទាត់មូលដ្ឋានចាស់។
5. ដំណើរការការត្រួតពិនិត្យទាំងពីរ។

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. បើក PR ហើយបន្ថែម `Closes #<issue>` ទៅការពិពណ៌នារបស់វា។

[រាយការណ៍ពីការផ្លាស់ប្តូរទៅគម្រោងឥតគិតថ្លៃ](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) ។ នៅពេលដែលការសរសេរបញ្ហាត្រូវបានបើក ឧបករណ៍រាវរកប្រចាំថ្ងៃបើកបញ្ហា `catalog-drift` ដែលនរណាម្នាក់អាចយកបាន។

---

## បញ្ជីត្រួតពិនិត្យ Pull Request

- [ ] ការធ្វើតេស្តជោគជ័យ (`npm test`)
- [ ] ការត្រួតពិនិត្យ Lint ជោគជ័យ (`npm run lint`)
- [ ] ការ Build ជោគជ័យ (`npm run build`)
- [ ] បានបន្ថែម TypeScript types សម្រាប់ public functions និង interfaces ថ្មី
- [ ] មិនមាន secrets ឬ fallback values ដែលសរសេរបង្កប់ដោយផ្ទាល់
- [ ] បានបង្កប់ public upstream credentials តាមរយៈ `resolvePublicCred()` (សូមមើល [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)) ដោយមិនប្រើ literals ជាដាច់ខាត
- [ ] Error responses ត្រូវបានបញ្ជូនតាមរយៈ `buildErrorBody()` / `sanitizeErrorMessage()` — មិនមាន raw stack traces នៅក្នុង response bodies ទេ (សូមមើល [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Shell commands (`exec` / `spawn`) បញ្ជូន runtime values តាមរយៈ `env` មិនមែនតាមរយៈ string interpolation ទេ
- [ ] inputs ទាំងអស់ត្រូវបានផ្ទៀងផ្ទាត់ដោយប្រើ Zod schemas
- [ ] បានបន្ថែម **fragment** នៃ Changelog នៅក្រោម `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` សម្រាប់ការផ្លាស់ប្តូរដែលប៉ះពាល់ដល់អ្នកប្រើប្រាស់ (សូមមើល [`changelog.d/README.md`](../../../changelog.d/README.md)) — **កុំ**កែសម្រួល `CHANGELOG.md` ដោយផ្ទាល់; fragments ត្រូវបានបូកបញ្ចូលគ្នានៅពេលចេញផ្សាយ ហើយមិនបង្កឱ្យមាន conflicts រវាង PRs ទេ
- [ ] បានធ្វើបច្ចុប្បន្នភាពឯកសារ (ប្រសិនបើអាចអនុវត្តបាន)
- [ ] មិនបានបង្កើត CodeQL / Secret-Scanning alerts ថ្មី ឬ alert នីមួយៗត្រូវបានបដិសេធដោយមានហេតុផលបច្ចេកទេសយោងទៅឯកសារ `docs/security/` ដែលពាក់ព័ន្ធ
- [ ] Routes ដែលបង្កើត child processes (`/api/mcp/`, `/api/cli-tools/runtime/`) ត្រូវបានចាត់ថ្នាក់ជា `isLocalOnlyPath()` នៅក្នុង `src/server/authz/routeGuard.ts` — សូមមើល [ច្បាប់តឹងរ៉ឹង #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] មិនមាន AI/bot `Co-authored-by` trailers នៅក្នុង commit messages ទេ (ច្បាប់តឹងរ៉ឹង #16) — human collaborators ដែលស្នាដៃរបស់ពួកគេត្រូវបានប្រើឡើងវិញ ត្រូវបានផ្តល់កិត្តិយសដោយប្រើ trailers ស្តង់ដារ `Co-authored-by: Name <email>`

---

## ការចេញផ្សាយ

ការចេញផ្សាយត្រូវបានគ្រប់គ្រងតាមរយៈ workflow `/generate-release`។ នៅពេល GitHub Release ថ្មីត្រូវបានបង្កើត package នឹងត្រូវបាន **បោះពុម្ពផ្សាយទៅ npm ដោយស្វ័យប្រវត្តិ** តាមរយៈ GitHub Actions។

សម្រាប់ការដាក់ឱ្យដំណើរការលើ VPS សូមប្រើ `npm run build:release` (មិនមែន `npm run build` ទេ) — វាធ្វើការស្ថាបនាឡើងវិញពីសូន្យ រៀបចំ bundle ទៅក្នុង `dist/` និងសរសេរ sentinel `dist/BUILD_SHA`។
បន្ទាប់មក ប្រើ skills `/deploy-vps-*-cc` ដែលប្រើ rsync ដើម្បីធ្វើសមកាលកម្ម `dist/` ទៅកាន់ថត `app/` នៅលើម៉ាស៊ីនពីចម្ងាយ។

---

## ការទទួលបានជំនួយ

- **ស្ថាបត្យកម្ម** ៖ សូមមើល [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API ឯកសារយោង** ៖ សូមមើល [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **ឯកសារសុវត្ថិភាព** ៖ [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ឯកសារ Ops** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **បញ្ហា** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
