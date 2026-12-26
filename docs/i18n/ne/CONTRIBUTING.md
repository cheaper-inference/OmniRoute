# Contributing to OmniRoute (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

योगदान गर्नुभएको रुचिका लागि धन्यवाद! यो मार्गदर्शिकाले तपाईंलाई सुरु गर्न आवश्यक सबै कुरा समेट्छ।

प्रत्येक परिवर्तनका लागि आधिकारिक कार्यप्रवाह बुझ्न
[Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) बाट सुरु गर्नुहोस्। यसले provider, routing,
UI/UX, i18n, CLI, database, र build/deploy परिवर्तनहरूलाई तिनका contracts, लक्षित tests, CI
coverage, र reconciliation चरणहरूसँग नक्साङ्कन गर्छ।

---

## विकास सेटअप

### पूर्व शर्तहरू

- **Node.js** `>=22.22.2 <23`, वा `>=24.0.0 <27` (सिफारिस गरिएको: 24 LTS)
- **npm** 10 +

> **नोड 24 संग Windows :** हालको 24 LTS प्याच रिलीज प्रयोग गर्नुहोस् (कम्तिमा 24.20.0)। `--test-force-exit` प्रक्रिया बन्द गर्दा सफल परीक्षण पछि अघिल्लो रिलीजहरू रद्द गर्न सकिन्छ। नोडको [Windows libuv फिक्स](https://github.com/nodejs/node/pull/61999) ठेगानाहरू यो रनटाइम क्र्यास; परीक्षण दावीहरू र धावक निकास जाँचहरू सक्षम राख्नुहोस्।

- **Git**

### क्लोन र स्थापना गर्नुहोस्

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

स्थापनाको लागि यसको आफ्नै निर्भरता रूखको साथ चेकआउट प्रयोग गर्नुहोस्। CI को npm संस्करण मिलाउन, [config/ci/toolchain.json](../../../config/ci/toolchain.json) मा पिन प्रयोग गर्नुहोस्।

`setup:dev` लक गरिएको Bun कार्यान्वयन योग्य तयार गर्दछ, स्थापित नेटिभ रनटाइमहरू प्रमाणित गर्दछ, `.env` सिङ्क गर्दछ, र हस्की हुकहरू स्थापना गर्दछ। स्थानीय रूपमा एकीकरण सुइट चलाउनु अघि OpenCode कार्यान्वयनयोग्य तयारी गर्नुहोस्।

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### वातावरण चर

टेम्प्लेटबाट `.env` सिर्जना गर्न वा छुटेका प्रविष्टिहरू थप्न `npm run env:sync` चलाउनुहोस्। यसले नयाँ वातावरणको लागि मेशिन ID नुन उत्पन्न गर्दछ र अवस्थित मानहरू सुरक्षित गर्दछ। सर्भरले पहिलो सुरुमा JWT र API प्रमुख रहस्यहरू प्रदान गर्दछ।

विकासका लागि मुख्य चरहरू:

| चर                     | विकास पूर्वनिर्धारित        | विवरण                                                                                           |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | सर्भर पोर्ट                                                                                       |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | फ्रन्टएन्डको लागि आधार URL                                                                         |
| `JWT_SECRET`           | (स्टार्टअपमा उत्पन्न)        | JWT हस्ताक्षर गोप्य                                                                                |
| `INITIAL_PASSWORD`     | _(अनसेट)_                 | वैकल्पिक पहिलो-बुट पासवर्ड; अनबोर्डिङ विजार्डको लागि सेट नगर्नुहोस् (लग अफ-लूपब्याकमा एक-पटक बुटस्ट्र्याप टोकन) |
| `APP_LOG_LEVEL`        | `info`                   | लग वर्बोसिटी स्तर                                                                                 |

### ड्यासबोर्ड सेटिङहरू

ड्यासबोर्डले सुविधाहरूको लागि UI टगलहरू प्रदान गर्दछ जुन वातावरण चर मार्फत पनि कन्फिगर गर्न सकिन्छ:

| स्थान सेट गर्दै     | टगल गर्नुहोस्    | विवरण                            |
| --------------- | ------------- | -------------------------------- |
| सेटिङहरू → उन्नत   | डिबग मोड      | डिबग अनुरोध लगहरू सक्षम गर्नुहोस् (UI) |
| सेटिङहरू → सामान्य | साइडबार दृश्यता | Show/hide साइडबार खण्डहरू          |

यी सेटिङहरू डाटाबेसमा भण्डारण गरिएका छन् र सेट गर्दा env var पूर्वनिर्धारितहरूलाई ओभरराइड गर्दै, पुन: सुरुहरूमा जारी रहन्छ।

### स्थानीय रूपमा चलिरहेको छ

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

योगदानकर्ता निर्माणले कम्पाइल-मात्र प्रमाणीकरण गर्दछ: यसले स्ट्यान्डअलोन वितरण वा वैकल्पिक नेटिभ प्याकेजिङ्ग सम्पत्तिहरू निर्माण गर्दैन। नियमित उत्पादन निर्माण प्रयोग गर्नुहोस् जब तपाइँ ढुवानी योग्य बन्डल मान्य गर्न आवश्यक छ।

### आउटपुट लेआउट बनाउनुहोस्

| निर्देशिका  | सामग्री                                                              | ट्र्याक गरियो |
| --------- | ------------------------------------------------------------------- | ----------- |
| `src/`    | आवेदन स्रोत (TypeScript / TSX)                                        | हो          |
| `.build/` | मध्यवर्ती — `next build` आउटपुट (gitigned, `distDir = .build/next`)    | छैन          |
| `dist/`   | ढुवानी योग्य बन्डल — `assembleStandalone` द्वारा जम्मा गरिएको (gitigned) | छैन          |

निर्माण पाइपलाइन एकल पास हो:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` ले दुबै डाइरेक्टरीहरूलाई पहिले सफा गर्छ र `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) लाई डिप्लोय इन्टिग्रिटी सेन्टिनेलको रूपमा लेख्छ।

