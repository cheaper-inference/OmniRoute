# CLI Integrations (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Zie [CLI launch contracts](./CLI-LAUNCH-CONTRACTS.md) voor het gedeelde uitvoerbare manifest, de beperkte onderliggende omgevingen en de permanente Gemini installatie.

OmniRoute levert een familie van `setup-*`-commando's die een codering CLI configureren (Codex, Claude Code, OpenCode, Cline, ...) om OmniRoute te gebruiken als zijn backend — zodat de tool ermee praat** een** endpoint- en OmniRoute routes naar de juiste provider met automatische terugval. Installatieopdrachten gebruiken uw actieve lokale of externe OmniRoute context en configureren de tool** jouw** machine. Op catalogus gebaseerde recepten halen modellen op van de server; Recepten met één model accepteren `--model` of vragen om een model ID. Er wordt naar de API sleutel verwezen door een omgevingsvariabele, waar de tool deze ook ondersteunt. Hieronder worden opdrachten vermeld die een tool-local omgevingsbestand behouden.

De catalogus en de automatiseringsopdrachten omvatten verschillende sets tools:

| Oppervlak                      | Graaf | Wat het betekent                                                                    |
| ------------------------------ | ----- | ----------------------------------------------------------------------------------- |
| Gereedschapscatalogus          | 39    | Gedocumenteerde codeertools en agents, inclusief handmatige en IDE-integraties      |
| `omniroute run <target>`       | 8     | Start adapters die het eindpunt, de inloggegevens en het model van het doel leveren |
| `omniroute configure <target>` | 12    | Interactieve configuratierecepten ondersteund door `setup-*`-opdrachten             |
| `setup-*`-opdrachten           | 16    | Geregistreerde setup-opdrachten, inclusief setup van guided/manual-editor           |

De tellingen weerspiegelen het [toolmanifest](../../config/cli-tools-manifest.json) en [het opdrachtregister](../../bin/cli/commands/registry.mjs) op 17-11-2026. Een catalogusvermelding impliceert geen startadapter. Zie de [CLI gereedschapscatalogus](../reference/CLI-TOOLS.md) voor de volledige inventaris.

Er is ook een generieke launcher — `omniroute run <target>` — die `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` of `omp` voortbrengt met de juiste omgeving geïnjecteerd, zonder enige configuratie te schrijven. Doelen en hun aliassen komen uit het canonieke manifest `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), en `omniroute completion` biedt dezelfde van het manifest afgeleide doelwoorden. `omniroute launch <tool>` start een ondersteund codeerhulpmiddel met een sessietoken per lancering en een modellijst opgebouwd uit de providers waarmee u verbonden bent, en start automatisch een lokale gateway wanneer er geen draait (zie [LAUNCH.md](./LAUNCH.md) ). De oudere per-tool-launchers — `omniroute launch` zonder toolnaam (Claude Code) en `omniroute launch-codex` (Codex) — blijven beschikbaar.

Onboarding van providers is beschikbaar vanuit dezelfde local/remote context. De onderstaande API-first-opdrachten houden de beheerauthenticatie gescheiden van de providerreferenties en drukken nooit een credential af in gestructureerde uitvoer:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Voor scripts geeft u de voorkeur aan `--credential-stdin` of `--credential-env`; `--credential` wordt bewaard voor gecontroleerd lokaal gebruik. `providers remove` vereist `--yes` op een niet-interactieve terminal, en alle vijf opdrachten respecteren de actieve context of de globale `--base-url`/`--api-key`-opties.

Providerselectors wijzen dubbelzinnige ID voorvoegsels, namen of providernamen af; gebruik een volledige verbinding ID wanneer meerdere verbindingen overeenkomen. Door opdrachten te maken en te bewerken wordt de opgeslagen verbinding teruggelezen, en door het verwijderen wordt geverifieerd dat deze niet langer leesbaar is. Bij een import wordt een bestaand provider/name paar overgeslagen. Geïmporteerde vermeldingen kunnen het beheereindpunt, de context of de beheerreferenties die aan de CLI zijn geleverd, niet overschrijven.

Voor de eenmalige, handgeschreven basisconfiguratie van de twee rijkste integraties, bekijk de deep dives per tool:

- [Claude Code-configuratie](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI-configuratie](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — bestuurt een externe OmniRoute (VPS / Tailnet) vanaf uw laptop
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — de OmniCopilot extensie; het kan deze `setup-*`-opdrachten ook voor u uitvoeren vanuit de editor

---

## Hoofdtafel

Elke opdracht eert de** actieve context** (ingesteld met `omniroute connect`, zie [Remote Mode](./REMOTE-MODE.md) ) of expliciete `--remote <url> --api-key <key>` vlaggen. "Lokaal vs. op afstand" hieronder betekent: zonder vlaggen is het gericht op `http://localhost:20128`; met `--remote` (of een actieve externe context) configureert het die server als de backend en schrijft de configuratie lokaal. Op catalogus gebaseerde recepten halen ook modellen van die server op.

