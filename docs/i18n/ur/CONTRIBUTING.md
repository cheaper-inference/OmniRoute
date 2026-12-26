# Contributing to OmniRoute (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## ڈویلپمنٹ سیٹ اپ

### شرطیں

- **Node.js** `>=22.22.2 <23`، یا `>=24.0.0 <27` (تجویز کردہ: 24 LTS)
- **این پی ایم** 10 +

> **نوڈ 24 کے ساتھ Windows :** موجودہ 24 LTS پیچ ریلیز (کم از کم 24.20.0) استعمال کریں۔ ابتدائی ریلیزز کامیاب ٹیسٹوں کے بعد اسقاط ہو سکتی ہیں جب `--test-force-exit` عمل کو بند کر دیتا ہے۔ نوڈ کا [Windows libuv](https://github.com/nodejs/node/pull/61999) اس رن ٹائم حادثے کا پتہ دیتا ہے۔ ٹیسٹ کے دعوے اور رنر ایگزٹ چیک کو فعال رکھیں۔

- **گٹ**

### کلون اور انسٹال کریں۔

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

تنصیب کے لیے اس کے اپنے انحصار درخت کے ساتھ چیک آؤٹ کا استعمال کریں۔ CI کے npm ورژن سے ملنے کے لیے، [config/ci/toolchain.json](../../../config/ci/toolchain.json) میں پن کا استعمال کریں۔

`setup:dev` لاکڈ Bun ایگزیکیوٹیبل تیار کرتا ہے، انسٹال کردہ مقامی رن ٹائمز کی تصدیق کرتا ہے، `.env` ہم آہنگ کرتا ہے، اور ہسکی ہکس کو انسٹال کرتا ہے۔ مقامی طور پر انٹیگریشن سویٹ چلانے سے پہلے OpenCode قابل عمل تیار کریں۔

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### ماحولیاتی متغیرات

ٹیمپلیٹ سے `.env` بنانے یا گمشدہ اندراجات شامل کرنے کے لیے `npm run env:sync` چلائیں۔ یہ ایک نئے ماحول کے لیے مشین ID نمک پیدا کرتا ہے اور موجودہ اقدار کو محفوظ رکھتا ہے۔ سرور پہلے آغاز پر JWT اور API کلیدی راز فراہم کرتا ہے۔

ترقی کے لیے کلیدی متغیرات:

| متغیر                  | ترقیاتی ڈیفالٹ           | تفصیل                                                                                                          |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | سرور پورٹ                                                                                                      |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | فرنٹ اینڈ کے لیے بیس URL                                                                                       |
| `JWT_SECRET`           | (شروع کے وقت پیدا ہوا)   | JWT دستخط کرنے کا راز                                                                                          |
| `INITIAL_PASSWORD`     | _(غیر سیٹ)_              | اختیاری پہلے بوٹ پاس ورڈ؛ آن بورڈنگ وزرڈ کے لیے غیر سیٹ چھوڑ دیں (آف لوپ بیک لاگ ان میں ایک بار بوٹسٹریپ ٹوکن) |
| `APP_LOG_LEVEL`        | `info`                   | لاگ وربوسٹی لیول                                                                                               |

### ڈیش بورڈ کی ترتیبات

ڈیش بورڈ ان خصوصیات کے لیے UI ٹوگلز فراہم کرتا ہے جنہیں ماحولیاتی متغیرات کے ذریعے بھی ترتیب دیا جا سکتا ہے:

| مقام کی ترتیب          | ٹوگل کریں۔       | تفصیل                              |
| ---------------------- | ---------------- | ---------------------------------- |
| ترتیبات → اعلی درجے کی | ڈیبگ موڈ         | ڈیبگ ریکوسٹ لاگز کو فعال کریں (UI) |
| ترتیبات → جنرل         | سائڈبار کی مرئیت | Show/hide سائڈبار سیکشنز           |

یہ ترتیبات ڈیٹا بیس میں محفوظ ہیں اور دوبارہ شروع ہونے پر برقرار رہتی ہیں، سیٹ ہونے پر env var ڈیفالٹس کو اوور رائیڈ کرتے ہیں۔

### مقامی طور پر چل رہا ہے۔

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

کنٹریبیوٹر بلڈ صرف کمپائل کی توثیق کرتا ہے: یہ اسٹینڈ اسٹون ڈسٹری بیوشن کو اکٹھا نہیں کرتا یا اختیاری مقامی پیکیجنگ اثاثے نہیں بناتا۔ جب آپ کو بھیجنے کے قابل بنڈل کی توثیق کرنے کی ضرورت ہو تو باقاعدہ پروڈکشن بلڈ استعمال کریں۔

### آؤٹ پٹ لے آؤٹ بنائیں

| ڈائرکٹری  | مشمولات                                                                    | ٹریک کیا گیا۔ |
| --------- | -------------------------------------------------------------------------- | ------------- |
| `src/`    | درخواست کا ذریعہ (TypeScript / TSX)                                        | جی ہاں        |
| `.build/` | انٹرمیڈیٹس — `next build` آؤٹ پٹ (gitignored, `distDir = .build/next`)     | نہیں          |
| `dist/`   | بھیجنے کے قابل بنڈل — `assembleStandalone` کے ذریعے جمع کیا گیا (gitigned) | نہیں          |

تعمیراتی پائپ لائن ایک واحد پاس ہے:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` اس کے علاوہ پہلے دونوں ڈائرکٹریوں کو صاف کرتا ہے اور `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) کو بطور ڈیپلائی انٹیگریٹی سینٹینل لکھتا ہے۔

