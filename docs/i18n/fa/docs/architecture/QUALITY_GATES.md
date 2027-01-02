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

## موجودی دروازه و پروفایل های اجرایی

### پذیرش نامزد

گردشهای کاری CI و Quality Gates هر کدام یک حکم پایدار صادر میکنند: `Gate / CI` و `Gate / Quality`. خط مشی پذیرش نسخه شده آنها هر شغل بالادستی را به عنوان مورد نیاز یا مشاوره برمی شمارد. یک کار مورد نیاز قابل اجرا باید موفق شود: نتایج گمشده، لغو شده، نادیده گرفته شده، در انتظار و ناشناخته نمی تواند PASS ایجاد کند. یک طبقهبندی معتبر فقط برای اسناد یا کاتالوگ میتواند خط کد را غیرقابل اجرا کند. یک PR بدون کد و سپس به جای آن کار `test-doc-pinned` (شرط `pr-without-code`) را مدیون است. پیش نویس PR یک نامزد پذیرفته نشده است. برچسب `hotfix` از شواهد چشم پوشی نمی کند.

هر دو جریان کاری PRs را به شاخههای main/release، فشار به `main`، ارسال دستی و رویدادهای گروهبندی ادغام میکنند. فشار، اعزام و ادغام گروهی انتخاب کامل را اجرا کنید. فشار به `release/**` آنها را شروع نمی کند (18-10-2026): هر تغییر قبلاً ماتریس را روی PR خود اجرا می کرد و ترکیب ادغام شده وظیفه Release-Green است (`docs/ops/RUNNER_BOX.md` → Hosted lane). گروههای فورک و ادغام از دوندههای میزبانیشده برای کارهایی استفاده میکنند که در غیر این صورت دوندههای خود میزبان را انتخاب میکنند. ظرفیت میزبانی کافی باید قبل از عرضه تأیید شود.

یک PR معمولی انتخاب سریع را اجرا می کند. خطوط `full-code` خطمشی پذیرش (مصنوع بسته، دود Electron، Bun SQLite، اکوسیستم و مشتریان پروتکل) فقط روی پیشنویس صف Mergify یا در اجرای کامل: `gh workflow run ci.yml --ref <branch>` اجرا میشوند. مجموعه ادغام (`test-integration`، دو قطعه) از آن خطوط در 28-11-2026 خارج شد و روی هر کد آماده PR اجرا میشود: در حالی که فقط در دسته omni-queue اجرا میشد، PR که تست یکپارچهسازی را شکست به خودی خود سبز و در دسته قرمز بود.

مرورگر E2E (`test-e2e`، نه خرده، شرط `e2e-surface`) آنها را در 29/11/2026 به همین دلیل رها کرد: #21442 مدال داشبورد را تغییر داد، E2E روی CI خودش رد کرد و مشخصاتی در دسته omni-queue ناموفق بود. اجرای کامل همچنان آن را برای هر تفاوت با کدی که فقط تست نیست اجرا می کند. یک PR آماده آن را اجرا می کند، و `Gate / CI` به آن نیاز دارد، زمانی که اختلاف سطح E2E را لمس کرد. دیگر PRs از آن بگذرید. سطح یک خروجی طبقهبندیکننده است، `e2eSurface` (`touchesE2eSurface()` در `scripts/quality/classify-pr-changes.mjs`)، که با `if` کار و شرایط پذیرش خوانده میشود. آنچه را که PR در بالای نوک پایه تغییر میدهد، میخواند: فایلهای ادغام بررسیهای اجرا را در برابر والد اول خود انجام میدهند (`scripts/quality/pr-merge-files.mjs`، ارسال شده با `--e2e-surface-from`). پرچمهای دیگر `base.sha..head.sha` میخوانند، و در یک PR در پشت پایهاش که تفاوت نیز، آنچه را که پایه از نقطه شاخه تغییر کرده است، فهرست میکند (#21344، 103 commits پشت: 333 فایل در مقابل 8). وقتی لیست commit ادغام قابل خواندن نباشد، `e2eSurface` `true` است. سطح:

- رابط: دامنه تغییر `ui` (`src/app/(dashboard)/**` و `src/shared/components/**`)، بقیه `src/app/**` بدون `src/app/api/**` و بدون کنترلکننده مسیر (صفحات خارج از داشبورد، طرحبندیها، `globals.css`، صفحات خطا) و کیت فروش `packages/ui-kit/**`، در هر مورد بدون آزمایشها و مدارک آنها؛
- ورودیهایی که هر صفحه از آن عبور میکند: `src/proxy.ts` و `src/server/authz/**` (خط لوله authz دسترسی به هر صفحه را تعیین میکند، راه `/login` را شامل میشود)، `next.config.*`، `postcss.config.*`، `package-lock.json` (برجستگی `next`، `react` یا `@playwright/test` برنامه یا رانر خود مجموعه را تغییر میدهد)، `src/i18n/request.ts` و `src/i18n/routeNamespaces.generated.json`، بدون آزمایشها و مدارک آنها.
- فایلهای خود مجموعه: `tests/e2e/**` بدون فایلهای `*.test.*` وجود دارد (`ecosystem`، `protocol-clients` و `system-failover` متعلق به مشاغل دیگر هستند؛ Playwright `testMatch` `**/*.spec.ts` است، بنابراین آنچه مهم است مشخصات و ماژولهای کنار آنها است که وارد میکنند)، `playwright.config.*`، `scripts/quality/balance-e2e-shards.mjs`، `config/quality/e2e-timings.json` و `scripts/dev/run-next-playwright.mjs` (سرور Playwright شروع میشود).

به طور عمدی کنار گذاشته شده است، بنابراین چنین PR همچنان ابتدا در دسته omni-queue با مشخصات E2E مطابقت دارد:

- `package.json` به تنهایی: اسکریپت های آن اغلب تغییر می کند و برنامه را تغییر نمی دهد (برآمدگی وابستگی نیز `package-lock.json` را تغییر می دهد که مهم است).
- `public/**`: فایل های استاتیکی که سرور به همان شکلی که هستند ارائه می کند.
- `src/i18n/messages/**`: تفاوت فقط کاتالوگ کد نیست، بنابراین بیلد مورد نیاز کار E2E برای آن اجرا نمی شود و موج ترجمه متعلق به انتشار است.
- قلابهای مشترک و ذخیرهسازی خارج از آن مسیرها: هیچ پیشوند مسیری آنها را بدون نمودار واردات محدود نمیکند.
- کد پشتیبان: `src/app/api/**` و هر کنترلر مسیر بعدی (`route.ts`، `.tsx`، `.js`، `.mjs`) در جاهای دیگر تحت `src/app/**`، مانند `src/app/a2a/route.ts` و `src/app/healthz/route.ts`. یک کنترل کننده تحت `src/app/(dashboard)/**` در دامنه `ui` باقی می ماند.

PRs که از این شرایط 9 قطعه قبل از `Gate / CI` مدیون است، علاوه بر این ویژگی PRs در سطح:

- انتشار PR به `main`، پس از خروج از پیش نویس: commit ادغام آن کل چرخه را انجام می دهد.
- همگام سازی PRs (`main` به `release/vX.Y.Z` بعدی) که ادغام آن یک فایل رابط یا یکی از ورودی های بالا را به ارمغان می آورد.
- ربات PR از `chore/derived-refresh` وقتی `config/quality/e2e-timings.json` را تغییر می دهد.

هر رسید JSON SHA چکشده، اجرای گردش کار و تلاش را مشخص میکند. CLI عدم تطابق checkout/event SHA را رد می کند. تستهای گردش کار، عضویت خطمشی را به فهرست `needs` شغل حکم متصل میکند، بنابراین یک خط جدید یا حذف شده نمیتواند بیصدا ناپدید شود. رسیدها گردش کار خود را پوشش می دهند، نه انتشار، استقرار، یا داخلی یک اسکنر مشاوره موجود. فعال کردن هر دو نام چک در قوانین شعبه یک تغییر اداری جداگانه است. افزودن این مشاغل به خودی خود از یک شاخه محافظت نمی کند.

### صف ادغام

> **19/11/2026: صف ادغام Mergify بازنشسته شده است** (تصمیم مالک). `.mergify.yml` دیگر یک صف تعریف نمی کند و دستورات Mergify را که یک درخواست کشش را ادغام یا بازنویسی می کنند، رد می کند. انتشار PRs با دست در زیر مجموعه قوانین مخزن «نیاز به دروازههای سبز در انتشار فعال» (`Gate / CI` + `Gate / Quality`) ادغام میشود تا زمانی که صف omni در حالت زنده اجرا شود، و پس از آن از طریق صف omni ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). مدیریت گردش کار پیشنویسهای Mergify که در زیر توضیح داده شده است، همچنان در `ci.yml` و `quality.yml` است، اما هیچ پیشنویس Mergify دیگر باز نمیشود.

برچسب `queue` یک PR را به صف Mergify ارسال می کند (`.mergify.yml`). Mergify یک پیش نویس PR را در یک شاخه `mergify/merge-queue/` باز می کند، CI انتخاب کامل را در آنجا اجرا می کند، و PR اصلی با عبور `Gate / CI`، `Gate / Quality` و `Merge integrity (changelog + generated skills)` ادغام می شود.

پس از dequeue، فشار همیشه PR را درخواست نمی کند. نظر `@mergifyio queue` را در مورد آن.

### PR title/body ویرایش و هدف گذاری مجدد می کند

`ci.yml`، `quality.yml` و `api-route-typecheck.yml` به رویداد `pull_request` `edited` گوش می دهند، که GitHub برای دو چیز مختلف ارسال می کند:

- **یک تغییر پایه** (هدف مجدد، مانند هر انجماد آزاد). این رویداد حامل `changes.base` است. اجرا از گروه همزمانی مشترک استفاده می کند، بنابراین اجرای قدیمی در پایه قدیمی را لغو می کند. مانند `synchronize`، ادغام آزمایشی GitHub PR آزمایش میکند، اما هدف مجدد همیشه آن ادغام را بازسازی نمیکند: در زمان آزادسازی، GitHub جوانتر از 12 ساعت را نگه میدارد، و اجرا دوباره پایه قدیمی را آزمایش میکند. `scripts/release/rehome-open-prs.mjs` برای آن 12 ساعت منتظر می ماند و `--recheck` آن PRs را که CI آخرین بار در پایگاه قدیمی اجرا شده را فهرست می کند. قاعده در `scripts/release/lib/test-merge.mjs` است .
- **عنوان یا ویرایش متن** (`changes.title` یا `changes.body`، بدون `changes.base`). ربات ها در هر کشش چندین درخواست دارند: Mergify خلاصه صف خود را در پیش نویس های خود می نویسد، خلاصه آن را CodeRabbit، برنامه Blacksmith در پاورقی آن. چنین اجرائی گروه همزمانی (`-metadata-edit-<run_id>`) خود را می گیرد، بنابراین نمی تواند اجرای واقعی را در همان سر لغو کند، و هر کار با احتساب `Merge integrity` نادیده گرفته می شود. اجرای `skipped` به پایان می رسد.

یک رویداد `edited` که نام هیچ تغییری را ندارد همه چیز را اجرا می کند.

دو چکی که متن را میخوانند، دوباره روی یک عنوان یا ویرایش متن اجرا میشوند، در یک گردش کار کوچک خودشان، `pr-metadata-checks.yml` (بررسی `PR metadata checks`): `check-ai-attribution.mjs` روی عنوان و بدنه، و `check-pr-evidence.mjs` روی بدنه. از پیشنویسها و درخواستهای کشش بسته میگذرد. هیچ قانون شاخه یا صفی به آن نیاز ندارد، و حکم `Gate / CI` را تغییر نمیدهد: یک درخواست کشش که به دلیل بدنه آن قرمز است، هنوز پس از ویرایش نیاز به فشار دارد.

یک کار رد شده با عبارت `name:` ارزیابی نشده آن نامگذاری می شود، بنابراین هر شغلی که یک مصرف کننده چک آن را با نام می خواند (`Gate / CI`، `Gate / Quality`، `Merge integrity (changelog + generated skills)`، `API Route Typecheck`) یک نام عبارت دارد. کار حذف شده از اجرای ویرایش هرگز نام مورد نیاز را نمی گیرد و چک اجرای واقعی جدیدترین نام آن برای قوانین شاخه، Mergify و omni-queue باقی می ماند. چک نادیده گرفته شده با نام مورد نیاز به عنوان تصویب به قوانین شعبه و به عنوان ناموفق برای Mergify، که #18961 در یک ردیف حذف کرد (04/11/2026) خوانده میشود. omni-queue اجازه نمی دهد یک اجرا که نتیجه آن `skipped` باشد جایگزین اجراهای واقعی روی آن سر شود ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). قرارداد توسط `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` و `tests/unit/pr-metadata-checks-workflow.test.mjs` سنجاق شده است .

### شواهد حفظ شده در کاهنده پذیرش

