# Contributing to OmniRoute (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## উন্নয়ন সেটআপ

### পূর্বশর্ত

- **Node.js** `>=22.22.2 <23`, বা `>=24.0.0 <27` (প্রস্তাবিত: 24 LTS)
- **npm** 10 +

> **নোড 24 সহ Windows :** বর্তমান 24 LTS প্যাচ রিলিজ ব্যবহার করুন (অন্তত 24.20.0)। `--test-force-exit` প্রক্রিয়াটি বন্ধ করে দিলে পূর্ববর্তী রিলিজগুলি সফল পরীক্ষার পরে বাতিল হতে পারে। নোডের [Windows libuv ফিক্স](https://github.com/nodejs/node/pull/61999) অ্যাড্রেস এই রানটাইম ক্র্যাশ; পরীক্ষার দাবি এবং রানার প্রস্থান চেক সক্রিয় রাখুন।

- **গিট**

### ক্লোন এবং ইনস্টল করুন

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ইনস্টলেশনের জন্য নিজস্ব নির্ভরতা গাছের সাথে একটি চেকআউট ব্যবহার করুন। CI এর npm সংস্করণের সাথে মেলাতে, [config/ci/toolchain.json](../../../config/ci/toolchain.json) এ পিন ব্যবহার করুন।

`setup:dev` লক করা Bun এক্সিকিউটেবল প্রস্তুত করে, ইনস্টল করা নেটিভ রানটাইম যাচাই করে, `.env` সিঙ্ক করে এবং হাস্কি হুক ইনস্টল করে। স্থানীয়ভাবে ইন্টিগ্রেশন স্যুট চালানোর আগে OpenCode এক্সিকিউটেবল প্রস্তুত করুন।

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### এনভায়রনমেন্ট ভেরিয়েবল

টেমপ্লেট থেকে `.env` তৈরি করতে বা অনুপস্থিত এন্ট্রি যোগ করতে `npm run env:sync` চালান। এটি একটি নতুন পরিবেশের জন্য মেশিন ID লবণ তৈরি করে এবং বিদ্যমান মান সংরক্ষণ করে। সার্ভার প্রথম শুরুতে JWT এবং API মূল গোপনীয়তার বিধান করে।

উন্নয়নের জন্য মূল পরিবর্তনশীল:

| পরিবর্তনশীল             | ডেভেলপমেন্ট ডিফল্ট         | বর্ণনা                                                                                                    |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | সার্ভার পোর্ট                                                                                              |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | ফ্রন্টএন্ডের জন্য বেস URL                                                                                    |
| `JWT_SECRET`           | (স্টার্টআপে তৈরি)          | JWT স্বাক্ষর গোপন                                                                                          |
| `INITIAL_PASSWORD`     | _(আনসেট)_                | ঐচ্ছিক প্রথম বুট পাসওয়ার্ড; অনবোর্ডিং উইজার্ডের জন্য সেট না করে ছেড়ে দিন (লগ অফ-লুপব্যাকে এককালীন বুটস্ট্র্যাপ টোকেন) |
| `APP_LOG_LEVEL`        | `info`                   | verbosity স্তর লগ                                                                                         |

### ড্যাশবোর্ড সেটিংস

ড্যাশবোর্ড এমন বৈশিষ্ট্যগুলির জন্য UI টগল প্রদান করে যা পরিবেশ ভেরিয়েবলের মাধ্যমেও কনফিগার করা যেতে পারে:

| অবস্থান নির্ধারণ  | টগল              | বর্ণনা                         |
| --------------- | ---------------- | ----------------------------- |
| সেটিংস → উন্নত   | ডিবাগ মোড        | ডিবাগ অনুরোধ লগ সক্রিয় করুন (UI) |
| সেটিংস → সাধারণ | সাইডবার দৃশ্যমানতা | Show/hide সাইডবার বিভাগ       |

এই সেটিংস ডাটাবেসে সংরক্ষণ করা হয় এবং পুনরায় আরম্ভ জুড়ে চলতে থাকে, সেট করার সময় env var ডিফল্ট ওভাররাইড করে।

### স্থানীয়ভাবে চলছে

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

অবদানকারী বিল্ড শুধুমাত্র-সংকলন বৈধতা সম্পাদন করে: এটি স্বতন্ত্র বিতরণকে একত্রিত করে না বা ঐচ্ছিক নেটিভ প্যাকেজিং সম্পদ তৈরি করে না। যখন আপনাকে শিপযোগ্য বান্ডেলটি যাচাই করতে হবে তখন নিয়মিত উত্পাদন বিল্ড ব্যবহার করুন।

### আউটপুট লেআউট তৈরি করুন

| ডিরেক্টরি  | বিষয়বস্তু                                                          | ট্র্যাক করা হয়েছে |
| --------- | ---------------------------------------------------------------- | --------------- |
| `src/`    | আবেদনের উৎস (TypeScript / TSX)                                   | হ্যাঁ             |
| `.build/` | মধ্যবর্তী — `next build` আউটপুট (gitigned, `distDir = .build/next`) | না              |
| `dist/`   | শিপযোগ্য বান্ডিল — `assembleStandalone` দ্বারা একত্রিত (gitigned)    | না              |

বিল্ড পাইপলাইন একটি একক পাস:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` অতিরিক্তভাবে উভয় ডিরেক্টরিই প্রথমে পরিষ্কার করে এবং `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) একটি অখণ্ডতা সেন্টিনেল স্থাপন করে।

