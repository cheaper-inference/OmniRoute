# OmniRoute MCP Server Documentation (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/MCP-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/MCP-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/MCP-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/MCP-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/MCP-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/MCP-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/MCP-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/MCP-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/MCP-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/MCP-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/MCP-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/MCP-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/MCP-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/MCP-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/MCP-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/MCP-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/MCP-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/MCP-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/MCP-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/MCP-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/MCP-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/MCP-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/MCP-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/MCP-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/MCP-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/MCP-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/MCP-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/MCP-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/MCP-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/MCP-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/MCP-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/MCP-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/MCP-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/MCP-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/MCP-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/MCP-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/MCP-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/MCP-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/MCP-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/MCP-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/MCP-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/MCP-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/MCP-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/MCP-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/MCP-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/MCP-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/MCP-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/MCP-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/MCP-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/MCP-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/MCP-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/MCP-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/MCP-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/MCP-SERVER.md)

---

> خادم بروتوكول السياق النموذجي الذي يحتوي على 129 أداة عبر عمليات التوجيه وذاكرة التخزين المؤقت والضغط والذاكرة والمهارات والوكيل والتجميع والرادار ومصدر السياق.
>
> مصدر الحقيقة: حسابات `open-sse/mcp-server/server.ts`** 110 أدوات فريدة من نوعها** مع `countUniqueMcpTools()`: 45 تعريفًا أساسيًا (بما في ذلك أدوات دورة حياة CCR الستة، وثلاثي مهارات الوكيل، و `omniroute_radar_catalog`، و `omniroute_x_search`)، بالإضافة إلى الذاكرة (3)، والمهارات (4)، ومهارات GitHub (3)، وتجمع (6)، واللعب (8)، والمكونات الإضافية (8)، و Notion (6)، و Obsidian (22)، والمدونة المحلية (3)، واثنين من أدوات ضغط RTK فقط.

## تثبيت

OmniRoute MCP مدمج. ابدأ بـ:

```bash
omniroute --mcp
```

أو عبر النقل المفتوح:

```bash
# Streamable HTTP transport (default port 20128, in-process on the dashboard server)
omniroute                                          # start the dashboard server
omniroute mcp enable --transport streamable-http   # from another shell; HTTP is off by default
# Client endpoint: http://localhost:20128/api/mcp/stream
# stdio: omniroute --mcp
```

تكون عمليات النقل HTTP (`sse` / `streamable-http`، التي يتم تقديمها أثناء العملية بواسطة خادم لوحة المعلومات) معطلة افتراضيًا وكانت قابلة للتبديل سابقًا فقط من صفحة `/dashboard/mcp`. اعتبارًا من الإصدار 3.8.51، أصبح لدى CLI تكافؤ:

```bash
omniroute mcp status                                  # enabled/online, transport, tool count
omniroute mcp enable [--transport stdio|sse|streamable-http]
omniroute mcp disable
omniroute mcp restart                                 # resets active sse/streamable-http sessions
```

`mcp enable`/`mcp disable` PATCH نفس `mcpEnabled` (واختياريًا `mcpTransport`) يتم تبديل إعداد لوحة القيادة عبر `/api/settings`. يستدعي `mcp restart` `POST /api/mcp/restart`: فهو يمزق جلسات `sse`/`streamable-http` النشطة بحيث تتم إعادة تهيئة الطلب التالي بشكل نظيف، ويعيد `409` إذا تم تعطيل MCP ، و `501` لنقل `stdio` (يمتلك عملاء stdio العملية الفرعية الخاصة بهم — ولا يوجد مؤشر قيد التشغيل لإعادة التشغيل).

## وسائل النقل

يعرض خادم MCP ثلاث عمليات نقل، جميعها مدعومة من نفس مصنع `createMcpServer()` :

| ينقل              | أين                                         | متى تستخدم                                        |
| :---------------- | :------------------------------------------ | :------------------------------------------------ |
| `stdio`           | `open-sse/mcp-server/server.ts`             | تكاملات IDE (Claude Desktop، Cursor، إلخ.)        |
| `sse`             | `POST/GET /api/mcp/sse` عبر `httpTransport` | عملاء Browser/agent الذين يحتاجون إلى دفق الأحداث |
| `streamable-http` | `POST/GET/DELETE /api/mcp/stream`           | عملاء HTTP متعددي الجلسات (رأس `mcp-session-id` ) |

يتم تحديد نقل HTTP النشط (`sse` أو `streamable-http`) بواسطة إعداد `mcpTransport`. يؤدي تبديل وسائل النقل إلى إغلاق جلسات العمل الموجودة على وسيلة النقل الأخرى.

### الوصول عن بعد (إدارة تجاوز النطاق)

تتطلب [أصول Rosebud وأدوات اللعبة](../providers/ROSEBUD.md) بيانات اعتماد إدارية ومتصلًا محليًا أو LAN. تنطبق أيضًا قيود اتصال مفتاح API.

`/api/mcp/*` موجود في طبقة LOCAL_ONLY (`src/server/authz/routeGuard.ts`). يتعرف حارس المسار على الاسترجاع وأقران الشبكة المحلية الخاصة الموثوق بهم. يمكن للعملاء الآخرين الوصول إلى وسائل النقل عندما يتم تمكين تجاوز `/api/mcp/` الذي تم تكوينه ويقدمون `Authorization: Bearer <api-key>` مع `mcp:connect` أو `manage` أو `admin`. يمكن أيضًا أن تلبي جلسة لوحة المعلومات المصادق عليها هذا التجاوز.

بالنسبة لعميل MCP البعيد فقط، امنح `mcp:connect` بالإضافة إلى نطاقات الأدوات التي يحتاجها؛ على سبيل المثال، يسمح `mcp:connect` و `read:health` بالاتصال والاتصال `omniroute_get_health`. نطاق الاتصال وحده لا يسمح بعمليات الأداة. تعد عمليات فحص نطاق الأداة إلزامية لمفاتيح HTTP/SSE التي لا تحتوي على `manage` أو `admin`، بغض النظر عن `OMNIROUTE_MCP_ENFORCE_SCOPES`.

```bash
# Create an OmniRoute key with mcp:connect and the required tool scopes.
# A key with manage or admin also passes the remote route gate.

# Then connect from a remote MCP client:
curl -i \
  -H "Host: your-public-host.example" \
  -H "Authorization: Bearer sk-…" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"my-client","version":"0"}}}' \
  https://your-public-host.example/api/mcp/stream
```

