# REASONING_REPLAY (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **منبع حقیقت:** `src/lib/db/reasoningCache.ts`، `open-sse/services/reasoningCache.ts`

OmniRoute دستیار `reasoning_content` تولید شده توسط مدلهای حالت تفکر را ضبط میکند و هنگامی که ارائهدهنده بالادستی به آن نیاز دارد، در درخواستهای چند چرخشی آن را به طور شفاف پخش میکند. این خطاهای HTTP 400 را که ارائهدهندگان سختگیرانه زمانی که تاریخچه مکالمه مشتری استدلال نوبت قبلی را از دست داده است، ایجاد میکنند، حذف میکند.

## چرا این وجود دارد

چندین ارائهدهنده حالت تفکر، نوبت بعدی را رد میکنند، مگر اینکه** پیام دستیار قبلی شامل `reasoning_content` اصلی است** . بالادست 400 را با پیام هایی مانند:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

اما مشتریان معمولی (Cursor، Cline، رو کد، OpenAI SDK) `reasoning_content` از تاریخچه ای که دوباره پخش می کنند، حذف می کنند. OmniRoute آن را از یک کش سمت سرور بازیابی می کند تا درخواستی که بالادست می بیند سازگار باشد. شماره #1628 پایداری ترکیبی memory/SQLite را معرفی کرد تا حافظه پنهان از راهاندازی مجدد فرآیند زنده بماند.

## معماری

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

ضبط در `open-sse/handlers/chatCore.ts` (دو سایت، در دو سایت تماس `cacheReasoningFromAssistantMessage` ) اتفاق می افتد. پخش مجدد در `open-sse/translator/index.ts` بعد از اجبار طرحواره اما قبل از ارسال اتفاق می افتد.

ورودیهای تماس ابزار تحت `buildToolCallCacheKey()`، خلاصهای از محدوده درخواست، ارائهدهنده و مدل، و شناسه تماس ابزار ذخیره میشوند، بنابراین همان شناسهای که توسط کلید API، جلسه یا هدف دیگری استفاده میشود، ورودی را انتخاب یا بازنویسی نمیکند. دامنه از `buildReasoningCacheScope()` می آید: شناسه کلید API، به علاوه کلید نشست زمانی که درخواست یکی دارد. بنابراین، ستون `tool_call_id` و داشبورد این خلاصه را برای آن ورودیها نشان میدهند. ضبط و پخش مجدد هر دو از هویت provider/model درخواستی استفاده می کنند، قبل از اینکه نام مستعار چرخه حیات یا عادی سازی متغیر تلاش مدل بالادستی را تغییر دهند، بنابراین هر دو طرف یک ورودی را کلید زده و تأیید می کنند.

نوبتهای دستیار ساده (غیر ابزاری) به طور متفاوتی کلید میخورند: `buildAssistantMessageCacheKey()` محدوده جلسه، ارائهدهنده و مدل، بهعلاوه رونوشت عادی شده با فرمت OpenAI را تا آن نوبت، هضم میکند، زیرا DeepSeek به استدلال هر نوبت قبل از حضور `tools` نیاز دارد. برای اهداف Responses-API (به عنوان مثال `opencode-go/deepseek-v4-flash`، مسیریابی به `/responses`) بدنه بالادست `input` حمل می کند، نه `messages`، بنابراین `translateRequest()` (`open-sse/translator/index.ts`) رونوشت محوری را که از طریق یک گزینه برگشت هضم شده گزارش می کند و سایت های ضبط همان رونوشت را هضم می کنند. پاس بازپخش Responses در محور OpenAI برای هر قالب منبع اجرا می شود، بنابراین مشتریان Anthropic Messages (Claude → OpenAI → پاسخ ها) نیز دوباره پخش می شوند.

## ذخیره سازی — Hybrid Memory + SQLite

مسیر داغ از یک `Map` در حافظه (LRU-by-creation) استفاده می کند که توسط یک جدول SQLite برای بازیابی خرابی و دید داشبورد پشتیبانی می شود.

| لایه  | پیاده سازی                                     | هدف                                                     |
| ----- | ---------------------------------------------- | ------------------------------------------------------- |
| حافظه | `Map` در `open-sse/services/reasoningCache.ts` | جستجوی سریع، اخراج قدیمی ترین ها با 200 سال             |
| DB    | جدول `reasoning_cache` (`src/lib/db/`)         | در طول راه اندازی مجدد ادامه دارد، آمار را درایو می کند |