| Commando                   | Hulpmiddel                     | Wat het schrijft                                                                                                                                                                  | Sleutel vlaggen                                                                                                                            | Lokaal versus op afstand |
| -------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — één profiel per compatibel tekstmodel (`codex --profile <name>`)                                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Beide                    |
| `omniroute setup-claude`   | Claude Code                    | `~/.claude/profiles/<name>/settings.json` — één profiel per gekoppeld model (`CLAUDE_CONFIG_DIR`)                                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Beide                    |
| `omniroute setup-opencode` | OpenCode (openai-compatibel)   | `~/.config/opencode/opencode.json` — `omniroute` provider bij elk catalogusmodel (`opencode -m omniroute/<model>`)                                                                | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Beide                    |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI modus) + drukt VS-code-extensie-instellingen af                                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Beide                    |
| `omniroute setup-kilo`     | Kilo-code                      | `~/.local/share/kilo/auth.json` (CLI) + voegt `kilocode.*` samen met VS Code `settings.json` indien aanwezig                                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Beide                    |
| `omniroute setup-continue` | Ga verder / `cn` CLI           | `~/.continue/config.yaml` — `provider: openai` modellen, sleutel via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                           | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Beide                    |
| `omniroute setup-cursor`   | Cursor                         | Niets — drukt de in-app-stappen af (Cursor configuratie is ondoorzichtig SQLite)                                                                                                  | `--remote` `--api-key` `--only` `--port`                                                                                                   | Beide                    |
| `omniroute setup-roo`      | Roo-code                       | `~/.omniroute/roo-settings.json` (importdocument) + stelt `roo-cline.autoImportSettingsPath` in als er een VS code `settings.json` bestaat                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Beide                    |
| `omniroute setup-crush`    | Crush                          | `~/.config/crush/crush.json` — `openai-compat` provider, sleutel via `$OMNIROUTE_API_KEY`                                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Beide                    |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provider (≤ 25 modellen met gereedschap), sleutel via `$OMNIROUTE_API_KEY`                                          | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Beide                    |
| `omniroute setup-goose`    | Gans                           | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + drukt env-recept af                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Beide                    |
| `omniroute setup-aider`    | Hulp                           | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + drukt env-recept af                                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Beide                    |
| `omniroute setup-qwen`     | Qwen-code                      | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Beide                    |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth selectie en model; `~/.gemini/.env` — sleutel, serverroot en Gemini-omgeving                                                                     | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Beide                    |
| `omniroute setup-5dive`    | 5dive (agentvloot)             | Niets onder `$HOME` — schrijft een 5-duik** auth profiel** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; alleen root, draait op de vloothost               | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Beide                    |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); pad is `$WHYCODES_HOME/config.toml` of `~/.whycodes/config.toml`                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Beide                    |
| `omniroute setup-omp`      | Oh Mijn Pi (`omp`)             | `~/.omp/agent/models.yml` (`providers.omniroute`, sleutel via env-var NAME) + optioneel `modelRoles` samenvoegen in `~/.omp/agent/config.yml`                                     | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Beide                    |
| `omniroute run <target>`   | Runtime-lancering (algemeen)   | Niets — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` met de juiste env en args; Qwen en Gemini maken gebruik van een tijdelijk geïsoleerde woning | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Beide                    |
| `omniroute launch`         | Claude Code                    | Niets — spawnt `claude` met `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` geïnjecteerd                                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Beide                    |
| `omniroute launch <tool>`  | Elk startbaar hulpmiddel       | Niets in uw eigen configuratie: configuratie per lancering in een privé tijdelijke map, een sessietoken                                                                           | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Beide                    |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Niets — spawnt `codex` met de `omniroute` provider geïnjecteerd via `-c`-vlaggen                                                                                                  | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Beide                    |

Opmerkingen over vlaggen (geverifieerd in de opdrachtbron):

- `--remote <url>` — gebruikt een OmniRoute op afstand (overschrijft `--port` en de actieve context). `--api-key <key>` levert de referentie voor die server (standaard is de `OMNIROUTE_API_KEY` env var, of het token van de actieve context).
- `--only <patterns>` — door komma's gescheiden subtekenreeksen; bewaar alleen het model IDs dat overeenkomt (bijvoorbeeld `--only glm,kimi`). Beschikbaar op `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — drukt precies af wat er zou worden geschreven zonder het bestandssysteem aan te raken. Beschikbaar op elke `setup-*` opdracht** behalve** `setup-cursor` (die nooit een bestand schrijft).
- `--model <id>` — vereist (of interactief gekozen) voor de tools die geen automatische detectie van modellen hebben: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Deze tools accepteren ook `--yes` voor niet-interactieve uitvoeringen (waarvoor dan `--model` vereist is). `setup-opencode` heeft `--model` nodig om het standaardmodel op het hoogste niveau in te stellen. `setup-omp` heeft auto-discovery van modellen, dus er is geen vlag vereist: `--model` pint de `default`-rol en `--role <name>=<id[:thinking]>` (herhaalbaar of `--roles-all`) voegt pinnen per rol samen in `modelRoles`; `@alias`-waarden worden vermeld in de geschreven YAML.
- `--model <id>` op `omniroute run` volgt de per-doel bedrading van het manifest (`bin/cli/cli-manifest.mjs`):** hulp** ontvangt `--model openai/<id>`, en** opencode** En** omp** `--model omniroute/<id>` ontvangen (het voorvoegsel wordt alleen toegevoegd als de id dit nog niet bevat);** qwen** En** tweeling** ontvang de id woordelijk;** claude** krijgt het via `ANTHROPIC_MODEL`,** gans** via `GOOSE_MODEL`,** waaromcodes** via `-P omniroute -m <id>`, en** codex** via `-c model_providers.omniroute.*` args.**Qwen is het enige hardloopdoel dat `--model` vereist** — `omniroute run qwen` zonder dat `2` wordt afgesloten met een expliciete fout.
- `--port <port>` — lokale OmniRoute poort (standaard `20128`, genegeerd wanneer `--remote` is ingesteld). Aanwezig op alle `setup-*` en beide draagraketten.
- `omniroute run` exitcodes: de eigen exitcode van het kind CLI wordt woordelijk doorgegeven; `2` = ongeldige argumenten (niet-ondersteund doel, ontbrekende vereiste `--model`, containerwacht); `127` = het binaire doelbestand bevindt zich niet in `PATH`; `130`/`143`/`129` wanneer de lancering wordt beëindigd door `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = andere runtime-startfout.
- De twee draagraketten (`launch`, `launch-codex`) accepteren `--profile <name>` om een profiel te selecteren dat is geschreven door `setup-claude` / `setup-codex`, plus pass-through args voor het onderliggende `claude` / `codex` binaire bestand.

De interactieve kiezer wordt ook gedeeld door de installatierecepten:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` delegeert momenteel de geteste recepten voor `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` en `omp`. IDE-only, MITM en guide-only catalogusitems blijven expliciete `setup-*` /manual stromen en worden niet gepresenteerd als startbare doelen.