`npm run build:contributor` بیک اینڈ اونلی بلڈ پروفائل استعمال کرتا ہے۔ یہ عمارت کے دوران ڈیش بورڈ UI فائلوں کو عارضی طور پر اسٹب کرتا ہے، API روٹ ہینڈلرز کو رکھتا ہے، اور تعمیر کے بعد اصل فائلوں کو بحال کرتا ہے۔ ڈیش بورڈ UI متاثر کرنے والی تبدیلیوں یا مکمل ریلیز کی توثیق کے لیے `npm run build` استعمال کریں۔ شراکت دار پروفائل ریلیز کی تعمیر کا متبادل نہیں ہے۔

> **VPS تعیناتی نوٹ:** ریموٹ امیج ڈائرکٹری `/usr/lib/node_modules/omniroute/app/` میں کوئی تبدیلی نہیں ہے۔ تعیناتی کی مہارتیں اس میں `dist/` کے مواد کو rsync کرتی ہیں۔ صرف ان ریپو بلڈ آؤٹ پٹ پاتھ منتقل ہوا (`app/` → `dist/`)۔

ڈیفالٹ URLs:

- **ڈیش بورڈ** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git ورک فلو

> ⚠️ **کبھی بھی براہِ راست `main` میں commit نہ کریں۔** ہمیشہ feature branches استعمال کریں۔
>
> **PR کی بنیاد:** فعال `release/vX.Y.Z` برانچ کو ہدف بنائیں (`main` کو نہیں)۔ ہر ریلیز کے لیے علیحدہ برانچ + شپ کرتے وقت tag کے ماڈل کے لیے
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) دیکھیں۔

```bash
# فعال ریلیز کے تازہ ترین سرے سے برانچ بنائیں (مثال: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... تبدیلیاں کریں ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 کے ساتھ Pull Request کھولیں
```

### برانچ کا نام رکھنا

| سابقہ       | مقصد                    |
| ----------- | ----------------------- |
| `feat/`     | نئی خصوصیات             |
| `fix/`      | بگ کی اصلاحات           |
| `refactor/` | کوڈ کی تنظیمِ نو         |
| `docs/`     | دستاویزات میں تبدیلیاں  |
| `test/`     | ٹیسٹس میں اضافے/اصلاحات |
| `chore/`    | ٹولنگ، CI، dependencies |

### Commit پیغامات

