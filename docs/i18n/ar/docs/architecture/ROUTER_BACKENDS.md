# Router Backends & Embedded Services — architecture contract (ADR) (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **حالة:** مقبولة ·** سياق:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670) ، [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** عقد:** `domain/routing/routerBackends.ts` (رمز — للتسجيل المكتوب يصل إلى [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

يوضح هذا ADR كيفية ارتباط المحركات المتوافقة مع `ts` (الأصلي)، `bifrost`، `cliproxy`، و `9router`، وVibeProxy ببعضها البعض، لذلك يتوقف المساهمون عن الخلط بين شيئين مختلفين معماريًا. وهو يوثق السجل المكتوب الذي قدمه عمل تسجيل الواجهة الخلفية لجهاز التوجيه باعتباره المصدر الوحيد للحقيقة لهذا النموذج.

## الفرق الجوهري — محوران متعامدان

يُوصَف دور المحرك من خلال **محورين مستقلين**، جرى ترميزهما معًا في `RouterBackendDefinition` الخاص بالسجل:

1. **دورة الحياة** (`RouterBackendLifecycle`) — _كيفية تشغيل المحرك_:
   - `in-process` — يعمل داخل عملية Node الخاصة بـ OmniRoute (مسار معالجة TS الأصلي).
   - `supervised` — عملية فرعية محلية يثبّتها OmniRoute ويشغّلها ويوقفها ويتحقق من سلامتها عبر `ServiceSupervisor`، ثم يستهلكها كاتصال بموفّر.
   - `external` — نقطة نهاية HTTP يرسل OmniRoute الطلبات إليها، لكنه **لا** يديرها (تُضبط عبر عنوان URL أساسي في متغير بيئة).
   - `disabled` — مسجّل، لكن لا يمكن اختياره.
2. **محور الاختيار** (واجهة توجيه الترحيل الخلفية) — _ما إذا كانت طبقة الترحيل ترسل الطلبات إليه_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` في
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

الخطأ الذي يجب تجنبه: التعامل مع «الخدمة المضمّنة» و«واجهة التوجيه الخلفية» باعتبارهما قائمة واحدة. فهما ليسا كذلك. المحرك ذو دورة الحياة `supervised` ‏(9router/cliproxy) هو **اتصال بموفّر يستهلكه مسار المعالجة الأصلي**، وليس واجهة خلفية بديلة لإرسال طلبات الترحيل. أما `bifrost` فهو العكس — واجهة خلفية لإرسال طلبات الترحيل كانت (تاريخيًا) من النوع `external` فقط.

## التسجيل — مصدر واحد للحقيقة

يعلن عقد `domain/routing/routerBackends.ts` (يصل الرمز مع [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) عن كل محرك مرة واحدة، مع دورة حياته وإمكانياته وهوية الخدمة والمنفذ الافتراضي والتكوين الصحي ودعم القياس عن بعد. يبحث المستهلكون عن المحركات عبر `getRouterBackend(id)` و `listRouterBackends()` و `listRouterBackendsByCapability(cap)` بدلاً من الغلاف الخاص لكل عربة جانبية.

| الخلفية     | دورة الحياة  | الخدمة (المحور أ) | تتابع الخلفية (المحور ب) | صحة           | المنفذ الافتراضي |
| ----------- | ------------ | ----------------- | ------------------------ | ------------- | ---------------- |
| `ts`        | `in-process` | —                 | `ts` (محلي)              | —             | —                |
| `bifrost`   | `external`¹  | —¹                | `bifrost` / `auto`       | `/health`     | —                |
| `cliproxy`  | `supervised` | `cliproxy`        | — (مزود)                 | `/v1/models`  | 8317             |
| `9router`   | `supervised` | `9router`         | — (مزود)                 | `/api/health` | 20130            |
| `vibeproxy` | `external`   | —                 | — (محول الموفر)          | `/v1/models`  | —                |

¹ يتم تتبع ترقية Bifrost إلى خدمة `supervised` المضمنة (installable/startable من `/api/services/bifrost/`) في [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ؛ حتى يتم دمجها، يصبح Bifrost `external` -only (يمكن الوصول إليه فقط عبر `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) تسمح للمتصلين بالتصفية حسب ما يمكن أن يفعله المحرك فعليًا بدلاً من الترميز الثابت لكل فرع من المعرفات.

## المحور أ — الخدمات المدمجة (جانب العملية الخاضعة للإشراف)

- **سجل العمليات الخاضعة للإشراف:** `src/lib/services/bootstrap.ts` `SERVICES[]` (اليوم: `9router`، `cliproxy`).
- **مالك دورة الحياة:** `src/lib/services/ServiceSupervisor.ts` — `start()` يولد الطفل، ويدخل على `waitForHealthy()`، وينقر stdout/stderr في المخزن المؤقت الحلقي؛ `stop()` SIGTERM→SIGKILL; جميعها متسلسلة تحت القفل.
- **اتحاد الدولة** (`src/lib/services/types.ts`) : `not_installed | stopped | starting | running | stopping | error`، بالإضافة إلى `HealthState = healthy | unhealthy | unknown` المتعامد .
- **لماذا عملية منفصلة (وليست في proc SDK)؟** إن عزل العملية هو ما يجعل install/start/stop/health/logs قابلاً للتحكم بشكل مستقل لكل عربة جانبية ويتيح تطبيق حماية ظهور الاسترجاع. إن نمذجة محول in-proc هو العمل المستقبلي — وعلامة قدرة `native-hot-path` هي المكان الذي سيتم التعبير عن ذلك.

