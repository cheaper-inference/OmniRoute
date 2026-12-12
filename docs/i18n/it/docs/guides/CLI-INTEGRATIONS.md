# CLI Integrations (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Per il manifest eseguibile condiviso, gli ambienti figlio con restrizioni e la configurazione Gemini persistente, vedere [contratti di lancio CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute fornisce una famiglia di comandi `setup-*` che configurano una codifica CLI (Codex, Claude Code, OpenCode, Cline, …) per utilizzare OmniRoute come backend — in modo che lo strumento comunichi** uno** endpoint e OmniRoute instradano al provider giusto con fallback automatico. I comandi di installazione utilizzano il contesto OmniRoute locale o remoto attivo e configurano lo strumento** tuo** macchina. Le ricette basate su catalogo recuperano i modelli dal server; le ricette a modello singolo accettano `--model` o richiedono un modello ID. La chiave API fa riferimento a una variabile di ambiente ovunque lo strumento la supporti. I comandi che mantengono un file di ambiente locale dello strumento sono indicati di seguito.

Il catalogo e i comandi di automazione coprono diversi set di strumenti:

| Superficie                     | Contare | Cosa significa                                                                                 |
| ------------------------------ | ------- | ---------------------------------------------------------------------------------------------- |
| Catalogo degli strumenti       | 39      | Strumenti e agenti di codifica documentati, comprese integrazioni manuali e IDE                |
| `omniroute run <target>`       | 8       | Avvia gli adattatori che forniscono l'endpoint, le credenziali e il modello della destinazione |
| `omniroute configure <target>` | 12      | Ricette di configurazione interattive supportate dai comandi `setup-*`                         |
| `setup-*`                      | 16      | Comandi di configurazione registrati, inclusa la configurazione dell'editor guided/manual      |

I conteggi riflettono il [manifesto dello strumento](../../config/cli-tools-manifest.json) e [il registro dei comandi](../../bin/cli/commands/registry.mjs) il 17-11-2026. Una voce di catalogo non implica un adattatore di lancio. Consulta il [catalogo degli strumenti CLI](../reference/CLI-TOOLS.md) per l'inventario completo.

C'è anche un launcher generico — `omniroute run <target>` — che genera `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` o `whycodes` con l'env corretto inserito, senza scrivere alcuna configurazione. I target e i relativi alias provengono dal manifest canonico `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`) e `omniroute completion` offre le stesse parole target derivate dal manifest. `omniroute launch <tool>` avvia uno strumento di codifica supportato con un token di sessione per avvio e un elenco di modelli creato dai provider connessi e avvia automaticamente un gateway locale quando nessuno viene eseguito (vedere [LAUNCH.md](./LAUNCH.md) ). I lanciatori legacy per strumento — `omniroute launch` senza nome strumento (Claude Code) e `omniroute launch-codex` (Codex) — rimangono disponibili.

L'onboarding del fornitore è disponibile dallo stesso contesto local/remote. I comandi API-first riportati di seguito mantengono l'autenticazione di gestione separata dalle credenziali del provider e non stampano mai una credenziale nell'output strutturato:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Per gli script, preferisci `--credential-stdin` o `--credential-env`; `--credential` viene mantenuto per uso locale controllato. `providers remove` richiede `--yes` su un terminale non interattivo e tutti e cinque i comandi rispettano il contesto attivo o le opzioni globali `--base-url`/`--api-key`.

I selettori dei fornitori rifiutano prefissi, nomi o nomi di fornitori ambigui ID ; utilizzare una connessione completa ID quando più connessioni corrispondono. I comandi di creazione e modifica rileggono la connessione salvata e la rimozione verifica che non sia più leggibile. Un'importazione salta una coppia provider/name esistente. Le voci importate non possono sovrascrivere l'endpoint di gestione, il contesto o le credenziali di gestione fornite a CLI.

Per la configurazione di base una tantum scritta a mano delle due integrazioni più ricche, consulta gli approfondimenti per strumento:

- [Claude Configurazione del codice](./CLAUDE-CODE-CONFIGURATION.md)
- [configurazione Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Modalità remota](./REMOTE-MODE.md) — guida uno OmniRoute remoto (VPS / Tailnet) dal tuo laptop
- [VS Codice Copilot Chat](./VSCODE-COPILOT.md) — l'estensione OmniCopilot ; può anche eseguire questi comandi `setup-*` dall'interno dell'editor

