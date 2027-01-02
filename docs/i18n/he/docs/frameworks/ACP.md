# ACP registry and registered CLI launchers (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute מפריד בין **גילוי כלי CLI**, **Agent Client Protocol מקורי** ו**מתאמי stdio מדור קודם**. מציאת קובץ בינארי מותקן אינה מוכיחה את האימות שלו, את תאימות המודל שלו או את מוכנותו לטפל בהנחיה.

לוח הבקרה משתמש ב-`GET /api/acp/agents` וב-`POST /api/acp/agents` לצורך ניהול המלאי ורישום סוכנים מותאמים אישית. אלה נתיבי ניהול מקומיים בלבד, ולא API ציבורי להפעלת תהליכים או לשליחת הנחיות. `AcpManager` הפנימי אינו הופך אוטומטית לספק HTTP חלופי.

## חוזים רשומים

`config/cli-tools-manifest.json` הוא מקור האמת עבור בינאריות השקה מובנות, ארגומנטים ומצבי backend. המרשם שואב את הגדרותיו מאותו מניפסט. הזיהוי נשמר במטמון למשך 60 שניות.

- `acp`: חוזה Gemini משיק `gemini --acp`. הזנת Antigravity CLI הנפרדת (`agy`) בודקת `agy --version` ומשגרת `agy acp`. שניהם משתמשים ACP JSON-RPC המופרד בשורה חדשה דרך ה- TypeScript SDK הרשמי.
- `stdio-adapter`: חוזים רשומים אחרים שומרים על מתאם קלט חדש, סטדout-פלט מדור קודם. תקופת סרק של שתי שניות של פלט מסיימת את תגובתה. מתאם זה כן** לֹא** לאשר תמיכת ACP מקורית עבור אותם CLIs.

