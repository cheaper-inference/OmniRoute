# CLI Integrations (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

למניפסט ההפעלה המשותף, סביבות ילד מוגבלות והגדרת Gemini מתמשכת, ראה [חוזי השקה של CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute שולחת משפחה של פקודות `setup-*` שמגדירות את הקידוד CLI (Codex, Claude Code, OpenCode, Cline, …) כדי להשתמש ב- OmniRoute כ-backend — שלו כך שהכלי ידבר אליו** אֶחָד** מסלולי נקודת קצה ו- OmniRoute לספק הנכון עם חזרה אוטומטית. פקודות התקנה משתמשות בהקשר הפעיל של OmniRoute המקומי או המרוחק ומגדירים את הכלי** שֶׁלְךָ** מְכוֹנָה. מתכונים מבוססי קטלוג מביאים דגמים מהשרת; מתכונים של דגם יחיד מקבלים `--model` או מבקשים דגם ID. למפתח API יש הפניה על ידי משתנה סביבה בכל מקום שהכלי תומך בו. פקודות שנמשכות קובץ סביבה מקומית של כלי מצוינות להלן.

הקטלוג ופקודות האוטומציה מכסים סטים שונים של כלים:

| מִשׁטָח                           | לִסְפּוֹר | מה זה אומר                                                |
| ------------------------------ | ----- | --------------------------------------------------------- |
| קטלוג כלים                     | 39    | כלי קידוד וסוכנים מתועדים, כולל אינטגרציות ידניות ו- IDE  |
| `omniroute run <target>`       | 8     | הפעל מתאמים המספקים את נקודת הקצה, האישורים והדגם של היעד |
| `omniroute configure <target>` | 12    | מתכוני תצורה אינטראקטיביים מגובים בפקודות `setup-*`       |
| פקודות `setup-*`               | 16    | פקודות התקנה רשומות, כולל הגדרת עורך guided/manual        |

הספירות משקפות את [מניפסט הכלי](../../config/cli-tools-manifest.json) ואת [רישום הפקודות](../../bin/cli/commands/registry.mjs) בתאריך 2026-11-17. רשומת קטלוג אינה מרמזת על מתאם השקה. עיין [בקטלוג כלי CLI](../reference/CLI-TOOLS.md) למלאי המלא.

יש גם משגר גנרי — `omniroute run <target>` — שמוליד `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` או `omp` עם ה-env הנכון מוזרק, מבלי לכתוב שום תצורה בכלל. יעדים וכינוייהם מגיעים מהמניפסט הקנוני `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), ו- `omniroute completion` מציעה את אותן מילות מטרה שמקורן במניפסט. `omniroute launch <tool>` מפעיל כלי קידוד נתמך עם אסימון הפעלה לכל השקה ורשימת דגמים שנבנתה מהספקים שחיברתם, ומפעיל אוטומטית שער מקומי כאשר אף אחד לא פועל (ראה [LAUNCH.md](./LAUNCH.md) ). המשגרים לכלי מדור קודם — `omniroute launch` ללא שם כלי (Claude Code) ו- `omniroute launch-codex` (Codex) — נשארים זמינים.

הצטרפות ספק זמינה מאותו הקשר local/remote. הפקודות של ה-API-ראשונות למטה שומרות על אימות ניהול נפרד מאישורי הספק ולעולם לא מדפיסות אישור בפלט מובנה:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

עבור סקריפטים, העדיפו `--credential-stdin` או `--credential-env`; `--credential` נשמר לשימוש מקומי מבוקר. `providers remove` דורש `--yes` במסוף לא אינטראקטיבי, וכל חמש הפקודות מכבדות את ההקשר הפעיל או את אפשרויות `--base-url`/`--api-key` העולמיות.

בוררי ספקים דוחים קידומות ID, שמות או שמות ספקים מעורפלים; השתמש בחיבור מלא ID כאשר מספר חיבורים תואמים. צור וערוך פקודות לקרוא את החיבור השמור בחזרה, והסרה מוודאת שהוא אינו קריא יותר. ייבוא מדלג על זוג provider/name קיים. ערכים מיובאים אינם יכולים לעקוף את נקודת הקצה, ההקשר או אישורי הניהול שסופקו ל- CLI.

להגדרת הבסיס החד-פעמית בכתב יד של שני האינטגרציות העשירות ביותר, ראה את הצלילות העמוקות לכל כלי:

- [תצורת Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [תצורת Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [מצב מרוחק](./REMOTE-MODE.md) — כונן מרוחק OmniRoute (VPS / Tailnet) מהמחשב הנייד שלך
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — ההרחבה OmniCopilot ; זה גם יכול להריץ עבורך את הפקודות `setup-*` האלה מתוך העורך

---

## שולחן מאסטר

כל פקודה מכבדת את** הקשר פעיל** (מוגדר עם `omniroute connect`, ראה [מצב מרוחק](./REMOTE-MODE.md) ) או דגלי `--remote <url> --api-key <key>` מפורשים. "מקומי לעומת מרוחק" להלן פירושו: ללא דגלים הוא מכוון `http://localhost:20128`; עם `--remote` (או הקשר מרוחק פעיל) הוא מגדיר את השרת הזה כ-backend וכותב את התצורה באופן מקומי. מתכונים מבוססי קטלוג גם מביאים דגמים מאותו שרת.

| פְּקוּדָה                      | כְּלִי                           | מה זה כותב                                                                                                                                                 | דגלי מפתח                                                                                                                                  | מקומי לעומת מרחוק |
| -------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI              | `~/.codex/<name>.config.toml` — פרופיל אחד לכל דגם טקסט תואם (`codex --profile <name>`)                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | שְׁנֵיהֶם             |
| `omniroute setup-claude`   | Claude Code                   | `~/.claude/profiles/<name>/settings.json` — פרופיל אחד לכל דגם מותאם (`CLAUDE_CONFIG_DIR`)                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | שְׁנֵיהֶם             |
| `omniroute setup-opencode` | OpenCode (תואם ל-openai)      | ספק `~/.config/opencode/opencode.json` — `omniroute` עם כל דגם קטלוגי (`opencode -m omniroute/<model>`)                                                    | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | שְׁנֵיהֶם             |
| `omniroute setup-cline`    | Cline                         | `~/.cline/data/{globalState,secrets}.json` (מצב CLI ) + מדפיס הגדרות הרחבת קוד VS                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | שְׁנֵיהֶם             |
| `omniroute setup-kilo`     | קוד קילו                      | `~/.local/share/kilo/auth.json` (CLI) + ממזג את `kilocode.*` לתוך VS Code `settings.json` אם קיים                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | שְׁנֵיהֶם             |
| `omniroute setup-continue` | המשך / `cn` CLI               | דגמי `~/.continue/config.yaml` — `provider: openai`, מפתח דרך `${{ secrets.OMNIROUTE_API_KEY }}`                                                           | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | שְׁנֵיהֶם             |
| `omniroute setup-cursor`   | Cursor                        | שום דבר — לא מדפיס את השלבים בתוך האפליקציה (תצורת Cursor היא SQLite אטומה)                                                                                | `--remote` `--api-key` `--only` `--port`                                                                                                   | שְׁנֵיהֶם             |
| `omniroute setup-roo`      | Roo Code                      | `~/.omniroute/roo-settings.json` (ייבוא מסמך) + מגדיר `roo-cline.autoImportSettingsPath` אם קיים קוד VS `settings.json`                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | שְׁנֵיהֶם             |
| `omniroute setup-crush`    | Crush                         | `~/.config/crush/crush.json` — `openai-compat`, מפתח דרך `$OMNIROUTE_API_KEY`                                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | שְׁנֵיהֶם             |
| `omniroute setup-zed`      | Zed                           | `~/.config/zed/settings.json` — `openai_compatible.omniroute` ספק (≤ 25 דגמים בעלי כלים), מפתח דרך `$OMNIROUTE_API_KEY`                                    | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | שְׁנֵיהֶם             |
| `omniroute setup-goose`    | אווז                          | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + מדפיס מתכון env                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | שְׁנֵיהֶם             |
| `omniroute setup-aider`    | עוזר                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + מדפיס מתכון env                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | שְׁנֵיהֶם             |
| `omniroute setup-qwen`     | קוד Qwen                      | `~/.qwen/settings.json` — V4 `modelProviders.openai` מערך + `OMNIROUTE_API_KEY` `~/.qwen/.env`                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | שְׁנֵיהֶם             |
| `omniroute setup-gemini`   | Gemini CLI (מקורי Gemini API) | בחירה ודגם `~/.gemini/settings.json` — auth; מפתח `~/.gemini/.env` —, שורש שרת וסביבת Gemini                                                               | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | שְׁנֵיהֶם             |
| `omniroute setup-5dive`    | 5dive (צי סוכנים)             | שום דבר מתחת `$HOME` — לא כותב 5dive** פרופיל אישור** (`/var/lib/5dive/auth-profiles/<name>/`) באמצעות `5dive agent auth set`; שורש בלבד, פועל על מארח הצי | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | שְׁנֵיהֶם             |
| `omniroute setup-whycodes` | WhyCodes                      | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); הנתיב הוא `$WHYCODES_HOME/config.toml` או `~/.whycodes/config.toml`                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | שְׁנֵיהֶם             |
| `omniroute setup-omp`      | Oh My Pi (`omp`)              | `~/.omp/agent/models.yml` (`providers.omniroute`, key via env-var NAME) + אופציונלי `modelRoles` מיזוג לתוך `~/.omp/agent/config.yml`                      | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | שְׁנֵיהֶם             |
| `omniroute run <target>`   | השקה בזמן ריצה (גנרי)         | שום דבר — לא יוצר `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` עם ה-env וה-args הנכונים; Qwen ו- Gemini משתמשים בבית מבודד זמני  | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | שְׁנֵיהֶם             |
| `omniroute launch`         | Claude Code                   | שום דבר — מולידה `claude` עם `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` מוזרק                                                                             | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | שְׁנֵיהֶם             |
| `omniroute launch <tool>`  | כל כלי שניתן להפעלה           | שום דבר בתצורה משלך: תצורה לכל השקה במדריך זמני פרטי, אסימון הפעלה                                                                                         | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | שְׁנֵיהֶם             |
| `omniroute launch-codex`   | OpenAI Codex CLI              | שום דבר — לא מוליד `codex` עם ספק ה- `omniroute` המוזרם באמצעות דגלי `-c`                                                                                  | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | שְׁנֵיהֶם             |

