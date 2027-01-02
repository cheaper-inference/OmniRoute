# CLI Integrations (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

For det delte kjørbare manifestet, begrensede underordnede miljøer og vedvarende Gemini oppsett, se [CLI lanseringskontrakter](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute sender en familie av `setup-*`-kommandoer som konfigurerer en kodende CLI (Codex, Claude Code, OpenCode, Cline, ...) for å bruke OmniRoute som sin backend — slik at verktøyet snakker med** en** endepunkt- og OmniRoute-ruter til riktig leverandør med automatisk fallback. Oppsettkommandoer bruker din aktive lokale eller eksterne OmniRoute kontekst og konfigurerer verktøyet på** din** maskin. Katalogbaserte oppskrifter henter modeller fra serveren; enkeltmodelloppskrifter godtar `--model` eller spør etter en modell ID. API nøkkelen refereres til av en miljøvariabel uansett hvor verktøyet støtter den. Kommandoer som vedvarer en verktøy-lokal miljøfil er notert nedenfor.

Katalogen og automatiseringskommandoene dekker forskjellige sett med verktøy:

| Flate                          | Telle | Hva det betyr                                                                |
| ------------------------------ | ----- | ---------------------------------------------------------------------------- |
| Verktøykatalog                 | 39    | Dokumenterte kodeverktøy og agenter, inkludert manuelle og IDE-integrasjoner |
| `omniroute run <target>`       | 8     | Start adaptere som leverer målets endepunkt, legitimasjon og modell          |
| `omniroute configure <target>` | 12    | Interaktive konfigurasjonsoppskrifter støttet av `setup-*`-kommandoer        |
| `setup-*` kommandoer           | 16    | Registrerte oppsettkommandoer, inkludert guided/manual editor oppsett        |

Antall reflekterer [verktøymanifestet](../../config/cli-tools-manifest.json) og [kommandoregisteret](../../bin/cli/commands/registry.mjs) 2026-11-17. En katalogoppføring innebærer ikke en startadapter. Se [CLI verktøykatalogen](../reference/CLI-TOOLS.md) for hele beholdningen.

Det er også en generisk launcher — `omniroute run <target>` — som skaper `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` eller `omp` med riktig env injisert, uten å skrive noen konfigurasjon i det hele tatt. Mål og deres aliaser kommer fra det kanoniske manifestet `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), og `omniroute completion` tilbyr de samme manifest-avledede målordene. `omniroute launch <tool>` starter et støttet kodeverktøy med et sesjonstoken per lansering og en modellliste bygget fra leverandørene du koblet til, og starter automatisk en lokal gateway når ingen kjører (se [LAUNCH.md](./LAUNCH.md) ). De eldre lanseringene per verktøy — `omniroute launch` uten verktøynavn (Claude Code) og `omniroute launch-codex` (Codex) — forblir tilgjengelige.

Leverandørintroduksjon er tilgjengelig fra samme local/remote kontekst. API-først-kommandoene nedenfor holder administrasjonsautentisering atskilt fra leverandørlegitimasjon og skriver aldri ut en legitimasjon i strukturert utdata:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

For skript, foretrekk `--credential-stdin` eller `--credential-env`; `--credential` beholdes for kontrollert lokal bruk. `providers remove` krever `--yes` på en ikke-interaktiv terminal, og alle fem kommandoene respekterer den aktive konteksten eller de globale `--base-url`/`--api-key`-alternativene.

Leverandørvelgere avviser tvetydige ID prefikser, navn eller leverandørnavn; bruk en full tilkobling ID når flere tilkoblinger samsvarer. Opprett og rediger kommandoer les den lagrede tilkoblingen tilbake, og fjerning bekrefter at den ikke lenger er lesbar. En import hopper over et eksisterende provider/name par. Importerte oppføringer kan ikke overstyre administrasjonsendepunktet, konteksten eller administrasjonslegitimasjonen som er levert til CLI.

For engangs, håndskrevne grunnoppsett av de to rikeste integrasjonene, se dypdykkene per verktøy:

- [Claude Code-konfigurasjon](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI-konfigurasjon](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — drive en ekstern OmniRoute (VPS / Tailnet) fra den bærbare datamaskinen
- [VS Kode Copilot Chat](./VSCODE-COPILOT.md) — OmniCopilot utvidelsen; den kan også kjøre disse `setup-*`-kommandoene for deg fra innsiden av editoren

---

## Mesterbord

Hver kommando hedrer** aktiv kontekst** (sett med `omniroute connect`, se [Remote Mode](./REMOTE-MODE.md) ) eller eksplisitte `--remote <url> --api-key <key>` flagg. "Lokal vs ekstern" nedenfor betyr: uten flagg retter den mot `http://localhost:20128`; med `--remote` (eller en aktiv ekstern kontekst) konfigurerer den serveren som backend og skriver konfigurasjonen lokalt. Katalogbaserte oppskrifter henter også modeller fra den serveren.

| Kommando                   | Verktøy                        | Hva den skriver                                                                                                                                                    | Nøkkelflagg                                                                                                                                | Lokal vs fjernkontroll |
| -------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — én profil per kompatibel tekstmodell (`codex --profile <name>`)                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Både                   |
| `omniroute setup-claude`   | Claude Code                    | `~/.claude/profiles/<name>/settings.json` — én profil per matchet modell (`CLAUDE_CONFIG_DIR`)                                                                     | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Både                   |
| `omniroute setup-opencode` | OpenCode (openai-kompatibel)   | `~/.config/opencode/opencode.json` — `omniroute` leverandør med hver katalogmodell (`opencode -m omniroute/<model>`)                                               | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Både                   |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI-modus) + skriver ut VS-kodeutvidelsesinnstillinger                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Både                   |
| `omniroute setup-kilo`     | Kilo kode                      | `~/.local/share/kilo/auth.json` (CLI) + slår sammen `kilocode.*` til VS koden `settings.json` hvis den finnes                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Både                   |
| `omniroute setup-continue` | Fortsett / `cn` CLI            | `~/.continue/config.yaml` — `provider: openai` modeller, nøkkel via `${{ secrets.OMNIROUTE_API_KEY }}`                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Både                   |
| `omniroute setup-cursor`   | Cursor                         | Ingenting — skriver ut trinnene i appen (Cursor config er ugjennomsiktig SQLite)                                                                                   | `--remote` `--api-key` `--only` `--port`                                                                                                   | Både                   |
| `omniroute setup-roo`      | Roo kode                       | `~/.omniroute/roo-settings.json` (import doc) + setter `roo-cline.autoImportSettingsPath` hvis en VS kode `settings.json` eksisterer                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Både                   |
| `omniroute setup-crush`    | Crush                          | `~/.config/crush/crush.json` — `openai-compat` leverandør, nøkkel via `$OMNIROUTE_API_KEY`                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Både                   |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` leverandør (≤ 25 verktøykompatible modeller), nøkkel via `$OMNIROUTE_API_KEY`                        | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Både                   |
| `omniroute setup-goose`    | Gås                            | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + skriver ut env-oppskrift                                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Både                   |
| `omniroute setup-aider`    | Aider                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + ut env-oppskrift                                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Både                   |
| `omniroute setup-qwen`     | Qwen kode                      | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Både                   |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth utvalg og modell; `~/.gemini/.env` — nøkkel, serverrot og Gemini-miljø                                                            | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Både                   |
| `omniroute setup-5dive`    | 5dive (agentflåte)             | Ingenting under `$HOME` — skriver et 5dive** auth-profil** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root-only, kjører på flåteverten   | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Både                   |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); banen er `$WHYCODES_HOME/config.toml` eller `~/.whycodes/config.toml`                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Både                   |
| `omniroute setup-omp`      | Oh My Pi (`omp`)               | `~/.omp/agent/models.yml` (`providers.omniroute`, nøkkel via env-var NAME) + valgfri `modelRoles` flette inn i `~/.omp/agent/config.yml`                           | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Både                   |
| `omniroute run <target>`   | Runtime lansering (generisk)   | Ingenting — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` med riktig env og args; Qwen og Gemini bruker et midlertidig isolert hjem | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Både                   |
| `omniroute launch`         | Claude Code                    | Ingenting — skaper `claude` med `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injisert                                                                               | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Både                   |
| `omniroute launch <tool>`  | Ethvert oppstartbart verktøy   | Ingenting i din egen konfigurasjon: per-lanseringskonfigurasjon i en privat temp dir, et økttoken                                                                  | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Både                   |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Ingenting — skaper `codex` med `omniroute` leverandøren injisert via `-c` flagg                                                                                    | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Både                   |

Merknader om flagg (verifisert i kommandokilden):

- `--remote <url>` — bruker en ekstern OmniRoute (overstyrer `--port` og den aktive konteksten). `--api-key <key>` oppgir legitimasjonen for den serveren (standard til `OMNIROUTE_API_KEY` env var, eller den aktive kontekstens token).
- `--only <patterns>` — kommaseparerte delstrenger; behold bare modellen IDs som samsvarer (f.eks. `--only glm,kimi`). Tilgjengelig på `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — skrive ut nøyaktig det som ville blitt skrevet uten å berøre filsystemet. Tilgjengelig på hver `setup-*` kommando** unntatt** `setup-cursor` (som aldri skriver en fil).
- `--model <id>` — kreves (eller plukket interaktivt) for verktøyene som ikke har noen automatisk oppdagelsesmodell: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Disse verktøyene godtar også `--yes` for ikke-interaktive kjøringer (som da krever `--model`). `setup-opencode` bruker `--model` for å angi standard toppnivåmodell. `setup-omp` har modell auto-discovery, så ingen flagg er nødvendig: `--model` fester `default`-rollen og `--role <name>=<id[:thinking]>` (repeterbar, eller `--roles-all`) slår sammen per-rolle-pinner til `modelRoles`; `@alias`-verdier er angitt i den skrevne YAML.
- `--model <id>` på `omniroute run` følger manifestets per-mål ledninger (`bin/cli/cli-manifest.mjs`):** hjelpemann** mottar `--model openai/<id>`, og** åpen kode** og** omp** motta `--model omniroute/<id>` (prefikset legges bare til når ID-en ikke allerede har den);** qwen** og** Gemini** motta id-en ordrett;** claude** får det via `ANTHROPIC_MODEL`,** gås** via `GOOSE_MODEL`,** hvorfor-koder** via `-P omniroute -m <id>`, og** kodeks** via `-c model_providers.omniroute.*` args.**Qwen er det eneste kjøremålet som hardt krever `--model`** — `omniroute run qwen` uten den avslutter `2` med en eksplisitt feil.
- `--port <port>` — lokal OmniRoute port (standard `20128`, ignorert når `--remote` er satt). Til stede på alle `setup-*` og begge bæreraketter.
- `omniroute run` utgangskoder: CLI egen utgangskode formidles ordrett; `2` = ugyldige argumenter (ikke støttet mål, mangler nødvendig `--model`, container guard); `127` = målbinæren er ikke i `PATH`; `130`/`143`/`129` når lanseringen er avsluttet med `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = annen kjøretidsstartfeil.
- De to lanseringene (`launch`, `launch-codex`) aksepterer `--profile <name>` for å velge en profil skrevet av `setup-claude` / `setup-codex`, pluss pass-through args for den underliggende `claude` / `codex` binærfilen.

Den interaktive velgeren deles også av oppsettsoppskriftene:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` delegerer for øyeblikket de testede oppskriftene for `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` og `omp`. Katalogoppføringer kun for IDE, MITM og kun veiledning forblir eksplisitte `setup-*` /manual flyter og presenteres ikke som lanserbare mål.

