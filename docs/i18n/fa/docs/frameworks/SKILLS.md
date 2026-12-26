# Skills Framework (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **منبع حقیقت:** `src/lib/skills/` و `src/app/api/skills/`

OmniRoute چارچوب مهارتهای توسعهپذیری را ارائه میکند که به مدلهای زبان (و اپراتورها) امکان میدهد قابلیتهای قابل استفاده مجدد — از خواندن سیستم فایل و درخواستهای HTTP تا اجرای کد جعبهشناختی و مهارتهای بازار انتخاب شده بنویسند.

یک مهارت یک واحد کار نسخهسازی شده و با طرح واره است. OmniRoute میتواند مهارتها را بهعنوان تعاریف ابزار در درخواستهای خروجی تزریق کند، تماسهای ابزار را که از مدل برمیگردند را رهگیری کند، کنترلکننده تطبیق را اجرا کند، و در درخواستهای غیر جریانی با فعال بودن حلقه ابزار متعلق به سرور، نتیجه را به مدل برگرداند تا گفتگو ادامه یابد (به [پخش جریانی و حلقه ابزار متعلق به سرور](#streaming-and-the-server-owned-tool-loop) مراجعه کنید). مدل هرگز پیاده سازی — را فقط رابط ابزار نمی بیند.

---

## Agent Skills در مقابل Omni Skills

OmniRoute دو سیستم مهارتی متمایز اما مکمل دارد:

| بعد                         | **Omni Skills** (این سند)                                           | **مهارت های عامل**                                                                          |
| :-------------------------- | :------------------------------------------------------------------ | :------------------------------------------------------------------------------------------ |
| هدف                         | LLM tool injection + sandboxed execution                            | کاتالوگ SKILL.md برای عوامل خارجی برای کشف و مصرف                                           |
| منبع حقیقت                  | بازار `src/lib/skills/` +                                           | `src/lib/agentSkills/` + `skills/`                                                          |
| حالت زمان اجرا              | به درخواستهای خروجی تزریق میشود، در رویدادهای تماس ابزار اجرا میشود | کاتالوگ نشانه گذاری ثابت نقاط پایانی کشف + REST/MCP/A2A                                     |
| چه کسی از آن استفاده می کند | خود OmniRoute (مسیریابی ترکیبی، تماسهای LLM ورودی)                  | عوامل خارجی، مشتریان MCP ، ارکسترهای A2A                                                    |
| بشمار                       | متغیر (بازار محور)                                                  | 45 ورودی کاتالوگ (23 API + 21 CLI + 1 config)                                               |
| قالب                        | `SkillDefinition` با ابزار schema + handler                         | `SKILL.md` frontmatter + markdown body                                                      |
| کشف                         | `/api/skills/*` REST + `omniroute_skills_*` MCP tools               | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP ابزار + A2A `list-capabilities` |

**Omni Skills** آنها موتورهای اجرایی — هستند که وقتی LLM ابزاری را فراخوانی میکند، تعریف میکنند که OmniRoute _میتواند انجام دهد.

**مهارت های عامل** آنها کاتالوگ مستندات — هستند که آنها به عوامل خارجی _نحوه استفاده OmniRouteREST و CLIAPI توضیح می دهند، با فایل های SKILL.md ساختاریافته که می توانند مستقیماً به اعلان های عامل وارد شوند.

برای کاتالوگ Agent Skills، مولد، ابزار MCP و مهارت A2A ، [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) را ببینید.

---

## مفاهیم

### منابع مهارتی

سه منبع مهارت در یک رجیستری وجود دارند:

1. **مهارت های داخلی** (`src/lib/skills/builtins.ts`) — حمل با OmniRoute. موارد رایج را پوشش دهید:
   - `file_read`، `file_write` — در فضای کاری جعبه ایمنی کلید API تحت `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — خروجی HTTP از طریق `safeOutboundFetch` با `guard: "public-only"`
   - ارائه دهنده جستجوی قابل اتصال `web_search` — با ذخیره سازی (`executeWebSearch`)
   - `eval_code` — اجرای `node` یا `python` با سندباکس داکر
   - دستور shell `execute_command` — Docker-sandboxed
2. **SkillsMP** (بازار OmniRoute ) — از `https://skillsmp.com/api/v1/skills/search` واکشی شده است. `skillsmpApiKey` در تنظیمات نیاز دارد.
3. **SkillsSH** (کاتالوگ انجمن `skills.sh` ) — از `https://skills.sh/api/search` واکشی شده است. بدون نیاز به احراز هویت محتوای SKILL.md از GitHub خام استخراج شده است.

یک «ارائهدهنده فعال» واحدی را کنترل میکند که داشبورد از (`src/lib/skills/providerSettings.ts`) نصب میکند. آن را در زیر قرار دهید** تنظیمات حافظه و مهارت →** . پیش فرض: `skillsmp`.

### هویت مهارتی

مهارت ها توسط `name@version` در رجیستری حافظه (`src/lib/skills/registry.ts`) کلید می خورند. نسخه باید semver (`^\d+\.\d+\.\d+$`) باشد. `resolveVersion()` محدودیتهای `^`، `~`، `>`، `>=`، `<`، `<=`، `==` و تطابق دقیق را درک میکند.

### حالت مهارت

هر مهارت یک حالت زمان اجرا دارد که زمان تزریق آن را کنترل می کند:

| حالت   | رفتار                                                                                               |
| ------ | --------------------------------------------------------------------------------------------------- |
| `on`   | همیشه به عنوان یک تعریف ابزار تزریق می شود                                                          |
| `off`  | هرگز تزریق نمی شود، هرگز قابل اجرا نیست                                                             |
| `auto` | امتیاز در برابر درخواست دریافتی؛ فقط در صورتی تزریق می شود که امتیاز ≥ `AUTO_MIN_SCORE` (پیش فرض 3) |

`auto` پیش فرض برای مهارت های نصب شده در بازار است. `enabled=true` و `mode="off"` با هم به معنی "ثبتشده اما غیرفعال" — که `enabled` از طریق ستون قدیمی تغییر میدهند، همچنین `mode` را به هم میزند تا مسیرهای کد قدیمیتر ثابت بمانند (`src/app/api/skills/[id]/route.ts`).

مهارتها فقط به درخواستهایی تزریق میشوند که OmniRoute بدون استریم اجرا میشوند، بنابراین درخواستی با `"stream": true` معمولاً هیچکدام را دریافت نمیکند، هر حالتی که باشد. [به جریان و حلقه ابزار متعلق به سرور](#streaming-and-the-server-owned-tool-loop) مراجعه کنید.

### وضعیت (اعدام ها)

اجرای مهارت در جدول `skill_executions` با وضعیت های زیر ردیابی می شود (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### کش رجیستری

`SkillRegistry` یک تک تون با یک کش TTL 60 ثانیه ای (`registry.ts:14`) است. `loadFromDatabase()` ناتوان است و تماسهای همزمان را از طریق `pendingLoad` حذف میکند. هر گونه نوشتن (`register`/`unregister`/`unregisterById`) حافظه پنهان را باطل می کند. نسخه ها را از طریق `getSkillVersions(name)` و `resolveVersion(name, constraint)` جستجو کنید.

### تزریق آگاه از ارائه دهنده

`injectSkills()` در `src/lib/skills/injection.ts` نقطه ورود است که مهارت های ثبت شده را به تعاریف ابزار خاص ارائه دهنده تبدیل می کند:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

نام ابزار به صورت `name@version` رمزگذاری شده است تا زمانی که مدل آن را بازخوانی می کند، کنترل کننده بتواند نسخه مناسب را انتخاب کند.

### امتیاز دهی AUTO

هنگامی که `mode="auto"`، هر مهارت نامزد در برابر زمینه درخواست امتیاز داده می شود (`scoreAutoSkill()` در `injection.ts`):

| سیگنال                                                           | امتیاز         |
| ---------------------------------------------------------------- | -------------- |
| نام مهارت به طور کلمه در متن ظاهر می شود                         | +6             |
| هر کد نام با نشانه زمینه مطابقت دارد                             | +2             |
| هر زیررشته برچسب با زمینه مطابقت دارد                            | +3             |
| هر نشانه توضیحات با زمینه مطابقت دارد                            | +1             |
| دلیل پسزمینه با یک نشانه نام مطابقت دارد                         | + 2 در هر توکن |
| دلیل پسزمینه با یک برچسب مطابقت دارد                             | + 2 در هر توکن |
| اشاره ارائه دهنده در برچسب ها با ارائه دهنده درخواست مطابقت دارد | +2 / −2        |

مهارت های برتر `AUTO_MAX_SKILLS = 5` با `score >= AUTO_MIN_SCORE = 3` تزریق می شود. پیوندها با `installCount` (نزولی)، سپس نام حروف الفبا (`injection.ts:225-235`) شکسته می شوند.

### رهگیری تماس ابزار

`handleToolCallExecution()` در `src/lib/skills/interception.ts` پس از اینکه upstream یک پاسخ فراخوانی ابزار را برگرداند، توسط کنترل کننده چت فراخوانی می شود:

1. `extractToolCalls()` اشکال خاص ارائهدهنده را میخواند (OpenAI `tool_calls` / پاسخها `function_call`، Anthropic `tool_use`، Gemini `functionCalls`).
2. نام مستعار ابزار داخلی (مثلا `omniroute_web_search` → `web_search`) ابتدا حل می شود. هندلرهای داخلی به صورت خطی اجرا می شوند.
3. هر چیز دیگری از طریق `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` میگذرد.
4. نتایج به پاسخ اضافه میشوند: یک آرایه `tool_results` در تکمیلهای چت، موارد `function_call_output` در پاسخها API و بلوکهای متن دستیار ساده در پیامهای Anthropic ، زیرا Anthropic بلوکهای `tool_result` را فقط در پیامهای کاربر میپذیرد. استثنا `omniroute_web_search` است که به یک جفت `server_tool_use` + `web_search_tool_result` تبدیل می شود.

`customSkillExecutionEnabled` در زمینه اجرا می توان روی `false` تنظیم کرد تا فقط رهگیری داخلی را مجاز کند (که توسط مسیرهای درخواستی که به طور صریح کنترل کننده های تعریف شده توسط کاربر را غیرفعال می کنند استفاده می شود).

### جریان و حلقه ابزار متعلق به سرور

مهارتها و ابزارهای حافظه داخلی فقط به درخواستهایی تزریق میشوند که OmniRoute بدون جریان (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) اجرا میکند. OmniRoute تماسهای ابزار را فقط در مسیر غیر استریم رهگیری میکند، و کلاینت استریم ابزارهای خود را اجرا میکند، بنابراین درخواستی با `"stream": true` هیچ ابزار تزریقی دریافت نمیکند و هرگز ابزاری را که اعلام نکرده است به او تحویل نمیدهند. استثنا یک سرویس گیرنده پاسخهای جریانی API یا یک کلاینت Claude است که به Cursor هدایت میشود، که اعلام میکند یک ابزار `web_search` جایگزین OmniRoute با بک بازگشتی خود میشود: OmniRoute اجرا میشود که درخواست عدم پخش جریانی میکند و پاسخ نهایی را به صورت SSE (`open-sse/handlers/chatCore.ts`) بازپخش میکند، بنابراین از قوانین غیر جریانی زیر پیروی میکند. یک عامل جریانی که به مهارت یا حافظه نیاز دارد، میتواند به جای آن، با ابزار `omniroute_skills_*` (به [ابزار MCP](#mcp-tools) مراجعه کنید) و ابزار `omniroute_memory_*` ، آنها را از طریق MCP فراخوانی کند.

در یک درخواست غیر جریانی، آنچه بعد از فراخوانی یک مهارت تزریقی توسط مدل اتفاق میافتد به پرچم ویژگی `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) بستگی دارد که بهطور پیشفرض خاموش است:

- **پرچم گذاری کردن (پیش فرض).** OmniRoute مهارت را اجرا می کند و نتیجه را به پاسخ اضافه می کند، همانطور که در [Tool Call Interception](#tool-call-interception) توضیح داده شد، اما مدل را دوباره فراخوانی نمی کند، بنابراین مدل هرگز نتیجه را نمی بیند. در تکمیلهای چت، پاسخ همچنان با فراخوانی ابزار مدل (`finish_reason: "tool_calls"`) پایان مییابد و خروجی را در `tool_results` حمل میکند. برای ادامه، مشتری باید نتیجه را خودش ارسال کند.
- **پرچم گذاری کنید.** برای تکمیلهای چت (`/v1/chat/completions`) و پیامهای Anthropic (`/v1/messages`)، OmniRoute نتایج مهارت را به مدل برمیگرداند و پاسخ بعدی مدل (`src/lib/skills/serverOwnedToolLoop.ts`) را برمیگرداند. حداکثر 3 تماس بعدی (`MAX_FOLLOW_UPS`) با بودجه 120 ثانیه ای (`LOOP_BUDGET_MS`) برقرار می کند. حلقه زود متوقف می شود و پاسخ نتایج مهارت جمع آوری شده را به همراه می آورد، زمانی که مدل همچنین ابزاری را که مشتری اعلام کرده است فراخوانی می کند، زمانی که خروجی ابزار به حد مجاز خود می رسد، یا زمانی که تعداد پیگیری ها یا بودجه زمانی تمام می شود.

حلقه فقط برای آن دو APIs اجرا می شود. هرگز برای درخواستهای استریم یا پاسخهای API (`/v1/responses`) اجرا نمیشود، هر چه پرچم بگوید (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). اجرای آن در درخواستهای پخش جریانی در [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) ردیابی میشود.

---

## سندباکس Docker

مسیرهای کد غیرداخلی (`eval_code`، `execute_command`) از طریق `SandboxRunner` (`src/lib/skills/sandbox.ts`) درون Docker اجرا میشوند. هر کانتینر با گزینههای زیر راهاندازی میشود:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (وقتی readOnly=true است)
```

مقادیر پیشفرض (`SandboxRunner.DEFAULT_CONFIG`):

| فیلد             | مقدار پیشفرض    | توضیحات                                                                 |
| ---------------- | --------------- | ----------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | پیش از ارسال به `--cpus` بر 1000 تقسیم میشود                            |
| `memoryLimit`    | 256 MB          | محدودیت قطعی                                                            |
| `timeout`        | 30000 ms        | خاتمه نرم از طریق `SIGTERM` و سپس `docker kill`                         |
| `networkEnabled` | `false`         | به `--network none` تبدیل میشود                                         |
| `readOnly`       | `true`          | فایلسیستم ریشه فقطخواندنی است؛ `/tmp` و `/workspace` از نوع tmpfs هستند |

متدهای `SandboxRunner.kill(id)` و `killAll()` برای خاموشسازی در دسترساند؛ کانتینرهای در حال اجرا در `runningContainers: Map<string, ChildProcess>` ردیابی میشوند.

### متغیرهای محیطی سندباکس

از طریق `process.env` در `src/lib/skills/builtins.ts` پیکربندی میشوند:

| متغیر محیطی                       | مقدار پیشفرض      | کاربرد                                                                                           |
| --------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------ |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)  | سقف اندازه برای `file_read` و `file_write`                                                       |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | سقف اندازه بدنه پاسخ `http_request`                                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | سقف stdout/stderr بازگرداندهشده به فراخواننده                                                    |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | مهلت زمانی پیشفرض برای فرمانهای سندباکسشده؛ با سقف 60 s                                          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | کنترل اصلی خروجی شبکه. برای مجازکردن فعالسازی در هر فراخوانی، آن را روی `1` یا `true` تنظیم کنید |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (پایین را ببینید) | فهرست مجاز تصاویر Docker با جداکننده ویرگول                                                      |

تصاویر مجاز پیشفرض عبارتاند از: `alpine:3.20`، `node:22-alpine`، `python:3.12-alpine`. هر مورد افزودهشده از طریق `SKILLS_ALLOWED_SANDBOX_IMAGES` با مقادیر پیشفرض ادغام میشود؛ تصاویر ناشناخته توسط `normalizeImage()` رد میشوند.

> توجه: متغیر محیطی جداگانهای با نام `SKILLS_EXECUTION_TIMEOUT_MS` وجود ندارد. مهلت زمانی کنترلکننده خارج از سندباکس در `SkillExecutor` (`executor.ts:13`) بهصورت ثابت روی 30 s تنظیم شده است، اما میتوان آن را هنگام اجرا از طریق `skillExecutor.setTimeout(ms)` بازنویسی کرد.

### جداسازی فضای کاری

`file_read` و `file_write` هر مسیر را نسبت به فضای کاری مختص هر کلید API در `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` تفکیک میکنند. پیمایش مسیر (`..`) و بخشهای ممنوع (`.env`، `.git`، `.ssh`، `.omniroute`، `.codex`، `secrets`) پیش از هرگونه ورودی/خروجی دیسک رد میشوند.

### مقاومسازی HTTP

`http_request` (`builtins.ts:257`):

- فهرست مجاز متدها: `GET, HEAD, POST, PUT, PATCH, DELETE`
- هدرهای خروجی مسدودشده: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- تغییرمسیرها غیرفعالاند (`allowRedirect: false`)
- درخواستها از طریق `safeOutboundFetch` با `guard: "public-only"` مسیریابی میشوند (بازههای خصوصی/loopback مسدود هستند)
- پاسخ در `SKILLS_MAX_HTTP_RESPONSE_BYTES` قطع میشود؛ کلاینت مقدار `truncated: true` را مشاهده میکند

---

## ذخیرهسازی

طرحواره در دو migration قرار دارد:

- `src/lib/db/migrations/016_create_skills.sql` — جدولهای پایهٔ `skills` و `skill_executions`، با ایندکسهایی روی `(api_key_id, name)` و `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — فیلدهای `mode`، `source_provider`، `tags` (JSON) و `install_count` را به `skills` اضافه میکند.

مقدار `skill_executions.status` در سطح پایگاه داده محدود شده است: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

همه نقاط پایانی تحت `src/app/api/skills/` زندگی می کنند. نقاط پایانی مدیریت (`/api/skills`، `/api/skills/[id]`، `/api/skills/install`) نیاز دارند** مدیریت اعتبار** از طریق `requireManagementAuth()`. جریانهای marketplace/install از `isAuthenticated()` سبکتر (کلید جلسه یا API ) استفاده میکنند.

| نقطه پایانی | روش | هدف |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | مهارت های ثبت شده را فهرست کنید. `?q=`، `?mode=on                        | off | auto`، `?source=skillsmp | skillssh | local`، صفحه بندی پشتیبانی می کند |
| `/api/skills/[id]` | PUT | `enabled` یا `mode` را به روز کنید |
| `/api/skills/[id]` | DELETE | لغو ثبت نام با شناسه |
| `/api/skills/install` | POST | یک مهارت سفارشی را نصب کنید (شما کد کنترل کننده + ) |
| `/api/skills/marketplace` | GET | جستجو در کاتالوگ SkillsMP (در صورت خالی بودن `q` پیش فرض های محبوب را برمی گرداند) |
| `/api/skills/marketplace/install` | POST | یک مهارت SkillsMP نصب کنید (به ارائه دهنده فعال = `skillsmp` نیاز دارد) |
| `/api/skills/skillssh` | GET | کاتالوگ skills.sh را جستجو کنید (`?q=&limit=`, با سقف 100 ) |
| `/api/skills/skillssh/install` | POST | یک مهارت skills.sh نصب کنید (به ارائه دهنده فعال = `skillssh` نیاز دارد) |
| `/api/skills/executions` | GET | تاریخچه اجرای صفحه بندی شده (`?apiKeyId=`) |
| `/api/skills/executions` | POST | مهارت ثبت شده را به صورت موقت اجرا کنید |

نقطه پایانی `POST /api/skills/executions` وقتی `settings.skillsEnabled === false` (`executor.ts:42-45`) HTTP `503` با `{ error: "Skills execution is disabled..." }` برمیگرداند. اپراتورها می توانند سوئیچ اصلی را از آن برگردانند** تنظیمات → AI** .

### مثال: یک مهارت سفارشی نصب کنید

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

رشته `handlerCode` یک است** جستجوی نام کنترل کننده** کد — قابل اجرا نیست. مجری آن را از طریق `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) نگاشت می کند. نصبهای Marketplace متن `SKILL.md` را در این فیلد ذخیره میکند: زمانی که مدل چنین ابزاری را فراخوانی میکند، OmniRoute آن متن را تا 32000 کاراکتر بهعنوان نتیجه ابزار برمیگرداند و با اعلام زمان کوتاه شدن آن. منبع خودسرانه ارائه شده توسط کاربر ارزیابی نمی شود و هیچ کدی از یک بازار اجرا نمی شود.

---

## ابزارهای MCP

چهار ابزار MCP سطح مهارتها را پوشش میدهند (`open-sse/mcp-server/tools/skillTools.ts`). این ابزارها هنگام راهاندازی سرور MCP بهطور خودکار ثبت میشوند.

| ابزار                         | توضیحات                                                        |
| ----------------------------- | -------------------------------------------------------------- |
| `omniroute_skills_list`       | فهرست مهارتها؛ فیلترهای اختیاری: `apiKeyId`، `name`، `enabled` |
| `omniroute_skills_enable`     | فعال یا غیرفعالکردن یک مهارت با استفاده از `skillId`           |
| `omniroute_skills_execute`    | اجرای یک مهارت با بار ورودی                                    |
| `omniroute_skills_executions` | تاریخچه اجرای اخیر (پیشفرض 50، حداکثر 100)                     |

برای تنظیم انتقال و تخصیص محدودهها، به [MCP-SERVER.md](./MCP-SERVER.md) مراجعه کنید.

---

## افزودن یک مهارت جدید داخلی

1. **کنترل کننده را تعریف کنید** در `src/lib/skills/builtins.ts`. امضاء: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **مسیر کد Sandboxed؟** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` را صدا کن. `normalizeImage()` در برابر لیست مجاز استفاده کنید.
3. **مسیر سیستم فایل؟** همیشه قبل از لمس دیسک از `resolveWorkspacePath(input, context)` عبور کنید.
4. **تماس شبکه؟** استفاده از `safeOutboundFetch` با `guard: "public-only"`. هدرها را از طریق `sanitizeHeaders()` ضد عفونی کنید.
5. **ثبت نام کنید** با افزودن مدخل به `builtinSkills`.
6. **نام مستعار ابزار داخلی سیم** (اختیاری) در `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) اگر مدل بالادستی نام دیگری را منتشر کند.
7. **تست ها** در `src/lib/skills/__tests__/` (Vitest).

---

## افزودن یک مهارت سفارشی (غیرداخلی)

1. مدیریتکننده را هنگام راهاندازی فرایند ثبت کنید:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. مهارت را از طریق `POST /api/skills/install` درج کنید (فیلد `handlerCode` باید با نام مدیریتکننده ثبتشده مطابقت داشته باشد).
3. با استفاده از `PUT /api/skills/[id]`، مقدار `mode` را به `on` یا `auto` تغییر دهید.

---

## نکات عملیاتی

- **کلید اصلی:** تنظیم `settings.skillsEnabled = false` تمام اجراها را مسدود میکند و در `/api/skills/executions` پاسخ HTTP `503` برمیگرداند. رجیستری همچنان بارگذاری میشود.
- **محدودسازی خروجی شبکه:** برای ایزولهسازی کامل سندباکس از شبکه، `SKILLS_SANDBOX_NETWORK_ENABLED` را تنظیمنشده نگه دارید (حالت پیشفرض). مقدار `networkEnabled: true` در هر فراخوانی همچنان به فعالبودن دروازه اصلی نیاز دارد.
- **مجازکردن ایمیجهای مشخص:** برای گسترش فهرست مجاز، `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` را تنظیم کنید.
- **ممیزی اجراها:** هر دو مورد `/dashboard/skills/executions` و `omniroute_skills_executions` جدول `skill_executions` را واکشی میکنند. اجراهای موفق شامل `durationMs` و اجراهای ناموفق شامل `errorMessage` هستند.
- **بیاعتبارسازی کش:** پس از ویرایش دستی پایگاه داده، `skillRegistry.invalidateCache()` را فراخوانی کنید؛ در غیر این صورت 60 ثانیه منتظر بمانید.
- **فضای کاری ناشناس:** وقتی `apiKeyId` خالی باشد، هش تمام فراخوانیها به فضای کاری یکسان `"anonymous"` نگاشت میشود — کدی که اشتراکگذاری را در نظر میگیرد باید همیشه یک کلید واقعی ارسال کند.

---

## چرخه حیات اجرا (نسخه 3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) الف است** تک تن** که هر فراخوانی مهارت را مدیریت می کند. درک چرخه عمر آن برای اشکال زدایی وقفه های زمانی، تلاش های مجدد و وضعیت اجرا حیاتی است.

### چرخه حیات 5 مرحله ای

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### پیکربندی پیش فرض

| تنظیم     | پیش فرض          | قابل تنظیم از طریق             |
| --------- | ---------------- | ------------------------------ |
| `timeout` | `30000` (دهه 30) | `skillExecutor.setTimeout(ms)` |

> **مهم است** : مجری — تک تنی است که `setTimeout()` را فراخوانی می کند بر همه فراخوانی های بعدی در سطح جهانی تأثیر می گذارد. مهلت زمانی هر مهارت در حال حاضر پشتیبانی نمی شود. اگر برای هر مهارت به بازه های زمانی متفاوتی نیاز دارید، فرآیندهای جداگانه ای را ارسال کنید یا مجری را جدا کنید.

### ارزش های وضعیت

از `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **توجه داشته باشید** : وضعیت `TIMEOUT` در enum تعریف شده است اما هست** در واقع به DB نوشته نشده است** توسط مجری فعلی اجرای — سطح را به صورت `ERROR` با پیغام `"Skill execution timed out"` منقطع می کند. شماره وضعیت برای استفاده در آینده محفوظ است.

### بازرسی اعدام ها

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### رفتار را دوباره امتحان کنید

مجری دوباره تلاش نمی کند. روش `execute()` آن یک تلاش واحد را انجام می دهد. `maxRetries` هنوز یک فیلد از پیکربندی مهارت است (`SkillConfigSchema` در `src/lib/skills/schemas.ts`، پیشفرض `3`)، اما مجری آن را نمیخواند.

در حال حاضر، سعی مجدد باید در داخل خود کنترل کننده مهارت پیاده سازی شود. مهارت های داخلی در برابر مجری ثبت می شود (به عنوان مثال `registerBuiltinSkills(executor)`). هر کنترل کننده ای که ثبت کنید می تواند حلقه امتحان مجدد خود را بپیچد:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## جزئیات SkillMode

enum مربوط به `SkillMode` در مسیر (`src/lib/skills/types.ts`) کنترل میکند که مهارتها **چه زمانی و چگونه** فراخوانی شوند:

```ts
enum SkillMode {
  AUTO = "auto", // LLM تصمیم میگیرد چه زمانی مهارت را فراخوانی کند
  MANUAL = "manual", // فقط با درخواست صریح کاربر فراخوانی میشود
  HYBRID = "hybrid", // امتیازدهی AUTO بههمراه لغو دستی
}
```

> **نکته**: پایگاه کد `SkillMode` را بهشکل (AUTO/MANUAL/HYBRID) تعریف میکند، درحالیکه فیلد `Skill.mode` از ساختار متفاوتی (`"on" | "off" | "auto"`) استفاده میکند. این دو به یکدیگر مرتبطاند، اما یکسان نیستند — `SkillMode` برای سیاست اجراکننده است و `Skill.mode` برای فعالسازی هر مهارت بهصورت مجزا استفاده میشود.

### زمان استفاده از هر حالت

| حالت     | رفتار LLM                                                                                       | مورد استفاده                                    |
| -------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `AUTO`   | LLM میتواند هر زمان که لازم بداند مهارت را فراخوانی کند                                         | مهارتهای عمومی (خواندن فایلها، درخواستهای HTTP) |
| `MANUAL` | LLM نمیتواند مهارت را فراخوانی کند؛ فقط یک فراخوانی صریح API با `executeSkill` آن را اجرا میکند | عملیات حساس (نوشتن در پایگاه داده، پرداختها)    |
| `HYBRID` | LLM میتواند مهارت را پیشنهاد دهد؛ کاربر باید آن را تأیید کند                                    | مهارتهایی که اثر جانبی دارند، اما خطرناک نیستند |

### امتیازدهی AUTO

هنگامی که حالت `AUTO` فعال است، هر مهارت کاندید بر اساس بافت درخواست توسط
`scoreAutoSkill()` در `src/lib/skills/injection.ts` امتیازدهی میشود — یک سیستم
امتیازدهی عدد صحیح و افزایشی (تطابق نام مهارت، همپوشانی توکنهای نام/برچسب/توضیحات،
سرنخهای دلیل پسزمینه و امتیاز تشویقی/جریمه سرنخ ارائهدهنده). حداکثر
`AUTO_MAX_SKILLS = 5` مهارت برتر با `score >= AUTO_MIN_SCORE = 3` بهعنوان
ابزارهای قابل فراخوانی تزریق میشوند و تساویها ابتدا بر اساس `installCount` و سپس نام
شکسته میشوند. جدول کامل امتیازها را در بخش [**تولید شِمای ابزار ← امتیازدهی AUTO**](#auto-scoring)
که پیشتر در این سند آمده است، مشاهده کنید؛ هیچ آستانه اعشاری به سبک `0.6` و هیچ
امتیازدهی در `registry.ts` وجود ندارد.

---

## کاتالوگ مهارت های داخلی

OmniRoute با مجموعهای از مهارتهای داخلی (`src/lib/skills/builtins.ts`) ارائه میشود. رایج ترین آنها:

### دیگر دسته بندی های داخلی

| دسته بندی  | مهارت ها                                | حالت   |
| ---------- | --------------------------------------- | ------ |
| فایل I/O   | `file_read`, `file_write`               | AUTO   |
| HTTP       | `http_request`                          | AUTO   |
| جستجو کنید | `web_search`                            | AUTO   |
| کد اجرایی  | `eval_code` (صندباکس JavaScript/Python) | HYBRID |
| سیستم      | `execute_command` (اجرای CLI جعبه شنی)  | MANUAL |

### اضافه کردن یک مهارت سفارشی

برای نحوه افزودن مهارت سفارشی از طریق سیستم پلاگین به [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) مراجعه کنید.

---

## همچنین ببینید

- [MCP-SERVER.md](./MCP-SERVER.md) — ثبت ابزار MCP و روشهای انتقال
- [A2A-SERVER.md](./A2A-SERVER.md) — چرخهٔ حیات وظیفه در A2A و هدایت مهارت
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — مقدمهای برای کاربران
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — خط لولهٔ درخواست و نقشهٔ مؤلفهها
- منبع: `src/lib/skills/`، `src/app/api/skills/`، `open-sse/mcp-server/tools/skillTools.ts`
- آزمونها: `src/lib/skills/__tests__/integration.test.ts`
