# Contributing to OmniRoute (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## إعداد التطوير

### المتطلبات الأساسية

- **Node.js** `>=22.22.2 <23` أو `>=24.0.0 <27` (موصى به: 24 LTS)
- **npm** 10 +

> **Windows مع العقدة 24:** استخدم إصدار تصحيح 24 LTS الحالي (24.20.0 على الأقل). يمكن أن يتم إحباط الإصدارات السابقة بعد إجراء اختبارات ناجحة عندما يقوم `--test-force-exit` بإغلاق العملية. يعالج [إصلاح Windows libuv](https://github.com/nodejs/node/pull/61999) الخاص بالعقدة هذا العطل أثناء التشغيل؛ احتفظ بتأكيدات الاختبار وفحوصات خروج العداء ممكنة.

- **بوابة**

### استنساخ وتثبيت

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

استخدم الخروج مع شجرة التبعية الخاصة به للتثبيت. لمطابقة إصدار CI npm، استخدم الدبوس الموجود في [config/ci/toolchain.json](../../../config/ci/toolchain.json).

يقوم `setup:dev` بإعداد ملف Bun المقفل القابل للتنفيذ، والتحقق من أوقات التشغيل الأصلية المثبتة، ومزامنة `.env`، وتثبيت خطافات Husky. قم بإعداد OpenCode القابل للتنفيذ قبل تشغيل مجموعة التكامل محليًا.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### متغيرات البيئة

قم بتشغيل `npm run env:sync` لإنشاء `.env` من القالب أو إضافة الإدخالات المفقودة. فهو يولد ملح الآلة ID لبيئة جديدة ويحافظ على القيم الموجودة. يوفر الخادم أسرار المفتاح JWT و API عند البداية لأول مرة.

المتغيرات الرئيسية للتنمية:

| عامل                   | التنمية الافتراضية           | وصف                                                                                                                |
| ---------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                      | منفذ الخادم                                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`     | قاعدة URL للواجهة الأمامية                                                                                         |
| `JWT_SECRET`           | (تم إنشاؤها عند بدء التشغيل) | سر التوقيع JWT                                                                                                     |
| `INITIAL_PASSWORD`     | _(غير محدد)_                 | كلمة مرور اختيارية للتمهيد الأول؛ اتركه بدون ضبط لمعالج الإعداد (رمز التمهيد لمرة واحدة في السجلات خارج الاسترجاع) |
| `APP_LOG_LEVEL`        | `info`                       | تسجيل مستوى الإسهاب                                                                                                |

### إعدادات لوحة القيادة

توفر لوحة المعلومات أدوات تبديل UI للميزات التي يمكن تهيئتها أيضًا عبر متغيرات البيئة:

| تحديد الموقع       | تبديل               | وصف                            |
| ------------------ | ------------------- | ------------------------------ |
| إعدادات → المتقدمة | وضع التصحيح         | تمكين سجلات طلبات التصحيح (UI) |
| إعدادات → عام      | رؤية الشريط الجانبي | أقسام الشريط الجانبي Show/hide |

يتم تخزين هذه الإعدادات في قاعدة البيانات وتستمر خلال عمليات إعادة التشغيل، مما يؤدي إلى تجاوز إعدادات env var الافتراضية عند ضبطها.

### تشغيل محليا

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

يقوم الإصدار المساهم بإجراء التحقق من صحة الترجمة فقط: فهو لا يقوم بتجميع التوزيع المستقل أو إنشاء أصول التعبئة الأصلية الاختيارية. استخدم إصدار الإنتاج العادي عندما تحتاج إلى التحقق من صحة الحزمة القابلة للشحن.

### بناء تخطيط الإخراج

| دليل      | محتويات                                                                        | تتبع |
| --------- | ------------------------------------------------------------------------------ | ---- |
| `src/`    | مصدر التطبيق (TypeScript / TSX)                                                | نعم  |
| `.build/` | وسيطة إخراج — `next build` (gitignored، `distDir = .build/next`)               | لا   |
| `dist/`   | حزمة — القابلة للشحن والتي تم تجميعها بواسطة `assembleStandalone` (gitignored) | لا   |

خط أنابيب البناء عبارة عن ممر واحد:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

يقوم `npm run build:release` أيضًا بتنظيف كلا الدليلين أولاً ويكتب `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) كحارس تكامل للنشر.

