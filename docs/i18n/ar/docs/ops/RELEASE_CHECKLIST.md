# Release Checklist (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> تدفق إصدار مبسط يعزز مهارات Claude Code للأتمتة.
>
> **حافظ على queue/branch الأخضر بين الإصدارات:** انظر [RELEASE_GREEN.md](./RELEASE_GREEN.md) (عائلة `/green-prs` + `npm run check:release-green` + `/babysit` + ليلاً). تشغيل هذا — بشكل دوري وخاصة** قبل** قائمة التحقق هذه — تجعل إصدار PR يبدأ باللون الأخضر.

## الخلاصة

```bash
# 1. ارفع الإصدار وأنشئ CHANGELOG (مهارة)
/version-bump-cc patch    # أو minor/major

# 2. شغّل بوابة الجودة محليًا
npm run check              # الفحص الساكن + الاختبارات
npm run test:coverage      # بوابة التغطية الكاملة (60/60/60/60)

# 3. ابنِ ونفّذ اختبارًا أوليًا
npm run build
npm run test:e2e           # اختياري، لكنه موصى به

# 4. أنشئ الإصدار (مهارة)
/generate-release-cc

# 5. انشر (مهارة)
/deploy-vps-both-cc        # أو akamai-cc / local-cc

# 6. التقط أدلة الإصدار (مهارة)
/capture-release-evidences-cc
```

## npm Trusted Publishing (افتراضي منذ الإصدار 3.8.51) — يتم تنظيمه بناءً على الطلب، ومباشر كإجراء احتياطي

`npm-publish.yml` تنشر من خلال** npm للنشر الموثوق (OIDC)** افتراضيًا: تقوم وظيفة `stage-npm` (المستضافة على Github) بتبادل رمز معرف GitHub للحصول على بيانات اعتماد npm قصيرة العمر لتشغيل — بدون رمز npm طويل الأمد في أسرار المستودع، ولا توجد مطالبة 2FA، والمصدر مرفق. هذا هو تجاوز عقوبات npm الآن بعد أن تم إيقاف الرموز المميزة التي تتخطى المصادقة الثنائية؛ إنه يستعيد التدفق التلقائي بالكامل الذي كان للمشروع ما يصل إلى الإصدار 3.8.48 مع الحفاظ على ضمان WS1.3 (لا يمكن نشر الرمز المميز المسرب بمفرده — لا يوجد رمز مميز).

**الإعداد لمرة واحدة (المالك):** npmjs.com → package `omniroute` → الإعدادات → _الناشر الموثوق_ → GitHub: المالك `diegosouzapw`, repo `OmniRoute`, سير العمل `npm-publish.yml` (البيئة: لا شيء). وإلى أن يحدث ذلك، تفشل الخطوة التلقائية مع `ENEEDAUTH`: أعد الإرسال باستخدام `publish_mode=staged` (أدناه) أو `direct`.

**مطلوب قبل كل علامة:** إرسال `npm-publish.yml` مع `dry_run=true` عند الالتزام النهائي. فهو ينشئ كرة القطران ويحزمها ويشغلها ويثبتها بالطريقة التي يقوم بها النشر، دون النشر؛ يسجل ملخص التشغيل ملف SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **أخضر** يعني `publish` وكل ساق `validate-npm-install` نجحت وتم تخطي وظائف النشر.
- **أحمر** يعني عدم وجود علامة: أصلح فرع الإصدار وتدرب على الرأس الجديد.
- قم بالتمرين مرة أخرى عندما يتغير الملف الذي تم شحنه منذ التمرين، أو عندما يكون عمره أكثر من 24 ساعة: يقوم `npm install` بحل نطاقات التبعية في يوم تشغيله.
- تستمر العلامة في التزام `main`. قم بتشغيل `git fetch origin main`. إذا أدرجت `git diff --name-only <rehearsed commit> origin/main` ملفًا يتم شحنه، فتدرب على `main` أيضًا (`--ref main`).

### النشر المرحلي (حسب الطلب — `publish_mode=staged`)

لم يعد سير عمل npm-publish ينشر مباشرة: فهو يقوم بتشغيل tarball المعبأ (`check:pack-boot`) ثم يقوم بتشغيل `npm stage publish` — حيث يتم ركن البايتات الدقيقة في السجل،** غير قابل للتثبيت** حتى موافقة المالك. انتقلت بوابة 2FA البشرية إلى AFTER الإثبات، وليس قبلها.

**تدفق المالك بعد أن يتحول سير العمل إلى اللون الأخضر:**

1. `npm stage list omniroute` — ابحث عن معرف المرحلة (مطبوع أيضًا في ملخص سير العمل).
2. تحقق من وحدات البايت المرحلية (مستحسن): `npm stage download <id>`، ثم قم بتثبيت tarball الذي تم تنزيله في بادئة مؤقتة وقم بتشغيله (يقوم `npm run check:pack-boot` بأتمتة نفس الحزمة → install → boot verdict في CI).
3. `npm stage approve <id>` — 2FA يطالب IS بالنشر. يتجاهل `npm stage reject <id>`.
4. شبكة ما بعد النشر: تقوم أداة التحقق من ما بعد النشر (WS1.4 من خطة v3.8.49) بتثبيت النسخة المنشورة من السجل العام في حاوية نظيفة وتشغيلها.

**احتياطي الطوارئ:** `workflow_dispatch` مع `publish_mode=direct` يستعيد `npm publish` القديم الفوري (استخدم فقط إذا كان التدريج نفسه يسيء التصرف؛ سجل السبب).

**التصلب لمرة واحدة (المالك، npmjs.com):** قم بتكوين الناشر الموثوق به لـ `omniroute` في وضع المرحلة فقط، بحيث لا يمكن للرمز المميز طويل الأمد المسرب `npm publish` مباشرة من أي مكان يمكن — CI أن يرحل فيه فقط؛ إصدارات 2FA الخاصة بالمالك فقط.

