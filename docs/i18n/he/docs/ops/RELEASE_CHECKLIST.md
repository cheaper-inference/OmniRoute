# Release Checklist (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> זרימת שחרור יעילה הממנפת את כישורי Claude Code לאוטומציה.
>
> **השאר את ה- queue/branch ירוק בין מהדורות:** ראה [RELEASE_GREEN.md](./RELEASE_GREEN.md) (משפחת `/green-prs` + `npm run check:release-green` + `/babysit` + ללילה). מפעיל את זה מעת לעת — ובמיוחד** לִפנֵי** רשימת הבדיקה הזו — הופכת את השחרור PR להתחיל ירוק.

## בקצרה

```bash
# 1. עדכון גרסה + יצירת CHANGELOG (יכולת)
/version-bump-cc patch    # או minor/major

# 2. הרצת שער האיכות באופן מקומי
npm run check              # lint + בדיקות
npm run test:coverage      # שער כיסוי מלא (60/60/60/60)

# 3. בנייה ובדיקת עשן
npm run build
npm run test:e2e           # אופציונלי אך מומלץ

# 4. יצירת הפצה (יכולת)
/generate-release-cc

# 5. פריסה (יכולת)
/deploy-vps-both-cc        # או akamai-cc / local-cc

# 6. תיעוד ראיות להפצה (יכולת)
/capture-release-evidences-cc
```

## npm Trusted Publishing (ברירת מחדל מאז v3.8.51) — מבוים לפי בקשה, ישירות כ-fallback

`npm-publish.yml` מפרסם דרך** npm Trusted Publishing (OIDC)** כברירת מחדל: עבודת `stage-npm` (מתארח ב-github) מחליפה את ה-id-token של GitHub עבור אישור npm קצר מועד עבור אותה הפעלה — אין אסימון npm ארוך טווח בסודות המאגר, ללא הנחיה 2FA, מקור מצורף. זה הסנקציות לעקוף npm עכשיו כשאסימונים שמדלגים על 2FA יוצאים לפנסיה; הוא משחזר את הזרימה האוטומטית המלאה שהיה לפרויקט עד v3.8.48 תוך שמירה על ערבות WS1.3 (אסימון דלף לא יכול לפרסם לבד — אין אסימון).

**הגדרה חד פעמית (בעלים):** חבילת npmjs.com → `omniroute` → הגדרות → _Trusted Publisher_ → GitHub: בעל `diegosouzapw`, repo `OmniRoute`, זרימת עבודה `npm-publish.yml` (סביבה: אין). עד שזה קיים, השלב האוטומטי נכשל עם `ENEEDAUTH`: שליחה מחדש עם `publish_mode=staged` (למטה) או `direct`.

**חובה לפני כל תג:** שלחו `npm-publish.yml` עם `dry_run=true` על ה-commit הסופי. הוא בונה, אורז, מאתחל ומתקין את ה-tarball כמו שהפרסום עושה, מבלי לפרסם; סיכום הריצה מתעד את ה- SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **יָרוֹק** פירושו של `publish` וכל רגל `validate-npm-install` הצליחה ומשרות ההוצאה לאור דילגו.
- **אָדוֹם** פירושו ללא תג: תקן את ענף השחרור ותעשה חזרות על הראש החדש.
- חזרו שוב כאשר קובץ שנשלח השתנה מאז החזרה, או כאשר הוא בן יותר מ-24 שעות: `npm install` פותר טווחי תלות ביום שבו הוא פועל.
- התג עובר על commit של `main`. הפעל `git fetch origin main`. אם `git diff --name-only <rehearsed commit> origin/main` מפרט קובץ שנשלח, חזרו גם על `main` (`--ref main`).

### פרסום מבוים (על פי בקשה — `publish_mode=staged`)

זרימת העבודה של npm-publish כבר לא מפרסמת ישירות: היא מאתחלת את ה-tarball (`check:pack-boot`) ואז מריץ `npm stage publish` — שהבתים המדויקים חונים ברישום,** לא ניתן להתקנה** עד שהבעלים יאשר. שער ה-2FA האנושי עבר ל- AFTER את ההוכחה, לא לפניה.

**זרימת בעלים לאחר שזרימת העבודה הופכת לירוקה:**

1. `npm stage list omniroute` — מצא את מזהה השלב (מודפס גם בסיכום זרימת העבודה).
2. אמת את הבתים המבויים (מומלץ): `npm stage download <id>`, ואז התקן את ה-tarball שהורדת בקידומת זמני ואתחל אותו (`npm run check:pack-boot` הופך את אותה חבילה לאוטומטית → install → boot verdict in CI).
3. `npm stage approve <id>` — ה-2FA מבקש IS לפרסם. `npm stage reject <id>` משליך.
4. רשת לאחר פרסום: המאמת לאחר פרסום (WS1.4 של תוכנית v3.8.49) מתקין את הגרסה שפורסמה מהרישום הציבורי במיכל נקי ומפעיל אותה.