הערות על דגלים (מאומת במקור הפקודה):

- `--remote <url>` — השתמש ב- OmniRoute מרוחק (עוקף `--port` ואת ההקשר הפעיל). `--api-key <key>` מספק את האישור עבור אותו שרת (ברירת המחדל של `OMNIROUTE_API_KEY` env var, או האסימון של ההקשר הפעיל).
- `--only <patterns>` — תת-מחרוזות מופרדות בפסיק; שמור רק דגם IDs שתואם (למשל `--only glm,kimi`). זמין ב- `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — להדפיס בדיוק את מה שייכתב בלי לגעת במערכת הקבצים. זמין בכל פקודת `setup-*`** אֶלָא** `setup-cursor` (שאף פעם לא כותב קובץ).
- `--model <id>` — נדרש (או נבחר באופן אינטראקטיבי) עבור הכלים שאין להם מודל גילוי אוטומטי: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. כלים אלה מקבלים גם `--yes` עבור ריצות לא אינטראקטיביות (שאחר כך דורש `--model`). `setup-opencode` לוקח את `--model` כדי להגדיר את מודל ברירת המחדל ברמה העליונה. `setup-omp` יש מודל גילוי אוטומטי, כך שאין צורך בדגל: `--model` מצמיד את תפקיד `default` ו- `--role <name>=<id[:thinking]>` (ניתן לחזרה, או `--roles-all`) ממזג פינים לכל תפקיד לתוך `modelRoles`; ערכי `@alias` מצוינים בכתובת YAML.
- `--model <id>` ב- `omniroute run` עוקב אחר החיווט לכל יעד של המניפסט (`bin/cli/cli-manifest.mjs`):** מסייע** מקבל `--model openai/<id>`, ו** קוד פתוח** ו** אומפ** receive `--model omniroute/<id>` (הקידומת מתווספת רק כאשר המזהה אינו נושא אותו כבר);** qwen** ו** מַזַל תְאוּמִים** לקבל את תעודת הזהות מילה במילה;** קלוד** מקבל את זה דרך `ANTHROPIC_MODEL`,** אווז** דרך `GOOSE_MODEL`,** קודים למה** דרך `-P omniroute -m <id>`, ו** קודקס** דרך `-c model_providers.omniroute.*` args.**Qwen הוא יעד הריצה היחיד שדורש `--model` קשה** — `omniroute run qwen` בלעדיו יוצא `2` עם שגיאה מפורשת.
- יציאת OmniRoute מקומית `--port <port>` — (ברירת המחדל `20128`, התעלמה כאשר `--remote` מוגדר). קיים בכל `setup-*` ובשני המשגרים.
- קודי יציאה `omniroute run` : קוד היציאה של הילד CLI עצמו מופץ מילה במילה; `2` = ארגומנטים לא חוקיים (יעד לא נתמך, חסר `--model`, שומר מיכל); `127` = הבינארי היעד אינו ב- `PATH`; `130`/`143`/`129` כאשר ההשקה מסתיימת ב- `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = כישלון הפעלה אחר בזמן ריצה.
- שני המשגרים (`launch`, `launch-codex`) מקבלים `--profile <name>` כדי לבחור פרופיל שנכתב על ידי `setup-claude` / `setup-codex`, בתוספת args מעבר עבור הבינארי הבסיסי `claude` / `codex`.

