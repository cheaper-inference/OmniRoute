# CLI Integrations (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Para sa nakabahaging executable na manifest, mga pinaghihigpitang child environment at patuloy na pag-setup Gemini, tingnan [ang mga kontrata sa paglulunsad CLI](./CLI-LAUNCH-CONTRACTS.md).

Nagpapadala OmniRoute ng pamilya ng mga `setup-*` command na nagko-configure ng coding CLI (Codex, Claude Code, OpenCode, Cline, …) para gamitin OmniRoute bilang backend — nito para makipag-usap ang tool sa** isa** mga ruta ng endpoint at OmniRoute sa tamang provider na may auto-fallback. Ginagamit ng mga command sa pag-setup ang iyong aktibong lokal o malayuang konteksto OmniRoute at naka-configure ang tool** iyong** makina. Ang mga recipe na nakabatay sa catalog ay kumukuha ng mga modelo mula sa server; tumatanggap ang mga single-model recipe `--model` o prompt para sa isang modelong ID. Ang API key ay nire-reference ng isang environment variable kung saan man ito sinusuportahan ng tool. Ang mga utos na nagpapatuloy sa isang tool-local na environment file ay nakatala sa ibaba.

Ang catalog at ang mga utos ng automation ay sumasaklaw sa iba't ibang hanay ng mga tool:

| Ibabaw                         | Bilangin | Ano ang ibig sabihin nito                                                              |
| ------------------------------ | -------- | -------------------------------------------------------------------------------------- |
| Katalogo ng tool               | 39       | Mga dokumentadong tool at ahente sa coding, kabilang ang mga manual at IDE integration |
| `omniroute run <target>`       | 8        | Ilunsad ang mga adapter na nagbibigay ng endpoint, mga kredensyal at modelo ng target  |
| `omniroute configure <target>` | 12       | Mga interactive na recipe ng configuration na sinusuportahan ng mga `setup-*` command  |
| utos `setup-*`                 | 16       | Mga nakarehistrong command sa pag-setup, kasama ang pag-setup ng guided/manual editor  |

Ipinapakita ng mga bilang ang [tool manifest](../../config/cli-tools-manifest.json) at [command registry](../../bin/cli/commands/registry.mjs) sa 2026-11-17. Ang isang catalog entry ay hindi nagpapahiwatig ng launch adapter. Tingnan ang [CLI tool catalog](../reference/CLI-TOOLS.md) para sa buong imbentaryo.

Mayroon ding generic na launcher — `omniroute run <target>` — na naglalabas ng `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` o `omp` na may tamang env na na-inject, nang hindi nagsusulat ng anumang config. Ang mga target at ang kanilang mga alias ay nagmula sa canonical manifest `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), at `omniroute completion` ay nag-aalok ng parehong manifest-derived na target na salita. Nagsisimula `omniroute launch <tool>` ng suportadong coding tool na may per-launch session token at isang listahan ng modelo na binuo mula sa mga provider na iyong ikinonekta, at awtomatikong magsisimula ng lokal na gateway kapag walang tumatakbo (tingnan [LAUNCH.md](./LAUNCH.md) ). Nananatiling available ang mga legacy na per-tool launcher — `omniroute launch` na walang pangalan ng tool (Claude Code) at `omniroute launch-codex` (Codex) —.

Available ang onboarding ng provider mula sa parehong konteksto local/remote. Pinapanatili ng mga API-first na command sa ibaba ang pagpapatotoo ng pamamahala na hiwalay sa mga kredensyal ng provider at hindi kailanman magpi-print ng kredensyal sa structured na output:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Para sa mga script, mas gusto ang `--credential-stdin` o `--credential-env`; `--credential` ay pinanatili para sa kinokontrol na lokal na paggamit. Nangangailangan ang `providers remove` `--yes` sa isang non-interactive na terminal, at lahat ng limang command ay pinarangalan ang aktibong konteksto o ang pandaigdigang `--base-url`/`--api-key` na mga opsyon.

Tinatanggihan ng mga tagapili ng provider ang mga hindi maliwanag na prefix ID, pangalan o pangalan ng provider; gumamit ng buong koneksyon ID kapag nagtutugma ang ilang koneksyon. Gumawa at mag-edit ng mga command basahin ang naka-save na koneksyon pabalik, at ang pag-alis ay nagpapatunay na hindi na ito nababasa. Nilaktawan ng isang import ang isang umiiral na pares provider/name. Hindi ma-override ng mga na-import na entry ang endpoint ng pamamahala, konteksto o mga kredensyal ng pamamahala na ibinigay sa CLI.

Para sa isang beses, nakasulat-kamay na base setup ng dalawang pinakamayamang pagsasama, tingnan ang bawat-tool deep dives:

- [pagsasaayos Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [pagsasaayos ng Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — drive ng remote OmniRoute (VPS / Tailnet) mula sa iyong laptop
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — ang OmniCopilot extension; maaari din nitong patakbuhin ang mga `setup-*` command na ito para sa iyo mula sa loob ng editor

---

## Master table

Ang bawat utos ay nagpaparangal sa** aktibong konteksto** (itakda sa `omniroute connect`, tingnan ang [Remote Mode](./REMOTE-MODE.md) ) o tahasang mga flag `--remote <url> --api-key <key>`. Ang ibig sabihin ng "Local vs remote" sa ibaba ay: na walang mga flag na tina-target nito ang `http://localhost:20128`; na may `--remote` (o isang aktibong remote na konteksto) kino-configure nito ang server na iyon bilang backend at isinusulat ang config nang lokal. Ang mga recipe na nakabatay sa catalog ay kumukuha din ng mga modelo mula sa server na iyon.

