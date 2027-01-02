# Tunnels Guide (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **منبع حقیقت:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`، `src/app/api/tunnels/`

OmniRoute می تواند سرور محلی خود (`http://localhost:20128`) را از طریق سه پشتیبان تونل در معرض اینترنت عمومی قرار دهد. این برای:

- تماسهای OAuth از ارائهدهندگان ابری (Antigravity، Gemini، Cursor) که نیاز به تغییر مسیر URL در دسترس عموم دارند.
- به اشتراک گذاری نمونه محلی خود با هم تیمی ها بدون استقرار VM.
- تست موبایل، از راه دور یا بین شبکه ای.

هر سه پشتیبان در پردازش — OmniRoute starts/stops زیرین باینری یا SDK از داشبورد یا REST API مدیریت میشوند. هیچ پروکسی معکوس یا تنظیم سیستم مورد نیاز نیست.

## مروری بر بکاندها

| بکاند                       | ماندگاری                                                         | هزینه                    | راهاندازی                                                 |
| --------------------------- | ---------------------------------------------------------------- | ------------------------ | --------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | موقت (URL در هر بار راهاندازی مجدد تغییر میکند)                  | رایگان                   | بدون نیاز به تنظیمات — `cloudflared` خودکار نصب میشود     |
| **ngrok**                   | تا زمانی که طرح پولی یا دامنه ثابت پیکربندی شده باشد، پایدار است | سطح رایگان + پولی        | نیازمند حساب ngrok و authtoken است                        |
| **Tailscale Funnel**        | برای هر گره درون tailnet شما پایدار است                          | رایگان برای استفاده شخصی | نیازمند نصب و ورود به Tailscale و ACL مربوط به Funnel است |

پیادهسازیها در `src/lib/cloudflaredTunnel.ts`، `src/lib/ngrokTunnel.ts` و `src/lib/tailscaleTunnel.ts` قرار دارند. هر سه، یک شیء `status` با ساختار مشترک و فیلدهای `phase`، `running`، `publicUrl`، `apiUrl`، `targetUrl` و `lastError` برمیگردانند تا داشبورد بتواند آنها را بهشکلی یکسان نمایش دهد.

## 1. تونل Cloudflare ‏(Quick Tunnel + Named Tunnel)

فایل `src/lib/cloudflaredTunnel.ts`،‏ `cloudflared` را بهعنوان یک فرایند فرزند اجرا میکند. این پیادهسازی از دو حالت پشتیبانی میکند که بر اساس ارائهشدن یا نشدن پیکربندی تونل نامگذاریشده انتخاب میشوند:

- **تونل سریع (پیشفرض).** دستور `cloudflared tunnel --url
http://localhost:<apiPort>` را اجرا میکند و URL تخصیصیافته `*.trycloudflare.com` را از stdout استخراج میکند. URLها موقت هستند و در هر بار راهاندازی مجدد تغییر میکنند.
- **تونل نامگذاریشده (اختیاری).** هنگامی که `CLOUDFLARED_CONFIG` به یک فایل `config.yml` مربوط به cloudflared که بهصورت محلی مدیریت میشود اشاره کند، OmniRoute دستور `cloudflared tunnel --no-autoupdate
--config <path> run` را اجرا میکند و یک **نام میزبان پایدار و نامگذاریشده** در اختیار شما قرار میدهد. این پیکربندی UUID تونل، `credentials-file` و مسیریابی `ingress` را تأمین میکند؛ بنابراین هیچ `--url`ای ارسال نمیشود و به توکن داشبورد Zero Trust نیازی نیست. دستور `run` اعتبارنامهها را از مسیر مطلق `credentials-file` در پیکربندی میخواند — به `cert.pem` نیازی نیست (این فایل فقط برای مدیریت چرخه عمر تونل استفاده میشود).

رفتارهای کلیدی:

- **نصب خودکار.** در نخستین استفاده، OmniRoute آخرین باینری `cloudflared` را از انتشارهای رسمی GitHub دانلود میکند (نسخه مدیریتشده در `DATA_DIR/cloudflared/` نصب میشود). پیش از اجرا، SHA256 دارایی دانلودشده با مانیفست انتشار تطبیق داده میشود.
- **نظارت بر فرایند.** PID مربوط به cloudflared و URL حلشده در `quick-tunnel-state.json` ذخیره میشوند تا داشبورد بتواند وضعیت را پس از بارگذاری مجدد بازیابی کند.

### راهاندازی تونل نامگذاریشده (نام میزبان پایدار)

1. با استفاده از CLI مربوط به cloudflared، یک تونل با مدیریت محلی ایجاد کنید (فقط یکبار):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. یک فایل `~/.cloudflared/config.yml` بنویسید که نام میزبان شما را به پورت API محلی OmniRoute (بهطور پیشفرض 20128) هدایت کند:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute را به فایل پیکربندی هدایت کنید و تونل را (دوباره) راهاندازی کنید:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # اختیاری — نام میزبانی را که OmniRoute گزارش میکند بازنویسی میکند؛ در غیر این صورت از
   # نخستین قانون ingress در پیکربندی خوانده میشود:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   تونل را به همان روش تونل سریع فعال کنید (از طریق REST / داشبورد / CLI در ادامه). تونل نامگذاریشده هیچ URL عمومیای برای استخراج منتشر نمیکند؛ بنابراین آمادهبودن آن از روی اتصال ثبتشده cloudflared به edge تشخیص داده میشود و `publicUrl`/`apiUrl` بر اساس `CLOUDFLARED_HOSTNAME` (یا نخستین نام میزبان ingress در پیکربندی) گزارش میشوند.

### فعالسازی / غیرفعالسازی از طریق REST

این endpoint از بدنه `{action: "enable" | "disable"}` استفاده میکند، نه مسیرهای جداگانه `start`/`stop`. احراز هویت مدیریتی (نشست مدیر یا کلید API مدیر) الزامی است.

```bash
# فعالسازی
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# وضعیت
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# غیرفعالسازی
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

یا از طریق داشبورد: **Settings → Tunnels → Cloudflare**.

### متغیرهای محیطی اختیاری

| متغیر                                                | کاربرد                                                                                                                                                                                       |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | مسیر فایل اجرایی را بازنویسی میکند. اگر تنظیم شده و معتبر باشد، OmniRoute بهجای دانلود از آن استفاده میکند.                                                                                  |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | پروتکل انتقال (پیشفرض `http2`؛ همچنین `quic` و `auto`).                                                                                                                                      |
| `CLOUDFLARED_CONFIG`                                 | مسیر فایل `config.yml` متعلق به cloudflared که بهصورت محلی مدیریت میشود. در صورت تنظیم، OmniRoute بهجای تونل سریع، یک تونل **نامگذاریشده/پایدار** (`tunnel --config <path> run`) اجرا میکند. |
| `CLOUDFLARED_HOSTNAME`                               | نام میزبان عمومی گزارششدهٔ تونل نامگذاریشده را بازنویسی میکند (برای مثال، `ai.example.com`). اگر تنظیم نشده باشد، از اولین نام میزبان `ingress` در پیکربندی خوانده میشود.                     |

## 2. ngrok

`src/lib/ngrokTunnel.ts` از**`@ngrok/ngrok` SDK** (در حال پردازش، بدون فرآیند فرعی CLI ). ماژول بومی در اولین شروع به صورت تنبل وارد می شود، بنابراین پلتفرم های بدون باینری های از پیش ساخته شده، برنامه را در هنگام بوت خراب نمی کنند.

### پیش نیازها

1. در <https://ngrok.com> ثبت نام کنید.
2. خودکار خود را از داشبورد ngrok کپی کنید.
3. آن را از طریق:
   - `.env`: `NGROK_AUTHTOKEN=<token>`، یا
   - داشبورد:** تنظیمات → Tunnels → ngrok** ، یا
   - بدنه REST (یک شات): `{"action":"enable","authToken":"<token>"}`، فقط از این دستگاه یا شبکه محلی آن پذیرفته میشود (لوپ بک یا LAN خصوصی، هرگز از طریق یک پراکسی معکوس). داشبورد از راه دور تونل را با `NGROK_AUTHTOKEN` سرور فعال می کند.

اگر هیچکدام پیکربندی نشده باشد، وضعیت `phase: "needs_auth"` را برمیگرداند.

### از طریق REST فعال/غیرفعال شود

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

پاسخ شامل `publicUrl` اختصاص داده شده است (مثلا `https://abcd-1234.ngrok-free.app`). دامنهها، مناطق و قوانین خطمشی سفارشی باید در داشبورد ngrok پیکربندی شوند. — OmniRoute فقط URL هدف محلی را به SDK ارسال میکند.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` سیستم `tailscale` CLI را هماهنگ می کند تا پورت API محلی را از طریق نمایش دهد** قیف** ( خروج عمومی-اینترنتی Tailscale برای خدمت). از چرخه عمر کامل پشتیبانی می کند: نصب، ورود به سیستم، شروع دیمون، فعال کردن، غیرفعال کردن.

