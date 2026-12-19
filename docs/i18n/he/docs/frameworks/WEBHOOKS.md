# Webhooks (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **מקור האמת:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute יכול לפטר HTTP webhooks באירועי פלטפורמה. השתמש בהם כדי להשתלב עם Slack, PagerDuty, Datadog, שירותי התראה פנימיים או כל מקלט HTTP.

השולח חותם על כל מסירה ב- HMAC-SHA256, מנסה שוב על כשלים חולפים, עוקב אחר תקינות המסירה לפי webhook, ומשבית אוטומטית נקודות קצה שממשיכות להיכשל.

## אירועים נתמכים

סוג `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) מגדיר את האירועים הנתמכים:

| מִקרֶה                      | יורה מתי                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `request.completed`       | בקשת פרוקסי הושלמה בהצלחה                                                          |
| `request.failed`          | בקשת פרוקסי נכשלת אחרי הכל retries/fallback                                        |
| `quota.exceeded`          | מפתח API חוצה סף budget/quota                                                      |
| `proxy.set_aside`         | חבר במאגר פרוקסי מודח לאחר סירובים חוזרים ונשנים (מעבר בלבד)                       |
| `proxy.pool.exhausted`    | כל חבר בהיקף מאגר פרוקסי מופרש בצד                                                 |
| `provider.reset_redeemed` | החלה אוטומטית של איפוסים בנקאיים מימשה זיכוי לאיפוס או איפוס ההפעלה השבועית Claude |
| `provider.exhausted`      | כל חשבון של ספק מתקרר (לכל היותר פעם אחת לכל ספק כל 10 דקות)                       |
| `connection.auth_failed`  | חשבון אחד נכשל באימות או זקוק לאימות מחדש (נדרש מנוי מפורש)                        |
| `token.refresh_failed`    | רענון אסימון OAuth נכשל עבור חיבור לספק (נדרש מנוי מפורש)                          |
| `test.ping`               | אירוע סינתטי המשמש את נקודת הסיום של הבדיקה                                        |

מנויים מקבלים `"*"` לאירועים סטנדרטיים. הוסף `"token.refresh_failed"` במפורש כדי לקבל התראות רענון OAuth, כולל בעת הרשמה עם `"*"`. התראות רענון נושאות את הספק, החיבור ID וסיווג `refresh_failed` קבוע. אישורים ופרטי שגיאה במעלה הזרם אינם נכללים.

> הערה: ה- API השולח מחובר באמצעות קווים, אך אתרי שיחות הפקה עבור חלק מהאירועים שאינם `test.ping` עדיין נוחתים. בדוק את `grep dispatchEvent` כדי לראות אילו נתיבים מפעילים כעת את השולח במהדורה שלך.

### `connection.auth_failed`

נותן שם לחשבון האחד (חיבור) של מאגר ספקים שנכשל באימות, כך שמפעיל לומד על התחברות שבוטלה בזמן שהנתב ממשיך לשרת לקוחות מהחשבונות האחרים. שני מקורות שולחים את זה:

- `stage: "request"`: בקשה חיה קיבלה פסק דין של 401/403 עבור חשבון זה והנתב המשיך הלאה. לכל היותר פעם אחת לחשבון כל 10 דקות. בקשה שהאסימון שלה רענן בזמן והניסיון החוזר שלה הצליח לא שולחת דבר.
- `needsReauth: true`: סטטוס החשבון הועבר ל- `expired` (אסימון רענון נדחה, אסימון רענון חסר, התחברות בוטל). נשלח פעם אחת לפרק, אף פעם לא נמחק; `stage` הוא `"request"` כאשר בקשה חיה החנתה את החשבון ו- `"refresh"` עבור רענון רקע ובדיקות תקינות. ספק פרש לא מדווח.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` הוא שם התצוגה של החיבור, או האימייל המוסווה שלו. `code` הוא קוד מכונה קצר (קוד שגיאה במעלה הזרם או מחלקת השגיאה של OmniRoute); טקסט חופשי ירד. המטען לעולם אינו נושא אסימונים, אסימוני רענון או גופי תגובה במעלה הזרם.

