# Management Authentication (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/MANAGEMENT-AUTH.md) · 🇪🇹 [am](../../../am/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇦 [ar](../../../ar/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇿 [az](../../../az/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇬 [bg](../../../bg/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇩 [bn](../../../bn/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇦 [bs](../../../bs/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇿 [cs](../../../cs/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇰 [da](../../../da/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇪 [de](../../../de/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇷 [el](../../../el/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇸 [es](../../../es/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇪 [et](../../../et/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇮 [fi](../../../fi/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇷 [fr](../../../fr/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇪 [ga](../../../ga/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [gu](../../../gu/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ha](../../../ha/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇱 [he](../../../he/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [hi](../../../hi/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇷 [hr](../../../hr/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇺 [hu](../../../hu/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇲 [hy](../../../hy/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇩 [id](../../../id/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ig](../../../ig/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇹 [it](../../../it/docs/guides/MANAGEMENT-AUTH.md) · 🇯🇵 [ja](../../../ja/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇪 [ka](../../../ka/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇭 [km](../../../km/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [kn](../../../kn/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇷 [ko](../../../ko/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇹 [lt](../../../lt/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇻 [lv](../../../lv/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ml](../../../ml/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [mr](../../../mr/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇾 [ms](../../../ms/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇹 [mt](../../../mt/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇲 [my](../../../my/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇵 [ne](../../../ne/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇱 [nl](../../../nl/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇴 [no](../../../no/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [or](../../../or/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [pa](../../../pa/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇭 [phi](../../../phi/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇱 [pl](../../../pl/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇹 [pt](../../../pt/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇴 [ro](../../../ro/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇺 [ru](../../../ru/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇰 [si](../../../si/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇰 [sk](../../../sk/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇮 [sl](../../../sl/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇸 [sr](../../../sr/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇪 [sv](../../../sv/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇪 [sw](../../../sw/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ta](../../../ta/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [te](../../../te/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇭 [th](../../../th/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇷 [tr](../../../tr/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇰 [ur](../../../ur/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇿 [uz](../../../uz/docs/guides/MANAGEMENT-AUTH.md) · 🇻🇳 [vi](../../../vi/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [yo](../../../yo/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/MANAGEMENT-AUTH.md)

---

OmniRoute دارای **چهار خانواده اعتبارنامه** است که میتوانند مسیرهای مدیریتی را احراز هویت کنند.
آنها قابل تعویض نیستند. کلیدهای API استنتاجی (`sk-…`) سرور را **مدیریت نمیکنند** مگر اینکه صراحتاً دامنه `manage` یا `admin` به آنها اعطا شده باشد.

پیادهسازی متعارف: `src/lib/api/requireManagementAuth.ts`.

| اعتبارنامه           | فرم معمول                          | محل ایجاد                                           | کاربرد مورد نظر             | قابلیت مدیریت                                                               |
| :------------------- | :--------------------------------- | :-------------------------------------------------- | :-------------------------- | :-------------------------------------------------------------------------- |
| نشست JWT داشبورد     | `auth_token` کوکی                  | ورود به داشبورد                                     | رابط کاربری مرورگر          | مدیریت کامل داشبورد، مشروط به CSRF، محلیت، و قوانین مسیرهای همیشه محافظتشده |
| توکن شناسه ماشین CLI | داخلی / محلی                       | راهاندازی CLI (`omniroute` روی همان ماشین)          | CLI محلی                    | فقط مدیریت محلی                                                             |
| توکن دسترسی محدود    | `oma_live_…`                       | **تنظیمات ← توکنهای دسترسی** یا `omniroute connect` | CLI از راه دور و API مدیریت | باید دامنه `read`، `write` یا `admin` مورد نیاز مسیر را برآورده کند         |
| کلید API استنتاجی    | `sk-…` (و سایر پیشوندهای کلید API) | **مدیر API / کلیدهای API**                          | استنتاج `/v1/*`             | **هیچکدام** مگر اینکه فراداده کلید شامل `manage` یا `admin` باشد            |

اعتبارنامههای `oma_` اعتبارنامههای مدیریتی/CLI هستند. آنها کلیدهای API استنتاجی **نیستند**.