> `setup-opencode` er** lett openai-kompatibel** OpenCode integrasjon. Det er også en rikere plugin-integrasjon — `omniroute setup opencode` — som installerer `@omniroute/opencode-plugin`. De er forskjellige kommandoer; tabellen ovenfor dokumenterer `setup-opencode`.
>
> Programtillegget kommer i to pakker, en per OpenCode major, fordi de to lasterne forventer forskjellige inngangspunkter: `@omniroute/opencode-plugin` for OpenCode v1 og `@omniroute/opencode-plugin-v2` for OpenCode v2. V2-pakken er ny (`0.1.0`) og følger en vertskontrakt som fortsatt er i bevegelse, så den leser formen OpenCode frø inn i katalogutkastet i stedet for å anta en. Installer den ved å legge til en `plugins` oppføring i `opencode.json`; `omniroute setup opencode` installerer fortsatt v1-pakken. Alternativer og oppslagsrekkefølgen for legitimasjon er i pakken README.

---

## OpenCode 2.x: modellkompatibilitetsinnstillinger

OpenCode 2.x (avkrysset 2.4.5) leser en valgfri `compatibility` blokk på hver modell. Den forteller OpenCode om særegenhetene til API bak den modellen. `setup-opencode` skriver ingen. Blokken eksisterer bare i 2.x `providers` kartet. `provider`-oppføringen som `setup-opencode` skriver har ikke noe `compatibility` felt på modellene, så legg til en annen leverandør under en ny id, for eksempel `omniroute-compat`.