[Conventional Commits](https://www.conventionalcommits.org/) کی پیروی کریں:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

دائرۂ کار (v3.8): `db`، `sse`، `oauth`، `dashboard`، `api`، `cli`، `docker`، `ci`، `mcp`، `a2a`، `memory`، `skills`، `cloud-agent`، `guardrails`، `compression`، `auto-combo`، `resilience`، `providers`، `executors`، `translator`، `domain`، `authz`۔

---

## رننگ ٹیسٹ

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

کوریج نوٹس:

- `npm run test:coverage` `c8` چلانے سے پہلے `coverage/` صاف کرتا ہے۔ یہ مین یونٹ ٹیسٹ سوٹ کے لیے سورس کوریج کی پیمائش کرتا ہے، اس میں `tests/**` شامل نہیں ہے، اور `open-sse/**` شامل ہے۔
- اس کے `--check-coverage` جھنڈے 60% statements/lines/functions/branches. کو نافذ کرتے ہیں یہ [`AGENTS.md`](../../../AGENTS.md) میں ہارڈ رول 9 کی مطلق منزل ہے، نہ کہ وہ بار جو پل کی درخواست کا فیصلہ کرتی ہے۔
- بلاکنگ بار کوریج ریچیٹ ہے: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) میں `coverage.*` میٹرکس، CI کے ذریعے پرکھا جاتا ہے** کوریج** چیک کریں اس فائل سے موجودہ اقدار پڑھیں، کسی دستاویز سے نہیں: ریلیز انہیں `npm run quality:ratchet -- --update` کے ساتھ سخت کرتی ہے۔ ایک دوڑ جو 60% منزل سے گزرتی ہے پھر بھی شافٹ کو ناکام کر سکتی ہے۔
- ایک عام ڈیولپمنٹ مشین پر یک سنگی `npm run test:coverage` ختم نہیں ہو سکتا۔ پورا سویٹ خام V8 کوریج کے دسیوں گیگا بائٹس لکھتا ہے، اور `c8` رن کے اختتام پر اس سب کو فولڈ کر دیتا ہے۔ CI اسے اس طرح نہیں چلاتا ہے۔ ہر یونٹ شارڈ اپنی کوریج کو فولڈ کرتا ہے، اور کوریج جاب شارڈ کے نتائج کو ایک رپورٹ میں جوڑتا ہے ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ، سیکشنز "یونٹ کوریج: ضم شدہ فی شارڈ" اور "کوریج ریچیٹ `test-coverage` میں چلتا ہے")۔
- پل کی درخواست کا فیصلہ کرنے والے نتیجہ کو پڑھنے کے لیے، اسے کھولیں۔** کوریج** چیک کریں کام کا خلاصہ کوریج کی رپورٹ اور ریچیٹ کا نتیجہ رکھتا ہے، اور `coverage-report` آرٹفیکٹ `coverage-summary.json` اور `coverage-report.md` رکھتا ہے۔ کام صرف اس وقت چلتا ہے جب ہر یونٹ شارڈ بھاگ کر گزر جاتا ہے۔ ڈرافٹ پل کی درخواست پر، پل کی درخواست پر CI درجہ بندی کرتا ہے کہ کوڈ میں کوئی تبدیلی نہیں ہوئی، یا سرخ شارڈ کے بعد،** کوریج** بغیر کسی خلاصے یا نمونے کے دکھاتا ہے نان ڈرافٹ پل درخواست پر جو کوڈ کو تبدیل کرتی ہے اور اسے اس ذخیرے کی ایک شاخ سے کھولا گیا تھا۔**PR کوریج تبصرہ** نوکری ایک تبصرہ کے طور پر رپورٹ پوسٹ کرتی ہے۔ جب کوریج نہیں چلی، تو اس تبصرہ میں کہا گیا ہے کہ کوریج کا نمونہ دستیاب نہیں تھا۔
- اگر PR `src/`، `open-sse/`، `electron/`، یا `bin/` میں پروڈکشن کوڈ کو تبدیل کرتا ہے، تو اسے اسی PR میں خودکار ٹیسٹ شامل کرنا یا اپ ڈیٹ کرنا چاہیے۔
- `npm run coverage:report` تازہ ترین کوریج رن سے تفصیلی فائل بہ فائل رپورٹ پرنٹ کرتا ہے۔
- `npm run test:coverage:legacy` تاریخی موازنہ کے لیے پرانے میٹرک کو محفوظ رکھتا ہے۔
- مرحلہ وار کوریج میں بہتری کے روڈ میپ کے لیے `docs/ops/COVERAGE_PLAN.md` دیکھیں