כמו `token.refresh_failed`, אירוע זה אינו מכוסה על ידי מנוי `*` : webhook מקבל אותו רק כאשר רשימת האירועים שלו שמה `connection.auth_failed`.

## אַדְרִיכָלוּת

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

העובד מתחיל עם שרת Node.js וממשיך משלוחים ממתינים לאחר הפעלה מחדש. כל משלוח בתור נושא את אותו `X-Webhook-Id` בכל הניסיונות. הפעלה מחדש לאחר שהמקלט מקבל את הבקשה ולפני רשומות SQLite התוצאה עלולה לגרום לשכפול. מקלטים יכולים להשתמש ב- ID כדי לבטל כפילות.

## חתימת HMAC

כאשר ל-webhook יש `secret`,‏ OmniRoute חותם על גוף ה-JSON ושולח:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> שמות הכותרות משתמשים בקידומת `X-Webhook-*` (ולא `X-OmniRoute-*`). ערך החתימה
> הוא `sha256=<hex>` — יש לאמת את הקידומת המלאה.

אם `createWebhook` נקראת ללא סוד, מודול מסד הנתונים יוצר אחד
(`whsec_<48 hex>`), כך שכל ה-webhooks חתומים כברירת מחדל.

### אימות בצד המקלט

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

יש לבצע תמיד את האימות מול גוף הבקשה **הגולמי**, לפני ניתוח JSON כלשהו.

## מדיניות ניסיון חוזר וכישלון

משלוחים בתורים משתמשים במדיניות הבאה:

- פסק זמן של 10 שניות לכל ניסיון (`AbortController`).
- HTTP 2xx נחשב כהצלחה.
- HTTP 4xx ויעדים חסומים נכשלים ללא ניסיון חוזר. הפניות נבדקות על ידי ה- URL guard היוצא בכל קפיצה.
- HTTP 5xx ושגיאות רשת נוסות שוב עם השבתה אקספוננציאלית: `2^attempt * 1000 ms` (1s, 2s, 4s).
- לאחר ארבעה ניסיונות, המסירה מתועדת ככשלה.
- כל משלוח מעדכן `last_triggered_at`, `last_status`, ומאפס או מגדיל את `failure_count`.
- Webhook עם `failure_count >= 10` מושבת אוטומטית.

## מסד נתונים

טבלה `webhooks` (הגירה `011_webhooks.sql`):

| עַמוּדָה               | סוּג     | הערות                                  |
| ------------------- | ------- | -------------------------------------- |
| `id`                | TEXT PK | UUID                                   |
| `url`               | TEXT    | יעד URL                                |
| `events`            | TEXT    | מערך JSON ; ברירת המחדל `["*"]`        |
| `secret`            | TEXT    | סוד HMAC (נוצר אוטומטית אם לא ניתן)    |
| `enabled`           | INT     | 0/1; ברירת המחדל היא 1                 |
| `description`       | TEXT    | תווית אנושית אופציונלית                |
| `created_at`        | TEXT    | `datetime('now')`                      |
| `last_triggered_at` | TEXT    | מעודכן בכל ניסיון משלוח                |
| `last_status`       | INT     | סטטוס HTTP של הניסיון האחרון (0 = רשת) |
| `failure_count`     | INT     | מתאפס ל-0 על הצלחה, + 1 על כישלון      |

היסטוריית המסירה נמשכת בטבלת `webhook_deliveries` הייעודית ( `069_webhook_deliveries.sql` הגירה) כאשר מסירה מגיעה לתוצאה סופית, בנוסף למונים המצטברים בשורת `webhooks`. טבלת `webhook_delivery_queue` מאחסנת מטענים ממתינים, ספירות ניסיונות ולוחות זמנים של ניסיון חוזר עד להשלמתו. מטא נתונים חביבים (Slack / Discord / Telegram / שנאי מטען מותאמים אישית) נוספו על ידי `070_webhooks_kind_metadata.sql`.

