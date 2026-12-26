# CLI Integrations (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Għall-manifest eżekutibbli kondiviż, ambjenti tfal ristretti u setup persistenti Gemini, ara [CLI launch contracts](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute jibgħat familja ta’ kmandi `setup-*` li jikkonfiguraw kodifikazzjoni CLI (Codex, Claude Code, OpenCode, Cline, …) biex tuża OmniRoute bħala backend — tagħha sabiex l-għodda titkellem ma’** wieħed** endpoint u rotot OmniRoute lejn il-fornitur it-tajjeb b'auto-fallback. Il-kmandi tas-setup jużaw il-kuntest OmniRoute lokali jew remot attiv tiegħek u kkonfiguraw l-għodda fuq** tiegħek** magna. Riċetti bbażati fuq katalgu jġibu mudelli mis-server; riċetti ta' mudell wieħed jaċċettaw `--model` jew fil-pront għal mudell ID. Iċ-ċavetta API hija referenzjata minn varjabbli ambjentali kull fejn l-għodda tappoġġjaha. Kmandi li jippersistu fajl għodda-ambjent lokali huma nnutati hawn taħt.

Il-katalgu u l-kmandi tal-awtomazzjoni jkopru settijiet differenti ta’ għodod:

| Wiċċ                           | Għadd            | Xi jfisser                                                                                                                           |
| ------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Katalogu tal-għodda            | 39               | Għodod u aġenti ta 'kodifikazzjoni dokumentati, inklużi integrazzjonijiet manwali u IDE                                              |
| `omniroute setup-omp`          | Oh My Pi (`omp`) | `~/.omp/agent/models.yml` (`providers.omniroute`, key via env-var NAME) + optional `modelRoles` merge into `~/.omp/agent/config.yml` | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup` | It-tnejn |
| `omniroute run <target>`       | 8                | Tnedija adapters li jfornu l-endpoint, il-kredenzjali u l-mudell tal-mira                                                            |
| `omniroute configure <target>` | 12               | Riċetti ta' konfigurazzjoni interattivi appoġġjati minn kmandi `setup-*`                                                             |
| `setup-*` jikkmanda            | 16               | Kmandi tas-setup irreġistrati, inkluż is-setup tal-editur guided/manual                                                              |

L-għadd jirrifletti l- [manifest tal-għodda](../../config/cli-tools-manifest.json) u [r-reġistru tal-kmand](../../bin/cli/commands/registry.mjs) fl-2026-11-17. Dħul fil-katalgu ma jimplikax adapter tal-varar. Ara l- [katalgu tal-għodda CLI](../reference/CLI-TOOLS.md) għall-inventarju sħiħ.

Hemm ukoll lanċjar ġeneriku — `omniroute run <target>` — li jbid `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` jew `omp` bl-env dritt injettat, mingħajr ma tikteb l-ebda konfigurazzjoni. Il-miri u l-psewdonomi tagħhom jiġu mill-manifest kanoniku `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), u `omniroute completion` joffri l-istess kliem fil-mira derivati mill-manifest. `omniroute launch <tool>` jibda għodda ta 'kodifikazzjoni appoġġjata b'token ta' sessjoni għal kull tnedija u lista ta 'mudelli mibnija mill-fornituri li kkonnettjt, u awto-bidu ta' portal lokali meta ħadd ma jaħdem (ara [LAUNCH.md](./LAUNCH.md) ). Il-legat launchers għal kull għodda — `omniroute launch` mingħajr isem tal-għodda (Claude Code ) u `omniroute launch-codex` (Codex) — jibqgħu disponibbli.

L-onboarding tal-fornitur huwa disponibbli mill-istess kuntest local/remote. Il-kmandi tal-ewwel API hawn taħt iżommu l-awtentikazzjoni tal-ġestjoni separata mill-kredenzjali tal-fornitur u qatt ma tipprintja kredenzjali fi output strutturat:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Għall-iskripts, jippreferu `--credential-stdin` jew `--credential-env`; `--credential` jinżamm għal użu lokali kkontrollat. `providers remove` jeħtieġ `--yes` fuq terminal mhux interattiv, u l-ħames kmandi kollha jonoraw il-kuntest attiv jew l-għażliet globali `--base-url`/`--api-key`.

Is-seletturi tal-fornituri jirrifjutaw prefissi, ismijiet jew ismijiet tal-fornituri ambigwi ID ; uża konnessjoni sħiħa ID meta diversi konnessjonijiet jaqblu. Oħloq u editja kmandi aqra l-konnessjoni salvata lura, u t-tneħħija tivverifika li ma tkunx aktar tinqara. Importazzjoni taqbeż par provider/name eżistenti. L-entrati importati ma jistgħux jegħlbu l-endpoint tal-ġestjoni, il-kuntest jew il-kredenzjali tal-ġestjoni fornuti liż CLI.

Għas-setup bażi ta' darba, miktuba bl-idejn taż-żewġ integrazzjonijiet l-aktar sinjuri, ara l-għaddasi fil-fond għal kull għodda:

- [Claude Konfigurazzjoni tal-Kodiċi](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI konfigurazzjoni](./CODEX-CLI-CONFIGURATION.md)
- [Modalità Remota](./REMOTE-MODE.md) — issuq OmniRoute remot (VPS / Tailnet) mill-laptop tiegħek
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — l-estensjoni OmniCopilot ; jista 'wkoll imexxi dawn il-kmandi `setup-*` għalik minn ġewwa l-editur

---

## Mejda kaptan