הבורר האינטראקטיבי משותף גם למתכוני ההגדרה:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` משלחת כעת למתכונים שנבדקו עבור `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` ו- `omp`. ערכי קטלוג IDE בלבד, MITM ומדריך בלבד נשארים זרימות `setup-*` /manual מפורשות ואינן מוצגות כיעדים שניתנים להפעלה.

> `setup-opencode` הוא ה** קל משקל תואם openai** אינטגרציה OpenCode. יש גם אינטגרציה עשירה יותר של פלאגין — `omniroute setup opencode` — שמתקין `@omniroute/opencode-plugin`. הן פקודות שונות; הטבלה לעיל מסמכים `setup-opencode`.
>
> התוסף מגיע בשתי חבילות, אחת לכל OpenCode major, מכיוון ששני המעמיסים מצפים לנקודות כניסה שונות: `@omniroute/opencode-plugin` עבור OpenCode v1 ו- `@omniroute/opencode-plugin-v2` עבור OpenCode v2. חבילת v2 היא חדשה (`0.1.0`) ועוקבת אחר חוזה מארח שעדיין זז, כך שהיא קוראת את הצורה OpenCode seeds לתוך טיוטת הקטלוג במקום להניח אחת. התקן אותו על ידי הוספת ערך `plugins` ל- `opencode.json`; `omniroute setup opencode` עדיין מתקין את חבילת v1. האפשרויות וסדר חיפוש האישורים נמצאים בחבילה README.

---

## OpenCode 2.x: הגדרות תאימות לדגם

OpenCode 2.x (מסומן ב-2.4.5) קורא בלוק `compatibility` אופציונלי בכל דגם. זה מספר OpenCode על המוזרויות של ה- API מאחורי הדגם הזה. `setup-opencode` לא כותב אף אחד. הבלוק קיים רק במפת 2.x `providers`. לערך `provider` ש- `setup-opencode` כותב אין שדה `compatibility` בדגמים שלו, אז הוסף ספק שני תחת מזהה חדש, כגון `omniroute-compat`.

| סְבִיבָה                                 | הגדר את זה עבור                                      | מה OmniRoute עושה עם זה                                                                                                                                                                                                                                                                    |
| ------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reasoningField: "reasoning_content"` | דגמי חשיבה שזקוקים להנמקתם חזרה, כגון DeepSeek, Kimi | OpenCode שולח את שדה ההיגיון בכל הודעת עוזר קודמת. זה גם מפעיל את `requireReasoning`, ש- OpenCode כבר מופעל עבור מזהי מודל DeepSeek. OmniRoute שומר `reasoning_content` בסיבובי כלים מוקדמים יותר עבור ספקים הזקוקים לכך.                                                                  |
| `supportsPromptCacheKey: true`        | דוגמניות שהעליהן מקבלת `prompt_cache_key`            | לאחר מכן OpenCode שולח `prompt_cache_key` יציב. OmniRoute שומר מפתח שהלקוח שלח במקום ליצור משלו, משתמש בו כמפתח זיקה כאשר שילוב מזמין יעדים עבור כניסות מטמון, ושומר אותו בגוף פורמט OpenAI. זה מפיל את המפתח עבור NVIDIA NIM. השאר אותו לא מוגדר כאשר במעלה הזרם דוחה שדות גוף לא ידועים. |

