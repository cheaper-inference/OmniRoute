# SQLite Runtime Resolution (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/SQLITE_RUNTIME.md) · 🇪🇹 [am](../../../am/docs/ops/SQLITE_RUNTIME.md) · 🇸🇦 [ar](../../../ar/docs/ops/SQLITE_RUNTIME.md) · 🇦🇿 [az](../../../az/docs/ops/SQLITE_RUNTIME.md) · 🇧🇬 [bg](../../../bg/docs/ops/SQLITE_RUNTIME.md) · 🇧🇩 [bn](../../../bn/docs/ops/SQLITE_RUNTIME.md) · 🇧🇦 [bs](../../../bs/docs/ops/SQLITE_RUNTIME.md) · 🇨🇿 [cs](../../../cs/docs/ops/SQLITE_RUNTIME.md) · 🇩🇰 [da](../../../da/docs/ops/SQLITE_RUNTIME.md) · 🇩🇪 [de](../../../de/docs/ops/SQLITE_RUNTIME.md) · 🇬🇷 [el](../../../el/docs/ops/SQLITE_RUNTIME.md) · 🇪🇸 [es](../../../es/docs/ops/SQLITE_RUNTIME.md) · 🇪🇪 [et](../../../et/docs/ops/SQLITE_RUNTIME.md) · 🇮🇷 [fa](../../../fa/docs/ops/SQLITE_RUNTIME.md) · 🇫🇮 [fi](../../../fi/docs/ops/SQLITE_RUNTIME.md) · 🇫🇷 [fr](../../../fr/docs/ops/SQLITE_RUNTIME.md) · 🇮🇪 [ga](../../../ga/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [gu](../../../gu/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ha](../../../ha/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [hi](../../../hi/docs/ops/SQLITE_RUNTIME.md) · 🇭🇷 [hr](../../../hr/docs/ops/SQLITE_RUNTIME.md) · 🇭🇺 [hu](../../../hu/docs/ops/SQLITE_RUNTIME.md) · 🇦🇲 [hy](../../../hy/docs/ops/SQLITE_RUNTIME.md) · 🇮🇩 [id](../../../id/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ig](../../../ig/docs/ops/SQLITE_RUNTIME.md) · 🇮🇹 [it](../../../it/docs/ops/SQLITE_RUNTIME.md) · 🇯🇵 [ja](../../../ja/docs/ops/SQLITE_RUNTIME.md) · 🇬🇪 [ka](../../../ka/docs/ops/SQLITE_RUNTIME.md) · 🇰🇭 [km](../../../km/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [kn](../../../kn/docs/ops/SQLITE_RUNTIME.md) · 🇰🇷 [ko](../../../ko/docs/ops/SQLITE_RUNTIME.md) · 🇱🇹 [lt](../../../lt/docs/ops/SQLITE_RUNTIME.md) · 🇱🇻 [lv](../../../lv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ml](../../../ml/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [mr](../../../mr/docs/ops/SQLITE_RUNTIME.md) · 🇲🇾 [ms](../../../ms/docs/ops/SQLITE_RUNTIME.md) · 🇲🇹 [mt](../../../mt/docs/ops/SQLITE_RUNTIME.md) · 🇲🇲 [my](../../../my/docs/ops/SQLITE_RUNTIME.md) · 🇳🇵 [ne](../../../ne/docs/ops/SQLITE_RUNTIME.md) · 🇳🇱 [nl](../../../nl/docs/ops/SQLITE_RUNTIME.md) · 🇳🇴 [no](../../../no/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [or](../../../or/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [pa](../../../pa/docs/ops/SQLITE_RUNTIME.md) · 🇵🇭 [phi](../../../phi/docs/ops/SQLITE_RUNTIME.md) · 🇵🇱 [pl](../../../pl/docs/ops/SQLITE_RUNTIME.md) · 🇵🇹 [pt](../../../pt/docs/ops/SQLITE_RUNTIME.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/SQLITE_RUNTIME.md) · 🇷🇴 [ro](../../../ro/docs/ops/SQLITE_RUNTIME.md) · 🇷🇺 [ru](../../../ru/docs/ops/SQLITE_RUNTIME.md) · 🇱🇰 [si](../../../si/docs/ops/SQLITE_RUNTIME.md) · 🇸🇰 [sk](../../../sk/docs/ops/SQLITE_RUNTIME.md) · 🇸🇮 [sl](../../../sl/docs/ops/SQLITE_RUNTIME.md) · 🇷🇸 [sr](../../../sr/docs/ops/SQLITE_RUNTIME.md) · 🇸🇪 [sv](../../../sv/docs/ops/SQLITE_RUNTIME.md) · 🇰🇪 [sw](../../../sw/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ta](../../../ta/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [te](../../../te/docs/ops/SQLITE_RUNTIME.md) · 🇹🇭 [th](../../../th/docs/ops/SQLITE_RUNTIME.md) · 🇹🇷 [tr](../../../tr/docs/ops/SQLITE_RUNTIME.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/SQLITE_RUNTIME.md) · 🇵🇰 [ur](../../../ur/docs/ops/SQLITE_RUNTIME.md) · 🇺🇿 [uz](../../../uz/docs/ops/SQLITE_RUNTIME.md) · 🇻🇳 [vi](../../../vi/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [yo](../../../yo/docs/ops/SQLITE_RUNTIME.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/SQLITE_RUNTIME.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/SQLITE_RUNTIME.md)