يستخدم `npm run build:contributor` ملف تعريف البناء للواجهة الخلفية فقط. يقوم مؤقتًا بإيقاف ملفات UI للوحة المعلومات أثناء الإنشاء، ويحتفظ بمعالجات توجيه API ، ويستعيد الملفات الأصلية بعد الإنشاء. استخدم `npm run build` للتغييرات التي تؤثر على لوحة المعلومات UI أو للتحقق من صحة الإصدار الكامل؛ لا يعد ملف تعريف المساهم بديلاً عن إصدار الإصدار.

> **ملاحظة نشر VPS :** لم يتغير دليل الصور البعيد `/usr/lib/node_modules/omniroute/app/`. تقوم مهارات النشر بمزامنة محتويات `dist/` فيها. تم نقل مسار إخراج البناء داخل الريبو فقط (`app/` → `dist/`).

URLs الافتراضية :

- **لوحة القيادة** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## سير عمل Git

> ⚠️ **لا تُجرِ أي عملية commit مباشرةً إلى `main` مطلقًا.** استخدم دائمًا فروع الميزات.
>
> **قاعدة PR:** استهدف فرع `release/vX.Y.Z` النشط (وليس `main`). راجع
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) للاطلاع على
> نموذج إصدار لكل فرع + وسم عند الإطلاق.

```bash
# أنشئ الفرع من أحدث نقطة في الإصدار النشط (مثال: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... أجرِ التغييرات ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# افتح طلب سحب بحيث تكون القاعدة = release/v3.8.49
```

### تسمية الفروع

| البادئة     | الغرض                     |
| ----------- | ------------------------- |
| `feat/`     | ميزات جديدة               |
| `fix/`      | إصلاحات الأخطاء           |
| `refactor/` | إعادة هيكلة الشيفرة       |
| `docs/`     | تغييرات التوثيق           |
| `test/`     | إضافات/إصلاحات الاختبارات |
| `chore/`    | الأدوات، CI، التبعيات     |

### رسائل Commit

