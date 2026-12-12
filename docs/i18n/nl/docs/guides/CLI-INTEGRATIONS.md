# CLI Integrations (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Zie [CLI launch contracts](./CLI-LAUNCH-CONTRACTS.md) voor het gedeelde uitvoerbare manifest, de beperkte onderliggende omgevingen en de permanente Gemini installatie.

OmniRoute levert een familie van `setup-*` -commando's die een codering CLI configureren (Codex, Claude Code, OpenCode, Cline, ...) om OmniRoute te gebruiken als zijn backend — zodat de tool ermee praat** een** endpoint- en OmniRoute routes naar de juiste provider met automatische terugval. Installatieopdrachten gebruiken uw actieve lokale of externe OmniRoute context en configureren de tool** jouw** machine. Op catalogus gebaseerde recepten halen modellen op van de server; Recepten met één model accepteren `--model` of vragen om een model ID. Er wordt naar de API sleutel verwezen door een omgevingsvariabele, waar de tool deze ook ondersteunt. Hieronder worden opdrachten vermeld die een tool-local omgevingsbestand behouden.

De catalogus en de automatiseringsopdrachten omvatten verschillende sets tools:

| Oppervlak                      | Graaf | Wat het betekent                                                                    |
| ------------------------------ | ----- | ----------------------------------------------------------------------------------- |
| Gereedschapscatalogus          | 39    | Gedocumenteerde codeertools en agents, inclusief handmatige en IDE -integraties     |
| `omniroute run <target>`       | 8     | Start adapters die het eindpunt, de inloggegevens en het model van het doel leveren |
| `omniroute configure <target>` | 12    | Interactieve configuratierecepten ondersteund door `setup-*` -opdrachten            |
| `setup-*` -opdrachten          | 16    | Geregistreerde setup-opdrachten, inclusief setup van guided/manual -editor          |

De tellingen weerspiegelen het [toolmanifest](../../config/cli-tools-manifest.json) en [het opdrachtregister](../../bin/cli/commands/registry.mjs) op 17-11-2026. Een catalogusvermelding impliceert geen startadapter. Zie de [CLI gereedschapscatalogus](../reference/CLI-TOOLS.md) voor de volledige inventaris.

Er is ook een generieke launcher — `omniroute run <target>` — die `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` of `whycodes` voortbrengt met de juiste env geïnjecteerd, zonder enige configuratie te schrijven. Doelen en hun aliassen komen uit het canonieke manifest `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), en `omniroute completion` biedt dezelfde van het manifest afgeleide doelwoorden. `omniroute launch <tool>` start een ondersteund codeerhulpmiddel met een sessietoken per lancering en een modellijst opgebouwd uit de providers waarmee u verbonden bent, en start automatisch een lokale gateway wanneer er geen draait (zie [LAUNCH.md](./LAUNCH.md) ). De oudere per-tool-launchers — `omniroute launch` zonder toolnaam (Claude Code) en `omniroute launch-codex` (Codex) — blijven beschikbaar.

Onboarding van providers is beschikbaar vanuit dezelfde local/remote context. De onderstaande API-first-opdrachten houden de beheerauthenticatie gescheiden van de providerreferenties en drukken nooit een credential af in gestructureerde uitvoer:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Voor scripts geeft u de voorkeur aan `--credential-stdin` of `--credential-env`; `--credential` wordt bewaard voor gecontroleerd lokaal gebruik. `providers remove` vereist `--yes` op een niet-interactieve terminal, en alle vijf opdrachten respecteren de actieve context of de globale `--base-url`/`--api-key` -opties.

Providerselectors wijzen dubbelzinnige ID voorvoegsels, namen of providernamen af; gebruik een volledige verbinding ID wanneer meerdere verbindingen overeenkomen. Door opdrachten te maken en te bewerken wordt de opgeslagen verbinding teruggelezen, en door het verwijderen wordt geverifieerd dat deze niet langer leesbaar is. Bij een import wordt een bestaand provider/name paar overgeslagen. Geïmporteerde vermeldingen kunnen het beheereindpunt, de context of de beheerreferenties die aan de CLI zijn geleverd, niet overschrijven.

Voor de eenmalige, handgeschreven basisconfiguratie van de twee rijkste integraties, bekijk de deep dives per tool:

- [Claude -codeconfiguratie](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI -configuratie](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — bestuurt een externe OmniRoute (VPS / Tailnet) vanaf uw laptop
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — de OmniCopilot extensie; het kan deze `setup-*` -opdrachten ook voor u uitvoeren vanuit de editor

---

## Hoofdtafel

Elke opdracht eert de** actieve context** (ingesteld met `omniroute connect`, zie [Remote Mode](./REMOTE-MODE.md) ) of expliciete `--remote <url> --api-key <key>` vlaggen. "Lokaal vs. op afstand" betekent hieronder: zonder vlaggen is het gericht op `http://localhost:20128`; met `--remote` (of een actieve externe context) configureert het die server als de backend en schrijft de configuratie lokaal. Op catalogus gebaseerde recepten halen ook modellen van die server op.

