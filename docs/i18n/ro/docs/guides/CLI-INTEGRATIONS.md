# CLI Integrations (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Pentru manifestul executabil partajat, mediile copil restricționate și configurarea Gemini persistentă, consultați [contractele de lansare CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute furnizează o familie de comenzi `setup-*` care configurează o codare CLI (Codex, Claude Code, OpenCode, Cline, …) pentru a utiliza OmniRoute ca backend —, astfel încât instrumentul să comunice cu** unul** rutele endpoint și OmniRoute către furnizorul potrivit cu auto-fallback. Comenzile de configurare folosesc contextul OmniRoute local sau la distanță activ și configurează instrumentul** dvs** maşină. Rețetele bazate pe catalog preiau modele de pe server; rețetele cu un singur model acceptă `--model` sau solicită un model ID. Cheia API este referită de o variabilă de mediu oriunde instrumentul o acceptă. Comenzile care persistă într-un fișier de mediu local de instrumente sunt notate mai jos.

Catalogul și comenzile de automatizare acoperă diferite seturi de instrumente:

| Suprafaţă                      | Conta | Ce înseamnă                                                                         |
| ------------------------------ | ----- | ----------------------------------------------------------------------------------- |
| Catalog de scule               | 39    | Instrumente și agenți de codificare documentați, inclusiv integrări manuale și IDE  |
| `omniroute run <target>`       | 8     | Lansați adaptoare care furnizează punctul final, acreditările și modelul țintei     |
| `omniroute configure <target>` | 12    | Rețete de configurare interactivă susținute de comenzi `setup-*`                    |
| comenzile `setup-*`            | 16    | Comenzi de configurare înregistrate, inclusiv configurarea editorului guided/manual |

Numărările reflectă [manifestul instrumentului](../../config/cli-tools-manifest.json) și [registrul de comenzi](../../bin/cli/commands/registry.mjs) pe 2026-11-17. O intrare în catalog nu implică un adaptor de lansare. Consultați [catalogul de instrumente CLI](../reference/CLI-TOOLS.md) pentru inventarul complet.

Există, de asemenea, un lansator generic — `omniroute run <target>` — care generează `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` sau `whycodes` cu env-ul corect injectat, fără a scrie deloc config. Țintele și aliasurile lor provin din manifestul canonic `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), iar `omniroute completion` oferă aceleași cuvinte țintă derivate din manifest. `omniroute launch <tool>` pornește un instrument de codare acceptat cu un jeton de sesiune per lansare și o listă de modele construită de la furnizorii pe care i-ați conectat și pornește automat un gateway local când nu rulează niciunul (consultați [LAUNCH.md](./LAUNCH.md) ). Lansatoarele vechi pentru fiecare instrument — `omniroute launch` fără nume de instrument (Claude Code) și `omniroute launch-codex` (Codex) — rămân disponibile.

Integrarea furnizorului este disponibilă din același context local/remote. Comenzile API de mai jos păstrează autentificarea de gestionare separată de acreditările furnizorului și nu imprimă niciodată acreditările în ieșirea structurată:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Pentru scripturi, preferați `--credential-stdin` sau `--credential-env`; `--credential` este păstrat pentru utilizare locală controlată. `providers remove` necesită `--yes` pe un terminal non-interactiv, iar toate cele cinci comenzi onorează contextul activ sau opțiunile globale `--base-url`/`--api-key`.

Selectorii de furnizori resping prefixele, numele sau numele furnizorilor ambigue ID ; utilizați o conexiune completă ID atunci când mai multe conexiuni se potrivesc. Creați și editați comenzile citesc înapoi conexiunea salvată, iar eliminarea verifică dacă nu mai poate fi citită. Un import omite o pereche provider/name existentă. Intrările importate nu pot suprascrie punctul final de gestionare, contextul sau acreditările de gestionare furnizate CLI.

Pentru configurarea de bază unică, scrisă de mână, a celor mai bogate două integrări, consultați scufundările profunde pentru fiecare instrument:

- [Configurarea codului Claude](./CLAUDE-CODE-CONFIGURATION.md)
- [configurație Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — conduce o telecomandă OmniRoute (VPS / Tailnet) de pe laptop
- [Cod VS Copilot Chat](./VSCODE-COPILOT.md) — extensia OmniCopilot ; de asemenea, poate rula aceste comenzi `setup-*` pentru tine din interiorul editorului

---

## Masa principală

Fiecare comandă onorează** context activ** (setat cu `omniroute connect`, vezi [Remote Mode](./REMOTE-MODE.md) ) sau steaguri `--remote <url> --api-key <key>` explicite. „Local vs la distanță” de mai jos înseamnă: fără semnalizări, vizează `http://localhost:20128`; cu `--remote` (sau un context activ la distanță) configurează acel server ca backend și scrie configurația local. Rețetele bazate pe catalog preiau și modele de pe acel server.

