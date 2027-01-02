# Compression Engines (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

הדחיסה של OmniRoute בנויה סביב חוזי מנועים. מצב יכול להפעיל מנוע אחד ישירות
(`caveman` או `rtk`) או צינור עיבוד מוערם ודטרמיניסטי שמפעיל כמה מנועים לפי הסדר.

## מצבים

| מצב          | נתיב מנוע                                                                 | קלט מיועד                                |
| ------------ | ------------------------------------------------------------------------- | ---------------------------------------- |
| `off`        | אַף לֹא אֶחָד                                                                 | שימור מהיר בדיוק                         |
| `lite`       | עוזרי מערות לייט                                                          | ניקוי תמידי בסיכון נמוך                  |
| `standard`   | איש מערות                                                                 | עיבוי מהירה בשפה הטבעית                  |
| `aggressive` | איש המערות + history/tool מסכמים                                          | מפגשי צ'אט ארוכים                        |
| `ultra`      | עוזרי + איש מערות זקה                                                     | שחזור הגבלת הקשר                         |
| `rtk`        | RTK                                                                       | Terminal, shell, build, test ו-git פלט   |
| `omniglyph`  | OmniGlyph                                                                 | הקשר כתמונה על חוט הספק המקומי           |
| `stacked`    | צינור מוגדר. פרופיל החיסכון הסטנדרטי המוזן משתמש `session-dedup -> lite`. | יומני כלים ופרוזה מעורבים, חסכון מקסימלי |

### פרופילי דחיסה OmniGlyph

מנוע `omniglyph` (חבילת `omniglyph`, 1.4.0 +) מקבל פרופיל סמנטי בעל שם, המוגדר באופן גלובלי דרך `omniglyph.profile` בהגדרות הדחיסה או לכל שלב דרך תצורת הצעד של הצינור המוערם:

| פּרוֹפִיל        | גְבוּל                                                                                |
| ------------- | ----------------------------------------------------------------------------------- |
| `aggressive`  | בְּרִירַת מֶחדָל. המדיניות שהקבלות שפורסמו מדדה מערכת תמונות —, מסמכי כלי והיסטוריה צפופה |
| `balanced`    | שומר על מצב חי, מגן על 8 הפניות האחרונות, ממוטט היסטוריה סגורה ישנה יותר            |
| `coding-safe` | שומר על סמכות, סכימות כלים ופלט כלים חי מקורי, מגן על 12 הסיבובים האחרונים          |
| `passthrough` | מסלולים ללא שינוי; המנוע נדלג                                                       |

הפרופיל הוא א** תקרה, לא רצפה** : `mergeCompressionProfileOptions` בחבילה מסרב לתת למתקשר לעקוף מחדש נתיב אובדן שהפרופיל נסגר, כך ש- `preserveSystemPrompt: false` לפי שלב לא יכול להפעיל מחדש את דחיסת המערכת תחת `coding-safe`.

נמדד על בסיס קוד זה: `coding-safe` ו- `balanced` מעלים `minCompressChars` למקסימום ושומרים על מערכת, סכימות כלים ותוצאות הכלים מקוריות, כך שהפעלה שעדיין לא צברה היסטוריה נעצרת ב- `below_min_chars` והמנוע לא הופך דבר. לכן ברירת המחדל היא `aggressive` ולא הפרופיל הבטוח ביותר.

החבילה פותרת את היקף המודל והפרופיל שלה מתוך תצורת הסביבה שלה. OmniRoute אף פעם לא מאציל את ההחלטה: המתאם מצמיד את שער הדגם להיקף המגביל ביותר של החבילה, כך שהגדרות סביבת המארח יכולות רק לצמצם את רשימת ההיתרים, לעולם לא להרחיב אותה מעבר לקבלות הנמדדות של OmniRoute.

## רישום מנוע

הרישום מתגורר `open-sse/services/compression/engines/registry.ts`. מנועים חושפים חוזה משותף:

- `id`: מזהה מנוע יציב כגון `caveman` או `rtk`
- `apply(text, config)`: נתיב ביצוע מדור קודם בשימוש על ידי צינורות מוערמים
- `compress(input, config)`: נתיב ביצוע ראשי המחזיר טקסט + סטטיסטיקות
- `getConfigSchema()`: מחזיר את הצורה דמוית JSON-Schema של תצורה חוקית
- `validateConfig(config)`: מחזיר `{ valid, errors[] }`

ההרשמה משתמשת `registerCompressionEngine(engine)` (או `registerEngine` למקרים מתקדמים), הקוראת `assertValidEngine()` ול- `validateConfig(defaultConfig)` לפני הקבלה. השתמש `unregisterCompressionEngine(id)` כדי להסיר מנוע בזמן ריצה.

`strategySelector.ts` רושם את המנועים המובנים לפני ריצת הדחיסה. זה מאפשר תצוגה מקדימה, דחיסה בזמן ריצה, מצב מוערם, בדיקות ומנועים עתידיים להשתמש באותו נתיב ביצוע.

### דחיסת תיאור MCP (קשורה)

רישום נפרד דוחס מטא נתונים של תיאור כלי MCP ברמת הרישום — ראה `open-sse/mcp-server/descriptionCompressor.ts` ו- [MCP-SERVER.md](../frameworks/MCP-SERVER.md). הוא עושה שימוש חוזר בכללי Caveman אך פועל על מטא נתונים של הכלים, לא על מטעני בקשה.

