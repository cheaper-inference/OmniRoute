# Contributing to OmniRoute (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## વિકાસ સેટઅપ

### પૂર્વજરૂરીયાતો

- **Node.js** `>=22.22.2 <23`, અથવા `>=24.0.0 <27` (ભલામણ કરેલ: 24 LTS)
- **એનપીએમ** 10 +

> **નોડ 24 સાથેWindows :** વર્તમાન 24 LTS પેચ રિલીઝનો ઉપયોગ કરો (ઓછામાં ઓછું 24.20.0). જ્યારે `--test-force-exit` પ્રક્રિયા બંધ કરે છે ત્યારે અગાઉના પ્રકાશનો સફળ પરીક્ષણો પછી બંધ થઈ શકે છે. નોડનું [Windows libuv ફિક્સ](https://github.com/nodejs/node/pull/61999) એડ્રેસ આ રનટાઇમ ક્રેશ; ટેસ્ટના નિવેદનો અને રનર એક્ઝિટ ચેક્સ સક્ષમ રાખો.

- **ગિટ**

### ક્લોન અને ઇન્સ્ટોલ કરો

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ઇન્સ્ટોલેશન માટે તેના પોતાના નિર્ભરતા વૃક્ષ સાથે ચેકઆઉટનો ઉપયોગ કરો. CI ના npm સંસ્કરણ સાથે મેળ કરવા માટે, [config/ci/toolchain.json](../../../config/ci/toolchain.json) માં પિનનો ઉપયોગ કરો.

`setup:dev` લૉક કરેલ Bun એક્ઝિક્યુટેબલ તૈયાર કરે છે, ઇન્સ્ટોલ કરેલા મૂળ રનટાઇમને ચકાસે છે, `.env` ને સમન્વયિત કરે છે અને હસ્કી હુક્સ ઇન્સ્ટોલ કરે છે. સ્થાનિક રીતે એકીકરણ સ્યુટ ચલાવતા પહેલા OpenCode એક્ઝેક્યુટેબલ તૈયાર કરો.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### પર્યાવરણ ચલો

નમૂનામાંથી `.env` બનાવવા અથવા ખૂટતી એન્ટ્રીઓ ઉમેરવા માટે `npm run env:sync` ચલાવો. તે નવા વાતાવરણ માટે મશીન ID મીઠું જનરેટ કરે છે અને હાલના મૂલ્યોને સાચવે છે. સર્વર પ્રથમ પ્રારંભ પર JWT અને API કી રહસ્યોની જોગવાઈ કરે છે.

વિકાસ માટેના મુખ્ય ચલો:

| ચલ                     | વિકાસ મૂળભૂત               | વર્ણન                                                                                             |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                  | સર્વર પોર્ટ                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | અગ્ર માટે આધાર URL                                                                                 |
| `JWT_SECRET`           | (સ્ટાર્ટઅપ સમયે જનરેટ થયેલ)   | JWT હસ્તાક્ષર ગુપ્ત                                                                                  |
| `INITIAL_PASSWORD`     | _(અનસેટ)_                 | વૈકલ્પિક પ્રથમ-બૂટ પાસવર્ડ; ઑનબોર્ડિંગ વિઝાર્ડ માટે સેટ કર્યા વિના છોડો (લૉગ ઑફ-લૂપબૅકમાં વન-ટાઇમ બૂટસ્ટ્રેપ ટોકન) |
| `APP_LOG_LEVEL`        | `info`                   | લૉગ વર્બોસિટી લેવલ                                                                                 |

### ડેશબોર્ડ સેટિંગ્સ

ડેશબોર્ડ એ સુવિધાઓ માટે UI ટૉગલ પ્રદાન કરે છે જે પર્યાવરણ ચલો દ્વારા પણ ગોઠવી શકાય છે:

| સ્થાન સેટ કરી રહ્યું છે | ટૉગલ કરો      | વર્ણન                          |
| ----------------- | ------------- | ----------------------------- |
| સેટિંગ્સ → અદ્યતન     | ડીબગ મોડ      | ડીબગ વિનંતી લૉગ્સ સક્ષમ કરો (UI) |
| સેટિંગ્સ → સામાન્ય    | સાઇડબાર દૃશ્યતા | Show/hide સાઇડબાર વિભાગો      |

આ સેટિંગ્સ ડેટાબેઝમાં સંગ્રહિત થાય છે અને પુનઃપ્રારંભમાં ચાલુ રહે છે, જ્યારે સેટ કરવામાં આવે ત્યારે env var ડિફોલ્ટ્સને ઓવરરાઇડ કરે છે.

### સ્થાનિક રીતે ચાલી રહ્યું છે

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

ફાળો આપનાર બિલ્ડ કમ્પાઇલ-ઓન્લી માન્યતા કરે છે: તે એકલ વિતરણને એસેમ્બલ કરતું નથી અથવા વૈકલ્પિક મૂળ પેકેજિંગ અસ્કયામતોનું નિર્માણ કરતું નથી. જ્યારે તમારે શિપેબલ બંડલને માન્ય કરવાની જરૂર હોય ત્યારે નિયમિત ઉત્પાદન બિલ્ડનો ઉપયોગ કરો.

### આઉટપુટ લેઆઉટ બનાવો

| ડિરેક્ટરી   | સામગ્રી                                                             | ટ્રેક કરેલ |
| --------- | ------------------------------------------------------------------ | ------- |
| `src/`    | એપ્લિકેશન સ્ત્રોત (TypeScript / TSX)                                   | હા      |
| `.build/` | મધ્યવર્તી — `next build` આઉટપુટ (gitignored, `distDir = .build/next`) | ના      |
| `dist/`   | `assembleStandalone` દ્વારા એસેમ્બલ કરેલ શિપેબલ બંડલ — (ગીટ ઇગ્નોર કરેલ)   | ના      |

બિલ્ડ પાઇપલાઇન એક પાસ છે:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` વધુમાં બંને ડિરેક્ટરીઓ પહેલા સાફ કરે છે અને `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ને ડિપ્લોય ઇન્ટિગ્રિટી સેન્ટિનલ તરીકે લખે છે.

`npm run build:contributor` બેકએન્ડ-ઓન્લી બિલ્ડ પ્રોફાઇલનો ઉપયોગ કરે છે. તે બિલ્ડ કરતી વખતે ડેશબોર્ડ UI ફાઇલોને અસ્થાયી રૂપે સ્ટબ કરે છે, API રૂટ હેન્ડલર્સ રાખે છે અને બિલ્ડ પછી મૂળ ફાઇલોને પુનઃસ્થાપિત કરે છે. ડેશબોર્ડ UI અસર કરતા ફેરફારો માટે અથવા સંપૂર્ણ પ્રકાશન માન્યતા માટે `npm run build` ઉપયોગ કરો; ફાળો આપનાર પ્રોફાઇલ પ્રકાશન બિલ્ડ માટે રિપ્લેસમેન્ટ નથી.

> **VPS જમાવટ નોંધ:** રિમોટ ઈમેજ ડિરેક્ટરી `/usr/lib/node_modules/omniroute/app/` અપરિવર્તિત છે. જમાવટ કૌશલ્ય તેમાં `dist/` ની સામગ્રીને rs sync કરે છે. ફક્ત ઇન-રેપો બિલ્ડ આઉટપુટ પાથ ખસેડવામાં આવ્યો છે (`app/` → `dist/`).

ડિફોલ્ટ URLs:

- **ડેશબોર્ડ** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git કાર્યપ્રવાહ

> ⚠️ **`main` પર ક્યારેય સીધું commit કરશો નહીં.** હંમેશાં feature branches નો ઉપયોગ કરો.
>
> **PR base:** સક્રિય `release/vX.Y.Z` branch ને લક્ષ્ય બનાવો (`main` ને નહીં). દરેક release માટે અલગ branch + ship સમયે tag ના મોડેલ માટે
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) જુઓ.