`npm run build:contributor` ले ब्याकइन्ड-मात्र निर्माण प्रोफाइल प्रयोग गर्दछ। यसले अस्थायी रूपमा ड्यासबोर्ड UI फाइलहरू निर्माण गर्दा स्टब गर्दछ, API मार्ग ह्यान्डलरहरू राख्छ, र निर्माण पछि मूल फाइलहरू पुनर्स्थापित गर्दछ। ड्यासबोर्ड UI असर गर्ने परिवर्तनहरू वा पूर्ण रिलीज प्रमाणीकरणको लागि `npm run build` प्रयोग गर्नुहोस्; योगदानकर्ता प्रोफाइल रिलीज निर्माणको लागि प्रतिस्थापन होइन।

> **VPS डिप्लोय नोट:** रिमोट छवि डाइरेक्टरी `/usr/lib/node_modules/omniroute/app/` अपरिवर्तित छ। डिप्लोय सीपहरूले यसमा `dist/` को सामग्रीहरू rsync गर्छ। केवल इन-रेपो निर्माण आउटपुट पथ सारियो (`app/` → `dist/`)।

पूर्वनिर्धारित URLs:

- **ड्यासबोर्ड** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git कार्यप्रवाह

> ⚠️ **`main` मा कहिल्यै सिधै commit नगर्नुहोस्।** सधैँ feature branch हरू प्रयोग गर्नुहोस्।
>
> **PR base:** सक्रिय `release/vX.Y.Z` branch लाई लक्षित गर्नुहोस् (`main` लाई होइन)। प्रत्येक branch मा release + पठाउँदा tag लगाउने मोडेलबारे
> जानकारीका लागि [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md)
> हेर्नुहोस्।

```bash
# सक्रिय release को सबैभन्दा नयाँ अवस्थाबाट branch बनाउनुहोस् (उदाहरण: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... परिवर्तनहरू गर्नुहोस् ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 राखेर Pull Request खोल्नुहोस्
```

### Branch नामकरण