עיין בתיעוד ההשקה הרשמי של [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) ו- [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). הלקוח משתמש ב- [ACP SDK הרשמי](https://github.com/agentclientprotocol/typescript-sdk) לאתחול, יצירת הפעלה, בקשות הודעות, התראות וביטול.

הגדרות סוכן מותאמות אישית נשארות חוזי השקה בשליטת מנהל. רישום קובץ בינארי וארגומנטים מעניק למעבד את הרשאות הביצוע המקומיות של משתמש השרת; הרישום אינו ארגז חול. בדיקות גרסה מקבלים רק את קובץ ההפעלה הרשום ודגל גרסה מוכר.

## שיגור פנימי API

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

`spawn(agentId, options)` פותר את קובץ ההפעלה והארגומנטים מההגדרה הרשומה ומקבל `cwd` ו- `env` כאפשרויות ההשקה שלו. קוד יישום מהימן יכול להעביר ארגומנט שלישי נפרד עם `httpMcpServers` והתקשרות חוזרת של עדכון כלי עבור הפעלה מקורית. מענק ברירת המחדל ריק. על הסוכן לפרסם תמיכת HTTP MCP לפני שהוא מקבל מתארי שרת כלשהם ב- `session/new`. המנהל לוכד את המענק בעת ההשקה ומשתמש באותם ערכים ליצירת הפעלה. ההשקה של Antigravity משתמשת `--process-per-session` עבור מענק כזה.

הילד יורש את אותה מערכת הפעלה, מסוף, אזור ורשימת אישורים כמו משגרי CLI. סודות Server/provider אינם מועתקים מסביבת האב. אישורים הדרושים ל- CLI הנבחר חייבים להיות מועברים במפורש או מסופקים באמצעות האימות המקומי של אותו CLI. לילד עדיין יש הרשאות מערכת הקבצים של המשתמש המקומי והוא עשוי לקרוא את התצורה שלו.

## מחזור חיים מקורי ומגבלות

1. הוצא את הקובץ הבינארי הרשום, אתחל ACP, וצור הפעלה מושרשת בספריית העבודה שנבחרה. לאתחול יש מגבלה של עשר שניות.
2. שלח בקשה ואסוף הודעות טקסט עבור אותה הפעלה בלבד. `sendPromptResult` מחזירה את הטקסט שנלכד ואת הסיבה שדווחה בתגובת RPC המקורית. `sendPrompt` מחזיר טקסט עבור כל קצה אחורי.
3. השתמש במועד אחרון מהיר אחד, כולל כל אתחול לא גמור; ברירת המחדל היא 120 שניות. הנחיות במקביל באותו תהליך נדחות.
4. בפסק זמן מקורי, נסה `session/cancel` והפסק את התהליך. חלון מוגבל של 100 אלפיות השנייה מאפשר להודעה לשטוף לפני סיום.
5. סגור מצב תעבורה והסר את הפגישה כאשר האתחול נכשל, החיבור נסגר, התהליך יוצא או המתקשר הורג אותו.

בקשות הרשאה לכלי נדחו. לא מפורסמות יכולות של מערכת קבצים או לקוח מסוף. ההגבלות הללו אינן מחליפות את הגדרות ההרשאה של CLI עצמו.

גם טקסט מקורי וגם stdout/stderr מדור קודם שומרים על 1 MiB של תווים לכל היותר, תוך שמירה על הפלט החדש ביותר עם הודעת חיתוך. מסגרת חוט מקורית בודדת מוגבלת ל-2 MiB של בתים לפני ניתוח SDK. מאפסים מאופסים לפי הנחיה.

`kill(sessionId)` שולח SIGTERM, ואז SIGKILL לאחר חמש שניות אם התהליך לא יצא. פסק זמן של הנחיות מדור קודם משחררות מאזינים וטיימרים אך משאירים את ההפעלה זמינה להודעה נוספת; המתקשרים נשארים אחראים ל- `kill()` או `killAll()` בסיום.

## אירועים ובדיקה

המנהל פולט `stdout`, `stderr` ו- `exit`, כל אחד עם `sessionId`. `sessionError` מדווח על שגיאת הובלה חיטוי. אירוע התאימות `error` נפלט רק כאשר יש לו מנוי, כך שקובץ בינארי חסר לא יכול לגרום לשגיאת EventEmitter לא מטופלת.

הכלי האופציונלי לעדכון התקשרות חוזרת צופה בהתראות `tool_call` ו- `tool_call_update` עבור התור הנוכחי של ההפעלה המקורית. כל עדכון נושא את קריאת הכלי ID ועשוי לכלול נתוני תוצאה או שגיאה. העובד מבצע את קריאת הכלי ומקבל את התוצאה שלו ישירות. התייחס לכל המטענים שנצפו כאל נתונים לא מהימנים.

- `getSession(sessionId)` מחזיר הפעלה מנוהלת או `undefined`.
- `getActiveSessions()` לא כולל הפעלות שנעצרו או עצרו.
- `sendInput(sessionId, input)` זמין רק עבור מתאם חי מדור קודם; ACP מקורי דוחה קלט גולמי כדי להגן על זרם ה-JSON-RPC שלו.
- `killAll()` מפסיק כל הפעלה המנוהלת על ידי אותו מופע.

## גבולות האימות

תרחישי בדיקה דטרמיניסטיים מכסים את לחיצת היד המקורית, פלט טקסט, הרשאות שנדחו, ביטול, הנחיות מקבילות, אתחול שנכשל, יציאת תהליך, מגבלות פלט ובידוד סודות. רגרסיות קיימות במאגרים ובמאזינים מדור קודם ממשיכות להיות מכוסות. בדיקות אלה אינן מדגימות התחברות פעילה ל-Gemini או הסקה מוצלחת באמצעות ספק; אלה דורשות בדיקת עשן נפרדת עם הרשאה מתאימה בסביבת היעד.

## תיעוד קשור

- [פרוטוקולים של סוכנים](./AGENT_PROTOCOLS_GUIDE.md)
- [חוזי הפעלת CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [כלי CLI](../reference/CLI-TOOLS.md)
- [שרת A2A](./A2A-SERVER.md)
- [סוכני ענן](./CLOUD_AGENT.md)