**חזרה לשעת חירום:** `workflow_dispatch` עם `publish_mode=direct` משחזר את ה- `npm publish` המיידי מדור קודם (השתמש רק אם הבימוי עצמו לא מתנהג בצורה לא נכונה; רשום מדוע).

**הקשחה חד פעמית (בעלים, npmjs.com):** להגדיר את ה-Trusted Publisher עבור `omniroute` במצב של שלב בלבד כך שאסימון שדלף לאורך זמן לא יכול `npm publish` ישירות מכל מקום שבו — CI יכול רק לשלב; רק מהדורות 2FA של הבעלים.

**ספר משחק עם חפצים שבורים (ללא שינוי):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` כרפלקס ברירת המחדל (דקות, הפיך); `npm unpublish` רק בתוך חלון 72h/no-dependents ולעולם לא בתור המהלך הראשון. Docker: לעולם אל תכתוב מחדש תג גרסה — rollback מפנה מחדש `latest` לתקציר הטוב האחרון.

**Docker Hub `latest` (נדרש בכל פרסום SemVer יציב):** זרימת העבודה `docker-publish` חייבת לתייג** שְׁנֵיהֶם** `X.Y.Z` וכאשר `should-promote-latest.sh` מסכים זהו SemVer היציב הגבוה ביותר, `:latest` עם ה** אותו עיכול** . לאחר העבודה: Hub `latest` digest שווה ל- SemVer digest החדש ו- `last_updated` עבר. אל תשאיר `:latest` על מבנה ישן יותר בזמן שהערות שחרור מדברות על תיקונים שקיימים רק ב-git. חיבור התחלה מהירה השתמש `:latest`; GitOps צריך להמשיך להצמיד `X.Y.Z`. ראה [ערוצי שחרור Docker](../guides/DOCKER_GUIDE.md#release-channels) ו- #10317.

**מאגר ארגוני Docker Hub (`cheaperinference/omniroute`):** Docker Hub לא יכול להעביר מאגר בין מרחבי שמות, אז `diegosouzapw/omniroute` שומר על היסטוריית המשיכה שלו וכל מהדורה, ועבודת `mirror-org-dockerhub` של `docker-publish` מעתיקה כל גרסה שפורסמה (ו- `:latest` כאשר היא מקודמת) מ- `ghcr.io/cheaper-inference/omniroute` למאגר הארגון. זה צריך את סודות `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; בלעדיהם העבודה נשארת ירוקה עם אזהרת "Docker Hub org mirror disped" והרישום האחרים מתפרסמים כרגיל. כדי לפרסם שם גרסה שפורסמה מאוחר יותר, הפעל** פעולות → שיקוף תמונת Docker ל- Docker Hub org → הפעל את זרימת העבודה** עם `version=X.Y.Z` (ו- `promote_latest` לגרסה היציבה הגבוהה ביותר): הוא מעתיק את התמונות הקיימות, ללא בנייה מחדש. הסקירה הכללית של Docker Hub של המאגר הזה מוגדרת באופן ידני: ה- API שעורכים אותו דוחים את אסימוני הגישה של הארגון. הדבק את התוכן של `deploy/dockerhub/README.md`, אותו קובץ שזרימת העבודה של הפרסום שולחת ל- `diegosouzapw/omniroute`.

אותו זרימת עבודה גם מעתיקה כל מהדורה לחבילת GHCR הוותיקה `ghcr.io/diegosouzapw/omniroute` עד 2027-06-30, כך שהתקנות שעדיין מוצמדות אליה ממשיכות להתעדכן; האינדקס שלו נושא תיאור "הועבר ל- `ghcr.io/cheaper-inference/omniroute`". הוא צריך את סוד `GHCR_LEGACY_TOKEN` (אסימון גישה אישי קלאסי של `diegosouzapw` עם `write:packages`); בלעדיו, העבודה מדלגת עם אזהרת "Legacy GHCR mirror disped".

### תמונת מועמד לשחרור קפוא

`docker-publish` מדלג על דחיפות לענף שחרור ברגע שהוא מפסיק להיות ענף ברירת המחדל. לפני התיוג, הפעל באופן ידני** תמונת מועמד Docker** עם `ref` מוגדר לסניף השחרור הקפוא או ל-commit SHA המלא. זרימת העבודה בונה את התמונה, בודקת את התחברות ומפתחות הסיסמה, וכברירת מחדל שומרת את התמונה כפריט של הפעלה של 3 ימים מבלי לפרסם אותה.

### תמונת DigitalOcean Marketplace

ברגע שזרימת העבודה מגיעה לענף ברירת המחדל, [זרימת העבודה של תמונת DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) יכולה לעקוב אחר הצלחה** פרסם ב- Docker Hub** לרוץ לתג יציב. משתנה המאגר `DO_MARKETPLACE_AUTO` כברירת מחדל לשליחה ידנית רק כאשר אינו מוגדר או `off`. השתמש `build` עבור תמונת המצב ובדיקת עשן HTTPS או `submit` כדי לשלוח גם את תמונת המצב שנבדקה לבדיקה. מריץ אוטומטית גירסאות דילוג עם תמונת מצב קיימת.