`npm run build:contributor` ব্যাকএন্ড-শুধু বিল্ড প্রোফাইল ব্যবহার করে। এটি নির্মাণের সময় অস্থায়ীভাবে ড্যাশবোর্ড UI ফাইলগুলিকে স্টাব করে, API রুট হ্যান্ডলারদের রাখে এবং নির্মাণের পরে মূল ফাইলগুলি পুনরুদ্ধার করে। ড্যাশবোর্ড UI প্রভাবিত করে এমন পরিবর্তনের জন্য বা সম্পূর্ণ রিলিজ বৈধতার জন্য `npm run build` ব্যবহার করুন; অবদানকারী প্রোফাইলটি রিলিজ বিল্ডের প্রতিস্থাপন নয়।

> **VPS স্থাপন নোট:** রিমোট ইমেজ ডিরেক্টরি `/usr/lib/node_modules/omniroute/app/` অপরিবর্তিত। স্থাপনের দক্ষতা এটিতে `dist/` এর বিষয়বস্তুগুলিকে rsync করে। শুধুমাত্র ইন-রেপো বিল্ড আউটপুট পাথ সরানো হয়েছে (`app/` → `dist/`)।

ডিফল্ট URLs:

- **ড্যাশবোর্ড** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git কর্মপ্রবাহ

> ⚠️ **কখনোই সরাসরি `main`-এ commit করবেন না।** সবসময় feature branch ব্যবহার করুন।
>
> **PR base:** সক্রিয় `release/vX.Y.Z` branch-কে target করুন (`main`-কে নয়)। প্রতি-branch-এ-release + ship-এর-সময়-tag মডেল সম্পর্কে জানতে
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) দেখুন।

```bash
# সক্রিয় release tip থেকে branch তৈরি করুন (উদাহরণ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... পরিবর্তন করুন ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 দিয়ে একটি Pull Request খুলুন
```

### Branch-এর নামকরণ

| Prefix      | উদ্দেশ্য                  |
| ----------- | ----------------------- |
| `feat/`     | নতুন feature             |
| `fix/`      | bug fix                 |
| `refactor/` | code পুনর্গঠন             |
| `docs/`     | documentation পরিবর্তন   |
| `test/`     | test সংযোজন/fix         |
| `chore/`    | tooling, CI, dependency |

### Commit message

