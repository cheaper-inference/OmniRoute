# CLI Integrations (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Za dijeljeni izvršni manifest, ograničena podređena okruženja i trajno postavljanje Gemini, pogledajte [CLI launch contracts](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute isporučuje obitelj `setup-*` naredbi koje konfiguriraju kodiranje CLI (Codex, Claude Code, OpenCode, Cline, …) da koristi OmniRoute kao svoj backend — tako da alat razgovara s** jedan** endpoint i OmniRoute rute do pravog pružatelja usluga s automatskim vraćanjem. Naredbe za postavljanje koriste vaš aktivni lokalni ili udaljeni OmniRoute kontekst i konfiguriraju alat na** tvoje** stroj. Recepti temeljeni na katalogu dohvaćaju modele s poslužitelja; recepti s jednim modelom prihvaćaju `--model` ili traže model ID. Ključ API referencira varijabla okruženja gdje god ga alat podržava. Naredbe koje održavaju datoteku lokalne okoline alata navedene su u nastavku.

Katalog i naredbe za automatizaciju pokrivaju različite skupove alata:

| Površinski                     | Računati | Što znači                                                                              |
| ------------------------------ | -------- | -------------------------------------------------------------------------------------- |
| Katalog alata                  | 39       | Dokumentirani alati i agenti za kodiranje, uključujući ručne i IDE integracije         |
| `omniroute run <target>`       | 8        | Pokrenite adaptere koji opskrbljuju ciljnu krajnju točku, vjerodajnice i model         |
| `omniroute configure <target>` | 12       | Interaktivni konfiguracijski recepti podržani `setup-*` naredbama                      |
| `setup-*` naredbe              | 16       | Registrirane naredbe za postavljanje, uključujući postavljanje guided/manual uređivača |

Brojevi odražavaju [manifest alata](../../config/cli-tools-manifest.json) i [registar naredbi](../../bin/cli/commands/registry.mjs) 2026-11-17. Kataloški unos ne podrazumijeva adapter za pokretanje. Pogledajte [katalog CLI alata](../reference/CLI-TOOLS.md) za potpuni popis.

Postoji i generički pokretač — `omniroute run <target>` — koji pokreće `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` ili `omp` s umetnutim pravim env-om, bez pisanja bilo kakve konfiguracije. Ciljevi i njihovi aliasi dolaze iz kanonskog manifesta `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), a `omniroute completion` nudi iste ciljne riječi izvedene iz manifesta. `omniroute launch <tool>` pokreće podržani alat za kodiranje s tokenom za sesiju pokretanja i popisom modela izgrađenim od pružatelja usluga koje ste povezali, i automatski pokreće lokalni pristupnik kada se nijedan ne pokrene (pogledajte [LAUNCH.md](./LAUNCH.md) ). Naslijeđeni pokretači po alatima — `omniroute launch` bez naziva alata (Claude Code) i `omniroute launch-codex` (Codex) — ostaju dostupni.

Uključivanje pružatelja dostupno je iz istog local/remote konteksta. API-first naredbe u nastavku drže autentifikaciju upravljanja odvojenom od vjerodajnica pružatelja usluga i nikada ne ispisuju vjerodajnice u strukturiranom izlazu:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Za skripte, preferirajte `--credential-stdin` ili `--credential-env`; `--credential` se zadržava za kontroliranu lokalnu upotrebu. `providers remove` zahtijeva `--yes` na neinteraktivnom terminalu, a svih pet naredbi poštuju aktivni kontekst ili globalne opcije `--base-url`/`--api-key`.

Selektori pružatelja usluga odbijaju dvosmislene ID prefikse, imena ili imena pružatelja usluga; koristite punu vezu ID kada se nekoliko veza podudara. Naredbe za stvaranje i uređivanje vraćaju spremljenu vezu, a uklanjanje potvrđuje da više nije čitljiva. Uvozom se preskače postojeći provider/name par. Uvezeni unosi ne mogu nadjačati krajnju točku upravljanja, kontekst ili vjerodajnice za upravljanje dostavljene CLI.

Za jednokratnu, rukom pisanu osnovnu postavku dviju najbogatijih integracija, pogledajte detaljna istraživanja po alatu:

- [Claude Code konfiguracija](./CLAUDE-CODE-CONFIGURATION.md)
- [konfiguracija Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — upravljajte daljinskim OmniRoute (VPS / Tailnet) s vašeg prijenosnog računala
- [VS kod Copilot Chat](./VSCODE-COPILOT.md) — proširenje OmniCopilot ; također može pokrenuti ove `setup-*` naredbe za vas iz uređivača

---

## Glavni stol

Svaka zapovijed poštuje** aktivni kontekst** (postavljeno pomoću `omniroute connect`, pogledajte [Remote Mode](./REMOTE-MODE.md) ) ili eksplicitne `--remote <url> --api-key <key>` zastavice. "Lokalno nasuprot udaljenom" u nastavku znači: bez oznaka cilja `http://localhost:20128`; sa `--remote` (ili aktivnim daljinskim kontekstom) konfigurira taj poslužitelj kao pozadinu i piše konfiguraciju lokalno. Recepti temeljeni na katalogu također dohvaćaju modele s tog poslužitelja.