`cacheFormat` אין השפעה על דגמי Claude המוגשים על-ידי OmniRoute במצב ברירת המחדל. OmniRoute מציבה נקודות עצירה של מטמון משלה בבקשות Claude ומפילה את סמני `cache_control` ש- OpenCode מוסיף, כי ביעדים בפורמט קלוד הוא שומר סמני לקוח רק עבור Claude Code (ועבור סמנים מפורשים על מטרות DigitalOcean ). יעדים שמקבלים סמנים בפורמט OpenAI, כמו דגמי Bedrock ו- OpenRouter `anthropic/*`, שומרים על הסמנים של כל לקוח.

```json
{
  "providers": {
    "omniroute-compat": {
      "name": "OmniRoute",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

השתמש במזהי המודל של `/v1/models`. בחר אחד עם `opencode -m omniroute-compat/<model id>`. ראה [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) כיצד OmniRoute משחזר היגיון שלקוח מפיל.

---

## OpenCode 2.x: דגמי Gemini וספק `google`

OmniRoute משרת את Gemini ליצור API תחת `/v1beta/models/<model>:generateContent` ו- `:streamGenerateContent`. אין לו מסלול `/v1beta/interactions` : בקשה שם עונה על `404` עם הקוד `unknown_route`.

ב- OpenCode 2.x, ספק `google` יכול להשתמש בכל אחד משני APIs הללו. OpenCode בוחר אחד מקטלוג הדגמים שלו, ו- `baseURL` שהגדרת לא משנה את הבחירה הזו. עבור מודל שהקטלוג מסמן עבור ה-Interactions API, ספק `google` עם `settings.baseURL` מוגדר ל- OmniRoute קורא למסלול החסר ונכשל עם `404`.

כדי להשתמש במודל כזה, אל תגדיר את `baseURL` של ספק ה- `google`. הוסף במקום זאת ספק תואם OpenAI, באותה צורה כמו `omniroute-compat` בסעיף למעלה: חבילה `@opencode/ai/providers/openai-compatible` ו- `baseURL` `http://localhost:20128/v1`. השתמש במזהה דגם מ- `/v1/models` ובחר אותו עם `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` כבר כותב ספק תואם OpenAI, אז אין לו את הבעיה הזו.

---

## שימוש מקומי

כאשר OmniRoute פועל על `localhost:20128`, פשוט הפעל את פקודת ההתקנה עבור הכלי שלך. הקטלוג מובא מהשרת המקומי.

```bash
# Codex: write a profile per matched model into ~/.codex/
omniroute setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenced via {env:OMNIROUTE_API_KEY}, never on disk
opencode -m omniroute/glm/glm-5.2 "..."

# Oh My Pi: write providers.omniroute into ~/.omp/agent/models.yml (+ optional role pins)
omniroute setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $OMNIROUTE_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
omniroute setup-continue --dry-run
```

הפעל ללא כתיבת תצורה כלל (הזרקת env בלבד):

```bash
omniroute launch                 # Claude Code → local OmniRoute
omniroute launch-codex           # Codex CLI → local OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## שימוש מרחוק

הפנה כל פקודת הגדרה לעבר OmniRoute מרוחק עם `--remote` + `--api-key`. הקטלוג מובא מהשלט; התצורה כתובה במחשב המקומי שלך.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key sk-xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key sk-xxx
```

במקום להעביר `--remote`/`--api-key` בכל פעם, היכנס פעם אחת ותן את** הקשר פעיל** לספק אותם באופן אוטומטי:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

ראה [מצב מרוחק](./REMOTE-MODE.md) עבור הקשרים, היקפים וניהול אסימונים.

---

## 5 ציי סוכני צלילה

