# Skills Framework (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **מקור האמת:** `src/lib/skills/` `src/app/api/skills/`

OmniRoute חושפת מסגרת מיומנויות הניתנת להרחבה המאפשרת למודלים (ואופרטורים) של שפה לחבר יכולות לשימוש חוזר — מקריאה של מערכת קבצים ובקשות HTTP ועד לביצוע קוד בארגז חול ומיומנויות שוק שנאספו.

מיומנות היא יחידת עבודה מנוסחת ומוגדרת בסכימה. OmniRoute יכול להחדיר מיומנויות כהגדרות כלי לבקשות יוצאות, ליירט קריאות כלים החוזרות מהמודל, להפעיל את המטפל התואם, ובבקשות שאינן זורמות עם לולאת הכלי בבעלות השרת מופעלת, להחזיר את התוצאה למודל כדי שהשיחה תוכל להמשיך (ראה [זרימה ולולאת הכלים בבעלות השרת](#streaming-and-the-server-owned-tool-loop) ). המודל אף פעם לא רואה את היישום — רק את ממשק הכלי.

---

## כישורי סוכן מול כישורי אומני

OmniRoute יש שתי מערכות מיומנות נפרדות אך משלימות:

| מֵמַד        | **Omni Skills** (המסמך הזה)                     | **כישורי סוכן**                                                                       |
| :----------- | :---------------------------------------------- | :------------------------------------------------------------------------------------ |
| מַטָרָה      | LLM tool injection + sandboxed ביצוע            | קטלוג SKILL.md לסוכנים חיצוניים לגלות ולצרוך                                          |
| מקור האמת    | שוק `src/lib/skills/` +                         | `src/lib/agentSkills/` + `skills/`                                                    |
| מצב זמן ריצה | מוזרק לבקשות יוצאות, מבוצע באירועי קריאת כלי    | קטלוג סימון סטטי נקודות קצה לגילוי + REST/MCP/A2A                                     |
| מי משתמש בזה | OmniRoute עצמו (ניתוב משולב, שיחות LLM נכנסות)  | סוכנים חיצוניים, לקוחות MCP, מתזמרים A2A                                              |
| לִסְפּוֹר    | משתנה (מונחי שוק)                               | 45 ערכי קטלוג (23 API + 21 CLI + 1 config)                                            |
| פוּרמָט      | `SkillDefinition` עם סכימת הכלים מטפל +         | `SKILL.md` frontmatter + markdown body                                                |
| תַגלִית      | `/api/skills/*` REST + `omniroute_skills_*` MCP | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Omni Skills** הם מנוע הביצוע — הם מגדירים מה OmniRoute _יכול לעשות_ כאשר LLM מפעיל כלי.

**כישורי סוכן** הם קטלוג התיעוד — הם מסבירים לסוכנים חיצוניים _כיצד להשתמש_ ב- REST API ו- CLI של OmniRoute, עם קבצי SKILL.md מובנים שניתן להזין ישירות להנחיות של סוכן.

לקטלוג כישורי סוכן, מחולל, כלי MCP ומיומנות A2A, ראה [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## מושגים

### מקורות מיומנות

שלושה מקורות מיומנויות מתקיימים במקביל באותו רישום:

1. **כישורים מובנים** (`src/lib/skills/builtins.ts`) — נשלח עם OmniRoute. כסה את המקרים הנפוצים:
   - `file_read`, `file_write` — לכל מפתח API לארגז חול סביבת עבודה תחת `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — יוצא HTTP דרך `safeOutboundFetch` עם `guard: "public-only"`
   - ספק חיפוש הניתן לחיבור `web_search` — עם מטמון (`executeWebSearch`)
   - `eval_code` — ביצוע `node` או `python` בארגז חול עם Docker
   - `execute_command` — פקודת פגז בארגז חול Docker
2. **SkillsMP** (ה- OmniRoute Marketplace) — הוחזר מ- `https://skillsmp.com/api/v1/skills/search`. דורש `skillsmpApiKey` בהגדרות.
3. **SkillsSH** ( קטלוג קהילת `skills.sh` ) — הוחזר מ- `https://skills.sh/api/search`. אין צורך באישור; תוכן SKILL.md נשלף מ- GitHub raw.

"ספק פעיל" יחיד שולט מאיזה קטלוג לוח המחוונים מתקין (`src/lib/skills/providerSettings.ts`). החלף אותו למטה** הגדרות → זיכרון ומיומנויות** . ברירת מחדל: `skillsmp`.

### זהות מיומנות

המיומנויות ממוקמות על ידי `name@version` ברישום בזיכרון (`src/lib/skills/registry.ts`). הגרסה חייבת להיות semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` מבין `^`, `~`, `>`, `>=`, `<`, `<=`, `==` ואילוצי התאמה מדויקת.

### מצב מיומנות

לכל מיומנות יש מצב זמן ריצה השולט מתי היא מוזרקת:

| מצב    | הִתְנַהֲגוּת                                                                |
| ------ | --------------------------------------------------------------------------- |
| `on`   | מוזרק תמיד כהגדרת כלי                                                       |
| `off`  | אף פעם לא הוזרק, אף פעם לא ניתן להפעלה                                      |
| `auto` | ניקוד נגד הבקשה הנכנסת; מוזרק רק אם ניקוד ≥ `AUTO_MIN_SCORE` (ברירת מחדל 3) |

`auto` הוא ברירת המחדל עבור מיומנויות המותקנות בשוק. `enabled=true` ו- `mode="off"` יחד פירושם "רשום אך לא פעיל" — החלפת `enabled` דרך העמודה מדור קודם גם פוגעת ב- `mode` כך שנתיבי קוד ישנים נשארים עקביים (`src/app/api/skills/[id]/route.ts`).

מיומנויות מוזרקות רק לבקשות ש- OmniRoute פועל ללא סטרימינג, כך שבקשה עם `"stream": true` בדרך כלל לא מקבלת אף אחת מהמצב. ראה [סטרימינג ולולאת הכלים בבעלות השרת](#streaming-and-the-server-owned-tool-loop).

### סטטוס (הוצאות להורג)

מעקב אחר ביצוע מיומנויות מתבצע בטבלת `skill_executions` עם הסטטוסים הבאים (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### מטמון הרישום

`SkillRegistry` הוא יחיד עם מטמון TTL של 60 שניות (`registry.ts:14`). `loadFromDatabase()` הוא אימפוטנטי ומבטל שיחות במקביל דרך `pendingLoad`. כל כתיבה (`register`/`unregister`/`unregisterById`) פוסלת את המטמון. חפש גרסאות באמצעות `getSkillVersions(name)` ו- `resolveVersion(name, constraint)`.

### הזרקה מודעת לספק

`injectSkills()` ב- `src/lib/skills/injection.ts` היא נקודת הכניסה שהופכת מיומנויות רשומות להגדרות כלים ספציפיות לספק:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

שם הכלי מקודד כ- `name@version` כך שהמטפל יכול לבחור את הגרסה הנכונה כאשר הדגם יחזור אליו.

### AUTO

כאשר `mode="auto"`, כל מיומנות מועמד מקבלת ניקוד בהקשר של הבקשה (`scoreAutoSkill()` in `injection.ts`):

| אוֹת                               | נקודות         |
| ---------------------------------- | -------------- |
| שם המיומנות מופיע מילה במילה בהקשר | +6             |
| כל אסימון שם תואם אסימון הקשר      | +2             |
| כל תת מחרוזת תג תואמת להקשר        | +3             |
| כל אסימון תיאור תואם להקשר         | +1             |
| סיבת הרקע תואמת אסימון שם          | + 2 לכל אסימון |
| סיבת הרקע תואמת תג                 | + 2 לכל אסימון |
| רמז ספק בתגים תואם לספק הבקשות     | +2 / −2        |

מיומנויות `AUTO_MAX_SKILLS = 5` מובילות עם `score >= AUTO_MIN_SCORE = 3` מוזרקות. הקשרים נשברים על ידי `installCount` (desc), ולאחר מכן שם אלפביתי (`injection.ts:225-235`).

### כלי יירוט שיחות

`handleToolCallExecution()` ב- `src/lib/skills/interception.ts` מופעל על ידי מטפל הצ'אט לאחר שה-upstream מחזיר תגובה לקריאת כלים:

1. `extractToolCalls()` קורא צורות ספציפיות לספק (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. כינויים מובנים של כלים (למשל `omniroute_web_search` → `web_search`) נפתרים תחילה. מטפלים מובנים פועלים בשורה.
3. כל דבר אחר עובר דרך `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. התוצאות מתחברות בחזרה לתגובה: מערך `tool_results` בהשלמות צ'אט, פריטי `function_call_output` ב-Responses API ובלוקי טקסט מסייע רגיל ב- Anthropic Messages, מכיוון ש- Anthropic מקבל בלוקים `tool_result` רק בהודעות משתמש. היוצא מן הכלל הוא `omniroute_web_search`, שהופך לזוג `server_tool_use` + `web_search_tool_result`.

ניתן להגדיר `customSkillExecutionEnabled` בהקשר הביצוע ל- `false` כדי לאפשר יירוט מובנה בלבד (בשימוש בנתיבי בקשה המשביתים במפורש מטפלים מוגדרים על ידי המשתמש).

### סטרימינג ולולאת הכלים בבעלות השרת

מיומנויות וכלי הזיכרון המובנים מוזרקים רק לבקשות ש- OmniRoute מפעיל ללא סטרימינג (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute מיירט קריאות לכלים רק בנתיב הלא-סטרימינג, ולקוח סטרימינג מריץ את הכלים שלו בעצמו, כך שבקשה עם `"stream": true` לא מקבלת כלים מוזרקים ולעולם לא מקבל כלי שהוא לא הצהיר עליו. היוצא מן הכלל הוא לקוח זרימה של Responses API, או לקוח Claude מנותב ל- Cursor, שמצהיר שכלי `web_search` OmniRoute מחליף ב-fallback משלו: OmniRoute מריץ את הבקשה הזו ללא זרימה ומשמיע מחדש את התשובה הסופית כ- SSE (`open-sse/handlers/chatCore.ts`), כך שהיא פועלת לפי הכללים הלא-סטרימינג שלהלן. סוכן סטרימינג שצריך כישורים או זיכרון יכול לקרוא להם מעל MCP במקום זאת, עם הכלים `omniroute_skills_*` (ראה [MCP Tools](#mcp-tools) ) וכלי `omniroute_memory_*`.

על בקשה שאינה זורמת, מה שקורה לאחר שהמודל קורא למיומנות מוזרקת תלוי בדגל ה- `SERVER_OWNED_TOOL_LOOP_ENABLED` feature ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), שהוא כבוי כברירת מחדל:

- **סמן כבוי (ברירת מחדל).** OmniRoute מפעיל את המיומנות ומוסיף את התוצאה לתגובה, כמתואר ב- [Tool Call Interception](#tool-call-interception), אבל הוא לא קורא למודל שוב, כך שהמודל לעולם לא רואה את התוצאה. ב-Chat Completions התגובה עדיין מסתיימת בקריאה לכלי של המודל (`finish_reason: "tool_calls"`) והיא נושאת את הפלט ב- `tool_results`. כדי להמשיך, הלקוח צריך לשלוח את התוצאה בחזרה בעצמו.
- **דגל דולק.** עבור השלמות צ'אט (`/v1/chat/completions`) ו- Anthropic Messages (`/v1/messages`), OmniRoute שולח את תוצאות המיומנות בחזרה למודל ומחזיר את התשובה הבאה של המודל (`src/lib/skills/serverOwnedToolLoop.ts`). הוא מבצע לכל היותר 3 שיחות המשך (`MAX_FOLLOW_UPS`) בתוך תקציב של 120 שניות (`LOOP_BUDGET_MS`). הלולאה נעצרת מוקדם, והתגובה נושאת את תוצאות המיומנות שנאספו עד כה, כאשר המודל קורא גם לכלי שהלקוח הצהיר עליו, כאשר פלט הכלי מגיע למגבלת הגודל שלו, או כאשר ספירת המעקב או תקציב הזמן נגמרים.

הלולאה פועלת רק עבור שני APIs האלה. זה אף פעם לא פועל עבור בקשות סטרימינג או עבור התגובות API (`/v1/responses`), מה שהדגל אומר (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). הפעלתו בבקשות סטרימינג מתבצעת במעקב ב- [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## ארגז חול של Docker

נתיבי קוד שאינם מובנים (`eval_code`, `execute_command`) מופעלים בתוך Docker באמצעות `SandboxRunner` (`src/lib/skills/sandbox.ts`). כל קונטיינר מופעל עם:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (כאשר readOnly=true)
```

ברירות מחדל (`SandboxRunner.DEFAULT_CONFIG`):

| שדה              | ברירת מחדל      | הערות                                                          |
| ---------------- | --------------- | -------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | מחולק ב-1000 לפני ההעברה אל `--cpus`                           |
| `memoryLimit`    | 256 MB          | מגבלה קשיחה                                                    |
| `timeout`        | 30000 ms        | סיום רך באמצעות `SIGTERM` ולאחר מכן `docker kill`              |
| `networkEnabled` | `false`         | הופך ל-`--network none`                                        |
| `readOnly`       | `true`          | מערכת קבצים שורשית לקריאה בלבד; `/tmp` ו-`/workspace` הם tmpfs |

המתודות `SandboxRunner.kill(id)` ו-`killAll()` חשופות לצורך כיבוי; מתבצע מעקב אחר קונטיינרים פעילים ב-`runningContainers: Map<string, ChildProcess>`.

### משתני סביבה של ארגז החול

מוגדרים באמצעות `process.env` ב-`src/lib/skills/builtins.ts`:

| משתנה סביבה                       | ברירת מחדל       | מטרה                                                                               |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | מגבלה עבור `file_read` ו-`file_write`                                              |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | מגבלה על גוף התגובה של `http_request`                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | מגבלה על stdout/stderr המוחזרים למבצע הקריאה                                       |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | זמן קצוב כברירת מחדל לפקודות בארגז החול; מוגבל ל-60 s                              |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | מתג ראשי לתעבורה יוצאת. יש להגדיר `1` או `true` כדי לאפשר הצטרפות מפורשת בכל קריאה |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (ראו להלן)       | רשימת היתרים מופרדת בפסיקים של תמונות Docker                                       |

התמונות המותרות כברירת מחדל: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. כל תוספת באמצעות `SKILLS_ALLOWED_SANDBOX_IMAGES` ממוזגת עם ברירות המחדל; תמונות לא מוכרות נדחות על ידי `normalizeImage()`.

> הערה: אין משתנה סביבה נפרד בשם `SKILLS_EXECUTION_TIMEOUT_MS`. הזמן הקצוב של המטפל שאינו בארגז חול מקודד באופן קשיח ל-30 s ב-`SkillExecutor` (`executor.ts:13`), אך ניתן לדרוס אותו בזמן ריצה באמצעות `skillExecutor.setTimeout(ms)`.

### בידוד סביבת העבודה

`file_read` ו-`file_write` פותרים כל נתיב ביחס לסביבת עבודה נפרדת לכל מפתח API ב-`<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. מעבר בין נתיבים (`..`) ומקטעים אסורים (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) נדחים לפני כל פעולת קלט/פלט בדיסק.

### הקשחת HTTP

`http_request` (`builtins.ts:257`):

- רשימת שיטות מותרות: `GET, HEAD, POST, PUT, PATCH, DELETE`
- כותרות יוצאות חסומות: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- הפניות מושבתות (`allowRedirect: false`)
- מנותב דרך `safeOutboundFetch` עם `guard: "public-only"` (טווחים פרטיים/לולאה מקומית חסומים)
- התגובה נחתכת ב-`SKILLS_MAX_HTTP_RESPONSE_BYTES`; הלקוח רואה `truncated: true`

---

## אחסון

הסכמה נמצאת בשתי מיגרציות:

- `src/lib/db/migrations/016_create_skills.sql` — טבלאות הבסיס `skills` ו-`skill_executions`, עם אינדקסים על `(api_key_id, name)` ועל `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — מוסיפה את `mode`,‏ `source_provider`,‏ `tags` (JSON),‏ `install_count` אל `skills`.

על `skill_executions.status` חלה מגבלה ברמת מסד הנתונים: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

כל נקודות הקצה חיות תחת `src/app/api/skills/`. נקודות קצה לניהול (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) דורשות** אישור ניהול** דרך `requireManagementAuth()`. זרימות marketplace/install משתמשות ב- `isAuthenticated()` הקל יותר (Session או מקש API ).

| נקודת קצה | שִׁיטָה | מַטָרָה |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | רשום מיומנויות רשומות. תומך `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, עימוד |
| `/api/skills/[id]` | PUT | עדכן `enabled` או `mode` |
| `/api/skills/[id]` | DELETE | בטל את הרישום לפי תעודת זהות |
| `/api/skills/install` | POST | התקן מיומנות מותאמת אישית (סכמת קוד המטפל + ) |
| `/api/skills/marketplace` | GET | חפש בקטלוג SkillsMP (מחזיר ברירות מחדל פופולריות כאשר `q` ריק) |
| `/api/skills/marketplace/install` | POST | התקן מיומנות SkillsMP (דורש ספק פעיל = `skillsmp`) |
| `/api/skills/skillssh` | GET | חפש בקטלוג skills.sh (`?q=&limit=`, מוגבל ל-100) |
| `/api/skills/skillssh/install` | POST | התקן מיומנות skills.sh (דורש ספק פעיל = `skillssh`) |
| `/api/skills/executions` | GET | היסטוריית ביצוע מדויינת (`?apiKeyId=`) |
| `/api/skills/executions` | POST | בצע מיומנות רשומה אד-הוק |

נקודת הקצה `POST /api/skills/executions` מחזירה HTTP `503` עם `{ error: "Skills execution is disabled..." }` כאשר `settings.skillsEnabled === false` (`executor.ts:42-45`). מפעילים יכולים להפוך את המתג הראשי** הגדרות → AI** .

### דוגמה: התקן מיומנות מותאמת אישית

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

מחרוזת `handlerCode` היא א** חיפוש שם המטפל** — לא קוד הפעלה. המבצע ממפה אותו באמצעות `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). התקנות של Marketplace מאחסנות את טקסט `SKILL.md` בשדה זה במקום זאת: כאשר המודל קורא לכלי כזה, OmniRoute מחזיר את הטקסט הזה כתוצאת הכלי, עד 32,000 תווים ועם הודעה מתי הוא קטוע. מקור שרירותי שסופק על ידי משתמש אינו נבדק, ולא מופעל קוד משוק.

---

## כלי MCP

ארבעה כלי MCP עוטפים את ממשק המיומנויות (`open-sse/mcp-server/tools/skillTools.ts`). הם נרשמים אוטומטית בעת אתחול שרת ה-MCP.

| כלי                           | תיאור                                                                |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | הצגת מיומנויות, עם מסננים אופציונליים: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | הפעלה/השבתה של מיומנות לפי `skillId`                                 |
| `omniroute_skills_execute`    | הפעלת מיומנות עם מטען קלט                                            |
| `omniroute_skills_executions` | היסטוריית הפעלות אחרונות (ברירת מחדל 50, מקסימום 100)                |

ראו [MCP-SERVER.md](./MCP-SERVER.md) להגדרת התעבורה ולהקצאות ההרשאות.

---

## הוספת מיומנות מובנית חדשה

1. **הגדר את המטפל** ב- `src/lib/skills/builtins.ts`. חתימה: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **נתיב קוד בארגז חול?** התקשר ל- `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. השתמש `normalizeImage()` נגד רשימת ההיתרים.
3. **נתיב מערכת הקבצים?** עברו תמיד דרך `resolveWorkspacePath(input, context)` לפני נגיעה בדיסק.
4. **שיחת רשת?** השתמש ב- `safeOutboundFetch` עם `guard: "public-only"`; חיטוי כותרות באמצעות `sanitizeHeaders()`.
5. **לִרְשׁוֹם** על ידי הוספת הערך ל- `builtinSkills`.
6. **חוט כינויי כלים מובנים** (אופציונלי) ב- `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) אם הדגם במעלה הזרם פולט שם אחר.
7. **מבחנים** ב- `src/lib/skills/__tests__/` (Vitest).

---

## הוספת מיומנות מותאמת אישית (שאינה מובנית)

1. רשמו את המטפל בעת אתחול התהליך:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. הוסיפו את המיומנות באמצעות `POST /api/skills/install` (השדה `handlerCode` חייב להתאים לשם המטפל הרשום).
3. החליפו את `mode` ל-`on` או ל-`auto` באמצעות `PUT /api/skills/[id]`.

---

## טיפים תפעוליים

- **מתג ראשי:** `settings.skillsEnabled = false` חוסם את כל ההפעלות ומחזיר HTTP `503` ב-`/api/skills/executions`. הרישום ממשיך להיטען.
- **הגבילו תעבורה יוצאת:** השאירו את `SKILLS_SANDBOX_NETWORK_ENABLED` לא מוגדר (ברירת המחדל) כדי לשמור על ארגז חול מבודד לחלוטין מהרשת. הגדרה של `networkEnabled: true` בכל קריאה עדיין מחייבת את אישור המתג הראשי.
- **התירו תמונות מסוימות:** הגדירו `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` כדי להרחיב את רשימת ההיתרים.
- **בקרו הפעלות:** גם `/dashboard/skills/executions` וגם `omniroute_skills_executions` מבצעים שאילתה על `skill_executions`. הפעלות מוצלחות כוללות `durationMs`; הפעלות שנכשלו כוללות `errorMessage`.
- **ביטול תוקף המטמון:** קראו ל-`skillRegistry.invalidateCache()` לאחר עריכות ידניות במסד הנתונים; אחרת, המתינו 60 שניות.
- **סביבת עבודה אנונימית:** כאשר `apiKeyId` ריק, כל הקריאות מגובבות לאותה סביבת עבודה `"anonymous"` — קוד המודע לשיתוף צריך תמיד להעביר מפתח אמיתי.

---

## מחזור חיים של ביצוע (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) הוא א** קְלָף בּוֹדֵד** שמנהלת כל קריאת מיומנות. הבנת מחזור החיים שלו היא קריטית לאיתור פסקי זמן לאיתור באגים, נסיונות חוזרים ומצב ביצוע.

### מחזור החיים בן 5 השלבים

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### תצורת ברירת מחדל

| סְבִיבָה  | בְּרִירַת מֶחדָל    | ניתן להגדרה באמצעות            |
| --------- | ------------------- | ------------------------------ |
| `timeout` | `30000` (שנות ה-30) | `skillExecutor.setTimeout(ms)` |

> **חָשׁוּב** : המבצע הוא — יחיד הקורא `setTimeout()` משפיע על כל הפניות הבאות ברחבי העולם. אין תמיכה בתפוגה לפי מיומנות בשלב זה; אם אתה צריך זמן קצוב שונים לכל מיומנות, שלח תהליכים נפרדים או חלוק את המבצע.

### ערכי סטטוס

מאת `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **פֶּתֶק** : סטטוס `TIMEOUT` מוגדר ב-enum אבל הוא** לא ממש נכתב ל- DB** על ידי יישום המבצע הנוכחי פסקי הזמן — מופיעים כ- `ERROR` עם ההודעה `"Skill execution timed out"`. מפרט המצב שמור לשימוש עתידי.

### בדיקת ביצועים

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### נסה שוב התנהגות

המוציא לפועל לא מנסה שוב. שיטת `execute()` שלה עושה ניסיון בודד. `maxRetries` הוא עדיין שדה של תצורת המיומנות (`SkillConfigSchema` ב- `src/lib/skills/schemas.ts`, ברירת מחדל `3`), אבל המבצע לא קורא אותו.

לעת עתה, ניסיונות חוזרים חייבים להיות מיושמים בתוך המטפל במיומנויות עצמו. מיומנויות מובנות נרשמות נגד המוציא לפועל (למשל `registerBuiltinSkills(executor)`); כל מטפל שאתה רושם יכול לעטוף לולאת ניסיון חוזר משלו:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode בפירוט

ה-enum ‏`SkillMode` ‏(`src/lib/skills/types.ts`) קובע **מתי וכיצד** מופעלות מיומנויות:

```ts
enum SkillMode {
  AUTO = "auto", // ה-LLM מחליט מתי להפעיל את המיומנות
  MANUAL = "manual", // מופעלת רק בעקבות בקשת משתמש מפורשת
  HYBRID = "hybrid", // ניקוד AUTO עם אפשרות לעקיפה ידנית
}
```

> **הערה**: בסיס הקוד מגדיר את `SkillMode` ‏(AUTO/MANUAL/HYBRID), בעוד שהשדה `Skill.mode` משתמש במבנה שונה (`"on" | "off" | "auto"`). הם קשורים אך אינם זהים — `SkillMode` מיועד למדיניות המבצע, ואילו `Skill.mode` מיועד להפעלה או להשבתה של כל מיומנות בנפרד.

### מתי להשתמש בכל מצב

| מצב      | התנהגות ה-LLM                                                                        | תרחיש שימוש                                     |
| -------- | ------------------------------------------------------------------------------------ | ----------------------------------------------- |
| `AUTO`   | ה-LLM יכול להפעיל את המיומנות כאשר הוא סבור שהדבר נחוץ                               | מיומנויות לשימוש כללי (קריאת קבצים, בקשות HTTP) |
| `MANUAL` | ה-LLM אינו יכול להפעיל את המיומנות; רק קריאת API מפורשת ל-`executeSkill` מפעילה אותה | פעולות רגישות (כתיבה למסד נתונים, תשלומים)      |
| `HYBRID` | ה-LLM יכול להציע את המיומנות; המשתמש חייב לאשר                                       | מיומנויות בעלות תופעות לוואי שאינן מסוכנות      |

### ניקוד AUTO

כאשר מצב `AUTO` פעיל, כל מיומנות מועמדת מקבלת ניקוד ביחס להקשר הבקשה
באמצעות `scoreAutoSkill()` שב-`src/lib/skills/injection.ts` — מערכת נקודות
שלמות מצטברת (התאמה לשם המיומנות, חפיפה בין אסימוני שם/תג/תיאור,
רמזי סיבת רקע ובונוס/קנס עבור רמז ספק). עד
`AUTO_MAX_SKILLS = 5` המיומנויות המובילות עם `score >= AUTO_MIN_SCORE = 3` מוזרקות
ככלים הניתנים להפעלה, כאשר שוויון מוכרע לפי `installCount` ולאחר מכן לפי השם. ראו את טבלת הנקודות המלאה
ב-[**יצירת סכמת כלים ← ניקוד AUTO**](#auto-scoring) מוקדם יותר במסמך
זה; אין סף בסגנון `0.6` מסוג float, ואין ניקוד ב-`registry.ts`.

---

## קטלוג מיומנויות מובנה

OmniRoute נשלח עם סט מיומנויות מובנות (`src/lib/skills/builtins.ts`). הנפוצים שבהם:

### קטגוריות מובנות אחרות

| קָטֵגוֹרִיָה | מיומנויות                               | מצב    |
| ------------ | --------------------------------------- | ------ |
| קובץ I/O     | `file_read`, `file_write`               | AUTO   |
| HTTP         | `http_request`                          | AUTO   |
| לְחַפֵּשׂ    | `web_search`                            | AUTO   |
| Code Exec    | `eval_code` (ארגז JavaScript/Python)    | HYBRID |
| מַעֲרֶכֶת    | `execute_command` (ביצוע CLI בארגז חול) | MANUAL |

### הוספת מיומנות מותאמת אישית

עיין [בתוסף SDK & Skills Integration](./PLUGIN_SDK.md) כיצד להוסיף מיומנות מותאמת אישית באמצעות מערכת הפלאגין.

---

## ראו גם

- [MCP-SERVER.md](./MCP-SERVER.md) — רישום כלי MCP ותעבורות
- [A2A-SERVER.md](./A2A-SERVER.md) — מחזור החיים של משימות A2A וניתוב מיומנויות
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — מבוא למשתמשים
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — צינור עיבוד הבקשות ומפת הרכיבים
- קוד מקור: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- בדיקות: `src/lib/skills/__tests__/integration.test.ts`
