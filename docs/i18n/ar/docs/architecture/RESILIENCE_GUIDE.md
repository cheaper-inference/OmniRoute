# Resilience Guide (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

لدى OmniRoute ثلاث آليات مرونة متميزة ولكنها مرتبطة ببعضها البعض. ولكل منها نطاق وغرض مختلف. احتفظ بها منفصلة عند تصحيح سلوك التوجيه.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> المصدر: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **أسبقية Env-vs-dashboard لتبديل المرونة.** تقوم خاصية تبديل مرونة الاشتراك المصنفة من البيئة — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — بتوفير _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). استمرت القيمة المنطقية في `resilienceSettings` (Dashboard →** إعدادات مرونة →** / `PATCH /api/resilience`، المخزن في `key_value`) يفوز على قيمة env: التطبيع (`toBoolean`، `src/lib/resilience/settings/normalize.ts`) يحافظ على القيمة المنطقية المخزنة كلما وجدت. تعيين مثل env var على `true` عند النشر حيث قامت لوحة المعلومات بحفظ `false` بالفعل، وبالتالي لا يغير شيئًا — اقلب مفتاح التبديل للداخل** إعدادات مرونة →** (أو امسح الحقل المخزن) بدلاً من ذلك.

## 1. مزود قاطع الدائرة

**نِطَاق:** المزود بالكامل (على سبيل المثال، `glm`، `openai`، `anthropic`).

**غاية:** التوقف عن إرسال حركة المرور إلى موفر يفشل بشكل متكرر على مستوى upstream/service.

**تطبيق:**

- الطبقة الأساسية: `src/shared/utils/circuitBreaker.ts`
- الأسلاك: `src/sse/handlers/chatHelpers.ts`، `src/sse/handlers/chat.ts`
- الحالة API: `GET /api/monitoring/health`
- إعادة تعيين API: `POST /api/resilience/reset`
- المغلفة: `open-sse/services/accountFallback.ts`
- جدول DB : `domain_circuit_breakers`

**الدول:**

- `CLOSED` — حركة المرور العادية مسموح بها
- لا تزال حركة مرور `DEGRADED` — مسموحة، ولكن يتم تعقب حالات فشل الموفر المرتفعة؛ يعود إلى `CLOSED` عند نجاحات كافية، أو في اختبار اتصال صالح، أو بعد أطول فترة انتظار `OPEN` لآخر نوع فشل (قيمة `cooldownByKind` ، وإلا `resetTimeout`، × `maxBackoffMultiplier`، فترة تهدئة واحدة على الأقل) دون فشل جديد
- تم حظر موفر `OPEN` — مؤقتًا؛ توجيه التحرير والسرد يتخطى ذلك
- انقضت مهلة إعادة تعيين `HALF_OPEN` — ؛ طلب التحقيق مسموح به

**الإعدادات الافتراضية القابلة للتكوين (`open-sse/config/constants.ts`، معروضة في لوحة المعلومات إعدادات → → Resilience ):**

| فصل       | تدهورت عند | يفتح عند  | إعادة تعيين المهلة |
| --------- | ---------- | --------- | ------------------ |
| OAuth     | 5 إخفاقات  | 8 إخفاقات | الستينيات          |
| مفتاح API | 7 إخفاقات  | 12 فشل    | 30 ثانية           |

يتحكم `degradationThreshold` عندما يدخل مقدم الخدمة إلى `DEGRADED`؛ يتحكم `failureThreshold` عند فتحه وتخطيه. يتم تعريف `PROVIDER_PROFILES.local` (2 فشل / 15 ثانية) في `open-sse/config/constants.ts` لكن** لم السلكية بعد** : `getProviderCategory()` يُرجع `oauth` أو `apikey` فقط، لذلك يستخدم الموفرون المحليون ملف تعريف OAuth أو مفتاح API.

**رموز الرحلة:** الحالات على مستوى الموفر فقط `[408, 500, 502, 503, 504]`. قم بإجراء رحلة NOT بحثًا عن الأخطاء على مستوى الحساب (معظم 401/403/429 — تنتمي إلى فترة التهدئة أو الإغلاق).

**التعافي البطيء:** عند انتهاء صلاحية `OPEN` ، يتم تحديث حالة `getStatus()` و `canExecute()` `getRetryAfterMs()` إلى `HALF_OPEN`. نفس القراءات (والفشل التالي) تتحلل `DEGRADED` القديم إلى `CLOSED`. لا حاجة إلى مؤقت الخلفية.

---

### الاشتراك في فترة تهدئة الموفر العالمي (بوابة النافذة)

رابع،** الاشتراك** الطبقة (`PROVIDER_COOLDOWN_ENABLED`، default** عن** ) يحتفظ بذاكرة الطلبات المشتركة للموفرين الفاشلين في `open-sse/services/providerCooldownTracker.ts`، ويتم الرجوع إليها من خلال تحليل هدف التحرير والسرد بحيث تتوقف طلبات التحرير والسرد المتتالية عن إعادة السير على المزود الذي فشل للتو. تحترم الإدخالات على مستوى الموفر بوابة نافذة `PROVIDER_PROFILES` :

| حساب تعريفي | رحلات بعد (`providerFailureThreshold`) | داخل (`providerFailureWindowMs`) | يبرد ل (`providerCooldownMs`) |
| ----------- | -------------------------------------: | -------------------------------: | ----------------------------: |
| OAuth       |                                   `10` |                          `15min` |                        `5min` |
| مفتاح API   |                                   `15` |                          `30min` |                       `10min` |

أقل من العتبة هو المزود** لا** يعتبر التبريد. النجاح يمسح النافذة. تحتفظ إدخالات مستوى الاتصال (`provider:connectionId`) بالتراجع الأسي `minRetryCooldownMs → maxRetryCooldownMs` بدلاً من ذلك. التجاوزات: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. حارس الانحدار: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. فترة تهدئة الاتصال

**نِطَاق:** مزود واحد connection/account/key.

**غاية:** تخطي مفتاحًا سيئًا بينما تستمر الاتصالات الأخرى لنفس المزود في الخدمة.

**تطبيق:**

- وضع علامة غير متاح: `src/sse/services/auth.ts::markAccountUnavailable()`
- التحديد: `getProviderCredentials*` في نفس الملف
- حساب فترة التهدئة: `open-sse/services/accountFallback.ts::checkFallbackError()`
- الإعدادات: `src/lib/resilience/settings.ts`

**الحقول لكل اتصال:**

- `rateLimitedUntil` — الطابع الزمني حتى انتهاء فترة التهدئة
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — عداد التراجع الأسي

**فترات التهدئة الافتراضية:**

- قاعدة OAuth : 5S
- قاعدة مفاتيح API: 3s
- API-key 429: يفضل نص إعادة تعيين `Retry-After` /reset headers/parseable
- التراجع: `baseCooldownMs * 2 ** failureIndex`

**تأخير إعادة المحاولة لكل موفر.** تحتوي صفحة تفاصيل الموفر على** إعادة محاولة التأخير** حدد (تلقائي، 15 ثانية حتى 1 ساعة). يحفظ `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600، من خلال `PATCH /api/resilience`). عندما لا يحمل خطأ حد المعدل أي تلميح لإعادة المحاولة الأولية، تحل هذه القيمة محل التراجع المقاس للموفر وتعيد تعيين `backoffLevel` إلى 0 (`open-sse/services/rotationConfig.ts::overrideFor`). الأسبقية للخطأ محدود المعدل، الأعلى أولاً: تلميح إعادة المحاولة الأولية، ثم `providerSpecificData.rotationOverrides.rateLimitResetSeconds` لكل اتصال، ثم تأخير إعادة المحاولة لكل موفر، ثم env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`، ثم التراجع المقاس. يقوم تلقائيًا بإزالة الحقل. إنه يؤثر فقط على سبب الحد الأقصى للمعدل، ولا يؤثر أبدًا على الحالات النهائية.

**سقف `Retry-After` الداخلي لكل مزود.** يحد `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` الاختياري (عدد صحيح، 1–2592000، `PATCH /api/resilience`، فارغ افتراضيًا) انتظارًا داخليًا NEW يأتي من رأس `Retry-After` المنبع: تباطؤ connection/model في `checkFallbackError()`، والانتظار الداخلي الذي تتم قراءته بواسطة مسارات الخطأ المتدفقة وغير المتدفقة (`internalRetryAfterMs`)، والإيقاف المؤقت لحالة المفتاح، وتباطؤ دوران Codex. يتم تحويله إلى ملف التعريف الفعال كـ `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). قواعد:

- يتم تحديد فترات الانتظار التي تم إنشاؤها بعد حفظ الإعداد فقط؛ تنتهي فترات التهدئة المخزنة بالفعل في وقتها الأصلي.
- مع ضبط السقف، تتم قراءة `Retry-After` بدقة: ثواني كاملة موجبة أو تاريخ HTTP مستقبلي. يتم تجاهل `60junk` `-1` و `0` و `1.5` والتواريخ منتهية الصلاحية، ويظل `X-RateLimit-Reset` الصالح مطبقًا بمدته الأصلية (لم يتم تحديد حد أقصى له أبدًا).
- تحافظ فترات تهدئة القواعد الصريحة ومسارات الحصص اليومية (TPD) والأسبوعية والجلسات وتلميحات الجسم/`RetryInfo` وإعادة صياغة البوابة الاصطناعية على المواعيد النهائية الخاصة بها.
- لا يقتصر هذا الإعداد على `Retry-After` المرسلة مرة أخرى إلى العملاء، مع أو بدون قيمة، في أخطاء الدفق وغير الدفق على حد سواء: فهو يظل كما تم إرساله من المنبع، ويخضع فقط لـ `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- الموفر الذي لا قيمة له يحتفظ بالسلوك السابق تمامًا. لا يوجد علامة مميزة.

**حارس القطيع ضد الرعد:** يمنع حالات الفشل المتزامنة من الإفراط في تمديد فترة التهدئة أو زيادة `backoffLevel` بشكل مزدوج.

**الحد الأقصى للتزامن 429 لا يتسلق سلم التراجع.** `429` الذي يُبلغ جسمه عن حد التزامن ("عدد كبير جدًا من الطلبات المتزامنة"، "حد التزامن"، "حد الطلب الموازي"، GLM `并发数过高`) يعني أن الحساب سليم ولكنه مشغول. يقوم `checkFallbackError()` بإرجاع السبب `concurrency_limited`: فشل في الاتصال التالي الآن، وقم بتبريد هذا الاتصال للحصول على `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ثابت أو تلميح إعادة المحاولة الأولي، واحتفظ `backoffLevel` دون تغيير، وقم بتعيين `skipProviderBreaker`. لا تزال هيئة الحصص الصريحة تفوز، وبالتالي فإن الهيئة التي تتطابق أيضًا مع نمط الحصص تظل بمثابة حكم الحصص. الكشف: `looksLikeConcurrencyLimit()` في `src/shared/utils/classify429.ts`؛ الحكم: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` للكسارة) لم يتغير ولا يزال يقرأ `rate_limit` لهذه الأجسام.

**أكشاك محتوى الدفق لا تعمل على تبريد الحساب.** عندما تتخلى هيئة مراقبة كشك المحتوى (`open-sse/utils/streamHandler.ts`) عن دفق لم يرسل أي مخرجات نموذج في الوقت المناسب، يسجل `markAccountUnavailable()` الخطأ في الاتصال ولكنه لا يحدد أي فترة تباطؤ: ينتمي الكشك إلى هذا الطلب، وغالبًا ما يكون ذلك بمثابة دورة تفكير طويلة بدون أي إخراج حتى الآن. يمكن للمشغلين الاشتراك مرة أخرى باستخدام `resilienceSettings.streamStallCooldown.enabled` (الافتراضي `false`).

**الاشتراك في إشارة الكمون لاختيار حساب `p2c`.** تسجل كل محاولة مرسلة الوقت حتى البايت الأول والنتيجة لكل اتصال (ولكل نموذج اتصال + ) في نافذة متجددة في الذاكرة: آخر 20 عينة في غضون 15 دقيقة (`open-sse/services/connectionLatencyTracker.ts`، مسجلة من `safeLogEvents()` في `src/sse/handlers/chatHelpers.ts`). عندما يكون `resilienceSettings.p2cLatency.weight` أعلى من `0` (النطاق 0-20، الافتراضي `0` = متوقف)، يضيف `compareP2CConnections()` في `src/sse/services/auth.ts` ما يصل إلى نقاط `weight` لكل مرشح من الزوج. يأتي نصف ذلك من زمن الوصول كنسبة إلى المرشح الأسرع (ضعف البطيء الذي يأخذ النصف الكامل) والنصف الآخر من معدل الخطأ المتداول. ينطبق هذا المصطلح فقط عندما يكون لدى كلا المرشحين 3 عينات على الأقل، لذلك لا يتم معاقبة الحسابات الجديدة، ويظل سقفها أقل من العقوبات المحظورة والمستنفدة للحصة. تعني هذه القاعدة أن الحساب البطيء يستمر في الفوز بالعلاقات ضد حساب لم تتم تجربته من قبل، وبالتالي فإن الحساب الذي لم يتم تجربته لا يحصل أبدًا على عيناته الأولى. `p2cLatency.oneSidedFloorMs` (النطاق 0-600000، الافتراضي `0` = off) يختار إجراء مقارنة من جانب واحد: عندما يكون لدى مرشح واحد فقط 3 عينات، فإنه يأخذ عقوبة زمن الوصول إذا كان متوسط TTFB الخاص به أعلى من الحد الأدنى، ويتم قياسه على الأرض (مرتين يأخذ الطابق النصف الكامل)، بالإضافة إلى نصف معدل الخطأ الخاص به. لا يتم معاقبة المرشح الذي لم تتم تجربته أبدًا. إنها لا تضيف أي دائرة خاصة بها: لا تزال الحسابات الفاشلة تتم معالجتها من خلال طبقات التهدئة والتأمين والكسر. اضبطها باستخدام `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` أو `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` لإضافة الأرضية أحادية الجانب.

