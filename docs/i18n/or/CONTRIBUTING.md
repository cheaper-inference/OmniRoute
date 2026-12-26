# Contributing to OmniRoute (ଓଡ଼ିଆ)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

ଅବଦାନ ଦେବା ପ୍ରତି ଆପଣଙ୍କ ଆଗ୍ରହ ପାଇଁ ଧନ୍ୟବାଦ! ଆରମ୍ଭ କରିବା ପାଇଁ ଆପଣଙ୍କୁ ଯାହା ଆବଶ୍ୟକ, ଏହି ମାର୍ଗଦର୍ଶିକାରେ ସେସବୁ ଅନ୍ତର୍ଭୁକ୍ତ ଅଛି।

ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନ ପାଇଁ ଆଧିକାରିକ କାର୍ଯ୍ୟପ୍ରବାହ ନିମନ୍ତେ,
[ଅବଦାନର ସୁବର୍ଣ୍ଣ ପଥ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)ରୁ ଆରମ୍ଭ କରନ୍ତୁ। ଏହା provider, routing,
UI/UX, i18n, CLI, database, ଏବଂ build/deploy ପରିବର୍ତ୍ତନଗୁଡ଼ିକୁ ସେଗୁଡ଼ିକର କଣ୍ଟ୍ରାକ୍ଟ, କେନ୍ଦ୍ରିତ ପରୀକ୍ଷା, CI
କଭରେଜ୍, ଏବଂ ସମନ୍ୱୟ ପଦକ୍ଷେପ ସହିତ ମ୍ୟାପ୍ କରେ।

---

## ବିକାଶ ସେଟଅପ୍।

### ପ୍ରାଥମିକତା

- **Node.js** `>=22.22.2 <23`, କିମ୍ବା `>=24.0.0 <27` (ପରାମର୍ଶିତ: 24 LTS)
- **npm** 10 +

