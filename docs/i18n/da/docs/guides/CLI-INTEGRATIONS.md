# CLI Integrations (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

For det delte eksekverbare manifest, begrænsede underordnede miljøer og vedvarende Gemini opsætning, se [CLI lanceringskontrakter](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute sender en familie af `setup-*` -kommandoer, der konfigurerer en kodende CLI (Codex, Claude Code, OpenCode, Cline, …) til at bruge OmniRoute som sin backend — så værktøjet taler til** en** endepunkts- og OmniRoute -ruter til den rigtige udbyder med automatisk fallback. Opsætningskommandoer bruger din aktive lokale eller eksterne OmniRoute kontekst og konfigurerer værktøjet til** dine** maskine. Katalogbaserede opskrifter henter modeller fra serveren; enkeltmodelopskrifter accepterer `--model` eller anmoder om en model ID. Nøglen API refereres til af en miljøvariabel, hvor end værktøjet understøtter det. Kommandoer, der bevarer en værktøjs-lokal miljøfil, er noteret nedenfor.

Kataloget og automatiseringskommandoerne dækker forskellige sæt værktøjer:

| Overflade                      | Tælle | Hvad det betyder                                                                    |
| ------------------------------ | ----- | ----------------------------------------------------------------------------------- |
| Værktøjskatalog                | 39    | Dokumenterede kodningsværktøjer og -agenter, herunder manuelle og IDE integrationer |
| `omniroute run <target>`       | 8     | Start adaptere, der leverer målets slutpunkt, legitimationsoplysninger og model     |
| `omniroute configure <target>` | 12    | Interaktive konfigurationsopskrifter understøttet af `setup-*` -kommandoer          |
| `setup-*` kommandoer           | 16    | Registrerede opsætningskommandoer, inklusive guided/manual editor opsætning         |

Optællinger afspejler [værktøjsmanifestet](../../config/cli-tools-manifest.json) og [kommandoregistret](../../bin/cli/commands/registry.mjs) 2026-11-17. En katalogpost indebærer ikke en startadapter. Se [CLI -værktøjskataloget](../reference/CLI-TOOLS.md) for den fulde beholdning.

Der er også en generisk launcher — `omniroute run <target>` —, der afføder `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` eller `whycodes` med den rigtige env injiceret uden at skrive nogen konfiguration overhovedet. Mål og deres aliaser kommer fra det kanoniske manifest `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), og `omniroute completion` tilbyder de samme manifest-afledte målord. `omniroute launch <tool>` starter et understøttet kodningsværktøj med et sessionstoken pr. lancering og en modelliste bygget fra de udbydere, du har tilsluttet, og starter automatisk en lokal gateway, når ingen kører (se [LAUNCH.md](./LAUNCH.md) ). De ældre per-værktøj launchers — `omniroute launch` uden et værktøjsnavn (Claude Code) og `omniroute launch-codex` (Codex) — forbliver tilgængelige.

Udbyderonboarding er tilgængelig fra den samme local/remote kontekst. API-først kommandoerne nedenfor holder administrationsgodkendelse adskilt fra udbyderens legitimationsoplysninger og udskriver aldrig legitimationsoplysninger i struktureret output:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

For scripts skal du foretrække `--credential-stdin` eller `--credential-env`; `--credential` beholdes til kontrolleret lokal brug. `providers remove` kræver `--yes` på en ikke-interaktiv terminal, og alle fem kommandoer respekterer den aktive kontekst eller de globale `--base-url`/`--api-key` -indstillinger.

Udbydervælgere afviser tvetydige ID præfikser, navne eller udbydernavne; brug en fuld forbindelse ID når flere forbindelser matcher. Opret og rediger kommandoer læser den gemte forbindelse tilbage, og fjernelse bekræfter, at den ikke længere er læsbar. En import springer et eksisterende provider/name par over. Importerede poster kan ikke tilsidesætte administrationsslutpunktet, konteksten eller administrationslegitimationsoplysningerne, der er leveret til CLI.

For den engangs, håndskrevne basisopsætning af de to rigeste integrationer, se de dybe dyk pr. værktøj:

- [Claude kode konfiguration](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI konfiguration](./CODEX-CLI-CONFIGURATION.md)
- [Fjerntilstand](./REMOTE-MODE.md) — drive en fjernbetjening OmniRoute (VPS / Tailnet) fra din bærbare computer
- [VS Kode Copilot Chat](./VSCODE-COPILOT.md) — OmniCopilot udvidelsen; den kan også køre disse `setup-*` -kommandoer for dig inde fra editoren

---

## Mesterbord

Hver kommando ærer** aktiv kontekst** (indstillet med `omniroute connect`, se [Remote Mode](./REMOTE-MODE.md) ) eller eksplicitte `--remote <url> --api-key <key>` flag. "Lokal vs fjernbetjening" nedenfor betyder: uden flag målretter den mod `http://localhost:20128`; med `--remote` (eller en aktiv fjernkontekst) konfigurerer den den server som backend og skriver konfigurationen lokalt. Katalogbaserede opskrifter henter også modeller fra den server.

| Kommando                   | Værktøj                        | Hvad den skriver                                                                                                                                                      | Nøgle flag                                                                                                                                 | Lokal vs fjernbetjening |
| -------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — én profil pr. kompatibel tekstmodel (`codex --profile <name>`)                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Begge                   |
| `omniroute setup-claude`   | Claude kode                    | `~/.claude/profiles/<name>/settings.json` — én profil pr. matchet model (`CLAUDE_CONFIG_DIR`)                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Begge                   |
| `omniroute setup-opencode` | OpenCode (openai-kompatibel)   | `~/.config/opencode/opencode.json` — `omniroute` udbyder med hver katalogmodel (`opencode -m omniroute/<model>`)                                                      | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Begge                   |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI tilstand) + udskriver VS kodeudvidelsesindstillinger                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Begge                   |
| `omniroute setup-kilo`     | Kilo kode                      | `~/.local/share/kilo/auth.json` (CLI) + flettes `kilocode.*` ind i VS koden `settings.json` hvis den findes                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Begge                   |
| `omniroute setup-continue` | Fortsæt / `cn` CLI             | `~/.continue/config.yaml` — `provider: openai` modeller, nøgle via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Begge                   |
| `omniroute setup-cursor`   | Cursor                         | Intet — udskriver trinene i appen (Cursor config er uigennemsigtig SQLite)                                                                                            | `--remote` `--api-key` `--only` `--port`                                                                                                   | Begge                   |
| `omniroute setup-roo`      | Roo kode                       | `~/.omniroute/roo-settings.json` (import doc) + sætter `roo-cline.autoImportSettingsPath` hvis der findes en VS kode `settings.json`                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Begge                   |
| `omniroute setup-crush`    | Knus                           | `~/.config/crush/crush.json` — `openai-compat` udbyder, nøgle via `$OMNIROUTE_API_KEY`                                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Begge                   |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` udbyder (≤ 25 værktøjskompatible modeller), nøgle via `$OMNIROUTE_API_KEY`                              | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Begge                   |
| `omniroute setup-goose`    | Gås                            | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + udskriver env-opskrift                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Begge                   |
| `omniroute setup-aider`    | Aider                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + udskriver env-opskrift                                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Begge                   |
| `omniroute setup-qwen`     | Qwen kode                      | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Begge                   |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth udvælgelse og model; `~/.gemini/.env` — nøgle, server root og Gemini miljø                                                           | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Begge                   |
| `omniroute setup-5dive`    | 5dive (agentflåde)             | Intet under `$HOME` — skriver et 5dive** auth-profil** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root-only, kører på flådeværten           | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Begge                   |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); stien er `$WHYCODES_HOME/config.toml` eller `~/.whycodes/config.toml`                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Begge                   |
| `omniroute run <target>`   | Runtime launch (generisk)      | Intet — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` med den rigtige env og args; Qwen og Gemini bruger et midlertidigt isoleret hjem | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Begge                   |
| `omniroute launch`         | Claude kode                    | Intet — afføder `claude` med `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injiceret                                                                                    | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Begge                   |
| `omniroute launch <tool>`  | Ethvert startbart værktøj      | Intet i din egen konfiguration: Per-lancering konfiguration i en privat temp dir, et sessionstoken                                                                    | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Begge                   |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Intet — afføder `codex` med `omniroute` udbyderen injiceret via `-c` -flag                                                                                            | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Begge                   |

Bemærkninger om flag (verificeret i kommandokilden):

- `--remote <url>` — brug en ekstern OmniRoute (tilsidesætter `--port` og den aktive kontekst). `--api-key <key>` leverer legitimationsoplysningerne for den server (standard til `OMNIROUTE_API_KEY` env var eller den aktive konteksts token).
- `--only <patterns>` — kommaseparerede understrenge; behold kun model IDs der matcher (f.eks. `--only glm,kimi`). Tilgængelig på `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — udskriv præcis, hvad der ville blive skrevet uden at røre ved filsystemet. Tilgængelig på hver `setup-*` kommando** undtagen** `setup-cursor` (som aldrig skriver en fil).
- `--model <id>` — påkrævet (eller valgt interaktivt) for de værktøjer, der ikke har nogen model auto-discovery: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Disse værktøjer accepterer også `--yes` til ikke-interaktive kørsler (som så kræver `--model`). `setup-opencode` tager `--model` for at indstille standardmodellen på topniveau.
- `--model <id>` på `omniroute run` følger manifestets per-target ledninger (`bin/cli/cli-manifest.mjs`):** hjælper** modtager `--model openai/<id>` og** åben kode** `--model omniroute/<id>` (præfikset tilføjes kun, når id'et ikke allerede bærer det);** qwen** og** gemini** modtage id'et ordret;** claude** får det via `ANTHROPIC_MODEL`,** gås** via `GOOSE_MODEL`,** hvorfor-koder** via `-P omniroute -m <id>`, og** kodex** via `-c model_providers.omniroute.*` args.**Qwen er det eneste køremål, der hårdt kræver `--model`** — `omniroute run qwen` uden det afslutter `2` med en eksplicit fejl.
- `--port <port>` — lokal OmniRoute port (standard `20128`, ignoreret, når `--remote` er indstillet). Til stede på alle `setup-*` og begge launchers.
- `omniroute run` exit-koder: barnets CLI's egen exit-kode udbredes ordret; `2` = ugyldige argumenter (ikke-understøttet mål, mangler påkrævet `--model`, containerbeskyttelse); `127` = det binære mål er ikke i `PATH`; `130`/`143`/`129` når lanceringen er afsluttet med `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = anden runtime startfejl.
- De to launchers (`launch`, `launch-codex`) accepterer `--profile <name>` for at vælge en profil skrevet af `setup-claude` / `setup-codex`, plus pass-through args for den underliggende `claude` / `codex` binære.

Den interaktive vælger deles også af opsætningsopskrifterne:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
```

`configure` uddelegerer i øjeblikket til de testede opskrifter for `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive` og `whycodes`. IDE-only, MITM og guide-only katalogindgange forbliver eksplicitte `setup-*`/manual flows og præsenteres ikke som startbare mål.

> `setup-opencode` er** letvægts openai-kompatibel** OpenCode integration. Der er også en mere omfattende plugin-integration — `omniroute setup opencode` —, som installerer `@omniroute/opencode-plugin`. Det er forskellige kommandoer; tabellen ovenfor dokumenterer `setup-opencode`.
>
> Pluginnet kommer i to pakker, en pr. OpenCode major, fordi de to indlæsere forventer forskellige indgangspunkter: `@omniroute/opencode-plugin` for OpenCode v1 og `@omniroute/opencode-plugin-v2` for OpenCode v2. V2-pakken er ny (`0.1.0`) og følger en værtskontrakt, der stadig er i bevægelse, så den læser formen OpenCode frø ind i katalogudkastet i stedet for at antage en. Installer det ved at tilføje en `plugins` indgang til `opencode.json`; `omniroute setup opencode` installerer stadig v1-pakken. Indstillinger og rækkefølgen til opslagsoplysninger er i pakken README.

---

## Lokal brug

Når OmniRoute kører på `localhost:20128`, skal du blot køre opsætningskommandoen for dit
værktøj. Kataloget hentes fra den lokale server.

```bash
# Codex: skriv en profil pr. matchende model i ~/.codex/
omniroute setup-codex
codex --profile glm52            # brug en genereret profil

# Claude Code: skriv profiler pr. model, og start derefter én
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: skriv den OpenAI-kompatible udbyder med alle katalogmodeller
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # refereres via {env:OMNIROUTE_API_KEY}, aldrig på disken
opencode -m omniroute/glm/glm-5.2 "..."

# Værktøjer uden automatisk registrering kræver en eksplicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Forhåndsvis uden at skrive noget:
omniroute setup-continue --dry-run
```

Start uden overhovedet at skrive nogen konfiguration (kun miljøinjektion):

```bash
omniroute launch                 # Claude Code → lokal OmniRoute
omniroute launch-codex           # Codex CLI → lokal OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Eksplicit kommandosti: videresend alt, der kommer efter --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Fjernbrug

Ret enhver opsætningskommando mod en ekstern OmniRoute med `--remote` + `--api-key`.
Kataloget hentes fra den eksterne instans, og konfigurationen skrives på din lokale maskine.

```bash
# OpenCode mod en ekstern VPS, behold kun glm/kimi-modeller
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # eksportér først OMNIROUTE_API_KEY

# Codex-profiler fra et eksternt katalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Start en CLI direkte mod den eksterne instans
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

I stedet for at angive `--remote`/`--api-key` hver gang kan du logge ind én gang og lade den
**aktive kontekst** angive dem automatisk:

```bash
omniroute connect 192.168.0.15        # opretter et afgrænset token og gemmer konteksten
omniroute setup-codex                 # ← bruger nu det eksterne katalog
omniroute setup-opencode              # ← det samme
omniroute launch                      # ← Claude Code mod den eksterne instans
```

Se [Fjerntilstand](./REMOTE-MODE.md) for kontekster, omfang og tokenadministration.

---

## 5 dykkeragentflåder

[5dive](https://5dive.ai) kører en flåde af langvarige kodningsagenter, hver en systemd enhed under sin egen Unix-bruger. Det er ikke en kodende CLI i sig selv, så der er intet for `omniroute run` at starte — `5dive` er en** kun konfigureres** mål.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Begge former skriver ét 5dyk** auth-profil** , og hvert `claude` sæde, der er bundet til den profil, taler derefter med OmniRoute. Tre ting er specifikke for dette mål:

- **Den kører på flådeværten som root.** 5dive's verber virker på lokale systemd-enheder og en root-ejet statsdir; der er ingen fjernbetjeningstilstand. Opskriften udføres igen gennem `sudo`, når den ikke allerede er root (`--no-sudo` slår det fra og udskriver kommandoen i stedet).
- **Slutpunktet skal være `https://` medmindre det er loopback.** Agentens API nøgle kører den URL på hver anmodning, og 5dive afviser et klartekst off-box-slutpunkt. En privat LAN -adresse er ikke en undtagelse.
- **Hvert sædes egen modelstift overstiger profilen.** Profilen bærer `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, men et sæde, der stadig er fastgjort til et lagermodel-id, fejler sin første tur med _"Der er et problem med den valgte model"_. Passer `--agent <name>` (kan gentages) for også at fastgøre sæderne; opskriften udskriver kommandoen, når du ikke gør det.

API nøglen afleveres til 5dive on** stdin** (`--api-key=-`), så det vises aldrig i `ps` -output.

Peger profilen mod en OmniRoute** combo** snarere end en enkelt model er det, der får flådeudbyderen failover: da det primære endepunkt gik hårdt ned midt i svinget i løbet optaget på [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), afsluttede agenten sine resterende trin på fallback og dukkede aldrig op af udfaldet.

---

## Grundlæggende URL -konventioner (hvilke værktøjer vil have `/v1`)

OmniRoute eksponerer OpenAI overfladen ved `/v1`, Anthropic overfladen ved roden og en naturlig Gemini overflade ved `/v1beta`. Hver integration er koblet til den form, dets værktøj forventer (bekræftet i kommandokilden):

| Integration                                                                | Base URL skrevet | `/v1`?                                        |
| -------------------------------------------------------------------------- | ---------------- | --------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | rod              | Nej — Cline tilføjer `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | rod              | Nej - Gås tilføjer stien                      |
| `setup-aider` (`OPENAI_API_BASE`)                                          | rod              | Nej — LiteLLM tilføjer `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | med `/v1`        | Ja                                            |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | med `/v1`        | Ja                                            |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | rod              | Nej — Claude Kode tilføjer `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | med `/v1`        | Ja                                            |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | med `/v1`        | Ja                                            |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | rod              | Nej - SDK tilføjer `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` i godkendelsesprofilen)                | rod              | Nej — Claude Kode tilføjer `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | med `/v1`        | Ja — WhyCodes indlæg `/chat/completions`      |

---

## Holder native deps opdateret: `--include=optional`

Når du opdaterer med `omniroute update` (efter bekræftelse eller med `--apply`), kører OmniRoute installationen med `--include=optional` indbygget:

```bash
npm install -g omniroute@latest --include=optional
```

Dette er** ikke** et flag, du sender til `omniroute update` — anvendes det altid af opdateringsprogrammet. Det garanterer, at `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stakken) overlever opdateringen, selvom din npm-konfiguration har `omit=optional` indstillet, hvilket ellers stille ville droppe den oprindelige SQLite driver og OS-nøgleringbinding. For at få vist den nøjagtige kommando uden at anvende:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Andre `omniroute update` -flag (verificeret i kilden): `--check` (afslut 1 hvis forældet), `--apply` (installer uden at blive spurgt), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (se nedenfor).

