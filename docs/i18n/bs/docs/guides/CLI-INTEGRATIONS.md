# CLI Integrations (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Za dijeljeni izvršni manifest, ograničena podređena okruženja i trajno podešavanje Gemini, pogledajte [ugovore o pokretanju CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute isporučuje porodicu `setup-*` naredbi koje konfiguriraju kodiranje CLI (Codex, Claude Code, OpenCode, Cline, …) da koristi OmniRoute kao svoj pozadinski — tako da alat razgovara s** jedan** krajnja tačka i OmniRoute rute do pravog provajdera sa auto-fallback. Naredbe za postavljanje koriste vaš aktivni lokalni ili udaljeni OmniRoute kontekst i konfiguriraju alat** tvoj** mašina. Recepti zasnovani na katalogu preuzimaju modele sa servera; recepti za jedan model prihvataju `--model` ili upit za model ID. Ključ API referencira varijabla okruženja gdje god ga alat podržava. Naredbe koje opstaju u fajlu lokalnog okruženja za alat su navedene u nastavku.

Katalog i komande za automatizaciju pokrivaju različite skupove alata:

| Površina                       | Count | Šta to znači                                                                         |
| ------------------------------ | ----- | ------------------------------------------------------------------------------------ |
| Katalog alata                  | 39    | Dokumentirani alati i agenti za kodiranje, uključujući ručne i IDE integracije       |
| `omniroute run <target>`       | 8     | Pokrenite adaptere koji opskrbljuju krajnju tačku cilja, vjerodajnice i model        |
| `omniroute configure <target>` | 12    | Interaktivni recepti za konfiguraciju podržani `setup-*` komandama                   |
| `setup-*` komande              | 16    | Registrirane naredbe za postavljanje, uključujući postavljanje guided/manual editora |

Brojevi odražavaju [manifest alata](../../config/cli-tools-manifest.json) i [registar komandi](../../bin/cli/commands/registry.mjs) na 2026-11-17. Unos u katalogu ne podrazumijeva adapter za pokretanje. Pogledajte [katalog CLI alata](../reference/CLI-TOOLS.md) za kompletan inventar.

Postoji i generički pokretač — `omniroute run <target>` — koji pokreće `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` ili `omp` sa umetnutim pravim env-om, bez pisanja bilo kakve konfiguracije. Ciljevi i njihovi aliasi dolaze iz kanonskog manifesta `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), a `omniroute completion` nudi iste ciljne riječi izvedene iz manifesta. `omniroute launch <tool>` pokreće podržani alat za kodiranje sa tokenom sesije po pokretanju i listom modela izgrađenom od provajdera koje ste povezali, i automatski pokreće lokalni gateway kada se nijedan ne pokrene (pogledajte [LAUNCH.md](./LAUNCH.md) ). Naslijeđeni pokretači po alatu — `omniroute launch` bez naziva alata (Claude Code) i `omniroute launch-codex` (Codex) — ostaju dostupni.

Uključivanje provajdera je dostupno iz istog local/remote konteksta. API-first naredbe u nastavku drže autentifikaciju upravljanja odvojenom od vjerodajnica dobavljača i nikada ne ispisuju vjerodajnicu u strukturiranom izlazu:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Za skripte, radije `--credential-stdin` ili `--credential-env`; `--credential` je zadržan za kontroliranu lokalnu upotrebu. `providers remove` zahtijeva `--yes` na neinteraktivnom terminalu, a svih pet naredbi poštuju aktivni kontekst ili globalne `--base-url`/`--api-key` opcije.

Selektori provajdera odbijaju dvosmislene ID prefikse, imena ili imena provajdera; koristite punu vezu ID kada se nekoliko veza podudara. Naredbe za kreiranje i uređivanje čitaju sačuvanu vezu, a uklanjanje potvrđuje da više nije čitljiva. Uvoz preskače postojeći provider/name par. Uvezeni unosi ne mogu nadjačati krajnju tačku upravljanja, kontekst ili vjerodajnice upravljanja dostavljene CLI.

Za jednokratnu, rukom pisanu osnovnu postavku dvije najbogatije integracije, pogledajte detaljne preglede po alatu:

- [Claude Code konfiguracija](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI konfiguracija](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — upravlja udaljenim OmniRoute (VPS / Tailnet) sa vašeg laptopa
- [VS kod Copilot Chat](./VSCODE-COPILOT.md) — ekstenzija OmniCopilot ; takođe može pokrenuti ove `setup-*` komande za vas iz uređivača

---

## Glavni sto

Svaka komanda poštuje** aktivni kontekst** (postavljeno sa `omniroute connect`, vidi [Remote Mode](./REMOTE-MODE.md) ) ili eksplicitne `--remote <url> --api-key <key>` zastavice. "Local vs remote" u nastavku znači: bez oznaka cilja `http://localhost:20128`; sa `--remote` (ili aktivnim udaljenim kontekstom) konfigurira taj server kao pozadinu i piše konfiguraciju lokalno. Recepti zasnovani na katalogu takođe preuzimaju modele sa tog servera.