| Naredba                    | Alat                                       | Što piše                                                                                                                                                      | Ključne zastavice                                                                                                                          | Lokalno vs udaljeno |
| -------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                           | `~/.codex/<name>.config.toml` — jedan profil po kompatibilnom tekstualnom modelu (`codex --profile <name>`)                                                   | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Oba                 |
| `omniroute setup-claude`   | Claude Code                                | `~/.claude/profiles/<name>/settings.json` — jedan profil po odgovarajućem modelu (`CLAUDE_CONFIG_DIR`)                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Oba                 |
| `omniroute setup-opencode` | OpenCode (openai kompatibilan)             | `~/.config/opencode/opencode.json` — `omniroute` pružatelj uz svaki kataloški model (`opencode -m omniroute/<model>`)                                         | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Oba                 |
| `omniroute setup-cline`    | Cline                                      | `~/.cline/data/{globalState,secrets}.json` ( način rada CLI ) + ispisuje postavke ekstenzije VS koda                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Oba                 |
| `omniroute setup-kilo`     | Šifra kilograma                            | `~/.local/share/kilo/auth.json` (CLI) + spaja `kilocode.*` u VS Kod `settings.json` ako postoji                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Oba                 |
| `omniroute setup-continue` | Nastavi / `cn` CLI                         | `~/.continue/config.yaml` — `provider: openai` modeli, ključ preko `${{ secrets.OMNIROUTE_API_KEY }}`                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oba                 |
| `omniroute setup-cursor`   | Cursor                                     | Ništa — ne ispisuje korake unutar aplikacije (Cursor konfiguracija je neprozirna SQLite)                                                                      | `--remote` `--api-key` `--only` `--port`                                                                                                   | Oba                 |
| `omniroute setup-roo`      | Rooov kod                                  | `~/.omniroute/roo-settings.json` (uvoz dokumenta) + postavlja `roo-cline.autoImportSettingsPath` ako postoji VS kod `settings.json`                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Oba                 |
| `omniroute setup-crush`    | Crush                                      | `~/.config/crush/crush.json` — `openai-compat` pružatelj, ključ preko `$OMNIROUTE_API_KEY`                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oba                 |
| `omniroute setup-zed`      | Zed                                        | `~/.config/zed/settings.json` — `openai_compatible.omniroute` pružatelj (≤ 25 modeli s mogućnostima alata), ključ preko `$OMNIROUTE_API_KEY`                  | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Oba                 |
| `omniroute setup-goose`    | Guska                                      | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + ispisuje env recept                                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                 |
| `omniroute setup-aider`    | Aider                                      | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + ispisuje env recept                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                 |
| `omniroute setup-qwen`     | Qwen kod                                   | `~/.qwen/settings.json` — V4 `modelProviders.openai` + `OMNIROUTE_API_KEY` u `~/.qwen/.env`                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Oba                 |
| `omniroute setup-gemini`   | Gemini CLI (nativni Gemini API)            | `~/.gemini/settings.json` — auth izbor i model; `~/.gemini/.env` — ključ, korijen poslužitelja i Gemini okruženje                                             | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Oba                 |
| `omniroute setup-5dive`    | 5dive (agentska flota)                     | Ništa pod `$HOME` — ne piše 5dive** autentičan profil** (`/var/lib/5dive/auth-profiles/<name>/`) preko `5dive agent auth set`; samo root, radi na hostu flote | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Oba                 |
| `omniroute setup-whycodes` | WhyCodes                                   | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); put je `$WHYCODES_HOME/config.toml` ili `~/.whycodes/config.toml`                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                 |
| `omniroute setup-omp`      | Oh moj Pi (`omp`)                          | `~/.omp/agent/models.yml` (`providers.omniroute`, ključ preko env-var NAME) + izborno `modelRoles` spajanje u `~/.omp/agent/config.yml`                       | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Oba                 |
| `omniroute run <target>`   | Pokretanje u vrijeme izvođenja (generički) | Ništa — stvara `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` s pravim env i args; Qwen i Gemini koriste privremeni izolirani dom     | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Oba                 |
| `omniroute launch`         | Claude Code                                | Ništa — ne stvara `claude` s umetnutim `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                            | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Oba                 |
| `omniroute launch <tool>`  | Bilo koji alat koji se može pokrenuti      | Ništa u vašoj vlastitoj konfiguraciji: konfiguracija po pokretanju u privatnom privremenom direktoriju, token sesije                                          | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Oba                 |
| `omniroute launch-codex`   | OpenAI Codex CLI                           | Ništa — ne stvara `codex` sa `omniroute` pružateljem ubačenim putem `-c` oznaka                                                                               | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Oba                 |

Napomene o zastavicama (provjereno u izvoru naredbe):

- `--remote <url>` — koristi udaljeni OmniRoute (nadjačava `--port` i aktivni kontekst). `--api-key <key>` daje vjerodajnicu za taj poslužitelj (zadano je `OMNIROUTE_API_KEY` env var ili token aktivnog konteksta).
- `--only <patterns>` — podnizovi odvojeni zarezima; zadržati samo model IDs koji odgovara (npr. `--only glm,kimi`). Dostupno na `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — ispisuje točno ono što bi bilo napisano bez diranja datotečnog sustava. Dostupno na svakoj `setup-*` naredbi** osim** `setup-cursor` (koji nikada ne piše datoteku).
- `--model <id>` — potreban (ili odabran interaktivno) za alate koji nemaju automatsko otkrivanje modela: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ti alati također prihvaćaju `--yes` za neinteraktivna izvođenja (što onda zahtijeva `--model`). `setup-opencode` uzima `--model` za postavljanje zadanog modela najviše razine. `setup-omp` ima automatsko otkrivanje modela, tako da nije potrebna zastavica: `--model` zakači `default` ulogu, a `--role <name>=<id[:thinking]>` (ponovljivi, ili `--roles-all`) spaja pribadače po ulogama u `modelRoles`; `@alias` vrijednosti navedene su u pisanom YAML.
- `--model <id>` na `omniroute run` slijedi ožičenje manifesta po cilju (`bin/cli/cli-manifest.mjs`):** pomagač** prima `--model openai/<id>`, i** otvoreni kod** i** omp** primanje `--model omniroute/<id>` (prefiks se dodaje samo kada ga ID već ne nosi);** qwen** i** Blizanci** primiti id doslovno;** Claude** dobiva preko `ANTHROPIC_MODEL`,** guska** putem `GOOSE_MODEL`,** zaštokodovi** preko `-P omniroute -m <id>`, i** kodeks** preko `-c model_providers.omniroute.*` args.**Qwen je jedini run target koji teško zahtijeva `--model`** — `omniroute run qwen` bez njega izlazi iz `2` s eksplicitnom greškom.
- `--port <port>` — lokalni OmniRoute port (zadani `20128`, zanemaruje se kada je postavljen `--remote` ). Prisutan na svim `setup-*` i oba pokretača.
- `omniroute run` izlazni kodovi: vlastiti izlazni kod djeteta CLI prenosi se doslovno; `2` = nevažeći argumenti (nepodržani cilj, nedostaje potreban `--model`, čuvar spremnika); `127` = ciljna binarna datoteka nije u `PATH`; `130`/`143`/`129` kada je pokretanje završilo `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = drugi neuspjeh pokretanja vremena izvođenja.
- Dva pokretača (`launch`, `launch-codex`) prihvaćaju `--profile <name>` za odabir profila koji je napisao `setup-claude` / `setup-codex`, plus prolazne argumente za temeljnu `claude` / `codex` binarnu datoteku.

Interaktivni birač također dijele recepti za postavljanje:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` trenutno delegira testirane recepte za `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` i `omp`. IDE-only, MITM i guide-only kataloški unosi ostaju eksplicitni `setup-*` /manual tokovi i ne predstavljaju se kao ciljevi za pokretanje.

