# CLI Integrations (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

За дељени извршни манифест, ограничена дечија окружења и трајно подешавање Gemini, погледајте [уговоре о покретању CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute испоручује породицу `setup-*` команди које конфигуришу кодирање CLI (Codex, Claude Code, OpenCode, Cline, …) да користи OmniRoute као свој позадински — тако да алатка разговара са** један** крајња тачка и OmniRoute руте до правог провајдера са аутоматским враћањем. Команде за подешавање користе ваш активни локални или удаљени OmniRoute контекст и конфигуришу алатку** твој** машина. Рецепти засновани на каталогу преузимају моделе са сервера; рецепти са једним моделом прихватају `--model` или упит за модел ID. Кључ API је референциран променљивом окружења где год да га алат подржава. Команде које постоје у фајлу локалног окружења за алате су наведене у наставку.

Каталог и команде за аутоматизацију покривају различите скупове алата:

| Површина                       | Цоунт | Шта то значи                                                                    |
| ------------------------------ | ----- | ------------------------------------------------------------------------------- |
| Каталог алата                  | 39    | Документовани алати и агенти за кодирање, укључујући ручне и IDE интеграције    |
| `omniroute run <target>`       | 8     | Покрените адаптере који обезбеђују крајњу тачку циља, акредитиве и модел        |
| `omniroute configure <target>` | 12    | Интерактивни рецепти за конфигурацију подржани `setup-*` командама              |
| `setup-*` цоммандс             | 16    | Регистроване команде за подешавање, укључујући подешавање guided/manual едитора |

Бројеви одражавају [манифест алата](../../config/cli-tools-manifest.json) и [регистар команди](../../bin/cli/commands/registry.mjs) на дан 2026-11-17. Унос у каталогу не подразумева адаптер за покретање. Погледајте [каталог CLI алата](../reference/CLI-TOOLS.md) за комплетан инвентар.

Такође постоји генерички покретач — `omniroute run <target>` — покреће `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` или `omp` са уметнутим правим енв, без писања било какве конфигурације. Циљеви и њихови алиаси потичу из канонског манифеста `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), а `omniroute completion` нуди исте циљне речи изведене из манифеста. `omniroute launch <tool>` покреће подржани алат за кодирање са токеном сесије по покретању и листом модела направљеном од провајдера које сте повезали, и аутоматски покреће локални мрежни пролаз када се ниједан не покрене (погледајте [LAUNCH.md](./LAUNCH.md) ). Застарели покретачи по алату — `omniroute launch` без назива алата (Claude Code) и `omniroute launch-codex` (Codex) — остају доступни.

Укључивање провајдера је доступно из истог local/remote контекста. АПИ-фирст команде у наставку држе аутентификацију управљања одвојеном од акредитива добављача и никада не штампају акредитив у структурираном излазу:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

За скрипте, радије `--credential-stdin` или `--credential-env`; `--credential` је задржан за контролисану локалну употребу. `providers remove` захтева `--yes` на неинтерактивном терминалу, а свих пет команди поштују активни контекст или глобалне опције `--base-url`/`--api-key`.

Селектори провајдера одбијају двосмислене ID префиксе, имена или имена провајдера; користите пуну везу ID када се неколико веза подудара. Команде за креирање и уређивање поново читају сачувану везу, а уклањање потврђује да више није читљива. Увоз прескаче постојећи provider/name пар. Увезени уноси не могу надјачати крајњу тачку управљања, контекст или управљачке акредитиве достављене CLI.

За једнократно, руком писано основно подешавање две најбогатије интеграције, погледајте детаљне информације по алату:

- [Claude Code конфигурација](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI конфигурација](./CODEX-CLI-CONFIGURATION.md)
- [Ремоте Моде](./REMOTE-MODE.md) — управља удаљеним OmniRoute (VPS / Таилнет) са вашег лаптопа
- [VS Цоде Copilot Цхат](./VSCODE-COPILOT.md) — екстензија OmniCopilot ; такође може да покрене ове `setup-*` команде за вас из уређивача

---

## Главни сто

Свака команда поштује** активни контекст** (подешено са `omniroute connect`, погледајте [Ремоте Моде](./REMOTE-MODE.md) ) или експлицитне `--remote <url> --api-key <key>` заставице. „Локално против удаљено“ испод значи: без ознака циља `http://localhost:20128`; са `--remote` (или активним удаљеним контекстом) конфигурише тај сервер као позадину и пише конфигурацију локално. Рецепти засновани на каталогу такође преузимају моделе са тог сервера.

| Цомманд                    | Алат                                  | Шта пише                                                                                                                                                       | Кључне заставице                                                                                                                           | Локално против удаљеног |
| -------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                      | `~/.codex/<name>.config.toml` — један профил по компатибилном текстуалном моделу (`codex --profile <name>`)                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | И једно и друго         |
| `omniroute setup-claude`   | Claude Code                           | `~/.claude/profiles/<name>/settings.json` — један профил по моделу који се подудара (`CLAUDE_CONFIG_DIR`)                                                      | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | И једно и друго         |
| `omniroute setup-opencode` | OpenCode (компатибилно са опенаи)     | `~/.config/opencode/opencode.json` — `omniroute` провајдер са сваким моделом каталога (`opencode -m omniroute/<model>`)                                        | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | И једно и друго         |
| `omniroute setup-cline`    | Cline                                 | `~/.cline/data/{globalState,secrets}.json` (CLI режим) + штампа поставке проширења кода VS                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | И једно и друго         |
| `omniroute setup-kilo`     | Кило Цоде                             | `~/.local/share/kilo/auth.json` (CLI) + спаја `kilocode.*` у VS код `settings.json` ако постоји                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | И једно и друго         |
| `omniroute setup-continue` | Настави / `cn` CLI                    | `~/.continue/config.yaml` — `provider: openai` модели, кључ преко `${{ secrets.OMNIROUTE_API_KEY }}`                                                           | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | И једно и друго         |
| `omniroute setup-cursor`   | Cursor                                | Ништа — штампа кораке у апликацији (Cursor конфигурација је непрозирна SQLite)                                                                                 | `--remote` `--api-key` `--only` `--port`                                                                                                   | И једно и друго         |
| `omniroute setup-roo`      | Роо Цоде                              | `~/.omniroute/roo-settings.json` (импорт доц) + поставља `roo-cline.autoImportSettingsPath` ако постоји VS код `settings.json`                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | И једно и друго         |
| `omniroute setup-crush`    | Crush                                 | `~/.config/crush/crush.json` — `openai-compat` провајдер, кључ преко `$OMNIROUTE_API_KEY`                                                                      | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | И једно и друго         |
| `omniroute setup-zed`      | Zed                                   | `~/.config/zed/settings.json` — `openai_compatible.omniroute` провајдер (≤ 25 модела са могућношћу алата), кључ преко `$OMNIROUTE_API_KEY`                     | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | И једно и друго         |
| `omniroute setup-goose`    | Гуска                                 | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + штампа енв рецепт                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | И једно и друго         |
| `omniroute setup-aider`    | Аидер                                 | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + штампа енв рецепт                                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | И једно и друго         |
| `omniroute setup-qwen`     | Qwen Цоде                             | `~/.qwen/settings.json` — В4 `modelProviders.openai` низ + `OMNIROUTE_API_KEY` у `~/.qwen/.env`                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | И једно и друго         |
| `omniroute setup-gemini`   | Gemini CLI (матични Gemini API)       | избор и модел `~/.gemini/settings.json` — ; `~/.gemini/.env` — кључ, корен сервера и Gemini окружење                                                           | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | И једно и друго         |
| `omniroute setup-5dive`    | 5 зарона (флота агената)              | Ништа под `$HOME` — не пише 5 диве** аутх профил** (`/var/lib/5dive/auth-profiles/<name>/`) преко `5dive agent auth set`; само роот, ради на хосту флоте       | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | И једно и друго         |
| `omniroute setup-whycodes` | WhyCodes                              | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); путања је `$WHYCODES_HOME/config.toml` или `~/.whycodes/config.toml`                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | И једно и друго         |
| `omniroute setup-omp`      | Ох мој Пи (`omp`)                     | `~/.omp/agent/models.yml` (`providers.omniroute`, кључ преко енв-вар NAME) + опционо `modelRoles` се спаја у `~/.omp/agent/config.yml`                         | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | И једно и друго         |
| `omniroute run <target>`   | Покретање времена рада (генерично)    | Ништа — не покреће `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` са правим енв и аргс; Qwen и Gemini користе привремени изоловани дом | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | И једно и друго         |
| `omniroute launch`         | Claude Code                           | Ништа — ствара `claude` са убризганим `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | И једно и друго         |
| `omniroute launch <tool>`  | Било који алат који се може покренути | Ништа у вашој сопственој конфигурацији: конфигурација по покретању у приватном привременом директоријуму, токен сесије                                         | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | И једно и друго         |
| `omniroute launch-codex`   | OpenAI Codex CLI                      | Ништа — покреће `codex` са `omniroute` провајдером убаченим преко `-c` заставица                                                                               | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | И једно и друго         |

Напомене о заставама (проверено у извору команде):

- `--remote <url>` — користи удаљени OmniRoute (замењује `--port` и активни контекст). `--api-key <key>` даје акредитиве за тај сервер (подразумевано је `OMNIROUTE_API_KEY` енв вар, или активни токен контекста).
- `--only <patterns>` — поднизови раздвојени зарезима; задржи само модел IDs који се подудара (нпр. `--only glm,kimi`). Доступно на `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — штампа тачно оно што би било написано без додиривања система датотека. Доступно на свакој `setup-*` команди** осим** `setup-cursor` (који никада не пише датотеку).
- `--model <id>` — је потребан (или изабран интерактивно) за алате који немају аутоматско откривање модела: Cline, Кило, Роо, Гоосе, Qwen, Gemini, Аидер, 5диве, WhyCodes. Ови алати такође прихватају `--yes` за неинтерактивна покретања (што онда захтева `--model`). `setup-opencode` узима `--model` да постави подразумевани модел највишег нивоа. `setup-omp` има аутоматско откривање модела, тако да није потребна никаква заставица: `--model` закачује `default` улогу и `--role <name>=<id[:thinking]>` (поновљив или `--roles-all`) спаја пинове по улози у `modelRoles`; `@alias` вредности су наведене у писаном YAML.
- `--model <id>` на `omniroute run` прати ожичење манифеста по мети (`bin/cli/cli-manifest.mjs`):** помагач** прима `--model openai/<id>`, и** опенцоде** и** омп** примити `--model omniroute/<id>` (префикс се додаје само када га ид већ не носи);** квен** и** близанци** примите ид дословно;** цлауде** добија преко `ANTHROPIC_MODEL`,** гуска** преко `GOOSE_MODEL`,** зашто кодови** преко `-P omniroute -m <id>` и** кодекс** преко `-c model_providers.omniroute.*` аргс.**Qwen је једини циљ за покретање који тешко захтева `--model`** — `omniroute run qwen` без њега излази из `2` са експлицитном грешком.
- `--port <port>` — локални OmniRoute порт (подразумевано `20128`, игнорисано када је `--remote` подешен). Присутно на свим `setup-*` и оба покретача.
- `omniroute run` излазни кодови: сопствени излазни код детета CLI се преноси дословно; `2` = неважећи аргументи (неподржани циљ, недостаје потребан `--model`, чувар контејнера); `127` = циљни бинарни фајл није у `PATH`; `130`/`143`/`129` када се лансирање заврши са `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = други неуспех покретања током извршавања.
- Два покретача (`launch`, `launch-codex`) прихватају `--profile <name>` да изаберу профил који је написао `setup-claude` / `setup-codex`, плус пролазне аргументе за основни бинарни `claude` / `codex`.

Интерактивни бирач такође деле рецепти за подешавање:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` тренутно делегира тестиране рецепте за `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` и `omp`. Уноси каталога само за ИДЕ, MITM и само за водич остају експлицитни `setup-*` /manual токови и нису представљени као циљеви за покретање.

