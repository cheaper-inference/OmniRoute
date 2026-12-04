# Plugin Marketplace (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **מקור האמת:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`, `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`), `src/app/api/plugins/` ו- `src/app/(dashboard)/dashboard/plugins/`

OmniRoute שולחת מערכת פלאגין בסגנון וורדפרס. תוספים הם ספריות עצמאיות — שכל אחת מהן עם מניפסט `plugin.json` וקובץ כניסה — שמתחברים לצינור הבקשות (`onRequest` / `onResponse` / `onError`) ולאירועי מחזור חיים (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`).

ה** Plugin Marketplace** היא שכבת הגילוי על גבי אותה מערכת. הוא חושף קטלוג ניתן לעיון של תוספים הניתנים להתקנה. כברירת מחדל, הקטלוג הוא רישום זרעים קטן מובנה; מפעיל יכול להפנות אותו לרישום מרוחק מותאם אישית URL, ובמקרה זה האחזור מוקשה על ידי שומר SSRF פותר DNS (ראה [אבטחה](#security) ).

כל מסלול תוסף הוא** loopback בלבד** (Tier 1 — `LOCAL_ONLY`): תוספים טוענים ומפעילים קוד בתהליכי צאצא, כך שלא ניתן להגיע למסלולים ממקור שאינו לולאה חוזר ללא קשר לאות. ראה [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md).

## איך זה מתאים Together

```
Dashboard (/dashboard/plugins)
  ├─ "Installed" tab  → GET /api/plugins            (listPlugins)
  │                     POST /api/plugins/scan      (pluginManager.scan)
  │                     POST /api/plugins/{name}/activate|deactivate
  │                     DELETE /api/plugins/{name}   (uninstall)
  └─ "Marketplace" tab → GET /api/plugins/marketplace
                          → listMarketplacePlugins()
                            ├─ no custom URL → built-in SEED_REGISTRY
                            └─ custom URL → isSafeMarketplaceUrl() SSRF guard
                                          → safeOutboundFetch(guard:"public-only")
```

- **שכבת הרישום** — `src/lib/plugins/marketplace.ts`: רשימות / מחפשות בקטלוג, נופלת בחזרה ל-Seed Registry בכל כשל.
- **שכבת מחזור חיים** — `src/lib/plugins/manager.ts` (`pluginManager` singleton): התקן, שדרג, הפעל, השבת, הסר התקנה, סריקה, טעינת אתחול.
- **שכבה גלויה** — `src/lib/plugins/manifest.ts`: ברירת המחדל של סכימת Zod + עבור `plugin.json`.
- **סוֹרֵק** — `src/lib/plugins/scanner.ts`: מגלה תוספים בדיסק תחת ספריית הפלאגינים.
- **מטעין** — `src/lib/plugins/loader.ts`: מולידה כל תוסף בתהליך ילד נפרד Node.js ומתווכים מבצעים שיחות על IPC. הילד אינו ארגז חול (ראה "בידוד ביצוע פלאגין" להלן).

## קטלוג השוק

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) מחזירה רשימה של
אובייקטי `MarketplaceEntry`:

| שדה           | סוג      | הערות                                     |
| ------------- | -------- | ----------------------------------------- |
| `name`        | string   | שם התוסף בתבנית kebab-case                |
| `version`     | string   | semver                                    |
| `description` | string   | תיאור קצר                                 |
| `author`      | string   | מחבר / ארגון                              |
| `license`     | string   | מזהה רישיון בסגנון SPDX                   |
| `downloadUrl` | string   | כתובת URL להורדת המקור (עשויה להיות ריקה) |
| `repository`  | string?  | כתובת URL אופציונלית של המאגר             |
| `tags`        | string[] | תגיות לחיפוש/סינון                        |
| `downloads`   | number   | מספר הורדות                               |
| `rating`      | number   | 0–5                                       |
| `verified`    | boolean  | האם הרשומה מסומנת כמאומתת                 |
| `lastUpdated` | string   | מחרוזת תאריך דמוית ISO                    |

כאשר לא מוגדרת כתובת URL של מאגר מותאם אישית, הקטלוג הוא `SEED_REGISTRY`
המובנה (כיום `request-logger`, `rate-limiter`, `cost-tracker` ו-
`theme-manager`). מאגר האתחול זמין תמיד — אם מאגר מרוחק מוגדר אינו נגיש,
מחזיר סטטוס שאינו `200`, או מחזיר גוף שאינו מזוהה, `listMarketplacePlugins()`
רושמת אזהרה וחוזרת לרשימת האתחול.

> הערה: **קטלוג** השוק (עיון/חיפוש) מחובר מקצה לקצה, אך **התקנה** בלחיצה אחת
> מתוך הקטלוג עדיין אינה ממומשת — הכפתור "התקנה" בלוח הבקרה עבור רשומה בשוק
> מציג כרגע הודעת "בקרוב". כיום ההתקנה מתבצעת באמצעות תהליך ההתקנה מנתיב מקומי
> (`POST /api/plugins`) וגילוי בדיסק (`POST /api/plugins/scan`).

## REST API

כל נקודות הקצה דורשות אישור ניהול (`requireManagementAuth`)** ו** הם `/api/plugins` — `/api/plugins/` רשומים ב- `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`).

| נקודת קצה                          | שִׁיטָה | תֵאוּר                                           |
| ---------------------------------- | ------- | ------------------------------------------------ |
| `/api/plugins`                     | GET     | רשימת תוספים מותקנים (מסנן `?status=` אופציונלי) |
| `/api/plugins`                     | POST    | התקן תוסף מספריית מקורות הפלאגין                 |
| `/api/plugins/scan`                | POST    | סרוק את ספריית התוספים ורשום תוספים חדשים        |
| `/api/plugins/marketplace`         | GET     | רשימת ערכי קטלוג השוק                            |
| `/api/plugins/marketplace/install` | POST    | התקן תוסף של Marketplace לפי שם (גרסת + )        |
| `/api/plugins/[name]`              | GET     | קבל פרטי תוסף מותקן                              |
| `/api/plugins/[name]`              | DELETE  | הסר התקנה של תוסף                                |
| `/api/plugins/[name]/activate`     | POST    | הפעל (טען ווים + register)                       |
| `/api/plugins/[name]/deactivate`   | POST    | השבתה (אש `onDeactivate`, בטל רישום ווים)        |
| `/api/plugins/[name]/config`       | GET     | קבל את סכימת התצורה של התוסף +                   |
| `/api/plugins/[name]/config`       | PUT     | עדכון תצורת הפלאגין (אומת כנגד סכימה)            |

מסנן `GET /api/plugins` `status` מקבל אחד מ- `installed` / `active` / `inactive` / `error`. ערך לא חוקי מחזיר `400`.

### רשימת תוספים מותקנים

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### התקן מנתיב מקומי

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

ה- `path` חייב להיות an** מוּחלָט** נתיב לספרייה** בתוך ספריית מקורות הפלאגין** : `plugin-sources` ליד שורש הפלאגין, אז `~/.omniroute/plugin-sources/` כברירת מחדל, או `<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` כאשר המשתנה הזה מוגדר (`getPluginSourcesDir()` in `src/lib/plugins/installSource.ts`). תחילה העתק או שיבט את הפלאגין לשם. ההתקנה נדחתה עם `400` כאשר הנתיב מכיל `..` או byte null, נמצא מחוץ לאותה ספרייה, נפתר מחוצה לה באמצעות סימן-קישור, מכיל סימן-קישור שהיעד שלו נמצא מחוצה לו, או כאשר הספרייה אינה קיימת. ספריית המקור חייבת להכיל `plugin.json` חוקי (או להיות הורה של אחד). על הצלחה התגובה היא `201` עם שורת הפלאגין המותקנת.

בניגוד למסלולי הפלאגין האחרים, זה דורש את אישורי הניהול (הפעלת לוח מחוונים או מפתח API בהיקף ניהול) גם כאשר הכניסה מושבתת (`requireLogin=false`): התקנת קוד היא אף פעם לא פעולה אנונימית. אותו דבר חל על `POST /api/plugins/marketplace/install` (body `{ "name": "<plugin>" }`).

### עיין בשוק

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### התקנה חתומה (הצטרפות)

מאחורי דגל התכונה `PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` (כבוי כברירת מחדל), `POST /api/plugins/marketplace/install` מותקן רק מה-** אינדקס חתום רשמי** . כשהדגל כבוי, שום דבר למטה לא חל והחוזה המקורי (כולל רישום מותאם אישית URL) ללא שינוי.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

ה- `version` נדרש במצב זה. שלבים, הכל ב- `src/lib/plugins/`:

1. תביא את האינדקס ואת החתימה המנותקת שלו (`marketplace.ts`, דרך `safeOutboundFetch` עם ה- `public-only` guard, פסקי זמן ומכסי גודל).
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) בודק את החתימה של Ed25519 מעל ה-** בתים מדויקים** קיבלו, עם כל מפתח מהימן כרגע, ורק אז מנתח אותם עם סכימת Zod סגורה: HTTPS download URL, SHA-256 חובה לכל חבילה, שם ייחודי גרסת + וחלון `issuedAt` / `expiresAt` שחייב להכיל את השעה הנוכחית.
3. חפש את ה- `name` + `version` המדויק באינדקס המאומת.
4. הורד את החבילה ו- `verifyMarketplaceArchive()` משווה את SHA-256 שלו עם התקציר של האינדקס החתום.
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) פורק את אותם בתים לתוך ספריית סטaging פרטית. היא כותבת קבצים וספריות רגילות בלבד, ומסרבת לקישורים, נתיבים מוחלטים או `..`, נטויים אחוריים, בתים NUL, נתיבים כפולים, יותר מ-2000 ערכים ויותר מ-50 MiB לא מארזים. הארכיון חייב להכיל `plugin.json` אחד בדיוק, בשורש או בספרייה אחת למטה, שה- `name` וה- `version` שלו שוות לערך החתום.
6. רק אז נקרא `pluginManager.install()`, עם הספרייה שחולצה. זה כולל את נתיב השדרוג של תוסף שכבר מותקן.

כשל בשלב אימות מעלה `MarketplaceIntegrityError` לפני שמגיעים למנהל, אז תוסף מותקן והגרסה הרשומה שלו נשארים כשהיו. שגיאה שהועלתה על ידי `pluginManager.install()` עוקבת אחר ההתנהגות הקיימת של המנהל ויכולה להשאיר את התוסף רשום. התגובה לכישלון אימות היא הודעה קבועה (כשל אימות `400`, גרסה + `404` לא ידוע, גרסת `502` או חבילה בלתי ניתנת להשגה, `503` לא מוגדר) עם השלב הכושל ב- `error.reason`; מארחים במעלה הזרם, שבילים ועקבות מחסנית לעולם אינם מוחזרים.** כשל במצב החתום לעולם לא מאפשר התקנה לא חתומה** : מצב זה אינו קורא את הגדרת `pluginMarketplaceUrl` כלל.

#### מה שהבעלים מספק לפני הפעלת הדגל

עוגן האמון הוא `OFFICIAL_MARKETPLACE_TRUST` `src/lib/plugins/marketplaceIntegrity.ts`. זה שולח** רֵיק** :

- `keys`: המפתח הרשמי של Ed25519 הציבורי, base64 SPKI-DER או PEM. עבור סיבוב, הוסף את המפתח החדש ותן לישן `notAfter` עבור חלון החפיפה; מדלגים על מפתחות שפרשו ופגומים. רק מפתחות ציבוריים שייכים למאגר.
- `indexUrl` ו- `signatureUrl`: HTTPS URLs של המדד JSON ושל החתימה המנותקת שלו (base64 Ed25519 על בתים המדויקים של האינדקס).

בעוד שכל אחד מאלה ריק, הפעלת הדגל גורמת לכל התקנה להיכשל עם `503` ("לא מוגדר"): לא ניתן להשתמש בדגל כדי לעקוף שום דבר.

#### רישום מותאמים אישית (שלב עתידי)

אימות חתום מכסה את המדד הרשמי בלבד. רישום מותאם אישית שנחתם עם מפתח שנבחר על ידי המפעיל הוא שלב נפרד מאוחר יותר: הוא יוסיף `MarketplaceTrustSource` שני (index URL, signature URL, keys) שנבחר על ידי שדה מפורש של בקשת ההתקנה. נקודת ההרחבה מתועדת ב- `marketplaceIntegrity.ts`; זה לא מיושם, והגדרת `pluginMarketplaceUrl` לעולם אינה מטופלת כמקור אמון.

### עדכן את תצורת הפלאגין

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` מאמת את הגוף מול `configSchema` של התוסף (מוצהר במניפסט) עם `validatePluginConfig()` מ- `src/lib/plugins/manifest.ts`: כל מפתח חייב להיות מוצהר בסכימה, הערכים חייבים להתאים לסוג המוצהר, שדות `number` מכבדים `min`/`max` ושדות `select` חייבים להתאים ל- `enum` המוצהר. כל הפרה מחזירה `400` ושום דבר לא מאוחסן. לפלאגין שמצהיר שאין `configSchema` אין מפתחות ניתנים להגדרה, ולכן הבקשה נדחתה עם `400` ("תוסף לא מצהיר על מפתחות ניתנים להגדרה").

## הגדרות

### ספריית התוספים

התוספים נמצאים תחת ספריית הנתונים של OmniRoute:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (או כל קובץ אחר שאליו manifest.main מצביע)
```

הפונקציה `getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) פותרת את מיקום הספרייה
בשלושה שלבים:

1. **`OMNIROUTE_PLUGINS_DIR`**, כאשר הוא מוגדר — נעשה בו שימוש כפי שהוא, ללא תלות בערך של `HOME`. זהו
   המנגנון המפורש עבור Docker/K8s, שבהם עץ התוספים ממופה באמצעות bind mount לנתיב
   שבדרך כלל אינו קשור כלל לספריית הבית של הקונטיינר (#11827).
2. `<home>/.omniroute/plugins`, כאשר `<home>` מגיע ממשתני הסביבה `HOME` / `USERPROFILE`.
3. `/tmp/.omniroute/plugins`, כאשר התהליך אינו מייצא ספריית בית כלל.

הספרייה שנפתרה נרשמת פעם אחת ביומן בעת האתחול בתור `scanner.dir_resolved`, תוך ציון
הקלט שנבחר (`OMNIROUTE_PLUGINS_DIR`, `home` או `no-home-fallback`) — כך ש-image
שמגיע בשקט לשלב 3 מציין זאת, במקום לדווח רק על רשימת תוספים ריקה.
`POST /api/plugins/scan` מגלה כל תת-ספרייה שם שמכילה
`plugin.json` חוקי ורושם אותה; אותה ספרייה היא גם השורש שאליו
`pluginManager.install()` מעתיק תוספים, כך שדריסה מעבירה יחד את מנגנוני הגילוי
וההתקנה.

> **`OMNIROUTE_PLUGINS_DIR` אינו `OMNIROUTE_PLUGIN_PATH`.** האחרון נקרא רק על ידי
> טוען תוספי הפקודות של ה-CLI (`bin/cli/plugins.mjs`) כדי למצוא חבילות npm מסוג `omniroute-cmd-*`
> שמוסיפות פקודות משנה ל-`omniroute` — אין לו כל השפעה על סורק זמן הריצה
> המתואר כאן. ראו [PLUGINS.md](./PLUGINS.md) למידע על צד זה.

### כתובת URL מותאמת אישית של רישום זירת התוספים

מקור הקטלוג של זירת התוספים נקרא מההגדרה `pluginMarketplaceUrl`
(`src/lib/plugins/marketplace.ts` קורא את `settings.pluginMarketplaceUrl`). כאשר
היא מוגדרת לכתובת URL מסוג `http(s)`, הפונקציה `listMarketplacePlugins()` מושכת את הכתובת ומקבלת
מערך JSON של רשומות ברמה העליונה או אובייקט עם מערך `plugins`;
רשומות ללא `name` מסוג מחרוזת מסוננות החוצה. כאשר ההגדרה אינה מוגדרת (או כאשר השליפה
נכשלת בבדיקת ה-SSRF / מחזירה תגובה לא תקינה), נעשה שימוש ברישום הבסיס
המובנה.

הלשונית "זירת התוספים" בלוח הבקרה מציגה שדה עבור כתובת URL זו (שנקראת בחזרה דרך
`GET /api/settings`).

> הערת מימוש: פעולת "שמירה" בלוח הבקרה שולחת את
> `pluginMarketplaceUrl` אל `PATCH /api/settings`. נכון למועד הכתיבה,
> מפתח זה אינו מוצהר ב-`updateSettingsSchema`
> (`src/shared/validation/settingsSchemas.ts`), לכן יש לוודא שהשמירה המתמשכת פועלת בגרסה שלכם
> לפני שמסתמכים עליה — נתיב ה**קריאה** (`getSettings()` ←
> `listMarketplacePlugins()`) מכבד את המפתח לאחר שהוא קיים במאגר
> ההגדרות.

## בִּטָחוֹן

### מסלול tier — loopback בלבד

תוספים מבצעים קוד בתהליכי צאצא שנוצרו, כך שמשטח `/api/plugins` כולו מסווג `LOCAL_ONLY` (Tier 1). אכיפת לולאה חוזרת פועלת ללא תנאי** לִפנֵי** כל בדיקת אישור, כך שאסימון ניהול שדלף מגיע לקופסה מעל מנהרה עדיין לא יכול להתקין, להפעיל או להסיר את ההתקנה של תוסף. ראה [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) וכללים קשיחים #15 / #17.

### Marketplace Registry SSRF guard

רישום מותאם אישית URL הוא תצורה הניתנת להשפעה של תוקף, אז לפני שליפתו `listMarketplacePlugins()` מריץ אותו דרך שתי שכבות:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - דוחה כל דבר שאינו `http:` / `https:`.
   - דוחה מארחי private/loopback/link-local/ULA מילולית (IPv4** ו** IPv6, כולל IPv4-mapped) באמצעות `isPrivateHost` הקנוני (`src/shared/network/outboundUrlGuard.ts`).
   - פותר** שְׁנֵיהֶם** `A` ו- `AAAA` מקליטים ודוחים אם** כֹּל** הכתובת שנפתרה היא פרטית — סוגרת את שם המארח הציבורי → private-IP עוקף.
   - **נכשל סגור** : כשל ברזולוציית DNS דוחה את ה- URL.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`** (`src/shared/network/safeOutboundFetch.ts`): מחיל מחדש את ה- URL guard הציבורי בלבד בזמן אחזור ו** חוסם הפניות מחדש** (ללא → פרטי `30x` pivot).

URL שנכשל בכל אחת מהשכבות אינו מבטל את הבקשה — השוק נופל בשקט בחזרה ל-Seed Registry המובנה ומתעד אזהרה.

> הגארד הזה הוקשח ב- PR #3774 במיוחד כדי לפתור את A + AAAA ולהשתמש ב- `isPrivateHost` הקנוני במקום צ'ק IPv4-only.

### בידוד ביצוע תוסף

> **תוספים אינם נמצאים בארגז חול כברירת מחדל.** הילד הוא תהליך Node.js רגיל הפועל כמשתמש OmniRoute, ללא הקשר VM וללא דגלי הרשאות Node.js, כך שקוד הפלאגין יכול לקרוא ולכתוב כל קובץ שהמשתמש יכול, להריץ תוכניות ולהגיע לרשת. `requires.permissions` רק מחליט אילו משתני סביבה הילד מקבל; ההרשאות האחרות אינן נאכפות. דגל ה-opt-in `PLUGIN_PERMISSION_MODEL_ENABLED` feature (כבוי כברירת מחדל) מריץ כל תוסף תחת מודל ההרשאות Node.js שנבנה מההרשאות הללו, מלבד `network`, ש- Node.js לא יכול להגביל (ראה [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system) ). התקן רק תוספים שאתה סומך עליהם. גבול התהליך למטה מכיל קריסות ותלות; זה לא גבול בטחוני.

- **בידוד תהליך** — `loadPlugin()` (`src/lib/plugins/loader.ts`) מולידה כל תוסף בתהליך ילד נפרד Node.js ומתקשר באמצעות IPC. לשיחות Hook יש פסק זמן עם הסלמה `SIGTERM` → `SIGKILL`.
- **רשימת ההיתרים של Env** — הילד מקבל רק קבוצה מורשית של משתני סביבה; הסט הרחב יותר מוענק רק כאשר המניפסט מבקש את הרשאת `env`.
- **התקן בלימת מקור** — `POST /api/plugins` קורא רק מספריית המקורות של הפלאגין (ראה "התקנה מנתיב מקומי"): הנתיב עובר כקנוניזציה ב- `realpath`, חייב להישאר רק בתוך הספרייה הזו, ועץ מקור הנושא קישור סימבולי שנמלט ממנו נדחה לפני שמשהו יועתק.
- **בלימת נתיב** — install/upgrade/uninstall טוענים שספריית הפלאגין וה- `manifest.main` פותרים** בְּתוֹך** שורש הפלאגין המנוהל לפני כל העתקה או מחיקה רקורסיבית (שומר מפני נתיבי DB משובשים ומעבר `../` ב- `manifest.main`). הפעלה פותרת סימלינקים דרך `realpath` ומסרבת לטעון נקודת כניסה שנמלטת מספריית הפלאגין.
- **סיכת שלמות אופציונלית** — מניפסט עשוי להכריז על שדה `integrity` (`sha256-<base64>`, SRI format). כאשר קיים, הטוען מאמת את ה-hash של קובץ הכניסה בזמן הטעינה ומסרב להפעיל במקרה של אי התאמה. זה הסכמה לזיהוי חבלה,** לֹא** גבול אבטחה: זה לא מגביל את מה שתוסף טעון יכול לעשות.
- **אין אישורי לקוח ב-hooks** — ההקשר המועבר ל- `onRequest`, `onResponse` ו- `onError` הוסרו את הכותרות `authorization`, `x-api-key`, `proxy-authorization` ו- `cookie`, ורשומת מפתח API אינה נושאת ערך מפתח (`redactPluginContext()` ב- `src/lib/plugins/hooks.ts`).

## מניפסט (`plugin.json`)

מאומת על ידי `PluginManifestSchema` (`src/lib/plugins/manifest.ts`):

| שָׂדֶה             | סוּג           | הערות                                                    |
| ------------------ | -------------- | -------------------------------------------------------- |
| `name`             | חוּט           | דָרוּשׁ; מארז קבב (`^[a-z0-9-]+$`), 1-100 תווים          |
| `version`          | חוּט           | דָרוּשׁ; סמבר (`MAJOR.MINOR.PATCH`)                      |
| `description`      | חוּט?          | ≤ 500 תווים                                              |
| `author`           | חוּט?          | ≤ 200 תווים                                              |
| `license`          | חוּט?          | ברירת המחדל היא `MIT`                                    |
| `main`             | חוּט?          | קובץ כניסה; ברירת המחדל היא `index.js`                   |
| `source`           | enum?          | `local` \| `marketplace` (ברירת המחדל היא `local`)       |
| `tags`             | חוּט[]?        | חפש תגיות                                                |
| `requires`         | לְהִתְנַגֵד?   | `{ omniroute?, permissions[] }`                          |
| `hooks`            | לְהִתְנַגֵד?   | בוליאנים שמצהירים אילו ווים התוסף מיישם                  |
| `skills`           | לְהִתְנַגֵד[]? | הגדרות מיומנות אופציונליות                               |
| `enabledByDefault` | בוליאני?       | הפעלה אוטומטית בהתקנה                                    |
| `configSchema`     | לְהִתְנַגֵד?   | מפה של שדות תצורה (`string`/`number`/`boolean`/`select`) |
| `integrity`        | חוּט?          | סיכת קובץ כניסה אופציונלית `sha256-<base64>`             |

ההרשאות נלקחות מה-enum `network` / `file-read` / `file-write` / `env` / `exec`. רק `env` יש אפקט זמן ריצה (רשימת אישורים של משתני סביבה מעט יותר גדולה עבור הילד); האחרות הן הצהרות ואינן נאכפות.

## זרימת מחזור החיים

```
התקנה (POST /api/plugins, נתיב)
  → סריקה/אימות של המניפסט → העתקה לאזור ההיערכות → וידוא שהקובץ הראשי נמצא בתוך התיקייה
  → שינוי שם אטומי אל ~/.omniroute/plugins/<name> → הוספת רשומה למסד הנתונים
  → הפעלת onInstall → אם enabledByDefault: הפעלה

הפעלה (POST /api/plugins/{name}/activate)
  → בדיקת הכלה באמצעות realpath → loadPlugin() (יצירת תהליך בן)
  → רישום ה-hooks המוצהרים → status = "active" → הפעלת onActivate

השבתה (POST /api/plugins/{name}/deactivate)
  → הפעלת onDeactivate (לפני ביטול הרישום) → ביטול רישום ה-hooks
  → סיום תהליך הבן → status = "inactive"

הסרת התקנה (DELETE /api/plugins/{name})
  → השבתה אם פעיל → הפעלת onUninstall
  → מחיקה רקורסיבית של תיקיית התוסף לאחר בדיקת הכלה → מחיקת הרשומה ממסד הנתונים
```

הרצה מחדש של `install` על תיקייה שגרסת המניפסט שלה **חדשה יותר באופן מוחלט**
מהגרסה המותקנת מבצעת שדרוג אוטומטי (התקנה מחדש ונקייה; התצורה מתאפסת
לערכי ברירת המחדל). גרסה זהה או ישנה יותר נדחית.

## מסד הנתונים

הטבלה `plugins` (מיגרציה `076_create_plugins.sql`):

| עמודה           | סוג     | הערות                                               |
| --------------- | ------- | --------------------------------------------------- |
| `id`            | TEXT PK | UUID                                                |
| `name`          | TEXT    | ייחודי                                              |
| `version`       | TEXT    | semver; ברירת מחדל `1.0.0`                          |
| `description`   | TEXT    | אופציונלי                                           |
| `author`        | TEXT    | אופציונלי                                           |
| `license`       | TEXT    | ברירת מחדל `MIT`                                    |
| `main`          | TEXT    | קובץ כניסה; ברירת מחדל `index.js`                   |
| `source`        | TEXT    | ברירת מחדל `local`                                  |
| `tags`          | TEXT    | מערך JSON; ברירת מחדל `[]`                          |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error`    |
| `enabled`       | INT     | 0/1; ברירת מחדל 0                                   |
| `manifest`      | TEXT    | מניפסט JSON מלא                                     |
| `config`        | TEXT    | JSON; ברירת מחדל `{}`                               |
| `config_schema` | TEXT    | JSON; ברירת מחדל `{}`                               |
| `hooks`         | TEXT    | מערך JSON של שמות ה-hooks המוצהרים; ברירת מחדל `[]` |
| `permissions`   | TEXT    | מערך JSON; ברירת מחדל `[]`                          |
| `plugin_dir`    | TEXT    | תיקיית התקנה מוחלטת                                 |
| `error_message` | TEXT    | מוגדר כאשר `status = "error"`                       |
| `installed_at`  | TEXT    | `datetime('now')`                                   |
| `updated_at`    | TEXT    | `datetime('now')`                                   |
| `activated_at`  | TEXT    | מוגדר בעת ההפעלה                                    |

מדדים וניתוח נתונים של תוספים מנוהלים בטבלאות נוספות
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`).

## לוּחַ מַחווָנִים

דף לוח המחוונים ב- `/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) מספק שתי כרטיסיות:

- **מוּתקָן** — מציגה רשימה של תוספים מותקנים עם הווים המוצהרים שלהם, בורר activate/deactivate, כפתור הסרה ופעולת "סרוק תוספים" (`POST /api/plugins/scan`).
- **שוק** — מציג את הקטלוג מ- `GET /api/plugins/marketplace` עם שדה להגדרת הרישום המותאם אישית URL.

העמוד תמיד מציג אזהרה שתוספים פועלים עם הרשאות המלאות של תהליך OmniRoute.

דף תצורה לכל תוסף חי ב- `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`).

## ראו גם

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  מדוע `/api/plugins` נגיש רק דרך loopback (רמה 1)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — תשתית המיומנויות הקשורה
  (`src/lib/skills/`); תוספים יכולים להצהיר על מיומנויות במניפסט שלהם
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — אינטגרציות יוצאות
  מונחות-אירועים
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  תבנית `buildErrorBody()` שבה משתמש כל נתיב של תוסף עבור תגובות שגיאה