### درخواست کی ضروریات کو ھیںچو

PR کھولنے سے پہلے، [کنٹریبیوشن گولڈن پاتھ کا](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) استعمال کریں تاکہ آپ نے جو تبدیل کیا ہے اس کے لیے فوکسڈ لوپ کو چلائیں۔ مکمل یونٹ سوٹ ( CI میں شارڈڈ، [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) دیکھیں)، Vitest، کوریج فلور اور ریچیٹ (اوپر "کوریج نوٹس" دیکھیں)، اور پروڈکشن کی تعمیر CI کی ذمہ داری ہے — انہیں مقامی طور پر چلانا کوئی اشارہ نہیں دیتا ہے کہ PR چیک آپ کو پہلے سے نہیں دے گا، اور چھوٹی مشینوں پر یہ #8084 کر سکتا ہے:

- ان ٹیسٹ فائلوں کو چلائیں جو آپ کی تبدیلی کا احاطہ کرتی ہیں: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` چلائیں۔
- جب بھی پروڈکشن کوڈ تبدیل ہوتا ہے اسی PR میں خودکار ٹیسٹ شامل کریں یا اپ ڈیٹ کریں۔
- `node:test` فائلوں میں، ہر اعلی سطحی `await` (جیسے `await import(...)`) کو پہلے `test()` / `describe()` سے پہلے رکھیں: `--test-force-exit` کے تحت، اس کے بعد رجسٹرڈ ٹیسٹ خاموشی سے کبھی نہیں چل سکتے (#18045؛ `npm run check:test-tla-order` کے ذریعے نافذ کردہ)
- پروڈکشن کوڈ تبدیل ہونے پر تبدیل شدہ یا شامل کردہ ٹیسٹ فائلوں کو PR کی تفصیل میں شامل کریں۔
- SonarQube نتیجہ PR پر چیک کریں جب پروجیکٹ کے راز CI میں کنفیگر ہوں

موجودہ ٹیسٹ کی حیثیت:** 122 یونٹ ٹیسٹ فائلیں۔** کورنگ:

- فراہم کنندہ مترجم اور فارمیٹ کی تبدیلی
- شرح محدود، سرکٹ بریکر، اور لچک
- سیمنٹک کیش، آئیڈیمپوٹینسی، پروگریس ٹریکنگ
- ڈیٹا بیس آپریشنز اور اسکیما (21 DB ماڈیولز)
- OAuth بہاؤ اور تصدیق
- API اختتامی نقطہ کی توثیق (Zod v4)
- MCP سرور ٹولز اور اسکوپ انفورسمنٹ
- میموری اور ہنر کے نظام

---

## کوڈ کا انداز

- **ESLint** — commit کرنے سے پہلے `npm run lint` چلائیں
- **Prettier** — commit کے وقت `lint-staged` کے ذریعے خودکار طور پر فارمیٹ کیا جاتا ہے (2 spaces، semicolons، double quotes، 100 حروف کی چوڑائی، es5 trailing commas)
- **TypeScript** — تمام `src/` کوڈ `.ts`/`.tsx` استعمال کرتا ہے؛ `open-sse/` میں `.ts`/`.js` استعمال ہوتے ہیں؛ TSDoc (`@param`، `@returns`، `@throws`) کے ساتھ دستاویز کریں
- **`eval()` ممنوع ہے** — ESLint، `no-eval`، `no-implied-eval`، `no-new-func` نافذ کرتا ہے
- **Zod validation** — تمام API input validation کے لیے Zod v4 schemas استعمال کریں
- **نام رکھنے کا طریقہ**: فائلیں = camelCase/kebab-case، components = PascalCase، constants = UPPER_SNAKE

### خرابیوں کو سنبھالنا / خالی catch blocks

کبھی بھی کسی `catch` کو بغیر وضاحت کے نہ چھوڑیں۔ اسے درج ذیل دو اقسام میں سے کسی ایک میں
درجہ بند کریں (یہ سخت اصول "SSE streams میں خرابیوں کو کبھی خاموشی سے نظر انداز نہ کریں"
کو عملی شکل دیتا ہے):

- **دانستہ (ہماری اپنی best-effort cleanup/telemetry)** — یہاں ناکامی متوقع اور بے ضرر
  ہے؛ وجہ بتانے کے لیے ایک سطری comment شامل کریں، logging نہ کریں (ہر request پر logging سے پیدا
  ہونے والے شور سے یہ اصول بچاتا ہے)۔

  ```ts
  } catch {} // کلائنٹ کے منقطع ہونے کے بعد پہلے سے بند controller کو بند کرنا متوقع ہے
  ```

- **لاگ ہونا چاہیے (بیرونی/caller کی فراہم کردہ code، یا نظر انداز کرنے سے control flow تبدیل ہوتا ہو)** — `catch`
  برقرار رکھیں (اسے کبھی stream میں خلل نہ ڈالنے دیں)، لیکن سیاق و سباق کے ساتھ `console.debug`/`warn` جاری کریں تاکہ
  ناکامی کا پتا چل سکے۔

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback میں خرابی:", e);
  }
  ```