نوشته ها به هر دو می رود. ابتدا حافظه را می خواند، سپس به DB برمی گردد ( بازدیدهای DB دوباره به حافظه ارتقا می یابند). خرابی های DB غیر کشنده هستند — حافظه نهان به خدمت مسیر داغ ادامه می دهد.

**پیش فرض ها:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- حداکثر ورودی حافظه: `200` (`MAX_MEMORY_ENTRIES`)
- اخراج: قدیمی ترین `createdAt` اول

## طرحواره پایگاه داده

هجرت: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

شاخص ها: `expires_at`، `provider`، `model`، `created_at`. `expires_at` به عنوان ثانیه های دوره یونیکس ذخیره می شود. لایه SELECT مقادیر متن قدیمی را از طریق `EXPIRES_AT_EPOCH_SQL` عادی می کند.

## ارائه دهنده / تشخیص مدل

هنگامی که `requiresReasoningReplay(provider, model)` `true` را برگرداند، پخش مجدد فعال می شود. این تابع دو لیست را در `open-sse/services/reasoningCache.ts` بررسی می کند.

**ارائه دهنده IDs (تطابق دقیق، بدون حساس به حروف کوچک و بزرگ):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**الگوهای regex مدل (بدون حساسیت):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` و `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro، پسوند اختیاری `-free` )
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (Qwen4 preserve_thinking؛ انواع `-nothink` مستثنی میشوند)
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

افزودن یک provider/model سخت جدید به معنای ضمیمه شدن به یکی از این لیست ها و نوشتن یک آزمون واحد برای تأیید تزریق مجدد است. توضیحات PR باید دقیقاً رشته 400 بالادستی را ذکر کند که انگیزه این تغییر است.

## REST API

کش دو نقطه پایانی را در زیر `src/app/api/cache/reasoning/route.ts` نشان می دهد. هر دو نیاز به احراز هویت مدیریت دارند (`isAuthenticated` از `@/shared/utils/apiAuth`).

| روش    | نقطه پایانی                                               | توضیحات                                                            |
| ------ | --------------------------------------------------------- | ------------------------------------------------------------------ |
| GET    | `/api/cache/reasoning`                                    | آمار + ورودی های صفحه بندی شده                                     |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | فهرست فیلتر شده (`limit` به `[1, 200]` متصل شد )                   |
| DELETE | `/api/cache/reasoning`                                    | همه چیز را پاک کنید (حافظه + DB) و تعداد hit/miss را بازنشانی کنید |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | فقط ورودی های یک ارائه دهنده را پاک کنید                           |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | حذف یک ورودی                                                       |

**شکل پاسخ GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## یادداشت های عملیاتی