| Utos                       | Tool                               | Kung ano ang isinusulat nito                                                                                                                                                               | Mga susing watawat                                                                                                                         | Lokal vs remote |
| -------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                   | `~/.codex/<name>.config.toml` — isang profile sa bawat katugmang modelo ng teksto (`codex --profile <name>`)                                                                               | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | pareho          |
| `omniroute setup-claude`   | Claude Code                        | `~/.claude/profiles/<name>/settings.json` — isang profile sa bawat katugmang modelo (`CLAUDE_CONFIG_DIR`)                                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | pareho          |
| `omniroute setup-opencode` | OpenCode (openai-compatible)       | `~/.config/opencode/opencode.json` — `omniroute` provider sa bawat modelo ng catalog (`opencode -m omniroute/<model>`)                                                                     | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | pareho          |
| `omniroute setup-cline`    | Cline                              | `~/.cline/data/{globalState,secrets}.json` (CLI mode) + prints VS Code extension settings                                                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | pareho          |
| `omniroute setup-kilo`     | Kilo Code                          | Pinagsasama `~/.local/share/kilo/auth.json` (CLI) + `kilocode.*` sa VS Code `settings.json` kung mayroon                                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | pareho          |
| `omniroute setup-continue` | Magpatuloy / `cn` CLI              | `~/.continue/config.yaml` — `provider: openai` na mga modelo, susi sa pamamagitan ng `${{ secrets.OMNIROUTE_API_KEY }}`                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | pareho          |
| `omniroute setup-cursor`   | Cursor                             | Walang — ang nagpi-print ng mga in-app na hakbang (Cursor config ay opaque SQLite)                                                                                                         | `--remote` `--api-key` `--only` `--port`                                                                                                   | pareho          |
| `omniroute setup-roo`      | Roo Code                           | `~/.omniroute/roo-settings.json` (import doc) + set `roo-cline.autoImportSettingsPath` kung may VS Code `settings.json`                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | pareho          |
| `omniroute setup-crush`    | Crush                              | `~/.config/crush/crush.json` — `openai-compat` provider, susi sa pamamagitan ng `$OMNIROUTE_API_KEY`                                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | pareho          |
| `omniroute setup-zed`      | Zed                                | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provider (≤ 25 tool-capable na mga modelo), key sa pamamagitan ng `$OMNIROUTE_API_KEY`                                       | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | pareho          |
| `omniroute setup-goose`    | Gansa                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + prints env recipe                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | pareho          |
| `omniroute setup-aider`    | Aider                              | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + prints env recipe                                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | pareho          |
| `omniroute setup-qwen`     | Qwen Code                          | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` sa `~/.qwen/.env`                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | pareho          |
| `omniroute setup-gemini`   | Gemini CLI (katutubong Gemini API) | `~/.gemini/settings.json` — auth pagpili at modelo; `~/.gemini/.env` — key, server root at Gemini environment                                                                              | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | pareho          |
| `omniroute setup-5dive`    | 5dive (agent fleet)                | Walang nakasulat sa ilalim ng `$HOME` — ng 5dive** profile ng auth** (`/var/lib/5dive/auth-profiles/<name>/`) sa pamamagitan ng `5dive agent auth set`; root-only, tumatakbo sa fleet host | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | pareho          |
| `omniroute setup-whycodes` | WhyCodes                           | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); ang landas ay `$WHYCODES_HOME/config.toml` o `~/.whycodes/config.toml`                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | pareho          |
| `omniroute setup-omp`      | Oh My Pi (`omp`)                   | `~/.omp/agent/models.yml` (`providers.omniroute`, key sa pamamagitan ng env-var NAME) + opsyonal `modelRoles` merge sa `~/.omp/agent/config.yml`                                           | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | pareho          |
| `omniroute run <target>`   | Runtime launch (generic)           | Walang — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` na may tamang env at args; Qwen at Gemini ay gumagamit ng pansamantalang nakahiwalay na tahanan      | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | pareho          |
| `omniroute launch`         | Claude Code                        | Walang — na nagbubunga ng `claude` na may `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` na na-inject                                                                                         | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | pareho          |
| `omniroute launch <tool>`  | Anumang magagamit na tool          | Wala sa sarili mong config: per-launch config sa isang pribadong temp dir, isang session token                                                                                             | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | pareho          |
| `omniroute launch-codex`   | OpenAI Codex CLI                   | Walang — na nag-spawn `codex` sa `omniroute` provider na na-inject sa pamamagitan ng `-c` flag                                                                                             | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | pareho          |

Mga tala sa mga flag (na-verify sa source ng command):

