# Quality Gates Reference (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

این سند مرجع رسمی تمام دروازههای کیفیت CI در OmniRoute است.
این سند هر دروازه، مواردی که اعتبارسنجی میکند، job مربوط به CI که در آن اجرا میشود، اینکه آیا از
خط مبنای ratchet یا سیاست قبول/رد استفاده میکند، و اینکه آیا build را مسدود میکند یا صرفاً جنبه مشورتی دارد، شرح میدهد.

برای مشاهده خلاصهای کوتاه و سیاست allowlist، به بخش «دروازههای کیفیت و Ratchetها»
در `AGENTS.md` مراجعه کنید. برای ارزیابی انتقادی، طبقهبندی بلوغ و برنامه مستقل از ابزار
برای بازتولید همین سیستم، به
[راهنمای دروازه کیفیت](../ops/QUALITY_GATE_PLAYBOOK.md) مراجعه کنید.

---

## موجودی گیت و پروفایلهای اجرا

### پذیرش کاندیدا

گردشکارهای CI و Quality Gates هرکدام یک verdict پایدار صادر میکنند: `Gate / CI` و
`Gate / Quality`. سیاست پذیرش نسخهگذاریشدهٔ آنها هر job بالادستی را بهعنوان الزامی یا
توصیهای مشخص میکند. یک job الزامیِ قابلاعمال باید موفق شود: نتایج مفقود،
لغوشده، ردشده، در انتظار و ناشناخته نمیتوانند PASS را برقرار کنند. یک طبقهبندی معتبر
فقطمستندات یا فقطکاتالوگ میتواند یک lane کد را غیرقابلاعمال کند؛ یک PR بدون کد در
عوض باید job `test-doc-pinned` (شرط `pr-without-code`) را داشته باشد؛ یک PR پیشنویس
کاندیدای پذیرفتهشده نیست. برچسب `hotfix` شواهد را معاف نمیکند.

هر دو گردشکار، PRها به شاخههای main/release، pushها به `main`، dispatch دستی
و رویدادهای merge-group را پوشش میدهند. Push، dispatch و merge-group انتخاب کامل را اجرا
میکنند. Pushها به `release/**` آنها را آغاز نمیکنند (2026-10-18): هر تغییر قبلاً
ماتریس را روی PR خود اجرا کرده است و ترکیب ادغامشده وظیفهٔ Release-Green است
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Forkها و merge groupها برای jobهایی که در
حالت عادی runnerهای self-hosted را انتخاب میکنند، از runnerهای hosted استفاده میکنند؛
پیش از rollout باید کافیبودن ظرفیت hosted تأیید شود.

یک PR معمولی انتخاب سریع را اجرا میکند. laneهای `full-code` در سیاست پذیرش
(package artifact، Electron smoke، Bun SQLite، ecosystem و protocol clients) فقط روی
یک پیشنویس صف Mergify یا در اجرای کامل اجرا میشوند:
`gh workflow run ci.yml --ref <branch>`. مجموعهٔ یکپارچهسازی (`test-integration`، دو
shard) در 2026-11-28 از آن laneها جدا شد و روی هر PR کدیِ آماده اجرا میشود: زمانی که
فقط در دستهٔ omni-queue اجرا میشد، PRای که یک تست یکپارچهسازی را خراب کرده بود در
خودش سبز و در دسته قرمز بود.

E2E مرورگر (`test-e2e`، نه shard، شرط `e2e-surface`) به همان دلیل در 2026-11-29 از آنها
جدا شد: #21442 یک modal داشبورد را تغییر داد، E2E را در CI خودش رد کرد و یک spec را در
دستهٔ omni-queue شکست داد. اجرای کامل همچنان آن را برای هر diff دارای کدی که فقطتست
نیست اجرا میکند. یک PR آماده آن را اجرا میکند، و `Gate / CI` زمانی آن را الزامی
میکند که diff سطح E2E را لمس کند؛ PRهای دیگر آن را رد میکنند. این سطح یک خروجی
classifier است، `e2eSurface`
(`touchesE2eSurface()` در `scripts/quality/classify-pr-changes.mjs`) که هم توسط
`if` مربوط به job و هم شرط پذیرش خوانده میشود. این خروجی آنچه را PR روی رأس base
تغییر میدهد میخواند: فایلهای merge commit که اجرا checkout میکند، در مقایسه با
اولین والد آن
(`scripts/quality/pr-merge-files.mjs`، که با `--e2e-surface-from` ارسال میشود). پرچمهای
دیگر `base.sha..head.sha` را میخوانند، و در PRای که از base خود عقب است، آن diff
هم تغییرات base از زمان انشعاب را بهصورت معکوس فهرست میکند (#21344، با 103 commit
عقبماندگی: 333 فایل در برابر 8). وقتی فهرست merge commit قابل خواندن نباشد،
`e2eSurface` برابر `true` است. این سطح شامل موارد زیر است:

- رابط: دامنهٔ تغییر `ui` (`src/app/(dashboard)/**` و
  `src/shared/components/**`)، بقیهٔ `src/app/**` بدون `src/app/api/**` و بدون
  route handlerها (صفحههای خارج از dashboard، layoutها، `globals.css`، صفحههای
  خطا) و kit عرضهشدهٔ `packages/ui-kit/**`؛ در هر مورد بدون تستها و
  مستندات آنها؛
- ورودیهایی که هر صفحه از آنها عبور میکند: `src/proxy.ts` و `src/server/authz/**`
  (pipeline مربوط به authz دسترسی به هر صفحه، ازجمله مسیر `/login`، را تعیین میکند)،
  `next.config.*`،
  `postcss.config.*`، `package-lock.json` (ارتقای `next`، `react` یا
  `@playwright/test` برنامه یا runner خود مجموعه را تغییر میدهد)،
  `src/i18n/request.ts` و `src/i18n/routeNamespaces.generated.json`، بدون تستها و
  مستندات آنها؛
- فایلهای خود مجموعه: `tests/e2e/**` بدون فایلهای `*.test.*` در آن (موارد
  `ecosystem`، `protocol-clients` و `system-failover` به jobهای دیگری تعلق دارند؛
  `testMatch` مربوط به Playwright برابر `**/*.spec.ts` است، بنابراین آنچه اهمیت دارد
  specها و ماژولهای کنار آنهاست که import میکنند)،
  `playwright.config.*`،
  `scripts/quality/balance-e2e-shards.mjs`،
  `config/quality/e2e-timings.json` و `scripts/dev/run-next-playwright.mjs` (سروری
  که Playwright راهاندازی میکند).

عمداً موارد زیر کنار گذاشته شدهاند تا چنین PRای همچنان ابتدا specهای E2E را در دستهٔ
omni-queue برآورده کند:

- فقط `package.json`: اسکریپتهای آن اغلب تغییر میکنند و برنامه را تغییر نمیدهند (ارتقای
  dependency همچنین `package-lock.json` را تغییر میدهد که محاسبه میشود)؛
- `public/**`: فایلهای ایستایی که server همانطور که هستند ارائه میکند؛
- `src/i18n/messages/**`: یک diff فقطکاتالوگ کد محسوب نمیشود، بنابراین build موردنیاز
  job مربوط به E2E برای آن اجرا نمیشود و موج ترجمه متعلق به release است؛
- hookها و storeهای مشترک خارج از این مسیرها: بدون یک import graph هیچ پیشوند مسیری
  آنها را مشخص نمیکند؛
- کد backend: `src/app/api/**` و هر route handler مربوط به Next
  (`route.ts`، `.tsx`، `.js`، `.mjs`) در هر جای دیگری زیر `src/app/**`، مانند
  `src/app/a2a/route.ts` و `src/app/healthz/route.ts`. یک handler زیر
  `src/app/(dashboard)/**` همچنان در دامنهٔ `ui` باقی میماند.

PRهایی که از زمان این شرط، پیش از `Gate / CI` باید نه shard را داشته باشند، علاوه بر PRهای
قابلیت روی این سطح:

- PR مربوط به release به `main`، بهمحض خروج از حالت پیشنویس: merge commit آن کل چرخه
  را دربر دارد؛
- PRهای sync-back (`main` به `release/vX.Y.Z` بعدی) که merge آنها یک فایل رابط یا یکی
  از ورودیهای بالا را وارد میکند؛
- PR ربات از `chore/derived-refresh`، زمانی که
  `config/quality/e2e-timings.json` را تغییر میدهد.

هر receipt از نوع JSON، SHA بررسیشده، اجرای workflow و تلاش را مشخص میکند.
CLI عدم تطابق checkout/event SHA را رد میکند. تستهای workflow عضویت در سیاست را به
فهرست `needs` مربوط به job verdict متصل میکنند تا lane جدید یا حذفشده نتواند بیسروصدا
ناپدید شود. receiptها workflow خودشان را پوشش میدهند، نه publication، deployment یا
درونمایهٔ یک scanner توصیهای موجود را. فعالکردن هر دو نام check در قوانین branch یک
تغییر مدیریتی جداگانه است؛ افزودن این jobها بهخودیخود از یک branch محافظت نمیکند.

### صف ادغام

> **2026-11-19: صف ادغام Mergify بازنشسته شد** (تصمیم مالک). `.mergify.yml` دیگر صفی را تعریف
> نمیکند و فرمانهای Mergify را که یک pull request را ادغام یا بازنویسی میکنند، رد میکند.
> PRهای انتشار تا زمانی که omni-queue در حالت زنده اجرا شود، طبق مجموعهقواعد مخزن با نام
> "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`) بهصورت دستی
> ادغام میشوند و پس از آن از طریق omni-queue ادغام خواهند شد ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)).
> مدیریت draftهای Mergify در workflow که در ادامه توضیح داده شده، همچنان در `ci.yml` و `quality.yml`
> وجود دارد، اما دیگر هیچ draftای از Mergify باز نمیشود.

برچسب `queue` یک PR را به صف Mergify (`.mergify.yml`) میفرستد. Mergify یک PR پیشنویس را
در شاخهای با نام `mergify/merge-queue/` باز میکند، CI انتخاب کامل را در آنجا اجرا میکند و
PR اصلی زمانی ادغام میشود که `Gate / CI`، `Gate / Quality` و `Merge integrity (changelog + generated skills)` با موفقیت عبور کنند.

پس از خارج شدن از صف، یک push همیشه PR را دوباره وارد صف نمیکند. روی آن نظر `@mergifyio queue` بگذارید.

### ویرایش عنوان/بدنه PR و تغییر مقصد

`ci.yml`، `quality.yml` و `api-route-typecheck.yml` به رویداد `edited` مربوط به
`pull_request` گوش میدهند؛ GitHub این رویداد را برای دو وضعیت متفاوت ارسال میکند:

- **تغییر base** (تغییر مقصد، مانند هر release-freeze). این رویداد شامل
  `changes.base` است. اجرا، head را روی base جدید دقیقاً مانند یک `synchronize` اعتبارسنجی میکند،
  در گروه همزمانی مشترک، بنابراین اجرای قدیمی روی base قبلی را لغو میکند.
- **ویرایش عنوان یا بدنه** (`changes.title` یا `changes.body`، بدون `changes.base`). رباتها برای
  هر pull request چند مورد از این رویدادها را ایجاد میکنند: Mergify خلاصه صف خود را در draftهایش
  مینویسد، CodeRabbit خلاصه خود را اضافه میکند و برنامه Blacksmith پابرگ خود را درج میکند.
  چنین اجرایی گروه همزمانی مخصوص خود را میگیرد (`-metadata-edit-<run_id>`)، بنابراین نمیتواند
  اجرای واقعی روی همان head را لغو کند و همه jobها، از جمله `Merge integrity`، رد میشوند. نتیجه
  اجرا `skipped` خواهد بود.

رویداد `edited` که هیچیک از تغییرات را نام نبرد، همهچیز را اجرا میکند.

نام یک job ردشده با expression ارزیابینشده `name:` آن تعیین میشود؛ بنابراین هر jobی که
consumer نام check آن را میخواند (`Gate / CI`، `Gate / Quality`،
`Merge integrity (changelog + generated skills)`، `API Route Typecheck`) یک نام expression دارد.
در نتیجه، job ردشدهٔ یک اجرای ویرایش هرگز نام موردنیاز را نمیگیرد و check اجرای واقعی، برای
قواعد شاخه، Mergify و omni-queue، جدیدترین check با آن نام باقی میماند. یک check ردشده با نام
موردنیاز، برای قواعد شاخه بهصورت موفق و برای Mergify بهصورت ناموفق خوانده میشود؛ وضعیتی که
در یکی از موارد باعث شد Mergify، شمارهٔ #18961 را از صف خارج کند (2026-11-04).
omni-queue اجازه نمیدهد اجرایی که نتیجهاش `skipped` بوده، اجرای واقعی روی آن head را کنار بزند
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
این قرارداد توسط `tests/unit/ci-mergify-candidate.test.mjs` و
`tests/unit/merge-queue/workflows.test.mjs` تثبیت شده است.

### شواهد حفظشده در کاهشدهندهٔ پذیرش

`scripts/quality/validate-release-acceptance.mjs` یک plan ارائهشده و manifestهای آن را کاهش
میدهد؛ این اسکریپت ثابت نمیکند که plan کل pipeline انتشار را پوشش میدهد.
گزارشهای آن صراحتاً `releaseAcceptance: false` را تنظیم میکنند، حتی زمانی که آن plan
`VERIFIED` باشد. workflow مربوط به `release-acceptance.yml` همچنان از fixtureهای سایه استفاده
میکند، نه receiptهای واقعی build، package، boot یا promotion.

CLI برای راستیآزمایی شواهد حفظشده به `--evidence-root` نیاز دارد. فایلها بهصورت
`<evidence-root>/<artifact_id>/<member>` resolve میشوند و با SHA-256 هش میشوند. یک رکورد PASS
بدون evidence، فایل مفقود یا تغییرکرده، مسیر ناامن یا symlink مانع راستیآزمایی میشود.
فایلهای مفقود معادل logهای موفق و خالی نیستند. بررسیهای موجود SHA/run/attempt همچنان مستقل
هستند: تطابق بایتها نمیتواند یک receipt منقضی را نجات دهد. یکپارچگی فایل، اثباتی برای
اصالت اجرای برنامه یا promotion artifact نیست.

### فهرست موجودی اسکن ایستا

موجودی نسخهگذاریشدهٔ npm-alias و عضویت در static-scan در
`config/quality/gate-manifest.json` قرار دارد. برای اعتبارسنجی نام اسکریپتها و فرمانهای دقیق
در برابر `package.json`، دستور `npm run check:gate-manifest` را اجرا کنید؛ افزودن، حذف و
تغییر فرمان باعث شکست هم hook محلی و هم jobهای طبقهبندی تغییر در CI میشود.
یک alias نه یک job از workflow است، نه نمونهای از matrix و نه یک مورد آزمون؛ این شمارشها
نباید بهجای یکدیگر ارائه شوند.

برای مشاهدهٔ aliasهای انتخابشده بدون اجرای آنها، از
`npm run quality:scan -- --list` یا `npm run quality:scan:fast -- --list`
استفاده کنید. runner نقطهٔ ورود npm را فراخوانی میکند، بنابراین runtime آن (از جمله Bun در
صورت پیکربندی) حفظ میشود. manifest، aliasهای خارج از آن profileها را بهعنوان مواردی که
جداگانه فراخوانی میشوند ثبت میکند و فرمانهای نگهداری در profileهای اسکن فقطخواندنی ممنوع
هستند.

این profileها فقط static scan را پوشش میدهند. آنها آزمونهای محصول، coverage، بستهبندی،
بررسیهای خارجی یا پذیرش کامل انتشار یک candidate را تأیید نمیکنند. پذیرش workflow از
`config/quality/admission-policy.json` مرتبط و `scripts/quality/admission-verdict.mjs`
استفاده میکند. profileهای release-observer جداگانه باقی میمانند؛ checkها و receiptهای
قابلاعمال آنها را مستقل بررسی کنید. فرمانهای ایستای کامل observer در
`config/quality/release-green-static-profile.json` اعلام شدهاند و شامل `audit:deps`،
انتخاب mutation-test و بررسیهای ترجمه هستند. loader فرمانهای npm را در برابر package.json
و declarationهای مدلسازیشدهٔ CI/Quality اعتبارسنجی میکند؛ بهجای اجرای tokenهای shell بهعنوان
argument، drift را رد میکند. خروجی SKIP/INCOMPLETE موردنیاز scanner نمیتواند PASS را اثبات کند.
profile، exclusionهای خارجی خود را ثبت میکند و جایگزین coverage میزبانیشده، matrixهای آزمون،
شواهد package یا deployment نمیشود. موجودی متنی زیر یک مرجع است، نه مدرکی که ثابت کند یک gate
واقعاً اجرا شده است.

اسکریپتها در `scripts/check/` (gateهای policy) و `scripts/quality/` (موتور ratchet) قرار دارند.
مرجع حقیقت CI، `.github/workflows/ci.yml` است.

### مسیر سریع PR انتشار (`quality.yml`)

`.github/workflows/quality.yml`، CI را در PRهای مربوط به main/release، پوشهای
انجامشده به `main`، dispatch و گروههای merge تکمیل میکند. PRها از بررسیهای سریع
مبتنی بر فیلتر مسیر استفاده میکنند. ساخت تکراریِ غیرفعال دائمی حذف شده است؛ بررسیهای
واقعی build/package/boot همچنان در CI باقی ماندهاند. مجموعه تست واحد و vitest فقط در CI
اجرا میشوند (`Unit Tests (N/16)` و `Vitest`).

