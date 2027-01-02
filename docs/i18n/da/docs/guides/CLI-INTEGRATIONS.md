# CLI Integrations (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

For det delte eksekverbare manifest, begrænsede underordnede miljøer og vedvarende Gemini opsætning, se [CLI lanceringskontrakter](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute sender en familie af `setup-*`-kommandoer, der konfigurerer en kodende CLI (Codex, Claude Code, OpenCode, Cline, …) til at bruge OmniRoute som sin backend — så værktøjet taler til** en** endepunkts- og OmniRoute-ruter til den rigtige udbyder med automatisk fallback. Opsætningskommandoer bruger din aktive lokale eller eksterne OmniRoute kontekst og konfigurerer værktøjet til** dine** maskine. Katalogbaserede opskrifter henter modeller fra serveren; enkeltmodelopskrifter accepterer `--model` eller anmoder om en model ID. Nøglen API refereres til af en miljøvariabel, hvor end værktøjet understøtter det. Kommandoer, der bevarer en værktøjs-lokal miljøfil, er noteret nedenfor.

Kataloget og automatiseringskommandoerne dækker forskellige sæt værktøjer:

| Overflade                      | Tælle | Hvad det betyder                                                                    |
| ------------------------------ | ----- | ----------------------------------------------------------------------------------- |
| Værktøjskatalog                | 39    | Dokumenterede kodningsværktøjer og -agenter, herunder manuelle og IDE integrationer |
| `omniroute run <target>`       | 8     | Start adaptere, der leverer målets slutpunkt, legitimationsoplysninger og model     |
| `omniroute configure <target>` | 12    | Interaktive konfigurationsopskrifter understøttet af `setup-*`-kommandoer           |
| `setup-*` kommandoer           | 16    | Registrerede opsætningskommandoer, inklusive guided/manual editor opsætning         |

Optællinger afspejler [værktøjsmanifestet](../../config/cli-tools-manifest.json) og [kommandoregistret](../../bin/cli/commands/registry.mjs) 2026-11-17. En katalogpost indebærer ikke en startadapter. Se [CLI-værktøjskataloget](../reference/CLI-TOOLS.md) for den fulde beholdning.

Der er også en generisk launcher — `omniroute run <target>` —, der afføder `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` eller `omp` med den rigtige env injiceret, uden at skrive nogen konfiguration overhovedet. Mål og deres aliaser kommer fra det kanoniske manifest `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), og `omniroute completion` tilbyder de samme manifest-afledte målord. `omniroute launch <tool>` starter et understøttet kodningsværktøj med et sessionstoken pr. lancering og en modelliste bygget fra de udbydere, du har tilsluttet, og starter automatisk en lokal gateway, når ingen kører (se [LAUNCH.md](./LAUNCH.md) ). De forældede per-tool launchers — `omniroute launch` uden et værktøjsnavn (Claude Code) og `omniroute launch-codex` (Codex) — forbliver tilgængelige.

Udbyderonboarding er tilgængelig fra den samme local/remote kontekst. API-først kommandoerne nedenfor holder administrationsgodkendelse adskilt fra udbyderens legitimationsoplysninger og udskriver aldrig legitimationsoplysninger i struktureret output:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

For scripts skal du foretrække `--credential-stdin` eller `--credential-env`; `--credential` beholdes til kontrolleret lokal brug. `providers remove` kræver `--yes` på en ikke-interaktiv terminal, og alle fem kommandoer respekterer den aktive kontekst eller de globale `--base-url`/`--api-key`-indstillinger.

Udbydervælgere afviser tvetydige ID præfikser, navne eller udbydernavne; brug en fuld forbindelse ID når flere forbindelser matcher. Opret og rediger kommandoer læser den gemte forbindelse tilbage, og fjernelse bekræfter, at den ikke længere er læsbar. En import springer et eksisterende provider/name par over. Importerede poster kan ikke tilsidesætte administrationsslutpunktet, konteksten eller administrationslegitimationsoplysningerne, der er leveret til CLI.

For den engangs, håndskrevne basisopsætning af de to rigeste integrationer, se de dybe dyk pr. værktøj:

- [Claude Code konfiguration](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI konfiguration](./CODEX-CLI-CONFIGURATION.md)
- [Fjerntilstand](./REMOTE-MODE.md) — drive en fjernbetjening OmniRoute (VPS / Tailnet) fra din bærbare computer
- [VS Kode Copilot Chat](./VSCODE-COPILOT.md) — OmniCopilot udvidelsen; den kan også køre disse `setup-*`-kommandoer for dig inde fra editoren

---

## Mesterbord

Hver kommando ærer** aktiv kontekst** (indstillet med `omniroute connect`, se [Remote Mode](./REMOTE-MODE.md) ) eller eksplicitte `--remote <url> --api-key <key>` flag. "Lokal vs fjernbetjening" nedenfor betyder: uden flag målretter den mod `http://localhost:20128`; med `--remote` (eller en aktiv fjernkontekst) konfigurerer den den server som backend og skriver konfigurationen lokalt. Katalogbaserede opskrifter henter også modeller fra den server.

| Kommando                   | Værktøj                        | Hvad den skriver                                                                                                                                                      | Nøgle flag                                                                                                                                 | Lokal vs fjernbetjening |
| -------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — én profil pr. kompatibel tekstmodel (`codex --profile <name>`)                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Begge                   |
| `omniroute setup-claude`   | Claude Code                    | `~/.claude/profiles/<name>/settings.json` — én profil pr. matchet model (`CLAUDE_CONFIG_DIR`)                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Begge                   |
| `omniroute setup-opencode` | OpenCode (openai-kompatibel)   | `~/.config/opencode/opencode.json` — `omniroute` udbyder med hver katalogmodel (`opencode -m omniroute/<model>`)                                                      | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Begge                   |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI tilstand) + udskriver VS kodeudvidelsesindstillinger                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Begge                   |
| `omniroute setup-kilo`     | Kilo kode                      | `~/.local/share/kilo/auth.json` (CLI) + flettes `kilocode.*` ind i VS koden `settings.json` hvis den findes                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Begge                   |
| `omniroute setup-continue` | Fortsæt / `cn` CLI             | `~/.continue/config.yaml` — `provider: openai` modeller, nøgle via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Begge                   |
| `omniroute setup-cursor`   | Cursor                         | Intet — udskriver trinene i appen (Cursor config er uigennemsigtig SQLite)                                                                                            | `--remote` `--api-key` `--only` `--port`                                                                                                   | Begge                   |
| `omniroute setup-roo`      | Roo kode                       | `~/.omniroute/roo-settings.json` (import doc) + sætter `roo-cline.autoImportSettingsPath` hvis der findes en VS kode `settings.json`                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Begge                   |
| `omniroute setup-crush`    | Crush                          | `~/.config/crush/crush.json` — `openai-compat` udbyder, nøgle via `$OMNIROUTE_API_KEY`                                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Begge                   |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` udbyder (≤ 25 værktøjskompatible modeller), nøgle via `$OMNIROUTE_API_KEY`                              | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Begge                   |
| `omniroute setup-goose`    | Gås                            | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + udskriver env-opskrift                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Begge                   |
| `omniroute setup-aider`    | Aider                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + udskriver env-opskrift                                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Begge                   |
| `omniroute setup-qwen`     | Qwen kode                      | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Begge                   |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth udvælgelse og model; `~/.gemini/.env` — nøgle, server root og Gemini miljø                                                           | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Begge                   |
| `omniroute setup-5dive`    | 5dive (agentflåde)             | Intet under `$HOME` — skriver et 5dive** auth-profil** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root-only, kører på flådeværten           | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Begge                   |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); stien er `$WHYCODES_HOME/config.toml` eller `~/.whycodes/config.toml`                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Begge                   |
| `omniroute setup-omp`      | Oh My Pi (`omp`)               | `~/.omp/agent/models.yml` (`providers.omniroute`, nøgle via env-var NAME) + valgfri `modelRoles` flette ind i `~/.omp/agent/config.yml`                               | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Begge                   |
| `omniroute run <target>`   | Runtime launch (generisk)      | Intet — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` med den rigtige env og args; Qwen og Gemini bruger et midlertidigt isoleret hjem | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Begge                   |
| `omniroute launch`         | Claude Code                    | Intet — afføder `claude` med `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injiceret                                                                                    | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Begge                   |
| `omniroute launch <tool>`  | Ethvert startbart værktøj      | Intet i din egen konfiguration: Per-lancering konfiguration i en privat temp dir, et sessionstoken                                                                    | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Begge                   |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Intet — afføder `codex` med `omniroute` udbyderen injiceret via `-c`-flag                                                                                             | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Begge                   |

Bemærkninger om flag (verificeret i kommandokilden):

- `--remote <url>` — brug en ekstern OmniRoute (tilsidesætter `--port` og den aktive kontekst). `--api-key <key>` leverer legitimationsoplysningerne for den server (standard til `OMNIROUTE_API_KEY` env var eller den aktive konteksts token).
- `--only <patterns>` — kommaseparerede understrenge; behold kun model IDs der matcher (f.eks. `--only glm,kimi`). Tilgængelig på `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — udskriv præcis, hvad der ville blive skrevet uden at røre ved filsystemet. Tilgængelig på hver `setup-*` kommando** undtagen** `setup-cursor` (som aldrig skriver en fil).
- `--model <id>` — påkrævet (eller valgt interaktivt) for de værktøjer, der ikke har nogen model auto-discovery: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Disse værktøjer accepterer også `--yes` til ikke-interaktive kørsler (som så kræver `--model`). `setup-opencode` tager `--model` for at indstille standardmodellen på topniveau. `setup-omp` har model auto-discovery, så der kræves ingen flag: `--model` stifter `default`-rollen og `--role <name>=<id[:thinking]>` (gentagelig eller `--roles-all`) fusionerer per-rolle-stifter til `modelRoles`; `@alias` værdier er angivet i den skrevne YAML.
- `--model <id>` på `omniroute run` følger manifestets per-mål ledninger (`bin/cli/cli-manifest.mjs`):** hjælper** modtager `--model openai/<id>`, og** åben kode** og** omp** modtage `--model omniroute/<id>` (præfikset tilføjes kun, når id'et ikke allerede bærer det);** qwen** og** gemini** modtage id'et ordret;** claude** får det via `ANTHROPIC_MODEL`,** gås** via `GOOSE_MODEL`,** hvorfor-koder** via `-P omniroute -m <id>`, og** kodex** via `-c model_providers.omniroute.*` args.**Qwen er det eneste køremål, der hårdt kræver `--model`** — `omniroute run qwen` uden det afslutter `2` med en eksplicit fejl.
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
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` uddelegerer i øjeblikket til de testede opskrifter for `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` og `omp`. Katalogposter, der kun er IDE, MITM og kun guide, forbliver eksplicitte `setup-*` /manual flows og præsenteres ikke som startbare mål.

> `setup-opencode` er** letvægts openai-kompatibel** OpenCode integration. Der er også en mere omfattende plugin-integration — `omniroute setup opencode` —, som installerer `@omniroute/opencode-plugin`. Det er forskellige kommandoer; tabellen ovenfor dokumenterer `setup-opencode`.
>
> Pluginnet kommer i to pakker, en pr. OpenCode major, fordi de to indlæsere forventer forskellige indgangspunkter: `@omniroute/opencode-plugin` for OpenCode v1 og `@omniroute/opencode-plugin-v2` for OpenCode v2. V2-pakken er ny (`0.1.0`) og følger en værtskontrakt, der stadig er i bevægelse, så den læser formen OpenCode frø ind i katalogudkastet i stedet for at antage en. Installer det ved at tilføje en `plugins` indgang til `opencode.json`; `omniroute setup opencode` installerer stadig v1-pakken. Indstillinger og rækkefølgen til opslagsoplysninger er i pakken README.

---

## OpenCode 2.x: indstillinger for modelkompatibilitet

OpenCode 2.x (markeret 2.4.5) læser en valgfri `compatibility` blok på hver model. Den fortæller OpenCode om særheder ved API bag den model. `setup-opencode` skriver ingen. Blokken findes kun i 2.x `providers` kortet. Den `provider`-post, som `setup-opencode` skriver, har ikke noget `compatibility` felt på sine modeller, så tilføj en anden udbyder under et nyt id, såsom `omniroute-compat`.

| Indstilling                           | Indstil den til                                                                        | Hvad OmniRoute gør med det                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Tænkende modeller, der skal have deres begrundelse sendt tilbage, såsom DeepSeek, Kimi | OpenCode sender begrundelsesfeltet på hver tidligere assistentbesked. Dette slår også `requireReasoning` til, som OpenCode allerede tænder for DeepSeek-model-id'er. OmniRoute beholder `reasoning_content` på tidligere værktøjsopkaldsvendinger for udbydere, der har brug for det.                                                                         |
| `supportsPromptCacheKey: true`        | Modeller, hvis upstream accepterer `prompt_cache_key`                                  | OpenCode sender derefter en stabil `prompt_cache_key`. OmniRoute beholder en nøgle, som klienten sendte i stedet for at lave sin egen, bruger den som affinitetsnøgle, når en combo bestiller mål til cache-hits, og beholder den i OpenAI-formatets krop. Det taber nøglen til NVIDIA NIM. Lad den være slået fra, når opstrøms afviser ukendte kropsfelter. |

`cacheFormat` har ingen effekt for Claude modeller, der betjenes af OmniRoute i standardtilstanden. OmniRoute placerer sine egne cache-breakpoints på Claude anmodninger og dropper de `cache_control` markører, som OpenCode tilføjer, fordi den på Claude-formatmål kun beholder klientmarkører for Claude Code (og for eksplicitte markører på DigitalOcean mål). Mål, der accepterer markører i OpenAI-format, såsom Bedrock- og OpenRouter `anthropic/*`-modeller, bevarer hver klients markører.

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

Brug model-id'erne fra `/v1/models`. Vælg en med `opencode -m omniroute-compat/<model id>`. Se [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) for, hvordan OmniRoute gendanner ræsonnement, som en klient dropper.

---

## OpenCode 2.x: Gemini modeller og `google` udbyderen

OmniRoute tjener Gemini generere API under `/v1beta/models/<model>:generateContent` og `:streamGenerateContent`. Den har ingen `/v1beta/interactions` rute: en anmodning der besvarer `404` med koden `unknown_route`.

I OpenCode 2.x kan `google` udbyderen bruge en af disse to APIs. OpenCode vælger en fra sit modelkatalog, og en `baseURL`, som du indstiller, ændrer ikke dette valg. For en model, som kataloget markerer for Interactions API, kalder en `google` udbyder med `settings.baseURL` indstillet til OmniRoute den manglende rute og fejler med `404`.

For at bruge en sådan model skal du ikke indstille `baseURL` for `google` udbyderen. Tilføj i stedet en OpenAI-kompatibel udbyder i samme form som `omniroute-compat` i afsnittet ovenfor: pakke `@opencode/ai/providers/openai-compatible` og `baseURL` `http://localhost:20128/v1`. Brug et model-id fra `/v1/models` og vælg det med `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` skriver allerede en OpenAI-kompatibel udbyder, så den har ikke dette problem.

---

## Lokal brug

Når OmniRoute kører på `localhost:20128`, skal du bare køre opsætningskommandoen til dit værktøj. Kataloget hentes fra den lokale server.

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

Start uden at skrive nogen konfiguration overhovedet (kun env-injektion):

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

## Fjernbrug

Peg en hvilken som helst opsætningskommando mod en fjern- OmniRoute med `--remote` + `--api-key`. Kataloget hentes fra fjernbetjeningen; konfigurationen er skrevet på din lokale maskine.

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

I stedet for at sende `--remote`/`--api-key` hver gang, skal du logge ind én gang og lade** aktiv kontekst** levere dem automatisk:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Se [Fjerntilstand](./REMOTE-MODE.md) for kontekster, omfang og token-administration.

---

## 5 dykkeragentflåder

[5dive](https://5dive.ai) kører en flåde af langvarige kodningsagenter, hver en systemd enhed under sin egen Unix-bruger. Det er ikke en kodende CLI i sig selv, så der er intet for `omniroute run` at starte — `5dive` er en** kun konfigureres** mål.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Begge former skriver ét 5dyk** auth-profil** , og hvert `claude` sæde, der er bundet til den profil, taler så med OmniRoute. Tre ting er specifikke for dette mål:

- **Den kører på flådeværten som root.** 5dives verber virker på lokale systemd-enheder og en rod-ejet statsdir; der er ingen fjerntilstand. Opskriften udføres igen gennem `sudo`, når den ikke allerede er root (`--no-sudo` slår det fra og udskriver kommandoen i stedet).
- **Slutpunktet skal være `https://` medmindre det er loopback.** Agentens API nøgle kører den URL på hver anmodning, og 5dive afviser et klartekst off-box-slutpunkt. En privat LAN -adresse er ikke en undtagelse.
- **Hvert sædes egen modelstift overstiger profilen.** Profilen bærer `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, men et sæde, der stadig er fastgjort til et lagermodel-id, fejler sin første tur med _"Der er et problem med den valgte model"_. Passer `--agent <name>` (kan gentages) for også at fastgøre sæderne; opskriften udskriver kommandoen, når du ikke gør det.

API nøglen afleveres til 5dive on** stdin** (`--api-key=-`), så det vises aldrig i `ps` -output.

Peger profilen mod en OmniRoute** combo** snarere end en enkelt model er det, der får flådeudbyderen failover: da det primære endepunkt gik hårdt ned midt i svinget i løbet optaget på [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), afsluttede agenten sine resterende trin på fallback og kom aldrig til overfladen af udfaldet.

---

## Qoder CLI som en brugerdefineret udbyder (i hånden)

Qoder CLI (`qodercli`) kan sende sine anmodninger til et OpenAI-kompatibelt slutpunkt, som du erklærer som en brugerdefineret udbyder. Der er ingen `setup-*` kommando og intet dashboard-kort til det, så du redigerer selv indstillingsfilen. Dette afsnit handler om Qoder CLI som en klient af OmniRoute. Den Qoder udbyder, som OmniRoute ringer til, er beskrevet i [udbydervejledningen](../getting-started/PROVIDERS-GUIDE.md).

Tilføj udbyderen til `~/.qoder/settings.json` og behold nøglerne, der allerede er der:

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

Eksporter derefter nøglen og vælg modellen med `-m <provider id>/<model id>`. Tilføj `-p` for et one-shot løb:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Brug OpenAI formen med `/v1`, som ovenfor. Qoder tilføjer `/chat/completions` til stien til `baseUrl`. Værdien skal være en HTTP(S) URL uden legitimationsoplysninger, forespørgsel eller fragment.
- **Nøgle.** `apiKey` er påkrævet, og klienten anbefaler en miljøreference såsom `$OMNIROUTE_API_KEY` så nøglen forbliver ude af filen. Send det som en bærer-token (`authType: "bearer"`, standard).
- **Udbyder-id og modelnøgle.** Id'et (`omniroute` ovenfor) starter med et bogstav eller ciffer og indeholder kun bogstaver, cifre, prik, understregning og bindestreg. `qoder` og `qwen-subscription` er reserveret. Qoder deler `-m` værdien ved den første `/`: den venstre del vælger udbyderen, og den højre del er model-id'et, så `-m omniroute/glm/glm-5.2` vælger modellen `glm/glm-5.2`.
- **Kontekstvindue.** En model uden en `models` -indgang får kundens konservative standardindstillinger. List hver model, du bruger, og indstil `contextWindow` til dens `context_length` fra `GET /v1/models`.
- **Kontokrav.** Qoder lader en brugerdefineret udbydermodel kun køre for en logget ind konto, der har `allow_byok` -funktionskontakten på niveau 2 eller højere. Andre konti og servicekonti afvises, før en anmodning når OmniRoute. Brugerdefinerede udbydere er også slukket i `--bare` -kørsler. Dette læses fra klientkilden og er ikke testet med en live-konto.

---

## Grundlæggende URL -konventioner (hvilke værktøjer vil have `/v1`)

OmniRoute eksponerer OpenAI overfladen ved `/v1`, Anthropic overfladen ved roden og en naturlig Gemini overflade ved `/v1beta`. Hver integration er koblet til den form, dets værktøj forventer (verificeret i kommandokilden):

| Integration                                                                | Base URL skrevet | `/v1`?                                          |
| -------------------------------------------------------------------------- | ---------------- | ----------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | rod              | Ingen — Cline tilføjer `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | rod              | Ingen — Goose tilføjer stien                    |
| `setup-aider` (`OPENAI_API_BASE`)                                          | rod              | Ingen — LiteLLM tilføjer `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | med `/v1`        | Ja                                              |
| Crush, håndlavet `anthropic` udbyder (`base_url`)                          | rod              | Ingen — Crush tilføjer `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | med `/v1`        | Ja                                              |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | rod              | Ingen — Claude -kode tilføjer `/v1/messages`    |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | med `/v1`        | Ja                                              |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | med `/v1`        | Ja                                              |
| `setup-omp` (`providers.omniroute.baseUrl` i `~/.omp/agent/models.yml`)    | med `/v1`        | Ja                                              |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | rod              | Nej — den SDK tilføjer `/v1beta/models/…`       |
| `setup-5dive` (`ANTHROPIC_BASE_URL` i godkendelsesprofilen)                | rod              | Ingen — Claude -kode tilføjer `/v1/messages`    |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | med `/v1`        | Ja — WhyCodes indlæg `/chat/completions`        |

Crush-note: en Crush-udbyder af typen `anthropic` (eller `messages`) fjerner ikke `/v1` fra sin `base_url`, så en base URL, der ender på `/v1` gør Crush post `/v1/v1/messages`. OmniRoute tjener også den fordoblede sti (den er omskrevet til `/v1/messages`), men roden URL er den rene form. `openai-compat` udbyderen, som `setup-crush` skriver, er en anden type og beholder `/v1`.

---

## Anthropic meddelelsesformat til brugerdefinerede udbydere

Cline, jcode og OpenCode kan også tale med OmniRoute i Anthropic Messages-formatet. Ingen `setup-*` -kommando skriver denne form, så du indstiller den i hånden. To regler dækker dem alle:

- **Grundlaget URL skal ende på `/v1`.** Disse klienter tilføjer `/messages` til basen URL, og OmniRoute tjener kun `/v1/messages`. Det har ingen blottet `/messages` rute eller omskrivning, så `http://localhost:20128` uden `/v1` virker ikke.
- **Send OmniRoute -nøglen som `x-api-key`** sammen med `anthropic-version` headeren. Alle tre klienter sender begge. `Authorization: Bearer` accepteres også.

| Klient           | Hvor skal den indstilles                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` fra `anthropic` udbyderen (se nedenfor)                     |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, API-nøgletilstand (et OAuth login ignorerer det) |
| OpenCode 2.4.5   | `options.baseURL` fra en udbyder, der bruger `@ai-sdk/anthropic` (se nedenfor)                   |

**Cline.** `cline auth` afviser `--baseurl` for `anthropic` udbyderen, så skriv basis URL ind i `settings/providers.json` filen i Cline datamappen. Behold eventuelle andre udbydere allerede i filen:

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

For Cline forbliver den OpenAI-kompatible sti skrevet af `setup-cline` standard. Brug kun formularen ovenfor, når du ønsker formatet Beskeder.

**jcode.** I API-nøgletilstand sender jcode til `$ANTHROPIC_BASE_URL/messages` med `x-api-key` og `anthropic-version`. Indstil nøglen, som jcode forventer for en Anthropic API nøgle ( `ANTHROPIC_API_KEY` variablen), og sæt OmniRoute nøglen der. Hvis `ANTHROPIC_AUTH_TOKEN` er indstillet, bruger jcode denne værdi i stedet og sender den som `Authorization: Bearer`.

**OpenCode.** Tilføj en anden udbyder ved siden af den, `setup-opencode` skriver. Behold `{env:OMNIROUTE_API_KEY}` referencen, så nøglen forbliver ude af filen:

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

OpenCode fjerner en efterfølgende `/` fra basen URL og tilføjer `/messages`. Det tilføjer ingen `/v1`, så skriv det selv. Vælg modellen med `opencode -m omniroute-anthropic/<model>`.

---

## Holder native deps opdateret: `--include=optional`

Når du opdaterer med `omniroute update` (efter bekræftelse eller med `--apply`), kører OmniRoute installationen med `--include=optional` indbygget:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Dette er** ikke** et flag, du sender til `omniroute update` — anvendes det altid af opdateringsprogrammet. Det garanterer, at `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stakken) overlever opdateringen, selvom din npm-konfiguration har `omit=optional` indstillet, hvilket ellers stille ville droppe den oprindelige SQLite driver og OS-nøgleringbinding. For at få vist den nøjagtige kommando uden at anvende:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Andre `omniroute update`-flag (verificeret i kilden): `--check` (afslut 1 hvis forældet), `--apply` (installer uden at blive spurgt), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (se nedenfor).

### Gendannelse fra en mislykket opdatering: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (fra som standard) installerer den nøjagtige nye version og, hvis den ikke kan bevises sund, sætter den tidligere version og dens data tilbage. Dashboard-opdateringsknappen gør det samme, når funktionsflaget `MANAGED_UPDATE_ROLLBACK_ENABLED` er slået til (se [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Med muligheden eller flaget slået fra, opfører `omniroute update` og instrumentbrættet sig nøjagtigt som før.

**Understøttet:** en global npm install på Linux, der kører som den CLI-administrerede tjeneste (`omniroute serve --daemon`, pid-filen under `DATA_DIR/server/`).** Ikke understøttet** (opdateringen holder dagens flow, med en besked om hvorfor): Docker, Electron, Windows, installerer fra kilden, forgrunds-supervisoren (`omniroute serve` uden `--daemon`) og tjenester, der køres af systemd eller pm2. En understøttet vært afvises, før noget ændres, når en anden administreret opdatering kører, eller når disken ikke kan holde øjebliksbilledet.

Hvad den gør, i rækkefølge:

1. Pre-flight: kontrollerer skæringen ovenfor, den installerede version, servicemiljøet (datamappe, port, ingen TLS) og den ledige diskplads.
2. Starter en løsrevet koordinator, der kører fra en kopi uden for pakketræet, fordi `npm install -g` erstatter det træ. Den tager en eksklusiv lås og registrerer dens tilstand i `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stopper tjenesten og kopierer derefter `DATA_DIR` (uden `managed-update/`) og den installerede pakke til det operationsmappe.
4. Kører `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, starter tjenesten igen og venter i op til 3 minutter på parathed.
5. Parathed betyder en proces, der ikke er en af de stoppede, målversionen på disken, og `/api/health/ping` svarer 200 (det tjekker SQLite). De 200 af en gammel proces tæller aldrig.
6. Hvis det mislykkes, stopper det kandidaten, flytter kandidatens data og det mislykkede pakketræ til side (`candidate-data/` og `<package>.failed-<id>`; de opbevares til diagnose, slettes aldrig), gendanner øjebliksbilledet én gang, starter den tidligere version og beviser, at det er klar på samme måde.

Resultatet er et af `updated`, `rolled-back` (afslut 1, den tidligere version kører igen), `manual-recovery` (afslut 1) eller `unsupported`. Efter `manual-recovery` bevares snapshottet, og kommandoen udskriver trinene; kort sagt: kør `omniroute stop`, flyt det aktuelle `DATA_DIR` indhold til side (slet dem ikke), kopier `DATA_DIR/managed-update/<operation id>/data-snapshot/` tilbage, geninstaller den tidligere version, hvis det er nødvendigt (`npm install -g omniroute@<previous>`), derefter `omniroute serve --daemon`. En kopi af den forrige pakke er ved siden af data-øjebliksbilledet (`previous-package/`). Ved succes og ved en ren rollback fjernes snapshot-kopierne; tilstandsfilen, logfilerne og de opbevarede fejlartefakter forbliver.

Grænser at vide om: Tjenesten er nede, mens pakken udskiftes, og kandidaten svarer på reel trafik under sit parathedsvindue. En dashboard-session ser en kort afbrydelse; siden beholder den sidst kendte fase og læser det endelige resultat med id (`GET /api/system/version?operationId=<id>`, management auth), når serveren er tilbage.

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

## Opdater en installeret Antigravity CLI

På maskinen, hvor du kører Antigravity CLI, skal du bruge:

```bash
omniroute runtime update-agy
agy --version
```

Kommandoen finder `agy` på din terminals PATH (`agy.exe` on Windows) og kører Google[native updater](https://antigravity.google/docs/cli/reference#command-line-subcommands). Opdateringsprogrammet vælger den nyeste udgivelse og rapporterer resultatet i din terminal. Den har brug for netværksadgang til Google og skrivetilladelse til installationen. Indstil `HTTPS_PROXY` i din terminal, før du kører kommandoen, hvis dit netværk kræver en proxy. Genstart alle kørende Antigravity sessioner, efter at en opdatering er fuldført.

---

## DeepSeek Sele (`dsh`) i hånden

`omniroute launch deepseek` konfigurerer DeepSeek Harness til én session uden at røre ved dine filer (se [LAUNCH.md](./LAUNCH.md) ). For at bruge en vedvarende opsætning i stedet, skal du selv pege selen mod OmniRoute. Der er ingen `setup-*` -kommando og intet dashboard-kort til det.

DeepSeek Harness taler til DeepSeek Messages API ( Anthropic Messages-formatet) og poster til `<base>/v1/messages`. OmniRoute betjener den rute.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Brug OmniRoute roden uden `/v1`, som ovenfor. Selen tilføjer `/v1/messages`. Den genbruger et nøjagtigt endeligt `/v1` segment, så `http://127.0.0.1:20128/v1` giver den samme URL. Ethvert andet stipræfiks forbliver foran `/v1/messages`: `http://host/api` poster til `/api/v1/messages`. Værdien skal være en HTTP(S) URL uden legitimationsoplysninger, forespørgsel eller fragment.
- **Hvor det læses.** Selen læser den variabel fra det miljø, der starter `dsh` eller fra `$DSH_HOME/.env`. En `.env` i en projektmappe ignoreres med vilje.
- **Nøgle.** `DEEPSEEK_API_KEY` sendes som `x-api-key` sammen med `anthropic-version`. OmniRoute accepterer det par som API -tasten, så sæt en OmniRoute -nøgle der.
- **Modelliste.** Selen beder kun om `/models` på den officielle DeepSeek oprindelse. Gennem OmniRoute viser den ikke modeller, så angiv dem, du ønsker, i `llm-deepseek` indgangen i `$DSH_HOME/profiles/<profile>/cordis.patch.yml`, og gentag de felter, du beholder:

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

  Udskiftning af `models` erstatter hele listen. Model-id'et går til OmniRoute uændret.

- **Sessions-id.** Selen sender sit session-id i `x-deepseek-harness-session-id`. OmniRoute læser ikke den overskrift, så kontofastgørelse efter session falder tilbage til den første besked i samtalen.

---

## Ægte røgfejer (opt-in)

Deterministisk startplan-regression kører i CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). For at validere REAL binære filer mod en REAL OmniRoute server findes der en opt-in-sele ved `tests/integration/upstream-cli-smoke.int.test.ts`. Den kører aldrig automatisk (hver undertest springer over, medmindre `RUN_CLI_SMOKE=1`), sender legitimationsoplysningerne af env-var NAME (aldrig efter værdi), redigerer nøgleformede strenge fra ethvert optaget output, springer mål over, hvis binære filer ikke er installeret, og klassificerer fejl som auth/upstream/config i stedet for en bare boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Valgfrit: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` begrænser sweep; `OMNIROUTE_SMOKE_TIMEOUT_MS` tilsidesætter timeout på 120 sekunder pr. mål.

---

## Afbryd, tilslut igen eller afinstaller

`omniroute config disconnect <tool>` tager OmniRoute ud af Claude Code (`claude`) eller Codex (`codex`). Når en sikkerhedskopi fra før OmniRoute eksisterer, sætter den de værdier tilbage, som disse indstillinger havde der. Codex `OPENAI_API_KEY` i `~/.codex/auth.json` er undtagelsen: den er kun fjernet, aldrig gendannet, så sæt din egen nøgle tilbage selv, hvis du havde en. `omniroute config reconnect <tool>` kopierer OmniRoute -indstillingerne tilbage fra den nyeste sikkerhedskopi taget, mens værktøjet var tilsluttet. Begge arbejder med OmniRoute stoppet: de redigerer værktøjets egne filer og genbruger sikkerhedskopierne i `<DATA_DIR>/backups/<tool>/`. Se [Når OmniRoute selv ikke er tilgængelig](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude koden tæller som forbundet til OmniRoute når dens `env.ANTHROPIC_BASE_URL` er en localhost-adresse på OmniRoute's port, eller en URL OmniRoute skrev der selv: dashboardet Anvend og `omniroute config set claude` registrerer hver URL de skriver i `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Enhver anden URL er din egen udbyder, som `disconnect` gendanner og `reconnect` erstatter. Dashboardkortet bruger den samme test. En fjernbetjening eller tunnel URL, du har indtastet i `settings.json` i hånden, tæller, når du anvender den fra OmniRoute.

`omniroute uninstall` fjerner den globale npm-pakke og beholder databiblioteket. `omniroute uninstall --full` sletter også databiblioteket efter at have kopieret klientkonfigurationssikkerhedskopierne ud af det. Se [afinstallationsvejledningen](./UNINSTALL.md).

## Se også

- [Claude kode konfiguration](./CLAUDE-CODE-CONFIGURATION.md) — den dybere Claude kode guide
- [Codex CLI -konfiguration](./CODEX-CLI-CONFIGURATION.md) — engangs- `[model_providers.omniroute]` -baseopsætningen
- [Fjerntilstand](./REMOTE-MODE.md) — kontekster, scoped access tokens, driver en ekstern server
- [CLI Tools reference](../reference/CLI-TOOLS.md) — det fulde katalog over understøttede værktøjer + dashboard sider
- [Installationsvejledning](./SETUP_GUIDE.md) — installationsmetoder og førstegangs onboarding
- [Sessionsaffinitet](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` beholder én konto pr. session for enhver udbyder, inklusive Qoder; standard `0` forlader det
- [Afinstaller Guide](./UNINSTALL.md) — gendan klientkonfigurationen og fjern OmniRoute