| Command                    | Alat                                  | Šta piše                                                                                                                                                    | Ključne zastavice                                                                                                                          | Lokalno vs udaljeno |
| -------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                      | `~/.codex/<name>.config.toml` — jedan profil po kompatibilnom tekstualnom modelu (`codex --profile <name>`)                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Oba                 |
| `omniroute setup-claude`   | Claude Code                           | `~/.claude/profiles/<name>/settings.json` — jedan profil po odgovarajućem modelu (`CLAUDE_CONFIG_DIR`)                                                      | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Oba                 |
| `omniroute setup-opencode` | OpenCode (kompatibilno s openai)      | `~/.config/opencode/opencode.json` — `omniroute` provajder sa svakim kataloškim modelom (`opencode -m omniroute/<model>`)                                   | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Oba                 |
| `omniroute setup-cline`    | Cline                                 | `~/.cline/data/{globalState,secrets}.json` (CLI mod) + ispisuje postavke proširenja koda VS                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Oba                 |
| `omniroute setup-kilo`     | Kilo Code                             | `~/.local/share/kilo/auth.json` (CLI) + spaja `kilocode.*` u VS kod `settings.json` ako postoji                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Oba                 |
| `omniroute setup-continue` | Nastavi / `cn` CLI                    | `~/.continue/config.yaml` — `provider: openai` modeli, ključ preko `${{ secrets.OMNIROUTE_API_KEY }}`                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oba                 |
| `omniroute setup-cursor`   | Cursor                                | Ništa — ne ispisuje korake u aplikaciji (Cursor config je neproziran SQLite)                                                                                | `--remote` `--api-key` `--only` `--port`                                                                                                   | Oba                 |
| `omniroute setup-roo`      | Roo Code                              | `~/.omniroute/roo-settings.json` (import doc) + postavlja `roo-cline.autoImportSettingsPath` ako postoji VS kod `settings.json`                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Oba                 |
| `omniroute setup-crush`    | Crush                                 | `~/.config/crush/crush.json` — `openai-compat` provajder, ključ preko `$OMNIROUTE_API_KEY`                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oba                 |
| `omniroute setup-zed`      | Zed                                   | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provajder (≤ 25 modela s mogućnošću alata), ključ preko `$OMNIROUTE_API_KEY`                  | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Oba                 |
| `omniroute setup-goose`    | Guska                                 | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + ispisuje env recept                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                 |
| `omniroute setup-aider`    | Aider                                 | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + ispisuje env recept                                                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                 |
| `omniroute setup-qwen`     | Qwen Code                             | `~/.qwen/settings.json` — V4 `modelProviders.openai` + `OMNIROUTE_API_KEY` u `~/.qwen/.env`                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Oba                 |
| `omniroute setup-gemini`   | Gemini CLI (matični Gemini API)       | izbor i model `~/.gemini/settings.json` — auth; `~/.gemini/.env` — ključ, korijen servera i Gemini okruženje                                                | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Oba                 |
| `omniroute setup-5dive`    | 5 zarona (flota agenata)              | Ništa pod `$HOME` — ne piše 5dive** auth profil** (`/var/lib/5dive/auth-profiles/<name>/`) preko `5dive agent auth set`; root-only, radi na hostu flote     | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Oba                 |
| `omniroute setup-whycodes` | WhyCodes                              | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); put je `$WHYCODES_HOME/config.toml` ili `~/.whycodes/config.toml`                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                 |
| `omniroute setup-omp`      | Oh moj Pi (`omp`)                     | `~/.omp/agent/models.yml` (`providers.omniroute`, ključ preko env-var NAME) + opciono `modelRoles` spajanje u `~/.omp/agent/config.yml`                     | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Oba                 |
| `omniroute run <target>`   | Runtime launch (generički)            | Ništa — pokreće `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` sa pravim env i args; Qwen i Gemini koriste privremeni izolirani dom | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Oba                 |
| `omniroute launch`         | Claude Code                           | Ništa — stvara `claude` sa ubrizganim `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                           | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Oba                 |
| `omniroute launch <tool>`  | Bilo koji alat koji se može pokrenuti | Ništa u vašoj vlastitoj konfiguraciji: konfiguracija po pokretanju u privatnom privremenom direktoriju, token sesije                                        | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Oba                 |
| `omniroute launch-codex`   | OpenAI Codex CLI                      | Ništa — ne pokreće `codex` sa `omniroute` provajderom ubačenim preko `-c` zastavica                                                                         | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Oba                 |

Napomene o zastavama (provjereno u izvoru komande):

- `--remote <url>` — koristi udaljeni OmniRoute (prevazilazi `--port` i aktivni kontekst). `--api-key <key>` daje vjerodajnice za taj server (podrazumevano je `OMNIROUTE_API_KEY` env var, ili aktivni token konteksta).
- `--only <patterns>` — podnizovi odvojeni zarezima; zadržati samo model IDs koji odgovara (npr. `--only glm,kimi`). Dostupno na `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — štampa tačno ono što bi bilo napisano bez dodirivanja sistema datoteka. Dostupno na svakoj `setup-*` komandi** osim** `setup-cursor` (koji nikada ne piše fajl).
- `--model <id>` — potreban (ili odabran interaktivno) za alate koji nemaju automatsko otkrivanje modela: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ti alati takođe prihvataju `--yes` za neinteraktivno izvođenje (što onda zahteva `--model`). `setup-opencode` uzima `--model` da postavi zadani model najvišeg nivoa. `setup-omp` ima automatsko otkrivanje modela, tako da nije potrebna nikakva zastavica: `--model` pričvršćuje `default` ulogu i `--role <name>=<id[:thinking]>` (ponovljiv ili `--roles-all`) spaja pinove po ulozi u `modelRoles`; `@alias` vrijednosti su navedene u pisanom YAML.
- `--model <id>` na `omniroute run` prati ožičenje manifesta po meti (`bin/cli/cli-manifest.mjs`):** aider** prima `--model openai/<id>`, i** opencode** i** omp** primiti `--model omniroute/<id>` (prefiks se dodaje samo kada ga id već ne nosi);** qwen** i** blizanci** primiti id doslovno;** claude** dobija preko `ANTHROPIC_MODEL`,** guska** preko `GOOSE_MODEL`,** whycodes** preko `-P omniroute -m <id>`, i** kodeks** preko `-c model_providers.omniroute.*` args.**Qwen je jedini cilj pokretanja koji teško zahtijeva `--model`** — `omniroute run qwen` bez njega izlazi iz `2` s eksplicitnom greškom.
- `--port <port>` — lokalni OmniRoute port (zadani `20128`, zanemaruje se kada je `--remote` postavljen). Prisutan na svim `setup-*` i oba pokretača.
- `omniroute run` izlazni kodovi: vlastiti izlazni kod djeteta CLI se prenosi doslovno; `2` = nevažeći argumenti (nepodržani cilj, nedostaje potreban `--model`, čuvar kontejnera); `127` = ciljna binarna datoteka nije u `PATH`; `130`/`143`/`129` kada se lansiranje završi sa `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = drugi neuspjeh pokretanja vremena izvođenja.
- Dva pokretača (`launch`, `launch-codex`) prihvataju `--profile <name>` za odabir profila koji je napisao `setup-claude` / `setup-codex`, plus prolazne argumente za osnovni `claude` / `codex` binarni program.

Interaktivni birač dijele i recepti za postavljanje:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` trenutno delegira testirane recepte za `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` i `omp`. Unosi kataloga samo za IDE, MITM i samo za vodič ostaju eksplicitni `setup-*` /manual tokovi i nisu predstavljeni kao ciljevi za pokretanje.

