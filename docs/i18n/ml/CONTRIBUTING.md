# Contributing to OmniRoute (മലയാളം)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

സംഭാവന ചെയ്യാനുള്ള നിങ്ങളുടെ താൽപ്പര്യത്തിന് നന്ദി! ആരംഭിക്കാൻ ആവശ്യമായ എല്ലാ കാര്യങ്ങളും ഈ ഗൈഡിൽ ഉൾപ്പെടുത്തിയിട്ടുണ്ട്.

ഓരോ മാറ്റത്തിനുമുള്ള ഔദ്യോഗിക പ്രവർത്തനക്രമത്തിനായി,
[സംഭാവനയ്ക്കുള്ള ഗോൾഡൻ പാത](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ഉപയോഗിച്ച് ആരംഭിക്കുക. പ്രൊവൈഡർ, റൂട്ടിംഗ്,
UI/UX, i18n, CLI, ഡാറ്റാബേസ്, ബിൽഡ്/ഡിപ്ലോയ് മാറ്റങ്ങൾ എന്നിവയെ അവയുടെ കരാറുകൾ, കേന്ദ്രീകൃത ടെസ്റ്റുകൾ, CI
കവറേജ്, അനുരഞ്ജന ഘട്ടങ്ങൾ എന്നിവയുമായി ഇത് ബന്ധിപ്പിക്കുന്നു.

---

## വികസന ക്രമീകരണം

### മുൻവ്യവസ്ഥകൾ

- **Node.js** `>=22.22.2 <23`, അല്ലെങ്കിൽ `>=24.0.0 <27` (ശുപാർശ ചെയ്യുന്നത്: 24 LTS)
- **npm** 10 +

> **നോഡ് 24 ഉള്ള Windows :** നിലവിലെ 24 LTS പാച്ച് റിലീസ് ഉപയോഗിക്കുക (കുറഞ്ഞത് 24.20.0). `--test-force-exit` പ്രോസസ്സ് അവസാനിപ്പിക്കുമ്പോൾ വിജയകരമായ പരിശോധനകൾക്ക് ശേഷം മുമ്പത്തെ റിലീസുകൾ നിർത്തലാക്കാനാകും. നോഡിൻ്റെ [Windows libuv ഫിക്സ്](https://github.com/nodejs/node/pull/61999) ഈ റൺടൈം ക്രാഷിനെ അഭിസംബോധന ചെയ്യുന്നു; ടെസ്റ്റ് അസെർഷനുകളും റണ്ണർ എക്സിറ്റ് പരിശോധനകളും പ്രവർത്തനക്ഷമമാക്കി നിലനിർത്തുക.

- **Git**

### ക്ലോൺ & ഇൻസ്റ്റാൾ ചെയ്യുക

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ഇൻസ്റ്റാളേഷനായി സ്വന്തം ഡിപൻഡൻസി ട്രീ ഉള്ള ഒരു ചെക്ക്ഔട്ട് ഉപയോഗിക്കുക. CI യുടെ npm പതിപ്പുമായി പൊരുത്തപ്പെടുന്നതിന്, [config/ci/toolchain.json](../../../config/ci/toolchain.json) യിലെ പിൻ ഉപയോഗിക്കുക.

`setup:dev` ലോക്ക് ചെയ്ത Bun എക്സിക്യൂട്ടബിൾ തയ്യാറാക്കുന്നു, ഇൻസ്റ്റാൾ ചെയ്ത നേറ്റീവ് റൺടൈമുകൾ പരിശോധിക്കുന്നു, `.env` സമന്വയിപ്പിക്കുന്നു, ഹസ്കി ഹുക്കുകൾ ഇൻസ്റ്റാൾ ചെയ്യുന്നു. പ്രാദേശികമായി ഇൻ്റഗ്രേഷൻ സ്യൂട്ട് പ്രവർത്തിപ്പിക്കുന്നതിന് മുമ്പ് OpenCode എക്സിക്യൂട്ടബിൾ തയ്യാറാക്കുക.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### പരിസ്ഥിതി വേരിയബിളുകൾ

ടെംപ്ലേറ്റിൽ നിന്ന് `.env` സൃഷ്ടിക്കാനോ വിട്ടുപോയ എൻട്രികൾ ചേർക്കാനോ `npm run env:sync` പ്രവർത്തിപ്പിക്കുക. ഇത് ഒരു പുതിയ പരിതസ്ഥിതിക്കായി മെഷീൻ ID ഉപ്പ് സൃഷ്ടിക്കുകയും നിലവിലുള്ള മൂല്യങ്ങൾ സംരക്ഷിക്കുകയും ചെയ്യുന്നു. സെർവർ ആദ്യ ആരംഭത്തിൽ JWT, API കീ രഹസ്യങ്ങൾ നൽകുന്നു.

വികസനത്തിനുള്ള പ്രധാന വേരിയബിളുകൾ:

| വേരിയബിൾ               | ഡെവലപ്പ്മെൻ്റ് ഡിഫോൾട്ട് | വിവരണം                                                                                                                                 |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | സെർവർ പോർട്ട്                                                                                                                          |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | മുൻഭാഗത്തിനുള്ള അടിസ്ഥാന URL                                                                                                           |
| `JWT_SECRET`           | (ആരംഭത്തിൽ സൃഷ്ടിച്ചത്)  | JWT ഒപ്പിടൽ രഹസ്യം                                                                                                                     |
| `INITIAL_PASSWORD`     | _(സജ്ജീകരിച്ചിട്ടില്ല)_  | ഓപ്ഷണൽ ഫസ്റ്റ്-ബൂട്ട് പാസ്വേഡ്; ഓൺബോർഡിംഗ് വിസാർഡിനായി സജ്ജമാക്കാതെ വിടുക (ലോഗുകൾ ഓഫ്-ലൂപ്പ്ബാക്കിൽ ഒറ്റത്തവണ ബൂട്ട്സ്ട്രാപ്പ് ടോക്കൺ) |
| `APP_LOG_LEVEL`        | `info`                   | ലോഗ് വെർബോസിറ്റി ലെവൽ                                                                                                                  |

### ഡാഷ്ബോർഡ് ക്രമീകരണങ്ങൾ

എൻവയോൺമെൻ്റ് വേരിയബിളുകൾ വഴി കോൺഫിഗർ ചെയ്യാവുന്ന ഫീച്ചറുകൾക്കായി ഡാഷ്ബോർഡ് UI ടോഗിൾ നൽകുന്നു:

| ലൊക്കേഷൻ ക്രമീകരിക്കുന്നു | ടോഗിൾ ചെയ്യുക    | വിവരണം                                           |
| ------------------------- | ---------------- | ------------------------------------------------ |
| ക്രമീകരണങ്ങൾ → വിപുലമായ   | ഡീബഗ് മോഡ്       | ഡീബഗ് അഭ്യർത്ഥന ലോഗുകൾ പ്രവർത്തനക്ഷമമാക്കുക (UI) |
| ക്രമീകരണങ്ങൾ → പൊതുവായ    | സൈഡ്ബാർ ദൃശ്യപരത | Show/hide സൈഡ്ബാർ വിഭാഗങ്ങൾ                      |

ഈ ക്രമീകരണങ്ങൾ ഡാറ്റാബേസിൽ സംഭരിക്കുകയും പുനരാരംഭിക്കലിലുടനീളം നിലനിൽക്കുകയും ചെയ്യുന്നു, സജ്ജീകരിക്കുമ്പോൾ env var ഡിഫോൾട്ടുകളെ മറികടക്കുന്നു.

### പ്രാദേശികമായി പ്രവർത്തിക്കുന്നു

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

കോൺട്രിബ്യൂട്ടർ ബിൽഡ് കംപൈൽ-മാത്രം മൂല്യനിർണ്ണയം നടത്തുന്നു: ഇത് ഒറ്റപ്പെട്ട വിതരണത്തെ കൂട്ടിച്ചേർക്കുകയോ ഓപ്ഷണൽ നേറ്റീവ് പാക്കേജിംഗ് അസറ്റുകൾ നിർമ്മിക്കുകയോ ചെയ്യുന്നില്ല. നിങ്ങൾക്ക് ഷിപ്പ് ചെയ്യാവുന്ന ബണ്ടിൽ സാധൂകരിക്കേണ്ടിവരുമ്പോൾ റെഗുലർ പ്രൊഡക്ഷൻ ബിൽഡ് ഉപയോഗിക്കുക.

### ഔട്ട്പുട്ട് ലേഔട്ട് നിർമ്മിക്കുക

| ഡയറക്ടറി  | ഉള്ളടക്കം                                                                         | ട്രാക്ക് ചെയ്തു |
| --------- | --------------------------------------------------------------------------------- | --------------- |
| `src/`    | ആപ്ലിക്കേഷൻ്റെ ഉറവിടം (TypeScript / TSX)                                          | അതെ             |
| `.build/` | ഇൻ്റർമീഡിയറ്റുകൾ — `next build` ഔട്ട്പുട്ട് (gitignored, `distDir = .build/next`) | ഇല്ല            |
| `dist/`   | `assembleStandalone` അസംബിൾ ചെയ്ത ഷിപ്പ് ചെയ്യാവുന്ന ബണ്ടിൽ — (ജിറ്റിനോർഡ്)       | ഇല്ല            |

ബിൽഡ് പൈപ്പ്ലൈൻ ഒരൊറ്റ പാസ് ആണ്:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` കൂടാതെ രണ്ട് ഡയറക്ടറികളും ആദ്യം വൃത്തിയാക്കുകയും `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ഒരു വിന്യസിക്കുന്ന ഇൻ്റഗ്രിറ്റി സെൻ്റിനൽ ആയി എഴുതുകയും ചെയ്യുന്നു.

`npm run build:contributor` ബാക്കെൻഡ്-ഒൺലി ബിൽഡ് പ്രൊഫൈൽ ഉപയോഗിക്കുന്നു. ഇത് നിർമ്മിക്കുമ്പോൾ ഡാഷ്ബോർഡ് UI ഫയലുകൾ താൽക്കാലികമായി നിർത്തുന്നു, API റൂട്ട് ഹാൻഡ്ലറുകൾ സൂക്ഷിക്കുന്നു, കൂടാതെ ബിൽഡിന് ശേഷം യഥാർത്ഥ ഫയലുകൾ പുനഃസ്ഥാപിക്കുന്നു. ഡാഷ്ബോർഡ് UI ബാധിക്കുന്ന മാറ്റങ്ങൾക്ക് അല്ലെങ്കിൽ പൂർണ്ണ റിലീസ് മൂല്യനിർണ്ണയത്തിനായി `npm run build` ഉപയോഗിക്കുക; കോൺട്രിബ്യൂട്ടർ പ്രൊഫൈൽ റിലീസ് ബിൽഡിന് പകരമല്ല.

> **VPS വിന്യാസ കുറിപ്പ്:** റിമോട്ട് ഇമേജ് ഡയറക്ടറി `/usr/lib/node_modules/omniroute/app/` മാറ്റമില്ല. വിന്യസിക്കുന്നതിനുള്ള കഴിവുകൾ `dist/` യുടെ ഉള്ളടക്കങ്ങൾ അതിലേക്ക് സമന്വയിപ്പിക്കുന്നു. ഇൻ-റിപ്പോ ബിൽഡ് ഔട്ട്പുട്ട് പാത്ത് മാത്രം നീക്കി (`app/` → `dist/`).

ഡിഫോൾട്ട് URLs:

- **ഡാഷ്ബോർഡ്** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git പ്രവർത്തനക്രമം

> ⚠️ **`main`-ലേക്ക് ഒരിക്കലും നേരിട്ട് commit ചെയ്യരുത്.** എല്ലായ്പ്പോഴും feature branch-കൾ ഉപയോഗിക്കുക.
>
> **PR base:** സജീവമായ `release/vX.Y.Z` branch ലക്ഷ്യമാക്കുക (`main` അല്ല). ഓരോ release-നും ഓരോ branch + ship ചെയ്യുമ്പോൾ tag എന്ന മാതൃകയെക്കുറിച്ച് അറിയാൻ
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) കാണുക.

```bash
# സജീവ release tip-ൽനിന്ന് branch സൃഷ്ടിക്കുക (ഉദാഹരണം: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... മാറ്റങ്ങൾ വരുത്തുക ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 ആയി ഒരു Pull Request തുറക്കുക
```

### Branch നാമകരണം

| Prefix      | ഉദ്ദേശ്യം                                   |
| ----------- | ------------------------------------------- |
| `feat/`     | പുതിയ സവിശേഷതകൾ                             |
| `fix/`      | ബഗ് പരിഹാരങ്ങൾ                              |
| `refactor/` | കോഡ് പുനഃസംഘടന                              |
| `docs/`     | ഡോക്യുമെന്റേഷൻ മാറ്റങ്ങൾ                    |
| `test/`     | ടെസ്റ്റുകളുടെ കൂട്ടിച്ചേർക്കലുകൾ/പരിഹാരങ്ങൾ |
| `chore/`    | ടൂളിംഗ്, CI, dependencies                   |

### Commit സന്ദേശങ്ങൾ

[Conventional Commits](https://www.conventionalcommits.org/) പിന്തുടരുക:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## റണ്ണിംഗ് ടെസ്റ്റുകൾ

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --test tests/unit/your-file.test.ts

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

കവറേജ് കുറിപ്പുകൾ:

- `c8` പ്രവർത്തിപ്പിക്കുന്നതിന് മുമ്പ്`npm run test:coverage` `coverage/` ക്ലിയർ ചെയ്യുന്നു. ഇത് പ്രധാന യൂണിറ്റ് ടെസ്റ്റ് സ്യൂട്ടിനുള്ള ഉറവിട കവറേജ് അളക്കുന്നു, `tests/**` ഒഴിവാക്കുന്നു, കൂടാതെ `open-sse/**` ഉൾപ്പെടുന്നു.
- അതിൻ്റെ `--check-coverage` ഫ്ലാഗുകൾ 60% statements/lines/functions/branches. നടപ്പിലാക്കുന്നു, അതാണ് [`AGENTS.md`](../../../AGENTS.md) ലെ ഹാർഡ് റൂൾ 9 ൻ്റെ സമ്പൂർണ്ണ ഫ്ലോർ, ഒരു പുൾ അഭ്യർത്ഥന തീരുമാനിക്കുന്ന ബാറല്ല.
- തടയൽ ബാർ കവറേജ് റാറ്റ്ചെറ്റാണ്: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ലെ `coverage.*` മെട്രിക്സ്, CI വിലയിരുത്തുന്നു** കവറേജ്** പരിശോധിക്കുക. പ്രമാണത്തിൽ നിന്നല്ല, ആ ഫയലിൽ നിന്നുള്ള നിലവിലെ മൂല്യങ്ങൾ വായിക്കുക: റിലീസ് അവയെ `npm run quality:ratchet -- --update` ഉപയോഗിച്ച് ശക്തമാക്കുന്നു. 60% ഫ്ലോർ കടന്നുപോകുന്ന ഒരു ഓട്ടം ഇപ്പോഴും റാറ്റ്ചെറ്റിൽ പരാജയപ്പെടാം.
- ഒരു സാധാരണ വികസന യന്ത്രത്തിൽ മോണോലിത്തിക്ക് `npm run test:coverage` പൂർത്തിയാക്കിയേക്കില്ല. മുഴുവൻ സ്യൂട്ടും പതിനായിരക്കണക്കിന് ജിഗാബൈറ്റ് റോ വി8 കവറേജ് എഴുതുന്നു, കൂടാതെ ഓട്ടത്തിൻ്റെ അവസാനത്തിൽ `c8` അതെല്ലാം മടക്കിക്കളയുന്നു. CI അത് അങ്ങനെ പ്രവർത്തിക്കുന്നില്ല. ഓരോ യൂണിറ്റ് ഷാർഡും അതിൻ്റേതായ കവറേജ് മടക്കിക്കളയുന്നു, കൂടാതെ കവറേജ് ജോലി ഷാർഡ് ഫലങ്ങളെ ഒരു റിപ്പോർട്ടായി സംയോജിപ്പിക്കുന്നു ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), വിഭാഗങ്ങൾ "യൂണിറ്റ് കവറേജ്: ഒരു ഷാർഡിൽ ലയിപ്പിച്ചത്", "കവറേജ് റാറ്റ്ചെറ്റ് `test-coverage` ൽ പ്രവർത്തിക്കുന്നു").
- ഒരു പുൾ അഭ്യർത്ഥന തീരുമാനിക്കുന്ന ഫലം വായിക്കാൻ, അത് തുറക്കുക** കവറേജ്** പരിശോധിക്കുക. ജോലി സംഗ്രഹം കവറേജ് റിപ്പോർട്ടും റാറ്റ്ചെറ്റ് ഫലവും ഉൾക്കൊള്ളുന്നു, കൂടാതെ `coverage-report` ആർട്ടിഫാക്റ്റിൽ `coverage-summary.json`, `coverage-report.md` എന്നിവയുണ്ട്. ഓരോ യൂണിറ്റ് ഷാർഡും ഓടി കടന്നുപോകുമ്പോൾ മാത്രമാണ് ജോലി നടക്കുന്നത്. ഒരു ഡ്രാഫ്റ്റ് പുൾ അഭ്യർത്ഥനയിൽ, ഒരു പുൾ അഭ്യർത്ഥനയിൽ, CI കോഡ് മാറ്റങ്ങളില്ലാത്തതായി വർഗ്ഗീകരിക്കുന്നു, അല്ലെങ്കിൽ ഒരു ചുവന്ന ഷാർഡിന് ശേഷം,** കവറേജ്** സംഗ്രഹമോ പുരാവസ്തുക്കളോ ഇല്ലാതെ ഒഴിവാക്കിയതായി കാണിക്കുന്നു. കോഡ് മാറ്റുകയും ഈ ശേഖരത്തിൻ്റെ ഒരു ശാഖയിൽ നിന്ന് തുറക്കുകയും ചെയ്യുന്ന ഡ്രാഫ്റ്റ് അല്ലാത്ത പുൾ അഭ്യർത്ഥനയിൽ, ദി**PR കവറേജ് അഭിപ്രായം** ജോലി റിപ്പോർട്ട് ഒരു കമൻ്റായി പോസ്റ്റ് ചെയ്യുന്നു. കവറേജ് പ്രവർത്തിക്കാത്തപ്പോൾ, കവറേജ് ആർട്ടിഫാക്റ്റ് ലഭ്യമല്ലെന്ന് ആ കമൻ്റ് പറയുന്നു.
- ഒരു PR പ്രൊഡക്ഷൻ കോഡ് `src/`, `open-sse/`, `electron/`, അല്ലെങ്കിൽ `bin/` എന്നിവയിൽ മാറ്റുകയാണെങ്കിൽ, അത് അതേ PR ൽ ഓട്ടോമേറ്റഡ് ടെസ്റ്റുകൾ ചേർക്കുകയോ അപ്ഡേറ്റ് ചെയ്യുകയോ വേണം.
- ഏറ്റവും പുതിയ കവറേജ് റണ്ണിൽ നിന്ന്`npm run coverage:report` വിശദമായ ഫയൽ-ബൈ-ഫയൽ റിപ്പോർട്ട് പ്രിൻ്റ് ചെയ്യുന്നു
- `npm run test:coverage:legacy` ചരിത്രപരമായ താരതമ്യത്തിനായി പഴയ മെട്രിക് സംരക്ഷിക്കുന്നു
- ഘട്ടം ഘട്ടമായുള്ള കവറേജ് മെച്ചപ്പെടുത്തൽ റോഡ്മാപ്പിനായി `docs/ops/COVERAGE_PLAN.md` കാണുക