**تقوم إطارات الاستدلال بإعادة تشغيل ميزانية كشك المحتوى.** يمكن لنموذج الاستدلال أن يفكر لدقائق قبل أول رمز مرئي له: يقوم Claude ببث إطارات `thinking_delta` التي قد يكون نص تفكيرها فارغًا، ويقوم Responses API ببث عنصر استدلال تلو الآخر. يتعرف `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) على هذه الإطارات، وتعيد هيئة المراقبة تشغيل ميزانيتها لكل إطار بدلاً من إلغاء الدور. ما زالوا ليسوا مخرجات نموذجية، لذا فإن الدور الذي ينتهي بالاستدلال فقط لا يزال يتم الإبلاغ عنه على أنه فارغ، والدور الذي يتوقف عن الاستدلال ويرسل نبضات القلب فقط لا يزال يعطل المراقبة.

إطارات `reasoningContentEvent` الثنائية لـ Kiro ذات التوقيع غير الفارغ تحافظ على نشاط الاستدلال هذا من خلال المنفذ باعتباره دلتا `reasoning_content` فارغة. لا يتم إعادة توجيه التوقيع. البيانات التعريفية والإطارات غير المكتملة والتوقيعات الفارغة لا تؤدي إلى إعادة تشغيل ميزانية المحتوى؛ لا يزال تطبيق مهلة البث النشط المستقل وإلغاء العميل (`open-sse/executors/kiro/reasoning.ts`).

**الحالات الطرفية (فترات التهدئة NOT ):**

- تم تعيين `banned` — بواسطة اكتشاف حظر الكلمات الرئيسية/الحسابات المحظورة (انظر [BAN_DETECTION](../security/BAN_DETECTION.md) ). لا يتم ضبط حالات رفض الطلب المنبع (`request_rejected`، على سبيل المثال Anthropic OAuth 403 "الطلب غير مسموح به"): يتم حسابها لكل اتصال ونموذج ويتم إخراج هذا النموذج من التدوير مع فترة تهدئة متزايدة متوجة بـ `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ساعة)، أو تبريد الاتصال عندما لا يكون هناك نموذج معروف — `open-sse/services/requestRejectedStreak.ts`
- `expired` (الانتقالات إلى المحطة بعد إعادة المحاولة المقيدة — `EXPIRED_RETRY_MAX = 3` مع التراجع الأسي — بحيث يمكن إصلاح أخطاء OAuth العابرة ذاتيًا قبل إلغاء تنشيط الحساب نهائيًا)
- `credits_exhausted`

وتستمر هذه حتى تتغير بيانات الاعتماد أو يقوم المشغل بإعادة تعيينها. لا تقم بالكتابة فوق الحالات الطرفية بحالة التهدئة العابرة.

**التعافي البطيء:** عندما تنتهي `rateLimitedUntil`، يصبح الاتصال مؤهلاً مرة أخرى. عند الاستخدام الناجح، يقوم `clearAccountError()` بمسح كافة حقول الخطأ.

### إلغاء الاشتراك في التبريد لكل اتصال (`disableCooling`، #2997)

تحافظ `providerSpecificData.disableCooling === true` على اتصال قابل للتوجيه خلال كل فشل عابر. لا يزال الخطأ مسجلاً (`lastError`, `errorCode`) ولكن:

- التبريد المستمر لا يلتصق أبدًا: `buildMergedConnectionUpdate()` في `src/lib/db/providers.ts` يسقط `rateLimitedUntil` المستقبلي، و `testStatus` العابر (`unavailable` / `rate_limited`) و `backoffLevel` خلال `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`)، أيًا كان الكاتب الذي أنتجها؛ `setConnectionRateLimitUntil()` غير متاح؛
- يؤدي تمكين العلامة إلى مسح ما كان موجودًا بالفعل، ويقوم `clearCoolingForOptedOutConnections()` بمسح هذه الصفوف عند بدء التشغيل؛
- عمليات تأمين النماذج (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`)، فترات التباطؤ Codex التابعة (codex/spark) ، قاطع الدائرة ذات نطاق الاتصال، متعقب فترة التهدئة لكل اتصال، كتلة إشارة الحساب وتوقف المنبع لمدير الحد الأقصى مؤقتًا لجميع قراءة `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`، ذاكرة التخزين المؤقت 2s).

لا تزال الحالات الطرفية (`banned`، `expired`، `credits_exhausted`، `deactivated`) تفصل الاتصال، وكذلك الأمر بالنسبة لـ Claude "حظر الاستخدام الإضافي" (`lastErrorSource: "extra_usage"`)، وهي سياسة المشغل بدلاً من التبريد. ولا تتأثر الآليات على مستوى الموفر (قاطع دائرة الموفر، ونافذة التبريد الخاصة بالموفر).

### جدار استخدام Claude OAuth : إعادة ضبط حد جلسة + ذات الأولوية المنخفضة

**نِطَاق:** اتصال اشتراك Claude واحد (OAuth). كلا الميزتين** الاشتراك لكل اتصال** (تحرير قسم الاتصال → Claude → `lowPriorityMode` / `autoLimitReset` في `providerSpecificData`، وكلاهما معطلان بشكل افتراضي) وعكس أوامر Claude Code `/low-priority` و `/limit-reset` (تم التقاط عقد الأسلاك من Claude Code 2.1.263).

**تطبيق:**

- تصنيف استجابة آلة الدولة + : `open-sse/services/claudeLowPriority.ts`
- إعادة تعيين عميل status/claim : `open-sse/services/claudeLimitReset.ts`
- خطاف المنفذ (إعادة محاولة حقن الرأس + لنفس الحساب): `open-sse/executors/base.ts::execute()`
- استمرارية التقيد: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**مشغل:** جدار الاستخدام لمدة 5 ساعات — a `429` الذي تحمل رؤوسه `anthropic-ratelimit-unified-status: rejected`، وعندما يكون الحساب مؤهلاً، `anthropic-ratelimit-unified-slow-offer: treatment`. لا يتم إرسال أي شيء قبل ذلك الجدار الأول 429؛ تمر الاندفاعة 429 بدون رؤوس موحدة عبر مسار التهدئة العادي.

**حارة ذات الأولوية الدنيا** (`lowPriorityMode`):

- على الحائط 429، يقبل المنفذ العرض ويعيد المحاولة على الفور** نفس** حساب مع `anthropic-usage-limit: slow`; يظل المسار نشطًا حتى يتم الإعلان عن `anthropic-ratelimit-unified-reset` (+ 60s Grace) وكل طلب في تلك النافذة يحمل الرأس. 429 الذي تم اعتراضه لا يصل أبدًا إلى `handleChatCore`، لذلك يتم الاتصال** لا** يتم وضعها في فترة التهدئة ولا يتم تدويرها بعيدًا.
- `anthropic-ratelimit-unified-slow-status` في الردود اللاحقة: `active` / `not_needed` حافظ على المسار؛ `slot_busy` (429) أو `529` انتظر `anthropic-ratelimit-unified-slow-retry-after` الخاص بالخادم (20 ثانية افتراضية، مشبك 5–600 ثانية، ± 30% ارتعاش) وأعد المحاولة، محاطًا بـ `anthropic-ratelimit-unified-slow-max-wait` (افتراضي 20 دقيقة، مشبك 1 دقيقة - 6 ساعات) — بعد انتهاء الممر وإعادة قبول كتل التبريد لمدة 10 دقائق. يتم أيضًا وضع حد أقصى للانتظار بما تبقى من مهلة البدء الأولية للطلب (`resolveFetchStartTimeout`، 10 دقائق بشكل افتراضي) مطروحًا منها هامش 5 ثوانٍ: بدون هذا الحد الأقصى، فإن الحد الأقصى للانتظار الافتراضي لمدة 20 دقيقة سوف يتجاوز الطلب وسيتم إحباط السكون في منتصف الانتظار، مما يظهر `TimeoutError` بدلاً من `max_wait` end + Cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`، أو تمرير النافذة لمدة 5 ساعات، أو `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (الذي ينهيها كـ `extra_usage` في أي حالة، نظرًا لأن الفائض المدفوع يغطي الجدار الآن) ينهي المسار؛ ثم تتدفق الاستجابة إلى مسار التهدئة العادي. يتم تذكر `budget_exhausted` حتى إعادة تعيين الميزانية المعلنة (≤ 8 أيام).
- يتم تشغيل فحص الجدار بعد عمليات إعادة المحاولة التي قام بها المنفذ والتي يبلغ عددها 400 محاولة (تحرير السياق، ومشابك thinking/effort، والتعلم التلقائي المعلمي)، لذا فإن الجدار 429 الذي يظهر فقط على إحدى المحاولات هذه لا يزال يتم اعتراضه بدلاً من الوصول إلى مسار التهدئة.
- الحالة موجودة في الذاكرة لكل اتصال (تكلف إعادة التشغيل جدارًا إضافيًا 429 لإعادة قبوله).

**إعادة ضبط حد الجلسة** (`autoLimitReset`، حاول قبل المسار عندما يكون كلاهما قيد التشغيل):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` كتلة؛ عندما `arm: "reset"` و `available: true`، `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` مع `{ "program": "juniper_tide" }` (المؤسسة UUID من `providerSpecificData.organizationUUID`، bootstrap الاحتياطي).
- `result: reset|not_limited` → تتم إعادة محاولة الطلب بأقصى سرعة (بدون رأس بطيء). مذكرة `already_used` / `not_offered` `next_available_at` (أسبوع واحد افتراضي) ؛ أي فشل يتراجع 15 دقيقة. تتم إعادة التعيين مرة واحدة في الأسبوع ولا تزال تُحتسب ضمن الحد الأسبوعي.

حراس الانحدار: `tests/unit/claude-low-priority-mode.test.ts`، `tests/unit/claude-limit-reset.test.ts`، `tests/unit/claude-low-priority-executor.test.ts`.

### تطبيق عمليات إعادة التعيين المصرفية تلقائيًا

**نِطَاق:** اتصالات الاشتراك Codex و Claude (OAuth).** الاشتراك** : إعداد `bankedResetAutoApply` متوقف عن التشغيل وفي وضع `dry-run` افتراضيًا (الإعدادات → AI → تطبيق عمليات إعادة التعيين البنكية تلقائيًا).

**غاية:** إنفاق عمليات إعادة التعيين المخزنة من تلقاء نفسها عندما يصل الحساب إلى حد الاستخدام، بدلاً من انتظار عامل التشغيل للضغط على "استرداد" في صفحة حدود الموفر.

| نوع الائتمان (`creditTypes`) | ما يتم خلاصه                                   | حيث يتم تشغيله                                              |
| ---------------------------- | ---------------------------------------------- | ----------------------------------------------------------- |
| `codexCredits`               | إعادة تعيين الاعتمادات Codex                   | وظيفة الخلفية، كل 60 ثانية                                  |
| `claudeCredits`              | المنح المصرفية Claude (اعتمادات `GRANT` )      | وظيفة الخلفية، كل 60 ثانية                                  |
| `claudeSessionReset`         | إعادة تعيين حد الجلسة الأسبوعية Claude (أعلاه) | مسار الطلب، من خلال نفس السياسة المتبعة في التبديل لكل حساب |

**تطبيق:**

- قرار خالص (قاعدة واحدة محددة لكلا المسارين): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- الوظيفة الخلفية: `src/lib/services/bankedResetAutoApply.ts` (بدأت في `src/instrumentation-node.ts`)
- بوابة مسار طلب Claude : `src/lib/usage/claudeSessionResetPolicy.ts`، مسجلة من خلال `setClaudeLimitResetPolicy()` في `open-sse/services/claudeLimitReset.ts`
- التاريخ والقبعات وخطاف الويب: `src/lib/usage/bankedResetAudit.ts`
- التاريخ API: `GET /api/settings/banked-reset-auto/history?limit=50` (مصادقة الإدارة)

**أمر القرار** (القاعدة الأولى الفاشلة هي السبب المسجل):

1. تم إيقاف الميزة، أو إيقاف نوع الائتمان، أو الحساب خارج النطاق (`accountScope` `all` / `selected` بالإضافة إلى خريطة `connections` لكل حساب).
2. خارج جدول UTC الاختياري (`startHourUtc` > `endHourUtc` يعبر منتصف الليل).
3. الحد الأقصى خلال آخر 24 ساعة: `maxPerAccountPerDay` (1)، `maxPerDay` (3)، و `minSpacingMinutes` (30) بين أي عمليتي استرداد.
4. المشغل: نافذة `session` أو `weekly` مسورة (اقرأ من `getQuotaWindowStatus().reachedThreshold`، وليس `isAccountQuotaExhausted()`، والتي تبلغ فقط عن حساب مع كل نافذة يتم إنفاقها)، أو رصيد تنتهي صلاحيته خلال `expiringCreditHours` (24) على حساب استخدم `expiringCreditMinUsedPercent` (50) على الأقل.
5. حماية إعادة الضبط الطبيعية: قم بالتخطي عند إعادة ضبط النافذة المسورة لمدة 5 ساعات ضمن `sessionResetGuardMinutes` (90)، أو النافذة الأسبوعية المسورة داخل `weeklyResetGuardHours` (12).
6. الحد الأسبوعي: قم بتخطي إعادة التعيين لمدة 5 ساعات عندما يكون المتبقي الأسبوعي أقل من `weeklyFloorPercent` (10).
7. وضع `last-resort` : تخطي بينما يكون لدى حساب آخر داخل النطاق لنفس الموفر ما لا يقل عن `poolHeadroomPercent` (10) متبقي في كلا النافذتين. تتجاوز مشغلات انتهاء صلاحية الائتمان هذا.
8. `dry-run` يسجل صفًا ولا يسترد شيئًا؛ تخليص `last-resort` و `eager`.

لا تؤدي بيانات الحصة المفقودة إلى فتح أي عملية استرداد أبدًا: وقت إعادة تعيين غير معروف أو تخطي الاستخدام الأسبوعي.

**إعادة تعيين جلسة Claude :** مع إيقاف تشغيل الميزة، أو إيقاف تشغيل `claudeSessionReset`، يقرر تبديل `autoLimitReset` لكل حساب تمامًا كما كان من قبل. مع تشغيل كليهما، تحل الميزة محل مفاتيح التبديل لكل حساب: لا يجوز للحساب داخل النطاق المطالبة إلا عندما تسمح السياسة بذلك، وفي وضع `dry-run` لا يتم تقديم أي مطالبة.

**أمان:** تسترد الوظيفة رصيدًا واحدًا على الأكثر لكل علامة، وتقرر قبل إدراج الاعتمادات (لا يتم إدراج الحساب الذي تم تخطيه أبدًا)، وتستخدم مفاتيح العجز `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`، وتدعم إيقاف الحساب لمدة ساعة واحدة بعد الإدراج أو الاسترداد الفاشلين. تتم كتابة كل قرار استرداد وفشل وقرار تجريبي إلى `audit_log` (`action: "bankedReset.redeem"`، بدون رموز أو معرفات ائتمانية)؛ يتم حساب الأحرف الاستهلالية من تلك الصفوف، بحيث تظل قابلة لإعادة التشغيل. تعمل عمليات الاسترداد الناجحة أيضًا على تشغيل خطاف الويب `provider.reset_redeemed`.

حراس الانحدار: `tests/unit/banked-reset-policy.test.ts`، `tests/unit/banked-reset-auto-apply.test.ts`، `tests/unit/claude-limit-reset-policy-gate.test.ts`، `tests/unit/banked-reset-history-route.test.ts`.

### تقارب الجلسة (#7274)

**نِطَاق:** جلسة عميل واحدة (رأس `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) مثبتة على اتصال واحد، لـ** أي** مزود.

**غاية:** احتفظ بوكيل متعدد المنعطفات (Claude Code وaider وcustomans) على نفس الحساب عبر الطلبات، مما يقلل من فقدان السياق عبر الحسابات وتكرار البدء البارد 429s على مقدمي الخدمة الذين لديهم حالة جلسة لكل حساب.

**تطبيق:**

- قرار TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- دبوس selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- الدبابيس الجديدة: `fill-first` و `priority` و `cost-optimized` تثبت جلسة جديدة لأول حساب مؤهل بترتيب الأولوية (تخطي الحسابات ذات الحد الأقصى للتزامن)، بحيث تظل الأولويات الأقل لتجاوز الفشل فقط. يقوم `expiry-first` مع `expiryFirstOrder: "deadline"` بتثبيته على الحساب الذي تتم إعادة تعيين حصته أولاً. استراتيجيات الحساب الأخرى، و `expiry-first` بترتيب `rate` الافتراضي الخاص به، تثبته على الحساب الأقل استخدامًا (`startsNewSessionsOnLru()`).
- استخراج الرأس (عام، أي مزود): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- جدول الدبوس المستمر: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- الإعداد: `sessionAffinityTtlMs` ( TTL العام في مللي ثانية، تعطيل `0` ) — `src/lib/db/settings.ts`. تمت إعادة تسميته من `codexSessionAffinityTtlMs` المخصص للمخطوطة فقط بواسطة الترحيل `124_generic_session_affinity_ttl.sql`، والذي ينقل أي Codex TTL الذي تم تكوينه مسبقًا باعتباره الإعداد الافتراضي الجديد.

قبل #7274، كان `resolveSessionAffinityTtlMs()` مقيدًا بـ `0` لكل مزود باستثناء `codex`، لذلك لم يكن لإعداد TTL (ورؤوس الجلسة) أي تأثير في أي مكان آخر على الرغم من أن آلية التثبيت واستخراج الرأس كانت بالفعل غير محددة للموفر. أزال الإصلاح هذا الإرجاع المبكر؛ ينطبق TTL الآن بشكل موحد على كل مزود بمجرد تعيينه عالميًا فوق `0`.

لا يتم إعادة توجيه رؤوس تقارب الجلسة الثلاثة مطلقًا. يقوم منفذو — ببناء رؤوسهم الأولية من البداية بدلاً من تمرير رؤوس العميل من خلالها، لذلك يظل هذا معرف ارتباط داخلي فقط.

### تجاوز الفشل بعد إلغاء بيانات الاعتماد (`revokedCredentialFailover`)

**نِطَاق:** طلب عميل واحد (كل هدف لطلب التحرير والسرد يشاركه). الاشتراك؛ غائب أو `any-account` يحتفظ بتجاوز الفشل الافتراضي.

**غاية:** عندما يجيب أحد الحسابات بفئة الإلغاء 401 (`token_invalidated`، `token_revoked`، رمز تحديث مرفوض، حساب معطل)، يقوم جهاز التوجيه الافتراضي بإعادة تشغيل الطلب على الحساب التالي. بالنسبة لمقاعد OAuth التي تشترك في مساحة عمل واحدة (على سبيل المثال عدة مقاعد ChatGPT Business/Team )، فإن ذلك يعيد تشغيل المحادثة التي بدأت على المقعد الذي تم إبطاله على مقعد شقيق في نفس مساحة العمل. يمكن للمشغلين الذين يفضلون عرض 401 الحد من تجاوز الفشل أو إيقاف تشغيله.

- الإعداد: `revokedCredentialFailover: { mode, providers }` — `mode` هو `any-account` (افتراضي)، `other-workspace` (تخطي الحسابات التي لها نفس `providerSpecificData.workspaceId`، القيمة التي يرسلها Codex كـ `chatgpt-account-id`) أو `none` (لا يوجد حساب آخر للموفر؛ يحصل العميل على 401). يتجاوز `providers` `mode` لكل معرف موفر. المخطط: `src/shared/validation/settingsSchemas.ts`؛ القرار: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- التنفيذ: `src/sse/handlers/chat/revokedCredentialFailover.ts` (المصنف والحارس على نطاق الطلب)، متصل بـ `handleSingleModelChat` في `src/sse/handlers/chat.ts`. يتم الرد على المجموعة المجمعة التي تستهدف كتل الحماية محليًا باستخدام `revoked_credential_failover_blocked`، وهو رمز نطاق الطلب، لذلك لا يتم تبريد الحساب الذي لم يتم الاتصال به مطلقًا.
- يتغير تجاوز الفشل عند الطلب فقط. لا يزال يتم وضع علامة `markAccountUnavailable` على الحساب الذي تم إبطاله ومسار التحديث كما كان من قبل، ويتم توجيه الطلب اللاحق بشكل طبيعي. لا يتم التعامل مع الحسابات التي لا تحتوي على معرف مساحة عمل على أنها مشاركة؛ استخدم `none` عندما يكون ذلك متساهلاً للغاية.

حارس الانحدار : `tests/unit/revoked-credential-failover.test.ts`.

### عقود إيجار اتصال الجلسة المُدارة الحصرية

**نِطَاق:** يمتلك HTTP client/session المُدار النشط اتصال OmniRoute مؤهل واحد.

**غاية:** توفير ملكية اتصال حصرية دائمة للعملاء الذين يحتاجون إلى سياج توجيه صعب عبر الطلبات. وهذا يختلف عن تقارب الجلسة، وهو تفضيل استمرارية ناعمة: يستمر عقد الإيجار الحصري في حالة دورة الحياة في SQLite، ويفرض تفردًا عالميًا للمالك النشط والاتصال النشط، ويرفض الجيل القديم قبل إرسال الموفر.

الميزة هي الاشتراك لكل مفتاح API. يجب أن يحتوي المفتاح المُدار على نطاق `lease:exclusive` وقائمة `allowedConnections` صريحة وغير فارغة. يمكن لأي عميل HTTP استخدام نقطة نهاية دورة الحياة؛ لا يلزم وجود اسم عميل أو وكيل مستخدم أو موفر أو طريقة OAuth أو نموذج. يمتلك عقد الإيجار اتصالاً، وليس نموذجًا، لذا فإن تغيير النموذج يحتفظ بالربط بينما يظل الاتصال مؤهلاً بشكل عادي. تظل قواعد النموذج العادي والحصة النسبية والصحة والتهدئة والقائمة المسموح بها موثوقة وقد تنقل نفس الجيل إلى اتصال مؤهل مجاني آخر.

دورة الحياة هي `POST /api/v1/session-leases` مع إجراءات JSON `acquire` و `renew` و `release`. تقدم طلبات الاستدلال المُدارة قيمة `X-OmniRoute-Lease-Owner` غير الشفافة و `X-OmniRoute-Lease-Generation` بالضبط. يستخدم المالك `vlo_` متبوعًا بـ 43 حرفًا أساسيًا64url؛ يتم تخزين تجزئة SHA-256 الخاصة به فقط. يربط كل سياج إرسال نهائي أيضًا مفتاح API المصادق عليه ID والاتصال النشط ID. تتم إزالة رؤوس التحكم في الإيجار من السجلات، ولقطات الطلب التي تم الاحتفاظ بها، ورؤوس المنفذ الرئيسي.

إذا كان التوجيه العادي يحتوي على مرشحين مُدارين مؤهلين ولكن كل مرشح حر مشغول بعقد إيجار أجنبي نشط، OmniRoute تُرجع HTTP `429` ورمز سعة الإيجار غير المتاحة وحالة انتظار السعة و `Retry-After` المحدود المشتق من أقرب انتهاء صلاحية ذي صلة. الأهلية الفارغة العادية ليست تنافسًا على عقد الإيجار وتحتفظ بدلالات خطأ التوجيه الحالية الخاصة بها.

تظل الآليات ذات الصلة منفصلة:

- إن إشغال جلسة OAuth هو التوزيع الناعم للعملية المحلية لحسابات OAuth.
- تمنح إشارات الحساب تصاريح تزامن الطلب وتنتهي عند اكتمال الطلب.
- تعد عقود إيجار الجلسة المُدارة الحصرية ملكية دائمة طوال دورة الحياة مع سياج جيل.

---

## 3. تأمين النموذج

**نِطَاق:** مزود اتصال + نموذج + الثلاثي.

**النطاق الرئيسي حسب الحالة:** تحدد حالة الفشل المفتاح الذي يكتب إليه القفل (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — حصة أو إشارة استحقاق — قفل** عائلة الحصص** : بالنسبة للمخطوطة، نطاق `codex` / `spark` بأكمله (كل نموذج اتصال `gpt-5*` )، لمقدمي الخدمات الآخرين `getQuotaScopedModelForProvider()`.
- `404` يقفل النموذج العاري (`getModelLockKey()` يضيق `not_found`).
- أي حالة أخرى من حالات فشل — `5xx` transport/server و OmniRoute الخاصة بـ `502` المركبة من التحقق من الجودة — تقفل** بالضبط** provider/connection/model صف فقط. التدفق السيئ في أحد النماذج لا يعد دليلاً على حصة الحساب؛ قبل هذه القاعدة، قام رد واحد فارغ على `codex/gpt-5.6-luna` بإزالة كل نموذج `gpt-5*` لهذا الاتصال من التوجيه لمدة 2-30 دقيقة (تصاعدي) بينما لم تمس حصته.
- دائمًا ما يفوز خيار `scope` الصريح للمتصل (Antigravity يمرر `"exact"`).

**غاية:** تجنب تعطيل الاتصال بالكامل عندما لا يتوفر سوى طراز واحد أو تكون الحصص محدودة.

**أمثلة:**

- يقوم مقدمو الحصص لكل نموذج بإرجاع 429
- يقوم مقدمو الخدمة المحليون بإرجاع 404 لنموذج واحد مفقود
- حالات فشل إذن mode/model الخاص بالموفر (على سبيل المثال، أوضاع Grok )

**تطبيق:** `open-sse/services/accountFallback.ts` — `lockModel()`، `clearModelLock()`، `getAllModelLockouts()`.

### لوحة معلومات فترات التهدئة للنموذج (الإصدار 3.8.0)

UI: إعدادات فترات تهدئة نموذج → (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

يسرد عمليات التأمين النشطة مع: الموفر، الاتصال، النموذج، السبب، expiresAt. يمكن للمشغلين إعادة تمكين النموذج يدويًا من البطاقة.

**REST API:**

- قائمة `GET /api/resilience/model-cooldowns` — لعمليات التأمين النشطة
- إعادة التمكين اليدوي `DELETE /api/resilience/model-cooldowns` —. الجسم: `{provider, connection, model}`. المصادقة: الإدارة.

### مدير التهدئة

UI: مراقبة مدير التبريد → (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

صفحة واحدة لكل اتصال يخرج عن التوجيه لسبب عابر، بدلاً من فتح كل صفحة موفر. فهو يسرد فترات تهدئة الاتصال، وعمليات تأمين النموذج، والحالات الطرفية، ويمسحها لكل اتصال، أو لتحديد، أو لجميع اتصالات الموفر، ويحرر قواعد فترة التهدئة الأكثر ضبطًا: `streamStallCooldown.enabled` و OAuth / API-key `connectionCooldown` الأساسي وخطوات التراجع القصوى (المحفوظة من خلال `PATCH /api/resilience`). تم إدراج الحالات الطرفية (`banned`, `expired`, `credits_exhausted`) ولكن لم يتم مسحها هنا مطلقًا.

ال** خطأ في قواعد التهدئة** تقوم البطاقة الموجودة في نفس الصفحة بتحرير قواعد خطأ المشغل (`settings.providerErrorRules`) والإعدادات الافتراضية لكل مزود (`settings.providerErrorDefaults`) من خلال `PATCH /api/settings` — راجع "القواعد المعلنة من قبل المشغل" ضمن القسم 7 للتعرف على كيفية مطابقتها. تكون المدد افتراضية (بدون فترة تهدئة صريحة)، أو 30 دقيقة، أو ساعة واحدة، أو 5 ساعات، أو 24 ساعة، أو مخصصة من 1 إلى 43200 دقيقة (30 يومًا).

**REST API** (`src/lib/resilience/cooldownManager.ts`، auth: الإدارة):

- اتصالات `GET /api/resilience/cooldowns[?provider=]` — مع الحالة، وفترة التهدئة المتبقية، ومستوى التراجع، ونوع الخطأ الأخير، وعمليات تأمين النموذج (بدون بيانات اعتماد)
- `POST /api/resilience/cooldowns` — الجسم `{connectionIds: string[]}` أو `{all: true, provider?}`; إرجاع `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### إعدادات التأمين UI + استرداد النجاح والتدهور (الإصدار 3.8.23)

تحول قفل النموذج من السلوك الثابت دائمًا إلى ميزة الاشتراك القابلة للتكوين بالكامل مع بطاقة الإعدادات الخاصة به ومسار الاسترداد ذاتي الإصلاح.

**بطاقة الإعدادات:** إعدادات → قفل النموذج (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). هذا هو** متميز** من `ModelCooldownsCard` للقراءة فقط أعلاه (الذي _يسرد_ عمليات التأمين النشطة فقط) — البطاقة الجديدة _تكوين المعلمات_. الإعدادات الافتراضية موجودة في `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| جلسة                    | تقصير                            | معنى                                                                    |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------- |
| `enabled`               | `false`                          | مفتاح تبديل قفل نموذج — هو** إيقاف بشكل افتراضي** .                     |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | حالات المنبع التي تعتبر بمثابة فشل على مستوى النموذج.                   |
| `baseCooldownMs`        | `120_000` (120 ثانية)            | مدة التأمين الأولية للفشل الأول.                                        |
| `maxCooldownMs`         | `1_800_000` (30 دقيقة)           | وضع حد أقصى لحالة التهدئة المتصاعدة.                                    |
| `maxBackoffSteps`       | `10`                             | أقصى خطوات تصعيد التراجع الأسي.                                         |
| `useExponentialBackoff` | `true`                           | ما إذا كانت حالات الفشل المتكررة تؤدي إلى تصعيد فترة التهدئة بشكل كبير. |

تستمر الإعدادات من خلال تخزين الإعدادات العادية ويتم التحقق من صحتها من خلال مخطط إعدادات المرونة؛ مشابك البطاقة `baseCooldownMs`/`maxCooldownMs` (مع `maxCooldownMs ≥ baseCooldownMs`) و `maxBackoffSteps`.

**التعافي من الاضمحلال الناجح:** الانتعاش هو** لا** انتهاء الموقت بحتة. تعمل الاستجابة السليمة على توجيه العد التنازلي لفشل النموذج بحيث يتوقف النموذج الذي استعاد النافذة الوسطى عن التصعيد (ويمسح) قبل أن يقوم مؤقته بذلك. على هدف التحرير والسرد الناجح، يستدعي `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`)، والذي** نصفين** `failureCount` المخزن (`Math.floor(failureCount / 2)`) ؛ عندما يصل إلى `0` يتم حذف إدخال التأمين بالكامل. يعمل النظير `recordModelLockoutFailure()` على زيادة العدد (وتصعيد فترة التهدئة) عند حالات الفشل داخل نافذة التصعيد. يعد تسوس النجاح هذا بالإضافة إلى انتهاء صلاحية المؤقت العادي — حيث يمكن لأي من المسارين إعادة تمكين النموذج.

### فترة تهدئة نموذج Cross-Key (الاشتراك، الإيقاف بشكل افتراضي)

**نِطَاق:** نموذج المزود + ، عبر كل connection/key لذلك المزود.

**غاية:** إيقاف انقطاع التيار الكهربائي العابر الواحد من الضرب بحجم مجموعة المفاتيح. عندما تجيب عدة مفاتيح مميزة لمزود ما على نفس النموذج بخطأ عابر في الخادم، فإن التدوير عبر المفاتيح المتبقية يؤدي فقط إلى حرق كل محاولة عند نفس الفشل. بمجرد قيام الحارس برحلة، يقوم بتبريد النموذج على مفاتيح ALL لفترة قصيرة بحيث يتقدم التوجيه إلى نموذج شقيق أو هدف على الفور؛ تظل النماذج الأخرى الموجودة على نفس المزود مؤهلة.

**تطبيق:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config)، مسجل من `markAccountUnavailable()` في `src/sse/services/auth.ts`، تمت استشارته بواسطة `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` في `open-sse/services/accountFallback.ts`، وتم مسحه بواسطة `clearModelLock()`، `decayModelFailureCount()` (استجابة صحية) و `clearAllModelLockouts()`. يصنف `scanTransientModelLock()` ومساعد التحرير والسرد سبب `cross_key_model_cooldown` على أنه عابر لانتظارات إعادة محاولة التحرير والسرد القصيرة.

**الثوابت:**

- إيقاف ما لم `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` ( `false` الافتراضي).
- الرحلات فقط بعد >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` الافتراضي)** متميز** يفشل `connectionId` s في نفس `(provider, model)` بحالة مؤهلة داخل `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` الافتراضي).
- فشل مفتاح واحد بشكل متكرر لا يعطله أبدًا؛ تتم إعادة ضبط نافذة الفشل عند بدء فترة التهدئة.
- `429` لا تحسب أبدا، حتى ولو كانت مدرجة؛ يتم قبول رموز 5xx العابرة فقط (الافتراضي `502,503,504`).
- مدة التبريد هي `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (افتراضي `45000`); انتهاء الصلاحية كسول ويتم تقليم failures/entries الذي لا معنى له عند القراءة والكتابة، باستخدام خريطة محددة بحيث لا يمكن للحالة تسرب الذاكرة.
- مرشح الموفر الاختياري: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (معرفات أساسية مفصولة بفواصل، قم بإلغاء تعيين = لجميع الموفرين).

حارس الانحدار : `tests/unit/cross-key-model-cooldown.test.ts`.

**ولاية:** يتم إجراء عمليات الإغلاق** في الذاكرة** (لكل عملية `Map` s من `ModelLockoutEntry` مفتاحها `provider:connectionId:model`، أقفال النطاق الدقيق بواسطة `provider:connectionId:exact:model`)، لم تستمر في DB — بل يتم فقدها عند إعادة التشغيل. _الإعدادات_ مستمرة؛ حالة القفل النشط هي حالة سريعة الزوال.

---

## 4. التحكم في تزامن حصة الحصص (الإصدار 3.8.36)

غالبًا ما تقبل حسابات الاشتراك (GLM و MiniMax وما إلى ذلك) طلبات متزامنة من ~ 1–3 فقط؛ يؤدي تجاوز ذلك إلى تشغيل 429s وفترات التهدئة. هذا حاد تحت** حصة الحصص** مجموعات (`qtSd/…`) حيث تشترك عدة مفاتيح API في حساب رئيسي واحد. ثلاث طبقات تحمي الحساب المشترك من الغمر.

### الحد الأقصى للتزامن لكل اتصال (`max_concurrent`)

يمكن لكل اتصال مزود أن يعلن عن سقف `max_concurrent` (`provider_connections.max_concurrent`، تم تعيينه في الاتصال modal / API / DB). اتركها فارغة بلا حدود. هذا هو المقبض الوحيد الذي يحرك طبقة التسلسل أسفل — ويضبطها على التزامن الحقيقي للحساب (على سبيل المثال GLM ~ 1، MiniMax ~ 2).

في المجموعة ذات الإستراتيجية المرتبة، يتم تمرير الهدف الذي وصلت جميع اتصالاته إلى الحد الأقصى بينما يمكن لهدف آخر أن يخدم الطلب. عندما لا تذكر الخطوة أي اتصال، تختار إستراتيجية حساب الموفر من بين الاتصالات التي لا تزال تحتوي على فتحة. عندما لا يتمكن أي شخص من ذلك، أو عندما يكون للتحرير والسرد هدف واحد، فإن الخطوة التي لا تحدد أي اتصال تنتظر فتحة. الخطوة التي تسمي اتصالها، أو التي تتوسع الإستراتيجية إلى هدف واحد لكل اتصال، لا تنتظر إلا إذا كان لدى مزودها قائمة انتظار حساب خاصة به: عندما يتم تخطي كل خطوة بهذه الطريقة، فإن الإجابة هي `429 concurrency_limited`. مع وجود `queueDepth` أعلى `0` في المجموعة، ينتظر كلا النوعين من الخطوات حتى `queueTimeoutMs` للحصول على فتحة قبل أن يستمر التحرير والسرد.

### الحدود القصوى للتزامن لكل نموذج (`modelConcurrency`)

يمكن أن يعلن الاتصال بالإضافة إلى ذلك عن أسقف التزامن الدقيقة لكل نموذج داخل خريطة `rateLimitOverrides` الخاصة به:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

قم بتعيينه في اتصال مشروط (** يتجاوز حد المعدل → الحدود القصوى للتزامن لكل نموذج** ، `model=cap` واحد لكل سطر) أو عبر `PATCH /api/providers/[id]` بنفس شكل JSON. الدلالات الرئيسية:

- **على مستوى الاتصال مقابل الطراز المحدد:** يظل `maxConcurrent` هو السقف المشترك على مستوى الاتصال. عندما ينطبق كلاهما، يتم الحصول على كلا البوابتين ذريًا في نفس البوابة المركبة (`global → provider → account → model`)؛ السلوك الفعال هو الحد الأكثر صرامة المطبق.
- **التطابق التام بين مفتاح النموذج:** المفتاح هو سلسلة النموذج التي تم تمريرها إلى المنفذ بعد توجيه القرار — عادةً معرف النموذج الأولي المجرد (`glm-5`)، وليس الاسم المستعار `provider/model` من جانب العميل (`zai/glm-5` لا يتطابق مع `glm-5`). القيم هي أسقف الطلب المتزامن ذات الأعداد الصحيحة الموجبة.
- **قائمة الانتظار المحلية، لا يوجد اكتشاف:** يتم وضع الطلبات الزائدة في قائمة الانتظار محليًا باستخدام دلالات queue/timeout الموجودة (أخطاء قبول `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` المكتوبة). لا تكتشف OmniRoute أو تستنتج سياسة المنبع — فهي تفرض الحدود القصوى التي قام المشغل بتكوينها بالضبط. لا تعمل بوابة النموذج المشبع أبدًا على تعطيل الموفر ولا تنشئ أبدًا قفلًا دائمًا للنموذج؛ يبقى سلوك 429/cooldown/fallback المنبع هو الخطأ المساند.
- **لكل اتصال، نطاق لكل عملية:** الأحرف الاستهلالية تكون لكل اتصال بقاعدة بيانات ويتم الاحتفاظ بها في الذاكرة، لذلك لا يتم تنسيق الاتصالين اللذين يستخدمان نفس مفتاح API المنبع مع بعضهما البعض.
- **غير مكون يعني أنه لم يتغير:** إن حذف الخريطة (أو ترك حقل لوحة المعلومات فارغًا) لا يضيف أي بوابة نموذجية. مثال للتكوين دون التأكيد على أي حد للموفر العالمي:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### الحد الأقصى للطلب اليومي لكل اتصال (`rpd`)

يحدد `rateLimitOverrides.rpd` عدد طلبات الدردشة التي يرسلها الاتصال يوميًا. قم بتعيينه في اتصال مشروط (** يتجاوز حد المعدل → RPD** ) أو من خلال API; `0` أو حقل فارغ يعني عدم وجود حد أقصى:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **إعادة ضبط:** `rolling` (الافتراضي) يحسب آخر 24 ساعة؛ يبدأ `fixed` يومًا جديدًا في `rpdResetTime` (UTC، الافتراضي `00:00`).
- **نافذة:** `rpdWindowHours` (1–24، الافتراضي 24) يقصر الفترة التي يغطيها الحد الأقصى. المتداول يحسب عدة ساعات إلى الوراء. تم إصلاح عدد النوافذ بهذا الطول من `rpdResetTime` ويبدأ من هناك كل يوم: تتم إعادة تعيين `5` من `00:00` عند 05 و10 و15 و20 و00 ساعة.
- **ما يهم:** كل محاولات الدردشة التي يتم تسليمها إلى الموفر، بما في ذلك تلك الفاشلة واختبارات نموذج لوحة المعلومات. الطلب الذي ترفضه قائمة الانتظار المحلية يعيد فتحتها.
- **عند القبعة:** يتم إعادة تعيين الاتصال التالي إلى `rate_limited_until` =، وينتقل الطلب إلى حساب آخر أو هدف التحرير والسرد. مع عدم ترك أي شيء، يحصل العميل على خطأ في حد السعر. إنه رفض محلي: لا يوجد عطل في القاطع، ولا يوجد قفل للنموذج.
- **تغيير الغطاء** يرفع الوقفة التي كتبها القديم ويحتفظ بالعد. لا يتم تقصير أو رفع فترة التهدئة الأطول التي حددها الموفر.
- **إعادة تشغيل:** يتم حفظ الأعداد في `key_value` (مساحة الاسم `rpdCounters`)، ويتم كتابتها خلال 15 ثانية وعند إيقاف التشغيل.

### تسلسل طلب حصة الحصص

عندما يستهدف إرسال حصة الحصص اتصالاً يعلن عن وجود `max_concurrent` موجب، فإن الطلبات المتزامنة لذلك** حساب** يتم إجراء تسلسل لها من خلال إشارة لكل اتصال (مفتاح `qsconn:<connectionId>`): الطلبات الزائدة** انتظر في الطابور** بدلا من إغراق الحساب. إنها** فشل مفتوح** — تستمر قائمة الانتظار المشبعة أو المهلة بدون فترة زمنية بدلاً من رفض أي طلب قابل للإرسال. تبديل في** الإعدادات → Resilience → حصة الحصص المتزامنة لكل اتصال** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`، تشغيل افتراضي). بدون غطاء `max_concurrent` لن يتغير السلوك.