| Innstilling                           | Still den til                                                                     | Hva OmniRoute gjør med det                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Tenkende modeller som trenger deres resonnement sendt tilbake, som DeepSeek, Kimi | OpenCode sender begrunnelsesfeltet på hver tidligere assistentmelding. Dette slår også på `requireReasoning`, som OpenCode allerede slår på for DeepSeek-modell-IDer. OmniRoute beholder `reasoning_content` på tidligere verktøy-anropsvendinger for leverandører som trenger det.                                                                         |
| `supportsPromptCacheKey: true`        | Modeller hvis oppstrøms aksepterer `prompt_cache_key`                             | OpenCode sender deretter en stabil `prompt_cache_key`. OmniRoute beholder en nøkkel klienten sendte i stedet for å lage sin egen, bruker den som affinitetsnøkkel når en kombinasjon bestiller mål for cache-treff, og beholder den i OpenAI-formatet. Den slipper nøkkelen for NVIDIA NIM. La den være uaktivert når oppstrøms avviser ukjente kroppsfelt. |

`cacheFormat` har ingen effekt for Claude modeller som betjenes av OmniRoute i standardmodus. OmniRoute plasserer sine egne cache-bruddpunkter på Claude forespørsler og slipper `cache_control`-markørene som OpenCode legger til, fordi den på Claude-formatmål beholder klientmarkører kun for Claude Code (og for eksplisitte markører på DigitalOcean mål). Mål som godtar markører i OpenAI-format, for eksempel Bedrock- og OpenRouter `anthropic/*`-modeller, beholder markørene til hver klient.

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