```bash
# સક્રિય release ના નવીનતમ સ્થાનથી branch બનાવો (ઉદાહરણ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ફેરફારો કરો ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 સાથે Pull Request ખોલો
```

### Branch નામકરણ

| Prefix      | હેતુ                        |
| ----------- | ------------------------- |
| `feat/`     | નવી સુવિધાઓ                |
| `fix/`      | Bug સુધારાઓ                |
| `refactor/` | Code નું પુનર્ગઠન             |
| `docs/`     | Documentation માં ફેરફારો   |
| `test/`     | Test ઉમેરાઓ/સુધારાઓ         |
| `chore/`    | Tooling, CI, dependencies |

### Commit સંદેશાઓ

[Conventional Commits](https://www.conventionalcommits.org/) ને અનુસરો:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## ચાલી રહેલ ટેસ્ટ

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

કવરેજ નોંધો:

- `npm run test:coverage` `c8` ચલાવતા પહેલા `coverage/` સાફ કરે છે. તે મુખ્ય યુનિટ ટેસ્ટ સ્યુટ માટે સ્ત્રોત કવરેજને માપે છે, `tests/**` બાકાત રાખે છે અને `open-sse/**` સમાવેશ કરે છે.
- તેના `--check-coverage` ફ્લેગ્સ 60% statements/lines/functions/branches. ને લાગુ કરે છે તે [`AGENTS.md`](../../../AGENTS.md) માં હાર્ડ રૂલ 9 નું સંપૂર્ણ માળખું છે, પુલ વિનંતીનો નિર્ણય લેતી પટ્ટી નથી.
- બ્લોકીંગ બાર એ કવરેજ રેચેટ છે: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) માં `coverage.*` મેટ્રિક્સ, CI દ્વારા નક્કી કરવામાં આવે છે** કવરેજ** તપાસો તે ફાઇલમાંથી વર્તમાન મૂલ્યો વાંચો, દસ્તાવેજમાંથી નહીં: પ્રકાશન તેમને `npm run quality:ratchet -- --update` સાથે કડક કરે છે. એક રન જે 60% ફ્લોર પસાર કરે છે તે હજી પણ રેચેટને નિષ્ફળ કરી શકે છે.
- સામાન્ય વિકાસ મશીન પર મોનોલિથિક `npm run test:coverage` સમાપ્ત થઈ શકશે નહીં. આખો સ્યુટ કાચા V8 કવરેજના દસ ગીગાબાઇટ્સ લખે છે, અને `c8` રનના અંતે તે બધાને ફોલ્ડ કરે છે. CI તે રીતે ચલાવતું નથી. દરેક યુનિટ શાર્ડ તેના પોતાના કવરેજને ફોલ્ડ કરે છે, અને કવરેજ જોબ શાર્ડ પરિણામોને એક રિપોર્ટમાં જોડે છે ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), વિભાગો "યુનિટ કવરેજ: શાર્ડ દીઠ મર્જ" અને "કવરેજ રેચેટ `test-coverage` માં ચાલે છે").
- પુલ વિનંતી નક્કી કરતા પરિણામને વાંચવા માટે, તેને ખોલો** કવરેજ** તપાસો જોબ સારાંશ કવરેજ રિપોર્ટ અને રેચેટ પરિણામ ધરાવે છે, અને `coverage-report` આર્ટિફેક્ટ `coverage-summary.json` અને `coverage-report.md` ધરાવે છે. કામ ત્યારે જ ચાલે છે જ્યારે દરેક યુનિટ શાર્ડ દોડીને પસાર થાય. ડ્રાફ્ટ પુલ રિક્વેસ્ટ પર, પુલ રિક્વેસ્ટ પર CI વર્ગીકૃત કરે છે કે કોડમાં કોઈ ફેરફાર થયો નથી, અથવા લાલ શાર્ડ પછી,** કવરેજ** કોઈ સારાંશ અથવા આર્ટિફેક્ટ વિના, છોડેલ તરીકે બતાવે છે. બિન-ડ્રાફ્ટ પુલ વિનંતી પર જે કોડમાં ફેરફાર કરે છે અને આ ભંડારની શાખામાંથી ખોલવામાં આવી હતી,**PR કવરેજ ટિપ્પણી** જોબ એક ટિપ્પણી તરીકે રિપોર્ટ પોસ્ટ કરે છે. જ્યારે કવરેજ ચાલતું ન હતું, ત્યારે તે ટિપ્પણી કહે છે કે કવરેજ આર્ટિફેક્ટ ઉપલબ્ધ ન હતું.
- જો PR ઉત્પાદન કોડને `src/`, `open-sse/`, `electron/`, અથવા `bin/` માં બદલે છે, તો તેણે તે જ PR માં સ્વયંસંચાલિત પરીક્ષણો ઉમેરવી અથવા અપડેટ કરવી આવશ્યક છે.
- `npm run coverage:report` નવીનતમ કવરેજ રનમાંથી વિગતવાર ફાઇલ-બાય-ફાઇલ રિપોર્ટ છાપે છે
- `npm run test:coverage:legacy` ઐતિહાસિક સરખામણી માટે જૂના મેટ્રિકને સાચવે છે
- તબક્કાવાર કવરેજ સુધારણા રોડમેપ માટે `docs/ops/COVERAGE_PLAN.md` જુઓ