> `setup-opencode` is de** lichtgewicht openai-compatibel** OpenCode integratie. Er is ook een rijkere plug-in-integratie — `omniroute setup opencode` — die `@omniroute/opencode-plugin` installeert. Het zijn verschillende commando's; de tabel hierboven documenteert `setup-opencode`.
>
> De plug-in wordt geleverd in twee pakketten, één per OpenCode major, omdat de twee laders verschillende toegangspunten verwachten: `@omniroute/opencode-plugin` voor OpenCode v1 en `@omniroute/opencode-plugin-v2` voor OpenCode v2. Het v2-pakket is nieuw (`0.1.0`) en volgt een hostcontract dat nog steeds in beweging is, dus het leest de vorm OpenCode seeds in het catalogusontwerp in plaats van er een aan te nemen. Installeer het door een `plugins` item toe te voegen aan `opencode.json`; `omniroute setup opencode` installeert nog steeds het v1-pakket. Opties en de opzoekvolgorde van de referenties bevinden zich in het pakket README.

---

## OpenCode 2.x: instellingen voor modelcompatibiliteit

OpenCode 2.x (aangevinkt in 2.4.5) leest een optioneel `compatibility` blok op elk model. Het vertelt OpenCode over de eigenaardigheden van de API achter dat model. `setup-opencode` schrijft geen. Het blok bestaat alleen in de 2.x `providers` kaart. De `provider`-invoer die `setup-opencode` schrijft heeft geen `compatibility` veld op zijn modellen, dus voeg een tweede provider toe onder een nieuwe id, zoals `omniroute-compat`.