### מנועים מובנים נוספים

מעבר ל-Caveman, RTK ו- LLMLingua-2, הרישום שולח מספר מנועים מיוחדים ללא הפסדים / מבניים (בשימוש על ידי צינורות מוערמים, מגרש המשחקים ובדיקות):

| מָנוֹעַ                | תְעוּדַת זֶהוּת       | מה זה עושה                                                                                                                                               |
| ------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                 | `ccr`            | Content-Compress-Retrieve (H4): מחליף בלוקי טקסט רציפים גדולים בהפניות כתובות בתוכן, כך שבלוקים repeated/large נשלחים פעם אחת ומתייחסים אליהם לאחר מכן.  |
| מרווח ראש           | `headroom`       | SmartCrusher (H3 + N5): דחיסה טבלאית ללא הפסדים של מטענים הומוגניים של מערך JSON לצורת `[N rows]` עמודית.                                                |
| מיינן               | `ionizer`        | דגימת שורת Head/middle/tail עבור בלוקים הומוגניים גדולים מאוד, מאחסנת את האמצע הגלום כהפניה לתוכן CCR.                                                   |
| סשן-dedup           | `session-dedup`  | מניעת כפילויות של פניות צולבות כתובות בתוכן (בהשראת TokenMizer): מסירה טקסט שכבר נראה בפניות קודמות של אותה הפעלה.                                       |
| מחזור חיים של קריאה | `read-lifecycle` | הצטרפות, ברירת מחדל כבויה. מכווץ תוצאה של כלי קריאה לקטע קצר לאחר ש- Read/Write נוגע באותו נתיב. אובדן וסמנטי: הוא משכתב הודעה תור מוקדם יותר שכבר נשלח. |

