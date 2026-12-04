# CLI Integrations (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Para sa nakabahaging executable na manifest, mga pinaghihigpitang child environment at patuloy na pag-setup Gemini, tingnan [ang mga kontrata sa paglulunsad CLI](./CLI-LAUNCH-CONTRACTS.md).

Nagpapadala OmniRoute ng pamilya ng mga `setup-*` command na nagko-configure ng coding CLI (Codex, Claude Code, OpenCode, Cline, …) para gamitin OmniRoute bilang backend — nito para makausap ang tool** isa** mga ruta ng endpoint at OmniRoute sa tamang provider na may auto-fallback. Ginagamit ng mga command sa pag-setup ang iyong aktibong lokal o malayuang konteksto OmniRoute at i-configure ang tool sa** iyong** makina. Ang mga recipe na nakabatay sa catalog ay kumukuha ng mga modelo mula sa server; tumatanggap ang mga single-model recipe `--model` o prompt para sa isang modelong ID. Ang API key ay nire-reference ng isang environment variable kung saan man ito sinusuportahan ng tool. Ang mga command na nagpapatuloy sa isang tool-local na environment file ay nakatala sa ibaba.

Ang catalog at ang mga utos ng automation ay sumasaklaw sa iba't ibang hanay ng mga tool:

| Ibabaw                         | Bilangin | Ano ang ibig sabihin nito                                                              |
| ------------------------------ | -------- | -------------------------------------------------------------------------------------- |
| Katalogo ng tool               | 39       | Mga dokumentadong tool at ahente sa coding, kabilang ang mga manual at IDE integration |
| `omniroute run <target>`       | 8        | Ilunsad ang mga adapter na nagbibigay ng endpoint, mga kredensyal at modelo ng target  |
| `omniroute configure <target>` | 12       | Mga interactive na recipe ng configuration na sinusuportahan ng mga `setup-*` command  |
| utos `setup-*`                 | 16       | Mga nakarehistrong command sa pag-setup, kasama ang pag-setup ng guided/manual editor  |

Ipinapakita ng mga bilang ang [tool manifest](../../config/cli-tools-manifest.json) at [command registry](../../bin/cli/commands/registry.mjs) sa 2026-11-17. Ang isang entry sa catalog ay hindi nagpapahiwatig ng isang launch adapter. Tingnan ang [CLI tool catalog](../reference/CLI-TOOLS.md) para sa buong imbentaryo.

Mayroon ding generic na launcher — `omniroute run <target>` — na naglalabas `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` o `whycodes` na may tamang env na na-inject, nang hindi nagsusulat ng anumang config. Ang mga target at ang kanilang mga alias ay nagmula sa canonical manifest `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), at `omniroute completion` ay nag-aalok ng parehong manifest-derived na target na salita. Nagsisimula `omniroute launch <tool>` ng suportadong coding tool na may token sa bawat paglunsad ng session at isang listahan ng modelo na binuo mula sa mga provider na iyong ikinonekta, at awtomatikong magsisimula ng lokal na gateway kapag walang tumatakbo (tingnan [LAUNCH.md](./LAUNCH.md) ). Nananatiling available ang mga legacy na per-tool launcher — `omniroute launch` na walang pangalan ng tool (Claude Code) at `omniroute launch-codex` (Codex) —.

Available ang onboarding ng provider mula sa parehong konteksto local/remote. Pinapanatili ng mga API-first na command sa ibaba ang pagpapatotoo ng pamamahala na hiwalay sa mga kredensyal ng provider at hindi kailanman magpi-print ng kredensyal sa structured na output:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Para sa mga script, mas gusto ang `--credential-stdin` o `--credential-env`; `--credential` ay pinanatili para sa kinokontrol na lokal na paggamit. Nangangailangan ang `providers remove` `--yes` sa isang non-interactive na terminal, at lahat ng limang command ay pinarangalan ang aktibong konteksto o ang pandaigdigang `--base-url`/`--api-key` na mga opsyon.

Tinatanggihan ng mga tagapili ng provider ang mga hindi malinaw na prefix ID, pangalan o pangalan ng provider; gumamit ng buong koneksyon ID kapag nagtutugma ang ilang koneksyon. Gumawa at mag-edit ng mga command na basahin ang naka-save na koneksyon pabalik, at ang pag-alis ay nagpapatunay na hindi na ito nababasa. Nilaktawan ng isang import ang isang umiiral na pares provider/name. Hindi ma-override ng mga na-import na entry ang endpoint ng pamamahala, konteksto o mga kredensyal ng pamamahala na ibinigay sa CLI.

Para sa isang beses, sulat-kamay na pag-setup ng base ng dalawang pinakamayamang pagsasama, tingnan ang bawat tool na deep dives:

- [Claude Code configuration](./CLAUDE-CODE-CONFIGURATION.md)
- [pagsasaayos ng Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — drive ng remote OmniRoute (VPS / Tailnet) mula sa iyong laptop
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — ang OmniCopilot extension; maaari din nitong patakbuhin ang mga `setup-*` command na ito para sa iyo mula sa loob ng editor

---

## Master table

Ang bawat utos ay nagpaparangal sa** aktibong konteksto** (itakda sa `omniroute connect`, tingnan ang [Remote Mode](./REMOTE-MODE.md) ) o tahasang mga flag `--remote <url> --api-key <key>`. Ang ibig sabihin ng "Local vs remote" sa ibaba ay: na walang mga flag na tina-target nito ang `http://localhost:20128`; na may `--remote` (o isang aktibong remote na konteksto) kino-configure nito ang server na iyon bilang backend at isinusulat ang config nang lokal. Ang mga recipe na nakabatay sa catalog ay kumukuha din ng mga modelo mula sa server na iyon.