| Job                                              | Scope                                                                                                                                         | Blocking             |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | PRهای مستندات/کد؛ ارجاعهای مستندات API و docs-all                                                                                             | بله                  |
| `Fast Quality Gates`                             | PRهای کد؛ بررسیهای ایستایی که هیچ jobای از ci.yml اجرا نمیکند، ratchetهای کد جدید، ratchet مربوط به TS7، تستهای خواهرِ فراموششده (اطلاعرسانی) | بله                  |
| `Impacted unit tests (TIA shadow)`               | PRهای کد؛ تستهای واحدی که تغییر بر آنها اثر میگذارد، بهعنوان شواهدی برای #8084 (خارج از `Gate / Quality`)                                     | خیر                  |
| `Merge integrity (changelog + generated skills)` | PRهای غیرپیشنویس؛ همگامسازی changelog و مهارتهای تولیدشده                                                                                     | بله، شامل فورکها نیز |

#### گزارش تستهای خواهرِ فراموششده

`npm run check:forgotten-sibling-tests` بهعنوان مرحلهای اطلاعرسانی در `Fast Quality Gates` اجرا میشود و
از حلکننده import مورد استفاده در نقشه اثرگذاری تست دوباره استفاده میکند.
برای هر ماژول تولیدیِ تغییریافته، زنجیرههای قطعیِ
`changed module/symbol -> static consumer -> candidate sibling test` را زمانی گزارش میکند که تست نامزد
در diff درخواست pull وجود نداشته باشد. خلاصه Markdown و نتیجه JSON بهعنوان
artifact گردشکار `forgotten-sibling-tests` نگهداری میشوند تا پیش از هرگونه عرضه مسدودکننده، برای کالیبراسیون استفاده شوند.

بازصادراتهای barrel و importهای پویا فقط عیبیابی resolution هستند؛ آنها هرگز
یافتهای مسدودکننده ایجاد نمیکنند. استثناهای بررسیشده در
`config/quality/forgotten-sibling-allowlist.json` قرار دارند. هر ورودی باید consumer و تست نامزد را نامگذاری کند،
منطقی مشخص ارائه دهد و به یک issue یا pull request در GitHub پیوند دهد. ورودیهای نادرست باعث توقف امن میشوند. استثناها
نمیتوانند تست نامزد حذفشده یا diffای را که `.skip`/`.todo` اضافه میکند سرکوب کنند؛
تضعیف assertion و سایر روشهای پنهانسازی همچنان تحت مدیریت gate مستقل و مسدودکننده
`check:test-masking` باقی میمانند.

### Job: `lint`

برای تغییرات کد در PRهای پذیرفتهشده به `main` یا `release/**` اجرا میشود. در صورت شکست، merge را مسدود میکند.

