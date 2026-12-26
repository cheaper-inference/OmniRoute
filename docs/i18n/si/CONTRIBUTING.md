# Contributing to OmniRoute (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

දායක වීමට ඔබ දක්වන උනන්දුවට ස්තුතියි! ආරම්භ කිරීමට ඔබට අවශ්ය සියල්ල මෙම මාර්ගෝපදේශය ආවරණය කරයි.

එක් එක් වෙනස්කම සඳහා වන නිල කාර්ය ප්රවාහය සඳහා,
[දායකත්ව ප්රධාන මාර්ගය](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) වෙතින් ආරම්භ කරන්න. එය provider, routing,
UI/UX, i18n, CLI, database, සහ build/deploy වෙනස්කම් ඒවායේ ගිවිසුම්, ඉලක්කගත පරීක්ෂණ, CI
ආවරණය, සහ ප්රතිසන්ධාන පියවර සමඟ සිතියම්ගත කරයි.

---

## සංවර්ධන සැකසුම

### පූර්වාවශ්යතාවයන්

- **Node.js** `>=22.22.2 <23`, හෝ `>=24.0.0 <27` (නිර්දේශිත: 24 LTS)
- **npm** 10 +

> **Node 24 සමඟ Windows :** වත්මන් 24 LTS පැච් නිකුතුව භාවිතා කරන්න (අවම වශයෙන් 24.20.0). `--test-force-exit` ක්‍රියාවලිය වසා දැමූ විට සාර්ථක පරීක්‍ෂණවලින් පසු පෙර නිකුත් කිරීම් නවතා දැමිය හැක. Node හි [Windows libuv නිවැරදි කිරීම](https://github.com/nodejs/node/pull/61999) මෙම ධාවන කාල බිඳවැටීම ආමන්ත්‍රණය කරයි; පරීක්ෂණ ප්‍රකාශයන් සහ ධාවන පිටවීමේ චෙක්පත් සක්‍රීය කර තබා ගන්න.

- **Git**

### ක්ලෝන කර ස්ථාපනය කරන්න

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ස්ථාපනය සඳහා එහිම පරායත්ත ගසක් සහිත පිටවීමක් භාවිතා කරන්න. CI හි npm අනුවාදයට ගැළපීමට, [config/ci/toolchain.json](../../../config/ci/toolchain.json) හි පින් එක භාවිතා කරන්න.

`setup:dev` අගුලු දැමූ Bun ක්‍රියාත්මක කළ හැකි, ස්ථාපිත ස්වදේශීය ධාවන කාල සත්‍යාපනය කරයි, `.env` සමමුහුර්ත කරයි, සහ Husky කොකු ස්ථාපනය කරයි. ඒකාබද්ධතා කට්ටලය දේශීයව ධාවනය කිරීමට පෙර OpenCode ක්‍රියාත්මක කළ හැකි එක සකස් කරන්න.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### පාරිසරික විචල්යයන්

අච්චුවෙන් `.env` සෑදීමට හෝ නැතිවූ ඇතුළත් කිරීම් එක් කිරීමට `npm run env:sync` ධාවනය කරන්න. එය නව පරිසරයක් සඳහා යන්ත්‍රය ID ලුණු ජනනය කරන අතර පවතින අගයන් ආරක්ෂා කරයි. සේවාදායකය පළමු ආරම්භයේදීම JWT සහ API ප්‍රධාන රහස් සපයයි.

සංවර්ධනය සඳහා ප්රධාන විචල්යයන්:

| විචල්ය                   | සංවර්ධන පෙරනිමිය            | විස්තරය                                                                                         |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | සේවාදායක වරාය                                                                                 |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | ඉදිරිපස සඳහා URL පදනම                                                                           |
| `JWT_SECRET`           | (ආරම්භයේදී ජනනය කරන ලදී)    | JWT අත්සන් කිරීමේ රහස                                                                             |
| `INITIAL_PASSWORD`     | _(නොසකසා ඇත)_            | විකල්ප පළමු ඇරඹුම් මුරපදය; ඇතුල් වීමේ විශාරදයා සඳහා නොසකසා තබන්න (ලොග් ඕෆ්-ලූප්බැක් තුළ එක්-වරක් බූට්ස්ට්‍රැප් ටෝකනය) |
| `APP_LOG_LEVEL`        | `info`                   | ලොග් වාචික මට්ටම                                                                                 |

### උපකරණ පුවරු සැකසීම්

පරිසර විචල්‍යයන් හරහා වින්‍යාසගත කළ හැකි විශේෂාංග සඳහා උපකරණ පුවරුව UI ටොගල් සපයයි:

| ස්ථානය සැකසීම    | ටොගල් කරන්න       | විස්තරය                             |
| -------------- | --------------- | --------------------------------- |
| සැකසීම් → උසස්    | නිදොස් කිරීමේ මාදිලිය | දෝශ නිරාකරණ ඉල්ලීම් ලොග සබල කරන්න (UI) |
| සැකසුම් → සාමාන්ය | පැති තීරු දෘශ්‍යතාව | Show/hide පැති තීරු කොටස්             |

මෙම සිටුවම් දත්ත සමුදායේ ගබඩා කර ඇති අතර නැවත ආරම්භ කිරීම් හරහා පවතිනු ඇත, සැකසූ විට env var පෙරනිමිය ඉක්මවා යයි.

### දේශීයව ධාවනය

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

දායක ගොඩ නැගීම සම්පාදනය-පමණක් වලංගු කිරීම සිදු කරයි: එය ස්වාධීන බෙදාහැරීම එකලස් නොකරයි හෝ විකල්ප දේශීය ඇසුරුම් වත්කම් ගොඩනඟන්නේ නැත. ඔබට නැව්ගත කළ හැකි බණ්ඩලය වලංගු කිරීමට අවශ්‍ය විට නිත්‍ය නිෂ්පාදන ගොඩනැගීම භාවිතා කරන්න.

### නිමැවුම් පිරිසැලසුම සාදන්න

| නාමාවලිය   | අන්තර්ගතය                                                              | ලුහුබැඳ ගියේය |
| --------- | -------------------------------------------------------------------- | ---------- |
| `src/`    | යෙදුම් මූලාශ්රය (TypeScript / TSX)                                       | ඔව්         |
| `.build/` | අතරමැදි — `next build` ප්‍රතිදානය (gitignored, `distDir = .build/next`) | නැත        |
| `dist/`   | `assembleStandalone` මගින් එකලස් කරන ලද නැව්ගත කළ හැකි — මිටියක් (ගිටිනොර්ඩ්)    | නැත        |

ගොඩනැගීමේ නල මාර්ගය තනි පාස් එකකි:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` අතිරේකව මුලින්ම නාමාවලි දෙකම පිරිසිදු කරන අතර `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) යෙදවුම් අඛණ්ඩතා සෙන්ටිනල් ලෙස ලියයි.

