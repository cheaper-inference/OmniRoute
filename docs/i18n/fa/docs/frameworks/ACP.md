# ACP registry and registered CLI launchers (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute میان **کشف CLI**، **پروتکل بومی Agent Client Protocol** و
**آداپتورهای قدیمی stdio** تفکیک قائل میشود. یافتن یک فایل اجرایی نصبشده،
احراز هویت، سازگاری مدل یا آمادگی آن برای پردازش یک پرامپت را اثبات نمیکند.

داشبورد از `GET /api/acp/agents` و `POST /api/acp/agents` برای فهرستبرداری
و ثبت عامل سفارشی استفاده میکند. اینها مسیرهای مدیریتی صرفاً محلی هستند، نه یک
API عمومی برای راهاندازی فرایندها یا ارسال پرامپتها. `AcpManager` داخلی
بهطور خودکار به یک ارائهدهنده جایگزین HTTP تبدیل نمیشود.

## قراردادهای ثبت شده

`config/cli-tools-manifest.json` منبع حقیقت برای باینری های راه اندازی داخلی، آرگومان ها و حالت های باطن است. رجیستری تعاریف خود را از آن مانیفست گرفته است. تشخیص به مدت 60 ثانیه در حافظه پنهان ذخیره می شود.

- `acp`: قرارداد Gemini `gemini --acp` را راه اندازی می کند. ورودی جداگانه Antigravity CLI (`agy`) `agy --version` را بررسی کرده و `agy acp` را راه اندازی می کند. هر دو ACP JSON-RPC با خط جدید از طریق TypeScript SDK رسمی استفاده می کنند.
- `stdio-adapter`: سایر قراردادهای ثبت شده، آداپتور خروجی stdout-line-input قدیمی را حفظ می کنند. یک دوره بیکار خروجی دو ثانیه ای به پاسخ خود پایان می دهد. این آداپتور انجام می دهد** نه** پشتیبانی ACP بومی را برای آن CLIs تأیید کنید.