| Utos                       | Tool                               | Kung ano ang isinusulat nito                                                                                                                                                               | Mga susing watawat                                                                                                                         | Lokal vs remote |
| -------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                   | `~/.codex/<name>.config.toml` — isang profile sa bawat katugmang modelo ng text (`codex --profile <name>`)                                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | pareho          |
| `omniroute setup-claude`   | Claude Code                        | `~/.claude/profiles/<name>/settings.json` — isang profile sa bawat katugmang modelo (`CLAUDE_CONFIG_DIR`)                                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | pareho          |
| `omniroute setup-opencode` | OpenCode (openai-compatible)       | `~/.config/opencode/opencode.json` — `omniroute` provider sa bawat modelo ng catalog (`opencode -m omniroute/<model>`)                                                                     | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | pareho          |
| `omniroute setup-cline`    | Cline                              | `~/.cline/data/{globalState,secrets}.json` (CLI mode) + prints VS Code extension settings                                                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | pareho          |
| `omniroute setup-kilo`     | Kilo Code                          | Pinagsasama `~/.local/share/kilo/auth.json` (CLI) + `kilocode.*` sa VS Code `settings.json` kung mayroon                                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | pareho          |
| `omniroute setup-continue` | Magpatuloy / `cn` CLI              | `~/.continue/config.yaml` — `provider: openai` na mga modelo, susi sa pamamagitan ng `${{ secrets.OMNIROUTE_API_KEY }}`                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | pareho          |
| `omniroute setup-cursor`   | Cursor                             | Walang — na nagpi-print ng mga in-app na hakbang (Cursor config ay opaque SQLite)                                                                                                          | `--remote` `--api-key` `--only` `--port`                                                                                                   | pareho          |
| `omniroute setup-roo`      | Roo Code                           | `~/.omniroute/roo-settings.json` (import doc) + set `roo-cline.autoImportSettingsPath` kung may VS Code `settings.json`                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | pareho          |
| `omniroute setup-crush`    | Crush                              | `~/.config/crush/crush.json` — `openai-compat` provider, susi sa pamamagitan ng `$OMNIROUTE_API_KEY`                                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | pareho          |
| `omniroute setup-zed`      | Zed                                | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provider (≤ 25 tool-capable na mga modelo), key sa pamamagitan ng `$OMNIROUTE_API_KEY`                                       | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | pareho          |
| `omniroute setup-goose`    | Gansa                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + prints env recipe                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | pareho          |
| `omniroute setup-aider`    | Aider                              | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + prints env recipe                                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | pareho          |
| `omniroute setup-qwen`     | Qwen Code                          | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` sa `~/.qwen/.env`                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | pareho          |
| `omniroute setup-gemini`   | Gemini CLI (katutubong Gemini API) | `~/.gemini/settings.json` — auth pagpili at modelo; `~/.gemini/.env` — key, server root at Gemini environment                                                                              | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | pareho          |
| `omniroute setup-5dive`    | 5dive (agent fleet)                | Walang nakasulat sa ilalim ng `$HOME` — ng 5dive** profile ng auth** (`/var/lib/5dive/auth-profiles/<name>/`) sa pamamagitan ng `5dive agent auth set`; root-only, tumatakbo sa fleet host | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | pareho          |
| `omniroute setup-whycodes` | WhyCodes                           | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); ang landas ay `$WHYCODES_HOME/config.toml` o `~/.whycodes/config.toml`                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | pareho          |
| `omniroute run <target>`   | Runtime launch (generic)           | Walang — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` na may tamang env at args; Qwen at Gemini ay gumagamit ng pansamantalang nakahiwalay na tahanan      | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | pareho          |
| `omniroute launch`         | Claude Code                        | Walang — na nagbubunga ng `claude` na may `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` na na-inject                                                                                         | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | pareho          |
| `omniroute launch <tool>`  | Anumang magagamit na tool          | Wala sa sarili mong config: per-launch config sa isang pribadong temp dir, isang session token                                                                                             | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | pareho          |
| `omniroute launch-codex`   | OpenAI Codex CLI                   | Walang — na nag-spawn `codex` sa `omniroute` provider na na-inject sa pamamagitan ng `-c` flag                                                                                             | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | pareho          |

