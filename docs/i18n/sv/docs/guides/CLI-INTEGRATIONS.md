# CLI Integrations (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

För det delade körbara manifestet, begränsade underordnade miljöer och beständiga Gemini inställningar, se [CLI lanseringskontrakt](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute skickar en familj av `setup-*`-kommandon som konfigurerar en kodande CLI (Codex, Claude Code, OpenCode, Cline, ...) för att använda OmniRoute som sin backend — så att verktyget pratar med** en** slutpunkts- och OmniRoute-rutter till rätt leverantör med automatisk reserv. Inställningskommandon använder ditt aktiva lokala eller fjärranslutna OmniRoute kontext och konfigurerar verktyget på** din** maskin. Katalogbaserade recept hämtar modeller från servern; recept med en modell accepterar `--model` eller frågar efter en modell ID. API nyckeln refereras av en miljövariabel varhelst verktyget stöder den. Kommandon som kvarstår i en verktygslokal miljöfil noteras nedan.

Katalogen och automationskommandona täcker olika uppsättningar verktyg:

| Yta                            | Räkna | Vad det betyder                                                                     |
| ------------------------------ | ----- | ----------------------------------------------------------------------------------- |
| Verktygskatalog                | 39    | Dokumenterade kodningsverktyg och agenter, inklusive manuella och IDE-integrationer |
| `omniroute run <target>`       | 8     | Starta adaptrar som tillhandahåller målets slutpunkt, referenser och modell         |
| `omniroute configure <target>` | 12    | Interaktiva konfigurationsrecept uppbackade av `setup-*`-kommandon                  |
| `setup-*` kommandon            | 16    | Registrerade inställningskommandon, inklusive guided/manual editor-inställning      |

Antalet återspeglar [verktygsmanifestet](../../config/cli-tools-manifest.json) och [kommandoregistret](../../bin/cli/commands/registry.mjs) 2026-11-17. En katalogpost innebär inte en startadapter. Se [CLI-verktygskatalogen](../reference/CLI-TOOLS.md) för hela inventeringen.

Det finns också en generisk launcher — `omniroute run <target>` — som skapar `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` eller `omp` med rätt env injicerad, utan att skriva någon konfiguration alls. Mål och deras alias kommer från det kanoniska manifestet `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), och `omniroute completion` erbjuder samma manifest-härledda målord. `omniroute launch <tool>` startar ett kodningsverktyg som stöds med en sessionstoken per lansering och en modelllista byggd från de leverantörer du anslutit, och startar automatiskt en lokal gateway när ingen körs (se [LAUNCH.md](./LAUNCH.md) ). De äldre startverktygen — `omniroute launch` utan verktygsnamn (Claude Code) och `omniroute launch-codex` (Codex) — förblir tillgängliga.

Providerintroduktion är tillgänglig från samma local/remote kontext. API-först-kommandona nedan håller hanteringsautentisering åtskild från leverantörsuppgifter och skriv aldrig ut autentiseringsuppgifter i strukturerad utdata:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

För skript, föredra `--credential-stdin` eller `--credential-env`; `--credential` behålls för kontrollerad lokal användning. `providers remove` kräver `--yes` på en icke-interaktiv terminal, och alla fem kommandon respekterar det aktiva sammanhanget eller de globala `--base-url`/`--api-key` alternativen.

Providerväljare avvisar tvetydiga ID prefix, namn eller leverantörsnamn; använd en fullständig anslutning ID när flera anslutningar matchar. Skapa och redigera kommandon läser tillbaka den sparade anslutningen, och borttagning verifierar att den inte längre är läsbar. En import hoppar över ett befintligt provider/name par. Importerade poster kan inte åsidosätta hanteringsslutpunkten, kontexten eller hanteringsuppgifterna som tillhandahålls till CLI.

För engångshandskrivna grundinställningar för de två rikaste integrationerna, se djupdykningarna per verktyg:

- [Claude Code-konfiguration](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI-konfiguration](./CODEX-CLI-CONFIGURATION.md)
- [Fjärrläge](./REMOTE-MODE.md) — kör en fjärrkontroll OmniRoute (VPS / Tailnet) från din bärbara dator
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — OmniCopilot-tillägget; den kan också köra dessa `setup-*` kommandon åt dig inifrån redigeraren

---

## Mästarbord

Varje kommando hedrar** aktivt sammanhang** (ställ in med `omniroute connect`, se [Fjärrläge](./REMOTE-MODE.md) ) eller explicita `--remote <url> --api-key <key>` flaggor. "Local vs remote" nedan betyder: utan flaggor riktar den sig mot `http://localhost:20128`; med `--remote` (eller en aktiv fjärrkontext) konfigurerar den den servern som backend och skriver konfigurationen lokalt. Katalogbaserade recept hämtar också modeller från den servern.

| Kommando                   | Verktyg                        | Vad den skriver                                                                                                                                                       | Nyckelflaggor                                                                                                                              | Lokal vs fjärrkontroll |
| -------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — en profil per kompatibel textmodell (`codex --profile <name>`)                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Både                   |
| `omniroute setup-claude`   | Claude Code                    | `~/.claude/profiles/<name>/settings.json` — en profil per matchad modell (`CLAUDE_CONFIG_DIR`)                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Både                   |
| `omniroute setup-opencode` | OpenCode (openai-kompatibel)   | `~/.config/opencode/opencode.json` — `omniroute` leverantör med varje katalogmodell (`opencode -m omniroute/<model>`)                                                 | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Både                   |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI-läge) + skriver ut VS-kodförlängningsinställningar                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Både                   |
| `omniroute setup-kilo`     | Kilokod                        | `~/.local/share/kilo/auth.json` (CLI) + slår samman `kilocode.*` till VS Code `settings.json` om den finns                                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Både                   |
| `omniroute setup-continue` | Fortsätt / `cn` CLI            | `~/.continue/config.yaml` — `provider: openai` modeller, nyckel via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Både                   |
| `omniroute setup-cursor`   | Cursor                         | Ingenting — skriver ut stegen i appen (Cursor config är ogenomskinlig SQLite)                                                                                         | `--remote` `--api-key` `--only` `--port`                                                                                                   | Både                   |
| `omniroute setup-roo`      | Roo kod                        | `~/.omniroute/roo-settings.json` (import doc) + ställer in `roo-cline.autoImportSettingsPath` om en VS-kod `settings.json` finns                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Både                   |
| `omniroute setup-crush`    | Crush                          | `~/.config/crush/crush.json` — `openai-compat` leverantör, nyckel via `$OMNIROUTE_API_KEY`                                                                            | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Både                   |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` leverantör (≤ 25 verktygskompatibla modeller), nyckel via `$OMNIROUTE_API_KEY`                          | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Både                   |
| `omniroute setup-goose`    | Gås                            | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + skriver ut env-recept                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Både                   |
| `omniroute setup-aider`    | Aider                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + skriver ut env recept                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Både                   |
| `omniroute setup-qwen`     | Qwen kod                       | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` i `~/.qwen/.env`                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Både                   |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth val och modell; `~/.gemini/.env` — nyckel, serverrot och Gemini-miljö                                                                | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Både                   |
| `omniroute setup-5dive`    | 5dive (agentflotta)            | Ingenting under `$HOME` — skriver ett 5dive** auth-profil** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root-only, körs på flottans värd     | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Både                   |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); sökvägen är `$WHYCODES_HOME/config.toml` eller `~/.whycodes/config.toml`                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Både                   |
| `omniroute setup-omp`      | Oh My Pi (`omp`)               | `~/.omp/agent/models.yml` (`providers.omniroute`, nyckel via env-var NAME) + valfri `modelRoles` sammanfoga till `~/.omp/agent/config.yml`                            | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Både                   |
| `omniroute run <target>`   | Runtime launch (generisk)      | Ingenting — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` med rätt env och args; Qwen och Gemini använder ett tillfälligt isolerat hem | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Både                   |
| `omniroute launch`         | Claude Code                    | Ingenting — skapar `claude` med `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injicerade                                                                                | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Både                   |
| `omniroute launch <tool>`  | Alla startbara verktyg         | Inget i din egen konfiguration: per-lanseringskonfiguration i en privat temp dir, en sessionstoken                                                                    | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Både                   |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Ingenting — skapar `codex` med `omniroute` leverantören injicerad via `-c`-flaggor                                                                                    | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Både                   |

