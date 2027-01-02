# 🗜️ Prompt Compression Guide — OmniRoute (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> החיסכון תלוי במנוע ובתוכן המתאים בכל בקשה. עיין [בסקירת דחיסת README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## אפשר ואמת דחיסה

1. לִפְתוֹחַ** לוח המחוונים → Context → הגדרות** . דחיסה מהירה והמנוע מכבה את הספינה. הפעל דחיסה מהירה ולאחר מכן בחר את המנועים הרצויים. לדוגמה, בחר** פלט כלי תגובות** עבור תוצאות כלים נתמכות ב- Responses API, או**RTK** עבור פלט פקודה רועש.
2. לִבדוֹק** צינור יעיל** למה תשתמש בקשה רגילה. כברירת מחדל, בקשות רגילות משתמשות בתוכנית הבטוחה עד שהמפעיל יצטרף. הפעל** אפשר דחיסה מאבדת ללא כותרת לקוח** כאשר אתה רוצה שצעדים עם אובדן מוגדרים יפעלו מבלי לשנות כל לקוח. אתה יכול להגדיר מדיניות זו לפני שתפעיל את הדחיסה. כאשר מותרים שלבים עם אובדן, Lite יכול לקצץ תוצאות כלי קודמות ל-2,000 תווים כברירת מחדל. כדי להשבית את הקטיעה של Lite, פתח את דף Lite וכבה** חתוך באופן יזום את תוצאות הכלים הארוכות** .
3. שלחו בקשה עם תוכן מתאים ובדקו** לוח המחוונים → Analytics → דחיסה** . הנחיה קצרה או תוצאה של כלי שהמנוע מגן עליהם עשויה לחסוך דבר גם כשהמנוע פועל.** צינור יעיל** אומר לך אילו מנועים נבחרים; אנליטיקס אומר לך מה הם חסכו. עבור בקשת HTTP, כותרת התגובה `X-OmniRoute-Compression`, כאשר היא קיימת, מזהה את המצב והמקור שנבחרו.