- **پاکسازی:** `cleanupReasoningCache()` ورودی های حافظه منقضی شده را پاک می کند و `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')` را اجرا می کند. کارکنان چک به صورت دوره ای با این تماس می گیرند.
- **بازیابی تصادف:** پس از راه اندازی مجدد، حافظه خالی است اما DB همچنان ورودی های منقضی نشده را نگه می دارد. اولین جستجو برای یک `tool_call_id` داده شده یک ضربه DB است. جستجوهای بعدی بازدیدهای حافظه هستند.
- **یادداشت ارتقا:** ورودیها قبل از تغییر فضای نام provider/model از خلاصه قبلی استفاده میکنند و دیگر مطابقت ندارند. آنها در SQLite می مانند تا زمانی که 2 ساعت TTL آنها منقضی شود و سپس پاکسازی می شوند.
- **بدون استدلال، بدون حافظه پنهان:** `cacheReasoningFromAssistantMessage` زمانی `0` را برمیگرداند که پیام دستیار فیلد `reasoning_content` / `reasoning` نداشته باشد، بنابراین پاسخهای غیرمتفکر هزینهای ندارند.
- **نوشتن نیز دردار است:** هر دو سایت تماس در `chatCore.ts` (غیر استریم و استریم) فقط زمانی `cacheReasoningFromAssistantMessage()` را فراخوانی میکنند که `requiresReasoningReplay(provider, model)` `true` — باشد همان محمول بررسیهای جانبی خوانده شده. نصبهایی که هرگز ارائهدهنده پخش مجدد را لمس نمیکنند، هزینه نوشتن، بهروزرسانی ایندکس و try/catch را در هر پاسخ مبتنی بر استدلال متوقف میکنند.
- **ارائه دهندگان غیر دقیق:** وقتی `requiresReasoningReplay` `false` است و قالب هدف OpenAI است، مترجم** نوارها** هر فیلد `reasoning_content` از پیام های خروجی — OpenAI Chat Completions آن را نمی پذیرد.
- **حفظ فرصت طلب Qwen4:** پیشفرض `preserve_thinking` در Qwen4 روشن است، و NVIDIA/Inferway پذیرش `reasoning_content` در چرخشهای ابزار پیگیری بازمیگردد. این مدلها استدلالهای client/translated واقعی یا ضبطشده را در تاریخچه ابزار با فرمت OpenAI نگه میدارند و تفکر ذخیرهسازی شده را در تاریخچه ابزار Claude-target مجدداً پخش میکنند، در حالی که انواع `-nothink` حذف میشوند و میزبانهای غیر دقیق هیچ مکاننمای مصنوعی را در از دست دادن حافظه پنهان برای هر یک از قالبهای هدف دریافت نمیکنند.

## مالکیت با استدلال غیرشفاف

Muse (`muse-code`) استدلال غیرشفاف فراگیرنده (`encrypted_content`) را برمیگرداند. پخش مجدد آن تحت یک حساب کاربری دیگر یا اعتبارنامه یادآوری شده در بالادست انجام نمیشود، بنابراین درخواستهای OAuth بومی از مالکیت در سطح جلسه به جای چرخش هر درخواست استفاده میکنند (`src/sse/services/museSessionOwnership.ts`، در `src/sse/handlers/chat.ts` اعمال میشود). اتصالات کلید API و پیکربندیهای فقط کلید API مسیریابی موجود خود را بدون این حالت مالکیت حفظ میکنند.