مستندات راه اندازی رسمی برای [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) و [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) را ببینید. مشتری از [ACP SDK رسمی](https://github.com/agentclientprotocol/typescript-sdk) برای مقداردهی اولیه، ایجاد جلسه، درخواستهای سریع، اعلانها و لغو استفاده میکند.

تعاریف عامل سفارشی، قراردادهای راه اندازی تحت کنترل مدیر باقی می مانند. ثبت یک باینری و آرگومانها اعطا میکند که امتیازات اجرای محلی کاربر سرور را پردازش میکند. ثبت نام یک جعبه شنی نیست. پروب های نسخه فقط فایل اجرایی ثبت شده و پرچم نسخه شناسایی شده را می پذیرند.

## راه اندازی داخلی API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` فایل اجرایی و آرگومان های تعریف ثبت شده را حل می کند و `cwd` و `env` را به عنوان گزینه های راه اندازی خود می پذیرد. کد برنامه مورد اعتماد می تواند یک آرگومان سوم جداگانه با `httpMcpServers` و یک ابزار به روز رسانی تماس مجدد برای یک جلسه بومی ارسال کند. کمک هزینه پیش فرض خالی است. نماینده باید پشتیبانی HTTP MCP را قبل از دریافت هر توصیفگر سرور در `session/new` تبلیغ کند. مدیر در هنگام راه اندازی کمک مالی را دریافت می کند و از همان مقادیر برای ایجاد جلسه استفاده می کند. راه اندازی Antigravity از `--process-per-session` برای چنین کمکی استفاده می کند.

فرزند همان سیستم عامل، ترمینال، محل و لیست مجوزهای گواهی را به عنوان راهاندازهای CLI به ارث میبرد. اسرار Server/provider از محیط والد کپی نمی شود. اعتبارنامه های مورد نیاز CLI انتخابی باید به صراحت ارسال شود یا از طریق احراز هویت محلی خود CLI ارائه شود. کودک همچنان مجوزهای سیستم فایل کاربر محلی را دارد و ممکن است پیکربندی خود را بخواند.

## چرخه زندگی بومی و محدودیت ها

1. باینری ثبت شده را ایجاد کنید، ACP را مقداردهی اولیه کنید و یک جلسه با ریشه در فهرست کاری انتخاب شده ایجاد کنید. مقداردهی ده ثانیه محدودیت دارد.
2. یک درخواست ارسال کنید و اعلانهای متنی را فقط برای آن جلسه جمعآوری کنید. `sendPromptResult` متن ضبط شده و دلیل گزارش شده در پاسخ سریع RPC بومی را برمی گرداند. `sendPrompt` متنی را برای هر یک از باطن باز می گرداند.
3. استفاده از یک ضرب الاجل سریع، از جمله هر مقدار اولیه ناتمام. پیش فرض 120 ثانیه است. درخواستهای همزمان در همان فرآیند رد میشوند.
4. در بازه زمانی بومی، `session/cancel` امتحان کنید و فرآیند را خاتمه دهید. یک پنجره 100 میلیثانیهای محدود به اعلانها اجازه میدهد قبل از خاتمه پاک شود.
5. وضعیت حمل و نقل را ببندید و هنگامی که مقداردهی اولیه ناموفق بود، اتصال بسته می شود، فرآیند خارج می شود یا تماس گیرنده آن را می کشد، جلسه را حذف کنید.

درخواست مجوز ابزار رد می شود. هیچ سیستم فایل یا قابلیت های مشتری ترمینال تبلیغ نمی شود. این محدودیتها خود باینری فرزند را جعبه سندباکس نمیکنند یا تنظیمات مجوز خود CLI را جایگزین نمیکنند.

هم متن اصلی و هم stdout/stderr قدیمی حداکثر 1 MiB کاراکتر را حفظ میکنند و جدیدترین خروجی را با اخطار کوتاه نگه میدارند. یک قاب سیم بومی فردی قبل از تجزیه SDK به 2 MiB بایت محدود می شود. بافرها در هر درخواست بازنشانی می شوند.

`kill(sessionId)` SIGTERM را ارسال می کند، سپس در صورتی که فرآیند خارج نشده باشد، پس از پنج ثانیه SIGKILL می کند. مهلت زمانی اعلانات قدیمی شنوندگان و تایمرها را آزاد می کند اما جلسه را برای درخواست دیگری در دسترس قرار می دهد. تماس گیرندگان پس از اتمام، مسئول `kill()` یا `killAll()` باقی می مانند.

## رویدادها و بازرسی

مدیر `stdout` و `stderr` و `exit` را منتشر می کند که هر کدام `sessionId` دارند. `sessionError` یک خطای حمل و نقل سالم را گزارش می کند. رویداد `error` سازگاری تنها زمانی منتشر میشود که یک مشترک داشته باشد، بنابراین یک باینری از دست رفته نمیتواند باعث خطای EventEmitter کنترل نشده شود.

پاسخ به تماس آپدیت ابزار اختیاری اعلانهای `tool_call` و `tool_call_update` را برای نوبت فعلی جلسه مبدا مشاهده میکند. هر بهروزرسانی، ابزار ID را فراخوانی میکند و ممکن است شامل دادههای نتیجه یا خطا باشد. کارگر فراخوانی ابزار را انجام می دهد و نتیجه آن را مستقیماً دریافت می کند. همه محموله های مشاهده شده را به عنوان داده های غیرقابل اعتماد در نظر بگیرید.

- `getSession(sessionId)` یک جلسه مدیریت شده یا `undefined` را برمی گرداند.
- `getActiveSessions()` جلسات توقف یا توقف را مستثنی می کند.
- `sendInput(sessionId, input)` فقط برای یک آداپتور قدیمی زنده در دسترس است. ACP بومی ورودی خام را برای محافظت از جریان JSON-RPC خود رد می کند.
- `killAll()` هر جلسه مدیریت شده توسط آن نمونه را خاتمه می دهد.

## مرزهای اعتبارسنجی

فیکسچرهای قطعی، دستدهی بومی، خروجی متنی، مجوزهای ردشده، لغو، پرامپتهای
همزمان، مقداردهی اولیه ناموفق، خروج فرایند، محدودیتهای خروجی و جداسازی اسرار
را پوشش میدهند. رگرسیونهای موجود مربوط به بافر/شنونده قدیمی نیز همچنان
پوشش داده میشوند. این آزمونها ورود زنده به Gemini یا استنتاج موفق
ارائهدهنده را نشان نمیدهند؛ این موارد به یک آزمون دودِ مجازشده جداگانه در
محیط هدف نیاز دارند.

## مستندات مرتبط

- [پروتکلهای عامل](./AGENT_PROTOCOLS_GUIDE.md)
- [قراردادهای راهاندازی CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [ابزارهای CLI](../reference/CLI-TOOLS.md)
- [سرور A2A](./A2A-SERVER.md)
- [عاملهای ابری](./CLOUD_AGENT.md)
