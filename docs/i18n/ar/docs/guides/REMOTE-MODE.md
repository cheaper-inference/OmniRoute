# Remote Mode (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

قم بتشغيل `omniroute` CLI على الكمبيوتر المحمول الخاص بك بينما يعمل OmniRoute نفسه في مكان آخر ( VPS، خادم منزلي، جهاز آخر على Tailnet الخاص بك). تقوم بتسجيل الدخول مرة واحدة باستخدام `omniroute connect`، ومن ثم فصاعدًا تستهدف أوامر CLI ذلك الخادم البعيد — نفس الأوامر، نفس الإخراج، يتم تنفيذها للتو على جهاز التحكم عن بعد. يمكن لعدد قليل منها العمل فقط على الجهاز الذي تعمل عليه: راجع [الأوامر التي تبقى على جهازك](#commands-that-stay-on-your-machine).

لا توجد أداة ثانية لتثبيتها: الوضع البعيد هو `omniroute` CLI plus ranged العادي** رموز الوصول** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## آلية العمل

```
حاسوبك المحمول                           OmniRoute البعيد (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ واجهة omniroute    │  POST /api/cli/connect  (كلمة المرور ← رمز)       │
│  السياق: vps       │ ───────────────►  │ يُصدر رمز وصول محدد النطاق    │
│  baseUrl، الرمز    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ كل مسارات الإدارة، مع التحقق  │
│ يكتب الإعدادات     │ ◄───────────────  │ من نطاق الرمز لكل مسار        │
│ محليًا             │                   └───────────────────────────────┘
└────────────────────┘
```

- تخزّن **السياقات** خادمًا واحدًا لكل منها (`~/.omniroute/config.json`، `chmod 600`).
  يبدّل `omniroute contexts use <name>` الخادم النشط؛ ويكون `default` محليًا.
- تخوّل **رموز الوصول** (`oma_live_…`) تنفيذ أوامر الإدارة. وهي
  تختلف عن مفاتيح API الخاصة بالاستدلال (`sk-…`، المستخدمة مع `/v1/chat/completions`).
- لا يُخزّن على الخادم سوى تجزئة SHA-256 للرمز. ويُعرض النص الصريح
  **مرة واحدة فقط** عند الإنشاء.

---

## الاتصال

### باستخدام كلمة مرور الإدارة (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

تدفق كلمة المرور النعناع** مسؤل** الرمز المميز بشكل افتراضي (أنت تحمل كلمة المرور، بحيث يكون لديك بالفعل التحكم الكامل). Downscope مع `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

الخيارات: `--port <p>` (عندما لا يكون لدى المضيف أي شيء)، `--name <ctx>` (اسم السياق)، `--scope read|write|admin`. يتم تكريم URL الكامل كما هو: `omniroute connect https://omni.example.com`.

عندما يتم تمكين المصادقة الثنائية للوحة المعلومات (إعدادات → Security)، يتم رفض كلمة المرور وحدها: ثم يطلب CLI الرمز من تطبيق المصادقة (أو رمز الاسترداد). قم بتمريرها مقدمًا باستخدام `--totp <code>` للاستخدام غير التفاعلي.

يتبع تدفق كلمة المرور سياسة تسجيل الدخول الخاصة بلوحة المعلومات. عندما يكون OIDC هو مسار تسجيل الدخول الوحيد، أو عندما يكون تسجيل الدخول باستخدام مفتاح المرور فقط قيد التشغيل، يتم رفض `omniroute connect` باستخدام `403` بنفس طريقة تسجيل الدخول بكلمة مرور لوحة المعلومات؛ وفي وضع مفتاح المرور فقط، يظل يعمل من المضيف نفسه. استخدم رمزًا مميزًا تم إنشاؤه مسبقًا بدلاً من ذلك (القسم التالي).

### مع رمز مميز تم إنشاؤه مسبقًا

أنشئ رمزًا مميزًا محدد النطاق في لوحة المعلومات (أو باستخدام `omniroute tokens create`) والصقه — دون الحاجة إلى كلمة مرور:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

يقوم CLI بالتحقق من صحته عبر `GET /api/cli/whoami` ويحفظه كسياق نشط.

---

## النطاقات

ثلاثة مستويات هرمية (`admin ⊃ write ⊃ read`):

| نِطَاق    | يمكن أن تفعل                                                                  |
| ------- | ----------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`     |
| `write` | يقرأ**+** configure/apply — `setup-codex`، `config set`، المجموعات            |
| `admin` | يكتب**+** إدارة — `tokens` CRUD وإضافة مقدمي الخدمات والخدمات والسياسة وoauth |

يستنتج الخادم النطاق الذي يتطلبه كل مسار من التابع HTTP (قراءة `GET` →، كتابة الطفرات →) بالإضافة إلى القائمة المسموح بها للمشرف للأسطح الحساسة (طفرات `/api/cli/tokens` و `/api/providers` و `/api/provider-nodes` و `/api/oauth` و `/api/services` و...). راجع [مصادقة الإدارة](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). الرمز المميز ذو النطاق غير الكافي يحصل على `403` برسالة واضحة.

> تبقى المسارات التي تؤدي إلى عمليات النشر (`/api/services/*`، `/api/mcp/*`، ...).** الاسترجاع فقط** — لا يمكن للرمز البعيد الوصول إليهم أبدًا، بغض النظر عن النطاق.

---

## الأوامر التي تبقى على جهازك

تعمل هذه الأوامر على قاعدة البيانات أو الملفات أو عمليات الجهاز الذي تعمل عليه:

| يأمر                                                                                                                                                               | بالنسبة للخادم البعيد، استخدم                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` يصل إليه للحصول على عقدة متوافقة) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                       |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                          |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                         |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                              |
| `status`                                                                                                                                                           | `health`                                                                 |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | نفس الأمر، على هذا الجهاز                                                |

عندما تقوم بتسمية خادم بعيد بـ `--context` أو `--base-url`، فإنه يتوقف ولا يغير شيئًا ويطبع الأمر الذي سيتم استخدامه بدلاً من ذلك. عندما يأتي فقط من السياق النشط أو من البيئة، `keys add` و `keys list` و `keys remove` و `providers rotate` تتوقف أيضًا؛ يتصرف الآخرون على جهازك ويقولون ذلك.

تنتقل أوامر `keys add` و `keys list` و `keys remove` و `providers rotate` وأوامر `combo` إلى قاعدة بيانات جهازك فقط عندما يكون الهدف هو الخادم الخاص بجهازك ويكون هذا الخادم متوقفًا عن التشغيل. تقوم أوامر `keys` الثلاثة بذلك أيضًا عندما لا يكون لدى هذا الخادم المسار الذي يحتاجه. الخادم الخاص بجهازك يعني عنوان استرجاع على `PORT` (الافتراضي `20128`) أو `DASHBOARD_PORT` أو `API_PORT`. قد يكون أي منفذ استرجاع آخر بمثابة نفق لخادم بعيد، لذلك يتم اعتباره واحدًا. لا يمكن التمييز بين النفق الموجود على أحد منافذ جهازك: أغلقه قبل تشغيل هذه الأوامر.

إذا قمت بتغيير `PORT` بعد حفظ السياق، فسيحتفظ سياق `default` بالمنفذ القديم ويعتبر بمثابة خادم بعيد أيضًا. احفظ سياقًا بالمنفذ الجديد وقم بالتبديل إليه:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## توصيل Antigravity في تثبيت بعيد

يستخدم Antigravity شاشة موافقة firstparty/nativeapp من Google. لا تُصدر Google
رمز التفويض إلا عندما تكون **إعادة توجيه loopback**
(`http://127.0.0.1:<port>/callback`) **قابلة للوصول من المتصفح الذي
يوافق على تسجيل الدخول**. في تثبيت بعيد على VPS، يكون عنوان loopback هذا موجودًا على
الخادم، لا على جهازك، ولذلك **تظل شاشة الموافقة معلّقة إلى الأبد ولا
تُصدر أي رمز** — وبالتالي لا يتوفر أي شيء للصقه عبر خيار الرجوع المعتاد «لصق عنوان URL الخاص بردّ الاتصال».
(هذا قيد من جانب Google: يحدث التعليق نفسه في أي وكيل
يستخدم عميل سطح المكتب المضمّن في Antigravity، وليس في OmniRoute وحده.)

تكتشف لوحة المعلومات ذلك قبل أن تعلق: عند فتح **Providers → Antigravity →
Connect** من عنوان غير localhost، يُستبدل إشعار «نسخ عنوان URL الخاص بردّ الاتصال»
العام بالحلّين أدناه، مع ملء المضيف والمنفذ الخاصين بك مسبقًا في كل منهما.
(يُحتسب عنوان LAN أيضًا — إذ لا يُعد `192.168.x.x` عنوان localhost فيما يتعلق
بردّ الاتصال هذا.)

توجد طريقتان مدعومتان لتوصيل Antigravity إلى OmniRoute بعيد.

### الخيار A — مساعد تسجيل الدخول المحلي (موصى به)

شغّل OAuth على **جهاز الكمبيوتر الخاص بك**، حيث يمكن الوصول إلى `127.0.0.1`. يتصل المساعد
مباشرةً بـ Google، ولذلك تكتمل الموافقة في المكان الذي يتعذر فيه على نسخة لوحة المعلومات
إكمالها.

**إذا كنت متصلًا بالفعل** (`omniroute connect <host>`)، فلا يوجد شيء
لنسخه — إذ يرسل المساعد بيانات الاعتماد إلى ذلك التثبيت نيابةً عنك:

```bash
# على جهازك المحلي (يتطلب Node.js + متصفحًا):
omniroute connect 192.168.0.15        # مرة واحدة — يُصدر رمز سياق بنطاق صلاحيات المسؤول
npx omniroute login antigravity
#   ↳ يفتح شاشة موافقة Google، ويلتقط ردّ الاتصال على منفذ loopback محلي،
#     ويبادله، ثم يرسل بيانات الاعتماد عبر POST إلى السياق النشط:
#
#   تم توصيل Antigravity على http://192.168.0.15:20128 (الاتصال abc123).
#   لا شيء للصقه — يمكنك إغلاق هذه الوحدة الطرفية.
```

يحدث الإرسال تلقائيًا كلما كان السياق النشط يشير إلى جهاز آخر.
يمكنك فرضه في أي من الاتجاهين باستخدام `--push` / `--no-push`، أو استهداف سياق
محدد باستخدام `--context <name>`.

**إذا تعذر على جهازك الوصول إلى VPS** (بسبب جدار حماية، أو عدم توفر SSH، أو وجوده في بيئة معزولة)، فسيظل
المساعد يعمل — فهو لا _يحتاج_ إلا إلى Google. استخدم `--no-push`، أو اترك
الإرسال يفشل فحسب: إذ سيعود إلى طباعة الكتلة بدلًا من التخلص من
تفويض أكملته بالفعل.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

بعد ذلك، في لوحة المعلومات **البعيدة**: **Providers → Antigravity → Connect**، والصق
كتلة `omniroute-cred-v1.…` في حقل **الخطوة 2** (يقبل إما
عنوان URL لردّ الاتصال أو كتلة بيانات اعتماد). يفك OmniRoute ترميزها، ويشغّل عملية تهيئة Cloud Code
على جانب الخادم، ويحفظ الاتصال.

> تحتوي الكتلة على رمز تحديث — تعامل معها ككلمة مرور. في مسار الإرسال،
> تُرسل مرة واحدة عبر اتصال السياق الموثّق؛ وفي مسار اللصق، عبر
> اتصال لوحة المعلومات. وفي كلتا الحالتين تُخزّن مشفّرة أثناء السكون، ولا تؤدي
> عملية الإرسال الناجحة مطلقًا إلى طباعتها في وحدتك الطرفية.

الخيارات: `--no-browser` (طباعة عنوان URL بدلًا من فتحه تلقائيًا)، و`--port <n>`
(تثبيت منفذ loopback)، و`--timeout <ms>`، و`--push` / `--no-push` (تجاوز
التسليم التلقائي)، و`--context <name>` (استهداف سياق محدد).

### الخيار B — نفق إعادة توجيه محلي عبر SSH

إذا كان لديك وصول إلى VPS عبر SSH، فأعِد توجيه منفذ لوحة المعلومات بحيث يعود
ردّ اتصال loopback إلى الخادم عبر النفق:

```bash
# على جهازك المحلي:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# ثم افتح http://localhost:20128 في متصفحك المحلي، ووصّل Antigravity
# بالطريقة المعتادة — إذ تصل الآن إعادة التوجيه 127.0.0.1:20128/callback إلى VPS عبر SSH.
```

لأنك تصل إلى لوحة المعلومات عبر `localhost:20128`، تكتمل موافقة Google
ويُسلَّم ردّ الاتصال إلى الخادم عبر النفق نفسه —
ولا حاجة إلى كتلة. أبقِ النفق مفتوحًا حتى يظهر الاتصال على أنه نشط.

على خلاف مزوّدي loopback الثابت أدناه، **تكفي عملية إعادة توجيه واحدة** هنا:
إذ يستخدم ردّ اتصال Antigravity منفذ لوحة المعلومات نفسه، ولذلك لا يوجد منفذ ثانٍ
خاص بالمزوّد يتعين تمريره عبر النفق.

> يتوفر بديل يعمل بالكامل دون واجهة رسومية (لا مساعد ولا نفق)، وهو إعداد بيانات اعتماد الويب
> **الخاصة بك** لـ Google OAuth مع عنوان URL أساسي عام؛ راجع متغيرات بيئة OAuth
> الخاصة بالمزوّد. لا يتطلب الخياران أعلاه أي إعداد إضافي في Google.

---

## توصيل Codex / Grok بالتثبيت عن بعد (موفري الاسترجاع الثابت)

Codex و xAI (`xai-oauth`) و Grok CLI (`grok-cli`) سجل أ** مُثَبَّت** الاسترجاع `redirect_uri` مع تطبيق OAuth المنبع الخاص بهم. لا يمكن لـ OmniRoute تغييره — يقوم الموفر دائمًا بإرسال المتصفح مرة أخرى إلى نفس العنوان المشفر:

| مزود        | تم إصلاح رد الاتصال الذي يعيد الموفر التوجيه إليه |
| ----------- | ------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`             |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                 |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                 |

`localhost` هناك يعني** الجهاز الذي يقوم بتشغيل المتصفح** ، بينما يستمع خادم رد الاتصال PKCE الخاص بـ OmniRoute إلى** الخادم** الاسترجاع. افتح لوحة المعلومات على عنوان LAN مثل `http://192.168.0.15:20128` ولن يلتقيا أبدًا: يتم تسليم رمز التفويض إلى `localhost:1455` الكمبيوتر المحمول الخاص بك، حيث لا يوجد شيء يستمع، ويفشل الموفر في تسجيل الدخول دون ظهور خطأ.

تكتشف لوحة المعلومات ذلك قبل فتح النافذة المنبثقة وتعرض أمر النفق بدلاً من ترك تسجيل الدخول يفشل بصمت (#8046).

### إصلاح — إلى الأمام** كلاهما** الموانئ

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

مطلوب عمليتي توجيه، ولا تزال عملية إعادة توجيه واحدة فقط فاشلة:

- **`20128`** (منفذ لوحة المعلومات) يجعل الأصل مضيفًا محليًا حقيقيًا، وهو ما يجعل OmniRoute يبدأ خادم رد الاتصال PKCE على الإطلاق — ولا يصل أصل LAN أبدًا إلى هذا الفرع.
- **`1455`** (منفذ رد الاتصال الثابت الخاص بالموفر) هو المكان الذي يتم إرسال المتصفح إليه مرة أخرى؛ يجب أن يمر عبر النفق إلى استرجاع الخادم.

قم بتبديل `1455` بـ `56121`/`56122` عند توصيل xAI أو Grok CLI، و `20128` بمنفذ لوحة المعلومات الفعلي. أبقِ النفق مفتوحًا حتى يظهر الاتصال نشطًا.

> **لا الوصول إلى SSH ؟** يقبل Codex و Grok CLI أيضًا الرمز المميز الملصق — the** لصق مفتاح API** /** استيراد auth.json** علامة التبويب في مربع حوار الاتصال. لا يحتوي هذا المسار على رد اتصال استرجاعي، لذا فهو يعمل من أي أصل. يقبل Codex بالإضافة إلى ذلك رمز الوصول المجرد أو blob لجلسة `~/.codex/auth.json`. يتم إدخال رمز الوصول الشخصي Codex غير الشفاف (`at-...`) في ملف** رمز الوصول** فاتورة غير مدفوعة. يتم فحص الحساب قبل حفظ الرمز المميز. يتمتع الرمز المميز بعمر محدود ويجب تدويره، حتى عندما لا يعرض المُصدر أي انتهاء صلاحية. لا يؤدي حذف الاتصال المحلي إلى إلغاء الرمز المميز للمنبع. قم بإلغائه في <https://chatgpt.com/admin/access-tokens>. يعد هذا توافقًا مع بيانات الاعتماد الرسمية للنشر الخاص الموثوق به، وليس مصادقة. تصف صفحة رمز الوصول المخصصة حاليًا مساحات عمل Business وEnterprise؛ لا تزال مستندات مصادقة Codex العامة تصف Enterprise.

---

## إدارة الرموز

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ يطبع السر مرة واحدة فقط، فانسخه الآن
omniroute tokens list                 # مُقنّعة: المعرّف والاسم والنطاق والبادئة والحالة والانتهاء
omniroute tokens revoke <id|prefix>   # إلغاء فوري
omniroute tokens scopes               # شرح النطاقات الثلاثة
```

تتطلب أوامر `tokens` بيانات اعتماد من نوع **admin**. ويمكنك أيضًا إدارة الرموز في
لوحة التحكم ضمن **Settings ← Access Tokens** (الإنشاء، والإلغاء، والنسخ مرة واحدة).

لا يمكن سكّ رمز بصلاحيات أعلى مما يملكه منشئه. ولا يُنشئ رمز `admin` إلا المشغّل: أي جلسة لوحة التحكم، أو CLI المحلية على الخادم نفسه، أو `omniroute connect` مع كلمة المرور. وتستطيع بيانات الاعتماد الآلية (رمز وصول `admin`، أو مفتاح API بنطاق `manage`/`admin`) سكّ رموز `write` و`read` فقط، فإذا طلبت `--scope admin` تُعيد `403`. وتعطيل تسجيل الدخول لا يفتح باب السكّ: فرمز الوصول بأي نطاق هو بيانات اعتماد تقبلها المسارات المصادَقة دائمًا، فيتلقى الاستدعاء المجهول الخطأ `401` مهما كان النطاق.

---

## تكوين CLI الترميز من الكتالوج البعيد

`omniroute configure` يقرأ** الخادم النشط** كتالوج النموذج المباشر ويكتب التكوين عليه** لك** آلة.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

يحتفظ المنتقي بنموذج IDs فقط (وليس URLs أو بيانات الاعتماد أبدًا) في ملف `model-preferences.json` المحلي، ويتم تحديد نطاقه حسب السياق وهدف CLI. يتم عرض المفضلة قبل التحديدات الأخيرة؛ استخدم `--unfavorite` لإزالة نموذج محدد من قائمة context/target تلك.

يشير ملف التعريف المكتوب إلى مفتاح الاستدلال بواسطة env var (`OMNIROUTE_API_KEY`) — ولا يتم كتابة السر على القرص مطلقًا. للتعرف على إعداد Codex الأساسي لمرة واحدة (كتلة `[model_providers.omniroute]` )، راجع [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### إطلاق CLI على جهاز التحكم عن بعد (لم يتم كتابة أي تكوين)

تحترم `omniroute run <target>` أيضًا السياق النشط: يتم إدخال قاعدة URL البعيدة وبيانات اعتماد السياق في العملية الناتجة فقط.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

الأهداف: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (مصدر واحد: `bin/cli/cli-manifest.mjs`). يعمل Qwen و Gemini مع منزل معزول مؤقت تتم إزالته عند الخروج، لذا لا يمس الإطلاق — أو يتسرب إلى — تكوين أداتك الشخصية.

### أوامر الإعداد لكل CLI

كل CLI مدعوم لديه أمر إعداد عن بعد (جميعها تحترم السياق النشط، أو `--remote <url> --api-key <key>`). تحتاج الأداة إلى مفتاح API، لأن رمز الوصول ليس مخصصًا للنماذج. الأوامر التي تحفظ مفتاحًا في إعدادات الأداة تأخذ أول أمر موجود: `--api-key`، مفتاح API المحفوظ في السياق، `OMNIROUTE_API_KEY`.

| CLI         | يأمر                       | ما يكتب                                                                                                                                                                       |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | ملفات تعريف `~/.codex/<name>.config.toml` (لكل نموذج)                                                                                                                         |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (لكل نموذج)                                                                                                                         |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — الموفر المتوافق مع `omniroute` openai مع كل طراز كتالوج (تشغيل `opencode -m omniroute/<model>`)                                          |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (وضع CLI ) يقوم + بطباعة إعدادات ملحق VS Code للصق (متوافق مع OpenAI، Base URL** بدون** `/v1`)                                     |
| كود الكيلو  | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS كود إعدادات `kilocode.*` — متوافق مع OpenAI، Base URL** مع** `/v1`                                                                 |
| يكمل        | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`، `apiBase`** مع** `/v1`، المفتاح عبر `${{ secrets.OMNIROUTE_API_KEY }}`                         |
| Cursor      | `omniroute setup-cursor`   | يطبع الخطوات داخل التطبيق (الإعدادات → النماذج → تجاوز OpenAI Base URL** مع** `/v1` + مفتاح + نموذج). تكوين Cursor هو لوحة دردشة SQLite — غير شفافة فقط                       |
| كود رو      | `omniroute setup-roo`      | يكتب استيراد Roo JSON (`~/.omniroute/roo-settings.json`) + يحدد `roo-cline.autoImportSettingsPath` + يطبع خطوات UI (متوافق مع OpenAI، Base URL** مع** `/v1`)                  |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat`، `base_url`** مع** `/v1`، المفتاح عبر `$OMNIROUTE_API_KEY`                                                                     |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`، `api_url`** مع** `/v1`، قراءة المفتاح بواسطة Zed من `$OMNIROUTE_API_KEY` (لم تتم كتابته مطلقًا) |
| أوزة        | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** بدون** `/v1` + `GOOSE_MODEL`) وصفة + env                                                             |
| مساعد       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** بدون** `/v1` + `model: openai/<id>`) وصفة + env (`aider --message --yes`)                                                            |
| كود Qwen    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` دخول + `OMNIROUTE_API_KEY` في `~/.qwen/.env`                                                                               |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode لديها أيضا أكثر ثراء** البرنامج المساعد** التكامل: يقوم `omniroute setup opencode` (الذي أصبح الآن مدركًا عن بعد عبر `--remote`) بتثبيت `@omniroute/opencode-plugin`. `setup-opencode` هو البديل خفيف الوزن والمتوافق مع openai. تتم الإشارة إلى مفتاح API عبر `{env:OMNIROUTE_API_KEY}` — ولم تتم كتابته مطلقًا على القرص.
>
> في OpenCode v2، استخدم `@omniroute/opencode-plugin-v2` بدلاً من ذلك: نفس الكتالوج، وعقد محمل مختلف. يقرأ المفتاح من مخزن بيانات الاعتماد الخاص بـ OpenCode عند اتصال التكامل، لذلك لا تحتاج البوابة البعيدة إلى مفتاح في `opencode.json` على الإطلاق.

---

## إدارة السياقات (التبديل بين الخوادم)

أ** سياق** هو خادم محفوظ (نطاق baseUrl + لبيانات الاعتماد + ). `omniroute connect` ينشئ واحدًا ويجعله نشطًا؛ ومنذ ذلك الحين فصاعدًا، استهدفته الأوامر. إدارة والتبديل بينهما باستخدام `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**تبديل الخوادم** تتبع أوامر — السياق النشط، باستثناء [تلك التي تبقى على جهازك](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**اختر خادم أمر واحد** دون التبديل. يقوم `--context` بتسمية الخادم المحفوظ، ويأخذ `--base-url` أي عنوان، ويكون `--api-key` هو مفتاح الإرسال. إنهم يعملون قبل وبعد الأمر:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- الترتيب هو: `--base-url`، `--context`، `OMNIROUTE_BASE_URL`، `OMNIROUTE_CONTEXT`، السياق النشط. أوامر `launch` و `launch-codex` و `fcc-claude` وأوامر `setup-*` لا تقرأ `OMNIROUTE_BASE_URL`. في الأمر الذي فاز به أيضًا `--port` و `--base-url` و `--context`.
- تنتقل بيانات اعتماد السياق فقط إلى خادم ذلك السياق.
- تعتبر القيمة الفارغة والسياق الذي لم يتم حفظه بمثابة أخطاء، ولا يتم إرسال أي طلب.
- الأمر الذي يرسل تغييرًا إلى خادم آخر، أو يطلب منك تأكيد التغيير، يقوم أولاً بطباعة العنوان على stderr: `Server: https://staging.example.com:20128`. `--quiet` يخفيه.
- تستخدم بعض الأوامر أحد هذه الأسماء لشيء آخر. بعد `nodes add`، `--base-url` هو عنوان العقدة؛ بعد `cost`، يعرض `--api-key` فقط المفتاح الذي يحمل هذا الاسم أو المعرف. قبل الأمر، كلاهما لا يزال يختار الخادم والمفتاح.

**أضف سياقًا يدويًا** (بدلاً من `connect`) أو فحص أو إعادة تسمية:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**إزالة السياق** — يطالب بالتأكيد؛ قم بتمرير `--yes` لتخطيه (مطلوب للنصوص البرمجية/الأصداف غير التفاعلية، والتي سترفض بأمان):

```bash
omniroute contexts remove stg --yes
```

> لا يمكن إزالة `default` (المضيف المحلي). تعود إزالة السياق النشط إلى `default`. نصيحة: تؤدي إزالة السياق إلى إسقاط** محلي** تقوم بيانات الاعتماد المحفوظة — بإلغاء الرمز المميز الموجود على الخادم باستخدام `omniroute tokens revoke <id>` لإيقاف الوصول فعليًا.

**تصدير / استيراد** السياقات (على سبيل المثال لنقلها بين الأجهزة). تحذف عمليات التصدير بيانات الاعتماد بشكل افتراضي، بما في ذلك بيانات الاعتماد المخزنة بواسطة الملف الاحتياطي. استخدم `--include-secrets` بشكل صريح عند الحاجة إلى نسخة احتياطية محمولة تحمل بيانات الاعتماد:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

يقوم `--include-secrets` بحل مراجع سلسلة المفاتيح قبل التصدير ويفشل إذا تعذر قراءة أي بيانات اعتماد مرجعية. `--no-secrets` دائما له الأسبقية. تتم كتابة ملفات التصدير ذريًا باستخدام الوضع `0600`. التعامل مع الصادرات الصريحة التي تحتوي على مواد سرية على أنها مواد سرية. في الأنظمة مقطوعة الرأس التي لا تحتوي على سلسلة مفاتيح OS قابلة للاستخدام، يعود CLI إلى `config.json` باستخدام الوضع `0600` ويطبع تحذيرًا لمرة واحدة؛ ويظل التصدير الافتراضي منقحًا في هذا الوضع.

---

## فحص سريع شامل

دورة حياة قابلة للنسخ واللصق للتحقق من إعداد بعيد من البداية — الاتصال، وإصدار
رمز مميز مقيّد النطاق، وتوجيه أمر، والعودة، ثم التفكيك. استبدل
`192.168.0.15` بمضيف خادمك/IP الخاص به (Tailscale أو LAN أو عنوان URL عام
يبدأ بـ `https://…`).

```bash
# 1. الاتصال (كلمة المرور ← رمز مميز بصلاحية admin، يُحفظ كسياق ويصبح نشطًا)
omniroute connect 192.168.0.15                 # أو: --key oma_live_xxxx  (من دون كلمة مرور)
omniroute contexts current                     # يعرض الخادم البعيد + النطاق

# 2. استخدامه — تُنفَّذ أوامر الإدارة الآن على الخادم البعيد
omniroute tokens create --name laptop --scope read   # إصدار رمز مميز ذي نطاق أضيق
omniroute tokens list                                 # قائمة مقنّعة من الخادم البعيد

# 3. التبديل ذهابًا وإيابًا
omniroute contexts use default                 # → محلي
omniroute contexts use 192-168-0-15            # → بعيد مجددًا (الاسم من `contexts list`)

# 4. التفكيك. ملاحظة: لا يحذف `contexts remove` سوى بيانات الاعتماد المحلية —
#    ولا يلغي الرمز المميز على الخادم. ألغِه على الخادم أولًا إذا كنت
#    تريد إنهاء الوصول فعليًا.
omniroute tokens revoke <id|prefix>            # ينهي الوصول على الخادم
omniroute contexts remove 192-168-0-15 --yes   # حذف السياق المحلي (حتى إن كان نشطًا ← يرجع إلى default)، من دون مطالبة
```

> يجعل `--yes` الأمر `contexts remove` غير تفاعلي (وهو مطلوب في البرامج النصية/CI؛ ومن دونه
> يرفض الصدَف غير التفاعلي العملية بأمان بدلًا من التعليق). تؤدي إزالة السياق
> **النشط** إلى الرجوع إلى `default` تلقائيًا.

---

## ملاحظات الأمان

- يُعرض النص الصريح للرمز المميز مرة واحدة؛ ولا يُحفَظ إلا تجزئة SHA-256 (كما هو الحال مع مفاتيح API).
- يعيد `omniroute connect` استخدام آلية قفل محاولات تسجيل الدخول بالقوة الغاشمة، بالإضافة إلى تسجيل أحداث التدقيق.
- يُفضَّل استخدام HTTPS أو Tailnet للنقل؛ ويكون المضيف المجرّد مضبوطًا افتراضيًا على `http://`
  لتسهيل الاستخدام ضمن LAN/Tailscale — مرّر عنوان URL كاملًا يبدأ بـ `https://…` لاستخدام TLS.
- ملف السياق المحلي المفضّل هو `~/.omniroute/config.json` (`chmod 600`)،
  ولا يحتوي إلا على `credentialRef`؛ أما الرمز المميز نفسه فيُخزَّن في سلسلة مفاتيح نظام التشغيل
  (`keytar`) ولا يُطبع مطلقًا في السجلات. تستخدم عمليات التثبيت دون واجهة رسومية التي لا تتوفر لها
  سلسلة مفاتيح أصلية عاملة ملف `0600` نفسه كخيار احتياطي صريح،
  وتُصدر تحذيرًا مرة واحدة. استخدم `omniroute contexts migrate --yes` بعد تثبيت
  واجهة خلفية لسلسلة المفاتيح.

---

## نقاط نهاية API (مرجع)

| الطريقة | المسار                | المصادقة                        | النطاق                   |
| ------- | --------------------- | ------------------------------- | ------------------------ |
| POST    | `/api/cli/connect`    | كلمة المرور؛ و2FA إذا كان مفعّلًا | — (عام، محمي بكلمة مرور) |
| GET     | `/api/cli/whoami`     | رمز وصول                        | قراءة                    |
| GET     | `/api/cli/tokens`     | رمز وصول                        | إدارة                    |
| POST    | `/api/cli/tokens`     | رمز وصول                        | إدارة                    |
| DELETE  | `/api/cli/tokens/:id` | رمز وصول                        | إدارة                    |

راجع [openapi.yaml](../openapi.yaml) للاطلاع على المخططات الكاملة.