> `setup-opencode` је** лагани опенаи компатибилни** OpenCode интеграција. Постоји и богатија интеграција додатака — `omniroute setup opencode` — која инсталира `@omniroute/opencode-plugin`. То су различите команде; горња табела документи `setup-opencode`.
>
> Додатак долази у два пакета, један за OpenCode мајор, јер два учитавача очекују различите улазне тачке: `@omniroute/opencode-plugin` за OpenCode в1 и `@omniroute/opencode-plugin-v2` за OpenCode в2. В2 пакет је нов (`0.1.0`) и прати уговор о хосту који се још увек креће, тако да чита OpenCode семе облика у нацрт каталога уместо да га претпоставља. Инсталирајте га додавањем `plugins` уноса у `opencode.json`; `omniroute setup opencode` и даље инсталира в1 пакет. Опције и редослед тражења акредитива налазе се у пакету README.

---

## OpenCode 2.к: подешавања компатибилности модела

OpenCode 2.к (проверено у 2.4.5) чита опциони `compatibility` блок на сваком моделу. То говори OpenCode о необичностима API а иза тог модела. `setup-opencode` не пише ништа. Блок постоји само у 2.к `providers` мапи. `provider` унос који `setup-opencode` пише нема `compatibility` поље на својим моделима, па додајте другог провајдера под новим ИД-ом, као што је `omniroute-compat`.

