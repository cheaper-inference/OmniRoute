# Contributing to OmniRoute (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

ပါဝင်ကူညီရန် စိတ်ဝင်စားသည့်အတွက် ကျေးဇူးတင်ပါသည်။ ဤလမ်းညွှန်တွင် စတင်ရန် လိုအပ်သမျှအားလုံး ပါဝင်ပါသည်။

ပြောင်းလဲမှုတစ်ခုချင်းစီအတွက် တရားဝင်လုပ်ငန်းစဉ်ကို
[Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) မှ စတင်ပါ။ ၎င်းတွင် provider၊ routing၊
UI/UX၊ i18n၊ CLI၊ database နှင့် build/deploy ပြောင်းလဲမှုများကို ၎င်းတို့၏ contract များ၊ သီးသန့်အာရုံစိုက်ထားသော test များ၊ CI
လွှမ်းခြုံမှုနှင့် ပြန်လည်ညှိနှိုင်းခြင်းအဆင့်များနှင့် ချိတ်ဆက်ဖော်ပြထားသည်။

---

## ဖွံ့ဖြိုးတိုးတက်မှု စနစ်ထည့်သွင်းခြင်း။

### လိုအပ်ချက်များ

- **Node.js** `>=22.22.2 <23` သို့မဟုတ် `>=24.0.0 <27` (အကြံပြုထားသည်- 24 LTS)
- **npm** 10 +

