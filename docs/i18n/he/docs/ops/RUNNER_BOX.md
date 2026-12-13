# Self-Hosted Runner Box Operations (.113 pool) (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

הבריכה באירוח עצמי פועלת על** .113** קופסה (`tomni-proxmox-113`). מאז 2026-10-18 לכל רץ OmniRoute** תפקיד אחד** , תווית אחת ותקציב memory/CPU בגודל של העומס שלו. חריץ Turbopack מקבל את מה שה-build צריך; החריצים האחרים מותאמים לפסגות הנמדדות שלהם. התיבה מתחייבת רק כאשר מבנה Turbopack עולה בקנה אחד עם בניית חבילת רשת Release-Green ועבודת מוך; host swap (16 GB) סופג את זה, ומכיוון ש-pull-request Builds פועלים באירוח, חריץ Turbopack לא פעיל רוב הזמן:

| רָץ                  | מַדבֵּקָה      | תַפְקִיד                                                                                                                                         | `MemoryHigh` / `MemoryMax`    | `CPUQuota`  |
| -------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- | ----------- |
| `omniroute-113-5`    | `omni-build`   | Turbopack בונה: `ci.yml` `Build` (push/dispatch בלבד), Docker amd64, `npm-publish`, `nightly-v4-build`, `preview-artifact`, הבנייה הלילית של 11y | 56 GB / 60 GB (החלפה 0)       | 1600 %      |
| `omniroute-113-6`    | `omni-release` | Release-Green (`release-green` + `main-green`), בניית חבילת אינטרנט                                                                              | 20 GB / 24 GB (החלפה של 4 GB) | 800 %       |
| `omniroute-113-2`    | `omni-light`   | שערי לילה (Schemathesis, promptfoo, garak, k6)                                                                                                   | 12 GB / 16 GB (החלפה של 4 GB) | 600 %       |
| `omniroute-113`      | `omni-light`   | אותה בריכה כמו לעיל                                                                                                                              | 8 GB / 12 GB                  | 400 %       |
| OmniHeuris, OmniMind | (המאגרים שלהם) | Dependabot בלבד (שיא 155 MB כל אחד, 2026-10-18)                                                                                                  | 4 GB / 6 GB                   | 200% כל אחד |

נמדד 2026-10-18:

| מַשׁאָב   | עֵרֶך                      | מה זה אומר לתזמון                                                                                                                                                                                                                                                                                                                    |
| --------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| RAM / CPU | **78 GB / 32 ליבות**       | מבנה ייצור Turbopack הגיע לשיא של 49 GB uncapped (`tests/unit/ci-build-bundler-webpack.test.ts`); ב-16.3.8 הבא שלב הקומפילציה לבדו מחזיק ~ 40 GB (36 GB RSS ב- `next-build` בתוספת 17 עובדי מעמיס ב-3 GB, נמדד ב-2026-10-18); חבילת אינטרנט בנויה ב- ~ 14–16 GB. אחד Turbopack + one webpack build מתאים יחד; שני בניית Turbopack לא |
| לְהַחלִיף | 16 GB                      | `omniroute-113-5` פועל עם swap off (`MemorySwapMax=0`) כך שמבנה בורח נחתך בכובע שלו במקום להחליף את הקופסה                                                                                                                                                                                                                           |
| `/tmp`    | **12 GB tmpfs = RAM**      | כל דבר שחונה שם הוא זיכרון; שאריות נסחפות לאחר 3 שעות                                                                                                                                                                                                                                                                                |
| CPU       | עומס 60 על 32 ליבות נצפה   | לפני המכסות, מבנה Turbopack אחד (~ 1166% CPU) פלוס חבילת כיסוי על אותה קופסה הרעיבה את פעימות הלב של המאזינים האחרים (`The self-hosted runner lost communication`, #16853)                                                                                                                                                           |
| רצים      | **7 מאזינים** (2026-10-28) | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7` נושא גם `omni-build`; `omniroute-113-3/-4/-8` נמחקו מהריפו (2026-10-28)                                                                                                                                                                                                       |

המגבלות נמצאות ב- `/etc/systemd/system/actions.runner.<…>.service.d/override.conf` של כל יחידה (ערכים קודמים נשמרו כ- `override.conf.bak-20261018`) והוחלו בשידור חי עם `systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` — ללא הפעלה מחדש, כך שלא נגעו בעבודת ריצה. התוויות משתנות דרך הרצים API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`), גם בשידור חי.