| Подешавање                            | Подесите га за                                                                                  | Шта OmniRoute ради са тим                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Модели размишљања којима је потребно њихово резоновање послати назад, као што су DeepSeek, Kimi | OpenCode шаље поље за образложење сваке раније поруке помоћника. Ово такође укључује `requireReasoning`, који OpenCode већ укључује за ИД- DeepSeek модела. OmniRoute задржава `reasoning_content` на ранијим окретима за позивање алата за провајдере којима је то потребно.                                                                  |
| `supportsPromptCacheKey: true`        | Модели чије узводно прихватање `prompt_cache_key`                                               | OpenCode затим шаље стабилан `prompt_cache_key`. OmniRoute чува кључ који је клијент послао уместо да прави сопствени, користи га као афинитетни кључ када комбинација наређује циљеве за поготке у кеш меморији и чува га у телу ОпенАИ формата. Испушта кључ за NVIDIA NIM. Оставите га неподешеним када узводно одбаци непозната поља тела. |

`cacheFormat` нема ефекта за Claude моделе које опслужује OmniRoute у подразумеваном режиму. OmniRoute поставља сопствене тачке прекида кеша на Claude захтеве и одбацује `cache_control` маркере које OpenCode додаје, јер на циљевима Цлауде формата задржава клијентске маркере само за Claude Code (и за експлицитне маркере на DigitalOcean циљевима). Циљеви који прихватају маркере у ОпенАИ формату, као што су модели Бедроцк и OpenRouter `anthropic/*`, чувају маркере сваког клијента.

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

