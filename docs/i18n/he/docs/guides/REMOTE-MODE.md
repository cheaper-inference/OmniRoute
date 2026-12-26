# Remote Mode (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

הפעל את ה- `omniroute` CLI במחשב הנייד שלך בזמן ש- OmniRoute עצמו פועל במקום אחר ( VPS, שרת ביתי, מכונה אחרת ב-Tailnet שלך). אתה נכנס פעם אחת עם `omniroute connect`, ומכאן ואילך פקודות CLI מכוונות לאותו שרת מרוחק — אותן פקודות, אותו פלט, רק מבוצעות נגד השלט. מעטים יכולים לפעול רק על המחשב שעליו הם פועלים: ראה [פקודות שנשארות במחשב שלך](#commands-that-stay-on-your-machine).

אין כלי שני להתקנה: מצב מרוחק הוא ה- `omniroute` CLI plus scoped הרגיל** אסימוני גישה** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## איך זה עובד

```
המחשב הנייד שלכם                       OmniRoute מרוחק (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI של omniroute   │  POST /api/cli/connect  (סיסמה ← אסימון)          │
│  הקשר: vps         │ ───────────────►  │ מנפיק אסימון גישה עם היקף     │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ כל נתיב ניהול, עם בדיקת היקף  │
│ כותב הגדרות        │ ◄───────────────  │ בהתאם להיקף האסימון           │
│ באופן מקומי        │                   └───────────────────────────────┘
└────────────────────┘
```

- **הקשרים** מאחסנים שרת אחד כל אחד (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` מחליפה את השרת הפעיל; `default` הוא מקומי.
- **אסימוני גישה** (`oma_live_…`) מעניקים הרשאה לפקודות ניהול. הם
  נבדלים ממפתחות API להסקה (`sk-…`, המשמשים עבור `/v1/chat/completions`).
- רק גיבוב SHA-256 של אסימון נשמר בצד השרת. הטקסט הגלוי מוצג
  **פעם אחת בלבד**, בעת היצירה.

---

## מְקַשֵׁר

### עם סיסמת הניהול (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

זרימת הסיסמה מניחה** אדמין** אסימון כברירת מחדל (אתה מחזיק את הסיסמה, כך שכבר יש לך שליטה מלאה). Downscope עם `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

אפשרויות: `--port <p>` (כאשר למארח אין), `--name <ctx>` (שם הקשר), `--scope read|write|admin`. URL מלא מכובד כמות שהוא: `omniroute connect https://omni.example.com`.

כאשר לשרת מופעל אימות דו-גורמי של לוח המחוונים (Settings → Security), הסיסמה לבדה נדחתה: ה- CLI מבקש את הקוד מאפליקציית המאמת (או קוד שחזור). העבר אותו מקדימה עם `--totp <code>` לשימוש לא אינטראקטיבי.

זרימת הסיסמה פועלת בהתאם למדיניות הכניסה של לוח המחוונים. כאשר OIDC הוא נתיב הכניסה היחיד, או כניסה עם מפתח סיסמה בלבד מופעלת, `omniroute connect` מסורבת עם `403` באותו אופן שבו הכניסה לסיסמת לוח המחוונים היא; במצב מפתח סיסמה בלבד זה עדיין עובד מהמארח עצמו. השתמש במקום זאת באסימון שנוצר מראש (הסעיף הבא).

### עם אסימון שנוצר מראש

צור אסימון עם היקף בלוח המחוונים (או עם `omniroute tokens create`) והדבק אותו — ללא צורך בסיסמה:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

ה- CLI מאמת אותו באמצעות `GET /api/cli/whoami` ושומר אותו כהקשר הפעיל.

---

## היקפים

שלוש רמות, היררכית (`admin ⊃ write ⊃ read`):

| תְחוּם    | יכול לעשות                                                                |
| ------- | ------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost` |
| `write` | לִקְרוֹא**+** configure/apply — `setup-codex`, `config set`, שילובים         |
| `admin` | לִכתוֹב**+** ניהול — `tokens` CRUD, הוספת ספקים, שירותים, מדיניות, oauth    |

השרת מסיק את ההיקף שכל מסלול דורש משיטת HTTP (`GET` → read, mutations → write) בתוספת רשימת הרשאות אדמין עבור משטחים רגישים (`/api/cli/tokens`, `/api/providers` mutations, `/api/oauth`, `/api/services`, …). אסימון עם היקף לא מספיק מקבל `403` עם מסר ברור.

> מסלולים שמולידים תהליכים (`/api/services/*`, `/api/mcp/*`, ...) נשארים** loopback בלבד** — אסימון מרוחק לעולם לא יכול להגיע אליהם, ללא קשר להיקף.

---

## פקודות שנשארות במחשב שלך

פקודות אלו פועלות על מסד הנתונים, הקבצים או התהליכים של המחשב שעליו הם פועלים:

| פְּקוּדָה                                                                                                                                                    | עבור השרת המרוחק, השתמש                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` אכן מגיע אליו עבור צומת תואם) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                   |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                      |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                     |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                          |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | אותה פקודה, במכונה הזו                                               |

כאשר אתה שם לשרת מרוחק עם `--context` או `--base-url`, הם עוצרים, לא משנים דבר ומדפיסים את הפקודה לשימוש במקום. כאשר זה מגיע רק מההקשר הפעיל או מהסביבה, גם `keys add`, `keys list`, `keys remove` ו- `providers rotate` עוצרים; האחרים פועלים על המחשב שלך ואומרים זאת.

`keys add`, `keys list`, `keys remove`, `providers rotate` והפקודות `combo` פונות למסד הנתונים של המחשב שלך רק כאשר היעד הוא השרת של המחשב שלך והשרת הזה כבוי. שלוש הפקודות `keys` עושות את זה גם כאשר לשרת הזה אין את המסלול שהם צריכים. השרת של המחשב שלך פירושו כתובת loopback ב- `PORT` (ברירת מחדל `20128`), `DASHBOARD_PORT` או `API_PORT`. כל יציאת loopback אחרת עשויה להיות מנהרה לשרת מרוחק, כך שהיא נחשבת כאחת. לא ניתן להבדיל בין מנהרה באחת מהיציאות של המחשב שלך: סגור אותה לפני שתפעיל את הפקודות הללו.

אם תשנה `PORT` לאחר שמירת הקשר, ההקשר של `default` שומר על היציאה הישנה ונחשב גם כשרת מרוחק. שמור הקשר עם היציאה החדשה ועבור אליה:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## חיבור Antigravity בהתקנה מרוחקת

Antigravity משתמש במסך ההסכמה firstparty/nativeapp של Google. Google משחררת את
קוד ההרשאה רק כאשר **ההפניה החוזרת בלולאה המקומית**
(`http://127.0.0.1:<port>/callback`) **נגישה מהדפדפן שמאשר את ההתחברות**.
בהתקנה על VPS מרוחק, הלולאה המקומית הזו נמצאת בשרת ולא במחשב שלכם, ולכן מסך
ההסכמה **נתקע לנצח ולעולם אינו מפיק קוד** — למנגנון החלופי הרגיל של "הדבקת כתובת
ה-URL של ההפניה החוזרת" אין מה להדביק. (זוהי מגבלה מצד Google: אותה תקיעה
מתרחשת בכל proxy שמשתמש בלקוח שולחן העבודה המצורף של Antigravity, ולא רק
ב-OmniRoute.)

לוח הבקרה מזהה זאת לפני שתיתקעו: פתיחת **Providers → Antigravity →
Connect** מכתובת שאינה localhost מחליפה את ההודעה הכללית "העתיקו את כתובת
ה-URL של ההפניה החוזרת" בשני הפתרונות שלהלן, כאשר כתובת המארח והיציאה שלכם
כבר מוזנות בכל אחד מהם. (גם כתובת LAN נחשבת — `192.168.x.x` אינה localhost
מבחינת ההפניה החוזרת הזו.)

ישנן שתי דרכים נתמכות לחיבור Antigravity אל OmniRoute מרוחק.

### אפשרות א׳ — מסייע התחברות מקומי (מומלץ)

הריצו את OAuth **במחשב שלכם**, שבו `127.0.0.1` נגישה. המסייע מתקשר ישירות עם
Google, ולכן תהליך ההסכמה מושלם במקום שבו גרסת לוח הבקרה אינה יכולה להשלימו.

**אם אתם כבר מחוברים** (`omniroute connect <host>`), אין צורך להעתיק דבר —
המסייע מעביר עבורכם את פרטי הגישה לאותה התקנה:

```bash
# במחשב המקומי שלכם (נדרשים Node.js ודפדפן):
omniroute connect 192.168.0.15        # פעם אחת — מנפיק אסימון הקשר בהיקף מנהל מערכת
npx omniroute login antigravity
#   ↳ פותח את מסך ההסכמה של Google, לוכד את ההפניה החוזרת ביציאת loopback מקומית,
#     מבצע את ההחלפה ושולח באמצעות POST את פרטי הגישה להקשר הפעיל:
#
#   Antigravity חובר בכתובת http://192.168.0.15:20128 (חיבור abc123).
#   אין צורך להדביק דבר — ניתן לסגור את המסוף הזה.
```

הדחיפה מתבצעת אוטומטית בכל פעם שההקשר הפעיל מצביע על מחשב אחר. ניתן לכפות
אותה או למנוע אותה באמצעות `--push` / `--no-push`, או לכוון להקשר מסוים
באמצעות `--context <name>`.

**אם המחשב שלכם אינו יכול להגיע אל ה-VPS** (בגלל חומת אש, היעדר SSH או עמדת
עבודה מבודדת), המסייע עדיין פועל — הוא _זקוק_ רק ל-Google. השתמשו
ב-`--no-push`, או פשוט אפשרו לדחיפה להיכשל: במקרה כזה הוא ידפיס את ה-blob
במקום למחוק הרשאה שכבר השלמתם.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

לאחר מכן, בלוח הבקרה **המרוחק**: **Providers → Antigravity → Connect**, והדביקו
את ה-blob מסוג `omniroute-cred-v1.…` בשדה **Step 2** (השדה מקבל כתובת URL של
הפניה חוזרת או blob של פרטי גישה). OmniRoute מפענח אותו, מריץ בצד השרת את
תהליך ההצטרפות של Cloud Code ושומר את החיבור.

> ה-blob מכיל אסימון רענון — התייחסו אליו כמו לסיסמה. במסלול הדחיפה הוא נשלח
> פעם אחת דרך החיבור המאומת של ההקשר שלכם; במסלול ההדבקה, דרך החיבור ללוח
> הבקרה. בשני המקרים הוא נשמר כשהוא מוצפן במנוחה, ודחיפה מוצלחת לעולם אינה
> מדפיסה אותו במסוף שלכם.

דגלים: `--no-browser` (הדפסת כתובת ה-URL במקום לפתוח אותה אוטומטית),
`--port <n>` (קיבוע יציאת ה-loopback), `--timeout <ms>`,
`--push` / `--no-push` (עקיפת אופן המסירה האוטומטי), `--context <name>`
(בחירת הקשר מסוים כיעד).

### אפשרות ב׳ — מנהרת העברה מקומית של SSH

אם יש לכם גישת SSH אל ה-VPS, העבירו את יציאת לוח הבקרה כך שההפניה החוזרת
בלולאה המקומית תנותב בחזרה לשרת דרך המנהרה:

```bash
# במחשב המקומי שלכם:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# לאחר מכן, פתחו את http://localhost:20128 בדפדפן המקומי שלכם וחברו את Antigravity
# כרגיל — ההפניה אל 127.0.0.1:20128/callback מגיעה כעת ל-VPS דרך SSH.
```

מכיוון שאתם ניגשים ללוח הבקרה דרך `localhost:20128`, תהליך ההסכמה של Google
מושלם וההפניה החוזרת מועברת אל השרת דרך אותה מנהרה — אין צורך ב-blob. השאירו
את המנהרה פתוחה עד שהחיבור יוצג כפעיל.

בניגוד לספקים בעלי loopback קבוע המפורטים להלן, **כאן מספיקה העברה אחת**:
ההפניה החוזרת של Antigravity משתמשת ביציאת לוח הבקרה עצמה, ולכן אין צורך
להעביר יציאה נוספת הייחודית לספק.

> חלופה ללא ממשק גרפי כלל (ללא מסייע וללא מנהרה) היא להגדיר פרטי גישה משלכם
> ל-Google OAuth באינטרנט יחד עם כתובת URL ציבורית כבסיס; עיינו במשתני הסביבה
> של OAuth עבור הספק. שתי האפשרויות שלעיל אינן דורשות הגדרה נוספת ב-Google.

---

## חיבור Codex / Grok בהתקנה מרחוק (ספקי לולאה חוזרת קבועה)

Codex, xAI (`xai-oauth`) ו- Grok CLI (`grok-cli`) רושמים א** קָבוּעַ** loopback `redirect_uri` עם אפליקציית OAuth שלהם במעלה הזרם. OmniRoute לא יכול לשנות את זה — הספק תמיד שולח את הדפדפן בחזרה לאותה כתובת מקודדת:

| ספק         | התקשרות חוזרת קבועה שהספק מפנה אליו   |
| ----------- | ------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback` |
| `xai-oauth` | `http://127.0.0.1:56121/callback`     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`     |

`localhost` שם אומר** המחשב המריץ את הדפדפן** , בעוד שרת PKCE callback של OmniRoute מאזין ב-** של השרת** לולאה חוזרת. פתח את לוח המחוונים בכתובת LAN כמו `http://192.168.0.15:20128` והשניים אף פעם לא נפגשים: קוד ההרשאה נמסר ל- `localhost:1455` של המחשב הנייד שלך, שבו שום דבר לא מקשיב, והספק נכשל בכניסה מבלי לגלות שגיאה.

לוח המחוונים מזהה זאת לפני פתיחת החלון הקופץ ומציג את פקודת המנהרה במקום לאפשר לכניסה להיכשל בשקט (#8046).

### תקן — קדימה** שְׁנֵיהֶם** נמלים

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

נדרשים שני קדימה, והעברה רק אחד עדיין נכשל:

- **`20128`** (יציאת לוח המחוונים) הופכת את המקור ל-true-localhost, וזה מה שגורם ל- OmniRoute להפעיל את שרת ההתקשרות PKCE בכלל — a origin LAN אף פעם לא מגיע לסניף הזה.
- **`1455`** (יציאת ההתקשרות הקבועה של הספק) היא המקום אליו הדפדפן נשלח חזרה; זה צריך לעבור דרך הלולאה של השרת.

החלף `1455` עבור `56121`/`56122` בעת חיבור xAI או Grok CLI, ואת `20128` עבור יציאת לוח המחוונים האמיתית שלך. השאר את המנהרה פתוחה עד שהחיבור יראה כפעיל.

> **אין גישה ל- SSH ?** Codex ו- Grok CLI מקבלים גם אסימון מודבק — the** הדבק מפתח API** /** ייבוא auth.json** לשונית בתיבת הדו-שיח חיבור. לנתיב הזה אין התקשרות חוזרת בלולאה, אז הוא פועל מכל מקור. Codex מקבל בנוסף אסימון גישה חשוף או כתם הפעלה של `~/.codex/auth.json`. אסימון גישה אישי אטום Codex (`at-...`) נכנס ל-** אסימון גישה** לשונית. החשבון נבדק לפני שמירת האסימון. לאסימון יש אורך חיים סופי ויש לסובב אותו, גם כאשר המנפיק אינו מציע תפוגה. מחיקת החיבור המקומי אינה מבטלת את האסימון במעלה הזרם. בטל אותו ב- https://chatgpt.com/admin/access-tokens. זוהי תאימות עם אישור רשמי לפריסה פרטית מהימנה, לא אישור. עמוד אסימון הגישה הייעודי מתאר כעת סביבות עבודה של עסקים וארגונים; מסמכי האימות הגנרי Codex עדיין מתארים את Enterprise.

---

## ניהול טוקנים

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ מדפיס את הסוד פעם אחת בלבד — העתק אותו עכשיו
omniroute tokens list                 # מוסתר: מזהה, שם, היקף, קידומת, סטטוס, תוקף
omniroute tokens revoke <id|prefix>   # ביטול מיידי
omniroute tokens scopes               # הסבר על שלושת ההיקפים
```

פקודות `tokens` דורשות אישור **admin**. ניתן גם לנהל טוקנים בלוח הבקרה תחת **Settings → Access Tokens** (יצירה, ביטול, העתקה חד-פעמית).

טוקן לעולם לא יכול להיטבע עם הרשאות גבוהות יותר ממה שיוצרו מחזיק בו. טוקן `admin` יכול להיווצר רק על ידי המפעיל — סשן לוח הבקרה, ה-CLI המקומי על השרת עצמו, או `omniroute connect` עם הסיסמה. לאישורים של מכונה (טוקן גישה `admin`, או מפתח API עם היקף `manage`/`admin`) מותר להטביע רק טוקני `write` ו-`read`; בקשה מהם ל-`--scope admin` מחזירה `403`. השבתת הכניסה אינה פותחת את הטביעה: טוקן גישה מכל היקף הוא אישור שהנתיבים שתמיד דורשים אימות מקבלים, ולכן קריאה אנונימית מקבלת `401` בכל היקף.

---

## הגדרת CLI לתכנות מהקטלוג המרוחק

`omniroute configure` קורא את קטלוג המודלים החי של **השרת הפעיל**, וכותב הגדרה על **המחשב שלך**.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# ללא אינטראקציה
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# שמור מודל בשימוש תדיר בראש הבורר האינטראקטיבי
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

הבורר שומר רק מזהי מודלים (לעולם לא כתובות URL או אישורים) בקובץ המקומי
`model-preferences.json`, בחלוקה לפי הקשר ויעד ה-CLI. המועדפים מופיעים לפני הבחירות האחרונות; השתמשו ב-`--unfavorite` כדי להסיר מודל שנבחר מהרשימה של ההקשר/היעד הזה.

הפרופיל שנכתב מפנה למפתח ההסקה דרך משתנה סביבה (`OMNIROUTE_API_KEY`) — הסוד לעולם אינו נכתב לדיסק. להגדרת הבסיס החד-פעמית של Codex (בלוק `[model_providers.omniroute]`) ראו [מדריך הגדרת Codex CLI](./CODEX-CLI-CONFIGURATION.md).

### הפעלת CLI מול השרת המרוחק (ללא כתיבת הגדרה)

גם `omniroute run <target>` מכבד את ההקשר הפעיל: כתובת הבסיס המרוחקת ואישור ההקשר מוזרקים רק לתהליך שנוצר.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → מרוחק
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# תצוגה מקדימה של בדיוק מה שייוצר (שמות מפתחות סביבה בלבד, לא ערכים):
omniroute run codex --dry-run --json
```

יעדים: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`
(מקור יחיד: `bin/cli/cli-manifest.mjs`). Qwen ו-Gemini רצים עם תיקית בית זמנית ומבודדת שמוסרת בסיום, כך שההפעלה לעולם אינה נוגעת בהגדרות הכלים האישיות שלכם — ואינה מדליפה אליהן דבר.

### פקודות הגדרה לכל CLI

לכל CLI נתמך יש פקודת הגדרה המודעת לשרת מרוחק (כולן מכבדות את ההקשר הפעיל, או `--remote <url> --api-key <key>`):

| CLI         | Command                    | What it writes                                                                                                                                                              |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | פרופילי `~/.codex/<name>.config.toml` (לכל מודל)                                                                                                                            |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (לכל מודל)                                                                                                                        |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — ספק `omniroute` תואם openai-compatible עם כל מודלי הקטלוג (הריצו `opencode -m omniroute/<model>`)                                      |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (מצב CLI) + מדפיס את הגדרות התוסף של VS Code להדבקה (OpenAI-compatible, כתובת Base URL **בלי** `/v1`)                            |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + הגדרות `kilocode.*` של VS Code — OpenAI-compatible, כתובת Base URL **עם** `/v1`                                                     |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + ה-CLI `cn`) — `provider: openai`, `apiBase` **עם** `/v1`, המפתח דרך `${{ secrets.OMNIROUTE_API_KEY }}`                       |
| Cursor      | `omniroute setup-cursor`   | מדפיס את השלבים בתוך האפליקציה (Settings → Models → Override OpenAI Base URL **עם** `/v1` + המפתח + המודל). הגדרות Cursor הן SQLite אטום — חלונית הצ'אט בלבד                |
| Roo Code    | `omniroute setup-roo`      | כותב קובץ JSON לייבוא ב-Roo (`~/.omniroute/roo-settings.json`) + קובע `roo-cline.autoImportSettingsPath` + מדפיס שלבי ממשק (OpenAI-compatible, כתובת Base URL **עם** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — ספק `openai-compat`, `base_url` **עם** `/v1`, המפתח דרך `$OMNIROUTE_API_KEY`                                                                 |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **עם** `/v1`, המפתח נקרא על ידי Zed מ-`$OMNIROUTE_API_KEY` (לעולם לא נכתב)         |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **בלי** `/v1` + `GOOSE_MODEL`) + מתכון סביבה (env recipe)                                            |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **בלי** `/v1` + `model: openai/<id>`) + מתכון סביבה (`aider --message --yes`)                                                        |
| Qwen Code   | `omniroute setup-qwen`     | ערך `modelProviders.openai` בגרסה V4 ב-`~/.qwen/settings.json` + `OMNIROUTE_API_KEY` ב-`~/.qwen/.env`                                                                       |

```bash
# OpenCode (ספק openai-compatible, כל מודלי הקטלוג, VPS מרוחק)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # השאר רק מודלים תואמים
opencode -m omniroute/glm/glm-5.2 "..."          # ייצאו קודם את OMNIROUTE_API_KEY
```

> ל-OpenCode יש גם אינטגרציית **plugin** עשירה יותר: `omniroute setup opencode`
> (שכעת מודע לשרת מרוחק דרך `--remote`) מתקין את `@omniroute/opencode-plugin`.
> `setup-opencode` הוא החלופה הקלה התואמת openai-compatible. מפתח ה-API מופנה
> דרך `{env:OMNIROUTE_API_KEY}` — לעולם לא נכתב לדיסק.
>
> ב-OpenCode v2 השתמשו ב-`@omniroute/opencode-plugin-v2` במקום: אותו קטלוג, אך
> חוזה טעינה שונה. הוא קורא את המפתח ממאגר האישורים של OpenCode עצמו כאשר האינטגרציה
> מחוברת, כך שלשער מרוחק אין צורך במפתח כלשהו ב-`opencode.json`.

---

## ניהול הקשרים (מעבר בין שרתים)

א** הֶקשֵׁר** הוא שרת שמור (baseUrl + credential + scope). `omniroute connect` יוצר אחד והופך אותו לפעיל; מכאן ואילך פקודות מכוונות אליו. נהל והחלף ביניהם עם `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**החלף שרתים** פקודות — עוקבות אחר ההקשר הפעיל, מלבד [אלו שנשארות במחשב שלך](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**הוסף הקשר באופן ידני** (במקום `connect`), בדוק או שנה שם:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**הסר הקשר** — מבקש אישור; העבר `--yes` כדי לדלג עליו (נדרש עבור סקריפטים / קונכיות לא אינטראקטיביות, שאחרת נדחה בבטחה):

```bash
omniroute contexts remove stg --yes
```

> לא ניתן להסיר `default` (localhost). הסרת ההקשר הפעיל נופלת בחזרה ל- `default`. טיפ: הסרת הקשר רק מורידה את** מְקוֹמִי** אישור שמור — לבטל את האסימון בשרת עם `omniroute tokens revoke <id>` כדי למעשה להרוג את הגישה.

**ייצוא / ייבוא** הקשרים (למשל כדי להעביר אותם בין מכונות). יצוא משמיט אישורים כברירת מחדל, כולל אישורים המאוחסנים על ידי הקובץ החלופי. השתמש `--include-secrets` במפורש כאשר יש צורך בגיבוי נייד נושא אישורים:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` פותר הפניות למחזיק מפתחות לפני הייצוא ונכשל אם לא ניתן לקרוא אישורים מסויימים. `--no-secrets` תמיד מקבל עדיפות. קבצי ייצוא נכתבים בצורה אטומית עם mode `0600`. התייחס לייצוא מפורש הנושא סוד כאל חומר סודי. במערכות חסרות ראש ללא מחזיק מפתחות OS שמיש, ה- CLI חוזר ל- `config.json` עם mode `0600` ומדפיס אזהרה חד-פעמית; ייצוא ברירת מחדל נשאר מסודר במצב זה.

---

## בדיקה מקצה לקצה במהירות

מחזור חיים שניתן להעתיק ולהדביק כדי לאמת הגדרה מרוחקת מאפס — התחברות, יצירת
אסימון עם היקף הרשאות, ניתוב פקודה, מעבר חזרה ופירוק ההגדרה. החליפו את
`192.168.0.15` בשם המארח/כתובת ה־IP של השרת שלכם (Tailscale, רשת LAN או כתובת URL ציבורית
מסוג `https://…`).

```bash
# 1. התחברות (סיסמה ← אסימון admin, נשמר כהקשר שהופך לפעיל)
omniroute connect 192.168.0.15                 # או: --key oma_live_xxxx  (ללא סיסמה)
omniroute contexts current                     # מציג את השרת המרוחק ואת היקף ההרשאות

# 2. שימוש בו — פקודות ניהול מופעלות כעת מול השרת המרוחק
omniroute tokens create --name laptop --scope read   # יצירת אסימון עם הרשאות מצומצמות יותר
omniroute tokens list                                 # רשימה מוסווית מהשרת המרוחק

# 3. מעבר הלוך ושוב
omniroute contexts use default                 # → מקומי
omniroute contexts use 192-168-0-15            # → שוב מרוחק (השם מתוך `contexts list`)

# 4. פירוק ההגדרה. שימו לב: `contexts remove` מוחקת רק את פרטי ההזדהות המקומיים —
#    היא אינה מבטלת את האסימון בשרת. בטלו אותו תחילה בצד השרת אם ברצונכם
#    לבטל בפועל את הגישה.
omniroute tokens revoke <id|prefix>            # ביטול הגישה בשרת
omniroute contexts remove 192-168-0-15 --yes   # מחיקת ההקשר המקומי (גם אם הוא פעיל ← חזרה ל־default), ללא בקשת אישור
```

> האפשרות `--yes` הופכת את `contexts remove` ללא אינטראקטיבית (נדרש בסקריפטים/CI; בלעדיה,
> מעטפת לא אינטראקטיבית מסרבת באופן בטוח במקום להיתקע). הסרת ההקשר
> **הפעיל** גורמת לחזרה אוטומטית אל `default`.

---

## הערות אבטחה

- הטוקן בטקסט גלוי מוצג פעם אחת בלבד; רק גיבוב ה-SHA-256 נשמר (בדומה למפתחות API).
- `omniroute connect` עושה שימוש חוזר בנעילה מפני ניסיונות כניסה בכוח גס וברישום הביקורת.
- העדיפו HTTPS או Tailnet לתעבורה; מארח ללא ציון פרוטוקול משתמש כברירת מחדל ב-`http://`
  לנוחות השימוש ב-LAN/Tailscale — העבירו כתובת URL מלאה מסוג `https://…` כדי להשתמש ב-TLS.
- קובץ ההקשר המקומי המועדף הוא `~/.omniroute/config.json` (`chmod 600`),
  המכיל רק `credentialRef`; הטוקן עצמו מאוחסן במחזיק המפתחות של מערכת ההפעלה
  (`keytar`) ולעולם אינו מודפס ביומנים. התקנות ללא ממשק משתמש שאין בהן
  מחזיק מפתחות מקומי תקין משתמשות באותו קובץ `0600` כחלופה מפורשת
  ומציגות אזהרה פעם אחת. השתמשו ב-`omniroute contexts migrate --yes` לאחר התקנת
  קצה עורפי למחזיק המפתחות.

---

## נקודות קצה של ה־API (עיון)

| Method | Route                 | Auth                          | Scope                   |
| ------ | --------------------- | ----------------------------- | ----------------------- |
| POST   | `/api/cli/connect`    | סיסמה; אימות דו־שלבי אם מופעל | — (ציבורי, מוגן בסיסמה) |
| GET    | `/api/cli/whoami`     | אסימון גישה                   | קריאה                   |
| GET    | `/api/cli/tokens`     | אסימון גישה                   | מנהל                    |
| POST   | `/api/cli/tokens`     | אסימון גישה                   | מנהל                    |
| DELETE | `/api/cli/tokens/:id` | אסימון גישה                   | מנהל                    |

ראו [openapi.yaml](../openapi.yaml) לקבלת הסכמות המלאות.