| Instelling                            | Stel het in voor                                                                   | Wat OmniRoute ermee doet                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reasoningField: "reasoning_content"` | Denkmodellen waarvan de redenering moet worden teruggestuurd, zoals DeepSeek, Kimi | OpenCode verzendt het redeneerveld bij elk eerder assistent-bericht. Dit schakelt ook `requireReasoning` in, wat OpenCode al aanzet voor DeepSeek-model-ID's. OmniRoute houdt `reasoning_content` bij eerdere tool-call-beurten voor providers die het nodig hebben.                                                                                                                                                           |
| `supportsPromptCacheKey: true`        | Modellen waarvan de upstream `prompt_cache_key` accepteert                         | OpenCode stuurt dan een stabiele `prompt_cache_key`. OmniRoute bewaart een sleutel die de client heeft verzonden in plaats van zijn eigen sleutel te maken, gebruikt deze als de affiniteitssleutel wanneer een combo doelen bestelt voor cachehits, en bewaart deze in de OpenAI-formaat body. Het laat de sleutel voor NVIDIA NIM vallen. Laat het uitgeschakeld wanneer de stroomopwaarts onbekende lichaamsvelden afwijst. |

`cacheFormat` heeft geen effect op Claude modellen die door OmniRoute in de standaardmodus worden bediend. OmniRoute plaatst zijn eigen cache-breekpunten op Claude-verzoeken en laat de `cache_control` markeringen vallen die OpenCode toevoegt, omdat het op Claude-formaat doelen alleen clientmarkeringen bewaart voor Claude Code (en voor expliciete markeringen op DigitalOcean doelen). Doelen die markeringen in OpenAI-indeling accepteren, zoals Bedrock- en OpenRouter `anthropic/*`-modellen, behouden de markeringen van elke client.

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

Gebruik de model-ID's van `/v1/models`. Selecteer er een met `opencode -m omniroute-compat/<model id>`. Zie [Redenering Replay Cache](../routing/REASONING_REPLAY.md) voor hoe OmniRoute de redenering herstelt die een client laat vallen.

---

## OpenCode 2.x: Gemini modellen en de `google` provider

OmniRoute zorgt ervoor dat Gemini API genereert onder `/v1beta/models/<model>:generateContent` en `:streamGenerateContent`. Het heeft geen `/v1beta/interactions` route: een verzoek daar antwoordt `404` met de code `unknown_route`.

In OpenCode 2.x kan de `google` provider een van deze twee APIs gebruiken. OpenCode kiest er één uit zijn modelcatalogus, en een `baseURL` die u instelt, verandert die keuze niet. Voor een model dat de catalogus markeert voor de interacties API, roept een `google` provider met `settings.baseURL` ingesteld op OmniRoute de ontbrekende route aan en mislukt met `404`.

Om een dergelijk model te gebruiken, moet u de `baseURL` van de `google` provider niet instellen. Voeg in plaats daarvan een OpenAI-compatibele provider toe, in dezelfde vorm als `omniroute-compat` in de sectie hierboven: package `@opencode/ai/providers/openai-compatible` en `baseURL` `http://localhost:20128/v1`. Gebruik een model-ID van `/v1/models` en selecteer deze met `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` schrijft al een OpenAI-compatibele provider, dus het heeft dit probleem niet.

---

## Lokaal gebruik

Terwijl OmniRoute op `localhost:20128` draait, voert u gewoon de setup-opdracht voor uw tool uit. De catalogus wordt opgehaald van de lokale server.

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

Start zonder enige configuratie te schrijven (alleen env-injectie):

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

## Gebruik op afstand

Wijs een setup-opdracht naar een externe OmniRoute met `--remote` + `--api-key`. De catalogus wordt opgehaald van de afstandsbediening; de configuratie wordt op uw lokale computer geschreven.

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

In plaats van elke keer `--remote`/`--api-key` door te geven, logt u één keer in en laat u de** actieve context** automatisch leveren:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Zie [Externe modus](./REMOTE-MODE.md) voor contexten, bereiken en tokenbeheer.

---

## 5 duikagentvloten

[5dive](https://5dive.ai) beschikt over een vloot van langlopende codeeragenten, elk een systeemeenheid onder zijn eigen Unix-gebruiker. Het is zelf geen codering van CLI, dus er is niets voor `omniroute run` om — te lanceren. `5dive` is een** alleen configureren** doel.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Beide formulieren schrijven één 5-duik** auth profiel** , en elke `claude` -zetel die aan dat profiel is gebonden, praat vervolgens met OmniRoute. Drie dingen zijn specifiek voor dit doel:

- **Het draait op de vloothost, als root.** De werkwoorden van 5dive werken op lokale systeemeenheden en een staatsmap die eigendom is van de root; er is geen externe modus. Het recept wordt opnieuw uitgevoerd via `sudo` als het nog niet root is (`--no-sudo` schakelt dat uit en drukt in plaats daarvan het commando af).
- **Het eindpunt moet `https://` zijn, tenzij het een loopback is.** De API sleutel van de agent gebruikt die URL bij elk verzoek, en 5dive weigert een eindpunt in platte tekst buiten de doos. Een privé LAN -adres is geen uitzondering.
- **De eigen modelpin van elke stoel overtreft het profiel.** Het profiel draagt `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, maar een stoel die nog steeds aan een voorraadmodel-ID is vastgemaakt, mislukt de eerste beurt met _"Er is een probleem met het geselecteerde model"_. Geef `--agent <name>` door (herhaalbaar) om ook de stoelen vast te pinnen; het recept drukt de opdracht af als u dat niet doet.

De API sleutel wordt overhandigd aan 5dive on** stdin** (`--api-key=-`), dus het verschijnt nooit in `ps` uitvoer.

Het profiel wijzen op een OmniRoute** combi** in plaats van een enkel model is dat wat de failover van de fleetprovider oplevert: toen het primaire eindpunt halverwege de draai in de run die op [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578) werd geregistreerd, hard naar beneden ging, voltooide de agent de resterende stappen van de fallback en kwam de storing nooit aan het licht.

---

## Qoder CLI als maatwerkaanbieder (handmatig)

Qoder CLI (`qodercli`) kan zijn verzoeken sturen naar een OpenAI-compatibel eindpunt dat u declareert als een aangepaste provider. Er is geen `setup-*` -opdracht en geen dashboardkaart voor, dus je bewerkt het instellingenbestand zelf. Deze sectie gaat over Qoder CLI als client van OmniRoute. De Qoder provider die OmniRoute belt, wordt beschreven in de [Providers Guide](../getting-started/PROVIDERS-GUIDE.md).

Voeg de provider toe aan `~/.qoder/settings.json` en bewaar de sleutels die er al zijn:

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

Exporteer vervolgens de sleutel en kies het model met `-m <provider id>/<model id>`. Voeg `-p` toe voor een eenmalige run:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Basis URL.** Gebruik het OpenAI formulier met `/v1`, zoals hierboven. Qoder voegt `/chat/completions` toe aan het pad van `baseUrl`. De waarde moet een HTTP(S) URL zijn zonder inloggegevens, query of fragment.
- **Sleutel.** `apiKey` is vereist en de client raadt een omgevingsreferentie zoals `$OMNIROUTE_API_KEY` aan, zodat de sleutel buiten het bestand blijft. Verzend het als een dragertoken (`authType: "bearer"`, de standaard).
- **Provider-ID en modelsleutel.** De id (`omniroute` hierboven) begint met een letter of cijfer en bevat alleen letters, cijfers, punten, onderstrepingstekens en streepjes. `qoder` en `qwen-subscription` zijn gereserveerd. Qoder splitst de `-m` waarde op de eerste `/`: het linkerdeel kiest de provider en het rechterdeel is de model-ID, dus `-m omniroute/glm/glm-5.2` selecteert het model `glm/glm-5.2`.
- **Contextvenster.** Een model zonder `models` -invoer krijgt de conservatieve standaardwaarden van de klant. Maak een lijst van elk model dat u gebruikt en stel `contextWindow` in op `context_length` uit `GET /v1/models`.
- **Accountvereiste.** Qoder laat een aangepast providermodel alleen draaien voor een ingelogd account met de `allow_byok` functieschakelaar op niveau 2 of hoger. Andere accounts en serviceaccounts worden geweigerd voordat een verzoek OmniRoute bereikt. Aangepaste providers zijn ook uitgeschakeld in `--bare` -runs. Dit wordt uit de clientbron gelezen en is niet getest met een live account.

---

## Basis URL conventies (welke tools willen `/v1`)

OmniRoute stelt het OpenAI oppervlak bloot aan `/v1`, het Anthropic -oppervlak aan de root en een eigen Gemini oppervlak aan `/v1beta`. Elke integratie is aangesloten op de vorm die de tool verwacht (geverifieerd in de opdrachtbron):

| Integratie                                                                 | Basis URL geschreven | `/v1`?                                      |
| -------------------------------------------------------------------------- | -------------------- | ------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | wortel               | Geen — Cline voegt `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | wortel               | Geen — Goose voegt het pad toe              |
| `setup-aider` (`OPENAI_API_BASE`)                                          | wortel               | Geen — LiteLLM voegt `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | met `/v1`            | Ja                                          |
| Crush, handgemaakte `anthropic` aanbieder (`base_url`)                     | wortel               | Geen — Crush voegt `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | met `/v1`            | Ja                                          |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | wortel               | Geen — Claude Code voegt `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | met `/v1`            | Ja                                          |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | met `/v1`            | Ja                                          |
| `setup-omp` (`providers.omniroute.baseUrl` in `~/.omp/agent/models.yml`)   | met `/v1`            | Ja                                          |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | wortel               | Geen — de SDK voegt `/v1beta/models/…`      |
| `setup-5dive` (`ANTHROPIC_BASE_URL` in het auth-profiel)                   | wortel               | Geen — Claude Code voegt `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | met `/v1`            | Ja — WhyCodes plaatst `/chat/completions`   |

Crush-opmerking: een Crush-provider van het type `anthropic` (of `messages`) verwijdert `/v1` niet van zijn `base_url`, dus een basis URL die eindigt op `/v1` maakt Crush post `/v1/v1/messages`. OmniRoute dient ook dat dubbele pad (het is herschreven naar `/v1/messages`), maar de root URL is de zuivere vorm. De `openai-compat` provider die `setup-crush` schrijft is van een ander type en behoudt `/v1`.

---

## Anthropic Berichtenformaat voor aangepaste providers

Cline, jcode en OpenCode kunnen ook met OmniRoute praten in het Anthropic Messages-formaat. Geen enkel `setup-*` commando schrijft dit formulier, dus u stelt het met de hand in. Er zijn twee regels die ze allemaal bestrijken:

- **De basis URL moet eindigen op `/v1`.** Deze clients voegen `/messages` toe aan de basis URL en OmniRoute bedient alleen `/v1/messages`. Het heeft geen kale `/messages` route of herschrijving, dus `http://localhost:20128` zonder `/v1` werkt niet.
- **Verzend de OmniRoute sleutel als `x-api-key`** samen met de `anthropic-version` header. Alle drie de clients sturen beide. `Authorization: Bearer` wordt ook geaccepteerd.

| Cliënt           | Waar moet je het instellen?                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` van de `anthropic` provider (zie hieronder)               |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, API-sleutelmodus (een OAuth login negeert dit) |
| OpenCode 2.4.5   | `options.baseURL` van een aanbieder die `@ai-sdk/anthropic` gebruikt (zie hieronder)           |

**Cline.** `cline auth` wijst `--baseurl` af voor de `anthropic` provider, dus schrijf de basis URL naar het `settings/providers.json` bestand in de Cline -gegevensdirectory. Houd eventuele andere providers al in het bestand:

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

Voor Cline blijft het OpenAI-compatibele pad geschreven door `setup-cline` de standaard. Gebruik het bovenstaande formulier alleen als u het berichtenformaat wilt.

**jcode.** In de API-sleutelmodus post jcode naar `$ANTHROPIC_BASE_URL/messages` met `x-api-key` en `anthropic-version`. Stel de sleutel in zoals jcode verwacht voor een Anthropic API sleutel (de `ANTHROPIC_API_KEY` variabele) en plaats de OmniRoute sleutel daar. Als `ANTHROPIC_AUTH_TOKEN` is ingesteld, gebruikt jcode in plaats daarvan die waarde en verzendt deze als `Authorization: Bearer`.

**OpenCode.** Voeg een tweede provider toe naast degene die `setup-opencode` schrijft. Bewaar de `{env:OMNIROUTE_API_KEY}` referentie zodat de sleutel buiten het bestand blijft:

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

OpenCode verwijdert een achterliggende `/` van de basis URL en voegt `/messages` toe. Het voegt geen `/v1` toe, dus schrijf het zelf. Selecteer het model met `opencode -m omniroute-anthropic/<model>`.

---

## Native deps up-to-date houden: `--include=optional`

Wanneer u updatet met `omniroute update` (na bevestiging, of met `--apply`), voert OmniRoute de installatie uit met `--include=optional` ingebakken:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Dit is** niet** een vlag die u doorgeeft aan `omniroute update` — deze wordt altijd toegepast door de updater. Het garandeert dat de `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, de LLMLingua SLM stack) de update overleeft, zelfs als je npm-configuratie `omit=optional` heeft ingesteld, wat anders stilletjes de native SQLite driver en de OS-sleutelringbinding zou laten vallen. Om een voorbeeld van de exacte opdracht te bekijken zonder deze toe te passen:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Andere `omniroute update`-vlaggen (geverifieerd in de broncode): `--check` (afsluiten 1 indien verouderd), `--apply` (installeren zonder te vragen), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (zie hieronder).

### Herstellen van een mislukte update: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (standaard uitgeschakeld) installeert exact de nieuwe versie en zet, als niet bewezen kan worden dat deze in orde is, de vorige versie en de bijbehorende gegevens terug. De knop voor het bijwerken van het dashboard doet hetzelfde als de functievlag `MANAGED_UPDATE_ROLLBACK_ENABLED` is ingeschakeld (zie [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Als de optie of de vlag uit is, gedragen `omniroute update` en het dashboard zich precies zoals voorheen.

**Ondersteund:** een globale npm install op Linux, uitgevoerd als de door CLI beheerde service (`omniroute serve --daemon`, het pid-bestand onder `DATA_DIR/server/`).** Niet ondersteund** (de update houdt de stroom van vandaag vast, met een bericht waarin wordt aangegeven waarom): Docker, Electron, Windows, installaties vanaf de broncode, de supervisor op de voorgrond (`omniroute serve` zonder `--daemon`) en services die worden uitgevoerd door systemd of pm2. Een ondersteunde host wordt geweigerd voordat er iets verandert wanneer er een andere beheerde update wordt uitgevoerd of wanneer de schijf de momentopname niet kan bevatten.

Wat het doet, in volgorde:

1. Pre-flight: controleert de bovenstaande versie, de geïnstalleerde versie, de serviceomgeving (datadirectory, poort, geen TLS) en de vrije schijfruimte.
2. Start een vrijstaande coördinator die draait vanaf een kopie buiten de pakketboom, omdat `npm install -g` die boom vervangt. Er is een exclusief slot voor nodig en de status ervan wordt vastgelegd in `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stopt de service en kopieert vervolgens `DATA_DIR` (zonder `managed-update/`) en het geïnstalleerde pakket naar die bewerkingsmap.
4. Voert `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps` uit, start de service opnieuw en wacht maximaal 3 minuten totdat deze gereed is.
5. Gereedheid betekent een proces dat niet tot de gestopte behoort, de doelversie op schijf en `/api/health/ping` antwoordt 200 (het controleert SQLite). De 200 van een oud proces telt nooit.
6. Als dat niet lukt, stopt het de kandidaat, verplaatst het de gegevens van de kandidaat en de mislukte pakketboom (`candidate-data/` en `<package>.failed-<id>`; ze worden bewaard voor diagnose, nooit verwijderd), herstelt de momentopname één keer, start de vorige versie en bewijst dat deze op dezelfde manier klaar is.

Het resultaat is er één van `updated`, `rolled-back` (exit 1, de vorige versie draait weer), `manual-recovery` (exit 1) of `unsupported`. Na `manual-recovery` wordt de momentopname bewaard en drukt de opdracht de stappen af; Kortom: voer `omniroute stop` uit, verplaats de huidige `DATA_DIR` inhoud opzij (verwijder ze niet), kopieer `DATA_DIR/managed-update/<operation id>/data-snapshot/` terug, installeer indien nodig de vorige versie opnieuw (`npm install -g omniroute@<previous>`) en vervolgens `omniroute serve --daemon`. Een kopie van het vorige pakket bevindt zich naast de gegevensmomentopname (`previous-package/`). Bij succes en bij een schone terugdraaiing worden de momentopnamekopieën verwijderd; het statusbestand, de logbestanden en de bewaarde foutartefacten blijven behouden.

Grenzen waar u rekening mee moet houden: de service is offline terwijl het pakket wordt gewisseld, en de kandidaat beantwoordt echt verkeer tijdens de gereedheidsperiode. Bij een dashboardsessie is er sprake van een korte storing; de pagina behoudt de laatst bekende fase en leest het eindresultaat op id (`GET /api/system/version?operationId=<id>`, management auth) zodra de server terug is.

---

## Google Gemini CLI via `omniroute run gemini`

Contract geverifieerd aan de hand van `@google/gemini-cli` 0.50.0: de CLI respecteert
`GOOGLE_GEMINI_BASE_URL` en verstuurt `POST /v1beta/models/<model>:generateContent`
(en `:streamGenerateContent?alt=sse`) ernaartoe — exact de native Gemini-interface
van OmniRoute (`/v1beta`). `omniroute run gemini` configureert dit automatisch:

- `GOOGLE_GEMINI_BASE_URL` → de actieve OmniRoute-basis-URL (hoofdpad, zonder `/v1`);
- `GEMINI_API_KEY` → de opgeloste OmniRoute-referentie (optie/omgeving/context);
- een **tijdelijke, geïsoleerde `GEMINI_CLI_HOME`** waarvan `.gemini/settings.json`
  `gemini-api-key`-authenticatie selecteert, zodat een opgeslagen Google OAuth-sessie (Code Assist)
  de op OmniRoute gerichte start nooit overschrijft — verwijderd na afsluiten;
- **omgevingshygiëne**: `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` en
  `GOOGLE_GENAI_USE_GCA` worden uit de onderliggende omgeving verwijderd (omdat deze de
  authenticatie zouden omleiden naar Vertex/Code Assist), en
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` wordt ingesteld als extra voorzorgsmaatregel —
  de andere `run`-doelen krijgen dezelfde behandeling voor hun eigen conflicterende variabelen;
- injectie van `--model <id>` vanuit `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

De controle voor werkruimtevertrouwen van Gemini blijft ook in headless-modus van toepassing — geef zelf
`--skip-trust` door (of vertrouw de map interactief); het startprogramma omzeilt deze controle
bewust niet. Dit startprogramma staat los van de **ACP-registratie**
(`src/lib/acp/registry.ts`, `gemini --acp`), die de
agentprotocolintegratie voor `/dashboard/acp-agents` blijft.

---

## Update een geïnstalleerde Antigravity CLI

Op de machine waarop u Antigravity CLI uitvoert, gebruikt u:

```bash
omniroute runtime update-agy
agy --version
```

Het commando vindt `agy` op PATH van uw terminal (`agy.exe` op Windows) en voert [de eigen updater](https://antigravity.google/docs/cli/reference#command-line-subcommands) van Google uit. De updater selecteert de nieuwste release en rapporteert het resultaat in uw terminal. Het heeft netwerktoegang tot Google en schrijfrechten nodig voor de installatie. Stel `HTTPS_PROXY` in uw terminal in voordat u de opdracht uitvoert als uw netwerk een proxy vereist. Start alle actieve Antigravity sessies opnieuw nadat een update is voltooid.

---

## DeepSeek Harnas (`dsh`) met de hand

`omniroute launch deepseek` configureert DeepSeek Harness voor één sessie zonder uw bestanden aan te raken (zie [LAUNCH.md](./LAUNCH.md) ). Om in plaats daarvan een persistente opstelling te gebruiken, richt u het harnas zelf op OmniRoute. Er is geen `setup-*` -opdracht en geen dashboardkaart voor.

DeepSeek Harness praat met de DeepSeek Messages API (het Anthropic Messages-formaat) en berichten naar `<base>/v1/messages`. OmniRoute bedient die route.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Basis URL.** Gebruik de OmniRoute root zonder `/v1`, zoals hierboven. Het harnas voegt `/v1/messages` toe. Het gebruikt een exact laatste `/v1` segment, dus `http://127.0.0.1:20128/v1` geeft dezelfde URL. Elk ander padvoorvoegsel blijft vóór `/v1/messages`: `http://host/api` post naar `/api/v1/messages`. De waarde moet een HTTP(S) URL zijn zonder inloggegevens, query of fragment.
- **Waar het gelezen wordt.** Het harnas leest die variabele uit de omgeving die begint met `dsh` of uit `$DSH_HOME/.env`. Een `.env` in een projectmap wordt met opzet genegeerd.
- **Sleutel.** `DEEPSEEK_API_KEY` wordt samen met `anthropic-version` verzonden als `x-api-key`. OmniRoute accepteert dat paar als de API -sleutel, dus plaats daar een OmniRoute -sleutel.
- **Modellijst.** Het harnas vraagt alleen om `/models` op de officiële DeepSeek oorsprong. Via OmniRoute worden er geen modellen weergegeven, dus declareer degene die je wilt in de `llm-deepseek` -invoer van `$DSH_HOME/profiles/<profile>/cordis.patch.yml` en herhaal de velden die je behoudt:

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

  Als u `models` vervangt, wordt de hele lijst vervangen. De model-ID gaat ongewijzigd naar OmniRoute.

- **Sessie-ID.** Het harnas verzendt zijn sessie-ID in `x-deepseek-harness-session-id`. OmniRoute leest die header niet, dus het vastzetten van accounts per sessie valt terug op het eerste bericht van het gesprek.

---

## Echte rookveger (opt-in)

Deterministische regressie van het lanceringsplan wordt uitgevoerd in CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Om de REAL binaire bestanden te valideren tegen een REAL OmniRoute server, bestaat er een opt-in-harnas op `tests/integration/upstream-cli-smoke.int.test.ts`. Het wordt nooit automatisch uitgevoerd (elke subtest wordt overgeslagen tenzij `RUN_CLI_SMOKE=1`), geeft de referentie door met env-var NAME (nooit met waarde), redigeert sleutelvormige tekenreeksen uit opgenomen uitvoer, slaat doelen over waarvan het binaire bestand niet is geïnstalleerd en classificeert fouten als auth / upstream / config in plaats van een kale boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Optioneel: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` beperkt de sweep; `OMNIROUTE_SMOKE_TIMEOUT_MS` overschrijft de time-out van 120 seconden per doel.

---

## De verbinding verbreken, opnieuw verbinden of de installatie ongedaan maken

`omniroute config disconnect <tool>` haalt OmniRoute uit Claude code (`claude`) of Codex (`codex`). Wanneer er een back-up van vóór OmniRoute bestaat, worden de waarden die de instellingen daar hadden teruggezet. De Codex `OPENAI_API_KEY` in `~/.codex/auth.json` is de uitzondering: deze wordt alleen verwijderd, nooit hersteld, dus plaats zelf je eigen sleutel terug als je die had. `omniroute config reconnect <tool>` kopieert de OmniRoute -instellingen terug van de nieuwste back-up die is gemaakt terwijl de tool was aangesloten. Beiden werken met OmniRoute gestopt: ze bewerken de eigen bestanden van de tool en hergebruiken de back-ups in `<DATA_DIR>/backups/<tool>/`. Zie [Wanneer OmniRoute zelf onbereikbaar is](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Code geldt als verbonden met OmniRoute wanneer de `env.ANTHROPIC_BASE_URL` een localhost-adres op de poort van OmniRoute is, of een URL OmniRoute daar zelf heeft geschreven: het dashboard Apply en `omniroute config set claude` registreren elke URL die ze in `<DATA_DIR>/cli-tools/claude-gateway-urls.json` schrijven. Elke andere URL is uw eigen provider, die `disconnect` herstelt en `reconnect` vervangt. De dashboardkaart gebruikt dezelfde test. Een URL op afstand of in een tunnel die u met de hand in `settings.json` hebt getypt, telt zodra u deze vanuit OmniRoute toepast.

`omniroute uninstall` verwijdert het globale npm-pakket en behoudt de gegevensmap. `omniroute uninstall --full` wist ook de gegevensmap, nadat de back-ups van de clientconfiguratie daaruit zijn gekopieerd. Zie de [Verwijdergids](./UNINSTALL.md).

## Zie ook

- [Claude Code-configuratie](./CLAUDE-CODE-CONFIGURATION.md) — de diepere Claude -codegids
- [Codex CLI configuratie](./CODEX-CLI-CONFIGURATION.md) — de eenmalige `[model_providers.omniroute]` basisinstallatie
- [Remote Mode](./REMOTE-MODE.md) — contexten, toegangstokens met bereik, het aansturen van een externe server
- [CLI Tools referentie](../reference/CLI-TOOLS.md) — de volledige catalogus met ondersteunde tools + dashboardpagina's
- [Installatiehandleiding](./SETUP_GUIDE.md) — installatiemethoden en onboarding voor de eerste keer
- [Sessieaffiniteit](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` houdt één account per sessie aan voor elke provider, inclusief Qoder; de standaard `0` laat het uit
- [Uninstall Guide](./UNINSTALL.md) — zet de clientconfiguratie terug en verwijdert OmniRoute
