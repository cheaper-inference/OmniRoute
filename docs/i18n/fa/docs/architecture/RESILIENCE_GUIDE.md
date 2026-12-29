# Resilience Guide (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute دارای سه مکانیسم انعطاف پذیری متمایز اما مرتبط است. هر کدام دامنه و هدف متفاوتی دارند. هنگام اشکال زدایی رفتار مسیریابی، آنها را از هم جدا نگه دارید.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> منبع: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **اولویت Env-vs-داشبورد برای جابجایی های انعطاف پذیری.** ضامنهای انعطافپذیری انتخابشده از محیط — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`، `PROVIDER_COOLDOWN_ENABLED`، `STREAM_RECOVERY_ENABLED`، `STREAM_RECOVERY_MIDSTREAM_ENABLED`، `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — فقط پیشفرض را تامین میکنند (`DEFAULT_RESILIENCE_SETTINGS`، `src/lib/resilience/settings.ts`). یک بولی در `resilienceSettings` باقی ماند (داشبورد →** تنظیمات → Resilience** / `PATCH /api/resilience`، ذخیره شده در `key_value`) بر مقدار env پیروز می شود: نرمال سازی (`toBoolean`، `src/lib/resilience/settings/normalize.ts`) هر زمان که وجود داشته باشد، Boolean ذخیره شده را حفظ می کند. تنظیم چنین env var به `true` در استقراری که داشبورد قبلاً `false` را ذخیره کرده است، بنابراین هیچ چیز تغییر نمیکند — کلید را تغییر دهید** تنظیمات → Resilience** (یا قسمت ذخیره شده را پاک کنید).

## 1. مدار شکن ارائه دهنده

**محدوده:** کل ارائه دهنده (به عنوان مثال، `glm`، `openai`، `anthropic`).

**هدف:** ارسال ترافیک به ارائهدهندهای که مکرراً در سطح upstream/service شکست میخورد را متوقف کنید.

**پیاده سازی:**

- کلاس اصلی: `src/shared/utils/circuitBreaker.ts`
- سیم کشی: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- وضعیت API: `GET /api/monitoring/health`
- بازنشانی API: `POST /api/resilience/reset`
- لفاف ها: `open-sse/services/accountFallback.ts`
- جدول DB : `domain_circuit_breakers`

**ایالات:**

- `CLOSED` — ترافیک عادی مجاز است
- ترافیک `DEGRADED` — هنوز مجاز است، اما خرابی های ارائه دهنده افزایش یافته در حال پیگیری است. در صورت موفقیتهای کافی، در آزمایش اتصال معتبر، یا پس از طولانیترین نگهداشتن `OPEN` برای آخرین نوع خرابی (مقدار `cooldownByKind` آن، else `resetTimeout`، × `maxBackoffMultiplier`، حداقل یک خنکسازی) به `CLOSED` بازمیگردد.
- ارائه دهنده `OPEN` — به طور موقت مسدود شده است. مسیریابی ترکیبی از آن عبور می کند
- زمان بازنشانی `HALF_OPEN` — سپری شد. درخواست بررسی مجاز است

**پیشفرضهای قابل تنظیم (`open-sse/config/constants.ts`، نمایش داده شده در Dashboard → Settings → Resilience):**

| کلاس     | تنزل یافته در | در باز می شود | بازنشانی مهلت زمانی |
| -------- | ------------- | ------------- | ------------------- |
| OAuth    | 5 شکست        | 8 شکست        | دهه 60              |
| کلید API | 7 شکست        | 12 شکست       | دهه 30              |

`degradationThreshold` زمانی که یک ارائه دهنده `DEGRADED` را وارد می کند، کنترل می کند. `failureThreshold` زمانی که باز میشود و رد میشود کنترل میکند. `PROVIDER_PROFILES.local` (2 شکست / 15s) در `open-sse/config/constants.ts` but تعریف شده است** هنوز سیم کشی نشده** : `getProviderCategory()` فقط `oauth` یا `apikey` را برمی گرداند، بنابراین ارائه دهندگان محلی از نمایه کلید OAuth یا API استفاده می کنند.

**کدهای سفر:** فقط وضعیت های سطح ارائه دهنده `[408, 500, 502, 503, 504]`. برای خطاهای سطح حساب NOT trip را انجام دهید (بیشتر 401/403/429 — مربوط به cooldown یا lockout هستند).

**بهبودی تنبل:** هنگامی که `OPEN` منقضی می شود، `getStatus()`، `canExecute()`، `getRetryAfterMs()` حالت تازه سازی به `HALF_OPEN` می شود. همان میخواند (و شکست بعدی) یک `DEGRADED` کهنه را به `CLOSED` تبدیل میکند. بدون نیاز به تایمر پس زمینه

---

### شرکت در Cooldown ارائه دهنده جهانی (دروازه پنجره)

چهارمی،** انتخاب کنید** لایه (`PROVIDER_COOLDOWN_ENABLED`، پیش فرض** خاموش** ) یک حافظه درخواست متقابل از ارائه دهندگان ناموفق را در `open-sse/services/providerCooldownTracker.ts` نگه می دارد، که با وضوح هدف ترکیبی مورد مشورت قرار می گیرد، بنابراین درخواست های متوالی ترکیبی از راه رفتن مجدد ارائه دهنده ای که به تازگی شکست خورده است، جلوگیری می کند. ورودیهای سطح ارائهدهنده دروازه پنجره `PROVIDER_PROFILES` را نشان میدهد:

| نمایه    | سفرهای بعد از (`providerFailureThreshold`) | داخل (`providerFailureWindowMs`) | خنک کننده برای (`providerCooldownMs`) |
| -------- | -----------------------------------------: | -------------------------------: | ------------------------------------: |
| OAuth    |                                       `10` |                          `15min` |                                `5min` |
| کلید API |                                       `15` |                          `30min` |                               `10min` |

زیر آستانه ارائه دهنده است** نه** خنک کننده در نظر گرفته شده است. موفقیت پنجره را باز می کند ورودی های سطح اتصال (`provider:connectionId`) به جای آن، `minRetryCooldownMs → maxRetryCooldownMs` نمایی را نگه می دارند. لغو: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. رگرسیون گارد: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Cooldown اتصال

**محدوده:** ارائه دهنده تک connection/account/key.

**هدف:** یک کلید بد را نادیده بگیرید در حالی که سایر اتصالات برای همان ارائه دهنده به خدمت ادامه می دهند.

**پیاده سازی:**

- علامت در دسترس نیست: `src/sse/services/auth.ts::markAccountUnavailable()`
- انتخاب: `getProviderCredentials*` در همان فایل
- کالک خنک کننده: `open-sse/services/accountFallback.ts::checkFallbackError()`
- تنظیمات: `src/lib/resilience/settings.ts`

**فیلدها در هر اتصال:**

- مُهر زمانی `rateLimitedUntil` — تا زمان انقضای خنکدان
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — شمارنده عقب نشینی نمایی

**خنک کننده های پیش فرض:**

- پایه OAuth : 5 ثانیه
- پایه کلید API: 3 ثانیه
- API-key 429: متن بازنشانی `Retry-After`/reset headers/parseable بالادست را ترجیح می دهد
- عقب نشینی: `baseCooldownMs * 2 ** failureIndex`

**تأخیر تلاش مجدد هر ارائه دهنده.** صفحه جزئیات ارائه دهنده دارای یک است** تلاش مجدد با تأخیر** (خودکار، 15 ثانیه تا 1 ساعت) را انتخاب کنید. `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` ذخیره می کند (1–21600، از طریق `PATCH /api/resilience`). هنگامی که یک خطای محدود نرخ هیچ اشاره ای برای تلاش مجدد در بالادست ندارد، آن مقدار جایگزین backoff مقیاس شده برای ارائه دهنده می شود و `backoffLevel` به 0 (`open-sse/services/rotationConfig.ts::overrideFor`) بازنشانی می کند. اولویت برای خطای محدود با نرخ، ابتدا بالاترین: اشاره مجدد در بالادست، سپس `providerSpecificData.rotationOverrides.rateLimitResetSeconds` در هر اتصال، سپس تأخیر تلاش مجدد به ازای هر ارائه دهنده، سپس env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`، سپس پسانداز کوچکشده. خودکار میدان را حذف می کند. این فقط بر دلیل محدودیت نرخ تاثیر می گذارد، نه حالت های پایانی.

**سقف `Retry-After` داخلی به ازای هر ارائه دهنده.** یک `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` اختیاری (عدد صحیح، 1–2592000، `PATCH /api/resilience`، خالی به طور پیشفرض) یک انتظار داخلی NEW که از سرآیند `Retry-After` بالادست میآید محدود میکند: خنککردن connection/model در `checkFallbackError()`، انتظار داخلی خوانده شده توسط مسیرهای خطای جریانی و غیر جریانی (`internalRetryAfterMs`)، مکث خنککننده سلامت کلید و Codex. در نمایه موثر به عنوان `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) حل می شود. قوانین:

- فقط انتظارهایی که پس از ذخیره تنظیمات ایجاد می شوند، محدود می شوند. خنکدانهایی که قبلاً ذخیره شدهاند در زمان اصلی خود منقضی میشوند.
- با تنظیم سقف، `Retry-After` به شدت خوانده می شود: ثانیه های کامل مثبت یا تاریخ HTTP آینده. `60junk`، `-1`، `0`، `1.5` و تاریخهای منقضی شده کنار گذاشته میشوند و یک `X-RateLimit-Reset` معتبر همچنان با مدت زمان اصلی خود اعمال میشود (هرگز محدودیتی ندارد).
- سرد کردن قوانین صریح، مسیرهای سهمیه روزانه (TPD)، هفتگی و جلسه، نکات بدنه/`RetryInfo` و بیان مجدد دروازه مصنوعی ضرب الاجل خاص خود را حفظ می کنند.
- `Retry-After` ارسال شده به مشتریان با این تنظیم، با یا بدون مقدار، در خطاهای پخش جریانی و غیر جریانی به طور یکسان محدود نمیشود: همانطور که در بالادست ارسال شده باقی میماند، فقط مشمول `CLIENT_RETRY_AFTER_MAX_SECONDS` میشود.
- ارائه دهنده بدون ارزش رفتار قبلی را دقیقاً حفظ می کند. هیچ پرچم ویژگی وجود ندارد.

**محافظ گله ضد رعد و برق:** از خرابیهای همزمان از افزایش بیش از حد خنکدان یا افزایش دو برابری `backoffLevel` جلوگیری میکند.

**429 های محدود همزمان از نردبان عقب نشینی بالا نمی روند.** `429` که بدنه آن محدودیت همزمانی را گزارش میکند («درخواستهای همزمان بیش از حد»، «محدودیت همزمان»، «محدودیت درخواست موازی»، GLM `并发数过高`) به این معنی است که حساب سالم است اما مشغول است. `checkFallbackError()` دلیل `concurrency_limited` را برمیگرداند: اکنون به اتصال بعدی وارد شوید، این یکی را برای یک `CONCURRENCY_LIMIT_COOLDOWN_MS` ثابت (1s) یا راهنمایی بالادستی مجدداً خنک کنید، `backoffLevel` بدون تغییر نگه دارید و `skipProviderBreaker` را تنظیم کنید. یک بدنه سهمیه صریح همچنان برنده است، بنابراین بدنی که با الگوی سهمیهای مطابقت دارد، حکم سهمیه باقی میماند. تشخیص: `looksLikeConcurrencyLimit()` در `src/shared/utils/classify429.ts`; حکم: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` شکن) بدون تغییر است و همچنان برای این اجسام `rate_limit` می خواند.

**غرفه های محتوای جریانی حساب را خنک نمی کند.** هنگامی که نگهبان محتوا (`open-sse/utils/streamHandler.ts`) از جریانی که هیچ خروجی مدلی را به موقع ارسال نمیکند، منصرف میشود، `markAccountUnavailable()` خطا را در اتصال ثبت میکند اما خنکدانی تنظیم نمیکند: استال متعلق به آن درخواست است، اغلب یک چرخش استدلال طولانی بدون خروجی است. اپراتورها میتوانند دوباره با `resilienceSettings.streamStallCooldown.enabled` (پیشفرض `false`) انتخاب کنند.

**انتخاب سیگنال تاخیر برای انتخاب حساب `p2c`.** هر تلاش ارسال شده، زمان تا بایت اول و نتیجه هر اتصال (و هر مدل + اتصال) را در یک پنجره چرخشی در حافظه ثبت میکند: 20 نمونه آخر در 15 دقیقه (`open-sse/services/connectionLatencyTracker.ts`، ثبت شده از `safeLogEvents()` در `src/sse/handlers/chatHelpers.ts`). وقتی `resilienceSettings.p2cLatency.weight` بالاتر از `0` باشد (محدوده 0-20، `0` = خاموش)، `compareP2CConnections()` در `src/sse/services/auth.ts` به هر نامزد جفت امتیاز `weight` اضافه میکند. نیمی از آن از تأخیر به عنوان نسبت به نامزد سریعتر (دو برابر کندتر نصف کامل را می گیرد) و نیمی از نرخ خطای چرخش ناشی می شود. این اصطلاح فقط زمانی اعمال میشود که هر دو نامزد حداقل 3 نمونه داشته باشند، بنابراین حسابهای جدید جریمه نمیشوند و سقف آن زیر جریمههای مسدود شده و سهمیهبندی شده باقی میماند. این قانون به این معنی است که یک اکانت آهسته در برابر حسابی که هرگز امتحان نشده است به پیروزی می رسد، بنابراین اکانت امتحان نشده هرگز اولین نمونه های خود را دریافت نمی کند. `p2cLatency.oneSidedFloorMs` (محدوده 0-600000، پیشفرض `0` = خاموش) در مقایسه یکطرفه انتخاب میشود: وقتی فقط یک نامزد 3 نمونه داشته باشد، اگر میانگین TTFB بالاتر از کف باشد، در مقابل کف اندازهگیری شود (دو برابر کف نصف کامل را میگیرد)، به اضافه نصف میزان خطای آن، جریمه تاخیر را میگیرد. نامزد محاکمه نشده هرگز جریمه نمی شود. هیچ مداری به خودی خود اضافه نمی کند: حساب های خراب هنوز توسط لایه های خنک کننده، قفل و شکن کنترل می شوند. آن را با `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` یا `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` تنظیم کنید تا کف یک طرفه را اضافه کنید.

**فریم های استدلالی بودجه سکونت محتوا را دوباره راه اندازی می کنند.** یک مدل استدلال میتواند قبل از اولین نشانه قابل مشاهده خود، دقیقهها فکر کند: Claude فریمهای `thinking_delta` را که ممکن است متن تفکر آنها خالی باشد، پخش میکند، و Responses API موارد استدلالی را یکی پس از دیگری پخش میکند. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) این فریمها را تشخیص میدهد و سازمان دیدهبان بهجای لغو چرخش، بودجه خود را برای هر یک از نو شروع میکند. آنها هنوز خروجی مدل نیستند، بنابراین چرخشی که فقط با استدلال خاتمه مییابد همچنان خالی گزارش میشود، و چرخشی که استدلال را متوقف میکند و فقط ضربان قلب میفرستد، همچنان نگهبان را تحت تأثیر قرار میدهد.

فریمهای `reasoningContentEvent` باینری Kiro با امضای غیر خالی این فعالیت استدلالی را از طریق مجری بهعنوان یک دلتای `reasoning_content` خالی حفظ میکنند. امضا ارسال نمی شود. ابرداده ها، فریم های ناقص و امضاهای خالی بودجه محتوا را دوباره راه اندازی نمی کنند. مهلت زمانی مستقل جریان فعال و لغو مشتری همچنان اعمال می شود (`open-sse/executors/kiro/reasoning.ts`).

**حالت های ترمینال (سرد شدن NOT ):**

- `banned` — با تشخیص کلمه کلیدی ممنوع / ممنوعیت حساب تنظیم شده است (به [BAN_DETECTION](../security/BAN_DETECTION.md) مراجعه کنید). رد کردن هر درخواست بالادست (`request_rejected`، به عنوان مثال Anthropic OAuth 403 "درخواست مجاز نیست") هرگز آن را تنظیم نمی کند: آنها در هر اتصال و مدل شمارش می شوند و آن مدل را از چرخش خارج می کنند و با کاهش روزافزون محدود به `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ساعت)، یا زمانی که هیچ مدلی شناخته شده نیست — اتصال را خنک می کنند `open-sse/services/requestRejectedStreak.ts`
- `expired` (انتقال به ترمینال پس از تلاشهای مجدد محدود — `EXPIRED_RETRY_MAX = 3` با — عقبنشینی نمایی، بنابراین خطاهای گذرا OAuth میتوانند قبل از غیرفعال شدن دائمی حساب خودبهخود بهبود یابند)
- `credits_exhausted`