Anteckningar om flaggor (verifierad i kommandokällan):

- `--remote <url>` — använder en fjärransluten OmniRoute (åsidosätter `--port` och det aktiva sammanhanget). `--api-key <key>` tillhandahåller autentiseringsuppgifterna för den servern (standard till `OMNIROUTE_API_KEY` env var, eller det aktiva sammanhangets token).
- `--only <patterns>` — kommaseparerade delsträngar; behåll bara modell IDs som matchar (t.ex. `--only glm,kimi`). Tillgänglig på `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — skriv ut exakt vad som skulle skrivas utan att röra filsystemet. Tillgängligt för varje `setup-*`-kommando** utom** `setup-cursor` (som aldrig skriver en fil).
- `--model <id>` — krävs (eller väljs interaktivt) för de verktyg som inte har någon automatisk upptäckt av modeller: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Dessa verktyg accepterar även `--yes` för icke-interaktiva körningar (som då kräver `--model`). `setup-opencode` tar `--model` för att ställa in standardmodellen på toppnivån. `setup-omp` har modell auto-discovery, så ingen flagga krävs: `--model` stiftar `default`-rollen och `--role <name>=<id[:thinking]>` (repeterbar, eller `--roles-all`) slår samman per-roll stift till `modelRoles`; `@alias` värden citeras i den skrivna YAML.
- `--model <id>` på `omniroute run` följer manifestets ledningar per mål (`bin/cli/cli-manifest.mjs`):** medhjälpare** tar emot `--model openai/<id>` och** öppen kod** och** omp** motta `--model omniroute/<id>` (prefixet läggs bara till när id:t inte redan har det);** qwen** och** gemini** få id:t ordagrant;** claude** får det via `ANTHROPIC_MODEL`,** gås** via `GOOSE_MODEL`,** varförkoder** via `-P omniroute -m <id>`, och** kodex** via `-c model_providers.omniroute.*` args.**Qwen är det enda körmålet som hårt kräver `--model`** — `omniroute run qwen` utan det avslutar `2` med ett explicit fel.
- `--port <port>` — lokal OmniRoute port (standard `20128`, ignoreras när `--remote` är inställd). Finns på alla `setup-*` och båda launchers.
- `omniroute run` exit-koder: barnets CLI egen exit-kod sprids ordagrant; `2` = ogiltiga argument (mål som inte stöds, saknas krävs `--model`, containerskydd); `127` = målbinären är inte i `PATH`; `130`/`143`/`129` när lanseringen avslutas med `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = annat körningsstartsfel.
- De två startprogrammen (`launch`, `launch-codex`) accepterar `--profile <name>` för att välja en profil skriven av `setup-claude` / `setup-codex`, plus pass-through args för den underliggande binären `claude` / `codex`.

