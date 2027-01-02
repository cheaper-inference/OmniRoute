# CLI Machine-ID Token (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## סקירה כללית

פקודות OmniRoute CLI מבצעות אימות מול API הניהול המקומי באמצעות אסימון
`HMAC-SHA256(machine-id, salt)` שנשלח דרך כותרת הבקשה
`x-omniroute-cli-token`.

כך פקודות משנה של ה-CLI (`omniroute status`, `omniroute providers` וכו')
יכולות לפנות לנקודות קצה לניהול מבלי לדרוש מהמשתמש לספק JWT או
סיסמה בכל הפעלה.

## איך זה עובד

1. `getMachineTokenSync()` קורא את מכונת החומרה ID דרך `node-machine-id` (נופל בחזרה למחרוזת ריקה בעת כשל, משבית CLI auth).
2. היא מחשבת `HMAC-SHA256(machine_id, salt)` ומחזירה את מלא 64-char hex digest —, אסימון דטרמיניסטי שאינו הפיך הקשור למכונה הזו.
3. ה- CLI שולח את האסימון כ- `x-omniroute-cli-token` רק לשרת של המחשב הזה: URL (`localhost`, `127.0.0.0/8`, או loopback IPv6) ביציאה של אותו שרת. אלו היציאות ב- `PORT` (20128 כשהיא לא מוגדרת), `DASHBOARD_PORT` ו- `API_PORT`, ואלו שהשרת הרץ כתב ב- `<DATA_DIR>/server/.ports/`. תוכנה אחרת יכולה לענות בכל יציאה אחרת, אז השתמש במפתח API או בהקשר שם. אסימון שהגדרת ב- `OMNIROUTE_CLI_TOKEN` עובר לכל URL loopback. בקשות הנושאות את האסימון משתמשות `redirect: error`, כך שהפניה מקומית לא יכולה להעביר אותו למקור אחר. הקשרים מרוחקים משתמשים במקום זאת באסימוני גישה בהיקף. אם הגזירה אינה זמינה, ה- CLI משמיט את הכותרת ו- `omniroute doctor` מדווח על הכשל במקום להתייחס לאסימון ריק כתקף.
4. השרת (`src/server/authz/policies/management.ts`) מחשב מחדש את האסימון הצפוי עם אותו מלח ומשווה דרך `timingSafeEqual` כדי למנוע מיצוי מבוסס תזמון.

## מאפייני אבטחה

| נֶכֶס                     | פְּרָט                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Loopback בלבד**       | מקובל רק כאשר חותמת ה-peer-locality המהימנה של השרת (שנגזרת מכתובת עמית TCP האמיתית) אומרת loopback. כותרת `Host` הנשלטת על ידי לקוח לעולם אינה מהימנה עבור מקומיות. |
| **השוואה בזמן קבוע**    | `crypto.timingSafeEqual` מונע התקפות תזמון.                                                                                                                          |
| **בלתי הפיך**           | פלט HMAC לא יכול לשחזר את מזהה המכונה.                                                                                                                               |
| **`always` -protected** | מקובל, כמו במסלולי הניהול האחרים: האסימון נבדק לפני `isAlwaysProtectedPath()`, מה ששומר על מסלולים אלו נעולים רק כאשר הכניסה מושבתת.                                 |
| **לא ניתן לייצוא**      | אסימון לעולם לא נכתב לדיסק או נרשם.                                                                                                                                  |

## Salt ברירת מחדל (אקראי לכל התקנה)

כאשר `OMNIROUTE_CLI_SALT` אינו מוגדר, ה-salt הוא מחרוזת הקסדצימלית אקראית בת 64 תווים, שנוצרת פעם אחת ונשמרת ב-`<DATA_DIR>/cli-token-salt.json` (במצב הרשאות `0600`) — ולא הליטרל `omniroute-cli-auth-v1` שנכלל במאגר. גם `getActiveSalt()` שב-`src/lib/machineToken.ts` וגם העותק המקביל שלו ב-`bin/cli/utils/cliToken.mjs` קוראים את אותו קובץ, כך שהשרת וכל הפעלה של ה-CLI בהתקנה זו מתכנסים לאותו ערך; הליטרל שנכלל במאגר משמש רק כברירת מחדל של מוצא אחרון, כאשר עדיין לא ניתן להשתמש ב-salt שמור או ב-salt מסביבת ההפעלה (לדוגמה, בהתקנה חדשה של ה-CLI בלבד, לפני שהשרת הופעל אי פעם). שינוי זה סוגר חולשה בברירת המחדל הישנה שהתבססה על ליטרל קבוע: הקובץ `/etc/machine-id` ניתן בדרך כלל לקריאה בידי כל המשתמשים, ולכן כל משתמש מקומי היה יכול לגזור את אותו אסימון עבור כל התקנה שבה `OMNIROUTE_CLI_SALT` מעולם לא הוגדר.

אם לא ניתן לקרוא או ליצור את ה-salt, הן השרת והן ה-CLI מציגים אזהרה אחת לכל תהליך לפני השימוש בברירת המחדל התואמת לאחור. האזהרה אינה כוללת salt, אסימון, נתיב במערכת הקבצים או שגיאה גולמית. יש לשחזר את הגישה אל `DATA_DIR` או להגדיר את `OMNIROUTE_CLI_SALT`, ולאחר מכן להפעיל מחדש את התהליך המושפע. האזהרה הופכת את הכשל לגלוי; היא אינה הופכת את ה-salt הציבורי המשמש כברירת מחדל לפרטי ואינה משביתה את אימות ה-CLI. ערכי האסימונים הקודמים נשמרים עבור salts שמורים קיימים ותקינים ועבור דריסות מפורשות באמצעות סביבת ההפעלה.

## החלפת Salt

הגדירו את `OMNIROUTE_CLI_SALT` כדי להחליף את האסימון הנגזר ללא שינויי קוד — ערך זה
תמיד מקבל עדיפות על פני ה-Salt שנשמר לכל התקנה. לאחר ההחלפה, כל תהליכי ה-CLI
במחשב זה ישתמשו אוטומטית באסימון החדש. שימושי לאחר דליפה של רשימת התהליכים,
שייתכן כי חשפה את הערך הקודם שנגזר.

```bash
# החלפה קבועה (יש להוסיף לפרופיל המעטפת)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# אימות שהאסימון החדש נמצא בשימוש
omniroute status
```

## פורמט מדור קודם (SHA-256,‏ 32 תווים) — עדיין נתמך

לפני פורמט ה-HMAC שלעיל, ה-CLI גזר את האסימון שלו באמצעות
`SHA-256(machineId + salt).hex[0..32]` (קידומת בת 32 תווים) בקובץ
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` בתוך `src/lib/machineToken.ts`).

לצורך תאימות לאחור, השרת מקבל את **שני** הפורמטים: המאמת בונה את
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` ומשווה את
הכותרת הנכנסת מול כל אחד מהם באמצעות `timingSafeEqual`
(`src/server/authz/policies/management.ts` ו-`src/lib/middleware/cliTokenAuth.ts`).
לפיכך, אסימון תקף אם הוא תואם **או** לתמצית HMAC בת 64 התווים **או** לקידומת
SHA-256 מדור קודם בת 32 התווים.

**ביטול:** הגדירו את `OMNIROUTE_DISABLE_CLI_TOKEN=true` (במשתני הסביבה או ב-`.env`) כדי להשבית לחלוטין את
מנגנון אסימון ה-CLI; לאחר מכן, כל גישה תחייב מפתח API מפורש. במארחים מרובי משתמשים
הגדרה זו מומלצת, מכיוון ש-`machine-id` מוגדר לפי התקן (ולא לפי משתמש), ומשתמש אחר
באותו מארח יוכל לחשב את אותו אסימון.

## קבצים

| קוֹבֶץ                                      | מַטָרָה                                 |
| ----------------------------------------- | ------------------------------------ |
| `src/lib/machineToken.ts`                 | גזירת אסימון (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | מראה צד CLI מאותה גזירה              |
| `<DATA_DIR>/cli-token-salt.json`          | מלח אקראי נמשך לכל התקנה             |
| `<DATA_DIR>/server/.ports/`               | Pid ויציאות של השרתים הפועלים        |
| `src/lib/runtime/serverPortsFile.ts`      | כותב את הקבצים ב- `server/.ports/`   |
| `src/server/authz/headers.ts`             | קבוע `CLI_TOKEN_HEADER`              |
| `src/server/authz/policies/management.ts` | אימות בצד השרת                       |
| `src/server/authz/routeGuard.ts`          | בדיקת מארח לולאה (`isLoopbackHost`)  |

## ראו גם

- `docs/security/ROUTE_GUARD_TIERS.md` — רמות הגנה על נתיבים
- `docs/architecture/AUTHZ_GUIDE.md` — תהליך ההרשאה המלא