---

OmniRoute מאתר את מנהל ההתקן של SQLite בעת ההפעלה באמצעות שרשרת גיבוי בת 5 שלבים:

1. **`better-sqlite3` המצורף** (דרך `dependencies` ב-`package.json`)
   — המהיר ביותר, קובץ בינארי מקורי, המותקן באמצעות `npm install` כאשר כלי בנייה זמינים.

2. **`better-sqlite3` המותקן בזמן ריצה** (בתוך `~/.omniroute/runtime/`)
   — מותקן באופן עצל בהפעלה הראשונה **או** באמצעות `scripts/build/postinstall.mjs → scripts/postinstall.mjs`.
   לפני הטעינה מתבצע אימות של בתי הקסם בקובץ `.node` המקורי (ELF / Mach-O / PE),
   כדי להתגונן מפני קבצים בינאריים פגומים או כאלה שנבנו לפלטפורמה אחרת.

3. **`node:sqlite`** (הספרייה הסטנדרטית של Node ≥22.5) — אינו דורש בנייה מקורית; משמש כאשר
   שני הנתיבים של better-sqlite3 נכשלים. ערכת התכונות מוגבלת.

4. **`sql.js`** (WASM) — אפשרות הגיבוי האחרונה. פועל בכל מקום, אך איטי יותר
   וכותב נתונים במרווחי זמן במקום באופן סינכרוני.

## מדוע המורכבות הזאת?

- **Windows EBUSY**: הפקודה `npm install -g omniroute@latest` עלולה להיכשל אם
  `better_sqlite3.node` של הגרסה הקודמת נעול בידי תהליך פעיל. ההתקנה בזמן
  ריצה בתוך `~/.omniroute/runtime/` עוקפת את מטמון npm הגלובלי.
- **אין כלי בנייה**: סביבות מסוימות (Windows ארגוני ללא VS Build
  Tools, תמונות Docker מינימליות) אינן יכולות להדר את `better-sqlite3`. מתקין זמן
  הריצה משיג קובץ בינארי שנבנה מראש ממאגר npm; מנהלי ההתקן החלופיים
  מבטיחים ש-OmniRoute עדיין יופעל גם אם פעולה זו נכשלת.
- **מערכות מנותקות מהרשת**: אם מאגר npm אינו נגיש, `node:sqlite`
  או `sql.js` מבטיחים פונקציונליות בסיסית.

## אימות בתי קסם

לפני טעינת קובץ `.node` שהותקן בזמן ריצה, OmniRoute קורא את 8 הבתים
הראשונים ומשווה אותם לחתימות הקסם המוכרות של הפלטפורמות:

| פלטפורמה              | בתים (hex)    | תווית       |
| --------------------- | ------------- | ----------- |
| Linux                 | `7F 45 4C 46` | `elf`       |
| macOS ‏64-bit BE      | `FE ED FA CF` | `macho`     |
| macOS ‏64-bit LE      | `CF FA ED FE` | `macho-le`  |
| macOS fat (אוניברסלי) | `CA FE BA BE` | `macho-fat` |
| Windows               | `4D 5A` (MZ)  | `pe`        |

חתימת קסם שאינה תואמת → המערכת מתעלמת מהקובץ, ושרשרת הגיבוי ממשיכה לשלב הבא.

## בודק את הדרייבר הפעיל

```typescript
import { getDriverInfo } from "@/lib/db/core";

const info = getDriverInfo();
// { source: "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js",
//   kind: "better-sqlite3" | "node-sqlite" | "sql-js" }
```

## שליטה ידנית

```bash
# דילוג על החימום שלאחר ההתקנה (להתקנות CI מהירות)
OMNIROUTE_SKIP_POSTINSTALL=1 npm install -g omniroute

# התקנה מחדש בכפייה של better-sqlite3 בזמן ריצה
rm -rf ~/.omniroute/runtime
omniroute  # יותקן מחדש בהפעלה הבאה

# בדיקה איזה מנהל התקן פעיל
omniroute config db-info  # (אם פקודת ה-CLI קיימת)
```