| Commando                   | Hulpmiddel                     | Wat het schrijft                                                                                                                                                                  | Sleutel vlaggen                                                                                                                            | Lokaal versus op afstand |
| -------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — één profiel per compatibel tekstmodel (`codex --profile <name>`)                                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Beide                    |
| `omniroute setup-claude`   | Claude -code                   | `~/.claude/profiles/<name>/settings.json` — één profiel per gekoppeld model (`CLAUDE_CONFIG_DIR`)                                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Beide                    |
| `omniroute setup-opencode` | OpenCode (openai-compatibel)   | `~/.config/opencode/opencode.json` — `omniroute` provider bij elk catalogusmodel (`opencode -m omniroute/<model>`)                                                                | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Beide                    |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI modus) + drukt VS -code-extensie-instellingen af                                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Beide                    |
| `omniroute setup-kilo`     | Kilo-code                      | `~/.local/share/kilo/auth.json` (CLI) + voegt `kilocode.*` samen met VS Code `settings.json` indien aanwezig                                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Beide                    |
| `omniroute setup-continue` | Ga verder / `cn` CLI           | `~/.continue/config.yaml` — `provider: openai` modellen, sleutel via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                           | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Beide                    |
| `omniroute setup-cursor`   | Cursor                         | Niets — drukt de in-app-stappen af (Cursor configuratie is ondoorzichtig SQLite)                                                                                                  | `--remote` `--api-key` `--only` `--port`                                                                                                   | Beide                    |
| `omniroute setup-roo`      | Roo-code                       | `~/.omniroute/roo-settings.json` (importdocument) + stelt `roo-cline.autoImportSettingsPath` in als er een VS code `settings.json` bestaat                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Beide                    |
| `omniroute setup-crush`    | Verbrijzeling                  | `~/.config/crush/crush.json` — `openai-compat` provider, sleutel via `$OMNIROUTE_API_KEY`                                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Beide                    |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provider (≤ 25 modellen met gereedschap), sleutel via `$OMNIROUTE_API_KEY`                                          | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Beide                    |
| `omniroute setup-goose`    | Gans                           | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + drukt env-recept af                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Beide                    |
| `omniroute setup-aider`    | Hulp                           | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + drukt env-recept af                                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Beide                    |
| `omniroute setup-qwen`     | Qwen -code                     | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Beide                    |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth selectie en model; `~/.gemini/.env` — sleutel, serverroot en Gemini -omgeving                                                                    | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Beide                    |
| `omniroute setup-5dive`    | 5dive (agentvloot)             | Niets onder `$HOME` — schrijft een 5-duik** auth profiel** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; alleen root, draait op de vloothost               | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Beide                    |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); pad is `$WHYCODES_HOME/config.toml` of `~/.whycodes/config.toml`                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Beide                    |
| `omniroute run <target>`   | Runtime-lancering (algemeen)   | Niets — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` met de juiste env en args; Qwen en Gemini maken gebruik van een tijdelijk geïsoleerde woning | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Beide                    |
| `omniroute launch`         | Claude -code                   | Niets — spawnt `claude` met `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` geïnjecteerd                                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Beide                    |
| `omniroute launch <tool>`  | Elk startbaar hulpmiddel       | Niets in uw eigen configuratie: configuratie per lancering in een privé tijdelijke map, een sessietoken                                                                           | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Beide                    |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Niets — spawnt `codex` met de `omniroute` provider geïnjecteerd via `-c` -vlaggen                                                                                                 | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Beide                    |

Opmerkingen over vlaggen (geverifieerd in de opdrachtbron):

- `--remote <url>` — gebruikt een OmniRoute op afstand (overschrijft `--port` en de actieve context). `--api-key <key>` levert de referentie voor die server (standaard is de `OMNIROUTE_API_KEY` env var, of het token van de actieve context).
- `--only <patterns>` — door komma's gescheiden subtekenreeksen; bewaar alleen het model IDs dat overeenkomt (bijvoorbeeld `--only glm,kimi`). Beschikbaar op `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — drukt precies af wat er zou worden geschreven zonder het bestandssysteem aan te raken. Beschikbaar op elke `setup-*` opdracht** behalve** `setup-cursor` (die nooit een bestand schrijft).
- `--model <id>` — vereist (of interactief gekozen) voor de tools die geen automatische detectie van modellen hebben: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Deze tools accepteren ook `--yes` voor niet-interactieve uitvoeringen (waarvoor dan `--model` vereist is). `setup-opencode` heeft `--model` nodig om het standaardmodel op het hoogste niveau in te stellen.
- `--model <id>` op `omniroute run` volgt de per-doel bedrading van het manifest (`bin/cli/cli-manifest.mjs`):** hulp** ontvangt `--model openai/<id>` en** opencode** `--model omniroute/<id>` (het voorvoegsel wordt alleen toegevoegd als de id dit nog niet bevat);** qwen** En** tweeling** ontvang de id woordelijk;** claude** krijgt het via `ANTHROPIC_MODEL`,** gans** via `GOOSE_MODEL`,** waaromcodes** via `-P omniroute -m <id>`, en** codex** via `-c model_providers.omniroute.*` args.**Qwen is het enige hardloopdoel dat `--model` vereist** — `omniroute run qwen` zonder dat `2` wordt afgesloten met een expliciete fout.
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
```

`configure` delegeert momenteel de geteste recepten voor `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive` en `whycodes`. IDE-only, MITM en guide-only catalogusitems blijven expliciete `setup-*`/manual-stromen en worden niet gepresenteerd als startbare doelen.

> `setup-opencode` is de** lichtgewicht openai-compatibel** OpenCode integratie. Er is ook een rijkere plug-in-integratie — `omniroute setup opencode` — die `@omniroute/opencode-plugin` installeert. Het zijn verschillende commando's; de tabel hierboven documenteert `setup-opencode`.
>
> De plug-in wordt geleverd in twee pakketten, één per OpenCode major, omdat de twee laders verschillende toegangspunten verwachten: `@omniroute/opencode-plugin` voor OpenCode v1 en `@omniroute/opencode-plugin-v2` voor OpenCode v2. Het v2-pakket is nieuw (`0.1.0`) en volgt een hostcontract dat nog steeds in beweging is, dus het leest de vorm OpenCode seeds in het catalogusontwerp in plaats van er een aan te nemen. Installeer het door een `plugins` item toe te voegen aan `opencode.json`; `omniroute setup opencode` installeert nog steeds het v1-pakket. Opties en de opzoekvolgorde van de referenties bevinden zich in het pakket README.

---

## Lokaal gebruik

Als OmniRoute op `localhost:20128` draait, voer je gewoon de installatieopdracht voor je
tool uit. De catalogus wordt opgehaald van de lokale server.

```bash
# Codex: schrijf voor elk overeenkomend model een profiel naar ~/.codex/
omniroute setup-codex
codex --profile glm52            # gebruik een gegenereerd profiel