> بوابة توجيه حصة الحصص (`selectQuotaShareTarget`, DRR + P2C) هي في حد ذاتها مفتوحة للفشل ولا تعطي الأولوية إلا لاتصال at-cap — مع تجمع اتصال واحد لا يمكن تقييده بشكل صارم، لذا فإن هذه الإشارة هي ما يحتوي بالفعل على الفيضان.

### إعادة المحاولة مع مراعاة فترة التهدئة

بالنسبة لكل استراتيجية تحرير وسرد باستثناء round-robin، والانصهار، وخط الأنابيب (عند التمكين)، فإن الطلب الذي من شأنه أن يبلور 429 لفترة تهدئة عابرة SHORT ينتظرها ويعيد إرسالها بدلاً من إرجاع 429 — وهذا يغطي نوافذ TPM/RPM من فئة Gemini (إعادة المحاولة بعد 60 ثانية ~) على مجموعات متعددة النماذج، على سبيل المثال، كلا هدفي التحرير والسرد من نموذجين يصلان إلى حد معدل لكل نموذج. يحدها `comboCooldownWait` (`enabled`، `maxWaitMs`، `maxAttempts`، `budgetMs`) في** إعدادات مرونة →** ; يقوم `COMBO_COOLDOWN_WAIT_*` env vars بتعيين الإعدادات الافتراضية حتى يتم حفظ القيمة هناك. لا ينتظر أبدًا أسباب `quota_exhausted` (مغلق حتى منتصف الليل) أو auth/not-found. مع تعيين `comboTimeoutMs`، لا يبدأ الانتظار الذي لا يمكن أن ينتهي قبل الموعد النهائي (#18998): يجيب التحرير والسرد مرة واحدة باستخدام استجابته النهائية بدلاً من `COMBO_TIMEOUT` 504.

الهدف الذي نفد قفله بينما كان الهدف الأبطأ لا يزال يرفض هو بالفعل حر، لذا يبدأ السرد جولة إضافية مرة واحدة بدلاً من انتظار الجولة الأبطأ. الجولة الإضافية لا تحتسب ضمن `maxAttempts`، لكن نداءاتها تحتسب ضمن `maxGlobalAttempts`. إذا فشلت، فإن الانتظار التالي يكون للأهداف التي كانت لا تزال مقفلة عند البدء، وهذا الانتظار مهم. لا توجد جولة إضافية عندما لا يُسمح بالانتظار، أو عندما تترك `comboTimeoutMs` وقتًا أقل مما استغرقته الجولة الأخيرة.

لا يزال Round-robin يستخدم هذا الانتظار لدورة Codex الأصلية المثبتة على اتصال واحد.

يمكن للتحرير والسرد إلغاء الاشتراك باستخدام `config.comboCooldownWaitEnabled: false`. يقوم `false` الحرفي فقط بتعطيل فترات انتظار التحرير والسرد المشتركة هذه (فترة التهدئة بعد الإرسال وانتظار circuit-open/model-lock قبل الإرسال) وامتداد مهلة انتظار الميزانية الخاصة بها. المفقود أو `true` يحافظ على السياسة العالمية؛ لا يمكن لـ `true` تمكين الانتظار المعطل عالميًا. لا يزال `targetTimeoutMs` الصريح يفوز. لا يؤدي إلغاء الاشتراك هذا إلى تغيير فترة انتظار الإرسال المسبق المنفصلة للمخطوطة الأصلية.

تغطي البوابة نفسها حالة ما قبل الإرسال (#16319): عندما يتم تخطي كل هدف من مجموعة التحرير والسرد قبل إجراء أي محاولة لأن نموذجها يقع في قفل عابر قصير، فإن مسار المحاولة الصفرية ينتظر القفل تحت نفس السقف ويعيد الإرسال، بدلاً من الإجابة على `503 ALL_TARGETS_SKIPPED` بدون تلميح. عندما لا يُسمح بالانتظار (السقف، أو المحاولة، أو استنفاد الميزانية، أو إيقاف الميزة)، تتم ترقية الاستجابة الطرفية إلى `429 rate_limit_error` تحمل `retry_after` / `reset_at` من أول انتهاء صلاحية للقفل العابر؛ الحصة النسبية والمصادقة والأقفال غير الموجودة تحافظ على تلميح أقل 503.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. التحكم في قبول طابور الطلبات (v3.8.49 · issue #6593)

**النطاق**: طابور تحديد المعدل المحلي لكل مزوّد+اتصال (`open-sse/services/rateLimitManager.ts`، المدعوم بـ Bottleneck)، وهي طبقة واحدة أسفل الآليات الثلاث المذكورة أعلاه.

**`maxWaitMs` يحدّد زمن الانتظار في الطابور؛ `executionMaxWaitMs` يحدّد زمن التنفيذ.**
كلاهما منفصل عمدًا عن الآخر، ولا يغذّي أحدهما الآخر.

`resilienceSettings.requestQueue.maxWaitMs` هو **ميزانية الانتظار في الطابور**: يغطي الانتظار للحصول على خانة من المزوّد ثم البقاء في حالة QUEUED، ويتم مسح مؤقّته في اللحظة التي تغادر فيها المهمة حالة QUEUED وتبدأ التنفيذ (`rateLimitManager.ts`، `wrappedFn`). الطلب الذي يتجاوزها لا يصل أبدًا إلى المصدر upstream. القيمة الافتراضية 30000ms، ويوفّرها `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` في `src/lib/resilience/settings.ts` ويثبّتها `tests/unit/ratelimit-admission-control-6593.test.ts`، لذا فإن أي تغيير فيها يجعل ذلك الاختبار يفشل بدلًا من ترك هذه الفقرة قديمة بصمت.

`resilienceSettings.requestQueue.executionMaxWaitMs` هو ما يستلمه Bottleneck كـ `expiration` للمهمة، ولا يبدأ مؤقّته إلا بعد الإرسال للتنفيذ. إنه شبكة أمان للمنفّذين الذين لا يملكون مهلة upstream خاصة بهم، ويُرفع إلى مهلة بدء الجلب الخاصة بالمنفّذ عندما تكون أطول، بحيث لا يمكنه قطع استجابة سليمة قيد النقل. القيمة الافتراضية 600000ms (10 دقائق).

تغذية ميزانية الطابور في `expiration` هي ما كان يقتل البوابات غير التزايدية في منتصف الرحلة — فهي تعمل بشكل مشروع لدقائق قبل وصول أول البايتات — ولهذا السبب يُعرَض انتهاء صلاحية التنفيذ كـ `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) بينما تحمل ميزانية الطابور رمز مهلة الطابور. يمكن تجاوز أيٍّ منهما عبر `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (متغيّرات البيئة) أو عبر لوحة التحكم (**Settings ← Resilience**). كلاهما يُحصَر ضمن النطاق 1ms–24h عند التطبيع.

**الأولوية، لكليهما:** متغيّر البيئة يوفّر القيمة _الافتراضية_ فقط. القيمة المحفوظة في `resilienceSettings.requestQueue` (لوحة التحكم / تعديل API، المخزّنة في `key_value`) تتفوّق عليها، وقيمة `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` الخاصة بكل اتصال تتفوّق على تلك. لذلك فإن تعيين متغيّر البيئة على نشرٍ لديه قيمة محفوظة مسبقًا لا يغيّر شيئًا — امسح الإعداد المحفوظ أو حدّثه بدلًا من ذلك.

مدة البقاء في الطابور محدودة بـ `maxWaitMs`؛ أما `maxQueueDepth` أدناه فيحدّ عدد المتصلين الذين يمكنهم الانتظار في الطابور في آنٍ واحد.

**إعادة المحاولة المذكورة في جسم الاستجابة: التنظيم مقابل القفل.** يمكن لجسم استجابة 429 أن يحدّد مدة انتظاره الخاصة (Gemini `RetryInfo.retryDelay`، نص "retry after Ns")، والذي تقرؤه `updateFromResponseBody`. الانتظار الذي يندرج ضمن `maxWaitMs` الخاص بالاتصال هو تنظيم للإيقاع: يفرغ المحدِّد خزّانه لتلك المدة وتُرسَل الاستدعاءات المنتظرة عندما يُعاد ملؤه. أما الانتظار الأطول من `maxWaitMs` فليس شيئًا يمكن للطابور أن يصبر عليه — فـ Gemini يجيب عن الحصة اليومية المستنفدة بـ `retryDelay: "86399s"`. إن `Retry-After` المُرحَّل على استجابة 429 المعاد بناؤها (#16528) يجعل محرّك الاحتياط يقفل النموذج لتلك النافذة أصلًا، لكن إيقاف المحدِّد مؤقتًا عنها أيضًا كان سيظل يعطّل أي استدعاء يصل إلى المفتاح مبكرًا (بعد إعادة تعيين المرونة مثلًا) طوال مدة `maxWaitMs`. عندما يأتي مثل هذا الانتظار من تفصيل Google `RetryInfo` مُنمَّط (مصدر `google_rpc_retry_info`) ويكون محدِّد المفتاح مُوجَّهًا أصلًا إلى النموذج (انظر `getLimiterKey`)، تتحول استجابة 429 إلى قفلٍ للنموذج على ذلك الاتصال بدلًا من ذلك (`lockModelForLongBodyRetry` في `open-sse/services/rateLimitManager/bodyRetryPause.ts`، وبحد أقصى 24h)، ويُترَك المحدِّد دون إيقاف مؤقت. يتخطّى اختيار الحساب ذلك القفل عبر `isModelLocked()`، وكذلك بوابة ما قبل الإرسال للتركيبات للأهداف المثبَّتة على الاتصال. في antigravity، حيث يكون المحدِّد لكل عائلة حصص، يكون القفل على النموذج المحدد بالضبط، مثل أقفال الحصص الأخرى. الاسم الذي طلبه العميل يُقفَل أيضًا عندما يحلّه اسمٌ مستعار إلى ذلك النموذج، لأن تلك الفحوصات تستخدم الاسم المطلوب؛ ويُقفَل بدقة (`lockExactModel`)، لذا فإن اسمًا مستعارًا يعبر عائلة حصص antigravity أو نطاق codex لا يقفل نفسه أبدًا. التلميح النصي، أو `retryDelay` غير المُنمَّط، أو محدِّد يتشاركه الاتصال بأكمله يُبقي على الإيقاف المؤقت. عندما يتوقف المحدِّد الذي أعاد مسار 429 بناءه للتو مؤقتًا، يُرفَض المتصل الذي ينتهي زمن طابوره المتبقّي قبل انتهاء الإيقاف المؤقت فورًا برمز مهلة الطابور (`checkLimiterPause`) بدلًا من انتظار انقضاء ذلك الزمن؛ ويُثبَّت النهاية المسجَّلة قبل بناء المحدِّد، حيث يبدأ Bottleneck ساعة التحديث الخاصة به، وأي تغيير لاحق في الخزّان ينساها. تغطية ذلك في `tests/unit/rate-limit-long-body-retry-lockout.test.ts` و`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — حدّ القبول الاختياري (جديد).** تحدّد `resilienceSettings.requestQueue.maxQueueDepth` عدد الطلبات التي يمكنها البقاء في الطابور (لم تُرسَل للتنفيذ بعد) لمزوّد+اتصال واحد في آنٍ واحد. عندما يحتوي الطابور أصلًا على `maxQueueDepth` من الطلبات، يُرفَض الطلب الجديد بسرعة بخطأ مُنمَّط `code: "RATE_LIMIT_QUEUE_FULL"` **قبل** أن يصل أصلًا إلى `limiter.schedule()` — لذا يكون الرفض رخيصًا ويحدث قبل أي عمل لاحق لضغط الموجّهات / الترجمة لذلك الطلب. القيمة الافتراضية `0` = معطّل، مع الحفاظ على السلوك الحالي للطابور غير المحدود؛ النطاق 0–100000. يمكن التجاوز عبر `RATE_LIMIT_MAX_QUEUE_DEPTH` (متغيّر بيئة) أو `resilienceSettings.requestQueue.maxQueueDepth` (لوحة التحكم / تعديل API).

فحص القبول نفسه دالة نقية (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) بحيث يمكن اختباره وحدةً دون محدِّد Bottleneck حقيقي.

> اقترحت وثيقة RFC التي فتحت #6593 أيضًا علمًا باسم `bypassCompressionOnRateLimit`.
> إن مسار `open-sse/services/compression/` في هذا المستودع هو ضغط الموجّه/السياق
> على طلب LLM الصادر (`chatCore.ts`، حول كتلة
> `resolveCompressionSettings`/`selectCompressionStrategy`)، وليس ضغط استجابة
> HTTP على أجسام 429 المُصنَّعة — فلا يوجد مسار كود مطابق لعلم تجاوز حرفي. كما
> أن خطوة ضغط الموجّه هذه تعمل حاليًا _قبل_ `withRateLimit()` في مسار الطلب،
> لذا فإن إعادة الترتيب لتخطّيها عند رفضٍ بسبب امتلاء قائمة الانتظار يُعدّ
> تغييرًا منفصلًا وأكبر من نطاق هذه المشكلة؛ وقد **لم** يُنفَّذ هنا عن قصد،
> وتُرك كمتابعة لاحقة إذا كانت فائدة توفير وحدة المعالجة المركزية تستحق
> مخاطرة إعادة الترتيب.

### شبكة أمان التفعيل التلقائي لحد المعدل وحماية الاتصال (`rateLimitProtection`)

**شبكة أمان التفعيل التلقائي** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`، الافتراضي `true`):
افتراضيًا، يُفعّل OmniRoute تلقائيًا حماية قائمة انتظار حد المعدل لجميع اتصالات مزوّدي مفاتيح API النشطة (`getProviderCategory(provider) === "apikey"`). يضمن هذا أن الطلبات الواردة إلى مفاتيح API المنبعية الحساسة للمعدل تُدرج في قائمة الانتظار وتُقيَّد عبر Bottleneck بدلًا من التدفق المفاجئ نحو أخطاء 429 من المنبع. يمكن تجاوز شبكة الأمان عبر متغير البيئة `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` للتعطيل، `true`/`1`/`on` للفرض)، والذي تكون له الأسبقية على إعداد لوحة التحكم المُخزَّن (**الإعدادات → المرونة** / `PATCH /api/resilience`).

**دلالات `rateLimitProtection` على مستوى كل اتصال:**
تُتتبَّع حماية حد المعدل لكل اتصال عبر الحقل المنطقي `rateLimitProtection` في اتصالات المزوّد (المُخزَّن باسم `rate_limit_protection` في SQLite):

- **التفعيل الصريح (`rateLimitProtection === true`)**: تُفعَّل حماية حد المعدل صراحةً لهذا الاتصال، بغض النظر عن فئة المزوّد أو عمّا إذا كانت شبكة أمان التفعيل التلقائي مُفعّلة.
- **التعطيل الصريح (`rateLimitProtection === false`)**: يُعطّل الحماية الصريحة، لكنه **لا** يُخرج اتصال مفتاح API نشطًا من نطاق شبكة أمان التفعيل التلقائي العامة. في `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`)، تكون `false` و`undefined` متكافئتين: فقط `rateLimitProtection === true` تُعامل بوصفها تجاوزًا صريحًا. إذا كانت `rateLimitProtection` تساوي `false` (أو غير مضبوطة)، فإن اتصال مفتاح API النشط يظل مطابقًا لشرط التفعيل التلقائي ويبقى محميًّا بحد المعدل.
- **لا يوجد استثناء على مستوى الاتصال**: لا يستطيع المشغّل حاليًا التعبير عن "يجب أن يعمل هذا الاتصال النشط الوحيد بمفتاح API دون حماية قائمة انتظار حد المعدل" مع إبقاء التفعيل التلقائي نشطًا للاتصالات الأخرى. لتشغيل اتصالات مفاتيح API دون قوائم انتظار حد المعدل تمامًا، يجب إيقاف شبكة الأمان عالميًا (`RATE_LIMIT_AUTO_ENABLE=false` أو `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**مسارات الكتابة المدعومة:**

- **`POST /api/rate-limits`**: مسار الكتابة الإداري المدعوم لتبديل `rateLimitProtection` لاتصالٍ ما (`{ connectionId: string, enabled: boolean }`). استدعاؤه مع `enabled: true` يُفعّل الحماية الصريحة؛ واستدعاؤه مع `enabled: false` يُزيل الحماية الصريحة (مع بقاء اتصالات مفاتيح API النشطة مشمولةً بشبكة الأمان العامة إذا كان التفعيل التلقائي مُفعّلًا).
- **`PUT /api/providers/[id]`**: عمدًا **لا** يقبل أو يبدّل `rateLimitProtection` (#11278). إن تحديث بيانات وصف اتصال المزوّد عبر `PUT /api/providers/[id]` لن يغيّر أبدًا حالة حماية حد المعدل المُخزَّنة.

---

## 6. مراقب إنتاجية التدفق البطيء (#9709)

يكتشف حارس `resilienceSettings.streamRecovery.throughputWatchdog` الاختياري المنبع الذي لا يزال يرسل قطعًا ولكنه ينتج مخرجات مساعدة أقل من معدل المخرجات المفيدة الذي تم تكوينه. إنه يختلف بشكل متعمد عن مهلة الخمول: لا يتم إعادة ضبط نبضات القلب وبيانات التعريف ولا يتم احتسابها كتقدم. وهو يختلف أيضًا عن الموعد النهائي للمحاولة الصعبة (#9153)، والذي يظل بمثابة سقف أمان مطلق بغض النظر عن جودة المخرجات.

تتطلب هيئة المراقبة فترة إحماء تليها نافذة متدحرجة كاملة قبل أن تتمكن من الإجهاض. فهو يحسب دلتا النص من إكمالات الدردشة والاستجابات لأحداث إخراج API (وكيل بايت UTF-8 محافظ)، ويتجاهل أحداث الاستخدام فقط والأحداث الفارغة، ويعلق الحكم أثناء تشغيل أحداث استدعاء الأدوات أو الاستدلال. يتم تعطيله افتراضيًا ويمكن تمكينه باستخدام `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (تعمل قيمة env هذه فقط على زرع — الافتراضي ويفوز منطقي `resilienceSettings.streamRecovery.throughputWatchdog.enabled` المحفوظ؛ راجع ملاحظة أسبقية env-vs-dashboard في الجزء العلوي من هذا الدليل)؛ النافذة، والإحماء، والحد الأدنى للمعدل، والحد الأدنى من المخرجات القابلة للقياس مقيدة بطبقة تطبيع إعدادات المرونة العادية.

عند التمكين، يتم تطبيق إحباط المراقبة فقط على محاولة المنبع النشطة. قبل أي وحدات بايت مرئية للعميل، قد يقوم مسار الاسترداد المبكر للحساب نفسه الموجود بإعادة فتح المحاولة. بعد الالتزام، لا يتم إعادة تشغيل البث بشكل أعمى أبدًا؛ فقط عقد الاستمرار الآمن في منتصف الدفق الحالي يمكنه خياطة لاحقة. تظل عملية الإنهاء بمثابة طلقة واحدة، لذا لا يتم تكرار حساب الاستخدام وإصدار الإشارة.

---

## 7. إعادة صياغة الحالة الأولية (أخطاء الحصص الخاطئة)

**نِطَاق:** بوابة واحدة للمصدر تُبلغ عن استنفاد الحصة المؤقتة مع حالة HTTP الخاطئة.

**غاية:** تصحيح تصنيف BEFORE المضلل للحالة، بحيث يرى المستهلكون النهائيون (المحرك الاحتياطي، وتجميع التحرير والسرد، والاستجابة التي تواجه العميل) الطبيعة الحقيقية لإعادة المحاولة للفشل.

تشير بعض البوابات إلى استنفاد حصة TEMPORARY بحالة HTTP غير قابلة لإعادة المحاولة. تقوم `agentrouter.org` بإرجاع `403` (أحيانًا `400`) بنص صيني (`用户额度不足` / `额度不足`) بدلاً من `429` القياسي. عملاء مثل Claude Code يتعاملون مع `403` على أنه دائم ويجهضون الجلسة، وبدون التصحيح، سيصنفه المحرك الاحتياطي على أنه `AUTH_ERROR` بدلاً من حدث حصة.

**تطبيق:**

- مُطابق + للتسجيل: `open-sse/config/upstreamStatusRestatement.ts` — قائمة قواعد لكل موفر (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)، تتم مطابقتها عبر `applyStatusRestatement()`.
- موقع الاتصال: كتلة `providerFailure:` في `open-sse/handlers/chatCore.ts` (حول السطر 3654)، مباشرة بعد أن تقوم `parseUpstreamError()` بتحليل استجابة المنبع مع وجود خطأ في حالة HTTP (`!providerResponse.ok`)، وقبل تشغيل أي تصنيف، لذلك يرى كل مستهلك المصب الحالة المصححة. تتبع الأخطاء المضمنة داخل دفق `200` SSE مسارًا منفصلاً ولاحقًا لتحليل الدفق وهي** لا** يغطي هذا الخطاف اليوم — وهو قيد معروف، وليس هناك حاجة إليه بعد لحالة الخطأ الخاصة بـ agentrouter (والتي تظهر كحالة خطأ HTTP ).
- أهلية إعادة المحاولة: `429` موجود في `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) ، لذا فإن الخطأ المُعاد ذكره يحمل نافذة إعادة محاولة حقيقية بدلاً من الظهور كـ `403` ميت.
- `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) الاصطناعي هو فقط ما يخبرنا به الرد المعاد صياغته** عميل** ; إنها ليست نفسها مدة cooldown/lockout الداخلية للاتصال — التي يتم التحكم فيها بشكل منفصل بواسطة أي آلية تتعامل فعليًا مع الخطأ المعاد صياغته (التراجع المتصاعد لـ Connection Cooldown، §2، `3s` الأساسي لموفري مفاتيح API؛ أو Model Lockout، §3، لموفري الحصص لكل نموذج مثل agentrouter). يمكن أن يصبح جهاز التوجيه مؤهلاً لإعادة المحاولة داخليًا في وقت أقرب من نافذة الستينيات التي يعلن عنها للعميل — للإرتفاع المتعمد، وليس خطأ.

تتم إعادة صياغة الأخطاء الدائمة (لا يمكن لـ agentrouter's `无权访问模型` — الوصول إلى هذا النموذج) NEVER : يعترض `excludeMarkers` على القاعدة حتى عند الضغط على `textMarkers` ، لذلك يحتفظ الخطأ بحالته الأصلية ولا شيء يعيد محاولته إلى الأبد. تتم استشارة قاعدة تصنيف الموفر المطابق (`agentrouter-model-access-denied` في `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`، `scope: "model"`، a `6h` المعلن عنها) بواسطة `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ فئة apikey العامة `FORBIDDEN` Early-return، بوابات على `honorsRuleLockScope(provider)` (#10334 — حاليًا وكيل التوجيه الحصري عبر القائمة المسموح بها `HONORS_RULE_LOCK_SCOPE_PROVIDERS` في `providerErrorRules.ts`). تتدفق فترة التهدئة المعلنة للقاعدة لمدة 6 ساعات عبر `fallbackResult.baseCooldownMs`، ولكنها لا تزال تغذي مسار تأمين الحصص الموجود مسبقًا لكل نموذج (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`، دون تغيير بواسطة #10334 باستثناء مصدر فترة التهدئة): يتم تثبيته على `mlSettings.maxCooldownMs` الخاص بالمشغل ( `1_800_000ms` / 30min الافتراضي)، مثل كل قفل نموذج آخر، ويظل _سبب القفل المستمر_ هو الكود الثابت الموجود مسبقًا `"forbidden"`، وليس `"auth_error"` — الخاص بالقاعدة، فقط مدة التهدئة هي التي يتم احترامها من البداية إلى النهاية، وليس سلسلة السبب. ويظل الاتصال نفسه نشطًا؛ نماذج الأخوة على نفس الاتصال لا تتأثر.

تصل أخطاء الحصص المعاد ذكرها (`额度不足`) إلى قاعدة الموفر في الإنتاج (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`، لا يوجد فترة تهدئة معلنة خاصة بها — ينطبق الإعداد الافتراضي للتراجع المقاس لطبقة الثبات). منذ #10334، `scope` على `ProviderErrorRuleMatch` IS يستهلك من طرف إلى طرف، ولكن** فقط** لمقدمي الخدمات المدرجين في القائمة المسموح بها لـ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — اليوم فقط `"agentrouter"`، مسور عبر `honorsRuleLockScope()`). بالنسبة لكل مزود آخر، يظل `scope` معلوماتيًا، تمامًا كما كان من قبل #10334. يعرض `checkFallbackError` نطاق القاعدة المطابقة كـ `fallbackResult.ruleScope`؛ `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) هو الحارس المشترك الذي يؤكد أن `ruleScope` آمن حقًا للشرف باعتباره إشارة ذاتية الاسترداد على مستوى الاتصال (النطاق `"connection"`، السبب `quota_exhausted`، أبدًا `permanent`، أبدًا `creditsExhausted` — دفاع ضد قاعدة مستقبلية تقترن نطاق `"connection"` بحالة حساب دائم). اثنان من المستهلكين يطلقون عليه:

- **المثابرة** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): بدلاً من الوقوع في مزود العبور** لكل نموذج** فرع التأمين (agentrouter هو `passthroughModels: true` → `hasPerModelQuota()` الذي يُرجع `true`) ، فهو ينطبق على أ** تباطؤ الاتصال المؤقت** — `testStatus: "unavailable"` + `rateLimitedUntil`، لن تكون أبدًا حالة طرفية (`credits_exhausted`/`banned`/`expired`) — بحيث يتعافى الاتصال ذاتيًا بمجرد انقضاء فترة التهدئة بدلاً من طلب إعادة تعيين بيانات الاعتماد يدويًا. تم تخطي الاتصالات مع `disableCooling: true` (#2997): يؤدي إلغاء الاشتراك هذا أيضًا إلى تخطي التأمين لكل طراز، بحيث يظل الاتصال قابلاً للتوجيه (راجع "إلغاء الاشتراك في التبريد لكل اتصال" أدناه).
- **توجيه التحرير والسرد نفس الطلب** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): يقوم نفس الحارس بوضع علامة على الاتصال بمجموعة `exhaustedConnections` الموجودة في الذاكرة، `${provider}:${connectionId}` ذات المفاتيح . يؤدي هذا فقط إلى تخطي هدف SAME-REQUEST المتبقي والذي يحمل نفسه بالفعل `connectionId` بالضبط _ على كائن الهدف الخاص به (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` قبل بحث `exhaustedConnections` ) — مجموعة بسيطة من قائمة النماذج، حيث لا تحمل الأهداف الشقيقة `connectionId` مثبتة خاصة بها ويتم حل واحد فقط في كل إرسال من رأس `X-OmniRoute-Selected-Connection-Id` الخاص بالاستجابة، ولا يصل أبدًا إلى تلك المطابقة الرئيسية. في هذه الحالة الشائعة، الحماية الحقيقية ضد الجزء المتبقي من إعادة استخدام الحساب المنهك للتو هي NOT هذه Set — وهي الطبقة المستمرة أعلاه ( `rateLimitedUntil` للاتصال الآن في المستقبل) مقترنة بنفس هذا الحماية التي تمنع `transientRateLimitedProviders` للفشل (راجع "التصميم على مرحلتين" والتعليق الكودي على فرع `isAgentrouterConnectionQuotaScope` في `targetExhaustion.ts`): مع ترك تلك المجموعة بدون علامة، تسمح قوة `allowRateLimitedConnection` لـ `combo.ts`(`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) يقوم NOT بتشغيل الأرجل المتبقية للموفر، لذلك يتم احترام مرشح `rateLimitedUntil` لتحديد بيانات الاعتماد (`src/sse/services/auth.ts:1238`) بشكل طبيعي وتختار المحطة المتبقية اتصال وكيل توجيه مختلف لا يزال مؤهلاً أو يفشل مع عدم توفر بيانات اعتماد — ولا يفرض طريقه مرة أخرى إلى الاتصال الذي تم تبريده للتو.

### تصميم على مرحلتين: إعادة بيان الحالة، ثم التصنيف

إعادة صياغة الحالة (`upstreamStatusRestatement.ts`) وقواعد تصنيف الموفر (`open-sse/config/providerErrorRules.ts`، `providerRuleRegistry`) عبارة عن سجلات منفصلة تقوم بمفتاح معرف الموفر وعلامات النص، لكنهما تعملان في أماكن مختلفة وتخدمان أغراضًا مختلفة: إعادة الصياغة تعيد كتابة حالة HTTP مبكرًا في `chatCore.ts`؛ قواعد التصنيف تختار `reason` الاحتياطي وتقفل `scope` (`model` / `provider` / `connection`) داخل `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

قواعد التصنيف ترى فقط الخطأ الكامل** نص** (مطلوب لمطابقة علامات الجسم مثل `额度不足`) لمقدمي الخدمات المدرجين في القائمة المسموح بها `FULL_TEXT_RULE_PROVIDERS` في `providerErrorRules.ts` — حاليًا `"agentrouter"` فقط. لكل الآخر** كتالوج مدمج** المزود، `checkFallbackError` يسلم `getProviderErrorRuleMatch` فقط الخطأ الهيكلي (`{code, type}`) ، وهو ما يكفي لقواعد header/status/code-based ولكنه لا يتأثر بعلامات النص الأساسي. ينفذ المساعد `resolveRuleMatchBody()` هذا التحديد: نص الخطأ الكامل لموفري القائمة المسموح بها، والخطأ المنظم بخلاف ذلك. إضافة أ** مدمج** يعد موفر `FULL_TEXT_RULE_PROVIDERS` اختيارًا صريحًا لكل موفر — وهو موجود بحيث يظل المسار الافتراضي لكل موفر غير موجود في القائمة بدون تغيير بايت مقابل بايت.

`scope` للقاعدة (`model` / `provider` / `connection`) هو اختيار منفصل عن `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` يعرضها فقط كـ `fallbackResult.ruleScope`، ولا يحترمها المستهلكون النهائيون إلا كأي شيء آخر غير تسمية إعلامية، للموفرين في القائمة المسموح بها `HONORS_RULE_LOCK_SCOPE_PROVIDERS` في نفس الملف (بوابة عبر `honorsRuleLockScope()` — اليوم `"agentrouter"` فقط). راجع "أخطاء الحصص المُعاد صياغتها" أعلاه لمعرفة ما تفعله مطابقة `scope: "connection"` فعليًا بمجرد إدراج الموفر في القائمة المسموح بها.

**تتجاوز القواعد المعلنة من قبل المشغل #11104 — كلا القائمتين المسموح بهما.** يمكن للمشغل الإعلان عن قاعدة لكل مزود في وقت التشغيل عبر `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) دون تحرير هذا الملف. إن إنشاء قاعدة مشغل خلف القوائم المسموح بها `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — تهدف إلى حماية** تقصير** سلوك قواعد الكتالوج المضمنة — من شأنه أن يجعل آلية الإعدادات خاملة لكل مزود باستثناء تلك المذكورة بالفعل هناك، نظرًا لأن الإعلان عن القاعدة هو بالفعل اختيار صريح للمشغل. يقوم كل من `resolveRuleMatchBody()` و `honorsRuleLockScope()` بالتحقق من `hasOperatorRuleForProvider()` أولاً: يحصل الموفر الذي لديه قاعدة عامل على نص الخطأ الأولي ويتم احترام `scope` المعلن عنه، بغض النظر عما إذا كان يظهر أيضًا في أي من القائمة المسموح بها.

**القواعد المعلنة من قبل المشغل** (`OperatorProviderErrorRule`): تحتوي كل قاعدة على `status` اختياري و `match` اختياري (سلسلة فرعية عادية وغير حساسة لحالة الأحرف في نص الخطأ، وليس RegExp أبدًا، لذلك لا يمكن أن تسبب ReDoS) ويجب تعيين واحد على الأقل من الاثنين. عندما يتم تعيين كلاهما يكونان AND-ed؛ الحقل المحذوف يطابق أي شيء، لذا `{match: "insufficient_quota"}` يطابق أي حالة تحمل هذا الرمز. أول قاعدة مطابقة تفوز. تقبل `cooldownMs` ما يصل إلى 30 يومًا؛ على الأكثر 50 قواعد في المجموع.

**التقاط كافة الإعدادات الافتراضية** (`settings.providerErrorDefaults`، الاشتراك ، التعيين من خلال `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` مع `cooldownMs` من دقيقة واحدة إلى 30 يومًا. ينطبق الإعداد الافتراضي فقط في حالة عدم مطابقة أي قاعدة مشغل أو قاعدة كتالوج مضمنة، وينطبق فقط على الأخطاء 402 و403 و408 و429 و5xx. أخطاء شكل الطلب (400، 404، 409، 413، 422) وأخطاء 401 العارية تحتفظ بمعالجتها الخاصة. مع عدم وجود `reason` صريح، يأتي السبب من الحالة، بنفس الطريقة التي يفعلها `classifyError`. يعد الإعلان عن القيمة الافتراضية بمثابة قاعدة عامل لـ `hasOperatorRuleForProvider()`، لذا يتم احترام `scope` (الافتراضي `"connection"`). إن فترة التهدئة الفعالة للإعداد الافتراضي هي الأطول من `cooldownMs` وتلميح إعادة المحاولة الخاص بالموفر (`Retry-After` أو `x-ratelimit-reset` أو تلميح إعادة التعيين في النص، وهو نفس التلميح الذي يحترمه المحرك عندما يكون إعداد تباطؤ الاتصال "استخدام تلميحات إعادة المحاولة الأولية" قيد التشغيل)، لذلك يمكن أن يمتد التباطؤ إلى تلميح قصير من المنبع ولكن لا يقطع عملية إعادة التعيين الحقيقية. تحافظ قاعدة المشغل الصريحة على `cooldownMs` بالضبط. لا تتجاوز أي قاعدة أو افتراضي حراس تباطؤ الاتصال في `markAccountUnavailable`: لا يتم تقصير فترة التباطؤ النشطة والأطول أبدًا ولا يتم الكتابة فوق حالة المحطة الطرفية أبدًا. لا تزال أدوات الكشف عن النص المضمنة التي تعمل سابقًا في `checkFallbackError` (استنفاذ الاعتمادات، والحصة اليومية، وإلغاء تنشيط الحساب) لها الأسبقية للعبارات الخاصة بها.

**لم تتم استشارة الفجوة المعروفة — `providerRuleRegistry` مطلقًا بشأن HTTP 400.** يصنف فرع `checkFallbackError`'s `BAD_REQUEST` الحالة 400 بالكامل من خلال صفائف النمط الخاصة به (`MODEL_ACCESS_DENIED_PATTERNS`، `CONTEXT_OVERFLOW_PATTERNS`، وما إلى ذلك في `accountFallback.ts`) ويعود قبل الوصول إلى فرع `configuredRule`/`getProviderErrorRuleMatch` فوقه. تعتبر قاعدة الكتالوج المضمنة (أو قاعدة المشغل) مع `status: 400` صالحة من الناحية النحوية ولكنها لن يتم إطلاقها أبدًا. لا توجد قاعدة حالية تستهدف 400 اليوم، لذلك لا يتأثر أي شيء في الإنتاج — ولكن قاعدة 400 المستقبلية تحتاج إلى لمس هذا الفرع أولاً، وهو تغيير أكبر من إضافة قاعدة (يعيد تصنيف 400 لكل موفر يعتمد بالفعل على سلوك صفيف الأنماط) وهو خارج نطاق إضافة قاعدة موفر واحد.

### إضافة بوابة جديدة لخطأ في الحصص

1. قم بتسجيل مصفوفة قواعد واحدة في `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). حافظ على خصوصية مزود `textMarkers` ؛ لا تقم مطلقًا بإعادة استخدام العبارات الإنجليزية العامة التي تتعارض مع `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. يمكنك اختياريًا تسجيل قواعد التصنيف في `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) لاختيار نطاق القفل الصحيح (`connection` للحصة النسبية على مستوى الحساب، و `model` للأخطاء لكل نموذج). تسري هذه الخطوة فقط في الإنتاج للموفرين الذين تحتاج قواعدهم إلى نص الخطأ الكامل (علامات النص): أضف معرف الموفر إلى `FULL_TEXT_RULE_PROVIDERS` في نفس الملف — وإلا فإن `checkFallbackError` يقوم فقط بتسليم القاعدة خطأ `{code, type}` المنظم ولن تتطابق قاعدة النص الأساسي أبدًا مع حركة المرور المباشرة. القواعد التي تتطابق تمامًا مع `status`/`headers` (مثل Opencode's أو Minimax's) لا تحتاج إلى هذا الاشتراك. بشكل منفصل، إذا كانت القاعدة تعلن عن `scope: "connection"` وكان القصد هو فترة تهدئة فعلية على مستوى الاتصال بالإضافة إلى تخطي التحرير والسرد للطلب نفسه (وليس مجرد تسمية معلوماتية)، أضف معرف الموفر إلى `HONORS_RULE_LOCK_SCOPE_PROVIDERS` في نفس الملف — وهذا هو ما يستهلكه بوابات `isAgentrouterConnectionQuotaScope()` -style في `markAccountUnavailable()` (`src/sse/services/auth.ts`) و `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`)؛ بدونها، لا يزال `scope` يتدفق عبر `fallbackResult.ruleScope` لكن لا شيء يؤثر عليه.
3. أضف اختبارات الوحدة التي تعكس `tests/unit/upstream-status-restatement.test.ts` و `tests/unit/agentrouter-error-rules.test.ts` (بما في ذلك الحراس غير الدائمين / غير المعتمدين، و — إذا كان الموفر يحتاج إلى القائمة المسموح بها — وهو اختبار يؤكد أن `resolveRuleMatchBody()` يُرجع النص الكامل لهذا الموفر فقط).