## API מסוג REST

כל נקודות הקצה דורשות אימות ניהולי (`requireManagementAuth`).

| נקודת קצה                       | שיטה   | תיאור                                     |
| ------------------------------- | ------ | ----------------------------------------- |
| `/api/webhooks`                 | GET    | הצגת webhooks (הסודות מוסתרים חלקית)      |
| `/api/webhooks`                 | POST   | יצירת webhook                             |
| `/api/webhooks/[id]`            | GET    | פרטי webhook (הסוד המלא)                  |
| `/api/webhooks/[id]`            | PUT    | עדכון שדות                                |
| `/api/webhooks/[id]`            | DELETE | הסרה                                      |
| `/api/webhooks/[id]/test`       | POST   | שליחת `test.ping` (ללא ניסיונות חוזרים)   |
| `/api/webhooks/[id]/deliveries` | GET    | ניסיונות מסירה אחרונים עבור webhook מסוים |
| `/api/webhooks/validate-url`    | POST   | אימות מקדים של כתובת URL (הגנת SSRF)      |

`GET /api/webhooks` מסתיר חלק מהסוד בפורמט `<first 10 chars>...` כדי למנוע דליפה
בדפי רשימות. השתמשו בבקשת GET של `[id]` כאשר אתם באמת זקוקים לסוד.

### יצירת webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

אם `secret` הושמט, השרת יוצר סוד מסוג `whsec_<hex>` ומחזיר
אותו בתגובה.

### בדיקת webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

מחזיר `{ delivered, status, error }`. לא מתבצעים ניסיונות חוזרים — שימושי
לאימות מהיר שהצד המקבל מקבל את המטען ואת החתימה.

## לוח בקרה

דף לוח הבקרה ב-`/dashboard/webhooks` (ראו
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) מספק:

- יצירה/עריכה של webhooks באמצעות בורר אירועים
- מחוון מצב (פעיל / לא פעיל / שגיאה) המבוסס על `enabled`,
  `failure_count` ו-`last_status`
- שליחת בדיקה בלחיצה אחת
- מתג ידני להפעלה/השבתה

## דוגמאות למטען

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

צורות שדה עבור אירועים שאינם `test.ping` מוגדרות על ידי אתרי השיחות שפולטים אותם; התייחס לאובייקט `data` כתואם קדימה (הוסף שדות, אל תסתמך על היעדרות).

## שיטות עבודה מומלצות

- **אמתו את החתימה בכל שליחה** מול גוף הבקשה הגולמי — הדבר מונע
  בקשות POST מזויפות מכל מי שמנחש את כתובת ה-URL של ה-webhook שלכם.
- **הגיבו עם 2xx בתוך כ-5 שניות** — הזמן המוקצב למפיץ מסתיים לאחר 10 שניות. מקלטים
  איטיים יבזבזו ניסיונות חוזרים וינפחו את `failure_count`.
- **הפכו את המטפלים לאידמפוטנטיים** — ניסיונות חוזרים וסמנטיקת מסירה של פעם אחת לפחות
  משמעם שכפילויות אפשריות.
- **הירשמו באופן מינימלי** — ציינו רק אירועים שאתם צורכים בפועל; `"*"` יוסיף
  עלות למקלטים שאינם בשליטתכם.
- **עקבו אחר `failure_count`** — נקודות קצה מושבתות אוטומטית לאחר 10
  כשלים רצופים; אפסו אותו באמצעות קריאה אל `PUT /api/webhooks/[id]` עם `enabled: true`
  לאחר תיקון המקלט.
- **החליפו סודות באופן תקופתי** — בצעו `PUT` עם `secret` חדש, פרסו את הערך החדש
  במקלט ואשרו באמצעות נקודת הקצה לבדיקה.

## ראו גם

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — הממשק המלא של API הניהול
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — סמנטיקת מנתק מעגל / זמן צינון
  שמאחורי כשלי ספקים הנחשפים באמצעות `request.failed`
- מקור: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
