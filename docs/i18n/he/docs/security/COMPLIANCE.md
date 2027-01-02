# Compliance & Audit (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **מקור האמת:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute מתעדת פעולות ניהוליות, אירועי אימות, שינויים במחזור החיים של אישורי ספק, והפניות לכלי MCP לטבלאות ביקורת מגובות SQLite. דף זה מכסה מה נרשם, היכן הוא חי, כמה זמן הוא נשמר, כיצד מפתחות API יכולים לבטל את הסכמתם וכיצד לבצע שאילתות בנתונים.

היישום מתקיים ב- `src/lib/compliance/index.ts` (T-43 — "בקרות תאימות") ו- `src/lib/compliance/providerAudit.ts`. ביקורת כותבת לעולם אל תזרוק: בכל כשל השיחה נבלעת בשקט, כך שרישום ביקורת לא יכול לשבור את זרימת הבקשות הראשית.

## מה נרשם

### אירועי ביקורת מנהלית (`audit_log`)

כל קריאה ל- `logAuditEvent({ action, actor, target, details, ... })` מייצרת שורה אחת. מחרוזות פעולה עוקבות אחר דפוס `domain.verb` (או `domain.verb.outcome`). סוגי פעולות שאושרו בתוך העץ כוללים:

| פְּעוּלָה                                | מָקוֹר                                                                |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

