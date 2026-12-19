# Providers — Claude Web (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` שולח בקשות צ'אט בפורמט OpenAI דרך הפעלה של דפדפן `claude.ai` מאומתת. המבצע מנרמל את קובץ ה-cookie שסופק, פותר ארגון אחד מאומת, מכין מצב שיחה, בוחר העברה ישירה או דפדפן, ומתרגם בקפדנות את תגובת SSE במעלה הזרם. התזמור הוא ב- `open-sse/executors/claude-web.ts:320`.

> **חדש בספקי קובצי Cookie באינטרנט?**
>
> לִקְרוֹא**`docs/getting-started/WEB-COOKIE-GUIDE.md`** לתהליך ההגדרה הכללי, הנחיות אימות, מגבלות ופתרון בעיות לפני ביצוע המדריך הספציפי לספק זה.

### קטלוג דגמים

רישום הספקים חושף בדיוק את ארבעת המודלים הסטטיים האלה IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| דגם ID                   | שם תצוגה                    |
| ------------------------ | --------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (אינטרנט) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (אינטרנט)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (אינטרנט)   |
| `claude-3-opus-20240229` | Claude Opus 3 (אינטרנט)     |

כל דגם אחר ID מסורב עם 400 לפני שמשהו נשלח ל- `claude.ai`.

> **דגם בדימוס:** `claude-sonnet-4-6` כבר לא מוצע על ידי בוחר claude.ai החינמי (הוא היה רשום כפרוש ב-2026-12-07 והוסר עד 2026-12-15), כך שהוא לא נמצא ברישום. בקשות שהוצמדו ל- `cw/claude-sonnet-4-6` מחזירות כעת 400; השתמש במודל רשום במקום זאת (`claude-haiku-5-5` הוא ברירת המחדל).

גילוי מודלים דינמי אינו מיושם עבור ספק זה. הרשימה למעלה היא קטלוג זמן הריצה.

> [!WARNING]
> **Claude Web היא דרך למשתמשי claude.ai בחינם להגיע Claude, לא דרך למשתמשים בתשלום.** סביר מאוד להניח שחשבון בתשלום שמשתמש בו ייחסם לצמיתות בשל הפרת התנאים וההגבלות. מסיבה זו רשימת הדגמים של ספק זה מכילה רק את הדגמים שחשבון חינמי יכול להשתמש בהם, בתוספת Opus 3, אשר Claude Code אינו מציע.** למשתמשים בתשלום מומלץ מאוד להשתמש בקוד Claude או ב- Anthropic API במקום זאת** , אלא אם כן הם צריכים אופוס 3.

### אישורים ופתרון ארגון

ספק את הכותרת המלאה של `claude.ai` Cookie או ערך הפעלה חשוף. ערכים חשופים מנורמלים ל- `sessionKey`; עוגיות אחרות נשמרות אם הן מסופקות. המבצע מקבל את ה-cookie דרך `cookie` או `apiKey` וקורא ערכי `deviceId` ו- `orgId` אופציונליים מנתוני החיבור (`open-sse/executors/claude-web.ts:72`).

אם `orgId` נעדר, המוציא לפועל קורא `GET https://claude.ai/api/organizations` ומשתמש בארגון הראשון שהוחזר על ידי הפעלת ה- Claude האינטרנט המאומתת (`open-sse/executors/claude-web.ts:141`). הוא נכשל בסגירה כאשר לא מוחזר ארגון חוקי, מדווח על אישור הפעלה שנדחה כ-401, ומבדיל בין אתגר Cloudflare לבין כשל אימות.

### פעולות שיחה

אובייקט `claude_web` האופציונלי ברמה העליונה הוא קפדני. שדות לא ידועים נדחים. השדות המקובלים שלו מוגדרים ב- `open-sse/executors/claude-web/session.ts:50`:

| שָׂדֶה                   | מַשְׁמָעוּת                                                        |
| --------------------- | ------------------------------------------------------------- |
| `operation`           | `completion` כברירת מחדל; השתמש ב- `retry` לסיבוב ניסיון חוזר |
| `conversation_id`     | UUID מפורשת לשיחה קיימת                                       |
| `parent_message_uuid` | UUID מפורש להודעת עוזר ההורים                                 |
| `timezone`            | שם אזור זמן IANA חוקי                                         |
| `locale`              | מקום תקף מבחינה מבנית                                         |
| `tool_states`         | מערך מצב-כלי חשבון אופציונלי, מוגבל ל-128 ערכים               |