| Prefix      | उद्देश्य                     |
| ----------- | ------------------------- |
| `feat/`     | नयाँ सुविधाहरू               |
| `fix/`      | Bug समाधानहरू              |
| `refactor/` | Code को पुनर्संरचना          |
| `docs/`     | Documentation परिवर्तनहरू   |
| `test/`     | Test थप/समाधानहरू          |
| `chore/`    | Tooling, CI, dependencies |

### Commit सन्देशहरू

[Conventional Commits](https://www.conventionalcommits.org/) पालना गर्नुहोस्:

```
feat: provider call हरूका लागि circuit breaker थप्नुहोस्
fix: JWT secret validation को edge case समाधान गर्नुहोस्
docs: PII सुरक्षासहित SECURITY.md अद्यावधिक गर्नुहोस्
test: observability unit test हरू थप्नुहोस्
refactor(db): rate limit table हरू एकीकृत गर्नुहोस्
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`।

---

## चलिरहेको परीक्षणहरू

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

कभरेज नोट:

- `npm run test:coverage` `c8` चलाउनु अघि `coverage/` सफा गर्छ। यसले मुख्य इकाई परीक्षण सुइटको लागि स्रोत कभरेज मापन गर्दछ, `tests/**` समावेश गर्दैन, र `open-sse/**` समावेश गर्दछ।
- यसको `--check-coverage` फ्ल्यागहरूले 60% statements/lines/functions/branches. लागू गर्दछ जुन [`AGENTS.md`](../../../AGENTS.md) मा हार्ड नियम 9 को पूर्ण तल्ला हो, पुल अनुरोध निर्णय गर्ने पट्टी होइन।
- अवरुद्ध पट्टी कभरेज र्याचेट हो: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) मा `coverage.*` मेट्रिक्स, CI द्वारा न्याय** कभरेज** जाँच गर्नुहोस्। त्यो फाइलबाट हालको मानहरू पढ्नुहोस्, कागजातबाट होइन: रिलीजले तिनीहरूलाई `npm run quality:ratchet -- --update` सँग कडा बनाउँछ। ६०% तल्ला पार गर्ने रन अझै पनि र्याचेट असफल हुन सक्छ।
- सामान्य विकास मेसिनमा मोनोलिथिक `npm run test:coverage` समाप्त नहुन सक्छ। सम्पूर्ण सुइटले कच्चा V8 कभरेजको दशौं गीगाबाइटहरू लेख्छ, र `c8` दौडको अन्त्यमा सबै फोल्ड गर्दछ। CI ले त्यसरी चलाउँदैन। प्रत्येक एकाइ शार्डले आफ्नै कभरेजलाई फोल्ड गर्दछ, र कभरेज कार्यले शार्ड परिणामहरूलाई एउटा रिपोर्टमा जोड्दछ ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), खण्डहरू "एकाइ कभरेज: प्रति शार्ड मर्ज" र "कभरेज र्याचेट `test-coverage` मा चल्छ")।
- पुल अनुरोध निर्णय गर्ने परिणाम पढ्न, यसलाई खोल्नुहोस्** कभरेज** जाँच गर्नुहोस्। कार्य सारांशले कभरेज रिपोर्ट र र्याचेट परिणाम बोक्छ, र `coverage-report` आर्टिफ्याक्टले `coverage-summary.json` र `coverage-report.md` राख्छ। प्रत्येक एकाइ शार्ड दौडिए र पास भएपछि मात्र काम चल्छ। मस्यौदा पुल अनुरोधमा, पुल अनुरोधमा CI ले कुनै कोड परिवर्तन नगरेको वा रातो शार्ड पछि, वर्गीकरण गर्दछ।** कभरेज** छाडिएको रूपमा देखाउँछ, कुनै सारांश वा कलाकृति बिना। एक गैर-ड्राफ्ट पुल अनुरोधमा जुन कोड परिवर्तन गर्दछ र यो भण्डारको शाखाबाट खोलिएको थियो**PR कभरेज टिप्पणी** कामले टिप्पणीको रूपमा रिपोर्ट पोस्ट गर्दछ। जब कभरेज चलेन, त्यो टिप्पणीले कभरेज कलाकृति उपलब्ध थिएन भन्यो।
- यदि PR `src/`, `open-sse/`, `electron/`, वा `bin/` मा उत्पादन कोड परिवर्तन गर्छ भने, यसले उही PR मा स्वचालित परीक्षणहरू थप्न वा अद्यावधिक गर्नुपर्छ।
- `npm run coverage:report` पछिल्लो कभरेज रनबाट विस्तृत फाइल-द्वारा-फाइल रिपोर्ट छाप्छ
- `npm run test:coverage:legacy` ऐतिहासिक तुलनाको लागि पुरानो मेट्रिक सुरक्षित गर्दछ
- चरणबद्ध कभरेज सुधार रोडम्यापको लागि `docs/ops/COVERAGE_PLAN.md` हेर्नुहोस्