**قواعد اللعب الخاصة بالقطعة الأثرية المكسورة (بدون تغيير):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` باعتباره المنعكس الافتراضي (الدقائق، قابلة للعكس)؛ `npm unpublish` فقط داخل نافذة 72h/no-dependents وليس كخطوة أولى أبدًا. Docker: لا تقم أبدًا بإعادة كتابة علامة الإصدار، حيث يقوم التراجع عن — بإعادة تعيين `latest` إلى آخر ملخص جيد.

**Docker Hub `latest` (مطلوب في كل نشرة SemVer مستقرة):** يجب وضع علامة على سير عمل `docker-publish`** كلاهما** `X.Y.Z`، وعندما يوافق `should-promote-latest.sh` يكون هذا هو أعلى مستوى مستقر SemVer، `:latest` مع** نفس الملخص** . بعد المهمة: Hub `latest` Digest يساوي ملخص SemVer الجديد ويتم نقل `last_updated`. لا تترك `:latest` على إصدار أقدم بينما تتحدث ملاحظات الإصدار عن الإصلاحات الموجودة فقط على git. إنشاء بدايات سريعة باستخدام `:latest`؛ يجب أن يستمر GitOps في تثبيت `X.Y.Z`. راجع [قنوات إصدار Docker](../guides/DOCKER_GUIDE.md#release-channels) و #10317.

**مستودع منظمة Docker Hub (`cheaperinference/omniroute`):** لا يستطيع Docker Hub نقل مستودع بين مساحات الأسماء، لذلك يحتفظ `diegosouzapw/omniroute` بسجل السحب الخاص به وكل إصدار، وتقوم مهمة `mirror-org-dockerhub` لـ `docker-publish` بنسخ كل إصدار تم إصداره (و `:latest` عند ترقيته) من `ghcr.io/cheaper-inference/omniroute` إلى مستودع المؤسسة. يحتاج إلى أسرار `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ؛ بدونها، تظل الوظيفة خضراء مع تحذير "تم تخطي مرآة Docker Hub org" وتنشر السجلات الأخرى بشكل طبيعي. لنشر نسخة تم إصدارها هناك لاحقًا، قم بتشغيل** الإجراءات → قم بعكس صورة Docker على Docker Hub org → Run سير العمل** باستخدام `version=X.Y.Z` (و `promote_latest` لأعلى إصدار مستقر): يقوم بنسخ الصور الموجودة، دون إعادة البناء. يتم تعيين النظرة العامة على Docker Hub لهذا المستودع يدويًا: حيث ترفض API التي تقوم بتحريرها رموز الوصول إلى المؤسسة. قم بلصق محتويات `deploy/dockerhub/README.md`، وهو نفس الملف الذي يرسله سير عمل النشر إلى `diegosouzapw/omniroute`.

ينسخ سير العمل نفسه أيضًا كل إصدار لحزمة GHCR القديمة `ghcr.io/diegosouzapw/omniroute` حتى 30/06/2027، لذلك تستمر عمليات التثبيت المثبتة به في التحديث؛ يحمل فهرسه وصفًا "تم النقل إلى `ghcr.io/cheaper-inference/omniroute`". إنه يحتاج إلى سر `GHCR_LEGACY_TOKEN` (رمز وصول شخصي كلاسيكي لـ `diegosouzapw` مع `write:packages`) ؛ بدونها، يتم تخطي هذه المهمة مع ظهور تحذير "تم تخطي مرآة GHCR القديمة".

### الصورة المرشحة للإصدار المجمد

يتخطى `docker-publish` عمليات الدفع إلى فرع الإصدار بمجرد أن يتوقف عن كونه الفرع الافتراضي. قبل وضع العلامات، قم بالتشغيل يدويًا** صورة المرشح Docker** مع تعيين `ref` على فرع الإصدار المجمد أو الالتزام الكامل SHA. ينشئ سير العمل الصورة، ويختبر تسجيل الدخول ومفاتيح المرور، ويحتفظ بالصورة بشكل افتراضي كقطعة أثرية يتم تشغيلها لمدة 3 أيام دون نشرها.

### صورة ‏سوق DigitalOcean

بمجرد وصول سير العمل إلى الفرع الافتراضي، يمكن أن يتبع [سير عمل صورة DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) نجاحًا** النشر على Docker Hub** تشغيل للحصول على علامة مستقرة. يتم تعيين متغير المستودع `DO_MARKETPLACE_AUTO` افتراضيًا على الإرسال اليدوي فقط عند إلغاء التعيين أو `off`. استخدم `build` لللقطة واختبار الدخان HTTPS أو `submit` لإرسال اللقطة التي تم اختبارها للمراجعة أيضًا. تعمل عمليات التشغيل التلقائية على تخطي الإصدارات التي تحتوي على لقطة موجودة.

إرسال يدويا مع نسخة الإصدار لإعادة البناء. يبني `submit=false` الافتراضي ويختبر الدخان؛ يقدم `submit=true` أيضًا. يتطلب كلا المشغلين ملخصات متطابقة لعلامة الإصدار و `cheaperinference/omniroute:latest`. راجع [مجموعة الصور](../../deploy/digitalocean/README.md) للحصول على بيانات الاعتماد والتحقق من القائمة.

## المسار السريع للإصلاحات العاجلة (التسمية `hotfix`)

يتجاوز طلب السحب الذي يحمل التسمية `hotfix` مصفوفة CI الثقيلة (اختبارات E2E موزعة على 9 أجزاء، وتشديد التغطية،
وquality-gate، وquality-extended)، مع الإبقاء على بوابات التحقق السريعة وعالية الدلالة: البناء،
وأجزاء اختبارات الوحدة، والتكامل، وvitest، وlint/typecheck، وdocs-sync، و`check:pack-artifact`
واختبار الإقلاع الأولي لحزمة tarball (`check:pack-boot`). الهدف: نتيجة ناجحة خلال ≤15 دقيقة بدلًا من ~33 دقيقة.

