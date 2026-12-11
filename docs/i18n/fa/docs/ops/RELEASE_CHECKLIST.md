# Release Checklist (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> جریان انتشار سادهشده که برای خودکارسازی از مهارتهای Claude Code بهره میگیرد.
>
> **صف/شاخه را بین انتشارها سبز نگه دارید:** به [RELEASE_GREEN.md](./RELEASE_GREEN.md) مراجعه کنید
> (خانوادهٔ `/green-prs` + `npm run check:release-green` + `/babysit` + اجرای شبانه).
> اجرای دورهای این فرایند — و بهویژه **پیش از** این چکلیست — باعث میشود PR انتشار از ابتدا سبز باشد.

## خلاصه

```bash
# 1. افزایش نسخه + تولید CHANGELOG (مهارت)
/version-bump-cc patch    # یا minor/major

# 2. اجرای دروازهٔ کیفیت بهصورت محلی
npm run check              # lint + تستها
npm run test:coverage      # دروازهٔ کامل پوشش (60/60/60/60)

# 3. ساخت و آزمون دود
npm run build
npm run test:e2e           # اختیاری، اما توصیهشده

# 4. تولید انتشار (مهارت)
/generate-release-cc

# 5. استقرار (مهارت)
/deploy-vps-both-cc        # یا akamai-cc / local-cc

# 6. ثبت شواهد انتشار (مهارت)
/capture-release-evidences-cc
```

## انتشار مورد اعتماد npm (پیشفرض از v3.8.51) — در صورت درخواست مرحلهای، با انتشار مستقیم بهعنوان پشتیبان

`npm-publish.yml` بهطور پیشفرض از **انتشار مورد اعتماد npm (OIDC)** استفاده میکند: job مربوط به
`stage-npm` (میزبانشده توسط GitHub)، توکن id مربوط به GitHub را با یک اعتبارنامه کوتاهمدت npm برای همان اجرا مبادله میکند — بدون توکن بلندمدت npm در secrets مخزن، بدون درخواست 2FA و با الصاق provenance.
این همان دور زدن تحریمهای npm است، اکنون که توکنهایی که 2FA را رد میکنند در حال بازنشستهشدن هستند؛
این روش جریان کاملاً خودکاری را که پروژه تا v3.8.48 داشت بازمیگرداند و در عین حال تضمین WS1.3 را حفظ میکند (توکن افشاشده بهتنهایی نمیتواند منتشر کند — اصلاً توکنی وجود ندارد).

**راهاندازی یکباره (مالک):** در npmjs.com → بسته `omniroute` → Settings → _Trusted
Publisher_ → GitHub: مالک `diegosouzapw`، مخزن `OmniRoute`، workflow
`npm-publish.yml` (environment: none). تا زمانی که این مورد ایجاد نشده باشد، مرحله خودکار با `ENEEDAUTH` شکست میخورد:
با `publish_mode=staged` (در ادامه) یا `direct` دوباره dispatch کنید.

برای اعتبارسنجی tarball و ماتریس نصب آن بدون انتشار، `npm-publish.yml` را روی ref کاندید با `dry_run=true` اجرا کنید. خلاصه اجرا، SHA-256 را ثبت میکند.

### انتشار مرحلهای (در صورت درخواست — `publish_mode=staged`)

workflow مربوط به npm-publish دیگر مستقیماً منتشر نمیکند: ابتدا tarball بستهبندیشده را
با (`check:pack-boot`) راهاندازی میکند و سپس `npm stage publish` را اجرا میکند — بایتهای دقیق
روی registry قرار میگیرند، اما **تا زمان تأیید مالک قابل نصب نیستند**. دروازه 2FA انسانی
به AFTER proof منتقل شده است، نه قبل از آن.

**روند مالک پس از سبز شدن workflow:**

1. `npm stage list omniroute` — شناسه stage را پیدا کنید (که در خلاصه workflow نیز چاپ میشود).
2. بایتهای مرحلهای را بررسی کنید (توصیه میشود): `npm stage download <id>`، سپس tarball
   دانلودشده را در یک پیشوند موقت نصب و آن را boot کنید (`npm run check:pack-boot` همین
   verdict مربوط به pack→install→boot را در CI خودکار میکند).
3. `npm stage approve <id>` — درخواست 2FA همان انتشار است. `npm stage reject <id>` آن را حذف میکند.
4. وضعیت پس از انتشار: تأییدکننده پس از انتشار (WS1.4 از برنامه v3.8.49)، نسخه
   منتشرشده را از registry عمومی در یک container پاک نصب و آن را boot میکند.

**پشتیبان اضطراری:** `workflow_dispatch` با `publish_mode=direct`، `npm publish` فوری قدیمی را
بازمیگرداند (فقط در صورتی استفاده شود که خود staging درست کار نکند؛ دلیل آن را ثبت کنید).

**سختسازی یکباره (مالک، npmjs.com):** Trusted Publisher مربوط به
`omniroute` را در حالت فقط stage پیکربندی کنید تا یک توکن بلندمدت افشاشده نتواند از هیچجا مستقیماً `npm publish` را اجرا کند — CI فقط میتواند stage کند؛ فقط 2FA مالک release را انجام میدهد.

**راهنمای artifact خراب (بدون تغییر):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"`
بهعنوان واکنش پیشفرض استفاده شود (در عرض چند دقیقه، قابل بازگشت)؛ `npm unpublish` فقط در بازه
72 ساعته/بدون وابسته و هرگز بهعنوان نخستین اقدام. Docker: هرگز یک tag نسخه را بازنویسی نکنید — rollback یعنی
اشارهدادن مجدد `latest` به آخرین digest سالم.

