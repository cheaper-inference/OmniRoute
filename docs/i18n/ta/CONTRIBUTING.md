# Contributing to OmniRoute (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## வளர்ச்சி அமைப்பு

### முன்நிபந்தனைகள்

- **Node.js** `>=22.22.2 <23`, அல்லது `>=24.0.0 <27` (பரிந்துரைக்கப்பட்டது: 24 LTS)
- **npm** 10 +

> **முனை 24 உடன்Windows :** தற்போதைய 24 LTS பேட்ச் வெளியீட்டைப் பயன்படுத்தவும் (குறைந்தது 24.20.0). `--test-force-exit` செயல்முறையை மூடும்போது வெற்றிகரமான சோதனைகளுக்குப் பிறகு முந்தைய வெளியீடுகள் நிறுத்தப்படலாம். நோட்டின் [Windows libuv பிழைத்திருத்தம்](https://github.com/nodejs/node/pull/61999) இந்த இயக்க நேர செயலிழப்பைக் குறிக்கிறது; சோதனை உறுதிப்பாடுகள் மற்றும் ரன்னர் வெளியேறும் காசோலைகளை இயக்கத்தில் வைத்திருங்கள்.

- **Git**

### குளோன் & நிறுவவும்

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

நிறுவலுக்கு அதன் சொந்த சார்பு மரத்துடன் செக்அவுட்டைப் பயன்படுத்தவும். CI இன் npm பதிப்பைப் பொருத்த, [config/ci/toolchain.json](../../../config/ci/toolchain.json) இல் பின்னைப் பயன்படுத்தவும்.

`setup:dev` பூட்டப்பட்ட Bun இயங்கக்கூடியதைத் தயாரிக்கிறது, நிறுவப்பட்ட நேட்டிவ் ரன்டைம்களை சரிபார்க்கிறது, `.env` ஒத்திசைக்கிறது மற்றும் ஹஸ்கி ஹூக்குகளை நிறுவுகிறது. உள்நாட்டில் ஒருங்கிணைப்பு தொகுப்பை இயக்கும் முன் OpenCode இயங்கக்கூடியதை தயார் செய்யவும்.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### சுற்றுச்சூழல் மாறிகள்

டெம்ப்ளேட்டிலிருந்து `.env` உருவாக்க அல்லது விடுபட்ட உள்ளீடுகளைச் சேர்க்க `npm run env:sync` இயக்கவும். இது ஒரு புதிய சூழலுக்கு இயந்திர ID உப்பை உருவாக்குகிறது மற்றும் ஏற்கனவே உள்ள மதிப்புகளைப் பாதுகாக்கிறது. சேவையகம் JWT மற்றும் API முக்கிய ரகசியங்களை முதல் தொடக்கத்தில் வழங்குகிறது.

வளர்ச்சிக்கான முக்கிய மாறிகள்:

| மாறி                   | வளர்ச்சி இயல்புநிலை             | விளக்கம்                                                                                                                                      |
| ---------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                         | சர்வர் போர்ட்                                                                                                                                 |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`        | முன்பகுதிக்கான அடிப்படை URL                                                                                                                   |
| `JWT_SECRET`           | (தொடக்கத்தில் உருவாக்கப்பட்டது) | JWT கையெழுத்திடும் ரகசியம்                                                                                                                    |
| `INITIAL_PASSWORD`     | _(அமைக்கப்படாதது)_              | விருப்ப முதல் துவக்க கடவுச்சொல்; ஆன்போர்டிங் வழிகாட்டிக்கு அமைக்காமல் விட்டு விடுங்கள் (லாக் ஆஃப்-லூப்பேக்கில் ஒரு முறை பூட்ஸ்ட்ராப் டோக்கன்) |
| `APP_LOG_LEVEL`        | `info`                          | லாக் verbosity நிலை                                                                                                                           |

### டாஷ்போர்டு அமைப்புகள்

டாஷ்போர்டு சூழல் மாறிகள் வழியாகவும் கட்டமைக்கக்கூடிய அம்சங்களுக்கான UI மாற்றங்களை வழங்குகிறது:

| இருப்பிடத்தை அமைத்தல்   | நிலைமாற்று             | விளக்கம்                                    |
| ----------------------- | ---------------------- | ------------------------------------------- |
| அமைப்புகள் → மேம்பட்டது | பிழைத்திருத்த முறை     | பிழைத்திருத்த கோரிக்கை பதிவுகளை இயக்கு (UI) |
| அமைப்புகள் → பொது       | பக்கப்பட்டி தெரிவுநிலை | Show/hide பக்கப்பட்டி பிரிவுகள்             |

இந்த அமைப்புகள் தரவுத்தளத்தில் சேமிக்கப்பட்டு மறுதொடக்கம் முழுவதும் தொடர்ந்து இருக்கும், அமைக்கப்படும்போது env var இயல்புநிலைகளை மீறும்.

### உள்ளூரில் இயங்குகிறது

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

பங்களிப்பாளர் உருவாக்கமானது தொகுத்தல்-மட்டும் சரிபார்ப்பைச் செய்கிறது: இது தனித்த விநியோகத்தை ஒருங்கிணைக்காது அல்லது விருப்பமான சொந்த பேக்கேஜிங் சொத்துக்களை உருவாக்காது. நீங்கள் அனுப்பக்கூடிய மூட்டையை சரிபார்க்க வேண்டியிருக்கும் போது வழக்கமான உற்பத்தி கட்டமைப்பைப் பயன்படுத்தவும்.

### வெளியீட்டு தளவமைப்பை உருவாக்கவும்

| அடைவு     | உள்ளடக்கம்                                                                           | கண்காணிக்கப்பட்டது |
| --------- | ------------------------------------------------------------------------------------ | ------------------ |
| `src/`    | விண்ணப்ப ஆதாரம் (TypeScript / TSX)                                                   | ஆம்                |
| `.build/` | இடைநிலைகள் — `next build` வெளியீடு (gitignored, `distDir = .build/next`)             | இல்லை              |
| `dist/`   | `assembleStandalone` ஆல் அசெம்பிள் செய்யப்பட்ட — அனுப்பக்கூடிய மூட்டை (ஜிடிஜினோர்டு) | இல்லை              |

பைப்லைன் கட்டுவது ஒற்றை பாஸ் ஆகும்:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` கூடுதலாக இரண்டு கோப்பகங்களையும் முதலில் சுத்தம் செய்கிறது மற்றும் `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ஒரு வரிசைப்படுத்தல் ஒருமைப்பாடு செண்டினலாக எழுதுகிறது.

`npm run build:contributor` பின்தளத்தில் மட்டும் உருவாக்க சுயவிவரத்தைப் பயன்படுத்துகிறது. இது உருவாக்கும்போது டேஷ்போர்டு UI கோப்புகளை தற்காலிகமாக நிறுத்துகிறது, API ரூட் ஹேண்ட்லர்களை வைத்திருக்கிறது, மேலும் அசல் கோப்புகளை கட்டிய பின் மீட்டெடுக்கிறது. டாஷ்போர்டு UI பாதிக்கும் மாற்றங்களுக்கு அல்லது முழு வெளியீட்டு சரிபார்ப்புக்கு `npm run build` பயன்படுத்தவும்; பங்களிப்பாளர் சுயவிவரம் வெளியீட்டு உருவாக்கத்திற்கு மாற்றாக இல்லை.

> **VPS வரிசைப்படுத்தல் குறிப்பு:** ரிமோட் பட அடைவு `/usr/lib/node_modules/omniroute/app/` மாறாமல் உள்ளது. வரிசைப்படுத்துதல் திறன்கள் `dist/` இன் உள்ளடக்கங்களை அதனுள் ஒத்திசைக்கிறது. இன்-ரெப்போ பில்ட் அவுட்புட் பாதை மட்டும் நகர்த்தப்பட்டது (`app/` → `dist/`).

இயல்புநிலை URLs:

- **டாஷ்போர்டு** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git பணிப்பாய்வு

> ⚠️ **`main`-க்கு ஒருபோதும் நேரடியாக commit செய்யாதீர்கள்.** எப்போதும் feature branch-களைப் பயன்படுத்துங்கள்.
>
> **PR அடிப்படை:** செயலில் உள்ள `release/vX.Y.Z` branch-ஐ இலக்காகக் கொள்ளுங்கள் (`main` அல்ல). ஒவ்வொரு release-க்கும் தனி branch + வெளியிடும்போது tag என்ற மாதிரியைப் பற்றி அறிய
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md)-ஐப் பார்க்கவும்.

```bash
# செயலில் உள்ள release முனையிலிருந்து branch உருவாக்கவும் (எடுத்துக்காட்டு: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... மாற்றங்களைச் செய்யவும் ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 என அமைத்து Pull Request ஒன்றைத் திறக்கவும்
```

### Branch பெயரிடல்

| முன்னொட்டு  | நோக்கம்                           |
| ----------- | --------------------------------- |
| `feat/`     | புதிய அம்சங்கள்                   |
| `fix/`      | பிழைத் திருத்தங்கள்               |
| `refactor/` | குறியீட்டு மறுகட்டமைப்பு          |
| `docs/`     | ஆவணப்படுத்தல் மாற்றங்கள்          |
| `test/`     | சோதனைச் சேர்த்தல்கள்/திருத்தங்கள் |
| `chore/`    | கருவிகள், CI, சார்புகள்           |

### Commit செய்திகள்

[Conventional Commits](https://www.conventionalcommits.org/)-ஐப் பின்பற்றுங்கள்:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scope-கள் (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## இயங்கும் சோதனைகள்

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

கவரேஜ் குறிப்புகள்:

- `c8` இயக்கும் முன்`npm run test:coverage` `coverage/` அழிக்கிறது. இது முதன்மை அலகு சோதனைத் தொகுப்பிற்கான மூல கவரேஜை அளவிடுகிறது, `tests/**` தவிர்த்து, `open-sse/**` உள்ளடக்கியது.
- அதன் `--check-coverage` கொடிகள் 60% statements/lines/functions/branches. செயல்படுத்துகின்றன, இது [`AGENTS.md`](../../../AGENTS.md) இல் உள்ள கடினமான விதி 9 இன் முழுமையான தளமாகும், இது இழுக்க கோரிக்கையை தீர்மானிக்கும் பட்டி அல்ல.
- பிளாக்கிங் பார் என்பது கவரேஜ் ராட்செட்: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) இல் உள்ள `coverage.*` அளவீடுகள், CI ஆல் தீர்மானிக்கப்படுகிறது** கவரேஜ்** சரிபார்க்கவும். அந்தக் கோப்பிலிருந்து தற்போதைய மதிப்புகளைப் படிக்கவும், ஆவணத்திலிருந்து அல்ல: வெளியீடு அவற்றை `npm run quality:ratchet -- --update` உடன் இறுக்குகிறது. 60% தரையைக் கடக்கும் ஓட்டம் இன்னும் ராட்செட்டில் தோல்வியடையும்.
- ஒரு பொதுவான டெவலப்மென்ட் இயந்திரத்தில் மோனோலிதிக் `npm run test:coverage` முடிவடையாமல் போகலாம். முழு தொகுப்பும் பல்லாயிரக்கணக்கான ஜிகாபைட் raw V8 கவரேஜை எழுதுகிறது, மேலும் `c8` ரன் முடிவில் அனைத்தையும் மடிக்கிறது. CI அதை அப்படி இயக்கவில்லை. ஒவ்வொரு யூனிட் ஷார்டும் அதன் சொந்த கவரேஜை மடித்துக் கொள்கிறது, மேலும் கவரேஜ் வேலையானது ஷார்ட் முடிவுகளை ஒரு அறிக்கையாக இணைக்கிறது ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), பிரிவுகள் "யூனிட் கவரேஜ்: ஒரு ஷார்டுக்கு இணைக்கப்பட்டது" மற்றும் "கவரேஜ் ராட்செட் `test-coverage` இல் இயங்குகிறது").
- இழுக்கும் கோரிக்கையை முடிவு செய்யும் முடிவைப் படிக்க, அதைத் திறக்கவும்** கவரேஜ்** சரிபார்க்கவும். வேலை சுருக்கம் கவரேஜ் அறிக்கை மற்றும் ராட்செட் முடிவு ஆகியவற்றைக் கொண்டுள்ளது, மேலும் `coverage-report` கலைப்பொருள் `coverage-summary.json` மற்றும் `coverage-report.md` ஐக் கொண்டுள்ளது. ஒவ்வொரு யூனிட் ஷார்ட் ஓடி பாஸ் ஆகும் போதுதான் வேலை ஓடும். வரைவு இழுக்கும் கோரிக்கையில், இழுக்கும் கோரிக்கையில் CI குறியீடு மாற்றங்கள் ஏதும் இல்லை என வகைப்படுத்துகிறது, அல்லது சிவப்புத் துண்டுக்குப் பிறகு,** கவரேஜ்** சுருக்கம் அல்லது கலைப்பொருள் இல்லாமல் தவிர்க்கப்பட்டதாகக் காட்டுகிறது. குறியீட்டை மாற்றும் வரைவு அல்லாத இழுப்புக் கோரிக்கையில், இந்தக் களஞ்சியத்தின் கிளையிலிருந்து திறக்கப்பட்டது**PR கவரேஜ் கருத்து** வேலை அறிக்கையை ஒரு கருத்துரையாக இடுகையிடுகிறது. கவரேஜ் இயங்காதபோது, கவரேஜ் கலைப்பொருள் கிடைக்கவில்லை என்று அந்தக் கருத்து கூறுகிறது.
- ஒரு PR உற்பத்திக் குறியீட்டை `src/`, `open-sse/`, `electron/` அல்லது `bin/` இல் மாற்றினால், அது அதே PR இல் தானியங்கு சோதனைகளைச் சேர்க்க வேண்டும் அல்லது புதுப்பிக்க வேண்டும்.
- `npm run coverage:report` சமீபத்திய கவரேஜ் ரன்களிலிருந்து விரிவான கோப்பு-கோப்பு அறிக்கையை அச்சிடுகிறது
- `npm run test:coverage:legacy` வரலாற்று ஒப்பீட்டிற்காக பழைய மெட்ரிக்கைப் பாதுகாக்கிறது
- கட்ட கவரேஜ் மேம்பாட்டிற்கான வரைபடத்திற்கு `docs/ops/COVERAGE_PLAN.md` பார்க்கவும்

### கோரிக்கை தேவைகளை இழுக்கவும்

PR ஐத் திறப்பதற்கு முன், நீங்கள் மாற்றியவற்றிற்கான ஃபோகஸ்டு லூப்பை இயக்க [பங்களிப்பு கோல்டன் பாதையைப்](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) பயன்படுத்தவும். முழு யூனிட் தொகுப்பு ( CI இல் துண்டாக்கப்பட்டது , [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ஐப் பார்க்கவும்), Vitest, கவரேஜ் ஃப்ளோர் மற்றும் ராட்செட் (மேலே உள்ள "கவரேஜ் குறிப்புகள்" ஐப் பார்க்கவும்), மற்றும் உற்பத்தி உருவாக்கம் CI இன் பொறுப்பு — அவற்றை உள்நாட்டில் இயக்குவதால் PR சோதனைகள் ஏற்கனவே உங்களுக்கு எந்த சமிக்ஞையையும் சேர்க்காது, மேலும் சிறிய இயந்திரங்களில் இது#8084 நிரம்பிவிடும்:

- உங்கள் மாற்றத்தை உள்ளடக்கிய சோதனைக் கோப்புகளை இயக்கவும்: `node --import tsx/esm --test tests/unit/<file>.test.ts`
- `npm run lint` இயக்கவும்
- உற்பத்தி குறியீடு மாறும்போதெல்லாம் அதே PR இல் தானியங்கு சோதனைகளைச் சேர்க்கவும் அல்லது புதுப்பிக்கவும்
- `node:test` கோப்புகளில், முதல் `test()` / `describe()` க்கு முன் ஒவ்வொரு உயர்மட்ட `await` ( `await import(...)` போன்றவை) வைக்கவும்: `--test-force-exit` இன் கீழ், அதன் பிறகு பதிவுசெய்யப்பட்ட சோதனைகள் அமைதியாக இயங்காது (#18045; `npm run check:test-tla-order` ஆல் செயல்படுத்தப்பட்டது)
- தயாரிப்பு குறியீடு மாறும்போது மாற்றப்பட்ட அல்லது சேர்க்கப்பட்ட சோதனைக் கோப்புகளை PR விளக்கத்தில் சேர்க்கவும்
- திட்ட ரகசியங்கள் CI இல் கட்டமைக்கப்படும் போது PR இல் SonarQube முடிவைச் சரிபார்க்கவும்

தற்போதைய சோதனை நிலை:** 122 அலகு சோதனை கோப்புகள்** உள்ளடக்கியது:

- வழங்குநர் மொழிபெயர்ப்பாளர்கள் மற்றும் வடிவ மாற்றம்
- விகித வரம்பு, சர்க்யூட் பிரேக்கர் மற்றும் பின்னடைவு
- சொற்பொருள் கேச், ஐடியம்போடென்சி, முன்னேற்றக் கண்காணிப்பு
- தரவுத்தள செயல்பாடுகள் மற்றும் திட்டம் (21 DB தொகுதிகள்)
- OAuth ஓட்டங்கள் மற்றும் அங்கீகாரம்
- API இறுதிப்புள்ளி சரிபார்ப்பு (Zod v4)
- MCP சர்வர் கருவிகள் மற்றும் நோக்கம் அமலாக்கம்
- நினைவகம் மற்றும் திறன் அமைப்புகள்

---

## குறியீட்டு பாணி

- **ESLint** — commit செய்வதற்கு முன் `npm run lint`-ஐ இயக்கவும்
- **Prettier** — commit செய்யும்போது `lint-staged` வழியாகத் தானாக வடிவமைக்கப்படும் (2 இடைவெளிகள், அரைப்புள்ளிகள், இரட்டை மேற்கோள்கள், 100 எழுத்து அகலம், es5 இறுதிக் காற்புள்ளிகள்)
- **TypeScript** — அனைத்து `src/` குறியீடும் `.ts`/`.tsx`-ஐப் பயன்படுத்துகிறது; `open-sse/` `.ts`/`.js`-ஐப் பயன்படுத்துகிறது; TSDoc (`@param`, `@returns`, `@throws`) மூலம் ஆவணப்படுத்தவும்
- **`eval()` கூடாது** — ESLint `no-eval`, `no-implied-eval`, `no-new-func` ஆகியவற்றைச் செயல்படுத்துகிறது
- **Zod சரிபார்ப்பு** — அனைத்து API உள்ளீட்டுச் சரிபார்ப்புகளுக்கும் Zod v4 schemas-ஐப் பயன்படுத்தவும்
- **பெயரிடல்**: கோப்புகள் = camelCase/kebab-case, components = PascalCase, constants = UPPER_SNAKE

### பிழைக் கையாளுதல் / காலியான catch தொகுதிகள்

விளக்கமின்றி ஒரு `catch`-ஐ ஒருபோதும் விடாதீர்கள். அதை இரண்டு வகைகளில் ஒன்றாக
வகைப்படுத்தவும் (இது "SSE streams-இல் பிழைகளை ஒருபோதும் அமைதியாக விழுங்காதீர்கள்" என்ற கடுமையான
விதியை நடைமுறைப்படுத்துகிறது):

- **வேண்டுமென்றே புறக்கணிக்கப்படுவது (நமது சொந்த best-effort தூய்மைப்படுத்தல்/telemetry)** — இங்குள்ள தோல்வி
  எதிர்பார்க்கப்படுவது மற்றும் தீங்கற்றது; ஒரு வரி காரண விளக்கக் கருத்தைச் சேர்க்கவும், logging வேண்டாம்
  (ஒவ்வொரு request-இலும் logging செய்வதால் ஏற்படும் இரைச்சலையே இந்த நடைமுறை தவிர்க்கிறது).

  ```ts
  } catch {} // client துண்டிக்கப்பட்ட பிறகு ஏற்கெனவே மூடப்பட்ட controller-ஐ மூட முயல்வது எதிர்பார்க்கப்பட்டதே
  ```

- **பதிவு செய்யப்பட வேண்டியது (வெளிப்புற/அழைப்பவர் வழங்கிய குறியீடு, அல்லது பிழையை விழுங்குவது control flow-ஐ மாற்றும்போது)** —
  `catch`-ஐ வைத்திருக்கவும் (அது stream-ஐ ஒருபோதும் சீர்குலைக்க அனுமதிக்காதீர்கள்), ஆனால் தோல்வியைக் கண்டறிய
  சூழல் சார்ந்த `console.debug`/`warn` ஒன்றை வெளியிடவும்.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback பிழை:", e);
  }
  ```

பயன்படுத்தப்பட்டுள்ள எடுத்துக்காட்டுகளுக்கு `open-sse/utils/stream.ts` மற்றும் `open-sse/utils/streamHandler.ts`-ஐப் பார்க்கவும்.

---

## திட்ட அமைப்பு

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

## புதிய வழங்குநரைச் சேர்த்தல்

### படி 1: வழங்குநர் மாறிலிகளைப் பதிவுசெய்தல்

`src/shared/constants/providers.ts`-இல் சேர்க்கவும் — தொகுதி ஏற்றப்படும்போது Zod மூலம் சரிபார்க்கப்படும்.

### படி 2: செயலாக்கியைச் சேர்த்தல் (தனிப்பயன் தர்க்கம் தேவைப்பட்டால்)

அடிப்படை செயலாக்கியை நீட்டித்து, `open-sse/executors/your-provider.ts`-இல் செயலாக்கியை உருவாக்கவும்.

### படி 3: மொழிமாற்றியைச் சேர்த்தல் (OpenAI அல்லாத வடிவமைப்பாக இருந்தால்)

`open-sse/translator/`-இல் கோரிக்கை/பதில் மொழிமாற்றிகளை உருவாக்கவும்.

### படி 4: OAuth கட்டமைப்பைச் சேர்த்தல் (OAuth அடிப்படையிலானதாக இருந்தால்)

OAuth நற்சான்றுகளை `src/lib/oauth/constants/oauth.ts`-இலும் சேவையை `src/lib/oauth/services/`-இலும் சேர்க்கவும்.

மேல்நிலை வழங்குநர், பொது OAuth client_id/secret அல்லது Firebase Web API விசையை அதன் பொது CLI / உலாவித் தொகுப்பிற்குள் விநியோகித்தால், அதைச் சர மதிப்புருவாக உட்பொதிக்க **வேண்டாம்**. `open-sse/utils/publicCreds.ts`-இலிருந்து `resolvePublicCred()`-ஐப் பயன்படுத்தி, `EMBEDDED_DEFAULTS`-இல் மறைக்கப்பட்ட பைட் பதிவைச் சேர்க்கவும். முழுமையான கட்டாயப் பணிப்பாய்வு [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)-இல் ஆவணப்படுத்தப்பட்டுள்ளது.

கையாளிகள்/செயலாக்கிகளுக்குள், கிளையண்டைச் சென்றடையும் பிழைச் செய்திகள் `open-sse/utils/error.ts`-இலுள்ள `buildErrorBody()` / `sanitizeErrorMessage()` வழியாகவே செல்ல வேண்டும் — மூல `err.stack` அல்லது `err.message`-ஐ Response உடலில் ஒருபோதும் இட வேண்டாம். [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)-ஐப் பார்க்கவும்.

### படி 5: மாதிரிகளைப் பதிவுசெய்தல்

`open-sse/config/providerRegistry.ts`-இல் மாதிரி வரையறைகளைச் சேர்க்கவும்.

### படி 6: சோதனைகளைச் சேர்த்தல்

குறைந்தபட்சம் பின்வருவனவற்றை உள்ளடக்கும் அலகுச் சோதனைகளை `tests/unit/`-இல் எழுதவும்:

- வழங்குநர் பதிவு
- கோரிக்கை/பதில் மொழிமாற்றம்
- பிழை கையாளுதல்

---

## 10 நிமிடங்களில் இலவச திட்டத்தை சரிசெய்யவும்

1. வழங்குநரின் அதிகாரப்பூர்வ பக்கத்தைத் திறக்கவும். மாற்றத்தைக் காட்டும் வாக்கியம் அல்லது JSON புலத்தை நகலெடுக்கவும்.
2. `open-sse/config/freeModelCatalog.data.ts` இல் வரிசையைக் கண்டறியவும். தேவைக்கேற்ப `monthlyTokens`, `freeType`, அல்லது IDs புதுப்பிக்கவும். `// evidence:` கருத்தை URL, தேதி மற்றும் மேற்கோளுடன் புதுப்பிக்கவும். நீங்கள் மூலத்தை சரிபார்த்த தேதிக்கு `FREE_CATALOG_CURATED_AT` அமைக்கவும்.
3. இன்னும் இலவச அணுகலை வழங்கும் வரிசைக்கு, புதுப்பிக்கப்பட்ட வழங்குநர் மற்றும் மாதிரி IDs மற்றும் அதிகாரப்பூர்வ ஆதாரமான URL உடன் உதவியாளரை இயக்கவும்.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` இல் உள்ள `evidence` வரிசையில் JSON சேர்க்கவும், அந்த வரிசையில் உள்ள எந்த உள்ளீட்டையும் மாற்றவும். கோரப்பட்டால் ஒவ்வொரு `TODO` மூலப் பகுதி, சுருக்கம், வரம்புகள் மற்றும் உங்கள் பெயர் அல்லது GitHub கைப்பிடியுடன் நிரப்பவும். `debt` இலிருந்து வரிசையின் பழைய விசை இருந்தால் அகற்றவும். அகற்றப்பட்ட, மறுபெயரிடப்பட்ட அல்லது `discontinued` எனக் குறிக்கப்பட்ட மாதிரி IDs க்கான பழைய பதிவுகளை அகற்றவும்.

4. அதே PR இல், வழங்குநரின் ஆய்வை `scripts/quality/catalog-drift/manifest.json` இல் புதுப்பிக்கவும். எதிர்பார்க்கப்படும் சொற்றொடர் அல்லது JSON உறுதிப்படுத்தல், `excerpt.sha256_16`, மற்றும் `backs` ஆகியவற்றைப் பொருந்தும்படி புதுப்பிக்கவும். வழங்குநரிடம் எதுவும் இல்லை என்றால், ஆய்வைச் சேர்க்கவும். வழங்குநரின் சொந்த டொமைனில் ஒரு பக்கம் அல்லது API பொது GET ஐப் பயன்படுத்தவும். இன்றைய ஆதாரம் அட்டவணைக்கு முரணாக இருந்தால், அதை சரிசெய்ய காத்திருக்க வேண்டும், அதை மறைக்க `backs` மாற்ற வேண்டாம். இதழிலும் PR விளக்கத்திலும் அவ்வாறு கூறவும். சிக்கல் முடிந்த பிறகும் அதே மாற்றத்தை ஆய்வு கண்டறிந்தால், ஆய்வு இன்னும் பழைய அடிப்படையையே பார்க்கிறது என்று டிடெக்டர் கருத்து தெரிவிக்கிறது.
5. இரண்டு காசோலைகளையும் இயக்கவும்.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR ஐ திறந்து அதன் விளக்கத்தில் `Closes #<issue>` சேர்க்கவும்.

[இலவசத் திட்டத்தில் மாற்றத்தைப் புகாரளிக்கவும்](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). சிக்கல் எழுதுதல் இயக்கப்பட்டால், தினசரி கண்டுபிடிப்பான் `catalog-drift` சிக்கல்களைத் திறக்கும், அது எவரும் எடுக்கலாம்.

---

## Pull Request சரிபார்ப்புப் பட்டியல்

- [ ] சோதனைகள் வெற்றிபெறுகின்றன (`npm test`)
- [ ] Linting வெற்றிபெறுகிறது (`npm run lint`)
- [ ] Build வெற்றிபெறுகிறது (`npm run build`)
- [ ] புதிய public functions மற்றும் interfaces-க்கு TypeScript types சேர்க்கப்பட்டுள்ளன
- [ ] Hardcoded secrets அல்லது fallback values இல்லை
- [ ] Public upstream credentials, literals-ஆக ஒருபோதும் இல்லாமல், `resolvePublicCred()` வழியாகப் பதிக்கப்பட்டுள்ளன ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)-ஐப் பார்க்கவும்)
- [ ] Error responses, `buildErrorBody()` / `sanitizeErrorMessage()` வழியாக அனுப்பப்படுகின்றன — response bodies-இல் raw stack traces இல்லை ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)-ஐப் பார்க்கவும்)
- [ ] Shell commands (`exec` / `spawn`), runtime values-ஐ string interpolation வழியாக அல்லாமல் `env` வழியாக அனுப்புகின்றன
- [ ] அனைத்து inputs-உம் Zod schemas மூலம் சரிபார்க்கப்பட்டுள்ளன
- [ ] பயனர்கள் காணக்கூடிய மாற்றங்களுக்கு `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md`-இன் கீழ் Changelog **fragment** சேர்க்கப்பட்டுள்ளது ([`changelog.d/README.md`](../../../changelog.d/README.md)-ஐப் பார்க்கவும்) — `CHANGELOG.md`-ஐ நேரடியாகத் திருத்த **வேண்டாம்**; fragments வெளியீட்டு நேரத்தில் ஒருங்கிணைக்கப்படுவதால், PR-களுக்கு இடையே ஒருபோதும் முரண்படாது
- [ ] ஆவணங்கள் புதுப்பிக்கப்பட்டுள்ளன (பொருந்தினால்)
- [ ] புதிய CodeQL / Secret-Scanning alerts எதுவும் உருவாக்கப்படவில்லை; அல்லது ஒவ்வொன்றும் தொடர்புடைய `docs/security/` ஆவணத்தைக் குறிப்பிடும் தொழில்நுட்ப நியாயத்துடன் நிராகரிக்கப்பட்டுள்ளது
- [ ] Child processes-ஐத் தொடங்கும் routes (`/api/mcp/`, `/api/cli-tools/runtime/`), `src/server/authz/routeGuard.ts`-இல் `isLocalOnlyPath()` என வகைப்படுத்தப்பட்டுள்ளன — [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)-ஐப் பார்க்கவும்
- [ ] Commit messages-இல் AI/bot `Co-authored-by` trailers இல்லை (Hard Rule #16) — மீண்டும் பயன்படுத்தப்பட்ட பணிக்குரிய மனித collaborators, நிலையான `Co-authored-by: Name <email>` trailers மூலம் குறிப்பிடப்பட்டுள்ளனர்

---

## வெளியீடு

வெளியீடுகள் `/generate-release` பணிப்பாய்வு மூலம் நிர்வகிக்கப்படுகின்றன. புதிய GitHub Release உருவாக்கப்படும்போது, GitHub Actions மூலம் package **தானாகவே npm-இல் வெளியிடப்படுகிறது**.

VPS deployment-களுக்கு, `npm run build` அல்லாமல் `npm run build:release`-ஐப் பயன்படுத்தவும் — இது சுத்தமான
மறுகட்டமைப்பைச் செய்து, bundle-ஐ `dist/`-இல் தொகுத்து, `dist/BUILD_SHA` sentinel-ஐ எழுதுகிறது.
பின்னர் `dist/`-ஐ தொலைநிலை `app/` அடைவுடன் rsync செய்யும் `/deploy-vps-*-cc` திறன்களைப் பயன்படுத்தவும்.

---

## உதவி பெறுதல்

- **கட்டிடக்கலை** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) பார்க்கவும்
- **API குறிப்பு** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) பார்க்கவும்
- **பாதுகாப்பு ஆவணங்கள்** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops ஆவணங்கள்** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **சிக்கல்கள்** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