ليست هناك حاجة لإجراء تغييرات على `chatCore.ts` أو `classifyError` أو combo.

#### قفل دلو الخروج (#10880)

يتم التعامل مع مقدمي الخدمة في `EGRESS_BUCKETED_LOCK_PROVIDERS` (عائلة الكود المفتوح) على أنهم منبع IP-bucketed (الطبقة المجانية للرمز المفتوح هي IP-bucketed، وليس ab-bucketed account — راجع #9611): status-429 مصنف `quota_exhausted`** أو** يعمل `rate_limit_exceeded` على تبريد كل اتصال عائلي مدرج في القائمة المسموح بها والذي يتطابق آخر خروج معروف له IP مع الاتصال الفاشل، قبل أن يتمكن التدوير من تجربتها — مع تجنب مكالمات المنبع المضمونة الفاشلة N-1 (نفس شكل #10460/#10525). تم تضمين `rate_limit_exceeded` عمدًا: في مسار `markAccountUnavailable` لا تتطابق القواعد الخاصة بالكود المفتوح أبدًا (لم يتم تسليم headers/body إلى `checkFallbackError`، الكود المفتوح ليس في `FULL_TEXT_RULE_PROVIDERS`)، لذا فإن 429 الذي يحمل جسمه نص حصة الاشتراك ("تم الوصول إلى حد الاستخدام الشهري") يتم تصنيفه `quota_exhausted` بواسطة احتياطي نص الحصص (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h Cooldown) قبل الوصول إلى قاعدة `status_429` على الإطلاق — بينما يكون النص خاليًا من الحصص 429 (تحديد المعدل العادي) يُصنف عبر قاعدة `status_429` على أنه `rate_limit_exceeded` ولا يزال يبرد عائلة IP. بالنسبة إلى مقدم الخدمة المدرج في القائمة المسموح بها، فإن حد معدل مجموعة IP هو نفس إشارة الحصة المستنفدة. حدود صادقة:

- **أفضل جهد** : يقوم القفل بحل آخر `egress_ip` معروف للاتصال من `proxy_logs` (نافذة 24 ساعة، متزامن، بدون ذاكرة تخزين مؤقت). ذاكرة التخزين المؤقت الباردة (لم يتم فحص الخروج IP مطلقًا) أو لا يوجد صف → لا يزال الاتصال الفاشل يتم تبريده بواسطة الفرع (يتم تسجيله مثل اليوم)، ولا يتم قفل أي شقيق فقط.
- **أبدا المحطة** : فترة التهدئة هي نافذة حصص متجددة (`testStatus: "unavailable"`); لا يتم اشتقاق الحالة الدائمة أبدًا من إشارة مستوى IP. اتصالات `disableCooling` تتخطى الفرع بالكامل.
- **قفل التغييرات التفصيلية للعائلة المُدرجة في القائمة المسموح بها** : هذا تغيير في النطاق، وليس مجرد تحسين للأخوة. opencode هو موفر `passthroughModels` ، لذا قبل هذا الفرع، أنتج 429 قفلًا لكل نموذج؛ إنه ينتج الآن فترة تباطؤ الاتصال — بما في ذلك المشغل الذي يقوم بتشغيل اتصال واحد بدون شقيق على الإطلاق. هذه هي التفاصيل التي أعلن جدول قواعد الكود المفتوح صحتها بالفعل (`scope: "connection"`، `providerErrorRules.ts`)، ولم يتم احترامها أبدًا حتى الآن لأن الكود المفتوح ليس موجودًا في `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. يكتب الفرع فترة تباطؤ الاتصال الفاشل + `backoffLevel` نفسه، مما يعكس فرع جهاز التوجيه الخاص بنطاق الاتصال، ويعيد — الكتلة لكل نموذج ولا يتم الوصول إلى المسار العام أدناه أبدًا.
- **التحرير والسرد المدرجة** : مثل فرع AgentRouter، يتجاهل النطاق عمدا خفض مستوى `persistUnavailableState`/`isCombo` الذي ينطبق عليه متصل التحرير والسرد على 429. لا يعد القفل لكل نموذج شكلاً أضعف من هذا النطاق، بل هو وحدة خاطئة: فهو لا يقول شيئًا عن IP المنهك، وبالتالي فإن دوران التحرير والسرد سيستمر في حرق مكالمة واحدة مضمونة الفشل لكل أخ.
- **سلامة الأخوة** : لن تتم الكتابة فوق أي شقيق بالفعل في محطة (banned/credits_exhausted) أو في فترة تباطؤ أطول.
- **القائمة المسموح بها حصريًا** : توسيع `EGRESS_BUCKETED_LOCK_PROVIDERS` هو قرار صريح من المالك؛ لا توجد أسلاك عامة (نمط #10334/#10419). يربط الاستعلام الشقيق نفس القائمة المسموح بها بدلاً من تكرارها كحرف SQL ، لذا يظل توسيعها عبارة عن تغيير من سطر واحد.
- **خروج IP دوران في كلا الاتجاهين** : نافذة البحث (24 ساعة) أوسع بكثير من ذاكرة التخزين المؤقت لـ egress-IP TTL (5 دقائق)، لذا فإن "آخر IP معروف" هو التاريخ، وليس الحالة الحالية. إذا تم تدوير وكيل الاتصال داخل النافذة، فقد يتم القفل** يفتقد** IP مشترك حقًا ( IP المسجل هو الجديد وغير المنضب) — وبشكل متماثل قد يكون** قم بتبريد الأخ الذي تم تدويره بعيدًا منذ ذلك الحين** من IP المنهكة. الحالة الثانية تكلف ذلك الأخ نافذة تهدئة واحدة؛ كلاهما مقبول لحدود أفضل جهد للبحث المستند إلى السجل.
- **يكلف** : مسحان محددان لـ `proxy_logs` (تمت تصفيته عبر النافذة `idx_pl_timestamp`)، فقط بتردد 429. لا يوجد فهرس جديد (الهجرة 134 YAGNI). تم القياس على نسخة DB لحركة المرور الحقيقية ذات الحجم المتوسط؛ يحتوي المثيل عالي الإنتاجية على عدد أكبر من الصفوف بشكل متناسب في نفس النافذة.

---

## ميزات المرونة الأخرى

- **22 استراتيجية توجيه** (الأولوية، الموزونة، جولة روبن، ترحيل السياق، التعبئة أولاً، p2c، عشوائي، الأقل استخدامًا، تحسين التكلفة، إعادة الضبط، نافذة إعادة الضبط، انتهاء الصلاحية أولاً، الإرتفاع، الحصص الموزونة، عشوائي صارم، تلقائي، lkgp، محسن للسياق، محسن للتخزين المؤقت، دمج، خط أنابيب، jev) — راجع [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **إعادة تعيين التوجيه** (الإصدار 3.8.0) يعطي — الأولوية للاتصالات حسب وقت إعادة تعيين الحصة النسبية.
- **تدهور وضع الخلفية** — طلب Responses API الذي يمر خلال عمليات إكمال الدردشة يفقد `background: true` ويكتمل بشكل متزامن، مع وجود تحذير في السجل. الموفرون الذين يستخدمون Responses API مباشرة لا يدعمونه بعد: راجع [استكشاف الأخطاء وإصلاحها](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **الكشف عن حدود الأداة الديناميكية** تتراجع — عن مقدمي الخدمة عندما تصل حدود عدد الأدوات.
- **احتياطي الطوارئ** — التي تسيطر عليها `OMNIROUTE_EMERGENCY_FALLBACK`; يمكن للمشغلين تجاوزه من صفحة علامات الميزات دون إعادة التشغيل. لا يتم قبول أهداف التحرير والسرد والاستقصاءات الآلية (اختبار حساب لوحة المعلومات، والاختبار المباشر للتحرير والسرد، والتقييمات) أبدًا، لذلك يقوم الاختبار بالإبلاغ عن خطأ الحساب الذي تم اختباره.

---

## عندما يكون OmniRoute نفسه غير قابل للوصول

يتم تشغيل كل من قاطع دائرة الموفر وفترة تباطؤ الاتصال وقفل النموذج داخل البوابة. إذا لم يتمكن العميل من الوصول إلى البوابة، فسيحصل على خطأ في الاتصال. لا يمكن لـ OmniRoute اعتراض هذا الفشل. يقرر العميل ما إذا كان سيعيد المحاولة وما هي الرسالة التي سيتم عرضها.

يفشل OmniRoute بسرعة ولا يشحن أي احتياطي تلقائي من جانب العميل. سيؤدي إرسال الطلبات مباشرة إلى مزود الخدمة أثناء تعطل البوابة إلى تخطي الميزانيات والسياسات الرئيسية وحواجز الحماية وسجلات الطلبات، وسيؤدي إلى إرسال فاتورة إلى حساب المزود الخاص بالمستخدم دون إشعار. لاستخدام عميل بدون OmniRoute، قم بتبديله بشكل صريح:

- `omniroute config disconnect claude` (أو `codex`) يوجه العميل مرة أخرى إلى مزود الخدمة الخاص به. إنه يعمل مع توقف البوابة: يقوم فقط بتحرير ملف التكوين الخاص بالعميل وإعادة استخدام النسخ الاحتياطية في `<DATA_DIR>/backups/<tool>/`.
- يقوم `omniroute config reconnect claude` (أو `codex`) بتوجيه العميل مرة أخرى إلى OmniRoute مع حفظ الإعدادات أثناء اتصاله.

- `GET /api/health` يتحقق من الحيوية دون مصادقة.
- يتحقق `GET /api/health/ping` من الاستعداد، بما في ذلك ما إذا كانت قاعدة البيانات تستجيب.
- يوفر `GET /api/monitoring/health` للمتصلين المعتمدين نظرة عامة أعمق على الصحة.
- `omniroute launch <tool>` تحقيقات `/api/monitoring/health` قبل بدء تشغيل العميل. يمكنه بدء بوابة محلية تلقائيًا. مع `--no-start`، تؤدي البوابة التي لا يمكن الوصول إليها إلى `GatewayUnreachable` ورمز الخروج `69`.

لقطع اتصال عميل بـ OmniRoute، اتبع [إرجاع تكوين العميل](../guides/UNINSTALL.md#revert-client-configuration).

---

## تصحيح الأخطاء

- يردّ الكومبو المرجّح بـ `503 all_targets_cooling_down` (مع تعيين `Retry-After`، ويسرد `diagnostics.excluded` كل هدف مع `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) ← المجموعة مُهيأة ومتصلة، وكل هدف مستبعَد فقط بفعل مؤقّت مرونة؛ وتحذير `[COMBO] Weighted selection: every target excluded before dispatch — …` يذكر الأسباب والثواني المتبقية. أما `404 no_executable_targets` من الكومبو نفسه فيعني أنه لم يتدخل أي مؤقّت مرونة (لا يوجد ما يمكن تشغيله، أو فشل كل حساب في فحص التوافر). بُني في `open-sse/services/combo/pinRecovery.ts` انطلاقًا من الاستبعادات المُجمَّعة في `targetResolution.ts`.
- تخطّي جميع مفاتيح أحد المزوّدين ← تحقّق من حالة قاطع الدائرة **ومن** `rateLimitedUntil`/`testStatus` لكل اتصال على حدة.
- استبعاد المزوّد نهائيًا بعد نافذة إعادة التعيين ← كود يقرأ `state` الخام بدلًا من `getStatus()`/`canExecute()`.
- فشل مفتاح واحد بينما يفترض أن تعمل البقية ← فضّل تهدئة الاتصال على قاطع الدائرة.
- فشل نموذج واحد فقط ← فضّل قفل النموذج على تهدئة الاتصال.
- يفترض أن تتعافى الحالة تلقائيًا لكنها لا تفعل ← تحقّق من وجود طابع زمني مستقبلي + مسار قراءة يُحدِّث الحالة المنتهية الصلاحية. الحالات الدائمة تتطلب تغييرات يدوية.