### അഭ്യർത്ഥന ആവശ്യകതകൾ വലിക്കുക

ഒരു PR തുറക്കുന്നതിന് മുമ്പ്, നിങ്ങൾ മാറ്റിയതിന് ഫോക്കസ് ചെയ്ത ലൂപ്പ് പ്രവർത്തിപ്പിക്കാൻ [സംഭാവന ഗോൾഡൻ പാത്ത്](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ഉപയോഗിക്കുക. ഫുൾ യൂണിറ്റ് സ്യൂട്ട് ( CI ൽ വിഭജിച്ചത്, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) കാണുക), Vitest, കവറേജ് ഫ്ലോറും റാറ്റ്ചെറ്റും (മുകളിലുള്ള "കവറേജ് നോട്ടുകൾ" കാണുക), കൂടാതെ പ്രൊഡക്ഷൻ ബിൽഡ് CI യുടെ ഉത്തരവാദിത്തമാണ് — പ്രാദേശികമായി#8084PR പരിശോധനകൾ നിങ്ങൾക്ക് ഒരു സൂചനയും നൽകുന്നില്ല, കൂടാതെ ചെറിയ മെഷീനുകളിൽ ഇത് പൂരിതമാക്കാം:

- നിങ്ങളുടെ മാറ്റം ഉൾക്കൊള്ളുന്ന ടെസ്റ്റ് ഫയലുകൾ പ്രവർത്തിപ്പിക്കുക: `node --import tsx/esm --test tests/unit/<file>.test.ts`
- `npm run lint` പ്രവർത്തിപ്പിക്കുക
- പ്രൊഡക്ഷൻ കോഡ് മാറുമ്പോഴെല്ലാം ഒരേ PR യിൽ ഓട്ടോമേറ്റഡ് ടെസ്റ്റുകൾ ഉൾപ്പെടുത്തുക അല്ലെങ്കിൽ അപ്ഡേറ്റ് ചെയ്യുക
- `node:test` ഫയലുകളിൽ, ആദ്യ `test()` / `describe()` മുമ്പായി എല്ലാ ടോപ്പ്-ലെവൽ `await` ( `await import(...)` പോലുള്ളവ) ഇടുക: `--test-force-exit` കീഴിൽ, അതിന് ശേഷം രജിസ്റ്റർ ചെയ്ത ടെസ്റ്റുകൾക്ക് നിശബ്ദമായി ഒരിക്കലും പ്രവർത്തിക്കാൻ കഴിയില്ല (#18045; `npm run check:test-tla-order` നടപ്പിലാക്കിയത്)
- പ്രൊഡക്ഷൻ കോഡ് മാറുമ്പോൾ PR വിവരണത്തിൽ മാറ്റിയതോ ചേർത്തതോ ആയ ടെസ്റ്റ് ഫയലുകൾ ഉൾപ്പെടുത്തുക
- പ്രോജക്റ്റ് രഹസ്യങ്ങൾ CI ൽ കോൺഫിഗർ ചെയ്യുമ്പോൾ PR യിലെ SonarQube ഫലം പരിശോധിക്കുക

നിലവിലെ ടെസ്റ്റ് നില:** 122 യൂണിറ്റ് ടെസ്റ്റ് ഫയലുകൾ** മൂടുന്നു:

- ദാതാവ് വിവർത്തകരും ഫോർമാറ്റ് പരിവർത്തനവും
- നിരക്ക് പരിമിതപ്പെടുത്തൽ, സർക്യൂട്ട് ബ്രേക്കർ, പ്രതിരോധശേഷി
- സെമാൻ്റിക് കാഷെ, ഐഡമ്പറ്റൻസി, പുരോഗതി ട്രാക്കിംഗ്
- ഡാറ്റാബേസ് പ്രവർത്തനങ്ങളും സ്കീമയും (21 DB മൊഡ്യൂളുകൾ)
- OAuth ഫ്ലോകളും പ്രാമാണീകരണവും
- API എൻഡ്പോയിൻ്റ് മൂല്യനിർണ്ണയം (Zod v4)
- MCP സെർവർ ടൂളുകളും സ്കോപ്പ് എൻഫോഴ്സ്മെൻ്റും
- മെമ്മറി, നൈപുണ്യ സംവിധാനങ്ങൾ

---

## കോഡ് ശൈലി

- **ESLint** — commit ചെയ്യുന്നതിന് മുമ്പ് `npm run lint` പ്രവർത്തിപ്പിക്കുക
- **Prettier** — commit ചെയ്യുമ്പോൾ `lint-staged` വഴി സ്വയമേവ ഫോർമാറ്റ് ചെയ്യപ്പെടുന്നു (2 spaces, semicolons, double quotes, 100 char width, es5 trailing commas)
- **TypeScript** — എല്ലാ `src/` കോഡും `.ts`/`.tsx` ഉപയോഗിക്കുന്നു; `open-sse/` `.ts`/`.js` ഉപയോഗിക്കുന്നു; TSDoc (`@param`, `@returns`, `@throws`) ഉപയോഗിച്ച് രേഖപ്പെടുത്തുക
- **`eval()` പാടില്ല** — ESLint, `no-eval`, `no-implied-eval`, `no-new-func` എന്നിവ നിർബന്ധമാക്കുന്നു
- **Zod സാധൂകരണം** — എല്ലാ API ഇൻപുട്ട് സാധൂകരണത്തിനും Zod v4 schemas ഉപയോഗിക്കുക
- **നാമകരണം**: Files = camelCase/kebab-case, components = PascalCase, constants = UPPER_SNAKE

### പിശക് കൈകാര്യം ചെയ്യൽ / ശൂന്യമായ catch ബ്ലോക്കുകൾ

ഒരു `catch`-ഉം വിശദീകരണമില്ലാതെ വിടരുത്. അതിനെ താഴെപ്പറയുന്ന രണ്ട് വിഭാഗങ്ങളിൽ ഒന്നായി തരംതിരിക്കുക ("SSE streams-ൽ പിശകുകൾ ഒരിക്കലും നിശ്ശബ്ദമായി അവഗണിക്കരുത്" എന്ന കർശന നിയമം പ്രാവർത്തികമാക്കുന്നു):

- **മനഃപൂർവം (നമ്മുടെ സ്വന്തം best-effort cleanup/telemetry)** — ഇവിടെ ഒരു പരാജയം പ്രതീക്ഷിക്കാവുന്നതും
  ദോഷരഹിതവുമാണ്; ഒരു വരിയിലുള്ള കാരണവിവരണ comment ചേർക്കുക, logging വേണ്ട (ഓരോ request-ലും logging നടത്തുന്നതിലൂടെ ഉണ്ടാകുന്ന
  അനാവശ്യ ബഹളമാണ് ഈ convention ഒഴിവാക്കുന്നത്).

  ```ts
  } catch {} // client വിച്ഛേദിച്ചതിന് ശേഷം ഇതിനകം അടച്ച controller വീണ്ടും അടയ്ക്കാൻ ശ്രമിക്കുന്നത് പ്രതീക്ഷിക്കാവുന്നതാണ്
  ```

- **Log ചെയ്യേണ്ടത് (external/caller-supplied code, അല്ലെങ്കിൽ അവഗണിക്കൽ control flow മാറ്റുന്നുവെങ്കിൽ)** — catch നിലനിർത്തുക
  (അത് stream തകർക്കാൻ ഒരിക്കലും അനുവദിക്കരുത്), എന്നാൽ പരാജയം കണ്ടെത്താനാകുന്നതിനായി സന്ദർഭോചിതമായ `console.debug`/`warn` പുറപ്പെടുവിക്കുക.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback പിശക്:", e);
  }
  ```

പ്രയോഗിച്ച ഉദാഹരണങ്ങൾക്കായി `open-sse/utils/stream.ts`, `open-sse/utils/streamHandler.ts` എന്നിവ കാണുക.

---

## പ്രോജക്റ്റ് ഘടന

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

## പുതിയ Provider ചേർക്കൽ

### ഘട്ടം 1: Provider കോൺസ്റ്റന്റുകൾ രജിസ്റ്റർ ചെയ്യുക

മൊഡ്യൂൾ ലോഡ് ചെയ്യുമ്പോൾ Zod ഉപയോഗിച്ച് സാധൂകരിക്കപ്പെടുന്ന `src/shared/constants/providers.ts`-ലേക്ക് ചേർക്കുക.

### ഘട്ടം 2: Executor ചേർക്കുക (ഇഷ്ടാനുസൃത ലോജിക് ആവശ്യമെങ്കിൽ)

അടിസ്ഥാന executor വിപുലീകരിച്ചുകൊണ്ട് `open-sse/executors/your-provider.ts`-ൽ executor സൃഷ്ടിക്കുക.

### ഘട്ടം 3: Translator ചേർക്കുക (OpenAI ഇതര ഫോർമാറ്റാണെങ്കിൽ)

`open-sse/translator/`-ൽ request/response translator-കൾ സൃഷ്ടിക്കുക.

### ഘട്ടം 4: OAuth കോൺഫിഗറേഷൻ ചേർക്കുക (OAuth അടിസ്ഥാനമാക്കിയുള്ളതാണെങ്കിൽ)

OAuth ക്രെഡൻഷ്യലുകൾ `src/lib/oauth/constants/oauth.ts`-ലും സേവനം `src/lib/oauth/services/`-ലും ചേർക്കുക.

അപ്സ്ട്രീം provider അതിന്റെ പൊതു CLI / ബ്രൗസർ ബണ്ടിലിനുള്ളിൽ ഒരു പൊതു OAuth client_id/secret അല്ലെങ്കിൽ Firebase Web API കീ വിതരണം ചെയ്യുന്നുവെങ്കിൽ, അത് ഒരു string literal ആയി ഉൾച്ചേർക്കരുത്. `open-sse/utils/publicCreds.ts`-ൽ നിന്നുള്ള `resolvePublicCred()` ഉപയോഗിക്കുകയും `EMBEDDED_DEFAULTS`-ലേക്ക് masked byte എൻട്രി ചേർക്കുകയും ചെയ്യുക. നിർബന്ധമായ പൂർണ്ണ workflow [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)-ൽ രേഖപ്പെടുത്തിയിട്ടുണ്ട്.

Handler/executor-കൾക്കുള്ളിൽ, ക്ലയന്റിലെത്തുന്ന പിശക് സന്ദേശങ്ങൾ `open-sse/utils/error.ts`-ൽ നിന്നുള്ള `buildErrorBody()` / `sanitizeErrorMessage()` വഴി കടന്നുപോകണം — അസംസ്കൃത `err.stack` അല്ലെങ്കിൽ `err.message` ഒരിക്കലും Response body-യിൽ ഉൾപ്പെടുത്തരുത്. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) കാണുക.

### ഘട്ടം 5: മോഡലുകൾ രജിസ്റ്റർ ചെയ്യുക

`open-sse/config/providerRegistry.ts`-ൽ മോഡൽ നിർവചനങ്ങൾ ചേർക്കുക.

### ഘട്ടം 6: ടെസ്റ്റുകൾ ചേർക്കുക

കുറഞ്ഞത് ഇനിപ്പറയുന്നവ ഉൾക്കൊള്ളുന്ന unit test-കൾ `tests/unit/`-ൽ എഴുതുക:

- Provider രജിസ്ട്രേഷൻ
- Request/response പരിവർത്തനം
- പിശക് കൈകാര്യം ചെയ്യൽ

---

## 10 മിനിറ്റിനുള്ളിൽ ഒരു സൗജന്യ പ്ലാൻ പരിഹരിക്കുക

1. ദാതാവിൻ്റെ ഔദ്യോഗിക പേജ് തുറക്കുക. മാറ്റം കാണിക്കുന്ന വാക്യം അല്ലെങ്കിൽ JSON ഫീൽഡ് പകർത്തുക.
2. `open-sse/config/freeModelCatalog.data.ts` ലെ വരി കണ്ടെത്തുക. ആവശ്യാനുസരണം `monthlyTokens`, `freeType`, അല്ലെങ്കിൽ IDs അപ്ഡേറ്റ് ചെയ്യുക. `// evidence:` കമൻ്റ് URL, തീയതി, ഉദ്ധരണി എന്നിവ ഉപയോഗിച്ച് അപ്ഡേറ്റ് ചെയ്യുക. നിങ്ങൾ ഉറവിടം പരിശോധിച്ച തീയതിയിലേക്ക് `FREE_CATALOG_CURATED_AT` സജ്ജമാക്കുക.
3. ഇപ്പോഴും സൗജന്യ ആക്സസ് അനുവദിക്കുന്ന ഒരു നിരയ്ക്കായി, അപ്ഡേറ്റ് ചെയ്ത ദാതാവും മോഡലും IDs, ഔദ്യോഗിക ഉറവിടം URL എന്നിവയ്ക്കൊപ്പം സഹായിയെ പ്രവർത്തിപ്പിക്കുക.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` ലെ `evidence` അറേയിലേക്ക് JSON ചേർക്കുക, ആ വരിയുടെ ഏതെങ്കിലും എൻട്രി മാറ്റിസ്ഥാപിക്കുക. ആവശ്യപ്പെട്ടാൽ ഉറവിട ഉദ്ധരണി, ഒരു സംഗ്രഹം, പരിമിതികൾ, നിങ്ങളുടെ പേര് അല്ലെങ്കിൽ GitHub ഹാൻഡിൽ എന്നിവ ഉപയോഗിച്ച് എല്ലാ `TODO` പൂരിപ്പിക്കുക. വരിയുടെ പഴയ കീ ഉണ്ടെങ്കിൽ `debt` ൽ നിന്ന് നീക്കം ചെയ്യുക. IDs മോഡൽ നീക്കം ചെയ്തതോ പുനർനാമകരണം ചെയ്തതോ `discontinued` എന്ന് അടയാളപ്പെടുത്തിയതോ ആയ പഴയ റെക്കോർഡുകൾ നീക്കം ചെയ്യുക.

4. അതേ PR യിൽ, ദാതാവിൻ്റെ അന്വേഷണം `scripts/quality/catalog-drift/manifest.json` ൽ അപ്ഡേറ്റ് ചെയ്യുക. പ്രതീക്ഷിക്കുന്ന വാക്യം അല്ലെങ്കിൽ JSON ഉറപ്പ്, `excerpt.sha256_16`, `backs` എന്നിവ ബാധകമാകുന്ന വിധത്തിൽ അപ്ഡേറ്റ് ചെയ്യുക. ദാതാവിന് ഒന്നുമില്ലെങ്കിൽ ഒരു അന്വേഷണം ചേർക്കുക. ദാതാവിൻ്റെ സ്വന്തം ഡൊമെയ്നിലെ ഒരു പേജിലേക്കോ API എന്നതിലേക്കോ ഒരു പൊതു GET ഉപയോഗിക്കുക. ഇന്നത്തെ ഉറവിടം കാറ്റലോഗിന് വിരുദ്ധമാണെങ്കിൽ, പരിഹരിക്കാൻ കാത്തിരിക്കേണ്ടി വന്നാൽ, അത് മറയ്ക്കാൻ `backs` മാറ്റരുത്. ലക്കത്തിലും PR വിവരണത്തിലും അങ്ങനെ പറയുക. ഒരു പ്രശ്നം പൂർത്തിയാക്കിയതിന് ശേഷവും അന്വേഷണം അതേ മാറ്റം കണ്ടെത്തുകയാണെങ്കിൽ, അന്വേഷണം ഇപ്പോഴും പഴയ അടിസ്ഥാനരേഖ തന്നെ കാണുന്നുവെന്ന് ഡിറ്റക്ടർ അഭിപ്രായപ്പെടുന്നു.
5. രണ്ട് ചെക്കുകളും പ്രവർത്തിപ്പിക്കുക.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR തുറന്ന് അതിൻ്റെ വിവരണത്തിലേക്ക് `Closes #<issue>` ചേർക്കുക.

