# AgentBridge (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge هو MITM OmniRoute(رجل في الوسط). فهو يعترض حركة مرور HTTPS من وكلاء IDE AI، ويسجلها في Traffic Inspector ويرسل الطلبات التي تحتوي على تعيين نموذج من خلال محرك التوجيه OmniRoute. يعمل تعيين النماذج لـ Antigravity و GitHub Copilot و GHE Copilot و OpenAI Codex و Claude Code و Open Code. بالنسبة إلى Kiro، فإن AgentBridge يعترض `api.anthropic.com` فقط، وليس المضيفين الذين ينشرهم Kiro. تم التقاط Cursor و Zed فقط، ولا يزال Trae قيد التحقيق. §4 يحتوي على تفاصيل كل وكيل.

**موقع لوحة القيادة:** `/dashboard/tools/agent-bridge`** مجموعة الشريط الجانبي:** الأدوات (بعد وكلاء السحابة)** أنظر أيضا:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — مراقبة جميع حركة المرور التي تم اعتراضها في الوقت الحقيقي؛ `docs/security/MITM-TPROXY-DECRYPT.md` (git؛ لم يتم تجميعه في `/docs`) — وضع الالتقاط Linux TPROXY الشفاف لفك التشفير مدفوعًا بمسار `/api/tools/agent-bridge/tproxy`.

---

## §1 نظرة عامة

### ما هو AgentBridge؟

عندما يقوم وكيل IDE (على سبيل المثال، GitHub Copilot، Cursor، Claude Code) بإجراء استدعاء API، فإنه يتصل مباشرة بموفر AI الرئيسي (OpenAI، Anthropic، وما إلى ذلك). يعترض AgentBridge هذا الاتصال بشفافية على مستوى TLS — دون الحاجة إلى أي تغيير في تكوين الوكيل. يذهب الطلب الذي يحتوي نموذجه على تعيين محفوظ إلى OmniRoute؛ ويستمر أي طلب آخر إلى الموفر الأصلي دون تغيير.

هذا يعني أنه يمكنك:

- **إعادة توجيه وكيل إلى مزود آخر** (بالنسبة للوكلاء الذين يدعمون رسم الخرائط، راجع الفقرة 4): Copilot يطلب نموذج OpenAI ؟ أرسلها إلى Anthropic Claude أو Gemini أو أي من موفري خدمات OmniRoute البالغ عددهم 590.
- **تطبيق تعيينات النموذج** : `gemini-3-flash` → `claude-sonnet-4.7`، دون تغيير الوكيل.
- **مراقبة جميع حركة مرور الوكيل** : يتم نشر كل طلب يتم اعتراضه إلى [مفتش المرور](./TRAFFIC_INSPECTOR.md).
- **تطبيق مرونة OmniRoute** : توجيه التحرير والسرد، وقواطع الدائرة، والاحتياطيات، وتتبع التكلفة للطلبات المعينة أيضًا.

### تحديد المواقع مقابل السوق

| ميزة                     | 9جهاز التوجيه | مكافحة واجهة برمجة التطبيقات | LLM-interceptor | **OmniRoute AgentBridge** |
| ------------------------ | :-----------: | :--------------------------: | :-------------: | :-----------------------: |
| Antigravity              |       ✓       |              ✓               |        —        |             ✓             |
| GitHub Copilot           |       ✓       |              ✓               |        —        |             ✓             |
| Kiro (AWS)               |       ✓       |              ✓               |        —        |  محدودة (انظر الفقرة 4)   |
| OpenAI Codex             |       —       |              ✓               |        —        |             ✓             |
| Cursor IDE               |       ✓       |              ✓               |        —        |        التقاط فقط         |
| صناعات Zed               |       —       |              ✓               |        —        |        التقاط فقط         |
| Claude Code              |       —       |              —               |        ✓        |             ✓             |
| افتح الكود               |       —       |              —               |        ✓        |             ✓             |
| تراي                     |       —       |              —               |        —        |        🔍 التحقيق         |
| لوحة القيادة UI          |       ✓       |              ✗               |        ✗        |             ✓             |
| مفتش المرور              |       ✗       |              ✗               |        ✓        |             ✓             |
| توجيه OmniRoute          |       ✗       |              ✗               |        ✗        |             ✓             |
| رسم الخرائط النموذجية UI |       ✗       |              ✗               |        ✗        |             ✓             |
| قائمة التجاوز            |       ✗       |              ✗               |        ✓        |             ✓             |
| شهادة CA المنبع          |       ✗       |              ✗               |        ✓        |             ✓             |

---

## §2 الهندسة المعمارية

### 2.1 نظرة عامة على المكونات

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 خادم MITM (`src/mitm/server.cjs`)

يعمل خادم MITM الأساسي كعملية فرعية Node.js CJS (لتجنب إعادة كتابة قاعدة بيانات CJS الموجودة). هو - هي:

- يستمع على المنفذ 443 (يتطلب الامتياز أو `authbind`/`setcap`)
- يستقبل أنفاق CONNECT من OS (عبر إعادة توجيه `/etc/hosts` DNS )
- يُنشئ شهادات TLS لكل SNI موقعة بواسطة AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- يحل الوكيل المستهدف عن طريق رأس المضيف عبر تسجيل `targets/index.ts`
- يتم الإرسال إلى طبقة معالج TypeScript عبر HTTP إلى `http://127.0.0.1:20128`

يتم تحميل `TARGET_HOSTS` من `DATA_DIR/mitm/targets.json` (الذي كتبه `targets/index.ts` عند التمهيد)، مما يسمح بالتحديثات الديناميكية دون إعادة تشغيل خادم CJS.