---

## تم تأكيد عدم توفر النموذج

يتم إيقاف تشغيل `MODEL_AVAILABILITY_EVIDENCE_ENABLED` بشكل افتراضي ويمكن تمكينه دون إعادة التشغيل. وينطبق ذلك على اتصالات OpenAI المستمرة ذات المفتاح الواحد والاتصالات المتوافقة مع إكمالات الدردشة الأولية أو نقطة نهاية الاستجابات التي يمكن التحقق منها. يجب أن يحدد HTTP 404 الصريح النموذج الدقيق الذي تم إرساله إلى المنبع. يؤكد طلبان مستقلان خلال 24 ساعة غياب هذا الاتصال والمراجعة ونقطة النهاية والنموذج. تنتهي صلاحية التأكيد بعد 30 يومًا من الملاحظة الثانية. تؤدي الاستجابة الناجحة المقبولة لنفس النطاق إلى مسحها، وتمنح تغييرات بيانات الاعتماد أو نقطة النهاية الاتصال المحدث مراجعة جديدة. لا يزال بإمكان المجسات التحقق من النموذج، ولا يساهم فشلها في التأكيد.

يتخطى التوجيه الأهداف المؤكدة ولا يزال بإمكانه تحديد اتصال آخر أو هدف التحرير والسرد. إذا لم يظل أي هدف مؤهلاً بسبب الغياب المؤكد، فسترجع الدردشة المباشرة `404 model_not_found`. انتهاء الصلاحية لا يوفر أبدًا `Retry-After` الذي يواجه العميل. تتم إدارة رؤية الكتالوج وفترات التهدئة العادية بشكل منفصل.

