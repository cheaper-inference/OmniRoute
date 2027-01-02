# 📖 Setup Guide — OmniRoute (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Riferimento completo per la configurazione di OmniRoute. Per la versione rapida, consulta la [Guida rapida nel README](../README.md#-quick-start).

## Sommario

- [Metodi di installazione](#install-methods)
- [Configurazione dello strumento CLI](#cli-tool-configuration)
- [Impostazione protocollo (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Configurazione del timeout](#timeout-configuration)
- [Modalità porta divisa](#split-port-mode)
- [Vuoto Linux (xbps-src)](#void-linux-xbps-src-template)
- [Aggiornamento](#updating)
- [Disinstallazione](#uninstalling)

---

<a id="install-methods"></a>

## Metodi di installazione

### npm (consigliato)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Il dashboard si apre in `http://localhost:20128` e API base URL è `http://localhost:20128/v1`.

> **utenti npm:** Il comando salta di proposito gli script di installazione del pacchetto. I pacchetti contengono già i file nativi predefiniti. Per come controllarli, vedere [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **utenti pnpm:** il flag `--allow-build` è necessario per abilitare gli script di build nativi per `better-sqlite3` e `@swc/core`. Il comando `pnpm approve-builds -g` non è supportato per le installazioni globali su pnpm v11.

### Arco Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

Il [pacchetto AUR](https://aur.archlinux.org/packages/omniroute-bin) installa OmniRoute e fornisce un servizio utente systemd.

### Dalla fonte

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **nota Windows :** Per impostazione predefinita, OmniRoute utilizza `%APPDATA%\omniroute` quando la directory `%USERPROFILE%\.omniroute` legacy non è presente. Imposta `DATA_DIR` per scegliere una diversa posizione della directory dati.

<!-- -->

> **Nota:** `npm install` genera automaticamente `.env` da `.env.example` alla prima esecuzione. Le installazioni successive non sovrascriveranno uno `.env` esistente, quindi le personalizzazioni verranno preservate. Per eseguire nuovamente il seeding, elimina `.env` prima di rieseguirlo.

### Docker

Consulta la [Guida Docker](./DOCKER_GUIDE.md) per la configurazione completa Docker, inclusi i profili Compose e Caddy HTTPS.

### Applicazione desktop (Electron)

OmniRoute fornisce un wrapper desktop basato su Electron 41 + Electron-Builder 26.10. Script disponibili (radice dell'area di lavoro):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Le versioni dei programmi di installazione desktop sono allegate alle versioni GitHub. Per l'approfondimento completo Electron (firma, bridge IPC, distribuzioni), vedere [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Server senza testa (CI/automation)

Per le configurazioni automatiche (Docker, Kubernetes, CI), utilizzare:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Combinato con env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, ecc.), questo ti consente di creare un'istanza OmniRoute completamente scriptabile.

### CLI Opzioni

| Comando                 | Descrizione                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `omniroute`             | Avvia il server (`PORT=20128`, API e dashboard sulla stessa porta)                         |
| `omniroute setup`       | Onboarding CLI guidato per password e primo provider                                       |
| `omniroute doctor`      | Esegui controlli sanitari locali senza avviare il server                                   |
| `omniroute providers`   | Scopri, elenca, convalida e testa i fornitori di CLI                                       |
| `omniroute config`      | Configurazione dello strumento CLI Elenco —, ottieni, imposta, convalida le configurazioni |
| `omniroute status`      | Dashboard di stato offline versione —, DB, strumenti, configurazione                       |
| `omniroute logs`        | Log di utilizzo dello streaming da API (supporta `--follow`)                               |
| `omniroute update`      | Controlla o applica gli aggiornamenti OmniRoute                                            |
| `omniroute provider`    | Gestisci le connessioni del provider — aggiungi, elenca, rimuovi, prova, predefinito       |
| `omniroute --port 3000` | Imposta la porta canonical/API su 3000                                                     |
| `omniroute --mcp`       | Avvia il server MCP (trasporto stdio)                                                      |
| `omniroute --no-open`   | Non aprire automaticamente il browser                                                      |
| `omniroute --help`      | Mostra aiuto                                                                               |

La configurazione headless può essere programmata con flag o variabili di ambiente:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Esegui la diagnostica locale senza aprire la dashboard:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Gestisci i fornitori da SSH o script senza aprire la dashboard:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## Configurazione dello strumento CLI

### 1) Connetti i provider e crea la chiave API

1. Apri Dashboard → `Providers` e connetti almeno un provider (chiave OAuth o API ).
2. Apri Dashboard → `Endpoints` e crea una chiave API.
3. (Facoltativo) Apri Dashboard → `Combos` e imposta la catena di fallback.

### 2) Punta il tuo strumento di codifica

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Se il tuo editor non può inviare `Authorization: Bearer ...`, utilizza invece la base di compatibilità tokenizzata:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Il registro delle richieste e la cronologia di utilizzo memorizzano questi percorsi con `[redacted]` al posto della chiave. Un proxy inverso o un registro di accesso davanti a OmniRoute vede ancora l'intero URL, quindi preferisci l'intestazione `Authorization` ogni volta che l'editor può inviarlo.

Funziona con Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode e SDKs compatibile con OpenAI.

#### Autoconfigurazione con `setup-*`

Invece di incollare la base URL e la chiave a mano, lascia che OmniRoute scriva la configurazione di ogni strumento dal catalogo del modello live. Un comando per strumento:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Ciascuno accetta `--remote <url> --api-key <key>` per configurare uno strumento locale rispetto a a** remoto** OmniRoute, più `--dry-run` per l'anteprima. Per avviare uno CLI con l'env corretto inserito e nessuna configurazione scritta, utilizzare il launcher generico `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); i lanciatori legacy per strumento `omniroute launch` (Claude Code) e `omniroute launch-codex` (Codex) rimangono disponibili.

Per la tabella completa (cosa scrive ogni comando, ogni flag, locale vs remoto, convenzioni `/v1` dell'URL di base), vedere** [CLI Integrazioni](./CLI-INTEGRATIONS.md)** .

Per la configurazione dettagliata per strumento (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot e altro), consultare la sezione dedicata** [Guida agli strumenti CLI](../reference/CLI-TOOLS.md)** .

---

## Impostazione protocollo (MCP + A2A)

### Impostazione MCP (protocollo contesto modello)

Avvia il trasporto MCP in modalità stdio:

```bash
omniroute --mcp
```

Flusso di convalida consigliato:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP Configurazione del client

**Claude Code:**

Claude Code si connette tramite HTTP, che `omniroute --mcp` (stdio) non si avvia. Il trasporto HTTP è disattivato per impostazione predefinita: abilitalo prima sul server in esecuzione. Quando l'accesso al dashboard è abilitato, una richiesta senza credenziali ottiene `401`, quindi passa una chiave API che contiene `mcp:connect` (o `manage`); anche una chiave senza `manage`/`admin` necessita dell'ambito di ciascun strumento (vedere [MCP Server → MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Aggiungi alle tue impostazioni MCP (stdio, con la chiave in modo che il chiamante abbia un principale):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Oppure, quando `mcpTransport` è `streamable-http` (impostalo su `/dashboard/mcp` o con `omniroute mcp enable --transport streamable-http`), punta la voce del server MCP remoto del client su `http://localhost:20128/api/mcp/stream`.

La chiave viaggia come `Authorization: Bearer <api-key>` (vedi [MCP Server → Accesso remoto](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) per host remoti; una chiave remota necessita `mcp:connect` più i suoi ambiti read/write ).

**Documentazione MCP completa:** [MCP Server README](../../open-sse/mcp-server/README.md) strumenti —, configurazioni IDE, client Python/TS/Go. Riferimento per l'operatore per gli strumenti di compressione CCR/dedup (marcatori, prerequisiti, ambiti per strumento, impaginazione di recupero, diagnostica): [Motori di compressione → Prerequisiti/guida per l'operatore](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Configurazione A2A (protocollo da agente ad agente)

Verifica la Carta Agente:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Invia un'attività:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Documentazione A2A completa:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, competenze, streaming, ciclo di vita delle attività.

---

## Configurazione del timeout

### Timeout di base

Per la maggior parte delle distribuzioni, sono necessarie solo queste due variabili:

| Variabile                | Predefinito                  | Scopo                                                                                                                                                                |
| ------------------------ | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                     | Linea di base condivisa per timeout di avvio della risposta upstream, timeout Undici nascosti, richieste di impronte digitali TLS e timeout request/proxy bridge API |
| `STREAM_IDLE_TIMEOUT_MS` | eredita `REQUEST_TIMEOUT_MS` | Divario massimo tra i blocchi di streaming prima che OmniRoute interrompa il flusso SSE                                                                              |

La compatibilità con le versioni precedenti viene preservata: `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` e altre variabili di timeout per livello esistenti continuano a funzionare e sovrascrivono la linea di base condivisa.

### Note specifiche del fornitore

Per gli upstream compatibili con Claude Code(`anthropic-compatible-cc-*`), OmniRoute deriva l'intestazione `X-Stainless-Timeout` in uscita dal timeout di recupero risolto in modo che i timeout di lettura lato provider rimangano allineati con la configurazione env.

Per i proxy inversi compatibili Claude Code di terze parti, OmniRoute mantiene conservativo il set `anthropic-beta` predefinito e, quando `Client Cache Control` viene lasciato su `Auto`, inoltra solo i marcatori `cache_control` forniti dal client. Abilita l'attivazione/disattivazione per connessione "Abilita beta redact-thinking" solo quando l'upstream richiede specificamente flussi di pensiero Claude redatti.

### Sostituzioni avanzate del timeout

| Variabile                                | Predefinito                                | Scopo                                                                                         |
| ---------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | eredita `REQUEST_TIMEOUT_MS`               | Timeout di inizio risposta upstream utilizzato fino all'arrivo delle intestazioni di risposta |
| `FETCH_HEADERS_TIMEOUT_MS`               | eredita `FETCH_TIMEOUT_MS`                 | Limite temporale Undici per la ricezione delle intestazioni di risposta upstream              |
| `FETCH_BODY_TIMEOUT_MS`                  | eredita `FETCH_TIMEOUT_MS`                 | Limite di tempo Undici tra i blocchi del corpo upstream (`0` lo disabilita)                   |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Timeout connessione Undici TCP                                                                |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Timeout del socket keep-alive inattivo Undici                                                 |
| `TLS_CLIENT_TIMEOUT_MS`                  | eredita `FETCH_TIMEOUT_MS`                 | Timeout per le richieste di impronte digitali TLS effettuate tramite `wreq-js`                |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | eredita `REQUEST_TIMEOUT_MS` o `600000`    | Timeout per l'inoltro proxy `/v1` dalla porta API alla porta del dashboard                    |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Timeout della richiesta in entrata sul server bridge API                                      |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Timeout dell'intestazione in entrata sul server bridge API                                    |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Timeout keep-alive sul server bridge API                                                      |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Timeout di inattività del socket sul server bridge API (`0` lo disabilita)                    |

> **Nota:** Per le richieste di streaming, `FETCH_TIMEOUT_MS` copre solo la configurazione della connessione/l'attesa della prima risposta upstream. Una volta che il flusso è attivo, OmniRoute si interromperà solo in caso di stallo effettivo (`STREAM_IDLE_TIMEOUT_MS`) o di inattività del corpo Undici (`FETCH_BODY_TIMEOUT_MS`).

### Compatibilità proxy inverso

Se esegui OmniRoute dietro Nginx, Caddy, Cloudflare o un altro proxy inverso, assicurati che anche i timeout del proxy siano superiori ai timeout OmniRoute stream/fetch.

Un proxy interrompe anche una connessione che rimane silenziosa per troppo tempo. Per quanto tempo una risposta rimane silenziosa dipende dal suo tipo:

- UN** flusso** non è silenzioso. OmniRoute invia un battito cardiaco ogni 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` lo spegne). È un Anthropic `ping`, un pezzo OpenAI senza scelte (un pezzo vuoto sul percorso Gemini ) o un evento Responses `response.in_progress`. Per altri formati di flusso, l'heartbeat è una riga di commento `:` e viene inviato solo quando `OMNIROUTE_SSE_COMMENTS=on`.
- UN** non streaming** la risposta è silenziosa finché non è pronta. OmniRoute non invia nulla in quel lasso di tempo a meno che non imposti `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Si applica a `/v1/messages`, `/v1/responses` e `/v1/chat/completions`.

Questi segnali non vengono aggiunti quando un sidecar Bifrost o un provider impostato in `OMNIROUTE_SELF_HOSTED_PROVIDERS` risponde `/v1/chat/completions` o quando Bifrost trasmette in streaming `/v1/messages`. Lì, imposta il limite del proxy sopra il silenzio più lungo dell'upstream.

| Limite                                        | Ciò che taglia                                                     | Cosa fare                                                                                                                                                                                                                                                                 |
| --------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (predefinito 60 s) | Una connessione senza byte da OmniRoute per così tanto tempo       | I flussi rimangono aperti a causa del battito cardiaco. Per le risposte non in streaming, impostalo sopra la risposta più lenta o imposta `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. La [guida VM](../ops/VM_DEPLOYMENT_GUIDE.md) utilizza `600s`.                               |
| Cloudflare (errore 524)                       | Una connessione senza byte da OmniRoute per 125 secondi            | Imposta `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Dopodiché OmniRoute invia prima `200`. Un errore tardivo arriva quindi come corpo dell'errore JSON sotto quello `200`. Solo le zone Enterprise possono aumentare il limite, fino a 6.000 secondi.                       |
| `requestTimeout` del server principale        | Una richiesta che il client non ha terminato di inviare dopo 300 s | Niente. È l'impostazione predefinita del nodo e OmniRoute non la imposta sul server principale. Non taglia una richiesta completa e attende una risposta lenta. Nella modalità porta divisa la porta API utilizza `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabella sopra). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` è disattivato per impostazione predefinita. Vedi [ENVIRONMENT.md](../reference/ENVIRONMENT.md) per il testo completo.

---

## Modalità Split-Port

Esegui API e Dashboard su porte separate per scenari avanzati (reverse proxy, networking dei container):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## Modello Void Linux (xbps-src).

Per gli utenti Void Linux, è possibile creare un pacchetto nativo utilizzando `xbps-src`. Salva questo blocco come `srcpkgs/omniroute/template`:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## Aggiornamento

Questi passaggi aggiornano uno npm install globale (`npm install -g omniroute`). Il comando `omniroute update` esegue `npm install -g`.

1. **Esegui il backup dei tuoi dati.** L'aggiornamento crea una copia solo dei file di programma CLI. Non copia il tuo database.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Verifica la disponibilità di una nuova versione.**

   ```bash
   omniroute update --check
   ```

   Il codice di uscita è `0` quando sei aggiornato. È `1` quando esiste una versione più recente o quando non è possibile leggere la versione più recente.

3. **Applicare l'aggiornamento.**

   ```bash
   omniroute update --apply
   ```

   `--apply` non chiede conferma. Aggiungi invece `--dry-run` per vedere il comando di installazione senza eseguirlo. Per aggiornare manualmente, esegui lo stesso comando eseguito dal programma di aggiornamento:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Riavviare il server.** Un server in esecuzione mantiene la vecchia versione fino al riavvio.

   ```bash
   omniroute restart
   ```

   Se hai avviato il server con `--port`, fornisci lo stesso `--port` qui. Se systemd o pm2 eseguono il server, riavvialo con quello strumento.

Per ottenere il ripristino automatico, aggiungi il flag all'aggiornamento stesso: `omniroute update --apply --rollback-on-failure`. Se la nuova versione non si avvia, l'aggiornamento ripristina la versione precedente e i suoi dati. Il flag non ripara un aggiornamento già fallito senza di esso. Funziona per uno npm install globale su Linux con un servizio demone. Vedere [Ripristino da un aggiornamento non riuscito](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Per ripristinare un backup dei dati, arrestare prima il server. `omniroute restore` si rifiuta di essere eseguito mentre il server è attivo.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Disinstallazione

| Comando                  | Azione                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Rimuove l'applicazione di sistema ma **mantiene il database e le configurazioni** in `~/.omniroute`.   |
| `npm run uninstall:full` | Rimuove l'applicazione E **cancella definitivamente tutte le configurazioni, le chiavi e i database**. |

> Per istruzioni dettagliate sulla disinstallazione con tutti i metodi, consulta [UNINSTALL.md](./UNINSTALL.md).