# Claude Code: schrijf profielen per model en start er vervolgens één
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: schrijf de OpenAI-compatibele provider met alle modellen uit de catalogus
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # benaderd via {env:OMNIROUTE_API_KEY}, nooit op schijf
opencode -m omniroute/glm/glm-5.2 "..."

# Tools zonder automatische detectie vereisen een expliciet model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Voorbeeld bekijken zonder iets te schrijven:
omniroute setup-continue --dry-run
```

Start zonder configuratie te schrijven (alleen injectie via omgevingsvariabelen):

```bash
omniroute launch                 # Claude Code → lokale OmniRoute
omniroute launch-codex           # Codex CLI → lokale OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Expliciet opdrachtpad: geef alles na -- ongewijzigd door
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Gebruik op afstand

Richt een installatieopdracht op een externe OmniRoute met `--remote` + `--api-key`. De
catalogus wordt opgehaald van de externe server; de configuratie wordt op je lokale machine geschreven.

```bash
# OpenCode met een externe VPS; behoud alleen glm/kimi-modellen
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # exporteer eerst OMNIROUTE_API_KEY

# Codex-profielen uit een externe catalogus
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Start een CLI rechtstreeks tegen de externe server
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

In plaats van telkens `--remote`/`--api-key` mee te geven, meld je je één keer aan en laat je de
**actieve context** deze automatisch leveren:

```bash
omniroute connect 192.168.0.15        # maakt een token met beperkt bereik aan en slaat de context op
omniroute setup-codex                 # ← gebruikt nu de externe catalogus
omniroute setup-opencode              # ← hetzelfde
omniroute launch                      # ← Claude Code tegen de externe server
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

