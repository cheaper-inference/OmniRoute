# CLI Machine-ID Token (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## نظرة عامة

تُجري أوامر OmniRoute CLI المصادقة مع واجهة API المحلية للإدارة باستخدام رمز
`HMAC-SHA256(machine-id, salt)` يُرسَل عبر ترويسة الطلب
`x-omniroute-cli-token`.

يسمح هذا للأوامر الفرعية في CLI (`omniroute status` و`omniroute providers` وغيرها)
باستدعاء نقاط نهاية الإدارة دون مطالبة المستخدم بتوفير JWT أو
كلمة مرور عند كل استدعاء.

## كيف يعمل

1. يقرأ `getMachineTokenSync()` الجهاز ID عبر `node-machine-id` (يعود إلى سلسلة فارغة عند الفشل، مما يؤدي إلى تعطيل مصادقة CLI ).
2. فهو يحسب `HMAC-SHA256(machine_id, salt)` ويعيد الملخص السداسي الكامل المكون من 64 حرفًا —، وهو رمز محدد غير قابل للعكس مرتبط بهذا الجهاز.
3. يرسل CLI الرمز المميز كـ `x-omniroute-cli-token` فقط إلى خادم هذا الجهاز: استرجاع URL (`localhost` أو `127.0.0.0/8` أو استرجاع IPv6) على منفذ ذلك الخادم. هذه هي المنافذ في `PORT` (20128 عندما لا يتم تعيينها) و `DASHBOARD_PORT` و `API_PORT` وتلك التي كتبها الخادم قيد التشغيل `<DATA_DIR>/server/.ports/`. يمكن لبرنامج آخر الرد على أي منفذ آخر، لذا استخدم مفتاح API أو سياقًا هناك. الرمز المميز الذي قمت بتعيينه في `OMNIROUTE_CLI_TOKEN` يذهب إلى أي استرجاع URL. تستخدم الطلبات التي تحمل الرمز المميز `redirect: error`، لذلك لا يمكن لإعادة التوجيه المحلي إعادة توجيهه إلى مصدر آخر. تستخدم السياقات البعيدة رموز الوصول المحددة النطاق بدلاً من ذلك. إذا كان الاشتقاق غير متاح، فإن CLI يحذف الرأس ويقوم `omniroute doctor` بالإبلاغ عن الفشل بدلاً من التعامل مع رمز مميز فارغ على أنه صالح.
4. يقوم الخادم (`src/server/authz/policies/management.ts`) بإعادة حساب الرمز المميز المتوقع بنفس الملح ويقارن عبر `timingSafeEqual` لمنع الاستخراج المعتمد على التوقيت.

## خصائص الأمن

| ملكية                           | التفاصيل                                                                                                                                                                                       |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **الاسترجاع فقط**               | يتم قبوله فقط عندما يشير ختم المنطقة المحلية النظير الموثوق به للخادم (المشتق من عنوان نظير TCP الحقيقي) إلى الاسترجاع. لا يتم الوثوق مطلقًا برأس `Host` الذي يتحكم فيه العميل للمنطقة المحلية. |
| **مقارنة الوقت الثابت**         | `crypto.timingSafeEqual` يمنع توقيت الهجمات.                                                                                                                                                   |
| **غير قابل للعكس**              | لا يمكن لإخراج HMAC استرداد معرف الجهاز.                                                                                                                                                       |
| **على طرق `always` -protected** | مقبول، كما هو الحال في مسارات الإدارة الأخرى: يتم التحقق من الرمز المميز قبل `isAlwaysProtectedPath()`، والذي يبقي هذه المسارات مقفلة فقط عند تعطيل تسجيل الدخول.                              |
| **غير قابلة للتصدير**           | لا يتم كتابة الرمز المميز على القرص أو تسجيله أبدًا.                                                                                                                                            |

## قيمة salt الافتراضية (عشوائية لكل تثبيت)

عندما لا يكون `OMNIROUTE_CLI_SALT` مضبوطًا، تكون قيمة salt سلسلة سداسية عشرية عشوائية مكوّنة من 64 محرفًا، تُنشأ مرة واحدة وتُحفظ بشكل دائم في `<DATA_DIR>/cli-token-salt.json` (بالوضع `0600`) — وليست القيمة الحرفية المضمّنة في الشيفرة `omniroute-cli-auth-v1`. تقرأ كل من `getActiveSalt()` في `src/lib/machineToken.ts` ونسختها المطابقة في `bin/cli/utils/cliToken.mjs` الملف نفسه، بحيث يستخدم الخادم وكل استدعاء لـ CLI في هذا التثبيت القيمة نفسها؛ ولا تُستخدم القيمة الحرفية المضمّنة في الشيفرة إلا كحل احتياطي أخير عندما يتعذر بعدُ الحصول على قيمة salt محفوظة أو مأخوذة من متغير بيئة (على سبيل المثال، في تثبيت جديد لـ CLI فقط قبل تشغيل الخادم للمرة الأولى). يعالج هذا نقطة ضعف في القيمة الحرفية الثابتة القديمة المستخدمة افتراضيًا: إذ يكون `/etc/machine-id` عادةً متاحًا للقراءة لجميع المستخدمين، ولذلك كان بإمكان أي مستخدم محلي اشتقاق الرمز المميز نفسه لكل تثبيت لم يُضبط فيه `OMNIROUTE_CLI_SALT`.