<a id="runtime-state--agent-quick-reference"></a>

## حالة وقت التشغيل مرجع سريع لوكيل —

> تم النقل حرفيًا من `AGENTS.md` → "Resilience Runtime State" (PR #12743) بحيث يظل دليل الوكيل ضمن ميزانية السياق البالغة 40 ألفًا. إنها وجهة نظر مختصرة وموجهة للوكيل للأقسام أعلاه؛ تظل الأقسام المرقمة هي المرجع الكامل.

لدى OmniRoute ثلاث آليات فشل مؤقتة مترابطة ولكنها متميزة. احتفظ بنطاقها منفصلاً عند تصحيح سلوك التوجيه. راجع [مخطط المرونة ثلاثي الطبقات](../diagrams/exported/resilience-3layers.svg) (المصدر: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) للحصول على خريطة سريعة.

### قواطع دوائر المزود

**نِطَاق** : مزود كامل، على سبيل المثال `glm`، `openai`، `anthropic`.

**غاية** : توقف عن إرسال حركة المرور إلى مزود يفشل بشكل متكرر على مستوى upstream/service ، بحيث لا يؤدي مزود واحد غير صحي إلى إبطاء كل طلب.

**تطبيق** :

- الطبقة الأساسية: `src/shared/utils/circuitBreaker.ts`
- دردشة gate/execution الأسلاك: `src/sse/handlers/chatHelpers.ts`، `src/sse/handlers/chat.ts`
- حالة وقت التشغيل API: `src/app/api/monitoring/health/route.ts`
- الأغلفة المشتركة: `open-sse/services/accountFallback.ts`
- جدول الحالة المستمرة: `domain_circuit_breakers`

**الدول** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: يسمح بحركة المرور العادية.
- `DEGRADED`: تجاوزت حالات فشل — في نطاق الإنذار المبكر عتبة التدهور ولكن لم تتجاوز عتبة الكسارة بعد؛ لا تزال حركة المرور تتدفق، وتظهر لوحات المعلومات التحذير. يؤدي اختبار الاتصال الصالح أو النافذة الهادئة بدون أي فشل جديد إلى إرجاعها إلى `CLOSED` (يحتوي `docs/architecture/RESILIENCE_GUIDE.md` على النافذة).
- `OPEN`: تم حظر المزود مؤقتًا؛ يحصل المتصلون على استجابة مفتوحة لدائرة الموفر أو يتخطى توجيه التحرير والسرد إلى هدف آخر.
- `HALF_OPEN`: انقضت مهلة إعادة التعيين؛ السماح بطلب التحقيق. النجاح يغلق الكسر، والفشل يفتحه مرة أخرى.

**الافتراضيات** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`، يتم استهلاكه عبر `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` في `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` في `src/sse/handlers/chatHelpers.ts`). يعمل قاطع الموفر بالكامل على `circuitBreakerThreshold` / `circuitBreakerReset`:

| حساب تعريفي | يحط عند | يفتح في (`circuitBreakerThreshold`) | إعادة تعيين (`circuitBreakerReset`) |
| ----------- | ------: | ----------------------------------: | ----------------------------------: |
| OAuth       |     `5` |                                 `8` |                               `60s` |
| مفتاح API   |     `7` |                                `12` |                               `30s` |

ملف تعريف `local` (`2` Fails / `15s`) موجود أيضًا في `PROVIDER_PROFILES`، لكنه غير متصل بالقاطع: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) يقبل فقط `oauth` أو `apikey`، و `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) يُرجع أحد هذين الاثنين (يحصل الموفرون غير المسجلين `apikey`).