- یک جلسه ثابت ID در هر نوبت ارائه دهید: `x-omniroute-session-id`، `x-omniroute-session`، `x-session-id`، یا `x-codex-session-id`. به طور متناوب `prompt_cache_key`، `session_id`، `conversation_id` یا `metadata.session_id` در بدنه (به ترتیب اولویت) استفاده کنید. هنگامی که دو یا چند حساب OAuth بومی فعال هستند، IDs 400 وجود ندارد یا خالی است. با یک حساب OAuth تنها چیزی برای چرخش وجود ندارد، بنابراین چنین درخواستی مسیریابی را بدون پین نگه می دارد. دامنه شامل OmniRoute کلید API تماسگیرنده ID.
- جلسات مستقل تازه در میان حسابهای بومی فعال OAuth که توسط خطمشی اتصال کلید API مجاز است، مرتبسازی شده توسط اتصال ID انجام میشود. Round-robin حسابها را در خنککردن اتصال، با وضعیت ترمینال (`banned`، `expired`، `credits_exhausted`)، یا قفلشده مدل برای مدل درخواستی، رد میکند. خرابیهای بالادستی Muse مانند سایر ارائهدهندگان، حالت خنکدان و شکن را ثبت میکنند. یک اتصال صراحتاً اجباری برای یک جلسه جدید از دور روبین عبور می کند اما نمی تواند مالک موجود را لغو کند.
- تا زمانی که مالک یک پاسخ موفقیت آمیز ارائه دهد، جلسه ای که مالک آن در دسترس نیست مجدداً در یک حساب سالم ادعا می شود. پس از اولین پاسخ موفقیتآمیز، جلسه به آن مالک پین میشود تا زمانی که به مدت 30 روز بیکار باشد (`MUSE_SESSION_IDLE_TTL_MS`).
- هر نوبت ادامه و نتیجه ابزار به مالک جلسه پین میشود: اتصال، هویت حساب، و تولید اعتبار استنتاج، دوباره قبل از تلاشهای بالادستی، از جمله تلاشهای مجدد برای بازخوانی اعتبارنامه، بررسی میشود. پاسخها ارجاعات IDs/item را فراخوانی میکنند و ابزار تکمیل چت-تماس IDs باید برای آن جلسه و نسل ضبط شده باشد.
- رکوردهای SQLite `key_value` در فضای نام `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) همچنان مالکیت خود را حفظ می کنند و مکان نما چرخش در سراسر راه اندازی مجدد. هر ادعا و پاسخ ارائه شده، مهر فعالیت جلسه را تازه می کند. یک جلسه بیکار طولانی تر از `MUSE_SESSION_IDLE_TTL_MS` هرس می شود (پین صاحب، پرچم ارائه شده و هش opaque/reference ضبط شده)، حداکثر هر 10 دقیقه یک بار و در دسته های محدود، بنابراین پخش بعدی تاریخچه آن به عنوان مالک ناشناس بسته نمی شود. سوابق حاوی IDs اتصال و هش هویت حساب، اطلاعات کاربری، محتوای غیر شفاف و مراجع ادامه هستند، نه اسرار یا سابقه مکالمه. مشتریان باید تاریخچه کامل و استدلال مبهم خود را حفظ و ارسال کنند.
- استدلال غیرشفاف ناشناخته یا خارجی، مالک گمشده، حساب مالک غیرقابل دسترس، یا تغییر نسل با سابقه ثبت شده با شکست صریح 4xx/503 — هرگز بیصدا بین حسابها بسته نمیشود و استدلال هرگز حذف نمیشود.
- یک کلید همان حساب یادآوری شده تنها زمانی پذیرفته می شود که جلسه هیچ سابقه قابل پخش مجددی را ثبت نکرده باشد. جلسات ضبط شده تا زمانی که تازه شروع شوند، بسته نمی شوند.
- یک پاسخ خالی بالادستی (`upstream_empty_response` / `empty_response`، چیزی به تماسگیرنده ارسال نمیشود) حداکثر دو بار روی یک مالک، پس از 0.5 ثانیه و سپس 1.5 ثانیه (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`) دوباره امتحان میشود. اگر تمام تلاشها خالی باشد، 502 اصلی بدون علامتگذاری خنکدان یا شکن بازگردانده میشود، بنابراین یک پاسخ ورقهای هرگز صاحب را قفل نمیکند.
- همه درخواستهای `muse-code` از خواندن و نوشتن حافظه پنهان معنایی، از جمله نوشتن جریان، دور میزنند، بنابراین خروجی غیرشفاف ذخیرهسازی شده نمیتواند صاحب جلسه دیگری را به دست آورد.

گاردهای رگرسیون: `tests/unit/muse-session-ownership.test.ts`، `tests/unit/muse-session-ownership-retention.test.ts`، `tests/unit/muse-empty-response-retry.test.ts` و `tests/unit/chatcore-semantic-cache.test.ts`.

## ازسرگیری جریان قطع در هدف بعدی (انتخاب کردن)

یک کمبو به محض اینکه خروجی تولید کرد، یک هدف استریم را انجام میدهد، بنابراین برشی که بعداً به دست میآید به عنوان یک شکست استفاده میشود. برای ترکیبهایی که انتخاب میکنند، خود ترکیب میتواند پاسخ را در هدف بعدی خود از سر بگیرد. این جدا از حافظه پنهان استدلال بالا (هرگز روی آن نمی نویسد) و بازیابی همان هدف در `open-sse/services/streamRecovery.ts` است.

