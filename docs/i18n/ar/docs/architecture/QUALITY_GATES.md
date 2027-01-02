# Quality Gates Reference (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

هذا المستند هو المرجع المعتمد لجميع بوابات جودة CI في OmniRoute.
وهو يصف كل بوابة، وما تتحقق منه، ومهمة CI التي تعمل ضمنها، وما إذا كانت تستخدم
خط أساس تصاعديًا أم سياسة نجاح/فشل، وما إذا كانت تحظر عملية البناء أم أنها استشارية.

للاطلاع على ملخص موجز وسياسة قائمة السماح، راجع قسم "بوابات الجودة والخطوط الأساسية التصاعدية"
في `AGENTS.md`. وللاطلاع على التقييم النقدي، وتصنيف النضج، وخطة النسخ المحايدة للأدوات
للنظام نفسه، راجع
[دليل بوابات الجودة](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## بوابة الجرد وملفات التنفيذ

### قبول المرشح

يصدر كل من سير عمل CI وQuality Gates حكمًا ثابتًا: `Gate / CI` و `Gate / Quality`. تعداد سياسة القبول الخاصة بهم كل وظيفة تمهيدية كما هو مطلوب أو استشاري. يجب أن تنجح المهمة المطلوبة القابلة للتطبيق: لا يمكن للنتائج المفقودة أو الملغاة أو التي تم تخطيها أو المعلقة أو غير المعروفة إنشاء PASS. يمكن أن يؤدي التصنيف الصالح للمستندات فقط أو الكتالوج فقط إلى جعل مسار التعليمات البرمجية غير قابل للتطبيق؛ PR بدون كود يدين بوظيفة `test-doc-pinned` (الشرط `pr-without-code`) بدلاً من ذلك؛ مشروع PR ليس مرشحا مقبولا. تسمية `hotfix` لا تتنازل عن الأدلة.

يغطي كلا سير العمل PRs في فروع main/release، ويدفع إلى `main`، والإرسال اليدوي، وأحداث دمج المجموعة. يقوم الدفع والإرسال ودمج المجموعة بتشغيل التحديد الكامل. لا تبدأ عمليات الدفع إلى `release/**` (18/10/2026): كل تغيير قام بالفعل بتشغيل المصفوفة على PR الخاص به والتركيبة المدمجة هي مهمة Release-Green (مسار `docs/ops/RUNNER_BOX.md` → المستضاف). تستخدم الشوكات ومجموعات الدمج برامج تشغيل مستضافة للوظائف التي تحدد برامج تشغيل مستضافة ذاتيًا؛ ويجب التحقق من السعة المستضافة الكافية قبل بدء التشغيل.

يقوم PR العادي بإجراء الاختيار السريع. تعمل ممرات `full-code` الخاصة بسياسة القبول (حزمة القطع الأثرية، Electron smoke، Bun SQLite، وعملاء النظام البيئي والبروتوكول) فقط على مسودة قائمة انتظار Mergify أو على التشغيل الكامل: `gh workflow run ci.yml --ref <branch>`. غادرت مجموعة التكامل (`test-integration`، two shards) تلك الممرات في 28-11-2026 وتعمل على كل كود جاهز PR: بينما تم تشغيلها فقط في مجموعة قائمة الانتظار المتعددة، كان PR الذي كسر اختبار التكامل أخضرًا من تلقاء نفسه وأحمرًا في الدفعة.

تركها المتصفح E2E (`test-e2e`, nine shards, condition `e2e-surface`) في 2026-11-29 لنفس السبب: قام #21442 بتغيير شكل لوحة المعلومات، وتخطي E2E على CI الخاص به وفشل في أحد المواصفات في مجموعة قائمة الانتظار المتعددة. لا يزال التشغيل الكامل يقوم بتشغيله لكل فرق باستخدام رمز ليس للاختبارات فقط. يقوم PR بتشغيله، ويتطلب `Gate / CI` ذلك، عندما يلمس الفرق سطح E2E ؛ PRs أخرى تخطيها. السطح عبارة عن مخرج مصنف واحد، `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`) ، تتم قراءته بواسطة كل من `if` الخاص بالوظيفة وشرط القبول. يقرأ ما يتغير PR أعلى الطرف الأساسي: ملفات الدمج تلتزم بعملية التشغيل، مقابل أصلها الأول (`scripts/quality/pr-merge-files.mjs`، تم تمريرها باستخدام `--e2e-surface-from`). تقرأ الأعلام الأخرى `base.sha..head.sha`، وعلى PR خلف قاعدتها، يسرد diff أيضًا، معكوسًا، ما تغيرت القاعدة منذ نقطة الفرع (#21344، 103 يرتكب خلف: 333 ملفًا مقابل 8). عندما لا يمكن قراءة قائمة التزام الدمج، `e2eSurface` هو `true`. السطح:

- الواجهة: مجال تغيير `ui` (`src/app/(dashboard)/**` و `src/shared/components/**`)، وبقية `src/app/**` بدون `src/app/api/**` وبدون معالجات المسار (الصفحات الموجودة خارج لوحة المعلومات، والتخطيطات، `globals.css`، وصفحات الخطأ) والمجموعة الموردة `packages/ui-kit/**`، في كل حالة بدون اختباراتها ومستنداتها؛
- الإدخالات التي تمر بها كل صفحة: `src/proxy.ts` و `src/server/authz/**` (يقرر مسار authz الوصول إلى كل صفحة، بما في ذلك الطريق إلى `/login` )، `next.config.*`، `postcss.config.*`، `package-lock.json` (تؤدي مجموعة من `next` أو `react` أو `@playwright/test` إلى تغيير التطبيق أو مشغل المجموعة)، `src/i18n/request.ts` و `src/i18n/routeNamespaces.generated.json`، بدون اختباراتهم ومستنداتهم؛
- ملفات المجموعة الخاصة: `tests/e2e/**` بدون ملفات `*.test.*` هناك (`ecosystem` و `protocol-clients` و `system-failover` تنتمي إلى وظائف أخرى؛ Playwright's `testMatch` هو `**/*.spec.ts`، لذا ما يهم هو المواصفات والوحدات بجانبها التي يستوردونها)، `playwright.config.*`، `scripts/quality/balance-e2e-shards.mjs`، `config/quality/e2e-timings.json` و `scripts/dev/run-next-playwright.mjs` (يبدأ الخادم Playwright ).

تم تركها عمدًا، لذا فإن PR لا تزال تلبي مواصفات E2E أولاً في دفعة قائمة الانتظار المتعددة:

- `package.json` وحدها: تتغير نصوصها البرمجية كثيرًا ولا تغير التطبيق (يتغير مطب التبعية أيضًا `package-lock.json`، وهو أمر مهم)؛
- `public/**`: الملفات الثابتة التي يخدمها الخادم كما هي؛
- `src/i18n/messages/**`: فرق الكتالوج فقط ليس رمزًا، لذلك لا يتم تشغيل البناء الذي تحتاجه وظيفة E2E له، وتنتمي موجة الترجمة إلى الإصدار؛
- الخطافات والمخازن المشتركة خارج تلك المسارات: لا توجد بادئة مسار تحددها بدون رسم بياني للاستيراد؛
- رمز الواجهة الخلفية: `src/app/api/**` وكل معالج المسار التالي (`route.ts`, `.tsx`, `.js`, `.mjs`) في مكان آخر ضمن `src/app/**`، مثل `src/app/a2a/route.ts` و `src/app/healthz/route.ts`. يبقى المعالج تحت `src/app/(dashboard)/**` في المجال `ui`.

PRs التي تدين بالشظايا التسعة قبل `Gate / CI` منذ هذا الشرط، إلى جانب ميزة PRs على السطح:

- الإصدار PR إلى `main`، بمجرد ترك المسودة: يحمل التزام الدمج الخاص به الدورة بأكملها؛
- المزامنة الخلفية PRs (`main` في `release/vX.Y.Z` التالي ) الذي يؤدي دمجه إلى جلب ملف واجهة أو أحد الإدخالات أعلاه؛
- الروبوت PR من `chore/derived-refresh` عندما يتغير `config/quality/e2e-timings.json`.

يحدد كل إيصال JSON عملية السحب SHA وتشغيل سير العمل والمحاولة. يرفض CLI عدم تطابق checkout/event SHA. تعمل اختبارات سير العمل على ربط عضوية السياسة بقائمة `needs` الخاصة بوظيفة الحكم، لذا لا يمكن أن يختفي المسار الجديد أو المحذوف بصمت. تغطي الإيصالات سير العمل الخاص بها، وليس النشر أو النشر أو الأجزاء الداخلية للماسح الضوئي الاستشاري الموجود. يعد تنشيط كلا الاسمين الاختياريين في قواعد الفرع بمثابة تغيير إداري منفصل؛ إن إضافة هذه الوظائف لا يؤدي في حد ذاته إلى حماية الفرع.

### دمج قائمة الانتظار

> **19-11-2026: تم إيقاف قائمة انتظار دمج Mergify** (قرار المالك). لم يعد `.mergify.yml` يحدد قائمة الانتظار ويرفض أوامر Mergify التي تدمج طلب السحب أو تعيد كتابته. يتم دمج الإصدار PRs يدويًا ضمن مجموعة قواعد المستودع "يتطلب بوابات خضراء عند الإصدار النشط" (`Gate / CI` + `Gate / Quality`) حتى يتم تشغيل قائمة الانتظار المتعددة في الوضع المباشر، ومن خلال قائمة الانتظار المتعددة بعد ذلك ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). لا تزال معالجة سير العمل لمسودات Mergify الموضحة أدناه في `ci.yml` و `quality.yml`، ولكن لم يتم فتح مسودة Mergify بعد الآن.

ترسل تسمية `queue` PR إلى قائمة انتظار Mergify (`.mergify.yml`). يفتح Mergify مسودة PR على فرع `mergify/merge-queue/`، ويقوم CI بتشغيل التحديد الكامل هناك، ويتم دمج PR الأصلي عند مرور `Gate / CI` و `Gate / Quality` و `Merge integrity (changelog + generated skills)`.

بعد إلغاء قائمة الانتظار، لا يؤدي الدفع دائمًا إلى إعادة وضع PR الانتظار. تعليق `@mergifyio queue` عليه.

### PR title/body التعديلات وإعادة الاستهداف

يستمع `ci.yml` و `quality.yml` و `api-route-typecheck.yml` إلى حدث `pull_request` `edited`، الذي يرسله GitHub لشيئين مختلفين:

- **تغيير قاعدة** (إعادة الاستهداف، كما هو الحال في كل تجميد إصدار). الحدث يحمل `changes.base`. يستخدم التشغيل مجموعة التزامن المشتركة، لذا فهو يلغي التشغيل القديم على القاعدة القديمة. مثل `synchronize`، فإنه يختبر دمج اختبار GitHub لـ PR، لكن إعادة الاستهداف لا تعيد بناء هذا الدمج دائمًا: عند تجميد الإصدار، يحتفظ GitHub بواحد أصغر من 12 ساعة، ويختبر التشغيل القاعدة القديمة مرة أخرى. ينتظر `scripts/release/rehome-open-prs.mjs` تلك الـ 12 ساعة، ويسرد `--recheck` الخاص به PRs الذي تم تشغيل CI آخر مرة على القاعدة القديمة. القاعدة في `scripts/release/lib/test-merge.mjs`.
- **تعديل العنوان أو النص** (`changes.title` أو `changes.body`، لا `changes.base`). تقوم الروبوتات بإنشاء عدة طلبات لكل طلب سحب: تقوم Mergify بكتابة ملخص قائمة الانتظار الخاصة بها في مسوداتها، CodeRabbit ملخصها، وتطبيق Blacksmith في تذييلها. مثل هذا التشغيل يأخذ مجموعة التزامن الخاصة به (`-metadata-edit-<run_id>`)، لذلك لا يمكنه إلغاء التشغيل الحقيقي على نفس الرأس، ويتم تخطي كل مهمة، بما في ذلك `Merge integrity`. ينتهي التشغيل `skipped`.

حدث `edited` الذي لا يذكر أي تغيير يدير كل شيء.

يتم تشغيل عمليتي التحقق اللتين تقرأان النص مرة أخرى على تحرير العنوان أو النص، في سير عمل صغير خاص بهما، `pr-metadata-checks.yml` (راجع `PR metadata checks`): `check-ai-attribution.mjs` على العنوان والنص، و `check-pr-evidence.mjs` على النص. يتخطى المسودات وطلبات السحب المغلقة. لا توجد قاعدة فرعية أو قائمة انتظار تتطلب ذلك، ولا تغير حكم `Gate / CI`: لا يزال طلب السحب باللون الأحمر بسبب جسمه يحتاج إلى دفعة بعد التحرير.

تتم تسمية المهمة التي تم تخطيها بتعبير `name:` غير المقيم، لذا فإن كل وظيفة يقرأ المستهلك شيكها بالاسم (`Gate / CI`، `Gate / Quality`، `Merge integrity (changelog + generated skills)`، `API Route Typecheck`) لها اسم تعبير. لن تأخذ المهمة التي تم تخطيها في عملية التحرير الاسم المطلوب أبدًا، ويظل فحص التشغيل الحقيقي هو الأحدث من هذا الاسم لقواعد الفرع، Mergify وomni-queue. سيتم قراءة التحقق الذي تم تخطيه بالاسم المطلوب على أنه تم تمريره إلى قواعد الفرع وعلى أنه فشل في Mergify، مما أدى إلى وضع #18961 في قائمة الانتظار على واحد (2026-11-04). لا تسمح قائمة الانتظار الشاملة للتشغيل الذي انتهى `skipped` بأن يحل محل العمليات الحقيقية على هذا الرأس ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). تم تثبيت العقد بواسطة `tests/unit/ci-mergify-candidate.test.mjs` و `tests/unit/merge-queue/workflows.test.mjs` و `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### احتفظت بالأدلة في مخفض القبول

`scripts/quality/validate-release-acceptance.mjs` يقلل من الخطة الموردة وبياناتها؛ ولا يثبت أن الخطة تغطي مسار الإصدار الكامل. تقاريرها تحدد بوضوح `releaseAcceptance: false`، حتى عندما تكون تلك الخطة هي `VERIFIED`. لا يزال سير عمل `release-acceptance.yml` يستخدم تركيبات الظل، وليس إيصالات البناء أو الحزمة أو التمهيد أو الترويج الحقيقية.

يتطلب CLI `--evidence-root` للتحقق من الأدلة المحتفظ بها. يتم حل الملفات كـ `<evidence-root>/<artifact_id>/<member>` وتجزئتها كـ SHA-256. سجل PASS بدون دليل، أو ملف مفقود أو تم تغييره، أو مسار غير آمن أو رابط رمزي يمنع التحقق. الملفات المفقودة لا تعادل السجلات الناجحة الفارغة. تظل عمليات فحص SHA/run/attempt الحالية مستقلة: لا يمكن للبايتات المطابقة إنقاذ إيصال قديم. سلامة الملف ليست دليلاً على صحة التنفيذ أو الترويج للمنتج.

### جرد المسح الثابت

يوجد مخزون npm-alias وعضوية المسح الثابت في `config/quality/gate-manifest.json`. قم بتشغيل `npm run check:gate-manifest` للتحقق من صحة أسماء البرامج النصية والأوامر الدقيقة مقابل `package.json`؛ تؤدي عمليات الإضافة والإزالة وانجراف الأوامر إلى فشل كل من الخطاف المحلي ومهام تصنيف التغيير في CI. الاسم المستعار ليس مهمة سير عمل أو مثيل مصفوفة أو حالة اختبار: يجب ألا يتم تقديم هذه الأعداد على أنها قابلة للتبديل.

استخدم `npm run quality:scan -- --list` أو `npm run quality:scan:fast -- --list` لفحص الأسماء المستعارة المحددة دون تنفيذها. يستدعي العداء نقطة دخول npm، لذلك يتم الحفاظ على وقت التشغيل الخاص به (بما في ذلك Bun حيث تم تكوينه). يسجل البيان الأسماء المستعارة خارج ملفات التعريف هذه عند استدعائها بشكل منفصل، ويتم حظر أوامر الصيانة في ملفات تعريف الفحص للقراءة فقط.

تغطي ملفات التعريف هذه الفحص الثابت فقط. إنهم لا يصدقون على اختبارات المنتج أو التغطية أو التغليف أو الفحوصات الخارجية أو قبول الإصدار الكامل للمرشح. يستخدم قبول سير العمل `config/quality/admission-policy.json` و `scripts/quality/admission-verdict.mjs` المرتبطين. تظل ملفات تعريف مراقب الإصدار منفصلة؛ فحص الشيكات والإيصالات المعمول بها بشكل مستقل. يتم الإعلان عن الأوامر الثابتة الكاملة للمراقب في `config/quality/release-green-static-profile.json`، بما في ذلك `audit:deps` واختيار اختبار الطفرة وفحوصات الترجمة. يتحقق المُحمل من صحة أوامر npm مقابل إعلانات package.json وإعلانات CI/Quality النموذجية؛ فهو يرفض الانجراف بدلاً من تنفيذ رموز الصدفة كوسائط. لا يمكن لإخراج SKIP/INCOMPLETE للماسح الضوئي المطلوب إنشاء PASS. يسجل ملف التعريف الاستثناءات الخارجية ولا يحل محل التغطية المستضافة أو مصفوفات الاختبار أو الحزمة أو دليل النشر. يعد المخزون النثري أدناه مرجعًا، وليس دليلاً على أن البوابة كانت تعمل بالفعل.

تعمل النصوص تحت `scripts/check/` (بوابات السياسة) و `scripts/quality/` (محرك السقاطة). مصدر الحقيقة CI هو `.github/workflows/ci.yml`.

### الافراج عن المسار السريع PR (`quality.yml`)

`.github/workflows/quality.yml` يكمل CI على main/release PRs، ويدفع إلى `main`، ويرسل ويدمج المجموعات. يستخدم PRs عمليات الفحص السريع التي تمت تصفيتها بواسطة المسار. تمت إزالة البنية المكررة المعطلة نهائيًا؛ الشيكات build/package/boot الحقيقية تبقى في CI. يتم تشغيل جناح الوحدة وvitest فقط في CI (`Unit Tests (N/16)` و `Vitest`).

| وظيفة                                            | نِطَاق                                                                                                                           | الحظر                 |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; مراجع مستندات API وdocs-all                                                                                     | نعم                   |
| `Fast Quality Gates`                             | كود PRs; عمليات التحقق الثابتة من عدم تشغيل مهمة ci.yml، وسقاطات الكود الجديد، وسقاطة TS7، واختبارات الأخوة المنسية (استشارية) | نعم                   |
| `Impacted unit tests (TIA shadow)`               | كود PRs; تقوم الوحدة باختبار تأثيرات التغيير كدليل على #8084 (خارج `Gate / Quality`)                                           | لا                    |
| `Merge integrity (changelog + generated skills)` | PRs غير مسودة ؛ سجل التغيير ومزامنة المهارات التي تم إنشاؤها                                                                   | نعم، بما في ذلك الشوك |

#### تقرير اختبارات الأخوة المنسية

يعمل `npm run check:forgotten-sibling-tests` كخطوة استشارية لـ `Fast Quality Gates` ويعيد استخدام محلل الاستيراد خلف خريطة تأثير الاختبار. بالنسبة لكل وحدة إنتاج تم تغييرها، فإنها تقوم بالإبلاغ عن سلاسل `changed module/symbol -> static consumer -> candidate sibling test` الحتمية عندما يكون اختبار المرشح غائبًا عن فرق طلب السحب. يتم الاحتفاظ بملخص Markdown ونتيجة JSON كأداة سير عمل `forgotten-sibling-tests` للمعايرة قبل بدء أي حظر.

تعد عمليات إعادة تصدير البراميل والواردات الديناميكية بمثابة تشخيصات للدقة فقط؛ لا يقومون أبدًا بإنشاء نتيجة حظر. الاستثناءات التي تمت مراجعتها تعيش في `config/quality/forgotten-sibling-allowlist.json`. يجب أن يذكر كل إدخال اسم اختبار المستهلك والمرشح، ويقدم سببًا منطقيًا محددًا، ويربط مشكلة GitHub أو طلب السحب. فشل إغلاق الإدخالات المشوهة. لا يمكن للاستثناءات منع اختبار مرشح محذوف أو فرق يضيف `.skip`/`.todo`؛ يظل إضعاف التأكيد والإخفاء الآخر مملوكًا لبوابة `check:test-masking` التي يتم حظرها بشكل مستقل.

### الوظيفة: `lint`

يعمل على تغيير التعليمات البرمجية في PRs المقبولة إلى `main` أو `release/**`. دمج الكتل عند الفشل.

| السيناريو (`npm run ...`)         | التحقق من صحة                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | الحظر                                    |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | إصدار Node.js ضمن النطاق المدعوم                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | نعم                                      |
| `check:cycles`                    | الواردات الدائرية عبر جميع `src/` + `open-sse/` (المعتمدة على AST، والتي تم حلها بواسطة tsconfig `paths` ). يخرج Bare 1 عند وجود أي دورة (تم إغلاق الفشل منذ #15281) ويسرد SCCs. يتم حظر `check:cycles:ratchet` (ما يعمله CI ) عندما يتجاوز العدد سقف `metrics.cycles` في `quality-baseline.json` — حاليًا 14، `direction: down`، لذلك يمكن أن يسقط فقط (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | نعم (السقاطة)                            |
| `check:boundary`                  | اقتران `open-sse → src` : عمليات استيراد فريدة من ملف إلى ملف من المحرك إلى التطبيق (`scripts/quality/measure-boundary.mjs`؛ قائمة الحافة هي تراكم معالجة v4 core/module-split ). التقرير الاستشاري لـ = (مثل `quality:boundary`). `check:boundary:ratchet` (ما يتم تشغيله CI، أيضًا في حلقة السقاطة ذات البوابات السريعة `quality.yml` ) يتم حظره عندما يتجاوز العدد سقف `metrics.boundaryOpenSseToSrc` في `quality-baseline.json` — المصنف عند القياس 771، `direction: down`؛ `--update` يخفضه فقط؛ قاعدة نسبية على PRs (`--base-ref`، انظر أدناه)                                                                                                                                                                                                                                                                                          | نعم (السقاطة)                            |
| `check:route-validation:t06`      | مخططات Zod موجودة على كافة المسارات (سياسة المستوى 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | نعم                                      |
| `check:any-budget:t11`            | عدد `@ts-expect-error // any` لا يتجاوز الميزانية (المستوى 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | نعم                                      |
| `check:provider-consistency`      | كل مزود في `providers.ts` لديه إدخال مطابق في `providerRegistry.ts` (والعكس صحيح، ضمن القائمة المسموح بها).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | نعم                                      |
| `check:model-lifecycle`           | تظل جداول التوجيه الثلاثة التي يتم صيانتها يدويًا متسقة مع لقطة دورة الحياة التي تم تسجيلها (#11503): لا يسجل `FITNESS_TABLE` (`taskFitness.ts`) أي معرف متقاعد يمكن لـ `REGISTRY` توجيهه؛ كل هدف `BUILT_IN_ALIASES` موجود في `REGISTRY` وهو غائب عن لقطة المعرف المتقاعد؛ تتم إعادة توجيه كل معرف متقاعد لا يزال في `REGISTRY` أو إدراجه في `allowedRetiredInCatalog`؛ ولا يظهر أي مصدر أو هدف `DEFAULT_DEGRADATION_MAP` متقاعدًا في تلك اللقطة. هذا لا يثبت أن النموذج يتم تقديمه حاليًا من خلال البث المباشر. تتم مقارنة — غير المتصل بالإنترنت مع `config/quality/model-lifecycle.json`، ويتم تحديثه يدويًا باستخدام `npm run quality:refresh-model-lifecycle` (شبكة؛ غير موصلة بـ CI). `allowedRetiredInCatalog` عبارة عن سقاطة محترق: قم بإضافة إدخال فقط مع وجود مشكلة في التتبع.                                                         | نعم                                      |
| `check:fetch-targets`             | كل `fetch("/api/...")` في `src/` من جانب العميل يتحول إلى `route.ts` حقيقي                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | نعم                                      |
| `check:deps`                      | جميع `npm install` -able deps عبر كل `package.json` في الريبو موجودة في `dependency-allowlist.json`؛ تم وضع علامة على الحزم الجديدة غير المثبتة أو المائلة                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | نعم                                      |
| `audit:deps`                      | تدقيق npm لجميع ملفات القفل الخمسة المستقلة (root، Electron، OpenCode plugins، v1/v2 وprovider). تمنع التحذيرات العالية والحرجة طلب السحب الذي يغير `package.json` أو `package-lock.json` من تلك الجذور، وكل تشغيل غير العلاقات العامة (يفتح الإصدار الليلي باللون الأخضر باللون الأحمر الأساسي)؛ طلبات السحب الأخرى تحصل على تحذير. يمكن للاستثناءات التي تمت مراجعتها وانتهاء صلاحيتها في `config/quality/dependency-audit-exceptions.json` (المشتركة مع `check:vuln-ratchet`) أن تغطي النصائح المدرجة وغير المهمة لحزمة التطوير فقط؛ راجع "الاستثناءات الاستشارية للتبعية" أدناه. عمليات التدقيق المفقودة أو الفاشلة هي INCOMPLETE وblock. يتم الاحتفاظ بتجزئة القفل والتقارير لكل نطاق.                                                                                                                                                  | نعم                                      |
| `check:lockfile`                  | سلامة كل `package-lock.json` المتعقبة (الجذر و Electron وحزم OpenCode ) تسجيل — https، تجزئات التكامل، العناوين التي تطابق اسم الحزمة، عدم تجاوز المضيف                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | نعم                                      |
| `check:licenses`                  | القائمة المسموح بها لترخيص SPDX لتبعيات الإنتاج                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | نعم                                      |
| `check:tracked-artifacts`         | لا توجد عناصر بناء / روابط `node_modules` الرمزية المخصصة (يتم تشغيلها أيضًا في الالتزام المسبق الهاسكي؛ الدفع المسبق خفيف عمدًا — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | نعم                                      |
| `check:ai-attribution`            | لا يوجد مقطع دعائي AI/bot `Co-Authored-By` أو تذييل جيل الذكاء الاصطناعي في عمليات PR أو العنوان أو النص — Hard Rule #16 (في حلقة `quality.yml` fast-gates لـ PR→ `release/**` — يقرأ حمولة الحدث، no-op off PRs — وخطوة العلاقات العامة فقط في `ci.yml` lint لـ PR→ `main`؛ وأيضًا خطاف `commit-msg` الهاسكي؛ يُسمح للمؤلفين المشاركين من البشر؛ #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | نعم (عند الاقتضاء)                       |
| `check:vitest-exclusions`         | يشير كل استبعاد Vitest إلى مشكلة تتبع ويظهر في `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | نعم                                      |
| `check:file-size`                 | ملفات المصدر (`.ts`/`.tsx` في `src/`، `open-sse/`، `electron/`، `bin/`) تبقى ضمن `cap` وملفات الاختبار (`*.test.ts(x)`) داخل `testCap`؛ يجب ألا تتجاوز الملفات المجمدة في `file-size-baseline.json` (`frozen` / `testFrozen`) حجمها المسجل                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | نعم                                      |
| `check:error-helper`              | استجابات الخطأ في executors/handlers تستخدم `buildErrorBody()` / `sanitizeErrorMessage()` (القاعدة الصعبة #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | نعم                                      |
| `check:migration-numbering`       | أسماء ملفات الترحيل: تم تجميد سلسلة `001`–`241` القديمة والملفات الجديدة هي `YYYYMMDDHHMMSS_<description>.sql`. مقابل قاعدة PR فإنه يرفض الترحيل المحذوف، والترحيل المعاد تسميته دون إدخال توافق، والترحيل خارج الترتيب أو المحرر والذي لا يتم تغيير مخططه النهائي. يتم تشغيله أيضًا في خطاف الالتزام المسبق الهاسكي عندما يقوم الالتزام بإدراج ملف ضمن `src/lib/db/migrations/` (الأسماء والنسخ المكررة والسلسلة المجمدة فقط؛ تبقى المقارنة مع القاعدة في CI — #20578)                                                                                                                                                                                                                                                                                                                                                                       | نعم                                      |
| `check:public-creds`              | لا توجد مفاتيح OAuth `client_id`/`client_secret` أو Firebase Web حرفية خارج `publicCreds.ts` (القاعدة الصلبة #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | نعم                                      |
| `check:db-rules`                  | لا يوجد SQL خام خارج وحدات `src/lib/db/` ؛ لا توجد واردات برميل من `localDb.ts` (القواعد الصارمة #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | نعم                                      |
| `check:known-symbols`             | يتطابق منفذو الموفر واستراتيجيات التوجيه والمترجمون المسجلون في جداول الإرسال الخاصة بهم مع الملفات الموجودة على القرص — ولا توجد رموز معزولة أو غير معلنة                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | نعم                                      |
| `check:route-guard-membership`    | يتم تصنيف كل مسار يولد عملية فرعية حسب `isLocalOnlyPath()` (القواعد الصارمة #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | نعم                                      |
| `check:test-discovery`            | يتم جمع كل ملف `*.test.ts` / `*.spec.ts` في الريبو بواسطة عداء اختبار واحد على الأقل (السقاطة: يمكن تقليص القائمة اليتيمة في `test-discovery-baseline.json` فقط)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | نعم                                      |
| `check:test-tla-order`            | لا يوجد ملف `node:test` ضمن `tests/unit` يسجل اختبارًا، ويصل إلى `await` عالي المستوى، ثم يسجل المزيد (#18045;ratchet: `test-tla-order-allowlist.json` يمكن أن يتقلص فقط)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | نعم                                      |
| `check:agent-skills-sync`         | تتوافق عناصر مهارات العميل التي تم إنشاؤها مع كتالوج المصدر الخاص بها (بدون انحراف). وضع الإصدار يتحقق من كل مهارة؛ تتحقق ميزة PR (وضع `pr` ) فقط من المهارات التي يقوم بتحرير النص الذي تم إنشاؤها — راجع [الملفات التي تم إنشاؤها وخطوط الأساس المشتقة](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | نعم (عند الاقتضاء)                       |
| `check:provider-asset-provenance` | مزود logos/assets يحمل إدخال مصدر مسجل                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | نعم                                      |
| `lint:json`                       | تقوم ملفات التكوين JSON بتحليل وتلبية قواعد الريبو لينت                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | نعم                                      |
| `typecheck:core`                  | تجميع TypeScript بدون أخطاء (التحذيرات الاستشارية فقط)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | نعم                                      |
| `typecheck:noimplicit:core`       | تطلعية صارمة `noImplicitAny` — ؛ لا تزال العديد من مواقع الاتصال الموجودة مسبقًا بحاجة إلى التعليقات التوضيحية                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **استشارية** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | تم تحديد نطاق `tsc` إلى `src/app/(dashboard)/**` (#7033) — `typecheck:core` لا تتضمن القائمة المسموح بها المكونة من 27 ملفًا أي لوحة معلومات TSX، ولم يتحقق `next build` أبدًا من الكتابة أيضًا (`next.config.mjs` يحدد `ignoreBuildErrors: true`) ، لذلك كانت انحدارات المعرف اليتيم هناك (#6625/#6909) غير مرئية لـ CI. يختلف عن خط الأساس لعدد per-file/per-TS-code المجمد (`config/quality/dashboard-typecheck-baseline.json`، نفس نمط الإنفاذ الذي لا معنى له مثل `check:known-symbols`) — فقط أخطاء NEW التي تتجاوز العد الأساسي تفشل في البوابة؛ قم بالسحب لأسفل باستخدام `--update` عند إصلاح خطأ موجود مسبقًا.                                                                                                                                                                                                                          | نعم                                      |
| `check:build-typecheck`           | التحقق من نوع إنتاج التطبيق بالكامل عبر `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`)، ولا تشمل القائمة المسموح بها لـ `typecheck:core` السطحية المكونة من 27 ملفًا وبوابة لوحة المعلومات. يختلف ضد `config/quality/build-typecheck-baseline.json`; يفشل عدد جديد أو مرتفع لكل (ملف، رمز)، ويطلب منك عدد أقل التصعيد. يرفض `--update` بينما يحتوي التشغيل على زوج جديد أو مرفوع ما لم يتم تمرير `--force-regressions`، ويرفض ملفًا تم إسكاته حديثًا ما لم يتم تمرير `--force-nocheck`، لذا فإن توسيع خط الأساس للحصول على اللون الأخضر ومنح صمت دائم هما عملان متعمدان منفصلان. تم رفض `--force` العارية. يقوم أيضًا بفحص نطاق البناء لـ `@ts-nocheck` مقابل `config/quality/ts-nocheck-baseline.json`، لأن الملف الذي يستخدمه لا يُبلغ عن أي تشخيصات على الإطلاق، وإلا سيكون غير مرئي لكل بوابة. | نعم                                      |

#### هناك برنامجان للتحقق من الكتابة يجيبان بشكل مختلف

يقوم `typecheck:core` و `check:build-typecheck` بتجميع برامج مختلفة ضمن خيارات مختلفة، ويمكن أن يكون الملف نفسه نظيفًا في أحدهما ومليئًا بالأخطاء في الآخر.

يقوم `tsconfig.build.json` بتعيين `"strict": false`، لذلك يتم إيقاف تشغيل `noImplicitAny`. يقوم التكوين الأساسي بتجميع قائمة مسموحة منسقة مكونة من 27 ملفًا مع خيارات أكثر صرامة ويتبع الرسم البياني للاستيراد لكل إدخال، لذلك يتم التحقق من الملفات التي لا تظهر أبدًا في برنامج الإنشاء هناك.

العواقب مهمة عند الحكم على ما إذا كان الملف قد تم كتابته:** التشخيص الصفري تحت `check:build-typecheck` لا يعني الصفر** . أدى تجريد `@ts-nocheck` من 26 ملفًا إلى إظهار 23 منها نظيفة في برنامج البناء؛ ظهرت ستة عشر منها حوالي 120 خطأ ضمنيًا في الخطأ الصارم. تحقق من كليهما قبل استدعاء ملف نظيف.

### الوظيفة: `quality-gate`

يعمل بعد `lint` (يقرأ تقرير ESLint الخاص بمهمة الوبر)، بالتوازي مع أجزاء الوحدة و `test-coverage`: ولا ينتظر التغطية. دمج الكتل عند الفشل.

| البرنامج النصي               | التحقق من صحة                                                                                                                                              | الحظر                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | يصدر `quality-metrics.json` (يحسب ESLint warning/error من تقرير مهمة الوبر، وتغطية OpenAPI وi18n UI ؛ لا يوجد تقرير تغطية في هذه المهمة)                   | نعم (المنبع من السقاطة) |
| `quality:ratchet`            | لم يتراجع كل مقياس في `quality-baseline.json` باستثناء `coverage.*` (`--allow-missing --except coverage.`; تحذيرات ESLint ≤ baseline)                      | نعم                     |
| `check:duplication`          | لا يتجاوز تكرار الكود (jscpd@4) خط الأساس في `quality-baseline.json`                                                                                       | نعم                     |
| `check:complexity`           | لا يتجاوز التعقيد الدوري على مستوى الملف الحد الأقصى (core ESLint `complexity` + `max-lines-per-function`)                                                 | نعم                     |
| `check:cognitive-complexity` | سقاطة التعقيد المعرفي (`eslint-plugin-sonarjs`) — ممر ESLint منفصل؛ يعمل CI على حد سواء مدمجين كخطوة `check:complexity-ratchets` الفردية                   | نعم                     |
| `check:dead-code`            | لا تتراجع الصادرات/الملفات غير المستخدمة (knip) عن خط الأساس                                                                                               | نعم                     |
| `check:compression-budget`   | يجب ألا تتراجع حدود توفير الرمز المميز للميزانية المعيارية للضغط — لكل محرك                                                                                | نعم                     |
| `check:type-coverage`        | السقاطة المكتوبة بنسبة مئوية (`type-coverage`) لا تتراجع؛ يتضمن إلى حد كبير `typecheck:noimplicit:core`                                                    | نعم                     |
| `check:codeql-ratchet`       | لا يتراجع عدد تنبيهات CodeQL المفتوحة (يقرأ عبر `gh api`؛ تخطي رشيق بدون رمز مميز) إيقاع تحديث — والمشغل اليدوي: راجع "CodeQL اسئلة" أدناه                 | نعم                     |
| `check:type-scale-ratchet`   | مقياس نوع المجموعة: الأحجام أقل من 12 بكسل و `font-bold` في `src/` تنخفض فقط (`typeScaleSubFloorSizes`, `typeScaleFontBold`); أيضًا في خطاف الالتزام المسبق | نعم                     |

#### سقاطة التغطية تعمل في `test-coverage`

لا يتم الحكم على مقاييس `coverage.*` لـ `quality-baseline.json` في `quality-gate`. تقوم وظيفة `test-coverage` ("التغطية") بالحكم عليها بنفسها، مباشرة بعد الخطوة التي تقوم بإنشاء التقرير المدمج (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- يحتفظ `--only <prefix>` بالمقاييس التي يبدأ اسمها بالبادئة، ويحتفظ `--except <prefix>` بكل المقاييس الأخرى (`scripts/quality/lib/metric-filter.mjs`). باستخدام `--only coverage.` يقرأ المُجمع ملخص التغطية ولا شيء آخر: لا يوجد ESLint walk ولا قطعة أثرية من الوبر، لذا `test-coverage` لا يعتمد على `lint`.
- إن التشغيل في `test-coverage` صارم: فهو لا يحتوي على `--allow-missing`، لذا فإن مقياس `coverage.*` لخط الأساس الذي لا يحمله التقرير يفشل في المهمة. عامل التصفية الذي لا يحدد أي مقياس أساسي (خطأ مطبعي في البادئة) يخرج من الرقم 2 بدلاً من المرور بمقاييس صفرية.
- يتم الحكم على كل مقياس من خط الأساس من خلال واحدة من الوظيفتين بالضبط؛ يقرأ `tests/unit/build/quality-ratchet-coverage-split.test.mjs` الخط الأساسي و `ci.yml` ويفشل عندما تتداخل الشريحتان أو تتركان مقياسًا.

لماذا الانقسام: اعتاد `quality-gate` انتظار `test-coverage` فقط لقراءة ملخص التغطية، مما يضع المهمة بأكملها في نهاية المسار الحرج CI، وحوّل `--allow-missing` تقرير التغطية الغائب إلى سقاطة تغطية متخطية. تعمل السقاطات الحتمية الآن على تشغيل كل ما يحدث لشظايا الوحدة أو لمهمة التغطية. يفشل انحدار التغطية في مهمة `test-coverage` (حدد "التغطية")، ولم يعد "سقاطة الجودة".

#### تغطية الوحدة: مدمجة لكل قطعة

تقوم كل قطعة `test-unit` بطي تغطية V8 الأولية الخاصة بها، وتقوم `test-coverage` بطي النتائج الـ 16 في التقرير الذي يقرر. في كل حدث (طلب سحب، دفع، مرشح قائمة انتظار متعددة، `merge_group`، إرسال):

- تقوم كل قطعة بتشغيل المجموعة بتغطية V8 خام، وإغلاقها (`prepare-v8-coverage.mjs pack`)، وطي القطعة الأثرية المختومة إلى مجموعة جزئية واحدة (`prepare-v8-coverage.mjs merge-shard`، مع القبول والتحقق واستخدامات الطية `prepare` ) وتحميلها كـ `coverage-partial-<attempt>-<shard>`. يحمل الجزء الجزئي بيان الخام المختوم الذي تم طيه منه (`pack-manifest.json`، byte for byte). لا تقوم القطعة الخضراء بتحميل أي شيء آخر؛ لا يزال الجزء الأحمر يقوم بتحميل ملفاته الأولية بتنسيق `failed-unit-coverage-<attempt>-<shard>`؛
- تختار `test-coverage` منتج كل جزء باستخدام `select-v8-coverage.mjs <receipt> 16 partial` (أحدث محاولة للجزء، ناجحة، مع تنفيذ خطوات التغليف والدمج والتحميل: القاعدة التي تتبعها القطع الأثرية الخام، بموجب سياسة الاستلام الخاصة بها `v8-shard-partial-provenance-v1`)، وتنزيل تلك الأجزاء الـ 16 بواسطة معرف القطعة، وطيها (`prepare-v8-coverage.mjs combine`) وعرض تقرير c8 مع العتبات وسقاطة التغطية أعلاه.

فشل مغلقة. يوقف `combine` المهمة قبل تشغيل c8 عندما يكون جزء مفقود، أو أنه تم تغيير محاولة أخرى، أو تشغيل أو مرشح، (تجزئة معبأة أو خام)، أو قطعة أثرية خام تحت اسم جزء، أو ليس أحد الإيصال الذي اختاره، أو تم دمجه تحت جذر خروج آخر غير الآخرين، أو يذكر المدخلات الأولية أو البايتات أو مصادر المرشح بخلاف البيان المختوم الذي يحمله. يرفض `prepare` و `merge-shard` جزئيًا تحت اسم قطعة أثرية خام، ويجب أن تأتي كل قطعة متوقعة بتغطية مُجهزة. إن التحقق من البيان المختوم هو تصريحي: فهو يثبت أن الجزء الجزئي والبيان الذي يحمله متفقان، وليس أن الجزء الجزئي قد تم طيه من تلك الملفات الخام، لذا فإن جزء مزور ومختوم مرة أخرى مع بيان مطابق يمر، كما مرت قطعة أثرية خام مزورة من قبل. `tests/unit/build/v8-shard-partials.test.mjs` و `tests/unit/build/v8-partial-selection.test.mjs` يعلقان الرفض؛ يقوم `tests/unit/build/ci-coverage-per-shard.test.mjs` بتثبيت سير العمل وتشغيل خطواته من البداية إلى النهاية.

تم قياسها على المدى الحقيقي (46251359087 و46277472990): وزن جزئي 25-29 MB حيث كان وزن القطعة الأثرية الخام للكسرة 2.6-2.8 GB. تعمل القطعة لفترة أطول من 40 إلى 70 ثانية: يستغرق `merge-shard` من 55 إلى 90 ثانية ويستغرق التحميل الأولي الذي يستبدله 15 إلى 26 ثانية. أبطأ جزء تم قياسه باستخدام الدمج بالداخل استغرق 27.8 دقيقة، أي حوالي 7 أقل من حد `test-unit` البالغ 35 (في كل حدث). خطوة الدمج لها سقفان، لذلك يفشل الدمج المعلق في الخطوة ويظل الجزء محتفظًا بملفاته الأولية: يتم تشغيل الأمر تحت `timeout --kill-after=30s 300` داخل shell الخاص بالمهمة، ويظل `timeout-minutes` للخطوة لمدة 6 دقائق بمثابة نقطة توقف لوكيل العداء. لم يتم تشغيل سقف الوكيل وحده عند تعليق الجزء 3 من المرشح b156 (الوظيفة 142010779551، تم إلغاؤها عند حد الوظيفة بعد 30 دقيقة). الكومة الخاصة بها هي 2048 MB لكل V8 معزول: يبقى الخيط الرئيسي وما يصل إلى 4 خيوط تحقق داخل العداء 16 GB، حيث يسمح كل 8192 MB بـ 40 GB. يعود الوقت إلى `test-coverage`: لم يعد يقوم بتنزيل العناصر الخام (126-259 ثانية؛ 211 MB من الأجزاء بدلاً من 21.8 GB) ، ولم يعد يحرر قرص العداء أولاً (52-147 ثانية؛ كان لدى العداء المستضاف 87 GB مجانًا قبل تشغيل هذه الخطوة)، ولم يعد يشغل الطية الأولية، مما جعل بوابة + لتقرير Merge + تستغرق 711-764 ق؛ استغرق `combine` 26-29 ثانية.

**تغيير واحد في الأرقام.** تتوافق الطية لكل جزء مع الطية الكاملة لكل مدخلات أولية في عدد التنفيذ عند كل إزاحة لكل دالة (87.079 دالة مقارنة بهذا التشغيل، لا شيء مع عدد مختلف)، وهكذا مع البيانات والأسطر والوظائف، التي كانت متطابقة. وهي لا تتفق على كيفية تداخل النطاقات المتجاورة: تقوم مكتبة الدمج بربط النطاقات المجاورة ذات العدد المتساوي في كل خطوة، وبالتالي فإن التداخل يعتمد على الترتيب الذي تلتقي به العينات، وتحسب c8 فرعًا واحدًا لكل نطاق. في هذه المرحلة، بلغ عدد الطيات لكل جزء 1360 فرعًا مغطى و1359 فرعًا إضافيًا في المجمل: 84.86% أصبحت 84.93% (+0.07 نقطة). إنه تحول لمرة واحدة في الطريقة، وليس تشويشًا: حيث أدت إعادة ترتيب نفس المدخلات من الطية الكاملة إلى نقل عدد الفروع بنسبة 5 على الأكثر في 10838 على عينة مكونة من 159 ملفًا خامًا. سقاطة التغطية لا تتحرك بسبب ذلك: `coverage.branches` (خط الأساس 65.08، الاتجاه لأعلى) يفشل فقط عند الهبوط، و `--require-tighten` استشاري بينما `_policy.requireTighten` هو `false` (مرحلة السرعة). يتم إعادة قياس خط الأساس من خلال الإصدار، وليس من خلال هذا التغيير أبدًا.

**كيف تم تحديد التبديل.** حتى التبديل، كان دمج كل قطعة يعمل في الظل عند طلبات السحب، بجوار الطية الكاملة، وقارن `scripts/ci/compare-v8-coverage-shadow.mjs` بين الاثنين (قطعة أثرية `coverage-shadow-compare`، تم الاحتفاظ بها لمدة 14 يومًا). يتطلب `acceptable` أيضًا أن يظل إجمالي الفروع ضمن ضوضاء الطلب المقاسة (0.05% من المرجع)، والذي يتجاوزه فرق التداخل أعلاه عن طريق البناء، وبالتالي فإن معيار التبديل هو `equivalent`: نفس المدخلات والبرامج النصية والوظائف وخرائط المصدر، ونفس العدد عند كل إزاحة، والبيانات والأسطر والوظائف متطابقة. الطية الكاملة (`prepare`، والتي لا يزال `select-v8-coverage.mjs` يخدمها عندما لا يتم تسمية أي نوع) وتبقى المقارنة للاستخدام المحلي: قم بطي نفس القطع الأثرية الخام المختومة في كلا الاتجاهين وقارنها.

**الحد المعلوم.** لا يحمل الجزء الجزئي أي دليل تحويل، لذلك لا يمكن `combine` عرض تخطيط جزء من مصدر على جزء آخر: فهو يرفض الأجزاء المدمجة تحت جذور الخروج المختلفة في المقدمة (`partial-checkout-roots-differ`). يقوم المتسابقون المستضافون بالخروج تحت مسار واحد، لذلك لا تختلف الأجزاء هناك أبدًا. يقوم متغير المستودع الذي يرسل أجزاء اختبار طلب السحب إلى الفتحات المستضافة ذاتيًا (التي تم إيقاف تشغيلها منذ 28/10/2026) بتشغيلها تحت مسارات مختلفة: عند تشغيلها، تفشل وظيفة التغطية لكل طلب سحب مع هذا الرفض حتى تحمل الأجزاء الجزئية هذا الدليل (`docs/ops/RUNNER_BOX.md`).

من المعروف أن هناك حالة واحدة تغير أعداد التنفيذ: عينة على مستوى الوظيفة (بدون تفاصيل كتلة) تحمل عددًا. يقوم V8 بالإبلاغ عن الوظائف بدون تفاصيل الكتلة فقط عندما لا يتم تشغيلها مطلقًا، ولم يظهر أي منها بعدد في 171 ألف عينة دالة حقيقية؛ ومن شأن الدمج المتزايد أن يحافظ على عدد العينتين الأوليين، وبالتالي فإن النتيجة ستعتمد على العينات التي تلتقي أولاً.

### الوظيفة: `quality-extended`

وظيفة مختلطة، مع عدم وجود `continue-on-error` على مستوى الوظيفة: الخطوة التي تتجاوز `--ratchet` تفشل الوظيفة على الانحدار المقاس مقابل `quality-baseline.json`. تعتبر `check:circular-deps` وخطوة تثبيت الماسح الضوئي فقط بمثابة خطوات استشارية ( `continue-on-error: true` على مستوى الخطوة). يتم تثبيت الماسحات الضوئية الخارجية عبر `gh release download`؛ `check:secrets` يتخطى نفسه (مخرج 0) عند غياب gitleaks، بينما يفشل `check:vuln-ratchet` و `check:workflows` و `check:openapi-breaking` في الإغلاق عندما يكون قياسهم مفقودًا.

| البرنامج النصي           | التحقق من صحة                                                                                                                                                                                          | الحظر                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `check:circular-deps`    | لا توجد تبعيات دائرية (dpdm)                                                                                                                                                                           | **استشارية**                            |
| `check:bundle-size`      | حجم الحزمة لا يتجاوز الحد الأقصى؛ حجم غير قابل للقياس يفشل أيضًا                                                                                                                                        | **الحظر باستخدام --ratchet**            |
| `check:secrets`          | يتم تخطي المسح السري (gitleaks) — في حالة غياب الثنائي                                                                                                                                                 | **الحظر باستخدام --ratchet**            |
| `check:vuln-ratchet`     | لا تتراجع ثغرات التبعية (osv-scanner) عن فشل — `--ratchet` كـ INCOMPLETE (مخرج 2) إذا لم يتم قياسها                                                                                                    | **الحظر باستخدام --ratchet**            |
| `check:workflows`        | لينت سير العمل (actionlint + zizmor)؛ تفشل الماسحات الضوئية missing/broken أو التقارير غير الصالحة أو خط الأساس المفقود في حالة INCOMPLETE. تتبع النتائج الصالحة سياسة strict/advisory/ratchet المحددة | التنفيذ مطلوب؛ zizmor حجب السقاطة في CI |
| `check:openapi-breaking` | عقد API العام ضد ارتكابات الأحداث المثبتة (قاعدة دمج PR، الدفع قبل، قاعدة مجموعة الدمج؛ scheduled/manual checkout أول أصل)؛ فشل القياس المطلوب مغلقة                                                   | **الحظر باستخدام --ratchet**            |

#### تغطية الفحص السري وتاريخ Git

يقوم `check:secrets` بمسح قائمة الدليل المحدود (`SECRET_SCAN_DIRS`) بالإضافة إلى الملفات المتعقبة في جذر المستودع في دليل مؤقت. تتضمن القائمة `tests/` و `docs/`. يبقي الدليل الجذر المؤقت `node_modules/` وكل دليل آخر خارج نطاق العمل، لذا تظل البوابة داخل الميزانية الزمنية للمهمة. يفشل اختبار الانحدار عند إسقاط أحد هذه المواقع من الفحص. يتم إدراج القيم المزيفة المعروفة في تركيبات الاختبار وأمثلة التوثيق في القائمة المسموح بها بشكل فردي في `.gitleaks.toml`، ولكل منها سببها؛ لا تزال القيمة الجديدة تعتبر نتيجة.

تاريخ Git الكامل هو** لا** تم مسحها ضوئيًا وفقًا لجدول زمني. يغطي فحص شجرة عمل CI كل موقع متعقب أعلاه ويغطي فحص `--staged` قبل الالتزام الملفات المرحلية لكل التزام، ولكن لا يطالب أي منهما بالتغطية التاريخية. سيؤدي السير المتكرر لتاريخ `gitleaks git` إلى إعادة فحص كل نقطة تاريخية في كل جولة، وسيحتاج إلى خط الأساس الخاص به لتركيبات الاختبار التي تغيرت مساراتها منذ الالتزام بها، وتنمو بلا حدود مع نمو التاريخ؛ لم يتم قبول تلك التكلفة المستمرة لهذه البوابة. إذا كان هناك شك في وجود تسرب في التاريخ، فقم بتشغيل `gitleaks git` محليًا مقابل النطاق المتأثر وقم بتدوير بيانات الاعتماد.

### الوظيفة: `docs-sync-strict`

يعمل على تغيير المستندات أو التعليمات البرمجية في PRs المقبولة إلى `main` أو `release/**`. دمج الكتل عند الفشل. تعمل وظيفة `docs-gates` في `quality.yml` أيضًا على تشغيل `check:docs-all` لتلك التغييرات.

| البرنامج النصي                 | التحقق من صحة                                                                                                                                                       | الحظر                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | البوابة الوصفية التي تدير البوابات الفرعية الستة أدناه بالتسلسل                                                                                                     | نعم                        |
| ↳ `check:docs-sync`            | تناسق إصداري CHANGELOG و OpenAPI، ومرايا `llm.txt` صارمة عندما يقوم PR بتحرير الجذر، وعمليات فحص المرآة الكاملة في وضع التحرير                                      | نعم                        |
| ↳ `check:docs-counts`          | الأعداد النثرية (عدد مقدمي الخدمة، عدد الهجرة، وما إلى ذلك). وضعان: `pr` في الميزة PRs و `release` في مكان آخر — راجع "القيم المشتقة" أدناه                         | نعم                        |
| ↳ `check:env-doc-sync`         | يتم توثيق كل env var في `.env.example` في جدول المستندات، والعكس صحيح                                                                                               | نعم                        |
| ↳ `check:deprecated-versions`  | إصدارات الأعلام المنسوبة صراحةً إلى OmniRoute (3.6.x والإصدارات الأقدم). يتجاهل التواريخ.                                                                            | فقط مع `--strict`          |
| ↳ `check:doc-links`            | روابط تخفيض السعر الداخلية في المستندات تتحول إلى ملفات حقيقية (نموذج `[text]`/`(path)` )                                                                           | نعم                        |
| ↳ `check:fabricated-docs`      | توجد المسارات وenv vars وأوامر CLI وأسماء الخطافات ومسارات الملفات المذكورة في المستندات في قاعدة التعليمات البرمجية. بوابة صلبة عبر `--strict`؛ فشل ناعم بدون علم. | نعم (عبر `--strict` في CI) |
| `check:cli-i18n`               | مفاتيح CLI `t()` موجودة في `bin/cli/locales/en.json` (كلا الوضعين)؛ تكافؤ pt-BR / zh-CN / zh-TW مع `en.json` في وضع التحرير فقط                                     | نعم                        |
| `check:openapi-coverage`       | تغطي مواصفات OpenAPI على الأقل أرضية متصاعدة من الطرق الحقيقية                                                                                                      | نعم                        |
| `check:openapi-security-tiers` | تتوافق التعليقات التوضيحية لطبقة الأمان في `openapi.yaml` مع تصنيفات `routeGuard.ts`                                                                                | **الحظر (اتجاه واحد)**     |
| `check:openapi-routes`         | كل مسار في `openapi.yaml` يتحول إلى `route.ts` حقيقي (مضاد للهلوسة)                                                                                                 | نعم                        |
| `check:docs-symbols`           | كل مرجع `/api/...` في `docs/**/*.md` يتحول إلى `route.ts` حقيقي (مضاد للهلوسة)                                                                                      | نعم                        |
| `i18n translation drift`       | مرايا `docs/i18n/**` مقابل `.i18n-state.json` — استشارية بشأن PRs (يتم تحديث المرايا بواسطة موجة الترجمة)، صارمة عند الدفع والليل                                   | **استشارية** على PRs       |

#### مرايا الترجمة هي ملفات مشتقة (وضع PR مقابل وضع الإصدار)

موجة الترجمة (`docs/i18n-*` / `chore/i18n-*`، بما في ذلك `i18n-mirror-refresh.yml` المجدولة) وتحديث الإصدار يعيدان كتابة المرايا المترجمة و `.i18n-state.json`. ميزة PRs التي تغير الجذر `llm.txt` تلتزم أيضًا بنسخها الميكانيكية. تحل البوابات المرآة وضعها من خلال `scripts/check/lib/gateMode.mjs` بهذا الترتيب، `--mode=pr|release`، `OMNIROUTE_GATE_MODE`، ثم حدث Actions. يتم التشغيل المحلي افتراضيًا على `release`.

- يقوم `check:docs-sync` بتشغيل كل فحص في وضع الإصدار. يتحقق وضع PR من إصدارات package.json/OpenAPI وعناوين الجذر CHANGELOG والمستندات التي تم استبدالها. يقوم الفرع الرئيسي المُعلن ككاتب ترجمة في `config/quality/derived-paths/*.json` بإجراء فحوصات المرآة بدقة. يقوم PR الذي يحرر `llm.txt` أو نسخه بإجراء فحص `llm.txt` الصارم، بينما يقوم PR الذي يحرر مرايا CHANGELOG المترجمة بإجراء فحص CHANGELOG الصارم. تستخدم كلتا وظيفتي المستندات الأصل الأول لالتزام دمج Actions PR كقاعدة فرق. عندما يقوم PR بتغيير الجذر `llm.txt`، قم بتشغيل `node scripts/i18n/sync-llm-mirrors.mjs` والتزم بمخرجاته مع تغيير الجذر. بالنسبة لـ PRs الأخرى، يتحمل فحص الاتساق انحراف `llm.txt` الموروث عند وجود كل مرآة، ويحتفظ بفاصل `---` الخاص به ويحمل إما الجسم الجذري أو الجسم الذي تشترك فيه معظم المرايا.
- يسمح `check:pr-derived-paths` بهذه النسخ الميكانيكية إلى جانب تغيير الجذر `llm.txt` عندما تتطابق النسخ الملتزمة مع مخرجات الناسخة من الإصدارات الأساسية، بما في ذلك رؤوس الإعدادات المحلية الخاصة بها. تتبع الترجمات الأخرى قواعد الأسرة المشتقة الحالية.
- يقوم خطاف الالتزام المسبق بتشغيل `check-docs-sync.mjs --mode=pr` لأن التشغيل المحلي العادي يكون افتراضيًا في وضع التحرير، حيث ستمنع المرآة القديمة الموروثة من القاعدة كل التزام لاحق حتى يتم تشغيل موجة الترجمة. تنطبق نفس القاعدة على أي بوابة مدركة للوضع يتم تشغيلها بواسطة خطاف Husky، حيث يمر الخطاف `--mode=pr` ويتم تشغيل وضع التحرير لتوفير الحكم الصارم.
- اختبارات وحدة المحتوى المرآة (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) يؤكد وضع إصدار — على كل لغة. يؤكد وضع PR فقط على المرايا الحالية مع المصدر الإنجليزي وفقًا لـ `.i18n-state.json` (تجزئة الملف بالكامل، أو تجزئة القسم المسجل لقسم دبابيس الاختبار) ويتخطى المرايا القديمة لسبب ما. يتم تشغيل عمليات التحقق من مصدر `target_hash` لكل لغة في كلا الوضعين. الحداثة هي لكل `##` بالإضافة إلى قسم مساحة، وحدة تجزئات `run-translation.mjs` ؛ قسم طويل (مخزون بوابة هذا الملف هو حوالي نصفه) يعني أن أي تعديل فيه يترك تلك المرايا قديمة، وتتخطى تأكيدات وضع العلاقات العامة الخاصة بها حتى الموجة التالية. المرساة التي لم يعد المصدر الإنجليزي يحتوي عليها تعود إلى مقارنة الملف بأكمله.
- `i18n translation drift` — استشارية بشأن PRs، صارمة بشأن الدفع، ليلاً وقطع الإصدار، لذلك لا يمكن شحن المرآة التي لا معنى لها في الإصدار.

`scripts/i18n/sync-llm-mirrors.mjs` (الذي تم تصديره أيضًا كـ `syncLlmMirrors()`، مع `--dry-run`) يعيد كتابة مرايا `llm.txt` في PR التي تغير مصدرها. يتم أيضًا تشغيل تحديث الإصدار وموجة الترجمة و `i18n-mirror-refresh.yml` المجدولة. يكتشف التحديث المجدول الانحراف الموروث من خلال التشغيل الجاف ويقوم بمزامنة النسخ قبل `check:docs-all`.

يتم إنشاء اثني عشر README SVGs تحت `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` يجددهم جميعًا). يحتوي كل منها على اختبار وحدة مقارنة البايت (`tests/unit/docs/readme-*-svg.test.ts`، job `test-unit`) الذي يفشل عندما يكون الملف الملتزم قديمًا في وضع الإصدار؛ في PR، يحكم `check:generated-artifacts` على SVG ويحرر PR ويترك انحراف القاعدة لتحديث الإصدار (راجع [الملفات التي تم إنشاؤها وخطوط الأساس المشتقة](#generated-files-and-derived-baselines-written-at-release) ) يقرأ — و `check:docs-counts` الأرقام الأساسية من عقد `<text>` الخاصة بهم — وهذا هو السبب في أن الخطوة التفصيلية تحافظ على كل سلسلة محددة في الملف على أنها `<text>` غير مرئية. يقرأ فحص الأرقام الأساسية SVG الملفات المدرجة في `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg` و `free-tier-budget.svg` و `promise-pillars.svg` و `comparison-table.svg` و `cli-terminal.svg` و `tier-cascade.svg` بالإضافة إلى `public/images/tier-flow-dark.svg` و `tier-flow-light.svg`؛ كما تقرأ المطالبات المجانية للأبد وإدخال الكتالوج والتجميع المتكرر وعوامل التسجيل `promise-pillars.svg` و `free-tier-budget.svg` و `strategies-grid.svg`. الأعداد التي ترسمها هذه المولدات (إجمالي الموفر، وأدوات MCP، واستراتيجيات التوجيه، وموفري الخدمات المجانية إلى الأبد، ...) تأتي من لقطة الحقائق `docs/reference/derived-facts.json` حتى `scripts/docs/readmeFacts.mjs`، وليس من القيم الحرفية، لذا فإن إعادة إنشاء رسم تخطيطي على أي فرع يؤدي إلى إعادة إنتاج الملف الملتزم. `free-tier-budget.svg` يرسم صفوفه من نفس اللقطة (`code.freeTierBudget`، يلخص الكتالوج سجلات مسبار الحقائق)، وبالتالي فإن التغيير إلى `FREE_MODEL_BUDGETS` يصل إلى البطاقة في التحديث التالي بدلاً من تحويل CI اللون الأحمر.

### القيم المشتقة: أوضاع بوابة `pr` و `release`

الميزة PR لا تكتب أبدًا قيمة تعتمد على حالة قاعدتها: الموفر، والترحيل، وأداة MCP وعدد الاستراتيجيات، وأرقام README SVG، ولقطات الحقائق. تقوم خطوة واحدة بإعادة حساب كل منهم، `npm run release:refresh-derived`، الذي يتم تشغيله من خلال الإصدار ومن خلال التحديث المشتق ليلاً PR. لذا** بين الإصدارات، تكون القاعدة خلف الكود المباشر حسب التصميم** ، وستكون البوابة أو الاختبار الذي يقارن الشجرة بالرمز المباشر باللون الأحمر في كل PR بعد أن يقوم الأخ بإضافة موفر. وبالتالي فإن البوابات التي تحكم على القيم المشتقة تعمل في أحد الوضعين، ويتم حلها بواسطة `scripts/check/lib/gateMode.mjs` (المباراة الأولى تفوز):

1. `--mode=pr|release` في سطر الأوامر؛
2. متغير البيئة `OMNIROUTE_GATE_MODE` (`pr` أو `release`) ؛
3. تلقائي، من حدث GitHub Actions: `pull_request` الذي ليس رأسه `release/v*` أو `merge_group` أو يُدفع إلى `omni-queue/**` → `pr`؛ كل شيء آخر (الدفع، الجدول الزمني، الإرسال، الإصدار PR `release/v* → main`، أي تشغيل محلي) → `release`.

ما يفشل `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) في كل وضع:

| وضع       | فشل                                                                                                                                                                                                                                                                                                                                                           | يحتاج إلى الحقائق الحية |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `release` | كل فحص، مساواة صارمة مع الحقائق التي تم جمعها من الشجرة (السلوك الذي اتبعته البوابة دائمًا): العدد القديم، الإصدار، أرضية التغطية أو رقم SVG هو انحراف STRICT                                                                                                                                                                                                  | نعم                     |
| `pr`      | فقط ما فعله التغيير، اختلف مع قاعدة PR مع نفس مستخرجي المطالبات: (1) قيمة مُدارة لم تكن موجودة في القاعدة لهذا الشيك والملف (" قام PR بتحرير رقم مُدار — استعادة السطر إلى النص الأساسي")؛ (٢) دعوى مطلوبة حملت القاعدة وفقد الرأس. تعمل ثوابت المحتوى التي لا تحتاج إلى حقائق كما هو الحال في وضع الإصدار؛ يتم إدراج عمليات التحقق الخاصة بالإصدار فقط وتخطيها | لا                      |

تحمل ملفات تعليمات الوكيل** لا** العدد المشتق على الإطلاق: `AGENTS.md` و `llm.txt` (ونسخها `docs/i18n/*/llm.txt` ) و bs `AGENTS.md` fork و `open-sse/services/AGENTS.md` `src/shared/constants/agentSkills.ts` و `skills/README.md` وكل `skills/*/SKILL.md` يشير إلى المصدر (على سبيل المثال `ROUTING_STRATEGY_VALUES` في `src/shared/constants/routingStrategies.ts`) وإلى `npm run facts` بدلاً من ذلك. يفشل "لا توجد أعداد مشتقة (ملف تعليمات الوكيل...)" في العد هناك (الموفرون، وعمليات الترحيل، وأدوات ونطاقات MCP، واستراتيجيات التوجيه، وعوامل التسجيل، وحزم الأوضاع) في كلا الوضعين، لذلك لا يتعين على تحديث الإصدار أبدًا إعادة كتابة ملف التعليمات.

في وضع `pr` قد تقوم فروع الكاتب بتحرير القيم المُدارة: `chore/derived-*` (التحديث الليلي PR) و `release/v*` وموجات الترجمة `docs/i18n-*` و `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). لا يتم الحكم على دفعات قائمة الانتظار (`merge_group`، Mergify Drafts، `omni-queue/**`) مرة أخرى: فهي تجمع PRs البوابة التي تم الحكم عليها بالفعل واحدة تلو الأخرى.

رموز الخروج: `0` clean · `1` STRICT الانجراف (أو الانجراف الناعم مع `--strict`) أو انتهاك القيمة المُدارة · البنية التحتية `2` — تعذر جمع حقائق الكود (فشل مسبار tsx أو انتهت مهلته؛ المهلة هي `OMNIROUTE_FACTS_TIMEOUT_MS`، الافتراضي 600000 مللي ثانية) أو، في CI، لا يمكن حل قاعدة PR diff. إن المخرج 2 لا يمثل أبدًا اختلافًا في الوثائق: أعد تشغيل المهمة أو أصلح البيئة.

حيث يعمل كل وضع:

| أين                                                                                             | وضع                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ميزة PR — `ci.yml` job `docs-sync-strict` و `quality.yml` step "دقة المستندات"                  | `pr` (تلقائي)؛ تمر المهمة بالقاعدة كـ `BASE_SHA` وتتحقق من خلال `fetch-depth: 2`                                                                                                                           |
| `merge_group`، مرشحو `omni-queue/**`، قائمة البوابات الكاملة لقطار الدمج                        | `pr`                                                                                                                                                                                                       |
| قم بتحرير PR (`release/v* → main`) والدفعات وعمليات التشغيل المجدولة واليدوية                   | `release`                                                                                                                                                                                                  |
| الإصدار-الأخضر (`scripts/quality/validate-release-green.mjs`)                                   | يتم تشغيل عناصر HARD باستخدام `OMNIROUTE_GATE_MODE=pr` ("هل انكسرت القاعدة؟")؛ يقوم عنصر DRIFT `derived-refresh` بتشغيل `npm run release:refresh-derived -- --check` (عرض صارم، ولا يفتح أبدًا قاعدة حمراء) |
| الإصدار (مرحلتا `/generate-release` 0a و1؛ أسلاك المهارات عبارة عن تغيير منفصل معتمد من المالك) | `npm run release:refresh-derived` يكتب الملفات المشتقة؛ يتم تشغيل الشيكات الخاصة بإصدار PR في وضع `release`                                                                                                |
| `nightly-derived-refresh.yml` (يوميًا، أعلى `release/vX.Y.Z`، تم تخطيه تحت تجميد الإصدار)        | `npm run release:refresh-derived -- --profile=nightly`; على فرق فإنه يبقي ONE PR مفتوحًا من `chore/derived-refresh`؛ لا يدمج أبدا                                                                           |

الأوامر وراء ذلك:

- `npm run facts` بطباعة كل رقم مشتق كـ JSON (`scripts/release/facts.mjs`). يطبع `--key=code.mcpTools` قيمة واحدة، ويقرأ `--snapshot` اللقطة المخصصة بدلاً من الشجرة الحية. خروج 2 عندما لا يمكن جمع الحقائق.
- يعيد `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) حساب الملفات المشتقة في مسار واحد، بهذا الترتيب (معرفات الخطوة لـ `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`)، `facts` (اللقطة)، `docker-pulls`، `numbers` (يتم تطبيق خطة إعادة كتابة بوابة العد على المستندات، ثم نقلها إلى مرايا `docs/i18n/` الخاصة بها)، `readme-diagrams`، `skills` (تم إنشاء `SKILL.md`) ، `e2e-timings` (تم تخطيه حتى يتم شحن الشجرة `syncE2eTimings`) ، `ui-keys` (تم إسقاط مفاتيح prunes `en.json`، وباستخدام `--rewritten-since=<ref>` — الافتراضي، يعيد `origin/main` — إعادة كتابة القيم الإنجليزية منذ الإصدار الأخير؛ تتم ترجمة القيم في نفس التشغيل بواسطة الواجهة الخلفية التي تم تكوينها في البيئة أو في `.env` (`OMNIROUTE_TRANSLATION_*`، تتم قراءة هذه المفاتيح فقط) أو بواسطة محرك Google. بدون واجهة خلفية، لا يكتب أبدًا علامات `__MISSING__` : يفشل ملف تعريف الإصدار، ويتخطى المفاتيح ليلًا، ويكتبها `--allow-untranslated` عن قصد)، `llm-mirrors` و `verify-generated` (بعد الكتابة، يجب أن يمر `check:generated-artifacts` و `check:agent-skills-sync` في وضع التحرير؛ يتم تخطيهما في `--check` وعندما يتركه `--only` ؛ الفشل هو المخرج 2). خطوة `changelog` هي الاشتراك (`--with-changelog`، ملف تعريف الإصدار فقط). `--profile=nightly` لا يمس أبدًا مطالبة الإصدار. مع `-- --check` لا يكتب شيئًا ويخرج 1 عندما يتغير أي ملف أو عندما تحتاج القيمة المُدارة إلى تعديل يدوي (سرد كليهما)؛ خروج 2 على فشل البنية التحتية. `--json` يطبع النتيجة كـ JSON. تقوم خطوة `docker-pulls` بجمع عدد عمليات السحب لـ `diegosouzapw/omniroute` و `cheaperinference/omniroute` على Docker Hub وتكتب الشارة المنسقة إلى `docs/badges/docker-pulls.json`. يتم تخطي الخطوة في `--check`، ويستمر التحديث مع الحفاظ على أي ملف شارة موجود سليمًا في حالة فشل طلب Docker Hub.
- `docs/reference/derived-facts.json` هي لقطة للحقائق التي تم استخدامها في آخر تحديث. فقط التحديث يكتب ذلك. تقرأه مولدات README SVG، وتقارن اختبارات وحدة PR-time المستندات الملتزم بها والملفات التي تم إنشاؤها معها — أبدًا مع الكود المباشر. المقارنة المباشرة الوحيدة للمجموعة هي "تحديث الإصدار يغلق الدورة" في `tests/unit/check-docs-counts-sync.test.ts`: مع الحقائق المباشرة، لا تترك خطة إعادة كتابة التحديث المطبقة في الذاكرة أي انحراف STRICT ولا يتم الإبلاغ عنه، وإعادة التخطيط لا تغير شيئًا.

لإعادة الإنتاج محليًا (التشغيل المحلي هو `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

بدون قاعدة قابلة للحل (لا يوجد `BASE_SHA`/`BASE_REF`، لا يوجد `origin/release/v<version>` محلي) يطبع تشغيل `pr` المحلي تحذيرًا ويتخطى الفرق بدلاً من الفشل.

### الوظيفة: `i18n-ui-coverage`

| البرنامج النصي                   | التحقق من صحة                                                                                                                                                                                  | الحظر                 |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `check-ui-keys-coverage` (مضمنة) | تغطية مفتاح UI i18n هي ≥ 65%                                                                                                                                                                   | نعم (كلا الوضعين)     |
| `check:ui-icu`                   | يتم تجميع كل رسالة من كل كتالوج UI باستخدام `IntlMessageFormat`                                                                                                                                | نعم (كلا الوضعين)     |
| `check-ui-value-drift` (مضمنة)   | الإنجليزية المعاد كتابتها** قيمة** لا يترك أي ترجمة قديمة وراءه                                                                                                                                | نعم (وضع التحرير فقط) |
| `check-new-key-coverage` (مضمنة) | أ** جديد** تتم ترجمة مفتاح اللغة الإنجليزية في كل لغة — ويتم رفض علامة `__MISSING__:`                                                                                                          | نعم (وضع التحرير فقط) |
| `check-key-completeness` (مضمنة) | كل كتالوج UI (ومع `--catalog=cli`، كل كتالوج CLI ) يحمل بالضبط مجموعة مفاتيح `en.json` الخاصة به؛ في وضع `pr`، يتم تغيير كل كتالوج PR ضد نفسه عند قاعدة الدمج                                  | نعم (كلا الوضعين)     |
| `check-translation-ratio`        | يجب ألا تتجاوز نسبة الترجمة الحقيقية لكل لغة (متطابقة مع اللغة الإنجليزية / العنصر النائب / الأوراق المفقودة خارج القائمة المسموح بها) `config/quality/i18n-translation-baseline.json` + slack | نعم (وضع التحرير فقط) |

تحتاج إلى `fetch-depth: 0` — حيث تختلف بوابة انجراف القيمة `en.json` عن قاعدة الدمج.

**وضعين (منذ 2026-11-13).** تضيف ميزة PR أو تعيد كتابة المفاتيح في `en.json` (و `bin/cli/locales/en.json`) ولا تلمس أي لغة أخرى؛ `check:pr-derived-paths` (job `pr-test-policy`, Family `config/quality/derived-paths/translation.json`) يفشل في ميزة PR التي تفعل ذلك. يتم إكمال اللغات الأخرى مرة واحدة لكل إصدار بواسطة `release:refresh-derived`، الذي يستدعي `syncUiKeys()` في `scripts/i18n/sync-ui-keys.mjs` (إضافة المفاتيح المفقودة، تقليم المفاتيح المسقطة، وضع علامة على ترجمات اللغة الإنجليزية المعاد كتابتها باستخدام `rewrittenSinceRef`، ترجمة)، أو عن طريق موجة الترجمة. تقرأ البوابات الوضع من `scripts/check/lib/gateMode.mjs`: في وضع `pr` (ميزة PRs، `merge_group`، `omni-queue/**`) بوابات وضع التحرير فوق print `SKIP reason=pr-mode` والخروج 0؛ في وضع `release` (الإصدار PR، يدفع إلى `main`، `workflow_dispatch`، عمليات التشغيل المحلية) يكونون صارمين كما كان من قبل، وفي الإصدار PR يحصل الأشخاص الذين يدركون الفرق على `BASE_REF=origin/main`، لذا فهم يحكمون على كل مفتاح تمت إضافته أو إعادة كتابته في الدورة. قم بمعاينة حكم الميزة-PR محليًا باستخدام `--mode=pr`.

لا يتم تخطي PR الذي لا يزال يغير كتالوجات الإعدادات المحلية في وضع `pr` (موجة ترجمة، تحديث الإصدار، إصلاح للترجمة فقط): يحكم `check-key-completeness` على كل كتالوج تم تغييره مقابل نفس الكتالوج في قاعدة الدمج (`scripts/i18n/lib/touched-catalogs.mjs`) ويفشل في مفتاح فقد الكتالوج، أو يفتقر إلى مفتاح `en.json`، أو تحولت ترجمة حقيقية إلى علامة `__MISSING__:` أو إلى نص إنجليزي، أو قيمة لم تعد تستكمل placeholders/tags لسلسلة إنجليزية لم PR لا تلمس. يجب أن يحمل الكتالوج الجديد في PR مجموعة مفاتيح `en.json` بأكملها. يغطي ذلك، بالنسبة للكتالوجات التي تلامس PR، ما ستشاهده بوابات النسبة وتكافؤ CLI.

تتبع اختبارات وحدة التكافؤ المحلية (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) نفس الأوضاع من خلال `tests/_helpers/localeParityMode.ts`: في وضع `pr` فإنها تتخطى تأكيدات تكافؤ المفاتيح وتترك للإصدار تحديث تكافؤ العنصر النائب للمفاتيح التي تغيرت اللغة الإنجليزية منذ قاعدة الدمج (كل مفتاح عندما لا يمكن لوظيفة اختبار الوحدة قراءته). ذلك المساعد هو** فقط** الوضع المعتمد - التخطي المشروط: `check:test-masking` يحسب `.skip(` و `{ skip: true }` ولكن ليس `{ skip: "<reason>" }` المحسوب الذي يعيده، لذلك يقوم `tests/unit/locale-parity-mode.test.ts` بتثبيت قائمة الاختبارات المسموح باستخدامها — إضافة واحد هو تعديل تمت مراجعته لتلك القائمة.

#### `check-ui-value-drift` — بوابة الترجمة التي لا معنى لها

يلتقط انحدار i18n الوحيد الذي لا تستطيع البوابات الأخرى رؤيته من الناحية الهيكلية: تتم إعادة كتابة القيمة الإنجليزية وتبقى الترجمات المشتقة من اللغة الإنجليزية _السابقة، لذلك يستمر المستخدمون غير الإنجليزيين في قراءة النسخة ذات الكلمات الواثقة والتي أصبحت الآن خاطئة.

تم شحن هذا بشكل حقيقي. تمت إعادة كتابة `oauthModal.googleOAuthWarning` عندما وصل مساعد تسجيل الدخول Antigravity (#5203) ؛** 39 من 43 منطقة** احتفظ بنص يخبر المشغلين "بنسخ URL الكامل ولصقه أدناه" — وهو تدفق لا يمكن إكماله لهذا المزود. لقد مرت دون أن يلاحظها أحد حتى #8463 للأسباب التالية:

- `sync-ui-keys` يقوم فقط بملء المفاتيح الموجودة** غائب** ، أبدا تلك التي** قديمة** ;
- تحسب `check-ui-keys-coverage` _التواجد_ الرئيسي، لذلك يتم تصنيف الترجمة القديمة على أنها مغطاة؛
- `check-translation-drift` يتتبع مرايا وثائق `docs/i18n/<locale>/**.md` — ولا يقرأ `src/i18n/messages/*.json` أبدًا. يتم تشغيله في job `docs-sync-strict`: استشاري بشأن PRs، صارم بشأن الدفع والليل؛ تعمل موجة الترجمة على تحديث المرايا، وليس ميزة PR.

**علمًا بالفرق، وليس مدعومًا بخط الأساس.** إنه يقارن `en.json` عند قاعدة الدمج بشجرة العمل؛ مقابل كل مفتاح تغيرت قيمته الإنجليزية، فإن أي لغة لا تزال تحتوي على ترجمة لم تمسها تصبح قديمة. هذا عمدا** تجميد الديون الموجودة مسبقا** لا يمكن — a diff الكشف عن اللغة الإنجليزية القديمة التي جاءت منها الترجمة القديمة، لذا فإن البوابة تحكم فقط على ما يمسه التغيير الحالي. البديل (خط أساس التجزئة لكل مفتاح) سيكلف ملفًا تم إنشاؤه ~ 600 KB، 3 × وهو أكبر خط أساس موجود، ويتم تشغيله على كل i18n PR.

طريقتان لإرضائه:

1. قم بتحديث الترجمات المتأثرة، أو
2. اضبطهم على `__MISSING__:<new english>` — في وقت التشغيل ثم يخدم اللغة الإنجليزية المصححة (`src/i18n/request.ts::deepMergeFallback`، #7258) وقوائم الانتظار الرئيسية للترجمة.

إذا كانت السلسلة** معنى** تغيرت، تفضل** إعادة تسمية المفتاح** : لا يمكن للمفتاح الجديد أن يرث ترجمة قديمة. هذا هو النمط المستخدم #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

يتم الخروج من 0 باستخدام `SKIP reason=base-unresolved` عندما لا يمكن قراءة الكتالوج الأساسي (استنساخ سطحي بدون المرجع الأساسي)، مما يعكس `check-openapi-breaking`. وضع الإصدار فقط: ميزة PR تعيد كتابة اللغة الإنجليزية وتتوقف عند هذا الحد؛ يشير تحديث الإصدار إلى الترجمات التي تركها خلفه (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, نفس `findStaleTranslations`).

### الوظيفة: `i18n`

مصفوفة التحقق من صحة i18n الكاملة (وظيفة واحدة لكل لغة). الوظيفة بأكملها استشارية.

| البرنامج النصي                  | التحقق من صحة          | الحظر                                                  |
| ------------------------------- | ---------------------- | ------------------------------------------------------ |
| `validate_translation.py quick` | اكتمال الترجمة لكل لغة | **استشارية** (`continue-on-error: true` على العمل كله) |

### الوظيفة: `pr-test-policy`

يعمل على طلبات السحب فقط.

| البرنامج النصي         | التحقق من صحة                                                                                                                             | الحظر |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| `check:pr-test-policy` | PRs التي تغير كود الإنتاج في `src/` أو `open-sse/` أو `electron/` أو `bin/` يجب أن تتضمن أو تقوم بتحديث الاختبارات (Hard Rule #8)         | نعم   |
| `check:test-masking`   | لا تؤدي ملفات الاختبار التي تم تغييرها إلى تقليل عدد التأكيدات الصافية أو إضافة حشوات `assert.ok(true)`                                   | نعم   |
| `check:pr-evidence`    | يستشهد جسم PR بأدلة test/VPS على التغيير (يعمل على أتمتة القاعدة الصارمة #18 عن طريق الاستيلاء على نثر PR — الهش، راجع الأعمال المتراكمة) | نعم   |

### الوظيفة: `test-vitest`

يعمل بعد `build`. دمج الكتل عند الفشل.

| جناح             | التحقق من صحة                                             | الحظر                                                                                                             |
| ---------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | خادم MCP، autoCombo، ذاكرة التخزين المؤقت — vitest runner | نعم                                                                                                               |
| `test:vitest:ui` | اختبارات مكون UI — vitest runner                          | **الحظر** يتم استبعاد حالات الفشل الموجودة مسبقًا — بشكل صريح في `vitest.config.ts`؛ الإخفاقات الجديدة تفشل المهمة |

### الوظيفة: `test-doc-pinned`

يتم تشغيله بناءً على طلب سحب بدون رمز يغير المستندات أو كتالوجات الرسائل (`code != 'true'` و `docs == 'true'` أو `i18n == 'true'`). يتم دمج الكتل عند الفشل (شرط القبول `pr-without-code`، الذي يعكس `if` الخاص بالوظيفة).

مثل هذه PR تتخطى وظائف الوحدة و Vitest والتكامل، لكن بعض الاختبارات تقرأ مستندًا أو كتالوجًا كملف (`AGENTS.md`، `docs/ops/OMNI_QUEUE.md`، `docs/openapi.yaml`، `src/i18n/messages/en.json`). حتى 28/11/2026، تم تشغيلهم فقط في دفعة قائمة الانتظار المتعددة، حيث أدى كسر أحد المستندات PR إلى تحويل الدفعة بأكملها إلى اللون الأحمر.

| البرنامج النصي                                | يفعل                                                                                                                                 |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | يسرد ملفات الاختبار المتعقبة التي تحمل اسم مستند أو كتالوج تم تغييره، أو دليل يحتوي عليه                                             |
| `scripts/quality/run-doc-pinned-tests.mjs`    | تشغيل تلك القائمة بأوامر `test:unit:ci:shard` و `test:integration:ci` و `test:vitest` و `test:vitest:ui`، والقراءة من `package.json` |

تتم قراءة الملفات التي تم تغييرها من التزام دمج طلب السحب، الأصل الأول مقابل الدمج (`git diff --name-only --no-renames HEAD^1 HEAD`): ما يتغير PR أعلى الطرف الأساسي، مع كلا المسارين لإعادة التسمية. لا تذكر الوظيفة أي حدث SHA ولا تجلب أي شيء، وتفشل إذا لم يكن السحب عبارة عن دمج بين أصلين.

يقوم الاختبار بتسمية الملف عن طريق مسار حرفي، أو عن طريق استيراد (نسبي، أو من خلال الأسماء المستعارة `@/` و `@omniroute/open-sse/` )، أو عن طريق قالب مع الاستيفاء، والذي يتم احتساب دليله الثابت ( أسماء `docs/i18n/${locale}/...` `docs/i18n`). يتم اتباع مستوى واحد من المساعدين: وحدة غير اختبارية ضمن `tests/` أو `scripts/` تقوم بتسمية الملف الذي تم تغييره، وتثبت كل اختبار يستورده أو يسمي مساره. يخطئ التحديد في جانب إجراء الاختبار. يتم إدراج الملف الذي لا تجمعه أي مجموعة من هذه المهمة (مواصفات e2e، اختبار لحزمة فرعية) في ملخص الوظيفة ولا يتم تشغيله.

التحديد الفارغ ينهي المهمة قبل أي تثبيت. باستخدام الكود الموجود في الفرق، يتم تخطي المهمة: تقوم وظائف الوحدة و Vitest والتكامل بتشغيل كل اختبار.

ما لا يزال التحديد غير قادر على رؤيته، وبالتالي لا يزال يعمل فقط في الدُفعة:

- مستند تم التوصل إليه من خلال وحدتين مساعدتين أو أكثر (مساعد مساعد)؛
- مستند تتم قراءته بواسطة برنامج نصي يولده الاختبار دون تسمية مسار البرنامج النصي باعتباره حرفيًا، أو بواسطة وحدة ضمن `src/` أو `open-sse/` يستوردها الاختبار.

### سير العمل الليلي (المجدول، الاستشاري)

تعمل هذه وفقًا لجدول cron (و `workflow_dispatch`) ، ولا تعمل أبدًا على PRs. كلها استشارية.

| سير العمل              | التحقق من صحة                                                                                                                            | الحظر        |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | اختبارات خاصية التحقق السريع من خلال عدد مرات التشغيل العالية + العشوائية                                                                | **استشارية** |
| `nightly-resilience`   | بوابة نمو الكومة، حقن خطأ الفوضى، k6 load/soak                                                                                           | **استشارية** |
| `nightly-llm-security` | حارس حقن موجه (وضع الحظر) تحقيقات + garak (تم تخطيه بدون سر المزود)                                                                      | **استشارية** |
| `nightly-schemathesis` | عقد OpenAPI التشويش (التخطيط) ضد OmniRoute المباشر باستخدام انتهاكات مواصفات أسطح `docs/openapi.yaml` — / 500s غير المعالجة (Fase 8 B.4) | **استشارية** |
| `nightly-mutation`     | تؤكد درجة اختبار طفرة سترايكر على سطح الوحدة السريعة — للطفرات الباقية على قيد الحياة بشكل ضعيف                                          | **استشارية** |
| `nightly-compat`       | مصفوفة توافق محرك العقدة عبر نطاقات `engines.node` المدعومة                                                                              | **استشارية** |

يقوم Release-Green (`nightly-release-green.yml`) أيضًا بتشغيل `check:fresh-install-natives` في عمليات المسح المجدولة، وليس بضغطة واحدة أبدًا. إنه يحل تبعياتنا المعلنة بالطريقة التي يعمل بها `npm install -g omniroute`، بدون ملف القفل أو `overrides`، ولا يقوم بتنزيل أي حزمة. الحزمة الأصلية التي يتم حلها لإصدارات متعددة هي HARD. يتم إدراج الحزمة الأصلية الأحدث من `package-lock.json` فقط. عندما لا يتم حل npm، يتم الإبلاغ عن العنصر كـ DRIFT، `not measured`.

يحتفظ `tests/unit/build/package-rehearsal-contract.test.ts` `ci.yml` و `preview-artifact.yml` وRelease-Green و `preflight-build.sh` على الحزمة التي تشحنها `npm-publish.yml` : نفس البرامج النصية التي تغير محتواها، بنفس الترتيب، ونفس خيارات التمهيد. يقوم `check:pack-boot` بإنشاء أوامر CLI لحزمته الخاصة ثم يستعيد الملفات المخصصة.

يتم تسجيل الخطوط الأساسية للأداء (الكومة، TTFB، وقت البناء)، وليست مسورة: راجع [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## مرحلة السرعة (2026-08-30 → v4.0 LTS): تم تخفيف كل خط أساس بنسبة 20%

قرار المالك (2026-08-30): حتى إتمام عملية التقسيم إلى وحدات في الإصدار v4.0، أصبحت سرعة
الإصدار أهم من الحفاظ على حد الدين التقني. تم تخفيف كل خط أساس رقمي بنسبة 20% في عملية واحدة
قابلة للتدقيق، وتم تحديد المرحلة في `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| ما الذي تغيّر                                                                                                                                                                                                                         | المكان                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — تم ضرب أعداد القيم الأقل أفضل في 1.2، وقسمة النسب المئوية الأعلى أفضل على 1.2 (تم الإبقاء على حد التغطية الأدنى 60، وتظل `eslintErrors` تساوي 0، بينما أصبحت `eslintWarnings` تساوي 20% من عدد الإخمادات المجمّد) | `quality-baseline.json` (تسرد ملاحظة `_relax_velocity_2026_08_30` كل قيمة قبل → بعد)                   |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                     | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| تم ضرب حدود `cap` و`testCap` وكل سطر من `frozen[*]` / `testFrozen[*]` في 1.2                                                                                                                                                         | `file-size-baseline.json`                                                                              |
| تم ضرب أعداد كل ملف / كل رمز TypeScript في 1.2                                                                                                                                                                                       | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` من 36 إلى 30                                                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                             |
| يصبح `--require-tighten` استشارياً عندما تكون قيمة `_policy.requireTighten === false`                                                                                                                                                 | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| يتوقف التشغيل الليلي لـ `bank-ratchet-shrinks` مؤقتاً (إذ إنه سيحفظ الانكماش المقاس ويلغي الهامش المتاح)                                                                                                                              | `.github/workflows/nightly-release-green.yml`                                                          |

قوائم السماح (`eslint-suppressions.json` و`test-masking-allowlist.json` و`test-discovery-baseline.json`
وغيرها) **ليست ميزانيات ولم يتم تعديلها**. كما أن بوابات سياسة النجاح/الفشل (الأسرار وقواعد SQL
وعقد الوثائق/البيئة وتكافؤ i18n واختبارات الوحدات) لم تتغير — يظل الاختبار الفاشل اختباراً فاشلاً.

**الأدوات**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — أداة
  التخفيف لمرة واحدة (`scripts/quality/relax-baselines.mjs`)؛ وترفض التشغيل مرتين بالملاحظة نفسها.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  تقيس كل بوابة رقمية بالطريقة التي تستخدمها CI وتطبع الهامش المتبقي لكل بوابة
  (`scripts/quality/baseline-headroom.mjs`). تنشر المهمة الليلية `baseline-headroom` الجدول
  في ملخص تشغيل سير العمل، وترفع تقرير JSON/Markdown الخاص بها باسم
  `baseline-headroom-<run_id>`، مع الاحتفاظ به لمدة 90 يوماً. تحدد صفوف التحذير والحرج البوابات
  التي تقع ضمن 10% من حدها الأقصى أو التي تجاوزته بالفعل. راجعوا هذه التقارير باعتبارها إنذاراً
  مبكراً لاستهلاك الميزانيات؛ وافحصوا ملاحظات `_rebaseline_*` الخاصة بالبوابة المتسببة. لم تعد
  المهمة تنشئ مشكلة دائمة أو تحدّثها؛ ويحافظ #12149 على سجل التقارير السابق.

**وضع الشيفرة الجديدة (التنظيف أثناء البرمجة) — منذ 2026-08-30، لمسار PR السريع فقط**

في أحداث `pull_request`، يمرر `quality.yml` الوسيط `--base-ref <PR base SHA>` إلى
`check:file-size` و`check:complexity-ratchets` و`check:dead-code`. وبالنسبة إلى
`check:complexity-ratchets` و`check:dead-code`، تقارن البوابة HEAD بقاعدة الدمج، مع
حصر المقارنة في الملفات التي لمسها PR (`scripts/check/newCodeMode.mjs`: تتم عملية تجسيد قاعدة
الدمج في `git worktree` مؤقت، ويُشغَّل ESLint/knip هناك وعلى HEAD، ثم تتم مقارنة الأعداد لكل ملف):

- **حاجب** — أضاف PR انتهاكات دورية/معرفية أو صادرات ميتة في الملفات التي غيّرها
  (`complexityNewCode=` و`cognitiveComplexityNewCode=` و`deadExportsNewCode=` في السجل)؛
- **استشاري** — الإجمالي العام مقارنة بخط الأساس المجمّد. لا يؤدي الانحراف الموروث إلى جعل PR
  سليم يفشل؛ ويُعاد تجميد الانحراف عند تسوية الإصدار وتتم مراقبته بواسطة مهمة الهامش المتاح.

يستخدم `check:file-size` مرجع الأساس وفق شروطه الخاصة (`scripts/check/check-file-size.mjs`، #8522):
إذ يفحص كل ملف مصدر واختبار في الشجرة، ويقرأ عدد أسطر كل ملف عند قاعدة PR باستخدام `git show`،
ولا يفشل الملف إلا عندما يتجاوز الحد الأكبر بين سقف خط أساسه
(`frozen` / `testFrozen`، أو `cap` / `testCap` لملف خارج خط الأساس) وحجمه عند القاعدة. لذلك
فإن الملف الذي كان قد انحرف بالفعل عند القاعدة لا يجعل PR سليماً يفشل.

تطبق `check:boundary:ratchet` نفس القاعدة على رقمها الفردي (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): في أحداث PR تمر كل من بوابات `quality.yml` السريعة ووظيفة `ci.yml` lint بقاعدة PR SHA، ويتم قياس الالتزام الأساسي من تصدير `git archive` ، ولا يفشل PR إلا عندما يتجاوز عدد حواف `open-sse → src` أكبر `metrics.boundaryOpenSseToSrc` والعدد على القاعدة. قاعدة الانجراف فوق السقف ذكرت (`base drift herdado`) لكن لم يحمر PR بريئا أبدا ; يحافظ Push → main على السقف المطلق، وتعود إليه قاعدة SHA غير القابلة للحل مع تحذير. في حالة حدوث فشل نسبي، تدرج البوابة ما يصل إلى عشرة حواف استيراد غائبة عن القاعدة كـ `[boundary] new edge: <from> → <to>` قبل صدور الحكم وتبلغ عن عدد الحواف المحذوفة. في إجراءات GitHub ، تنتج كل حافة مدرجة أيضًا تعليقًا توضيحيًا للخطأ، مرتبطًا بملف الاستيراد عندما يتناسب مساره مع حد العرض البالغ 200 حرف ولا يحتوي على علامة أمر سير عمل `##[` القديمة.

يحصل مرشح omni-queue (دفعة إلى `omni-queue/**`، راجع [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))
على المعاملة نفسها التي يحصل عليها طلب السحب: تمرّر كلتا سيرتي العمل أساس المرشح
(`needs.changes.outputs.candidateBase`) بوصفه `--base-ref`، كما تُشغَّل
`check:ts7-diagnostics-ratchet` عليه أيضًا. وبالنسبة إلى بوابتي الكود الجديد، يكون أساس
المقارنة هو قيمة SHA نفسها، وليس أول أبّ لالتزام الدمج الأعلى، ولذلك يُقيَّم كل طلب سحب
في الدفعة.

لا تملك عمليات التشغيل `workflow_dispatch`، وفحص release-green، ومهمة headroom الليلية أساس
PR، ولذلك تُبقي المقارنة المطلقة (العالمية). أما التغطية، والتكرار، وتغطية الأنواع فتبقى
عالمية في الوقت الحالي (إذ لا تنتج أدواتها فرقًا لكل ملف بتكلفة منخفضة) — وهي مرشحون
للمعاملة نفسها.

**اختتام المرحلة عند v4.0 (‏LTS = أكثر تشددًا من السابق، وليس «العودة إلى الوضع الطبيعي»)**

1. على طرف `release/v4.0.0` النقي: شغّل `npm run quality:headroom --json` للتسجيل، ثم
   `npm run quality:ratchet -- --update`، و`check:file-size --update`،
   و`check:complexity-ratchets --update`، و`check:dead-code --update`، وخيار
   `--update` لكل بوابة فحص للأنواع — يجب أن ينخفض كل خط أساس إلى القيمة المقاسة.
2. احذف `_policy` من `quality-baseline.json` (لإعادة تفعيل `--require-tighten` وعمليات
   الإيداع الليلية)، وأعد `THRESHOLD = 36` (أو قيمة أعلى) في `check-openapi-coverage.mjs`.
3. شدّد القيود إلى ما يتجاوز القيم المقاسة حيث أتت عملية التقسيم إلى وحدات ثمارها:
   أعد `cap` لحجم الملف إلى 1000 (أو 800)، وارفع حدود التغطية الدنيا بمقدار +5،
   واجعل الصادرات غير المستخدمة 0 للحزم التي جرى تقسيمها إلى وحدات.

## خط أساس السقاطة (`quality-baseline.json`)

يقرأ محرك السقاطة (`scripts/quality/check-quality-ratchet.mjs`) الملف `quality-baseline.json`
ويقارنه بالملف `quality-metrics.json` الذي جُمعت بياناته حديثًا. يؤدي أي مقياس يتراجع
بما يتجاوز قيمة إبسيلون الخاصة به إلى فشل البناء. في `ci.yml`، يعمل المحرك مرتين على شرائح منفصلة من
خط الأساس: `--only coverage.` في `test-coverage` و`--except coverage.` في `quality-gate` (راجع
[تعمل سقاطة التغطية في `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

المقاييس المتعقبة حاليًا:

| المقياس               | الاتجاه | المعنى                           |
| --------------------- | ------- | -------------------------------- |
| `eslintWarnings`      | `down`  | يجب ألا يزداد عدد تحذيرات ESLint |
| `coverage.statements` | `up`    | يجب ألا تنخفض تغطية العبارات     |
| `coverage.lines`      | `up`    | يجب ألا تنخفض تغطية الأسطر       |
| `coverage.functions`  | `up`    | يجب ألا تنخفض تغطية الدوال       |
| `coverage.branches`   | `up`    | يجب ألا تنخفض تغطية الفروع       |

لتحديث خط الأساس بعد تحسن حقيقي:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

تكتب العلامة `--update` القيم المقاسة الحالية في `quality-baseline.json`.
تثبيت التحسن هو من أعمال الإصدار/التشغيل الليلي، وليس من أعمال طلب PR لميزة: يفشل `--require-tighten`
(المرحلة 6A.5) التحسن غير المثبّت فقط في وضع الإصدار (الدفع، الجدولة، طلب PR للإصدار،
عمليات التشغيل المحلية). في طلب PR لميزة (وضع بوابة `pr`)، يطبع التحسن على سبيل المعلومات
وينجح؛ أما التراجع فيفشل في كلا الوضعين. خلال مرحلة تسريع التطوير، يكون هذا إرشاديًا في كل موضع
(`_policy.requireTighten: false`). راجع
[الملفات المولّدة وخطوط الأساس المشتقة](#generated-files-and-derived-baselines-written-at-release).

### سقاطة CodeQL: وتيرة التحديث والمشغّل اليدوي

**النطاق.** في طلب سحب (`CODEQL_RATCHET_SCOPE: auto` في `ci.yml` ← `quality-gate` و
`quality.yml` ← `lint-guard`)، تحكم البوابة على ما يضيفه طلب PR: تنبيهات CodeQL المفتوحة الناتجة من
تحليل طلب PR نفسه (`refs/pull/N/head`، عند التزام الرأس) التي لا يكون رقم تنبيهها مفتوحًا في
الفرع الأساسي. ولا تفشل إلا عندما يضيف طلب PR تنبيهًا واحدًا على الأقل ويتجاوز مجموع عدد تنبيهات
الفرع الأساسي والتنبيهات المضافة القيمة `metrics.codeqlAlerts.value`. تنتظر البوابة مدة تصل إلى
`CODEQL_RATCHET_WAIT_SECONDS` (900 في مساري العمل كليهما؛ ولـ `--wait` الأسبقية عليها)، مع الاستقصاء كل 60 ثانية،
حتى يكتمل تحليل الرأس. تُعاد محاولة استجابة 5xx مرة واحدة. في حال عدم وجود تحليل، أو حدوث خطأ API آخر، فإنها
تعود إلى نطاق الإصدار أدناه وتذكر ذلك في السجل. عندما يكون الفرع الأساسي متجاوزًا بالفعل
للحد الأقصى، يطبع نطاق طلب PR تعليقًا توضيحيًا من نوع `::warning` ("release over the CodeQL ceiling: N > M")
على فحص طلب PR من دون إفشاله. أعد إنتاج حكم طلب PR محليًا باستخدام
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**الموضع الذي يحظره نطاق الإصدار.** يحسب نطاق الإصدار التنبيهات المفتوحة في الفرع الافتراضي
مقابل الحد الأقصى. ولا يحظر إلا عند عمليات الدفع إلى `main`: يعمل `ci.yml` و`quality.yml` عند الدفع
فقط لـ `main` و`omni-queue/**`، وتكون الخطوة `continue-on-error` مع مرشح omni-queue،
ويسجلها Release-Green كعنصر DRIFT، وهو ما لا يفتح مطلقًا حالة base-red. لذلك، قبل `main`،
لا يحظر تجاوز الإصدار للحد الأقصى أي شيء: ينجح طلبا PR يضيف كل منهما تنبيهًا واحدًا إلى فرع أساسي عند 5،
ويصل الإصدار إلى 7 من دون فحص أحمر، مع ظهور `::warning` فقط في طلبات PR اللاحقة. يجعل الخيار الاشتراكي
`validate-release-green.mjs --codeql-hard` (معطّل افتراضيًا؛ ويعود القرار إلى المالك) العدد المقاس
المتجاوز للحد الأقصى HARD، وبذلك يفتح مشكلة base-red التي توقف عمليات الدمج. يبقى القياس المتخطى
DRIFT. ويتطلب تفعيله في `nightly-release-green.yml` أيضًا `security-events: read` و
`GH_TOKEN` في خطوة التحقق. من دونهما، تتخطى السقاطة القياس ويعرض العنصر "not
measured".

يقرأ نطاق الإصدار **حالة المستودع التي تُحدّث وفق جدول زمني — وليس لكل طلب PR.**
يعرض `gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup`
القيمتين `state: configured` و`schedule: weekly`: وهذا هو فحص الإعداد الافتراضي لـ GitHub، وليس تحليلًا
لكل عملية دفع. النتيجة: بعد دمج طلب PR يُصلح التنبيهات، يستمر نطاق الإصدار في قراءة
العدد القديم الأعلى حتى تشغيل الفحص المجدول التالي. يُحكم على طلبات PR المفتوحة ضمن نطاق طلب PR،
ولذلك لم يعد العدد القديم لنطاق الإصدار يجعلها حمراء.

**التحديث اليدوي**: يعيد `gh workflow run codeql.yml --ref release/vX.Y.Z` تشغيل
التحليل وإعادة نشر التنبيهات خلال دقائق. اقرأ `.github/workflows/codeql.yml`
أولًا — إذ يوضح ترويسته أنه يعمل عبر `workflow_dispatch` فقط **لأنه يتعارض مع
"الإعداد الافتراضي" لـ GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). تتطلب استعادة مشغّلات `push`/`pull_request`/
`schedule` **إجراءً من المالك أولًا**: Settings ← Code security ←
CodeQL: Default ← Advanced. لا تضف مشغّل `schedule:` من دون إجراء هذا التبديل — فلن
ينتج عن ذلك سوى عمليات تشغيل فاشلة.

**شدّد خط الأساس بعد انخفاض العدد** — يكتب `node scripts/check/check-codeql-ratchet.mjs
--update` العدد الجديد المقاس في `quality-baseline.json` ←
`metrics.codeqlAlerts.value`، بحيث لا تسمح السقاطة ضمنيًا بحدوث تراجع يعيد العدد
إلى الحد الأقصى القديم. مثال عملي (2026-09-02/03): أصلح طلب PR #12502 عدد 7 من التنبيهات الحقيقية
(من 13 إلى 6 تنبيهات مفتوحة مقاسة)؛ وشدّد طلب PR #12530 خط الأساس المجمّد من 11 إلى 6 ليتطابق معها؛ ثم
رُفضت التنبيهات الستة المتبقية مع تقديم مبرر خاص بكل تنبيه، حتى وصل العدد إلى 0 تنبيه مفتوح.

**قرارات الرفض تعود إلى المشغّل (القاعدة الصارمة #14)** — لا ترفض أبدًا تنبيه CodeQL
من دون تسجيل المبرر التقني في تعليق الرفض: `won't fix` لمتطلبات بروتوكول تابع لجهة خارجية،
و`used in tests` لتركيبة اختبار، و`false positive`
لأداة تنقية لا يستطيع CodeQL رؤيتها (سابقة: `docs/security/ERROR_SANITIZATION.md`).

---

## سياسة إعادة محاولة الاختبارات (WS5.4، v3.8.49)

تتم إعادة المحاولة لكل مشغّل، وليست إعادة محاولة شاملة على مستوى النظام — إذ تؤدي إعادة المحاولة الشاملة إلى تحويل حالات التراجع الحقيقية
إلى حالات فشل متقطعة غير مرئية:

| المشغّل           | السياسة                                                                                                                                | السبب                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` في CI فقط، مع `trace: on-first-retry`                                                                                     | إن توقيت المتصفح/الشبكة غير حتمي فعليًا؛ وأي إعادة محاولة مع تتبّع تحوّل حالة الفشل المتقطعة إلى أثر قابل للتشخيص |
| Vitest           | لا توجد إعادة محاولة عامة. يحصل الاختبار المثبت أنه متقطع الفشل على إعادة محاولة صريحة لكل اختبار (تظهر في الفرق البرمجي وتُراجَع في PR) | يحافظ ذلك على قائمة العزل داخل المستودع، ولا يجعلها معتمة                                                      |
| node:test (unit) | لا توجد إعادة محاولة، إطلاقًا                                                                                                           | اختبار الوحدة المتقطع الفشل هو خلل في الاختبار — أصلحه، ولا تُعد تشغيله عشوائيًا                                 |

الأهداف المستهدفة لاتفاقيات مستوى الخدمة (SLOs) بعد وصول بيانات القياس الخاصة بحالات الفشل المتقطعة (WS5.2/5.3): معدل فشل متقطع أقل من 1% لكل اختبار
(حد «الإصلاح الآن»)، ومعدل نجاح قدره ≥95% لكل مسار تنفيذ. قيم مرجعية من المجال —
أعِد معايرتها استنادًا إلى قياساتنا الخاصة.

## انحراف سقوف الضبط على مستوى الإصدار (WS5.5، v3.8.49)

عندما يتراجع أحد سقوف الضبط (حجم الملف، أو التعقيد، أو تحذيرات eslint) عند الطرف الخالص لفرع الإصدار
— أي إن **اجتماع** عمليات الدمج هو الذي سبّب التراجع، ولا يعيد أي PR منفرد إنتاج
التراجع على فرعه الخاص — فإن مسؤولية الإصلاح تقع على **قائد الإصدار، مرة واحدة، على
فرع الإصدار**: يُفضَّل الاستخراج/إعادة الهيكلة؛ ولا تُعَد معايرة خط الأساس إلا مع إدخال
التبرير الموثّق. لا تُحمِّل انحرافًا ناتجًا عن اجتماع التغييرات على PR لأحد المساهمين، ولا
تعِد معايرة خط الأساس لكل PR (فهذا يخفي حالات التراجع الحقيقية). ميّز السبب أولًا: أعِد إنتاج
حالة الفشل عند الطرف الخالص داخل شجرة عمل استقصائية قبل افتراض أن PR الخاص بك سبّبها.

## الملفات المُولَّدة وخطوط الأساس المشتقة (تُكتب عند الإصدار)

خطة 2026-11-13 ("تُحلّ الأرقام والنصوص المشتقة عند الإصدار فقط"): يغيّر طلب ميزة PR
**المصدر** — `src/shared/constants/providers.ts` و`docs/openapi.yaml` وفهرس المهارات وفهرس
المستوى المجاني ومواصفة e2e جديدة. ولا يعيد توليد الملفات المحسوبة من ذلك المصدر، ولا
يُضمّن تحسّنًا مقاسًا في خط أساس. تُعاد كتابة تلك الملفات مرة واحدة بواسطة تحديث الإصدار
(`release:refresh-derived`) أو بواسطة طلب PR للتحديث الليلي. قبل ذلك، كان كل طلب PR شقيق
يتضمن نسخته المُولَّدة الخاصة ويتعارض مع عملية الدمج التالية (2026-11-13: أعاد 30 من أصل 321
طلب PR مفتوحًا كتابة `PROVIDER_REFERENCE.md`، وأعاد 26–28 منها كتابة مخططات README).

**الحارس.** يفشل `check:pr-derived-paths` (المهمة `pr-test-policy`) طلب ميزة PR الذي يلمس
ملفًا من عائلة موجودة في `config/quality/derived-paths/`:

| العائلة     | الملفات                                                                                                                                                                                                                                                      | يُعادَت كتابتها بواسطة                                                                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`؛ `docs/reference/reach-facts.json`؛ `docs/badges/docker-pulls.json`؛ `docs/reference/PROVIDER_REFERENCE.md`؛ ملفات SVG الاثنا عشر المُولَّدة في README؛ `skills/*/references/**`؛ ملفات `SKILL.md` التي لا تتضمن كتلة مخصّصة | `release:refresh-derived` (الحقائق، وdocker-pulls)، `node scripts/release/reach-facts.mjs` (ليليًا)، `gen:provider-reference`، `docs:readme-diagrams`، `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

تُستثنى الكُتّاب (`release/v*` و`chore/derived-*` و`chore/bank-ratchet-*` لخطوط الأساس)،
وكذلك يُستثنى طلب PR الذي يغيّر عائلة واحدة فقط بالإضافة إلى مرافِقاتها (بالنسبة إلى
`generated`: نصوص المُولِّد، واختباراتها، ومدخلات مهارات الوكيل — `src/shared/constants/agentSkills.ts`،
ومستندات `skills/**` المكتوبة يدويًا، و`docs/openapi.yaml` — و`changelog.d/**`)، مثل تغيير
تخطيط العنصر الرئيسي مع ملف SVG المُولَّد له، أو إصلاح للمهارات يقرأ اختبارُه ملفات
`SKILL.md` المُولَّدة. لا يكون ملف `SKILL.md` الذي يتضمن كتلة
`<!-- skill:custom-start -->` مكتوبًا يدويًا ضمن العائلة: إذ تبقى كتلته المخصّصة قابلة للتحرير
بجوار الميزة.

ولا يُحكَم على تنظيف الملفات اليتيمة بحسب العائلات أيضًا: يجوز لطلب PR حذف
`docs/i18n/<locale>/<doc>` عندما تكون تلك المرآة موجودة في قاعدة الدمج ولم يعد `<doc>` موجودًا
في رأس PR، كما يجوز له تعديل `.i18n-state.json` فقط لإزالة تلك المستندات من `sources`. يسرد
الحارس تلك الملفات ضمن `orphan-cleanup`. ويظل حذف مرآة مستند لا يزال موجودًا مخالفةً: فلا
يتتبّع أي خط أنابيب آخر تلك الحالة، كما أن لمرآتي `llm.txt` و`CHANGELOG.md` كُتّابًا خاصين
بهما.

**التحقّقات، حسب وضع البوابة** (`scripts/check/lib/gateMode.mjs`؛ المساعد
`scripts/check/lib/derivedArtifactScope.mjs`):

| الفحص                                                                                  | `release` (دفع، جدولة، طلب دمج للإصدار، محليًا)                    | `pr` (طلب دمج لميزة، دفعة انتظار)                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                              | يجب أن تتطابق كل مهارة مع مخرجات المُنشئ                           | المهارات التي يحرر طلب الدمج نصها المُنشأ فقط (خارج الكتلة المخصصة) أو `references/`؛ وإلا فـ `SKIP reason=pr-mode`                                                                                                           |
| `check:generated-artifacts` (ملفات README بصيغة SVG + توقيتات e2e؛ يتطلب السجل الكامل) | يجب أن يطابق كل SVG المُنشئ؛ ويجب أن يحتوي كل spec على إدخال توقيت | فقط العناصر المُنشأة التي يحررها طلب الدمج؛ أما البقية فـ `SKIP reason=pr-mode`؛ وعند عدم وجود أساس للمقارنة → يُحكم على كل عنصر مُنشأ (فشل آمن)                                                                                |
| اختبارات مقارنة بايتات SVG في README (`tests/unit/docs/readme-*-svg.test.ts`)          | كل SVG                                                            | فقط SVG الذي يحرره طلب الدمج، عند التمكن من حل الأساس؛ لا يحتوي تسجيل الخروج السطحي لطلب الدمج في `test-unit` على أساس، لذا يتخطى الاختبار هناك مع `SKIP reason=base-unresolved` وتتولى `check:generated-artifacts` المقارنة |
| اكتمال توقيتات e2e (`tests/unit/balance-e2e-shards.test.ts`)                           | يجب أن يحتوي كل spec على إدخال                                    | نفس قاعدة اختبارات SVG (يُشغَّل spec جديد بوزن الوسيط)                                                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                                          | يفشل التحسين غير المُسجّل في البنك (ما لم يكن `_policy`)            | يُبلَّغ عن التحسين، لكنه لا يتسبب في فشل؛ أما التراجع فلا يزال يتسبب في الفشل                                                                                                                                                   |

يحافظ وضع الإصدار على النتائج البرمجية، ورموز الخروج، والرسائل التي كانت لهذه الفحوصات قبل الفصل؛ ولا يُضاف سوى سطر واحد كحد أقصى، يذكر الوضع الذي تم حله (`[agent-skills-sync] mode=release (auto: local run)`).
تتخطى الاختبارات التنفيذ عبر خيار `{ skip: releaseOnlyUnlessTouched(...) }` في node:test، والذي يدرجه
`check:test-masking` في كتلة تقرير فقط (وهو ليس `.skip(` ولا `{ skip: true }`، لذلك لا يُحتسب كتخطٍّ
إجباري). يُشغَّل `check:generated-artifacts` حيث يمكن حل الأساس: في المهمة `lint` (`fetch-depth: 0`)، مباشرةً
بعد `check:agent-skills-sync`. محليًا،
يعرض `npm run check:generated-artifacts -- --mode=pr` ما يحكم عليه هذا الخط في طلب الدمج. أما التحقق المتقاطع
لإجمالي المزوّدين في `check:docs-counts` ("إجمالي مراجع المزوّدين (المستند مقابل الوحدات الحية)") فهو جزء من
بوابة التعدادات ويتبع أوضاع تلك البوابة نفسها.

ليست ضمن عائلة، عن قصد: ملفات السياسات التي يحددها الأشخاص (`gate-manifest.json`، وقوائم السماح،
و`admission-policy.json`، و`provider-assets-provenance.jsonl`، و`model-lifecycle.json`) والحدود القصوى التي
قد يتعين على طلب دمج لميزة تحريرها مع الشيفرة (`quality-baseline.json` إدخالات المقاييس، وخطوط أساس
فحص الأنواع/حجم الملفات/التعقيد، و`eslint-suppressions.json` — التي يشذبها تشغيل ESLint قبل الالتزام عندما يصلح طلب الدمج مخالفة مجمّدة). كما أن
`src/i18n/routeNamespaces.generated.json` مُنشأ أيضًا، لكنه يبقى في طلبات دمج الميزات: إذ يستورده التطبيق
أثناء التشغيل، ولذلك لا يمكنه انتظار التحديث.

## حفظ انخفاضات سقوف الضبط — الاتجاه التنازلي (#8584)

سقف الضبط مؤتمت إلى النصف فقط، وهو النصف الخطأ. **رفع** الحد الأقصى هو
تعديل يدوي على JSON يستغرق عشر ثوانٍ، وهو أسرع طريقة لإلغاء حظر PR فاشل.
أما **خفضه** فيتطلب من شخص تشغيل `--update` وإيداع النتيجة — وحتى
إطلاق مهمة `bank-ratchet-shrinks`، لم يكن هناك أي سير عمل يشغّلها. النتيجة المقاسة
(2026-07-25): يوجد 18 ملفًا مجمدًا بالفعل عند الحد الأقصى البالغ 800 سطر للملفات الجديدة أو دونه، وأسوأها
عند 132× (`src/shared/validation/schemas.ts`، إذ يحتوي 19 سطرًا مع حد أقصى قدره 2,523)؛ كما ارتفع
سقف التعقيد من `1794 → 2169` عبر نحو 37 ملاحظة لإعادة معايرة خط الأساس، مع انخفاض واحد بالضبط
(−1)؛ وكُتبت عبارة "التشديد عبر `--update` في الدورة التالية" 31 مرة ولم تُنفّذ إلا
مرة واحدة. الحد الأقصى الذي يبقى بعد زوال الشيفرة التي استوجبته يحوّل بصمت كل عملية
تفكيك مكتملة إلى سماح بالنمو لمن يعدّل الملف بعد ذلك.

`nightly-release-green.yml` → المهمة **`bank-ratchet-shrinks`** تغلق هذه الحلقة:

|           |                                                                                                           |
| --------- | --------------------------------------------------------------------------------------------------------- |
| تعمل عند  | `schedule` (3 مرات/يوم) + `workflow_dispatch` — وعمداً **ليس** عند `push`                                  |
| تقيس      | أعلى `release/vX.Y.Z`، مع آلية الحل نفسها + حاجز الحقن نفسه كما في `release-green`                        |
| تكتب      | `check:file-size --update` و`check:complexity-ratchets --update` (كلاهما لا يسمح إلا بالخفض بحكم التصميم) |
| تتحقق عبر | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                  |
| تسلّم      | PR واحدًا محدّثًا دائمًا مقابل فرع الإصدار — يُحدَّث قسرًا، ولا يرسل طلبات مزعجة متعددة                           |

يُنفَّذ حفظ الانخفاضات على دفعات بدلًا من تنفيذه عند كل عملية دفع، لأنه لا يتطلب زمن استجابة منخفضًا (يكفي
حفظ الانخفاض خلال 8 ساعات)، بينما سيؤدي التشغيل عند كل دمج إلى إعادة بناء فرع PR مرارًا
أثناء حملات الدمج، مع تحمّل تكلفة فحص ESLint كامل في كل مرة. يظل الكشف عند
الدفع (`release-green`)؛ أما الحفظ وحده فيُنفَّذ على دفعات.

### أداة التحقق من السلامة

تكتب المهمة إلى خطوط الأساس دون إشراف، ولذلك فإن `verify-ratchet-bank.mjs` هو ما يجعل
ذلك مقبولًا. تقارن الأداة شجرة ما بعد `--update` مع `HEAD`، ثم **تُجهض المهمة
قبل وجود أي عملية إيداع** — من دون فتح أي PR — ما لم يكن كل تغيير واحدًا مما يلي:

- إدخال رقمي في `frozen` / `testFrozen` تم **خفضه** أو **إزالته**
- `complexity-baseline.json` → تم **خفض** `count`
- `quality-baseline.json` → تم **خفض** `metrics.cognitiveComplexity.value`

يفشل أي شيء آخر: رفع رقم، أو إضافة إدخال، أو تغيير `cap`/`testCap`، أو
حذف/إعادة كتابة ملاحظة `_rebaseline_*` (هذه الملاحظات هي سجل التدقيق الذي يوضح سبب وجود كل
سقف، وهي مخزنة داخل كائن `frozen` نفسه مع إدخالات الملفات).
أي روبوت يمكنه رفع حد أقصى سيكون أسوأ قطعًا من الوضع الراهن. حاجز التراجع:
`tests/unit/verify-ratchet-bank.test.ts`.

لا تدفع المهمة أبدًا إلى `release/*` — بل يدمج إنسان PR، بحيث لا يمكن
لقياس سيئ أن يصل دون مراجعة.

## سياسة القائمة المسموح بها

تستخدم كل بوابة لا يمكنها الفشل بسبب انتهاكات موجودة مسبقًا قائمةَ سماح مجمّدة
(مثل `KNOWN_STALE_DOC_REFS` و`KNOWN_MISSING` و`KNOWN_RAW_SQL`). وتتمثل السياسة في ما يلي:

**أصلح السبب الجذري؛ واستخدم قائمة السماح فقط عندما تكون المخالفة موجودة مسبقًا
ولا يمكن إصلاحها في طلب السحب نفسه.**

عند إضافة إدخال إلى قائمة سماح:

1. أدرج تعليقًا يوضح المبرر.
2. أشر إلى مشكلة التتبع (مثل `// #3498 — Phase 2 feature, not yet implemented`).
3. أزل الإدخال في طلب السحب نفسه الذي يصلح المخالفة — فالإدخال القديم الذي لم يعد
   يمنع مخالفة نشطة يُعد عيبًا بحد ذاته (سيفشل فرض القواعد القديمة 6A.3
   البوابة بسبب إدخال孤 orphaned في قائمة السماح عند تنفيذه).

**لا تضف إدخالات إلى قائمة السماح لجعل الاختبارات تنجح بصورة أسرع.** فالبوابة الخضراء
مع قائمة سماح آخذة في التوسع تمنح شعورًا زائفًا بالجودة.

### عند فشل بوابة في طلب السحب الخاص بك

1. **اقرأ مخرجات البوابة بعناية** — فهي تخبرك بالضبط بالملف أو الرمز الذي خالف
   القاعدة.
2. **أصلح المخالفة** — معظم البوابات عبارة عن فحوصات حتمية لنظام الملفات تنجح
   بمجرد أن يصبح الكود صحيحًا.
3. **إذا كانت المخالفة موجودة مسبقًا** (أي إنك لم تُدخلها، لكن البوابة تشملها الآن):
   أضف إدخالًا إلى قائمة السماح مع تعليق يوضح المبرر ومشكلة تتبع.
4. **إذا كانت البوابة آلية تصعيد** (التغطية، وتحذيرات ESLint، والتكرار، والتعقيد):
   فقد جعل تغييرك المقياس أسوأ. أصلح المشكلة الأساسية، أو (في حالات نادرة) شغّل
   `npm run quality:ratchet -- --update` إذا كان التغيير مقصودًا وكان تدهور المقياس مقبولًا — لكن
   وثّق السبب في وصف طلب السحب.
5. **البوابات الاستشارية** (`continue-on-error: true`) هي بوابات إعلامية — ولا تمنع
   الدمج، لكنها تظهر في ملخص CI. أصلحها على أي حال.

---

## إضافة بوابة جديدة

1. أنشئ `scripts/check/check-<name>.mjs` (أو `.ts`). تُنهي بوابات السياسة التنفيذ بالرمز 0/1.
   وتصدر البوابات التصاعدية مقياسًا إلى `quality-metrics.json` عبر `collect-metrics.mjs`.
2. أضف `"check:<name>": "node scripts/check/check-<name>.mjs"` إلى `package.json`.
3. اربطها في `.github/workflows/ci.yml` ضمن المهمة المناسبة
   (السياسة ← `lint` أو `docs-sync-strict`؛ التصاعدية ← `quality-gate`).
4. إذا كانت لها قائمة سماح، فطبّق `reportStaleEntries()` من
   `scripts/check/lib/allowlist.mjs` لكي تُكتشف الإدخالات المتقادمة تلقائيًا.
5. اكتب اختبارًا في `tests/unit/build/` يغطي منطق الكشف الخاص بالبوابة.
6. حدّث هذا المستند (أضف صفًا إلى جدول المهمة ذات الصلة).

---

## أدوات الوكلاء: دمج LSP في الحلقة (اختياري)

إلى جانب بوابات CI، يوفّر OmniRoute هيكل `agent-lsp` **اختياريًا**
(ملف `.mcp.json` على مستوى المشروع، المهمة 15 من المرحلة 7). أنشئ `.mcp.json`
لإتاحة خادم لغة TypeScript لوكلاء البرمجة، حتى يتمكنوا من تحليل الرموز /
والتشخيصات **قبل** كتابة الشيفرة — وهو رفيق لـ`typecheck:core` يعمل وفق مبدأ الترجمة قبل الادعاء،
ويحدّ من أخطاء «الرموز المختلقة» من مصدرها. وهو لا يُحمّل تلقائيًا عن قصد
(إذ تختار جسر MCP↔LSP وتتحقق منه بنفسك)؛ ولا يؤدي الإدخال المعطّل إلا إلى تسجيل
خطأ اتصال، ولا يتسبب أبدًا في تعطيل الجلسات.

---

## قائمة الأعمال المتراكمة للترشيد (مراجعة العائد على الاستثمار — المرحلة 9 الموجة 3)

تمت مطابقة هذا الجرد مع `ci.yml` في 2026-06-17 (كانت النسخة السابقة تفتقد
`audit:deps` و`check:tracked-artifacts` و`check:lockfile` و`check:licenses`،
`check:dead-code` و`check:cognitive-complexity` و`check:type-coverage`،
`check:codeql-ratchet` و`check:pr-evidence`). حددت مراجعة العائد على الاستثمار للمجموعة
بعد مطابقتها المرشحين التاليين للترشيد. **عمليات الدمج تغييرات آلية في CI؛ أما عمليات التبديل/الإسقاط فهي قرارات سياسات محفوظة للمشغّل.** لم يُطبَّق أي مما يلي بعد.

**موثَّق أدناه أيضاً** (استشاري، منخفض الإشارة): مهمة `docs-lint`
(markdownlint + Vale، مع `continue-on-error` للمهمة بأكملها) ومسارات عمل الماسحات المستقلة
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. إن `semgrepFindings: 0` موجود في
`quality-baseline.json` لكنه غير موصول بآلية ratchet حاجبة في `ci.yml` — ولذلك فإن المقياس معزول حالياً.

### الدمج / إزالة التكرار (آلي، أقل خطراً)

تم التحقق من كل مرشح مقابل حالة البوابات الفعلية في 2026-06-17 (الثقة مع التحقق)؛ واتضح أن عدة عمليات دمج «واضحة» تخفي ديوناً فنية، ولذلك فهي **ليست بدائل مباشرة نظيفة**.

- **يُشغَّل `check:docs-sync` مرتين** — بصورة مستقلة في مهمة `lint` ومرة أخرى داخل `check:docs-all` (`docs-sync-strict`) و hook الخاص بـ husky قبل الالتزام. ✅ **تم** — أزيل الاستدعاء المستقل من `lint`.
- **فحص CVE** — ❌ **ليس عملية دمج نظيفة.** تحجب `audit:deps` التنبيهات عالية الخطورة والحرجة (في عمليات التشغيل غير الخاصة بطلبات السحب، وفي طلبات السحب التي تغيّر بيان تبعية) وعمليات التدقيق غير المكتملة عبر ملفات القفل الخمسة كلها. تفشل `check:vuln-ratchet` (osv) عند حدوث _تراجع_ مقارنةً بخط الأساس المضمّن في المستودع، وترفض القياسات المفقودة عند الحاجة إليها. أبقِ كليهما للاحتفاظ بحد الخطورة الثابت لـ npm، وإيصالات تدقيق الحزم المستقلة، وفحص خط أساس OSV.

### استثناءات التنبيهات الخاصة بالتبعيات

يحتوي `config/quality/dependency-audit-exceptions.json` على التنبيهات التي تستبعدها `audit:deps` و
`check:vuln-ratchet` مؤقتاً حين يتعذر إدخال إصلاح (`scripts/lib/dependency-audit-exceptions.mjs`).
يسمي الإدخال حزمة واحدة دون إصدار معين، ومعرّفات GHSA التي يغطيها، والآباء التطويريين المسموح لهم
بطلبها، و`expiresAt`، ومسألة تتبع، والسبب. ينطبق الإدخال فقط ما دامت الشروط التالية متحققة:

- أن تكون كل نسخة من الحزمة دون الإصلاح في ملف القفل تلك `dev: true` وأن تكون مطلوبة فقط من الآباء التطويريين المدرجين (أما مسار الإنتاج فيؤدي إلى فشل البوابة)؛
- أن يكون التنبيه مدرجاً وغير حرج (فالتنبيه الجديد أو الحرج يظل حاجباً)؛
- ألا يكون قد انتهت صلاحيته، وألا تعتمد أحدث الإصدارات في `retireWhenLatest` بعدُ على الإصدار الرئيسي الذي يتضمن الإصلاح.

إضافة إدخال أو تمديده قرار يخص المالك. الإدخال الحالي: `tar` دون 8.0.0 (#21921).

- **اكتشاف الدورات** — ✅ **تم** (#15159 G-01/G-02). كان النص القديم هنا يصف `check:cycles` بأنها بوابة «خضراء ومنتقاة» ويبرر إبقاءها حاجبة لأن `check:circular-deps` (dpdm) أبلغت عن 91 دورة. كان ذلك اللون الأخضر **إيجابياً كاذباً**: كانت `check:cycles` تفحص 5 أدلة فرعية (450 ملفاً)، وتطابق فقط `import|export … from` الثابتة، وتستبعد كل محددات `@/` و`@omniroute/open-sse/`، ولذلك لم تتمكن من رؤية دورات الاستيراد الديناميكي + alias التي كانت تهيمن على المستودع. تم الإصلاح: تسير البوابة الآن عبر `src` + `open-sse` (5023 ملفاً)، وتجمع المحددات من شجرة TypeScript AST (بحيث يُحتسب `import("…")` ولا يُحتسب `typeof import("…")` في موضع النوع)، وتحل مسارات `paths` الخاصة بـ tsconfig. وهي تعثر على **14** دورة، لا 0. ولأن 14 دورة موجودة مسبقاً لا يمكن إصلاحها في طلب سحب خاص بالبوابة، أصبحت `check:cycles` الآن **ratchet** (`--ratchet`، وسقف `metrics.cycles.value = 14` في `quality-baseline.json`، و`direction: down`) — فهي تحجب أي _تراجع_ ولا يمكن للعدد إلا أن ينخفض. يشغّل CI الأمر `npm run check:cycles:ratchet`. يتزامن خفض العدد مع **A-01**. تظل `check:circular-deps` (dpdm) استشارية باعتبارها رأياً ثانياً أوسع.
- **التعقيد** — ✅ **تم** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): جولة ESLint واحدة، مع العد حسب ruleId بحيث تظل خطوط الأساس الخاصة بالتعقيد السيكلوماتيكي + الحد الأقصى لعدد الأسطر والتعقيد المعرفي مستقلة؛ وتظل `check:complexity` / `check:cognitive-complexity` الفردية متاحة للتنفيذ المحلي باستخدام `--update`.
- **مكافحة الهلوسة في `/api`** — ✅ **تم** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): جرد واحد لنظام الملفات في `src/app/api`، مع استمرار تقارير openapi-routes + docs-symbols بصورة مستقلة؛ وتظل الأوامر الفردية متاحة للتشغيل المحلي.
- **يُشغَّل `check:node-runtime` في 11 مهمة** — ⚠️ **عائد استثمار منخفض.** كل واحدة منها مشغّل منفصل، والفحص يستغرق أقل من ثانية؛ ويبلغ إجمالي التوفير نحو 10 ثوانٍ، مقابل فقدان حارس رخيص لكل مهمة. لا يستحق ذلك التغيير المتكرر.
- **`typecheck:noimplicit:core` في CI lint** — ✅ **أزيل من مهمة lint** (كان استشارياً مع `continue-on-error`)؛ سطح الأنواع الحاجب هو `typecheck:core` + `check:type-coverage`. ظل البرنامج النصي المحلي محتفظاً به.

### التبديل / اتخاذ القرار (سياسة المشغّل)

- `check:openapi-security-tiers` (استشاري) — ❌ **لا يمكن تبديله بصورة نظيفة.** ينتهي بالرمز 0 لكنه يحذّر من أن عدة مسارات `traffic-inspector` ضمن `LOCAL_ONLY_API_PREFIXES` تفتقر إلى التعليق التوضيحي `x-loopback-only: true`. يتطلب فرض ذلك إضافة تلك التعليقات التوضيحية إلى `openapi.yaml` أولاً.
- `typecheck:noimplicit:core` (استشاري) — جرى استيعابه إلى حد كبير بواسطة ratchet الحاجب `check:type-coverage`. يمكن تحويله إلى ratchet أو إسقاط تمريرة `tsc` الثانية الزائدة.
- `test:vitest:ui` (أصبح الآن **حاجباً**) — تُستبعد الإخفاقات الموجودة مسبقاً صراحةً في `vitest.config.ts` مع تعليقات تتبع `// #8618`؛ أما الإخفاقات الجديدة فتفشل المهمة.
- `check:secrets` (gitleaks، وratchet حاجب مجمّد عند 3 إيجابيات كاذبة موثقة) — اسمح بالقائمة المسموح بها للثلاثة للوصول إلى 0، أو خفّضه إلى استشاري. يتداخل مع فحص الأسرار الأصلي في GitHub + `check:public-creds`.
- `check:pr-evidence` (حاجب، يبحث في نثر متن طلب السحب) — مخاطر مرتفعة للإيجابيات الكاذبة؛ وإسقاطه يضعف فرض القاعدة الصارمة رقم #18، لذا فهذا قرار سياسة حقيقي.
- `semgrep` (استشاري مستقل) — يتداخل مع CodeQL في عائلات OWASP؛ صِل خط أساسه بآلية ratchet أو أسقطه.

## الوثائق ذات الصلة

- سلسلة التوريد (المصدر، SBOM، Trivy، بطاقة الأداء): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — بوابة التكافؤ لمجموعة المفاتيح

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`، job `i18n-ui-coverage`). يقارن مجموعة المفاتيح الورقية لكل `src/i18n/messages/<locale>.json` مع `en.json` ويفشل في أي ورقة غائبة أو إضافية، بغض النظر عن وقت إضافة المفتاح. تعتبر العناصر النائبة `__MISSING__:` موجودة (محتواها هو عمل بوابة النسبة). إنه المكمل المطلق لبوابتي diff-based/percentage : `check-ui-keys-coverage` يفرض حدًا أدنى بنسبة 80% لكل لغة (43 مفتاحًا غائبًا من أصل ~ 13,000 لا يزال يقرأ 99.7%) و `check-new-key-coverage` يحكم فقط على المفاتيح التي يضيفها PR إلى `en.json`. يتم إنشاء دفعة محلية من `en.json` في اليوم الذي يتم فيه قطع فرعها وترجمته لعدة أيام بينما تستمر القاعدة في إضافة المفاتيح؛ لا تضيف الدفعة PR أي مفتاح في حد ذاتها، لذلك بقي الشقيقان صامتين عندما وصلت الدفعة 1 (#13044) إلى 43 مفتاحًا قصيرة في تسع مناطق والدفعة 2 (#13660) 10 مفاتيح قصيرة في ثمانية (2026-09-15). إصلاح اللون الأحمر مع `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ورقة `extra` تعني أن المصدر أسقطها — `sync-ui-keys` يسقطها (`--prune-extra`، الافتراضي). تقارير `--warn` دون الفشل. يُجري `--catalog=cli` نفس المقارنة على `bin/cli/locales` (`npm run i18n:check-keys:cli`); كلتا الخطوتين تعيشان في الوظيفة `i18n-ui-coverage`. الفحص المطلق هو وضع الإصدار فقط: الميزة PR ترى `SKIP reason=pr-mode` ويتم تشغيل الإصلاح في تحديث الإصدار أو موجة الترجمة، وليس في الميزة PR أبدًا؛ PR الذي يغير الكتالوجات المحلية يتم الحكم على كل منها مقابل قاعدة الدمج بدلاً من ذلك (راجع "وضعان" ضمن job `i18n-ui-coverage`).

### `check-new-key-coverage` — بوابة i18n ذات المفتاح الجديد

شقيق `check-ui-value-drift`. هذا واحد يمسك بقيمة اللغة الإنجليزية التي كانت** إعادة كتابتها** بينما تُركت ترجماته؛ هذا واحد يمسك مفتاح اللغة الإنجليزية الذي كان** وأضاف** بينما لم تتلقها بعض المناطق مطلقًا.

لا تستطيع `check-ui-keys-coverage` رؤية هذه الفئة: فهي تفرض نسبة مئوية لكل لغة، وأحد عشر مفتاحًا غائبًا من أصل 13000 ~ يترك التغطية بنسبة 99.9%. لا يمكن أن تعبر النسبة المئوية لكل لغة عن "تم شحن هذه الميزة غير مترجمة" — ويمكن أن تصل الميزة بأكملها إلى لغة جديدة بدون نص ولا تنقل الرقم أبدًا.

الحادثة التي ترمزها: قامت المرحلة الثالثة من Orchestration Canvas بترجمة مفاتيحها الأحد عشر عبر 42 لغة كانت موجودة في ذلك الوقت. وبعد ساعات، نقلت دفعة لغة الاتحاد الأوروبي (#13044) الريبو إلى 51 لغة، ولم يتلقها الوافدون التسعة الجدد (`el` و `et` و `ga` `hr` و `lt` و `lv` و `mt` و `sl` و `sr`) مطلقًا. يستبدل `deepMergeFallback` اللغة الإنجليزية بمفتاح غائب، لذلك كان وضع الفشل غير مترجم UI بدلاً من UI — الحقيقي الفارغ، وصامتًا عن طريق البناء.

مثل أخيه هو** علمًا بالفرق** ، مقارنة اللغة الإنجليزية في قاعدة الدمج بشجرة العمل، بحيث تظل الفجوات الموجودة مسبقًا مجمدة ولا تحتاج البوابة إلى الترحيل لتشغيلها.

**علامة `__MISSING__:<english>` لا تفي بها (منذ 2026-09-17).** كان من المعتاد أن يكون التأجيل الموثق — يتراجع وقت التشغيل لتصحيح اللغة الإنجليزية — حتى أضافت ثمانية ميزات PRs في 16/09/2026 61 مفتاحًا وختم العلامة في جميع اللغات الـ 65 بدلاً من الترجمة: قبلت هذه البوابة كل واحدة، ولم يحظر أي شيء PRs، ثم فشلت بوابة نسبة الترجمة الحقيقية المحظورة في طرف التحرير للجميع (pt-BR 3.2 % > 2.5 % + 0.5). يتم الآن الحكم على العلامة على أنها ترجمة غائبة. وضع الإصدار فقط منذ 13-11-2026: تظهر الميزة PR `SKIP reason=pr-mode`، وعند الإصدار PR (`BASE_REF=origin/main`) تحكم البوابة على كل مفتاح تضيفه الدورة. أصلح اللون الأحمر في تحديث الإصدار أو موجة الترجمة باستخدام `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`، أو جميع اللغات بالتوازي مع `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`، المنفصل الآمن، يرفض البدء بدون `OMNIROUTE_TRANSLATION_*` env). المفتاح الذي يجب أن يظل باللغة الإنجليزية (اسم product/engine/flag المثبت) ينتمي إلى `scripts/i18n/untranslatable-keys.json`، وليس خلف علامة أبدًا. `vi` يحظر العلامات تمامًا (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — بوابة اختبار متوقفة

الملف الموجود في قائمة `vitest.config.ts` `exclude` هو اختبار لا يتم تشغيله، ويبدو بمثابة تغطية لمن يقرأ الشجرة. اثنان وستون ملفًا تراكمت خلف تعليق `// #8618 — pre-existing failure; remove this exclusion when fixed`. تم إغلاق الإصدار #8618 بتاريخ 11-08-2026 بينما زادت القائمة التي تتبعها من 45 إدخالاً إلى 62، كل إدخال جديد يرث تعليقًا يشير إلى مشكلة ميتة. عندما تم أخيرًا قياس القائمة ملفًا تلو الآخر (#13204)،** تم تمرير 51 من أصل 62 ضد الشجرة الحالية دون تغيير المصدر** .

تتطلب البوابة كل استبعاد يتم حله لملف حقيقي من أجل (أ) تسمية مشكلة التتبع و(ب) الظهور في `config/quality/vitest-exclusions.json` بحالتها المقاسة، لذا فإن إضافة واحد هو فرق قابل للمراجعة في ملف مخصص بدلاً من سطر واحد آخر في مصفوفة مكونة من 60 إدخالاً. لا يقوم عمدًا بإعادة تشغيل الاختبارات المستبعدة — التي تكلف ~ 10 دقائق وتنتمي إلى وظيفة دورية؛ سجلات المخزون عندما تم قياس كل منها آخر مرة.
