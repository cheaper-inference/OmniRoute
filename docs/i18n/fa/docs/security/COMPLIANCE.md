# Compliance & Audit (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **منبع حقیقت:** `src/lib/compliance/`، `src/app/api/compliance/`

OmniRoute اقدامات اداری، رویدادهای احراز هویت، تغییرات چرخه عمر اعتبار ارائه دهنده، و فراخوانی ابزار MCP را در جداول حسابرسی با پشتیبانی SQLite ثبت می کند. این صفحه موارد ثبتشده، محل زندگی، مدت زمان نگهداری، نحوه انصراف کلیدهای API و نحوه پرسوجو از دادهها را پوشش میدهد.

پیاده سازی در `src/lib/compliance/index.ts` (T-43 — "کنترل های انطباق") و `src/lib/compliance/providerAudit.ts` زندگی می کند. ممیزی مینویسد هرگز پرتاب نمیشود: در صورت شکست، تماس بیصدا بلعیده میشود، بنابراین گزارش حسابرسی نمیتواند جریان درخواست اصلی را بشکند.

## آنچه ثبت می شود

### رویدادهای حسابرسی اداری (`audit_log`)

هر تماس به `logAuditEvent({ action, actor, target, details, ... })` یک ردیف ایجاد می کند. رشته های اکشن از الگوی `domain.verb` (یا `domain.verb.outcome`) پیروی می کنند. انواع اقدامات درون درختی تایید شده عبارتند از:

| اقدام                                | منبع                                                                |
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

هر ورودی `action`، `actor` (پیشفرض به `"system"`)، `target`، `details`/`metadata` (JSON)، `ip_address`، `resource_type`، `status`، `request_id`، و `timestamp` را میگیرد. کلیدهای حساس (`apiKey`، `accessToken`، `refreshToken`، `password`، هر چیزی که با `*token`/`*secret`/`*apikey` و غیره مطابقت داشته باشد) قبل از نوشتن ردیف به صورت بازگشتی به `"[redacted]"` تبدیل میشوند.

ردیفهای `api_key.auth.touch` ابردادههای موفق کلید API و خواندههای اکتشافی (GET/HEAD) را ثبت میکنند که هرگز به گزارش درخواست نمیرسند: کدام کلید، چه زمانی، و مسیر نرمالشده، ادغام شده و در 1000 ردیف محدود شده است. کلیدهای دارای `noLog` و کلید محیطی حذف می شوند. آدرس IP تماسگیرنده و عامل کاربر فقط زمانی اضافه میشوند که پرچم ویژگی `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` روشن باشد (به طور پیشفرض خاموش).

### فراخوانی ابزار MCP (`mcp_tool_audit`)

هر فراخوانی ابزار MCP یک ردیف از طریق `open-sse/mcp-server/audit.ts` می نویسد. طرحواره (از `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| ستون             | یادداشت ها                        |
| ---------------- | --------------------------------- |
| `id`             | افزایش خودکار                     |
| `tool_name`      | شناسه ابزار MCP                   |
| `input_hash`     | ورودی sha256 (بدون بار ذخیره شده) |
| `output_summary` | خلاصه کوتاه و کوتاه               |
| `duration_ms`    | زمان دیوار                        |
| `api_key_id`     | تماس گیرنده (غیرقابل استفاده)     |
| `success`        | `1` / `0`                         |
| `error_code`     | کد خطای ترمینال در صورت خرابی     |
| `created_at`     | مهر زمانی ISO                     |

### گزارش های درخواست / استفاده

اینها تله متری عملیاتی هستند (نه کاملاً حسابرسی مدیریتی) اما خط لوله حفظ یکسانی دارند:

- جمع آوری استفاده از `usage_history` — در هر درخواست
- `call_logs` — گزارش کامل به ازای هر درخواست (با توجه به سرپوش ردیف، به زیر مراجعه کنید)
- گزارش ترافیک پراکسی `proxy_logs` — (مطابق با محدودیت ردیف)
- ثبت درخواست تفصیلی میراث `request_detail_logs` — (در صورت وجود همچنان هرس می شود)

## شِمای ذخیرهسازی

جدول `audit_log` در اولین استفاده، بهصورت تنبل توسط `ensureAuditLogSchema()` ایجاد میشود:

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

ایندکسها روی `timestamp`، `action`، `actor`، `resource_type`،
`status` و `request_id` ایجاد میشوند. ستونهای مفقود در پایگاههای داده قدیمی، در صورت نیاز از طریق
`ALTER TABLE` اضافه میشوند.

## نگهداری و پاکسازی

کنترلهای محیطی برای حفظ گزارش و محدودیتهای ردیف عبارتند از:

| Env var                     | پیش فرض  | اعمال می شود                                     |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | تریم کلاهک ردیفی برای `call_logs`                |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | تریم کلاهک ردیفی برای `proxy_logs`               |

راهاندازی و پاکسازی تاریخچه استفاده برنامهریزیشده هر دو از `retention.usageHistory` استفاده میکنند که در صورت نیاز برای پوشش پنجرههای محدود استفاده فعال گسترش مییابد. اگر مجوز راهاندازی نتواند آن خطمشی را بخواند، حذف سابقه استفاده را رد میکند.

`cleanupExpiredLogs()` پاس حفظ را اجرا می کند. پس از راهاندازی سرور از `src/instrumentation-node.ts` بدون انتظار برنامهریزی میشود، بنابراین راهاندازی منتظر نمیماند تا یک بک لاگ بزرگ منقضی شده `usage_history` جمعآوری و حذف شود. پاس در پسزمینه یک روز UTC به ازای هر عبارت اجرا میشود و بین روزها حاصل میشود (مجموعه و حذف هر روز همچنان به صورت همزمان در SQLite اجرا میشود)، و پاس حفظ برنامهریزیشده به جای همپوشانی، پشت سر آن سریال میشود. هر اجرا یک رویداد ممیزی `compliance.cleanup` را با تعداد حذف هر جدول ثبت میکند و پاس سابقه استفاده یک خط پیشرفت را در هر روز حذف شده ثبت میکند. برای جلوگیری از قفل نوشتن طولانی، برش لاگ پروکسی به صورت دستهای (`BATCH_SIZE = 5000`) انجام میشود. ردیفهای `call_logs` منقضی شده و ردیفهای بالای سرپوش `call_logs` هر بار ۵۰۰ حذف میشوند. پاس پس از هر یک از این دستهها به حلقه رویداد تسلیم میشود، بنابراین درخواستها در این بین ارائه میشوند.

پاکسازی تاریخچه درخواست دستی از حفظ جدا است. صفحه Request Logs `POST /api/settings/purge-request-history` را فراخوانی میکند که `call_logs`، `request_detail_logs` قدیمی و آرتیفکتهای درخواست محلی را تحت `${DATA_DIR}/call_logs/` حذف میکند.

پیشفرضها در `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`، `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) تعریف میشوند.