[5dive](https://5dive.ai) מפעילה צי של סוכני קידוד ארוכי טווח, כל אחד מהם יחידת מערכת תחת משתמש יוניקס משלו. זה לא CLI מקודד בעצמו, אז אין מה ל- `omniroute run` להשיק — `5dive` is a** תצורה בלבד** יַעַד.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

שתי הצורות כותבות 5 צלילה אחת** פרופיל אישור** , וכל מושב `claude` המחובר לפרופיל הזה אז מדבר עם OmniRoute. שלושה דברים ספציפיים למטרה זו:

- **הוא פועל על מארח הצי, כשורש.** הפעלים של 5dive פועלים על יחידות מערכת מקומיות ומנהל מדינה בבעלות שורש; אין מצב מרחוק. המתכון עובר מחדש דרך `sudo` כאשר הוא לא כבר root (`--no-sudo` מכבה את זה ומדפיס את הפקודה במקום).
- **נקודת הקצה חייבת להיות `https://` אלא אם כן היא loopback.** מפתח API של הסוכן רוכב על URL הזה בכל בקשה, ו-5dive מסרבת לנקודת קצה מחוץ לקופסה בטקסט רגיל. כתובת LAN פרטית אינה יוצאת דופן.
- **סיכת הדגם של כל מושב עולה על הפרופיל.** הפרופיל נושא `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, אך מושב שעדיין מוצמד למזהה דגם מלאי נכשל בסיבוב הראשון שלו עם _"יש בעיה עם הדגם הנבחר"_. העבר `--agent <name>` (ניתן לחזרה) כדי להצמיד גם את המושבים; המתכון מדפיס את הפקודה כאשר לא.

מפתח API נמסר ל-5dive on** סטדין** (`--api-key=-`), כך שהוא לעולם לא מופיע בפלט `ps`.

מפנה את הפרופיל לעבר OmniRoute** משולבת** במקום דגם בודד הוא מה שמביא לכשל של ספק הצי: כאשר נקודת הקצה העיקרית ירדה קשה באמצע הסיבוב בריצה שנרשמה ב- [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), הסוכן סיים את שאר צעדיו בנסיגה ולא עלה על ההפסקה.

---

## Qoder CLI כספק מותאם אישית (ביד)

Qoder CLI (`qodercli`) יכול לשלוח את הבקשות שלו לנקודת קצה תואמת OpenAI שאתה מצהיר כספק מותאם אישית. אין פקודת `setup-*` ואין כרטיס לוח מחוונים עבורה, אז אתה עורך את קובץ ההגדרות בעצמך. סעיף זה עוסק ב- Qoder CLI כלקוח של OmniRoute. ספק ה- Qoder ש- OmniRoute מתקשר אליו מתואר במדריך [הספקים](../getting-started/PROVIDERS-GUIDE.md).

הוסף את הספק ל- `~/.qoder/settings.json` ושמור את המפתחות שכבר נמצאים שם:

```json
{
  "providers": {
    "omniroute": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$OMNIROUTE_API_KEY",
      "model": "<OmniRoute model id>",
      "models": [{ "model": "<OmniRoute model id>", "contextWindow": 200000 }]
    }
  }
}
```

לאחר מכן ייצא את המפתח ובחר את הדגם עם `-m <provider id>/<model id>`. הוסף `-p` לריצה אחת:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **בסיס URL.** השתמש בטופס OpenAI עם `/v1`, כמו לעיל. Qoder מוסיף `/chat/completions` לנתיב של `baseUrl`. הערך חייב להיות HTTP(S) URL ללא אישורים, שאילתה או קטע.
- **מַפְתֵחַ.** נדרשת `apiKey`, והלקוח ממליץ על התייחסות לסביבה כגון `$OMNIROUTE_API_KEY` כדי שהמפתח יישאר מחוץ לקובץ. שלח אותו כאסימון נושא (`authType: "bearer"`, ברירת המחדל).
- **מזהה ספק ומפתח דגם.** המזהה (`omniroute` למעלה) מתחיל באות או ספרה ומכיל רק אותיות, ספרות, נקודה, קו תחתון ומקף. `qoder` ו- `qwen-subscription` שמורות. Qoder מפצל את ערך `-m` ב- `/` הראשון: החלק השמאלי בוחר את הספק והחלק הימני הוא מזהה הדגם, אז `-m omniroute/glm/glm-5.2` בוחר את המודל `glm/glm-5.2`.
- **חלון הקשר.** דגם ללא ערך `models` מקבל את ברירות המחדל השמרניות של הלקוח. רשום כל דגם שבו אתה משתמש והגדר `contextWindow` ל- `context_length` שלו מ- `GET /v1/models`.
- **דרישת חשבון.** Qoder מאפשר למודל ספק מותאם אישית לפעול רק עבור חשבון מחובר שיש לו את מתג התכונות `allow_byok` ברמה 2 ומעלה. חשבונות אחרים וחשבונות שירות נדחים לפני שכל בקשה תגיע OmniRoute. ספקים מותאמים אישית כבויים גם בריצות `--bare`. זה נקרא ממקור הלקוח ולא נבדק עם חשבון חי.

---

## מוסכמות בסיס URL (אילו כלים רוצים `/v1`)

OmniRoute חושף את משטח OpenAI ב- `/v1`, את פני Anthropic בשורש, ומשטח Gemini מקורי ב- `/v1beta`. כל אינטגרציה מחוברת לצורה שהכלי שלו מצפה לו (מאומת במקור הפקודה):

| הִשׁתַלְבוּת                                                                    | בסיס URL כתוב | `/v1`?                                     |
| -------------------------------------------------------------------------- | ------------- | ------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | שׁוֹרֶשׁ          | אין — Cline מוסיף `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | שׁוֹרֶשׁ          | שום — אווז לא מצרף את השביל                |
| `setup-aider` (`OPENAI_API_BASE`)                                          | שׁוֹרֶשׁ          | אין — LiteLLM מוסיף `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | עם `/v1`      | כֵּן                                         |
| Crush, ספק `anthropic` בעבודת יד (`base_url`)                              | שׁוֹרֶשׁ          | אין — Crush מוסיף `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | עם `/v1`      | כֵּן                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | שׁוֹרֶשׁ          | אין קוד — Claude מוסיף `/v1/messages`      |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | עם `/v1`      | כֵּן                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | עם `/v1`      | כֵּן                                         |
| `setup-omp` (`providers.omniroute.baseUrl` ב `~/.omp/agent/models.yml`)    | עם `/v1`      | כֵּן                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | שׁוֹרֶשׁ          | לא — SDK מוסיף `/v1beta/models/…`          |
| `setup-5dive` (`ANTHROPIC_BASE_URL` בפרופיל האישור)                        | שׁוֹרֶשׁ          | אין קוד — Claude מוסיף `/v1/messages`      |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | עם `/v1`      | כן — WhyCodes הודעות `/chat/completions`   |

הערת Crush: ספק Crush מסוג `anthropic` (או `messages`) אינו מסיר `/v1` מה- `base_url` שלו, כך שבסיס URL שמסתיים ב- `/v1` הופך את Crush post `/v1/v1/messages`. OmniRoute משרת גם את הנתיב הכפול הזה (הוא נכתב מחדש ל- `/v1/messages`), אבל השורש URL הוא הצורה הנקייה. ספק `openai-compat` ש- `setup-crush` כותב הוא מסוג אחר ושומר על `/v1`.

---

## פורמט Anthropic Messages עבור ספקים מותאמים אישית

Cline, jcode ו- OpenCode יכולים גם לדבר עם OmniRoute בפורמט Anthropic Messages. שום פקודה `setup-*` לא כותבת את הטופס הזה, אז אתה מגדיר אותו ביד. שני כללים מכסים את כולם:

- **הבסיס URL חייב להסתיים ב- `/v1`.** לקוחות אלה מוסיפים `/messages` לבסיס URL, ו- OmniRoute משרת את `/v1/messages` בלבד. אין לו מסלול `/messages` חשוף או שכתוב, אז `http://localhost:20128` בלי `/v1` לא עובד.
- **שלח את מפתח OmniRoute בתור `x-api-key`** יחד עם הכותרת `anthropic-version`. כל שלושת הלקוחות שולחים את שניהם. גם `Authorization: Bearer` מתקבל.

| לָקוּחַ             | איפה להגדיר את זה                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` של ספק `anthropic` (ראה להלן)                        |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, מצב מפתח API (כניסה של OAuth מתעלמת ממנו) |
| OpenCode 2.4.5   | `options.baseURL` של ספק המשתמש ב- `@ai-sdk/anthropic` (ראה להלן)                         |

**Cline.** `cline auth` דוחה `--baseurl` עבור ספק `anthropic`, אז כתוב את URL הבסיסי לקובץ `settings/providers.json` בספריית הנתונים Cline. השאר ספקים אחרים כבר בקובץ:

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your OmniRoute key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<OmniRoute model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

עבור Cline הנתיב תואם OpenAI שנכתב על ידי `setup-cline` נשאר ברירת המחדל. השתמש בטופס שלמעלה רק כאשר אתה רוצה את פורמט ההודעות.

**jcode.** במצב API-key jcode מפרסם ל- `$ANTHROPIC_BASE_URL/messages` עם `x-api-key` ו- `anthropic-version`. הגדר את המפתח כמו ש-jcode מצפה עבור מפתח Anthropic API (המשתנה `ANTHROPIC_API_KEY` ) ושם את מפתח OmniRoute. אם `ANTHROPIC_AUTH_TOKEN` מוגדר, jcode משתמש בערך זה במקום ושולח אותו בתור `Authorization: Bearer`.

**OpenCode.** הוסף ספק שני ליד זה ש- `setup-opencode` כותב. שמור את הפניה `{env:OMNIROUTE_API_KEY}` כך שהמפתח יישאר מחוץ לקובץ:

```json
{
  "provider": {
    "omniroute-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "OmniRoute (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": { "<OmniRoute model id or combo>": { "name": "<OmniRoute model id or combo>" } }
    }
  }
}
```

OpenCode מסיר `/` נגרר מהבסיס URL ומוסיף `/messages`. זה לא מוסיף `/v1`, אז כתוב את זה בעצמך. בחר את הדגם עם `opencode -m omniroute-anthropic/<model>`.

---

## שמירה על מחלקות מקומיות בעדכון: `--include=optional`

כאשר אתה מעדכן עם `omniroute update` (לאחר אישור, או עם `--apply`), OmniRoute מריץ את ההתקנה עם `--include=optional` אפוי ב:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

זֶהוּ** לֹא** דגל שאתה מעביר ל- `omniroute update` — הוא מוחל תמיד על ידי המעדכן. זה מבטיח שה- `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, מחסנית LLMLingua SLM ) תשרוד את העדכון גם אם תצורת ה-npm שלך מוגדרת `omit=optional`, שאחרת תפיל בשקט את הכריכה המקורית של SQLite ו-OS-keyring. לתצוגה מקדימה של הפקודה המדויקת מבלי להחיל:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

דגלים אחרים `omniroute update` (מאומת במקור): `--check` (יציאה 1 אם מיושן), `--apply` (התקן ללא הנחיה), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (ראה להלן).

### מתאושש מעדכון כושל: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (כבוי כברירת מחדל) מתקין את הגרסה החדשה המדויקת, ואם לא ניתן להוכיח שהיא תקינה, מחזיר את הגרסה הקודמת והנתונים שלה. כפתור העדכון של לוח המחוונים עושה את אותו הדבר כאשר דגל התכונה `MANAGED_UPDATE_ROLLBACK_ENABLED` פועל (ראה [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). עם האפשרות או הדגל כבוי, `omniroute update` ולוח המחוונים מתנהגים בדיוק כמו קודם.

**נתמך:** npm install גלובלי ב- Linux, הפועל כשירות מנוהל CLI (`omniroute serve --daemon`, קובץ ה-pid תחת `DATA_DIR/server/`).** לא נתמך** (העדכון שומר על הזרימה של היום, עם הודעה האומרת למה): Docker, Electron, Windows, התקנות מהמקור, מפקח החזית (`omniroute serve` ללא `--daemon`), ושירותים המופעלים על ידי systemd או pm2. מארח נתמך נדחה לפני שמשהו משתנה כאשר עדכון מנוהל אחר פועל או כאשר הדיסק אינו יכול להחזיק את תמונת המצב.

מה זה עושה, לפי הסדר:

1. טרום טיסה: בודק את החתך למעלה, את הגרסה המותקנת, את סביבת השירות (ספריית נתונים, יציאה, ללא TLS) ואת שטח הדיסק הפנוי.
2. מתחיל רכז מנותק שרץ מתוך עותק מחוץ לעץ החבילה, כי `npm install -g` מחליף את העץ הזה. זה לוקח מנעול בלעדי ומתעד את מצבו ב- `DATA_DIR/managed-update/<operation id>/state.json`.
3. עוצר את השירות, ואז מעתיק `DATA_DIR` (ללא `managed-update/`) ואת החבילה המותקנת לתוך ספריית הפעולה הזו.
4. מפעיל `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, מתחיל שוב את השירות וממתין עד 3 דקות למוכנות.
5. מוכנות פירושה תהליך שאינו אחד מהעצורים, גרסת היעד בדיסק, ו- `/api/health/ping` עונה 200 (הוא בודק SQLite). ה-200 של תהליך ישן אף פעם לא נחשבים.
6. אם זה נכשל, זה עוצר את המועמד, מעביר את הנתונים של המועמד ואת עץ החבילות שנכשל הצידה (`candidate-data/` ו- `<package>.failed-<id>`; הם נשמרים לאבחון, לעולם לא נמחקו), משחזר את תמונת המצב פעם אחת, מתחיל את הגרסה הקודמת ומוכיח שהיא מוכנה באותו אופן.

התוצאה היא אחת של `updated`, `rolled-back` (יציאה 1, הגרסה הקודמת פועלת שוב), `manual-recovery` (יציאה 1) או `unsupported`. לאחר `manual-recovery` תמונת המצב נשמרת והפקודה מדפיסה את השלבים; בקיצור: הפעל `omniroute stop`, הזיז הצידה את תוכן `DATA_DIR` הנוכחי (אל תמחק אותם), העתק `DATA_DIR/managed-update/<operation id>/data-snapshot/` בחזרה, התקן מחדש את הגרסה הקודמת במידת הצורך (`npm install -g omniroute@<previous>`), ואז `omniroute serve --daemon`. עותק של החבילה הקודמת נמצא ליד תמונת המצב (`previous-package/`). עם הצלחה ובחזרה נקייה מוסרים עותקי תמונת המצב; קובץ המצב, היומנים וחפצי הכשל שנשמרו נשארים.

גבולות שכדאי לדעת עליהם: השירות מושבת בזמן החלפת החבילה, והמועמד עונה לתעבורה אמיתית במהלך חלון המוכנות שלו. הפעלה של לוח המחוונים רואה הפסקה קצרה; הדף שומר על השלב האחרון הידוע וקורא את התוצאה הסופית לפי id (`GET /api/system/version?operationId=<id>`, management auth) ברגע שהשרת חוזר.

---

## Google Gemini CLI באמצעות `omniroute run gemini`

החוזה אומת מול `@google/gemini-cli` 0.50.0: כלי שורת הפקודה מכבד את
`GOOGLE_GEMINI_BASE_URL` ושולח `POST /v1beta/models/<model>:generateContent`
(וכן `:streamGenerateContent?alt=sse`) אליו — בדיוק ממשק Gemini המקורי של
OmniRoute (`/v1beta`). הפקודה `omniroute run gemini` מגדירה זאת באופן אוטומטי:

- `GOOGLE_GEMINI_BASE_URL` ← כתובת ה-URL הבסיסית הפעילה של OmniRoute (נתיב הבסיס, ללא `/v1`);
- `GEMINI_API_KEY` ← פרטי האימות של OmniRoute לאחר פתרונם (אפשרות/סביבה/הקשר);
- **`GEMINI_CLI_HOME` זמני ומבודד** שקובץ ה-`.gemini/settings.json` שלו
  בוחר באימות `gemini-api-key`, כך שהפעלת Google OAuth שמורה (Code Assist)
  לעולם לא תדרוס הפעלה שמופנית אל OmniRoute — והוא מוסר לאחר היציאה;
- **היגיינת סביבה**: מסביבת תהליך הבן מוסרים `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` ו-`GOOGLE_GENAI_USE_GCA` (שהיו מפנים מחדש את
  האימות אל Vertex/Code Assist), ו-`GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  מוגדר כאמצעי גיבוי נוסף — יעדי `run` האחרים מקבלים את אותו
  טיפול עבור המשתנים המתנגשים שלהם;