### Gendannelse fra en mislykket opdatering: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (fra som standard) installerer den nøjagtige nye version og, hvis den ikke kan bevises sund, sætter den tidligere version og dens data tilbage. Dashboard-opdateringsknappen gør det samme, når funktionsflaget `MANAGED_UPDATE_ROLLBACK_ENABLED` er slået til (se [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Med muligheden eller flaget slået fra, opfører `omniroute update` og instrumentbrættet sig nøjagtigt som før.

**Understøttet:** en global npm-installation på Linux, der kører som den CLI-administrerede tjeneste (`omniroute serve --daemon`, pid-filen under `DATA_DIR/server/`).** Ikke understøttet** (opdateringen holder dagens flow, med en besked, der siger hvorfor): Docker, Electron, Windows, installerer fra kilden, forgrunds-supervisoren (`omniroute serve` uden `--daemon`) og tjenester, der køres af systemd eller pm2. En understøttet vært afvises, før noget ændres, når en anden administreret opdatering kører, eller når disken ikke kan holde øjebliksbilledet.

Hvad den gør, i rækkefølge:

1. Pre-flight: kontrollerer skæringen ovenfor, den installerede version, servicemiljøet (datamappe, port, ingen TLS) og den ledige diskplads.
2. Starter en løsrevet koordinator, der kører fra en kopi uden for pakketræet, fordi `npm install -g` erstatter det træ. Den tager en eksklusiv lås og registrerer dens tilstand i `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stopper tjenesten og kopierer derefter `DATA_DIR` (uden `managed-update/`) og den installerede pakke til det operationsmappe.
4. Kører `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, starter tjenesten igen og venter i op til 3 minutter på parathed.
5. Parathed betyder en proces, der ikke er en af de stoppede, målversionen på disken, og `/api/health/ping` svarer 200 (det tjekker SQLite). De 200 af en gammel proces tæller aldrig.
6. Hvis det mislykkes, stopper det kandidaten, flytter kandidatens data og det mislykkede pakketræ til side (`candidate-data/` og `<package>.failed-<id>`; de opbevares til diagnose, slettes aldrig), gendanner øjebliksbilledet én gang, starter den tidligere version og beviser, at det er klar på samme måde.