| Comanda                    | Instrument                            | Ce scrie                                                                                                                                                                   | Steaguri cheie                                                                                                                             | Local vs la distanță |
| -------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                      | `~/.codex/<name>.config.toml` — un profil pentru fiecare model text compatibil (`codex --profile <name>`)                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | ambele               |
| `omniroute setup-claude`   | Codul Claude                          | `~/.claude/profiles/<name>/settings.json` — un profil pentru fiecare model potrivit (`CLAUDE_CONFIG_DIR`)                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | ambele               |
| `omniroute setup-opencode` | OpenCode (compatibil cu openai)       | Furnizor `~/.config/opencode/opencode.json` — `omniroute` cu fiecare model de catalog (`opencode -m omniroute/<model>`)                                                    | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | ambele               |
| `omniroute setup-cline`    | Cline                                 | `~/.cline/data/{globalState,secrets}.json` (mod CLI ) + imprimă setările extensiei codului VS                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | ambele               |
| `omniroute setup-kilo`     | Cod Kilo                              | `~/.local/share/kilo/auth.json` (CLI) + îmbină `kilocode.*` în VS Cod `settings.json` dacă este prezent                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | ambele               |
| `omniroute setup-continue` | Continuare / `cn` CLI                 | Modele `~/.continue/config.yaml` — `provider: openai`, cheie prin `${{ secrets.OMNIROUTE_API_KEY }}`                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | ambele               |
| `omniroute setup-cursor`   | Cursor                                | Nimic — imprimă pașii din aplicație (configurația Cursor este opac SQLite)                                                                                                 | `--remote` `--api-key` `--only` `--port`                                                                                                   | ambele               |
| `omniroute setup-roo`      | Cod Roo                               | `~/.omniroute/roo-settings.json` (import document) + setează `roo-cline.autoImportSettingsPath` dacă există un cod VS `settings.json`                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | ambele               |
| `omniroute setup-crush`    | Zdrobi                                | `~/.config/crush/crush.json` — `openai-compat` provider, cheie prin `$OMNIROUTE_API_KEY`                                                                                   | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | ambele               |
| `omniroute setup-zed`      | Zed                                   | furnizor `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modele ≤ 25 capabile de instrumente), cheie prin `$OMNIROUTE_API_KEY`                              | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | ambele               |
| `omniroute setup-goose`    | Gâscă                                 | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + imprimă rețeta env                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | ambele               |
| `omniroute setup-aider`    | Aider                                 | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + prints env retete                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | ambele               |
| `omniroute setup-qwen`     | Codul Qwen                            | `~/.qwen/settings.json` — V4 `modelProviders.openai` matrice + `OMNIROUTE_API_KEY` în `~/.qwen/.env`                                                                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | ambele               |
| `omniroute setup-gemini`   | Gemini CLI ( API nativ Gemini )       | `~/.gemini/settings.json` — auth selecție și model; cheia `~/.gemini/.env` —, rădăcina serverului și mediul Gemini                                                         | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | ambele               |
| `omniroute setup-5dive`    | 5 dive (flotă de agenți)              | Nimic sub `$HOME` — nu scrie un 5dive** profil de autentificare** (`/var/lib/5dive/auth-profiles/<name>/`) prin `5dive agent auth set`; root-only, rulează pe gazda flotei | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | ambele               |
| `omniroute setup-whycodes` | WhyCodes                              | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); calea este `$WHYCODES_HOME/config.toml` sau `~/.whycodes/config.toml`                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | ambele               |
| `omniroute run <target>`   | Lansare în timp de execuție (generic) | Nimic — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` cu env și args potrivite; Qwen și Gemini folosesc o casă temporară izolată            | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | ambele               |
| `omniroute launch`         | Codul Claude                          | Nimic — generează `claude` cu `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injectat                                                                                         | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | ambele               |
| `omniroute launch <tool>`  | Orice instrument care poate fi lansat | Nimic în propria ta configurație: configurație per lansare într-un director temporar privat, un token de sesiune                                                           | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | ambele               |
| `omniroute launch-codex`   | OpenAI Codex CLI                      | Nimic — generează `codex` cu furnizorul `omniroute` injectat prin steaguri `-c`                                                                                            | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | ambele               |

Note despre steaguri (verificate în sursa comenzii):

- `--remote <url>` — folosește un OmniRoute la distanță (înlocuiește `--port` și contextul activ). `--api-key <key>` furnizează acreditările pentru acel server (implicit pentru `OMNIROUTE_API_KEY` env var sau simbolul contextului activ).
- `--only <patterns>` — subșiruri separate prin virgulă; păstrați numai modelul IDs care se potrivește (ex. `--only glm,kimi`). Disponibil pe `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — imprimă exact ceea ce ar fi scris fără a atinge sistemul de fișiere. Disponibil pentru fiecare comandă `setup-*`** cu excepţia** `setup-cursor` (care nu scrie niciodată un fișier).
- `--model <id>` — necesar (sau ales interactiv) pentru instrumentele care nu au model de auto-descoperire: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Aceste instrumente acceptă și `--yes` pentru rulări non-interactive (care apoi necesită `--model`). `setup-opencode` ia `--model` pentru a seta modelul implicit de nivel superior.
- `--model <id>` pe `omniroute run` urmează cablarea per-țintă a manifestului (`bin/cli/cli-manifest.mjs`):** ajutator** primeste `--model openai/<id>` si** cod deschis** `--model omniroute/<id>` (prefixul este adăugat doar atunci când id-ul nu îl poartă deja);** qwen** şi** Gemenii** primiți id-ul textual;** claude** îl primește prin `ANTHROPIC_MODEL`,** gâscă** prin `GOOSE_MODEL`,** de ce coduri** prin `-P omniroute -m <id>` și** codex** via `-c model_providers.omniroute.*` args.**Qwen este singura țintă de rulare care necesită greu `--model`** — `omniroute run qwen` fără acesta iese din `2` cu o eroare explicită.
- `--port <port>` — portul OmniRoute local (implicit `20128`, ignorat când `--remote` este setat). Prezent pe toate `setup-*` și ambele lansatoare.
- coduri de ieșire `omniroute run` : codul de ieșire al copilului CLI este propagat literal; `2` = argumente nevalide (țintă neacceptată, `--model` obligatoriu lipsă, protecție container); `127` = binarul țintă nu este în `PATH`; `130`/`143`/`129` când lansarea este încheiată de `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = alt eșec de lansare la timp de execuție.
- Cele două lansatoare (`launch`, `launch-codex`) acceptă `--profile <name>` pentru a selecta un profil scris de `setup-claude` / `setup-codex`, plus argumente de trecere pentru binarul `claude` / `codex` subiacent.

Selectorul interactiv este partajat și de rețetele de configurare:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
```

