# Authorization Guide (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **מקור האמת:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute יש צינור הרשאות מודע למסלול שמסגר כל בקשת API. סיווג הוא** דטרמיניסטית** ו** כשל-סגור** — כל דבר שלא ניתן לסווג מסתיים כ- `MANAGEMENT` ודורש סשן או אסימון בדרגת ניהול. עמוד זה מסביר את המודל למהנדסים ששומרים על מסלולים או מתכננים נקודות קצה חדשות.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> מקור: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## שני מצבי אישור

### 1. מפתח API (נושא)

משמש עבור OpenAI/Anthropic/Gemini-compatible client APIs וכמה מסלולי ניהול כאשר למפתח יש את scope `manage`.

```
Authorization: Bearer <api-key>
```

מאומת על ידי `isValidApiKey()` / `extractApiKey()` ב- `src/sse/services/auth.ts` ומיוצא מחדש דרך `src/shared/utils/apiAuth.ts`. האימות מקבל גם את `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars כמפתחות מעבר מתמשכים (בעיה #1350).

### 2. הפעלת לוח המחוונים (cookie auth_token )

עבור דפי לוח מחוונים ופעולות אדמין.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

קובץ Cookie הוא הפעלה רק כאשר ה- JWT מאמת** ו** נושא `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). כל צרכן של קובצי ה-cookie (מגן מסלול של לוח המחוונים (`isDashboardSessionAuthenticated()`), רענון צינורות authz, לחיצת יד של WebSocket, שרת חי, `/api/settings/require-login`, `/api/auth/status`) עובר את העוזר הזה. JWTs אחרים החתומים עם `JWT_SECRET` קיימים — the Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` tokens עבור בעלי מפתח — והם לעולם לא סשנים (#13298).

מאומת על ידי `isDashboardSessionAuthenticated()` ב- `src/shared/utils/apiAuth.ts`. הצינור מרענן אוטומטית את ה- JWT כאשר נותרו לו פחות מ-7 ימים במהלך חייו של 30 יום.

סשן יכול להסתיים גם לפני ש-30 הימים שלו נגמרו, כי כל שרת עובר את `mintDashboardSessionToken` (זמן בעיה `iat` ו-id `jti`) והמאמת בודק שתי הגדרות: `sessionsValidAfter`, שהוגדרה על ידי שינוי סיסמה כך שכל הפעלה שהונפקה לפני שהוא מפסיק לאמת (הדפדפן ששינה את הסיסמה מקבל קובץ cookie טרי), ו- `revokedDashboardSessions`, שאליה ה- `POST /api/auth/logout` מוסיף ה- `jti`. הפעלות שנטבעו על ידי מהדורה ישנה יותר אינם נושאים אף אחת מהטענות והן נשארות בתוקף עד לשינוי הסיסמה הראשון. אם לא ניתן לקרוא את ההגדרות, ההפעלה אינה מהימנה.

חלק ממסלולי הניהול מקבלים** אוֹ** מצב: cookie OR `Bearer <key>` כאשר למפתח API יש את היקף `manage` (או `admin`). זה מה שמאפשר את זרימת העבודה "ניתנת להגדרה באמצעות שיחות API " שנוספה בגרסה 3.8.

#### שער כניסה אופציונלי OIDC (#6973)

התחברות לניהול של לוח המחוונים תומך גם ב-** הצטרפות** זרימת OIDC (OpenID Connect) לצד ברירת המחדל לכניסת סיסמת הכניסה לסיסמת — לעולם אינה מוסרת, אלא רק מתווספת:

- מושבת אלא אם כן `settings.oidcEnabled === true`** ו** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` כולם מוגדרים (Settings → Auth). `GET /api/auth/oidc/login` מחזיר `400` אחרת.
- `GET /api/auth/oidc/login` מגלה את ה- `authorization_endpoint` מה- `/.well-known/openid-configuration` של המנפיק (נופל בחזרה ל- `<issuer>/authorize`), בונה את ההפניה URI מהבקשה הנכנסת (`x-forwarded-proto` -aware), ומפנה ל- IdP עם `state` אקראי המאוחסן בעוגייה `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` מאמת את `state`, מחליף את קוד ההרשאה ומאמת את חתימת ה- ID token באמצעות JWKS של המנפיק (`jose`'s `createRemoteJWKSet`, cached per JWKS URI) עם בדיקות `issuer`/`audience`. כניסה ללוח המחוונים דורשת רשימת `oidcAllowedSubjects` לא ריקה, מדיניות `oidcAdmissionClaim` או שניהם. רשימת הנושאים תואמת `sub` או `email` רק כאשר `email_verified === true`. מדיניות התביעה האופציונלית לוקחת נתיב תביעה עם קוד מזהה מופרד (לדוגמה, `realm_access.roles`) ומערך של ערכים מקובלים; התביעה שנפתרה חייבת להיות מערך של מחרוזות המכילות לפחות ערך מקובל אחד. אם שתי המדיניות מוגדרות, שתיהן חייבות לעבור. תביעות Missing/malformed נכשלות נסגרו, וללא אף אחת מהמדיניות ה-callback מסרב להתחבר (`not_configured`). התצורות הקיימות בנושא נושא בלבד נמשכות ללא שינוי.
- Keycloak בדרך כלל ממפה את תפקידי הממלכה לאסימוני גישה, לא בהכרח לאסימוני ID. כדי לדרוש את תפקיד התחום `admin`, הגדר ממפה פרוטוקול עבור לקוח זה הכולל את `realm_access.roles`** אסימון ID** , ואז הגדר `oidcAdmissionClaim` ל- `{ "path": "realm_access.roles", "values": ["admin"] }`. בדוק את תביעת קוד המזהה בפועל עבור לקוח זה לפני הפעלת קבלה לתפקיד בלבד; היישום אינו קורא תפקידי אסימון גישה. סירוב אסימון בצד IdP יכול להשלים אך אינו מחליף בדיקה זו בצד האפליקציה.
- עם הצלחה, הוא יוצר את אותו `auth_token` JWT של 30 יום את בעיות הכניסה לסיסמה (`src/app/api/auth/login/route.ts`), בתוספת טענה של `oidc: true` שמסמנת כיצד ההפעלה נפתחה. שאר צינור ההפעלה של לוח המחוונים (רענון אוטומטי, דגלי קובצי Cookie) ללא שינוי. — OIDC רק מחליף את האופן שבו קובץ ה-cookie נטבע, לא את מה שהוא מעניק. כברירת מחדל, שינויים ב- IdP roles/groups אינם מבטלים הפעלות קיימות OmniRoute ; התנתקות, סיבוב סיסמה או תפוגה של הפעלה עדיין שולטים בחייהם. ראה [אימות מחדש של הפעלת OIDC](#oidc-session-revalidation) כדי לשנות זאת.
- כל הגדרת `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) היא ב- `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` עונה `400 PASSWORD_REQUIRED` אלא אם הגוף נושא את סיסמת הניהול כ- `currentPassword` (`401 PASSWORD_MISMATCH` כשהיא שגויה). `oidcDisablePasswordLogin` מסרב לסיסמה _login_ (`POST /api/auth/login`) אך שומר את ה-hash של הסיסמה המאוחסנת, ו-reauth עדיין בודק `currentPassword` נגדה.
- `corsOrigins` ו- `bruteForceProtection` נמצאים גם ב- `SECURITY_IMPACTING_SETTINGS_KEYS` : התרופפות מחלישה את הגנות ההתחברות, אז הם לוקחים את אותו `currentPassword` אישור מחדש (הלשונית Security מבקשת את זה) והייבוא JSON מפיל אותם.
- כל מפתח מדיניות אבטחה — ערכי `SECURITY_IMPACTING_SETTINGS_KEYS`, כל מפתח `oidc*` ומצב ההפעלה של לוח המחוונים — הוא** למפעיל בלבד** ב- `PATCH /api/settings`: מפתח API בטווח ניהול או אסימון גישה `oma_` מסורבים עם `403` גם כאשר הם שולחים את ה- `currentPassword` הנכון, והסירוב נבדק כ- `settings.update_failed` עם `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`). הגדרות רגילות (ערכת נושא, העדפות תצוגה) נשארות ניתנות לכתיבה עבור מפתח `manage` או אסימון גישה של `admin`. כל מוטציה של `/api/settings` עצמה (ושל `/api/settings/require-login`) זקוקה גם ל- `admin` access-token scope (`ADMIN_MUTATION_EXACT_PATHS` ב- `src/server/authz/accessScopes.ts`, התאמה מדויקת של נתיב); `GET` נשאר `read`, ושאר מסלולי המשנה `/api/settings/*` (פרוקסי, ברירות מחדל משולבות, כינויים של מודל, דחיסה, טיהורים...) שומרים על היקף `write` שהושק על ידי השיטה, מלבד פרוקסי שמקבל כתובת חדשה ושומר את האישור השמור שלו (`src/lib/api/savedCredentialAddress.ts`), שזקוק ל- `admin`.
- `POST /api/settings/import-json` מדלג על האישור מחדש, אז הוא מפיל כל מפתח ב- `IMPORT_STRIPPED_SETTINGS_KEYS` (אותו קובץ) לפני הכתיבה: הסיסמה וה- `currentPassword`, כל ערך `SECURITY_IMPACTING_SETTINGS_KEYS`, ומצב ההפעלה של לוח המחוונים (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). ייבוא גיבוי ישן יותר אינו יכול להחיות הפעלה ששינוי סיסמה או יציאה כבר הסתיימו.

#### אימות מחדש של הפעלת OIDC

`oidcSessionRevalidationMinutes` (ברירת מחדל `0` = כבוי, לכל היותר `1440`) גורם OmniRoute לשאול שוב את ספק הזהות אם הפעלת לוח המחוונים OIDC עשויה להימשך. `15` היא התחלה סבירה. הגדר אותו עם `PATCH /api/settings`. זה צריך `STORAGE_ENCRYPTION_KEY`; בלי אחד הבקשה נכשלת עם `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. הפעלות סיסמה ומפתחות ואסימוני OIDC ב- `/v1/*` אינם מושפעים.

**איך זה עובד.** בעת הכניסה אסימון הרענון מאוחסן בשרת, מוצפן, ברשומה של אותה הפעלה. זה אף פעם לא מוכנס לעוגייה, ביומן או בתגובת API. לאחר שהמרווח חלף, הבקשה הבאה מאדם המשתמש בלוח המחוונים מפעילה שיחת `grant_type=refresh_token` רגילה (`src/lib/auth/oidcSessionRevalidation.ts`). בקשות מקבילות חולקות שיחה אחת, ואסימון רענון מסובב נשמר לפני המשך ההפעלה.

| תשובת הספק                                                                  | תוֹצָאָה                                                                                                            |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| הצלחה, עם אסימון ID עבור אותו `iss` ו- `sub` שעוברים את כללי הקבלה          | הפגישה נמשכת                                                                                                     |
| הצלחה ללא אסימון ID                                                         | ההפעלה נמשכת אם רשימת ההיתרים הנוכחית עדיין תואמת לנושא או לדוא"ל המאומת שנשמר בכניסה;** תפקידים לא נבדקים שוב** |
| אסימון ID לא חוקי, משתמש אחר או משתמש שכבר לא עובר כניסה                    | הפגישה מסתיימת                                                                                                   |
| `invalid_grant`                                                             | הפגישה מסתיימת                                                                                                   |
| פסק זמן, שגיאת רשת, 5xx או שגיאה אחרת כגון `invalid_client` (סוד לקוח שגוי) | ניסו שוב בכל דקה; הפגישה מסתיימת לאחר 10 דקות נוספות                                                             |

הפעלה שהסתיימה נדחתה בכל מקום שבו עוגיה מתקבלת, ונבדקת כ- `auth.oidc.session_ended` עם `reason` ו- `sessionFingerprint`. כאשר שינוי הגדרות מסתיים מספר מפגשים בבת אחת, שורה אחת נושאת `count` שלהם במקום טביעת אצבע.

**עיכוב ביטול.** משתמש שהוסר אצל הספק יכול להמשיך להשתמש בלוח המחוונים עד לבדיקה הבאה, כך עד למרווח הזמן. אם לא ניתן להגיע לספק, או שהכרטיסייה היא רק סקר, המגבלה היא המרווח בתוספת 10 דקות. משך החיים הרגיל של ההפעלה עדיין תקף: מצב זה יכול לסיים רק הפעלה מוקדם יותר.

**מגבלות ותופעות לוואי:**

- **נדרש רענון אסימון.** אם הספק לא מחזיר אף אחד, הכניסה נכשלת עם `oidc_error=no_refresh_token` במקום לפתוח הפעלה שלא ניתן לבדוק. חלק מהספקים צריכים `offline_access` ב- `oidcScopes`. אסימון כזה עשוי להאריך ימים את סשן SSO של הספק עצמו, כך שיציאה לשם עשויה לא לסיים את סשן OmniRoute. הגדר `oidcSessionRevalidationMinutes` קצר יותר משך החיים של אסימון הרענון של הספק; אחרת כל צ'ק פוגש אסימון שפג תוקפו ומסיים את הפגישה.
- **תפקידים צריכים אסימון ID רענן.** OpenID Connect מאפשר לספק להשמיט אותו. אז סוף ההענקה עדיין מסומן ורשימת ההיתרים הנוכחית subject/verified-email מוחלת על הנושא והאימייל המאומת שנשמר בכניסה, אך לא מבחינים בתפקיד שהוסר. אסימון ID רענן שאין בו את התביעה או האימייל המאומת שכלל הקבלה שלך קורא לא עובר אותו, וההפעלה מסתיימת.
- **כרטיסיות סרק.** רענון יכול להיחשב כפעילות אצל הספק. רק פתיחת דף, או בקשה תוך דקה מכניסת מצביע או מקלדת, מפעילה אחד. לוח המחוונים מסמן קלט עם קובץ `omniroute_active` לזמן קצר, שאינו נותן דבר. לשונית שנותרה פתוחה ממשיכה להצביע, אך נדחתה לאחר המרווח בתוספת 10 דקות. כאשר האדם חוזר, הבדיקה מתבצעת אז והפגישה נמשכת אם היא עוברת. לאחר בדיקה שנכשלה המועד האחרון הוא סופי.
- **הפעלת המצב** מסיים מפגשי OIDC קיימים, מכיוון שאין להם אסימון רענון מאוחסן. להפעלות שנפתחות על ידי מהדורה ללא תכונה זו אין סימן `oidc` ולא ניתן להבחין בהן מלבד הפעלות סיסמה: הן נמשכות עד ליציאה, לשינוי סיסמה או לפקיעת תוקף. בזמן שאחד נשאר בשימוש, חידוש הפגישה ההזזה מזיז את תפוגה קדימה, אלא אם כן `DASHBOARD_SESSION_MAX_AGE_HOURS` מגדיר גבול מוחלט קצר יותר. שנה את סיסמת הניהול כדי לסיים אותם בבת אחת. הפעלת המצב נדחתה בזמן שהכניסה לסיסמה מושבתת, מכיוון שההפעלות הקיימות OIDC מסתיימות והכניסה הבאה תהיה תלויה בכך שהספק יחזיר אסימון רענון.
- **כיבוי המצב** מוחק את כל אסימוני הרענון המאוחסנים. יציאה, שינוי סיסמה וסיום הפעלה תמחק גם אותם. רשומה שפג תוקפו מוסרת בכתיבת הפגישה הבאה או בניקוי המתוכנן (כל 6 שעות), המוקדם מביניהם.
- **שינוי `oidcIssuer` או `oidcClientId`** מסיים את המפגשים המושפעים בבדיקה הבאה שלהם. האסימון לעולם לא נשלח לספק החדש.
- **שינוי סיסמת הניהול** מסשן OIDC מסמן את הדפדפן הזה גם כן. עליו להיכנס שוב דרך הספק.
- **היציאה היא מקומית.** הוא מוחק את האסימון המאוחסן אך אינו מבטל אותו אצל הספק.
- **גיבויים.** גיבוי מלא של מסד נתונים מכיל את האסימונים המוצפנים, כמו אישורים מאוחסנים אחרים. החלק JSON של ייצוא לא.

#### התחברות אופציונלית דו-גורמי TOTP (#16619)

נרשם מהגדרות → Security; כבוי עד שהמפעיל יפעיל אותו (`src/server/auth/dashboardMfa.ts`).

- **מה זה מכסה:** כניסה לסיסמא (`POST /api/auth/login`, שצריכה אז `POST /api/auth/mfa/verify`) ו- `omniroute connect` (`POST /api/cli/connect`, שמסרבת להחליף סיסמא בלבד ולוקחת את הקוד כ- `totp`).
- **מה זה לא מכסה:** כניסה OIDC / SSO (`/api/auth/oidc/callback`) לא מבקשת את OmniRoute TOTP. זה מסתמך על הגורם השני של ספק הזהות עצמו, אז אכוף MFA ב- IdP אם OIDC מופעל.
- **הִתאוֹשְׁשׁוּת** (מכשיר שאבד, לא נותרו קודי שחזור או גורם שלא ניתן עוד לאימות, למשל לאחר שינוי `STORAGE_ENCRYPTION_KEY` ):
  1. הפעל מחדש את השרת עם `OMNIROUTE_DISABLE_MFA=true`.
  2. במארח עצמו (loopback peer ו-loopback `Host`, כגון `http://localhost:20128`), היכנס עם הסיסמה. הגורם השני נדלג למקור זה בלבד; כל מקור אחר עדיין צריך את הקוד.
  3. בהגדרות → Security → Disable, הזינו את הסיסמה והשאירו את הקוד ריק. `POST /api/auth/mfa/disable` מקבל גוף ללא `code` רק בזמן שהמשתנה מוגדר והבקשה מגיעה מהמארח; הוא עדיין דורש את הפעלת לוח המחוונים ואת הסיסמה הנוכחית, והוא נבדק כ- `auth.mfa.disabled` עם `secondFactor: "recovery_switch"`.
  4. בטל את ההגדרה `OMNIROUTE_DISABLE_MFA`, הפעל מחדש והירשם שוב במידת הצורך.

## חוגי מסלול

`src/server/authz/types.ts` מגדיר שלושה מחלקות; כל מסלול שלא ניתן לסווג באופן דטרמיניסטי נופל בחזרה ל- `MANAGEMENT`.

| מַחלָקָה        | תֵאוּר                                                                                                                                                   | נדרש אישור                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `PUBLIC`     | מסלולים בטוחים במפורש — התחברות, התנתקות, סטטוס, בריאות, אתחול הצטרפות.                                                                                | אַף לֹא אֶחָד                                             |
| `CLIENT_API` | נקודות קצה המשרתות מודל — `/api/v1/*`, `/api/v1beta/*`, בתוספת כינויים `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | מפתח נושא כאשר דגל תכונת `REQUIRE_API_KEY` יעיל מופעל |
| `MANAGEMENT` | דפי לוח מחוונים, הגדרות, ספקים, מפתחות, אדמין ונקודות קצה אבחון.                                                                                       | סשן לוח המחוונים OR Bearer עם היקף `manage`           |

כמה פעולות `MANAGEMENT` הן** למפעיל בלבד** : מפתח `manage` אינו מספיק. ייצוא אישורים מאוחסנים (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), שחזור גיבוי על הנתונים החיים (`POST /api/db-backups/import` כולל `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), השמדת נקודות שחזור (`DELETE /api/db-backups` cleanup, ו- `PATCH /api/db-backups` מכיוון שהשמירה שהוא נמשך מונעת את הגיזום האוטומטי לאחר כל הפעלה של לוח המחוונים הניתן ל- log, או disqin של CLI המחוונים) הנפקת אסימון סינכרון (`POST /api/sync/tokens`) והטבעת אסימון גישה `admin` CLI (`POST /api/cli/tokens`) מחייבים הפעלה של לוח המחוונים או נושא CLI המקומי בכל מצב התחברות. מפתחות API בכל היקף ואסימוני גישה של `oma_` אינם אישורי מפעיל: הם מקבלים `403` בכל פעם שנדרש. הצ'ק מתקיים ב- `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). שינוי הגדרות ההתחברות הוא גם למפעיל בלבד: `POST /api/settings/require-login` (הגדר את סיסמת הניהול / החלפת `requireLogin`) מקבל רק את האישורים האלה ברגע שסיסמה קיימת — חלון האתחול של ההפעלה הראשונה (עדיין אין סיסמה) ללא שינוי — והפעלה של לוח המחוונים חייבת לשלוח `currentPassword` כדי להחליף את הסיסמה או לבטל את ההתחברות (`403` כאשר היא חסרה כ- `settings.update_failed`, או ביקורת היא חסרה). ה- CLI המקומי ומופע עם כניסה מושבתת שומרים על נתיב השחזור ועשויים להגדיר סיסמה בלעדיו, מכיוון ששניהם קשורים למארח שבבעלותו ספריית הנתונים.

סיסמה חדשה מסיימת את הפעלות לוח המחוונים ואת אסימוני הסנכרון שהונפקו לפניה. שחזור גיבוי ישן יותר מחזיר את הסיסמה, ההפעלות ואסימוני הסנכרון כפי שהיו בעת יצירתו.

## צינור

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

כותרות פנימיות מהימנות (מוגדרות ב- `src/server/authz/headers.ts`) הן** נשלל מבקשות נכנסות** לפני הסיווג לקוחות — אינם יכולים לאכלס מראש `x-omniroute-auth-*` כדי להתחזות לנושא.

### חוזי פוליסה

לכל כיתת מסלול יש מדיניות ב- `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — תמיד מחזיר את `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — מחלץ Bearer, מאמת באמצעות `validateApiKey()`. עובר לאנונימי רק כאשר דגל התכונה היעיל `REQUIRE_API_KEY` מושבת. הדגל האפקטיבי נפתר באמצעות `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) כך שדגמי תכונות של לוח המחוונים ומשתני סביבה שולטים `/api/v1/*`, `/api/v1beta/*` וכינויים באופן עקבי; כשלי פותר נכשל סגור. מאפשר בקשות הפעלה של לוח המחוונים במסלולי API של הלקוח (כולל `/api/v1/models`, המשמש את קטלוג הדגמים של לוח המחוונים). כאשר Entra ID SSO מופעלת, Bearer שהוא מבחינה מבנית אסימון Entra (שלושה מקטעי base64url, `RS*` alg, `kid`) מטופל על ידי ענף SSO** לִפנֵי** `validateApiKey()` ופסק הדין שלו הוא סופי — הוא לעולם לא נופל לנתיב מפתח ה-API או לסניף השפל לאנונימי, כך שהפסקת ספק זהות לא יכולה להפוך לגישה פתוחה. מפתחות API סטטיים אינם מושפעים. ראה [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — מקבל הפעלה של לוח המחוונים, בקשות פנימיות לסנכרון מודל (מתואמות ל- `/api/providers/[name]/(sync-models|models)`), או מדלג לחלוטין אם `isAuthRequired()` מחזיר false. מחזירה 403 (`AUTH_001`) כאשר אסימון נושא קיים אך לא חוקי, 401 אחרת. אוכפת גם את שכבות השמירה על המסלול (LOCAL_ONLY / ALWAYS_PROTECTED) לפני כל סניף סמכות — ראה [שכבות משמר המסלולים](../security/ROUTE_GUARD_TIERS.md). ניתן לגשת לנתיבי LOCAL_ONLY ב- `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (היום: `/api/mcp/`) ללא-loopback כאשר מקש ה-Bearer נושא את היקף `manage`/`admin` או טווח `mcp:connect` הצר (`hasMcpConnectOrManageScope`), או עם הפעלה של לוח מחוונים מאומת; כל שאר הנתיבים LOCAL_ONLY נשארים ללא קשר להיקף.

פוליסה מוצלחת מחזירה `AuthSubject` עם `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. מטפלים במורד הזרם יכולים לקרוא אותו באמצעות `assertAuth(request, "CLIENT_API")` ב- `src/server/authz/assertAuth.ts` במקום להפעיל מחדש את לוגיקה של אישור.

## רשימת נתיבים ציבוריים

`src/shared/constants/publicApiRoutes.ts` היא רשימת ההיתרים המפורשת:

הרשימה מחולקת לפי **תבנית**, והחלוקה הזו קריטית (GHSA-74g9-q8f6-793h): קידומת מותאמת באמצעות
`startsWith()`, ולכן היא תואמת גם לכל נתיב סמוך שחולק איתה את התווים הפותחים.
`/api/usage/om-usage` כקידומת שסומנה `/api/usage/om-usage<anything>` כ־PUBLIC, ו-Next מפענח
זאת אל `/api/usage/[connectionId]` — מטפל ללא אימות משלו.

```ts
// תתי־עצים אמיתיים. כל רשומה חייבת להסתיים ב־"/" (נבדק באמצעות בדיקת יחידה).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // מטופל כ־CLIENT_API ב־classify, ולא כ"ציבורי ללא אימות"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// נתיבים יחידים, מותאמים באופן מדויק (עם או בלי לוכסן בסוף).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // שלב 2 של ההתחברות עבור TOTP בהצטרפות מרצון; דורש את קובץ ה־cookie של המתנה ל־MFA
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// נתיבים יחידים לקריאה בלבד שמקבלים גם את ההקלה במקור CORS.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// נתיב יחיד לקריאה בלבד ללא ההקלה במקור CORS.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

נתיבים לקריאה בלבד הם ציבוריים **רק** עבור שיטות בטוחות. הערה: `classifyRoute()` מוציא את `/api/v1/*` ואת `/api/v1beta/*` ממסלול ה־PUBLIC החלופי — אלה תמיד `CLIENT_API`, ולכן מדיניות מפתח ה־Bearer עדיין חלה.

## הוספת נתיב חדש

### תבנית 1 — נקודת קצה ציבורית של API ללקוח (אימות Bearer)

נתיבים תחת `/api/v1/` ו-`/api/v1beta/` מסווגים אוטומטית כ-`CLIENT_API`. שכבת התווך אוכפת את בדיקת ה-Bearer; מטפלי הנתיבים אינם צריכים לבצע אותה מחדש, אך יכולים לקרוא את הזהות אם הדבר שימושי.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... לוגיקת המטפל
}
```

### תבנית 2 — נקודת קצה לניהול (הפעלה או Bearer + הרשאת ניהול)

השתמשו ב-`requireManagementAuth()` מתוך `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... לוגיקת המטפל
}
```

`requireManagementAuth()` מחזירה `null` במקרה של הצלחה, או `Response` עם שגיאת JSON:

- 401 `AUTH_001` "נדרש אימות" — אין פרטי אימות כלל
- 403 — Bearer לא תקין **או** Bearer קיים, אך למפתח חסר ההיקף `manage` / `admin`

`hasManageScope(scopes)` מחזירה true עבור `"manage"` או `"admin"`.

### תבנית 3 — הוספה לרשימת ההיתרים הציבורית

בחרו את הקבוצה לפי המבנה, ולא לפי הנוחות. נתיב יחיד נכנס ל-`PUBLIC_API_ROUTES_EXACT` (או ל-`PUBLIC_READONLY_CORS_API_ROUTES` אם הוא מיועד ל-GET בלבד); רק תת-עץ אמיתי נכנס ל-`PUBLIC_API_ROUTE_PREFIXES`, והוא **חייב להסתיים ב-`/`**. הוספת נתיב יחיד לרשימת הקידומות הופכת לציבורי גם כל נתיב סמוך שחולק את התווים הפותחים שלו — כולל נתיבים אחים בעלי מקטע דינמי שיתווספו בהמשך (GHSA-74g9-q8f6-793h). עדכנו את בדיקות היחידה ב-`tests/unit/public-api-routes.test.ts`, ב-`tests/unit/authz/public-route-exact-match.test.ts` וב-`tests/unit/authz/classify.test.ts`.

## היקפים

שלושה מרחבי שמות. כל בודק קורא רק את המחרוזות שלו. זה לצד זה, כולל מדוע `manage` נכשל `scopeMatches` עבור `read:compression` ומדוע אסימון גישה של `read` אינו יכול `PATCH /api/keys/{id}`, הוא [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

מקשי API נושאים מערך `scopes` (מאוחסן כ- JSON ב- `api_keys.scopes`, ראה `src/lib/db/apiKeys.ts`).

### היקף ניהול

- `manage` / `admin` — `hasManageScope`. גישה נושאת למסלולי ניהול API.
- `mcp:connect`, `self:usage`, `self:account-quota` ו- `policy:bypass-provider-quota` הם היקפי התאמה מדויקת מתווספים. הם יושבים מחוץ `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` פותח רק את ה- `/api/mcp/` non-loopback carve-out.

### היקפי כלי MCP

כללי קטלוג והתאמה (מחרוזת זהה, או היקף מוענק המסתיים ב- `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` ב- `src/shared/constants/mcpScopes.ts` הוא קבוצת המשנה המקורית שהוקלדה, לא הקטלוג המלא הזה. האכיפה פועלת ב- `open-sse/mcp-server/scopeEnforcement.ts` לאחר ש- `resolveCallerScopeContext()` פותר היקפים מ- MCP auth info, request metadata או `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` מפעיל אותו באופן גלובלי (ברירת מחדל `false`), אבל הוא תמיד נאכף עבור מתקשר HTTP/SSE שמפתח API שלו חסר `manage`/`admin` (ראה `shouldForceScopeEnforcement()` ב- `open-sse/mcp-server/scopeEnforcement.ts`), ללא קשר לדגל.

### היקפי אסימון גישה

`read` / `write` / `admin` על אסימוני `oma_live_…`, מדורג לפי `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). דירוג זה חל על האישורים של אסימון הגישה בלבד. ראה [אימות ניהול](../guides/MANAGEMENT-AUTH.md).

## מתג דרישת אימות

`isAuthRequired()` ב־`src/shared/utils/apiAuth.ts` קובע אם נאכף אימות כלשהו עבור בקשה:

- `settings.requireLogin === false` → האימות מושבת באופן גלובלי, למעט רמת ההגנה שתמיד מופעלת
  (ראו [רמות שומרי הנתיבים](../security/ROUTE_GUARD_TIERS.md)) ולמעט הקריאות שמנפיקות פרטי
  זיהוי שהוא מקבל, אשר דורשות את אותם פרטי זיהוי כמו כאשר הכניסה מופעלת: הנפקת אסימוני סנכרון,
  יצירת אסימוני גישה של CLI בכל היקף, ויצירת מפתח API עם היקף `manage`/`admin`,
  הענקת היקף זה למפתח, או יצירה מחדש או חשיפה של מפתח כזה
  (`requireCredentialForManagementScopedKey()` ב־`src/lib/api/requireManagementAuth.ts`).
  מפתחות המיועדים להסיק בלבד נשארים פתוחים. כתיבה של דגל תכונה מוגן (`REQUIRE_API_KEY`, דגלי
  האבטחה האחרים ודגלי SSRF / TLS / היקף MCP / ארגז חול המפורטים ב־
  [דגלי תכונות](../reference/FEATURE_FLAGS.md#rest-api)) ושמירת הגדרות מיסוך ה־PII
  (`PUT /api/settings/pii`) עדיין דורשות פרטי זיהוי.
- לא הוגדרה סיסמה **וגם** אין משתנה סביבה `INITIAL_PASSWORD` → מצב האתחול מאפשר את אשף
  ההצטרפות ואת הבקשות דרך loopback, אך בקשות מרשת חשופה עדיין דורשות פרטי זיהוי. חריגה: כתיבה
  של דגל תכונה מוגן ושמירת הגדרות מיסוך ה־PII (`PUT /api/settings/pii`) דורשות פרטי זיהוי גם
  דרך loopback, ולכן loopback לבדו אינו מספיק במקרים אלה.
- כל שגיאת DB → הבקשה נכשלת באופן סגור כברירת מחדל (מאובטח כברירת מחדל).

אכיפת מפתחות API של הלקוח משתמשת ב־`isRequireApiKeyEnabled()` ב־`src/shared/utils/featureFlags.ts`,
ולא בקריאה ישירה אל `process.env.REQUIRE_API_KEY`. הדבר חשוב למופעים שנפרסו: שינוי
`REQUIRE_API_KEY` ב־Dashboard → Feature Flags מאחסן עקיפה ב־DB ומשפיע מיד על
`/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` ועל בדיקות
אימות API אחרות של הלקוח המשתמשות באותו עוזר. אם לא ניתן לקרוא את מאגר דגלי התכונות,
אימות ה־API של הלקוח נכשל באופן סגור ודורש מפתח.

## שינוי שובר תאימות — v3.8.0

נקודות הקצה `/api/v1/agents/tasks/*` ו-`/api/resilience/model-cooldowns` **דורשות כעת אימות ניהול** (commit `588a0333`). לקוחות ששלחו בעבר מפתח API רגיל ללא היקף ההרשאה `manage` מקבלים `403`. מיגרציה: יש להעניק למפתח את היקף ההרשאה `manage` בלוח הבקרה API Keys, או להשתמש בהפעלת Dashboard שבה המשתמש מחובר.

## שינוי התנהגות — v3.8.2

`/api/mcp/*` (שרת ה-MCP המרוחק) עדיין מוגדר כברירת מחדל כ-LOCAL_ONLY, אך כעת מקבל בקשות שאינן loopback כאשר הכותרת `Authorization: Bearer <api-key>` מכילה את היקף ההרשאה `manage`. החריגה נשלטת במפורש עבור כל נתיב באמצעות `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` שב-`src/server/authz/routeGuard.ts`; בכוונה לא ניתן לעקוף את תחילית ה-LOCAL_ONLY המקבילה `/api/cli-tools/runtime/*`, משום שהיא יכולה להפעיל תהליכי משנה שרירותיים. בקשות אנונימיות אל `/api/mcp/*` שאינן מ-loopback ממשיכות להחזיר `403 LOCAL_ONLY` — ברירת המחדל עבור כל נתיב LOCAL_ONLY חדש נותרת loopback בלבד באופן מחמיר. ראו [רמות הגנת נתיבים](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## בדיקות

- בדיקות יחידה: `tests/unit/authz/` — `classify.test.ts`,‏ `pipeline.test.ts`,‏ `client-api-policy.test.ts`,‏ `management-policy.test.ts`,‏ `public-policy.test.ts`.
- רשימת ההיתרים הציבורית: `tests/unit/public-api-routes.test.ts`.
- הרצה ממוקדת: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## איתור באגים

הצינור תמיד חותמת תגובות עם:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

עבור בקשות מאומתות, כותרות הבקשות במעלה הזרם (בצד המטפל) כוללות גם:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

השתמש `assertAuth(req, expectedClass)` בתוך המטפלים — זה זורק `AuthzAssertionError` עם קוד `AUTHZ_NOT_INITIALIZED` אם תוכנת האמצע הייתה עוקפת (מועיל לתפיסת רגרסיות תצורה בבדיקות).

## ראו גם

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — סמן אימות לכל נקודת קצה
- [COMPLIANCE.md](../security/COMPLIANCE.md) — יומן ביקורת לאירועי אימות
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — שלושה מרחבי שמות של היקפים וקטלוג היקף-כלי של MCP
- מקור: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