**سياسة الدخول — الشروط الأربعة كلها مطلوبة (على غرار مسارات الطوارئ في Chromium/VS Code/Node):**

1. **الخطورة**: بيئة الإنتاج معطلة — حزمة منشورة تتعطل عند الإقلاع / إصلاح
   أمني / كل مستخدمي الإصدار متأثرون. «مهم» لا تعني «معطل».
2. **الصلاحية**: مالك المستودع وحده يطبق التسمية `hotfix`. التسمية هي
   الموافقة — ويُمنع تطبيقها ذاتيًا على طلب سحب خاص بحملة.
3. **الدليل**: يتضمن وصف طلب السحب رابطًا إلى آخر تشغيل ثقيل ناجح بالكامل (الحزمة التي
   كانت المهام المتجاوزة ستعيد التحقق منها)، إضافةً إلى اختبار الإصلاح نفسه الذي يفشل أولًا ثم ينجح.
4. **النطاق**: تطبيق عبر cherry-pick فقط — الحد الأدنى من الإصلاح، بلا إعادة هيكلة ولا تغييرات إضافية مصاحبة.

يُعاد التحقق من نطاق التغطية/التشديد المتجاوز في التشغيل الكامل التالي على
فرع الإصدار (استمرار نجاح الإصدار) — يتجاوز المسار الانتظار فقط، ولا يتجاوز التحقق أبدًا.
تتجاوز التغييرات الخاصة بالاختبارات فقط (جميع الملفات ضمن `tests/`، ولا يوجد أي منها ضمن `tests/e2e/`) مصفوفة E2E
تلقائيًا، دون أي تسمية.

## قائمة مرجعية مفصلة

### الإصدار المسبق