اگر احراز هویت با ورود/کلید API برای سرور غیرفعال باشد، برخی مسیرهای مدیریتی ممکن است تماسهای احراز هویت نشده را بپذیرند. مسیرهای فقط محلی و همیشه محافظتشده همچنان قوانین خود را اعمال میکنند. بنابراین، ارائه یکی از این اعتبارنامهها به طور جهانی اجباری نیست، و داشتن یکی از آنها بدون دامنه مورد نیاز و محلیت مسیر به طور جهانی کافی نیست.

مرتبط: [حالت از راه دور](./REMOTE-MODE.md) (نحوه ایجاد `oma_live_…` برای یک CLI از راه دور).

---

## ماتریس های محدوده

حوزه مدیریت کلید API و محدوده نشانه دسترسی واژگان متفاوتی هستند. دامنه ابزار MCP واژگان سومی است که با `scopeMatches` به جای هر یک از عملکردها در جداول زیر بررسی می شود. کنار هم: [سه فضای نام دامنه](../frameworks/MCP-SERVER.md#three-scope-namespaces).

### دامنه های توکن دسترسی (`oma_live_…`)

| دامنه   | عملیات معمولی                                                      |
| ------- | ------------------------------------------------------------------ |
| `read`  | List/status GETs که ژتون مجاز به دیدن است                          |
| `write` | جهش (create/update/delete) زیر admin                               |
| `admin` | رمز راهانداز کامل CLI / اتصال (رمز عبور پیشفرض بوت استرپ در اینجا) |

یک توکن با `read` نمی تواند مسیر `write` را فراخوانی کند. شکل پیام زمان اجرا: `Access token scope '<have>' is insufficient; '<need>' required.`

این تغییرات `admin` نیاز دارند (`src/server/authz/accessScopes.ts` فهرست کامل را دارد):

- اتصالات ارائه دهنده (`/api/providers`) و گره های ارائه دهنده سفارشی (`/api/provider-nodes`)؛
- کلیدهای API (`/api/keys`);
- پیکربندی CLI نوشته شده در میزبان سرور (`/api/cli-tools/apply`، `guide-settings`، `hermes-agent-settings` و `backups`).
- یک آدرس جدید برای یک پروکسی یا یک مقصد صادرات گزارش که اعتبار ذخیره شده خود را حفظ می کند. با `write` دوباره در همان درخواست اعتبارنامه را ارسال کنید. یک رله همیشه رمز خود را حفظ می کند، بنابراین یک آدرس جدید برای آن نیاز به `admin` دارد.

### حوزه مدیریت کلید API

| دامنه      | معنی                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------- |
| (هیچ کدام) | فقط استنتاج مسیرهای مدیریت بازگشت 403.                                                       |
| `manage`   | مدیریت API (همان گیت با شعبه کلید API `requireManagementAuth` )                              |
| `admin`    | همچنین `hasManageScope` را برآورده می کند (در نظر گرفته می شود که دارای توانایی مدیریت باشد) |

`manage` روی کلید در API Keys / API Manager UI فعال کنید. از کلید کلاینت چت برای اتوماسیون مجدد استفاده نکنید مگر اینکه عمداً این محدوده را اعطا کرده باشید.

---

## نحوهٔ ایجاد و لغو

### نشست JWT داشبورد

1. `/login` را باز کنید و با گذرواژهٔ مدیریتی وارد شوید (`INITIAL_PASSWORD` در نخستین راهاندازی).
2. کوکی `auth_token` از نوع HttpOnly است. داشبورد مرورگر بهطور خودکار از آن استفاده میکند.
3. از طریق `/api/auth/logout` خارج شوید. هیچ راز بلندمدتی برای کپیکردن وجود ندارد.

### توکن machine-id برای CLI

1. `omniroute` را روی **همان میزبان** سرور (loopback) اجرا کنید.
2. CLI یک توکن machine-id را در `~/.omniroute/` راهاندازی میکند (chmod 600).
3. این روش از دستگاه دیگری کار **نمیکند**. برای CLI راهدور از Access Token استفاده کنید.

### Access Token دامنهدار (`oma_live_…`)

1. داشبورد: **Settings → Access Tokens** → ایجاد (نام + دامنه). **راز فقط یکبار نمایش داده میشود.**
2. یا CLI: `omniroute connect <host>` (گذرواژه ← توکن). به [حالت راهدور](./REMOTE-MODE.md) مراجعه کنید.
3. سرآیند: `Authorization: Bearer oma_live_…`
4. از همان صفحهٔ Access Tokens آن را لغو کنید (یا زمینهٔ CLI را حذف کنید).
5. سرور فقط یک هش را ذخیره میکند. با متن سادهٔ آن مانند گذرواژه رفتار کنید.

### کلید API دارای دامنهٔ manage

1. داشبورد: **API Manager / API Keys** → یک کلید ایجاد یا ویرایش کنید → `manage` (یا `admin`) را فعال کنید.
2. سرآیند: `Authorization: Bearer sk-…` (پیشوند واقعی کلید).
3. کلید را لغو کنید یا `manage` را در همان رابط کاربری از آن بردارید.
4. برای خودکارسازیهایی که CLI نیستند، اصل حداقل سطح دسترسی را رعایت کنید: برای کارهایی که فقط از GET استفاده میکنند، یک Access Token با دامنهٔ `read` را ترجیح دهید؛ تنها زمانی از `manage` روی یک کلید API استفاده کنید که فراخواننده باید هم با `/v1` و هم با بخش مدیریت ارتباط برقرار کند.

---

## قالب هدر

```http
Authorization: Bearer oma_live_<secret>
Authorization: Bearer sk-<secret>
Cookie: auth_token=<dashboard-jwt>
```

اعتبارنامههای مدیریتی را در مسیر URL یا رشتهٔ پرسوجو قرار ندهید. احراز هویت
مدیریتی فقط از طریق هدر/کوکی انجام میشود.

---

## مثالهای آمادهٔ کپی و جایگذاری

فقطخواندنی (فهرستکردن ارائهدهندگان). از یک Access Token با سطح دسترسی `read` استفاده کنید:

```bash
curl -sS "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<read-token>"
```

تغییردهنده (ایجاد اتصال به یک ارائهدهنده). از Access Token با سطح دسترسی `write`/`admin` یا یک
کلید API با دامنهٔ `manage` استفاده کنید:

```bash
curl -sS -X POST "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<write-or-admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","apiKey":"<upstream-key>"}'
```

استنتاج (غیرمدیریتی). کلید API معمولی؛ نیازی به `manage` نیست:

```bash
curl -sS "$OMNIROUTE_URL/v1/models" \
  -H "Authorization: Bearer sk-<inference-key>"
```

---

## خطاهای زمان اجرا فعلی (رازها را تکرار نکنید)

| موقعیت                                     | وضعیت معمولی | پیام (عفونی شده)                                                     |
| ------------------------------------------ | ------------ | -------------------------------------------------------------------- |
| بدون اعتبار                                | 401          | `Authentication required`                                            |
| Invalid/expired `oma_live_…`               | 401          | `Invalid or expired access token`                                    |
| کلید API معتبر بدون `manage`/`admin`       | 403          | `API key lacks 'manage' scope. Enable it in the API Keys dashboard.` |
| کلید API معمولی در مسیر مدیریت نامعتبر است | 403          | `Invalid management token`                                           |
| دسترسی به دامنه رمز خیلی کم است            | 403          | `Access token scope '<have>' is insufficient; '<need>' required.`    |

«نشانه مدیریت نامعتبر» به معنای حامل بوده است** نه** به عنوان اعتبار مدیریت پذیرفته شده است. این کار را انجام می دهد** نه** به شما بگویم که کدام خانواده را نعناع کنید. از جدول بالا استفاده کنید: کلیدهای استنتاج به محدوده `manage` نیاز دارند. CLI از راه دور به `oma_live_…` نیاز دارد. داشبورد از کوکی جلسه استفاده می کند.

---

## انتخاب توصیه شده با حداقل امتیاز

| فراخواننده                                      | کاربرد                                    |
| :---------------------------------------------- | :---------------------------------------- |
| مرورگر                                          | نشست داشبورد                              |
| CLI روی میزبان سرور                             | توکن ماشین                                |
| CLI روی لپتاپ در حال ارتباط با سرور راه دور     | `oma_live_…` از `omniroute connect`       |
| CI / اسکریپتها (فقط مدیریت)                     | `oma_live_…` با کوچکترین دامنه کاری       |
| CI که باید هر دو `/v1` و `/api` را فراخوانی کند | کلید API با `manage` **یا** دو اعتبارنامه |