[ഒരു സൗജന്യ പ്ലാനിലേക്കുള്ള മാറ്റം റിപ്പോർട്ട് ചെയ്യുക](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). ഇഷ്യൂ റൈറ്റിംഗ് പ്രവർത്തനക്ഷമമാക്കുമ്പോൾ, ഡെയ്ലി ഡിറ്റക്ടർ ആർക്കും എടുക്കാവുന്ന `catalog-drift` പ്രശ്നങ്ങൾ തുറക്കുന്നു.

---

## പുൾ റിക്വസ്റ്റ് ചെക്ക്ലിസ്റ്റ്

- [ ] ടെസ്റ്റുകൾ വിജയിക്കുന്നു (`npm test`)
- [ ] ലിന്റിംഗ് വിജയിക്കുന്നു (`npm run lint`)
- [ ] ബിൽഡ് വിജയിക്കുന്നു (`npm run build`)
- [ ] പുതിയ പൊതു ഫങ്ഷനുകൾക്കും ഇന്റർഫേസുകൾക്കും TypeScript ടൈപ്പുകൾ ചേർത്തിട്ടുണ്ട്
- [ ] ഹാർഡ്കോഡ് ചെയ്ത രഹസ്യങ്ങളോ ഫാൾബാക്ക് മൂല്യങ്ങളോ ഇല്ല
- [ ] പൊതു അപ്സ്ട്രീം ക്രെഡൻഷ്യലുകൾ ലിറ്ററലുകളായി ഒരിക്കലും ഉൾപ്പെടുത്താതെ `resolvePublicCred()` വഴി ഉൾപ്പെടുത്തിയിട്ടുണ്ട് ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) കാണുക)
- [ ] പിശക് പ്രതികരണങ്ങൾ `buildErrorBody()` / `sanitizeErrorMessage()` വഴി റൂട്ട് ചെയ്യുന്നു — പ്രതികരണ ബോഡികളിൽ അസംസ്കൃത സ്റ്റാക്ക് ട്രെയ്സുകൾ ഇല്ല ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) കാണുക)
- [ ] ഷെൽ കമാൻഡുകൾ (`exec` / `spawn`) റൺടൈം മൂല്യങ്ങൾ സ്ട്രിങ് ഇന്റർപൊളേഷൻ വഴിയല്ല, `env` വഴി കൈമാറുന്നു
- [ ] എല്ലാ ഇൻപുട്ടുകളും Zod സ്കീമകൾ ഉപയോഗിച്ച് സാധൂകരിച്ചിട്ടുണ്ട്
- [ ] ഉപയോക്താവിന് ദൃശ്യമാകുന്ന മാറ്റങ്ങൾക്കായി `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` എന്നതിനു കീഴിൽ ചേഞ്ച്ലോഗ് **ഫ്രാഗ്മെന്റ്** ചേർത്തിട്ടുണ്ട് ([`changelog.d/README.md`](../../../changelog.d/README.md) കാണുക) — `CHANGELOG.md` നേരിട്ട് എഡിറ്റ് ചെയ്യരുത്; റിലീസ് സമയത്ത് ഫ്രാഗ്മെന്റുകൾ സമാഹരിക്കപ്പെടുന്നതിനാൽ PR-കൾ തമ്മിൽ ഒരിക്കലും വൈരുദ്ധ്യമുണ്ടാകില്ല
- [ ] ഡോക്യുമെന്റേഷൻ അപ്ഡേറ്റ് ചെയ്തിട്ടുണ്ട് (ബാധകമെങ്കിൽ)
- [ ] പുതിയ CodeQL / Secret-Scanning അലേർട്ടുകളൊന്നും സൃഷ്ടിച്ചിട്ടില്ല, അല്ലെങ്കിൽ പ്രസക്തമായ `docs/security/` ഡോക്യുമെന്റ് പരാമർശിക്കുന്ന സാങ്കേതിക ന്യായീകരണത്തോടെ ഓരോന്നും നിരസിച്ചിട്ടുണ്ട്
- [ ] ചൈൽഡ് പ്രോസസ്സുകൾ സൃഷ്ടിക്കുന്ന റൂട്ടുകൾ (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts`-ൽ `isLocalOnlyPath()` ആയി വർഗ്ഗീകരിച്ചിട്ടുണ്ട് — [കർശന നിയമം #15](docs/security/ROUTE_GUARD_TIERS.md) കാണുക
- [ ] കമ്മിറ്റ് സന്ദേശങ്ങളിൽ AI/ബോട്ട് `Co-authored-by` ട്രെയിലറുകളില്ല (കർശന നിയമം #16) — വീണ്ടും ഉപയോഗിച്ചിട്ടുള്ള പ്രവൃത്തിയുടെ ഉടമകളായ മനുഷ്യ സഹപ്രവർത്തകർക്ക് സാധാരണ `Co-authored-by: Name <email>` ട്രെയിലറുകൾ ഉപയോഗിച്ച് അംഗീകാരം നൽകിയിട്ടുണ്ട്

---

## റിലീസ് ചെയ്യൽ

റിലീസുകൾ `/generate-release` വർക്ക്ഫ്ലോയിലൂടെ നിയന്ത്രിക്കുന്നു. ഒരു പുതിയ GitHub Release സൃഷ്ടിക്കുമ്പോൾ, GitHub Actions വഴി പാക്കേജ് **യാന്ത്രികമായി npm-ലേക്ക് പ്രസിദ്ധീകരിക്കപ്പെടുന്നു**.

VPS വിന്യാസങ്ങൾക്കായി, `npm run build` എന്നതിനുപകരം `npm run build:release` ഉപയോഗിക്കുക — ഇത് പൂർണ്ണമായി വൃത്തിയാക്കിയുള്ള
ഒരു പുനർനിർമ്മാണം നടത്തുകയും, ബണ്ടിൽ `dist/`-ൽ ക്രമീകരിക്കുകയും, `dist/BUILD_SHA` സെന്റിനൽ എഴുതുകയും ചെയ്യുന്നു.
തുടർന്ന് `dist/` വിദൂര `app/` ഡയറക്ടറിയിലേക്ക് rsync ചെയ്യുന്ന `/deploy-vps-*-cc` സ്കില്ലുകൾ ഉപയോഗിക്കുക.

---

## സഹായം ലഭിക്കുന്നു

- **വാസ്തുവിദ്യ** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) കാണുക
- **API റഫറൻസ്** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) കാണുക
- **സുരക്ഷാ ഡോക്സ്** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops ഡോക്സ്** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **പ്രശ്നങ്ങൾ** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