> `setup-opencode` je** lagani openai kompatibilni** OpenCode integracija. Tu je i bogatija integracija dodataka — `omniroute setup opencode` — koji instalira `@omniroute/opencode-plugin`. To su različite komande; gornja tabela dokumenti `setup-opencode`.
>
> Dodatak dolazi u dva paketa, jedan po OpenCode majoru, jer dva loadera očekuju različite ulazne tačke: `@omniroute/opencode-plugin` za OpenCode v1 i `@omniroute/opencode-plugin-v2` za OpenCode v2. Paket v2 je nov (`0.1.0`) i prati host ugovor koji se još uvijek kreće, tako da čita OpenCode sjemena oblika u nacrt kataloga umjesto da ih pretpostavlja. Instalirajte ga dodavanjem `plugins` unosa u `opencode.json`; `omniroute setup opencode` i dalje instalira v1 paket. Opcije i redoslijed traženja vjerodajnica nalaze se u paketu README.

---

## OpenCode 2.x: postavke kompatibilnosti modela

OpenCode 2.x (provjereno u 2.4.5) čita opcioni `compatibility` blok na svakom modelu. Govori OpenCode o nedoumicama API iza tog modela. `setup-opencode` ne piše ništa. Blok postoji samo u 2.x `providers` mapi. `provider` unos koji `setup-opencode` piše nema `compatibility` polje na svojim modelima, pa dodajte drugog provajdera pod novim ID-om, kao što je `omniroute-compat`.

| Podešavanje                           | Podesite ga za                                                                                       | Šta OmniRoute radi s tim                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modeli razmišljanja kojima je potrebno njihovo obrazloženje poslati nazad, kao što su DeepSeek, Kimi | OpenCode šalje polje obrazloženja na svaku raniju pomoćnu poruku. Ovo također uključuje `requireReasoning`, koji se OpenCode već uključuje za ID-ove DeepSeek modela. OmniRoute zadržava `reasoning_content` na ranijim okretima za pozivanje alata za provajdere kojima je to potrebno.                                                          |
| `supportsPromptCacheKey: true`        | Modeli čiji uzvodno prihvata `prompt_cache_key`                                                      | OpenCode zatim šalje stabilan `prompt_cache_key`. OmniRoute čuva ključ koji je klijent poslao umjesto da pravi vlastiti, koristi ga kao afinitetni ključ kada kombinacija naređuje ciljeve za pogotke iz keša i čuva ga u tijelu OpenAI formata. Ispušta ključ za NVIDIA NIM. Ostavite ga nepodešenim kada uzvodno odbaci nepoznata polja tijela. |

