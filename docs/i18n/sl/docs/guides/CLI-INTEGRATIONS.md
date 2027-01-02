# CLI Integrations (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Za skupni izvršljivi manifest, omejena podrejena okolja in vztrajno nastavitev Gemini glejte [pogodbe o zagonu CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute pošilja družino ukazov `setup-*`, ki konfigurirajo kodirni CLI (Codex, Claude Code, OpenCode, Cline, …) za uporabo OmniRoute kot zaledja — tako da se orodje pogovarja z** eno** končna točka in OmniRoute poti do pravega ponudnika s samodejno nadomestno. Nastavitveni ukazi uporabljajo vaš aktivni lokalni ali oddaljeni kontekst OmniRoute in konfigurirajo orodje** tvoje** stroj. Recepti, ki temeljijo na katalogu, pridobijo modele s strežnika; recepti z enim modelom sprejemajo `--model` ali zahtevajo model ID. Na ključ API se sklicuje spremenljivka okolja, kjer koli ga orodje podpira. Ukazi, ki vztrajajo v datoteki lokalnega okolja orodja, so navedeni spodaj.

Katalog in ukazi za avtomatizacijo zajemajo različne sklope orodij:

| Površina                       | štetje | Kaj to pomeni                                                                                      |
| ------------------------------ | ------ | -------------------------------------------------------------------------------------------------- |
| Katalog orodij                 | 39     | Dokumentirana orodja in agenti za kodiranje, vključno z ročnimi integracijami in integracijami IDE |
| `omniroute run <target>`       | 8      | Zagon adapterjev, ki zagotavljajo ciljno končno točko, poverilnice in model                        |
| `omniroute configure <target>` | 12     | Interaktivni konfiguracijski recepti, podprti z ukazi `setup-*`                                    |
| ukazi `setup-*`                | 16     | Registrirani nastavitveni ukazi, vključno z nastavitvijo urejevalnika guided/manual                |

Število odraža [manifest orodja](../../config/cli-tools-manifest.json) in [register ukazov](../../bin/cli/commands/registry.mjs) dne 2026-11-17. Vnos v katalog ne pomeni adapterja za zagon. Oglejte si [katalog orodij CLI](../reference/CLI-TOOLS.md) za celoten inventar.

Obstaja tudi generični zaganjalnik — `omniroute run <target>` —, ki sproži `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` ali `omp` z vstavljenim pravim env, brez pisanja kakršne koli konfiguracije. Cilji in njihovi vzdevki izhajajo iz kanoničnega manifesta `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), `omniroute completion` pa ponuja iste ciljne besede, izpeljane iz manifesta. `omniroute launch <tool>` zažene podprto orodje za kodiranje z žetonom seje za zagon in seznamom modelov, zgrajenim iz ponudnikov, ki ste jih povezali, in samodejno zažene lokalni prehod, ko se noben ne zažene (glejte [LAUNCH.md](./LAUNCH.md) ). Podedovana zaganjalnika za posamezna orodja — `omniroute launch` brez imena orodja (Claude Code) in `omniroute launch-codex` (Codex) — ostajata na voljo.

Vključevanje ponudnika je na voljo iz istega konteksta local/remote. Spodnji ukazi API-ja ohranjajo preverjanje pristnosti upravljanja ločeno od poverilnic ponudnika in nikoli ne natisnejo poverilnice v strukturiranem izpisu:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Za skripte raje `--credential-stdin` ali `--credential-env`; `--credential` se hrani za nadzorovano lokalno uporabo. `providers remove` zahteva `--yes` na neinteraktivnem terminalu in vseh pet ukazov upošteva aktivni kontekst ali globalne možnosti `--base-url`/`--api-key`.

Izbirniki ponudnikov zavračajo dvoumne predpone ID, imena ali imena ponudnikov; uporabite polno povezavo ID ko se ujema več povezav. Ukazi za ustvarjanje in urejanje preberejo shranjeno povezavo nazaj, odstranitev pa potrdi, da ni več berljiva. Uvoz preskoči obstoječi par provider/name. Uvoženi vnosi ne morejo preglasiti končne točke upravljanja, konteksta ali poverilnic za upravljanje, posredovanih CLI.

Za enkratno, ročno napisano osnovno nastavitev dveh najbogatejših integracij si oglejte poglobljene potope za posamezno orodje:

- [konfiguracijo Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [konfiguracija Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Oddaljeni način](./REMOTE-MODE.md) — upravljajte oddaljeni OmniRoute (VPS / Tailnet) iz vašega prenosnika
- [koda VS Copilot Klepet](./VSCODE-COPILOT.md) — razširitev OmniCopilot ; te ukaze `setup-*` lahko zažene tudi namesto vas iz urejevalnika

---

## Glavna miza

Vsak ukaz spoštuje** aktivni kontekst** (nastavljeno z `omniroute connect`, glejte [Oddaljeni način](./REMOTE-MODE.md) ) ali eksplicitne zastavice `--remote <url> --api-key <key>`. "Lokalno proti oddaljenemu" spodaj pomeni: brez zastavic cilja `http://localhost:20128`; z `--remote` (ali aktivnim oddaljenim kontekstom) konfigurira ta strežnik kot zaledje in zapiše konfiguracijo lokalno. Recepti, ki temeljijo na katalogu, prav tako pridobijo modele s tega strežnika.

