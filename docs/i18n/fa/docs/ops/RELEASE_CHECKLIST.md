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

## npm Trusted Publishing (پیشفرض از نسخه 3.8.51) — در صورت درخواست، مستقیم بهعنوان جایگزین

`npm-publish.yml` از طریق منتشر می کند** npm Trusted Publishing (OIDC)** بهطور پیشفرض: کار `stage-npm` (میزبانشده توسط github) شناسه GitHub را با اعتبار کوتاهمدت npm برای آن اجرا — بدون رمز npm طولانیمدت در مخزن مخزن، بدون اعلان 2FA، منشأ پیوست شده مبادله میکند. اکنون که توکن هایی که از 2FA عبور می کنند بازنشسته می شوند، این تحریم های دور زدن npm است. جریان کاملا اتوماتیک پروژه را تا نسخه 3.8.48 بازیابی می کند و در عین حال ضمانت WS1 0.3 را حفظ می کند (یک توکن لو رفته نمی تواند به تنهایی منتشر کند — هیچ توکنی وجود ندارد).

**راه اندازی یکباره (مالک):** npmjs.com → package `omniroute` → تنظیمات → _Trusted Publisher_ → GitHub: صاحب `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (محیط: هیچکدام). تا زمانی که وجود نداشته باشد، مرحله خودکار با `ENEEDAUTH` ناموفق است: ارسال مجدد با `publish_mode=staged` (زیر) یا `direct`.

**قبل از هر برچسب لازم است:** اعزام `npm-publish.yml` با `dry_run=true` در کامیت نهایی. تربال را به روشی که منتشر می کند، بدون انتشار می سازد، بسته بندی می کند، بوت می کند و نصب می کند. خلاصه اجرا SHA-256 را ثبت می کند.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **سبز** یعنی `publish` و هر `validate-npm-install` پا موفق شد و کارهای انتشارات رد شد.
- **قرمز** معنی بدون برچسب: شاخه رهاسازی را تعمیر کنید و سر جدید را تمرین کنید.
- هنگامی که فایل ارسال شده از زمان تمرین تغییر کرد، یا زمانی که بیش از 24 ساعت از آن گذشته است، دوباره تمرین کنید: `npm install` محدوده های وابستگی را در روز اجرا حل می کند.
- تگ روی commit `main` می رود. `git fetch origin main` را اجرا کنید. اگر `git diff --name-only <rehearsed commit> origin/main` فایلی را فهرست میکند که ارسال میشود، `main` نیز تمرین کنید (`--ref main`).

### انتشار مرحلهای (در صورت درخواست — `publish_mode=staged`)

گردش کار npm-publish دیگر مستقیماً منتشر نمی شود: tarball بسته بندی شده (`check:pack-boot`) را بوت می کند و سپس `npm stage publish` — را اجرا می کند و بایت های دقیق در رجیستری پارک می شوند.** قابل نصب نیست** تا زمانی که مالک آن را تایید کند. دروازه انسانی 2FA برای AFTER اثبات حرکت کرد، نه قبل از آن.

**جریان مالک پس از سبز شدن گردش کار:**

1. `npm stage list omniroute` — شناسه مرحله را پیدا کنید (همچنین در خلاصه گردش کار چاپ شده است).
2. بایت های مرحله بندی شده را تأیید کنید (توصیه می شود): `npm stage download <id>`، سپس tarball دانلود شده را در یک پیشوند موقت نصب کنید و آن را بوت کنید (`npm run check:pack-boot` همان بسته → به صورت خودکار نصب → boot verdict در CI می کند).
3. `npm stage approve <id>` — اعلان 2FA IS انتشار. `npm stage reject <id>` دور می اندازد.
4. شبکه پس از انتشار: تأیید کننده پس از انتشار (WS1 0.4 از طرح v3.8.49) نسخه منتشر شده را از رجیستری عمومی در یک ظرف تمیز نصب می کند و آن را بوت می کند.

**بازگشت اضطراری:** `workflow_dispatch` با `publish_mode=direct` میراث `npm publish` فوری را بازیابی میکند (فقط در صورتی استفاده کنید که خود صحنهسازی بد رفتار کند؛ چرایی را ثبت کنید).

**سخت شدن یکباره (مالک، npmjs.com):** Trusted Publisher را برای `omniroute` در حالت فقط مرحله پیکربندی کنید تا یک توکن طولانی مدت فاش شده نتواند مستقیماً از هر جایی که — CI فقط بتواند مرحلهبندی کند، `npm publish`. فقط 2FA مالک منتشر می شود.

**کتاب نمایش مصنوع شکسته (بدون تغییر):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` به عنوان رفلکس پیش فرض (دقیقه، برگشت پذیر)؛ `npm unpublish` فقط در داخل پنجره 72h/no-dependents و هرگز به عنوان اولین حرکت. Docker: هرگز یک تگ نسخه `latest` بازنویسی —.