`cacheFormat` nema efekta za Claude modele koje opslužuje OmniRoute u zadanom načinu rada. OmniRoute postavlja sopstvene tačke prekida keša na Claude zahteve i ispušta `cache_control` markere koje OpenCode dodaje, jer na ciljevima Claude formata zadržava klijentske markere samo za Claude Code (i za eksplicitne markere na DigitalOcean ciljevima). Ciljevi koji prihvataju markere u OpenAI formatu, kao što su modeli Bedrock i OpenRouter `anthropic/*`, čuvaju markere svakog klijenta.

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

Koristite ID-ove modela iz `/v1/models`. Odaberite jedan sa `opencode -m omniroute-compat/<model id>`. Pogledajte [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) za kako OmniRoute vraća razloge koje je klijent odbacio.

---

## OpenCode 2.x: Gemini modeli i `google` provajder

OmniRoute služi Gemini generiranju API pod `/v1beta/models/<model>:generateContent` i `:streamGenerateContent`. Nema `/v1beta/interactions` rutu: zahtjev tamo odgovara `404` sa kodom `unknown_route`.

U OpenCode 2.x, `google` provajder može koristiti bilo koji od ova dva APIs. OpenCode bira jedan iz svog kataloga modela, a `baseURL` koji postavite ne mijenja taj izbor. Za model koji katalog označava za Interakcije API, `google` provajder sa `settings.baseURL` postavljenim na OmniRoute poziva rutu koja nedostaje i ne uspijeva sa `404`.

Da biste koristili takav model, nemojte postavljati `baseURL` `google` provajdera. Umjesto toga dodajte OpenAI-kompatibilan provajder, u istom obliku kao `omniroute-compat` u gornjem dijelu: paket `@opencode/ai/providers/openai-compatible` i `baseURL` `http://localhost:20128/v1`. Koristite ID modela iz `/v1/models` i odaberite ga sa `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` već piše OpenAI kompatibilan provajder, tako da nema ovaj problem.

---

## Lokalna upotreba

Sa OmniRoute koji radi na `localhost:20128`, samo pokrenite naredbu za podešavanje za vaš alat. Katalog se preuzima sa lokalnog servera.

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

Pokrenite bez pisanja bilo kakve konfiguracije (samo env-injection):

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

## Daljinsko korištenje

Usmjerite bilo koju naredbu za postavljanje na udaljeni OmniRoute pomoću `--remote` + `--api-key`. Katalog se preuzima sa daljinskog; konfiguracija je napisana na vašoj lokalnoj mašini.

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

Umjesto da svaki put prosljeđujete `--remote`/`--api-key`, prijavite se jednom i pustite** aktivni kontekst** dostavite ih automatski:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Pogledajte [Remote Mode](./REMOTE-MODE.md) za kontekste, opsege i upravljanje tokenima.

---

## Flote agenata 5dive