### عقد مسار دورة الحياة (`/api/services/<tool>/…`)

رموز الحالة هي**state/verb/path-specific حسب التصميم** — هذا هو العقد وليس التعارض:

| يتصل                         | حالة                            | حالة                                 |
| ---------------------------- | ------------------------------- | ------------------------------------ |
| `POST .../start`             | خدمة `not_installed`            | **409** (شرط مسبق)                   |
| `POST .../stop`              | توقفت بالفعل                    | **200** (عاجز لا المرجع)             |
| `GET .../status`             | OK                              | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | فشل تفرخ                        | **503** (عابر)                       |
| `GET .../status`, `.../stop` | خطأ لم يتم اكتشافه              | **500**                              |
| `GET /api/services/<x>/logs` | أداة غير معروفة `<x>`           | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | `X-Reveal-Confirm: yes` مفقود   | **403** (9جهاز التوجيه فقط)          |
| **أي** `/api/services/*`     | المتصل ليس loopback/private-LAN | **403 LOCAL_ONLY**                   |

يتم تشكيل جميع أجسام الأخطاء بواسطة `createErrorResponse()` → `{ error: { message, type }, requestId }`، حيث يتم اشتقاق `type` من الحالة (`500→server_error`، `404→not_found`، `409→conflict`، else `invalid_request`) وهو أداة التمييز القابلة للتنفيذ آليًا. تم تعقيم الرسائل مسبقًا (`sanitizeErrorMessage()`, Hard Rule #12).

**حارس الاسترجاع** هو المصدر الأكثر شيوعًا لـ `403`: `/api/services/` موجود في `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) ويرفض `src/server/authz/policies/management.ts` أي متصل غير استرجاعي / غير خاص بشبكة LAN** قبل المصادقة** لأن هذه المسارات تولد عمليات فرعية (القاعدتان الصارمتان 15 و17). الوصول إليهم عبر نفق عام هو `403`.

## الواجهة الخلفية لتوجيه ترحيل المحور B — (جانب الإرسال)

يقوم مسار وكيل الترحيل `/api/v1/relay/chat/completions` بتحديد الواجهة الخلفية للإرسال. يقرأ `/v1/chat/completions` و `/v1/messages` نفس الإعداد من خلال `src/shared/services/bifrost/bifrostRouting.ts` ويحتفظان ببعض الطلبات في المسار الأصلي: راجع [Bifrost endpoints](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **اختيار** (`resolveRelayRoutingBackend`): تبديل env عالمي واحد — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. إذا لم يتم تعيينه، فسيتم تمكين `auto` عند تكوين Bifrost +، وإلا `ts`.
- **سلوك:**
  - `bifrost` (قسري): فشل Bifrost → الصعب `502`، لا يوجد احتياطي. يتم تقديم الطلب الذي يظل أصليًا (مفتاح التنقيح قيد التشغيل، أو قد يرفض حارس الوكيل العميل) من خلال المسار الأصلي.
  - `auto`: حاول Bifrost، على failure/cooldown تقع بصمت من خلال مواطنه.
  - `ts` / ما بعد الاحتياطي: خط أنابيب `open-sse` translator/executor الأصلي.
- **ترطيب:** فشل per-`baseUrl` في `bifrostCooldown.ts`.

الاختيار هو** كل شيء أو لا شيء على مستوى التتابع اليوم** — لا يوجد تبديل محرك لكل مزود أو لكل طلب على `release/v3.8.43`. تتم إضافة بوابة لكل طلب من خلال عمل البيان الجانبي ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) Manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`)، والذي يسمح لـ `auto` بتوجيه مقدمي الخدمة المؤهلين للبيان فقط من خلال Bifrost.

## تكامل لوحة المعلومات

تستعلم لوحة معلومات الخدمات دوريًا من `GET /api/services/<tool>/status` كل 5 ثوانٍ عبر
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`،
وتُرجع `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. لا يوجد موفّر مشترك لسياق التوفّر —
إذ يستدعي كل مكوّن الخطاف لكل أداة. عند `!res.ok`، يعرض الخطاف حاليًا
`HTTP <status>` فقط؛ ويُعد ربط الحقل `error.type` بتفسير مفهوم للمستخدم
تحسينًا مخططًا لتجربة المستخدم، وليس تغييرًا في العقد.

## النتائج

- تُسجَّل المحركات الجديدة مرة واحدة في `ROUTER_BACKENDS`؛ وتحصل عليها الجهات المستهلكة عبر استعلامات
  الإمكانات من دون فروع جديدة خاصة بكل معرّف.
- تُحدَّد إجابة السؤال «هل هذه خدمة أم واجهة خلفية للتوجيه؟» بواسطة الحقل `lifecycle`، وليس
  بحسب القائمة التي يظهر فيها المعرّف عرضًا.
- يعتمد الإشراف على Bifrost ‏(#5817) وترحيل المسار الحرج الأصلي (#5670) على هذا
  العقد المشترك بدلًا من إضافة معالجة خاصة لكل عملية جانبية.