Bruk modell-IDene fra `/v1/models`. Velg en med `opencode -m omniroute-compat/<model id>`. Se [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) for hvordan OmniRoute gjenoppretter resonnement som en klient mister.

---

## OpenCode 2.x: Gemini modeller og `google` leverandøren

OmniRoute tjener Gemini generere API under `/v1beta/models/<model>:generateContent` og `:streamGenerateContent`. Den har ingen `/v1beta/interactions` rute: en forespørsel der svarer `404` med koden `unknown_route`.

I OpenCode 2.x kan `google` leverandøren bruke en av disse to APIs. OpenCode velger en fra modellkatalogen, og en `baseURL` du angir endrer ikke det valget. For en modell som katalogen markerer for Interactions API, anroper en `google` leverandør med `settings.baseURL` satt til OmniRoute den manglende ruten og mislykkes med `404`.

For å bruke en slik modell må du ikke angi `baseURL` til `google` leverandøren. Legg til en OpenAI-kompatibel leverandør i stedet, i samme form som `omniroute-compat` i avsnittet ovenfor: pakke `@opencode/ai/providers/openai-compatible` og `baseURL` `http://localhost:20128/v1`. Bruk en modell-ID fra `/v1/models` og velg den med `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` skriver allerede en OpenAI-kompatibel leverandør, så den har ikke dette problemet.

---

## Lokal bruk

Når OmniRoute kjører på `localhost:20128`, kjør bare oppsettkommandoen for verktøyet ditt. Katalogen hentes fra den lokale serveren.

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

Start uten å skrive noen konfigurasjon i det hele tatt (kun env-injeksjon):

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

## Fjernbruk

Pek en hvilken som helst oppsettkommando mot en ekstern OmniRoute med `--remote` + `--api-key`. Katalogen hentes fra fjernkontrollen; konfigurasjonen er skrevet på din lokale maskin.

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

I stedet for å sende `--remote`/`--api-key` hver gang, logg inn én gang og la** aktiv kontekst** gi dem automatisk:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Se [Ekstern modus](./REMOTE-MODE.md) for kontekster, omfang og tokenadministrasjon.

---

## 5 dykkeagentflåter