> `setup-opencode` je** lagani openai kompatibilan** OpenCode integracija. Tu je i bogatija integracija dodatka — `omniroute setup opencode` — koji instalira `@omniroute/opencode-plugin`. To su različite naredbe; tablica iznad dokumenata `setup-opencode`.
>
> Dodatak dolazi u dva paketa, jedan za OpenCode major, jer dva učitavača očekuju različite ulazne točke: `@omniroute/opencode-plugin` za OpenCode v1 i `@omniroute/opencode-plugin-v2` za OpenCode v2. Paket v2 je nov (`0.1.0`) i slijedi ugovor o hostu koji se još uvijek kreće, tako da čita OpenCode sjemenke oblika u nacrtu kataloga umjesto da ga preuzima. Instalirajte ga dodavanjem `plugins` unosa u `opencode.json`; `omniroute setup opencode` i dalje instalira paket v1. Opcije i redoslijed pretraživanja vjerodajnica nalaze se u paketu README.

---

## OpenCode 2.x: postavke kompatibilnosti modela

OpenCode 2.x (provjereno na 2.4.5) čita izborni `compatibility` blok na svakom modelu. Govori OpenCode u o neobičnostima API iza tog modela. `setup-opencode` ne piše nijedan. Blok postoji samo u 2.x `providers` mapi. `provider` unos koji `setup-opencode` piše nema `compatibility` polje na svojim modelima, pa dodajte drugog pružatelja pod novim ID-om, kao što je `omniroute-compat`.

| Postavka                              | Postavite za                                                                                 | Što OmniRoute radi s tim                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modeli razmišljanja kojima je potrebno rezoniranje poslati natrag, kao što su DeepSeek, Kimi | OpenCode šalje polje obrazloženja na svaku raniju poruku pomoćnika. Ovo također uključuje `requireReasoning`, koji OpenCode već uključuje za ID-ove DeepSeek modela. OmniRoute zadržava `reasoning_content` na ranijim obracanjima poziva alata za pružatelje usluga kojima je to potrebno.                                                        |
| `supportsPromptCacheKey: true`        | Modeli čiji uzvodno prihvaća `prompt_cache_key`                                              | OpenCode zatim šalje stabilan `prompt_cache_key`. OmniRoute čuva ključ koji je klijent poslao umjesto da napravi vlastiti, koristi ga kao ključ afiniteta kada kombinacija naređuje ciljeve za predmemoriju i čuva ga u tijelu OpenAI-formata. Ispušta ključ za NVIDIA NIM. Ostavite ga nepostavljenim kada uzvodno odbije nepoznata polja tijela. |