`configure` delegă în prezent la rețetele testate pentru `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive` și `whycodes`. Intrările de catalog numai IDE, MITM și numai ghid rămân fluxuri `setup-*`/manual explicite și nu sunt prezentate ca ținte care pot fi lansate.

> `setup-opencode` este** compatibil openai ușor** integrarea OpenCode. Există, de asemenea, o integrare mai bogată a pluginului — `omniroute setup opencode` — care instalează `@omniroute/opencode-plugin`. Sunt comenzi diferite; tabelul de mai sus documentează `setup-opencode`.
>
> Pluginul vine în două pachete, unul pe OpenCode major, deoarece cele două încărcătoare se așteaptă la puncte de intrare diferite: `@omniroute/opencode-plugin` pentru OpenCode v1 și `@omniroute/opencode-plugin-v2` pentru OpenCode v2. Pachetul v2 este nou (`0.1.0`) și urmează un contract gazdă care este încă în mișcare, așa că citește forma OpenCode seeds în schița de catalog, mai degrabă decât să presupună una. Instalați-l adăugând o intrare `plugins` la `opencode.json`; `omniroute setup opencode` încă instalează pachetul v1. Opțiunile și ordinea de căutare a acreditărilor sunt în pachetul README.

---

## Utilizare locală

Cu OmniRoute rulând pe `localhost:20128`, executați pur și simplu comanda de configurare pentru
instrumentul dvs. Catalogul este preluat de la serverul local.