| Ukaz                       | Orodje                           | Kaj piše                                                                                                                                                           | Ključne zastavice                                                                                                                          | Lokalno proti oddaljenemu |
| -------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                 | `~/.codex/<name>.config.toml` — en profil na združljiv besedilni model (`codex --profile <name>`)                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Oba                       |
| `omniroute setup-claude`   | Claude Code                      | `~/.claude/profiles/<name>/settings.json` — en profil na ujemajoči se model (`CLAUDE_CONFIG_DIR`)                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Oba                       |
| `omniroute setup-opencode` | OpenCode (združljiv z openai)    | `~/.config/opencode/opencode.json` — `omniroute` ponudnik z vsakim kataloškim modelom (`opencode -m omniroute/<model>`)                                            | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Oba                       |
| `omniroute setup-cline`    | Cline                            | `~/.cline/data/{globalState,secrets}.json` ( način CLI ) + natisne nastavitve razširitve kode VS                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Oba                       |
| `omniroute setup-kilo`     | Koda Kilo                        | `~/.local/share/kilo/auth.json` (CLI) + združi `kilocode.*` v VS Koda `settings.json`, če je prisotna                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Oba                       |
| `omniroute setup-continue` | Nadaljuj / `cn` CLI              | `~/.continue/config.yaml` — `provider: openai` modeli, ključ preko `${{ secrets.OMNIROUTE_API_KEY }}`                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oba                       |
| `omniroute setup-cursor`   | Cursor                           | Nič — natisne korakov v aplikaciji (konfiguracija Cursor je neprozorna SQLite)                                                                                     | `--remote` `--api-key` `--only` `--port`                                                                                                   | Oba                       |
| `omniroute setup-roo`      | Koda Roo                         | `~/.omniroute/roo-settings.json` (uvozi dokument) + nastavi `roo-cline.autoImportSettingsPath`, če obstaja koda VS `settings.json`                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Oba                       |
| `omniroute setup-crush`    | Crush                            | `~/.config/crush/crush.json` — ponudnik `openai-compat`, ključ prek `$OMNIROUTE_API_KEY`                                                                           | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oba                       |
| `omniroute setup-zed`      | Zed                              | `~/.config/zed/settings.json` — `openai_compatible.omniroute` ponudnik (≤ 25 modeli, ki podpirajo orodje), ključ prek `$OMNIROUTE_API_KEY`                         | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Oba                       |
| `omniroute setup-goose`    | Gos                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + natisne env recept                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                       |
| `omniroute setup-aider`    | Aider                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + natisne env recept                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                       |
| `omniroute setup-qwen`     | koda Qwen                        | `~/.qwen/settings.json` — V4 `modelProviders.openai` polje + `OMNIROUTE_API_KEY` v `~/.qwen/.env`                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Oba                       |
| `omniroute setup-gemini`   | Gemini CLI (izvorni Gemini API)  | `~/.gemini/settings.json` — auth izbira in model; ključ `~/.gemini/.env` —, koren strežnika in okolje Gemini                                                       | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Oba                       |
| `omniroute setup-5dive`    | 5dive (agentska flota)           | Nič pod `$HOME` — ne piše 5dive** avtorski profil** (`/var/lib/5dive/auth-profiles/<name>/`) preko `5dive agent auth set`; samo root, deluje na gostitelju flote   | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Oba                       |
| `omniroute setup-whycodes` | WhyCodes                         | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); pot je `$WHYCODES_HOME/config.toml` ali `~/.whycodes/config.toml`                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                       |
| `omniroute setup-omp`      | Oh moj Pi (`omp`)                | `~/.omp/agent/models.yml` (`providers.omniroute`, ključ prek env-var NAME) + neobvezno `modelRoles` spoji v `~/.omp/agent/config.yml`                              | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Oba                       |
| `omniroute run <target>`   | Zagon med izvajanjem (generično) | Nič — ne ustvari `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` s pravim env in argumenti; Qwen in Gemini uporabljata začasen izoliran dom | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Oba                       |
| `omniroute launch`         | Claude Code                      | Nič — ne ustvari `claude` z vstavljenim `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Oba                       |
| `omniroute launch <tool>`  | Vsako orodje za zagon            | Nič v vaši lastni konfiguraciji: konfiguracija za zagon v zasebnem začasnem imeniku, žeton seje                                                                    | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Oba                       |
| `omniroute launch-codex`   | OpenAI Codex CLI                 | Nič — ne ustvari `codex` s ponudnikom `omniroute` vstavljenim prek zastavic `-c`                                                                                   | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Oba                       |

Opombe o zastavicah (preverjeno v viru ukazov):

- `--remote <url>` — uporablja oddaljeni OmniRoute (preglasi `--port` in aktivni kontekst). `--api-key <key>` zagotovi poverilnico za ta strežnik (privzeto je `OMNIROUTE_API_KEY` env var ali žeton aktivnega konteksta).
- `--only <patterns>` — podnizi, ločeni z vejicami; obdrži samo model IDs, ki se ujema (npr. `--only glm,kimi`). Na voljo na `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — natisne točno tisto, kar bi bilo zapisano, ne da bi se dotaknil datotečnega sistema. Na voljo pri vsakem ukazu `setup-*`** razen** `setup-cursor` (ki nikoli ne zapiše datoteke).
- `--model <id>` — je potreben (ali izbran interaktivno) za orodja, ki nimajo samodejnega odkrivanja modela: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ta orodja sprejemajo tudi `--yes` za neinteraktivne zagone (ki nato zahtevajo `--model`). `setup-opencode` vzame `--model` za nastavitev privzetega modela najvišje ravni. `setup-omp` ima samodejno odkrivanje modela, zato zastavica ni potrebna: `--model` pripne vlogo `default` in `--role <name>=<id[:thinking]>` (ponovljivo ali `--roles-all`) združi zatiče za vsako vlogo v `modelRoles`; vrednosti `@alias` so navedene v pisnem YAML.
- `--model <id>` na `omniroute run` sledi ožičenju manifesta na cilj (`bin/cli/cli-manifest.mjs`):** pomočnik** prejme `--model openai/<id>` in** odprta koda** in** omp** receive `--model omniroute/<id>` (predpona se doda le, če je ID še ne nosi);** qwen** in** dvojčka** prejeti osebni dokument dobesedno;** claude** dobi preko `ANTHROPIC_MODEL`,** gos** prek `GOOSE_MODEL`,** whycodes** prek `-P omniroute -m <id>` in** kodeks** prek `-c model_providers.omniroute.*` args.**Qwen je edini cilj izvajanja, ki težko zahteva `--model`** — `omniroute run qwen` brez njega zapusti `2` z eksplicitno napako.
- `--port <port>` — lokalna vrata OmniRoute (privzeto `20128`, prezrto, ko je nastavljen `--remote` ). Prisoten na vseh `setup-*` in obeh zaganjalnikih.
- izhodne kode `omniroute run` : lastna izhodna koda podrejenega CLI se prenese dobesedno; `2` = neveljavni argumenti (nepodprt cilj, manjka zahtevani `--model`, zaščita vsebnika); `127` = ciljna dvojiška datoteka ni v `PATH`; `130`/`143`/`129`, ko zagon konča `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = druga napaka pri zagonu izvajalnega okolja.
- Oba zaganjalnika (`launch`, `launch-codex`) sprejmeta `--profile <name>` za izbiro profila, ki ga je napisal `setup-claude` / `setup-codex`, in argumente prehoda za osnovno dvojiško datoteko `claude` / `codex`.

Interaktivni izbirnik si delijo tudi nastavitveni recepti:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` trenutno prenaša preizkušene recepte za `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` in `omp`. Vnosi v kataloge samo za IDE, MITM in samo za vodiče ostajajo eksplicitni tokovi `setup-*` /manual in niso predstavljeni kot cilji, ki jih je mogoče zagnati.

