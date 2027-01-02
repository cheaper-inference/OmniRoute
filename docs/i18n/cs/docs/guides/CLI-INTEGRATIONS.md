# CLI Integrations (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Informace o sdíleném spustitelném manifestu, omezených podřízených prostředích a trvalém nastavení Gemini naleznete v tématu [spouštěcí smlouvy CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute dodává rodinu příkazů `setup-*`, které konfigurují kódování CLI (Codex, Claude Code, OpenCode, Cline, …) pro použití OmniRoute jako svého backendu —, takže nástroj komunikuje s** jeden** směruje koncový bod a OmniRoute ke správnému poskytovateli s automatickým návratem. Příkazy nastavení používají váš aktivní místní nebo vzdálený kontext OmniRoute a nakonfigurují nástroj** vaše** stroj. Recepty založené na katalogu načítají modely ze serveru; receptury pro jeden model přijímají `--model` nebo vyžadují model ID. Na klíč API odkazuje proměnná prostředí všude tam, kde to nástroj podporuje. Příkazy, které přetrvávají v souboru místního prostředí nástroje, jsou uvedeny níže.

Katalog a automatizační příkazy pokrývají různé sady nástrojů:

| Povrch                         | Počítat | Co to znamená                                                               |
| ------------------------------ | ------- | --------------------------------------------------------------------------- |
| Katalog nářadí                 | 39      | Dokumentované kódovací nástroje a agenti, včetně manuálních a IDE integrací |
| `omniroute run <target>`       | 8       | Spusťte adaptéry, které poskytují cílový koncový bod, pověření a model      |
| `omniroute configure <target>` | 12      | Interaktivní konfigurační receptury podporované příkazy `setup-*`           |
| příkazy `setup-*`              | 16      | Registrované příkazy nastavení, včetně nastavení editoru guided/manual      |

Počty odrážejí [manifest nástroje](../../config/cli-tools-manifest.json) a [registr příkazů](../../bin/cli/commands/registry.mjs) 2026-11-17. Položka katalogu neznamená spouštěcí adaptér. Úplný inventář naleznete [v katalogu nástrojů CLI](../reference/CLI-TOOLS.md).

Existuje také generický launcher — `omniroute run <target>` —, který vytváří `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` nebo `omp` s vloženým správným env, aniž by musel psát jakoukoli konfiguraci. Cíle a jejich aliasy pocházejí z kanonického manifestu `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`) a `omniroute completion` nabízí stejná cílová slova odvozená z manifestu. `omniroute launch <tool>` spustí podporovaný kódovací nástroj s tokenem relace pro spuštění a seznamem modelů sestaveným z poskytovatelů, které jste se připojili, a automaticky spustí místní bránu, když žádná neběží (viz [LAUNCH.md](./LAUNCH.md) ). Starší spouštěče pro jednotlivé nástroje — `omniroute launch` bez názvu nástroje (Claude Code) a `omniroute launch-codex` (Codex) — zůstávají dostupné.

Registrace poskytovatele je dostupná ve stejném kontextu local/remote. Níže uvedené příkazy API-first udržují ověření správy oddělené od přihlašovacích údajů poskytovatele a nikdy nevytisknou přihlašovací údaje ve strukturovaném výstupu:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

U skriptů preferujte `--credential-stdin` nebo `--credential-env`; `--credential` je zachován pro kontrolované místní použití. `providers remove` vyžaduje `--yes` na neinteraktivním terminálu a všech pět příkazů respektuje aktivní kontext nebo globální možnosti `--base-url`/`--api-key`.

Selektor poskytovatelů odmítne nejednoznačné předpony ID, jména nebo jména poskytovatelů; použijte úplné připojení ID když se shoduje několik připojení. Příkazy pro vytváření a úpravy přečtou uložené připojení zpět a odstraněním se ověří, že již není čitelné. Import přeskočí existující pár provider/name. Importované položky nemohou přepsat koncový bod správy, kontext nebo pověření správy dodané do CLI.

Jednorázové, ručně psané základní nastavení dvou nejbohatších integrací, viz hloubkové ponory pro jednotlivé nástroje:

- [konfigurace Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [konfigurace Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Vzdálený režim](./REMOTE-MODE.md) — spusťte vzdálený OmniRoute (VPS / Tailnet) z vašeho notebooku
- [VS kód Copilot chat](./VSCODE-COPILOT.md) — rozšíření OmniCopilot ; může také spouštět tyto příkazy `setup-*` z editoru

---

## Mistrovský stůl

Každý příkaz ctí** aktivní kontext** (nastaveno pomocí `omniroute connect`, viz [Vzdálený režim](./REMOTE-MODE.md) ) nebo explicitní příznaky `--remote <url> --api-key <key>`. "Místní versus vzdálené" níže znamená: bez příznaků cílí `http://localhost:20128`; pomocí `--remote` (nebo aktivního vzdáleného kontextu) nakonfiguruje tento server jako backend a zapíše konfiguraci lokálně. Recepty založené na katalogu také načítají modely z tohoto serveru.

| Příkaz                     | Nástroj                          | Co to píše                                                                                                                                                        | Klíčové příznaky                                                                                                                           | Místní versus vzdálené |
| -------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                 | `~/.codex/<name>.config.toml` — jeden profil na kompatibilní textový model (`codex --profile <name>`)                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Obě                    |
| `omniroute setup-claude`   | Claude Code                      | `~/.claude/profiles/<name>/settings.json` — jeden profil na odpovídající model (`CLAUDE_CONFIG_DIR`)                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Obě                    |
| `omniroute setup-opencode` | OpenCode (kompatibilní s openai) | poskytovatel `~/.config/opencode/opencode.json` — `omniroute` s každým katalogovým modelem (`opencode -m omniroute/<model>`)                                      | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Obě                    |
| `omniroute setup-cline`    | Cline                            | `~/.cline/data/{globalState,secrets}.json` (režim CLI ) + vytiskne nastavení rozšíření kódu VS                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Obě                    |
| `omniroute setup-kilo`     | Kilový kód                       | `~/.local/share/kilo/auth.json` (CLI) + sloučí `kilocode.*` do VS Kód `settings.json` pokud je přítomen                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Obě                    |
| `omniroute setup-continue` | Pokračovat / `cn` CLI            | `~/.continue/config.yaml` — `provider: openai` modely, klíč přes `${{ secrets.OMNIROUTE_API_KEY }}`                                                               | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Obě                    |
| `omniroute setup-cursor`   | Cursor                           | Nic — nevytiskne kroky v aplikaci (konfigurace Cursor je neprůhledná SQLite)                                                                                      | `--remote` `--api-key` `--only` `--port`                                                                                                   | Obě                    |
| `omniroute setup-roo`      | Roo kód                          | `~/.omniroute/roo-settings.json` (import doc) + nastavuje `roo-cline.autoImportSettingsPath` pokud existuje kód VS `settings.json`                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Obě                    |
| `omniroute setup-crush`    | Crush                            | poskytovatel `~/.config/crush/crush.json` — `openai-compat`, klíč přes `$OMNIROUTE_API_KEY`                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Obě                    |
| `omniroute setup-zed`      | Zed                              | poskytovatel `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modely s nástroji ≤ 25), klíč přes `$OMNIROUTE_API_KEY`                               | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Obě                    |
| `omniroute setup-goose`    | Husa                             | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + tiskne recept env                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obě                    |
| `omniroute setup-aider`    | Aider                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + tiskne env recept                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obě                    |
| `omniroute setup-qwen`     | Qwen kód                         | `~/.qwen/settings.json` — V4 `modelProviders.openai` pole + `OMNIROUTE_API_KEY` v `~/.qwen/.env`                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Obě                    |
| `omniroute setup-gemini`   | Gemini CLI (nativní Gemini API)  | výběr a model ověření `~/.gemini/settings.json` — ; klíč `~/.gemini/.env` —, kořen serveru a prostředí Gemini                                                     | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Obě                    |
| `omniroute setup-5dive`    | 5 ponorů (agentská flotila)      | Nic pod `$HOME` — nepíše 5dive** autentizační profil** (`/var/lib/5dive/auth-profiles/<name>/`) přes `5dive agent auth set`; root-only, běží na hostiteli flotily | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Obě                    |
| `omniroute setup-whycodes` | WhyCodes                         | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); cesta je `$WHYCODES_HOME/config.toml` nebo `~/.whycodes/config.toml`                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obě                    |
| `omniroute setup-omp`      | Oh My Pi (`omp`)                 | `~/.omp/agent/models.yml` (`providers.omniroute`, klíč přes env-var NAME) + volitelné `modelRoles` sloučit do `~/.omp/agent/config.yml`                           | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Obě                    |
| `omniroute run <target>`   | Spuštění runtime (obecné)        | Nic — spawnuje `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` se správným env a args; Qwen a Gemini používají dočasný izolovaný domov     | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Obě                    |
| `omniroute launch`         | Claude Code                      | Nic — nevyvolá `claude` s injekcí `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                     | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Obě                    |
| `omniroute launch <tool>`  | Jakýkoli spustitelný nástroj     | Nic ve vaší vlastní konfiguraci: konfigurace pro spuštění v soukromém dočasném adresáři, token relace                                                             | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Obě                    |
| `omniroute launch-codex`   | OpenAI Codex CLI                 | Nic — nevytvoří `codex` s poskytovatelem `omniroute` vloženým přes příznaky `-c`                                                                                  | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Obě                    |

Poznámky k příznakům (ověřeno ve zdroji příkazu):

- `--remote <url>` — použít vzdálené OmniRoute (přepíše `--port` a aktivní kontext). `--api-key <key>` dodává pověření pro tento server (výchozí je `OMNIROUTE_API_KEY` env var nebo token aktivního kontextu).
- `--only <patterns>` — podřetězce oddělené čárkou; ponechte pouze model IDs který odpovídá (např. `--only glm,kimi`). Dostupné na `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — vytiskne přesně to, co by bylo zapsáno, aniž byste se dotkli souborového systému. Dostupné u každého příkazu `setup-*`** kromě** `setup-cursor` (který nikdy nezapisuje soubor).
- `--model <id>` — vyžadováno (nebo vybráno interaktivně) pro nástroje, které nemají žádné automatické zjišťování modelu: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Tyto nástroje také přijímají `--yes` pro neinteraktivní běhy (které pak vyžadují `--model`). `setup-opencode` bere `--model` k nastavení výchozího modelu nejvyšší úrovně. `setup-omp` má automatické zjišťování modelu, takže není vyžadován žádný příznak: `--model` připne roli `default` a `--role <name>=<id[:thinking]>` (opakovatelné nebo `--roles-all`) sloučí piny pro jednotlivé role do `modelRoles`; hodnoty `@alias` jsou uvedeny v psaném YAML.
- `--model <id>` na `omniroute run` se řídí kabeláží manifestu podle cíle (`bin/cli/cli-manifest.mjs`):** pomocník** přijímá `--model openai/<id>` a** opencode** a** omp** přijímat `--model omniroute/<id>` (předpona je přidána pouze tehdy, když ji id ještě nenese);** qwen** a** Blíženci** přijímat id doslovně;** claude** dostane to přes `ANTHROPIC_MODEL`,** husa** přes `GOOSE_MODEL`,** proč kódy** přes `-P omniroute -m <id>` a** kodex** přes `-c model_providers.omniroute.*` args.**Qwen je jediný cíl běhu, který pevně vyžaduje `--model`** — `omniroute run qwen` bez něj ukončí `2` s explicitní chybou.
- `--port <port>` — místní port OmniRoute (výchozí `20128`, ignorováno, když je nastaveno `--remote` ). Přítomen na všech `setup-*` a obou launcherech.
- `omniroute run` výstupní kódy: vlastní výstupní kód podřízeného CLI je šířen doslovně; `2` = neplatné argumenty (nepodporovaný cíl, chybějící povinné `--model`, ochrana kontejneru); `127` = cílový binární soubor není v `PATH`; `130`/`143`/`129`, když je spuštění ukončeno příkazem `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = selhání spuštění jiného běhového prostředí.
- Dva spouštěče (`launch`, `launch-codex`) přijímají `--profile <name>` pro výběr profilu zapsaného `setup-claude` / `setup-codex` plus argy pass-through pro základní binární `claude` / `codex`.

Interaktivní výběr je také sdílen s recepturami nastavení:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` aktuálně deleguje na testované receptury pro `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` a `omp`. Položky katalogu pouze IDE, MITM a pouze průvodce zůstávají explicitními toky `setup-*` /manual a nejsou prezentovány jako spouštěcí cíle.

> `setup-opencode` je** lehký kompatibilní s openai** integrace OpenCode. K dispozici je také bohatší integrace pluginu — `omniroute setup opencode` —, který nainstaluje `@omniroute/opencode-plugin`. Jsou to různé příkazy; výše uvedená tabulka dokumenty `setup-opencode`.
>
> Plugin je dodáván ve dvou balíčcích, jeden na OpenCode major, protože dva zavaděče očekávají různé vstupní body: `@omniroute/opencode-plugin` pro OpenCode v1 a `@omniroute/opencode-plugin-v2` pro OpenCode v2. Balíček v2 je nový (`0.1.0`) a řídí se hostitelskou smlouvou, která je stále v pohybu, takže čte tvar OpenCode semena do konceptu katalogu, místo aby nějaký přebíral. Nainstalujte jej přidáním položky `plugins` do `opencode.json`; `omniroute setup opencode` stále nainstaluje balíček v1. Možnosti a pořadí vyhledávání pověření jsou v balíčku README.

---

## OpenCode 2.x: nastavení kompatibility modelu

OpenCode 2.x (kontrolováno v 2.4.5) čte volitelný blok `compatibility` na každém modelu. Říká OpenCode o zvláštnostech API za tímto modelem. `setup-opencode` nepíše žádné. Blok existuje pouze v mapě 2.x `providers`. Záznam `provider`, který `setup-opencode` zapisuje, nemá na svých modelech žádné pole `compatibility`, takže přidejte druhého poskytovatele pod novým ID, například `omniroute-compat`.

| Nastavení                             | Nastavte to na                                                                    | Co s tím OmniRoute dělá                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modely myšlení, které potřebují své uvažování poslat zpět, jako je DeepSeek, Kimi | OpenCode odešle pole zdůvodnění v každé dřívější zprávě asistenta. Tím se také zapne `requireReasoning`, které OpenCode již zapíná pro ID modelů DeepSeek. OmniRoute ponechává `reasoning_content` na dřívějších zavoláních pro poskytovatele, kteří to potřebují.                                                                                                     |
| `supportsPromptCacheKey: true`        | Modely, jejichž upstream přijímá `prompt_cache_key`                               | OpenCode pak odešle stabilní `prompt_cache_key`. OmniRoute uchovává klíč, který klient odeslal, místo toho, aby si vytvářel svůj vlastní, používá jej jako afinitní klíč, když combo objednává cíle pro přístupy do mezipaměti, a uchovává jej v těle formátu OpenAI. Zahodí klíč pro NVIDIA NIM. Nechte jej nenastavený, když proti proudu odmítne neznámá pole těla. |

`cacheFormat` nemá žádný vliv na modely Claude obsluhované OmniRoute ve výchozím režimu. OmniRoute umísťuje své vlastní zarážky mezipaměti na požadavky Claude a odstraňuje značky `cache_control`, které OpenCode přidává, protože na cílech ve formátu Claude ponechává klientské značky pouze pro Claude Code (a pro explicitní značky na cílech DigitalOcean ). Cíle, které přijímají značky ve formátu OpenAI, jako jsou modely Bedrock a OpenRouter `anthropic/*`, uchovávají značky každého klienta.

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

Použijte ID modelů ze `/v1/models`. Vyberte jednu pomocí `opencode -m omniroute-compat/<model id>`. Jak OmniRoute obnovuje uvažování, které klient zahodí, najdete v [části Reasoning Replay Cache](../routing/REASONING_REPLAY.md).

---

## OpenCode 2.x: modely Gemini a poskytovatel `google`

OmniRoute slouží pro Gemini generuje API pod `/v1beta/models/<model>:generateContent` a `:streamGenerateContent`. Nemá žádnou `/v1beta/interactions` cestu: požadavek tam odpoví `404` kódem `unknown_route`.

V OpenCode 2.x může poskytovatel `google` použít kterýkoli z těchto dvou APIs. OpenCode vybere jeden ze svého katalogu modelů a `baseURL`, které nastavíte, tuto volbu nezmění. U modelu, který katalog označuje pro interakce API, poskytovatel `google` se `settings.baseURL` nastaveným na OmniRoute zavolá chybějící trasu a se `404` selže.

Chcete-li použít takový model, nenastavujte `baseURL` poskytovatele `google`. Místo toho přidejte poskytovatele kompatibilního s OpenAI, ve stejném tvaru jako `omniroute-compat` v sekci výše: package `@opencode/ai/providers/openai-compatible` a `baseURL` `http://localhost:20128/v1`. Použijte ID modelu z `/v1/models` a vyberte jej pomocí `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` již píše poskytovatele kompatibilního s OpenAI, takže tento problém nemá.

---

## Místní použití

Když OmniRoute běží na `localhost:20128`, stačí spustit příkaz setup pro váš nástroj. Katalog je načten z místního serveru.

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

Spusťte bez psaní jakékoli konfigurace (pouze env-injection):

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

## Vzdálené použití

Nasměrujte jakýkoli příkaz k nastavení na vzdálené OmniRoute pomocí `--remote` + `--api-key`. Katalog je načten z dálkového ovladače; konfigurace je napsána na vašem místním počítači.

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

Místo předávání `--remote`/`--api-key` pokaždé, přihlaste se jednou a nechte** aktivní kontext** dodávat je automaticky:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Kontexty, rozsahy a správu tokenů najdete v tématu [Vzdálený režim](./REMOTE-MODE.md).

---

## 5 potápěčských agentských flotil

[5dive](https://5dive.ai) provozuje flotilu dlouhotrvajících kódovacích agentů, z nichž každý je systémovou jednotkou pod vlastním uživatelem Unixu. Nejedná se o samotné kódování CLI, takže pro `omniroute run` není co spustit — `5dive` je** pouze konfigurovat** cíl.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Oba tvary píší jeden 5 ponor** autentizační profil** a každé místo `claude` vázané na tento profil pak mluví se OmniRoute. Pro tento cíl jsou specifické tři věci:

- **Běží na hostiteli flotily jako root.** Slovesa 5dive působí na místní systémové jednotky a státní dir vlastněný kořenem; neexistuje žádný dálkový režim. Recept se znovu spustí přes `sudo`, když ještě není root (`--no-sudo` to vypne a místo toho vypíše příkaz).
- **Koncový bod musí být `https://` pokud se nejedná o zpětnou smyčku.** Agentův klíč API jede na tomto URL při každém požadavku a 5dive odmítne koncový bod s otevřeným textem. Soukromá adresa LAN není výjimkou.
- **Vlastní model každého sedadla předčí profil.** Profil nese `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ale sedadlo stále připojené k sériovému ID modelu selže při prvním otočení s _"Vyskytl se problém s vybraným modelem"_. Předejte `--agent <name>` (opakovatelné), abyste přišpendlili i sedadla; recept vytiskne příkaz, když to neuděláte.

Klíč API je předán 5dive** stdin** (`--api-key=-`), takže se nikdy neobjeví ve výstupu `ps`.

Nasměrování profilu na OmniRoute** kombo** spíše než jediný model je to, co zajišťuje převzetí služeb při selhání poskytovatele vozového parku: když se primární koncový bod v polovině kola v běhu zaznamenaném na [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578) zhroutil, agent dokončil zbývající kroky v nouzovém režimu a výpadek se nikdy neozval.

---

## Qoder CLI jako vlastní poskytovatel (ručně)

Qoder CLI (`qodercli`) může odesílat své požadavky do koncového bodu kompatibilního s OpenAI, který deklarujete jako vlastního poskytovatele. Neexistuje žádný příkaz `setup-*` ani karta řídicího panelu, takže soubor nastavení upravujete sami. Tato sekce je o Qoder CLI jako o klientovi OmniRoute. Poskytovatel Qoder, kterého OmniRoute volá, je popsán v [Příručce pro poskytovatele](../getting-started/PROVIDERS-GUIDE.md).

Přidejte poskytovatele do `~/.qoder/settings.json` a ponechte klíče, které tam již jsou:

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

Poté exportujte klíč a vyberte model pomocí `-m <provider id>/<model id>`. Přidejte `-p` pro jednorázový běh:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Základna URL.** Použijte formulář OpenAI s `/v1`, jak je uvedeno výše. Qoder přidá `/chat/completions` k cestě `baseUrl`. Hodnota musí být HTTP(S) URL bez přihlašovacích údajů, dotazu nebo fragmentu.
- **Klíč.** `apiKey` je vyžadováno a klient doporučuje odkaz na prostředí, jako je `$OMNIROUTE_API_KEY`, aby klíč zůstal mimo soubor. Pošlete jej jako token nosiče (`authType: "bearer"`, výchozí).
- **ID poskytovatele a klíč modelu.** ID (`omniroute` výše) začíná písmenem nebo číslicí a obsahuje pouze písmena, číslice, tečku, podtržítko a pomlčku. `qoder` a `qwen-subscription` jsou vyhrazeny. Qoder rozděluje hodnotu `-m` na první `/`: levá část vybírá poskytovatele a pravá část je id modelu, takže `-m omniroute/glm/glm-5.2` vybírá model `glm/glm-5.2`.
- **Kontextové okno.** Model bez položky `models` získá konzervativní výchozí hodnoty klienta. Uveďte všechny modely, které používáte, a nastavte `contextWindow` na jeho `context_length` z `GET /v1/models`.
- **Požadavek na účet.** Qoder umožňuje spuštění vlastního modelu poskytovatele pouze pro přihlášený účet, který má přepínač funkce `allow_byok` na úrovni 2 nebo vyšší. Jiné účty a servisní účty jsou odmítnuty dříve, než jakýkoli požadavek dosáhne OmniRoute. Vlastní poskytovatelé jsou také vypnuti v běhech `--bare`. Toto je čteno ze zdroje klienta a není testováno s živým účtem.

---

## Základní konvence URL (které nástroje chtějí `/v1`)

OmniRoute odkryje povrch OpenAI v `/v1`, povrch Anthropic v kořenu a nativní povrch Gemini v `/v1beta`. Každá integrace je připojena k formuláři, který jeho nástroj očekává (ověřeno ve zdroji příkazů):

| Integrace                                                                  | Základ URL psaný | `/v1`?                                           |
| -------------------------------------------------------------------------- | ---------------- | ------------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | vykořenit        | Žádné — Cline nepřidává `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | vykořenit        | Žádná — Husa nepřipojí cestu                     |
| `setup-aider` (`OPENAI_API_BASE`)                                          | vykořenit        | Žádné — LiteLLM nepřidává `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | se `/v1`         | Ano                                              |
| Crush, ručně vyrobený poskytovatel `anthropic` (`base_url`)                | vykořenit        | Žádné — Crush nepřipojí `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | se `/v1`         | Ano                                              |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | vykořenit        | Žádný — Claude kód nepřipojuje `/v1/messages`    |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | se `/v1`         | Ano                                              |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | se `/v1`         | Ano                                              |
| `setup-omp` (`providers.omniroute.baseUrl` v `~/.omp/agent/models.yml`)    | se `/v1`         | Ano                                              |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | vykořenit        | Žádné — SDK připojuje `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` v auth profilu)                        | vykořenit        | Žádný — Claude kód nepřipojuje `/v1/messages`    |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | se `/v1`         | Ano — WhyCodes příspěvky `/chat/completions`     |

Poznámka Crush: Poskytovatel Crush typu `anthropic` (nebo `messages`) neodstraňuje `/v1` ze svého `base_url`, takže základní URL končící na `/v1` způsobí Crush příspěvek `/v1/v1/messages`. OmniRoute slouží také této zdvojené cestě (je přepsáno na `/v1/messages`), ale kořen URL je čistá forma. Poskytovatel `openai-compat`, který `setup-crush` zapisuje, je jiného typu a uchovává `/v1`.

---

## Anthropic Formát zpráv pro vlastní poskytovatele

Cline, jcode a OpenCode mohou také mluvit se OmniRoute ve formátu zpráv Anthropic. Žádný příkaz `setup-*` tento formulář nezapisuje, takže jej nastavíte ručně. Na všechny se vztahují dvě pravidla:

- **Základ URL musí končit `/v1`.** Tito klienti připojují `/messages` k základnímu URL a OmniRoute slouží pouze `/v1/messages`. Nemá žádnou holou `/messages` trasu nebo přepis, takže `http://localhost:20128` bez `/v1` nefunguje.
- **Pošlete klíč OmniRoute jako `x-api-key`** spolu s hlavičkou `anthropic-version`. Všichni tři klienti posílají oba. `Authorization: Bearer` je také přijímán.

| Klient           | Kde to nastavit                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` poskytovatele `anthropic` (viz níže)                       |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, režim klíče API (přihlášení OAuth jej ignoruje) |
| OpenCode 2.4.5   | `options.baseURL` poskytovatele, který používá `@ai-sdk/anthropic` (viz níže)                   |

**Cline.** `cline auth` odmítá `--baseurl` pro poskytovatele `anthropic`, takže zapište základní URL do souboru `settings/providers.json` v datovém adresáři Cline. Ponechat v souboru všechny další poskytovatele:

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

Pro Cline zůstává výchozí cesta kompatibilní s OpenAI napsaná `setup-cline`. Výše uvedený formulář použijte pouze v případě, že chcete formát Zprávy.

**jcode.** V režimu klíče API jcode posílá příspěvky do `$ANTHROPIC_BASE_URL/messages` pomocí `x-api-key` a `anthropic-version`. Nastavte klíč tak, jak jcode očekává pro klíč Anthropic API (proměnná `ANTHROPIC_API_KEY` ) a vložte klíč OmniRoute tam. Pokud je nastaveno `ANTHROPIC_AUTH_TOKEN`, jcode místo toho použije tuto hodnotu a odešle ji jako `Authorization: Bearer`.

**OpenCode.** Přidejte druhého poskytovatele vedle poskytovatele, který zapisuje `setup-opencode`. Ponechte odkaz `{env:OMNIROUTE_API_KEY}`, aby klíč zůstal mimo soubor:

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

OpenCode odebere koncové `/` od základu URL a připojí `/messages`. Nepřidává žádné `/v1`, takže si to napište sami. Vyberte model pomocí `opencode -m omniroute-anthropic/<model>`.

---

## Zachování nativních deps při aktualizaci: `--include=optional`

Když aktualizujete pomocí `omniroute update` (po potvrzení nebo pomocí `--apply`), OmniRoute spustí instalaci se `--include=optional` zapečeným v:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Tohle je** ne** příznak, který předáte `omniroute update` —, je vždy použit aktualizátorem. Zaručuje, že `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stack) přežije aktualizaci, i když vaše konfigurace npm má nastaveno `omit=optional`, což by jinak tiše zrušilo nativní ovladač SQLite a vazbu OS-keyring. Chcete-li zobrazit náhled přesného příkazu bez použití:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Další příznaky `omniroute update` (ověřeno ve zdroji): `--check` (ukončení 1, pokud je zastaralé), `--apply` (instalace bez výzvy), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (viz níže).

### Obnova po neúspěšné aktualizaci: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (ve výchozím nastavení vypnuto) nainstaluje přesně novou verzi, a pokud nelze prokázat, že je v pořádku, vrátí předchozí verzi a její data zpět. Tlačítko aktualizace řídicího panelu dělá totéž, když je zapnutý příznak funkce `MANAGED_UPDATE_ROLLBACK_ENABLED` (viz [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). S vypnutou volbou nebo příznakem se `omniroute update` a řídicí panel chovají přesně jako předtím.

**Podporováno:** globální npm install na Linux běžící jako služba spravovaná CLI (`omniroute serve --daemon`, soubor pid pod `DATA_DIR/server/`).** Není podporováno** (aktualizace zachovává dnešní tok se zprávou proč): Docker, Electron, Windows, instalace ze zdroje, správce popředí (`omniroute serve` bez `--daemon`) a služby provozované systemd nebo pm2. Podporovaný hostitel je odmítnut dříve, než se cokoliv změní, když běží jiná spravovaná aktualizace nebo když disk nemůže pojmout snímek.

Co to dělá, v pořadí:

1. Pre-flight: zkontroluje výše uvedený střih, nainstalovanou verzi, prostředí služby (datový adresář, port, žádné TLS) a volné místo na disku.
2. Spustí odděleného koordinátora, který běží z kopie mimo strom balíků, protože `npm install -g` tento strom nahradí. Vezme exkluzivní zámek a zaznamená jeho stav v `DATA_DIR/managed-update/<operation id>/state.json`.
3. Zastaví službu a poté zkopíruje `DATA_DIR` (bez `managed-update/`) a nainstalovaný balíček do tohoto operačního adresáře.
4. Spustí `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, znovu spustí službu a čeká až 3 minuty na připravenost.
5. Připravenost znamená proces, který nepatří mezi zastavené, cílovou verzi na disku a `/api/health/ping` odpovídající 200 (kontroluje SQLite). 200 starého procesu se nikdy nepočítá.
6. Pokud to selže, zastaví kandidáta, přesune data kandidáta a strom neúspěšných balíčků stranou (`candidate-data/` a `<package>.failed-<id>`; jsou uchovány pro diagnostiku, nikdy se nesmažou), jednou obnoví snímek, spustí předchozí verzi a prokáže, že je připravena stejným způsobem.

Výsledkem je jeden z `updated`, `rolled-back` (výstup 1, předchozí verze opět běží), `manual-recovery` (výstup 1) nebo `unsupported`. Po `manual-recovery` je snímek zachován a příkaz vytiskne kroky; ve zkratce: spusťte `omniroute stop`, přesuňte aktuální obsah `DATA_DIR` stranou (neodstraňujte je), zkopírujte `DATA_DIR/managed-update/<operation id>/data-snapshot/` zpět, v případě potřeby přeinstalujte předchozí verzi (`npm install -g omniroute@<previous>`), poté `omniroute serve --daemon`. Kopie předchozího balíčku je vedle snímku dat (`previous-package/`). Při úspěchu a čistém vrácení jsou kopie snímků odstraněny; stavový soubor, protokoly a uchované artefakty selhání zůstanou.

Limity, o kterých je třeba vědět: služba je mimo provoz, zatímco je balíček swapován, a kandidát odpovídá na skutečný provoz během svého okna připravenosti. V relaci řídicího panelu dojde ke krátkému výpadku; stránka uchovává poslední známou fázi a čte konečný výsledek podle id (`GET /api/system/version?operationId=<id>`, management auth), jakmile je server zpět.

---

## Google Gemini CLI prostřednictvím `omniroute run gemini`

Kontrakt ověřený vůči `@google/gemini-cli` 0.50.0: CLI respektuje
`GOOGLE_GEMINI_BASE_URL` a odesílá na tuto adresu požadavky
`POST /v1beta/models/<model>:generateContent` (a
`:streamGenerateContent?alt=sse`) — přesně na nativní rozhraní Gemini služby
OmniRoute (`/v1beta`). Příkaz `omniroute run gemini` vše nakonfiguruje automaticky:

- `GOOGLE_GEMINI_BASE_URL` → aktivní základní URL služby OmniRoute (kořen, bez `/v1`);
- `GEMINI_API_KEY` → zjištěné přihlašovací údaje OmniRoute (volba/prostředí/kontext);
- **dočasný izolovaný adresář `GEMINI_CLI_HOME`**, jehož soubor
  `.gemini/settings.json` vybírá ověřování `gemini-api-key`, takže uložená relace
  Google OAuth (Code Assist) nikdy nepřepíše spuštění směrované přes OmniRoute —
  po ukončení je adresář odstraněn;
- **hygiena prostředí**: z prostředí podřízeného procesu jsou odstraněny proměnné
  `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` a `GOOGLE_GENAI_USE_GCA` (které by
  ověřování přesměrovaly na Vertex/Code Assist) a jako dodatečné bezpečnostní
  opatření je nastavena proměnná `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` —
  ostatní cíle příkazu `run` jsou stejně ošetřeny proti vlastním konfliktním
  proměnným;
- vložení `--model <id>` z `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Ochrana důvěryhodnosti pracovního prostoru Gemini se uplatňuje i v bezobslužném
režimu — předejte sami `--skip-trust` (nebo adresáři interaktivně udělte důvěru);
spouštěč ji záměrně neobchází. Tento spouštěč se liší od **registrace ACP**
(`src/lib/acp/registry.ts`, `gemini --acp`), která zůstává integrací protokolu
agentů pro `/dashboard/acp-agents`.

---

## Aktualizujte nainstalovaný Antigravity CLI

Na počítači, kde spouštíte Antigravity CLI, použijte:

```bash
omniroute runtime update-agy
agy --version
```

Příkaz najde `agy` na PATH vašeho terminálu (`agy.exe` na Windows) a spustí [nativní aktualizátor](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Aktualizátor vybere nejnovější verzi a nahlásí výsledek ve vašem terminálu. Pro instalaci potřebuje síťový přístup k Google a oprávnění k zápisu. Pokud vaše síť vyžaduje proxy, nastavte před spuštěním příkazu `HTTPS_PROXY` v terminálu. Po dokončení aktualizace restartujte všechny spuštěné relace Antigravity.

---

## DeepSeek Harness (`dsh`) ručně

`omniroute launch deepseek` nakonfiguruje DeepSeek Harness pro jednu relaci, aniž byste se dotkli vašich souborů (viz [LAUNCH.md](./LAUNCH.md) ). Chcete-li místo toho použít trvalé nastavení, namiřte postroj na OmniRoute sami. Neexistuje žádný příkaz `setup-*` a žádná karta řídicího panelu.

DeepSeek Harness mluví se DeepSeek Messages API (formát Anthropic Messages) a posílá příspěvky do `<base>/v1/messages`. OmniRoute obsluhuje tuto trasu.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Základna URL.** Použijte kořen OmniRoute bez `/v1`, jak je uvedeno výše. Postroj přidává `/v1/messages`. Znovu používá přesný konečný segment `/v1`, takže `http://127.0.0.1:20128/v1` dává stejný URL. Jakákoli jiná předpona cesty zůstává před `/v1/messages`: `http://host/api` příspěvky do `/api/v1/messages`. Hodnota musí být HTTP(S) URL bez přihlašovacích údajů, dotazu nebo fragmentu.
- **Kde se to čte.** Postroj čte tuto proměnnou z prostředí, které začíná `dsh` nebo `$DSH_HOME/.env`. `.env` v adresáři projektu je záměrně ignorován.
- **Klíč.** `DEEPSEEK_API_KEY` se posílá jako `x-api-key` spolu s `anthropic-version`. OmniRoute přijímá tento pár jako klíč API, takže tam vložte klíč OmniRoute.
- **Seznam modelů.** Postroj požaduje `/models` pouze na oficiálním původu DeepSeek. Prostřednictvím OmniRoute neuvádí modely, takže deklarujte ty, které chcete, v položce `llm-deepseek` `$DSH_HOME/profiles/<profile>/cordis.patch.yml` a přepište pole, která si ponecháváte:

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

  Nahrazení `models` nahradí celý seznam. ID modelu přejde na OmniRoute beze změny.

- **ID relace.** Kabelový svazek odešle své ID relace v `x-deepseek-harness-session-id`. OmniRoute tuto hlavičku nečte, takže připnutí účtu podle relace se vrátí k první zprávě konverzace.

---

## Skutečný kouřový zátah (přihlášení)

Deterministická regrese spouštěcího plánu probíhá v CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Pro ověření binárních souborů REAL proti serveru REAL OmniRoute existuje na `tests/integration/upstream-cli-smoke.int.test.ts` svazek pro přihlášení. Nikdy se nespouští automaticky (každý dílčí test se přeskakuje, pokud není `RUN_CLI_SMOKE=1`), předává pověření pomocí env-var NAME (nikdy podle hodnoty), rediguje řetězce ve tvaru klíče z jakéhokoli zaznamenaného výstupu, přeskakuje cíle, jejichž binární soubor není nainstalován, a klasifikuje selhání jako auth / upstream / config namísto holého boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Volitelné: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` omezuje rozmítání; `OMNIROUTE_SMOKE_TIMEOUT_MS` přepíše časový limit 120 s na cíl.

---

## Odpojte, znovu připojte nebo odinstalujte

`omniroute config disconnect <tool>` odebere OmniRoute z kódu Claude (`claude`) nebo Codex (`codex`). Když existuje záloha z doby před OmniRoute, vrátí hodnoty, které tam tato nastavení měla. Codex `OPENAI_API_KEY` v `~/.codex/auth.json` je výjimkou: je pouze odstraněn, nikdy obnoven, takže pokud jste nějaký měli, vložte svůj vlastní klíč zpět. `omniroute config reconnect <tool>` zkopíruje nastavení OmniRoute zpět z nejnovější zálohy pořízené, když byl nástroj připojen. Oba pracují se OmniRoute zastaveny: upravují vlastní soubory nástroje a znovu používají zálohy v `<DATA_DIR>/backups/<tool>/`. Viz [Když je samotné OmniRoute nedostupné](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Kód Claude se počítá jako připojený k OmniRoute když jeho `env.ANTHROPIC_BASE_URL` je adresa localhost na portu OmniRoute nebo URL OmniRoute které tam bylo zapsáno samo: řídicí panel Apply a `omniroute config set claude` zaznamená každé URL které zapíší do `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Jakýkoli jiný URL je váš vlastní poskytovatel, kterého `disconnect` obnovuje a `reconnect` nahrazuje. Karta palubní desky používá stejný test. Vzdálený nebo tunelový URL, který jste ručně zadali do `settings.json`, se počítá, jakmile jej použijete z OmniRoute.

`omniroute uninstall` odstraní globální balíček npm a zachová datový adresář. `omniroute uninstall --full` také vymaže datový adresář poté, co z něj zkopíruje zálohy konfigurace klienta. Viz [Průvodce odinstalací](./UNINSTALL.md).

## Viz také

- [Claude Konfigurace kódu](./CLAUDE-CODE-CONFIGURATION.md) — hlubší průvodce kódem Claude
- [Codex CLI konfigurace](./CODEX-CLI-CONFIGURATION.md) — jednorázové základní nastavení `[model_providers.omniroute]`
- [Vzdálený režim](./REMOTE-MODE.md) — kontexty, rozsah tokenů přístupu, řízení vzdáleného serveru
- [CLI Reference nástrojů](../reference/CLI-TOOLS.md) — úplný katalog podporovaných nástrojů + dashboard stránek
- [Instalační příručka](./SETUP_GUIDE.md) — instalační metody a první spuštění
- [Afinita relace](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` udržuje jeden účet na relaci pro jakéhokoli poskytovatele, včetně Qoder; výchozí `0` to nechává vypnuté
- [Odinstalovat průvodce](./UNINSTALL.md) — vrátit konfiguraci klienta a odebrat OmniRoute