[5dive](https://5dive.ai) driver en flåte med langvarige kodeagenter, hver av dem er en systemenhet under sin egen Unix-bruker. Det er ikke en kodende CLI i seg selv, så det er ingenting for `omniroute run` å lansere — `5dive` is a** kun for konfigurering** mål.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Begge skjemaene skriver ett 5-dykk** auth-profil** , og hvert `claude` sete som er bundet til den profilen snakker så med OmniRoute. Tre ting er spesifikke for dette målet:

- **Den kjører på flåteverten, som root.** 5dives verb virker på lokale systemd-enheter og en roteid statlig dir; det er ingen fjernmodus. Oppskriften kjøres på nytt gjennom `sudo` når den ikke allerede er root (`--no-sudo` slår den av og skriver ut kommandoen i stedet).
- **Endepunktet må være `https://` med mindre det er loopback.** Agentens API nøkkel kjører den URL på hver forespørsel, og 5dive nekter et klartekst-endepunkt utenfor boksen. En privat LAN -adresse er ikke et unntak.
- **Hvert setes egen modellstift overgår profilen.** Profilen har `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, men et sete som fortsatt er festet til en lagermodell-ID mislykkes sin første tur med _"Det er et problem med den valgte modellen"_. Passer `--agent <name>` (repeterbar) for å feste setene også; oppskriften skriver ut kommandoen når du ikke gjør det.

API nøkkelen overleveres til 5dive on** stdin** (`--api-key=-`), så det vises aldri i `ps` -utdata.

Peker profilen mot en OmniRoute** kombinasjon** snarere enn en enkelt modell er det som får flåteleverandøren failover: når det primære endepunktet gikk hardt ned midt i svingen, registrert på [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), fullførte agenten sine gjenværende trinn på reserven og kom aldri til overflaten.

---

## Qoder CLI som en tilpasset leverandør (for hånd)

Qoder CLI (`qodercli`) kan sende sine forespørsler til et OpenAI-kompatibelt endepunkt som du erklærer som en tilpasset leverandør. Det er ingen `setup-*` kommando og ikke noe dashbordkort for det, så du redigerer innstillingsfilen selv. Denne delen handler om Qoder CLI som en klient av OmniRoute. Qoder leverandøren som OmniRoute ringer til er beskrevet i [Leverandørveiledningen](../getting-started/PROVIDERS-GUIDE.md).

Legg til leverandøren i `~/.qoder/settings.json` og behold nøklene som allerede er der:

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

Eksporter deretter nøkkelen og velg modellen med `-m <provider id>/<model id>`. Legg til `-p` for ett løp:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Bruk OpenAI skjemaet med `/v1`, som ovenfor. Qoder legger til `/chat/completions` til banen til `baseUrl`. Verdien må være en HTTP(S) URL uten legitimasjon, spørring eller fragment.
- **Nøkkel.** `apiKey` er påkrevd, og klienten anbefaler en miljøreferanse som `$OMNIROUTE_API_KEY` slik at nøkkelen forblir utenfor filen. Send det som en bærer-token (`authType: "bearer"`, standard).
- **Leverandør-ID og modellnøkkel.** ID-en (`omniroute` ovenfor) starter med en bokstav eller et siffer og inneholder bare bokstaver, sifre, prikk, understrek og bindestrek. `qoder` og `qwen-subscription` er reservert. Qoder deler `-m` verdien ved første `/`: venstre del velger leverandøren og høyre del er modell-ID, så `-m omniroute/glm/glm-5.2` velger modellen `glm/glm-5.2`.
- **Kontekstvindu.** En modell uten `models` oppføring får klientens konservative standardverdier. List opp hver modell du bruker og sett `contextWindow` til `context_length` fra `GET /v1/models`.
- **Kontokrav.** Qoder lar en tilpasset leverandørmodell kjøre kun for en pålogget konto som har `allow_byok` -funksjonsbryteren på nivå 2 eller høyere. Andre kontoer og tjenestekontoer blir avvist før noen forespørsel når OmniRoute. Tilpassede leverandører er også av i `--bare` -kjøringer. Dette leses fra klientkilden og er ikke testet med en live-konto.

---

## Base URL -konvensjoner (hvilke verktøy vil ha `/v1`)

OmniRoute eksponerer OpenAI overflaten ved `/v1`, Anthropic overflaten ved roten og en naturlig Gemini overflate ved `/v1beta`. Hver integrasjon er koblet til den formen verktøyet forventer (verifisert i kommandokilden):

| Integrering                                                                | Base URL skrevet | `/v1`?                                            |
| -------------------------------------------------------------------------- | ---------------- | ------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | rot              | Ingen — Cline legger til `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | rot              | Ingen — Goose legger til banen                    |
| `setup-aider` (`OPENAI_API_BASE`)                                          | rot              | Ingen — LiteLLM legger til `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | med `/v1`        | Ja                                                |
| Crush, håndlaget `anthropic` leverandør (`base_url`)                       | rot              | Ingen — Crush legger til `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | med `/v1`        | Ja                                                |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | rot              | Ingen — Claude -kode legger til `/v1/messages`    |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | med `/v1`        | Ja                                                |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | med `/v1`        | Ja                                                |
| `setup-omp` (`providers.omniroute.baseUrl` i `~/.omp/agent/models.yml`)    | med `/v1`        | Ja                                                |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | rot              | Nei — SDK legger til `/v1beta/models/…`           |
| `setup-5dive` (`ANTHROPIC_BASE_URL` i auth-profilen)                       | rot              | Ingen — Claude -kode legger til `/v1/messages`    |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | med `/v1`        | Ja — WhyCodes innlegg `/chat/completions`         |

Crush-notat: en Crush-leverandør av typen `anthropic` (eller `messages`) fjerner ikke `/v1` fra `base_url`, så en base URL som ender på `/v1` gjør Crush post `/v1/v1/messages`. OmniRoute tjener også den doble banen (den er skrevet om til `/v1/messages`), men roten URL er den rene formen. `openai-compat` leverandøren som `setup-crush` skriver er en annen type og beholder `/v1`.

---

## Anthropic meldingsformat for tilpassede leverandører

Cline, jcode og OpenCode kan også snakke med OmniRoute i Anthropic -meldingsformatet. Ingen `setup-*` -kommando skriver dette skjemaet, så du setter det for hånd. To regler dekker dem alle:

- **Grunnlaget URL må ende på `/v1`.** Disse klientene legger til `/messages` til basen URL, og OmniRoute tjener kun `/v1/messages`. Den har ingen bar `/messages` rute eller omskriving, så `http://localhost:20128` uten `/v1` fungerer ikke.
- **Send OmniRoute -nøkkelen som `x-api-key`** sammen med `anthropic-version` overskriften. Alle tre klientene sender begge. `Authorization: Bearer` er også akseptert.

| Klient           | Hvor skal den stilles inn                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` fra `anthropic` leverandøren (se nedenfor)                    |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, API-nøkkelmodus (en OAuth pålogging ignorerer den) |
| OpenCode 2.4.5   | `options.baseURL` fra en leverandør som bruker `@ai-sdk/anthropic` (se nedenfor)                   |

**Cline.** `cline auth` avviser `--baseurl` for `anthropic` leverandøren, så skriv basen URL inn i `settings/providers.json` filen i Cline datakatalogen. Behold eventuelle andre leverandører allerede i filen:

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

For Cline forblir den OpenAI-kompatible banen skrevet av `setup-cline` standard. Bruk skjemaet ovenfor bare når du vil ha meldingsformatet.

**jcode.** I API-nøkkelmodus poster jcode til `$ANTHROPIC_BASE_URL/messages` med `x-api-key` og `anthropic-version`. Sett nøkkelen slik jcode forventer for en Anthropic API nøkkel ( `ANTHROPIC_API_KEY` variabelen) og plasser OmniRoute -nøkkelen der. Hvis `ANTHROPIC_AUTH_TOKEN` er satt, bruker jcode den verdien i stedet og sender den som `Authorization: Bearer`.

**OpenCode.** Legg til en annen leverandør ved siden av den `setup-opencode` skriver. Hold `{env:OMNIROUTE_API_KEY}` referansen slik at nøkkelen forblir utenfor filen:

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

OpenCode fjerner en etterfølgende `/` fra basen URL og legger til `/messages`. Det legger ingen `/v1`, så skriv det selv. Velg modellen med `opencode -m omniroute-anthropic/<model>`.

---

## Holder native deps på oppdatering: `--include=optional`

Når du oppdaterer med `omniroute update` (etter bekreftelse, eller med `--apply`), kjører OmniRoute installasjonen med `--include=optional` bakt inn:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Dette er** ikke** et flagg du sender til `omniroute update` — brukes det alltid av oppdateringsprogrammet. Det garanterer at `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stakken) overlever oppdateringen selv om npm-konfigurasjonen din har `omit=optional` satt, som ellers stille ville slippe den opprinnelige SQLite driveren og OS-nøkkelringbindingen. For å forhåndsvise den nøyaktige kommandoen uten å bruke:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Andre `omniroute update`-flagg (verifisert i kilden): `--check` (avslutt 1 hvis utdatert), `--apply` (installer uten å spørre), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (se nedenfor).