Mga tala sa mga flag (na-verify sa source ng command):

- `--remote <url>` — gumamit ng remote OmniRoute (i-override `--port` at ang aktibong konteksto). `--api-key <key>` ay nagbibigay ng kredensyal para sa server na iyon (mga default sa `OMNIROUTE_API_KEY` env var, o ang token ng aktibong konteksto).
- `--only <patterns>` — mga substring na pinaghihiwalay ng kuwit; panatilihin lamang ang modelong IDs na tumutugma (hal. `--only glm,kimi`). Available sa `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — print kung ano mismo ang isusulat nang hindi hinahawakan ang filesystem. Magagamit sa bawat `setup-*` command** maliban sa** `setup-cursor` (na hindi kailanman nagsusulat ng isang file).
- `--model <id>` — kinakailangan (o interactive na pinili) para sa mga tool na walang modelong auto-discovery: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Tumatanggap din ang mga tool na iyon `--yes` para sa mga non-interactive na pagtakbo (na nangangailangan ng `--model`). `setup-opencode` ay tumatagal ng `--model` upang itakda ang default na top-level na modelo.
- `--model <id>` sa `omniroute run` ay sumusunod sa per-target na mga wiring ng manifest (`bin/cli/cli-manifest.mjs`):** katulong** tumatanggap `--model openai/<id>` at** opencode** `--model omniroute/<id>` (ang prefix ay idinaragdag lamang kapag hindi pa ito dinadala ng id);** qwen** at** Gemini** tumanggap ng id verbatim;** claude** nakukuha ito sa pamamagitan ng `ANTHROPIC_MODEL`,** gansa** sa pamamagitan ng `GOOSE_MODEL`,** whycodes** sa pamamagitan ng `-P omniroute -m <id>`, at** codex** sa pamamagitan ng `-c model_providers.omniroute.*` args.**Qwen ay ang tanging target na tumakbo na nangangailangan ng `--model`** — `omniroute run qwen` kung wala ito ay lumalabas `2` na may tahasang error.
- `--port <port>` — lokal na OmniRoute port (default `20128`, hindi pinansin kapag nakatakda ang `--remote` ). Ipakita sa lahat ng `setup-*` at parehong launcher.
- `omniroute run` exit codes: ang sariling exit code ng CLI ay pinalaganap ng verbatim; `2` = di-wastong mga argumento (hindi sinusuportahang target, nawawala ang kinakailangang `--model`, container guard); `127` = ang target na binary ay wala sa `PATH`; `130`/`143`/`129` kapag ang paglulunsad ay natapos ng `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = iba pang pagkabigo sa paglulunsad ng runtime.
- Ang dalawang launcher (`launch`, `launch-codex`) ay tumatanggap ng `--profile <name>` para pumili ng profile na isinulat ng `setup-claude` / `setup-codex`, kasama ang pass-through na args para sa pinagbabatayan na `claude` / `codex` binary.

Ang interactive na tagapili ay ibinabahagi rin ng mga recipe ng pag-setup:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
```

Kasalukuyang nagdedelegate `configure` sa mga nasubok na recipe para sa `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, at `whycodes`. Ang IDE-only, MITM, at guide-only na mga entry sa catalog ay nananatiling tahasang mga `setup-*`/manual na daloy at hindi ipinakita bilang mga nailunsad na target.