Користите ИД-ове модела из `/v1/models`. Изаберите један са `opencode -m omniroute-compat/<model id>`. Погледајте [Реасонинг Реплаи Цацхе](../routing/REASONING_REPLAY.md) да бисте сазнали како OmniRoute враћа разлоге које је клијент одбацио.

---

## OpenCode 2.к: Gemini модели и `google` провајдер

OmniRoute служи Gemini генерише API под `/v1beta/models/<model>:generateContent` и `:streamGenerateContent`. Нема `/v1beta/interactions` руту: захтев тамо одговара `404` са кодом `unknown_route`.

У OpenCode 2.к, `google` провајдер може да користи било који од ова два APIs. OpenCode бира један из свог каталога модела, а `baseURL` који поставите не мења тај избор. За модел који каталог означава за Интеракције API, `google` провајдер са `settings.baseURL` постављеним на OmniRoute позива руту која недостаје и не успева са `404`.

Да бисте користили такав модел, немојте постављати `baseURL` `google` провајдера. Уместо тога, додајте ОпенАИ компатибилан провајдер, у истом облику као `omniroute-compat` у одељку изнад: пакет `@opencode/ai/providers/openai-compatible` и `baseURL` `http://localhost:20128/v1`. Користите ИД модела из `/v1/models` и изаберите га помоћу `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` већ пише ОпенАИ компатибилан провајдер, тако да нема овај проблем.

---

## Локална употреба

Када OmniRoute ради на `localhost:20128`, само покрените команду за подешавање за свој алат. Каталог се преузима са локалног сервера.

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

Покрените без писања било какве конфигурације (само енв-ињецтион):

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

## Даљинско коришћење

Усмерите било коју команду за подешавање на удаљени OmniRoute помоћу `--remote` + `--api-key`. Каталог се преузима са даљинског; конфигурација је написана на вашој локалној машини.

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

Уместо да сваки пут преносите `--remote`/`--api-key`, пријавите се једном и пустите** активни контекст** доставите их аутоматски:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Погледајте [Ремоте Моде](./REMOTE-MODE.md) за контексте, опсеге и управљање токенима.

---

## Флота 5 ронилачких агената

