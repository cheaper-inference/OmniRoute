# CLI Integrations (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Za zajednički manifest izvršnih datoteka, ograničena podređena okruženja i trajno
Gemini podešavanje pogledajte [ugovore za pokretanje CLI-ja](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute isporučuje skup `setup-*` komandi koje konfigurišu CLI za kodiranje
(Codex, Claude Code, OpenCode, Cline, …) da koristi OmniRoute kao pozadinski sistem — tako
alat komunicira sa **jednom** krajnjom tačkom, a OmniRoute usmjerava zahtjeve ka odgovarajućem
provajderu uz automatsko prebacivanje. Komande za podešavanje koriste vaš aktivni lokalni ili
udaljeni OmniRoute kontekst i konfigurišu alat na vašoj mašini. Recepti zasnovani na katalogu
preuzimaju modele sa servera; recepti za jedan model prihvataju `--model` ili traže ID modela.
API ključ se navodi pomoću varijable okruženja gdje god ga alat podržava. Komande koje trajno
čuvaju lokalnu datoteku okruženja alata navedene su u nastavku.

Katalog i komande za automatizaciju obuhvataju različite skupove alata:

| Površina                       | Broj | Šta to znači                                                                      |
| ------------------------------ | ---- | --------------------------------------------------------------------------------- |
| Katalog alata                  | 39   | Dokumentovani alati i agenti za kodiranje, uključujući ručne i IDE integracije    |
| `omniroute run <target>`       | 8    | Adapteri za pokretanje koji obezbjeđuju krajnju tačku, vjerodajnice i model cilja |
| `omniroute configure <target>` | 12   | Interaktivni recepti za konfiguraciju zasnovani na komandama `setup-*`            |
| `setup-*` komande              | 16   | Registrovane komande za podešavanje, uključujući vođeno/ručno podešavanje editora |

Brojevi odražavaju [manifest alata](../../config/cli-tools-manifest.json) i
[registar komandi](../../bin/cli/commands/registry.mjs) na datum 2026-11-17. Stavka u katalogu
ne podrazumijeva adapter za pokretanje. Pogledajte [katalog CLI alata](../reference/CLI-TOOLS.md)
za potpuni pregled.

Postoji i generički pokretač — `omniroute run <target>` — koji pokreće
`claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` ili `whycodes` sa
ubrizganim odgovarajućim varijablama okruženja, bez upisivanja bilo kakve konfiguracije. Ciljevi i
njihovi aliasi dolaze iz kanonskog manifesta `bin/cli/cli-manifest.mjs`
(`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`,
`open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), a `omniroute completion` nudi iste
riječi ciljeva izvedene iz manifesta. `omniroute launch <tool>` pokreće podržani
alat za kodiranje sa tokenom sesije po pokretanju i listom modela izgrađenom na osnovu provajdera
koje ste povezali, te automatski pokreće lokalni gateway ako nijedan ne radi (pogledajte
[LAUNCH.md](./LAUNCH.md)). Naslijeđeni pokretači po alatima — `omniroute launch`
bez naziva alata (Claude Code) i `omniroute launch-codex` (Codex) — i dalje su dostupni.

Uvođenje provajdera dostupno je iz istog lokalnog/udaljenog konteksta. Komande u nastavku,
zasnovane na API-ju, drže autentifikaciju za upravljanje odvojeno od vjerodajnica provajdera i
nikada ne ispisuju vjerodajnicu u strukturiranom izlazu:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Za skripte dajte prednost opcijama `--credential-stdin` ili `--credential-env`; `--credential`
je zadržana za kontrolisanu lokalnu upotrebu. `providers remove` zahtijeva `--yes` na
neinteraktivnom terminalu, a svih pet komandi poštuje aktivni kontekst ili globalne opcije
`--base-url`/`--api-key`.

Selektori provajdera odbijaju dvosmislene prefikse ID-jeva, nazive ili imena provajdera; koristite
puni ID veze kada se podudara više veza. Komande za kreiranje i uređivanje ponovo čitaju sačuvanu
vezu, a uklanjanje provjerava da ona više nije čitljiva. Uvoz preskače postojeći par provajdera i
imena. Uvezeni unosi ne mogu nadjačati krajnju tačku za upravljanje, kontekst ili vjerodajnice za
upravljanje proslijeđene CLI-ju.

Za jednokratno, ručno napisano osnovno podešavanje dvije najbogatije integracije pogledajte
detaljna uputstva za pojedinačne alate:

- [Konfiguracija Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [Konfiguracija Codex CLI-ja](./CODEX-CLI-CONFIGURATION.md)
- [Udaljeni režim](./REMOTE-MODE.md) — upravljajte udaljenim OmniRouteom (VPS / Tailnet) sa svog laptopa
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — ekstenzija OmniCopilot; ona takođe može pokretati ove
  `setup-*` komande umjesto vas iz samog editora

---

## Glavna tabela

Svaka naredba poštuje **aktivni kontekst** (postavljen pomoću `omniroute connect`, pogledajte
[Udaljeni način rada](./REMOTE-MODE.md)) ili eksplicitne zastavice `--remote <url> --api-key <key>`.
„Lokalno u odnosu na udaljeno“ u nastavku znači: bez zastavica cilja na
`http://localhost:20128`; sa `--remote` (ili aktivnim udaljenim kontekstom) konfiguriše taj server kao
pozadinski sistem i lokalno zapisuje konfiguraciju. Recepti zasnovani na katalogu takođe preuzimaju modele
s tog servera.

| Naredba                    | Alat                                  | Šta upisuje                                                                                                                                                                                               | Ključne zastavice                                                                                                                          | Lokalno ili udaljeno |
| -------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                      | `~/.codex/<name>.config.toml` — jedan profil po kompatibilnom tekstualnom modelu (`codex --profile <name>`)                                                                                               | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Oboje                |
| `omniroute setup-claude`   | Claude Code                           | `~/.claude/profiles/<name>/settings.json` — jedan profil po odgovarajućem modelu (`CLAUDE_CONFIG_DIR`)                                                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Oboje                |
| `omniroute setup-opencode` | OpenCode (kompatibilan s openai)      | `~/.config/opencode/opencode.json` — dobavljač `omniroute` sa svakim modelom iz kataloga (`opencode -m omniroute/<model>`)                                                                                | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Oboje                |
| `omniroute setup-cline`    | Cline                                 | `~/.cline/data/{globalState,secrets}.json` (CLI način rada) + ispisuje postavke ekstenzije za VS Code                                                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Oboje                |
| `omniroute setup-kilo`     | Kilo Code                             | `~/.local/share/kilo/auth.json` (CLI) + spaja `kilocode.*` u VS Code `settings.json` ako postoji                                                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Oboje                |
| `omniroute setup-continue` | Continue / `cn` CLI                   | `~/.continue/config.yaml` — modeli `provider: openai`, ključ putem `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                                     | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oboje                |
| `omniroute setup-cursor`   | Cursor                                | Ništa — ispisuje korake unutar aplikacije (Cursorova konfiguracija je neprozirna SQLite baza)                                                                                                             | `--remote` `--api-key` `--only` `--port`                                                                                                   | Oboje                |
| `omniroute setup-roo`      | Roo Code                              | `~/.omniroute/roo-settings.json` (dokument za uvoz) + postavlja `roo-cline.autoImportSettingsPath` ako postoji VS Code `settings.json`                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Oboje                |
| `omniroute setup-crush`    | Crush                                 | `~/.config/crush/crush.json` — dobavljač `openai-compat`, ključ putem `$OMNIROUTE_API_KEY`                                                                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Oboje                |
| `omniroute setup-zed`      | Zed                                   | `~/.config/zed/settings.json` — dobavljač `openai_compatible.omniroute` (≤ 25 modela s podrškom za alate), ključ putem `$OMNIROUTE_API_KEY`                                                               | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Oboje                |
| `omniroute setup-goose`    | Goose                                 | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + ispisuje recept za varijable okruženja                                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oboje                |
| `omniroute setup-aider`    | Aider                                 | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + ispisuje recept za varijable okruženja                                                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oboje                |
| `omniroute setup-qwen`     | Qwen Code                             | `~/.qwen/settings.json` — V4 niz `modelProviders.openai` + `OMNIROUTE_API_KEY` u `~/.qwen/.env`                                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Oboje                |
| `omniroute setup-gemini`   | Gemini CLI (nativni Gemini API)       | `~/.gemini/settings.json` — odabir autentifikacije i model; `~/.gemini/.env` — ključ, korijenski direktorij servera i Gemini okruženje                                                                    | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Oba                  |
| `omniroute setup-5dive`    | 5dive (flota agenata)                 | Ništa unutar `$HOME` — upisuje **profil za autentifikaciju** za 5dive (`/var/lib/5dive/auth-profiles/<name>/`) putem `5dive agent auth set`; potrebna su root prava, pokreće se na hostu flote            | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Oba                  |
| `omniroute setup-whycodes` | WhyCodes                              | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); putanja je `$WHYCODES_HOME/config.toml` ili `~/.whycodes/config.toml`                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Oba                  |
| `omniroute run <target>`   | Pokretanje izvršavanja (generičko)    | Ništa — pokreće `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` s odgovarajućim varijablama okruženja i argumentima; Qwen i Gemini koriste privremeni izolovani početni direktorij | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Oba                  |
| `omniroute launch`         | Claude Code                           | Ništa — pokreće `claude` uz umetnute vrijednosti `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Oba                  |
| `omniroute launch <tool>`  | Bilo koji alat koji se može pokrenuti | Ništa u vašoj vlastitoj konfiguraciji: konfiguracija za pojedinačno pokretanje u privatnom privremenom direktoriju, token sesije                                                                          | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Oba                  |
| `omniroute launch-codex`   | OpenAI Codex CLI                      | Ništa — pokreće `codex` uz umetnutog pružaoca `omniroute` putem zastavica `-c`                                                                                                                            | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Oba                  |

Napomene o zastavicama (provjereno u izvornom kodu naredbe):

- `--remote <url>` — koristi udaljeni OmniRoute (zamjenjuje `--port`
  i aktivni kontekst). `--api-key <key>` navodi vjerodajnicu za taj
  server (podrazumijevano iz varijable okruženja `OMNIROUTE_API_KEY` ili tokena aktivnog konteksta).
- `--only <patterns>` — podnizovi razdvojeni zarezima; zadržava samo ID-ove modela koji se podudaraju
  (npr. `--only glm,kimi`). Dostupno uz `setup-codex`, `setup-claude`,
  `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — ispisuje tačno ono što bi bilo upisano bez izmjena
  datotečnog sistema. Dostupno uz svaku naredbu `setup-*` **osim** `setup-cursor`
  (koja nikad ne upisuje datoteku).
- `--model <id>` — obavezno (ili se bira interaktivno) za alate koji nemaju automatsko otkrivanje modela: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ti alati
  takođe prihvataju `--yes` za neinteraktivna pokretanja (za koja je tada potreban `--model`).
  `setup-opencode` koristi `--model` za postavljanje podrazumijevanog modela najvišeg nivoa.
- `--model <id>` na `omniroute run` slijedi povezivanje po cilju iz manifesta
  (`bin/cli/cli-manifest.mjs`): **aider** prima `--model openai/<id>`, a
  **opencode** `--model omniroute/<id>` (prefiks se dodaje samo kada ga ID
  već ne sadrži); **qwen** i **gemini** primaju ID bez izmjena;
  **claude** ga dobija putem `ANTHROPIC_MODEL`, **goose** putem `GOOSE_MODEL`,
  **whycodes** putem `-P omniroute -m <id>`, a
  **codex** putem argumenata `-c model_providers.omniroute.*`. **Qwen je jedini cilj pokretanja za koji je `--model` obavezan** — `omniroute run qwen` bez njega završava s kodom
  `2` uz eksplicitnu grešku.
- `--port <port>` — lokalni OmniRoute port (podrazumijevano `20128`, zanemaruje se kada je postavljen `--remote`). Prisutan je uz sve `setup-*` naredbe i oba pokretača.
- Izlazni kodovi za `omniroute run`: vlastiti izlazni kod podređenog CLI-ja prosljeđuje se
  bez izmjena; `2` = nevažeći argumenti (nepodržan cilj, nedostajući obavezni
  `--model`, zaštita kontejnera); `127` = ciljna binarna datoteka nije u `PATH`-u;
  `130`/`143`/`129` kada se pokretanje završi signalima `SIGINT`/`SIGTERM`/`SIGHUP`;
  `1` = druga greška pri pokretanju.
- Dva pokretača (`launch`, `launch-codex`) prihvataju `--profile <name>` za odabir profila koji je upisao `setup-claude` / `setup-codex`, kao i proslijeđene argumente za osnovnu binarnu datoteku `claude` / `codex`.

Interaktivni birač se takođe dijeli između recepata za postavljanje:

```bash
# Odaberite iz aktivnog lokalnog ili udaljenog kataloga modela i konfigurišite cilj.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
```

`configure` trenutno delegira na testirane recepte za `codex`, `claude`,
`opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`,
i `whycodes`.
IDE-only,
MITM i unosi kataloga namijenjeni samo vodičima ostaju eksplicitni tokovi `setup-*`/ručni tokovi
i ne prikazuju se kao ciljevi koje je moguće pokrenuti.

> `setup-opencode` je **lagana OpenAI-kompatibilna** OpenCode integracija.
> Postoji i bogatija integracija putem dodatka — `omniroute setup opencode` — koja
> instalira `@omniroute/opencode-plugin`. To su različite naredbe; gornja tabela
> dokumentuje `setup-opencode`.
>
> Dodatak dolazi u dva paketa, po jedan za svaku glavnu verziju OpenCodea, jer
> dva učitavača očekuju različite ulazne tačke:
> `@omniroute/opencode-plugin` za OpenCode v1 i
> `@omniroute/opencode-plugin-v2` za OpenCode v2. Paket v2 je nov
> (`0.1.0`) i slijedi ugovor s hostom koji se još mijenja, pa čita strukturu
> koju OpenCode upisuje u nacrt kataloga umjesto da pretpostavlja jednu. Instalirajte
> ga dodavanjem stavke `plugins` u `opencode.json`; `omniroute setup opencode`
> i dalje instalira paket v1. Opcije i redoslijed traženja vjerodajnica nalaze se u
> README datoteci paketa.

---

## Lokalna upotreba

Dok OmniRoute radi na `localhost:20128`, samo pokrenite naredbu za podešavanje svog
alata. Katalog se preuzima s lokalnog servera.

```bash
# Codex: zapišite profil za svaki odgovarajući model u ~/.codex/
omniroute setup-codex
codex --profile glm52            # koristite generisani profil

# Claude Code: zapišite profile za svaki model, a zatim pokrenite jedan
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: zapišite pružaoca kompatibilnog s OpenAI-jem sa svim modelima iz kataloga
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # koristi se putem {env:OMNIROUTE_API_KEY}, nikada se ne zapisuje na disk
opencode -m omniroute/glm/glm-5.2 "..."

# Alatima bez automatskog otkrivanja potreban je eksplicitno naveden model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Pregled bez ikakvog zapisivanja:
omniroute setup-continue --dry-run
```

Pokretanje bez zapisivanja bilo kakve konfiguracije (samo ubacivanje varijabli okruženja):

```bash
omniroute launch                 # Claude Code → lokalni OmniRoute
omniroute launch-codex           # Codex CLI → lokalni OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Eksplicitna putanja naredbe: proslijedite sve što dolazi nakon --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Udaljena upotreba

Usmjerite bilo koju naredbu za podešavanje na udaljeni OmniRoute pomoću `--remote` + `--api-key`.
Katalog se preuzima s udaljenog servera, a konfiguracija se zapisuje na vašem lokalnom računaru.

```bash
# OpenCode povezan s udaljenim VPS-om, zadržite samo glm/kimi modele
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # prvo izvezite OMNIROUTE_API_KEY

# Codex profili iz udaljenog kataloga
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Pokrenite CLI direktno prema udaljenom serveru
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Umjesto prosljeđivanja `--remote`/`--api-key` svaki put, prijavite se jednom i dopustite
da ih **aktivni kontekst** automatski navede:

```bash
omniroute connect 192.168.0.15        # izdaje token ograničenog opsega i pohranjuje kontekst
omniroute setup-codex                 # ← sada koristi udaljeni katalog
omniroute setup-opencode              # ← isto
omniroute launch                      # ← Claude Code povezan s udaljenim serverom
```

Pogledajte [Udaljeni način rada](./REMOTE-MODE.md) za informacije o kontekstima, opsezima i upravljanju tokenima.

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

## Osnovne URL konvencije (koji alati žele `/v1`)

OmniRoute izlaže OpenAI površinu na `/v1`, Anthropic površinu u korijenu i izvornu Gemini površinu na `/v1beta`. Svaka integracija je povezana sa formom koju njen alat očekuje (provereno u izvoru komande):

| Integracija                                                                | Baza URL napisana | `/v1`?                                       |
| -------------------------------------------------------------------------- | ----------------- | -------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | root              | Ne — Cline dodaje `/v1/chat/completions`     |
| `setup-goose` (`OPENAI_HOST`)                                              | root              | Ne — Goose dodaje putanju                    |
| `setup-aider` (`OPENAI_API_BASE`)                                          | root              | Ne — LiteLLM dodaje `/v1/chat/completions`   |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | `/v1`             | Da                                           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | `/v1`             | Da                                           |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | root              | Ne — Claude kod dodaje `/v1/messages`        |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | `/v1`             | Da                                           |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | `/v1`             | Da                                           |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | root              | Ne — SDK dodaje `/v1beta/models/…`           |
| `setup-5dive` (`ANTHROPIC_BASE_URL` u auth profilu)                        | root              | Ne — Claude kod dodaje `/v1/messages`        |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | `/v1`             | Da — WhyCodes objavljuje `/chat/completions` |

---

## Zadržavanje nativnih zavisnosti pri ažuriranju: `--include=optional`

Kada ažurirate pomoću `omniroute update` (nakon potvrde ili uz `--apply`),
OmniRoute pokreće instalaciju s ugrađenim parametrom `--include=optional`:

```bash
npm install -g omniroute@latest --include=optional
```

Ovo **nije** parametar koji prosljeđujete naredbi `omniroute update` — alat za
ažuriranje ga uvijek primjenjuje. Osigurava da `optionalDependencies`
(`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stek) prežive
ažuriranje čak i ako je u vašoj npm konfiguraciji postavljeno `omit=optional`,
što bi inače nečujno uklonilo nativni SQLite upravljački program i povezivanje s
sistemskim spremnikom ključeva. Za pregled tačne naredbe bez primjene:

```bash
omniroute update --dry-run
# [DRY RUN] Pokrenulo bi se: npm install -g omniroute@latest --include=optional
```

Ostali parametri naredbe `omniroute update` (provjereni u izvornom kodu):
`--check` (izlazni kôd 1 ako postoji novija verzija), `--apply` (instalacija bez
traženja potvrde), `--changelog`, `--no-backup`, `--yes`,
`--rollback-on-failure` (pogledajte u nastavku).

### Oporavak od neuspjelog ažuriranja: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (isključeno prema zadanim postavkama)
instalira tačno novu verziju i, ako se ne može dokazati da ispravno radi, vraća
prethodnu verziju i njene podatke. Dugme za ažuriranje na kontrolnoj ploči radi
isto kada je uključena zastavica funkcije `MANAGED_UPDATE_ROLLBACK_ENABLED`
(pogledajte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md)). Kada su opcija
ili zastavica isključene, `omniroute update` i kontrolna ploča ponašaju se
potpuno kao ranije.

