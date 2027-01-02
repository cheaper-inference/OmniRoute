# Authorization Guide (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **منبع حقیقت:** `src/server/authz/`، `src/shared/constants/publicApiRoutes.ts`، `src/lib/api/requireManagementAuth.ts`، `src/shared/utils/apiAuth.ts`

OmniRoute دارای یک خط لوله مجوز آگاه از مسیر است که هر درخواست API را گیت می کند. طبقه بندی است** قطعی** و** fail-closed** — هر چیزی که نمی تواند طبقه بندی شود به عنوان `MANAGEMENT` ختم می شود و به یک جلسه یا توکن درجه مدیریت نیاز دارد. این صفحه مدل را برای مهندسان حفظ مسیرها یا طراحی نقاط پایانی جدید توضیح می دهد.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> منبع: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## دو حالت Auth

### 1. کلید API (حامل)

زمانی که کلید دارای محدوده `manage` باشد، برای مشتری OpenAI/Anthropic/Gemini-compatible APIs و چند مسیر مدیریتی استفاده میشود.

```
Authorization: Bearer <api-key>
```

تأیید شده توسط `isValidApiKey()` / `extractApiKey()` در `src/sse/services/auth.ts` و مجدداً از طریق `src/shared/utils/apiAuth.ts` صادر شده است. اعتباردهنده همچنین `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars را به عنوان کلیدهای عبور دائمی می پذیرد (issue #1350).

### 2. جلسه داشبورد (کوکی auth_token )

برای صفحات داشبورد و عملیات مدیریت.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

A cookie is a session only when the JWT verifies **and** carries `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Every consumer of the cookie (dashboard route guard (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) goes through that helper. Other JWTs signed with `JWT_SECRET` exist — the Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` tokens for key holders — and are never sessions (#13298).

تایید شده توسط `isDashboardSessionAuthenticated()` در `src/shared/utils/apiAuth.ts`. زمانی که کمتر از 7 روز از عمر 30 روزه آن باقی مانده است، خط لوله به طور خودکار JWT را تازه می کند.

یک جلسه همچنین میتواند قبل از اتمام 30 روز آن به پایان برسد، زیرا هر minter از `mintDashboardSessionToken` (زمان صدور `iat` و id `jti`) میگذرد و تأییدکننده دو تنظیمات را بررسی میکند: `sessionsValidAfter`، با تغییر رمز عبور تنظیم میشود تا هر جلسه قبل از اینکه تأیید متوقف شود (مرورگری که رمز عبور را تغییر داده یک کوکی جدید دریافت میکند) و `revokedDashboardSessions`، که `POST /api/auth/logout`-out جلسه را `jti` میکند. جلساتی که توسط یک نسخه قدیمی تر ایجاد می شود هیچ ادعایی ندارند و تا اولین تغییر رمز عبور معتبر می مانند. اگر تنظیمات قابل خواندن نباشد، جلسه قابل اعتماد نیست.

برخی از مسیرهای مدیریتی می پذیرند** یا** حالت: کوکی OR `Bearer <key>` زمانی که کلید API دارای محدوده `manage` (یا `admin`) باشد. این همان چیزی است که گردش کار "قابل تنظیم از طریق تماس های API " را که در نسخه 3.8 اضافه شده است، فعال می کند.

#### گیت ورود اختیاری OIDC (#6973)

ورود به سیستم مدیریت داشبورد نیز از یک** انتخاب کنید** جریان OIDC (OpenID Connect) در کنار رمز عبور پیشفرض ورود به سیستم ورود رمز عبور — هرگز حذف نمیشود، فقط تکمیل میشود:

- از کار افتاده مگر اینکه `settings.oidcEnabled === true`** و** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` همه پیکربندی شدهاند (تنظیمات → Auth). `GET /api/auth/oidc/login` در غیر این صورت `400` را برمی گرداند.
- `GET /api/auth/oidc/login` `authorization_endpoint` از `/.well-known/openid-configuration` صادرکننده کشف میکند (به `<issuer>/authorize` برمیگردد)، URI از درخواست ورودی میسازد (`x-forwarded-proto` -aware)، و با یک `state` تصادفی ذخیرهشده در یک کوکی `httpOnly` `oidc_state` به IdP هدایت میکند.
- `GET /api/auth/oidc/callback` `state` را اعتبارسنجی میکند، کد مجوز را مبادله میکند، و امضای رمز ID را از طریق JWKS صادرکننده (`jose`'s `createRemoteJWKSet`، در حافظه پنهان در هر JWKS URI) با چکهای `issuer`/`audience` تأیید میکند. پذیرش داشبورد به یک لیست `oidcAllowedSubjects` خالی، خط مشی `oidcAdmissionClaim` یا هر دو نیاز دارد. فهرست موضوع فقط زمانی که `email_verified === true` `sub` یا `email` مطابقت دارد. خط مشی ادعای اختیاری یک مسیر ادعای شناسه نشانه جدا شده با نقطه (مثلا `realm_access.roles`) و آرایه ای از مقادیر پذیرفته شده را می گیرد. ادعای حلشده باید آرایهای از رشتهها باشد که حداقل یک مقدار پذیرفته شده را در خود داشته باشد. اگر هر دو سیاست پیکربندی شده باشند، هر دو باید بگذرند. ادعاهای Missing/malformed با شکست مواجه میشوند و بدون هیچ یک از این سیاستها، پاسخ به تماس از ورود به سیستم خودداری میکند (`not_configured`). پیکربندیهای فقط موضوعی موجود بدون تغییر ادامه مییابند.
- Keycloak معمولاً نقشهای قلمرو را به توکنهای دسترسی نگاشت میکند، نه لزوماً توکنهای ID. برای نیاز به نقش قلمرو `admin`، یک نگاشت پروتکل برای این کلاینت پیکربندی کنید که `realm_access.roles` در آن گنجانده باشد.** رمز ID** سپس `oidcAdmissionClaim` روی `{ "path": "realm_access.roles", "values": ["admin"] }` قرار دهید. قبل از فعال کردن پذیرش فقط نقش، ادعای شناسه شناسه واقعی را برای این مشتری بررسی کنید. برنامه نقش های نشانه دسترسی را نمی خواند. امتناع رمز سمت IdP می تواند مکمل این بررسی سمت برنامه باشد، اما جایگزین این بررسی سمت برنامه نمی شود.
- در صورت موفقیت، همان `auth_token` JWT 30 روزه مشکلات ورود با رمز عبور (`src/app/api/auth/login/route.ts`) را به همراه یک ادعای `oidc: true` که نحوه باز شدن جلسه را مشخص می کند، ایجاد می کند. مابقی خط لوله جلسه داشبورد (بازسازی خودکار، پرچمهای کوکی) بدون تغییر است — OIDC تنها جایگزین نحوه برش کوکی میشود، نه آنچه را که میدهد. به طور پیش فرض، تغییرات IdP roles/groups جلسات OmniRoute موجود را باطل نمی کند. خروج از سیستم، چرخش رمز عبور یا انقضای جلسه همچنان بر طول عمر آنها حاکم است. برای تغییر آن [به تأیید مجدد جلسه OIDC](#oidc-session-revalidation) مراجعه کنید.
- هر تنظیم `oidc*` (`oidcEnabled`، `oidcDisablePasswordLogin`، `oidcIssuer`، `oidcClientId`، `oidcClientSecret`، `oidcAllowedSubjects`، `oidcAdmissionClaim`، `oidcRedirectPath`، `oidcScopes`، `oidcSessionRevalidationMinutes`) در `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) است: `PATCH /api/settings` `400 PASSWORD_REQUIRED` پاسخ میدهد، مگر اینکه بدن رمز عبور مدیریت را به صورت `currentPassword` (`401 PASSWORD_MISMATCH` در صورت اشتباه) حمل کند. `oidcDisablePasswordLogin` گذرواژه _login_ (`POST /api/auth/login`) را رد میکند، اما هش رمز عبور ذخیره شده را نگه میدارد و تأیید مجدد همچنان `currentPassword` در برابر آن بررسی میکند.
- `corsOrigins` و `bruteForceProtection` نیز در `SECURITY_IMPACTING_SETTINGS_KEYS` هستند: شل کردن یا سیستم دفاعی ورود را ضعیف میکند، بنابراین همان `currentPassword` تأیید مجدد را میگیرند (برگه Security آن را درخواست میکند) و import JSON آنها را حذف میکند.
- هر کلید سیاست امنیتی — ورودی `SECURITY_IMPACTING_SETTINGS_KEYS`، هر کلید `oidc*` و وضعیت جلسه داشبورد — است** فقط اپراتور** در `PATCH /api/settings`: یک کلید API با دامنه مدیریت یا یک نشانه دسترسی `oma_` با `403` خودداری میشود، حتی زمانی که `currentPassword` مناسب را ارسال میکند، و امتناع به عنوان `settings.update_failed` با `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` در `src/lib/api/operatorCredential.ts`) حسابرسی میشود. تنظیمات معمولی (موضوع، تنظیمات برگزیده نمایش) برای یک کلید `manage` یا یک نشانه دسترسی `admin` قابل نوشتن باقی میمانند. هر جهش خود `/api/settings` (و `/api/settings/require-login`) همچنین به محدوده نشانه دسترسی `admin` نیاز دارد (`ADMIN_MUTATION_EXACT_PATHS` در `src/server/authz/accessScopes.ts`، تطابق مسیر دقیق). `GET` به `read` میماند و سایر مسیرهای فرعی `/api/settings/*` (پراکسیها، پیشفرضهای ترکیبی، نام مستعار مدل، فشردهسازی، پاکسازیها...) محدوده `write` استنتاج شده را حفظ میکنند، به جز پروکسی که آدرس جدیدی دریافت میکند و اعتبار ذخیرهشده خود (`src/lib/api/savedCredentialAddress.ts`) را نگه میدارد، که به `admin` نیاز دارد.
- `POST /api/settings/import-json` از تأیید مجدد عبور می کند، بنابراین قبل از نوشتن، همه کلیدهای `IMPORT_STRIPPED_SETTINGS_KEYS` (همان فایل) را حذف می کند: رمز عبور و `currentPassword`، هر ورودی `SECURITY_IMPACTING_SETTINGS_KEYS`، و وضعیت جلسه داشبورد (`sessionsValidAfter`، `oidcSessionsValidAfter`، `revokedDashboardSessions`). بنابراین، وارد کردن یک نسخه پشتیبان قدیمیتر نمیتواند جلسهای را احیا کند که تغییر رمز عبور یا خروج از سیستم قبلاً پایان یافته است.

#### اعتبار سنجی مجدد جلسه OIDC

`oidcSessionRevalidationMinutes` (پیشفرض `0` = خاموش، حداکثر `1440`) باعث میشود OmniRoute دوباره از ارائهدهنده هویت بپرسد که آیا جلسه داشبورد OIDC ممکن است ادامه یابد یا خیر. `15` یک شروع معقول است. آن را با `PATCH /api/settings` تنظیم کنید. `STORAGE_ENCRYPTION_KEY` نیاز دارد ; بدون یک درخواست با `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` ناموفق است. جلسات رمز عبور و رمز عبور و توکنهای OIDC در `/v1/*` تحت تأثیر قرار نمیگیرند.

**چگونه کار می کند.** هنگام ورود به سیستم، نشانه رفرش در سرور به صورت رمزگذاری شده در رکورد آن جلسه ذخیره می شود. هرگز در یک کوکی، گزارش یا پاسخ API قرار داده نمی شود. پس از سپری شدن این بازه زمانی، درخواست بعدی شخصی که از داشبورد استفاده می کند، یک تماس استاندارد `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`) را راه اندازی می کند. درخواستهای موازی یک تماس را به اشتراک میگذارند و قبل از ادامه جلسه، یک نشانه نوسازی چرخانده ذخیره میشود.

| پاسخ ارائه دهنده                                                                   | نتیجه                                                                                                                                                 |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| موفقیت، با یک رمز ID برای همان `iss` و `sub` که قوانین پذیرش را پاس می کند         | جلسه ادامه دارد                                                                                                                                       |
| موفقیت بدون رمز ID                                                                 | اگر لیست مجاز فعلی همچنان با موضوع یا ایمیل تأیید شده ذخیره شده در هنگام ورود مطابقت داشته باشد، جلسه ادامه می یابد.** نقش ها دوباره بررسی نمی شوند** |
| نشانه ID نامعتبر، کاربر دیگر، یا کاربری که دیگر پذیرش را قبول نکرده است            | جلسه به پایان می رسد                                                                                                                                  |
| `invalid_grant`                                                                    | جلسه به پایان می رسد                                                                                                                                  |
| مهلت زمانی، خطای شبکه، 5xx یا خطای دیگری مانند `invalid_client` (راز اشتباه مشتری) | هر دقیقه تکرار می شود. جلسه بعد از 10 دقیقه دیگر به پایان می رسد                                                                                      |

جلسه پایان یافته در هر جایی که کوکی پذیرفته شود رد می شود و به عنوان `auth.oidc.session_ended` با `reason` و `sessionFingerprint` ممیزی می شود. هنگامی که یک تغییر تنظیمات چندین جلسه را به طور همزمان به پایان می رساند، یک ردیف به جای اثر انگشت، `count` خود را حمل می کند.

**تاخیر ابطال** کاربری که در ارائهدهنده حذف میشود میتواند تا بررسی بعدی از داشبورد استفاده کند، بنابراین تا بازه زمانی. اگر دسترسی به ارائهدهنده امکانپذیر نباشد، یا برگه فقط نظرسنجی باشد، حد مجاز فاصله زمانی به اضافه 10 دقیقه است. طول عمر جلسه معمولی همچنان اعمال می شود: این حالت فقط می تواند یک جلسه زودتر به پایان برسد.

**محدودیت ها و عوارض جانبی:**

- **رمز بازخوانی لازم است.** اگر ارائهدهنده هیچکدام را برگرداند، به جای باز کردن جلسهای که قابل بررسی نیست، ورود به سیستم با `oidc_error=no_refresh_token` با شکست مواجه میشود. برخی از ارائه دهندگان `offline_access` در `oidcScopes` نیاز دارند. چنین توکنی ممکن است از جلسه SSO خود ارائه دهنده بیشتر بماند، بنابراین خروج از آنجا ممکن است جلسه OmniRoute را خاتمه ندهد. `oidcSessionRevalidationMinutes` کوتاهتر از طول عمر توکن بهروزرسانی ارائهدهنده تنظیم کنید. در غیر این صورت هر چک با یک نشانه منقضی شده روبرو می شود و جلسه را پایان می دهد.
- **نقش ها به یک نشانه ID تازه شده نیاز دارند.** OpenID Connect به یک ارائه دهنده اجازه می دهد آن را حذف کند. سپس پایان کمک مالی هنوز بررسی می شود و لیست مجاز subject/verified-email فعلی روی موضوع اعمال می شود و ایمیل تأیید شده در هنگام ورود به سیستم ذخیره می شود، اما نقش حذف شده مشاهده نمی شود. یک توکن ID تازهسازیشده که فاقد ادعا یا ایمیل تأیید شدهای است که قانون پذیرش شما میخواند، از آن عبور نمیکند و جلسه به پایان میرسد.
- **برگه های بیکار** بهروزرسانی میتواند بهعنوان فعالیت در ارائهدهنده حساب شود. فقط باز کردن یک صفحه، یا درخواستی در عرض یک دقیقه پس از ورود اشاره گر یا صفحه کلید، باعث ایجاد یک صفحه می شود. داشبورد ورودی را با کوکی `omniroute_active` کوتاه مدت سیگنال می دهد که هیچ چیزی را ارائه نمی دهد. برگه ای که باز مانده است نظرسنجی را ادامه می دهد، اما پس از فاصله زمانی به اضافه 10 دقیقه رد می شود. وقتی فرد برگشت، چک انجام می شود و در صورت قبولی جلسه ادامه می یابد. پس از یک بررسی ناموفق، این مهلت نهایی است.
- **روشن کردن حالت** جلسات OIDC موجود را به پایان میرساند، زیرا هیچ نشانه ذخیرهسازی جدیدی ندارند. جلساتی که توسط نسخهای بدون این ویژگی باز میشوند علامت `oidc` ندارند و نمیتوان آنها را جدا از جلسات گذرواژه گفت: آنها تا زمان خروج از سیستم، تغییر رمز عبور یا انقضا ادامه مییابند. در حالی که یکی در حال استفاده است، تمدید جلسه کشویی انقضای خود را به جلو می برد، مگر اینکه `DASHBOARD_SESSION_MAX_AGE_HOURS` حد مطلق کوتاه تری را تعیین کند. رمز عبور مدیریت را تغییر دهید تا یکباره به آنها پایان دهید. وقتی ورود به سیستم رمز عبور غیرفعال است، روشن کردن حالت رد میشود، زیرا جلسات OIDC موجود به پایان میرسد و ورود بعدی به ارائهدهنده بستگی دارد که یک نشانه تازهسازی را برگرداند.
- **خاموش کردن حالت** تمام نشانه های به روز رسانی ذخیره شده را حذف می کند. خروج از سیستم، تغییر رمز عبور و پایان جلسه آنها را نیز حذف می کند. یک رکورد منقضی شده در جلسه بعدی یا پاکسازی برنامه ریزی شده (هر 6 ساعت) حذف می شود.
- **تغییر `oidcIssuer` یا `oidcClientId`** جلسات آسیب دیده را در بررسی بعدی خود پایان می دهد. توکن هرگز به ارائه دهنده جدید ارسال نمی شود.
- **تغییر رمز عبور مدیریت** از یک جلسه OIDC آن مرورگر را نیز خارج می کند. باید دوباره از طریق ارائه دهنده وارد سیستم شود.
- **خروج از سیستم محلی است.** توکن ذخیره شده را حذف می کند اما آن را در ارائه دهنده لغو نمی کند.
- **پشتیبان گیری** یک نسخه پشتیبان کامل از پایگاه داده حاوی توکن های رمزگذاری شده، مانند سایر اعتبارنامه های ذخیره شده است. بخش JSON یک صادرات نیست.

#### ورود اختیاری دو عامل TOTP (#16619)

ثبت نام از تنظیمات → Security. خاموش می شود تا زمانی که اپراتور آن را روشن کند (`src/server/auth/dashboardMfa.ts`).

- **آنچه را پوشش می دهد:** ورود رمز عبور (`POST /api/auth/login`، که سپس به `POST /api/auth/mfa/verify` نیاز دارد) و `omniroute connect` (`POST /api/cli/connect`، که از تعویض فقط رمز عبور خودداری می کند و کد را به عنوان `totp` می گیرد).
- **آنچه را پوشش نمی دهد:** ورود OIDC / SSO (`/api/auth/oidc/callback`) OmniRoute TOTP را نمیخواهد. این به عامل دوم خود ارائه دهنده هویت متکی است، بنابراین اگر OIDC فعال است، MFA در IdP اعمال کنید.
- **بازیابی** (دستگاه گم شده، هیچ کد بازیابی باقی نمانده، یا فاکتوری که دیگر قابل تأیید نیست، به عنوان مثال پس از تغییر `STORAGE_ENCRYPTION_KEY` ):
  1. سرور را با `OMNIROUTE_DISABLE_MFA=true` ریستارت کنید.
  2. در خود میزبان (همتای حلقه بک و `Host` حلقه بک، مانند `http://localhost:20128`)، با رمز عبور وارد شوید. عامل دوم فقط برای آن مبدأ نادیده گرفته می شود. هر منبع دیگری هنوز به کد نیاز دارد.
  3. در Settings → Security → Disable رمز عبور را وارد کرده و کد را خالی بگذارید. `POST /api/auth/mfa/disable` یک بدنه بدون `code` را فقط زمانی می پذیرد که متغیر تنظیم شده باشد و درخواست از میزبان می آید. همچنان به جلسه داشبورد و رمز عبور فعلی نیاز دارد و به عنوان `auth.mfa.disabled` با `secondFactor: "recovery_switch"` بررسی می شود.
  4. `OMNIROUTE_DISABLE_MFA` را لغو تنظیم کنید، راه اندازی مجدد کنید و در صورت نیاز دوباره ثبت نام کنید.

## کلاس های مسیر

`src/server/authz/types.ts` سه طبقه را تعریف می کند. هر مسیری که نمی تواند به طور قطعی طبقه بندی شود به `MANAGEMENT` باز می گردد.

| کلاس         | توضیحات                                                                                                                                                         | احراز هویت مورد نیاز است                                       |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `PUBLIC`     | مسیرهای صریح ایمن ورود به سیستم —، خروج از سیستم، وضعیت، سلامت، بوت استرپ ورود.                                                                                 | هیچ کدام                                                       |
| `CLIENT_API` | نقاط پایانی ارائه دهنده مدل — `/api/v1/*`، `/api/v1beta/*`، به علاوه نام مستعار `/v1/*`، `/v1beta/*`، `/chat/completions`، `/responses`، `/models`، `/codex/*`. | کلید حامل زمانی که پرچم ویژگی موثر `REQUIRE_API_KEY` فعال باشد |
| `MANAGEMENT` | صفحات داشبورد، تنظیمات، ارائه دهندگان، کلیدها، ادمین و نقاط پایانی تشخیصی.                                                                                      | نشست داشبورد OR Bearer با دامنه `manage`                       |

چند عمل `MANAGEMENT` هستند** فقط اپراتور** : یک کلید `manage` کافی نیست. صادر کردن اطلاعات کاربری ذخیره شده (`GET /api/settings/export-json`، `GET /api/db-backups/export`، `GET /api/db-backups/exportAll`)، بازیابی یک نسخه پشتیبان از روی دادههای زنده (`POST /api/db-backups/import` شامل `dryRun=true`، بازیابی `POST /api/db-backups` توسط id، `POST /api/settings/import-json`)، از بین بردن نقاط بازیابی (پاکسازی `DELETE /api/db-backups`، و `PATCH /api/db-backups` زیرا حفظ آن باعث میشود که هرس خودکار پس از هر جلسه صفحه پشتیبانگیری یا نسخه پشتیبانگیری محلی CLI انجام شود. صدور یک نشانه همگام سازی (`POST /api/sync/tokens`) و برش رمز دسترسی `admin` CLI (`POST /api/cli/tokens`) به یک جلسه داشبورد یا موضوع محلی CLI در هر حالت ورود نیاز دارد. کلیدهای API با هر دامنه و نشانههای دسترسی `oma_` اعتبار اپراتور نیستند: هر زمان که نیاز باشد `403` دریافت میکنند. چک در `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) زندگی می کند. تغییر تنظیمات ورود به سیستم نیز فقط برای اپراتور است: `POST /api/settings/require-login` (رمز عبور مدیریت را تنظیم کنید / `requireLogin` را تغییر دهید) زمانی که رمز عبور وجود داشته باشد تنها آن اطلاعات را میپذیرد — اولین پنجره راهاندازی (هنوز رمز عبور وجود ندارد) بدون تغییر — است و یک جلسه داشبورد باید `currentPassword` برای جایگزینی رمز عبور ارسال کند یا زمانی که `settings.update_failed` `403` آن را غیرفعال میکند. CLI محلی و نمونهای با غیرفعال بودن ورود، مسیر بازیابی را حفظ میکنند و ممکن است بدون آن رمز عبور تعیین کنند، زیرا هر دو به میزبانی که دایرکتوری دادهها را دارد محدود میشوند.

یک رمز عبور جدید جلسات داشبورد و نشانه های همگام سازی صادر شده قبل از آن را پایان می دهد. بازیابی یک نسخه پشتیبان قدیمی، رمز عبور، جلسات و نشانههای همگامسازی را به همان شکلی که در زمان ساخته شدن بودند بازمیگرداند.

## خط لوله

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

هدرهای داخلی قابل اعتماد (تعریف شده در `src/server/authz/headers.ts`) هستند** از درخواست های دریافتی حذف شده است** قبل از طبقه بندی، مشتریان — نمی توانند `x-omniroute-auth-*` برای جعل هویت یک موضوع از قبل پر کنند.

### قراردادهای سیاستی

هر کلاس مسیر یک خط مشی در `src/server/authz/policies/` دارد:

- **`publicPolicy`** (`policies/public.ts`) — همیشه `allow({ kind: "anonymous", id: "anonymous" })` را برمی گرداند.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — را استخراج میکند، از طریق `validateApiKey()` تأیید میکند. تنها زمانی که پرچم ویژگی موثر `REQUIRE_API_KEY` غیرفعال باشد، به ناشناس می رسد. پرچم مؤثر از طریق `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) حل میشود، بنابراین پرچمهای ویژگی داشبورد و متغیرهای محیطی به طور مداوم `/api/v1/*`، `/api/v1beta/*` و نامهای مستعار را کنترل میکنند. خرابی های حل کننده با شکست مواجه می شوند. به درخواستهای جلسه داشبورد در مسیرهای API مشتری (از جمله `/api/v1/models` که توسط کاتالوگ مدل داشبورد استفاده میشود) اجازه میدهد. هنگامی که Entra ID SSO فعال است، یک حامل که از نظر ساختاری یک توکن Entra است (سه بخش base64url، `RS*` alg، `kid`) توسط شاخه SSO مدیریت میشود.** قبل از** `validateApiKey()` و حکم آن نهایی است — هرگز به مسیر کلید API یا شاخه تنزل به ناشناس نمیافتد، بنابراین قطعی ارائهدهنده هویت نمیتواند به دسترسی باز تبدیل شود. کلیدهای ثابت API تحت تأثیر قرار نمی گیرند. [Entra ID SSO](../security/ENTRA_SSO.md) را ببینید.
- **`managementPolicy`** (`policies/management.ts`) — جلسه داشبورد، درخواستهای داخلی همگامسازی مدل (مطابق با `/api/providers/[name]/(sync-models|models)`) را میپذیرد، یا اگر `isAuthRequired()` false را برگرداند، بهطور کامل رد میشود. 403 (`AUTH_001`) را هنگامی که یک توکن حامل وجود دارد اما نامعتبر است، برمیگرداند، در غیر این صورت 401. همچنین ردیفهای نگهبان مسیر (LOCAL_ONLY / ALWAYS_PROTECTED) را قبل از هر شعبه auth — اجرا میکند. [Route Guard Tiers را](../security/ROUTE_GUARD_TIERS.md) ببینید. مسیرهای LOCAL_ONLY در `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (امروزه: `/api/mcp/`) ممکن است از غیر حلقه بک زمانی که کلید حامل دارای محدوده `manage`/`admin` یا محدوده باریک `mcp:connect` (`hasMcpConnectOrManageScope`) باشد یا با یک جلسه داشبورد تأیید شده قابل دسترسی باشد. تمام مسیرهای LOCAL_ONLY دیگر بدون در نظر گرفتن دامنه، دارای حلقههای سخت هستند.

یک سیاست موفق `AuthSubject` با `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` برمی گرداند. کنترلکنندههای پاییندست میتوانند به جای اجرای مجدد منطق احراز هویت، آن را از طریق `assertAuth(request, "CLIENT_API")` در `src/server/authz/assertAuth.ts` بخوانند.

## فهرست مسیرهای عمومی

`src/shared/constants/publicApiRoutes.ts` فهرست مجاز صریح است:

لیست تقسیم شده است** شکل** و تقسیم باربر است (GHSA-74g9-q8f6-793h): یک پیشوند با `startsWith()` مطابقت دارد، بنابراین با هر مسیر مجاور که کاراکترهای اصلی خود را به اشتراک میگذارند نیز مطابقت دارد. `/api/usage/om-usage` به عنوان یک پیشوند، `/api/usage/om-usage<anything>` PUBLIC را علامت گذاری کرده است، و Next حل می کند که `/api/usage/[connectionId]` — یک handler بدون اعتبار خاص خود را حل می کند.

```ts
// Genuine subtrees. Every entry MUST end in "/" (asserted by a unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // treated as CLIENT_API in classify, not as "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Single routes, matched EXACTLY (with or without a trailing slash).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // login step 2 for opt-in TOTP; needs the MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Read-only single routes that also take the CORS origin relaxation.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Read-only single route WITHOUT the CORS relaxation.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

مسیرهای فقط خواندنی عمومی هستند** فقط** برای روش های ایمن توجه: `classifyRoute()` `/api/v1/*` و `/api/v1beta/*` از PUBLIC fall-through — مستثنی میکند که همیشه `CLIENT_API` هستند، بنابراین خطمشی کلید حامل همچنان اعمال میشود.

## افزودن یک مسیر جدید

### الگوی 1 — نقطه پایانی عمومی API کلاینت (احراز هویت Bearer)

مسیرهای زیر `/api/v1/` و `/api/v1beta/` بهطور خودکار بهعنوان `CLIENT_API` طبقهبندی میشوند. میانافزار بررسی Bearer را اعمال میکند؛ کنترلگرهای مسیر نیازی به تکرار آن ندارند، اما در صورت نیاز میتوانند subject را بخوانند.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... منطق کنترلگر
}
```

### الگوی 2 — نقطه پایانی مدیریتی (نشست یا Bearer + manage)

از `requireManagementAuth()` در `src/lib/api/requireManagementAuth.ts` استفاده کنید:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... منطق کنترلگر
}
```

`requireManagementAuth()` در صورت موفقیت `null` و در صورت خطا یک `Response` از نوع JSON برمیگرداند:

- 401 `AUTH_001` "احراز هویت الزامی است" — هیچ اعتبارنامهای ارائه نشده است
- 403 — Bearer نامعتبر است **یا** Bearer وجود دارد، اما کلید فاقد محدوده `manage` / `admin` است

`hasManageScope(scopes)` برای `"manage"` یا `"admin"` مقدار true برمیگرداند.

### الگوی 3 — افزودن به فهرست مجاز عمومی

مجموعه را بر اساس شکل انتخاب کنید، نه بر اساس سهولت. یک مسیر تکی باید در `PUBLIC_API_ROUTES_EXACT` قرار گیرد (یا برای مسیرهای فقط-GET در `PUBLIC_READONLY_CORS_API_ROUTES`)؛ تنها یک زیردرخت واقعی باید در `PUBLIC_API_ROUTE_PREFIXES` قرار گیرد و **حتماً باید به `/` ختم شود**. قرار دادن یک مسیر تکی در فهرست پیشوندها، تمام مسیرهای مجاوری را که نویسههای ابتدایی یکسانی دارند نیز عمومی میکند — از جمله مسیرهای همخانواده با سگمنت پویا که بعداً اضافه میشوند (GHSA-74g9-q8f6-793h). تستهای واحد موجود در `tests/unit/public-api-routes.test.ts`، `tests/unit/authz/public-route-exact-match.test.ts` و `tests/unit/authz/classify.test.ts` را بهروزرسانی کنید.

## محدوده ها

سه فضای نام هر چکر فقط رشته های خودش را می خواند. ساید بای ساید، از جمله اینکه چرا `manage` `scopeMatches` برای `read:compression` شکست میدهد و چرا رمز دسترسی `read` نمیتواند `PATCH /api/keys/{id}`، [سه فضای نام دامنه](../frameworks/MCP-SERVER.md#three-scope-namespaces) است.

کلیدهای API دارای یک آرایه `scopes` هستند (به صورت JSON در `api_keys.scopes` ذخیره میشوند، به `src/lib/db/apiKeys.ts` مراجعه کنید).

### دامنه مدیریت

- `manage` / `admin` — `hasManageScope`. دسترسی حامل به مدیریت مسیرهای API.
- `mcp:connect`، `self:usage`، `self:account-quota`، و `policy:bypass-provider-quota` دامنههای تطبیق دقیق افزودنی هستند. بیرون `MANAGEMENT_API_KEY_SCOPES` می نشینند . `mcp:connect` فقط `/api/mcp/` حک شده بدون حلقه را باز می کند.

### محدوده ابزار MCP

کاتالوگ و قوانین تطبیق (رشته یکسان، یا محدوده اعطایی که به `*` ختم می شود): [محدوده ابزار MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` در `src/shared/constants/mcpScopes.ts` زیر مجموعه اصلی تایپ شده است، نه آن کاتالوگ کامل. پس از اینکه `resolveCallerScopeContext()` دامنهها را از اطلاعات تأیید اعتبار MCP ، فراداده درخواست یا `OMNIROUTE_MCP_SCOPES` حل کرد، اجرای در `open-sse/mcp-server/scopeEnforcement.ts` اجرا میشود. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` آن را به صورت سراسری روشن میکند (پیشفرض `false`)، اما همیشه برای تماسگیرنده HTTP/SSE که کلید API فاقد `manage`/`admin` است ( `shouldForceScopeEnforcement()` در `open-sse/mcp-server/scopeEnforcement.ts` مراجعه کنید)، بدون توجه به پرچم، اجرا میشود.

### دامنه های نشانه دسترسی

`read` / `write` / `admin` در نشانههای `oma_live_…` ، رتبهبندی شده توسط `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). این رتبه فقط برای اعتبار نشانه دسترسی اعمال می شود. [احراز هویت مدیریت را](../guides/MANAGEMENT-AUTH.md) ببینید.

## Auth Required Toggle

`isAuthRequired()` در `src/shared/utils/apiAuth.ts` تصمیم می گیرد که آیا** هر** auth برای یک درخواست اجرا می شود:

- `settings.requireLogin === false` → auth در سراسر جهان غیرفعال است، به جز ردیف همیشه محافظت شده (نگاه کنید به [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) و تماس هایی که اعتباری را که می پذیرد، ارائه می دهند، که به اعتباری مشابه با ورود به سیستم نیاز دارند: صدور نشانه های همگام سازی، برش توکن های دسترسی CLI در هر محدوده، و ایجاد یک API اعطای کلید `manage` `admin` کلید، یا بازسازی یا آشکار کردن چنین کلیدی (`requireCredentialForManagementScopedKey()` در `src/lib/api/requireManagementAuth.ts`). کلیدهای فقط استنتاج باز می مانند. نوشتن یک پرچم ویژگی محافظت شده (`REQUIRE_API_KEY`، سایر پرچمهای امنیتی، و پرچمهای SSRF / TLS / MCP-scope / sandbox فهرستشده در [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) و ذخیره تنظیمات پنهانسازی PII (`PUT /api/settings/pii`) همچنان به یک اعتبار نیاز دارد.
- هیچ رمز عبوری پیکربندی نشده است** و** حالت بوت استرپ `INITIAL_PASSWORD` env var → به جادوگر ورود و درخواستهای حلقه بک اجازه میدهد، اما درخواستهای شبکه در معرض هنوز به اعتبار نیاز دارند. استثنا: نوشتن یک پرچم ویژگی محافظت شده و ذخیره تنظیمات پوشش PII (`PUT /api/settings/pii`) نیاز به یک اعتبار حتی از Loopback دارد، بنابراین Loopback به خودی خود در آنجا کافی نیست.
- هر گونه خطای DB → با شکست مواجه می شود (ایمن به صورت پیش فرض).

اجرای کلید API کلاینت `isRequireApiKeyEnabled()` در `src/shared/utils/featureFlags.ts` استفاده می کند، نه از خواندن مستقیم `process.env.REQUIRE_API_KEY`. این برای نمونههای مستقر شده مهم است: جابهجایی `REQUIRE_API_KEY` در داشبورد → Feature Flags یک لغو DB ذخیره میکند و بلافاصله `/v1/*`، `/v1beta/*`، `/models`، `/responses`، `/chat/completions`، `/codex/*` و سایر بررسیهای تأیید اعتبار کلاینت-API که این کمککننده را به اشتراک میگذارند، تحت تأثیر قرار میدهد. اگر فروشگاه پرچم ویژگی قابل خواندن نباشد، کلاینت API auth بسته نمی شود و به یک کلید نیاز دارد.

## تغییر ناسازگار — v3.8.0

نقاط پایانی `/api/v1/agents/tasks/*` و `/api/resilience/model-cooldowns` **اکنون به احراز هویت مدیریتی نیاز دارند** (commit `588a0333`). کلاینتهایی که پیشتر یک کلید API عادی را بدون محدودهٔ `manage` ارسال میکردند، پاسخ `403` دریافت میکنند. مهاجرت: یا از طریق داشبورد API Keys محدودهٔ `manage` را به کلید اختصاص دهید، یا از یک نشست واردشده در داشبورد استفاده کنید.

## تغییر رفتار — v3.8.2

`/api/mcp/*` (سرور راه دور MCP) همچنان بهصورت پیشفرض LOCAL_ONLY است، اما اکنون درخواستهای غیر-loopback را زمانی میپذیرد که هدر `Authorization: Bearer <api-key>` دارای محدودهٔ `manage` باشد. این استثنا برای هر مسیر بهطور صریح از طریق `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` در `src/server/authz/routeGuard.ts` کنترل میشود؛ پیشوند همسطح LOCAL_ONLY یعنی `/api/cli-tools/runtime/*` عمداً قابل دور زدن نیست، زیرا میتواند زیرفرایندهای دلخواه را اجرا کند. درخواستهای ناشناس به `/api/mcp/*` از مبدأ غیر-loopback همچنان پاسخ `403 LOCAL_ONLY` دریافت میکنند — حالت پیشفرض برای هر مسیر جدید LOCAL_ONLY همچنان الزام سختگیرانهٔ loopback است. به [سطوح محافظ مسیر](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) مراجعه کنید.

## آزمایش

- آزمونهای واحد: `tests/unit/authz/` — `classify.test.ts`، `pipeline.test.ts`، `client-api-policy.test.ts`، `management-policy.test.ts`، `public-policy.test.ts`.
- فهرست مجاز عمومی: `tests/unit/public-api-routes.test.ts`.
- اجرای متمرکز: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## اشکال زدایی

خط لوله همیشه پاسخ ها را با موارد زیر نشان می دهد:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

برای درخواستهای احراز هویت، سرصفحههای درخواست بالادستی (کنترلکننده) نیز شامل موارد زیر است:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

در صورت دور زدن میانافزار `assertAuth(req, expectedClass)` در هندلرهای — استفاده کنید. در صورت دور زدن میانافزار `AuthzAssertionError` با کد `AUTHZ_NOT_INITIALIZED` پرتاب میکند (مفید برای گرفتن رگرسیونهای پیکربندی در آزمایشها).

## همچنین ببینید

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — نشانگر احراز هویت برای هر نقطه پایانی
- [COMPLIANCE.md](../security/COMPLIANCE.md) — گزارش حسابرسی برای رویدادهای احراز هویت
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — سه فضای نام دامنه و کاتالوگ دامنه ابزار MCP
- منبع: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