---

## Tavolo maestro

Ogni comando onora il** contesto attivo** (impostato con `omniroute connect`, vedere [Remote Mode](./REMOTE-MODE.md) ) o flag `--remote <url> --api-key <key>` espliciti. "Locale vs remoto" di seguito significa: senza flag prende di mira `http://localhost:20128`; con `--remote` (o un contesto remoto attivo) configura quel server come backend e scrive la configurazione localmente. Anche le ricette basate sul catalogo recuperano i modelli da quel server.

| Comando                    | Attrezzo                          | Cosa scrive                                                                                                                                                                                    | Flag chiave                                                                                                                                | Locale vs remoto |
| -------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                  | `~/.codex/<name>.config.toml` — un profilo per modello di testo compatibile (`codex --profile <name>`)                                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Entrambi         |
| `omniroute setup-claude`   | Codice Claude                     | `~/.claude/profiles/<name>/settings.json` — un profilo per modello abbinato (`CLAUDE_CONFIG_DIR`)                                                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Entrambi         |
| `omniroute setup-opencode` | OpenCode (compatibile con openai) | fornitore `~/.config/opencode/opencode.json` — `omniroute` con ogni modello di catalogo (`opencode -m omniroute/<model>`)                                                                      | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Entrambi         |
| `omniroute setup-cline`    | Cline                             | `~/.cline/data/{globalState,secrets}.json` (modalità CLI ) + stampa le impostazioni dell'estensione del codice VS                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Entrambi         |
| `omniroute setup-kilo`     | Codice Kilo                       | `~/.local/share/kilo/auth.json` (CLI) + unisce `kilocode.*` in VS Codice `settings.json` se presente                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Entrambi         |
| `omniroute setup-continue` | Continua / `cn` CLI               | modelli `~/.continue/config.yaml` — `provider: openai`, chiave tramite `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                      | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Entrambi         |
| `omniroute setup-cursor`   | Cursor                            | Niente — stampa i passaggi in-app (Cursor config è opaco SQLite)                                                                                                                               | `--remote` `--api-key` `--only` `--port`                                                                                                   | Entrambi         |
| `omniroute setup-roo`      | Codice Roo                        | `~/.omniroute/roo-settings.json` (importa doc) + imposta `roo-cline.autoImportSettingsPath` se esiste un codice VS `settings.json`                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Entrambi         |
| `omniroute setup-crush`    | Schiacciare                       | `~/.config/crush/crush.json` — fornitore `openai-compat`, chiave tramite `$OMNIROUTE_API_KEY`                                                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Entrambi         |
| `omniroute setup-zed`      | Zed                               | fornitore `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modelli ≤ 25 compatibili con gli strumenti), chiave tramite `$OMNIROUTE_API_KEY`                                      | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Entrambi         |
| `omniroute setup-goose`    | Oca                               | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + stampa la ricetta env                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Entrambi         |
| `omniroute setup-aider`    | Aiutante                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + stampa la ricetta env                                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Entrambi         |
| `omniroute setup-qwen`     | Codice Qwen                       | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Entrambi         |
| `omniroute setup-gemini`   | Gemini CLI (nativo Gemini API)    | selezione e modello di autenticazione `~/.gemini/settings.json` — ; Chiave `~/.gemini/.env` —, root del server e ambiente Gemini                                                               | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Entrambi         |
| `omniroute setup-5dive`    | 5 immersioni (flotta agente)      | Niente sotto `$HOME` — scrive un 5dive** profilo di autenticazione** (`/var/lib/5dive/auth-profiles/<name>/`) tramite `5dive agent auth set`; solo root, viene eseguito sull'host della flotta | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Entrambi         |
| `omniroute setup-whycodes` | WhyCodes                          | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); il percorso è `$WHYCODES_HOME/config.toml` o `~/.whycodes/config.toml`                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Entrambi         |
| `omniroute run <target>`   | Lancio del runtime (generico)     | Niente — genera `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` con i giusti env e args; Qwen e Gemini utilizzano una casa isolata temporanea                           | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Entrambi         |
| `omniroute launch`         | Codice Claude                     | Niente — genera `claude` con `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` iniettato                                                                                                             | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Entrambi         |
| `omniroute launch <tool>`  | Qualsiasi strumento lanciabile    | Niente nella tua configurazione: configurazione per avvio in una directory temporanea privata, un token di sessione                                                                            | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Entrambi         |
| `omniroute launch-codex`   | OpenAI Codex CLI                  | Niente — genera `codex` con il provider `omniroute` inserito tramite i flag `-c`                                                                                                               | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Entrambi         |