> `setup-opencode` je** lahek openai združljiv** integracija OpenCode. Obstaja tudi bogatejša integracija vtičnika — `omniroute setup opencode` —, ki namesti `@omniroute/opencode-plugin`. So različni ukazi; tabela zgoraj dokumenti `setup-opencode`.
>
> Vtičnik je na voljo v dveh paketih, po enem za OpenCode major, ker oba nalagalnika pričakujeta različne vstopne točke: `@omniroute/opencode-plugin` za OpenCode v1 in `@omniroute/opencode-plugin-v2` za OpenCode v2. Paket v2 je nov (`0.1.0`) in sledi gostiteljski pogodbi, ki se še vedno premika, zato prebere seme oblike OpenCode v osnutek kataloga, namesto da bi ga prevzel. Namestite ga tako, da v `opencode.json` dodate vnos `plugins` ; `omniroute setup opencode` še vedno namesti paket v1. Možnosti in vrstni red iskanja poverilnic so v paketu README.

---

## OpenCode 2.x: nastavitve združljivosti modela

OpenCode 2.x (preverjeno na 2.4.5) prebere izbirni blok `compatibility` na vsakem modelu. OpenCode pove o posebnostih API za tem modelom. `setup-opencode` ne piše nobenega. Blok obstaja samo v zemljevidu 2.x `providers`. Vnos `provider`, ki ga zapiše `setup-opencode` na svojih modelih nima polja `compatibility`, zato dodajte drugega ponudnika pod novim ID-jem, kot je `omniroute-compat`.