## Basis URL conventies (welke tools willen `/v1`)

OmniRoute stelt het OpenAI oppervlak bloot aan `/v1`, het Anthropic -oppervlak aan de root en een eigen Gemini oppervlak aan `/v1beta`. Elke integratie is aangesloten op de vorm die de tool verwacht (geverifieerd in de opdrachtbron):

| Integratie                                                                 | Basis URL geschreven | `/v1`?                                     |
| -------------------------------------------------------------------------- | -------------------- | ------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | wortel               | Nee – Cline voegt `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | wortel               | Nee – Gans voegt het pad toe               |
| `setup-aider` (`OPENAI_API_BASE`)                                          | wortel               | Nee – LiteLLM voegt `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | met `/v1`            | Ja                                         |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | met `/v1`            | Ja                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | wortel               | Nee — Claude Code voegt `/v1/messages` toe |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | met `/v1`            | Ja                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | met `/v1`            | Ja                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | wortel               | Nee – de SDK voegt `/v1beta/models/…`      |
| `setup-5dive` (`ANTHROPIC_BASE_URL` in het auth-profiel)                   | wortel               | Nee — Claude Code voegt `/v1/messages` toe |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | met `/v1`            | Ja – WhyCodes plaatst `/chat/completions`  |

---

## Native deps up-to-date houden: `--include=optional`

Wanneer u updatet met `omniroute update` (na bevestiging, of met `--apply`), voert OmniRoute de installatie uit met `--include=optional` ingebakken:

```bash
npm install -g omniroute@latest --include=optional
```