Note sui flag (verificati nell'origine del comando):

- `--remote <url>` — utilizza uno OmniRoute remoto (sostituisce `--port` e il contesto attivo). `--api-key <key>` fornisce le credenziali per quel server (il valore predefinito è `OMNIROUTE_API_KEY` env var o il token del contesto attivo).
- `--only <patterns>` — sottostringhe separate da virgole; mantieni solo il modello IDs corrispondente (ad esempio `--only glm,kimi`). Disponibile su `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — stampa esattamente ciò che verrebbe scritto senza toccare il filesystem. Disponibile su ogni comando `setup-*`** tranne** `setup-cursor` (che non scrive mai un file).
- `--model <id>` — richiesto (o selezionato in modo interattivo) per gli strumenti che non dispongono del rilevamento automatico del modello: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Questi strumenti accettano anche `--yes` per esecuzioni non interattive (che quindi richiedono `--model`). `setup-opencode` utilizza `--model` per impostare il modello di livello superiore predefinito.
- `--model <id>` su `omniroute run` segue il cablaggio per destinazione del manifest (`bin/cli/cli-manifest.mjs`):** aiutante** riceve `--model openai/<id>` e** opencode** `--model omniroute/<id>` (il prefisso viene aggiunto solo quando l'id non lo riporta già);** qwen** E** Gemelli** ricevere l'id parola per parola;** claude** lo ottiene tramite `ANTHROPIC_MODEL`,** oca** tramite `GOOSE_MODEL`,** whycodes** tramite `-P omniroute -m <id>` e** codice** tramite `-c model_providers.omniroute.*` args.**Qwen è l'unico target di esecuzione che richiede fortemente `--model`** — `omniroute run qwen` senza di esso esce `2` con un errore esplicito.
- `--port <port>` — porta OmniRoute locale (default `20128`, ignorato quando `--remote` è impostato). Presente su tutti `setup-*` ed entrambi i launcher.
- Codici di uscita `omniroute run` : il codice di uscita del figlio CLI viene propagato alla lettera; `2` = argomenti non validi (destinazione non supportata, `--model` richiesto mancante, protezione del contenitore); `127` = il binario di destinazione non è in `PATH`; `130`/`143`/`129` quando il lancio viene terminato da `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = altro errore di avvio del runtime.
- I due lanciatori (`launch`, `launch-codex`) accettano `--profile <name>` per selezionare un profilo scritto da `setup-claude` / `setup-codex`, oltre ad argomenti pass-through per il binario `claude` / `codex` sottostante.

Il selettore interattivo è condiviso anche dalle ricette di setup:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
```

`configure` attualmente delega alle ricette testate per `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive` e `whycodes`. Le voci del catalogo solo IDE, MITM e solo guida rimangono flussi `setup-*`/manual espliciti e non vengono presentate come destinazioni avviabili.

> `setup-opencode` è il** leggero e compatibile con openai** integrazione OpenCode. C'è anche un'integrazione plugin più ricca — `omniroute setup opencode` — che installa `@omniroute/opencode-plugin`. Sono comandi diversi; la tabella sopra documenta `setup-opencode`.
>
> Il plugin è disponibile in due pacchetti, uno per OpenCode major, perché i due caricatori si aspettano punti di ingresso diversi: `@omniroute/opencode-plugin` per OpenCode v1 e `@omniroute/opencode-plugin-v2` per OpenCode v2. Il pacchetto v2 è nuovo (`0.1.0`) e segue un contratto host che è ancora in movimento, quindi legge la forma OpenCode seed nella bozza del catalogo anziché assumerne una. Installalo aggiungendo una voce `plugins` a `opencode.json`; `omniroute setup opencode` installa comunque il pacchetto v1. Le opzioni e l'ordine di ricerca delle credenziali si trovano nel pacchetto README.

---

## Utilizzo locale

Con OmniRoute in esecuzione su `localhost:20128`, è sufficiente eseguire il comando di configurazione per il proprio strumento. Il catalogo viene recuperato dal server locale.

```bash
# Codex: scrive un profilo per ogni modello corrispondente in ~/.codex/
omniroute setup-codex
codex --profile glm52            # usa un profilo generato

# Claude Code: scrive i profili per modello, quindi ne avvia uno
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: scrive il provider compatibile con OpenAI con tutti i modelli del catalogo
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenziata tramite {env:OMNIROUTE_API_KEY}, mai salvata su disco
opencode -m omniroute/glm/glm-5.2 "..."

# Gli strumenti senza rilevamento automatico richiedono un modello esplicito:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Anteprima senza scrivere nulla:
omniroute setup-continue --dry-run
```

Avvia senza scrivere alcuna configurazione (solo iniezione delle variabili d'ambiente):

```bash
omniroute launch                 # Claude Code → OmniRoute locale
omniroute launch-codex           # Codex CLI → OmniRoute locale
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Percorso esplicito del comando: inoltra tutto ciò che segue --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Utilizzo remoto

Indirizza qualsiasi comando di configurazione verso un'istanza OmniRoute remota con `--remote` + `--api-key`. Il catalogo viene recuperato dall'istanza remota; la configurazione viene scritta sul computer locale.

```bash
# OpenCode verso un VPS remoto, mantenendo solo i modelli glm/kimi
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # esporta prima OMNIROUTE_API_KEY

# Profili Codex da un catalogo remoto
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Avvia una CLI direttamente verso l'istanza remota
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Anziché specificare ogni volta `--remote`/`--api-key`, accedi una volta e lascia che il **contesto attivo** li fornisca automaticamente:

```bash
omniroute connect 192.168.0.15        # genera un token con ambito limitato e salva il contesto
omniroute setup-codex                 # ← ora usa il catalogo remoto
omniroute setup-opencode              # ← lo stesso
omniroute launch                      # ← Claude Code verso l'istanza remota
```

Consulta [Modalità remota](./REMOTE-MODE.md) per informazioni su contesti, ambiti e gestione dei token.

---

## 5 flotte di agenti subacquei

[5dive](https://5dive.ai) gestisce una flotta di agenti di codifica di lunga durata, ciascuno un'unità systemd sotto il proprio utente Unix. Non è una codifica CLI stessa, quindi non c'è nulla per `omniroute run` per avviare — `5dive` è un** solo configurazione** bersaglio.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Entrambe le forme scrivono 5dive** profilo di autenticazione** , e ogni posto `claude` associato a quel profilo comunica con OmniRoute. Tre cose sono specifiche per questo obiettivo:

- **Funziona sull'host della flotta, come root.** I verbi di 5dive agiscono sulle unità systemd locali e su una directory di stato di proprietà della root; non esiste una modalità remota. La ricetta viene rieseguita tramite `sudo` quando non è già root (`--no-sudo` lo disattiva e stampa invece il comando).
- **L'endpoint deve essere `https://` a meno che non sia loopback.** La chiave API dell'agente cavalca quella URL su ogni richiesta e 5dive rifiuta un endpoint off-box in testo normale. Un indirizzo LAN privato non fa eccezione.
- **Il perno del modello di ciascun sedile supera il profilo.** Il profilo contiene `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ma un posto ancora bloccato su un ID modello di serie fallisce il suo primo turno con _"Si è verificato un problema con il modello selezionato"_. Passare `--agent <name>` (ripetibile) per appuntare anche i sedili; la ricetta stampa il comando quando non lo fai.

La chiave API viene consegnata a 5 immersioni** stdin** (`--api-key=-`), quindi non appare mai nell'output `ps`.

Puntando il profilo verso uno OmniRoute** combinato** piuttosto che un singolo modello è ciò che determina il failover del fornitore della flotta: quando l'endpoint primario è andato completamente giù a metà turno nell'esecuzione registrata su [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), l'agente ha completato i passaggi rimanenti sul fallback e non è mai emersa l'interruzione.

---

## Convenzioni base URL (quali strumenti vogliono `/v1`)

OmniRoute espone la superficie OpenAI in `/v1`, la superficie Anthropic alla radice e una superficie Gemini nativa in `/v1beta`. Ogni integrazione è collegata al modulo previsto dal suo strumento (verificato nell'origine del comando):

| Integrazione                                                               | Base URL scritta | `/v1`?                                       |
| -------------------------------------------------------------------------- | ---------------- | -------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | radice           | No: Cline aggiunge `/v1/chat/completions`    |
| `setup-goose` (`OPENAI_HOST`)                                              | radice           | No: Goose aggiunge il percorso               |
| `setup-aider` (`OPENAI_API_BASE`)                                          | radice           | No: LiteLLM aggiunge `/v1/chat/completions`  |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | con `/v1`        | SÌ                                           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | con `/v1`        | SÌ                                           |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | radice           | No: il codice Claude aggiunge `/v1/messages` |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | con `/v1`        | SÌ                                           |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | con `/v1`        | SÌ                                           |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | radice           | No, SDK aggiunge `/v1beta/models/…`          |
| `setup-5dive` (`ANTHROPIC_BASE_URL` nel profilo di autenticazione)         | radice           | No: il codice Claude aggiunge `/v1/messages` |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | con `/v1`        | Sì, WhyCodes pubblica `/chat/completions`    |

---

## Mantenere le dipendenze native in aggiornamento: `--include=optional`

Quando aggiorni con `omniroute update` (dopo aver confermato o con `--apply`), OmniRoute esegue l'installazione con `--include=optional` integrato:

```bash
npm install -g omniroute@latest --include=optional
```

Questo è** non** un flag che passi a `omniroute update` — viene sempre applicato dall'aggiornamento. Garantisce che `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, lo stack LLMLingua SLM ) sopravviva all'aggiornamento anche se la configurazione di npm ha `omit=optional` impostato, che altrimenti eliminerebbe silenziosamente il driver SQLite nativo e l'associazione del portachiavi del sistema operativo. Per visualizzare in anteprima il comando esatto senza applicarlo:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Altri flag `omniroute update` (verificati nel sorgente): `--check` (uscita 1 se obsoleto), `--apply` (installa senza richiesta), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (vedi sotto).