[Conventional Commits](https://www.conventionalcommits.org/) অনুসরণ করুন:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scope (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## চলমান টেস্ট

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

কভারেজ নোট:

- `npm run test:coverage` `c8` চালানোর আগে `coverage/` পরিষ্কার করে। এটি মূল ইউনিট টেস্ট স্যুটের জন্য উৎস কভারেজ পরিমাপ করে, `tests/**` বাদ দেয় এবং `open-sse/**` অন্তর্ভুক্ত করে।
- এর `--check-coverage` ফ্ল্যাগগুলি 60% statements/lines/functions/branches. প্রয়োগ করে এটি [`AGENTS.md`](../../../AGENTS.md) এ হার্ড রুল 9-এর পরম তল, বার নয় যা একটি টান অনুরোধের সিদ্ধান্ত নেয়।
- ব্লকিং বার হল কভারেজ র্যাচেট: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) এ `coverage.*` মেট্রিক্স, CI দ্বারা বিচার করা হয়** কভারেজ** চেক সেই ফাইল থেকে বর্তমান মানগুলি পড়ুন, একটি ডক থেকে নয়: রিলিজ তাদের `npm run quality:ratchet -- --update` দিয়ে শক্ত করে। একটি দৌড় যা 60% ফ্লোর অতিক্রম করে এখনও র্যাচেট ব্যর্থ হতে পারে।
- একটি সাধারণ ডেভেলপমেন্ট মেশিনে মনোলিথিক `npm run test:coverage` শেষ নাও হতে পারে। পুরো স্যুটটি কাঁচা V8 কভারেজের দশ গিগাবাইট লেখে, এবং `c8` রানের শেষে সব ভাঁজ করে। CI এটি সেভাবে চালায় না। প্রতিটি ইউনিট শার্ড তার নিজস্ব কভারেজ ভাঁজ করে, এবং কভারেজ কাজ শার্ড ফলাফলগুলিকে একটি প্রতিবেদনে একত্রিত করে ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), বিভাগ "ইউনিট কভারেজ: মার্জড পার শার্ড" এবং "কভারেজ র্যাচেট `test-coverage` এ চলে")।
- একটি টান অনুরোধ সিদ্ধান্ত যে ফলাফল পড়তে, এটি খুলুন** কভারেজ** চেক কাজের সারাংশ কভারেজ রিপোর্ট এবং র্যাচেটের ফলাফল বহন করে এবং `coverage-report` আর্টিফ্যাক্ট `coverage-summary.json` এবং `coverage-report.md` ধারণ করে। কাজ তখনই চলে যখন প্রতিটি ইউনিট শার্ড দৌড়ে পাশ করে। একটি খসড়া পুল অনুরোধে, একটি পুল অনুরোধে CI শ্রেণীবদ্ধ করে যে কোনও কোড পরিবর্তন নেই বা লাল শার্ডের পরে,** কভারেজ** বাদ দেওয়া হিসাবে দেখায়, কোন সারাংশ বা আর্টিফ্যাক্ট ছাড়াই। একটি নন-ড্রাফ্ট পুল অনুরোধে যা কোড পরিবর্তন করে এবং এই সংগ্রহস্থলের একটি শাখা থেকে খোলা হয়েছিল,**PR কভারেজ মন্তব্য** চাকরি একটি মন্তব্য হিসাবে রিপোর্ট পোস্ট. যখন কভারেজ চালানো হয়নি, সেই মন্তব্যটি বলে যে কভারেজ আর্টিফ্যাক্ট উপলব্ধ ছিল না।
- যদি একটি PR `src/`, `open-sse/`, `electron/`, বা `bin/` তে প্রোডাকশন কোড পরিবর্তন করে, তাহলে একই PR এ স্বয়ংক্রিয় পরীক্ষা যোগ বা আপডেট করতে হবে
- `npm run coverage:report` সর্বশেষ কভারেজ রান থেকে বিস্তারিত ফাইল-বাই-ফাইল রিপোর্ট প্রিন্ট করে
- `npm run test:coverage:legacy` ঐতিহাসিক তুলনার জন্য পুরানো মেট্রিক সংরক্ষণ করে
- পর্যায়ক্রমে কভারেজ উন্নতির রোডম্যাপের জন্য `docs/ops/COVERAGE_PLAN.md` দেখুন

### অনুরোধের প্রয়োজনীয়তা টানুন