```bash
# Codex: scrie un profil pentru fiecare model corespunzător în ~/.codex/
omniroute setup-codex
codex --profile glm52            # utilizează un profil generat

# Claude Code: scrie profiluri pentru fiecare model, apoi lansează unul
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: scrie furnizorul compatibil cu openai, cu toate modelele din catalog
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referențiat prin {env:OMNIROUTE_API_KEY}, niciodată pe disc
opencode -m omniroute/glm/glm-5.2 "..."

# Instrumentele fără descoperire automată necesită un model explicit:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Previzualizare fără a scrie nimic:
omniroute setup-continue --dry-run
```

Lansați fără a scrie nicio configurație (doar injectarea variabilelor de mediu):

```bash
omniroute launch                 # Claude Code → OmniRoute local
omniroute launch-codex           # Codex CLI → OmniRoute local
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Cale explicită a comenzii: transmite mai departe tot ce urmează după --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Utilizare la distanță

Direcționați orice comandă de configurare către o instanță OmniRoute la distanță folosind `--remote` + `--api-key`. Catalogul
este preluat de la instanța la distanță; configurația este scrisă pe mașina dvs. locală.

```bash
# OpenCode cu un VPS la distanță, păstrând doar modelele glm/kimi
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # exportați mai întâi OMNIROUTE_API_KEY

# Profiluri Codex dintr-un catalog la distanță
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Lansați un CLI direct cu instanța la distanță
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

În loc să transmiteți `--remote`/`--api-key` de fiecare dată, autentificați-vă o dată și permiteți
**contextului activ** să le furnizeze automat:

```bash
omniroute connect 192.168.0.15        # emite un token cu domeniu limitat și stochează contextul
omniroute setup-codex                 # ← acum utilizează catalogul la distanță
omniroute setup-opencode              # ← la fel
omniroute launch                      # ← Claude Code cu instanța la distanță
```

Consultați [Modul la distanță](./REMOTE-MODE.md) pentru contexte, domenii de acces și gestionarea tokenurilor.

---

## 5 flote de agenți de scufundări

[5dive](https://5dive.ai) rulează o flotă de agenți de codare de lungă durată, fiecare fiind o unitate de sistem sub propriul utilizator Unix. Nu este o codificare CLI în sine, așa că nu există nimic pentru ca `omniroute run` să lanseze — `5dive` este un** numai pentru configurare** ţintă.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Ambele forme scriu o 5 dive** profil de autentificare** , iar fiecare loc `claude` legat de acel profil vorbește apoi cu OmniRoute. Trei lucruri sunt specifice acestui obiectiv:

- **Se rulează pe gazda flotei, ca root.** Verbele lui 5dive acționează asupra unităților de sistem locale și a unui director de stat deținut de rădăcină; nu există un mod la distanță. Rețeta se reexecută prin `sudo` când nu este deja root (`--no-sudo` o dezactivează și tipărește comanda).
- **Punctul final trebuie să fie `https://` cu excepția cazului în care este loopback.** Tasta API a agentului folosește acel URL la fiecare solicitare, iar 5dive refuză un punct final off-box cu text simplu. O adresă LAN privată nu este o excepție.
- **Pinul de model al fiecărui scaun depășește profilul.** Profilul poartă `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, dar un scaun încă fixat pe un ID de model original nu reușește la prima tură cu _"Există o problemă cu modelul selectat"_. Treceți `--agent <name>` (repetabil) pentru a fixa și scaunele; rețeta tipărește comanda când nu o faci.

Cheia API este predată pentru 5dive on** stdin** (`--api-key=-`), deci nu apare niciodată în ieșirea `ps`.

Îndreptând profilul către un OmniRoute** combo** mai degrabă decât un singur model este ceea ce determină failover-ul furnizorului de flotă: atunci când punctul final primar s-a blocat greu la mijlocul cursei înregistrate pe [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), agentul și-a terminat pașii rămași de rezervă și nu a scos la suprafață întreruperea.

---

## Convențiile de bază URL (care instrumente doresc `/v1`)

OmniRoute expune suprafața OpenAI la `/v1`, suprafața Anthropic la rădăcină și o suprafață Gemini nativă la `/v1beta`. Fiecare integrare este conectată la forma pe care o așteaptă instrumentul său (verificată în sursa comenzii):

| Integrare                                                                  | Baza URL scrisa | `/v1`?                                     |
| -------------------------------------------------------------------------- | --------------- | ------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | rădăcină        | Nu — Cline adaugă `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | rădăcină        | Nu — Gâsca adaugă calea                    |
| `setup-aider` (`OPENAI_API_BASE`)                                          | rădăcină        | Nu — LiteLLM adaugă `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | `/v1`           | Da                                         |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | `/v1`           | Da                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | rădăcină        | Nu — Codul Claude adaugă `/v1/messages`    |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | `/v1`           | Da                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | `/v1`           | Da                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | rădăcină        | Nu — SDK adaugă `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` în profilul de autentificare)          | rădăcină        | Nu — Codul Claude adaugă `/v1/messages`    |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | `/v1`           | Da — WhyCodes postează `/chat/completions` |

---

## Păstrarea serviciilor native la actualizare: `--include=optional`

Când actualizați cu `omniroute update` (după confirmare, sau cu `--apply`), OmniRoute rulează instalarea cu `--include=optional` încorporat:

```bash
npm install -g omniroute@latest --include=optional
```

Aceasta este** nu** un steag pe care îl treceți către `omniroute update` — este întotdeauna aplicat de actualizator. Acesta garantează că `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, stiva LLMLingua SLM ) supraviețuiește actualizării chiar dacă configurația dvs. npm are setat `omit=optional`, care altfel ar renunța în liniște driver-ul SQLite nativ și legarea OS-keyring. Pentru a previzualiza comanda exactă fără a aplica:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Alte steaguri `omniroute update` (verificate în sursă): `--check` (ieșirea 1 dacă este învechită), `--apply` (instalați fără solicitări), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (vezi mai jos).