[5диве](https://5dive.ai) покреће флоту дуготрајних агената за кодирање, од којих је сваки системска јединица под сопственим Уник корисником. Сама CLI није кодирање, тако да `omniroute run` не може ништа да покрене — `5dive` је** само за конфигурисање** циљ.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Оба облика пишу једно 5 зарона** аутх профил** , и свако `claude` седиште везано за тај профил затим разговара са OmniRoute. Три ствари су специфичне за овај циљ:

- **Покреће се на хосту флоте, као роот.** Глаголи 5диве делују на локалне системске јединице и државни дир у власништву корена; нема даљинског режима. Рецепт се поново извршава кроз `sudo` када већ није роот (`--no-sudo` то искључује и уместо тога штампа команду).
- **Крајња тачка мора бити `https://` осим ако није петља.** Агентов API кључ користи тај URL на сваки захтев, а 5диве одбија крајњу тачку ван оквира отвореног текста. Приватна LAN адреса није изузетак.
- **Игла сваког седишта има предност у односу на профил.** Профил носи `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, али седиште које је и даље закачено за ИД стандардног модела не успева у првом окрету са _"Постоји проблем са изабраним моделом"_. Прођите `--agent <name>` (поновљиво) да бисте закачили и седишта; рецепт штампа команду када то не урадите.

API кључ се предаје 5 зарону** стдин** (`--api-key=-`), тако да се никада не појављује у `ps` излазу.

Усмеравање профила на OmniRoute** цомбо** а не један модел је оно што добија прелазак на грешку добављача флоте: када је примарна крајња тачка тешко пала усред покретања снимљеног на [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), агент је завршио своје преостале кораке на резервном и никада није испливао на површину.

---

## Qoder CLI као прилагођени провајдер (ручно)

Qoder CLI (`qodercli`) може да шаље своје захтеве до ОпенАИ компатибилне крајње тачке коју декларишете као прилагођеног добављача. Не постоји `setup-*` наредба нити картица за контролну таблу, тако да сами уређујете датотеку за подешавања. Овај одељак говори о Qoder CLI као клијенту OmniRoute. Qoder провајдер којег OmniRoute позива описан је у [Водичу за провајдере](../getting-started/PROVIDERS-GUIDE.md).

Додајте провајдера у `~/.qoder/settings.json` и задржите кључеве који су већ тамо:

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

Затим извезите кључ и изаберите модел помоћу `-m <provider id>/<model id>`. Додајте `-p` за једнократну вожњу:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Басе URL.** Користите OpenAI образац са `/v1`, као горе. Qoder додаје `/chat/completions` путањи `baseUrl`. Вредност мора бити HTTP(С) URL без акредитива, упита или фрагмента.
- **Кључ.** `apiKey` је неопходан, а клијент препоручује референцу окружења као што је `$OMNIROUTE_API_KEY` како би кључ остао ван датотеке. Пошаљите га као токен носиоца (`authType: "bearer"`, подразумевано).
- **ИД добављача и кључ модела.** ИД (`omniroute` изнад) почиње словом или цифром и садржи само слова, цифре, тачку, доњу црту и цртицу. `qoder` и `qwen-subscription` су резервисани. Qoder дели `-m` вредност на првом `/`: леви део бира провајдера а десни део је ид модела, тако да `-m omniroute/glm/glm-5.2` бира модел `glm/glm-5.2`.
- **Контекстни прозор.** Модел без уноса `models` добија клијентове конзервативне подразумеване вредности. Наведите сваки модел који користите и подесите `contextWindow` на његов `context_length` из `GET /v1/models`.
- **Захтев за налог.** Qoder дозвољава да се прилагођени модел провајдера покреће само за пријављен налог који има прекидач функција `allow_byok` на нивоу 2 или вишем. Остали налози и налози услуга се одбијају пре него што било који захтев стигне до OmniRoute. Прилагођени провајдери су такође искључени у `--bare` -у. Ово се чита из извора клијента и није тестирано са живим налогом.

---

## Основне URL конвенције (који алати желе `/v1`)

OmniRoute излаже OpenAI површину на `/v1`, Anthropic површину у корену и изворну Gemini површину на `/v1beta`. Свака интеграција је повезана са формом коју њен алат очекује (проверено у извору команде):

| Интеграција                                                                | База URL написана | `/v1`?                                             |
| -------------------------------------------------------------------------- | ----------------- | -------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | корен             | Ниједан — Cline не додаје `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | корен             | Нема — Гуска не додаје путању                      |
| `setup-aider` (`OPENAI_API_BASE`)                                          | корен             | Ниједан — LiteLLM не додаје `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | са `/v1`          | Да                                                 |
| Црусх, ручно рађени `anthropic` провајдер (`base_url`)                     | корен             | Ниједан — Црусх не додаје `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | са `/v1`          | Да                                                 |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | корен             | Нема — Claude кода који додаје `/v1/messages`      |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | са `/v1`          | Да                                                 |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | са `/v1`          | Да                                                 |
| `setup-omp` (`providers.omniroute.baseUrl` у `~/.omp/agent/models.yml`)    | са `/v1`          | Да                                                 |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | корен             | Не — SDK додаје `/v1beta/models/…`                 |
| `setup-5dive` (`ANTHROPIC_BASE_URL` у аутх профилу)                        | корен             | Нема — Claude кода који додаје `/v1/messages`      |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | са `/v1`          | Да — WhyCodes постови `/chat/completions`          |

Напомена: Црусх провајдер типа `anthropic` (или `messages`) не уклања `/v1` из свог `base_url`, тако да база URL која се завршава на `/v1` чини Црусх пост `/v1/v1/messages`. OmniRoute такође служи тој двострукој путањи (преписан је у `/v1/messages`), али корен URL је чиста форма. `openai-compat` провајдер који `setup-crush` пише је другог типа и чува `/v1`.

---

## Anthropic формат порука за прилагођене провајдере

Cline, јцоде и OpenCode такође могу разговарати са OmniRoute у формату Anthropic порука. Ниједна `setup-*` команда не пише овај образац, тако да га постављате ручно. Два правила покривају све њих:

- **Основа URL мора да се завршава на `/v1`.** Ови клијенти додају `/messages` бази URL, а OmniRoute служи само `/v1/messages`. Нема голу `/messages` руту или преписивање, тако да `http://localhost:20128` без `/v1` не ради.
- **Пошаљите кључ OmniRoute као `x-api-key`** заједно са `anthropic-version` заглављем. Сва три клијента шаљу оба. `Authorization: Bearer` је такође прихваћен.

| Клијент          | Где га поставити                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` `anthropic` провајдера (погледајте доле)                |
| јцоде            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, режим АПИ кључа ( OAuth пријава игнорише га) |
| OpenCode 2.4.5   | `options.baseURL` провајдера који користи `@ai-sdk/anthropic` (погледајте доле)              |

**Cline.** `cline auth` одбија `--baseurl` за `anthropic` провајдера, па упишите основни URL у `settings/providers.json` датотеку у Cline директоријуму података. Држите све друге добављаче већ у датотеци:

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

За Cline ОпенАИ-компатибилна путања коју је написао `setup-cline` остаје подразумевана. Користите горњи образац само када желите формат порука.

**јцоде.** У режиму АПИ кључева јцоде објављује у `$ANTHROPIC_BASE_URL/messages` помоћу `x-api-key` и `anthropic-version`. Поставите кључ на начин на који јцоде очекује за Anthropic API кључ ( `ANTHROPIC_API_KEY` променљиву) и ставите OmniRoute кључ тамо. Ако је `ANTHROPIC_AUTH_TOKEN` подешен, јцоде користи ту вредност уместо тога и шаље је као `Authorization: Bearer`.

**OpenCode.** Додајте другог провајдера поред оног који `setup-opencode` пише. Задржите `{env:OMNIROUTE_API_KEY}` референцу тако да кључ остане изван датотеке:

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

OpenCode уклања задњи `/` из основе URL и додаје `/messages`. Не додаје `/v1`, па га напишите сами. Изаберите модел са `opencode -m omniroute-anthropic/<model>`.

---

## Одржавање изворних депс-а на ажурирању: `--include=optional`

Када ажурирате помоћу `omniroute update` (након потврде или са `--apply`), OmniRoute покреће инсталацију са `--include=optional` печеним у:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ово је** не** заставицу коју проследите `omniroute update` — увек примењује програм за ажурирање. То гарантује да ће `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM стек) преживети ажурирање чак и ако ваша нпм конфигурација има `omit=optional` сет, који би иначе тихо испустио изворни SQLite драјвер и везивање ОС-кеиринг-а. Да бисте прегледали тачну команду без примене:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Остале `omniroute update` заставице (проверено у извору): `--check` (излаз 1 ако је застарео), `--apply` (инсталирај без упита), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (погледајте доле).