| Nastavitev                            | Nastavite za                                                                                  | Kaj OmniRoute naredi z njim                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modeli razmišljanja, ki potrebujejo svoje razmišljanje, poslano nazaj, kot sta DeepSeek, Kimi | OpenCode pošlje obrazložitveno polje na vsako prejšnje sporočilo pomočnika. To prav tako vklopi `requireReasoning`, ki OpenCode že vklopi za ID-je modela DeepSeek. OmniRoute ohranja `reasoning_content` na prejšnjih orodnih klicih za ponudnike, ki to potrebujejo.                                                                                          |
| `supportsPromptCacheKey: true`        | Modeli, katerih navzgor sprejema `prompt_cache_key`                                           | OpenCode nato pošlje stabilen `prompt_cache_key`. OmniRoute hrani ključ, ki ga je poslal odjemalec, namesto da bi ustvaril svojega, ga uporablja kot ključ afinitete, ko kombinacija naroča cilje za zadetke v predpomnilniku, in ga hrani v telesu formata OpenAI. Izpusti ključ za NVIDIA NIM. Pustite nenastavljeno, ko navzgor zavrne polja neznanih teles. |

`cacheFormat` nima učinka za modele Claude, ki jih streže OmniRoute v privzetem načinu. OmniRoute postavi lastne prelomne točke predpomnilnika na zahteve Claude in izpusti oznake `cache_control`, ki jih doda OpenCode, ker na ciljih v formatu Claude ohrani oznake odjemalcev samo za Claude Code (in za eksplicitne oznake na ciljih DigitalOcean ). Cilji, ki sprejemajo označevalce formata OpenAI, kot sta modela Bedrock in OpenRouter `anthropic/*`, obdržijo označevalce vsakega odjemalca.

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

Uporabite ID-je modela iz `/v1/models`. Izberite eno z `opencode -m omniroute-compat/<model id>`. Glejte [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) za informacije o tem, kako OmniRoute obnovi sklepanje, ki ga odjemalec izpusti.

---

## OpenCode 2.x: modeli Gemini in ponudnik `google`

OmniRoute služi Gemini za ustvarjanje API pod `/v1beta/models/<model>:generateContent` in `:streamGenerateContent`. Nima poti `/v1beta/interactions` : zahteva tam odgovori `404` s kodo `unknown_route`.

V OpenCode 2.x lahko ponudnik `google` uporabi enega od teh dveh APIs. OpenCode izbere enega iz svojega kataloga modelov in `baseURL`, ki ga nastavite, te izbire ne spremeni. Za model, ki ga katalog označi za Interactions API, ponudnik `google` z `settings.baseURL` nastavljenim na OmniRoute pokliče manjkajočo pot in ne uspe z `404`.

Če želite uporabiti tak model, ne nastavite `baseURL` ponudnika `google`. Namesto tega dodajte ponudnika, združljivega z OpenAI, v enaki obliki kot `omniroute-compat` v zgornjem razdelku: paket `@opencode/ai/providers/openai-compatible` in `baseURL` `http://localhost:20128/v1`. Uporabite ID modela iz `/v1/models` in ga izberite z `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` že piše ponudnika, združljivega z OpenAI, tako da nima te težave.

---

## Lokalna uporaba

Ko OmniRoute deluje na `localhost:20128`, samo zaženite ukaz za nastavitev za vaše orodje. Katalog se pridobi iz lokalnega strežnika.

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

Zagon brez pisanja kakršne koli konfiguracije (samo env-injection):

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

## Oddaljena uporaba

Kateri koli nastavitveni ukaz usmerite na oddaljeni OmniRoute z `--remote` + `--api-key`. Katalog se pridobi z daljinca; konfiguracija je zapisana na vašem lokalnem računalniku.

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

Namesto da vsakič posredujete `--remote`/`--api-key`, se enkrat prijavite in pustite, da** aktivni kontekst** samodejno jih dobavi:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Glejte [Oddaljeni način](./REMOTE-MODE.md) za kontekste, obsege in upravljanje žetonov.

---

## 5 flote potapljaških agentov

