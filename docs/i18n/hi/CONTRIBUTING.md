# Contributing to OmniRoute (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## विकास सेटअप

### आवश्यक शर्तें

- **Node.js** `>=22.22.2 <23`, या `>=24.0.0 <27` (अनुशंसित: 24 LTS)
- **NPM** 10 +

> **नोड 24 के साथ Windows :** वर्तमान 24 LTS पैच रिलीज़ (कम से कम 24.20.0) का उपयोग करें। जब `--test-force-exit` प्रक्रिया बंद कर देता है तो सफल परीक्षणों के बाद पहले की रिलीज़ रद्द हो सकती है। नोड का [Windows libuv फिक्स](https://github.com/nodejs/node/pull/61999) इस रनटाइम क्रैश को संबोधित करता है; परीक्षण अभिकथन और रनर निकास जांच सक्षम रखें।

- **गिट**

### क्लोन एवं इंस्टाल करें

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

स्थापना के लिए अपने स्वयं के निर्भरता वृक्ष के साथ चेकआउट का उपयोग करें। CI के npm संस्करण से मिलान करने के लिए, [config/ci/toolchain.json](../../../config/ci/toolchain.json) में पिन का उपयोग करें।

`setup:dev` लॉक किए गए Bun निष्पादन योग्य को तैयार करता है, स्थापित मूल रनटाइम को सत्यापित करता है, `.env` सिंक करता है, और हस्की हुक स्थापित करता है। एकीकरण सुइट को स्थानीय रूप से चलाने से पहले OpenCode निष्पादन योग्य तैयार करें।

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### पर्यावरण चर

टेम्पलेट से `.env` बनाने या गुम प्रविष्टियाँ जोड़ने के लिए `npm run env:sync` चलाएँ। यह नए वातावरण के लिए मशीन ID नमक उत्पन्न करता है और मौजूदा मूल्यों को संरक्षित करता है। सर्वर पहली शुरुआत में JWT और API कुंजी रहस्यों का प्रावधान करता है।

विकास के लिए मुख्य चर:

| चर                     | विकास डिफ़ॉल्ट             | विवरण                                                                                       |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | सर्वर पोर्ट                                                                                   |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | फ्रंटएंड के लिए बेस URL                                                                          |
| `JWT_SECRET`           | (स्टार्टअप पर उत्पन्न)       | JWT पर हस्ताक्षर करने का रहस्य                                                                  |
| `INITIAL_PASSWORD`     | _(अनसेट)_                 | वैकल्पिक प्रथम-बूट पासवर्ड; ऑनबोर्डिंग विज़ार्ड के लिए अनसेट छोड़ें (लॉग ऑफ-लूपबैक में एक बार का बूटस्ट्रैप टोकन) |
| `APP_LOG_LEVEL`        | `info`                   | लॉग वर्बोसिटी स्तर                                                                            |

### डैशबोर्ड सेटिंग्स

डैशबोर्ड उन सुविधाओं के लिए UI टॉगल प्रदान करता है जिन्हें पर्यावरण चर के माध्यम से भी कॉन्फ़िगर किया जा सकता है:

| स्थान निर्धारित करना | टॉगल          | विवरण                       |
| ------------------ | ------------- | --------------------------- |
| सेटिंग्स → उन्नत       | डिबग मोड      | डिबग अनुरोध लॉग सक्षम करें (UI) |
| सामान्य → सेटिंग्स     | साइडबार दृश्यता | Show/hide साइडबार अनुभाग     |

ये सेटिंग्स डेटाबेस में संग्रहीत होती हैं और सेट होने पर env var डिफ़ॉल्ट को ओवरराइड करते हुए, पुनरारंभ पर बनी रहती हैं।

### स्थानीय रूप से चल रहा है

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

योगदानकर्ता बिल्ड केवल-संकलन सत्यापन करता है: यह स्टैंडअलोन वितरण को इकट्ठा नहीं करता है या वैकल्पिक मूल पैकेजिंग संपत्तियों का निर्माण नहीं करता है। जब आपको शिप करने योग्य बंडल को सत्यापित करने की आवश्यकता हो तो नियमित उत्पादन बिल्ड का उपयोग करें।

### आउटपुट लेआउट बनाएं

| निर्देशिका  | अंतर्वस्तु                                                                   | ट्रैक |
| --------- | ------------------------------------------------------------------------ | --- |
| `src/`    | एप्लिकेशन स्रोत (TypeScript / TSX)                                          | हाँ  |
| `.build/` | मध्यवर्ती — `next build` आउटपुट (gitignored, `distDir = .build/next`)       | नहीं |
| `dist/`   | शिप करने योग्य बंडल — `assembleStandalone` द्वारा असेंबल किया गया (gitignored) | नहीं |

बिल्ड पाइपलाइन एक एकल पास है:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` अतिरिक्त रूप से पहले दोनों निर्देशिकाओं को साफ़ करता है और एक परिनियोजन अखंडता प्रहरी के रूप में `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) लिखता है।

