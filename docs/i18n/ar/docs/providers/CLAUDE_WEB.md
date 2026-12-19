# Providers — Claude Web (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

يرسل `claude-web` طلبات الدردشة بتنسيق OpenAI من خلال جلسة متصفح `claude.ai` مصادق عليها. يقوم المنفذ بتطبيع ملف تعريف الارتباط المقدم، وحل مؤسسة مصادق عليها، وإعداد حالة المحادثة، واختيار النقل المباشر أو نقل المتصفح، وترجمة استجابة SSE الأولية بدقة. التنسيق في `open-sse/executors/claude-web.ts:320`.

> **هل أنت جديد على موفري ملفات تعريف الارتباط على الويب؟**
>
> يقرأ**`docs/getting-started/WEB-COOKIE-GUIDE.md`** لعملية الإعداد العامة وإرشادات المصادقة والقيود واستكشاف الأخطاء وإصلاحها قبل اتباع هذا الدليل الخاص بالموفر.

### كتالوج النموذج

يكشف سجل الموفر عن هذه النماذج الأربعة الثابتة IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| موديل ID                 | اسم العرض                   |
| ------------------------ | --------------------------- |
| `claude-sonnet-5-5`      | Claude السوناتة 5.5 (الويب) |
| `claude-haiku-5-5`       | Claude هايكو 5.5 (الويب)    |
| `claude-sonnet-5`        | Claude السوناتة 5 (الويب)   |
| `claude-3-opus-20240229` | Claude أوبوس 3 (الويب)      |

يتم رفض أي نموذج آخر ID برقم 400 قبل إرسال أي شيء إلى `claude.ai`.

> **نموذج متقاعد:** لم يعد `claude-sonnet-4-6` معروضًا بواسطة منتقي claude.ai المجاني (تم إدراجه على أنه متقاعد في الالتقاط بتاريخ 2026-12-07 وتمت إزالته بحلول 15-12-2026)، لذا فهو غير موجود في السجل. الطلبات المثبتة على `cw/claude-sonnet-4-6` ترجع الآن 400؛ استخدم نموذجًا مدرجًا بدلاً من ذلك (`claude-haiku-5-5` هو النموذج الافتراضي).

لم يتم تنفيذ اكتشاف النموذج الديناميكي لهذا الموفر. القائمة أعلاه هي كتالوج وقت التشغيل.

> [!WARNING]
> **Claude Web هي وسيلة لمستخدمي claude.ai مجانًا للوصول إلى Claude، وليست وسيلة للمستخدمين المدفوعين.** من المحتمل جدًا أن يتم حظر الحساب المدفوع الذي يستخدمه بشكل دائم بسبب انتهاك شروط الخدمة. ولهذا السبب فإن قائمة نماذج هذا الموفر تحتوي فقط على النماذج التي يمكن للحساب المجاني استخدامها، بالإضافة إلى Opus 3، الذي لا يقدمه Claude Code.** يُنصح بشدة مستخدمي الخدمات المدفوعة باستخدام Claude Code أو Anthropic API بدلاً من ذلك** ، إلا إذا كانوا بحاجة إلى Opus 3.

### أوراق الاعتماد وقرار المنظمة

قم بتوفير رأس ملف تعريف الارتباط `claude.ai` الكامل أو قيمة الجلسة المجردة. يتم تطبيع القيم العارية إلى `sessionKey`؛ يتم الاحتفاظ بملفات تعريف الارتباط الأخرى إذا تم توفيرها. يقبل المنفذ ملف تعريف الارتباط من خلال `cookie` أو `apiKey` ويقرأ قيم `deviceId` و `orgId` الاختيارية من بيانات الاتصال (`open-sse/executors/claude-web.ts:72`).

في حالة غياب `orgId` ، يستدعي المنفذ `GET https://claude.ai/api/organizations` ويستخدم المؤسسة الأولى التي تم إرجاعها بواسطة جلسة ويب Claude المصادق عليها (`open-sse/executors/claude-web.ts:141`). يفشل في الإغلاق عندما لا يتم إرجاع أي مؤسسة صالحة، ويتم الإبلاغ عن رفض ترخيص الجلسة باعتباره 401، ويميز تحدي Cloudflare عن فشل المصادقة.

### عمليات المحادثة

كائن `claude_web` الاختياري ذو المستوى الأعلى صارم. تم رفض الحقول غير المعروفة. يتم تعريف حقولها المقبولة في `open-sse/executors/claude-web/session.ts:50`:

| مجال                  | معنى                                                      |
| --------------------- | --------------------------------------------------------- |
| `operation`           | `completion` بشكل افتراضي؛ استخدم `retry` لإعادة المحاولة |
| `conversation_id`     | UUID صريحة لمحادثة موجودة                                 |
| `parent_message_uuid` | UUID صريحة لرسالة مساعد الوالدين                          |
| `timezone`            | اسم المنطقة الزمنية IANA صالح                             |
| `locale`              | لغة صالحة من الناحية الهيكلية                             |
| `tool_states`         | مصفوفة حالة أداة الحساب الاختيارية، تقتصر على 128 إدخالاً  |

تستخدم الطلبات المجهزة إحدى نقطتي النهاية الأولية (`open-sse/executors/claude-web.ts:203`):

- جديد أو متابعة تحويل المشاركات إلى `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- إعادة محاولة المشاركات `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

دور جديد يشمل `create_conversation_params`. تتضمن المتابعة المخزنة مؤقتًا أو المرتبطة بشكل صريح `parent_message_uuid` وتحذف `create_conversation_params`. تتطلب إعادة المحاولة كلاً من حالة المحادثة والرسالة الأصلية ولا ترسل أي مطالبة (`open-sse/executors/claude-web/session.ts:254`). المحادثات الجديدة تفتح UI المصادق عليه في `/new`؛ تفتح المتابعات المخزنة مؤقتًا أو المرتبطة بشكل صريح صفحة المحادثة المحددة (`open-sse/executors/claude-web/session.ts:324`).

حالة المحادثة عبارة عن ذاكرة تخزين مؤقت في الذاكرة يتم مفتاحها بواسطة نطاق حساب SHA-256 ونص المتصل الأساسي. تنتهي صلاحية الإدخالات بعد 30 دقيقة ويتم تحديد الحد الأقصى لذاكرة التخزين المؤقت بـ 5000 إدخال (`open-sse/executors/claude-web/session.ts:12`). لا تلتزم الحالة إلا بعد ملاحظة محلل الدفق الصارم `message_stop`؛ إعادة تشغيل العملية تجاهلها. في حالة فقدان ذاكرة التخزين المؤقت، يتم إجراء تسلسل لطلب رسائل متعددة في موجه استرداد واحد بدلاً من إسقاط الرسائل السابقة بصمت.

تستخدم اللغة والمنطقة الزمنية هذه الأسبقية: اطلب قيمة `claude_web` ، وقيمة الاتصال، وقيمة وقت التشغيل، ثم `en-US` للغة المحلية أو `UTC` للمنطقة الزمنية (`open-sse/executors/claude-web/session.ts:218`).

### الأدوات وطلب الحمولات

تقوم الطلبات المباشرة بتحويل أدوات وظيفة OpenAI الصالحة هيكليًا والتي يوفرها المتصل فقط. لا توجد قائمة أدوات افتراضية ثابتة ملفقة (`open-sse/executors/claude-web/payload.ts:102`).

بدلاً من ذلك، تلتقط طلبات المتصفح طلب UI المصادق عليه وتحتفظ بأدوات الحساب وحالات الأداة والأنماط المخصصة. لا تزال حقول UUID للمحادثة والنموذج والمنطق والموجه والرسالة تتجاوز الطلب الذي تم التقاطه (`open-sse/executors/claude-web/browserTransport.ts:175`). يتم تحديد نطاق قوالب المتصفح من خلال تجزئة الحساب والمؤسسة وملفات تعريف الارتباط والإعدادات المحلية والمنطقة الزمنية وتنتهي صلاحيتها بعد 30 دقيقة (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). عندما لا يحتوي الطلب المباشر على أدوات المتصل، فيمكنه إعادة استخدام هذا القالب المحدد؛ أدوات المتصل الصريحة لها الأسبقية (`open-sse/executors/claude-web/browserTransport.ts:214`).

### اختيار النقل

المسار الافتراضي هو `sendClaudeWebDirect()`، الذي يستدعي `tlsFetchClaude()` باستخدام ملف تعريف Chrome 146 الذي تم تكوينه وملف تعريف الارتباط المتوفر (`open-sse/services/claudeTlsClient.ts:23`). ولا يقوم بتشغيل حل أو تصنيع ملف تعريف ارتباط بديل.

قم بتعيين `WEB_COOKIE_USE_BROWSER` على `1` أو `true` أو `on` لجعل محول المتصفح على نطاق الحساب هو وسيلة النقل الأساسية. قم بتعيين `OMNIROUTE_BROWSER_POOL` على إحدى القيم نفسها للسماح لتحدي Cloudflare 403 المعترف به بالرجوع من النقل المباشر إلى محول المتصفح (`open-sse/executors/claude-web.ts:195`). لا تؤدي حالات فشل HTTP الأخرى إلى هذا الإجراء الاحتياطي.