> **نموذج الجذر CA (#6684).** الوصف لكل SNI-cert-signed-by-a-CA أعلاه هو نموذج root-CA المستمر المضاف في #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`، إعادة استخدام تشفير CA/leaf الذي تم إثباته بالفعل لـ TPROXY في `src/mitm/tproxy/dynamicCert.ts`) — وهو يحل محل الورقة الثابتة المفردة القديمة الموقعة ذاتيًا (`src/mitm/cert/generate.ts`، التي لا تزال موجهة فقط إلى مضيفي مكافحة الجاذبية) التي يشير إليها زوج `server.crt`/`server.key` العاري على القرص.** سلوك الهجرة** : تثبيت جديد (بدون `server.crt` سابق ) يحصل على نموذج root-CA تلقائيًا؛ يستمر التثبيت الذي يثق بالفعل في الورقة الثابتة القديمة في استخدامه حتى يقوم المشغل بتعيين `MITM_ROOT_CA_ENABLED=true` وإعادة تشغيل الجسر (`src/mitm/cert/migration.ts` هي وظيفة القرار الخالصة — MITM CA الموثوقة التي يمكنها التوقيع على ورقة لـ** أي** المضيف أقوى ماديًا من ورقة SAN القديمة الثابتة، لذلك لا يكون المحول صامتًا أبدًا عند التثبيت الموثوق به بالفعل). يتم تثبيت شهادة CA في نفس فتحة متجر الثقة `omniroute-mitm.crt` حيث تستخدم الورقة القديمة (`cert/install.ts::installCaCert`) — ولا حاجة إلى تنظيف الثقة المزدوجة.

### 2.3 قاعدة المعالج (`src/mitm/handlers/base.ts`)

يقوم جميع معالجات الوكلاء بتوسيع `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

يستدعي كل معالج `hookBufferStart()` قبل إنشاء الوكيل و `hookBufferUpdate()` عند اكتماله. يؤدي هذا إلى دفع إدخالات `InterceptedRequest` إلى `globalTrafficBuffer` (انظر [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 تسجيل الأهداف (`src/mitm/targets/`)

كل وكيل لديه ملف هدف تعريفي:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

يقوم السجل (`targets/index.ts`) بتصدير `ALL_TARGETS` وإصدار `DATA_DIR/mitm/targets.json` عند التمهيد.

### 2.5 قائمة العبور والتجاوز (`src/mitm/passthrough.ts`)

**قائمة التجاوز** (تم تحديده أولاً، مع الأسبقية على تطابق الهدف):

- الأنماط الافتراضية: المضيفون المصرفيون، وموفرو `.gov.`، OAuth/SSO (Okta، وAuth0)، وما إلى ذلك.
- أنماط المستخدم: مخزنة في جدول DB `agent_bridge_bypass`
- يتلقى المضيفون الذين تم تجاوزهم نفق TCP الشفاف — TLS** لم يتم فك تشفيرها أبدًا**

**العبور الافتراضي** (لا يوجد تطابق مع الهدف وليس في الالتفافية):

- يتلقى أيضًا نفق TCP ولا يتم قطع اتصالات — أبدًا
- يمنع AgentBridge من تعطيل حركة مرور النظام العام HTTPS

أسبقية التوجيه:

```
bypass list → target match → passthrough
```

### 2.6 شهادة CA المنبع (`src/mitm/upstreamTrust.ts`)

بالنسبة لبيئات شبكات الشركات ذات CA المخصصة:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

عند التعيين، يقوم بتكوين المرسل العالمي لـ `undici` بشهادة CA الإضافية، مما يسمح AgentBridge بالوصول إلى موفري الخدمات الأولية من خلال وكلاء إنهاء TLS للشركات.

### 2.7 الإخفاء السري (`src/mitm/maskSecrets.ts`)

يتم تطبيق الماسح الضوئي المستقل للغرفة النظيفة لطلب الهيئات ورؤوس بيانات الاعتماد** قبل** يدخلون إلى المخزن المؤقت Traffic Inspector أو أي سجل. ينفذ تمريرة خطية واحدة:

- الرموز المميزة `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- بيانات اعتماد RFC 6750 `Authorization: Bearer <token>`، مع أسبقية الرمز الكامل
- الرموز المميزة الطويلة غير الشفافة (≥ 40 حرفًا)، بما في ذلك الأشكال المنقطة والمبطنة

`sanitizeHeaders()` يتم الاحتفاظ بالأحرف الصغيرة للأسماء، ويربط قيم المصفوفة بشكل حتمي، ويسقط قائمة رفض hop-by-hop/framing المشتركة (بما في ذلك مصادقة الوكيل)، وينقح `cookie` و `set-cookie` بالكامل، ويفوض قيم الاعتماد إلى الماسح الضوئي.

---

## §3 الإعداد

### 3.1 Start/stop خادم MITM

استخدم بطاقة خادم AgentBridge على `/dashboard/tools/agent-bridge`:

| فعل                 | وصف                                                                                                                                                                                                                                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| بدء تشغيل الخادم    | يولد `src/mitm/server.cjs` على المنفذ 443. ضمن نموذج root-CA، يقوم بإنشاء `ca.crt` عند البداية الأولى ويثق في الشهادة النشطة عندما تكون كلمة مرور Sudo متاحة                                                                                                                                                                 |
| إيقاف الخادم        | يغلق بأمان عملية الطفل                                                                                                                                                                                                                                                                                                       |
| إعادة تشغيل الخادم  | إيقاف تشغيل + (يلتقط التغييرات المستهدفة والشهادة المُعاد إنشاؤها)                                                                                                                                                                                                                                                            |
| شهادة الثقة         | تثبيت الشهادة النشطة في مخزن ثقة OS : `DATA_DIR/mitm/ca.crt` ضمن نموذج root-CA، `DATA_DIR/mitm/server.crt` على تثبيت قديم                                                                                                                                                                                                    |
| تحميل سيرت          | تنزيل الشهادة النشطة للتثبيت اليدوي (`omniroute-mitm-ca.crt` = `ca.crt` أو `omniroute-mitm.crt` = `server.crt` على تثبيت قديم)                                                                                                                                                                                               |
| إعادة إنشاء الشهادة | لا يغير نموذج الشهادة أبدًا. تثبيت Legacy-leaf: سك `server.crt`/`server.key` جديد (أعد تشغيل الخادم لخدمته). نموذج Root-CA: يدور `ca.crt`/`ca.key`، ويتم رفضه أثناء تشغيل الخادم؛ CA القديم الموثوق به يكون غير موثوق به أولاً (يحتاج إلى كلمة مرور sudo)، أو يتم إحباط التدوير. يجب أن يثق العملاء CA الجديد مرة أخرى بعد ذلك |

### 3.2 الثقة بالشهادة

يجب أن تثق OS بشهادة AgentBridge CA قبل أن يقبل IDEs اتصال MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (سلسلة المفاتيح):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (سيرتمجر):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

أو استخدم زر "Trust Cert" في لوحة المعلومات (قم بتشغيل الأمر المناسب لـ OS الخاص بك، مع موجه sudo إذا لزم الأمر).

#### IDEs المستندة إلى الإلكترون تتجاهل مخزن الثقة OS (`NODE_EXTRA_CA_CERTS`)

بعض IDEs — بشكل ملحوظ**Antigravity IDE** ، والتطبيقات الأخرى المشتقة من كود Electron / VS — تجمع وقت تشغيل Node.js الخاص بها** لا يستشير متجر الثقة OS** للصادرة `fetch` /HTTPS. إن الثقة CA على مستوى OS/NSS تكفي لمواطني IDE** الخلفية** (على سبيل المثال، خادم لغة Go يستخدم حزمة OS CA. تم الإبلاغ عن أن الخادم الموجود في Antigravity 2.25.0 على macOS يرفض CA الموثوق بها من قبل نظام التشغيل، راجع القيود المعروفة في الفقرة 5)، ولكن** الواجهة الأمامية Electron** سيظل يفشل في TLS — حيث يظهر عند تسجيل خروج التطبيق أو يظهر _"خطأ في الاتصال"_ على الرغم من أن سجل MITM يُظهر مكالمات التمهيد الخاصة بالواجهة الخلفية والتي تُرجع `200`. مطلوب خطوتين، وكلاهما مهم:

1. قم بتوجيه وقت التشغيل إلى CA بشكل صريح:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **إطلاق IDE من تلك القذيفة.** يتم تشغيله من أيقونة سطح المكتب / قائمة Dock / Start** لا** ترث صادرات Shell، ولا ينطبق `~/.config/environment.d/*.conf` إلا بعد تسجيل دخول رسومي جديد. الخروج الكامل من IDE أولاً، يعني القفل المفرد لـ — Electron أن الإطلاق الثاني يركز فقط على العملية الحالية ويتم تجاهل البيئة الجديدة.

تظل خطوة OS-trust + NSS المذكورة أعلاه ضرورية (مكدس شبكة Chromium الذي تستخدمه بعض تدفقات المصادقة يقرأ متجر NSS لكل مستخدم، وله دبابيس ثابتة خاصة به لـ `*.googleapis.com` والتي يتجاوزها CA الموثوق به محليًا). يغطي `NODE_EXTRA_CA_CERTS` مسار Node `fetch` فوقه.

### 3.3 توجيه DNS

بالنسبة لكل وكيل تريد اعتراضه، يجب أن يتحول مضيف (مضيفو) API إلى `127.0.0.1`. يقوم AgentBridge بإدارة إدخالات `/etc/hosts` تلقائيًا عند تبديل DNS لوكيل في معالج الإعداد.

أمثلة على إدخالات `/etc/hosts` لـ GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 رسم الخرائط النموذجية

استخدم جدول تعيين النموذج في كل بطاقة وكيل لتحديد تعيينات هدف → المصدر:

| نموذج المصدر (الوكيل الأصلي) | نموذج الهدف (OmniRoute) |
| ---------------------------- | ----------------------- |
| `gpt-4o`                     | `claude-sonnet-4.7`     |
| `*` (حرف بدل)                | `claude-haiku-4.7`      |

يقوم Wildcard `*` بتعيين أي نموذج غير معروف إلى الهدف المحدد. استمرت في الجدول `agent_bridge_mappings`.

يطبق الوكيل التعيينات فقط على المسارات المدرجة في `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`)، مقارنة بالمسارات الكاملة. Antigravity هو الاستثناء: أي مسار يحتوي على تطابقات `:generateContent` أو `:streamGenerateContent`. أي طلب آخر يذهب إلى مزود الوكيل دون تغيير. تم وضع علامة على الوكلاء** التقاط فقط** في الفقرة 4 ليس لديهم مثل هذا المسار: تظهر طلباتهم في مفتش المرور، لكن التعيين ليس له أي تأثير عليها.

