# Compliance & Audit (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **مصدر الحقيقة:** `src/lib/compliance/`، `src/app/api/compliance/`

تسجل OmniRoute الإجراءات الإدارية وأحداث المصادقة وتغييرات دورة حياة بيانات اعتماد الموفر واستدعاءات أداة MCP إلى جداول التدقيق المدعومة بـ SQLite. تغطي هذه الصفحة ما يتم تسجيله، ومكان وجوده، ومدة الاحتفاظ به، وكيف يمكن لمفاتيح API إلغاء الاشتراك، وكيفية الاستعلام عن البيانات.

التنفيذ موجود في `src/lib/compliance/index.ts` (T-43 — "ضوابط الامتثال") و `src/lib/compliance/providerAudit.ts`. لا يتم طرح عمليات كتابة التدقيق مطلقًا: في حالة حدوث أي فشل، يتم ابتلاع المكالمة بصمت، لذا لا يمكن أن يؤدي تسجيل التدقيق إلى قطع تدفق الطلب الرئيسي.

## ما يتم تسجيله

### أحداث التدقيق الإداري (`audit_log`)

كل استدعاء ل `logAuditEvent({ action, actor, target, details, ... })` ينتج عنه صف واحد. تتبع سلاسل الإجراء نمط `domain.verb` (أو `domain.verb.outcome`). تتضمن أنواع الإجراءات المؤكدة داخل الشجرة ما يلي:

| فعل                                  | مصدر                                                                |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

يلتقط كل إدخال `action` `actor` (الافتراضي `"system"`) و `target` `details`/`metadata` (JSON) و `ip_address` `resource_type` `status` و `request_id` و `timestamp`. يتم تنقيح المفاتيح الحساسة (`apiKey` و `accessToken` و `refreshToken` و `password` وأي شيء يطابق `*token`/`*secret`/`*apikey` وما إلى ذلك) بشكل متكرر إلى `"[redacted]"` قبل كتابة الصف.

تسجل صفوف `api_key.auth.touch` البيانات الوصفية الناجحة لمفتاح واجهة برمجة التطبيقات (API) وقراءات الاكتشاف (GET/HEAD) التي لا تصل أبدًا إلى سجل الطلب: أي مفتاح، ومتى، والمسار الطبيعي، تم دمجه وتغطية 1000 صف. يتم تخطي المفاتيح التي تحتوي على `noLog` ومفتاح البيئة. تتم إضافة عنوان IP الخاص بالمتصل ووكيل المستخدم فقط عندما تكون علامة ميزة `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` قيد التشغيل (متوقفة عن التشغيل بشكل افتراضي).

### استدعاءات أداة MCP (`mcp_tool_audit`)