`cacheFormat` nema učinka za Claude modele koje poslužuje OmniRoute u zadanom načinu rada. OmniRoute postavlja svoje prijelomne točke predmemorije na Claude zahtjeve i ispušta `cache_control` markere koje OpenCode dodaje, jer na ciljevima Claude-formata zadržava klijentske oznake samo za Claude Code (i za eksplicitne markere na DigitalOcean ciljevima). Ciljevi koji prihvaćaju markere OpenAI-formata, kao što su modeli Bedrock i OpenRouter `anthropic/*`, čuvaju markere svakog klijenta.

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

Koristite ID modele iz `/v1/models`. Odaberite jedan pomoću `opencode -m omniroute-compat/<model id>`. Pogledajte [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) za informacije o tome kako OmniRoute vraća razmišljanje koje klijent ispusti.

---

## OpenCode 2.x: Gemini modeli i `google` pružatelj

OmniRoute služi Gemini generiranju API pod `/v1beta/models/<model>:generateContent` i `:streamGenerateContent`. Nema `/v1beta/interactions` rutu: tamošnji zahtjev odgovara `404` kodom `unknown_route`.

U OpenCode 2.x, `google` pružatelj može koristiti bilo koji od ova dva APIs. OpenCode odabire jedan iz svog kataloga modela, a `baseURL` koji postavite ne mijenja taj izbor. Za model koji katalog označava za Interakcije API, `google` pružatelj s `settings.baseURL` postavljenim na OmniRoute poziva rutu koja nedostaje i ne uspijeva s `404`.

Da biste koristili takav model, nemojte postavljati `baseURL` pružatelja usluga `google`. Umjesto toga dodajte dobavljača kompatibilnog s OpenAI-om, u istom obliku kao `omniroute-compat` u gornjem odjeljku: paket `@opencode/ai/providers/openai-compatible` i `baseURL` `http://localhost:20128/v1`. Upotrijebite ID modela iz `/v1/models` i odaberite ga pomoću `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` već piše pružatelja koji je kompatibilan s OpenAI-om, tako da nema ovaj problem.

---

## Lokalna uporaba

Kada OmniRoute radi na `localhost:20128`, samo pokrenite naredbu za postavljanje za svoj alat. Katalog se dohvaća s lokalnog poslužitelja.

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

Pokreni bez pisanja bilo kakve konfiguracije (samo env-injection):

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

Usmjerite bilo koju naredbu za postavljanje na udaljeni OmniRoute s `--remote` + `--api-key`. Katalog se dohvaća s daljinskog upravljača; konfiguracija je napisana na vašem lokalnom računalu.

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

Umjesto da svaki put prođete `--remote`/`--api-key`, prijavite se jednom i pustite** aktivni kontekst** dostaviti ih automatski:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Pogledajte [Remote Mode](./REMOTE-MODE.md) za kontekste, opsege i upravljanje tokenima.

---

## 5flote ronilačkih agenata