`npm run build:contributor` පසුබිම්-පමණක් ගොඩනැගීමේ පැතිකඩ භාවිතා කරයි. එය තනන අතරතුර උපකරණ පුවරුව UI ගොනු තාවකාලිකව stubs කරයි, API මාර්ග හසුරුවන්නා තබා ගනී, සහ ගොඩනැගීමෙන් පසු මුල් ගොනු ප්‍රතිසාධනය කරයි. උපකරණ පුවරුව UI බලපාන වෙනස්කම් සඳහා හෝ සම්පූර්ණ නිකුතුව වලංගු කිරීම සඳහා `npm run build` භාවිතා කරන්න; දායක පැතිකඩ නිකුතු ගොඩනැගීම සඳහා ආදේශකයක් නොවේ.

> **VPS යෙදවීමේ සටහන:** දුරස්ථ රූප නාමාවලිය `/usr/lib/node_modules/omniroute/app/` නොවෙනස්ව ඇත. යෙදවීමේ කුසලතා `dist/` හි අන්තර්ගතය එයට සමමුහුර්ත කරයි. ඉන්-රෙපෝ ගොඩනැගීමේ ප්‍රතිදාන මාර්ගය පමණක් ගෙන යන ලදී (`app/` → `dist/`).

පෙරනිමි URLs:

- **උපකරණ පුවරුව** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git කාර්ය ප්රවාහය

> ⚠️ **කිසිවිටෙකත් සෘජුව `main` වෙත commit නොකරන්න.** සෑමවිටම feature branches භාවිත කරන්න.
>
> **PR පදනම:** සක්රිය `release/vX.Y.Z` branch එක ඉලක්ක කරන්න (`main` නොවේ).
> එක්-branch-එකකට-release + නිකුත් කිරීමේදී-tag යෙදීමේ ආකෘතිය සඳහා
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) බලන්න.

```bash
# සක්රිය release අග්රයෙන් branch එක සාදන්න (උදාහරණය: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... වෙනස්කම් සිදු කරන්න ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 ලෙස Pull Request එකක් විවෘත කරන්න
```

### Branch නම් කිරීම

| Prefix      | අරමුණ                    |
| ----------- | ----------------------- |
| `feat/`     | නව විශේෂාංග              |
| `fix/`      | දෝෂ නිවැරදි කිරීම්           |
| `refactor/` | කේතය ප්රතිව්යුහගත කිරීම       |
| `docs/`     | ලේඛන වෙනස්කම්             |
| `test/`     | පරීක්ෂණ එක් කිරීම්/නිවැරදි කිරීම්  |
| `chore/`    | මෙවලම්, CI, dependencies |

### Commit පණිවිඩ