اتبع معيار [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

النطاقات (v3.8): `db`، `sse`، `oauth`، `dashboard`، `api`، `cli`، `docker`، `ci`، `mcp`، `a2a`، `memory`، `skills`، `cloud-agent`، `guardrails`، `compression`، `auto-combo`، `resilience`، `providers`، `executors`، `translator`، `domain`، `authz`.

---

## تشغيل الاختبارات

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

ملاحظات التغطية:

- يقوم `npm run test:coverage` بمسح `coverage/` قبل تشغيل `c8`. فهو يقيس تغطية المصدر لمجموعة اختبار الوحدة الرئيسية، ويستبعد `tests/**`، ويتضمن `open-sse/**`.
- تفرض أعلام `--check-coverage` الخاصة بها 60% statements/lines/functions/branches. وهذا هو الحد الأدنى المطلق للقاعدة الصلبة 9 في [`AGENTS.md`](../../../AGENTS.md) ، وليس الشريط الذي يقرر طلب السحب.
- شريط الحظر هو سقاطة التغطية: مقاييس `coverage.*` في [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ، يتم الحكم عليها بواسطة CI** التغطية** يفحص. اقرأ القيم الحالية من هذا الملف، وليس من مستند: الإصدار يشددها باستخدام `npm run quality:ratchet -- --update`. لا يزال من الممكن أن يفشل الجري الذي يتجاوز أرضية 60٪ في السقاطة.
- في آلة التطوير النموذجية، قد لا تنتهي `npm run test:coverage` المتجانسة. يكتب الجناح بأكمله عشرات الجيجابايت من تغطية V8 الخام، ويقوم `c8` بطيها بالكامل في نهاية التشغيل. CI لا يعمل بهذه الطريقة. تقوم كل جزء من الوحدة بطي تغطيتها الخاصة، وتقوم مهمة التغطية بدمج نتائج الجزء في تقرير واحد ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ، القسمان "تغطية الوحدة: مدمجة لكل جزء" و"يعمل سقاطة التغطية في `test-coverage`").
- لقراءة النتيجة التي تقرر طلب السحب، افتح ملف** التغطية** يفحص. يحمل ملخص الوظيفة تقرير التغطية ونتيجة السقاطة، وتحمل قطعة `coverage-report` `coverage-summary.json` و `coverage-report.md`. يتم تنفيذ المهمة فقط عندما يتم تشغيل كل جزء من الوحدة وتمريرها. في طلب سحب مسودة، في طلب سحب، يتم تصنيف CI على أنه لا يحتوي على تغييرات في التعليمات البرمجية، أو بعد قطعة حمراء،** التغطية** يظهر على أنه تم تخطيه، بدون ملخص أو قطعة أثرية. في طلب سحب غير مسودة يغير التعليمات البرمجية ويتم فتحه من فرع لهذا المستودع، فإن ملف** تعليق تغطية PR** الوظيفة تنشر التقرير كتعليق. عندما لم يتم تشغيل التغطية، يشير هذا التعليق إلى أن عنصر التغطية لم يكن متاحًا.
- إذا PR بتغيير كود الإنتاج في `src/` أو `open-sse/` أو `electron/` أو `bin/`، فيجب عليه إضافة أو تحديث الاختبارات الآلية في نفس PR
- يقوم `npm run coverage:report` بطباعة التقرير التفصيلي ملفًا تلو الآخر من أحدث عملية تغطية
- تحافظ `npm run test:coverage:legacy` على المقياس الأقدم للمقارنة التاريخية
- راجع `docs/ops/COVERAGE_PLAN.md` للاطلاع على خارطة طريق تحسين التغطية المرحلية

### سحب متطلبات الطلب

قبل فتح PR، استخدم [المسار الذهبي للمساهمة](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) لتشغيل الحلقة المركزة لما قمت بتغييره. تقع مسؤولية مجموعة الوحدات الكاملة (المقسمة في CI، راجع [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) )، Vitest، وأرضية التغطية والسقاطة (راجع "ملاحظات التغطية" أعلاه)، وبناء الإنتاج على CI— حيث لا يضيف تشغيلها محليًا أي إشارة إلى أن فحوصات PR لن تعطيك بالفعل، وعلى الأجهزة الأصغر يمكن أن تشبع المضيف (#8084):

- قم بتشغيل ملفات الاختبار التي تغطي التغيير الخاص بك: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- تشغيل `npm run lint`
- قم بتضمين أو تحديث الاختبارات الآلية في نفس PR كلما تغير رمز الإنتاج
- في ملفات `node:test` ، ضع كل مستوى أعلى `await` (مثل `await import(...)`) قبل `test()` / `describe()` الأول: ضمن `--test-force-exit`، لا يمكن أبدًا تشغيل الاختبارات المسجلة بعده بصمت (#18045;forced by `npm run check:test-tla-order`)
- قم بتضمين ملفات الاختبار التي تم تغييرها أو إضافتها في وصف PR عند تغيير رمز الإنتاج
- تحقق من نتيجة SonarQube على PR عندما يتم تكوين أسرار المشروع في CI

حالة الاختبار الحالية:** 122 ملف اختبار الوحدة** تغطية:

- توفير المترجمين وتحويل التنسيق
- الحد من المعدل، وقاطع الدائرة، والمرونة
- ذاكرة التخزين المؤقت الدلالية، والعجز، وتتبع التقدم
- عمليات قاعدة البيانات ومخططها (21 وحدة DB )
- تدفقات OAuth والمصادقة
- التحقق من صحة نقطة النهاية API (Zod v4)
- أدوات خادم MCP وإنفاذ النطاق
- أنظمة الذاكرة والمهارات

---

## نمط الشيفرة

- **ESLint** — شغّل `npm run lint` قبل إجراء الالتزام
- **Prettier** — تُنسَّق الشيفرة تلقائيًا عبر `lint-staged` عند الالتزام (مسافتان، فواصل منقوطة، علامات اقتباس مزدوجة، عرض 100 محرف، وفواصل لاحقة وفق es5)
- **TypeScript** — تستخدم جميع الشيفرات في `src/` الامتدادات `.ts`/`.tsx`؛ ويستخدم `open-sse/` الامتدادات `.ts`/`.js`؛ وثّق باستخدام TSDoc (`@param`، `@returns`، `@throws`)
- **ممنوع استخدام `eval()`** — يفرض ESLint القواعد `no-eval`، و`no-implied-eval`، و`no-new-func`
- **التحقق باستخدام Zod** — استخدم مخططات Zod v4 للتحقق من جميع مدخلات API
- **التسمية**: الملفات = camelCase/kebab-case، والمكوّنات = PascalCase، والثوابت = UPPER_SNAKE

### معالجة الأخطاء / كتل catch الفارغة

لا تترك أي `catch` من دون تفسير. صنّفها ضمن إحدى الفئتين التاليتين (لتطبيق
القاعدة الصارمة «عدم تجاهل الأخطاء بصمت مطلقًا في تدفقات SSE»):

- **متعمدة (عمليات التنظيف/القياس عن بُعد بأفضل جهد من جانبنا)** — الفشل هنا متوقع
  وغير ضار؛ أضف تعليقًا من سطر واحد يوضح السبب، من دون تسجيل (فالتسجيل مع كل طلب هو
  الضوضاء التي تتجنبها هذه القاعدة).

  ```ts
  } catch {} // من المتوقع إغلاق متحكم مغلق بالفعل بعد انقطاع اتصال العميل
  ```

- **يجب تسجيلها (شيفرة خارجية/مقدمة من المستدعي، أو عندما يؤدي التجاهل إلى تغيير تدفق التحكم)** — أبقِ
  كتلة catch (ولا تسمح لها مطلقًا بتعطيل التدفق)، ولكن أصدِر `console.debug`/`warn` سياقيًا حتى يكون
  الفشل قابلًا للاكتشاف.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

راجع `open-sse/utils/stream.ts` و`open-sse/utils/streamHandler.ts` للاطلاع على أمثلة مطبقة.

---

## هيكل المشروع

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## إضافة مزوّد جديد

### الخطوة 1: تسجيل ثوابت المزوّد

أضفها إلى `src/shared/constants/providers.ts` — حيث يتم التحقق منها باستخدام Zod عند تحميل الوحدة.

### الخطوة 2: إضافة منفّذ (إذا كان يلزم منطق مخصّص)

أنشئ منفّذًا في `open-sse/executors/your-provider.ts` يمتد من المنفّذ الأساسي.

### الخطوة 3: إضافة مترجم (إذا كان التنسيق غير متوافق مع OpenAI)

أنشئ مترجمات للطلبات والاستجابات في `open-sse/translator/`.

### الخطوة 4: إضافة إعدادات OAuth (إذا كان يعتمد على OAuth)

أضف بيانات اعتماد OAuth في `src/lib/oauth/constants/oauth.ts` والخدمة في `src/lib/oauth/services/`.

إذا كان المزوّد المصدر يوزّع `client_id`/سرًا عامًا لـ OAuth أو مفتاح Firebase Web API ضمن أداة CLI عامة أو حزمة متصفح عامة، **فلا** تضمّنه كسلسلة نصية حرفية. استخدم `resolvePublicCred()` من `open-sse/utils/publicCreds.ts` وأضف إدخال بايتات مُقنّعًا إلى `EMBEDDED_DEFAULTS`. سير العمل الإلزامي الكامل موثّق في [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

داخل المعالجات/المنفّذات، يجب تمرير رسائل الخطأ التي تصل إلى العميل عبر `buildErrorBody()` / `sanitizeErrorMessage()` من `open-sse/utils/error.ts` — لا تضع مطلقًا `err.stack` أو `err.message` الخام في نص Response. راجع [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### الخطوة 5: تسجيل النماذج

أضف تعريفات النماذج في `open-sse/config/providerRegistry.ts`.

### الخطوة 6: إضافة اختبارات

اكتب اختبارات وحدة في `tests/unit/` تغطي، كحد أدنى:

- تسجيل المزوّد
- ترجمة الطلبات/الاستجابات
- معالجة الأخطاء

---

## أصلح خطة مجانية في 10 دقائق

1. افتح الصفحة الرسمية للمزود. انسخ الجملة أو الحقل JSON الذي يوضح التغيير.
2. ابحث عن الصف في `open-sse/config/freeModelCatalog.data.ts`. قم بتحديث `monthlyTokens` أو `freeType` أو IDs حسب الحاجة. قم بتحديث تعليق `// evidence:` باستخدام URL والتاريخ والاقتباس. اضبط `FREE_CATALOG_CURATED_AT` على التاريخ الذي قمت فيه بالتحقق من المصدر.
3. بالنسبة للصف الذي لا يزال يمنح الوصول المجاني، قم بتشغيل المساعد باستخدام الموفر المحدث والنموذج IDs والمصدر الرسمي URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   أضف JSON إلى مصفوفة `evidence` في `config/quality/free-catalog-evidence.json`، مع استبدال أي إدخال لهذا الصف. املأ كل `TODO` بمقتطف المصدر إذا طلب ذلك، وملخصًا، والقيود، واسمك أو مؤشر GitHub. قم بإزالة مفتاح الصف القديم من `debt` إذا كان موجودًا. قم بإزالة السجلات القديمة للنموذج IDs التي تمت إزالتها أو إعادة تسميتها أو وضع علامة عليها `discontinued`.

4. في نفس PR، قم بتحديث مسبار الموفر في `scripts/quality/catalog-drift/manifest.json`. قم بتحديث العبارة المتوقعة أو تأكيد JSON ، `excerpt.sha256_16`، و `backs` حسب الاقتضاء. أضف مسبارًا إذا لم يكن لدى الموفر أي شيء. استخدم GET عام لصفحة أو API في المجال الخاص بالموفر. إذا كان مصدر اليوم يتعارض مع الكتالوج وكان يجب انتظار الإصلاح، فلا تقم بتغيير `backs` لإخفائه. قل ذلك في المسألة وفي وصف PR. إذا ظل المسبار يكتشف نفس التغيير بعد إغلاق المشكلة على أنها مكتملة، يعلق الكاشف بأن المسبار لا يزال يرى خط الأساس القديم.
5. قم بتشغيل كلا الفحصين.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. افتح PR وأضف `Closes #<issue>` إلى وصفه.

[الإبلاغ عن تغيير في الخطة المجانية](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). عند تمكين كتابة المشكلات، يفتح الكاشف اليومي مشكلات `catalog-drift` التي يمكن لأي شخص التقاطها.

---

## سحب قائمة التحقق من الطلب

- [ ] اجتياز الاختبارات (`npm test`)
- [ ] تمريرات الوبر (`npm run lint`)
- [ ] البناء ينجح (`npm run build`)
- [ ] تمت إضافة أنواع TypeScript للوظائف والواجهات العامة الجديدة
- [ ] لا توجد أسرار مضمنة أو قيم احتياطية
- [ ] بيانات الاعتماد العامة المنبع مضمنة عبر `resolvePublicCred()` (انظر [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ) ، وليس كأحرف حرفية أبدًا
- [ ] يتم توجيه استجابات الأخطاء عبر `buildErrorBody()` / `sanitizeErrorMessage()` — ولا توجد آثار مكدس أولية في أجسام الاستجابة (راجع [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] أوامر Shell (`exec` / `spawn`) تمرر قيم وقت التشغيل عبر `env`، وليس عبر استيفاء السلسلة
- [ ] تم التحقق من صحة جميع المدخلات باستخدام مخططات Zod
- [ ] سجل التغيير** جزء** تمت إضافته ضمن `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` للتغييرات التي يواجهها المستخدم (انظر [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** لا** تحرير `CHANGELOG.md` مباشرة؛ يتم تجميع الأجزاء في وقت الإصدار ولا تتعارض أبدًا بين PRs
- [ ] تم تحديث الوثائق (إن وجدت)
- [ ] لم يتم فتح تنبيهات CodeQL / Secret-Scanning جديدة، أو تم رفض كل منها مع وجود مبرر فني يشير إلى مستند `docs/security/` ذي الصلة
- [ ] المسارات التي تنتج العمليات الفرعية (`/api/mcp/`, `/api/cli-tools/runtime/`) المصنفة على أنها `isLocalOnlyPath()` في `src/server/authz/routeGuard.ts` — راجع [القاعدة الصعبة #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] لا توجد مقطورات AI/bot `Co-authored-by` في رسائل الالتزام (القاعدة الصارمة #16) يُنسب الفضل إلى المتعاونين البشريين — الذين تمت إعادة استخدام عملهم في مقطورات `Co-authored-by: Name <email>` القياسية

---

## الإصدار

تُدار الإصدارات عبر سير العمل `/generate-release`. عند إنشاء إصدار GitHub جديد، تُنشر الحزمة **تلقائيًا على npm** عبر GitHub Actions.

لعمليات النشر على VPS، استخدم `npm run build:release` (وليس `npm run build`) — إذ يُجري
إعادة بناء نظيفة، ويُجمّع الحزمة داخل `dist/`، وينشئ الملف الدال `dist/BUILD_SHA`.
ثم استخدم مهارات `/deploy-vps-*-cc` التي تستخدم rsync لمزامنة `dist/` مع دليل `app/` البعيد.

---

## الحصول على المساعدة

- **بنيان** : انظر [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **مرجع API** : انظر [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **مستندات الأمن** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md) ، [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md) ، [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) ، [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **مستندات العمليات** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **مشاكل** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
