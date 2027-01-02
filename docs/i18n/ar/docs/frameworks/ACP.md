# ACP registry and registered CLI launchers (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

يفصل OmniRoute بين **اكتشاف CLI** و**بروتوكول Agent Client Protocol الأصلي** و**محولات stdio القديمة**. إن العثور على ملف تنفيذي مثبّت لا يثبت مصادقته أو توافقه مع النموذج أو جاهزيته لمعالجة مطالبة.

تستخدم لوحة المعلومات `GET /api/acp/agents` و`POST /api/acp/agents` للجرد وتسجيل الوكلاء المخصصين. هذه مسارات إدارة محلية فقط، وليست API عامة لتشغيل العمليات أو إرسال المطالبات. لا يتحول `AcpManager` الداخلي تلقائيًا إلى موفر HTTP احتياطي.

## العقود المسجلة

`config/cli-tools-manifest.json` هو مصدر الحقيقة لثنائيات الإطلاق والوسائط وأوضاع الواجهة الخلفية المضمنة. ويستمد السجل تعريفاته من هذا البيان. يتم تخزين الاكتشاف مؤقتًا لمدة 60 ثانية.

- `acp`: عقد Gemini يطلق `gemini --acp`. يقوم مدخل Antigravity CLI المنفصل (`agy`) باستكشاف `agy --version` وإطلاق `agy acp`. كلاهما يستخدم ACP JSON-RPC المحدد بسطر جديد من خلال TypeScript SDK الرسمي.
- `stdio-adapter`: تحتفظ العقود المسجلة الأخرى بمحول إدخال السطر الجديد القديم ومحول الإخراج القياسي. تنتهي فترة خمول الإخراج لمدة ثانيتين باستجابتها. هذا المحول يفعل** لا** التصديق على دعم ACP الأصلي لتلك CLIs.

