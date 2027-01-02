# Authorization Guide (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **سچائی کا ماخذ:** `src/server/authz/`، `src/shared/constants/publicApiRoutes.ts`، `src/lib/api/requireManagementAuth.ts`، `src/shared/utils/apiAuth.ts`

OmniRoute پاس روٹ سے آگاہی کی اجازت دینے والی پائپ لائن ہے جو ہر API کی درخواست کو گیٹ کرتی ہے۔ درجہ بندی ہے۔** فیصلہ کن** اور** ناکام بند** — کوئی بھی چیز جس کی درجہ بندی نہیں کی جاسکتی ہے وہ `MANAGEMENT` کے طور پر ختم ہوتی ہے اور سیشن یا مینجمنٹ گریڈ ٹوکن کا مطالبہ کرتی ہے۔ یہ صفحہ راستوں کو برقرار رکھنے یا نئے اختتامی مقامات کو ڈیزائن کرنے والے انجینئرز کے ماڈل کی وضاحت کرتا ہے۔

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> ماخذ: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## دو آتھ موڈز

### 1. API کلید (بردار)

OpenAI/Anthropic/Gemini-compatible کلائنٹ APIs اور کچھ انتظامی راستوں کے لیے استعمال کیا جاتا ہے جب کلید میں `manage` گنجائش ہو۔

```
Authorization: Bearer <api-key>
```