### પુલ વિનંતી જરૂરીયાતો

PR ખોલતા પહેલા, તમે જે બદલ્યું છે તેના માટે ધ્યાન કેન્દ્રિત લૂપ ચલાવવા માટે [યોગદાન ગોલ્ડન પાથનો](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ઉપયોગ કરો. સંપૂર્ણ યુનિટ સ્યુટ ( CI માં શાર્ડેડ, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) જુઓ), Vitest, કવરેજ ફ્લોર અને રેચેટ (ઉપર "કવરેજ નોટ્સ" જુઓ), અને પ્રોડક્શન બિલ્ડ CI ની જવાબદારી છે — તેને સ્થાનિક રીતે ચલાવવું એ કોઈ સિગ્નલ ઉમેરતું નથી PR ચેક તમને પહેલાથી આપશે નહીં, અને નાના મશીનો પર તે હોસ્ટ કરી શકે છે (ઉપર "#8084 નોટ્સ").

- તમારા ફેરફારને આવરી લેતી પરીક્ષણ ફાઇલો ચલાવો: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` ચલાવો
- જ્યારે પણ ઉત્પાદન કોડ બદલાય ત્યારે સમાન PR માં સ્વચાલિત પરીક્ષણો શામેલ કરો અથવા અપડેટ કરો
- `node:test` ફાઇલોમાં, દરેક ઉચ્ચ-સ્તરના `await` (જેમ કે `await import(...)`) ને પ્રથમ `test()` / `describe()` પહેલાં મૂકો: `--test-force-exit` હેઠળ, તે પછી નોંધાયેલ પરીક્ષણો ચૂપચાપ ક્યારેય ચાલશે નહીં (#18045; `npm run check:test-tla-order` દ્વારા લાગુ )
- જ્યારે પ્રોડક્શન કોડ બદલાય ત્યારે PR વર્ણનમાં બદલાયેલ અથવા ઉમેરવામાં આવેલી ટેસ્ટ ફાઇલોનો સમાવેશ કરો
- જ્યારે પ્રોજેક્ટ રહસ્યો CI માં ગોઠવેલ હોય ત્યારે PR પર SonarQube પરિણામ તપાસો

વર્તમાન પરીક્ષણ સ્થિતિ:** 122 યુનિટ ટેસ્ટ ફાઇલો** આવરણ

- પ્રદાતા અનુવાદકો અને ફોર્મેટ રૂપાંતર
- દર મર્યાદા, સર્કિટ બ્રેકર અને સ્થિતિસ્થાપકતા
- સિમેન્ટીક કેશ, આઇડમ્પોટેન્સી, પ્રોગ્રેસ ટ્રેકિંગ
- ડેટાબેઝ ઓપરેશન્સ અને સ્કીમા (21 DB મોડ્યુલ્સ)
- OAuth પ્રવાહ અને પ્રમાણીકરણ
- API એન્ડપોઇન્ટ માન્યતા (Zod v4)
- MCP સર્વર સાધનો અને અવકાશ અમલીકરણ
- મેમરી અને સ્કિલ્સ સિસ્ટમ્સ

---

## કોડ શૈલી

- **ESLint** — કમિટ કરતાં પહેલાં `npm run lint` ચલાવો
- **Prettier** — કમિટ કરતી વખતે `lint-staged` દ્વારા આપમેળે ફોર્મેટ થાય છે (2 સ્પેસ, સેમિકોલન, ડબલ ક્વોટ્સ, 100 અક્ષરની પહોળાઈ, es5 ટ્રેલિંગ કોમા)
- **TypeScript** — `src/` નો તમામ કોડ `.ts`/`.tsx` નો ઉપયોગ કરે છે; `open-sse/` `.ts`/`.js` નો ઉપયોગ કરે છે; TSDoc (`@param`, `@returns`, `@throws`) વડે દસ્તાવેજીકરણ કરો
- **`eval()` નહીં** — ESLint `no-eval`, `no-implied-eval`, `no-new-func` લાગુ કરે છે
- **Zod માન્યતા** — તમામ API ઇનપુટની માન્યતા માટે Zod v4 સ્કીમાનો ઉપયોગ કરો
- **નામકરણ**: ફાઇલો = camelCase/kebab-case, કમ્પોનન્ટ્સ = PascalCase, કોન્સ્ટન્ટ્સ = UPPER_SNAKE

### ભૂલ સંચાલન / ખાલી catch બ્લોક્સ

ક્યારેય `catch` ને સમજૂતી વિના ન છોડો. તેને બેમાંથી એક શ્રેણીમાં વર્ગીકૃત કરો (આ
"SSE સ્ટ્રીમ્સમાં ભૂલોને ક્યારેય ચૂપચાપ અવગણવી નહીં" એવા કડક નિયમને વ્યવહારમાં મૂકે છે):

- **ઇરાદાપૂર્વક (અમારી પોતાની શ્રેષ્ઠ-પ્રયાસવાળી સફાઈ/ટેલિમેટ્રી)** — અહીં નિષ્ફળતા અપેક્ષિત અને
  હાનિરહિત છે; એક લીટીની કારણદર્શક ટિપ્પણી ઉમેરો, લોગિંગ નહીં (દરેક વિનંતી પર લોગિંગ કરવાથી થતો
  ઘોંઘાટ આ પ્રથા ટાળે છે).

  ```ts
  } catch {} // ક્લાયન્ટ ડિસ્કનેક્ટ થયા પછી પહેલેથી બંધ કંટ્રોલરને બંધ કરવાનો પ્રયાસ અપેક્ષિત છે
  ```

- **લોગ કરવું જોઈએ (બાહ્ય/કોલર દ્વારા આપવામાં આવેલ કોડ, અથવા અવગણવાથી નિયંત્રણ પ્રવાહ બદલાય)** — `catch`
  રાખો (તેને ક્યારેય સ્ટ્રીમ તોડવા ન દો), પરંતુ સંદર્ભયુક્ત `console.debug`/`warn` ઉત્સર્જિત કરો જેથી
  નિષ્ફળતા શોધી શકાય.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

અમલમાં મૂકેલા ઉદાહરણો માટે `open-sse/utils/stream.ts` અને `open-sse/utils/streamHandler.ts` જુઓ.

---

## પ્રોજેક્ટ માળખું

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

## નવો પ્રદાતા ઉમેરવો

### પગલું 1: પ્રદાતાના સ્થિરાંકોની નોંધણી કરો

`src/shared/constants/providers.ts`માં ઉમેરો — મોડ્યુલ લોડ થતી વખતે Zod દ્વારા માન્યતા ચકાસવામાં આવે છે.

### પગલું 2: એક્ઝિક્યુટર ઉમેરો (જો કસ્ટમ લોજિકની જરૂર હોય)

બેઝ એક્ઝિક્યુટરને વિસ્તૃત કરતું એક્ઝિક્યુટર `open-sse/executors/your-provider.ts`માં બનાવો.

### પગલું 3: ટ્રાન્સલેટર ઉમેરો (જો ફોર્મેટ OpenAI ન હોય)

`open-sse/translator/`માં રિક્વેસ્ટ/રિસ્પોન્સ ટ્રાન્સલેટર બનાવો.

### પગલું 4: OAuth કૉન્ફિગ ઉમેરો (જો OAuth-આધારિત હોય)

`src/lib/oauth/constants/oauth.ts`માં OAuth ક્રેડેન્શિયલ્સ અને `src/lib/oauth/services/`માં સર્વિસ ઉમેરો.

જો અપસ્ટ્રીમ પ્રદાતા તેની જાહેર CLI / બ્રાઉઝર બંડલમાં જાહેર OAuth client_id/secret અથવા Firebase Web API કી વિતરિત કરતો હોય, તો તેને સ્ટ્રિંગ લિટરલ તરીકે **એમ્બેડ કરશો નહીં**. `open-sse/utils/publicCreds.ts`માંથી `resolvePublicCred()`નો ઉપયોગ કરો અને `EMBEDDED_DEFAULTS`માં માસ્ક કરેલી બાઇટ એન્ટ્રી ઉમેરો. સંપૂર્ણ ફરજિયાત કાર્યપ્રવાહનું દસ્તાવેજીકરણ [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)માં કરેલું છે.

હેન્ડલર્સ/એક્ઝિક્યુટર્સની અંદર, ક્લાયન્ટ સુધી પહોંચતા ભૂલ સંદેશાઓ `open-sse/utils/error.ts`માંથી `buildErrorBody()` / `sanitizeErrorMessage()` મારફતે જ પસાર થવા જોઈએ — Response બૉડીમાં ક્યારેય કાચું `err.stack` અથવા `err.message` મૂકશો નહીં. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) જુઓ.

### પગલું 5: મોડેલોની નોંધણી કરો

`open-sse/config/providerRegistry.ts`માં મોડેલની વ્યાખ્યાઓ ઉમેરો.

### પગલું 6: પરીક્ષણો ઉમેરો

ઓછામાં ઓછા નીચેની બાબતોને આવરી લેતા યુનિટ પરીક્ષણો `tests/unit/`માં લખો:

- પ્રદાતાની નોંધણી
- રિક્વેસ્ટ/રિસ્પોન્સ ટ્રાન્સલેશન
- ભૂલ વ્યવસ્થાપન

---

## 10 મિનિટમાં મફત યોજનાને ઠીક કરો

1. પ્રદાતાનું અધિકૃત પૃષ્ઠ ખોલો. વાક્ય અથવા JSON ફીલ્ડની નકલ કરો જે ફેરફાર દર્શાવે છે.
2. `open-sse/config/freeModelCatalog.data.ts` માં પંક્તિ શોધો. `monthlyTokens`, `freeType`, અથવા IDs જરૂર મુજબ અપડેટ કરો. `// evidence:` ટિપ્પણીને URL, તારીખ અને અવતરણ સાથે અપડેટ કરો. `FREE_CATALOG_CURATED_AT` તમે જે તારીખે સ્ત્રોત તપાસ્યો તે તારીખ પર સેટ કરો.
3. એક પંક્તિ માટે જે હજી પણ મફત ઍક્સેસ આપે છે, અપડેટ કરેલ પ્રદાતા અને મોડેલ IDs અને સત્તાવાર સ્ત્રોત URL સાથે સહાયક ચલાવો.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   તે પંક્તિ માટે કોઈપણ એન્ટ્રીને બદલીને, `config/quality/free-catalog-evidence.json` માં `evidence` એરેમાં JSON ઉમેરો. જો વિનંતી કરવામાં આવી હોય, તો સારાંશ, મર્યાદાઓ અને તમારું નામ અથવા GitHub હેન્ડલ સાથે દરેક `TODO` ભરો. જો હાજર હોય તો `debt` માંથી પંક્તિની જૂની કી દૂર કરો. મોડલ IDs માટેના જૂના રેકોર્ડ્સ દૂર કરો કે જેને દૂર કરવામાં આવ્યા હતા, તેનું નામ બદલ્યું હતું અથવા `discontinued` ચિહ્નિત કરવામાં આવ્યું હતું.