عملی مثالوں کے لیے `open-sse/utils/stream.ts` اور `open-sse/utils/streamHandler.ts` دیکھیں۔

---

## پروجیکٹ کا ڈھانچہ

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

## نیا پرووائیڈر شامل کرنا

### مرحلہ 1: پرووائیڈر کانسٹینٹس رجسٹر کریں

`src/shared/constants/providers.ts` میں شامل کریں — ماڈیول لوڈ ہوتے وقت Zod کے ذریعے توثیق کی جاتی ہے۔

### مرحلہ 2: ایگزیکیوٹر شامل کریں (اگر حسبِ ضرورت منطق درکار ہو)

بنیادی ایگزیکیوٹر کو وسعت دیتے ہوئے `open-sse/executors/your-provider.ts` میں ایگزیکیوٹر بنائیں۔

### مرحلہ 3: ٹرانسلیٹر شامل کریں (اگر فارمیٹ OpenAI کا نہ ہو)

`open-sse/translator/` میں درخواست/جواب کے ٹرانسلیٹر بنائیں۔

### مرحلہ 4: OAuth کنفیگریشن شامل کریں (اگر OAuth پر مبنی ہو)

OAuth اسناد `src/lib/oauth/constants/oauth.ts` میں اور سروس `src/lib/oauth/services/` میں شامل کریں۔

اگر اپ اسٹریم پرووائیڈر اپنے عوامی CLI / براؤزر بنڈل میں عوامی OAuth `client_id`/سیکرٹ یا Firebase Web API کلید تقسیم کرتا ہے، تو اسے اسٹرنگ لٹرل کے طور پر **ہرگز** شامل نہ کریں۔ `open-sse/utils/publicCreds.ts` سے `resolvePublicCred()` استعمال کریں اور `EMBEDDED_DEFAULTS` میں ماسک شدہ بائٹ اندراج شامل کریں۔ مکمل لازمی طریقۂ کار کی دستاویز [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) میں موجود ہے۔

ہینڈلرز/ایگزیکیوٹرز کے اندر، کلائنٹ تک پہنچنے والے خرابی کے پیغامات کو `open-sse/utils/error.ts` سے `buildErrorBody()` / `sanitizeErrorMessage()` کے ذریعے گزارنا لازمی ہے — خام `err.stack` یا `err.message` کو کبھی بھی Response باڈی میں شامل نہ کریں۔ [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) دیکھیں۔

### مرحلہ 5: ماڈلز رجسٹر کریں