`npm run build:contributor` केवल बैकएंड बिल्ड प्रोफ़ाइल का उपयोग करता है। यह निर्माण के दौरान डैशबोर्ड UI फ़ाइलों को अस्थायी रूप से स्टब करता है, API रूट हैंडलर रखता है, और निर्माण के बाद मूल फ़ाइलों को पुनर्स्थापित करता है। डैशबोर्ड UI प्रभावित करने वाले परिवर्तनों के लिए या पूर्ण रिलीज़ सत्यापन के लिए `npm run build` उपयोग करें; योगदानकर्ता प्रोफ़ाइल रिलीज़ बिल्ड का प्रतिस्थापन नहीं है।

> **VPS परिनियोजन नोट:** दूरस्थ छवि निर्देशिका `/usr/lib/node_modules/omniroute/app/` अपरिवर्तित है। परिनियोजन कौशल इसमें `dist/` की सामग्री को rsync करता है। केवल इन-रेपो बिल्ड आउटपुट पथ स्थानांतरित हुआ (`app/` → `dist/`)।

डिफ़ॉल्ट URLs:

- **डैशबोर्ड** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git वर्कफ़्लो

> ⚠️ **कभी भी सीधे `main` में कमिट न करें।** हमेशा फीचर ब्रांच का उपयोग करें।
>
> **PR बेस:** सक्रिय `release/vX.Y.Z` ब्रांच को लक्षित करें (`main` को नहीं)। प्रत्येक रिलीज़ के लिए अलग ब्रांच + शिप करते समय टैग वाले मॉडल के लिए
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) देखें।

```bash
# सक्रिय रिलीज़ टिप से ब्रांच बनाएँ (उदाहरण: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... बदलाव करें ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 के साथ एक Pull Request खोलें
```

### ब्रांच का नामकरण

| प्रीफ़िक्स     | उद्देश्य              |
| ----------- | ------------------ |
| `feat/`     | नई सुविधाएँ          |
| `fix/`      | बग सुधार            |
| `refactor/` | कोड का पुनर्गठन      |
| `docs/`     | दस्तावेज़ीकरण में बदलाव |
| `test/`     | टेस्ट जोड़ना/सुधारना   |
| `chore/`    | टूलिंग, CI, डिपेंडेंसीज़  |

### कमिट संदेश