4. સમાન PR માં, `scripts/quality/catalog-drift/manifest.json` માં પ્રદાતાની ચકાસણીને અપડેટ કરો. અપેક્ષિત શબ્દસમૂહ અથવા JSON નિવેદન, `excerpt.sha256_16`, અને `backs` લાગુ પડે તે પ્રમાણે અપડેટ કરો. જો પ્રદાતા પાસે કોઈ ન હોય તો ચકાસણી ઉમેરો. પ્રદાતાના પોતાના ડોમેન પર પૃષ્ઠ અથવા API પર સાર્વજનિક GET ઉપયોગ કરો. જો આજના સ્ત્રોત સૂચિનો વિરોધાભાસ કરે છે અને ફિક્સ માટે રાહ જોવી પડશે, તો તેને છુપાવવા માટે `backs` બદલશો નહીં. અંકમાં અને PR વર્ણનમાં આવું કહો. જો પ્રોબ હજુ પણ એ જ ફેરફાર શોધી કાઢે છે જ્યારે સમસ્યા પૂર્ણ થાય તેમ બંધ થઈ જાય, તો ડિટેક્ટર ટિપ્પણી કરે છે કે ચકાસણી હજુ પણ જૂની આધારરેખા જુએ છે.
5. બંને તપાસ ચલાવો.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR ખોલો અને તેના વર્ણનમાં `Closes #<issue>` ઉમેરો.

