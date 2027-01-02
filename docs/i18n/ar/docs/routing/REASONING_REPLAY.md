# REASONING_REPLAY (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **مصدر الحقيقة:** `src/lib/db/reasoningCache.ts`، `open-sse/services/reasoningCache.ts`

يلتقط OmniRoute المساعد `reasoning_content` الذي تنتجه نماذج وضع التفكير ويعيد تشغيله بشفافية عند طلبات متعددة المنعطفات عندما يطلبه الموفر الرئيسي. يؤدي هذا إلى التخلص من أخطاء HTTP 400 التي يثيرها مقدمو الخدمة الصارمون عندما يفتقد سجل محادثة العميل أسباب الدور السابق.

## لماذا هذا موجود

يرفض العديد من موفري وضع التفكير دورة المتابعة ما لم** تتضمن رسالة المساعد السابقة `reasoning_content` الأصلية** . يُرجع المنبع 400 برسائل مثل:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

لكن العملاء النموذجيين (Cursor، Cline، Roo Code، OpenAI SDK) يجردون `reasoning_content` من السجل الذي يعيدون تشغيله. يقوم OmniRoute باستعادته من ذاكرة التخزين المؤقت من جانب الخادم بحيث يكون الطلب الذي يراه المنبع متسقًا. قدم الإصدار رقم #1628 استمرارية memory/SQLite المختلطة حتى تنجو ذاكرة التخزين المؤقت من إعادة تشغيل العملية.

## بنيان

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

يحدث الالتقاط في `open-sse/handlers/chatCore.ts` (موقعان، في موقعي اتصال `cacheReasoningFromAssistantMessage` ). تحدث إعادة التشغيل في `open-sse/translator/index.ts` بعد فرض المخطط ولكن قبل الإرسال.

يتم تخزين إدخالات استدعاء الأداة ضمن `buildToolCallCacheKey()`، وهو ملخص لنطاق الطلب والموفر والطراز ومعرف استدعاء الأداة، لذا فإن نفس المعرف المستخدم بواسطة مفتاح API أو جلسة أو هدف آخر لا يحدد الإدخال أو يكتب فوقه. يأتي النطاق من `buildReasoningCacheScope()`: معرف مفتاح API، بالإضافة إلى مفتاح الجلسة عندما يكون الطلب به واحدًا. وبالتالي يعرض عمود `tool_call_id` ولوحة المعلومات هذا الملخص لتلك الإدخالات. يستخدم كل من الالتقاط وإعادة التشغيل هوية provider/model المطلوبة، قبل أن تقوم الأسماء المستعارة لدورة الحياة أو التسوية المتغيرة للجهد بتغيير النموذج الأولي، بحيث يقوم كلا الجانبين بإدخال نفس الإدخال والتحقق من صحته.

يتم مفاتيح المنعطفات المساعدة البسيطة (بدون استدعاء الأدوات) بشكل مختلف: `buildAssistantMessageCacheKey()` يستوعب نطاق الجلسة والموفر والنموذج، بالإضافة إلى نسخة تنسيق OpenAI المقيسة حتى ذلك المنعطف، لأن DeepSeek يتطلب منطق _every_ السابق بمجرد وجود `tools`. بالنسبة لأهداف واجهة API للاستجابات (على سبيل المثال `opencode-go/deepseek-v4-flash`، الموجهة إلى `/responses`) يحمل النص الأساسي `input`، وليس `messages`، لذا `translateRequest()` (`open-sse/translator/index.ts`) يُبلغ عن النص المحوري الذي استوعبه من خلال خيار رد الاتصال وتقوم مواقع الالتقاط بامتصاص نفس النص. يتم تشغيل ممر إعادة تشغيل الاستجابات على المحور OpenAI لكل تنسيق مصدر، لذلك تتم إعادة تشغيل عملاء Anthropic Messages (استجابات Claude → OpenAI → ) أيضًا.

## تخزين — ذاكرة هجينة + SQLite

يستخدم المسار السريع `Map` في الذاكرة (LRU-by-creation) مدعومًا بجدول SQLite لاستعادة الأعطال ورؤية لوحة المعلومات.

| طبقة  | تطبيق                                          | غاية                                             |
| ----- | ---------------------------------------------- | ------------------------------------------------ |
| ذاكرة | `Map` في `open-sse/services/reasoningCache.ts` | عمليات بحث سريعة، إخلاء الأقدم في 200            |
| DB    | جدول `reasoning_cache` (`src/lib/db/`)         | يستمر عبر عمليات إعادة التشغيل، ويحرك الإحصائيات |