### पुल अनुरोध आवश्यकताहरू

PR खोल्नु अघि, तपाईंले परिवर्तन गर्नुभएको कुराको लागि केन्द्रित लूप चलाउन [योगदान गोल्डेन पथ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) प्रयोग गर्नुहोस्। पूर्ण एकाइ सुइट ( CI मा छरिएको, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) हेर्नुहोस्), Vitest, कभरेज फ्लोर र र्याचेट (माथि "कभरेज #8084" हेर्नुहोस्), र उत्पादन निर्माण CI को जिम्मेवारी हो — तिनीहरूलाई स्थानीय रूपमा चलाउने कुनै संकेत छैन PR चेकहरूले तपाईंलाई पहिले नै दिने छैन, र साना मेशिनहरूमा यो saturn गर्न सक्छ:

- तपाईंको परिवर्तनलाई कभर गर्ने परीक्षण फाइलहरू चलाउनुहोस्: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` चलाउनुहोस्
- उत्पादन कोड परिवर्तन हुँदा समान PR मा स्वचालित परीक्षणहरू समावेश वा अद्यावधिक गर्नुहोस्
- `node:test` फाइलहरूमा, प्रत्येक शीर्ष-स्तर `await` (जस्तै `await import(...)`) लाई पहिलो `test()` / `describe()` अघि राख्नुहोस्: `--test-force-exit` अन्तर्गत, यो चुपचाप कहिल्यै चल्न सक्दैन (#18045; `npm run check:test-tla-order` द्वारा लागू गरिएको) पछि दर्ता गरिएका परीक्षणहरू।
- उत्पादन कोड परिवर्तन हुँदा PR विवरणमा परिवर्तन गरिएका वा थपिएका परीक्षण फाइलहरू समावेश गर्नुहोस्
- परियोजना गोप्यहरू CI मा कन्फिगर हुँदा PR मा SonarQube परिणाम जाँच गर्नुहोस्।

हालको परीक्षण स्थिति:** 122 इकाई परीक्षण फाइलहरू** आवरण:

- प्रदायक अनुवादक र ढाँचा रूपान्तरण
- दर सीमित, सर्किट ब्रेकर, र लचिलोपन
- सिमान्टिक क्यास, idempotency, प्रगति ट्र्याकिङ
- डाटाबेस सञ्चालन र योजना (21 DB मोड्युलहरू)
- OAuth प्रवाह र प्रमाणीकरण
- API अन्त्य बिन्दु प्रमाणीकरण (Zod v4)
- MCP सर्भर उपकरण र दायरा प्रवर्तन
- मेमोरी र कौशल प्रणाली

---

## कोड शैली

- **ESLint** — कमिट गर्नुअघि `npm run lint` चलाउनुहोस्
- **Prettier** — कमिट गर्दा `lint-staged` मार्फत स्वतः ढाँचाबद्ध हुन्छ (2 स्पेस, सेमिकोलन, दोहोरो उद्धरण चिह्न, 100 क्यारेक्टर चौडाइ, es5 ट्रेलिङ कमाहरू)
- **TypeScript** — सबै `src/` कोडले `.ts`/`.tsx` प्रयोग गर्छ; `open-sse/` ले `.ts`/`.js` प्रयोग गर्छ; TSDoc (`@param`, `@returns`, `@throws`) मार्फत दस्तावेजीकरण गर्नुहोस्
- **`eval()` निषेध** — ESLint ले `no-eval`, `no-implied-eval`, `no-new-func` लागू गर्छ
- **Zod प्रमाणीकरण** — सबै API इनपुट प्रमाणीकरणका लागि Zod v4 स्किमाहरू प्रयोग गर्नुहोस्
- **नामकरण**: फाइलहरू = camelCase/kebab-case, कम्पोनेन्टहरू = PascalCase, कन्स्ट्यान्टहरू = UPPER_SNAKE

### त्रुटि व्यवस्थापन / खाली catch ब्लकहरू

कुनै पनि `catch` लाई व्याख्याविहीन नछोड्नुहोस्। यसलाई दुईमध्ये एउटा वर्गमा वर्गीकरण गर्नुहोस् (यसले
"SSE स्ट्रिमहरूमा त्रुटिहरूलाई कहिल्यै मौन रूपमा बेवास्ता नगर्नुहोस्" भन्ने कडा नियमलाई कार्यान्वयनयोग्य
बनाउँछ):

- **जानाजानी (हाम्रो आफ्नै सक्दो क्लिनअप/टेलिमेट्री)** — यहाँ विफलता अपेक्षित र
  हानिरहित हुन्छ; एक-हरफे औचित्य टिप्पणी थप्नुहोस्, लगिङ नगर्नुहोस् (हरेक अनुरोधमा गरिने लगिङबाट
  उत्पन्न हुने अनावश्यक सूचना यस परम्पराले रोक्छ)।

  ```ts
  } catch {} // क्लाइन्ट विच्छेद भएपछि पहिले नै बन्द भएको कन्ट्रोलर बन्द गर्न खोज्नु अपेक्षित हो
  ```

- **लग गर्नुपर्ने (बाह्य/कलरले उपलब्ध गराएको कोड, वा बेवास्ता गर्दा नियन्त्रण प्रवाह परिवर्तन हुने)** — catch
  कायम राख्नुहोस् (यसलाई कहिल्यै स्ट्रिम बिगार्न नदिनुहोस्), तर विफलता पत्ता लगाउन सकिने बनाउन सन्दर्भसहितको
  `console.debug`/`warn` उत्सर्जन गर्नुहोस्।

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure कलब्याक त्रुटि:", e);
  }
  ```