[Conventional Commits](https://www.conventionalcommits.org/) අනුගමනය කරන්න:

```
feat: provider ඇමතුම් සඳහා circuit breaker එකක් එක් කරන්න
fix: JWT secret සත්යාපනයේ අන්ත අවස්ථාව විසඳන්න
docs: PII ආරක්ෂාව සමඟ SECURITY.md යාවත්කාලීන කරන්න
test: observability unit tests එක් කරන්න
refactor(db): rate limit වගු ඒකාබද්ධ කරන්න
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## ධාවන පරීක්ෂණ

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

ආවරණ සටහන්:

- `npm run test:coverage` `c8` ධාවනය කිරීමට පෙර `coverage/` ඉවත් කරයි. එය ප්‍රධාන ඒකක පරීක්ෂණ කට්ටලය සඳහා මූලාශ්‍ර ආවරණය මනින අතර, `tests/**` බැහැර කරයි, සහ `open-sse/**` ඇතුළත් වේ.
- එහි `--check-coverage` කොඩි 60% statements/lines/functions/branches. බලාත්මක කරයි, එය [`AGENTS.md`](../../../AGENTS.md) හි දෘඪ රීති 9 හි පරම තට්ටුව මිස ඇදීමේ ඉල්ලීමක් තීරණය කරන තීරුව නොවේ.
- අවහිර කිරීමේ තීරුව යනු ආවරණ රැට්ටුවයි: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) හි `coverage.*` මෙට්‍රික්ස්, CI මගින් විනිශ්චය කරනු ලැබේ** ආවරණය** පරීක්ෂා කරන්න. එම ගොනුවෙන් වත්මන් අගයන් කියවන්න, ලේඛනයකින් නොවේ: නිකුතුව ඒවා `npm run quality:ratchet -- --update` සමඟ තද කරයි. 60% තට්ටුව පසු කරන ධාවන තරඟයක් තවමත් අසාර්ථක විය හැක.
- සාමාන්‍ය සංවර්ධන යන්ත්‍රයක මොනොලිතික් `npm run test:coverage` අවසන් නොවිය හැක. සම්පූර්ණ කට්ටලය ගිගාබයිට් දස දහස් ගණනක් අමු V8 ආවරණයක් ලියන අතර, `c8` ධාවනය අවසානයේ ඒ සියල්ල නැමෙයි. CI ඒක එහෙම දුවන්නේ නෑ. සෑම ඒකක ෂර්ඩ් එකක්ම තමන්ගේම ආවරණය නවන අතර, ආවරණ කාර්යය ෂර්ඩ් ප්‍රතිඵල එක් වාර්තාවකට ඒකාබද්ධ කරයි ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), කොටස් "ඒකක ආවරණය: එක් කොටසකට ඒකාබද්ධ" සහ "ආවරණ රැට්චෙට් `test-coverage` හි ධාවනය වේ").
- ඇදීමේ ඉල්ලීමක් තීරණය කරන ප්‍රතිඵලය කියවීමට, එය විවෘත කරන්න** ආවරණය** පරීක්ෂා කරන්න. රැකියා සාරාංශය ආවරණ වාර්තාව සහ රැට්චෙට් ප්‍රතිඵලය දරයි, `coverage-report` පුරාවස්තු `coverage-summary.json` සහ `coverage-report.md` දරයි. ජොබ් එක දුවන්නේ හැම Unit shard එකක්ම දුවලා පාස් උනාම විතරයි. කෙටුම්පත් අදින්න ඉල්ලීමක් මත, ඇදීමේ ඉල්ලීමක් මත CI කේත වෙනස්වීම් නොමැති ලෙස වර්ගීකරණය කරයි, නැතහොත් රතු කැබැල්ලකට පසුව,** ආවරණය** සාරාංශයක් හෝ කෞතුක භාණ්ඩයක් නොමැතිව මඟ හැරුණු ලෙස පෙන්වයි. කේතය වෙනස් කරන කෙටුම්පතක් නොවන ඇදීමේ ඉල්ලීමක් මත මෙම ගබඩාවේ ශාඛාවකින් විවෘත කරන ලදී**PR ආවරණ අදහස** job වාර්තාව comment එකක් ලෙස පළ කරයි. ආවරණය ක්‍රියාත්මක නොවූ විට, එම කමෙන්ටුව පවසන්නේ ආවරණ පුරාවස්තුව නොතිබූ බවයි.
- PR `src/`, `open-sse/`, `electron/`, හෝ `bin/` හි නිෂ්පාදන කේතය වෙනස් කරන්නේ නම්, එය එම PR තුළම ස්වයංක්‍රීය පරීක්ෂණ එකතු කිරීම හෝ යාවත්කාලීන කිරීම කළ යුතුය.
- `npm run coverage:report` නවතම ආවරණ ධාවනයෙන් සවිස්තරාත්මක ගොනුවෙන් ගොනු වාර්තාව මුද්‍රණය කරයි
- `npm run test:coverage:legacy` ඓතිහාසික සංසන්දනය සඳහා පැරණි මෙට්රික් සංරක්ෂණය කරයි
- අදියර ආවරණය වැඩිදියුණු කිරීමේ මාර්ග සිතියම සඳහා `docs/ops/COVERAGE_PLAN.md` බලන්න

### අදින්න ඉල්ලීම් අවශ්‍යතා

PR එකක් විවෘත කිරීමට පෙර, ඔබ වෙනස් කළ දේ සඳහා නාභිගත ලූපය ධාවනය කිරීමට [දායක ස්වර්ණමය මාර්ගය](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) භාවිතා කරන්න. සම්පූර්ණ ඒකක කට්ටලය ( CI, බලන්න [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, ආවරණ තට්ටුව සහ රැට්චෙට් (ඉහත "ආවරණ සටහන්" බලන්න), සහ නිෂ්පාදන ගොඩනැගීම CI ගේ වගකීම වේ — ඒවා දේශීයව ධාවනය කිරීම PR චෙක්පත් ඔබට දැනටමත් ලබා#8084 සංඥාවක් එකතු නොකරයි, සහ කුඩා යන්ත්‍ර මත එය සංතෘප්ත කළ හැක:

- ඔබගේ වෙනස් කිරීම ආවරණය කරන පරීක්ෂණ ගොනු ධාවනය කරන්න: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` ධාවනය කරන්න
- නිෂ්පාදන කේතය වෙනස් වන විට එකම PR තුළ ස්වයංක්‍රීය පරීක්ෂණ ඇතුළත් කරන්න හෝ යාවත්කාලීන කරන්න
- `node:test` ගොනු වල, සෑම ඉහළ මට්ටමේ `await` ( `await import(...)` වැනි) පළමු `test()` / `describe()` ට පෙර දමන්න: `--test-force-exit` යටතේ, පසුව ලියාපදිංචි කළ පරීක්ෂණ කිසිදා නිහඬව ධාවනය කළ නොහැක (#18045; `npm run check:test-tla-order` මගින් බලාත්මක කර ඇත)
- නිෂ්පාදන කේතය වෙනස් වූ විට PR විස්තරය තුළ වෙනස් කරන ලද හෝ එකතු කරන ලද පරීක්ෂණ ගොනු ඇතුළත් කරන්න
- ව්‍යාපෘති රහස් CI හි වින්‍යාස කර ඇති විට PR මත SonarQube ප්‍රතිඵලය පරීක්ෂා කරන්න

වත්මන් පරීක්ෂණ තත්ත්වය:** ඒකක 122 පරීක්ෂණ ගොනු** ආවරණය:

- සැපයුම්කරු පරිවර්තකයන් සහ ආකෘති පරිවර්තනය
- අනුපාත සීමා කිරීම, පරිපථ කඩනය සහ ඔරොත්තු දීමේ හැකියාව
- අර්ථකථන හැඹිලිය, idempotency, ප්‍රගති ලුහුබැඳීම
- දත්ත සමුදා මෙහෙයුම් සහ යෝජනා ක්‍රමය ( DB මොඩියුල 21)
- OAuth ප්‍රවාහ සහ සත්‍යාපනය
- API අන්ත ලක්ෂ්‍යය වලංගුකරණය (Zod v4)
- MCP සේවාදායක මෙවලම් සහ විෂය පථය බලාත්මක කිරීම
- මතකය සහ කුසලතා පද්ධති

---

## කේත ශෛලිය

- **ESLint** — commit කිරීමට පෙර `npm run lint` ධාවනය කරන්න
- **Prettier** — commit කිරීමේදී `lint-staged` හරහා ස්වයංක්රීයව ආකෘතිගත කෙරේ (හිස්තැන් 2ක්, අර්ධවිරාම, ද්විත්ව උද්ධෘත ලකුණු, අක්ෂර 100ක පළල, es5 trailing commas)
- **TypeScript** — සියලුම `src/` කේත `.ts`/`.tsx` භාවිත කරයි; `open-sse/` විසින් `.ts`/`.js` භාවිත කරයි; TSDoc (`@param`, `@returns`, `@throws`) මඟින් ලේඛනගත කරන්න
- **`eval()` භාවිත නොකරන්න** — ESLint මඟින් `no-eval`, `no-implied-eval`, `no-new-func` බලාත්මක කරයි
- **Zod වලංගුකරණය** — සියලුම API ආදාන වලංගුකරණය සඳහා Zod v4 schemas භාවිත කරන්න
- **නාමකරණය**: ගොනු = camelCase/kebab-case, සංරචක = PascalCase, නියතයන් = UPPER_SNAKE

### දෝෂ හැසිරවීම / හිස් catch blocks

කිසිවිටෙකත් පැහැදිලි කිරීමකින් තොරව `catch` එකක් තබන්න එපා. එය කාණ්ඩ දෙකෙන් එකකට වර්ගීකරණය කරන්න (මෙය
"SSE streams තුළ දෝෂ කිසිවිටෙකත් නිහඬව නොසලකා හරින්න" යන දැඩි රීතිය ක්රියාත්මක කරයි):

- **චේතනාන්විත (අපගේම best-effort පිරිසිදු කිරීම/ටෙලිමෙට්රි)** — මෙහි අසාර්ථක වීමක් අපේක්ෂිත සහ
  හානිකර නොවන දෙයකි; තනි පේළියක හේතු දැක්වීමේ comment එකක් එක් කරන්න, logging නොකරන්න (සෑම request එකකදීම logging කිරීමෙන්
  ඇතිවන අනවශ්ය ඝෝෂාව මෙම සම්මුතිය මඟින් වළක්වයි).

  ```ts
  } catch {} // client විසන්ධි වූ පසු දැනටමත් වැසූ controller එකක් වසා දැමීමට උත්සාහ කිරීම අපේක්ෂිතය
  ```

- **Log කළ යුතුය (බාහිර/caller විසින් සපයන ලද කේතය, හෝ නොසලකා හැරීමෙන් control flow වෙනස් වේ)** — stream එක
  බිඳ දැමීමට කිසිවිටෙකත් ඉඩ නොදෙමින් catch එක තබා ගන්න, නමුත් අසාර්ථකත්වය සොයාගත හැකි වන පරිදි සන්දර්භානුකූල `console.debug`/`warn` එකක්
  නිකුත් කරන්න.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback දෝෂය:", e);
  }
  ```

යොදා ඇති උදාහරණ සඳහා `open-sse/utils/stream.ts` සහ `open-sse/utils/streamHandler.ts` බලන්න.

---

## ව්යාපෘති ව්යුහය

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

## නව සපයන්නෙකු එක් කිරීම

### පියවර 1: සපයන්නාගේ නියත ලියාපදිංචි කරන්න

`src/shared/constants/providers.ts` වෙත එක් කරන්න — මොඩියුලය පූරණය වන විට Zod මඟින් වලංගු කෙරේ.

### පියවර 2: ක්රියාත්මක කරන්නෙකු එක් කරන්න (අභිරුචි තර්කනය අවශ්ය නම්)

මූලික ක්රියාත්මක කරන්නා විස්තාරණය කරමින් `open-sse/executors/your-provider.ts` තුළ ක්රියාත්මක කරන්නෙකු සාදන්න.

### පියවර 3: පරිවර්තකයෙකු එක් කරන්න (OpenAI නොවන ආකෘතියක් නම්)

`open-sse/translator/` තුළ ඉල්ලීම්/ප්රතිචාර පරිවර්තක සාදන්න.

### පියවර 4: OAuth වින්යාසය එක් කරන්න (OAuth-පාදක නම්)

`src/lib/oauth/constants/oauth.ts` තුළ OAuth අක්තපත්ර සහ `src/lib/oauth/services/` තුළ සේවාව එක් කරන්න.

ඉහළ මට්ටමේ සපයන්නා එහි පොදු CLI / බ්රවුසර බණ්ඩලය තුළ පොදු OAuth client_id/secret එකක් හෝ Firebase Web API යතුරක් බෙදා හරින්නේ නම්, එය තන්තු ලිටරලයක් ලෙස කේතයට **ඇතුළත් නොකරන්න**. `open-sse/utils/publicCreds.ts` වෙතින් `resolvePublicCred()` භාවිත කර `EMBEDDED_DEFAULTS` වෙත ආවරණය කළ බයිට් ප්රවේශයක් එක් කරන්න. සම්පූර්ණ අනිවාර්ය කාර්ය ප්රවාහය [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) තුළ ලේඛනගත කර ඇත.

හසුරුවන්නන්/ක්රියාත්මක කරන්නන් තුළ, සේවාලාභියා වෙත ළඟා වන දෝෂ පණිවිඩ `open-sse/utils/error.ts` වෙතින් වන `buildErrorBody()` / `sanitizeErrorMessage()` හරහා යැවිය යුතුය — අමු `err.stack` හෝ `err.message` කිසිවිටෙක Response බොඩියක නොතබන්න. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) බලන්න.

### පියවර 5: ආකෘති ලියාපදිංචි කරන්න

`open-sse/config/providerRegistry.ts` තුළ ආකෘති නිර්වචන එක් කරන්න.

### පියවර 6: පරීක්ෂණ එක් කරන්න

අවම වශයෙන් පහත දෑ ආවරණය වන පරිදි `tests/unit/` තුළ ඒකක පරීක්ෂණ ලියන්න:

- සපයන්නා ලියාපදිංචි කිරීම
- ඉල්ලීම්/ප්රතිචාර පරිවර්තනය
- දෝෂ හැසිරවීම

---

## මිනිත්තු 10 කින් නොමිලේ සැලැස්මක් සකස් කරන්න

1. සපයන්නාගේ නිල පිටුව විවෘත කරන්න. වෙනස පෙන්වන වාක්‍ය හෝ JSON ක්ෂේත්‍රය පිටපත් කරන්න.
2. `open-sse/config/freeModelCatalog.data.ts` හි පේළිය සොයන්න. අවශ්‍ය පරිදි `monthlyTokens`, `freeType`, හෝ IDs යාවත්කාලීන කරන්න. `// evidence:` අදහස URL, දිනය සහ උපුටා දැක්වීම සමඟ යාවත්කාලීන කරන්න. ඔබ මූලාශ්‍රය පරීක්ෂා කළ දිනයට `FREE_CATALOG_CURATED_AT` සකසන්න.
3. තවමත් නොමිලේ ප්‍රවේශය ලබා දෙන පේළියක් සඳහා, යාවත්කාලීන කරන ලද සැපයුම්කරු සහ මාදිලිය IDs සහ නිල මූලාශ්‍රය URL සමඟ සහායකයා ධාවනය කරන්න.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   එම පේළිය සඳහා ඕනෑම ප්‍රවේශයක් ප්‍රතිස්ථාපනය කරමින් `config/quality/free-catalog-evidence.json` හි `evidence` අරාවට JSON එක් කරන්න. සෑම `TODO` එකක්ම ඉල්ලන්නේ නම් මූලාශ්‍ර උපුටා ගැනීම, සාරාංශයක්, සීමාවන් සහ ඔබේ නම හෝ GitHub හසුරුව පුරවන්න. පේළියේ පැරණි යතුර තිබේ නම් `debt` වෙතින් ඉවත් කරන්න. ආකෘති IDs සඳහා ඉවත් කරන ලද, නැවත නම් කරන ලද හෝ `discontinued` ලෙස සලකුණු කරන ලද පරණ වාර්තා ඉවත් කරන්න.

4. එම PR තුළම, සපයන්නාගේ පරීක්ෂණය `scripts/quality/catalog-drift/manifest.json` හි යාවත්කාලීන කරන්න. අපේක්ෂිත වාක්‍ය ඛණ්ඩය හෝ JSON ප්‍රකාශය, `excerpt.sha256_16`, සහ `backs` අදාළ වන පරිදි යාවත්කාලීන කරන්න. සපයන්නාට කිසිවක් නොමැති නම් පරීක්ෂණයක් එක් කරන්න. පොදු GET පිටුවකට හෝ සැපයුම්කරුගේම වසමෙහි API භාවිතා කරන්න. අද මූලාශ්‍රය නාමාවලියට පටහැනි නම් සහ නිවැරදි කිරීම සඳහා රැඳී සිටිය යුතු නම්, එය සැඟවීමට `backs` වෙනස් නොකරන්න. ගැටලුවේ සහ PR විස්තරයේ එසේ කියන්න. ගැටලුවක් සම්පූර්ණ කර අවසන් වූ පසුවත් පරීක්ෂණය එකම වෙනස හඳුනා ගන්නේ නම්, අනාවරකය ප්‍රකාශ කරන්නේ පරීක්ෂණය තවමත් පැරණි මූලික රේඛාව දකින බවයි.
5. චෙක්පත් දෙකම ක්රියාත්මක කරන්න.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR විවෘත කර එහි විස්තරයට `Closes #<issue>` එක් කරන්න.

[නොමිලේ සැලසුමකට වෙනසක් වාර්තා කරන්න](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). ගැටළු ලිවීම සක්‍රීය කළ විට, දෛනික අනාවරකය ඕනෑම කෙනෙකුට ලබා ගත හැකි `catalog-drift` ගැටළු විවෘත කරයි.

---

## Pull Request පිරික්සුම් ලැයිස්තුව

- [ ] පරීක්ෂණ සමත් වේ (`npm test`)
- [ ] Linting සමත් වේ (`npm run lint`)
- [ ] Build කිරීම සාර්ථක වේ (`npm run build`)
- [ ] නව public functions සහ interfaces සඳහා TypeScript types එක් කර ඇත
- [ ] Hardcode කළ secrets හෝ fallback values නොමැත
- [ ] Public upstream credentials, literals ලෙස නොව `resolvePublicCred()` හරහා embed කර ඇත ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) බලන්න)
- [ ] Error responses, `buildErrorBody()` / `sanitizeErrorMessage()` හරහා යොමු වේ — response bodies තුළ raw stack traces නොමැත ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) බලන්න)
- [ ] Shell commands (`exec` / `spawn`), string interpolation හරහා නොව `env` හරහා runtime values ලබා දෙයි
- [ ] සියලු inputs, Zod schemas සමඟ validate කර ඇත
- [ ] පරිශීලකයාට පෙනෙන වෙනස්කම් සඳහා `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` යටතේ Changelog **fragment** එකක් එක් කර ඇත ([`changelog.d/README.md`](../../../changelog.d/README.md) බලන්න) — `CHANGELOG.md` සෘජුව සංස්කරණය **නොකරන්න**; release අවස්ථාවේදී fragments එකතු කෙරෙන අතර PR අතර කිසිවිටෙක ගැටුම් ඇති නොවේ
- [ ] Documentation යාවත්කාලීන කර ඇත (අදාළ නම්)
- [ ] නව CodeQL / Secret-Scanning alerts කිසිවක් විවෘත කර නැත, නැතහොත් අදාළ `docs/security/` ලේඛනය සඳහන් කරන තාක්ෂණික සාධාරණීකරණයක් සමඟ ඒ සෑම එකක්ම ඉවත දමා ඇත
- [ ] Child processes ආරම්භ කරන routes (`/api/mcp/`, `/api/cli-tools/runtime/`), `src/server/authz/routeGuard.ts` තුළ `isLocalOnlyPath()` ලෙස වර්ගීකරණය කර ඇත — [දැඩි රීතිය #15](docs/security/ROUTE_GUARD_TIERS.md) බලන්න
- [ ] Commit messages තුළ AI/bot `Co-authored-by` trailers නොමැත (දැඩි රීතිය #16) — නැවත භාවිත කරන ලද කාර්යයේ මානව සහයෝගිතාකරුවන්ට සම්මත `Co-authored-by: Name <email>` trailers මඟින් ගෞරවය ලබා දී ඇත

---

## නිකුත් කිරීම්

නිකුත් කිරීම් `/generate-release` කාර්ය ප්රවාහය හරහා කළමනාකරණය කෙරේ. නව GitHub Release එකක් නිර්මාණය කළ විට, පැකේජය GitHub Actions හරහා **ස්වයංක්රීයව npm වෙත ප්රකාශයට පත් කෙරේ**.

VPS යෙදවීම් සඳහා, `npm run build` වෙනුවට `npm run build:release` භාවිත කරන්න — එය පිරිසිදු
නැවත ගොඩනැගීමක් සිදු කර, බණ්ඩලය `dist/` තුළ සකස් කර, `dist/BUILD_SHA` සෙන්ටිනලය ලියයි.
ඉන්පසු `dist/` දුරස්ථ `app/` නාමාවලියට rsync කරන `/deploy-vps-*-cc` කුසලතා භාවිත කරන්න.

---

## උපකාර ලබා ගැනීම

- **ගෘහ නිර්මාණ ශිල්පය** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) බලන්න
- **API යොමුව** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) බලන්න
- **ආරක්ෂක ලේඛන** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops ලේඛන** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **ගැටළු** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