Den interaktiva väljaren delas också av installationsrecepten:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` delegerar för närvarande till de testade recepten för `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` och `omp`. Katalogposter för endast IDE, MITM och endast guide förblir explicita `setup-*` /manual flöden och presenteras inte som startbara mål.

> `setup-opencode` är** lätt openai-kompatibel** OpenCode integration. Det finns också en rikare plugin-integration — `omniroute setup opencode` — som installerar `@omniroute/opencode-plugin`. De är olika kommandon; tabellen ovan dokument `setup-opencode`.
>
> Insticksprogrammet kommer i två paket, ett per OpenCode major, eftersom de två laddarna förväntar sig olika ingångspunkter: `@omniroute/opencode-plugin` för OpenCode v1 och `@omniroute/opencode-plugin-v2` för OpenCode v2. V2-paketet är nytt (`0.1.0`) och följer ett värdkontrakt som fortfarande rör sig, så det läser formen OpenCode-frön in i katalogutkastet istället för att anta ett. Installera den genom att lägga till en `plugins` post till `opencode.json`; `omniroute setup opencode` installerar fortfarande v1-paketet. Alternativ och referensuppslagsordningen finns i paketet README.

---

## OpenCode 2.x: inställningar för modellkompatibilitet

OpenCode 2.x (markerad 2.4.5) läser ett valfritt `compatibility` block på varje modell. Den berättar för OpenCode om egenskaperna hos API bakom den modellen. `setup-opencode` skriver ingen. Blocket finns bara i 2.x `providers` kartan. `provider`-posten som `setup-opencode` skriver har inget `compatibility` fält på sina modeller, så lägg till en andra leverantör under ett nytt id, till exempel `omniroute-compat`.

| Miljö                                 | Ställ in den för                                                                    | Vad OmniRoute gör med det                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Tänkande modeller som behöver sina resonemang skickade tillbaka, som DeepSeek, Kimi | OpenCode skickar resonemangsfältet på alla tidigare assistentmeddelanden. Detta aktiverar också `requireReasoning`, som OpenCode redan slår på för DeepSeek-modell-ID. OmniRoute håller `reasoning_content` på tidigare verktygssamtal för leverantörer som behöver det.                                                                                   |
| `supportsPromptCacheKey: true`        | Modeller vars uppströms accepterar `prompt_cache_key`                               | OpenCode skickar sedan en stabil `prompt_cache_key`. OmniRoute behåller en nyckel som klienten skickade istället för att göra sin egen, använder den som affinitetsnyckel när en combo beställer mål för cacheträffar, och behåller den i OpenAI-formatet. Den tappar nyckeln för NVIDIA NIM. Lämna den oinställd när uppströms avvisar okända kroppsfält. |

`cacheFormat` har ingen effekt för Claude modeller som serveras av OmniRoute i standardläget. OmniRoute placerar sina egna cache-brytpunkter på Claude förfrågningar och släpper `cache_control` markörerna som OpenCode lägger till, eftersom den på Claude-formatmål behåller klientmarkörer endast för Claude Code (och för explicita markörer på DigitalOcean mål). Mål som accepterar markörer i OpenAI-format, såsom Bedrock och OpenRouter `anthropic/*`-modeller, behåller markörerna för varje klient.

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

Använd modell-ID från `/v1/models`. Välj en med `opencode -m omniroute-compat/<model id>`. Se [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) för hur OmniRoute återställer resonemang som en klient tappar.

---

## OpenCode 2.x: Gemini modeller och `google` leverantören

OmniRoute tjänar Gemini generera API under `/v1beta/models/<model>:generateContent` och `:streamGenerateContent`. Den har ingen `/v1beta/interactions`-rutt: en begäran där svarar `404` med koden `unknown_route`.

I OpenCode 2.x kan `google` leverantören använda någon av dessa två APIs. OpenCode väljer en från sin modellkatalog, och en `baseURL` som du ställer in ändrar inte det valet. För en modell som katalogen markerar för Interactions API, anropar en `google` leverantör med `settings.baseURL` inställd på OmniRoute den saknade rutten och misslyckas med `404`.

För att använda en sådan modell, ställ inte in `baseURL` för `google` leverantören. Lägg till en OpenAI-kompatibel leverantör istället, i samma form som `omniroute-compat` i avsnittet ovan: paketet `@opencode/ai/providers/openai-compatible` och `baseURL` `http://localhost:20128/v1`. Använd ett modell-id från `/v1/models` och välj det med `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` skriver redan en OpenAI-kompatibel leverantör, så den har inte det här problemet.

---

## Lokal användning

När OmniRoute körs på `localhost:20128` kör du bara setup-kommandot för ditt verktyg. Katalogen hämtas från den lokala servern.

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

Starta utan att skriva någon konfiguration alls (endast env-injektion):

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

## Fjärranvändning

Rikta valfritt inställningskommando mot en fjärransluten OmniRoute med `--remote` + `--api-key`. Katalogen hämtas från fjärrkontrollen; konfigurationen skrivs på din lokala dator.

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

Istället för att skicka `--remote`/`--api-key` varje gång, logga in en gång och låt** aktivt sammanhang** leverera dem automatiskt:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Se [Fjärrläge](./REMOTE-MODE.md) för sammanhang, omfattningar och tokenhantering.

---

## 5 dykagentflottor

[5dive](https://5dive.ai) driver en flotta av långvariga kodningsagenter, var och en en systemd enhet under sin egen Unix-användare. Det är inte en kodande CLI i sig, så det finns inget för `omniroute run` att starta — `5dive` är en** endast konfigurera** mål.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Båda formerna skriver ett 5-dyk** auth-profil** , och varje `claude` plats som är bunden till den profilen pratar sedan med OmniRoute. Tre saker är specifika för detta mål:

- **Den körs på flottans värd, som root.** 5dives verb agerar på lokala systemd-enheter och en rotägd statlig dir; det finns inget fjärrläge. Receptet körs om genom `sudo` när det inte redan är root (`--no-sudo` stänger av det och skriver ut kommandot istället).
- **Slutpunkten måste vara `https://` om den inte är loopback.** Agentens API nyckel kör den URL på varje begäran, och 5dive vägrar en klartext off-box-slutpunkt. En privat LAN -adress är inget undantag.
- **Varje stols egen modellstift överträffar profilen.** Profilen bär `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, men ett säte som fortfarande är fäst vid ett lagermodell-id misslyckas sin första tur med _"Det är ett problem med den valda modellen"_. Passera `--agent <name>` (repeterbar) för att fästa sätena också; receptet skriver ut kommandot när du inte gör det.

API nyckeln lämnas till 5dive on** stdin** (`--api-key=-`), så det visas aldrig i `ps` utdata.

Pekar profilen mot en OmniRoute** kombo** snarare än en enda modell är det som får flottans leverantör failover: när den primära slutpunkten gick hårt ner i mitten av svängen inspelad på [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), avslutade agenten sina återstående steg på reservsidan och kom aldrig upp till avbrottet.

---

## Qoder CLI som en anpassad leverantör (för hand)

Qoder CLI (`qodercli`) kan skicka sina förfrågningar till en OpenAI-kompatibel slutpunkt som du deklarerar som en anpassad leverantör. Det finns inget `setup-*` kommando och inget instrumentpanelskort för det, så du redigerar inställningsfilen själv. Det här avsnittet handlar om Qoder CLI som en klient till OmniRoute. Qoder leverantören som OmniRoute ringer beskrivs i [leverantörsguiden](../getting-started/PROVIDERS-GUIDE.md).

Lägg till leverantören i `~/.qoder/settings.json` och behåll nycklarna som redan finns där:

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

Exportera sedan nyckeln och välj modellen med `-m <provider id>/<model id>`. Lägg till `-p` för en one-shot run:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Bas URL.** Använd OpenAI formen med `/v1`, enligt ovan. Qoder lägger till `/chat/completions` till sökvägen för `baseUrl`. Värdet måste vara en HTTP(S) URL utan inloggningsuppgifter, fråga eller fragment.
- **Nyckel.** `apiKey` krävs, och klienten rekommenderar en miljöreferens som `$OMNIROUTE_API_KEY` så att nyckeln förblir utanför filen. Skicka den som en bärartoken (`authType: "bearer"`, standard).
- **Leverantörs-id och modellnyckel.** ID:t (`omniroute` ovan) börjar med en bokstav eller siffra och innehåller endast bokstäver, siffror, prick, understreck och bindestreck. `qoder` och `qwen-subscription` är reserverade. Qoder delar upp `-m` värdet vid den första `/`: den vänstra delen väljer leverantören och den högra delen är modell-id, så `-m omniroute/glm/glm-5.2` väljer modellen `glm/glm-5.2`.
- **Kontextfönster.** En modell utan en `models` post får klientens konservativa standardvärden. Lista varje modell du använder och ställ in `contextWindow` till dess `context_length` från `GET /v1/models`.
- **Kontokrav.** Qoder låter en anpassad leverantörsmodell endast köras för ett inloggat konto som har `allow_byok` -funktionsomkopplaren på nivå 2 eller högre. Andra konton och tjänstekonton avvisas innan någon begäran når OmniRoute. Anpassade leverantörer är också avstängda i `--bare` körningar. Detta läses från klientkällan och testas inte med ett livekonto.

---

## Basera URL konventioner (vilka verktyg vill ha `/v1`)

OmniRoute exponerar OpenAI ytan vid `/v1`, Anthropic -ytan vid roten och en naturlig Gemini -yta vid `/v1beta`. Varje integration kopplas till den form som verktyget förväntar sig (verifierad i kommandokällan):

| Integration                                                                | Basen URL skriven | `/v1`?                                             |
| -------------------------------------------------------------------------- | ----------------- | -------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | rot               | Ingen — Cline lägger till `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | rot               | Ingen — Goose lägger till vägen                    |
| `setup-aider` (`OPENAI_API_BASE`)                                          | rot               | Ingen — LiteLLM lägger till `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | med `/v1`         | Ja                                                 |
| Crush, handgjord `anthropic` leverantör (`base_url`)                       | rot               | Ingen — Crush lägger till `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | med `/v1`         | Ja                                                 |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | rot               | Ingen — Claude -kod lägger till `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | med `/v1`         | Ja                                                 |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | med `/v1`         | Ja                                                 |
| `setup-omp` (`providers.omniroute.baseUrl` i `~/.omp/agent/models.yml`)    | med `/v1`         | Ja                                                 |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | rot               | Nej — SDK lägger till `/v1beta/models/…`           |
| `setup-5dive` (`ANTHROPIC_BASE_URL` i auth-profilen)                       | rot               | Ingen — Claude -kod lägger till `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | med `/v1`         | Ja — WhyCodes inlägg `/chat/completions`           |

Crush-notering: en Crush-leverantör av typen `anthropic` (eller `messages`) tar inte bort `/v1` från sin `base_url`, så en bas URL som slutar på `/v1` gör Crush post `/v1/v1/messages`. OmniRoute tjänar den dubbla banan också (den skrivs om till `/v1/messages`), men roten URL är den rena formen. `openai-compat` leverantören som `setup-crush` skriver är en annan typ och behåller `/v1`.

---

## Anthropic meddelandeformat för anpassade leverantörer

Cline, jcode och OpenCode kan också prata med OmniRoute i formatet Anthropic Messages. Inget `setup-*` -kommando skriver detta formulär, så du ställer in det för hand. Två regler täcker dem alla:

- **Basen URL måste sluta på `/v1`.** Dessa klienter lägger till `/messages` till basen URL och OmniRoute betjänar endast `/v1/messages`. Den har ingen blottad `/messages` rutt eller omskrivning, så `http://localhost:20128` utan `/v1` fungerar inte.
- **Skicka OmniRoute -nyckeln som `x-api-key`** tillsammans med `anthropic-version` huvudet. Alla tre klienterna skickar båda. `Authorization: Bearer` accepteras också.

| Klient           | Var den ska ställas in                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` från `anthropic` leverantören (se nedan)                      |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, API-nyckelläge (en OAuth inloggning ignorerar det) |
| OpenCode 2.4.5   | `options.baseURL` för en leverantör som använder `@ai-sdk/anthropic` (se nedan)                    |

**Cline.** `cline auth` avvisar `--baseurl` för `anthropic` leverantören, så skriv basen URL till `settings/providers.json` filen i Cline datakatalogen. Behåll alla andra leverantörer som redan finns i filen:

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

För Cline förblir den OpenAI-kompatibla sökvägen skriven av `setup-cline` standard. Använd formuläret ovan endast när du vill ha meddelandeformatet.

**jcode.** I API-nyckelläge skickar jcode till `$ANTHROPIC_BASE_URL/messages` med `x-api-key` och `anthropic-version`. Ställ in nyckeln som jcode förväntar sig för en Anthropic API nyckel (variabeln `ANTHROPIC_API_KEY` ) och lägg in OmniRoute -nyckeln där. Om `ANTHROPIC_AUTH_TOKEN` är inställt använder jcode det värdet istället och skickar det som `Authorization: Bearer`.

**OpenCode.** Lägg till en andra leverantör bredvid den som `setup-opencode` skriver. Behåll `{env:OMNIROUTE_API_KEY}` referensen så att nyckeln förblir utanför filen:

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

OpenCode tar bort en efterföljande `/` från basen URL och lägger till `/messages`. Det lägger till ingen `/v1`, så skriv det själv. Välj modell med `opencode -m omniroute-anthropic/<model>`.

---

## Håller inhemska deps uppdaterade: `--include=optional`

När du uppdaterar med `omniroute update` (efter bekräftelse, eller med `--apply`), kör OmniRoute installationen med `--include=optional` inbakad:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Detta är** inte** en flagga som du skickar till `omniroute update` — den tillämpas alltid av uppdateraren. Det garanterar att `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stacken) överlever uppdateringen även om din npm-konfiguration har `omit=optional` inställd, vilket annars tyst skulle tappa den inbyggda SQLite drivrutinen och OS-nyckelringsbindningen. För att förhandsgranska det exakta kommandot utan att tillämpa:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Andra `omniroute update` flaggor (verifierade i källan): `--check` (avsluta 1 om det är föråldrat), `--apply` (installera utan uppmaning), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (se nedan).

### Återställer sig från en misslyckad uppdatering: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (av som standard) installerar den exakta nya versionen och, om den inte kan bevisas vara hälsosam, återställer den tidigare versionen och dess data. Knappen för uppdatering av instrumentpanelen gör detsamma när funktionsflaggan `MANAGED_UPDATE_ROLLBACK_ENABLED` är på (se [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Med alternativet eller flaggan av, beter sig `omniroute update` och instrumentpanelen exakt som tidigare.

**Stöds:** en global npm install på Linux, som körs som den CLI-hanterade tjänsten (`omniroute serve --daemon`, pid-filen under `DATA_DIR/server/`).** Stöds inte** (uppdateringen behåller dagens flöde, med ett meddelande som säger varför): Docker, Electron, Windows, installerar från källan, förgrundsövervakaren (`omniroute serve` utan `--daemon`) och tjänster som körs av systemd eller pm2. En värd som stöds nekas innan något ändras när en annan hanterad uppdatering körs eller när disken inte kan hålla ögonblicksbilden.

Vad den gör, i ordning:

1. Pre-flight: kontrollerar klippet ovan, den installerade versionen, tjänstemiljön (datakatalog, port, ingen TLS) och ledigt diskutrymme.
2. Startar en fristående koordinator som körs från en kopia utanför paketträdet, eftersom `npm install -g` ersätter det trädet. Den tar ett exklusivt lås och registrerar dess tillstånd i `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stoppar tjänsten och kopierar sedan `DATA_DIR` (utan `managed-update/`) och det installerade paketet till den operationskatalogen.
4. Kör `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, startar tjänsten igen och väntar upp till 3 minuter på beredskap.
5. Beredskap betyder en process som inte är en av de stoppade, målversionen på disken och `/api/health/ping` svarar 200 (den kontrollerar SQLite). De 200 av en gammal process räknas aldrig.
6. Om det misslyckas stoppar den kandidaten, flyttar kandidatens data och det misslyckade paketträdet åt sidan (`candidate-data/` och `<package>.failed-<id>`; de sparas för diagnos, raderas aldrig), återställer ögonblicksbilden en gång, startar den tidigare versionen och bevisar att den är klar på samma sätt.

Resultatet är ett av `updated`, `rolled-back` (exit 1, den tidigare versionen körs igen), `manual-recovery` (exit 1) eller `unsupported`. Efter `manual-recovery` bevaras ögonblicksbilden och kommandot skriver ut stegen; kort sagt: kör `omniroute stop`, flytta det aktuella `DATA_DIR` innehållet åt sidan (ta inte bort det), kopiera tillbaka `DATA_DIR/managed-update/<operation id>/data-snapshot/`, installera om den tidigare versionen om det behövs (`npm install -g omniroute@<previous>`), sedan `omniroute serve --daemon`. En kopia av det tidigare paketet finns bredvid dataögonblicksbilden (`previous-package/`). Vid framgång och vid en ren återställning tas ögonblicksbildkopiorna bort; tillståndsfilen, loggarna och de bevarade felartefakterna stannar.

Begränsningar att veta om: tjänsten är nere medan paketet byts ut, och kandidaten svarar på verklig trafik under beredskapsperioden. En instrumentpanelsession ser ett kort avbrott; sidan behåller den senast kända fasen och läser slutresultatet med id (`GET /api/system/version?operationId=<id>`, management auth) när servern är tillbaka.

---

## Google Gemini CLI via `omniroute run gemini`

Kontraktet har verifierats mot `@google/gemini-cli` 0.50.0: CLI:n respekterar
`GOOGLE_GEMINI_BASE_URL` och skickar `POST /v1beta/models/<model>:generateContent`
(och `:streamGenerateContent?alt=sse`) till den — exakt OmniRoutes inbyggda
Gemini-gränssnitt (`/v1beta`). `omniroute run gemini` konfigurerar detta automatiskt:

- `GOOGLE_GEMINI_BASE_URL` → den aktiva OmniRoute-bas-URL:en (rot, inget `/v1`);
- `GEMINI_API_KEY` → den fastställda OmniRoute-autentiseringsuppgiften (alternativ/miljö/kontext);
- en **tillfällig isolerad `GEMINI_CLI_HOME`** vars `.gemini/settings.json`
  väljer autentisering med `gemini-api-key`, så att en lagrad Google OAuth-session (Code Assist)
  aldrig åsidosätter den OmniRoute-styrda starten — tas bort efter avslut;
- **miljöhygien**: den underordnade processens miljö rensas från `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` och `GOOGLE_GENAI_USE_GCA` (som annars skulle styra om
  autentiseringen till Vertex/Code Assist), och `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  ställs in som en extra säkerhetsåtgärd — de andra `run`-målen får samma
  behandling för sina egna motstridiga variabler;
- injicering av `--model <id>` från `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Geminis skydd för betrodda arbetsytor gäller fortfarande i huvudlöst läge — skicka
`--skip-trust` (eller markera katalogen som betrodd interaktivt) själv; startprogrammet
kringgår det avsiktligt inte. Detta startprogram skiljer sig från **ACP-
registreringen** (`src/lib/acp/registry.ts`, `gemini --acp`), som fortfarande är
agentprotokollsintegrationen för `/dashboard/acp-agents`.

---

## Uppdatera en installerad Antigravity CLI

På maskinen där du kör Antigravity CLI, använd:

```bash
omniroute runtime update-agy
agy --version
```

Kommandot hittar `agy` på din terminals PATH (`agy.exe` på Windows) och kör Google[inbyggda uppdateringsprogram](https://antigravity.google/docs/cli/reference#command-line-subcommands). Uppdateraren väljer den senaste versionen och rapporterar resultatet i din terminal. Den behöver nätverksåtkomst till Google och skrivbehörighet för installationen. Ställ in `HTTPS_PROXY` i din terminal innan du kör kommandot om ditt nätverk kräver en proxy. Starta om alla körande Antigravity sessioner efter att en uppdatering har slutförts.

---

## DeepSeek Sele (`dsh`) för hand

`omniroute launch deepseek` konfigurerar DeepSeek Harness för en session utan att röra dina filer (se [LAUNCH.md](./LAUNCH.md) ). För att använda en beständig inställning istället, rikta selen mot OmniRoute själv. Det finns inget `setup-*` kommando och inget instrumentpanelskort för det.

DeepSeek Harness pratar med DeepSeek Messages API (formatet Anthropic Messages) och gör inlägg till `<base>/v1/messages`. OmniRoute betjänar den vägen.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Bas URL.** Använd OmniRoute roten utan `/v1`, som ovan. Selen lägger till `/v1/messages`. Den återanvänder ett exakt slutligt `/v1` segment, så `http://127.0.0.1:20128/v1` ger samma URL. Alla andra sökvägsprefix förblir framför `/v1/messages`: `http://host/api` postar till `/api/v1/messages`. Värdet måste vara en HTTP(S) URL utan inloggningsuppgifter, fråga eller fragment.
- **Där den läses.** Selen läser den variabeln från miljön som börjar `dsh` eller från `$DSH_HOME/.env`. En `.env` i en projektkatalog ignoreras med avsikt.
- **Nyckel.** `DEEPSEEK_API_KEY` skickas som `x-api-key` tillsammans med `anthropic-version`. OmniRoute accepterar det paret som API -nyckeln, så lägg en OmniRoute nyckel där.
- **Modelllista.** Selen frågar efter `/models` endast på det officiella DeepSeek ursprunget. Genom OmniRoute listar den inte modeller, så deklarera de du vill ha i `llm-deepseek` -posten i `$DSH_HOME/profiles/<profile>/cordis.patch.yml` och skriv om fälten du behåller:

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

  Att ersätta `models` ersätter hela listan. Modell-id:t går till OmniRoute oförändrat.

- **Sessions-id.** Selen skickar sitt sessions-id i `x-deepseek-harness-session-id`. OmniRoute läser inte den rubriken, så kontonålning efter session faller tillbaka till det första meddelandet i konversationen.

---

## Riktig röksvep (opt-in)

Deterministisk startplansregression körs i CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). För att validera REAL binärfilerna mot en REAL OmniRoute server finns en opt-in-härvan vid `tests/integration/upstream-cli-smoke.int.test.ts`. Det körs aldrig automatiskt (varje deltest hoppar över om inte `RUN_CLI_SMOKE=1`), skickar autentiseringsuppgifterna av env-var NAME (aldrig efter värde), redigerar nyckelformade strängar från alla inspelade utdata, hoppar över mål vars binära filer inte är installerade och klassificerar fel som auth/upstream/config istället för en blottad boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Valfritt: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` begränsar svepet; `OMNIROUTE_SMOKE_TIMEOUT_MS` åsidosätter timeouten på 120 s per mål.

---

## Koppla bort, återanslut eller avinstallera

`omniroute config disconnect <tool>` tar ut OmniRoute ur Claude Code (`claude`) eller Codex (`codex`). När en säkerhetskopia från före OmniRoute finns, återställer den de värden som inställningarna hade där. Codex `OPENAI_API_KEY` i `~/.codex/auth.json` är undantaget: det tas bara bort, aldrig återställt, så sätt tillbaka din egen nyckel själv om du hade en. `omniroute config reconnect <tool>` kopierar OmniRoute inställningarna tillbaka från den senaste säkerhetskopian som togs medan verktyget var anslutet. Båda arbetar med OmniRoute stoppad: de redigerar verktygets egna filer och återanvänder säkerhetskopiorna i `<DATA_DIR>/backups/<tool>/`. Se [När OmniRoute själv inte kan nås](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude koden räknas som ansluten till OmniRoute när dess `env.ANTHROPIC_BASE_URL` är en localhost-adress på OmniRoute port, eller en URL OmniRoute skrev själv där: instrumentpanelen Apply och `omniroute config set claude` registrerar varje URL de skriver i `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Alla andra URL är din egen leverantör, som `disconnect` återställer och `reconnect` ersätter. Instrumentpanelskortet använder samma test. En fjärrkontroll eller tunnel URL som du skrev in i `settings.json` för hand räknas när du använder den från OmniRoute.

`omniroute uninstall` tar bort det globala npm-paketet och behåller datakatalogen. `omniroute uninstall --full` raderar också datakatalogen efter att ha kopierat klientkonfigurationssäkerhetskopiorna ur den. Se [avinstallationsguiden](./UNINSTALL.md).

## Se även

- [Claude -kodkonfiguration](./CLAUDE-CODE-CONFIGURATION.md) — den djupare Claude -kodguiden
- [Codex CLI konfiguration](./CODEX-CLI-CONFIGURATION.md) — engångs- `[model_providers.omniroute]` -basinställningen
- [Fjärrläge](./REMOTE-MODE.md) — kontexter, scoped access tokens, driver en fjärrserver
- [CLI Tools refererar till](../reference/CLI-TOOLS.md) — den fullständiga katalogen över verktyg som stöds + instrumentpanelsidor
- [Installationsguide](./SETUP_GUIDE.md) — installationsmetoder och första körning ombord
- [Sessionsaffinitet](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` håller ett konto per session för vilken leverantör som helst, inklusive Qoder; standard `0` lämnar det avstängt
- [Avinstallera Guide](./UNINSTALL.md) — återställ klientkonfigurationen och ta bort OmniRoute
