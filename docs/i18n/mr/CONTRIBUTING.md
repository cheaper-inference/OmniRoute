# Contributing to OmniRoute (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## विकास सेटअप

### पूर्वतयारी

- **Node.js** `>=22.22.2 <23`, किंवा `>=24.0.0 <27` (शिफारस केलेले: 24 LTS)
- **एनपीएम** 10 +

> **नोड 24 सह Windows :** वर्तमान 24 LTS पॅच रिलीझ वापरा (किमान 24.20.0). जेव्हा `--test-force-exit` प्रक्रिया बंद करते तेव्हा यशस्वी चाचण्यांनंतर पूर्वीचे प्रकाशन रद्द होऊ शकते. नोडचे [Windows libuv फिक्स](https://github.com/nodejs/node/pull/61999) पत्ते या रनटाइम क्रॅश; चाचणी विधान आणि धावपटू बाहेर पडा तपासा सक्षम ठेवा.

- **गिट**

### क्लोन आणि स्थापित करा

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

स्थापनेसाठी स्वतःच्या अवलंबन वृक्षासह चेकआउट वापरा. CI च्या npm आवृत्तीशी जुळण्यासाठी, [config/ci/toolchain.json](../../../config/ci/toolchain.json) मधील पिन वापरा.

`setup:dev` लॉक केलेले Bun एक्झिक्युटेबल तयार करते, स्थापित मूळ रनटाइम सत्यापित करते, `.env` समक्रमित करते आणि हस्की हुक स्थापित करते. स्थानिक पातळीवर एकत्रीकरण संच चालवण्यापूर्वी OpenCode एक्झिक्युटेबल तयार करा.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### पर्यावरण परिवर्तने

टेम्पलेटमधून `.env` तयार करण्यासाठी किंवा गहाळ नोंदी जोडण्यासाठी `npm run env:sync` चालवा. हे नवीन वातावरणासाठी मशीन ID मीठ तयार करते आणि विद्यमान मूल्ये जतन करते. सर्व्हर प्रथम प्रारंभावर JWT आणि API मुख्य रहस्ये प्रदान करतो.

विकासासाठी प्रमुख चल:

| चल                     | विकास डीफॉल्ट             | वर्णन                                                                                         |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | सर्व्हर पोर्ट                                                                                   |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | फ्रंटएंडसाठी बेस URL                                                                             |
| `JWT_SECRET`           | (स्टार्टअपवर व्युत्पन्न)       | JWT स्वाक्षरी गुप्त                                                                              |
| `INITIAL_PASSWORD`     | _(सेट न केलेले)_             | पर्यायी फर्स्ट-बूट पासवर्ड; ऑनबोर्डिंग विझार्डसाठी सेट न केलेले सोडा (लॉग ऑफ-लूपबॅकमध्ये एक-वेळचे बूटस्ट्रॅप टोकन) |
| `APP_LOG_LEVEL`        | `info`                   | लॉग व्हर्बोसिटी पातळी                                                                          |

### डॅशबोर्ड सेटिंग्ज

डॅशबोर्ड अशा वैशिष्ट्यांसाठी UI टॉगल प्रदान करतो जे पर्यावरण व्हेरिएबल्सद्वारे देखील कॉन्फिगर केले जाऊ शकतात:

| स्थान सेट करत आहे | टॉगल करा         | वर्णन                         |
| -------------- | ---------------- | ---------------------------- |
| सेटिंग्ज → प्रगत   | डीबग मोड         | डीबग विनंती लॉग सक्षम करा (UI) |
| सेटिंग्ज → सामान्य | साइडबार दृश्यमानता | Show/hide साइडबार विभाग      |

या सेटिंग्ज डेटाबेसमध्ये संग्रहित केल्या जातात आणि रीस्टार्टमध्ये टिकून राहतात, सेट केल्यावर env var डीफॉल्ट ओव्हरराइड करतात.

### स्थानिक पातळीवर चालत आहे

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

योगदानकर्ता बिल्ड केवळ संकलित प्रमाणीकरण करते: ते स्टँडअलोन वितरण एकत्र करत नाही किंवा पर्यायी मूळ पॅकेजिंग मालमत्ता तयार करत नाही. जेव्हा तुम्हाला शिप करण्यायोग्य बंडल प्रमाणित करण्याची आवश्यकता असेल तेव्हा नियमित उत्पादन बिल्ड वापरा.

### आउटपुट लेआउट तयार करा

| निर्देशिका  | सामग्री                                                              | मागोवा घेतला |
| --------- | ------------------------------------------------------------------- | ----------- |
| `src/`    | अर्जाचा स्रोत (TypeScript / TSX)                                      | होय         |
| `.build/` | इंटरमीडिएट्स — `next build` आउटपुट (gitigned, `distDir = .build/next`) | नाही        |
| `dist/`   | `assembleStandalone` द्वारे शिप करण्यायोग्य बंडल — (gitigned)            | नाही        |

बिल्ड पाइपलाइन एकच पास आहे:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` याव्यतिरिक्त प्रथम दोन्ही डिरेक्टरी साफ करते आणि `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ला डिप्लॉय इंटिग्रिटी सेंटिनेल म्हणून लिहिते.

`npm run build:contributor` बॅकएंड-ओन्ली बिल्ड प्रोफाइल वापरते. ते तात्पुरते डॅशबोर्ड UI फाइल्स बांधताना स्टब करते, API रूट हँडलर ठेवते आणि बिल्ड केल्यानंतर मूळ फाइल्स रिस्टोअर करते. डॅशबोर्ड UI प्रभावित करणाऱ्या बदलांसाठी किंवा पूर्ण प्रकाशन प्रमाणीकरणासाठी `npm run build` वापरा; कंट्रिब्युटर प्रोफाईल रिलीझ बिल्डसाठी बदली नाही.

> **VPS उपयोजित टीप:** रिमोट इमेज डिरेक्टरी `/usr/lib/node_modules/omniroute/app/` अपरिवर्तित आहे. उपयोजित कौशल्ये त्यात `dist/` ची सामग्री rsync करतात. फक्त इन-रेपो बिल्ड आउटपुट मार्ग हलविला (`app/` → `dist/`).

डीफॉल्ट URLs:

- **डॅशबोर्ड** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git कार्यप्रवाह

> ⚠️ **`main` वर कधीही थेट commit करू नका.** नेहमी feature branches वापरा.
>
> **PR base:** सक्रिय `release/vX.Y.Z` branch ला लक्ष्य करा (`main` ला नाही). प्रत्येक release साठी स्वतंत्र branch + वितरणाच्या वेळी tag या मॉडेलसाठी
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) पहा.