- **فعال کردن:** پرچم ویژگی `COMBO_STREAM_CHECKPOINT_ENABLED` (پیشفرض** خاموش** ) و در ترکیب** خود** پیکربندی، `resumeStreamFromCheckpoint: true` به علاوه `reasoningCheckpointProviders` غیر خالی. تنظیمات → پیشفرضهای Combo هرگز به هیچکدام از این موارد اجازه نمیدهند.
- **محدوده:** یک درخواست تکمیلهای گپ جریانی، تکگزینهای با تاریخچه متن ساده (بدون ابزار، نتایج ابزار یا رسانه)، بدون جلسه محدود یا مدل پینشده، ارسال متوالی (بدون پوشش، بدون هدف اولویت محافظتشده)، و هدف بعدی که ارائهدهنده آن فهرست شده است. هر چیز دیگری رفتار امروز را حفظ می کند. پاسخها، پیامها و جریانهای بومی Gemini از سر گرفته نمیشوند.
- **ایست بازرسی:** در حالی که جریان جریان دارد، هر رویداد کامل بدون تغییر ارسال می شود و متن و استدلال ساده آن در حافظه نگه داشته می شود (حداکثر** 64 KiB** ، هرگز وارد نشده اید). استدلال امضا شده، رمزگذاری شده یا پنهان، نقطه بازرسی را ناقص نشان می دهد و یک ایست بازرسی ناقص هرگز ارسال نمی شود.
- **برش:** قاب `stream_error` دروازه، خطای انتقال یا بدنه ای که بدون پایانه به پایان می رسد. این شکست متوقف می شود تا زمانی که ترکیبی بداند که آیا از سرگیری کار کرده است یا خیر. یک تماس ابزار، یک امتناع، چندین انتخاب، یک پایانه قانونی، قطع ارتباط مشتری یا هر فریمی که ترکیبی آن را تشخیص نمیدهد به این ادعا پایان میدهد: جریان دست نخورده ادامه دارد.
- **جایگزین:** یک ارسال، به هدف فهرستشده بعدی که دروازههای معمولی ترکیبی پذیرفتهاند، با استفاده از یک اسلات از بودجه تلاش مشترک و بدون تلاش مجدد ترکیبی، خانوادگی یا حملونقل. متن تحویل داده شده و استدلال را به عنوان داده های نامعتبر نقل قول شده در یک پیام سیستم اصلی دریافت می کند (رشته های به شکل اعتبار ویرایش شده اند) و یک پیام دقیق** لنگر** : آخرین 64 نقطه کد متن ارسالی. اگر هیچ متنی تحویل داده نشده بود، جایگزین به سادگی از روی استدلال پاسخ می دهد.
- **درز:** کل جایگزین ابتدا خوانده می شود (حداکثر** 64 KiB** و** 30 ثانیه** از برش) و باید یک ترمینال شناخته شده (`stop` یا `length`)، بدون تماس ابزار و یک انتخاب واحد داشته باشد. هنگامی که متن تحویل داده شد، اولین کاراکترهای آن باید دقیقاً برابر با لنگر باشد (بدون عادی سازی یونیکد یا فضای خالی). اکو یک بار حذف می شود. سپس مشتری فقط کلمات بعد از لنگر، در هویت (`id`، `model`، `created`) جریانی که قبلاً خوانده بود، یک قطعه ترمینال، تریلر استفاده جایگزین در صورت ارسال یکی، و یک `[DONE]` واحد دریافت میکند. استدلال خود جایگزین ارسال نمی شود.
- **وقتی کار نمی کند:** بدون هدف فهرست شده، یک لنگر گم شده، یک جایگزین ناموفق یا بزرگ، یا یک ایست بازرسی ناقص. مشتری پیشوندی را که از قبل دارد نگه می دارد و خرابی اصلی و از قبل ضدعفونی شده را دریافت می کند.
- **تقدم:** اگر بازیابی همان هدف قبلاً برش را حل کرده باشد، ترکیبی هیچ برشی نمی بیند و هیچ کاری انجام نمی دهد. برای برش، ترکیب ممکن است از سر گرفته شود، از سرگیری کمبو بر ادامه جریان میانی همان هدف اولویت دارد (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): ترکیب ارسال را با یک فیلد بدنه داخلی مشخص میکند که قبل از درخواست بالادست حذف میشود، و کنترلکننده بالادست آن ادامه را نادیده میگیرد (تلاش مجدد قبل از اینکه هر خروجی تحت تأثیر قرار نگیرد).
- **حسابداری:** هر تلاش واقعی، از جمله جایگزینی که هیچ نتیجه ای برای مشتری ندارد، از طریق مسیر معمولی تک مدل ارسال می شود و به عنوان یک درخواست ترکیبی ثبت می شود.

گارد پسرفت: `tests/unit/combo-stream-checkpoint.test.ts`.

## همچنین ببینید

- قطع کننده های مدار [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ، خنک کننده، قفل مدل
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — در حال تشخیص بالادست 400s
- منبع: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- هجرت: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- مسیر API : `src/app/api/cache/reasoning/route.ts`
- شماره اصلی: #1628