### Ripristino da un aggiornamento non riuscito: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (disattivato per impostazione predefinita) installa esattamente la nuova versione e, se non è possibile dimostrarne l'integrità, ripristina la versione precedente e i relativi dati. Il pulsante di aggiornamento del dashboard fa lo stesso quando il flag di funzionalità `MANAGED_UPDATE_ROLLBACK_ENABLED` è attivo (vedi [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Con l'opzione o il flag disattivato, `omniroute update` e la dashboard si comportano esattamente come prima.

**Supportato:** un'installazione npm globale su Linux, in esecuzione come servizio gestito dalla CLI (`omniroute serve --daemon`, il file pid sotto `DATA_DIR/server/`).** Non supportato** (l'aggiornamento mantiene il flusso di oggi, con un messaggio che spiega il motivo): Docker, Electron, Windows, installazioni dal sorgente, il supervisore in primo piano (`omniroute serve` senza `--daemon`) e servizi gestiti da systemd o pm2. Un host supportato viene rifiutato prima che cambi qualcosa quando è in esecuzione un altro aggiornamento gestito o quando il disco non può contenere lo snapshot.

Cosa fa, in ordine:

1. Pre-flight: controlla il taglio precedente, la versione installata, l'ambiente del servizio (directory dati, porta, no TLS) e lo spazio libero su disco.
2. Avvia un coordinatore distaccato che viene eseguito da una copia esterna all'albero dei pacchetti, perché `npm install -g` sostituisce quell'albero. Richiede un lock esclusivo e ne registra lo stato in `DATA_DIR/managed-update/<operation id>/state.json`.
3. Arresta il servizio, quindi copia `DATA_DIR` (senza `managed-update/`) e il pacchetto installato nella directory dell'operazione.
4. Esegue `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, riavvia il servizio e attende fino a 3 minuti che sia pronto.
5. Prontezza significa un processo che non è uno di quelli arrestati, la versione di destinazione su disco e `/api/health/ping` che risponde 200 (controlla SQLite). I 200 di un vecchio processo non contano mai.
6. Se fallisce, arresta il candidato, sposta da parte i dati del candidato e l'albero dei pacchetti falliti (`candidate-data/` e `<package>.failed-<id>`; vengono conservati per la diagnosi, mai cancellati), ripristina l'istantanea una volta, avvia la versione precedente e la dimostra pronta allo stesso modo.

Il risultato è uno tra `updated`, `rolled-back` (uscita 1, la versione precedente viene eseguita di nuovo), `manual-recovery` (uscita 1) o `unsupported`. Dopo `manual-recovery` lo snapshot viene conservato e il comando stampa i passaggi; in breve: esegui `omniroute stop`, sposta i contenuti attuali `DATA_DIR` da parte (non eliminarli), copia `DATA_DIR/managed-update/<operation id>/data-snapshot/` indietro, reinstalla la versione precedente se necessario (`npm install -g omniroute@<previous>`), quindi `omniroute serve --daemon`. Una copia del pacchetto precedente si trova accanto allo snapshot dei dati (`previous-package/`). In caso di successo e in caso di rollback pulito, le copie dello snapshot vengono rimosse; il file di stato, i log e gli artefatti di errore conservati rimangono.

Limiti da conoscere: il servizio è inattivo mentre il pacchetto viene scambiato e il candidato risponde al traffico reale durante la finestra di disponibilità. Una sessione del dashboard rileva una breve interruzione; la pagina mantiene l'ultima fase nota e legge il risultato finale tramite id (`GET /api/system/version?operationId=<id>`, management auth) una volta ripristinato il server.

---

## CLI di Google Gemini tramite `omniroute run gemini`

Contratto verificato con `@google/gemini-cli` 0.50.0: la CLI rispetta
`GOOGLE_GEMINI_BASE_URL` e invia `POST /v1beta/models/<model>:generateContent`
(e `:streamGenerateContent?alt=sse`) a tale URL, che corrisponde esattamente all'interfaccia Gemini
nativa di OmniRoute (`/v1beta`). `omniroute run gemini` configura tutto automaticamente:

- `GOOGLE_GEMINI_BASE_URL` → l'URL di base OmniRoute attivo (radice, senza `/v1`);
- `GEMINI_API_KEY` → la credenziale OmniRoute risolta (opzione/ambiente/contesto);
- una **`GEMINI_CLI_HOME` temporanea e isolata**, il cui `.gemini/settings.json`
  seleziona l'autenticazione `gemini-api-key`, affinché una sessione Google OAuth memorizzata (Code Assist)
  non prevalga mai sull'avvio indirizzato a OmniRoute; viene rimossa dopo l'uscita;
- **igiene dell'ambiente**: dall'ambiente del processo figlio vengono rimosse `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` e `GOOGLE_GENAI_USE_GCA` (che reindirizzerebbero
  l'autenticazione a Vertex/Code Assist) e viene impostata `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  come ulteriore misura di sicurezza; agli altri target di `run` viene applicato lo stesso
  trattamento per le rispettive variabili in conflitto;
