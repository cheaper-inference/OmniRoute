# Tunnels Guide (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **مصدر الحقيقة:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`، `src/app/api/tunnels/`

يمكن لـ OmniRoute عرض خادمها المحلي (`http://localhost:20128`) على الإنترنت العام عبر ثلاث واجهات خلفية للأنفاق. وهذا مفيد ل:

- عمليات الاسترجاعات OAuth من موفري الخدمات السحابية (Antigravity، Gemini، Cursor) الذين يحتاجون إلى عملية إعادة توجيه يمكن الوصول إليها بشكل عام URL.
- مشاركة مثيلك المحلي مع زملائك في الفريق دون نشر VM.
- اختبار الهاتف المحمول أو عن بعد أو عبر الشبكات.

تتم إدارة جميع الواجهات الخلفية الثلاثة قيد التشغيل — OmniRoute starts/stops الثنائي الأساسي أو SDK من لوحة المعلومات أو REST API. لا يلزم وجود وكيل عكسي أو إعداد systemd.

## نظرة سريعة على الخلفيات

| الخلفية                     | الاستمرارية                                | التكلفة                | الإعداد                                         |
| --------------------------- | ------------------------------------------ | ---------------------- | ----------------------------------------------- |
| **Cloudflare Quick Tunnel** | مؤقتة (يتغير عنوان URL عند كل إعادة تشغيل) | مجاني                  | لا شيء — يثبّت `cloudflared` تلقائيًا             |
| **ngrok**                   | ثابتة عند إعداد خطة مدفوعة أو نطاق ثابت    | فئة مجانية + مدفوعة    | يتطلب حساب ngrok ورمز authtoken                 |
| **Tailscale Funnel**        | ثابتة لكل عقدة ضمن tailnet الخاصة بك       | مجاني للاستخدام الشخصي | يتطلب تثبيت Tailscale وتسجيل الدخول وFunnel ACL |

توجد عمليات التنفيذ في `src/lib/cloudflaredTunnel.ts`
و`src/lib/ngrokTunnel.ts` و`src/lib/tailscaleTunnel.ts`. تعيد الخلفيات الثلاث جميعها
كائن `status` ذا بنية موحّدة، يحتوي على الحقول `phase` و`running` و`publicUrl` و`apiUrl`
و`targetUrl` و`lastError`، بحيث تتمكن لوحة المعلومات من عرضها بصورة موحّدة.

## 1. نفق Cloudflare (النفق السريع + النفق المسمّى)

يشغّل `src/lib/cloudflaredTunnel.ts` البرنامج `cloudflared` كعملية فرعية. وهو يدعم
وضعين، يُحدَّد أحدهما بناءً على توفير إعداد لنفق مسمّى من عدمه:

- **النفق السريع (الافتراضي).** يشغّل `cloudflared tunnel --url
http://localhost:<apiPort>` ويستخرج عنوان URL المعيّن بالنمط `*.trycloudflare.com`
  من stdout. تكون عناوين URL مؤقتة وتتغير عند كل إعادة تشغيل.
- **النفق المسمّى (اختياري).** عندما يشير `CLOUDFLARED_CONFIG` إلى ملف
  `config.yml` خاص بـ cloudflared وتتم إدارته محليًا، يشغّل OmniRoute الأمر `cloudflared tunnel --no-autoupdate
--config <path> run`، ما يمنحك **اسم مضيف ثابتًا ومسمّى**. يوفّر ملف الإعداد
  معرّف UUID للنفق و`credentials-file` وتوجيه `ingress`، ولذلك لا يتم تمرير
  `--url` ولا يلزم رمز من لوحة معلومات Zero Trust. يقرأ `run`
  بيانات الاعتماد من المسار المطلق لـ `credentials-file` في ملف الإعداد — ولا حاجة إلى `cert.pem`
  (فهو يُستخدم فقط لإدارة دورة حياة النفق).

السلوكيات الرئيسية:

- **التثبيت التلقائي.** عند الاستخدام لأول مرة، ينزّل OmniRoute أحدث برنامج ثنائي من `cloudflared`
  من إصدارات GitHub الرسمية (يوجد التثبيت المُدار ضمن
  `DATA_DIR/cloudflared/`). ويجري التحقق من SHA256 للأصل المنزّل مقابل
  بيان الإصدار قبل التنفيذ.
- **الإشراف على العملية.** يُحفظ معرّف PID الخاص بـ cloudflared وعنوان URL الذي تم تحديده في
  `quick-tunnel-state.json` حتى تتمكن لوحة المعلومات من استئناف عرض الحالة بعد إعادة التحميل.

### إعداد نفق مسمّى (اسم مضيف ثابت)

1. أنشئ نفقًا مُدارًا محليًا باستخدام cloudflared CLI (مرة واحدة):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. أنشئ ملف `~/.cloudflared/config.yml` يوجّه اسم مضيفك إلى منفذ API المحلي
   الخاص بـ OmniRoute (الافتراضي 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. وجّه OmniRoute إلى ملف الإعداد ثم أعد تشغيل النفق أو شغّله:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # اختياري — يتجاوز اسم المضيف الذي يعرضه OmniRoute؛ وإلا فستُقرأ القيمة من
   # أول قاعدة ingress في ملف الإعداد:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   فعّل النفق بالطريقة نفسها المتبعة مع النفق السريع (عبر REST أو لوحة المعلومات أو CLI
   أدناه). لا يُصدر النفق المسمّى عنوان URL عامًا لاستخراجه، ولذلك يُكتشف
   الاستعداد من اتصال cloudflared المسجّل بالحافة، وتُعرض قيمتا `publicUrl` و`apiUrl`
   من `CLOUDFLARED_HOSTNAME` (أو من اسم المضيف في أول قاعدة ingress بملف الإعداد).

### التفعيل / التعطيل عبر REST

تستخدم نقطة النهاية نص طلب `{action: "enable" | "disable"}`، وليس مساري
`start`/`stop` منفصلين. ويلزم توثيق الإدارة (جلسة مسؤول أو مفتاح API للمسؤول).

```bash
# تفعيل
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# الحالة
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# تعطيل
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

أو عبر لوحة المعلومات: **Settings → Tunnels → Cloudflare**.

### متغيرات البيئة الاختيارية

| المتغير                                              | الغرض                                                                                                                                                     |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | تجاوز مسار الملف التنفيذي. إذا كان معيّنًا وصالحًا، فسيستخدمه OmniRoute بدلًا من تنزيله.                                                                      |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | بروتوكول النقل (الافتراضي `http2`؛ ويتوفر أيضًا `quic` و`auto`).                                                                                           |
| `CLOUDFLARED_CONFIG`                                 | مسار ملف `config.yml` الخاص بـ cloudflared والمدار محليًا. عند تعيينه، يشغّل OmniRoute نفقًا **مُسمّى/دائمًا** (`tunnel --config <path> run`) بدلًا من نفق سريع. |
| `CLOUDFLARED_HOSTNAME`                               | يتجاوز اسم المضيف العام المُبلّغ عنه للنفق المُسمّى (مثل `ai.example.com`). وعند عدم تعيينه، يُقرأ من أول اسم مضيف ضمن `ingress` في ملف الإعداد.               |

## 2. ngrok

يستخدم `src/lib/ngrokTunnel.ts`**`@ngrok/ngrok` SDK** (قيد المعالجة، لا توجد عملية فرعية CLI ). يتم استيراد الوحدة الأصلية بتكاسل عند البداية لأول مرة حتى لا تؤدي الأنظمة الأساسية التي لا تحتوي على ثنائيات مُنشأة مسبقًا إلى تعطيل التطبيق عند التمهيد.

### المتطلبات الأساسية

1. قم بالتسجيل في <https://ngrok.com>.
2. انسخ رمز المصادقة الخاص بك من لوحة معلومات ngrok.
3. تقديمه إما عن طريق:
   - `.env`: `NGROK_AUTHTOKEN=<token>`، أو
   - لوحة القيادة:** إعدادات أنفاق → → ngrok** ، أو
   - جسم REST (لقطة واحدة): `{"action":"enable","authToken":"<token>"}`، يتم قبوله فقط من هذا الجهاز أو من شبكته المحلية (استرجاع أو LAN خاص، وليس من خلال وكيل عكسي أبدًا). تعمل لوحة المعلومات البعيدة على تمكين النفق باستخدام `NGROK_AUTHTOKEN` الخاص بالخادم.

إذا لم يتم تكوين أي منهما، فستُرجع الحالة `phase: "needs_auth"`.

### تمكين / تعطيل عبر REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

تتضمن الاستجابة `publicUrl` المعينة (على سبيل المثال `https://abcd-1234.ngrok-free.app`). يجب تكوين المجالات والمناطق وقواعد السياسة المخصصة في لوحة معلومات ngrok ، حيث يقوم — OmniRoute نفسه بإعادة توجيه الهدف المحلي URL إلى SDK.