[5dive](https://5dive.ai) upravlja floto dolgotrajnih kodirnih agentov, od katerih je vsak enota systemd pod lastnim uporabnikom Unixa. Ne gre za kodiranje CLI, zato `omniroute run` ne more zagnati — `5dive`** samo za konfiguracijo** tarča.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Obe obliki pišeta en 5dive** avtorski profil** in vsak sedež `claude` vezan na ta profil, potem govori z OmniRoute. Tri stvari so specifične za ta cilj:

- **Zažene se na gostitelju flote kot root.** Glagoli 5dive delujejo na lokalne sistemske enote in korenski imenik stanja; ni oddaljenega načina. Recept se znova izvede prek `sudo`, ko še ni root (`--no-sudo` to izklopi in namesto tega natisne ukaz).
- **Končna točka mora biti `https://` razen če je povratna zanka.** Agentov ključ API upravlja ta URL pri vsaki zahtevi, 5dive pa zavrne končno točko z navadnim besedilom. Zasebni naslov LAN ni izjema.
- **Zatič modela vsakega sedeža prehiteva profil.** Profil nosi `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, vendar sedež, ki je še vedno pripet na ID standardnega modela, ne uspe pri prvem obratu z _"Prišlo je do težave z izbranim modelom"_. Prestopite `--agent <name>` (ponovljivo), da pripnete tudi sedeže; recept natisne ukaz, ko ga vi ne.

Ključ API se izroči 5dive on** stdin** (`--api-key=-`), zato se nikoli ne prikaže v izhodu `ps`.

Usmerjanje profila na OmniRoute** kombinacija** namesto enega samega modela je tisto, kar ponudniku voznega parka omogoči preklop v primeru napake: ko se je primarna končna točka močno spustila sredi obrata v teku, zabeleženem na [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), je agent dokončal svoje preostale korake v nadomestnem načinu in nikoli ni odkril izpada.

---

## Qoder CLI kot ponudnik po meri (ročno)

Qoder CLI (`qodercli`) lahko pošlje svoje zahteve končni točki, združljivi z OpenAI, ki jo deklarirate kot ponudnika po meri. Zanj ni ukaza `setup-*` in kartice nadzorne plošče, zato datoteko z nastavitvami uredite sami. Ta razdelek govori o Qoder CLI kot odjemalcu OmniRoute. Ponudnik Qoder, ki ga kliče OmniRoute je opisan v [Priročniku za ponudnike](../getting-started/PROVIDERS-GUIDE.md).

Dodajte ponudnika v `~/.qoder/settings.json` in obdržite ključe, ki so že tam:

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

Nato izvozite ključ in izberite model z `-m <provider id>/<model id>`. Dodajte `-p` za enkratno vožnjo:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Osnova URL.** Uporabite obrazec OpenAI z `/v1`, kot zgoraj. Qoder doda `/chat/completions` na pot `baseUrl`. Vrednost mora biti HTTP(S) URL brez poverilnic, poizvedbe ali fragmenta.
- **Ključ.** zahteva se `apiKey`, odjemalec pa priporoča referenco okolja, kot je `$OMNIROUTE_API_KEY` tako da ključ ostane izven datoteke. Pošljite ga kot nosilni žeton (`authType: "bearer"`, privzeto).
- **ID ponudnika in ključ modela.** ID (`omniroute` zgoraj) se začne s črko ali številko in vsebuje samo črke, številke, piko, podčrtaj in pomišljaj. `qoder` in `qwen-subscription` sta rezervirana. Qoder razdeli vrednost `-m` na prvi `/`: levi del izbere ponudnika, desni del pa je ID modela, tako da `-m omniroute/glm/glm-5.2` izbere model `glm/glm-5.2`.
- **Kontekstno okno.** Model brez vnosa `models` dobi odjemalčeve konzervativne privzete vrednosti. Navedite vsak model, ki ga uporabljate, in nastavite `contextWindow` na njegov `context_length` iz `GET /v1/models`.
- **Zahteva za račun.** Qoder omogoča izvajanje modela ponudnika po meri samo za prijavljen račun, ki ima preklop funkcije `allow_byok` na ravni 2 ali višje. Drugi računi in storitveni računi so zavrnjeni, preden katera koli zahteva doseže OmniRoute. Ponudniki po meri so prav tako izklopljeni pri izvajanju `--bare`. To se bere iz odjemalskega vira in ni testirano z računom v živo.

---

## Osnovne konvencije URL (katera orodja želijo `/v1`)

OmniRoute izpostavi površino OpenAI pri `/v1`, površino Anthropic pri korenu in izvorno površino Gemini pri `/v1beta`. Vsaka integracija je povezana z obliko, ki jo pričakuje njeno orodje (preverjeno v viru ukaza):

| Integracija                                                                | Napisana osnova URL | `/v1`?                                     |
| -------------------------------------------------------------------------- | ------------------- | ------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | korenina            | Brez — Cline doda `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | korenina            | Noben — Goose ne doda poti                 |
| `setup-aider` (`OPENAI_API_BASE`)                                          | korenina            | Brez — LiteLLM doda `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | z `/v1`             | ja                                         |
| Crush, ročno izdelan ponudnik `anthropic` (`base_url`)                     | korenina            | Brez — Crush doda `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | z `/v1`             | ja                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | korenina            | Brez kode — Claude `/v1/messages`          |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | z `/v1`             | ja                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | z `/v1`             | ja                                         |
| `setup-omp` (`providers.omniroute.baseUrl` v `~/.omp/agent/models.yml`)    | z `/v1`             | ja                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | korenina            | Brez — SDK doda `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` v auth profilu)                        | korenina            | Brez kode — Claude `/v1/messages`          |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | z `/v1`             | Da — WhyCodes objavlja `/chat/completions` |

Opomba Crush: ponudnik Crush vrste `anthropic` (ali `messages`) ne odstrani `/v1` iz svojega `base_url`, tako da osnovni URL, ki se konča na `/v1` naredi Crush post `/v1/v1/messages`. OmniRoute služi tudi tej podvojeni poti (prepisana je v `/v1/messages`), vendar je koren URL čista oblika. Ponudnik `openai-compat`, ki ga zapiše `setup-crush` je druge vrste in ohranja `/v1`.

---

## Oblika sporočil Anthropic za ponudnike po meri

Cline, jcode in OpenCode se lahko pogovarjajo tudi z OmniRoute v formatu sporočil Anthropic. Noben ukaz `setup-*` ne zapiše tega obrazca, zato ga nastavite ročno. Za vse veljata dve pravili:

- **Osnova URL se mora končati z `/v1`.** Ti odjemalci dodajo `/messages` osnovnemu URL, OmniRoute pa služi samo `/v1/messages`. Nima gole `/messages` poti ali prepisovanja, zato `http://localhost:20128` brez `/v1` ne deluje.
- **Pošljite ključ OmniRoute kot `x-api-key`** skupaj z glavo `anthropic-version`. Vse tri stranke pošiljajo oboje. `Authorization: Bearer` je tudi sprejet.

| Stranka          | Kje ga nastaviti                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` ponudnika `anthropic` (glejte spodaj)                   |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, način API-ključa (prijava OAuth ga ignorira) |
| OpenCode 2.4.5   | `options.baseURL` ponudnika, ki uporablja `@ai-sdk/anthropic` (glejte spodaj)                |

**Cline.** `cline auth` zavrne `--baseurl` za ponudnika `anthropic`, zato zapišite osnovni URL v datoteko `settings/providers.json` v podatkovnem imeniku Cline. Shranite morebitne druge ponudnike, ki so že v datoteki:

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

Za Cline pot, združljiva z OpenAI, ki jo je napisal `setup-cline` ostane privzeta. Zgornji obrazec uporabite le, če želite obliko sporočil.

**jcode.** V načinu API-ključa jcode objavlja v `$ANTHROPIC_BASE_URL/messages` z `x-api-key` in `anthropic-version`. Ključ nastavite tako, kot ga jcode pričakuje za ključ Anthropic API (spremenljivka `ANTHROPIC_API_KEY` ) in tja vstavite ključ OmniRoute. Če je `ANTHROPIC_AUTH_TOKEN` nastavljen, jcode namesto tega uporabi to vrednost in jo pošlje kot `Authorization: Bearer`.

**OpenCode.** Dodajte drugega ponudnika poleg tistega, ki ga piše `setup-opencode`. Ohranite referenco `{env:OMNIROUTE_API_KEY}`, da ključ ostane izven datoteke:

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

OpenCode odstrani zadnji `/` iz osnove URL in doda `/messages`. Ne dodaja `/v1`, zato ga napišite sami. Izberite model z `opencode -m omniroute-anthropic/<model>`.

---

## Ohranjanje izvornih deps pri posodobitvi: `--include=optional`

Ko posodobite z `omniroute update` (po potrditvi ali z `--apply`), OmniRoute zažene namestitev z `--include=optional` baked in:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

To je** ne** zastavica, ki jo posredujete `omniroute update` — jo vedno uporabi program za posodabljanje. Zagotavlja, da `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, sklad LLMLingua SLM ) preživi posodobitev, tudi če ima vaša konfiguracija npm nastavljen `omit=optional`, ki bi sicer tiho opustil izvorni gonilnik SQLite in vezavo ključev OS. Za predogled točnega ukaza brez uporabe:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Druge zastavice `omniroute update` (preverjene v viru): `--check` (izhod 1, če je zastarel), `--apply` (namestitev brez poziva), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (glejte spodaj).

### Obnovitev po neuspeli posodobitvi: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (privzeto izklopljeno) namesti natančno novo različico in, če ni dokazano, da je zdrava, vrne prejšnjo različico in njene podatke. Gumb za posodobitev nadzorne plošče naredi enako, ko je vklopljena zastavica funkcije `MANAGED_UPDATE_ROLLBACK_ENABLED` (glejte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Ko je možnost ali zastavica izklopljena, se `omniroute update` in armaturna plošča obnašata natanko tako kot prej.

**Podprto:** globalni npm install na Linux, ki se izvaja kot storitev, ki jo upravlja CLI (`omniroute serve --daemon`, datoteka pid pod `DATA_DIR/server/`).** Ni podprto** (posodobitev ohranja današnji tok, s sporočilom, zakaj): Docker, Electron, Windows, namestitve iz vira, nadzornik v ospredju (`omniroute serve` brez `--daemon`) in storitve, ki jih izvaja systemd ali pm2. Podprti gostitelj je zavrnjen, preden se karkoli spremeni, ko se izvaja druga upravljana posodobitev ali ko disk ne more zadržati posnetka.

Kaj počne po vrstnem redu:

1. Pred letom: preveri zgornji rez, nameščeno različico, storitveno okolje (podatkovni imenik, vrata, brez TLS) in prosti prostor na disku.
2. Zažene odklopljen koordinator, ki se izvaja iz kopije zunaj drevesa paketov, ker `npm install -g` nadomesti to drevo. Uporablja ekskluzivno zaklepanje in beleži svoje stanje v `DATA_DIR/managed-update/<operation id>/state.json`.
3. Ustavi storitev, nato prekopira `DATA_DIR` (brez `managed-update/`) in nameščeni paket v ta operacijski imenik.
4. Zažene `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, znova zažene storitev in čaka do 3 minute na pripravljenost.
5. Pripravljenost pomeni proces, ki ni eden od ustavljenih, ciljna različica na disku in odgovor `/api/health/ping` 200 (preverja SQLite). 200 starih procesov nikoli ne šteje.
6. Če to ne uspe, ustavi kandidata, premakne kandidatove podatke in neuspelo drevo paketov na stran (`candidate-data/` in `<package>.failed-<id>`; hranita se za diagnozo, nikoli se ne izbrišeta), enkrat obnovi posnetek, zažene prejšnjo različico in na enak način dokaže, da je pripravljena.

Rezultat je eden izmed `updated`, `rolled-back` (izhod 1, prejšnja različica se znova izvaja), `manual-recovery` (izhod 1) ali `unsupported`. Po `manual-recovery` se posnetek ohrani in ukaz natisne korake; na kratko: zaženite `omniroute stop`, premaknite trenutno vsebino `DATA_DIR` na stran (ne izbrišite je), kopirajte `DATA_DIR/managed-update/<operation id>/data-snapshot/` nazaj, po potrebi znova namestite prejšnjo različico (`npm install -g omniroute@<previous>`), nato `omniroute serve --daemon`. Kopija prejšnjega paketa je poleg posnetka podatkov (`previous-package/`). Ob uspehu in ob čistem povrnitvi se kopije posnetkov odstranijo; datoteka stanja, dnevniki in shranjeni artefakti napak ostanejo.

Omejitve, o katerih morate vedeti: storitev ne deluje, medtem ko je paket zamenjan, kandidat pa odgovarja na dejanski promet med oknom pripravljenosti. Seja na nadzorni plošči opazi kratek izpad; stran obdrži zadnjo znano fazo in prebere končni rezultat z id (`GET /api/system/version?operationId=<id>`, management auth), ko se strežnik vrne.

---

## Google Gemini CLI prek `omniroute run gemini`

Pogodba je preverjena z `@google/gemini-cli` 0.50.0: CLI upošteva
`GOOGLE_GEMINI_BASE_URL` in nanj pošilja zahteve `POST /v1beta/models/<model>:generateContent`
(in `:streamGenerateContent?alt=sse`) — natanko na nativni vmesnik Gemini
(`/v1beta`) storitve OmniRoute. `omniroute run gemini` to nastavi samodejno:

- `GOOGLE_GEMINI_BASE_URL` → aktivni osnovni URL storitve OmniRoute (koren, brez `/v1`);
- `GEMINI_API_KEY` → razrešena poverilnica OmniRoute (možnost/okolje/kontekst);
- **začasni izolirani `GEMINI_CLI_HOME`**, katerega `.gemini/settings.json`
  izbere overjanje `gemini-api-key`, zato shranjena seja Google OAuth (Code Assist)
  nikoli ne preglasi zagona, usmerjenega v OmniRoute — po koncu se odstrani;
- **higiena okolja**: iz okolja podrejenega procesa se odstranijo
  `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` in `GOOGLE_GENAI_USE_GCA`
  (ki bi overjanje preusmerile na Vertex/Code Assist), spremenljivka
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` pa se nastavi kot dodatna varovalka
  — drugi cilji `run` so enako obravnavani glede svojih konfliktnih spremenljivk;
- dodajanje `--model <id>` iz `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Geminin mehanizem preverjanja zaupanja delovnemu prostoru velja tudi v brezglavem
načinu — sami posredujte `--skip-trust` (ali imeniku interaktivno izkažite
zaupanje); zaganjalnik ga namenoma ne zaobide. Ta zaganjalnik se razlikuje od
**registracije ACP** (`src/lib/acp/registry.ts`, `gemini --acp`), ki ostaja
integracija protokola agentov za `/dashboard/acp-agents`.

---

## Posodobite nameščen Antigravity CLI

Na računalniku, kjer izvajate Antigravity CLI, uporabite:

```bash
omniroute runtime update-agy
agy --version
```

Ukaz najde `agy` na PATH vašega terminala (`agy.exe` na Windows) in zažene [izvorni program za posodabljanje](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Program za posodabljanje izbere najnovejšo izdajo in sporoči rezultat v vašem terminalu. Za namestitev potrebuje omrežni dostop do Google in dovoljenje za pisanje. Nastavite `HTTPS_PROXY` v terminalu, preden zaženete ukaz, če vaše omrežje zahteva proxy. Znova zaženite vse tekoče seje Antigravity, ko je posodobitev končana.

---

## DeepSeek pas (`dsh`) ročno

`omniroute launch deepseek` konfigurira DeepSeek Harness za eno sejo, ne da bi se dotaknil vaših datotek (glejte [LAUNCH.md](./LAUNCH.md) ). Če želite namesto tega uporabiti trajno nastavitev, sami usmerite snop na OmniRoute. Zanj ni ukaza `setup-*` in kartice nadzorne plošče.

DeepSeek Harness komunicira z DeepSeek Messages API (format Anthropic Messages) in objavlja v `<base>/v1/messages`. OmniRoute služi tej poti.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Osnova URL.** Uporabite koren OmniRoute brez `/v1`, kot zgoraj. Pas dodaja `/v1/messages`. Ponovno uporabi natančen končni segment `/v1`, tako da `http://127.0.0.1:20128/v1` daje isti URL. Katera koli druga predpona poti ostane pred `/v1/messages`: `http://host/api` objavi v `/api/v1/messages`. Vrednost mora biti HTTP(S) URL brez poverilnic, poizvedbe ali fragmenta.
- **Kjer se bere.** Pas prebere to spremenljivko iz okolja, ki zažene `dsh` ali `$DSH_HOME/.env`. `.env` v imeniku projekta je namenoma prezrt.
- **Ključ.** `DEEPSEEK_API_KEY` se pošlje kot `x-api-key` skupaj z `anthropic-version`. OmniRoute sprejme ta par kot ključ API, zato tja vstavite ključ OmniRoute.
- **Seznam modelov.** Pas zahteva `/models` samo na uradnem izvoru DeepSeek. Prek OmniRoute ne prikaže seznama modelov, zato tiste, ki jih želite, deklarirajte v vnosu `llm-deepseek` v `$DSH_HOME/profiles/<profile>/cordis.patch.yml` in ponovno navedite polja, ki jih obdržite:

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

  Zamenjava `models` zamenja celoten seznam. ID modela gre v OmniRoute nespremenjen.