> **Node 24 ဖြင့်Windows** လက်ရှိ 24 LTS patch ထွက်ရှိမှု (အနည်းဆုံး 24.20.0) ကို အသုံးပြုပါ။ `--test-force-exit` လုပ်ငန်းစဉ်ကို ပိတ်သောအခါတွင် အောင်မြင်သော စမ်းသပ်မှုများပြီးနောက် အစောပိုင်းထုတ်ဝေမှုများသည် ပျက်သွားနိုင်သည်။ Node ၏ [Windows libuv fix သည်](https://github.com/nodejs/node/pull/61999) ဤ runtime ပျက်စီးမှုကို ဖြေရှင်းပေးသည်။ စာမေးပွဲဖြေဆိုချက်များနှင့် အပြေးသမား ထွက်ပေါက်စစ်ဆေးမှုများကို ဖွင့်ထားပါ။

- **Git**

### Clone & Install လုပ်ပါ။

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

တပ်ဆင်မှုအတွက် ၎င်း၏ကိုယ်ပိုင်မှီခိုမှုသစ်ပင်နှင့်အတူ ငွေရှင်းခြင်းကို အသုံးပြုပါ။ CI၏ npm ဗားရှင်းနှင့် ကိုက်ညီရန် [config/ci/toolchain.json](../../../config/ci/toolchain.json) တွင် ပင်ကို အသုံးပြုပါ။

`setup:dev` သော့ခတ်ထားသော Bun ကို ပြင်ဆင်သည်၊ ထည့်သွင်းထားသော မူရင်း runtimes ကို စစ်ဆေးသည်၊ `.env` ထပ်တူပြုကာ Husky ချိတ်များကို ထည့်သွင်းသည်။ ပေါင်းစည်းမှုအစုံအလင်ကို စက်တွင်းတွင် မလည်ပတ်မီ OpenCode လည်ပတ်နိုင်သော လုပ်ဆောင်ချက်ကို ပြင်ဆင်ပါ။

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### ပတ်ဝန်းကျင် အပြောင်းအလဲများ

ပုံစံပလိတ်မှ `.env` ဖန်တီးရန် `npm run env:sync` ဖွင့်ပါ သို့မဟုတ် ပျောက်ဆုံးနေသော ထည့်သွင်းမှုများကို ထည့်ပါ။ ၎င်းသည် ပတ်ဝန်းကျင်အသစ်အတွက် စက် ID ဆားကို ထုတ်ပေးပြီး လက်ရှိတန်ဖိုးများကို ထိန်းသိမ်းထားသည်။ ဆာဗာသည် ပထမအစတွင် JWT နှင့် API သော့လျှို့ဝှက်ချက်များကို ပံ့ပိုးပေးသည်။

ဖွံ့ဖြိုးတိုးတက်မှုအတွက် အဓိကပြောင်းလဲမှုများ-

| ပြောင်းလဲနိုင်သော           | ဖွံ့ဖြိုးတိုးတက်မှု ပုံသေ            | ဖော်ပြချက်                                                                                                     |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                  | ဆာဗာဆိပ်ကမ်း                                                                                                    |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | ရှေ့တန်းအတွက် URL အခြေခံ                                                                                           |
| `JWT_SECRET`           | (စတင်ချိန်တွင် ထုတ်ပေးသည်)       | JWT လျှို့ဝှက်လက်မှတ်ရေးထိုးခြင်း။                                                                                       |
| `INITIAL_PASSWORD`     | _(မသတ်မှတ်ရသေး)_            | ရွေးချယ်နိုင်သော ပထမဦးစွာဖွင့် စကားဝှက်၊ onboarding wizard အတွက် မသတ်မှတ်ထားပါ ( log off-loopback တွင် တစ်ကြိမ် bootstrap token ) |
| `APP_LOG_LEVEL`        | `info`                   | စကားလုံးကြမ်းကြမ်းအဆင့်                                                                                            |

### ဒက်ရှ်ဘုတ် ဆက်တင်များ

ဒက်ရှ်ဘုတ်သည် ပတ်ဝန်းကျင် ကိန်းရှင်များမှတစ်ဆင့်လည်း configure လုပ်နိုင်သော အင်္ဂါရပ်များအတွက် UI toggles များကို ပံ့ပိုးပေးသည်-

| တည်နေရာသတ်မှတ်ခြင်း။ | ပြောင်းရန်     | ဖော်ပြချက်                                    |
| --------------- | ------------ | ------------------------------------------- |
| ဆက်တင်များ အဆင့် →  | အမှားရှာမုဒ်     | အမှားရှာပြင်ခြင်း တောင်းဆိုချက်မှတ်တမ်းများ (UI) ကိုဖွင့်ပါ |
| ဆက်တင်များ →      | ဘေးဘားမြင်နိုင်မှု | Show/hide sidebar အပိုင်းများ                  |

ဤဆက်တင်များကို ဒေတာဘေ့စ်တွင် သိမ်းဆည်းထားပြီး ပြန်လည်စတင်မှုများတွင် ဆက်လက်တည်ရှိနေကာ သတ်မှတ်ထားသောအခါတွင် env var ပုံသေများကို လွှမ်းမိုးထားသည်။

### ဒေသအလိုက် လုပ်ဆောင်ခြင်း။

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

ပံ့ပိုးပေးသူ တည်ဆောက်မှုသည် စုစည်း-သီးသန့် တရားဝင်မှုကို လုပ်ဆောင်သည်- ၎င်းသည် သီးခြားခွဲဝေမှုကို စုစည်းထားခြင်း သို့မဟုတ် စိတ်ကြိုက်ရွေးချယ်နိုင်သော မူရင်းထုပ်ပိုးမှုဆိုင်ရာ ပိုင်ဆိုင်မှုများကို မတည်ဆောက်ပါ။ သင်္ဘောတင်နိုင်သောအစုအဝေးကို အတည်ပြုရန်လိုအပ်သောအခါတွင် ပုံမှန်ထုတ်လုပ်မှုတည်ဆောက်မှုကို အသုံးပြုပါ။

### Output Layout ကိုတည်ဆောက်ပါ။

| အဘိဓာန်     | မာတိကာ                                                               | ခြေရာခံသည်။ |
| --------- | ------------------------------------------------------------------- | --------- |
| `src/`    | လျှောက်လွှာအရင်းအမြစ် (TypeScript / TSX)                                  | ဟုတ်ကဲ့       |
| `.build/` | အလယ်အလတ်များ — `next build` အထွက် (gitignored၊ `distDir = .build/next`) | မရှိ        |
| `dist/`   | `assembleStandalone` (gitignored) ဖြင့် စုစည်းထားသော — အစုအဝေး           | မရှိ        |

ပိုက်လိုင်းတည်ဆောက်မှုသည် တစ်ခုတည်းသော ဖြတ်သန်းခွင့်ဖြစ်သည်-

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` လမ်းညွှန်နှစ်ခုလုံးကို ဦးစွာရှင်းလင်းပြီး `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ကို သမာဓိစောင့်ထိန်းအဖြစ် ဖြန့်ကျက်ရေးသားသည်။

`npm run build:contributor` backend-only build profile ကိုအသုံးပြုသည်။ ၎င်းသည် တည်ဆောက်နေချိန်တွင် ဒက်ရှ်ဘုတ် UI ဖိုင်များကို ယာယီ တားမြစ်ခြင်း၊ API လမ်းကြောင်း ကိုင်တွယ်သူများကို ထိန်းသိမ်းကာ တည်ဆောက်ပြီးနောက် မူရင်းဖိုင်များကို ပြန်လည်ရယူသည်။ ဒက်ရှ်ဘုတ် UI ကို သက်ရောက်မှုရှိသော အပြောင်းအလဲများအတွက် `npm run build` အသုံးပြုပါ သို့မဟုတ် အပြည့်အဝ တရားဝင်ကြောင်း အတည်ပြုရန်အတွက်၊ ပံ့ပိုးသူပရိုဖိုင်သည် ထုတ်ဝေမှုတည်ဆောက်မှုအတွက် အစားထိုးခြင်းမဟုတ်ပါ။

> **VPS deploy note-** အဝေးထိန်းရုပ်ပုံလမ်းညွှန် `/usr/lib/node_modules/omniroute/app/` သည် ပြောင်းလဲခြင်းမရှိပါ။ ကျွမ်းကျင်မှုများကို အသုံးချခြင်းသည် `dist/` ၏ အကြောင်းအရာများကို ၎င်းတွင် ပေါင်းစပ်သည်။ in-repo build output လမ်းကြောင်းကိုသာ ရွှေ့ထားသည် (`app/` → `dist/`)။

မူရင်း URLs:

- **ဒိုင်ခွက်** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git အလုပ်စီးဆင်းမှု

> ⚠️ **`main` သို့ တိုက်ရိုက် commit လုံးဝ မလုပ်ပါနှင့်။** Feature branch များကို အမြဲအသုံးပြုပါ။
>
> **PR base:** လက်ရှိအသုံးပြုနေသော `release/vX.Y.Z` branch ကို ဦးတည်ပါ (`main` မဟုတ်ပါ)။
> release တစ်ခုလျှင် branch တစ်ခု + ဖြန့်ချိချိန်တွင် tag သတ်မှတ်သည့် ပုံစံအကြောင်း
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) တွင် ကြည့်ပါ။

