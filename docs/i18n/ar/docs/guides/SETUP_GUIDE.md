# 📖 Setup Guide — OmniRoute (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> مرجع الإعداد الكامل لـ OmniRoute. للاطلاع على النسخة السريعة، راجع [البدء السريع في README](../README.md#-quick-start).

## جدول المحتويات

- [طرق التثبيت](#install-methods)
- [تكوين أداة CLI](#cli-tool-configuration)
- [إعداد البروتوكول (MCP + A2A)](#protocol-setup-mcp--a2a)
- [تكوين المهلة](#timeout-configuration)
- [وضع تقسيم المنفذ](#split-port-mode)
- [باطلة Linux (xbps-src)](#void-linux-xbps-src-template)
- [تحديث](#updating)
- [إلغاء التثبيت](#uninstalling)

---

<a id="install-methods"></a>

## طرق التثبيت

### نبم (مستحسن)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

تفتح لوحة المعلومات عند `http://localhost:20128` و API وقاعدة URL هي `http://localhost:20128/v1`.

> **مستخدمو npm:** يتخطى الأمر البرامج النصية لتثبيت الحزمة عن قصد. تحمل الحزم بالفعل الملفات الأصلية المعدة مسبقًا. لمعرفة كيفية التحقق منها، راجع [حظر البرامج النصية لتثبيت npm](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### com.pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **مستخدمو pnpm:** علامة `--allow-build` مطلوبة لتمكين البرامج النصية للبناء الأصلي لـ `better-sqlite3` و `@swc/core`. الأمر `pnpm approve-builds -g` غير مدعوم لعمليات التثبيت العامة على pnpm v11.

### قوس Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

تقوم [حزمة AUR](https://aur.archlinux.org/packages/omniroute-bin) بتثبيت OmniRoute وتوفر خدمة مستخدم systemd.

### من المصدر

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **ملاحظة Windows :** بشكل افتراضي، يستخدم OmniRoute `%APPDATA%\omniroute` عندما لا يكون دليل `%USERPROFILE%\.omniroute` القديم موجودًا. قم بتعيين `DATA_DIR` لاختيار موقع مختلف لدليل البيانات.

<!-- -->

> **ملحوظة:** يقوم `npm install` بإنشاء `.env` تلقائيًا من `.env.example` عند التشغيل لأول مرة. لن تحل عمليات التثبيت اللاحقة محل `.env` الموجود، لذلك يتم الحفاظ على التخصيصات. لإعادة زرع البذور، قم بحذف `.env` قبل إعادة التشغيل.

### Docker

راجع [دليل Docker](./DOCKER_GUIDE.md) للحصول على إعداد Docker الكامل بما في ذلك ملفات تعريف الإنشاء وCaddy HTTPS.

### تطبيق سطح المكتب (Electron)

تقوم OmniRoute بشحن غلاف سطح المكتب المبني على Electron 41 + Electro-Builder 26.10. البرامج النصية المتاحة (جذر مساحة العمل):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

إصدارات مثبتات سطح المكتب مرفقة بإصدارات GitHub. للحصول على التعمق الكامل Electron (التوقيع، جسر IPC، التوزيعات)، راجع [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### خادم بدون رأس (CI/automation)

بالنسبة للإعدادات غير المراقبة (Docker، Kubernetes، CI)، استخدم:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

بالدمج مع env vars (`INITIAL_PASSWORD`، `OMNIROUTE_WS_BRIDGE_SECRET`، وما إلى ذلك)، يتيح لك ذلك تدوير مثيل OmniRoute قابل للبرمجة بالكامل.

### خيارات CLI

| يأمر                    | وصف                                                                      |
| ----------------------- | ------------------------------------------------------------------------ |
| `omniroute`             | بدء تشغيل الخادم (`PORT=20128` و API ولوحة المعلومات على نفس المنفذ)     |
| `omniroute setup`       | إعداد CLI الموجه لكلمة المرور والمزود الأول                              |
| `omniroute doctor`      | قم بإجراء فحوصات السلامة المحلية دون بدء تشغيل الخادم                    |
| `omniroute providers`   | اكتشاف مقدمي الخدمات وإدراجهم والتحقق من صحتهم واختبارهم من CLI          |
| `omniroute config`      | تكوين أداة CLI، قائمة —، الحصول على التكوينات وتعيينها والتحقق من صحتها  |
| `omniroute status`      | لوحة معلومات الحالة غير المتصلة بالإنترنت، إصدار —، DB، الأدوات، التكوين |
| `omniroute logs`        | دفق سجلات الاستخدام من API (يدعم `--follow`)                             |
| `omniroute update`      | التحقق من وجود تحديثات OmniRoute أو تطبيقها                              |
| `omniroute provider`    | إدارة اتصالات الموفر — إضافة، قائمة، إزالة، اختبار، افتراضي              |
| `omniroute --port 3000` | اضبط منفذ canonical/API على 3000                                         |
| `omniroute --mcp`       | بدء تشغيل خادم MCP (نقل stdio)                                           |
| `omniroute --no-open`   | لا تفتح المتصفح تلقائيًا                                                  |
| `omniroute --help`      | إظهار المساعدة                                                           |

يمكن كتابة الإعداد بدون رأس باستخدام العلامات أو متغيرات البيئة:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

قم بتشغيل التشخيصات المحلية دون فتح لوحة المعلومات:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

إدارة مقدمي الخدمات من SSH أو البرامج النصية دون فتح لوحة المعلومات:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## تكوين أداة CLI

### 1) ربط مقدمي الخدمات وإنشاء مفتاح API

1. افتح Dashboard → `Providers` وقم بتوصيل موفر واحد على الأقل (مفتاح OAuth أو API ).
2. افتح Dashboard → `Endpoints` وقم بإنشاء مفتاح API.
3. (اختياري) افتح Dashboard → `Combos` وقم بتعيين السلسلة الاحتياطية.

### 2) قم بتوجيه أداة الترميز الخاصة بك

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

إذا لم يتمكن محررك من إرسال `Authorization: Bearer ...`، فاستخدم قاعدة التوافق المميزة بدلاً من ذلك:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

يقوم سجل الطلبات وسجل الاستخدام بتخزين هذه المسارات باستخدام `[redacted]` بدلاً من المفتاح. لا يزال الوكيل العكسي أو سجل الوصول الموجود أمام OmniRoute يرى URL بالكامل، لذا تفضل رأس `Authorization` عندما يتمكن المحرر من إرساله.

يعمل مع Claude Code Codex CLI Cursor و Cline و OpenClaw و OpenCode و SDKs المتوافق مع OpenAI.

#### التكوين التلقائي مع `setup-*`

بدلاً من لصق URL الأساسي والمفتاح يدويًا، اسمح لـ OmniRoute بكتابة التكوين الخاص بكل أداة من كتالوج النموذج المباشر. أمر واحد لكل أداة:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

يقبل كل منهم `--remote <url> --api-key <key>` لتكوين أداة محلية مقابل ملف** بعيد** OmniRoute، بالإضافة إلى `--dry-run` للمعاينة. لتشغيل CLI مع حقن env الصحيح وعدم كتابة أي تكوين على الإطلاق، استخدم المشغل العام `omniroute run <target>` (claude، codex، aider، goose، opencode، qwen،gemini)؛ تظل قاذفات الأدوات القديمة `omniroute launch` (Claude Code) و `omniroute launch-codex` (Codex) متاحة.

للحصول على الجدول الكامل (ما يكتبه كل أمر، كل علامة، محلي مقابل بعيد، اصطلاحات `/v1` لعنوان URL الأساسي)، راجع** [التكامل CLI](./CLI-INTEGRATIONS.md)** .

للحصول على تكوين تفصيلي لكل أداة (Claude Code و Codex CLI و Cursor و Cline و OpenClaw و Kilo Code و Copilot والمزيد)، راجع القسم المخصص** [دليل أدوات CLI](../reference/CLI-TOOLS.md)** .

---

## إعداد البروتوكول (MCP + A2A)

### إعداد MCP (بروتوكول السياق النموذجي)

بدء نقل MCP في وضع stdio:

```bash
omniroute --mcp
```

تدفق التحقق الموصى به:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### تكوين العميل MCP

**Claude Code:**

يتصل Claude Code عبر HTTP، والذي لا يبدأ تشغيله `omniroute --mcp` (stdio). يتم إيقاف تشغيل نقل HTTP بشكل افتراضي: قم بتمكينه على الخادم قيد التشغيل أولاً. عند تمكين تسجيل الدخول إلى لوحة المعلومات، يحصل الطلب الذي لا يحتوي على بيانات اعتماد على `401`، لذا قم بتمرير مفتاح API الذي يحمل `mcp:connect` (أو `manage`) ؛ يحتاج المفتاح الذي لا يحتوي على `manage`/`admin` أيضًا إلى نطاق كل أداة (راجع [نطاقات أداة MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

أضف إلى إعدادات MCP الخاصة بك (stdio، مع المفتاح بحيث يكون لدى المتصل مدير):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

أو، عندما يكون `mcpTransport` هو `streamable-http` (اضبطه على `/dashboard/mcp` أو مع `omniroute mcp enable --transport streamable-http`) ، قم بتوجيه إدخال خادم MCP البعيد الخاص بالعميل إلى `http://localhost:20128/api/mcp/stream`.

ينتقل المفتاح كـ `Authorization: Bearer <api-key>` (راجع [MCP Server → الوصول عن بعد](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) للمضيفين البعيدين؛ يحتاج المفتاح البعيد `mcp:connect` بالإضافة إلى نطاقات read/write الخاصة به).

**وثائق MCP الكاملة:** أدوات [MCP Server README](../../open-sse/mcp-server/README.md) — وتكوينات IDE وعملاء Python/TS/Go. مرجع عامل التشغيل لأدوات CCR/dedup للضغط (العلامات، المتطلبات الأساسية، نطاقات كل أداة، ترقيم صفحات الاسترجاع، التشخيصات): [محركات الضغط → المتطلبات الأساسية / دليل المشغل](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### إعداد A2A (بروتوكول وكيل إلى وكيل)

التحقق من بطاقة الوكيل:

```bash
curl http://localhost:20128/.well-known/agent.json
```

إرسال مهمة:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**وثائق A2A الكاملة:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0، المهارات، التدفق، دورة حياة المهمة.

---

## تكوين المهلة

### المهلات الأساسية

بالنسبة لمعظم عمليات النشر، تحتاج فقط إلى هذين المتغيرين:

| عامل                     | تقصير                    | غاية                                                                                                                       |
| ------------------------ | ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                 | خط أساسي مشترك لانتهاء مهلة بدء الاستجابة الأولية، ومهلات Undici المخفية، وطلبات بصمة TLS، ومهلات API Bridge request/proxy |
| `STREAM_IDLE_TIMEOUT_MS` | يرث `REQUEST_TIMEOUT_MS` | الحد الأقصى للفجوة بين قطع الدفق قبل أن يقوم OmniRoute بإجهاض دفق SSE                                                      |

يتم الحفاظ على التوافق مع الإصدارات السابقة: لا تزال متغيرات مهلة `FETCH_TIMEOUT_MS` و `API_BRIDGE_PROXY_TIMEOUT_MS` وغيرها من متغيرات المهلة لكل طبقة تعمل وتتجاوز الخط الأساسي المشترك.

### ملاحظات خاصة بالمزود

بالنسبة لعمليات البث المتوافقة مع Claude Code(`anthropic-compatible-cc-*`)، تستمد OmniRoute رأس `X-Stainless-Timeout` الصادر من مهلة الجلب التي تم حلها بحيث تظل مهلات القراءة من جانب الموفر متوافقة مع تكوين env الخاص بك.

بالنسبة للوكلاء العكسيين المتوافقين مع Claude Code التابعين لجهات خارجية، يحافظ OmniRoute على مجموعة `anthropic-beta` الافتراضية متحفظة، وعندما يتم ترك `Client Cache Control` على `Auto`، يقوم فقط بإعادة توجيه علامات `cache_control` المقدمة من العميل. قم بتمكين التبديل لكل اتصال "تمكين الإصدار التجريبي من التفكير المنقح" فقط عندما يتطلب المنبع على وجه التحديد تدفقات التفكير Claude المنقحة.

### تجاوزات المهلة المتقدمة

| عامل                                     | تقصير                                      | غاية                                                                            |
| ---------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | يرث `REQUEST_TIMEOUT_MS`                   | يتم استخدام مهلة بدء الاستجابة الأولية حتى وصول رؤوس الاستجابة                  |
| `FETCH_HEADERS_TIMEOUT_MS`               | يرث `FETCH_TIMEOUT_MS`                     | الحد الزمني لـ Undici لتلقي رؤوس الاستجابة الأولية                              |
| `FETCH_BODY_TIMEOUT_MS`                  | يرث `FETCH_TIMEOUT_MS`                     | الحد الزمني لـ Undici بين أجزاء النص الأساسي (`0` بتعطيله)                      |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP مهلة الاتصال                                                         |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici مهلة مأخذ التوصيل الخمول                                                 |
| `TLS_CLIENT_TIMEOUT_MS`                  | يرث `FETCH_TIMEOUT_MS`                     | انتهت المهلة المحددة لطلبات بصمات الأصابع TLS التي تم إجراؤها من خلال `wreq-js` |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | يرث `REQUEST_TIMEOUT_MS` أو `600000`       | انتهت المهلة لإعادة توجيه وكيل `/v1` من منفذ API إلى منفذ لوحة المعلومات        |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | انتهت مهلة الطلب الوارد على خادم جسر API                                        |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | انتهت مهلة الرأس الوارد على خادم جسر API                                        |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | مهلة البقاء على قيد الحياة على خادم جسر API                                     |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | انتهت مهلة عدم نشاط المقبس على خادم جسر API (يقوم `0` بتعطيله)                  |

> **ملحوظة:** بالنسبة لطلبات البث، يغطي `FETCH_TIMEOUT_MS` فقط إعداد الاتصال/انتظار الاستجابة الأولية الأولى. بمجرد تنشيط الدفق، سيتم إحباط OmniRoute فقط في حالة التوقف الفعلي (`STREAM_IDLE_TIMEOUT_MS`) أو عدم نشاط جسم Undici (`FETCH_BODY_TIMEOUT_MS`).

### عكس توافق الوكيل

إذا قمت بتشغيل OmniRoute خلف Nginx أو Caddy أو Cloudflare أو وكيل عكسي آخر، فتأكد من أن مهلات الوكيل أعلى أيضًا من مهلات OmniRoute stream/fetch.

يقوم الوكيل أيضًا بقطع الاتصال الذي يظل صامتًا لفترة طويلة جدًا. تعتمد مدة بقاء الإجابة صامتة على نوعها:

- أ** تدفق** ليس صامتا. يرسل OmniRoute نبضة قلب كل 15 ثانية (`SSE_HEARTBEAT_INTERVAL_MS`، `0` يطفئها). إنه Anthropic `ping` أو مقطع OpenAI بدون خيارات (قطعة فارغة على مسار Gemini ) أو حدث Responses `response.in_progress`. بالنسبة لتنسيقات الدفق الأخرى، يكون نبض القلب عبارة عن سطر تعليق `:`، ويتم إرساله فقط عندما `OMNIROUTE_SSE_COMMENTS=on`.
- أ** غير المتدفقة** الجواب صامت حتى يصبح جاهزا. OmniRoute لا يرسل شيئًا في ذلك الوقت إلا إذا قمت بتعيين `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. وينطبق ذلك على `/v1/messages` و `/v1/responses` و `/v1/chat/completions`.

لا تتم إضافة هذه الإشارات عندما يجيب Bifrost Sidecar أو الموفر المعين في `OMNIROUTE_SELF_HOSTED_PROVIDERS` على `/v1/chat/completions` أو عندما يقوم Bifrost ببث `/v1/messages`. هناك، قم بتعيين حد الوكيل فوق أطول فترة صمت للمنبع.

| حد                                            | ما يقطع                                     | ما يجب القيام به                                                                                                                                                                                                           |
| --------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (افتراضي 60 ثانية) | اتصال بدون بايت من OmniRoute لفترة طويلة    | تبقى التدفقات مفتوحة بسبب نبضات القلب. بالنسبة للإجابات غير المتدفقة، قم بتعيينها فوق أبطأ إجابتك، أو قم بتعيين `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. يستخدم [دليل VM](../ops/VM_DEPLOYMENT_GUIDE.md) `600s`.                |
| Cloudflare (خطأ 524)                          | اتصال بدون بايت من OmniRoute لمدة 125 ثانية | تعيين `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. بعد ذلك الوقت، يرسل OmniRoute `200` أولاً. ثم يصل الخطأ المتأخر كنص خطأ JSON ضمن `200`. يمكن لمناطق المؤسسة فقط رفع الحد الأقصى إلى 6000 ثانية.                             |
| `requestTimeout` للخادم الرئيسي               | طلب لم ينته العميل من إرساله بعد 300 ثانية  | لا شئ. إنه الإعداد الافتراضي للعقدة، ولا يقوم OmniRoute بتعيينه على الخادم الرئيسي. لا يقطع الطلب المكتمل وينتظر إجابة بطيئة. في وضع المنفذ المقسم، يستخدم منفذ API `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (الجدول أعلاه). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` معطل بشكل افتراضي. انظر [ENVIRONMENT.md](../reference/ENVIRONMENT.md) للحصول على النص الكامل.

---

## وضع المنافذ المنفصلة

شغّل واجهة API ولوحة التحكم على منافذ منفصلة للسيناريوهات المتقدمة (الوكيل العكسي، وشبكات الحاويات):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# واجهة API:    http://localhost:20128/v1
# لوحة التحكم: http://localhost:20129
```

---

## قالب Linux (xbps-src) باطل

بالنسبة لمستخدمي Void Linux، يمكنك إنشاء حزمة أصلية باستخدام `xbps-src`. احفظ هذه الكتلة باسم `srcpkgs/omniroute/template`:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## تحديث

تقوم هذه الخطوات بتحديث npm install عمومي (`npm install -g omniroute`). يقوم الأمر `omniroute update` بتشغيل `npm install -g`.

1. **قم بعمل نسخة احتياطية من البيانات الخاصة بك.** يقوم التحديث بعمل نسخة من ملفات برنامج CLI فقط. لا ينسخ قاعدة البيانات الخاصة بك.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **التحقق من وجود إصدار جديد.**

   ```bash
   omniroute update --check
   ```

   رمز الخروج هو `0` عندما تكون على اطلاع. يكون `1` عند وجود إصدار أحدث، أو عندما لا يمكن قراءة الإصدار الأحدث.

3. **تطبيق التحديث.**

   ```bash
   omniroute update --apply
   ```

   `--apply` لا يطلب التأكيد. أضف `--dry-run` بدلاً من ذلك لرؤية أمر التثبيت دون تشغيله. للتحديث يدويًا، قم بتشغيل نفس الأمر الذي يقوم المحدث بتشغيله:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **أعد تشغيل الخادم.** يحتفظ الخادم قيد التشغيل بالإصدار القديم حتى يتم إعادة تشغيله.

   ```bash
   omniroute restart
   ```

   إذا بدأت الخادم بـ `--port`، فاكتب نفس `--port` هنا. إذا قام systemd أو PM2 بتشغيل الخادم، فأعد تشغيله باستخدام تلك الأداة.

للحصول على الاسترداد التلقائي، أضف العلامة إلى التحديث نفسه: `omniroute update --apply --rollback-on-failure`. إذا لم يبدأ الإصدار الجديد، يقوم المُحدِّث بإرجاع الإصدار السابق وبياناته مرة أخرى. لا تقوم العلامة بإصلاح التحديث الذي فشل بالفعل بدونها. إنه يعمل مع npm install عالمي على Linux مع خدمة خفية. راجع [الاسترداد من تحديث فاشل](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

لاستعادة نسخة احتياطية للبيانات، قم بإيقاف الخادم أولاً. يرفض `omniroute restore` التشغيل أثناء تشغيل الخادم.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## إلغاء التثبيت

| الأمر                    | الإجراء                                                                       |
| ------------------------ | ----------------------------------------------------------------------------- |
| `npm run uninstall`      | يزيل تطبيق النظام، لكنه **يحتفظ بقاعدة بياناتك وإعداداتك** في `~/.omniroute`. |
| `npm run uninstall:full` | يزيل التطبيق **ويمحو نهائيًا جميع الإعدادات والمفاتيح وقواعد البيانات**.       |

> للحصول على تعليمات مفصّلة لإلغاء التثبيت عبر جميع الطرق، راجع [UNINSTALL.md](./UNINSTALL.md).