একটি PR খোলার আগে, আপনি যা পরিবর্তন করেছেন তার জন্য ফোকাসড লুপ চালানোর জন্য [অবদান গোল্ডেন পাথ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ব্যবহার করুন। সম্পূর্ণ ইউনিট স্যুট ( CI এ শার্ড করা হয়েছে, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) দেখুন), Vitest, কভারেজ ফ্লোর এবং র্যাচেট (উপরে "কভারেজ নোট" দেখুন), এবং উত্পাদন নির্মাণ CI এর দায়িত্ব — স্থানীয়ভাবে সেগুলি চালানোর জন্য কোনও সংকেত যোগ করে না PR চেকগুলি ইতিমধ্যে আপনাকে দেবে না, এবং ছোট মেশিনে এটি হোস্ট করতে পারে (উপরে#8084")

- পরীক্ষা ফাইলগুলি চালান যা আপনার পরিবর্তন কভার করে: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` চালান
- যখনই উৎপাদন কোড পরিবর্তিত হয় তখনই একই PR তে স্বয়ংক্রিয় পরীক্ষা অন্তর্ভুক্ত বা আপডেট করুন
- `node:test` ফাইলগুলিতে, প্রথম `test()` / `describe()` আগে প্রতিটি শীর্ষ-স্তরের `await` (যেমন `await import(...)`) রাখুন: `--test-force-exit` অধীনে, এটির পরে নিবন্ধিত পরীক্ষাগুলি নীরবে কখনই চলতে পারে না (#18045; `npm run check:test-tla-order` দ্বারা প্রয়োগকৃত)
- প্রোডাকশন কোড পরিবর্তিত হলে PR বিবরণে পরিবর্তিত বা যোগ করা পরীক্ষা ফাইলগুলি অন্তর্ভুক্ত করুন
- যখন প্রকল্পের গোপনীয়তাগুলি CI এ কনফিগার করা হয় তখন PR এ SonarQube ফলাফল পরীক্ষা করুন

বর্তমান পরীক্ষার অবস্থা:** 122 ইউনিট পরীক্ষার ফাইল** আচ্ছাদন:

- প্রদানকারী অনুবাদক এবং ফর্ম্যাট রূপান্তর
- হার লিমিটিং, সার্কিট ব্রেকার, এবং স্থিতিস্থাপকতা
- শব্দার্থিক ক্যাশে, অদম্যতা, অগ্রগতি ট্র্যাকিং
- ডাটাবেস অপারেশন এবং স্কিমা (21 DB মডিউল)
- OAuth প্রবাহ এবং প্রমাণীকরণ
- API এন্ডপয়েন্ট বৈধতা (Zod v4)
- MCP সার্ভার সরঞ্জাম এবং সুযোগ প্রয়োগ
- মেমরি এবং দক্ষতা সিস্টেম

---

## কোডের স্টাইল

- **ESLint** — কমিট করার আগে `npm run lint` চালান
- **Prettier** — কমিটের সময় `lint-staged`-এর মাধ্যমে স্বয়ংক্রিয়ভাবে ফরম্যাট করা হয় (2টি স্পেস, সেমিকোলন, ডাবল কোট, 100 অক্ষরের প্রস্থ, es5 ট্রেইলিং কমা)
- **TypeScript** — `src/`-এর সব কোডে `.ts`/`.tsx` ব্যবহৃত হয়; `open-sse/`-তে `.ts`/`.js` ব্যবহৃত হয়; TSDoc (`@param`, `@returns`, `@throws`) দিয়ে ডকুমেন্ট করুন
- **কোনো `eval()` নয়** — ESLint `no-eval`, `no-implied-eval`, `no-new-func` প্রয়োগ করে
- **Zod ভ্যালিডেশন** — সব API ইনপুট ভ্যালিডেশনের জন্য Zod v4 স্কিমা ব্যবহার করুন
- **নামকরণ**: ফাইল = camelCase/kebab-case, কম্পোনেন্ট = PascalCase, কনস্ট্যান্ট = UPPER_SNAKE

### ত্রুটি পরিচালনা / খালি catch ব্লক

কোনো `catch` কখনো ব্যাখ্যাহীন রাখবেন না। এটিকে নিচের দুটি বিভাগের একটিতে শ্রেণিবদ্ধ করুন (এটি
"SSE স্ট্রিমে কখনোই নীরবে ত্রুটি উপেক্ষা করবেন না"—এই কঠোর নিয়মটিকে কার্যকর করে):

- **ইচ্ছাকৃত (আমাদের নিজস্ব সর্বোচ্চ-চেষ্টার ক্লিনআপ/টেলিমেট্রি)** — এখানে ব্যর্থতা প্রত্যাশিত এবং
  ক্ষতিহীন; এক লাইনের যৌক্তিকতার মন্তব্য যোগ করুন, কোনো লগিং নয় (প্রতিটি রিকোয়েস্টে লগিংয়ের
  ফলে যে অপ্রয়োজনীয় কোলাহল হয়, এই রীতি তা এড়ায়)।

  ```ts
  } catch {} // ক্লায়েন্ট সংযোগ বিচ্ছিন্ন করার পর ইতোমধ্যে বন্ধ হয়ে যাওয়া কন্ট্রোলার বন্ধ করার চেষ্টা প্রত্যাশিত
  ```

- **লগ করা উচিত (বাহ্যিক/কলার-সরবরাহকৃত কোড, অথবা উপেক্ষা করলে কন্ট্রোল ফ্লো পরিবর্তিত হয়)** — `catch`
  রাখুন (এটিকে কখনোই স্ট্রিম ভাঙতে দেবেন না), তবে প্রাসঙ্গিক `console.debug`/`warn` নির্গত করুন, যাতে
  ব্যর্থতাটি শনাক্ত করা যায়।

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure কলব্যাকে ত্রুটি:", e);
  }
  ```