كل استدعاء لأداة MCP يكتب صفًا من خلال `open-sse/mcp-server/audit.ts`. المخطط (من `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| عمود             | ملحوظات                                 |
| ---------------- | --------------------------------------- |
| `id`             | زيادة تلقائية                           |
| `tool_name`      | معرف أداة MCP                           |
| `input_hash`     | sha256 من الإدخال (لا توجد حمولة مخزنة) |
| `output_summary` | ملخص قصير ومقتطع                        |
| `duration_ms`    | وقت الجدار                              |
| `api_key_id`     | المتصل (لاغية)                          |
| `success`        | `1` / `0`                               |
| `error_code`     | رمز الخطأ الطرفي عند الفشل              |
| `created_at`     | الطابع الزمني ISO                       |

### سجلات الطلب/الاستخدام

هذه عبارة عن قياس تشغيلي عن بعد (ليس تدقيقًا إداريًا صارمًا) ولكنها تشترك في نفس مسار الاحتفاظ:

- `usage_history` — تجميع الاستخدام لكل طلب
- `call_logs` — سجل كامل لكل طلب (يخضع لغطاء الصف، انظر أدناه)
- سجل مرور وكيل `proxy_logs` — (يخضع لغطاء الصف)
- سجل الطلبات التفصيلي القديم `request_detail_logs` — (لا يزال يتم تقليمه إذا كان موجودًا)

## مخطط التخزين

يُنشأ `audit_log` بشكل مؤجل بواسطة `ensureAuditLogSchema()` عند أول استخدام:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

تُنشأ الفهارس على `timestamp` و`action` و`actor` و`resource_type`
و`status` و`request_id`. وتُضاف الأعمدة المفقودة في قواعد البيانات القديمة عبر
`ALTER TABLE` عند الحاجة.

## الاحتفاظ والتنظيف

عناصر التحكم في البيئة للاحتفاظ بالسجل وحدود الصفوف هي:

| البيئة فار                  | تقصير    | ينطبق على                                        |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | تقليم غطاء الصف لـ `call_logs`                   |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | تقليم غطاء الصف لـ `proxy_logs`                  |

يستخدم كل من بدء التشغيل وتنظيف سجل الاستخدام المجدول `retention.usageHistory`، ويتم توسيعه حسب الحاجة لتغطية النوافذ ذات الحد الأقصى للاستخدام النشط. إذا لم يتمكن تصريح بدء التشغيل من قراءة هذه السياسة، فإنه يتخطى حذف سجل الاستخدام.

يقوم `cleanupExpiredLogs()` بتشغيل بطاقة الاحتفاظ. تمت جدولته بعد بدء تشغيل الخادم من `src/instrumentation-node.ts` دون انتظار، لذلك لا ينتظر بدء التشغيل حتى يتم تجميع وحذف تراكمات `usage_history` الكبيرة منتهية الصلاحية. يتم تشغيل التمرير في الخلفية يومًا UTC لكل عبارة وينتج بين الأيام (لا يزال يتم تنفيذ التجميع والحذف لكل يوم بشكل متزامن على SQLite)، ويتم إجراء تسلسل لتمرير الاستبقاء المجدول خلفه بدلاً من التداخل. تقوم كل عملية تشغيل بتسجيل حدث تدقيق `compliance.cleanup` مع عدد الحذف لكل جدول، ويسجل ممر محفوظات الاستخدام سطر تقدم واحدًا لكل يوم محذوف. يتم قطع سجل الوكيل على دفعات (`BATCH_SIZE = 5000`) لتجنب أقفال الكتابة الطويلة. يتم حذف صفوف `call_logs` منتهية الصلاحية والصفوف الموجودة فوق الحد الأقصى `call_logs` بمقدار 500 في المرة الواحدة. يؤدي المرور إلى حلقة الحدث بعد كل مجموعة من هذه الدُفعات، لذلك يتم تقديم الطلبات بينهما.

التنظيف اليدوي لسجل الطلبات منفصل عن الاحتفاظ. تستدعي صفحة سجلات الطلب `POST /api/settings/purge-request-history`، مما يؤدي إلى حذف `call_logs` و `request_detail_logs` القديم وعناصر الطلب المحلية الموجودة ضمن `${DATA_DIR}/call_logs/`.

يتم تعريف الإعدادات الافتراضية في `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## إلغاء الاشتراك في `noLog` (لكل مفتاح API )

يمكن وضع علامة على مفاتيح API بحيث لا يتم تسجيل حركة مرور المكالمات الخاصة بها. توجد العلامة على جدول `api_keys` (`no_log INTEGER DEFAULT 0`) ويتم عكسها في مجموعة الذاكرة الداخلية لعمليات البحث عن المسار السريع.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

المساعدون (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — تبديل الإدخال في الذاكرة
- تم فحص `isNoLog(apiKeyId)` — على مسار الطلب؛ يعود إلى 30 ثانية من القراءة المخزنة مؤقتًا من `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env، مفصولة بفواصل) — تم تحميلها مسبقًا في مجموعة الذاكرة الداخلية عند التمهيد؛ مفيد عندما لا تتمكن من تبديل العمود مباشرة

أحداث التدقيق الإداري (تسجيل الدخول، وتغييرات الموفر، واستدعاءات أداة MCP ، وما إلى ذلك) هي** لا** المتأثرة بـ `noLog` — يتم إلغاء الاشتراك فقط في تسجيل حركة المرور لكل طلب.

### إلغاء الاشتراك لكل طلب (`x-omniroute-no-log`)

يمكن للعميل اختيار طلب استدلال واحد من استمرارية الحمولة دون إنشاء مفتاح مخصص. أرسل `x-omniroute-no-log: true` بناءً على الطلب (يتم أيضًا قبول `1` و `yes` ، وهي غير حساسة لحالة الأحرف). وينطبق ذلك على كل مسار عائلة الدردشة الذي يتم تشغيله من خلال معالج الدردشة: إكمالات الدردشة، والردود، والرسائل، والإكمالات، والمسار المتوافق مع Gemini. لا يزال صف سجل المكالمات مكتوبًا مع الطابع الزمني والنموذج والموفر والحالة والمدة وعدد الرموز المميزة، ولكن تم حذف `request_body` و `response_body` وملخصات الطلب وعناصر خط الأنابيب.

الرأس هو ORed مع علامة المفتاح: يظل مفتاح عدم التسجيل بدون سجل بغض النظر عن الرأس، ولا يمكن للرأس إعادة تمكين التسجيل لمفتاح عدم السجل. يتم تجريد الرأس قبل إعادة توجيه الطلب إلى المنبع.

هذا الرأس يفعل** لا** تعطيل استخراج الذاكرة أو ذاكرة التخزين المؤقت الدلالية. أرسل `x-omniroute-no-memory: true` و `x-omniroute-no-cache: true` بجانبه عندما لا يجب أن يستمر الطلب في المحتوى في تلك الأنظمة الفرعية أيضًا.

## REST API

| نقطة النهاية                | طريقة | وصف                                                | مصادقة      |
| --------------------------- | ----- | -------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET` | إدخالات تدقيق المشرف المقسمة إلى صفحات مع المرشحات | إدارة       |
| `/api/mcp/audit`            | `GET` | إدخالات تدقيق أداة MCP المرقّمة                     | (مفتوح-SSE) |
| `/api/mcp/audit/stats`      | `GET` | إحصائيات تدقيق MCP المجمعة                         | (مفتوح-SSE) |

لا يتم شحن أي نقطة نهاية لتصدير CSV اليوم. تصدير — من لوحة المعلومات أو الاستعلام عن قاعدة بيانات SQLite مباشرة.

### الاستعلام `/api/compliance/audit-log`

معلمات الاستعلام المدعومة (جميعها اختيارية، وجميعها تستخدم مطابقة `LIKE %value%` لمرشحات النص):

- `action` `actor` أو `target` `resourceType` (أو `resource_type`) أو `status` `requestId` (أو `request_id`)
- `from` / `since` أو `to` / `until` — ISO الطوابع الزمنية أو التاريخ وحده (`YYYY-MM-DD`). التاريخ وحده يبدأ عند منتصف الليل UTC في `from` / `since` ويتضمن ذلك اليوم بأكمله، في UTC، في `to` / `until`
- `limit` (الافتراضي `50`، min `1`، max `500`)
- `offset` ( `0` الافتراضي، max `10_000`)

الاستجابة هي مجموعة JSON. يتم إرجاع البيانات التعريفية لترقيم الصفحات في الرؤوس: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## لوحة المعلومات

تعرض لوحة المعلومات بيانات التدقيق في **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). تحتوي الصفحة على علامتي تبويب:

- **الامتثال** (`ComplianceTab.tsx`) — أحداث تدقيق الإدارة من
  `/api/compliance/audit-log`. يمكن التصفية حسب نوع الحدث ومستوى الخطورة (معلومات /
  تحذير / حرج، مشتق من الإجراء + الحالة) والنطاق الزمني. يُحسب مستوى الخطورة
  من جانب العميل استنادًا إلى سلاسل الإجراء/الحالة.
- **MCP** (`McpAuditTab.tsx`) — تدقيق أدوات MCP من `/api/mcp/audit`، مع
  عوامل تصفية حسب اسم الأداة والنجاح/الفشل.

تستخدم علامتا التبويب ترقيم الصفحات بحجم `50` (الامتثال) و`25` (MCP) لكل صفحة.

## دوال بيانات اعتماد المزوّد المساعدة

يوفّر `src/lib/compliance/providerAudit.ts` دوال مساعدة لتشكيل البيانات تستخدمها
مسارات إدارة المزوّدين عند إصدار أحداث بيانات الاعتماد:

- `summarizeProviderConnectionForAudit(connection)` — يزيل `apiKey`،
  و`accessToken`، و`refreshToken`، و`idToken`،
  و`providerSpecificData.consoleApiKey` قبل كتابة لقطة الاتصال في
  `details`.
- `getProviderAuditTarget(connection)` — ينشئ سلسلة ثابتة
  `"<provider>:<name|id>"` للحقل `target`.
- `extractProviderWarnings(...payloads)` — يفحص استجابات المزوّد بحثًا عن
  تحذيرات السياسة/السلامة (`[sanitizer]`، و`prompt injection detected`،
  و`content has been filtered`، و`safety filter`، و`policy violation`) ويُظهر
  ما يصل إلى 5 نتائج، مع اقتطاع كل منها إلى 400 محرف.

## أفضل الممارسات

- ميّز مفاتيح API التي تتعامل مع معلومات التعريف الشخصية (قانونية، طبية، إلخ) باستخدام `noLog: true`.
- اضبط `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` بما يتوافق مع
  سياسة الاحتفاظ لديك. القيم الافتراضية البالغة 7 أيام متحفظة.
- صدّر جدول التدقيق إلى خارج المنصة (`sqlite3 dump`) وفق الوتيرة التي
  يتطلبها برنامج الامتثال لديك — لا توجد أرشفة مضمّنة.
- تتبّع أعداد `auth.login.failed` و`auth.login.locked` لاكتشاف هجمات
  القوة الغاشمة.
- عند إضافة نقاط نهاية إدارية جديدة، استدعِ `logAuditEvent({ ... })` باستخدام سلسلة إجراء ثابتة
  بنمط `domain.verb.outcome`، ومرّر سياق الطلب عبر
  `getAuditRequestContext(request)` بحيث يتم التقاط عنوان IP و`requestId`
  تلقائيًا.

## انظر أيضًا

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — إخفاء معلومات التعريف الشخصية، وحقن المطالبات
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — دليل أدوات MCP ونطاقاتها
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — مرجع كامل لمتغيرات البيئة
- المصدر: `src/lib/compliance/`، `src/app/api/compliance/`،
  `src/app/api/mcp/audit/`، `src/lib/logEnv.ts`