### Recuperarea după o actualizare eșuată: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (dezactivat implicit) instalează exact noua versiune și, dacă nu se poate dovedi că este sănătoasă, pune versiunea anterioară și datele acesteia înapoi. Butonul de actualizare a tabloului de bord face același lucru când indicatorul caracteristicii `MANAGED_UPDATE_ROLLBACK_ENABLED` este activat (consultați [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Cu opțiunea sau steag dezactivat, `omniroute update` și tabloul de bord se comportă exact ca înainte.

**Sprijinit:** o instalare globală npm pe Linux, care rulează ca serviciu gestionat de CLI (`omniroute serve --daemon`, fișierul pid sub `DATA_DIR/server/`).** Nu este acceptat** (actualizarea păstrează fluxul de astăzi, cu un mesaj care spune de ce): Docker, Electron, Windows, instalări din sursă, supervizorul din prim-plan (`omniroute serve` fără `--daemon`) și servicii rulate de systemd sau pm2. O gazdă acceptată este refuzată înainte ca ceva să se schimbe atunci când rulează o altă actualizare gestionată sau când discul nu poate reține instantaneul.

Ce face, în ordine:

1. Pre-flight: verifică tăierea de mai sus, versiunea instalată, mediul de serviciu (director de date, port, fără TLS) și spațiul liber pe disc.
2. Pornește un coordonator detașat care rulează dintr-o copie din afara arborelui pachetului, deoarece `npm install -g` înlocuiește acel arbore. Are o blocare exclusivă și își înregistrează starea în `DATA_DIR/managed-update/<operation id>/state.json`.
3. Oprește serviciul, apoi copiază `DATA_DIR` (fără `managed-update/`) și pachetul instalat în acel director de operare.
4. Rulează `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, pornește din nou serviciul și așteaptă până la 3 minute pentru a fi pregătit.
5. Pregătire înseamnă un proces care nu este unul dintre cele oprite, versiunea țintă pe disc, iar `/api/health/ping` răspunde la 200 (verifică SQLite). Cei 200 dintr-un proces vechi nu contează niciodată.
6. Dacă aceasta eșuează, oprește candidatul, mută datele candidatului și arborele pachetelor eșuate deoparte (`candidate-data/` și `<package>.failed-<id>`; acestea sunt păstrate pentru diagnosticare, nu sunt niciodată șterse), restaurează instantaneul o dată, pornește versiunea anterioară și demonstrează că este gata în același mod.

Rezultatul este unul dintre `updated`, `rolled-back` (ieșirea 1, versiunea anterioară rulează din nou), `manual-recovery` (ieșirea 1) sau `unsupported`. După `manual-recovery` instantaneul este păstrat și comanda tipărește pașii; pe scurt: rulați `omniroute stop`, mutați conținutul actual `DATA_DIR` deoparte (nu-l șterge), copiați `DATA_DIR/managed-update/<operation id>/data-snapshot/` înapoi, reinstalați versiunea anterioară dacă este necesar (`npm install -g omniroute@<previous>`), apoi `omniroute serve --daemon`. O copie a pachetului anterior se află lângă instantaneul de date (`previous-package/`). La succes și la un rollback curat, copiile instantanee sunt eliminate; fișierul de stare, jurnalele și artefactele de eșec păstrate rămân.

Limite de știut: serviciul este oprit în timp ce pachetul este schimbat, iar candidatul răspunde traficului real în timpul ferestrei de pregătire. O sesiune de tablou de bord vede o scurtă întrerupere; pagina păstrează ultima fază cunoscută și citește rezultatul final prin id (`GET /api/system/version?operationId=<id>`, management auth) odată ce serverul este înapoi.

---

## Google Gemini CLI prin `omniroute run gemini`

Contract verificat cu `@google/gemini-cli` 0.50.0: CLI-ul respectă
`GOOGLE_GEMINI_BASE_URL` și trimite `POST /v1beta/models/<model>:generateContent`
(și `:streamGenerateContent?alt=sse`) către acesta — exact interfața Gemini nativă
a OmniRoute (`/v1beta`). `omniroute run gemini` configurează automat acest lucru:

- `GOOGLE_GEMINI_BASE_URL` → URL-ul de bază OmniRoute activ (rădăcină, fără `/v1`);
- `GEMINI_API_KEY` → acreditarea OmniRoute rezolvată (opțiune/mediu/context);
- un **`GEMINI_CLI_HOME` temporar și izolat**, al cărui `.gemini/settings.json`
  selectează autentificarea `gemini-api-key`, astfel încât o sesiune Google OAuth stocată (Code Assist)
  să nu suprascrie niciodată lansarea direcționată către OmniRoute — este eliminat după ieșire;
- **igiena mediului**: din mediul procesului copil sunt eliminate `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` și `GOOGLE_GENAI_USE_GCA` (care ar redirecționa
  autentificarea către Vertex/Code Assist), iar `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` este
  setată ca măsură suplimentară de siguranță — celelalte ținte `run` beneficiază de același
  tratament pentru propriile variabile conflictuale;
- injectarea `--model <id>` din `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Mecanismul de protecție privind încrederea în spațiul de lucru din Gemini se aplică în continuare în modul fără interfață — transmiteți
personal `--skip-trust` (sau acordați interactiv încredere directorului); lansatorul
nu îl ocolește în mod deliberat. Acest lansator este distinct de **înregistrarea ACP**
(`src/lib/acp/registry.ts`, `gemini --acp`), care rămâne integrarea
protocolului pentru agenți pentru `/dashboard/acp-agents`.