`scripts/quality/validate-release-acceptance.mjs` یک طرح عرضه شده و جلوه های آن را کاهش می دهد. مشخص نمی کند که این طرح خط لوله آزادسازی کامل را پوشش می دهد. گزارش های آن به صراحت `releaseAcceptance: false` را تنظیم می کند، حتی زمانی که آن طرح `VERIFIED` باشد. جریان کاری `release-acceptance.yml` همچنان از وسایل سایه استفاده میکند، نه رسیدهای ساخت، بسته، بوت یا تبلیغات واقعی.

CLI به `--evidence-root` برای تأیید شواهد حفظ شده نیاز دارد. فایل ها به صورت `<evidence-root>/<artifact_id>/<member>` حل می شوند و به صورت SHA-256 هش می شوند. یک رکورد PASS بدون مدرک، یک فایل گم شده یا تغییر یافته، یک مسیر ناامن یا یک پیوند نمادین مانع از تأیید می شود. فایل های از دست رفته معادل لاگ های خالی خالی نیستند. چکهای SHA/run/attempt موجود مستقل باقی میمانند: بایتهای تطبیق نمیتوانند یک رسید قدیمی را نجات دهند. یکپارچگی فایل دلیلی بر اصالت اجرا یا ارتقای مصنوع نیست.

### موجودی اسکن استاتیک

موجودی npm-نام مستعار نسخه شده و عضویت در اسکن استاتیکی در `config/quality/gate-manifest.json` زنده است. `npm run check:gate-manifest` برای اعتبارسنجی نام اسکریپت ها و دستورات دقیق در برابر `package.json` اجرا کنید. اضافهها، حذفها و جابجایی فرمانها هم در قلاب محلی و هم کارهای تغییر طبقهبندی در CI با شکست مواجه میشوند. نام مستعار یک کار گردش کار، نمونه ماتریسی یا مورد آزمایشی نیست: این تعداد نباید به عنوان قابل تعویض ارائه شود.

`npm run quality:scan -- --list` یا `npm run quality:scan:fast -- --list` برای بازرسی نام مستعار انتخاب شده بدون اجرای آنها استفاده کنید. رانر نقطه ورودی npm را فراخوانی می کند، بنابراین زمان اجرا آن (از جمله Bun در جایی که پیکربندی شده است) حفظ می شود. مانیفست نامهای مستعار خارج از آن نمایهها را بهصورت مجزا فراخوانی میکند و دستورات نگهداری در پروفایلهای اسکن فقط خواندنی ممنوع است.

این پروفایل ها فقط اسکن استاتیک را پوشش می دهند. آنها آزمایش های محصول، پوشش، بسته بندی، بررسی های خارجی یا پذیرش کامل یک نامزد را تأیید نمی کنند. پذیرش گردش کار از `config/quality/admission-policy.json` و `scripts/quality/admission-verdict.mjs` مرتبط استفاده می کند. نمایههای ناظر انتشار جداگانه باقی میمانند. چک ها و رسیدهای مربوطه خود را به طور مستقل بررسی کنید. دستورات استاتیک ناظر کامل در `config/quality/release-green-static-profile.json` اعلان شده است، از جمله `audit:deps`، انتخاب آزمون جهش و بررسی ترجمه. لودر دستورات npm را در برابر اعلانهای package.json و مدلسازی شده CI/Quality تأیید میکند. به جای اجرای توکن های پوسته به عنوان آرگومان، دریفت را رد می کند. خروجی SKIP/INCOMPLETE اسکنر مورد نیاز نمی تواند PASS ایجاد کند. نمایه استثناهای خارجی خود را ثبت میکند و جایگزین پوشش میزبان، ماتریسهای آزمایش، بسته یا شواهد استقرار نمیشود. فهرست نثر زیر یک مرجع است، نه دلیلی بر اینکه یک دروازه واقعاً اجرا شده است.

اسکریپت ها زیر `scripts/check/` (دروازه های خط مشی) و `scripts/quality/` (موتور ضامن دار) زندگی می کنند. منبع CI حقیقت `.github/workflows/ci.yml` است.

### انتشار سریع PR (`quality.yml`)

`.github/workflows/quality.yml` مکمل CI در main/release PRs است، به `main` فشار میآورد، گروهها را اعزام و ادغام میکند. PRs از چک های سریع فیلتر شده با مسیر استفاده می کند. ساخت تکراری غیرفعال شده برای همیشه حذف شد. چک های build/package/boot واقعی در CI باقی می مانند. مجموعه واحد و ویتست فقط در CI (`Unit Tests (N/16)` و `Vitest`) اجرا می شود.

| شغل                                              | دامنه                                                                                                             | مسدود کردن         |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs و docs-all                                                                           | بله                |
| `Fast Quality Gates`                             | کد PRs; چک های ثابت بدون اجرای کار ci.yml، جغجغه با کد جدید، جغجغه TS7، تست های فراموش شده خواهر و برادر (مشاوره) | بله                |
| `Impacted unit tests (TIA shadow)`               | کد PRs; واحد تأثیرات تغییر را به عنوان شواهدی برای #8084 (خارج از `Gate / Quality`) آزمایش می کند.                | خیر                |
| `Merge integrity (changelog + generated skills)` | غیر پیش نویس PRs; تغییرات و همگام سازی مهارت تولید شده                                                            | بله، از جمله چنگال |

#### گزارش تست های فراموش شده خواهر و برادر

`npm run check:forgotten-sibling-tests` به عنوان یک گام مشاوره ای از `Fast Quality Gates` اجرا می شود و از حل کننده واردات در پشت نقشه تست ضربه مجدد استفاده می کند. برای هر ماژول تولید تغییر یافته، زمانی که آزمون کاندید در تفاوت درخواست کشش وجود نداشته باشد، زنجیرههای `changed module/symbol -> static consumer -> candidate sibling test` قطعی را گزارش میکند. خلاصه Markdown و نتیجه JSON بهعنوان مصنوع گردش کار `forgotten-sibling-tests` برای کالیبراسیون قبل از هرگونه عرضه مسدود نگهداری میشوند.

صادرات مجدد بشکه و واردات پویا فقط تشخیص قطعنامه است. آنها هرگز یک یافته مسدود کننده ایجاد نمی کنند. استثناهای بررسی شده در `config/quality/forgotten-sibling-allowlist.json` زندگی می کنند. هر ورودی باید نام تست مصرف کننده و داوطلب را ذکر کند، دلیل خاصی را ارائه دهد، و یک مشکل GitHub یا درخواست کشش را پیوند دهد. ورودی های نادرست بسته نشدند. استثناها نمی توانند آزمون داوطلب حذف شده یا تفاوتی را که `.skip`/`.todo` اضافه می کند سرکوب کند. تضعیف ادعا و سایر پوششها متعلق به دروازه `check:test-masking` است که به طور مستقل مسدود میشود.

### شغل: `lint`

برای تغییرات کد در PRs مجاز به `main` یا `release/**` اجرا می شود. بلوک ها در صورت شکست ادغام می شوند.