| اسکریپت (`npm run ...`)           | اعتبارسنجی میکند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | مسدودکننده                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | نسخهٔ Node.js در محدودهٔ پشتیبانیشده قرار دارد                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | بله                                     |
| `check:cycles`                    | importهای حلقوی در سراسر `src/` + `open-sse/` (مبتنی بر AST و با resolve شدن `paths` در tsconfig). اجرای مستقیم، هر زمان که چرخهای وجود داشته باشد، با کد خروجی 1 خاتمه مییابد (از #15281 بهصورت fail-closed) و SCCها را فهرست میکند. `check:cycles:ratchet` (آنچه CI اجرا میکند) زمانی مسدود میکند که تعداد از سقف `metrics.cycles` در `quality-baseline.json` بیشتر شود — در حال حاضر 14، با `direction: down`؛ بنابراین فقط میتواند کاهش یابد (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | بله (ratchet)                           |
| `check:boundary`                  | coupling بین `open-sse → src`: importهای یکتای فایلبهفایل از موتور به برنامه (`scripts/quality/measure-boundary.mjs`؛ فهرست edgeها، backlog اصلاحی v4 core/module-split است). اجرای مستقیم = گزارش توصیهای (مانند `quality:boundary`). `check:boundary:ratchet` (آنچه CI اجرا میکند و همچنین در حلقهٔ ratchet مربوط به fast-gates در `quality.yml` قرار دارد) زمانی مسدود میکند که تعداد از سقف `metrics.boundaryOpenSseToSrc` در `quality-baseline.json` بیشتر شود — مقدار اولیه برابر با 771 اندازهگیریشده، با `direction: down`؛ `--update` فقط آن را کاهش میدهد؛ در PRها نسبت به base محاسبه میشود (`--base-ref`، در ادامه ببینید)                                                                                                                                                                                                                                                                                                                                                                                                      | بله (ratchet)                           |
| `check:route-validation:t06`      | وجود schemaهای Zod در همهٔ routeها (سیاست Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | بله                                     |
| `check:any-budget:t11`            | تعداد `@ts-expect-error // any` از بودجه تجاوز نمیکند (catraca ردهٔ 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | بله                                     |
| `check:provider-consistency`      | هر ارائهدهنده در `providers.ts` دارای ورودی متناظری در `providerRegistry.ts` است (و برعکس، در محدودهٔ فهرست مجاز)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | بله                                     |
| `check:model-lifecycle`           | سه جدول مسیریابی که بهصورت دستی نگهداری میشوند با snapshot چرخهٔ عمر ثبتشده در مخزن (#11503) سازگار باقی میمانند: `FITNESS_TABLE` (`taskFitness.ts`) برای هیچ شناسهٔ بازنشستهای که `REGISTRY` بتواند مسیریابی کند امتیاز ثبت نمیکند؛ هدف هر `BUILT_IN_ALIASES` در `REGISTRY` وجود دارد و در snapshot شناسههای بازنشسته وجود ندارد؛ هر شناسهٔ بازنشستهای که همچنان در `REGISTRY` است، forward میشود یا در `allowedRetiredInCatalog` فهرست شده است؛ و هیچ مبدأ یا مقصد `DEFAULT_DEGRADATION_MAP` در آن snapshot بازنشسته نیست. این بررسی ثابت نمیکند که یک مدل در حال حاضر توسط یک upstream فعال ارائه میشود. آفلاین — با `config/quality/model-lifecycle.json` مقایسه میکند؛ این فایل با اجرای دستی `npm run quality:refresh-model-lifecycle` بهروزرسانی میشود (نیازمند شبکه؛ به CI متصل نیست). `allowedRetiredInCatalog` یک ratchet کاهشی است: فقط همراه با یک issue پیگیری، ورودی اضافه کنید.                                                                                                                                              | بله                                     |
| `check:fetch-targets`             | هر `fetch("/api/...")` در `src/` سمت کلاینت به یک `route.ts` واقعی resolve میشود                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | بله                                     |
| `check:deps`                      | همهٔ وابستگیهای قابل نصب با `npm install` در سراسر هر `package.json` موجود در مخزن، در `dependency-allowlist.json` قرار دارند؛ بستههای جدیدِ بدون نسخهٔ ثابت یا slopsquatted علامتگذاری میشوند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | بله                                     |
| `audit:deps`                      | npm audit از هر پنج lockfile مستقل (ریشه، Electron، افزونههای OpenCode نسخهٔ 1/2 و ارائهدهنده) انجام میشود. هشدارهای سطح بالا و بحرانی، pull requestای را که `package.json` یا `package-lock.json` یکی از این ریشهها را تغییر دهد، مسدود میکنند؛ همچنین هر اجرای غیر PR نیز مسدود میشود (Release-Green شبانه، base-red را باز میکند)؛ سایر pull requestها یک هشدار دریافت میکنند. استثناهای بررسیشده و دارای تاریخ انقضا در `config/quality/dependency-audit-exceptions.json` (مشترک با `check:vuln-ratchet`) میتوانند هشدارهای فهرستشده و غیر بحرانیِ یک بستهٔ صرفاً توسعهای را پوشش دهند؛ بخش «استثناهای هشدار وابستگی» را در ادامه ببینید. ممیزیهای مفقود یا ناموفق INCOMPLETE هستند و مسدود میکنند. هشهای lock و گزارشهای هر محدوده نگهداری میشوند.                                                                                                                                                                                                                                                                                     | بله                                     |
| `check:lockfile`                  | یکپارچگی `package-lock.json` — رجیستری https، هشهای یکپارچگی، بدون بازنویسی میزبان                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | بله                                     |
| `check:licenses`                  | فهرست مجاز مجوزهای SPDX برای وابستگیهای تولیدی                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | بله                                     |
| `check:tracked-artifacts`         | بدون مصنوعات ساخت / پیوندهای نمادین `node_modules` کامیتشده (همچنین در هوک پیشکامیت husky اجرا میشود؛ پیشپوش عمداً سبک است — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | بله                                     |
| `check:ai-attribution`            | بدون دنبالهٔ `Co-Authored-By` مربوط به هوش مصنوعی/بات یا پانویس تولیدشده توسط هوش مصنوعی در کامیتهای PR، عنوان یا بدنه — قانون سختگیرانهٔ #16 (در حلقهٔ دروازههای سریع `quality.yml` برای PR→`release/**` قرار دارد — محتوای payload رویداد را میخواند و خارج از PRها کاری انجام نمیدهد — و یک مرحلهٔ مخصوص PR در lint `ci.yml` برای PR→`main`؛ همچنین در هوک `commit-msg` husky؛ همنویسندگان انسانی مجازند؛ #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:vitest-exclusions`         | هر استثنای Vitest یک issue پیگیری را نام میبرد و در `config/quality/vitest-exclusions.json` ظاهر میشود (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | بله                                     |
| `check:file-size`                 | فایلهای منبع (`.ts`/`.tsx` در `src/`، `open-sse/`، `electron/`، `bin/`) باید در محدودهٔ `cap` بمانند و فایلهای آزمون (`*.test.ts(x)`) در محدودهٔ `testCap` باشند؛ فایلهای منجمدشده در `file-size-baseline.json` (`frozen` / `testFrozen`) نباید از اندازهٔ ثبتشدهٔ خود بزرگتر شوند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | بله                                     |
| `check:error-helper`              | پاسخهای خطا در اجراکنندهها/مدیریابها از `buildErrorBody()` / `sanitizeErrorMessage()` استفاده میکنند (قانون سختگیرانهٔ #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | بله                                     |
| `check:migration-numbering`       | نام فایلهای مهاجرت: مجموعهٔ قدیمی `001`–`241` ثابت است و فایلهای جدید بهصورت `YYYYMMDDHHMMSS_<description>.sql` هستند. این بررسی در مقایسه با مبنای PR، حذف یک مهاجرت، تغییر نام آن بدون ورودی سازگاری، و مهاجرتی با ترتیب نادرست یا ویرایششدهای را که طرحوارهٔ نهایی آن جابجا نباشد رد میکند. همچنین هنگامی که commit فایلی را در زیر `src/lib/db/migrations/` stage میکند، در hook پیشاز commit مربوط به husky نیز اجرا میشود (فقط نامها، موارد تکراری و مجموعهٔ ثابت را بررسی میکند؛ مقایسه با مبنا در CI باقی میماند — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:public-creds`              | هیچ `client_id`/`client_secret` لفظی OAuth یا کلیدهای وب Firebase خارج از `publicCreds.ts` وجود ندارد (قانون سختگیرانهٔ #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | بله                                     |
| `check:db-rules`                  | هیچ SQL خامی خارج از ماژولهای `src/lib/db/` وجود ندارد؛ هیچ barrel-importی از `localDb.ts` انجام نمیشود (قوانین سختگیرانهٔ #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | بله                                     |
| `check:known-symbols`             | اجراکنندههای ارائهدهنده، راهبردهای مسیریابی و مترجمان ثبتشده در جدولهای dispatch با فایلهای موجود روی دیسک مطابقت دارند — هیچ نماد بیوالد یا اعلامنشدهای وجود ندارد                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | بله                                     |
| `check:route-guard-membership`    | هر مسیری که یک فرایند فرزند ایجاد میکند، با `isLocalOnlyPath()` طبقهبندی میشود (قوانین سختگیرانهٔ #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | بله                                     |
| `check:test-discovery`            | هر فایل `*.test.ts` / `*.spec.ts` در مخزن، توسط حداقل یک اجراکنندهٔ آزمون جمعآوری میشود (راتچت: فهرست孤 orphan در `test-discovery-baseline.json` فقط میتواند کوتاهتر شود)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | بله                                     |
| `check:test-tla-order`            | هیچ فایل `node:test` در `tests/unit` یک آزمون را ثبت نمیکند، سپس به `await` در سطح بالا میرسد و بعد آزمونهای بیشتری ثبت نمیکند (#18045؛ راتچت: `test-tla-order-allowlist.json` فقط میتواند کوتاهتر شود)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | بله                                     |
| `check:agent-skills-sync`         | مصنوعات تولیدشدهٔ مهارتهای عامل با فهرست کاتالوگ منبع خود مطابقت دارند (بدون انحراف). حالت انتشار، هر مهارت را بررسی میکند؛ یک PR قابلیت (`pr` mode) فقط مهارتهایی را بررسی میکند که متن تولیدشدهٔ آنها را ویرایش میکند — به [فایلهای تولیدشده و خطوط مبنای مشتقشده](#generated-files-and-derived-baselines-written-at-release) مراجعه کنید                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:provider-asset-provenance` | لوگوها/داراییهای ارائهدهنده دارای یک ورودی ثبتشدهٔ منشأ هستند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `lint:json`                       | فایلهای پیکربندی JSON تجزیه میشوند و قوانین lint مخزن را رعایت میکنند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `typecheck:core`                  | کامپایل TypeScript بدون خطا (فقط هشدارهای توصیهای)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | بله                                     |
| `typecheck:noimplicit:core`       | `noImplicitAny` سختگیرانه — رویکردی آیندهنگر؛ بسیاری از محلهای فراخوانی موجود هنوز به حاشیهنویسی نیاز دارند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **توصیهای** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | اجرای محدودشدهٔ `tsc` روی `src/app/(dashboard)/**` (#7033) — فهرست مجاز منتخب ۲۷ فایلی `typecheck:core` هیچ فایل TSX مربوط به داشبورد را شامل نمیشود و `next build` نیز هرگز آن را type-check نمیکند (`next.config.mjs` مقدار `ignoreBuildErrors: true` را تنظیم میکند)، بنابراین بازگشت خطاهای شناسههای بیمصرف در آنجا (#6625/#6909) برای CI نامرئی بود. تفاوتها را با خط مبنای ثابتشدهٔ تعداد خطاها بهازای هر فایل/کد TypeScript مقایسه میکند (`config/quality/dashboard-typecheck-baseline.json`، با همان الگوی اعمال خطمبنای منسوخ مانند `check:known-symbols`) — فقط خطاهای جدید فراتر از تعداد موجود در خط مبنا باعث شکست دروازه میشوند؛ هنگام رفع یک خطای ازپیشموجود، با `--update` مقدار را کاهش دهید.                                                                                                                                                                                                                                                                                                                              | بله                                     |
| `check:build-typecheck`           | بررسی نوع در محیط تولید برای کل برنامه روی `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`)؛ سطحی که فهرست مجاز ۲۷ فایلی `typecheck:core` و دروازهٔ داشبورد پوشش نمیدهند. تفاوتها را با `config/quality/build-typecheck-baseline.json` مقایسه میکند؛ ایجاد یا افزایش تعداد بهازای هر جفت (فایل، کد) باعث شکست میشود و کاهش تعداد از شما میخواهد مقدار را کاهش دهید. `--update` تا زمانی که اجرای فعلی شامل یک جفت جدید یا افزایشیافته باشد، از کار خودداری میکند؛ مگر اینکه `--force-regressions` ارسال شده باشد، و در صورت ساکتشدن فایلی که قبلاً ساکت نبوده نیز از کار خودداری میکند؛ مگر اینکه `--force-nocheck` ارسال شده باشد. بنابراین گسترش خط مبنا برای سبزشدن و اعطای سکوت دائمی، دو اقدام عمدی و جداگانه هستند. استفادهٔ تنها از `--force` رد میشود. همچنین محدودهٔ ساخت را برای `@ts-nocheck` در برابر `config/quality/ts-nocheck-baseline.json` اسکن میکند، زیرا فایلی که از آن استفاده میکند اصلاً هیچ تشخیصی گزارش نمیدهد و در غیر این صورت برای همهٔ دروازهها نامرئی خواهد بود. | بله                                     |

#### دو برنامهٔ typecheck پاسخهای متفاوتی میدهند

`typecheck:core` و `check:build-typecheck` برنامههای متفاوتی را با گزینههای متفاوت
کامپایل میکنند و ممکن است یک فایل در یکی بدون خطا و در دیگری مملو از خطا باشد.

`tsconfig.build.json` مقدار `"strict": false` را تنظیم میکند، بنابراین `noImplicitAny`
خاموش است. پیکربندی core یک فهرست مجاز منتخب ۲۷ فایلی را با گزینههای سختگیرانهتر
کامپایل میکند و گراف import هر ورودی را دنبال میکند؛ بنابراین فایلهایی که هرگز در
برنامهٔ ساخت ظاهر نمیشوند، همچنان در آنجا بررسی میشوند.

این نتیجه هنگام قضاوت دربارهٔ typeدار بودن یک فایل اهمیت دارد: **صفر بودن تشخیصها
در `check:build-typecheck` به معنای صفر بودن خطاها نیست**. حذف `@ts-nocheck` از ۲۶
فایل نشان داد که ۲۳ مورد از آنها در برنامهٔ ساخت بدون خطا هستند؛ شانزده مورد از آنها
در برنامهٔ سختگیرانه حدود ۱۲۰ خطای implicit-any آشکار کردند. پیش از اینکه فایلی را
بدون خطا اعلام کنید، هر دو را بررسی کنید.

### کار: `quality-gate`

پس از `lint` اجرا میشود (گزارش ESLint مربوط به کار lint را میخواند)، بهصورت موازی با shardهای واحد و
`test-coverage`: منتظر coverage نمیماند. در صورت شکست، ادغام را مسدود میکند.

| Script                       | اعتبارسنجی                                                                                                                                                                                  | مسدودکننده           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `quality:collect`            | `quality-metrics.json` را تولید میکند (تعداد هشدارها/خطاهای ESLint از گزارش job مربوط به lint، پوشش رابط کاربری OpenAPI و i18n؛ در این job گزارش پوشش وجود ندارد)                           | بله (پیش از ratchet) |
| `quality:ratchet`            | هر metric در `quality-baseline.json` بهجز `coverage.*` پسرفت نکرده است (`--allow-missing --except coverage.`؛ تعداد هشدارهای ESLint ≤ baseline)                                             | بله                  |
| `check:duplication`          | تکثیر کد (jscpd@4) از baseline در `quality-baseline.json` بیشتر نیست                                                                                                                        | بله                  |
| `check:complexity`           | پیچیدگی سیکلوماتیک در سطح فایل از سقف بیشتر نیست (پیچیدگی `complexity` هسته ESLint + `max-lines-per-function`)                                                                              | بله                  |
| `check:cognitive-complexity` | ratchet پیچیدگی شناختی (`eslint-plugin-sonarjs`) — یک pass جداگانه ESLint؛ CI هر دو را بهعنوان مرحله واحد `check:complexity-ratchets` اجرا میکند                                            | بله                  |
| `check:dead-code`            | ratchet خروجیهای exportنشده / فایلهای استفادهنشده (knip) در مقایسه با baseline پسرفت نمیکند                                                                                                 | بله                  |
| `check:compression-budget`   | بودجه معیار فشردهسازی — حداقل صرفهجویی توکن برای هر موتور نباید پسرفت کند                                                                                                                   | بله                  |
| `check:type-coverage`        | ratchet درصد typeها (`type-coverage`) پسرفت نمیکند؛ تا حد زیادی جایگزین `typecheck:noimplicit:core` میشود                                                                                   | بله                  |
| `check:codeql-ratchet`       | تعداد هشدارهای باز CodeQL پسرفت نمیکند (از طریق `gh api` خوانده میشود؛ بدون token با رد شدن کنترلشده ادامه میدهد) — دوره بهروزرسانی و trigger دستی: بخش «CodeQL ratchet» در ادامه را ببینید | بله                  |
| `check:type-scale-ratchet`   | مقیاس type در Kit: اندازههای کمتر از 12 px و `font-bold` فقط در `src/` کاهش مییابند (`typeScaleSubFloorSizes`، `typeScaleFontBold`)؛ در hook پیشثبت نیز وجود دارد                           | بله                  |

#### ratchet پوشش در `test-coverage` اجرا میشود

metricهای `coverage.*` در `quality-baseline.json` در `quality-gate` ارزیابی نمیشوند. job
`test-coverage` («Coverage») آنها را خودش، بلافاصله پس از مرحلهای که گزارش ادغامشده
(`coverage/coverage-summary.json`) را میسازد، ارزیابی میکند:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` metricهایی را نگه میدارد که نامشان با prefix شروع میشود، و `--except <prefix>`
  هر metric دیگری را نگه میدارد (`scripts/quality/lib/metric-filter.mjs`). با `--only coverage.`
  جمعآوریکننده خلاصه پوشش را میخواند و هیچ چیز دیگری را نمیخواند: نه پیمایش ESLint و نه
  artifact مربوط به lint؛ بنابراین `test-coverage` به `lint` وابسته نیست.
- اجرای `test-coverage` سختگیرانه است: فاقد `--allow-missing` است، بنابراین اگر گزارش یک metric
  `coverage.*` موجود در baseline را نداشته باشد، job شکست میخورد. فیلتری که هیچ metric مربوط به
  baseline را انتخاب نکند (اشتباه تایپی در prefix)، بهجای عبور با صفر metric، با کد 2 خارج میشود.
- هر metric از baseline دقیقاً توسط یکی از دو job ارزیابی میشود؛
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline و `ci.yml` را میخواند و
  زمانی شکست میخورد که دو بخش با هم همپوشانی داشته باشند یا metricای را جا بیندازند.

دلیل این تفکیک: `quality-gate` قبلاً فقط برای خواندن خلاصه پوشش منتظر `test-coverage` میماند،
که کل job را در انتهای مسیر بحرانی CI قرار میداد، و `--allow-missing` گزارش پوششِ غایب را به
ratchet پوشش ردشده تبدیل میکرد. اکنون ratchetهای قطعی، مستقل از اینکه چه اتفاقی برای shardهای
واحد یا job پوشش رخ دهد، اجرا میشوند. پسرفت پوشش باعث شکست job `test-coverage` (کنترل
«Coverage») میشود، نه «Quality Ratchet».

#### پوشش واحد: ادغامشده برای هر shard

هر shard از `test-unit` پوشش خام V8 خودش را ادغام میکند، و `test-coverage`، 16 نتیجه را در
گزارشی ادغام میکند که تصمیم نهایی را میگیرد. در هر رویداد (یک pull request، یک push، یک
کاندیدای omni-queue، `merge_group` یا یک dispatch):

- هر shard مجموعه را با پوشش خام V8 اجرا میکند، آن را seal میکند (`prepare-v8-coverage.mjs pack`)،
  artifact مهرومومشده را در یک aggregate جزئی ادغام میکند (`prepare-v8-coverage.mjs merge-shard`
  با همان admission، verification و foldای که `prepare` استفاده میکند) و آن را با نام
  `coverage-partial-<attempt>-<shard>` بارگذاری میکند. این partial، manifest خام مهرومومشدهای
  را که از آن fold شده است نیز در خود دارد (`pack-manifest.json`، بایتبهبایت). یک shard سبز
  چیز دیگری بارگذاری نمیکند؛ یک shard قرمز همچنان فایلهای خام خود را با نام
  `failed-unit-coverage-<attempt>-<shard>` بارگذاری میکند؛
- `test-coverage` تولیدکننده هر shard را با `select-v8-coverage.mjs <receipt> 16
partial` انتخاب میکند (جدیدترین attempt مربوط به shard، موفق، با مراحل packaging، merge و
  upload تکمیلشده: همان قاعدهای که artifactهای خام از آن پیروی کردند، تحت سیاست receipt
  اختصاصی آن `v8-shard-partial-provenance-v1`)، آن 16 partial را بر اساس شناسه artifact دانلود
  میکند، آنها را fold میکند (`prepare-v8-coverage.mjs combine`) و گزارش c8 را با thresholdها
  و ratchet پوشش بالا تولید میکند.

در صورت خطا متوقف میشود. `combine` پیش از اجرای c8، در صورتی که یک partial وجود نداشته باشد، متعلق به تلاش، اجرا یا candidate دیگری باشد، تغییر کرده باشد (hash بستهبندیشده یا خام آن)، یک raw artifact با نام یک partial باشد، یکی از موارد انتخابشده توسط receipt نباشد، تحت ریشهٔ checkout متفاوتی نسبت به بقیه merge شده باشد، یا ورودیهای خام، بایتها یا منابع candidateای غیر از manifest مهرومومشدهای را که همراه دارد اعلام کند، job را متوقف میکند. `prepare` و `merge-shard` وجود یک partial با نام یک raw artifact را رد میکنند و هر shard مورد انتظار باید coverage ابزارگذاریشده را همراه داشته باشد. بررسی در برابر manifest مهرومومشده اعلانی است: ثابت میکند که partial و manifest همراه آن با یکدیگر سازگارند، نه اینکه partial واقعاً از آن فایلهای خام ساخته شده است؛ بنابراین partialای که جعل شده و دوباره با manifest منطبق مهروموم شده باشد، قبول میشود، همانطور که پیشتر raw artifact جعلی قبول میشد. `tests/unit/build/v8-shard-partials.test.mjs` و
`tests/unit/build/v8-partial-selection.test.mjs` موارد رد شدن را تثبیت میکنند؛
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow را تثبیت کرده و گامهای آن را از ابتدا تا انتها اجرا میکند.

اندازهگیریشده در اجراهای واقعی (46251359087 و 46277472990): حجم یک partial برابر 25–29 MB است، در حالی که raw artifact مربوط به shard حجمی برابر 2.6–2.8 GB داشت. اجرای یک shard بین 40–70 ثانیه طولانیتر میشود: `merge-shard` بین 55–90 ثانیه زمان میبرد و بارگذاری خامی که جایگزین آن شد 15–26 ثانیه طول میکشید. کندترین shard که merge را درون خود داشت، 27.8 دقیقه زمان برد؛ یعنی حدود 7 دقیقه کمتر از محدودیت 35 دقیقهای `test-unit` (در هر event). گام merge دو سقف زمانی دارد، بنابراین merge گیرکرده باعث شکست گام میشود و shard همچنان فایلهای خام خود را نگه میدارد: فرمان درون shell مربوط به job، تحت `timeout --kill-after=30s 300` اجرا میشود و `timeout-minutes` ششدقیقهای گام نیز بهعنوان پشتیبان عامل runner باقی میماند. سقف زمانی عامل بهتنهایی هنگام گیرکردن shard 3 از candidate b156 فعال نشد (job 142010779551 که 30 دقیقه بعد، در محدودیت job، لغو شد). heap آن برای هر V8 isolate برابر 2048 MB است: thread اصلی و حداکثر 4 thread راستیآزمایی در محدودهٔ runner با 16 GB باقی میمانند؛ در حالتی که برای هرکدام 8192 MB مجاز بود، مجموع به 40 GB میرسید. زمان در `test-coverage` جبران میشود: دیگر raw artifactها را دانلود نمیکند (126–259 ثانیه؛ 211 MB partial بهجای 21.8 GB)، دیگر ابتدا دیسک runner را آزاد نمیکند (52–147 ثانیه؛ یک runner میزبانیشده پیش از اجرای آن گام 87 GB فضای آزاد داشت)، و دیگر fold خام را اجرا نمیکند؛ fold خام باعث میشد Merge + report + gate بین 711–764 ثانیه طول بکشد، در حالی که `combine` تنها 26–29 ثانیه زمان برد.

**یک تغییر در اعداد.** fold هر shard از نظر تعداد اجرا در هر offset از هر function، با fold کامل همهٔ ورودیهای خام سازگار است (در آن اجرا 87,079 function مقایسه شد و تعداد هیچکدام متفاوت نبود)؛ در statements، lines و functions نیز همینطور بود و این مقادیر یکسان بودند. اما دربارهٔ نحوهٔ تودرتو شدن محدودههای مجاور توافق ندارد: کتابخانهٔ merge در هر گام محدودههای مجاور با تعداد برابر را به هم میپیوندد، بنابراین تودرتو شدن به ترتیبی بستگی دارد که نمونهها با هم ملاقات میکنند و c8 برای هر محدوده یک branch میشمارد. در آن اجرا، fold هر shard تعداد branchهای پوششدادهشده را 1,360 مورد بیشتر و مجموع branchها را 1,359 مورد بیشتر شمرد: 84.86% به 84.93% تبدیل شد (+0.07 point). این یک جابهجایی یکباره در روش است، نه نویز: مرتبسازی دوبارهٔ همان ورودیها در fold کامل، در نمونهای شامل 159 raw file، تعداد branch را حداکثر 5 مورد از 10,838 مورد جابهجا کرد. coverage ratchet بهدلیل آن جابهجا نمیشود: `coverage.branches` (baseline برابر 65.08، با جهت افزایش) فقط هنگام افت شکست میخورد و `--require-tighten` جنبهٔ توصیهای دارد، در حالی که `_policy.requireTighten` برابر `false` است (فاز velocity). baseline توسط release دوباره اندازهگیری میشود، نه توسط این تغییر.

**نحوهٔ تصمیمگیری برای تغییر.** تا پیش از تغییر، merge هر shard در pull requestها در حالت shadow و در کنار fold کامل اجرا میشد و `scripts/ci/compare-v8-coverage-shadow.mjs` این دو را مقایسه میکرد (artifact با نام `coverage-shadow-compare` بهمدت 14 روز نگه داشته میشد). شرط `acceptable` آن همچنین لازم میدانست مجموع branchها در محدودهٔ نویز اندازهگیریشدهٔ ناشی از ترتیب باقی بماند (0.05% مرجع)، اما تفاوت تودرتو شدنِ بالا بهطور ذاتی از این مقدار بیشتر است؛ بنابراین معیار تغییر `equivalent` است: ورودیها، scriptها، functionها و source mapهای یکسان، تعداد یکسان در هر offset، و statements، lines و functions یکسان. fold کامل
(`prepare` که `select-v8-coverage.mjs` همچنان هنگام نامگذاری نشدن kind آن را ارائه میکند) و مقایسه برای استفادهٔ محلی باقی میمانند: همان raw artifactهای مهرومومشده را به هر دو روش fold کنید و مقایسه کنید.

**محدودیت شناختهشده.** یک partial هیچ شواهدی از transform ندارد، بنابراین `combine` نمیتواند layout یک shard از یک source را روی shard دیگری projection کند: partialهایی را که تحت ریشههای checkout متفاوت merge شدهاند، از ابتدا با خطای `partial-checkout-roots-differ` رد میکند. runnerهای میزبانیشده تحت یک path checkout میکنند، بنابراین shardهای آنجا هرگز متفاوت نیستند. متغیر repository که shardهای test یک pull request را به slotهای self-hosted میفرستد (از 2026-10-28 خاموش است)، آنها را تحت pathهای متفاوت اجرا میکند: اگر فعال شود، job Coverage هر pull request از این نوع، تا زمانی که partialها این شواهد را همراه داشته باشند، با همین رد شدن شکست میخورد (`docs/ops/RUNNER_BOX.md`).

یک مورد شناختهشده وجود دارد که تعداد اجرا را تغییر میدهد: نمونهای در سطح function (بدون جزئیات block) که دارای count باشد. V8 فقط وقتی functionها را بدون جزئیات block گزارش میکند که هرگز اجرا نشده باشند و در 171 هزار نمونهٔ واقعی function، هیچ نمونهای دارای count دیده نشد؛ merge افزایشی count دو نمونهٔ اول از این نوع را نگه میداشت، بنابراین نتیجه به این بستگی داشت که کدام نمونهها زودتر با هم ملاقات کنند.

### Job: `quality-extended`

یک job ترکیبی است و `continue-on-error` در سطح job ندارد: گامی که `--ratchet` را ارسال میکند، در صورت regression اندازهگیریشده در برابر `quality-baseline.json` باعث شکست job میشود. فقط `check:circular-deps` و گام نصب scanner بهصورت advisory هستند (`continue-on-error: true` در سطح گام). scannerهای خارجی از طریق `gh release download` نصب میشوند؛ `check:secrets` در صورت نبودن gitleaks، خودش skip میشود (با exit 0)، در حالی که `check:vuln-ratchet`، `check:workflows` و `check:openapi-breaking` در صورت نبودن اندازهگیری، در حالت خطا متوقف میشوند.

| اسکریپت                  | اعتبارسنجی                                                                                                                                                                                                      | مسدودسازی                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `check:circular-deps`    | نبود وابستگیهای دوری (dpdm)                                                                                                                                                                                     | **توصیهای**                                           |
| `check:bundle-size`      | اندازهٔ باندل از سقف تعیینشده بیشتر نیست؛ اندازهٔ غیرقابلاندازهگیری نیز باعث شکست میشود                                                                                                                         | **مسدودکننده با --ratchet**                           |
| `check:secrets`          | اسکن اسرار (gitleaks) — اگر فایل دودویی وجود نداشته باشد رد میشود                                                                                                                                               | **مسدودکننده با --ratchet**                           |
| `check:vuln-ratchet`     | آسیبپذیریهای وابستگی (osv-scanner) پسرفت نمیکنند — اگر اندازهگیری نشده باشد، `--ratchet` بهعنوان ناقص شکست میخورد (خروجی 2)                                                                                     | **مسدودکننده با --ratchet**                           |
| `check:workflows`        | lint گردشکار (`actionlint` + `zizmor`)؛ اسکنرهای مفقود یا خراب، گزارشهای نامعتبر یا خط پایهٔ ratchet مفقود بهعنوان ناقص شکست میخورند. یافتههای معتبر از سیاست انتخابشدهٔ سختگیرانه/توصیهای/ratchet پیروی میکنند | اجرای الزامی؛ مسدودسازی ratchet مربوط به zizmor در CI |
| `check:openapi-breaking` | قرارداد API عمومی در برابر commitهای رویداد پینشده (merge-base مربوط به PR، وضعیت قبل از push، پایهٔ merge-group؛ در checkout زمانبندیشده/دستی، اولین والد)؛ اندازهگیری الزامی در صورت شکست، بسته میشود         | **مسدودکننده با --ratchet**                           |

### کار: `docs-sync-strict`

برای تغییرات مستندات یا کد در PRهای پذیرفتهشده به `main` یا `release/**` اجرا میشود. در صورت شکست، ادغام را مسدود میکند.
کار `docs-gates` در `quality.yml` نیز برای این تغییرات `check:docs-all` را اجرا میکند.

| اسکریپت                        | اعتبارسنجی                                                                                                                                                                  | مسدودسازی                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check:docs-all`               | متاگیتی که 6 گیت فرعی زیر را بهصورت ترتیبی اجرا میکند                                                                                                                       | بله                       |
| ↳ `check:docs-sync`            | سازگاری نسخهٔ CHANGELOG و OpenAPI، mirrorهای strict مربوط به `llm.txt` هنگام ویرایش ریشهٔ آن در PR، و بررسی کامل mirrorها در حالت release                                   | بله                       |
| ↳ `check:docs-counts`          | شمارشها در متن (تعداد provider، تعداد migration و غیره). دو حالت دارد: `pr` در feature PRها و `release` در سایر موارد — به «مقادیر مشتقشده» در زیر مراجعه کنید              | بله                       |
| ↳ `check:env-doc-sync`         | هر متغیر محیطی در `.env.example` در یک جدول مستندات مستند شده است و برعکس                                                                                                   | بله                       |
| ↳ `check:deprecated-versions`  | نسخههایی را که صراحتاً به OmniRoute نسبت داده شدهاند (3.6.x و قدیمیتر) علامتگذاری میکند. تاریخها را نادیده میگیرد.                                                          | فقط با `--strict`         |
| ↳ `check:doc-links`            | پیوندهای داخلی markdown در مستندات به فایلهای واقعی resolve میشوند (فرم `[text]`/`(path)`)                                                                                  | بله                       |
| ↳ `check:fabricated-docs`      | مسیرها، متغیرهای محیطی، فرمانهای CLI، نامهای hook و مسیرهای فایلی که در مستندات ذکر شدهاند، در codebase وجود دارند. با `--strict` گیت سخت است؛ بدون این پرچم شکست نرم دارد. | بله (با `--strict` در CI) |
| `check:cli-i18n`               | کلیدهای `t()` مربوط به CLI در `bin/cli/locales/en.json` وجود دارند (در هر دو حالت)؛ برابری pt-BR / zh-CN / zh-TW با `en.json` فقط در حالت release                           | بله                       |
| `check:openapi-coverage`       | مشخصات OpenAPI دستکم کف ratchetشدهای از routeهای واقعی را پوشش میدهد                                                                                                        | بله                       |
| `check:openapi-security-tiers` | حاشیهنویسیهای سطح امنیتی در `openapi.yaml` با طبقهبندیهای `routeGuard.ts` سازگار هستند                                                                                      | **توصیهای**               |
| `check:openapi-routes`         | هر مسیر در `openapi.yaml` به یک `route.ts` واقعی resolve میشود (برای جلوگیری از hallucination)                                                                              | بله                       |
| `check:docs-symbols`           | هر ارجاع `/api/...` در `docs/**/*.md` به یک `route.ts` واقعی resolve میشود (برای جلوگیری از hallucination)                                                                  | بله                       |
| `i18n translation drift`       | mirrorهای `docs/i18n/**` در برابر `.i18n-state.json` — در PRها توصیهای است (mirrorها با translation wave بهروزرسانی میشوند)، و در push و nightly سختگیرانه است              | **در PRها توصیهای**       |

#### mirrorهای ترجمه فایلهای مشتقشده هستند (حالت PR در برابر حالت release)

موج ترجمه (`docs/i18n-*` / `chore/i18n-*`، شامل
`i18n-mirror-refresh.yml` زمانبندیشده) آینههای ترجمهشده و `.i18n-state.json` را بازنویسی میکند.
PRهای قابلیت که `llm.txt` ریشه را تغییر میدهند، کپیهای مکانیکی آن را نیز commit میکنند. گیتهای
آینه حالت خود را از طریق `scripts/check/lib/gateMode.mjs` و به این ترتیب تعیین میکنند: ابتدا
`--mode=pr|release`، سپس `OMNIROUTE_GATE_MODE` و بعد رویداد Actions. اجرای محلی بهصورت پیشفرض
از `release` استفاده میکند.

- `check:docs-sync` هر بررسی را در حالت release اجرا میکند. حالت PR نسخههای package.json/OpenAPI،
  عنوانهای CHANGELOG ریشه و مستندات جایگزینشده را بررسی میکند. شاخهای که بهعنوان نویسنده
  ترجمه در `config/quality/derived-paths/*.json` اعلام شده باشد، هر دو بررسی آینه را بهصورت
  سختگیرانه اجرا میکند. PRای که `llm.txt` یا کپیهای آن را ویرایش کند، بررسی سختگیرانه
  `llm.txt` را اجرا میکند و PRای که آینههای ترجمهشده CHANGELOG را ویرایش کند، بررسی سختگیرانه
  CHANGELOG را اجرا میکند. هر دو job مستندات از اولین والد commit ادغام PR در Actions بهعنوان
  پایهٔ diff استفاده میکنند. هنگامی که یک PR `llm.txt` ریشه را تغییر میدهد، باید
  `node scripts/i18n/sync-llm-mirrors.mjs` را اجرا کرده و خروجی آن را همراه با تغییر ریشه commit
  کنید. برای PRهای دیگر، بررسی سازگاری، انحراف بهارثرسیدهٔ `llm.txt` را زمانی نادیده میگیرد
  که همهٔ آینهها وجود داشته باشند، جداکنندهٔ `---` خود را حفظ کنند و یا بدنهٔ ریشه یا بدنهای را
  داشته باشند که بیشتر آینهها در آن مشترکاند.
- `check:pr-derived-paths` این کپیهای مکانیکی را در کنار تغییر `llm.txt` ریشه مجاز میداند،
  مشروط بر اینکه کپیهای commitشده با خروجی copier از نسخههای پایه، شامل سربرگهای locale آنها،
  مطابقت داشته باشند. سایر ترجمهها از قوانین موجود خانوادههای مشتقشده پیروی میکنند.
- هوک پیش از commit، `check-docs-sync.mjs --mode=pr` را اجرا میکند، زیرا اجرای محلی ساده بهطور
  پیشفرض از حالت release استفاده میکند؛ در این حالت، آینهٔ قدیمیِ بهارثرسیده از پایه میتواند
  هر commit بعدی را تا اجرای موج ترجمه مسدود کند. همین قانون برای هر گیت وابسته به حالت که توسط
  هوک Husky اجرا میشود نیز برقرار است؛ هوک `--mode=pr` را ارسال میکند و اجراهای حالت release
  verdict سختگیرانه را ارائه میدهند.
- آزمونهای واحد محتوای آینه (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`،
  `resilience-pre-dispatch-docs-mirrors`، `cli-env-quality-docs-mirrors`،
  `docs/*-locales`) — حالت release هر locale را بررسی میکند. حالت PR فقط آینههایی را بررسی میکند
  که طبق `.i18n-state.json` با منبع انگلیسی جاری هستند (هش کل فایل یا هش بخش ثبتشدهٔ بخشی که
  آزمون به آن متصل است) و موارد قدیمی را با ذکر دلیل نادیده میگیرد. بررسیهای provenance مربوط
  به `target_hash` در هر دو حالت برای همهٔ localeها اجرا میشوند. تازگی برای هر بخش `## ` جداگانه
  است و واحد `run-translation.mjs` هشگذاری را انجام میدهد؛ یک بخش طولانی (فهرست گیتهای این
  فایل تقریباً نیمی از آن است) یعنی هر ویرایش در آن، آینههای مربوطه را قدیمی میکند و assertionهای
  حالت PR آنها تا موج بعدی نادیده گرفته میشوند. اگر anchorای که منبع انگلیسی دیگر شامل آن نیست
  وجود داشته باشد، مقایسه به کل فایل بازمیگردد.
- `i18n translation drift` — در PRها توصیهای است، اما در push، شبانه و برش release سختگیرانه
  اجرا میشود تا آینهٔ قدیمی نتواند در یک release منتشر شود.

`scripts/i18n/sync-llm-mirrors.mjs` (که با نام `syncLlmMirrors()` نیز export شده و گزینهٔ
`--dry-run` را دارد) آینههای `llm.txt` را در PRای که منبع آنها را تغییر میدهد بازنویسی میکند.
بهروزرسانی release، موج ترجمه و `i18n-mirror-refresh.yml` زمانبندیشده نیز آن را اجرا میکنند.
بهروزرسانی زمانبندیشده، انحراف بهارثرسیده را با اجرای آزمایشی تشخیص میدهد و پیش از
`check:docs-all` کپیها را همگام میکند.

دوازده SVG مربوط به README در `docs/diagrams/` تولیدشده هستند
(`scripts/docs/gen-readme-<name>.mjs`؛ `npm run docs:readme-diagrams` همهٔ آنها را بازتولید میکند).
هرکدام یک آزمون واحد مقایسهٔ بایتی دارند
(`tests/unit/docs/readme-*-svg.test.ts`، در job `test-unit`) که وقتی فایل commitشده در حالت
release قدیمی باشد شکست میخورد؛ در یک PR، `check:generated-artifacts` یک SVG ویرایششده توسط PR
را ارزیابی میکند و انحراف پایه را به بهروزرسانی release واگذار میکند (به
[فایلهای تولیدشده و پایههای مشتقشده که هنگام release نوشته میشوند](#generated-files-and-derived-baselines-written-at-release)
مراجعه کنید) — و `check:docs-counts` اعداد canonical را از گرههای `<text>` آنها میخواند —
به همین دلیل مرحلهٔ outline کردن، هر رشتهٔ outlineشده را بهصورت `<text>` نامرئی در فایل نگه
میدارد. بررسی اعداد canonical مربوط به SVG، فایلهای فهرستشده در
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) را میخواند:
`docs/diagrams/readme-hero.svg`،
`free-tier-budget.svg`، `promise-pillars.svg`، `comparison-table.svg`، `cli-terminal.svg`،
`tier-cascade.svg`، بهعلاوهٔ `public/images/tier-flow-dark.svg` و `tier-flow-light.svg`؛
ادعاهای free-forever، catalog-entry، recurring-pool و scoring-factors نیز
`promise-pillars.svg`، `free-tier-budget.svg` و `strategies-grid.svg` را میخوانند. شمارشهایی
که این generatorها ترسیم میکنند (مجموع providerها، ابزارهای MCP، راهبردهای مسیریابی،
providerهای free-forever و …) از snapshot واقعیتها در `docs/reference/derived-facts.json` و
از طریق `scripts/docs/readmeFacts.mjs` میآیند، نه از literalها؛ بنابراین بازتولید یک نمودار
در هر شاخه، فایل commitشده را بازسازی میکند. `free-tier-budget.svg` ردیفهای خود را از همان
snapshot (`code.freeTierBudget`، خلاصهٔ catalog که probe واقعیتها ثبت میکند) ترسیم میکند؛
بنابراین تغییر در `FREE_MODEL_BUDGETS` در بهروزرسانی بعدی به card میرسد، بهجای اینکه CI را
قرمز کند.

### مقادیر مشتقشده: حالتهای گیت `pr` و `release`

یک PR قابلیت هرگز مقداری را که به وضعیت پایه وابسته باشد نمینویسد: شمارش providerها،
migrationها، ابزارهای MCP و راهبردها، اعداد SVGهای README و snapshot واقعیتها. یک مرحله همهٔ
آنها را بازمحاسبه میکند؛ این مرحله `npm run release:refresh-derived` است که توسط release و
PR بهروزرسانی مشتقشدهٔ شبانه اجرا میشود. بنابراین **بین releaseها، پایه عمداً از کد زنده عقبتر
است** و گیت یا آزمونی که درخت را با کد زنده مقایسه کند، پس از افزودن یک provider توسط یک PR
همکار، در هر PR قرمز خواهد شد. ازاینرو گیتهایی که مقادیر مشتقشده را ارزیابی میکنند، در یکی
از دو حالت زیر اجرا میشوند؛ این حالتها توسط `scripts/check/lib/gateMode.mjs` تعیین میشوند
(اولین تطابق برنده است):

1. `--mode=pr|release` در خط فرمان؛
2. متغیر محیطی `OMNIROUTE_GATE_MODE` (`pr` یا `release`)؛
3. بهصورت خودکار، بر اساس رویداد GitHub Actions: یک `pull_request` که head آن `release/v*` نیست،
   یک `merge_group`، یا push به `omni-queue/**` → `pr`؛ همه موارد دیگر (push، schedule،
   dispatch، PR انتشار `release/v* → main` و هر اجرای محلی) → `release`.

مواردی که `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) در هر حالت با شکست مواجه میکند:

| حالت      | موارد شکست                                                                                                                                                                                                                                                                                                                                                                                                                                             | نیازمند واقعیتهای زنده |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `release` | همه بررسیها؛ برابری دقیق با واقعیتهای گردآوریشده از درخت (رفتاری که gate همیشه داشته است): یک شمارش قدیمی، نسخه، حداقل پوشش یا عدد SVG، یک انحراف STRICT است                                                                                                                                                                                                                                                                                           | بله                    |
| `pr`      | فقط مواردی که تغییر ایجاد کرده است، با مقایسه با base مربوط به PR و با همان استخراجکنندههای ادعا: (۱) مقداری مدیریتشده که برای آن بررسی و فایل در base وجود نداشته و در head اضافه شده است («PR یک عدد مدیریتشده را ویرایش کرده است — خط را به متن base بازگردانید»)؛ (۲) ادعای الزامیای که base داشته و head آن را از دست داده است. ثابتهای محتوایی که به واقعیت نیاز ندارند مانند حالت release اجرا میشوند؛ بررسیهای مخصوص release فهرست و رد میشوند | خیر                    |

فایلهای دستورالعمل عامل هیچ شمارش مشتقشدهای ندارند: `AGENTS.md`، `llm.txt` (و نسخههای
`docs/i18n/*/llm.txt` آن)، شاخهٔ bs مربوط به `AGENTS.md`،
`open-sse/services/AGENTS.md`، `src/shared/constants/agentSkills.ts`،
`skills/README.md` و همهٔ `skills/*/SKILL.md` به منبع (برای مثال
`ROUTING_STRATEGY_VALUES` در `src/shared/constants/routingStrategies.ts`) و به
`npm run facts` ارجاع میدهند. ثابت «No derived counts (agent-instruction file …)» وجود یک شمارش
(ارائهدهندگان، migrationها، ابزارها و scopeهای MCP، راهبردهای مسیریابی، عوامل امتیازدهی و بستههای
حالت) را در هر دو حالت با شکست مواجه میکند؛ بنابراین refresh مربوط به release هرگز مجبور نیست یک
فایل دستورالعمل را بازنویسی کند.

در حالت `pr`، شاخههای نویسنده میتوانند مقادیر مدیریتشده را ویرایش کنند:
`chore/derived-*` (PR مربوط به refresh شبانه)، `release/v*` و موجهای ترجمهٔ
`docs/i18n-*` و `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). دستههای صف (`merge_group`، پیشنویسهای Mergify و
`omni-queue/**`) دوباره ارزیابی نمیشوند: آنها PRهایی را جمع میکنند که gate قبلاً هرکدام را
بهصورت جداگانه ارزیابی کرده است.

کدهای خروج: `0` پاک · `1` انحراف STRICT (یا انحراف نرم با `--strict`) یا نقض مقدار مدیریتشده ·
`2` زیرساخت — واقعیتهای کد قابل گردآوری نبودند (probe مربوط به tsx شکست خورد یا timeout شد؛
timeout برابر `OMNIROUTE_FACTS_TIMEOUT_MS` است و مقدار پیشفرض آن 600000 ms است) یا در CI، base
تغییرات PR قابل resolve نبود. کد خروج 2 هرگز به معنای واگرایی مستندات نیست: job را دوباره اجرا کنید
یا محیط را اصلاح کنید.

هر حالت در کجا اجرا میشود:

| محل                                                                                                | حالت                                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR قابلیت — job `ci.yml` با نام `docs-sync-strict`، مرحلهٔ "Docs accuracy" در `quality.yml`        | `pr` (خودکار)؛ job مقدار پایه را بهعنوان `BASE_SHA` ارسال میکند و با `fetch-depth: 2` checkout میکند                                                                                                                             |
| کاندیداهای `merge_group` و `omni-queue/**`، و فهرست کامل دروازههای merge train                     | `pr`                                                                                                                                                                                                                             |
| PR انتشار (`release/v* → main`)، pushها، اجراهای زمانبندیشده و دستی                                | `release`                                                                                                                                                                                                                        |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                       | موارد HARD با `OMNIROUTE_GATE_MODE=pr` اجرا میشوند ("آیا پایه باعث خرابی شد؟")؛ مورد DRIFT یعنی `derived-refresh`، دستور `npm run release:refresh-derived -- --check` را اجرا میکند (نمای strict، و هرگز یک base-red باز نمیکند) |
| Release (فازهای 0a و 1 در `/generate-release`؛ اتصال skill یک تغییر جداگانه با تأیید مالک است)     | `npm run release:refresh-derived` فایلهای مشتقشده را مینویسد؛ سپس بررسیهای خود PR انتشار در حالت `release` اجرا میشوند                                                                                                           |
| `nightly-derived-refresh.yml` (روزانه، بالاترین `release/vX.Y.Z`، در زمان release-freeze رد میشود) | `npm run release:refresh-derived -- --profile=nightly`؛ در صورت وجود diff، یک PR از `chore/derived-refresh` باز نگه میدارد؛ هرگز merge نمیکند                                                                                    |

دستورهای پشت این فرایند:

- `npm run facts` هر عدد مشتقشده را بهصورت JSON چاپ میکند (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` یک مقدار را چاپ میکند، و `--snapshot` بهجای درخت زنده، snapshot ثبتشده را میخواند. اگر facts قابل جمعآوری نباشند، با کد خروج 2 خارج میشود.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) فایلهای مشتقشده را در یک گذر و بهترتیب زیر دوباره محاسبه میکند (شناسههای مرحله برای `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`)، `facts` (snapshot)، `docker-pulls`،
  `numbers` (برنامهٔ بازنویسی دروازهٔ شمارشها را روی مستندات اعمال میکند و سپس آن را به mirrorهای
  `docs/i18n/` منتقل میکند)، `readme-diagrams`، `skills` (`SKILL.md` تولیدشده)،
  `e2e-timings` (تا زمانی که درخت شامل `syncE2eTimings` شود رد میشود)، `ui-keys` (کلیدهایی را که
  `en.json` حذف کرده است پاکسازی میکند و با `--rewritten-since=<ref>` — مقدار پیشفرض
  `origin/main` — مقادیر انگلیسی بازنویسیشده از آخرین انتشار را دوباره در صف قرار میدهد؛ مقادیر در
  همان اجرا توسط backend پیکربندیشده در محیط یا در `.env` (`OMNIROUTE_TRANSLATION_*`، فقط همین
  کلیدها خوانده میشوند) یا توسط موتور Google ترجمه میشوند. بدون backend، هرگز نشانگرهای
  `__MISSING__` را نمینویسد: پروفایل انتشار شکست میخورد، اجرای شبانه کلیدها را رد میکند، و
  `--allow-untranslated` عمداً آنها را مینویسد)، `llm-mirrors` و `verify-generated` (پس از
  نوشتن، `check:generated-artifacts` و `check:agent-skills-sync` در حالت release باید موفق شوند؛
  در `--check` و زمانی که `--only` آن را کنار میگذارد رد میشود؛ شکست، کد خروج 2 دارد). مرحلهٔ
  `changelog` اختیاری است (`--with-changelog`، فقط در پروفایل انتشار). `--profile=nightly`
  هرگز ادعای نسخه را تغییر نمیدهد. با `-- --check` چیزی نمینویسد و وقتی هر فایلی قرار باشد
  تغییر کند یا مقداری مدیریتشده به ویرایش دستی نیاز داشته باشد، با کد خروج 1 خارج میشود
  (هر دو مورد را فهرست میکند)؛ در صورت خطای زیرساختی با کد خروج 2 خارج میشود. `--json` نتیجه را
  بهصورت JSON چاپ میکند. مرحلهٔ `docker-pulls` تعداد pullهای
  `diegosouzapw/omniroute` و `cheaperinference/omniroute` را در Docker Hub جمع میکند و badge
  قالببندیشده را در `docs/badges/docker-pulls.json` مینویسد. این مرحله در `--check` رد میشود،
  و اگر درخواست Docker Hub شکست بخورد، refresh با حفظ فایل badge موجود ادامه پیدا میکند.
- `docs/reference/derived-facts.json` snapshot مربوط به facts مورد استفادهٔ آخرین refresh است. فقط
  refresh آن را مینویسد. تولیدکنندههای SVG مربوط به README آن را میخوانند، و تستهای واحد در
  زمان PR، مستندات ثبتشده و فایلهای تولیدشده را با آن مقایسه میکنند — هرگز با کد زنده مقایسه
  نمیکنند. تنها مقایسهٔ زندهٔ مجموعهٔ تست، «refresh انتشار چرخه را کامل میکند» در
  `tests/unit/check-docs-counts-sync.test.ts` است: با facts زنده، اعمال برنامهٔ بازنویسی refresh در
  حافظه هیچ drift مربوط به STRICT را که گزارش نکرده باشد باقی نمیگذارد، و برنامهریزی دوباره نیز
  چیزی را تغییر نمیدهد.

برای بازتولید محلی (اجرای محلی بهطور پیشفرض از `release` استفاده میکند):

```bash
npm run check:docs-counts                                       # انتشار: strict، facts زنده
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # چیزی که یک feature PR بر اساس آن ارزیابی میشود
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # چیزهایی که انتشار بازنویسی میکند
```

بدون یک پایهٔ قابل resolve (نبودن `BASE_SHA`/`BASE_REF` و نبودن `origin/release/v<version>` محلی)،
اجرای محلی `pr` یک هشدار چاپ میکند و بهجای شکست، diff را رد میکند.

### Job: `i18n-ui-coverage`

| اسکریپت                            | اعتبارسنجی                                                                                                                                                                                     | مسدودکننده            |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `check-ui-keys-coverage` (درونخطی) | پوشش کلیدهای i18n رابط کاربری ≥ 65٪                                                                                                                                                            | بله (هر دو حالت)      |
| `check:ui-icu`                     | هر پیام از هر کاتالوگ رابط کاربری با `IntlMessageFormat` کامپایل میشود                                                                                                                         | بله (هر دو حالت)      |
| `check-ui-value-drift` (درونخطی)   | بازنویسی یک **مقدار** انگلیسی هیچ ترجمه قدیمیای بر جای نمیگذارد                                                                                                                                | بله (فقط حالت انتشار) |
| `check-new-key-coverage` (درونخطی) | یک کلید انگلیسی **جدید** در هر locale ترجمه شده است — نشانگر `__MISSING__:` رد میشود                                                                                                           | بله (فقط حالت انتشار) |
| `check-key-completeness` (درونخطی) | هر کاتالوگ رابط کاربری (و با `--catalog=cli`، هر کاتالوگ CLI) دقیقاً مجموعهکلید `en.json` خود را دارد؛ در حالت `pr`، هر کاتالوگی که PR تغییر داده است، در برابر خودش در merge base بررسی میشود | بله (هر دو حالت)      |
| `check-translation-ratio`          | نسبت ترجمه واقعی در هر locale (موارد یکسان با انگلیسی / جاینگهدار / موارد گمشده خارج از فهرست مجاز) نباید از `config/quality/i18n-translation-baseline.json` + حاشیه بیشتر شود                 | بله (فقط حالت انتشار) |

به `fetch-depth: 0` نیاز دارد — دروازه انحراف مقدار، `en.json` را در برابر merge base مقایسه میکند.

**دو حالت (از 2026-11-13).** یک PR قابلیت، کلیدهایی را در `en.json` (و
`bin/cli/locales/en.json`) اضافه یا بازنویسی میکند و هیچ locale دیگری را تغییر نمیدهد؛
`check:pr-derived-paths` (کار `pr-test-policy`، خانواده `config/quality/derived-paths/translation.json`) یک PR قابلیت را که این کار را انجام دهد، رد میکند. localeهای دیگر یکبار در هر انتشار با `release:refresh-derived` تکمیل میشوند؛ این دستور
`syncUiKeys()` را در `scripts/i18n/sync-ui-keys.mjs` اجرا میکند (کلیدهای گمشده را اضافه میکند، کلیدهای حذفشده را کنار میگذارد، ترجمههای انگلیسی بازنویسیشده را با `rewrittenSinceRef` علامتگذاری میکند، ترجمه میکند)، یا این کار از طریق یک موج ترجمه انجام میشود.
دروازهها حالت را از `scripts/check/lib/gateMode.mjs` میخوانند: در حالت `pr` (PRهای قابلیت،
`merge_group`، `omni-queue/**`) دروازههای حالت انتشار بالا `SKIP reason=pr-mode` را چاپ کرده و با کد
0 خارج میشوند؛ در حالت `release` (PR انتشار، pushها به `main`، `workflow_dispatch`، اجراهای محلی) مانند قبل سختگیر هستند و در PR انتشار، موارد حساس به تفاوتها `BASE_REF=origin/main` را دریافت میکنند تا هر کلیدی را که چرخه اضافه یا بازنویسی کرده است، ارزیابی کنند. نتیجه PR قابلیت را بهصورت محلی با `--mode=pr` پیشنمایش کنید.

PRای که همچنان در حالت `pr` کاتالوگهای locale را تغییر میدهد (یک موج ترجمه، بهروزرسانی انتشار، یا یک اصلاح فقط ترجمهای) نادیده گرفته نمیشود: `check-key-completeness` هر کاتالوگی را که تغییر داده است، در برابر همان کاتالوگ در merge base (`scripts/i18n/lib/touched-catalogs.mjs`) ارزیابی میکند و در صورت وجود کلیدی که کاتالوگ از دست داده، کلیدی که `en.json` ندارد، ترجمهای واقعی که به نشانگر `__MISSING__:` یا به متن انگلیسی تبدیل شده، یا مقداری که دیگر جاینگهدارها/برچسبهای یک رشته انگلیسی را که PR به آن دست نزده، در خود جای نمیدهد، شکست میخورد. کاتالوگی که در PR جدید است باید کل مجموعهکلید `en.json` را داشته باشد. این موضوع برای کاتالوگهایی که PR تغییر میدهد، همان چیزی را پوشش میدهد که دروازههای نسبت ترجمه و همترازی CLI مشاهده میکردند.

آزمونهای واحد همترازی locale (`cli-i18n-catalog`، `i18n-pt-br`، `i18n-vi-completeness`،
`i18n-placeholder-parity`) از طریق `tests/_helpers/localeParityMode.ts` از همان حالتها پیروی میکنند: در
حالت `pr`، آنها assertionهای همترازی کلید را رد میکنند و بررسی همترازی جاینگهدارهای کلیدهایی را که انگلیسی آنها از merge base تغییر کرده است، به بهروزرسانی انتشار واگذار میکنند (اگر checkout کمعمق کار آزمون واحد نتواند آن را بخواند، همه کلیدها). این helper تنها رد کردن شرطیِ وابسته به حالت است که مجاز شمرده میشود:
`check:test-masking` موارد `.skip(` و `{ skip: true }` را شمارش میکند، اما
`{ skip: "<reason>" }` محاسبهشدهای را که برمیگرداند، شمارش نمیکند؛ بنابراین
`tests/unit/locale-parity-mode.test.ts` فهرست آزمونهایی را که مجاز به استفاده از آن هستند، تثبیت میکند — افزودن موردی به آن، ویرایشی بررسیشده در همان فهرست است.

#### `check-ui-value-drift` — دروازه ترجمه قدیمی

تنها پسرفت i18n را که سایر دروازهها از نظر ساختاری نمیتوانند ببینند، شناسایی میکند: یک مقدار انگلیسی
بازنویسی میشود و ترجمههای مشتقشده از انگلیسی _قبلی_ بدون تغییر باقی میمانند؛ در نتیجه
کاربران غیرانگلیسی همچنان متنی با اطمینان میخوانند که اکنون نادرست است.

این قابلیت واقعاً ارائه شد. `oauthModal.googleOAuthWarning` هنگام ورود helper ورود
Antigravity بازنویسی شد (#5203)؛ **39 مورد از 43 locale** متنی را حفظ کردند که به اپراتورها میگفت «نشانی اینترنتی کامل را کپی کرده و در زیر جایگذاری کنید» — جریانی که برای آن ارائهدهنده نمیتواند کامل شود. این مشکل تا #8463
مشاهده نشد، زیرا:

- `sync-ui-keys` فقط کلیدهایی را که **وجود ندارند** تکمیل میکند، نه کلیدهایی را که **قدیمی** هستند؛
- `check-ui-keys-coverage` وجود کلید را شمارش میکند، بنابراین یک ترجمه قدیمی بهعنوان پوششدادهشده امتیاز میگیرد؛
- `check-translation-drift` آینههای مستندات `docs/i18n/<locale>/**.md` را دنبال میکند —
  هرگز `src/i18n/messages/*.json` را نمیخواند. این بررسی در کار `docs-sync-strict` اجرا میشود: در PRها توصیهای و در push و اجرای شبانه سختگیرانه است؛ موج ترجمه آینهها را بهروزرسانی میکند، نه PR قابلیت را.

**آگاه از تفاوتها، نه متکی به خط مبنا.** این ابزار `en.json` را در مبنای ادغام با درخت
کاری مقایسه میکند؛ برای هر کلیدی که مقدار انگلیسی آن تغییر کرده باشد، هر محلی که همچنان
ترجمهٔ دستنخورده داشته باشد، قدیمی محسوب میشود. این کار عمداً **بدهی پیشین را ثابت نگه
میدارد** — یک تفاوت نمیتواند نشان دهد ترجمهٔ قدیمی از کدام انگلیسیِ قبلی آمده است، بنابراین
این دروازه فقط چیزی را ارزیابی میکند که تغییر فعلی به آن دست زده است. گزینهٔ دیگر (یک
مبنای هش برای هر کلید) به فایلی تولیدشده با حجمی حدود ۶۰۰ کیلوبایت نیاز داشت، یعنی ۳ برابر
بزرگترین مبنای موجود، و در هر PR مربوط به i18n باعث تغییرات اضافی میشد.

دو راه برای برآورده کردن آن وجود دارد:

1. ترجمههای تحتتأثیر را بهروزرسانی کنید، یا
2. آنها را به `__MISSING__:<new english>` تنظیم کنید — در این حالت زمان اجرا انگلیسیِ اصلاحشده
   را ارائه میدهد (`src/i18n/request.ts::deepMergeFallback`، #7258) و کلید برای ترجمه در صف قرار میگیرد.

اگر **معنای** رشته تغییر کرده است، **تغییر نام کلید** را ترجیح دهید: یک کلید جدید نمیتواند
ترجمهای قدیمی را به ارث ببرد. الگوی استفادهشده در #8463 همین بود.

```bash
npm run i18n:check-value-drift          # سختگیرانه (چیزی که CI اجرا میکند)
npm run i18n:check-value-drift:warn     # فقط گزارش
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

اگر کاتالوگ مبنا قابل خواندن نباشد، با `SKIP reason=base-unresolved` و کد خروجی ۰ پایان مییابد
(کلون کمعمق بدون ref مبنا)، مشابه `check-openapi-breaking`. فقط حالت انتشار: یک PR ویژگی
انگلیسی را بازنویسی میکند و در همانجا متوقف میشود؛ تازهسازی انتشار ترجمههایی را که باقی
گذاشته شدهاند علامتگذاری میکند
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`، با همان `findStaleTranslations`).

### کار: `i18n`

ماتریس کامل اعتبارسنجی i18n (یک کار برای هر محلی). کل کار جنبهٔ مشاورهای دارد.

| اسکریپت                         | اعتبارسنجی                  | مسدودکننده                                           |
| ------------------------------- | --------------------------- | ---------------------------------------------------- |
| `validate_translation.py quick` | کاملبودن ترجمه برای هر محلی | **مشاورهای** (`continue-on-error: true` برای کل کار) |

### کار: `pr-test-policy`

فقط روی pull requestها اجرا میشود.

| اسکریپت                | اعتبارسنجی                                                                                                                               | مسدودکننده |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRهایی که کد تولیدی را در `src/`، `open-sse/`، `electron/` یا `bin/` تغییر میدهند باید تستها را اضافه یا بهروزرسانی کنند (قاعدهٔ سخت #8) | بله        |
| `check:test-masking`   | فایلهای تست تغییریافته تعداد خالص assertها را کاهش نمیدهند یا tautologyهای `assert.ok(true)` اضافه نمیکنند                               | بله        |
| `check:pr-evidence`    | متن PR برای تغییر، شواهد تست/VPS را ذکر میکند (قاعدهٔ سخت #18 را با جستوجوی متن PR خودکار میکند — شکننده است، به Backlog مراجعه کنید)    | بله        |

### کار: `test-vitest`

پس از `build` اجرا میشود. در صورت شکست، ادغام را مسدود میکند.

| مجموعه           | اعتبارسنجی                                                       | مسدودکننده                                                                                                         |
| ---------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | سرور MCP (۱۱۰ ابزار)، autoCombo، حافظهٔ نهان — اجراکنندهٔ vitest | بله                                                                                                                |
| `test:vitest:ui` | تستهای مؤلفههای UI — اجراکنندهٔ vitest                           | **مسدودکننده** — شکستهای ازپیشموجود صراحتاً در `vitest.config.ts` مستثنا شدهاند؛ شکستهای جدید باعث شکست کار میشوند |

### کار: `test-doc-pinned`

روی pull requestی اجرا میشود که کدی را تغییر نمیدهد اما اسناد یا کاتالوگهای پیام را تغییر
میدهد (`code != 'true'` و `docs == 'true'` یا `i18n == 'true'`). در صورت شکست، ادغام را
مسدود میکند (شرط پذیرش `pr-without-code` است که با شرط `if` کار یکسان است).

چنین PRای کارهای واحد، Vitest و یکپارچهسازی را رد میکند، اما برخی تستها یک سند یا کاتالوگ
را بهصورت فایل میخوانند (`AGENTS.md`، `docs/ops/OMNI_QUEUE.md`، `docs/openapi.yaml`،
`src/i18n/messages/en.json`). تا 2026-11-28 این تستها فقط در دستهٔ omni-queue اجرا میشدند،
جایی که یک PR اسناد که باعث شکست یکی از آنها میشد، کل دسته را قرمز میکرد.

| اسکریپت                                       | عملکرد                                                                                                                                              |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | فایلهای تستِ تحتکنترل را که نام سند یا کاتالوگ تغییریافته، یا نام یک فهرست شامل آن را دارند فهرست میکند                                             |
| `scripts/quality/run-doc-pinned-tests.mjs`    | آن فهرست را با فرمانهای `test:unit:ci:shard`، `test:integration:ci`، `test:vitest` و `test:vitest:ui` که از `package.json` خوانده میشوند اجرا میکند |

فایلهای تغییریافته از merge commit مربوط به pull request خوانده میشوند؛ والد اول در برابر
ادغام (`git diff --name-only --no-renames HEAD^1 HEAD`): چیزی که PR روی نوک مبنا تغییر میدهد،
با هر دو مسیرِ یک تغییرنام. این کار نام رویداد SHA را دریافت نمیکند و چیزی fetch نمیکند،
و اگر checkout یک ادغام دووالدی نباشد شکست میخورد.

یک تست فایل را از طریق یک literal مسیر، یک import (نسبی یا از طریق aliasهای `@/` و
`@omniroute/open-sse/`)، یا یک template دارای interpolation نام میبرد؛ در حالت آخر، فهرست
ایستای مسیر ملاک است (`docs/i18n/${locale}/...` بهعنوان نام `docs/i18n` محسوب میشود).
یک سطح از helperها دنبال میشود: یک ماژول غیرتستی زیر `tests/` یا `scripts/` که نام فایل
تغییریافته را ذکر میکند، هر تستی را که آن را import میکند یا مسیرش را نام میبرد، به این
کار وابسته میکند. انتخاب تستها با رویکرد احتیاطی و متمایل به اجرای تست انجام میشود. فایلی
که هیچ مجموعهای از این کار آن را جمعآوری نمیکند (یک مشخصهٔ e2e یا تستی از یک زیربسته) در
خلاصهٔ کار فهرست میشود و اجرا نمیگردد.

یک انتخاب خالی، کار را پیش از هرگونه نصب به پایان میرساند. اگر در diff کدی وجود داشته باشد، کار رد میشود: کارهای unit، Vitest و integration همهٔ تستها را اجرا میکنند.

مواردی که انتخاب هنوز نمیتواند ببیند و بنابراین همچنان فقط در دسته اجرا میشوند:

- سندی که از طریق دو یا چند ماژول کمکی به آن میرسند (یک helper از یک helper دیگر)؛
- سندی که اسکریپتی آن را میخواند که تست بدون نامگذاری مسیر اسکریپت بهصورت یک literal اجرا میکند، یا سندی که ماژولی زیر `src/` یا `open-sse/` آن را import میکند.

### گردشکارهای شبانه (زمانبندیشده، اطلاعرسان)

اینها طبق یک زمانبندی cron (و `workflow_dispatch`) اجرا میشوند و هرگز روی PRها اجرا نمیشوند. همهٔ آنها اطلاعرسان هستند.

| گردشکار                | اعتبارسنجی                                                                                                                                                                   | مسدودکننده    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | تستهای property مربوط به fast-check با یک seed تصادفی + تعداد اجرای زیاد                                                                                                     | **اطلاعرسان** |
| `nightly-resilience`   | دروازهٔ رشد heap، تزریق خطای chaos، بارگذاری/آزمون ماندگاری k6                                                                                                               | **اطلاعرسان** |
| `nightly-llm-security` | محافظ تزریق promptfoo (حالت block) + probeهای garak (بدون secret ارائهدهنده رد میشود)                                                                                        | **اطلاعرسان** |
| `nightly-schemathesis` | fuzzing قرارداد OpenAPI (schemathesis) در برابر یک OmniRoute فعال با استفاده از `docs/openapi.yaml` — موارد نقض مشخصات / خطاهای ۵۰۰ مدیریتنشده را آشکار میکند (مرحلهٔ ۸ B.4) | **اطلاعرسان** |
| `nightly-mutation`     | امتیاز mutation-testing مربوط به Stryker در مسیر سریع unit — mutantهای باقیمانده assertهای ضعیف را آشکار میکنند                                                              | **اطلاعرسان** |
| `nightly-compat`       | ماتریس سازگاری موتور Node در محدودههای پشتیبانیشدهٔ `engines.node`                                                                                                           | **اطلاعرسان** |

خطوط مبنای عملکرد (heap، TTFB، زمان build) ثبت میشوند و بهعنوان دروازه استفاده نمیشوند: به [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) مراجعه کنید (`npm run perf:lts-baseline`).

---

## فاز سرعت (30/08/2026 → v4.0 LTS): هر خط پایه 20٪ شل می شود

تصمیم مالک (30-08-2026): تا زمانی که نسخه 4.0 مدولار شود، سرعت حمل و نقل بیشتر از حفظ خط بدهی مهم است. هر** عددی** خط پایه جغجغه در یک پاس قابل بازرسی 20٪ شل شد و فاز در `config/quality/quality-baseline.json` اعلام می شود:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| چه چیزی تغییر کرد                                                                                                                                                                      | کجا                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — کمتر بهتر است × 1.2، درصدهای بیشتر بهتر ÷ 1.2 را میشمارد (طبقه پوشش 60 حفظ میشود، `eslintErrors` 0 باقی میماند، `eslintWarnings` 0 → 20٪ از تعداد دفعات منجمد شده) | `quality-baseline.json` ( یادداشت `_relax_velocity_2026_08_30` هر قبل از → بعد لیست میشود)             |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, هر `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                      | `file-size-baseline.json`                                                                              |
| در هر فایل / کد TS × 1.2 را میشمارد                                                                                                                                                    | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` نصیحت می شود در حالی که `_policy.requireTighten === false`                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| مکث های شبانه `bank-ratchet-shrinks` (کوچک اندازه گیری شده را جمع می کند و فضای سر را باز می کند)                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

لیست های مجاز (`eslint-suppressions.json`، `test-masking-allowlist.json`، `test-discovery-baseline.json`، …) هستند** نه** بودجه و مورد توجه قرار نگرفت. گیتهای سیاست Pass/fail (اسرار، قوانین SQL ، قرارداد docs/env ، برابری i18n، تستهای واحد) بدون تغییر هستند — تست قرمز همچنان یک تست قرمز است.

**ابزار سازی**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — آرامش یک شات (`scripts/quality/relax-baselines.mjs`); از اجرای دوبار با یک نت خودداری می کند.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — هر گیت عددی را به روش CI اندازهگیری میکند و فضای سر باقی مانده در هر گیت (`scripts/quality/baseline-headroom.mjs`) را چاپ میکند. کار شبانه `baseline-headroom` جدول را در خلاصه اجرای گردش کار منتشر می کند و گزارش JSON/Markdown خود را به صورت `baseline-headroom-<run_id>` آپلود می کند که به مدت 90 روز نگهداری می شود. ردیفهای اخطار و بحرانی، گیتها را در 10% سقف خود یا از قبل بالای آن شناسایی میکنند. این گزارش ها را به عنوان هشدار اولیه برای بودجه های در حال مصرف مرور کنید. یادداشت های `_rebaseline_*` دروازه متخلف را بازرسی کنید. کار دیگر مشکل دائمی ایجاد یا به روز نمی کند. #12149 تاریخچه گزارش قبلی را حفظ می کند.

**حالت کد جدید (Clean-as-You-Code) — از 30-08-2026، فقط مسیر سریع PR**

در وقایع `pull_request` `quality.yml` به `--base-ref <PR base SHA>` `check:file-size` `check:complexity-ratchets` و `check:dead-code` می گذرد. برای `check:complexity-ratchets` و `check:dead-code` دروازه HEAD با merge-base مقایسه میکند** محدود به فایل هایی است که PR لمس کرده است** (`scripts/check/newCodeMode.mjs`: پایه ادغام در یک `git worktree` دور ریختنی تحقق می یابد، ESLint/knip در آنجا اجرا می شود و در HEAD، تعداد هر فایل متفاوت است):

- **مسدود کردن** — the PR نقض cyclomatic/cognitive یا صادرات مرده را در پروندههایی که تغییر داده اضافه کرده است (`complexityNewCode=`، `cognitiveComplexityNewCode=`، `deadExportsNewCode=` در گزارش).
- **مشاوره ای** — کل جهانی در مقابل خط پایه منجمد. رانش ارثی هرگز PR بی گناه را قرمز نمی کند ; رانش در آشتی رهاسازی مجدداً منجمد می شود و توسط کار اتاق زیر نظر گرفته می شود.

`check:file-size` از ref پایه بر اساس شرایط خاص خود استفاده می کند (`scripts/check/check-file-size.mjs`، #8522): هر منبع و فایل آزمایشی را در درخت بررسی می کند، تعداد خطوط هر یک را در پایه PR با `git show` می خواند، و فایل را تنها زمانی که از سقف بزرگتر خط پایه خود (`frozen` / `testFrozen`، یا `cap` / `testCap` ) و فایلی خارج از اندازه پایه آن بزرگتر شود، ناموفق می شود. بنابراین، فایلی که قبلاً روی پایه قرار دارد، هرگز PR بی گناه را قرمز نمی کند.

`check:boundary:ratchet` همان قاعده را برای عدد واحد خود (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) اعمال میکند: در رویدادهای PR ، هم دروازههای سریع `quality.yml` و هم کار lint `ci.yml` از SHA پایه PR عبور میکنند، تعهد پایه از صادرات `git archive` اندازهگیری میشود، و PR تنها زمانی از کار میافتد که تعداد لبه `open-sse → src` آن از بزرگتر `metrics.boundaryOpenSseToSrc` و تعداد روی پایه بیشتر شود. رانش پایه بالای سقف گزارش شده است (`base drift herdado`) اما هرگز PR بی گناه را قرمز نمی کند . فشار → اصلی سقف مطلق را نگه می دارد و یک SHA پایه غیرقابل حل با یک هشدار به آن باز می گردد. در یک خرابی نسبی، گیت حداکثر ده یال وارداتی را که از پایه به عنوان `[boundary] new edge: <from> → <to>` وجود ندارد را قبل از حکم فهرست میکند و گزارش میکند که چه تعداد از آن حذف شده است. در اقدامات GitHub ، هر لبه فهرست شده همچنین یک حاشیه نویسی خطایی ایجاد می کند، زمانی که مسیر آن در محدوده نمایش 200 نویسه قرار می گیرد و هیچ نشانگر دستور گردش کار `##[` قدیمی ندارد، به فایل واردکننده پیوند می خورد.

یک کاندید omni-queue (فشار به `omni-queue/**`، به [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) مراجعه کنید) همان رفتار را با درخواست کشش دریافت میکند: هر دو گردش کار از پایه نامزد (`needs.changes.outputs.candidateBase`) به عنوان `--base-ref` عبور میکنند، و `check:ts7-diagnostics-ratchet` نیز در مقابل آن اجرا میشود. برای دو گیت کد جدید، مبنای مقایسه این است که خود SHA ، نه اولین والد ادغام بالا، بنابراین هر درخواست کششی دسته قضاوت می شود.

`workflow_dispatch` اجرا میشود، جارو کردن سبز آزاد و کار فضای سر شبانه هیچ پایه PR ندارند و مقایسه مطلق (جهانی) را حفظ میکنند. پوشش، تکثیر و پوشش نوع در حال حاضر جهانی باقی میماند (ابزارهای آنها تفاوت در هر فایل را ارزان تولید نمیکنند) — کاندیدای درمان مشابه هستند.

**بستن فاز در نسخه 4.0 (LTS = محکم تر از قبل، نه "بازگشت به حالت عادی")**

1. در نکته `release/v4.0.0` خالص: `npm run quality:headroom --json` برای ثبت، سپس `npm run quality:ratchet -- --update`، `check:file-size --update`، `check:complexity-ratchets --update`، `check:dead-code --update`، `--update` — هر دروازه تایپ چک هر خط پایه به مقدار اندازهگیری شده کاهش مییابد.
2. `_policy` از `quality-baseline.json` حذف کنید ( `--require-tighten` مجدداً مسلح کنید و بانکداری شبانه)، `THRESHOLD = 36` (یا بالاتر) را در `check-openapi-coverage.mjs` بازیابی کنید.
3. از جایی که ماژولارسازی نتیجه داد فراتر از اندازه گیری شده سفت شوید: اندازه فایل `cap` به 1000 (یا 800)، طبقات پوشش + 5، صادرات مرده 0 برای بسته های مدولار شده.

## خط مبنای Ratchet (`quality-baseline.json`)

موتور ratchet (`scripts/quality/check-quality-ratchet.mjs`) فایل `quality-baseline.json`
را میخواند و آن را با `quality-metrics.json` که بهتازگی جمعآوری شده است مقایسه میکند. هر معیاری که
بیش از epsilon خود دچار پسرفت شود، باعث شکست build میشود. در `ci.yml` موتور دو بار و روی برشهای
مجزای خط مبنا اجرا میشود: `--only coverage.` در `test-coverage` و `--except coverage.` در
`quality-gate` (به
[اجرای ratchet پوشش در `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage) مراجعه کنید).

معیارهای فعلی تحت ردیابی:

| معیار                 | جهت    | معنی                                    |
| --------------------- | ------ | --------------------------------------- |
| `eslintWarnings`      | `down` | تعداد هشدارهای ESLint نباید افزایش یابد |
| `coverage.statements` | `up`   | پوشش statement نباید کاهش یابد          |
| `coverage.lines`      | `up`   | پوشش خط نباید کاهش یابد                 |
| `coverage.functions`  | `up`   | پوشش تابع نباید کاهش یابد               |
| `coverage.branches`   | `up`   | پوشش شاخه نباید کاهش یابد               |

برای بهروزرسانی خط مبنا پس از یک بهبود واقعی:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

فلگ `--update` مقادیر اندازهگیریشده فعلی را در `quality-baseline.json` مینویسد.
ثبت یک بهبود، کاری مربوط به انتشار/شبانه است، نه PR مربوط به یک قابلیت: `--require-tighten`
(فاز 6A.5) فقط در حالت انتشار، یعنی push، schedule، PR انتشار و اجراهای محلی، بهبود ثبتنشده را
ناموفق میکند. در یک PR مربوط به قابلیت (حالت دروازه `pr`)، بهبود را بهعنوان اطلاعات چاپ میکند
و موفق میشود؛ پسرفت در هر دو حالت ناموفق است. در مرحله سرعت، این مورد در همهجا جنبه مشورتی دارد
(`_policy.requireTighten: false`). به
[فایلهای تولیدشده و خطوط مبنای مشتقشده که هنگام انتشار نوشته میشوند](#generated-files-and-derived-baselines-written-at-release) مراجعه کنید.

### ratchet مربوط به CodeQL: دوره بهروزرسانی و فعالسازی دستی

**دامنه.** در یک pull request (`CODEQL_RATCHET_SCOPE: auto` در `ci.yml` → `quality-gate` و
`quality.yml` → `lint-guard`)، دروازه مواردی را ارزیابی میکند که PR معرفی کرده است: هشدارهای باز
CodeQL از تحلیل خود PR (`refs/pull/N/head`، در commit سر) که شماره هشدارشان در شاخه پایه باز
نیست. این دروازه فقط زمانی ناموفق میشود که PR دستکم یک هشدار معرفی کند و تعداد پایه بهعلاوه
هشدارهای معرفیشده از `metrics.codeqlAlerts.value` عبور کند. این دروازه حداکثر تا
`CODEQL_RATCHET_WAIT_SECONDS` (در هر دو workflow مقدار 900 است؛ `--wait` بر آن اولویت دارد) منتظر
تحلیل سر میماند و هر 60 ثانیه polling میکند. خطای 5xx یک بار دیگر امتحان میشود. در صورت نبود
تحلیل یا وقوع خطای دیگری در API، به دامنه انتشار در ادامه بازمیگردد و این موضوع را در log اعلام
میکند. وقتی پایه از سقف عبور کرده باشد، دامنه PR یک annotation از نوع `::warning` ("release over the CodeQL ceiling: N > M")
را در بررسی PR چاپ میکند، بدون اینکه PR را ناموفق کند. برای بازتولید نتیجه PR بهصورت محلی از
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` استفاده کنید.

**دامنه انتشار کجا مسدود میکند.** دامنه انتشار هشدارهای باز شاخه پیشفرض را در برابر سقف
میشمارد. این دامنه فقط روی push به `main` مسدود میکند: `ci.yml` و `quality.yml` فقط برای
`main` و `omni-queue/**` روی push اجرا میشوند، این مرحله برای یک نامزد omni-queue دارای
`continue-on-error` است، و Release-Green آن را بهعنوان یک مورد DRIFT ثبت میکند که هرگز
base-red باز نمیکند. بنابراین پیش از `main`، عبور انتشار از سقف چیزی را مسدود نمیکند: دو PR
که هرکدام یک هشدار به پایهای با مقدار 5 اضافه کنند، هر دو موفق میشوند و انتشار بدون بررسی
قرمز، فقط با `::warning` در PRهای بعدی، به 7 میرسد. گزینه اختیاری
`validate-release-green.mjs --codeql-hard` (بهطور پیشفرض خاموش است؛ تصمیم آن با مالک است) باعث
میشود شمارش اندازهگیریشده بالاتر از سقف، HARD باشد؛ در نتیجه issue مربوط به base-red را باز
میکند که mergeها را متوقف میکند. اندازهگیری ردشده همچنان DRIFT باقی میماند. فعالکردن آن در
`nightly-release-green.yml` همچنین به `security-events: read` و `GH_TOKEN` در مرحله اعتبارسنجی
نیاز دارد. بدون این موارد، ratchet رد میشود و مورد، «not measured» را گزارش میکند.

دامنه انتشار، **وضعیت مخزن را میخواند که طبق یک زمانبندی بهروزرسانی میشود — نه برای هر PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` گزارش میکند:
`state: configured`, `schedule: weekly`: این اسکن default-setup گیتهاب است، نه تحلیلی برای هر push.
نتیجه این است که پس از merge شدن PRای که هشدارها را برطرف میکند، دامنه انتشار همچنان count قدیمی
و بالاتر را میخواند تا زمانی که اسکن زمانبندیشده بعدی اجرا شود. PRهای باز در دامنه PR ارزیابی
میشوند، بنابراین count قدیمی انتشار دیگر آنها را قرمز نمیکند.

**بهروزرسانی دستی**: `gh workflow run codeql.yml --ref release/vX.Y.Z` تحلیل را دوباره اجرا میکند
و هشدارها را ظرف چند دقیقه دوباره منتشر میکند. ابتدا `.github/workflows/codeql.yml`
را بخوانید — header آن توضیح میدهد که این workflow فقط `workflow_dispatch` دارد **زیرا با
"default setup" گیتهاب تداخل دارد** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
بازگرداندن triggerهای `push`/`pull_request`/
`schedule` ابتدا به **اقدام مالک نیاز دارد**: Settings → Code security →
CodeQL: Default → Advanced. بدون فعالکردن این گزینه، یک trigger از نوع `schedule:` اضافه نکنید —
این کار فقط اجراهای ناموفق ایجاد میکند.

**پس از کاهش count، خط مبنا را محدودتر کنید** — `node scripts/check/check-codeql-ratchet.mjs
--update` تعداد جدید اندازهگیریشده را در `quality-baseline.json` →
`metrics.codeqlAlerts.value` مینویسد تا ratchet بهطور خاموش اجازه پسرفت دوباره تا سقف قدیمی را
ندهد. نمونه عملی (2026-09-02/03): PR #12502، تعداد 7 هشدار واقعی را برطرف کرد
(13 → 6 هشدار بازِ اندازهگیریشده)؛ PR #12530 خط مبنای ثابت را برای تطبیق، از 11 → 6 محدودتر
کرد؛ سپس 6 هشدار باقیمانده با توجیه جداگانه برای هر هشدار، تا 0 هشدار باز dismiss شدند.

**dismiss کردن بر عهده اپراتور است (قانون سختگیرانه #14)** — هرگز یک هشدار CodeQL را
بدون ثبت توجیه فنی در comment مربوط به dismissal dismiss نکنید: `won't fix` برای الزامی ناشی از
پروتکل upstream، `used in tests` برای یک test fixture، و `false positive` برای sanitizerای که
CodeQL نمیتواند ببیند (سابقه: `docs/security/ERROR_SANITIZATION.md`).

---

## خطمشی تلاش مجدد آزمون (WS5.4، v3.8.49)

تلاش مجدد بهازای هر اجراکننده انجام میشود و هرگز یک خطمشی سراسری و فراگیر نیست — تلاش مجدد فراگیر، پسرفتهای واقعی را به خطاهای ناپیدا تبدیل میکند:

| اجراکننده        | خطمشی                                                                                                                                 | دلیل                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | فقط در CI با `retries: 2` و همراه با `trace: on-first-retry`                                                                          | زمانبندی مرورگر/شبکه واقعاً قطعی نیست؛ هر تلاش مجدد همراه با trace، یک خطای ناپایدار را به یک artifact قابل تشخیص تبدیل میکند |
| Vitest           | بدون تلاش مجدد سراسری. آزمون ناپایدارِ اثباتشده، تلاش مجدد صریحِ مخصوص همان آزمون دریافت میکند (در diff قابل مشاهده و در PR بررسیشده) | فهرست قرنطینه را در مخزن نگه میدارد و هرگز آن را مبهم نمیکند                                                                  |
| node:test (unit) | هرگز تلاش مجدد انجام نمیشود                                                                                                           | آزمون واحد ناپایدار، یک باگ در خود آزمون است — آن را اصلاح کنید، نه اینکه دوباره اجرا کنید                                    |

SLOهای هدف پس از ورود دادههای تلهمتری خطاهای ناپایدار (WS5.2/5.3): نرخ خطای ناپایدار کمتر از ۱٪ بهازای هر آزمون
(آستانه «همین حالا اصلاح شود»)، و نرخ موفقیت حداقل ۹۵٪ بهازای هر خط لوله. مقادیر مرجع صنعت —
بر اساس اندازهگیریهای خودمان بازتنظیم کنید.

## انحراف جغجغهای در سطح انتشار (WS5.5، v3.8.49)

وقتی یک جغجغه (اندازه فایل، پیچیدگی، هشدارهای eslint) در رأس خالص انتشار پسرفت میکند
— یعنی **ترکیب** ادغامها باعث پسرفت شده است و هیچ PR منفردی بهتنهایی روی شاخه خودش
آن را بازتولید نمیکند — مسئولیت اصلاح، **برای یک بار و روی شاخه انتشار، بر عهده راهبر انتشار است**:
استخراج/بازآرایی را ترجیح دهید؛ فقط همراه با ثبت توجیه مستند، خط مبنا را دوباره تنظیم کنید.
هرگز انحراف ناشی از ترکیب را به PR یک مشارکتکننده تحمیل نکنید و هرگز برای هر PR بهصورت جداگانه
خط مبنا را دوباره تنظیم نکنید (این کار پسرفتهای واقعی را پنهان میکند). ابتدا علت را تفکیک کنید:
پیش از آنکه فرض کنید PR شما عامل آن بوده است، وضعیت قرمز را در یک worktree آزمایشی و روی رأس خالص بازتولید کنید.

## فایلهای تولیدشده و خطوط مبنای مشتقشده (نوشتهشده هنگام انتشار)

برنامهٔ 2026-11-13 («اعداد و متنهای مشتقشده فقط هنگام انتشار resolve میشوند»): یک PR قابلیت،
**منبع** — `src/shared/constants/providers.ts`، `docs/openapi.yaml`، کاتالوگ مهارتها، کاتالوگ
سطح رایگان و یک مشخصهٔ جدید e2e — را تغییر میدهد. این PR فایلهای محاسبهشده از آن منبع را
بازسازی نمیکند و بهبودی اندازهگیریشده را در یک خط مبنا ثبت نمیکند. این فایلها یکبار، توسط
بهروزرسانی انتشار (`release:refresh-derived`) یا یک PR بهروزرسانی شبانه بازنویسی میشوند. پیش
از این، هر PR همردیف نسخهٔ بازسازیشدهٔ خودش را داشت و با ادغام بعدی دچار تعارض میشد
(2026-11-13: از 321 PR بازِ موجود، 30 مورد `PROVIDER_REFERENCE.md` را بازنویسی کرده بودند و
26–28 مورد نمودارهای README را بازنویسی کرده بودند).

**محافظ.** `check:pr-derived-paths` (کار `pr-test-policy`) یک PR قابلیت را که فایلی از خانوادهای
در `config/quality/derived-paths/` را تغییر دهد، ناموفق میکند:

| خانواده     | فایلها                                                                                                                                                                                                                                           | بازنویسیشده توسط                                                                                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; دوازده SVG تولیدشدهٔ README؛ `skills/*/references/**`؛ فایلهای `SKILL.md` که بلوک سفارشی ندارند | `release:refresh-derived` (facts، docker-pulls)، `node scripts/release/reach-facts.mjs` (شبانه)، `gen:provider-reference`، `docs:readme-diagrams`، `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

نویسندهها (`release/v*`، `chore/derived-*` و برای خطوط مبنا `chore/bank-ratchet-*`) مستثنا هستند؛
همچنین PRای که فقط یک خانواده بههمراه موارد همراه آن را تغییر دهد نیز مستثناست (برای
`generated`: اسکریپتهای تولیدکننده، آزمونهای آنها، ورودیهای مهارت عامل — شامل
`src/shared/constants/agentSkills.ts`، مستندات دستنویس `skills/**` و `docs/openapi.yaml` — و
`changelog.d/**`)، برای نمونه تغییر چیدمان قهرمان همراه با SVG بازتولیدشدهٔ آن، یا اصلاح مهارتها
که آزمون آن فایلهای بازتولیدشدهٔ `SKILL.md` را میخواند. یک `SKILL.md` که بلوک دستنویس
`<!-- skill:custom-start -->` را داشته باشد، عضو این خانواده نیست: بلوک سفارشی آن در کنار یک
قابلیت قابل ویرایش باقی میماند.

پاکسازی موارد یتیم نیز بر اساس خانوادهها ارزیابی نمیشود: یک PR میتواند
`docs/i18n/<locale>/<doc>` را حذف کند، اگر خط پایهٔ ادغام آن آینه را داشته باشد و `<doc>` دیگر در
head مربوط به PR وجود نداشته باشد، و میتواند `.i18n-state.json` را فقط برای حذف چنین اسنادی از
`sources` ویرایش کند. محافظ این فایلها را زیر `orphan-cleanup` فهرست میکند. حذف آینهٔ سندی که
هنوز وجود دارد همچنان نقض محسوب میشود: هیچ خط لولهٔ دیگری این وضعیت را ردیابی نمیکند و آینههای
`llm.txt` و `CHANGELOG.md` نویسندههای مخصوص خود را دارند.

**بررسیها، بهازای حالت دروازه** (`scripts/check/lib/gateMode.mjs`؛ دستیار
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                               | `pr` (feature PR, queue batch)                                                                                                                                                                                           |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                   | هر مهارت باید با خروجی مولد برابر باشد                                      | فقط مهارتهایی که متن تولیدشدهشان (خارج از بلوک سفارشی) یا `references/` آنها توسط PR ویرایش شده است؛ در غیر این صورت `SKIP reason=pr-mode`                                                                               |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | هر SVG باید با مولد آن برابر باشد؛ هر spec باید یک مدخل زمانبندی داشته باشد | فقط artifactهایی که PR ویرایش میکند؛ باقیمانده `SKIP reason=pr-mode`؛ بدون پایهٔ diff → همهٔ artifactها ارزیابی میشوند (fail-closed)                                                                                     |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | هر SVG                                                                      | فقط SVGای که PR ویرایش میکند، در صورتی که پایه resolve شود؛ checkout کمعمق PR در `test-unit` پایهای ندارد، بنابراین تست در آنجا با `SKIP reason=base-unresolved` رد میشود و `check:generated-artifacts` مسئول مقایسه است |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | هر spec باید یک مدخل داشته باشد                                             | همان قاعدهٔ تستهای SVG (یک spec جدید با وزن میانه اجرا میشود)                                                                                                                                                            |
| `check-quality-ratchet.mjs --require-tighten`                               | بهبود ثبتنشده شکست میخورد (مگر `_policy`)                                   | بهبود گزارش میشود و هرگز باعث شکست نمیشود؛ پسرفت همچنان شکست میخورد                                                                                                                                                      |

حالت انتشار verdictها، کدهای خروج و پیامهایی را که این بررسیها پیش از تفکیک داشتند حفظ میکند؛ حداکثر یک خط اضافه میشود که حالت resolveشده را نامگذاری میکند (`[agent-skills-sync] mode=release (auto: local run)`).
تستها از طریق گزینهٔ `{ skip: releaseOnlyUnlessTouched(...) }` در node:test رد میشوند؛ `check:test-masking` این گزینه را در یک بلوک صرفاً گزارشی فهرست میکند (این گزینه نه `.skip(` است و نه `{ skip: true }`، بنابراین بهعنوان skip سخت محسوب نمیشود). `check:generated-artifacts` در جایی اجرا میشود که پایه قابل resolve باشد: job
`lint` (`fetch-depth: 0`)، بلافاصله پس از `check:agent-skills-sync`. بهصورت محلی،
`npm run check:generated-artifacts -- --mode=pr` نشان میدهد که آن مرحله در یک PR چه چیزهایی را ارزیابی میکند. بررسی متقابل مجموع provider در `check:docs-counts` ("Provider reference total (doc vs live modules)") بخشی از دروازهٔ شمارشهاست و از حالتهای مخصوص همان دروازه پیروی میکند.

عمداً در هیچ خانوادهای قرار نمیگیرند: فایلهای سیاستی که افراد دربارهٔ آنها تصمیم میگیرند (`gate-manifest.json`، فهرستهای مجاز،
`admission-policy.json`، `provider-assets-provenance.jsonl`، `model-lifecycle.json`) و سقفهایی که ممکن است یک
PR قابلیتی مجبور باشد آنها را همراه با کد ویرایش کند (`quality-baseline.json` مدخلهای معیار، خط مبناهای
typecheck/اندازهٔ فایل/پیچیدگی، `eslint-suppressions.json` — که هنگام اجرای ESLint پیش از commit، در صورتی که PR یک تخلف منجمدشده را برطرف کند، هرس میشود). `src/i18n/routeNamespaces.generated.json` نیز تولیدشده است، اما در PRهای قابلیتی باقی میماند: برنامه آن را هنگام اجرا import میکند، بنابراین نمیتواند تا زمان refresh منتظر بماند.

## ذخیرهسازی کاهشهای جغجغه — جهت نزولی (#8584)

جغجغه فقط نیمهخودکار است، و آن هم نیمه اشتباه. **افزایش** یک سقف، ویرایش دستی JSON است
که ده ثانیه زمان میبرد و سریعترین راه برای رفع انسداد یک PR قرمز است.
**کاهش** سقف مستلزم آن است که شخصی `--update` را اجرا و نتیجه را commit کند — و تا پیش از
راهاندازی job مربوط به `bank-ratchet-shrinks`، هیچ workflowای آن را اجرا نمیکرد. پیامد اندازهگیریشده
(2026-07-25): تعداد 18 فایل منجمد از قبل روی سقف 800 خطی فایل جدید یا پایینتر از آن بودند؛ بدترین مورد
132 برابر بود (`src/shared/validation/schemas.ts`، فایلی 19 خطی با سقف 2,523)؛ سقف پیچیدگی طی حدود
37 یادداشت بازتنظیم خط مبنا از `1794 → 2169` افزایش یافت و دقیقاً یک کاهش (−1) داشت؛ و عبارت
«در چرخه بعدی از طریق `--update` محدودتر شود» 31 بار نوشته شد و فقط یک بار رعایت شد. سقفی که
پس از حذف کدی که آن را توجیه میکرد همچنان باقی بماند، بیسروصدا هر تجزیه تکمیلشده را به مجوزی
برای رشد در اختیار فرد بعدی که فایل را ویرایش میکند تبدیل میکند.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** این چرخه را کامل میکند:

|            |                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------------- |
| اجرا در    | `schedule` (3 بار در روز) + `workflow_dispatch` — عمداً **نه** در `push`                        |
| اندازهگیری | بالاترین `release/vX.Y.Z`، با همان guard مربوط به resolution + injection در `release-green`     |
| نوشتن      | `check:file-size --update` و `check:complexity-ratchets --update` (هر دو ذاتاً فقط کاهشی هستند) |
| اعتبارسنجی | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                        |
| تحویل      | یک PR همیشه بهروز علیه شاخه انتشار — با بهروزرسانی اجباری و بدون هرزنگاری                       |

ذخیرهسازی بهجای انجام در هر push، بهصورت دستهای انجام میشود، زیرا هیچ الزام تأخیری ندارد
(ذخیرهشدن یک کاهش ظرف 8 ساعت قابلقبول است)، در حالی که اجرای آن برای هر ادغام، طی کارزارهای
ادغام بارها شاخه PR را بازسازی میکند و هر بار هزینه پیمایش کامل ESLint را تحمیل میکند.
تشخیص همچنان هنگام push (`release-green`) انجام میشود؛ فقط ذخیرهسازی بهصورت دستهای است.

### اعتبارسنج ایمنی

این job بدون نظارت انسانی در خطوط مبنا مینویسد، بنابراین `verify-ratchet-bank.mjs` همان چیزی است
که این کار را قابلقبول میکند. این ابزار درخت پس از `--update` را با `HEAD` مقایسه میکند و
**پیش از ایجاد هرگونه commit، job را متوقف میکند** — بدون بازکردن هیچ PR — مگر آنکه هر تغییر
یکی از موارد زیر باشد:

- یک ورودی عددی `frozen` / `testFrozen` که **کاهش یافته** یا **حذف شده** باشد
- `complexity-baseline.json` → مقدار `count` **کاهش یافته** باشد
- `quality-baseline.json` → مقدار `metrics.cognitiveComplexity.value` **کاهش یافته** باشد

هر چیز دیگری ناموفق تلقی میشود: افزایش یک عدد، افزودن یک ورودی، تغییر `cap`/`testCap`، یا
حذف/بازنویسی یادداشت `_rebaseline_*` (این یادداشتها سابقه ممیزی دلیل وجود هر سقف هستند و در
همان شیء `frozen` حاوی ورودیهای فایل ذخیره میشوند). باتی که بتواند سقفی را افزایش دهد، قطعاً
از وضعیت موجود بدتر خواهد بود. guard پسرفت: `tests/unit/verify-ratchet-bank.test.ts`.

این job هرگز چیزی را به `release/*` push نمیکند — یک انسان PR را ادغام میکند، بنابراین یک
اندازهگیری نادرست نمیتواند بدون بازبینی وارد شود.

## خط مشی لیست مجاز

هر دروازهای که نمیتواند در مورد نقضهای قبلی شکست بخورد، از یک لیست مجاز ثابت استفاده میکند (مثلا `KNOWN_STALE_DOC_REFS`، `KNOWN_MISSING`، `KNOWN_RAW_SQL`). سیاست این است:

**رفع علت اصلی؛ فقط زمانی از لیست مجاز استفاده کنید که نقض از قبل وجود داشته باشد و در همان PR قابل رفع نباشد.**

هنگام افزودن ورودی به لیست مجاز:

1. یک نظر با توجیه وارد کنید.
2. به موضوع ردیابی اشاره کنید (به عنوان مثال، `// #3498 — Phase 2 feature, not yet implemented`).
3. حذف ورودی در همان PR که نقض را برطرف میکند — ورودی قدیمی که دیگر نقض فعال را سرکوب نمیکند، خود یک نقص است (6A.3 stale-enforcement پس از اجرا، دروازه ورودی لیست مجاز یتیم را با شکست مواجه میکند).

انجام دهید** نه** ورودی های لیست مجاز را اضافه کنید تا تست ها سریعتر بگذرد. یک دروازه سبز با لیست مجاز در حال رشد یک حس نادرست از کیفیت است.

### هنگامی که یک دروازه در PR شما شکست

1. **خروجی گیت را با دقت بخوانید** — دقیقاً به شما می گوید که کدام فایل یا نماد قانون را نقض کرده است.
2. **تخلف را رفع کنید** اکثر گیتهای — ، بررسیهای قطعی سیستم فایل هستند که به محض درست شدن کد انجام میشوند.
3. **اگر تخلف از قبل وجود داشته باشد** (یعنی شما آن را معرفی نکردید اما دروازه اکنون آن را پوشش می دهد): یک ورودی لیست مجاز با یک نظر توجیهی و یک مشکل ردیابی اضافه کنید.
4. **اگر دروازه جغجغه ای باشد** (پوشش، هشدارهای ESLint ، تکراری، پیچیدگی): تغییر شما معیار را بدتر کرد. مشکل اساسی را برطرف کنید، یا (به ندرت) `npm run quality:ratchet -- --update` را اجرا کنید اگر تغییر عمدی است و کاهش متریک — قابل قبول است، اما دلیل آن را در توضیحات PR مستند کنید.
5. **دروازه های مشاوره** (`continue-on-error: true`) — اطلاعاتی هستند که ادغام را مسدود نمی کنند اما در خلاصه CI ظاهر می شوند. به هر حال آنها را اصلاح کنید.

---

## افزودن یک دروازهٔ جدید

1. `scripts/check/check-<name>.mjs` (یا `.ts`) را ایجاد کنید. دروازههای خطمشی با 0/1 خارج میشوند.
   دروازههای ضامندار از طریق `collect-metrics.mjs` یک معیار را در `quality-metrics.json` منتشر میکنند.
2. `"check:<name>": "node scripts/check/check-<name>.mjs"` را به `package.json` اضافه کنید.
3. آن را در `.github/workflows/ci.yml` و زیر کار مناسب متصل کنید
   (خطمشی → `lint` یا `docs-sync-strict`؛ ضامندار → `quality-gate`).
4. اگر دارای فهرست مجاز است، `reportStaleEntries()` را از
   `scripts/check/lib/allowlist.mjs` اعمال کنید تا ورودیهای منسوخ بهطور خودکار شناسایی شوند.
5. آزمونی در `tests/unit/build/` بنویسید که منطق تشخیص دروازه را پوشش دهد.
6. این سند را بهروزرسانی کنید (یک ردیف به جدول کار مرتبط اضافه کنید).

---

## ابزارهای عامل: LSP-in-the-loop (اختیاری)

فراتر از دروازههای CI، OmniRoute یک چارچوب `agent-lsp` **اختیاری** ارائه میکند
(یک `.mcp.json` در سطح پروژه، فاز ۷ وظیفهٔ ۱۵). `.mcp.json` را ایجاد کنید
تا یک سرور زبان TypeScript را در اختیار عاملهای کدنویسی قرار دهد و آنها نمادها /
عیبیابیها را **پیش از** نوشتن کد بررسی کنند — مکملی برای کامپایل پیش از ادعا در کنار
`typecheck:core` که خطاهای «نماد ساختگی» را از مبدأ کاهش میدهد. این چارچوب عمداً
بهصورت خودکار بارگذاری نمیشود (شما پل MCP↔LSP را انتخاب و تأیید میکنید)؛ یک ورودی خراب فقط
یک خطای اتصال را ثبت میکند و هرگز نشستها را مختل نمیکند.

---

## فهرست کارهای عقبافتاده برای منطقیسازی (بررسی ROI — فاز ۹، موج ۳)

این موجودی در تاریخ 2026-06-17 با `ci.yml` تطبیق داده شد (نسخهٔ قبلی
`audit:deps`، `check:tracked-artifacts`، `check:lockfile`، `check:licenses`،
`check:dead-code`، `check:cognitive-complexity`، `check:type-coverage`،
`check:codeql-ratchet` و `check:pr-evidence` را شامل نمیشد). بررسی ROI مجموعهٔ
تطبیقدادهشده، نامزدهای منطقیسازی زیر را شناسایی کرد. **ادغامها تغییرات مکانیکی CI هستند؛ جابهجاییها/حذفها تصمیمهای سیاستی هستند که برای اپراتور محفوظ میمانند.** هیچیک از موارد زیر هنوز اعمال نشده است.

**مواردی که در بالا مستند نشدهاند** (توصیهای، با سیگنال پایین): job مربوط به
`docs-lint` (markdownlint + Vale، کل job با `continue-on-error`) و گردشکارهای مستقل اسکنر
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. مقدار `semgrepFindings: 0` در
`quality-baseline.json` وجود دارد، اما به یک ratchet مسدودکننده در `ci.yml` متصل نیست — این معیار
در حال حاضر بدون استفاده مانده است.

### ادغام / حذف موارد تکراری (مکانیکی، با ریسک کمتر)

هر نامزد در تاریخ 2026-06-17 در برابر وضعیت زندهٔ گیت اعتبارسنجی شد (اعتماد کن، اما بررسی کن)؛
چندین ادغام «بدیهی» در واقع بدهی پنهان داشتند و **جایگزینهای آماده و بیدردسر نیستند**.

- **`check:docs-sync` دو بار اجرا میشود** — بهصورت مستقل در job مربوط به `lint` و دوباره درون `check:docs-all` (`docs-sync-strict`) و hook پیشکامیت husky. ✅ **انجام شد** — فراخوانی مستقل از `lint` حذف شد.
- **اسکن CVE** — ❌ **ادغام پاک و بیدردسری نیست.** `audit:deps` توصیههای با شدت بالا و بحرانی را مسدود میکند (در اجراهای غیر-PR و در pull requestهایی که manifest وابستگی را تغییر میدهند) و حسابرسیهای ناقص را در هر پنج lockfile رد میکند. `check:vuln-ratchet` (osv) در صورت _پسرفت_ نسبت به baseline ثبتشده شکست میخورد و در صورت نیاز، اندازهگیریهای مفقود را رد میکند. هر دو را نگه دارید تا آستانهٔ شدت ثابت npm، رسیدهای مستقل حسابرسی بستهها و بررسی baseline مربوط به OSV حفظ شوند.

### استثناهای توصیههای وابستگی

`config/quality/dependency-audit-exceptions.json` توصیههایی را نگه میدارد که
`audit:deps` و `check:vuln-ratchet` تا زمانی که امکان اعمال اصلاح وجود نداشته باشد، کنار میگذارند (`scripts/lib/dependency-audit-exceptions.mjs`).
هر ورودی یک بستهٔ پایینتر از یک نسخه، شناسههای GHSA تحت پوشش آن، والدهای توسعهای مجاز
برای نیازمندی آن، یک `expiresAt`، یک issue پیگیری و دلیل را مشخص میکند. یک ورودی فقط زمانی اعمال میشود که:

- هر نسخهٔ بستهٔ پایینتر از نسخهٔ اصلاحشده در آن lockfile دارای `dev: true` باشد و فقط توسط والدهای توسعهای فهرستشده مورد نیاز باشد (وجود یک مسیر تولید باعث شکست گیت میشود)؛
- توصیه فهرست شده و بحرانی نباشد (یک توصیهٔ جدید یا بحرانی همچنان مسدود میکند)؛
- منقضی نشده باشد و نسخههای منتشرشدهٔ اخیر در `retireWhenLatest` هنوز به major اصلاحشده وابسته نباشند.

افزودن یا تمدید یک ورودی، تصمیم مالک است. ورودی فعلی: `tar` پایینتر از 8.0.0 (#21921).

- **تشخیص چرخه** — ✅ **انجام شد** (#15159 G-01/G-02). متن قدیمی اینجا `check:cycles` را گیت «سبز و گزینششده» مینامید و موجه میدانست که آن را مسدودکننده نگه دارد، زیرا `check:circular-deps` (dpdm) تعداد 91 چرخه را گزارش کرده بود. آن سبز بودن یک **سبز کاذب** بود: `check:cycles` پنج زیردایرکتوری (450 فایل) را اسکن میکرد، فقط با `import|export … from` ایستا مطابقت میداد و همهٔ مشخصکنندههای `@/` و `@omniroute/open-sse/` را حذف میکرد؛ بنابراین نمیتوانست چرخههای import پویا و alias را که بر مخزن غالب بودند ببیند. اصلاح شد: گیت اکنون `src` + `open-sse` (5023 فایل) را پیمایش میکند، مشخصکنندهها را از AST تایپاسکریپت جمعآوری میکند (بنابراین `import("…")` محاسبه میشود و `typeof import("…")` در موقعیت نوع محاسبه نمیشود) و `paths` مربوط به tsconfig را resolve میکند. این گیت **14** چرخه، نه 0، پیدا میکند. از آنجا که 14 چرخهٔ ازپیشموجود را نمیتوان در یک گیت PR اصلاح کرد، `check:cycles` اکنون یک **ratchet** است (`--ratchet`، سقف `metrics.cycles.value = 14` در `quality-baseline.json`، با `direction: down`) — هر _پسرفت_ را مسدود میکند و تعداد فقط میتواند کاهش یابد. CI، `npm run check:cycles:ratchet` را اجرا میکند. کاهش تدریجی با **A-01** همراه است. `check:circular-deps` (dpdm) بهعنوان نظر دوم گستردهتر، توصیهای باقی میماند.
- **پیچیدگی** — ✅ **انجام شد** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): یک پیمایش ESLint، شمارش بر اساس ruleId تا baselineهای cyclomatic+max-lines و شناختی مستقل بمانند؛ `check:complexity` / `check:cognitive-complexity` منفرد برای `--update` محلی باقی میمانند.
- **ضدهذیانگویی `/api`** — ✅ **انجام شد** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): یک موجودی FS از `src/app/api`؛ openapi-routes و docs-symbols همچنان بهصورت مستقل گزارش میدهند؛ موارد منفرد برای اجراهای محلی باقی میمانند.
- **`check:node-runtime` در 11 job اجرا میشود** — ⚠️ **ROI پایین.** هرکدام runner جداگانهای هستند و بررسی کمتر از 1 ثانیه طول میکشد؛ صرفهجویی کل حدود 10 ثانیه است، در برابر از دست دادن یک محافظ ارزان برای هر job. این تغییرات ارزش ایجاد آشفتگی را ندارد.
- **`typecheck:noimplicit:core` در CI lint** — ✅ **از job مربوط به lint حذف شد** (توصیهای با `continue-on-error` بود)؛ سطح نوع مسدودکننده، `typecheck:core` + `check:type-coverage` است. اسکریپت محلی حفظ شد.

### جابهجایی / تصمیمگیری (سیاست اپراتور)

- `check:openapi-security-tiers` (توصیهای) — ❌ **بهطور پاک و بیدردسر قابل جابهجایی نیست.** با کد خروجی 0 پایان مییابد، اما هشدار میدهد که چندین route مربوط به `traffic-inspector` در `LOCAL_ONLY_API_PREFIXES` فاقد annotation `x-loopback-only: true` هستند. اعمال آن مستلزم افزودن این annotationها ابتدا به `openapi.yaml` است.
- `typecheck:noimplicit:core` (توصیهای) — تا حد زیادی توسط ratchet مسدودکنندهٔ `check:type-coverage` پوشش داده شده است. آن را به یک ratchet تبدیل کنید یا دومین گذر `tsc` اضافی را حذف کنید.
- `test:vitest:ui` (اکنون **مسدودکننده**) — شکستهای ازپیشموجود بهصراحت در `vitest.config.ts` با توضیحات پیگیری `// #8618` مستثنا شدهاند؛ شکستهای جدید باعث شکست job میشوند.
- `check:secrets` (gitleaks، ratchet مسدودکننده که روی 3 مثبت کاذب مستند ثابت شده است) — هر 3 مورد را allowlist کنید تا به 0 برسد، یا آن را به توصیهای تنزل دهید. با secret-scanning بومی GitHub + `check:public-creds` همپوشانی دارد.
- `check:pr-evidence` (مسدودکننده، متن نثر بدنهٔ PR را جستوجو میکند) — ریسک مثبت کاذب بالایی دارد؛ در صورت حذف، اجرای Hard Rule #18 تضعیف میشود، بنابراین این واقعاً یک تصمیم سیاستی است.
- `semgrep` (مستقل و توصیهای) — با CodeQL برای خانوادههای OWASP همپوشانی دارد؛ baseline آن را به یک ratchet متصل کنید یا حذف کنید.

## مستندات مرتبط

- زنجیره تامین (منشا، SBOM، تروی، کارت امتیازی): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### دروازه برابری مجموعه کلید `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, شغل `i18n-ui-coverage`). مجموعه کلیدهای برگ هر `src/i18n/messages/<locale>.json` را با `en.json` مقایسه میکند و بدون توجه به اینکه چه زمانی کلید اضافه شده است، در هر برگ وجود ندارد یا اضافی شکست میخورد. متغیرهای `__MISSING__:` موجود به حساب میآیند (محتوای آنها مربوط به دروازه نسبت است). این مکمل مطلق دو دروازه diff-based/percentage است: `check-ui-keys-coverage` یک طبقه 80٪ در هر منطقه را اعمال می کند (43 کلید از ~ وجود ندارد 13000 هنوز 99.7٪ خوانده می شود) و `check-new-key-coverage` فقط کلیدهایی را که PR به `en.json` اضافه می کند قضاوت می کند. یک دسته محلی از `en.json` روزی که شاخه آن بریده می شود تولید می شود و برای روزها ترجمه می شود در حالی که پایه همچنان کلیدها را اضافه می کند. دسته PR خود هیچ کلیدی اضافه نمی کند، بنابراین هر دو خواهر و برادر هنگامی که دسته 1 (#13044) 43 کلید کوتاه در 9 منطقه و دسته 2 (#13660) 10 کلید در هشت (15/09/2026) فرود آمد، ساکت ماندند. رفع قرمزی با `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; یک برگ `extra` به این معنی است که منبع آن را رها کرده است — `sync-ui-keys` آن را رها می کند (`--prune-extra`، پیش فرض). `--warn` بدون شکست گزارش می دهد. `--catalog=cli` همان مقایسه را روی `bin/cli/locales` (`npm run i18n:check-keys:cli`) انجام می دهد. هر دو مرحله در شغل `i18n-ui-coverage` زندگی می کنند. بررسی مطلق فقط حالت انتشار است: یک ویژگی PR `SKIP reason=pr-mode` را میبیند و اصلاح در بازخوانی انتشار یا موج ترجمه اجرا میشود، هرگز در ویژگی PR. یک PR که کاتالوگ های محلی را تغییر می دهد، هر یک از آنها را بر اساس پایه ادغام ارزیابی می کند (به "دو حالت" زیر job `i18n-ui-coverage` مراجعه کنید).

#### دروازه i18n با کلید جدید `check-new-key-coverage` —

خواهر و برادر `check-ui-value-drift`. آن یک ارزش انگلیسی را می گیرد که بود** بازنویسی شده است** در حالی که ترجمه های آن به جا مانده بود. این یکی کلید انگلیسی را می گیرد که بود** اضافه شده است** در حالی که برخی از محلی ها هرگز آن را دریافت نکردند.

`check-ui-keys-coverage` نمیتواند این کلاس را ببیند: در هر منطقه یک درصد طبقه را اعمال میکند، و یازده کلید موجود از ~ 13000 پوشش را در 99.9 درصد نشان میدهد. درصدی برای هر زبان نمیتواند بیانگر «این ویژگی ترجمه نشده ارسال شده است» — یک ویژگی میتواند در محلی جدید بدون متن قرار بگیرد و هرگز عدد را جابهجا نکند.

حادثه ای که رمزگذاری می کند: فاز 3 بوم ارکستراسیون یازده کلید خود را در 42 منطقه ای که در آن زمان وجود داشت ترجمه کرد. ساعاتی بعد گروه زبان اتحادیه اروپا (#13044) مخزن را به 51 منطقه برد و 9 تازه وارد (`el`، `et`، `ga`، `hr`، `lt`، `lv`، `mt`، `sl`، `sr`) هرگز آنها را دریافت نکردند. `deepMergeFallback` انگلیسی را جایگزین کلید غایب میکند، بنابراین حالت خرابی به جای UI — واقعی، UI ترجمه نشده بود و با ساخت بیصدا.

مثل خواهر و برادرش است** تفاوت آگاه** ، انگلیسی را در پایه ادغام با درخت کار مقایسه می کند، بنابراین شکاف های از قبل موجود ثابت می مانند و دروازه برای روشن شدن نیازی به مهاجرت ندارد.

**یک نشانگر `__MISSING__:<english>` آن را برآورده نمی کند (از 17/09/2026).** قبلاً به تعویق انداختن مستند — بود که زمان اجرا به تصحیح — انگلیسی بازمیگردد تا زمانی که هشت ویژگی PRs در 16/09/2026 61 کلید اضافه کردند و نشانگر را به جای ترجمه در تمام 65 زبان نوشتند: این دروازه هر یک را میپذیرفت، هیچ چیزی PRs را مسدود نمیکرد، و مسدود کردن g-pt برای هر ترجمه %2 روی rat شکست خورد. > 2.5٪ + 0.5). اکنون یک نشانگر به عنوان ترجمه غایب ارزیابی می شود. حالت انتشار فقط از 13-11-2026: یک ویژگی PR `SKIP reason=pr-mode` را می بیند، و در آزادسازی PR (`BASE_REF=origin/main`) دروازه هر کلیدی را که چرخه اضافه شده قضاوت می کند. یک قرمز را در بازخوانی انتشار یا یک موج ترجمه با `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`، یا همه محلیها به موازات `npm run i18n:translate-new-keys` برطرف کنید (`scripts/i18n/translate-new-keys.sh`، جداشده-ایمن، از شروع بدون `OMNIROUTE_TRANSLATION_*` env خودداری میکند). کلیدی که باید انگلیسی بماند (نام product/engine/flag پین شده) به `scripts/i18n/untranslatable-keys.json` تعلق دارد و هرگز پشت یک نشانگر نیست. `vi` نشانگرها را کاملاً ممنوع می کند (`tests/unit/i18n-vi-completeness.test.ts`).

#### دروازه تست پارک شده `check-vitest-exclusions` —

یک فایل در لیست `vitest.config.ts` `exclude` آزمایشی است که اجرا نمیشود و برای هر کسی که درخت را میخواند پوششی به نظر میرسد. شصت و دو فایل پشت نظر `// #8618 — pre-existing failure; remove this exclusion when fixed` جمع شده است. شماره #8618 در 11/08/2026 بسته شد، در حالی که فهرستی که آن را ردیابی میکرد از 45 ورودی به 62 مورد افزایش یافت، که هر مورد جدید نظری را به ارث میبرد که به یک موضوع مرده اشاره میکرد. هنگامی که لیست در نهایت فایل به فایل (#13204) اندازه گیری شد،** 51 مورد از 62 مورد در برابر درخت فعلی بدون تغییر منبع تصویب شد** .

گیت مستلزم هر حذفی است که برای یک فایل واقعی حل میشود تا (الف) یک مشکل ردیابی را نامگذاری کند و (ب) در `config/quality/vitest-exclusions.json` با وضعیت اندازهگیریشده آن ظاهر شود، بنابراین اضافه کردن یک تفاوت قابل بازبینی در یک فایل اختصاصی به جای یک خط بیشتر در یک آرایه 60 ورودی است. عمداً تستهای حذف شده — که ~ 10 دقیقه هزینه دارد و به یک کار دورهای تعلق دارد، دوباره اجرا نمیکند. آخرین زمان اندازهگیری هر کدام را ثبت میکند.