`open-sse/config/providerRegistry.ts` میں ماڈل کی تعریفیں شامل کریں۔

### مرحلہ 6: ٹیسٹس شامل کریں

`tests/unit/` میں یونٹ ٹیسٹس لکھیں جو کم از کم درج ذیل کا احاطہ کریں:

- پرووائیڈر کی رجسٹریشن
- درخواست/جواب کی ترجمانی
- خرابیوں سے نمٹنا

---

## 10 منٹ میں مفت پلان طے کریں۔

1. فراہم کنندہ کا آفیشل صفحہ کھولیں۔ اس جملے یا JSON فیلڈ کو کاپی کریں جو تبدیلی کو ظاہر کرتا ہے۔
2. `open-sse/config/freeModelCatalog.data.ts` میں قطار تلاش کریں۔ `monthlyTokens`، `freeType`، یا IDs کو ضرورت کے مطابق اپ ڈیٹ کریں۔ `// evidence:` تبصرہ کو URL، تاریخ، اور اقتباس کے ساتھ اپ ڈیٹ کریں۔ `FREE_CATALOG_CURATED_AT` اس تاریخ پر سیٹ کریں جب آپ نے ماخذ کو چیک کیا تھا۔
3. ایک قطار کے لیے جو اب بھی مفت رسائی فراہم کرتی ہے، مددگار کو اپ ڈیٹ کردہ فراہم کنندہ اور ماڈل IDs اور آفیشل سورس URL کے ساتھ چلائیں۔

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   JSON `config/quality/free-catalog-evidence.json` میں `evidence` صف میں شامل کریں، اس قطار کے لیے کسی بھی اندراج کی جگہ لے لیں۔ اگر درخواست کی جائے تو ہر `TODO` ماخذ کے اقتباس، خلاصہ، حدود، اور اپنا نام یا GitHub ہینڈل سے بھریں۔ اگر موجود ہو تو قطار کی پرانی کلید کو `debt` سے ہٹا دیں۔ ماڈل IDs کے ان باسی ریکارڈز کو ہٹا دیں جنہیں ہٹا دیا گیا تھا، نام تبدیل کیا گیا تھا یا `discontinued` کو نشان زد کیا گیا تھا۔

4. اسی PR میں، فراہم کنندہ کی تحقیقات کو `scripts/quality/catalog-drift/manifest.json` میں اپ ڈیٹ کریں۔ متوقع جملہ یا JSON دعوی، `excerpt.sha256_16`، اور `backs` جیسا کہ قابل اطلاق اپ ڈیٹ کریں۔ اگر فراہم کنندہ کے پاس کوئی نہیں ہے تو تحقیقات شامل کریں۔ کسی صفحہ پر عوامی GET یا فراہم کنندہ کے اپنے ڈومین پر API استعمال کریں۔ اگر آج کا ماخذ کیٹلاگ سے متصادم ہے اور درست کرنے کے لیے انتظار کرنا پڑتا ہے تو اسے چھپانے کے لیے `backs` تبدیل نہ کریں۔ مسئلہ میں اور PR تفصیل میں کہیں۔ اگر کسی مسئلے کے مکمل ہونے کے بعد بھی پروب اسی تبدیلی کا پتہ لگاتا ہے، تو ڈٹیکٹر تبصرہ کرتا ہے کہ پروب اب بھی پرانی بیس لائن دیکھتی ہے۔
5. دونوں چیک چلائیں۔

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR کھولیں اور اس کی تفصیل میں `Closes #<issue>` شامل کریں۔

[مفت پلان میں تبدیلی کی اطلاع دیں](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml) ۔ جب ایشو رائٹنگ کو فعال کیا جاتا ہے، ڈیلی ڈیٹیکٹر `catalog-drift` مسائل کھولتا ہے جسے کوئی بھی اٹھا سکتا ہے۔

---

## پُل ریکویسٹ چیک لسٹ