- [ ] تم دمج جميع PRs المستهدفة بهذا الإصدار في `release/vX.Y.0`
- [ ] تم إغلاق كافة عناصر Linear/issue المفتوحة لهذا الإصدار أو دفعها إلى المرحلة التالية
- [ ] CI الخضراء على فرع `release/vX.Y.0`
- [ ] لا توجد علامات `TODO(release)` في الكود: `grep -r "TODO(release)" src/ open-sse/`
- [ ] الصورة الأساسية Docker `runtime-os` محدثة (حاليًا `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### الإصدار وسجل التغيير

- [ ] تشغيل `/version-bump-cc <patch|minor|major>` (مهارة Claude Code )
  - المطبات `package.json`، `electron/package.json`
  - يجدد `CHANGELOG.md` من التزامات git منذ آخر علامة
  - تحديثات شارات README.md
- [ ] قم بمراجعة CHANGELOG.md يدويًا وتنظيف رسائل الالتزام إذا لزم الأمر
- [ ] تأكد من أن أحدث قسم semver في `CHANGELOG.md` يساوي إصدار `package.json`
- [ ] احتفظ `## [Unreleased]` كقسم سجل التغيير الأول للعمل القادم
- [ ] تحديث `docs/openapi.yaml` → `info.version` يجب أن يساوي إصدار `package.json`

### جودة الكود

- [ ] أخطاء `npm run lint` — 0 (التحذيرات موجودة مسبقًا)
- [ ] `npm run typecheck:core` — نظيف
- [ ] `npm run typecheck:noimplicit:core` — نظيف (صارم)
- [ ] `npm run check:cycles:ratchet` — داخل سقف `metrics.cycles` المجمد (مخارج `check:cycles` العارية 1 في أي دورة، #15281)
- [ ] `npm run check:any-budget:t11` — ضمن الميزانية
- [ ] `npm run check:route-validation:t06` — نظيف
- [ ] `npm run check:node-runtime` — يدعم أرضية وقت التشغيل (`>=22.22.2 <23`، `>=24.0.0 <27`، لكل `SUPPORTED_NODE_RANGE` في `src/shared/utils/nodeRuntimeSupport.ts`؛ متوافق مع `package.json` `engines`)

### اختبار

- [ ] تمريرة `npm run test:unit` —
- [ ] تمرير `npm run test:vitest` — (خادم MCP، autoCombo، ذاكرة التخزين المؤقت)
- [ ] بوابة `npm run test:coverage` — 60/60/60/60 راضية (statements/lines/functions/branches)
- [ ] تمرير `npm run test:integration` — (إذا كانت التغييرات تلمس DB /معالجات)
- [ ] `npm run test:combo:matrix` — pass (مصفوفة إستراتيجية التحرير والسرد: تثبت قرارات اختيار استراتيجيات التوجيه العامة الـ 22 بشكل حتمي؛ يتم تشغيلها عند لمس توجيه التحرير والسرد، أو حل الإستراتيجية، أو المنطق الاحتياطي)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (دخان المنبع الحقيقي المسور؛ مصدر لقطة DB للقراءة فقط من VPS `root@192.168.0.15`؛ يضرب مقدمي الخدمات الحقيقيين، ويكلف أرصدة؛ لا يعمل أبدًا في CI؛ يتخطى بشكل نظيف بدون البوابة)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS Live smoke: 7 سيناريوهات HTTP ضد خادم `.15` المباشر عبر Node ESM العادي؛ يتطلب `ssh root@192.168.0.15`؛ creates/deletes فقط مجموعات `__live_test__*` ؛ يصل إلى موفري الخدمة الحقيقيين؛ لا يعمل مطلقًا في CI)
- [ ] تمرير `npm run test:e2e` — (تغييرات UI )
- [ ] تمرير `npm run test:protocols:e2e` — (تغييرات MCP/A2A )
- [ ] تمريرة `npm run test:ecosystem` —

### خطافات (تم التحقق من صحتها)

تعيش خطافات Husky في `.husky/` وتعمل تلقائيًا على عمليات git.

- **الالتزام المسبق:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **الدفع المسبق:** البوابات الحتمية السريعة — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (تم تفعيلها بتاريخ 13-06-2026). يستبعد `test:unit` عمدًا (بطيء؛ تغطيه وظيفة CI `test-unit` ).
  - قم بتشغيل `npm run test:unit` يدويًا قبل دفع فروع الإصدار.

إذا فشل الخطاف: قم بإصلاح المشكلة الأساسية، ولا تتجاوز `--no-verify`.

### الالتزامات التقليدية

يجب أن تتبع جميع الالتزامات المرتبطة بالإصدار تنسيق `type(scope): subject`.

**الأنواع الصالحة:** `feat`، `fix`، `refactor`، `docs`، `test`، `chore`، `perf`، `style`، `ci`

**النطاقات الصالحة:** `db`، `sse`، `oauth`، `dashboard`، `api`، `cli`، `docker`، `ci`، `mcp`، `a2a`، `memory`، `skills`، `cloud-agent`، `guardrails`، `compression`، `auto-combo`، `resilience`، `providers`، `executors`، `translator`، `domain`، `authz`

التغييرات العاجلة: أضف تذييل `BREAKING CHANGE:` أو `!` بعد النطاق (على سبيل المثال `feat(api)!: drop /v0`).

### التوثيق

- [ ] تمريرات `npm run check:docs-sync` (التشغيل التلقائي عن طريق الالتزام المسبق)
- [ ] يمر `npm run check:docs-all`. تُنسب إصدارات إشارات `check:deprecated-versions` الاستشارية صراحةً إلى OmniRoute (3.6.x والإصدارات الأقدم) وتتجاهل التواريخ.
- [ ] مخارج `npm run check:env-doc-sync` 0 رمز — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env العقد سليم
- [ ] `npm run check:doc-links` يخرج 0 — لا توجد مراجع تخفيض أسعار داخلية مكسورة بعد إعادة الهيكلة
- [ ] تمت مراجعة `docs/architecture/ARCHITECTURE.md` لـ storage/runtime Drift
- [ ] تمت مراجعة `docs/guides/TROUBLESHOOTING.md` لـ env var والانجراف التشغيلي
- [ ] إذا تغير `.env.example` : تم تحديث `docs/reference/ENVIRONMENT.md`
- [ ] إذا كانت الميزة الجديدة تحتوي على UI: `docs/guides/USER_GUIDE.md` يذكرها
- [ ] إذا كانت الميزة الجديدة تحتوي على API: تم تحديث `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`
- [ ] إذا كانت الميزة الجديدة عبارة عن وحدة نمطية: توجد `docs/<MODULE>.md` مخصصة
- [ ] في حالة تغيير التغيير: يحتوي `docs/guides/TROUBLESHOOTING.md` على ملاحظة ترحيل

### i18n

- [ ] يخرج `npm run i18n:check` من 0 حالة ترجمة — (`.i18n-state.json`) متزامنة مع المستندات المصدر (لا توجد مصادر منجرفة في الوضع الصارم؛ يُعد تحذير وضع التحذير مقبولًا لعمليات لمس المستند في اللحظة الأخيرة، ولكن يجب أن يكون 0 قبل وضع العلامات)
- [ ] `npm run i18n:check-ui-coverage` يخرج 0 — من كل منطقة UI عند أو فوق أرضية التغطية بنسبة 80%
- [ ] تقارير `npm run i18n:sync-ui:dry` 0 مفاتيح مفقودة في جميع اللغات المستهدفة البالغ عددها 66 (كل لغة باستثناء مصدر `en` )
- [ ] إذا تغيرت المستندات الإنجليزية المصدر، فقم بتشغيل `npm run i18n:run` (يتطلب `OMNIROUTE_TRANSLATION_API_KEY` في `.env`) قبل وضع العلامات
- [ ] يمكن تأجيل مساهمات الترجمة إلى الإصدار التالي إذا كانت ثانوية (المسار في CHANGELOG)

### ترحيل قاعدة البيانات

- [ ] إذا كان لدى `src/lib/db/migrations/` ملفات جديدة:
  - [ ] كل هجرة تكون عاطلة (`CREATE TABLE IF NOT EXISTS`، الخ.)
  - [ ] الهجرات ملفوفة في المعاملات
  - [ ] مرقمة بشكل صحيح (بدون فجوات في التسلسل)
- [ ] اختبار التثبيت الجديد: احذف `~/.omniroute/omniroute.db` وقم بتشغيل `npm run dev`
- [ ] اختبار التثبيت الحالي: النسخ الاحتياطي DB، تشغيل الترحيل، التحقق من المخطط
- [ ] يتم التعامل مع ملفات WAL (`-wal`، `-shm`) بشكل صحيح إذا أعاد الترحيل كتابة الجداول

### كتالوج الموفر (تم التحقق من صحته بواسطة Zod)

- [ ] مخطط `src/shared/constants/providers.ts` Zod صالح في وقت التحميل
  - [ ] جميع مقدمي الخدمة لديهم حقول مطلوبة (`id`، `label`، `kind`، إلخ.)
  - [ ] `freeNote` المقدمة لمقدمي الخدمات المجانية الجديدة
  - [ ] موفرو OAuth لديهم `oauthConfig` مسجلين في `src/lib/oauth/constants/oauth.ts`
- [ ] إذا تمت إضافة موفر جديد: المنفذ المقابل في `open-sse/executors/`
- [ ] إذا كان التنسيق غير OpenAI: مترجم بتنسيق `open-sse/translator/`
- [ ] الموديلات المسجلة في `open-sse/config/providerRegistry.ts`
- [ ] اختبارات الوحدة في تصنيف مزود تغطية `tests/unit/` والتوجيه

### سطح المكتب (Electron)

إذا تغيرت `electron/` :

- [ ] `npm run electron:smoke:packaged`
- [ ] تم اختبار الإصدارات لواحد على الأقل من `:win` و `:mac` `:linux`
- [ ] شهادات توقيع الرمز غير منتهية الصلاحية (في حالة التوقيع)
- [ ] نسخة `electron/package.json` تتطابق مع الجذر `package.json`
- [ ] يتم تحديث مؤشر القناة تلقائيًا في حالة الإصدار إلى `stable`

### بناء التخطيط

يستخدم المستودع ثلاثة أدلة إخراج متميزة — لا تخلط بينها أبدًا:

| دليل      | غاية                                                             | تتبع؟           |
| --------- | ---------------------------------------------------------------- | --------------- |
| `src/`    | مصدر التطبيق (TypeScript / TSX)                                  | نعم             |
| `.build/` | بناء وسيطة — `next build` الإخراج (`distDir`)                    | لا (تم التجاهل) |
| `dist/`   | حزمة npm القابلة للشحن، — تم تجميعها بواسطة `assembleStandalone` | لا (تم التجاهل) |

> **ملاحظة المشغل:** يبقى دليل الصور VPS البعيد `/usr/lib/node_modules/omniroute/app/`. فقط** في الريبو** تم نقل إخراج البناء (`app/` → `dist/`). مهارات النشر rsync `dist/` محتويات في `app/` dir — البعيد ولا يلزم إجراء تغييرات على مسار VPS.

**تدفق بناء واحد:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

قم بتشغيل NOT `npm run build` متبوعًا بـ `npm run build:cli` منفصل لنشر — استخدم `npm run build:release` الذي يقوم بإعادة بناء نظيف + Sentinel في أمر واحد.

### التحقق من صحة قطعة أثرية

- [ ] `npm run build:release` ينجح و `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` نظيفة — لا `app.__qa_backup`، `scripts/scratch`، `package-lock.json`، أو غيرها من المخلفات المحلية
- [ ] `dist/server.js` موجود بعد البناء
- [ ] دخان وقت التشغيل المحلي الاختياري: `npm run dev:candidate -- validate` بعد أن يقوم `npm run dev:candidate -- build` بتشغيل كرة القطران المعبأة على `DATA_DIR` معزولة ويتحقق `/api/health` + `/v1/models` (راجع [المسار الذهبي للمساهمة](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### وضع العلامات والإصدار

- [ ] قبل دمج الإصدار PR: كل ساق** التحقق من صحة تثبيت Docker** نجحت على رأسها. يؤدي إغلاق PR إلى إلغاء عمليات التشغيل التي لا تزال في قائمة الانتظار أو قيد التنفيذ
- [ ] قبل العلامة: بروفة `npm-publish.yml` (`dry_run=true`) باللون الأخضر للالتزام بالعلامة ( [تفاصيل](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] عند إصدار رأس PR، انتهت وظائف `Lint` و `Build` و `Unit Tests` كـ `success`. يمر `Gate / CI` أيضًا عند تخطيه
- [ ] بعد الدمج، قم بتشغيل `git fetch origin main` وقارن بين الملفات: `git diff --name-only <release PR head> origin/main`. لا يوجد إخراج يعني أن `main` لديه نفس الملفات مثل PR. قبل العلامة، انتظر تشغيل كل وظيفة `main`، لأن بعضها يعمل هناك فقط، مثل `Ecosystem E2E` و `Electron Package Smoke`. الاستثناءات هي `Unit Tests`، التي مرت بالفعل على PR، والوظائف التي تحتاج إليها: `Coverage`، `SonarQube`، `Gate / CI` و `CI Dashboard`. اقرأ تلك عندما ينتهي التشغيل. وظيفة حمراء توقف العلامة حتى يقرأها شخص ما. أي إخراج يعني انتظار التشغيل بأكمله. وفي كلتا الحالتين، تظل بروفة npm وعمليات التثبيت Docker أعلاه مطلوبة
- [ ] تشغيل `/generate-release-cc` (مهارة Claude Code ):
  - يقوم بإنشاء علامة `vX.Y.Z`
  - يدفع العلامة والفرع
  - يفتح إصدار GitHub بنص سجل التغيير
  - إرفاق مثبتات Electron (إذا تم إنشاؤها)

تأتي إحصائيات الإصدار من `CHANGELOG.md` الخاص بالعلامة، لذا تحقق من إجمالياتها قبل وضع العلامات. يمكن أن يكون للهيئة التي تم تشكيلها قبل المصالحة الأخيرة تهم أخرى. تقديم كلا الملفين معا** بعد وضع العلامات** ، وتوقف في حالة فشل العرض. يمكن أن يتجاوز دفتر الأستاذ الكامل حد نص GitHub البالغ 125000 حرف، لذلك يتم إدراجه في المرفق ويحتفظ النص بالمسودة المنسقة مع الإحصائيات ذات العلامات.

- [ ] أو يدويًا:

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

الوسيطة الثالثة هي مسودة Markdown المنسقة: ملاحظات الترقية، والإبرازات، والاعتمادات. وبدون ذلك، لن يكون لدى النص سوى الإحصائيات ذات العلامات ومؤشر إلى المرفق.

استخدم دليل الإخراج الجديد. يجب أن تشتمل المسودة على قسم `Release by the numbers` واحد مع صفي المساهمين. إذا كانت تسمية `Entries by type` المجاورة لها موجودة، فيجب أن يتبعها الجدول الخاص بها. يستبدل العارض الجداول التي تم إنشاؤها بالإصدار المميز ويحتفظ بالإبرازات المحيطة؛ فهو لا يقرأ أبدًا سجل تغييرات شجرة العمل أو يعيد حساب إجماليات المساهمين. قم بفحص النص والأصل المقدم قبل نشر أو تحديث إصدار GitHub. لا تنشر المسودة السابقة.

### نشر

استخدم مهارات النشر Light rsyncflow — no `npm pack` و no `npm i -g`:

- [ ] استخدم مهارة النشر التي تطابق الهدف:
  - `/deploy-vps-local-cc` — محلي VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — أكاماي VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — على حد سواء
- [ ] قبل النشر، تأكد من `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] يجب تشغيل البناء حيث تكون `node_modules` حقيقية (الخروج الرئيسي أو `npm ci`'d Worktree — NOT شجرة عمل مرتبطة رمزيًا)
- [ ] مثيل اختبار الدخان الذي تم نشره:
  - افتح `/dashboard/health` → تحقق من إصدار سلسلة المطابقة للإصدار
  - تشغيل طلب `/v1/chat/completions` ضد موفر معروف
  - تحقق من إرجاع `/api/monitoring/health` لقواطع الدائرة `CLOSED`
  - تأكيد استجابة وسائل النقل MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### ما بعد الإصدار

- [ ] قبل فتح PR الذي يعيد `main` إلى فرع الإصدار التالي، قم بتشغيل قاعدة الكتالوج التي سيواجهها PR. قم بتشغيله على فرع PR الخاص (يطبع `SKIP` على فرع الإصدار)، مع تعيين `BASE_SHA` على طرف فرع التحرير: `node scripts/i18n/check-key-completeness.mjs --mode=pr`، ثم مرة أخرى باستخدام `--catalog=cli`. افتح PR جاهزًا للمراجعة، وليس كمسودة
- [ ] تشغيل `/capture-release-evidences-cc` (مهارة Claude Code )
  - يلتقط WebP screenshots/recordings من الميزات الجديدة
  - يعلق على ملاحظات الافراج / بلوق وظيفة
- [ ] تحديث مناقشات GitHub / Discord مع إعلان الإصدار
- [ ] فتح معلما للإصدار التالي
- [ ] إذا كان الأمر بالغ الأهمية: قم بتثبيت المناقشة أو النشر في `news.json` للشعار داخل التطبيق

### بوابة إطلاق الرادار العامة

إعلان الرادار ملتزم عمدا `active: false`. التنشيط هو تغيير منفصل بعد إثبات كل عنصر أدناه:

- [ ] يتم دمج جميع الرادارات PRs المكدسة ويكون طرف التحرير CI باللون الأخضر
- [ ] قم بالنشر والتأكد من أن شاشات الرادار مرئية بشكل افتراضي وأن مزامنة الخلاصة تظل في وضع الخمول حتى يتم الاشتراك
- [ ] قم بتدخين `GET /planos` و `/termos` و `/privacidade` و `/reembolso` على مضيف الرادار المسمى
- [ ] سجل المشغل identity/contact/address والمراجعة القانونية المعتمدة من المالك في الخدمة الخاصة
- [ ] قم بتمرين Stripe Checkout وخطاف الويب الموقع في وضع الاختبار فقط
- [ ] قم بتسليم بريد إلكتروني مشفر للمعاملات مرة واحدة باستخدام sender/domain المعتمد
- [ ] إثبات استعادة النسخة الاحتياطية وإجراء بحث واحد خاضع للإشراف ومحدد بالميزانية
- [ ] الموافقة على سياسة مراجعة BRL/PIX قبل قبول أدلة التبرع
- [ ] تمكين الخروج العام فقط بعد البوابات السابقة، ثم تفعيل `news.json` ID الجديد
- [ ] تأكد من أن شعار الصفحة الرئيسية يستخدم نسخة محلية وأن ID الجديد يظهر مرة أخرى بعد استبعاد ID الأقدم

## اختبار دخان للخدمات المضمّنة (v3.8.4+)

قبل إصدار أي نسخة تتضمن تغييرات في الخدمات المضمّنة، تحقّق مما يلي:

### الإقلاع بقاعدة بيانات جديدة (يكشف تعارضات الترحيل — أُضيف بعد الإصلاح العاجل للإصدار v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — انتظر 10 ثوانٍ حتى يكتمل الإقلاع
- [ ] يُرجع `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` القيمة `"9router"` (وليس 404، وليس 500). يؤكد ذلك تطبيق الترحيل `071_services.sql` + إضافة الصف الأولي.
- [ ] يُرجع `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` عدد 3 صفوف.
- [ ] يُرجع `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` عدد صفين (للتحقق من تطبيق `070_webhooks_kind_metadata.sql`).
- [ ] ينجح `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` — للحماية من التعارضات المستقبلية.

### 9Router

- [ ] يُرجع `POST /api/services/9router/install` الحالة 200 مع `installedVersion` خلال أقل من دقيقتين
- [ ] يُرجع `POST /api/services/9router/start` الحالة 200 و`state: "running"` خلال أقل من 30 ثانية
- [ ] يُبلغ `GET /api/services/9router/status` عن `health: "healthy"`
- [ ] يُرجع `POST /v1/chat/completions` مع `"model": "9router/auto/..."` الحالة 200 (توجيه متكامل من طرف إلى طرف عبر 9Router)
- [ ] يعرض `GET /dashboard/providers/services/9router/embed/dashboard` واجهة 9Router الأصلية داخل الوكيل (من دون إطار iframe مباشر يشير إلى `127.0.0.1:port`)
- [ ] يُرجع `POST /api/services/9router/rotate-key` القيمة `{ keyRotated: true }`، وتُعاد خدمة التشغيل بصورة سليمة
- [ ] يُرجع `POST /api/services/9router/stop` الحالة 200 و`state: "stopped"`
- [ ] يُرجع `GET /api/services/9router/logs?tail=50` تدفق SSE مع حدث `snapshot` يحتوي على الأسطر الحديثة
- [ ] تُرجع عملية التثبيت في بيئة لا تحتوي على `npm` ضمن PATH الحالة 500 مع رسالة خطأ واضحة وسهلة الفهم (من دون تتبّع للمكدس)

### CLIProxyAPI

- [ ] يُرجع `POST /api/services/cliproxy/install` الحالة 200 خلال أقل من دقيقتين
- [ ] يُرجع `POST /api/services/cliproxy/start` الحالة 200 و`state: "running"` خلال أقل من 30 ثانية
- [ ] يُبلغ `GET /api/services/cliproxy/status` عن `health: "healthy"`
- [ ] يُرجع `POST /api/services/cliproxy/stop` الحالة 200 و`state: "stopped"`
- [ ] يُرجع `GET /api/services/cliproxy/logs?tail=50` تدفق SSE

### اختبار انحدار الأمان

- [ ] يُرجع `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` القيمة `403 LOCAL_ONLY`
- [ ] يُرجع `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` القيمة `403 LOCAL_ONLY`
- [ ] لا تحتوي استجابات الأخطاء من `/api/services/*` على `err.stack` أو مسارات ملفات مطلقة

## v3.8.0 الشيكات +

قبل شحن أي إصدار v3.8.x، تحقق من هذه العناصر الإضافية:

- [ ] أحذية `omniroute --tray` على macOS (تم تثبيت systray2 في `~/.omniroute/runtime/`)
- [ ] تشغيل `omniroute --tray` على Linux (يتطلب DISPLAY؛ خطأ جميل إذا لم يتم تعيينه)
- [ ] أحذية `omniroute --tray` على Windows (PowerShell NotifyIcon، لا توجد ثنائيات إضافية)
- [ ] `omniroute config tray enable` ينشئ إدخال التشغيل التلقائي؛ تعطيل إزالته
- [ ] يقوم `npm install -g omniroute@<this-version>` بتشغيل مرحلة ما بعد التثبيت دون الخروج المميت
- [ ] يحتفظ مسار التحديث بـ deps الاختيارية: يقوم `omniroute update --apply` والمُحدِّث التلقائي بتشغيل `npm install -g … --include=optional` لذا فإن `optionalDependencies` (better-sqlite3 و keytar و llmlingua SLM stack: `@atjsh/llmlingua-2@3.0.0` و `@huggingface/transformers` و `js-tiktoken`) ينجو من التحديث. تحتاج طبقة Ultra `modelPath` SLM أيضًا إلى نموذج tinybert، الذي يتم تنزيله تلقائيًا إلى `${DATA_DIR}/models/llmlingua` عند الاستخدام الأول. يقوم Postinstall (`scripts/build/colocateOptionals.mjs`) بعد ذلك بتحديد موقع الإغلاق الاختياري SLM في `dist/node_modules` بحيث يقوم العامل بحل مثيل SINGLE `@huggingface/transformers` ^4.3.2 — وحزم التتبع المستقلة فقط المحولات، وليس الاختيارية المستوردة ديناميكيًا، لذلك بدون هذا سيقوم العامل بتحميل llmlingua-2 مقابل محولات الجذر وسيتم فتح طبقة SLM بصمت.
- [ ] يعمل `omniroute status` بدون `.env` (مسار الرمز المميز CLI، الاسترجاع فقط)
- [ ] `curl http://localhost:20128/api/shutdown` تُرجع 401 (مسار محمي دائمًا)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` ترجع 401 (حارس الاسترجاع)
- [ ] يتحول وقت تشغيل SQLite إلى `bundled` عند التشغيل لأول مرة (ثنائي مجمع صالح للنظام الأساسي)
- [ ] يعود وقت تشغيل SQLite إلى `runtime` عند حذف `node_modules/better-sqlite3`
- [ ] يعمل مرشح MCP الذكي على ضغط مخرجات `playwright-mcp browser_snapshot` الحقيقية (تقليل ≥ بنسبة 50%)
- [ ] جميع ملفات `skills/omniroute*/SKILL.md` العشرة قابلة للجلب للعامة عبر URL GitHub الخام
- [ ] يعرض معالج الإعداد خطوة جولة المستوى "كيف تعمل" عند الإعداد الجديد
- [ ] تعرض أداة تغطية طبقة لوحة المعلومات الرئيسية أعداد configured/active

---

## 3.9.0 قطع LTS (تم التدرب عليه في 3.8.58)

بعد v3.8.59، الإصدار التالي هو 3.9.0، ويصبح طرفه فرعين طويلي العمر: `stable/v3` (خط v3 LTS، npm `latest`) و `develop` (v4، تم رفعه إلى 4.0.0، npm `nightly`). نموذج branch/channel والمنفذ الأمامي والتسميات موجودة بصيغة [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ؛ الخطة في [ROADMAP](../../ROADMAP.md) (المرحلة 3). يتم القطع مرة واحدة؛ 3.8.58 يتدرب على ذلك من طرف إلى طرف على شوكة، ويغلق 3.8.59 بقائمة [مراجعة GO/NO-GO](./LTS_GO_NO_GO.md).

### التشغيل الجاف (للقراءة فقط، آمن في أي وقت)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` لا ينفذ شيئًا: فهو يقرأ git و `gh` ويطبع الشروط المسبقة — للتسلسل بالكامل (تم حل المصدر، ويحتوي مستودع المصدر على سجل كامل — ولا يمكن لاستنساخ سطحي دفع `stable/v3`، ويرفض الجانب المتلقي الحزمة عند الأصل المطعم الأول، لذلك يتم القطع من استنساخ كامل أو `git fetch --unshallow origin` أول علامة — السابقة موجودة، `package.json` هو الإصدار المستهدف، ومشكلة `release-freeze` مفتوحة، ولا توجد مشكلة `Release branch not green` مفتوحة في فرع إصدار موجود — فرع غير موجود، تقارير `?` غير معروفة، قائمة انتظار — متعددة الاستخدامات لا تصل إلى الإصدار PRs (G11: `config/merge-queue/config.json` صالح، `bases` الخاص به يدير فرع الإصدار، `mode` `live`، التسمية الخاصة به موجودة)، لا تزال مجموعة قواعد `release/*` تحظر الحذف والدفع القسري، و `stable/v3` و `develop` غير موجودين بعد)، خطوتان فرعيتان، التي يطلقها سير العمل الخامل وتتحول شروط `if:` إلى حقيقة (والتي تبقى مُحاطًا بمتغير مستودع أو مُثبت في المستودع الأساسي)، وعلامات التوزيع المتوقعة (`latest` → 3.9.0 و `next` و `nightly` فارغة) والتراجع. الخروج `0` = `RESULT: READY`، `1` = فشل شرط مسبق للحظر (`✗`)، خطأ في استخدام `2` =. يقوم `--advisory <id,...>` بخفض مستوى الشيك إلى تحذير (`!`) دون إخفاءه.

قم بتشغيل التشغيل الجاف للقطع الحقيقي بينما لا يزال تجميد الإصدار 3.9.0 مفتوحًا — يتم إنشاء الفروع بعد العلامة وقبل أن ترفع المرحلة 12ج التجميد.

### 3.8.58 بروفة (شوكة فقط)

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

تم إنشاء التزام تطوير العثرة باستخدام git Plumbing (لم يتم لمس أي شجرة عمل) ويطرح نفس الملفات الخمسة كالتزام مفتوح للدورة: `package.json` و `open-sse/package.json` و `electron/package.json` و `package-lock.json` و `docs/openapi.yaml`. يتم فتح قسم `[4.0.0]` CHANGELOG ومرايا i18n الخاصة به على `develop` بعد ذلك، قبل PR الأول. لا يغير البرنامج النصي أبدًا علامات التوزيع npm — التي تتدرب على تلك الموجودة في الحزمة المؤقتة.

### قطعة معاينة PR (يتم إنشاؤها مرة واحدة، والترويج لنفس البايتات)

تقوم `.github/workflows/preview-artifact.yml` ببناء كرة قطران إنتاجية واحدة من رأس PR وتتحقق من صحة هذا البناء الدقيق (شريحة #8084 (أ)). نفس المستودع PRs فقط؛ لم يتم نشر أي شيء.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

يقوم التشغيل بإجراء `npm ci` `npm run build:cli-api` و `npm run build:release` و `npm run check:pack-artifact` وحزم tarball وتشغيل `npm run check:pack-boot` (أسرار مزيفة وبيانات سريعة الزوال) وإعادة الحزم والفشل ما لم يكن الملخص متطابقًا، ثم تسجيل `artifact-identity.json` (head SHA وbase SHA وlockfile hash وplatform وarch وnode ABI وbubler وسياسة البناء — `scripts/release/artifact-identity.mjs`) ويشهد على tarball في ملف منفصل وظيفة. الترويج للمعاينة يعني تثبيت كرة القطران هذه: لا تقم أبدًا بإعادة البناء من المصدر.

### القطع (3.9.0، بعد GO)

1. GO المسجلة في [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` يطبع `RESULT: READY`.
3. أنشئ الفروع على `origin` يدويًا باستخدام الأوامر التي يطبعها التشغيل الجاف — الذي يرفض البرنامج النصي دفعه إلى `origin`. لإعادة استخدام التزام التطوير الذي تمت مراجعته، قم بإجراء بروفة `--execute` على الطرف 3.9.0 مقابل شوكتك أولاً؛ يطبع كلاً من SHAs، ويمكن دفع نفس الالتزامات:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. قم بحماية `stable/v3` و `develop` (قائمة انتظار دمج مجموعات القواعد + ) قبل وصول PR الأول.
5. يتم تشغيل سير العمل الخامل من خلال وجود الفرع: `forward-port.yml` (ادفع إلى `stable/v3`) و `validate-stable-pr.yml` (PRs إلى `stable/v3`) و `nightly-v4-build.yml` (يبني `develop`). قبل بدء البث المباشر، قم بتعيين سر مستودع `secrets.FORWARD_PORT_TOKEN` (بحيث يعمل CI على المنفذ الأمامي PRs); يظل النشر الليلي متوقفًا حتى يقوم المالك بتعيين متغير المستودع `vars.NIGHTLY_PUBLISH` إلى `true` ويقبل npm Trusted Publishing `nightly-v4-build.yml`. دقة القناة هي `scripts/release/dist-tag.mjs`، وهو نفس المحلل الذي يستخدمه `npm-publish.yml`.
6. التحقق من القنوات: يعرض `npm view omniroute dist-tags --json` `latest` = 3.9.0 ولا يوجد `next` / `nightly` حتى يتم نشر الإصدار 4.
7. التراجع، إذا لزم الأمر: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` و `npm dist-tag add omniroute@3.8.59 latest`.

---

## التراجع عن الإصدار

إذا كان الإصدار يحتوي على مشكلة حرجة:

1. `gh release edit vX.Y.Z --prerelease` (يضع علامة عليه بأنه ليس الأحدث)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (فقط إذا لم يكن المستخدمون قد اعتمدوه بعد)
3. أو: إصلاح عاجل على `release/vX.Y.0` ← إصدار تصحيحي `vX.Y.(Z+1)`
4. أبلغ فورًا عبر GitHub Discussions وDiscord

## قواعد صارمة

- لا تلتزم بالتغييرات مباشرةً في `main` مطلقًا
- لا تستخدم `git push --force` مطلقًا مع `main` أو فروع `release/*`
- لا تتخطَّ خطافات Husky (`--no-verify`) مطلقًا
- لا تلتزم مطلقًا بالأسرار أو بيانات الاعتماد أو ملفات `.env`
- يجب أن تظل التغطية ≥60/60/60/60 (التعليمات/الأسطر/الدوال/الفروع)
- أدرج الاختبارات أو حدّثها دائمًا عند تغيير كود الإنتاج في `src/` أو `open-sse/` أو `electron/` أو `bin/`

## فحص المزامنة الآلي

شغّل أداة التحقق من مزامنة الوثائق محليًا قبل فتح طلب سحب:

```bash
npm run check:docs-sync
```

يُشغّل CI هذا الفحص أيضًا في `.github/workflows/ci.yml` (مهمة التدقيق).