بالنسبة إلى Antigravity، يكون التعيين المحفوظ هنا له الأسبقية على التعيين الذي تخزنه صفحة كود CLI أو مزامنة النموذج لنفس النموذج، ويتم حفظ `*` هنا على أي نموذج منهم. لا يزال جهد الاستدلال المحدد في صفحة CLI Code ساريًا، حتى يتم حفظ تعيينات بطاقة Antigravity مرة أخرى.

> **نصيحة — اكتشف النموذج الحقيقي للوكيل IDs.** قد ترسل IDE أسماء نماذج تختلف عن تسميات UI الخاصة بها والتي تتغير بين الإصدارات الرئيسية. على سبيل المثال**Antigravity 2** يرسل `gemini-3.1-pro-low` و `gemini-pro-agent` و `gemini-3.1-flash-lite` عبر السلك — وليس `gemini-2.5-pro` الموضح في المستندات القديمة. أرسل محادثة واحدة بدون تعيين مطابق في مكانها: يقوم MITM بتسجيل `model:` الوارد بالضبط ويمرر الطلب من خلاله. قم بتعيين هذه القيمة الحرفية، ثم يتم اعتراض الطلب التالي وتوجيهه إلى هدفك.

### 3.5 إشعار المخاطر

يعترض AgentBridge بيانات الاعتماد (رموز OAuth ومفاتيح API ) التي يستخدمها IDE للمصادقة مع موفري الخدمة الأولية. هذه هي** ملثمين قبل التسجيل** (انظر §2.7) ولكنها مرئية لطبقة OmniRoute MITM. يُظهر التنشيط الأول لكل وكيل نموذجًا لإشعار المخاطر القابل للرفض.