Dit is** niet** een vlag die u doorgeeft aan `omniroute update` — deze wordt altijd toegepast door de updater. Het garandeert dat de `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, de LLMLingua SLM stack) de update overleeft, zelfs als je npm-configuratie `omit=optional` heeft ingesteld, wat anders stilletjes de native SQLite driver en de OS-sleutelringbinding zou laten vallen. Om een voorbeeld van de exacte opdracht te bekijken zonder deze toe te passen:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Andere `omniroute update` -vlaggen (geverifieerd in de broncode): `--check` (afsluiten 1 indien verouderd), `--apply` (installeren zonder te vragen), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (zie hieronder).

### Herstellen van een mislukte update: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (standaard uitgeschakeld) installeert exact de nieuwe versie en zet, als niet bewezen kan worden dat deze in orde is, de vorige versie en de bijbehorende gegevens terug. De knop voor het bijwerken van het dashboard doet hetzelfde als de functievlag `MANAGED_UPDATE_ROLLBACK_ENABLED` is ingeschakeld (zie [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Als de optie of de vlag uit is, gedragen `omniroute update` en het dashboard zich precies zoals voorheen.

**Ondersteund:** een globale npm-installatie op Linux, uitgevoerd als de door CLI beheerde service (`omniroute serve --daemon`, het pid-bestand onder `DATA_DIR/server/`).** Niet ondersteund** (de update houdt de stroom van vandaag vast, met een bericht waarin wordt aangegeven waarom): Docker, Electron, Windows, installaties vanaf de broncode, de supervisor op de voorgrond (`omniroute serve` zonder `--daemon`) en services die worden uitgevoerd door systemd of pm2. Een ondersteunde host wordt geweigerd voordat er iets verandert wanneer er een andere beheerde update wordt uitgevoerd of wanneer de schijf de momentopname niet kan bevatten.

Wat het doet, in volgorde:

1. Pre-flight: controleert de bovenstaande versie, de geïnstalleerde versie, de serviceomgeving (datadirectory, poort, geen TLS) en de vrije schijfruimte.
2. Start een vrijstaande coördinator die draait vanaf een kopie buiten de pakketboom, omdat `npm install -g` die boom vervangt. Het heeft een exclusief slot nodig en registreert de status ervan in `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stopt de service en kopieert vervolgens `DATA_DIR` (zonder `managed-update/`) en het geïnstalleerde pakket naar die bewerkingsmap.
4. Voert `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps` uit, start de service opnieuw en wacht maximaal 3 minuten totdat deze gereed is.
5. Gereedheid betekent een proces dat niet tot de gestopte behoort, de doelversie op schijf en `/api/health/ping` antwoordt 200 (het controleert SQLite). De 200 van een oud proces telt nooit.
6. Als dat niet lukt, stopt het de kandidaat, verplaatst het de gegevens van de kandidaat en de mislukte pakketboom (`candidate-data/` en `<package>.failed-<id>`; ze worden bewaard voor diagnose, nooit verwijderd), herstelt de momentopname één keer, start de vorige versie en bewijst dat deze op dezelfde manier gereed is.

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

## Echte smoke-sweep (opt-in)

Deterministische regressietests voor het opstartplan worden uitgevoerd in CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Om de ECHTE binaire bestanden te valideren tegen een ECHTE
OmniRoute-server, is er een opt-in testharnas beschikbaar op
`tests/integration/upstream-cli-smoke.int.test.ts`. Dit wordt nooit automatisch uitgevoerd
(elke subtest wordt overgeslagen tenzij `RUN_CLI_SMOKE=1`), geeft de referentie via de NAAM van een
omgevingsvariabele door (nooit via de waarde), redigeert sleutelachtige tekenreeksen uit alle
vastgelegde uitvoer, slaat doelen over waarvan het binaire bestand niet is geïnstalleerd en classificeert
fouten als auth / upstream / config in plaats van als een kale booleaanse waarde:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Optioneel: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` beperkt de sweep;
`OMNIROUTE_SMOKE_TIMEOUT_MS` overschrijft de time-out van 120 seconden per doel.

---

## Zie ook

- [Claude Code-configuratie](./CLAUDE-CODE-CONFIGURATION.md) — de uitgebreidere handleiding voor Claude Code
- [Codex CLI-configuratie](./CODEX-CLI-CONFIGURATION.md) — de eenmalige basisconfiguratie voor `[model_providers.omniroute]`
- [Externe modus](./REMOTE-MODE.md) — contexten, toegangstokens met een beperkt bereik en het aansturen van een externe server
- [CLI Tools-referentie](../reference/CLI-TOOLS.md) — de volledige catalogus van ondersteunde tools en dashboardpagina's
- [Installatiehandleiding](./SETUP_GUIDE.md) — installatiemethoden en onboarding bij de eerste uitvoering