### Опоравак од неуспелог ажурирања: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (подразумевано искључено) инсталира тачно нову верзију и, ако се не може доказати да је здрава, враћа претходну верзију и њене податке. Дугме за ажурирање контролне табле ради исто када је заставица функције `MANAGED_UPDATE_ROLLBACK_ENABLED` укључена (погледајте [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Са искљученом опцијом или заставицом, `omniroute update` и контролна табла се понашају као и раније.

**Подржано:** глобални npm install на Linux, који ради као услуга којом управља ЦЛИ (`omniroute serve --daemon`, пид датотека под `DATA_DIR/server/`).** Није подржано** (ажурирање задржава данашњи ток, са поруком која каже зашто): Docker, Electron, Windows, инсталира се из извора, супервизор у првом плану (`omniroute serve` без `--daemon`) и услуге које покреће системд или пм2. Подржани хост се одбија пре него што се било шта промени када је покренуто друго управљано ажурирање или када диск не може да задржи снимак.

Шта ради, редом:

1. Пре-флигхт: проверава пресек изнад, инсталирану верзију, сервисно окружење (директоријум података, порт, без TLS) и слободан простор на диску.
2. Покреће одвојени координатор који се покреће из копије изван стабла пакета, јер `npm install -g` замењује то стабло. Узима ексклузивно закључавање и бележи своје стање у `DATA_DIR/managed-update/<operation id>/state.json`.
3. Зауставља услугу, затим копира `DATA_DIR` (без `managed-update/`) и инсталирани пакет у тај оперативни директориј.
4. Покреће `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, поново покреће услугу и чека до 3 минута да буде спреман.
5. Спремност значи процес који није један од заустављених, циљна верзија на диску и `/api/health/ping` који одговара 200 (проверава SQLite). 200 старог процеса се никада не рачуна.
6. Ако то не успе, зауставља кандидата, помера податке кандидата и неуспело стабло пакета у страну (`candidate-data/` и `<package>.failed-<id>`; чувају се ради дијагнозе, никада се не бришу), враћа снимак једном, покреће претходну верзију и доказује да је спремна на исти начин.

Резултат је један од `updated`, `rolled-back` (излаз 1, претходна верзија се поново покреће), `manual-recovery` (излаз 1) или `unsupported`. Након `manual-recovery` снимак је сачуван и команда штампа кораке; укратко: покрените `omniroute stop`, померите тренутни `DATA_DIR` садржај у страну (немојте га брисати), копирајте `DATA_DIR/managed-update/<operation id>/data-snapshot/` назад, поново инсталирајте претходну верзију ако је потребно (`npm install -g omniroute@<previous>`), затим `omniroute serve --daemon`. Копија претходног пакета је поред снимка података (`previous-package/`). По успеху и при чистом враћању копије снимака се уклањају; датотека стања, евиденције и сачувани артефакти отказа остају.

Ограничења које треба знати: услуга не ради док је пакет замењен, а кандидат одговара на стварни саобраћај током периода спремности. У сесији контролне табле долази до кратког прекида рада; страница задржава последњу познату фазу и чита коначни резултат по ИД-у (`GET /api/system/version?operationId=<id>`, аутх за управљање) када се сервер врати.

---

## Google Gemini CLI putem `omniroute run gemini`

Ugovor verifikovan u odnosu na `@google/gemini-cli` 0.50.0: CLI poštuje
`GOOGLE_GEMINI_BASE_URL` i izdaje `POST /v1beta/models/<model>:generateContent`
(i `:streamGenerateContent?alt=sse`) prema njemu — tačno OmniRoute-ovoj nativnoj
Gemini površini (`/v1beta`). `omniroute run gemini` to povezuje automatski:

- `GOOGLE_GEMINI_BASE_URL` → aktivni OmniRoute bazni URL (root, bez `/v1`);
- `GEMINI_API_KEY` → razrešeni OmniRoute kredencijal (opcija/env/kontekst);
- **privremeni izolovani `GEMINI_CLI_HOME`** čiji `.gemini/settings.json`
  bira `gemini-api-key` autentifikaciju, tako da sačuvana Google OAuth sesija (Code Assist)
  nikada ne preglasi pokretanje usmereno kroz OmniRoute — uklanja se nakon izlaska;
- **higijena env promenljivih**: iz env-a podprocesa se čiste `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` i `GOOGLE_GENAI_USE_GCA` (koje bi preusmerile
  autentifikaciju na Vertex/Code Assist), a `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` je
  postavljen kao dodatna rezervna sigurnost — ostale `run` mete dobijaju isti
  tretman za svoje sopstvene konfliktne promenljive;
- ubacivanje `--model <id>` iz `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Gemini-jeva zaštita poverenja radnog prostora (workspace-trust guard) i dalje se primenjuje u headless modu — sami
prosledite `--skip-trust` (ili interaktivno potvrdite poverenje direktorijumu); pokretač
namerno ne zaobilazi ovu proveru. Ovaj pokretač je različit od **ACP
registracije** (`src/lib/acp/registry.ts`, `gemini --acp`), koja i dalje predstavlja
integraciju agent-protokola za `/dashboard/acp-agents`.