اینها تا زمانی که اعتبارنامه ها تغییر کند یا اپراتور آنها را بازنشانی کند، باقی می مانند. حالت های پایانه را با حالت خنک کننده گذرا بازنویسی نکنید.

**بهبودی تنبل:** وقتی `rateLimitedUntil` گذشته است، اتصال دوباره واجد شرایط می شود. در صورت استفاده موفقیت آمیز، `clearAccountError()` تمام فیلدهای خطا را پاک می کند.

### انصراف از خنک کننده هر اتصال (`disableCooling`، #2997)

`providerSpecificData.disableCooling === true` یک اتصال را در هر شکست گذرا قابل مسیریابی نگه می دارد. خطا همچنان ثبت می شود (`lastError`، `errorCode`)، اما:

- خنکسازی مداوم هرگز نمیچسبد: `buildMergedConnectionUpdate()` در `src/lib/db/providers.ts` یک `rateLimitedUntil` آینده، یک `testStatus` گذرا (`unavailable` / `rate_limited`) و `backoffLevel` از طریق `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) را رها میکند، هر نویسندهای که آنها را تولید کرده باشد. `setConnectionRateLimitUntil()` یک no-op است.
- فعال کردن پرچم مواردی را که قبلاً باقی مانده بود پاک میکند و `clearCoolingForOptedOutConnections()` در هنگام راهاندازی چنین ردیفهایی را جارو میکند.
- قفلهای مدل (`lockModel`، `lockExactModel`، `recordModelLockoutFailure`، `isModelLocked`)، خنککردنهای Codex child (codex/spark)، قطعکننده مدار با محدوده اتصال، ردیاب خنککننده ترکیبی برای هر اتصال، بلوک سمافور حساب و مکثهای بالادستی مدیر محدودیت نرخ همگی خواندن `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`، 2 ثانیه).

حالتهای ترمینال (`banned`، `expired`، `credits_exhausted`، `deactivated`) همچنان اتصال را قطع میکنند، و همچنین Claude "مسدود استفاده اضافی" محافظ خرج کردن (`lastErrorSource: "extra_usage"`)، که سیاست اپراتور به جای خنککننده است، همینطور است. مکانیسم های سراسر ارائه دهنده (شکن مدار ارائه دهنده، پنجره خنک کننده ارائه دهنده) تحت تأثیر قرار نمی گیرند.

### دیوار استفاده Claude OAuth : خط با اولویت پایین تر جلسه + بازنشانی محدودیت

**محدوده:** یک اتصال اشتراک Claude (OAuth). هر دو ویژگی هستند** انتخاب کردن در هر اتصال** (ویرایش اتصال → Claude بخش → `lowPriorityMode` / `autoLimitReset` در `providerSpecificData`، هر دو به طور پیش فرض خاموش) و دستورات `/low-priority` و `/limit-reset` کد Claude را آینه کنید (قرارداد سیم گرفته شده از کد Claude 2.1.263).

**پیاده سازی:**

- طبقه بندی پاسخ + ماشین حالت: `open-sse/services/claudeLowPriority.ts`
- بازنشانی مشتری status/claim : `open-sse/services/claudeLimitReset.ts`
- قلاب مجری (تزریق هدر + همان حساب دوباره امتحان کنید): `open-sse/executors/base.ts::execute()`
- تداوم انتخاب: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ماشه:** دیوار استفاده 5 ساعته — a `429` که سرصفحههای آن `anthropic-ratelimit-unified-status: rejected` را نشان میدهد و در صورت واجد شرایط بودن حساب، `anthropic-ratelimit-unified-slow-offer: treatment`. هیچ چیز قبل از اولین دیوار 429 ارسال نمی شود. یک burst 429 بدون سرصفحه یکپارچه از مسیر خنک شدن عادی عبور می کند.

**خط با اولویت پایین تر** (`lowPriorityMode`):

- روی دیوار 429 مجری پیشنهاد را می پذیرد و بلافاصله مجدداً اقدام می کند** همان** حساب با `anthropic-usage-limit: slow`; خط تا زمانی که `anthropic-ratelimit-unified-reset` اعلام شده (+ 60s grace) فعال می ماند و هر درخواستی در آن پنجره حاوی هدر است. 429 رهگیری شده هرگز به `handleChatCore` نمی رسد، بنابراین اتصال برقرار است** نه** در خنک کننده قرار می گیرد و دور نمی چرخد.
- `anthropic-ratelimit-unified-slow-status` در پاسخ های بعدی: `active` / `not_needed` خط را حفظ کنید. `slot_busy` (429) یا `529` صبر کنید `anthropic-ratelimit-unified-slow-retry-after` سرور (پیشفرض 20 ثانیه، گیره 5 تا 600 ثانیه، ± 30 درصد لرزش) و دوباره امتحان کنید، محدود به `anthropic-ratelimit-unified-slow-max-wait` (پیشفرض 20 دقیقه، گیره 1 دقیقه تا 6 ساعت) — بعد از پایان خط و یک بلوک خنک کردن مجدد 10- دقیقه. علاوه بر این، انتظار با آنچه از زمان شروع بالادستی درخواست باقی مانده است (`resolveFetchStartTimeout`، 10 دقیقه به طور پیشفرض) منهای حاشیه 5 ثانیه محدود میشود: بدون آن سقف، حداکثر انتظار پیشفرض 20 دقیقه از درخواست بیشتر میماند و خواب در اواسط انتظار متوقف میشود، و به جای `max_wait` زیبا + یک `TimeoutError` را نشان میدهد.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`، یک پنجره 5h رولور، یا `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (که آن را در هر وضعیتی به عنوان `extra_usage` خاتمه میدهد، زیرا اضافه پرداختی اکنون دیوار را پوشش میدهد) خط را پایان دهید. سپس پاسخ به مسیر خنک شدن عادی جریان می یابد. `budget_exhausted` تا زمان بازنشانی بودجه اعلام شده (≤ 8 روز) به خاطر سپرده می شود.
- بررسی دیوار پس از 400 تلاش مجدد خود مجری اجرا میشود (ویرایش زمینه، گیرههای thinking/effort ، یادگیری خودکار param)، بنابراین دیوار 429 که فقط روی یکی از آن تلاشهای مجدد ظاهر میشود، بهجای رسیدن به مسیر سرد کردن، همچنان رهگیری میشود.
- وضعیت به ازای هر اتصال در حافظه است (راه اندازی مجدد یک دیوار اضافی 429 هزینه برای پذیرش مجدد دارد).

**بازنشانی محدودیت جلسه** (`autoLimitReset`، قبل از خط زمانی که هر دو روشن هستند امتحان شد):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; وقتی `arm: "reset"` و `available: true`، `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` با `{ "program": "juniper_tide" }` (سازمان UUID از `providerSpecificData.organizationUUID`، bootstrap fallback).
- `result: reset|not_limited` → درخواست با سرعت کامل دوباره امتحان می شود (بدون هدر آهسته). `already_used` / `not_offered` memoise `next_available_at` (پیش فرض یک هفته); هر شکستی 15 دقیقه از بین می رود. بازنشانی یک بار در هفته است و همچنان به عنوان محدودیت هفتگی به حساب می آید.

گاردهای رگرسیون: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### بازنشانی های بانکی را به طور خودکار اعمال کنید

**محدوده:** اتصالات اشتراک Codex و Claude (OAuth).** انتخاب کنید** : تنظیم `bankedResetAutoApply` به طور پیش فرض خاموش و در حالت `dry-run` است (تنظیمات → AI → اعمال بازنشانی بانکی خودکار).

**هدف:** به جای اینکه منتظر بمانید تا اپراتور «Redeem» را در صفحه «محدودیتهای ارائهدهنده» فشار دهد، بازنشانیهای بانکی را خود به خود خرج میکنند.

| نوع اعتبار (`creditTypes`) | آنچه بازخرید می شود                           | جایی که اجرا می شود                                          |
| -------------------------- | --------------------------------------------- | ------------------------------------------------------------ |
| `codexCredits`             | اعتبارات Codex را بازنشانی کنید               | کار پس زمینه، هر 60 ثانیه                                    |
| `claudeCredits`            | کمک های مالی بانکی Claude (اعتبارات `GRANT` ) | کار پس زمینه، هر 60 ثانیه                                    |
| `claudeSessionReset`       | بازنشانی محدودیت جلسه هفتگی Claude (در بالا)  | مسیر درخواست، از طریق همان خط مشی به عنوان تغییر جهت هر حساب |

**پیاده سازی:**

- تصمیم محض (یک قانون برای هر دو راه تعیین شده است): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- شغل پیشینه: `src/lib/services/bankedResetAutoApply.ts` (شروع در `src/instrumentation-node.ts`)
- دروازه درخواست مسیر Claude : `src/lib/usage/claudeSessionResetPolicy.ts`، ثبت شده از طریق `setClaudeLimitResetPolicy()` در `open-sse/services/claudeLimitReset.ts`
- تاریخچه، کلاه ها و وب هوک: `src/lib/usage/bankedResetAudit.ts`
- تاریخچه API: `GET /api/settings/banked-reset-auto/history?limit=50` (مدیریت auth)

**دستور تصمیم گیری** (اولین قانون شکست، دلیل ثبت شده است):

1. ویژگی خاموش، نوع اعتبار خاموش، یا حساب خارج از محدوده (`accountScope` `all` / `selected` به اضافه نقشه `connections` هر حساب).
2. خارج از برنامه اختیاری UTC (`startHourUtc` > `endHourUtc` از نیمه شب عبور می کند).
3. محدودیتها در 24 ساعت گذشته: `maxPerAccountPerDay` (1)، `maxPerDay` (3) و `minSpacingMinutes` (30) بین هر دو بازخرید.
4. ماشه: یک پنجره دیواری `session` یا `weekly` (خوانده شده از `getQuotaWindowStatus().reachedThreshold`، نه `isAccountQuotaExhausted()`، که فقط یک حساب را با هر پنجره خرج شده گزارش میکند)، یا اعتباری که در `expiringCreditHours` (24) منقضی میشود در حسابی که حداقل `expiringCreditMinUsedPercent` (50) استفاده کرده است.
5. حفاظ تنظیم مجدد طبیعی: از زمانی که پنجره 5 ساعته دیواردار در داخل `sessionResetGuardMinutes` (90) یا پنجره هفتگی دیواردار در داخل `weeklyResetGuardHours` (12) بازنشانی میشود، رد شوید.
6. طبقه هفتگی: وقتی باقیمانده هفتگی کمتر از `weeklyFloorPercent` (10) است، از تنظیم مجدد 5 ساعته صرفنظر کنید.
7. حالت `last-resort` : رد شوید در حالی که یک حساب دیگر از همان ارائه دهنده حداقل `poolHeadroomPercent` (10) در هر دو پنجره باقی مانده است. محرکهای اعتبار در حال انقضا این را دور میزنند.
8. `dry-run` ردیفی را ثبت میکند و چیزی را بازخرید نمیکند. `last-resort` و `eager` بازخرید.

دادههای سهمیه از دست رفته هرگز بازخرید را باز نمیکند: زمان بازنشانی ناشناخته یا استفاده هفتگی رد میشود.

**بازنشانی جلسه Claude :** با خاموش بودن ویژگی یا `claudeSessionReset` خاموش، کلید `autoLimitReset` برای هر حساب دقیقاً مانند قبل تصمیم می گیرد. با روشن بودن هر دو، این ویژگی جایگزین کلیدهای هر حساب میشود: یک حساب درون دامنه فقط زمانی میتواند ادعا کند که خطمشی اجازه میدهد، و در حالت `dry-run` هیچ ادعایی وجود ندارد.

**ایمنی:** شغل حداکثر یک اعتبار در هر تیک بازخرید می کند، قبل از فهرست کردن اعتبار تصمیم می گیرد (یک حساب حذف شده هرگز فهرست نمی شود)، از کلیدهای عدم توانایی `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` استفاده می کند، و یک حساب پس از یک لیست یا بازخرید ناموفق به مدت 1 ساعت پشتیبان می گیرد. هر تصمیم بازخرید، شکست و اجرای خشک به `audit_log` نوشته میشود (`action: "bankedReset.redeem"`، بدون توکن یا شناسه اعتباری). کلاه ها از آن ردیف ها شمارش می شوند، بنابراین از راه اندازی مجدد جان سالم به در می برند. بازخریدهای موفقیت آمیز همچنین وب هوک `provider.reset_redeemed` را فعال می کند.

رگرسیون گاردها: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### قرابت جلسه (#7274)

**محدوده:** یک جلسه کلاینت ( هدر `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) به یک اتصال پین شده است، برای** هر** ارائه دهنده