يكتب تذهب إلى كليهما. يقرأ استشارة الذاكرة أولاً، ثم يتراجع إلى DB (تتم ترقية زيارات DB مرة أخرى إلى الذاكرة). تعتبر حالات فشل DB غير مميتة — تستمر ذاكرة التخزين المؤقت في الذاكرة في خدمة المسار السريع.

**الافتراضيات:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- الحد الأقصى لإدخالات الذاكرة: `200` (`MAX_MEMORY_ENTRIES`)
- الإخلاء : أقدم `createdAt` أولا

## مخطط قاعدة البيانات

الهجرة : `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

الفهارس: `expires_at`، `provider`، `model`، `created_at`. يتم تخزين `expires_at` كثواني عصر Unix؛ تقوم طبقة SELECT بتطبيع القيم النصية القديمة عبر `EXPIRES_AT_EPOCH_SQL`.

## كشف المزود/النموذج

يتم تمكين إعادة التشغيل عندما يقوم `requiresReasoningReplay(provider, model)` بإرجاع `true`. تقوم الوظيفة بفحص قائمتين في `open-sse/services/reasoningCache.ts`.

**الموفر IDs (مطابقة تامة، غير حساس لحالة الأحرف):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**أنماط التعبير العادي النموذجية (غير حساسة لحالة الأحرف):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` و `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro، لاحقة `-free` اختيارية)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (Qwen4 preserve_thinking؛ تبقى متغيرات `-nothink` مستبعدة)
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

إن إضافة provider/model صارم جديد يعني الإلحاق بإحدى هذه القوائم وكتابة اختبار وحدة لتأكيد حقن إعادة التشغيل. يجب أن يستشهد وصف PR بسلسلة 400 الأولية الدقيقة التي حفزت التغيير.

## REST API

تعرض ذاكرة التخزين المؤقت نقطتي نهاية ضمن `src/app/api/cache/reasoning/route.ts`. كلاهما يتطلب مصادقة الإدارة (`isAuthenticated` من `@/shared/utils/apiAuth`).

| طريقة  | نقطة النهاية                                              | وصف                                                |
| ------ | --------------------------------------------------------- | -------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | احصائيات + مداخل مرقّمة                             |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | القائمة المصفاة (`limit` مثبتة على `[1, 200]`)     |
| DELETE | `/api/cache/reasoning`                                    | امسح كل شيء (الذاكرة + DB) وأعد ضبط أعداد hit/miss |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | مسح الإدخالات لموفر واحد فقط                       |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | حذف إدخال واحد                                     |

**شكل استجابة GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## الملاحظات التشغيلية

- **تنظيف:** يقوم `cleanupReasoningCache()` بتطهير إدخالات الذاكرة منتهية الصلاحية وتشغيل `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')`. يتصل عمال الفحص الصحي بهذا بشكل دوري.
- **التعافي من الأعطال:** بعد إعادة التشغيل، تكون الذاكرة فارغة ولكن DB لا تزال تحتوي على إدخالات غير منتهية الصلاحية. البحث الأول عن `tool_call_id` معين هو نتيجة DB ؛ عمليات البحث اللاحقة هي ضربات الذاكرة.
- **ملاحظة الترقية:** استمرت الإدخالات قبل تغيير مساحة الاسم provider/model، واستخدم الملخص السابق ولم تعد متطابقة؛ يظلون في SQLite حتى تنتهي مدة 2 h TTL ثم يتم تنظيفهم.
- **لا يوجد تفكير ولا ذاكرة تخزين مؤقت:** تقوم `cacheReasoningFromAssistantMessage` بإرجاع `0` عندما لا تحتوي الرسالة المساعدة على حقل `reasoning_content` / `reasoning`، لذا فإن الاستجابات غير المفكرة لا تكلف شيئًا.
- **الكتابة مسورة أيضًا:** كلا موقعي الاتصال في `chatCore.ts` (غير المتدفق والمتدفق) يتصلان فقط بـ `cacheReasoningFromAssistantMessage()` عندما يكون `requiresReasoningReplay(provider, model)` هو `true` — وهو نفس المسند لعمليات التحقق من جانب القراءة. تتوقف عمليات التثبيت التي لا تمس موفر إعادة التشغيل مطلقًا عن الدفع مقابل الكتابة وتحديث الفهرس و try/catch في كل استجابة تحمل المنطق.
- **مقدمو الخدمات غير الصارمين:** عندما يكون `requiresReasoningReplay` هو `false` والتنسيق المستهدف هو OpenAI، فإن المترجم** شرائط** أي حقل `reasoning_content` من الرسائل الصادرة — OpenAI Chat Completions لا يقبله.
- **Qwen4 الحفاظ الانتهازية:** يتم تشغيل الإعداد الافتراضي `preserve_thinking` الخاص بـ Qwen4، ويقبل NVIDIA/Inferway تكرار `reasoning_content` مرة أخرى عند تشغيل أداة المتابعة. تحتفظ هذه النماذج client/translated الحقيقي أو الاستدلال الملتقط في سجل أداة تنسيق OpenAI وتعيد تشغيل التفكير المخزن مؤقتًا في سجل أداة Claude-target، بينما تظل متغيرات `-nothink` مستبعدة ولا يتلقى المضيفون غير الصارمين أي عنصر نائب اصطناعي عند فقدان ذاكرة التخزين المؤقت لأي من التنسيقين المستهدفين.