**Docker Hub `latest` (الزامی در هر انتشار SemVer پایدار):** گردش کار `docker-publish` باید تگ کند** هر دو** `X.Y.Z` و هنگامی که `should-promote-latest.sh` موافق است این بالاترین پایدار SemVer است، `:latest` با** همان هضم** . بعد از کار: Hub `latest` digest برابر SemVer جدید digest و `last_updated` moved است. در حالی که یادداشتهای انتشار در مورد اصلاحاتی صحبت میکنند که فقط در git وجود دارند، `:latest` روی یک بیلد قدیمیتر رها نکنید. نوشتن شروع سریع `:latest` استفاده کنید. GitOps باید `X.Y.Z` پین کند. [کانال های انتشار Docker](../guides/DOCKER_GUIDE.md#release-channels) و #10317 را ببینید.

**مخزن سازمان Docker Hub (`cheaperinference/omniroute`):** Docker Hub نمیتواند یک مخزن را بین فضاهای نام جابهجا کند، بنابراین `diegosouzapw/omniroute` تاریخچه کشش و هر نسخه را نگه میدارد، و کار `mirror-org-dockerhub` از `docker-publish` هر نسخه منتشر شده (و `:latest` در صورت ارتقا) را از `ghcr.io/cheaper-inference/omniroute` به مخزن سازمان کپی میکند. به اسرار `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` نیاز دارد. بدون آنها، کار با اخطار "Docker Hub org mirror skipped" سبز می ماند و سایر رجیستری ها به طور معمول منتشر می شوند. برای انتشار نسخه منتشر شده در آنجا بعداً اجرا کنید** اقدامات → تصویر Docker را به Docker Hub org → گردش کار را اجرا کنید** با `version=X.Y.Z` (و `promote_latest` برای بالاترین نسخه پایدار): تصاویر موجود را کپی می کند، بدون بازسازی. نمای کلی Docker Hub آن مخزن با دست تنظیم میشود: API که آن را ویرایش میکنند، توکنهای دسترسی سازمان را رد میکنند. محتویات `deploy/dockerhub/README.md` را جایگذاری کنید، همان فایلی که گردش کار انتشار به `diegosouzapw/omniroute` می فرستد.

همین گردش کار همچنین هر نسخه را تا 30/06/2027 در بسته GHCR قدیمی `ghcr.io/diegosouzapw/omniroute` کپی میکند، بنابراین نصبهایی که هنوز به آن پین شدهاند به روز میشوند. ایندکس آن دارای یک توضیح "به `ghcr.io/cheaper-inference/omniroute` منتقل شده است". به رمز `GHCR_LEGACY_TOKEN` (یک رمز دسترسی شخصی کلاسیک `diegosouzapw` با `write:packages`) نیاز دارد. بدون آن، این کار با هشدار «آینه GHCR قدیمی حذف شد» انجام نمیشود.

### تصویر نامزد برای انتشار منجمد

`docker-publish` به محض اینکه شاخه پیشفرض نباشد، از فشار به یک شاخه آزاد میپرد. قبل از برچسب زدن، به صورت دستی اجرا کنید** تصویر کاندید Docker** با `ref` تنظیم شده به فریز آزاد شاخه یا commit کامل SHA. گردش کار تصویر را میسازد، ورود به سیستم و کلیدهای عبور را تست دود میکند و بهطور پیشفرض تصویر را بهعنوان یک مصنوع اجرا شده 3 روزه بدون انتشار نگه میدارد.

### تصویر بازار DigitalOcean

هنگامی که گردش کار به شاخه پیشفرض رسید، [گردش کار تصویر DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) میتواند موفقیتآمیز را دنبال کند** انتشار در Docker Hub** برای یک تگ پایدار اجرا کنید. متغیر مخزن `DO_MARKETPLACE_AUTO` به طور پیشفرض ارسال دستی را فقط در صورت تنظیم نشده یا `off` انجام میدهد. `build` برای اسنپ شات و تست دود HTTPS یا `submit` استفاده کنید تا عکس فوری تست شده را برای بررسی ارسال کنید. بهطور خودکار نسخههای پرش را با یک عکس فوری موجود اجرا میکند.

به صورت دستی با نسخه منتشر شده برای بازسازی ارسال کنید. پیشفرض `submit=false` میسازد و دود تست میکند. `submit=true` نیز ارسال می کند. هر دو محرک به خلاصههای منطبق برای برچسب انتشار و `cheaperinference/omniroute:latest` نیاز دارند. برای تأیید اعتبار و فهرست به [کیت تصویر](../../deploy/digitalocean/README.md) مراجعه کنید.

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

## چک لیست تفصیلی

### پیش از انتشار

- [ ] همه PRs هدف این نسخه با `release/vX.Y.0` ادغام شدند
- [ ] همه موارد Linear/issue باز برای این نسخه بسته شده یا به نقطه عطف بعدی منتقل می شوند
- [ ] CI سبز روی شاخه `release/vX.Y.0`
- [ ] هیچ نشانگر `TODO(release)` در کد: `grep -r "TODO(release)" src/ open-sse/` وجود ندارد
- [ ] تصویر پایه Docker `runtime-os` به روز (در حال حاضر `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### نسخه و تغییرات

- [ ] اجرای `/version-bump-cc <patch|minor|major>` (مهارت Claude Code )
  - برآمدگی `package.json`, `electron/package.json`
  - از آخرین تگ، `CHANGELOG.md` از commit های git بازسازی می کند
  - نشان های README.md را به روز می کند
- [ ] به صورت دستی CHANGELOG.md بررسی کنید و در صورت نیاز پیام های commit را پاک کنید
- [ ] اطمینان حاصل کنید که آخرین بخش semver در `CHANGELOG.md` برابر با نسخه `package.json` است
- [ ] `## [Unreleased]` به عنوان اولین بخش تغییرات ثبت برای کارهای آینده نگه دارید
- [ ] به روز رسانی `docs/openapi.yaml` → `info.version` باید با نسخه `package.json` برابری کند

### کیفیت کد

- [ ] خطاهای `npm run lint` — 0 (هشدارها از قبل وجود دارند)
- [ ] `npm run typecheck:core` — پاک
- [ ] `npm run typecheck:noimplicit:core` — تمیز (سخت)
- [ ] `npm run check:cycles:ratchet` — در سقف `metrics.cycles` منجمد ( `check:cycles` خالی از 1 در هر چرخه خارج می شود، #15281)
- [ ] `npm run check:any-budget:t11` — در حد بودجه
- [ ] `npm run check:route-validation:t06` — پاک
- [ ] `npm run check:node-runtime` — کف زمان اجرا پشتیبانی میشود (`>=22.22.2 <23`، `>=24.0.0 <27`، هر `SUPPORTED_NODE_RANGE` در `src/shared/utils/nodeRuntimeSupport.ts`؛ تراز با `package.json` `engines`)

### تست کردن

- [ ] پاس `npm run test:unit` —
- [ ] پاس `npm run test:vitest` — (سرور MCP، autoCombo، کش)
- [ ] `npm run test:coverage` — gate 60/60/60/60 راضی (statements/lines/functions/branches)
- [ ] پاس `npm run test:integration` — (در صورت تغییر DB / handlers را لمس کنید)
- [ ] پاس `npm run test:combo:matrix` — (ماتریس استراتژی ترکیبی: تصمیمات انتخابی 22 استراتژی مسیریابی عمومی را به طور قطعی ثابت می کند؛ هنگام لمس مسیریابی ترکیبی، وضوح استراتژی یا منطق بازگشتی اجرا می شود)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (دود واقعی بالادستی دردار؛ یک عکس فوری DB فقط خواندنی از VPS `root@192.168.0.15` تهیه میکند؛ به ارائهدهندگان واقعی ضربه میزند، اعتبار هزینه میکند؛ هرگز در CI اجرا نمیشود؛ بدون گیت بهطور تمیز رد میشود)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 سناریو HTTP علیه سرور `.15` زنده از طریق Node ESM ساده؛ به `ssh root@192.168.0.15` نیاز دارد؛ creates/deletes فقط ترکیبهای ترکیبی `__live_test__*` ؛ به ارائهدهندگان واقعی ضربه میزند؛ هرگز در CI اجرا نمیشود)
- [ ] پاس `npm run test:e2e` — (تغییر UI )
- [ ] پاس `npm run test:protocols:e2e` — (تغییر MCP/A2A )
- [ ] پاس `npm run test:ecosystem` —

### قلاب (هاسکی تایید شده)

قلاب هاسکی در `.husky/` زندگی می کنند و به طور خودکار در عملیات git اجرا می شوند.

- **پیش تعهد:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **پیش فشار:** دروازه های قطعی سریع — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (فعال شد 13-06-2026). عمدا `test:unit` استثنا می کند (آهسته؛ تحت پوشش کار CI `test-unit` ).
  - قبل از فشار دادن شاخه های آزاد، `npm run test:unit` به صورت دستی اجرا کنید.

اگر یک قلاب خراب شد: مشکل اساسی را برطرف کنید، با `--no-verify` دور نزنید.

### تعهدات متعارف

همه کامیت های آزادسازی باید از فرمت `type(scope): subject` پیروی کنند.

**انواع معتبر:** `feat`، `fix`، `refactor`، `docs`، `test`، `chore`، `perf`، `style`، `ci`

**دامنه های معتبر:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

تغییرات شکستن: فوتر `BREAKING CHANGE:` یا `!` را بعد از محدوده اضافه کنید (مثلا `feat(api)!: drop /v0`).

### مستندات

- [ ] پاسهای `npm run check:docs-sync` (اجرای خودکار با پیشارتکاب)
- [ ] `npm run check:docs-all` می گذرد. `check:deprecated-versions` مشاوره ای آن نسخه هایی را که صریحاً به OmniRoute نسبت داده شده است (3.6.x و قبل از آن) پرچم می دهد و تاریخ ها را نادیده می گیرد.
- [ ] `npm run check:env-doc-sync` خارج می شود 0 کد — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env قرارداد دست نخورده است
- [ ] `npm run check:doc-links` از 0 — خارج می شود، هیچ مرجع نشانه گذاری داخلی شکسته پس از بازسازی
- [ ] `docs/architecture/ARCHITECTURE.md` برای storage/runtime drift بررسی شد
- [ ] `docs/guides/TROUBLESHOOTING.md` برای env var و عملیات رانش بررسی شد
- [ ] اگر `.env.example` تغییر کرد: `docs/reference/ENVIRONMENT.md` به روز شد
- [ ] اگر ویژگی جدید UI داشته باشد: `docs/guides/USER_GUIDE.md` آن را ذکر می کند
- [ ] اگر ویژگی جدید API دارد: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` به روز شده است
- [ ] اگر ویژگی جدید یک ماژول است: `docs/<MODULE>.md` اختصاصی وجود دارد
- [ ] اگر تغییر تغییر کند: `docs/guides/TROUBLESHOOTING.md` دارای یادداشت مهاجرت است

### i18n

- [ ] `npm run i18n:check` از حالت ترجمه 0 — (`.i18n-state.json`) در هماهنگی با اسناد منبع خارج می شود (هیچ منبع جابجایی در حالت سختگیرانه وجود ندارد؛ توصیه حالت هشدار برای لمس اسناد لحظه آخری قابل قبول است، اما باید قبل از برچسب زدن 0 باشد)
- [ ] `npm run i18n:check-ui-coverage` 0 — در هر منطقه UI در سطح پوشش 80٪ یا بالاتر از آن خارج می شود
- [ ] `npm run i18n:sync-ui:dry` 0 کلید گم شده را در تمام 66 منطقه هدف گزارش می کند (هر محلی به جز منبع `en` )
- [ ] اگر اسناد انگلیسی منبع تغییر کرد، `npm run i18n:run` اجرا کنید ( `OMNIROUTE_TRANSLATION_API_KEY` در `.env` نیاز دارد) قبل از برچسب زدن
- [ ] اگر جزئی باشد، میتوان مشارکتهای ترجمه را به نسخه بعدی موکول کرد (تراک در CHANGELOG)

### مهاجرت های پایگاه داده

- [ ] اگر `src/lib/db/migrations/` فایل های جدیدی دارد:
  - [ ] هر هجرت ناتوان است (`CREATE TABLE IF NOT EXISTS`و غیره)
  - [ ] مهاجرت های پیچیده در معاملات
  - [ ] شماره گذاری صحیح (بدون شکاف در ترتیب)
- [ ] تست در نصب تازه: `~/.omniroute/omniroute.db` حذف کنید و `npm run dev` را اجرا کنید
- [ ] آزمایش در نصب موجود: پشتیبان گیری از DB، اجرای مهاجرت، تأیید طرح
- [ ] اگر مهاجرت جداول را بازنویسی کند، فایلهای WAL (`-wal`، `-shm`) به درستی مدیریت میشوند

### کاتالوگ ارائه دهنده (تأیید شده توسط Zod)

- [ ] طرح `src/shared/constants/providers.ts` Zod در زمان بارگذاری معتبر است
  - [ ] همه ارائه دهندگان دارای فیلدهای الزامی هستند (`id`، `label`، `kind`، و غیره)
  - [ ] `freeNote` برای ارائه دهندگان رایگان جدید ارائه شده است
  - [ ] ارائه دهندگان OAuth `oauthConfig` را در `src/lib/oauth/constants/oauth.ts` ثبت کرده اند
- [ ] اگر ارائه دهنده جدید اضافه شود: مجری مربوطه در `open-sse/executors/`
- [ ] اگر فرمت OpenAI نیست: مترجم در `open-sse/translator/`
- [ ] مدل های ثبت شده در `open-sse/config/providerRegistry.ts`
- [ ] تست های واحد در طبقه بندی و مسیریابی ارائه دهنده پوشش `tests/unit/`

### رومیزی (Electron)

اگر `electron/` تغییر کرد:

- [ ] `npm run electron:smoke:packaged` می گذرد
- [ ] ساختها برای حداقل یکی از `:win`، `:mac`، `:linux` آزمایش شدهاند
- [ ] گواهی امضای کد منقضی نشده است (در صورت امضا)
- [ ] نسخه `electron/package.json` با ریشه `package.json` مطابقت دارد
- [ ] بهروزرسانی خودکار نشانگر کانال در صورت انتشار به `stable` بهروزرسانی شد

### Build Layout

مخزن از سه دایرکتوری خروجی مجزا استفاده می کند — هرگز آنها را با هم مخلوط نمی کند:

| دایرکتوری | هدف                                                      | پیگیری شد؟            |
| --------- | -------------------------------------------------------- | --------------------- |
| `src/`    | منبع برنامه (TypeScript / TSX)                           | بله                   |
| `.build/` | ساخت واسطه های خروجی — `next build` (`distDir`)          | نه (نادیده گرفته شده) |
| `dist/`   | بسته npm قابل حمل — مونتاژ شده توسط `assembleStandalone` | نه (نادیده گرفته شده) |

> **یادداشت اپراتور:** فهرست راه دور تصویر VPS `/usr/lib/node_modules/omniroute/app/` باقی می ماند. فقط** در مخزن** خروجی ساخت منتقل شد (`app/` → `dist/`). استقرار مهارتها محتویات `dist/` را در راه دور `app/` dir — بدون تغییر مسیر VPS مورد نیاز است.

**جریان تک ساخت:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT اجرا کنید `npm run build` و به دنبال آن یک `npm run build:cli` جداگانه برای استقرار — استفاده کنید `npm run build:release` که یک بازسازی تمیز نگهبان + در یک دستور انجام می دهد.

### اعتبار سنجی مصنوع

- [ ] `npm run build:release` موفق می شود و `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` تمیز — بدون `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, یا باقی مانده های محلی دیگر
- [ ] `dist/server.js` بعد از ساخت وجود دارد
- [ ] دود بسته بندی شده محلی اختیاری در زمان اجرا: `npm run dev:candidate -- validate` بعد از `npm run dev:candidate -- build` تاربال بسته بندی شده را روی `DATA_DIR` ایزوله چک می کند و `/api/health` + `/v1/models` بررسی می کند ( [به Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) مراجعه کنید)

<a id="tagging--release"></a>

### برچسب گذاری و انتشار

- [ ] قبل از ادغام انتشار PR: هر پا از** اعتبار سنجی نصب Docker** بر سر خود موفق شد. بستن PR اجراهایی را که هنوز در صف مانده یا در حال انجام است لغو می کند
- [ ] قبل از تگ: تمرین `npm-publish.yml` (`dry_run=true`) برای برچسب گذاری ( [جزئیات](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) ) سبز است
- [ ] در سر انتشار PR، کارهای `Lint`، `Build` و `Unit Tests` به عنوان `success` به پایان رسید. `Gate / CI` هم وقتی که رد شدند می گذرد
- [ ] پس از ادغام، `git fetch origin main` را اجرا کنید و فایل ها را با هم مقایسه کنید: `git diff --name-only <release PR head> origin/main`. بدون خروجی به این معنی است که `main` همان فایل های PR را دارد. قبل از تگ، منتظر هر کار `main` run باشید، زیرا برخی فقط در آنجا اجرا می شوند، مانند `Ecosystem E2E` و `Electron Package Smoke`. استثناء عبارتند از `Unit Tests` که قبلاً در PR گذشت و مشاغلی که به آنها نیاز دارند: `Coverage`، `SonarQube`، `Gate / CI` و `CI Dashboard`. وقتی اجرا به پایان رسید، آن ها را بخوانید. یک کار قرمز تگ را متوقف می کند تا زمانی که کسی آن را بخواند. هر خروجی به معنای انتظار برای کل اجراست. در هر صورت، تمرین npm و نصب های Docker در بالا مورد نیاز است
- [ ] اجرای `/generate-release-cc` (مهارت Claude Code ):
  - تگ `vX.Y.Z` را ایجاد می کند
  - برچسب و شاخه را فشار می دهد
  - انتشار GitHub را با بدنه تغییرات باز می کند
  - نصب کننده های Electron را (در صورت ساخته شدن) وصل می کند

آمار انتشار از `CHANGELOG.md` تگ است، بنابراین قبل از برچسب زدن، مجموع آن را بررسی کنید. ارگانی که پیش از آخرین آشتی پیش نویس شده است، می تواند شمارش های دیگری نیز داشته باشد. هر دو فایل را با هم رندر کنید** بعد از برچسب زدن** و در صورت عدم موفقیت رندر متوقف شود. دفتر کل میتواند از محدودیت 125000 نویسهای GitHub فراتر رود، بنابراین در پیوست میرود و بدنه پیشنویس انتخابشده را با آمار برچسبگذاری شده نگه میدارد.

- [ ] یا به صورت دستی:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

سومین آرگومان پیش نویس مارک داون است: یادداشت ها، نکات برجسته و اعتبار ارتقا دهید. بدون آن، بدن فقط آمار برچسب گذاری شده و یک اشاره گر به پیوست را دارد.

از یک فهرست خروجی تازه استفاده کنید. پیش نویس باید شامل یک بخش `Release by the numbers` با هر دو ردیف مشارکت کننده باشد. اگر برچسب `Entries by type` مجاور آن موجود باشد، باید جدول آن را دنبال کنید. رندر جداول تولید شده را با نسخه برچسب گذاری شده جایگزین می کند و نقاط برجسته اطراف را حفظ می کند. هرگز فهرست تغییرات درخت کاری را نمی خواند یا مجموع مشارکت کنندگان را دوباره محاسبه نمی کند. قبل از انتشار یا بهروزرسانی نسخه GitHub بدنه و دارایی ارائهشده را بررسی کنید. پیش نویس قبلی را منتشر نکنید.

### مستقر کنید

مهارتهای استقرار با استفاده از نور rsync flow — no `npm pack`، no `npm i -g`:

- [ ] از مهارت استقرار استفاده کنید که با هدف مطابقت دارد:
  - `/deploy-vps-local-cc` — محلی VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — هر دو
- [ ] قبل از استقرار، `dist/BUILD_SHA` == `git rev-parse --short HEAD` را تأیید کنید
- [ ] Build باید در جایی اجرا شود که `node_modules` واقعی است (خروج اصلی یا `npm ci`'d worktree — NOT یک درخت کاری همپیوند شده)
- [ ] نمونه اجرا شده تست دود:
  - باز کردن `/dashboard/health` → چک نسخه رشته مسابقات انتشار
  - درخواست `/v1/chat/completions` را علیه یک ارائه دهنده شناخته شده اجرا کنید
  - بررسی کنید `/api/monitoring/health` کلیدهای مدار `CLOSED` را برمی گرداند
  - تأیید پاسخ حمل و نقل MCP (`/mcp` HTTP، `/mcp-sse` SSE)

### پس از انتشار

- [ ] قبل از باز کردن PR که `main` را به شاخه انتشار بعدی باز میگرداند، قانون کاتالوگ را اجرا کنید که PR با آن روبرو خواهد شد. آن را روی شاخه خود PR اجرا کنید (در شاخه انتشار `SKIP` را چاپ میکند)، با `BASE_SHA` تنظیم شده در نوک شاخه آزاد: `node scripts/i18n/check-key-completeness.mjs --mode=pr`، سپس دوباره با `--catalog=cli`. PR را آماده بررسی باز کنید، نه به عنوان پیش نویس
- [ ] اجرای `/capture-release-evidences-cc` (مهارت Claude Code )
  - ویژگیهای جدید WebP screenshots/recordings را ضبط میکند
  - به انتشار یادداشت ها / پست وبلاگ پیوست می کند
- [ ] به روز رسانی GitHub Discussions / Discord با اعلام انتشار
- [ ] نقطه عطف باز برای نسخه بعدی
- [ ] اگر مهم است: بحث را پین کنید یا در `news.json` برای بنر درون برنامه پست کنید

### دروازه پرتاب عمومی رادار

اعلام رادار عمداً با `active: false` انجام شده است. پس از اثبات هر مورد زیر، فعال سازی یک تغییر جداگانه است:

- [ ] همه Radar PRs انباشته شده ادغام شده اند و CI نوک انتشار سبز است
- [ ] نصب کنید و تأیید کنید که صفحههای رادار بهطور پیشفرض قابل مشاهده هستند و همگامسازی فید تا زمان انتخاب، بیکار میماند
- [ ] Smoke `GET /planos`، `/termos`، `/privacidade`، و `/reembolso` در میزبان رادار نامگذاری شده
- [ ] ضبط اپراتور identity/contact/address و بررسی قانونی مورد تایید مالک در سرویس خصوصی
- [ ] Stripe Checkout و webhook امضا شده را فقط در حالت آزمایشی تمرین کنید
- [ ] یک تحویل ایمیل رمزگذاری شده تراکنشی را با sender/domain تایید شده انجام دهید
- [ ] بازیابی پشتیبان و یک اجرای تحقیقاتی تحت نظارت و با محدودیت بودجه را اثبات کنید
- [ ] قبل از پذیرش مدارک اهدایی، خط مشی بررسی BRL/PIX را تأیید کنید
- [ ] Checkout عمومی را فقط بعد از گیت های قبلی فعال کنید، سپس `news.json` ID جدید را فعال کنید
- [ ] تأیید کنید که بنر صفحه اصلی از کپی بومیسازی شده استفاده میکند و پس از رد شدن یک ID قدیمی، یک ID جدید دوباره ظاهر میشود.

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

## v3.8.0 چک های +

قبل از ارسال نسخه نسخه 3.8.x، این موارد اضافی را تأیید کنید:

- [ ] چکمه های `omniroute --tray` در macOS (systray2 در `~/.omniroute/runtime/` نصب شده است)
- [ ] چکمههای `omniroute --tray` روی Linux (نیاز به DISPLAY دارد؛ در صورت تنظیم نشدن، خطای برازنده دارد)
- [ ] چکمههای `omniroute --tray` روی Windows (PowerShell NotifyIcon، بدون باینری اضافی)
- [ ] `omniroute config tray enable` ورودی autostart را ایجاد می کند. غیر فعال کردن آن را حذف می کند
- [ ] `npm install -g omniroute@<this-version>` postinstall را بدون خروجی کشنده اجرا می کند
- [ ] مسیر بهروزرسانی عمقهای اختیاری را نگه میدارد: `omniroute update --apply` و بهروزرسانی خودکار `npm install -g … --include=optional` اجرا میکنند تا `optionalDependencies` (better-sqlite3، keytar، و پشته llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`، `@huggingface/transformers`، `js-tiktoken`) از یک بهروزرسانی جان سالم به در ببرند. لایه ultra `modelPath` SLM نیز به مدل tinybert نیاز دارد که در اولین استفاده به صورت خودکار در `${DATA_DIR}/models/llmlingua` بارگیری شود. Postinstall (`scripts/build/colocateOptionals.mjs`) سپس بسته اختیاری SLM را در `dist/node_modules` قرار میدهد تا کارگر یک مثال SINGLE `@huggingface/transformers` ^4.3.2 — را حل کند که ردیابی مستقل فقط ترانسفورماتورها را بستهبندی میکند، نه اختیاریهای وارد شده به صورت دینامیکی، بنابراین کارگر بدون این کار، llmlingua-2 SLM در مقابل روتها بارگذاری میکند.
- [ ] `omniroute status` بدون `.env` کار می کند (مسیر رمز CLI، فقط حلقه بک)
- [ ] `curl http://localhost:20128/api/shutdown` 401 را برمی گرداند (مسیر همیشه محافظت شده)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 را برمی گرداند (محافظ حلقه ای)
- [ ] زمان اجرای SQLite در اولین اجرا به `bundled` تبدیل می شود (باینری همراه که برای پلتفرم معتبر است)
- [ ] زمانی که `node_modules/better-sqlite3` حذف می شود زمان اجرای SQLite به `runtime` برمی گردد
- [ ] فیلتر MCP هوشمند خروجی `playwright-mcp browser_snapshot` واقعی را فشرده می کند (≥ 50٪ کاهش)
- [ ] همه 10 فایل `skills/omniroute*/SKILL.md` به صورت عمومی از طریق GitHub URL خام قابل واکشی هستند
- [ ] جادوگر سوار شدن، مرحله تور ردیف «چگونه کار میکند» را در راهاندازی جدید نشان میدهد
- [ ] ویجت پوشش ردیف داشبورد خانه تعداد configured/active را نشان می دهد

---

## برش LTS 3.9.0 (در نسخه 3.8.58 تمرین شده است)

بعد از نسخه 3.8.59 نسخه بعدی 3.9.0 است و نوک آن به دو شاخه با عمر طولانی تبدیل می شود: `stable/v3` (خط v3 LTS، npm `latest`) و `develop` (v4، به 4.0.0، npm `nightly` کوبیده شده است). مدل branch/channel، فوروارد پورت و برچسبها در [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) هستند. طرح در [ROADMAP](../../ROADMAP.md) (فاز 3) است. برش یک بار اجرا می شود. 3.8.58 آن را از انتها به انتها در یک چنگال تمرین می کند و 3.8.59 با [چک لیست GO/NO-GO](./LTS_GO_NO_GO.md) بسته می شود.

### اجرای خشک (فقط خواندنی، ایمن در هر زمان)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

اجرای خشک برش واقعی را اجرا کنید در حالی که فریز انتشار 3.9.0 هنوز باز است — شاخه ها بعد از تگ و قبل از اینکه فاز 12c فریز را بلند کند ایجاد می شوند.

### تمرین 3.8.58 (فقط چنگال)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

توسعه bump commit با git plumbing ساخته شده است (هیچ درخت کاری لمس نمی شود) و همان پنج فایل را به عنوان یک commit cycle-open ایجاد می کند: `package.json`، `open-sse/package.json`، `electron/package.json`، `package-lock.json` و `docs/openapi.yaml`. قسمت `[4.0.0]` CHANGELOG و آینه های i18n آن بر روی `develop` پس از آن، قبل از اولین PR باز می شود. اسکریپت هرگز تغییر نمی کند npm dist-tags — آنهایی را که روی یک بسته اسکرچ هستند تمرین می کنند.

### مصنوع پیش نمایش PR (یک بار بسازید، همان بایت ها را تبلیغ کنید)

`.github/workflows/preview-artifact.yml` یک تاربال تولیدی را از سر PR میسازد و همان ساخت را تأیید میکند (قطع #8084 (a)). فقط PRs مخزن مشابه. چیزی منتشر نمی شود

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

اجرا `npm ci`، `npm run build:cli-api`، `npm run build:release`، `npm run check:pack-artifact` را انجام میدهد، tarball را بستهبندی میکند، `npm run check:pack-boot` (اسرار جعلی، دادههای زودگذر dir) را اجرا میکند، دوباره بستهبندی میکند و ناموفق میشود، مگر اینکه خلاصه یکسان باشد، سپس `artifact-identity.json` را ثبت میکند (head SHA، پایه SHA، lockfile hash، پلتفرم ABI، سیاست، arch، پلتفرم — arch `scripts/release/artifact-identity.mjs`) و تربل را در کار جداگانه ای تصدیق می کند. ترویج یک پیشنمایش به معنای نصب آن تاربال است: هرگز از منبع بازسازی نکنید.

### برش (3.9.0، بعد از GO)

1. GO ضبط شده در [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` چاپ `RESULT: READY`.
3. شاخهها را روی `origin` با دست با دستوراتی ایجاد کنید که در حالت خشک، — چاپ میشود و اسکریپت از فشار دادن به `origin` خودداری میکند. برای استفاده مجدد از commit توسعه بررسی شده، ابتدا تمرین `--execute` را روی نوک 3.9.0 در مقابل فورک خود اجرا کنید. هر دو SHAs چاپ می کند و همان commit ها را می توان فشار داد:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. قبل از فرود اولین PR `stable/v3` و `develop` (قوانین صف ادغام + ) محافظت کنید.
5. جریانهای کاری غیرفعال با وجود شاخه روشن میشوند: `forward-port.yml` (فشار به `stable/v3`)، `validate-stable-pr.yml` (PRs به `stable/v3`) و `nightly-v4-build.yml` ( `develop` میسازد). قبل از go-live، مخزن `secrets.FORWARD_PORT_TOKEN` مخزن را تنظیم کنید (بنابراین CI روی فوروارد پورت PRs اجرا شود). انتشار شبانه خاموش می ماند تا زمانی که مالک متغیر مخزن `vars.NIGHTLY_PUBLISH` روی `true` تنظیم کند و انتشارات معتمد npm `nightly-v4-build.yml` بپذیرد. وضوح کانال `scripts/release/dist-tag.mjs` است، همان حل کننده `npm-publish.yml` استفاده می کند.
6. کانال ها را بررسی کنید: `npm view omniroute dist-tags --json` `latest` = 3.9.0 را نشان می دهد و تا زمانی که نسخه 4 منتشر نشود `next` / `nightly` وجود ندارد.
7. برگشت، در صورت نیاز: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` و `npm dist-tag add omniroute@3.8.59 latest`.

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
