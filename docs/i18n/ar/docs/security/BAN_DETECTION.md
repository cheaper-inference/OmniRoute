# Account-Ban / Banned-Keyword Detection (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

يفحص OmniRoute استجابات الأخطاء الواردة من موفّري الخدمة بحثًا عن إشارات تدل على أن
**الحساب متوقف نهائيًا** (معلّق / مُعطّل / محظور بسبب مخالفة شروط الخدمة)، وعند
العثور على تطابق، ينقل ذلك الاتصال إلى **حالة `banned` نهائية** كي لا يعود
مُختارًا للطلبات. وهذا ما تضبطه بطاقة إعدادات **الأمان → الكلمات المحظورة**
("كلمات إضافية تؤدي إلى اكتشاف الحظر الدائم للحساب. تنطبق الكلمات المضمّنة دائمًا.").

توثّق هذه الصفحة القائمة المضمّنة، ومسار الاكتشاف، ونطاقه، وكيفية إضافة
كلمات مخصّصة بأمان، وكيفية استعادة اتصال تم وضع علامة عليه. وتُعدّ الحالة
النهائية نفسها جزءًا من نموذج المرونة — راجع
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("الحالات النهائية").

**المصدر المرجعي:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`، و`getMergedBannedSignals()`، و`isAccountDeactivated()`)،
بالإضافة إلى `open-sse/services/errorClassifier.ts` لفئة التحقق غير النهائية
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) ولتفرّع
403 الذي يستخدمها.

## الكلمات الرئيسية المضمنة

تنطبق هذه السلاسل الفرعية السبعة دائمًا (غير حساسة لحالة الأحرف)، بغض النظر عن أي قائمة مخصصة:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> تتطور هذه القائمة مع تغيير مقدمي الخدمة لصيغة الحظر الخاصة بهم. النسخة المعتمدة هي `ACCOUNT_DEACTIVATED_SIGNALS` في `open-sse/services/accountFallback.ts`; تعامل مع الكتلة أعلاه كلقطة.

### ليس حظرًا: مطالبات التحقق القابلة للتنفيذ من قبل المشغل

`verify your account to continue`** اعتاد أن يكون** في القائمة أعلاه. إنها ليست إشارة حظر وهي موجودة الآن في `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`، والتي تُصنف على أنها `PROJECT_ROUTE_ERROR` قابلة للاسترداد بدلاً من إنهاء الاتصال.

Google Cloud Code / Antigravity يعيده كـ `403 VALIDATION_REQUIRED`. إنها** عابرة وتنطلق على حسابات صحية كاملة الحصص** تم قياس — عند النشر المباشر (2026-09-25، `proxy_logs`): أعاد اتصال Antigravity واحد 33 من هذه الـ 403 في غضون 10 دقائق وبقي `active`، في حين تم حظر اتصال شقيق يحمل 100% من حصته على جميع النوافذ الـ 17 بشكل دائم بواسطة** أعزب** واحد. كان الاختلاف الوحيد هو المحاولة التي تم تقديمها.

التمييز مهم لأن المطابقة الطرفية هي `permanent: true` (فترة تهدئة لمدة عام واحد، ولا يتم الاسترداد تلقائيًا أبدًا)، بينما يقوم المشغل بمسح مطالبة التحقق في المتصفح. يؤدي الاحتفاظ بالعبارة في قائمة الحظر أيضًا إلى جعل فرع الكود السحابي 403 القابل للاسترداد في `classifyProviderError` غير قابل للوصول لهذه الصياغة، لأنه يتم تقييم `accountDeactivated` أولاً — لذلك لا يمكن تشغيل استرداد مسار المشروع المضاف لـ Gemini Code Assist في [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) و [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452).

ثلاث مجاورة،** متفرق** لا تعد جداول الإشارة جزءًا من عملية اكتشاف الكلمات الرئيسية المحظورة:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota المنضب (`insufficient_quota`, `credit_balance_too_low`, `payment required`, ...) → محطة `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** غير محطة** ; يمكن استرداد تحديث الرمز المميز.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** غير محطة** ; يجب على المشغل إعادة التحقق من الحساب في البداية. يعيش في `open-sse/services/errorClassifier.ts` (الاثنان الآخران يعيشان في `accountFallback.ts`). انظر القسم أعلاه.

ملاحظة: العبارات العابرة الشائعة مثل**`rate limit`** / `429` يتم التعامل معها من خلال مسار تباطؤ معدل الحد / الاتصال وهي** لا** إشارات الحظر.