**Podržano:** globalna npm instalacija na Linuxu, koja radi kao servis kojim
upravlja CLI (`omniroute serve --daemon`, pid datoteka unutar
`DATA_DIR/server/`).
**Nije podržano** (ažuriranje zadržava današnji tok rada, uz poruku s razlogom):
Docker, Electron, Windows, instalacije iz izvornog koda, nadzornik u prvom planu
(`omniroute serve` bez `--daemon`) i servisi koje pokreću systemd ili pm2.
Podržani host odbija se prije bilo kakvih promjena ako je drugo upravljano
ažuriranje u toku ili ako na disku nema dovoljno prostora za snimak.

Šta radi, redoslijedom:

1. Provjera prije pokretanja: provjerava prethodno navedenu provjeru, instaliranu
   verziju, okruženje servisa (direktorij podataka, port, bez TLS-a) i slobodan
   prostor na disku.
2. Pokreće odvojeni koordinator koji radi iz kopije izvan stabla paketa, jer
   `npm install -g` zamjenjuje to stablo. On preuzima ekskluzivnu bravu i bilježi
   svoje stanje u `DATA_DIR/managed-update/<operation id>/state.json`.
3. Zaustavlja servis, zatim kopira `DATA_DIR` (bez
   `managed-update/`) i instalirani paket u direktorij te operacije.