[5dive](https://5dive.ai) vodi flotu dugotrajnih agenata za kodiranje, od kojih je svaki systemd jedinica pod vlastitim Unix korisnikom. To nije samo CLI kodiranje, tako da `omniroute run` nema ništa za pokretanje — `5dive` je** samo za konfiguriranje** cilj.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Oba oblika pišu jedan 5dive** autentičan profil** , a svako `claude` mjesto povezano s tim profilom tada razgovara sa OmniRoute. Tri su stvari specifične za ovaj cilj:

- **Radi na hostu flote, kao root.** 5dive glagoli djeluju na lokalne sistemske jedinice i korijenski direktorij stanja; nema daljinskog načina rada. Recept se ponovno izvršava kroz `sudo` kada već nije root (`--no-sudo` to isključuje i umjesto toga ispisuje naredbu).
- **Krajnja točka mora biti `https://` osim ako nije povratna petlja.** Agentov API ključ pokreće taj URL na svakom zahtjevu, a 5dive odbija otvorenu krajnju točku izvan okvira. Privatna LAN adresa nije iznimka.
- **Vlastita igla modela svakog sjedala nadmašuje profil.** Profil nosi `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ali sjedalo koje je još uvijek prikvačeno na ID standardnog modela ne uspijeva prvi put s _"Postoji problem s odabranim modelom"_. Prijeđite `--agent <name>` (ponovljivo) da također pričvrstite sjedala; recept ispisuje naredbu kada vi to ne učinite.

Ključ API predaje se 5dive on** stdin** (`--api-key=-`), tako da se nikada ne pojavljuje u `ps` izlazu.

Usmjeravanje profila na OmniRoute** kombinirani** a ne jedan model je ono što dobiva failover davatelja flote: kada je primarna krajnja točka pala usred zaokreta u vožnji zabilježenoj na [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), agent je završio svoje preostale korake na zamjeni i nikada nije otkrio prekid.

---

## Qoder CLI kao prilagođeni pružatelj (ručno)

Qoder CLI (`qodercli`) može slati svoje zahtjeve OpenAI-kompatibilnoj krajnjoj točki koju deklarirate kao prilagođenog pružatelja usluga. Ne postoji naredba `setup-*` niti kartica nadzorne ploče za to, tako da sami uređujete datoteku postavki. Ovaj odjeljak govori o Qoder CLI kao klijentu OmniRoute. Qoder pružatelj usluga kojeg OmniRoute poziva opisan je u [Vodiču za pružatelje usluga](../getting-started/PROVIDERS-GUIDE.md).

Dodajte pružatelja usluga u `~/.qoder/settings.json` i zadržite ključeve koji su već tamo:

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

Zatim izvezite ključ i odaberite model pomoću `-m <provider id>/<model id>`. Dodajte `-p` za trčanje s jednim udarcem:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Baza URL.** Koristite OpenAI obrazac sa `/v1`, kao gore. Qoder dodaje `/chat/completions` putanji `baseUrl`. Vrijednost mora biti HTTP(S) URL bez vjerodajnica, upita ili fragmenta.
- **Ključ.** `apiKey` je potreban, a klijent preporučuje referencu okruženja kao što je `$OMNIROUTE_API_KEY` tako da ključ ostane izvan datoteke. Pošaljite ga kao token nositelja (`authType: "bearer"`, zadano).
- **ID davatelja i ključ modela.** Id (`omniroute` gore) počinje slovom ili znamenkom i sadrži samo slova, znamenke, točku, podvlaku i crticu. `qoder` i `qwen-subscription` su rezervirani. Qoder dijeli `-m` vrijednost na prvom `/`: lijevi dio odabire pružatelja usluga, a desni dio je ID modela, tako da `-m omniroute/glm/glm-5.2` odabire model `glm/glm-5.2`.
- **Kontekstni prozor.** Model bez `models` unosa dobiva konzervativne zadane postavke klijenta. Navedite svaki model koji koristite i postavite `contextWindow` na njegov `context_length` iz `GET /v1/models`.
- **Zahtjev za račun.** Qoder omogućuje prilagođeni model pružatelja usluga samo za prijavljen račun koji ima prekidač značajke `allow_byok` na razini 2 ili višoj. Ostali računi i računi usluga odbijaju se prije nego što bilo koji zahtjev stigne do OmniRoute. Prilagođeni pružatelji također su isključeni u `--bare` izvođenjima. Ovo se čita iz izvora klijenta i ne testira se s računom uživo.

---

## Osnovne URL konvencije (koji alati žele `/v1`)

OmniRoute izlaže OpenAI površinu na `/v1`, Anthropic površinu na korijenu i nativnu Gemini površinu na `/v1beta`. Svaka integracija povezana je s oblikom koji njen alat očekuje (potvrđeno u izvoru naredbe):

| Integracija                                                                | Napisana baza URL | `/v1`?                                        |
| -------------------------------------------------------------------------- | ----------------- | --------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | korijen           | Nema — Cline dodaje `/v1/chat/completions`    |
| `setup-goose` (`OPENAI_HOST`)                                              | korijen           | Nijedan — Goose ne dodaje stazu               |
| `setup-aider` (`OPENAI_API_BASE`)                                          | korijen           | Nema — LiteLLM dodaje `/v1/chat/completions`  |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | sa `/v1`          | Da                                            |
| Crush, ručno izrađen `anthropic` pružatelj (`base_url`)                    | korijen           | Nema — Crush dodaje `/v1/messages`            |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | sa `/v1`          | Da                                            |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | korijen           | Nema — Claude koda koji dodaje `/v1/messages` |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | sa `/v1`          | Da                                            |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | sa `/v1`          | Da                                            |
| `setup-omp` (`providers.omniroute.baseUrl` u `~/.omp/agent/models.yml`)    | sa `/v1`          | Da                                            |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | korijen           | Nema — SDK dodaje `/v1beta/models/…`          |
| `setup-5dive` (`ANTHROPIC_BASE_URL` u profilu autentifikacije)             | korijen           | Nema — Claude koda koji dodaje `/v1/messages` |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | sa `/v1`          | Da — WhyCodes objavljuje `/chat/completions`  |

Crush napomena: Crush pružatelj tipa `anthropic` (ili `messages`) ne odvaja `/v1` od svog `base_url`, tako da osnovni URL koji završava na `/v1` čini Crush post `/v1/v1/messages`. OmniRoute služi i toj dvostrukoj stazi (prepisuje se u `/v1/messages`), ali korijen URL je čisti oblik. `openai-compat` pružatelj koji `setup-crush` piše je različite vrste i zadržava `/v1`.

---

## Anthropic format poruka za prilagođene pružatelje usluga

Cline, jcode i OpenCode također mogu razgovarati sa OmniRoute u formatu Anthropic poruke. Nijedna `setup-*` naredba ne piše ovaj obrazac, pa ga postavljate ručno. Dva pravila pokrivaju sve njih:

- **Osnova URL mora završavati na `/v1`.** Ovi klijenti dodaju `/messages` bazi URL, a OmniRoute služi samo `/v1/messages`. Nema gole `/messages` rute ili prepisivanja, tako da `http://localhost:20128` bez `/v1` ne radi.
- **Pošalji OmniRoute ključ kao `x-api-key`** zajedno sa `anthropic-version` zaglavljem. Sva tri klijenta šalju oba. `Authorization: Bearer` je također prihvaćen.

| Klijent          | Gdje ga postaviti                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` pružatelja usluge `anthropic` (pogledajte dolje)           |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, način API-ključa ( OAuth prijava ga zanemaruje) |
| OpenCode 2.4.5   | `options.baseURL` pružatelja usluga koji koristi `@ai-sdk/anthropic` (pogledajte dolje)         |

**Cline.** `cline auth` odbija `--baseurl` za `anthropic` provajdera, pa zapišite osnovni URL u `settings/providers.json` datoteku u Cline direktoriju podataka. Zadržite sve druge pružatelje koji su već u datoteci:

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

Za Cline OpenAI-kompatibilna staza koju je napisao `setup-cline` ostaje zadana. Koristite gornji obrazac samo kada želite format poruka.

**jcode.** U načinu API-ključa jcode objavljuje na `$ANTHROPIC_BASE_URL/messages` sa `x-api-key` i `anthropic-version`. Postavite ključ onako kako jcode očekuje za Anthropic API ključ ( `ANTHROPIC_API_KEY` varijabla) i tamo stavite OmniRoute ključ. Ako je `ANTHROPIC_AUTH_TOKEN` postavljen, jcode umjesto toga koristi tu vrijednost i šalje je kao `Authorization: Bearer`.

**OpenCode.** Dodajte drugog pružatelja pored onog kojeg piše `setup-opencode`. Zadržite `{env:OMNIROUTE_API_KEY}` referencu tako da ključ ostane izvan datoteke:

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

OpenCode uklanja `/` na kraju od baze URL i dodaje `/messages`. Ne dodaje `/v1`, pa napišite sami. Odaberite model pomoću `opencode -m omniroute-anthropic/<model>`.

---

## Održavanje izvornih podataka na ažuriranju: `--include=optional`

Kada ažurirate pomoću `omniroute update` (nakon potvrde ili pomoću `--apply`), OmniRoute pokreće instalaciju pomoću `--include=optional` baked in:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ovo je** ne** zastavu koju prosljeđujete `omniroute update` — uvijek je primjenjuje program za ažuriranje. Jamči da će `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stog) preživjeti ažuriranje čak i ako vaša npm konfiguracija ima postavljen `omit=optional`, koji bi inače tiho ispustio izvorni SQLite upravljački program i vezanje OS-ključeva. Za pregled točne naredbe bez primjene:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Druge `omniroute update` oznake (provjerene u izvoru): `--check` (izlaz 1 ako je zastario), `--apply` (instaliraj bez upita), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (pogledajte dolje).