راجع وثائق الإطلاق الرسمية لـ [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) و [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). يستخدم العميل [ACP SDK الرسمي](https://github.com/agentclientprotocol/typescript-sdk) للتهيئة وإنشاء الجلسة والطلبات السريعة والإشعارات والإلغاء.

تظل تعريفات الوكيل المخصص بمثابة عقود إطلاق يتحكم فيها المسؤول. تسجيل ثنائي ووسيطات تمنح معالجة امتيازات التنفيذ المحلي لمستخدم الخادم؛ التسجيل ليس رمل. تقبل تحقيقات الإصدار فقط الملف القابل للتنفيذ المسجل وعلامة الإصدار المعترف بها.

## إطلاق داخلي API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

يقوم `spawn(agentId, options)` بحل الملف القابل للتنفيذ والوسائط من التعريف المسجل ويقبل `cwd` و `env` كخيارات التشغيل الخاصة به. يمكن لرمز التطبيق الموثوق به تمرير وسيطة ثالثة منفصلة باستخدام `httpMcpServers` ورد اتصال تحديث الأداة لجلسة أصلية. المنحة الافتراضية فارغة. يجب أن يعلن الوكيل عن دعم HTTP MCP قبل أن يتلقى أي واصفات خادم في `session/new`. يحصل المدير على المنحة عند الإطلاق ويستخدم نفس القيم لإنشاء الجلسة. يستخدم إطلاق Antigravity `--process-per-session` لمثل هذه المنحة.

يرث الطفل نفس نظام التشغيل والمحطة والإعدادات المحلية والقائمة المسموح بها للشهادات مثل قاذفات CLI. لا يتم نسخ أسرار Server/provider من البيئة الأم. يجب أن يتم تمرير بيانات الاعتماد التي يحتاجها CLI المختار بشكل صريح أو توفيرها من خلال المصادقة المحلية الخاصة بـ CLI. لا يزال لدى الطفل أذونات نظام ملفات المستخدم المحلي ويمكنه قراءة التكوين الخاص به.

## دورة الحياة الأصلية والحدود

1. قم بإنشاء الملف الثنائي المسجل، وقم بتهيئة ACP، وقم بإنشاء جلسة متجذرة في دليل العمل المحدد. التهيئة لها حد عشر ثوان.
2. أرسل مطالبة واجمع إشعارات نصية لهذه الجلسة فقط. تقوم `sendPromptResult` بإرجاع النص الذي تم التقاطه والسبب المذكور في استجابة RPC الأصلية. تقوم `sendPrompt` بإرجاع النص لأي من الواجهة الخلفية.
3. استخدم موعدًا نهائيًا واحدًا سريعًا، بما في ذلك أي عملية تهيئة غير مكتملة؛ الافتراضي هو 120 ثانية. يتم رفض المطالبات المتزامنة في نفس العملية.
4. في المهلة الأصلية، حاول `session/cancel` وقم بإنهاء العملية. تتيح النافذة المحددة التي يبلغ طولها 100 مللي ثانية تدفق الإشعارات قبل الإنهاء.
5. قم بإغلاق حالة النقل وإزالة الجلسة عند فشل التهيئة، أو إغلاق الاتصال، أو إنهاء العملية، أو إنهاء المتصل لها.

تم رفض طلبات إذن الأداة. لا يتم الإعلان عن نظام الملفات أو قدرات العميل الطرفية. لا تعمل هذه القيود على وضع الحماية للثنائي الفرعي نفسه أو استبدال إعدادات الترخيص الخاصة بـ CLI.

يحتفظ كل من النص الأصلي و stdout/stderr القديم بحد أقصى 1 MiB من الأحرف، مع الاحتفاظ بالمخرجات الأحدث مع إشعار الاقتطاع. يقتصر إطار السلك الأصلي الفردي على 2 MiB من البايتات قبل تحليل SDK. يتم إعادة تعيين المخازن المؤقتة لكل موجه.

يرسل `kill(sessionId)` SIGTERM ثم SIGKILL بعد خمس ثوانٍ إذا لم يتم إنهاء العملية. تؤدي مهلات المطالبة القديمة إلى تحرير المستمعين والمؤقتات ولكنها تترك الجلسة متاحة لمطالبة أخرى؛ يظل المتصلون مسؤولين عن `kill()` أو `killAll()` عند الانتهاء.

## الأحداث والتفتيش

يقوم المدير بإصدار `stdout` و `stderr` و `exit`، ولكل منها `sessionId`. أبلغ `sessionError` عن خطأ في النقل المعقم. يُطلق حدث التوافق `error` فقط عندما يكون لديه مشترك، لذلك لا يمكن أن يتسبب الثنائي المفقود في حدوث خطأ EventEmitter غير معالج.

يراقب رد اتصال تحديث الأداة الاختياري إشعارات `tool_call` و `tool_call_update` للدورة الحالية للجلسة الأصلية. يحمل كل تحديث استدعاء الأداة ID وقد يتضمن بيانات النتائج أو الأخطاء. يقوم العامل بإجراء استدعاء الأداة ويتلقى نتيجتها مباشرة. تعامل مع جميع الحمولات المرصودة على أنها بيانات غير موثوقة.

- `getSession(sessionId)` تقوم بإرجاع جلسة مُدارة أو `undefined`.
- `getActiveSessions()` يستثني الجلسات المتوقفة أو المتوقفة.
- `sendInput(sessionId, input)` متاح فقط للمحول القديم المباشر؛ يرفض ACP الأصلي المدخلات الأولية لحماية دفق JSON-RPC الخاص به.
- `killAll()` ينهي كل جلسة يديرها هذا المثيل.

## حدود التحقق

تغطي التركيبات الحتمية المصافحة الأصلية والإخراج النصي والأذونات المرفوضة والإلغاء والمطالبات المتزامنة وفشل التهيئة وخروج العملية وحدود الإخراج وعزل الأسرار. وتظل حالات انحدار المخازن المؤقتة/المستمعين القديمة الحالية مغطاة. لا تثبت هذه الاختبارات تسجيل دخول فعليًا إلى Gemini أو استدلالًا ناجحًا للموفّر؛ إذ يتطلب ذلك اختبارًا تمهيديًا مخولًا بصورة منفصلة في البيئة المستهدفة.

## الوثائق ذات الصلة

- [بروتوكولات الوكلاء](./AGENT_PROTOCOLS_GUIDE.md)
- [عقود تشغيل CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [أدوات CLI](../reference/CLI-TOOLS.md)
- [خادم A2A](./A2A-SERVER.md)
- [الوكلاء السحابيون](./CLOUD_AGENT.md)