### 3.6 الصيانة والتشخيص

لوحة القيادة تكشف أ** الصيانة والتشخيص** البطاقة (`AgentBridgeMaintenanceCard`، في `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) التي تظهر مسارات MITM التشغيلية التي لم يكن بها UI في السابق. عنوانها الفرعي: _"الاختبار الذاتي لمسار الالتقاط، والتراجع عن حالة النظام المتبقية، ونقل الإعداد بين الأجهزة."_ يعيش مساعدو عميل البطاقة في `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| زر                  | طريق                                   | ماذا يفعل                                                                                                                                                                    |
| ------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **تشخيص**           | `GET /api/tools/agent-bridge/diagnose` | يقوم بتشغيل الاختبار الذاتي لخط الالتقاط ويعرض تقريرًا لكل فحص (تلميح معالجة ✓/✗ + ).                                                                                         |
| **بصلح**            | `POST /api/tools/agent-bridge/repair`  | التراجع عن حالة نظام MITM المعزولة (إدخالات DNS spoof، root CA، وكيل النظام) التي خلفها العطل أو SIGKILL. تقارير Idempotent — "لا يوجد شيء لإصلاحه" عندما تكون الحالة نظيفة. |
| **إزالة CA**        | `DELETE /api/tools/agent-bridge/cert`  | عدم الثقة في جذر MITM CA وإزالته من مخزن الثقة OS (صريح وغير فعال). يظهر فقط عندما يكون CA موثوقًا به حاليًا؛ يتطلب رسالة مضمّنة "هل تريد إزالة CA؟" تأكيد.                     |
| **تصدير التكوين**   | `GET /api/tools/agent-bridge/config`   | يقوم بتنزيل التكوين المحمول JSON (انظر الفقرة 3.7).                                                                                                                          |
| **استيراد التكوين** | `POST /api/tools/agent-bridge/config`  | يقوم بتحميل ملف التكوين JSON الذي تم تصديره مسبقًا (انظر الفقرة 3.7).                                                                                                         |

كل بطاقة وكيل لها أيضًا بطاقة خاصة بها** استعادة الافتراضي** الزر (`POST /api/tools/agent-bridge/agents/{id}/reset`) — هو تراجع بنقرة واحدة لكل وكيل، مما يؤدي إلى إلغاء انتحال مضيفي هذا الوكيل فقط، ومسح تعيينات النماذج المحفوظة الخاصة به، وإعادة تعيين حالة `dns_enabled`/`setup_completed` الخاصة به، بحيث يتحدث IDE إلى المنبع الحقيقي مرة أخرى بمجرد إعادة التشغيل بالكامل. إنه كذلك** لا** المس خادم MITM المشترك أو الجذر CA (قد يظل الوكلاء الآخرون يعتمدون عليهم) — ويظل من الممكن الوصول إلى هؤلاء من خلال بطاقة الخادم و** إزالة CA** الإجراء أعلاه. في Windows يتم أيضًا تشغيل `ipconfig /flushdns` بأقصى جهد، نظرًا لأن عميل Windows DNS يخزن إدخالات ملف المضيفين مؤقتًا ولن يسقط أي محاكاة ساخرة تمت إزالتها للتو.

**فحوصات التشخيص** (`summarizeDiagnostics()` في `src/mitm/inspector/diagnostics.ts`). يقوم المسار بتشغيل المسبار الفعال لكل منها ويغذي القيم المنطقية في الملخص النقي؛ يتم إرجاع حكم `healthy` واحد بالإضافة إلى تلميح لكل فشل:

| تحقق من الاسم      | ما يتحقق                                                  | إشارة إلى الفشل                                                                                                                                    |
| ------------------ | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | عملية خادم MITM نشطة                                      | "خادم MITM ليس قيد التشغيل. ابدأ تشغيله من علامة التبويب AgentBridge."                                                                             |
| `server-reachable` | يقبل خادم MITM الاتصالات على المنفذ الخاص به (مسبار TCP ) | "لا يقبل خادم MITM الاتصالات على المنفذ الخاص به. تأكد من أن المنفذ مجاني وأن لديك امتيازات لربطه."                                                |
| `cert-exists`      | تم إنشاء شهادة MITM على القرص                             | "لم يتم إنشاء شهادة MITM حتى الآن. قم بإنشاء واحدة من علامة التبويب AgentBridge."                                                                  |
| `cert-trusted`     | جذر MITM CA موجود في متجر الثقة OS                        | "جذر MITM CA غير موثوق به من قبل متجر OS، لذا سيفشل اعتراض TLS. ثق بالشهادة من علامة التبويب AgentBridge."                                         |
| `dns-configured`   | يتم انتحال أسماء المضيفين الهدف في `/etc/hosts`           | "لا يتم انتحال أسماء المضيفين المستهدفين في /etc/hosts، لذا لا تصل حركة المرور إلى الوكيل أبدًا. قم بتمكين DNS للوكيل (الوكلاء) الذي تريد التقاطه." |

**راية الحالة اليتيمة:** عندما تكتشف الصفحة حالة خلفها عطل (DNS spoof / CA / وكيل النظام)، تعرض البطاقة لافتة باللون الكهرماني — _"جلسة سابقة تركت حالة النظام خلفها (DNS spoof أو CA أو وكيل النظام). قم بتشغيل الإصلاح لتنظيفها."_ — ويسلط الضوء على** بصلح** زر. `Repair` هو نظير طبقة التطبيق لعلم ProxyBridge الخاص بـ `--cleanup` (يفوض إلى `repairMitm()` في `src/mitm/manager.ts`).

> يتم الاحتفاظ بجذر MITM CA مثبتًا عبر stop/start لتجنب مطالبات sudo المتكررة (نفس سلوك mitmproxy/Charles) ، لذا فإن إزالته يعد أمرًا صريحًا** إزالة CA** الإجراء بدلاً من شيء يحدث تلقائيًا عند التوقف.

### 3.7 التكوين المحمول import/export

يمكن لـ AgentBridge إجراء تسلسل لـ** مشغل قابل للضبط** الحالة في JSON blob الذي تم إصداره بحيث يمكن تكرار الإعداد عبر الأجهزة. المُسلسل هو `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`) ، وتم التحقق من صحته بواسطة `AgentBridgeConfigSchema`.