लागू गरिएका उदाहरणहरूका लागि `open-sse/utils/stream.ts` र `open-sse/utils/streamHandler.ts` हेर्नुहोस्।

---

## परियोजना संरचना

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

## नयाँ Provider थप्ने

### चरण 1: Provider Constants दर्ता गर्नुहोस्

`src/shared/constants/providers.ts` मा थप्नुहोस् — module load हुँदा Zod मार्फत प्रमाणीकरण हुन्छ।

### चरण 2: Executor थप्नुहोस् (custom logic आवश्यक भएमा)

base executor लाई extend गर्ने executor `open-sse/executors/your-provider.ts` मा सिर्जना गर्नुहोस्।

### चरण 3: Translator थप्नुहोस् (non-OpenAI format भएमा)

`open-sse/translator/` मा request/response translators सिर्जना गर्नुहोस्।

### चरण 4: OAuth Config थप्नुहोस् (OAuth-based भएमा)

OAuth credentials लाई `src/lib/oauth/constants/oauth.ts` मा र service लाई `src/lib/oauth/services/` मा थप्नुहोस्।

यदि upstream provider ले आफ्नो सार्वजनिक CLI / browser bundle भित्र सार्वजनिक OAuth client_id/secret वा Firebase Web API key वितरण गर्छ भने, त्यसलाई string literal का रूपमा **embed नगर्नुहोस्**। `open-sse/utils/publicCreds.ts` बाट `resolvePublicCred()` प्रयोग गर्नुहोस् र `EMBEDDED_DEFAULTS` मा masked byte entry थप्नुहोस्। पूर्ण अनिवार्य workflow [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) मा दस्तावेजीकरण गरिएको छ।

handlers/executors भित्र, client सम्म पुग्ने error messages लाई `open-sse/utils/error.ts` को `buildErrorBody()` / `sanitizeErrorMessage()` मार्फत पठाउनैपर्छ — Response body मा raw `err.stack` वा `err.message` कहिल्यै नराख्नुहोस्। [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) हेर्नुहोस्।

