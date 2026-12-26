# Contributing to OmniRoute (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

ለማበርከት ፍላጎት ስላሳዩ እናመሰግናለን! ይህ መመሪያ ለመጀመር የሚያስፈልግዎትን ሁሉ ይሸፍናል።

ለእያንዳንዱ ለውጥ ይፋዊ የሥራ ፍሰት፣ በ
[የአስተዋጽኦ ወርቃማ መንገድ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ይጀምሩ። ይህም provider፣ routing፣
UI/UX፣ i18n፣ CLI፣ database እና build/deploy ለውጦችን ከውሎቻቸው፣ ከተኮሩ ሙከራዎች፣ ከCI
ሽፋን እና ከማስታረቅ ደረጃዎች ጋር ያዛምዳል።

---

## የእድገት ማዋቀር

### ቅድመ-ሁኔታዎች

- **Node.js** `>=22.22.2 <23`፣ ወይም `>=24.0.0 <27` (የሚመከር፡ 24 LTS)
- **npm** 10 +

> **Windows በኖድ 24** የአሁኑን 24 LTS patch ልቀት ተጠቀም (ቢያንስ 24.20.0)። ቀደም ሲል የተለቀቁት ስኬታማ ሙከራዎች `--test-force-exit` ሂደቱን ሲዘጋው ፅንስ ማስወረድ ይችላሉ። የመስቀለኛ መንገድ [Windows libuv መጠገኛ](https://github.com/nodejs/node/pull/61999) ይህን የአሂድ ጊዜ ብልሽት አድራሻዎች፤ የሙከራ ማረጋገጫዎችን እና የሯጭ መውጫ ፍተሻዎችን እንደነቃ ያቆዩ።

- **ጊት**

### ክሎን እና ጫን

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ለመጫን የራሱ የጥገኝነት ዛፍ ያለው ቼክ አውት ይጠቀሙ። CI's npm ስሪትን ለማዛመድ በ [config/ci/toolchain.json](../../../config/ci/toolchain.json) ውስጥ ያለውን ፒን ይጠቀሙ።

`setup:dev` የተቆለፈውን Bun executable ያዘጋጃል፣ የተጫኑትን ቤተኛ Runtimes ያረጋግጣል፣ `.env` ያመሳስላል እና Husky hooks ይጭናል። የውህደት ክፍሉን በአገር ውስጥ ከማስኬድዎ በፊት የ OpenCode executable ያዘጋጁ።

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### የአካባቢ ተለዋዋጮች

ከአብነት `.env` ለመፍጠር `npm run env:sync` ያሂዱ ወይም የጎደሉ ግቤቶችን ያክሉ። ለአዲስ አካባቢ ማሽኑ ID ጨው ያመነጫል እና ያሉትን እሴቶች ይጠብቃል. አገልጋዩ በመጀመሪያ ጅምር ላይ የ JWT እና API ቁልፍ ሚስጥሮችን ያቀርባል።

ለልማት ቁልፍ ተለዋዋጮች

| ተለዋዋጭ                  | የልማት ነባሪ                 | መግለጫ                                                                                     |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | የአገልጋይ ወደብ                                                                               |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | ቤዝ URL ለግንባር                                                                             |
| `JWT_SECRET`           | (ጅምር ላይ የተፈጠረ)           | JWT የመፈረሚያ ሚስጥር                                                                          |
| `INITIAL_PASSWORD`     | _(ያልተቀናበረ)_              | አማራጭ የመጀመሪያ-ቡት የይለፍ ቃል; ለቦርዲንግ ጠንቋዩ እንዳልተዋቀረ ይተዉት (የአንድ ጊዜ የማስነሻ ማስመሰያ በሎፕ ሎግ ሎግ ሎግ ውስጥ) |
| `APP_LOG_LEVEL`        | `info`                   | የቃል ደረጃን ይመዝግቡ                                                                           |

### ዳሽቦርድ ቅንብሮች

ዳሽቦርዱ በአካባቢ ተለዋዋጮች በኩል ሊዋቀሩ ለሚችሉ ባህሪያት UI መቀያየሪያዎችን ያቀርባል፡-

| አካባቢን ማቀናበር   | ቀያይር         | መግለጫ                            |
| ------------- | ------------ | ------------------------------- |
| ቅንብሮች → የላቀ   | ማረም ሁነታ      | የማረም ጥያቄ ምዝግብ ማስታወሻዎችን አንቃ (UI) |
| ቅንብሮች → አጠቃላይ | የጎን አሞሌ ታይነት | Show/hide የጎን አሞሌ ክፍሎች          |

እነዚህ ቅንብሮች በመረጃ ቋቱ ውስጥ ይቀመጣሉ እና እንደገና ሲጀመሩ የ env var ነባሪዎችን በመሻር ይቀጥላሉ

### በአካባቢው መሮጥ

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

የአስተዋጽዖ አበርካች ግንባታ የማጠናቀር-ብቻ ማረጋገጫን ያከናውናል፡ ራሱን የቻለ ስርጭትን አይሰበስብም ወይም አማራጭ ቤተኛ ማሸጊያ ንብረቶችን አይገነባም። ሊላክ የሚችል ጥቅል ማረጋገጥ ሲፈልጉ መደበኛውን የምርት ግንባታ ይጠቀሙ።

### የውጤት አቀማመጥን ይገንቡ

| ማውጫ       | ይዘቶች                                                            | ክትትል ተደርጓል |
| --------- | --------------------------------------------------------------- | ---------- |
| `src/`    | የመተግበሪያ ምንጭ (TypeScript / TSX)                                  | አዎ         |
| `.build/` | መካከለኛ — `next build` ውፅዓት (gitignored፣ `distDir = .build/next`) | አይ         |
| `dist/`   | ሊላክ የሚችል ቅርቅብ — በ `assembleStandalone` ተሰብስቦ (ጊቲግኖይድ)           | አይ         |

የግንባታ ቧንቧው አንድ ነጠላ ማለፊያ ነው-

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` በተጨማሪ ሁለቱንም ማውጫዎች መጀመሪያ ያጸዳል እና `dist/BUILD_SHA` (= `git rev-parse --short HEAD`)ን እንደ ማሰማራት ታማኝነት ይጽፋል።

`npm run build:contributor` ከኋላ-ብቻ የግንባታ መገለጫ ይጠቀማል። በሚገነባበት ጊዜ ዳሽቦርድ UI ፋይሎችን ለጊዜው ያቆማል፣ API ራውተር ተቆጣጣሪዎችን ያስቀምጣቸዋል እና ከግንባታው በኋላ ኦሪጅናል ፋይሎችን ወደነበረበት ይመልሳል። በዳሽቦርድ UI ተጽዕኖ ለሚያደርጉ ለውጦች ወይም ለሙሉ ልቀት ማረጋገጫ `npm run build` ይጠቀሙ; የአስተዋጽዖ አድራጊው መገለጫ የመልቀቂያ ግንባታ ምትክ አይደለም።

> **VPS አሰማር ማስታወሻ፡-** የርቀት ምስል ማውጫ `/usr/lib/node_modules/omniroute/app/` አልተለወጠም። የማሰማራት ችሎታው የ `dist/` ይዘቶችን ወደ እሱ ያመሳስለዋል። የውስጠ-repo ግንባታ ውፅዓት መንገድ ብቻ ተንቀሳቅሷል (`app/` → `dist/`)።

ነባሪ URLs

- **ዳሽቦርድ** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## የGit የሥራ ፍሰት

> ⚠️ **በፍጹም በቀጥታ ወደ `main` commit አታድርጉ።** ሁልጊዜ feature branch-ዎችን ይጠቀሙ።
>
> **የPR base:** ንቁውን `release/vX.Y.Z` branch (`main`ን ሳይሆን) ዒላማ ያድርጉ። ስለ
> release-per-branch + tag-at-ship ሞዴል
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md)ን ይመልከቱ።

```bash
# ከንቁው release ጫፍ branch ይፍጠሩ (ምሳሌ፦ release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ለውጦችን ያድርጉ ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 የሆነ Pull Request ይክፈቱ
```

### የBranch አሰያየም

| Prefix      | ዓላማ                  |
| ----------- | -------------------- |
| `feat/`     | አዳዲስ ባህሪያት           |
| `fix/`      | የስህተት ማስተካከያዎች       |
| `refactor/` | የኮድ መዋቅር ማሻሻያ        |
| `docs/`     | የሰነድ ለውጦች            |
| `test/`     | የሙከራ ጭማሪዎች/ማስተካከያዎች  |
| `chore/`    | መሣሪያዎች፣ CI፣ ጥገኛ ጥቅሎች |

### የCommit መልዕክቶች

[Conventional Commits](https://www.conventionalcommits.org/)ን ይከተሉ፦

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8)፦ `db`፣ `sse`፣ `oauth`፣ `dashboard`፣ `api`፣ `cli`፣ `docker`፣ `ci`፣ `mcp`፣ `a2a`፣ `memory`፣ `skills`፣ `cloud-agent`፣ `guardrails`፣ `compression`፣ `auto-combo`፣ `resilience`፣ `providers`፣ `executors`፣ `translator`፣ `domain`፣ `authz`።

---

## የሩጫ ሙከራዎች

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

የሽፋን ማስታወሻዎች፡-

- `npm run test:coverage` ከመሮጥዎ በፊት `coverage/` ያጸዳል `c8` ለዋናው ክፍል የሙከራ ስብስብ የምንጭ ሽፋን ይለካል፣ `tests/**` አያካትትም እና `open-sse/**` ያካትታል።
- የእሱ `--check-coverage` ባንዲራዎች 60% statements/lines/functions/branches. ያስፈጽማሉ ይህ በ [`AGENTS.md`](../../../AGENTS.md) ውስጥ ያለው የሃርድ ደንብ 9 ፍፁም ወለል ነው እንጂ የመጎተት ጥያቄን የሚወስን ባር አይደለም።
- የማገጃው ባር የሽፋን ማጭበርበሪያ ነው፡ የ `coverage.*` መለኪያዎች በ [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ፣ በ CI ተፈርዶበታል** ሽፋን** ማረጋገጥ. የወቅቱን ዋጋዎች ከዶክ ሳይሆን ከፋይል ያንብቡ፡ መውጣቱ በ `npm run quality:ratchet -- --update` ያጠነክራቸዋል። 60% ወለሉን የሚያልፍ ሩጫ አሁንም መሮጥ ሊወድቅ ይችላል።
- በተለመደው የእድገት ማሽን ላይ ሞኖሊቲክ `npm run test:coverage` ላይጨርስ ይችላል. ሙሉው ስብስብ በአስር ጊጋባይት ጥሬ ቪ8 ሽፋን ይጽፋል፣ እና `c8` ሁሉንም በሩጫው መጨረሻ ላይ ያጠፋል። CI በዚያ መንገድ አያሄድም። እያንዳንዱ ክፍል ሻርድ የራሱን ሽፋን ያጠፋል፣ እና የሽፋን ስራው የሻርዱን ውጤት ወደ አንድ ዘገባ ያዋህዳል ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ፣ ክፍሎች "Unit cover: merged per shard" እና "The cover ratchet runs in `test-coverage`").
- የመጎተት ጥያቄን የሚወስነውን ውጤት ለማንበብ ይክፈቱት።** ሽፋን** ማረጋገጥ. የሥራው ማጠቃለያ የሽፋን ዘገባውን እና የውጤቱን ውጤት ይይዛል, እና `coverage-report` አርቲፊኬቱ `coverage-summary.json` እና `coverage-report.md` ይይዛል. ስራው የሚሰራው እያንዳንዱ ክፍል ሲሮጥ እና ሲያልፍ ብቻ ነው። በረቂቅ ጎትት ጥያቄ ላይ፣በመጎተት ጥያቄ ላይ CI ምንም ኮድ እንዳልተለወጠ ወይም ከቀይ ሻርድ በኋላ፣** ሽፋን** ምንም ማጠቃለያ ወይም ቅርስ ሳይኖር እንደ ተዘለለ ያሳያል። ኮድን የሚቀይር እና ከዚህ ማከማቻ ቅርንጫፍ የተከፈተ ረቂቅ ባልሆነ የመጎተት ጥያቄ ላይ፣ እ.ኤ.አ**PR ሽፋን አስተያየት** ስራ ሪፖርቱን እንደ አስተያየት ይለጥፋል. ሽፋን በማይሰራበት ጊዜ ያ አስተያየት የሽፋን ቅርስ አልተገኘም ይላል።
- PR በ `src/`፣ `open-sse/`፣ `electron/` ወይም `bin/` ውስጥ የምርት ኮድ ከቀየረ፣ በተመሳሳይ PR ውስጥ አውቶማቲክ ሙከራዎችን ማከል ወይም ማዘመን አለበት።
- `npm run coverage:report` ዝርዝር የፋይል-በ-ፋይል ዘገባን ከቅርብ ጊዜ የሽፋን ሂደት ያትማል
- `npm run test:coverage:legacy` ለታሪካዊ ንጽጽር የቆየውን መለኪያ ይጠብቃል።
- ደረጃውን የጠበቀ የሽፋን ማሻሻያ ፍኖተ ካርታ ለማግኘት `docs/ops/COVERAGE_PLAN.md` ይመልከቱ

### የመጎተት ጥያቄ መስፈርቶች

PR ከመክፈትዎ በፊት፣ ለቀየሩት ነገር ትኩረት የተደረገበትን ዙር ለማሄድ [አስተዋፅዖ ወርቃማ መንገድን](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ይጠቀሙ። የሙሉ ክፍል ስብስብ (በ CI ውስጥ የተከፋፈለ ፣ [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ይመልከቱ) ፣ Vitest፣ የሽፋኑ ወለል እና ራትቼት (ከላይ ያለውን "የሽፋን ማስታወሻዎችን" ይመልከቱ) እና የምርት ግንባታው CI ሃላፊነት ነው — እነሱን በአካባቢው ማስኬድ ምንም ምልክት አይጨምርም የ PR ቼኮች ቀድሞውኑ አይሰጡዎትም ፣ እና በትንሽ ማሽኖች ላይ አስተናጋጁን (#8084):

- ለውጥዎን የሚሸፍኑትን የሙከራ ፋይሎችን ያሂዱ `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint`
- የምርት ኮድ በተለወጠ ቁጥር በተመሳሳይ PR ውስጥ አውቶማቲክ ሙከራዎችን ያካትቱ ወይም ያዘምኑ
- በ `node:test` ፋይሎች ውስጥ፣ እያንዳንዱን ከፍተኛ ደረጃ `await` (እንደ `await import(...)` ያሉ) ከመጀመሪያው `test()` / `describe()` በፊት ያስቀምጡ `--test-force-exit` ስር፣ ከሱ በኋላ የተመዘገቡ ሙከራዎች በጸጥታ በጭራሽ ሊሄዱ አይችሉም (#18045፣ በ `npm run check:test-tla-order` ተፈጻሚ)
- የምርት ኮድ ሲቀየር የተቀየሩትን ወይም የተጨመሩትን የሙከራ ፋይሎችን በ PR መግለጫ ውስጥ ያካትቱ
- የፕሮጀክቱ ምስጢሮች በ CI ውስጥ ሲዋቀሩ PR ላይ ያለውን SonarQube ውጤት ይፈትሹ

አሁን ያለው የሙከራ ሁኔታ፡-** 122 ዩኒት የሙከራ ፋይሎች** መሸፈኛ፡

- የአቅራቢ ተርጓሚዎች እና የቅርጸት ልወጣ
- ተመን መገደብ፣ የወረዳ ሰባሪ እና የመቋቋም ችሎታ
- የትርጓሜ መሸጎጫ፣ ራስን አቅም፣ የሂደት ክትትል
- የውሂብ ጎታ ስራዎች እና እቅድ (21 DB ሞጁሎች)
- OAuth ፍሰቶች እና ማረጋገጫ
- API የመጨረሻ ነጥብ ማረጋገጫ (Zod v4)
- MCP የአገልጋይ መሳሪያዎች እና ወሰን ማስፈጸሚያ
- የማህደረ ትውስታ እና የችሎታ ስርዓቶች

---

## የኮድ ዘይቤ

- **ESLint** — commit ከማድረግዎ በፊት `npm run lint` ያሂዱ
- **Prettier** — commit ሲደረግ በ`lint-staged` በኩል በራስ-ሰር ቅርጸት ይሰጠዋል (2 ክፍተቶች፣ ሴሚኮሎኖች፣ ድርብ ጥቅሶች፣ የ100 ቁምፊ ስፋት፣ es5 ተከታይ ኮማዎች)
- **TypeScript** — ሁሉም የ`src/` ኮድ `.ts`/`.tsx` ይጠቀማል፤ `open-sse/` `.ts`/`.js` ይጠቀማል፤ በTSDoc (`@param`፣ `@returns`፣ `@throws`) ይመዝግቡ
- **`eval()` አይጠቀሙ** — ESLint `no-eval`፣ `no-implied-eval`፣ `no-new-func`ን ያስገድዳል
- **የZod ማረጋገጫ** — ለሁሉም የAPI ግብዓት ማረጋገጫዎች የZod v4 ንድፎችን ይጠቀሙ
- **ስያሜ**፦ ፋይሎች = camelCase/kebab-case፣ ኮምፖነንቶች = PascalCase፣ ቋሚዎች = UPPER_SNAKE

### የስህተት አያያዝ / ባዶ catch ብሎኮች

አንድን `catch` ያለማብራሪያ ፈጽሞ አይተዉ። ከሁለት ምድቦች በአንዱ ይመድቡት (ይህም
“SSE ዥረቶች ውስጥ ስህተቶችን በዝምታ ፈጽሞ አትውጡ” የሚለውን ጥብቅ ደንብ ተግባራዊ ያደርጋል)፦

- **ሆን ተብሎ የተደረገ (የራሳችን ምርጥ-ጥረት ማጽዳት/ቴሌሜትሪ)** — እዚህ ያለ ውድቀት የሚጠበቅ እና
  ጉዳት የሌለው ነው፤ የአንድ መስመር የምክንያት አስተያየት ያክሉ፣ ሎግ አያድርጉ (በእያንዳንዱ ጥያቄ ላይ ሎግ ማድረግ
  ይህ ልማድ ሊያስወግደው የሚፈልገው ጫጫታ ነው)።

  ```ts
  } catch {} // ደንበኛው ግንኙነቱን ካቋረጠ በኋላ አስቀድሞ የተዘጋ controllerን መዝጋት የሚጠበቅ ነው
  ```

- **ሎግ መደረግ ያለበት (ውጫዊ/በጠሪው የቀረበ ኮድ፣ ወይም ስህተቱን ማውጣት የቁጥጥር ፍሰቱን ሲቀይር)** — `catch`ን
  ያቆዩት (ዥረቱን እንዲያቋርጥ ፈጽሞ አይፍቀዱለት)፣ ነገር ግን ውድቀቱ ሊገኝ እንዲችል አውዳዊ `console.debug`/`warn` ያውጡ።

  ```ts
  } catch (e) {
    console.debug("[STREAM] የonFailure callback ስህተት፦", e);
  }
  ```

ለተተገበሩ ምሳሌዎች `open-sse/utils/stream.ts`ን እና `open-sse/utils/streamHandler.ts`ን ይመልከቱ።

---

## የፕሮጀክት መዋቅር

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

## አዲስ አቅራቢ ማከል

### ደረጃ 1፦ የአቅራቢ ቋሚዎችን ይመዝግቡ

ወደ `src/shared/constants/providers.ts` ያክሉ — ሞጁሉ ሲጫን በZod የሚረጋገጥ።

### ደረጃ 2፦ Executor ያክሉ (ብጁ ሎጂክ ካስፈለገ)

መሠረታዊውን executor የሚያራዝም executor በ`open-sse/executors/your-provider.ts` ውስጥ ይፍጠሩ።

### ደረጃ 3፦ Translator ያክሉ (OpenAI ያልሆነ ቅርጸት ከሆነ)

የጥያቄ/ምላሽ translators በ`open-sse/translator/` ውስጥ ይፍጠሩ።

### ደረጃ 4፦ OAuth ውቅር ያክሉ (በOAuth ላይ የተመሠረተ ከሆነ)

የOAuth ማረጋገጫ መረጃዎችን በ`src/lib/oauth/constants/oauth.ts` እና serviceን በ`src/lib/oauth/services/` ውስጥ ያክሉ።

የላይኛው አቅራቢ ይፋዊ OAuth client_id/secret ወይም Firebase Web API keyን በይፋዊ CLI / browser bundle ውስጥ የሚያሰራጭ ከሆነ፣ **እንደ string literal አያካትቱት**። `resolvePublicCred()`ን ከ`open-sse/utils/publicCreds.ts` ይጠቀሙ እና የተሸፈነ byte entry ወደ `EMBEDDED_DEFAULTS` ያክሉ። ሙሉው አስገዳጅ የሥራ ፍሰት በ[`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ውስጥ ተመዝግቧል።

በhandlers/executors ውስጥ፣ client የሚደርሱ የስህተት መልዕክቶች በ`buildErrorBody()` / `sanitizeErrorMessage()` ከ`open-sse/utils/error.ts` ማለፍ አለባቸው — ጥሬ `err.stack` ወይም `err.message`ን በResponse body ውስጥ ፈጽሞ አያስቀምጡ። [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)ን ይመልከቱ።

### ደረጃ 5፦ Modelsን ይመዝግቡ

የmodel ትርጓሜዎችን በ`open-sse/config/providerRegistry.ts` ውስጥ ያክሉ።

### ደረጃ 6፦ Tests ያክሉ

ቢያንስ የሚከተሉትን የሚሸፍኑ unit tests በ`tests/unit/` ውስጥ ይጻፉ፦

- የአቅራቢ ምዝገባ
- የጥያቄ/ምላሽ ትርጉም
- የስህተት አያያዝ

---

## በ 10 ደቂቃዎች ውስጥ ነፃ እቅድ ያስተካክሉ

1. የአቅራቢውን ኦፊሴላዊ ገጽ ይክፈቱ። ለውጡን የሚያሳየውን ዓረፍተ ነገር ወይም JSON መስክ ይቅዱ።
2. ረድፉን በ `open-sse/config/freeModelCatalog.data.ts` ውስጥ ይፈልጉ። እንደ አስፈላጊነቱ `monthlyTokens`፣ `freeType` ወይም IDs ያዘምኑ። የ `// evidence:` አስተያየትን በ URL፣ ቀን እና ጥቅስ ያዘምኑ። ምንጩን ባረጋገጡበት ቀን `FREE_CATALOG_CURATED_AT` ያዘጋጁ።
3. አሁንም ነፃ መዳረሻን ለሚሰጥ ረድፍ ረዳቱን ከዘመነው አቅራቢ እና ሞዴል IDs እና ከኦፊሴላዊው ምንጭ URL ጋር ያሂዱ።

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   ለዚያ ረድፍ ማንኛውንም ግቤት በመተካት JSON ወደ `evidence` ድርድር በ `config/quality/free-catalog-evidence.json` ያክሉ። እያንዳንዱን `TODO` ከተጠየቀ ከምንጩ የተቀነጨበ፣ ማጠቃለያ፣ ውስንነቶች፣ እና የእርስዎን ስም ወይም GitHub እጀታ ይሙሉ። ካለ የረድፉን የድሮ ቁልፍ ከ `debt` ያስወግዱ። የተወገዱ፣ የተሰየሙ ወይም `discontinued` ምልክት የተደረገባቸውን ሞዴል IDs ያረጁ መዝገቦችን ያስወግዱ።

4. በተመሳሳዩ PR የአቅራቢውን መጠይቅ በ `scripts/quality/catalog-drift/manifest.json` ያዘምኑ። የሚጠበቀውን ሀረግ ወይም JSON ማረጋገጫ፣ `excerpt.sha256_16`, እና `backs` እንደ አስፈላጊነቱ ያዘምኑ። አቅራቢው ከሌለው መጠይቅን ያክሉ። የወል GET ወደ ገጽ ወይም API በአቅራቢው በራሱ ጎራ ይጠቀሙ። የዛሬው ምንጭ ካታሎጉን የሚቃረን ከሆነ እና ማስተካከያው መጠበቅ ካለበት ለመደበቅ `backs` አይቀይሩት። በችግሩ ውስጥ እና በ PR መግለጫ ውስጥ እንዲህ ይበሉ. መመርመሪያው ችግሩ እንደተጠናቀቀ ከተዘጋ በኋላ ተመሳሳይ ለውጥ ካገኘ፣ መርማሪው አሁንም የድሮውን መነሻ መስመር እንደሚያይ አስተያየቶችን ሰጥቷል።
5. ሁለቱንም ቼኮች ያሂዱ.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR ይክፈቱ እና `Closes #<issue>` ወደ መግለጫው ያክሉ።

[ለውጡን ወደ ነጻ እቅድ ሪፖርት ያድርጉ](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) ። ጉዳይ መፃፍ ሲነቃ ዕለታዊ ፈላጊው ማንኛውም ሰው ሊያነሳቸው የሚችላቸውን `catalog-drift` ጉዳዮችን ይከፍታል።

---

## የPull Request ማረጋገጫ ዝርዝር

- [ ] ሙከራዎች ያልፋሉ (`npm test`)
- [ ] Linting ያልፋል (`npm run lint`)
- [ ] Build ይሳካል (`npm run build`)
- [ ] ለአዲስ ይፋዊ functions እና interfaces የTypeScript types ታክለዋል
- [ ] Hardcoded secrets ወይም fallback values የሉም
- [ ] ይፋዊ upstream credentials በ`resolvePublicCred()` በኩል ተካትተዋል ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ይመልከቱ)፤ በፍጹም እንደ literals አልተጻፉም
- [ ] የስህተት ምላሾች በ`buildErrorBody()` / `sanitizeErrorMessage()` በኩል ያልፋሉ — በምላሽ bodies ውስጥ raw stack traces የሉም ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ይመልከቱ)
- [ ] Shell commands (`exec` / `spawn`) የruntime valuesን በstring interpolation ሳይሆን በ`env` በኩል ያስተላልፋሉ
- [ ] ሁሉም inputs በZod schemas ተረጋግጠዋል
- [ ] በተጠቃሚ ላይ ለሚታዩ ለውጦች የChangelog **fragment** በ`changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` ስር ታክሏል ([`changelog.d/README.md`](../../../changelog.d/README.md) ይመልከቱ) — `CHANGELOG.md`ን በቀጥታ **አርትዕ አያድርጉ**፤ fragments በrelease ጊዜ ይሰባሰባሉ እና በPRs መካከል በፍጹም አይጋጩም
- [ ] Documentation ዘምኗል (አስፈላጊ ከሆነ)
- [ ] አዲስ CodeQL / Secret-Scanning alerts አልተከፈቱም፣ ወይም እያንዳንዳቸው ተዛማጅ `docs/security/` docን በሚጠቅስ ቴክኒካዊ ምክንያት ውድቅ ተደርገዋል
- [ ] Child processes የሚጀምሩ routes (`/api/mcp/`, `/api/cli-tools/runtime/`) በ`src/server/authz/routeGuard.ts` ውስጥ እንደ `isLocalOnlyPath()` ተመድበዋል — [ጥብቅ ደንብ #15](docs/security/ROUTE_GUARD_TIERS.md)ን ይመልከቱ
- [ ] በcommit messages ውስጥ የAI/bot `Co-authored-by` trailers የሉም (ጥብቅ ደንብ #16) — ሥራቸው እንደገና ጥቅም ላይ የዋለ ሰብዓዊ collaborators በመደበኛ `Co-authored-by: Name <email>` trailers እውቅና ያገኛሉ

---

## ልቀት ማውጣት

ልቀቶች በ`/generate-release` የሥራ ሂደት ይተዳደራሉ። አዲስ GitHub Release ሲፈጠር፣ ፓኬጁ በGitHub Actions አማካኝነት **በራስ-ሰር ወደ npm ይታተማል**።

ለVPS ማሰማራቶች፣ `npm run build:release`ን (`npm run build`ን ሳይሆን) ይጠቀሙ — ሙሉ ንጹሕ
ዳግም ግንባታ ያከናውናል፣ ጥቅሉን በ`dist/` ውስጥ ያዘጋጃል፣ እንዲሁም የ`dist/BUILD_SHA` ምልክት ፋይልን ይጽፋል።
ከዚያ `dist/`ን ወደ ርቀት የ`app/` ማውጫ rsync የሚያደርጉትን የ`/deploy-vps-*-cc` ክህሎቶች ይጠቀሙ።

---

## እርዳታ በማግኘት ላይ

- **አርክቴክቸር** [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) ተመልከት
- **API ማጣቀሻ** ፦ [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) ተመልከት
- **የደህንነት ሰነዶች** [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ኦፕ ሰነዶች** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **ጉዳዮች** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