يتضمن التصدير ثلاث قطع بالضبط (الإعدادات الافتراضية المضمنة هي عمدا**NOT** تم تصديرها، لذا فإن الاستيراد لا يكررها أو يحاربها أبدًا):

| مجال             | مصدر                                                          | ملحوظات                                                     |
| ---------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| `bypassPatterns` | أنماط التجاوز المعرفة من قبل المستخدم (`agent_bridge_bypass`) | يتم استبعاد أنماط bank/gov/okta الافتراضية                  |
| `customHosts`    | مضيفين مخصصين لمفتش المرور (`inspector_custom_hosts`)         | كل : `{ host, kind: "llm"\|"app"\|"custom", label? }`       |
| `agentMappings`  | تعيينات النماذج لكل وكيل (`agent_bridge_mappings`)            | `{ [agentId]: [{ source, target }] }` لكل وكيل لديه تعيينات |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**سلوك الاستيراد** (`POST /api/tools/agent-bridge/config`): أنماط التجاوز والتعيينات لكل وكيل** استبدال الجملة** ; تتم إضافة المضيفين المخصصين** بعجز** (`INSERT OR IGNORE`). يتم رفض الملف الذي يقوم بتعيين نفس النموذج أكثر من مرة لوكيل واحد باستخدام `400`، ولا يتم تخزين أي شيء. يوضح الرد عدد كل منها تم تطبيقه:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

ما هو**NOT** في التكوين: حالة تشغيل الخادم، ومسارات الشهادة، وحالة DNS لكل وكيل، ومسار CA الأولي، وإعدادات TPROXY — تلك هي حالة host/runtime، وليست تفضيلات محمولة.

---

## §4 مرجع لكل وكيل

| #   | عامل               | حالة            | تم اعتراض المضيفين                                                 | ينطبق تعيين النموذج على                                                       | نوع المصادقة    |
| --- | ------------------ | --------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------- | --------------- |
| 1   | **Antigravity**    | ✅ المدعومة     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                  | فايربيس OAuth   |
| 2   | **Kiro (AWS)**     | محدودة (1)      | `api.anthropic.com`                                                | `/v1/messages`                                                                | AWS SigV4       |
| 3   | **GitHub Copilot** | ✅ المدعومة     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                             | GitHub OAuth    |
| 4   | **OpenAI Codex**   | ✅ مدعم (2)     | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`         | مفتاح OpenAI    |
| 5   | **Cursor IDE**     | التقاط فقط (3)  | `api2.cursor.sh`                                                   | —                                                                             | Cursor OAuth    |
| 6   | **صناعات Zed**     | التقاط فقط (4)  | `api.zed.dev`                                                      | —                                                                             | Zed OAuth       |
| 7   | **Claude Code**    | ✅ مدعوم (1)    | `api.anthropic.com` (الاشتراك)                                     | `/v1/messages`                                                                | مفتاح Anthropic |
| 8   | **افتح الكود**     | ✅ المدعومة     | `opencode.ai`                                                      | `/chat/completions` و `/responses` و `/messages` تحت `/zen/v1` و `/zen/go/v1` | مفتاح API       |
| 9   | **تراي**           | 🔍 التحقيق      | TBD — انظر §8                                                      | —                                                                             | TBD             |
| 10  | **GHE Copilot**    | ✅ المدعومة (5) | مضيفو اتصال GHE Copilot الخاص بك                                   | نفس مسارات GitHub Copilot                                                     | GitHub OAuth    |

تم فحص عمود التعيين عن طريق إرسال كل مسار عبر الوكيل باستخدام خوادم مزيفة، وليس من خلال التطبيقات الخاصة بالوكلاء.

1. Kiro و Claude Code حصة `api.anthropic.com`. الطلب الذي يبدأ `User-Agent` بـ `claude-cli/` أو `claude-code/` ينتمي إلى Claude Code؛ أي طلب آخر لهذا المضيف ينتمي إلى Kiro. في حين أن بطاقة Claude Code لا تحتوي على أي تعيين مع الهدف، Claude Code يستخدم تعيينات بطاقة Kiro، لذا فإن إيقافها لـ Claude Code يتطلب مسح كلتا البطاقتين. [وثائق جدار الحماية](https://kiro.dev/docs/privacy-and-security/firewalls/) الخاص بـ Kiro لا تسرد `api.anthropic.com`; فهو يسرد `runtime.<region>.kiro.dev` و `q.<region>.amazonaws.com`، اللذين لا يعترضهما AgentBridge.
2. طلبات HTTP فقط. Codex يحاول WebSocket أولاً؛ يرفض الوكيل ذلك باستخدام `426`، ثم يستخدم Codex HTTP للجلسة (اقرأ في مصدر Codex 0.180.0). لم يتم تعيين جسم zstd الذي يمتد إلى ما بعد 16 MiB.
3. يتحدث Cursor IDE إلى `api2.cursor.sh` عبر Connect/gRPC protobuf، والذي لا يقرأه الوكيل.
4. يقوم موفر OmniRoute الخاص بـ Zed باستدعاء `cloud.zed.dev`، والذي لا يعترضه AgentBridge.
5. **ابدأ DNS** لا يضيف هؤلاء المضيفين إلى `/etc/hosts`، لأن الوكيل ليس لديه مضيف ثابت. قم بإضافة الإدخالات بنفسك.

### خطوات معالج الإعداد (لكل وكيل)

تحتوي كل بطاقة وكيل على معالج إعداد مكون من 3 خطوات:

1. **التحقق من المتطلبات الأساسية** خادم — قيد التشغيل؟ شهادة موثوقة؟ تثبيت IDE (تم اكتشافه تلقائيًا)؟
2. **تمكين DNS** — يضيف إدخالات `/etc/hosts` (يتطلب sudo). يظهر بالضبط الخطوط التي سيتم إضافتها.
3. **نماذج الخرائط** — جدول تعيين النماذج الاختياري. تم قبول أحرف البدل.

### كشف الوكيل

بالنسبة للعملاء من 1 إلى 8، يحاول AgentBridge اكتشاف تثبيت IDE تلقائيًا:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

يستخدم الاكتشاف مسارات خاصة بنظام التشغيل وعمليات فحص ثنائية (على سبيل المثال، `code --list-extensions | grep github.copilot` لـ Copilot و `~/.config/antigravity/` لـ Antigravity).

---

## §5 الأمن

### تم تطبيق القواعد الصارمة

| قاعدة                             | طلب                                                                                       |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | يتم تطهير جميع أخطاء المعالج قبل الاستجابة أو إدخال المخزن المؤقت                         |
| **#13** قذيفة عابرة للبيئة        | تستخدم تعديلات `/etc/hosts` خيار `env` — بدون استيفاء سلسلة للمسارات                      |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` هو LOCAL_ONLY + SPAWN_CAPABLE — الاسترجاع المفروض قبل المصادقة |