בקשות מוכנות משתמשות באחת משתי נקודות קצה במעלה הזרם (`open-sse/executors/claude-web.ts:203`):

- תור חדש או המשך מפרסם ל- `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- נסה שוב לפרסם ב- `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

תור חדש כולל `create_conversation_params`. מעקב שמור או מקושר במפורש כולל `parent_message_uuid` ומשמיט `create_conversation_params`. ניסיון חוזר דורש הן שיחה והן מצב הודעת הורה ואינו שולח הנחיה (`open-sse/executors/claude-web/session.ts:254`). שיחות חדשות פותחות את ה- UI המאומת ב- `/new`; מעקבים מאוחסנים במטמון או בקישור מפורש פותחים את דף השיחה המדויק (`open-sse/executors/claude-web/session.ts:324`).

מצב השיחה הוא מטמון בזיכרון הממוקם על ידי היקף חשבון SHA-256 ותמלול המתקשר הקנוני. תוקף הערכים פג לאחר 30 דקות והמטמון מוגבל ל-5,000 ערכים (`open-sse/executors/claude-web/session.ts:12`). מצב מחויב רק לאחר שמנתח הזרמים הקפדני צופה `message_stop`; תהליך הפעלה מחדש בטל אותו. בהחמצת מטמון, בקשה מרובת הודעות מסודרת להנחיית שחזור אחת במקום להפיל בשקט הודעות קודמות.

מקום ואזור זמן משתמשים בעדיפות זו: בקש ערך `claude_web`, ערך חיבור, ערך זמן ריצה, ואז `en-US` עבור locale או `UTC` עבור אזור זמן (`open-sse/executors/claude-web/session.ts:218`).

### כלים ומטעני בקשה

בקשות ישירות משנות רק כלי פונקציית OpenAI תקפים מבחינה מבנית שסופקו על ידי המתקשר. אין רשימת כלי ברירת מחדל סטטית מפוברקת (`open-sse/executors/claude-web/payload.ts:102`).

בקשות דפדפן במקום לוכדות את בקשת UI המאומתת ושומרות על כלי החשבון, מצבי הכלים והסגנונות המותאמים אישית שלה. שדות UUID של שיחה, מודל, הנמקה, הנחיה והודעה מוכנים עדיין עוקפים את הבקשה שנלכדה (`open-sse/executors/claude-web/browserTransport.ts:175`). תבניות הדפדפן נכללות ב-hash של חשבון, ארגון, קובץ cookie, מיקום ואזור זמן ופוגות לאחר 30 דקות (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). כאשר לבקשה ישירה אין כלים להתקשרות, היא יכולה לעשות שימוש חוזר בתבנית בהיקף זה; כלי מתקשר מפורשים מקבלים עדיפות (`open-sse/executors/claude-web/browserTransport.ts:214`).

### בחירת תחבורה

נתיב ברירת המחדל הוא `sendClaudeWebDirect()`, הקורא ל- `tlsFetchClaude()` עם פרופיל Chrome 146 המוגדר וקובץ ה-cookie שסופק (`open-sse/services/claudeTlsClient.ts:23`). הוא אינו משיק פותר או מייצר קובץ Cookie חלופי.

הגדר `WEB_COOKIE_USE_BROWSER` ל- `1`, `true` או `on` כדי להפוך את מתאם הדפדפן בהיקף החשבון לשינוע הראשי. הגדר `OMNIROUTE_BROWSER_POOL` לאחד מאותם ערכים כדי לאפשר לאתגר Cloudflare 403 מוכר לרדת מהעברה ישירה למתאם הדפדפן (`open-sse/executors/claude-web.ts:195`). כשלים אחרים HTTP אינם מפעילים את הנפילה הזו.