## ملكية التفكير المبهم

Muse (`muse-code`) يُرجع المنطق المبهم المرتبط بالمتصل (`encrypted_content`). تفشل إعادة تشغيله ضمن حساب مختلف أو بيانات اعتماد تم تذكيرها في المنبع، لذلك تستخدم طلبات OAuth الأصلية ملكية على مستوى الجلسة بدلاً من التناوب لكل طلب (`src/sse/services/museSessionOwnership.ts`، الذي يتم فرضه في `src/sse/handlers/chat.ts`). تحتفظ اتصالات مفتاح API المحددة بشكل صريح وتكوينات مفتاح API فقط بالتوجيه الحالي بدون وضع الملكية هذا.

- توفير جلسة مستقرة ID في كل منعطف: `x-omniroute-session-id` أو `x-omniroute-session` أو `x-session-id` أو `x-codex-session-id`؛ بدلاً من ذلك، استخدم `prompt_cache_key` أو `session_id` أو `conversation_id` أو `metadata.session_id` في النص (بترتيب الأسبقية هذا). يُرجع IDs المفقود أو الفارغ 400 عندما يكون حسابان OAuth أصليان أو أكثر نشطين؛ مع حساب OAuth واحد، لا يوجد شيء يمكن التدوير إليه، لذلك يحافظ مثل هذا الطلب على التوجيه غير المثبت. يتضمن النطاق مفتاح OmniRoute API-key ID الخاص بالمتصل.
- جلسات مستقلة جديدة تتم عبر حسابات OAuth الأصلية النشطة التي تسمح بها سياسة اتصال مفتاح واجهة برمجة التطبيقات (API)، مرتبة حسب الاتصال ID. يتخطى Round robin الحسابات في فترة تهدئة الاتصال، مع حالة طرفية (`banned`, `expired`, `credits_exhausted`)، أو مقفل على النموذج للنموذج المطلوب؛ تسجل حالات فشل المنبع حالة التهدئة والكسر مثل مقدمي الخدمة الآخرين. يتجاوز الاتصال القسري بشكل صريح عملية Round robin لجلسة جديدة ولكن لا يمكنه تجاوز المالك الحالي.
- وإلى أن يقدم المالك استجابة ناجحة، تتم إعادة المطالبة بالجلسة التي أصبح مالكها غير متاح في حساب سليم. بعد الاستجابة الناجحة الأولى، تظل الجلسة مثبتة لذلك المالك حتى تصبح خاملة لمدة 30 يومًا (`MUSE_SESSION_IDLE_TTL_MS`).
- تظل كل استمرارية ودورة نتيجة للأداة مثبتة بمالك الجلسة: الاتصال وهوية الحساب وإنشاء بيانات اعتماد الاستدلال، ويتم فحصها مرة أخرى قبل محاولات المنبع، بما في ذلك إعادة محاولات تحديث بيانات الاعتماد. تستدعي الردود مراجع IDs/item ويجب أن يتم تسجيل استدعاء أداة إكمال الدردشة IDs لتلك الجلسة والجيل.
- تستمر سجلات SQLite `key_value` في مساحة الاسم `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) في الملكية ومؤشر التدوير عبر عمليات إعادة التشغيل. تعمل كل مطالبة واستجابة مقدمة على تحديث ختم نشاط الجلسة؛ يتم تقليم الجلسة الخاملة الأطول من `MUSE_SESSION_IDLE_TTL_MS` (رقم التعريف الشخصي للمالك والعلم المقدم وتجزئة opaque/reference المسجلة)، مرة واحدة على الأكثر كل 10 دقائق وعلى دفعات محدودة، لذلك تفشل إعادة التشغيل اللاحقة لسجلها كمالك غير معروف. تحتوي السجلات على اتصال IDs وتجزئة هوية الحساب وبيانات الاعتماد والمحتوى غير الشفاف ومراجع الاستمرار، وليس الأسرار أو سجل المحادثات. يجب على العملاء الاحتفاظ بسجلهم الكامل والمنطق المبهم وإرساله.
- فشل المنطق غير الواضح أو الأجنبي غير الشفاف، أو مالك مفقود، أو حساب مالك غير متاح، أو تغيير جيل مع تاريخ مسجل، في الإغلاق بـ 4xx/503 — الصريح، وعدم تجاوز الفشل عبر الحسابات مطلقًا، ولم يتم إسقاط المنطق مطلقًا.
- يتم اعتماد مفتاح الحساب نفسه المُعاد إرساله فقط عندما لا تسجل الجلسة أي سجل قابل لإعادة التشغيل؛ تظل الجلسات المسجلة مغلقة حتى تبدأ من جديد.
- تتم إعادة محاولة الاستجابة الأولية الفارغة (`upstream_empty_response` / `empty_response`، لا شيء ينبعث للمتصل) مرتين على الأكثر على نفس المالك، بعد 0.5 ثانية ثم 1.5 ثانية (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`). إذا كانت جميع المحاولات فارغة، فسيتم إرجاع 502 الأصلي بدون وضع علامات تباطؤ أو فاصل، لذا فإن الرد غير المستقر لا يمنع المالك أبدًا.
- تتجاوز جميع طلبات `muse-code` عمليات القراءة والكتابة في ذاكرة التخزين المؤقت الدلالية، بما في ذلك عمليات الكتابة المتدفقة، لذلك لا يمكن للمخرجات المعتمة المخزنة مؤقتًا الحصول على مالك جلسة مختلف.