4. Pokreće `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`,
   ponovo pokreće servis i čeka do 3 minute da bude spreman.
5. Spremnost znači proces koji nije jedan od zaustavljenih procesa, ciljna
   verzija na disku i odgovor 200 na `/api/health/ping` (provjerava SQLite).
   Odgovor 200 starog procesa nikada se ne računa.
6. Ako to ne uspije, zaustavlja kandidata, premješta podatke kandidata i stablo
   neuspjelog paketa u stranu (`candidate-data/` i
   `<package>.failed-<id>`; čuvaju se radi dijagnostike i nikada se ne brišu),
   jednom vraća snimak, pokreće prethodnu verziju i na isti način potvrđuje da je
   spremna.

Rezultat je jedan od sljedećih: `updated`, `rolled-back` (izlazni kôd 1,
prethodna verzija ponovo radi), `manual-recovery` (izlazni kôd 1) ili
`unsupported`. Nakon `manual-recovery`, snimak se čuva, a naredba ispisuje
korake; ukratko: pokrenite `omniroute stop`, premjestite trenutni sadržaj
`DATA_DIR` u stranu (nemojte ga brisati), kopirajte
`DATA_DIR/managed-update/<operation id>/data-snapshot/` nazad, po potrebi ponovo
instalirajte prethodnu verziju (`npm install -g omniroute@<previous>`), a zatim
pokrenite `omniroute serve --daemon`. Kopija prethodnog paketa nalazi se pored
snimka podataka (`previous-package/`). Nakon uspjeha i nakon čistog vraćanja,
kopije snimka se uklanjaju; datoteka stanja, dnevnici i sačuvani artefakti
neuspjeha ostaju.