প্রয়োগ করা উদাহরণের জন্য `open-sse/utils/stream.ts` এবং `open-sse/utils/streamHandler.ts` দেখুন।

---

## প্রকল্পের কাঠামো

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

## নতুন প্রোভাইডার যোগ করা

### ধাপ 1: প্রোভাইডার কনস্ট্যান্ট নিবন্ধন করুন

`src/shared/constants/providers.ts`-এ যোগ করুন — মডিউল লোডের সময় Zod দ্বারা যাচাই করা হয়।

### ধাপ 2: এক্সিকিউটর যোগ করুন (কাস্টম লজিক প্রয়োজন হলে)

বেস এক্সিকিউটরকে এক্সটেন্ড করে `open-sse/executors/your-provider.ts`-এ এক্সিকিউটর তৈরি করুন।

### ধাপ 3: ট্রান্সলেটর যোগ করুন (ফরম্যাট OpenAI-এর না হলে)

`open-sse/translator/`-এ রিকোয়েস্ট/রেসপন্স ট্রান্সলেটর তৈরি করুন।

### ধাপ 4: OAuth কনফিগ যোগ করুন (OAuth-ভিত্তিক হলে)

`src/lib/oauth/constants/oauth.ts`-এ OAuth ক্রেডেনশিয়াল এবং `src/lib/oauth/services/`-এ সার্ভিস যোগ করুন।

যদি আপস্ট্রিম প্রোভাইডার তার পাবলিক CLI / ব্রাউজার বান্ডলের মধ্যে কোনো পাবলিক OAuth client_id/secret বা Firebase Web API কী বিতরণ করে, তাহলে সেটি স্ট্রিং লিটারেল হিসেবে **এম্বেড করবেন না**। `open-sse/utils/publicCreds.ts` থেকে `resolvePublicCred()` ব্যবহার করুন এবং `EMBEDDED_DEFAULTS`-এ একটি মাস্ক করা বাইট এন্ট্রি যোগ করুন। সম্পূর্ণ বাধ্যতামূলক কার্যপ্রবাহটি [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)-এ নথিভুক্ত রয়েছে।

হ্যান্ডলার/এক্সিকিউটরের মধ্যে ক্লায়েন্টের কাছে পৌঁছানো ত্রুটির বার্তাগুলো অবশ্যই `open-sse/utils/error.ts` থেকে `buildErrorBody()` / `sanitizeErrorMessage()`-এর মাধ্যমে পাঠাতে হবে — কোনো Response বডিতে কখনোই কাঁচা `err.stack` বা `err.message` রাখবেন না। [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) দেখুন।

### ধাপ 5: মডেল নিবন্ধন করুন