- הזרקת `--model <id>` מתוך `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

מנגנון האמון בסביבת העבודה של Gemini עדיין חל במצב ללא ממשק משתמש — העבירו
`--skip-trust` (או אשרו אמון בתיקייה באופן אינטראקטיבי) בעצמכם; המפעיל
בכוונה אינו עוקף אותו. מפעיל זה נפרד מ**רישום ה-ACP**
(`src/lib/acp/registry.ts`, `gemini --acp`), שנותר אינטגרציית
פרוטוקול הסוכנים עבור `/dashboard/acp-agents`.

---

## עדכן Antigravity CLI מותקן

במכונה שבה אתה מפעיל Antigravity CLI, השתמש ב:

```bash
omniroute runtime update-agy
agy --version
```

הפקודה מוצאת `agy` ב- PATH של הטרמינל שלך (`agy.exe` on Windows) ומפעילה [את העדכון המקורי](https://antigravity.google/docs/cli/reference#command-line-subcommands) של Google. המעדכן בוחר את המהדורה החדשה ביותר ומדווח על התוצאה בטרמינל שלך. הוא צריך גישה לרשת ל- Google והרשאת כתיבה עבור ההתקנה. הגדר `HTTPS_PROXY` בטרמינל שלך לפני הפעלת הפקודה אם הרשת שלך דורשת פרוקסי. הפעל מחדש את כל הפעלות Antigravity הפועלות לאחר השלמת עדכון.

---

## רתמת DeepSeek (`dsh`) ביד

`omniroute launch deepseek` מגדיר את רתמת DeepSeek להפעלה אחת מבלי לגעת בקבצים שלך (ראה [LAUNCH.md](./LAUNCH.md) ). כדי להשתמש בהגדרה מתמשכת במקום זאת, כוון את הרתמה אל OmniRoute בעצמך. אין פקודת `setup-*` ואין כרטיס לוח מחוונים עבורו.

DeepSeek Harness מדבר עם DeepSeek Messages API (פורמט Anthropic Messages) ומפרסם ל- `<base>/v1/messages`. OmniRoute משרת את המסלול הזה.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **בסיס URL.** השתמש בשורש OmniRoute ללא `/v1`, כמו לעיל. הרתמה מוסיפה `/v1/messages`. הוא עושה שימוש חוזר בקטע `/v1` סופי מדויק, אז `http://127.0.0.1:20128/v1` נותן את אותו URL. כל קידומת נתיב אחרת נשארת לפני `/v1/messages`: `http://host/api` posts to `/api/v1/messages`. הערך חייב להיות HTTP(S) URL ללא אישורים, שאילתה או קטע.
- **איפה זה נקרא.** הרתמה קוראת את המשתנה הזה מהסביבה שמתחילה `dsh` או מ- `$DSH_HOME/.env`. מתעלמים מ- `.env` בספריית פרויקטים בכוונה.
- **מַפְתֵחַ.** `DEEPSEEK_API_KEY` נשלח כ- `x-api-key` יחד עם `anthropic-version`. OmniRoute מקבל את הצמד הזה כמפתח API, אז שימו שם מפתח OmniRoute.
- **רשימת דגמים.** הרתמה מבקשת `/models` רק על המוצא הרשמי DeepSeek. דרך OmniRoute זה לא מפרט דגמים, אז הכריז על אלה שאתה רוצה בערך `llm-deepseek` של `$DSH_HOME/profiles/<profile>/cordis.patch.yml` וציין מחדש את השדות שאתה שומר:

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <OmniRoute model id>
          name: <label>
          contextWindow: <tokens>
  ```

  החלפת `models` מחליפה את כל הרשימה. מזהה הדגם עובר ל- OmniRoute ללא שינוי.

- **מזהה הפעלה.** הרתמה שולחת את מזהה ההפעלה שלה ב- `x-deepseek-harness-session-id`. OmniRoute לא קורא את הכותרת הזו, כך שהצמדת חשבון לפי הפעלה נופלת בחזרה להודעה הראשונה של השיחה.

---

## ניקוי עשן אמיתי (הצטרפות)

רגרסיה דטרמיניסטית של תוכנית השקה פועלת ב- CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). כדי לאמת את הקבצים הבינאריים REAL מול שרת REAL OmniRoute, קיימת רתמה להצטרפות ב- `tests/integration/upstream-cli-smoke.int.test.ts`. הוא אף פעם לא פועל אוטומטית (כל בדיקת משנה מדלגת אלא אם כן `RUN_CLI_SMOKE=1`), מעביר את האישור על ידי env-var NAME (לעולם לא לפי ערך), עורך מחרוזות בצורת מפתח מכל פלט מוקלט, מדלג על יעדים שהבינארי שלהם אינו מותקן, ומסווג כשלים כ-author/upstream/config במקום בוליאני חשוף:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

אופציונלי: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` מגביל את הסוויפ; `OMNIROUTE_SMOKE_TIMEOUT_MS` עוקף את פסק הזמן של 120 שניות לכל יעד.

---

## נתק, חבר מחדש או הסר התקנה

`omniroute config disconnect <tool>` מוציא OmniRoute מתוך Claude Code (`claude`) או Codex (`codex`). כאשר קיים גיבוי מלפני OmniRoute, הוא מחזיר את הערכים שהיו להגדרות האלה שם. ה- Codex `OPENAI_API_KEY` ב- `~/.codex/auth.json` הוא היוצא מן הכלל: הוא מוסר רק, לעולם לא שוחזר, אז החזר את המפתח שלך בעצמך אם היה לך אחד. `omniroute config reconnect <tool>` מעתיק את הגדרות OmniRoute בחזרה מהגיבוי החדש ביותר שצולם בזמן שהכלי היה מחובר. שניהם עובדים עם OmniRoute stop: הם עורכים את הקבצים של הכלי ומשתמשים מחדש בגיבויים ב- `<DATA_DIR>/backups/<tool>/`. ראה [כאשר OmniRoute עצמו אינו ניתן להשגה](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

קוד Claude נחשב כמחובר ל- OmniRoute כאשר `env.ANTHROPIC_BASE_URL` שלו הוא כתובת localhost ביציאה של OmniRoute, או URL OmniRoute כתב שם בעצמו: לוח המחוונים Apply ו- `omniroute config set claude` מתעדים כל URL שהם כותבים ב- `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. כל URL אחר הוא ספק משלך, ש- `disconnect` משחזר ו- `reconnect` מחליף. כרטיס לוח המחוונים משתמש באותה בדיקה. שלט או מנהרת URL שהקלדת ב- `settings.json` ביד סופרת ברגע שתחיל אותו מ- OmniRoute.

`omniroute uninstall` מסיר את חבילת npm העולמית ושומר על ספריית הנתונים. `omniroute uninstall --full` גם מוחק את ספריית הנתונים, לאחר העתקת גיבויי תצורת הלקוח ממנה. עיין [במדריך הסרת ההתקנה](./UNINSTALL.md).

## ראה גם

- [תצורת Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — המדריך העמוק יותר של קוד Claude
- [תצורת Codex CLI](./CODEX-CLI-CONFIGURATION.md) — הגדרת הבסיס החד-פעמית `[model_providers.omniroute]`
- הקשרים [של מצב מרוחק](./REMOTE-MODE.md) —, אסימוני גישה בהיקף, הפעלת שרת מרוחק
- [CLI Tools עיין ב-](../reference/CLI-TOOLS.md) — לקטלוג המלא של כלים נתמכים דפי לוח המחוונים +
- [מדריך ההתקנה](./SETUP_GUIDE.md) — שיטות התקנת והפעלה ראשונה
- [זיקה להפעלה](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` שומר חשבון אחד לכל הפעלה עבור כל ספק, כולל Qoder; ברירת המחדל `0` משאיר אותו כבוי
- [הסר את ההתקנה של Guide](./UNINSTALL.md) — החזר את תצורת הלקוח והסר את OmniRoute