> **ନୋଡ୍ 24 ସହିତ Windows :** ସାମ୍ପ୍ରତିକ 24 LTS ପ୍ୟାଚ୍ ରିଲିଜ୍ ବ୍ୟବହାର କରନ୍ତୁ (ଅତିକମରେ 24.20.0)। `--test-force-exit` ପ୍ରକ୍ରିୟା ବନ୍ଦ କଲାବେଳେ ସଫଳ ପରୀକ୍ଷଣ ପରେ ପୂର୍ବ ପ୍ରକାଶନଗୁଡ଼ିକ ପରିତ୍ୟାଗ କରିପାରେ। ନୋଡର [Windows libuv ଫିକ୍ସ](https://github.com/nodejs/node/pull/61999) ଏହି ଚାଲିବା ସମୟ ଦୁର୍ଘଟଣାକୁ ଠିକଣା କରେ; ପରୀକ୍ଷା ଧାରଣା ଏବଂ ରନର୍ ଏକ୍ଜିଟ୍ ଚେକ୍ ସକ୍ଷମ ରଖନ୍ତୁ।

- **ଗିଟ୍**

### କ୍ଲୋନ୍ ଏବଂ ସଂସ୍ଥାପନ କରନ୍ତୁ।

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ସ୍ଥାପନ ପାଇଁ ନିଜର ନିର୍ଭରଶୀଳ ବୃକ୍ଷ ସହିତ ଏକ ଚେକଆଉଟ୍ ବ୍ୟବହାର କରନ୍ତୁ। CI ର npm ସଂସ୍କରଣ ସହିତ ମେଳ କରିବାକୁ, [config/ci/toolchain.json](../../../config/ci/toolchain.json) ରେ ପିନ୍ ବ୍ୟବହାର କରନ୍ତୁ।

`setup:dev` ଲକ୍ ହୋଇଥିବା Bun ଏକଜେକ୍ୟୁଟେବଲ୍ ପ୍ରସ୍ତୁତ କରେ, ସ୍ଥାପିତ ଦେଶୀ ଚାଲିବା ସମୟ ଯାଞ୍ଚ କରେ, `.env` ସିଙ୍କ କରେ, ଏବଂ ହସ୍କି ହୁକ୍ ସଂସ୍ଥାପନ କରେ। ସ୍ଥାନୀୟ ଭାବରେ ଏକୀକରଣ ସୁଟ୍ ଚଲାଇବା ପୂର୍ବରୁ OpenCode ଏକଜେକ୍ୟୁଟେବଲ୍ ପ୍ରସ୍ତୁତ କରନ୍ତୁ।

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### ପରିବେଶ ଭେରିଏବଲ୍।

ଟେମ୍ପଲେଟରୁ `.env` ସୃଷ୍ଟି କରିବାକୁ କିମ୍ବା ନିଖୋଜ ଏଣ୍ଟ୍ରିଗୁଡିକ ଯୋଡିବାକୁ `npm run env:sync` ଚଲାନ୍ତୁ। ଏହା ଏକ ନୂତନ ପରିବେଶ ପାଇଁ ମେସିନ୍ ID ଲୁଣ ସୃଷ୍ଟି କରେ ଏବଂ ବିଦ୍ୟମାନ ମୂଲ୍ୟଗୁଡିକ ସଂରକ୍ଷଣ କରେ। ସର୍ଭର ପ୍ରଥମ ଆରମ୍ଭରେ JWT ଏବଂ API କି ରହସ୍ୟ ପ୍ରଦାନ କରିଥାଏ।

ବିକାଶ ପାଇଁ ମୁଖ୍ୟ ଭେରିଏବଲ୍:

| ଭେରିଏବଲ୍                 | ବିକାଶ ଡିଫଲ୍ଟ।               | ବର୍ଣ୍ଣନା                                                                                          |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | ସର୍ଭର ପୋର୍ଟ।                                                                                      |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | ଫ୍ରଣ୍ଟେଣ୍ଡ ପାଇଁ ଆଧାର URL                                                                            |
| `JWT_SECRET`           | (ପ୍ରାରମ୍ଭରେ ସୃଷ୍ଟି)           | JWT ଦସ୍ତଖତ ରହସ୍ୟ।                                                                                 |
| `INITIAL_PASSWORD`     | _ (ସେଟ୍) _                | ଇଚ୍ଛାଧୀନ ପ୍ରଥମ-ବୁଟ ପାସୱାର୍ଡ; ଅନ୍ବୋର୍ଡିଂ ୱିଜାର୍ଡ ପାଇଁ ଅନ୍ସେଟ୍ ଛାଡିଦିଅନ୍ତୁ (ଲଗ୍ ଅଫ୍ ଲୁପ୍ ବ୍ୟାକ୍ରେ ଏକ ଥର ବୁଟ୍ ଷ୍ଟ୍ରାପ୍ ଟୋକେନ୍) |
| `APP_LOG_LEVEL`        | `info`                   | ଲଗ୍ ଭର୍ବୋସିଟି ସ୍ତର।                                                                                  |

### ଡ୍ୟାସବୋର୍ଡ ସେଟିଂସମୂହ।

ବ features ଶିଷ୍ଟ୍ୟଗୁଡିକ ପାଇଁ ଡ୍ୟାସବୋର୍ଡ UI ଟୋଗଲ୍ ପ୍ରଦାନ କରେ ଯାହା ପରିବେଶ ଭେରିଏବଲ୍ ମାଧ୍ୟମରେ ବିନ୍ୟାସ ହୋଇପାରିବ:

| ଅବସ୍ଥାନ ସେଟିଂ        | ଟୋଗଲ୍ କରନ୍ତୁ।         | ବର୍ଣ୍ଣନା                               |
| ------------------ | ------------------ | ------------------------------------ |
| ସେଟିଂସମୂହ → ଉନ୍ନତ।    | ତ୍ରୁଟି ନିବାରଣ ଧାରା     | ତ୍ରୁଟି ନିବାରଣ ଅନୁରୋଧ ଲଗଗୁଡ଼ିକୁ ସକ୍ରିୟ କରନ୍ତୁ (UI) |
| ସେଟିଂସମୂହ → ଜେନେରାଲ୍। | ପାର୍ଶ୍ୱ ପଟି ଦୃଶ୍ୟମାନତା। | Show/hide ପାର୍ଶ୍ୱ ପଟି ବିଭାଗଗୁଡିକ।          |

ଏହି ସେଟିଂସମୂହ ଡାଟାବେସରେ ଗଚ୍ଛିତ ଅଛି ଏବଂ ପୁନ rest ଆରମ୍ଭରେ ରହିଥାଏ, ସେଟ୍ ହେବା ସମୟରେ env var ଡିଫଲ୍ଟକୁ ନବଲିଖନ କରିଥାଏ।

### ସ୍ଥାନୀୟ ଭାବରେ ଚାଲୁଛି।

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

ସହଯୋଗୀ ବିଲ୍ଡ କେବଳ କମ୍ପାଇଲ୍-ବ valid ଧତା କାର୍ଯ୍ୟ କରିଥାଏ: ଏହା ସ୍ୱତନ୍ତ୍ର ବଣ୍ଟନକୁ ଏକତ୍ର କରେ ନାହିଁ କିମ୍ବା ଇଚ୍ଛାଧୀନ ଦେଶୀ ପ୍ୟାକେଜିଂ ସମ୍ପତ୍ତି ଗଠନ କରେ ନାହିଁ। ଯେତେବେଳେ ତୁମେ ପଠାଯାଉଥିବା ବଣ୍ଡଲକୁ ବ valid ଧ କରିବାକୁ ପଡିବ, ନିୟମିତ ଉତ୍ପାଦନ ନିର୍ମାଣ ବ୍ୟବହାର କର।

### ଆଉଟପୁଟ୍ ଲେଆଉଟ୍ ନିର୍ମାଣ କରନ୍ତୁ।

| ଡିରେକ୍ଟୋରୀ  | ବିଷୟବସ୍ତୁ                                                              | ଟ୍ରାକ୍ ହୋଇଛି। |
| --------- | ------------------------------------------------------------------- | ---------- |
| `src/`    | ପ୍ରୟୋଗ ଉତ୍ସ (TypeScript / TSX)                                        | ହଁ          |
| `.build/` | ମଧ୍ୟବର୍ତ୍ତୀ — `next build` ଆଉଟପୁଟ୍ (gitignored, `distDir = .build/next`) | ନା         |
| `dist/`   | `assembleStandalone` (gitignored) ଦ୍ୱାରା ଏକତ୍ରିତ ଶିପପେବଲ୍ ବଣ୍ଡଲ୍ —         | ନା         |

ବିଲ୍ଡ ପାଇପଲାଇନ ହେଉଛି ଗୋଟିଏ ପାସ୍:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` ଅତିରିକ୍ତ ଭାବରେ ପ୍ରଥମେ ଉଭୟ ଡିରେକ୍ଟୋରୀକୁ ସଫା କରେ ଏବଂ `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ଏକ ନିୟୋଜନ ଅଖଣ୍ଡତା ସେଣ୍ଟିନେଲ ଭାବରେ ଲେଖେ।

`npm run build:contributor` କେବଳ ବ୍ୟାକେଣ୍ଡ-ନିର୍ମାଣ ପ୍ରୋଫାଇଲ୍ ବ୍ୟବହାର କରେ। ନିର୍ମାଣ ସମୟରେ ଏହା ସାମୟିକ ଭାବରେ ଡ୍ୟାସବୋର୍ଡ UI ଫାଇଲଗୁଡ଼ିକୁ ଷ୍ଟବ୍ କରିଥାଏ, API ରୁଟ୍ ହ୍ୟାଣ୍ଡେଲର୍ଗୁଡ଼ିକୁ ରଖେ ଏବଂ ନିର୍ମାଣ ପରେ ମୂଳ ଫାଇଲଗୁଡ଼ିକୁ ପୁନ ores ସ୍ଥାପନ କରେ। ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ପାଇଁ `npm run build` ବ୍ୟବହାର କରନ୍ତୁ ଯାହା ଡ୍ୟାସବୋର୍ଡ UI ପ୍ରଭାବିତ କରେ କିମ୍ବା ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରକାଶନ ବ valid ଧତା ପାଇଁ; ଅବଦାନକାରୀ ପ୍ରୋଫାଇଲ୍ ରିଲିଜ୍ ବିଲ୍ଡ ପାଇଁ ଏକ ବଦଳ ନୁହେଁ।

> **VPS ନିୟୋଜନ ଟିପ୍ପଣୀ:** ରିମୋଟ୍ ଇମେଜ୍ ଡିରେକ୍ଟୋରୀ `/usr/lib/node_modules/omniroute/app/` ଅପରିବର୍ତ୍ତିତ। ନିୟୋଜନ କ skills ଶଳ ଏଥିରେ `dist/` ର ବିଷୟବସ୍ତୁ rsync। କେବଳ ଇନ-ରେପୋ ବିଲ୍ଡ ଆଉଟପୁଟ୍ ପଥ ଘୁଞ୍ଚିଗଲା (`app/` → `dist/`)।

ଡିଫଲ୍ଟ URLs:

- **ଡ୍ୟାସବୋର୍ଡ।** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git କାର୍ଯ୍ୟପ୍ରବାହ

> ⚠️ **କେବେବି ସିଧାସଳଖ `main`କୁ commit କରନ୍ତୁ ନାହିଁ।** ସର୍ବଦା feature branch ବ୍ୟବହାର କରନ୍ତୁ।
>
> **PR ଆଧାର:** ସକ୍ରିୟ `release/vX.Y.Z` branchକୁ target କରନ୍ତୁ (`main`କୁ ନୁହେଁ)। ପ୍ରତ୍ୟେକ branch ପାଇଁ release + ship ସମୟରେ tag ମଡେଲ୍ ବିଷୟରେ
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) ଦେଖନ୍ତୁ।