[5dive](https://5dive.ai) pokreće flotu dugotrajnih agenata za programiranje, pri čemu je svaki od njih
systemd jedinica pod vlastitim Unix korisnikom. To nije CLI za programiranje, pa nema
ničega što bi `omniroute run` trebalo pokrenuti — `5dive` je cilj koji je **samo za konfiguraciju**.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Oba oblika upisuju jedan **autentifikacijski profil** za 5dive, a svako `claude` mjesto vezano za taj
profil zatim komunicira s OmniRouteom. Tri stvari su specifične za ovaj cilj:

- **Pokreće se na hostu flote, kao root.** Glagoli 5dive djeluju na lokalne systemd jedinice
  i direktorij stanja u vlasništvu root korisnika; udaljeni način rada ne postoji. Recept se ponovo
  pokreće kroz `sudo` kada već nije pokrenut kao root (`--no-sudo` to isključuje i ispisuje
  naredbu umjesto toga).
- **Krajnja tačka mora biti `https://`, osim ako je loopback.** API ključ agenta se pri svakom zahtjevu
  šalje na tu URL adresu, a 5dive odbija nešifrovanu krajnju tačku izvan hosta.
  Privatna LAN adresa nije izuzetak.
- **Vlastita postavka modela svakog mjesta ima prednost u odnosu na profil.** Profil sadrži
  `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ali mjesto koje je i dalje vezano za standardni
  ID modela ne uspijeva pri prvom koraku uz poruku _„Postoji problem s odabranim modelom“_.
  Proslijedite `--agent <name>` (može se ponoviti) kako biste vezali i mjesta; recept ispisuje
  naredbu kada to ne uradite.

API ključ se 5diveu prosljeđuje putem **stdin-a** (`--api-key=-`), tako da se nikada ne pojavljuje u
`ps` izlazu.

Usmjeravanje profila na OmniRoute **kombinaciju**, umjesto na jedan model, omogućava prebacivanje između
pružalaca za flotu: kada je primarna krajnja tačka potpuno prestala raditi usred koraka u pokretanju zabilježenom na
[#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), agent je završio
preostale korake koristeći rezervnu opciju, a prekid rada nikada nije bio prikazan korisniku.

---

## Qoder CLI kao prilagođeni provajder (ručno)

Qoder CLI (`qodercli`) može slati svoje zahtjeve na OpenAI-kompatibilnu krajnju tačku koju deklarirate kao prilagođenog dobavljača. Ne postoji `setup-*` naredba niti kartica za nju, tako da sami uređujete datoteku postavki. Ovaj odjeljak govori o Qoder CLI kao klijentu OmniRoute. Qoder provajder kojeg OmniRoute poziva opisan je u [Vodiču za dobavljače](../getting-started/PROVIDERS-GUIDE.md).

Dodajte provajdera u `~/.qoder/settings.json` i zadržite ključeve koji su već tamo:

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

Zatim izvezite ključ i odaberite model sa `-m <provider id>/<model id>`. Dodajte `-p` za jednokratno trčanje:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Koristite OpenAI obrazac sa `/v1`, kao gore. Qoder dodaje `/chat/completions` na putanju `baseUrl`. Vrijednost mora biti HTTP(S) URL bez vjerodajnica, upita ili fragmenta.
- **Ključ.** `apiKey` je neophodan, a klijent preporučuje referencu okruženja kao što je `$OMNIROUTE_API_KEY` tako da ključ ostaje izvan datoteke. Pošaljite ga kao token nosioca (`authType: "bearer"`, zadano).
- **ID dobavljača i ključ modela.** Id (`omniroute` iznad) počinje slovom ili cifrom i sadrži samo slova, cifre, tačku, donju crtu i crticu. `qoder` i `qwen-subscription` su rezervirani. Qoder dijeli `-m` vrijednost na prvom `/`: lijevi dio bira provajdera, a desni dio je id modela, tako da `-m omniroute/glm/glm-5.2` bira model `glm/glm-5.2`.
- **Kontekstni prozor.** Model bez unosa `models` dobija klijentove konzervativne zadane postavke. Navedite svaki model koji koristite i postavite `contextWindow` na njegov `context_length` iz `GET /v1/models`.
- **Zahtjev za račun.** Qoder dozvoljava da se prilagođeni model provajdera pokreće samo za prijavljen nalog koji ima `allow_byok` prekidač funkcija na nivou 2 ili višem. Ostali računi i servisni računi se odbijaju prije nego što bilo koji zahtjev stigne do OmniRoute. Prilagođeni provajderi su također isključeni u `--bare` runovima. Ovo se čita iz izvora klijenta i ne testira se sa živim nalogom.

---

## Osnovne URL konvencije (koji alati žele `/v1`)

OmniRoute izlaže OpenAI površinu na `/v1`, Anthropic površinu u korijenu i izvornu Gemini površinu na `/v1beta`. Svaka integracija je povezana sa formom koju njen alat očekuje (provereno u izvoru komande):

| Integracija                                                                | Baza URL napisana | `/v1`?                                             |
| -------------------------------------------------------------------------- | ----------------- | -------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | root              | Nijedan — Cline ne dodaje `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | root              | Nijedan — Goose ne dodaje stazu                    |
| `setup-aider` (`OPENAI_API_BASE`)                                          | root              | Nijedan — LiteLLM ne dodaje `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | `/v1`             | Da                                                 |
| Crush, ručno rađeni `anthropic` provajder (`base_url`)                     | root              | Nijedan — Crush ne dodaje `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | `/v1`             | Da                                                 |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | root              | Nema — Claude koda dodaje `/v1/messages`           |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | `/v1`             | Da                                                 |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | `/v1`             | Da                                                 |
| `setup-omp` (`providers.omniroute.baseUrl` u `~/.omp/agent/models.yml`)    | `/v1`             | Da                                                 |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | root              | Ne — SDK dodaje `/v1beta/models/…`                 |
| `setup-5dive` (`ANTHROPIC_BASE_URL` u auth profilu)                        | root              | Nema — Claude koda dodaje `/v1/messages`           |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | `/v1`             | Da — WhyCodes postovi `/chat/completions`          |

Napomena: Crush provajder tipa `anthropic` (ili `messages`) ne uklanja `/v1` iz njegovog `base_url`, tako da baza URL koja se završava na `/v1` čini Crush post `/v1/v1/messages`. OmniRoute također služi toj dvostrukoj putanji (prepisan je u `/v1/messages`), ali korijen URL je čista forma. `openai-compat` provajder koji `setup-crush` piše je drugog tipa i čuva `/v1`.

---

## Anthropic format poruka za prilagođene provajdere

Cline, jcode i OpenCode također mogu razgovarati sa OmniRoute u formatu Anthropic poruka. Nijedna `setup-*` naredba ne piše ovaj obrazac, tako da ga postavljate ručno. Dva pravila pokrivaju sve njih:

- **Baza URL mora se završiti na `/v1`.** Ovi klijenti dodaju `/messages` bazi URL, a OmniRoute služi samo `/v1/messages`. Nema golu `/messages` rutu ili prepisivanje, tako da `http://localhost:20128` bez `/v1` ne radi.
- **Pošaljite OmniRoute ključ kao `x-api-key`** zajedno sa `anthropic-version` zaglavljem. Sva tri klijenta šalju oba. `Authorization: Bearer` je također prihvaćen.

| Klijent          | Gdje ga postaviti                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` `anthropic` provajdera (vidi dolje)                              |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, način rada s API ključem ( OAuth prijava ignorira ga) |
| OpenCode 2.4.5   | `options.baseURL` provajdera koji koristi `@ai-sdk/anthropic` (vidi dolje)                            |

**Cline.** `cline auth` odbija `--baseurl` za `anthropic` provajdera, pa upišite osnovni URL u `settings/providers.json` datoteku u Cline direktoriju podataka. Zadržite sve druge provajdere koji su već u datoteci:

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

Za Cline OpenAI-kompatibilna putanja koju je napisao `setup-cline` ostaje zadana. Koristite gornji obrazac samo kada želite format poruka.

**jcode.** U načinu API-ključa jcode objavljuje na `$ANTHROPIC_BASE_URL/messages` sa `x-api-key` i `anthropic-version`. Postavite ključ na način na koji jcode očekuje za Anthropic API ključ ( `ANTHROPIC_API_KEY` varijabla) i stavite ključ OmniRoute tamo. Ako je `ANTHROPIC_AUTH_TOKEN` postavljen, jcode koristi tu vrijednost umjesto toga i šalje je kao `Authorization: Bearer`.

**OpenCode.** Dodajte drugog provajdera pored onog koji `setup-opencode` piše. Zadržite `{env:OMNIROUTE_API_KEY}` referencu tako da ključ ostane izvan datoteke:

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

OpenCode uklanja zadnji `/` iz baze URL i dodaje `/messages`. Ne dodaje `/v1`, pa napišite sami. Odaberite model sa `opencode -m omniroute-anthropic/<model>`.

---

## Održavanje izvornih deps-a na ažuriranju: `--include=optional`

Kada ažurirate pomoću `omniroute update` (nakon potvrde ili sa `--apply`), OmniRoute pokreće instalaciju sa `--include=optional` pečenim u:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ovo je** ne** zastavicu koju prosljeđujete `omniroute update` — uvijek primjenjuje program za ažuriranje. To garantuje da će `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stack) preživjeti ažuriranje čak i ako vaša npm konfiguracija ima `omit=optional` set, koji bi inače tiho ispustio izvorni SQLite drajver i vezivanje OS-keyring-a. Za pregled tačne naredbe bez primjene:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ostale `omniroute update` zastavice (provjerene u izvoru): `--check` (izlaz 1 ako je zastario), `--apply` (instaliraj bez promptovanja), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (vidi dolje).