Kull kmand jonora l-** kuntest attiv** (issettjat `omniroute connect`, ara [Remote Mode](./REMOTE-MODE.md) ) jew bnadar `--remote <url> --api-key <key>` espliċiti. "Lokali vs remoti" hawn taħt tfisser: bla bnadar hija timmira `http://localhost:20128`; `--remote` (jew kuntest remot attiv) jikkonfigura dak is-server bħala l-backend u jikteb il-konfigurazzjoni lokalment. Ir-riċetti bbażati fuq il-katalgu jġibu wkoll mudelli minn dak is-server.

| Kmand                      | Għodda                              | Dak li jikteb                                                                                                                                                     | Bnadar ewlenin                                                                                                                             | Lokali vs remoti |
| -------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                    | `~/.codex/<name>.config.toml` — profil wieħed għal kull mudell ta' test kompatibbli (`codex --profile <name>`)                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | It-tnejn         |
| `omniroute setup-claude`   | Claude Code                         | `~/.claude/profiles/<name>/settings.json` — profil wieħed għal kull mudell imqabbel (`CLAUDE_CONFIG_DIR`)                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | It-tnejn         |
| `omniroute setup-opencode` | OpenCode (kompatibbli mal-openai)   | `~/.config/opencode/opencode.json` — `omniroute` fornitur ma' kull mudell ta' katalgu (`opencode -m omniroute/<model>`)                                           | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | It-tnejn         |
| `omniroute setup-cline`    | Cline                               | `~/.cline/data/{globalState,secrets}.json` (modalità CLI ) + jistampa VS settings tal-estensjoni tal-Kodiċi                                                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | It-tnejn         |
| `omniroute setup-kilo`     | Kilo Kodiċi                         | `~/.local/share/kilo/auth.json` (CLI) + jingħaqad `kilocode.*` VS Kodiċi `settings.json` jekk preżenti                                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | It-tnejn         |
| `omniroute setup-continue` | Kompli / `cn` CLI                   | `~/.continue/config.yaml` — `provider: openai` mudelli, ċavetta permezz `${{ secrets.OMNIROUTE_API_KEY }}`                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | It-tnejn         |
| `omniroute setup-cursor`   | Cursor                              | Xejn — jistampa l-passi fl-app (Cursor config hija opaka SQLite)                                                                                                  | `--remote` `--api-key` `--only` `--port`                                                                                                   | It-tnejn         |
| `omniroute setup-roo`      | Kodiċi Roo                          | `~/.omniroute/roo-settings.json` (dokument ta' importazzjoni) + jistabbilixxi `roo-cline.autoImportSettingsPath` jekk jeżisti Kodiċi VS `settings.json`           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | It-tnejn         |
| `omniroute setup-crush`    | Għaffeġ                             | `~/.config/crush/crush.json` — `openai-compat` provider, key via `$OMNIROUTE_API_KEY`                                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | It-tnejn         |
| `omniroute setup-zed`      | Zed                                 | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provider (≤ 25 mudelli li kapaċi jużaw għodda), ċavetta permezz `$OMNIROUTE_API_KEY`                | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | It-tnejn         |
| `omniroute setup-goose`    | Wiżż                                | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + prints env recipe                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | It-tnejn         |
| `omniroute setup-aider`    | Aider                               | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + prints env recipe                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | It-tnejn         |
| `omniroute setup-qwen`     | Qwen Code                           | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | It-tnejn         |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API)      | `~/.gemini/settings.json` — awth għażla u mudell; ċavetta `~/.gemini/.env` —, għerq tas-server u ambjent Gemini                                                   | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | It-tnejn         |
| `omniroute setup-5dive`    | 5 dive (flotta tal-aġent)           | Xejn taht `$HOME` — jikteb 5dive** profil awth** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root-only, timxi fuq l-ospitanti tal-flotta | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | It-tnejn         |
| `omniroute setup-whycodes` | WhyCodes                            | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); mogħdija hija `$WHYCODES_HOME/config.toml` jew `~/.whycodes/config.toml`                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | It-tnejn         |
| `omniroute run <target>`   | Tnedija ta' runtime (ġeneriku)      | Xejn — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` bl-env u l-args it-tajba; Qwen u Gemini jużaw dar iżolata temporanja          | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | It-tnejn         |
| `omniroute launch`         | Claude Code                         | Xejn — spawns `claude` ma `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injettat                                                                                    | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | It-tnejn         |
| `omniroute launch <tool>`  | Kwalunkwe għodda li tista' titnieda | Xejn fil-konfigurazzjoni tiegħek stess: konfigurazzjoni għal kull tnedija f'dir temp privat, token tas-sessjoni                                                   | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | It-tnejn         |
| `omniroute launch-codex`   | OpenAI Codex CLI                    | Xejn — ma jbid `codex` bil-fornitur `omniroute` injettat permezz ta' bnadar `-c`                                                                                  | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | It-tnejn         |

Noti dwar il-bnadar (verifikati fis-sors tal-kmand):

- `--remote <url>` — uża OmniRoute remot (jibqa' fuq `--port` u l-kuntest attiv). `--api-key <key>` jipprovdi l-kredenzjali għal dak is-server (defaults għall- `OMNIROUTE_API_KEY` env var, jew it-token tal-kuntest attiv).
- `--only <patterns>` — substrings separati minn virgola; żomm biss mudell IDs li jaqblu (eż. `--only glm,kimi`). Disponibbli fuq `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — jistampa eżattament dak li jinkiteb mingħajr ma tmiss is-sistema tal-fajls. Disponibbli fuq kull kmand `setup-*`** ħlief** `setup-cursor` (li qatt ma jikteb fajl).
- `--model <id>` — meħtieġa (jew magħżula b'mod interattiv) għall-għodod li m'għandhom l-ebda mudell ta' skoperta awtomatika: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Dawk l-għodod jaċċettaw ukoll `--yes` għal ġirjiet mhux interattivi (li mbagħad jeħtieġ `--model`). `setup-opencode` jieħu `--model` biex jistabbilixxi l-mudell default tal-ogħla livell. `setup-omp` għandu mudell ta' skoperta awtomatika, għalhekk l-ebda bandiera mhi meħtieġa: `--model` pins ir-rwol `default` u `--role <name>=<id[:thinking]>` (repeatable, jew `--roles-all`) jingħaqad labar għal kull rwol `modelRoles`; valuri `@alias` huma kkwotati fil YAML miktub.
- `--model <id>` fuq `omniroute run` isegwi l-wiring għal kull mira tal-manifest (`bin/cli/cli-manifest.mjs`):** aider** jirċievi `--model openai/<id>`, u** kodiċi miftuħ** u** omp** tirċievi `--model omniroute/<id>` (il-prefiss jiżdied biss meta l-id ma jkunx diġà jġorrha);** qwen** u** gemini** tirċievi l-id verbatim;** claude** ġġibu permezz `ANTHROPIC_MODEL`,** wiżż** permezz ta `GOOSE_MODEL`,** whycodes** permezz `-P omniroute -m <id>`, u** kodex** via `-c model_providers.omniroute.*` args.**Qwen hija l-unika mira tal-ġirja li tirrikjedi `--model`** — `omniroute run qwen` mingħajr ma joħroġ `2` bi żball espliċitu.
- `--port <port>` — port OmniRoute lokali (default `20128`, injorat meta `--remote` huwa ssettjat). Preżenti fuq `setup-*` kollha u ż-żewġ launchers.
- kodiċi tal-ħruġ `omniroute run` : il-kodiċi tal-ħruġ tat-tifel stess CLI huwa propagat verbatim; `2` = argumenti invalidi (mira mhux sostnuta, `--model` meħtieġa nieqsa , gwardja tal-kontejners); `127` = il-mira binarja mhix `PATH`; `130`/`143`/`129` meta t-tnedija tintemm minn `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = ieħor runtime tnedija falliment.
- Iż-żewġ launchers (`launch`, `launch-codex`) jaċċettaw `--profile <name>` biex jagħżlu profil miktub minn `setup-claude` / `setup-codex`, flimkien ma 'pass-through args għall-binarju `claude` / `codex` sottostanti.

Il-picker interattiv huwa kondiviż ukoll mir-riċetti tas-setup:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` bħalissa tiddelega għar-riċetti ttestjati għal `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes`, u `omp`. L-entrati tal-katalgu IDE biss, MITM u gwida biss jibqgħu `setup-*`/flussi manwali espliċiti u mhumiex ippreżentati bħala miri li jistgħu jiġu varati.

> `setup-opencode` hija l** ħfief openai-kompatibbli** OpenCode integrazzjoni. Hemm ukoll integrazzjoni tal-plugin aktar sinjuri — `omniroute setup opencode` — li jinstalla `@omniroute/opencode-plugin`. Huma kmandi differenti; it-tabella ta' hawn fuq tiddokumenta `setup-opencode`.
>
> Il-plugin jiġi f'żewġ pakketti, wieħed għal kull OpenCode maġġuri, minħabba li ż-żewġ loaders jistennew punti ta 'dħul differenti: `@omniroute/opencode-plugin` għal OpenCode v1 u `@omniroute/opencode-plugin-v2` għal OpenCode v2. Il-pakkett v2 huwa ġdid (`0.1.0`) u jsegwi kuntratt ospitanti li għadu miexi, għalhekk jaqra l-forma OpenCode seeds fl-abbozz tal-katalgu aktar milli jassumi waħda. Installaha billi żżid dħul `plugins` ma' `opencode.json`; `omniroute setup opencode` għadu jinstalla l-pakkett v1. L-għażliet u l-ordni tat-tiftix tal-kredenzjali jinsabu fil-pakkett README.

---

## OpenCode 2.x: settings tal-kompatibilità tal-mudell

OpenCode 2.x (iċċekkjat fuq 2.4.5) jaqra blokka `compatibility` fakultattiva fuq kull mudell. Jgħid OpenCode dwar il-kwirkijiet API wara dak il-mudell. `setup-opencode` jikteb xejn. Il-blokk jeżisti biss fil-mappa 2.x `providers`. L-entrata `provider` li jikteb `setup-opencode` m'għandha l-ebda qasam `compatibility` fuq il-mudelli tagħha, għalhekk żid it-tieni fornitur taħt id ġdida, bħal `omniroute-compat`.

| L-issettjar                           | Issettjaha għal                                                                       | X'jaghmel OmniRoute biha                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Mudelli ta’ ħsieb li jeħtieġu r-raġunament tagħhom mibgħuta lura, bħal DeepSeek, Kimi | OpenCode jibgħat il-qasam tar-raġunament fuq kull messaġġ ta 'assistent ta' qabel. Dan jixgħel ukoll `requireReasoning`, li OpenCode diġà jixgħel għall-ids tal-mudell DeepSeek. OmniRoute iżomm `reasoning_content` f'dawriet preċedenti ta' sejħa għall-għodda għal fornituri li jeħtieġuha.                                                                             |
| `supportsPromptCacheKey: true`        | Mudelli li upstream jaċċettaw `prompt_cache_key`                                      | OpenCode imbaghad jibghat `prompt_cache_key` stabbli . OmniRoute iżomm ċavetta li l-klijent bagħat minflok ma tagħmel tagħha stess, jużaha bħala ċ-ċavetta ta 'affinità meta combo tordna miri għal hits cache, u jżommha fil-korp tal-format OpenAI. Jwaqqa' ċ-ċavetta għal NVIDIA NIM. Ħalliha mhux issettjata meta l-upstream jirrifjuta oqsma tal-ġisem mhux magħrufa. |

`cacheFormat` m'għandu l-ebda effett għal mudelli Claude moqdija minn OmniRoute fil-modalità default. OmniRoute ipoġġi l-punti ta' waqfien tal-cache tiegħu stess fuq it-talbiet Claude u jwaqqa' l-markaturi `cache_control` li OpenCode iżid, minħabba li jżomm il-markaturi tal-klijenti biss għall-Kodiċi Claude (u għal markaturi espliċiti fuq miri DigitalOcean ). L-issettjar `Always Preserve Client Cache` jibdel dak għal fornituri li jaċċettaw markaturi tal-format OpenAI.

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

Uża l-ids tal-mudell minn `/v1/models`. Agħżel wieħed `opencode -m omniroute-compat/<model id>`. Ara [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) għal kif OmniRoute jirrestawra r-raġunament li klijent iwaqqa'.

---

## Użu lokali

OmniRoute jaħdem fuq `localhost:20128`, mexxi biss il-kmand tas-setup għall-għodda tiegħek. Il-katalgu jinġieb mis-server lokali.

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

Tnedija mingħajr ma tikteb l-ebda konfigurazzjoni (env-injection biss):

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

## Użu mill-bogħod

Indika kwalunkwe kummerċ setup għal OmniRoute mill-bogħod b `--remote` + `--api-key`. Il-
katalogu jitniżżel mill-bogħod; il-konfigurazzjoni titniżżel fil-magna lokali tiegħek.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Minflok jgħaddi `--remote`/`--api-key` kull darba, idħol darba u ħalli l-
**kontatt attiv** japprovixxihom awtomatikament:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Ara [Remote Mode](./REMOTE-MODE.md) għal kontatt, skopijiet, u ġestjoni tat-tokens.

---

## 5 flotot aġent għadsa

[5dive](https://5dive.ai) tmexxi flotta ta' aġenti ta' kodifikazzjoni li ilhom għaddejjin, kull wieħed unità systemd taħt l-utent Unix tiegħu stess. Mhijiex kodifikazzjoni CLI innifsu, għalhekk m'hemm xejn biex `omniroute run` iniedi — `5dive` huwa** kkonfigurat biss** mira.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Iż-żewġ forom jiktbu 5 dive waħda** profil awth** , u kull seat `claude` marbut ma dak il-profil imbaghad jitkellem ma OmniRoute. Tliet affarijiet huma speċifiċi għal din il-mira:

- **Hija timxi fuq l-ospitanti tal-flotta, bħala għerq.** Il-verbi ta '5dive jaġixxu fuq unitajiet systemd lokali u dir stat ta' għeruq; m'hemm l-ebda modalità remota. Ir-riċetta terġa' teżegwixxi permezz ta `sudo` meta ma tkunx diġà għerq (`--no-sudo` itfi dak u minflok jistampa l-kmand).
- **L-endpoint għandu jkun `https://` sakemm ma jkunx loopback.** Iċ-ċavetta API tal-aġent isuq dik URL fuq kull talba, u 5dive tirrifjuta endpoint off-box b'test sempliċi. Indirizz LAN privat mhuwiex eċċezzjoni.
- **Il-pin tal-mudell ta' kull sedil stess jegħleb il-profil.** Il-profil iġorr `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, iżda sedil li għadu ippinnjat ma' id mudell stokk ifalli l-ewwel dawra tiegħu b' _"Hemm problema bil-mudell magħżul"_. Għaddi `--agent <name>` (repeatable) biex pin-siġġijiet ukoll; ir-riċetta tipprintja l-kmand meta ma tagħmilx.

Iċ-ċavetta API tingħata biex 5dive fuq** stdin** (`--api-key=-`), għalhekk qatt ma jidher fl-output `ps`.

Tipponta l-profil lejn OmniRoute** kombo** aktar milli mudell wieħed huwa dak li jġib il-falliment tal-fornitur tal-flotta: meta l-endpoint primarju mar hard-down f'nofs dawran fil-ġirja rreġistrata fuq [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), l-aġent lest il-passi li kien fadal tiegħu fuq il-fallback u qatt ma ħareġ il-wiċċ.

---

## Qoder CLI bħala fornitur tad-dwana (bl-idejn)

Qoder CLI (`qodercli`) jista' jibgħat it-talbiet tiegħu lil endpoint kompatibbli ma' OpenAI li inti tiddikjara bħala fornitur tad-dwana. M'hemm l-ebda kmand `setup-*` u l-ebda kard tad-dashboard għaliha, għalhekk teditja l-fajl tas-settings lilek innifsek. Din it-taqsima hija dwar Qoder CLI bħala klijent ta' OmniRoute. Il-fornitur Qoder li jsejjaħ OmniRoute huwa deskritt fil- [Gwida tal-Fornituri](../getting-started/PROVIDERS-GUIDE.md).

Żid il-fornitur ma' `~/.qoder/settings.json` u żomm iċ-ċwievet li diġà hemm:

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

Imbagħad esporta ċ-ċavetta u agħżel il-mudell `-m <provider id>/<model id>`. Żid `-p` għal one-shot run:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Uża l-formola OpenAI `/v1`, bħal hawn fuq. Qoder iżid `/chat/completions` mal-mogħdija ta ' `baseUrl`. Il-valur għandu jkun HTTP(S) URL mingħajr kredenzjali, mistoqsija jew framment.
- **Ewlenin.** `apiKey` hija meħtieġa, u l-klijent jirrakkomanda referenza ambjentali bħal `$OMNIROUTE_API_KEY` sabiex iċ-ċavetta tibqa' barra mill-fajl. Ibgħatha bħala token bearer (`authType: "bearer"`, in-nuqqas).
- **Id tal-fornitur u ċavetta tal-mudell.** L-id (`omniroute` hawn fuq) tibda b'ittra jew ċifra u żżomm biss ittri, ċifri, tikka, underscore u sing. `qoder` u `qwen-subscription` huma riżervati. Qoder jaqsam il-valur `-m` fl-ewwel `/`: il-parti tax-xellug tagħżel il-fornitur u l-parti tal-lemin hija l-id tal-mudell, għalhekk `-m omniroute/glm/glm-5.2` tagħżel il-mudell `glm/glm-5.2`.
- **Tieqa tal-kuntest.** Mudell mingħajr dħul `models` jikseb in-nuqqasijiet konservattivi tal-klijent. Elenka kull mudell li tuża u ssettja `contextWindow` għall `context_length` tiegħu minn `GET /v1/models`.
- **Rekwiżit ta' kont.** Qoder iħalli mudell ta' fornitur personalizzat jaħdem biss għal kont li illoggja li għandu l-iswiċċ tal-karatteristika `allow_byok` fil-livell 2 jew ogħla. Kontijiet oħra u kontijiet tas-servizz jiġu rrifjutati qabel ma kwalunkwe talba tasal OmniRoute. Il-fornituri tad-dwana huma wkoll off f'ġirjiet `--bare`. Dan jinqara mis-sors tal-klijent u mhux ittestjat b'kont live.

---

## Bażi konvenzjonijiet URL (liema għodda jridu `/v1`)

OmniRoute jesponi l-wiċċ OpenAI `/v1`, il-wiċċ Anthropic fl-għerq, u wiċċ Gemini nattiv `/v1beta`. Kull integrazzjoni hija fili għall-forma li tistenna l-għodda tagħha (verifikata fis-sors tal-kmand):

| Integrazzjoni                                                              | Base URL miktuba | `/v1`?                                         |
| -------------------------------------------------------------------------- | ---------------- | ---------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | għerq            | L-ebda — Cline tehmeż `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | għerq            | L-ebda — Wiżż iwaħħal it-triq                  |
| `setup-aider` (`OPENAI_API_BASE`)                                          | għerq            | L-ebda — LiteLLM tehmeż `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | `/v1`            | Iva                                            |
| Għaffeġ, fornitur `anthropic` magħmul bl-idejn (`base_url`)                | għerq            | L-ebda — Crush jwaħħal `/v1/messages`          |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | `/v1`            | Iva                                            |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | għerq            | L-ebda — Claude Kodiċi jwaħħal `/v1/messages`  |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | `/v1`            | Iva                                            |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | `/v1`            | Iva                                            |
| `setup-omp` (`providers.omniroute.baseUrl` fi `~/.omp/agent/models.yml`)   | `/v1`            | Iva                                            |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | għerq            | Le — l- SDK jghaqqad `/v1beta/models/…`        |
| `setup-5dive` (`ANTHROPIC_BASE_URL` fil-profil awth)                       | għerq            | L-ebda — Claude Kodiċi jwaħħal `/v1/messages`  |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | `/v1`            | Iva — WhyCodes postijiet `/chat/completions`   |

Nota tat-tgħaffiġ: fornitur tat-tgħaffiġ tat-tip `anthropic` (jew `messages`) ma jneħħix `/v1` mill `base_url` tiegħu , għalhekk URL bażi li tispiċċa `/v1` jagħmel Crush post `/v1/v1/messages`. OmniRoute iservi dik il-passaġġ doppju wkoll (jinkiteb mill-ġdid għal `/v1/messages`), iżda l-għerq URL huwa l-forma nadifa. Il-fornitur `openai-compat` li jikteb `setup-crush` huwa tip differenti u jżomm `/v1`.

---

## Anthropic Format tal-messaġġi għal fornituri tad-dwana

Cline, jcode u OpenCode jistgħu wkoll jitkellmu ma OmniRoute fil-format Messaġġi Anthropic. L-ebda kmand `setup-*` ma jikteb din il-formola, għalhekk issettjaha bl-idejn. Żewġ regoli jkopruhom kollha:

- **Il-bażi URL trid tispiċċa fi `/v1`.** Dawn il-klijenti jehmżu `/messages` mal-bażi URL, u OmniRoute iservi `/v1/messages` biss. M'għandha l-ebda rotta `/messages` vojta jew kitba mill-ġdid, għalhekk `http://localhost:20128` mingħajr `/v1` ma taħdimx.
- **Ibgħat iċ-ċavetta OmniRoute bħala `x-api-key`** flimkien mal-header `anthropic-version`. It-tliet klijenti jibagħtu t-tnejn. `Authorization: Bearer` huwa aċċettat ukoll.

| Klijent          | Fejn issettjaha                                                                     |
| ---------------- | ----------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` tal-fornitur `anthropic` (ara hawn taħt)       |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, mod API-key (login OAuth jinjoraha) |
| OpenCode 2.4.5   | `options.baseURL` ta' fornitur li juża `@ai-sdk/anthropic` (ara hawn taħt)          |

**Cline.** `cline auth` jirrifjuta `--baseurl` għall-fornitur `anthropic`, għalhekk ikteb iż- URL bażi fil-fajl `settings/providers.json` fid-direttorju tad-dejta Cline. Żomm kwalunkwe fornitur ieħor diġà fil-fajl:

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

Għal Cline il-mogħdija kompatibbli ma 'OpenAI miktuba minn `setup-cline` tibqa' l-default. Uża l-formola ta' hawn fuq biss meta trid il-format tal-Messaġġi.

**jcode.** Fil-modalità API-key jcode postijiet għal `$ANTHROPIC_BASE_URL/messages` `x-api-key` u `anthropic-version`. Issettja ċ-ċavetta kif jcode jistenna għal ċavetta API Anthropic il-varjabbli `ANTHROPIC_API_KEY` ) u poġġi ċ-ċavetta OmniRoute hemmhekk. Jekk `ANTHROPIC_AUTH_TOKEN` huwa stabbilit, jcode juża dak il-valur minflok u jibgħatu bħala `Authorization: Bearer`.

**OpenCode.** Żid it-tieni fornitur ħdejn dak li jikteb `setup-opencode`. Żomm ir-referenza `{env:OMNIROUTE_API_KEY}` sabiex iċ-ċavetta tibqa’ barra mill-fajl:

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

OpenCode strixxi `/` wara l-bażi URL u tehmeż `/messages`. Hija żżid l-ebda `/v1`, għalhekk ikteb it yourself. Agħżel il-mudell `opencode -m omniroute-anthropic/<model>`.

---

## Inżommu d-deps indiġeni fuq aġġornament: `--include=optional`

Meta taġġorna `omniroute update` (wara li tikkonferma, jew `--apply`), OmniRoute imexxi l-installazzjoni `--include=optional` moħmi:

```bash
npm install -g omniroute@latest --include=optional
```

Dan hu** le** bandiera li tgħaddi lil `omniroute update` — hija dejjem applikata mill-updater. Jiggarantixxi li l- `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, il-munzell LLMLingua SLM ) jgħix l-aġġornament anke jekk il-konfigurazzjoni npm tiegħek għandha `omit=optional` set, li inkella twaqqa' s-sewwieq SQLite indiġenu u l-irbit tal-OS-keyring. Biex tipprevedi l-kmand eżatt mingħajr ma tapplika:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Bnadar `omniroute update` oħra (verifikati fis-sors): `--check` (ħruġ 1 jekk skadut), `--apply` (installa mingħajr pront), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (ara hawn taħt).

### Jirkupraw minn aġġornament fallut: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (off b'mod awtomatiku) jinstalla l-verżjoni l-ġdida eżatta u, jekk ma jistax jiġi ppruvat li huwa b'saħħtu, ipoġġi lura l-verżjoni preċedenti u d-dejta tagħha. Il-buttuna tal-aġġornament tad-dashboard tagħmel l-istess meta l-bandiera tal-karatteristika `MANAGED_UPDATE_ROLLBACK_ENABLED` tkun mixgħula (ara [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Bl-għażla jew il-bandiera mitfija, `omniroute update` u d-dashboard iġibu ruħhom eżattament bħal qabel.

**Appoġġjati:** a npm global install fuq Linux, li jaħdem bħala s-servizz immexxi mill-CLI (`omniroute serve --daemon`, il-fajl pid taħt `DATA_DIR/server/`).** Mhux appoġġjat** (l-aġġornament iżomm il-fluss tal-lum, b'messaġġ li jgħid għaliex): Docker, Electron, Windows, jinstalla mis-sors, is-superviżur tat-tagħrif miksub (`omniroute serve` mingħajr `--daemon`), u servizzi mmexxija minn systemd jew pm2. Host appoġġjat jiġi rrifjutat qabel ma jinbidel xi ħaġa meta jkun qed jaħdem aġġornament immexxi ieħor jew meta d-diska ma tistax iżżomm l-istampa.

X'tagħmel, sabiex:

1. Qabel it-titjira: jiċċekkja l-qatgħa hawn fuq, il-verżjoni installata, l-ambjent tas-servizz (direttorju tad-dejta, port, ebda TLS) u l-ispazju tad-diska ħieles.
2. Jibda koordinatur detached li jibda minn kopja barra s-siġra tal-pakketti, għax `npm install -g` jissostitwixxi dik is-siġra. Huwa jieħu lock esklussiv u jirreġistra l-istat tiegħu `DATA_DIR/managed-update/<operation id>/state.json`.
3. Twaqqaf is-servizz, imbagħad tikkopja `DATA_DIR` (mingħajr `managed-update/`) u l-pakkett installat f'dak id-direttorju tal-operat.
4. Imexxi `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, jerġa’ jibda s-servizz u jistenna sa 3 minuti biex ikun lest.
5. Prontezza tfisser proċess li mhuwiex wieħed minn dawk waqfet, il-verżjoni fil-mira fuq disk, u `/api/health/ping` li jwieġeb 200 (jiċċekkja SQLite). Il-200 ta’ proċess antik qatt ma jgħodd.
6. Jekk dan ifalli, iwaqqaf lill-kandidat, iċċaqlaq id-dejta tal-kandidat u s-siġra tal-pakketti falluta (`candidate-data/` u `<package>.failed-<id>`; jinżammu għad-dijanjosi, qatt ma jitħassru), tirrestawra l-istampa darba, tibda l-verżjoni preċedenti u tagħti prova li hija lesta bl-istess mod.

Ir-riżultat huwa wieħed minn `updated`, `rolled-back` (ħruġ 1, il-verżjoni preċedenti qed taħdem mill-ġdid), `manual-recovery` (ħruġ 1) jew `unsupported`. Wara `manual-recovery` l-istampa hija ppreservata u l-kmand jistampa l-passi; fil-qosor: mexxi `omniroute stop`, iċċaqlaq il-kontenut attwali `DATA_DIR` imwarrba (tħassarhomx), ikkopja `DATA_DIR/managed-update/<operation id>/data-snapshot/` lura, installa mill-ġdid il-verżjoni preċedenti jekk meħtieġ (`npm install -g omniroute@<previous>`), imbagħad `omniroute serve --daemon`. Kopja tal-pakkett preċedenti tinsab ħdejn l-istampa tad-dejta (`previous-package/`). Fuq suċċess u fuq rollback nadif il-kopji snapshot jitneħħew; il-fajl tal-istat, ir-zkuk u l-artifacts tal-falliment miżmuma jibqgħu.

Limiti li għandek tkun taf dwarhom: is-servizz huwa mwaqqaf waqt li l-pakkett jiġi skambjat, u l-kandidat iwieġeb it-traffiku reali waqt it-tieqa ta’ prontezza tiegħu. Sessjoni tad-dashboard tara qtugħ qasir; il-paġna żżomm l-aħħar fażi magħrufa u taqra r-riżultat finali bl-id (`GET /api/system/version?operationId=<id>`, management auth) ladarba s-server ikun lura.

---

## Google Gemini CLI permezz ta' `omniroute run gemini`

Il-kuntratt verifikat kontra `@google/gemini-cli` 0.50.0: il-CLI jirrikonoxxi `GOOGLE_GEMINI_BASE_URL` u jagħmel `POST /v1beta/models/<model>:generateContent` (u `:streamGenerateContent?alt=sse`) fuq dan — eżatt is-superfiċċja nativa ta' OmniRoute (`/v1beta`). `omniroute run gemini` iqabbad dan awtomatikament:

- `GOOGLE_GEMINI_BASE_URL` → il-URL bażi attiv ta' OmniRoute (rads, bla `/v1`);
- `GEMINI_API_KEY` → i-kredenzjali risolta ta' OmniRoute (għażla/madwar/kuntest);
- **`GEMINI_CLI_HOME` temporanju iżolat** li fih il-`.gemini/settings.json` jagħżel awtentikazzjoni ta' `gemini-api-key`, sabiessi ħlas Google OAuth maħżun (Code Assist) qatt ma jiskontra l-ħruġ immexxi minn OmniRoute — jitneħħa wara l-ħruġ;
- **iġjene tal-madwar**: l-madwar tat-tifel jitħassar minn `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` u `GOOGLE_GENAI_USE_GCA` (li jiddirott l-awtentikazzjoni għal Vertex/Code Assist), u `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` jiġi stabbilit bħalaappoġġż added — il-miri oħra `run` jirċievu l-istess trattament għal l-ilħna konfliġġenti tagħhom stess;
- injettjar `--model <id>` minn `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Is-sentunzja tal-fiduċja tax-xogħol ta' Gemini għadha tapplika fil-modalità b'ras— jgħaddi `--skip-trust` (jew tafda direttorju interattivament) int stess; il-pilota deliberatament mhux se jingħaddha. Dan il-pilota huwa distint mill-**reġistrazzjoni ACP** (`src/lib/acp/registry.ts`, `gemini --acp`), li jibqa' l-integrazzjoni tal-protokoll tal-aġenzija għal `/dashboard/acp-agents`.

---

## Aġġorna Antigravity CLI installat

Fuq il-magna fejn tmexxi Antigravity CLI, uża:

```bash
omniroute runtime update-agy
agy --version
```

Il-kmand isib `agy` fuq PATH tat-terminal tiegħek (`agy.exe` fuq Windows) u jmexxi [l-aġġornament nattiv](https://antigravity.google/docs/cli/reference#command-line-subcommands) ta' Google. L-aġġornament jagħżel l-aktar rilaxx ġdid u jirrapporta r-riżultat fit-terminal tiegħek. Jeħtieġ aċċess għan-netwerk għal Google u permess tal-kitba għall-installazzjoni. Issettja `HTTPS_PROXY` fit-terminal tiegħek qabel ma tħaddem il-kmand jekk in-netwerk tiegħek jeħtieġ prokura. Ibda mill-ġdid kwalunkwe sessjoni Antigravity li qed taħdem wara li jkun tlesta aġġornament.

---

## DeepSeek Harness (`dsh`) bl-idejn

`omniroute launch deepseek` tikkonfigura DeepSeek Harness għal sessjoni waħda mingħajr ma tmiss il-fajls tiegħek (ara [LAUNCH.md](./LAUNCH.md) ). Biex tuża setup persistenti minflok, ippunta l-arness lejn OmniRoute lilek innifsek. M'hemm l-ebda kmand `setup-*` u l-ebda karta dashboard għaliha.

DeepSeek Harness jitkellem maż- DeepSeek Messages API (il-format Anthropic Messages) u jpoġġi fuq `<base>/v1/messages`. OmniRoute iservi dik ir-rotta.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Uża l-għerq OmniRoute mingħajr `/v1`, bħal hawn fuq. Ix-xedd iżid `/v1/messages`. Huwa jerġa' juża segment `/v1` finali eżatt, għalhekk `http://127.0.0.1:20128/v1` jagħti l-istess URL. Kwalunkwe prefiss ta' mogħdija ieħor jibqa' quddiem `/v1/messages`: `http://host/api` posts to `/api/v1/messages`. Il-valur għandu jkun HTTP(S) URL mingħajr kredenzjali, mistoqsija jew framment.
- **Fejn jinqara.** L-arness jaqra dik il-varjabbli mill-ambjent li jibda `dsh` jew minn `$DSH_HOME/.env`. `.env` f'direttorju ta' proġett jiġi injorat apposta.
- **Ewlenin.** `DEEPSEEK_API_KEY` jintbagħat bħala `x-api-key` flimkien ma `anthropic-version`. OmniRoute jaċċetta dak il-par bħala ċ-ċavetta API, għalhekk poġġi ċavetta OmniRoute hemmhekk.
- **Lista tal-mudelli.** L-arness jitlob `/models` biss fuq l-origin DeepSeek ufficjali. Permezz ta OmniRoute ma jelenkax mudelli, għalhekk iddikjara dawk li trid fl-entrata `llm-deepseek` ta’ `$DSH_HOME/profiles/<profile>/cordis.patch.yml` u erġa’ tiddikjara l-oqsma li żżomm:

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

  Is-sostituzzjoni `models` tissostitwixxi l-lista kollha. L-id tal-mudell imur għal OmniRoute mhux mibdul.

- **Sessjoni id.** L-arness jibgħat id-sessjoni tiegħu fi `x-deepseek-harness-session-id`. OmniRoute ma jaqrax dik l-intestatura, għalhekk il-pinning tal-kont b'sessjoni jaqa' lura għall-ewwel messaġġ tal-konversazzjoni.

---

## Knis tad-duħħan reali (opt-in)

Deterministic launch-plan regression runs in CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). To validate the REAL binaries against a REAL OmniRoute server, an opt-in harness exists at `tests/integration/upstream-cli-smoke.int.test.ts`. Hija qatt ma taħdem awtomatikament (kull sub-test taqbeż sakemm `RUN_CLI_SMOKE=1`), tgħaddi l-kredenzjali b'env-var NAME (qatt bil-valur), tfassal kordi f'forma ta' ċavetta minn kwalunkwe output irreġistrat, taqbeż miri li l-binarju tagħhom ma jkunx installat, u jikklassifika l-fallimenti bħala auth / upstream / config minflok boolean vojt:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Fakultattiv: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` jirrestrinġi l-knis; `OMNIROUTE_SMOKE_TIMEOUT_MS` jegħleb il-timeout 120s għal kull mira.

---

## Skonnettja, ikkonnettja mill-ġdid jew iddiżinstalla

`omniroute config disconnect <tool>` jieħu OmniRoute minn Claude Code (`claude`) jew Codex (`codex`). Meta teżisti backup minn qabel OmniRoute, ipoġġi lura l-valuri li dawk is-settings kellhom hemmhekk. Iż- Codex `OPENAI_API_KEY` `~/.codex/auth.json` hija l-eċċezzjoni: titneħħa biss, qatt ma tiġi restawrata, għalhekk poġġi ċ-ċavetta tiegħek lura lilek innifsek jekk kellek waħda. `omniroute config reconnect <tool>` tikkopja s-settings OmniRoute lura mill-backup l-aktar ġdid meħud waqt li l-għodda kienet konnessa. It-tnejn jaħdmu OmniRoute waqfet: jeditjaw il-fajls tal-għodda stess u jerġgħu jużaw il-backups `<DATA_DIR>/backups/<tool>/`. Ara [Meta OmniRoute innifsu ma jkunx jista' jintlaħaq](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Code jgħodd bħala konness ma' OmniRoute meta `env.ANTHROPIC_BASE_URL` tiegħu huwa indirizz localhost fuq il-port ta' OmniRoute, jew URL OmniRoute kiteb hemm innifsu: id-dashboard Apply u `omniroute config set claude` jirreġistra kull URL li jiktbu `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Kwalunkwe URL ieħor huwa l-fornitur tiegħek, li `disconnect` jirrestawra u `reconnect` jissostitwixxi. Il-karta tad-dashboard tuża l-istess test. URL remot jew tunnel li ttajpjajt `settings.json` bl-idejn jgħodd ladarba tapplikah minn OmniRoute.

`omniroute uninstall` ineħħi l-pakkett globali npm u jżomm id-direttorju tad-dejta. `omniroute uninstall --full` iħassar ukoll id-direttorju tad-dejta, wara li tikkopja l-backups tal-konfigurazzjoni tal-klijent minnha. Ara l [-Gwida Uninstall](./UNINSTALL.md).

## Ara wkoll

- [Claude Konfigurazzjoni tal-Kodiċi](./CLAUDE-CODE-CONFIGURATION.md) — il-gwida tal-Kodiċi Claude aktar profonda
- [Codex CLI configuration](./CODEX-CLI-CONFIGURATION.md) — is-setup bażi `[model_providers.omniroute]` ta' darba
- [Remote Mode](./REMOTE-MODE.md) — kuntesti, tokens ta 'aċċess b'ambitu, sewqan ta' server remot
- [CLI Għodod referenza](../reference/CLI-TOOLS.md) — il-katalgu sħiħ ta 'għodod appoġġjati paġni dashboard +
- [Setup Guide](./SETUP_GUIDE.md) — jinstallaw metodi u l-ewwel tmexxija onboarding
- [Affinità tas-sessjoni](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` iżomm kont wieħed għal kull sessjoni għal kwalunkwe fornitur, inkluż Qoder; l `0` default tħalliha off
- [Uninstall Guide](./UNINSTALL.md) — ireġġa' lura l-konfigurazzjoni tal-klijent u neħħi OmniRoute