```bash
# လက်ရှိအသုံးပြုနေသော release ၏ နောက်ဆုံး commit မှ branch ခွဲပါ (ဥပမာ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ပြောင်းလဲမှုများ ပြုလုပ်ပါ ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 ဖြင့် Pull Request တစ်ခု ဖွင့်ပါ
```

### Branch အမည်ပေးခြင်း

| Prefix      | ရည်ရွယ်ချက်                      |
| ----------- | ---------------------------- |
| `feat/`     | Feature အသစ်များ              |
| `fix/`      | Bug ပြင်ဆင်မှုများ               |
| `refactor/` | Code ဖွဲ့စည်းပုံ ပြန်လည်ပြင်ဆင်ခြင်း    |
| `docs/`     | Documentation ပြောင်းလဲမှုများ   |
| `test/`     | Test ထည့်သွင်းမှုများ/ပြင်ဆင်မှုများ   |
| `chore/`    | Tooling၊ CI၊ dependency များ |

### Commit Message များ

[Conventional Commits](https://www.conventionalcommits.org/) ကို လိုက်နာပါ။

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scope များ (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`။

---

## စမ်းသပ်မှုများ လုပ်ဆောင်ခြင်း။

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

လွှမ်းခြုံမှတ်စုများ-

- `npm run test:coverage` `c8` မလည်ပတ်မီ `coverage/` ရှင်းလင်းသည်။ ၎င်းသည် ပင်မယူနစ်စမ်းသပ်မှုအစုံအတွက် ရင်းမြစ်လွှမ်းခြုံမှုကို တိုင်းတာသည်၊ `tests/**` မပါဝင်ဘဲ `open-sse/**` ပါဝင်သည်။
- ၎င်း၏ `--check-coverage` အလံများသည် 60% statements/lines/functions/branches. ကို ပြဋ္ဌာန်းထားသည်၊ ၎င်းသည် [`AGENTS.md`](../../../AGENTS.md) ရှိ Hard Rule 9 ၏ ပကတိအထပ်ဖြစ်သည်၊ ဆွဲရန်တောင်းဆိုမှုကို ဆုံးဖြတ်သည့်ဘားမဟုတ်ပါ။
- blocking bar သည် coverage ratchet ဖြစ်သည်- [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ရှိ `coverage.*` မက်ထရစ်များ၊ CI ဖြင့် ဆုံးဖြတ်သည်** လွှမ်းခြုံ** စစ်ဆေးပါ။ doc မှမဟုတ်ဘဲ ထိုဖိုင်မှ လက်ရှိတန်ဖိုးများကို ဖတ်ပါ- ထုတ်ဝေမှုသည် `npm run quality:ratchet -- --update` ဖြင့် ၎င်းတို့ကို တင်းကျပ်စေသည်။ 60% ကြမ်းပြင်ကိုကျော်သွားသောပြေးခြင်းသည် ratchet ကိုပျက်ကွက်နိုင်သည်။
- ပုံမှန်ဖွံ့ဖြိုးတိုးတက်ရေးစက်တစ်ခုတွင် monolithic `npm run test:coverage` မပြီးဆုံးနိုင်ပါ။ အကြမ်းထည် V8 လွှမ်းခြုံမှု၏ ဆယ်ဂစ်ဂစ်ဂါဗိုက်ကို ရေးပြီး `c8` ပြေးသည့်အဆုံးတွင် ၎င်းအားလုံးကို ခေါက်ထားသည်။ CI ထိုနည်းအတိုင်း မလုပ်ဆောင်ပါ။ ယူနစ် shard တစ်ခုစီသည် ၎င်း၏ကိုယ်ပိုင် လွှမ်းခြုံမှုကို ခေါက်ထားပြီး လွှမ်းခြုံမှုအလုပ်သည် shard ရလဒ်များကို အစီရင်ခံစာတစ်ခုအဖြစ် ပေါင်းစပ်ထားသည် ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ၊ ကဏ္ဍများ "ယူနစ်လွှမ်းခြုံမှု- shard တစ်ခုချင်း ပေါင်းစည်းခြင်း" နှင့် "အကျုံးဝင်သည့် ratchet သည် `test-coverage`")။
- ဆွဲတင်တောင်းဆိုမှုကို ဆုံးဖြတ်သည့်ရလဒ်ကို ဖတ်ရန် ၎င်း၏ကိုဖွင့်ပါ။** လွှမ်းခြုံ** စစ်ဆေးပါ။ အလုပ်အကျဉ်းချုပ်တွင် အကျုံးဝင်သော အစီရင်ခံစာနှင့် ratchet ရလဒ်ကို သယ်ဆောင်ထားပြီး `coverage-report` လက်ရာသည် `coverage-summary.json` နှင့် `coverage-report.md` ရရှိထားသည်။ ယူနစ်တိုင်း ကြမ်းတမ်းစွာ ပြေးပြီး ကျော်သွားမှသာ အလုပ်သည် လည်ပတ်သည်။ အကြမ်းဆွဲတောင်းဆိုမှုတစ်ခုတွင်၊ ဆွဲတင်တောင်းဆိုမှုတစ်ခုတွင် CI သည် ကုဒ်ပြောင်းလဲမှုမရှိခြင်း သို့မဟုတ် အနီရောင် shard ပြီးနောက်၊** လွှမ်းခြုံ** အနှစ်ချုပ် သို့မဟုတ် အတုအယောင်မရှိသော ကျော်သွားသည့်အတိုင်း ပြသည်။ ကုဒ်ကိုပြောင်းလဲပြီး ဤသိမ်းဆည်းမှု၏ ဌာနခွဲတစ်ခုမှ ဖွင့်ထားသည့် မူကြမ်းမဟုတ်သော ဆွဲယူမှုတစ်ခုတွင်၊**PR လွှမ်းခြုံမှတ်ချက်** အလုပ်က အစီရင်ခံစာကို မှတ်ချက်တစ်ခုအနေနဲ့ တင်တယ်။ လွှမ်းခြုံမှု မလုပ်ဆောင်သည့်အခါ၊ လွှမ်းခြုံမှုဆိုင်ရာ ပစ္စည်းများ မရနိုင်ဟု မှတ်ချက်ပေးသည်။
- PR `src/`, `open-sse/`, `electron/`, or `bin/` တွင် ထုတ်လုပ်မှုကုဒ်ကို ပြောင်းပါက၊ ၎င်းသည် တူညီသော PR တွင် အလိုအလျောက်စမ်းသပ်မှုများကို ထည့်ရန် သို့မဟုတ် အပ်ဒိတ်လုပ်ရမည်
- `npm run coverage:report` နောက်ဆုံးထွက်လွှမ်းခြုံမှုအစီအစဥ်မှ အသေးစိတ်ဖိုင်တစ်ဖိုင်စီအစီရင်ခံစာကို ပရင့်ထုတ်သည်။
- `npm run test:coverage:legacy` သမိုင်းဆိုင်ရာ နှိုင်းယှဉ်မှုအတွက် အဟောင်းများကို ထိန်းသိမ်းသည်။
- အဆင့်လိုက် လွှမ်းခြုံတိုးတက်မှု လမ်းပြမြေပုံအတွက် `docs/ops/COVERAGE_PLAN.md` ကြည့်ပါ။

### တောင်းဆိုချက်လိုအပ်ချက်များကို ဆွဲထုတ်ပါ။

PR မဖွင့်မီ သင်ပြောင်းလဲခဲ့သည့်အရာအတွက် အာရုံစူးစိုက်ထားသည့်ကွင်းဆက်ကို လုပ်ဆောင်ရန် [ပံ့ပိုးကူညီမှုရွှေလမ်းကြောင်းကို](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) အသုံးပြုပါ။ ယူနစ်အစုံအလင် ( CI ဖြင့် ခွဲထားသည်၊ [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ကြည့်ပါ)၊ Vitest၊ အကျုံးဝင်သည့်ကြမ်းခင်းနှင့် ratchet (အထက် "လွှမ်းခြုံမှတ်စုများ" ကိုကြည့်ပါ) နှင့် ထုတ်လုပ်ရေးတည်ဆောက်မှုသည် CI၏တာဝန်ဖြစ်ပြီး ၎င်းတို့ကို စက်တွင်းတွင် လုပ်ဆောင်နေသည့် — မည်သည့်အချက်ကိုမျှ ထပ်မပေးပါက PR စစ်ဆေးမှုများသည် သင့်အား ပေးမည်မဟုတ်ပါ၊ နှင့် အသေးစားစက်များတွင် ၎င်းသည် အိမ်ရှင် (#8084) ကို ပြည့်ဝစေပါသည်။

- သင်၏ပြောင်းလဲမှုကို အကျုံးဝင်သော စမ်းသပ်ဖိုင်များကို ဖွင့်ပါ- `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` run
- ထုတ်လုပ်မှုကုဒ် ပြောင်းလဲသည့်အခါတိုင်း တူညီသော PR တွင် အလိုအလျောက်စမ်းသပ်မှုများကို ထည့်သွင်းပါ သို့မဟုတ် အပ်ဒိတ်လုပ်ပါ။
- `node:test` ဖိုင်များတွင် ထိပ်တန်းအဆင့် `await` (ဥပမာ `await import(...)`) တိုင်းကို ပထမဆုံး `test()` / `describe()`: `--test-force-exit` အောက်တွင်၊ ၎င်းသည် တိတ်တဆိတ်မလည်ပတ်နိုင်ပြီးနောက် မှတ်ပုံတင်ထားသော စမ်းသပ်မှုများ (#18045; `npm run check:test-tla-order` ဖြင့် ပြဋ္ဌာန်းထားသည် )
- ထုတ်လုပ်မှုကုဒ်ပြောင်းသောအခါ ပြောင်းလဲထားသော သို့မဟုတ် ထပ်ထည့်ထားသော စမ်းသပ်ဖိုင်များကို PR ဖော်ပြချက်တွင် ထည့်သွင်းပါ။
- ပရောဂျက်လျှို့ဝှက်ချက်များကို CI တွင် ပြင်ဆင်သတ်မှတ်သည့်အခါ PR ရှိ SonarQube ရလဒ်ကို စစ်ဆေးပါ။

လက်ရှိ စမ်းသပ်မှု အခြေအနေ** 122 ယူနစ်စမ်းသပ်ဖိုင်များ** အဖုံး

- ဝန်ဆောင်မှုပေးသူ ဘာသာပြန်များနှင့် ဖော်မတ်ပြောင်းခြင်း။
- ကန့်သတ်နှုန်း၊ ဆားကစ်ဖြတ်ပိုင်းနှင့် ခံနိုင်ရည်အား
- Semantic cache၊ ချို့တဲ့မှု၊ တိုးတက်မှု ခြေရာခံခြင်း။
- ဒေတာဘေ့စ လုပ်ဆောင်ချက်များနှင့် အစီအစဉ်များ (21 DB modules)
- OAuth စီးဆင်းမှုနှင့် အထောက်အထားစိစစ်ခြင်း
- API အဆုံးမှတ်အတည်ပြုခြင်း (Zod v4)
- MCP ဆာဗာကိရိယာများနှင့် နယ်ပယ်စိုးမိုးမှု
- Memory and Skills စနစ်များ

---

## ကုဒ်စတိုင်

- **ESLint** — commit မပြုလုပ်မီ `npm run lint` ကို run ပါ
- **Prettier** — commit ပြုလုပ်ချိန်တွင် `lint-staged` မှတစ်ဆင့် အလိုအလျောက် format လုပ်သည် (space 2 ခု၊ semicolon များ၊ double quote များ၊ စာလုံးအကျယ် 100၊ es5 trailing comma များ)
- **TypeScript** — `src/` ရှိ ကုဒ်အားလုံးသည် `.ts`/`.tsx` ကို အသုံးပြုသည်၊ `open-sse/` သည် `.ts`/`.js` ကို အသုံးပြုသည်၊ TSDoc (`@param`, `@returns`, `@throws`) ဖြင့် documentation ရေးသားပါ
- **`eval()` မသုံးရ** — ESLint က `no-eval`, `no-implied-eval`, `no-new-func` ကို မဖြစ်မနေ လိုက်နာစေသည်
- **Zod validation** — API input validation အားလုံးအတွက် Zod v4 schema များကို အသုံးပြုပါ
- **အမည်ပေးခြင်း**: ဖိုင်များ = camelCase/kebab-case၊ component များ = PascalCase၊ constant များ = UPPER_SNAKE

### Error ကိုင်တွယ်ခြင်း / အလွတ် catch block များ

မည်သည့် `catch` ကိုမျှ ရှင်းလင်းချက်မပါဘဲ မထားပါနှင့်။ ၎င်းကို အောက်ပါ အမျိုးအစားနှစ်မျိုးအနက်
တစ်မျိုးအဖြစ် ခွဲခြားပါ ("SSE stream များတွင် error များကို မည်သည့်အခါမျှ တိတ်တဆိတ် မျိုချမထားရ"
ဟူသော တင်းကျပ်သည့် စည်းမျဉ်းကို လက်တွေ့အသုံးချခြင်းဖြစ်သည်):

- **ရည်ရွယ်ချက်ရှိသော (ကျွန်ုပ်တို့ကိုယ်တိုင်၏ အကောင်းဆုံးကြိုးပမ်းမှု cleanup/telemetry)** — ဤနေရာတွင် failure ဖြစ်ခြင်းကို
  မျှော်လင့်ထားပြီး အန္တရာယ်မရှိပါ၊ အကြောင်းရင်းရှင်းလင်းချက် comment တစ်ကြောင်း ထည့်ပါ၊ logging မပြုလုပ်ပါနှင့်
  (request တိုင်းတွင် logging ပြုလုပ်ခြင်းကြောင့် ဖြစ်ပေါ်လာမည့် မလိုအပ်သော noise ကို ဤသတ်မှတ်ချက်က ရှောင်ရှားပေးသည်)။

  ```ts
  } catch {} // client ချိတ်ဆက်မှုပြတ်တောက်ပြီးနောက် ပိတ်ထားပြီးသား controller ကို ထပ်မံပိတ်ခြင်းမှာ မျှော်လင့်ထားသောအရာဖြစ်သည်
  ```

- **Log ပြုလုပ်သင့်သော (ပြင်ပ/ခေါ်ယူသူက ပေးထားသည့် ကုဒ်၊ သို့မဟုတ် error ကို မျိုချထားခြင်းက control flow ကို ပြောင်းလဲစေသည့်အခါ)** — catch ကို
  ဆက်လက်ထားရှိပါ (stream ကို မည်သည့်အခါမျှ မပျက်စေပါနှင့်)၊ သို့သော် failure ကို ရှာဖွေတွေ့ရှိနိုင်စေရန် ဆက်စပ်အကြောင်းအရာပါသည့်
  `console.debug`/`warn` ကို ထုတ်ပေးပါ။

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

လက်တွေ့အသုံးပြုထားသည့် နမူနာများအတွက် `open-sse/utils/stream.ts` နှင့် `open-sse/utils/streamHandler.ts` ကို ကြည့်ပါ။

---

## စီမံကိန်းဖွဲ့စည်းပုံ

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

## Provider အသစ်တစ်ခု ထည့်သွင်းခြင်း

### အဆင့် 1: Provider Constants များကို စာရင်းသွင်းခြင်း

`src/shared/constants/providers.ts` တွင် ထည့်သွင်းပါ — module ကို load လုပ်ချိန်တွင် Zod ဖြင့် အတည်ပြုစစ်ဆေးပါသည်။

### အဆင့် 2: Executor ထည့်သွင်းခြင်း (စိတ်ကြိုက် logic လိုအပ်ပါက)

အခြေခံ executor ကို တိုးချဲ့ထားသည့် executor ကို `open-sse/executors/your-provider.ts` တွင် ဖန်တီးပါ။

### အဆင့် 3: Translator ထည့်သွင်းခြင်း (OpenAI format မဟုတ်ပါက)

Request/response translator များကို `open-sse/translator/` တွင် ဖန်တီးပါ။

### အဆင့် 4: OAuth Config ထည့်သွင်းခြင်း (OAuth အခြေခံဖြစ်ပါက)

OAuth credentials များကို `src/lib/oauth/constants/oauth.ts` တွင် ထည့်သွင်းပြီး service ကို `src/lib/oauth/services/` တွင် ထည့်သွင်းပါ။

Upstream provider သည် အများသုံး OAuth client_id/secret သို့မဟုတ် Firebase Web API key ကို ၎င်း၏ အများသုံး CLI / browser bundle အတွင်း ဖြန့်ဝေထားပါက၊ ၎င်းကို string literal အဖြစ် **မထည့်သွင်းပါနှင့်**။ `open-sse/utils/publicCreds.ts` မှ `resolvePublicCred()` ကို အသုံးပြုပြီး masked byte entry တစ်ခုကို `EMBEDDED_DEFAULTS` တွင် ထည့်သွင်းပါ။ မဖြစ်မနေလိုက်နာရမည့် workflow အပြည့်အစုံကို [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) တွင် မှတ်တမ်းတင်ထားပါသည်။

Handlers/executors များအတွင်း client ထံရောက်ရှိမည့် error message များသည် `open-sse/utils/error.ts` မှ `buildErrorBody()` / `sanitizeErrorMessage()` ကို ဖြတ်သန်းရမည် — raw `err.stack` သို့မဟုတ် `err.message` ကို Response body ထဲတွင် လုံးဝမထည့်ပါနှင့်။ [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ကို ကြည့်ပါ။

### အဆင့် 5: Models များကို စာရင်းသွင်းခြင်း

Model definition များကို `open-sse/config/providerRegistry.ts` တွင် ထည့်သွင်းပါ။

### အဆင့် 6: Tests များ ထည့်သွင်းခြင်း

အနည်းဆုံး အောက်ပါအကြောင်းအရာများကို စမ်းသပ်ထားသည့် unit tests များကို `tests/unit/` တွင် ရေးသားပါ-

- Provider စာရင်းသွင်းခြင်း
- Request/response ဘာသာပြန်ပြောင်းလဲခြင်း
- Error ကိုင်တွယ်ခြင်း

---

## 10 မိနစ်အတွင်း အခမဲ့အစီအစဉ်ကို ပြင်ဆင်ပါ။

1. ဝန်ဆောင်မှုပေးသူ၏တရားဝင်စာမျက်နှာကိုဖွင့်ပါ။ ပြောင်းလဲမှုကိုပြသသော ဝါကျ သို့မဟုတ် JSON အကွက်ကို ကူးယူပါ။
2. `open-sse/config/freeModelCatalog.data.ts` တွင်အတန်းကိုရှာပါ။ `monthlyTokens`၊ `freeType` သို့မဟုတ် IDs ကို လိုအပ်သလို အပ်ဒိတ်လုပ်ပါ။ `// evidence:` မှတ်ချက်ကို URL၊ ရက်စွဲနှင့် ကိုးကားချက်ဖြင့် အပ်ဒိတ်လုပ်ပါ။ အရင်းအမြစ်ကို သင်စစ်ဆေးသည့်နေ့စွဲအဖြစ် `FREE_CATALOG_CURATED_AT` သတ်မှတ်ပါ။
3. အခမဲ့ဝင်ရောက်ခွင့်ကို ပေးနေဆဲအတန်းတစ်ခုအတွက်၊ မွမ်းမံထားသော ပံ့ပိုးသူနှင့် မော်ဒယ် IDs နှင့် တရားဝင်အရင်းအမြစ် URL ဖြင့် အကူအညီပေးသူကို ဖွင့်ပါ။

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` ရှိ `evidence` array တွင် JSON ထည့်ပါ၊ ထိုအတန်းအတွက် မည်သည့် entry ကိုမဆို အစားထိုးပါ။ တောင်းဆိုလာပါက အရင်းအမြစ်ကောက်နုတ်ချက်၊ အကျဉ်းချုပ်၊ ကန့်သတ်ချက်များနှင့် သင့်အမည် သို့မဟုတ် GitHub လက်ကိုင်ကို `TODO` တိုင်းတွင် ဖြည့်ပါ။ ရှိနေပါက အတန်း၏ကီးဟောင်းကို `debt` မှ ဖယ်ရှားပါ။ ဖယ်ရှားခြင်း၊ အမည်ပြောင်းခြင်း သို့မဟုတ် `discontinued` အမှတ်အသားပြုထားသော မော်ဒယ် IDs အတွက် ဟောင်းနွမ်းနေသော မှတ်တမ်းများကို ဖယ်ရှားပါ။

4. တူညီသော PR တွင်၊ ဝန်ဆောင်မှုပေးသူ၏စုံစမ်းစစ်ဆေးမှုကို `scripts/quality/catalog-drift/manifest.json` တွင် အပ်ဒိတ်လုပ်ပါ။ မျှော်မှန်းထားသော စကားစု သို့မဟုတ် JSON အခိုင်အမာပြောဆိုချက်၊ `excerpt.sha256_16` နှင့် `backs` တို့ကို အသုံးပြုနိုင်သလို အပ်ဒိတ်လုပ်ပါ။ ဝန်ဆောင်မှုပေးသူမရှိလျှင် စုံစမ်းစစ်ဆေးမှုတစ်ခု ထည့်ပါ။ ဝန်ဆောင်မှုပေးသူ၏ကိုယ်ပိုင်ဒိုမိန်းရှိ စာမျက်နှာ သို့မဟုတ် API သို့ အများသူငှာ GET အသုံးပြုပါ။ ယနေ့အရင်းအမြစ်သည် ကတ်တလောက်နှင့်ဆန့်ကျင်ဘက်ဖြစ်ပြီး ပြုပြင်မှုစောင့်ဆိုင်းရပါက ၎င်းကိုဝှက်ထားရန် `backs` မပြောင်းပါနှင့်။ ပြဿနာနှင့် PR ဖော်ပြချက်တွင် ထိုသို့ပြောပါ။ ပြဿနာတစ်ရပ်ကို ပြီးမြောက်အောင်ပိတ်ပြီးနောက် တူညီသောပြောင်းလဲမှုကို စုံစမ်းစစ်ဆေးမှုမှ တွေ့ရှိရပါက၊ စုံစမ်းစစ်ဆေးသူသည် အခြေခံစာကြောင်းဟောင်းကို မြင်နေရဆဲဖြစ်ကြောင်း ထောက်လှမ်းမှုမှ မှတ်ချက်ပေးသည်။
5. စစ်ဆေးမှုနှစ်ခုလုံးကို လုပ်ဆောင်ပါ။

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR ကိုဖွင့်ပြီး ၎င်း၏ဖော်ပြချက်သို့ `Closes #<issue>` ထည့်ပါ။

[အခမဲ့အစီအစဉ်တစ်ခုသို့ ပြောင်းလဲမှုကို သတင်းပို့ပါ](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) ။ စာစောင်ရေးသားခြင်းကို ဖွင့်ထားသောအခါတွင်၊ မည်သူမဆို ကောက်ယူနိုင်သည့် `catalog-drift` ပြဿနာများကို နေ့စဉ်ရှာဖွေပေးပါသည်။

---

## Pull Request စစ်ဆေးရန်စာရင်း

- [ ] စမ်းသပ်မှုများ အောင်မြင်သည် (`npm test`)
- [ ] Linting စစ်ဆေးမှုများ အောင်မြင်သည် (`npm run lint`)
- [ ] Build ပြုလုပ်မှု အောင်မြင်သည် (`npm run build`)
- [ ] အများသုံး function နှင့် interface အသစ်များအတွက် TypeScript type များ ထည့်သွင်းထားသည်
- [ ] Hardcode လုပ်ထားသော secret သို့မဟုတ် fallback value များ မရှိပါ
- [ ] အများသုံး upstream credential များကို literal များအဖြစ် မသုံးဘဲ `resolvePublicCred()` မှတစ်ဆင့် ထည့်သွင်းထားသည် ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ကို ကြည့်ပါ)
- [ ] Error response များကို `buildErrorBody()` / `sanitizeErrorMessage()` မှတစ်ဆင့် ဖြတ်သန်းစေထားပြီး response body များတွင် မူရင်း stack trace များ မပါဝင်ပါ ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ကို ကြည့်ပါ)
- [ ] Shell command များ (`exec` / `spawn`) သည် runtime value များကို string interpolation မှတစ်ဆင့် မဟုတ်ဘဲ `env` မှတစ်ဆင့် ပေးပို့သည်
- [ ] Input အားလုံးကို Zod schema များဖြင့် စစ်ဆေးအတည်ပြုထားသည်
- [ ] အသုံးပြုသူအပေါ် သက်ရောက်သည့် ပြောင်းလဲမှုများအတွက် Changelog **fragment** ကို `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` အောက်တွင် ထည့်သွင်းထားသည် ([`changelog.d/README.md`](../../../changelog.d/README.md) ကို ကြည့်ပါ) — `CHANGELOG.md` ကို တိုက်ရိုက် **မပြင်ဆင်ပါနှင့်**၊ fragment များကို release ပြုလုပ်ချိန်တွင် စုစည်းပြီး PR များအကြား conflict မဖြစ်စေပါ
- [ ] Documentation ကို လိုအပ်ပါက အပ်ဒိတ်လုပ်ထားသည်
- [ ] CodeQL / Secret-Scanning alert အသစ်များ မပေါ်လာပါ၊ သို့မဟုတ် alert တစ်ခုချင်းစီကို သက်ဆိုင်ရာ `docs/security/` doc အား ကိုးကားထားသည့် နည်းပညာဆိုင်ရာ အကြောင်းပြချက်ဖြင့် ပယ်ချထားသည်
- [ ] Child process များကို စတင်သည့် route များ (`/api/mcp/`, `/api/cli-tools/runtime/`) ကို `src/server/authz/routeGuard.ts` ရှိ `isLocalOnlyPath()` အဖြစ် သတ်မှတ်ထားသည် — [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md) ကို ကြည့်ပါ
- [ ] Commit message များတွင် AI/bot `Co-authored-by` trailer များ မပါဝင်ပါ (Hard Rule #16) — ပြန်လည်အသုံးပြုထားသော အလုပ်၏ လူသားပူးပေါင်းဆောင်ရွက်သူများကို စံသတ်မှတ်ထားသည့် `Co-authored-by: Name <email>` trailer များဖြင့် အသိအမှတ်ပြုထားသည်

---

## ဖြန့်ချိခြင်း

ဖြန့်ချိမှုများကို `/generate-release` workflow မှတစ်ဆင့် စီမံခန့်ခွဲပါသည်။ GitHub Release အသစ်တစ်ခု ဖန်တီးသည့်အခါ package ကို GitHub Actions မှတစ်ဆင့် **npm သို့ အလိုအလျောက် လွှင့်တင်ပါသည်**။

VPS deploy များအတွက် `npm run build` အစား `npm run build:release` ကို အသုံးပြုပါ — ၎င်းသည် အစမှ ပြန်လည် build လုပ်ခြင်း၊ bundle ကို `dist/` အတွင်း စုစည်းခြင်းနှင့် `dist/BUILD_SHA` sentinel ကို ရေးသားခြင်းတို့ကို လုပ်ဆောင်ပါသည်။
ထို့နောက် `dist/` ကို အဝေးရှိ `app/` directory သို့ rsync လုပ်ပေးသည့် `/deploy-vps-*-cc` skills များကို အသုံးပြုပါ။

---

## အကူအညီရယူခြင်း။

- **ဗိသုကာပညာ** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) ကြည့်ပါ။
- **API အကား** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) ကြည့်ပါ။
- **လုံခြုံရေးစာရွက်စာတမ်းများ** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops docs** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **ကိစ္စများ** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