## 3. Tailscale Funnel

يقوم `src/lib/tailscaleTunnel.ts` بتنسيق نظام `tailscale` CLI لكشف منفذ API المحلي عبر** قمع** (مخرج الإنترنت العام لـ Tailscale للخدمة). وهو يدعم دورة الحياة الكاملة: التثبيت، تسجيل الدخول، بدء البرنامج الخفي، التمكين، التعطيل.

يستدعي التنفيذ `tailscale funnel --bg <port>` (وضع الخلفية). العام URL له الشكل `https://<machine>.<tailnet>.ts.net/`.

### المتطلبات الأساسية

1. قم بتثبيت Tailscale (أو دع OmniRoute يفعل ذلك — راجع نقطة نهاية `install` أدناه).
2. قم بتسجيل الدخول (`tailscale login` أو عبر نقطة نهاية OmniRoute الخاصة بـ `login` ).
3. قم بتمكين مسار التحويل لشبكة Tailnet الخاصة بك في وحدة تحكم المشرف Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

في Linux و macOS يتطلب البرنامج الخفي (`tailscaled`) `sudo` للتحكم. تقبل نقاط النهاية POST حقل `sudoPassword` اختياريًا يتم إعادة توجيهه إلى ذاكرة التخزين المؤقت لكلمة مرور MITM الخاصة بـ OmniRoute(`getCachedPassword` / `setCachedPassword`) طوال مدة المكالمة. يستخدم Windows تثبيت الخدمة الافتراضية في `C:\Program Files\Tailscale\tailscale.exe`.

### ما تمكين وإيقاف التغيير

يدير OmniRoute إدخالًا واحدًا في Tailscale: `/` على المنفذ 443، مشيرًا إلى منفذ API الخاص به.

**يُمكَِن** يفتح هذا الإدخال. عندما يكون المنفذ 443 قيد الاستخدام بالفعل بواسطة إدخال Tailscale آخر، أو عندما لا يمكن قراءة الإدخالات الحالية، فإنه يجيب `409` مع السبب ولا يغير شيئًا.

**قف** يغلق هذا الإدخال، ثم يقرأ الإدخالات مرة أخرى لتأكيدها. إذا لم يكن من الممكن تأكيد ذلك، فإنه يجيب `500`، ويظل النفق محددًا على أنه ممكّن، ويمكنك التحقق من الحالة باستخدام `tailscale funnel status`. الجواب له حقلين آخرين:

| مجال     | قيمة             | معنى                                                               |
| -------- | ---------------- | ------------------------------------------------------------------ |
| `funnel` | `closed`         | القمع مغلق                                                         |
| `funnel` | `closed_port`    | تم إغلاق مسار التحويل، وهو الآن متوقف عن تشغيل المنفذ 443 بالكامل  |
| `funnel` | `open_elsewhere` | تم إغلاق مدخل OmniRoute، لكن هناك مدخل آخر يبقي المنفذ 443 مفتوحًا  |
| `daemon` | `stopped`        | OmniRoute بدأ `tailscaled`، وانتهى                                 |
| `daemon` | `not_ours`       | OmniRoute لم يبدأ تشغيل `tailscaled`، لذا فهو يستمر في التشغيل     |
| `daemon` | `needs_password` | بدأ OmniRoute `tailscaled`، ولكنه يحتاج إلى `sudoPassword` لإيقافه |
| `daemon` | `unverified`     | ليس من المؤكد أن OmniRoute بدأ `tailscaled` أو أنه انتهى           |
| `daemon` | `kept_in_use`    | OmniRoute بدأ `tailscaled`، ولكن يتم تقديم شيء آخر من خلاله        |

