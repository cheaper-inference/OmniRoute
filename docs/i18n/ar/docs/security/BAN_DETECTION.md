# Account-Ban / Banned-Keyword Detection (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

يقوم OmniRoute بمسح استجابات الأخطاء الأولية بحثًا عن الإشارات التي تشير إلى الموفر** الحساب ميت إلى الأبد** (معلق / معطل / محظور في شروط الخدمة)، وعند المطابقة، ينقل هذا الاتصال إلى ملف** حالة `banned` الطرفية** لذلك لم يعد محددًا للطلبات. هذا ما** إعدادات → Resilience → الكلمات الرئيسية المحظورة** تكوينات بطاقة الإعدادات ("الكلمات الرئيسية الإضافية التي تؤدي إلى اكتشاف حظر دائم للحساب. تنطبق دائمًا الكلمات الرئيسية المضمنة.").

توثق هذه الصفحة القائمة المضمنة، وتدفق الكشف، ونطاقه، وكيفية إضافة كلمات رئيسية مخصصة بأمان، وكيفية استرداد الاتصال الذي تم وضع علامة عليه. الحالة الطرفية نفسها هي جزء من نموذج المرونة — انظر [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("الحالات الطرفية").

**مصدر الحقيقة:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`)، بالإضافة إلى `open-sse/services/errorClassifier.ts` لفئة التحقق غير الطرفية (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) وللفرع 403 الذي يستهلكها.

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
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- المباراة عبارة عن** سلسلة فرعية غير حساسة لحالة الأحرف** بحث في الرد** جسم** (`isAccountDeactivated`، `accountFallback.ts`).
- أ** مدمج** يتم احتساب الكلمات الرئيسية فقط في كلمات الموفر. صفحة HTML تأتي من وكيل أو CDN أمام المزود، لذلك فهي ليست حكما. الكلمة الأساسية التي يتكرر الخطأ فقط بين علامتي الاقتباس (`Unknown value: '...'`) ليست كذلك.** مخصص** الكلمات الرئيسية ليس لها استثناء.
- يتم إطلاق إنهاء `banned` الدائم على جسم الإشارة المحظورة في أي حالة HTTP** باستثناء 408 و429 و5xx** (الحالة المؤقتة التي تقتبس عبارة الحظر فقط ليست حظرًا)، عبر `markAccountUnavailable` → `checkFallbackError`. الأضيق**`deactivated`** تتم كتابة التسمية بواسطة مسار `chatCore.ts` المضمّن**HTTP 401 / 403** (مصنف عبر `classifyProviderError` → `ACCOUNT_DEACTIVATED`) عندما لا يحتوي الاتصال على مفاتيح API احتياطية ويقوم الإعداد أعلاه بإيقاف تشغيله. مع إيقاف الإعداد، أو خارج نطاقه، يكتب هذا المسار `banned` ويترك `isActive` كما هو. لاحظ أن مسار `markAccountUnavailable()` يكتب حالة طرفية _ مختلفة —**`expired`** — لنفس إشارة `ACCOUNT_DEACTIVATED` (عبر `resolveTerminalConnectionStatus`) ، لذلك يمكن أن يظهر الحظر نفسه إما على شكل `deactivated` أو `expired` اعتمادًا على المسار الذي يتعامل مع الاستجابة. (يقول تعليق الكود الأقدم "عندما يحتوي نص 401 على هذه السلاسل" — الذي يقلل من السلوك الحالي.)
- يتم استبعاد اتصال `banned` من التحديد في كل مكان تتم فيه تصفية الحالات الطرفية (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## نطاق — الذي يتم فحص مقدمي الخدمة

**جميع مقدمي الخدمة.** يتم تشغيل الفحص في المسار العام لمعالجة الأخطاء حيث يتدفق كل طلب فاشل من المنبع عبر —** لا** بوابات إلى كاشطات OAuth/subscription. الحالة الطرفية الناتجة هي لكل** اتصال** ، وليس لكل مزود.

ومع ذلك، فإن _strings_ المضمنة موجهة نحو موفري subscription/OAuth الذين لديهم خطر حظر حقيقي (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). لن يقوم موفر مفتاح API برحلة الكاشف إلا إذا كان نص الخطأ الخاص به يحتوي حرفيًا على إحدى السلاسل الفرعية.

يتحكم `autoDisableBannedScope` (`all` | `subscription`، الافتراضي `all`) فيما إذا كانت المطابقة تقلب `isActive=false` أيضًا. `subscription` تعني مقاعد بنمط تسجيل الدخول (الاشتراكات المدفوعة والحسابات المجانية، بما في ذلك جلسات ملفات تعريف الارتباط على الويب). لا يزال يسجل `testStatus=banned` لمفاتيح API المدفوعة مسبقًا ولكنه يتركها في تجمع التوجيه. التصميم المتين هو تجاوز لكل مزود ولكل حساب؛ التعداد العالمي هو القطع الأول.

مع إيقاف `autoDisableBannedAccounts` (الافتراضي)، أو خارج النطاق، يحتفظ الحساب المرفوض `isActive=true`. لا يزال لا يحصل على حركة مرور، لأن حالة `banned` وحدها تستبعده من الاختيار، ويتخطىه اختبار صحة بيانات الاعتماد الدوري: اختبار بيانات الاعتماد الناجح لا يثبت أن المنبع رفع الرفض. وظائف الخلفية التي تستدعي المنبع من تلقاء نفسها (مزامنة النموذج، والتحقق من صحة النموذج، وأصوات الحصص والتنبيهات، وإعادة تعيين الاعتمادات، وتسجيل الوصول اليومي) تتخطى حساب `banned` أيضًا. لا يؤدي تحديث الرمز المميز أو اختبار الاتصال الفاشل أو فترة التهدئة الجديدة إلى استبدال حالة `banned` للحساب الذي تم تركه قيد التشغيل.

## الكلمات الرئيسية المحظورة المخصصة

إضافة أو إزالة الكلمات الرئيسية في** إعدادات → المرونة → الكلمات الرئيسية المحظورة** (استمر كإعداد `customBannedSignals` العالمي عبر `PATCH /api/settings`). هم** يضاف إلى** لا تعد القائمة المضمنة — بديلاً أبدًا — ويتم إعادة التحميل السريع عند الحفظ (وعند بدء التشغيل) عبر `setCustomBannedSignals()`. كل كلمة رئيسية محددة بـ 200 حرف؛ لا يوجد حد لطول المصفوفة.

**⚠ خطر إيجابي كاذب — اختر عبارات محددة.** الاكتشاف عبارة عن تطابق سلسلة فرعية أولية في نص الاستجابة بالكامل، والمطابقة كذلك** دائم** (فترة التباطؤ لمدة عام واحد، والاسترداد اليدوي). يمكن لكلمة رئيسية واسعة النطاق أن تحظر اتصالاً صحيًا تمامًا:

- **سيء:** تظهر `quota` و `limit` و `error` `denied` — في العديد من الأخطاء العابرة.
- **جيد:** جمل الحظر الكاملة، على سبيل المثال `your account has been suspended for`، `account permanently banned`، `violation of our terms`.

تفضل أطول عبارة لا لبس فيها يرجعها المزود على الحظر الحقيقي. عندما تكون في شك، شاهد `lastError` الاتصال أولا، ثم قم بإضافة الصياغة الدقيقة.

## استعادة الاتصال الذي تم وضع علامة عليه

حالات `banned` / `deactivated` الطرفية** لا يتم الاسترداد التلقائي مطلقًا** (يتم استبعادهم من علامة الاسترداد الاستباقي — فقط فترات التباطؤ `unavailable` يتم استردادها من تلقاء نفسها). يجب على المشغل مسحها بشكل صريح:

1. **أعد اختبار الاتصال** — لوحة القيادة** امتحان** عمل (`POST /api/providers/{id}/test`); يقوم المسبار الناجح بإعادة تعيين `testStatus` إلى `active` ويمسح حقول الخطأ.
2. **إعادة مصادقة/تحرير بيانات الاعتماد** — لموفري OAuth، قم بتسجيل الدخول مرة أخرى؛ بالنسبة لموفري مفاتيح API، احفظ مفتاحًا جديدًا. تعيين مسارات create/import `isActive = true`. لا يؤدي تحديث الرمز المميز وحده إلى مسح الحساب الذي تم تركه.
3. **أعد تمكين الاتصال** — إذا تم تعطيل تعيين `isActive = false` تلقائيًا (النطاق `all` أو `subscription` لاتصال OAuth/cookie/session )، فقم بتشغيله مرة أخرى بعد إصلاح الحساب. إذا تم ترك الحساب قيد التشغيل، فقم بإيقاف تشغيله وتشغيله مرة أخرى. وفي كلتا الحالتين، قد يقوم اختبار بيانات الاعتماد الدوري التالي بمسح الحالة، باستثناء حسابات Kimi Coding، التي لا يتم مسح رفضها بواسطة أي اختبار اتصال.

لا يوجد زر "مسح علامة الحظر" المنفصل، حيث يتم إعادة اختبار استرداد —، أو إعادة المصادقة، أو إعادة التمكين، وهو ما يتوافق مع قاعدة الحالة الطرفية العامة في [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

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
| التصنيف المضمّن                              | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| استثناء استعادة الحالة النهائية             | `src/lib/quota/connectionRecovery.ts`                                                                         |
| تحميل الكلمات المفتاحية المخصصة وقت التشغيل | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| واجهة مستخدم الإعدادات                      | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