> `setup-opencode` ay ang** magaan na openai-compatible** pagsasama ng OpenCode. Mayroon ding mas mayamang plugin integration — `omniroute setup opencode` — na nag-i-install `@omniroute/opencode-plugin`. Ang mga ito ay iba't ibang mga utos; ang talahanayan sa itaas ay mga dokumento `setup-opencode`.
>
> Ang plugin ay may dalawang pakete, isa sa bawat OpenCode major, dahil ang dalawang loader ay umaasa sa magkaibang mga entrypoint: `@omniroute/opencode-plugin` para sa OpenCode v1 at `@omniroute/opencode-plugin-v2` para sa OpenCode v2. Ang v2 package ay bago (`0.1.0`) at sumusunod sa isang host contract na gumagalaw pa rin, kaya binabasa nito ang hugis OpenCode seeds sa draft ng catalog sa halip na ipagpalagay ang isa. I-install ito sa pamamagitan ng pagdaragdag ng `plugins` entry sa `opencode.json`; Ini-install pa rin ng `omniroute setup opencode` ang v1 package. Ang mga opsyon at ang pagkakasunod-sunod ng paghahanap ng kredensyal ay nasa package README.

---

## Lokal na paggamit

Kapag tumatakbo ang OmniRoute sa `localhost:20128`, patakbuhin lang ang setup command para sa iyong tool. Kinukuha ang catalog mula sa lokal na server.

```bash
# Codex: magsulat ng isang profile para sa bawat tumugmang model sa ~/.codex/
omniroute setup-codex
codex --profile glm52            # gumamit ng nabuong profile

# Claude Code: magsulat ng mga profile para sa bawat model, pagkatapos ay maglunsad ng isa
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: isulat ang provider na compatible sa openai kasama ang lahat ng model sa catalog
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # nire-reference sa pamamagitan ng {env:OMNIROUTE_API_KEY}, hindi kailanman nasa disk
opencode -m omniroute/glm/glm-5.2 "..."

# Kailangan ng tahasang model ang mga tool na walang auto-discovery:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Mag-preview nang walang isinusulat:
omniroute setup-continue --dry-run
```

Maglunsad nang hindi nagsusulat ng anumang config (env-injection lamang):

```bash
omniroute launch                 # Claude Code → lokal na OmniRoute
omniroute launch-codex           # Codex CLI → lokal na OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Tahasang path ng command: ipasa nang walang pagbabago ang anumang kasunod ng --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Malayuang paggamit

Ituro ang anumang setup command sa isang malayuang OmniRoute gamit ang `--remote` + `--api-key`. Kinukuha ang catalog mula sa remote; isinusulat ang config sa iyong lokal na machine.

```bash
# OpenCode laban sa isang malayuang VPS, panatilihin lamang ang mga glm/kimi model
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # i-export muna ang OMNIROUTE_API_KEY

# Mga Codex profile mula sa isang malayuang catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Direktang maglunsad ng CLI laban sa remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Sa halip na ipasa ang `--remote`/`--api-key` sa bawat pagkakataon, mag-log in nang isang beses at hayaang awtomatikong ibigay ng **aktibong context** ang mga ito:

```bash
omniroute connect 192.168.0.15        # lumilikha ng scoped token at iniimbak ang context
omniroute setup-codex                 # ← ginagamit na ngayon ang malayuang catalog
omniroute setup-opencode              # ← gayundin
omniroute launch                      # ← Claude Code laban sa remote
```

Tingnan ang [Remote Mode](./REMOTE-MODE.md) para sa mga context, scope, at pamamahala ng token.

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

Itinuro ang profile sa isang OmniRoute** combo** sa halip na iisang modelo ang dahilan kung bakit ang fleet provider ay nag-failover: nang ang pangunahing endpoint ay naging mahirap sa kalagitnaan ng pagtakbo na naitala sa [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), natapos ng ahente ang mga natitirang hakbang nito sa fallback at hindi na lumabas sa outage.

---

## Base URL convention (kung aling mga tool ang gusto `/v1`)

Inilalantad OmniRoute ang OpenAI surface sa `/v1`, ang Anthropic surface sa ugat, at isang native Gemini surface sa `/v1beta`. Ang bawat pagsasama ay naka-wire sa form na inaasahan ng tool nito (na-verify sa source ng command):

| Pagsasama                                                                  | Base URL ang nakasulat | `/v1`?                                                |
| -------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | ugat                   | Hindi — idinaragdag ng Cline `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | ugat                   | Hindi — Idinaragdag ni Goose ang landas               |
| `setup-aider` (`OPENAI_API_BASE`)                                          | ugat                   | Hindi — idinaragdag ng LiteLLM `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | kasama si `/v1`        | Oo                                                    |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | kasama si `/v1`        | Oo                                                    |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | ugat                   | Hindi — idinaragdag ng Claude Code `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | kasama si `/v1`        | Oo                                                    |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | kasama si `/v1`        | Oo                                                    |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | ugat                   | Hindi — ang SDK ay nagdaragdag `/v1beta/models/…`     |
| `setup-5dive` (`ANTHROPIC_BASE_URL` sa auth profile)                       | ugat                   | Hindi — idinaragdag ng Claude Code `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | kasama si `/v1`        | Oo — WhyCodes posts `/chat/completions`               |