### قائمة التجاوز للمضيفين الحساسة

تضمن قائمة التجاوز أن المؤسسات المالية ومقدمي خدمات OAuth/SSO والمضيفين الحساسين الآخرين** لم يتم فك تشفيرها أبدًا** . تمر حركة مرور TLS الخاصة بهم كنفق TCP شفاف، ولا يرى — OmniRoute النص العادي أبدًا.

تتضمن أنماط التجاوز الافتراضية ما يلي:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (خدمات نظام أبل)

يتم تخزين أنماط التجاوز التي يضيفها المستخدم في جدول `agent_bridge_bypass` وتكون لها الأسبقية على كل شيء.

### اخفاء سري

يتم تطبيق `maskSecrets()` من `src/mitm/maskSecrets.ts` :

- على كل طلب هيئة قبل `TrafficBuffer.push()`
- على كل رأس قبل التسجيل أو البث

الأنماط: الرموز المميزة للبادئة `sk-`/`ak-`/`pk-`، والرموز `Bearer`، والرموز المميزة العامة ≥ 40 حرفًا.

### شهادة CA المنبع

عند تعيين `AGENTBRIDGE_UPSTREAM_CA_CERT`، تتم قراءة الملف عند بدء التشغيل. إذا كان المسار موجودًا ولكن الملف غير قابل للقراءة، فسيقوم AgentBridge بتسجيل خطأ واضح ويرفض البدء (يمنع حالات فشل TLS الصامتة في بيئات الشركة).

### القيود المعروفة