[ફ્રી પ્લાનમાં ફેરફારની જાણ કરો](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). જ્યારે ઇશ્યૂ રાઇટિંગ સક્ષમ હોય, ત્યારે ડેઇલી ડિટેક્ટર `catalog-drift` ઇશ્યૂ ખોલે છે જેને કોઈપણ પસંદ કરી શકે છે.

---

## Pull Request ચેકલિસ્ટ

- [ ] ટેસ્ટ્સ પાસ થાય છે (`npm test`)
- [ ] લિન્ટિંગ પાસ થાય છે (`npm run lint`)
- [ ] બિલ્ડ સફળ થાય છે (`npm run build`)
- [ ] નવા સાર્વજનિક ફંક્શન્સ અને ઇન્ટરફેસ માટે TypeScript પ્રકારો ઉમેર્યા છે
- [ ] કોઈ હાર્ડકોડેડ સિક્રેટ્સ અથવા ફૉલબૅક મૂલ્યો નથી
- [ ] સાર્વજનિક અપસ્ટ્રીમ ક્રેડેન્શિયલ્સ `resolvePublicCred()` મારફતે એમ્બેડ કર્યાં છે ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) જુઓ), ક્યારેય લિટરલ્સ તરીકે નહીં
- [ ] ભૂલ પ્રતિસાદો `buildErrorBody()` / `sanitizeErrorMessage()` મારફતે રૂટ થાય છે — પ્રતિસાદ બોડીમાં કોઈ કાચા સ્ટૅક ટ્રેસ નથી ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) જુઓ)
- [ ] શેલ કમાન્ડ્સ (`exec` / `spawn`) રનટાઇમ મૂલ્યોને સ્ટ્રિંગ ઇન્ટરપોલેશન મારફતે નહીં, પરંતુ `env` મારફતે પસાર કરે છે
- [ ] બધા ઇનપુટ્સ Zod સ્કીમા વડે માન્ય કરેલા છે
- [ ] વપરાશકર્તાને અસર કરતા ફેરફારો માટે `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` હેઠળ ચેન્જલૉગ **ફ્રેગમેન્ટ** ઉમેર્યો છે ([`changelog.d/README.md`](../../../changelog.d/README.md) જુઓ) — `CHANGELOG.md`ને સીધું સંપાદિત કરશો **નહીં**; ફ્રેગમેન્ટ્સને રિલીઝ સમયે એકત્રિત કરવામાં આવે છે અને PRs વચ્ચે ક્યારેય સંઘર્ષ થતો નથી
- [ ] દસ્તાવેજીકરણ અપડેટ કર્યું છે (જો લાગુ પડતું હોય)
- [ ] કોઈ નવી CodeQL / Secret-Scanning ચેતવણીઓ ખોલવામાં આવી નથી, અથવા દરેકને સંબંધિત `docs/security/` દસ્તાવેજનો સંદર્ભ આપતા ટેક્નિકલ વાજબીકરણ સાથે રદ કરવામાં આવી છે
- [ ] ચાઇલ્ડ પ્રોસેસ શરૂ કરતા રૂટ્સ (`/api/mcp/`, `/api/cli-tools/runtime/`)ને `src/server/authz/routeGuard.ts`માં `isLocalOnlyPath()` તરીકે વર્ગીકૃત કર્યા છે — [કડક નિયમ #15](docs/security/ROUTE_GUARD_TIERS.md) જુઓ
- [ ] કમિટ સંદેશાઓમાં AI/બોટ `Co-authored-by` ટ્રેલર્સ નથી (કડક નિયમ #16) — જે માનવીય સહયોગીઓના કાર્યનો પુનઃઉપયોગ થયો છે તેમને પ્રમાણભૂત `Co-authored-by: Name <email>` ટ્રેલર્સ દ્વારા શ્રેય આપવામાં આવ્યો છે

---

## રિલીઝિંગ

રિલીઝનું સંચાલન `/generate-release` વર્કફ્લો દ્વારા થાય છે. જ્યારે નવી GitHub Release બનાવવામાં આવે છે, ત્યારે પેકેજ GitHub Actions દ્વારા **આપમેળે npm પર પ્રકાશિત થાય છે**.

VPS ડિપ્લોયમેન્ટ માટે, `npm run build:release` નો ઉપયોગ કરો (`npm run build` નો નહીં) — તે સ્વચ્છ
રીબિલ્ડ કરે છે, બંડલને `dist/` માં એસેમ્બલ કરે છે અને `dist/BUILD_SHA` સેન્ટિનલ લખે છે.
ત્યારબાદ રિમોટ `app/` ડિરેક્ટરીમાં `dist/` ને rsync કરતી `/deploy-vps-*-cc` સ્કિલ્સનો ઉપયોગ કરો.

---

## મદદ મેળવી રહી છે

- **આર્કિટેક્ચર** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) જુઓ
- **API સંદર્ભ** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) જુઓ
- **સુરક્ષા દસ્તાવેજો** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ઑપ્સ ડૉક્સ** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **મુદ્દાઓ** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