### Oporavak od neuspjelog ažuriranja: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (podrazumevano isključeno) instalira tačno novu verziju i, ako se ne može dokazati da je zdrava, vraća prethodnu verziju i njene podatke. Dugme za ažuriranje kontrolne table radi isto kada je uključena zastavica funkcije `MANAGED_UPDATE_ROLLBACK_ENABLED` (pogledajte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Sa isključenom opcijom ili zastavicom, `omniroute update` i kontrolna tabla se ponašaju kao i prije.

**Podržano:** globalni npm install na Linux, koji radi kao usluga kojom upravlja CLI (`omniroute serve --daemon`, pid datoteka pod `DATA_DIR/server/`).** Nije podržano** (ažuriranje zadržava današnji tok, sa porukom koja kaže zašto): Docker, Electron, Windows, instalira se iz izvora, supervizor u prvom planu (`omniroute serve` bez `--daemon`) i usluge koje pokreće systemd ili pm2. Podržani host se odbija prije nego što se bilo šta promijeni kada se pokrene drugo upravljano ažuriranje ili kada disk ne može zadržati snimak.

Šta radi, redom:

1. Pre-flight: provjerava gornji rez, instaliranu verziju, servisno okruženje (direktorijum podataka, port, bez TLS) i slobodan prostor na disku.
2. Pokreće odvojeni koordinator koji se pokreće iz kopije izvan stabla paketa, jer `npm install -g` zamjenjuje to stablo. Uzima ekskluzivno zaključavanje i bilježi svoje stanje u `DATA_DIR/managed-update/<operation id>/state.json`.
3. Zaustavlja uslugu, zatim kopira `DATA_DIR` (bez `managed-update/`) i instalirani paket u taj operativni direktorij.
4. Pokreće `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, ponovo pokreće uslugu i čeka do 3 minute na spremnost.
5. Spremnost znači proces koji nije jedan od zaustavljenih, ciljna verzija na disku i `/api/health/ping` koji odgovara 200 (provjerava SQLite). 200 starog procesa se nikad ne računa.
6. Ako to ne uspije, zaustavlja kandidata, pomiče podatke kandidata i neuspješno stablo paketa u stranu (`candidate-data/` i `<package>.failed-<id>`; čuvaju se za dijagnozu, nikada se ne brišu), vraća snimak jednom, pokreće prethodnu verziju i dokazuje da je spremna na isti način.

Rezultat je jedan od `updated`, `rolled-back` (izlaz 1, prethodna verzija se ponovo pokreće), `manual-recovery` (izlaz 1) ili `unsupported`. Nakon `manual-recovery` snimak je sačuvan i komanda ispisuje korake; ukratko: pokrenite `omniroute stop`, pomaknite trenutni `DATA_DIR` sadržaj u stranu (nemojte ga brisati), kopirajte `DATA_DIR/managed-update/<operation id>/data-snapshot/` nazad, ponovo instalirajte prethodnu verziju ako je potrebno (`npm install -g omniroute@<previous>`), zatim `omniroute serve --daemon`. Kopija prethodnog paketa je pored snimka podataka (`previous-package/`). Po uspjehu i pri čistom vraćanju unatrag kopije snimka se uklanjaju; datoteka stanja, dnevnici i sačuvani artefakti greške ostaju.

Ograničenja koje treba znati: usluga ne radi dok se paket zamjenjuje, a kandidat odgovara na stvarni promet tokom perioda spremnosti. U sesiji kontrolne ploče dolazi do kratkog prekida; stranica zadržava posljednju poznatu fazu i čita konačni rezultat po id-u (`GET /api/system/version?operationId=<id>`, auth upravljanja) kada se server vrati.

---

## Google Gemini CLI putem `omniroute run gemini`

Ugovor provjeren u odnosu na `@google/gemini-cli` 0.50.0: CLI poštuje
`GOOGLE_GEMINI_BASE_URL` i šalje `POST /v1beta/models/<model>:generateContent`
(i `:streamGenerateContent?alt=sse`) na tu adresu — upravo na izvorni Gemini
interfejs OmniRoutea (`/v1beta`). `omniroute run gemini` to automatski podešava:

- `GOOGLE_GEMINI_BASE_URL` → aktivni osnovni URL OmniRoutea (korijen, bez `/v1`);
- `GEMINI_API_KEY` → razrijeđena vjerodajnica OmniRoutea (opcija/okruženje/kontekst);
- **privremeni izolovani `GEMINI_CLI_HOME`** čiji `.gemini/settings.json`
  bira autentifikaciju `gemini-api-key`, tako da pohranjena Google OAuth sesija
  (Code Assist) nikada ne nadjača pokretanje usmjereno na OmniRoute — uklanja se
  nakon izlaska;
- **higijena okruženja**: iz okruženja podređenog procesa uklanjaju se
  `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` i `GOOGLE_GENAI_USE_GCA` (koji bi
  preusmjerili autentifikaciju na Vertex/Code Assist), a
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` postavlja se kao dodatna sigurnosna
  mjera — ostala `run` odredišta dobijaju isti tretman za vlastite konfliktne
  varijable;