**הוראת פרוטוקול אחזור CCR (#8033):** כאשר דחיסה משאירה סמן בבקשה, בהודעה או בתוך Claude `tool_result`, הצינור מוסיף הערה מערכת יחידה ואימתנית (מובילה עם `[CCR protocol]` sentinel). גוף Claude Messages מקבל את זה בסוף שדה `system` ברמה העליונה; גופים אחרים מקבלים הודעת `system` מובילה. הסמן הראשון בשיחה משנה אפוא את תחילת ההנחיה ועולה החמצה אחת של הנחיה-מטמון. ההערה מלמדת את המתקשר את חוזה הכלי → סמן: מה המשמעות של סמן `[CCR retrieve hash=<24hex> chars=N]`, שיש להעתיק את ה-hash מילה במילה (כל 24 תווי ההקסדה — שגוי-hashs הם הסיבה הסבירה להחמצות של "בלוק לא נמצא"), ושסמן `[dedup:ref sha=...]` פירושו "הסתכל אחורה בהיסטוריה", לא "קורא לכלי". הפתק מוזרק** רק כאשר `tools[]` המפורסם של המתקשר מוכיח שהוא באמת יכול להגיע `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — מתקשר רגיל תואם OpenAI ללא הכלי הזה לעולם לא מקבל הוראה להתקשר למשהו שהוא לא יכול להגיע אליו. אימפוטנציה נאכפת על ידי סריקת היסטוריית ההודעות עבור הזקיף לפני ההזרקה, כך שבקשות ריבוי פניות (המשמיעות שוב הודעות קודמות) אינן עורמות את הפתק פעם אחת בכל תור.

### רלוונטיות

הגדרת הצעד `compressToolResults` כבויה כברירת מחדל. ההצטרפות החסרה הזו משיגה תוצאות צ'אט של OpenAI בלבד וכלי Anthropic של לפחות 1,000 תווים בהשוואה לתור המשתמש האחרון עם טקסט. זה שומר על תוצאות מסומנות כשגיאות ופלט שנראה כמו קוד מקור ללא פגע. שורות ריקות, כותרות Markdown, קוד מוטבע, בלוקי קוד מגודרים ושורות עם מספרים, נתיבים, URLs, קידומות שגיאה, מסגרות מחסנית או צמדי `key=value` נשמרים מחוץ לתקציב התווים.

## איש מערות

מצב איש מערות מתמקד בעיבוי סמנטי של פרוזה רגילה:

- שומר על בלוקי קוד מגודרים, URLs, JSON, נתיבים ונתונים מובנים; קוד מרובה שורות לא מגודר מוגן רק כאשר רוב חזק של השורות שלו נראים כמו קוד (`caveman.ts:241`)
- מסיר מילוי, מסגור מנומס, הקשר חוזר וניסוח חיבור מילולי
- שומר על מילות ספק ("כנראה", "אני חושב כך") ומשאיר את המילים מיד לאחר שלילה לבד, למעט מאמרים וקיצורים
- תומך בחבילות כללי קבצים מודעים לשפה ב- `open-sse/services/compression/rules/`
- נשאר זמין דרך מצבי `standard`, `aggressive` ו- `ultra` מדור קודם

משטח לוח המחוונים הוא `Dashboard -> Context & Cache -> Caveman`.

Caveman במעלה הזרם מדווח `~75%` פחות אסימוני פלט, חיסכון בתפוקה ממוצעת `65%` במדדים עם טווח `22-87%`, וכלי דחיסה של קלט `~46%`. OmniRoute משתמש במספר צד הקלט של Caveman בעת תיעוד חיסכון מוערם prompt/context ; מצב פלט איש מערות נשאר תכונה נפרדת של תגובה-התנהגות.

## RTK

מצב RTK מתמקד בפלט פקודה וכלי:

- מזהה מחלקות פלט כגון `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go tests, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, עקבות מחסנית ויומנים גנריים
- מחיל את מסנני JSON המובנים מ- `open-sse/services/compression/engines/rtk/filters/` (הפעל `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` עבור הספירה)
- תומך בצינור ההצהרתי בסגנון RTK: הפשטת ANSI, החלפה, התאמה לקצר פלט, קווי strip/keep, חיתוך לכל קו, חיתוך head/tail/max-line ו-terpty fallback
- תומך במסנני פרויקטים בעלי אמון ב- `.rtk/filters.json` ובמסננים גלובליים ב- `DATA_DIR/rtk/filters.json`
- מסיר רצפי ANSI, רעש התקדמות, שורות חוזרות ולוח לא מועיל
- שומר על כשלים שניתנים לפעולה, אזהרות, סיכומים, קבצים שהשתנו והקשר זנב
- שומר על קווי תוצאה של ריצה (`VET_OK`, `exit code 0`, `SUCCESS`, סמני `[rtk:...]` משלו) דרך שלבי הקו: רק אבחון בסגנון `error`/`fail` היה מוגן קודם לכן, כך שרשימת כלול שתואמת שורה אחת `warning:` מחקה את ההוכחה היחידה שהריצה עברה
- מריץ את שלבי מחיקת השורות של מסנן (`includePatterns` / `dropPatterns` / `collapsePatterns`) רק כאשר הפקודה מאושרת (בטחון גלאי `>= 0.5`, או תבנית הפקודה של המסנן עצמו מותאם), מכיוון שגם בחירת המסנן נופלת בחזרה לקבצי תוכן ופגיעה אחת של תוכן היא confidence `0.25`: `cat README.md` חזר כאשר שני קווי המסנן התואמים את `* bullet` `git-branch`
- מסלק תוצאת כלי שמשרשרת מספר קבצים לכל קובץ (`--- path ---`, `=== path ===`, `<file path=...>`), כך שקבצים באמצע שומרים על הכותרת והתוכן שלהם במקום להיעלם מאחורי חתך שלם head/tail
- אופציונלי יכול לשמור על פלט גולמי שהותקן עבור recovery/debugging באמצעות מסלולי ניהול מאומתים

משטח לוח המחוונים הוא `Dashboard -> Context & Cache -> RTK`.

פרטים תפעוליים עבור מסננים מותאמים אישית, אמון, אימות ושחזור פלט גולמי בשידור חי ב- [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream מדווח על חיסכון `60-90%` עבור דחיסת פקודה-פלט. דוגמה של README שלו מראה הפעלה של 30 דקות Claude Code עוברת מאסימוני `~118,000` ל- `~23,900`, או `79.7%` נשמר.

## LLMLingua-2 (גיזום סמנטי)

מצב LLMLingua-2 מבצע** גיזום אסימון סמנטי** על פרוזה באמצעות מסווג אסימון ONNX קטן, המשלים את מנועי Caveman ו- RTK מבוססי כללים:

- דוחס פרוזה בהודעות שאינן מערכתיות בלבד; בלוקי קוד מגודרים ומבנים שמורים אחרים לעולם אינם משתנים
- מריץ את הקצה האחורי של `@atjsh/llmlingua-2` (ONNX via `@huggingface/transformers`) בשרשור עובד, כך שהסקת המודל לעולם לא חוסמת את לולאת אירוע הבקשה
- הוא** ניתן לערום** (`stackPriority` 35): בצינור מוערם הוא פועל אחרי המנועים המבניים (CCR, session-dedup, headroom, Caveman) אבל לפני `ultra`, שכן גיזום סמנטי הוא היעיל ביותר ב- — של טקסט שכבר דחוס מבחינה מבנית, למשל `rtk -> caveman -> llmlingua`
- **כשל-נפתח בכל שגיאה** (חסרים דגמים אופציונליים, השרצת עובד, טעינת מודל, הסקה או פסק זמן) → הטקסט המקורי מוחזר ללא שינוי, לעולם לא תהיה שגיאה

מיקום המנוע: `open-sse/services/compression/engines/llmlingua/`. משטח לוח המחוונים הוא `Dashboard -> Context & Cache -> LLMLingua`.

### דגמים

מודל ברירת המחדל הוא**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, מהיר). דיוק גבוה יותר** בסיס BERT** הדגם (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) זמין דרך שדה תצורת המנוע `model`. `@huggingface/transformers` מוריד את הדגם הנבחר בעצלתיים מה- HuggingFace Hub אל `${DATA_DIR}/models/llmlingua` בשיחה הראשונה (`modelStore.ts`); עקיפת תצורה `modelPath` מפנה אותו אל עותק מקומי במקום זאת (התקנות לא מקוונות / מרווחות אוויר).

### תלות אופציונלית והתקנה לפי דרישה

ערימת זמן הריצה LLMLingua היא** אופציונלי** . שלוש חבילות מוכרזות כ- `optionalDependencies` ב- `package.json` ונשמרות** חִיצוֹנִי** לפי ה-production build (`scripts/build/prepublish.ts` לא מאגד אותם):

| חֲבִילָה                       | גִרְסָה      | הערות                                |
| --------------------------- | --------- | ------------------------------------ |
| `@atjsh/llmlingua-2`        | `3.0.0`   | חבילת כניסה; מכריז על האחרים כעמיתים |
| `@huggingface/transformers` | `^4.3.2`  | טוען ומפעיל את דגם ONNX              |
| `js-tiktoken`               | `^1.0.20` | טוקנייזר                             |

`@huggingface/transformers` משותף עם נתיב ההטמעות המקומי וגם נמצא בצרור העצמאי. `@atjsh/llmlingua-2@3.0.0` מציץ עליו עם `^4.2.0`, כך שהוא כבר לא תומך Transformers.js v3. מאז 2.0.4, `@atjsh/llmlingua-2` כבר לא דורש `@tensorflow/tfjs`, מה שהסיר את התורם היחיד הגדול ביותר (TensorFlow.js) מחסנית SLM. תקן `npm install` (dev) מתקין את המחסנית האופציונלית באופן אוטומטי אלא אם הושמטו תלות אופציונלית.

**מאיפה הם באים:** תמונת Docker שפורסמה כוללת את החבילות הללו. חבילת npm לא נושאת אותם פנימה: npm מתקין אותם ליד OmniRoute, אלא אם הושמטו תלות אופציונלית. מבנה עצמאי מעתיק אותם מהשורש `node_modules` כשהם מותקנים שם.

כשהם נעדרים, שער התלות של העובד (בדיקה של פתרון `@atjsh/llmlingua-2` ב- `worker.ts`) נכשל והמנוע** כשל-נפתח בשקט** בחירה ב- — LLMLingua הופכת ל-no-op (טקסט הוחזר ללא שינוי, ללא שגיאה מתועדת). כדי להפעיל אותו בסביבה גזומה, התקן את המחסנית האופציונלית:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

הסרת `@tensorflow/tfjs` (2.0.4 +) מבטלת את תורם ~ 800 MB הדומיננטי בעבר — טביעת הרגל הנותרת היא זמני הריצה transformers.js + onnxruntime-node, בתוספת מודל TinyBERT (~ 57 MB) שהורדו בשימוש הראשון (לא דרך npm).

לכל סביבה:

- **Dev / `npm install`** — מותקן אוטומטית אלא אם עברת `--omit=optional` (או `--no-optional`). אין צורך בפעולה.
- **npm install גלובלי / עצמאי** — הפעל את פקודת ההתקנה שלמעלה בתוך ספריית החבילות המותקנות, או התקן מחדש מבלי להשמיט הגדרות אופציונליות.
- **Docker** — התמונה שפורסמה כוללת את החבילות, אז אין מה להתקין. הדגם עדיין מוריד מ- HuggingFace Hub בשימוש ראשון, אלא אם כן `modelPath` מצביע על עותק מקומי.
- **VPS (PM2)** התקן — ב- `node_modules` של האפליקציה, ולאחר מכן הפעל מחדש את התהליך כך שהעובד יבדוק מחדש את השער.
- **Next.js עצמאי (`npm run build` → `.build/next/standalone/server.js`)** . הפקודה בודקת תלות מקורית, בונה Next.js, ואז מפעילה `scripts/build/colocate-standalone.mjs` לאחר שהבנייה מצליחה. סקריפט ה-colocation מאגד את העובד עם esbuild ומעתיק את התלות האופציונלית שלו לעץ העצמאי מכיוון שה- Next.js trace משמיט אותם. Colocation הוא אימפוטנטי, והמנוע נכשל בפתיחה כאשר התלות שלו נעדרת.

**ודא שהוא פעיל:** כאשר LLMLingua נבחר, הפרוזה האמיתית למעשה מתכווצת (המנוע מפסיק להיפתח), והבקשה הראשונה מפעילה את הורדת הדגם ל- `${DATA_DIR}/models/llmlingua`. השער חוקר בכוונה רק `@atjsh/llmlingua-2` — שאר העמיתים הם ESM בלבד ו- `require.resolve` זורק עליהם גם כאשר הוא קיים — כך שהעובד עדיין נכשל-נפתח אם עמית כלשהו חסר באמת בזמן `import()`.

## צינורות מוערמים

מצב מוערם מפעיל את השלבים הכשירים בסדר צינור. הזרעים** חיסכון סטנדרטי** הפרופיל משתמש ב- `session-dedup -> lite`. שלבים חסרי אובדן דורשים [ביטול בקשה או הצטרפות למרכז השליטה](COMPRESSION_GUIDE.md#per-request-override). עבור יומנים רועשים מעורבים עם פרוזה מילולית, ערימה לדוגמה היא:

```txt
rtk -> caveman
```

השתמש בזה עבור הפעלות של סוכן קידוד שבהם הנחיה משלבת פלט פקודה עם פרוזה אנושית או עוזרת. RTK מפחית תחילה יומני כלים רועשים, ואז Caveman דוחס את השפה הטבעית שנותרה.

שלבי צינור מוגדרים עם `stackedPipeline` בהגדרות דחיסה או באמצעות שילובי דחיסה.

כאשר שני המנועים מפחיתים את אותו מטען מתאים, תרכובת חיסכון:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## מסנן עץ הנגישות של MCP

המסנן החכם לעץ הנגישות של MCP הוא שכבת דחיסה לאחר ביצוע, שפועלת על **תוצאות כלים** של MCP, ולא על הנחיות או הקשר. הוא מיועד למטעני הנתונים המפורטים של עץ הנגישות ושל תמונות מצב מהדפדפן, המוחזרים על ידי כלים כגון Playwright, שימוש במחשב ושרתי MCP לאוטומציית דפדפן.

### מה הוא עושה

1. **הסרת רעש** — מסיר רשומות כלליות/טקסטואליות ריקות (`- generic:`, `- text: ""`)
2. **כיווץ רשומות אחיות** — כאשר ≥ `collapseThreshold` (ברירת המחדל היא 30) שורות רצופות הן חזרות מבניות, מכווץ אותן ל־`collapseKeepHead` השורות הראשונות (ברירת המחדל היא 10) + סיכום ספירה + `collapseKeepTail` השורות האחרונות (ברירת המחדל היא 5)
3. **שימור הפניות** — עוגני `[ref=eXX]` הנדרשים על ידי Playwright/שימוש במחשב לעולם אינם משתנים
4. **חיתוך קשיח** — אם הטקסט לאחר הכיווץ עדיין חורג מ־`maxTextChars` (ברירת המחדל היא 50,000), הוא נחתך עם רמז ניווט כדי שהסוכן יוכל להמשיך לעבוד

### מיקום המנוע

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← נקודת הכניסה smartFilterText()
  collapseRepeated.ts ← אלגוריתם לכיווץ רשומות אחיות
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### הגדרה

נשלט באמצעות `compression.mcpAccessibility` בהגדרות הגלובליות (מיגרציה 056). הגדרת ברירת המחדל:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

המסנן מוחל רק על מטעני נתונים של תוצאות כלים שה־`type` שלהם הוא `"text"` ושאורכם חורג מ־`minLengthToProcess`. הוא אינו משפיע על דחיסת הנחיות או על מטעני נתונים של בקשות.

### חיסכון צפוי

60–80% בתוצאות של כלי תמונת מצב מהדפדפן, בהתאם למורכבות הדף. אלגוריתם הכיווץ הוא O(n) במספר השורות ומוסיף השהיה זניחה.

### מסנן זה לעומת מנועי הדחיסה שלעיל

| היבט        | Caveman / RTK / מוערם  | מסנן הנגישות של MCP                    |
| ----------- | ---------------------- | -------------------------------------- |
| יעד         | הנחיות / הקשר של בקשות | תוצאות כלי MCP                         |
| גורם מפעיל  | הגדרת מצב הדחיסה       | `compression.mcpAccessibility.enabled` |
| תחום        | כל הודעות SSE          | תוצאות כלים בלבד                       |
| עוגני הפניה | לא רלוונטי             | נשמרים ללא תנאי                        |

---

## שילובי דחיסה

שילובי דחיסה הם פרופילי דחיסה בעלי שם שניתן להקצות לשילובי ניתוב:

- `compression_combos`: מאחסן מצב, צינור עיבוד, תצורת RTK, תצורת שפה וסמן ברירת מחדל
- `compression_combo_assignments`: ממפה שילוב דחיסה לשילוב ניתוב
- שילוב זמן הריצה פותר שילוב דחיסה שהוקצה לפני דריסות כלליות של שילובים
- נתוני הניתוח כוללים `compression_combo_id` ו-`engine`

מיקום בלוח הבקרה: `Dashboard -> Context & Cache -> Compression Combos`.

## דרישות מוקדמות / מדריך למפעיל (CCR & session-dedup)

CCR (`ccr`) ו- `session-dedup` מחליפים או מחיקים טקסט ומשאירים א** סַמָן** מֵאָחוֹר. סעיף זה הוא ההפניה למפעיל עבור חיווט לקוח, קריאת שני הסמנים, ואחזור או אבחון של התוכן שנמחק. מכניקה של כל מנוע מכוסה לעיל; זוהי שכבת "איך אני מפעיל את זה".

### הובלות ונקודות קצה

ניתן להגיע לשרת MCP שחושף את כלי CCR בשלוש דרכים. ברירת המחדל של הבסיס URL הוא `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| תַחְבּוּרָה                         | URL / פקודה                             | הערות                                                                                                                    |
| ------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| HTTP ניתן להזרמה (לקוח, מומלץ) | `http://localhost:20128/api/mcp/stream` | נקודת הקצה הנוכחית שלקוחות MCP מדברים איתה.                                                                              |
| מורשת SSE singleton            | `http://localhost:20128/api/mcp/sse`    | הובלה יחידנית ישנה יותר. זֶה** נסגר** הפעלות ניתנות להזרמה; השתמש בלקוחות `streamable-http` נגד `/api/mcp/stream`, לא זה. |
| stdio                          | `omniroute --mcp`                       | עבור IDE MCP config שמוליד את התהליך. אין דגל `--dev` ; `omniroute --mcp` היא נקודת הכניסה של stdio.                     |

### שכבות אחסון (מה ששורד הפעלה מחדש)

CCR הוא א** דו קומתי** חנות, לא בזיכרון בלבד:

- **שכבת זיכרון לוהטת** — לכל בלוק כובע 2 MiB, לכל עיקרי 16 MiB, גלובלי 64 MiB. ברירת המחדל של ערכים היא 24 h TTL (מקסימום 7 ימים). אחזור MCP מלא מהזיכרון מוגבל ל-256 KiB; כל דבר גדול יותר עדיין נגיש דרך מצבי טווח / grep.
- **שכבת SQLite עמידה** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, מופעל כברירת מחדל) — מגבה את שכבת הזיכרון כך שבלוק ישרוד פינוי LRU, הפעלה מחדש או נחיתה אחזור במופע אחר. השורה שומרת על TTL של הבלוק, כך שבלוק מעבר TTL שלו נעלם משני השכבות.