### Gjenoppretter fra en mislykket oppdatering: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (av som standard) installerer den nøyaktige nye versjonen og, hvis den ikke kan bevises sunn, setter den forrige versjonen og dens data tilbake. Dashboardoppdateringsknappen gjør det samme når funksjonsflagget `MANAGED_UPDATE_ROLLBACK_ENABLED` er på (se [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Med alternativet eller flagget av, oppfører `omniroute update` og dashbordet seg nøyaktig som før.

**Støttet:** en global npm install på Linux, som kjører som den CLI-administrerte tjenesten (`omniroute serve --daemon`, pid-filen under `DATA_DIR/server/`).** Støttes ikke** (oppdateringen holder dagens flyt, med en melding som sier hvorfor): Docker, Electron, Windows, installer fra kilden, forgrunnsovervåkeren (`omniroute serve` uten `--daemon`), og tjenester som drives av systemd eller pm2. En støttet vert nektes før noe endres når en annen administrert oppdatering kjører eller når disken ikke kan holde øyeblikksbildet.

Hva den gjør, i rekkefølge:

1. Pre-flight: sjekker kuttet ovenfor, den installerte versjonen, tjenestemiljøet (datakatalog, port, ingen TLS) og ledig diskplass.
2. Starter en løsrevet koordinator som kjører fra en kopi utenfor pakketreet, fordi `npm install -g` erstatter det treet. Den tar en eksklusiv lås og registrerer tilstanden i `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stopper tjenesten, og kopierer deretter `DATA_DIR` (uten `managed-update/`) og den installerte pakken til den operasjonsmappen.
4. Kjører `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, starter tjenesten igjen og venter opptil 3 minutter på beredskap.
5. Beredskap betyr en prosess som ikke er en av de stoppede, målversjonen på disken og `/api/health/ping` som svarer 200 (den sjekker SQLite). De 200 av en gammel prosess teller aldri.
6. Hvis det mislykkes, stopper den kandidaten, flytter kandidatens data og det mislykkede pakketreet til side (`candidate-data/` og `<package>.failed-<id>`; de beholdes for diagnose, blir aldri slettet), gjenoppretter øyeblikksbildet én gang, starter forrige versjon og beviser at det er klart på samme måte.