כל ערך לוכד את `action`, `actor` (ברירת המחדל ל- `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` ו- `timestamp`. מפתחות רגישים (`apiKey`, `accessToken`, `refreshToken`, `password`, כל דבר שתואם `*token`/`*secret`/`*apikey` וכו') נמחקים באופן רקורסיבי ל- `"[redacted]"` לפני כתיבת השורה.

שורות `api_key.auth.touch` מתעדות מטא-נתונים מוצלחים של מפתח API וקריאות גילוי (GET/HEAD) שלעולם לא מגיעות ליומן הבקשות: איזה מפתח, מתי והנתיב המנורמל, התלכדו והגבילו 1,000 שורות. מדלגים על מקשים עם `noLog` ומפתח הסביבה. כתובת IP ו-user-agent של המתקשר מתווספים רק כאשר דגל התכונה `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` מופעל (כבוי כברירת מחדל).

### שיחות כלי MCP (`mcp_tool_audit`)

כל הזמנת כלי MCP כותבת שורה דרך `open-sse/mcp-server/audit.ts`. סכימה (מ- `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| עַמוּדָה            | הערות                          |
| ---------------- | ------------------------------ |
| `id`             | הגדלה אוטומטית                 |
| `tool_name`      | מזהה כלי MCP                   |
| `input_hash`     | sha256 של קלט (לא מאוחסן מטען) |
| `output_summary` | סיכום קצר וקטוע                |
| `duration_ms`    | זמן קיר                        |
| `api_key_id`     | מתקשר (ניתן לבטל)              |
| `success`        | `1` / `0`                      |
| `error_code`     | קוד שגיאה מסוף בעת כשל         |
| `created_at`     | חותמת זמן ISO                  |

### בקשות / יומני שימוש

אלה הם טלמטריה תפעולית (לא רק ביקורת ניהול) אך חולקים את אותו צינור שימור:

- רול-אפ שימוש `usage_history` — לפי בקשה
- `call_logs` — יומן מלא לכל בקשה (בכפוף ל-row-cap, ראה להלן)
- יומן תעבורת proxy `proxy_logs` — (בכפוף ל-row-cap)
- יומן בקשות מפורט `request_detail_logs` — מדור קודם (עדיין גזום אם קיים)

## סכמת אחסון

`audit_log` נוצרת באופן עצל על ידי `ensureAuditLogSchema()` בעת השימוש הראשון:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

אינדקסים נוצרים עבור `timestamp`,‏ `action`,‏ `actor`,‏ `resource_type`,
`status` ו-`request_id`. עמודות חסרות במסדי נתונים ישנים מתווספות לפי הצורך באמצעות
`ALTER TABLE`.

## שימור וניקוי

בקרות הסביבה עבור שמירת יומן ומגבלות שורות הן:

| Env var                     | בְּרִירַת מֶחדָל | חל על                                            |
| --------------------------- | ---------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`        | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`        | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`   | עיטור כובע שורה עבור `call_logs`                 |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`   | עיטור כובע שורה עבור `proxy_logs`                |

אתחול וניקוי היסטוריית שימוש מתוזמן משתמשים שניהם `retention.usageHistory`, מורחב לפי הצורך כדי לכסות חלונות פעילים של מגבלת שימוש. אם כרטיס ההפעלה לא יכול לקרוא את המדיניות הזו, הוא מדלג על מחיקת היסטוריית שימוש.

`cleanupExpiredLogs()` מפעיל את מעבר השמירה. זה מתוכנן לאחר אתחול השרת מ- `src/instrumentation-node.ts` מבלי להמתין, כך שההפעלה לא ממתינה ל- `usage_history` צבר גדול שפג תוקף כדי להתגלגל ולמחוק. המעבר פועל ברקע יום UTC אחד להצהרה ומניב בין ימים (האוסף והמחיקה של כל יום עדיין מתבצעים באופן סינכרוני ב- SQLite), ומעבר השמירה המתוכנן מסתובב מאחוריו במקום לחפוף. כל ריצה מתעדת אירוע ביקורת `compliance.cleanup` עם ספירות המחיקה לכל טבלה, והמעבר להיסטוריית השימוש רושם שורת התקדמות אחת ליום שנמחק. חיתוך יומן פרוקסי מתבצע באצווה (`BATCH_SIZE = 5000`) כדי למנוע נעילות כתיבה ארוכות. שורות `call_logs` שפג תוקפן ושורות מעל מכסת `call_logs` נמחקות 500 בכל פעם. הכרטיס נכנע ללופ האירועים לאחר כל אחת מהקבוצות הללו, כך שבקשות מוגשות בין לבין.

ניקוי ידני של היסטוריית בקשות נפרד משמירה. דף יומני הבקשות קורא ל- `POST /api/settings/purge-request-history`, שמוחק `call_logs`, `request_detail_logs` מדור קודם וחפצי בקשות מקומיות תחת `${DATA_DIR}/call_logs/`.

ברירות מחדל מוגדרות ב- `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## ביטול הסכמה של `noLog` (לכל מפתח API )

ניתן לסמן מפתחות API כך שתעבורת השיחות שלהם במורד הזרם לא תירשם. הדגל מתנוסס על שולחן `api_keys` (`no_log INTEGER DEFAULT 0`) ומשתקף לתוך ערכת זיכרון לחיפושי נתיבים חמים.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

עוזרים (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — החלף את הערך בזיכרון
- `isNoLog(apiKeyId)` — מסומן בנתיב הבקשה; נופל חזרה לקריאה שמור במטמון של 30 שניות מ- `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, מופרד בפסיק) — נטען מראש בזיכרון המוגדר בעת האתחול; שימושי כאשר אינך יכול להחליף את העמודה ישירות

אירועי ביקורת אדמיניסטרטיביים (כניסה, שינויים בספק, קריאות לכלי MCP וכו') הם** לֹא** מושפע מ- `noLog` — רק רישום תנועה לפי בקשה מבוטל.

### ביטול הסכמה לפי בקשה (`x-omniroute-no-log`)

לקוח יכול לבחור בקשת מסקנות בודדת מתוך התמדה במטען מבלי ליצור מפתח ייעודי. שלח `x-omniroute-no-log: true` על הבקשה (`1` ו- `yes` מתקבלים גם, לא תלוי רישיות). זה חל על כל מסלול של משפחת צ'אט שעובר דרך מטפל הצ'אט: השלמות צ'אט, תגובות, הודעות, השלמות והנתיב תואם תאומים. שורת יומן השיחות עדיין כתובה עם חותמת הזמן, הדגם, הספק, הסטטוס, משך הזמן וספירת האסימונים שלה, אך הושמטו `request_body`, `response_body`, סיכומי בקשות וחפצי צינור.

הכותרת היא ORed עם דגל המפתח: מפתח ללא יומן נשאר ללא רישום ללא קשר לכותרת, והכותרת אינה יכולה להפעיל מחדש רישום עבור מפתח ללא יומן. הכותרת נמחקת לפני שהבקשה מועברת במעלה הזרם.

הכותרת הזו כן** לֹא** השבת את חילוץ הזיכרון או את המטמון הסמנטי. שלח לצידו `x-omniroute-no-memory: true` ו- `x-omniroute-no-cache: true` כאשר הבקשה לא חייבת להתמיד בתוכן גם בתתי מערכות אלו.

## REST API

| נקודת קצה                   | שִׁיטָה  | תֵאוּר                                | Auth       |
| --------------------------- | ----- | ----------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | ערכי ביקורת של מנהל דפדפן עם מסננים | הַנהָלָה      |
| `/api/mcp/audit`            | `GET` | ערכי ביקורת כלי MCP עם עימוד        | (פתוח-sse) |
| `/api/mcp/audit/stats`      | `GET` | נתונים מצטברים של ביקורת MCP        | (פתוח-sse) |

אין נקודת קצה של יצוא CSV שנשלחת היום יצוא — מלוח המחוונים או שאילתה ישירות במסד הנתונים SQLite.

### שואל `/api/compliance/audit-log`

פרמטרי שאילתה נתמכים (כולם אופציונליים, כולם משתמשים בהתאמת `LIKE %value%` עבור מסנני טקסט):

- `action`, `actor`, `target`, `resourceType` (או `resource_type`), `status`, `requestId` (או `request_id`)
- חותמות זמן `from` / `since`, `to` / `until` — ISO, או תאריך בלבד (`YYYY-MM-DD`). דייט לבד מתחיל בחצות UTC ב- `from` / `since` וכולל את כל היום הזה, ב- UTC, ב- `to` / `until`
- `limit` (ברירת מחדל `50`, min `1`, max `500`)
- `offset` (ברירת מחדל `0`, max `10_000`)

התגובה היא מערך JSON. מטא נתונים של עימוד מוחזרים בכותרות: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## לוח הבקרה

לוח הבקרה מציג את נתוני הביקורת ב-**`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). הדף כולל שתי לשוניות:

- **תאימות** (`ComplianceTab.tsx`) — אירועי ביקורת ניהול מתוך
  `/api/compliance/audit-log`. ניתן לסנן לפי סוג אירוע, רמת חומרה (מידע / אזהרה
  / קריטי, הנגזרת מהפעולה ומהסטטוס) וטווח תאריכים. רמת החומרה
  מחושבת בצד הלקוח מתוך מחרוזות הפעולה והסטטוס.
- **MCP** (`McpAuditTab.tsx`) — ביקורת כלי MCP מתוך `/api/mcp/audit`, עם
  מסננים לפי שם הכלי והצלחה/כישלון.

שתי הלשוניות מחלקות את התוצאות לעמודים בגודל `50` (תאימות) ו-`25` (MCP).

## פונקציות עזר לפרטי גישה של ספקים

`src/lib/compliance/providerAudit.ts` מספק פונקציות עזר לעיצוב הנתונים, המשמשות
את נתיבי ניהול הספקים כאשר הם פולטים אירועים הקשורים לפרטי גישה:

- `summarizeProviderConnectionForAudit(connection)` — מסירה את `apiKey`,
  `accessToken`, `refreshToken`, `idToken` ואת
  `providerSpecificData.consoleApiKey` לפני שתמונת המצב של החיבור
  נכתבת אל `details`.
- `getProviderAuditTarget(connection)` — מרכיבה מחרוזת יציבה
  `"<provider>:<name|id>"` עבור השדה `target`.
- `extractProviderWarnings(...payloads)` — סורקת תגובות מספקים לאיתור
  אזהרות מדיניות/בטיחות (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ומציגה
  עד 5 התאמות, כאשר כל אחת מקוצרת ל-400 תווים.

## שיטות עבודה מומלצות

- סמנו מפתחות API המטפלים במידע המאפשר זיהוי אישי (משפטי, רפואי וכדומה) באמצעות `noLog: true`.
- התאימו את `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` למדיניות
  השמירה שלכם. ברירות המחדל של 7 ימים הן שמרניות.
- ייצאו את טבלת הביקורת אל מחוץ לפלטפורמה (`sqlite3 dump`) בתדירות
  הנדרשת על ידי תוכנית התאימות שלכם — לא קיים מנגנון מובנה לארכוב.
- עקבו אחר מספר אירועי `auth.login.failed` ו-`auth.login.locked` כדי לזהות
  ניסיונות כוח גס.
- בעת הוספת נקודות קצה ניהוליות חדשות, קראו ל-`logAuditEvent({ ... })` עם מחרוזת
  פעולה יציבה בתבנית `domain.verb.outcome`, והעבירו את הקשר הבקשה באמצעות
  `getAuditRequestContext(request)` כדי שכתובת ה-IP וה-`requestId` ייקלטו
  אוטומטית.

## ראו גם

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — מיסוך מידע אישי מזהה (PII), הזרקת הנחיות
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — קטלוג כלי MCP והיקפי הרשאות
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — רשימה מלאה של משתני סביבה
- קוד מקור: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