שלושה שומרים שומרים על השכבה העמידה מוגבלת — בלוק נשאר זיכרון רק כאשר:

1. הבלוק נגמר** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. זמן הריצה הוא זמן ריצה בענן (ללא דיסק מקומי);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

So "the block disappeared" is not a blanket restart story: a sub-512 KB block on a local, non-cloud runtime survives a restart via the durable tier until its TTL runs out, provided its durable write succeeded. That write is best effort and runs off the request path: it is dropped while 1,000 durable writes are already pending, a SQLite write error is logged (`[ccr] durable persist failed`) and not retried, and a crash before the deferred write runs loses it too. Such a block stays memory-only and is gone after a restart. See [Environment reference](../reference/ENVIRONMENT.md) for the variable.

### שני הסמנים

| סַמָן                                   | מַשְׁמָעוּת                                                                                                            | מה הדגם צריך לעשות                                                                                                                                                    |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | בלוק גדול אוחסן בכתובת תוכן.                                                                                      | התקשר ל- `omniroute_ccr_retrieve` עם** 24-hex hash מועתק מילה במילה** כדי להחזיר את הטקסט המקורי.                                                                     |
| `[dedup:ref sha=…]`                   | `session-dedup` elided טקסט כבר נשלח בסיבוב מוקדם יותר של אותה הפעלה. זהו** מבט מכוון לאחור** , לא הפסד או שגיאה. | לַעֲשׂוֹת** לֹא** להתקשר לכל כלי ולעשות** לֹא** לנסות "לשחזר" את זה. ההופעה הראשונה של הטקסט היא העותק הקנוני; התור הנוכחי לעולם לא נכתב מחדש, הוא נמחק בפנייה מאוחרת יותר. |