تُعرّف `PROVIDER_PROFILES` أيضًا `providerFailureThreshold` (10/15/2) و `providerFailureWindowMs` (15/30/5 min) و `providerCooldownMs` (5/10/1 min) — OAuth/API key/local، حيث تكون القيم المحلية خاملة لنفس السبب المذكور أعلاه: تعمل هذه القيم على تشغيل** بوابة النافذة الخاصة بفترة تباطؤ الموفر العالمي التي تم الاشتراك فيها** (`PROVIDER_COOLDOWN_ENABLED`، default off) — يتم احتساب إدخال مستوى الموفر في `open-sse/services/providerCooldownTracker.ts` فقط كتبريد بعد فشل `providerFailureThreshold` داخل `providerFailureWindowMs`، ثم يتم تبريده لـ `providerCooldownMs`. هم NOT عتبات الكسارة الحية — لا تضبطهم متوقعًا سلوك الكسارة. يمكن تجاوز كل افتراضي من خلال `OMNIROUTE_PROVIDER_BREAKER_*` و `OMNIROUTE_CIRCUIT_BREAKER_*` env vars؛ يوجد الجدول المرجعي الدقيق لوقت التشغيل في `docs/architecture/RESILIENCE_GUIDE.md`.

حالات الفشل على مستوى الموفر فقط هي التي يجب أن تقوم بتعطيل قاطع الموفر:

```ts
(408, 500, 502, 503, 504);
```

لا تقم بفصل قاطع الموفر بالكامل بسبب أخطاء account/key/model العادية مثل معظم حالات `401` أو `403` أو `429`. تنتمي هذه عادةً إلى فترة تباطؤ الاتصال أو قفل النموذج. يجب أن يكون موفر مفتاح API العام `403` قابلاً للاسترداد ما لم يتم تصنيفه على أنه خطأ provider/account طرفي.

يستخدم الكسارة الاسترداد البطيء، وليس مؤقت الخلفية. عند انتهاء صلاحية `OPEN` ، تقوم قراءات مثل `getStatus()` و `canExecute()` و `getRetryAfterMs()` بتحديث الحالة إلى `HALF_OPEN`، لذلك لا تستمر لوحات المعلومات ومنشئو المجموعات المرشحة في استبعاد موفر منتهي الصلاحية إلى الأبد.

### تهدئة الاتصال

**نِطَاق** : مزود واحد connection/account/key.

**غاية** : تخطي key/account سيئة مؤقتًا مع السماح للاتصالات الأخرى لنفس المزود بمواصلة تقديم الطلبات.

**تطبيق** :

- مسار Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- حساب selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- حساب فترة التهدئة: `open-sse/services/accountFallback.ts::checkFallbackError()`
- الإعدادات: `src/lib/resilience/settings.ts`

حقول مهمة في اتصالات المزود:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

أثناء تحديد الحساب، يتم تخطي الاتصال أثناء:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

تعتبر فترات التهدئة أيضًا كسولة: عندما يكون `rateLimitedUntil` في الماضي، يصبح الاتصال مؤهلاً مرة أخرى. عند الاستخدام الناجح، يقوم `clearAccountError()` بمسح `testStatus` و `rateLimitedUntil` وحقول الخطأ و `backoffLevel`.

سلوك تباطؤ الاتصال الافتراضي:

- OAuth قاعدة التهدئة: `5s`.
- فترة التهدئة لقاعدة مفتاح API: `3s`.
- يجب أن يفضل API-key `429` تلميحات إعادة المحاولة الأولية (`Retry-After` أو إعادة تعيين الرؤوس أو نص إعادة التعيين القابل للتحليل) عندما يكون ذلك متاحًا.
- تستخدم حالات الفشل المتكررة القابلة للاسترداد التراجع الأسي:

```ts
baseCooldownMs * 2 ** failureIndex;
```

يمنع حارس القطيع المضاد للرعد حالات الفشل المتزامنة على نفس الاتصال من تمديد فترة التهدئة بشكل متكرر أو زيادة `backoffLevel` مضاعفة.

الحالات الطرفية ليست فترات تهدئة. `banned` و `expired` (الذي يصبح طرفيًا فقط بعد إعادة المحاولة المقيدة بـ N عبر `EXPIRED_RETRY_MAX`) و `credits_exhausted` من المفترض أن يظل غير متاح حتى يتم تغيير credentials/settings أو يقوم المشغل بإعادة تعيينها. لا تقم بالكتابة فوق الحالات الطرفية بحالة التهدئة العابرة.

### قفل النموذج

**نِطَاق** : مزود اتصال + نموذج +.

**غاية** : تجنب تعطيل الاتصال بالكامل عندما لا يتوفر سوى طراز واحد أو تكون الحصص محدودة لذلك الاتصال.

أمثلة:

- يقوم موفرو الحصص لكل نموذج بإرجاع `429`.
- يقوم مقدمو الخدمة المحليون بإرجاع `404` لنموذج واحد مفقود.
- فشل إذن mode/model الخاص بالموفر مثل أوضاع Grok المحددة.

يوجد قفل النموذج في `open-sse/services/accountFallback.ts` ويسمح لنفس الاتصال بمواصلة خدمة النماذج الأخرى.

### إرشادات التصحيح

- إذا تم تخطي كافة مفاتيح الموفر، فافحص حالة قاطع الموفر و `rateLimitedUntil`/`testStatus` لكل اتصال.
- إذا ظهر الموفر مستبعدًا بشكل دائم بعد نافذة إعادة التعيين، فتحقق مما إذا كان الكود يقرأ `state` الخام بدلاً من استخدام `getStatus()`/`canExecute()`.
- إذا فشل أحد مفاتيح الموفر ولكن يجب أن تعمل المفاتيح الأخرى، ففضل فترة تباطؤ الاتصال على قاطع الموفر.
- في حالة فشل نموذج واحد فقط، قم بتفضيل تأمين النموذج على فترة تباطؤ الاتصال.
- إذا كان يجب على الحالة أن تتعافى ذاتيًا، فيجب أن يكون لها مهلة timestamp/reset مستقبلية ومسار قراءة يقوم بتحديث الحالة منتهية الصلاحية. تتطلب الحالات الدائمة إجراء تغييرات يدوية على بيانات الاعتماد أو التكوين.

---

## بصمات TLS والتخفي

التخفي الخاص بكل مزوّد (JA3/JA4 وCCH والتشويش) موثَّق بشكل منفصل — راجع `docs/security/STEALTH_GUIDE.md` (في git؛ غير مُجمَّع ضمن `/docs`).

---

## اختبار المرونة (المرحلة 8 · الكتلة C)

إلى جانب اختبارات الوحدة لمنطق المرونة، تُخضِع ثلاثة اختبارات بيئة التشغيل
لظروف ضغط/فشل حقيقية (جميعها اختبارات تكامل/ليلية — ولا يمنع أيٌّ منها طلبات الدمج PRs):

| الاختبار    | الوظيفة                                                                                                                                                               | التشغيل                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| الفوضى      | عقدة upstream وهمية تحقن زمن استجابة/إعادة تعيين/مهلة/503 حقيقية؛ تتحقق من أن قاطع الدائرة يفتح ويتعافى وأن `checkFallbackError` يصنّف 503 كـ fallback قابل للاسترداد. | `RUN_CHAOS_INT=1 npm run test:chaos`  |
| نمو الذاكرة | نحو 500 تدفق لكل `createSSEStream` تحت `--expose-gc`؛ يفشل إذا تجاوز نمو الـ heap الحد الأقصى (حارس OOM رقم #3069).                                                   | `npm run test:heap`                   |
| نقع k6      | حمل مستدام على `/api/monitoring/health`؛ عتبات p95/الأخطاء.                                                                                                           | `k6 run tests/load/k6-soak.js` (ليلي) |

يُنسَّق عبر `.github/workflows/nightly-resilience.yml` (cron + dispatch). في
`test:integration` الافتراضي، يتخطى اختبارا الفوضى والذاكرة نفسيهما تلقائيًا (دون `RUN_CHAOS_INT`/`--expose-gc`).

---

## انظر أيضًا

- [دليل البنية](./ARCHITECTURE.md) — بنية النظام وتفاصيله الداخلية
- [دليل المستخدم](../guides/USER_GUIDE.md) — المزوّدون والتركيبات والتكامل مع CLI
- [محرك التركيب التلقائي](../routing/AUTO-COMBO.md) — تسجيل بـ 16 عاملًا، وحزم الأوضاع