שלח ידנית עם גרסת המהדורה לבנייה מחדש. ברירת המחדל `submit=false` בונה ומבחני עשן; גם `submit=true` מגיש. שני הטריגרים דורשים תקצירים תואמים עבור תג השחרור ו- `cheaperinference/omniroute:latest`. עיין [בערכת התמונות](../../deploy/digitalocean/README.md) לקבלת אישורים ואימות רישום.

## מסלול מהיר לתיקון חם (התווית `hotfix`)

PR שמסומן בתווית `hotfix` מדלג על מטריצת ה-CI הכבדה (E2E ב-9 פלחים, מחגר כיסוי,
quality-gate, quality-extended) ומשאיר את שערי הבדיקה המהירים ובעלי האות החזק: בנייה,
פלחי בדיקות יחידה, אינטגרציה, vitest, lint/typecheck, סנכרון תיעוד, `check:pack-artifact`
ובדיקת האתחול הבסיסית של חבילת ה-tarball (`check:pack-boot`). היעד: ירוק בתוך ≤15 דקות במקום כ-33 דקות.

**מדיניות כניסה — כל ארבעת התנאים נדרשים (מבוסס על מסלולי החירום של Chromium/VS Code/Node):**

1. **חומרה**: סביבת הייצור שבורה — ארטיפקט שפורסם קורס בעת האתחול /
   תיקון אבטחה / כל משתמשי הגרסה מושפעים. "חשוב" אינו "שבור".
2. **סמכות**: רק בעלי המאגר רשאים להחיל את התווית `hotfix`. התווית היא
   האישור — לעולם אין להחיל אותה בשירות עצמי על PR של קמפיין.
3. **ראיות**: גוף ה-PR מקשר להרצה הכבדה הקודמת שהייתה ירוקה במלואה (חבילת הבדיקות
   שהמשימות שעליהן מדלגים היו מאמתות מחדש), וכן לבדיקה של התיקון עצמו שנכשלה לפניו ועברה אחריו.
4. **היקף**: cherry-pick בלבד — התיקון המזערי, ללא ארגון קוד מחדש וללא שינויים נלווים.

תחום הכיסוי/המחגר שעליו דולג מאומת מחדש בהרצה המלאה הבאה בענף
הגרסה (ירוק רציף לגרסה) — המסלול מדלג על ההמתנה, לעולם לא על האימות.
שינויים בבדיקות בלבד (כל הקבצים תחת `tests/`, ואף אחד מהם אינו תחת `tests/e2e/`) מדלגים על מטריצת ה-E2E
אוטומטית, ללא תווית כלשהי.

## רשימת תיוג מפורטת

### טרום שחרור