`open-sse/config/providerRegistry.ts`-এ মডেলের সংজ্ঞা যোগ করুন।

### ধাপ 6: টেস্ট যোগ করুন

`tests/unit/`-এ অন্তত নিম্নলিখিত বিষয়গুলো কভার করে ইউনিট টেস্ট লিখুন:

- প্রোভাইডার নিবন্ধন
- রিকোয়েস্ট/রেসপন্স অনুবাদ
- ত্রুটি পরিচালনা

---

## 10 মিনিটের মধ্যে একটি বিনামূল্যের পরিকল্পনা ঠিক করুন

1. প্রদানকারীর অফিসিয়াল পেজ খুলুন। বাক্য বা JSON ক্ষেত্রটি অনুলিপি করুন যা পরিবর্তন দেখায়।
2. `open-sse/config/freeModelCatalog.data.ts` তে সারি খুঁজুন। প্রয়োজন অনুযায়ী `monthlyTokens`, `freeType` বা IDs আপডেট করুন। URL, তারিখ এবং উদ্ধৃতি দিয়ে `// evidence:` মন্তব্য আপডেট করুন। আপনি উৎস চেক করার তারিখে `FREE_CATALOG_CURATED_AT` সেট করুন।
3. একটি সারির জন্য যা এখনও বিনামূল্যে অ্যাক্সেস মঞ্জুর করে, আপডেট করা প্রদানকারী এবং মডেল IDs এবং অফিসিয়াল সোর্স URL সাথে সাহায্যকারী চালান।

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` এ `evidence` অ্যারেতে JSON যোগ করুন, সেই সারির জন্য যেকোনো এন্ট্রি প্রতিস্থাপন করুন। অনুরোধ করা হলে উৎসের উদ্ধৃতি, একটি সারাংশ, সীমাবদ্ধতা এবং আপনার নাম বা GitHub হ্যান্ডেল দিয়ে প্রতিটি `TODO` পূরণ করুন। উপস্থিত থাকলে `debt` থেকে সারির পুরানো কীটি সরান। মডেল IDs এর জন্য পুরানো রেকর্ডগুলি সরান যেগুলি সরানো হয়েছে, নাম পরিবর্তন করা হয়েছে বা `discontinued` চিহ্নিত করা হয়েছে।

4. একই PR তে, `scripts/quality/catalog-drift/manifest.json` এ প্রদানকারীর প্রোব আপডেট করুন। প্রযোজ্য হিসাবে প্রত্যাশিত বাক্যাংশ বা JSON দাবী, `excerpt.sha256_16` এবং `backs` আপডেট করুন। একটি প্রোব যোগ করুন যদি প্রদানকারীর কোনটি না থাকে। একটি পৃষ্ঠায় একটি পাবলিক GET ব্যবহার করুন বা প্রদানকারীর নিজস্ব ডোমেনে API ব্যবহার করুন৷ যদি আজকের উত্সটি ক্যাটালগের সাথে বিরোধিতা করে এবং সংশোধনের জন্য অপেক্ষা করতে হয়, তাহলে এটি লুকানোর জন্য `backs` পরিবর্তন করবেন না। ইস্যুতে এবং PR বর্ণনায় তাই বলুন। একটি সমস্যা সম্পূর্ণ হওয়ার পরেও যদি প্রোবটি একই পরিবর্তন সনাক্ত করে, ডিটেক্টর মন্তব্য করে যে প্রোবটি এখনও পুরানো বেসলাইনটি দেখে।
5. উভয় চেক চালান.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR খুলুন এবং এর বিবরণে `Closes #<issue>` যোগ করুন।

[একটি বিনামূল্যের পরিকল্পনায় একটি পরিবর্তনের প্রতিবেদন করুন](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) ৷ যখন ইস্যু লেখা সক্রিয় করা হয়, তখন দৈনিক ডিটেক্টর `catalog-drift` সমস্যাগুলি খোলে যা যে কেউ নিতে পারে।

---

## পুল রিকোয়েস্ট চেকলিস্ট