## התקנת המנקה (פעם אחת, בשרת)

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron (root): כל 30 דקות, רישום אל /var/log/runner-janitor.log
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

נדרש `lsof`: המנקה מוודא שנתיב אינו בשימוש באמצעות תמונת מצב אחת של קבצים
פתוחים לפני הסרתו, ובהיעדר הכלי הוא אינו מסיר דבר ומדווח על כך
(exit 1). נסו תחילה כל שינוי עם `--dry-run` — הוא מדפיס בדיוק מה היה
עושה ואינו משנה דבר.

מה הוא עושה בכל הפעלה: מנקה את השאריות שלנו (`runner-*`,‏ `omniroute-*`,
‏`next-build*`,‏ `e2e-build.tar.gz`) לאחר **3 שעות ב-tmpfs** ולאחר 24 שעות בדיסק
`_work/_temp`; מפסיק `next-build` שגילו עולה על 75 דקות (אף משימה אינה רצה זמן רב כל כך — ב-
2026-08-27 אחת מהן רצה במשך 70 דקות לאחר ש-GitHub הכריז שהמשימה שלה אבדה); מסיר עותקי עבודה
בני 48 שעות של runners שהיחידה שלהם **מופסקת**; מתריע כאשר ניצולת הדיסק ≥ 85%,‏ memory PSI
‏`full/avg60` ≥ 10%, וכאשר מספר המאזינים גדול מ-`MAX_ACTIVE_RUNNERS` (עם
פילוח ל-omniroute/אחרים). Exit 1 = נדרשת תשומת לב; קראו את יומן הרישום.

כלל 75 הדקות אינו מזהה בנייה ש-GitHub כבר ויתר על המשימה שלה. כאשר
`Runner.Listener` אינו מצליח לחדש את המשימה שלו, `_diag/Runner_*.log` מציג
`POST request to …/renewjob timed out after 100 seconds`, ה-API מדווח שהמשימה `completed`
(כישלון) כעשר דקות לאחר החידוש המוצלח האחרון, ו-`next-build` ממשיך לפעול
ללא משימה משויכת (2026-10-18: הבנייה של #17066 סומנה ככושלת ב-19:43, והבנייה שלה עדיין
החזיקה 40 GB חמש דקות לאחר מכן). אמתו את ה-ref בקובץ `_diag/Worker_*.log` החדש ביותר, ואז
שלחו SIGTERM רק לעץ הבנייה לפי PID —‏ `next-build`,‏ `npm run build`,‏ `build-next-isolated.mjs` וכן
ה-workers של `_work`. לעולם אל תגעו ב-`Runner.Listener`,‏ `RunnerService.js` או `Runner.Worker`: ה-
worker מדווח שהמשימה בוטלה, וה-listener חוזר למצב מקוון בעצמו.

## יחידות Runner:‏ KillMode

ברירת המחדל של ה-runner,‏ `KillMode=process`, משאירה את
`Runner.Worker → npm → next-build` פעילים כאשר יחידה מופסקת או מופעלת מחדש — בנייה יתומה
ממשיכה לצרוך RAM ו-CPU ללא משימה משויכת. לכל יחידת OmniRoute יש קובץ drop-in
(`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`)
עם `KillMode=mixed`:‏ SIGTERM נשלח תחילה ל-listener, ולאחר מכן SIGKILL לכל ה-cgroup בנקודת
`TimeoutStop`. ההגדרה נכנסת לתוקף בהפעלה מחדש הבאה של היחידה — הפעילו מחדש **runner אחד
בכל פעם, ורק כשהוא אינו פעיל**, כאשר בדיקת חוסר הפעילות וההפעלה מחדש נמצאות באותה פקודה.

## כללי הפעלה