- [ ] ٹیسٹس کامیاب ہوں (`npm test`)
- [ ] لِنٹنگ کامیاب ہو (`npm run lint`)
- [ ] بِلڈ کامیاب ہو (`npm run build`)
- [ ] نئے عوامی فنکشنز اور انٹرفیسز کے لیے TypeScript ٹائپس شامل کی گئی ہوں
- [ ] کوئی ہارڈ کوڈ شدہ راز یا فال بیک اقدار نہ ہوں
- [ ] عوامی اپ اسٹریم اسناد `resolvePublicCred()` کے ذریعے شامل کی گئی ہوں ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) دیکھیں)، کبھی بھی لِٹرلز کے طور پر نہیں
- [ ] خرابی کے جوابات `buildErrorBody()` / `sanitizeErrorMessage()` کے ذریعے بھیجے جائیں — جوابی باڈیز میں خام اسٹیک ٹریسز نہ ہوں ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) دیکھیں)
- [ ] شیل کمانڈز (`exec` / `spawn`) رن ٹائم اقدار کو اسٹرنگ انٹرپولیشن کے بجائے `env` کے ذریعے منتقل کریں
- [ ] تمام اِن پٹس کی Zod اسکیماؤں کے ذریعے توثیق کی گئی ہو
- [ ] صارف کو نظر آنے والی تبدیلیوں کے لیے `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` کے تحت چینج لاگ **فریگمنٹ** شامل کیا گیا ہو ([`changelog.d/README.md`](../../../changelog.d/README.md) دیکھیں) — `CHANGELOG.md` میں براہِ راست ترمیم **نہ** کریں؛ فریگمنٹس کو ریلیز کے وقت یکجا کیا جاتا ہے اور ان میں مختلف پُل ریکویسٹس کے درمیان کبھی تنازع نہیں ہوتا
- [ ] دستاویزات اپ ڈیٹ کی گئی ہوں (اگر قابلِ اطلاق ہو)
- [ ] کوئی نیا CodeQL / Secret-Scanning الرٹ نہ کھلا ہو، یا ہر الرٹ کو متعلقہ `docs/security/` دستاویز کا حوالہ دیتے ہوئے تکنیکی جواز کے ساتھ مسترد کیا گیا ہو
- [ ] چائلڈ پراسیسز شروع کرنے والے روٹس (`/api/mcp/`، `/api/cli-tools/runtime/`) کو `src/server/authz/routeGuard.ts` میں `isLocalOnlyPath()` کے طور پر درجہ بند کیا گیا ہو — [سخت اصول #15](docs/security/ROUTE_GUARD_TIERS.md) دیکھیں
- [ ] کمٹ پیغامات میں AI/بوٹ کے `Co-authored-by` ٹریلرز نہ ہوں (سخت اصول #16) — جن انسانی معاونین کا کام دوبارہ استعمال کیا گیا ہو، انہیں معیاری `Co-authored-by: Name <email>` ٹریلرز کے ذریعے کریڈٹ دیا جائے

---

## ریلیز کرنا

ریلیزز کا انتظام `/generate-release` ورک فلو کے ذریعے کیا جاتا ہے۔ جب نئی GitHub Release بنائی جاتی ہے، تو پیکیج GitHub Actions کے ذریعے **خودکار طور پر npm پر شائع ہو جاتا ہے**۔

VPS پر ڈیپلائمنٹ کے لیے، `npm run build` کے بجائے `npm run build:release` استعمال کریں — یہ مکمل طور پر نئے سرے سے
بلڈ کرتا ہے، بنڈل کو `dist/` میں مرتب کرتا ہے، اور `dist/BUILD_SHA` سینٹینل لکھتا ہے۔
پھر `/deploy-vps-*-cc` اسکلز استعمال کریں، جو `dist/` کو rsync کے ذریعے ریموٹ `app/` ڈائریکٹری میں منتقل کرتی ہیں۔

---

## مدد حاصل کرنا

- **فن تعمیر** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) دیکھیں
- **API حوالہ** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) دیکھیں
- **سیکیورٹی دستاویزات** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **آپریشن دستاویزات** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **مسائل** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