## انصراف `noLog` (به ازای هر کلید API )

کلیدهای API را می توان پرچم گذاری کرد تا ترافیک تماس پایین دست آنها ثبت نشود. پرچم روی جدول `api_keys` (`no_log INTEGER DEFAULT 0`) زندگی میکند و در مجموعهای در حافظه برای جستجوهای مسیر داغ منعکس میشود.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

یاوران (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — ورودی حافظه را تغییر دهید
- `isNoLog(apiKeyId)` — در مسیر درخواست بررسی شد. به یک خواندن کش 30 ثانیه ای از `api_keys.no_log` برمی گردد
- `NO_LOG_API_KEY_IDS` (env، جدا شده با کاما) — از قبل در مجموعه حافظه در بوت بارگذاری شده است. زمانی مفید است که نمی توانید ستون را مستقیماً تغییر دهید

رویدادهای حسابرسی اداری (ورود، تغییرات ارائه دهنده، تماس ابزار MCP و غیره) هستند** نه** تحت تأثیر `noLog` — فقط ثبت ترافیک هر درخواست منتفی است.

### انصراف هر درخواست (`x-omniroute-no-log`)

یک مشتری می تواند بدون ایجاد یک کلید اختصاصی، یک درخواست استنتاج منفرد را از حالت پایداری بار انتخاب کند. در صورت درخواست، `x-omniroute-no-log: true` ارسال کنید (`1` و `yes` نیز پذیرفته می شوند، بدون حروف بزرگ). این برای هر مسیر خانواده چت که از طریق کنترل کننده چت اجرا می شود اعمال می شود: تکمیل های چت، پاسخ ها، پیام ها، تکمیل ها و مسیر سازگار با Gemini. ردیف ثبت تماس همچنان با مهر زمان، مدل، ارائهدهنده، وضعیت، مدت زمان و تعداد نشانهها نوشته میشود، اما `request_body`، `response_body`، خلاصههای درخواست و مصنوعات خط لوله حذف شدهاند.

سرصفحه ORed با پرچم کلید است: یک کلید no-log بدون در نظر گرفتن سرصفحه بدون ورود به سیستم باقی می ماند و سربرگ نمی تواند ثبت مجدد را برای یک کلید no-log دوباره فعال کند. هدر قبل از ارسال درخواست در بالادست حذف می شود.

این هدر انجام می دهد** نه** استخراج حافظه یا حافظه پنهان معنایی را غیرفعال کنید. زمانی که درخواست نباید محتوایی در آن زیرسیستم ها وجود داشته باشد، `x-omniroute-no-memory: true` و `x-omniroute-no-cache: true` را در کنار آن ارسال کنید.

## REST API

| نقطه پایانی                 | روش   | توضیحات                                         | احراز هویت |
| --------------------------- | ----- | ----------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | ورودی های حسابرسی مدیریت صفحه بندی شده با فیلتر | مدیریت     |
| `/api/mcp/audit`            | `GET` | ورودی های حسابرسی ابزار MCP صفحه بندی شده       | (sse باز)  |
| `/api/mcp/audit/stats`      | `GET` | مجموع آمار ممیزی MCP                            | (sse باز)  |

هیچ نقطه پایانی صادرات CSV امروز ارسال نمی شود صادرات — از داشبورد یا پرس و جو از پایگاه داده SQLite به طور مستقیم.

### استعلام `/api/compliance/audit-log`

پارامترهای پرس و جو پشتیبانی شده (همه اختیاری هستند، همه از تطبیق `LIKE %value%` برای فیلترهای متن استفاده می کنند):

- `action`، `actor`، `target`، `resourceType` (یا `resource_type`)، `status`، `requestId` (یا `request_id`)
- `from` / `since`، `to` / `until` — ISO مُهرهای زمانی، یا تاریخ به تنهایی (`YYYY-MM-DD`). یک تاریخ به تنهایی از نیمه شب UTC در `from` / `since` شروع می شود و تمام روز را شامل می شود، به UTC، به `to` / `until`
- `limit` (پیشفرض `50`، min `1`، حداکثر `500`)
- `offset` (پیشفرض `0`، حداکثر `10_000`)

پاسخ یک آرایه JSON است. ابرداده صفحهبندی در سرصفحهها بازگردانده میشود: `x-total-count`، `x-page-limit`، `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## داشبورد

داشبورد، دادههای ممیزی را در **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) ارائه میکند. این صفحه دو زبانه دارد:

- **انطباق** (`ComplianceTab.tsx`) — رویدادهای ممیزی مدیر از
  `/api/compliance/audit-log`. امکان فیلتر بر اساس نوع رویداد، شدت (اطلاعاتی / هشدار
  / بحرانی، استخراجشده از action + status) و بازه زمانی وجود دارد. شدت بر اساس
  رشتههای action/status در سمت کلاینت محاسبه میشود.
- **MCP** (`McpAuditTab.tsx`) — ممیزی ابزار MCP از `/api/mcp/audit`، همراه با
  فیلترهای نام ابزار و موفقیت/شکست.

هر دو زبانه از صفحهبندی با اندازه صفحه `50` (انطباق) و `25` (MCP) استفاده میکنند.

## توابع کمکی اعتبارنامه ارائهدهنده

`src/lib/compliance/providerAudit.ts` توابع کمکی شکلدهی داده را فراهم میکند که مسیرهای
مدیریت ارائهدهنده هنگام انتشار رویدادهای اعتبارنامه از آنها استفاده میکنند:

- `summarizeProviderConnectionForAudit(connection)` — پیش از نوشتهشدن اسنپشات اتصال
  در `details`، مقادیر `apiKey`، `accessToken`، `refreshToken`، `idToken` و
  `providerSpecificData.consoleApiKey` را حذف میکند.
- `getProviderAuditTarget(connection)` — یک رشته پایدار
  `"<provider>:<name|id>"` را برای فیلد `target` میسازد.
- `extractProviderWarnings(...payloads)` — پاسخهای ارائهدهنده را برای یافتن
  هشدارهای خطمشی/ایمنی (`[sanitizer]`، `prompt injection detected`،
  `content has been filtered`، `safety filter`، `policy violation`) اسکن میکند و
  حداکثر 5 مورد را نمایش میدهد که هرکدام به 400 نویسه محدود شدهاند.

## بهترین شیوهها

- کلیدهای API که دادههای PII (حقوقی، پزشکی و غیره) را مدیریت میکنند با `noLog: true` علامتگذاری کنید.
- `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` را متناسب با خطمشی
  نگهداری داده خود تنظیم کنید. مقادیر پیشفرض 7روزه محافظهکارانه هستند.
- جدول ممیزی را با تناوب موردنیاز برنامه انطباق خود به خارج از پلتفرم صادر کنید
  (`sqlite3 dump`) — هیچ قابلیت داخلی برای بایگانی وجود ندارد.
- تعداد `auth.login.failed` و `auth.login.locked` را برای شناسایی حملات
  جستوجوی فراگیر گذرواژه پیگیری کنید.
- هنگام افزودن نقاط پایانی جدید مدیر، `logAuditEvent({ ... })` را با یک رشته action
  پایدار بهشکل `domain.verb.outcome` فراخوانی کنید و زمینه درخواست را از طریق
  `getAuditRequestContext(request)` ارسال کنید تا IP و `requestId` بهطور
  خودکار ثبت شوند.

## همچنین ببینید

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — پوشاندن اطلاعات شناسایی شخصی (PII)، تزریق پرامپت
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — فهرست ابزارهای MCP و دامنهها
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — مرجع کامل متغیرهای محیطی
- منبع: `src/lib/compliance/`، `src/app/api/compliance/`،
  `src/app/api/mcp/audit/`، `src/lib/logEnv.ts`