המבט לאחור של `[dedup:ref]` הוא החלטה פרוטוקול מכוונת. — אין שחזור מראש שליחה. התייחס לזה כאל "הטקסט המדויק הזה כבר היה על הרשת מוקדם יותר בפגישה הזו."

### דרישות מוקדמות ללקוח

- **מפתח (סטדיו):** מתקשר מסוג stdio אינו נושא זהות לפי בקשה, ולכן הוא מאמת עם `OMNIROUTE_API_KEY` (מוגדר ב- `env` של שרת MCP ). בלעדיו המתקשר אנונימי וכלים הדורשים מנהל עלולים לדרדר.
- **`tools[]` הוא התנאי המקדים להזרקה.** הוראת פרוטוקול האחזור CCR (#8033) מוזרקת** רַק** כאשר ה- `tools[]` המפורסם של הבקשה מוכיח שהלקוח באמת יכול להגיע `omniroute_ccr_retrieve`. ההתאמה היא התאמה של קטע נגרר התחום על ידי מפריד (`__`, `.`, `/`, `:`) — אף פעם לא תת-מחרוזת חשופה — אז שם עם רווח שמות כגון `mcp__gateway__omniroute_ccr_retrieve` עדיין נחשב. `tools[]` חסר או לא תואם פירושו שההוראה _לא_ מוזרקת, לפי התכנון.
- **`codemode:false` (לקוחות OpenCode ).** ברירת המחדל של OpenCode היא מצב Code, המפרסם רק את הכלים המקוריים שלו למודל ו** לא** שים את כלי MCP ברשימת `tools[]` הילידים. הגדר `codemode: false` בערך השרת MCP כך שכלי `omniroute_ccr_*` יפורסמו. זהו א** לָקוּחַ** הגדרה, לא של OmniRoute. OpenCode שם לכלי `<server>_<tool>`, אז שרת שנקרא `omniroute` חושף `omniroute_omniroute_ccr_retrieve`; `_` הוא אחד מהמפרידים התואמים, ולכן הוראת CCR מוזרקת תחת השם הזה כאשר בקשה נושאת סמן CCR.
- **מנהלים.** אחסון ושליפה מבודדים לפי מנהל אימות (למפתח API ). מפתח רואה את הבלוקים שלו בלבד.

### היקפים לכל כלי

אכיפת היקף מופעלת תמיד עבור מתקשרי HTTP/SSE בעלי היקף צר. כלי `omniroute_` CCR דורשים:

| כְּלִי                      | תְחוּם                |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

היקף חסר מחזיר את an** תוצאת שגיאת כלי MCP** (`isError: true`, לא HTTP 403 — ה- `403 LOCAL_ONLY` הוא ה-Loopback הנפרד של route-guard auth): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` מפתח מרחוק מינימלי יכול להכיל `mcp:connect` (מאשר את ה- `/api/mcp/` local-only carve-out) בתוספת ה- read/write scope הספציפי שהוא צריך.

### מטריצת לקוח

| לָקוּחַ           | תַחְבּוּרָה                            | תצורה לשימוש                                                                                                                                                                                                                     | `tools[]` פורסם? (הוזרקה הוראת → CCR )                                                                                                            |
| -------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| קוד Claude     | זרם-http                          | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                | כן עם יכולת MCP — ; מוזרק.                                                                                                                        |
| Cursor / Cline | `stdio`** אוֹ** `streamable-http`  | stdio: `omniroute --mcp` עם `OMNIROUTE_API_KEY` ב- `env`; או ערך MCP מרוחק המצביע על `http://localhost:20128/api/mcp/stream` (ראה [מדריך ההתקנה → MCP Client Configuration](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | כן — לפרסם את הכלים `omniroute_ccr_*`.                                                                                                            |
| OpenCode       | זרם-http                          | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, פלוס `codemode: false`                                                                                                                                 | כלים המפורסמים רק עם `codemode: false`; ואז מוזרק, שם `omniroute_omniroute_ccr_retrieve` (ראה [דרישות מוקדמות של הלקוח](#client-prerequisites) ). |
| תואם OpenAI    | HTTP תואם OpenAI (השלמות של צ'אט) | לקוח סטנדרטי של השלמות צ'אט מול נקודת הקצה התואמת OpenAI                                                                                                                                                                         | **לְעוֹלָם לֹא** — למתקשר רגיל תואם OpenAI אף פעם לא נאמר להתקשר לכלי, וההוראה לא מוזרקת.                                                             |

### מגבלות שליפה ועימוד

תוצאות הטקסט של כלי MCP נחתכות סביב `mcpAccessibility.maxTextChars` (ברירת מחדל `50000`). אחזור `full` של בלוק מוגבל ל-256 KiB —** אין אחזור מלא בלתי מוגבל** . כאשר `chars=N` של בלוק גדול, דפדפו אותו במקום למשוך את כל העניין:

- הֲלָכָה לְמַעֲשֶׂה:**`chars > 40000` → השתמש ב- `mode`** , אף פעם לא מלא חשוף.
- `mode:"grep"` — regex `pattern` תואם שורה אחר שורה, עד 1,000 שורות תואמות (`unique: true` יורד חזרות), הכי זול עבור "מצא את השורה האחת שאני צריך".
- `mode:"lines"` — טווח קו עם 1 אינדקס; צריך גם `start` וגם `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n`.
- `mode:"stats"` — ספירת שורות, תו וביתים ללא הגוף.

השתמש `mode:"lines"` עם `start`/`end` כדי לעבור בלוק ארוך בדפים במקום לבקש את כל העניין בבת אחת.

### מתן שם לכלי

כלי האחזור נקרא כרגע `omniroute_ccr_retrieve` (הקידומת `omniroute_` היא פתרון מיושן להתנגשויות שמות חוצות שרתים). שם כלי נקי יותר עם סיומת מוגבלת ותיקון לתוצאות של MCP JSON קטוע אמצע מחרוזת עוקבים כמעקבים במעלה הזרם; דף זה מתעד את ההתנהגות הנוכחית, הנשלחת בלבד.

### מחזור החיים של הפגישה

הפעלות ניתנות להזרמה-HTTP מתבטלות והשרת קוצר אותן; חלון הסרק מוגדר על ידי `OMNIROUTE_MCP_SESSION_IDLE_MS` (ברירת מחדל 5 דקות; הפנייה לשם, לא ערך מקודד קשה, כך שדף זה אינו נסחף כאשר הוא משתנה). הסימפטום של הפעלה שקצרה בטלה הוא HTTP 404 עם `Unknown Mcp-Session-Id` — התרופה היא להתחבר מחדש או להפעיל מחדש את ההפעלה,** לֹא** כדי לסובב מפתח, לשנות טווח או לשנות שם של כלי.

## ממשק API

| נתיב                                   | מטרה                                                  |
| -------------------------------------- | ----------------------------------------------------- |
| `/api/settings/compression`            | הגדרות דחיסה גלובליות (כולל תצורת `mcpAccessibility`) |
| `/api/compression/preview`             | תצוגה מקדימה של כל מצב דחיסה                          |
| `/api/compression/language-packs`      | הצגת חבילות השפה הזמינות של Caveman                   |
| `/api/context/caveman/config`          | כינוי חלופי להגדרות Caveman                           |
| `/api/context/rtk/config`              | ברירות מחדל והגדרות של RTK                            |
| `/api/context/rtk/filters`             | קטלוג המסננים של RTK                                  |
| `/api/context/rtk/test`                | נקודת קצה לתצוגה מקדימה/בדיקה של RTK                  |
| `/api/context/rtk/raw-output/[id]`     | שחזור מאומת של פלט גולמי שעבר השחרה                   |
| `/api/context/combos`                  | פעולות CRUD על שילובי דחיסה                           |
| `/api/context/combos/[id]/assignments` | פעולות CRUD על הקצאות לשילובי ניתוב                   |
| `/api/context/analytics`               | כינוי חלופי לנתוני ניתוח דחיסה                        |

נתיבי ניהול דורשים אימות ניהולי או בדיקות מדיניות של מפתח API.

## כלי MCP

הדחיסה חושפת חמישה כלי MCP:

| כלי                                 | תחום הרשאה          | מטרה                                  |
| ----------------------------------- | ------------------- | ------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | הגדרות, נתוני ניתוח וסטטיסטיקות מטמון |
| `omniroute_compression_configure`   | `write:compression` | עדכון הגדרות גלובליות                 |
| `omniroute_set_compression_engine`  | `write:compression` | הגדרת מצב וצינור עיבוד אופציונלי      |
| `omniroute_list_compression_combos` | `read:compression`  | הצגת שילובי דחיסה                     |
| `omniroute_compression_combo_stats` | `read:compression`  | קריאת נתוני ניתוח לפי שילוב/מנוע      |

## תחולה והחרגות

**Embeddings לעולם אינם נדחסים.** `open-sse/handlers/embeddings.ts` לעולם אינו מפעיל מנוע
דחיסה כלשהו — גופי הבקשה/התגובה מועברים ישירות למבצע ללא שינוי.
כיום הדבר מובנה בארכיטקטורה (ל-embeddings ולהשלמות צ'אט יש מטפלים נפרדים), ולא נובע
מבדיקת זמן ריצה, אך משמעות הדבר היא שלחשש מעיוות וקטורים ב-#8034 אין משטח חשיפה
בנתיב ה-embeddings.

**מסנן החרגות לפי מודל/נקודת קצה (#8034).** עבור השלמות צ'אט, מפעיל יכול לציין
מזהי מודלים / יעדי `provider/model` שלעולם אין לדחוס — אמצעי הגנה שימושי אם
הדחיסה תחובר בעתיד קרוב יותר לנתיב הסמוך ל-embeddings, ושימושי באופן כללי
לכל מודל שעבורו חשובה הנחיה מדויקת ברמת כל בית (הערכות דטרמיניסטיות, תחיליות
רגישות למטמון וכדומה).

- שדה הגדרות: `exclusions?: string[]` בתצורת הדחיסה הגלובלית
  (`GET`/`PUT /api/settings/compression`), הנשמר באמצעות מרחב השמות הקיים `key_value` של הדחיסה
  (`src/lib/db/compression.ts`) — ללא טבלה חדשה.
- לשונית בלוח הבקרה: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- תחביר תבניות: `*` הוא התו הכללי היחיד. כל מטא-תו אחר של ביטוי רגולרי בתבנית
  עובר הברחה לפני ההתאמה, כך ש-`gpt-5.6` מתאים למחרוזת המילולית בלבד, ולעולם לא ל-`gpt-5x6`
  (בטוח מפני ReDoS, חסום בגודלו וללא כמתים מקוננים). ההתאמה אינה תלוית רישיות ומתבצעת מול
  מזהה המודל בלבד וגם מול הצירוף `provider/model` — `gpt-5-6`, `openai/gpt-5-6`
  ו-`openai/*` פועלים כולם, ו-`*` לבדו מחריג כל מודל.
- התאמה: `isCompressionExcluded()` / `normalizeCompressionExclusions()` בתוך
  `open-sse/services/compression/exclusions.ts`. הקובץ `chatCore.ts` בודק את היעד המוחרג
  מיד לאחר פתרון הגדרות הדחיסה, **לפני שמנוע כלשהו מופעל**, ומתייחס להתאמה
  בדיוק כאילו הדחיסה הושבתה באופן גלובלי — ניתן להוכיח שגוף הבקשה זהה
  ברמת כל בית. הדילוג נרשם באמצעות `writeCompressionSkip(..., "excluded")` לצורך
  נראות בנתוני הניתוח.
- ברירת המחדל (רשימה ריקה/חסרה): זהה להתנהגות שקדמה ל-#8034 — דבר אינו מוחרג.

## מגבלות ידועות

- **‏LLMLingua-2 (SLM) דורש תלויות אופציונליות הממוקמות יחד.** תהליך ה-worker פועל בגרסת
  production רק כאשר `@atjsh/llmlingua-2` והתלויות המקבילות שלו ממוקמים יחד בתוך
  `dist/node_modules` (ראו `scripts/build/colocateOptionals.mjs`,‏ #4286). בלעדיהם
  המנוע נכשל במצב פתוח (מחזיר את הטקסט המקורי). איתור ה-worker כבר אינו תלוי
  ב-`import.meta.url` (הוא נכשל בחבילה העצמאית) — הוא מעוגן ב-cwd של סביבת הריצה /
  `argv[1]`.
- **חבילות השפה `de` / `fr` / `ja` של Caveman הן חלקיות.** הן כוללות כללי `context` +
  `filler` + `structural`, אך אינן כוללות חבילות `dedup` / `ultra`, ולכן עוצמת `ultra`
  אינה חזקה יותר מ-`full` עבור שפות אלה (הן משתמשות רק בכללים שלהן — אין חזרה שקטה
  לכללי `dedup`/`ultra` באנגלית, שעלולים לשבש טקסט בשפות זרות).
  החבילות `en` / `es` / `id` / `pt-BR` מלאות. נשמח לקבל תרומות של `dedup.json` + `ultra.json`
  עבור החבילות החלקיות.
- **טלמטריה משולבת מציגה רק מנועים שביצעו דחיסה.** שלב בצינור עיבוד משולב שהמנוע
  שלו פעל אך הניב חיסכון של 0% מחזיר `stats:null`, ולכן אינו מופיע
  ב-`engineBreakdown` — ולא ניתן להבחין בינו לבין שלב שדולג. הבחנה בין
  "פעל, 0%" לבין "דולג" תחייב שינוי במודל הפירוט ונדחית למועד מאוחר יותר.

## מַתַן תוֹקֵף

השערים הממוקדים לאזור זה הם:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