---

## Pagpapanatiling naka-update ang native deps: `--include=optional`

Kapag nag-update ka gamit ang `omniroute update` (pagkatapos kumpirmahin, o gamit ang `--apply`), pinapatakbo OmniRoute ang pag-install gamit ang `--include=optional` na naka-baked sa:

```bash
npm install -g omniroute@latest --include=optional
```

Ito ay** hindi** isang flag na ipinapasa mo sa `omniroute update` — ito ay palaging inilalapat ng updater. Ginagarantiyahan nito ang `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, ang LLMLingua SLM stack) na mabubuhay sa pag-update kahit na ang iyong npm config ay may `omit=optional` set, na kung hindi man ay tahimik na ibababa ang native SQLite driver at OS-keyring binding. Upang i-preview ang eksaktong utos nang hindi nag-aaplay:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Iba pang mga `omniroute update` flag (na-verify sa pinagmulan): `--check` (exit 1 kung lipas na), `--apply` (i-install nang hindi sinenyasan), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (tingnan sa ibaba).

### Pagbawi mula sa isang nabigong pag-update: `--rollback-on-failure`

Ini-install ng `omniroute update --rollback-on-failure` (naka-off bilang default) ang eksaktong bagong bersyon at, kung hindi ito mapatunayang malusog, ibabalik ang nakaraang bersyon at ang data nito. Ganoon din ang ginagawa ng button ng pag-update ng dashboard kapag naka-on ang feature na flag na `MANAGED_UPDATE_ROLLBACK_ENABLED` (tingnan ang [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Kapag naka-off ang opsyon o ang flag, `omniroute update` at ang dashboard ay kumikilos nang eksakto tulad ng dati.

**Sinusuportahan:** isang pandaigdigang pag-install ng npm sa Linux, tumatakbo bilang serbisyong pinamamahalaan ng CLI (`omniroute serve --daemon`, ang pid file sa ilalim `DATA_DIR/server/`).** Hindi suportado** (pinapanatili ng update ang daloy ngayon, na may mensaheng nagsasabi kung bakit): Docker, Electron, Windows, mga pag-install mula sa source, ang foreground supervisor (`omniroute serve` without `--daemon`), at mga serbisyong pinapatakbo ng systemd o pm2. Ang isang suportadong host ay tinatanggihan bago ang anumang pagbabago kapag ang isa pang pinamamahalaang pag-update ay tumatakbo o kapag ang disk ay hindi mahawakan ang snapshot.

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

## Aktuwal na smoke sweep (opt-in)

Tumatakbo sa CI ang mga deterministic na launch-plan regression (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Upang i-validate ang mga AKTUWAL na binary laban sa isang AKTUWAL na
OmniRoute server, may opt-in harness sa
`tests/integration/upstream-cli-smoke.int.test.ts`. Hindi ito kailanman awtomatikong tumatakbo
(nilalaktawan ang bawat sub-test maliban kung `RUN_CLI_SMOKE=1`), ipinapasa ang credential sa pamamagitan ng PANGALAN ng env-var
(hindi kailanman sa pamamagitan ng value), nire-redact ang mga string na mukhang key mula sa anumang naitalang output, nilalaktawan ang
mga target na walang naka-install na binary, at inuuri ang mga pagkabigo bilang
auth / upstream / config sa halip na isang simpleng boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opsyonal: nililimitahan ng `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` ang sweep;
ino-override ng `OMNIROUTE_SMOKE_TIMEOUT_MS` ang 120s na timeout sa bawat target.

---

## Tingnan din

- [Configuration ng Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — ang mas detalyadong gabay sa Claude Code
- [Configuration ng Codex CLI](./CODEX-CLI-CONFIGURATION.md) — ang minsanang paunang setup ng `[model_providers.omniroute]`
- [Remote Mode](./REMOTE-MODE.md) — mga context, scoped access token, at pagkontrol sa isang remote server
- [Reference ng CLI Tools](../reference/CLI-TOOLS.md) — ang kumpletong catalog ng mga sinusuportahang tool + mga dashboard page
- [Gabay sa Pag-setup](./SETUP_GUIDE.md) — mga paraan ng pag-install at onboarding sa unang pagpapatakbo