پیاده سازی `tailscale funnel --bg <port>` (حالت پس زمینه) را فراخوانی می کند. URL عمومی دارای شکل `https://<machine>.<tailnet>.ts.net/` است.

### پیش نیازها

1. Tailscale را نصب کنید (یا اجازه دهید OmniRoute این کار را انجام دهد — نقطه پایان `install` را در زیر ببینید).
2. وارد شوید (`tailscale login` یا از طریق OmniRoute's `login` endpoint).
3. Funnel را برای tailnet خود در کنسول مدیریت Tailscale فعال کنید:
   <https://login.tailscale.com/admin/settings/features>.

در Linux و macOS دیمون (`tailscaled`) برای کنترل به `sudo` نیاز دارد. نقاط انتهایی POST یک فیلد `sudoPassword` اختیاری را میپذیرند که برای مدت زمان تماس به حافظه پنهان رمز MITM OmniRoute(`getCachedPassword` / `setCachedPassword`) ارسال میشود. Windows از سرویس نصب پیش فرض در `C:\Program Files\Tailscale\tailscale.exe` استفاده می کند.

### چه چیزی را Enable و Stop تغییر می دهد

OmniRoute یک ورودی را در Tailscale مدیریت می کند: `/` در پورت 443 که به پورت API خودش اشاره می کند.

**فعال کردن** آن ورودی را باز می کند. هنگامی که پورت 443 قبلاً توسط ورودی Tailscale دیگری استفاده می شود، یا زمانی که ورودی های فعلی قابل خواندن نیستند، `409` را با دلیل پاسخ می دهد و چیزی را تغییر نمی دهد.

**توقف کنید** آن ورودی را می بندد، سپس ورودی ها را دوباره می خواند تا آن را تأیید کند. اگر تأیید نشد، به `500` پاسخ میدهد، تونل بهعنوان فعال باقی میماند و میتوانید وضعیت را با `tailscale funnel status` بررسی کنید. پاسخ دو قسمت دیگر دارد:

| میدان    | ارزش             | معنی                                                                             |
| -------- | ---------------- | -------------------------------------------------------------------------------- |
| `funnel` | `closed`         | قیف بسته است                                                                     |
| `funnel` | `closed_port`    | Funnel بسته است و Funnel اکنون برای کل پورت 443 خاموش است                        |
| `funnel` | `open_elsewhere` | ورودی OmniRoute بسته است، اما یکی دیگر پورت 443 را باز نگه می دارد               |
| `daemon` | `stopped`        | OmniRoute `tailscaled` شروع کرده بود و تمام شد                                   |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` شروع نکرد، بنابراین به کار خود ادامه می دهد               |
| `daemon` | `needs_password` | OmniRoute `tailscaled` شروع کرد، اما برای متوقف کردن آن `sudoPassword` نیاز دارد |
| `daemon` | `unverified`     | یقینی نیست که OmniRoute شروع به `tailscaled` باشد یا پایان یافته باشد            |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` شروع کرد، اما چیز دیگری از طریق آن ارائه می شود           |

در Windows، Tailscale یک سرویس کل دستگاه است و OmniRoute هرگز آن را متوقف نمی کند.

### نقاط پایانی REST

Tailscale سطح غنی تری نسبت به سایر باطن ها دارد زیرا نصب، ورود، دیمون و تونل دغدغه های جداگانه ای هستند.

| نقطه پایانی                           | روش    | هدف                                                                 |
| ------------------------------------- | ------ | ------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | وضعیت تونل انبوه (`phase`، `tunnelUrl`، `apiUrl`، و غیره)           |
| `/api/tunnels/tailscale/check`        | `GET`  | بررسی سطح پایین: نصب شده است؟ وارد شده اید؟ شیطان در حال اجرا؟      |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (رویدادهای پیشرفت با جریان SSE) — Linux/macOS را نصب کنید |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `tailscaled` در Linux/macOS شروع کنید                               |
| `/api/tunnels/tailscale/login`        | `POST` | شروع جریان ورود؛ `authUrl` را برای باز کردن در مرورگر برمیگرداند    |
| `/api/tunnels/tailscale/enable`       | `POST` | Funnel را برای پورت API شروع کنید                                   |
| `/api/tunnels/tailscale/disable`      | `POST` | قیف را متوقف کنید                                                   |

همه نقاط پایانی Tailscale نیاز به تأیید اعتبار مدیریت دارند (به `routeUtils.ts :: requireTailscaleAuth` مراجعه کنید).

مثال فعال کردن:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

اگر Funnel در کنسول مدیریت فعال نباشد، پاسخ شامل `funnelNotEnabled: true` به علاوه `enableUrl` برای باز کردن در مرورگر است.

### env vars اختیاری

| متغیر           | هدف                                 |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | مسیر دودویی `tailscale` را لغو کنید |

## خلاصه نقطه پایانی

| نقطه پایانی                           | روش    | بدن                                 | احراز هویت |
| ------------------------------------- | ------ | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | مدیریت     |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | مدیریت     |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | مدیریت     |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | مدیریت     |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | مدیریت     |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | مدیریت     |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | مدیریت     |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | مدیریت     |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | مدیریت     |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | مدیریت     |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | مدیریت     |

نقطه پایانی `/api/settings/tunnels` مرکزی — وجود ندارد که هر باطن مستقل است.

ngrok `POST` یک `authToken` در بدنه فقط از loopback یا LAN خصوصی میپذیرد. تماس گیرنده از راه دور `403` دریافت می کند و تونل را با `NGROK_AUTHTOKEN` سرور فعال می کند.

## ملاحظات فراخوانی بازگشتی OAuth

هنگامی که OmniRoute را از طریق یک تونل در دسترس قرار میدهید، داشبورد و جریانهای OAuth باید
URLهای فراخوانی بازگشتی را با استفاده از نام میزبان **عمومی** بسازند، نه `localhost`. در غیر این صورت،
ارائهدهندهٔ OAuth کاربر را به URLای هدایت میکند که سرورهایش قادر به دسترسی به آن نیستند
و فرایند دستدهی شکست میخورد.

ویرایشهای داشبورد و ذخیرهسازی تنظیمات نیازی به تثبیت نام میزبان تونل در
`NEXT_PUBLIC_BASE_URL` ندارند. داشبورد احراز هویتشده، درخواستهای ناامن هممبدأ را
با یک توکن CSRF وابسته به نشست ارسال میکند؛ بنابراین پس از ورود به سیستم، همچنان میتوان
از میزبانهای موقتی Cloudflare Quick Tunnel برای مدیریت عادی رابط کاربری استفاده کرد.

تنظیم کنید:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

و پیش از آغاز OAuth، OmniRoute را مجدداً راهاندازی کنید. در Cloudflare Quick
Tunnelهای موقتی، URL پس از هر بار راهاندازی مجدد تغییر میکند؛ بنابراین برای استفادهٔ عملیاتی از OAuth،
ngrok با دامنهٔ رزروشده یا Tailscale Funnel را ترجیح دهید.

## سلامت و پایش

داشبورد وضعیت تونل را در بخش **تنظیمات ← تونلها** نمایش میدهد:

- بکاند(های) فعال و `phase` فعلی (`stopped`، `starting`، `running`،
  `needs_auth`، `error`).
- URL عمومی فعلی و URL مشتقشدهٔ API (`<publicUrl>/v1`).
- URL مقصد محلی که تونل ترافیک را به آن هدایت میکند.
- آخرین پیام خطا، در صورت وجود.

برای پایش برنامهنویسیشده، نقاط پایانی `GET` مربوط به هر بکاند را بهصورت دورهای بررسی کنید. اجرای همزمان
بیش از یک بکاند مجاز است؛ OmniRoute هر یک را
بهطور مستقل ردیابی میکند.

## عیب یابی

### "باینری ابری یافت نشد"

OmniRoute سعی می کند در اولین استفاده به صورت خودکار نصب شود. اگر نصب مسدود شده است (شبکه محدود، بدون دسترسی GitHub )، `cloudflared` به صورت دستی از اینجا دانلود کنید
<https://github.com/cloudflare/cloudflared/releases> و ست
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: تایید صلاحیت شده مورد نیاز است"

`phase: "needs_auth"` یعنی هیچ تاییدیه ای پیدا نشد. `NGROK_AUTHTOKEN` در `.env` تنظیم کنید، آن را از طریق داشبورد پیکربندی کنید، یا از این دستگاه یا شبکه محلی آن، `authToken` در قسمت فعال POST ارسال کنید.

### "tailscale: قیف فعال نیست"

وقتی پاسخ فعال شامل `funnelNotEnabled: true` باشد، Funnel برای tailnet شما غیرفعال می شود. `enableUrl` برگشتی (یا صفحه ویژگی کنسول مدیریت) را باز کنید و Funnel را روشن کنید.

### "پورت 443 در حال حاضر توسط یک ورودی Tailscale دیگر استفاده می شود"

`tailscale serve status` اجرا کنید تا ببینید چه چیزی از پورت 443 استفاده می کند. آن ورودی را به پورت دیگری منتقل کنید یا آن را خاموش کنید، سپس Funnel را دوباره فعال کنید.

### تغییرات تونل URL شکستن OAuth

از ngrok با دامنه رزرو شده یا Tailscale Funnel (هر دو پایدار در هر گره) استفاده کنید. تونلهای سریع Cloudflare از نظر طراحی زودگذر هستند و برای تماسهای طولانی مدت OAuth توصیه نمیشوند.

### اجازه در Linux/macOS برای Tailscale رد شد

`tailscaled` نیاز به ریشه دارد. `sudoPassword` به نقطه پایانی POST مربوطه ارائه دهید یا خودتان دیمون را اجرا کنید (`sudo systemctl start tailscaled`).

## همچنین ببینید

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — پروکسی خروجی (1proxy، SOCKS5، HTTP) برای
  ترافیک خروجی.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — فهرست کامل متغیرهای محیطی، شامل
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md)،
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — جایگزینهای تونلسازی برای میزبانی عمومی
  پایدار.
- منبع: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`،
  `src/app/api/tunnels/`.
