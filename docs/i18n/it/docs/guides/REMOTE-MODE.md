# Remote Mode (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Esegui `omniroute` CLI sul tuo laptop mentre OmniRoute stesso viene eseguito da qualche altra parte (uno VPS, un server domestico, un'altra macchina sulla tua Tailnet). Accedi una volta con `omniroute connect` e da quel momento in poi i comandi CLI prendono di mira quel server remoto — stessi comandi, stesso output, appena eseguiti sul remoto. Alcuni possono agire solo sulla macchina su cui girano: vedi [Comandi che rimangono sulla tua macchina](#commands-that-stay-on-your-machine).

Non esiste un secondo strumento da installare: la modalità remota è la normale `omniroute` CLI con ambito più** token di accesso** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Come funziona

```
il tuo laptop                            OmniRoute remoto (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (password → token)         │
│  contesto: vps     │ ───────────────►  │ genera un token di accesso     │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ ogni route di gestione, con    │
│ scrive le config   │ ◄───────────────  │ verifica dell'ambito del token│
│ LOCALMENTE         │                   └───────────────────────────────┘
└────────────────────┘
```

- I **contesti** memorizzano un server ciascuno (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` cambia il server attivo; `default` è locale.
- I **token di accesso** (`oma_live_…`) autorizzano i comandi di gestione. Sono
  distinti dalle chiavi API di inferenza (`sk-…`, utilizzate per `/v1/chat/completions`).
- Sul server viene memorizzato solo l'hash SHA-256 del token. Il valore in chiaro viene mostrato
  **una sola volta**, al momento della creazione.

---

## Connessione

### Con la password di gestione (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Il flusso delle password conia un** amministratore** token per impostazione predefinita (hai la password, quindi hai già il pieno controllo). Downscope con `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opzioni: `--port <p>` (quando l'host non ne ha), `--name <ctx>` (nome del contesto), `--scope read|write|admin`. Uno URL completo viene onorato così com'è: `omniroute connect https://omni.example.com`.

Quando sul server è abilitata l'autenticazione a due fattori della dashboard (Impostazioni → Sicurezza), viene rifiutata solo la password: CLI chiede poi il codice all'app di autenticazione (o un codice di ripristino). Passalo in anticipo con `--totp <code>` per uso non interattivo.

Il flusso della password segue i criteri di accesso del dashboard. Quando OIDC è l'unico percorso di accesso o è attivo l'accesso con sola passkey, `omniroute connect` viene rifiutato con `403` allo stesso modo dell'accesso tramite password del dashboard; in modalità solo passkey funziona ancora dall'host stesso. Utilizza invece un token pregenerato (sezione successiva).

### Con un token pregenerato

Genera un token con ambito nella dashboard (o con `omniroute tokens create`) e incollalo — senza password necessaria:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI lo convalida tramite `GET /api/cli/whoami` e lo salva come contesto attivo.

---

## Ambiti

Tre livelli, gerarchici (`admin ⊃ write ⊃ read`):

| Ambito  | Può fare                                                                            |
| ------- | ----------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`           |
| `write` | Leggere**+** configure/apply — `setup-codex`, `config set`, combo                   |
| `admin` | scrivere**+** gestire — `tokens` CRUD, aggiungere fornitori, servizi, policy, oauth |

Il server deduce l'ambito richiesto da ciascun percorso dal metodo HTTP (`GET` → lettura, mutazioni → scrittura) più una lista consentita di amministrazione per superfici sensibili ( mutazioni `/api/cli/tokens`, `/api/providers` e `/api/provider-nodes`, `/api/oauth`, `/api/services`, …). Vedere [Autenticazione di gestione](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Un token con ambito insufficiente riceve `403` con un messaggio chiaro.

> I percorsi che generano processi (`/api/services/*`, `/api/mcp/*`, ...) rimangono** solo loopback** — un token remoto non potrà mai raggiungerli, indipendentemente dall'ambito.

---

## Comandi che rimangono sul tuo computer

Questi comandi funzionano sul database, sui file o sui processi della macchina su cui vengono eseguiti:

| Comando                                                                                                                                                            | Per il server remoto, utilizzare                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` lo raggiunge per un nodo compatibile) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                           |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                              |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                             |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                  |
| `status`                                                                                                                                                           | `health`                                                                     |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | lo stesso comando, su quella macchina                                        |

Quando si nomina un server remoto con `--context` o `--base-url`, si fermano, non cambiano nulla e stampano invece il comando da utilizzare. Quando proviene solo dal contesto attivo o dall'ambiente, si fermano anche `keys add`, `keys list`, `keys remove` e `providers rotate` ; gli altri agiscono sulla tua macchina e lo dicono.

`keys add`, `keys list`, `keys remove`, `providers rotate` e i comandi `combo` si rivolgono al database della tua macchina solo quando la destinazione è il server della tua macchina e quel server è spento. I tre comandi `keys` lo fanno anche quando quel server non ha il percorso di cui ha bisogno. Il server della tua macchina indica un indirizzo di loopback su `PORT` (default `20128`), `DASHBOARD_PORT` o `API_PORT`. Qualsiasi altra porta di loopback può essere un tunnel verso un server remoto, quindi conta come una. Un tunnel su una delle porte della tua macchina non può essere distinto: chiudilo prima di eseguire questi comandi.

Se modifichi `PORT` dopo aver salvato un contesto, il contesto `default` mantiene la vecchia porta e conta anche come server remoto. Salva un contesto con la nuova porta e passa ad essa:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Connessione di Antigravity su un'installazione remota

Antigravity utilizza la schermata di consenso first-party/native app di Google. Google
rilascia il codice di autorizzazione solo quando il **reindirizzamento loopback**
(`http://127.0.0.1:<port>/callback`) è **raggiungibile dal browser che
approva l'accesso**. In un'installazione su VPS remoto, quel loopback si trova sul
server, non sulla tua macchina, quindi la schermata di consenso **rimane bloccata per
sempre e non emette mai un codice**: il normale meccanismo alternativo "incolla l'URL
di callback" non ha nulla da incollare. (Si tratta di un vincolo lato Google: lo
stesso blocco si verifica in qualsiasi proxy che utilizzi il client desktop
Antigravity incluso, non solo in OmniRoute.)

La dashboard rileva il problema prima che tu rimanga bloccato: aprendo **Providers → Antigravity →
Connect** da un indirizzo diverso da localhost, l'avviso generico "copia l'URL di callback"
viene sostituito dalle due soluzioni riportate di seguito, ciascuna con host e porta
già compilati. (Anche un indirizzo LAN conta: `192.168.x.x` non è localhost per
quanto riguarda questa callback.)

Esistono due modi supportati per connettere Antigravity a un'istanza OmniRoute remota.

### Opzione A — helper di accesso locale (consigliata)

Esegui OAuth sul **tuo computer**, dove `127.0.0.1` è raggiungibile. L'helper
comunica direttamente con Google, quindi il consenso viene completato dove la
versione della dashboard non può farlo.

**Se sei già connesso** (`omniroute connect <host>`), non devi copiare
nulla: l'helper invia automaticamente la credenziale a quell'installazione:

```bash
# Sulla tua macchina LOCALE (richiede Node.js + un browser):
omniroute connect 192.168.0.15        # una volta: genera un token di contesto con ambito amministratore
npx omniroute login antigravity
#   ↳ apre il consenso Google, acquisisce la callback su una porta loopback locale,
#     la scambia e invia tramite POST la credenziale al contesto attivo:
#
#   Antigravity connesso su http://192.168.0.15:20128 (connessione abc123).
#   Nulla da incollare: puoi chiudere questo terminale.
```

L'invio avviene automaticamente ogni volta che il contesto attivo punta a un'altra
macchina. Puoi forzarlo in un senso o nell'altro con `--push` / `--no-push`, oppure
specificare un determinato contesto con `--context <name>`.

**Se la tua macchina non può raggiungere il VPS** (firewall, nessun accesso SSH,
postazione isolata), l'helper funziona comunque: ha _bisogno_ solo di Google. Usa
`--no-push`, oppure lascia semplicemente che l'invio non riesca: anziché scartare
un'autorizzazione già completata, passerà alla stampa del blob.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Quindi, nella dashboard **remota**, vai su **Providers → Antigravity → Connect** e
incolla il blob `omniroute-cred-v1.…` nel campo **Step 2** (accetta sia un URL di
callback sia un blob di credenziali). OmniRoute lo decodifica, esegue l'onboarding
di Cloud Code lato server e rende persistente la connessione.

> Il blob contiene un token di aggiornamento: trattalo come una password. Con
> l'invio automatico viene trasmesso una sola volta tramite la connessione autenticata
> del contesto; con l'inserimento manuale, tramite la connessione alla dashboard.
> In entrambi i casi viene archiviato con crittografia dei dati inattivi e, se
> l'invio riesce, non viene mai stampato nel terminale.

Opzioni: `--no-browser` (stampa l'URL invece di aprirlo automaticamente), `--port <n>`
(fissa la porta loopback), `--timeout <ms>`, `--push` / `--no-push` (sovrascrive
l'invio automatico), `--context <name>` (specifica un determinato contesto).

### Opzione B — tunnel SSH con port forwarding locale

Se hai accesso SSH al VPS, inoltra la porta della dashboard in modo che la
callback loopback venga reindirizzata al server attraverso il tunnel:

```bash
# Sulla tua macchina LOCALE:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# quindi apri http://localhost:20128 nel tuo browser LOCALE e connetti Antigravity
# normalmente: il reindirizzamento 127.0.0.1:20128/callback ora raggiunge il VPS tramite SSH.
```

Poiché accedi alla dashboard come `localhost:20128`, il consenso Google
viene completato e la callback viene inviata al server attraverso lo stesso tunnel:
non è necessario alcun blob. Mantieni aperto il tunnel finché la connessione non
risulta attiva.

A differenza dei provider con loopback fisso riportati di seguito, in questo caso
**è sufficiente un solo inoltro**: la callback di Antigravity utilizza la porta
stessa della dashboard, quindi non è necessario creare un tunnel per una seconda
porta specifica del provider.

> Un'alternativa completamente headless (senza helper né tunnel) consiste nel
> configurare le **tue** credenziali web Google OAuth e un URL di base pubblico;
> consulta le variabili d'ambiente OAuth del provider. Le due opzioni precedenti
> non richiedono alcuna configurazione aggiuntiva di Google.

---

## Connessione Codex / Grok su un'installazione remota (provider di loopback fisso)

Codex, xAI (`xai-oauth`) e Grok CLI (`grok-cli`) registrano a** fisso** loopback `redirect_uri` con la loro app OAuth upstream. OmniRoute non può cambiarlo — il provider rimanda sempre il browser allo stesso indirizzo hardcoded:

| Fornitore   | Risolto il problema con la richiamata a cui il provider reindirizza |
| ----------- | ------------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                               |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                                   |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                                   |

`localhost` lì significa** la macchina su cui è in esecuzione il browser** , mentre il server di callback PKCE di OmniRoute è in ascolto su** server** loopback. Apri la dashboard a un indirizzo LAN come `http://192.168.0.15:20128` e i due non si incontrano mai: il codice di autorizzazione viene consegnato allo `localhost:1455` del tuo laptop, dove nulla è in ascolto, e il provider non riesce ad accedere senza che si verifichi un errore.

La dashboard lo rileva prima di aprire il popup e mostra il comando tunnel invece di lasciare che l'accesso fallisca silenziosamente (#8046).

### Correggi — in avanti** Entrambi** porti

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Sono necessari due inoltri e l'inoltro solo di uno continua a fallire:

- **`20128`** (la porta del dashboard) rende l'origine true-localhost, che è ciò che fa sì che OmniRoute avvii il server di callback PKCE — e un'origine LAN non raggiunga mai quel ramo.
- **`1455`** (la porta di callback fissa del provider) è dove viene rimandato il browser; deve passare attraverso il loopback del server.

Scambia `1455` con `56121`/`56122` quando colleghi xAI o Grok CLI e `20128` con la porta effettiva del dashboard. Mantieni il tunnel aperto finché la connessione non risulta attiva.

> **Nessun accesso SSH ?** Codex e Grok CLI accettano anche un token incollato — the** Incolla la chiave API** /** Importa auth.json** scheda nella finestra di dialogo di connessione. Quel percorso non ha callback di loopback, quindi funziona da qualsiasi origine. Codex accetta inoltre un token di accesso semplice o un BLOB di sessione `~/.codex/auth.json`. Un token di accesso personale Codex opaco (`at-...`) va nel file** Token di accesso** scheda. L'account viene controllato prima che il token venga salvato. Il token ha una durata limitata e dovrebbe essere ruotato, anche quando l'emittente non offre alcuna scadenza. L'eliminazione della connessione locale non revoca il token upstream. Revocarlo su <https://chatgpt.com/admin/access-tokens>. Si tratta di compatibilità con una credenziale ufficiale per una distribuzione privata attendibile, non di un'approvazione. La pagina dedicata ai token di accesso attualmente descrive gli spazi di lavoro Business ed Enterprise; i documenti generici di autenticazione Codex descrivono ancora Enterprise.

---

## Gestione dei token

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ mostra il segreto UNA SOLA volta: copialo subito
omniroute tokens list                 # mascherati: id, nome, scope, prefisso, stato, scadenza
omniroute tokens revoke <id|prefix>   # revoca immediatamente
omniroute tokens scopes               # spiega i tre scope
```

I comandi `tokens` richiedono una credenziale **admin**. Puoi anche gestire i token nella dashboard, in **Impostazioni → Token di accesso** (creare, revocare, copiare una sola volta).

Un token non può mai essere creato con più privilegi di quelli posseduti da chi lo crea. Un token `admin` può essere creato solo dall'operatore: la sessione della dashboard, la CLI locale sul server stesso oppure `omniroute connect` con la password. Le credenziali macchina (un token di accesso `admin`, oppure una chiave API con scope `manage`/`admin`) possono creare solo token `write` e `read`; chiedere `--scope admin` restituisce `403`. Disabilitare il login non apre la creazione: un token di accesso di qualunque scope è una credenziale che le route sempre autenticate accettano, quindi una chiamata anonima riceve `401` a qualsiasi scope.

---

## Configurazione di una codifica CLI dal catalogo remoto

`omniroute configure` legge il** server attivi** catalogo di modelli in tempo reale e scrive una configurazione su** tuo** macchina.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Il selettore mantiene solo il modello IDs (mai URLs o credenziali) nel file `model-preferences.json` locale, con ambito in base al contesto e alla destinazione CLI. I preferiti vengono visualizzati prima delle selezioni recenti; utilizzare `--unfavorite` per rimuovere un modello selezionato dall'elenco context/target.

Il profilo scritto fa riferimento alla chiave di inferenza di env var (`OMNIROUTE_API_KEY`) — il segreto non viene mai scritto su disco. Per la configurazione Codex di base una tantum (il blocco `[model_providers.omniroute]` ), vedere [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lancio di uno CLI contro il telecomando (nessuna configurazione scritta)

`omniroute run <target>` rispetta anche il contesto attivo: la base remota URL e le credenziali del contesto vengono inserite solo nel processo generato.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Obiettivi: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (fonte unica: `bin/cli/cli-manifest.mjs`). Qwen e Gemini vengono eseguiti con una home isolata temporanea che viene rimossa all'uscita, quindi il lancio non tocca mai — o non si diffonde in — la configurazione dello strumento personale.

### Comandi di configurazione per CLI

Ogni CLI supportato ha un comando di configurazione in grado di riconoscere il remoto (tutti rispettano il contesto attivo, o `--remote <url> --api-key <key>`). Uno strumento necessita di una chiave API, perché un token di accesso non è per i modelli. I comandi che salvano una chiave nelle impostazioni dello strumento prendono la prima di queste che esiste: `--api-key`, la chiave API salvata nel contesto, `OMNIROUTE_API_KEY`.

| CLI         | Comando                    | Cosa scrive                                                                                                                                                                           |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | Profili `~/.codex/<name>.config.toml` (per modello)                                                                                                                                   |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per modello)                                                                                                                               |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — il provider compatibile con `omniroute` openai con ogni modello di catalogo (esegui `opencode -m omniroute/<model>`)                             |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (modalità CLI ) + stampa le impostazioni dell'estensione del codice VS da incollare (compatibile con OpenAI, Base URL** senza** `/v1`)     |
| Codice Kilo | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Codice impostazioni `kilocode.*` — Compatibile con OpenAI, Base URL** con** `/v1`                                                          |
| Continuare  | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** con** `/v1`, chiave tramite `${{ secrets.OMNIROUTE_API_KEY }}`                             |
| Cursor      | `omniroute setup-cursor`   | stampa i passaggi in-app (Impostazioni → Modelli → Sostituisci OpenAI Base URL** con** `/v1` + chiave + modello). La configurazione Cursor è opaca solo nel pannello di chat SQLite — |
| Codice Roo  | `omniroute setup-roo`      | scrive un import Roo JSON (`~/.omniroute/roo-settings.json`) + imposta `roo-cline.autoImportSettingsPath` + stampa i passaggi UI (compatibile con OpenAI, Base URL** con** `/v1`)     |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` fornitore, `base_url`** con** `/v1`, chiave tramite `$OMNIROUTE_API_KEY`                                                               |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** con** `/v1`, chiave letta da Zed da `$OMNIROUTE_API_KEY` (mai scritta)                     |
| Oca         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** senza** `/v1` + `GOOSE_MODEL`) + env ricetta                                                                 |
| Aiutante    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** senza** `/v1` + `model: openai/<id>`) + env ricetta (`aider --message --yes`)                                                                |
| Codice Qwen | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` voce + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                       |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode ha anche un più ricco** collegare** integrazione: `omniroute setup opencode` (ora compatibile con il remoto tramite `--remote`) installa `@omniroute/opencode-plugin`. `setup-opencode` è l'alternativa leggera compatibile con Openai. Si fa riferimento alla chiave API tramite `{env:OMNIROUTE_API_KEY}` — mai scritta su disco.
>
> Su OpenCode v2, usa invece `@omniroute/opencode-plugin-v2` : stesso catalogo, contratto di caricamento diverso. Legge la chiave dall'archivio credenziali di OpenCode quando l'integrazione è connessa, quindi un gateway remoto non ha bisogno di alcuna chiave in `opencode.json`.

---

## Gestione dei contesti (passaggio da un server all'altro)

UN** contesto** è un server salvato (ambito baseUrl + credenziale + ). `omniroute connect` ne crea uno e lo rende attivo; da quel momento in poi i comandi lo prendono di mira. Gestisci e passa da uno all'altro con `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Cambia server** I comandi — seguono il contesto attivo, ad eccezione di [quelli che rimangono sul tuo computer](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Scegli il server di un comando** senza cambiare. `--context` nomina un server salvato, `--base-url` prende qualsiasi indirizzo e `--api-key` è la chiave da inviare. Funzionano prima e dopo il comando:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- L'ordine è: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, il contesto attivo. `launch`, `launch-codex`, `fcc-claude` e i comandi `setup-*` non leggono `OMNIROUTE_BASE_URL`. In un comando che ha anche `--port`, `--base-url` e `--context` prevalgono.
- Le credenziali di un contesto vanno solo al server di quel contesto.
- Un valore vuoto e un contesto non salvato sono errori e non viene inviata alcuna richiesta.
- Un comando che invia una modifica a un altro server o ti chiede di confermarne una, prima stampa l'indirizzo su stderr: `Server: https://staging.example.com:20128`. `--quiet` lo nasconde.
- Alcuni comandi utilizzano uno di questi nomi per qualcos'altro. Dopo `nodes add`, `--base-url` è l'indirizzo del nodo; dopo `cost`, `--api-key` mostra solo la chiave con quel nome o id. Prima del comando, entrambi scelgono comunque il server e la chiave.

**Aggiungi un contesto manualmente** (invece di `connect`), ispeziona o rinomina:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Rimuovere un contesto** — richiede conferma; passa `--yes` per saltarlo (richiesto per script/shell non interattive, che altrimenti rifiutano in modo sicuro):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) non può essere rimosso. La rimozione del contesto attivo rientra in `default`. Suggerimento: la rimozione di un contesto elimina solo il file** locale** credenziale salvata — revoca il token sul server con `omniroute tokens revoke <id>` per interrompere effettivamente l'accesso.

**Esporta/importa** contesti (ad esempio per spostarli tra macchine). Per impostazione predefinita, le esportazioni omettono le credenziali, incluse le credenziali archiviate dal fallback del file. Utilizza `--include-secrets` in modo esplicito quando è necessario un backup con credenziali portatile:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` risolve i riferimenti al portachiavi prima dell'esportazione e fallisce se non è possibile leggere le credenziali a cui si fa riferimento. `--no-secrets` ha sempre la precedenza. I file di esportazione vengono scritti in modo atomico con la modalità `0600`. Trattare un'esportazione esplicita contenente segreti come materiale segreto. Sui sistemi headless senza un portachiavi OS utilizzabile, CLI ritorna a `config.json` con la modalità `0600` e stampa un avviso una tantum; un'esportazione predefinita rimane oscurata in questa modalità.

---

## Verifica rapida end-to-end

Un ciclo completo da copiare e incollare per verificare da zero una configurazione remota: connettiti, genera un
token con ambito limitato, esegui un comando, torna al contesto precedente ed elimina la configurazione. Sostituisci
`192.168.0.15` con l'host/IP del tuo server (Tailscale, LAN o un URL pubblico
`https://…`).

```bash
# 1. Connessione (password → token amministratore, salvato come contesto che diventa attivo)
omniroute connect 192.168.0.15                 # oppure: --key oma_live_xxxx  (senza password)
omniroute contexts current                     # mostra il server remoto + l'ambito

# 2. Utilizzo: ora i comandi di gestione vengono eseguiti sul server remoto
omniroute tokens create --name laptop --scope read   # genera un token con ambito più limitato
omniroute tokens list                                 # elenco mascherato, ottenuto dal server remoto

# 3. Passaggio da un contesto all'altro
omniroute contexts use default                 # → locale
omniroute contexts use 192-168-0-15            # → di nuovo remoto (nome da `contexts list`)

# 4. Eliminazione. NOTA: `contexts remove` elimina soltanto la credenziale LOCALE —
#    NON revoca il token sul server. Se vuoi revocare effettivamente l'accesso,
#    revoca prima il token sul server.
omniroute tokens revoke <id|prefix>            # revoca l'accesso sul server
omniroute contexts remove 192-168-0-15 --yes   # elimina il contesto locale (anche se attivo → ritorna a default), senza conferma
```

> `--yes` rende `contexts remove` non interattivo (obbligatorio negli script/CI; senza
> questa opzione, una shell non interattiva rifiuta l'operazione in modo sicuro anziché bloccarsi). La rimozione del
> contesto **attivo** determina automaticamente il ritorno a `default`.

---

## Note sulla sicurezza

- Il token in chiaro viene mostrato una sola volta; viene memorizzato solo l'hash SHA-256 (come per le chiavi API).
- `omniroute connect` riutilizza il blocco contro gli attacchi brute-force al login e la registrazione degli eventi di audit.
- Per il trasporto, preferire HTTPS o una Tailnet; un host senza protocollo utilizza per impostazione predefinita `http://`
  per praticità su LAN/Tailscale — passare un URL `https://…` completo per TLS.
- Il file di contesto locale preferito è `~/.omniroute/config.json` (`chmod 600`)
  e contiene solo un `credentialRef`; il token è memorizzato nel portachiavi del
  sistema operativo (`keytar`) e non viene mai stampato nei log. Le installazioni headless prive di un
  portachiavi nativo funzionante utilizzano lo stesso file `0600` come fallback esplicito ed
  emettono un avviso una sola volta. Utilizzare `omniroute contexts migrate --yes` dopo aver installato un
  backend per il portachiavi.

---

## Endpoint API (riferimento)

| Metodo | Route                 | Autenticazione             | Ambito                             |
| ------ | --------------------- | -------------------------- | ---------------------------------- |
| POST   | `/api/cli/connect`    | password; 2FA se abilitata | — (pubblico, protetto da password) |
| GET    | `/api/cli/whoami`     | token di accesso           | lettura                            |
| GET    | `/api/cli/tokens`     | token di accesso           | amministrazione                    |
| POST   | `/api/cli/tokens`     | token di accesso           | amministrazione                    |
| DELETE | `/api/cli/tokens/:id` | token di accesso           | amministrazione                    |

Consulta [openapi.yaml](../openapi.yaml) per gli schemi completi.
