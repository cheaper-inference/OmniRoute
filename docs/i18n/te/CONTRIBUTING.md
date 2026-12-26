# Contributing to OmniRoute (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## అభివృద్ధి సెటప్

### ముందస్తు అవసరాలు

- **Node.js** `>=22.22.2 <23`, లేదా `>=24.0.0 <27` (సిఫార్సు చేయబడింది: 24 LTS)
- **npm** 10 +

> **నోడ్ 24తోWindows :** ప్రస్తుత 24 LTS ప్యాచ్ విడుదలను ఉపయోగించండి (కనీసం 24.20.0). `--test-force-exit` ప్రక్రియను మూసివేసినప్పుడు విజయవంతమైన పరీక్షల తర్వాత మునుపటి విడుదలలు నిలిపివేయబడతాయి. నోడ్ యొక్క [Windows libuv పరిష్కారము](https://github.com/nodejs/node/pull/61999) ఈ రన్టైమ్ క్రాష్ను సూచిస్తుంది; పరీక్ష ప్రకటనలు మరియు రన్నర్ నిష్క్రమణ తనిఖీలను ప్రారంభించి ఉంచండి.

- **Git**

### క్లోన్ & ఇన్స్టాల్ చేయండి

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ఇన్స్టాలేషన్ కోసం దాని స్వంత డిపెండెన్సీ ట్రీతో చెక్అవుట్ని ఉపయోగించండి. CI యొక్క npm వెర్షన్తో సరిపోలడానికి, [config/ci/toolchain.json](../../../config/ci/toolchain.json) లో పిన్ని ఉపయోగించండి.

`setup:dev` లాక్ చేయబడిన Bun ఎక్జిక్యూటబుల్ను సిద్ధం చేస్తుంది, ఇన్స్టాల్ చేయబడిన స్థానిక రన్టైమ్లను ధృవీకరిస్తుంది, `.env` సమకాలీకరించబడుతుంది మరియు హస్కీ హుక్స్లను ఇన్స్టాల్ చేస్తుంది. స్థానికంగా ఇంటిగ్రేషన్ సూట్ను అమలు చేయడానికి ముందు OpenCode ఎక్జిక్యూటబుల్ను సిద్ధం చేయండి.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### ఎన్విరాన్మెంట్ వేరియబుల్స్

టెంప్లేట్ నుండి `.env` సృష్టించడానికి లేదా తప్పిపోయిన ఎంట్రీలను జోడించడానికి `npm run env:sync` అమలు చేయండి. ఇది కొత్త పర్యావరణం కోసం యంత్రం ID ఉప్పును ఉత్పత్తి చేస్తుంది మరియు ఇప్పటికే ఉన్న విలువలను సంరక్షిస్తుంది. సర్వర్ మొదటి ప్రారంభంలో JWT మరియు API కీ రహస్యాలను అందిస్తుంది.

అభివృద్ధి కోసం కీలక వేరియబుల్స్:

| వేరియబుల్              | అభివృద్ధి డిఫాల్ట్           | వివరణ                                                                                                                                    |
| ---------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                      | సర్వర్ పోర్ట్                                                                                                                            |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`     | ఫ్రంటెండ్ కోసం బేస్ URL                                                                                                                  |
| `JWT_SECRET`           | (ప్రారంభంలో రూపొందించబడింది) | JWT సంతకం రహస్యం                                                                                                                         |
| `INITIAL_PASSWORD`     | _(సెట్ చేయనిది)_             | ఐచ్ఛిక మొదటి-బూట్ పాస్వర్డ్; ఆన్బోర్డింగ్ విజార్డ్ కోసం సెట్ చేయకుండా వదిలివేయండి (లాగ్ల ఆఫ్-లూప్బ్యాక్లో ఒక-పర్యాయ బూట్స్ట్రాప్ టోకెన్) |
| `APP_LOG_LEVEL`        | `info`                       | లాగ్ వెర్బోసిటీ స్థాయి                                                                                                                   |

### డాష్బోర్డ్ సెట్టింగ్లు

ఎన్విరాన్మెంట్ వేరియబుల్స్ ద్వారా కూడా కాన్ఫిగర్ చేయగల ఫీచర్ల కోసం డాష్బోర్డ్ UI టోగుల్లను అందిస్తుంది:

| స్థానాన్ని సెట్ చేస్తోంది | టోగుల్ చేయండి      | వివరణ                                   |
| ------------------------- | ------------------ | --------------------------------------- |
| సెట్టింగులు → అధునాతన     | డీబగ్ మోడ్         | డీబగ్ అభ్యర్థన లాగ్లను ప్రారంభించు (UI) |
| సెట్టింగులు → జనరల్       | సైడ్బార్ దృశ్యమానత | Show/hide సైడ్బార్ విభాగాలు             |

ఈ సెట్టింగ్లు డేటాబేస్లో నిల్వ చేయబడతాయి మరియు పునఃప్రారంభించే అంతటా కొనసాగుతాయి, సెట్ చేసినప్పుడు env var డిఫాల్ట్లను భర్తీ చేస్తాయి.

### స్థానికంగా నడుస్తోంది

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

కంట్రిబ్యూటర్ బిల్డ్ కంపైల్-మాత్రమే ధ్రువీకరణను నిర్వహిస్తుంది: ఇది స్వతంత్ర పంపిణీని సమీకరించదు లేదా ఐచ్ఛిక స్థానిక ప్యాకేజింగ్ ఆస్తులను నిర్మించదు. మీరు రవాణా చేయగల బండిల్ను ధృవీకరించాల్సిన అవసరం వచ్చినప్పుడు సాధారణ ఉత్పత్తి నిర్మాణాన్ని ఉపయోగించండి.

### అవుట్పుట్ లేఅవుట్ను రూపొందించండి

| డైరెక్టరీ | కంటెంట్లు                                                                        | ట్రాక్ చేయబడింది |
| --------- | -------------------------------------------------------------------------------- | ---------------- |
| `src/`    | అప్లికేషన్ మూలం (TypeScript / TSX)                                               | అవును            |
| `.build/` | మధ్యవర్తులు — `next build` అవుట్పుట్ (gitignored, `distDir = .build/next`)       | నం               |
| `dist/`   | రవాణా చేయదగిన బండిల్ — `assembleStandalone` ద్వారా సమీకరించబడింది (జిటిగ్నోర్డ్) | నం               |

బిల్డ్ పైప్లైన్ ఒకే పాస్:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` అదనంగా రెండు డైరెక్టరీలను ముందుగా క్లీన్ చేస్తుంది మరియు `dist/BUILD_SHA` (= `git rev-parse --short HEAD`)ని డిప్లాయ్ ఇంటెగ్రిటీ సెంటినల్గా వ్రాస్తుంది.

`npm run build:contributor` బ్యాకెండ్-మాత్రమే బిల్డ్ ప్రొఫైల్ని ఉపయోగిస్తుంది. ఇది నిర్మించేటప్పుడు డాష్బోర్డ్ UI ఫైల్లను తాత్కాలికంగా స్టబ్ చేస్తుంది, API రూట్ హ్యాండ్లర్లను ఉంచుతుంది మరియు బిల్డ్ తర్వాత అసలు ఫైల్లను పునరుద్ధరిస్తుంది. డాష్బోర్డ్ UI ప్రభావితం చేసే మార్పుల కోసం లేదా పూర్తి విడుదల ధ్రువీకరణ కోసం `npm run build` ఉపయోగించండి; కంట్రిబ్యూటర్ ప్రొఫైల్ విడుదల బిల్డ్కు ప్రత్యామ్నాయం కాదు.

> **VPS విస్తరణ గమనిక:** రిమోట్ ఇమేజ్ డైరెక్టరీ `/usr/lib/node_modules/omniroute/app/` మారదు. డిప్లాయ్ స్కిల్స్ `dist/` లోని కంటెంట్లను దానిలోకి rsync చేస్తాయి. ఇన్-రెపో బిల్డ్ అవుట్పుట్ పాత్ మాత్రమే తరలించబడింది (`app/` → `dist/`).

డిఫాల్ట్ URLs:

- **డాష్బోర్డ్** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git వర్క్ఫ్లో

> ⚠️ **`main`కు నేరుగా ఎప్పటికీ కమిట్ చేయవద్దు.** ఎల్లప్పుడూ ఫీచర్ బ్రాంచ్లను ఉపయోగించండి.
>
> **PR బేస్:** సక్రియంగా ఉన్న `release/vX.Y.Z` బ్రాంచ్ను లక్ష్యంగా చేసుకోండి (`main`ను కాదు). ప్రతి విడుదలకు ఒక బ్రాంచ్ + విడుదల సమయంలో ట్యాగ్ మోడల్ గురించి తెలుసుకోవడానికి
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) చూడండి.

