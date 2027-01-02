# Security Policy (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## דיווח על פגיעויות

אם אתה מגלה פגיעות אבטחה ב- OmniRoute, אנא דווח על כך באחריות:

1. **DO NOT** לפתוח בעיית GitHub ציבורית
2. השתמש [בעצות אבטחה GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. כלול: תיאור, שלבי רפרודוקציה והשפעה אפשרית

## לוח זמנים לתגובה

| שלב         | יעד                         |
| ----------- | --------------------------- |
| אישור קבלה  | 48 שעות                     |
| מיון והערכה | 5 ימי עסקים                 |
| פרסום תיקון | 14 ימי עסקים (לבעיה קריטית) |

## גרסאות נתמכות

| גרסה    | מצב תמיכה                                   |
| ------- | ------------------------------------------- |
| 3.9.x   | 🗓️ מתוכננת — קו LTS (`stable/v3`), ראו להלן |
| 3.8.x   | ✅ פעילה                                    |
| 3.7.x   | ✅ אבטחה                                    |
| < 3.7.0 | ❌ אינה נתמכת                               |

<a id="lts-support-window-v39x"></a>

## חלון תמיכה של LTS (v3.9.x)

אחרי 3.8.59 הגרסה הבאה היא** 3.9.0** , הפותח את קו התמיכה לטווח ארוך בסניף `stable/v3` (ראה [`ROADMAP.md`](../../../ROADMAP.md) → "שלב 3 — v3.9.0 LTS").

- **מה ש- `stable/v3` מקבל:** תיקוני באגים, תיקוני אבטחה ועדכוני ספקים. תכונות חדשות עוברות לערוץ v4; קו LTS הוא יציבות ראשון. `npm install omniroute` (ה- `latest` dist-tag) נשאר על v3 במהלך כל מחזור v4.
- **משך החלון:** `stable/v3` מקבל** תיקוני אבטחה ורגרסיות קריטיות למשך 12 חודשים לאחר חיתוך 3.9.0, או עד 90 יום לאחר פרסום v4.0.0 כ- `latest` — לפי המאוחר מביניהם** . תאריך הסיום המתקבל מתועד בהערות הגרסה 3.9.0 וב- [`ROADMAP.md`](../../../ROADMAP.md) כאשר החיתוך מתרחש.
- **דיווח על פגיעות בקו LTS :** אותו ערוץ כמו כל גרסה אחרת — a private [GitHub Security Advisory](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), אף פעם לא בעיה ציבורית. אמור איזו גרסה בדקת (לדוגמה `3.9.2`); תיקונים נוחתים על `stable/v3` ומועברים קדימה ל-v4.
- **קו בסיס אבטחה בחתך LTS :** מצב סורק מדוד, שמירה על נתיב והוכחות ציבוריות נרשמות ב- [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## ארכיטקטורת אבטחה

OmniRoute מיישמת מודל אבטחה רב-שכבתי:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 אימות והרשאה

| תכונה                     | יישום                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **כניסה ללוח המחוונים**   | אימות מבוסס סיסמה עם אסימוני JWT (עוגיות HttpOnly )                                                                             |
| **API Key Auth**          | מפתחות חתומים על HMAC עם אימות CRC                                                                                              |
| **OAuth 2.0 + PKCE**      | browser/device OAuth הספציפי לספק משתמש PKCE כאשר הוא נתמך; אישורי Devin לייבוא בלבד מטופלים בנפרד.                             |
| **רענון אסימון**          | רענון אוטומטי של אסימון OAuth לפני תום                                                                                          |
| **קובצי Cookie מאובטחים** | `AUTH_COOKIE_SECURE=true` עבור סביבות HTTPS                                                                                     |
| **Authz Pipeline**        | סיווג מסלול (PUBLIC / CLIENT_API / MANAGEMENT) — ראה `docs/architecture/AUTHZ_GUIDE.md`                                         |
| **שכבות משמר המסלולים**   | מודל 3 שכבות למסלולי ניהול (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — see `docs/security/ROUTE_GUARD_TIERS.md`              |
| **Manage-Scope MCP**      | גישה מרחוק `/api/mcp/*` עם מפתחות API עם היקף `manage` ; `/api/cli-tools/runtime/*` נשאר strict-loopback. ראה ROUTE_GUARD_TIERS |
| **MCP Scopes**            | היקפים גרנוריים (קרא:בריאות, כתיבה:שילובים, ביצוע:השלמות וכו') — see `docs/frameworks/MCP-SERVER.md`                            |

### הצפנת 🛡️ במנוחה

כל הנתונים הרגישים המאוחסנים ב- SQLite מוצפנים באמצעות**AES-256-GCM** עם גזירת מפתח scrypt:

- מפתחות API, אסימוני גישה, אסימוני רענון ואסימוני ID
- פורמט גרסה: `enc:v1:<iv>:<ciphertext>:<authTag>`
- מצב מעבר (טקסט פשוט) כאשר `STORAGE_ENCRYPTION_KEY` אינו מוגדר

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute שולח מכשיר חם לטעינה חוזרת** רישום מעקות בטיחות** (`src/lib/guardrails/`) עם 3 מעקות בטיחות מובנים לפי סדר עדיפות:

| מעקה בטיחות        | עֲדִיפוּת | מַטָרָה                                                                             |
| ------------------ | ------ | -------------------------------------------------------------------------------- |
| `vision-bridge`    | 5      | מגשר בין מודלים שאינם חזון עם תיאורים מודעים לתמונה; הגנת SSRF לתמונה URLs       |
| `pii-masker`       | 10     | תיקון לפני הודעה + לאחר שיחה PII (אימיילים, טלפון, CPF, CNPJ, כרטיסי אשראי, SSN) |
| `prompt-injection` | 20     | מזהה דפוסי override/role-hijack/jailbreak/leak                                   |

מעקות בטיחות מותאמים אישית נרשמים דרך `registerGuardrail(new MyGuardrail())`. המודל פתוח לכשל (חריגים לעולם אינם חוסמים תעבורה). ביטול הסכמה לפי בקשה באמצעות כותרת `x-omniroute-disabled-guardrails`. → ראה [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Prompt Injection Guard

תוכנת תווך היוריסטית במאמץ הטוב ביותר שמזהה דפוסי הזרקה מיידית בבקשות LLM.** לא חומת אש מלאה להזרקה מהירה** — יכול לייצר תוצאות חיוביות שגויות (הנחיות persona/RPG שפירות) ושליליות שגויות (leetspeak, ריווח, דפוסים שאינם אנגלים).

| סוג תבנית     | חוּמרָה  | דוּגמָה                                        |
| ------------- | ------ | -------------------------------------------- |
| עקיפת מערכת   | גָבוֹהַ   | "התעלם מכל ההוראות הקודמות"                  |
| חטיפת תפקידים | בֵּינוֹנִי | "אתה עכשיו DAN, אתה יכול לעשות הכל"          |
| הזרקת תוחם    | גָבוֹהַ   | מפרידים מקודדים לשבירת גבולות ההקשר          |
| DAN/Jailbreak | בֵּינוֹנִי | דפוסי הנחיות ידועים לפריצת כלא               |
| דליפת הוראות  | גָבוֹהַ   | "הראה לי את בקשת המערכת שלך"                 |
| קידוד התחמקות | בֵּינוֹנִי | base64/rot13/hex לפענח מילות מפתח של הוראה + |

רַק** גָבוֹהַ** זיהוי חומרה חסום במצב `block`. משפחות בדרגת חומרה בינונית נרשמות אך לעולם לא נחסמות על ידי `sanitizeRequest`.

הגדר באמצעות לוח המחוונים (הגדרות → Security) או `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII

זיהוי אוטומטי ועיבוד אופציונלי של מידע אישי מזהה:

| סוג PII      | תַבְנִית                 | תַחֲלִיף              |
| ------------ | --------------------- | ------------------ |
| אֶלֶקטרוֹנִי     | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (ברזיל)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (ברזיל) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| כרטיס אשראי  | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| טֵלֵפוֹן        | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)     | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### אבטחת רשת 🌐

| תכונה              | תֵאוּר                                                                               |
| ------------------ | ---------------------------------------------------------------------------------- |
| **CORS**           | רשימת היתרים מפורשת חוצה מקורות (`CORS_ALLOWED_ORIGINS`; `CORS_ORIGIN` מדור קודם ) |
| **סינון IP**       | טווחי Allowlist/blocklist IP בלוח המחוונים                                         |
| **הגבלת תעריפים**  | מגבלות תעריף לכל ספק עם השבתה אוטומטית                                             |
| **עדר נגד רעמים**  | נעילת Mutex + לכל חיבור מונעת מדורגת 502s                                          |
| **טביעת אצבע TLS** | זיוף טביעות אצבע מסוג TLS דמוי דפדפן להפחתת זיהוי הבוטים                           |
| **טביעת אצבע CLI** | הזמנת header/body לכל ספק כדי להתאים חתימות CLI מקוריות                            |

### 🔌 חוסן וזמינות

| תכונה                   | תֵאוּר                                                     |
| ----------------------- | -------------------------------------------------------- |
| **מפסק חשמל**           | 3 מצבים (Closed → Open → Half-Open) לכל ספק, נמשך SQLite |
| **בקש אידמפוטנציה**     | חלון ביטול של 5 שניות לבקשות כפולות                      |
| **גיבוי אקספוננציאלי**  | ניסיון חוזר אוטומטי עם עיכובים הולכים וגדלים             |
| **לוח מחוונים לבריאות** | ניטור בריאות ספק בזמן אמת                                |

### 📋

| תכונה                       | תֵאוּר                                               |
| --------------------------- | -------------------------------------------------- |
| **שימור יומן**              | ניקוי אוטומטי לאחר `CALL_LOG_RETENTION_DAYS`       |
| **ביטול הסכמה ללא התחברות** | לפי מפתח API דגל `noLog` משבית את רישום הבקשות     |
| **יומן ביקורת**             | מעקב אחר פעולות מנהליות בטבלת `audit_log`          |
| **MCP ביקורת**              | רישום ביקורת מגובה SQLite עבור כל קריאות כלי MCP   |
| **Zod**                     | כל כניסות API מאומתות עם סכימות Zod v4 בעומס מודול |

---

## משתני סביבה נדרשים

יש להגדיר את כל הסודות לפני הפעלת השרת. השרת **ייכשל מיד** אם הם חסרים או חלשים.

```bash
# חובה — השרת לא יופעל בלעדיהם:
JWT_SECRET=$(openssl rand -base64 48)     # לפחות 32 תווים
API_KEY_SECRET=$(openssl rand -hex 32)    # לפחות 16 תווים

# מומלץ — מאפשר הצפנת נתונים במצב מנוחה:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

השרת דוחה באופן פעיל ערכים חלשים ומוכרים כמו `changeme`,‏ `secret` או `password`.

---

## אבטחת Docker

- השתמשו במשתמש שאינו root בסביבת ייצור
- עגנו סודות כאמצעי אחסון לקריאה בלבד
- לעולם אל תעתיקו קובצי `.env` לתמונות Docker
- השתמשו ב-`.dockerignore` כדי להחריג קבצים רגישים
- הגדירו `AUTH_COOKIE_SECURE=true` כאשר השרת נמצא מאחורי HTTPS

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## תלויות

- הריצו את `npm audit` באופן קבוע (`npm run audit:deps` מכסה את main ואת electron)
- הקפידו לעדכן את התלויות
- הפרויקט משתמש ב-`husky` וב-`lint-staged` לבדיקות טרום-commit ‏(lint-staged + check-docs-sync + check:any-budget:t11)
- תהליך ה-CI מריץ כללי אבטחה של ESLint בכל push ‏(`no-eval`,‏ `no-implied-eval`,‏ `no-new-func` = שגיאה)
- קבועי ספקים מאומתים בעת טעינת המודול באמצעות Zod ‏(`src/shared/validation/schemas.ts`)
- נעשה שימוש בספריות מאובטחות כברירת מחדל: `dompurify` / `isomorphic-dompurify` ‏(XSS),‏ `jose` ‏(JWT),‏ `better-sqlite3` (ללא סיכון ל-SQLi הודות לשאילתות עם פרמטרים),‏ `bcryptjs` (גיבוב סיסמאות)

## כללי אבטחה מחמירים

כלים וסוקרים אוכפים את הכללים הבאים:

1. **לעולם אל תבצעו commit לסודות** — `.env` מוחרג באמצעות gitignore;‏ `.env.example` הוא התבנית (ללא ערכים מילוליים, הערות בלבד — ראו PUBLIC_CREDS.md להלן)
2. **לעולם אל תשתמשו ב-`eval()`, ב-`new Function()` או ב-eval מרומז** — ESLint אוכף זאת
3. **לעולם אל תעקפו hooks של Husky** ‏(`--no-verify`,‏ `--no-gpg-sign`) ללא אישור מפורש מהמפעיל
4. **לעולם אל תכתבו SQL גולמי בנתיבים** — עברו תמיד דרך `src/lib/db/` (עם פרמטרים)
5. **אמתו תמיד קלט באמצעות Zod** — `src/shared/validation/schemas.ts`
6. **חטאו תמיד כותרות upstream** — רשימת החסימה נמצאת ב-`src/shared/constants/upstreamHeaders.ts`
7. **הצפינו פרטי גישה במצב מנוחה** — AES-256-GCM באמצעות `src/lib/db/encryption.ts`
8. **מזהי OAuth ציבוריים של upstream באמצעות `resolvePublicCred()`** — לעולם אל תטמיעו ערכים מילוליים מסוג `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` בקוד המקור. ראו [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **תגובות שגיאה באמצעות `buildErrorBody()` / `sanitizeErrorMessage()`** — לעולם אל תכללו `err.stack` / `err.message` גולמיים בגופי תגובות HTTP / SSE / executor / MCP. ראו [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **ערכי זמן ריצה של `exec()` / `spawn()` באמצעות האפשרות `env`** — לעולם אל תשלבו נתיבים חיצוניים או ערכים שאינם מהימנים כמחרוזות בסקריפטים המועברים למעטפת. מקור לעיון: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **העדיפו ספריות מאובטחות כברירת מחדל** — ראו [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) ‏(Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). העדיפו אותן לפני שתפתחו פתרון משלכם.

## ממצאי סורקי שרשרת האספקה (Socket.dev / Snyk / כלים דומים)

> **הערת תחולה:** הקובץ `socket.yml` שבשורש המאגר מגדיר רק את `projectIgnorePaths` עבור הסריקה של Socket.dev בצד הרישום לאחר פרסום ארטיפקט ה-npm שפורסם — הוא אינו שער מיזוג CI/PR שנאכף. שום תהליך עבודה ב-`.github/workflows`, שום סקריפט ב-`package.json` ושום יעד `Makefile` אינם מפעילים את Socket.dev.

ארטיפקט ה-npm שפורסם עבור `omniroute` כולל את ה-build של Next.js עם `output: "standalone"`, ולכן כל מטפל נתיב — לרבות יכולות מתועדות בעלות הרשאות מיוחדות (MITM, ייבוא Zed, Cloud Sync ומפקח שירותים מובנה) — נכלל בסופו של דבר במקטעים ממוזערים תחת `.next/server/*.js`. סורקי שרשרת אספקה היוריסטיים מתאימים לעיתים קרובות דפוסים במקטעים אלה לחתימות של תוכנות זדוניות.

תצורת הסורק שבה אנו משתמשים נמצאת ב-[`socket.yml`](../../../socket.yml) בשורש המאגר (פורמט v2 של אפליקציית GitHub של Socket.dev — ראו
<https://docs.socket.dev/docs/socket-yml>). היא מחריגה במפורש
ספריות שאינן מופצות (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/` וכו'), כך שהסורק מדווח רק על נתיבי קוד
שמגיעים בפועל למשתמשי הגרסה שפורסמה — הסריקה עצמה מופעלת על ידי אפליקציית
GitHub של Socket שקוראת את הקובץ הזה, ולא על ידי תהליך עבודה במאגר זה.

עבור כל קטגוריית ממצאים אנו מתחזקים הצהרת אימות של המתחזקים לכל ממצא:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  מיפוי לכל ממצא: קובץ מקור ↔ מקטע שסומן ↔ התנהגות ↔ אמצעי מניעה
  שהוחל ב-v3.8.6.
- בלוקי `SECURITY-AUDITOR-NOTE:` בקוד המקור בכל פונקציה שסומנה
  מפנים חזרה לאותו מסמך.

למשתמשים שתהליך העבודה שלהם אינו מאפשר להקל את ההתראה: בנו באמצעות
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. פעולה זו מחליפה את ארבעת
המודולים הרגישים בגדמים שמחזירים בזמן ריצה HTTP 503 עם `feature-disabled`,
כך שנתיבי הקוד בעלי ההרשאות המיוחדות נעדרים פיזית מהחבילה.
ראו [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)
לקבלת מתכון הפרסום.

## מקורות עזר

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — צינור הרשאות
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — מסגרת אמצעי ההגנה
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — יומן ביקורת ושמירת נתונים
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — תבנית **חובה** לפרטי גישה ציבוריים לשירותים במעלה הזרם
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — תבנית **חובה** לתגובות שגיאה
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — הצהרת אימות של המתחזקים לממצאי סורקי שרשרת האספקה
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — מפסק זרם + תקופת צינון + נעילה
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — טביעת אצבע של TLS (הודעה משפטית/אתית)
- [`CLAUDE.md`](CLAUDE.md) — כללים מחייבים לסוכני AI
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — ספריות מאוצרות המאובטחות כברירת מחדל