Resultatet er et af `updated`, `rolled-back` (afslut 1, den tidligere version kører igen), `manual-recovery` (afslut 1) eller `unsupported`. Efter `manual-recovery` bevares snapshottet, og kommandoen udskriver trinene; kort sagt: kør `omniroute stop`, flyt det aktuelle `DATA_DIR` indhold til side (slet dem ikke), kopier `DATA_DIR/managed-update/<operation id>/data-snapshot/` tilbage, geninstaller den tidligere version, hvis det er nødvendigt (`npm install -g omniroute@<previous>`), derefter `omniroute serve --daemon`. En kopi af den forrige pakke er ved siden af data-øjebliksbilledet (`previous-package/`). Ved succes og ved en ren rollback fjernes snapshot-kopierne; tilstandsfilen, logfilerne og de opbevarede fejlartefakter forbliver.

Grænser at vide om: Tjenesten er nede, mens pakken udskiftes, og kandidaten svarer på reel trafik under sit parathedsvindue. En dashboard-session ser en kort afbrydelse; siden beholder den sidst kendte fase og læser det endelige resultat efter id (`GET /api/system/version?operationId=<id>`, management auth), når serveren er tilbage.

---

## Google Gemini CLI via `omniroute run gemini`

Kontrakten er bekræftet mod `@google/gemini-cli` 0.50.0: CLI'en respekterer
`GOOGLE_GEMINI_BASE_URL` og sender `POST /v1beta/models/<model>:generateContent`
(og `:streamGenerateContent?alt=sse`) til den — præcis OmniRoutes indbyggede
Gemini-grænseflade (`/v1beta`). `omniroute run gemini` konfigurerer dette automatisk:

- `GOOGLE_GEMINI_BASE_URL` → den aktive OmniRoute-basis-URL (rod, uden `/v1`);
- `GEMINI_API_KEY` → OmniRoute-legitimationsoplysningerne, der er fundet via indstilling/miljø/kontekst;
- et **midlertidigt isoleret `GEMINI_CLI_HOME`**, hvis `.gemini/settings.json`
  vælger `gemini-api-key`-godkendelse, så en gemt Google OAuth-session (Code Assist)
  aldrig tilsidesætter den OmniRoute-styrede start — fjernes efter afslutning;
- **miljøhygiejne**: underprocessens miljø renses for `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` og `GOOGLE_GENAI_USE_GCA` (som ville omdirigere
  godkendelsen til Vertex/Code Assist), og `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  angives som en ekstra sikkerhedsforanstaltning — de øvrige `run`-mål får samme
  behandling for deres egne modstridende variabler;
- indsættelse af `--model <id>` fra `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Geminis beskyttelse af tillid til arbejdsområder gælder stadig i headless-tilstand — angiv selv
`--skip-trust` (eller markér mappen som pålidelig interaktivt); startprogrammet
omgår den bevidst ikke. Dette startprogram adskiller sig fra **ACP-
registreringen** (`src/lib/acp/registry.ts`, `gemini --acp`), som fortsat er
agentprotokol-integrationen for `/dashboard/acp-agents`.