- **يتطلب المنفذ 443 امتيازًا** : في Linux، يحتاج AgentBridge `setcap 'cap_net_bind_service=+ep'` على العقدة الثنائية، أو يتم تشغيله عبر `authbind`. يعرض معالج الإعداد تعليمات خاصة بنظام التشغيل.
- **مطلوب إعادة تشغيل IDE** : بعد إعادة توجيه DNS، يجب إعادة تشغيل IDE حتى يدخل قرار المضيف الجديد حيز التنفيذ.
- **رموز OAuth المشفرة** : يقوم بعض الوكلاء (Kiro، Antigravity) بتخزين الرموز المميزة لتحديث OAuth محليًا. هذه شفافة بالنسبة إلى AgentBridge — فهي ترى الرمز المميز لحاملها في كل طلب، والذي يتم إخفاؤه قبل التسجيل.
- **الواجهات الأمامية Electron تحتاج إلى `NODE_EXTRA_CA_CERTS`** : IDEs الذي تعمل واجهته الأمامية على وقت تشغيل Node/Electron المجمع، يتجاهل مخزن الثقة OS/NSS ويجب إطلاقه من Shell مع مجموعة `NODE_EXTRA_CA_CERTS` (راجع الفقرة 3.2). العرَض عند فقدانه: تتم مصادقة الواجهة الخلفية IDE (يُظهر MITM `200` s) ولكن يظل UI مسجلاً للخروج.
- **Antigravity 2.25.0 على macOS: خادم اللغة لا يقبل الجسر CA** : في تقرير عن Antigravity 2.25.0 (#18016)، فشل Go `language_server` مع `x509: certificate signed by unknown authority` بينما يقبل `security verify-cert` و `curl` شهادة الجسر على نفس الجهاز. يحمل الملف الثنائي قائمة جذر Google مضمنة ولا يحتوي على علامة للجذور المخصصة. تسمي سلاسلها حقل `ca_cert_path`، ولكن لم يتم العثور على أي شيء يحدده. لا توجد طريقة مدعومة لجعل هذا البناء يقبل الجسر CA المعروف، لذلك لا يمكن AgentBridge اعتراضه. لم يتم التحقق من إصدارات Antigravity الأخرى والأنظمة الأساسية الأخرى.
- **لا يمكن للتعيين أن يستهدف الموفر الذي يصل إليه OmniRoute على مضيف الوكيل** : على سبيل المثال، تم تعيين Codex إلى نموذج `codex/` (`chatgpt.com`)، عندما يتم تشغيل OmniRoute على الجهاز الذي تتم إعادة توجيه DNS الخاص به. ثم يعود طلب OmniRoute الخاص إلى الوكيل. يفشل في الشهادة إذا تم بدء OmniRoute مع إشارة `NODE_EXTRA_CA_CERTS` إلى الجسر CA، فسيستمر الطلب أو يتكرر بلا نهاية عندما يتم تعيين النموذج الذي يطلبه OmniRoute أيضًا. تعيين لموفر في مضيف آخر.
- **عمليات التثبيت المتعددة لنفس IDE مستقلة** : تثبيت النظام (على سبيل المثال `/usr/share/antigravity/antigravity`) والتثبيت "الكامل" المحلي للمستخدم (على سبيل المثال `~/AntigravityIDE_Full/antigravity-ide`) هما عمليتان منفصلتان مع أوقات التشغيل الخاصة بهما — ويجب إعادة تشغيل كل منهما مع حقن CA. حدد أي واحد يتم تشغيله من خلال مساره الثنائي قبل إعادة التشغيل.
- **يتم تعيين الهوية بواسطة موجه نظام الوكيل، وليس النموذج الموجه** : عندما تقوم بإعادة تعيين نموذج وكيل لموفر مختلف، فإن الرد لا يزال يطالب بالهوية الأصلية للوكيل (على سبيل المثال، يجيب Antigravity "أنا مدعوم من Gemini") لأن IDE يقوم بإدخال ذلك في موجه النظام. قم بتأكيد الواجهة الخلفية الحقيقية في `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`)، وليس عن طريق سؤال النموذج عن هويته.

---

## §6 استكشاف الأخطاء وإصلاحها

### ميناء 443 الصراع

إذا كانت هناك عملية أخرى تستمع بالفعل على المنفذ 443 (خادم الويب، VPN، وما إلى ذلك):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

أو انقل الخدمة الأخرى إلى منفذ مختلف. AgentBridge نفسها لا يمكنها التحرك: إعادة توجيه DNS ترسل مضيفي الوكيل إلى `127.0.0.1` ولكنها تحتفظ بمنفذ الوجهة، لذلك يجب على الوكيل الاستماع إلى 443. OmniRoute يبدأ تشغيله دائمًا هناك، ولا يغير `MITM_LOCAL_PORT` ذلك.

### الشهادة غير موثوقة

إذا أظهر IDE أخطاء TLS بعد بدء AgentBridge:

1. تأكد من تثبيت الشهادة: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) أو `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. تحتفظ بعض التطبيقات بمتجر الثقة الخاص بها (Firefox وChrome على Linux). قم بتشغيل "Trust Cert" مرة أخرى وتحقق من مخزن شهادات NSS/Firefox-specific.
3. أعد تشغيل IDE بعد الوثوق بجلسات — على متن الطائرة TLS استخدم حالة الثقة القديمة.

### تم تسجيل خروج IDE / "خطأ في الاتصال" على الرغم من وجود CA موثوق به

العَرَض: بعد إعادة توجيه DNS والثقة في CA، يتم فتح IDE القائم على الإلكترون (على سبيل المثال Antigravity)** تم تسجيل الخروج** أو يظهر خطأ authentication/connection، إلا أن سجل MITM يعرض استدعاءات التمهيد (`loadCodeAssist`, `fetchAvailableModels`, …) التي تعيد `200`.

السبب : IDE** يتجاهل وقت تشغيل Node/Electron المجمع مخزن الثقة OS** . الواجهة الخلفية الأصلية (خادم لغة Go) تثق في OS CA وتصادق عليها، لكن الواجهة الأمامية Electron لا تثق — لذا يعتقد UI أنها غير متصلة بالإنترنت.

إذا كان سجل خادم اللغة (`~/Library/Logs/Antigravity/language_server.log` on macOS) يعرض `x509: certificate signed by unknown authority`، فإن الواجهة الخلفية نفسها ترفض CA ولا ينطبق الإصلاح أدناه. راجع القيود المعروفة في الفقرة 5.

الإصلاح (كلا الخطوتين): تصدير `NODE_EXTRA_CA_CERTS=<ca.crt>`** وأعد تشغيل IDE من تلك القشرة** وليس من أيقونة سطح المكتب. الخروج الكامل من IDE أولاً، يعني القفل المفرد لـ — Electron أن الإطلاق الثاني يركز فقط على العملية الحالية ويتم تجاهل البيئة الجديدة. انظر §3.2. يعكس هذا تقريرًا مفتوحًا حيث يعمل الوكيل المستقل من خلال MITM ولكن يفشل متغير IDE في نفس الإعداد.

### DNS لم يتم نشرها

تأكد من تحديث `/etc/hosts` :

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

مسح ذاكرة التخزين DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### لم يتم الكشف عن IDE

يستخدم الاكتشاف التلقائي مسارات التثبيت الشائعة. إذا فشل الكشف ولكن تم تثبيت IDE :

- تحقق مما إذا كان ثنائي IDE في موقع غير قياسي
- لا يزال معالج الإعداد يعمل على فشل الكشف عن — مما يعني أن الشارة لن تظهر مسار التثبيت

### أخطاء المعالج (فشل الجلب من المنبع)

إذا تم اعتراض AgentBridge ولكن فشلت جميع الطلبات:

1. تحقق من اتصال موفر واحد على الأقل بـ `/dashboard/providers`
2. تحقق من سجلات خادم OmniRoute : `APP_LOG_LEVEL=debug` في `.env`
3. تحقق من نقاط `OMNIROUTE_BASE_URL` إلى نقطة نهاية جهاز التوجيه الصحيحة (الافتراضي: `http://127.0.0.1:20128`)