- **בניית Turbopack אחת בכל פעם — נאכפת על ידי תווית.** כל עבודה שמפעילה Turbopack `next build` מלא מכוונת `[self-hosted, omni-build]`, ורק**`omniroute-113-5`** נושא את התווית הזו: `ci.yml` `Build`, `npm-publish.yml` `publish`, `nightly-v4-build`, `preview-artifact`, המבנה הלילי של 11y (#16853) ו- `docker-publish.yml`** amd64** (webpack בתוך BuildKit — Turbopack נכנס לפאניקה שם, הרץ 33253576569). רגל arm64 Docker נשארת על `ubuntu-24.04-arm`. `docker-publish` amd64 חולק את קבוצת `heavy-build-main` concurrency עם `ci.yml` `Build` (`cancel-in-progress: false`). מנוע Docker חייב להיות על `omniroute-113-5`. חריץ Turbopack שני לא מתאים ל-78 GB (2 × 33–37 GB פלוס שאר התיבה); משבצת שנייה בטוחה רק לבניית חבילות אינטרנט.
- **Pull-request Builds פועלים באירוח (2026-10-18).** `ci.yml` `Build` מגיע ל- `omni-build` רק עבור `push` ו- `workflow_dispatch`; כל `pull_request` (מקור משלו או fork) ו- `merge_group` Build פועלים על `ubuntu-latest` עם webpack. עם כל PR ממקור משלו מנותב למשבצת, Turbopack Build החזיק אותו 29–58 דקות, 18 Builds עמדו בתור עד 18 שעות, והדחיפה Build של קו השחרור עצמו קיבלה את המשבצת פעם אחת מתוך 40 עבודות. מתארח, אותו PR Build לוקח 8–12 דקות לצד העבודות האחרות של PR. Turbopack, ה-bunler `npm-publish` ספינות, נשארת מיומנת על קו השחרור על ידי בניית ה-a11y הלילית של ענף ברירת המחדל (04:41 UTC), על ידי כל דחיפה או שליחת Build שמגיעה למשבצת ועל ידי `npm-publish` עצמה. `tests/unit/build/heavy-build-queue.test.ts` מצמיד את שער ארבעת הסעיפים.
- **לעולם אל תגדל את חריץ Turbopack מתחת לצורך הנמדד שלו.** בתאריך 2026-10-18 בשעה 18:06 הורד מ- 56G/60G ל- 40G/44G כדי לפנות מקום ל- `omni-release`. שלב הקומפילציה ישב ב- `MemoryHigh` במשך כל הריצה שלו (זיכרון PSI `full` 30–43%), וה- `Runner.Listener`, שחולק את cgroup, לא הצליח לחדש את עבודתו. ה- 56G/60G של הבעלים של 2026-10-17 שוחזר באותו היום. מתחת לערך זה הבנייה לא נכשלת; הוא מתרסק, והעבודה אבדה.
- **ל-Release-Green יש משבצת משלה (2026-10-18).** עד אז שני האימותים של Release-Green פעלו על `omni-build`: בכל דחיפה (~10/hour, 97 מתוך 100 ריצות דחיפה בוטלו באמצע העבודה ביום אחד) ושלושה ~ 2 h סוויפים מלאים ביום (הסוויפ של 05:29 חיכה 6 שעות למשבצת) — משבצת הבנייה הבודדת של zq הוחלפה ו-subscribed ה-Sengin של משבצת PR הוחלפה. במשך שעות. `release-green` ו- `main-green` מכוונים כעת ל- `omni-release` (רק `omniroute-113-6` ) עם `OMNIROUTE_USE_TURBOPACK=0`, וריצה שהתחילה לא מתבטלת עוד על ידי דחיפה חדשה יותר (החריץ הממתין עדיין ממוטט את הסערה). `tests/unit/build/runner-capacity-routing.test.ts` מצמיד את הניתוב, את מתג webpack וששום דבר ב- `omni-release` לא בונה עם Turbopack.
- **בריכה קלה: `omni-light`.** `omniroute-113` ו- `omniroute-113-2` מריצים את הליליים שצריכים `next build` עם backend בלבד (~ 5–6 GB; webpack). `omniroute-113` היה `MemoryHigh=4G` עד 2026-10-18 — ה-promptfoo build החזיר את דרכו במשך 54 דקות שם; 8 GB מסיר את המצערת.
- **פחות מאזינים בכוונה.** ארבע יחידות OmniRoute הושבתו ב-2026-08-29 — כל מאזין נוסף הוא דייר נוסף עבור תקציב הזיכרון שלמעלה. תקרת השוער היא 8 (`MAX_ACTIVE_RUNNERS=8` ב-cron): היא סופרת כל `Runner.Listener` בקופסה, ו- OmniHeuris + OmniMind מוסיפים שניים לחמש שלנו.
- **משרות יחידה ו- Vitest נשארות מתארחות.** `ci.yml` שולח את רסיסי היחידה שלו ואת עבודת Vitest ל- `[self-hosted, omni-ci]` רק כאשר משתנה המאגר `vars.USE_VPS_TEST_RUNNER` הוא `true`, ולאחר מכן רק עבור ריצות `pull_request` באותו מאגר; מזלגות, `merge_group` ודחיפות נשארות על `ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`). המשתנה הוא `false`. ב-2026-10-28 שלושה מאזיני `omni-ci` 4 ליבות לקחו 250–270 שניות עבור `npm ci` וכל רסיס יחידה הגיע למגבלת העבודה של 30 דקות, מול ~ 634 שניות עבור רסיס מתארח, כשהקופסה בעומס 17–24. המאזינים נמחקו. אל תפעיל מחדש את המשתנה ללא מאזינים בגודל של רסיס יחידה.
- **כיסוי יחידה צריך כל רסיס בנתיב קופה אחד.** כל רסיס יחידה ממזג כיסוי V8 משלה לחלקי ועבודת `Coverage` מקפלת את 16 החלקים (`docs/architecture/QUALITY_GATES.md`, "כיסוי יחידה: מיזוג לכל רסיס"). חלקי אינו נושא ראיות טרנספורמציה, כך ש- `prepare-v8-coverage.mjs combine` מסרב לחלקים שהתמזגו תחת שורשי תשלום שונים (`partial-checkout-roots-differ`). כשהמשתנה פועל, הרסיסים של בקשת משיכה מאותו מאגר פועלים על חריצים שמתארחים בעצמם מתחת לנתיבי `_work` משלהם, ובדיקת `Coverage` של כל בקשת משיכה כזו נכשלת עם הסירוב הזה. לפני הפעלת המשתנה, שנה `ci.yml` כך שרסיסי היחידה יישארו מתארחים (המשתנה גם מזיז את עבודת Vitest ), או גרם לחלקים לשאת את עדות ההמרה `combine` צריך כדי להקרין פריסה אחת על אחרת.
- **לעולם אל תנקה `/tmp` או `_work` ביד בזמן שרץ עסוק.** סימון-ואז-מחק עם פער בין השניים הוא כיצד עבודת Build חיה איבדה את `_work` שלה ב-2026-08-27. השוער עושה את הבדיקה והפינוי בצעד אחד; לתת לזה.
- עצירת רץ באמצע העבודה מבטלת את העבודה (נצפית בשידור חי): `systemctl stop` רק כאשר למאזין שלו אין `Runner.Worker` child — ועשה זאת בפקודה אחת.
- אסור להחנות חפצי אמנות ב- `/tmp` (זה RAM). הורדה ל- `$RUNNER_TEMP` (על דיסק, לכל רץ) — ל-1.3 GB `next-build` חפץ לקח 27-32 דקות לנחות על ה-tmpfs ו-2 דקות להעלות מהדיסק.
- ה- `.15` VPS הוא הומלוגציה בלבד — אף פעם לא מריץ רצים CI.