| اسکریپت (`npm run ...`)           | اعتبار سنجی می کند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | مسدود کردن                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | نسخه Node.js در محدوده پشتیبانی شده است                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | بله                                       |
| `check:cycles`                    | واردات دایره ای در تمام `src/` + `open-sse/` (بر اساس AST، tsconfig `paths` حل شد). هر زمان که چرخه ای وجود داشته باشد، Bare از 1 خارج می شود (از زمان #15281 بسته شده است) و SCCs را لیست می کند. `check:cycles:ratchet` (آنچه CI اجرا میشود) وقتی تعداد از سقف `metrics.cycles` در `quality-baseline.json` — در حال حاضر 14، `direction: down` بیشتر شود بلوک میکند، بنابراین فقط میتواند سقوط کند (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | بله (زاغه دار)                            |
| `check:boundary`                  | جفت `open-sse → src` : وارد کردن فایل به فایل منحصر به فرد از موتور به برنامه (`scripts/quality/measure-boundary.mjs`؛ لیست لبه، بک لاگ اصلاح v4 core/module-split است). گزارش مشورتی بره = (همان `quality:boundary`). `check:boundary:ratchet` (آنچه CI اجرا میشود، همچنین در حلقه ضامن دار سریع دروازههای `quality.yml` ) وقتی تعداد از سقف `metrics.boundaryOpenSseToSrc` در `quality-baseline.json` — در 771 `direction: down` اندازهگیری شده بیشتر شود، بلوک میکند. `--update` فقط آن را پایین می آورد. نسبی پایه در PRs (`--base-ref`، در زیر ببینید)                                                                                                                                                                                                                                                                                                                                                             | بله (زاغه دار)                            |
| `check:route-validation:t06`      | طرحواره های Zod موجود در همه مسیرها (خط مشی سطح 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | بله                                       |
| `check:any-budget:t11`            | تعداد `@ts-expect-error // any` از بودجه تجاوز نمی کند (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | بله                                       |
| `check:provider-consistency`      | هر ارائه دهنده در `providers.ts` دارای یک ورودی منطبق در `providerRegistry.ts` است (و بالعکس، در لیست مجاز)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | بله                                       |
| `check:model-lifecycle`           | سه جدول مسیریابی که بهصورت دستی نگهداری میشوند، با عکس فوری چرخه حیات ثبتشده (#11503) سازگار هستند: `FITNESS_TABLE` (`taskFitness.ts`) هیچ شناسه بازنشستهای را که `REGISTRY` بتواند مسیریابی کند، به دست نمیآورد. هر هدف `BUILT_IN_ALIASES` در `REGISTRY` وجود دارد و در عکس فوری شناسه بازنشسته وجود ندارد. هر شناسه بازنشسته هنوز در `REGISTRY` ارسال می شود یا در `allowedRetiredInCatalog` فهرست می شود. و هیچ منبع یا هدف `DEFAULT_DEGRADATION_MAP` در آن عکس فوری بازنشسته به نظر نمی رسد. این ثابت نمی کند که یک مدل در حال حاضر توسط یک بالادست زنده ارائه می شود. — آفلاین با `config/quality/model-lifecycle.json` مقایسه میشود، با دست با `npm run quality:refresh-model-lifecycle` (شبکه؛ به CI سیمکشی نشده) تازهسازی میشود. `allowedRetiredInCatalog` یک جغجغه سوخته است: فقط یک ورودی با مشکل ردیابی اضافه کنید.                                                                                          | بله                                       |
| `check:fetch-targets`             | هر `fetch("/api/...")` در `src/` سمت مشتری به یک `route.ts` واقعی تبدیل می شود                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | بله                                       |
| `check:deps`                      | همه `npm install` -able deps در هر `package.json` موجود در مخزن به `dependency-allowlist.json` هستند. بسته های جدید بدون پین یا slopsquatted پرچم گذاری شده اند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | بله                                       |
| `audit:deps`                      | ممیزی npm هر پنج فایل قفل مستقل (روت، Electron، پلاگین OpenCode v1/v2 و ارائه دهنده). توصیههای مهم و حیاتی یک درخواست کششی را که `package.json` یا `package-lock.json` از آن ریشهها را تغییر میدهد، و هر اجرا غیر PR را مسدود میکند (نسخه شبانه Release-Green به رنگ قرمز باز میشود). سایر درخواست های کشش اخطار دریافت می کنند. استثناهای بازبینی شده در حال انقضا در `config/quality/dependency-audit-exceptions.json` (اشتراکگذاری شده با `check:vuln-ratchet`) میتوانند توصیههای فهرست شده و غیر حیاتی یک بسته فقط توسعهدهنده را پوشش دهند. "استثناهای مشاوره وابستگی" را در زیر ببینید. ممیزی های مفقود یا شکست خورده INCOMPLETE و بلوک هستند. هشها و گزارشهای قفل هر دامنه حفظ میشوند.                                                                                                                                                                                                                            | بله                                       |
| `check:lockfile`                  | یکپارچگی هر `package-lock.json` ردیابی شده (پکیجهای ریشه، Electron و OpenCode ) رجیستری — https، هشهای یکپارچگی، آدرسهایی که با نام بسته مطابقت دارند، هیچ میزبانی لغو نمیشود                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | بله                                       |
| `check:licenses`                  | لیست مجوز SPDX برای وابستگی های تولید                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | بله                                       |
| `check:tracked-artifacts`         | بدون ساخت مصنوعات / پیوندهای نمادین `node_modules` متعهد (همچنین در pre-commit هاسکی اجرا می شود؛ پیش از فشار عمدا — #6716 سبک است)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | بله                                       |
| `check:ai-attribution`            | هیچ تریلر AI/bot `Co-Authored-By` یا پاورقی نسل هوش مصنوعی در PR commits، عنوان یا بدنه — قانون سخت #16 `commit-msg` در حلقه `quality.yml` fast-gates برای PR→ `release/**` — بار رویداد را میخواند، no-op off PRs — و یک گام فقط PR در `ci.yml` PR lint → `main`; نویسندگان مشترک #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | بله (در صورت لزوم)                        |
| `check:vitest-exclusions`         | هر حذف Vitest یک مشکل ردیابی را نامگذاری می کند و در `config/quality/vitest-exclusions.json` (#13204) ظاهر می شود.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | بله                                       |
| `check:file-size`                 | فایل های منبع (`.ts`/`.tsx` در `src/`, `open-sse/`, `electron/`, `bin/`) در `cap` و فایل های تست (`*.test.ts(x)`) در `testCap` باقی می مانند . فایل های منجمد شده در `file-size-baseline.json` (`frozen` / `testFrozen`) نباید از اندازه ثبت شده خود بیشتر شوند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | بله                                       |
| `check:error-helper`              | پاسخ های خطا در executors/handlers `buildErrorBody()` / `sanitizeErrorMessage()` استفاده می کند (قانون سخت #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | بله                                       |
| `check:migration-numbering`       | نام فایل های مهاجرت: سری قدیمی `001`–`241` فریز شده و فایل های جدید `YYYYMMDDHHMMSS_<description>.sql` هستند. در مقابل پایه PR، انتقال حذف شده، تغییر نام بدون ورودی سازگاری، و خارج از نظم یا ویرایش شده که طرح نهایی آن تغییر نمی کند را رد می کند. همچنین هنگامی که commit یک فایل را تحت `src/lib/db/migrations/` مرحلهبندی میکند (فقط نامها، موارد تکراری و سری فریز شده؛ مقایسه با پایه در CI — #20578 باقی میماند) در قلاب pre-commit husky اجرا میشود.                                                                                                                                                                                                                                                                                                                                                                                                                                                          | بله                                       |
| `check:public-creds`              | بدون OAuth `client_id`/`client_secret` یا کلیدهای وب Firebase در خارج از `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | بله                                       |
| `check:db-rules`                  | بدون SQL خام خارج از ماژول های `src/lib/db/`. بدون واردات بشکه از `localDb.ts` (قوانین سخت #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | بله                                       |
| `check:known-symbols`             | مجریان ارائهدهنده، استراتژیهای مسیریابی، و مترجمهای ثبتشده در جداول ارسال آنها با فایلهای موجود در دیسک — بدون نمادهای یتیم یا اعلامنشده مطابقت دارند.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | بله                                       |
| `check:route-guard-membership`    | هر مسیری که یک فرآیند فرزند ایجاد می کند توسط `isLocalOnlyPath()` طبقه بندی می شود (قوانین سخت #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | بله                                       |
| `check:test-discovery`            | هر فایل `*.test.ts` / `*.spec.ts` در مخزن حداقل توسط یک دونده آزمایشی جمعآوری میشود `test-discovery-baseline.json`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | بله                                       |
| `check:test-tla-order`            | هیچ فایل `node:test` زیر `tests/unit` آزمایشی را ثبت نمیکند، `await` سطح بالایی را وارد میکند، سپس موارد بیشتری را ثبت میکند (#18045؛ ضامن دار: `test-tla-order-allowlist.json` فقط میتواند کوچک شود)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | بله                                       |
| `check:agent-skills-sync`         | مصنوعات مهارت های عامل تولید شده با کاتالوگ منبع خود مطابقت دارند (بدون دریفت). حالت انتشار هر مهارت را بررسی می کند. یک ویژگی PR (حالت `pr` ) فقط مهارتهایی را که متن تولید شده آنها را ویرایش میکند بررسی میکند — [فایلهای تولید شده و خطوط پایه مشتق شده را](#generated-files-and-derived-baselines-written-at-release) ببینید.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | بله (در صورت لزوم)                        |
| `check:provider-asset-provenance` | ارائه دهنده logos/assets یک ورودی منشأ ثبت شده دارد                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | بله                                       |
| `lint:json`                       | فایل های پیکربندی JSON قوانین repo lint را تجزیه و برآورده می کنند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | بله                                       |
| `typecheck:core`                  | تدوین TypeScript بدون خطا (فقط هشدارهای مشاوره ای)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | بله                                       |
| `typecheck:noimplicit:core`       | سخت `noImplicitAny` — آینده نگر; بسیاری از سایت های تماس از قبل موجود هنوز به حاشیه نویسی نیاز دارند                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | **مشاوره ای** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` با محدوده `src/app/(dashboard)/**` (#7033) — فهرست مجاز 27 فایلی انتخاب شده `typecheck:core` شامل هیچ داشبوردی TSX نمیشود، و `next build` هرگز آن را تایپ نمیکند (`next.config.mjs` `ignoreBuildErrors: true` را تنظیم میکند)، بنابراین رگرسیونهای شناسه یتیم در آنجا (#6625/#6909) برای CI نامرئی بودند. تفاوتها در برابر خط پایه شمارش per-file/per-TS-code منجمد (`config/quality/dashboard-typecheck-baseline.json`، همان الگوی اجرای قدیمی `check:known-symbols`) — فقط خطاهای NEW فراتر از شمارش خط پایه، دروازه را با شکست مواجه میکند. هنگامی که یک خطای قبلی برطرف شد، با `--update` پایین بیاورید.                                                                                                                                                                                                                                                                                                      | بله                                       |
| `check:build-typecheck`           | نوع تولید کل برنامه را بررسی کنید `tsconfig.build.json` (`src`، `open-sse`، `packages`، `bin`، `scripts`، `electron/**/*.d.ts`)، لیست مجاز 27 فایل سطح `typecheck:core` و گیت داشبورد را پوشش نمیدهد. تفاوت در مقابل `config/quality/build-typecheck-baseline.json`; یک تعداد جدید یا افزایش یافته در هر (فایل، کد) با شکست مواجه می شود، یک تعداد کمتر از شما می خواهد که جغجغه کنید. `--update` امتناع میکند در حالی که اجرا شامل یک جفت جدید یا افزایشیافته است، مگر اینکه `--force-regressions` پاس شود، و فایل تازه خاموششده را رد میکند مگر اینکه `--force-nocheck` پاس داده شود، بنابراین گسترش خط پایه برای سبز شدن و اعطای سکوت دائمی دو اقدام عمدی جداگانه هستند. `--force` برهنه مردود است. همچنین محدوده ساخت `@ts-nocheck` را در برابر `config/quality/ts-nocheck-baseline.json` اسکن میکند، زیرا فایلی که از آن استفاده میکند هیچ عیبیابی را گزارش نمیکند و در غیر این صورت برای هر گیت نامرئی خواهد بود. | بله                                       |

#### دو برنامه تایپ چک متفاوت جواب می دهند

`typecheck:core` و `check:build-typecheck` برنامه های مختلف را تحت گزینه های مختلف کامپایل می کنند و یک فایل می تواند در یکی تمیز و در دیگری پر از خطا باشد.

`tsconfig.build.json` `"strict": false` را تنظیم می کند، بنابراین `noImplicitAny` خاموش است. پیکربندی هسته یک لیست مجاز 27 فایلی با گزینههای سختگیرانهتر جمعآوری میکند و از نمودار واردات هر ورودی پیروی میکند، بنابراین فایلهایی که هرگز در برنامه ساخت ظاهر نمیشوند همچنان در آنجا بررسی میشوند.

نتیجه هنگام قضاوت در مورد تایپ شدن یک فایل مهم است:** تشخیص صفر تحت `check:build-typecheck` به معنای صفر نیست** . حذف `@ts-nocheck` از 26 فایل، 23 مورد از آنها را در برنامه ساخت تمیز نشان داد. 16 نفر از آن ها حدود 120 خطای ضمنی را در خطای دقیق نشان دادند. قبل از فراخوانی یک فایل تمیز، هر دو را بررسی کنید.

### شغل: `quality-gate`

به دنبال `lint` اجرا میشود (گزارش ESLint کار lint را میخواند)، به موازات یونیت shards و `test-coverage`: منتظر پوشش نمیماند. بلوک ها در صورت شکست ادغام می شوند.

| اسکریپت                      | اعتبار سنجی می کند                                                                                                                                               | مسدود کردن              |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | `quality-metrics.json` منتشر می کند (تعداد ESLint warning/error از گزارش lint job، پوشش OpenAPI و i18n UI ؛ گزارش پوششی در این شغل وجود ندارد)                   | بله (بالا دست ضامن دار) |
| `quality:ratchet`            | هر متریک در `quality-baseline.json` به جز `coverage.*` پسرفت نکرده است (`--allow-missing --except coverage.`؛ ESLint هشدارهای ≤ خط پایه)                         | بله                     |
| `check:duplication`          | تکرار کد (jscpd@4) در `quality-baseline.json` از خط پایه تجاوز نمی کند                                                                                           | بله                     |
| `check:complexity`           | پیچیدگی سیکلوماتیک در سطح فایل از سقف تجاوز نمی کند (core ESLint `complexity` + `max-lines-per-function`)                                                        | بله                     |
| `check:cognitive-complexity` | پیچیدگی شناختی جغجغه (`eslint-plugin-sonarjs`) — جداگانه ESLint pass; CI هر دو را به عنوان یک مرحله `check:complexity-ratchets` ادغام شده اجرا می کند            | بله                     |
| `check:dead-code`            | صادرات / فایل های استفاده نشده ضامن دار (knip) در مقابل خط پایه پسرفت نمی کند                                                                                    | بله                     |
| `check:compression-budget`   | بودجه معیار تراکم — به ازای هر موتور، طبقات پس انداز نباید پسرفت کنند                                                                                            | بله                     |
| `check:type-coverage`        | جغجغه تایپ درصد (`type-coverage`) پسرفت نمی کند. تا حد زیادی `typecheck:noimplicit:core` را در بر می گیرد                                                        | بله                     |
| `check:codeql-ratchet`       | تعداد هشدارهای باز CodeQL پسرفت نمی کند (خوانش از طریق `gh api`؛ رد شدن برازنده بدون نشانه) آهنگ تازه سازی — و ماشه دستی: به "CodeQL ratchet" در زیر مراجعه کنید | بله                     |
| `check:type-scale-ratchet`   | مقیاس نوع کیت: اندازههای زیر 12 پیکسل و `font-bold` در `src/` فقط پایین میآیند (`typeScaleSubFloorSizes`، `typeScaleFontBold`). همچنین در قلاب pre-commit        | بله                     |

#### جغجغه پوشش در `test-coverage` اجرا می شود

معیارهای `coverage.*` `quality-baseline.json` در `quality-gate` قضاوت نمی شوند. کار `test-coverage` ("پوشش") خودش آنها را قضاوت می کند، درست بعد از مرحله ای که گزارش ادغام شده را می سازد (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` معیارهایی را که نام آنها با پیشوند شروع می شود، نگه می دارد، `--except <prefix>` هر متریک دیگری (`scripts/quality/lib/metric-filter.mjs`) را نگه می دارد. با `--only coverage.` گردآورنده خلاصه پوشش را میخواند و هیچ چیز دیگری: بدون ESLint walk و بدون پرز مصنوعی، بنابراین `test-coverage` به `lint` بستگی ندارد.
- اجرا در `test-coverage` سخت است: `--allow-missing` ندارد، بنابراین یک متریک `coverage.*` از خط مبنا که گزارش انجام نمیدهد کار را با شکست مواجه میکند. فیلتری که متریک خط پایه را انتخاب نمی کند (یک اشتباه تایپی در پیشوند) به جای عبور از معیارهای صفر، از 2 خارج می شود.
- هر متریک خط مبنا دقیقاً با یکی از دو شغل مورد قضاوت قرار می گیرد. `tests/unit/build/quality-ratchet-coverage-split.test.mjs` خط مبنا و `ci.yml` را میخواند و وقتی دو برش با هم همپوشانی دارند یا یک متریک را کنار میگذارند شکست میخورد.

چرا تقسیم: `quality-gate` فقط برای خواندن خلاصه پوشش منتظر `test-coverage` بود، که کل کار را در انتهای مسیر بحرانی CI قرار میداد و `--allow-missing` آن گزارش پوشش غایب را به یک جغجغه پوشش نادیدهگرفته تبدیل میکرد. جغجغه های قطعی اکنون هر اتفاقی را که برای قطعات واحد یا کار پوشش می افتد اجرا می کنند. یک رگرسیون پوشش در کار `test-coverage` با شکست مواجه میشود («پوشش» را علامت بزنید)، دیگر «ضبض کیفی» نیست.

#### پوشش واحد: در هر قطعه ادغام شده است

هر قطعه `test-unit` پوشش خام V8 خود را تا می کند و `test-coverage` 16 نتیجه را در گزارشی که تصمیم می گیرد تا می کند. در هر رویداد (یک درخواست کشش، یک فشار، یک نامزد omni-queue، `merge_group`، یک ارسال):

- هر خرده مجموعه را با پوشش خام V8 اجرا میکند، آن را مهر و موم میکند (`prepare-v8-coverage.mjs pack`)، مصنوع مهر و موم شده را در یک مجموعه جزئی تا میکند (`prepare-v8-coverage.mjs merge-shard`، با پذیرش، تأیید و استفاده از `prepare` ) و آن را بهعنوان `coverage-partial-<attempt>-<shard>` آپلود میکند. جزئی مانیفست خام مهر و موم شده را حمل می کند که از آن تا شده است (`pack-manifest.json`، بایت برای بایت). یک خرده سبز هیچ چیز دیگری را آپلود نمی کند. یک قطعه قرمز همچنان فایل های خام خود را به صورت `failed-unit-coverage-<attempt>-<shard>` آپلود می کند.
- `test-coverage` تولیدکننده هر خرده را با `select-v8-coverage.mjs <receipt> 16 partial` انتخاب میکند (آخرین تلاش قطعه، موفقیتآمیز، با مراحل بستهبندی، ادغام و آپلود آن انجام شده است: قانونی که مصنوعات خام از آن پیروی میکنند، تحت خطمشی دریافت `v8-shard-partial-provenance-v1` خود)، آن 16 قسمت جزئی را با شناسه مصنوع دانلود میکند، آنها را تا میکند (`prepare-v8-coverage.mjs combine`) و گزارش پوششی را با گزارش c8 رندر میکند.

با شکست مواجه می شود. `combine` کار را قبل از اجرای c8 متوقف میکند، زمانی که جزئی وجود نداشته باشد، تلاش دیگری باشد، اجرا شده یا نامزد باشد، تغییر یافته باشد (هش بستهبندی شده یا خام آن)، مصنوع خام تحت نام یک جزئی است، چیزی نیست که رسید انتخاب کرده باشد، تحت ریشه پرداخت دیگری نسبت به بقیه ادغام شده باشد، یا ورودیهای خام را غیر از بایتها یا مانیفستهای نامزد نشان دهد. `prepare` و `merge-shard` بخشی از نام مصنوع خام را رد میکنند و هر قطعه مورد انتظار باید پوشش ابزاری داشته باشد. چک در برابر مانیفست مهر و موم شده، اعلامی است: ثابت می کند که جزئی و مانیفست که حمل می کند، توافق دارند، نه اینکه جزئی از آن پرونده های خام تا شده است، بنابراین یک جزئی جعلی و دوباره مهر و موم شده با مانیفست منطبق می گذرد، همانطور که یک مصنوع خام جعلی قبلا گذشت. `tests/unit/build/v8-shard-partials.test.mjs` و `tests/unit/build/v8-partial-selection.test.mjs` pin refusals; `tests/unit/build/ci-coverage-per-shard.test.mjs` گردش کار را پین می کند و مراحل آن را از انتها به انتها اجرا می کند.

اندازهگیری شده بر روی دوهای واقعی (46251359087 و 46277472990): وزن جزئی 25-29 MB است که در آن مصنوع خام خرده 2.6-2.8 GB وزن دارد. یک قطعه 40 تا 70 ثانیه بیشتر کار می کند: `merge-shard` 55 تا 90 ثانیه طول می کشد و آپلود خامی که جایگزین می شود 15 تا 26 ثانیه طول می کشد. کندترین قطعه اندازهگیری شده با ادغام داخل 27.8 دقیقه، حدود 7 زیر حد `test-unit` 35 (در هر رویداد) طول کشید. مرحله ادغام دو سقف دارد، بنابراین یک ادغام آویزان در مرحله شکست میخورد و قطعه هنوز فایلهای خام خود را حفظ میکند: فرمان زیر `timeout --kill-after=30s 300` در داخل پوسته کار اجرا میشود و `timeout-minutes` 6 دقیقهای مرحله بهعنوان پشتیبان عامل دونده باقی میماند. زمانی که قطعه 3 از نامزد b156 آویزان شد، سقف نماینده به تنهایی شلیک نشد (شغل 142010779551، 30 دقیقه بعد در حد مجاز لغو شد). پشته آن 2048 MB در هر ایزوله V8 است: نخ اصلی و حداکثر 4 رشته تأیید در داخل 16 GB دونده باقی میمانند، جایی که 8192 MB هر کدام اجازه 40 GB را میدهند. زمان به `test-coverage` برمیگردد: دیگر مصنوعات خام را دانلود نمیکند (126-259 ثانیه؛ 211 MB جزئی به جای 21.8 GB)، دیگر دیسک رانده را اول آزاد نمیکند (52 تا 147 ثانیه؛ یک رانر میزبان قبل از اجرای آن مرحله، 87 GB رایگان داشت، + را گزارش میکند، و دیگر + را اجرا نمیکند). 711–764 ثانیه بگیرید. `combine` 26-29 ثانیه طول کشید.

**یک تغییر در اعداد.** فولد هر تکه با تای کامل هر ورودی خام در تعداد اجرا در هر آفست هر تابع (87079 توابع در مقایسه با آن اجرا، هیچ کدام با تعداد متفاوتی وجود نداشت) و غیره دستورات، خطوط و توابع که یکسان بودند، مطابقت دارد. در مورد نحوه تودرتو شدن محدودههای مجاور توافقی ندارد: کتابخانه ادغام به محدودههای مجاور با تعداد مساوی در هر مرحله میپیوندد، بنابراین تودرتو به ترتیبی که نمونهها به هم میرسند بستگی دارد، و c8 یک شاخه را در هر محدوده شمارش میکند. در آن اجرا، تا زدن هر خرده 1360 شاخه بیشتر و 1359 شاخه بیشتر در مجموع داشت: 84.86٪ به 84.93٪ تبدیل شد (+ 0.07 امتیاز). این یک تغییر روش است، نه نویز: مرتب کردن مجدد همان ورودیهای فولد کامل، تعداد شاخههای آن را حداکثر تا 5 در 10838 در نمونهای از 159 فایل خام تغییر داد. جغجغه پوشش به دلیل آن حرکت نمی کند: `coverage.branches` (خط پایه 65.08، جهت بالا) فقط در یک افت از کار می افتد، و `--require-tighten` توصیه ای است در حالی که `_policy.requireTighten` `false` است (فاز سرعت). خط مبنا با انتشار مجدد اندازه گیری می شود، نه با این تغییر.

**نحوه تصمیم گیری سوئیچ** تا زمانی که سوئیچ، ادغام هر خرده در سایه درخواستهای کشش، در کنار فولد کامل اجرا شد و `scripts/ci/compare-v8-coverage-shadow.mjs` این دو را مقایسه کرد (مصنوع `coverage-shadow-compare`، 14 روز حفظ شد). `acceptable` آن همچنین مستلزم آن است که مجموع شاخه ها در نویز سفارش اندازه گیری شده (0.05٪ از مرجع) باقی بمانند، که تفاوت تودرتو در بالا با ساخت بیشتر از آن است، بنابراین معیار سوئیچ `equivalent` است: ورودی ها، اسکریپت ها، توابع و نقشه های منبع یکسان، تعداد یکسان در هر افست، و عبارات، خطوط و توابع یکسان. تا کردن کامل (`prepare`، که `select-v8-coverage.mjs` هنوز هم در صورتی که نامی از آن نام برده نمیشود استفاده میشود) و مقایسه برای استفاده محلی باقی میماند: همان مصنوعات خام مهر و موم شده را از هر دو طرف تا کنید و مقایسه کنید.

**حد شناخته شده** یک جزئی هیچ مدرکی برای تبدیل ندارد، بنابراین `combine` نمی تواند طرح بندی یک خرده از یک منبع را بر روی منبع دیگر نشان دهد: از ادغام جزئی در ریشه های پرداخت مختلف در جلو خودداری می کند (`partial-checkout-roots-differ`). دوندگان میزبانی شده در یک مسیر بررسی میکنند، بنابراین خردههای آن هرگز با هم فرق نمیکنند. متغیر مخزن که تکه های آزمایشی درخواست کشش را به اسلات های خود میزبانی می فرستد (از 28-10-2026 خاموش است) آنها را در مسیرهای مختلف اجرا می کند: روشن است، کار پوشش هر درخواست کششی با آن امتناع شکست می خورد تا زمانی که جزئی آن شواهد را داشته باشند (`docs/ops/RUNNER_BOX.md`).

یک مورد برای تغییر تعداد اجراها شناخته شده است: یک نمونه در سطح تابع (بدون جزئیات بلوک) که دارای یک شمارش است. V8 عملکردها را بدون جزئیات بلوک تنها زمانی گزارش میکند که هرگز اجرا نشدند، و هیچ کدام با تعداد در 171 هزار نمونه تابع واقعی ظاهر نشدند. ادغام افزایشی تعداد دو نمونه اول را حفظ می کند، بنابراین نتیجه بستگی به این دارد که کدام نمونه ابتدا با هم ملاقات می کند.

### شغل: `quality-extended`

کار مختلط، بدون `continue-on-error` در سطح شغل: مرحلهای که از `--ratchet` عبور میکند، در یک رگرسیون اندازهگیری شده در مقابل `quality-baseline.json` کار را با شکست مواجه میکند. فقط `check:circular-deps` و مرحله نصب اسکنر مشاوره ای هستند ( `continue-on-error: true` سطح گام). نصب اسکنرهای خارجی از طریق `gh release download`. هنگامی که gitleaks وجود ندارد `check:secrets` خود پرش میشود (خروج 0)، در حالی که `check:vuln-ratchet`، `check:workflows` و `check:openapi-breaking` زمانی که اندازهگیری آنها وجود ندارد بسته میشوند.

| اسکریپت                  | اعتبار سنجی می کند                                                                                                                                                                                                 | مسدود کردن                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `check:circular-deps`    | بدون وابستگی دایره ای (dpdm)                                                                                                                                                                                       | **مشاوره ای**                               |
| `check:bundle-size`      | اندازه بسته نرم افزاری از کلاهک تجاوز نمی کند. اندازه غیر قابل اندازه گیری نیز شکست می خورد                                                                                                                        | **مسدود کردن با --ratchet**                 |
| `check:secrets`          | اسکن مخفی (gitleaks) — در صورت عدم وجود باینری انجام می شود                                                                                                                                                        | **مسدود کردن با --ratchet**                 |
| `check:vuln-ratchet`     | آسیبپذیریهای وابستگی (osv-scanner) در صورتی که اندازهگیری نشود `--ratchet` — بهعنوان INCOMPLETE شکست نمیخورد (خروج 2)                                                                                              | **مسدود کردن با --ratchet**                 |
| `check:workflows`        | لینت گردش کار (اکشن لینت + زیزمور); اسکنرهای missing/broken، گزارشهای نامعتبر یا خط پایه جغجغهای گمشده بهعنوان INCOMPLETE ناموفق هستند. یافته های معتبر از خط مشی strict/advisory/ratchet انتخاب شده پیروی می کنند | اجرا لازم است؛ انسداد ضامن دار zizmor در CI |
| `check:openapi-breaking` | قرارداد عمومی API در برابر تعهدات رویداد پین شده (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); اندازه گیری مورد نیاز بسته نمی شود                                        | **مسدود کردن با --ratchet**                 |

#### پوشش اسکن مخفی و تاریخچه Git

`check:secrets` لیست دایرکتوری محدود (`SECRET_SCAN_DIRS`) را اسکن می کند و در یک فهرست موقت، فایل های ردیابی شده را در ریشه مخزن اسکن می کند. این لیست شامل `tests/` و `docs/` است. دایرکتوری ریشه موقت `node_modules/` و هر دایرکتوری دیگری را از مسیر خارج می کند، بنابراین دروازه در بودجه زمانی کار باقی می ماند. وقتی یکی از این مکانها از اسکن حذف میشود، یک تست رگرسیون با شکست مواجه میشود. مقادیر جعلی شناخته شده در تجهیزات آزمایشی و نمونههای مستندات به صورت جداگانه در `.gitleaks.toml` فهرست شدهاند، که هر کدام دلیل خود را دارند. یک مقدار جدید هنوز به عنوان یک یافته به حساب می آید.

تاریخچه کامل Git است** نه** اسکن شده بر اساس برنامه اسکن درخت کاری CI هر مکان ردیابی شده در بالا را پوشش میدهد و اسکن `--staged` قبل از ارتکاب، فایلهای مرحلهبندی شده هر commit را پوشش میدهد، اما هیچ یک ادعای پوشش تاریخی ندارند. یک پیادهروی مکرر در تاریخ `gitleaks git` میتواند هر حباب تاریخی را در هر دویدن دوباره اسکن کند، به خط پایه خود برای تجهیزات آزمایشی نیاز دارد که مسیرشان از زمان اجرای آنها تغییر کرده است، و با رشد تاریخ بدون محدودیت رشد میکند. که هزینه جاری برای این دروازه پذیرفته نشد. اگر در سابقه مشکوک به نشت است، `gitleaks git` به صورت محلی در محدوده آسیب دیده اجرا کنید و اعتبارنامه را بچرخانید.

### شغل: `docs-sync-strict`

برای اسناد یا تغییرات کد در PRs مجاز به `main` یا `release/**` اجرا می شود. بلوک ها در صورت شکست ادغام می شوند. کار `docs-gates` در `quality.yml` نیز `check:docs-all` برای آن تغییرات اجرا می کند.

| اسکریپت                        | اعتبار سنجی می کند                                                                                                                                   | مسدود کردن                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check:docs-all`               | متا گیت که 6 گیت فرعی زیر را به صورت متوالی اجرا می کند                                                                                              | بله                            |
| ↳ `check:docs-sync`            | سازگاری نسخه CHANGELOG و OpenAPI، آینه `llm.txt` دقیق زمانی که PR root را ویرایش میکند، و آینه کامل در حالت انتشار بررسی میشود                       | بله                            |
| ↳ `check:docs-counts`          | شمارش در نثر (تعداد ارائه دهنده، تعداد مهاجرت و غیره). دو حالت: `pr` در ویژگی PRs، `release` در جاهای دیگر — "مقادیر مشتق شده" را در زیر ببینید      | بله                            |
| ↳ `check:env-doc-sync`         | هر env var در `.env.example` در یک جدول اسناد مستند شده است و بالعکس                                                                                 | بله                            |
| ↳ `check:deprecated-versions`  | پرچمگذاری نسخههایی که صریحاً به OmniRoute نسبت داده میشوند (3.6.x و قبلتر). تاریخ ها را نادیده می گیرد.                                               | فقط با `--strict`              |
| ↳ `check:doc-links`            | پیوندهای نشانه گذاری داخلی در اسناد به فایل های واقعی (فرم `[text]`/`(path)` )                                                                       | بله                            |
| ↳ `check:fabricated-docs`      | مسیرها، env vars، دستورات CLI، نام قلاب و مسیرهای فایل ذکر شده در اسناد در پایگاه کد وجود دارند. دروازه سخت از طریق `--strict`; soft-fail بدون پرچم. | بله (از طریق `--strict` در CI) |
| `check:cli-i18n`               | کلیدهای CLI `t()` در `bin/cli/locales/en.json` (هر دو حالت) وجود دارند. برابری pt-BR / zh-CN / zh-TW با `en.json` فقط در حالت انتشار                 | بله                            |
| `check:openapi-coverage`       | مشخصات OpenAPI حداقل یک طبقه از مسیرهای واقعی را پوشش می دهد                                                                                         | بله                            |
| `check:openapi-security-tiers` | حاشیه نویسی های لایه امنیتی در `openapi.yaml` با طبقه بندی `routeGuard.ts` سازگار است                                                                | **مسدود کردن (یک جهت)**        |
| `check:openapi-routes`         | هر مسیر در `openapi.yaml` به یک `route.ts` واقعی (ضد توهم) منتهی می شود.                                                                             | بله                            |
| `check:docs-symbols`           | هر مرجع `/api/...` در `docs/**/*.md` به یک `route.ts` واقعی (ضد توهم) حل می شود.                                                                     | بله                            |
| `i18n translation drift`       | مشاوره `docs/i18n/**` mirrors vs `.i18n-state.json` — در PRs (آینه ها با موج ترجمه تازه می شوند)، سختگیرانه در فشار و شبانه                          | **مشاوره ای** روی PRs          |

#### آینه های ترجمه فایل های مشتق شده هستند (حالت PR در مقابل حالت انتشار)

موج ترجمه (`docs/i18n-*` / `chore/i18n-*`، از جمله `i18n-mirror-refresh.yml` زمانبندیشده) و انتشار تازهسازی، آینههای ترجمه شده و `.i18n-state.json` را بازنویسی میکنند. ویژگی PRs که ریشه `llm.txt` را تغییر می دهد، کپی های مکانیکی آن را نیز مرتکب می شود. دروازه های آینه ای حالت خود را از طریق `scripts/check/lib/gateMode.mjs` به این ترتیب، `--mode=pr|release`، `OMNIROUTE_GATE_MODE` و سپس رویداد Actions حل می کنند. Local به صورت پیش فرض `release` را اجرا می کند.

- `check:docs-sync` هر بررسی را در حالت انتشار اجرا می کند. حالت PR نسخههای package.json/OpenAPI، سرفصلهای CHANGELOG ریشه و اسناد جایگزین شده را بررسی میکند. شعبهای که بهعنوان نویسنده ترجمه در `config/quality/derived-paths/*.json` اعلام شده است، هر دو بررسی آینهای را به شدت انجام میدهد. PR که `llm.txt` یا نسخههای آن را ویرایش میکند، چک `llm.txt` دقیق را اجرا میکند، و PR که آینههای CHANGELOG ترجمهشده را ویرایش میکند، چک CHANGELOG دقیق را اجرا میکند. هر دو کار اسناد از والد اول commit ادغام Actions PR به عنوان پایه تفاوت استفاده می کنند. وقتی PR ریشه `llm.txt` را تغییر داد، `node scripts/i18n/sync-llm-mirrors.mjs` اجرا کنید و خروجی آن را با تغییر ریشه انجام دهید. برای PRs دیگر، بررسی سازگاری در هنگام وجود هر آینه، دریفت `llm.txt` ارثی را تحمل می کند، جداکننده `---` خود را حفظ می کند و یا بدنه ریشه یا بدنه ای را که اکثر آینه ها به اشتراک می گذارند، حمل می کند.
- `check:pr-derived-paths` اجازه میدهد این کپیهای مکانیکی در کنار یک تغییر `llm.txt` ریشه زمانی که کپیهای متعهد با خروجی دستگاه کپی از نسخههای پایه، از جمله هدرهای محلی آنها مطابقت داشته باشند، میدهد. سایر ترجمه ها از قوانین مشتق شده-خانواده موجود پیروی می کنند.
- قلاب pre-commit `check-docs-sync.mjs --mode=pr` را اجرا میکند زیرا یک اجرای محلی ساده به طور پیشفرض حالت آزادسازی را دارد، که در آن یک آینه قدیمی که از پایه به ارث رسیده است، هر commit بعدی را تا زمانی که موج ترجمه اجرا شود مسدود میکند. همین قاعده برای هر گیت آگاه از حالتی که توسط یک هوک هاسکی اجرا میشود، اعمال میشود، در حالی که قلاب `--mode=pr` عبور میکند و اجرای حالت آزاد، حکم دقیقی را ارائه میدهد.
- آزمایشهای واحد محتوای آینهای (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`، `resilience-pre-dispatch-docs-mirrors`، `cli-env-quality-docs-mirrors`، `docs/*-locales`) حالت انتشار — هر محلی را تأیید میکند. حالت PR فقط آینههایی را تأیید میکند که با منبع انگلیسی مطابق `.i18n-state.json` (هش کل فایل، یا هش بخش ضبطشده قسمت پینهای آزمایشی) جاری هستند و از آینههای قدیمی با دلیل میگذرد. بررسی منشأ `target_hash` برای هر محلی در هر دو حالت اجرا می شود. تازه بودن به ازای `##` به اضافه یک بخش فضایی، واحد `run-translation.mjs` هش است. یک بخش طولانی (موجودی گیت این فایل تقریباً نیمی از آن است) به این معنی است که هر ویرایشی در آن آینه ها را کهنه می کند و ادعاهای حالت PR آنها تا موج بعدی رد می شود. لنگری که منبع انگلیسی دیگر حاوی آن نیست، به مقایسه کل فایل بازمی گردد.
- مشاوره `i18n translation drift` — در مورد PRs، سختگیرانه در فشار، شبانه و برش رهاسازی، بنابراین یک آینه کهنه نمی تواند در یک رهاسازی ارسال شود.

`scripts/i18n/sync-llm-mirrors.mjs` (همچنین به عنوان `syncLlmMirrors()` صادر می شود، با `--dry-run`) آینه های `llm.txt` را در PR بازنویسی می کند که منبع آنها را تغییر می دهد. تازه سازی انتشار، موج ترجمه و `i18n-mirror-refresh.yml` زمان بندی شده نیز آن را اجرا می کنند. بهروزرسانی برنامهریزیشده دریفت ارثی را با اجرای خشک شناسایی میکند و کپیها را قبل از `check:docs-all` همگامسازی میکند.

دوازده README SVGs تحت `docs/diagrams/` تولید می شوند (`scripts/docs/gen-readme-<name>.mjs`؛ `npm run docs:readme-diagrams` همه آنها را بازسازی می کند). هر کدام یک تست واحد مقایسه بایت (`tests/unit/docs/readme-*-svg.test.ts`، job `test-unit`) دارند که وقتی فایل متعهد در حالت انتشار بیات است، با شکست مواجه میشود. در یک PR، `check:generated-artifacts` درباره SVG ویرایشهای PR را قضاوت میکند و دریفت پایه به تازهسازی انتشار واگذار میشود (به [فایلهای تولید شده و خطوط پایه مشتق شده](#generated-files-and-derived-baselines-written-at-release) مراجعه کنید) — و `check:docs-counts` اعداد متعارف را از گرههای `<text>` خود — میخواند، به همین دلیل است که مرحله ترسیم، هر رشته مشخص شده در فایل `<text>` را بهصورت visvis نگه میدارد. چک اعداد متعارف SVG فایل های فهرست شده در `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) را می خواند: `docs/diagrams/readme-hero.svg`، `free-tier-budget.svg`، `promise-pillars.svg`، `comparison-table.svg`، `cli-terminal.svg`، `tier-cascade.svg`، به علاوه `public/images/tier-flow-dark.svg` و `tier-flow-light.svg`. ادعاهای رایگان برای همیشه، کاتالوگ ورودی، استخر تکرارشونده و فاکتورهای امتیازدهی نیز `promise-pillars.svg`، `free-tier-budget.svg` و `strategies-grid.svg` را میخوانند. شمارشهایی که این ژنراتورها ترسیم میکنند (کل ارائهدهنده، ابزارهای MCP، استراتژیهای مسیریابی، ارائهدهندههای رایگان برای همیشه، ...) از تصاویر واقعی `docs/reference/derived-facts.json` تا `scripts/docs/readmeFacts.mjs` میآیند، نه از لفظها، بنابراین بازسازی یک نمودار در هر شاخه، فایل متعهد را بازتولید میکند. `free-tier-budget.svg` ردیفهای خود را از همان عکس فوری ترسیم میکند (`code.freeTierBudget`، خلاصه کاتالوگ ثبتهای کاوشگر حقایق)، بنابراین تغییر به `FREE_MODEL_BUDGETS` به جای اینکه CI قرمز شود، در رفرش بعدی به کارت میرسد.

### مقادیر مشتق شده: حالت های دروازه `pr` و `release`

یک ویژگی PR هرگز مقداری را نمی نویسد که به وضعیت پایگاه آن بستگی دارد: ارائه دهنده، مهاجرت، MCP-ابزار و شمارش استراتژی، اعداد README SVG، عکس فوری حقایق. یک مرحله همه آنها را مجدداً محاسبه می کند، `npm run release:refresh-derived`، که توسط انتشار و توسط شبانه مشتق شده-رفرش PR اجرا می شوند. بنابراین** بین نسخه ها پایه پشت کد زنده با طراحی قرار دارد** و یک دروازه یا آزمایشی که درخت را با کد زنده مقایسه میکند، پس از افزودن یک ارائهدهنده توسط خواهر و برادر، روی هر PR قرمز میشود. بنابراین دروازههایی که مقادیر مشتق شده را قضاوت میکنند در یکی از دو حالت اجرا میشوند که با `scripts/check/lib/gateMode.mjs` حل میشوند (برنده بازی اول):

1. `--mode=pr|release` در خط فرمان؛
2. متغیر محیط `OMNIROUTE_GATE_MODE` (`pr` یا `release`)؛
3. خودکار، از رویداد GitHub Actions: `pull_request` که سر آن `release/v*`، `merge_group` یا فشار به `omni-queue/**` → `pr` نیست. هر چیز دیگری (فشار، برنامه، اعزام، انتشار PR `release/v* → main`، هر اجرا محلی) → `release`.

کدام `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) در هر حالت شکست میخورد:

| حالت      | شکست می خورد                                                                                                                                                                                                                                                                                                                                                                                       | به حقایق زنده نیاز دارد |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `release` | هر چک، برابری دقیق در برابر حقایق جمعآوریشده از درخت (رفتاری که دروازه همیشه داشت): تعداد قدیمی، نسخه، طبقه پوشش یا عدد SVG یک رانش STRICT است.                                                                                                                                                                                                                                                    | بله                     |
| `pr`      | تنها کاری که این تغییر انجام داد، با همان استخراجکنندههای ادعا، با پایه PR تفاوت داشت: (1) یک مقدار مدیریتشده که در پایه آن چک و فایل وجود نداشت ("PR یک عدد مدیریتشده را ویرایش کرد — خط را به متن اصلی بازگرداند"). (2) ادعای الزامی که پایه حمل کرده و سر گم شده است. متغیرهای محتوایی که نیازی به واقعیت ندارند مانند حالت انتشار اجرا می شوند. چکهای فقط آزاد فهرست شده و نادیده گرفته میشوند | خیر                     |

فایل های عامل دستورالعمل حمل می شوند** نه** اصلاً شمارش مشتق شده: `AGENTS.md`، `llm.txt` (و نسخههای `docs/i18n/*/llm.txt` آن)، bs `AGENTS.md` fork، `open-sse/services/AGENTS.md`، `src/shared/constants/agentSkills.ts`، `skills/README.md` و هر `skills/*/SKILL.md` به منبع (مثلا `ROUTING_STRATEGY_VALUES` در `src/shared/constants/routingStrategies.ts`) و در عوض به `npm run facts` اشاره میکنند. ثابت "بدون تعداد مشتق شده (فایل دستورالعمل ...)" در هر دو حالت شمارش نمی شود (ارائه دهندگان، مهاجرت ها، ابزارها و دامنه های MCP، استراتژی های مسیریابی، فاکتورهای امتیازدهی، بسته های حالت) در هر دو حالت، بنابراین بازخوانی انتشار هرگز نیازی به بازنویسی یک فایل دستورالعمل ندارد.

در حالت `pr` شاخه های نویسنده ممکن است مقادیر مدیریت شده را ویرایش کنند: `chore/derived-*` (بازسازی شبانه PR)، `release/v*`، و امواج ترجمه `docs/i18n-*` و `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). دستههای صف (`merge_group`، پیشنویسهای Mergify، `omni-queue/**`) دوباره مورد قضاوت قرار نمیگیرند: آنها PRs دروازهای را که قبلاً یک به یک قضاوت شده است، جمع میکنند.

کدهای خروج: `0` clean · `1` STRICT drift (یا دریفت نرم با `--strict`) یا نقض ارزش مدیریت شده · زیرساخت `2` — حقایق کد جمعآوری نشد (کاوشگر tsx ناموفق یا به پایان رسید؛ مهلت زمانی `OMNIROUTE_FACTS_TIMEOUT_MS` است، پیشفرض 600000 میلیثانیه است) یا، در CI نمیتوان بر اساس PR، آن را حل کرد. خروجی 2 هرگز یک واگرایی مستندات نیست: کار را دوباره اجرا کنید یا محیط را اصلاح کنید.

جایی که هر حالت اجرا می شود:

| کجا                                                                                                     | حالت                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ویژگی PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Docs accuracy"                          | `pr` (اتوماتیک)؛ کار از پایه به عنوان `BASE_SHA` عبور می کند و با `fetch-depth: 2` بررسی می شود                                                                                                              |
| `merge_group`، نامزدهای `omni-queue/**`، لیست دروازه کامل قطار ادغام                                    | `pr`                                                                                                                                                                                                         |
| PR (`release/v* → main`)، فشارها، اجراهای برنامه ریزی شده و دستی را آزاد کنید                           | `release`                                                                                                                                                                                                    |
| انتشار-سبز (`scripts/quality/validate-release-green.mjs`)                                               | آیتم های HARD با `OMNIROUTE_GATE_MODE=pr` اجرا می شوند ("آیا پایه شکست؟"); مورد DRIFT `derived-refresh` `npm run release:refresh-derived -- --check` را اجرا میکند (نمای دقیق، هرگز پایه قرمز را باز نمیکند) |
| انتشار (فازهای `/generate-release` 0a و 1؛ سیمکشی مهارت تغییر جداگانهای است که توسط مالک تأیید شده است) | `npm run release:refresh-derived` فایل های مشتق شده را می نویسد. چک های خود PR را آزاد کنید سپس در حالت `release` اجرا کنید                                                                                  |
| `nightly-derived-refresh.yml` (روزانه، بالاترین `release/vX.Y.Z`، حذف شده در زمان انتشار-انجماد)        | `npm run release:refresh-derived -- --profile=nightly`; در یک تفاوت، ONE PR از `chore/derived-refresh` باز نگه میدارد. هرگز ادغام نمی شود                                                                    |

دستورات پشت آن:

- `npm run facts` هر عدد مشتق شده را به صورت JSON (`scripts/release/facts.mjs`) چاپ می کند. `--key=code.mcpTools` یک مقدار را چاپ می کند، `--snapshot` عکس فوری متعهد را به جای درخت زنده می خواند. هنگامی که حقایق جمع آوری نمی شوند، از 2 خارج شوید.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recomputes the derived files in one pass, in this order (step ids for `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (the snapshot), `docker-pulls`, `numbers` (the counts gate's rewrite plan applied to the docs, then carried to their `docs/i18n/` mirrors), `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (skipped until the tree ships `syncE2eTimings`), `ui-keys` (prunes keys `en.json` dropped and, with `--rewritten-since=<ref>` — default `origin/main` — re-queues English values rewritten since the last release; the values are translated in the same run by the backend configured in the environment or in `.env` (`OMNIROUTE_TRANSLATION_*`, only those keys are read) or by the Google engine. Without a backend it never writes `__MISSING__` markers: the release profile fails, the nightly skips the keys, and `--allow-untranslated` writes them on purpose), `llm-mirrors` and `verify-generated` (after a write, `check:generated-artifacts` and `check:agent-skills-sync` in release mode must pass; skipped in `--check` and when `--only` leaves it out; a failure is exit 2). The `changelog` step is opt-in (`--with-changelog`, release profile only). `--profile=nightly` never touches a version claim. With `-- --check` it writes nothing and exits 1 when any file would change or a managed value needs a manual edit (listing both); exit 2 on an infrastructure failure. `--json` prints the result as JSON. The `docker-pulls` step sums the pull counts of `diegosouzapw/omniroute` and `cheaperinference/omniroute` on Docker Hub and writes the formatted badge to `docs/badges/docker-pulls.json`. The step is skipped in `--check`, and the refresh continues with any existing badge file intact if a Docker Hub request fails.
- `docs/reference/derived-facts.json` عکس فوری از حقایق است که آخرین رفرش استفاده شده است. فقط رفرش مینویسه ژنراتورهای README SVG آن را میخوانند و آزمایشهای واحد PR-time اسناد متعهد و فایلهای تولید شده با آن — هرگز با کد زنده مقایسه نمیکنند. تنها مقایسه زنده مجموعه این است که "بازسازی انتشار چرخه را می بندد" در `tests/unit/check-docs-counts-sync.test.ts`: با حقایق زنده، طرح بازنویسی تازه سازی که در حافظه اعمال می شود هیچ تغییری در STRICT باقی نمی گذارد و آن را گزارش نمی کند، و برنامه ریزی مجدد چیزی را تغییر نمی دهد.

برای بازتولید محلی (یک اجرای محلی به صورت پیش فرض `release` است):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

بدون یک پایه قابل حل (بدون `BASE_SHA`/`BASE_REF`، بدون `origin/release/v<version>` محلی) یک اجرای `pr` محلی یک اخطار چاپ میکند و بهجای شکست، تفاوت را رد میکند.

### شغل: `i18n-ui-coverage`

| اسکریپت                          | اعتبار سنجی می کند                                                                                                                                                    | مسدود کردن            |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `check-ui-keys-coverage` (داخلی) | پوشش کلید UI i18n ≥ 65٪ است                                                                                                                                           | بله (هر دو حالت)      |
| `check:ui-icu`                   | هر پیام از هر کاتالوگ UI با `IntlMessageFormat` جمع آوری می شود                                                                                                       | بله (هر دو حالت)      |
| `check-ui-value-drift` (داخلی)   | یک انگلیسی بازنویسی شده** ارزش** ترجمه ای کهنه باقی نمی گذارد                                                                                                         | بله (فقط حالت انتشار) |
| `check-new-key-coverage` (داخلی) | الف** جدید** کلید انگلیسی در هر محلی ترجمه می شود — یک نشانگر `__MISSING__:` رد می شود                                                                                | بله (فقط حالت انتشار) |
| `check-key-completeness` (داخلی) | هر فهرست UI (و با `--catalog=cli`، هر کاتالوگ CLI ) دقیقاً مجموعه کلید `en.json` خود را دارد. در حالت `pr`، هر کاتالوگ PR در برابر خودش در پایه ادغام تغییر کرد        | بله (هر دو حالت)      |
| `check-translation-ratio`        | نسبت ترجمه واقعی به ازای هر منطقه (یکسان به انگلیسی / جای جای / برگهای خارج از فهرست مجاز) نباید از `config/quality/i18n-translation-baseline.json` + slack تجاوز کند | بله (فقط حالت انتشار) |

`fetch-depth: 0` — نیاز دارد که دروازه ارزش رانش `en.json` را با پایه ادغام متفاوت می کند.

**دو حالت (از 13-11-2026).** یک ویژگی PR کلیدها را در `en.json` (و `bin/cli/locales/en.json`) اضافه یا بازنویسی میکند و هیچ محلی دیگر را لمس نمیکند. `check:pr-derived-paths` (شغل `pr-test-policy`، خانواده `config/quality/derived-paths/translation.json`) یک ویژگی PR که انجام میدهد با شکست مواجه میشود. سایر زبانها یک بار در هر نسخه توسط `release:refresh-derived` تکمیل میشوند، که `syncUiKeys()` را به `scripts/i18n/sync-ui-keys.mjs` میخواند (کلیدهای گمشده را اضافه کنید، کلیدهای حذف شده را هرس کنید، ترجمههای انگلیسی بازنویسی شده را با `rewrittenSinceRef` علامتگذاری کنید، ترجمه کنید)، یا با موج ترجمه. گیتها حالت را از `scripts/check/lib/gateMode.mjs` میخوانند: در حالت `pr` (ویژگی PRs، `merge_group`، `omni-queue/**`) گیتهای حالت انتشار در بالای `SKIP reason=pr-mode` چاپ میشوند و 0 خارج میشوند. در حالت `release` (انتشار PR، فشار به `main`، `workflow_dispatch`، اجراهای محلی) مانند قبل سختگیر هستند، و در انتشار PR افراد آگاه از تفاوت `BASE_REF=origin/main` دریافت میکنند، بنابراین هر کلیدی را که چرخه اضافه یا بازنویسی شده قضاوت میکنند. پیش نمایش حکم ویژگی-PR به صورت محلی با `--mode=pr`.

PR که همچنان کاتالوگهای محلی را در حالت `pr` تغییر میدهد (موج ترجمه، تازهسازی انتشار، اصلاح فقط ترجمه) نادیده گرفته نمیشود: `check-key-completeness` هر کاتالوگی را که تغییر داده است بر اساس همان کاتالوگ در پایه ادغام (`scripts/i18n/lib/touched-catalogs.mjs`) قضاوت میکند و روی کلیدی که کاتالوگ گم شده است، کلید `en.json` فاقد آن است، یک متن واقعی که به یک مقدار تبدیل نمیشود یا به `__MISSING__:` تبدیل میشود. placeholders/tags از یک رشته انگلیسی PR لمس نکرد. یک کاتالوگ جدید در PR باید کل مجموعه کلید `en.json` را داشته باشد. که برای کاتالوگها که PR لمس میکند، آنچه را که گیتهای نسبت و برابری CLI مشاهده میکنند، پوشش میدهد.

آزمونهای واحد برابری محلی (`cli-i18n-catalog`، `i18n-pt-br`، `i18n-vi-completeness`، `i18n-placeholder-parity`) از حالتهای مشابهی از طریق `tests/_helpers/localeParityMode.ts` پیروی میکنند: در حالت `pr` از اظهارات برابری کلید صرفنظر میکنند و به انتشار میگذارند برابری مکانبان کلیدهایی که انگلیسیشان از زمان پایه ادغام تغییر کرده است (هر کلید زمانی که کار آزمون واحد نمیتواند آن را بررسی کند، بازخوانی کند). آن کمک کننده است** فقط** حالت تحریمی-پرش مشروط: `check:test-masking` `.skip(` و `{ skip: true }` را میشمارد اما `{ skip: "<reason>" }` محاسبهشده را که برمیگرداند نمیداند، بنابراین `tests/unit/locale-parity-mode.test.ts` لیست آزمایشهایی را که مجاز به استفاده از آن هستند پین میکند — اضافه کردن یک ویرایش بازبینی شده به آن فهرست است.

#### دروازه کهنه-ترجمه `check-ui-value-drift` —

یک رگرسیون i18n را میگیرد که دروازههای دیگر از نظر ساختاری نمیتوانند ببینند: یک مقدار انگلیسی بازنویسی میشود و ترجمههای مشتقشده از انگلیسی _قبلی باقی میمانند، بنابراین کاربران غیرانگلیسی به خواندن نسخهای با اعتماد به نفس و اکنون اشتباه ادامه میدهند.

این به صورت واقعی ارسال شد. `oauthModal.googleOAuthWarning` هنگامی که کمک کننده ورود به سیستم Antigravity فرود آمد بازنویسی شد (#5203).** 39 از 43 منطقه** متنی را نگه داشت و به اپراتورها میگفت که " URL کامل را کپی کرده و آن را در زیر جایگذاری کنید" — که نمیتواند برای آن ارائهدهنده کامل شود. تا زمان #8463 بی توجه بود زیرا:

- `sync-ui-keys` فقط کلیدهایی را که هستند پر می کند** غایب** ، هرگز آنهایی که نیستند** کهنه** ;
- `check-ui-keys-coverage` کلید _presence_ را می شمارد، بنابراین یک ترجمه کهنه به عنوان پوشش داده می شود.
- `check-translation-drift` tracks the `docs/i18n/<locale>/**.md` documentation mirrors — it never reads `src/i18n/messages/*.json`. It runs in job `docs-sync-strict`: advisory on PRs, strict on push and nightly; the translation wave refreshes the mirrors, not the feature PR.

**آگاه از تفاوت، نه با پشتوانه پایه.** `en.json` در پایه ادغام با درخت کار مقایسه می کند. برای هر کلیدی که مقدار انگلیسی آن تغییر کرده است، هر محلی که هنوز ترجمه دست نخورده آن را نگه دارد، قدیمی است. این عمدا** بدهی های قبلی را مسدود می کند** — a diff نمی تواند آشکار کند که یک ترجمه قدیمی از کدام انگلیسی قدیمی آمده است، بنابراین دروازه فقط آنچه را که تغییر فعلی لمس می کند قضاوت می کند. جایگزین (خط پایه هش به ازای هر کلید) یک فایل تولید شده ~ 600 KB هزینه خواهد داشت، که 3 × بزرگترین خط پایه موجود است که در هر i18n PR ایجاد می شود.

دو راه برای ارضای آن:

1. به روز رسانی ترجمه های تحت تاثیر، یا
2. آنها را در زمان اجرا روی `__MISSING__:<new english>` — تنظیم کنید سپس انگلیسی تصحیح شده (`src/i18n/request.ts::deepMergeFallback`، #7258) و صف های کلیدی را برای ترجمه ارائه می دهد.

اگر رشته است** معنی** تغییر کرد، ترجیح داد** تغییر نام کلید** : یک کلید جدید نمی تواند ترجمه قدیمی را به ارث ببرد. این همان الگوی #8463 است که استفاده می شود.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

زمانی که کاتالوگ پایه قابل خواندن نباشد، با `SKIP reason=base-unresolved` از 0 خارج می شود (کلون کم عمق بدون بازخوانی پایه)، بازتاب `check-openapi-breaking`. فقط حالت انتشار: یک ویژگی PR انگلیسی را بازنویسی می کند و در آنجا متوقف می شود. تازه سازی انتشار، ترجمه هایی را که پشت سر گذاشته است نشان می دهد (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`، همان `findStaleTranslations`).

### شغل: `i18n`

ماتریس اعتبار سنجی کامل i18n (یک کار در هر منطقه). کل کار مشاوره ای است

| اسکریپت                         | اعتبار سنجی می کند          | مسدود کردن                                          |
| ------------------------------- | --------------------------- | --------------------------------------------------- |
| `validate_translation.py quick` | کامل بودن ترجمه در هر منطقه | **مشاوره ای** (`continue-on-error: true` در کل کار) |

### شغل: `pr-test-policy`

فقط با درخواست های کششی اجرا می شود.

| اسکریپت                | اعتبار سنجی می کند                                                                                                                     | مسدود کردن |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs که کد تولید را در `src/`، `open-sse/`، `electron/`، یا `bin/` تغییر میدهد باید شامل تستها یا بهروزرسانی باشد (Hard Rule #8)        | بله        |
| `check:test-masking`   | فایلهای آزمایشی تغییر یافته تعداد خالص ادعاها را کاهش نمیدهند یا توتولوژیهای `assert.ok(true)` را اضافه نمیکنند                        | بله        |
| `check:pr-evidence`    | بدن PR شواهد test/VPS را برای تغییر ذکر میکند (قاعده سخت #18 با برداشتن PR نثر — شکننده مکانیزه مکانیزه میکند، به Backlog مراجعه کنید) | بله        |

### شغل: `test-vitest`

دنبال `build` می دود . بلوک ها در صورت شکست ادغام می شوند.

| سوئیت            | اعتبار سنجی می کند                      | مسدود کردن                                                                                                               |
| ---------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | سرور MCP، autoCombo، کش — vitest runner | بله                                                                                                                      |
| `test:vitest:ui` | کامپوننت UI رانر — vitest را تست می کند | **مسدود کردن** خرابی های از قبل موجود — به صراحت در `vitest.config.ts` مستثنی شده اند. شکست های جدید کار را شکست می دهند |

### شغل: `test-doc-pinned`

بدون کدی که اسناد یا کاتالوگ پیام (`code != 'true'` و `docs == 'true'` یا `i18n == 'true'`) را تغییر میدهد، روی یک درخواست کشش اجرا میشود. بلوک ها در صورت شکست ادغام می شوند (شرایط پذیرش `pr-without-code`، که `if` کار را منعکس می کند).

چنین PR کارهای واحد، Vitest و ادغام را نادیده می گیرد، اما برخی از تست ها یک سند یا یک کاتالوگ را به عنوان یک فایل می خوانند (`AGENTS.md`، `docs/ops/OMNI_QUEUE.md`، `docs/openapi.yaml`، `src/i18n/messages/en.json`). تا 28/11/2026 آنها فقط در دسته omni-queue اجرا می شدند، جایی که یک Docs PR که یکی را شکست، کل دسته را قرمز کرد.

| اسکریپت                                       | انجام می دهد                                                                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | فایلهای آزمایشی ردیابیشده را فهرست میکند که نام یک سند یا کاتالوگ تغییر یافته یا فهرستی را که حاوی آن است، میآورد                                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | آن لیست را با دستورات `test:unit:ci:shard`، `test:integration:ci`، `test:vitest` و `test:vitest:ui` اجرا می کند، از `package.json` خوانده می شود. |

فایل های تغییر یافته از commit ادغام درخواست pull خوانده می شوند، والد اول در برابر ادغام (`git diff --name-only --no-renames HEAD^1 HEAD`): آنچه PR در بالای نوک پایه تغییر می کند، با هر دو مسیر تغییر نام. شغل هیچ رویدادی را SHA نام نمیگذارد و چیزی واکشی نمیکند، و اگر تسویهحساب یک ادغام دو والد نباشد، با شکست مواجه میشود.

یک آزمون یک فایل را با یک مسیر تحت اللفظی، با یک import (نسبی، یا از طریق نام مستعار `@/` و `@omniroute/open-sse/` )، یا توسط یک الگو با درون یابی، که فهرست استاتیک آن شمارش می شود ( نام های `docs/i18n/${locale}/...` `docs/i18n`) نام گذاری می کند. یک سطح از کمککنندهها دنبال میشود: یک ماژول غیرآزمایشی تحت `tests/` یا `scripts/` که فایل تغییر یافته را نامگذاری میکند، هر آزمایشی را که آن را وارد میکند یا مسیر آن را نامگذاری میکند، پین میکند. انتخاب در کنار اجرای یک آزمون اشتباه می کند. فایلی که هیچ مجموعه ای از این کار جمع آوری نمی شود (مشخصات e2e، آزمایش یک بسته فرعی) در خلاصه کار فهرست شده است و اجرا نمی شود.

یک انتخاب خالی کار را قبل از نصب تمام می کند. با کد در تفاوت، کار پرش می شود: واحد، Vitest و کارهای ادغام هر آزمایش را اجرا می کنند.

چیزی که انتخاب هنوز نمی تواند ببیند، و بنابراین هنوز فقط در دسته اجرا می شود:

- سندی که از طریق دو یا چند ماژول کمکی (یک کمک کننده از یک کمک کننده) به دست می آید.
- سندی که توسط یک اسکریپت خوانده میشود، آزمایش بدون نامگذاری مسیر اسکریپت بهعنوان یک لفظ، یا توسط یک ماژول تحت `src/` یا `open-sse/` که آزمایش وارد میکند، ایجاد میشود.

### گردش کار شبانه (برنامه ریزی شده، مشاوره ای)

اینها بر اساس برنامه cron (و `workflow_dispatch`) اجرا می شوند، هرگز روی PRs. همه مشاوره ای هستند

| گردش کار               | اعتبار سنجی می کند                                                                                                                              | مسدود کردن    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | بررسی سریع تستهای دارایی با تعداد اجرای بالا + دانه تصادفی                                                                                      | **مشاوره ای** |
| `nightly-resilience`   | دروازه رشد پشته، گسل آشوب-تزریق، k6 load/soak                                                                                                   | **مشاوره ای** |
| `nightly-llm-security` | محافظ تزریق promptfoo (حالت بلوک) کاوشگرهای + garak (بدون راز ارائه دهنده حذف شد)                                                               | **مشاوره ای** |
| `nightly-schemathesis` | فازبندی قرارداد OpenAPI (طرحواره) در برابر یک OmniRoute زنده با استفاده از نقض مشخصات سطوح `docs/openapi.yaml` — / 500s کنترل نشده (Fase 8 B.4) | **مشاوره ای** |
| `nightly-mutation`     | امتیاز تست جهش استرایکر بر روی خط واحد سریع — جهش یافته های بازمانده سطح ادعاهای ضعیف                                                           | **مشاوره ای** |
| `nightly-compat`       | ماتریس سازگاری موتور گره در محدوده های پشتیبانی شده `engines.node`                                                                              | **مشاوره ای** |

Release-Green (`nightly-release-green.yml`) همچنین `check:fresh-install-natives` در جاروهای برنامه ریزی شده خود اجرا می کند، هرگز با فشار. وابستگی های اعلام شده ما را همانطور که `npm install -g omniroute` انجام می دهد، بدون lockfile یا `overrides` حل می کند و هیچ بسته ای را دانلود نمی کند. یک بسته بومی که به چندین نسخه حل می شود HARD است. یک بسته بومی جدیدتر از `package-lock.json` فقط فهرست شده است. وقتی npm حل نمی شود، مورد به صورت DRIFT، `not measured` گزارش می شود.

`tests/unit/build/package-rehearsal-contract.test.ts` `ci.yml`، `preview-artifact.yml`، Release-Green و `preflight-build.sh` را روی بستهای که `npm-publish.yml` ارسال میکند نگه میدارد: همان اسکریپتهایی که محتوای آن را به همان ترتیب تغییر میدهند و گزینههای راهاندازی یکسانی دارند. `check:pack-boot` دستورات CLI را برای بسته خود تولید می کند و سپس فایل های متعهد را بازیابی می کند.

خطوط پایه عملکرد (هپ، TTFB، زمان ساخت) ثبت می شوند، نه دروازه ای: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) را ببینید.

---

## فاز سرعت (2026-08-30 → v4.0 LTS): هر خط پایه 20٪ شل می شود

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
| مکث های شبانه `bank-ratchet-shrinks` (میزان کوچک شدن اندازه گیری شده را جمع می کند و فضای سر را باز می کند)                                                                            | `.github/workflows/nightly-release-green.yml`                                                          |

لیست های مجاز (`eslint-suppressions.json`، `test-masking-allowlist.json`، `test-discovery-baseline.json`، …) هستند** نه** بودجه و مورد توجه قرار نگرفت. گیتهای سیاست Pass/fail (اسرار، قوانین SQL ، قرارداد docs/env ، برابری i18n، تستهای واحد) بدون تغییر هستند — تست قرمز همچنان یک تست قرمز است.

**ابزار سازی**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — آرامش یک شات (`scripts/quality/relax-baselines.mjs`); از اجرای دوبار با یک نت خودداری می کند.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — هر گیت عددی را به روش CI اندازهگیری میکند و فضای سر باقی مانده در هر گیت (`scripts/quality/baseline-headroom.mjs`) را چاپ میکند. کار شبانه `baseline-headroom` جدول را در خلاصه اجرای گردش کار منتشر می کند و گزارش JSON/Markdown خود را به صورت `baseline-headroom-<run_id>` آپلود می کند که به مدت 90 روز نگهداری می شود. ردیفهای اخطار و بحرانی، گیتها را در 10% سقف خود یا از قبل بالای آن شناسایی میکنند. این گزارش ها را به عنوان هشدار اولیه برای بودجه های در حال مصرف مرور کنید. یادداشت های `_rebaseline_*` دروازه متخلف را بازرسی کنید. کار دیگر مشکل دائمی ایجاد یا به روز نمی کند. #12149 تاریخچه گزارش قبلی را حفظ می کند.

**حالت کد جدید (Clean-as-You-Code) — از 30-08-2026، فقط مسیر سریع PR**

در وقایع `pull_request` `quality.yml` به `--base-ref <PR base SHA>` `check:file-size` `check:complexity-ratchets` و `check:dead-code` می گذرد. برای `check:complexity-ratchets` و `check:dead-code` دروازه HEAD با merge-base مقایسه میکند** محدود به فایل هایی است که PR لمس کرده است** (`scripts/check/newCodeMode.mjs`: پایه ادغام در یک `git worktree` دور ریختنی تحقق می یابد، ESLint/knip در آنجا اجرا می شود و در HEAD، تعداد هر فایل متفاوت است):

- **مسدود کردن** — the PR نقض cyclomatic/cognitive یا صادرات مرده را در پروندههایی که تغییر داده اضافه کرده است (`complexityNewCode=`، `cognitiveComplexityNewCode=`، `deadExportsNewCode=` در گزارش).
- **مشاوره ای** — کل جهانی در مقابل خط پایه منجمد. رانش ارثی هرگز PR بی گناه را قرمز نمی کند ; رانش در آشتی رهاسازی مجدداً منجمد می شود و توسط کار اتاق زیر نظر گرفته می شود.

`check:file-size` از ref پایه بر اساس شرایط خاص خود استفاده می کند (`scripts/check/check-file-size.mjs`، #8522): هر منبع و فایل آزمایشی را در درخت بررسی می کند، تعداد خطوط هر یک را در پایه PR با `git show` می خواند، و فایل را تنها زمانی که از سقف بزرگتر خط پایه خود (`frozen` / `testFrozen`، یا `cap` / `testCap` ) و فایلی خارج از اندازه پایه آن بزرگتر شود، ناموفق می شود. بنابراین، فایلی که قبلاً روی پایه قرار گرفته است، هرگز PR بی گناه را قرمز نمی کند.

`check:boundary:ratchet` همان قاعده را برای عدد واحد خود (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) اعمال میکند: در رویدادهای PR ، هم دروازههای سریع `quality.yml` و هم کار lint `ci.yml` از SHA پایه PR عبور میکنند، تعهد پایه از صادرات `git archive` اندازهگیری میشود، و PR تنها زمانی از کار میافتد که تعداد لبه `open-sse → src` آن از بزرگتر `metrics.boundaryOpenSseToSrc` و تعداد روی پایه بیشتر شود. رانش پایه بالای سقف گزارش شده است (`base drift herdado`) اما هرگز PR بی گناه را قرمز نمی کند . فشار → اصلی سقف مطلق را نگه می دارد و یک SHA پایه غیرقابل حل با یک اخطار به آن باز می گردد. در یک خرابی نسبی، گیت حداکثر ده یال وارداتی را که از پایه به عنوان `[boundary] new edge: <from> → <to>` وجود ندارد را قبل از حکم فهرست میکند و گزارش میکند که چه تعداد از آن حذف شده است. در اقدامات GitHub ، هر لبه فهرست شده همچنین یک حاشیه نویسی خطایی ایجاد می کند، زمانی که مسیر آن در محدوده نمایش 200 نویسه قرار می گیرد و هیچ نشانگر دستور گردش کار `##[` قدیمی ندارد، به فایل واردکننده پیوند می خورد.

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

| اجراکننده        | خطمشی                                                                                                                               | دلیل                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | فقط در CI با `retries: 2` و همراه با `trace: on-first-retry`                                                                        | زمانبندی مرورگر/شبکه واقعاً قطعی نیست؛ هر تلاش مجدد همراه با trace، یک خطای ناپایدار را به یک artifact قابل تشخیص تبدیل میکند |
| Vitest           | بدون تلاش مجدد سراسری. آزمون ناپایدارِ اثباتشده، تلاش مجدد صریحِ مخصوص همان آزمون دریافت میکند (در diff قابل مشاهده و در PR بررسیشده) | فهرست قرنطینه را در مخزن نگه میدارد و هرگز آن را مبهم نمیکند                                                                 |
| node:test (unit) | هرگز تلاش مجدد انجام نمیشود                                                                                                         | آزمون واحد ناپایدار، یک باگ در خود آزمون است — آن را اصلاح کنید، نه اینکه دوباره اجرا کنید                                   |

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

| خانواده     | فایلها                                                                                                                                                                                                                                          | بازنویسیشده توسط                                                                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; دوازده SVG تولیدشدهٔ README؛ `skills/*/references/**`؛ فایلهای `SKILL.md` که بلوک سفارشی ندارند | `release:refresh-derived` (facts، docker-pulls)، `node scripts/release/reach-facts.mjs` (شبانه)، `gen:provider-reference`، `docs:readme-diagrams`، `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                               | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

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
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | هر SVG باید با مولد آن برابر باشد؛ هر spec باید یک مدخل زمانبندی داشته باشد | فقط artifactهایی که PR ویرایش میکند؛ باقیمانده `SKIP reason=pr-mode`؛ بدون پایهٔ diff → همهٔ artifactها ارزیابی میشوند (fail-closed)                                                                                       |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | هر SVG                                                                      | فقط SVGای که PR ویرایش میکند، در صورتی که پایه resolve شود؛ checkout کمعمق PR در `test-unit` پایهای ندارد، بنابراین تست در آنجا با `SKIP reason=base-unresolved` رد میشود و `check:generated-artifacts` مسئول مقایسه است |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | هر spec باید یک مدخل داشته باشد                                             | همان قاعدهٔ تستهای SVG (یک spec جدید با وزن میانه اجرا میشود)                                                                                                                                                             |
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

|            |                                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------- |
| اجرا در    | `schedule` (3 بار در روز) + `workflow_dispatch` — عمداً **نه** در `push`                        |
| اندازهگیری | بالاترین `release/vX.Y.Z`، با همان guard مربوط به resolution + injection در `release-green`    |
| نوشتن      | `check:file-size --update` و `check:complexity-ratchets --update` (هر دو ذاتاً فقط کاهشی هستند) |
| اعتبارسنجی | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                       |
| تحویل      | یک PR همیشه بهروز علیه شاخه انتشار — با بهروزرسانی اجباری و بدون هرزنگاری                      |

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

### دروازه برابری مجموعه کلید `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, شغل `i18n-ui-coverage`). مجموعه کلیدهای برگ هر `src/i18n/messages/<locale>.json` را با `en.json` مقایسه میکند و بدون توجه به اینکه چه زمانی کلید اضافه شده است، در هر برگ وجود ندارد یا اضافی شکست میخورد. متغیرهای `__MISSING__:` موجود به حساب میآیند (محتوای آنها مربوط به دروازه نسبت است). این مکمل مطلق دو دروازه diff-based/percentage است: `check-ui-keys-coverage` یک طبقه 80٪ در هر منطقه را اعمال می کند (43 کلید از ~ وجود ندارد 13000 هنوز 99.7٪ خوانده می شود) و `check-new-key-coverage` فقط کلیدهایی را که PR به `en.json` اضافه می کند قضاوت می کند. یک دسته محلی از `en.json` روزی که شاخه آن بریده می شود تولید می شود و برای روزها ترجمه می شود در حالی که پایه همچنان کلیدها را اضافه می کند. دسته PR خود هیچ کلیدی اضافه نمی کند، بنابراین هر دو خواهر و برادر هنگامی که دسته 1 (#13044) 43 کلید کوتاه در 9 منطقه و دسته 2 (#13660) 10 کلید در هشت (15/09/2026) فرود آمد، ساکت ماندند. رفع قرمزی با `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; یک برگ `extra` به این معنی است که منبع آن را رها کرده است — `sync-ui-keys` آن را رها می کند (`--prune-extra`، پیش فرض). `--warn` بدون شکست گزارش می دهد. `--catalog=cli` همان مقایسه را روی `bin/cli/locales` (`npm run i18n:check-keys:cli`) انجام می دهد. هر دو مرحله در شغل `i18n-ui-coverage` زندگی می کنند. بررسی مطلق فقط حالت انتشار است: یک ویژگی PR `SKIP reason=pr-mode` را میبیند و اصلاح در بازخوانی انتشار یا موج ترجمه اجرا میشود، هرگز در ویژگی PR. یک PR که کاتالوگ های محلی را تغییر می دهد، هر یک از آنها را بر اساس پایه ادغام ارزیابی می کند (به "دو حالت" زیر job `i18n-ui-coverage` مراجعه کنید).

### دروازه i18n با کلید جدید `check-new-key-coverage` —

خواهر و برادر `check-ui-value-drift`. آن یک ارزش انگلیسی را می گیرد که بود** بازنویسی شده است** در حالی که ترجمه های آن به جا مانده بود. این یکی کلید انگلیسی را می گیرد که بود** اضافه شده است** در حالی که برخی از محلی ها هرگز آن را دریافت نکردند.

`check-ui-keys-coverage` نمیتواند این کلاس را ببیند: در هر منطقه یک درصد طبقه را اعمال میکند، و یازده کلید موجود از ~ 13000 پوشش را در 99.9 درصد نشان میدهد. درصدی برای هر زبان نمیتواند بیانگر «این ویژگی ترجمه نشده ارسال شده است» — یک ویژگی میتواند در محلی جدید بدون متن قرار بگیرد و هرگز عدد را جابهجا نکند.

حادثه ای که رمزگذاری می کند: فاز 3 بوم ارکستراسیون یازده کلید خود را در 42 منطقه ای که در آن زمان وجود داشت ترجمه کرد. ساعاتی بعد گروه زبان اتحادیه اروپا (#13044) مخزن را به 51 منطقه برد و 9 تازه وارد (`el`، `et`، `ga`، `hr`، `lt`، `lv`، `mt`، `sl`، `sr`) هرگز آنها را دریافت نکردند. `deepMergeFallback` انگلیسی را جایگزین کلید غایب میکند، بنابراین حالت خرابی به جای UI — واقعی، UI ترجمه نشده بود و با ساخت بیصدا.

مثل خواهر و برادرش است** تفاوت آگاه** ، انگلیسی را در پایه ادغام با درخت کار مقایسه می کند، بنابراین شکاف های از قبل موجود ثابت می مانند و دروازه برای روشن شدن نیازی به مهاجرت ندارد.

**یک نشانگر `__MISSING__:<english>` آن را برآورده نمی کند (از 17/09/2026).** قبلاً به تعویق انداختن مستند — بود که زمان اجرا به تصحیح — انگلیسی بازمیگردد تا زمانی که هشت ویژگی PRs در 16/09/2026 61 کلید اضافه کردند و نشانگر را به جای ترجمه در تمام 65 زبان نوشتند: این دروازه هر یک را میپذیرفت، هیچ چیزی PRs را مسدود نمیکرد، و مسدود کردن g-pt برای هر ترجمه %2 روی rat شکست خورد. > 2.5٪ + 0.5). اکنون یک نشانگر به عنوان ترجمه غایب ارزیابی می شود. حالت انتشار فقط از 13-11-2026: یک ویژگی PR `SKIP reason=pr-mode` را می بیند، و در آزادسازی PR (`BASE_REF=origin/main`) دروازه هر کلیدی را که چرخه اضافه شده قضاوت می کند. یک قرمز را در بازخوانی انتشار یا یک موج ترجمه با `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`، یا همه محلیها به موازات `npm run i18n:translate-new-keys` برطرف کنید (`scripts/i18n/translate-new-keys.sh`، جداشده-ایمن، از شروع بدون `OMNIROUTE_TRANSLATION_*` env خودداری میکند). کلیدی که باید انگلیسی بماند (نام product/engine/flag پین شده) به `scripts/i18n/untranslatable-keys.json` تعلق دارد و هرگز پشت یک نشانگر نیست. `vi` نشانگرها را کاملاً ممنوع می کند (`tests/unit/i18n-vi-completeness.test.ts`).

### دروازه تست پارک شده `check-vitest-exclusions` —

یک فایل در لیست `vitest.config.ts` `exclude` آزمایشی است که اجرا نمیشود و برای هر کسی که درخت را میخواند پوششی به نظر میرسد. شصت و دو فایل پشت نظر `// #8618 — pre-existing failure; remove this exclusion when fixed` جمع شده است. شماره #8618 در 11/08/2026 بسته شد، در حالی که فهرستی که آن را ردیابی میکرد از 45 ورودی به 62 مورد افزایش یافت، که هر مورد جدید نظری را به ارث میبرد که به یک موضوع مرده اشاره میکرد. هنگامی که لیست در نهایت فایل به فایل (#13204) اندازه گیری شد،** 51 مورد از 62 مورد در برابر درخت فعلی بدون تغییر منبع تصویب شد** .

گیت مستلزم هر حذفی است که برای یک فایل واقعی حل میشود تا (الف) یک مشکل ردیابی را نامگذاری کند و (ب) در `config/quality/vitest-exclusions.json` با وضعیت اندازهگیریشده آن ظاهر شود، بنابراین اضافه کردن یک تفاوت قابل بازبینی در یک فایل اختصاصی به جای یک خط بیشتر در یک آرایه 60 ورودی است. عمداً تستهای حذف شده — که ~ 10 دقیقه هزینه دارد و به یک کار دورهای تعلق دارد، دوباره اجرا نمیکند. آخرین زمان اندازهگیری هر کدام را ثبت میکند.
