# Contributing to OmniRoute (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## راه اندازی توسعه

### پیش نیازها

- **Node.js** `>=22.22.2 <23` یا `>=24.0.0 <27` (توصیه می شود: 24 LTS)
- **npm** 10 +

> **Windows با نود 24:** از انتشار پچ 24 LTS فعلی (حداقل 24.20.0) استفاده کنید. هنگامی که `--test-force-exit` فرآیند را می بندد، نسخه های قبلی می توانند پس از آزمایش های موفقیت آمیز لغو شوند. [رفع Windows libuv](https://github.com/nodejs/node/pull/61999) Node به این خرابی زمان اجرا میپردازد. اظهارات آزمون و بررسی های خروج دونده را فعال نگه دارید.

- **Git**

### شبیه سازی و نصب

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

برای نصب از یک پرداخت با درخت وابستگی خاص خود استفاده کنید. برای مطابقت با نسخه npm CI، از پین در [config/ci/toolchain.json](../../../config/ci/toolchain.json) استفاده کنید.

`setup:dev` فایل اجرایی Bun قفل شده را آماده میکند، زمانهای اجرا بومی نصبشده را تأیید میکند، `.env` را همگامسازی میکند و قلابهای Husky را نصب میکند. قبل از اجرای لوکال مجموعه ادغام، فایل اجرایی OpenCode را آماده کنید.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### متغیرهای محیطی

`npm run env:sync` را اجرا کنید تا `.env` از الگو ایجاد کنید یا ورودی های گم شده را اضافه کنید. این نمک ID ماشین را برای یک محیط جدید تولید می کند و مقادیر موجود را حفظ می کند. سرور اسرار کلید JWT و API را در اولین شروع ارائه می کند.

متغیرهای کلیدی توسعه:

| متغیر                  | پیش فرض توسعه                   | توضیحات                                                                                                                            |
| ---------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                         | پورت سرور                                                                                                                          |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`        | پایه URL برای frontend                                                                                                             |
| `JWT_SECRET`           | (تولید شده در هنگام راه اندازی) | رمز امضای JWT                                                                                                                      |
| `INITIAL_PASSWORD`     | _(تنظیم نشده)_                  | رمز عبور اختیاری برای اولین بار بوت. برای جادوگر ورود به حالت تنظیم نشده رها کنید (توکن بوت استرپ یک بار در گزارشهای خارج از حلقه) |
| `APP_LOG_LEVEL`        | `info`                          | سطح پرحرفی ورود به سیستم                                                                                                           |

### تنظیمات داشبورد

داشبورد کلیدهای UI را برای ویژگی هایی ارائه می دهد که می توانند از طریق متغیرهای محیطی نیز پیکربندی شوند:

| تنظیم مکان        | تغییر وضعیت دهید | توضیحات                                      |
| ----------------- | ---------------- | -------------------------------------------- |
| تنظیمات → پیشرفته | حالت اشکال زدایی | فعال کردن گزارش های درخواست اشکال زدایی (UI) |
| تنظیمات → عمومی   | نمای نوار کناری  | بخش های نوار کناری Show/hide                 |

این تنظیمات در پایگاه داده ذخیره میشوند و در طول راهاندازی مجدد باقی میمانند و در صورت تنظیم، پیشفرض env var را لغو میکنند.

### در حال اجرا به صورت محلی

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

ساخت مشارکت کننده فقط اعتبارسنجی کامپایل را انجام می دهد: توزیع مستقل را جمع آوری نمی کند یا دارایی های بسته بندی بومی اختیاری را نمی سازد. زمانی که نیاز به تأیید اعتبار بسته قابل حمل دارید، از ساخت تولید معمولی استفاده کنید.

### طرح بندی خروجی بسازید

| دایرکتوری | مطالب                                                                             | پیگیری شد |
| --------- | --------------------------------------------------------------------------------- | --------- |
| `src/`    | منبع برنامه (TypeScript / TSX)                                                    | بله       |
| `.build/` | خروجی — `next build` واسطه (gitignored، `distDir = .build/next`)                  | خیر       |
| `dist/`   | بسته نرم افزاری قابل حمل — مونتاژ شده توسط `assembleStandalone` (با نادیده گرفتن) | خیر       |

خط لوله ساخت یک گذر است:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` علاوه بر این ابتدا هر دو دایرکتوری را پاک می کند و `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) را به عنوان یک Deploy integrity Sentinel می نویسد.

`npm run build:contributor` از نمایه ساخت فقط باطن استفاده می کند. در حین ساخت، فایلهای UI داشبورد را موقتاً خرد میکند، کنترلکنندههای مسیر API را نگه میدارد و فایلهای اصلی را پس از ساخت بازیابی میکند. `npm run build` برای تغییراتی که بر داشبورد UI تأثیر میگذارد یا برای تأیید اعتبار کامل نسخه استفاده کنید. نمایه مشارکت کننده جایگزینی برای نسخه انتشار نیست.

> **VPS deploy یادداشت:** دایرکتوری تصویر راه دور `/usr/lib/node_modules/omniroute/app/` بدون تغییر است. Deploy skills محتویات `dist/` را در آن همگام سازی می کند. فقط مسیر خروجی ساخت in-repo منتقل شد (`app/` → `dist/`).

URLs پیش فرض:

- **داشبورد** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## گردشکار Git

> ⚠️ **هرگز مستقیماً روی `main` کامیت نکنید.** همیشه از شاخههای ویژگی استفاده کنید.
>
> **شاخهٔ پایهٔ PR:** شاخهٔ فعال `release/vX.Y.Z` را هدف قرار دهید (نه `main`). برای آشنایی با
> مدل یک انتشار برای هر شاخه + برچسبگذاری هنگام عرضه، به
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) مراجعه کنید.

```bash
# از انتهای شاخهٔ انتشار فعال، شاخه بسازید (مثال: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... تغییرات را اعمال کنید ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# یک Pull Request با base = release/v3.8.49 باز کنید
```

### نامگذاری شاخهها

| پیشوند      | کاربرد                  |
| ----------- | ----------------------- |
| `feat/`     | ویژگیهای جدید           |
| `fix/`      | رفع باگها               |
| `refactor/` | بازسازی ساختار کد       |
| `docs/`     | تغییرات مستندات         |
| `test/`     | افزودن/اصلاح تستها      |
| `chore/`    | ابزارها، CI و وابستگیها |

### پیامهای کامیت

از [Conventional Commits](https://www.conventionalcommits.org/) پیروی کنید:

```
feat: افزودن قطعکنندهٔ مدار برای فراخوانیهای ارائهدهنده
fix: رفع حالت مرزی اعتبارسنجی کلید محرمانهٔ JWT
docs: بهروزرسانی SECURITY.md با محافظت از PII
test: افزودن تستهای واحد مشاهدهپذیری
refactor(db): یکپارچهسازی جدولهای محدودیت نرخ
```

دامنهها (v3.8): `db`، `sse`، `oauth`، `dashboard`، `api`، `cli`، `docker`، `ci`، `mcp`، `a2a`، `memory`، `skills`، `cloud-agent`، `guardrails`، `compression`، `auto-combo`، `resilience`، `providers`، `executors`، `translator`، `domain`، `authz`.

---

## در حال اجرا تست ها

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

یادداشت های پوشش:

- `npm run test:coverage` قبل از اجرای `c8` `coverage/` را پاک می کند. پوشش منبع را برای مجموعه آزمایشی واحد اصلی اندازهگیری میکند، `tests/**` استثنا نمیکند و `open-sse/**` را شامل میشود.
- پرچمهای `--check-coverage` آن 60% statements/lines/functions/branches. را اعمال میکنند که کف مطلق قانون 9 در [`AGENTS.md`](../../../AGENTS.md) است، نه نواری که درخواست کشش را تعیین میکند.
- نوار مسدود کننده ضامن پوشش است: معیارهای `coverage.*` در [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ، توسط CI قضاوت می شود** پوشش** بررسی کنید. مقادیر فعلی را از آن فایل بخوانید، نه از یک سند: نسخه آنها را با `npm run quality:ratchet -- --update` سفت می کند. دویدنی که از کف 60 درصدی عبور می کند همچنان می تواند ضامن دار را خراب کند.
- در یک ماشین توسعه معمولی، `npm run test:coverage` یکپارچه ممکن است تمام نشود. کل مجموعه دهها گیگابایت پوشش خام V8 مینویسد و `c8` همه آن را در پایان اجرا تا میکند. CI آن را به این صورت اجرا نمی کند. هر تکه واحد پوشش خود را تا می کند، و کار پوشش نتایج خرد را در یک گزارش ترکیب می کند ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ، بخش های "پوشش واحد: ادغام شده به ازای هر خرده" و "جغجغه پوشش در `test-coverage` اجرا می شود").
- برای خواندن نتیجه ای که یک درخواست کشش را تعیین می کند، آن را باز کنید** پوشش** بررسی کنید. خلاصه کار حاوی گزارش پوشش و نتیجه جغجغه است و مصنوع `coverage-report` دارای `coverage-summary.json` و `coverage-report.md` است. این کار فقط زمانی اجرا می شود که هر قطعه واحد اجرا شود و عبور کند. در یک درخواست کشش پیش نویس، در یک درخواست کشش، CI به عنوان بدون تغییر کد طبقه بندی می شود، یا بعد از یک قطعه قرمز،** پوشش** به صورت حذف شده، بدون خلاصه یا مصنوع نشان می دهد. در یک درخواست کشش غیر پیشنویس که کد را تغییر میدهد و از شعبهای از این مخزن باز میشود،** نظر پوشش PR** کار گزارش را به عنوان نظر ارسال می کند. وقتی Coverage اجرا نشد، آن نظر می گوید مصنوع پوشش در دسترس نبود.
- اگر PR کد تولید را در `src/`، `open-sse/`، `electron/` یا `bin/` تغییر دهد، باید تستهای خودکار را در همان PR اضافه یا بهروزرسانی کند.
- `npm run coverage:report` گزارش مفصل فایل به فایل را از آخرین اجرای پوشش چاپ می کند
- `npm run test:coverage:legacy` متریک قدیمی تر را برای مقایسه تاریخی حفظ می کند
- برای نقشه راه بهبود پوشش مرحلهای به `docs/ops/COVERAGE_PLAN.md` مراجعه کنید

### کشش درخواست مورد نیاز

قبل از باز کردن PR، از [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) برای اجرای حلقه متمرکز برای آنچه تغییر دادید استفاده کنید. مجموعه کامل واحد (در CI تقسیم شده است، [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ببینید)، Vitest، کف پوشش و ضامن دار (به "یادداشت های PR #8084 در بالا مراجعه کنید)، و ساخت تولید مسئولیت CI است —

- فایل های آزمایشی را که تغییرات شما را پوشش می دهند اجرا کنید: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` را اجرا کنید
- هر زمان که کد تولید تغییر کرد، آزمایشهای خودکار را در همان PR اضافه یا بهروزرسانی کنید
- در فایلهای `node:test` ، هر `await` سطح بالا (مانند `await import(...)`) را قبل از اولین `test()` / `describe()` قرار دهید: در زیر `--test-force-exit`، تستهایی که پس از ثبت آنها بهطور بیصدا ثبت میشوند، هرگز نمیتوانند اجرا شوند (#18045؛ اعمال شده توسط `npm run check:test-tla-order`)
- هنگام تغییر کد تولید، فایل های آزمایشی تغییر یافته یا اضافه شده را در توضیحات PR قرار دهید
- هنگامی که اسرار پروژه در CI پیکربندی شده است، نتیجه SonarQube را در PR بررسی کنید

وضعیت فعلی آزمون:** فایل تست 122 واحدی** پوشش:

- ارائه دهنده مترجم و تبدیل فرمت
- محدودیت نرخ، قطع کننده مدار و انعطاف پذیری
- حافظه پنهان معنایی، ناتوانی، ردیابی پیشرفت
- عملیات پایگاه داده و طرحواره (21 ماژول DB )
- جریان OAuth و احراز هویت
- اعتبار سنجی نقطه پایانی API (Zod v4)
- ابزارهای سرور MCP و اجرای محدوده
- سیستم های حافظه و مهارت ها

---

## سبک کدنویسی

- **ESLint** — پیش از commit کردن، `npm run lint` را اجرا کنید
- **Prettier** — هنگام commit از طریق `lint-staged` بهطور خودکار قالببندی میشود (۲ فاصله، نقطهویرگول، کوتیشن دوتایی، عرض ۱۰۰ کاراکتر، ویرگول انتهایی es5)
- **TypeScript** — تمام کدهای `src/` از `.ts`/`.tsx` استفاده میکنند؛ `open-sse/` از `.ts`/`.js` استفاده میکند؛ مستندسازی را با TSDoc (`@param`، `@returns`، `@throws`) انجام دهید
- **عدم استفاده از `eval()`** — ESLint قواعد `no-eval`، `no-implied-eval` و `no-new-func` را اعمال میکند
- **اعتبارسنجی Zod** — برای اعتبارسنجی تمام ورودیهای API از schemaهای Zod v4 استفاده کنید
- **نامگذاری**: فایلها = camelCase/kebab-case، کامپوننتها = PascalCase، ثابتها = UPPER_SNAKE

### مدیریت خطا / بلوکهای catch خالی

هرگز یک `catch` را بدون توضیح رها نکنید. آن را در یکی از دو دسته زیر طبقهبندی کنید (این کار، قاعده سختگیرانه «هرگز خطاهای جریانهای SSE را بیسروصدا نادیده نگیرید» را عملیاتی میکند):

- **عمدی (پاکسازی/تلهمتری best-effort خودمان)** — بروز خطا در اینجا مورد انتظار و بیضرر است؛ یک توضیح یکخطی درباره دلیل آن اضافه کنید و چیزی لاگ نکنید (این قرارداد از ایجاد نویز ناشی از لاگکردن هر درخواست جلوگیری میکند).

  ```ts
  } catch {} // بستن controllerای که پس از قطع اتصال کلاینت از قبل بسته شده است، مورد انتظار است
  ```

- **نیازمند لاگ (کد خارجی/ارائهشده توسط فراخواننده، یا حالتی که نادیدهگرفتن خطا جریان کنترل را تغییر میدهد)** — `catch` را حفظ کنید (هرگز اجازه ندهید جریان را مختل کند)، اما یک `console.debug`/`warn` همراه با اطلاعات زمینهای ثبت کنید تا خطا قابل کشف باشد.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

برای مشاهده نمونههای اعمالشده، به `open-sse/utils/stream.ts` و `open-sse/utils/streamHandler.ts` مراجعه کنید.

---

## ساختار پروژه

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

## افزودن یک ارائهدهنده جدید

### مرحله 1: ثبت ثابتهای ارائهدهنده

آنها را به `src/shared/constants/providers.ts` اضافه کنید — اعتبارسنجی با Zod هنگام بارگذاری ماژول انجام میشود.

### مرحله 2: افزودن اجراکننده (در صورت نیاز به منطق سفارشی)

یک اجراکننده در `open-sse/executors/your-provider.ts` ایجاد کنید که اجراکننده پایه را گسترش دهد.

### مرحله 3: افزودن مترجم (در صورت استفاده از قالبی غیر از OpenAI)

مترجمهای درخواست/پاسخ را در `open-sse/translator/` ایجاد کنید.

### مرحله 4: افزودن پیکربندی OAuth (در صورت مبتنی بودن بر OAuth)

اعتبارنامههای OAuth را در `src/lib/oauth/constants/oauth.ts` و سرویس را در `src/lib/oauth/services/` اضافه کنید.

اگر ارائهدهنده بالادستی یک OAuth `client_id`/secret عمومی یا کلید Firebase Web API را در CLI عمومی / بسته مرورگر خود توزیع میکند، **آن را بهصورت یک رشته ثابت در کد قرار ندهید**. از `resolvePublicCred()` در `open-sse/utils/publicCreds.ts` استفاده کنید و یک ورودی بایتی پوشاندهشده به `EMBEDDED_DEFAULTS` اضافه کنید. گردشکار الزامی کامل در [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) مستند شده است.

درون کنترلکنندهها/اجراکنندهها، پیامهای خطایی که به کلاینت میرسند باید از `buildErrorBody()` / `sanitizeErrorMessage()` در `open-sse/utils/error.ts` عبور کنند — هرگز `err.stack` یا `err.message` خام را در بدنه Response قرار ندهید. به [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) مراجعه کنید.

### مرحله 5: ثبت مدلها

تعریفهای مدل را به `open-sse/config/providerRegistry.ts` اضافه کنید.

### مرحله 6: افزودن آزمونها

آزمونهای واحد را در `tests/unit/` بنویسید که حداقل موارد زیر را پوشش دهند:

- ثبت ارائهدهنده
- ترجمه درخواست/پاسخ
- مدیریت خطا

---

## یک طرح رایگان را در 10 دقیقه برطرف کنید

1. صفحه رسمی ارائه دهنده را باز کنید. جمله یا قسمت JSON را که تغییر را نشان می دهد کپی کنید.
2. ردیف را در `open-sse/config/freeModelCatalog.data.ts` پیدا کنید. در صورت نیاز `monthlyTokens`، `freeType` یا IDs را به روز کنید. نظر `// evidence:` را با URL، تاریخ و نقل قول به روز کنید. `FREE_CATALOG_CURATED_AT` روی تاریخی که منبع را بررسی کردید تنظیم کنید.
3. برای ردیفی که هنوز دسترسی رایگان می دهد، Helper را با ارائه دهنده به روز شده و مدل IDs و منبع رسمی URL اجرا کنید.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   JSON را به آرایه `evidence` در `config/quality/free-catalog-evidence.json` اضافه کنید و هر ورودی برای آن ردیف را جایگزین کنید. در صورت درخواست، هر `TODO` با گزیده منبع، خلاصه، محدودیتها و نام خود یا دسته GitHub پر کنید. در صورت وجود کلید قدیمی ردیف را از `debt` بردارید. رکوردهای قدیمی مدل IDs را که حذف شده، تغییر نام داده یا `discontinued` علامت گذاری شده اند، حذف کنید.

4. در همان PR، کاوشگر ارائه دهنده را در `scripts/quality/catalog-drift/manifest.json` به روز کنید. عبارت مورد انتظار یا ادعای JSON ، `excerpt.sha256_16` و `backs` را در صورت لزوم بهروزرسانی کنید. اگر ارائه دهنده هیچ کاوشگری ندارد، یک پروب اضافه کنید. از GET عمومی برای یک صفحه یا API در دامنه خود ارائه دهنده استفاده کنید. اگر منبع امروز با کاتالوگ مغایرت دارد و رفع آن باید منتظر بماند، برای پنهان کردن آن، `backs` تغییر ندهید. در مسأله و در شرح PR بگو. اگر کاوشگر همچنان همان تغییر را پس از بسته شدن یک مشکل به عنوان تکمیل تشخیص دهد، آشکارساز اظهار می کند که کاوشگر همچنان خط پایه قدیمی را می بیند.
5. هر دو چک را اجرا کنید.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR را باز کنید و `Closes #<issue>` را به توضیحات آن اضافه کنید.

[تغییر یک طرح رایگان را گزارش دهید](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). هنگامی که نوشتن مشکل فعال است، آشکارساز روزانه مسائل `catalog-drift` را باز می کند که هر کسی می تواند آن را دریافت کند.

---

## چک لیست درخواست را بکشید

- [ ] آزمون قبولی (`npm test`)
- [ ] پاس های پرزدار (`npm run lint`)
- [ ] ساخت موفق می شود (`npm run build`)
- [ ] انواع TypeScript برای توابع و رابط های عمومی جدید اضافه شده است
- [ ] بدون اسرار کدگذاری شده یا مقادیر بازگشتی
- [ ] اعتبارنامه عمومی بالادستی که از طریق `resolvePublicCred()` جاسازی شده است (به [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) مراجعه کنید)، هرگز به صورت واقعی
- [ ] مسیر پاسخهای خطا از طریق `buildErrorBody()` / `sanitizeErrorMessage()` — بدون ردپای پشته خام در بدنههای پاسخ (به [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) مراجعه کنید)
- [ ] دستورات پوسته (`exec` / `spawn`) مقادیر زمان اجرا را از طریق `env` منتقل می کنند، نه از طریق درون یابی رشته ای
- [ ] همه ورودیها با طرحوارههای Zod تأیید شدند
- [ ] تغییرات** قطعه** برای تغییرات کاربر در زیر `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` اضافه شده است (به [`changelog.d/README.md`](../../../changelog.d/README.md) مراجعه کنید) — do** نه** `CHANGELOG.md` را مستقیماً ویرایش کنید. قطعات در زمان انتشار جمع می شوند و هرگز بین PRs تضاد ندارند
- [ ] اسناد به روز شده (در صورت وجود)
- [ ] هیچ هشدار CodeQL / اسکن مخفی جدیدی باز نشد، یا هر یک با توجیه فنی با ارجاع به سند `docs/security/` مربوطه رد شد
- [ ] مسیرهایی که فرآیندهای فرزند را ایجاد می کنند (`/api/mcp/`, `/api/cli-tools/runtime/`) طبقه بندی شده به عنوان `isLocalOnlyPath()` در `src/server/authz/routeGuard.ts` — به [قانون سخت #15](docs/security/ROUTE_GUARD_TIERS.md) مراجعه کنید.
- [ ] هیچ تریلر AI/bot `Co-authored-by` در پیامهای commit وجود ندارد (قانون سخت #16) همکاران انسانی — که کارشان دوباره استفاده میشود، دارای تریلرهای استاندارد `Co-authored-by: Name <email>` هستند

---

## انتشار

انتشارها از طریق گردشکار `/generate-release` مدیریت میشوند. هنگامی که یک GitHub Release جدید ایجاد شود، بسته از طریق GitHub Actions **بهطور خودکار در npm منتشر میشود**.

برای استقرار روی VPS، از `npm run build:release` (نه `npm run build`) استفاده کنید — این فرمان یک بازسازی پاک انجام میدهد، بسته را در `dist/` مونتاژ میکند و فایل نشانهگر `dist/BUILD_SHA` را مینویسد.
سپس از مهارتهای `/deploy-vps-*-cc` استفاده کنید که با استفاده از rsync، پوشهٔ `dist/` را به دایرکتوری راهدور `app/` منتقل میکنند.

---

## دریافت کمک

- **معماری** : رجوع به [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **مرجع API** : رجوع به [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **اسناد امنیتی** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **اسناد عملیاتی** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **مسائل** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