```bash
# సక్రియంగా ఉన్న విడుదల తాజా స్థితి నుండి బ్రాంచ్ను సృష్టించండి (ఉదాహరణ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... మార్పులు చేయండి ...
git commit -m "feat: మీ మార్పును వివరించండి"
git push -u origin feat/your-feature-name
# base = release/v3.8.49తో ఒక Pull Requestను తెరవండి
```

### బ్రాంచ్ నామకరణం

| ప్రిఫిక్స్  | ఉద్దేశ్యం                    |
| ----------- | ---------------------------- |
| `feat/`     | కొత్త ఫీచర్లు                |
| `fix/`      | బగ్ పరిష్కారాలు              |
| `refactor/` | కోడ్ పునర్వ్యవస్థీకరణ        |
| `docs/`     | డాక్యుమెంటేషన్ మార్పులు      |
| `test/`     | టెస్ట్ల చేర్పులు/పరిష్కారాలు |
| `chore/`    | టూలింగ్, CI, డిపెండెన్సీలు   |

### కమిట్ సందేశాలు

[Conventional Commits](https://www.conventionalcommits.org/)ను అనుసరించండి:

```
feat: ప్రొవైడర్ కాల్ల కోసం సర్క్యూట్ బ్రేకర్ను జోడించండి
fix: JWT సీక్రెట్ ధ్రువీకరణ ఎడ్జ్ కేసును పరిష్కరించండి
docs: PII రక్షణతో SECURITY.mdను నవీకరించండి
test: పరిశీలనీయత యూనిట్ టెస్ట్లను జోడించండి
refactor(db): రేట్ లిమిట్ టేబుల్లను ఏకీకృతం చేయండి
```

స్కోప్లు (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## రన్నింగ్ టెస్టులు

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

కవరేజ్ నోట్స్:

- `c8` ని అమలు చేయడానికి ముందు`npm run test:coverage` `coverage/` ని క్లియర్ చేస్తుంది. ఇది ప్రధాన యూనిట్ టెస్ట్ సూట్ కోసం సోర్స్ కవరేజీని కొలుస్తుంది, `tests/**` మినహాయిస్తుంది మరియు `open-sse/**` కలిగి ఉంటుంది.
- దీని `--check-coverage` ఫ్లాగ్లు 60% statements/lines/functions/branches. అమలు చేస్తాయి, ఇది [`AGENTS.md`](../../../AGENTS.md) లోని హార్డ్ రూల్ 9 యొక్క సంపూర్ణ అంతస్తు, పుల్ అభ్యర్థనను నిర్ణయించే బార్ కాదు.
- నిరోధించే పట్టీ అనేది కవరేజ్ రాట్చెట్: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) లోని `coverage.*` కొలమానాలు, CI ద్వారా నిర్ణయించబడుతుంది** కవరేజ్** తనిఖీ. ఆ ఫైల్ నుండి ప్రస్తుత విలువలను చదవండి, పత్రం నుండి కాదు: విడుదల వాటిని `npm run quality:ratchet -- --update` తో బిగిస్తుంది. 60% అంతస్తును దాటిన పరుగు ఇప్పటికీ రాట్చెట్లో విఫలమవుతుంది.
- ఒక సాధారణ అభివృద్ధి యంత్రంలో ఏకశిలా `npm run test:coverage` పూర్తి కాకపోవచ్చు. మొత్తం సూట్ పదుల గిగాబైట్ల ముడి V8 కవరేజీని వ్రాస్తుంది మరియు `c8` రన్ చివరిలో వాటన్నింటినీ మడవబడుతుంది. CI దానిని ఆ విధంగా అమలు చేయదు. ప్రతి యూనిట్ షార్డ్ దాని స్వంత కవరేజీని ముడుచుకుంటుంది మరియు కవరేజ్ జాబ్ షార్డ్ ఫలితాలను ఒక నివేదికగా మిళితం చేస్తుంది ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), విభాగాలు "యూనిట్ కవరేజ్: ప్రతి షార్డ్కు విలీనం చేయబడింది" మరియు "కవరేజ్ రాట్చెట్ `test-coverage` లో నడుస్తుంది").
- పుల్ అభ్యర్థనను నిర్ణయించే ఫలితాన్ని చదవడానికి, దాన్ని తెరవండి** కవరేజ్** తనిఖీ. ఉద్యోగ సారాంశం కవరేజ్ నివేదిక మరియు రాట్చెట్ ఫలితాన్ని కలిగి ఉంటుంది మరియు `coverage-report` కళాఖండం `coverage-summary.json` మరియు `coverage-report.md` కలిగి ఉంటుంది. ప్రతి యూనిట్ షార్డ్ రన్ మరియు పాస్ అయినప్పుడే ఉద్యోగం నడుస్తుంది. డ్రాఫ్ట్ పుల్ రిక్వెస్ట్పై, పుల్ రిక్వెస్ట్పై CI కోడ్ మార్పులు లేని విధంగా వర్గీకరిస్తుంది, లేదా ఎరుపు ముక్క తర్వాత,** కవరేజ్** సారాంశం లేదా కళాకృతి లేకుండా దాటవేయబడినట్లుగా చూపబడుతుంది. కోడ్ని మార్చే నాన్-డ్రాఫ్ట్ పుల్ అభ్యర్థనపై మరియు ఈ రిపోజిటరీ బ్రాంచ్ నుండి తెరవబడింది**PR కవరేజ్ వ్యాఖ్య** జాబ్ నివేదికను వ్యాఖ్యగా పోస్ట్ చేస్తుంది. కవరేజ్ అమలు కానప్పుడు, కవరేజ్ కళాకృతి అందుబాటులో లేదని ఆ వ్యాఖ్య చెబుతోంది.
- PR `src/`, `open-sse/`, `electron/` లేదా `bin/` లో ప్రొడక్షన్ కోడ్ని మార్చినట్లయితే, అది తప్పనిసరిగా అదే PR లో ఆటోమేటెడ్ పరీక్షలను జోడించాలి లేదా నవీకరించాలి
- `npm run coverage:report` తాజా కవరేజ్ రన్ నుండి వివరణాత్మక ఫైల్-బై-ఫైల్ నివేదికను ప్రింట్ చేస్తుంది
- `npm run test:coverage:legacy` చారిత్రక పోలిక కోసం పాత మెట్రిక్ను భద్రపరుస్తుంది
- దశలవారీ కవరేజ్ మెరుగుదల రోడ్మ్యాప్ కోసం `docs/ops/COVERAGE_PLAN.md` చూడండి