Resultatet er ett av `updated`, `rolled-back` (avslutt 1, forrige versjon kjører igjen), `manual-recovery` (avslutt 1) eller `unsupported`. Etter `manual-recovery` blir øyeblikksbildet bevart og kommandoen skriver ut trinnene; kort sagt: kjør `omniroute stop`, flytt gjeldende `DATA_DIR` innhold til side (ikke slett dem), kopier `DATA_DIR/managed-update/<operation id>/data-snapshot/` tilbake, installer den forrige versjonen på nytt om nødvendig (`npm install -g omniroute@<previous>`), deretter `omniroute serve --daemon`. En kopi av den forrige pakken er ved siden av dataøyeblikket (`previous-package/`). Ved suksess og ved en ren tilbakerulling fjernes øyeblikksbildekopiene; tilstandsfilen, loggene og de bevarte feilartefaktene forblir.

Begrensninger å vite om: tjenesten er nede mens pakken byttes, og kandidaten svarer på reell trafikk under beredskapsvinduet. En dashbordøkt ser et kort avbrudd; siden beholder den siste kjente fasen og leser det endelige resultatet etter id (`GET /api/system/version?operationId=<id>`, management auth) når serveren er tilbake.

---

## Google Gemini CLI via `omniroute run gemini`

Kontrakten er verifisert mot `@google/gemini-cli` 0.50.0: CLI-en respekterer
`GOOGLE_GEMINI_BASE_URL` og sender `POST /v1beta/models/<model>:generateContent`
(og `:streamGenerateContent?alt=sse`) til den — nøyaktig OmniRoutes native
Gemini-grensesnitt (`/v1beta`). `omniroute run gemini` konfigurerer dette automatisk:

- `GOOGLE_GEMINI_BASE_URL` → den aktive basis-URL-en for OmniRoute (rot, uten `/v1`);
- `GEMINI_API_KEY` → den utledede OmniRoute-legitimasjonen (alternativ/miljø/kontekst);
- en **midlertidig, isolert `GEMINI_CLI_HOME`** der `.gemini/settings.json`
  velger `gemini-api-key`-autentisering, slik at en lagret Google OAuth-økt (Code Assist)
  aldri overstyrer den OmniRoute-styrte oppstarten — fjernes etter avslutning;
- **miljøhygiene**: underprosessens miljø tømmes for `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` og `GOOGLE_GENAI_USE_GCA` (som ville omdirigert
  autentiseringen til Vertex/Code Assist), og `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  angis som en ekstra sikkerhetsmekanisme — de andre `run`-målene får samme
  behandling for sine egne motstridende variabler;
- injisering av `--model <id>` fra `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Geminis vern for godkjenning av arbeidsområdet gjelder fortsatt i hodeløs modus — oppgi
`--skip-trust` (eller godkjenn katalogen interaktivt) selv; oppstartsprogrammet
omgår det bevisst ikke. Dette oppstartsprogrammet er atskilt fra **ACP-registreringen**
(`src/lib/acp/registry.ts`, `gemini --acp`), som fortsatt er
agentprotokollintegrasjonen for `/dashboard/acp-agents`.

---

## Oppdater en installert Antigravity CLI

På maskinen der du kjører Antigravity CLI, bruk:

```bash
omniroute runtime update-agy
agy --version
```