- `--remote <url>` — gumamit ng remote OmniRoute (i-override `--port` at ang aktibong konteksto). `--api-key <key>` ay nagbibigay ng kredensyal para sa server na iyon (mga default sa `OMNIROUTE_API_KEY` env var, o ang token ng aktibong konteksto).
- `--only <patterns>` — mga substring na pinaghihiwalay ng kuwit; panatilihin lamang ang modelong IDs na tumutugma (hal. `--only glm,kimi`). Available sa `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — print kung ano mismo ang isusulat nang hindi hinahawakan ang filesystem. Magagamit sa bawat `setup-*` command** maliban sa** `setup-cursor` (na hindi kailanman nagsusulat ng isang file).
- `--model <id>` — kinakailangan (o interactive na pinili) para sa mga tool na walang modelong auto-discovery: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ang mga tool na iyon ay tumatanggap din `--yes` para sa mga hindi interactive na pagtakbo (na nangangailangan ng `--model`). Kinukuha ng `setup-opencode` `--model` upang itakda ang default na modelo sa nangungunang antas. `setup-omp` ay may modelong auto-discovery, kaya walang flag na kinakailangan: `--model` pins ang `default` role at `--role <name>=<id[:thinking]>` (repeatable, o `--roles-all`) merges per-role pins sa `modelRoles`; Ang mga halaga `@alias` ay sinipi sa nakasulat na YAML.
- `--model <id>` sa `omniroute run` ay sumusunod sa per-target na mga wiring ng manifest (`bin/cli/cli-manifest.mjs`):** katulong** tumatanggap `--model openai/<id>`, at** opencode** at** omp** makatanggap ng `--model omniroute/<id>` (ang prefix ay idinagdag lamang kapag hindi pa ito dinadala ng id);** qwen** at** Gemini** tumanggap ng id verbatim;** claude** nakukuha ito sa pamamagitan ng `ANTHROPIC_MODEL`,** gansa** sa pamamagitan ng `GOOSE_MODEL`,** whycodes** sa pamamagitan ng `-P omniroute -m <id>`, at** codex** sa pamamagitan ng `-c model_providers.omniroute.*` args.**Qwen ay ang tanging target na tumakbo na nangangailangan ng `--model`** — `omniroute run qwen` nang wala ito ay lumalabas `2` na may tahasang error.
- `--port <port>` — lokal na OmniRoute port (default `20128`, hindi pinansin kapag nakatakda ang `--remote` ). Ipakita sa lahat ng `setup-*` at parehong launcher.
- `omniroute run` exit codes: ang sariling exit code ng bata na CLI ay pinalaganap ng verbatim; `2` = di-wastong mga argumento (hindi sinusuportahang target, nawawala ang kinakailangang `--model`, container guard); `127` = ang target na binary ay wala sa `PATH`; `130`/`143`/`129` kapag ang paglunsad ay natapos ng `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = iba pang pagkabigo sa paglulunsad ng runtime.
- Ang dalawang launcher (`launch`, `launch-codex`) ay tumatanggap ng `--profile <name>` para pumili ng profile na isinulat ng `setup-claude` / `setup-codex`, kasama ang pass-through na args para sa pinagbabatayan na `claude` / `codex` binary.

Ang interactive na picker ay ibinabahagi din ng mga recipe ng pag-setup:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

Kasalukuyang nagdedelegate `configure` sa mga nasubok na recipe para sa `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes`, at `omp`. Ang mga entry ng catalog na IDE-only, MITM, at guide-only na catalog ay nananatiling tahasang mga daloy `setup-*` /manual at hindi ipinakita bilang mga nailunsad na target.

> `setup-opencode` ay ang** magaan na openai-compatible** pagsasama ng OpenCode. Mayroon ding mas mayamang plugin integration — `omniroute setup opencode` — na nag-i-install `@omniroute/opencode-plugin`. Ang mga ito ay iba't ibang mga utos; ang talahanayan sa itaas ay mga dokumento `setup-opencode`.
>
> Ang plugin ay may dalawang pakete, isa sa bawat OpenCode major, dahil ang dalawang loader ay umaasa sa magkaibang mga entrypoint: `@omniroute/opencode-plugin` para sa OpenCode v1 at `@omniroute/opencode-plugin-v2` para sa OpenCode v2. Ang v2 package ay bago (`0.1.0`) at sumusunod sa isang host contract na gumagalaw pa rin, kaya binabasa nito ang hugis OpenCode seeds sa draft ng catalog sa halip na ipagpalagay ang isa. I-install ito sa pamamagitan ng pagdaragdag ng `plugins` entry sa `opencode.json`; Ini-install pa rin ng `omniroute setup opencode` ang v1 package. Ang mga opsyon at ang pagkakasunod-sunod ng paghahanap ng kredensyal ay nasa package README.

---

## OpenCode 2.x: mga setting ng compatibility ng modelo

OpenCode 2.x (nasuri sa 2.4.5) ay nagbabasa ng opsyonal `compatibility` block sa bawat modelo. Sinasabi nito OpenCode ang tungkol sa mga quirks ng API sa likod ng modelong iyon. walang isinulat `setup-opencode`. Ang block ay umiiral lamang sa 2.x `providers` na mapa. Ang `provider` entry na isinusulat ng `setup-opencode` ay walang `compatibility` field sa mga modelo nito, kaya magdagdag ng pangalawang provider sa ilalim ng bagong id, gaya ng `omniroute-compat`.