## تدفق الكشف

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- المباراة عبارة عن** سلسلة فرعية غير حساسة لحالة الأحرف** بحث في الرد** جسم** (`isAccountDeactivated`، `accountFallback.ts`).
- يتم إطلاق إنهاء `banned` الدائم على جسم الإشارة المحظورة في أي حالة HTTP** باستثناء 408 و429 و5xx** (الحالة المؤقتة التي تقتبس عبارة الحظر فقط ليست حظرًا)، عبر `markAccountUnavailable` → `checkFallbackError`. الأضيق**`deactivated`** تتم كتابة التسمية (`isActive=false` عندما لا يحتوي الاتصال على مفاتيح API احتياطية) بواسطة مسار `chatCore.ts` المضمن**HTTP 401 / 403** (مصنف عبر `classifyProviderError` → `ACCOUNT_DEACTIVATED`). لاحظ أن مسار `markAccountUnavailable()` يكتب حالة طرفية _ مختلفة —**`expired`** — لنفس إشارة `ACCOUNT_DEACTIVATED` (عبر `resolveTerminalConnectionStatus`) ، لذلك يمكن أن يظهر الحظر نفسه إما على شكل `deactivated` أو `expired` اعتمادًا على المسار الذي يتعامل مع الاستجابة. (يقول تعليق الكود الأقدم "عندما يحتوي نص 401 على هذه السلاسل" — الذي يقلل من السلوك الحالي.)
- يتم استبعاد اتصال `banned` من التحديد في كل مكان تتم فيه تصفية الحالات الطرفية (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## النطاق — موفّرو الخدمة الذين يتم فحصهم

**جميع موفّري الخدمة.** يعمل الفحص ضمن مسار معالجة الأخطاء العام الذي تمر عبره
كل طلبات المنبع الفاشلة — وهو **غير** مقيّد بأدوات جمع بيانات
OAuth/الاشتراكات. وتكون الحالة النهائية الناتجة خاصة بكل **اتصال**،
وليس بكل موفّر خدمة.

مع ذلك، فإن _السلاسل النصية_ المضمّنة موجّهة نحو موفّري الاشتراكات/OAuth
المعرّضين فعليًا لخطر الحظر (ChatGPT Web Codex وClaude Web وCodex وMuse Spark
وAntigravity). لن يشغّل موفّر يعتمد على مفتاح API أداة الكشف إلا إذا احتوى
نص الخطأ حرفيًا على إحدى السلاسل الفرعية.

يتحكم `autoDisableBannedScope` (`all` | `subscription`، والقيمة الافتراضية `all`)
فيما إذا كانت المطابقة ستعيّن أيضًا `isActive=false`. وتعني `subscription`
المقاعد ذات نمط تسجيل الدخول (الاشتراكات المدفوعة والحسابات المجانية، بما في
ذلك جلسات ملفات تعريف الارتباط على الويب). ولا يزال النظام يسجّل
`testStatus=banned` لمفاتيح API مسبقة الدفع، لكنه يُبقيها ضمن مجموعة التوجيه.
أما التصميم الدائم فهو تجاوز خاص بكل موفّر خدمة وكل حساب؛ والتعداد العام هو
التطبيق الأولي.

## كلمات الحظر المخصصة

أضف الكلمات المفتاحية أو أزلها من **الأمان ← كلمات الحظر** (تُحفَظ كإعداد
`customBannedSignals` عام عبر `PATCH /api/settings`). وتُضاف هذه الكلمات
**إلى** القائمة المضمّنة — ولا تستبدلها أبدًا — ويُعاد تحميلها فور الحفظ
(وكذلك عند بدء التشغيل) عبر `setCustomBannedSignals()`. يقتصر طول كل كلمة
مفتاحية على 200 حرف؛ ولا يوجد حد لطول المصفوفة.

**⚠ خطر النتائج الإيجابية الخاطئة — اختر عبارات محددة.** يعتمد الكشف على مطابقة
سلسلة فرعية أولية في نص الاستجابة بالكامل، وتكون المطابقة **دائمة** (فترة تهدئة
مدتها سنة واحدة، واسترداد يدوي). وقد تتسبب كلمة مفتاحية عامة في حظر اتصال سليم
تمامًا:

- **سيئ:** `quota` و`limit` و`error` و`denied` — تظهر في كثير من الأخطاء المؤقتة.
- **جيد:** جمل الحظر الكاملة، مثل `your account has been suspended for`
  و`account permanently banned` و`violation of our terms`.

اختر أطول عبارة واضحة لا لبس فيها يعيدها موفّر الخدمة عند حدوث حظر فعلي. وعند
الشك، راقب أولًا `lastError` الخاص بالاتصال، ثم أضف الصياغة الدقيقة.

## استرداد اتصال تم وضع علامة عليه

الحالات النهائية `banned` / `deactivated` **لا تسترد عافيتها تلقائيًا أبدًا**
(إذ تُستبعد من دورة الاسترداد الاستباقي — ولا تسترد تلقائيًا سوى فترات التهدئة
`unavailable`). يجب على المشغّل مسحها صراحةً:

1. **أعِد اختبار الاتصال** — إجراء **الاختبار** في لوحة المعلومات
   (`POST /api/providers/{id}/test`)؛ إذ يعيد الفحص الناجح `testStatus` إلى
   `active` ويمسح حقول الأخطاء.
2. **أعِد المصادقة / عدّل بيانات الاعتماد** — بالنسبة إلى موفّري OAuth، أعِد
   تشغيل تدفق تسجيل الدخول / التحديث؛ وتعيّن مسارات إنشاء/استيراد موفّر الخدمة
   `isActive = true`.
3. **أعِد تمكين الاتصال** — إذا عيّن التعطيل التلقائي `isActive = false`
   (للنطاق `all`، أو `subscription` لاتصال OAuth/ملفات تعريف الارتباط/الجلسة)،
   فأعِد تشغيله بعد إصلاح الحساب.

لا يوجد زر منفصل «لمسح علامة الحظر» — يتم الاسترداد بإعادة الاختبار أو إعادة
المصادقة أو إعادة التمكين، بما يتوافق مع قاعدة الحالة النهائية العامة في
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## عزل الفحص (اختبار جميع النماذج)

إن **الفشل الناشئ عن فحص** (عمليات إرسال اختبار جميع النماذج / فحص السلامة
المنفّذة داخل `runAsProbe`) لا يزيل اتصالًا من المجموعة أبدًا (#9817): بل
**يُسجَّل لأغراض الرؤية** (`last_error` و`last_error_type` و`error_code`
و`last_error_at`)، لكنه يتخطى **كل** تغيير في حالة التوجيه — فترات التهدئة،
والحالات النهائية (`banned` / `deactivated` / `credits_exhausted`)، وعمليات
الحظر لكل نموذج، وقاطع دائرة موفّر الخدمة، وذاكرة الحصة المؤقتة ذات الخمس دقائق،
وتحديث رمز OAuth، والتعطيل التلقائي. لا يؤدي إلى التعطيل سوى فشل يحدث في مسار
طلب حقيقي. والخطأ المسجّل هو ما يجعل الحساب الموضوع عليه علامة ظاهرًا في لوحة
المعلومات بينما يواصل خدمة حركة البيانات.

نقطة القرار الوحيدة هي `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`)، وتستشيرها **كل** المواضع التي يمكن أن
تغيّر حالة التوجيه نتيجة فشل ناشئ عن فحص:

- `markAccountUnavailable` (`auth.ts`) — التسجيل فقط (النص الأولي في
  `lastError`، و`lastErrorType`، و`errorCode`، و`lastErrorAt`؛ ومن دون
  `backoffLevel` **عمدًا**، لأنه سيؤدي إلى تشغيل التناقص التلقائي وقت الاختيار
  ومحو السجل)
- `maybeAutoDisableBannedAccount` — لا تعطيل تلقائي
- `chatCore` — ‏FORBIDDEN وACCOUNT_DEACTIVATED وQUOTA_EXHAUSTED (التسجيل فقط،
  من دون الحالة النهائية `credits_exhausted`)، وGEO_BLOCKED (لا استبعاد لمدة
  24 ساعة)، وMODEL_NOT_FOUND (لا `lockModel`)، والتحويل عند فشل تدوير حساب
  codex بسبب 429 (لا `markCodexScopeRateLimited`، ولا حفظ
  `rate_limited_until`، ولا مسح ارتباط الجلسة)، و`persistCodexQuotaState`
  (لا كتابة لحالة الحصة ولا إبطال لذاكرة التخزين المؤقت)، و`recordKeyHealthStatus`
  (لا تغيير في مدوّر سلامة المفاتيح)
- تحديث OAuth — سواء التحديث الاستباقي في قاعدة المنفّذ
  (`base.ts` و`execute()`، من دون استهلاك تدوير رمز التحديث) أو مسار 401/403
  التفاعلي في `chatCore` (لا تعطيل بحالة `expired`)
- `chat.ts` — لا يحدث أي تدهور لقاطع دائرة موفّر الخدمة أو لذاكرة الحصة المؤقتة
  ذات الخمس دقائق (`markAccountExhaustedFrom429`)

الخطأ المسجّل هو ما يجعل الحساب الموضوع عليه علامة ظاهرًا في لوحة المعلومات
بينما يواصل خدمة حركة البيانات. ملاحظة: يخزّن سجل الفحص نص الخطأ **الأولي**
(غير المقتطع)، بخلاف اقتطاع `slice(0,100)` في المسار الحقيقي.

يمكن للمشغّلين الذين يستخدمون اختبار الجميع كأداة صيانة استعادة السلوك السابق
(يُحتسب الفحص كتوليد حقيقي) عبر أي مما يلي:

- الإعداد `probeCanDisable` (`POST /api/settings` مع
  `{"probeCanDisable": true}`، أو تعديل مباشر في قاعدة بيانات `key_value`)، أو
- علامة الميزة **`PROBE_CAN_DISABLE=true`** (تجاوز عبر البيئة أو قاعدة البيانات؛
  وتكون لها الأولوية على الإعداد).

آلية الأمان عند الفشل: إذا أدى البحث عن العلامة أو الإعدادات إلى طرح خطأ، يظل
العزل مفعّلًا.

## ملفات المصدر

| المجال                                      | الملف                                                                                                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| جداول الإشارات + المطابقة                   | `open-sse/services/accountFallback.ts`                                                                        |
| الإنهاء / الاستمرارية                       | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| نطاق التعطيل التلقائي                       | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| التصنيف المضمّن                             | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| استثناء استعادة الحالة النهائية             | `src/lib/quota/connectionRecovery.ts`                                                                         |
| تحميل الكلمات المفتاحية المخصصة وقت التشغيل | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| واجهة مستخدم الإعدادات                      | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