Kommandoen finner `agy` på terminalens PATH (`agy.exe` on Windows) og kjører Google[opprinnelige oppdateringsprogram](https://antigravity.google/docs/cli/reference#command-line-subcommands). Oppdateringsprogrammet velger den nyeste utgivelsen og rapporterer resultatet i terminalen din. Den trenger nettverkstilgang til Google og skrivetillatelse for installasjonen. Sett `HTTPS_PROXY` i terminalen din før du kjører kommandoen hvis nettverket ditt krever en proxy. Start alle kjørende Antigravity økter på nytt etter at en oppdatering er fullført.

---

## DeepSeek sele (`dsh`) for hånd

`omniroute launch deepseek` konfigurerer DeepSeek Harness for én økt uten å berøre filene dine (se [LAUNCH.md](./LAUNCH.md) ). For å bruke et vedvarende oppsett i stedet, pek selen mot OmniRoute selv. Det er ingen `setup-*` kommando og ikke noe dashbordkort for den.

DeepSeek Harness snakker med DeepSeek Messages API ( Anthropic Messages-formatet) og legger ut til `<base>/v1/messages`. OmniRoute betjener den ruten.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Bruk OmniRoute roten uten `/v1`, som ovenfor. Selen legger til `/v1/messages`. Den gjenbruker et eksakt endelig `/v1` segment, så `http://127.0.0.1:20128/v1` gir samme URL. Ethvert annet baneprefiks forblir foran `/v1/messages`: `http://host/api` poster til `/api/v1/messages`. Verdien må være en HTTP(S) URL uten legitimasjon, spørring eller fragment.
- **Hvor det leses.** Selen leser den variabelen fra miljøet som starter `dsh` eller fra `$DSH_HOME/.env`. En `.env` i en prosjektkatalog ignoreres med vilje.
- **Nøkkel.** `DEEPSEEK_API_KEY` sendes som `x-api-key` sammen med `anthropic-version`. OmniRoute godtar det paret som API -nøkkelen, så legg inn en OmniRoute -nøkkel der.
- **Modellliste.** Selen ber om `/models` kun på den offisielle DeepSeek opprinnelsen. Gjennom OmniRoute viser den ikke modeller, så erklær de du vil ha i `llm-deepseek` oppføringen til `$DSH_HOME/profiles/<profile>/cordis.patch.yml` og gjenta feltene du beholder:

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

  Å erstatte `models` erstatter hele listen. Modell-ID-en går til OmniRoute uendret.

- **Økt-ID.** Selen sender sin økt-ID i `x-deepseek-harness-session-id`. OmniRoute leser ikke den overskriften, så kontofesting etter økt faller tilbake til den første meldingen i samtalen.

---

## Ekte røyksveip (opt-in)

Deterministisk lanseringsplanregresjon kjører i CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). For å validere REAL binærene mot en REAL OmniRoute server, finnes det en opt-in-sele ved `tests/integration/upstream-cli-smoke.int.test.ts`. Den kjører aldri automatisk (hver deltest hopper over med mindre `RUN_CLI_SMOKE=1`), sender legitimasjonen av env-var NAME (aldri etter verdi), redakterer nøkkelformede strenger fra alle registrerte utdata, hopper over mål hvis binær ikke er installert, og klassifiserer feil som auth/upstream/config i stedet for en bare boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Valgfritt: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` begrenser sveipet; `OMNIROUTE_SMOKE_TIMEOUT_MS` overstyrer tidsavbruddet på 120 sekunder per mål.

---

## Koble fra, koble til på nytt eller avinstaller

`omniroute config disconnect <tool>` tar OmniRoute ut av Claude Code (`claude`) eller Codex (`codex`). Når en sikkerhetskopi fra før OmniRoute eksisterer, setter den tilbake verdiene disse innstillingene hadde der. Codex `OPENAI_API_KEY` i `~/.codex/auth.json` er unntaket: det er bare fjernet, aldri gjenopprettet, så legg tilbake din egen nøkkel selv hvis du hadde en. `omniroute config reconnect <tool>` kopierer OmniRoute innstillingene tilbake fra den nyeste sikkerhetskopien som ble tatt mens verktøyet var tilkoblet. Begge jobber med OmniRoute stoppet: de redigerer verktøyets egne filer og gjenbruker sikkerhetskopiene i `<DATA_DIR>/backups/<tool>/`. Se [Når OmniRoute selv er utilgjengelig](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude koden teller som koblet til OmniRoute når dens `env.ANTHROPIC_BASE_URL` er en localhost-adresse på OmniRoute sin port, eller en URL OmniRoute skrev der selv: dashbordet Apply og `omniroute config set claude` registrerer hver URL de skriver i `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Enhver annen URL er din egen leverandør, som `disconnect` gjenoppretter og `reconnect` erstatter. Dashboardkortet bruker samme test. En fjernkontroll eller tunnel URL du skrev inn i `settings.json` for hånd, teller når du bruker den fra OmniRoute.

`omniroute uninstall` fjerner den globale npm-pakken og beholder datakatalogen. `omniroute uninstall --full` sletter også datakatalogen etter å ha kopiert klientkonfigurasjonssikkerhetskopiene ut av den. Se [avinstalleringsveiledningen](./UNINSTALL.md).

## Se også

- [Claude -kodekonfigurasjon](./CLAUDE-CODE-CONFIGURATION.md) — den dypere Claude -kodeguiden
- [Codex CLI konfigurasjon](./CODEX-CLI-CONFIGURATION.md) — engangs- `[model_providers.omniroute]` -baseoppsettet
- [Remote Mode](./REMOTE-MODE.md) — -kontekster, scoped access tokens, driver en ekstern server
- [CLI Tools referanse](../reference/CLI-TOOLS.md) — den fullstendige katalogen over støttede verktøy + dashbordsider
- [Installasjonsveiledning](./SETUP_GUIDE.md) — installasjonsmetoder og førstegangs onboarding
- [Økttilhørighet](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` beholder én konto per økt for en hvilken som helst leverandør, inkludert Qoder; standard `0` lar den være av
- [Avinstaller Guide](./UNINSTALL.md) — tilbakestill klientkonfigurasjon og fjern OmniRoute