إذا تعذرت قراءة قيمة salt أو إنشاؤها، يُصدر كل من الخادم وCLI تحذيرًا واحدًا لكل عملية قبل استخدام ذلك الحل الاحتياطي المتوافق. لا يحتوي التحذير على قيمة salt أو الرمز المميز أو مسار في نظام الملفات أو الخطأ الخام. استعِد إمكانية الوصول إلى `DATA_DIR` أو اضبط `OMNIROUTE_CLI_SALT`، ثم أعد تشغيل العملية المتأثرة. يجعل التحذير الفشل ظاهرًا؛ لكنه لا يجعل قيمة salt الاحتياطية العامة خاصة، ولا يعطّل مصادقة CLI. تحتفظ قيم salt الصالحة المحفوظة حاليًا وعمليات التجاوز الصريحة عبر متغيرات البيئة بقيم الرموز المميزة السابقة الخاصة بها.

## تدوير الملح

عيّن `OMNIROUTE_CLI_SALT` لتدوير الرمز المشتق دون تغييرات في الشيفرة — فهو
يحظى دائمًا بالأولوية على الملح المحفوظ لكل تثبيت. بعد التدوير، ستستخدم جميع عمليات CLI
على هذا الجهاز الرمز الجديد تلقائيًا. يكون ذلك مفيدًا بعد تسرّب قائمة
العمليات الذي ربما كشف القيمة المشتقة السابقة.

```bash
# تدوير دائم (أضِفه إلى ملف تعريف الصدفة)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# تحقّق من استخدام الرمز الجديد
omniroute status
```

## التنسيق القديم (SHA-256، ‏32 محرفًا) — لا يزال مقبولًا

قبل تنسيق HMAC أعلاه، كانت CLI تشتق رمزها على النحو التالي:
`SHA-256(machineId + salt).hex[0..32]` (بادئة من 32 محرفًا) في
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` في `src/lib/machineToken.ts`).

للتوافق مع الإصدارات السابقة، يقبل الخادم **كلا** التنسيقين: ينشئ المتحقق
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` ويقارن
الترويسة الواردة بكل منهما باستخدام `timingSafeEqual`
(`src/server/authz/policies/management.ts` و`src/lib/middleware/cliTokenAuth.ts`).
لذلك يكون الرمز صالحًا إذا طابق **إما** مُلخّص HMAC المكوّن من 64 محرفًا أو بادئة
SHA-256 القديمة المكوّنة من 32 محرفًا.

**إلغاء الاشتراك:** عيّن `OMNIROUTE_DISABLE_CLI_TOKEN=true` (في البيئة أو `.env`) لتعطيل آلية رمز CLI
بالكامل؛ وعندئذٍ يتطلب كل وصول مفتاح API صريحًا. يُنصح بذلك على المضيفات متعددة المستخدمين،
لأن `machine-id` يُحدَّد لكل جهاز (وليس لكل مستخدم)، وقد يتمكن مستخدم آخر
على المضيف نفسه من حساب الرمز ذاته.

## ملفات

| ملف                                       | غاية                                        |
| ----------------------------------------- | ------------------------------------------- |
| `src/lib/machineToken.ts`                 | اشتقاق الرمز المميز (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | مرآة جانبية CLI من نفس الاشتقاق             |
| `<DATA_DIR>/cli-token-salt.json`          | الملح العشوائي المستمر لكل تثبيت            |
| `<DATA_DIR>/server/.ports/`               | معرف الهوية ومنافذ الخوادم قيد التشغيل      |
| `src/lib/runtime/serverPortsFile.ts`      | يكتب الملفات في `server/.ports/`            |
| `src/server/authz/headers.ts`             | ثابت `CLI_TOKEN_HEADER`                     |
| `src/server/authz/policies/management.ts` | التحقق من جانب الخادم                       |
| `src/server/authz/routeGuard.ts`          | فحص مضيف الاسترجاع (`isLoopbackHost`)       |

## انظر أيضًا

- `docs/security/ROUTE_GUARD_TIERS.md` — مستويات حماية المسارات
- `docs/architecture/AUTHZ_GUIDE.md` — مسار التفويض الكامل