[Conventional Commits](https://www.conventionalcommits.org/) का पालन करें:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

स्कोप (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`।

---

## चल रहे परीक्षण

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

कवरेज नोट्स:

- `npm run test:coverage` `c8` चलाने से पहले `coverage/` साफ़ करता है। यह मुख्य इकाई परीक्षण सूट के लिए स्रोत कवरेज को मापता है, `tests/**` छोड़कर, और `open-sse/**` शामिल करता है।
- इसके `--check-coverage` झंडे 60% statements/lines/functions/branches. को लागू करते हैं जो [`AGENTS.md`](../../../AGENTS.md) में हार्ड रूल 9 की पूर्ण मंजिल है, न कि वह बार जो पुल अनुरोध का निर्णय करता है।
- ब्लॉकिंग बार कवरेज शाफ़्ट है: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) में `coverage.*` मेट्रिक्स, CI द्वारा आंका जाता है** कवरेज** जाँच करना। वर्तमान मानों को उस फ़ाइल से पढ़ें, किसी दस्तावेज़ से नहीं: रिलीज़ उन्हें `npm run quality:ratchet -- --update` के साथ कसता है। एक रन जो 60% मंजिल को पार कर जाता है, फिर भी शाफ़्ट विफल हो सकता है।
- एक विशिष्ट विकास मशीन पर अखंड `npm run test:coverage` समाप्त नहीं हो सकता है। संपूर्ण सुइट कच्चे V8 कवरेज के दसियों गीगाबाइट लिखता है, और `c8` रन के अंत में इसे फोल्ड कर देता है। CI इसे उस तरह से नहीं चलाता है। प्रत्येक इकाई शार्ड अपने स्वयं के कवरेज को मोड़ती है, और कवरेज कार्य शार्ड परिणामों को एक रिपोर्ट में जोड़ता है ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), अनुभाग "यूनिट कवरेज: प्रति शार्ड मर्ज" और "कवरेज रैचेट `test-coverage` में चलता है")।
- पुल अनुरोध तय करने वाले परिणाम को पढ़ने के लिए, इसे खोलें** कवरेज** जाँच करना। कार्य सारांश में कवरेज रिपोर्ट और रैचेट परिणाम होता है, और `coverage-report` आर्टिफैक्ट में `coverage-summary.json` और `coverage-report.md` होता है। कार्य तभी चलता है जब प्रत्येक यूनिट शार्ड दौड़कर पास हो जाती है। ड्राफ्ट पुल अनुरोध पर, पुल अनुरोध पर CI को बिना किसी कोड परिवर्तन के, या लाल शार्ड के बाद वर्गीकृत किया जाता है,** कवरेज** बिना किसी सारांश या विरूपण साक्ष्य के छोड़े गए के रूप में दिखाता है। एक गैर-ड्राफ्ट पुल अनुरोध पर जो कोड बदलता है और इस रिपॉजिटरी की एक शाखा से खोला गया था**PR कवरेज टिप्पणी** जॉब रिपोर्ट को टिप्पणी के रूप में पोस्ट करता है। जब कवरेज नहीं चला, तो वह टिप्पणी कहती है कि कवरेज आर्टिफैक्ट उपलब्ध नहीं था।
- यदि कोई PR `src/`, `open-sse/`, `electron/`, या `bin/` में उत्पादन कोड बदलता है, तो उसे उसी PR में स्वचालित परीक्षण जोड़ना या अपडेट करना होगा
- `npm run coverage:report` नवीनतम कवरेज रन से विस्तृत फ़ाइल-दर-फ़ाइल रिपोर्ट प्रिंट करता है
- `npm run test:coverage:legacy` ऐतिहासिक तुलना के लिए पुराने मीट्रिक को सुरक्षित रखता है
- चरणबद्ध कवरेज सुधार रोडमैप के लिए `docs/ops/COVERAGE_PLAN.md` देखें

### पुल अनुरोध आवश्यकताएँ

PR खोलने से पहले, आपने जो बदला है उसके लिए फोकस्ड लूप चलाने के लिए [कंट्रीब्यूशन गोल्डन पाथ का](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) उपयोग करें। पूर्ण इकाई सुइट ( CI में शार्ड, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) देखें), Vitest, कवरेज फ़्लोर और रैचेट (ऊपर "कवरेज नोट्स" देखें), और उत्पादन बिल्ड CI की ज़िम्मेदारी है — उन्हें स्थानीय रूप से चलाने से कोई संकेत नहीं मिलता है PR चेक आपको पहले से ही नहीं देंगे, और छोटी मशीनों पर यह होस्ट को संतृप्त कर सकता है (#8084):

- आपके परिवर्तन को कवर करने वाली परीक्षण फ़ाइलें चलाएँ: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` चलाएँ
- जब भी उत्पादन कोड बदलता है तो उसी PR में स्वचालित परीक्षण शामिल करें या अपडेट करें
- `node:test` फ़ाइलों में, प्रत्येक शीर्ष-स्तरीय `await` (जैसे `await import(...)`) को पहले `test()` / `describe()` से पहले रखें: `--test-force-exit` के अंतर्गत, इसके बाद पंजीकृत परीक्षण कभी भी चुपचाप नहीं चल सकते (#18045; `npm run check:test-tla-order` द्वारा लागू)
- उत्पादन कोड बदलने पर PR विवरण में परिवर्तित या जोड़ी गई परीक्षण फ़ाइलें शामिल करें
- जब प्रोजेक्ट रहस्य CI में कॉन्फ़िगर किए गए हों तो PR पर SonarQube परिणाम की जाँच करें

वर्तमान परीक्षण स्थिति:** 122 यूनिट परीक्षण फ़ाइलें** आवरण:

- प्रदाता अनुवादक और प्रारूप रूपांतरण
- दर सीमित करना, सर्किट ब्रेकर, और लचीलापन
- सिमेंटिक कैश, निष्क्रियता, प्रगति ट्रैकिंग
- डेटाबेस संचालन और स्कीमा (21 DB मॉड्यूल)
- OAuth प्रवाह और प्रमाणीकरण
- API समापन बिंदु सत्यापन (Zod v4)
- MCP सर्वर उपकरण और स्कोप प्रवर्तन
- स्मृति और कौशल प्रणाली

---

## कोड शैली

- **ESLint** — कमिट करने से पहले `npm run lint` चलाएँ
- **Prettier** — कमिट पर `lint-staged` के माध्यम से स्वतः फ़ॉर्मेट किया जाता है (2 स्पेस, सेमीकोलन, डबल कोट्स, 100 वर्ण चौड़ाई, es5 ट्रेलिंग कॉमा)
- **TypeScript** — सभी `src/` कोड में `.ts`/`.tsx` का उपयोग होता है; `open-sse/` में `.ts`/`.js` का उपयोग होता है; TSDoc (`@param`, `@returns`, `@throws`) के साथ दस्तावेज़ीकरण करें
- **कोई `eval()` नहीं** — ESLint `no-eval`, `no-implied-eval`, `no-new-func` लागू करता है
- **Zod सत्यापन** — सभी API इनपुट सत्यापनों के लिए Zod v4 स्कीमा का उपयोग करें
- **नामकरण**: फ़ाइलें = camelCase/kebab-case, कॉम्पोनेंट्स = PascalCase, कॉन्स्टेंट्स = UPPER_SNAKE

### त्रुटि प्रबंधन / खाली catch ब्लॉक

किसी भी `catch` को बिना स्पष्टीकरण के कभी न छोड़ें। इसे निम्न दो श्रेणियों में से किसी एक में वर्गीकृत करें (यह
कड़े नियम "SSE स्ट्रीम में त्रुटियों को कभी भी चुपचाप न दबाएँ" को क्रियान्वित करता है):

- **जानबूझकर (हमारी अपनी सर्वोत्तम-प्रयास वाली क्लीनअप/टेलीमेट्री)** — यहाँ विफलता अपेक्षित और
  हानिरहित है; एक-पंक्ति का औचित्य बताने वाला कमेंट जोड़ें, लॉगिंग न करें (हर अनुरोध पर लॉगिंग से होने वाले
  शोर से यह परंपरा बचाती है)।

  ```ts
  } catch {} // क्लाइंट डिस्कनेक्ट के बाद पहले से बंद कंट्रोलर को बंद करना अपेक्षित है
  ```

- **लॉग किया जाना चाहिए (बाहरी/कॉलर द्वारा दिया गया कोड, या दबाने से नियंत्रण प्रवाह बदलता है)** — `catch`
  बनाए रखें (इसे कभी भी स्ट्रीम को बाधित न करने दें), लेकिन संदर्भ सहित `console.debug`/`warn` उत्सर्जित करें ताकि
  विफलता का पता लगाया जा सके।

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure कॉलबैक त्रुटि:", e);
  }
  ```

लागू किए गए उदाहरणों के लिए `open-sse/utils/stream.ts` और `open-sse/utils/streamHandler.ts` देखें।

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

## नया प्रोवाइडर जोड़ना

### चरण 1: प्रोवाइडर कॉन्स्टेंट रजिस्टर करें

`src/shared/constants/providers.ts` में जोड़ें — मॉड्यूल लोड होने पर Zod द्वारा सत्यापित।

### चरण 2: एक्ज़ीक्यूटर जोड़ें (यदि कस्टम लॉजिक आवश्यक हो)

बेस एक्ज़ीक्यूटर को विस्तारित करते हुए `open-sse/executors/your-provider.ts` में एक्ज़ीक्यूटर बनाएँ।

### चरण 3: ट्रांसलेटर जोड़ें (यदि फ़ॉर्मेट OpenAI नहीं है)

`open-sse/translator/` में अनुरोध/प्रतिक्रिया ट्रांसलेटर बनाएँ।

### चरण 4: OAuth कॉन्फ़िग जोड़ें (यदि OAuth-आधारित हो)

OAuth क्रेडेंशियल्स को `src/lib/oauth/constants/oauth.ts` में और सर्विस को `src/lib/oauth/services/` में जोड़ें।

यदि अपस्ट्रीम प्रोवाइडर अपने सार्वजनिक CLI / ब्राउज़र बंडल के भीतर कोई सार्वजनिक OAuth client_id/secret या Firebase Web API कुंजी वितरित करता है, तो उसे स्ट्रिंग लिटरल के रूप में एम्बेड **न करें**। `open-sse/utils/publicCreds.ts` से `resolvePublicCred()` का उपयोग करें और `EMBEDDED_DEFAULTS` में एक मास्क्ड बाइट एंट्री जोड़ें। पूरा अनिवार्य वर्कफ़्लो [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) में प्रलेखित है।

हैंडलर/एक्ज़ीक्यूटर के भीतर, क्लाइंट तक पहुँचने वाले त्रुटि संदेशों को `open-sse/utils/error.ts` से `buildErrorBody()` / `sanitizeErrorMessage()` के माध्यम से भेजना आवश्यक है — किसी Response बॉडी में कभी भी अपरिष्कृत `err.stack` या `err.message` न डालें। [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) देखें।

### चरण 5: मॉडल रजिस्टर करें

`open-sse/config/providerRegistry.ts` में मॉडल परिभाषाएँ जोड़ें।

### चरण 6: परीक्षण जोड़ें

`tests/unit/` में कम-से-कम निम्नलिखित को कवर करने वाले यूनिट परीक्षण लिखें:

- प्रोवाइडर रजिस्ट्रेशन
- अनुरोध/प्रतिक्रिया अनुवाद
- त्रुटि प्रबंधन

---

## 10 मिनट में एक निःशुल्क योजना ठीक करें

1. प्रदाता का आधिकारिक पृष्ठ खोलें. उस वाक्य या JSON फ़ील्ड को कॉपी करें जो परिवर्तन दिखाता है।
2. `open-sse/config/freeModelCatalog.data.ts` में पंक्ति खोजें। आवश्यकतानुसार `monthlyTokens`, `freeType`, या IDs अपडेट करें। `// evidence:` टिप्पणी को URL, दिनांक और उद्धरण के साथ अद्यतन करें। `FREE_CATALOG_CURATED_AT` उस दिनांक पर सेट करें जब आपने स्रोत की जाँच की थी।
3. उस पंक्ति के लिए जो अभी भी मुफ़्त पहुंच प्रदान करती है, अद्यतन प्रदाता और मॉडल IDs और आधिकारिक स्रोत URL के साथ सहायक चलाएँ।

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` में `evidence` सरणी में JSON जोड़ें, उस पंक्ति के लिए किसी भी प्रविष्टि को प्रतिस्थापित करें। यदि अनुरोध किया गया हो तो प्रत्येक `TODO` को स्रोत अंश, सारांश, सीमाएँ और अपना नाम या GitHub हैंडल से भरें। यदि पंक्ति की पुरानी कुंजी मौजूद है तो उसे `debt` से हटा दें। मॉडल IDs के लिए पुराने रिकॉर्ड हटाएं जिन्हें हटा दिया गया था, नाम बदल दिया गया था, या `discontinued` चिह्नित किया गया था।

4. उसी PR में, प्रदाता की जांच को `scripts/quality/catalog-drift/manifest.json` में अद्यतन करें। अपेक्षित वाक्यांश या JSON अभिकथन, `excerpt.sha256_16` और `backs` को लागू होने पर अद्यतन करें। यदि प्रदाता के पास कोई जांच नहीं है तो एक जांच जोड़ें। किसी पृष्ठ पर सार्वजनिक GET या प्रदाता के स्वयं के डोमेन पर API उपयोग करें। यदि आज का स्रोत कैटलॉग का खंडन करता है और समाधान के लिए प्रतीक्षा करनी पड़ती है, तो इसे छिपाने के लिए `backs` न बदलें। अंक में और PR विवरण में ऐसा कहें। यदि किसी मुद्दे को पूरा होने के बाद बंद करने के बाद भी जांच उसी परिवर्तन का पता लगाती है, तो डिटेक्टर टिप्पणी करता है कि जांच अभी भी पुरानी आधार रेखा को देखती है।
5. दोनों चेक चलाएँ.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR खोलें और उसके विवरण में `Closes #<issue>` जोड़ें।

[निःशुल्क योजना में परिवर्तन की रिपोर्ट करें](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) । जब समस्या लेखन सक्षम होता है, तो दैनिक डिटेक्टर `catalog-drift` मुद्दों को खोलता है जिसे कोई भी उठा सकता है।

---

## पुल रिक्वेस्ट चेकलिस्ट

- [ ] परीक्षण सफल हैं (`npm test`)
- [ ] लिंटिंग सफल है (`npm run lint`)
- [ ] बिल्ड सफल है (`npm run build`)
- [ ] नए सार्वजनिक फ़ंक्शनों और इंटरफ़ेस के लिए TypeScript प्रकार जोड़े गए हैं
- [ ] कोई हार्डकोडेड सीक्रेट या फ़ॉलबैक मान नहीं है
- [ ] सार्वजनिक अपस्ट्रीम क्रेडेंशियल `resolvePublicCred()` के माध्यम से एम्बेड किए गए हैं ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) देखें), कभी भी लिटरल के रूप में नहीं
- [ ] त्रुटि प्रतिक्रियाएँ `buildErrorBody()` / `sanitizeErrorMessage()` के माध्यम से भेजी जाती हैं — प्रतिक्रिया बॉडी में कोई रॉ स्टैक ट्रेस नहीं ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) देखें)
- [ ] शेल कमांड (`exec` / `spawn`) रनटाइम मानों को स्ट्रिंग इंटरपोलेशन के बजाय `env` के माध्यम से पास करते हैं
- [ ] सभी इनपुट Zod स्कीमा के साथ सत्यापित किए गए हैं
- [ ] उपयोगकर्ता-दृश्य परिवर्तनों के लिए `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` के अंतर्गत चेंजलॉग **फ़्रैगमेंट** जोड़ा गया है ([`changelog.d/README.md`](../../../changelog.d/README.md) देखें) — `CHANGELOG.md` को सीधे संपादित **न करें**; फ़्रैगमेंट रिलीज़ के समय एकत्रित किए जाते हैं और PR के बीच कभी टकराव नहीं करते
- [ ] दस्तावेज़ीकरण अपडेट किया गया है (यदि लागू हो)
- [ ] कोई नया CodeQL / Secret-Scanning अलर्ट नहीं खुला है, या प्रत्येक को संबंधित `docs/security/` दस्तावेज़ का संदर्भ देते हुए तकनीकी औचित्य के साथ खारिज किया गया है
- [ ] चाइल्ड प्रोसेस शुरू करने वाले रूट (`/api/mcp/`, `/api/cli-tools/runtime/`) को `src/server/authz/routeGuard.ts` में `isLocalOnlyPath()` के रूप में वर्गीकृत किया गया है — [कठोर नियम #15](docs/security/ROUTE_GUARD_TIERS.md) देखें
- [ ] कमिट संदेशों में AI/बॉट `Co-authored-by` ट्रेलर नहीं हैं (कठोर नियम #16) — जिन मानव सहयोगियों के कार्य का पुनः उपयोग किया गया है, उन्हें मानक `Co-authored-by: Name <email>` ट्रेलर के साथ श्रेय दिया गया है

---

## रिलीज़ करना

रिलीज़ को `/generate-release` वर्कफ़्लो के माध्यम से प्रबंधित किया जाता है। जब कोई नया GitHub Release बनाया जाता है, तो पैकेज GitHub Actions के माध्यम से **स्वचालित रूप से npm पर प्रकाशित हो जाता है**।

VPS डिप्लॉयमेंट के लिए, `npm run build` के बजाय `npm run build:release` का उपयोग करें — यह एक साफ़
रीबिल्ड करता है, बंडल को `dist/` में संयोजित करता है और `dist/BUILD_SHA` सेंटिनल लिखता है।
इसके बाद `/deploy-vps-*-cc` स्किल्स का उपयोग करें, जो `dist/` को रिमोट `app/` डायरेक्टरी में rsync करती हैं।

---

## मदद प्राप्त करें

- **वास्तुकला** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) देखें
- **API संदर्भ** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) देखें
- **सुरक्षा दस्तावेज़** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ऑप्स डॉक्स** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **समस्याएँ** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