### పుల్ అభ్యర్థన అవసరాలు

PR తెరవడానికి ముందు, మీరు మార్చిన వాటి కోసం ఫోకస్డ్ లూప్ని అమలు చేయడానికి [కంట్రిబ్యూషన్ గోల్డెన్ పాత్ని](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ఉపయోగించండి. పూర్తి యూనిట్ సూట్ ( CI, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) చూడండి ), Vitest, కవరేజ్ ఫ్లోర్ మరియు రాట్చెట్ (పైన "కవరేజ్ నోట్స్" చూడండి), మరియు ప్రొడక్షన్ బిల్డ్ CI యొక్క బాధ్యత — వాటిని స్థానికంగా అమలు చేయడం వలన PR తనిఖీలు మీకు ఇప్పటికే ఇవ్వని సిగ్నల్ను జోడించవు మరియు చిన్న మెషీన్లపై ఇది#8084:

- మీ మార్పును కవర్ చేసే పరీక్ష ఫైల్లను అమలు చేయండి: `node --import tsx/esm --test tests/unit/<file>.test.ts`
- `npm run lint` ని అమలు చేయండి
- ప్రొడక్షన్ కోడ్ మారినప్పుడల్లా అదే PR లో స్వయంచాలక పరీక్షలను చేర్చండి లేదా నవీకరించండి
- `node:test` ఫైల్లలో, మొదటి `test()` / `describe()` ముందు ప్రతి ఉన్నత-స్థాయి `await` ( `await import(...)` వంటివి) ఉంచండి: `--test-force-exit` కింద, దాని తర్వాత నమోదు చేయబడిన పరీక్షలు నిశ్శబ్దంగా ఎప్పటికీ అమలు చేయబడవు (#18045; `npm run check:test-tla-order` ద్వారా అమలు చేయబడినవి)
- ఉత్పత్తి కోడ్ మారినప్పుడు PR వివరణలో మార్చబడిన లేదా జోడించిన పరీక్ష ఫైల్లను చేర్చండి
- ప్రాజెక్ట్ రహస్యాలు CI లో కాన్ఫిగర్ చేయబడినప్పుడు PR లో SonarQube ఫలితాన్ని తనిఖీ చేయండి

ప్రస్తుత పరీక్ష స్థితి:** 122 యూనిట్ పరీక్ష ఫైళ్లు** కవర్:

- ప్రొవైడర్ అనువాదకులు మరియు ఫార్మాట్ మార్పిడి
- రేటు పరిమితి, సర్క్యూట్ బ్రేకర్ మరియు స్థితిస్థాపకత
- సెమాంటిక్ కాష్, ఐడెంపోటెన్సీ, ప్రోగ్రెస్ ట్రాకింగ్
- డేటాబేస్ కార్యకలాపాలు మరియు స్కీమా (21 DB మాడ్యూల్స్)
- OAuth ప్రవాహాలు మరియు ప్రమాణీకరణ
- API ఎండ్పాయింట్ ధ్రువీకరణ (Zod v4)
- MCP సర్వర్ సాధనాలు మరియు స్కోప్ అమలు
- మెమరీ మరియు స్కిల్స్ సిస్టమ్స్

---

## కోడ్ శైలి

- **ESLint** — కమిట్ చేసే ముందు `npm run lint` అమలు చేయండి
- **Prettier** — కమిట్ సమయంలో `lint-staged` ద్వారా స్వయంచాలకంగా ఫార్మాట్ చేయబడుతుంది (2 స్పేస్లు, సెమీకోలన్లు, డబుల్ కోట్లు, 100 అక్షరాల వెడల్పు, es5 ట్రైలింగ్ కామాలు)
- **TypeScript** — మొత్తం `src/` కోడ్ `.ts`/`.tsx` ఉపయోగిస్తుంది; `open-sse/` `.ts`/`.js` ఉపయోగిస్తుంది; TSDocతో (`@param`, `@returns`, `@throws`) డాక్యుమెంట్ చేయండి
- **`eval()` వద్దు** — ESLint `no-eval`, `no-implied-eval`, `no-new-func`లను అమలు చేస్తుంది
- **Zod ధ్రువీకరణ** — అన్ని API ఇన్పుట్ ధ్రువీకరణల కోసం Zod v4 స్కీమాలను ఉపయోగించండి
- **నామకరణం**: ఫైళ్లు = camelCase/kebab-case, కాంపోనెంట్లు = PascalCase, స్థిరాంకాలు = UPPER_SNAKE

### లోపాల నిర్వహణ / ఖాళీ catch బ్లాక్లు

ఎప్పుడూ `catch`ను వివరణ లేకుండా వదిలివేయవద్దు. దాన్ని రెండు వర్గాల్లో ఒకదానిగా వర్గీకరించండి ("SSE స్ట్రీమ్లలో లోపాలను ఎప్పుడూ నిశ్శబ్దంగా విస్మరించవద్దు" అనే కఠిన నియమాన్ని ఆచరణలో పెడుతుంది):

- **ఉద్దేశపూర్వకం (మన స్వంత సాధ్యమైనంత-ఉత్తమమైన క్లీనప్/టెలిమెట్రీ)** — ఇక్కడ వైఫల్యం సంభవించడం ఊహించదగినది మరియు హానిరహితమైనది; ఒక-లైన్ కారణ వివరణ కామెంట్ను జోడించండి, లాగింగ్ చేయవద్దు (ప్రతి అభ్యర్థనపై లాగింగ్ చేయడం వల్ల ఏర్పడే అనవసర సందడిని ఈ నియమం నివారిస్తుంది).

  ```ts
  } catch {} // క్లయింట్ డిస్కనెక్ట్ అయిన తర్వాత ఇప్పటికే మూసివేయబడిన కంట్రోలర్ను మూసివేయడం ఊహించదగినదే
  ```

- **లాగ్ చేయాలి (బాహ్య/కాలర్ అందించిన కోడ్, లేదా విస్మరించడం వల్ల కంట్రోల్ ఫ్లో మారినప్పుడు)** — `catch`ను ఉంచండి (అది స్ట్రీమ్ను విచ్ఛిన్నం చేయనివ్వవద్దు), కానీ వైఫల్యాన్ని గుర్తించగలిగేలా సందర్భోచితమైన `console.debug`/`warn`ను విడుదల చేయండి.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

అమలు చేసిన ఉదాహరణల కోసం `open-sse/utils/stream.ts` మరియు `open-sse/utils/streamHandler.ts` చూడండి.

---

## ప్రాజెక్ట్ నిర్మాణం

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

## కొత్త ప్రొవైడర్ను జోడించడం

### దశ 1: ప్రొవైడర్ స్థిరాంకాలను నమోదు చేయండి

`src/shared/constants/providers.ts`కు జోడించండి — మాడ్యూల్ లోడ్ సమయంలో Zod ద్వారా ధృవీకరించబడుతుంది.

### దశ 2: ఎగ్జిక్యూటర్ను జోడించండి (కస్టమ్ లాజిక్ అవసరమైతే)

బేస్ ఎగ్జిక్యూటర్ను విస్తరిస్తూ `open-sse/executors/your-provider.ts`లో ఎగ్జిక్యూటర్ను సృష్టించండి.

### దశ 3: ట్రాన్స్లేటర్ను జోడించండి (OpenAI కాని ఫార్మాట్ అయితే)

`open-sse/translator/`లో రిక్వెస్ట్/రెస్పాన్స్ ట్రాన్స్లేటర్లను సృష్టించండి.

### దశ 4: OAuth కాన్ఫిగరేషన్ను జోడించండి (OAuth ఆధారితమైతే)

`src/lib/oauth/constants/oauth.ts`లో OAuth క్రెడెన్షియల్స్ను, `src/lib/oauth/services/`లో సర్వీస్ను జోడించండి.

అప్స్ట్రీమ్ ప్రొవైడర్ తన పబ్లిక్ CLI / బ్రౌజర్ బండిల్లో పబ్లిక్ OAuth client_id/secret లేదా Firebase Web API కీని పంపిణీ చేస్తే, దానిని స్ట్రింగ్ లిటరల్గా **ఎంబెడ్ చేయవద్దు**. `open-sse/utils/publicCreds.ts`లోని `resolvePublicCred()`ను ఉపయోగించి, `EMBEDDED_DEFAULTS`కు మాస్క్ చేసిన బైట్ ఎంట్రీని జోడించండి. పూర్తి తప్పనిసరి వర్క్ఫ్లో [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)లో డాక్యుమెంట్ చేయబడింది.

హ్యాండ్లర్లు/ఎగ్జిక్యూటర్లలో, క్లయింట్కు చేరే ఎర్రర్ సందేశాలు తప్పనిసరిగా `open-sse/utils/error.ts`లోని `buildErrorBody()` / `sanitizeErrorMessage()` ద్వారా వెళ్లాలి — ముడి `err.stack` లేదా `err.message`ను Response బాడీలో ఎప్పుడూ ఉంచవద్దు. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)ను చూడండి.