```bash
# सक्रिय release च्या नवीनतम टोकापासून branch तयार करा (उदाहरण: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... बदल करा ...
git commit -m "feat: तुमच्या बदलाचे वर्णन करा"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 ठेवून Pull Request उघडा
```

### Branch नामकरण

| Prefix      | उद्देश                |
| ----------- | ------------------- |
| `feat/`     | नवीन वैशिष्ट्ये         |
| `fix/`      | दोष निराकरणे         |
| `refactor/` | कोडची पुनर्रचना       |
| `docs/`     | दस्तऐवजीकरणातील बदल  |
| `test/`     | चाचण्यांची भर/निराकरणे |
| `chore/`    | साधने, CI, अवलंबित्वे   |

### Commit संदेश

[Conventional Commits](https://www.conventionalcommits.org/) चे पालन करा:

```
feat: provider calls साठी circuit breaker जोडा
fix: JWT secret validation मधील अपवादात्मक स्थितीचे निराकरण करा
docs: PII संरक्षणासह SECURITY.md अद्ययावत करा
test: observability unit tests जोडा
refactor(db): rate limit tables एकत्रित करा
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## चाचण्या चालू आहेत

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

कव्हरेज नोट्स:

- `npm run test:coverage` `c8` चालवण्यापूर्वी `coverage/` साफ करते. हे मुख्य युनिट चाचणी सूटसाठी स्त्रोत कव्हरेज मोजते, `tests/**` वगळते आणि `open-sse/**` समाविष्ट करते.
- त्याचे `--check-coverage` ध्वज 60% statements/lines/functions/branches. लागू करतात ते [`AGENTS.md`](../../../AGENTS.md) मधील कठोर नियम 9 चा परिपूर्ण मजला आहे, पुल विनंतीचा निर्णय घेणारा बार नाही.
- ब्लॉकिंग बार हे कव्हरेज रॅचेट आहे: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) मधील `coverage.*` मेट्रिक्स, CI द्वारे न्याय केला जातो** कव्हरेज** तपासा त्या फाइलमधील वर्तमान मूल्ये वाचा, डॉकमधून नाही: रिलीझ त्यांना `npm run quality:ratchet -- --update` सह घट्ट करते. 60% मजला पार करणारी धाव अजूनही रॅचेट अयशस्वी होऊ शकते.
- ठराविक डेव्हलपमेंट मशीनवर मोनोलिथिक `npm run test:coverage` पूर्ण होणार नाही. संपूर्ण सूट रॉ V8 कव्हरेजचे दहापट गीगाबाइट्स लिहितो आणि `c8` धावण्याच्या शेवटी ते सर्व फोल्ड करते. CI ते तसे चालवत नाही. प्रत्येक युनिट शार्ड स्वतःचे कव्हरेज फोल्ड करते आणि कव्हरेज जॉब शार्ड परिणामांना एका अहवालात एकत्रित करते ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), विभाग "युनिट कव्हरेज: प्रति शार्ड विलीन" आणि "कव्हरेज रॅचेट `test-coverage` मध्ये चालते").
- पुल विनंतीचा निर्णय घेणारा निकाल वाचण्यासाठी, ते उघडा** कव्हरेज** तपासा नोकरीच्या सारांशात कव्हरेज अहवाल आणि रॅचेट परिणाम असतो आणि `coverage-report` आर्टिफॅक्टमध्ये `coverage-summary.json` आणि `coverage-report.md` असतात. प्रत्येक युनिट शार्ड धावून पास झाल्यावरच काम चालते. ड्राफ्ट पुल रिक्वेस्टवर, पुल रिक्वेस्टवर CI असे वर्गीकरण करते की कोडमध्ये कोणताही बदल नाही, किंवा लाल शार्ड नंतर,** कव्हरेज** वगळले म्हणून दाखवते, कोणत्याही सारांश किंवा कलाकृतीशिवाय. नॉन-ड्राफ्ट पुल विनंतीवर जो कोड बदलतो आणि या भांडाराच्या शाखेतून उघडला गेला होता, द**PR कव्हरेज टिप्पणी** नोकरी टिप्पणी म्हणून अहवाल पोस्ट करते. जेव्हा कव्हरेज चालले नाही, तेव्हा ती टिप्पणी म्हणते की कव्हरेज आर्टिफॅक्ट उपलब्ध नव्हते.
- जर PR `src/`, `open-sse/`, `electron/` किंवा `bin/` मध्ये उत्पादन कोड बदलला, तर त्याने त्याच PR मध्ये स्वयंचलित चाचण्या जोडणे किंवा अपडेट करणे आवश्यक आहे.
- `npm run coverage:report` नवीनतम कव्हरेज रनमधून तपशीलवार फाइल-दर-फाइल अहवाल मुद्रित करते
- `npm run test:coverage:legacy` ऐतिहासिक तुलनासाठी जुने मेट्रिक जतन करते
- टप्प्याटप्प्याने कव्हरेज सुधारणा रोडमॅपसाठी `docs/ops/COVERAGE_PLAN.md` पहा

### पुल विनंती आवश्यकता

PR उघडण्यापूर्वी, तुम्ही काय बदलले आहे त्यासाठी फोकस केलेले लूप चालविण्यासाठी [योगदान गोल्डन पाथ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) वापरा. पूर्ण युनिट संच ( CI मध्ये शार्ड केलेले, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) पहा), Vitest, कव्हरेज फ्लोअर आणि रॅचेट (वरील "कव्हरेज नोट्स" पहा), आणि उत्पादन बिल्ड CI ची जबाबदारी आहे — स्थानिक पातळीवर ते चालवल्याने कोणतेही सिग्नल जोडले जात नाहीत PR चेक तुम्हाला आधीच देणार नाहीत, आणि लहान मशीनवर ते होस्ट करू शकतात #8084)

- तुमचा बदल कव्हर करणाऱ्या चाचणी फाइल्स चालवा: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` चालवा
- जेव्हा जेव्हा उत्पादन कोड बदलतो तेव्हा त्याच PR मध्ये स्वयंचलित चाचण्या समाविष्ट करा किंवा अपडेट करा
- `node:test` फाइल्समध्ये, प्रत्येक उच्च-स्तरीय `await` (जसे की `await import(...)`) पहिल्या `test()` / `describe()` च्या आधी ठेवा: `--test-force-exit` अंतर्गत, त्यानंतर नोंदणी केलेल्या चाचण्या शांतपणे कधीही चालू शकत नाहीत (#18045; `npm run check:test-tla-order` द्वारे लागू केलेले)
- उत्पादन कोड बदलल्यावर बदललेल्या किंवा जोडलेल्या चाचणी फाइल्स PR वर्णनामध्ये समाविष्ट करा
- जेव्हा प्रकल्प रहस्ये CI मध्ये कॉन्फिगर केली जातात तेव्हा PR वर SonarQube परिणाम तपासा

सध्याची चाचणी स्थिती:** 122 युनिट चाचणी फाइल्स** आवरण:

- प्रदाता अनुवादक आणि स्वरूप रूपांतरण
- दर मर्यादा, सर्किट ब्रेकर आणि लवचिकता
- सिमेंटिक कॅशे, इडम्पोटेन्सी, प्रगती ट्रॅकिंग
- डेटाबेस ऑपरेशन्स आणि स्कीमा (21 DB मॉड्यूल)
- OAuth प्रवाह आणि प्रमाणीकरण
- API एंडपॉइंट प्रमाणीकरण (Zod v4)
- MCP सर्व्हर साधने आणि व्याप्ती अंमलबजावणी
- मेमरी आणि कौशल्य प्रणाली

---

## कोड शैली

- **ESLint** — कमिट करण्यापूर्वी `npm run lint` चालवा
- **Prettier** — कमिट करताना `lint-staged` द्वारे स्वयंचलितपणे फॉरमॅट केले जाते (2 स्पेसेस, सेमीकोलन्स, दुहेरी अवतरणचिन्हे, 100 अक्षरांची रुंदी, es5 ट्रेलिंग कॉमा)
- **TypeScript** — सर्व `src/` कोडमध्ये `.ts`/`.tsx` वापरले जाते; `open-sse/` मध्ये `.ts`/`.js` वापरले जाते; TSDoc (`@param`, `@returns`, `@throws`) वापरून दस्तऐवजीकरण करा
- **`eval()` नाही** — ESLint हे `no-eval`, `no-implied-eval`, `no-new-func` नियम लागू करते
- **Zod प्रमाणीकरण** — सर्व API इनपुट प्रमाणीकरणासाठी Zod v4 स्कीमा वापरा
- **नामकरण**: फाइल्स = camelCase/kebab-case, कॉम्पोनंट्स = PascalCase, स्थिरांक = UPPER_SNAKE

### त्रुटी हाताळणी / रिकामे catch ब्लॉक्स

कोणतेही `catch` स्पष्टीकरणाशिवाय कधीही सोडू नका. त्याचे खालील दोनपैकी एका गटात वर्गीकरण करा (यामुळे
"SSE स्ट्रीम्समधील त्रुटी कधीही मूकपणे दुर्लक्षित करू नका" या कठोर नियमाची अंमलबजावणी होते):

- **हेतुपुरस्सर (आपली स्वतःची सर्वोत्तम-प्रयत्न क्लीनअप/टेलिमेट्री)** — येथे अपयश अपेक्षित आणि
  निरुपद्रवी असते; कारण स्पष्ट करणारी एक-ओळीची टिप्पणी जोडा, लॉगिंग करू नका (प्रत्येक विनंतीवर लॉगिंग केल्यामुळे
  निर्माण होणारा अनावश्यक गोंगाट ही पद्धत टाळते).

  ```ts
  } catch {} // क्लायंट डिस्कनेक्ट झाल्यानंतर आधीच बंद असलेला कंट्रोलर बंद करण्याचा प्रयत्न अपेक्षित आहे
  ```

- **लॉग केले पाहिजे (बाह्य/कॉलरने पुरवलेला कोड, किंवा दुर्लक्ष केल्यामुळे नियंत्रण प्रवाह बदलतो)** — `catch`
  कायम ठेवा (त्यामुळे स्ट्रीममध्ये कधीही व्यत्यय येऊ देऊ नका), परंतु अपयश शोधता यावे यासाठी संदर्भासह `console.debug`/`warn`
  संदेश द्या.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure कॉलबॅक त्रुटी:", e);
  }
  ```

अंमलात आणलेली उदाहरणे पाहण्यासाठी `open-sse/utils/stream.ts` आणि `open-sse/utils/streamHandler.ts` पहा.

---

## प्रकल्पाची रचना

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

## नवीन प्रदाता जोडणे

### पायरी 1: प्रदाता स्थिरांकांची नोंदणी करा

`src/shared/constants/providers.ts` मध्ये जोडा — मॉड्यूल लोड होताना Zod-द्वारे प्रमाणीकरण केले जाते.

### पायरी 2: एक्झिक्युटर जोडा (सानुकूल तर्क आवश्यक असल्यास)

बेस एक्झिक्युटरचा विस्तार करणारा एक्झिक्युटर `open-sse/executors/your-provider.ts` मध्ये तयार करा.

### पायरी 3: ट्रान्सलेटर जोडा (स्वरूप OpenAI नसल्यास)

`open-sse/translator/` मध्ये विनंती/प्रतिसाद ट्रान्सलेटर तयार करा.

### पायरी 4: OAuth कॉन्फिग जोडा (OAuth-आधारित असल्यास)

OAuth क्रेडेन्शियल्स `src/lib/oauth/constants/oauth.ts` मध्ये आणि सेवा `src/lib/oauth/services/` मध्ये जोडा.

अपस्ट्रीम प्रदाता त्याच्या सार्वजनिक CLI / ब्राउझर बंडलमध्ये सार्वजनिक OAuth client_id/secret किंवा Firebase Web API की वितरित करत असल्यास, ती स्ट्रिंग लिटरल म्हणून एम्बेड **करू नका**. `open-sse/utils/publicCreds.ts` मधील `resolvePublicCred()` वापरा आणि `EMBEDDED_DEFAULTS` मध्ये मास्क केलेली बाइट नोंद जोडा. संपूर्ण अनिवार्य कार्यप्रवाहाचे दस्तऐवजीकरण [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) मध्ये केले आहे.

हँडलर्स/एक्झिक्युटर्समध्ये, क्लायंटपर्यंत पोहोचणारे त्रुटी संदेश `open-sse/utils/error.ts` मधील `buildErrorBody()` / `sanitizeErrorMessage()` मधूनच गेले पाहिजेत — कच्चे `err.stack` किंवा `err.message` कधीही Response बॉडीमध्ये ठेवू नका. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) पहा.

### पायरी 5: मॉडेल्सची नोंदणी करा

`open-sse/config/providerRegistry.ts` मध्ये मॉडेल व्याख्या जोडा.

### पायरी 6: चाचण्या जोडा

किमान पुढील बाबी समाविष्ट करणाऱ्या युनिट चाचण्या `tests/unit/` मध्ये लिहा:

- प्रदाता नोंदणी
- विनंती/प्रतिसाद भाषांतर
- त्रुटी हाताळणी

---

## 10 मिनिटांत विनामूल्य योजना निश्चित करा

1. प्रदात्याचे अधिकृत पृष्ठ उघडा. बदल दर्शवणारे वाक्य किंवा JSON फील्ड कॉपी करा.
2. `open-sse/config/freeModelCatalog.data.ts` मध्ये पंक्ती शोधा. आवश्यकतेनुसार `monthlyTokens`, `freeType` किंवा IDs अद्यतनित करा. `// evidence:` टिप्पणी URL, तारीख आणि कोटसह अद्यतनित करा. तुम्ही स्रोत तपासल्याच्या तारखेला `FREE_CATALOG_CURATED_AT` सेट करा.
3. अद्याप विनामूल्य प्रवेश मंजूर करणाऱ्या एका पंक्तीसाठी, अद्यतनित प्रदाता आणि मॉडेल IDs आणि अधिकृत स्रोत URL सह मदतनीस चालवा.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` मधील `evidence` ॲरेमध्ये JSON जोडा, त्या पंक्तीसाठी कोणतीही एंट्री बदलून. विनंती केल्यास प्रत्येक `TODO` स्त्रोत उतारा, सारांश, मर्यादा आणि तुमचे नाव किंवा GitHub हँडल भरा. जर उपस्थित असेल तर `debt` मधून पंक्तीची जुनी की काढून टाका. मॉडेल IDs साठी जुने रेकॉर्ड काढून टाका जे काढले गेले, पुनर्नामित केले गेले किंवा `discontinued` चिन्हांकित केले गेले.

4. त्याच PR मध्ये, `scripts/quality/catalog-drift/manifest.json` मध्ये प्रदात्याचे प्रोब अपडेट करा. अपेक्षित वाक्प्रचार किंवा JSON प्रतिपादन, `excerpt.sha256_16`, आणि `backs` लागू आहे म्हणून अद्यतनित करा. प्रदात्याकडे काहीही नसल्यास एक प्रोब जोडा. पृष्ठावर सार्वजनिक GET वापरा किंवा प्रदात्याच्या स्वतःच्या डोमेनवर API. जर आजचा स्त्रोत कॅटलॉगला विरोध करत असेल आणि निराकरणासाठी प्रतीक्षा करावी लागेल, तर ते लपवण्यासाठी `backs` बदलू नका. अंकात आणि PR वर्णनात तसे सांगा. समस्या पूर्ण झाल्याप्रमाणे बंद झाल्यानंतरही प्रोबला तोच बदल आढळल्यास, डिटेक्टर टिप्पणी करतो की प्रोब अजूनही जुनी बेसलाइन पाहतो.
5. दोन्ही चेक चालवा.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR उघडा आणि त्याच्या वर्णनात `Closes #<issue>` जोडा.

[मोफत योजनेत बदल नोंदवा](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). जेव्हा समस्या लेखन सक्षम केले जाते, तेव्हा दैनिक शोधक `catalog-drift` समस्या उघडतो जे कोणीही उचलू शकते.

---

## Pull Request तपासणी सूची

- [ ] चाचण्या यशस्वी होतात (`npm test`)
- [ ] लिंटिंग यशस्वी होते (`npm run lint`)
- [ ] बिल्ड यशस्वी होते (`npm run build`)
- [ ] नवीन सार्वजनिक फंक्शन्स आणि इंटरफेसेससाठी TypeScript प्रकार जोडले आहेत
- [ ] कोणतीही हार्डकोड केलेली गुपिते किंवा फॉलबॅक मूल्ये नाहीत
- [ ] सार्वजनिक अपस्ट्रीम क्रेडेन्शियल्स `resolvePublicCred()` द्वारे एम्बेड केली आहेत ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) पहा), लिटरल्स म्हणून कधीही नाही
- [ ] त्रुटी प्रतिसाद `buildErrorBody()` / `sanitizeErrorMessage()` द्वारे पाठवले जातात — प्रतिसादांच्या बॉडीमध्ये रॉ स्टॅक ट्रेसेस नाहीत ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) पहा)
- [ ] शेल कमांड्स (`exec` / `spawn`) रनटाइम मूल्ये स्ट्रिंग इंटरपोलेशनद्वारे नव्हे, तर `env` द्वारे पाठवतात
- [ ] सर्व इनपुट्स Zod स्कीमांद्वारे प्रमाणित केले आहेत
- [ ] वापरकर्त्यांना दिसणाऱ्या बदलांसाठी `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` अंतर्गत चेंजलॉग **फ्रॅगमेंट** जोडला आहे ([`changelog.d/README.md`](../../../changelog.d/README.md) पहा) — `CHANGELOG.md` थेट संपादित करू **नका**; फ्रॅगमेंट्स रिलीजच्या वेळी एकत्रित केले जातात आणि PRs दरम्यान त्यांचा कधीही संघर्ष होत नाही
- [ ] दस्तऐवजीकरण अद्ययावत केले आहे (लागू असल्यास)
- [ ] कोणतेही नवीन CodeQL / Secret-Scanning अलर्ट उघडलेले नाहीत किंवा प्रत्येक अलर्ट संबंधित `docs/security/` दस्तऐवजाचा संदर्भ देणाऱ्या तांत्रिक समर्थनासह डिसमिस केला आहे
- [ ] चाइल्ड प्रोसेसेस सुरू करणारे रूट्स (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts` मध्ये `isLocalOnlyPath()` म्हणून वर्गीकृत केले आहेत — [कठोर नियम #15](docs/security/ROUTE_GUARD_TIERS.md) पहा
- [ ] कमिट संदेशांमध्ये AI/bot `Co-authored-by` ट्रेलर्स नाहीत (कठोर नियम #16) — ज्यांचे काम पुन्हा वापरले आहे अशा मानवी सहकाऱ्यांना मानक `Co-authored-by: Name <email>` ट्रेलर्सद्वारे श्रेय दिले आहे

---

## रिलीझ करणे

रिलीझचे व्यवस्थापन `/generate-release` वर्कफ्लोद्वारे केले जाते. नवीन GitHub Release तयार केल्यावर, पॅकेज GitHub Actions द्वारे **स्वयंचलितपणे npm वर प्रकाशित केले जाते**.

VPS डिप्लॉयसाठी, `npm run build` ऐवजी `npm run build:release` वापरा — हे पूर्णपणे स्वच्छ
रीबिल्ड करते, बंडल `dist/` मध्ये एकत्र करते आणि `dist/BUILD_SHA` सेंटिनेल लिहिते.
त्यानंतर रिमोट `app/` डिरेक्टरीमध्ये `dist/` rsync करणारी `/deploy-vps-*-cc` कौशल्ये वापरा.

---

## मदत मिळत आहे

- **आर्किटेक्चर** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) पहा
- **API संदर्भ** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) पहा
- **सुरक्षा दस्तऐवज** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ऑप्स डॉक्स** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **मुद्दे** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
