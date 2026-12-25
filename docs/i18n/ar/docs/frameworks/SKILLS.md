# Skills Framework (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **مصدر الحقيقة:** `src/lib/skills/` و `src/app/api/skills/`

يكشف OmniRoute عن إطار مهارات قابل للتوسيع يسمح لنماذج اللغة (والمشغلين) بتكوين قدرات قابلة لإعادة الاستخدام — بدءًا من قراءات نظام الملفات وطلبات HTTP وحتى تنفيذ التعليمات البرمجية في وضع الحماية ومهارات السوق المنسقة.

المهارة هي وحدة عمل محددة الإصدار ومحددة بالمخطط. يمكن لـ OmniRoute إدخال المهارات كتعريفات أداة في الطلبات الصادرة، واعتراض استدعاءات الأداة القادمة من النموذج، وتشغيل معالج المطابقة، وفي الطلبات غير المتدفقة مع تشغيل حلقة الأداة المملوكة للخادم، تغذية النتيجة مرة أخرى إلى النموذج حتى تتمكن المحادثة من الاستمرار (راجع [البث وحلقة الأدوات المملوكة للخادم](#streaming-and-the-server-owned-tool-loop) ). لا يرى النموذج أبدًا تنفيذ — إلا في واجهة الأداة.

---

## مهارات الوكيل مقابل مهارات أومني

لدى OmniRoute نظامين متميزين ولكن متكاملين للمهارات:

| البعد           | **المهارات الشاملة** (هذا المستند)                                 | **مهارات الوكيل**                                                                     |
| :-------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| غاية            | حقن أداة LLM ، تنفيذ وضع الحماية +                                 | كتالوج SKILL.md للوكلاء الخارجيين لاكتشافه واستهلاكه                                  |
| مصدر الحقيقة    | سوق `src/lib/skills/` +                                            | `src/lib/agentSkills/` + `skills/`                                                    |
| وضع وقت التشغيل | يتم إدراجه في الطلبات الصادرة، ويتم تنفيذه في أحداث استدعاء الأداة | كتالوج تخفيض السعر الثابت نقاط نهاية اكتشاف + REST/MCP/A2A                            |
| من يستخدمه      | OmniRoute نفسها (توجيه التحرير والسرد، مكالمات LLM الواردة)        | الوكلاء الخارجيون، عملاء MCP ، منسقو A2A                                              |
| عدد             | متغير (يعتمد على السوق)                                            | 45 إدخالات في الكتالوج (23 API + 21 CLI + 1 config)                                   |
| شكل             | `SkillDefinition` مع معالج مخطط الأداة +                           | `SKILL.md` Frontmatter + Markdown Body                                                |
| اكتشاف          | أدوات `/api/skills/*` REST + `omniroute_skills_*` MCP              | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**المهارات الشاملة** هل محرك التنفيذ — هو الذي يحدد ما يمكن أن يفعله OmniRoute عندما يستدعي LLM أداة.

**مهارات الوكيل** هي كتالوج الوثائق — الذي يشرحونه للوكلاء الخارجيين _كيفية الاستخدام_ OmniRoute's REST API و CLI، مع ملفات SKILL.md المنظمة التي يمكن إدخالها مباشرة في مطالبات الوكيل.

للحصول على كتالوج مهارات الوكيل والمولد وأدوات MCP ومهارة A2A ، راجع [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## المفاهيم

### مصادر المهارة

تتواجد ثلاثة مصادر للمهارات في نفس السجل:

1. **المهارات المضمنة** (`src/lib/skills/builtins.ts`) — يتم شحنها مع OmniRoute. تغطية الحالات الشائعة:
   - `file_read` و `file_write` — لمساحة عمل Sandbox لكل مفتاح API ضمن `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — الصادرة HTTP من خلال `safeOutboundFetch` مع `guard: "public-only"`
   - `web_search` — مزود البحث القابل للتوصيل مع التخزين المؤقت (`executeWebSearch`)
   - تنفيذ `eval_code` — Docker-sandboxed `node` أو `python`
   - أمر shell `execute_command` — Docker-sandboxed
2. **SkillsMP** (سوق OmniRoute ) تم جلب — من `https://skillsmp.com/api/v1/skills/search`. يتطلب `skillsmpApiKey` في الإعدادات.
3. **SkillsSH** (كتالوج مجتمع `skills.sh` ) تم جلب — من `https://skills.sh/api/search`. لا حاجة للمصادقة؛ تم سحب محتوى SKILL.md من GitHub الخام.

يتحكم "موفر نشط" واحد في الكتالوج الذي يتم تثبيت لوحة المعلومات منه (`src/lib/skills/providerSettings.ts`). تبديله تحت** إعدادات → الذاكرة والمهارات** . الافتراضي: `skillsmp`.

### هوية المهارة

يتم مفتاح المهارات بواسطة `name@version` في سجل الذاكرة (`src/lib/skills/registry.ts`). يجب أن يكون الإصدار سيمفر (`^\d+\.\d+\.\d+$`). يفهم `resolveVersion()` قيود `^` و `~` و `>` و `>=` و `<` و `<=` و `==` وقيود المطابقة التامة.

### وضع المهارة

تحتوي كل مهارة على وضع تشغيل يتحكم في وقت إدخالها:

| وضع    | سلوك                                                                                |
| ------ | ----------------------------------------------------------------------------------- |
| `on`   | يتم حقنه دائمًا كتعريف للأداة                                                       |
| `off`  | لم يتم حقنه أبدًا، ولا يمكن تنفيذه أبدًا                                            |
| `auto` | سجل ضد الطلب الوارد؛ يتم حقنه فقط إذا كانت النتيجة ≥ `AUTO_MIN_SCORE` (الافتراضي 3) |

`auto` هو الإعداد الافتراضي للمهارات المثبتة في السوق. يعني `enabled=true` و `mode="off"` معًا أن تبديل — `enabled` عبر العمود القديم "مسجل ولكنه غير نشط" يؤدي أيضًا إلى زيادة `mode` بحيث تظل مسارات التعليمات البرمجية الأقدم متسقة (`src/app/api/skills/[id]/route.ts`).

يتم حقن المهارات فقط في الطلبات التي يتم تشغيلها بواسطة OmniRoute بدون بث، لذا عادةً لا يحصل الطلب الذي يحتوي على `"stream": true` على أي طلب، مهما كان الوضع. راجع [البث وحلقة الأدوات المملوكة للخادم](#streaming-and-the-server-owned-tool-loop).

### الحالة (الإعدامات)

يتم تتبع عمليات تنفيذ المهارات في جدول `skill_executions` بالحالات التالية (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### ذاكرة التخزين المؤقت للتسجيل

`SkillRegistry` عبارة عن مفردة تحتوي على ذاكرة تخزين مؤقت TTL مدتها 60 ثانية (`registry.ts:14`). `loadFromDatabase()` غير فعال ويتخلص من المكالمات المتزامنة عبر `pendingLoad`. أي كتابة (`register`/`unregister`/`unregisterById`) تؤدي إلى إبطال ذاكرة التخزين المؤقت. ابحث عن الإصدارات عبر `getSkillVersions(name)` و `resolveVersion(name, constraint)`.

### الحقن المدرك للموفر

`injectSkills()` في `src/lib/skills/injection.ts` هي نقطة الدخول التي تحول المهارات المسجلة إلى تعريفات أداة خاصة بالموفر:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

يتم ترميز اسم الأداة كـ `name@version` حتى يتمكن المعالج من اختيار الإصدار الصحيح عندما يستدعيه النموذج مرة أخرى.

### تسجيل AUTO

عند `mode="auto"`، يتم تسجيل كل مهارة مرشحة وفقًا لسياق الطلب (`scoreAutoSkill()` في `injection.ts`):

| إشارة                                         | نقاط        |
| --------------------------------------------- | ----------- |
| يظهر اسم المهارة حرفيًا في السياق             | +6          |
| يطابق كل رمز مميز رمزًا مميزًا للسياق         | +2          |
| كل سلسلة فرعية من العلامات تتطابق مع السياق   | +3          |
| يتطابق كل رمز وصف مع السياق                   | +1          |
| سبب الخلفية يتطابق مع رمز الاسم               | + 2 لكل رمز |
| سبب الخلفية يتطابق مع علامة                   | + 2 لكل رمز |
| يتطابق تلميح الموفر في العلامات مع موفر الطلب | +2 / −2     |

يتم حقن أعلى مهارات `AUTO_MAX_SKILLS = 5` مع `score >= AUTO_MIN_SCORE = 3`. يتم قطع الروابط بواسطة `installCount` (تنازلي)، ثم الاسم الأبجدي (`injection.ts:225-235`).

### أداة اعتراض المكالمات

يتم استدعاء `handleToolCallExecution()` في `src/lib/skills/interception.ts` بواسطة معالج الدردشة بعد أن يقوم المنبع بإرجاع استجابة استدعاء الأداة:

1. يقرأ `extractToolCalls()` الأشكال الخاصة بالموفر (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. يتم حل الأسماء المستعارة للأداة المضمنة (مثل `omniroute_web_search` → `web_search`) أولاً. تعمل المعالجات المضمنة بشكل مضمن.
3. أي شيء آخر يمر عبر `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. يتم دمج النتائج مرة أخرى في الاستجابة: مصفوفة `tool_results` في إكمالات الدردشة، وعناصر `function_call_output` في الردود API، وكتل نصية مساعدة عادية في رسائل Anthropic ، لأن Anthropic يقبل كتل `tool_result` فقط في رسائل المستخدم. الاستثناء هو `omniroute_web_search`، الذي يصبح زوجًا `server_tool_use` + `web_search_tool_result`.

يمكن تعيين `customSkillExecutionEnabled` في سياق التنفيذ على `false` للسماح بالاعتراض المضمن فقط (المستخدم بواسطة مسارات الطلب التي تعطل المعالجات المحددة من قبل المستخدم بشكل صريح).

### البث وحلقة الأدوات المملوكة للخادم

يتم حقن المهارات وأدوات الذاكرة المدمجة فقط في الطلبات التي يقوم فيها OmniRoute بتشغيل غير متدفق (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). تقوم أداة اعتراض OmniRoute باستدعاءات الأداة فقط على المسار غير المتدفق، ويقوم عميل البث بتشغيل أدواته بنفسه، لذلك لا يحصل الطلب الذي يحتوي على `"stream": true` على أدوات محقونة ولا يتم تسليمه أبدًا أداة لم يعلن عنها. الاستثناء هو عميل API للاستجابات المتدفقة، أو عميل Claude الذي تم توجيهه إلى Cursor، والذي يعلن عن أداة `web_search` التي يستبدلها OmniRoute ببديلها الاحتياطي: يقوم OmniRoute بتشغيل الطلب غير المتدفق ويعيد تشغيل الإجابة النهائية كـ SSE (`open-sse/handlers/chatCore.ts`)، لذلك فهو يتبع القواعد غير المتدفقة أدناه. يمكن لوكيل البث الذي يحتاج إلى مهارات أو ذاكرة أن يستدعيها عبر MCP بدلاً من ذلك، باستخدام أدوات `omniroute_skills_*` (انظر [أدوات MCP](#mcp-tools) ) وأدوات `omniroute_memory_*`.

في طلب غير متدفق، ما يحدث بعد أن يستدعي النموذج مهارة محقونة يعتمد على علامة ميزة `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) )، والتي تكون معطلة افتراضيًا:

- **تم إيقاف العلم (افتراضي).** يقوم OmniRoute بتشغيل المهارة وإضافة النتيجة إلى الاستجابة، كما هو موضح في [أداة اعتراض المكالمة](#tool-call-interception) ، لكنه لا يستدعي النموذج مرة أخرى، لذلك لا يرى النموذج النتيجة أبدًا. في إكمالات الدردشة، تستمر الاستجابة في إنهاء استدعاء أداة النموذج (`finish_reason: "tool_calls"`) وتحمل الإخراج في `tool_results`. للمتابعة، يجب على العميل إرسال النتيجة مرة أخرى بنفسه.
- **وضع العلم على.** بالنسبة لاستكمالات الدردشة (`/v1/chat/completions`) ورسائل Anthropic (`/v1/messages`)، يرسل OmniRoute نتائج المهارة مرة أخرى إلى النموذج ويعيد الإجابة التالية للنموذج (`src/lib/skills/serverOwnedToolLoop.ts`). يقوم بإجراء 3 مكالمات متابعة على الأكثر (`MAX_FOLLOW_UPS`) ضمن ميزانية مدتها 120 ثانية (`LOOP_BUDGET_MS`). تتوقف الحلقة مبكرًا، وتحمل الاستجابة نتائج المهارة التي تم جمعها حتى الآن، عندما يستدعي النموذج أيضًا أداة أعلنها العميل، أو عندما يصل مخرج الأداة إلى الحد الأقصى لحجمه، أو عندما ينفد عدد المتابعة أو الميزانية الزمنية.

تعمل الحلقة فقط لهذين APIs. لا يتم تشغيله مطلقًا لطلبات البث أو للاستجابات API (`/v1/responses`)، مهما كان ما يقوله العلم (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). يتم تعقب تشغيله عند طلبات البث في [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## بيئة Docker المعزولة

تُشغَّل مسارات التعليمات البرمجية غير المضمّنة (`eval_code`، و`execute_command`) داخل Docker عبر `SandboxRunner` (`src/lib/skills/sandbox.ts`). وتُشغَّل كل حاوية باستخدام:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (عندما تكون readOnly=true)
```

القيم الافتراضية (`SandboxRunner.DEFAULT_CONFIG`):

| الحقل            | القيمة الافتراضية | ملاحظات                                                         |
| ---------------- | ----------------- | --------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)   | تُقسَّم على 1000 قبل تمريرها إلى `--cpus`                       |
| `memoryLimit`    | 256 MB            | حد صارم                                                         |
| `timeout`        | 30000 ms          | إيقاف ميسّر عبر `SIGTERM` + `docker kill`                       |
| `networkEnabled` | `false`           | تصبح `--network none`                                           |
| `readOnly`       | `true`            | نظام الملفات الجذري للقراءة فقط؛ `/tmp` و`/workspace` هما tmpfs |

تُتاح `SandboxRunner.kill(id)` و`killAll()` لإيقاف التشغيل؛ ويجري تتبّع الحاويات قيد التشغيل في `runningContainers: Map<string, ChildProcess>`.

### متغيرات بيئة صندوق العزل

تُضبط عبر `process.env` في `src/lib/skills/builtins.ts`:

| متغير البيئة                      | القيمة الافتراضية | الغرض                                                                                          |
| --------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)  | الحد الأقصى لـ`file_read` و`file_write`                                                        |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | الحد الأقصى لمحتوى استجابة `http_request`                                                      |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | الحد الأقصى لـstdout/stderr المُعاد إلى المستدعي                                               |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | المهلة الافتراضية للأوامر المعزولة؛ بحد أقصى 60 s                                              |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | بوابة رئيسية للاتصالات الصادرة. اضبطها على `1` أو `true` للسماح بالتفعيل الاختياري لكل استدعاء |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (انظر أدناه)      | قائمة مسموح بها من صور Docker مفصولة بفواصل                                                    |

الصور المسموح بها افتراضيًا: `alpine:3.20`، و`node:22-alpine`، و`python:3.12-alpine`. تُدمج أي إضافات عبر `SKILLS_ALLOWED_SANDBOX_IMAGES` مع القيم الافتراضية؛ وترفض `normalizeImage()` الصور غير المعروفة.

> ملاحظة: لا يوجد متغير بيئة منفصل باسم `SKILLS_EXECUTION_TIMEOUT_MS`. مهلة معالج التنفيذ غير المعزول مضبوطة بشكل ثابت على 30 s في `SkillExecutor` (`executor.ts:13`)، ولكن يمكن تجاوزها في وقت التشغيل عبر `skillExecutor.setTimeout(ms)`.

### عزل مساحة العمل

تحلّ `file_read` و`file_write` كل مسار نسبةً إلى مساحة عمل مخصّصة لكل مفتاح API في `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. ويُرفض اجتياز المسارات (`..`) والمقاطع المحظورة (`.env`، و`.git`، و`.ssh`، و`.omniroute`، و`.codex`، و`secrets`) قبل أي عمليات إدخال/إخراج على القرص.

### تحصين HTTP

`http_request` (`builtins.ts:257`):

- قائمة الطرق المسموح بها: `GET, HEAD, POST, PUT, PATCH, DELETE`
- ترويسات الاتصالات الصادرة المحظورة: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- عمليات إعادة التوجيه معطّلة (`allowRedirect: false`)
- تُوجَّه عبر `safeOutboundFetch` باستخدام `guard: "public-only"` (تُحظر نطاقات الشبكات الخاصة/الاسترجاعية)
- تُقتطع الاستجابة عند `SKILLS_MAX_HTTP_RESPONSE_BYTES`؛ ويرى العميل `truncated: true`

---

## التخزين

يوجد المخطط في عمليتي ترحيل:

- `src/lib/db/migrations/016_create_skills.sql` — جدولا `skills` و`skill_executions` الأساسيان، مع فهارس على `(api_key_id, name)` و`(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — يضيف `mode` و`source_provider` و`tags` (JSON) و`install_count` إلى `skills`.

تُفرض قيود على `skill_executions.status` على مستوى قاعدة البيانات: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

جميع نقاط النهاية تعيش تحت `src/app/api/skills/`. تتطلب نقاط نهاية الإدارة (`/api/skills`، `/api/skills/[id]`، `/api/skills/install`).** مصادقة الإدارة** عبر `requireManagementAuth()`. تستخدم تدفقات marketplace/install مفتاح `isAuthenticated()` الأخف (الجلسة أو مفتاح API ).

| نقطة النهاية | طريقة | غاية |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | قائمة المهارات المسجلة. يدعم `?q=`، `?mode=on                        | off | auto`، `?source=skillsmp | skillssh | local`، ترقيم الصفحات |
| `/api/skills/[id]` | PUT | تحديث `enabled` أو `mode` |
| `/api/skills/[id]` | DELETE | إلغاء التسجيل عن طريق الهوية |
| `/api/skills/install` | POST | تثبيت مهارة مخصصة (رمز المعالج + المخطط) |
| `/api/skills/marketplace` | GET | ابحث في كتالوج SkillsMP (يُرجع الإعدادات الافتراضية الشائعة عندما يكون `q` فارغًا) |
| `/api/skills/marketplace/install` | POST | تثبيت مهارة SkillsMP (تتطلب موفرًا نشطًا = `skillsmp`) |
| `/api/skills/skillssh` | GET | ابحث في كتالوج skills.sh (`?q=&limit=`، بحد أقصى 100) |
| `/api/skills/skillssh/install` | POST | تثبيت مهارة skills.sh (تتطلب موفرًا نشطًا = `skillssh`) |
| `/api/skills/executions` | GET | سجل التنفيذ المرقّم (`?apiKeyId=`) |
| `/api/skills/executions` | POST | تنفيذ مهارة مسجلة مخصصة |

تقوم نقطة النهاية `POST /api/skills/executions` بإرجاع HTTP `503` مع `{ error: "Skills execution is disabled..." }` عند `settings.skillsEnabled === false` (`executor.ts:42-45`). يمكن للمشغلين قلب المفتاح الرئيسي من** إعدادات → AI** .

### مثال: تثبيت مهارة مخصصة

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

سلسلة `handlerCode` هي أ** البحث عن اسم المعالج** — رمز غير قابل للتنفيذ. يقوم المنفذ بتعيينه عبر `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). تقوم عمليات تثبيت Marketplace بتخزين نص `SKILL.md` في هذا الحقل بدلاً من ذلك: عندما يستدعي النموذج مثل هذه الأداة، يقوم OmniRoute بإرجاع هذا النص كنتيجة للأداة، بما يصل إلى 32000 حرف مع إشعار عند اقتطاعه. لا يتم تقييم المصدر العشوائي الذي يقدمه المستخدم، ولا يتم تنفيذ أي تعليمات برمجية من السوق.

---

## أدوات MCP

تغلّف أربع أدوات MCP واجهة المهارات (`open-sse/mcp-server/tools/skillTools.ts`). ويتم تسجيلها تلقائيًا عند تشغيل خادم MCP.

| الأداة                        | الوصف                                                                |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | سرد المهارات، مع عوامل تصفية اختيارية: `apiKeyId` و`name` و`enabled` |
| `omniroute_skills_enable`     | تمكين/تعطيل مهارة باستخدام `skillId`                                 |
| `omniroute_skills_execute`    | تنفيذ مهارة باستخدام حمولة إدخال                                     |
| `omniroute_skills_executions` | سجلّ التنفيذات الأخيرة (الافتراضي 50، والحد الأقصى 100)              |

راجع [MCP-SERVER.md](./MCP-SERVER.md) لإعداد النقل وتعيينات النطاقات.

---

## إضافة مهارة مدمجة جديدة

1. **تحديد المعالج** في `src/lib/skills/builtins.ts`. التوقيع : `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **مسار رمز وضع الحماية؟** اتصل `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. استخدم `normalizeImage()` مقابل القائمة المسموح بها.
3. **مسار نظام الملفات؟** قم دائمًا بالمرور عبر `resolveWorkspacePath(input, context)` قبل لمس القرص.
4. **مكالمة شبكة؟** استخدم `safeOutboundFetch` مع `guard: "public-only"`; تطهير الرؤوس عبر `sanitizeHeaders()`.
5. **يسجل** عن طريق إضافة الإدخال إلى `builtinSkills`.
6. **الأسماء المستعارة للأداة المضمنة في السلك** (اختياري) في `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) إذا كان النموذج الأولي يصدر اسمًا مختلفًا.
7. **الاختبارات** في `src/lib/skills/__tests__/` (Vitest).

---

## إضافة مهارة مخصصة (غير مضمّنة)

1. سجّل المعالج عند بدء العملية:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. أدرج المهارة عبر `POST /api/skills/install` (يجب أن يتطابق الحقل `handlerCode` مع اسم المعالج المسجّل).
3. بدّل `mode` إلى `on` أو `auto` عبر `PUT /api/skills/[id]`.

---

## نصائح تشغيلية

- **المفتاح الرئيسي:** تمنع `settings.skillsEnabled = false` جميع عمليات التنفيذ وتُرجع HTTP `503` على `/api/skills/executions`. ويستمر السجل في التحميل.
- **تقييد الاتصالات الصادرة:** أبقِ `SKILLS_SANDBOX_NETWORK_ENABLED` غير معيّن (الإعداد الافتراضي) لعزل بيئة الاختبار تمامًا عن الشبكة. ويظل `networkEnabled: true` لكل استدعاء متطلبًا لتمكين البوابة الرئيسية.
- **السماح بصور محددة:** عيّن `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` لتوسيع قائمة السماح.
- **تدقيق التنفيذات:** يستعلم كل من `/dashboard/skills/executions` و`omniroute_skills_executions` من `skill_executions`. تتضمن عمليات التشغيل الناجحة `durationMs`، بينما تتضمن حالات الفشل `errorMessage`.
- **إبطال ذاكرة التخزين المؤقت:** استدعِ `skillRegistry.invalidateCache()` بعد تعديلات قاعدة البيانات اليدوية؛ وإلا فانتظر 60 ثانية.
- **مساحة العمل المجهولة:** عندما يكون `apiKeyId` فارغًا، تُجزّأ جميع الاستدعاءات إلى مساحة العمل `"anonymous"` نفسها — ويجب على الشيفرة التي تراعي المشاركة أن تمرر دائمًا مفتاحًا حقيقيًا.

---

## دورة حياة التنفيذ (الإصدار 3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) هو أ** مفرد** التي تدير كل استدعاء المهارات. يعد فهم دورة حياتها أمرًا بالغ الأهمية لتصحيح المهلات وإعادة المحاولة وحالة التنفيذ.

### دورة الحياة المكونة من 5 مراحل

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### التكوين الافتراضي

| جلسة      | تقصير              | قابل للتكوين عبر               |
| --------- | ------------------ | ------------------------------ |
| `timeout` | `30000` (30 ثانية) | `skillExecutor.setTimeout(ms)` |

> **مهم** : المنفذ عبارة عن — مفرد يستدعي `setTimeout()` ويؤثر على جميع الدعوات اللاحقة على مستوى العالم. المهلات لكل مهارة غير مدعومة حاليًا؛ إذا كنت بحاجة إلى فترات زمنية مختلفة لكل مهارة، فأرسل عمليات منفصلة أو افصل المنفذ.

### قيم الحالة

من `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **ملحوظة** : تم تعريف حالة `TIMEOUT` في التعداد ولكنها كذلك** لم يكتب في الواقع إلى DB** بواسطة المنفذ الحالي، تظهر مهلات — كـ `ERROR` مع الرسالة `"Skill execution timed out"`. تعداد الحالة محجوز للاستخدام المستقبلي.

### فحص عمليات الإعدام

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### إعادة محاولة السلوك

المنفذ لا يعيد المحاولة. تقوم طريقة `execute()` بمحاولة واحدة. لا يزال `maxRetries` حقلًا لتكوين المهارة (`SkillConfigSchema` في `src/lib/skills/schemas.ts`، الافتراضي `3`)، لكن المنفذ لا يقرأه.

في الوقت الحالي، يجب تنفيذ عمليات إعادة المحاولة داخل معالج المهارات نفسه. يتم تسجيل المهارات المضمنة ضد المنفذ (على سبيل المثال `registerBuiltinSkills(executor)`)؛ يمكن لأي معالج تقوم بتسجيله أن يلف حلقة إعادة المحاولة الخاصة به:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## ‏SkillMode بالتفصيل

يتحكم تعداد `SkillMode` ‏(`src/lib/skills/types.ts`) في **متى وكيف** يتم استدعاء المهارات:

```ts
enum SkillMode {
  AUTO = "auto", // يقرر LLM متى يستدعي المهارة
  MANUAL = "manual", // لا تُستدعى إلا بطلب صريح من المستخدم
  HYBRID = "hybrid", // تقييم AUTO مع إمكانية التجاوز اليدوي
}
```

> **ملاحظة**: تعرّف قاعدة الشيفرة `SkillMode` ‏(AUTO/MANUAL/HYBRID)، بينما يستخدم الحقل `Skill.mode` بنية مختلفة (`"on" | "off" | "auto"`). كلاهما مرتبط بالآخر، لكنهما غير متطابقين — يُستخدم `SkillMode` لسياسة المنفّذ، بينما يُستخدم `Skill.mode` لتمكين كل مهارة على حدة.

### متى يُستخدم كل وضع

| الوضع    | سلوك LLM                                                                         | حالة الاستخدام                                           |
| -------- | -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `AUTO`   | يمكن لـ LLM استدعاء المهارة عندما يراها ضرورية                                   | المهارات ذات الأغراض العامة (قراءة الملفات، وطلبات HTTP) |
| `MANUAL` | لا يمكن لـ LLM استدعاء المهارة؛ ولا يستدعيها سوى طلب API صريح إلى `executeSkill` | العمليات الحساسة (الكتابة في قواعد البيانات، والمدفوعات) |
| `HYBRID` | يمكن لـ LLM اقتراح المهارة؛ ويجب على المستخدم التأكيد                            | المهارات التي لها آثار جانبية لكنها ليست خطرة            |

### تقييم AUTO

عندما يكون وضع `AUTO` نشطًا، تُقيَّم كل مهارة مرشحة مقارنةً بسياق الطلب
بواسطة `scoreAutoSkill()` في `src/lib/skills/injection.ts` — باستخدام نظام نقاط
صحيحة تراكمي (مطابقة اسم المهارة، وتداخل رموز الاسم/الوسوم/الوصف،
وتلميحات أسباب الخلفية، ومكافأة/عقوبة تلميحات المزوّد). تُحقن أعلى
`AUTO_MAX_SKILLS = 5` مهارات ذات `score >= AUTO_MIN_SCORE = 3` كأدوات
قابلة للاستدعاء، وتُحسم حالات التعادل بواسطة `installCount` ثم الاسم. راجع جدول النقاط الكامل
في [**إنشاء مخطط الأدوات ← تقييم AUTO**](#auto-scoring) في موضع سابق من هذا
المستند؛ لا توجد عتبة عشرية بأسلوب `0.6` ولا يوجد تقييم في `registry.ts`.

---

## كتالوج المهارات المدمج

تأتي OmniRoute مع مجموعة منسقة من المهارات المضمنة (`src/lib/skills/builtins.ts`). الأكثر شيوعا:

### فئات أخرى مدمجة

| فئة       | مهارات                                      | وضع    |
| --------- | ------------------------------------------- | ------ |
| ملف I/O   | `file_read`, `file_write`                   | AUTO   |
| HTTP      | `http_request`                              | AUTO   |
| يبحث      | `web_search`                                | AUTO   |
| كود إكسيك | `eval_code` (وضع الحماية JavaScript/Python) | HYBRID |
| نظام      | `execute_command` (تنفيذ وضع الحماية CLI )  | MANUAL |

### إضافة مهارة مخصصة

راجع [البرنامج المساعد SDK وتكامل المهارات](./PLUGIN_SDK.md) لمعرفة كيفية إضافة مهارة مخصصة عبر نظام البرنامج المساعد.

---

## انظر أيضًا

- [MCP-SERVER.md](./MCP-SERVER.md) — تسجيل أدوات MCP ووسائل النقل
- [A2A-SERVER.md](./A2A-SERVER.md) — دورة حياة مهام A2A وتوجيه المهارات
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — مقدمة موجّهة للمستخدم
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — مسار معالجة الطلبات وخريطة المكوّنات
- المصدر: `src/lib/skills/`، `src/app/api/skills/`، `open-sse/mcp-server/tools/skillTools.ts`
- الاختبارات: `src/lib/skills/__tests__/integration.test.ts`