---

## Ажурирајте инсталирани Antigravity CLI

На машини на којој покрећете Antigravity CLI, користите:

```bash
omniroute runtime update-agy
agy --version
```

Команда проналази `agy` на PATH вашег терминала (`agy.exe` на Windows) и покреће [изворни програм за ажурирање](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Програм за ажурирање бира најновије издање и пријављује резултат на вашем терминалу. Потребан му је мрежни приступ Google у и дозвола за писање за инсталацију. Подесите `HTTPS_PROXY` у свом терминалу пре покретања команде ако ваша мрежа захтева прокси. Поново покрените све активне Antigravity сесије након што се ажурирање заврши.

---

## DeepSeek појас (`dsh`) ручно

`omniroute launch deepseek` конфигурише DeepSeek Харнесс за једну сесију без додиривања ваших датотека (погледајте [LAUNCH.md](./LAUNCH.md) ). Да бисте уместо тога користили трајно подешавање, сами усмерите појас на OmniRoute. Не постоји `setup-*` наредба нити картица за њу.

DeepSeek Харнесс разговара са DeepSeek порукама API (формат Anthropic порука) и објављује на `<base>/v1/messages`. OmniRoute служи том рутом.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Басе URL.** Користите OmniRoute роот без `/v1`, као што је горе наведено. Упртач додаје `/v1/messages`. Поново користи тачан коначни `/v1` сегмент, тако да `http://127.0.0.1:20128/v1` даје исти URL. Било који други префикс путање остаје испред `/v1/messages`: `http://host/api` поставља на `/api/v1/messages`. Вредност мора бити HTTP(С) URL без акредитива, упита или фрагмента.
- **Где се чита.** Каиш чита ту променљиву из окружења које почиње `dsh` или из `$DSH_HOME/.env`. `.env` у директоријуму пројекта се намерно игнорише.
- **Кључ.** `DEEPSEEK_API_KEY` се шаље као `x-api-key` заједно са `anthropic-version`. OmniRoute прихвата тај пар као API кључ, па ставите OmniRoute кључ тамо.
- **Листа модела.** Упртач тражи `/models` само на званичном DeepSeek пореклу. Преко OmniRoute не наводи моделе, па наведите оне које желите у `llm-deepseek` уносу `$DSH_HOME/profiles/<profile>/cordis.patch.yml` и поново наведите поља која чувате:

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

  Замена `models` замењује целу листу. ИД модела иде у OmniRoute непромењен.

- **ИД сесије.** Упртач шаље свој ИД сесије у `x-deepseek-harness-session-id`. OmniRoute не чита то заглавље, тако да се качење налога по сесији враћа на прву поруку разговора.

---

## Право чишћење дима (укључите се)

Детерминистичка регресија плана лансирања ради у CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Да бисте потврдили REAL бинарне датотеке у односу на REAL OmniRoute сервер, постоји опт-ин свежањ на `tests/integration/upstream-cli-smoke.int.test.ts`. Никада се не покреће аутоматски (сваки подтест се прескаче осим ако `RUN_CLI_SMOKE=1`), прослеђује акредитиве помоћу енв-вар NAME (никад по вредности), редигује низове у облику кључа из било ког снимљеног излаза, прескаче циљеве чији бинарни фајл није инсталиран и класификује грешке као аутх / упстреам / цонфиг уместо голог логичког:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Опционо: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` ограничава свееп; `OMNIROUTE_SMOKE_TIMEOUT_MS` замењује временско ограничење од 120 секунди по циљу.

---

## Искључите, поново повежите или деинсталирајте

`omniroute config disconnect <tool>` узима OmniRoute из Claude кода (`claude`) или Codex (`codex`). Када постоји резервна копија пре OmniRoute, она враћа вредности које су та подешавања тамо имала. Codex `OPENAI_API_KEY` у `~/.codex/auth.json` је изузетак: само се уклања, никада не враћа, па вратите сопствени кључ ако сте га имали. `omniroute config reconnect <tool>` копира OmniRoute подешавања назад из најновије резервне копије направљене док је алатка била повезана. Оба рада са OmniRoute су заустављена: уређују сопствене датотеке алата и поново користе резервне копије у `<DATA_DIR>/backups/<tool>/`. Погледајте [Када је сам OmniRoute недоступан](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude код се рачуна као повезан са OmniRoute када је његов `env.ANTHROPIC_BASE_URL` адреса локалног хоста на OmniRoute-овом порту, или URL OmniRoute ту сам написао: контролна табла Аппли и `omniroute config set claude` бележе сваки URL који запишу у `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Било који други URL је ваш сопствени провајдер, којег `disconnect` враћа и `reconnect` замењује. Картица контролне табле користи исти тест. Даљински или тунелски URL који сте ручно унели у `settings.json` се рачуна када га примените из OmniRoute.

`omniroute uninstall` уклања глобални нпм пакет и чува директоријум података. `omniroute uninstall --full` такође брише директоријум података, након копирања резервних копија конфигурације клијента из њега. Погледајте [Водич за деинсталацију](./UNINSTALL.md).

## Види такође

- [Claude конфигурација кода](./CLAUDE-CODE-CONFIGURATION.md) — дубљи водич за Claude код
- [Codex CLI конфигурација](./CODEX-CLI-CONFIGURATION.md) — једнократно подешавање `[model_providers.omniroute]` базе
- [Ремоте Моде](./REMOTE-MODE.md) — контексти, токени за приступ, управљање удаљеним сервером
- [CLI Тоолс упућује на](../reference/CLI-TOOLS.md) — пун каталог подржаних алата + контролне табле
- [Водич за подешавање](./SETUP_GUIDE.md) — методе инсталације и прво покретање
- [Афинитет сесије](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` чува један налог по сесији за било ког провајдера, укључујући Qoder; подразумевани `0` га изоставља
- [Водич за деинсталирање](./UNINSTALL.md) — вратите конфигурацију клијента и уклоните OmniRoute