---

## Reel smoke-gennemgang (tilvalg)

Deterministiske regressionstests af startplanen kører i CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Til validering af de RIGTIGE binære filer mod en RIGTIG
OmniRoute-server findes der en valgfri testmekanisme i
`tests/integration/upstream-cli-smoke.int.test.ts`. Den kører aldrig automatisk
(hver deltest springes over, medmindre `RUN_CLI_SMOKE=1`), videregiver legitimationsoplysningerne via miljøvariablens
NAVN (aldrig via værdien), bortredigerer nøglelignende strenge fra alt registreret output, springer
mål over, hvis binære fil ikke er installeret, og klassificerer fejl som
auth / upstream / config i stedet for en simpel boolesk værdi:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Valgfrit: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` begrænser gennemgangen;
`OMNIROUTE_SMOKE_TIMEOUT_MS` tilsidesætter timeoutgrænsen på 120 sekunder pr. mål.

---

## Se også

- [Konfiguration af Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — den mere dybdegående vejledning til Claude Code
- [Konfiguration af Codex CLI](./CODEX-CLI-CONFIGURATION.md) — den indledende engangsopsætning af `[model_providers.omniroute]`
- [Fjerntilstand](./REMOTE-MODE.md) — kontekster, adgangstokens med begrænset omfang og styring af en fjernserver
- [Reference til CLI-værktøjer](../reference/CLI-TOOLS.md) — det komplette katalog over understøttede værktøjer og dashboardsider
- [Opsætningsvejledning](./SETUP_GUIDE.md) — installationsmetoder og onboarding ved første kørsel