يحتفظ محول المتصفح بملفات تعريف الارتباط داخل نفس سياق Playwright المجمع، ويستخدم المفتاح المجزأ المحدد الموضح أعلاه، ويرسل الإكمال من هذا السياق (`open-sse/executors/claude-web/browserTransport.ts:444`). لا يقوم مطلقًا بتصدير ملف تعريف الارتباط الذي تم حله بواسطة المتصفح إلى عميل TLS المباشر. تتطلب عمليات إعادة المحاولة في المتصفح قالب UI غير منتهي الصلاحية مرتبطًا بنفس سياق Playwright الفعلي (`open-sse/executors/claude-web/browserTransport.ts:467`). يتم تشغيل قراءات استجابة المتصفح بشكل متزايد في الصفحة التي تمت مصادقتها، وإلغاء طلب الشرف، وإلغاء النص الأساسي بمجرد أن يتجاوز 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

يقوم المنفذ بإرجاع إسقاط تدقيق منقح إلى مسجل الطلبات المشترك: يتم استبعاد المؤسسة والمحادثة والرسالة UUIDs والنص الفوري وتعريفات الأداة وملفات تعريف الارتباط ومعرفات الجهاز (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). تقوم استثناءات النقل أيضًا بإرجاع خطأ اتصال عام بدلاً من الرسالة التي تم طرحها.

### سلوك SSE

يتعامل `createClaudeWebResponse()` مع إطارات LF أو CRLF وحقول `data:` متعددة الأسطر. يقوم بتعيين دلتا النص إلى `content`، ودلتا التفكير إلى `reasoning_content`، وأحداث البيانات التعريفية المعروفة إلى ملحق استجابة `claude_web`. يتم عرض كل حدث بيانات وصفية من خلال القائمة المسموح بها للحقل (`open-sse/executors/claude-web/stream.ts:37`). يتم أيضًا إرجاع المحادثة ورسالة الوالدين ورسالة المساعد وبيانات تعريف العملية في رؤوس `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

فشل المحلل اللغوي في الإغلاق على JSON المشوهة، أو أحداث `error` الأولية، أو أنواع الأحداث غير المعروفة، أو الترتيب غير الصالح، أو عدم تطابق كتلة المحتوى، أو EOF قبل `message_stop`. يُصدر إخراج البث قطعة نهائية واحدة وقطعة `[DONE]` واحدة؛ يستخدم الإخراج المخزن نفس المحلل اللغوي. يعامل المحلل اللغوي `message_stop` كمحطة طرفية على الفور، ويلغي البيانات الأولية اللاحقة، وينشر الإلغاء النهائي إلى القارئ الرئيسي (`open-sse/executors/claude-web/stream.ts:461`، `open-sse/executors/claude-web/stream.ts:563`). خطوط SSE غير المنتهية والأحداث المتراكمة محددة بـ 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### ملفات

| ملف                                                      | غاية                                        |
| -------------------------------------------------------- | ------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | سجل نموذج الموفر الثابت                     |
| `open-sse/executors/claude-web.ts`                       | تنسيق المنفذ                                |
| `open-sse/executors/claude-web/payload.ts`               | الحمولة وتحويل الأداة                       |
| `open-sse/executors/claude-web/session.ts`               | قم بتشغيل ذاكرة التخزين المؤقت للحالة والنص |
| `open-sse/executors/claude-web/transport.ts`             | محول النقل المباشر                          |
| `open-sse/executors/claude-web/browserTransport.ts`      | محول المتصفح على نطاق الحساب                |
| `open-sse/executors/claude-web/stream.ts`                | ترجمة SSE صارمة                             |
| `open-sse/services/claudeTlsClient.ts`                   | النقل TLS الأصلي                            |
| `open-sse/services/browserPool.ts`                       | سياقات Playwright المجمعة                   |

### اختبار

قم بتشغيل مجموعة الويب Claude الحتمية بدون بيانات اعتماد حقيقية:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

يتم تخطي الحالات المعتمدة على الكاتب المسرحي في `tests/unit/claude-web-auto-refresh.test.ts` بشكل صريح. لا يحدد هذا المستودع حاليًا برنامجًا نصيًا للاختبار المباشر Claude Web المعتمد، لذا فإن هذه الحالات التي تم تخطيها ليست دليلاً على وقت التشغيل.

### يثبت

1. ابدأ OmniRoute باستخدام `npm run dev` أو التثبيت المدمج.
2. افتح لوحة المعلومات موفري → → أضف موفرًا.
3. حدد فئة ملفات تعريف الارتباط على الويب و Claude Web.
4. الصق رأس ملف تعريف الارتباط الكامل المنسوخ من طلب `claude.ai` المصادق عليه.