---

## Verificare rapidă reală (opțională)

Rulările deterministe de regresie pentru planul de lansare sunt executate în CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Pentru validarea binarelor REALE cu un server OmniRoute REAL,
există un instrument opțional la
`tests/integration/upstream-cli-smoke.int.test.ts`. Acesta nu rulează niciodată automat
(fiecare subtest este omis dacă `RUN_CLI_SMOKE=1` nu este setată), transmite acreditarea prin NUMELE
variabilei de mediu (niciodată prin valoare), maschează șirurile care seamănă cu chei din orice ieșire
înregistrată, omite țintele al căror binar nu este instalat și clasifică erorile drept
autentificare / upstream / configurare, în locul unei simple valori booleene:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opțional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` restrânge verificarea;
`OMNIROUTE_SMOKE_TIMEOUT_MS` suprascrie timpul-limită de 120s pentru fiecare țintă.

---

## Consultați și

- [Configurarea Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — ghidul detaliat pentru Claude Code
- [Configurarea Codex CLI](./CODEX-CLI-CONFIGURATION.md) — configurarea inițială unică pentru `[model_providers.omniroute]`
- [Modul la distanță](./REMOTE-MODE.md) — contexte, tokenuri de acces cu domeniu limitat, controlarea unui server la distanță
- [Referința instrumentelor CLI](../reference/CLI-TOOLS.md) — catalogul complet al instrumentelor acceptate și al paginilor tabloului de bord
- [Ghid de configurare](./SETUP_GUIDE.md) — metode de instalare și inițializarea la prima rulare