מתאם הדפדפן שומר קובצי Cookie בתוך אותו הקשר Playwright מאוחד, משתמש במפתח ה-hashed בטווח שתואר לעיל, ושולח את ההשלמה מהקשר זה (`open-sse/executors/claude-web/browserTransport.ts:444`). הוא אף פעם לא מייצא קובץ Cookie שנפתר באמצעות דפדפן ללקוח TLS הישיר. ניסיונות חוזרים של דפדפן דורשים תבנית UI שלא פג תוקף הקשורה לאותו הקשר Playwright בפועל (`open-sse/executors/claude-web/browserTransport.ts:467`). קריאות תגובת הדפדפן פועלות בהדרגה בדף המאומת, מכבדות את ביטול הבקשה ומבטלות את הגוף במעלה הזרם ברגע שהוא חורג מ-16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

המבצע מחזיר הקרנת ביקורת ערוכה ללוגן הבקשות המשותף: ארגון, שיחה והודעה UUIDs, טקסט הנחיה, הגדרות כלים, קובצי Cookie ומזהי מכשירים אינם נכללים (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). חריגות תחבורה גם מחזירות שגיאת חיבור כללית במקום ההודעה שנזרקה.

### התנהגות SSE

`createClaudeWebResponse()` מטפל בשדות LF או CRLF מסגור ושדות `data:` מרובי שורות. הוא ממפה דלתות טקסט ל- `content`, חשיבה דלתות ל- `reasoning_content`, ואירועי מטא נתונים ידועים להרחבת התגובה `claude_web`. כל אירוע מטא נתונים מוקרן דרך רשימת ההיתרים שלו בשדה (`open-sse/executors/claude-web/stream.ts:37`). המטא נתונים של השיחה, הודעת ההורה, הודעת העוזר והפעולה מוחזרים גם בכותרות `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

המנתח נכשל בסגירה של JSON פגום, אירועי `error` במעלה הזרם, סוגי אירועים לא ידועים, הזמנה לא חוקית, אי התאמה של בלוקים של תוכן או EOF לפני `message_stop`. פלט סטרימינג פולט נתח גימור אחד ו- `[DONE]` אחד; פלט מאוחסן משתמש באותו מנתח. המנתח מתייחס `message_stop` כאל טרמינל באופן מיידי, מבטל נתונים נגררים במעלה הזרם, ומפיץ ביטול במורד הזרם לקורא במעלה הזרם (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). קווי SSE בלתי נגמרים ואירועים מצטברים מוגבלים ל-1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### קבצים

| קוֹבֶץ                                                     | מַטָרָה                      |
| -------------------------------------------------------- | ------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | רישום דגמי ספקים סטטיים   |
| `open-sse/executors/claude-web.ts`                       | תזמור מבצעים              |
| `open-sse/executors/claude-web/payload.ts`               | מטען ושינוי כלי עבודה     |
| `open-sse/executors/claude-web/session.ts`               | הפוך מצב ותמלול מטמון     |
| `open-sse/executors/claude-web/transport.ts`             | מתאם הובלה ישיר           |
| `open-sse/executors/claude-web/browserTransport.ts`      | מתאם דפדפן בהיקף חשבון    |
| `open-sse/executors/claude-web/stream.ts`                | תרגום SSE קפדני           |
| `open-sse/services/claudeTlsClient.ts`                   | תחבורה TLS ילידים         |
| `open-sse/services/browserPool.ts`                       | הקשרים מאוחדים Playwright |

### בּוֹחֵן

הפעל את חבילת האינטרנט הדטרמיניסטית Claude ללא אישורים אמיתיים:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

המקרים התלויים במחזאי ב- `tests/unit/claude-web-auto-refresh.test.ts` מדלגים במפורש. מאגר זה אינו מגדיר כעת סקריפט לבדיקה חיה Claude אינטרנט, כך שהמקרים שדילגו עליהם אינם הוכחה בזמן ריצה.

### הגדרה

1. התחל OmniRoute עם `npm run dev` או התקנה בנויה.
2. פתח את לוח המחוונים → ספקים → הוסף ספק.
3. בחר בקטגוריית קובצי Cookie ו- Claude Web.
4. הדבק את כותרת ה-Cookie המלאה שהועתקה מבקשת `claude.ai` מאומתת.