- **ID seje.** Kabelski snop pošlje svoj ID seje v `x-deepseek-harness-session-id`. OmniRoute ne prebere te glave, zato se pripenjanje računa po seji vrne na prvo sporočilo pogovora.

---

## Resnično odstranjevanje dima (izbirno)

Deterministična regresija načrta zagona teče v CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Za preverjanje binarnih datotek REAL v primerjavi s strežnikom OmniRoute REAL na `tests/integration/upstream-cli-smoke.int.test.ts` na voljo kabelski snop za privolitev. Nikoli se ne zažene samodejno (vsak podpreizkus preskoči, razen če `RUN_CLI_SMOKE=1`), posreduje poverilnico env-var NAME (nikoli po vrednosti), popravi nize v obliki ključa iz katerega koli posnetega izhoda, preskoči cilje, katerih binarno ni nameščeno, in razvrsti napake kot auth / upstream / config namesto gole logične vrednosti:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Izbirno: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` omejuje pometanje; `OMNIROUTE_SMOKE_TIMEOUT_MS` preglasi časovno omejitev 120 s na cilj.

---

## Prekinite povezavo, znova povežite ali odstranite

`omniroute config disconnect <tool>` vzame OmniRoute iz kode Claude (`claude`) ali Codex (`codex`). Ko obstaja varnostna kopija pred OmniRoute, vrne vrednosti, ki so jih te nastavitve imele tam. Codex `OPENAI_API_KEY` v `~/.codex/auth.json` je izjema: le odstrani se, nikoli pa se ne obnovi, zato sami vrnite svoj ključ, če ste ga imeli. `omniroute config reconnect <tool>` kopira nastavitve OmniRoute nazaj iz najnovejše varnostne kopije, narejene, ko je bilo orodje povezano. Oba sta prenehala delati z OmniRoute : urejata lastne datoteke orodja in ponovno uporabita varnostne kopije v `<DATA_DIR>/backups/<tool>/`. Glejte [Ko OmniRoute sam ni dosegljiv](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Koda Claude se šteje kot povezana z OmniRoute če je njen `env.ANTHROPIC_BASE_URL` naslov lokalnega gostitelja na vratih OmniRoute ali če je URL OmniRoute sam tam zapisal: nadzorna plošča Apply in `omniroute config set claude` zabeležita vsak URL ki ga zapišeta v `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Vsak drug URL je vaš lastni ponudnik, ki ga `disconnect` obnovi in `reconnect` nadomesti. Kartica nadzorne plošče uporablja isti test. Oddaljeni ali tunelski URL, ki ste ga ročno vnesli v `settings.json` šteje, ko ga uporabite iz OmniRoute.

`omniroute uninstall` odstrani globalni paket npm in obdrži podatkovni imenik. `omniroute uninstall --full` izbriše tudi podatkovni imenik, potem ko iz njega kopira varnostne kopije konfiguracije odjemalca. Oglejte si [vodnik za odstranitev](./UNINSTALL.md).

## Glej tudi

- [Konfiguracija kode Claude](./CLAUDE-CODE-CONFIGURATION.md) — globlji vodnik po kodi Claude
- [Codex CLI konfiguracija](./CODEX-CLI-CONFIGURATION.md) — enkratna osnovna nastavitev `[model_providers.omniroute]`
- Konteksti — [v oddaljenem načinu](./REMOTE-MODE.md), žetoni dostopa v obsegu, vodenje oddaljenega strežnika
- [Referenca orodij CLI](../reference/CLI-TOOLS.md) — celoten katalog podprtih orodij Strani nadzorne plošče +
- Metode namestitve — [v priročniku](./SETUP_GUIDE.md) za namestitev in vkrcanje ob prvem zagonu
- [Afiniteta seje](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` vodi en račun na sejo za katerega koli ponudnika, vključno Qoder; privzeti `0` ga izključi
- [Vodnik za odstranitev](./UNINSTALL.md) — povrne konfiguracijo odjemalca in odstrani OmniRoute