### चरण 5: Models दर्ता गर्नुहोस्

`open-sse/config/providerRegistry.ts` मा model definitions थप्नुहोस्।

### चरण 6: Tests थप्नुहोस्

कम्तीमा निम्न कुराहरू समेट्ने unit tests `tests/unit/` मा लेख्नुहोस्:

- Provider दर्ता
- Request/response translation
- Error handling

---

## १० मिनेटमा नि:शुल्क योजना तय गर्नुहोस्

1. प्रदायकको आधिकारिक पृष्ठ खोल्नुहोस्। परिवर्तन देखाउने वाक्य वा JSON फिल्ड प्रतिलिपि गर्नुहोस्।
2. `open-sse/config/freeModelCatalog.data.ts` मा पङ्क्ति फेला पार्नुहोस्। `monthlyTokens`, `freeType`, वा IDs लाई आवश्यकता अनुसार अद्यावधिक गर्नुहोस्। URL, मिति, र उद्धरणको साथ `// evidence:` टिप्पणी अपडेट गर्नुहोस्। तपाईंले स्रोत जाँच गर्नुभएको मितिमा `FREE_CATALOG_CURATED_AT` सेट गर्नुहोस्।
3. अझै पनि नि:शुल्क पहुँच प्रदान गर्ने पङ्क्तिको लागि, अपडेट गरिएको प्रदायक र मोडेल IDs र आधिकारिक स्रोत URL सँग सहयोगी चलाउनुहोस्।

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` मा `evidence` array मा JSON थप्नुहोस्, त्यो पङ्क्तिको लागि कुनै पनि प्रविष्टि प्रतिस्थापन गर्नुहोस्। अनुरोध गरिएको खण्डमा प्रत्येक `TODO` लाई स्रोत अंश, सारांश, सीमितता र तपाईंको नाम वा GitHub ह्यान्डल भर्नुहोस्। यदि अवस्थित छ भने `debt` बाट पङ्क्तिको पुरानो कुञ्जी हटाउनुहोस्। मोडेल IDs को लागि पुराना रेकर्डहरू हटाउनुहोस् जुन हटाइयो, पुन: नामकरण गरियो, वा `discontinued` चिन्ह लगाइयो।

4. एउटै PR मा, `scripts/quality/catalog-drift/manifest.json` मा प्रदायकको प्रोब अपडेट गर्नुहोस्। अपेक्षित वाक्यांश वा JSON दावी, `excerpt.sha256_16` र `backs` लाई लागू हुने गरी अद्यावधिक गर्नुहोस्। यदि प्रदायकसँग कुनै पनि छैन भने जाँच थप्नुहोस्। पृष्ठमा सार्वजनिक GET वा प्रदायकको आफ्नै डोमेनमा API प्रयोग गर्नुहोस्। यदि आजको स्रोतले क्याटलगसँग विरोधाभास गर्छ र फिक्सलाई पर्खनुपर्छ भने, यसलाई लुकाउन `backs` परिवर्तन नगर्नुहोस्। मुद्दामा र PR विवरणमा त्यसो भन्नुहोस्। यदि जाँचले अझै पनि एउटै परिवर्तन पत्ता लगाउँदछ एक मुद्दा पूरा भएपछि बन्द भएपछि, डिटेक्टरले टिप्पणी गर्दछ कि अनुसन्धानले अझै पुरानो आधार रेखा देख्छ।
5. दुबै चेकहरू चलाउनुहोस्।

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR खोल्नुहोस् र यसको विवरणमा `Closes #<issue>` थप्नुहोस्।

[नि:शुल्क योजनामा परिवर्तन रिपोर्ट गर्नुहोस्](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) । जब मुद्दा लेखन सक्षम हुन्छ, दैनिक डिटेक्टरले `catalog-drift` मुद्दाहरू खोल्छ जुन जो कोहीले उठाउन सक्छ।

---

## पुल अनुरोध जाँचसूची