### దశ 5: మోడళ్లను నమోదు చేయండి

`open-sse/config/providerRegistry.ts`లో మోడల్ నిర్వచనాలను జోడించండి.

### దశ 6: టెస్ట్లను జోడించండి

కనీసం కింది అంశాలను కవర్ చేసే యూనిట్ టెస్ట్లను `tests/unit/`లో రాయండి:

- ప్రొవైడర్ నమోదు
- రిక్వెస్ట్/రెస్పాన్స్ అనువాదం
- ఎర్రర్ నిర్వహణ

---

## 10 నిమిషాల్లో ఉచిత ప్లాన్ను పరిష్కరించండి

1. ప్రొవైడర్ యొక్క అధికారిక పేజీని తెరవండి. మార్పును చూపే వాక్యం లేదా JSON ఫీల్డ్ను కాపీ చేయండి.
2. `open-sse/config/freeModelCatalog.data.ts` లో అడ్డు వరుసను కనుగొనండి. అవసరం మేరకు `monthlyTokens`, `freeType`, లేదా IDs ని నవీకరించండి. `// evidence:` వ్యాఖ్యను URL, తేదీ మరియు కోట్తో నవీకరించండి. మీరు మూలాన్ని తనిఖీ చేసిన తేదీకి `FREE_CATALOG_CURATED_AT` సెట్ చేయండి.
3. ఇప్పటికీ ఉచిత యాక్సెస్ను మంజూరు చేసే అడ్డు వరుస కోసం, అప్డేట్ చేయబడిన ప్రొవైడర్ మరియు మోడల్ IDs మరియు అధికారిక సోర్స్ URL తో హెల్పర్ని అమలు చేయండి.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` లోని `evidence` శ్రేణికి JSON జోడించండి, ఆ అడ్డు వరుస కోసం ఏదైనా ఎంట్రీని భర్తీ చేయండి. అభ్యర్థించినట్లయితే మూల సారాంశం, సారాంశం, పరిమితులు మరియు మీ పేరు లేదా GitHub హ్యాండిల్తో ప్రతి `TODO` పూరించండి. ఒకవేళ `debt` నుండి అడ్డు వరుస పాత కీని తీసివేయండి. మోడల్ IDs కోసం తొలగించబడిన, పేరు మార్చబడిన లేదా `discontinued` గుర్తు పెట్టబడిన పాత రికార్డులను తొలగించండి.

4. అదే PR లో, ప్రొవైడర్ ప్రోబ్ను `scripts/quality/catalog-drift/manifest.json` లో అప్డేట్ చేయండి. ఊహించిన పదబంధం లేదా JSON ధృవీకరణ, `excerpt.sha256_16`, మరియు `backs` వర్తించే విధంగా నవీకరించండి. ప్రొవైడర్ వద్ద ఏదీ లేకుంటే ప్రోబ్ను జోడించండి. ప్రదాత స్వంత డొమైన్లోని పేజీ లేదా API కి పబ్లిక్ GET ఉపయోగించండి. నేటి మూలం కేటలాగ్కు విరుద్ధంగా ఉంటే మరియు పరిష్కారానికి వేచి ఉండాల్సి వస్తే, దానిని దాచడానికి `backs` మార్చవద్దు. సంచికలో మరియు PR వివరణలో అలా చెప్పండి. సమస్య పూర్తయిన తర్వాత కూడా అదే మార్పును ప్రోబ్ గుర్తిస్తే, ప్రోబ్ ఇప్పటికీ పాత బేస్లైన్ను చూస్తుందని డిటెక్టర్ వ్యాఖ్యానిస్తుంది.
5. రెండు తనిఖీలను అమలు చేయండి.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR తెరిచి దాని వివరణకు `Closes #<issue>` జోడించండి.