- ubacivanje `--model <id>` iz `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Gemini zaštita povjerenja u radni prostor i dalje se primjenjuje u bezglavom
režimu — sami proslijedite `--skip-trust` (ili interaktivno označite direktorij
kao pouzdan); pokretač je namjerno ne zaobilazi. Ovaj pokretač se razlikuje od
**ACP registracije** (`src/lib/acp/registry.ts`, `gemini --acp`), koja ostaje
integracija agentskog protokola za `/dashboard/acp-agents`.

---

## Ažurirajte instalirani Antigravity CLI

Na mašini na kojoj pokrećete Antigravity CLI koristite:

```bash
omniroute runtime update-agy
agy --version
```

Naredba pronalazi `agy` na PATH vašeg terminala (`agy.exe` na Windows) i pokreće [izvorni program za ažuriranje](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Program za ažuriranje bira najnovije izdanje i prijavljuje rezultat na vašem terminalu. Potreban mu je mrežni pristup Google i dozvola za pisanje za instalaciju. Postavite `HTTPS_PROXY` u svoj terminal prije pokretanja naredbe ako vaša mreža zahtijeva proxy. Ponovo pokrenite sve aktivne Antigravity sesije nakon što se ažuriranje završi.

---

## DeepSeek pojas (`dsh`) ručno

`omniroute launch deepseek` konfiguriše DeepSeek Harness za jednu sesiju bez dodirivanja vaših datoteka (pogledajte [LAUNCH.md](./LAUNCH.md) ). Da biste umjesto toga koristili trajno podešavanje, sami usmjerite pojas na OmniRoute. Ne postoji `setup-*` naredba niti kartica za nju.

DeepSeek Harness razgovara sa DeepSeek porukama API (format Anthropic poruka) i objavljuje na `<base>/v1/messages`. OmniRoute opslužuje tu rutu.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Koristite OmniRoute root bez `/v1`, kao što je gore navedeno. Uprtač dodaje `/v1/messages`. Ponovo koristi tačan konačni `/v1` segment, tako da `http://127.0.0.1:20128/v1` daje isti URL. Bilo koji drugi prefiks staze ostaje ispred `/v1/messages`: `http://host/api` postavlja na `/api/v1/messages`. Vrijednost mora biti HTTP(S) URL bez vjerodajnica, upita ili fragmenta.
- **Gdje se čita.** Remen čita tu varijablu iz okruženja koje počinje `dsh` ili iz `$DSH_HOME/.env`. `.env` u direktoriju projekta se namjerno zanemaruje.
- **Ključ.** `DEEPSEEK_API_KEY` se šalje kao `x-api-key` zajedno sa `anthropic-version`. OmniRoute prihvata taj par kao API ključ, pa tamo stavite OmniRoute ključ.
- **Lista modela.** Remenat traži `/models` samo na službenom DeepSeek porijeklu. Preko OmniRoute a ne navodi modele, pa navedite one koje želite u `llm-deepseek` unosu `$DSH_HOME/profiles/<profile>/cordis.patch.yml` i ponovo navedite polja koja zadržite:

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

  Zamjena `models` zamjenjuje cijelu listu. ID modela ide u OmniRoute nepromijenjen.