حراس الانحدار: `tests/unit/muse-session-ownership.test.ts` و `tests/unit/muse-session-ownership-retention.test.ts` و `tests/unit/muse-empty-response-retry.test.ts` و `tests/unit/chatcore-semantic-cache.test.ts`.

## استئناف التدفق المقطوع عند الهدف التالي (الاشتراك)

يُلزم التحرير والسرد هدفًا متدفقًا بمجرد إنتاج المخرجات، لذا يتم استخدام القطع الذي يأتي لاحقًا للوصول إلى العميل باعتباره فشلًا. بالنسبة للمجموعات التي تقوم بالاشتراك، يمكن للتحرير والسرد نفسه استئناف الإجابة عند هدفه التالي. وهذا منفصل عن ذاكرة التخزين المؤقت للاستدلال أعلاه (لا يكتب إليها مطلقًا) وعن استرداد نفس الهدف في `open-sse/services/streamRecovery.ts`.

- **يُمكَِن:** علامة الميزة `COMBO_STREAM_CHECKPOINT_ENABLED` (افتراضي** عن** ) وفي التحرير والسرد** ملك** التكوين، `resumeStreamFromCheckpoint: true` بالإضافة إلى `reasoningCheckpointProviders` غير فارغة. الإعدادات الافتراضية → Combo لا تمنح أيًا منهما.
- **نِطَاق:** طلب إكمال الدردشة المتدفق ذو الاختيار الواحد مع سجل نص عادي (لا توجد أدوات أو نتائج أداة أو وسائط)، ولا توجد جلسة مقيدة أو نموذج مثبت، وإرسال متسلسل (بدون تحوط، ولا يوجد هدف أولوية محمي)، وهدف لاحق تم إدراج موفره. أي شيء آخر يحافظ على سلوك اليوم. لا يتم استئناف الردود والرسائل وتدفقات Gemini الأصلية.
- **نقطة تفتيش:** أثناء تدفق التدفق، تتم إعادة توجيه كل حدث كامل دون تغيير ويتم الاحتفاظ بنصه ومنطقه البسيط في الذاكرة (على الأكثر** 64 KiB** ، لم يتم تسجيل الدخول مطلقًا). يشير المنطق الموقع أو المشفر أو المخفي إلى أن نقطة التفتيش غير مكتملة ولا يتم إعادة توجيه نقطة التفتيش غير المكتملة أبدًا.
- **القطع:** إطار `stream_error` الخاص بالبوابة، أو خطأ في النقل، أو جسم ينتهي بدون محطة. يتم إيقاف هذا الفشل حتى يعرف التحرير والسرد ما إذا كان الاستئناف ناجحًا أم لا. يؤدي استدعاء أداة، أو رفض، أو عدة اختيارات، أو محطة طرفية شرعية، أو قطع اتصال العميل، أو أي إطار لا يتعرف عليه التحرير والسرد إلى إنهاء المطالبة: يستمر الدفق دون تغيير.
- **الاستبدال:** إرسال واحد، إلى الهدف المدرج التالي الذي تسمح به البوابات العادية للتحرير والسرد، باستخدام فتحة واحدة من ميزانية المحاولة المشتركة وعدم إعادة محاولة التحرير والسرد أو العائلة أو النقل. يتلقى النص الذي تم تسليمه والمنطق كبيانات غير موثوقة مقتبسة في رسالة نظام رائدة (تم تنقيح السلاسل على شكل بيانات الاعتماد) ودقيقة** مِرسَاة** : آخر 64 نقطة رمز للنص الذي تم تسليمه. إذا لم يتم تسليم أي نص، فإن البديل يجيب ببساطة من المنطق.
- **التماس:** تتم قراءة الاستبدال بالكامل أولاً (على الأكثر** 64 KiB** و** 30 ثانية** من القطع) ويجب أن يكون لديك محطة طرفية معروفة (`stop` أو `length`)، بدون استدعاء أداة واختيار واحد. عندما يتم تسليم النص، يجب أن تساوي أحرفه الأولى نقطة الارتساء تمامًا (بدون تسوية Unicode أو مسافة بيضاء)؛ تتم إزالة الصدى مرة واحدة. يتلقى العميل بعد ذلك فقط الكلمات بعد المرساة، في هوية (`id`، `model`، `created`) للتدفق الذي كان يقرأه بالفعل، وقطعة طرفية واحدة، ومقطورة استخدام البديل إذا أرسل واحدة، و `[DONE]` واحد. لم يتم إعادة توجيه المنطق الخاص بالبديل.
- **عندما لا يعمل:** لا يوجد هدف مدرج، أو مرساة مفقودة، أو استبدال فاشل أو كبير الحجم، أو نقطة تفتيش غير مكتملة. يحتفظ العميل بالبادئة التي لديه بالفعل ويتلقى الفشل الأصلي الذي تم تنظيفه بالفعل.
- **أسبقية:** إذا أدى استرداد نفس الهدف إلى حل عملية القطع بالفعل، فلن ترى المجموعة أي عملية قطع ولا تفعل شيئًا. بالنسبة للقطع، قد يتم استئناف التحرير والسرد، فإن استئناف التحرير والسرد له الأسبقية على استمرار منتصف الدفق للهدف نفسه (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): يحدد التحرير والسرد الإرسال بحقل نص داخلي تم تجريده قبل طلب المنبع، ويتخطى المعالج الرئيسي تلك الاستمرارية (إعادة المحاولة قبل أن يتأثر أي إخراج).
- **محاسبة:** يتم إرسال كل محاولة حقيقية، بما في ذلك الاستبدال الذي لا يقدم أي شيء للعميل، من خلال المسار العادي للنموذج الفردي وتسجيله كطلب تحرير وسرد.

حارس الانحدار : `tests/unit/combo-stream-checkpoint.test.ts`.

## انظر أيضا

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — قواطع الدائرة، فترات التهدئة، عمليات تأمين النموذج
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — تشخيص المنبع 400s
- المصدر: `src/lib/db/reasoningCache.ts`، `open-sse/services/reasoningCache.ts`، `open-sse/translator/index.ts`
- الهجرة : `src/lib/db/migrations/033_create_reasoning_cache.sql`
- طريق API : `src/app/api/cache/reasoning/route.ts`
- العدد الأصلي: رقم #1628