**هدف:** یک عامل چند نوبتی (کد Claude ، ader، عوامل سفارشی) را در یک حساب در تمام درخواستها نگه دارید، کاهش از دست دادن زمینه بین حساب و 429s شروع سرد مکرر در ارائهدهندگان با وضعیت جلسه هر حساب.

**پیاده سازی:**

- وضوح TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- پین selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- پینهای جدید: `fill-first`، `priority` و `cost-optimized` یک جلسه جدید را به ترتیب اولویت به اولین حساب واجد شرایط پین میکنند (پرش از حسابها در سقف همزمانی آنها)، بنابراین اولویتهای پایینتر فقط به صورت شکستی باقی میمانند. سایر استراتژیهای حساب آن را به حسابی که اخیراً استفاده شده است (`startsNewSessionsOnLru()`) پین میکنند.
- استخراج سربرگ (عمومی، هر ارائه دهنده): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- جدول پین ماندگار: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- تنظیم: `sessionAffinityTtlMs` ( TTL جهانی در ms، `0` غیرفعال میکند) — `src/lib/db/settings.ts`. Codex نام از `codexSessionAffinityTtlMs` فقط کدکس با مهاجرت `124_generic_session_affinity_ttl.sql` TTL

قبل از #7274، `resolveSessionAffinityTtlMs()` برای هر ارائهدهندهای به جز `codex` به `0` تبدیل میشد، بنابراین تنظیمات TTL (و سرصفحههای جلسه) هیچ تأثیری در هیچ جای دیگری نداشت، حتی اگر مکانیسم پین کردن و استخراج سرصفحه قبلاً ارائهدهنده ناشناس بود. اصلاح آن بازگشت زودهنگام را حذف کرد. TTL اکنون به طور یکنواخت برای هر ارائه دهنده ای اعمال می شود که در سطح جهانی بالاتر از `0` تنظیم شود.

سه سرصفحه مربوط به جلسه هرگز ارسال نمیشوند. مجریهای — سرصفحههای بالادستی خود را از ابتدا به جای ارسال سرصفحههای کلاینت میسازند، بنابراین این فقط یک شناسه همبستگی داخلی باقی میماند.

### Failover پس از اعتبار لغو شده (`revokedCredentialFailover`)

**محدوده:** یک درخواست مشتری (هر هدف از یک درخواست ترکیبی آن را به اشتراک می گذارد). انتخاب کردن؛ وجود ندارد یا `any-account` failover پیش فرض را نگه می دارد.

**هدف:** هنگامی که یک حساب با کلاس ابطال 401 پاسخ می دهد (`token_invalidated`، `token_revoked`، یک نشانه رفرش رد شده، یک حساب غیرفعال شده)، روتر پیش فرض درخواست را در حساب بعدی دوباره پخش می کند. برای صندلیهای OAuth که در یک فضای کاری بالادست مشترک هستند (مثلاً چند صندلی ChatGPT Business/Team )، که مکالمهای را که روی صندلی باطل شده روی صندلی خواهر و برادری در همان فضای کاری شروع شده است، دوباره پخش میکند. اپراتورهایی که ترجیح می دهند 401 ظاهر شوند، می توانند آن failover را محدود یا خاموش کنند.

- تنظیم: `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` (پیشفرض)، `other-workspace` (پرش از حسابهای با همان `providerSpecificData.workspaceId`، مقدار Codex به عنوان `chatgpt-account-id` ارسال میشود) یا `none` (هیچ حساب دیگری از ارائهدهنده وجود ندارد؛ مشتری 401 را دریافت میکند). `providers` `mode` برای هر شناسه ارائهدهنده لغو میکند. طرحواره: `src/shared/validation/settingsSchemas.ts`; وضوح: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`
- اجرا: `src/sse/handlers/chat/revokedCredentialFailover.ts` (طبقهبند و محافظ با محدوده درخواست)، سیمکشی به `handleSingleModelChat` در `src/sse/handlers/chat.ts`. هدف ترکیبی بلوکهای نگهبان به صورت محلی با `revoked_credential_failover_blocked` پاسخ داده میشود، یک کد با محدوده درخواست، بنابراین حسابی که هرگز شمارهگیری نکرده است، خنک نمیشود.
- فقط failover در درخواست تغییر می کند. حساب ابطال شده همچنان با `markAccountUnavailable` و مسیر رفرش مانند قبل مشخص می شود و درخواست بعدی به طور عادی روت می شود. حسابهای بدون شناسه فضای کاری هرگز بهعنوان اشتراکگذاری تلقی نمیشوند. هنگامی که بیش از حد مجاز است `none` استفاده کنید.

گارد پسرفت: `tests/unit/revoked-credential-failover.test.ts`.

### اجاره های انحصاری اتصال جلسه مدیریت شده

**محدوده:** یک HTTP client/session مدیریت شده فعال دارای یک اتصال OmniRoute واجد شرایط است.

**هدف:** مالکیت اتصال انحصاری بادوام را برای مشتریانی که نیاز به یک حصار مسیریابی سخت در سراسر درخواست دارند، فراهم کنید. این با تمایل به جلسه، که یک ترجیح تداوم نرم است، متفاوت است: اجاره انحصاری وضعیت چرخه حیات را در SQLite ادامه میدهد، منحصربهفرد بودن مالک فعال و اتصال فعال جهانی را اعمال میکند و نسل قدیمی قبل از ارسال ارائهدهنده را رد میکند.

این ویژگی برای هر کلید API انتخاب می شود. یک کلید مدیریت شده باید دارای محدوده `lease:exclusive` و یک لیست `allowedConnections` غیر خالی صریح باشد. هر مشتری HTTP می تواند از نقطه پایانی چرخه حیات استفاده کند. هیچ نام مشتری، عامل کاربر، ارائه دهنده، روش OAuth یا مدل مورد نیاز نیست. اجاره مالک یک اتصال است، نه یک مدل، بنابراین تغییر مدل الزام آور را حفظ می کند در حالی که اتصال به طور معمول واجد شرایط است. قوانین مدل معمولی، سهمیه، سلامت، خنککردن و لیست مجاز همچنان معتبر هستند و ممکن است همان نسل را به یک اتصال واجد شرایط رایگان دیگر انتقال دهند.

چرخه حیات `POST /api/v1/session-leases` با اعمال JSON `acquire`، `renew` و `release` است. درخواستهای استنتاج مدیریتشده مقدار `X-OmniRoute-Lease-Owner` غیر شفاف و `X-OmniRoute-Lease-Generation` دقیق را نشان میدهند. مالک از `vlo_` و به دنبال آن 43 کاراکتر base64url استفاده می کند. فقط SHA-256 hash آن ذخیره می شود. هر حصار اعزام نهایی نیز کلید API تایید شده ID و اتصال فعال ID را متصل می کند. سرصفحههای کنترل اجاره از لاگها، عکسهای فوری درخواست حفظ شده و سرصفحههای اجرایی بالادست حذف میشوند.

اگر مسیریابی معمولی دارای نامزدهای مدیریت شده واجد شرایط باشد، اما هر نامزد آزاد توسط اجاره نامه فعال خارجی اشغال شده باشد، OmniRoute HTTP `429`، کد ظرفیت اجاره، وضعیت انتظار برای ظرفیت، و `Retry-After` محدود را که از اولین انقضای مربوطه مشتق شده است، برمی گرداند. واجد شرایط بودن خالی معمولی بحث اجاره نیست و معنای خطای مسیریابی موجود خود را حفظ می کند.

مکانیسم های مرتبط جدا باقی می مانند:

- اشغال جلسه OAuth توزیع نرم محلی-فرآیند برای حساب های OAuth است.
- سمافورهای حساب مجوزهای درخواست همزمان را می دهند و با تکمیل درخواست پایان می یابند.
- اجاره های جلسه مدیریت شده انحصاری، مالکیت چرخه عمر بادوام با حصار نسل است.

---

## ۳. قفل مدل

**دامنه:** سهتایی ارائهدهنده + اتصال + مدل.

**دامنه بر اساس وضعیت:** وضعیت خطادار تعیین میکند قفل در کدام کلید نوشته شود
(`resolveLockoutScope()` در `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — سیگنال سهمیه یا دسترسی — **خانواده سهمیه** را قفل میکند:
  برای codex، کل دامنه `codex` / `spark` (تمام مدلهای `gpt-5*` مربوط به
  اتصال) و برای سایر ارائهدهندگان، `getQuotaScopedModelForProvider()`.
- `404` مدل پایه را قفل میکند (`getModelLockKey()` آن را به `not_found` محدود میکند).
- هر وضعیت دیگر — خطاهای انتقال/سرور `5xx` و `502` تولیدشده توسط OmniRoute در
  اعتبارسنجی کیفیت — فقط **تاپل دقیق** ارائهدهنده/اتصال/مدل را قفل میکند. یک
  جریان معیوب در یک مدل، شواهدی درباره سهمیه حساب نیست؛ پیش از این قانون، یک
  پاسخ خالی در `codex/gpt-5.6-luna` همه مدلهای `gpt-5*` آن اتصال را به مدت
  ۲ تا ۳۰ دقیقه (با افزایش تدریجی) از مسیریابی حذف میکرد، در حالی که سهمیه آن
  دستنخورده باقی میماند.
- گزینه `scope` صریح فراخوان همیشه اولویت دارد (Antigravity مقدار `"exact"` را ارسال میکند).

**هدف:** جلوگیری از غیرفعالکردن کل اتصال زمانی که فقط یک مدل در دسترس نیست یا سهمیه آن محدود شده است.

**مثالها:**

- ارائهدهندگان دارای سهمیه بهازای هر مدل که `429` برمیگردانند
- ارائهدهندگان محلی که برای یک مدل مفقود `404` برمیگردانند
- خطاهای مجوز حالت/مدل مخصوص ارائهدهنده (برای نمونه، حالتهای Grok)

**پیادهسازی:** `open-sse/services/accountFallback.ts` — `lockModel()`، `clearModelLock()`، `getAllModelLockouts()`.

### داشبورد مهلتهای خنکسازی مدل (v3.8.0)