- **ID sesije.** Uprtač šalje svoj ID sesije u `x-deepseek-harness-session-id`. OmniRoute ne čita to zaglavlje, tako da se kačenje naloga po sesiji vraća na prvu poruku razgovora.

---

## Pravo čišćenje dima (uključite se)

Deterministička regresija plana lansiranja radi u CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Za provjeru valjanosti REAL binarnih datoteka na REAL OmniRoute serveru, na `tests/integration/upstream-cli-smoke.int.test.ts` postoji opt-in pojas. Nikada se ne pokreće automatski (svaki podtest se preskače osim ako `RUN_CLI_SMOKE=1`), prosljeđuje vjerodajnice env-var NAME (nikad po vrijednosti), rediguje nizove u obliku ključa iz bilo kojeg snimljenog izlaza, preskače ciljeve čija binarna datoteka nije instalirana i klasifikuje greške kao auth / upstream / config umjesto golog logičkog:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opciono: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` ograničava sweep; `OMNIROUTE_SMOKE_TIMEOUT_MS` poništava vremensko ograničenje od 120 sekundi po cilju.

---

## Isključite, ponovo spojite ili deinstalirajte

`omniroute config disconnect <tool>` uzima OmniRoute iz Claude koda (`claude`) ili Codex (`codex`). Kada postoji rezervna kopija od prije OmniRoute, ona vraća vrijednosti koje su te postavke imale tamo. Codex `OPENAI_API_KEY` u `~/.codex/auth.json` je izuzetak: samo se uklanja, nikada ne vraća, pa vratite svoj vlastiti ključ ako ga imate. `omniroute config reconnect <tool>` kopira OmniRoute postavke natrag iz najnovije sigurnosne kopije napravljene dok je alatka bila povezana. Oba rada sa OmniRoute su zaustavljena: uređuju vlastite datoteke alata i ponovo koriste sigurnosne kopije u `<DATA_DIR>/backups/<tool>/`. Pogledajte [Kada je sam OmniRoute nedostupan](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude kod se računa kao povezan sa OmniRoute kada je njegov `env.ANTHROPIC_BASE_URL` adresa lokalnog hosta na OmniRoute portu, ili je URL OmniRoute sam tamo napisao: kontrolna tabla Apply i `omniroute config set claude` snimaju svaki URL koji zapišu u `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Svaki drugi URL je vaš vlastiti provajder, kojeg `disconnect` vraća i `reconnect` zamjenjuje. Kartica kontrolne table koristi isti test. Daljinski ili tunelski URL koji ste ručno upisali u `settings.json` računa se kada ga primijenite iz OmniRoute.

`omniroute uninstall` uklanja globalni npm paket i čuva direktorij podataka. `omniroute uninstall --full` također briše direktorij podataka, nakon kopiranja rezervnih kopija konfiguracije klijenta iz njega. Pogledajte [Vodič za deinstalaciju](./UNINSTALL.md).

## Vidi također

- [Claude konfiguracija koda](./CLAUDE-CODE-CONFIGURATION.md) — dublji Claude kod
- [Codex CLI konfiguracija](./CODEX-CLI-CONFIGURATION.md) — jednokratna `[model_providers.omniroute]` osnovna postavka
- [Remote Mode](./REMOTE-MODE.md) — konteksti, tokeni za pristup, upravljanje udaljenim serverom
- [CLI Tools upućuje na](../reference/CLI-TOOLS.md) — pun katalog podržanih alata + kontrolne ploče
- [Vodič za postavljanje](./SETUP_GUIDE.md) — metode instalacije i prvo pokretanje
- [Afinitet sesije](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` čuva jedan nalog po sesiji za bilo kog provajdera, uključujući Qoder; zadani `0` ga izostavlja
- [Vodič za deinstalaciju](./UNINSTALL.md) — vratite konfiguraciju klijenta i uklonite OmniRoute