`isValidApiKey()` / `extractApiKey()` کے ذریعے `src/sse/services/auth.ts` میں تصدیق شدہ اور `src/shared/utils/apiAuth.ts` کے ذریعے دوبارہ برآمد کیا گیا۔ توثیق کنندہ `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars کو بھی مستقل پاس تھرو کیز (مسئلہ #1350) کے طور پر قبول کرتا ہے۔

### 2. ڈیش بورڈ سیشن (auth_token کوکی)

ڈیش بورڈ پیجز اور ایڈمن آپریشنز کے لیے۔

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

کوکی صرف اس وقت سیشن ہے جب JWT تصدیق کرتا ہے۔** اور** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) لے جاتا ہے۔ کوکی (ڈیش بورڈ روٹ گارڈ (`isDashboardSessionAuthenticated()`)، authz پائپ لائن ریفریش، WebSocket ہینڈ شیک، لائیو سرور، `/api/settings/require-login`، `/api/auth/status`) کا ہر صارف اس مددگار سے گزرتا ہے۔ `JWT_SECRET` کے ساتھ دستخط شدہ دیگر JWTs موجود ہیں — the Cursor CLI پاس تھرو mints — ہولڈرز کے لیے `iss "omniroute" / aud "cursor-cli"` ٹوکن ہیں اور یہ کبھی بھی سیشن نہیں ہوتے (#13298)۔

`src/shared/utils/apiAuth.ts` میں `isDashboardSessionAuthenticated()` کے ذریعے تصدیق شدہ۔ جب اس کی 30 دن کی زندگی میں 7 دن سے کم باقی رہ جائے تو پائپ لائن JWT کو خود بخود تازہ کر دیتی ہے۔

ایک سیشن اس کے 30 دن ختم ہونے سے پہلے بھی ختم ہو سکتا ہے، کیونکہ ہر منٹر `mintDashboardSessionToken` (مسئلہ کا وقت `iat` اور ایک id `jti`) سے گزرتا ہے اور تصدیق کنندہ دو سیٹنگز چیک کرتا ہے: `sessionsValidAfter`، پاس ورڈ کی تبدیلی کے ذریعے سیٹ کیا جاتا ہے اس لیے ہر سیشن کی تصدیق بند ہونے سے پہلے جاری کیا جاتا ہے (پاس ورڈ کو تبدیل کرنے والے `POST /api/auth/logout` ایک تازہ کوکی ملتی ہے)، اور `revokedDashboardSessions`' سیشن کو سائن آؤٹ کرنے کے لیے۔ `jti` ایک پرانی ریلیز کے ذریعے بنائے گئے سیشنز میں کوئی دعویٰ نہیں ہوتا اور پہلے پاس ورڈ کی تبدیلی تک درست رہتے ہیں۔ اگر ترتیبات کو نہیں پڑھا جا سکتا ہے، تو سیشن پر بھروسہ نہیں کیا جاتا ہے۔

کچھ انتظامی راستے قبول کرتے ہیں۔** یا تو** موڈ: کوکی OR `Bearer <key>` جب API کلید میں `manage` (یا `admin`) گنجائش ہو۔ یہ وہی ہے جو v3.8 میں شامل " API کالز کے ذریعے قابل ترتیب" ورک فلو کو قابل بناتا ہے۔

#### اختیاری OIDC لاگ ان گیٹ (#6973)

ڈیش بورڈ ایڈمن لاگ ان بھی سپورٹ کرتا ہے۔** آپٹ ان** OIDC (OpenID Connect) پہلے سے طے شدہ پاس ورڈ لاگ ان کے ساتھ بہاؤ — پاس ورڈ لاگ ان کو کبھی نہیں ہٹایا جاتا ہے، صرف اضافی:

- غیر فعال ہے جب تک کہ `settings.oidcEnabled === true` نہ ہو۔** اور** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` سبھی کنفیگرڈ ہیں (ترتیبات → Auth)۔ `GET /api/auth/oidc/login` دوسری صورت میں `400` لوٹاتا ہے۔
- `GET /api/auth/oidc/login` جاری کنندہ کے `/.well-known/openid-configuration` سے `authorization_endpoint` دریافت کرتا ہے (واپس `<issuer>/authorize` پر آتا ہے)، آنے والی درخواست (`x-forwarded-proto` -aware) سے ری ڈائریکٹ URI بناتا ہے، اور `httpOnly` `oidc_state` کوکی میں ذخیرہ شدہ بے ترتیب `state` کے ساتھ IdP کو ری ڈائریکٹ کرتا ہے۔
- `GET /api/auth/oidc/callback` `state` کی توثیق کرتا ہے، اجازت کے کوڈ کا تبادلہ کرتا ہے، اور `issuer`/`audience` چیک کے ساتھ جاری کنندہ کے JWKS (`jose`'s `createRemoteJWKSet`، کیشڈ فی JWKS URI) کے ذریعے ID ٹوکن کے دستخط کی تصدیق کرتا ہے۔ ڈیش بورڈ میں داخلے کے لیے `oidcAllowedSubjects` فہرست، ایک `oidcAdmissionClaim` پالیسی، یا دونوں کی ضرورت ہوتی ہے۔ موضوع کی فہرست صرف `sub` یا `email` سے ملتی ہے جب `email_verified === true`۔ اختیاری دعوے کی پالیسی ڈاٹ سے الگ کردہ ID ٹوکن کلیم پاتھ (مثال کے طور پر `realm_access.roles`) اور قبول شدہ اقدار کی ایک صف لیتی ہے۔ حل شدہ دعوی کم از کم ایک قبول شدہ قدر پر مشتمل تاروں کی ایک صف ہونی چاہیے۔ اگر دونوں پالیسیاں ترتیب دی گئی ہیں، تو دونوں کو پاس ہونا چاہیے۔ Missing/malformed کے دعوے ناکام ہو جاتے ہیں، اور بغیر کسی پالیسی کے کال بیک لاگ ان (`not_configured`) سے انکار کر دیتا ہے۔ صرف موضوع کی موجودہ کنفیگریشنز بغیر تبدیلی کے جاری ہیں۔
- کی کلوک عام طور پر دائرے کے کرداروں کو رسائی ٹوکن میں نقشہ بناتا ہے، ضروری نہیں کہ ID ٹوکنز ہوں۔ ریئل رول `admin` کی ضرورت کے لیے، اس کلائنٹ کے لیے ایک پروٹوکول میپر تشکیل دیں جس میں اس میں `realm_access.roles` شامل ہو**ID ٹوکن** ، پھر `oidcAdmissionClaim` کو `{ "path": "realm_access.roles", "values": ["admin"] }` پر سیٹ کریں۔ صرف رول داخلہ کو فعال کرنے سے پہلے اس کلائنٹ کے لیے اصل ID ٹوکن کا دعویٰ چیک کریں۔ ایپلیکیشن رسائی ٹوکن رولز کو نہیں پڑھتی ہے۔ آئی ڈی پی سائیڈ ٹوکن سے انکار ضمیمہ کر سکتا ہے لیکن اس ایپلیکیشن سائیڈ چیک کو تبدیل نہیں کرتا ہے۔
- کامیابی پر یہ وہی 30 دن کے `auth_token` JWT پاس ورڈ لاگ ان ایشوز (`src/app/api/auth/login/route.ts`) کے علاوہ ایک `oidc: true` دعویٰ کرتا ہے جو اس بات کی نشاندہی کرتا ہے کہ سیشن کیسے کھولا گیا تھا۔ ڈیش بورڈ سیشن کی بقیہ پائپ لائن (آٹو ریفریش، کوکی فلیگ) میں کوئی تبدیلی نہیں کی گئی — OIDC صرف اس بات کی جگہ لیتا ہے کہ کوکی کو کس طرح مائنٹ کیا جاتا ہے، نہ کہ اسے کیا دیا جاتا ہے۔ پہلے سے طے شدہ طور پر، IdP roles/groups میں تبدیلیاں موجودہ OmniRoute سیشنز کو باطل نہیں کرتی ہیں۔ لاگ آؤٹ، پاس ورڈ کی گردش، یا سیشن کی میعاد ختم ہونے پر اب بھی ان کی زندگی کا انتظام ہے۔ اسے تبدیل کرنے کے لیے [OIDC سیشن کی توثیق](#oidc-session-revalidation) دیکھیں۔
- ہر `oidc*` ترتیب (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) میں ہے : `PATCH /api/settings` جواب دیتا ہے `400 PASSWORD_REQUIRED` جب تک کہ یہ باڈی پاس ورڈ کے طور پر غلط `currentPassword` ہو ( جب یہ باڈی پاس ورڈ کے طور پر غلط `401 PASSWORD_MISMATCH` ہو)۔ `oidcDisablePasswordLogin` پاس ورڈ _login_ (`POST /api/auth/login`) سے انکار کرتا ہے لیکن ذخیرہ شدہ پاس ورڈ ہیش رکھتا ہے، اور دوبارہ auth پھر بھی اس کے خلاف `currentPassword` چیک کرتا ہے۔
- `corsOrigins` اور `bruteForceProtection` بھی `SECURITY_IMPACTING_SETTINGS_KEYS` میں ہیں: ڈھیلا کرنا یا تو لاگ ان کے دفاع کو کمزور کر دیتا ہے، لہذا وہ وہی `currentPassword` دوبارہ تصنیف کرتے ہیں (سیکیورٹی ٹیب اس کے لیے پوچھتا ہے) اور JSON درآمد انہیں چھوڑ دیتا ہے۔
- ہر سیکیورٹی پالیسی کلید — the `SECURITY_IMPACTING_SETTINGS_KEYS` اندراجات، ہر `oidc*` کلید اور ڈیش بورڈ سیشن کی حالت — ہے** صرف آپریٹر** `PATCH /api/settings` پر: مینیج کے دائرہ کار والی API کلید یا `oma_` رسائی ٹوکن کو `403` کے ساتھ رد کر دیا جاتا ہے یہاں تک کہ جب یہ صحیح `currentPassword` بھیجتا ہے، اور انکار کا آڈٹ `reason: OPERATOR_REQUIRED` کے ساتھ `settings.update_failed` کے طور پر کیا جاتا ہے ( `src/lib/api/operatorCredential.ts` میں `requireOperatorCredential()` )۔ عام ترتیبات (تھیم، ڈسپلے کی ترجیحات) `manage` کلید یا `admin` رسائی ٹوکن کے لیے قابل تحریر رہتی ہیں۔ خود `/api/settings` کے ہر اتپریورتن (اور `/api/settings/require-login` کے) کو بھی `admin` رسائی ٹوکن اسکوپ (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`، exact-path match) کی ضرورت ہوتی ہے۔ `GET` `read` رہتا ہے، اور دیگر `/api/settings/*` ذیلی راستے (پراکسیز، کومبو ڈیفالٹس، ماڈل عرف، کمپریشن، پرجز…) طریقہ سے قیاس شدہ `write` دائرہ کار کو برقرار رکھتے ہیں، سوائے اس پراکسی کے جو ایک نیا پتہ حاصل کرتا ہے اور اس کی محفوظ کردہ اسناد (`src/lib/api/savedCredentialAddress.ts`) رکھتا ہے، جس کی ضرورت ہوتی ہے `admin`
- `POST /api/settings/import-json` اس دوبارہ تصنیف کو چھوڑ دیتا ہے، لہذا یہ لکھنے سے پہلے `IMPORT_STRIPPED_SETTINGS_KEYS` (ایک ہی فائل) میں ہر کلید کو چھوڑ دیتا ہے: پاس ورڈ اور `currentPassword`، ہر `SECURITY_IMPACTING_SETTINGS_KEYS` اندراج، اور ڈیش بورڈ سیشن کی حالت (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`)۔ اس لیے پرانے بیک اپ کو درآمد کرنا اس سیشن کو بحال نہیں کر سکتا جس میں پاس ورڈ کی تبدیلی یا سائن آؤٹ پہلے ہی ختم ہو چکا ہو۔

#### OIDC سیشن کی توثیق

`oidcSessionRevalidationMinutes` (پہلے سے طے شدہ `0` = بند، زیادہ سے زیادہ `1440`) OmniRoute شناخت فراہم کرنے والے سے دوبارہ پوچھتا ہے کہ آیا OIDC ڈیش بورڈ سیشن جاری رہ سکتا ہے۔ `15` ایک معقول آغاز ہے۔ اسے `PATCH /api/settings` کے ساتھ سیٹ کریں۔ اسے `STORAGE_ENCRYPTION_KEY` کی ضرورت ہے۔ ایک کے بغیر درخواست `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` کے ساتھ ناکام ہوجاتی ہے۔ `/v1/*` پر پاس ورڈ اور پاس کی سیشنز اور OIDC ٹوکنز متاثر نہیں ہوتے ہیں۔

**یہ کیسے کام کرتا ہے۔** سائن ان کرتے وقت ریفریش ٹوکن اس سیشن کے ریکارڈ میں سرور پر محفوظ کیا جاتا ہے، خفیہ کردہ۔ اسے کبھی بھی کوکی، لاگ یا API جواب میں نہیں ڈالا جاتا ہے۔ وقفہ گزر جانے کے بعد، ڈیش بورڈ استعمال کرنے والے شخص کی اگلی درخواست معیاری `grant_type=refresh_token` کال (`src/lib/auth/oidcSessionRevalidation.ts`) کو متحرک کرتی ہے۔ متوازی درخواستیں ایک کال کا اشتراک کرتی ہیں، اور سیشن جاری رہنے سے پہلے ایک گھمایا ہوا ریفریش ٹوکن محفوظ ہوجاتا ہے۔

| فراہم کنندہ کا جواب                                                                              | نتیجہ                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| کامیابی، اسی `iss` اور `sub` کے لیے ID ٹوکن کے ساتھ جو داخلے کے قوانین کو پاس کرتا ہے            | سیشن جاری ہے۔                                                                                                                                               |
| ID ٹوکن کے بغیر کامیابی                                                                          | سیشن جاری رہتا ہے اگر موجودہ اجازت کی فہرست اب بھی مضمون یا سائن ان پر محفوظ کردہ تصدیق شدہ ای میل سے مماثل ہے؛** کرداروں کی دوبارہ جانچ نہیں کی جاتی ہے۔** |
| ایک غلط ID ٹوکن، دوسرا صارف، یا ایسا صارف جو اب داخلہ پاس نہیں کرتا ہے۔                          | سیشن ختم ہوتا ہے۔                                                                                                                                           |
| `invalid_grant`                                                                                  | سیشن ختم ہوتا ہے۔                                                                                                                                           |
| ٹائم آؤٹ، نیٹ ورک کی خرابی، 5xx، یا کوئی اور خرابی جیسے `invalid_client` (ایک غلط کلائنٹ کا راز) | ہر منٹ دوبارہ کوشش کی؛ سیشن مزید 10 منٹ کے بعد ختم ہو جاتا ہے۔                                                                                              |

جہاں بھی کوکی کو قبول کیا جاتا ہے ایک ختم شدہ سیشن سے انکار کر دیا جاتا ہے، اور `auth.oidc.session_ended` کے ساتھ `reason` اور `sessionFingerprint` کے ساتھ آڈٹ کیا جاتا ہے۔ جب سیٹنگز میں تبدیلی ایک ساتھ کئی سیشنز ختم کر دیتی ہے، تو ایک قطار فنگر پرنٹ کے بجائے اپنی `count` رکھتی ہے۔

**منسوخی میں تاخیر۔** فراہم کنندہ پر ہٹایا گیا صارف اگلی جانچ تک ڈیش بورڈ کا استعمال جاری رکھ سکتا ہے، اس لیے وقفہ تک۔ اگر فراہم کنندہ تک نہیں پہنچ سکتا، یا ٹیب صرف پولنگ کر رہا ہے، تو حد وقفہ کے علاوہ 10 منٹ ہے۔ عام سیشن لائف ٹائم اب بھی لاگو ہوتا ہے: یہ موڈ صرف ایک سیشن پہلے ختم کر سکتا ہے۔

**حدود اور ضمنی اثرات:**

- **ریفریش ٹوکن درکار ہے۔** اگر فراہم کنندہ کوئی واپس نہیں کرتا ہے، تو سائن ان ایک سیشن کھولنے کے بجائے `oidc_error=no_refresh_token` کے ساتھ ناکام ہو جاتا ہے جسے چیک نہیں کیا جا سکتا۔ کچھ فراہم کنندگان کو `oidcScopes` میں `offline_access` ضرورت ہے۔ اس طرح کا ٹوکن فراہم کنندہ کے اپنے SSO سیشن کو ختم کر سکتا ہے، لہذا وہاں سائن آؤٹ کرنے سے OmniRoute سیشن ختم نہیں ہو سکتا۔ فراہم کنندہ کے ریفریش ٹوکن کی زندگی سے کم `oidcSessionRevalidationMinutes` سیٹ کریں۔ بصورت دیگر ہر چیک ایک ختم شدہ ٹوکن کو پورا کرتا ہے اور سیشن کو ختم کرتا ہے۔
- **کرداروں کے لیے ایک تازہ ترین ID ٹوکن کی ضرورت ہے۔** OpenID Connect ایک فراہم کنندہ کو اسے چھوڑنے دیتا ہے۔ پھر گرانٹ کے اختتام کی جانچ پڑتال کی جاتی ہے اور موجودہ subject/verified-email کی اجازت کی فہرست کو موضوع پر لاگو کیا جاتا ہے اور سائن ان پر محفوظ شدہ ای میل کی تصدیق کی جاتی ہے، لیکن ہٹائے گئے کردار کو نہیں دیکھا جاتا ہے۔ ایک تازہ شدہ ID ٹوکن جس میں دعوی یا تصدیق شدہ ای میل کی کمی ہے جو آپ کے داخلہ کے اصول کو پڑھتا ہے اسے پاس نہیں کرتا ہے، اور سیشن ختم ہو جاتا ہے۔
- **بیکار ٹیبز۔** ریفریش کو فراہم کنندہ کی سرگرمی کے طور پر شمار کیا جا سکتا ہے۔ صرف ایک صفحہ کھولنا، یا پوائنٹر یا کی بورڈ ان پٹ کے ایک منٹ کے اندر ایک درخواست، ایک کو متحرک کرتی ہے۔ ڈیش بورڈ قلیل المدتی `omniroute_active` کوکی کے ساتھ ان پٹ کا اشارہ کرتا ہے، جو کچھ بھی نہیں دیتا ہے۔ کھلا چھوڑ دیا گیا ٹیب پولنگ جاری رکھتا ہے، لیکن وقفہ کے علاوہ 10 منٹ کے بعد انکار کر دیا جاتا ہے۔ جب وہ شخص واپس آجاتا ہے، تب چیک کیا جاتا ہے اور اگر یہ گزر جاتا ہے تو سیشن جاری رہتا ہے۔ ایک ناکام چیک کے بعد کہ آخری تاریخ آخری ہے۔
- **موڈ آن کر رہا ہے۔** موجودہ OIDC سیشنز کو ختم کرتا ہے، کیونکہ ان کے پاس کوئی ذخیرہ شدہ ریفریش ٹوکن نہیں ہے۔ اس خصوصیت کے بغیر ریلیز کے ذریعہ کھولے گئے سیشنز میں کوئی `oidc` نشان نہیں ہوتا ہے اور پاس ورڈ سیشن کے علاوہ انہیں نہیں بتایا جا سکتا: وہ سائن آؤٹ، پاس ورڈ کی تبدیلی یا ختم ہونے تک جاری رہتے ہیں۔ جبکہ ایک استعمال میں رکھا جاتا ہے، سلائیڈنگ سیشن کی تجدید اس کی میعاد ختم ہونے کو آگے بڑھاتی ہے، جب تک کہ `DASHBOARD_SESSION_MAX_AGE_HOURS` ایک مختصر مطلق حد متعین نہ کرے۔ انہیں ایک ساتھ ختم کرنے کے لیے انتظامی پاس ورڈ تبدیل کریں۔ پاس ورڈ سائن ان غیر فعال ہونے پر موڈ کو آن کرنے سے انکار کر دیا جاتا ہے، کیونکہ موجودہ OIDC سیشن ختم ہو جاتے ہیں اور اگلا سائن ان فراہم کنندہ پر انحصار کرے گا جو ریفریش ٹوکن واپس کرے گا۔
- **موڈ کو آف کرنا** تمام ذخیرہ شدہ ریفریش ٹوکنز کو حذف کرتا ہے۔ سائن آؤٹ، پاس ورڈ کی تبدیلی اور سیشن کے اختتام پر انہیں بھی حذف کر دیں۔ ایک میعاد ختم ہونے والے ریکارڈ کو اگلے سیشن لکھنے یا طے شدہ صفائی (ہر 6 گھنٹے بعد) میں ہٹا دیا جاتا ہے، جو بھی پہلے آئے۔
- **`oidcIssuer` یا `oidcClientId` کو تبدیل کرنا** متاثرہ سیشنوں کو ان کے اگلے چیک پر ختم کرتا ہے۔ ٹوکن کبھی بھی نئے فراہم کنندہ کو نہیں بھیجا جاتا ہے۔
- **انتظامی پاس ورڈ تبدیل کرنا** OIDC سیشن سے اس براؤزر کو بھی سائن آؤٹ کرتا ہے۔ اسے فراہم کنندہ کے ذریعے دوبارہ سائن ان کرنا ہوگا۔
- **سائن آؤٹ مقامی ہے۔** یہ ذخیرہ شدہ ٹوکن کو حذف کرتا ہے لیکن فراہم کنندہ پر اسے منسوخ نہیں کرتا ہے۔
- **بیک اپس۔** ایک مکمل ڈیٹا بیس بیک اپ میں دیگر ذخیرہ شدہ اسناد کی طرح خفیہ کردہ ٹوکنز ہوتے ہیں۔ برآمد کا JSON حصہ نہیں ہے۔

#### اختیاری TOTP ٹو فیکٹر لاگ ان (#16619)

سیٹنگز → سیکیورٹی سے اندراج؛ جب تک آپریٹر اسے آن نہیں کرتا (`src/server/auth/dashboardMfa.ts`)

- **یہ کیا احاطہ کرتا ہے:** پاس ورڈ لاگ ان (`POST /api/auth/login`، جس کے بعد `POST /api/auth/mfa/verify` کی ضرورت ہوتی ہے ) اور `omniroute connect` (`POST /api/cli/connect`، جو صرف پاس ورڈ کے تبادلے سے انکار کرتا ہے اور کوڈ کو `totp` کے طور پر لیتا ہے)۔
- **اس میں کیا شامل نہیں ہے:** OIDC / SSO سائن ان (`/api/auth/oidc/callback`) OmniRoute TOTP کے لئے نہیں پوچھتا ہے۔ یہ شناخت فراہم کرنے والے کے اپنے دوسرے عنصر پر انحصار کرتا ہے، لہذا اگر OIDC فعال ہو تو IdP میں MFA نافذ کریں۔
- **بازیابی۔** (گمشدہ ڈیوائس، کوئی ریکوری کوڈ نہیں بچا، یا کوئی ایسا عنصر جس کی مزید تصدیق نہیں ہو سکتی، مثال کے طور پر `STORAGE_ENCRYPTION_KEY` تبدیل ہونے کے بعد):
  1. `OMNIROUTE_DISABLE_MFA=true` کے ساتھ سرور کو دوبارہ شروع کریں۔
  2. میزبان پر ہی (loopback peer اور loopback `Host`، جیسے `http://localhost:20128`)، پاس ورڈ کے ساتھ سائن ان کریں۔ دوسرا عنصر صرف اس اصل کے لیے چھوڑ دیا گیا ہے۔ ہر دوسری اصل کو اب بھی کوڈ کی ضرورت ہے۔
  3. سیٹنگز → Security → ڈس ایبل میں، پاس ورڈ درج کریں اور کوڈ کو خالی چھوڑ دیں۔ `POST /api/auth/mfa/disable` صرف `code` کے بغیر کسی باڈی کو قبول کرتا ہے جب متغیر سیٹ ہو اور درخواست میزبان کی طرف سے آتی ہو۔ اسے اب بھی ڈیش بورڈ سیشن اور موجودہ پاس ورڈ کی ضرورت ہے، اور `secondFactor: "recovery_switch"` کے ساتھ `auth.mfa.disabled` بطور آڈٹ کیا جاتا ہے۔
  4. `OMNIROUTE_DISABLE_MFA` غیر سیٹ کریں، دوبارہ شروع کریں، اور اگر ضرورت ہو تو دوبارہ اندراج کریں۔

## روٹ کلاسز

`src/server/authz/types.ts` تین طبقات کی وضاحت کرتا ہے۔ کوئی بھی راستہ جس کی درجہ بندی قطعی طور پر نہیں کی جا سکتی وہ واپس `MANAGEMENT` پر آتا ہے۔

| کلاس         | تفصیل                                                                                                                                                             | تصدیق درکار ہے۔                                         |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `PUBLIC`     | واضح طور پر محفوظ راستے — لاگ ان، لاگ آؤٹ، اسٹیٹس، صحت، آن بورڈنگ بوٹسٹریپ۔                                                                                       | کوئی نہیں۔                                              |
| `CLIENT_API` | ماڈل پیش کرنے والے اختتامی پوائنٹس — `/api/v1/*`, `/api/v1beta/*`, علاوہ عرفی نام `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`۔ | بیئرر کلید جب مؤثر `REQUIRE_API_KEY` فیچر فلیگ فعال ہو۔ |
| `MANAGEMENT` | ڈیش بورڈ کے صفحات، ترتیبات، فراہم کنندگان، کلیدیں، منتظم اور تشخیصی اختتامی پوائنٹس۔                                                                              | ڈیش بورڈ سیشن OR بیئرر `manage` دائرہ کار کے ساتھ       |

`MANAGEMENT` چند اعمال یہ ہیں۔** صرف آپریٹر** : ایک `manage` کلید کافی نہیں ہے۔ ذخیرہ شدہ اسناد کو برآمد کرنا (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`) ، لائیو ڈیٹا پر بیک اپ بحال کرنا (`POST /api/db-backups/import` سمیت `dryRun=true`, `POST /api/db-backups` بحال کرنا id , `POST /api/settings/import-json`) ، بحالی پوائنٹس کو تباہ کرنا (`DELETE /api/db-backups` کلین اپ ، اور `PATCH /api/db-backups` کیونکہ برقرار رکھنے کی ضرورت ہوتی ہے ہر ایک مقامی سیشن کے بعد خود کار طریقے سے بیک اپ چلانے کی ضرورت ہوتی ہے ) CLI موضوع، یا لاگ ان غیر فعال ہے۔ ایک سنک ٹوکن (`POST /api/sync/tokens`) جاری کرنے اور `admin` CLI رسائی ٹوکن (`POST /api/cli/tokens`) کو منٹ کرنے کے لیے ہر لاگ ان موڈ میں ڈیش بورڈ سیشن یا مقامی CLI موضوع کی ضرورت ہوتی ہے۔ کسی بھی دائرہ کار کی API کیز اور `oma_` رسائی ٹوکن آپریٹر کی اسناد نہیں ہیں: جب بھی کسی کی ضرورت ہوتی ہے وہ `403` حاصل کرتے ہیں۔ چیک `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) میں رہتا ہے۔ لاگ ان سیٹنگز کو تبدیل کرنا صرف آپریٹر کے لیے بھی ہے: `POST /api/settings/require-login` (منیجمنٹ پاس ورڈ سیٹ کریں / ٹوگل `requireLogin`) صرف ان اسناد کو قبول کرتا ہے جب پاس ورڈ موجود ہوتا ہے — پہلی بار چلنے والی بوٹسٹریپ ونڈو (ابھی تک کوئی پاس ورڈ نہیں ہے) — کوئی تبدیلی نہیں کی گئی ہے اور ڈیش بورڈ سیشن کو `currentPassword` بھیجنا ضروری ہے تاکہ پاس ورڈ کو تبدیل کیا جا سکے یا لاگ ان کے طور پر غلط ہو جائے یا غلط لاگ ان ہو جائے `403` ) `settings.update_failed` لوکل CLI اور لاگ ان غیر فعال ہونے والی مثال ریکوری کا راستہ برقرار رکھتی ہے اور اس کے بغیر پاس ورڈ سیٹ کر سکتی ہے، کیونکہ دونوں اس میزبان کے پابند ہیں جو ڈیٹا ڈائرکٹری کا مالک ہے۔

ایک نیا پاس ورڈ ڈیش بورڈ سیشنز اور اس سے پہلے جاری کردہ سنک ٹوکن کو ختم کرتا ہے۔ پرانے بیک اپ کو بحال کرنے سے پاس ورڈ، سیشنز اور مطابقت پذیری کے ٹوکن واپس آتے ہیں جیسا کہ وہ بنائے گئے تھے۔

## پائپ لائن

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

قابل اعتماد اندرونی ہیڈر ( `src/server/authz/headers.ts` میں بیان کردہ) ہیں۔** آنے والی درخواستوں سے چھین لیا گیا۔** درجہ بندی سے پہلے — کلائنٹ کسی موضوع کی نقالی کرنے کے لیے `x-omniroute-auth-*` پہلے سے آباد نہیں کر سکتے۔

### پالیسی معاہدے

ہر روٹ کلاس کی `src/server/authz/policies/` میں ایک پالیسی ہوتی ہے:

- **`publicPolicy`** (`policies/public.ts`) — ہمیشہ `allow({ kind: "anonymous", id: "anonymous" })` لوٹاتا ہے۔
- **`clientApiPolicy`** (`policies/clientApi.ts`) — بیئرر کو نکالتا ہے، `validateApiKey()` کے ذریعے توثیق کرتا ہے۔ گمنام میں صرف اس وقت آتا ہے جب مؤثر `REQUIRE_API_KEY` خصوصیت کا جھنڈا غیر فعال ہو۔ مؤثر پرچم کو `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) کے ذریعے حل کیا جاتا ہے لہذا ڈیش بورڈ فیچر فلیگ اور ماحولیاتی متغیرات `/api/v1/*`، `/api/v1beta/*`، اور عرفی ناموں کو مستقل طور پر کنٹرول کرتے ہیں۔ حل کرنے کی ناکامیاں بند ہو جاتی ہیں۔ کلائنٹ API روٹس پر ڈیش بورڈ سیشن کی درخواستوں کی اجازت دیتا ہے (بشمول `/api/v1/models`، ڈیش بورڈ ماڈل کیٹلاگ کے ذریعے استعمال کیا جاتا ہے)۔ جب Entra ID SSO فعال کیا جاتا ہے، ایک بیئرر جو ساختی طور پر ایک Entra ٹوکن ہے (تین base64url سیگمنٹ، `RS*` alg، `kid`) SSO برانچ کے ذریعے ہینڈل کیا جاتا ہے۔** پہلے** `validateApiKey()` اور اس کا فیصلہ حتمی — ہے یہ کبھی بھی API-key پاتھ یا degrade-to-unonymous برانچ میں نہیں آتا، لہذا شناخت فراہم کرنے والے کی بندش کھلی رسائی نہیں بن سکتی۔ جامد API کیز غیر متاثر ہیں۔ [Entra ID SSO](../security/ENTRA_SSO.md) دیکھیں۔
- **`managementPolicy`** (`policies/management.ts`) — ڈیش بورڈ سیشن، اندرونی ماڈل کی مطابقت پذیری کی درخواستوں کو قبول کرتا ہے ( `/api/providers/[name]/(sync-models|models)` کے خلاف مماثل ہے)، یا اگر `isAuthRequired()` غلط لوٹتا ہے تو مکمل طور پر چھوڑ دیتا ہے۔ 403 (`AUTH_001`) واپس کرتا ہے جب بیئرر ٹوکن موجود ہو لیکن غلط ہو، ورنہ 401۔ روٹ گارڈ ٹائرز (LOCAL_ONLY / ALWAYS_PROTECTED) کو بھی نافذ کرتا ہے اس سے پہلے کہ کسی بھی auth برانچ — [روٹ گارڈ ٹائرز](../security/ROUTE_GUARD_TIERS.md) دیکھیں۔ `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (آج: `/api/mcp/`) میں LOCAL_ONLY راستوں تک نان لوپ بیک سے اس وقت رسائی حاصل کی جا سکتی ہے جب بیئرر کلید `manage`/`admin` دائرہ کار یا تنگ `mcp:connect` اسکوپ (`hasMcpConnectOrManageScope`)، یا ایک مستند ڈیش بورڈ سیشن کے ساتھ؛ دیگر تمام LOCAL_ONLY راستے دائرہ کار سے قطع نظر سخت-لوپ بیک رہتے ہیں۔

ایک کامیاب پالیسی `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` کے ساتھ `AuthSubject` واپس کرتی ہے۔ ڈاؤن اسٹریم ہینڈلرز اسے دوبارہ auth logic چلانے کے بجائے `src/server/authz/assertAuth.ts` میں `assertAuth(request, "CLIENT_API")` کے ذریعے پڑھ سکتے ہیں۔

## عوامی راستوں کی فہرست

`src/shared/constants/publicApiRoutes.ts` واضح اجازت دی گئی فہرست ہے:

فہرست کی طرف سے تقسیم کیا جاتا ہے** شکل** ، اور تقسیم بوجھ برداشت کرنے والی ہے (GHSA-74g9-q8f6-793h): ایک سابقہ `startsWith()` کے ساتھ مماثل ہے، لہذا یہ ہر ملحقہ راستے سے بھی میل کھاتا ہے جو اس کے اہم کرداروں کا اشتراک کرتا ہے۔ `/api/usage/om-usage` بطور سابقہ نشان زد `/api/usage/om-usage<anything>` PUBLIC، اور اگلا حل کرتا ہے کہ `/api/usage/[connectionId]` — ہینڈلر کو اس کی اپنی کوئی سند نہیں ہے۔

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

صرف پڑھنے کے راستے عوامی ہیں۔** صرف** محفوظ طریقوں کے لیے۔ نوٹ: `classifyRoute()` `/api/v1/*` اور `/api/v1beta/*` PUBLIC فال تھرو — سے خارج کرتا ہے وہ ہمیشہ `CLIENT_API` ہوتے ہیں لہذا Bearer-key پالیسی اب بھی لاگو ہوتی ہے۔

## نیا Route شامل کرنا

### طریقہ 1 — عوامی client API endpoint (Bearer-auth)

`/api/v1/` اور `/api/v1beta/` کے تحت routes خودکار طور پر `CLIENT_API` کے طور پر classify ہوتے ہیں۔ middleware، Bearer check نافذ کرتا ہے؛ route handlers کو اسے دوبارہ انجام دینے کی ضرورت نہیں، لیکن مفید ہونے کی صورت میں وہ subject پڑھ سکتے ہیں۔

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handler کی منطق
}
```

### طریقہ 2 — Management endpoint (session یا Bearer + manage)

`src/lib/api/requireManagementAuth.ts` سے `requireManagementAuth()` استعمال کریں:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handler کی منطق
}
```

کامیابی پر `requireManagementAuth()`، `null` واپس کرتا ہے، بصورت دیگر JSON error `Response`:

- 401 `AUTH_001` "توثیق درکار ہے" — کوئی credentials موجود نہیں
- 403 — غلط Bearer **یا** Bearer موجود ہے لیکن key کے پاس `manage` / `admin` scope نہیں

`hasManageScope(scopes)`، `"manage"` یا `"admin"` کے لیے true واپس کرتا ہے۔

### طریقہ 3 — عوامی اجازت فہرست میں شامل کرنا

set کا انتخاب سہولت کے بجائے ساخت کے لحاظ سے کریں۔ ایک route کو `PUBLIC_API_ROUTES_EXACT` میں رکھا جاتا ہے (یا صرف GET کے لیے `PUBLIC_READONLY_CORS_API_ROUTES` میں)؛ صرف حقیقی subtree کو `PUBLIC_API_ROUTE_PREFIXES` میں رکھا جاتا ہے، اور اس کا اختتام **لازماً `/` پر ہونا چاہیے**۔ prefix فہرست میں ایک منفرد route رکھنے سے ہر وہ متصل path بھی عوامی ہو جاتا ہے جس کے ابتدائی حروف یکساں ہوں — بشمول بعد میں شامل کیے جانے والے dynamic-segment siblings (GHSA-74g9-q8f6-793h)۔ `tests/unit/public-api-routes.test.ts`، `tests/unit/authz/public-route-exact-match.test.ts` اور `tests/unit/authz/classify.test.ts` میں unit tests اپ ڈیٹ کریں۔

## دائرہ کار

تین نام کی جگہیں۔ ہر چیکر صرف اس کے اپنے تار پڑھتا ہے۔ ساتھ ساتھ، بشمول `manage` `read:compression` کے لیے `scopeMatches` کیوں ناکام ہوتا ہے اور کیوں `read` رسائی ٹوکن `PATCH /api/keys/{id}` نہیں کر سکتا، [تین دائرہ کار نام کی جگہیں](../frameworks/MCP-SERVER.md#three-scope-namespaces) ہیں۔

API کیز ایک `scopes` صف رکھتی ہے ( `api_keys.scopes` میں JSON کے طور پر ذخیرہ کیا جاتا ہے، `src/lib/db/apiKeys.ts` دیکھیں)۔

### انتظامی دائرہ کار

- `manage` / `admin` — `hasManageScope` انتظام API راستوں تک بیئرر رسائی۔
- `mcp:connect`، `self:usage`، `self:account-quota`، اور `policy:bypass-provider-quota` اضافی عین مطابق مماثلت کے دائرہ کار ہیں۔ وہ `MANAGEMENT_API_KEY_SCOPES` بیٹھے ہیں . `mcp:connect` صرف `/api/mcp/` نان لوپ بیک کارو آؤٹ کو کھولتا ہے۔

### MCP ٹول اسکوپس

کیٹلاگ اور مماثلت کے اصول (ایک جیسی سٹرنگ، یا `*` پر ختم ہونے والا ایک عطا کردہ دائرہ کار): [MCP ٹول اسکوپس](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ۔ `src/shared/constants/mcpScopes.ts` میں `MCP_SCOPE_LIST` اصل ٹائپ شدہ سب سیٹ ہے، یہ مکمل کیٹلاگ نہیں۔ نفاذ `open-sse/mcp-server/scopeEnforcement.ts` میں چلتا ہے جب `resolveCallerScopeContext()` MCP auth معلومات، درخواست میٹا ڈیٹا، یا `OMNIROUTE_MCP_SCOPES` سے دائرہ کار کو حل کرتا ہے۔ `OMNIROUTE_MCP_ENFORCE_SCOPES=true` اسے عالمی سطح پر آن کرتا ہے (پہلے سے طے شدہ `false`)، لیکن یہ ہمیشہ ایک HTTP/SSE کالر کے لیے نافذ ہوتا ہے جس کی API کلید میں `manage`/`admin` کمی ہوتی ہے ( `open-sse/mcp-server/scopeEnforcement.ts` میں `shouldForceScopeEnforcement()` دیکھیں)، پرچم سے قطع نظر۔

### رسائی ٹوکن اسکوپس

`read` / `write` / `admin` `oma_live_…` ٹوکنز پر، `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) کے ذریعے درجہ بندی۔ یہ درجہ صرف رسائی ٹوکن اسناد پر لاگو ہوتا ہے۔ [انتظامی توثیق](../guides/MANAGEMENT-AUTH.md) دیکھیں۔

## توثیق مطلوبہ ٹوگل

`src/shared/utils/apiAuth.ts` میں `isAuthRequired()` فیصلہ کرتا ہے کہ آیا** کوئی بھی** auth ایک درخواست کے لیے نافذ ہے:

- `settings.requireLogin === false` → auth عالمی سطح پر غیر فعال ہے، سوائے ہمیشہ محفوظ درجے کے ( [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) دیکھیں) اور کالز جو اسے قبول کرتا ہے ایک سند فراہم کرتا ہے، جس کے لیے وہی سند کی ضرورت ہوتی ہے جیسے لاگ ان کے ساتھ: مطابقت پذیری ٹوکن جاری کرنا، CLI رسائی ٹوکنز کو کسی بھی دائرہ کار میں minting، اور `manage`/`admin` اسکوپ کے ساتھ API بنانا کسی کلید کو اس گنجائش فراہم کرنا، یا ایسی کلید کو دوبارہ تخلیق کرنا یا ظاہر کرنا (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`)۔ صرف تخمینہ کی چابیاں کھلی رہتی ہیں۔ ایک محفوظ فیچر فلیگ (`REQUIRE_API_KEY`، دیگر سیکیورٹی فلیگ، اور [فیچر فلیگ](../reference/FEATURE_FLAGS.md#rest-api) میں درج SSRF / TLS /MCP-scope/sandbox فلیگ) لکھنا اور PII ماسکنگ سیٹنگز (`PUT /api/settings/pii`) کو محفوظ کرنے کے لیے بھی ایک سند کی ضرورت رہتی ہے۔
- کوئی پاس ورڈ کنفیگر نہیں ہے۔** اور** no `INITIAL_PASSWORD` env var → بوٹسٹریپ موڈ آن بورڈنگ وزرڈ اور لوپ بیک کی درخواستوں کی اجازت دیتا ہے، لیکن بے نقاب نیٹ ورک کی درخواستوں کو ابھی بھی اسناد کی ضرورت ہے۔ استثناء: ایک محفوظ فیچر فلیگ لکھنے اور PII ماسکنگ سیٹنگز (`PUT /api/settings/pii`) کو محفوظ کرنے کے لیے لوپ بیک سے بھی ایک سند کی ضرورت ہوتی ہے، اس لیے وہاں خود لوپ بیک کافی نہیں ہے۔
- کوئی بھی DB ایرر → بند ہوجاتا ہے (بذریعہ ڈیفالٹ محفوظ)۔

کلائنٹ API کلیدی نفاذ `src/shared/utils/featureFlags.ts` میں `isRequireApiKeyEnabled()` استعمال کرتا ہے، براہ راست `process.env.REQUIRE_API_KEY` پڑھنے کا نہیں۔ یہ تعینات شدہ مثالوں کے لیے اہم ہے: ڈیش بورڈ → فیچر فلیگس میں `REQUIRE_API_KEY` کو ٹوگل کرنا DB اوور رائیڈ کو اسٹور کرتا ہے اور فوری طور پر `/v1/*`، `/v1beta/*`، `/models`، `/responses`، `/chat/completions`، `/codex/*`، اور اس مددگار کو شیئر کرنے والے دیگر کلائنٹ-API auth چیکس کو متاثر کرتا ہے۔ اگر فیچر فلیگ اسٹور کو پڑھا نہیں جا سکتا، تو کلائنٹ API auth بند ہو جاتا ہے اور اسے کلید کی ضرورت ہوتی ہے۔

## بریکنگ تبدیلی — v3.8.0

`/api/v1/agents/tasks/*` اور `/api/resilience/model-cooldowns` اینڈ پوائنٹس کو **اب مینجمنٹ توثیق درکار ہے** (کمیٹ `588a0333`)۔ پہلے `manage` اسکوپ کے بغیر عام API کی بھیجنے والے کلائنٹس کو `403` موصول ہوتا ہے۔ مائیگریشن: یا API Keys ڈیش بورڈ میں کی کو `manage` اسکوپ جاری کریں، یا لاگ اِن شدہ ڈیش بورڈ سیشن استعمال کریں۔

## طرزِ عمل میں تبدیلی — v3.8.2

`/api/mcp/*` (ریموٹ MCP سرور) اب بھی بطور ڈیفالٹ LOCAL_ONLY ہے، لیکن اب غیر لوپ بیک درخواستیں قبول کرتا ہے جب `Authorization: Bearer <api-key>` ہیڈر میں `manage` اسکوپ موجود ہو۔ اس استثنا کو `src/server/authz/routeGuard.ts` میں `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` کے ذریعے واضح طور پر ہر پاتھ کے لیے گیٹ کیا گیا ہے؛ اس سے ملتا جلتا LOCAL_ONLY پری فکس `/api/cli-tools/runtime/*` دانستہ طور پر بائی پاس نہیں کیا جا سکتا کیونکہ یہ من مانی ذیلی پروسیسز چلا سکتا ہے۔ غیر لوپ بیک سے `/api/mcp/*` کو بھیجی گئی گمنام درخواستیں بدستور `403 LOCAL_ONLY` واپس کرتی ہیں — کسی بھی نئے LOCAL_ONLY پاتھ کے لیے ڈیفالٹ سخت لوپ بیک ہی رہتا ہے۔ [روٹ گارڈ درجات](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) دیکھیں۔

## ٹیسٹنگ

- یونٹ ٹیسٹس: `tests/unit/authz/` — `classify.test.ts`، `pipeline.test.ts`، `client-api-policy.test.ts`، `management-policy.test.ts`، `public-policy.test.ts`۔
- عوامی اجازت فہرست: `tests/unit/public-api-routes.test.ts`۔
- مخصوص ٹیسٹ چلائیں: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`۔

## ڈیبگنگ

پائپ لائن ہمیشہ اس کے ساتھ جوابات پر مہر لگاتی ہے:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

تصدیق شدہ درخواستوں کے لیے اپ اسٹریم (ہینڈلر سائیڈ) درخواست کے ہیڈر میں بھی شامل ہیں:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

ہینڈلرز — کے اندر `assertAuth(req, expectedClass)` استعمال کریں اگر مڈل ویئر کو نظرانداز کیا گیا تھا تو یہ `AuthzAssertionError` کوڈ `AUTHZ_NOT_INITIALIZED` کے ساتھ پھینک دیتا ہے (ٹیسٹوں میں کنفیگریشن ریگریشنز کو پکڑنے میں مددگار)۔

## مزید دیکھیں

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ہر اینڈ پوائنٹ کے لیے auth مارکر
- [COMPLIANCE.md](../security/COMPLIANCE.md) — auth ایونٹس کے لیے آڈٹ لاگ
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — تین اسکوپ نیم اسپیسز اور MCP ٹول-اسکوپ کیٹلاگ
- ماخذ: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