رابط کاربری: تنظیمات → مهلتهای خنکسازی مدل (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

قفلهای فعال را همراه با این موارد فهرست میکند: ارائهدهنده، اتصال، مدل، دلیل، expiresAt. اپراتورها میتوانند یک مدل را مستقیماً از کارت دوباره فعال کنند.

**REST API:**

- `GET /api/resilience/model-cooldowns` — فهرست قفلهای فعال
- `DELETE /api/resilience/model-cooldowns` — فعالسازی دستی مجدد. بدنه: `{provider, connection, model}`. احراز هویت: مدیریت.

### مدیر مهلت خنکسازی

رابط کاربری: پایش → مدیر مهلت خنکسازی (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

یک صفحه برای هر اتصالی که به دلیلی موقتی از مسیریابی خارج شده است، بهجای
بازکردن صفحه هر ارائهدهنده بهصورت جداگانه. این صفحه مهلتهای خنکسازی اتصال،
قفلهای مدل و وضعیتهای نهایی را فهرست میکند، آنها را برای هر اتصال، موارد
انتخابشده یا همه اتصالهای یک ارائهدهنده پاک میکند و پرکاربردترین قوانین
مهلت خنکسازی را ویرایش میکند: `streamStallCooldown.enabled` و مهلت پایه
`connectionCooldown` برای OAuth / کلید API و همچنین حداکثر گامهای بازگشت
نمایی (که از طریق `PATCH /api/resilience` ذخیره میشوند). وضعیتهای نهایی
(`banned`، `expired`، `credits_exhausted`) فهرست میشوند، اما هرگز از اینجا پاک نمیشوند.

کارت **قوانین مهلت خنکسازی خطا** در همان صفحه، قوانین خطای اپراتور
(`settings.providerErrorRules`) و پیشفرضهای فراگیر هر ارائهدهنده
(`settings.providerErrorDefaults`) را از طریق `PATCH /api/settings` ویرایش میکند —
برای نحوه تطبیق آنها، بخش «قوانین اعلامشده توسط اپراتور» در §۷ را ببینید.
مدتها عبارتاند از پیشفرض (بدون مهلت خنکسازی صریح)، ۳۰ دقیقه، ۱ ساعت،
۵ ساعت، ۲۴ ساعت یا مقدار سفارشی از ۱ تا ۴۳٬۲۰۰ دقیقه (۳۰ روز).

**REST API** (`src/lib/resilience/cooldownManager.ts`، احراز هویت: مدیریت):

- `GET /api/resilience/cooldowns[?provider=]` — اتصالها همراه با وضعیت، مهلت خنکسازی باقیمانده،
  سطح بازگشت، آخرین نوع خطا و قفلهای مدل (بدون اطلاعات احراز هویت)
- `POST /api/resilience/cooldowns` — بدنه `{connectionIds: string[]}` یا
  `{all: true, provider?}`؛ مقدار `{cleared, unchanged, skippedTerminal, lockoutsCleared}` را برمیگرداند

### رابط کاربری تنظیمات قفل مدل + بازیابی با کاهش پس از موفقیت (v3.8.23)

قفل مدل از رفتاری سختکدنویسیشده و همیشهفعال به قابلیتی کاملاً قابلپیکربندی
و اختیاری، همراه با کارت تنظیمات مستقل و مسیر بازیابی خودترمیمشونده تبدیل شده است.

**کارت تنظیمات:** تنظیمات → قفل مدل
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
این کارت از `ModelCooldownsCard` فقطخواندنی بالا **متمایز** است (کارت قبلی فقط
قفلهای فعال را _فهرست_ میکند) — کارت جدید پارامترها را _پیکربندی_ میکند.
مقادیر پیشفرض در `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`) قرار دارند:

| تنظیم                   | پیشفرض                           | مفهوم                                                                        |
| ----------------------- | -------------------------------- | ---------------------------------------------------------------------------- |
| `enabled`               | `false`                          | کلید اصلی — قفل مدل بهصورت پیشفرض **خاموش** است.                             |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | وضعیتهای بالادستی که بهعنوان شکستِ محدود به مدل محسوب میشوند.                 |
| `baseCooldownMs`        | `120_000` (120 s)                | مدت اولیه قفل برای نخستین شکست.                                              |
| `maxCooldownMs`         | `1_800_000` (30 min)             | سقف مهلت خنکسازی افزایشیافته.                                                |
| `maxBackoffSteps`       | `10`                             | حداکثر گامهای افزایش نمایی بازگشت.                                           |
| `useExponentialBackoff` | `true`                           | تعیین میکند آیا شکستهای تکرارشونده مهلت خنکسازی را بهصورت نمایی افزایش دهند. |

تنظیمات از طریق مخزن معمول تنظیمات ذخیره میشوند و با طرحواره تنظیمات تابآوری
اعتبارسنجی میشوند؛ کارت، `baseCooldownMs`/`maxCooldownMs` را محدود میکند
(با شرط `maxCooldownMs ≥ baseCooldownMs`) و همچنین `maxBackoffSteps` را محدود میکند.

**بازیابی با کاهش پس از موفقیت:** بازیابی صرفاً با پایان تایمر انجام نمیشود.
یک پاسخ سالم، شمارش شکست مدل را کاهش میدهد تا مدلی که در میانه بازه بازیابی
شده است، پیش از پایان تایمر، دیگر به افزایش مهلت خنکسازی ادامه ندهد (و قفل آن
پاک شود). پس از موفقیت هدف ترکیبی، `open-sse/services/combo.ts`، تابع
`decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) را فراخوانی
میکند که `failureCount` ذخیرهشده را نصف میکند (`Math.floor(failureCount / 2)`).
وقتی مقدار آن به `0` برسد، ورودی قفل بهطور کامل حذف میشود. تابع مقابل،
`recordModelLockoutFailure()`، در صورت وقوع شکستها در بازه افزایش، شمارش را
افزایش میدهد (و مهلت خنکسازی را افزایش میدهد). این کاهش پس از موفقیت، علاوه
بر پایان عادی تایمر است — هر یک از این دو مسیر میتواند مدل را دوباره فعال کند.

### خنکسازی مدل متقاطع (بهطور پیشفرض انتخاب، غیرفعال)

**محدوده:** مدل + ارائهدهنده، در هر connection/key آن ارائهدهنده.

**هدف:** از ضرب یک قطع گذرا در بالادست در اندازه استخر کلید جلوگیری کنید. هنگامی که چندین کلید مجزا از یک ارائه دهنده به همان مدل با یک خطای سرور گذرا پاسخ می دهند، چرخش از طریق کلیدهای باقی مانده فقط هر تلاشی را برای شکست یکسان می سوزاند. هنگامی که نگهبان حرکت می کند، مدل را روی کلیدهای ALL برای مدت کوتاهی خنک می کند، بنابراین مسیریابی بلافاصله به یک مدل یا هدف برادر یا خواهر پیش می رود. مدل های دیگر در همان ارائه دهنده واجد شرایط می مانند.

**پیاده سازی:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config)، ضبط شده از `markAccountUnavailable()` در `src/sse/services/auth.ts`، با مشورت `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` در `open-sse/services/accountFallback.ts`، و پاکسازی توسط `clearModelLock()`، `decayModelFailureCount()` (پاسخ سالم) و `clearAllModelLockouts()`. `scanTransientModelLock()` و کمک کننده خنک کننده ترکیبی دلیل `cross_key_model_cooldown` را به عنوان گذرا برای انتظارهای کوتاه برای تلاش مجدد دستهبندی میکنند.

**متغیرها:**

- خاموش است مگر اینکه `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (پیشفرض `false`).
- سفرها فقط بعد از >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (پیشفرض `2`)** متمایز** `connectionId` در همان `(provider, model)` با وضعیت واجد شرایط در `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (پیشفرض `120000`) شکست میخورد.
- یک کلید که مکرراً از کار می افتد، هرگز آن را خاموش نمی کند. هنگامی که خنک کننده خاموش می شود، پنجره شکست بازنشانی می شود.
- `429` هرگز شمرده نمی شود، حتی اگر فهرست شده باشد. فقط کدهای گذرا 5xx پذیرفته می شوند (پیش فرض `502,503,504`).
- مدت زمان خنک شدن `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (پیشفرض `45000`) است. انقضا تنبل است و failures/entries قدیمی در خواندن و نوشتن هرس می شوند، با یک نقشه محدود، بنابراین حالت نمی تواند حافظه را نشت کند.
- فیلتر ارائهدهنده اختیاری: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (شناسههای متعارف جدا شده با کاما، تنظیمنشده = همه ارائهدهندگان).

گارد پسرفت: `tests/unit/cross-key-model-cooldown.test.ts`.

**وضعیت:** قفلشدنها بهصورت **در حافظه** نگهداری میشوند (مجموعههای `Map` در هر فرایند از
`ModelLockoutEntry` که بر اساس `provider:connectionId:model` کلیدگذاری شدهاند؛ قفلهای محدودهٔ دقیق بر اساس
`provider:connectionId:exact:model`)، و در پایگاهداده ذخیره نمیشوند — با راهاندازی مجدد از بین میروند.
_تنظیمات_ ذخیره میشوند؛ _وضعیت_ فعال قفلشدن موقتی است.

---

## ۴. کنترل همزمانی سهمیه-مشترک (v3.8.36)

حسابهای اشتراکی (GLM، MiniMax و غیره) اغلب فقط حدود ۱ تا ۳ درخواست
همزمان را میپذیرند؛ عبور از این مقدار باعث ایجاد 429 و دورههای
خنکسازی میشود. این مسئله در ترکیبهای **quota-share** (`qtSd/…`) که در آنها
چندین کلید API از یک حساب بالادستی مشترک استفاده میکنند، حادتر است. سه لایه
مانع هجوم درخواستها به یک حساب مشترک میشوند.

### سقف همزمانی هر اتصال (`max_concurrent`)

هر اتصال ارائهدهنده میتواند یک سقف `max_concurrent` تعریف کند
(`provider_connections.max_concurrent` که در پنجره اتصال / API / DB تنظیم میشود).
برای بدون محدودیت گذاشتن، آن را خالی بگذارید. این تنها گزینهای است که لایه
سریالسازی زیر را کنترل میکند — آن را برابر همزمانی واقعی حساب تنظیم کنید
(برای مثال GLM حدود ۱ و MiniMax حدود ۲).

### سقفهای همزمانی هر مدل (`modelConcurrency`)

یک اتصال میتواند علاوه بر این، سقفهای دقیق همزمانی هر مدل را درون نگاشت
`rateLimitOverrides` تعریف کند:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

آن را در پنجره اتصال (**Rate limit overrides → Per-model
concurrency caps**، یک `model=cap` در هر خط) یا از طریق
`PATCH /api/providers/[id]` با همان ساختار JSON تنظیم کنید. معنای کلیدها:

- **سراسری اتصال در برابر اختصاصی مدل:** `maxConcurrent` همچنان سقف مشترک
  سراسری اتصال است. وقتی هر دو اعمال شوند، هر دو در همان دروازه ترکیبی بهصورت
  اتمی دریافت میشوند
  (`global → provider → account → model`)؛ رفتار مؤثر، محدودیت سختگیرانهتر
  قابل اعمال است.
- **تطبیق دقیق کلید مدل:** کلید، رشته مدل ارسالشده به اجراکننده پس از حل
  مسیریابی است — معمولاً شناسه خام مدل بالادستی
  (`glm-5`)، نه نام مستعار `provider/model` سمت کلاینت (`zai/glm-5` با
  `glm-5` تطبیق ندارد). مقادیر، سقفهای مثبتِ صحیح برای درخواستهای همزمان
  هستند.
- **صفبندی محلی، بدون کشف:** درخواستهای مازاد با معنای صف/مهلتزمان موجود
  بهصورت محلی در صف قرار میگیرند (خطاهای پذیرش نوعدار
  `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`). OmniRoute سیاست بالادستی را
  کشف یا استنباط نمیکند — بلکه دقیقاً سقفهایی را اعمال میکند که اپراتور
  تنظیم کرده است. پر شدن دروازه مدل هرگز ارائهدهنده را غیرفعال نمیکند و هرگز
  قفل دائمی مدل ایجاد نمیکند؛ رفتار 429/خنکسازی/بازگشت جایگزین بالادستی همچنان
  پشتیبان مدیریت خطا باقی میماند.
- **دامنه هر اتصال و هر فرایند:** سقفها به هر اتصال پایگاه داده اختصاص دارند
  و در حافظه نگهداری میشوند؛ بنابراین دو اتصالی که از یک کلید API بالادستی
  استفاده مجدد میکنند، با یکدیگر هماهنگ نمیشوند.
- **تنظیمنشده یعنی بدون تغییر:** حذف نگاشت (یا خالی گذاشتن فیلد داشبورد)
  هیچ دروازه مدلی اضافه نمیکند. نمونه پیکربندی بدون اعمال هیچ محدودیت سراسری
  برای ارائهدهنده:

```text
glm-5=1
glm-4.7=3
```

### سریالسازی درخواستهای quota-share

وقتی یک dispatch از نوع quota-share اتصالی را هدف میگیرد که
`max_concurrent` مثبت دارد، درخواستهای همزمان به آن **حساب** از طریق یک
semaphore هر اتصال سریالسازی میشوند (کلید `qsconn:<connectionId>`): درخواستهای
مازاد **در صف منتظر میمانند** و بهجای ایجاد هجوم به حساب، در صف قرار میگیرند.
این حالت **fail-open** است — صف اشباعشده یا مهلتزمان سپریشده، بدون دریافت
slot ادامه میدهد و هرگز یک درخواست قابل dispatch را رد نمیکند. این گزینه را در
**Settings → Resilience → Quota-share per-connection
concurrency** تغییر دهید
(`resilienceSettings.quotaShareConcurrencyLimit.enabled`، بهطور پیشفرض روشن).
بدون سقف `max_concurrent`، رفتار تغییری نمیکند.

> دروازه مسیریابی quota-share (`selectQuotaShareTarget`، ‏DRR + P2C) نیز
> fail-open است و فقط اتصالِ دارای سقف را _در اولویت پایینتری قرار میدهد_ —
> با یک pool تکاتصالی نمیتواند محدودیت سخت اعمال کند؛ بنابراین این semaphore
> است که عملاً هجوم را مهار میکند.

### تلاش مجدد آگاه از خنکسازی ترکیب

برای هر راهبرد ترکیب (در صورت فعال بودن)، اگر درخواستی باعث تثبیت یک 429 برای
یک دوره خنکسازی کوتاه و موقت شود، سیستم بهجای بازگرداندن 429، تا پایان آن
منتظر میماند و دوباره dispatch میکند — این حالت پنجرههای TPM/RPM در کلاس
Gemini (حدود ۶۰ ثانیه retry-after) را در ترکیبهای چندمدلی پوشش میدهد؛ برای
مثال، هر دو هدف یک ترکیب دومدلی به محدودیت نرخ هر مدل برسند. این رفتار با
`comboCooldownWait` (`enabled`، `maxWaitMs`، `maxAttempts`،
`budgetMs`) در **Settings → Resilience** محدود میشود. این گزینه هرگز برای
`quota_exhausted` (که تا نیمهشب قفل است) یا دلایل احراز هویت/یافتنشدن منتظر
نمیماند. وقتی `comboTimeoutMs` تنظیم شده باشد، اگر انتظار نتواند پیش از آن
مهلت پایان یابد، آغاز نمیشود (#18998): ترکیب بلافاصله با پاسخ نهایی خود پاسخ
میدهد، نه با 504 از نوع `COMBO_TIMEOUT`.

یک ترکیب میتواند با `config.comboCooldownWaitEnabled: false` از این رفتار
انصراف دهد. فقط مقدار literal برابر با `false` این انتظارهای مشترک ترکیب
(خنکسازی پس از dispatch و انتظارهای circuit-open/model-lock پیش از dispatch)
و همچنین تمدید کف مهلت بودجه انتظار آنها را غیرفعال میکند. نبودن این گزینه
یا مقدار `true`، سیاست سراسری را حفظ میکند؛ مقدار `true` نمیتواند انتظار
سراسریِ غیرفعال را فعال کند. وجود صریح `targetTimeoutMs` همچنان اولویت دارد.
این انصراف، انتظار جداگانه پیش از dispatch برای turn-pin بومی Codex را تغییر
نمیدهد.

همین دروازه حالت پیش از dispatch را نیز پوشش میدهد (#16319): وقتی هر هدف
یک ترکیب پیش از انجام هر تلاشی، به دلیل قرار داشتن مدلش در یک قفل کوتاهمدت
و موقت، رد میشود، مسیر بدون تلاش، تحت همان سقفها تا پایان قفل منتظر میماند
و دوباره dispatch میکند؛ در نتیجه بهجای پاسخ بدون hint از نوع
`503 ALL_TARGETS_SKIPPED`، دوباره تلاش میشود. وقتی هیچ انتظاری مجاز نباشد
(سقف، تعداد تلاش یا بودجه تمام شده باشد، یا قابلیت خاموش باشد)، پاسخ نهایی به
`429 rate_limit_error` ارتقا مییابد و `retry_after` / `reset_at` را از
زودترین زمان انقضای قفل موقت حمل میکند؛ قفلهای سهمیه، احراز هویت و یافتنشدن
همچنان 503 بدون hint باقی میمانند.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. کنترل پذیرش صف درخواست (v3.8.49 · issue #6593)

**دامنه**: صف محدودکردن نرخ محلیِ بهازای هر ارائهدهنده+اتصال (`open-sse/services/rateLimitManager.ts`، که توسط Bottleneck پشتیبانی میشود)، یک لایه پایینتر از سه مکانیزم بالا.

**`maxWaitMs` انتظار در صف را محدود میکند؛ `executionMaxWaitMs` اجرا را محدود میکند.**
این دو عمداً از یکدیگر جدا هستند و هیچکدام به دیگری تغذیه نمیشود.

`resilienceSettings.requestQueue.maxWaitMs` **بودجهٔ انتظار در صف** است: شامل
انتظار برای یک اسلات ارائهدهنده و سپس نشستن در وضعیت QUEUED میشود، و تایمر آن
همان لحظهای که کار از QUEUED خارج و اجرایش آغاز میشود پاک میشود
(`rateLimitManager.ts`، `wrappedFn`). درخواستی که از آن فراتر رود هرگز به
upstream نمیرسد. مقدار پیشفرض 30000ms است که توسط `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
در `src/lib/resilience/settings.ts` تأمین و توسط
`tests/unit/ratelimit-admission-control-6593.test.ts` پین شده است، بنابراین تغییر آن
آن تست را قرمز میکند بهجای اینکه این پاراگراف بیصدا کهنه بماند.

`resilienceSettings.requestQueue.executionMaxWaitMs` همان چیزی است که Bottleneck
بهعنوان `expiration` کار دریافت میکند، که تایمرش تنها پس از dispatch شروع میشود.
این یک سپر پشتیبان برای executorهایی است که timeout مخصوص خود برای upstream ندارند،
و وقتی timeout شروعِ fetch خودِ executor طولانیتر باشد به همان مقدار افزایش مییابد،
بنابراین نمیتواند یک پاسخ سالمِ در حال انتقال را قطع کند. مقدار پیشفرض 600000ms (۱۰ دقیقه).

تغذیهٔ بودجهٔ صف به درون `expiration` همان چیزی بود که قبلاً gatewayهای غیرافزایشی
را در میانهٔ راه میکشت — آنها بهطور قانونی پیش از نخستین بایتها دقایقی اجرا
میشوند — و به همین دلیل است که یک expiration با `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ظاهر میشود در حالی که بودجهٔ صف کد
queue-timeout را حمل میکند. هر یک را میتوان از طریق `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (متغیر محیطی) یا داشبورد
(**Settings → Resilience**) بازنویسی کرد. هر دو هنگام نرمالسازی به بازهٔ 1ms تا
۲۴ ساعت clamp میشوند.

**تقدم، برای هر دو:** متغیر محیطی فقط _پیشفرض_ را تأمین میکند. مقداری که در
`resilienceSettings.requestQueue` پایدار شده است (داشبورد / API patch، ذخیرهشده
در `key_value`) بر آن غلبه میکند، و `rateLimitOverrides.maxWaitMs` /
`.executionMaxWaitMs` بهازای هر اتصال بر آن غلبه میکند. بنابراین تنظیم متغیر
محیطی روی استقراری که از قبل مقدار پایداری دارد هیچ چیزی را تغییر نمیدهد —
بهجای آن، تنظیم پایدار را پاک یا بهروزرسانی کنید.

مدت اقامت در صف توسط `maxWaitMs` محدود میشود؛ `maxQueueDepth` در ادامه محدود
میکند چه تعداد فراخواننده میتوانند همزمان در صف باشند.

**تلاشهای مجدد اعلامشده در بدنه: pacing در برابر lockout.** بدنهٔ یک 429 میتواند
زمان انتظار خودش را اعلام کند (`RetryInfo.retryDelay` در Gemini، متن "retry after Ns")،
که `updateFromResponseBody` آن را میخواند. انتظاری که در `maxWaitMs` اتصال جا شود
pacing است: محدودکننده مخزنش را برای همان مدت خالی میکند و فراخوانهای
صفگرفته وقتی دوباره پر شد dispatch میشوند. انتظاری طولانیتر از `maxWaitMs`
چیزی نیست که صف بتواند تا پایانش بنشیند — Gemini به سهمیهٔ روزانهٔ تمامشده با
`retryDelay: "86399s"` پاسخ میدهد. `Retry-After` بازارسالشده روی 429 بازسازیشده
(#16528) از هماکنون باعث میشود موتور fallback مدل را برای آن پنجره قفل کند،
اما مکثکردن محدودکننده برای آن نیز همچنان هر فراخوانی را که زودتر به کلید برسد
(مثلاً پس از یک بازنشانی resilience) برای تمام `maxWaitMs` متوقف خواهد کرد. وقتی
چنین انتظاری از یک detail تایپدارِ `RetryInfo` گوگل (منشأ `google_rpc_retry_info`)
برسد و محدودکنندهٔ کلید از قبل در قلمروی مدل باشد (به `getLimiterKey` نگاه کنید)،
آن 429 در عوض به یک lockout مدل روی همان اتصال تبدیل میشود
(`lockModelForLongBodyRetry` در
`open-sse/services/rateLimitManager/bodyRetryPause.ts`، با سقف ۲۴ ساعت)، و
محدودکننده بدون مکث رها میشود. انتخاب حساب از طریق `isModelLocked()` بهخاطر آن
قفل رد میشود، و دروازهٔ پیش از dispatch کامبو نیز برای اهداف پینشده به اتصال
همینطور. در antigravity، که محدودکنندهاش بهازای هر خانوادهٔ سهمیه است، قفل روی
مدلِ دقیق است، مانند سایر قفلهای سهمیهایاش. نامی که کلاینت خواسته است نیز وقتی
یک alias آن را به آن مدل resolve کرده باشد قفل میشود، زیرا آن بررسیها از نام
درخواستشده استفاده میکنند؛ دقیقاً همان قفل میشود (`lockExactModel`)، بنابراین یک
alias که از یک خانوادهٔ سهمیهٔ antigravity یا یک قلمروی codex میگذرد هرگز نام
خودش را قفل نمیکند. یک سرنخ نثری، یک `retryDelay` بدون تایپ، یا محدودکنندهای که
کل اتصال در آن شریک است، مکث را حفظ میکند. وقتی محدودکنندهای که مسیر 429
همینحالا بازسازی کرده واقعاً مکث میکند، فراخوانندهای که زمانِ باقیماندهٔ صفش
پیش از پایان مکث تمام شود بلافاصله با کد queue-timeout (`checkLimiterPause`)
برگردانده میشود بهجای آنکه آن زمان را تا پایان صبر کند؛ پایانِ ثبتشده پیش از
ساختهشدن محدودکننده مهار میشود، همانجایی که Bottleneck ساعت تازهسازیاش را
شروع میکند، و هر تغییر بعدی در مخزن آن را فراموش میکند. پوشش دادهشده توسط
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` و
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — سقف پذیرش با فعالسازی صریح (جدید).** `resilienceSettings.requestQueue.maxQueueDepth`
محدود میکند چه تعداد درخواست میتوانند همزمان برای یک ارائهدهنده+اتصال در صف
بنشینند (هنوز dispatch نشدهاند). وقتی صف از قبل `maxQueueDepth` درخواست را در خود
دارد، درخواست جدید با یک خطای تایپدار `code: "RATE_LIMIT_QUEUE_FULL"` **پیش از**
آنکه اصلاً به `limiter.schedule()` برسد، بهسرعت رد میشود — بنابراین رد کردن
ارزان است و پیش از هر کار فشردهسازی پرامپت / ترجمهٔ پاییندست برای آن درخواست
رخ میدهد. پیشفرض `0` = غیرفعال، که رفتار موجودِ صفِ نامحدود را حفظ میکند؛
محدود به ۰ تا ۱۰۰۰۰۰. بازنویسی از طریق `RATE_LIMIT_MAX_QUEUE_DEPTH` (متغیر محیطی)
یا `resilienceSettings.requestQueue.maxQueueDepth` (داشبورد / API patch).

خودِ بررسی پذیرش یک تابع خالص است
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) بنابراین
بدون یک محدودکنندهٔ واقعی Bottleneck قابل تست واحد است.

> RFC که موجب باز شدن #6593 شد، همچنین فلگی با نام `bypassCompressionOnRateLimit`
> را پیشنهاد میکرد. پایپلاین `open-sse/services/compression/` در این مخزن،
> فشردهسازی پرامپت/کانتکست روی درخواست خروجی LLM است (`chatCore.ts`،
> حوالی بلاک `resolveCompressionSettings`/`selectCompressionStrategy`)،
> نه فشردهسازی پاسخ HTTP روی بدنههای 429 ساختگی — هیچ مسیر کد منطبقی
> برای یک فلگ bypass تحتاللفظی وجود ندارد. آن مرحلهٔ فشردهسازی پرامپت
> همچنین در حال حاضر _قبل_ از `withRateLimit()` در پایپلاین درخواست اجرا میشود،
> بنابراین تغییر ترتیب برای رد کردن آن هنگام رد شدن به دلیل پر بودن صف،
> تغییری جداگانه و بزرگتر از محدودهٔ این issue است؛ این کار عمداً در اینجا
> پیادهسازی **نشد** و در صورتی که صرفهجویی در CPU ارزش ریسک تغییر ترتیب را
> داشته باشد، بهعنوان کار بعدی باقی مانده است.

### شبکهٔ امنی فعالسازی خودکار محدودیت نرخ و محافظت از اتصال (`rateLimitProtection`)

**شبکهٔ امنی فعالسازی خودکار** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`، پیشفرض `true`):
بهطور پیشفرض، OmniRoute بهطور خودکار محافظت صف محدودیت نرخ را برای همهٔ اتصالهای فعال ارائهدهندهٔ کلید API (`getProviderCategory(provider) === "apikey"`) فعال میکند. این کار تضمین میکند که درخواستهای ورودی به کلیدهای API بالادستِ حساس به نرخ، بهجای منجر شدن به موجی از خطاهای 429 بالادستی، از طریق Bottleneck در صف قرار گرفته و مهار شوند. این شبکهٔ امنی را میتوان از طریق متغیر محیطی `RATE_LIMIT_AUTO_ENABLE` بازنویسی کرد (`false`/`0`/`off` آن را غیرفعال میکند، `true`/`1`/`on` آن را بهزور فعال میکند)، که بر تنظیم ذخیرهشدهٔ داشبورد (**تنظیمات ← تابآوری** / `PATCH /api/resilience`) اولویت دارد.

**معناشناسی `rateLimitProtection` در سطح هر اتصال:**
محافظت محدودیت نرخ در سطح هر اتصال از طریق فیلد بولی `rateLimitProtection` روی اتصالهای ارائهدهنده ردیابی میشود (در SQLite بهصورت `rate_limit_protection` ذخیره میشود):

- **فعالسازی صریح (`rateLimitProtection === true`)**: محافظت محدودیت نرخ بهصراحت برای این اتصال فعال است، صرفنظر از دستهٔ ارائهدهنده یا اینکه شبکهٔ امنی فعالسازی خودکار روشن باشد یا نه.
- **غیرفعالسازی صریح (`rateLimitProtection === false`)**: محافظت صریح را غیرفعال میکند، اما یک اتصال فعال کلید API را از شبکهٔ امنی سراسری فعالسازی خودکار خارج **نمیکند**. در `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`)، `false` و `undefined` معادل یکدیگر هستند: فقط `rateLimitProtection === true` بهعنوان بازنویسی صریح در نظر گرفته میشود. اگر `rateLimitProtection` برابر `false` باشد (یا تنظیم نشده باشد)، یک اتصال فعال کلید API همچنان با شرط فعالسازی خودکار منطبق است و تحت محافظت محدودیت نرخ باقی میماند.
- **عدم وجود امکان خروج در سطح هر اتصال**: یک اپراتور در حال حاضر نمیتواند بیان کند «این اتصال فعال کلید API بهتنهایی باید بدون محافظت صف محدودیت نرخ اجرا شود» و همزمان فعالسازی خودکار را برای بقیه فعال نگه دارد. برای اجرای کامل اتصالهای کلید API بدون صفهای محدودیت نرخ، شبکهٔ امنی باید بهصورت سراسری خاموش شود (`RATE_LIMIT_AUTO_ENABLE=false` یا `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**مسیرهای نوشتن پشتیبانیشده:**

- **`POST /api/rate-limits`**: مسیر نوشتن مدیریتی پشتیبانیشده برای تغییر وضعیت `rateLimitProtection` یک اتصال (`{ connectionId: string, enabled: boolean }`). فراخوانی آن با `enabled: true` محافظت صریح را روشن میکند؛ فراخوانی آن با `enabled: false` محافظت صریح را حذف میکند (با این حال، در صورت روشن بودن فعالسازی خودکار، اتصالهای فعال کلید API همچنان تحت پوشش شبکهٔ امنی سراسری باقی میمانند).
- **`PUT /api/providers/[id]`**: عمداً `rateLimitProtection` را **نمیپذیرد** و آن را تغییر نمیدهد (#11278). بهروزرسانی فرادادهٔ اتصال ارائهدهنده از طریق `PUT /api/providers/[id]` هرگز وضعیت ذخیرهشدهٔ محافظت محدودیت نرخ را تغییر نخواهد داد.

---

## 6. نگهبان توان عملیاتی آهسته (#9709)

گارد اختیاری `resilienceSettings.streamRecovery.throughputWatchdog` یک بالادست را تشخیص میدهد که هنوز تکهها را ارسال میکند اما خروجی دستیار کمتر از نرخ خروجی مفید پیکربندیشده تولید میکند. عمداً از مهلت زمانی بیکار متمایز است: ضربان قلب و ابرداده هیچ تایمر را بازنشانی می کنند و به عنوان پیشرفت به حساب نمی آیند. همچنین از مهلت تلاش سخت (#9153)، که بدون در نظر گرفتن کیفیت خروجی، سقف ایمنی مطلق باقی میماند، متمایز است.

سگ نگهبان قبل از اینکه بتواند سقط شود نیاز به یک دوره گرم کردن دارد و به دنبال آن یک پنجره چرخان کامل است. دلتاهای متنی را از تکمیلهای چت میشمارد و رویدادهای خروجی API را پاسخ میدهد (یک پروکسی محافظهکار بایت UTF-8 )، رویدادهای فقط استفاده و خالی را نادیده میگیرد، و قضاوت را در حالی که رویدادهای فراخوانی ابزار یا استدلال در حال پرواز هستند، به حالت تعلیق در میآورد. به طور پیشفرض غیرفعال است و میتوان آن را با `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` فعال کرد (این مقدار env فقط — پیشفرض را نشان میدهد که یک `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean ذخیره شده برنده میشود؛ به یادداشت اولویت env-vs-dashboard در بالای این راهنما مراجعه کنید). پنجره، گرم کردن، حداقل نرخ و حداقل خروجی قابل اندازه گیری توسط لایه نرمال سازی تنظیمات انعطاف پذیری معمولی محدود می شود.

هنگامی که فعال باشد، سقط نگهبان فقط برای تلاش فعال بالادستی اعمال می شود. قبل از هر بایت قابل مشاهده برای مشتری، مسیر بازیابی زودهنگام همان حساب موجود ممکن است تلاش را دوباره باز کند. پس از انجام، استریم هرگز کورکورانه پخش نمی شود. فقط قرارداد ادامه ایمن میان جریان موجود می تواند یک پسوند بخیه بزند. نهاییسازی تکشات باقی میماند، بنابراین حسابداری استفاده و انتشار سمافور تکراری نیستند.

---

## ۷. بازبیان وضعیت بالادستی (خطاهای سهمیه با وضعیت نادرست)

**دامنه:** یک درگاه بالادستی که اتمام موقت سهمیه را با وضعیت HTTP نادرست گزارش میکند.

**هدف:** اصلاح یک وضعیت گمراهکننده پیش از طبقهبندی، تا مصرفکنندگان پاییندستی (موتور بازگشت، تجمیع ترکیبی، و پاسخ قابلنمایش برای مشتری) ماهیت واقعیِ قابلتلاشمجددِ خطا را ببینند.

برخی درگاهها اتمام موقت سهمیه را با یک وضعیت HTTP غیرقابلتلاشمجدد علامتگذاری میکنند. `agentrouter.org` بهجای `429` استاندارد، `403` (و گاهی `400`) را همراه با بدنهای چینی (`用户额度不足` / `额度不足`) برمیگرداند. کلاینتهایی مانند Claude
Code، `403` را دائمی در نظر میگیرند و نشست را متوقف میکنند؛ بدون این اصلاح،
موتور بازگشت آن را بهجای یک رویداد سهمیه، `AUTH_ERROR` طبقهبندی میکرد.

**پیادهسازی:**

- تطبیق کننده رجیستری + : `open-sse/config/upstreamStatusRestatement.ts` — فهرستی از قوانین برای هر ارائه دهنده (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)، مطابق با `applyStatusRestatement()`.
- محل فراخوانی: بلوک `providerFailure:` در `open-sse/handlers/chatCore.ts`
  (حدود خط 3654)، درست پس از آنکه `parseUpstreamError()` پاسخ بالادستی دارای
  وضعیت HTTP خطا (`!providerResponse.ok`) را تجزیه میکند، و پیش از اجرای هرگونه
  طبقهبندی؛ بنابراین همه مصرفکنندگان پاییندستی وضعیت اصلاحشده را میبینند.
  خطاهای جاسازیشده در یک جریان SSE با وضعیت `200` از مسیر جداگانه و دیرتری برای
  تجزیه جریان عبور میکنند و امروز تحت پوشش این هوک نیستند — این یک محدودیت شناختهشده
  است که هنوز برای وضعیت نادرست agentrouter لازم نشده است (چون این وضعیت بهصورت
  وضعیت HTTP خطا ظاهر میشود).
- واجدشرایطبودن برای تلاش مجدد: `429` در
  `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`) قرار دارد؛ بنابراین خطای
  بازبیانشده بهجای نمایش یک `403` مرده، پنجره واقعی تلاش مجدد را حمل میکند.
- `defaultRetryAfterMs` مصنوعیِ `60s` (`upstreamStatusRestatement.ts`) فقط همان
  چیزی است که پاسخ بازبیانشده به **کلاینت** اعلام میکند؛ این مقدار بهخودیخود
  مدت خنکسازی/قفل داخلی اتصال نیست — این مدت بهصورت جداگانه توسط سازوکاری
  کنترل میشود که واقعاً خطای بازبیانشده را مدیریت میکند (پسرفت افزایشی
  Connection Cooldown، §2، با مقدار پایه `3s` برای ارائهدهندگان دارای کلید API؛
  یا Model Lockout، §3، برای ارائهدهندگان دارای سهمیه بهازای مدل مانند
  agentrouter). روتر میتواند از نظر داخلی زودتر از پنجره 60 ثانیهای که به کلاینت
  اعلام میکند، واجد شرایط تلاش مجدد شود — این فاصله عمداً در نظر گرفته شده و
  باگ نیست.

خطاهای دائمی (یعنی `无权访问模型` در agentrouter — دسترسی نداشتن به این مدل)
هرگز بازبیان نمیشوند: `excludeMarkers` حتی در صورت تطبیق `textMarkers`، قاعده را
لغو میکند؛ بنابراین خطا وضعیت اصلی خود را حفظ میکند و هیچچیز برای همیشه تلاش
مجدد نمیکند. قاعده طبقهبندی ارائهدهنده متناظر
(`agentrouter-model-access-denied` در `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`، `scope: "model"`، و یک زمان خنکسازی پایه اعلامشده
`6h`) توسط `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_پیش از_ بازگشت زودهنگام عمومیِ دسته apikey برای `FORBIDDEN` بررسی میشود؛ این
بررسی به `honorsRuleLockScope(provider)` وابسته است (#10334 — در حال حاضر فقط
برای agentrouter فعال است و از طریق فهرست مجاز
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` در `providerErrorRules.ts` کنترل میشود).
زمان خنکسازی اعلامشده 6 ساعته قاعده از طریق
`fallbackResult.baseCooldownMs` منتقل میشود، اما همچنان وارد مسیر ازپیشموجود
قفل بهازای سهمیه مدل میشود
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`، که #10334 آن را تغییری نداده و فقط منبع زمان
خنکسازی را تغییر داده است): این زمان مانند هر قفل مدل دیگری به
`mlSettings.maxCooldownMs` اپراتور (مقدار پیشفرض
`1_800_000ms` / 30 دقیقه) محدود میشود، و _دلیل قفل پایدارشده_ همان مقدار
سختکدشده ازپیشموجود `"forbidden"` باقی میماند، نه `"auth_error"` قاعده —
فقط مدت زمان خنکسازی از ابتدا تا انتها رعایت میشود، نه رشته دلیل. خود اتصال
فعال باقی میماند؛ مدلهای همتای روی همان اتصال تحتتأثیر قرار نمیگیرند.

خطاهای سهمیه بازبیانشده (`额度不足`) در محیط عملیاتی به یک قاعده ارائهدهنده
میرسند (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`،
`scope: "connection"`، بدون زمان خنکسازی اعلامشده اختصاصی — مقدار پیشفرض
پسرفت مقیاسشده لایه پایدارسازی اعمال میشود). از زمان #10334، مقدار `scope`
در `ProviderErrorRuleMatch` از ابتدا تا انتها مصرف میشود، اما **فقط** برای
ارائهدهندگانی که در فهرست مجاز `HONORS_RULE_LOCK_SCOPE_PROVIDERS` قرار دارند
(`providerErrorRules.ts` — در حال حاضر فقط `"agentrouter"`، و از طریق
`honorsRuleLockScope()` کنترل میشود). برای هر ارائهدهنده دیگری، `scope` دقیقاً
مانند پیش از #10334 صرفاً اطلاعاتی باقی میماند.
`checkFallbackError` دامنه قاعده تطبیقیافته را بهصورت
`fallbackResult.ruleScope` ارائه میکند؛
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) نگهبان مشترکی است که تأیید میکند یک
`ruleScope` واقعاً برای استفاده بهعنوان سیگنالی سراسری برای اتصال و قابلبازیابی
خودکار ایمن است (دامنه `"connection"`، دلیل `quota_exhausted`، هرگز
`permanent` و هرگز `creditsExhausted` — حفاظی در برابر جفتشدن احتمالی آینده
دامنه `"connection"` با یک وضعیت دائمی حساب). دو مصرفکننده آن را فراخوانی میکنند:

- **ماندگاری** (`markAccountUnavailable()`، `src/sse/services/auth.ts`): بجای افتادن در رهگذر** در هر مدل** شعبه قفل (agentrouter `passthroughModels: true` → `hasPerModelQuota()` `true` را برمیگرداند)، این یک را اعمال میکند** خنک شدن اتصال موقت** — `testStatus: "unavailable"` + `rateLimitedUntil`، هرگز وضعیت ترمینال (`credits_exhausted`/`banned`/`expired`) — ، بنابراین بهجای نیاز به تنظیم مجدد اعتبارنامه دستی، پس از اتمام خنکدان، اتصال خود به خود بازیابی میشود. برای اتصالات با `disableCooling: true` (#2997): این انصراف از قفل هر مدل نیز رد میشود، بنابراین اتصال قابل مسیریابی باقی میماند (به «انصراف خنککننده برای هر اتصال» در زیر مراجعه کنید).
- **مسیریابی ترکیبی با همان درخواست** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): همان محافظ اتصال به مجموعه `exhaustedConnections` درون حافظه را با کلید `${provider}:${connectionId}` مشخص می کند. این فقط از یک هدف SAME-REQUEST باقی مانده که _خود از قبل همان `connectionId`_ را روی شی هدف خود حمل می کند (`getExhaustedTargetSkipReason()`، `open-sse/services/combo/comboPredicates.ts`، `if (provider && connectionId)` قبل از جستجوی `exhaustedConnections` ) رد می شود — یک ترکیب ساده مدل-لیست، که در آن اهداف خواهر و برادر هیچ `connectionId` پین شده ای را حمل نمی کنند و یک هدف فقط هیچگاه به ازای هر ارسال، کلید `X-OmniRoute-Selected-Connection-Id` برخورد نمی کند. For that common case, the real protection against a remaining leg reusing the just-exhausted account is NOT this Set — it is the persistence layer above (the connection's `rateLimitedUntil` is now in the future) combined with this same guard suppressing `transientRateLimitedProviders` for the failure (see "Two-stage design" and the code comment on the `isAgentrouterConnectionQuotaScope` branch in `targetExhaustion.ts`): with that Set left unmarked, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) does NOT kick in for the provider's remaining legs, so credential selection's `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) is honored normally and a remaining leg either picks a different, still-eligible agentrouter connection or fails with no credentials available — it does not force its way back onto the connection this branch just cooled down.

### طراحی دومرحلهای: بازبیان وضعیت، سپس طبقهبندی

بازبیان وضعیت (`upstreamStatusRestatement.ts`) و قواعد طبقهبندی ارائهدهنده (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) رجیستریهای جداگانهای هستند که هر دو بر اساس شناسهٔ ارائهدهنده و نشانگرهای متنی کلیدگذاری میشوند، اما در مکانهای متفاوتی اجرا شده و اهداف متفاوتی دارند: بازبیان، وضعیت HTTP را در مراحل ابتدایی در `chatCore.ts` بازنویسی میکند؛ قواعد طبقهبندی، `reason` جایگزین را انتخاب کرده و `scope`
(`model` / `provider` / `connection`) را درون `checkFallbackError()` قفل میکنند
(`open-sse/services/accountFallback.ts`).

قواعد طبقهبندی فقط **متن** کامل خطا را میبینند (برای تطبیق نشانگرهای بدنه مانند `额度不足` لازم است) و این امر فقط برای ارائهدهندگانی صدق میکند که در فهرست مجاز `FULL_TEXT_RULE_PROVIDERS` در `providerErrorRules.ts` قرار دارند — در حال حاضر فقط `"agentrouter"`. برای هر ارائهدهندهٔ دیگر در **کاتالوگ داخلی**، `checkFallbackError` فقط خطای ساختاریافته (`{code, type}`) را به `getProviderErrorRuleMatch` میدهد؛ این مقدار برای قواعد مبتنی بر header/status/code کافی است، اما نسبت به نشانگرهای متن بدنه ناآگاه است.
تابع کمکی `resolveRuleMatchBody()` این انتخاب را انجام میدهد: متن کامل خطا برای ارائهدهندگان مجاز، و خطای ساختاریافته برای سایرین. افزودن یک ارائهدهندهٔ **داخلی** به `FULL_TEXT_RULE_PROVIDERS` یک opt-in صریح در سطح هر ارائهدهنده است — این فهرست وجود دارد تا مسیر پیشفرض برای هر ارائهدهندهای که در آن قرار ندارد، بایتبهبایت بدون تغییر باقی بماند.

`scope` یک قاعده (`model` / `provider` / `connection`) از `FULL_TEXT_RULE_PROVIDERS` یک opt-in جداگانه است: `checkFallbackError` فقط آن را بهصورت `fallbackResult.ruleScope` ارائه میکند و مصرفکنندگان پاییندستی فقط برای ارائهدهندگانی که در فهرست مجاز `HONORS_RULE_LOCK_SCOPE_PROVIDERS` در همان فایل قرار دارند، آن را بهعنوان چیزی فراتر از یک برچسب اطلاعاتی رعایت میکنند (از طریق `honorsRuleLockScope()` کنترل میشود — امروزه فقط `"agentrouter"`). برای اطلاع از کاری که تطبیق `scope: "connection"` پس از قرارگرفتن ارائهدهنده در آن فهرست مجاز انجام میدهد، به بخش «خطاهای سهمیهٔ بازبیانشده» در بالا مراجعه کنید.

**#11104 — قواعد اعلامشده توسط اپراتور هر دو فهرست مجاز را دور میزنند.** اپراتور میتواند در زمان اجرا از طریق `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) یک قاعدهٔ ارائهدهنده را اعلام کند، بدون آنکه این فایل را ویرایش کند. قرار دادن قاعدهٔ اپراتور پشت `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — فهرستهایی که برای محافظت از رفتار **پیشفرض** قواعد ارائهدهندگان داخلی کاتالوگ طراحی شدهاند — سازوکار تنظیمات را برای هر ارائهدهندهای بهجز مواردی که از قبل در این فهرستها هستند، بیاثر میکند؛ زیرا اعلام قاعده خود opt-in صریح اپراتور است. هر دو تابع `resolveRuleMatchBody()` و `honorsRuleLockScope()` ابتدا `hasOperatorRuleForProvider()` را بررسی میکنند: ارائهدهندهای که قاعدهٔ اپراتور دارد، متن خام خطا را دریافت کرده و `scope` اعلامشدهٔ آن رعایت میشود، صرفنظر از اینکه در هر یک از فهرستهای مجاز نیز قرار داشته باشد یا نه.

**قواعد اعلامشده توسط اپراتور** (`OperatorProviderErrorRule`): هر قاعده یک `status` اختیاری و یک `match` اختیاری دارد (`match` یک زیررشتهٔ ساده و بدون حساسیت به بزرگی/کوچکی حروف از متن خطا است و هرگز RegExp نیست، بنابراین نمیتواند باعث ReDoS شود) و باید دستکم یکی از این دو را تعیین کند. اگر هر دو تعیین شده باشند، با عملگر AND ترکیب میشوند؛ فیلد حذفشده با هر چیزی تطبیق میکند، بنابراین `{match: "insufficient_quota"}` با هر وضعیتی که آن کد را داشته باشد تطبیق میکند. نخستین قاعدهٔ منطبق برنده است. `cooldownMs` حداکثر تا ۳۰ روز را میپذیرد؛ در مجموع حداکثر ۵۰ قاعده مجاز است.

**پیشفرضهای فراگیر** (`settings.providerErrorDefaults`، اختیاری، تنظیمشده از طریق
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
با `cooldownMs` از ۱ دقیقه تا ۳۰ روز. یک پیشفرض فقط زمانی اعمال میشود که هیچ قانون اپراتور و هیچ قانون کاتالوگ داخلی منطبق نشده باشد، و فقط برای خطاهای 402، 403، 408، 429 و 5xx. خطاهای شکل درخواست (400، 404، 409، 413، 422) و 401های بدون جزئیات، همچنان پردازش اختصاصی خود را دارند. اگر `reason` بهصورت صریح تعیین نشده باشد، دلیل از وضعیت استخراج میشود؛ همانطور که `classifyError` این کار را انجام میدهد. تعریف یک پیشفرض برای `hasOperatorRuleForProvider()` بهعنوان یک قانون اپراتور محسوب میشود؛ بنابراین `scope` آن (پیشفرض `"connection"`) رعایت میشود. مهلت مؤثر یک پیشفرض، مقدار طولانیتر بین `cooldownMs` آن و راهنمای تلاش مجدد خود ارائهدهنده است (`Retry-After`، `x-ratelimit-reset` یا راهنمای بازنشانی در بدنه؛ همان راهنمایی که موتور هنگام فعال بودن تنظیم مهلت اتصال "use upstream retry hints" رعایت میکند). بنابراین یک پیشفرض میتواند یک راهنمای کوتاه بالادستی را طولانیتر کند، اما هرگز یک زمان بازنشانی واقعی را کوتاه نمیکند. یک قانون صریح اپراتور، دقیقاً `cooldownMs` تعیینشده خودش را حفظ میکند. نه یک قانون و نه یک پیشفرض، محافظهای مهلت اتصال در `markAccountUnavailable` را دور نمیزنند: یک مهلت فعال و طولانیتر هرگز کوتاه نمیشود و یک وضعیت پایانی هرگز بازنویسی نمیشود. آشکارسازهای متنی داخلی که زودتر در `checkFallbackError` اجرا میشوند (تمامشدن اعتبار، سهمیه روزانه، غیرفعالشدن حساب) همچنان برای عبارتهای اختصاصی خود اولویت دارند.

**شکاف شناختهشده — `providerRuleRegistry` هرگز برای HTTP 400 بررسی نمیشود.**
شاخه `BAD_REQUEST` در `checkFallbackError` وضعیت 400 را کاملاً از طریق آرایههای الگوی خودش (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` و غیره در `accountFallback.ts`) طبقهبندی میکند و پیش از رسیدن به شاخه `configuredRule`/`getProviderErrorRuleMatch` در بالا بازمیگردد.
یک قانون کاتالوگ داخلی (یا قانون اپراتور) با `status: 400` از نظر نحوی معتبر است، اما هرگز اجرا نخواهد شد. امروزه هیچ قانون موجودی 400 را هدف نمیگیرد، بنابراین چیزی در محیط عملیاتی تحتتأثیر قرار نمیگیرد — اما یک قانون 400 در آینده ابتدا به تغییر این شاخه نیاز دارد؛ تغییری که بزرگتر از افزودن یک قانون است (زیرا طبقهبندی 400 را برای هر ارائهدهندهای که هماکنون به رفتار آرایه الگو متکی است، تغییر میدهد) و برای افزودن قانون یک ارائهدهنده در نظر گرفته نشده است.

### افزودن یک درگاه که سهمیه را نادرست گزارش میکند

1. یک آرایه قانون را در `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`) ثبت کنید. `textMarkers`
   را اختصاصی ارائهدهنده نگه دارید؛ هرگز عبارتهای عمومی انگلیسی را که با
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) تداخل دارند، دوباره استفاده نکنید.
2. در صورت نیاز، قوانین طبقهبندی را در
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) ثبت کنید تا دامنه قفل مناسب انتخاب شود (`connection` برای سهمیه در سطح حساب، `model` برای خطاهای هر مدل). این مرحله در محیط عملیاتی فقط برای ارائهدهندگانی اثر دارد که قوانینشان به متن کامل خطا (نشانگرهای بدنه) نیاز دارند: شناسه ارائهدهنده را در `FULL_TEXT_RULE_PROVIDERS` در همان فایل اضافه کنید — در غیر این صورت، `checkFallbackError` فقط خطای ساختیافته
   `{code, type}` را به قانون میدهد و یک قانون مبتنی بر متن بدنه هرگز در ترافیک واقعی منطبق نخواهد شد.
   قوانینی که صرفاً بر اساس `status`/`headers` منطبق میشوند (مانند قوانین Opencode یا Minimax) به این فعالسازی اختیاری نیاز ندارند. جدا از این، اگر قانون `scope: "connection"` را اعلام میکند و هدف، یک مهلت واقعی در سطح اتصال بهعلاوه رد ترکیب در همان درخواست است (نه فقط یک برچسب اطلاعرسانی)، شناسه ارائهدهنده را در `HONORS_RULE_LOCK_SCOPE_PROVIDERS` در همان فایل اضافه کنید — این همان چیزی است که مصرف به سبک `isAgentrouterConnectionQuotaScope()` را در `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) و
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`) کنترل میکند؛ بدون آن، `scope`
   همچنان از طریق `fallbackResult.ruleScope` منتقل میشود، اما هیچ اقدامی بر اساس آن انجام نخواهد شد.
3. تستهای واحدی مطابق با
   `tests/unit/upstream-status-restatement.test.ts`
   و `tests/unit/agentrouter-error-rules.test.ts` اضافه کنید (از جمله محافظهای
   not-permanent / not-creditsExhausted، و — اگر ارائهدهنده به فهرست مجاز نیاز دارد —
   تستی که تأیید کند `resolveRuleMatchBody()` فقط برای آن ارائهدهنده متن کامل را برمیگرداند).

هیچ تغییری در `chatCore.ts`، `classifyError` یا combo لازم نیست.

#### قفل سطل خروجی (#10880)

ارائهدهندگان در `EGRESS_BUCKETED_LOCK_PROVIDERS` (خانواده کد باز) بهعنوان سطل IP در بالادست تلقی میشوند (سطح رایگان کد باز دارای IP سطل است، نه — با سطل حساب، #9611 را ببینید): status-429 طبقهبندی شده `quota_exhausted`** یا** `rate_limit_exceeded` هر اتصال خانواده لیست مجاز را که آخرین خروجی شناخته شده IP با اتصال ناموفق مطابقت دارد خنک می کند، قبل از اینکه چرخش بتواند آنها را امتحان کند — از تماس های بالادستی تضمین شده-شکست خورده N-1 (همان شکل #10460/#10525) را امتحان کند. `rate_limit_exceeded` عمداً گنجانده شده است: در مسیر `markAccountUnavailable` قوانین خاص کد باز هرگز مطابقت ندارند (بدون headers/body به `checkFallbackError`، کد باز در `FULL_TEXT_RULE_PROVIDERS` نیست)، بنابراین یک 429 که متن آن حاوی متن سهمیه اشتراک است ("به حد مجاز استفاده ماهانه رسیده است") `quota_exhausted` توسط quota-text قبل از `buildSubscriptionQuotaFallback` طبقه بندی می شود. قانون `status_429` همیشه به — می رسد در حالی که یک 429 بدون متن سهمیه (محدود کردن نرخ ساده) `accountFallback.ts` طریق قانون `status_429` به عنوان `rate_limit_exceeded` طبقه بندی می شود و همچنان خانواده IP را خنک می کند. برای یک ارائهدهنده لیست مجاز، محدودیت نرخ با سطل IP، همان سیگنالی است که سهمیه تمام شده است. حدود صادقانه:

- **بهترین تلاش** : قفل آخرین `egress_ip` شناخته شده اتصال را از `proxy_logs` حل می کند (پنجره 24 ساعته، همزمان، بدون حافظه پنهان). حافظه پنهان سرد (خروج IP هرگز کاوش نشد) یا بدون ردیف → اتصال خراب هنوز توسط شاخه خنک می شود (مثل امروز ضبط شده است)، فقط هیچ خواهر و برادری قفل نمی شود.
- **هرگز ترمینال** : cooldown یک پنجره سهمیه در حال تمدید است (`testStatus: "unavailable"`). یک حالت دائمی هرگز از یک سیگنال سطح IP مشتق نمی شود. اتصالات `disableCooling` به طور کامل از شاخه پرش می شود.
- **جزئیات قفل برای خانواده لیست مجاز تغییر می کند** : این یک تغییر دامنه است، نه تنها بهینه سازی خواهر و برادر. opencode یک ارائه دهنده `passthroughModels` است، بنابراین قبل از این شعبه یک 429 یک قفل برای هر مدل تولید می کرد. اکنون یک خنک کننده اتصال — ایجاد می کند، از جمله برای اپراتوری که یک اتصال واحد را بدون هیچ خواهر و برادری اجرا می کند. این همان جزئیاتی است که جدول قوانین opencode قبلاً درست اعلام کرده است (`scope: "connection"`، `providerErrorRules.ts`)، تا کنون هرگز مورد توجه قرار نگرفته است زیرا opencode در `HONORS_RULE_LOCK_SCOPE_PROVIDERS` نیست. انشعاب خود + `backoffLevel` اتصال شکست خورده را می نویسد، شعبه agentrouter با محدوده اتصال را منعکس می کند و — بلوک هر مدل و مسیر عمومی زیر هرگز به آن نمی رسد را برمی گرداند.
- **ترکیبی گنجانده شده است** : مانند شاخه agentrouter، scope عمداً کاهش `persistUnavailableState`/`isCombo` را نادیده میگیرد. یک تماسگیرنده ترکیبی برای 429 اعمال میشود. قفل هر مدل شکل ضعیفتری از این محدوده نیست، واحد اشتباهی است: چیزی در مورد IP خستهشده نمیگوید، بنابراین چرخش یک ترکیبی سوزانده شده در هر گارانتی حفظ میشود.
- **ایمنی خواهر و برادر** : یک خواهر و برادر از قبل ترمینال (banned/credits_exhausted) یا در حال حاضر در یک خنک کننده طولانی تر هرگز رونویسی نمی شود.
- **لیست مجاز انحصاری** : تعریض `EGRESS_BUCKETED_LOCK_PROVIDERS` یک تصمیم صریح مالک است. بدون سیم کشی عمومی (الگوی #10334/#10419). پرس و جوی خواهر و برادر به جای تکرار آن به عنوان یک کلمه SQL به همان لیست مجاز متصل می شود، بنابراین گسترش آن یک تغییر یک خطی باقی می ماند.
- **خروج از چرخش IP ، هر دو جهت** : پنجره جستجو (24 ساعت) بسیار گسترده تر از egress-IP cache TTL (5 دقیقه) است، بنابراین "آخرین IP شناخته شده" تاریخ است، نه وضعیت فعلی. اگر پروکسی اتصال در پنجره چرخیده باشد، قفل ممکن است** خانم** یک IP واقعی به اشتراک گذاشته شده ( IP ثبت شده جدید و تمام نشده است) — و به طور متقارن ممکن است** خواهر و برادری را که از آن زمان دور شده است، خنک کن** از IP خسته . مورد دوم برای خواهر یا برادر یک پنجره خنک کننده هزینه دارد. هر دو محدودیت بهترین تلاش برای جستجوی مبتنی بر تاریخچه پذیرفته شده هستند.
- **هزینه** : دو اسکن محدود `proxy_logs` (پنجره فیلتر شده از طریق `idx_pl_timestamp`)، فقط در فرکانس 429. شاخص جدیدی وجود ندارد ( مهاجرت 134 YAGNI). اندازه گیری شده بر روی یک کپی DB ترافیک واقعی با اندازه متوسط. یک نمونه با توان عملیاتی بالا به نسبت ردیف های بیشتری را در همان پنجره نگه می دارد.

---

## سایر قابلیتهای تابآوری

- **۲۲ راهبرد مسیریابی** (priority، weighted، round-robin، context-relay، fill-first، p2c، random، least-used، cost-optimized، reset-aware، reset-window، expiry-first، headroom، quota-weighted، strict-random، auto، lkgp، context-optimized، cache-optimized، fusion، pipeline، jev) — به [AUTO-COMBO.md](../routing/AUTO-COMBO.md) مراجعه کنید.
- **مسیریابی آگاه از بازنشانی** (v3.8.0) — اتصالها را بر اساس زمان بازنشانی سهمیه در اولویت قرار میدهد.
- **تنزل حالت پسزمینه** — Responses API با `background: true` در صورت بروز هشدار، به حالت همگام تنزل مییابد.
- **تشخیص پویای محدودیت ابزار** — هنگام رسیدن به محدودیت تعداد ابزار، از ارائهدهندگان فاصله میگیرد.
- **بازگشت اضطراری** — کنترل شده توسط `OMNIROUTE_EMERGENCY_FALLBACK`; اپراتورها می توانند آن را از صفحه Feature Flags بدون راه اندازی مجدد لغو کنند. اهداف ترکیبی و کاوشگرهای خودکار (تست حساب داشبورد، آزمایش زنده ترکیبی، ارزیابی ها) هرگز آن را قبول نمی کنند، بنابراین یک آزمایش خطای خود حساب آزمایش شده را گزارش می کند.

---

## وقتی خود OmniRoute دست نیافتنی است

کلید مدار ارائه دهنده، خنک شدن اتصال و قفل شدن مدل همگی در داخل دروازه اجرا می شوند. اگر کلاینت نتواند به دروازه دسترسی پیدا کند، یک خطای اتصال دریافت می کند. OmniRoute نمی تواند این شکست را متوقف کند. مشتری تصمیم می گیرد که دوباره امتحان کند و چه پیامی را نشان دهد.

OmniRoute به سرعت از کار می افتد و هیچ بازگشتی خودکار سمت مشتری ارسال نمی شود. ارسال درخواستها مستقیماً به یک ارائهدهنده در حالی که دروازه خاموش است، بودجهها، خطمشیهای کلیدی، نردههای محافظ و گزارشهای درخواست را نادیده میگیرد و بدون اطلاع قبلی، صورتحساب حساب ارائهدهنده خود کاربر را دریافت میکند. برای استفاده از کلاینت بدون OmniRoute، آن را به صراحت تغییر دهید:

- `omniroute config disconnect claude` (یا `codex`) مشتری را به ارائهدهنده خود هدایت میکند. با گیتوی متوقف شده کار میکند: فقط فایل پیکربندی مشتری را ویرایش میکند و از نسخههای پشتیبان در `<DATA_DIR>/backups/<tool>/` استفاده مجدد میکند.
- `omniroute config reconnect claude` (یا `codex`) با تنظیمات ذخیره شده در حین اتصال، مشتری را به OmniRoute برمیگرداند.

- `GET /api/health` زنده بودن را بدون احراز هویت بررسی می کند.
- `GET /api/health/ping` آمادگی را بررسی می کند، از جمله اینکه آیا پایگاه داده پاسخ می دهد یا خیر.
- `GET /api/monitoring/health` به تماسگیرندگان احراز هویت شده دید کلی تری درباره سلامتی میدهد.
- `omniroute launch <tool>` قبل از راه اندازی مشتری، `/api/monitoring/health` را بررسی می کند. می تواند یک دروازه محلی را به طور خودکار راه اندازی کند. با `--no-start`، یک دروازه غیر قابل دسترس منجر به `GatewayUnreachable` و کد خروج `69` می شود.

برای قطع ارتباط کلاینت از OmniRoute، [پیکربندی کلاینت را](../guides/UNINSTALL.md#revert-client-configuration) برگردانید.

---

## اشکالزدایی

- کامبوی وزندار پاسخ `503 all_targets_cooling_down` میدهد (با `Retry-After` تنظیمشده، و `diagnostics.excluded` که همهی اهداف را با `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` فهرست میکند) ← مخزن پیکربندی و متصل شده است، فقط همهی اهداف توسط یک تایمر تابآوری مستثنا شدهاند؛ هشدار `[COMBO] Weighted selection: every target excluded before dispatch — …` دلایل و ثانیههای باقیمانده را ذکر میکند. پاسخ `404 no_executable_targets` از همان کامبو به این معناست که هیچ تایمر تابآوری دخیل نبوده است (چیزی برای اجرا وجود ندارد، یا همهی حسابها در آزمون دسترسپذیری شکست خوردهاند). ساختهشده در `open-sse/services/combo/pinRecovery.ts` بر اساس استثناهای جمعآوریشده در `targetResolution.ts`.
- همهی کلیدهای یک ارائهدهنده نادیده گرفته شدهاند ← هم وضعیت قطعکن مدار (circuit breaker) و هم `rateLimitedUntil`/`testStatus` هر اتصال را بررسی کنید.
- ارائهدهنده پس از پنجرهی ریست بهطور دائم مستثنا شده ← کدی که بهجای `getStatus()`/`canExecute()` مقدار خام `state` را میخواند.
- یک کلید شکست میخورد، بقیه باید کار کنند ← کولداون اتصال را بر قطعکن مدار ترجیح دهید.
- فقط یک مدل شکست میخورد ← قفل مدل (model lockout) را بر کولداون اتصال ترجیح دهید.
- وضعیت باید خودبهخود بازیابی شود اما نمیشود ← وجود مُهر زمانی در آینده و مسیر خواندنی که وضعیت منقضیشده را تازه میکند را بررسی کنید. وضعیتهای دائمی نیازمند تغییر دستی هستند.

---

## در دسترس نبودن مدل تأیید شد

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` به طور پیش فرض خاموش است و می توان آن را بدون راه اندازی مجدد فعال کرد. این برای اتصالات OpenAI ثابت و تک کلیدی و اتصالات سازگار با تکمیلهای چت بالادستی یا نقطه پایانی پاسخها قابل تأیید است. یک HTTP 404 صریح باید مدل دقیق ارسال شده به بالادست را شناسایی کند. دو درخواست مستقل در عرض 24 ساعت عدم وجود آن اتصال، بازبینی، نقطه پایانی و مدل را تایید می کند. تایید 30 روز پس از مشاهده دوم منقضی می شود. پاسخ موفقیتآمیز پذیرفتهشده برای همان محدوده آن را پاک میکند و تغییرات اعتبار یا نقطه پایانی به اتصال بهروز شده تجدیدنظر جدیدی میدهد. کاوشگرها هنوز هم می توانند مدل را بررسی کنند و خرابی آنها به تأیید کمک نمی کند.

مسیریابی از اهداف تایید شده عبور می کند و همچنان می تواند اتصال یا هدف ترکیبی دیگری را انتخاب کند. اگر هیچ هدفی به دلیل غیبت تایید شده واجد شرایط باقی نماند، چت مستقیم `404 model_not_found` را برمی گرداند. تاریخ انقضا هرگز یک `Retry-After` رو به مشتری را ارائه نمی کند. قابلیت مشاهده کاتالوگ و سرد کردن معمولی به طور جداگانه مدیریت می شوند.

<a id="runtime-state--agent-quick-reference"></a>

## مرجع سریع عامل — حالت زمان اجرا

> کلمه به کلمه از `AGENTS.md` → "Resilience Runtime State" (PR #12743) منتقل شد تا راهنمای عامل تحت بودجه زمینه 40k باقی بماند. این نمای فشرده و رو به عامل از بخش های بالا است. بخش های شماره گذاری شده مرجع کامل باقی می مانند.

OmniRoute دارای سه مکانیسم شکست موقت مرتبط اما متمایز است. هنگام اشکال زدایی رفتار مسیریابی، دامنه آنها را جدا نگه دارید. [نمودار ارتجاعی 3 لایه](../diagrams/exported/resilience-3layers.svg) (منبع: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) را برای یک نقشه در یک نگاه ببینید.

### مدار شکن ارائه دهنده

**دامنه** : ارائه دهنده کل، به عنوان مثال `glm`، `openai`، `anthropic`.

**هدف** : ارسال ترافیک به ارائهدهندهای را متوقف کنید که مکرراً در سطح upstream/service با شکست مواجه میشود، بنابراین یک ارائهدهنده ناسالم سرعت هر درخواست را کاهش نمیدهد.

**پیاده سازی** :

- کلاس اصلی: `src/shared/utils/circuitBreaker.ts`
- سیم کشی چت gate/execution : `src/sse/handlers/chatHelpers.ts`، `src/sse/handlers/chat.ts`
- وضعیت زمان اجرا API: `src/app/api/monitoring/health/route.ts`
- لفاف های مشترک: `open-sse/services/accountFallback.ts`
- جدول حالت ماندگار: `domain_circuit_breakers`

**ایالات** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: تردد عادی مجاز است.
- `DEGRADED`: خرابیهای باند هشدار زودهنگام — از آستانه تخریب عبور کردند اما هنوز از آستانه شکستن عبور نکردهاند. ترافیک همچنان جریان دارد، داشبوردها هشدار را نشان می دهند. یک تست اتصال معتبر یا یک پنجره آرام بدون خرابی جدید، آن را به `CLOSED` برمیگرداند (`docs/architecture/RESILIENCE_GUIDE.md` دارای پنجره است).
- `OPEN`: ارائه دهنده به طور موقت مسدود شده است. تماسگیرندگان یک پاسخ مدار باز ارائهدهنده دریافت میکنند یا مسیریابی ترکیبی به هدف دیگری میپرد.
- `HALF_OPEN`: بازنشانی زمان سپری شده است. اجازه دادن به درخواست کاوش موفقیت شکن را می بندد، شکست دوباره آن را باز می کند.

**پیش فرض ها** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES` مستعمل از طریق `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` در `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` در `src/sse/handlers/chatHelpers.ts`). شکن کل ارائه دهنده روی `circuitBreakerThreshold` / `circuitBreakerReset` اجرا می شود:

| نمایه    | تنزل می دهد در | در (`circuitBreakerThreshold`) باز می شود | تنظیم مجدد (`circuitBreakerReset`) |
| -------- | -------------: | ----------------------------------------: | ---------------------------------: |
| OAuth    |            `5` |                                       `8` |                              `60s` |
| کلید API |            `7` |                                      `12` |                              `30s` |

یک نمایه `local` (شکستهای `2` / `15s`) نیز در `PROVIDER_PROFILES` وجود دارد، اما به شکن سیمکشی نمیشود: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) فقط `oauth` یا `apikey` را میپذیرد و `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) یکی از آن دو را برمیگرداند (ارائهدهندگان ثبتنشده `apikey` دریافت میکنند).

`PROVIDER_PROFILES` همچنین `providerFailureThreshold` (10/15/2)، `providerFailureWindowMs` (15/30/5 min) و `providerCooldownMs` (5/10/1 min) — OAuth/API key/local را تعریف میکند، که در آن مقادیر محلی به همان دلیل فوق بیاثر هستند: اینها قدرت** گیت پنجره ای از Cooldown جهانی ارائه دهنده انتخاب** (`PROVIDER_COOLDOWN_ENABLED`، پیشفرض خاموش) — یک ورودی در سطح ارائهدهنده در `open-sse/services/providerCooldownTracker.ts` فقط پس از خرابی `providerFailureThreshold` در `providerFailureWindowMs` به عنوان خنککننده حساب میشود و سپس برای `providerCooldownMs` خنک میشود. آنها NOT آستانه های شکن زنده هستند — آنها را در انتظار رفتار شکن تنظیم نمی کند. هر پیش فرضی از طریق `OMNIROUTE_PROVIDER_BREAKER_*` و `OMNIROUTE_CIRCUIT_BREAKER_*` env vars قابل جبران است. جدول مرجع دقیق زمان اجرا در `docs/architecture/RESILIENCE_GUIDE.md` زندگی می کند.

فقط وضعیتهای خرابی در سطح ارائهدهنده باید بریکر ارائهدهنده را خاموش کنند:

```ts
(408, 500, 502, 503, 504);
```

برای خطاهای معمولی account/key/model مانند اکثر موارد `401`، `403` یا `429` ، شکن کل ارائه دهنده را خاموش نکنید. این موارد معمولاً مربوط به خنک شدن اتصال یا قفل مدل هستند. یک ارائه دهنده کلید API عمومی `403` باید قابل بازیابی باشد مگر اینکه به عنوان یک خطای ترمینال provider/account طبقه بندی شود.

شکن از بازیابی تنبلی استفاده می کند، نه از تایمر پس زمینه. وقتی `OPEN` منقضی میشود، خواندنیهایی مانند `getStatus()`، `canExecute()`، و `getRetryAfterMs()` وضعیت را به `HALF_OPEN` باز میکنند، بنابراین داشبوردها و سازندگان نامزد ترکیبی، ارائهدهنده منقضی شده را برای همیشه کنار نمیگذارند.

### خنک شدن اتصال

**دامنه** : یک ارائه دهنده connection/account/key.

**هدف** : به طور موقت از یک key/account بد صرف نظر کنید در حالی که به سایر اتصالات برای همان ارائه دهنده اجازه می دهید تا به درخواست ها ادامه دهند.

**پیاده سازی** :

- مسیر Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- حساب selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- محاسبه Cooldown: `open-sse/services/accountFallback.ts::checkFallbackError()`
- تنظیمات: `src/lib/resilience/settings.ts`

فیلدهای مهم در اتصالات ارائه دهنده:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

در حین انتخاب حساب، یک اتصال رد می شود در حالی که:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldown ها نیز تنبل هستند: وقتی `rateLimitedUntil` در گذشته باشد، اتصال دوباره واجد شرایط می شود. در صورت استفاده موفقیت آمیز، `clearAccountError()` `testStatus`، `rateLimitedUntil`، فیلدهای خطا و `backoffLevel` را پاک می کند.

رفتار خنککردن اتصال پیشفرض:

- OAuth base cooldown: `5s`.
- خنکسازی پایه کلید API: `3s`.
- کلید API `429` باید راهنمایی های بالادستی (`Retry-After`، هدرهای بازنشانی یا متن بازنشانی قابل تجزیه) را در صورت وجود ترجیح دهد.
- خرابی های قابل بازیابی مکرر از عقب نشینی نمایی استفاده می کنند:

```ts
baseCooldownMs * 2 ** failureIndex;
```

محافظ گله ضد رعد و برق از افزایش مکرر خنکدان یا افزایش مکرر `backoffLevel` از خرابیهای همزمان در همان اتصال جلوگیری میکند.

حالت های پایانی خنک کننده نیستند. `banned`، `expired` (که فقط پس از تلاش مجدد با N محدود از طریق `EXPIRED_RETRY_MAX` تبدیل به ترمینال می شود)، و `credits_exhausted` در نظر گرفته شده است که تا زمانی که credentials/settings تغییر نکند یا اپراتور آنها را بازنشانی نکند، در دسترس باقی بمانند. حالت های پایانه را با حالت خنک کننده گذرا بازنویسی نکنید.

### قفل مدل

**دامنه** : ارائه دهنده + اتصال مدل +.

**هدف** : از غیرفعال کردن یک اتصال کامل در زمانی که فقط یک مدل در دسترس نیست یا برای آن اتصال محدود است، خودداری کنید.

مثال ها:

- ارائه دهندگان سهمیه هر مدل `429` را برمی گرداند.
- ارائهدهندگان محلی `404` برای یک مدل گمشده برمیگردانند.
- خطاهای مجوز mode/model خاص ارائه دهنده مانند حالت های انتخاب شده Grok.

قفل مدل در `open-sse/services/accountFallback.ts` زندگی می کند و به همان اتصال اجازه می دهد تا به مدل های دیگر خدمت کند.

### راهنمای رفع اشکال

- اگر همه کلیدهای یک ارائهدهنده نادیده گرفته میشوند، هم وضعیت قطع کننده ارائهدهنده و هم `rateLimitedUntil`/`testStatus` هر اتصال را بررسی کنید.
- اگر بعد از پنجره بازنشانی، ارائهدهندهای برای همیشه حذف شده است، بررسی کنید که آیا کد به جای استفاده از `getStatus()`/`canExecute()` `state` خام را میخواند یا خیر.
- اگر یکی از کلیدهای ارائه دهنده خراب شد اما سایرین باید کار کنند، خنک کردن اتصال را به قطع کننده ارائه دهنده ترجیح دهید.
- اگر تنها یک مدل با مشکل مواجه شد، قفل مدل را به خنککردن اتصال ترجیح دهید.
- اگر حالتی باید خودش را بازیابی کند، باید در آینده یک مهلت زمانی timestamp/reset و یک مسیر خواندنی داشته باشد که حالت منقضی شده را بازخوانی کند. وضعیت های دائمی نیاز به اعتبارنامه دستی یا تغییرات پیکربندی دارند.

---

## اثر انگشت TLS و پنهانکاری

پنهانکاری مختص ارائهدهنده (JA3/JA4، CCH، مبهمسازی) بهطور جداگانه مستند شده است — به `docs/security/STEALTH_GUIDE.md` مراجعه کنید (در git؛ در `/docs` کامپایل نشده است).

---

## تست تابآوری (فاز ۸ · بلوک C)

فراتر از تستهای واحد برای منطق تابآوری، سه تست، زمان اجرا را تحت شرایط واقعی فشار/خرابی میسنجند (همه یکپارچهسازی/nightly — هیچکدام PRها را مسدود نمیکنند):

| تست         | چه چیزی                                                                                                                                                                                               | اجرا                                     |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | گره upstream ساختگی، تأخیر/ریست/تایماوت/503 واقعی را تزریق میکند؛ اعتبارسنجی میکند که circuit breaker باز/بازیابی میشود و `checkFallbackError` کد 503 را بهعنوان fallback قابلبازیابی طبقهبندی میکند. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | حدود ۵۰۰ استریم برای هر `createSSEStream` تحت `--expose-gc`؛ در صورت رشد heap فراتر از سقف شکست میخورد (محافظ OOM #3069).                                                                             | `npm run test:heap`                      |
| k6 soak     | بار پیوسته در برابر `/api/monitoring/health`؛ آستانههای p95/خطا.                                                                                                                                      | `k6 run tests/load/k6-soak.js` (nightly) |

توسط `.github/workflows/nightly-resilience.yml` هماهنگ میشود (cron + dispatch). در
`test:integration` پیشفرض، chaos و heap خودبهخود رد میشوند (بدون `RUN_CHAOS_INT`/`--expose-gc`).

---

## همچنین ببینید

- [راهنمای معماری](./ARCHITECTURE.md) — معماری سیستم و اجزای داخلی
- [راهنمای کاربر](../guides/USER_GUIDE.md) — ارائهدهندگان، ترکیبها، یکپارچهسازی CLI
- [موتور Auto-Combo](../routing/AUTO-COMBO.md) — امتیازدهی ۱۶عاملی، بستههای حالت
