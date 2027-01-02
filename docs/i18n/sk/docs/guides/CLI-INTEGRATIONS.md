# CLI Integrations (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Pre zdieľaný spustiteľný manifest, obmedzené podradené prostredia a trvalé nastavenie Gemini si pozrite [zmluvy o spustení CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute dodáva rodinu príkazov `setup-*`, ktoré konfigurujú kódovanie CLI (Codex, Claude Code, OpenCode, Cline, ...) na použitie OmniRoute ako jeho backend — takže nástroj hovorí** jeden** koncový bod a OmniRoute smerujú k správnemu poskytovateľovi s automatickým vrátením. Príkazy nastavenia používajú váš aktívny lokálny alebo vzdialený kontext OmniRoute a nakonfigurujú nástroj** tvoj** stroj. Recepty založené na katalógu načítavajú modely zo servera; recepty s jedným modelom akceptujú `--model` alebo požiadajú o model ID. Na kľúč API odkazuje premenná prostredia všade tam, kde to nástroj podporuje. Príkazy, ktoré pretrvávajú v súbore miestneho prostredia nástroja, sú uvedené nižšie.

Katalóg a automatizačné príkazy pokrývajú rôzne sady nástrojov:

| Povrch                         | počítať | Čo to znamená                                                                 |
| ------------------------------ | ------- | ----------------------------------------------------------------------------- |
| Katalóg nástrojov              | 39      | Dokumentované kódovacie nástroje a agenti vrátane manuálnych a IDE integrácií |
| `omniroute run <target>`       | 8       | Spustite adaptéry, ktoré poskytujú cieľový koncový bod, poverenia a model     |
| `omniroute configure <target>` | 12      | Interaktívne konfiguračné recepty podporované príkazmi `setup-*`              |
| príkazy `setup-*`              | 16      | Registrované príkazy nastavenia vrátane nastavenia editora guided/manual      |

Počty odrážajú [manifest nástroja](../../config/cli-tools-manifest.json) a [register príkazov](../../bin/cli/commands/registry.mjs) k 17. 11. 2026. Položka katalógu neznamená spúšťací adaptér. Úplný inventár nájdete [v katalógu nástrojov CLI](../reference/CLI-TOOLS.md).

K dispozícii je tiež všeobecný spúšťač — `omniroute run <target>` —, ktorý vytvára `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` alebo `omp` s vloženým správnym env, bez toho, aby ste museli písať akúkoľvek konfiguráciu. Ciele a ich aliasy pochádzajú z kanonického manifestu `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`) a `omniroute completion` ponúka rovnaké cieľové slová odvodené z manifestu. `omniroute launch <tool>` spustí podporovaný nástroj na kódovanie s tokenom relácie na spustenie a zoznamom modelov vytvorených z poskytovateľov, ktorých ste pripojili, a automaticky spustí lokálnu bránu, keď žiadna beží (pozri [LAUNCH.md](./LAUNCH.md) ). Staršie spúšťače pre jednotlivé nástroje — `omniroute launch` bez názvu nástroja (Claude Code) a `omniroute launch-codex` (Codex) — zostávajú dostupné.

Registrácia poskytovateľa je dostupná v rovnakom kontexte local/remote. Nasledujúce príkazy API-first uchovávajú overenie správy oddelené od poverení poskytovateľa a nikdy nevytlačia poverenie v štruktúrovanom výstupe:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Pre skripty uprednostňujte `--credential-stdin` alebo `--credential-env`; `--credential` sa uchováva na kontrolované miestne použitie. `providers remove` vyžaduje `--yes` na neinteraktívnom termináli a všetkých päť príkazov rešpektuje aktívny kontext alebo globálne možnosti `--base-url`/`--api-key`.

Selektor poskytovateľa odmieta nejednoznačné predpony ID, názvy alebo názvy poskytovateľov; použite úplné pripojenie ID keď sa zhoduje niekoľko pripojení. Príkazy na vytvorenie a úpravu načítajú späť uložené pripojenie a odstránením sa overí, že už nie je čitateľné. Import preskočí existujúci pár provider/name. Importované položky nemôžu prepísať koncový bod správy, kontext alebo poverenia správy dodané do CLI.

Jednorazové, ručne písané základné nastavenie dvoch najbohatších integrácií nájdete v hĺbkových ponoroch pre jednotlivé nástroje:

- [konfigurácia Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [konfigurácia Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Vzdialený režim](./REMOTE-MODE.md) — prevezmite vzdialený OmniRoute (VPS / Tailnet) z vášho notebooku
- [VS kód Copilot chat](./VSCODE-COPILOT.md) — rozšírenie OmniCopilot ; môže tiež spustiť tieto príkazy `setup-*` z editora

---

## Majstrovský stôl

Každý príkaz ctí** aktívny kontext** (nastavené pomocou `omniroute connect`, pozri [Remote Mode](./REMOTE-MODE.md) ) alebo explicitné príznaky `--remote <url> --api-key <key>`. „Lokálne verzus vzdialené“ nižšie znamená: bez príznakov sa zameriava na `http://localhost:20128`; so `--remote` (alebo aktívnym vzdialeným kontextom) nakonfiguruje tento server ako backend a zapíše konfiguráciu lokálne. Recepty založené na katalógu tiež získavajú modely z tohto servera.

| Príkaz                     | Nástroj                          | Čo píše                                                                                                                                                           | Kľúčové príznaky                                                                                                                           | Miestne vs vzdialené |
| -------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                 | `~/.codex/<name>.config.toml` — jeden profil na kompatibilný textový model (`codex --profile <name>`)                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Obaja                |
| `omniroute setup-claude`   | Claude Code                      | `~/.claude/profiles/<name>/settings.json` — jeden profil na zodpovedajúci model (`CLAUDE_CONFIG_DIR`)                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Obaja                |
| `omniroute setup-opencode` | OpenCode (kompatibilné s openai) | `~/.config/opencode/opencode.json` — `omniroute` poskytovateľ s každým katalógovým modelom (`opencode -m omniroute/<model>`)                                      | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Obaja                |
| `omniroute setup-cline`    | Cline                            | `~/.cline/data/{globalState,secrets}.json` (režim CLI ) + vytlačí nastavenia rozšírenia kódu VS                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Obaja                |
| `omniroute setup-kilo`     | Kilový kód                       | `~/.local/share/kilo/auth.json` (CLI) + zlúči `kilocode.*` do VS Kód `settings.json` ak je prítomný                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Obaja                |
| `omniroute setup-continue` | Pokračovať / `cn` CLI            | `~/.continue/config.yaml` — `provider: openai` modely, kľúč cez `${{ secrets.OMNIROUTE_API_KEY }}`                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Obaja                |
| `omniroute setup-cursor`   | Cursor                           | Nič — nevytlačí kroky v aplikácii (konfigurácia Cursor je nepriehľadná SQLite)                                                                                    | `--remote` `--api-key` `--only` `--port`                                                                                                   | Obaja                |
| `omniroute setup-roo`      | Roo Code                         | `~/.omniroute/roo-settings.json` (import doc) + nastavuje `roo-cline.autoImportSettingsPath`, ak existuje VS kód `settings.json`                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Obaja                |
| `omniroute setup-crush`    | Crush                            | poskytovateľ `~/.config/crush/crush.json` — `openai-compat`, kľúč cez `$OMNIROUTE_API_KEY`                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Obaja                |
| `omniroute setup-zed`      | Zed                              | poskytovateľ `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modely s nástrojmi ≤ 25), kľúč cez `$OMNIROUTE_API_KEY`                               | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Obaja                |
| `omniroute setup-goose`    | hus                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + vytlačí env recept                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obaja                |
| `omniroute setup-aider`    | Aider                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + vytlačí env recept                                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obaja                |
| `omniroute setup-qwen`     | Qwen kód                         | `~/.qwen/settings.json` — V4 `modelProviders.openai` pole + `OMNIROUTE_API_KEY` v `~/.qwen/.env`                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Obaja                |
| `omniroute setup-gemini`   | Gemini CLI (natívne Gemini API)  | `~/.gemini/settings.json` — výber a model overenia; kľúč `~/.gemini/.env` —, root servera a prostredie Gemini                                                     | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Obaja                |
| `omniroute setup-5dive`    | 5 ponorov (agentská flotila)     | Nič pod `$HOME` — nepíše 5dive** autorizačný profil** (`/var/lib/5dive/auth-profiles/<name>/`) cez `5dive agent auth set`; root-only, beží na hostiteľovi flotily | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Obaja                |
| `omniroute setup-whycodes` | WhyCodes                         | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); cesta je `$WHYCODES_HOME/config.toml` alebo `~/.whycodes/config.toml`                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obaja                |
| `omniroute setup-omp`      | Oh My Pi (`omp`)                 | `~/.omp/agent/models.yml` (`providers.omniroute`, kľúč cez env-var NAME) + voliteľné `modelRoles` zlúčiť do `~/.omp/agent/config.yml`                             | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Obaja                |
| `omniroute run <target>`   | Spustenie runtime (všeobecné)    | Nič — spawnuje `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` so správnym env a args; Qwen a Gemini používajú dočasný izolovaný domov     | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Obaja                |
| `omniroute launch`         | Claude Code                      | Nič — nevytvára `claude` s injekciou `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                  | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Obaja                |
| `omniroute launch <tool>`  | Akýkoľvek spúšťateľný nástroj    | Nič vo vašej vlastnej konfigurácii: konfigurácia na spustenie v súkromnom dočasnom adresári, tokene relácie                                                       | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Obaja                |
| `omniroute launch-codex`   | OpenAI Codex CLI                 | Nič — nevytvára `codex` s poskytovateľom `omniroute` vloženým cez príznaky `-c`                                                                                   | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Obaja                |

Poznámky k príznakom (overené v zdroji príkazov):

- `--remote <url>` — použiť vzdialené OmniRoute (prepíše `--port` a aktívny kontext). `--api-key <key>` dodáva poverenia pre tento server (predvolené je var `OMNIROUTE_API_KEY` env alebo token aktívneho kontextu).
- `--only <patterns>` — podreťazce oddelené čiarkou; ponechajte iba model IDs ktorý sa zhoduje (napr. `--only glm,kimi`). Dostupné na `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — vypíše presne to, čo by bolo napísané bez toho, aby ste sa dotkli súborového systému. Dostupné pri každom príkaze `setup-*`** okrem** `setup-cursor` (ktorý nikdy nezapisuje súbor).
- `--model <id>` — vyžadované (alebo vybrané interaktívne) pre nástroje, ktoré nemajú žiadne automatické zisťovanie modelu: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Tieto nástroje tiež akceptujú `--yes` pre neinteraktívne behy (ktoré potom vyžadujú `--model`). `setup-opencode` používa `--model` na nastavenie predvoleného modelu najvyššej úrovne. `setup-omp` má automatické zisťovanie modelu, takže nie je potrebný žiadny príznak: `--model` pripne rolu `default` a `--role <name>=<id[:thinking]>` (opakovateľné alebo `--roles-all`) zlúči piny pre jednotlivé roly do `modelRoles`; hodnoty `@alias` sú uvádzané v písanom YAML.
- `--model <id>` na `omniroute run` sa riadi zapojením manifestu podľa cieľa (`bin/cli/cli-manifest.mjs`):** pomocníka** prijíma `--model openai/<id>` a** opencode** a** omp** príjem `--model omniroute/<id>` (predpona sa pridá iba vtedy, keď ju id ešte nenesie);** qwen** a** Blíženci** prijať id doslovne;** claude** dostane to cez `ANTHROPIC_MODEL`,** hus** cez `GOOSE_MODEL`,** prečo kódy** cez `-P omniroute -m <id>` a** kódexu** cez `-c model_providers.omniroute.*` args.**Qwen je jediný cieľ spustenia, ktorý si vyžaduje `--model`** — `omniroute run qwen` bez neho ukončí `2` s explicitnou chybou.
- `--port <port>` — lokálny port OmniRoute (predvolený `20128`, ignorovaný, keď je nastavené `--remote` ). Prítomné na všetkých `setup-*` a oboch odpaľovačoch.
- `omniroute run` výstupné kódy: vlastný výstupný kód podriadeného CLI sa šíri doslovne; `2` = neplatné argumenty (nepodporovaný cieľ, chýbajúce povinné `--model`, ochrana kontajnera); `127` = cieľový binárny súbor nie je v `PATH`; `130`/`143`/`129`, keď je spustenie ukončené príkazom `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = zlyhanie spustenia iného runtime.
- Dva spúšťače (`launch`, `launch-codex`) akceptujú `--profile <name>` na výber profilu napísaného `setup-claude` / `setup-codex` plus argy pass through pre základnú binárnu `claude` / `codex`.

Interaktívny výber zdieľajú aj recepty nastavenia:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` v súčasnosti deleguje na testované recepty pre `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` a `omp`. Položky katalógu iba IDE, MITM a len sprievodca zostávajú explicitnými tokmi `setup-*` /manual a nie sú prezentované ako spúšťateľné ciele.

> `setup-opencode` je** ľahký kompatibilný s openai** integrácia OpenCode. K dispozícii je tiež bohatšia integrácia doplnkov — `omniroute setup opencode` —, ktorá nainštaluje `@omniroute/opencode-plugin`. Sú to rôzne príkazy; tabuľky vyššie dokumenty `setup-opencode`.
>
> Doplnok sa dodáva v dvoch balíkoch, jeden na OpenCode major, pretože dva zavádzače očakávajú rôzne vstupné body: `@omniroute/opencode-plugin` pre OpenCode v1 a `@omniroute/opencode-plugin-v2` pre OpenCode v2. Balík v2 je nový (`0.1.0`) a riadi sa hostiteľskou zmluvou, ktorá je stále v pohybe, takže do konceptu katalógu načítava semená tvaru OpenCode namiesto toho, aby nejaký predpokladal. Nainštalujte ho pridaním položky `plugins` do `opencode.json`; `omniroute setup opencode` stále nainštaluje balík v1. Možnosti a poradie vyhľadania poverení sú v balíku README.

---

## OpenCode 2.x: nastavenia kompatibility modelu

OpenCode 2.x (skontrolované v 2.4.5) číta voliteľný blok `compatibility` na každom modeli. Hovorí OpenCode o zvláštnostiach API za týmto modelom. `setup-opencode` píše žiadne. Blok existuje iba na mape 2.x `providers`. Záznam `provider`, ktorý zapisuje `setup-opencode`, nemá na svojich modeloch žiadne pole `compatibility`, takže pridajte druhého poskytovateľa pod novým ID, napríklad `omniroute-compat`.

| Nastavenie                            | Nastavte pre                                                                                 | Čo s tým robí OmniRoute                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modely myslenia, ktoré potrebujú svoje zdôvodnenie poslať späť, ako napríklad DeepSeek, Kimi | OpenCode odošle pole zdôvodnenia pri každej predchádzajúcej správe asistenta. Toto tiež zapne `requireReasoning`, ktoré OpenCode už zapína pre ID modelov DeepSeek. OmniRoute ponecháva `reasoning_content` na skorších zavolaniach pre poskytovateľov, ktorí to potrebujú.                                                                                                        |
| `supportsPromptCacheKey: true`        | Modely, ktorých upstream akceptuje `prompt_cache_key`                                        | OpenCode potom odošle stabilný `prompt_cache_key`. OmniRoute uchováva kľúč, ktorý klient odoslal, namiesto toho, aby si vytvoril svoj vlastný, používa ho ako kľúč afinity, keď combo objednáva ciele pre prístupy do vyrovnávacej pamäte, a uchováva ho v tele vo formáte OpenAI. Zahodí kľúč pre NVIDIA NIM. Nechajte ho nenastavené, keď protiprúd odmietne neznáme polia tela. |

`cacheFormat` nemá žiadny vplyv na modely Claude obsluhované OmniRoute v predvolenom režime. OmniRoute umiestňuje svoje vlastné zarážky medzipamäte na požiadavky Claude a odstraňuje značky `cache_control`, ktoré OpenCode pridáva, pretože na cieľoch vo formáte Claude ponecháva klientske značky iba pre Claude Code (a pre explicitné značky na cieľoch DigitalOcean ). Ciele, ktoré akceptujú značky vo formáte OpenAI, ako sú modely Bedrock a OpenRouter `anthropic/*`, uchovávajú značky každého klienta.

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

Použite ID modelov od `/v1/models`. Vyberte jeden pomocou `opencode -m omniroute-compat/<model id>`. V časti [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) nájdete informácie o tom, ako OmniRoute obnovuje uvažovanie, ktoré klient zahodí.

---

## OpenCode 2.x: modely Gemini a poskytovateľ `google`

OmniRoute slúži na generovanie Gemini API pod `/v1beta/models/<model>:generateContent` a `:streamGenerateContent`. Nemá žiadnu `/v1beta/interactions` cestu: požiadavka tam odpovedá `404` kódom `unknown_route`.

V OpenCode 2.x môže poskytovateľ `google` použiť ktorýkoľvek z týchto dvoch APIs. OpenCode vyberie jeden zo svojho katalógu modelov a `baseURL`, ktoré nastavíte, nezmení túto voľbu. Pre model, ktorý katalóg označuje pre interakcie API, poskytovateľ `google` so `settings.baseURL` nastaveným na OmniRoute zavolá chýbajúcu trasu a zlyhá so `404`.

Ak chcete použiť takýto model, nenastavujte `baseURL` poskytovateľa `google`. Namiesto toho pridajte poskytovateľa kompatibilného s OpenAI v rovnakom tvare ako `omniroute-compat` v časti vyššie: balík `@opencode/ai/providers/openai-compatible` a `baseURL` `http://localhost:20128/v1`. Použite ID modelu z `/v1/models` a vyberte ho pomocou `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` už píše poskytovateľa kompatibilného s OpenAI, takže tento problém nemá.

---

## Miestne použitie

Keď je OmniRoute spustený na `localhost:20128`, stačí spustiť príkaz nastavenia pre váš nástroj. Katalóg sa získa z lokálneho servera.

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

Spustite bez písania akejkoľvek konfigurácie (iba env-injection):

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

## Vzdialené použitie

Nasmerujte ľubovoľný príkaz nastavenia na vzdialené OmniRoute pomocou `--remote` + `--api-key`. Katalóg je načítaný z diaľkového ovládača; konfigurácia je napísaná na vašom lokálnom počítači.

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

Namiesto toho, aby ste zakaždým prešli `--remote`/`--api-key`, prihláste sa raz a nechajte** aktívny kontext** dodať ich automaticky:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Kontexty, rozsahy a správu tokenov nájdete v [časti Vzdialený režim](./REMOTE-MODE.md).

---

## 5 flotíl potápačských agentov

[5dive](https://5dive.ai) prevádzkuje flotilu dlhotrvajúcich kódovacích agentov, z ktorých každý je systémovou jednotkou pod vlastným používateľom Unixu. Nie je to samotné kódovanie CLI, takže `omniroute run` nemá čo spustiť — `5dive` je** iba konfigurovať** cieľ.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Obe formy píšu jeden 5 ponor** autorizačný profil** a každé sedadlo `claude` viazané na tento profil potom hovorí so OmniRoute. Pre tento cieľ sú špecifické tri veci:

- **Beží na hostiteľovi flotily ako root.** 5dive slovesá pôsobia na miestne systémové jednotky a koreňový štátny adresár; neexistuje diaľkový režim. Recept sa znova spustí cez `sudo`, keď ešte nie je root (`--no-sudo` to vypne a namiesto toho vypíše príkaz).
- **Koncový bod musí byť `https://` pokiaľ nejde o spätnú slučku.** Agentov kľúč API sa riadi týmto URL pri každej požiadavke a 5dive odmietne koncový bod s otvoreným textom. Súkromná adresa LAN nie je výnimkou.
- **Vlastný model každého sedadla prevyšuje profil.** Profil nesie `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ale sedadlo stále pripnuté k ID modelu zlyhá pri prvom otočení s _"Vyskytol sa problém s vybraným modelom"_. Prejdite `--agent <name>` (opakovateľné), aby ste prišpendlili aj sedadlá; recept vytlačí príkaz, keď to neurobíte.

Kľúč API je odovzdaný 5dive** stdin** (`--api-key=-`), takže sa nikdy nezobrazí vo výstupe `ps`.

Nasmerovanie profilu na OmniRoute** kombo** skôr než jediný model je to, čo spôsobí zlyhanie poskytovateľa flotily: keď sa primárny koncový bod v polovici ťahu zaznamenaného na [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578) zrútil, agent dokončil zostávajúce kroky v núdzovom režime a výpadok sa nikdy neobjavil.

---

## Qoder CLI ako vlastný poskytovateľ (ručne)

Qoder CLI (`qodercli`) môže posielať svoje požiadavky na koncový bod kompatibilný s OpenAI, ktorý deklarujete ako vlastného poskytovateľa. Neexistuje žiadny príkaz `setup-*` ani karta palubnej dosky, takže súbor s nastaveniami upravíte sami. Táto sekcia je o Qoder CLI ako klientovi OmniRoute. Poskytovateľ Qoder, ktorého volá OmniRoute, je popísaný v [príručke pre poskytovateľov](../getting-started/PROVIDERS-GUIDE.md).

Pridajte poskytovateľa do `~/.qoder/settings.json` a ponechajte si kľúče, ktoré tam už sú:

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

Potom exportujte kľúč a vyberte model pomocou `-m <provider id>/<model id>`. Pridajte `-p` pre jednorazový beh:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Základňa URL.** Použite formulár OpenAI so `/v1`, ako je uvedené vyššie. Qoder pridá `/chat/completions` do cesty `baseUrl`. Hodnota musí byť HTTP(S) URL bez poverení, dotazu alebo fragmentu.
- **kľúč.** Vyžaduje sa `apiKey` a klient odporúča referenciu prostredia, napríklad `$OMNIROUTE_API_KEY`, aby kľúč zostal mimo súboru. Pošlite ho ako token nosiča (`authType: "bearer"`, predvolené nastavenie).
- **ID poskytovateľa a kľúč modelu.** Identifikátor (`omniroute` vyššie) začína písmenom alebo číslicou a obsahuje iba písmená, číslice, bodku, podčiarkovník a pomlčku. `qoder` a `qwen-subscription` sú vyhradené. Qoder rozdeľuje hodnotu `-m` na prvé `/`: ľavá časť vyberie poskytovateľa a pravá časť je ID modelu, takže `-m omniroute/glm/glm-5.2` vyberie model `glm/glm-5.2`.
- **Kontextové okno.** Model bez položky `models` získa konzervatívne predvolené hodnoty klienta. Uveďte každý model, ktorý používate, a nastavte `contextWindow` na jeho `context_length` z `GET /v1/models`.
- **Požiadavka na účet.** Qoder umožňuje spustenie vlastného modelu poskytovateľa iba pre prihlásený účet, ktorý má prepínač funkcie `allow_byok` na úrovni 2 alebo vyššej. Ostatné účty a účty služieb sú odmietnuté skôr, ako akákoľvek požiadavka dosiahne OmniRoute. Vlastní poskytovatelia sú tiež vypnutí pri spustení `--bare`. Načítava sa zo zdroja klienta a netestuje sa so živým účtom.

---

## Základné konvencie URL (ktoré nástroje chcú `/v1`)

OmniRoute odhaľuje povrch OpenAI v `/v1`, povrch Anthropic v koreni a natívny povrch Gemini v `/v1beta`. Každá integrácia je prepojená s formulárom, ktorý nástroj očakáva (overené v zdroji príkazov):

| integrácia                                                                 | Základ URL napísaný | `/v1`?                                            |
| -------------------------------------------------------------------------- | ------------------- | ------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | koreň               | Žiadne — Cline nepridáva `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | koreň               | Žiadna — Husa nepripojí cestu                     |
| `setup-aider` (`OPENAI_API_BASE`)                                          | koreň               | Žiadne — LiteLLM nepridáva `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | so `/v1`            | áno                                               |
| Crush, ručne vyrobený poskytovateľ `anthropic` (`base_url`)                | koreň               | No — Crush pripojí `/v1/messages`                 |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | so `/v1`            | áno                                               |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | koreň               | Žiadny — Claude kód nepridáva `/v1/messages`      |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | so `/v1`            | áno                                               |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | so `/v1`            | áno                                               |
| `setup-omp` (`providers.omniroute.baseUrl` v `~/.omp/agent/models.yml`)    | so `/v1`            | áno                                               |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | koreň               | Nie — SDK sa pripája `/v1beta/models/…`           |
| `setup-5dive` (`ANTHROPIC_BASE_URL` v autorizačnom profile)                | koreň               | Žiadny — Claude kód nepridáva `/v1/messages`      |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | so `/v1`            | Áno — WhyCodes príspevky `/chat/completions`      |

Poznámka Crush: Poskytovateľ Crush typu `anthropic` (alebo `messages`) neodstraňuje `/v1` zo svojho `base_url`, takže základ URL, ktorý končí na `/v1` robí Crush post `/v1/v1/messages`. OmniRoute slúži aj tejto zdvojenej ceste (je prepísaná na `/v1/messages`), ale koreň URL je čistá forma. Poskytovateľ `openai-compat`, ktorý `setup-crush` zapisuje, je iného typu a uchováva `/v1`.

---

## Formát správ Anthropic pre vlastných poskytovateľov

Cline, jcode a OpenCode môžu tiež hovoriť so OmniRoute vo formáte správ Anthropic. Žiadny príkaz `setup-*` nezapíše tento formulár, takže ho nastavíte ručne. Na všetky sa vzťahujú dve pravidlá:

- **Základ URL musí končiť na `/v1`.** Títo klienti pripájajú `/messages` k základnému URL a OmniRoute slúži iba `/v1/messages`. Nemá žiadnu holú `/messages` trasu ani prepis, takže `http://localhost:20128` bez `/v1` nefunguje.
- **Pošlite kľúč OmniRoute ako `x-api-key`** spolu s hlavičkou `anthropic-version`. Všetci traja klienti posielajú obe. `Authorization: Bearer` je tiež akceptovaný.

| Klient           | Kde to nastaviť                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` poskytovateľa `anthropic` (pozri nižšie)                   |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, režim kľúča API (prihlásenie OAuth ho ignoruje) |
| OpenCode 2.4.5   | `options.baseURL` poskytovateľa, ktorý používa `@ai-sdk/anthropic` (pozri nižšie)               |

**Cline.** `cline auth` odmieta `--baseurl` pre poskytovateľa `anthropic`, preto zapíšte základné URL do súboru `settings/providers.json` v adresári údajov Cline. Ponechajte ostatných poskytovateľov, ktorí už sú v súbore:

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

Pre Cline zostáva predvolená cesta kompatibilná s OpenAI napísaná `setup-cline`. Vyššie uvedený formulár použite iba vtedy, ak chcete formát Správy.

**jcode.** V režime kľúča API odosiela jcode do `$ANTHROPIC_BASE_URL/messages` pomocou `x-api-key` a `anthropic-version`. Nastavte kľúč tak, ako jcode očakáva pre kľúč Anthropic API (premenná `ANTHROPIC_API_KEY` ) a vložte tam kľúč OmniRoute. Ak je nastavené `ANTHROPIC_AUTH_TOKEN`, jcode namiesto toho použije túto hodnotu a odošle ju ako `Authorization: Bearer`.

**OpenCode.** Pridajte druhého poskytovateľa vedľa poskytovateľa, ktorý zapisuje `setup-opencode`. Ponechajte odkaz `{env:OMNIROUTE_API_KEY}`, aby kľúč zostal mimo súboru:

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

OpenCode oddelí koncové `/` od základu URL a pripojí `/messages`. Nepridáva žiadne `/v1`, tak si to napíšte sami. Vyberte model pomocou `opencode -m omniroute-anthropic/<model>`.

---

## Zachovanie natívnych deps pri aktualizácii: `--include=optional`

Keď aktualizujete pomocou `omniroute update` (po potvrdení alebo pomocou `--apply`), OmniRoute spustí inštaláciu so `--include=optional` zapečeným v:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Toto je** nie** príznak, ktorý odovzdáte `omniroute update` — ho vždy použije aktualizátor. Zaručuje, že `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, zásobník LLMLingua SLM ) prežije aktualizáciu aj v prípade, že vaša konfigurácia npm má nastavené `omit=optional`, čo by inak potichu zrušilo natívny ovládač SQLite a viazanie kľúčenky OS. Ak chcete zobraziť ukážku presného príkazu bez použitia:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ďalšie príznaky `omniroute update` (overené v zdrojovom kóde): `--check` (ukončenie 1, ak je zastarané), `--apply` (inštalácia bez výzvy), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (pozri nižšie).

### Obnova po neúspešnej aktualizácii: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (štandardne vypnuté) nainštaluje presnú novú verziu a ak sa nedá dokázať, že je v poriadku, vráti predchádzajúcu verziu a jej údaje späť. Tlačidlo aktualizácie palubnej dosky robí to isté, keď je zapnutý príznak funkcie `MANAGED_UPDATE_ROLLBACK_ENABLED` (pozri [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Pri vypnutej možnosti alebo príznaku sa `omniroute update` a prístrojová doska správajú presne ako predtým.

**Podporované:** globálne npm install na Linux, spustené ako služba riadená CLI (`omniroute serve --daemon`, súbor pid pod `DATA_DIR/server/`).** Nie je podporované** (aktualizácia zachováva dnešný tok so správou, ktorá hovorí prečo): Docker, Electron, Windows, inštalácie zo zdroja, supervízora popredia (`omniroute serve` bez `--daemon`) a služby prevádzkované systemd alebo pm2. Podporovaný hostiteľ je odmietnutý skôr, ako sa niečo zmení, keď je spustená iná spravovaná aktualizácia alebo keď disk nedokáže uložiť snímku.

Čo robí, v poradí:

1. Pre-flight: skontroluje strih vyššie, nainštalovanú verziu, servisné prostredie (údajový adresár, port, bez TLS) a voľné miesto na disku.
2. Spustí samostatného koordinátora, ktorý beží z kópie mimo stromu balíkov, pretože `npm install -g` nahrádza tento strom. Vezme exkluzívny zámok a zaznamená jeho stav v `DATA_DIR/managed-update/<operation id>/state.json`.
3. Zastaví službu a potom skopíruje `DATA_DIR` (bez `managed-update/`) a nainštalovaný balík do tohto operačného adresára.
4. Spustí `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, znova spustí službu a čaká až 3 minúty na pripravenosť.
5. Pripravenosť znamená proces, ktorý nepatrí medzi zastavené, cieľovú verziu na disku a `/api/health/ping` odpovedajúcu 200 (kontroluje SQLite). 200 starého procesu sa nikdy nepočíta.
6. Ak sa to nepodarí, zastaví kandidáta, presunie údaje kandidáta a strom neúspešných balíkov nabok (`candidate-data/` a `<package>.failed-<id>`; uchovávajú sa na diagnostiku, nikdy sa neodstránia), raz obnoví snímku, spustí predchádzajúcu verziu a preukáže, že je pripravená rovnakým spôsobom.

Výsledkom je jeden z `updated`, `rolled-back` (ukončenie 1, predchádzajúca verzia je opäť spustená), `manual-recovery` (ukončenie 1) alebo `unsupported`. Po `manual-recovery` sa snímka zachová a príkaz vypíše kroky; v skratke: spustite `omniroute stop`, presuňte aktuálny obsah `DATA_DIR` nabok (neodstraňujte ho), skopírujte `DATA_DIR/managed-update/<operation id>/data-snapshot/` späť, v prípade potreby preinštalujte predchádzajúcu verziu (`npm install -g omniroute@<previous>`), potom `omniroute serve --daemon`. Kópia predchádzajúceho balíka sa nachádza vedľa snímky údajov (`previous-package/`). Po úspešnom a čistom návrate sa kópie snímok odstránia; súbor stavu, protokoly a uchovávané artefakty zlyhania zostávajú.

Limity, o ktorých je potrebné vedieť: služba je mimo prevádzky počas výmeny balíka a kandidát odpovedá na skutočnú premávku počas svojho okna pripravenosti. Relácia palubnej dosky zaznamená krátky výpadok; stránka uchováva poslednú známu fázu a číta konečný výsledok podľa id (`GET /api/system/version?operationId=<id>`, management auth), keď je server späť.

---

## Google Gemini CLI prostredníctvom `omniroute run gemini`

Kontrakt bol overený voči `@google/gemini-cli` 0.50.0: CLI rešpektuje
`GOOGLE_GEMINI_BASE_URL` a odosiela požiadavky `POST /v1beta/models/<model>:generateContent`
(a `:streamGenerateContent?alt=sse`) na túto adresu — presne na natívne rozhranie
Gemini v OmniRoute (`/v1beta`). Príkaz `omniroute run gemini` to nakonfiguruje automaticky:

- `GOOGLE_GEMINI_BASE_URL` → aktívna základná URL OmniRoute (koreňová cesta, bez `/v1`);
- `GEMINI_API_KEY` → určené prihlasovacie údaje OmniRoute (voľba/prostredie/kontext);
- **dočasný izolovaný adresár `GEMINI_CLI_HOME`**, ktorého `.gemini/settings.json`
  vyberá autentifikáciu `gemini-api-key`, takže uložená relácia Google OAuth (Code Assist)
  nikdy neprepíše spustenie smerované na OmniRoute — po ukončení sa adresár odstráni;
- **hygiena prostredia**: z prostredia podradeného procesu sa odstránia
  `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` a `GOOGLE_GENAI_USE_GCA` (ktoré by
  presmerovali autentifikáciu na Vertex/Code Assist) a ako dodatočná poistka sa nastaví
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` — s ostatnými cieľmi príkazu `run` sa
  zaobchádza rovnako pri ich vlastných konfliktných premenných;
- vloženie `--model <id>` z `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Ochrana dôveryhodnosti pracovného priestoru v Gemini sa uplatňuje aj v bezobslužnom
režime — parameter `--skip-trust` musíte odovzdať sami (alebo interaktívne označiť
adresár ako dôveryhodný); spúšťací nástroj ju zámerne neobchádza. Tento spúšťací nástroj
sa líši od **registrácie ACP** (`src/lib/acp/registry.ts`, `gemini --acp`), ktorá zostáva
integráciou protokolu agentov pre `/dashboard/acp-agents`.

---

## Aktualizujte nainštalovaný Antigravity CLI

Na počítači, na ktorom spúšťate Antigravity CLI, použite:

```bash
omniroute runtime update-agy
agy --version
```

Príkaz nájde `agy` na PATH vášho terminálu (`agy.exe` na Windows) a spustí [natívny aktualizátor](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Aktualizátor vyberie najnovšiu verziu a nahlási výsledok vo vašom termináli. Na inštaláciu potrebuje sieťový prístup k Google a povolenie na zápis. Pred spustením príkazu nastavte `HTTPS_PROXY` vo svojom termináli, ak vaša sieť vyžaduje proxy. Po dokončení aktualizácie reštartujte všetky spustené relácie Antigravity.

---

## DeepSeek Harness (`dsh`) ručne

`omniroute launch deepseek` nakonfiguruje DeepSeek Harness pre jednu reláciu bez toho, aby ste sa dotkli vašich súborov (pozri [LAUNCH.md](./LAUNCH.md) ). Ak chcete namiesto toho použiť trvalé nastavenie, nasmerujte postroj na OmniRoute sami. Neexistuje žiadny príkaz `setup-*` ani karta palubnej dosky.

DeepSeek Harness hovorí so DeepSeek Messages API (formát Anthropic Messages) a posiela príspevky do `<base>/v1/messages`. OmniRoute obsluhuje túto trasu.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Základňa URL.** Použite koreň OmniRoute bez `/v1`, ako je uvedené vyššie. Postroj pridáva `/v1/messages`. Znovu používa presný konečný segment `/v1`, takže `http://127.0.0.1:20128/v1` dáva rovnaký URL. Akákoľvek iná predpona cesty zostáva pred `/v1/messages`: `http://host/api` príspevky na `/api/v1/messages`. Hodnota musí byť HTTP(S) URL bez poverení, dotazu alebo fragmentu.
- **Kde sa to číta.** Postroj číta túto premennú z prostredia, ktoré začína `dsh` alebo `$DSH_HOME/.env`. `.env` v adresári projektu sa zámerne ignoruje.
- **kľúč.** `DEEPSEEK_API_KEY` sa odosiela ako `x-api-key` spolu s `anthropic-version`. OmniRoute akceptuje tento pár ako kľúč API, takže tam vložte kľúč OmniRoute.
- **Zoznam modelov.** Postroj vyžaduje `/models` iba na oficiálnom pôvode DeepSeek. Prostredníctvom OmniRoute neuvádza modely, takže deklarujte tie, ktoré chcete, v položke `llm-deepseek` `$DSH_HOME/profiles/<profile>/cordis.patch.yml` a prepíšte polia, ktoré si ponecháte:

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

  Nahradením `models` sa nahradí celý zoznam. ID modelu prejde na OmniRoute nezmenené.

- **ID relácie.** Postroj odošle svoje ID relácie v `x-deepseek-harness-session-id`. OmniRoute nečíta túto hlavičku, takže pripnutie účtu podľa relácie spadá späť do prvej správy konverzácie.

---

## Skutočný dym (prihlásiť sa)

Deterministická regresia plánu spustenia prebieha v CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Na overenie binárnych súborov REAL voči serveru REAL OmniRoute existuje na `tests/integration/upstream-cli-smoke.int.test.ts` zväzok na prihlásenie. Nikdy sa nespustí automaticky (každý čiastkový test sa preskočí, pokiaľ nie je `RUN_CLI_SMOKE=1`), odovzdá poverenie pomocou env-var NAME (nikdy nie podľa hodnoty), rediguje reťazce v tvare kľúča z akéhokoľvek zaznamenaného výstupu, preskočí ciele, ktorých binárny súbor nie je nainštalovaný, a klasifikuje zlyhania ako auth / upstream / config namiesto holého boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Voliteľné: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` obmedzuje sweep; `OMNIROUTE_SMOKE_TIMEOUT_MS` prepíše časový limit 120 s na cieľ.

---

## Odpojte, znova pripojte alebo odinštalujte

`omniroute config disconnect <tool>` odoberie OmniRoute z kódu Claude (`claude`) alebo Codex (`codex`). Keď existuje záloha pred OmniRoute, vráti hodnoty, ktoré tam mali tieto nastavenia. Výnimkou je Codex `OPENAI_API_KEY` v `~/.codex/auth.json` : je iba odstránený, nikdy sa neobnovuje, takže ak ste nejaký mali, vložte svoj vlastný kľúč späť. `omniroute config reconnect <tool>` skopíruje nastavenia OmniRoute späť z najnovšej zálohy urobenej počas pripojenia nástroja. Obaja pracujú so OmniRoute zastavené: upravujú vlastné súbory nástroja a opätovne používajú zálohy v `<DATA_DIR>/backups/<tool>/`. Pozrite si časť [Keď je samotné OmniRoute nedostupné](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Kód sa počíta ako pripojený k OmniRoute keď je jeho `env.ANTHROPIC_BASE_URL` adresa localhost na porte OmniRoute, alebo URL OmniRoute tam napísané samo: dashboard Apply a `omniroute config set claude` zaznamenajú každé URL ktoré zapíšu do `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Akýkoľvek iný URL je váš vlastný poskytovateľ, ktorého `disconnect` obnovuje a `reconnect` nahrádza. Karta prístrojovej dosky používa rovnaký test. Vzdialený alebo tunelový URL ktorý ste zadali do `settings.json` ručne, sa počíta, keď ho použijete z OmniRoute.

`omniroute uninstall` odstráni globálny balík npm a ponechá adresár údajov. `omniroute uninstall --full` tiež vymaže dátový adresár po skopírovaní záloh konfigurácie klienta z neho. Pozrite si [Sprievodcu odinštalovaním](./UNINSTALL.md).

## Pozri tiež

- [Claude Konfigurácia kódu](./CLAUDE-CODE-CONFIGURATION.md) — hlbší sprievodca kódom Claude
- [Codex CLI konfigurácia](./CODEX-CLI-CONFIGURATION.md) — jednorazové základné nastavenie `[model_providers.omniroute]`
- [Vzdialený režim](./REMOTE-MODE.md) — kontexty, rozsah prístupových tokenov, riadenie vzdialeného servera
- [CLI Odkaz na nástroje](../reference/CLI-TOOLS.md) — úplný katalóg podporovaných nástrojov + dashboard stránok
- [Inštalačná príručka](./SETUP_GUIDE.md) — spôsoby inštalácie a prvé spustenie
- [Afinita k relácii](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` vedie jeden účet na reláciu pre akéhokoľvek poskytovateľa vrátane Qoder; predvolený `0` ho ponechá vypnutý
- [Odinštalovať sprievodcu](./UNINSTALL.md) — vrátiť konfiguráciu klienta a odstrániť OmniRoute