### Oporavak od neuspješnog ažuriranja: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (isključeno prema zadanim postavkama) instalira točno novu verziju i, ako se ne može dokazati da je ispravna, vraća prethodnu verziju i njezine podatke. Gumb za ažuriranje nadzorne ploče čini isto kada je uključena zastavica značajke `MANAGED_UPDATE_ROLLBACK_ENABLED` (pogledajte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). S isključenom opcijom ili zastavicom, `omniroute update` i nadzorna ploča ponašaju se točno kao prije.

**Podržano:** globalni npm install na Linux, koji radi kao usluga kojom upravlja CLI (`omniroute serve --daemon`, pid datoteka pod `DATA_DIR/server/`).** Nije podržano** (ažuriranje zadržava današnji tijek, s porukom koja govori zašto): Docker, Electron, Windows, instalacije iz izvora, nadzornik u prvom planu (`omniroute serve` bez `--daemon`) i usluge koje pokreće systemd ili pm2. Podržani host se odbija prije nego što se bilo što promijeni kada se izvodi drugo upravljano ažuriranje ili kada disk ne može zadržati snimku.

Što radi, redom:

1. Pre-flight: provjerava gornji rez, instaliranu verziju, okruženje usluge (imenik podataka, port, bez TLS) i slobodan prostor na disku.
2. Pokreće odvojeni koordinator koji se pokreće iz kopije izvan stabla paketa, jer `npm install -g` zamjenjuje to stablo. Potrebno je ekskluzivno zaključavanje i bilježi svoje stanje u `DATA_DIR/managed-update/<operation id>/state.json`.
3. Zaustavlja uslugu, zatim kopira `DATA_DIR` (bez `managed-update/`) i instalirani paket u taj radni direktorij.
4. Pokreće `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, ponovno pokreće uslugu i čeka do 3 minute da bude spremna.
5. Spremnost znači proces koji nije jedan od zaustavljenih, ciljnu verziju na disku i `/api/health/ping` koji odgovara 200 (provjerava SQLite). 200 starog procesa nikada se ne računa.
6. Ako to ne uspije, zaustavlja kandidata, pomiče kandidatove podatke i stablo neuspjelog paketa u stranu (`candidate-data/` i `<package>.failed-<id>`; čuvaju se za dijagnozu, nikada se ne brišu), jednom vraća snimku, pokreće prethodnu verziju i dokazuje da je spremna na isti način.

Rezultat je jedan od `updated`, `rolled-back` (izlaz 1, prethodna verzija ponovno radi), `manual-recovery` (izlaz 1) ili `unsupported`. Nakon `manual-recovery` snimka se čuva i naredba ispisuje korake; ukratko: pokrenite `omniroute stop`, pomaknite trenutni sadržaj `DATA_DIR` u stranu (nemojte ih brisati), kopirajte `DATA_DIR/managed-update/<operation id>/data-snapshot/` natrag, ponovno instalirajte prethodnu verziju ako je potrebno (`npm install -g omniroute@<previous>`), zatim `omniroute serve --daemon`. Kopija prethodnog paketa nalazi se pored snimke podataka (`previous-package/`). Nakon uspjeha i pri čistom vraćanju, kopije snimke se uklanjaju; datoteka stanja, dnevnici i sačuvani artefakti kvarova ostaju.

Ograničenja koja treba znati: usluga ne radi dok se paket mijenja, a kandidat odgovara na stvarni promet tijekom prozora spremnosti. U sesiji nadzorne ploče dolazi do kratkog prekida; stranica čuva posljednju poznatu fazu i čita konačni rezultat prema id-u (`GET /api/system/version?operationId=<id>`, auth upravljanja) nakon što se poslužitelj vrati.

---

## Google Gemini CLI putem `omniroute run gemini`

Ugovor provjeren za `@google/gemini-cli` 0.50.0: CLI poštuje
`GOOGLE_GEMINI_BASE_URL` i šalje `POST /v1beta/models/<model>:generateContent`
(i `:streamGenerateContent?alt=sse`) na njega — točno OmniRouteovo izvorno
Gemini sučelje (`/v1beta`). `omniroute run gemini` to automatski povezuje:

- `GOOGLE_GEMINI_BASE_URL` → aktivni OmniRoute osnovni URL (korijen, bez `/v1`);
- `GEMINI_API_KEY` → razriješena OmniRoute vjerodajnica (opcija/env/kontekst);
- **privremeni izolirani `GEMINI_CLI_HOME`** čiji `.gemini/settings.json`
  odabire autentifikaciju `gemini-api-key`, tako da pohranjena Google OAuth sesija (Code Assist)
  nikada ne nadjača OmniRoute-usmjereno pokretanje — uklanja se nakon izlaska;
- **higijene okoline**: dječja okolina pročišćuje se od `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` i `GOOGLE_GENAI_USE_GCA` (koji bi preusmjerili
  autentifikaciju na Vertex/Code Assist), a `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` postavlja se
  kao rezervna mjera pojačane sigurnosti — ostale mete `run` dobivaju jednaki
  tretman za vlastite varijable koje su u sukobu;
- ubacivanje `--model <id>` iz `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Geminijev zaštitnik povjerenja radnog prostora i dalje se primjenjuje u bezglavom načinu — prenesite
`--skip-trust` (ili interaktivno prihvatite direktorij) sami; pokretač
to namjerno ne zaobilazi. Ovaj pokretač razlikuje se od **ACP
registracije** (`src/lib/acp/registry.ts`, `gemini --acp`), koja ostaje
integracija agentskog protokola za `/dashboard/acp-agents`.

