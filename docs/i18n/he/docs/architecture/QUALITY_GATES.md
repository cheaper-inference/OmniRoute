# Quality Gates Reference (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

מסמך זה הוא המקור המוסמך לכל שערי האיכות של CI ב-OmniRoute.
הוא מתאר כל שער, מה הוא מאמת, באיזו משימת CI הוא פועל, האם הוא משתמש
בקו בסיס מסוג ratchet או במדיניות עובר/נכשל, והאם הוא חוסם את הבנייה או משמש כהמלצה בלבד.

לסיכום קצר ולמדיניות רשימת ההיתרים, ראו את הסעיף "שערי איכות ו-Ratchets"
ב-`AGENTS.md`. להערכה הביקורתית, לסיווג הבשלות ולתוכנית השכפול שאינה תלויה בכלי
של אותה המערכת, ראו את
[מדריך שערי האיכות](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## מלאי שערים ופרופילי ביצוע

### קבלת מועמדים

תהליכי העבודה של CI ושל Quality Gates מפיקים כל אחד פסק דין יציב: `Gate / CI` ו־
`Gate / Quality`. מדיניות הקבלה המתועדת בגרסאות שלהן מונה כל משימת upstream כחובה או כהמלצה. משימת חובה רלוונטית חייבת להצליח: תוצאות חסרות,
מבוטלות, שנדולגו עליהן, ממתינות או לא מוכרות אינן יכולות לבסס PASS. סיווג תקף של
שינויים בתיעוד בלבד או בקטלוג בלבד יכול להפוך נתיב קוד ללא־רלוונטי;
PR ללא קוד חייב במקום זאת את משימת `test-doc-pinned` (תנאי `pr-without-code`);
PR במצב טיוטה אינו מועמד מאושר. תווית `hotfix` אינה פוטרת מהצגת ראיות.

שני תהליכי העבודה מכסים PRs אל ענפי main/release, דחיפות אל `main`, הפעלה ידנית
ואירועי merge-group. דחיפה, הפעלה ומשימת merge-group מריצות את הבחירה המלאה. דחיפות אל
`release/**` אינן מפעילות אותם (2026-10-18): כל שינוי כבר הריץ את המטריצה ב־PR שלו,
והשילוב לאחר המיזוג הוא באחריות Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forks וקבוצות מיזוג משתמשים ב־hosted runners עבור משימות שבדרך אחרת בוחרות
self-hosted runners; יש לוודא שקיבולת hosted מספקת לפני ההשקה.

PR רגיל מריץ את הבחירה המהירה. נתיבי `full-code` של מדיניות הקבלה
(package artifact, Electron smoke, Bun SQLite, ecosystem ו־protocol clients) רצים רק
בטיוטת תור של Mergify או בהרצה מלאה:
`gh workflow run ci.yml --ref <branch>`. חבילת האינטגרציה (`test-integration`, שני
shards) יצאה מהנתיבים האלה ב־2026-11-28 ורצה בכל PR קוד מוכן: בזמן שהיא רצה רק
באצווה של omni-queue, PR ששבר בדיקת אינטגרציה היה ירוק בפני עצמו ואדום באצווה.

Browser E2E (`test-e2e`, תשעה shards, תנאי `e2e-surface`) יצא מהם ב־2026-11-29 מאותה
סיבה: #21442 שינה חלונית של לוח מחוונים, דילג על E2E ב־CI שלו ונכשל במפרט באצוות
ה־omni-queue. הרצה מלאה עדיין מריצה אותו עבור כל שינוי עם קוד שאינו tests-only.
PR מוכן מריץ אותו, ו־`Gate / CI` דורש אותו, כאשר השינוי נוגע למשטח E2E; PRs אחרים
מדלגים עליו. המשטח הוא פלט יחיד של מסווג, `e2eSurface`
(`touchesE2eSurface()` בתוך `scripts/quality/classify-pr-changes.mjs`), שנקרא הן על ידי
ה־`if` של המשימה והן על ידי תנאי הקבלה. הוא קורא את מה שה־PR משנה מעל קצה הבסיס:
הקבצים של קומיט המיזוג שההרצה בודקת, מול ההורה הראשון שלו
(`scripts/quality/pr-merge-files.mjs`, שמועבר עם `--e2e-surface-from`). הדגלים האחרים
קוראים את `base.sha..head.sha`, וב־PR שנמצא מאחורי הבסיס ההפרש הזה מונה גם, בסדר הפוך,
את מה שהבסיס שינה מאז נקודת הפיצול (#21344, 103 קומיטים מאחור: 333 קבצים לעומת 8).
כאשר לא ניתן לקרוא את רשימת קומיט המיזוג, `e2eSurface` הוא `true`. המשטח:

- הממשק: תחום השינוי `ui` (`src/app/(dashboard)/**` ו־
  `src/shared/components/**`), שאר `src/app/**` ללא `src/app/api/**` וללא מטפלי
  הנתיבים (הדפים שמחוץ ללוח המחוונים, ה־layouts,‏ `globals.css`, דפי השגיאות) והערכת
  הספק `packages/ui-kit/**`, בכל מקרה ללא הבדיקות והמסמכים שלהם;
- הערכים שכל דף עובר דרכם: `src/proxy.ts` ו־`src/server/authz/**` (צינור
  ה־authz קובע את הגישה לכל דף, כולל הדרך אל `/login`),‏ `next.config.*`,
  `postcss.config.*`,‏ `package-lock.json` (שדרוג של `next`,‏ `react` או
  `@playwright/test` משנה את האפליקציה או את מריץ החבילה עצמו),‏
  `src/i18n/request.ts` ו־`src/i18n/routeNamespaces.generated.json`, ללא הבדיקות
  והמסמכים שלהם;
- הקבצים של החבילה עצמה: `tests/e2e/**` ללא קובצי `*.test.*` שנמצאים שם
  (`ecosystem`,‏ `protocol-clients` ו־`system-failover` שייכים למשימות אחרות;
  `testMatch` של Playwright הוא `**/*.spec.ts`, לכן מה שנחשב הם המפרטים והמודולים
  שלצדם שהם מייבאים),‏ `playwright.config.*`,‏
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` ו־`scripts/dev/run-next-playwright.mjs` (השרת
  ש־Playwright מפעיל).

נשארו בחוץ בכוונה, כדי ש־PR כזה עדיין יעמוד קודם במפרטי E2E באצוות ה־omni-queue:

- `package.json` לבדו: הסקריפטים שלו משתנים לעיתים קרובות ואינם משנים את האפליקציה
  (שדרוג תלות משנה גם את `package-lock.json`, שנחשב);
- `public/**`: קבצים סטטיים שהשרת מגיש כפי שהם;
- `src/i18n/messages/**`: שינוי בקטלוג בלבד אינו קוד, לכן ה־build שמשימת E2E זקוקה לו
  אינו רץ עבורו, וגל התרגום שייך לגרסה;
- hooks ומאגרי נתונים משותפים שמחוץ לנתיבים האלה: אין קידומת נתיב שתוחמת אותם ללא
  גרף ייבוא;
- קוד backend:‏ `src/app/api/**` וכל מטפל Next בנתיב
  (`route.ts`,‏ `.tsx`,‏ `.js`,‏ `.mjs`) במקום אחר תחת `src/app/**`, כגון
  `src/app/a2a/route.ts` ו־`src/app/healthz/route.ts`. מטפל תחת
  `src/app/(dashboard)/**` נשאר בתחום `ui`.

PRs שחייבים את תשעת ה־shards לפני `Gate / CI` בגלל תנאי זה, מלבד PRs של תכונות על
המשטח:

- ה־PR של הגרסה אל `main`, ברגע שהוא יוצא ממצב טיוטה: קומיט המיזוג שלו נושא את
  המחזור כולו;
- PRs של סנכרון חוזר (`main` אל `release/vX.Y.Z` הבא) שהמיזוג שלהם מביא קובץ ממשק
  או אחד מהערכים שלעיל;
- ה־PR של הרובוט מ־`chore/derived-refresh` כאשר הוא משנה את
  `config/quality/e2e-timings.json`.

כל קבלת JSON מזהה את ה־SHA שנבדק, את הרצת תהליך העבודה ואת ניסיון ההרצה.
ה־CLI דוחה אי־התאמה בין ה־SHA של ה־checkout לבין ה־SHA של האירוע. בדיקות תהליכי
העבודה קושרות את החברות במדיניות לרשימת ה־`needs` של משימת פסק הדין, כך שנתיב חדש
או שהוסר לא יוכל להיעלם בשקט. הקבלות מכסות את תהליך העבודה שלהן עצמן, לא פרסום,
פריסה או את המימושים הפנימיים של סורק המלצות קיים. הפעלת שני שמות הבדיקות בכללי
הענף היא שינוי מנהלי נפרד; הוספת משימות אלה אינה מגינה על ענף כשלעצמה.

### תור המיזוג

> **2026-11-19: תור המיזוג של Mergify הוצא משימוש** (החלטת הבעלים). `.mergify.yml` אינו
> מגדיר עוד תור ומסרב לפקודות Mergify שממזגות או משכתבות pull request.
> PR-ים של גרסאות ממוזגים ידנית בהתאם למערכת הכללים של המאגר "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) עד ש-omni-queue יפעל במצב חי, ולאחר מכן
> באמצעות omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). הטיפול של תהליכי העבודה בטיוטות Mergify
> שמתואר להלן עדיין נמצא ב-`ci.yml` וב-`quality.yml`, אך לא נפתחת עוד טיוטת Mergify.

התווית `queue` שולחת PR לתור Mergify (`.mergify.yml`). Mergify פותח טיוטת PR בענף
`mergify/merge-queue/`, CI מריץ שם את הבחירה המלאה, וה-PR המקורי מתמזג
כאשר `Gate / CI`, `Gate / Quality` ו-`Merge integrity (changelog + generated skills)` עוברים.

לאחר הוצאה מהתור, דחיפה אינה מחזירה תמיד את ה-PR לתור. יש להגיב עליו באמצעות `@mergifyio queue`.

### עריכות בכותרת/גוף של PR ושינויי יעד

`ci.yml`, `quality.yml` ו-`api-route-typecheck.yml` מאזינים לאירוע `edited` של
`pull_request`, ש-GitHub שולח עבור שני דברים שונים:

- **שינוי בסיס** (שינוי יעד, כמו בכל הקפאת גרסה). האירוע כולל
  `changes.base`. ההרצה מאמתת את ה-head על הבסיס החדש בדיוק כמו `synchronize`,
  בקבוצת המקביליות המשותפת, ולכן היא מבטלת את ההרצה המיושנת על הבסיס הישן.
- **עריכה של כותרת או גוף** (`changes.title` או `changes.body`, ללא `changes.base`). בוטים מבצעים
  כמה עריכות כאלה בכל pull request: Mergify כותב את סיכום התור שלו בטיוטות, CodeRabbit את
  הסיכום שלו, ואפליקציית Blacksmith את הכותרת התחתונה שלה. הרצה כזו מקבלת קבוצת מקביליות משלה
  (`-metadata-edit-<run_id>`), ולכן אינה יכולה לבטל את ההרצה האמיתית על אותו head, וכל
  משימה מדולגת, כולל `Merge integrity`. ההרצה מסתיימת ב-`skipped`.

אירוע `edited` שאינו מציין אף אחד מהשינויים מריץ הכול.

משימה שדולגה מקבלת שם לפי ביטוי ה-`name:` שלה שטרם הוערך, ולכן לכל משימה שבדיקתה
נקראת בשם על ידי צרכן (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) יש ביטוי שם. המשימה המדולגת של הרצת עריכה אינה מקבלת
לעולם את השם הנדרש, והבדיקה של ההרצה האמיתית נשארת החדשה ביותר בשם זה עבור כללי הענף,
Mergify ו-omni-queue. בדיקה שדולגה עם השם הנדרש הייתה נקראת כעוברת על ידי כללי הענף
וכנכשלת על ידי Mergify, ולכן היא הוציאה מהתור את #18961 באחד המקרים (2026-11-04).
omni-queue אינו מאפשר להרצה שהסתיימה ב-`skipped` להחליף את ההרצות האמיתיות
על אותו head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
החוזה מקובע באמצעות `tests/unit/ci-mergify-candidate.test.mjs` ו-
`tests/unit/merge-queue/workflows.test.mjs`.

### ראיות שנשמרות ב-reducer של הקבלה

`scripts/quality/validate-release-acceptance.mjs` מצמצם תוכנית שסופקה ואת המניפסטים שלה;
הוא אינו קובע שהתוכנית מכסה את צינור הגרסה המלא.
הדוחות שלו מגדירים במפורש `releaseAcceptance: false`, גם כאשר התוכנית היא
`VERIFIED`. תהליך העבודה `release-acceptance.yml` עדיין משתמש ב-fixtures צל, ולא בקבלות
אמיתיות של build, package, boot או promotion.

ה-CLI דורש `--evidence-root` כדי לאמת ראיות שנשמרו. הקבצים נפתרים
כ-`<evidence-root>/<artifact_id>/<member>` ומעובדים בגיבוב SHA-256. רשומת PASS
ללא ראיות, קובץ חסר או שהשתנה, נתיב לא בטוח או symlink מונעים אימות.
קבצים חסרים אינם שקולים ליומני הצלחה ריקים. בדיקות SHA/run/attempt קיימות
עדיין בלתי תלויות: בתים תואמים אינם יכולים להציל קבלה מיושנת. שלמות הקובץ אינה הוכחה
לאותנטיות של הביצוע או לקידום artifact.

### מצאי סריקה סטטית

מצאי כינויי ה-npm המנוהל בגרסאות והחברות בסריקה הסטטית נמצאים ב-
`config/quality/gate-manifest.json`. יש להריץ `npm run check:gate-manifest` כדי לאמת
שמות סקריפטים ופקודות מדויקות מול `package.json`; הוספות, הסרות וסטייה בפקודות
נכשלות גם ב-hook המקומי וגם במשימות סיווג השינויים ב-CI.
כינוי אינו משימת workflow, מופע matrix או מקרה בדיקה: אין להציג ספירות אלה
כאילו הן ניתנות להחלפה.

השתמשו ב-`npm run quality:scan -- --list` או ב-`npm run quality:scan:fast -- --list`
כדי לבדוק את הכינויים שנבחרו בלי להריץ אותם. ה-runner מפעיל את נקודת הכניסה של npm,
ולכן סביבת הריצה שלו (כולל Bun כאשר הוא מוגדר) נשמרת.
המניפסט מתעד כינויים שמחוץ לפרופילים האלה ככינויים שמופעלים בנפרד, ופקודות תחזוקה
אסורות בפרופילי סריקה לקריאה בלבד.

פרופילים אלה מכסים את הסריקה הסטטית בלבד. הם אינם מאשרים בדיקות מוצר,
כיסוי, אריזה, בדיקות חיצוניות או את קבלת הגרסה המלאה של מועמד.
הקבלה לתהליך העבודה משתמשת ב-`config/quality/admission-policy.json` המקושר וב-
`scripts/quality/admission-verdict.mjs`. פרופילי release-observer נשארים נפרדים;
יש לבדוק את הבדיקות והקבלות החלות עליהם באופן עצמאי. הפקודות הסטטיות המלאות של ה-observer
מוצהרות ב-`config/quality/release-green-static-profile.json`, כולל
`audit:deps`, בחירת mutation-test ובדיקות תרגום. ה-loader מאמת פקודות npm מול package.json
והצהרות CI/Quality שעברו מידול; הוא דוחה סטייה במקום לבצע אסימוני shell כארגומנטים.
פלט SKIP/INCOMPLETE נדרש של הסורק אינו יכול לבסס PASS. הפרופיל מתעד את ההחרגות החיצוניות שלו
ואינו מחליף כיסוי מתארח, מטריצות בדיקות, ראיות package או ראיות פריסה. מצאי הפרוזה שלהלן
הוא חומר עזר, ולא הוכחה ש-gate אכן הופעל.

הסקריפטים נמצאים תחת `scripts/check/` (gates של מדיניות) ו-`scripts/quality/` (מנוע ratchet).
מקור האמת של CI הוא `.github/workflows/ci.yml`.

### נתיב מהיר ל-PR של גרסה (`quality.yml`)

`.github/workflows/quality.yml` משלים את ה-CI ב-PRs ל-main/release, בדחיפות ל-`main`,
ב-dispatch ובקבוצות מיזוג. PRs משתמשים בבדיקות מהירות המסוננות לפי נתיבים. ה-build הכפול
שהיה מושבת לצמיתות הוסר; בדיקות ה-build/package/boot האמיתיות נשארות ב-CI.
חבילת הבדיקות וההרצה של vitest מתבצעות רק ב-CI (`Unit Tests (N/16)` ו-`Vitest`).

| Job                                              | Scope                                                                                                                 | Blocking       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | PRs של תיעוד/קוד; הפניות לתיעוד API ו-docs-all                                                                        | כן             |
| `Fast Quality Gates`                             | PRs של קוד; הבדיקות הסטטיות שאף job ב-ci.yml אינו מריץ, ratchets לקוד חדש, ratchet של TS7, בדיקות עמית שנשכחו (מייעץ) | כן             |
| `Impacted unit tests (TIA shadow)`               | PRs של קוד; בדיקות היחידה שהשינוי משפיע עליהן, כראיה עבור #8084 (מחוץ ל-`Gate / Quality`)                             | לא             |
| `Merge integrity (changelog + generated skills)` | PRs שאינם draft; סנכרון changelog ו-skill שנוצר                                                                       | כן, כולל forks |

#### דוח בדיקות עמית שנשכחו

`npm run check:forgotten-sibling-tests` מריץ שלב מייעץ של `Fast Quality Gates` ומשתמש מחדש
בפותֵר הייבואים שמאחורי מפת השפעת הבדיקות.
עבור כל מודול ייצור שהשתנה, הוא מדווח על שרשראות דטרמיניסטיות של
`changed module/symbol -> static consumer -> candidate sibling test` כאשר בדיקת המועמד
אינה קיימת ב-diff של ה-pull-request. סיכום ה-Markdown ותוצאת ה-JSON נשמרים
כ-artifact של ה-workflow בשם `forgotten-sibling-tests` לצורך כיול לפני כל פריסה חוסמת.

ייצואי barrel וייבואים דינמיים הם אבחוני פתרון בלבד; הם לעולם אינם יוצרים
ממצא חוסם. חריגים שנבדקו נמצאים ב-
`config/quality/forgotten-sibling-allowlist.json`. כל רשומה חייבת לציין את ה-consumer ואת בדיקת
המועמד, לספק נימוק ספציפי ולקשר ל-GitHub issue או pull request. רשומות פגומות נכשלות
במצב סגור. חריגים אינם יכולים לדכא בדיקת מועמד שנמחקה או diff שמוסיף `.skip`/`.todo`;
החלשת assertions ומיסוך אחר נשארים באחריות ה-gate החוסם באופן עצמאי
`check:test-masking`.

### Job: `lint`

מופעל עבור שינויי קוד ב-PRs שאושרו ל-`main` או ל-`release/**`. חוסם את המיזוג במקרה של כשל.

| סקריפט (`npm run ...`)            | מאמת                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | חוסם                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `check:node-runtime`              | גרסת Node.js נמצאת בטווח הנתמך                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | כן                                    |
| `check:cycles`                    | ייבואים מעגליים בכל רחבי `src/` + `open-sse/` (מבוססי AST, עם פתרון `paths` של tsconfig). ההרצה הבסיסית יוצאת עם קוד 1 בכל פעם שקיים מעגל כלשהו (במצב fail-closed מאז #15281) ומפרטת את רכיבי הקשירות החזקה (SCCs). `check:cycles:ratchet` (מה ש-CI מריץ) חוסם כאשר הספירה חורגת מתקרת `metrics.cycles` ב-`quality-baseline.json` — כרגע 14, עם `direction: down`, ולכן היא יכולה רק לרדת (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                              | כן (ratchet)                          |
| `check:boundary`                  | צימוד `open-sse → src`: ייבואים ייחודיים מקובץ לקובץ מהמנוע אל היישום (`scripts/quality/measure-boundary.mjs`; רשימת הקשתות היא צבר העבודה לתיקון פיצול הליבה/המודולים בגרסה v4). ההרצה הבסיסית מפיקה דוח מייעץ (זהה ל-`quality:boundary`). `check:boundary:ratchet` (מה ש-CI מריץ, וגם בלולאת ה-ratchet של שערי ה-fast-gates ב-`quality.yml`) חוסם כאשר הספירה חורגת מתקרת `metrics.boundaryOpenSseToSrc` ב-`quality-baseline.json` — הוגדרה בתחילה לפי המדידה 771, עם `direction: down`; האפשרות `--update` רק מורידה אותה; יחסית לבסיס ב-PRs (`--base-ref`, ראו להלן)                                                                                                                                                                                                                                                                                  | כן (ratchet)                          |
| `check:route-validation:t06`      | סכמות Zod קיימות בכל הנתיבים (מדיניות Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | כן                                    |
| `check:any-budget:t11`            | הספירה של `@ts-expect-error // any` אינה חורגת מהמכסה (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | כן                                    |
| `check:provider-consistency`      | לכל ספק ב-`providers.ts` יש רשומה תואמת ב-`providerRegistry.ts` (ולהפך, במסגרת רשימת ההיתרים)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | כן                                    |
| `check:model-lifecycle`           | שלוש טבלאות הניתוב המתוחזקות ידנית נשארות עקביות עם תמונת מצב מחזור החיים שנשמרה במאגר (#11503): `FITNESS_TABLE` (`taskFitness.ts`) אינו נותן ציון למזהה שיצא משימוש וש-`REGISTRY` יכול לנתב אליו; כל יעד של `BUILT_IN_ALIASES` קיים ב-`REGISTRY` ואינו מופיע בתמונת מצב המזהים שיצאו משימוש; כל מזהה שיצא משימוש ועדיין נמצא ב-`REGISTRY` מועבר הלאה או מופיע ב-`allowedRetiredInCatalog`; ואף מקור או יעד של `DEFAULT_DEGRADATION_MAP` אינו מופיע ככזה שיצא משימוש בתמונת מצב זו. בדיקה זו אינה מוכיחה שמודל מוגש כעת על ידי שירות upstream פעיל. לא מקוון — משווה מול `config/quality/model-lifecycle.json`, שמרוענן ידנית באמצעות `npm run quality:refresh-model-lifecycle` (רשת; אינו מחובר ל-CI). `allowedRetiredInCatalog` הוא מנגנון ratchet לצמצום הדרגתי: יש להוסיף רשומה רק עם issue למעקב.                                                    | כן                                    |
| `check:fetch-targets`             | כל `fetch("/api/...")` בצד הלקוח תחת `src/` נפתר ל-`route.ts` אמיתי                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | כן                                    |
| `check:deps`                      | כל התלויות שניתן להתקין באמצעות `npm install` בכל קובצי `package.json` במאגר נמצאות ב-`dependency-allowlist.json`; חבילות חדשות ללא נעילת גרסה או חבילות slopsquatted מסומנות                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | כן                                    |
| `audit:deps`                      | ביקורת `npm audit` של כל חמשת קובצי הנעילה העצמאיים (השורש, Electron, תוספי OpenCode בגרסאות v1/v2 והספק). המלצות אבטחה ברמת חומרה גבוהה וקריטית חוסמות pull request שמשנה קובץ `package.json` או `package-lock.json` של שורשים אלה, וכן כל הרצה שאינה של PR (ה-Release-Green הלילי פותח את base-red); pull requests אחרים מקבלים אזהרה. חריגים שנבדקו ובעלי תאריך תפוגה ב-`config/quality/dependency-audit-exceptions.json` (משותפים עם `check:vuln-ratchet`) יכולים לכסות המלצות אבטחה שאינן קריטיות של חבילת פיתוח בלבד, כאשר הן מופיעות ברשימה; ראו "חריגים להמלצות אבטחה של תלויות" להלן. ביקורות חסרות או שנכשלו מסומנות כ"לא שלמות" וחוסמות. גיבובי נעילה ודוחות לכל תחום נשמרים.                                                                                                                                                                  | כן                                    |
| `check:lockfile`                  | תקינות `package-lock.json` — רישום https, גיבובי integrity, ללא עקיפות מארח                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | כן                                    |
| `check:licenses`                  | רשימת היתרים של רישיונות SPDX עבור תלויות ייצור                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | כן                                    |
| `check:tracked-artifacts`         | ללא ארטיפקטים של build / קישורים סמליים של `node_modules` שנשמרו במאגר (מופעל גם ב־husky pre-commit;‏ pre-push קל בכוונה — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | כן                                    |
| `check:ai-attribution`            | ללא שורת סיום `Co-Authored-By` של AI/bot או כותרת תחתונה של יצירת AI ב־commits, בכותרת או בגוף של PR — כלל קשיח #16 (בלולאת fast-gates של `quality.yml` עבור PR→`release/**` — קורא את מטען האירוע, ללא פעולה מחוץ ל־PR — ובשלב ייעודי ל־PR בלבד ב־`ci.yml` lint עבור PR→`main`; וכן ב־hook של `commit-msg` ב־husky; מחברים אנושיים מותרים; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | כל החרגה של Vitest מציינת issue למעקב ומופיעה ב־`config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | כן                                    |
| `check:file-size`                 | קובצי מקור (`.ts`/`.tsx` ב־`src/`,‏ `open-sse/`,‏ `electron/`,‏ `bin/`) נשארים בגבולות `cap`, וקובצי בדיקות (`*.test.ts(x)`) בגבולות `testCap`; קבצים שהוקפאו ב־`file-size-baseline.json` (`frozen` / `testFrozen`) לא יגדלו מעבר לגודל המתועד שלהם                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | כן                                    |
| `check:error-helper`              | תגובות שגיאה ב-executors/handlers משתמשות ב-`buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | כן                                    |
| `check:migration-numbering`       | שמות קובצי המיגרציה: הסדרה הישנה `001`–`241` מוקפאת, וקבצים חדשים הם `YYYYMMDDHHMMSS_<description>.sql`. מול בסיס ה-PR, הבדיקה דוחה מיגרציה שהוסרה, מיגרציה ששמה שונה ללא רשומת תאימות, ומיגרציה שסדר הקבצים שלה שגוי או שנערכה כך שהסכמה הסופית שלה אינה שקולה. הבדיקה מופעלת גם בוו ה-pre-commit של husky כאשר ה-commit כולל קובץ תחת `src/lib/db/migrations/` (שמות, כפילויות והסדרה המוקפאת בלבד; ההשוואה לבסיס נשארת ב-CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:public-creds`              | אין `client_id`/`client_secret` מילוליים של OAuth או מפתחות Web של Firebase מחוץ ל-`publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | כן                                    |
| `check:db-rules`                  | אין SQL גולמי מחוץ למודולים של `src/lib/db/`; אין ייבוא מסוג barrel מ-`localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | כן                                    |
| `check:known-symbols`             | executors של ספקים, אסטרטגיות ניתוב ומתרגמים הרשומים בטבלאות השליחה שלהם תואמים לקבצים בדיסק — ללא סמלים מיותמים או לא מוצהרים                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | כן                                    |
| `check:route-guard-membership`    | כל נתיב שמפעיל תהליך-בן מסווג באמצעות `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | כן                                    |
| `check:test-discovery`            | כל קובץ `*.test.ts` / `*.spec.ts` במאגר נאסף על ידי לפחות מריץ בדיקות אחד (מנגנון ratchet: רשימת הקבצים היתומים ב־`test-discovery-baseline.json` יכולה רק להצטמצם)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | כן                                    |
| `check:test-tla-order`            | אף קובץ `node:test` תחת `tests/unit` אינו רושם בדיקה, מגיע ל־`await` ברמה העליונה ולאחר מכן רושם בדיקות נוספות (#18045; מנגנון ratchet: `test-tla-order-allowlist.json` יכולה רק להצטמצם)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | כן                                    |
| `check:agent-skills-sync`         | ארטיפקטים שנוצרו עבור כישורי הסוכן תואמים לקטלוג המקור שלהם (ללא סחיפה). מצב שחרור בודק כל מיומנות; PR של תכונה (מצב `pr`) בודק רק את המיומנויות שהטקסט שנוצר עבורן נערך — ראו [קבצים שנוצרו וקווי בסיס נגזרים](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:provider-asset-provenance` | ללוגואים/נכסים של ספקים יש רשומת מקור מתועדת                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `lint:json`                       | קובצי תצורה מסוג JSON ניתנים לניתוח ועומדים בכללי ה־lint של המאגר                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `typecheck:core`                  | הידור TypeScript ללא שגיאות (אזהרות מידע בלבד)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | כן                                    |
| `typecheck:noimplicit:core`       | `noImplicitAny` מחמיר — מכוון לעתיד; אתרי קריאה רבים שכבר קיימים עדיין זקוקים להערות טיפוס                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **מייעץ** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` מוגבל ל־`src/app/(dashboard)/**` (#7033) — רשימת ההיתרים המאושרת של 27 קבצים עבור `typecheck:core` אינה כוללת קובצי TSX של לוח הבקרה, ו־`next build` אף הוא לעולם אינו מבצע בדיקת טיפוסים (`next.config.mjs` מגדיר את `ignoreBuildErrors: true`), ולכן רגרסיות של מזהים מיותמים שם (#6625/#6909) לא היו גלויות ל־CI. מבצע השוואה מול בסיס ספירות קפוא לכל קובץ ולכל קוד TypeScript (`config/quality/dashboard-typecheck-baseline.json`, באותו דפוס של אכיפה מיושנת כמו `check:known-symbols`) — רק שגיאות חדשות מעבר לספירה שבבסיס גורמות לכשל בשער; יש להקטין את הספירה באמצעות `--update` כאשר שגיאה קיימת תוקנה.                                                                                                                                                                                                                                 | כן                                    |
| `check:build-typecheck`           | בדיקת טיפוסים של כל היישום בסביבת ייצור מעל `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), שאותם רשימת ההיתרים של 27 הקבצים ב־`typecheck:core` ושער לוח הבקרה אינם מכסים. מבצע השוואה מול `config/quality/build-typecheck-baseline.json`; ספירה חדשה או מוגדלת לכל זוג (קובץ, קוד) גורמת לכשל, וספירה נמוכה יותר מבקשת לבצע הקטנה מדורגת. `--update` מסרב לפעול כאשר הריצה מכילה זוג חדש או מוגדל, אלא אם הועבר `--force-regressions`, ומסרב לקובץ שהושתק לאחרונה אלא אם הועבר `--force-nocheck`, כך שהרחבת הבסיס כדי לקבל ריצה תקינה והענקת השתקה קבועה הן שתי פעולות מכוונות ונפרדות. `--force` ללא ארגומנטים נדחה. בנוסף, סורק את תחום הבנייה עבור `@ts-nocheck` מול `config/quality/ts-nocheck-baseline.json`, משום שקובץ המשתמש בו אינו מדווח כלל על אבחונים, וללא בדיקה זו הוא לא היה גלוי לאף שער. | כן                                    |

#### שתי תוכניות בדיקת טיפוסים נותנות תשובות שונות

`typecheck:core` ו־`check:build-typecheck` מקמפלים תוכניות שונות תחת אפשרויות
שונות, ואותו קובץ יכול להיות נקי באחת ומלא בשגיאות באחרת.

`tsconfig.build.json` מגדיר `"strict": false`, ולכן `noImplicitAny` כבוי. תצורת הליבה
מקמפלת רשימת היתרים מאושרת של 27 קבצים עם אפשרויות מחמירות יותר ועוקבת אחר גרף
הייבוא של כל רשומה, כך שגם קבצים שאינם מופיעים לעולם בתוכנית הבנייה עדיין נבדקים שם.

לתוצאה הזו יש חשיבות בעת ההערכה אם קובץ מוגדר כראוי: **אפס אבחונים
תחת `check:build-typecheck` אינם פירושם אפס**. הסרת `@ts-nocheck` מ־26
קבצים הראתה ש־23 מהם נקיים בתוכנית הבנייה; שישה־עשר מתוכם חשפו כ־120 שגיאות
של any משתמע בתוכנית המחמירה. יש לבדוק את שתיהן לפני שמכריזים שקובץ נקי.

### משימה: `quality-gate`

פועלת לאחר `lint` (היא קוראת את דוח ESLint של משימת ה־lint), במקביל לפלחי בדיקות היחידה
ול־`test-coverage`: היא אינה ממתינה לכיסוי. חוסמת מיזוג במקרה של כשל.

| Script                       | מאמת                                                                                                                                                               | חוסם                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `quality:collect`            | מפיק את `quality-metrics.json` (ספירות אזהרות/שגיאות של ESLint מדוח משימת הלינט, כיסוי OpenAPI וממשק המשתמש של i18n; אין דוח כיסוי במשימה זו)                      | כן (במעלה הזרם של ratchet) |
| `quality:ratchet`            | כל מדד ב-`quality-baseline.json`, למעט `coverage.*`, לא נסוג (`--allow-missing --except coverage.`; אזהרות ESLint ≤ לקו הבסיס)                                     | כן                         |
| `check:duplication`          | שכפול קוד (jscpd@4) אינו חורג מקו הבסיס ב-`quality-baseline.json`                                                                                                  | כן                         |
| `check:complexity`           | המורכבות הציקלומטית ברמת הקובץ אינה חורגת מהמכסה (ליבת ESLint: `complexity` וכן `max-lines-per-function`)                                                          | כן                         |
| `check:cognitive-complexity` | ratchet של מורכבות קוגניטיבית (`eslint-plugin-sonarjs`) — מעבר ESLint נפרד; CI מריץ את שניהם יחד כשלב היחיד `check:complexity-ratchets`                            | כן                         |
| `check:dead-code`            | ratchet של ייצואי קוד/קבצים שאינם בשימוש (knip) אינו נסוג ביחס לקו הבסיס                                                                                           | כן                         |
| `check:compression-budget`   | תקציב בדיקת ביצועי הדחיסה — רצפות החיסכון באסימונים לכל מנוע אינן נסוגות                                                                                           | כן                         |
| `check:type-coverage`        | ratchet של אחוז הטיפוסים (`type-coverage`) אינו נסוג; במידה רבה כולל בתוכו את `typecheck:noimplicit:core`                                                          | כן                         |
| `check:codeql-ratchet`       | מספר התראות CodeQL הפתוחות אינו נסוג (נקרא באמצעות `gh api`; דילוג תקין ללא אסימון) — תדירות הרענון וההפעלה הידנית: ראו "ratchet של CodeQL" להלן                   | כן                         |
| `check:type-scale-ratchet`   | סולם הטיפוסים של Kit: גדלים מתחת ל-12 px ו-`font-bold` בתיקיית `src/` בלבד יכולים רק לרדת (`typeScaleSubFloorSizes`, `typeScaleFontBold`); גם ב-hook של pre-commit | כן                         |

#### ה-ratchet של הכיסוי פועל ב-`test-coverage`

מדדי `coverage.*` של `quality-baseline.json` אינם נבדקים ב-`quality-gate`. משימת
`test-coverage` ("כיסוי") בודקת אותם בעצמה, מיד לאחר השלב שבונה את הדוח הממוזג
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` משאיר את המדדים ששמם מתחיל בקידומת, ו-`--except <prefix>`
  משאיר כל מדד אחר (`scripts/quality/lib/metric-filter.mjs`). עם `--only coverage.`
  האוסף קורא את סיכום הכיסוי ולא שום דבר אחר: אין סריקת ESLint ואין ארטיפקט לינט, ולכן
  `test-coverage` אינו תלוי ב-`lint`.
- ההרצה ב-`test-coverage` מחמירה: אין בה `--allow-missing`, ולכן מדד `coverage.*` של
  קו הבסיס שהדוח אינו כולל גורם לכישלון המשימה. מסנן שאינו בוחר אף מדד של קו הבסיס
  (שגיאת כתיב בקידומת) יוצא עם 2 במקום לעבור עם אפס מדדים.
- כל מדד בקו הבסיס נבדק בדיוק באחת משתי המשימות;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` קורא את קו הבסיס ואת `ci.yml`
  ונכשל כאשר שני החלקים חופפים או משמיטים מדד.

סיבת הפיצול: בעבר `quality-gate` המתין ל-`test-coverage` רק כדי לקרוא את סיכום
הכיסוי, מה שהציב את המשימה כולה בסוף הנתיב הקריטי של CI, וה-`--allow-missing` שלו
הפך דוח כיסוי חסר ל-ratchet כיסוי שדולג. כעת ה-ratchet-ים הדטרמיניסטיים רצים ללא תלות
בשאלה מה קורה ל-shard-ים של היחידות או למשימת הכיסוי. נסיגה בכיסוי נכשלת במשימת
`test-coverage` (בדיקה "כיסוי"), ולא עוד ב-"Quality Ratchet".

#### כיסוי יחידות: ממוזג לפי shard

כל shard של `test-unit` מאחד את כיסוי ה-V8 הגולמי שלו, ו-`test-coverage` מאחד את 16
התוצאות לדוח שקובע. בכל אירוע (בקשת משיכה, דחיפה, מועמד omni-queue,
`merge_group`, dispatch):

- כל shard מריץ את חבילת הבדיקות עם כיסוי V8 גולמי, אוטם אותו (`prepare-v8-coverage.mjs pack`),
  מאחד את הארטיפקט האטום לאגרגט חלקי אחד (`prepare-v8-coverage.mjs merge-shard`,
  עם הקבלה, האימות והאיחוד שבהם משתמש `prepare`) ומעלה אותו בשם
  `coverage-partial-<attempt>-<shard>`. החלקי כולל את המניפסט הגולמי האטום שממנו
  הוא אוחד (`pack-manifest.json`, בייט אחר בייט). shard שעבר בהצלחה אינו מעלה דבר
  נוסף; shard שנכשל עדיין מעלה את הקבצים הגולמיים שלו בשם
  `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` בוחר את המפיק של כל shard באמצעות `select-v8-coverage.mjs <receipt> 16
partial` (הניסיון האחרון של ה-shard, שהצליח, כאשר שלבי האריזה, האיחוד וההעלאה שלו
  הושלמו: הכלל שלפיו הארטיפקטים הגולמיים פעלו, בהתאם למדיניות הקבלה העצמאית שלו
  `v8-shard-partial-provenance-v1`), מוריד את 16 החלקיים לפי מזהה הארטיפקט, מאחד אותם
  (`prepare-v8-coverage.mjs combine`) ומפיק את דוח c8 עם הספים ועם ה-ratchet של הכיסוי שלעיל.

הוא נכשל במצב סגור. `combine` עוצר את המשימה לפני ש־c8 פועל כאשר חלקי חסר, שייך לניסיון, להרצה או למועמד אחר, שונה (ה־hash הארוז או הגולמי שלו), הוא ארטיפקט גולמי תחת שם של חלקי, אינו אחד מאלה שהקבלה בחרה, מוזג תחת שורש checkout שונה מזה של האחרים, או מצהיר על קלטים גולמיים, בתים או מקורות מועמדים שאינם המניפסט החתום שהוא נושא. `prepare` ו־`merge-shard` מסרבים לחלקי תחת שם של ארטיפקט גולמי, וכל shard צפוי חייב להביא כיסוי שעבר instrumentציה. הבדיקה מול המניפסט החתום היא הצהרתית: היא מוכיחה שהחלקי והמניפסט שהוא נושא תואמים זה לזה, אך לא שהחלקי נוצר מאותם קבצים גולמיים, ולכן חלקי שזויף ונחתם מחדש עם מניפסט תואם עובר, כפי שארטיפקט גולמי מזויף עבר קודם לכן. `tests/unit/build/v8-shard-partials.test.mjs` ו־`tests/unit/build/v8-partial-selection.test.mjs` מקבעים את הסירובים;
`tests/unit/build/ci-coverage-per-shard.test.mjs` מקבע את תהליך העבודה ומריץ את שלביו מקצה לקצה.

נמדד בהרצות האמיתיות (46251359087 ו־46277472990): חלקי שוקל 25–29 MB, בעוד שהארטיפקט הגולמי של ה־shard שקל 2.6–2.8 GB. הרצת shard מתארכת ב־40–70 שניות: `merge-shard` נמשך 55–90 שניות, וההעלאה הגולמית שאותה הוא מחליף נמשכה 15–26 שניות. ה־shard האיטי ביותר שנמדד, כשהמיזוג כלול בו, נמשך 27.8 דקות, בערך 7 דקות מתחת למגבלה של `test-unit`, העומדת על 35 דקות (בכל אירוע). לשלב המיזוג יש שתי תקרות, כך שמיזוג שנתקע מכשיל את השלב וה־shard עדיין שומר את הקבצים הגולמיים שלו: הפקודה פועלת תחת `timeout --kill-after=30s 300` בתוך מעטפת המשימה, ו־`timeout-minutes` של השלב, העומד על 6 דקות, נשאר רשת הביטחון של סוכן ההרצה. התקרה של הסוכן לבדה לא הופעלה כאשר shard 3 של מועמד b156 נתקע (משימה 142010779551, שבוטלה במגבלת המשימה 30 דקות לאחר מכן). הערימה שלו היא 2048 MB לכל isolate של V8: ה־thread הראשי ועד 4 thread-ים של אימות נשארים בתוך 16 GB של ה־runner, כאשר 8192 MB לכל אחד אפשרו 40 GB. הזמן חוזר ב־`test-coverage`: הוא כבר לא מוריד את הארטיפקטים הגולמיים (126–259 שניות; 211 MB של חלקיים במקום 21.8 GB), כבר לא מפנה תחילה את שטח הדיסק של ה־runner (52–147 שניות; ל־runner מתארח היו 87 GB פנויים לפני שהשלב הזה פעל), וכבר לא מריץ את הקיפול הגולמי, שגרם ל־Merge + report + gate להימשך 711–764 שניות; `combine` נמשך 26–29 שניות.

**שינוי אחד במספרים.** הקיפול לכל shard תואם לקיפול המלא של כל קלט גולמי בספירת ההרצות בכל offset של כל פונקציה (87,079 פונקציות הושוו באותה הרצה, לאף אחת לא הייתה ספירה שונה), וכך גם בהצהרות, בשורות ובפונקציות, שהיו זהות. הוא אינו תואם לאופן שבו טווחים סמוכים מקוננים: ספריית המיזוג מחברת טווחים סמוכים בעלי אותה ספירה בכל שלב, ולכן הקינון תלוי בסדר שבו הדגימות נפגשות, ו־c8 סופר ענף אחד לכל טווח. באותה הרצה הקיפול לכל shard ספר 1,360 ענפים מכוסים נוספים ו־1,359 ענפים נוספים בסך הכול: 84.86% הפכו ל־84.93% (+0.07 נקודה). זהו שינוי חד־פעמי של השיטה, לא רעש: שינוי הסדר של אותם קלטים בקיפול המלא שינה את ספירת הענפים שלו ב־5 לכל היותר מתוך 10,838 במדגם של 159 קבצים גולמיים. סף הכיסוי אינו משתנה בגלל זה:
`coverage.branches` (baseline 65.08, כיוון up) נכשל רק בירידה, ו־`--require-tighten` הוא בגדר ייעוץ בעוד ש־`_policy.requireTighten` הוא `false` (שלב המהירות). ה־baseline נמדד מחדש על ידי ה־release, ולא על ידי שינוי זה.

**כיצד הוחלט על המעבר.** עד המעבר, מיזוג לכל shard רץ במצב shadow בבקשות pull, לצד הקיפול המלא, ו־`scripts/ci/compare-v8-coverage-shadow.mjs` השווה בין השניים (הארטיפקט `coverage-shadow-compare`, נשמר במשך 14 ימים). השדה `acceptable` שלו דרש גם שסכומי הענפים יישארו בתוך רעש הסדר שנמדד (0.05% מהייחוס), אך ההבדל בקינון שתואר לעיל חורג ממנו מעצם הגדרתו, ולכן הקריטריון למעבר הוא `equivalent`: אותם קלטים, סקריפטים, פונקציות ומפות מקור, אותה ספירה בכל offset, והצהרות, שורות ופונקציות זהות. הקיפול המלא
(`prepare`, ש־`select-v8-coverage.mjs` עדיין משרת כאשר לא מצוין kind) וההשוואה נשארים לשימוש מקומי: קפלו את אותם ארטיפקטים גולמיים חתומים בשתי הדרכים והשוו.

**מגבלה ידועה.** חלקי אינו נושא ראיות לטרנספורמציה, ולכן `combine` אינו יכול להשליך את הפריסה של shard אחד ממקור על גבי אחר: הוא מסרב מראש לחלקיים שמוזגו תחת שורשי checkout שונים (`partial-checkout-roots-differ`). runners מתארחים מבצעים checkout תחת נתיב אחד, ולכן ה־shards שבהם לעולם אינם שונים. משתנה המאגר ששולח את test shards של בקשת pull ל־slots המתארחים עצמאית (כבוי מאז 2026-10-28) מריץ אותם תחת נתיבים שונים: כאשר הוא מופעל, משימת Coverage של כל בקשת pull כזו נכשלת עם הסירוב הזה עד שחלקיים יישאו את הראיות הללו (`docs/ops/RUNNER_BOX.md`).

ידוע שמקרה אחד משנה את ספירות ההרצה: דגימה ברמת פונקציה (ללא פירוט בלוקים) שנושאת ספירה. V8 מדווח על פונקציות ללא פירוט בלוקים רק כאשר הן מעולם לא הורצו, ולא הופיעה אף אחת עם ספירה ב־171 אלף דגימות פונקציה אמיתיות; המיזוג המצטבר ישמור את הספירה של שתי הדגימות הראשונות מסוג זה, ולכן התוצאה תהיה תלויה בשאלה אילו דגימות נפגשות ראשונות.

### משימה: `quality-extended`

משימה מעורבת, ללא `continue-on-error` ברמת המשימה: שלב שמעביר את `--ratchet` נכשל במשימה במקרה של נסיגה שנמדדה מול `quality-baseline.json`. רק `check:circular-deps` ושלב התקנת הסורק הם בגדר ייעוץ (`continue-on-error: true` ברמת השלב). הסורקים החיצוניים מותקנים באמצעות `gh release download`; `check:secrets` מדלג על עצמו (exit 0) כאשר gitleaks חסר, בעוד `check:vuln-ratchet`, `check:workflows` ו־`check:openapi-breaking` נכשלים במצב סגור כאשר המדידה שלהם חסרה.

| סקריפט                   | מאמת                                                                                                                                                                                       | חוסם                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `check:circular-deps`    | אין תלויות מעגליות (dpdm)                                                                                                                                                                  | **מייעץ**                               |
| `check:bundle-size`      | גודל ה־Bundle אינו חורג מהמגבלה; גודל שלא ניתן למדידה גורם גם הוא לכישלון                                                                                                                  | **חוסם עם --ratchet**                   |
| `check:secrets`          | סריקת סודות (gitleaks) — מדלג אם הקובץ הבינארי אינו קיים                                                                                                                                   | **חוסם עם --ratchet**                   |
| `check:vuln-ratchet`     | פגיעויות בתלויות (osv-scanner) אינן נסוגות — `--ratchet` נכשל כ־INCOMPLETE (קוד יציאה 2) אם לא בוצעה מדידה                                                                                 | **חוסם עם --ratchet**                   |
| `check:workflows`        | בדיקת lint ל־Workflow (actionlint + zizmor); סורקים חסרים/מקולקלים, דוחות לא תקינים או בסיס ratchet חסר נכשלים כ־INCOMPLETE. ממצאים תקינים מצייתים למדיניות strict/advisory/ratchet שנבחרה | נדרשת הרצה; ratchet של zizmor חוסם ב־CI |
| `check:openapi-breaking` | חוזה ה־API הציבורי מול קומיטי האירועים המקובעים (נקודת המיזוג הבסיסית של PR, לפני ה־push, בסיס merge-group; ב־checkout מתוזמן/ידני — ההורה הראשון); מדידה נדרשת נכשלת באופן סגור           | **חוסם עם --ratchet**                   |

### משימה: `docs-sync-strict`

פועלת עבור שינויים בתיעוד או בקוד ב־PRים שהתקבלו אל `main` או `release/**`. חוסמת את המיזוג במקרה של כישלון.  
המשימה `docs-gates` ב־`quality.yml` מפעילה גם את `check:docs-all` עבור שינויים אלה.

| סקריפט                         | מאמת                                                                                                                                      | חסימה                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | שער־על שמפעיל את 6 שערי־המשנה שלהלן ברצף                                                                                                  | כן                           |
| ↳ `check:docs-sync`            | עקביות גרסאות CHANGELOG ו־OpenAPI, מראות `llm.txt` מחמירות כאשר ה־PR עורך את השורש, ובדיקות מראות מלאות במצב release                      | כן                           |
| ↳ `check:docs-counts`          | ספירות בטקסט (מספר ספקים, מספר הגירות וכו׳). שני מצבים: `pr` ב־PRים של פיצ׳רים, `release` במקומות אחרים — ראו "ערכים נגזרים" להלן         | כן                           |
| ↳ `check:env-doc-sync`         | כל משתנה סביבה ב־`.env.example` מתועד בטבלת תיעוד, ולהפך                                                                                  | כן                           |
| ↳ `check:deprecated-versions`  | מסמן גרסאות המשויכות במפורש ל־OmniRoute (3.6.x ומוקדמות יותר). מתעלם מתאריכים.                                                            | רק עם `--strict`             |
| ↳ `check:doc-links`            | קישורי Markdown פנימיים בתיעוד נפתרים לקבצים אמיתיים (בצורת `[text]`/`(path)`)                                                            | כן                           |
| ↳ `check:fabricated-docs`      | נתיבים, משתני סביבה, פקודות CLI, שמות hooks ונתיבי קבצים המוזכרים בתיעוד קיימים בבסיס הקוד. שער קשיח באמצעות `--strict`; כשל רך ללא הדגל. | כן (באמצעות `--strict` ב־CI) |
| `check:cli-i18n`               | מפתחות `t()` של ה־CLI קיימים ב־`bin/cli/locales/en.json` (בשני המצבים); התאמה בין pt-BR / zh-CN / zh-TW ל־`en.json` רק במצב release       | כן                           |
| `check:openapi-coverage`       | מפרט OpenAPI מכסה לפחות רצפה שנקבעה באמצעות ratchet של נתיבים אמיתיים                                                                     | כן                           |
| `check:openapi-security-tiers` | ההערות על רמות האבטחה ב־`openapi.yaml` עקביות עם הסיווגים ב־`routeGuard.ts`                                                               | **מייעץ**                    |
| `check:openapi-routes`         | כל נתיב ב־`openapi.yaml` נפתר ל־`route.ts` אמיתי (נגד הזיות)                                                                              | כן                           |
| `check:docs-symbols`           | כל הפניה ל־`/api/...` ב־`docs/**/*.md` נפתרת ל־`route.ts` אמיתי (נגד הזיות)                                                               | כן                           |
| `i18n translation drift`       | מראות `docs/i18n/**` מול `.i18n-state.json` — מייעץ ב־PRים (המראות מתרעננות באמצעות גל התרגום), מחמיר ב־push ובלילה                       | **מייעץ** ב־PRים             |

#### מראות התרגום הן קבצים נגזרים (מצב PR לעומת מצב release)

גל התרגום (`docs/i18n-*` / `chore/i18n-*`, כולל
`i18n-mirror-refresh.yml` המתוזמן) ורענון הגרסה כותבים מחדש את המראות המתורגמות ואת `.i18n-state.json`.
יחסי ציבור של תכונות שמשנים את `llm.txt` בשורש גם מבצעים commit לעותקים המכניים שלו. שערי המראות
פותרִים את המצב שלהם באמצעות `scripts/check/lib/gateMode.mjs` בסדר הבא: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, ולאחר מכן אירוע ה-Actions. הרצות מקומיות משתמשות כברירת מחדל ב-`release`.

- `check:docs-sync` מריץ כל בדיקה במצב release. מצב PR בודק גרסאות של package.json/OpenAPI, כותרות CHANGELOG בשורש ותיעוד שהוחלף. ענף ראשי שהוגדר ככותב תרגום ב-`config/quality/derived-paths/*.json` מריץ את שתי בדיקות המראות באופן מחמיר. PR שעורך את `llm.txt` או את אחד מהעותקים שלו מריץ את בדיקת `llm.txt` המחמירה, ו-PR שעורך מראות CHANGELOG מתורגמות מריץ את בדיקת CHANGELOG המחמירה. שתי משימות התיעוד משתמשות בהורה הראשון של commit המיזוג של ה-PR ב-Actions כבסיס להשוואה. כאשר PR משנה את `llm.txt` בשורש, יש להריץ את `node scripts/i18n/sync-llm-mirrors.mjs` ולבצע commit לפלט שלו יחד עם השינוי בשורש. עבור PRים אחרים, בדיקת העקביות מאפשרת סטייה מורשת של `llm.txt` כאשר כל המראות קיימות, שומרת על המפריד `---` שלהן ומכילה את גוף המקור או את הגוף המשותף לרוב המראות.
- `check:pr-derived-paths` מתיר את העותקים המכניים האלה לצד שינוי ב-`llm.txt` בשורש, כאשר העותקים שבוצע להם commit תואמים לפלט המעתיק מגרסאות הבסיס, כולל כותרות האזור שלהם. תרגומים אחרים פועלים לפי כללי משפחות התוצרים הקיימים.
- ה-hook שלפני ביצוע commit מריץ `check-docs-sync.mjs --mode=pr`, משום שהרצה מקומית רגילה משתמשת כברירת מחדל במצב release, שבו מראה מיושנת שעברה בירושה מהבסיס תחסום כל commit עוקב עד להרצת גל התרגום. אותו כלל חל על כל שער מודע-מצב שמורץ על ידי hook של Husky, כאשר ה-hook מעביר את `--mode=pr` והרצות במצב release מספקות את ההכרעה המחמירה.
- בדיקות יחידה של תוכן המראות (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — מצב release מאשר כל אזור. מצב PR מאשר רק את המראות
  העדכניות מול המקור באנגלית לפי `.i18n-state.json` (גיבוב של הקובץ כולו, או גיבוב המקטע המתועד של המקטע שהבדיקה מקבעת) ומדלג על המראות המיושנות עם סיבה. בדיקות המקור של `target_hash` רצות עבור כל אזור בשני המצבים. העדכניות היא לכל מקטע `## `,
  ויחידת `run-translation.mjs` מחשבת את הגיבובים; מקטע ארוך (מלאי השערים של קובץ זה מהווה בערך מחצית ממנו) פירושו שכל עריכה בו משאירה את המראות האלה מיושנות, והטענות שלהן במצב PR מדלגות עליהן עד לגל הבא. עוגן שמקור האנגלית כבר אינו מכיל חוזר להשוואה של הקובץ כולו.
- `i18n translation drift` — מייעץ ב-PRים, מחמיר ב-push, בהרצות ליליות ובחיתוך גרסה, כך שמראה מיושנת לא תוכל להיכלל בגרסה.

`scripts/i18n/sync-llm-mirrors.mjs` (מיוצא גם בשם `syncLlmMirrors()`, עם `--dry-run`)
כותב מחדש את מראות `llm.txt` ב-PR שמשנה את המקור שלהן. רענון הגרסה, גל התרגום והקובץ המתוזמן `i18n-mirror-refresh.yml` מריצים אותו גם הם. הרענון המתוזמן מזהה סטייה מורשת באמצעות הרצת dry run ומסנכרן עותקים לפני `check:docs-all`.

שנים-עשר קובצי ה-SVG של README תחת `docs/diagrams/` נוצרים אוטומטית (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` יוצר מחדש את כולם). לכל אחד מהם יש בדיקת יחידה להשוואת בתים
(`tests/unit/docs/readme-*-svg.test.ts`, משימה `test-unit`) שנכשלת כאשר הקובץ שבוצע לו commit מיושן במצב release; ב-PR, `check:generated-artifacts` שופט SVG שה-PR עורך, והסטייה של הבסיס נותרת לרענון הגרסה (ראו [קבצים שנוצרו ובסיסים נגזרים שנכתבים בעת הגרסה](#generated-files-and-derived-baselines-written-at-release)) — ו-`check:docs-counts` קורא את המספרים הקנוניים מצומתי `<text>` שלהם — וזו הסיבה ששלב יצירת קווי המתאר משאיר כל מחרוזת שעברה קווי מתאר בקובץ כ-`<text>` בלתי נראה. בדיקת המספרים הקנוניים של SVG קוראת את הקבצים המפורטים ב-`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, וכן `public/images/tier-flow-dark.svg` ו-`tier-flow-light.svg`; הטענות לגבי
free-forever, catalog-entry, recurring-pool ו-scoring-factors קוראות גם את
`promise-pillars.svg`, `free-tier-budget.svg` ו-`strategies-grid.svg`. הספירות שהגנרטורים
האלה מציירים (סך הספקים, כלי MCP, אסטרטגיות ניתוב, ספקי free-forever, …) מגיעות
מתמונת העובדות `docs/reference/derived-facts.json` דרך `scripts/docs/readmeFacts.mjs`,
ולא מליטרלים, כך שיצירה מחדש של תרשים בכל ענף משחזרת את הקובץ שבוצע לו commit.
`free-tier-budget.svg` מצייר את השורות שלו מאותה תמונת מצב (`code.freeTierBudget`, סיכום הקטלוג
שמתעד probe העובדות), כך ששינוי ב-`FREE_MODEL_BUDGETS` מגיע לכרטיס ברענון הבא במקום להפוך את CI לאדום.

### ערכים נגזרים: מצבי השער `pr` ו-`release`

PR של תכונה לעולם אינו כותב ערך שתלוי במצב הבסיס: ספירות הספקים, ההגירות,
כלי MCP והאסטרטגיות, מספרי ה-SVG של README, תמונת העובדות. שלב אחד מחשב מחדש את כולם,
`npm run release:refresh-derived`, שמורץ על ידי הגרסה ועל ידי ה-PR הלילי
לרענון התוצרים הנגזרים. לכן **בין גרסאות הבסיס מפגר בכוונה אחרי הקוד החי**, ושער או בדיקה
שהשוו את העץ לקוד החי היו הופכים לאדומים בכל PR לאחר שאח הוסיף ספק. השערים ששופטים ערכים נגזרים פועלים לכן באחד משני מצבים, שנפתרים על ידי `scripts/check/lib/gateMode.mjs` (ההתאמה הראשונה מנצחת):

1. `--mode=pr|release` בשורת הפקודה;
2. משתנה הסביבה `OMNIROUTE_GATE_MODE` (`pr` או `release`);
3. באופן אוטומטי, מאירוע GitHub Actions: `pull_request` שה־head שלו אינו `release/v*`,
   `merge_group`, או push אל `omni-queue/**` → `pr`; כל השאר (push, schedule,
   dispatch, ה־PR של הגרסה `release/v* → main`, כל הרצה מקומית) → `release`.

מה גורם ל־`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) להיכשל בכל מצב:

| מצב       | נכשל                                                                                                                                                                                                                                                                                                                                       | נדרש לקבל את העובדות החיות |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `release` | כל בדיקה, עם שוויון STRICT מול העובדות שנאספו מהעץ (ההתנהגות שהשער תמיד נהג לפיה): ספירה, גרסה, רף כיסוי או מספר SVG מיושנים הם סטייה STRICT                                                                                                                                                                                               | כן                         |
| `pr`      | רק מה שהשינוי ביצע, בהשוואה לבסיס ה־PR באמצעות אותם מחלצי טענות: (1) ערך מנוהל שלא היה קיים בבסיס עבור אותה בדיקה וקובץ ("ה־PR ערך מספר מנוהל — יש לשחזר את השורה לטקסט שבבסיס"); (2) טענה נדרשת שהבסיס הכיל אך ה־head איבד. אינווריאנטים של תוכן שאינם זקוקים לעובדות פועלים כמו במצב release; בדיקות ייחודיות ל־release מפורטות ומדולגות | לא                         |

קובצי ההוראות לסוכנים אינם כוללים כלל ספירה נגזרת: `AGENTS.md`, `llm.txt` (והעותקים
שלו ב־`docs/i18n/*/llm.txt`), ה־fork של bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` וכל `skills/*/SKILL.md` מפנים למקור (לדוגמה
`ROUTING_STRATEGY_VALUES` ב־`src/shared/constants/routingStrategies.ts`) ול־
`npm run facts` במקום זאת. האינווריאנט "אין ספירות נגזרות (קובץ הוראות לסוכן …)" נכשל
כאשר קיימת שם ספירה (ספקים, מיגרציות, כלי MCP ותחומי היקף, אסטרטגיות ניתוב, גורמי
ניקוד, חבילות מצבים) בשני המצבים, ולכן רענון ה־release לעולם אינו צריך לשכתב קובץ הוראות.

במצב `pr` ענפי הכותבים רשאים לערוך ערכים מנוהלים: `chore/derived-*` (ה־PR של הרענון
הלילי), `release/v*`, וגלי התרגום `docs/i18n-*` ו־`chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). אצוות תור (`merge_group`, טיוטות Mergify,
`omni-queue/**`) אינן נשפטות שוב: הן מסכמות PR-ים שהשער כבר שפט אחד־אחד.

קודי יציאה: `0` נקי · `1` סטייה STRICT (או סטייה רכה עם `--strict`) או הפרה של ערך
מנוהל · `2` תשתית — לא ניתן היה לאסוף את עובדות הקוד (בדיקת ה־tsx נכשלה או פגה
זמנה; הזמן הקצוב הוא `OMNIROUTE_FACTS_TIMEOUT_MS`, ברירת המחדל 600000 ms), או שב־CI
לא ניתן היה לפתור את בסיס ה־diff של ה־PR. יציאה 2 לעולם אינה סטייה בתיעוד: יש להריץ
את המשימה שוב או לתקן את הסביבה.

היכן כל מצב פועל:

| היכן                                                                                                | מצב                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PR של תכונה — משימת `ci.yml` בשם `docs-sync-strict`, שלב "Docs accuracy" ב־`quality.yml`            | `pr` (אוטומטי); המשימה מעבירה את הבסיס בתור `BASE_SHA` ומבצעת checkout עם `fetch-depth: 2`                                                                                                       |
| מועמדויות `merge_group`, `omni-queue/**`, רשימת השערים המלאה של רכבת המיזוג                         | `pr`                                                                                                                                                                                             |
| PR של גרסה (`release/v* → main`), דחיפות, הרצות מתוזמנות וידניות                                    | `release`                                                                                                                                                                                        |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                        | פריטי HARD מופעלים עם `OMNIROUTE_GATE_MODE=pr` ("האם הבסיס גרם לתקלה?"); פריט DRIFT `derived-refresh` מפעיל `npm run release:refresh-derived -- --check` (תצוגה מחמירה, לעולם לא פותח בסיס אדום) |
| Release (שלבים 0a ו־1 של `/generate-release`; החיווט של ה־skill הוא שינוי נפרד באישור הבעלים)       | `npm run release:refresh-derived` כותב את הקבצים הנגזרים; הבדיקות של ה־PR של הגרסה עצמו מופעלות לאחר מכן במצב `release`                                                                          |
| `nightly-derived-refresh.yml` (מדי יום, `release/vX.Y.Z` הגבוה ביותר, מדולג במהלך `release-freeze`) | `npm run release:refresh-derived -- --profile=nightly`; במקרה של diff הוא משאיר PR אחד פתוח מ־`chore/derived-refresh`; לעולם אינו ממזג אותו                                                      |

הפקודות שמאחורי התהליך:

- `npm run facts` מדפיסה כל מספר נגזר כ־JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` מדפיסה ערך יחיד, ו־`--snapshot` קוראת את תמונת המצב שנשמרה במקום את העץ החי. מחזירה קוד יציאה 2 כאשר לא ניתן לאסוף את העובדות.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) מחשבת מחדש את
  הקבצים הנגזרים במעבר יחיד, בסדר הזה (מזהי שלבים עבור `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (תמונת המצב), `docker-pulls`, `numbers`
  (תוכנית השכתוב של שער הספירות מוחלת על התיעוד, ולאחר מכן מועברת למראות `docs/i18n/`),
  `readme-diagrams`, `skills` (`SKILL.md` שנוצר), `e2e-timings` (מדולג עד שהעץ יכלול
  `syncE2eTimings`), `ui-keys` (מסיר מפתחות ש־`en.json` השמיט, ועם
  `--rewritten-since=<ref>` — ברירת המחדל היא `origin/main` — מתזמן מחדש ערכים באנגלית ששוכתבו מאז הגרסה האחרונה; הערכים מתורגמים באותה הרצה באמצעות ה־backend שהוגדר בסביבה או ב־`.env` (`OMNIROUTE_TRANSLATION_*`, רק המפתחות האלה נקראים) או באמצעות מנוע Google. ללא backend הוא לעולם אינו כותב סמני `__MISSING__`: פרופיל הגרסה נכשל, ההרצה הלילית מדלגת על המפתחות, ו־`--allow-untranslated` כותב אותם במכוון), `llm-mirrors` ו־`verify-generated` (לאחר כתיבה, `check:generated-artifacts`
  ו־`check:agent-skills-sync` במצב release חייבות לעבור; הן מדולגות ב־`--check` וכאשר
  `--only` משמיט את השלב; כשל מחזיר קוד יציאה 2). שלב
  `changelog` הוא אופציונלי (`--with-changelog`, בפרופיל release בלבד). `--profile=nightly`
  לעולם אינו נוגע להצהרת גרסה. עם `-- --check` הוא אינו כותב דבר ומחזיר קוד יציאה 1 כאשר קובץ כלשהו
  עומד להשתנות או כאשר ערך מנוהל דורש עריכה ידנית (ומציג את שניהם); קוד יציאה 2 מציין
  כשל תשתיתי. `--json` מדפיס את התוצאה כ־JSON. שלב `docker-pulls` מסכם את
  מספרי המשיכות של `diegosouzapw/omniroute` ושל `cheaperinference/omniroute` ב־Docker Hub וכותב
  את התג המעוצב אל `docs/badges/docker-pulls.json`. השלב מדולג ב־`--check`, וה־refresh
  ממשיך עם קובץ התג הקיים ללא שינוי אם בקשת Docker Hub נכשלת.
- `docs/reference/derived-facts.json` היא תמונת המצב של העובדות שבהן השתמש ה־refresh האחרון. רק
  ה־refresh כותב אותה. מחוללי ה־SVG של ה־README קוראים אותה, ובדיקות יחידה בזמן PR משוות בין
  התיעוד והקבצים שנוצרו לבין תמונת המצב — לעולם לא מול הקוד החי. ההשוואה החיה היחידה בחבילה היא
  "ה־release refresh סוגר את המעגל" ב־
  `tests/unit/check-docs-counts-sync.test.ts`: עם העובדות החיות, תוכנית השכתוב של ה־refresh
  המוחלת בזיכרון אינה משאירה סחיפה מסוג STRICT שאינה מדווחת, ותכנון מחדש אינו משנה דבר.

כדי לשחזר באופן מקומי (הרצה מקומית משתמשת כברירת מחדל ב־`release`):

```bash
npm run check:docs-counts                                       # release: strict, עובדות חיות
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # לפי מה שנשפט PR של תכונה
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # מה שהגרסה תשכתב
```

ללא בסיס שניתן לפענח (אין `BASE_SHA`/`BASE_REF`, ואין `origin/release/v<version>` מקומי), הרצת
`pr` מקומית מדפיסה אזהרה ומדלגת על ה־diff במקום להיכשל.

### משימה: `i18n-ui-coverage`

| Script                            | מאמת                                                                                                                                                                               | חוסם                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `check-ui-keys-coverage` (inline) | כיסוי מפתחות ה־i18n של ממשק המשתמש הוא ≥ 65%                                                                                                                                       | כן (בשני המצבים)       |
| `check:ui-icu`                    | כל הודעה בכל קטלוג של ממשק המשתמש מתקמפלת באמצעות `IntlMessageFormat`                                                                                                              | כן (בשני המצבים)       |
| `check-ui-value-drift` (inline)   | ערך **באנגלית** ששוכתב אינו משאיר אחריו תרגום מיושן                                                                                                                                | כן (במצב release בלבד) |
| `check-new-key-coverage` (inline) | מפתח **חדש** באנגלית מתורגם בכל locale — סמן `__MISSING__:` נדחה                                                                                                                   | כן (במצב release בלבד) |
| `check-key-completeness` (inline) | כל קטלוג של ממשק המשתמש (ועם `--catalog=cli`, כל קטלוג CLI) מכיל בדיוק את קבוצת המפתחות של `en.json`; במצב `pr`, כל קטלוג שה־PR שינה נבדק מול עצמו בנקודת הבסיס של המיזוג          | כן (בשני המצבים)       |
| `check-translation-ratio`         | יחס התרגומים האמיתיים לכל locale (זהה לאנגלית / מציין מיקום / חסר, ללא פריטים שמחוץ לרשימת ההחרגות) אינו יכול לחרוג מ־`config/quality/i18n-translation-baseline.json` בתוספת מרווח | כן (במצב release בלבד) |

נדרש `fetch-depth: 0` — שער סטיית הערכים משווה את `en.json` לנקודת הבסיס של המיזוג.

**שני מצבים (מאז 2026-11-13).** PR של תכונה מוסיף או משכתב מפתחות ב־`en.json` (וב־
`bin/cli/locales/en.json`) ואינו משנה locale אחר; `check:pr-derived-paths` (המשימה
`pr-test-policy`, משפחת `config/quality/derived-paths/translation.json`) נכשל עבור PR של תכונה שעושה זאת. ה־locale-ים האחרים מושלמים פעם אחת בכל גרסה באמצעות `release:refresh-derived`, שקורא ל־
`syncUiKeys()` ב־`scripts/i18n/sync-ui-keys.mjs` (הוספת מפתחות חסרים, הסרת מפתחות שנמחקו, סימון
תרגומים של אנגלית ששוכתבה באמצעות `rewrittenSinceRef`, ותרגום), או באמצעות גל תרגום.
השערים קוראים את המצב מתוך `scripts/check/lib/gateMode.mjs`: במצב `pr` (PR-ים של תכונות,
`merge_group`, `omni-queue/**`) שערי מצב ה־release שלמעלה מדפיסים `SKIP reason=pr-mode` ויוצאים
עם 0; במצב `release` (ה־PR של הגרסה, דחיפות ל־`main`, `workflow_dispatch`, והרצות מקומיות) הם מחמירים כבעבר, וב־PR של הגרסה הבדיקות הרגישות להבדלים מקבלות `BASE_REF=origin/main`, ולכן הן בוחנות כל מפתח שהמחזור הוסיף או שכתב. אפשר להציג מקומית את תוצאת ה־PR של התכונה באמצעות
`--mode=pr`.

PR שעדיין משנה קטלוגים של locale במצב `pr` (גל תרגום, רענון הגרסה, תיקון
המתמקד בתרגום) אינו מדולג: `check-key-completeness` בוחן כל קטלוג ששונה מול אותו
קטלוג בנקודת הבסיס של המיזוג (`scripts/i18n/lib/touched-catalogs.mjs`) ונכשל אם יש מפתח שהקטלוג איבד, מפתח שחסר ב־`en.json`, תרגום אמיתי שהפך לסמן `__MISSING__:`
או לטקסט באנגלית, או ערך שאינו מבצע עוד אינטרפולציה של מצייני המיקום/התגים של מחרוזת באנגלית שה־PR לא נגע בה. קטלוג חדש ב־PR חייב להכיל את כל קבוצת המפתחות של `en.json`. כך מכוסים, עבור הקטלוגים ש־PR משנה, הדברים ששערי היחס ושוויון ה־CLI היו רואים.

בדיקות היחידה של שוויון ה־locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) עוקבות אחר אותם מצבים באמצעות `tests/_helpers/localeParityMode.ts`: במצב
`pr` הן מדלגות על assertions של שוויון מפתחות ומשאירות לרענון הגרסה את שוויון מצייני המיקום
של מפתחות שהאנגלית שלהם השתנתה מאז נקודת הבסיס של המיזוג (כל מפתח כאשר ה־checkout הרדוד של משימת בדיקות היחידה אינו יכול לקרוא אותה). העוזר הזה הוא הדילוג המותנה־מצב **היחיד** המאושר:
`check:test-masking` סופר `.skip(` ו־`{ skip: true }` אך לא את
`{ skip: "<reason>" }` המחושב שהוא מחזיר, ולכן `tests/unit/locale-parity-mode.test.ts` מקבע את רשימת
הבדיקות שמותר להשתמש בו — הוספת בדיקה לרשימה היא עריכה שנבחנת בביקורת.

#### `check-ui-value-drift` — שער תרגומים מיושנים

מזהה את נסיגת ה־i18n היחידה שהשערים האחרים אינם יכולים לראות מבחינה מבנית: ערך באנגלית
משוכתב והתרגומים שנגזרו מהאנגלית _הקודמת_ נשארים מאחור, כך שמשתמשים שאינם דוברי אנגלית
ממשיכים לקרוא טקסט שנשמע בטוח בעצמו אך כעת שגוי.

הבדיקה הזו נכנסה לשימוש בפועל. `oauthModal.googleOAuthWarning` שוכתב כאשר עוזר
ההתחברות של Antigravity הגיע (#5203); **39 מתוך 43 locale-ים** השאירו טקסט שאמר למפעילים
"לcopy את ה־URL המלא ולהדביק אותו למטה" — תהליך שאינו יכול להסתיים עבור אותו ספק. הדבר
לא התגלה עד #8463, משום ש:

- `sync-ui-keys` משלים רק מפתחות ש**חסרים**, ולעולם לא מפתחות שהם **מיושנים**;
- `check-ui-keys-coverage` סופר את _נוכחות_ המפתח, ולכן תרגום מיושן נחשב מכוסה;
- `check-translation-drift` עוקב אחר עותקי התיעוד `docs/i18n/<locale>/**.md` —
  הוא לעולם אינו קורא את `src/i18n/messages/*.json`. הוא פועל במשימה `docs-sync-strict`: מייעץ ב־PR-ים,
  מחמיר בדחיפות ובלילות; גל התרגום מרענן את העותקים, לא את ה־PR של התכונה.

**מודע להבדלים, לא מבוסס על baseline.** הוא משווה את `en.json` בנקודת המיזוג הבסיסית מול
עץ העבודה; עבור כל מפתח שהערך שלו באנגלית השתנה, כל locale שעדיין מחזיק בתרגום שלא השתנה הוא מיושן. כך **מוקפא בכוונה חוב קיים** — הבדל אינו יכול לחשוף מאיזו אנגלית ישנה נבע תרגום ותיק, ולכן השער בוחן רק את מה שהשינוי הנוכחי נוגע בו. החלופה (baseline של גיבוב לכל מפתח) הייתה עולה בקובץ שנוצר בגודל של כ־600 KB, פי 3 מה-baseline הקיים הגדול ביותר, ומשתנה בכל PR של i18n.

שתי דרכים לעמוד בדרישה:

1. לעדכן את התרגומים שהושפעו, או
2. להגדיר אותם ל-`__MISSING__:<new english>` — בזמן הריצה מוגשת האנגלית המתוקנת
   (`src/i18n/request.ts::deepMergeFallback`, #7258), והמפתח נכנס לתור התרגום.

אם **המשמעות** של המחרוזת השתנתה, העדיפו **לשנות את שם המפתח**: מפתח חדש אינו יכול לרשת תרגום מיושן. זו התבנית שבה השתמש #8463.

```bash
npm run i18n:check-value-drift          # מחמיר (מה ש-CI מריץ)
npm run i18n:check-value-drift:warn     # דיווח בלבד
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

מסתיים בקוד 0 עם `SKIP reason=base-unresolved` כאשר לא ניתן לקרוא את קטלוג הבסיס (שכפול
shallow ללא ה-base ref), בהתאם להתנהגות של `check-openapi-breaking`. מצב release בלבד: PR של
פיצ'ר משכתב את האנגלית ועוצר שם; רענון ה-release מסמן את התרגומים שהושארו מאחור
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, אותו `findStaleTranslations`).

### משימה: `i18n`

מטריצת אימות i18n מלאה (משימה אחת לכל locale). המשימה כולה מייעצת בלבד.

| סקריפט                          | מה מאומת                | חוסם                                             |
| ------------------------------- | ----------------------- | ------------------------------------------------ |
| `validate_translation.py quick` | שלמות התרגום לכל locale | **מייעץ** (`continue-on-error: true` בכל המשימה) |

### משימה: `pr-test-policy`

פועלת רק עבור pull requests.

| סקריפט                 | מה מאומת                                                                                                              | חוסם |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- | ---- |
| `check:pr-test-policy` | PRs שמשנים קוד production בתוך `src/`, `open-sse/`, `electron/` או `bin/` חייבים לכלול או לעדכן בדיקות (Hard Rule #8) | כן   |
| `check:test-masking`   | קובצי בדיקות שהשתנו אינם מפחיתים את מספר ה-assert-ים נטו או מוסיפים טאוטולוגיות מסוג `assert.ok(true)`                | כן   |
| `check:pr-evidence`    | גוף ה-PR מציין ראיות מבדיקות/VPS לשינוי (ממכן את Hard Rule #18 באמצעות חיפוש בטקסט ה-PR — שביר, ראו Backlog)          | כן   |

### משימה: `test-vitest`

פועלת לאחר `build`. חוסמת מיזוג במקרה של כישלון.

| חבילת בדיקות     | מה מאומת                                           | חוסם                                                                                             |
| ---------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `test:vitest`    | שרת MCP (110 כלים), autoCombo, cache — מריץ vitest | כן                                                                                               |
| `test:vitest:ui` | בדיקות רכיבי UI — מריץ vitest                      | **חוסם** — כישלונות קיימים מוחרגים במפורש ב-`vitest.config.ts`; כישלונות חדשים מכשילים את המשימה |

### משימה: `test-doc-pinned`

פועלת ב-pull request ללא קוד שמשנה מסמכים או קטלוגי הודעות
(`code != 'true'` וגם `docs == 'true'` או `i18n == 'true'`). חוסמת מיזוג במקרה של כישלון
(תנאי הקבלה `pr-without-code`, שמשקף את ה-`if` של המשימה).

PR כזה מדלג על משימות היחידה, Vitest והאינטגרציה, אך בדיקות מסוימות קוראות מסמך או
קטלוג כקובץ (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). עד 2026-11-28 הן פעלו רק באצווה של omni-queue, שבה
PR של מסמכים ששבר אחת מהן הפך את כל האצווה לאדומה.

| סקריפט                                        | פעולה                                                                                                                                        |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | מציג את קובצי הבדיקות שנמצאים במעקב ושמציינים מסמך או קטלוג שהשתנה, או תיקייה שמכילה אותו                                                    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | מריץ את הרשימה באמצעות הפקודות של `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` ו-`test:vitest:ui`, שנקראות מתוך `package.json` |

הקבצים שהשתנו נקראים מתוך קומיט המיזוג של ה-pull request, ההורה הראשון מול המיזוג
(`git diff --name-only --no-renames HEAD^1 HEAD`): מה שה-PR משנה מעל ה-tip של הבסיס,
כולל שני הנתיבים של שינוי שם. המשימה אינה מציינת SHA של אירוע ואינה מבצעת fetch, והיא נכשלת
אם ה-checkout אינו מיזוג בעל שני הורים.

בדיקה מציינת קובץ באמצעות literal של נתיב, באמצעות import (יחסי, או דרך הכינויים
`@/` ו-`@omniroute/open-sse/`), או באמצעות תבנית עם interpolation, שבה התיקייה הסטטית
נחשבת (`docs/i18n/${locale}/...` מציין את `docs/i18n`). מתבצע מעקב אחר רמה אחת של
helpers: מודול שאינו בדיקה תחת `tests/` או `scripts/` ומציין את הקובץ שהשתנה מקבע כל
בדיקה שמייבאת אותו או מציינת את הנתיב שלו. הבחירה מעדיפה להריץ בדיקה גם במחיר של הרצה
מיותרת. קובץ שאין אוסף בדיקות של משימה זו שאוסף אותו (מפרט e2e, או בדיקה של תת-חבילה)
מופיע בסיכום המשימה ואינו מורץ.

בחירה ריקה מסיימת את המשימה לפני כל התקנה. כאשר יש קוד ב-diff, המשימה מדלגת על: משימות
היחידה, Vitest והאינטגרציה מריצות כל בדיקה.

מה שהבחירה עדיין אינה יכולה לזהות, ולכן עדיין רץ רק באצווה:

- מסמך שאליו מגיעים דרך שני מודולי עזר או יותר (עוזר של עוזר);
- מסמך שנקרא על ידי סקריפט שהבדיקה מפעילה בלי לציין את נתיב הסקריפט כליטרל,
  או על ידי מודול תחת `src/` או `open-sse/` שהבדיקה מייבאת.

### תהליכי עבודה ליליים (מתוזמנים, מייעצים)

אלה רצים לפי לוח זמנים של cron (וגם באמצעות `workflow_dispatch`), לעולם לא על PR-ים. כולם מייעצים בלבד.

| תהליך עבודה            | מאמת                                                                                                                                      | חוסם      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `nightly-property`     | בדיקות מאפיינים של fast-check עם זרע אקראי ומספר הרצות גבוה                                                                               | **מייעץ** |
| `nightly-resilience`   | שער גידול ערימה, הזרקת תקלות כאוטית, עומס/יציבות באמצעות k6                                                                               | **מייעץ** |
| `nightly-llm-security` | הגנת הזרקות של promptfoo (מצב חסימה) + גששים של garak (נדלגים ללא סוד ספק)                                                                | **מייעץ** |
| `nightly-schemathesis` | פאזינג של חוזה OpenAPI (schemathesis) מול OmniRoute פעיל באמצעות `docs/openapi.yaml` — חושף הפרות מפרט / שגיאות 500 שלא טופלו (שלב 8 B.4) | **מייעץ** |
| `nightly-mutation`     | ציון בדיקות מוטציה של Stryker לאורך מסלול בדיקות היחידה המהיר — מוטנטים ששרדו חושפים טענות חלשות                                          | **מייעץ** |
| `nightly-compat`       | מטריצת תאימות של מנוע Node בטווחי `engines.node` הנתמכים                                                                                  | **מייעץ** |

קווי בסיס של ביצועים (ערימה, TTFB, זמן בנייה) מתועדים ולא משמשים כשער: ראו [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## שלב המהירות (2026-08-30 → v4.0 LTS): כל קו בסיס השתחרר ב-20%

החלטת הבעלים (30-08-2026): עד למודולריזציה של v4.0, מהירות המשלוח חשובה יותר מאשר להחזיק בקו החוב. כֹּל** מספרי** קו הבסיס של המחגר שוחרר ב-20% במעבר אחד שניתן לביקורת, והשלב מוצהר ב- `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| מה השתנה                                                                                                                                                                      | אֵיפֹה                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — נמוך יותר-טוב יותר סופר × 1.2, אחוז גבוה יותר-טוב יותר ÷ 1.2 (רצפת כיסוי 60 נשמרת, `eslintErrors` נשארת 0, `eslintWarnings` 0 → 20% מספירת הדיכוי הקפואה) | `quality-baseline.json` (רשימות הערות `_relax_velocity_2026_08_30` כל לפני → אחרי)                     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                              | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, כל `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                             | `file-size-baseline.json`                                                                              |
| לכל קובץ / לכל קוד TS × 1.2                                                                                                                                                   | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                           | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` הופך לייעץ בעוד `_policy.requireTighten === false`                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| הפסקות `bank-ratchet-shrinks` ליליות (זה יגרום להתכווצות הנמדדת ותבטל את מרווח הראש)                                                                                          | `.github/workflows/nightly-release-green.yml`                                                          |

רשימות ההיתרים (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, ...) הן** לֹא** תקציבים ולא נגעו בהם. שערי מדיניות Pass/fail (סודות, כללי SQL, חוזה docs/env, parity i18n, בדיקות יחידה) ללא שינוי — מבחן אדום הוא עדיין מבחן אדום.

**כלי עבודה**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — הרפיה חד-שוט (`scripts/quality/relax-baselines.mjs`); מסרב לרוץ פעמיים עם אותו פתק.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — מודד כל שער מספרי כפי ש- CI עושה ומדפיס את מרווח הראש הנותר לכל שער (`scripts/quality/baseline-headroom.mjs`). עבודת `baseline-headroom` הלילית מפרסמת את הטבלה בסיכום ריצת זרימת העבודה ומעלה את דוח JSON/Markdown שלה כ- `baseline-headroom-<run_id>`, נשמר למשך 90 יום. אזהרה ושורות קריטיות מזהות שערים בטווח של 10% מהמכסה או כבר מעליו. סקור דוחות אלה כאזהרה המוקדמת לתקציבים הנצרכים; בדוק את פתקי `_rebaseline_*` של השער הפוגע. המשרה כבר לא יוצרת או מעדכנת בעיה קבועה; #12149 משמר את היסטוריית הדוחות הקודמת.

**מצב קוד חדש (נקה-כפי-קוד) — מאז 2026-08-30, נתיב מהיר PR בלבד**

באירועי `pull_request` `quality.yml` מעביר `--base-ref <PR base SHA>` ל- `check:file-size`, `check:complexity-ratchets` ו- `check:dead-code`. עבור `check:complexity-ratchets` ו- `check:dead-code` השער משווה HEAD עם בסיס המיזוג** מוגבל לקבצים שבהם נגע PR** (`scripts/check/newCodeMode.mjs`: בסיס המיזוג מתממש ב- `git worktree` לזרוק, ESLint/knip רץ שם וב- HEAD, הספירות לכל קובץ שונות):

- **חסימה** — ה- PR הוסיף הפרות cyclomatic/cognitive או יצוא מת בקבצים ששינה (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` ביומן);
- **מְיָעֵץ** — הסכום הגלובלי לעומת קו הבסיס הקפוא. סחף בירושה לעולם לא אדום PR; הסחף מוקפא מחדש בעת פיוס השחרור ונצפה על ידי עבודת מרווח הראש.

`check:file-size` משתמש ב-base ref על פי התנאים שלו (`scripts/check/check-file-size.mjs`, #8522): הוא בודק כל מקור וקובץ בדיקה בעץ, קורא את ספירת השורות של כל אחד בבסיס PR עם `git show`, ונכשל בקובץ רק כאשר הוא עובר את תקרת הבסיס שלו (`frozen` / `testFrozen`, או `cap` / `testCap` ) ומחוץ לקו הבסיס שלו. קובץ שכבר נסחף על הבסיס, לכן אף פעם לא גורם ל- PR תמים.

`check:boundary:ratchet` מחיל את אותו כלל על המספר הבודד שלו (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): באירועי PR גם `quality.yml` fast-gates וגם `ci.yml` lint job עוברים את ה- PR base SHA, ה-base commit נמדד מיצוא `git archive`, וה- PR נכשל רק כאשר ספירת הקצוות `open-sse → src` שלו עולה על הגדול של `metrics.boundaryOpenSseToSrc` והספירה על הבסיס. סחיפת בסיס מעל התקרה מדווחת (`base drift herdado`) אך לעולם אינה אדומה PR תמים; push → main שומר על התקרה המוחלטת, ובסיס SHA בלתי ניתן לפתרון נופל אליו עם אזהרה. בכשל יחסי, השער מפרט עד עשרה קצוות ייבוא שנעדרים מהבסיס כ- `[boundary] new edge: <from> → <to>` לפני פסק הדין ומדווח כמה הוא השמיט. ב- GitHub Actions, כל קצה רשום מייצר גם הערת שגיאה, המקושרת לקובץ המייבא כאשר הנתיב שלו מתאים למגבלת התצוגה של 200 תווים ואינו מכיל סמן זרימת עבודה-פקודה `##[` מדור קודם.

מועמד לתור-כל (דחיפה ל- `omni-queue/**`, ראה [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) מקבל את אותו הטיפול כמו בקשת משיכה: שני זרימות העבודה עוברות את בסיס המועמדים (`needs.changes.outputs.candidateBase`) כ- `--base-ref`, וגם `check:ts7-diagnostics-ratchet` פועל נגדו. עבור שני שערי הקוד החדש, בסיס ההשוואה הוא ש- SHA עצמו, לא האב הראשון של התחייבות המיזוג העליונה, כך שכל בקשת משיכה של האצווה נשפטת.

`workflow_dispatch` פועל, ל-release-green swiep ולעבודת מרווח הראש הלילי אין בסיס PR ושומרים על ההשוואה המוחלטת (גלובלית). כיסוי, שכפול וכיסוי סוג נשארים גלובליים לעת עתה (הכלים שלהם אינם מייצרים הבדל לכל קובץ בזול) מועמדי — לאותו טיפול.

**סגירת השלב ב-v4.0 (LTS = צמוד יותר מבעבר, לא "חזרה לשגרה")**

1. על הטיפ הטהור `release/v4.0.0` : `npm run quality:headroom --json` לרשומה, ואז `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, כל שער בדיקת סוג של `--update` — כל קו בסיס יורד לערך הנמדד.
2. מחק `_policy` מ- `quality-baseline.json` (חיזק את `--require-tighten` ואת הבנקאות הלילית), שחזר `THRESHOLD = 36` (או יותר) ב- `check-openapi-coverage.mjs`.
3. הידוק מעבר למדוד היכן שהמודולריזציה השתלמה: גודל קובץ `cap` חזרה ל-1000 (או 800), קומות כיסוי + 5, יצוא מת 0 עבור החבילות המודולריות.

## בסיס Ratchet (`quality-baseline.json`)

מנוע ה־ratchet (`scripts/quality/check-quality-ratchet.mjs`) קורא את `quality-baseline.json`
ומשווה אותו ל־`quality-metrics.json` שנאסף זה עתה. כל מדד שנסוג מעבר ל־epsilon שלו גורם לכשל
בבנייה. ב־`ci.yml` המנוע פועל פעמיים, על פרוסות שאינן חופפות של הבסיס: `--only coverage.` ב־`test-coverage`
ו־`--except coverage.` ב־`quality-gate` (ראו
[ה־ratchet של הכיסוי פועל ב־`test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

המדדים הנמצאים כיום במעקב:

| מדד                   | כיוון  | משמעות                               |
| --------------------- | ------ | ------------------------------------ |
| `eslintWarnings`      | `down` | מספר האזהרות של ESLint לא חייב לגדול |
| `coverage.statements` | `up`   | כיסוי המשפטים לא חייב לרדת           |
| `coverage.lines`      | `up`   | כיסוי השורות לא חייב לרדת            |
| `coverage.functions`  | `up`   | כיסוי הפונקציות לא חייב לרדת         |
| `coverage.branches`   | `up`   | כיסוי הענפים לא חייב לרדת            |

כדי לעדכן את הבסיס לאחר שיפור אמיתי:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

הדגל `--update` כותב את הערכים הנמדדים הנוכחיים אל `quality-baseline.json`.
רישום שיפור בבסיס הוא עבודה של מהדורה או הרצה לילית, ולא של PR של תכונה:
`--require-tighten` (שלב 6A.5) נכשל כאשר שיפור לא נרשם בבסיס רק במצב מהדורה
(דחיפה, תזמון, ה־PR של המהדורה והרצות מקומיות). ב־PR של תכונה (מצב שער `pr`) הוא מדפיס
את השיפור כמידע ומצליח; נסיגה נכשלת בשני המצבים. במהלך שלב המהירות הוא בגדר ייעוץ
בכל מקום (`_policy.requireTighten: false`). ראו
[קבצים שנוצרו ובסיסים נגזרים שנכתבים במהדורה](#generated-files-and-derived-baselines-written-at-release).

### Ratchet של CodeQL: תדירות רענון והפעלה ידנית

**היקף.** בבקשת pull (`CODEQL_RATCHET_SCOPE: auto` ב־`ci.yml` → `quality-gate` וב־
`quality.yml` → `lint-guard`) השער בוחן את מה שה־PR מציג: התראות CodeQL הפתוחות של הניתוח
של ה־PR עצמו (`refs/pull/N/head`, ב־commit הראשי), שמספר ההתראה שלהן אינו פתוח בענף הבסיס.
הוא נכשל רק כאשר ה־PR מציג לפחות התראה אחת ומספר הבסיס בתוספת ההתראות שהוצגו עובר את
`metrics.codeqlAlerts.value`. הוא ממתין עד
`CODEQL_RATCHET_WAIT_SECONDS` (900 בשני תהליכי העבודה; `--wait` גובר עליו), תוך דגימה כל 60 שניות,
לניתוח של ה־head. שגיאת 5xx מנוסה שוב פעם אחת. ללא ניתוח, או במקרה של שגיאת API אחרת,
הוא חוזר להיקף המהדורה שלהלן ומציין זאת ביומן. כאשר הבסיס כבר מעל התקרה, היקף ה־PR מדפיס
הערת `::warning` ("release over the CodeQL ceiling: N > M") בבדיקת ה־PR, בלי להכשיל את ה־PR.
ניתן לשחזר הכרעה של PR באופן מקומי באמצעות
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**היכן היקף המהדורה חוסם.** היקף המהדורה סופר את ההתראות הפתוחות של ענף ברירת המחדל
מול התקרה. הוא חוסם רק בדחיפות אל `main`: `ci.yml` ו־`quality.yml` מופעלים בדחיפה
רק עבור `main` ו־`omni-queue/**`, השלב מסומן `continue-on-error` עבור מועמד של omni-queue,
ו־Release-Green מתעד אותו כפריט DRIFT, שלעולם אינו פותח base-red. לכן לפני `main`, מהדורה
שמעל התקרה אינה חוסמת דבר: שני PRs שכל אחד מהם מוסיף התראה אחת לבסיס עם 5 התראות
עוברים, והמהדורה מגיעה ל־7 ללא בדיקה אדומה, אלא רק עם `::warning` ב־PRs מאוחרים יותר.
האפשרות האופציונלית `validate-release-green.mjs --codeql-hard` (כבויה כברירת מחדל; לפי החלטת הבעלים)
הופכת ספירה שנמדדה מעל התקרה ל־HARD, ולכן היא פותחת את issue ה־base-red שמחזיק את המיזוגים.
מדידה שדולגה נשארת DRIFT. הפעלתה ב־`nightly-release-green.yml` דורשת גם
`security-events: read` ו־`GH_TOKEN` בשלב האימות. בלעדיהם ה־ratchet מדלג והפריט מדווח "not
measured".

היקף המהדורה קורא **מצב של המאגר, שמרוענן לפי לוח זמנים — לא עבור כל PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` מדווח
`state: configured`, `schedule: weekly`: סריקת ברירת המחדל של default-setup, לא ניתוח עבור כל דחיפה.
התוצאה: לאחר שמיזוג PR שמתקן התראות מתבצע, היקף המהדורה ממשיך לקרוא את הספירה הישנה והגבוהה
יותר עד שהסריקה המתוזמנת הבאה פועלת. PRs פתוחים נבחנים בהיקף ה־PR, ולכן הספירה המיושנת
של המהדורה כבר אינה מסמנת אותם כאדומים.

**רענון ידני**: `gh workflow run codeql.yml --ref release/vX.Y.Z` מריץ מחדש את
הניתוח ומפרסם מחדש את ההתראות בתוך דקות. קראו תחילה את `.github/workflows/codeql.yml`
— הכותרת שלו מסבירה שהוא מוגבל ל־`workflow_dispatch` בלבד **מכיוון שהוא מתנגש עם
"הגדרה ברירת המחדל" של GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). שחזור הטריגרים של `push`/`pull_request`/
`schedule` דורש **פעולה ראשונה של הבעלים**: Settings → Code security →
CodeQL: Default → Advanced. אין להוסיף טריגר `schedule:` ללא המעבר הזה — הוא
יוביל רק להרצות שנכשלות.

**הדקו את הבסיס לאחר שהספירה יורדת** — `node scripts/check/check-codeql-ratchet.mjs
--update` כותב את הספירה החדשה שנמדדה אל `quality-baseline.json` →
`metrics.codeqlAlerts.value`, כך שה־ratchet לא יתיר בשקט נסיגה חזרה אל התקרה הישנה.
דוגמה מלאה (2026-09-02/03): PR #12502 תיקן 7 התראות אמיתיות
(13 → 6 התראות פתוחות שנמדדו); PR #12530 הידק את הבסיס הקפוא מ־11 → 6 כדי להתאים;
6 ההתראות הנותרות נדחו לאחר מכן עם הצדקה עבור כל התראה, עד ל־0 פתוחות.

**הדחיות הן החלטת המפעיל (כלל מחייב #14)** — לעולם אין לדחות התראת CodeQL
בלי לתעד את ההצדקה הטכנית בהערת הדחייה: `won't fix` עבור דרישה של פרוטוקול במעלה הזרם,
`used in tests` עבור fixture של בדיקה, `false positive` עבור חיובי שגוי ש־CodeQL אינו יכול לראות
(תקדים: `docs/security/ERROR_SANITIZATION.md`).

---

## מדיניות ניסיונות חוזרים של בדיקות (WS5.4, v3.8.49)

ניסיון חוזר מוגדר לכל runner בנפרד, ולעולם אינו מדיניות גורפת כללית — ניסיון חוזר גורף הופך רגרסיות אמיתיות לכשלים אקראיים בלתי נראים:

| Runner           | מדיניות                                                                                                                 | מדוע                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` ב-CI בלבד, עם `trace: on-first-retry`                                                                      | תזמון הדפדפן/הרשת הוא לא-דטרמיניסטי באמת; כל ניסיון חוזר עם trace הופך כשל אקראי לממצא שניתן לאבחן |
| Vitest           | ללא ניסיון חוזר גלובלי. בדיקה שהוכחה כרגישה לכשלים אקראיים מקבלת ניסיון חוזר מפורש ברמת הבדיקה (גלוי ב-diff ונבדק ב-PR) | משאיר את רשימת הבידוד ב-repo, ולעולם לא באופן אטום                                                 |
| node:test (unit) | ללא ניסיון חוזר, לעולם                                                                                                  | בדיקת unit רגישה לכשלים אקראיים היא באג בבדיקה — יש לתקן אותה, לא להריץ אותה מחדש                  |

יעדי ה-SLO לאחר שטלמטריית הכשלים האקראיים תהיה זמינה (WS5.2/5.3): שיעור כשלים אקראיים של <1% לכל בדיקה
(סף "לתקן עכשיו"), שיעור הצלחה של ≥95% לכל pipeline. ערכי ייחוס מהתעשייה —
יש לכייל מחדש בהתאם למדידות שלנו.

## סטיית Ratchet ברמת ה-Release (WS5.5, v3.8.49)

כאשר ratchet (גודל קובץ, מורכבות, אזהרות eslint) עובר רגרסיה בקצה ה-PURE של ה-release
— כלומר, ה-COMBINATION של המיזוגים גרם לרגרסיה, ואף PR יחיד אינו משחזר את
הרגרסיה בענף שלו — התיקון באחריות **אחראי ה-release, פעם אחת, בענף
ה-release**: יש להעדיף חילוץ/refactor; יש לקבוע baseline מחדש רק בצירוף רשומת
הצדקה מתועדת. לעולם אין להעביר סטיית שילוב ל-PR של תורם, ולעולם אין
לקבוע baseline מחדש לכל PR (הדבר מסתיר רגרסיות אמיתיות). תחילה יש להבחין בין המצבים: שחזרו את
המצב האדום מול הקצה הטהור ב-probe worktree לפני שתניחו שה-PR שלכם גרם לו.

## קבצים שנוצרו ובסיסי ביצועים נגזרים (נכתבים בעת השחרור)

תוכנית 2026-11-13 ("מספרים וטקסטים נגזרים נפתרים רק בעת השחרור"): PR של תכונה משנה את
**המקור** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, קטלוג היכולות, קטלוג השכבה החינמית ומפרט e2e חדש. הוא אינו יוצר מחדש את הקבצים המחושבים ממקור זה, ואינו מכניס שיפור שנמדד לבסיס ביצועים. קבצים אלה נכתבים מחדש פעם אחת, באמצעות רענון השחרור (`release:refresh-derived`) או באמצעות PR של רענון לילי. לפני שינוי זה, כל PR מקביל כלל עותק שנוצר מחדש על ידו, והתנגש במיזוג הבא (2026-11-13: 30 מתוך 321 PRs פתוחים כתבו מחדש את `PROVIDER_REFERENCE.md`, ו־26–28 כתבו מחדש את דיאגרמות ה־README).

**הבקר.** `check:pr-derived-paths` (המשימה `pr-test-policy`) נכשלת עבור PR של תכונה שנוגע בקובץ ממשפחה המוגדרת ב־`config/quality/derived-paths/`:

| משפחה       | קבצים                                                                                                                                                                                                                                                             | נכתב מחדש באמצעות                                                                                                                                                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; שנים־עשר קובצי ה־SVG שנוצרים עבור ה־README; `skills/*/references/**`; קובצי `SKILL.md` שאין בהם בלוק מותאם אישית | `release:refresh-derived` (עובדות, docker-pulls), `node scripts/release/reach-facts.mjs` (לילי), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                 | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

כותבים (`release/v*`, `chore/derived-*` ו־`chore/bank-ratchet-*` עבור בסיסי ביצועים) מוחרגים; כך גם PR שמשנה משפחה אחת בלבד ואת השותפים שלה (עבור `generated`: סקריפטי היוצרים, הבדיקות שלהם, קלטי יכולות הסוכן — `src/shared/constants/agentSkills.ts`, תיעוד `skills/**` שנכתב ידנית, `docs/openapi.yaml` — וכן `changelog.d/**`), למשל שינוי בפריסת תמונת גיבור יחד עם ה־SVG שנוצר מחדש עבורה, או תיקון ביכולות שהבדיקה שלו קוראת את קובצי `SKILL.md` שנוצרו מחדש. קובץ `SKILL.md` עם בלוק `<!-- skill:custom-start -->` שנכתב ידנית אינו שייך למשפחה: הבלוק המותאם אישית שלו נשאר ניתן לעריכה לצד תכונה.

ניקוי יתומים אינו נבדק גם הוא לפי המשפחות: PR רשאי למחוק את `docs/i18n/<locale>/<doc>` כאשר בבסיס המיזוג היה העתק כזה וה־`<doc>` כבר אינו קיים ב־head של ה־PR, ורשאי לערוך את `.i18n-state.json` רק כדי להסיר מסמכים כאלה מתוך `sources`. הבקר מציג קבצים אלה תחת `orphan-cleanup`. מחיקת העתק של מסמך שעדיין קיים נותרת הפרה: שום צינור אחר אינו עוקב אחר מצב זה, ולעותקים של `llm.txt` ושל `CHANGELOG.md` יש כותבים משלהם.

**הבדיקות, לפי מצב שער** (`scripts/check/lib/gateMode.mjs`; מסייע
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                        | `pr` (feature PR, queue batch)                                                                                                                                                          |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | כל מיומנות חייבת להיות זהה לפלט של המחולל                            | רק המיומנויות שהטקסט שנוצר עבורן (מחוץ לבלוק המותאם אישית) או `references/` שלהן נערכו ב-PR; אחרת `SKIP reason=pr-mode`                                                                 |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | כל SVG חייב להיות זהה למחולל שלו; לכל spec חייבת להיות רשומת תזמונים | רק ה-artifacts שה-PR עורך; השאר `SKIP reason=pr-mode`; ללא בסיס diff → כל artifact נבדק (כשל סגור-מראש)                                                                                 |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | כל SVG                                                               | רק SVG שה-PR עורך, כאשר הבסיס נפתר; ל-checkout השטחי של ה-PR ב-`test-unit` אין בסיס, ולכן הבדיקה מדלגת שם עם `SKIP reason=base-unresolved`, ו-`check:generated-artifacts` אחראי להשוואה |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | לכל spec יש רשומה                                                    | אותו כלל כמו בבדיקות ה-SVG (spec חדש רץ עם משקל החציון)                                                                                                                                 |
| `check-quality-ratchet.mjs --require-tighten`                               | שיפור שלא נרשם בבנק נכשל (אלא אם כן `_policy`)                       | השיפור מדווח, אך לעולם אינו גורם לכשל; נסיגה עדיין נכשלת                                                                                                                                |

מצב השחרור שומר על פסקי הדין, קודי היציאה וההודעות שהיו לבדיקות האלה לפני הפיצול; לכל היותר מתווספת שורה אחת המציינת את המצב שנפתר (`[agent-skills-sync] mode=release (auto: local run)`).
הבדיקות מדלגות באמצעות האפשרות `{ skip: releaseOnlyUnlessTouched(...) }` של node:test, שאותה
`check:test-masking` מציג בבלוק של דוח בלבד (היא אינה `.skip(` ואף לא `{ skip: true }`, ולכן
אינה נחשבת לדילוג קשיח). `check:generated-artifacts` רץ כאשר ניתן לפתור את הבסיס: במשימה
`lint` (`fetch-depth: 0`), מיד לאחר `check:agent-skills-sync`. באופן מקומי,
`npm run check:generated-artifacts -- --mode=pr` מציג מה השלב הזה בודק ב-PR. הבדיקה ההדדית
של סך הספקים ב-`check:docs-counts` ("Provider reference total (doc vs live modules)") היא חלק משער
הספירות ופועלת לפי המצבים של שער זה עצמו.

לא שייכים למשפחה, בכוונה: קובצי מדיניות שנקבעים בידי אנשים (`gate-manifest.json`, רשימות ההיתרים,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) ותקרות ש-PR
של פיצ'ר עשוי להידרש לערוך יחד עם הקוד (`quality-baseline.json` רשומות מדדים, בסיסי
ה-typecheck/גודל-הקובץ/מורכבות, `eslint-suppressions.json` — מקוצץ על-ידי הרצת ה-ESLint של
ה-pre-commit כאשר PR מתקן הפרה קפואה). גם `src/i18n/routeNamespaces.generated.json` נוצר באופן
אוטומטי, אך נשאר ב-PR של פיצ'ר: האפליקציה מייבאת אותו בזמן הריצה, ולכן הוא אינו יכול להמתין לרענון.

## הפקדת הקטנות Ratchet — הכיוון כלפי מטה (#8584)

ה-ratchet אוטומטי רק למחצה, ודווקא המחצית הלא נכונה. **העלאת** תקרה היא
עריכת JSON ידנית שאורכת עשר שניות, והיא הדרך המהירה ביותר לשחרר PR אדום.
**הנמכת** תקרה דורשת שמישהו יריץ `--update` ויבצע commit לתוצאה — ועד
שה-job בשם `bank-ratchet-shrinks` הושק, אף workflow לא הריץ זאת. התוצאה שנמדדה
(2026-07-25): 18 קבצים מוקפאים כבר נמצאים בתקרת 800 השורות לקובץ חדש או מתחתיה, והמקרה הגרוע ביותר
הוא פי 132 (`src/shared/validation/schemas.ts`, עם 19 שורות ותקרה של 2,523); תקרת
המורכבות עלתה מ-`1794 → 2169` לאורך כ-37 הערות rebaseline, עם ירידה אחת בדיוק
(−1); וההנחיה "להדק באמצעות `--update` במחזור הבא" נכתבה 31 פעמים וקוימה
פעם אחת. תקרה שממשיכה להתקיים לאחר הקוד שבגינו נוצרה ממירה בשקט כל
פירוק שהושלם למכסת צמיחה עבור מי שיערוך את הקובץ בהמשך.

`nightly-release-green.yml` → ה-job בשם **`bank-ratchet-shrinks`** סוגר את המעגל:

|        |                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------ |
| רץ בעת | `schedule` (3 פעמים ביום) + `workflow_dispatch` — בכוונה **לא** בעת `push`                             |
| מודד   | את `release/vX.Y.Z` הגבוה ביותר, עם אותה רזולוציה ואותו injection guard כמו `release-green`            |
| כותב   | `check:file-size --update` ו-`check:complexity-ratchets --update` (שניהם מאפשרים רק הקטנה מעצם הגדרתם) |
| מאמת   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                               |
| מספק   | PR יחיד ועדכני תמיד מול ענף ה-release — מתעדכן בכפייה ולעולם אינו יוצר ספאם                            |

ההפקדה מתבצעת באצווה ולא בכל push, משום שאין לה דרישת השהיה (הפקדת הקטנה
בתוך 8 שעות היא מספקת), בעוד שהרצה בכל merge הייתה בונה מחדש את ענף ה-PR שוב ושוב
במהלך מסעות מיזוג ומשלמת בכל פעם את העלות של מעבר ESLint מלא. הזיהוי נשאר בעת
push (`release-green`); רק ההפקדה מתבצעת באצווה.

### מאמת הבטיחות

ה-job כותב ל-baselines ללא השגחה, ולכן `verify-ratchet-bank.mjs` הוא שהופך
זאת לקביל. הוא משווה את עץ הקבצים לאחר `--update` מול `HEAD` ו**מבטל את ה-job
לפני שקיים commit כלשהו** — מבלי לפתוח PR — אלא אם כל שינוי הוא אחד מאלה:

- ערך מספרי של `frozen` / `testFrozen` ש**הונמך** או **הוסר**
- `complexity-baseline.json` → `count` ש**הונמך**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` ש**הונמך**

כל דבר אחר נכשל: העלאת מספר, הוספת רשומה, שינוי `cap`/`testCap`, או
מחיקה/שכתוב של הערת `_rebaseline_*` (הערות אלה הן נתיב הביקורת המסביר מדוע כל
תקרה קיימת, והן נשמרות בתוך אותו אובייקט `frozen` שבו נמצאות רשומות הקבצים).
bot שיכול להעלות תקרה יהיה גרוע משמעותית מהמצב הקיים. הגנת רגרסיה:
`tests/unit/verify-ratchet-bank.test.ts`.

ה-job לעולם אינו מבצע push אל `release/*` — אדם ממזג את ה-PR, כך שמדידה שגויה
אינה יכולה להיכנס ללא בדיקה.

## מדיניות רשימת ההיתרים

כל שער שלא יכול להיכשל בהפרות קיימות משתמש ברשימת היתרים קפואה (למשל, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). המדיניות היא:

**תקן את הסיבה העיקרית; השתמש ברשימת ההיתרים רק כאשר ההפרה קיימת מראש ולא ניתן לתקן אותה באותו PR.**

בעת הוספת ערך לרשימת ההיתרים:

1. כלול הערה עם ההצדקה.
2. עיין בבעיית המעקב (למשל, `// #3498 — Phase 2 feature, not yet implemented`).
3. הסר את הערך באותו PR שמתקן את ההפרה — ערך מעופש שאינו מדכא עוד הפרה אקטיבית הוא בעצמו פגם (אכיפה מעופשת 6A.3 תכשל בשער על כניסת רשימת היתרים מיותמת לאחר יישום).

לַעֲשׂוֹת** לֹא** הוסף רשומות ברשימת ההיתרים כדי לגרום למבחנים לעבור מהר יותר. שער ירוק עם רשימת היתרים הולכת וגדלה היא תחושת איכות מזויפת.

### כאשר שער נכשל ב- PR שלך

1. **קרא בעיון את פלט השער** — זה אומר לך בדיוק איזה קובץ או סמל הפרו את הכלל.
2. **תקן את ההפרה** — רוב השערים הם בדיקות מערכת קבצים דטרמיניסטיות שעוברות ברגע שהקוד נכון.
3. **אם ההפרה קיימת מראש** (כלומר, לא הצגת את זה אבל השער מכסה את זה עכשיו): הוסף ערך ברשימת ההיתרים עם הערת הצדקה ובעיית מעקב.
4. **אם השער הוא ראצ'ט** (סיקור, אזהרות ESLint, כפילות, מורכבות): השינוי שלך החמיר את המדד. תקן את הבעיה הבסיסית, או (לעיתים רחוקות) הפעל את `npm run quality:ratchet -- --update` אם השינוי הוא מכוון וההשפלה המטרית מקובלת — אבל תעד למה בתיאור PR.
5. **שערי ייעוץ** (`continue-on-error: true`) הם — מידע הם לא חוסמים מיזוג אלא מופיעים בסיכום CI. תתקן אותם בכל מקרה.

---

## הוספת שער חדש

1. צרו את `scripts/check/check-<name>.mjs` (או `.ts`). שערי מדיניות מסתיימים בקוד 0/1.
   שערים בסגנון מחגר פולטים מדד אל `quality-metrics.json` באמצעות `collect-metrics.mjs`.
2. הוסיפו את `"check:<name>": "node scripts/check/check-<name>.mjs"` אל `package.json`.
3. חברו אותו ב-`.github/workflows/ci.yml` תחת המשימה המתאימה
   (מדיניות → `lint` או `docs-sync-strict`; מחגר → `quality-gate`).
4. אם יש לו רשימת היתרים, החילו את `reportStaleEntries()` מתוך
   `scripts/check/lib/allowlist.mjs` כדי שרשומות מיושנות יזוהו אוטומטית.
5. כתבו בדיקה ב-`tests/unit/build/` המכסה את לוגיקת הזיהוי של השער.
6. עדכנו מסמך זה (הוסיפו שורה לטבלת המשימות הרלוונטית).

---

## כלי סוכנים: LSP בתוך הלולאה (הצטרפות לפי בחירה)

מעבר לשערי ה-CI, ‏OmniRoute מספקת תשתית `agent-lsp` **אופציונלית**
(`.mcp.json` ברמת הפרויקט, שלב 7 משימה 15). צרו את `.mcp.json`
כדי לחשוף שרת שפה של TypeScript לסוכני קידוד, כך שהם יפתרו סמלים /
אבחונים **לפני** כתיבת קוד — רכיב משלים ל-`typecheck:core`, בגישת הידור לפני הצהרה,
המצמצם שגיאות של "סמלים מומצאים" במקור. בכוונה הוא אינו נטען
אוטומטית (אתם בוחרים ומאמתים את גשר ה-MCP↔LSP); רשומה פגומה רק מתעדת
שגיאת חיבור ולעולם אינה משבשת הפעלות.

---

## צבר רציונליזציה (סקירת ROI — שלב 9, גל 3)

מלאי זה הושווה מול `ci.yml` ב־2026-06-17 (בגרסה הקודמת לא נכללו
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). סקירת ROI של הקבוצה המתואמת
זיהתה את המועמדים הבאים לרציונליזציה. **המיזוגים הם שינויים מכניים ב־CI; ההחלפות/ההשמטות הן החלטות מדיניות השמורות למפעיל.** שום דבר מהאמור להלן עדיין לא יושם.

**גם לא מתועדים לעיל** (מייעצים, בעלי אות חלש): משימת `docs-lint`
(markdownlint + Vale, כל המשימה `continue-on-error`) ותהליכי הסריקה העצמאיים
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` נמצא ב־
`quality-baseline.json` אך אינו מחובר ל־ratchet חוסם ב־`ci.yml` — המדד מנותק
כרגע.

### מיזוג / הסרת כפילויות (מכני, סיכון נמוך יותר)

כל מועמד אומת מול מצב השער החי ב־2026-06-17 (אמון אך אימות);
כמה מיזוגים "מתבקשים מאליהם" התבררו כמסתירים חוב והם **אינם החלפות נקיות**.

- **`check:docs-sync` רץ פעמיים** — באופן עצמאי במשימת `lint` ושוב בתוך `check:docs-all` (`docs-sync-strict`) וב־husky pre-commit hook. ✅ **בוצע** — ההפעלה העצמאית של `lint` הוסרה.
- **סריקת CVE** — ❌ **אינה מיזוג נקי.** `audit:deps` חוסם המלצות חומרה גבוהה וקריטית (בהרצות שאינן PR ובבקשות משיכה שמשנות מניפסט תלות) וביקורות חלקיות בכל חמשת קובצי הנעילה. `check:vuln-ratchet` (osv) נכשל ב־_נסיגה_ לעומת קו הבסיס שנמצא במאגר ודוחה מדידות חסרות כאשר הן נדרשות. יש להשאיר את שניהם כדי לשמר את סף החומרה הקבוע של npm, קבלות ביקורת עצמאיות של חבילות, ובדיקת קו הבסיס של OSV.

### חריגים להמלצות אבטחה של תלויות

`config/quality/dependency-audit-exceptions.json` מכיל את ההמלצות ש־`audit:deps` ו־
`check:vuln-ratchet` משאירים בצד כאשר לא ניתן להכניס תיקון (`scripts/lib/dependency-audit-exceptions.mjs`).
רשומה מציינת חבילה שמתחת לגרסה אחת, את מזהי ה־GHSA שהיא מכסה, את הורי הפיתוח
שמותר להם לדרוש אותה, `expiresAt`, issue למעקב ואת הסיבה. רשומה חלה רק כאשר:

- כל עותק של החבילה שמתחת לתיקון באותו קובץ נעילה הוא `dev: true` ונדרש רק על־ידי הורי הפיתוח המפורטים (נתיב ייצור גורם לכשל השער);
- ההמלצה מופיעה ואינה קריטית (המלצה חדשה או קריטית עדיין חוסמת);
- היא לא פגה, והגרסאות האחרונות ב־`retireWhenLatest` עדיין אינן תלויות בגרסה הראשית המתוקנת.

הוספה או הארכה של רשומה היא החלטת הבעלים. הרשומה הנוכחית: `tar` מתחת ל־8.0.0 (#21921).

- **זיהוי מחזורים** — ✅ **בוצע** (#15159 G-01/G-02). הטקסט הישן כאן כינה את `check:cycles` שער "ירוק ואוצר" והצדיק את השארתו כחוסם מכיוון ש־`check:circular-deps` (dpdm) דיווח על 91 מחזורים. הירוק הזה היה **ירוק כוזב**: `check:cycles` סרק 5 תתי־ספריות (450 קבצים), התאים רק ל־`import|export … from` סטטיים, והשמיט כל מפרט `@/` ו־`@omniroute/open-sse/`, ולכן לא יכול היה לראות את מחזורי הייבוא הדינמי + alias ששלטו במאגר. תוקן: השער עובר כעת על `src` + `open-sse` (5023 קבצים), אוסף מפרטים מ־TypeScript AST (כך ש־`import("…")` נספר ו־`typeof import("…")` במיקום טיפוס אינו נספר), ופותר את `paths` של tsconfig. הוא מוצא **14** מחזורים, לא 0. מכיוון שלא ניתן לתקן 14 מחזורים קיימים ב־PR של שער, `check:cycles` הוא כעת **ratchet** (`--ratchet`, תקרה `metrics.cycles.value = 14` ב־`quality-baseline.json`, `direction: down`) — הוא חוסם כל _נסיגה_ והמספר יכול רק לרדת. CI מריץ `npm run check:cycles:ratchet`. צמצום החוב מתבצע במסגרת **A-01**. `check:circular-deps` (dpdm) נשאר מייעץ כחוות דעת שנייה רחבה יותר.
- **מורכבות** — ✅ **בוצע** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): מעבר ESLint אחד, ספירה לפי ruleId כך שקווי הבסיס של cyclomatic+max-lines ושל cognitive יישארו עצמאיים; `check:complexity` / `check:cognitive-complexity` הבודדים נשארים עבור `--update` מקומי.
- **מניעת הזיות ב־`/api`** — ✅ **בוצע** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): מלאי FS יחיד של `src/app/api`, openapi-routes + docs-symbols עדיין מדווחים באופן עצמאי; היחידים נשארים להרצות מקומיות.
- **`check:node-runtime` רץ ב־11 משימות** — ⚠️ **ROI נמוך.** כל אחת היא runner נפרד והבדיקה נמשכת פחות משנייה; החיסכון הכולל הוא כ־10 שניות, במחיר אובדן guard זול לכל משימה. לא שווה את השינויים.
- **`typecheck:noimplicit:core` ב־CI lint** — ✅ **הוסר ממשימת lint** (היה מייעץ `continue-on-error`); משימת הסקריפט המקומית נשמרה. המשטח הסוגי החוסם הוא `typecheck:core` + `check:type-coverage`.

### החלפה / החלטה (מדיניות המפעיל)

- `check:openapi-security-tiers` (מייעץ) — ❌ **לא ניתן להחלפה נקייה.** הוא מסתיים ב־0 אך מזהיר שכמה נתיבי `traffic-inspector` תחת `LOCAL_ONLY_API_PREFIXES` חסרים את ההערה `x-loopback-only: true`. אכיפת הדבר דורשת להוסיף תחילה את ההערות הללו ל־`openapi.yaml`.
- `typecheck:noimplicit:core` (מייעץ) — מכוסה במידה רבה על־ידי ה־ratchet החוסם של `check:type-coverage`. יש להפוך אותו ל־ratchet או להשמיט את המעבר השני והעודף של `tsc`.
- `test:vitest:ui` (כעת **חוסם**) — כשלונות קיימים מוחרגים במפורש ב־`vitest.config.ts` עם הערות מעקב `// #8618`; כשלונות חדשים מכשילים את המשימה.
- `check:secrets` (gitleaks, ‏ratchet חוסם שקפוא על 3 חיוביים־שגויים מתועדים) — יש לאפשר ברשימת ההחרגות את שלושתם כדי להגיע ל־0, או להורידו למייעץ. קיימת חפיפה עם סריקת הסודות המקורית של GitHub ועם `check:public-creds`.
- `check:pr-evidence` (חוסם, מחפש טקסט בגוף ה־PR) — סיכון גבוה לחיוביים־שגויים; השמטתו מחלישה את אכיפת Hard Rule #18, ולכן זו החלטת מדיניות אמיתית.
- `semgrep` (עצמאי ומייעץ) — חופף ל־CodeQL עבור משפחות OWASP; יש לחבר את קו הבסיס שלו ל־ratchet או להשמיט אותו.

## תיעוד קשור

- שרשרת אספקה (מקור, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### שער זוגיות `check-key-completeness` — מפתח-סט

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`). משווה את קבוצת מפתחות העלים של כל `src/i18n/messages/<locale>.json` עם `en.json` ונכשלת בכל עלה נעדר או נוסף, ללא קשר למועד הוספת המפתח. מצייני מיקום `__MISSING__:` נחשבים כנוכחים (התוכן שלהם הוא העסק של שער היחס). זהו ההשלמה המוחלטת של שני השערים diff-based/percentage : `check-ui-keys-coverage` אוכף קומה של 80% לכל מקום (43 מפתחות נעדרים מתוך ~ 13,000 עדיין קוראים 99.7%) ו- `check-new-key-coverage` שופט רק את המפתחות ש- PR מוסיף ל- `en.json`. אצווה מקומית נוצרת מה- `en.json` של היום שבו הסניף שלו נחתך ומתורגם במשך ימים בזמן שהבסיס ממשיך להוסיף מפתחות; אצווה PR לא מוסיפה מפתח בעצמו, כך ששני האחים נשארו בשקט כאשר אצווה 1 (#13044) נחתה 43 מפתחות בתשעה מקומות ואצווה 2 (#13660) 10 מפתחות קצרה בשמונה (2026-09-15). תקן אדום עם `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; עלה של `extra` פירושו שהמקור הפיל אותו — `sync-ui-keys` מוריד אותו (`--prune-extra`, ברירת המחדל). `--warn` מדווח מבלי להיכשל. `--catalog=cli` מריץ את אותה השוואה על `bin/cli/locales` (`npm run i18n:check-keys:cli`); שני השלבים חיים בעבודה `i18n-ui-coverage`. הבדיקה המוחלטת היא מצב שחרור בלבד: תכונה PR רואה `SKIP reason=pr-mode` והתיקון פועל ברענון השחרור או גל תרגום, לעולם לא בתכונה PR; PR שמשנה קטלוגים מקומיים שופט כל אחד מהם על פי בסיס המיזוג במקום זאת (ראה "שני מצבים" תחת job `i18n-ui-coverage`).

#### `check-new-key-coverage` — new-key i18n gate

אח של `check-ui-value-drift`. זה תופס ערך אנגלי שהיה** נכתב מחדש** בעוד שתרגומיו נותרו מאחור; זה תופס מפתח אנגלי שהיה** הוסיף** בעוד שבאזורים מסוימים מעולם לא קיבלו אותו.

`check-ui-keys-coverage` לא יכול לראות את המחלקה הזו: היא אוכפת אחוז קומה לכל מקום, ואחד עשר מפתחות נעדרים מתוך ~ 13,000 משאירים כיסוי של 99.9%. אחוז לכל שפה לא יכול לבטא "התכונה הזו נשלחה לא מתורגמת" — תכונה שלמה יכולה לנחות במקום חדש ללא טקסט ולעולם לא להזיז את המספר.

האירוע שהוא צופן בו: שלב 3 של בד התזמורת תרגם את אחד עשר המפתחות שלו ב-42 המקומות שהיו קיימים באותה תקופה. שעות לאחר מכן, אצווה שפת האיחוד האירופי (#13044) לקחה את הריפו ל-51 מקומות, ותשע העולים החדשים (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) מעולם לא קיבלו אותם. `deepMergeFallback` מחליף את האנגלית במפתח נעדר, כך שמצב הכשל היה UI לא מתורגם ולא UI — ריק אמיתי, ושקט לפי בנייה.

כמו אח שלו זה** מודע להבדיל** , השוואת אנגלית בבסיס המיזוג מול עץ העבודה, כך שהפערים הקיימים נשארים קפואים והשער לא נזקק להגירה כדי להידלק.

**סמן `__MISSING__:<english>` אינו מספק אותו (מאז 2026-09-17).** פעם זה היה הדחיה המתועדת — זמן הריצה חוזר לתקן — באנגלית עד שמונה תכונות PRs ב-2026-09-16 הוסיפו 61 מפתחות והטביעו את הסמן לכל 65 המקומות במקום לתרגם: השער הזה קיבל כל אחד, שום דבר לא חסם את PRs, והחסימה האמיתית-תרגום נכשל בשער השחרור של כל תרגום zq. 2.5% > + ). סמן נשפט כעת כתרגום נעדר. מצב שחרור רק מאז 2026-11-13: תכונה PR רואה `SKIP reason=pr-mode`, ובשחרור PR (`BASE_REF=origin/main`) השער שופט כל מפתח שהמחזור הוסיף. תקן אדום ברענון השחרור או גל תרגום עם `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, או את כל המקומות במקביל ל- `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, מסרב להתחיל ללא `OMNIROUTE_TRANSLATION_*` env). מפתח שחייב להישאר אנגלי (שם product/engine/flag מוצמד) שייך ל- `scripts/i18n/untranslatable-keys.json`, לעולם לא מאחורי סמן. `vi` אוסר סמנים על הסף (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — שער מבחן חונה

קובץ ברשימת `exclude` של `vitest.config.ts` הוא בדיקה שלא פועלת, וזה נראה כמו כיסוי למי שקורא את העץ. שישים ושניים קבצים הצטברו מאחורי ההערה `// #8618 — pre-existing failure; remove this exclusion when fixed`. גיליון #8618 נסגר ב-2026-08-11 בעוד הרשימה שאחריה מעקב גדלה מ-45 ערכים ל-62, כל אחד חדש יורש הערה המצביעה על נושא מת. כאשר הרשימה נמדדה לבסוף קובץ אחר קובץ (#13204),** 51 מתוך 62 עברו נגד העץ הנוכחי ללא שינוי במקור** .

השער מחייב כל אי הכללה שפותרת לקובץ אמיתי כדי (א) לתת שם לבעיית מעקב ו-(ב) להופיע ב- `config/quality/vitest-exclusions.json` עם הסטטוס הנמדד שלו, כך שהוספת אחת היא הבדל בר סקירה בקובץ ייעודי ולא שורה אחת נוספת במערך של 60 כניסות. זה בכוונה לא מריץ מחדש את הבדיקות שלא נכללות — שעולה ~ 10 דקות ושייך לעבודה תקופתית; רישומי המלאי מתי כל אחד מהם נמדד לאחרונה.