**`latest` در Docker Hub (الزامی برای هر انتشار پایدار SemVer):** workflow مربوط به
`docker-publish` باید **هر دو** `X.Y.Z` و، زمانی که `should-promote-latest.sh` تأیید میکند این نسخه بالاترین SemVer پایدار است، `:latest`
را با **همان digest** tag کند. پس از job: digest مربوط به `latest` در Hub باید برابر digest جدید
SemVer باشد و `last_updated` تغییر کرده باشد. `:latest` را روی build قدیمی باقی نگذارید، در حالی که یادداشتهای انتشار درباره اصلاحاتی صحبت میکنند که فقط روی git وجود دارند.
quickstartهای Compose از `:latest` استفاده میکنند؛ GitOps باید همچنان `X.Y.Z` را pin کند. به
[کانالهای انتشار Docker](../guides/DOCKER_GUIDE.md#release-channels) و #10317 مراجعه کنید.

**مخزن سازمانی Docker Hub (`cheaperinference/omniroute`):** Docker Hub نمیتواند
مخزنی را بین namespaceها جابهجا کند، بنابراین `diegosouzapw/omniroute` تاریخچه pull خود
و هر release را حفظ میکند و job مربوط به `mirror-org-dockerhub` در `docker-publish` هر نسخه منتشرشده (و `:latest` در صورت promote شدن) را از
`ghcr.io/cheaper-inference/omniroute` به مخزن سازمانی کپی میکند. این کار به secrets
`DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` نیاز دارد؛ بدون آنها job با یک هشدار «Docker Hub org
mirror skipped» سبز باقی میماند و registryهای دیگر بهطور عادی منتشر میشوند. برای انتشار یک نسخه منتشرشده در آنجا، بعداً **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** را با `version=X.Y.Z` (و `promote_latest` برای بالاترین نسخه پایدار) اجرا کنید: این کار imageهای موجود را کپی میکند و build مجددی انجام نمیدهد. نمای کلی Docker Hub آن مخزن بهصورت دستی تنظیم شده است:
APIای که آن را ویرایش میکند، Organization Access Tokenها را رد میکند.

همین workflow همچنین هر release را تا 2027-06-30 به بسته قدیمی GHCR
`ghcr.io/diegosouzapw/omniroute` کپی میکند تا نصبهایی که همچنان به آن pin شدهاند بهروزرسانی شوند؛
توضیحات index آن شامل «moved to `ghcr.io/cheaper-inference/omniroute`» است. این کار به
secret مربوط به `GHCR_LEGACY_TOKEN` نیاز دارد (یک personal access token کلاسیک متعلق به `diegosouzapw` با
`write:packages`)؛ بدون آن، آن job با هشدار «Legacy GHCR mirror skipped» رد میشود.

## مسیر سریع اصلاح فوری (برچسب `hotfix`)

یک PR با برچسب `hotfix` از ماتریس سنگین CI (آزمون E2E با ۹ شارد، رچت پوشش،
quality-gate، quality-extended) عبور میکند و گیتهای سریع و پُرسیگنال را نگه میدارد: ساخت،
شاردهای واحد، یکپارچهسازی، vitest، lint/typecheck، docs-sync، `check:pack-artifact`
و آزمون دودِ راهاندازی tarball (`check:pack-boot`). هدف: سبز شدن در ≤15min بهجای ~33min.

**سیاست ورود — هر چهار مورد الزامیاند (با الگوبرداری از مسیرهای اضطراری Chromium/VS Code/Node):**

1. **شدت**: محیط تولید خراب است — یک آرتیفکت منتشرشده هنگام راهاندازی کرش میکند / یک
   اصلاح امنیتی / همه کاربران نسخه تحت تأثیر هستند. «مهم» بهمعنای «خراب» نیست.
2. **اختیار**: فقط مالک مخزن برچسب `hotfix` را اعمال میکند. خودِ برچسب همان
   تأیید است — هرگز در یک PR کارزاری بهصورت خودسرویس از آن استفاده نکنید.
3. **شواهد**: بدنه PR به اجرای سنگین قبلی که کاملاً سبز بوده است (مجموعهای که
   jobهای ردشده دوباره اعتبارسنجی میکردند) و نیز آزمون خودِ اصلاح که ابتدا شکست خورده و سپس موفق شده، پیوند میدهد.
4. **دامنه**: فقط cherry-pick — حداقل اصلاح ممکن، بدون بازآرایی و بدون تغییرات جانبی.

سطح پوشش/رچت ردشده در اجرای کامل بعدی روی
شاخه انتشار دوباره اعتبارسنجی میشود (سبز ماندن پیوسته انتشار) — این مسیر فقط انتظار را حذف میکند، نه اعتبارسنجی را.
تفاوتهای فقط-آزمون (همه فایلها زیر `tests/` و هیچکدام زیر `tests/e2e/`) بهطور خودکار و
بدون هیچ برچسبی از ماتریس E2E عبور میکنند.

## چکلیست جزئیات

### پیش از انتشار

- [ ] همه PRهای هدفگذاریشده برای این انتشار در `release/vX.Y.0` ادغام شدهاند
- [ ] همه موارد باز Linear/issue برای این نسخه بسته شده یا به milestone بعدی منتقل شدهاند
- [ ] CI در شاخه `release/vX.Y.0` سبز است
- [ ] هیچ نشانگر `TODO(release)` در کد وجود ندارد: `grep -r "TODO(release)" src/ open-sse/`
- [ ] ایمیج پایه Docker بهروز است (در حال حاضر `node:24.15.0-trixie-slim`)

### نسخه و گزارش تغییرات

- [ ] اجرای `/version-bump-cc <patch|minor|major>` (مهارت Claude Code)
  - افزایش نسخه `package.json` و `electron/package.json`
  - بازتولید `CHANGELOG.md` از commitهای git پس از آخرین tag
  - بهروزرسانی badgeهای README.md
- [ ] `CHANGELOG.md` را بهصورت دستی بررسی و در صورت نیاز پیامهای commit را مرتب کنید
- [ ] اطمینان حاصل کنید که جدیدترین بخش semver در `CHANGELOG.md` با نسخه `package.json` برابر است
- [ ] `## [Unreleased]` را بهعنوان نخستین بخش changelog برای کارهای آینده نگه دارید
- [ ] `docs/openapi.yaml` را بهروزرسانی کنید → مقدار `info.version` باید با نسخه `package.json` برابر باشد

### کیفیت کد

- [ ] `npm run lint` — ۰ خطا (هشدارها از قبل وجود داشتهاند)
- [ ] `npm run typecheck:core` — بدون مشکل
- [ ] `npm run typecheck:noimplicit:core` — بدون مشکل (سختگیرانه)
- [ ] `npm run check:cycles:ratchet` — در محدوده سقف ثابت `metrics.cycles` (اجرای ساده `check:cycles` در صورت وجود هر چرخه با کد ۱ خارج میشود، #15281)
- [ ] `npm run check:any-budget:t11` — در محدوده بودجه
- [ ] `npm run check:route-validation:t06` — بدون مشکل
- [ ] `npm run check:node-runtime` — حداقل نسخه runtime پشتیبانیشده رعایت شده است (`>=22.22.2 <23`، `>=24.0.0 <27`، طبق `SUPPORTED_NODE_RANGE` در `src/shared/utils/nodeRuntimeSupport.ts`؛ همراستا با `engines` در `package.json`)

### آزمایش

- [ ] `npm run test:unit` — موفق
- [ ] `npm run test:vitest` — موفق (سرور MCP، autoCombo، cache)
- [ ] `npm run test:coverage` — حد نصاب 60/60/60/60 رعایت شده است (statements/lines/functions/branches)
- [ ] `npm run test:integration` — موفق (اگر تغییرات، DB / handlerها را تحت تأثیر قرار میدهند)
- [ ] `npm run test:combo:matrix` — موفق (ماتریس راهبرد combo: تصمیمهای انتخاب هر ۲۲ راهبرد عمومی مسیریابی را بهصورت قطعی اثبات میکند؛ هنگام تغییر در مسیریابی combo، حل راهبرد یا منطق fallback اجرا شود)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **اختیاری/دستی** (smoke تست محدودشده به upstream واقعی؛ یک snapshot فقطخواندنی از DB را از VPS `root@192.168.0.15` دریافت میکند؛ به providerهای واقعی درخواست میفرستد، اعتبار مصرف میکند؛ هرگز در CI اجرا نمیشود؛ بدون فعالسازی gate بهصورت تمیز رد میشود)
- [ ] `npm run test:combo:live:vps` — **اختیاری/دستی** (smoke تست زنده Phase-3 در VPS: شامل ۷ سناریوی HTTP روی سرور زنده `.15` از طریق plain Node ESM؛ به `ssh root@192.168.0.15` نیاز دارد؛ فقط comboهای `__live_test__*` را ایجاد/حذف میکند؛ به providerهای واقعی درخواست میفرستد؛ هرگز در CI اجرا نمیشود)
- [ ] `npm run test:e2e` — موفق (تغییرات UI)
- [ ] `npm run test:protocols:e2e` — موفق (تغییرات MCP/A2A)
- [ ] `npm run test:ecosystem` — موفق

### Hookها (اعتبارسنجیشده با Husky)

Hookهای Husky در `.husky/` قرار دارند و بهصورت خودکار هنگام عملیات git اجرا میشوند.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** دروازههای سریع و قطعی — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (فعالشده در 2026-06-13). عمداً `test:unit` را شامل نمیشود (کند است؛ job `test-unit` در CI آن را پوشش میدهد).
  - پیش از push کردن شاخههای انتشار، `npm run test:unit` را بهصورت دستی اجرا کنید.

اگر یک hook شکست خورد: مشکل زیربنایی را برطرف کنید و با `--no-verify` آن را دور نزنید.

### Commitهای متعارف

همه commitهای مرتبط با انتشار باید از قالب `type(scope): subject` پیروی کنند.

**نوعهای معتبر:** `feat`، `fix`، `refactor`، `docs`، `test`، `chore`، `perf`، `style`، `ci`

**scopeهای معتبر:** `db`، `sse`، `oauth`، `dashboard`، `api`، `cli`، `docker`، `ci`، `mcp`، `a2a`، `memory`، `skills`، `cloud-agent`، `guardrails`، `compression`، `auto-combo`، `resilience`، `providers`، `executors`، `translator`، `domain`، `authz`

تغییرات ناسازگار: footer مربوط به `BREAKING CHANGE:` یا `!` را پس از scope اضافه کنید (برای نمونه `feat(api)!: drop /v0`).

### مستندات

- [ ] `npm run check:docs-sync` موفق است (بهصورت خودکار توسط pre-commit اجرا میشود)
- [ ] `npm run check:docs-all` موفق است. بررسی advisory مربوط به `check:deprecated-versions` نسخههایی را علامتگذاری میکند که صراحتاً به OmniRoute نسبت داده شدهاند (3.6.x و قدیمیتر) و تاریخها را نادیده میگیرد.
- [ ] `npm run check:env-doc-sync` با کد ۰ خارج میشود — قرارداد env بین کد، `.env.example` و `docs/reference/ENVIRONMENT.md` بدون مشکل است
- [ ] `npm run check:doc-links` با کد ۰ خارج میشود — پس از بازسازی ساختار، هیچ ارجاع داخلی markdown شکستهای وجود ندارد
- [ ] `docs/architecture/ARCHITECTURE.md` از نظر ناهماهنگی در storage/runtime بررسی شده است
- [ ] `docs/guides/TROUBLESHOOTING.md` از نظر ناهماهنگی در متغیرهای محیطی و عملیات بررسی شده است
- [ ] اگر `.env.example` تغییر کرده است: `docs/reference/ENVIRONMENT.md` بهروزرسانی شده است
- [ ] اگر قابلیت جدید دارای UI است: در `docs/guides/USER_GUIDE.md` به آن اشاره شده است
- [ ] اگر قابلیت جدید دارای API است: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` بهروزرسانی شدهاند
- [ ] اگر قابلیت جدید یک module است: فایل اختصاصی `docs/<MODULE>.md` وجود دارد
- [ ] اگر تغییر ناسازگار است: `docs/guides/TROUBLESHOOTING.md` شامل یادداشت migration است

### بینالمللیسازی (i18n)

- [ ] `npm run i18n:check` با کد ۰ خارج میشود — وضعیت ترجمه (`.i18n-state.json`) با مستندات منبع همگام است (در حالت strict هیچ منبعی دچار drift نیست؛ advisory در حالت warn برای اصلاحات لحظهآخری مستندات قابلقبول است، اما پیش از tag باید ۰ باشد)
- [ ] `npm run i18n:check-ui-coverage` با کد ۰ خارج میشود — پوشش هر locale رابط کاربری حداقل به کف ۸۰٪ رسیده است
- [ ] `npm run i18n:sync-ui:dry` برای هر ۶۶ locale هدف، ۰ کلید مفقود گزارش میکند (هر locale بهجز منبع `en`)
- [ ] اگر مستندات انگلیسی منبع تغییر کردهاند، پیش از tag، `npm run i18n:run` را اجرا کنید (به `OMNIROUTE_TRANSLATION_API_KEY` در `.env` نیاز دارد)
- [ ] مشارکتهای ترجمه در صورت جزئیبودن میتوانند به انتشار بعدی موکول شوند (آنها را در CHANGELOG پیگیری کنید)

### Migrationهای پایگاه داده

- [ ] اگر `src/lib/db/migrations/` فایلهای جدید دارد:
  - [ ] هر migration همتکرارپذیر است (`CREATE TABLE IF NOT EXISTS` و غیره)
  - [ ] migrationها در تراکنشها قرار گرفتهاند
  - [ ] شمارهگذاری بهدرستی انجام شده است (بدون شکاف در توالی)
- [ ] آزمایش روی نصب جدید: `~/.omniroute/omniroute.db` را حذف کنید و `npm run dev` را اجرا کنید
- [ ] آزمایش روی نصب موجود: از DB نسخه پشتیبان بگیرید، migration را اجرا کنید و schema را بررسی کنید
- [ ] فایلهای WAL (`-wal`، `-shm`) در صورتی که migration جدولها را بازنویسی میکند، بهدرستی مدیریت میشوند

### کاتالوگ Provider (اعتبارسنجیشده با Zod)

- [ ] schema مربوط به Zod در `src/shared/constants/providers.ts` هنگام بارگذاری معتبر است
  - [ ] همه providerها فیلدهای الزامی (`id`، `label`، `kind` و غیره) را دارند
  - [ ] برای providerهای رایگان جدید، `freeNote` ارائه شده است
  - [ ] providerهای OAuth دارای `oauthConfig` ثبتشده در `src/lib/oauth/constants/oauth.ts` هستند
- [ ] اگر provider جدیدی اضافه شده است: executor متناظر در `open-sse/executors/`
- [ ] اگر قالب غیر OpenAI است: translator در `open-sse/translator/`
- [ ] مدلها در `open-sse/config/providerRegistry.ts` ثبت شدهاند
- [ ] تستهای واحد در `tests/unit/`، دستهبندی و مسیریابی provider را پوشش میدهند

### دسکتاپ (Electron)

اگر `electron/` تغییر کرده است:

- [ ] `npm run electron:smoke:packaged` با موفقیت اجرا میشود
- [ ] buildها حداقل برای یکی از `:win`، `:mac`، `:linux` آزمایش شدهاند
- [ ] گواهیهای امضای کد منقضی نشدهاند (در صورت امضا)
- [ ] نسخه `electron/package.json` با `package.json` ریشه مطابقت دارد
- [ ] اگر در حال انتشار به `stable` هستید، اشارهگر کانال بهروزرسانی خودکار بهروز شده است

### ساختار Build

مخزن از سه پوشه خروجی مجزا استفاده میکند — هرگز آنها را با یکدیگر اشتباه نگیرید:

| پوشه      | کاربرد                                                    | ردیابی میشود؟      |
| --------- | --------------------------------------------------------- | ------------------ |
| `src/`    | کد منبع برنامه (TypeScript / TSX)                         | بله                |
| `.build/` | واسطههای Build — خروجی `next build` (`distDir`)           | خیر (در gitignore) |
| `dist/`   | بسته npm قابل انتشار — ساختهشده توسط `assembleStandalone` | خیر (در gitignore) |

> **یادداشت اپراتور:** پوشه image مربوط به VPS راه دور همچنان `/usr/lib/node_modules/omniroute/app/` است.
> فقط خروجی **درون مخزن** build جابهجا شده است (`app/` → `dist/`). مهارتهای deploy
> محتویات `dist/` را با rsync در پوشه `app/` راه دور قرار میدهند — نیازی به تغییر مسیر VPS نیست.

**روند تکBuild:**

```
npm run build:release
  └─ rm -rf .build dist          (پاکسازی)
  └─ next build → .build/next/   (واسطهها)
  └─ assembleStandalone          (کپی standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (نشانگر HEAD)
```

برای deploy، `npm run build` را اجرا نکنید و سپس جداگانه `npm run build:cli` را اجرا نکنید — از `npm run build:release` استفاده کنید که بازسازی پاک + نشانگر را در یک فرمان انجام میدهد.

### اعتبارسنجی Artifact

- [ ] `npm run build:release` با موفقیت اجرا میشود و `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` پاک است — بدون `app.__qa_backup`، `scripts/scratch`، `package-lock.json` یا سایر موارد باقیمانده محلی
- [ ] پس از build، `dist/server.js` وجود دارد
- [ ] smoke اختیاری runtime بستهبندیشده محلی: پس از `npm run dev:candidate -- build`، اجرای `npm run dev:candidate -- validate`، tarball بستهبندیشده را روی یک `DATA_DIR` ایزوله راهاندازی میکند و `/api/health` + `/v1/models` را بررسی میکند (به [مسیر طلایی مشارکت](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) مراجعه کنید)

### Tagگذاری و انتشار

- [ ] `/generate-release-cc` را اجرا کنید (مهارت Claude Code):
  - tag با نام `vX.Y.Z` ایجاد میکند
  - tag و branch را push میکند
  - GitHub Release را با متن changelog باز میکند
  - نصبکنندههای Electron را پیوست میکند (در صورت build شدن)
- [ ] یا بهصورت دستی:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

مهارتهای deploy از جریان سبک rsync استفاده میکنند — بدون `npm pack` و بدون `npm i -g`:

- [ ] از مهارت deploy متناسب با هدف استفاده کنید:
  - `/deploy-vps-local-cc` — VPS محلی (192.168.0.15)
  - `/deploy-vps-akamai-cc` — VPS آکامای (69.164.221.35)
  - `/deploy-vps-both-cc` — هر دو
- [ ] پیش از deploy، تأیید کنید که `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build باید جایی اجرا شود که `node_modules` واقعی است (checkout اصلی یا worktreeای که `npm ci` روی آن اجرا شده است — NOT یک worktree با symlink)
- [ ] نمونه deployed را smoke test کنید:
  - `/dashboard/health` را باز کنید → بررسی کنید رشته نسخه با release مطابقت دارد
  - یک درخواست `/v1/chat/completions` را در برابر یک provider شناختهشده اجرا کنید
  - بررسی کنید `/api/monitoring/health`، circuit breakerهای `CLOSED` را برمیگرداند
  - تأیید کنید transportهای MCP پاسخ میدهند (`/mcp` از نوع HTTP، `/mcp-sse` از نوع SSE)

### پس از انتشار

- [ ] `/capture-release-evidences-cc` را اجرا کنید (مهارت Claude Code)
  - از قابلیتهای جدید اسکرینشات/ضبط WebP تهیه میکند
  - آنها را به یادداشتهای release / پست وبلاگ پیوست میکند
- [ ] GitHub Discussions / Discord را با اعلامیه انتشار بهروز کنید
- [ ] برای نسخه بعدی milestone باز کنید
- [ ] در صورت بحرانی بودن: discussion را pin کنید یا برای banner درونبرنامهای در `news.json` پست کنید

### دروازه انتشار عمومی Radar

اعلامیه Radar عمداً با `active: false` commit شده است. فعالسازی، تغییری جداگانه پس از مستندسازی هر مورد زیر است:

- [ ] همه PRهای زنجیرهای Radar merge شدهاند و CI مربوط به release-tip سبز است
- [ ] deploy کنید و تأیید کنید که صفحههای Radar بهصورت پیشفرض قابل مشاهده هستند و همگامسازی feed تا زمان opt-in غیرفعال میماند
- [ ] برای میزبان نامگذاریشده Radar، `GET /planos`، `/termos`، `/privacidade` و `/reembolso` را smoke test کنید
- [ ] هویت/اطلاعات تماس/نشانی اپراتور و بررسی حقوقی تأییدشده توسط مالک را در سرویس خصوصی ثبت کنید
- [ ] Stripe Checkout و webhook امضاشده را فقط در حالت آزمایشی اجرا کنید
- [ ] یک ارسال رمزنگاریشده ایمیل تراکنشی را با sender/domain تأییدشده اجرا کنید
- [ ] بازیابی backup و یک اجرای پژوهشی تحت نظارت و با سقف بودجه را اثبات کنید
- [ ] سیاست بررسی BRL/PIX را پیش از پذیرش شواهد donation تأیید کنید
- [ ] Checkout عمومی را فقط پس از دروازههای قبلی فعال کنید، سپس ID جدید `news.json` را فعال کنید
- [ ] تأیید کنید banner صفحه اصلی از متن بومیسازیشده استفاده میکند و پس از dismiss شدن یک ID قدیمی، ID جدید دوباره ظاهر میشود

## آزمون دود سرویسهای تعبیهشده (v3.8.4+)

پیش از انتشار هر نسخهای که شامل تغییرات سرویسهای تعبیهشده است، موارد زیر را بررسی کنید:

### راهاندازی با پایگاهداده تازه (تداخلهای مهاجرت را شناسایی میکند — پس از اصلاح فوری v3.8.4 اضافه شد)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — برای راهاندازی 10 ثانیه صبر کنید
- [ ] دستور `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` باید `"9router"` را برگرداند (نه 404 و نه 500). این مورد تأیید میکند که مهاجرت `071_services.sql` اعمال و ردیف اولیه درج شده است.
- [ ] دستور `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` باید 3 ردیف برگرداند.
- [ ] دستور `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` باید 2 ردیف برگرداند (اعمال شدن `070_webhooks_kind_metadata.sql` را اعتبارسنجی میکند).
- [ ] دستور `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` با موفقیت اجرا شود — از تداخلهای آینده جلوگیری میکند.

### 9Router

- [ ] `POST /api/services/9router/install` در کمتر از 2 دقیقه، کد 200 را همراه با `installedVersion` برگرداند
- [ ] `POST /api/services/9router/start` در کمتر از 30 ثانیه، کد 200 و `state: "running"` را برگرداند
- [ ] `GET /api/services/9router/status` مقدار `health: "healthy"` را گزارش کند
- [ ] `POST /v1/chat/completions` با `"model": "9router/auto/..."` کد 200 را برگرداند (مسیریابی سرتاسری از طریق 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` رابط کاربری بومی 9Router را داخل پراکسی رندر کند (بدون iframe مستقیم `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` مقدار `{ keyRotated: true }` را برگرداند و سرویس بهدرستی راهاندازی مجدد شود
- [ ] `POST /api/services/9router/stop` کد 200 و `state: "stopped"` را برگرداند
- [ ] `GET /api/services/9router/logs?tail=50` جریان SSE را همراه با رویداد `snapshot` شامل خطوط اخیر برگرداند
- [ ] نصب در محیطی که `npm` در PATH آن وجود ندارد، کد 500 را همراه با پیغام خطای مناسب و قابلفهم (بدون ردگیری پشته) برگرداند

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` در کمتر از 2 دقیقه کد 200 را برگرداند
- [ ] `POST /api/services/cliproxy/start` در کمتر از 30 ثانیه، کد 200 و `state: "running"` را برگرداند
- [ ] `GET /api/services/cliproxy/status` مقدار `health: "healthy"` را گزارش کند
- [ ] `POST /api/services/cliproxy/stop` کد 200 و `state: "stopped"` را برگرداند
- [ ] `GET /api/services/cliproxy/logs?tail=50` جریان SSE را برگرداند

### پسرفت امنیتی

- [ ] دستور `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` باید `403 LOCAL_ONLY` را برگرداند
- [ ] دستور `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` باید `403 LOCAL_ONLY` را برگرداند
- [ ] پاسخهای خطای `/api/services/*` نباید شامل `err.stack` یا مسیرهای مطلق فایل باشند

## بررسیهای v3.8.0+

پیش از انتشار هر نسخه v3.8.x، این موارد اضافی را بررسی کنید:

- [ ] `omniroute --tray` در macOS راهاندازی شود (systray2 در `~/.omniroute/runtime/` نصب شده باشد)
- [ ] `omniroute --tray` در Linux راهاندازی شود (به DISPLAY نیاز دارد؛ اگر تنظیم نشده باشد، خطای مناسبی نمایش داده شود)
- [ ] `omniroute --tray` در Windows راهاندازی شود (PowerShell NotifyIcon، بدون فایلهای اجرایی اضافی)
- [ ] `omniroute config tray enable` ورودی شروع خودکار را ایجاد کند؛ غیرفعالسازی آن را حذف کند
- [ ] `npm install -g omniroute@<this-version>` مرحله postinstall را بدون خروج بحرانی اجرا کند
- [ ] مسیر بهروزرسانی وابستگیهای اختیاری را حفظ کند: `omniroute update --apply` و بهروزرسان خودکار
      دستور `npm install -g … --include=optional` را اجرا کنند تا `optionalDependencies` (better-sqlite3،
      keytar، tls-client و پشته SLM مربوط به llmlingua: `@atjsh/llmlingua-2@2.0.5`،
      `js-tiktoken`) پس از بهروزرسانی باقی بمانند. سطح SLM فوقسبک `modelPath` همچنین به مدل
      tinybert نیاز دارد که در نخستین استفاده بهصورت خودکار در `${DATA_DIR}/models/llmlingua` بارگیری میشود. سپس postinstall
      (`scripts/build/colocateOptionals.mjs`) مجموعه وابستگیهای اختیاری SLM را در
      `dist/node_modules` هممکان میکند تا worker دقیقاً یک نمونه `@huggingface/transformers` ^4.2.0
      را resolve کند — رهگیری مستقل فقط transformers را بستهبندی میکند، نه گزینههایی را که بهصورت پویا import شدهاند؛
      بنابراین بدون این کار، worker بسته llmlingua-2 را در برابر transformers ریشه بارگیری میکند
      و سطح SLM بدون اعلام خطا بهصورت fail-open عمل خواهد کرد.
- [ ] `omniroute status` بدون `.env` کار کند (مسیر توکن CLI، فقط loopback)
- [ ] دستور `curl http://localhost:20128/api/shutdown` باید 401 را برگرداند (مسیری که همیشه محافظت میشود)
- [ ] دستور `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` باید 401 را برگرداند (محافظ loopback)
- [ ] زماناجرای SQLite در نخستین اجرا به `bundled` resolve شود (فایل اجرایی بستهبندیشده برای پلتفرم معتبر باشد)
- [ ] وقتی `node_modules/better-sqlite3` حذف میشود، زماناجرای SQLite به `runtime` بازگردد
- [ ] فیلتر هوشمند MCP خروجی واقعی `playwright-mcp browser_snapshot` را فشرده کند (کاهش ≥50٪)
- [ ] هر 10 فایل `skills/omniroute*/SKILL.md` از طریق URL خام GitHub بهصورت عمومی قابل دریافت باشند
- [ ] راهنمای شروع به کار در راهاندازی تازه، مرحله معرفی سطوح «نحوه کار» را نمایش دهد
- [ ] ویجت پوشش سطوح در داشبورد اصلی، تعداد موارد پیکربندیشده/فعال را نمایش دهد

---

## برش 3.9.0 LTS (تمرینشده در 3.8.58)

پس از v3.8.59، نسخهٔ بعدی 3.9.0 است و نوک آن به دو شاخهٔ بلندمدت تبدیل میشود:
`stable/v3` (خط LTS نسخهٔ v3، npm `latest`) و `develop` (نسخهٔ v4 که به 4.0.0 ارتقا مییابد، npm
`nightly`). مدل شاخه/کانال، forward-port و برچسبها در
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) قرار دارد؛ برنامه در [ROADMAP](../../ROADMAP.md) (مرحلهٔ 3) است. این برش یکبار اجرا میشود؛
3.8.58 آن را بهصورت سرتاسری روی یک fork تمرین میکند و 3.8.59 با
[فهرست بررسی GO/NO-GO](./LTS_GO_NO_GO.md) پایان مییابد.

### اجرای آزمایشی (فقط خواندنی، در هر زمان ایمن)

```bash
npm run release:dry-run-lts-cut                       # برش واقعی: 3.9.0 از HEAD، برچسب قبلی v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # commit منبع را ثابت میکند
```

`scripts/release/dry-run-lts-cut.mjs` هیچ چیزی را اجرا نمیکند: git و `gh` را میخواند و
کل توالی را چاپ میکند — پیششرطها (حلشدن منبع، برخورداری مخزن منبع از تاریخچهٔ کامل —
یک clone کمعمق نمیتواند `stable/v3` را push کند؛ سمت دریافتکننده pack را در نخستین والد graftشده رد میکند، بنابراین
برش را از یک clone کامل انجام دهید یا ابتدا `git fetch --unshallow origin` را اجرا کنید — وجود
برچسب قبلی، هدف نسخه در `package.json`، بازبودن یک issue از نوع `release-freeze`، نبودن issue باز
`Release branch not green`
روی یک شاخهٔ انتشار موجود — شاخهای که وجود ندارد `?` ناشناخته گزارش میشود و هرگز سبز نیست —،
فرود آمدن PRهای انتشار توسط omni-queue (G11: معتبر بودن `config/merge-queue/config.json`، مدیریت شاخهٔ انتشار توسط
`bases` آن، `mode` برابر `live` بودن و وجود برچسب آن)، همچنان مسدودکردن حذف و force-push توسط ruleset
`release/*`، و اینکه `stable/v3` و `develop` هنوز وجود نداشته باشند)، دو گام شاخه، اینکه کدام
محرکهای dormant-workflow و شرایط `if:` درست میشوند (و کدامیک توسط یک متغیر مخزن محدود میمانند یا
به مخزن canonical ثابت میشوند)، برچسبهای dist مورد انتظار (`latest` → 3.9.0، `next` و
`nightly` خالی) و بازگردانی. خروجی `0` = `RESULT: READY`، خروجی `1` = یک پیششرط مسدودکننده
ناموفق بوده است (`✗`)، و خروجی `2` = خطای استفاده. `--advisory <id,...>` یک بررسی را به هشدار (`!`)
تنزل میدهد، بدون اینکه آن را پنهان کند.

اجرای آزمایشی برش واقعی را تا زمانی اجرا کنید که freeze انتشار 3.9.0 همچنان باز است — شاخهها
پس از برچسب و پیش از آنکه مرحلهٔ 12c freeze را بردارد ایجاد میشوند.

### تمرین 3.8.58 (فقط fork)

```bash
# 1. اجرای آزمایشی روی نوک فعلی با پارامترهای تمرین
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. اجرا در برابر یک remote از نوع FORK (origin، یا هر remote که URL آن مخزن canonical باشد،
#    رد میشود؛ هر گام در ترمینال درخواست تأیید میکند)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. گردشکارهای dormant را در fork تمرین کنید (workflow_dispatch در جایی که اجرای آزمایشی
#    ثابتبودن مخزن canonical را گزارش میکند)، سپس بازگردانید
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

commit ارتقای develop با استفاده از plumbing مربوط به git ساخته میشود (بدون دستزدن به working tree) و همان پنج
فایلی را ارتقا میدهد که یک commit بازکردن چرخه ارتقا میدهد: `package.json`، `open-sse/package.json`،
`electron/package.json`، `package-lock.json` و `docs/openapi.yaml`. بخش `[4.0.0]`
در CHANGELOG و mirrorهای i18n آن، پس از آن روی `develop` و پیش از نخستین
PR آن باز میشوند. اسکریپت هرگز برچسبهای dist npm را تغییر نمیدهد — آنها را روی یک
package موقت تمرین کنید.

### artifact پیشنمایش PR (یکبار بسازید، همان بایتها را ارتقا دهید)

`.github/workflows/preview-artifact.yml` یک tarball تولیدی را از head یک PR میسازد و همان build دقیق را
اعتبارسنجی میکند (بخش (a) از #8084). فقط PRهای همان مخزن مجاز هستند؛ چیزی منتشر نمیشود.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # یا برچسب `preview-artifact` را اضافه کنید
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # نصب پیشنمایش
```

این اجرا `npm ci`، `npm run build:release` و `npm run check:pack-artifact` را انجام میدهد، tarball را
pack میکند، `npm run check:pack-boot` را اجرا میکند (secrets جعلی، data dir موقت)، دوباره pack میکند
و در صورتی که digest یکسان نباشد شکست میخورد؛ سپس `artifact-identity.json` را ثبت میکند (SHA مربوط به head،
SHA مربوط به base، hash فایل lock، platform، arch، ABI مربوط به node، bundler، سیاست build —
`scripts/release/artifact-identity.mjs`) و در یک job جداگانه به tarball attestation میدهد. ارتقای یک پیشنمایش یعنی نصب همان tarball: هرگز از source دوباره build نکنید.

### برش (3.9.0، پس از GO)

1. GO در [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) ثبت شده است.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` مقدار `RESULT: READY` را چاپ میکند.
3. شاخهها را با دست روی `origin` و با commandهایی که اجرای آزمایشی چاپ میکند ایجاد کنید — اسکریپت از push به `origin` خودداری میکند. برای استفادهٔ مجدد از یک commit بررسیشدهٔ develop، ابتدا
   تمرین `--execute` را روی نوک 3.9.0 و در برابر fork خود اجرا کنید؛ این کار هر دو SHA را چاپ میکند و
   همان commitها را میتوان push کرد:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. از `stable/v3` و `develop` (مجموعهقوانین و صف ادغام) پیش از ورود نخستین PR محافظت کنید.
5. گردشکارهای غیرفعال با وجود شاخه فعال میشوند: `forward-port.yml` (push به
   `stable/v3`)، `validate-stable-pr.yml` (PRها به `stable/v3`) و `nightly-v4-build.yml`
   (buildهای `develop`). پیش از راهاندازی، راز مخزن `secrets.FORWARD_PORT_TOKEN` را تنظیم کنید (تا CI روی
   PRهای forward-port اجرا شود)؛ انتشار شبانه تا زمانی که مالک متغیر مخزن
   `vars.NIGHTLY_PUBLISH` را روی `true` تنظیم نکند و npm Trusted Publishing، `nightly-v4-build.yml` را نپذیرد، خاموش میماند. تعیین کانال در `scripts/release/dist-tag.mjs` انجام میشود؛ همان حلکنندهای که `npm-publish.yml` استفاده میکند.
6. کانالها را بررسی کنید: `npm view omniroute dist-tags --json` نشان میدهد `latest` = 3.9.0 است و تا زمان انتشار v4، `next` / `nightly` وجود ندارند.
7. در صورت نیاز به بازگردانی: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   و `npm dist-tag add omniroute@3.8.59 latest`.

---

## بازگردانی

اگر انتشار دارای مشکل بحرانی است:

1. `gh release edit vX.Y.Z --prerelease` (آن را بهعنوان آخرین نسخه علامتگذاری نمیکند)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (فقط اگر هنوز توسط کاربران استفاده نشده است)
3. یا: یک اصلاح فوری روی `release/vX.Y.0` → انتشار اصلاحیه `vX.Y.(Z+1)`
4. فوراً از طریق GitHub Discussions و Discord اطلاعرسانی کنید

## قوانین سختگیرانه

- هرگز مستقیماً در `main` کامیت نکنید
- هرگز از `git push --force` برای شاخههای `main` یا `release/*` استفاده نکنید
- هرگز هوکهای Husky را نادیده نگیرید (`--no-verify`)
- هرگز اطلاعات محرمانه، اعتبارنامهها یا فایلهای `.env` را کامیت نکنید
- پوشش آزمون باید در سطح ≥60/60/60/60 (گزارهها/خطوط/توابع/شاخهها) باقی بماند
- هنگام تغییر کد عملیاتی در `src/`، `open-sse/`، `electron/` یا `bin/`، همیشه آزمونها را اضافه یا بهروزرسانی کنید

## بررسی خودکار همگامسازی

پیش از باز کردن یک PR، محافظ همگامسازی مستندات را بهصورت محلی اجرا کنید:

```bash
npm run check:docs-sync
```

CI نیز این بررسی را در `.github/workflows/ci.yml` (کار lint) اجرا میکند.