---

## Ažurirajte instalirani Antigravity CLI

Na računalu na kojem pokrećete Antigravity CLI koristite:

```bash
omniroute runtime update-agy
agy --version
```

Naredba pronalazi `agy` na PATH vašeg terminala (`agy.exe` na Windows) i pokreće Google[izvorni program za ažuriranje](https://antigravity.google/docs/cli/reference#command-line-subcommands). Program za ažuriranje odabire najnovije izdanje i prijavljuje rezultat u vašem terminalu. Za instalaciju mu je potreban mrežni pristup Google i dopuštenje za pisanje. Postavite `HTTPS_PROXY` u svoj terminal prije pokretanja naredbe ako vaša mreža zahtijeva proxy. Ponovo pokrenite sve aktivne Antigravity sesije nakon dovršetka ažuriranja.

---

## DeepSeek Uprtač (`dsh`) ručno

`omniroute launch deepseek` konfigurira DeepSeek Harness za jednu sesiju bez diranja vaših datoteka (pogledajte [LAUNCH.md](./LAUNCH.md) ). Da biste umjesto toga upotrijebili trajno postavljanje, sami usmjerite kabelski svežanj na OmniRoute. Ne postoji naredba `setup-*` niti kartica nadzorne ploče za nju.

DeepSeek Harness razgovara sa DeepSeek Messages API (format Anthropic Messages) i objavljuje na `<base>/v1/messages`. OmniRoute služi toj ruti.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Baza URL.** Koristite OmniRoute root bez `/v1`, kao gore. Uprtač dodaje `/v1/messages`. Ponovno koristi točan konačni `/v1` segment, tako da `http://127.0.0.1:20128/v1` daje isti URL. Bilo koji drugi prefiks staze ostaje ispred `/v1/messages`: `http://host/api` postavlja na `/api/v1/messages`. Vrijednost mora biti HTTP(S) URL bez vjerodajnica, upita ili fragmenta.
- **Gdje se čita.** Harness čita tu varijablu iz okoline koja pokreće `dsh` ili iz `$DSH_HOME/.env`. `.env` u direktoriju projekta namjerno se zanemaruje.
- **Ključ.** `DEEPSEEK_API_KEY` se šalje kao `x-api-key` zajedno sa `anthropic-version`. OmniRoute prihvaća taj par kao API ključ, pa stavite OmniRoute ključ tamo.
- **Popis modela.** Oklop traži `/models` samo na službenom DeepSeek podrijetlu. Putem OmniRoute a ne navodi modele, stoga deklarirajte one koje želite u `llm-deepseek` unosu `$DSH_HOME/profiles/<profile>/cordis.patch.yml` i ponovno navedite polja koja zadržite:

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

  Zamjenom `models` zamjenjuje se cijeli popis. ID modela ide u OmniRoute nepromijenjen.

- **ID sesije.** Svežanj šalje svoj ID sesije u `x-deepseek-harness-session-id`. OmniRoute ne čita to zaglavlje, tako da prikvačivanje računa po sesiji pada na prvu poruku razgovora.

---

## Čišćenje stvarnog dima (uključivanje)

Deterministička regresija plana lansiranja izvodi se u CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Za provjeru valjanosti REAL binarnih datoteka u odnosu na REAL OmniRoute poslužitelj, opt-in pojas postoji na `tests/integration/upstream-cli-smoke.int.test.ts`. Nikada se ne pokreće automatski (svaki pod-test preskače osim `RUN_CLI_SMOKE=1`), prosljeđuje vjerodajnicu env-var NAME (nikada prema vrijednosti), redigira nizove u obliku ključa iz bilo kojeg snimljenog izlaza, preskače ciljeve čija binarna datoteka nije instalirana i klasificira greške kao auth / upstream / config umjesto kao goli booleov:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Neobavezno: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` ograničava brisanje; `OMNIROUTE_SMOKE_TIMEOUT_MS` nadjačava vremensko ograničenje od 120 s po cilju.

---

## Isključite, ponovno spojite ili deinstalirajte

`omniroute config disconnect <tool>` uzima OmniRoute iz Claude koda (`claude`) ili Codex (`codex`). Kada postoji sigurnosna kopija prije OmniRoute, ona vraća vrijednosti koje su te postavke tamo imale. Codex `OPENAI_API_KEY` u `~/.codex/auth.json` je iznimka: on se samo uklanja, nikada se ne vraća, stoga sami vratite svoj vlastiti ključ ako ste ga imali. `omniroute config reconnect <tool>` kopira OmniRoute postavke natrag iz najnovije sigurnosne kopije napravljene dok je alat bio povezan. Obojica su prestala raditi sa OmniRoute : uređuju vlastite datoteke alata i ponovno koriste sigurnosne kopije u `<DATA_DIR>/backups/<tool>/`. Pogledajte [Kada je sam OmniRoute nedostupan](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude kod se računa kao spojen na OmniRoute kada je njegov `env.ANTHROPIC_BASE_URL` lokalna adresa na OmniRoute-ovom portu ili kada je URL OmniRoute tamo sam napisao: nadzorna ploča Apply i `omniroute config set claude` bilježe svaki URL koji upišu u `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Bilo koji drugi URL je vaš vlastiti pružatelj, kojeg `disconnect` obnavlja, a `reconnect` zamjenjuje. Kartica nadzorne ploče koristi isti test. Daljinski ili tunel URL koji ste ručno upisali u `settings.json` računa se nakon što ga primijenite iz OmniRoute.

`omniroute uninstall` uklanja globalni npm paket i zadržava direktorij podataka. `omniroute uninstall --full` također briše direktorij podataka, nakon kopiranja sigurnosnih kopija konfiguracije klijenta iz njega. Pogledajte [Vodič za deinstalaciju](./UNINSTALL.md).

## Vidi također

- [Konfiguracija Claude koda](./CLAUDE-CODE-CONFIGURATION.md) — dublji Claude kod
- [Codex CLI konfiguracija](./CODEX-CLI-CONFIGURATION.md) — jednokratno `[model_providers.omniroute]` osnovno postavljanje
- — konteksti [udaljenog načina rada](./REMOTE-MODE.md), tokeni pristupa s opsegom, upravljanje udaljenim poslužiteljem
- [CLI Alati referenca](../reference/CLI-TOOLS.md) — puni katalog podržanih alata + stranice nadzorne ploče
- Metode instalacije [Vodiča za](./SETUP_GUIDE.md) postavljanje — i integracija pri prvom pokretanju
- [Afinitet sesije](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` čuva jedan račun po sesiji za bilo kojeg pružatelja usluga, uključujući Qoder; zadani `0` ga izostavlja
- [Vodič za deinstalaciju](./UNINSTALL.md) — vrati konfiguraciju klijenta i ukloni OmniRoute