في Windows، Tailscale هي خدمة للجهاز بأكمله ولا توقفها OmniRoute أبدًا.

### نقاط النهاية REST

يتمتع Tailscale بسطح أكثر ثراءً من الواجهات الخلفية الأخرى نظرًا لأن التثبيت وتسجيل الدخول والبرنامج الخفي والنفق هي اهتمامات منفصلة.

| نقطة النهاية                          | طريقة  | غاية                                                              |
| ------------------------------------- | ------ | ----------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | حالة النفق المجمعة (`phase`، `tunnelUrl`، `apiUrl`، إلخ.)         |
| `/api/tunnels/tailscale/check`        | `GET`  | فحص المستوى الأدنى: مثبت؟ قمت بتسجيل الدخول؟ تشغيل الخفي؟         |
| `/api/tunnels/tailscale/install`      | `POST` | قم بتثبيت Tailscale (أحداث التقدم المتدفقة عبر SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | ابدأ `tailscaled` على Linux/macOS                                 |
| `/api/tunnels/tailscale/login`        | `POST` | بدء تدفق تسجيل الدخول؛ إرجاع `authUrl` لفتحه في المتصفح           |
| `/api/tunnels/tailscale/enable`       | `POST` | ابدأ مسار التحويل لمنفذ API                                       |
| `/api/tunnels/tailscale/disable`      | `POST` | أوقف القمع                                                        |

تتطلب جميع نقاط النهاية Tailscale مصادقة الإدارة (راجع `routeUtils.ts :: requireTailscaleAuth`).

مثال تمكين:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

إذا لم يتم تمكين المسار في وحدة تحكم المشرف، فستتضمن الاستجابة `funnelNotEnabled: true` بالإضافة إلى `enableUrl` لفتحه في المتصفح.

### vars env الاختيارية

| عامل            | غاية                             |
| --------------- | -------------------------------- |
| `TAILSCALE_BIN` | تجاوز المسار الثنائي `tailscale` |

## ملخص نقطة النهاية

| نقطة النهاية                          | طريقة  | جسم                                 | مصادقة |
| ------------------------------------- | ------ | ----------------------------------- | ------ |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | إدارة  |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | إدارة  |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | إدارة  |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | إدارة  |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | إدارة  |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | إدارة  |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | إدارة  |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | إدارة  |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | إدارة  |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | إدارة  |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | إدارة  |

لا توجد نقطة نهاية مركزية `/api/settings/tunnels` — كل واجهة خلفية مستقلة.

يقبل ngrok `POST` `authToken` في النص فقط من الاسترجاع أو LAN الخاص؛ يحصل المتصل عن بعد `403` ويقوم بتمكين النفق باستخدام `NGROK_AUTHTOKEN` الخاص بالخادم.

## اعتبارات رد نداء OAuth

عند إتاحة OmniRoute عبر نفق، يجب أن تنشئ لوحة المعلومات وتدفقات OAuth
عناوين URL لرد النداء باستخدام اسم المضيف **العام**، وليس `localhost`. وإلا
فسيعيد موفر OAuth توجيه المستخدم إلى عنوان URL لا تستطيع خوادمه الوصول إليه،
وستفشل المصافحة.

لا تتطلب تعديلات لوحة المعلومات وعمليات حفظ الإعدادات تثبيت اسم مضيف النفق في
`NEXT_PUBLIC_BASE_URL`. ترسل لوحة المعلومات المصادَق عليها طلبات غير آمنة من
المصدر نفسه باستخدام رمز CSRF مرتبط بالجلسة، ولذلك يمكن الاستمرار في استخدام
مضيفي Cloudflare Quick Tunnel المؤقتين لإدارة واجهة المستخدم العادية بعد تسجيل الدخول.

عيّن:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

وأعد تشغيل OmniRoute قبل بدء OAuth. يتغير عنوان URL في Cloudflare Quick
Tunnels المؤقتة بعد كل إعادة تشغيل، لذا يُفضَّل استخدام ngrok مع نطاق محجوز
أو Tailscale Funnel عند استخدام OAuth في بيئة الإنتاج.

## السلامة والمراقبة

تعرض لوحة المعلومات حالة النفق ضمن **الإعدادات ← الأنفاق**:

- الواجهة الخلفية النشطة (أو الواجهات النشطة) وقيمة `phase` الحالية (`stopped`، و`starting`، و`running`،
  و`needs_auth`، و`error`).
- عنوان URL العام الحالي وعنوان URL المشتق لواجهة API (`<publicUrl>/v1`).
- عنوان URL للهدف المحلي الذي يعيد النفق توجيه الحركة إليه.
- آخر رسالة خطأ، إن وُجدت.

للمراقبة البرمجية، استطلع نقاط نهاية `GET` الخاصة بكل واجهة خلفية. يُسمح بتشغيل أكثر
من واجهة خلفية واحدة في الوقت نفسه؛ وسيتتبع OmniRoute كلًا منها
بشكل مستقل.

## استكشاف الأخطاء وإصلاحها

### "لم يتم العثور على الثنائي cloudflared"

يحاول OmniRoute التثبيت التلقائي عند الاستخدام الأول. إذا تم حظر التثبيت (شبكة مقيدة، لا يوجد وصول إلى GitHub )، فقم بتنزيل `cloudflared` يدويًا من
<https://github.com/cloudflare/cloudflared/releases> وتعيين
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: رمز المصادقة مطلوب"

`phase: "needs_auth"` يعني عدم العثور على رمز مصادقة. قم بتعيين `NGROK_AUTHTOKEN` في `.env`، وقم بتكوينه عبر لوحة المعلومات، أو من هذا الجهاز أو شبكته المحلية، قم بتمرير `authToken` في نص تمكين POST.

### "مقياس الذيل: مسار التحويل غير ممكّن"

عندما تتضمن استجابة التمكين `funnelNotEnabled: true`، يتم تعطيل مسار التحويل للشبكة الخلفية الخاصة بك. افتح `enableUrl` الذي تم إرجاعه (أو صفحة ميزات وحدة تحكم المشرف) وقم بتشغيل المسار.

### "المنفذ 443 قيد الاستخدام بالفعل بواسطة إدخال Tailscale آخر"

قم بتشغيل `tailscale serve status` لمعرفة ما يستخدم المنفذ 443. انقل هذا الإدخال إلى منفذ آخر أو قم بإيقاف تشغيله، ثم قم بتمكين المسار مرة أخرى.

### نفق URL يتغير كسر OAuth

استخدم ngrok مع مجال محجوز أو Tailscale Funnel (كلاهما مستقر لكل عقدة). تعد الأنفاق السريعة Cloudflare سريعة الزوال حسب التصميم ولا يوصى بها لعمليات الاسترجاعات OAuth طويلة الأمد.

### تم رفض الإذن على Linux/macOS لـ Tailscale

`tailscaled` يحتاج إلى الجذر. قم بتوفير `sudoPassword` إلى نقطة نهاية POST ذات الصلة، أو قم بتشغيل البرنامج الخفي بنفسك (`sudo systemctl start tailscaled`).

## انظر أيضًا

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — وكيل صادر (1proxy وSOCKS5 وHTTP) لحركة
  البيانات الصادرة.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — القائمة الكاملة لمتغيرات البيئة، بما في ذلك
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md)،
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — بدائل للأنفاق من أجل استضافة عامة
  مستقرة.
- المصدر: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`،
  `src/app/api/tunnels/`.