## נתיב מתארח (אצנים המתארחים ב-GitHub)

המאגר שייך לארגון `cheaper-inference`, על** קְבוּצָה** לְתַכְנֵן:** 60 משרות מתארחות במקביל** , משותף לכל מאגר בארגון, כל בדיקת PR, כל זרימת עבודה מופעלת בדחיפה והגדרות ברירת המחדל של CodeQL. הנתונים שלהלן נמדדו על** מִקצוֹעָן** תוכנית (40 משרות מתארחות במקביל). נמדד ב-2026-10-18 במהלך קמפיין מיזוג (~ 10 merges/hour on `release/v3.8.52`):** 2,500 ריצות זרימת עבודה שנוצרו תוך 24 שעות** , 44 דחיפות לסניף תוך 6 שעות,** 106 משרות מתארחות בתור** בעוד PR חיכו שעות ו- PRs מוזגו בלעדיהם. תשעה זרימות עבודה שנורו בכל דחיפה לסניף:

| לכל דחיפה ל- `release/v*`                   | משרות מתארחות | תוצאה תחת הסערה                                                 | מאז 2026-10-18                                                         |
| ------------------------------------------- | ------------: | --------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `ci.yml` (מטריקס מלא)                       |         עד 30 | בוטלה בדחיפה הבאה, 24 מתוך 24 ביום                              | לא התחיל בדחיפות `release/**` (PR run + Release-Green)                 |
| `quality.yml`                               |            ~6 | בוטלה, 23 מתוך 23                                               | לא התחיל בדחיפות `release/**`                                          |
| `Release-Green` `--quick`                   |             0 | רץ על `omni-build`, ביטל 97 מתוך 100                            | משבצת `omni-release`, מעולם לא בוטלה, הריצה בהמתנה קורסת               |
| `Lock released branch`, `OpenSSF Scorecard` |             2 | ריצה אחת בתור לכל דחיפה                                         | ריצה אחת לכל שופט (`tests/unit/build/hosted-lane-concurrency.test.ts`) |
| `Release acceptance` (דוח צל)               |             1 | `npm ci` אחד מתארח לכל דחיפה, מעולם לא בוטל                     | מועמד — ללא שינוי עבור מסנן `paths:`                                   |
| `Publish to Docker Hub` → `Deploy to VPS`   |             2 | בוטלה בכל דחיפה; amd64 רגל מתחרה על `omni-build`                | ערוץ הפריסה של בעל — ללא שינוי                                         |
| ברירת המחדל CodeQL (`dynamic`)              |             4 | `javascript-typescript`, `actions`, `c-cpp`, `python` לכל דחיפה | ללא שינוי — הגדרות → אבטחת קוד; `c-cpp`/`python` לא סורקים כאן כלום    |