```bash
# ସକ୍ରିୟ releaseର ଶେଷ tipରୁ branch ତିଆରି କରନ୍ତୁ (ଉଦାହରଣ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ପରିବର୍ତ୍ତନ କରନ୍ତୁ ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 ସହିତ ଏକ Pull Request ଖୋଲନ୍ତୁ
```

### Branch ନାମକରଣ

| Prefix      | ଉଦ୍ଦେଶ୍ୟ                  |
| ----------- | ----------------------- |
| `feat/`     | ନୂତନ feature             |
| `fix/`      | Bug ସମାଧାନ              |
| `refactor/` | Code ପୁନର୍ଗଠନ             |
| `docs/`     | Documentation ପରିବର୍ତ୍ତନ   |
| `test/`     | Test ଯୋଗ/ସମାଧାନ         |
| `chore/`    | Tooling, CI, dependency |

### Commit ବାର୍ତ୍ତା

[Conventional Commits](https://www.conventionalcommits.org/) ଅନୁସରଣ କରନ୍ତୁ:

```
feat: provider call ପାଇଁ circuit breaker ଯୋଗ କରନ୍ତୁ
fix: JWT secret validationର edge case ସମାଧାନ କରନ୍ତୁ
docs: PII ସୁରକ୍ଷା ସହିତ SECURITY.md ଅଦ୍ୟତନ କରନ୍ତୁ
test: observability unit test ଯୋଗ କରନ୍ତୁ
refactor(db): rate limit tableଗୁଡ଼ିକୁ ଏକତ୍ର କରନ୍ତୁ
```

Scopeଗୁଡ଼ିକ (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`।

---

## ଚାଲୁଥିବା ପରୀକ୍ଷା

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

କଭରେଜ୍ ଟିପ୍ପଣୀ:

- `npm run test:coverage` `c8` ଚଳାଇବା ପୂର୍ବରୁ `coverage/` ସଫା କରେ। ଏହା ମୁଖ୍ୟ ୟୁନିଟ୍ ପରୀକ୍ଷା ସୁଟ୍ ପାଇଁ ଉତ୍ସ କଭରେଜ୍ ମାପ କରେ, `tests/**` ବାଦ ଦେଇଥାଏ ଏବଂ `open-sse/**` ଅନ୍ତର୍ଭୁକ୍ତ କରେ।
- ଏହାର `--check-coverage` ପତାକା 60% statements/lines/functions/branches. ବାଧ୍ୟତାମୂଳକ କରେ ତାହା ହେଉଛି [`AGENTS.md`](../../../AGENTS.md) ରେ ହାର୍ଡ ନିୟମ 9 ର ସମ୍ପୂର୍ଣ୍ଣ ଚଟାଣ, ଏକ ଟାଣ ଅନୁରୋଧ ସ୍ଥିର କରୁଥିବା ଦଣ୍ଡିକା ନୁହେଁ।
- ବ୍ଲକିଂ ବାର୍ ହେଉଛି କଭରେଜ୍ ରାଞ୍ଚେଟ୍: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ରେ `coverage.*` ମେଟ୍ରିକ୍, CI ଦ୍ୱାରା ବିଚାର କରାଯାଏ।** କଭରେଜ୍।** ଯାଞ୍ଚ କରନ୍ତୁ। ସେହି ଫାଇଲରୁ ସାମ୍ପ୍ରତିକ ମୂଲ୍ୟ ପ Read ଼ନ୍ତୁ, ଏକ ଡକରୁ ନୁହେଁ: ପ୍ରକାଶନ ସେମାନଙ୍କୁ `npm run quality:ratchet -- --update` ସହିତ କଡ଼ାକଡ଼ି କରେ। % ୦% ଚଟାଣ ଅତିକ୍ରମ କରୁଥିବା ଏକ ରନ୍ ତଥାପି ରାଚେଟ୍ ବିଫଳ ହୋଇପାରେ।
- ଏକ ସାଧାରଣ ବିକାଶ ଯନ୍ତ୍ରରେ ମୋନୋଲିଥିକ୍ `npm run test:coverage` ଶେଷ ହୋଇନପାରେ। ପୁରା ସୁଟ୍ ଦଶ ଗିଗାବାଇଟ୍ କଞ୍ଚା V8 କଭରେଜ୍ ଲେଖେ, ଏବଂ `c8` ରନ୍ ଶେଷରେ ଏହାକୁ ଫୋଲ୍ଡ୍ କରେ। CI ଏହାକୁ ସେପରି କରେ ନାହିଁ। ପ୍ରତ୍ୟେକ ୟୁନିଟ୍ ଶାର୍ଡ ନିଜସ୍ୱ କଭରେଜ୍କୁ ଫୋଲ୍ଡ୍ କରେ, ଏବଂ କଭରେଜ୍ କାର୍ଯ୍ୟ ଶାର୍ଡ ଫଳାଫଳକୁ ଏକ ରିପୋର୍ଟରେ ମିଶ୍ରଣ କରିଥାଏ ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), ବିଭାଗଗୁଡିକ "ୟୁନିଟ୍ କଭରେଜ୍: ପ୍ରତି ଶାର୍ଡରେ ମିଶ୍ରିତ" ଏବଂ "କଭରେଜ୍ ରେଚେଟ୍ `test-coverage` ରେ ଚାଲିଥାଏ")।
- ଫଳାଫଳ ପ read ିବାକୁ ଯାହା ଏକ ଟାଣ ଅନୁରୋଧ ସ୍ଥିର କରେ, ଏହାକୁ ଖୋଲ।** କଭରେଜ୍।** ଯାଞ୍ଚ କରନ୍ତୁ। କାର୍ଯ୍ୟ ସାରାଂଶ କଭରେଜ୍ ରିପୋର୍ଟ ଏବଂ ରାଚେଟ୍ ଫଳାଫଳ ବହନ କରେ, ଏବଂ `coverage-report` କଳାକୃତି `coverage-summary.json` ଏବଂ `coverage-report.md` ଧାରଣ କରେ। ଯେତେବେଳେ ପ୍ରତ୍ୟେକ ୟୁନିଟ୍ ଶାର୍ଡ ଦ ran ଡ଼ି ଯାଇ ପାସ୍ କଲା ସେତେବେଳେ କାର୍ଯ୍ୟ ଚାଲିଥାଏ। ଏକ ଡ୍ରାଫ୍ଟ ଟାଣ ଅନୁରୋଧ ଉପରେ, ଏକ ଟାଣ ଅନୁରୋଧରେ CI କ code ଣସି କୋଡ୍ ପରିବର୍ତ୍ତନ ନହେବା କିମ୍ବା ଏକ ଲାଲ୍ ଶାର୍ଡ ପରେ ଶ୍ରେଣୀଭୁକ୍ତ କରେ,** କଭରେଜ୍।** କ summary ଣସି ସାରାଂଶ କିମ୍ବା କଳାକୃତି ସହିତ ସ୍କିପ୍ ପରି ଦେଖାଏ। ଏକ ଅଣ-ଡ୍ରାଫ୍ଟ ଟାଣ ଅନୁରୋଧ ଉପରେ ଯାହା କୋଡ୍ ପରିବର୍ତ୍ତନ କରେ ଏବଂ ଏହି ସଂଗ୍ରହାଳୟର ଏକ ଶାଖାରୁ ଖୋଲା ଯାଇଥିଲା ,।**PR କଭରେଜ୍ ମନ୍ତବ୍ୟ।** ଚାକିରି ଏକ ମନ୍ତବ୍ୟ ଭାବରେ ରିପୋର୍ଟ ପୋଷ୍ଟ କରେ। ଯେତେବେଳେ କଭରେଜ୍ ଚାଲିଲା ନାହିଁ, ସେହି ମନ୍ତବ୍ୟରେ କଭରେଜ୍ କଳାକୃତି ଉପଲବ୍ଧ ନଥିଲା।
- ଯଦି ଏକ PR `src/`, `open-sse/`, `electron/`, କିମ୍ବା `bin/` ରେ ଉତ୍ପାଦନ ସଂକେତ ପରିବର୍ତ୍ତନ କରେ, ତେବେ ସମାନ PR ରେ ସ୍ୱୟଂଚାଳିତ ପରୀକ୍ଷଣକୁ ଯୋଡିବା କିମ୍ବା ଅଦ୍ୟତନ କରିବା ଜରୁରୀ।
- `npm run coverage:report` ସର୍ବଶେଷ କଭରେଜ୍ ରନ୍ ଠାରୁ ବିସ୍ତୃତ ଫାଇଲ୍-ଫାଇଲ୍ ରିପୋର୍ଟ ମୁଦ୍ରଣ କରେ।
- `npm run test:coverage:legacy` historical ତିହାସିକ ତୁଳନା ପାଇଁ ପୁରାତନ ମେଟ୍ରିକ୍ ସଂରକ୍ଷଣ କରେ।
- ପର୍ଯ୍ୟାୟ କଭରେଜ୍ ଉନ୍ନତି ରୋଡମ୍ୟାପ୍ ପାଇଁ `docs/ops/COVERAGE_PLAN.md` ଦେଖନ୍ତୁ।

### ଅନୁରୋଧ ଆବଶ୍ୟକତା ଟାଣନ୍ତୁ।

ଏକ PR ଖୋଲିବା ପୂର୍ବରୁ, ଆପଣ ଯାହା ପରିବର୍ତ୍ତନ କରିଛନ୍ତି ସେଥିପାଇଁ ଫୋକସ୍ ହୋଇଥିବା ଲୁପ୍ ଚଲାଇବା ପାଇଁ [ଅବଦାନ ଗୋଲଡେନ୍ ପଥ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ବ୍ୟବହାର କରନ୍ତୁ। ପୂର୍ଣ୍ଣ ୟୁନିଟ୍ ସୁଟ୍ ( CI ରେ ଶାର୍ଡେଡ୍, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ଦେଖନ୍ତୁ), Vitest, କଭରେଜ୍ ଫ୍ଲୋର୍ ଏବଂ ରାଚେଟ୍ (ଉପରେ “କଭରେଜ୍ ନୋଟ୍” ଦେଖନ୍ତୁ), ଏବଂ ଉତ୍ପାଦନ ବିଲ୍ଡ ହେଉଛି CI ର ଦାୟିତ୍ — ସେମାନଙ୍କୁ ସ୍ଥାନୀୟ ଭାବରେ ଚଳାଇବା କ signal ଣସି ସଙ୍କେତ ଯୋଗାଏ ନାହିଁ ଯେ PR ଯାଞ୍ଚ ଆପଣଙ୍କୁ ପ୍ରଦାନ କରିବ ନାହିଁ, ଏବଂ ଛୋଟ ଯନ୍ତ୍ରରେ ଏହା ହୋଷ୍ଟ (#8084) କୁ ପରିପୂର୍ଣ୍ଣ କରିପାରିବ:

- ପରୀକ୍ଷା ଫାଇଲଗୁଡିକ ଚଲାନ୍ତୁ ଯାହା ଆପଣଙ୍କର ପରିବର୍ତ୍ତନକୁ ଆବୃତ କରେ: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` ଚଲାନ୍ତୁ।
- ଯେତେବେଳେ ଉତ୍ପାଦନ କୋଡ୍ ପରିବର୍ତ୍ତନ ହୁଏ ସେହି ସମାନ PR ରେ ସ୍ୱୟଂଚାଳିତ ପରୀକ୍ଷଣ ଅନ୍ତର୍ଭୂକ୍ତ କରନ୍ତୁ କିମ୍ବା ଅଦ୍ୟତନ କରନ୍ତୁ।
- `node:test` ଫାଇଲଗୁଡ଼ିକରେ, ପ୍ରତ୍ୟେକ `test()` / `describe()` ପୂର୍ବରୁ ପ୍ରତ୍ୟେକ ଶୀର୍ଷ ସ୍ତରୀୟ `await` (ଯେପରିକି `await import(...)`) ରଖନ୍ତୁ: `--test-force-exit` ଅଧୀନରେ, ପରୀକ୍ଷଣ ପରେ ଏହା ଚୁପଚାପ୍ ଚାଲିବ ନାହିଁ (#18045; `npm run check:test-tla-order` ଦ୍ୱାରା ବାଧ୍ୟତାମୂଳକ)।
- ଉତ୍ପାଦନ କୋଡ୍ ପରିବର୍ତ୍ତନ ହେଲେ PR ବର୍ଣ୍ଣନାରେ ପରିବର୍ତ୍ତିତ କିମ୍ବା ଯୋଡା ଯାଇଥିବା ପରୀକ୍ଷା ଫାଇଲଗୁଡ଼ିକୁ ଅନ୍ତର୍ଭୂକ୍ତ କରନ୍ତୁ।
- PR ରେ SonarQube ଫଳାଫଳ ଯାଞ୍ଚ କରନ୍ତୁ ଯେତେବେଳେ CI ରେ ପ୍ରକଳ୍ପ ରହସ୍ୟ ବିନ୍ୟାସିତ ହୁଏ।

ସାମ୍ପ୍ରତିକ ପରୀକ୍ଷା ସ୍ଥିତି:** 122 ୟୁନିଟ୍ ପରୀକ୍ଷା ଫାଇଲ୍।** ଆବରଣ:

- ପ୍ରଦାନକାରୀ ଅନୁବାଦକ ଏବଂ ଫର୍ମାଟ୍ ରୂପାନ୍ତର।
- ହାର ସୀମିତତା, ସର୍କିଟ ବ୍ରେକର, ଏବଂ ସ୍ଥିରତା।
- ସେମାଣ୍ଟିକ୍ କ୍ୟାଚ୍, ଅପାରଗତା, ପ୍ରଗତି ଟ୍ରାକିଂ।
- ଡାଟାବେସ୍ ଅପରେସନ୍ ଏବଂ ସ୍କିମା (21 DB ମଡ୍ୟୁଲ୍)
- OAuth ପ୍ରବାହ ଏବଂ ପ୍ରାମାଣିକିକରଣ।
- API ଶେଷ ପଏଣ୍ଟ ବ ation ଧତା (Zod v4)
- MCP ସର୍ଭର ଉପକରଣ ଏବଂ ପରିସର କାର୍ଯ୍ୟକାରିତା।
- ସ୍ମୃତି ଏବଂ ଦକ୍ଷତା ପ୍ରଣାଳୀ।

---

## କୋଡ୍ ଶୈଳୀ

- **ESLint** — କମିଟ୍ କରିବା ପୂର୍ବରୁ `npm run lint` ଚଲାନ୍ତୁ
- **Prettier** — କମିଟ୍ ସମୟରେ `lint-staged` ମାଧ୍ୟମରେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଫର୍ମାଟ୍ ହୁଏ (2ଟି ସ୍ପେସ୍, ସେମିକୋଲନ୍, ଡବଲ୍ କୋଟ୍, 100 ଅକ୍ଷର ପ୍ରସ୍ଥ, es5 ଟ୍ରେଲିଂ କମା)
- **TypeScript** — ସମସ୍ତ `src/` କୋଡ୍ `.ts`/`.tsx` ବ୍ୟବହାର କରେ; `open-sse/` `.ts`/`.js` ବ୍ୟବହାର କରେ; TSDoc (`@param`, `@returns`, `@throws`) ସହିତ ଡକ୍ୟୁମେଣ୍ଟ୍ କରନ୍ତୁ
- **`eval()` ନାହିଁ** — ESLint `no-eval`, `no-implied-eval`, `no-new-func`କୁ ବାଧ୍ୟତାମୂଳକ କରେ
- **Zod ବୈଧତା ଯାଞ୍ଚ** — ସମସ୍ତ API ଇନପୁଟ୍ ବୈଧତା ଯାଞ୍ଚ ପାଇଁ Zod v4 ସ୍କିମା ବ୍ୟବହାର କରନ୍ତୁ
- **ନାମକରଣ**: ଫାଇଲ୍ = camelCase/kebab-case, କମ୍ପୋନେଣ୍ଟ୍ = PascalCase, କନଷ୍ଟାଣ୍ଟ୍ = UPPER_SNAKE

### ତ୍ରୁଟି ପରିଚାଳନା / ଖାଲି catch ବ୍ଲକ୍

କୌଣସି `catch`କୁ ବ୍ୟାଖ୍ୟା ବିନା କେବେ ମଧ୍ୟ ଛାଡ଼ନ୍ତୁ ନାହିଁ। ଏହାକୁ ଦୁଇଟି ଶ୍ରେଣୀ ମଧ୍ୟରୁ ଗୋଟିଏରେ ବର୍ଗୀକୃତ କରନ୍ତୁ (ଏହା
"SSE ଷ୍ଟ୍ରିମ୍ରେ କେବେ ମଧ୍ୟ ନିରବରେ ତ୍ରୁଟିଗୁଡ଼ିକୁ ଅଣଦେଖା କରନ୍ତୁ ନାହିଁ" କଠୋର ନିୟମକୁ କାର୍ଯ୍ୟକାରୀ କରେ):

- **ଉଦ୍ଦେଶ୍ୟମୂଳକ (ଆମର ନିଜସ୍ୱ ସର୍ବୋତ୍ତମ-ପ୍ରୟାସ କ୍ଲିନଅପ୍/ଟେଲିମେଟ୍ରି)** — ଏଠାରେ ବିଫଳତା ଆଶାକରାଯାଏ ଏବଂ
  କ୍ଷତିହୀନ; ଗୋଟିଏ ଧାଡ଼ିରେ କାରଣ ସୂଚକ କମେଣ୍ଟ୍ ଯୋଡ଼ନ୍ତୁ, କୌଣସି ଲଗିଂ କରନ୍ତୁ ନାହିଁ (ପ୍ରତ୍ୟେକ ଅନୁରୋଧରେ ଲଗିଂ କରିବାରୁ ସୃଷ୍ଟି ହେଉଥିବା
  ଅନାବଶ୍ୟକ କୋଳାହଳକୁ ଏହି ପ୍ରଥା ଏଡ଼ାଇଥାଏ)।

  ```ts
  } catch {} // କ୍ଲାଏଣ୍ଟ୍ ସଂଯୋଗ ବିଚ୍ଛିନ୍ନ ହେବା ପରେ ପୂର୍ବରୁ ବନ୍ଦ ଥିବା କଣ୍ଟ୍ରୋଲର୍କୁ ବନ୍ଦ କରିବା ଆଶାକରାଯାଏ
  ```

- **ଲଗ୍ କରିବା ଉଚିତ (ବାହ୍ୟ/କଲର୍-ଯୋଗାଇଥିବା କୋଡ୍, କିମ୍ବା ଅଣଦେଖା କରିବା ଦ୍ୱାରା ନିୟନ୍ତ୍ରଣ ପ୍ରବାହ ପରିବର୍ତ୍ତିତ ହେଲେ)** — `catch`କୁ ରଖନ୍ତୁ
  (ଏହାକୁ କେବେ ମଧ୍ୟ ଷ୍ଟ୍ରିମ୍କୁ ଭଙ୍ଗ କରିବାକୁ ଦିଅନ୍ତୁ ନାହିଁ), କିନ୍ତୁ ଏକ ପ୍ରସଙ୍ଗଯୁକ୍ତ `console.debug`/`warn` ନିର୍ଗତ କରନ୍ତୁ, ଯାହାଦ୍ୱାରା
  ବିଫଳତା ଚିହ୍ନଟ କରାଯାଇପାରିବ।

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure କଲ୍ବ୍ୟାକ୍ ତ୍ରୁଟି:", e);
  }
  ```

ପ୍ରୟୋଗ ହୋଇଥିବା ଉଦାହରଣଗୁଡ଼ିକ ପାଇଁ `open-sse/utils/stream.ts` ଏବଂ `open-sse/utils/streamHandler.ts` ଦେଖନ୍ତୁ।

---

## ପ୍ରକଳ୍ପ ଗଠନ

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

## ଏକ ନୂତନ ପ୍ରଦାତା ଯୋଡ଼ିବା

### ପଦକ୍ଷେପ 1: ପ୍ରଦାତା ସ୍ଥିରାଙ୍କଗୁଡ଼ିକ ପଞ୍ଜୀକରଣ କରନ୍ତୁ

`src/shared/constants/providers.ts`ରେ ଯୋଡ଼ନ୍ତୁ — ମଡ୍ୟୁଲ୍ ଲୋଡ୍ ସମୟରେ Zod ଦ୍ୱାରା ବୈଧତା ଯାଞ୍ଚ କରାଯାଏ।

### ପଦକ୍ଷେପ 2: ଏକ୍ସିକ୍ୟୁଟର୍ ଯୋଡ଼ନ୍ତୁ (ଯଦି କଷ୍ଟମ୍ ଲଜିକ୍ ଆବଶ୍ୟକ)

ମୂଳ ଏକ୍ସିକ୍ୟୁଟର୍କୁ ବିସ୍ତାର କରି `open-sse/executors/your-provider.ts`ରେ ଏକ୍ସିକ୍ୟୁଟର୍ ତିଆରି କରନ୍ତୁ।

### ପଦକ୍ଷେପ 3: ଅନୁବାଦକ ଯୋଡ଼ନ୍ତୁ (ଯଦି ଫର୍ମାଟ୍ OpenAI ନୁହେଁ)

`open-sse/translator/`ରେ ଅନୁରୋଧ/ପ୍ରତିକ୍ରିୟା ଅନୁବାଦକ ତିଆରି କରନ୍ତୁ।

### ପଦକ୍ଷେପ 4: OAuth କନ୍ଫିଗ୍ ଯୋଡ଼ନ୍ତୁ (ଯଦି OAuth-ଆଧାରିତ)

`src/lib/oauth/constants/oauth.ts`ରେ OAuth ପରିଚୟପତ୍ର ଏବଂ `src/lib/oauth/services/`ରେ ସେବା ଯୋଡ଼ନ୍ତୁ।

ଯଦି ଅପ୍ଷ୍ଟ୍ରିମ୍ ପ୍ରଦାତା ନିଜର ସାର୍ବଜନୀନ CLI / ବ୍ରାଉଜର୍ ବଣ୍ଡଲ୍ ଭିତରେ ଏକ ସାର୍ବଜନୀନ OAuth client_id/ଗୁପ୍ତ ତଥ୍ୟ କିମ୍ବା Firebase Web API କୀ ବିତରଣ କରେ, ତେବେ ଏହାକୁ ଏକ ଷ୍ଟ୍ରିଙ୍ଗ୍ ଲିଟେରାଲ୍ ଭାବେ ଏମ୍ବେଡ୍ **କରନ୍ତୁ ନାହିଁ**। `open-sse/utils/publicCreds.ts`ରୁ `resolvePublicCred()` ବ୍ୟବହାର କରନ୍ତୁ ଏବଂ `EMBEDDED_DEFAULTS`ରେ ଏକ ମାସ୍କ୍ କରାଯାଇଥିବା ବାଇଟ୍ ଏଣ୍ଟ୍ରି ଯୋଡ଼ନ୍ତୁ। ସମ୍ପୂର୍ଣ୍ଣ ବାଧ୍ୟତାମୂଳକ କାର୍ଯ୍ୟପ୍ରବାହ [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)ରେ ଲିପିବଦ୍ଧ ହୋଇଛି।

ହ୍ୟାଣ୍ଡଲର୍/ଏକ୍ସିକ୍ୟୁଟର୍ଗୁଡ଼ିକ ଭିତରେ, କ୍ଲାଏଣ୍ଟ୍କୁ ପହଞ୍ଚୁଥିବା ତ୍ରୁଟି ସନ୍ଦେଶଗୁଡ଼ିକ `open-sse/utils/error.ts`ର `buildErrorBody()` / `sanitizeErrorMessage()` ମାଧ୍ୟମରେ ଯିବା ଆବଶ୍ୟକ — କୌଣସି Response ବଡିରେ କଞ୍ଚା `err.stack` କିମ୍ବା `err.message` କେବେବି ରଖନ୍ତୁ ନାହିଁ। [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ଦେଖନ୍ତୁ।

### ପଦକ୍ଷେପ 5: ମଡେଲ୍ଗୁଡ଼ିକ ପଞ୍ଜୀକରଣ କରନ୍ତୁ

`open-sse/config/providerRegistry.ts`ରେ ମଡେଲ୍ ସଂଜ୍ଞାଗୁଡ଼ିକ ଯୋଡ଼ନ୍ତୁ।

### ପଦକ୍ଷେପ 6: ପରୀକ୍ଷାଗୁଡ଼ିକ ଯୋଡ଼ନ୍ତୁ

ଅତି କମ୍ରେ ନିମ୍ନଲିଖିତ ବିଷୟଗୁଡ଼ିକୁ ଅନ୍ତର୍ଭୁକ୍ତ କରି `tests/unit/`ରେ ୟୁନିଟ୍ ପରୀକ୍ଷା ଲେଖନ୍ତୁ:

- ପ୍ରଦାତା ପଞ୍ଜୀକରଣ
- ଅନୁରୋଧ/ପ୍ରତିକ୍ରିୟା ଅନୁବାଦ
- ତ୍ରୁଟି ପରିଚାଳନା

---

## 10 ମିନିଟରେ ଏକ ମାଗଣା ଯୋଜନା ଠିକ୍ କରନ୍ତୁ।

1. ପ୍ରଦାନକାରୀଙ୍କ ଅଫିସିଆଲ୍ ପୃଷ୍ଠା ଖୋଲନ୍ତୁ। ବାକ୍ୟ କିମ୍ବା JSON ଫିଲ୍ଡ କପି କରନ୍ତୁ ଯାହା ପରିବର୍ତ୍ତନ ଦେଖାଏ।
2. `open-sse/config/freeModelCatalog.data.ts` ରେ ଧାଡି ଖୋଜ। ଆବଶ୍ୟକ ଅନୁଯାୟୀ `monthlyTokens`, `freeType`, କିମ୍ବା IDs କୁ ଅଦ୍ୟତନ କରନ୍ତୁ। `// evidence:` ମନ୍ତବ୍ୟ, URL, ତାରିଖ, ଏବଂ ଉଦ୍ଧୃତି ସହିତ ଅଦ୍ୟତନ କରନ୍ତୁ। ଆପଣ ଉତ୍ସ ଯାଞ୍ଚ କରିଥିବା ତାରିଖକୁ `FREE_CATALOG_CURATED_AT` ସେଟ୍ କରନ୍ତୁ।
3. ଏକ ଧାଡି ପାଇଁ ଯାହାକି ଏପର୍ଯ୍ୟନ୍ତ ମାଗଣା ପ୍ରବେଶ ପ୍ରଦାନ କରେ, ଅପଡେଟ୍ ପ୍ରଦାନକାରୀ ଏବଂ ମଡେଲ୍ IDs ଏବଂ ଅଫିସିଆଲ୍ ଉତ୍ସ URL ସହିତ ହେଲପର୍ ଚଲାନ୍ତୁ।

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   ସେହି ଧାଡି ପାଇଁ ଯେକ entry ଣସି ଏଣ୍ଟ୍ରି ବଦଳାଇ `config/quality/free-catalog-evidence.json` ରେ `evidence` ଆରେ JSON ଯୋଡନ୍ତୁ। ଅନୁରୋଧ ହେଲେ ପ୍ରତ୍ୟେକ `TODO` ଉତ୍ସ ଉଦ୍ଧୃତି, ଏକ ସାରାଂଶ, ସୀମାବଦ୍ଧତା, ଏବଂ ଆପଣଙ୍କର ନାମ କିମ୍ବା GitHub ହ୍ୟାଣ୍ଡେଲ ସହିତ ପୁରଣ କରନ୍ତୁ। ଉପସ୍ଥିତ ଥିଲେ `debt` ରୁ ଧାଡିର ପୁରୁଣା ଚାବିକୁ ବାହାର କରନ୍ତୁ। ମଡେଲ୍ IDs ପାଇଁ ଷ୍ଟଲ୍ ରେକର୍ଡଗୁଡିକ ଅପସାରଣ କରନ୍ତୁ ଯାହା ଅପସାରିତ ହୋଇଛି, ନାମ ପରିବର୍ତ୍ତନ କରାଯାଇଛି, କିମ୍ବା ଚିହ୍ନିତ `discontinued`।

4. ସମାନ PR ରେ, `scripts/quality/catalog-drift/manifest.json` ରେ ପ୍ରଦାନକାରୀଙ୍କ ଅନୁସନ୍ଧାନକୁ ଅଦ୍ୟତନ କରନ୍ତୁ। ପ୍ରଯୁଜ୍ୟ ଭାବରେ ଆଶାକରାଯାଇଥିବା ବାକ୍ୟାଂଶ କିମ୍ବା JSON ଧାରଣା, `excerpt.sha256_16`, ଏବଂ `backs` କୁ ଅଦ୍ୟତନ କରନ୍ତୁ। ଯଦି ପ୍ରଦାନକାରୀଙ୍କର କିଛି ନାହିଁ ତେବେ ଏକ ଅନୁସନ୍ଧାନ ଯୋଡନ୍ତୁ। ଏକ ସାର୍ବଜନୀନ GET କୁ ଏକ ପୃଷ୍ଠାରେ କିମ୍ବା ପ୍ରଦାନକାରୀଙ୍କ ନିଜ ଡୋମେନରେ API ବ୍ୟବହାର କରନ୍ତୁ। ଯଦି ଆଜିର ଉତ୍ସ କାଟାଲଗ୍ କୁ ବିରୋଧ କରେ ଏବଂ ଫିକ୍ସକୁ ଅପେକ୍ଷା କରିବାକୁ ପଡେ, ଏହାକୁ ଲୁଚାଇବା ପାଇଁ `backs` ପରିବର୍ତ୍ତନ କରନ୍ତୁ ନାହିଁ। ଇସୁ ଏବଂ PR ବର୍ଣ୍ଣନାରେ ଏହା କୁହ। ଯଦି କ issue ଣସି ଇସୁ ସମାପ୍ତ ହେବା ପରେ ଅନୁସନ୍ଧାନ ସମାନ ପରିବର୍ତ୍ତନ ଚିହ୍ନଟ କରେ, ତେବେ ଡିଟେକ୍ଟର ମନ୍ତବ୍ୟ ଦେଇଛନ୍ତି ଯେ ଅନୁସନ୍ଧାନଟି ପୁରୁଣା ବେସଲାଇନ ଦେଖୁଛି।
5. ଉଭୟ ଚେକ୍ ଚଲାନ୍ତୁ।

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR ଖୋଲ ଏବଂ ଏହାର ବର୍ଣ୍ଣନାରେ `Closes #<issue>` ଯୋଗ କର।

[ଏକ ମାଗଣା ଯୋଜନାରେ ପରିବର୍ତ୍ତନ ରିପୋର୍ଟ କରନ୍ତୁ](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml)। ଯେତେବେଳେ ଇସୁ ଲେଖା ସକ୍ଷମ ହୁଏ, ଦ daily ନିକ ଡିଟେକ୍ଟର `catalog-drift` ଇସୁ ଖୋଲିଥାଏ ଯାହାକୁ କେହି ଉଠାଇ ପାରିବେ।

---

## ପୁଲ୍ ରିକ୍ୱେଷ୍ଟ ଯାଞ୍ଚତାଲିକା

- [ ] ପରୀକ୍ଷଣଗୁଡ଼ିକ ସଫଳ ହୋଇଛି (`npm test`)
- [ ] ଲିଣ୍ଟିଂ ସଫଳ ହୋଇଛି (`npm run lint`)
- [ ] ବିଲ୍ଡ ସଫଳ ହୋଇଛି (`npm run build`)
- [ ] ନୂତନ ସାର୍ବଜନୀନ ଫଙ୍କସନ୍ ଏବଂ ଇଣ୍ଟରଫେସ୍ଗୁଡ଼ିକ ପାଇଁ TypeScript ଟାଇପ୍ ଯୋଡ଼ାଯାଇଛି
- [ ] କୌଣସି ହାର୍ଡକୋଡ୍ କରାଯାଇଥିବା ସିକ୍ରେଟ୍ କିମ୍ବା ଫଲ୍ବ୍ୟାକ୍ ମୂଲ୍ୟ ନାହିଁ
- [ ] ସାର୍ବଜନୀନ ଅପ୍ଷ୍ଟ୍ରିମ୍ କ୍ରେଡେନ୍ସିଆଲ୍ଗୁଡ଼ିକୁ `resolvePublicCred()` ମାଧ୍ୟମରେ ଏମ୍ବେଡ୍ କରାଯାଇଛି ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ଦେଖନ୍ତୁ), କେବେବି ଲିଟେରାଲ୍ ଭାବରେ ନୁହେଁ
- [ ] ତ୍ରୁଟି ପ୍ରତିକ୍ରିୟାଗୁଡ଼ିକ `buildErrorBody()` / `sanitizeErrorMessage()` ମାଧ୍ୟମରେ ରୁଟ୍ ହୋଇଛି — ପ୍ରତିକ୍ରିୟା ବଡିରେ କୌଣସି ଅପରିବର୍ତ୍ତିତ ଷ୍ଟାକ୍ ଟ୍ରେସ୍ ନାହିଁ ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ଦେଖନ୍ତୁ)
- [ ] ସେଲ୍ କମାଣ୍ଡଗୁଡ଼ିକ (`exec` / `spawn`) ଷ୍ଟ୍ରିଙ୍ଗ୍ ଇଣ୍ଟରପୋଲେସନ୍ ମାଧ୍ୟମରେ ନୁହେଁ, `env` ମାଧ୍ୟମରେ ରନ୍ଟାଇମ୍ ମୂଲ୍ୟ ପାସ୍ କରନ୍ତି
- [ ] ସମସ୍ତ ଇନ୍ପୁଟ୍କୁ Zod ସ୍କିମା ସହିତ ବୈଧୀକରଣ କରାଯାଇଛି
- [ ] ବ୍ୟବହାରକାରୀଙ୍କୁ ପ୍ରଭାବିତ କରୁଥିବା ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ପାଇଁ `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` ଅଧୀନରେ ଚେଞ୍ଜଲଗ୍ **ଫ୍ରାଗ୍ମେଣ୍ଟ୍** ଯୋଡ଼ାଯାଇଛି ([`changelog.d/README.md`](../../../changelog.d/README.md) ଦେଖନ୍ତୁ) — `CHANGELOG.md`କୁ ସିଧାସଳଖ ସମ୍ପାଦନା କରନ୍ତୁ **ନାହିଁ**; ରିଲିଜ୍ ସମୟରେ ଫ୍ରାଗ୍ମେଣ୍ଟ୍ଗୁଡ଼ିକୁ ଏକତ୍ର କରାଯାଏ ଏବଂ PRଗୁଡ଼ିକ ମଧ୍ୟରେ କେବେବି ଦ୍ୱନ୍ଦ୍ୱ ସୃଷ୍ଟି ହୁଏ ନାହିଁ
- [ ] ଡକ୍ୟୁମେଣ୍ଟେସନ୍ ଅପଡେଟ୍ କରାଯାଇଛି (ଯଦି ପ୍ରଯୁଜ୍ୟ)
- [ ] କୌଣସି ନୂତନ CodeQL / Secret-Scanning ସତର୍କତା ଖୋଲାଯାଇନାହିଁ, କିମ୍ବା ପ୍ରତ୍ୟେକଟିକୁ ସମ୍ପର୍କିତ `docs/security/` ଡକ୍ୟୁମେଣ୍ଟ୍ ଉଲ୍ଲେଖ କରୁଥିବା ବୈଷୟିକ ଯଥାର୍ଥତା ସହିତ ଖାରଜ କରାଯାଇଛି
- [ ] ଚାଇଲ୍ଡ ପ୍ରୋସେସ୍ ସ୍ପନ୍ କରୁଥିବା ରୁଟ୍ଗୁଡ଼ିକ (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts`ରେ `isLocalOnlyPath()` ଭାବରେ ବର୍ଗୀକୃତ ହୋଇଛି — [କଠୋର ନିୟମ #15](docs/security/ROUTE_GUARD_TIERS.md) ଦେଖନ୍ତୁ
- [ ] କମିଟ୍ ବାର୍ତ୍ତାଗୁଡ଼ିକରେ କୌଣସି AI/ବଟ୍ `Co-authored-by` ଟ୍ରେଲର୍ ନାହିଁ (କଠୋର ନିୟମ #16) — ଯେଉଁ ମାନବ ସହଯୋଗୀଙ୍କ କାର୍ଯ୍ୟ ପୁନଃବ୍ୟବହୃତ ହୋଇଛି, ସେମାନଙ୍କୁ ମାନକ `Co-authored-by: Name <email>` ଟ୍ରେଲର୍ ସହିତ ଶ୍ରେୟ ଦିଆଯାଇଛି

---

## ରିଲିଜ୍ କରିବା

ରିଲିଜ୍ଗୁଡ଼ିକ `/generate-release` ୱର୍କଫ୍ଲୋ ମାଧ୍ୟମରେ ପରିଚାଳିତ ହୁଏ। ଏକ ନୂତନ GitHub Release ସୃଷ୍ଟି ହେଲେ, ପ୍ୟାକେଜ୍ଟି GitHub Actions ମାଧ୍ୟମରେ **ସ୍ୱୟଂଚାଳିତ ଭାବେ npm ରେ ପ୍ରକାଶିତ ହୁଏ**।

VPS ଡିପ୍ଲୟମେଣ୍ଟ ପାଇଁ, `npm run build` ପରିବର୍ତ୍ତେ `npm run build:release` ବ୍ୟବହାର କରନ୍ତୁ — ଏହା ଏକ ସ୍ୱଚ୍ଛ
ପୁନଃବିଲ୍ଡ କରେ, ବଣ୍ଡଲ୍କୁ `dist/` ମଧ୍ୟରେ ଏକତ୍ର କରେ ଏବଂ `dist/BUILD_SHA` ସେଣ୍ଟିନେଲ୍ ଲେଖେ।
ତା’ପରେ `/deploy-vps-*-cc` ସ୍କିଲ୍ଗୁଡ଼ିକ ବ୍ୟବହାର କରନ୍ତୁ, ଯେଉଁଗୁଡ଼ିକ `dist/`କୁ ରିମୋଟ୍ `app/` ଡିରେକ୍ଟୋରୀ ସହିତ rsync କରେ।

---

## ସହାୟତା ପାଇବା

- **ସ୍ଥାପତ୍ୟ** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) ଦେଖନ୍ତୁ।
- **API ସନ୍ଦର୍ଭ** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) ଦେଖନ୍ତୁ।
- **ସୁରକ୍ଷା ଡକସ୍** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ଓପ୍ସ ଡକସ୍।** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **ସମସ୍ୟାଗୁଡିକ** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