- [ ] টেস্ট পাস করে (`npm test`)
- [ ] লিন্টিং পাস করে (`npm run lint`)
- [ ] বিল্ড সফল হয় (`npm run build`)
- [ ] নতুন পাবলিক ফাংশন ও ইন্টারফেসের জন্য TypeScript টাইপ যোগ করা হয়েছে
- [ ] কোনো হার্ডকোড করা সিক্রেট বা ফলব্যাক মান নেই
- [ ] পাবলিক আপস্ট্রিম ক্রেডেনশিয়াল `resolvePublicCred()`-এর মাধ্যমে এম্বেড করা হয়েছে ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) দেখুন), কখনোই লিটারেল হিসেবে নয়
- [ ] ত্রুটির রেসপন্স `buildErrorBody()` / `sanitizeErrorMessage()`-এর মাধ্যমে রাউট করা হয় — রেসপন্স বডিতে কোনো অপরিশোধিত স্ট্যাক ট্রেস নেই ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) দেখুন)
- [ ] শেল কমান্ড (`exec` / `spawn`) রানটাইম মান স্ট্রিং ইন্টারপোলেশনের মাধ্যমে নয়, `env`-এর মাধ্যমে পাস করে
- [ ] সব ইনপুট Zod স্কিমা দিয়ে যাচাই করা হয়েছে
- [ ] ব্যবহারকারীর দৃশ্যমান পরিবর্তনের জন্য `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md`-এর অধীনে চেঞ্জলগ **ফ্র্যাগমেন্ট** যোগ করা হয়েছে ([`changelog.d/README.md`](../../../changelog.d/README.md) দেখুন) — `CHANGELOG.md` সরাসরি সম্পাদনা করবেন **না**; রিলিজের সময় ফ্র্যাগমেন্টগুলো একত্রিত করা হয় এবং PR-গুলোর মধ্যে কখনো দ্বন্দ্ব সৃষ্টি করে না
- [ ] ডকুমেন্টেশন হালনাগাদ করা হয়েছে (প্রযোজ্য হলে)
- [ ] কোনো নতুন CodeQL / Secret-Scanning সতর্কতা খোলা হয়নি, অথবা প্রতিটি সতর্কতা প্রাসঙ্গিক `docs/security/` ডকুমেন্ট উল্লেখ করে কারিগরি যৌক্তিকতাসহ খারিজ করা হয়েছে
- [ ] চাইল্ড প্রসেস চালু করা রাউটগুলো (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts`-এ `isLocalOnlyPath()` হিসেবে শ্রেণিবদ্ধ করা হয়েছে — [কঠোর নিয়ম #15](docs/security/ROUTE_GUARD_TIERS.md) দেখুন
- [ ] কমিট মেসেজে AI/বটের `Co-authored-by` ট্রেলার নেই (কঠোর নিয়ম #16) — যেসব মানব সহযোগীর কাজ পুনর্ব্যবহার করা হয়েছে, তাঁদের স্ট্যান্ডার্ড `Co-authored-by: Name <email>` ট্রেলার দিয়ে কৃতিত্ব দেওয়া হয়েছে

---

## রিলিজ করা

রিলিজগুলো `/generate-release` ওয়ার্কফ্লোর মাধ্যমে পরিচালিত হয়। একটি নতুন GitHub Release তৈরি করা হলে, GitHub Actions-এর মাধ্যমে প্যাকেজটি **স্বয়ংক্রিয়ভাবে npm-এ প্রকাশিত হয়**।

VPS ডিপ্লয়ের জন্য `npm run build:release` ব্যবহার করুন (`npm run build` নয়)—এটি সম্পূর্ণ নতুন করে
বিল্ড করে, বান্ডেলটি `dist/`-এ সংযোজন করে এবং `dist/BUILD_SHA` সেন্টিনেলটি লেখে।
এরপর `/deploy-vps-*-cc` স্কিলগুলো ব্যবহার করুন, যেগুলো rsync-এর মাধ্যমে `dist/`-কে রিমোট `app/` ডিরেক্টরিতে স্থানান্তর করে।

---

## সাহায্য পাচ্ছি

- **স্থাপত্য** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) দেখুন
- **API রেফারেন্স** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) দেখুন
- **নিরাপত্তা নথি** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **অপস ডক্স** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **ইস্যু** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