Ograničenja koja treba imati na umu: servis je nedostupan dok se paket mijenja,
a kandidat odgovara na stvarni saobraćaj tokom perioda provjere spremnosti.
Sesija na kontrolnoj ploči vidi kratak prekid rada; stranica zadržava posljednju
poznatu fazu i čita konačni rezultat prema ID-u
(`GET /api/system/version?operationId=<id>`, upravljačka autentifikacija) kada
se server ponovo pokrene.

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

## Stvarni smoke testovi (opcionalno)

Deterministički regresijski testovi plana pokretanja izvršavaju se u CI-ju (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Za provjeru STVARNIH binarnih datoteka na STVARNOM
OmniRoute serveru postoji opcionalni testni okvir na lokaciji
`tests/integration/upstream-cli-smoke.int.test.ts`. Nikada se ne pokreće automatski
(svaki podtest se preskače osim ako je postavljeno `RUN_CLI_SMOKE=1`), prosljeđuje vjerodajnicu putem
NAZIVA varijable okruženja (nikada putem vrijednosti), rediguje nizove koji nalikuju ključevima iz svih snimljenih izlaza, preskače
ciljeve čija binarna datoteka nije instalirana i klasificira greške kao
autentifikacijske / upstream / konfiguracijske umjesto kao običnu Booleovu vrijednost:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opcionalno: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` ograničava skup testova;
`OMNIROUTE_SMOKE_TIMEOUT_MS` zamjenjuje zadano vremensko ograničenje od 120 s po cilju.

---

## Također pogledajte

- [Konfiguracija za Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — detaljniji vodič za Claude Code
- [Konfiguracija za Codex CLI](./CODEX-CLI-CONFIGURATION.md) — jednokratno osnovno postavljanje `[model_providers.omniroute]`
- [Udaljeni način rada](./REMOTE-MODE.md) — konteksti, pristupni tokeni ograničenog opsega i upravljanje udaljenim serverom
- [Referenca CLI alata](../reference/CLI-TOOLS.md) — potpuni katalog podržanih alata i stranica nadzorne ploče
- [Vodič za postavljanje](./SETUP_GUIDE.md) — metode instalacije i početno podešavanje pri prvom pokretanju