| Setting                               | Itakda ito para sa                                                                                       | Anong ginagawa OmniRoute dito                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reasoningField: "reasoning_content"` | Mga modelo ng pag-iisip na nangangailangan ng kanilang pangangatwiran na ibalik, tulad ng DeepSeek, Kimi | Ipinapadala ng OpenCode ang field ng pangangatwiran sa bawat naunang mensahe ng assistant. Ino-on din nito `requireReasoning`, na naka-on na ang OpenCode para sa DeepSeek model id. OmniRoute ay nagpapanatili `reasoning_content` sa mga naunang tool-call turn para sa mga provider na nangangailangan nito.                                                                                                                                                                            |
| `supportsPromptCacheKey: true`        | Mga modelo na ang upstream ay tumatanggap `prompt_cache_key`                                             | OpenCode pagkatapos ay nagpapadala ng isang matatag `prompt_cache_key`. OmniRoute ay nagpapanatili ng isang susi na ipinadala ng kliyente sa halip na gumawa ng sarili nito, ginagamit ito bilang affinity key kapag ang isang combo ay nag-order ng mga target para sa mga hit ng cache, at pinapanatili ito sa katawan ng OpenAI-format. Ibinaba nito ang susi para sa NVIDIA NIM. Iwanan itong hindi nakatakda kapag tinanggihan ng upstream ang hindi kilalang mga patlang ng katawan. |

`cacheFormat` ay walang epekto para sa mga modelong Claude na inihahatid ng OmniRoute sa default na mode. Inilalagay OmniRoute ang sarili nitong mga breakpoint ng cache sa mga kahilingan Claude at ibinabagsak ang mga `cache_control` marker na idinaragdag ng OpenCode, dahil sa mga target na Claude-format ay pinapanatili nito ang mga marker ng kliyente para lamang sa Claude Code (at para sa mga tahasang marker sa mga target DigitalOcean ). Ang mga target na tumatanggap ng OpenAI-format na mga marker, gaya ng Bedrock at OpenRouter `anthropic/*` na mga modelo, ay nagpapanatili ng mga marker ng bawat kliyente.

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

Gamitin ang mga model id mula sa `/v1/models`. Pumili ng isa na may `opencode -m omniroute-compat/<model id>`. Tingnan ang [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) para sa kung paano ibinabalik OmniRoute ang pangangatwiran na bumaba ang isang kliyente.

---

## OpenCode 2.x: mga modelo Gemini at ang provider `google`

nagsisilbi ang OmniRoute sa Gemini na bumubuo ng API sa ilalim `/v1beta/models/<model>:generateContent` at `:streamGenerateContent`. Wala itong rutang `/v1beta/interactions` : ang isang kahilingan doon ay sumasagot `404` gamit ang code na `unknown_route`.

Sa OpenCode 2.x, magagamit ng `google` provider ang alinman sa dalawang APIs na ito. Pinipili OpenCode ang isa mula sa katalogo ng modelo nito, at hindi binabago ng `baseURL` na itinakda mo ang pagpipiliang iyon. Para sa isang modelo na minarkahan ng catalog para sa Mga Pakikipag-ugnayan API, ang isang `google` provider na may `settings.baseURL` na nakatakda sa OmniRoute ay tumatawag sa nawawalang ruta at nabigo sa `404`.

Upang gumamit ng gayong modelo, huwag itakda ang `baseURL` ng `google` provider. Sa halip, magdagdag ng OpenAI-compatible na provider, sa parehong hugis ng `omniroute-compat` sa seksyon sa itaas: package `@opencode/ai/providers/openai-compatible` at `baseURL` `http://localhost:20128/v1`. Gumamit ng model id mula sa `/v1/models` at piliin ito gamit ang `opencode -m omniroute-compat/<model id>`. Nagsusulat na `omniroute setup-opencode` ng isang provider na katugma sa OpenAI, kaya wala itong problemang ito.

---

## Lokal na paggamit

Sa OmniRoute na tumatakbo sa `localhost:20128`, patakbuhin lang ang setup command para sa iyong tool. Ang catalog ay kinukuha mula sa lokal na server.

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

Ilunsad nang hindi nagsusulat ng anumang config sa lahat (env-injection lamang):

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

## Remote na paggamit

Ituro ang anumang setup command sa isang remote OmniRoute gamit ang `--remote` + `--api-key`. Ang catalog ay kinukuha mula sa remote; ang config ay nakasulat sa iyong lokal na makina.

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

Sa halip na ipasa `--remote`/`--api-key` sa bawat oras, mag-log in nang isang beses at hayaan ang** aktibong konteksto** awtomatikong ibigay ang mga ito:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Tingnan ang [Remote Mode](./REMOTE-MODE.md) para sa mga konteksto, saklaw, at pamamahala ng token.

---

## 5dive agent fleets

[Ang 5dive](https://5dive.ai) ay nagpapatakbo ng isang fleet ng matagal nang coding agent, bawat isa ay isang systemd unit sa ilalim ng sarili nitong user ng Unix. Ito ay hindi isang coding CLI mismo, kaya walang bagay para sa `omniroute run` na ilunsad — `5dive` ay isang** i-configure-lamang** target.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Ang parehong mga form ay sumulat ng isang 5dive** profile ng auth** , at bawat upuan `claude` na nakatali sa profile na iyon ay nakikipag-usap kay OmniRoute. Tatlong bagay ang partikular sa target na ito:

- **Ito ay tumatakbo sa fleet host, bilang ugat.** Ang mga pandiwa ng 5dive ay kumikilos sa mga lokal na systemd unit at isang root-owned state dir; walang remote mode. Ang recipe ay muling gumagana sa pamamagitan ng `sudo` kapag ito ay hindi pa root (`--no-sudo` ay i-off iyon at i-print ang command sa halip).
- **Ang endpoint ay dapat na `https://` maliban kung ito ay loopback.** Ang API key ng ahente ay sumasakay sa URL na iyon sa bawat kahilingan, at tinatanggihan ng 5dive ang isang plaintext na off-box na endpoint. Ang pribadong LAN address ay hindi eksepsiyon.
- **Ang sariling modelong pin ng bawat upuan ay higit sa ranggo sa profile.** Ang profile ay may `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ngunit ang isang upuan na naka-pin pa rin sa isang stock model id ay nabigo sa unang pagkakataon na may _"May isyu sa napiling modelo"_. Ipasa ang `--agent <name>` (repeatable) para i-pin din ang mga upuan; ang recipe ay nagpi-print ng command kapag hindi mo ginawa.

Ang API key ay iniabot sa 5dive on** stdin** (`--api-key=-`), kaya hindi ito lilitaw sa `ps` output.

Itinuro ang profile sa isang OmniRoute** combo** sa halip na isang modelo ang nakakakuha ng fleet provider failover: kapag ang pangunahing endpoint ay naging hard-down sa kalagitnaan ng pagtakbo na naitala sa [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), natapos ng ahente ang mga natitirang hakbang nito sa fallback at hindi na lumabas sa outage.

---

## Qoder CLI bilang custom na provider (sa pamamagitan ng kamay)

Qoder CLI (`qodercli`) ay maaaring magpadala ng mga kahilingan nito sa isang OpenAI-compatible na endpoint na idineklara mo bilang custom na provider. Walang `setup-*` command at walang dashboard card para dito, kaya ikaw mismo ang mag-edit ng settings file. Ang seksyong ito ay tungkol sa Qoder CLI bilang isang kliyente ng OmniRoute. Ang Qoder provider na tinatawag OmniRoute ay inilarawan sa [Gabay sa Mga Provider](../getting-started/PROVIDERS-GUIDE.md).

Idagdag ang provider sa `~/.qoder/settings.json` at panatilihin ang mga susi na naroon na:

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

Pagkatapos ay i-export ang susi at piliin ang modelo na may `-m <provider id>/<model id>`. Magdagdag ng `-p` para sa isang one-shot run:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Gamitin ang OpenAI form na may `/v1`, tulad ng nasa itaas. idinaragdag ng Qoder `/chat/completions` sa landas ng `baseUrl`. Ang halaga ay dapat na isang HTTP(S) URL na walang mga kredensyal, query o fragment.
- **Susi.** `apiKey` ay kinakailangan, at ang kliyente ay nagrerekomenda ng isang sanggunian sa kapaligiran tulad ng `$OMNIROUTE_API_KEY` upang ang susi ay manatiling wala sa file. Ipadala ito bilang tagapagdala ng token (`authType: "bearer"`, ang default).
- **Provider id at model key.** Ang id (`omniroute` sa itaas) ay nagsisimula sa isang titik o digit at naglalaman lamang ng mga titik, digit, tuldok, underscore at gitling. `qoder` at `qwen-subscription` ay nakalaan. Hinahati Qoder ang `-m` value sa unang `/`: pinipili ng kaliwang bahagi ang provider at ang kanang bahagi ay ang model id, kaya pinipili `-m omniroute/glm/glm-5.2` ang modelong `glm/glm-5.2`.
- **window ng konteksto.** Ang isang modelong walang `models` entry ay nakakakuha ng mga konserbatibong default ng kliyente. Ilista ang bawat modelong ginagamit mo at itakda `contextWindow` sa `context_length` nito mula sa `GET /v1/models`.
- **Kinakailangan ng account.** Qoder ay nagbibigay-daan sa isang custom na modelo ng provider na tumakbo lamang para sa isang naka-log-in na account na mayroong `allow_byok` feature switch sa antas 2 o mas mataas. Ang ibang mga account at account ng serbisyo ay tinatanggihan bago umabot sa OmniRoute ang anumang kahilingan. Naka-off din ang mga custom na provider sa `--bare` run. Binabasa ito mula sa pinagmulan ng kliyente at hindi sinusubok gamit ang isang live na account.

---

## Base URL convention (kung aling mga tool ang gusto `/v1`)

Inilalantad OmniRoute ang OpenAI surface sa `/v1`, ang Anthropic surface sa ugat, at isang native Gemini surface sa `/v1beta`. Ang bawat pagsasama ay naka-wire sa form na inaasahan ng tool nito (na-verify sa source ng command):

| Pagsasama                                                                  | Base URL ang nakasulat | `/v1`?                                                    |
| -------------------------------------------------------------------------- | ---------------------- | --------------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | ugat                   | Walang — Cline na nagdaragdag ng `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | ugat                   | Walang — Goose ang nagdaragdag sa landas                  |
| `setup-aider` (`OPENAI_API_BASE`)                                          | ugat                   | Walang — LiteLLM na nagdaragdag ng `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | kasama si `/v1`        | Oo                                                        |
| Crush, hand-made `anthropic` provider (`base_url`)                         | ugat                   | Walang — Crush na nakakabit `/v1/messages`                |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | kasama si `/v1`        | Oo                                                        |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | ugat                   | Walang — Claude Code na nagdaragdag ng `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | kasama si `/v1`        | Oo                                                        |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | kasama si `/v1`        | Oo                                                        |
| `setup-omp` (`providers.omniroute.baseUrl` sa `~/.omp/agent/models.yml`)   | kasama si `/v1`        | Oo                                                        |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | ugat                   | Walang — ang SDK ay nagdaragdag `/v1beta/models/…`        |
| `setup-5dive` (`ANTHROPIC_BASE_URL` sa auth profile)                       | ugat                   | Walang — Claude Code na nagdaragdag ng `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | kasama si `/v1`        | Oo — WhyCodes posts `/chat/completions`                   |

Crush note: hindi inaalis ng isang Crush provider na may uri na `anthropic` (o `messages`) `/v1` mula sa `base_url` nito, kaya ang base URL na nagtatapos sa `/v1` ay gumagawa ng Crush na post `/v1/v1/messages`. Hinahain din ng OmniRoute ang dobleng landas na iyon (ito ay muling isinulat sa `/v1/messages`), ngunit ang ugat URL ay ang malinis na anyo. Ang `openai-compat` provider na isinusulat `setup-crush` ay ibang uri at pinapanatili `/v1`.

---

## Anthropic Messages na format para sa mga custom na provider

Cline, jcode at OpenCode ay maaari ding makipag-usap sa OmniRoute sa Anthropic Messages format. Walang `setup-*` command ang nagsusulat ng form na ito, kaya itinakda mo ito sa pamamagitan ng kamay. Dalawang panuntunan ang sumasaklaw sa lahat ng mga ito:

- **Ang batayang URL ay dapat magtapos sa `/v1`.** Ang mga kliyenteng ito ay nagdaragdag `/messages` sa base URL, at OmniRoute ay nagsisilbing `/v1/messages` lamang. Wala itong hubad na ruta `/messages` o muling pagsusulat, kaya hindi gumagana `http://localhost:20128` na walang `/v1`.
- **Ipadala ang OmniRoute key bilang `x-api-key`** kasama ang `anthropic-version` header. Lahat ng tatlong kliyente ay nagpadala ng pareho. tinatanggap din `Authorization: Bearer`.

| Kliyente         | Kung saan ito itatakda                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` ng `anthropic` provider (tingnan sa ibaba)                    |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, API-key mode (binalewala ito ng isang OAuth login) |
| OpenCode 2.4.5   | `options.baseURL` ng isang provider na gumagamit ng `@ai-sdk/anthropic` (tingnan sa ibaba)         |

**Cline.** Tinatanggihan `cline auth` `--baseurl` para sa provider `anthropic`, kaya isulat ang base URL sa `settings/providers.json` file sa direktoryo ng data Cline. Panatilihin ang anumang iba pang mga provider na nasa file na:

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

Para sa Cline ang OpenAI-compatible na path na isinulat ng `setup-cline` ay nananatiling default. Gamitin lang ang form sa itaas kapag gusto mo ang Messages format.

**jcode.** Sa API-key mode, ang jcode ay nag-post sa `$ANTHROPIC_BASE_URL/messages` na may `x-api-key` at `anthropic-version`. Itakda ang key sa paraang inaasahan ng jcode para sa isang Anthropic API key (ang `ANTHROPIC_API_KEY` variable) at ilagay ang OmniRoute key doon. Kung nakatakda ang `ANTHROPIC_AUTH_TOKEN`, ginagamit ng jcode ang value na iyon sa halip at ipinapadala ito bilang `Authorization: Bearer`.

**OpenCode.** Magdagdag ng pangalawang provider sa tabi ng isinulat `setup-opencode`. Panatilihin ang `{env:OMNIROUTE_API_KEY}` reference upang ang susi ay manatiling wala sa file:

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

Hinubad OpenCode ang isang sumusunod `/` mula sa base URL at idinadagdag `/messages`. Hindi ito nagdadagdag `/v1`, kaya isulat mo ito sa iyong sarili. Piliin ang modelo na may `opencode -m omniroute-anthropic/<model>`.

---

## Pagpapanatiling naka-update ang native deps: `--include=optional`

Kapag nag-update ka gamit ang `omniroute update` (pagkatapos kumpirmahin, o gamit ang `--apply`), pinapatakbo OmniRoute ang pag-install gamit ang `--include=optional` na naka-baked sa:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ito ay** hindi** isang flag na ipinapasa mo sa `omniroute update` — ito ay palaging inilalapat ng updater. Ginagarantiyahan nito ang `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, ang LLMLingua SLM stack) na mabubuhay sa pag-update kahit na ang iyong npm config ay may `omit=optional` set, na kung hindi man ay tahimik na ibababa ang native SQLite driver at OS-keyring binding. Upang i-preview ang eksaktong utos nang hindi nag-aaplay:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Iba pang mga `omniroute update` flag (na-verify sa pinagmulan): `--check` (exit 1 kung lipas na), `--apply` (i-install nang hindi sinenyasan), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (tingnan sa ibaba).

### Pagbawi mula sa isang nabigong pag-update: `--rollback-on-failure`

Ini-install ng `omniroute update --rollback-on-failure` (naka-off bilang default) ang eksaktong bagong bersyon at, kung hindi ito mapatunayang malusog, ibabalik ang nakaraang bersyon at ang data nito. Ganoon din ang ginagawa ng button ng pag-update ng dashboard kapag naka-on ang feature na flag na `MANAGED_UPDATE_ROLLBACK_ENABLED` (tingnan ang [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Kapag naka-off ang opsyon o ang flag, `omniroute update` at ang dashboard ay kumikilos nang eksakto tulad ng dati.

**Sinusuportahan:** isang pandaigdigang npm install sa Linux, tumatakbo bilang serbisyong pinamamahalaan ng CLI (`omniroute serve --daemon`, ang pid file sa ilalim ng `DATA_DIR/server/`).** Hindi suportado** (pinapanatili ng update ang daloy ngayon, na may mensaheng nagsasabi kung bakit): Docker, Electron, Windows, mga pag-install mula sa source, ang foreground supervisor (`omniroute serve` without `--daemon`), at mga serbisyong pinapatakbo ng systemd o pm2. Ang isang suportadong host ay tinatanggihan bago ang anumang pagbabago kapag ang isa pang pinamamahalaang pag-update ay tumatakbo o kapag ang disk ay hindi mahawakan ang snapshot.

Ano ang ginagawa nito, sa pagkakasunud-sunod:

1. Pre-flight: sinusuri ang cut sa itaas, ang naka-install na bersyon, ang kapaligiran ng serbisyo (direktoryo ng data, port, walang TLS) at ang libreng espasyo sa disk.
2. Nagsisimula ng hiwalay na coordinator na tumatakbo mula sa isang kopya sa labas ng package tree, dahil pinapalitan `npm install -g` ang punong iyon. Kailangan nito ng eksklusibong lock at itinatala ang estado nito sa `DATA_DIR/managed-update/<operation id>/state.json`.
3. Ihihinto ang serbisyo, pagkatapos ay kopyahin `DATA_DIR` (nang walang `managed-update/`) at ang naka-install na package sa direktoryo ng operasyon na iyon.
4. Tumatakbo `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, sisimulan muli ang serbisyo at maghihintay ng hanggang 3 minuto para maging handa.
5. Ang pagiging handa ay nangangahulugang isang proseso na hindi isa sa mga nahinto, ang target na bersyon sa disk, at `/api/health/ping` na sumasagot sa 200 (sinusuri nito SQLite). Ang 200 ng isang lumang proseso ay hindi binibilang.
6. Kung nabigo iyon, ihihinto nito ang kandidato, inililipat ang data ng kandidato at ang nabigong package tree sa isang tabi (`candidate-data/` at `<package>.failed-<id>`; pinananatili ang mga ito para sa diagnosis, hindi natatanggal), nire-restore ang snapshot nang isang beses, sisimulan ang nakaraang bersyon at pinatutunayan na handa ito sa parehong paraan.

Ang resulta ay isa sa `updated`, `rolled-back` (exit 1, tumatakbo muli ang nakaraang bersyon), `manual-recovery` (exit 1) o `unsupported`. Pagkatapos `manual-recovery` ang snapshot ay napanatili at ang command ay nagpi-print ng mga hakbang; sa madaling salita: patakbuhin ang `omniroute stop`, itabi ang kasalukuyang mga nilalaman `DATA_DIR` (huwag tanggalin ang mga ito), kopyahin `DATA_DIR/managed-update/<operation id>/data-snapshot/` pabalik, muling i-install ang nakaraang bersyon kung kinakailangan (`npm install -g omniroute@<previous>`), pagkatapos ay `omniroute serve --daemon`. Ang isang kopya ng nakaraang pakete ay nasa tabi ng snapshot ng data (`previous-package/`). Sa tagumpay at sa isang malinis na rollback ang mga kopya ng snapshot ay tinanggal; ang file ng estado, ang mga log at ang pinananatiling mga artifact ng pagkabigo ay nananatili.

Mga limitasyong dapat malaman tungkol sa: ang serbisyo ay hindi gumagana habang ang pakete ay ipinagpapalit, at ang kandidato ay sumasagot sa totoong trapiko sa panahon ng pagiging handa nito. Ang isang dashboard session ay nakakakita ng isang maikling outage; pinapanatili ng page ang huling kilalang yugto at binabasa ang huling resulta ng id (`GET /api/system/version?operationId=<id>`, management auth) sa sandaling bumalik ang server.

---

## Google Gemini CLI sa pamamagitan ng `omniroute run gemini`

Na-verify ang contract laban sa `@google/gemini-cli` 0.50.0: sinusunod ng CLI ang
`GOOGLE_GEMINI_BASE_URL` at nagpapadala ng `POST /v1beta/models/<model>:generateContent`
(at `:streamGenerateContent?alt=sse`) dito — eksaktong native
Gemini surface (`/v1beta`) ng OmniRoute. Awtomatikong kino-configure iyon ng `omniroute run gemini`:

- `GOOGLE_GEMINI_BASE_URL` → ang aktibong OmniRoute base URL (root, walang `/v1`);
- `GEMINI_API_KEY` → ang na-resolve na kredensiyal ng OmniRoute (option/env/context);
- isang **pansamantala at nakahiwalay na `GEMINI_CLI_HOME`** na ang `.gemini/settings.json`
  ay pumipili ng `gemini-api-key` auth, upang hindi kailanman ma-override ng nakaimbak na Google OAuth session (Code Assist)
  ang launch na nakadirekta sa OmniRoute — inaalis pagkatapos mag-exit;
- **kalinisan ng env**: inaalis sa child env ang `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` at `GOOGLE_GENAI_USE_GCA` (na magre-redirect
  ng auth sa Vertex/Code Assist), at itinatakda ang `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  bilang karagdagang fallback — tumatanggap din ang iba pang mga target ng `run` ng parehong
  pagtrato para sa kani-kanilang magkasalungat na variable;
- pag-inject ng `--model <id>` mula sa `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Nalalapat pa rin ang workspace-trust guard ng Gemini sa headless mode — ikaw mismo ang magpasa ng
`--skip-trust` (o interaktibong pagkatiwalaan ang directory); sadyang hindi ito
bina-bypass ng launcher. Naiiba ang launcher na ito sa **ACP
registration** (`src/lib/acp/registry.ts`, `gemini --acp`), na nananatiling
agent-protocol integration para sa `/dashboard/acp-agents`.

---

## Mag-update ng naka-install Antigravity CLI

Sa makina kung saan mo pinapatakbo Antigravity CLI, gamitin ang:

```bash
omniroute runtime update-agy
agy --version
```

Hinahanap ng command `agy` sa PATH ng iyong terminal (`agy.exe` sa Windows) at pinapatakbo ang [native updater](https://antigravity.google/docs/cli/reference#command-line-subcommands) ng Google. Pinipili ng updater ang pinakabagong release at iuulat ang resulta sa iyong terminal. Kailangan nito ng access sa network sa Google at pahintulot sa pagsulat para sa pag-install. Itakda ang `HTTPS_PROXY` sa iyong terminal bago patakbuhin ang command kung nangangailangan ng proxy ang iyong network. I-restart ang anumang tumatakbong Antigravity session pagkatapos makumpleto ang isang update.

---

## DeepSeek Harness (`dsh`) gamit ang kamay

Kino-configure `omniroute launch deepseek` ang DeepSeek Harness para sa isang session nang hindi hinahawakan ang iyong mga file (tingnan [LAUNCH.md](./LAUNCH.md) ). Para gumamit na lang ng paulit-ulit na setup, ituro ang harness sa OmniRoute mismo. Walang `setup-*` command at walang dashboard card para dito.

Nakikipag-usap DeepSeek Harness sa DeepSeek Messages API (ang Anthropic Messages format) at nag-post sa `<base>/v1/messages`. nagsisilbi OmniRoute sa rutang iyon.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Gamitin ang OmniRoute root na walang `/v1`, tulad ng nasa itaas. Ang harness ay nagdaragdag `/v1/messages`. Gumagamit muli ito ng eksaktong panghuling `/v1` segment, kaya binibigyan ng `http://127.0.0.1:20128/v1` ang parehong URL. Anumang ibang path prefix ay mananatili sa harap ng `/v1/messages`: `http://host/api` posts to `/api/v1/messages`. Ang halaga ay dapat na isang HTTP(S) URL na walang mga kredensyal, query o fragment.
- **Kung saan ito binabasa.** Binabasa ng harness ang variable na iyon mula sa kapaligiran na nagsisimula `dsh` o mula sa `$DSH_HOME/.env`. Ang isang `.env` sa isang direktoryo ng proyekto ay sinasadyang binabalewala.
- **Susi.** `DEEPSEEK_API_KEY` ay ipinadala bilang `x-api-key` kasama ng `anthropic-version`. Tinatanggap OmniRoute ang pares na iyon bilang API key, kaya maglagay ng OmniRoute key doon.
- **Listahan ng modelo.** Ang harness ay humihingi ng `/models` sa opisyal na pinagmulan DeepSeek. Sa pamamagitan ng OmniRoute ay hindi ito naglilista ng mga modelo, kaya ipahayag ang mga gusto mo sa `llm-deepseek` entry ng `$DSH_HOME/profiles/<profile>/cordis.patch.yml` at ipahayag muli ang mga field na iyong itinatago:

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

  Ang pagpapalit `models` ay papalitan ang buong listahan. Ang model id ay napupunta sa OmniRoute na hindi nagbabago.

- **Session id.** Ipinapadala ng harness ang session id nito sa `x-deepseek-harness-session-id`. Hindi binabasa OmniRoute ang header na iyon, kaya ang pag-pin ng account ayon sa session ay bumabalik sa unang mensahe ng pag-uusap.

---

## Tunay na smoke sweep (opt-in)

Ang deterministikong pagbabalik ng plano sa paglulunsad ay tumatakbo sa CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Upang patunayan ang REAL binary laban sa isang REAL OmniRoute server, mayroong isang opt-in harness sa `tests/integration/upstream-cli-smoke.int.test.ts`. Hindi ito awtomatikong tumatakbo (bawat sub-test ay lumalaktaw maliban kung `RUN_CLI_SMOKE=1`), pumasa sa kredensyal sa pamamagitan ng env-var NAME (never by value), nagre-redact ng mga string na hugis key mula sa anumang naitala na output, nilaktawan ang mga target na hindi naka-install ang binary, at inuuri ang mga pagkabigo bilang auth / upstream / config sa halip na isang boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opsyonal: pinaghihigpitan ng `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` ang sweep; Ino-override ng `OMNIROUTE_SMOKE_TIMEOUT_MS` ang 120s bawat target na timeout.

---

## Idiskonekta, muling kumonekta o i-uninstall

Kinukuha `omniroute config disconnect <tool>` OmniRoute mula sa Claude Code (`claude`) o Codex (`codex`). Kapag may backup mula sa bago OmniRoute, ibinabalik nito ang mga halagang mayroon doon sa mga setting. Ang Codex `OPENAI_API_KEY` sa `~/.codex/auth.json` ay ang exception: ito ay aalisin lamang, hindi na maibabalik, kaya ibalik ang iyong sariling susi kung mayroon ka. Kinokopya `omniroute config reconnect <tool>` ang mga setting OmniRoute mula sa pinakabagong backup na kinuha habang nakakonekta ang tool. Parehong gumagana sa OmniRoute na tumigil: ine-edit nila ang sariling mga file ng tool at muling ginagamit ang mga backup sa `<DATA_DIR>/backups/<tool>/`. Tingnan [Kapag OmniRoute mismo ay hindi maabot](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Code ay binibilang na konektado sa OmniRoute kapag `env.ANTHROPIC_BASE_URL` nito ay isang localhost address sa port ng OmniRoute, o isang URL OmniRoute ang nagsulat doon mismo: ang dashboard na Ilapat at itinatala `omniroute config set claude` ang bawat URL na isinusulat nila sa `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Ang anumang iba pang URL ay ang iyong sariling provider, na ibinabalik ng `disconnect` at pinapalitan `reconnect`. Ang dashboard card ay gumagamit ng parehong pagsubok. Ang remote o tunnel URL na na-type mo sa `settings.json` gamit ang kamay ay binibilang kapag inilapat mo ito mula sa OmniRoute.

Inalis `omniroute uninstall` ang pandaigdigang npm package at pinapanatili ang direktoryo ng data. Binura rin ng `omniroute uninstall --full` ang direktoryo ng data, pagkatapos kopyahin ang mga backup ng configuration ng kliyente mula dito. Tingnan ang [Gabay sa Pag-uninstall](./UNINSTALL.md).

## Tingnan din

- [Claude Code configuration](./CLAUDE-CODE-CONFIGURATION.md) — ang mas malalim na Claude Code guide
- [Codex CLI configuration](./CODEX-CLI-CONFIGURATION.md) — ang isang beses `[model_providers.omniroute]` base setup
- Mga konteksto ng [Remote Mode](./REMOTE-MODE.md) —, mga saklaw na access token, pagmamaneho ng isang malayuang server
- [CLI Tools reference](../reference/CLI-TOOLS.md) — ang buong catalog ng mga sinusuportahang tool + dashboard page
- [Gabay sa Pag-setup ng](./SETUP_GUIDE.md) mga pamamaraan sa pag-install — at unang pagtakbo sa onboarding
- [Ang session affinity](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` ay nagpapanatili ng isang account bawat session para sa sinumang provider, kabilang ang Qoder; iniiwan ito ng default `0`
- [I-uninstall ang Guide](./UNINSTALL.md) — ibalik ang configuration ng client at alisin ang OmniRoute