- [ ] परीक्षणहरू सफल हुन्छन् (`npm test`)
- [ ] लिन्टिङ सफल हुन्छ (`npm run lint`)
- [ ] बिल्ड सफल हुन्छ (`npm run build`)
- [ ] नयाँ सार्वजनिक फङ्सन र इन्टरफेसहरूका लागि TypeScript प्रकारहरू थपिएका छन्
- [ ] हार्डकोड गरिएका गोप्य मान वा वैकल्पिक मानहरू छैनन्
- [ ] सार्वजनिक अपस्ट्रिम प्रमाणहरू `resolvePublicCred()` मार्फत समावेश गरिएका छन् ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) हेर्नुहोस्), लिटरलका रूपमा कहिल्यै होइन
- [ ] त्रुटि प्रतिक्रियाहरू `buildErrorBody()` / `sanitizeErrorMessage()` मार्फत पठाइन्छन् — प्रतिक्रिया बडीहरूमा कच्चा स्ट्याक ट्रेसहरू छैनन् ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) हेर्नुहोस्)
- [ ] शेल कमान्डहरू (`exec` / `spawn`) ले रनटाइम मानहरू स्ट्रिङ इन्टरपोलेसनमार्फत नभई `env` मार्फत पठाउँछन्
- [ ] सबै इनपुटहरू Zod स्किमाहरूद्वारा प्रमाणीकरण गरिएका छन्
- [ ] प्रयोगकर्ताले देख्ने परिवर्तनहरूका लागि `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` अन्तर्गत चेन्जलग **फ्र्याग्मेन्ट** थपिएको छ ([`changelog.d/README.md`](../../../changelog.d/README.md) हेर्नुहोस्) — `CHANGELOG.md` लाई सीधै सम्पादन **नगर्नुहोस्**; फ्र्याग्मेन्टहरू रिलिजको समयमा एकत्रित गरिन्छन् र PR हरूबीच कहिल्यै द्वन्द्व हुँदैन
- [ ] दस्तावेज अद्यावधिक गरिएको छ (लागू भएमा)
- [ ] कुनै नयाँ CodeQL / Secret-Scanning अलर्ट खोलिएको छैन, वा प्रत्येकलाई सम्बन्धित `docs/security/` दस्तावेज सन्दर्भ गर्ने प्राविधिक औचित्यसहित खारेज गरिएको छ
- [ ] चाइल्ड प्रोसेस सुरु गर्ने रुटहरू (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts` मा `isLocalOnlyPath()` का रूपमा वर्गीकृत गरिएका छन् — [कडा नियम #15](docs/security/ROUTE_GUARD_TIERS.md) हेर्नुहोस्
- [ ] कमिट सन्देशहरूमा AI/bot `Co-authored-by` ट्रेलरहरू छैनन् (कडा नियम #16) — पुनः प्रयोग गरिएको कामका मानव सहकर्मीहरूलाई मानक `Co-authored-by: Name <email>` ट्रेलरहरूमार्फत श्रेय दिइएको छ

---

## रिलीज गर्ने प्रक्रिया

रिलिजहरू `/generate-release` कार्यप्रवाहमार्फत व्यवस्थापन गरिन्छन्। नयाँ GitHub Release सिर्जना भएपछि, प्याकेज GitHub Actions मार्फत **स्वचालित रूपमा npm मा प्रकाशित हुन्छ**।

VPS डिप्लोयका लागि, `npm run build` होइन, `npm run build:release` प्रयोग गर्नुहोस् — यसले सफा
पुनर्निर्माण गर्छ, बन्डललाई `dist/` मा संयोजन गर्छ, र `dist/BUILD_SHA` सेन्टिनेल लेख्छ।
त्यसपछि रिमोट `app/` डाइरेक्टरीमा `dist/` लाई rsync गर्ने `/deploy-vps-*-cc` स्किलहरू प्रयोग गर्नुहोस्।

---

## मद्दत प्राप्त गर्दै

- **वास्तुकला** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) हेर्नुहोस्
- **API सन्दर्भ** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) हेर्नुहोस्
- **सुरक्षा कागजातहरू** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops कागजातहरू** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **मुद्दाहरू** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
