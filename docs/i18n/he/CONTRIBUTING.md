# Contributing to OmniRoute (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## הגדרת פיתוח

### דרישות מוקדמות

- **Node.js** `>=22.22.2 <23`, או `>=24.0.0 <27` (מומלץ: 24 LTS)
- **npm** 10 +

> **Windows עם Node 24:** השתמש במהדורת התיקון הנוכחית של 24 LTS (לפחות 24.20.0). מהדורות מוקדמות יותר יכולות לבטל לאחר בדיקות מוצלחות כאשר `--test-force-exit` סוגרת את התהליך. [תיקון Windows libuv](https://github.com/nodejs/node/pull/61999) של Node נותן מענה לקריסת זמן ריצה זו; השאר את הצהרות הבדיקה ובדיקות היציאה מהרץ מופעלים.

- **Git**

### שכפול והתקן

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

השתמש בקופה עם עץ תלות משלו להתקנה. כדי להתאים את גרסת ה-npm של CI, השתמש בפין ב- [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` מכין את קובץ ההפעלה Bun הנעול, מאמת את זמני הריצה המקוריים המותקנים, מסנכרן את `.env` ומתקין ה-Husky hooks. הכן את קובץ ההפעלה OpenCode לפני הפעלת חבילת האינטגרציה באופן מקומי.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### משתני סביבה

הפעל `npm run env:sync` כדי ליצור `.env` מהתבנית או הוסף ערכים חסרים. הוא מייצר את המכונה ID salt עבור סביבה חדשה ומשמר ערכים קיימים. השרת מספק את סודות מפתח JWT ו- API בהתחלה הראשונה.

משתני מפתח לפיתוח:

| מִשְׁתַנֶה                  | ברירת מחדל לפיתוח        | תֵאוּר                                                                                                   |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                  | יציאת שרת                                                                                              |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | בסיס URL לחזית                                                                                         |
| `JWT_SECRET`           | (נוצר בעת ההפעלה)        | סוד חתימת JWT                                                                                          |
| `INITIAL_PASSWORD`     | _(לא מוגדר)_             | סיסמת אתחול ראשון אופציונלית; השאר לא מוגדר עבור אשף ההטמעה (אסימון אתחול חד פעמי ביומנים מחוץ ללולאה) |
| `APP_LOG_LEVEL`        | `info`                   | רמת מילוליות יומן                                                                                      |

### הגדרות לוח המחוונים

לוח המחוונים מספק מתג UI עבור תכונות שניתן להגדיר גם באמצעות משתני סביבה:

| הגדרת מיקום       | לְמַתֵג             | תֵאוּר                              |
| ----------------- | ---------------- | --------------------------------- |
| הגדרות → Advanced | מצב ניפוי באגים  | אפשר יומני בקשות ניפוי באגים (UI) |
| הגדרות → כללי     | נראות של סרגל צד | קטעי סרגל צד של Show/hide         |

הגדרות אלה מאוחסנות במסד הנתונים ונמשכות בכל הפעלה מחדש, תוך עקיפת ברירות מחדל של env var כאשר מוגדרות.

### פועל באופן מקומי

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

ה-Contributor build מבצע אימות קומפילציה בלבד: הוא לא מרכיב את ההפצה העצמאית או בונה נכסי אריזה מקוריים אופציונליים. השתמש במבנה הייצור הרגיל כאשר אתה צריך לאמת את החבילה הניתן למשלוח.

### בניית פריסת פלט

| מַדרִיך     | תוֹכֶן                                                                 | במעקב |
| --------- | -------------------------------------------------------------------- | ----- |
| `src/`    | מקור יישום (TypeScript / TSX)                                        | כֵּן    |
| `.build/` | פלט ביניים — `next build` (gitignored, `distDir = .build/next`)      | לֹא    |
| `dist/`   | חבילת — הניתן למשלוח מורכבת על ידי `assembleStandalone` (gitignored) | לֹא    |

צינור הבנייה הוא מעבר יחיד:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` בנוסף מנקה תחילה את שתי הספריות וכותב את `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) כ-deploy integrity sentinel.

`npm run build:contributor` משתמש בפרופיל הבנייה האחורי בלבד. הוא דוחק זמנית קבצי UI של לוח המחוונים בזמן הבנייה, שומר על מטפלי מסלולי API ומשחזר את הקבצים המקוריים לאחר הבנייה. השתמש ב- `npm run build` עבור שינויים המשפיעים על UI לוח המחוונים או עבור אימות שחרור מלא; פרופיל התורם אינו תחליף לבניית הגרסה.

> **הערה לפריסת VPS :** ספריית התמונות המרוחקת `/usr/lib/node_modules/omniroute/app/` לא השתנתה. כישורי הפריסה מסנכרנים את התוכן של `dist/` לתוכו. רק נתיב הפלט של בנייה ב-repo זז (`app/` → `dist/`).

ברירת מחדל URLs:

- **לוּחַ מַחווָנִים** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## תהליך עבודה עם Git

> ⚠️ **לעולם אין לבצע commit ישירות אל `main`.** יש להשתמש תמיד בענפי פיתוח.
>
> **בסיס ה-PR:** יש לבחור כיעד את הענף הפעיל `release/vX.Y.Z` (ולא את `main`). ראו
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) למידע על
> המודל של גרסה לכל ענף + תג בעת ההפצה.

```bash
# יצירת ענף מקצה הגרסה הפעילה (לדוגמה: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ביצוע שינויים ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# פתיחת Pull Request עם base = release/v3.8.49
```

### מתן שמות לענפים

| קידומת      | מטרה                     |
| ----------- | ------------------------ |
| `feat/`     | תכונות חדשות             |
| `fix/`      | תיקוני באגים             |
| `refactor/` | ארגון מחדש של הקוד       |
| `docs/`     | שינויים בתיעוד           |
| `test/`     | הוספות/תיקונים של בדיקות |
| `chore/`    | כלי פיתוח, CI, תלויות    |

### הודעות Commit

יש לפעול לפי [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

תחומים (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## הפעלת מבחנים

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

הערות כיסוי:

- `npm run test:coverage` מנקה את `coverage/` לפני הפעלת `c8`. הוא מודד כיסוי מקור עבור חבילת הבדיקות של היחידה הראשית, אינו כולל `tests/**` וכולל `open-sse/**`.
- דגלי `--check-coverage` שלו אוכפים 60% statements/lines/functions/branches. זוהי הקומה המוחלטת של Hard Rule 9 ב- [`AGENTS.md`](../../../AGENTS.md), לא הסרגל שמחליט על בקשת משיכה.
- סרגל החסימה הוא מחגר הכיסוי: מדדי `coverage.*` ב- [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), נשפטים לפי ה- CI** כיסוי** לִבדוֹק. קרא את הערכים הנוכחיים מהקובץ הזה, לא ממסמך: המהדורה מחזקת אותם עם `npm run quality:ratchet -- --update`. ריצה שעוברת את רצפת ה-60% עדיין יכולה להכשל במחגר.
- במכונת פיתוח טיפוסית ייתכן שה- `npm run test:coverage` המונוליטי לא יסתיים. כל הסוויטה כותבת עשרות גיגה-בייט של כיסוי V8 גולמי, ו- `c8` מקפל את כולו בסוף הריצה. CI לא מריץ את זה ככה. כל רסיס יחידה מקפל את הכיסוי שלה, ועבודת הכיסוי משלבת את תוצאות הרסיס לדוח אחד ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), סעיפים "כיסוי יחידה: ממוזג לכל רסיס" ו"מחגר הכיסוי פועל ב- `test-coverage`").
- כדי לקרוא את התוצאה שמחליטה על בקשת משיכה, פתח אותה** כיסוי** לִבדוֹק. סיכום העבודה נושא את דוח הכיסוי ואת תוצאת המחגר, וחפץ `coverage-report` מכיל `coverage-summary.json` ו- `coverage-report.md`. העבודה פועלת רק כאשר כל רסיס יחידה רץ ועבר. בטיוטה של בקשת משיכה, בבקשת משיכה, ה- CI מסווג ללא שינויי קוד, או לאחר רסיס אדום,** כיסוי** מציג כפי שדילג, ללא סיכום או חפץ. בבקשת משיכה ללא טיוטה שמשנה קוד ונפתחה מסניף של מאגר זה, ה-**PR הערת סיקור** עבודה מפרסמת את הדוח כהערה. כאשר הסיקור לא פעל, ההערה הזו אומרת שחפץ הסיקור לא היה זמין.
- אם PR משנה קוד ייצור ב- `src/`, `open-sse/`, `electron/` או `bin/`, עליו להוסיף או לעדכן בדיקות אוטומטיות באותו PR
- `npm run coverage:report` מדפיס את הדוח המפורט של קובץ אחר קובץ מהרצת הסיקור האחרונה
- `npm run test:coverage:legacy` משמר את המדד הישן יותר לצורך השוואה היסטורית
- ראה `docs/ops/COVERAGE_PLAN.md` למפת הדרכים לשיפור הכיסוי ההדרגתי

### Pull Request Requirements

לפני פתיחת PR, השתמש ב- [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) כדי להפעיל את הלולאה הממוקדת עבור מה ששינית. חבילת היחידה המלאה (שמפוצלת ב- CI, ראה [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, רצפת PR והמחגר (#8084"הערות כיסוי" למעלה), ומבנה הייצור הם באחריות CI להריץ אותם באופן מקומי —

- הפעל את קבצי הבדיקה המכסים את השינוי שלך: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- רץ `npm run lint`
- כלול או עדכן בדיקות אוטומטיות באותו PR בכל פעם שקוד הייצור משתנה
- בקבצי `node:test`, שים כל `await` ברמה העליונה (כגון `await import(...)`) לפני `test()` / `describe()` הראשון: תחת `--test-force-exit`, בדיקות שנרשמו לאחריו לעולם לא יוכלו לפעול בשקט (#18045; נאכף על ידי `npm run check:test-tla-order`)
- כלול את קובצי הבדיקה שהשתנו או שנוספו בתיאור PR כאשר קוד הייצור השתנה
- בדוק את תוצאת SonarQube ב- PR כאשר סודות הפרויקט מוגדרים ב- CI

מצב הבדיקה הנוכחי:** 122 קבצי בדיקה של יחידות** מִכסֶה:

- ספק מתרגמים והמרת פורמטים
- הגבלת קצב, מפסק וגמישות
- מטמון סמנטי, אימפוטנציה, מעקב אחר התקדמות
- פעולות וסכימה של מסד נתונים (21 מודולי DB )
- זרימת OAuth ואימות
- אימות נקודת קצה API (Zod v4)
- כלי שרת MCP ואכיפת היקף
- מערכות זיכרון ומיומנויות

---

## סגנון קוד

- **ESLint** — יש להריץ `npm run lint` לפני ביצוע commit
- **Prettier** — העיצוב מתבצע אוטומטית באמצעות `lint-staged` בעת ביצוע commit (2 רווחים, נקודה-פסיק, מירכאות כפולות, רוחב של 100 תווים, פסיקים סופיים בסגנון es5)
- **TypeScript** — כל הקוד תחת `src/` משתמש ב-`.ts`/`.tsx`;‏ `open-sse/` משתמש ב-`.ts`/`.js`; יש לתעד באמצעות TSDoc (`@param`, `@returns`, `@throws`)
- **ללא `eval()`** — ‏ESLint אוכף את `no-eval`,‏ `no-implied-eval`,‏ `no-new-func`
- **אימות באמצעות Zod** — יש להשתמש בסכמות Zod v4 לכל אימות הקלט של ה-API
- **מתן שמות**: קבצים = camelCase/kebab-case, רכיבים = PascalCase, קבועים = UPPER_SNAKE

### טיפול בשגיאות / בלוקי catch ריקים

לעולם אין להשאיר `catch` ללא הסבר. יש לסווג אותו לאחת משתי קטגוריות (כך מיושם
הכלל הנוקשה "לעולם אין לבלוע שגיאות בשקט בזרמי SSE"):

- **מכוון (ניקוי/טלמטריה מסוג best-effort שלנו)** — כשל כאן הוא צפוי
  ואינו מזיק; יש להוסיף הערת נימוק בת שורה אחת, ללא רישום לוגים (רישום לוג בכל בקשה הוא
  הרעש שמוסכמה זו נועדה למנוע).

  ```ts
  } catch {} // סגירה של controller שכבר נסגר לאחר ניתוק הלקוח היא צפויה
  ```

- **יש לתעד בלוג (קוד חיצוני/קוד שסופק על ידי הקורא, או כאשר הבליעה משנה את זרימת הבקרה)** — יש להשאיר
  את ה-catch (לעולם אין לאפשר לו לשבש את הזרם), אך להפיק `console.debug`/`warn` עם הקשר כדי
  שניתן יהיה לגלות את הכשל.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

לדוגמאות יישומיות, ראו `open-sse/utils/stream.ts` ו-`open-sse/utils/streamHandler.ts`.

---

## מבנה הפרויקט

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## הוספת ספק חדש

### שלב 1: רישום קבועי הספק

הוסיפו אותם אל `src/shared/constants/providers.ts` — עם אימות Zod בעת טעינת המודול.

### שלב 2: הוספת מבצע (אם נדרשת לוגיקה מותאמת אישית)

צרו מבצע ב-`open-sse/executors/your-provider.ts` שמרחיב את המבצע הבסיסי.

### שלב 3: הוספת מתרגם (אם הפורמט אינו OpenAI)

צרו מתרגמי בקשה/תגובה ב-`open-sse/translator/`.

### שלב 4: הוספת תצורת OAuth (אם מבוסס OAuth)

הוסיפו אישורי OAuth ב-`src/lib/oauth/constants/oauth.ts` ושירות ב-`src/lib/oauth/services/`.

אם הספק במעלה הזרם מפיץ `client_id`/סוד OAuth ציבורי או מפתח Firebase Web API בתוך ה-CLI הציבורי שלו / חבילת הדפדפן שלו, **אל** תטמיעו אותו כליטרל מחרוזת. השתמשו ב-`resolvePublicCred()` מתוך `open-sse/utils/publicCreds.ts` והוסיפו רשומת בתים ממוסכת אל `EMBEDDED_DEFAULTS`. תהליך העבודה המחייב המלא מתועד ב-[`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

בתוך מטפלים/מבצעים, הודעות שגיאה המגיעות ללקוח חייבות לעבור דרך `buildErrorBody()` / `sanitizeErrorMessage()` מתוך `open-sse/utils/error.ts` — לעולם אל תכניסו `err.stack` או `err.message` גולמיים לגוף Response. ראו [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### שלב 5: רישום מודלים

הוסיפו הגדרות מודלים ב-`open-sse/config/providerRegistry.ts`.

### שלב 6: הוספת בדיקות

כתבו בדיקות יחידה ב-`tests/unit/` המכסות לכל הפחות:

- רישום ספק
- תרגום בקשה/תגובה
- טיפול בשגיאות

---

## תקן תוכנית בחינם תוך 10 דקות

1. פתח את הדף הרשמי של הספק. העתק את המשפט או שדה JSON המציג את השינוי.
2. מצא את השורה ב- `open-sse/config/freeModelCatalog.data.ts`. עדכן `monthlyTokens`, `freeType` או IDs לפי הצורך. עדכן את ההערה `// evidence:` עם URL, תאריך וציטוט. הגדר `FREE_CATALOG_CURATED_AT` לתאריך שבו בדקתם את המקור.
3. עבור שורה שעדיין מעניקה גישה חופשית, הפעל את העוזר עם הספק המעודכן והדגם IDs והמקור הרשמי URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   הוסף את ה- JSON למערך `evidence` ב- `config/quality/free-catalog-evidence.json`, תוך החלפת כל ערך עבור אותה שורה. מלא כל `TODO` עם קטע המקור אם תתבקש, תקציר, המגבלות והשם או הידית שלך GitHub. הסר את המפתח הישן של השורה מ- `debt` אם קיים. הסר רשומות מיושנות עבור דגם IDs שהוסרו, שונה שם או סומנו כ- `discontinued`.

4. באותו PR, עדכן את הבדיקה של הספק ב- `scripts/quality/catalog-drift/manifest.json`. עדכן את הביטוי הצפוי או הצהרת JSON, `excerpt.sha256_16` ו- `backs` לפי העניין. הוסף בדיקה אם לספק אין כזה. השתמש ב- GET ציבורי לדף או API בדומיין של הספק עצמו. אם המקור של היום סותר את הקטלוג והתיקון צריך להמתין, אל תשנה `backs` כדי להסתיר אותו. אמור זאת בגיליון ובתיאור PR. אם הבדיקה עדיין מזהה את אותו השינוי לאחר סגירת בעיה כשהיא הושלמה, הגלאי מעיר שהבדיקה עדיין רואה את קו הבסיס הישן.
5. הפעל את שני הבדיקות.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. פתח את PR והוסף `Closes #<issue>` לתיאור שלו.

[דווח על שינוי בתוכנית בחינם](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). כאשר כתיבת בעיות מופעלת, הגלאי היומי פותח בעיות `catalog-drift` שכל אחד יכול לקלוט.

---

## משוך את רשימת הבקשות

- [ ] מבחנים עוברים (`npm test`)
- [ ] מעברי מוך (`npm run lint`)
- [ ] לבנות מצליח (`npm run build`)
- [ ] סוגי TypeScript נוספו עבור פונקציות וממשקים ציבוריים חדשים
- [ ] אין סודות מקודדים או ערכי נפילה
- [ ] אישורים ציבוריים במעלה הזרם מוטמעים באמצעות `resolvePublicCred()` (ראה [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), לעולם לא כפשוטם
- [ ] תגובות שגיאה מנותבות דרך `buildErrorBody()` / `sanitizeErrorMessage()` — ללא עקבות מחסנית גולמית בגופי תגובה (ראה [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] פקודות מעטפת (`exec` / `spawn`) מעבירות ערכי זמן ריצה דרך `env`, לא באמצעות אינטרפולציה של מחרוזת
- [ ] כל הקלטים מאומתים עם סכימות Zod
- [ ] יומן שינויים** קֶטַע** נוסף תחת `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` לשינויים הפונים למשתמש (ראה [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** לֹא** ערוך את `CHANGELOG.md` ישירות; פרגמנטים מצטברים בזמן השחרור ולעולם אינם מתנגשים בין PRs
- [ ] התיעוד עודכן (אם רלוונטי)
- [ ] לא נפתחו התראות חדשות CodeQL / סריקה סודית, או כל אחת מהן נדחתה עם הצדקה טכנית תוך הפניה למסמך `docs/security/` הרלוונטי
- [ ] מסלולים שמולידים תהליכי צאצא (`/api/mcp/`, `/api/cli-tools/runtime/`) המסווגים כ- `isLocalOnlyPath()` ב- `src/server/authz/routeGuard.ts` — ראה [כלל קשה #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] אין קדימונים AI/bot `Co-authored-by` בהודעות commit (Hard Rule #16) משתפי פעולה אנושיים של — שהעבודה שלהם נמצאת בשימוש חוזר זוכים לקרדיטים סטנדרטיים `Co-authored-by: Name <email>`

---

## פרסום גרסאות

פרסום גרסאות מנוהל באמצעות תהליך העבודה `/generate-release`. כאשר נוצרת גרסה חדשה ב-GitHub, החבילה **מתפרסמת אוטומטית ב-npm** באמצעות GitHub Actions.

לפריסות ב-VPS, השתמשו ב-`npm run build:release` (ולא ב-`npm run build`) — הפקודה מבצעת
בנייה מחדש ונקייה, מרכיבה את החבילה בתוך `dist/` וכותבת את קובץ הסמן `dist/BUILD_SHA`.
לאחר מכן, השתמשו במיומנויות `/deploy-vps-*-cc`, המסנכרנות באמצעות rsync את `dist/` עם הספרייה המרוחקת `app/`.

---

## קבלת עזרה

- **אַדְרִיכָלוּת** : ראה [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API** : ראה [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **מסמכי אבטחה** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **אופס מסמכים** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **בעיות** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