العميل الخارجي الذي لا يمكنه تلبية التجاوز الممكّن يقوم بإرجاع `403 LOCAL_ONLY`. يؤدي تعطيل `localOnlyManageScopeBypassEnabled` أو إزالة البادئة `/api/mcp/` إلى تعطيل الوصول إلى المسار الخارجي حتى بالنسبة لمفتاح الإدارة. البادئة الشقيقة `/api/cli-tools/runtime/*` لا يمكن تجاوزها عمدًا — راجع [Route Guard Tiers — Manage-scope carve-out](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

### التحقق من صحة المنشأ

بعد المصادقة، يتم التحقق من صحة رأس `Origin` الخاص بكل طلب لـ `/api/mcp/*` — لعمليات النقل ومسارات الإدارة مثل `status` و `tools` و `audit` و `restart` — ، مهما كان المتصل (مفتاح API أو رمز CLI أو جلسة لوحة المعلومات أو استرجاع مجهول مع تعطيل تسجيل الدخول). هذه هي حماية إعادة ربط DNS التي تتطلبها مواصفات MCP Streamable HTTP.

- **لا يوجد رأس `Origin`** →. لا يقوم عملاء OmniRoute CLI و SDK و IDE بإرسال واحدة.
- **`Origin` مسموح** → `localhost` أو `127.0.0.1` أو `[::1]` على أي منفذ، أو الأصل العام لـ OmniRoute: `OMNIROUTE_PUBLIC_BASE_URL` / `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_APP_URL`، أو الأصل المُعاد توجيهه للوكيل العكسي الموثوق به (`OMNIROUTE_TRUST_PROXY`، فقط عند عدم تعيين URL الأساسي)، أو مضيف loopback/LAN IP المباشر. رأس `Host` وحده لا يجعل الأصل موثوقًا به أبدًا.
- **أي `Origin` أخرى، بما في ذلك `null`** → `403` مع نص خطأ JSON-RPC: `id: null`، `error.code: -32000`، `error.data.code: "INVALID_ORIGIN"`. لا تزال جلسة لوحة المعلومات التي تقدم رمز CSRF صالحًا مقبولة، كما هو الحال بالنسبة لعمليات كتابة لوحة المعلومات الأخرى.

يحتاج عميل المتصفح MCP الذي يتم خدمته خلف وكيل عكسي `OMNIROUTE_PUBLIC_BASE_URL`؛ لا توجد قائمة مسموح بها للأصول الأخرى. لم يتم التحقق من أصل الاختبار المبدئي CORS (`OPTIONS`) ؛ الطلب التالي هو.

## إعداد بيئة التطوير المتكاملة

راجع [إعداد عميل MCP](../guides/SETUP_GUIDE.md#mcp-client-configuration) لإعداد Claude Desktop وCursor وCline وعملاء MCP المتوافقين.

---

## الأدوات الأساسية (14) — المرحلة 1

| الأداة                          | النطاقات              | الوصف                                                                                                                                 |
| :------------------------------ | :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `omniroute_get_health`          | `read:health`         | مدة التشغيل والذاكرة وقواطع الدوائر وحدود المعدل وإحصاءات ذاكرة التخزين المؤقت                                                        |
| `omniroute_list_combos`         | `read:combos`         | جميع التركيبات المُعدّة مع الاستراتيجيات (مقاييس اختيارية)                                                                              |
| `omniroute_get_combo_metrics`   | `read:combos`         | مقاييس الأداء لتركيبة محددة                                                                                                           |
| `omniroute_switch_combo`        | `write:combos`        | تفعيل تركيبة أو إلغاء تفعيلها                                                                                                         |
| `omniroute_create_combo`        | `write:combos`        | إنشاء تركيبة مُتحقق من صحتها عبر واجهة API الحالية للتركيبات                                                                           |
| `omniroute_check_quota`         | `read:quota`          | الحصة المستخدمة/الإجمالية، والنسبة المتبقية، ووقت إعادة التعيين، وحالة الرمز المميز                                                   |
| `omniroute_route_request`       | `execute:completions` | إرسال طلب إكمال محادثة عبر توجيه OmniRoute                                                                                            |
| `omniroute_cost_report`         | `read:usage`          | تقرير التكلفة حسب الفترة (الجلسة/اليوم/الأسبوع/الشهر)                                                                                 |
| `omniroute_list_models_catalog` | `read:models`         | كتالوج النماذج الكامل، بما في ذلك الإمكانات والحالة والأسعار                                                                          |
| `omniroute_radar_catalog`       | `read:radar`          | كتالوج Radar محلي موقّع؛ مع عوامل تصفية اختيارية حسب المزوّد/العائلة                                                                    |
| `omniroute_tool_search`         | `read:tools`          | اكتشاف الأدوات من كتالوج MCP المسجّل                                                                                                   |
| `omniroute_web_search`          | `execute:search`      | البحث في الويب عبر مزوّدي البحث المُعدّين. لا يشمل X/Twitter.                                                                            |
| `omniroute_x_search`            | `execute:search`      | البحث في X عبر xAI/SuperGrok، أو اختيار `xquik-search` للحصول على نتائج واجهة Xquik API. يتطلب بيانات اعتماد للواجهة الخلفية المحددة. |
| `omniroute_web_fetch`           | `execute:search`      | جلب محتوى الويب عبر مزوّدي الجلب المُعدّين                                                                                               |

## الأدوات المتقدمة (11) — المرحلة 2

| الأداة                             | النطاقات                             | الوصف                                                                                              |
| :--------------------------------- | :----------------------------------- | :------------------------------------------------------------------------------------------------- |
| `omniroute_simulate_route`         | `read:health`, `read:combos`         | محاكاة تجريبية للتوجيه باستخدام شجرة احتياطية                                                      |
| `omniroute_set_budget_guard`       | `write:budget`                       | ميزانية للجلسة مع إجراء خفض الجودة أو الحظر أو التنبيه                                             |
| `omniroute_set_routing_strategy`   | `write:combos`                       | تحديث استراتيجية المجموعة في وقت التشغيل (أولوية/موزونة/تلقائية/إلخ.)                              |
| `omniroute_set_resilience_profile` | `write:resilience`                   | تطبيق إعداد مسبق للمرونة: `aggressive` / `balanced` / `conservative`                               |
| `omniroute_test_combo`             | `execute:completions`, `read:combos` | اختبار مباشر لكل مزوّد في مجموعة باستخدام استدعاء فعلي للخدمة الخارجية                              |
| `omniroute_get_provider_metrics`   | `read:health`                        | مقاييس لكل مزوّد، تشمل زمن الاستجابة p50/p95/p99 وحالة قاطع الدائرة                                 |
| `omniroute_best_combo_for_task`    | `read:combos`, `read:health`         | التوصية بمجموعة حسب نوع المهمة مع قيود الميزانية وزمن الاستجابة                                    |
| `omniroute_explain_route`          | `read:health`, `read:usage`          | شرح سبب توجيه طلب إلى مزوّد معين (عوامل التقييم + البدائل الاحتياطية)                               |
| `omniroute_get_session_snapshot`   | `read:usage`                         | لقطة كاملة للجلسة: التكلفة، والرموز، وأبرز النماذج/المزوّدين، والأخطاء، وحارس الميزانية             |
| `omniroute_db_health_check`        | `read:health`, `write:resilience`    | تشخيص انحراف قاعدة البيانات (وإصلاحه تلقائيًا اختياريًا)، مثل مراجع المجموعات المعطّلة/الصفوف اليتيمة |
| `omniroute_sync_pricing`           | `pricing:write`                      | مزامنة بيانات التسعير من مصادر خارجية (LiteLLM)؛ يدعم `dryRun`                                     |

## أدوات التخزين المؤقت (2)

| الأداة                  | النطاقات      | الوصف                                                                       |
| :---------------------- | :------------ | :-------------------------------------------------------------------------- |
| `omniroute_cache_stats` | `read:cache`  | إحصاءات ذاكرة التخزين الدلالية، وذاكرة تخزين المطالبات، ومنع تكرار العمليات |
| `omniroute_cache_flush` | `write:cache` | مسح ذاكرة التخزين المؤقت بالكامل أو حسب التوقيع/النموذج                     |

## أدوات الضغط (13)

| أداة                                | النطاقات            | وصف                                                                                                                           |
| :---------------------------------- | :------------------ | :---------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | إعدادات الضغط وملخص التحليلات وإحصائيات ذاكرة التخزين المؤقت (بما في ذلك بيانات تعريف `analytics.mcpDescriptionCompression` ) |
| `omniroute_compression_configure`   | `write:compression` | تكوين وضع الضغط، والعتبة، ونسبة الهدف، والحفاظ على موجه النظام، وتبديل ضغط وصف MCP                                            |
| `omniroute_set_compression_engine`  | `write:compression` | اختر المحرك النشط (off/caveman/rtk/stacked) وكثافة Caveman/RTK                                                                |
| `omniroute_list_compression_combos` | `read:compression`  | قم بإدراج مجموعات الضغط المسماة وخطوط أنابيب المحرك الخاصة بها                                                                |
| `omniroute_compression_combo_stats` | `read:compression`  | التحليلات مجمعة حسب مجموعة الضغط والمحرك                                                                                      |
| `omniroute_ccr_store`               | `write:compression` | قم بتخزين المحتوى المعزول للمتصل في مخزن CCR المحدود بالذاكرة وإرجاع علامة بالإضافة إلى مرجع `ccr://`                         |
| `omniroute_ccr_retrieve`            | `read:compression`  | استرجع محتوى CCR بالكامل أو باستخدام أوضاع الرأس والذيل والخطوط وgrep والإحصائيات                                             |
| `omniroute_ccr_inspect`             | `read:compression`  | فحص بيانات تعريف CCR المملوكة للمتصل دون إرجاع المحتوى                                                                        |
| `omniroute_ccr_list`                | `read:compression`  | قم بإدراج البيانات الوصفية المرقّمة لكتل CCR المملوكة للمتصل                                                                   |
| `omniroute_ccr_delete`              | `write:compression` | حذف كتلة CCR المملوكة للمتصل                                                                                                  |
| `omniroute_ccr_stats`               | `read:compression`  | قم بالإبلاغ عن استخدام الذاكرة على مستوى المتصل، وعدادات دورة الحياة، وحدود المتجر                                            |
| `omniroute_rtk_discover`            | `read:compression`  | اكتشف الضوضاء المتكررة في عينات مخرجات RTK التي تم الاشتراك فيها                                                              |
| `omniroute_rtk_learn`               | `read:compression`  | قم بإنشاء مسودة مرشح RTK قابلة للمراجعة من عينات الاشتراك                                                                     |

تستخدم إدخالات CCR متجرًا من مستويين: طبقة ساخنة في الذاكرة مدعومة، في أوقات تشغيل محلية غير سحابية، بواسطة طبقة SQLite متينة (`ccr_blocks`، قيد التشغيل افتراضيًا) بحيث تظل الكتلة على قيد الحياة بعد الإخلاء أو إعادة التشغيل حتى ينفد TTL الخاص بها — باستثناء الكتل التي تزيد عن 512 KB وأوقات التشغيل السحابية و `COMPRESSION_CCR_DURABLE_STORE=false`، والتي تظل في الذاكرة فقط. الكتابة الدائمة هي أفضل جهد: يتم إسقاطها بينما تكون 1000 عملية كتابة معلقة بالفعل، ويتم تسجيل عملية كتابة SQLite الفاشلة، ولا تتم إعادة المحاولة، بحيث يتم فقدان هذه الكتلة عند إعادة التشغيل. تقتصر كل كتلة على 2 MiB، وكل مدير على 16 MiB، والمتجر العالمي على 64 MiB. الإدخالات الافتراضية هي TTL على مدار 24 ساعة (بحد أقصى سبعة أيام). يقتصر استرجاع MCP الكامل على 256 KiB؛ تظل الكتل الأكبر متاحة من خلال الوضعين ranged و grep. يتم عزل التخزين والاسترجاع والإدراج والفحص والحذف والإحصائيات بواسطة مفتاح API المعتمد. تحتوي سجلات التدقيق على بيانات تعريف الحجم والتجزئة، وليس المحتوى أبدًا. التفاصيل التي تواجه المشغل (العلامتان، ومتطلبات العميل الأساسية، و `codemode:false`، والنطاقات لكل أداة، وترقيم الصفحات، ومصفوفة التشخيص) موجودة في [Compression Engines → Prequirements / دليل المشغل](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

تقارير `omniroute_compression_status` عن ضغط وصف MCP بشكل منفصل ضمن `analytics.mcpDescriptionCompression`. هذه القيم عبارة عن تقديرات لحجم البيانات الوصفية لأوصاف قائمة MCP (`tools` و `prompts` و `resources` و `resourceTemplates`) ؛ فهي ليست إيصالات استخدام للموفر ويتم تمييزها بـ `source: "mcp_metadata_estimate"`.

### MCP عامل تصفية شجرة إمكانية الوصول (الإصدار 3.8.0)

بشكل منفصل عن أدوات الضغط المذكورة أعلاه، يتضمن OmniRoute مرشحًا لمرحلة ما بعد التنفيذ يقوم بضغط ملف** نتائج الأداة** من أدوات MCP browser/accessibility قبل إعادتها إلى الوكيل. هذا الفلتر ليس في حد ذاته أداة — بل يتم تشغيله بشفافية على أي نتيجة أداة تحتوي على شجرة إمكانية الوصول المطولة أو نص لقطة المتصفح (≥ 2000 chars).

السلوكيات الرئيسية:

- طي ≥ 30 سطرًا شقيقًا متكررًا متتاليًا في ملخص ذيل + للرأس
- يحافظ على مراسي `[ref=eXX]` المطلوبة بواسطة Playwright/computer-use
- يقتطع بشدة النص الكبير الحجم (> 50000 حرف) باستخدام تلميح تنقل
- التوفير المتوقع:** 60-80%** على حمولات لقطة المتصفح

التكوين: `compression.mcpAccessibility` في الإعدادات العامة (الترحيل 056). التنفيذ : `open-sse/services/compression/engines/mcpAccessibility/`. المستندات الكاملة: [محركات الضغط — MCP مرشح شجرة إمكانية الوصول](../compression/COMPRESSION_ENGINES.md#mcp-accessibility-tree-filter).

راجع [محركات الضغط](../compression/COMPRESSION_ENGINES.md) [وضغط RTK](../compression/RTK_COMPRESSION.md) للتعرف على نموذج ضغط وقت التشغيل وراء هذه الأدوات.

## أدوات 1Proxy (3)

| الأداة                      | النطاقات       | الوصف                                                                                   |
| :-------------------------- | :------------- | :-------------------------------------------------------------------------------------- |
| `omniroute_oneproxy_fetch`  | `read:proxies` | جلب وكلاء مجانيين من سوق 1proxy (مرشحات البروتوكول/البلد/الجودة/الحد)                   |
| `omniroute_oneproxy_rotate` | `read:proxies` | الحصول على الوكيل المتاح التالي وفقًا للاستراتيجية (`random` / `quality` / `sequential`) |
| `omniroute_oneproxy_stats`  | `read:proxies` | إحصاءات المجموعة وحالة المزامنة والتوزيع حسب البروتوكول والبلد                          |

## أدوات الذاكرة (3)

مُعرَّفة في `open-sse/mcp-server/tools/memoryTools.ts`. تُفرض المصادقة/النطاق من خلال مسار نطاق MCP القياسي.

| الأداة                    | النطاقات       | الوصف                                                                                     |
| :------------------------ | :------------- | :---------------------------------------------------------------------------------------- |
| `omniroute_memory_search` | `read:memory`  | البحث في الذكريات حسب الاستعلام / النوع / مفتاح API مع فرض ميزانية الرموز                 |
| `omniroute_memory_add`    | `write:memory` | إضافة إدخال ذاكرة جديد (`factual` / `episodic` / `procedural` / `semantic`)               |
| `omniroute_memory_clear`  | `write:memory` | مسح الذكريات الخاصة بمفتاح API، مع إمكانية التصفية حسب النوع أو الطابع الزمني `olderThan` |

## أدوات المهارات (4)

مُعرَّفة في `open-sse/mcp-server/tools/skillTools.ts`. ومدعومة بواسطة `src/lib/skills/registry` + `src/lib/skills/executor`.

| الأداة                        | النطاقات         | الوصف                                                                         |
| :---------------------------- | :--------------- | :---------------------------------------------------------------------------- |
| `omniroute_skills_list`       | `read:skills`    | سرد المهارات المسجّلة مع تصفية اختيارية حسب مفتاح API أو الاسم أو حالة التفعيل |
| `omniroute_skills_enable`     | `write:skills`   | تفعيل مهارة محددة أو تعطيلها حسب المعرّف                                       |
| `omniroute_skills_execute`    | `execute:skills` | تنفيذ مهارة باستخدام المدخلات المقدمة وإرجاع سجل التنفيذ                      |
| `omniroute_skills_executions` | `read:skills`    | سرد سجل عمليات تنفيذ المهارات الأخيرة                                         |

## مصدر سياق Notion (6)

مُعرَّف في `open-sse/mcp-server/tools/notionTools.ts`. يُخزَّن الرمز المميز في جدول `key_value` عبر `src/lib/db/notion.ts`. يوجد عميل REST في `src/lib/notion/api.ts`. وتوجد واجهة API للإعدادات في `src/app/api/settings/notion/route.ts`. وتوجد واجهة لوحة المعلومات في `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx`.

قم بتهيئة رمز تكامل Notion المميز من علامة تبويب **مصادر السياق** في لوحة معلومات نقطة النهاية، أو عبر واجهة REST API:

```bash
# تعيين الرمز المميز
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token": "ntn_..."}'

# التحقق من الحالة
curl http://localhost:20128/api/settings/notion

# قطع الاتصال
curl -X DELETE http://localhost:20128/api/settings/notion
```

| الأداة                       | النطاقات       | الوصف                                                                 |
| :--------------------------- | :------------- | :-------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | البحث النصي الكامل عبر جميع الصفحات وقواعد البيانات                   |
| `notion_get_page`            | `read:notion`  | الحصول على صفحة حسب المعرّف مع خصائصها                                 |
| `notion_list_block_children` | `read:notion`  | سرد الكتل الفرعية لصفحة أو كتلة                                       |
| `notion_query_database`      | `read:notion`  | الاستعلام عن قاعدة بيانات باستخدام المرشحات والترتيبات وتقسيم الصفحات |
| `notion_get_database`        | `read:notion`  | الحصول على مخطط قاعدة البيانات حسب المعرّف                             |
| `notion_append_blocks`       | `write:notion` | إلحاق كتل فرعية بكتلة أصلية (بحد أقصى 100 لكل طلب)                    |

## أدوات كتالوج مهارات الوكلاء (3)

مُعرَّفة في `open-sse/mcp-server/tools/agentSkillTools.ts`. ومدعومة بواسطة `src/lib/agentSkills/catalog`. تتيح هذه الأدوات لعملاء MCP والوكلاء الخارجيين الوصول إلى كتالوج توثيق مهارات الوكلاء الذي يضم 45 إدخالًا. النطاق: `read:catalog`.

| الأداة                            | النطاقات       | الوصف                                                                                                                                                                    |
| :-------------------------------- | :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | `read:catalog` | تسرد جميع مهارات الوكلاء البالغ عددها 45 مع مرشحات اختيارية لـ `category` ‏(api\|cli) و`area`؛ وتُرجع البيانات الوصفية + التغطية                                          |
| `omniroute_agent_skills_get`      | `read:catalog` | تجلب البيانات الوصفية الكاملة + محتوى SKILL.md لمهارة واحدة باستخدام `id` القياسي                                                                                        |
| `omniroute_agent_skills_coverage` | `read:catalog` | إحصاءات التغطية: عدد مهارات API البالغ عددها 23، ومهارات CLI البالغ عددها 21، ومهارة الإعداد الواحدة التي لديها ملفات SKILL.md في نظام الملفات مقارنةً بإجماليات الكتالوج |

راجع [AGENT-SKILLS.md](./AGENT-SKILLS.md) للاطلاع على الكتالوج الكامل وكيفية استخدام الوكلاء الخارجيين له.

## أطر العمل ذات الصلة (v3.8.0)

إن مخزون أدوات MCP أعلاه (110 أدوات فريدة، محسوبة بواسطة `countUniqueMcpTools()`) مخصّص عمدًا
لعمليات التوجيه/التخزين المؤقت/الضغط/الذاكرة/المهارات/الوكيل/مصدر السياق في وقت التشغيل. يُشحن إطارا عمل
متجاوران إلى جانب خادم MCP في v3.8.0، وقد جرى توثيقهما بصورة منفصلة:

### الوكلاء السحابيون

الوكلاء السحابيون هم وكلاء برمجة بالذكاء الاصطناعي يعملون خارج العملية (codex-cloud، cursor-cloud، devin، jules)، وقد دُمجوا في
OmniRoute من خلال نموذج الاتصال نفسه المستخدم لموفري LLM. ويُتاحون عبر
واجهة REST خاصة بهم (`/api/v1/agents/*`)، وهم **ليسوا** جزءًا من كتالوج أدوات MCP
— ولا يستهلك استدعاء وكيل سحابي نطاق MCP.

- التنفيذ: `src/lib/cloudAgent/` ‏(`registry.ts`، `agents/codex.ts`، `agents/cursor.ts`، `agents/devin.ts`، `agents/jules.ts`).
- دورة الحياة: `createTask`، `getStatus`، `approvePlan`، `sendMessage`، `listSources`.
- التوثيق: [docs/frameworks/CLOUD_AGENT.md](./CLOUD_AGENT.md).

### حواجز الحماية

حواجز الحماية هي مرشحات تسبق التنفيذ أو تليه (vision-bridge، pii-masker، prompt-injection)
وتُطبَّق داخل مسار المحادثة. تعمل هذه المرشحات قبل الوصول إلى طبقة أداة/مسار MCP
وتُصدر انتهاكات منظَّمة إلى مسار التدقيق؛ ولا يجري استدعاؤها كأدوات MCP.

- التنفيذ: `src/lib/guardrails/`.
- التوثيق: [docs/security/GUARDRAILS.md](../security/GUARDRAILS.md).

عند تصحيح أخطاء استدعاء MCP يبدو محظورًا، تحقّق من كلٍ من سجل تدقيق MCP
(إدخالات `scope_denied:*`) ومسار تدقيق حواجز الحماية — فقد يُرفض الطلب بواسطة
حاجز حماية **قبل** أن يصل أصلًا إلى طبقة فرض نطاق MCP.

---

## نقاط نهاية REST API

| نقطة النهاية           | الطريقة               | الوصف                                                                                                | المصادقة             |
| :--------------------- | :-------------------- | :--------------------------------------------------------------------------------------------------- | :------------------- |
| `/api/mcp/status`      | `GET`                 | حالة الخادم: نبضات البقاء، وحالة نقل HTTP، وملخص نشاط التدقيق                                        | الإدارة (جلسة/مسؤول) |
| `/api/mcp/tools`       | `GET`                 | كتالوج الأدوات (الاسم، والوصف، والنطاقات، والمرحلة، ونقاط النهاية المصدرية)                          | الإدارة              |
| `/api/mcp/sse`         | `GET` / `POST`        | نقطة نهاية نقل SSE (مقيّدة بواسطة `mcpEnabled` + ‏`mcpTransport === "sse"`)                           | مفتاح API + النطاقات |
| `/api/mcp/stream`      | `POST`/`GET`/`DELETE` | نقل HTTP قابل للتدفق (يستخدم ترويسة `mcp-session-id`؛ وينهي `DELETE` الجلسة)                         | مفتاح API + النطاقات |
| `/api/mcp/audit`       | `GET`                 | إدخالات سجل التدقيق من `mcp_tool_audit` (المرشحات: `limit`، `offset`، `tool`، `success`، `apiKeyId`) | الإدارة              |
| `/api/mcp/audit/stats` | `GET`                 | إحصاءات تدقيق مجمّعة (`totalCalls`، `successRate`، `avgDurationMs`، أكثر الأدوات استخدامًا)            | الإدارة              |

ملفات المصدر: `src/app/api/mcp/{status,tools,sse,stream,audit,audit/stats}/route.ts`.

يُحظر كلٌ من نقلي SSE وHTTP القابل للتدفق حتى يجري تمكين خادم MCP في الإعدادات (`mcpEnabled`) وتحديد `mcpTransport` المناسب. وإذا تم إعداد وسيلة النقل الخاطئة، يُرجع المسار HTTP 400 مع تلميح لتبديل الإعدادات.

---

## المصادقة والنطاقات

تقوم مكالمات أداة MCP بقراءة سلاسل النطاق من المتصل. يعد هذا الاختيار واحدًا من ثلاث مساحات أسماء مستقلة. التمريرة من أحد المدققين ليست تمريرة من الآخرين. القواعد هي [مساحات أسماء النطاق الثلاثة](#three-scope-namespaces). كتالوج الأدوات هو [نطاقات أداة MCP](#mcp-tool-scopes).

### ثلاثة مساحات أسماء النطاق

`manage` على مفتاح API ، `read:compression` على أداة MCP ، و `read` على رمز وصول `oma_live_…` هي ثلاث منح مختلفة. المتصلون الذين يرسلون رمز وصول `read` إلى مسار إدارة متحور يحصلون على HTTP 403 `Access token scope 'read' is insufficient; 'write' required.` وهذه المرتبة هي `scopeSatisfies`. لا يستشير جدول MCP ، ولا يستشيره مطابق MCP.

| مساحة الاسم       | بيانات الاعتماد                                                            | فاحص                 | تمريرة تسمح                                       |
| :---------------- | :------------------------------------------------------------------------- | :------------------- | :------------------------------------------------ |
| إدارة مفتاح API   | `api_keys.scopes`                                                          | `hasManageScope`     | إدارة REST لهذا المفتاح الحامل                    |
| المضافة مفتاح API | نفس المصفوفة، سلسلة واحدة بالضبط                                           | المساعد المسمى أدناه | فقط تلك القدرة واحدة                              |
| نطاقات أداة MCP   | نفس المصفوفة، وإلا MCP `_meta` (HTTP/SSE فقط)، وإلا `OMNIROUTE_MCP_SCOPES` | `scopeMatches`       | هذه الأداة، بمجرد تفعيل التنفيذ                   |
| رمز الوصول        | `oma_live_…`                                                               | `scopeSatisfies`     | مسار الإدارة الذي يتطلب أسلوبه ومساره تلك المرتبة |

تتم تغطية عملية سك كل بيانات الاعتماد في [مصادقة الإدارة](../guides/MANAGEMENT-AUTH.md).

#### نطاقات مفتاح API

مجموعة `api_keys.scopes` واحدة تغذي وظيفتين. يستخدمون وظائف مختلفة.

**إدارة REST.** `manage` و `admin` هما أعضاء `MANAGEMENT_API_KEY_SCOPES` (`src/shared/constants/managementScopes.ts`). `hasManageScope` هو ما يسمح بطرق الإدارة لهذا المفتاح. `admin` قادر على الإدارة على تلك المسارات. الكلمة `admin` هنا ليست رتبة رمز الوصول ولا تتوسع إلى نطاقات أداة MCP.

**سلاسل مضافة.** كل واحد هو اختبار دقيق للعضوية، وكل واحد يبقى خارج `MANAGEMENT_API_KEY_SCOPES`.

| نِطَاق                           | تمريرة تسمح                                                                                                                                                       |
| :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mcp:connect`                  | اقتطاع `/api/mcp/` LOCAL_ONLY فقط (`hasMcpConnectOrManageScope`) بدون استرجاع. لا يزال المفتاح الذي يحتوي على `manage` أو `admin` يمر بهذا الاقتطاع.              |
| `self:usage`                   | `GET /api/v1/me/status` لهذا المفتاح (`src/app/api/v1/me/status/route.ts`). يضيف `POST /api/keys` هذا النطاق عند الإنشاء (`normalizeSelfServiceScopesForCreate`). |
| `self:account-quota`           | حصص الحساب الأولية داخل حمولة الحالة تلك (`src/lib/usage/apiKeySelfService.ts`). لا يزال مسار الحالة يتطلب `self:usage`.                                          |
| `policy:bypass-provider-quota` | تتخطى استدعاءات الاستدلال لهذا المفتاح سياسة حصة الموفر (`hasProviderQuotaBypassScope` in `src/sse/handlers/chat.ts`).                                            |

#### مطابقة

الكتالوج هو الجدول الموجود ضمن [نطاقات أداة MCP](#mcp-tool-scopes). لا تعامل `MCP_SCOPE_LIST` في `src/shared/constants/mcpScopes.ts` على أنه هذا الكتالوج: فهو المجموعة الفرعية الأصلية المكتوبة. تعلن الأدوات اللاحقة عن نطاقات أخرى بجانبه (`read:notion`، `read:skills`، `read:local-corpus`، وبقية الجدول).

`evaluateToolScopes` في `open-sse/mcp-server/scopeEnforcement.ts` يسمح بإجراء مكالمة عندما يتطابق كل نطاق مطلوب مع بعض النطاق الممنوح:

- `*` يطابق كل النطاق المطلوب.
- النطاق الممنوح الذي ينتهي بـ `*` يطابق النطاق المطلوب الذي يبدأ بالبادئة قبل النجمة. `read:*` يطابق `read:compression`.
- يتطابق كل النطاق الممنوح الآخر مع السلسلة المطلوبة المتطابقة فقط.

المفتاح الذي نطاقاته `["manage"]` يفشل `scopeMatches` لـ `read:compression`. يفشل نفس الاستدعاء لـ `admin` `mcp:connect` و `read` و `write` عندما تكون هذه هي السلاسل الوحيدة الممنوحة. لا يوجد تسلسل هرمي بين نطاقات أداة MCP خارج نطاق `*` اللاحق.

`OMNIROUTE_MCP_ENFORCE_SCOPES=true` يتيح التنفيذ عالميًا (الافتراضي `false`). يكون التنفيذ إلزاميًا أيضًا عندما يحل HTTP/SSE نطاقات المفتاح من `authInfo` ويفتقر المفتاح إلى `manage` أو `admin`، بما في ذلك الطلبات المقدمة عبر الاسترجاع. في التدفقات المتبقية، تتحكم العلامة العامة في ما إذا كان `evaluateToolScopes` سيتحقق من الكتالوج أم لا. يقوم HTTP/SSE بربط `api_keys.scopes` الخاص بمفتاح Bearer بـ `authInfo` بشكل مستقل عن تلك العلامة (راجع [ربط نطاق HTTP لكل مفتاح](#per-key-http-scope-binding-7895) ). عندما لا يتم حل أي نطاقات رئيسية، تنتقل المجموعة الممنوحة إلى MCP `_meta` (يتم تكريمها فقط للمتصلين HTTP/SSE ، داخل سياق HTTP auth؛ يتم تجاهل `_meta` الخاص بمتصل stdio لأن العميل يتحكم فيه ولا يحمل هوية لكل متصل)، ثم `OMNIROUTE_MCP_SCOPES`.

#### نطاقات رمز الوصول

رموز `oma_live_…` (`src/lib/accessTokens/scopes.ts`) تحمل `read` أو `write` أو `admin`. `scopeSatisfies` هي رتبة: `admin` يغطي `write` و `read`، و `write` يغطي `read`. النطاقات غير المعروفة لا تغطي شيئًا.

`evaluateAccessTokenAuth` (`src/server/authz/accessTokenAuth.ts`) يقارن هذه الرتبة مع `inferRequiredScope` (`src/server/authz/accessScopes.ts`):

- تتطلب `GET` و `HEAD` و `OPTIONS` `read`.
- كل طريقة أخرى تتطلب `write`.
- تتطلب المسارات في `ADMIN_SCOPE_PREFIXES` `admin` لكل طريقة. `/api/mcp` موجود في تلك القائمة، لذلك لا يزال رمز الوصول `write` غير قادر على الاتصال بسطح MCP HTTP.
- تتطلب المسارات في `ADMIN_MUTATION_PREFIXES` `admin` فقط للطفرات.
- تتطلب المسارات في `ADMIN_MUTATION_EXACT_PATHS` (`/api/settings`, `/api/settings/require-login`) `admin` للطفرات فقط، وعلى هذا المسار المحدد فقط — تحتفظ مسارات `/api/settings/*` الفرعية الأخرى `write`.

`PATCH /api/keys/{id}` عبارة عن طفرة وليست موجودة في قوائم الإدارة هذه، لذا يتلقى الرمز المميز `read` 403 `Access token scope 'read' is insufficient; 'write' required.` يفي رمز الوصول `write` أو `admin` بهذا المسار. تأخذ لوحة المعلومات JWT ورمز معرف الآلة CLI للاسترجاع ومفتاح API مع `manage` أو `admin` فروعًا أخرى ولا يتم تضييقها بهذا الترتيب.

رمز الوصول الذي يمرر `scopeSatisfies` لـ `/api/mcp` قام بمسح بوابة الإدارة فقط. لا تزال استدعاءات الأدوات تعمل على تشغيل `scopeMatches` مقابل نطاقات مفاتيح واجهة برمجة التطبيقات (API). رتبة رمز الوصول ليست مدخلاً إلى `scopeMatches`.

### نطاقات أداة MCP

يتم تنفيذ النطاق بشكل مركزي في `open-sse/mcp-server/scopeEnforcement.ts`. تتطلب كل أداة نطاقات محددة:

| نِطَاق                  | أدوات                                                                                                                                                                         |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `read:health`         | `get_health`, `get_provider_metrics`, `simulate_route`, `explain_route`, `best_combo_for_task`, `db_health_check`                                                             |
| `read:combos`         | `list_combos`, `get_combo_metrics`, `simulate_route`, `best_combo_for_task`, `test_combo`                                                                                     |
| `write:combos`        | `switch_combo`, `set_routing_strategy`                                                                                                                                        |
| `read:quota`          | `check_quota`                                                                                                                                                                 |
| `read:usage`          | `cost_report`, `get_session_snapshot`, `explain_route`                                                                                                                        |
| `read:models`         | `list_models_catalog`                                                                                                                                                         |
| `execute:completions` | `route_request`, `test_combo`                                                                                                                                                 |
| `execute:search`      | `web_search`, `x_search`, `web_fetch`                                                                                                                                         |
| `write:budget`        | `set_budget_guard`                                                                                                                                                            |
| `write:resilience`    | `set_resilience_profile`, `db_health_check`                                                                                                                                   |
| `pricing:write`       | `sync_pricing`                                                                                                                                                                |
| `read:cache`          | `cache_stats`                                                                                                                                                                 |
| `write:cache`         | `cache_flush`                                                                                                                                                                 |
| `read:compression`    | `compression_status`, `list_compression_combos`, `compression_combo_stats`                                                                                                    |
| `write:compression`   | `compression_configure`, `set_compression_engine`                                                                                                                             |
| `read:proxies`        | `oneproxy_fetch`, `oneproxy_rotate`, `oneproxy_stats`                                                                                                                         |
| `read:notion`         | `notion_search`, `notion_get_page`, `notion_list_block_children`, `notion_query_database`, `notion_get_database`                                                              |
| `write:notion`        | `notion_append_blocks`                                                                                                                                                        |
| `read:memory`         | `memory_search`                                                                                                                                                               |
| `write:memory`        | `memory_add`, `memory_clear`                                                                                                                                                  |
| `read:skills`         | `skills_list`, `skills_executions`                                                                                                                                            |
| `write:skills`        | `skills_enable`                                                                                                                                                               |
| `execute:skills`      | `skills_execute`                                                                                                                                                              |
| `read:catalog`        | `agent_skills_list`, `agent_skills_get`, `agent_skills_coverage`                                                                                                              |
| `read:tools`          | `omniroute_tool_search`                                                                                                                                                       |
| `read:radar`          | `omniroute_radar_catalog`                                                                                                                                                     |
| `read:gamification`   | `gamification_profile`, `gamification_rank`, `gamification_leaderboard`, `gamification_badges`, `gamification_servers`, `gamification_anomalies`                              |
| `write:gamification`  | `gamification_invite`, `gamification_transfer`                                                                                                                                |
| `read:plugins`        | `plugin_list`, `plugin_executions`                                                                                                                                            |
| `write:plugins`       | `plugin_scan`, `plugin_install`, `plugin_uninstall`, `plugin_activate`, `plugin_deactivate`, `plugin_configure`                                                               |
| `read:obsidian`       | 13 أداة قراءة — `obsidian_list_vault`, `obsidian_read_note`, `obsidian_search_simple`, `obsidian_search_structured`, `obsidian_get_periodic_note`, `obsidian_sync_status`,... |
| `write:obsidian`      | 9 أدوات الكتابة — `obsidian_write_note`, `obsidian_append_note`, `obsidian_patch_note`, `obsidian_move_note`, `obsidian_delete_note`, `obsidian_sync_trigger`, ...            |
| `read:local-corpus`   | `local_corpus_search`, `local_corpus_read`, `local_corpus_status`                                                                                                             |

نطاقات أحرف البدل مدعومة: `read:*` يمنح جميع نطاقات القراءة، و `*` يمنح الوصول الكامل.

### قدرة المسار الضيق `mcp:connect` — (#7895)

يتطلب الوصول إلى نقل HTTP/SSE MCP (`/api/mcp/*`) من الاسترجاع الخارجي أو LAN الموثوق به اقتطاع `/api/mcp/` LOCAL_ONLY (راجع `docs/security/ROUTE_GUARD_TIERS.md`). تاريخيًا، لا يقبل هذا الاقتطاع سوى مفتاح `manage`/`admin` -scope API الكامل — واسع جدًا بالنسبة للمتصل الذي يحتاج فقط إلى التحدث MCP. يقوم `src/shared/constants/managementScopes.ts` الآن بتصدير `MCP_CONNECT_SCOPE = "mcp:connect"`: نطاق إضافي ضيق (نفس سابقة `SELF_USAGE_SCOPE`) يسمح ONLY بتجاوز `/api/mcp/` في `src/server/authz/policies/management.ts` — ولا يمنح أي وصول آخر إلى مسار الإدارة ويتم الاحتفاظ به عمدًا OUT من `MANAGEMENT_API_KEY_SCOPES`. لا يزال المفتاح الذي يحمل `manage`/`admin` يمرر عملية الاقتطاع دون تغيير؛ `mcp:connect` هو بديل ذو امتيازات أقل للمتصلين عن بعد عبر MCP فقط، ويتم التحقق منه عبر `hasMcpConnectOrManageScope()`.

### ربط نطاق HTTP لكل مفتاح (#7895)

عبر HTTP/SSE، يقوم `open-sse/mcp-server/httpTransport.ts` الآن بحل `api_keys.scopes` الحقيقي للمتصل عبر `resolveMcpCallerAuthInfo()` (`open-sse/mcp-server/httpAuthContext.ts`) ويمرره إلى MCP SDK's `transport.handleRequest(req, { authInfo })`، لذا فإن وصول `extra.authInfo.scopes` إلى كل استدعاء أداة يعكس النطاقات الخاصة بمفتاح Bearer. `scopeEnforcement.ts`'s `resolveCallerScopeContext()` أعطى الأولوية بالفعل `authInfo` على `_meta` و `OMNIROUTE_MCP_SCOPES` env الاحتياطي — وهذا يملأ فقط المصدر الأول ذو الأولوية القصوى، والذي لم يتم تغذيته سابقًا على HTTP. عندما لا يتم حل أي مفتاح API (لا يوجد رأس، مفتاح غير صالح)، يبقى `authInfo` `undefined` وتنتقل الدقة إلى سلسلة `meta`/env الموجودة دون تغيير. ليس لدى stdio هوية لكل متصل (انظر `mcpCallerIdentity.ts`) ولا يتأثر بربط كل مفتاح — فهو يتخطى خطوة `_meta` (يتم تكريم `_meta` فقط داخل سياق HTTP auth، #15159) ويتم حله من مفتاح `OMNIROUTE_MCP_SCOPES` env وحده.

**يتم فرض التنفيذ على المتصلين HTTP/SSE ذوي النطاق الضيق بغض النظر عن `OMNIROUTE_MCP_ENFORCE_SCOPES`.** يقوم `open-sse/mcp-server/server.ts::withScopeEnforcement()` بتشغيل تطبيق النطاق لكل أداة بشكل غير مشروط (`shouldForceScopeEnforcement()` في `scopeEnforcement.ts`) عندما يقوم `resolveCallerScopeContext()` بحل `source === "authInfo"` (أي رأس تفويض HTTP حقيقي لكل مفتاح، HTTP/SSE-only) AND لا يحمل هذا المفتاح نطاق `manage`/`admin` الكامل. يؤدي هذا إلى سد الفجوة حيث يمكن للمفتاح الذي يحمل ONLY نطاق تجاوز `mcp:connect` الضيق — الموثق أعلاه على أنه لا يسمح بأي شيء سوى `/api/mcp/` LOCAL_ONLY carve-out — أن يستدعي كل أداة MCP بمجرد قيام المشغل بتمكين الوصول إلى remote/non-loopback MCP ، وذلك ببساطة لأن `OMNIROUTE_MCP_ENFORCE_SCOPES` يشحن `false` افتراضيًا. يحتفظ مفتاح `manage`/`admin` فوق HTTP والمتصلين stdio وتدفقات HTTP بدون `authInfo` لكل مفتاح بسلوك العلم العام. لا يعفي Localhost المتصل HTTP ذو نطاقات المفاتيح الضيقة من الفحص الإلزامي.

---

## متغيرات البيئة

| عامل                                    | تقصير                         | غاية                                                                                                                                                                                                                                           |
| :-------------------------------------- | :---------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BASE_URL`                    | `http://localhost:20128`      | قاعدة URL التي يستخدمها خادم MCP عند الاتصال OmniRoute الداخلي APIs                                                                                                                                                                            |
| `OMNIROUTE_API_KEY`                     | (فارغ)                        | تتم إعادة توجيه مفتاح API كـ `Authorization: Bearer` إلى مكالمات API الداخلية                                                                                                                                                                  |
| `OMNIROUTE_MCP_ENFORCE_SCOPES`          | `false` (فقط `"true"` يمكّنها) | تمكين عمليات التحقق من نطاق الأداة العالمية؛ سجل الرفض `scope_denied:<reason>`. يتم دائمًا فرض عمليات التحقق على المتصلين HTTP/SSE الذين يفتقر كل مفتاح `authInfo` إلى `manage`/`admin`، حتى عبر الاسترجاع. تستخدم التدفقات الأخرى هذه العلامة. |
| `OMNIROUTE_MCP_SCOPES`                  | (فارغ)                        | القائمة المسموح بها مفصولة بفواصل للنطاقات التي تعتبر "متاحة" افتراضيًا (تُستخدم عندما لا يقدم المتصل نطاقاته الخاصة)                                                                                                                            |
| `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS`   | (إلغاء ضبط = على)             | عند التعيين على `0/false/off/no`، يتم تعطيل ضغط وصف MCP في وقت التسجيل                                                                                                                                                                         |
| `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION` | (إلغاء ضبط = على)             | اسم مستعار بديل لنفس التبديل كما هو مذكور أعلاه                                                                                                                                                                                                |
| `OMNIROUTE_MCP_FETCH_TIMEOUT_MS`        | `10000`                       | إحباط الميزانية للإدارة الداخلية يقرأ (الصحة، المرونة، المجموعات، الحصص، الاستخدام)                                                                                                                                                            |
| `OMNIROUTE_MCP_UPSTREAM_TIMEOUT_MS`     | `60000`                       | إحباط ميزانية القفزات التي تنتظر الموفر (`route_request`، `web_search`، `web_fetch`)                                                                                                                                                           |
| `MCP_TOOL_DENY`                         | (إلغاء تعيين = بدون مرشح)     | أسماء الأدوات المفصولة بفواصل لإسقاطها من `tools/list` (تقليل أصل الأداة — انظر أدناه)                                                                                                                                                         |
| `MCP_TOOL_ALLOW`                        | (إلغاء تعيين = بدون مرشح)     | أسماء الأدوات المفصولة بفواصل للاحتفاظ بها حصريًا (وضع القائمة المسموح بها — انظر أدناه)                                                                                                                                                        |
| `DATA_DIR`                              | `~/.omniroute`                | تتم كتابة ملف نبضات القلب إلى `${DATA_DIR}/runtime/mcp-heartbeat.json`                                                                                                                                                                         |

---

## ضغط الأوصاف

يمكن لسجلات أدوات MCP والمطالبات والموارد ضغط الأوصاف وقت التسجيل/العرض لتقليل حجم بيانات التعريف المعروضة للعملاء (وبالتالي تكلفة سياق المطالبة). يوجد التنفيذ في `open-sse/mcp-server/descriptionCompressor.ts`، وهو موصول بخادم MCP عبر `compressMcpRegistryMetadata` داخل `createMcpServer()`.

- يُطبَّق الضغط على نص الوصف باستخدام مجموعة قواعد Caveman (`getRulesForContext("all", "full")`) مع استخراج الكتل المحفوظة (مقاطع التعليمات البرمجية، والكتل المسيّجة، وما إلى ذلك) بحيث لا يتغير المحتوى البنيوي.
- يمكن تبديله لكل عملية نشر عبر القيمة `compression.mcpDescriptionCompressionEnabled` في جدول إعدادات `key_value` (الافتراضي: مفعّل) — ويظهر في واجهة المستخدم باسم **التحليلات → ضغط أوصاف MCP**.
- يمكن تبديله على مستوى العملية بالكامل عبر `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS=false` أو `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION=false`.
- تُعرض الإحصاءات الآنية عبر `omniroute_compression_status` ضمن `analytics.mcpDescriptionCompression`، وتُوسم بـ `source: "mcp_metadata_estimate"` لتمييزها عن إيصالات الاستخدام الفعلية للموفّرين.

---

## أداة تقليل أصل العناصر (F4.3)

يؤدي ضغط الوصف إلى تقليص البيانات التعريفية لكل أداة؛** تخفيض أصل الأداة** وتذهب خطوة أخرى إلى الأمام من خلال تقليل عدد الأدوات التي يتم الإعلان عنها على الإطلاق. يؤدي الإعلان عن عدد أقل من الأدوات في بيان `tools/list` إلى خفض تكلفة الرمز المميز لكل طلب الذي يدفعه نموذج العميل مقابل كتالوج الأداة (ضغط "الطبقة 5"). التنفيذ عبارة عن مرشح خالص عديم الحالة في `open-sse/mcp-server/toolCardinality.ts` (`reduceToolManifest`) وموصول بحلقة التسجيل في `createMcpServer()` (`open-sse/mcp-server/server.ts`).

**الاشتراك، معطل بشكل افتراضي.** يعمل عامل التصفية فقط عند تعيين واحد على الأقل من متغيري البيئة؛ مع عدم وجود أي مجموعة، يتم الإعلان عن جميع الأدوات الـ 129 دون تغيير.

| عامل             | وضع                                                                                                  |
| :--------------- | :--------------------------------------------------------------------------------------------------- |
| `MCP_TOOL_DENY`  | القائمة السوداء — لأسماء الأدوات المفصولة بفواصل والتي يتم إسقاطها دائمًا من `tools/list`             |
| `MCP_TOOL_ALLOW` | السماح بقائمة أسماء الأدوات — المفصولة بفواصل؛ هؤلاء فقط يبقون على قيد الحياة، ويتم إسقاط كل شيء آخر |

`deny` لها الأولوية على `allow`. يتم فصل الأسماء بفواصل، ويتم اقتطاعها، ويتم تجاهل الإدخالات الفارغة. أمثلة:

```bash
# Drop two tools from the catalog
MCP_TOOL_DENY="omniroute_get_health,omniroute_list_combos" omniroute --mcp

# Announce only the routing + quota tools (allow-list mode)
MCP_TOOL_ALLOW="omniroute_route_request,omniroute_check_quota" omniroute --mcp
```

**كيف تتم إزالة الأدوات التي تمت تصفيتها:** التسجيل ينجح دائما؛ الأداة التي يرفضها ملف التعريف هي `.disable()` d على مقبض MCP SDK ، لذلك لا تظهر أبدًا في `tools/list` ولكن تظل الأسلاك سليمة ( enable/disable نظيف، بدون إعادة تسجيل). محلل ملف التعريف هو `readMcpToolProfileFromEnv(process.env)`، والذي يُرجع `null` (بدون تصفية) عندما يكون كلا vars فارغًا.

يدعم شكل `ToolProfile` الأكثر ثراءً خلف `reduceToolManifest` أيضًا تصفية تقاطع النطاق (`allowScopes`، مع مطابقة أحرف البدل `read:*` -style ) وغطاء `maxTools` الحتمي، لكن هذين المقبضين يحتاجان إلى البيان الكامل في وقت التسجيل وهما** لا** يتم الكشف عنها من خلال متغيرات البيئة اليوم (خطاف `tools/list` -level عبارة عن متابعة متعقبة). يتوفر `estimateManifestTokens()` لمقارنة تكلفة الرمز المميز قبل التخفيض وبعده.

---

## نبض تشغيل وقت التنفيذ

يحفظ نقل stdio حالة النشاط في `${DATA_DIR}/runtime/mcp-heartbeat.json` كل 5 ثوانٍ. تقرأ لوحة المعلومات (`/api/mcp/status`) هذا الملف إلى جانب حالة نشاط PID لاستنتاج قيمة `online`. أما عمليات نقل HTTP فتُبلغ عن الحالة من `getMcpHttpStatus()` داخل العملية بدلًا من ذلك (دون كتابة ملف).

تحتوي لقطة نبض التشغيل على:

```json
{
  "pid": 12345,
  "startedAt": "2026-05-13T12:34:56.000Z",
  "lastHeartbeatAt": "2026-05-13T12:35:01.000Z",
  "version": "1.8.1",
  "transport": "stdio",
  "scopesEnforced": false,
  "allowedScopes": [],
  "toolCount": 110
}
```

---

## تسجيل التدقيق

تُسجَّل كل عملية استدعاء لأداة في جدول SQLite ‏`mcp_tool_audit` بواسطة `open-sse/mcp-server/audit.ts`:

- اسم الأداة، والوسائط (مجزّأة/مقتطعة وفقًا لقيمة `auditLevel` الخاصة بكل أداة)، والنتيجة
- المدة بالمللي ثانية، وعلامة النجاح/الفشل، ورسالة الخطأ (عند انطباق ذلك)
- تجزئة مفتاح API، والطابع الزمني
- تُسجَّل حالات رفض النطاق بصيغة `scope_denied:<reason>` مع قائمة النطاقات المفقودة

استخدم لوحة المعلومات أو نقطتي نهاية REST ‏`/api/mcp/audit` و`/api/mcp/audit/stats` لفحص الاستدعاءات الحديثة.

---

## الملفات

| الملف                                                                    | الغرض                                                                  |
| :----------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| `open-sse/mcp-server/server.ts`                                          | مصنع خادم MCP، ونقطة دخول stdio، وتسجيلات الأدوات محددة النطاق         |
| `open-sse/mcp-server/httpTransport.ts`                                   | نقل SSE + Streamable HTTP (إدارة الجلسات)                              |
| `open-sse/mcp-server/scopeEnforcement.ts`                                | تقييم نطاق الأدوات وتحديد هوية المستدعي                                |
| `open-sse/mcp-server/audit.ts`                                           | تسجيل تدقيق استدعاءات الأدوات (`mcp_tool_audit`)                       |
| `open-sse/mcp-server/runtimeHeartbeat.ts`                                | كاتب نبضات stdio (`mcp-heartbeat.json`)                                |
| `open-sse/mcp-server/descriptionCompressor.ts`                           | ضغط الأوصاف لسجلات الأدوات / المطالبات / الموارد                       |
| `open-sse/mcp-server/schemas/tools.ts`                                   | مخططات Zod + سجل الأدوات (`MCP_TOOLS`، 45 إدخالًا)                      |
| `open-sse/mcp-server/tools/advancedTools.ts`                             | معالجات أدوات المرحلة 2 + ذاكرة التخزين المؤقت + 1proxy                |
| `open-sse/mcp-server/tools/compressionTools.ts`                          | معالجات أدوات الضغط                                                    |
| `open-sse/mcp-server/tools/memoryTools.ts`                               | تعريفات أدوات الذاكرة (3 أدوات)                                        |
| `open-sse/mcp-server/tools/skillTools.ts`                                | تعريفات أدوات المهارات (4 أدوات)                                       |
| `open-sse/mcp-server/tools/notionTools.ts`                               | تعريفات أدوات مصدر سياق Notion (6 أدوات)                               |
| `open-sse/mcp-server/tools/gamificationTools.ts`                         | تعريفات أدوات التلعيب (8 أدوات)                                        |
| `open-sse/mcp-server/tools/pluginTools.ts`                               | أدوات تسجيل المكونات الإضافية وإدارتها (8 أدوات)                       |
| `src/app/api/mcp/status/route.ts`                                        | نقطة نهاية `/api/mcp/status`                                           |
| `src/app/api/mcp/tools/route.ts`                                         | نقطة نهاية `/api/mcp/tools`                                            |
| `src/app/api/mcp/sse/route.ts`                                           | مسار نقل SSE ‏`/api/mcp/sse`                                           |
| `src/app/api/mcp/stream/route.ts`                                        | مسار نقل Streamable HTTP ‏`/api/mcp/stream`                            |
| `src/app/api/mcp/audit/route.ts`                                         | استعلام سجل التدقيق `/api/mcp/audit`                                   |
| `src/app/api/mcp/audit/stats/route.ts`                                   | مقاييس التدقيق المجمعة `/api/mcp/audit/stats`                          |
| `src/lib/notion/api.ts`                                                  | عميل Notion REST API (إعادة المحاولة، والمهلة الزمنية، وتصنيف الأخطاء) |
| `src/lib/db/notion.ts`                                                   | استمرارية رمز Notion المميز (جدول `key_value`)                         |
| `src/app/api/settings/notion/route.ts`                                   | واجهة API لإعدادات Notion ‏(GET/POST/DELETE)                           |
| `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx` | واجهة مستخدم لإدارة رمز Notion المميز                                  |
| `tests/unit/notion-api.test.ts`                                          | اختبارات عميل Notion API ‏(7)                                          |
| `tests/unit/notion-tools.test.ts`                                        | اختبارات فرض نطاق أدوات Notion ‏(10)                                   |
| `tests/unit/db/notion.test.mjs`                                          | اختبارات وحدة قاعدة بيانات Notion ‏(3)                                 |
