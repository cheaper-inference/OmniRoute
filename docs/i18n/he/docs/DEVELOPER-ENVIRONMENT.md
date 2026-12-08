# Developer environment notes (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

דף זה מסביר את אופן הפעולה של קובץ `.env` המקומי בפרויקט וכיצד לטפל בקובצי סביבה ובסודות בעת פיתוח OmniRoute.

## הגדרת התשלום

הפעל את הפקודות הללו בקופה עם עץ תלות משלו.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

סקריפט ההתקנה מכין את פרופיל `root-dev`, מאמת את התלות המותקנות, מסנכרן `.env` מ- `.env.example` ומתקין את Husky. הפעל `npm run env:sync` שוב לאחר משיכת שינויים בתבנית. הערכים הקיימים נשמרים.

CI מתקין עם `npm ci --ignore-scripts` ומשתמש [במדיניות שנבדקה](../config/quality/npm-install-scripts.json) עבור עבודות שצריכות Bun או OpenCode. הוא מריץ את בדיקות זמן הריצה המקוריות ומסנכרן `.env` הן עבור התקנות טריות והן עבור מטמוני תלות משוחזרים. כדי לראות איזה וו פרופיל בוחר, הפעל `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

נקודות מפתח:

- `.gitignore` של המאגר כבר מתעלם מקבצי `.env*` (ראה את הערך `.gitignore` ). אל תסיר או תשנה את הכלל הזה אלא אם אתה מתכוון בכוונה לבצע קובץ דוגמה ספציפי ויש לך תהליך מתועד עבורו.
- אם סוד אמיתי התחייב בטעות ל-repo, rotate/revoke את האישור באופן מיידי והסר אותו מהיסטוריית המאגר (לדוגמה, באמצעות `git filter-repo` או זרימת עבודה מקבילה לתיקון). צור קשר עם הבעלים security/contact אם אתה צריך עזרה.
- עבור CI והפקה, השתמש בסודות CI או במנהל סודות (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault וכו') במקום להעביר סודות לקבצים.

## תהליך עבודה מקומי מומלץ

- שמרו את `.env` בסביבת העבודה המקומית בלבד. השתמשו ב-`.env.example` (שכבר נמצא במעקב) כדי לתעד משתנים נדרשים וערכי דוגמה מקובלים.
- בעת הרצת בדיקות מקומיות הדורשות ערכים דמויי סוד, העדיפו מצייני מקום סינתטיים או מפתחות זמניים שנוצרים בזמן הריצה, במקום פרטי גישה אמיתיים.
- הוסיפו הערה קצרה בבדיקות המשתמשות במצייני מקום, כדי שהסוקרים יבינו שנתוני הבדיקה סינתטיים.

## הערות לגבי סורקים

- נכסים מהודרים או בינאריים מסוימים (למשל, גושי WASM מוטמעים בקידוד base64) עשויים להכיל תת-מחרוזות ASCII שנראות כמו פרטי גישה ולהפעיל סורקי סודות מבוססי טקסט. אם נכסים אלה לגיטימיים, הוסיפו אותם לרשימת ההחרגות של הסורק או החריגו את הספריות המתאימות בתצורת הסורק.

## אם גיליתם דליפה

1. בצעו מיד רוטציה או ביטול של המפתח.
2. הסירו את הסוד מההיסטוריה ובמידת הצורך בצעו דחיפה כפויה של ענף נקי.
3. הודיעו למתחזקים ופעלו בהתאם לרשימת הבדיקה של הארגון שלכם לטיפול בתקריות.
