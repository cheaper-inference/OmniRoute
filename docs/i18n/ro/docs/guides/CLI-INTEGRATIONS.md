# CLI Integrations (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Pentru manifestul executabil partajat, mediile copil restricționate și configurarea Gemini persistentă, consultați [contractele de lansare CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute furnizează o familie de comenzi `setup-*` care configurează o codare CLI (Codex, Claude Code, OpenCode, Cline, …) pentru a utiliza OmniRoute ca backend —, astfel încât instrumentul să comunice cu** unul** rutele endpoint și OmniRoute către furnizorul potrivit cu auto-fallback. Comenzile de configurare folosesc contextul OmniRoute local sau la distanță activ și configurează instrumentul** dvs** maşină. Rețetele bazate pe catalog preiau modele de pe server; rețetele cu un singur model acceptă `--model` sau solicită un model ID. Cheia API este referită de o variabilă de mediu oriunde instrumentul o acceptă. Comenzile care persistă într-un fișier de mediu local de instrumente sunt notate mai jos.

Catalogul și comenzile de automatizare acoperă diferite seturi de instrumente:

| Suprafaţă                      | Conta            | Ce înseamnă                                                                                                                           |
| ------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog de scule               | 39               | Instrumente și agenți de codificare documentați, inclusiv integrări manuale și IDE                                                    |
| `omniroute setup-omp`          | Oh My Pi (`omp`) | `~/.omp/agent/models.yml` (`providers.omniroute`, cheie prin env-var NAME) + opțional `modelRoles` merge în `~/.omp/agent/config.yml` | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup` | ambele |
| `omniroute run <target>`       | 8                | Lansați adaptoare care furnizează punctul final, acreditările și modelul țintei                                                       |
| `omniroute configure <target>` | 12               | Rețete de configurare interactivă susținute de comenzi `setup-*`                                                                      |
| comenzile `setup-*`            | 16               | Comenzi de configurare înregistrate, inclusiv configurarea editorului guided/manual                                                   |

Numărările reflectă [manifestul instrumentului](../../config/cli-tools-manifest.json) și [registrul de comenzi](../../bin/cli/commands/registry.mjs) pe 2026-11-17. O intrare în catalog nu implică un adaptor de lansare. Consultați [catalogul de instrumente CLI](../reference/CLI-TOOLS.md) pentru inventarul complet.

Există, de asemenea, un lansator generic — `omniroute run <target>` — care generează `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` sau `omp` cu env corect injectat, fără a scrie nicio configurație. Țintele și aliasurile lor provin din manifestul canonic `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), iar `omniroute completion` oferă aceleași cuvinte țintă derivate din manifest. `omniroute launch <tool>` pornește un instrument de codare acceptat cu un simbol de sesiune per lansare și o listă de modele construită de la furnizorii pe care i-ați conectat și pornește automat un gateway local când nu rulează niciunul (consultați [LAUNCH.md](./LAUNCH.md) ). Lansatoarele vechi pentru fiecare instrument — `omniroute launch` fără nume de instrument (Claude Code) și `omniroute launch-codex` (Codex) — rămân disponibile.

Integrarea furnizorului este disponibilă din același context local/remote. Comenzile API de mai jos păstrează autentificarea de gestionare separată de acreditările furnizorului și nu imprimă niciodată acreditările în ieșirea structurată:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Pentru scripturi, preferați `--credential-stdin` sau `--credential-env`; `--credential` este păstrat pentru utilizare locală controlată. `providers remove` necesită `--yes` pe un terminal non-interactiv, iar toate cele cinci comenzi onorează contextul activ sau opțiunile globale `--base-url`/`--api-key`.

Selectorii de furnizori resping prefixele, numele sau numele furnizorilor ambigue ID ; utilizați o conexiune completă ID atunci când mai multe conexiuni se potrivesc. Creați și editați comenzile citesc înapoi conexiunea salvată, iar eliminarea verifică că nu mai poate fi citită. Un import omite o pereche provider/name existentă. Intrările importate nu pot suprascrie punctul final de gestionare, contextul sau acreditările de gestionare furnizate CLI.

Pentru configurarea de bază unică, scrisă de mână, a celor mai bogate două integrări, consultați scufundările profunde per instrument:

- [Configurarea codului Claude](./CLAUDE-CODE-CONFIGURATION.md)
- [configurație Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — conduce o telecomandă OmniRoute (VPS / Tailnet) de pe laptop
- [Cod VS Copilot Chat](./VSCODE-COPILOT.md) — extensia OmniCopilot ; de asemenea, poate rula aceste comenzi `setup-*` pentru tine din interiorul editorului

---

## Masa principală

Fiecare comandă onorează** context activ** (setat cu `omniroute connect`, vezi [Remote Mode](./REMOTE-MODE.md) ) sau steaguri `--remote <url> --api-key <key>` explicite. „Local vs la distanță” de mai jos înseamnă: fără semnalizări, vizează `http://localhost:20128`; cu `--remote` (sau un context activ la distanță) configurează acel server ca backend și scrie configurația local. Rețetele bazate pe catalog preiau și modele de pe acel server.

| Comanda                    | Instrument                            | Ce scrie                                                                                                                                                                   | Steaguri cheie                                                                                                                             | Local vs la distanță |
| -------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                      | `~/.codex/<name>.config.toml` — un profil pentru fiecare model de text compatibil (`codex --profile <name>`)                                                               | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | ambele               |
| `omniroute setup-claude`   | Codul Claude                          | `~/.claude/profiles/<name>/settings.json` — un profil pentru fiecare model potrivit (`CLAUDE_CONFIG_DIR`)                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | ambele               |
| `omniroute setup-opencode` | OpenCode (compatibil cu openai)       | Furnizor `~/.config/opencode/opencode.json` — `omniroute` cu fiecare model de catalog (`opencode -m omniroute/<model>`)                                                    | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | ambele               |
| `omniroute setup-cline`    | Cline                                 | `~/.cline/data/{globalState,secrets}.json` (mod CLI ) + imprimă setările extensiei codului VS                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | ambele               |
| `omniroute setup-kilo`     | Cod Kilo                              | `~/.local/share/kilo/auth.json` (CLI) + îmbină `kilocode.*` în VS Cod `settings.json` dacă este prezent                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | ambele               |
| `omniroute setup-continue` | Continuare / `cn` CLI                 | Modele `~/.continue/config.yaml` — `provider: openai`, cheie prin `${{ secrets.OMNIROUTE_API_KEY }}`                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | ambele               |
| `omniroute setup-cursor`   | Cursor                                | Nimic — imprimă pașii din aplicație (configurația Cursor este SQLite opac)                                                                                                 | `--remote` `--api-key` `--only` `--port`                                                                                                   | ambele               |
| `omniroute setup-roo`      | Cod Roo                               | `~/.omniroute/roo-settings.json` (import document) + setează `roo-cline.autoImportSettingsPath` dacă există un cod VS `settings.json`                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | ambele               |
| `omniroute setup-crush`    | Zdrobi                                | `~/.config/crush/crush.json` — `openai-compat` provider, cheie prin `$OMNIROUTE_API_KEY`                                                                                   | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | ambele               |
| `omniroute setup-zed`      | Zed                                   | Furnizor `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modele ≤ 25 compatibile cu instrumente), cheie prin `$OMNIROUTE_API_KEY`                           | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | ambele               |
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
- `--model <id>` — necesar (sau ales interactiv) pentru instrumentele care nu au model de auto-descoperire: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Aceste instrumente acceptă și `--yes` pentru rulări non-interactive (care apoi necesită `--model`). `setup-opencode` ia `--model` pentru a seta modelul implicit de nivel superior. `setup-omp` are auto-descoperire a modelului, deci nu este necesar niciun semnal: `--model` fixează rolul `default` și `--role <name>=<id[:thinking]>` (repetabil sau `--roles-all`) îmbină pinii pentru fiecare rol în `modelRoles`; valorile `@alias` sunt cotate în YAML scris.
- `--model <id>` pe `omniroute run` urmează cablarea per-țintă a manifestului (`bin/cli/cli-manifest.mjs`):** ajutator** primește `--model openai/<id>`, și** cod deschis** şi** omp** primiți `--model omniroute/<id>` (prefixul este adăugat doar atunci când id-ul nu îl poartă deja);** qwen** şi** Gemenii** primiți id-ul textual;** claude** îl primește prin `ANTHROPIC_MODEL`,** gâscă** prin `GOOSE_MODEL`,** de ce coduri** prin `-P omniroute -m <id>` și** codex** via `-c model_providers.omniroute.*` args.**Qwen este singura țintă de rulare care necesită greu `--model`** — `omniroute run qwen` fără acesta iese din `2` cu o eroare explicită.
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
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` delegă în prezent la rețetele testate pentru `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` și `omp`. Intrările de catalog numai IDE, MITM și numai ghid rămân fluxuri `setup-*`/manual explicite și nu sunt prezentate ca ținte care pot fi lansate.

> `setup-opencode` este** compatibil openai ușor** integrarea OpenCode. Există, de asemenea, o integrare mai bogată a pluginului — `omniroute setup opencode` — care instalează `@omniroute/opencode-plugin`. Sunt comenzi diferite; tabelul de mai sus documentează `setup-opencode`.
>
> Pluginul vine în două pachete, unul pe OpenCode major, deoarece cele două încărcătoare se așteaptă la puncte de intrare diferite: `@omniroute/opencode-plugin` pentru OpenCode v1 și `@omniroute/opencode-plugin-v2` pentru OpenCode v2. Pachetul v2 este nou (`0.1.0`) și urmează un contract gazdă care este încă în mișcare, așa că citește forma OpenCode seeds în schița de catalog, mai degrabă decât să presupună una. Instalați-l adăugând o intrare `plugins` la `opencode.json`; `omniroute setup opencode` încă instalează pachetul v1. Opțiunile și ordinea de căutare a acreditărilor sunt în pachetul README.

---

## OpenCode 2.x: setări de compatibilitate de model

OpenCode 2.x (bifat la 2.4.5) citește un bloc `compatibility` opțional pe fiecare model. Îi spune OpenCode despre ciudateniile API din spatele acelui model. `setup-opencode` scrie niciunul. Blocul există doar în harta 2.x `providers`. Intrarea `provider` pe care o scrie `setup-opencode` nu are niciun câmp `compatibility` pe modelele sale, așa că adăugați un al doilea furnizor sub un nou id, cum ar `omniroute-compat`.

| Setare                                | Setează-l pentru                                                                | Ce OmniRoute cu el                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modele de gândire care au nevoie de raționamentul lor, cum ar fi DeepSeek, Kimi | OpenCode trimite câmpul de raționament pe fiecare mesaj de asistent anterior. Acest lucru activează și `requireReasoning`, pe care OpenCode îl activează deja pentru ID-urile modelului DeepSeek. OmniRoute păstrează `reasoning_content` în rândurile anterioare de apelare a instrumentelor pentru furnizorii care au nevoie de el.                                              |
| `supportsPromptCacheKey: true`        | Modele ale căror în amonte acceptă `prompt_cache_key`                           | OpenCode trimite apoi un `prompt_cache_key` stabil. OmniRoute păstrează o cheie trimisă de client în loc să o facă proprie, o folosește ca cheie de afinitate atunci când un combo comandă ținte pentru accesări în cache și o păstrează în corpul în format OpenAI. Scade cheia pentru NVIDIA NIM. Lăsați-l nesetat atunci când în amonte respinge câmpuri corporale necunoscute. |

`cacheFormat` nu are efect pentru modelele Claude servite de OmniRoute în modul implicit. OmniRoute își plasează propriile puncte de întrerupere în cache pe cererile Claude și elimină markerii `cache_control` pe care OpenCode îi adaugă, deoarece păstrează marcatorii client numai pentru codul Claude (și pentru markerii explici pe ținte DigitalOcean ). Setarea `Always Preserve Client Cache` o modifică pentru furnizorii care acceptă marcatori în format OpenAI.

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

Utilizați ID-urile modelului de la `/v1/models`. Selectați unul cu `opencode -m omniroute-compat/<model id>`. Consultați [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) pentru a afla cum OmniRoute restaurează raționamentul pe care un client o renunță.

---

## Utilizare locală

Cu OmniRoute care rulează pe `localhost:20128`, trebuie doar să rulați comanda de configurare pentru instrumentul dvs. Catalogul este preluat de pe serverul local.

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

Lansați fără a scrie nicio configurație (numai la injecție cu env):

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

## Qoder CLI ca furnizor personalizat (de mână)

Qoder CLI (`qodercli`) își poate trimite cererile către un punct final compatibil OpenAI pe care îl declarați ca furnizor personalizat. Nu există nicio comandă `setup-*` și nici un card de bord pentru aceasta, așa că editați singur fișierul de setări. Această secțiune este despre Qoder CLI ca client al OmniRoute. Furnizorul Qoder pe care îl apelează OmniRoute este descris în [Ghidul furnizorilor](../getting-started/PROVIDERS-GUIDE.md).

Adăugați furnizorul la `~/.qoder/settings.json` și păstrați cheile care sunt deja acolo:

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

Apoi exportați cheia și alegeți modelul cu `-m <provider id>/<model id>`. Adăugați `-p` pentru o alergare unică:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Baza URL.** Utilizați forma OpenAI cu `/v1`, ca mai sus. Qoder adaugă `/chat/completions` la calea lui `baseUrl`. Valoarea trebuie să fie un HTTP(S) URL fără acreditări, interogare sau fragment.
- **Cheie.** `apiKey` este necesar, iar clientul recomandă o referință de mediu, cum ar fi `$OMNIROUTE_API_KEY` astfel încât cheia să rămână în afara fișierului. Trimiteți-l ca simbol purtător (`authType: "bearer"`, implicit).
- **Id-ul furnizorului și cheia modelului.** Id-ul (`omniroute` de mai sus) începe cu o literă sau o cifră și conține doar litere, cifre, punct, liniuță și liniuță. `qoder` și `qwen-subscription` sunt rezervate. Qoder împarte valoarea `-m` la primul `/`: partea din stânga alege furnizorul, iar partea dreaptă este id-ul modelului, deci `-m omniroute/glm/glm-5.2` selectează modelul `glm/glm-5.2`.
- **Fereastra context.** Un model fără o intrare `models` primește valorile implicite conservatoare ale clientului. Listați fiecare model pe care îl utilizați și setați `contextWindow` la `context_length` său din `GET /v1/models`.
- **Cerință de cont.** Qoder permite rularea unui model de furnizor personalizat numai pentru un cont conectat care are comutatorul de caracteristică `allow_byok` la nivelul 2 sau mai mare. Alte conturi și conturi de servicii sunt refuzate înainte ca orice solicitare să ajungă OmniRoute. Furnizorii personalizați sunt, de asemenea, dezactivați în rulările `--bare`. Acesta este citit din sursa clientului și nu este testat cu un cont live.

---

## Convențiile de bază URL (care instrumente doresc `/v1`)

OmniRoute expune suprafața OpenAI la `/v1`, suprafața Anthropic la rădăcină și o suprafață Gemini nativă la `/v1beta`. Fiecare integrare este conectată la forma pe care o așteaptă instrumentul său (verificată în sursa comenzii):

| Integrare                                                                  | Baza URL scrisa | `/v1`?                                     |
| -------------------------------------------------------------------------- | --------------- | ------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | rădăcină        | Nu se — Cline `/v1/chat/completions`       |
| `setup-goose` (`OPENAI_HOST`)                                              | rădăcină        | Niciun — Goose anexează calea              |
| `setup-aider` (`OPENAI_API_BASE`)                                          | rădăcină        | Nu se — LiteLLM `/v1/chat/completions`     |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | `/v1`           | Da                                         |
| Crush, furnizor `anthropic` realizat manual (`base_url`)                   | rădăcină        | Nu — Crush adaugă `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | `/v1`           | Da                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | rădăcină        | Nu se adaugă codul — Claude `/v1/messages` |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | `/v1`           | Da                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | `/v1`           | Da                                         |
| `setup-omp` (`providers.omniroute.baseUrl` în `~/.omp/agent/models.yml`)   | `/v1`           | Da                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | rădăcină        | Nu — SDK adaugă `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` în profilul de autentificare)          | rădăcină        | Nu se adaugă codul — Claude `/v1/messages` |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | `/v1`           | Da — WhyCodes postează `/chat/completions` |

Notă Crush: un furnizor Crush de tip `anthropic` (sau `messages`) nu scoate `/v1` din `base_url`, așa că un URL de bază care se termină în `/v1` face Crush post `/v1/v1/messages`. OmniRoute servește și calea dublată (este rescris în `/v1/messages`), dar rădăcina URL este forma curată. Furnizorul `openai-compat` pe care îl scrie `setup-crush` este un tip diferit și păstrează `/v1`.

---

## Anthropic Format de mesaje pentru furnizorii personalizați

Cline, jcode și OpenCode pot vorbi și cu OmniRoute în formatul Anthropic Messages. Nicio comandă `setup-*` nu scrie acest formular, așa că îl setați manual. Două reguli le acoperă pe toate:

- **Baza URL trebuie să se termine în `/v1`.** Acești clienți atașează `/messages` la baza URL, iar OmniRoute servește numai `/v1/messages`. Nu are nicio rută `/messages` goală sau rescriere, așa că `http://localhost:20128` fără `/v1` nu funcționează.
- **Trimiteți cheia OmniRoute ca `x-api-key`** împreună cu antetul `anthropic-version`. Toți cei trei clienți le trimit pe amândouă. `Authorization: Bearer` este de asemenea acceptat.

| Client           | Unde să-l setați                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` al furnizorului `anthropic` (vezi mai jos)                   |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, modul cheie API (o autentificare OAuth îl ignoră) |
| OpenCode 2.4.5   | `options.baseURL` al unui furnizor care utilizează `@ai-sdk/anthropic` (vezi mai jos)             |

**Cline.** `cline auth` respinge `--baseurl` pentru furnizorul `anthropic`, deci scrieți URL de bază în fișierul `settings/providers.json` din directorul de date Cline. Păstrați orice alți furnizori deja în fișier:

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

Pentru Cline calea compatibilă cu OpenAI scrisă de `setup-cline` rămâne implicită. Folosiți formularul de mai sus numai când doriți formatul Mesaje.

**jcode.** În modul API-key, jcode postează în `$ANTHROPIC_BASE_URL/messages` cu `x-api-key` și `anthropic-version`. Setați cheia așa cum se așteaptă jcode pentru o cheie Anthropic API (variabila `ANTHROPIC_API_KEY` ) și puneți cheia OmniRoute acolo. Dacă `ANTHROPIC_AUTH_TOKEN` este setat, jcode folosește acea valoare în schimb și o trimite ca `Authorization: Bearer`.

**OpenCode.** Adăugați un al doilea furnizor lângă cel pe care îl scrie `setup-opencode`. Păstrați referința `{env:OMNIROUTE_API_KEY}` astfel încât cheia să rămână în afara fișierului:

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

OpenCode dezlipește un `/` de la baza URL și adaugă `/messages`. Nu adaugă nicio `/v1`, așa că scrieți-l singur. Selectați modelul cu `opencode -m omniroute-anthropic/<model>`.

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

## Actualizați un Antigravity CLI instalat

Pe mașina pe care rulați Antigravity CLI, utilizați:

```bash
omniroute runtime update-agy
agy --version
```

Comanda găsește `agy` pe PATH al terminalului dvs. (`agy.exe` pe Windows) și rulează [actualizatorul nativ](https://antigravity.google/docs/cli/reference#command-line-subcommands) al Google. Actualizatorul selectează cea mai nouă versiune și raportează rezultatul în terminalul dvs. Are nevoie de acces la rețea la Google și permisiune de scriere pentru instalare. Setați `HTTPS_PROXY` în terminal înainte de a rula comanda dacă rețeaua necesită un proxy. Reporniți orice sesiuni Antigravity care rulează după finalizarea unei actualizări.

---

## DeepSeek (`dsh`) manual

`omniroute launch deepseek` configurează Harness DeepSeek pentru o sesiune fără a vă atinge fișierele (consultați [LAUNCH.md](./LAUNCH.md) ). Pentru a utiliza în schimb o configurare persistentă, îndreptați hamul către OmniRoute. Nu există nicio comandă `setup-*` și nici un card de bord pentru aceasta.

DeepSeek Harness vorbește cu DeepSeek Messages API (formatul Anthropic Messages) și postează pe `<base>/v1/messages`. OmniRoute deservește acea rută.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Baza URL.** Utilizați rădăcina OmniRoute fără `/v1`, ca mai sus. Hamul adaugă `/v1/messages`. Refolosește un segment `/v1` final exact, deci `http://127.0.0.1:20128/v1` dă același URL. Orice alt prefix de cale rămâne în fața lui `/v1/messages`: `http://host/api` postează în `/api/v1/messages`. Valoarea trebuie să fie un HTTP(S) URL fără acreditări, interogare sau fragment.
- **Unde se citește.** Hamul citește acea variabilă din mediul care începe `dsh` sau de la `$DSH_HOME/.env`. Un `.env` dintr-un director de proiect este ignorat intenționat.
- **Cheie.** `DEEPSEEK_API_KEY` este trimis ca `x-api-key` împreună cu `anthropic-version`. OmniRoute acceptă acea pereche ca cheie API, așa că puneți o cheie OmniRoute acolo.
- **Lista de modele.** Hamul cere `/models` doar pe originea oficiala DeepSeek. Prin OmniRoute nu listează modele, așa că declarați-le pe cele pe care le doriți în intrarea `llm-deepseek` a `$DSH_HOME/profiles/<profile>/cordis.patch.yml` și reformulați câmpurile pe care le păstrați:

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

  Înlocuirea `models` înlocuiește întreaga listă. Id-ul modelului merge la OmniRoute neschimbat.

- **Id-ul sesiunii.** Hamul își trimite id-ul de sesiune în `x-deepseek-harness-session-id`. OmniRoute nu citește acel antet, așa că fixarea contului după sesiune revine la primul mesaj al conversației.

---

## Măturarea fumului real (înscriere)

Regresia deterministă a planului de lansare rulează în CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Pentru a valida fișierele binare REAL pe un server REAL OmniRoute, există un sistem de înscriere la `tests/integration/upstream-cli-smoke.int.test.ts`. Nu rulează niciodată automat (fiecare sub-test omite, cu excepția cazului în care `RUN_CLI_SMOKE=1`), trece acreditările prin env-var NAME (niciodată după valoare), elimină șirurile în formă de cheie din orice ieșire înregistrată, omite ținte al căror binar nu este instalat și clasifică eșecurile ca auth / upstream / config în loc de un boolean simplu:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opțional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` restricționează măturarea; `OMNIROUTE_SMOKE_TIMEOUT_MS` anulează timpul de expirare de 120 de secunde per țintă.

---

## Deconectați, reconectați sau dezinstalați

`omniroute config disconnect <tool>` scoate OmniRoute din Claude Code (`claude`) sau Codex (`codex`). Când există o copie de rezervă dinainte de OmniRoute, aceasta pune înapoi valorile pe care le aveau acele setări acolo. Codex `OPENAI_API_KEY` din `~/.codex/auth.json` este o excepție: este doar eliminat, niciodată restaurat, așa că puneți-vă singur cheia înapoi dacă ați avut una. `omniroute config reconnect <tool>` copiază setările OmniRoute înapoi din cea mai nouă copie de rezervă realizată în timp ce instrumentul era conectat. Ambele funcționează cu OmniRoute oprit: editează propriile fișiere ale instrumentului și refolosesc copiile de rezervă în `<DATA_DIR>/backups/<tool>/`. Vedeți [Când OmniRoute în sine este inaccesibil](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Codul Claude contează ca fiind conectat la OmniRoute atunci când `env.ANTHROPIC_BASE_URL` său este o adresă localhost pe portul lui OmniRoute, sau un URL OmniRoute a scris acolo: tabloul de bord Aplicați și `omniroute config set claude` înregistrează fiecare URL pe care îl scriu în `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Orice alt URL este propriul dvs. furnizor, pe care `disconnect` îl restaurează și `reconnect` îl înlocuiește. Cardul de bord folosește același test. O telecomandă sau un tunel URL care l-ați introdus manual în `settings.json` contează odată ce îl aplicați din OmniRoute.

`omniroute uninstall` elimină pachetul global npm și păstrează directorul de date. `omniroute uninstall --full` șterge, de asemenea, directorul de date, după ce a copiat din acesta copiile de siguranță ale configurației clientului. Consultați [Ghidul de dezinstalare](./UNINSTALL.md).

## Vezi de asemenea

- [Claude Code configuration](./CLAUDE-CODE-CONFIGURATION.md) — the deeper Claude Code guide
- [Codex CLI configuration](./CODEX-CLI-CONFIGURATION.md) — configurarea de bază `[model_providers.omniroute]` unică
- Contexte — [Remote Mode](./REMOTE-MODE.md), jetoane de acces cu scop, conducerea unui server la distanță
- [CLI Tools face referire la](../reference/CLI-TOOLS.md) — la catalogul complet de instrumente acceptate paginile tabloului de bord +
- [Ghid de instalare](./SETUP_GUIDE.md) — metode de instalare și prima rulare onboarding
- [Afinitatea sesiunii](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` păstrează un cont pe sesiune pentru orice furnizor, inclusiv Qoder; `0` implicit o lasă dezactivată
- [Dezinstalați Ghidul](./UNINSTALL.md) — pentru a reveni la configurația clientului și eliminați OmniRoute