- inserimento di `--model <id>` da `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Il controllo dell'attendibilità dell'area di lavoro di Gemini si applica anche in modalità headless: passa
personalmente `--skip-trust` (oppure contrassegna interattivamente la directory come attendibile); il programma di avvio
non lo aggira deliberatamente. Questo programma di avvio è distinto dalla **registrazione
ACP** (`src/lib/acp/registry.ts`, `gemini --acp`), che rimane
l'integrazione con il protocollo degli agenti per `/dashboard/acp-agents`.

---

## Verifica smoke reale (opt-in)

Le esecuzioni deterministiche di regressione del piano di avvio vengono effettuate nella CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Per convalidare i binari REALI rispetto a un server
OmniRoute REALE, è disponibile un harness opt-in in
`tests/integration/upstream-cli-smoke.int.test.ts`. Non viene mai eseguito automaticamente
(ogni sotto-test viene ignorato a meno che `RUN_CLI_SMOKE=1`), passa la credenziale tramite il NOME
della variabile di ambiente (mai tramite il valore), oscura le stringhe con formato simile a una chiave in qualsiasi output registrato, ignora
i target il cui binario non è installato e classifica gli errori come
autenticazione / upstream / configurazione anziché come semplice valore booleano:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opzionale: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` limita la verifica;
`OMNIROUTE_SMOKE_TIMEOUT_MS` sostituisce il timeout predefinito di 120 secondi per ciascun target.

---

## Vedi anche

- [Configurazione di Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — la guida approfondita a Claude Code
- [Configurazione di Codex CLI](./CODEX-CLI-CONFIGURATION.md) — la configurazione di base iniziale di `[model_providers.omniroute]`
- [Modalità remota](./REMOTE-MODE.md) — contesti, token di accesso con ambito limitato e controllo di un server remoto
- [Riferimento degli strumenti CLI](../reference/CLI-TOOLS.md) — il catalogo completo degli strumenti supportati e delle pagine della dashboard
- [Guida alla configurazione](./SETUP_GUIDE.md) — metodi di installazione e procedura guidata per il primo avvio