## אבחון השהיות סינכרוניות

בעת שימוש ב-`better-sqlite3`, הגדירו את `OMNIROUTE_SQLITE_SLOW_MS=200` לפני ההפעלה כדי
להפעיל מדידת זמנים למתאם הסינכרוני. כברירת מחדל היא כבויה. פעולה שהושלמה ונמשכה
לפחות מספר זה של אלפיות שנייה מפיקה אזהרת `[SQLITE-SLOW]`, לכל היותר פעם אחת
בעשר שניות לכל מתאם. האזהרה מכילה רק את מנהל ההתקן, סוג הפעולה
(`prepare`, `get`, `all`, `run`, `exec`, `pragma`, טרנזקציה או תחזוקה), ואת
משך הזמן באלפיות שנייה: ללא SQL, ערכים מקושרים, שורות, נתיבים או טקסט חריגה.

זהו כלי עזר לאבחון, לא מנגנון לקביעת זמן קצוב או לאופטימיזציה של שאילתות. הוא אינו יכול לדווח
על פעולה שלעולם אינה חוזרת, להבחין בין עבודת CPU להמתנות לדיסק, לזהות
את ה-SQL המדויק או לצפות בפעולות שבוצעו באמצעות הידית הגולמית של מנהל ההתקן.
משך הגיבוי האסינכרוני מוחרג במכוון; מנהלי התקנים אחרים של SQLite אינם
מנוטרים באמצעות אפשרות זו. השבתת המשתנה משחזרת את המתאם המקורי
ללא מעטפות מדידת זמן. לא מתבצעים שינויים בסכמת מסד הנתונים או בתצורה השמורה.

אזהרת ההשהיה של `/healthz` מדווחת על שיא ההשהיה של לולאת האירועים מאז הדגימה הקודמת,
ולא על הממוצע לאורך כל חיי התהליך. יש להתאים בין חותמות הזמן שלה לבין אזהרות על פעולות איטיות
ומדדי המארח/האחסון לפני שמייחסים השהיה ל-SQLite או לכשל בדיסק.

## חומר עזר

מימוש:

- `bin/cli/runtime/magicBytes.mjs` — כלי עזר לאימות בתי קסם של קבצים בינאריים
- `bin/cli/runtime/sqliteRuntime.mjs` — מאתר זמן ריצה בן 5 שלבים + מתקין עצל
- `bin/cli/runtime/index.mjs` — מתזמר ההפעלה (`warmUpRuntimes()`)
- `scripts/postinstall.mjs` — תפס שלאחר התקנת npm (חימום שאינו גורם לכשל)
- `src/lib/db/core.ts` — ייצואי `ensureDbInitialized()` / `getDriverInfo()`

## טופולוגיה של סופר יחיד (HA לא נתמכת)

שרשרת הנפילה של הנהג למעלה עדיין פועלת פנימה** תהליך אחד** . ברירת המחדל SQLite OmniRoute היא a** סופר יחיד** :

- אל תצרף שני העתקים OmniRoute לאותו קובץ `storage.sqlite`.
- בהתקנה חדשה ולאחר שדרוג, התהליך הראשון שפותח את מסד הנתונים יוצר או מעביר אותו. כל תהליך OmniRoute אחר באותו מכונה שפותח אותו בינתיים, למשל עורך שמריץ `omniroute --mcp`, מתעד שהוא ממתין וממשיך כשהראשון מסתיים. אם התהליך הראשון מת, הבא משתלט בבת אחת. אם הוא חי אך לא מסתיים תוך 10 דקות, תהליך ההמתנה נעצר עם שגיאה. ההמתנה משתמשת בקובץ ריק ליד מסד הנתונים, `storage.sqlite.migration-lock`. השאר את הקובץ במקומו.
- הפעלה מחדש של קונטיינר, פריסה מחדש, OOM kill או הפעלה מחדש HEALTHCHECK מורידה כל הפעלת SSE בטיסה. אין ניקוז הפעלה בנתיב המלאי.
- חיי תזמורת שמתייחסים ל- `/healthz` איטי כמת יהרוג את ההעתק היחיד. העדיפו TCP חיוניות + HTTP `/healthz` מוכנות. ראה [זמינות Docker Guide —](../guides/DOCKER_GUIDE.md#availability-default-sqlite-is-single-replica) [והמלצות בדיקה של Kubernetes](./MONITORING_GUIDE.md#kubernetes-probe-recommendations).