---

## §7 مرجع API

جميع المسارات هي `LOCAL_ONLY` (الاسترجاع فقط، ويتم فرضه قبل المصادقة) و `SPAWN_CAPABLE`. انظر `src/server/authz/routeGuard.ts`.

المسار الأساسي: `/api/tools/agent-bridge/`

| طريقة               | طريق                                           | وصف                                                                                                                  |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | حالة الخادم العالمية + لكل وكيل detection/status                                                                     |
| GET                 | `/api/tools/agent-bridge/agents`               | قائمة الوكلاء المسجلين (المعرف، الاسم، المضيفين، الصلاحية، الحالة)                                                   |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | حالة وكيل واحد (التكوين الهدف + الكشف عن الحالة المخزنة + )                                                          |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | تحديث `setup_completed` للوكيل                                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | تشغيل مسبار الكشف عن الوكيل (`installed`، `version?`، `path?`)                                                       |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS للوكيل (`{enabled: boolean}`)                                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | تعيينات النموذج للوكيل                                                                                               |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | استبدال تعيينات النموذج                                                                                              |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | استعادة الوضع الافتراضي: إلغاء محاكاة DNS لهذا الوكيل، ومسح تعييناته، وإعادة ضبط حالته (انظر الفقرة 3.6)             |
| POST                | `/api/tools/agent-bridge/server`               | خادم Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                      |
| GET                 | `/api/tools/agent-bridge/cert`                 | حالة الشهادة (`exists`، `trusted`، `path`)                                                                           |
| POST                | `/api/tools/agent-bridge/cert`                 | الثقة (تثبيت) جذر MITM CA                                                                                            |
| DELETE              | `/api/tools/agent-bridge/cert`                 | عدم الثقة (إزالة) جذر MITM CA — idempotent (انظر §3.6)                                                               |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | قم بإعادة إنشاء الشهادة النشطة دون تغيير نموذج الشهادة (الورقة القديمة، أو دوران CA الجذر — راجع الفقرة 3.1)         |
| GET                 | `/api/tools/agent-bridge/cert/download`        | قم ببث شهادة PEM النشطة للتنزيل (`ca.crt` ضمن نموذج root-CA، `server.crt` على تثبيت قديم)                            |
| GET                 | `/api/tools/agent-bridge/bypass`               | قائمة أنماط التجاوز (`default` + `user`)                                                                             |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | استبدال أنماط التجاوز المحددة من قبل المستخدم بالجملة؛ يقرأها الخادم عند بدء تشغيله                                  |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | إزالة نمط تجاوز واحد محدد من قبل المستخدم                                                                            |
| GET                 | `/api/tools/agent-bridge/diagnose`             | الاختبار الذاتي لخط أنابيب الالتقاط (انظر الفقرة 3.6)                                                                |
| POST                | `/api/tools/agent-bridge/repair`               | التراجع عن حالة نظام MITM المعزول (انظر الفقرة 3.6)                                                                  |
| GET                 | `/api/tools/agent-bridge/config`               | تصدير التكوين المحمول JSON (راجع الفقرة 3.7)                                                                         |
| POST                | `/api/tools/agent-bridge/config`               | استيراد التكوين المحمول JSON (انظر الفقرة 3.7)                                                                       |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | الحصول على تكوين مسار CA المنبع                                                                                      |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | التحقق من صحة + استمرار مسار CA المنبع                                                                               |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | التحقق من صحة فقط (التشغيل الجاف) لم يستمر مسار CA المنبع —                                                          |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | وضع الالتقاط TPROXY الشفاف لفك التشفير — راجع `docs/security/MITM-TPROXY-DECRYPT.md` (git؛ لم يتم تجميعه في `/docs`) |

مخططات OpenAPI الكاملة: علامة `docs/openapi.yaml` → `AgentBridge`.

---

## §8 خارطة الطريق

### استقصاء Trae

يُعد Trae مساعدًا جديدًا نسبيًا للبرمجة بالذكاء الاصطناعي. قبل تنفيذ معالج:

1. حدّد الملف التنفيذي/الامتداد في متاجر VS Code / JetBrains أو كتطبيق مستقل
2. التقط حركة البيانات باستخدام mitmproxy لاكتشاف مضيفي API وبُنى نقاط النهاية
3. حدّد آلية المصادقة
4. قيّم قرار المضي أو عدم المضي بناءً على شروط الخدمة وإمكانية اكتشاف API

حتى اكتمال الاستقصاء، تعرض بطاقة Trae في لوحة المعلومات شارة "قيد الاستقصاء" مع رابط "الإبلاغ عن الجدوى". يطرح هيكل المعالج الأولي في `src/mitm/handlers/trae.ts` خطأً منظّمًا من نوع `Not yet implemented`.

### الوكلاء في قائمة المهام المتراكمة (يتطلبون MITM — لا يدعمون عنوان URL أساسيًا مخصصًا)

لا تدعم الأدوات التالية عناوين URL أساسية مخصصة في إصداراتها الحالية، ما يجعل MITM مسار الاعتراض الوحيد. لا يزال تقييم الجدوى معلّقًا:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — منفصل عن Kiro IDE)
- **Cowork** (تطبيق Anthropic لسطح المكتب)

ملاحظة: يدعم GitHub Copilot CLI ≥v1.0.19 المتغير `COPILOT_PROVIDER_BASE_URL` — استخدم الإعداد المباشر بدلًا من MITM لهذه الأداة.
