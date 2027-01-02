# Router Backends & Embedded Services — architecture contract (ADR) (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **סטָטוּס:** מקובל ·** הֶקשֵׁר:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** חוֹזֶה:** `domain/routing/routerBackends.ts` (קוד הרישום מוקלד — נוחת עם [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

ADR הזה מתאר את האופן שבו מנועים תואמי `ts` (מקורי), `bifrost`, `cliproxy`, `9router` ו-VibeProxy קשורים זה לזה, כך שתורמים מפסיקים לערבב בין שני דברים שהם שונים מבחינה ארכיטקטונית. הוא מתעד את הרישום המוקלד שהוצג על ידי עבודת הנתב-גבי-רישום כמקור האמת היחיד עבור הדגם הזה.

## ההבחנה המרכזית — שני צירים אורתוגונליים

תפקידו של מנוע מתואר באמצעות **שני צירים בלתי תלויים**, המקודדים יחד בתוך
`RouterBackendDefinition` של הרג'יסטר:

1. **מחזור חיים** (`RouterBackendLifecycle`) — _כיצד המנוע פועל_:
   - `in-process` — פועל בתוך תהליך ה-Node של OmniRoute (צינור עיבוד ה-TS המקורי).
   - `supervised` — תהליך בן מקומי ש-OmniRoute מתקין/מפעיל/עוצר/בודק את תקינותו
     באמצעות `ServiceSupervisor`, ולאחר מכן משתמש בו כחיבור לספק.
   - `external` — נקודת קצה HTTP שאליה OmniRoute מנתב, אך **אינו** מנהל
     (מוגדרת באמצעות כתובת URL בסיסית במשתנה סביבה).
   - `disabled` — רשום אך אינו ניתן לבחירה.
2. **ציר הבחירה** (קצה אחורי לניתוב הממסר) — _האם הממסר מנתב אליו_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` בתוך
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

הטעות שיש להימנע ממנה: התייחסות ל"שירות מוטמע" ול"קצה אחורי לניתוב" כאל רשימה
אחת. הם אינם כאלה. מנוע `supervised` ‏(9router/cliproxy) הוא **חיבור לספק
שבו משתמש צינור העיבוד המקורי**, ולא קצה אחורי חלופי לניתוב הממסר. `bifrost`
הוא המקרה ההפוך — קצה אחורי לניתוב הממסר, שבאופן היסטורי היה `external` בלבד.

## הרישום — מקור יחיד של אמת

חוזה `domain/routing/routerBackends.ts` (קוד נוחת עם [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) מכריז על כל מנוע פעם אחת, עם מחזור החיים שלו, היכולות, זהות השירות, יציאת ברירת המחדל, תצורת הבריאות ותמיכה בטלמטריה. צרכנים מחפשים מנועים באמצעות `getRouterBackend(id)`, `listRouterBackends()` ו- `listRouterBackendsByCapability(cap)` במקום לכסות כל קרונית צדדית.

| אחורי       | מחזור חיים   | שירות (ציר A) | ממסר אחורי (ציר B) | בְּרִיאוּת        | יציאת ברירת מחדל |
| ----------- | ------------ | ------------- | ------------------ | ------------- | ---------------- |
| `ts`        | `in-process` | —             | `ts` (יליד)        | —             | —                |
| `bifrost`   | `external`¹  | —¹            | `bifrost` / `auto` | `/health`     | —                |
| `cliproxy`  | `supervised` | `cliproxy`    | — (ספק)            | `/v1/models`  | 8317             |
| `9router`   | `supervised` | `9router`     | — (ספק)            | `/api/health` | 20130            |
| `vibeproxy` | `external`   | —             | — (מתאם ספק)       | `/v1/models`  | —                |

¹ הקידום של Bifrost לשירות משובץ `supervised` (installable/startable מ- `/api/services/bifrost/`) מתבצע ב- [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; עד שהוא מתמזג, Bifrost הוא `external` -only (ניתן להגיע אליו אך ורק דרך `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) מאפשרים למתקשרים לסנן לפי מה שמנוע יכול לעשות בפועל במקום לקידוד ענפים לפי זיהוי קשיח.

## שירותים משובצים של ציר A — (צד תהליך מפוקח)

- **רישום התהליכים המפוקחים:** `src/lib/services/bootstrap.ts` `SERVICES[]` (היום: `9router`, `cliproxy`).
- **בעל מחזור חיים:** `src/lib/services/ServiceSupervisor.ts` — `start()` מוליד את הילד, משער על `waitForHealthy()`, מקיש stdout/stderr לתוך חיץ טבעת; `stop()` SIGTERM→SIGKILL; הכל מסודר תחת מנעול.
- **איגוד המדינה** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, בתוספת `HealthState = healthy | unhealthy | unknown` אורתוגונלית .
- **למה תהליך נפרד (לא תהליך SDK)?** בידוד תהליכים הוא מה שהופך install/start/stop/health/logs לשליטה עצמאית לכל צד ומאפשר ל-loopback spawn-guard לחול. מודלים של מתאם תוך-פרוק הוא עבודה עתידית — דגל יכולת `native-hot-path` הוא המקום שבו זה יבוא לידי ביטוי.

