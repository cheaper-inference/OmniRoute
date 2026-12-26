# Remote Mode (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

`omniroute` CLI را روی لپتاپ خود اجرا کنید در حالی که خود OmniRoute در جای دیگری (یک VPS، یک سرور خانگی، یک دستگاه دیگر در Tailnet شما) اجرا میشود. شما یک بار با `omniroute connect` وارد می شوید، و از آن به بعد دستورات CLI سرور راه دور را هدف قرار می دهند — همان دستورات، همان خروجی، که فقط در مقابل کنترل از راه دور اجرا می شوند. تعداد کمی فقط میتوانند روی دستگاهی که روی آن کار میکنند عمل کنند: به [دستورهایی که روی دستگاه شما میمانند](#commands-that-stay-on-your-machine) مراجعه کنید.

ابزار دومی برای نصب وجود ندارد: حالت از راه دور `omniroute` CLI plus scoped است** به نشانه های دسترسی** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## نحوهٔ کار

```
لپتاپ شما                               OmniRoute راهدور (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLIِ omniroute     │  POST /api/cli/connect  (گذرواژه ← توکن)           │
│  زمینه: vps        │ ───────────────►  │ یک توکن دسترسی دارای دامنه میسازد │
│  baseUrl، توکن     │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ هر مسیر مدیریتی، بررسی دامنهٔ  │
│ پیکربندیها را بهصورت │ ◄───────────────  │ مجوز براساس دامنهٔ توکن       │
│ محلی مینویسد      │                   └───────────────────────────────┘
└────────────────────┘
```

- **زمینهها** هرکدام اطلاعات یک سرور را ذخیره میکنند (`~/.omniroute/config.json`، `chmod 600`).
  دستور `omniroute contexts use <name>` سرور فعال را تغییر میدهد؛ `default` محلی است.
- **توکنهای دسترسی** (`oma_live_…`) به فرمانهای مدیریتی مجوز میدهند. آنها
  با کلیدهای API استنتاج (`sk-…` که برای `/v1/chat/completions` استفاده میشوند) متفاوتاند.
- فقط هش SHA-256 توکن در سمت سرور ذخیره میشود. متن سادهٔ آن فقط
  **یکبار**، هنگام ایجاد، نمایش داده میشود.

---

## اتصال

### با رمز عبور مدیریت (بوت استرپ)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

جریان رمز عبور یک** مدیر** رمز به طور پیش فرض (شما رمز عبور را نگه می دارید، بنابراین از قبل کنترل کامل دارید). Downscope با `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

گزینه ها: `--port <p>` (زمانی که میزبان هیچ کدام ندارد)، `--name <ctx>` (نام زمینه)، `--scope read|write|admin`. یک URL کامل شرفیاب است: `omniroute connect https://omni.example.com`.

هنگامی که سرور احراز هویت دو مرحله ای داشبورد را فعال کرده باشد (تنظیمات → Security)، رمز عبور به تنهایی رد می شود: سپس CLI کد را از برنامه احراز هویت (یا یک کد بازیابی) می خواهد. برای استفاده غیرتعاملی، آن را با `--totp <code>` از جلو عبور دهید.

جریان رمز عبور از خط مشی ورود به سیستم داشبورد پیروی می کند. هنگامی که OIDC تنها مسیر ورود به سیستم است، یا ورود فقط با کلید عبور فعال است، `omniroute connect` با `403` به همان شیوه ورود رمز عبور داشبورد رد می شود. در حالت فقط کلید عبور همچنان از خود میزبان کار می کند. به جای آن از یک نشانه از پیش تولید شده استفاده کنید (بخش بعدی).

### با توکن از پیش تولید شده

یک توکن محدودهدار در داشبورد (یا با `omniroute tokens create`) ایجاد کنید و آن را بدون نیاز به رمز عبور — قرار دهید:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI آن را از طریق `GET /api/cli/whoami` تأیید می کند و آن را به عنوان زمینه فعال ذخیره می کند.

---

## محدوده ها

سه سطح سلسله مراتبی (`admin ⊃ write ⊃ read`):

| دامنه   | می تواند انجام دهد                                                               |
| ------- | -------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`        |
| `write` | خواندن**+** configure/apply — `setup-codex`, `config set`, combos                |
| `admin` | نوشتن**+** مدیریت — `tokens` CRUD، اضافه کردن ارائه دهندگان، خدمات، سیاست، oauth |

سرور محدوده مورد نیاز هر مسیر را از روش HTTP استنباط میکند (`GET` → خواندن، جهش → نوشتن) به اضافه یک لیست مجاز مدیریت برای سطوح حساس (`/api/cli/tokens`، جهش `/api/providers` ، `/api/oauth`، `/api/services`، ...). یک نشانه با دامنه ناکافی `403` با یک پیام واضح دریافت می کند.

> مسیرهایی که فرآیندها را ایجاد می کنند (`/api/services/*`، `/api/mcp/*`، ...) باقی می مانند** Loopback only** — یک توکن راه دور هرگز نمی تواند به آنها دسترسی پیدا کند، صرف نظر از دامنه.

---

## دستوراتی که روی دستگاه شما باقی می مانند

این دستورات روی پایگاه داده، فایلها یا فرآیندهای ماشینی که روی آن اجرا میشوند کار میکنند:

| فرمان                                                                                                                                                    | برای سرور راه دور، استفاده کنید                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` برای یک گره سازگار به آن می رسد) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                      |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                         |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                        |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                             |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | همان فرمان، در آن دستگاه                                                |

وقتی یک سرور راه دور را با `--context` یا `--base-url` نام میبرید، آنها متوقف میشوند، چیزی تغییر نمیدهند و دستوری را چاپ میکنند تا به جای آن استفاده شود. هنگامی که فقط از زمینه فعال یا از محیط می آید، `keys add`، `keys list`، `keys remove` و `providers rotate` نیز متوقف می شوند. بقیه روی دستگاه شما عمل می کنند و این را می گویند.

دستورات `keys add`، `keys list`، `keys remove`، `providers rotate` و `combo` تنها زمانی به پایگاه داده دستگاه شما تبدیل می شوند که هدف سرور خود دستگاه شما باشد و آن سرور خاموش باشد. سه دستور `keys` نیز زمانی این کار را انجام می دهند که سرور مسیر مورد نیاز خود را نداشته باشد. سرور خود دستگاه شما به معنای یک آدرس بازگشتی در `PORT` (پیشفرض `20128`)، `DASHBOARD_PORT` یا `API_PORT`. هر پورت Loopback دیگری ممکن است یک تونل به یک سرور راه دور باشد، بنابراین به عنوان یک به حساب می آید. تونل روی یکی از پورت های خود دستگاه شما قابل تشخیص نیست: قبل از اجرای این دستورات، آن را ببندید.

اگر پس از ذخیره یک زمینه، `PORT` تغییر دهید، زمینه `default` پورت قدیمی را حفظ می کند و به عنوان یک سرور راه دور نیز به حساب می آید. یک متن را با پورت جدید ذخیره کنید و به آن سوئیچ کنید:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## اتصال Antigravity در نصب راه دور

Antigravity از صفحهٔ رضایت firstparty/nativeapp گوگل استفاده میکند. گوگل کد
مجوز را تنها زمانی صادر میکند که **تغییرمسیر loopback**
(`http://127.0.0.1:<port>/callback`) **از مرورگری که ورود را تأیید میکند قابل دسترسی
باشد**. در نصب روی VPS راه دور، آن loopback روی سرور قرار دارد، نه روی دستگاه شما؛
بنابراین صفحهٔ رضایت **برای همیشه معلق میماند و هیچگاه کدی صادر نمیکند** — در
راهکار جایگزین معمولِ «جایگذاری URL مربوط به callback» چیزی برای جایگذاری وجود
ندارد. (این محدودیتی از سمت گوگل است: همین وضعیت تعلیق در هر پراکسیای که از
کلاینت دسکتاپ همراه Antigravity استفاده کند رخ میدهد، نه فقط OmniRoute.)

داشبورد پیش از آنکه در این وضعیت گیر کنید، آن را تشخیص میدهد: باز کردن
**Providers → Antigravity → Connect** از نشانیای غیر از localhost، اعلان عمومی
«کپی کردن URL مربوط به callback» را با دو راهکار زیر جایگزین میکند که در هر یک،
میزبان و پورت شما از قبل درج شدهاند. (نشانی LAN نیز مشمول این وضعیت است —
تا آنجا که به این callback مربوط میشود، `192.168.x.x` یک localhost محسوب
نمیشود.)

برای اتصال Antigravity به یک OmniRoute راه دور، دو روش پشتیبانیشده وجود دارد.

### گزینهٔ A — ابزار کمکی ورود محلی (پیشنهادشده)

OAuth را روی **رایانهٔ خودتان** اجرا کنید؛ جایی که `127.0.0.1` قابل دسترسی است.
ابزار کمکی مستقیماً با گوگل ارتباط برقرار میکند، بنابراین فرایند رضایت در جایی
تکمیل میشود که نسخهٔ داشبورد قادر به تکمیل آن نیست.

**اگر از قبل متصل هستید** (`omniroute connect <host>`)، لازم نیست چیزی را کپی
کنید — ابزار کمکی اطلاعات اعتبارسنجی را برای شما به همان نصب تحویل میدهد:

```bash
# روی دستگاه محلی شما (به Node.js و یک مرورگر نیاز دارد):
omniroute connect 192.168.0.15        # یکبار — یک توکن زمینه با سطح دسترسی مدیر صادر میکند
npx omniroute login antigravity
#   ↳ صفحهٔ رضایت گوگل را باز میکند، callback را روی یک پورت loopback محلی دریافت میکند،
#     آن را مبادله میکند و اطلاعات اعتبارسنجی را با POST به زمینهٔ فعال میفرستد:
#
#   Antigravity روی http://192.168.0.15:20128 متصل شد (اتصال abc123).
#   چیزی برای جایگذاری وجود ندارد — میتوانید این ترمینال را ببندید.
```

هرگاه زمینهٔ فعال به دستگاه دیگری اشاره کند، ارسال بهطور خودکار انجام میشود.
با `--push` / `--no-push` میتوانید در هر جهت آن را اجبار کنید، یا با
`--context <name>` یک زمینهٔ مشخص را هدف بگیرید.

**اگر دستگاه شما نمیتواند به VPS دسترسی پیدا کند** (بهدلیل فایروال، نبود SSH یا
رایانهٔ کاملاً ایزوله)، ابزار کمکی همچنان کار میکند — تنها چیزی که واقعاً به آن
_نیاز_ دارد گوگل است. از `--no-push` استفاده کنید، یا صرفاً اجازه دهید ارسال شکست
بخورد: در این حالت، بهجای دور انداختن مجوزی که از قبل تکمیل کردهاید، به نمایش
blob بازمیگردد.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

سپس در داشبورد **راه دور**، به **Providers → Antigravity → Connect** بروید و
blob با قالب `omniroute-cred-v1.…` را در فیلد **Step 2** جایگذاری کنید (این فیلد
URL مربوط به callback یا blob اطلاعات اعتبارسنجی را میپذیرد). OmniRoute آن را
رمزگشایی میکند، فرایند راهاندازی Cloud Code را در سمت سرور اجرا میکند و اتصال
را بهصورت پایدار ذخیره میکند.

> این blob حاوی یک refresh token است — با آن مانند گذرواژه رفتار کنید. در روش
> ارسال، این داده یکبار از طریق اتصال احراز هویتشدهٔ زمینهٔ شما فرستاده میشود؛
> در روش جایگذاری نیز از طریق اتصال داشبورد شما ارسال میشود. در هر دو حالت،
> داده در محل ذخیرهسازی بهصورت رمزگذاریشده نگهداری میشود و ارسال موفقیتآمیز
> هرگز آن را در ترمینال شما نمایش نمیدهد.

فلگها: `--no-browser` (نمایش URL بهجای باز کردن خودکار)، `--port <n>`
(ثابت کردن پورت loopback)، `--timeout <ms>`، `--push` / `--no-push` (نادیده گرفتن
رفتار تحویل خودکار)، `--context <name>` (هدف گرفتن یک زمینهٔ مشخص).

### گزینهٔ B — تونل local-forward از طریق SSH

اگر به VPS دسترسی SSH دارید، پورت داشبورد را forward کنید تا callback مربوط به
loopback از طریق تونل دوباره به سرور برسد:

```bash
# روی دستگاه محلی شما:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# سپس http://localhost:20128 را در مرورگر محلی خود باز کنید و Antigravity را
# بهطور معمول متصل کنید — تغییرمسیر 127.0.0.1:20128/callback اکنون از طریق SSH به VPS میرسد.
```

از آنجا که از طریق `localhost:20128` به داشبورد دسترسی پیدا میکنید، فرایند رضایت
گوگل تکمیل میشود و callback از طریق همان تونل به سرور تحویل داده میشود — نیازی
به blob نیست. تونل را تا زمانی که اتصال بهصورت فعال نمایش داده شود باز نگه دارید.

برخلاف ارائهدهندگان با loopback ثابت که در ادامه آمدهاند، در اینجا **یک forward
کافی است**: callback مربوط به Antigravity از خود پورت داشبورد عبور میکند،
بنابراین پورت جداگانهٔ دیگری مختص ارائهدهنده برای تونل کردن وجود ندارد.

> یک راهکار جایگزین کاملاً headless (بدون ابزار کمکی و بدون تونل) این است که
> اطلاعات اعتبارسنجی Google OAuth **خودتان** را بههمراه یک URL پایهٔ عمومی
> پیکربندی کنید؛ متغیرهای محیطی OAuth ارائهدهنده را ببینید. دو گزینهٔ بالا به
> هیچ تنظیم اضافی در گوگل نیاز ندارند.

---

## اتصال Codex / Grok در نصب از راه دور (ارائه دهندگان حلقه بک ثابت)

Codex و xAI (`xai-oauth`) و Grok CLI (`grok-cli`) ثبت الف** ثابت** حلقه بک `redirect_uri` با برنامه OAuth بالادست خود. OmniRoute نمیتواند آن را تغییر دهد — ارائهدهنده همیشه مرورگر را به همان آدرس رمزگذاری شده برمیگرداند:

| ارائه دهنده | پاسخ تماس ثابت ارائهدهنده به آن هدایت میشود |
| ----------- | ------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`       |
| `xai-oauth` | `http://127.0.0.1:56121/callback`           |
| `grok-cli`  | `http://127.0.0.1:56122/callback`           |

`localhost` وجود دارد یعنی** دستگاهی که مرورگر را اجرا می کند** ، در حالی که سرور OmniRoutePKCE به آن گوش می دهد** سرور** حلقه بک. داشبورد را در یک آدرس LAN مانند `http://192.168.0.15:20128` باز کنید و این دو هرگز به هم نمیرسند: کد مجوز به `localhost:1455` لپتاپ شما تحویل داده میشود، جایی که هیچ چیزی به شما گوش نمیدهد، و ارائهدهنده ورود به سیستم را بدون بروز خطا انجام نمیدهد.

داشبورد قبل از باز کردن پنجره بازشو این را تشخیص میدهد و به جای اینکه اجازه دهد ورود بیصدا (#8046) از کار بیفتد، فرمان تونل را نشان میدهد.

### رفع — به جلو** هر دو** پورت ها

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

دو فوروارد مورد نیاز است و فقط یک فوروارد هنوز ناموفق است:

- **`20128`** (درگاه داشبورد) مبدأ را true-localhost میکند، این چیزی است که باعث میشود OmniRoute سرور پاسخگوی تماس PKCE را به طور کامل راهاندازی کند — یک مبدا LAN هرگز به آن شاخه نمیرسد.
- **`1455`** (درگاه تماس ثابت ارائه دهنده) جایی است که مرورگر به آن بازگردانده می شود. باید به Loopback سرور تونل بزند.

هنگام اتصال xAI یا Grok CLI `1455` را با `56121`/`56122` و `20128` را با پورت داشبورد واقعی خود تعویض کنید. تونل را باز نگه دارید تا زمانی که اتصال فعال نشان داده شود.

> **دسترسی SSH ندارید؟** Codex و Grok CLI نیز یک توکن چسبانده شده — the را می پذیرند** کلید API را بچسبانید** /** auth.json را وارد کنید** برگه در گفتگوی اتصال. آن مسیر هیچ تماس برگشتی ندارد، بنابراین از هر مبدایی کار می کند. Codex علاوه بر این، یک نشانه دسترسی خالی یا یک لکه جلسه `~/.codex/auth.json` را می پذیرد. یک نشانه دسترسی شخصی غیرشفاف Codex (`at-...`) وارد میشود** نشانه دسترسی** برگه حساب قبل از ذخیره توکن بررسی می شود. طول عمر توکن محدود است و باید چرخانده شود، حتی زمانی که صادرکننده پیشنهاد انقضا ندارد. حذف اتصال محلی، توکن بالادستی را باطل نمی کند. لغو آن در https://chatgpt.com/admin/access-tokens. این سازگاری با یک اعتبار رسمی برای استقرار خصوصی قابل اعتماد است، نه یک تأیید. صفحه نشانه دسترسی اختصاصی در حال حاضر فضاهای کاری Business و Enterprise را توصیف می کند. اسناد احراز هویت عمومی Codex هنوز Enterprise را توصیف می کنند.

---

## مدیریت توکن‌ها

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ مقدار سری را یک بار چاپ می‌کند — همین حالا کپی‌اش کنید
omniroute tokens list                 # ماسک‌شده: شناسه، نام، محدوده، پیشوند، وضعیت، انقضا
omniroute tokens revoke <id|prefix>   # فوراً ابطال می‌کند
omniroute tokens scopes               # توضیح سه محدوده
```

دستورات `tokens` به یک اعتبارنامه‌ی **admin** نیاز دارند. همچنین می‌توانید توکن‌ها را در داشبورد زیر **تنظیمات → توکن‌های دسترسی** مدیریت کنید (ساختن، ابطال، کپی یک‌باره).

یک توکن هرگز نمی‌تواند با امتیازی بیشتر از امتیاز سازنده‌اش ساخته شود. یک توکن `admin` تنها توسط اپراتور قابل ساختن است — نشست داشبورد، CLI محلی روی خود سرور، یا `omniroute connect` با رمز عبور. اعتبارنامه‌های ماشینی (یک توکن دسترسی `admin`، یا یک کلید API با محدوده‌ی `manage`/`admin`) فقط می‌توانند توکن‌های `write` و `read` بسازند؛ درخواست `--scope admin` از آن‌ها `403` برمی‌گرداند. غیرفعال کردن ورود، ساختن توکن را باز نمی‌کند: یک توکن دسترسی با هر محدوده‌ای اعتباری است که مسیرهای همیشه‌احراز‌شده می‌پذیرند، بنابراین یک فراخوانی ناشناس در هر محدوده `401` دریافت می‌کند.

---

## پیکربندی یک CLI برنامه‌نویسی از کاتالوگ راه‌دور

`omniroute configure` کاتالوگ زندهٔ مدل‌های **سرور فعال** را می‌خواند و یک پیکربندی روی **دستگاه شما** می‌نویسد.

```bash
omniroute configure codex
#   ارائه‌دهندگان: glm, kmc, ollamacloud, opencode-go, …
#   ارائه‌دهنده: glm
#   شناسه‌ی مدل: glm/glm-5.2
#   ✔ نوشته شد ~/.codex/glm52.config.toml
#   استفاده: codex --profile glm52

# غیرتعاملی
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# یک مدل پرکاربرد را در بالای انتخابگر تعاملی نگه می‌دارد
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

انتخابگر فقط شناسه‌های مدل را (هرگز URL یا اعتبارنامه) در فایل محلی `model-preferences.json` نگه می‌دارد که به زمینه و هدف CLI محدود است. موارد مورد علاقه پیش از انتخاب‌های اخیر نمایش داده می‌شوند؛ از `--unfavorite` برای حذف یک مدل انتخاب‌شده از فهرست آن زمینه/هدف استفاده کنید.

پروفایل نوشته‌شده، کلید استنتاج را با متغیر محیطی (`OMNIROUTE_API_KEY`) ارجاع می‌دهد — رمز هرگز روی دیسک نوشته نمی‌شود. برای راه‌اندازی یک‌باره‌ی پایه‌ی Codex (بلوک `[model_providers.omniroute]`)، به [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md) مراجعه کنید.

### اجرای یک CLI روی راه‌دور (بدون نوشتن پیکربندی)

`omniroute run <target>` نیز زمینه‌ی فعال را رعایت می‌کند: URL پایه‌ی راه‌دور و اعتبارنامه‌ی زمینه فقط به فرایند ایجادشده تزریق می‌شوند.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → راه‌دور
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# پیش‌نمایش دقیق آنچه اجرا می‌شود (فقط نام کلیدهای env، هرگز مقادیر):
omniroute run codex --dry-run --json
```

اهداف: `claude`، `codex`، `aider`، `goose`، `opencode`، `qwen`، `gemini` (منبع واحد: `bin/cli/cli-manifest.mjs`). Qwen و Gemini با یک خانه‌ی موقت و ایزوله اجرا می‌شوند که هنگام خروج حذف می‌شود، بنابراین اجرا هرگز به پیکربندی ابزار شخصی شما دست نمی‌زند یا به آن نشت نمی‌کند.

### دستورهای راه‌اندازی هر CLI

هر CLI پشتیبانی‌شده یک دستور راه‌اندازی آگاه از راه‌دور دارد (همه‌ی آن‌ها زمینه‌ی فعال را رعایت می‌کنند، یا `--remote <url> --api-key <key>`):

| CLI         | دستور                      | آنچه می‌نویسد                                                                                                                                                                             |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | پروفایل‌های `~/.codex/<name>.config.toml` (برای هر مدل)                                                                                                                                   |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (برای هر مدل)                                                                                                                                   |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — ارائه‌دهنده‌ی سازگار با OpenAI به نام `omniroute` با هر مدل کاتالوگ (اجرا با `opencode -m omniroute/<model>`)                                        |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (حالت CLI) + چاپ تنظیمات افزونه‌ی VS Code برای چسباندن (سازگار با OpenAI، Base URL **بدون** `/v1`)                                             |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + تنظیمات VS Code با `kilocode.*` — سازگار با OpenAI، Base URL **با** `/v1`                                                                         |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI با `cn`) — `provider: openai`، `apiBase` **با** `/v1`، کلید از طریق `${{ secrets.OMNIROUTE_API_KEY }}`                                 |
| Cursor      | `omniroute setup-cursor`   | مراحل درون‌برنامه‌ای را چاپ می‌کند (Settings → Models → Override OpenAI Base URL **با** `/v1` + کلید + مدل). پیکربندی Cursor یک SQLite مبهم است — فقط پنل چت                              |
| Roo Code    | `omniroute setup-roo`      | یک JSON وارد‌سازی Roo (`~/.omniroute/roo-settings.json`) می‌نویسد + `roo-cline.autoImportSettingsPath` را تنظیم می‌کند + مراحل UI را چاپ می‌کند (سازگار با OpenAI، Base URL **با** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — ارائه‌دهنده‌ی `openai-compat`، `base_url` **با** `/v1`، کلید از طریق `$OMNIROUTE_API_KEY`                                                                  |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`، `api_url` **با** `/v1`، کلید توسط Zed از `$OMNIROUTE_API_KEY` خوانده می‌شود (هرگز نوشته نمی‌شود)           |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **بدون** `/v1` + `GOOSE_MODEL`) + دستورالعمل env                                                                   |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **بدون** `/v1` + `model: openai/<id>`) + دستورالعمل env (`aider --message --yes`)                                                                  |
| Qwen Code   | `omniroute setup-qwen`     | ورودی V4 `modelProviders.openai` در `~/.qwen/settings.json` + `OMNIROUTE_API_KEY` در `~/.qwen/.env`                                                                                       |

```bash
# OpenCode (ارائه‌دهنده‌ی سازگار با OpenAI، همه‌ی مدل‌های کاتالوگ، VPS راه‌دور)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # فقط مدل‌های مطابق را نگه می‌دارد
opencode -m omniroute/glm/glm-5.2 "..."          # ابتدا OMNIROUTE_API_KEY را export کنید
```

> OpenCode همچنین یک یکپارچگی **افزونه** غنی‌تر دارد: `omniroute setup opencode`
> (اکنون با `--remote` نسبت به راه‌دور آگاه است) افزونه‌ی `@omniroute/opencode-plugin` را نصب می‌کند.
> `setup-opencode` جایگزین سبک و سازگار با OpenAI است. کلید API
> با `{env:OMNIROUTE_API_KEY}` ارجاع داده می‌شود — هرگز روی دیسک نوشته نمی‌شود.
>
> در OpenCode v2 به‌جای آن از `@omniroute/opencode-plugin-v2` استفاده کنید: همان کاتالوگ،
> با قرارداد بارگذاری متفاوت. وقتی یکپارچگی متصل باشد، کلید را از فروشگاه اعتبارنامه‌ی خود OpenCode می‌خواند، بنابراین یک gateway راه‌دور به کلیدی در `opencode.json` نیاز ندارد.

---

## مدیریت زمینه ها (تغییر بین سرورها)

الف** زمینه** یک سرور ذخیره شده است (حوزه + اعتبار baseUrl + ). `omniroute connect` یکی را ایجاد می کند و آن را فعال می کند. از آن به بعد دستورات آن را هدف قرار می دهند. مدیریت و جابجایی بین آنها با `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**سرورها را تغییر دهید** دستورات — از متن فعال پیروی می کنند، به جز [آنهایی که در دستگاه شما باقی می مانند](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**یک زمینه را به صورت دستی اضافه کنید** (به جای `connect`)، بازرسی یا تغییر نام دهید:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**یک زمینه را حذف کنید** — درخواست تأیید می کند. برای رد شدن از آن، `--yes` ارسال کنید (برای اسکریپت ها / پوسته های غیر تعاملی لازم است، که در غیر این صورت با خیال راحت از بین می روند):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) قابل حذف نیست. حذف زمینه فعال به `default` برمی گردد. نکته: حذف یک زمینه فقط حذف می شود** محلی** اعتبار ذخیره شده — رمز روی سرور را با `omniroute tokens revoke <id>` لغو می کند تا در واقع دسترسی را از بین ببرد.

**صادرات / واردات** زمینه ها (مثلاً برای جابجایی آنها بین ماشین ها). صادرات به طور پیشفرض اعتبارنامهها را حذف میکند، از جمله اعتبارنامههای ذخیره شده توسط فایل بازگشتی. هنگامی که به یک نسخه پشتیبان دارای اعتبار قابل حمل نیاز است، `--include-secrets` به صراحت استفاده کنید:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` ارجاعات زنجیره کلید را قبل از صادرات حل می کند و اگر اعتبار ارجاع شده قابل خواندن نباشد با شکست مواجه می شود. `--no-secrets` همیشه اولویت دارد. فایل های صادراتی به صورت اتمی با حالت `0600` نوشته می شوند. صادرات صریح حاوی راز را به عنوان یک ماده مخفی در نظر بگیرید. در سیستمهای هدلس بدون جاکلیدی OS قابل استفاده، CLI با حالت `0600` به `config.json` برمیگردد و یک هشدار یکباره چاپ میکند. یک صادرات پیش فرض در این حالت ویرایش شده باقی می ماند.

---

## بررسی سریع سرتاسری

چرخهای قابل کپی و جایگذاری برای بررسی یک راهاندازی راهدور از ابتدا — اتصال، ایجاد یک
token با scope مشخص، هدایت یک دستور، بازگشت و پاکسازی. مقدار
`192.168.0.15` را با میزبان/IP سرور خود جایگزین کنید (Tailscale، شبکهٔ LAN یا یک URL عمومی
`https://…`).

```bash
# ۱. اتصال (گذرواژه ← token مدیر، ذخیرهشده بهعنوان context که فعال میشود)
omniroute connect 192.168.0.15                 # یا: --key oma_live_xxxx  (بدون گذرواژه)
omniroute contexts current                     # سرور راهدور + scope را نمایش میدهد

# ۲. استفاده از آن — اکنون دستورهای مدیریتی روی سرور راهدور اجرا میشوند
omniroute tokens create --name laptop --scope read   # ایجاد یک token با scope محدودتر
omniroute tokens list                                 # فهرست پوشاندهشده، از سرور راهدور

# ۳. جابهجایی رفتوبرگشتی
omniroute contexts use default                 # ← محلی
omniroute contexts use 192-168-0-15            # ← دوباره راهدور (نام از `contexts list`)

# ۴. پاکسازی. توجه: `contexts remove` فقط اعتبارنامهٔ محلی را حذف میکند —
#    این دستور token روی سرور را باطل نمیکند. اگر میخواهید واقعاً دسترسی را قطع کنید،
#    ابتدا آن را در سمت سرور باطل کنید.
omniroute tokens revoke <id|prefix>            # دسترسی روی سرور را قطع میکند
omniroute contexts remove 192-168-0-15 --yes   # حذف context محلی (حتی اگر فعال باشد ← بازگشت به default)، بدون درخواست تأیید
```

> گزینهٔ `--yes` دستور `contexts remove` را غیرتعاملی میکند (در اسکریپتها/CI الزامی است؛ بدون
> آن، پوستهٔ غیرتعاملی بهجای معطل ماندن، درخواست را با حفظ ایمنی رد میکند). با حذف context
> **فعال**، سیستم بهطور خودکار به `default` بازمیگردد.

---

## نکات امنیتی

- متن سادهٔ توکن فقط یکبار نمایش داده میشود؛ تنها هش SHA-256 آن ذخیره میشود (مانند کلیدهای API).
- `omniroute connect` از همان سازوکار قفلکردن در برابر حملات جستوجوی فراگیرِ ورود و ثبت رویدادهای ممیزی استفاده میکند.
- برای انتقال، HTTPS یا یک Tailnet را ترجیح دهید؛ یک میزبانِ بدون پروتکل، برای سهولت استفاده در LAN/Tailscale بهطور پیشفرض از `http://` استفاده میکند — برای TLS یک URL کامل با قالب `https://…` وارد کنید.
- فایل ترجیحیِ زمینهٔ محلی `~/.omniroute/config.json` (`chmod 600`) است که فقط یک `credentialRef` دارد؛ خود توکن در زنجیرهکلید سیستمعامل (`keytar`) ذخیره میشود و هرگز در گزارشها چاپ نمیشود. نصبهای بدون رابط کاربری که زنجیرهکلید بومیِ فعال ندارند، بهطور صریح از همان فایل با مجوز `0600` بهعنوان راهکار جایگزین استفاده میکنند و یکبار هشدار میدهند. پس از نصب یک بکاند زنجیرهکلید، از `omniroute contexts migrate --yes` استفاده کنید.

---

## نقاط پایانی API (مرجع)

| روش    | مسیر                  | احراز هویت                     | محدوده                          |
| ------ | --------------------- | ------------------------------ | ------------------------------- |
| POST   | `/api/cli/connect`    | گذرواژه؛ در صورت فعال بودن 2FA | — (عمومی، محافظتشده با گذرواژه) |
| GET    | `/api/cli/whoami`     | توکن دسترسی                    | خواندن                          |
| GET    | `/api/cli/tokens`     | توکن دسترسی                    | مدیر                            |
| POST   | `/api/cli/tokens`     | توکن دسترسی                    | مدیر                            |
| DELETE | `/api/cli/tokens/:id` | توکن دسترسی                    | مدیر                            |

برای مشاهده طرحوارههای کامل، [openapi.yaml](../openapi.yaml) را ببینید.