`tests/unit/build/push-storm-diet.test.ts` מצמיד את הדק הדחיפה של `main` -only של `ci.yml` ו- `quality.yml`. תופעת לוואי: Codecov כבר לא מקבל העלאה בסיסית לכל דחיפה של שחרור (השלב הוא אינפורמטיבי ו- `continue-on-error`); שער הסיקור ב-repo והערת PR אינם מושפעים.

**קיבולת גדולה יותר של מארח עצמי לא מתקן את התור המתארח.** ה-devbox (`devbox-vm-06-dev002`, 24 vCPU / 54 GB) יכול לארח רץ, אבל הפעלות של הסוכן כבר שומרות על הטעינה שלו ב-20–26, למיכל הסוכן אין דמון Docker, והנתיב הרווי הוא זה שמתארח. לקופסת `.113` היו 71 GB פנוי ועומס 5–8 באותו רגע; המגבלה שלו היא תקציב הזיכרון לכל מאזין למעלה (תקרה של 6 מאזינים), לא CPU. המנופים הנותרים הם תהליכים: קרקע מסע פרסום PRs דרך תור Mergify (`label=queue`, אצווה חולקת הפעלה אחת `merge_group` CI במקום הפעלה אחת לכל PR פלוס אחת לכל דחיפה), חתוך את שפות ברירת המחדל CodeQL, וסנן `release-acceptance.yml` לפי הקבצים שהוא קורא.

> **2026-11-19: תור המיזוג של Mergify הופסק** (החלטת הבעלים). `.mergify.yml` כבר לא מגדירה תור ומסרבת לפקודות Mergify שממזגות או משכתבות בקשת משיכה. שחרור PRs מתמזגים ביד תחת ערכת הכללים של המאגר "דרוש שערים ירוקים בשחרור הפעיל" (`Gate / CI` + `Gate / Quality`) עד שה-omni-queue ירוץ במצב חי, ובאמצעות ה-omni-queue לאחר מכן ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ). מנוף ה-Mergify למעלה כבר לא קיים.