- [ ] כל PRs הממוקדים לגרסה זו ממוזגים ל- `release/vX.Y.0`
- [ ] כל פריטי Linear/issue הפתוחים עבור גרסה זו נסגרים או נדחפים לאבן הדרך הבאה
- [ ] CI ירוק על סניף `release/vX.Y.0`
- [ ] אין סמני `TODO(release)` בקוד: `grep -r "TODO(release)" src/ open-sse/`
- [ ] תמונת בסיס Docker `runtime-os` מעודכנת (כרגע `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### גרסה ויומן שינויים

- [ ] הפעלת `/version-bump-cc <patch|minor|major>` (מיומנות Claude Code )
  - בליטות `package.json`, `electron/package.json`
  - מחדש `CHANGELOG.md` מ-git commits מאז התג האחרון
  - מעדכן את תגי README.md
- [ ] סקור באופן ידני CHANGELOG.md ונקה הודעות commit במידת הצורך
- [ ] ודא שקטע הסמר האחרון ב- `CHANGELOG.md` שווה לגרסת `package.json`
- [ ] שמור `## [Unreleased]` כקטע יומן השינויים הראשון לעבודה הקרובה
- [ ] עדכון `docs/openapi.yaml` → `info.version` חייב להיות שווה לגרסת `package.json`

### איכות קוד

- [ ] שגיאות `npm run lint` — 0 (האזהרות קיימות מראש)
- [ ] `npm run typecheck:core` — נקי
- [ ] `npm run typecheck:noimplicit:core` — נקי (מחמיר)
- [ ] `npm run check:cycles:ratchet` — בתוך תקרת `metrics.cycles` הקפואה ( `check:cycles` חשוף יוצא 1 בכל מחזור, #15281)
- [ ] `npm run check:any-budget:t11` — במסגרת התקציב
- [ ] `npm run check:route-validation:t06` — נקי
- [ ] רצפת זמן ריצה נתמכת ב-`npm run check:node-runtime` — (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; מיושר עם `package.json` `engines`)

### בּוֹחֵן

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 מרוצה (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (אם שינויים גע ב- DB / מטפלים)
- [ ] `npm run test:combo:matrix` — pass (מטריצת אסטרטגיית משולבת: מוכיחה את כל 22 החלטות הבחירה של אסטרטגיות ניתוב ציבוריות בצורה דטרמיניסטית; הפעלה בעת נגיעה בניתוב משולב, רזולוציית אסטרטגיה או לוגיקה ניתובת)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (עשן מגודר אמיתי במעלה הזרם; מקור תמונת מצב DB לקריאה בלבד מ- VPS `root@192.168.0.15`; פוגע בספקים אמיתיים, עולה זיכויים; אף פעם לא פועל ב- CI; מדלג בצורה נקייה ללא השער)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS עשן חי: 7 תרחישים HTTP מול שרת `.15` החי דרך ESM Node רגיל; דורש `ssh root@192.168.0.15`; creates/deletes רק שילובים `__live_test__*` ; פוגע בספקים אמיתיים; אף פעם לא פועל ב- CI)
- [ ] `npm run test:e2e` — pass (UI שינויים)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A שינויים)
- [ ] `npm run test:ecosystem` — pass

### הוקס (אומת האסקי)

האסקי הוקס חיים ב- `.husky/` ופועלים אוטומטית בפעולות Git.

- **התחייבות מראש:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **דחיפה מראש:** שערים דטרמיניסטיים מהירים — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (הופעל 2026-06-13). מוציא בכוונה `test:unit` (איטי; מכוסה בעבודת CI `test-unit` ).
  - הפעל `npm run test:unit` ידנית לפני דחיפת ענפי שחרור.

אם הוק נכשל: תקן את הבעיה הבסיסית, אל תעקוף עם `--no-verify`.

### התחייבויות קונבנציונליות

כל ההתחייבויות הקשורות לשחרור חייבות להיות בפורמט `type(scope): subject`.

**סוגים חוקיים:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**היקפים תקפים:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain` `authz`

שוברים שינויים: הוסף תחתונה `BREAKING CHANGE:` או `!` אחרי ה-scope (למשל `feat(api)!: drop /v0`).

### תיעוד

- [ ] אישורי `npm run check:docs-sync` (הפעלה אוטומטית על ידי התחייבות מראש)
- [ ] `npm run check:docs-all` עובר. `check:deprecated-versions` המייעצת שלו מסמן גרסאות המיוחסות במפורש ל- OmniRoute (3.6.x ומעלה) ומתעלם מתאריכים.
- [ ] `npm run check:env-doc-sync` exits 0 — code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env חוזה שלם
- [ ] `npm run check:doc-links` יוצא מ-0 — ללא הפניות פנימיות שבורות לאחר ארגון מחדש
- [ ] `docs/architecture/ARCHITECTURE.md` נבדק עבור storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` נבדק עבור env var וסחיפה תפעולית
- [ ] אם `.env.example` השתנה: `docs/reference/ENVIRONMENT.md` עודכן
- [ ] אם לתכונה חדשה יש UI: `docs/guides/USER_GUIDE.md` מזכיר אותה
- [ ] אם לתכונה חדשה יש API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` עודכן
- [ ] אם תכונה חדשה היא מודול: `docs/<MODULE>.md` ייעודי קיים
- [ ] אם שובר שינוי: `docs/guides/TROUBLESHOOTING.md` יש הערת הגירה

### i18n

- [ ] `npm run i18n:check` יוצא ממצב תרגום — 0 (`.i18n-state.json`) בסנכרון עם מסמכי מקור (ללא מקורות נסחפים במצב קפדני; ייעוץ במצב אזהרה מקובל עבור טאצ'-אפים של מסמכים ברגע האחרון, אך צריך להיות 0 לפני התיוג)
- [ ] `npm run i18n:check-ui-coverage` יוצא מ-0 — בכל אזור UI בקומה של 80% או מעל הכיסוי
- [ ] `npm run i18n:sync-ui:dry` מדווח על 0 מפתחות חסרים בכל 66 אזורי היעד (כל אזור מלבד מקור `en` )
- [ ] אם מסמכי המקור באנגלית השתנו, הפעל `npm run i18n:run` (דורש `OMNIROUTE_TRANSLATION_API_KEY` ב- `.env`) לפני התיוג
- [ ] ניתן לדחות את תרומות התרגום למהדורה הבאה אם היא משנית (רצועה ב- CHANGELOG)

### העברת מסדי נתונים

- [ ] אם `src/lib/db/migrations/` יש קבצים חדשים:
  - [ ] כל הגירה היא אימפוטנטית (`CREATE TABLE IF NOT EXISTS` וכו')
  - [ ] הגירות עטופות בעסקאות
  - [ ] ממוספר נכון (ללא פערים ברצף)
- [ ] בדיקה בהתקנה חדשה: מחק `~/.omniroute/omniroute.db` והפעל `npm run dev`
- [ ] בדיקה על התקנה קיימת: גיבוי DB, הפעל הגירה, אימות סכימה
- [ ] קבצי WAL (`-wal`, `-shm`) מטופלים בצורה נכונה אם ההעברה משכתבת טבלאות

### קטלוג ספקים (מאומת בזוד)

- [ ] סכימת `src/shared/constants/providers.ts` Zod תקפה בזמן הטעינה
  - [ ] לכל הספקים יש שדות חובה (`id`, `label`, `kind`, וכו')
  - [ ] `freeNote` סיפק לספקים חדשים בחינם
  - [ ] לספקי OAuth יש `oauthConfig` רשומים ב- `src/lib/oauth/constants/oauth.ts`
- [ ] אם ספק חדש נוסף: מבצע מקביל ב- `open-sse/executors/`
- [ ] אם לא בפורמט OpenAI: מתרגם ב- `open-sse/translator/`
- [ ] דגמים רשומים ב- `open-sse/config/providerRegistry.ts`
- [ ] בדיקות יחידות בסיווג ספק כיסוי `tests/unit/` וניתוב

### שולחן עבודה (Electron)

אם `electron/` השתנה:

- [ ] `npm run electron:smoke:packaged` עובר
- [ ] מבנים שנבדקו עבור לפחות אחד מ- `:win`, `:mac`, `:linux`
- [ ] אישורי חתימת קוד לא פג תוקף (אם חתימה)
- [ ] גרסת `electron/package.json` תואמת לשורש `package.json`
- [ ] מצביע ערוץ עדכון אוטומטי עודכן אם משחררים ל- `stable`

### בניית פריסה

המאגר משתמש בשלוש ספריות פלט נפרדות — אף פעם לא מערבבים ביניהן:

| מַדרִיך     | מַטָרָה                                                        | במעקב?        |
| --------- | ----------------------------------------------------------- | ------------- |
| `src/`    | מקור יישום (TypeScript / TSX)                               | כֵּן            |
| `.build/` | בניית תוצרי ביניים — `next build` (`distDir`)               | לא (בגייגנור) |
| `dist/`   | חבילת npm — הניתן למשלוח מורכבת על ידי `assembleStandalone` | לא (בגייגנור) |

> **הערת המפעיל:** ספריית התמונות המרוחקת VPS נשארת `/usr/lib/node_modules/omniroute/app/`. רק את** ב-repo** פלט build הועבר (`app/` → `dist/`). לפרוס מיומנויות rsync תוכן `dist/` לתוך `app/` dir — המרוחק ללא צורך בשינויי נתיב VPS.

**זרימה יחידה:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

האם NOT להריץ `npm run build` ואחריו `npm run build:cli` נפרד לפריסת — השתמש `npm run build:release` שעושה בנייה מחדש + sentinel בפקודה אחת.

### אימות חפץ

- [ ] `npm run build:release` `git rev-parse --short HEAD` `dist/BUILD_SHA` ==
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` או שאריות מקומיות אחרות
- [ ] `dist/server.js` קיים לאחר בנייה
- [ ] עשן אופציונלי מקומי ארוז בזמן ריצה: `npm run dev:candidate -- validate` לאחר `npm run dev:candidate -- build` מאתחל את ה-tarball הארוז על `DATA_DIR` מבודד ובודק `/api/health` + `/v1/models` (ראה [תרומה דרך הזהב](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### תיוג ושחרור

- [ ] לפני מיזוג השחרור PR: כל רגל של** אימות התקנת Docker** הצליח על ראשו. סגירת PR מבטלת את הריצות שעדיין יש לה בתור או בתהליך
- [ ] לפני התגית: חזרת `npm-publish.yml` (`dry_run=true`) ירוקה ל-commit to tag ( [פרטים](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] בראש השחרור של PR, עבודות `Lint`, `Build` ו- `Unit Tests` הסתיימו כ- `success`. `Gate / CI` עובר גם כאשר דילגו עליהם
- [ ] לאחר המיזוג, הפעל `git fetch origin main` והשווה את הקבצים: `git diff --name-only <release PR head> origin/main`. אין פלט אומר `main` יש את אותם קבצים כמו ה- PR. לפני התג, המתן לכל עבודה של הרצה של `main`, כי חלק רצים רק שם, כגון `Ecosystem E2E` ו- `Electron Package Smoke`. יוצאי הדופן הם `Unit Tests`, שכבר עברו על PR, והעבודות שצריכות אותם: `Coverage`, `SonarQube`, `Gate / CI` ו- `CI Dashboard`. קרא אותם כשהריצה מסתיימת. עבודה אדומה עוצרת את התג עד שמישהו קורא אותו. כל פלט אומר לחכות לכל הריצה. כך או כך, החזרת npm והתקנות Docker למעלה נשארות נדרשות
- [ ] הפעל `/generate-release-cc` (מיומנות Claude Code ):
  - יוצר תג `vX.Y.Z`
  - דוחף תג וענף
  - פותח GitHub Release עם גוף השינויים
  - מצרף מתקיני Electron (אם בנויים)

סטטיסטיקת השחרור מגיעה מה- `CHANGELOG.md` של התג, אז בדוק את הסכומים שלו לפני התיוג. לגוף שנוסח לפני הפיוס האחרון יכולים להיות ספירות אחרות. עבד את שני הקבצים יחד** לאחר תיוג** , והפסק אם העיבוד נכשל. ספר החשבונות המלא יכול לחרוג ממגבלת הגוף של GitHub של 125,000 תווים, כך שהוא נכנס לקובץ המצורף והגוף שומר על הטיוטה שנאספה עם הנתונים הסטטיסטיים המתויגים.

- [ ] או ידנית:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

הטיעון השלישי הוא טיוטת Markdown שנאספה: שדרוג הערות, דגשים וקרדיטים. בלעדיו, לגוף יש רק את הנתונים הסטטיסטיים המתויגים ומצביע לקובץ המצורף.

השתמש בספריית פלט חדשה. הטיוטה חייבת לכלול קטע `Release by the numbers` אחד עם שתי שורות התורמים. אם תווית `Entries by type` הסמוכה שלו קיימת, יש לעקוב אחריה את הטבלה שלה. המעבד מחליף את הטבלאות שנוצרו בגרסה המתויגת ושומר על הדגשים שמסביב; הוא אף פעם לא קורא את יומן השינויים של עץ העבודה או מחשב מחדש את סכומי התורמים. בדוק את הגוף והנכס המעובדים לפני פרסום או עדכון של מהדורת GitHub. אל תפרסם את הטיוטה המוקדמת יותר.

### לִפְרוֹס

פריס מיומנויות השתמש בזרימת rsync קלה — no `npm pack`, no `npm i -g`:

- [ ] השתמש במיומנות פריסה התואמת את היעד:
  - `/deploy-vps-local-cc` — local VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — שניהם
- [ ] לפני הפריסה, אשר `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build חייב לפעול במקום שבו `node_modules` אמיתי (תשלום ראשי או `npm ci`'d worktree — NOT עץ עבודה עם קישור סימול)
- [ ] מופע של בדיקת עשן:
  - פתח `/dashboard/health` → לבדוק את גירסת מחרוזת תואמת שחרור
  - הפעל בקשת `/v1/chat/completions` נגד ספק מוכר
  - ודא `/api/monitoring/health` מחזיר מפסקים של `CLOSED`
  - אשר את תגובת MCP transports (`/mcp` HTTP, `/mcp-sse` SSE)

### לאחר השחרור

- [ ] לפני פתיחת ה- PR שמחזיר `main` לענף השחרור הבא, הפעל את כלל הקטלוג ש- PR יעמוד בפניו. הפעל אותו על הענף של PR עצמו (בסניף השחרור הוא מדפיס `SKIP`), כאשר `BASE_SHA` מוגדר לקצה ענף השחרור: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, ואז שוב עם `--catalog=cli`. פתח את ה- PR מוכן לבדיקה, לא כטיוטה
- [ ] הפעלת `/capture-release-evidences-cc` (מיומנות Claude Code )
  - לוכד WebP screenshots/recordings של תכונות חדשות
  - מצרף להערות שחרור/פוסט בבלוג
- [ ] עדכון GitHub Discussions / Discord עם הודעת שחרור
- [ ] אבן דרך פתוחה לגרסה הבאה
- [ ] אם קריטי: הצמד דיון או פוסט ב- `news.json` עבור באנר בתוך האפליקציה

### שער שיגור פומבי של מכ"ם

הודעת הרדאר בוצעה בכוונה עם `active: false`. ההפעלה היא שינוי נפרד לאחר שהוכחה כל פריט למטה:

- [ ] כל ה-Radar PRs המוערמים מתמזגים וה- CI עם קצה השחרור ירוק
- [ ] פרוס ואשר שמסכי רדאר גלויים כברירת מחדל וסנכרון העדכונים נשאר פעיל עד להצטרפות
- [ ] עשן `GET /planos`, `/termos`, `/privacidade` ו- `/reembolso` על מארח הרדאר הנקרא
- [ ] מפעיל תקליטים identity/contact/address וביקורת משפטית באישור הבעלים בשירות הפרטי
- [ ] תרגיל Stripe Checkout וה-webhook החתום במצב בדיקה בלבד
- [ ] הפעל מסירה אחת מוצפנת של עסקאות דואר אלקטרוני עם ה- sender/domain המאושר
- [ ] הוכח שחזור גיבוי והרצת מחקר אחת מפוקחת ומוגבלת בתקציב
- [ ] אשר את מדיניות הסקירה BRL/PIX לפני קבלת ראיות לתרומה
- [ ] אפשר Checkout ציבורי רק לאחר השערים הקודמים, ולאחר מכן הפעל את ה- `news.json` ID החדש
- [ ] ודא שבאנר הבית משתמש בעותק מקומי ו- ID חדש מופיע שוב לאחר סגירת ID ישן יותר

## בדיקות עשן לשירותים מוטמעים (v3.8.4+)

לפני הפצת גרסה כלשהי הכוללת שינויים בשירותים המוטמעים, יש לוודא:

### אתחול עם מסד נתונים חדש (מאתר התנגשויות במיגרציות — נוסף לאחר התיקון החם של v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — יש להמתין 10 שניות לאתחול
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` מחזיר `"9router"` (לא 404 ולא 500). מאשר שהמיגרציה `071_services.sql` הוחלה ושנוספה שורה ראשונית.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` מחזיר 3 שורות.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` מחזיר 2 שורות (מאמת שהמיגרציה `070_webhooks_kind_metadata.sql` הוחלה).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` עובר בהצלחה — מגן מפני התנגשויות עתידיות.

### 9Router

- [ ] `POST /api/services/9router/install` מחזיר 200 עם `installedVersion` בתוך פחות מ-2 דקות
- [ ] `POST /api/services/9router/start` מחזיר 200 ו-`state: "running"` בתוך פחות מ-30 שניות
- [ ] `GET /api/services/9router/status` מדווח על `health: "healthy"`
- [ ] `POST /v1/chat/completions` עם `"model": "9router/auto/..."` מחזיר 200 (ניתוב מקצה לקצה דרך 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` מציג את ממשק המשתמש המקורי של 9Router בתוך ה-proxy (ללא iframe ישיר אל `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` מחזיר `{ keyRotated: true }` והשירות מופעל מחדש באופן תקין
- [ ] `POST /api/services/9router/stop` מחזיר 200 ו-`state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` מחזיר זרם SSE עם אירוע `snapshot` המכיל שורות אחרונות
- [ ] התקנה בסביבה שבה `npm` אינו נמצא ב-PATH מחזירה 500 עם הודעת שגיאה ידידותית (ללא stack trace)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` מחזיר 200 בתוך פחות מ-2 דקות
- [ ] `POST /api/services/cliproxy/start` מחזיר 200 ו-`state: "running"` בתוך פחות מ-30 שניות
- [ ] `GET /api/services/cliproxy/status` מדווח על `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` מחזיר 200 ו-`state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` מחזיר זרם SSE

### בדיקות רגרסיה של אבטחה

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` מחזיר `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` מחזיר `403 LOCAL_ONLY`
- [ ] תגובות שגיאה מ-`/api/services/*` אינן מכילות `err.stack` או נתיבי קבצים מוחלטים

## v3.8.0 בדיקות +

לפני משלוח כל מהדורת v3.8.x, אמת את הפריטים הנוספים הבאים:

- [ ] מגפי `omniroute --tray` ב- macOS (systray2 מותקן ב- `~/.omniroute/runtime/`)
- [ ] מגפי `omniroute --tray` ב- Linux (דורש DISPLAY; שגיאה חיננית אם לא הוגדרה)
- [ ] מגפי `omniroute --tray` על Windows (PowerShell NotifyIcon, ללא קבצים בינאריים נוספים)
- [ ] `omniroute config tray enable` יוצר כניסה אוטומטית; השבתה מסיר אותו
- [ ] `npm install -g omniroute@<this-version>` פועל לאחר ההתקנה ללא יציאה קטלנית
- [ ] נתיב העדכון שומר על הגדרות אופציונליות: `omniroute update --apply` והעדכון האוטומטי מפעילים `npm install -g … --include=optional` כך `optionalDependencies` (better-sqlite3, keytar ו-llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) ישרדו עדכון. ה-ultra `modelPath` SLM tier זקוק גם לדגם tinybert, שהוורד אוטומטית ל- `${DATA_DIR}/models/llmlingua` בשימוש ראשון. Postinstall (`scripts/build/colocateOptionals.mjs`) לאחר מכן מאתר את הסגירה האופציונלית SLM לתוך `dist/node_modules` כך שהעובד פותר מופע SINGLE `@huggingface/transformers` ^4.3.2 — המעקב העצמאי מאגד רק שנאים, לא את האופציונליים המיובאים באופן דינמי, כך שבלעדיו העובד יטען llmlingua-2 כנגד שכבת השנאים של ה-sil-ent של השורש ויפתח את ה- SLM.
- [ ] `omniroute status` עובד ללא `.env` (נתיב אסימון CLI, loopback בלבד)
- [ ] `curl http://localhost:20128/api/shutdown` מחזירה 401 (מסלול מוגן תמיד)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` מחזירה 401 (לופ-בק גארד)
- [ ] זמן ריצה SQLite נפתר ל- `bundled` בהפעלה הראשונה (בינארי מאגד תקף לפלטפורמה)
- [ ] זמן הריצה SQLite חוזר ל- `runtime` כאשר `node_modules/better-sqlite3` נמחק
- [ ] מסנן MCP חכם דוחס פלט `playwright-mcp browser_snapshot` אמיתי (הפחתה של 50%≥)
- [ ] כל 10 קבצי `skills/omniroute*/SKILL.md` ניתנים לשליפה ציבורית באמצעות URL GitHub
- [ ] אשף ההטמעה מציג את שלב הסיור בשכבת "איך זה עובד" בהגדרה חדשה
- [ ] ווידג'ט כיסוי שכבת לוח המחוונים הביתי מציג ספירות configured/active

---

## 3.9.0 חתך LTS (בחזרות ב-3.8.58)

אחרי v3.8.59 הגרסה הבאה היא 3.9.0, והקצה שלה הופך לשני ענפים ארוכים: `stable/v3` (קו v3 LTS, npm `latest`) ו- `develop` (v4, חבוט ל-4.0.0, npm `nightly`). דגם branch/channel, יציאה קדימה והתוויות נמצאים ב- [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; התוכנית נמצאת ב- [ROADMAP](../../ROADMAP.md) (שלב 3). החתך פועל פעם אחת; 3.8.58 מתאמן עליו מקצה לקצה על מזלג, ו-3.8.59 נסגר עם [רשימת ה-GO/NO-GO](./LTS_GO_NO_GO.md).

### ריצה יבשה (לקריאה בלבד, בטוח בכל עת)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

הפעל את ה-dry-run של החתך האמיתי בזמן שהקפאת השחרור של 3.9.0 עדיין פתוחה — הענפים נוצרים לאחר התג ולפני ששלב 12c מרים את ההקפאה.

### 3.8.58 חזרה (מזלג בלבד)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

ה-Develop Bump commit נבנה עם git plumbing (לא נוגעים בעץ עובד) ונוגע באותם חמישה קבצים כמו commit של מחזור פתוח: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` ו- `docs/openapi.yaml`. קטע `[4.0.0]` CHANGELOG ומראות ה-i18n שלו נפתחים ב- `develop` לאחר מכן, לפני PR הראשון שלו. הסקריפט אף פעם לא משתנה npm dist-tags — חזרו על אלה על חבילת שריטה.

### חפץ תצוגה מקדימה PR (בנה פעם אחת, קדם את אותם בתים)

`.github/workflows/preview-artifact.yml` בונה טרבול ייצור אחד מראש PR ומאמת את המבנה המדויק (#8084 slice (א)). אותו מאגר PRs בלבד; שום דבר לא מתפרסם.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

הריצה עושה `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, אורזת את ה-tarball, מריצה `npm run check:pack-boot` (סודות מזויפים, ארעיית נתונים dir), אורזת מחדש ונכשלת אלא אם הדיג'סט זהה, ואז מתעדת `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, build arch, ABI policy, zq policy `scripts/release/artifact-identity.mjs` — מעיד על הטרבול בעבודה נפרדת. קידום תצוגה מקדימה פירושו התקנת הטרבול הזה: לעולם אל תבנה מחדש ממקור.

### החתך (3.9.0, אחרי GO)

1. GO נרשם ב- [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` מדפיס `RESULT: READY`.
3. צור את הענפים ב- `origin` ביד עם הפקודות ה-dry-run מדפיס — הסקריפט מסרב לדחוף ל- `origin`. כדי לעשות שימוש חוזר ב-Develop commit שנבדק, הפעל תחילה את חזרת `--execute` על קצה 3.9.0 כנגד המזלג שלך; זה מדפיס גם SHAs, וניתן לדחוף את אותם commits:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. הגן על `stable/v3` ו- `develop` (תור המיזוג של ערכות + ) לפני שה- PR הראשון נוחת.
5. זרימות העבודה הרדומות מופעלות לפי קיום ענף: `forward-port.yml` (דחיפה ל- `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) ו- `nightly-v4-build.yml` (בונה `develop`). לפני ההפעלה, הגדר את סוד מאגר `secrets.FORWARD_PORT_TOKEN` (כך CI רץ על PRs-forward-port); פרסום לילי נשאר כבוי עד שהבעלים מגדיר את משתנה המאגר `vars.NIGHTLY_PUBLISH` ל- `true` ו-npm Trusted Publishing מקבל `nightly-v4-build.yml`. רזולוציית הערוץ היא `scripts/release/dist-tag.mjs`, אותו רזולובר `npm-publish.yml` משתמש בו.
6. אמת את הערוצים: `npm view omniroute dist-tags --json` מציג את `latest` = 3.9.0 וללא `next` / `nightly` עד לפרסום v4.
7. החזרה, אם צריך: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` ו- `npm dist-tag add omniroute@3.8.59 latest`.

---

## חזרה לגרסה קודמת

אם קיימת בעיה קריטית בגרסה:

1. `gh release edit vX.Y.Z --prerelease` (מסמן אותה כגרסה שאינה העדכנית ביותר)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (רק אם משתמשים טרם אימצו אותה)
3. לחלופין: תיקון חם בענף `release/vX.Y.0` ← גרסת תיקון `vX.Y.(Z+1)`
4. יש להודיע מיד ב-GitHub Discussions וב-Discord

## כללים מחייבים

- לעולם אין לבצע commit ישירות אל `main`
- לעולם אין להשתמש ב-`git push --force` עבור `main` או ענפי `release/*`
- לעולם אין לדלג על ה-hooks של Husky‏ (`--no-verify`)
- לעולם אין לבצע commit של סודות, פרטי גישה או קובצי `.env`
- הכיסוי חייב להישאר ≥60/60/60/60 (פקודות/שורות/פונקציות/הסתעפויות)
- בעת שינוי קוד ייצור ב-`src/`,‏ `open-sse/`,‏ `electron/` או `bin/`, יש תמיד להוסיף בדיקות או לעדכן אותן

## בדיקת סנכרון אוטומטית

יש להריץ מקומית את בדיקת הסנכרון של התיעוד לפני פתיחת PR:

```bash
npm run check:docs-sync
```

גם CI מריץ בדיקה זו ב-`.github/workflows/ci.yml` (משימת lint).