### חוזה מסלול מחזור חיים (`/api/services/<tool>/…`)

קודי סטטוס הם**state/verb/path-specific לפי עיצוב** — זה החוזה, לא חוסר עקביות:

| שִׂיחָה                         | מַצָב                           | סטָטוּס                                |
| ---------------------------- | ----------------------------- | ------------------------------------ |
| `POST .../start`             | שירות `not_installed`         | **409** (תְנַאִי מוּקדָם)                 |
| `POST .../stop`              | כבר נעצר                      | **200** (אימפוטנטי ללא הפעלה)        |
| `GET .../status`             | OK                            | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | כישלון השרצים                 | **503** (חוֹלֵף)                       |
| `GET .../status`, `.../stop` | שגיאה שלא נתפסה               | **500**                              |
| `GET /api/services/<x>/logs` | כלי לא ידוע `<x>`             | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | חסר `X-Reveal-Confirm: yes`   | **403** (9 נתב בלבד)                 |
| **כֹּל** `/api/services/*`     | מתקשר לא loopback/private-LAN | **403 LOCAL_ONLY**                   |

כל גופי השגיאה מעוצבים על ידי `createErrorResponse()` → `{ error: { message, type }, requestId }`, כאשר `type` נגזר מהסטטוס (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) והוא המאפיין הניתן לפעולה במכונה. ההודעות עוברות חיטוי מראש (`sanitizeErrorMessage()`, Hard Rule #12).

**שומר הלופ-בק** הוא המקור הנפוץ ביותר ל- `403`: `/api/services/` הוא ב- `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) ו- `src/server/authz/policies/management.ts` דוחה כל מתקשר ללא לולאה/לא פרטי-LAN** לפני אישור** , מכיוון שמסלולים אלו מולידים תהליכים ילדים (חוקים קשיחים 15 ו-17). הגעה אליהם דרך מנהרה ציבורית היא `403` בתכנון.

## ציר B — ניתוב אחורי (צד המשלוח)

נתיב ה-proxy הממסר `/api/v1/relay/chat/completions` בוחר קצה אחורי של שיגור. `/v1/chat/completions` ו- `/v1/messages` קוראים את אותה הגדרה דרך `src/shared/services/bifrost/bifrostRouting.ts` ושומרים כמה בקשות בצינור המקורי: ראה [נקודות קצה Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **בְּחִירָה** (`resolveRelayRoutingBackend`): החלפת מקף גלובלית אחת — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. אם לא מוגדר, `auto` כאשר Bifrost מוגדר + מופעלת, אחרת `ts`.
- **הִתְנַהֲגוּת:**
  - `bifrost` (מאולץ): כשל Bifrost → hard `502`, ללא נפילה. בקשה שנשארת מקורית (מתג עריכה פועל, או ששומר הסוכן יסרב ללקוח) מוגשת על ידי הצינור המקורי.
  - `auto`: נסה Bifrost, על failure/cooldown נופל בשקט דרך native.
  - `ts` / post-fallback: הצינור המקורי `open-sse` translator/executor.
- **קירור:** צינון כישלון per-`baseUrl` ב- `bifrostCooldown.ts`.

הבחירה היא** הכל או כלום ברמת הממסר היום** — אין החלפת מנוע לפי ספק או לפי בקשה ב- `release/v3.8.43`. השער לפי בקשה מתווסף על ידי עבודת ה-sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), המאפשרת ל- `auto` לנתב רק ספקים זכאים למניפסט דרך Bifrost.

## שילוב בלוח הבקרה

לוח הבקרה של השירותים מתשאל את `GET /api/services/<tool>/status` כל 5s באמצעות
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
ומחזיר `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. אין ספק משותף של הקשר זמינות —
כל רכיב מפעיל את ה-hook עבור כל כלי בנפרד. במקרה של `!res.ok`, ה-hook מציג כעת
רק `HTTP <status>`; מיפוי השדה `error.type` להסבר מובן למשתמש הוא
שיפור UX שנמצא במעקב, ולא שינוי בחוזה.

## השלכות

- מנועים חדשים נרשמים פעם אחת ב-`ROUTER_BACKENDS`; צרכנים מקבלים אותם באמצעות שאילתות
  יכולות, ללא הסתעפויות חדשות לפי מזהה.
- התשובה לשאלה "האם זהו שירות או מנוע ניתוב?" נקבעת לפי השדה `lifecycle`, ולא
  לפי הרשימה שבה מזהה כלשהו מופיע במקרה.
- הפיקוח על Bifrost (#5817) והמעבר לנתיב הקריטי המקורי (#5670) מתבססים על
  החוזה המשותף הזה במקום לטפל בכל sidecar כמקרה מיוחד.