**שדרוג מ-3.8.56:** מהדורה זו דורשת [דריסת לקוח](#per-request-override) עבור שלבים אובדים גם כשהמתגים שלו מופעלים. ב-3.8.57, ההצטרפות ללוח המחוונים כבויה כברירת מחדל, כך שהתקנות קיימות עם מנועי דחיסה והפסדים שכבר נבחרו ממשיכות להשתמש בתוכנית הבטוחה לבקשות רגילות לאחר שדרוג עד שמפעיל יפנה** אפשר דחיסה מאבדת ללא כותרת לקוח** עַל. אתרים שמוציאים את הדחיסה לא מושפעים.

## סקירה כללית

OmniRoute מחיל את צינור הדחיסה הנבחר שנבחר** לִפנֵי** שליחת בקשות במעלה הזרם.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## מצבי דחיסה

### כבוי

לא הוחל דחיסה. כל ההודעות עוברות ללא שינוי.

### מצב Lite (חיסכון של 15%~, זמן אחזור של 1ms <)

Lite מבצע ניקוי פורמטים ויכול לקצץ תוצאות כלי קודם כאשר `compressToolResults` מופעל. התוכנית הבטוחה מריץ את Lite עם `compressToolResults: false` ושומרת על פלט כלי ייחודי מילה במילה.

| טֶכנִיקָה                   | תֵאוּר                                                        |
| ------------------------ | ----------------------------------------------------------- |
| `collapseWhitespace`     | מיזוג שורות ריקות רצופות ורווחים נגררים                     |
| `dedupSystemPrompt`      | הסר הודעות מערכת כפולות                                     |
| `compressToolResults`    | קצץ תוצאות כלי קודמות ל-Lite cap כאשר מותרים שלבים עם אובדן |
| `removeRedundantContent` | הסר הוראות חוזרות ונשנות                                    |
| `replaceImageUrls`       | קיצור נתוני תמונה של base64 URIs                            |

**הטוב ביותר עבור:** שימוש תמידי, זרימות עבודה קריטיות לבטיחות.

### מצב סטנדרטי (חיסכון של 30%~)

בהשראת [Caveman](https://github.com/JuliusBrussee/caveman) — מסיר מילות מילוי וניסוח מילולי תוך שמירה על משמעות:

- מסיר מילות מילוי ("בבקשה", "בעצם", "בעצם")
- מתמצת ביטויים מילוליים ("כדי" → "ל"כ, "כתוצאה של" → "בגלל")
- מסיר מסגור מנומס ("תהיתי אם אתה יכול...", "האם אפשר...")
- שומרת על מילות ספק ("כנראה", "אני חושב שכך"), כי חיתוך שלהן מציין ניחוש כעובדה
- 30 כללי + regex מכוונים להנחיות קידוד

**הטוב ביותר עבור:** זרימות עבודה יומיות של קידוד, צוותים מודעים לעלות.

### מצב אגרסיבי (~ של 50%)

ניהול היסטוריה חכם למפגשים ארוכים:

- **הודעות הזדקנות** — הודעות ישנות יותר נדחסות בהדרגה
- **דחיסת תוצאות הכלי** פלטי כלי — ארוכים קטועים או נמחקים (קווים first/last, סינון קו התאמה, דחיסה של מפתח JSON )
- **משמרות יושרה מבניות** — מבטיח שצמדי `tool_use` + `tool_result` יישארו עקביים
- **מודעות לחלון ההקשר** — מכבד את מגבלות האסימונים לכל דגם

**הטוב ביותר עבור:** הפעלות ניפוי באגים מורחבות, בסיסי קוד גדולים.

### מצב אולטרה (חיסכון של 75%~)

דחיסה מקסימלית עבור תרחישים קריטיים לאסימונים:

- **גיזום היוריסטי** גיזום אסימון של פרוזה מבוסס ציון —
- **שימור מבנה** בלוקי קוד מגודרים —, קוד מוטבע, URLs ומזהים הם מצבות ונתפרים מחדש מילה במילה, לעולם לא גזומים
- **שכבת SLM אופציונלית** — דגם מקומי קטן יכול לחדד את הפרום כאשר הוא מוגדר
- ללא תלות במצב אגרסיבי: הוא אינו מפעיל את הזדקנות ההודעות, דחיסת תוצאות הכלים או את סיכום ה-fallback (רק כשל בשכבת SLM יכול לנתב מעבר סתירה דרך אגרסיבי)

**הטוב ביותר עבור:** כאשר אתה פוגע במגבלות ההקשר שוב ושוב.

### מצב RTK (טווח של 60-90% במעלה הזרם)

מצב RTK מותאם לפלטי כלים מילוליים המופיעים בהפעלות של סוכן קידוד:

- מזהה מחלקות command/output כגון `git status`, `git diff`, `git log`, test runners, TypeScript/Vite/Webpack builds, ESLint/Biome/Prettier, npm audit/installs, Docker logs, infra output ותפוקת מעטפת גנרית
- מחיל חבילות סינון JSON מ- `open-sse/services/compression/engines/rtk/filters/`
- מייבא מסנני RTK TOML schema v1 מקבצי פרויקט או `filters.toml` גלובליים, עם אימות בדיקה מוטבע ו-trust-gating עבור קבצי פרויקט
- שולח 56 מסננים מובנים עם דגימות אימות מוטבעות
- מסיר רצפי בקרת ANSI, פסי התקדמות, שורות חוזרות ורעש שאינו ניתן לפעולה
- שומר על כשלים, שגיאות, אזהרות, קבצים שהשתנו, סיכומים וזנב הפלט הארוך
- תומך במסנני פרויקטים עם אמון, מסננים גלובליים ושחזור פלט גולמי אופציונלי

**הטוב ביותר עבור:** הפעלות של סוכן עם תמלילים של shell, build, test, git, grep וקובץ פלט.

### מצב מוערם (78-95% טווח כשיר)

מצב מוערם מפעיל מספר מנועים לפי הסדר. המובנה** חיסכון סטנדרטי** הפרופיל מתחיל ב- `session-dedup → lite`. ערימה לדוגמה עבור פלט כלים רועש ופרוזה מילולית היא:

```txt
RTK -> Caveman
```

סדר זה שומר תחילה על פלט terminal/tool קומפקטי, ולאחר מכן מחיל עיבוי סמנטי של Caveman על ההנחיה שנותרה בשפה הטבעית. ניתן להגדיר צינורות מוערמים באופן גלובלי או באמצעות שילובי דחיסה המוקצים לשילובי ניתוב.

**הטוב ביותר עבור:** הקשר מעורב עם יומני כלים גדולים בתוספת הוראות אנושיות או סיכומי עוזר.

---

## מתמטיקה של חיסכון במעלה הזרם

OmniRoute מתעד חיסכון בדחיסה משני מקורות: מדדי פרויקט במעלה הזרם והרכב המנוע של OmniRoute עצמו.

| מָקוֹר      | מספר README במעלה הזרם משמש כאן                                                                     |
| --------- | --------------------------------------------------------------------------------------------------- |
| איש מערות | `~75%` פחות אסימוני פלט, חיסכון תפוקה ממוצע של `65%` benchmark, טווח `22-87%` וכלי דחיסת קלט `~46%` |
| RTK       | חיסכון בפקודה-פלט `60-90%` ; אסימוני `~118,000 -> ~23,900` לדוגמה, או `79.7%` שנשמרו (`~80%`)       |

עבור עומסי tool/context חופפים, הדוגמה של RTK ו-Caveman עורמת את המנועים:

```txt
RTK -> Caveman
```

החיסכון המשולב הוא כפל, לא תוסף:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

מספר `78-95%` זה חל כאשר גם RTK וגם Caveman יכולים להפחית את אותו מטען input/context. מצב הפלט של Caveman הוא נפרד: כאשר הוא מופעל, השתמש בחיסכון בפלט של Caveman עצמו (ממוצע `65%`, `~75%` headline, `22-87%` range). החיסכון הכולל בחיוב תלוי בתמהיל prompt/output שלך.

### מה בעצם אומר "זכאי".

טווח הכותרות של 15-95% הוא אמיתי, אבל הוא חל רק על** מיותר או מילולי** תוכן — שורות שגיאה חוזרות, יומן בנייה ששולח דואר זבל באותה אזהרה, dump `grep` /file-read גדול מדי. זה כן** לֹא** כלומר כל בקשה חוסכת כל כך הרבה.

מאומת באופן אמפירי (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): `stacked` (RTK + Caveman) הפועל מול בלוק `tool_result` בצורת אנתרופית המכיל 300 קווי שגיאה זהים שנוצרו** חיסכון של 95.93% סמלי / חיסכון של 96.26% בתווים** — בריבוע בטווח המפורסם. אבל אותה צינור הפועל מול פלט כלי רגיל ולא מיותר (רשימת התאמה נקייה `grep`, קריאת קובץ קצר, טקסט שיחה רגיל) מייצרת בצורה נכונה** חיסכון כמעט אפס** , כי אין דבר שחוזר על עצמו להסיר ו- `validateCompression()` (`validation.ts`) מסרב לשלוח שכתוב שיפיל או ישנה בלוקי קוד, URLs, כותרות, גרסאות או מזהים קבועים ALL-CAPS.

זו התנהגות צפויה, בטוחה, לא באג: סשן קידוד שרובם קבצים נקיים reads/greps יראה חיסכון כולל צנוע אפילו עם דחיסה מופעלת במלואה, בעוד סשן שפוגע בלולאה כושלת או בבלינט פטפטני יראה את כל הטווח של 78-95% על התעבורה הזו. אל תשתמש באחוז החיסכון המצטבר הנמוך של הפעלה אחת, מכיוון שדחיסת ראיות מוגדרת בצורה שגויה. — בדוק אם פלט הכלי הבסיסי היה מיותר תחילה.

---

## המחשה חזותית של החיסכון בטוקנים

```
ללא דחיסה:          47K טוקנים נשלחו ל-LLM
עם Lite:            40K טוקנים נשלחו          (חיסכון של 15% — בטוח, מופעל תמיד)
עם Standard:        33K טוקנים נשלחו          (חיסכון של 30% — כללי דיבור בסגנון Caveman)
עם Aggressive:      24K טוקנים נשלחו          (חיסכון של 50% — התיישנות + סיכום)
עם Ultra:           12K טוקנים נשלחו          (חיסכון של 75% — גיזום היוריסטי)
עם RTK:             19K-5K טוקנים נשלחו       (חיסכון של 60-90% בפלט פקודות/כלים)
עם Stacked:         10K-2.5K טוקנים נשלחו     (טווח כשיר של 78-95% עבור RTK+Caveman)
```

---

## תְצוּרָה

### לוּחַ מַחווָנִים

לִפְתוֹחַ** הֶקשֵׁר** בלוח המחוונים:

- **איש מערות** בחירת מצב —, ערכות שפה, תצוגה מקדימה וברירות מחדל גלובליות
- **RTK** תצוגה מקדימה של פקודה-פילטר —, הגדרות בטיחות RTK וקטלוג מסננים
- **שילובי דחיסה** צינורות מנוע בשם — שהוקצו לשילובי ניתוב
- **הגדרות** מתג ראשי —, בחירת מנוע, הסכמה לדחיסה עם אובדן וסף הפעלה אוטומטית

### ביטול פר-קומבו

ב** לוח המחוונים → Context → Compression Combos** , הקצה שילוב דחיסה לשילוב ניתוב:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

זה מאפשר לך להשתמש בדחיסה מוערמת אצל ספקי free/coding תוך שמירה על מצב לייט במינויים בתשלום.

הקצאת "עקיפה פר-קומבו" זו היא פקד שונה מה-** מצב דחיסה משולבת ניתוב** override ( תגובות Default/Off/Lite/Standard/Aggressive/Ultra/Codex — הסכימה של השדה מקבלת גם `rtk`, `stacked` ו- `omniglyph`) — שהעקיפה אינה בוחרת צינור דחיסה-קומבו בשם; זה רק מגדיר את שדה `compressionMode` שאליו ייעץ `resolveCompressionPlan`. ניתן להגדיר אותו בכרטיס המשולב (`Dashboard → Combos`) או, מאז #6760, לכל משולבת ניתוב ברשימת "הקצה לניתוב" ב- `Dashboard → Context & Cache → Compression Combos`, ממש ליד תיבת הסימון של הקצאת צינור המתועדת למעלה. שני המשטחים נמשכים דרך אותה נקודת `PUT /api/combos/{id}`.

### ביטול לפי בקשה

הסר `x-omniroute-compression` כדי להשתמש בתוכנית המוגדרת, עם שלבים חסרי אובדן דילוג אלא אם המפעיל הצטרף. שלח את הכותרת כדי לעקוף את התוכנית עבור בקשת HTTP, או בלחיצת היד של Codex Responses WebSocket כדי להגדיר את העקיפה עבור כל פנייה בחיבור זה. מתגי הכיבוי הגלובלי ומתגי הכיבוי לכל מפתח עדיין תקפים; כותרת לא יכולה להפעיל מחדש את הדחיסה. מפתח עם רשימת מנועים מפורשת מגביל את המנועים שבהם הבקשה יכולה להשתמש.

| עֵרֶך           | אֵפֶקְט                                                                                 |
| ------------- | ------------------------------------------------------------------------------------ |
| `off`         | אין דחיסה עבור בקשה זו.                                                              |
| `default`     | פרופיל ברירת המחדל שמקורו בפאנל (מתעלם מהפרופיל הפעיל). מנועים אובדים נותרים כבויים. |
| `safe`        | השתמש בתוכנית המוגדרת עם השלבים שהוסרו.                                              |
| `allow-lossy` | שמור את תוכנית המפעיל של בקשה זו, כולל סיכומים, מסנני רלוונטיות ושכתובים של סגנון.   |
| `engine:<id>` | מנוע בודד כאשר מופעל, למשל `engine:rtk`. זוהי ההצטרפות לכל בקשה עבור אותו מנוע.      |
| `<combo>`     | שילוב עם שם, מותאם לפי שם (לא תלוי רישיות) תחילה, ולאחר מכן לפי id.                  |

לדוגמה, `x-omniroute-compression: engine:codex-responses` בוחר את המופעל** פלט כלי תגובות** מָנוֹעַ. `x-omniroute-compression: allow-lossy` שומר על התוכנית המוגדרת. שמות מצב חשוף כגון `standard` אינם בוררים אלא אם כן לפרופיל דחיסה שמור יש את השם הזה. מתעלמים מערכים לא מזוהים, ולכן הבקשה פועלת בהתאם למדיניות שהוגדרה.

כאשר ברירת מחדל, הפעלה אוטומטית או עקיפה של ניתוב עם אובדן משודרגים לאחור, OmniRoute שומר על סדר שלבים ללא הפסדים המזוהים מהצינור המוערם המוגדר. זה נופל בחזרה ל- `session-dedup → lite` רק כאשר שום צעד ללא אובדן מוגדר שורד.

חלונית ההגדרות** צינור יעיל** תצוגה מקדימה מציגה את התוכנית עבור בקשות רגילות, ואם מוגדרת, תוכנית נפרדת עבור בקשות העומדות בסף ההפעלה האוטומטית.

התוכנית המיושמת מהדהדת בחזרה בכותרת התגובה `X-OmniRoute-Compression: <mode>; source=<source>`, כאשר `<source>` הוא אחד של `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` או `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## מה מוגן

מנוע הדחיסה **תמיד משמר:**

- ✅ בלוקי קוד (מגודרים ובתוך השורה)
- ✅ כתובות URL ונתיבי קבצים
- ✅ מבני JSON ונתונים מובְנים
- ✅ מזהים ואסימונים טכניים מוגנים
- ✅ ביטויים מתמטיים
- ✅ הגדרות של קריאות לכלים/פונקציות
- ✅ הנחיות מערכת (במצב Lite)

שחזור הפלט הגולמי של RTK משחיר מפתחות API נפוצים, אסימוני bearer, אסימוני Slack, מפתחות גישה של AWS,
סיסמאות, אסימונים וסודות לפני שמשהו נשמר.

---

## סטטיסטיקות דחיסה

כל בקשה דחוסה כוללת נתונים סטטיסטיים ביומני השרת:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## מפת הדרכים לפי שלבים

| שלב    | מצבים                                                                                                                            | סטטוס   |
| ------ | -------------------------------------------------------------------------------------------------------------------------------- | ------- |
| שלב 1  | Off, Lite                                                                                                                        | ✅ הושק |
| שלב 2  | Standard, Aggressive, Ultra                                                                                                      | ✅ הושק |
| שלב 3  | RTK, Stacked, Compression Combos                                                                                                 | ✅ הושק |
| שלב 4  | Output Styles, SLM-tier Ultra, ערכת הערכה                                                                                        | ✅ הושק |
| שלב 4C | תקציב הקשר אדפטיבי ("חוגה") — מנוע חישוב + API (`contextBudget` ב-`PUT /api/settings/compression`) + פקדי מצב/מדיניות בלוח הבקרה | ✅ הושק |

---

## תודות

כללי הדחיסה של מצב Standard נוצרו בהשראת **[Caveman](https://github.com/JuliusBrussee/caveman)** מאת **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — הפרויקט הוויראלי "למה להשתמש בהרבה אסימונים כשמעט אסימונים עושים את העבודה". Caveman מדווח על `~75%` פחות אסימוני פלט, חיסכון ממוצע של `65%` בפלט במדדי ביצועים, טווח חיסכון בפלט של `22-87%` וכלי לדחיסת קלט בהיקף של `~46%`.

מצב RTK נוצר בהשראת **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** מאת **[RTK AI](https://github.com/rtk-ai)** — פרויקט עתיר ביצועים לדחיסת פלט פקודות עבור מסוף, בנייה, בדיקות, git וסינון פלט של כלים. RTK מדווח על חיסכון של `60-90%`, כאשר הפעלת הדוגמה ב-README שלו מציגה חיסכון של `~80%`.

---

## מערכות דחיסה מתקדמות

מעבר ל-7 המצבים שתוארו לעיל (המקור מקבל גם מצבי `codex-responses` ו- `omniglyph`, שמדריך זה אינו מכסה), הסעיפים שלהלן מכסים תכונות שפועלות בתוך או לצד אותם מצבים: דחיסה של תוצאת הכלים והזדקנות מתקדמת הם שלבים 1 ו-2 של המנוע האגרסיבי (מצב אגרסיבי ושלב `aggressive` של מצב צינור מוערם), ה-Stacked-Pippeline הוא ה-Stacked-Pippeline. `aggressive` ו- `ultra` ל- `standard` עבור ספקי שמירה במטמון בזמן שהדחיסה מופעלת, וסגנונות פלט Caveman וסגנונות פלט הם הוראות ניתנות למערכת, כבויות כברירת מחדל, שמעצבות את הפלט של הדגם במקום לדחוס את הבקשה.

### דחיסה מודעת למטמון

ספקים מסוימים (כמו Anthropic עם שמירה מיידית במטמון) תומכים** שמירה מהירה במטמון** , המאפשר להם לשמור חלקים מההנחיה במטמון כדי להפחית עלויות והשהייה. כאשר אחסון במטמון מופעל, דחיסה אגרסיבית יכולה למעשה** פְּגִיעָה** ביצועים מכיוון שהוא משנה את האסימונים המאוחסנים במטמון, ומבטל את תוקף המטמון.

מודול `cachingAware.ts` פותר את זה על ידי** זיהוי הקשר מטמון** ו** התאמת אסטרטגיית הדחיסה** לְפִיכָך.

#### איך זה עובד

1. **זיהוי הקשר מטמון** — סורק את גוף הבקשה עבור סמני `cache_control`
2. **זהה ספקי מטמון** — בודק אם ספק היעד תומך במטמון
3. **התאם אסטרטגיה** — משדרג לאחור `aggressive`/`ultra` ל- `standard` עבור ספקי שמירה במטמון
4. **דלג על הודעת המערכת** הנחיות המערכת — נשמרות בדרך כלל במטמון, אז אל תדחס אותן

עוזר האסטרטגיה גם מחזיר דגל `deterministicOnly`, אבל בונה התוכנית צורך רק את האסטרטגיה — שום דבר במורד הזרם לא קורא את הדגל היום.

#### דוגמה לקוד

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### מתי להשתמש

דחיסה מודעת למטמון היא** תמיד פועל** — אין צורך בתצורה. זה נכנס לפעולה בכל פעם שדחיסה מופעלת וספק היעד תומך במטמון מהיר (Anthropic, OpenAI וכו'); סמני `cache_control` מפורשים אינם נדרשים. — מטמון לבדו מפעיל את השדרוג לאחור, וסמנים לבד לעולם אינם עושים זאת (זיהוי סמן מזין טלמטריה של מטמון, לא החלטת האסטרטגיה).

OpenRouter נחשב כספק מטמון רק עבור דגמי `anthropic/*` : בקשות שומרות על נקודות השבירה של `cache_control` שהלקוח שלח (4 לכל היותר) והשומר מגן על הקידומת, בעוד שכל משפחת OpenRouter אחרת (`openai/`, `google/`, `qwen/`, ...) נשארת חשופה וחסרת שמירה.

#### יציבות קידומת (נקודות שבירה מתגלגלות)

ספק תואם קידומת שמור לפי תוכן, לא לפי המקום שבו נקודת הפסיקה יושבת — אלא נקודת השבירה מחליטה איזו קידומת מאוחסנת במטמון** בִּכלָל** . כאשר לקוח מזיז את נקודת השבירה שלו בכל סיבוב (Claude Code מסמן את ההודעה השנייה-לאחרונה), טרנספורמציה שמתנהגת אחרת על בלוק מסומן מייצרת גוף שההודעות המוקדמות שלו משתנות ככל שהסמן מתקדם. לאחר מכן, הספק מתאים רק עד לנקודת השבירה האחרונה שעדיין תואמת —, בדרך כלל המערכת מבקשת — ומחייבת מחדש את הכל אחריו.

לכן הדחיסה צריכה להישאר א** פונקציה טהורה של התוכן** : `cache_control` הם מטא נתונים שמועברים ללא נגיעה, אף פעם לא סיבה לדלג על בלוק. כלל זה מחייב את המנועים לכל הודעה; `session-dedup` (התוכן כבר נשלח בהפעלה זו), `read-lifecycle` (רק לאחר ש- read/write מאוחר יותר נוגע באותו נתיב) והזדקנות מתקדמת (מרחק פנייה) אינם פונקציות של ההודעה בלבד, וזו הסיבה שאותם מזהים נמצאים מחוץ לרשימת הלבנים של התזכירים הדטרמיניסטיים (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` דוחס `tool_result` מסומן בדיוק כמו אחד לא מסומן מסיבה זו (רגרסיה: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), והאזור החי (`liveZone.ts`) אוכף את אותו כלל רמה אחת למעלה על ידי שימוש חוזר בקידומת קפואה, יציבה בתים ושכבת-על רק על סמני הבקשה הנוכחית.

### הזדקנות מתקדמת

שיחות ארוכות צוברות תפניות רבות של מסרים, אך פניות ישנות הופכות לפחות רלוונטיות. `progressiveAging.ts`** משפיל הודעות לפי מרחק פנייה** (מרחק נמדד מסוף השיחה). עם ברירות המחדל הנשלחות (`verbatim: 2, light: 2, moderate: 3`):

- **2 פניות אחרונות (מרחק ≤ 2)** : נשמר מילה במילה
- **מרחק 3** : דחיסה של איש מערות (הסרת מילוי)
- **מרחק 4 +** : הודעות עוזר מסוכמות; הודעות משתמש מופחתות לשורה הראשונה שלהן, מוגבלת ל-120 תווים; תפקידים אחרים ללא פגע. הנחיות מערכת, הודעות שכבר ישנו והודעת המשתמש האחרונה נשמרות תמיד מילה במילה ללא קשר למרחק. שום דבר לא נשמט לחלוטין, ולא ניתן להגיע לרצועת `light` עם ברירות המחדל שנשלחו (`light` שווה `verbatim`).

#### דוגמה לקוד

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### מתי להשתמש

הזדקנות מתקדמת היא** תמיד פועל** עבור `aggressive` mode — זה שלב 2 של `compressAggressive()`. מצב אולטרה לא מפעיל אותו. זה יעיל במיוחד עבור:

- הפעלות קידוד ארוכות טווח
- שיחות מרובות ימים
- זרימות עבודה סוכניות עם שיחות כלים רבות

### מצב פלט איש מערות

Caveman output mode adds **system prompt instructions** that ask the model itself for terse output — the `lite` level asks for concise answers that keep full sentences, `full` asks it to "respond terse like smart caveman", and `ultra` asks for telegraphic output; instructions only ask, they cannot guarantee it. Requests receive them through `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` first resolves the selection with the back-compat shim (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), which, while `outputStyles` is empty, maps an enabled `cavemanOutputMode` to the `terse-prose` output style at `cavemanOutputMode.intensity` (see Back-compat below); a non-empty `outputStyles` selection is used as is, and `cavemanOutputMode.enabled` and `intensity` then have no effect, while its `autoClarity` toggle still applies. `outputMode.ts` holds the instruction texts (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), the content bypass and the placement helper that injection uses; its own `applyCavemanOutputMode()` injector has no production caller.

#### איך זה עובד

מצב זה אינו דוחס את הקלט. הוא מוסיף בלוק הוראות להנחיית המערכת (ראה כיצד פועלת ההזרקה להלן), וכל מצב דחיסת קלט שנבחר לבקשה עדיין פועל לאחר מכן, על הגוף שנושא כעת את הבלוק. לפני סעיף הגבולות המשותפים שכל רמה מסתיימת בו, רמת `full` האנגלית אומרת:

> "תגיב בקצרה כמו איש מערות חכם. זרוק מאמרים (a/an/the), מילוי (just/really/basically/actually/simply), נעימות, גידור. שברים OK. מילים נרדפות קצרות (גדול לא נרחב, תקן לא ליישם). שמור על כל החומר הטכני, הקוד, השגיאות, URLs, המזהים מדויקים."

זה עובד טוב במיוחד עבור:

- יצירת קוד (טרסר פלט = פחות אסימונים)
- שאלות ותשובות מהירות (אין צורך בהסברים מורחבים)
- עיבוד אצווה (מקסם את התפוקה)

#### מתי להשתמש

מצב פלט איש מערות הוא** הצטרפות** . עם דחיסה מופעלת (`enabled: true`, החלפת מאסטר בדף הגדרות דחיסה), הפעל אותו עם `cavemanOutputMode.enabled`; `intensity` בוחר את `lite`, `full` או `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

שילוב של דחיסה** מצב פלט** toggle (`outputMode`, level in `outputModeIntensity`) מגדיר את אותו מתג עבור הבקשות שהקומבו חל עליהן, והכלי `omniroute_set_compression_engine` MCP כותב את זה דרך הארגומנט ה-boolean `outputMode` שלו. בחירת `outputStyles` לא ריקה עדיפה על המתג הזה. בלוח המחוונים, הפעלת ה** פרוזה טרסה** סגנון פלט מזריק את אותו בלוק (ראה סגנונות פלט להלן).

### סגנונות פלט (קטלוג)

מצב הפלט של איש המערות למעלה הוא** נתיב מדור קודם בסגנון יחיד** . שלב 4 הכליל אותו לקטלוג של סגנונות פלט הניתנים לחיבור: `OUTPUT_STYLE_CATALOG` ב- `open-sse/services/compression/outputStyles/catalog.ts`. כל סגנון הוא הוראה המבקשת מהדגם עצמו פלט זול יותר; ניתן להפעיל סגנונות יחד ומוזרקים בסדר קטלוגי.

| סִגְנוֹן                       | `id`            | מה זה עושה                                                                                                                                                                                                | שפות הדרכה                                    |
| --------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| פרוזה טרסה                  | `terse-prose`   | זרוק filler/articles/hedging; לשמור על חומר טכני מדויק. אותו טקסט כמו מצב הפלט של איש המערות מדור קודם (מוזכר, לא הוקלד מחדש).                                                                            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| פחות קוד                    | `less-code`     | סולם YAGNI : שינוי העבודה הקטן ביותר, ללא הפשטות לא רצויות.                                                                                                                                               | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| קוקו (מפתח בכיר עצלן)       | `ponytail`      | "הקוד הטוב ביותר הוא הקוד שמעולם לא נכתב": שימוש חוזר בשכתוב >, סימפטום שורש >, הפרש העבודה הקצר ביותר.                                                                                                   | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| יש לי ADHD (פעולה ראשונה)   | `i-have-adhd`   | פעולה תחילה (command/path/snippet לפני פרוזה), מדרגות מוגבלות ממוספרות, צעד בטון ONE הבא, אין preamble/recap/closers. מותאם [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| מסנן UI נגד סלופ            | `antislop-ui`   | כל טכניקה ויזואלית חייבת לעבור מבחן מטרה (היררכיה, זהות, קריאה); ללא gradients/glass/glow ברירת מחדל, פלטת גג, ללא פריסות תבניות. שני סגנונות האנטי-סלופ מוסיפים גבול ללא-מתים-בקרות / ללא-תביעות-תביעות. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| עותק אנטי סלופ ופילטר אנושי | `antislop-copy` | עותק ספציפי (ללא מקף em, CTAs גנרי, buzzwords, סגירת צ'אטבוטים, עובדות מומצאות) בתוספת כללי אנשים: ניגודיות WCAG AA, מיקוד גלוי, טווח הגעה למקלדת, מצבי empty/loading/error, זרימה חוזרת לנייד.           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)            | `terse-cjk`     | תשובה `full`/`ultra` בסינית קלאסית (文言); `lite` מבקש רק תשובות קצרות ללא מילות פונקציה, נעימות או קישוטים.                                                                                              | zh (מגודר מקומי, ראה להלן)                    |

כל סגנון שולח שלוש רמות עוצמה — `lite`, `full`, `ultra` — וכל רמה מסתיימת בסעיף הגבולות המשותפים (`SHARED_BOUNDARIES` in `outputMode.ts`), ששומר על בלוקי קוד, נתיבי קבצים, פקודות, שגיאות ו- URLs מדויקים. הטקסטים ברמת `terse-prose` ו- `terse-cjk` מוסיפים מזהים לרשימה זו.

`terse-cjk` מגודר ל- `zh` בשני מקומות. הדף הגדרות דחיסה מפרט את השורה שלו רק כאשר שפת UI של לוח המחוונים היא סינית (`zh-CN` או `zh-TW`), ו- `applyOutputStyles()` מזרימה אותה רק כאשר השפה שנפתרה של הבקשה (ראה בחירת שפה להלן) היא `zh`. הסתרת השורה לא מנקה בחירת `terse-cjk` שנשמרה: ההגדרות API מקבלות כל מזהה סגנון, ושמירת סגנונות אחרים בעמוד שומרת אותו. בזמן בקשה, בדיקת השפה `applyOutputStyles()` היא שער המקום היחיד.

#### כיצד פועלת ההזרקה

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) פותרת את הבחירה מול הקטלוג (מזהים לא ידועים וסגנונות לא תואמים לאזור נשמטים, אף פעם לא שגיאה; בחירה שפותרת ללא סגנון משאירה את הגוף ללא שינוי, מדלגת כ- `no_styles`), משרשרת את ההוראות שנבחרו בסדר הקטלוגי, מצרף את פסקת הגבולות** פַּעַם** (בתוספת סעיף הבטיחות, `SAFETY_BOUNDARIES` או התרגום שלו, כאשר `less-code` או `ponytail` נבחרים), ומתחיל את הבלוק עם סמן אימפוטנציה בודד (`[OmniRoute Output Styles]`), כך שהחלה מחדש היא לא-אופ. כאשר לשפה שנפתרה (ראה בחירת שפה למטה) יש תרגום, ההוראה המקומית מוזרקת במקום אנגלית.

בדיקת האימפוטנציה פועלת לפני מעקף התוכן. אם סמן `[OmniRoute Output Styles]` כבר מופיע בשדה `system` ברמה העליונה, הודעת מערכת עם תוכן מחרוזת, או השדה Responses `instructions` עבור פורמט הבקשה המתאים, הגוף נשאר ללא שינוי כ- `already_applied`. ה** מעקף בהירות אוטומטית** toggle (`cavemanOutputMode.autoClarity`, פועל כברירת מחדל) בודק טקסט משתמש אנושי לאבטחה, פעולה בלתי הפיכה, הבהרה או מילות מפתח רגישות לסדר. הוא מדלג על תשובות עוזר, פלט כלי ורתום מקטעי `<system-reminder>` בתוך טקסט של משתמש. טקסט התזכורת המקורי עדיין מגיע לדגם. כברירת מחדל, הטקסט האנושי האחרון מחליט בכל סיבוב. עם `cavemanOutputMode.cacheStableDecision` מופעל (כבוי כברירת מחדל; הגדר אותו דרך `PUT /api/settings/compression`), בקשה שהיעד שלה תומך ב-prompt caching או הנושאת סמן מטמון מאפשרת להנחיה האנושית הראשונה להגדיר את הבחירה לשיחה. הודעות טקסט מאוחרות יותר שומרות על אותה קידומת מערכת ועל גבולות הבטיחות הקיימים של הסגנון. כיבוי של Auto-Clarity מדלג על בדיקת מילות המפתח. בקשות נושאות מדיה עדיין מדלגות על הזרקה בסגנון כדי לשמר הארקה מולטי-מודאלית.

כאשר המעקף מאפשר פנייה עם הודעות לעבור, `placeSystemInstruction()` משתמש במיקום התואם הראשון:

1. הודעת מערכת מובילה עם תוכן מחרוזת: הבלוק מצורף אחרי הטקסט שלו.
2. שדה `system` ברמה העליונה: הבלוק מצורף אחרי הטקסט של מחרוזת, או מתווסף כגוש טקסט חדש למערך בלוק תוכן.
3. הודעת המערכת הראשונה מאוחרת יותר עם תוכן מחרוזת: הבלוק מצורף אחרי הטקסט שלו.
4. בקשת Claude Messages הניתנת למטמון ללא הנחית מערכת, עם `cacheStableDecision` מופעל: שדה `system` החדש ברמה העליונה שומר את הבלוק בקידומת.
5. בקשת השלמות צ'אט הניתנת למטמון ללא הנחית מערכת, כאשר `cacheStableDecision` מופעלת: הודעת מערכת מובילה שומרת את החסימה באותו מיקום.
6. אחרת הוסף הודעת מערכת נגררת. תרגום Claude מטפל בו על פי מדיניות פניית המערכת של המסלול.

עבור גוף תגובות, Auto-Clarity בודק את מחרוזת `input` או שהמשתמש האנושי מפנה מערך `input`. הבלוק מצורף למחרוזת `instructions`, או הופך ל- `instructions` אם הגוף נושא `input` ואין לו מחרוזת `instructions`. גוף ללא שדה `instructions` של מחרוזת ולא מחרוזת או מערך `input` נותר ללא שינוי ומדלג כ- `no_messages`.

#### כיצד להפעיל

בלוח המחוונים:** Context דחיסה → הגדרות דחיסה** (`/dashboard/context/settings`), קטע סגנונות פלט: שורה אחת לכל סגנון עם מתג on/off ובורר רמות. סגנונות מזריקים בזמן שהדחיסה עצמה פועלת (החלפת מאסטר של הדף, `enabled`). ה** מעקף בהירות אוטומטית** מתג נמצא על** איש מערות** דף (`/dashboard/context/caveman`), בתוכו** מצב פלט** כַּרְטִיס. מבחינה תכנותית, תצורת הדחיסה ממשיכה את הבחירה כ:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: בעוד `outputStyles` ריק, הגדרת `cavemanOutputMode.enabled` מדור קודם ממפה ל- `terse-prose` ב- `cavemanOutputMode.intensity`. לאחר מכן הבלוק מתחיל עם הסמן `[OmniRoute Output Styles]`, שבו מזרק `applyCavemanOutputMode()` מדור קודם כתב `[OmniRoute Caveman Output Mode]`. מתחת לסמן, הטקסט תואם את ההזרקה מדור קודם ב-en, pt-BR, es, de, fr, it, ru, id ו-vi; ב-ja ו-zh זה נושא רווח אחד נוסף לפני סעיף הגבולות. `terse-prose` מתורגם ל-pt-BR, es, de, fr, it, ru, zh, ja, id ו-vi, כך שבקשה שהשפה הפתורה שלה היא `hu` מקבלת את הטקסט האנגלי שבו המזרק מדור קודם השתמש בהונגרית.

בחירת שפה בסגנון פלט (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): כאשר `languageConfig.enabled` פועל, `autoDetect` דוגמת טקסט של משתמש אנושי מ- `messages` או Responses `input` ומפעילה את גלאי השפה של מנוע Caveman (`detectCompressionLanguage()`). הוא קורא את ההנחיה האחרונה של משתמש הנושאת טקסט, או את הבקשה הראשונה בבקשת מטמון כאשר `cavemanOutputMode.cacheStableDecision` פועל. הגלאי מחזיר `zh` עבור טקסט עם תווי האן וללא קאנה; אחרת הוא מחזיר את מה מבין `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` ו- `id` שיש לו הכי הרבה רמזים, ו- `en` כאשר אף אחד לא תואם — טקסט שהוא לא יכול לסווג מקבל אנגלית, לעולם לא `defaultLanguage`, ו- `vi` לעולם לא מזוהה למרות שהסגנונות נשלחים `vi`. כאשר לבקשה אין טקסט של משתמש אנושי, או עם `autoDetect` כבוי, `defaultLanguage` חל, ולאחר מכן אנגלית. עם `languageConfig.enabled` כבוי, השפה היא — באנגלית אלא אם משולבת דחיסה חלה על הבקשה (משולבת שהוקצתה למשולבת הניתוב של הבקשה, או ששילוב ברירת המחדל של הדחיסה chatCore נופל עבור הצינור המובנה המוערם): החלת משולבת מפעילה את `languageConfig.enabled` עבור הבקשה הזו ומגדירה `defaultLanguage` הערך של zcombo'ed זה של ה-zcombo'd זה. החבילות של combo, אחרת החבילה הראשונה של המשולבת, שברירת המחדל היא `en`), בעוד שה- `autoDetect` השמור (מופעל כברירת מחדל) עדיין תקף. מנוע הקלט Caveman בוחר את שפת חבילת החוקים שלו באופן שונה — לכל חלק טקסט, וכאשר הזיהוי האוטומטי כבוי, מגודרים ב- `enabledPacks`.

מטריצת שפת הסגנון × מוצמדת על ידי `tests/unit/compression/output-styles-i18n-matrix.test.ts`: כל סגנון קטלוגי צריך ערך ב- `BASELINE_LANGUAGES` של המבחן; סגנון שאינו מוגבל ל-loce חייב לשלוח תרגום pt-BR ( `terse-cjk` עם locale-gated פטור מכלל זה) אלא אם כן הוא רשום ב- `KNOWN_ENGLISH_ONLY`, אשר עשוי להחזיק רק סגנונות ללא תרגומים כלל — סגנון רשום שיש לו תרגום כלשהו נכשל במבחן; וסגנון נכשל במבחן כאשר הוא מאבד שפה שהערך שלו ב- `BASELINE_LANGUAGES` מפרט. להוספת סגנון, ראה [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### דחיסת תוצאות הכלי

`compressToolResult()` ב- `open-sse/services/compression/toolResultCompressor.ts` דוחס טקסט של תוצאה של כלי עם** 5 אסטרטגיות** . הוא מנסה אותם בסדר הזה, והאסטרטגיה המאופשרת הראשונה שהבדיקה שלה תואמת את התוכן מחליטה את התוצאה:

1. **`fileContent`** : תוכן של 3 שורות או יותר שבהן לפחות שורה אחת, תוך התעלמות מהזחה מובילה, מתחילה ב- `import`, `export`, `function`, `class`, `const`, `let`, `var` או `return` (מילת המפתח בתוספת רווח), או עם `if`, `for` או `while` ואחריו `(` או רווח `(` שלו, 0 אחרונות ו- 2 שלו. האמצע הגלום מסומן.
2. **`grepSearch`** : תוכן בשורה אחת לפחות מהצורה `<path>:<digits>:`, שבה לטקסט שלפני הנקודתיים הראשון אין רווח לבן, שומר רק את השורות הללו, לכל היותר 30, ואחריהן ספירה של התאמות נוספות ורשימת הקבצים התואמים; כל שורה אחרת נשמטת. שורה אחת כזו מספיקה כדי להפעיל את האסטרטגיה, אז שורת יומן שמתחילה בחותמת זמן כמו `12:30:45` נחשבת גם כן.
3. **`shellOutput`** : פלט שמכיל רצף ANSI CSI (`ESC[` ואז ספרות או נקודות פסיק ואז אות, כמו בקודי צבע) או `$` ואחריו רווח לבן בכל מקום בטקסט מאבד את הרצפים הללו (הרחקות אחרות, כגון `ESC[?25l` או רצף כותרת חלון OSC, נשמרים) ושומר על 50 השורות הקולקטיביות האחרונות שלהן חוזרות על עצמן, עם קונסקצ'יק. מכיוון שהבדיקה הזו פועלת לפני `json` ו- `errorMessage`, JSON או פלט שגיאה שמכיל `$` כזה לעולם לא מגיע אליהם בזמן ש- `shellOutput` פועל.
4. **`json`** : מטען של JSON מעל 2,000 תווים שמתחיל ב- `{` או `[` (אחרי רווח לבן אופציונלי) ומנתחים מסוכמים: מערך של יותר מ-7 פריטים שומר על 5 ו-2 הפריטים האחרונים שלו ואת הספירה הכוללת שלו, ואובייקט שומר על 20 המפתחות הראשונים שלו, כאשר כל אובייקט מקונן או ערך אורך של מערך מוחלף על ידי `{…N keys}` (עבור ערך zq earray שלו) סמן `_remaining_<N>_keys` סופר את המפתחות שירד מעבר ל-20 הראשונים. ערכים סקלאריים מועתקים בשלמותם, כך שאובייקט של 20 מפתחות או פחות ללא ערכים מקוננים מוכנס רק מחדש —.
5. **`errorMessage`** : פלט שמכיל, בכל מקום ובכל אות, `error:`, `error` (המילה שלאחריה רווח, כמו ב- `no error found`), `[error]`, `exception:`, `exception` ואחריו רווח, `[exception]` או `traceback` שומרים על השורה הראשונה שלו, 10 השורות הבאות ו-3 האחרונות, עם סמן `… [N frames elided] …` ביניהם במקום הקווים. הסמן מופיע רק כאשר יותר מ-13 שורות עוקבות אחרי השורה הראשונה, ולכן פלט שגיאה של 14 שורות או פחות אינו מתקצר (ב-12 או 13 שורות כבר נשמרו 3 השורות החוזרות האחרונות).

לאחר התאמה של אסטרטגיה, אפילו כזו שלא חוסכת כלום, האסטרטגיות המאוחרות יותר לא מנוסים. כאשר אסטרטגיית ההתאמה לא שומרת אסימונים משוערים (אורך ÷ 4, מעוגל כלפי מעלה) — למשל קובץ דמוי קוד של 25 שורות או פחות, או מערך JSON מעל 2,000 תווים עם 7 פריטים או פחות — המנוע האגרסיבי שומר על תוצאת הכלי המקורית: שני המתקשרים (`compressAggressive()` ו- `compressAnthropicToolResultBlock()` עצמו נשארים `saved` 0 או מתחת ל- `compressToolResult()` עצמו) מחזיר את התפוקה של האסטרטגיה הזו. שלב התוצאה של הכלי אינו המילה האחרונה: סיכום ה-fallback של המנוע עדיין יכול לקצר הודעת `tool` או `function` ליותר מ-8,192 תווים (`maxTokensPerMessage`, 2,048, פעמים 4).

#### מתי להשתמש

דחיסת תוצאת הכלים היא שלב 1 של המנוע האגרסיבי (`compressAggressive()` in `open-sse/services/compression/aggressive.ts`), כך שהוא פועל במצב אגרסיבי ובשלב `aggressive` של צינור מוערם. הוא דוחס הודעות `tool` ו- `function` בצורת OpenAI ואת הטקסט בתוך בלוקים Anthropic `tool_result`. לכל אסטרטגיה יש מתג משלה תחת `aggressive.toolStrategies`, הכל פועל כברירת מחדל. בלוח המחוונים, המתגים נמצאים בדף איש המערות** מִתקַדֵם** הצג בזמן שהדחיסה מופעלת ומצב ברירת המחדל הוא אגרסיבי.

### צינור מוערם

מצב מוערם פועל** מספר מנועים ברצף** — בדרך כלל תחילה RTK (חיסכון של 60-90% בפלט הכלי), ואז Caveman על הטקסט הנותר (~ 46% חיסכון בקלט). מורכב, זה ה** טווח כשיר של 78-95%.** (ראה מתמטיקה של חיסכון במעלה הזרם למעלה): `1 - (1 - 0.60..0.90) × (1 - 0.46)` הוא ממוצע של ≈ 89%.

#### איך זה עובד

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### מתי להשתמש

השתמש במצב מוערם עבור:

- תהליכי עבודה עתירי כלים (קידוד אנטי, מחקר)
- עיבוד אצווה רגיש לעלות
- כאשר אתה צריך חיסכון אסימון מקסימלי

צינורות מוערמים מוגדרים באמצעות הגדרת הדחיסה הגלובלית `stackedPipeline`, או באמצעות משולבת דחיסה עם שם המוקצה לשילוב של ניתוב (ראה Per-Combo Override למעלה) — לא דרך auto-combo `modePack` (שדה זה רק משקלל מחדש את בחירת הדגם האוטו-קומבו, ו- `stacked` אינו שם חבילה חוקי).

---

## דריסות דחיסה לשילובים

ניתן לדרוס את מצב הדחיסה הגלובלי **עבור כל שילוב בנפרד** כדי לכוונן את ההתנהגות
למקרי שימוש שונים:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

אפשרות זו שימושית עבור:

- **שילובי קידוד**: השתמשו במצב `aggressive` להפעלות ארוכות
- **שילובי שאלות ותשובות מהירות**: השתמשו במצב `lite` לתגובות מהירות
- **שילובים עתירי כלים**: השתמשו במצב `stacked` לחיסכון מרבי
- **שילובי ייצור**: השאירו את הדריסה כבויה עבור ספקים המשתמשים במטמון — ההתאמה
  המודעת למטמון, שפועלת תמיד, משנמכת את `aggressive`/`ultra` ל-`standard` באופן אוטומטי
  (אין מצב `cache-aware` שניתן לבחור בו)

---

## ראו גם

- [תצורת סביבה](../reference/ENVIRONMENT.md) — משתני סביבה של דחיסה
- [מדריך ארכיטקטורה](../architecture/ARCHITECTURE.md) — הרכיבים הפנימיים של צינור עיבוד הדחיסה
- [מדריך למשתמש](../guides/USER_GUIDE.md) — תחילת העבודה עם דחיסה
- [דחיסת RTK](./RTK_COMPRESSION.md) — מסנני RTK, מודל אמון, שער אימות ושחזור פלט גולמי
- [מנועי דחיסה](./COMPRESSION_ENGINES.md) — Caveman,‏ RTK,‏ stacked, ממשקי API,‏ MCP ולוח מחוונים
- [תבנית כללי דחיסה](./COMPRESSION_RULES_FORMAT.md) — תבנית חבילת כללים ב-JSON
- [חבילות שפה לדחיסה](./COMPRESSION_LANGUAGE_PACKS.md) — כללי Caveman ייעודיים לשפה