[ఉచిత ప్లాన్కి మార్పును నివేదించండి](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). సమస్య రాయడం ప్రారంభించబడినప్పుడు, రోజువారీ డిటెక్టర్ ఎవరైనా తీయగల `catalog-drift` సమస్యలను తెరుస్తుంది.

---

## పుల్ రిక్వెస్ట్ చెక్లిస్ట్

- [ ] పరీక్షలు విజయవంతమయ్యాయి (`npm test`)
- [ ] లింటింగ్ విజయవంతమైంది (`npm run lint`)
- [ ] బిల్డ్ విజయవంతమైంది (`npm run build`)
- [ ] కొత్త పబ్లిక్ ఫంక్షన్లు మరియు ఇంటర్ఫేస్ల కోసం TypeScript టైప్లు జోడించబడ్డాయి
- [ ] హార్డ్కోడ్ చేసిన సీక్రెట్లు లేదా ఫాల్బ్యాక్ విలువలు లేవు
- [ ] పబ్లిక్ అప్స్ట్రీమ్ క్రెడెన్షియల్స్ను లిటరల్స్గా కాకుండా `resolvePublicCred()` ద్వారా పొందుపరిచారు ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) చూడండి)
- [ ] ఎర్రర్ రెస్పాన్స్లు `buildErrorBody()` / `sanitizeErrorMessage()` ద్వారా పంపబడతాయి — రెస్పాన్స్ బాడీలలో ముడి స్టాక్ ట్రేస్లు ఉండవు ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) చూడండి)
- [ ] షెల్ కమాండ్లు (`exec` / `spawn`) రన్టైమ్ విలువలను స్ట్రింగ్ ఇంటర్పోలేషన్ ద్వారా కాకుండా `env` ద్వారా పంపుతాయి
- [ ] అన్ని ఇన్పుట్లు Zod స్కీమాలతో ధ్రువీకరించబడ్డాయి
- [ ] వినియోగదారులకు కనిపించే మార్పుల కోసం `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` కింద చేంజ్లాగ్ **ఫ్రాగ్మెంట్** జోడించబడింది ([`changelog.d/README.md`](../../../changelog.d/README.md) చూడండి) — `CHANGELOG.md`ను నేరుగా సవరించవద్దు; ఫ్రాగ్మెంట్లు విడుదల సమయంలో సమీకరించబడతాయి మరియు PRల మధ్య ఎప్పటికీ విభేదించవు
- [ ] డాక్యుమెంటేషన్ నవీకరించబడింది (వర్తిస్తే)
- [ ] కొత్త CodeQL / Secret-Scanning అలర్ట్లు ఏవీ తెరవబడలేదు లేదా ప్రతి అలర్ట్ను సంబంధిత `docs/security/` డాక్యుమెంట్ను సూచించే సాంకేతిక సమర్థనతో డిస్మిస్ చేశారు
- [ ] చైల్డ్ ప్రాసెస్లను ప్రారంభించే రూట్లు (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts`లో `isLocalOnlyPath()`గా వర్గీకరించబడ్డాయి — [కఠిన నియమం #15](docs/security/ROUTE_GUARD_TIERS.md) చూడండి
- [ ] కమిట్ సందేశాలలో AI/బాట్ `Co-authored-by` ట్రైలర్లు లేవు (కఠిన నియమం #16) — తిరిగి ఉపయోగించిన పనికి చెందిన మానవ సహకారులకు ప్రామాణిక `Co-authored-by: Name <email>` ట్రైలర్లతో క్రెడిట్ ఇవ్వబడింది

---

## విడుదల చేయడం

విడుదలలు `/generate-release` వర్క్ఫ్లో ద్వారా నిర్వహించబడతాయి. కొత్త GitHub Release సృష్టించబడినప్పుడు, ప్యాకేజీ GitHub Actions ద్వారా **స్వయంచాలకంగా npmకు ప్రచురించబడుతుంది**.

VPS డిప్లాయ్మెంట్ల కోసం, `npm run build` కాకుండా `npm run build:release` ఉపయోగించండి — ఇది పూర్తిగా
మళ్లీ బిల్డ్ చేసి, బండిల్ను `dist/`లో సమీకరించి, `dist/BUILD_SHA` సెంటినెల్ను వ్రాస్తుంది.
ఆ తర్వాత `dist/`ను రిమోట్ `app/` డైరెక్టరీకి rsync చేసే `/deploy-vps-*-cc` స్కిల్లను ఉపయోగించండి.

---

## సహాయం పొందుతోంది

- **ఆర్కిటెక్చర్** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) చూడండి
- **API సూచన** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) చూడండి
- **భద్రతా పత్రాలు** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops డాక్స్** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **సమస్యలు** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
