# 🐳 Docker Guide — OmniRoute (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Riferimento completo per il deployment con Docker. Per iniziare rapidamente, consulta la [sezione Docker del README](../README.md#-docker).

## Sommario

- [Corsa veloce](#quick-run)
- [Con file di ambiente](#with-environment-file)
- [Docker Componi](#docker-compose)
- [Profili disponibili](#available-profiles)
- [Indurimento del contenitore](#container-hardening)
- [Configurazione degli strumenti host CLI quando OmniRoute viene eseguito in Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [Composizione di produzione](#production-compose)
- [Fasi del Dockerfile](#dockerfile-stages)
- [Variabili ambientali critiche](#critical-environment-variables)
- [Docker Componi con Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Tunnel veloce](#cloudflare-quick-tunnel)
- [Tag immagine](#image-tags)
- [Aggiornamenti della dashboard in Docker](#dashboard-updates-in-docker)
- [Disponibilità: SQLite predefinito è a replica singola](#availability-default-sqlite-is-single-replica)
- [Gemini errori regionali all'interno di Docker](#gemini-regional-errors-inside-docker)
- [Note importanti](#important-notes)

---

## Corsa veloce

> **Auto-host in un comando?** Consulta la [Guida all'hosting autonomo](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (immagine pubblicata + Redis, solo loopback, nessuna scelta del profilo). L'esecuzione rapida riportata di seguito è il percorso a contenitore singolo per gli utenti che già eseguono Redis altrove.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Con file di ambiente

```bash
# Copy and edit .env first
cp .env.example .env

docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  --env-file .env \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Docker Compose

```bash
# Profilo base (senza strumenti CLI)
docker compose --profile base up -d

# Profilo CLI (Claude Code, Codex e OpenClaw integrati)
docker compose --profile cli up -d

# Profilo host (principalmente per Linux; monta i binari CLI dell'host in sola lettura)
docker compose --profile host up -d

# Profilo web (Chromium/Playwright per i provider basati su sessioni web)
docker compose --profile web up -d

# Combina CLI con il sidecar CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## Profili disponibili

OmniRoute include profili Compose per le principali configurazioni di deployment. Scegli quello più adatto al tuo ambiente.

| Profilo              | Servizio         | Quando utilizzarlo                                                                                                                                     | Comando                                      |
| -------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `base` (predefinito) | `omniroute-base` | Server headless / runtime minimo, senza CLI dei provider incluse                                                                                       | `docker compose --profile base up -d`        |
| `cli`                | `omniroute-cli`  | Flussi di lavoro agentici che chiamano `omniroute providers/setup/doctor` e le CLI incluse (Codex, Claude Code, Droid, OpenClaw)                       | `docker compose --profile cli up -d`         |
| `host`               | `omniroute-host` | Host Linux che richiedono un accesso simile a `network_mode` alle CLI dell'host montando `~/.local/bin`, `~/.codex`, `~/.claude`, ecc. in sola lettura | `docker compose --profile host up -d`        |
| `cliproxyapi`        | `cliproxyapi`    | Esegue il sidecar [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) sulla porta `8317` per il proxying delle CLI upstream                    | `docker compose --profile cliproxyapi up -d` |
| `web`                | `omniroute-web`  | Provider basati su sessioni web che richiedono un browser: `gemini-web`, `claude-web`, `claude-turnstile` (compila `runner-web`, Chromium incluso)     | `docker compose --profile web up -d`         |

> È possibile combinare più profili: `docker compose --profile cli --profile cliproxyapi up -d`.

## Indurimento del contenitore

I servizi app `base`, `web`, `cli` e `host` in `docker-compose.yml` utilizzano `cap_drop: [ALL]` e l'opzione di sicurezza `no-new-privileges:true`. L'immagine viene eseguita come utente non root `node` e ascolta su porte elevate, quindi non necessita di funzionalità Linux. L'opzione di sicurezza impedisce ai processi di ottenere privilegi tramite i binari setuid.

Solo il profilo `cli` monta il socket Docker per l'aggiornamento automatico. Vedi [Portello di fuga: configura lo CLIs del contenitore](#escape-hatch-configure-the-containers-own-clis-use-sparingly) per le implicazioni sulla sicurezza.

Il filesystem root rimane scrivibile per impostazione predefinita. Il profilo `cli` scrive la configurazione CLI e memorizza nella cache la directory home del contenitore, il profilo `web` memorizza lo stato della sessione Chromium e il runtime Next.js può scrivere cache all'esterno `/app/data`.

Per provare un filesystem root di sola lettura con il profilo `base`, salvalo come `docker-compose.override.yml` accanto a `docker-compose.yml`. Compose legge l'override automaticamente.

```yaml
services:
  omniroute-base:
    read_only: true
    tmpfs:
      - /tmp
```

```bash
docker compose --profile base up -d
```

Il montaggio `/app/data` esistente rimane scrivibile. Testa il tuo carico di lavoro prima di utilizzare questo override in produzione, poiché potrebbe essere necessario scrivere su altri percorsi.

## Configurazione degli strumenti host CLI quando OmniRoute viene eseguito in Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` e quelli del dashboard** Salva configurazione** pulsante tutti scrivono file come `~/.codex/*.config.toml`. Questi percorsi significano solo qualcosa sulla macchina su cui viene effettivamente eseguito CLI. Eseguili all'interno del contenitore e la scrittura arriva nella home del contenitore (`/home/node` — l'immagine viene eseguita `USER node`), dove nessun host CLI la leggerà mai e dove verrà scartata nel momento in cui il contenitore viene ricreato.

OmniRoute lo rileva e rifiuta la scrittura con le istruzioni invece di segnalare un successo che non puoi utilizzare: CLI esce `2` e API risponde `422` con `containerEphemeralTarget: true`.

### Consigliato: eseguire CLI sull'host, OmniRoute in Docker

Il contenitore serve alla API; CLI configura gli strumenti host.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Questa è la scelta giusta quando Codex, Claude Code, Cursor o simili vengono eseguiti sul tuo laptop — che è la configurazione abituale.

### Alternativa: eseguire il bind-mount delle directory di configurazione dell'host (profilo `host` )

Se vuoi che sia il contenitore stesso a scrivere la configurazione del tuo host, monta le directory e punta `CLI_CONFIG_HOME` alla root di montaggio. Il profilo `host` fa già questo:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Un mount bind è ciò che rende affidabile il percorso: OmniRoute legge `/proc/self/mountinfo` e consente la scrittura su percorsi montati (e su directory i cui figli sono mount, che è esattamente la forma `/host-home` sopra) rifiutando comunque quelli non montati.

### Botola di fuga: configura la CLIs del container (usala con parsimonia)

Quando CLIs vive veramente all'interno del contenitore (il profilo `cli` ), la scrittura è intenzionale. Passa `--allow-container-write` a qualsiasi comando `setup-*` o imposta `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` per il server. La scrittura procede con un avvertimento che non sopravviverà al contenitore.

> **Avviso di sicurezza — `cli` profilo + `docker.sock` montaggio.** Il profilo `cli` monta `/var/run/docker.sock` in modo che l'aggiornamento automatico nel contenitore possa ricreare lo stack dal demone host (`src/lib/system/autoUpdate.ts` ricerca quel socket e salta il percorso Docker quando è assente). Quella presa è** un confine di trust host-root** : tutto ciò che può raggiungerlo guida il demone host Docker come root — può creare, ispezionare, arrestare e rimuovere qualsiasi contenitore sull'host. Implicazioni:
>
> 1. **Non esporre mai la porta del profilo `cli` alla rete.** Pubblicalo su `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — un profilo `cli` raggiungibile dalla LAN trasforma qualsiasi RCE a livello di dashboard in una compromissione completa dell'host. 2.** Non associare alcuna directory host aggiuntiva nel profilo `cli`.** Il socket Docker più qualsiasi ulteriore montaggio fornisce il contenitore read/write completo al file system e alla configurazione dell'host. Se hai bisogno di uno strumento per vedere un progetto, eseguilo localmente con il binario CLI — e non montarlo nel contenitore `cli`.
>
> Se non è necessario l'aggiornamento automatico nel contenitore, lasciare disattivato il profilo `cli` (`COMPOSE_PROFILES=core,redis` o più breve). Gli altri profili non montano la presa Docker.
>
> Vedere `docs/security/MITM-TPROXY-DECRYPT.md` (git; non compilato in `/docs`) per il modello di minaccia correlato attorno a MITM e `docs/security/SUPPLY_CHAIN.md` per la catena di provenienza binaria `codex`/`claude-code`/`droid`/`openclaw`.

## Sidecar Redis

OmniRoute si affida a Redis per supportare il limitatore di frequenza distribuito e la cache condivisa. Il servizio `redis` è definito **sempre** in `docker-compose.yml` (non è vincolato ad alcun profilo) e viene avviato insieme a qualsiasi altro profilo.

| Dettaglio                   | Valore                                              |
| --------------------------- | --------------------------------------------------- |
| Immagine                    | `redis:7-alpine`                                    |
| Nome del container          | `omniroute-redis`                                   |
| Porta interna               | `6379`                                              |
| Porta host (sostituibile)   | `REDIS_PORT` (valore predefinito: `6379`)           |
| Binding host (sostituibile) | `REDIS_BIND_HOST` (valore predefinito: `127.0.0.1`) |
| Volume                      | `omniroute-redis-data` → `/data`                    |
| Controllo di integrità      | `redis-cli ping` (intervallo di 10s)                |

Variabili d'ambiente correlate:

- `REDIS_URL` — stringa di connessione inserita nell'app (`redis://redis:6379` per impostazione predefinita).
- `REDIS_PORT` — mappatura della porta lato host per il container Redis.
- `REDIS_BIND_HOST` — interfaccia host su cui viene pubblicata la porta. Il valore predefinito è `127.0.0.1`.

> **Perché loopback è l'impostazione predefinita:** il sidecar viene eseguito senza `requirepass` e i container
> dell'app lo raggiungono tramite la rete compose (`redis:6379`); la porta pubblicata è
> presente solo per gli strumenti lato host (`redis-cli`, un `npm run dev` locale). La pubblicazione su
> `0.0.0.0` esporrebbe un Redis non autenticato a ogni host della LAN. Se imposti
> `REDIS_BIND_HOST=0.0.0.0`, aggiungi anche `--requirepass` al campo `command:` del servizio.

**La disabilitazione di Redis** non è consigliata (il limitatore di frequenza passerà al fallback in memoria). Se è necessario, rimuovi o commenta il blocco del servizio `redis:` in `docker-compose.yml` oppure ridimensionalo a zero:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

Il profilo `memory` esegue Qdrant come archivio vettoriale opzionale. Vedi [Sistema di memoria](../frameworks/MEMORY.md) per quando usarlo.

Una nuova installazione non necessita di passaggi aggiuntivi: `docker compose --profile memory up -d` crea un volume vuoto.

### Aggiornamento di un volume Qdrant esistente

Qdrant non supporta il salto delle versioni minori su un singolo nodo: ogni avvio migra lo spazio di archiviazione dalla minore precedente. L'avvio dell'immagine corrente su un volume precedente può interrompersi all'avvio con `Failed to read segment state`. Passa il volume `omniroute-qdrant-data` all'ultima patch di ciascun minore prima di avviare il nuovo file di composizione.

1. Arresta il sidecar e salva una copia del volume nella directory corrente:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Avvia ciascuna versione una volta, in ordine. Il ciclo si ferma alla prima versione che non si avvia o non diventa pronta:

   ```bash
   for version in v1.17.1 v1.18.3 v1.19.2 v1.20.4; do
     if ! docker run -d --name qdrant-upgrade -p 127.0.0.1:6333:6333 \
       -v omniroute-qdrant-data:/qdrant/storage "docker.io/qdrant/qdrant:$version"; then
       echo "Qdrant $version did not start. Free port 6333 and remove any leftover qdrant-upgrade container."
       break
     fi
     if ! timeout 300 bash -c 'until curl -fs -o /dev/null http://127.0.0.1:6333/readyz; do sleep 2; done'; then
       docker logs --tail 50 qdrant-upgrade
       echo "Qdrant $version did not become ready"
       break
     fi
     docker stop qdrant-upgrade && docker rm qdrant-upgrade
   done
   ```

3. Avvia nuovamente il sidecar: `docker compose --profile memory up -d`.

Salta le versioni su cui è già stato eseguito il tuo volume. OmniRoute v3.8.55 e versioni precedenti hanno fornito Qdrant v1.12.4 e v3.8.56 hanno fornito v1.17.1; il ciclo inizia dalla v1.17.1 perché apre la memoria scritta dalla v1.12.4.

Se un passaggio non riesce, rimuovi il contenitore `qdrant-upgrade` e ripristina `qdrant-storage.tgz` nel volume prima di riprovare. OmniRoute continua a funzionare nel frattempo: il recupero ricade nell'archivio locale quando Qdrant non è raggiungibile.

## Composizione di produzione

Per uno snapshot di produzione isolato eseguito insieme a dev, utilizzare `docker-compose.prod.yml`.

| Dettaglio                       | Valore                                                                                     |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| File                            | `docker-compose.prod.yml`                                                                  |
| Porta del dashboard predefinita | `PROD_DASHBOARD_PORT=20130` (mappato su `${DASHBOARD_PORT:-20128}` interno)                |
| Porta API predefinita           | `PROD_API_PORT=20131`                                                                      |
| Immagine                        | `omniroute:prod` (creato dal target `runner-cli` )                                         |
| contenitore Redis               | `omniroute-redis-prod` (`redis:8.8.6`, volume `redis-prod-data` dedicato)                  |
| Volume di dati                  | `omniroute-prod-data` (nominato, persistente tra le ricostruzioni)                         |
| Controlli sanitari              | `node healthcheck.mjs` + `redis-cli ping`, con `depends_on` controllato sulla salute Redis |

Come usare:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Lo stack di produzione viene eseguito in parallelo con lo stack di sviluppo (nomi di contenitori, porte e volumi diversi), quindi puoi continuare a eseguire l'iterazione localmente mentre la produzione rimane attiva.

## Fasi del Dockerfile

Il repository fornisce un Dockerfile a più fasi (`Dockerfile`). Sono esposte quattro fasi; scegli lo `target` giusto per il tuo caso d'uso.

| Palcoscenico  | Immagine di base      | Scopo                                                                                                                                                                                                                                                                                                           |
| ------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Installa deps (`npm ci --legacy-peer-deps`) ed esegue `npm run build` (Turbopack per impostazione predefinita — vedi Risorse in fase di compilazione di seguito)                                                                                                                                                |
| `runner-base` | `node:26-trixie-slim` | Runtime di produzione con l'output autonomo Next.js.** Nessun fornitore CLIs in bundle.**                                                                                                                                                                                                                       |
| `runner-cli`  | `runner-base`         | Aggiunge `git`, `docker.io`, `docker-compose` e CLIs globale : `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Scegli questo per i flussi di lavoro degli agenti.**                                                                                                                        |
| `runner-web`  | `runner-base`         | Aggiunge Playwright + un browser Chromium (`--with-deps`) per i provider di sessioni Web: `gemini-web`, `claude-web`, `claude-turnstile`.** Scegli questo quando usi questi provider** — l'immagine normale fallisce al momento della richiesta senza di essa (vedere la nota `-web` sotto Canali di rilascio). |

Costruisci manualmente un target specifico:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Variante temprata (DHI).

`Dockerfile.hardened` è un'immagine con consenso esplicito per distribuzioni solo proxy. Copia l'applicazione OmniRoute da un'immagine `runner-base` in un runtime del nodo Docker Hardened Images (DHI) aggiunto al digest e viene eseguito come UID/GID `1000:1000`. La variante non ha ancora un tag pubblicato. Costruiscilo localmente dopo aver effettuato l'accesso a `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Il runtime viene fornito senza shell, npm, libsecret o provider in bundle CLIs. Le funzionalità che avviano CLIs, installano servizi incorporati tramite npm, leggono il portachiavi Linux tramite libsecret o eseguono comandi tramite `sh` non sono disponibili. Ricostruire e ridistribuire dall'host per aggiornare l'immagine. La dashboard non può aggiornarlo sul posto. L'immagine salta `check-permissions.sh`, quindi non avvisa di un volume di dati non scrivibile né applica modifiche al percorso base di runtime.

### Risorse in fase di compilazione

Tre argomenti di build controllano il costo della fase `builder`. Sono solo in fase di compilazione. — `OMNIROUTE_MEMORY_MB` (sotto) è una manopola di runtime separata.

| Costruisci arg              | Predefinito | Effetto                                                                                                   |
| --------------------------- | ----------- | --------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`         | `0` si compila con webpack: memoria di picco inferiore, più lenta. `1` sceglie Turbopack.                 |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`      | Soffitto dell'heap V8 (`--max-old-space-size`) per lo `next build` generato.                              |
| `OMNIROUTE_BUILD_WORKERS`   | `2`         | Feed `CIRCLE_NODE_TOTAL`; Successivamente deriva `workers = N - 1` per la raccolta dei dati della pagina. |

`OMNIROUTE_BUILD_WORKERS` è quello da rilanciare su un grande costruttore e quello da sospettare quando una build vincolata muore** Dopo** `✓ Compiled successfully`. Ogni page-data worker è un processo a sé stante, così come lo stesso `next build` genitore; una riproduzione VPS live (problema #7518) ha misurato il picco RSS di ciascun processo a ~ 4,5 GB indipendentemente dal flag dell'heap `NODE_OPTIONS` (Turbopack viene compilato nella memoria native/Rust all'esterno dell'heap V8). Il valore predefinito di `2` (→ 1 lavoratore, 2 processi in totale) è dimensionato per i 16 GB /4 vCPU corridori ospitati su GitHub utilizzati dalla pipeline di pubblicazione. A `8` (→ 7 lavoratori) quel corridore ha esaurito la memoria e buildkit ha fallito il passaggio con `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 lavoratori) continuava a non adattarsi una volta che RSS per processo veniva misurato direttamente anziché dedotto. `tests/unit/docker-build-memory-budget.test.ts` esegue i calcoli rispetto alla cifra misurata e fallisce se una delle manopole supera il corridore.

Turbopack viene compilato nella memoria nativa di Rust che vive** al di fuori** l'heap V8, quindi `OMNIROUTE_BUILD_MEMORY_MB` non lo limita. Su un host con un limite di memoria, la build viene quindi SIGKILLed dal killer OOM senza alcun testo di errore — si ferma semplicemente a metà `Creating an optimized production build`, che si legge come un blocco piuttosto che come memoria insufficiente. Questo è il motivo per cui `Dockerfile` viene impostato automaticamente su webpack (`OMNIROUTE_USE_TURBOPACK=0`), a differenza di `npm run dev` / `npm run build`, dove Turbopack è il codice predefinito: uno `docker build .` nudo senza argomenti di build (quello che Railway e altri host con un clic eseguono) non deve morire silenziosamente su un builder con limite di memoria. Le immagini pubblicate passano già `OMNIROUTE_USE_TURBOPACK=0` esplicitamente in `docker-publish.yml`. Su un builder con molti RAM, attiva Turbopack per una build più veloce:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` è abilitato, quindi `next build` esegue un genitore** E** un processo di lavoro e ciascuno onora `OMNIROUTE_BUILD_MEMORY_MB` separatamente. Dimensionare il soffitto del contenitore al di sopra di circa il doppio di tale valore, non una volta.

Misurato su questo albero (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Impacchettatore | Soffitto del contenitore | Risultato                                        |
| --------------- | ------------------------ | ------------------------------------------------ |
| Turbopack       | 8 GiB / 16 GiB           | OOM-ucciso in entrambi i casi, in silenzio       |
| webpack         | 8 GiB                    | costruire lavoratore SIGKILLed                   |
| webpack         | 12 GiB                   | ci è riuscito, ha raggiunto il picco di 11,1 GiB |

### Impostazioni predefinite di runtime

Valori predefiniti esportati da `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Comportamento della memoria in Docker:

- L'immagine imposta `OMNIROUTE_MEMORY_MB=1024` e ne deriva `NODE_OPTIONS=--max-old-space-size=1024`.
- Il processo server vero e proprio viene avviato dal launcher autonomo, che legge `OMNIROUTE_MEMORY_MB` e aggiunge `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Il nodo utilizza l'ultimo valore `--max-old-space-size` ripetuto, quindi l'impostazione `OMNIROUTE_MEMORY_MB` controlla il limite heap Docker effettivo.
- Poiché l'immagine lo imposta sempre, il fallback calibrato sulla RAM del launcher non si applica mai in Docker. Aumentarlo esplicitamente per il carico di lavoro (tabella seguente). `2048` è ancora troppo piccolo per l'agente di codifica `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Runtime RAM per agenti di codifica

Il valore predefinito di 1 GiB Docker è un pavimento dashboard/light-chat, non una dimensione di produzione. I corpi `POST /v1/responses` lunghi (centinaia di messaggi, decine di strumenti) conservano più grafici in memoria durante la compressione. Due richieste sovrapposte di token ~ 3 MiB / ~ 750k hanno interrotto V8 in un** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) e ha anche colpito un 16 GiB cgroup OOM. Vedi [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Misurare** cgroup `--memory` sopra l'heap** I buffer nativi —, SQLite e gli intermedi di compressione si trovano all'esterno della V8.

| Carico di lavoro                          | `OMNIROUTE_MEMORY_MB`         | Contenitore/cgroup       | Note                                                                                                       |
| ----------------------------------------- | ----------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Dashboard, una chiacchierata leggera      | `1024` (immagine predefinita) | ≥2 GiB                   |                                                                                                            |
| Un agente di codifica (Claude/Codex/Grok) | `8192`                        | ≥10 GiB                  | Tipico `/v1/responses` a sessione singola                                                                  |
| Due `/v1/responses` lunghi simultanei     | `10240`–`12288`               | ≥12–16 GiB               | Interruzione V8 misurata all'heap ~ 12 GiB                                                                 |
| Tre + contesti lunghi simultanei          | non su un processo            | serializzare / altro RAM | L'ammissione predefinita per i pesi massimi è 1 in volo; alzandolo senza RAM si reintroduce l'interruzione |

`omniroute serve` su metallo nudo calibra ~ al 35% di RAM ( `[512, 4096]` bloccato) quando `OMNIROUTE_MEMORY_MB` è** non impostato** . Docker imposta sempre `1024`, in modo che la calibrazione non venga mai eseguita nell'immagine ufficiale.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Variabili d'ambiente critiche

Oltre ai valori predefiniti documentati in [ENVIRONMENT.md](../reference/ENVIRONMENT.md), le seguenti variabili sono le più importanti durante l'esecuzione con Docker:

| Variabile                     | Scopo                                                                                                                                                                                                                                                                                                 | Valore predefinito                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Segreto condiviso per il bridge WebSocket. **Obbligatorio in produzione** — impostarlo su una stringa casuale robusta.                                                                                                                                                                                | non impostato (deve essere fornito) |
| `REDIS_URL`                   | Stringa di connessione per il backend del limitatore di frequenza / della cache                                                                                                                                                                                                                       | `redis://redis:6379`                |
| `REDIS_PORT`                  | Porta lato host per il container Redis incluso                                                                                                                                                                                                                                                        | `6379`                              |
| `REDIS_BIND_HOST`             | Interfaccia host sulla quale viene pubblicata la porta Redis inclusa (loopback, a meno che non si aggiunga AUTH)                                                                                                                                                                                      | `127.0.0.1`                         |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Percorso host montato nel profilo `cli` in `/workspace/omniroute` per i flussi di lavoro di autoaggiornamento                                                                                                                                                                                         | `.` (directory corrente)            |
| `OMNIROUTE_MEMORY_MB`         | Limite massimo dell'heap Node in fase di esecuzione per il server Docker autonomo; sostituisce il valore predefinito dell'immagine indicato sopra. Agenti di coding: `8192`+ (vedere [RAM di runtime](#runtime-ram-for-coding-agents)).                                                               | `1024`                              |
| `DASHBOARD_PORT` / `API_PORT` | Sostituiscono le porte esposte per la dashboard (20128) e l'API (20129)                                                                                                                                                                                                                               | `20128` / `20129`                   |
| `APP_BIND_HOST`               | Interfaccia host sulla quale docker-compose pubblica le porte della dashboard, dell'API e del WebSocket live. Con `REQUIRE_API_KEY=false` (valore predefinito), `0.0.0.0` espone alla LAN il proxy `/v1` anonimo — ampliare l'accesso solo con `REQUIRE_API_KEY=true` o con un reverse proxy a monte. | `127.0.0.1`                         |
| `CLIPROXY_BIND_HOST`          | Interfaccia host sulla quale docker-compose pubblica il sidecar `cliproxyapi` — il relativo volume dati contiene le credenziali del provider.                                                                                                                                                         | `127.0.0.1`                         |
| `OMNIROUTE_PLUGINS_DIR`       | Directory in cui lo scanner dei plugin di runtime esegue la lettura e l'installazione. Impostarla quando i plugin sono montati tramite bind mount: il valore predefinito segue `HOME`, che un'immagine potrebbe non esportare.                                                                        | `~/.omniroute/plugins`              |
| `OMNIROUTE_BASE_PATH`         | Sottopercorso URL quando l'app viene pubblicata dietro un reverse proxy (ad es. `/omniroute`)                                                                                                                                                                                                         | _(vuoto = radice)_                  |
| `NEXT_PUBLIC_BASE_URL`        | Origine pubblica del browser, incluso il sottopercorso (ad es. `https://host/omniroute`)                                                                                                                                                                                                              | non impostato                       |
| `PROD_DASHBOARD_PORT`         | Porta lato host della dashboard per `docker-compose.prod.yml`                                                                                                                                                                                                                                         | `20130`                             |
| `CLIPROXYAPI_PORT`            | Porta lato host per il sidecar `cliproxyapi`                                                                                                                                                                                                                                                          | `8317`                              |

## Proxy inverso su un sottopercorso (Traefik/nginx)

Next.js `basePath` è compilato nel bundle autonomo. OmniRoute registra il valore inserito in un file sentinella nella root dell'app (scritto durante `npm run build`; letto da `scripts/docker/ensure-docker-base-path.mjs`) e lo confronta con `OMNIROUTE_BASE_PATH` all'avvio del contenitore. Quando differiscono e l'immagine è stata creata per la radice del dominio, il punto di ingresso riscrive i manifest autonomi, i valori letterali `basePath`/`assetPrefix` incorporati (Next 16 esegue il rendering dell'asset SSR URLs solo da `assetPrefix` — il patcher rispecchia il percorso secondario al suo interno), l'asset `/_next/static` cotto URLs (manifesti di riferimento del client, importazioni multimediali, pagine di errore prerenderizzate) e lo shim `process.env` del client prima dell'esecuzione `node dev/run-standalone.mjs`.

### Componi build (consigliato)

Imposta entrambe le variabili in `.env`, quindi ricostruisci in modo che l'immagine e il runtime siano d'accordo:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` inoltra `OMNIROUTE_BASE_PATH` come Docker build-arg e come variabile di ambiente di runtime.

### Sottopercorso runtime + dell'immagine root predefinita

Le immagini `cheaperinference/omniroute:*` pubblicate sono create per la radice del dominio. Puoi ancora impostare `OMNIROUTE_BASE_PATH` in fase di esecuzione; il contenitore applica una patch al bundle una volta all'avvio. Abbinalo all'origine pubblica corrispondente:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Configura il proxy inverso per inoltrare il file** pieno** percorso esterno (non eliminare il prefisso). Traefik dovrebbe instradare `PathPrefix(`/omniroute `)` al contenitore senza `StripPrefix`, quindi Next.js riceve `/omniroute/...` e serve risorse da `/omniroute/_next/...`.

Il controllo dello stato Docker sonda l'endpoint leggero del ciclo di vita `/healthz` con il prefisso attivo `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` rimane disponibile per la diagnostica human/dashboard ; per indirizzare nuovamente il contenitore HEALTHCHECK verso di esso (ad esempio per l'applicazione approfondita dell'integrità), impostare `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Quel percorso è a** profondo** controlla (riepilogo del monitoraggio DB + ) — appropriato per `HEALTHCHECK` poco frequente di Docker se riattivi, ma** non** per gli intervalli Kubernetes `livenessProbe`.

Per gli orchestratori (Kubernetes, Nomad, ecc.):

| Sonda                 | Preferisco                                                                    | Evitare                                                             |
| --------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Vivacità              | HTTP `GET /livez` o TCP sulla porta principale (`PORT`, `20128` predefinita ) | `/api/monitoring/health` come vivacità                              |
| Prontezza             | HTTP `GET /healthz`                                                           | Timeout stretti che trattano il ciclo di eventi occupato come morto |
| Profondo/scatola nera | `/api/monitoring/health`                                                      | —                                                                   |

`/healthz` riporta il ciclo di vita del processo (`ok` / `starting` / `stopping`). `/livez` è solo un processo attivo (200 ogni volta che il gestore può essere eseguito; non attende che sia pronto). Entrambi vengono ancora eseguiti sullo stesso loop di eventi del nodo come gestione delle richieste, quindi il catalogo legato alla CPU o il lavoro di compressione possono ritardarli — busy ≠ dead. Preferisci la vivacità TCP se le sonde HTTP scadono. Guida completa alla sonda: [guida al monitoraggio — Raccomandazioni sulla sonda Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Componi con Caddy (HTTPS Auto-TLS)

OmniRoute può essere esposto in modo sicuro utilizzando il provisioning SSL automatico di Caddy. Assicurati che il record DNS A del tuo dominio punti allo IP del tuo server.

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    container_name: omniroute
    restart: unless-stopped
    volumes:
      - omniroute-data:/app/data
    environment:
      - PORT=20128
      # Browser-facing origin for OAuth callbacks, dashboard links, and generated public URLs.
      - NEXT_PUBLIC_BASE_URL=https://your-domain.com
      # Internal server-to-server URL for scheduled jobs / self-fetches.
      - BASE_URL=http://omniroute:20128
      - AUTH_COOKIE_SECURE=true

  caddy:
    image: caddy:latest
    container_name: caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    command: caddy reverse-proxy --from https://your-domain.com --to http://omniroute:20128

volumes:
  omniroute-data:
```

Caddy imposta le intestazioni di inoltro standard per il contenitore upstream. OmniRoute utilizza `NEXT_PUBLIC_BASE_URL` come origine pubblica canonica per i callback OAuth e i collegamenti pubblici generati; le scritture autenticate del dashboard utilizzano richieste della stessa origine più protezione CSRF legata alla sessione. Abilita `OMNIROUTE_TRUST_PROXY` solo per distribuzioni avanzate in cui desideri intenzionalmente che OmniRoute derivi l'origine pubblica da intestazioni inoltrate attendibili anziché da una configurazione esplicita.

## Tunnel rapido Cloudflare

Il supporto della dashboard per le distribuzioni Docker include un **Tunnel rapido Cloudflare** attivabile con un clic in `Dashboard → Endpoints`. Alla prima attivazione, `cloudflared` viene scaricato solo quando necessario, viene avviato un tunnel temporaneo verso l'endpoint `/v1` corrente e l'URL `https://*.trycloudflare.com/v1` generato viene mostrato direttamente sotto il normale URL pubblico.

I pannelli dei tunnel degli endpoint (Cloudflare, Tailscale, ngrok) possono essere mostrati o nascosti da `Settings → Appearance` senza modificare lo stato dei tunnel attivi.

### Note sui tunnel

- Gli URL dei tunnel rapidi sono temporanei e cambiano dopo ogni riavvio.
- I tunnel rapidi non vengono ripristinati automaticamente dopo il riavvio di OmniRoute o del container. Riattivali dalla dashboard quando necessario.
- L'installazione gestita attualmente supporta Linux, macOS e Windows su `x64` / `arm64`.
- Per impostazione predefinita, i tunnel rapidi gestiti utilizzano il trasporto HTTP/2 per evitare avvisi frequenti relativi al buffer UDP di QUIC negli ambienti container con risorse limitate. Imposta `CLOUDFLARED_PROTOCOL=quic` o `auto` se desideri utilizzare un trasporto diverso.
- Le immagini Docker includono i certificati CA radice di sistema e li forniscono a `cloudflared` gestito, evitando errori di attendibilità TLS durante l'inizializzazione del tunnel all'interno del container.
- Imposta `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` se desideri che OmniRoute utilizzi un binario esistente anziché scaricarne uno.

## Tag immagine

| Immagine                     | Etichetta | Misurare           | Descrizione                                             |
| ---------------------------- | --------- | ------------------ | ------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest`  | ~ 530 MB compresso | Più alto** pubblicato** SemVer stabile (non git `main`) |
| `cheaperinference/omniroute` | `3.8.54`  | ~ 530 MB compresso | Appunta questa classe di tag per GitOps                 |

Le stesse immagini vengono pubblicate in tre repository, con gli stessi digest per architettura: `cheaperinference/omniroute` (Docker Hub, l'organizzazione Cheaper Inference, dalla 3.8.53 in poi), `ghcr.io/cheaper-inference/omniroute` e il legacy `diegosouzapw/omniroute`, che mantiene la sua cronologia di pull e riceve ancora ogni rilascio. Le distribuzioni `diegosouzapw/omniroute` esistenti continuano ad aggiornarsi; cambiare il nome dell'immagine è facoltativo. Il canale di pre-release `:next` / `:next-web` riportato di seguito è pubblicato solo su `diegosouzapw/omniroute` e GHCR.

Manifesto multipiattaforma: `linux/amd64` + `linux/arm64` nativo (Apple Silicon, AWS Graviton, Raspberry Pi). Docker seleziona automaticamente l'architettura corrispondente; passa `--platform linux/amd64` se è necessario forzare l'emulazione AMD64 sugli host ARM.

<a id="release-channels"></a>

### Canali di rilascio

OmniRoute pubblica canali Docker separati per rilasci stabili, test di rami di rilascio attivi e build di sviluppo.

| Canale                          | Fonte                                  | Mutabilità                      | Uso consigliato                                                                                                                                  |
| ------------------------------- | -------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `:<version>` / `:<version>-web` | rilascio Signed/versioned              | Immutabile                      | Distribuzioni di produzione che fissano una versione esatta                                                                                      |
| `:latest` / `:latest-web`       | Più alto** pubblicato** SemVer stabile | Puntatore stabile mutabile      | Segue le versioni stabili** Dopo** un lavoro di pubblicazione SemVer — fa** non** tenere traccia dei commit `main` o `release/v*` non rilasciati |
| `:next` / `:next-web`           | Ramo `release/v*` predefinito attuale  | Puntatore pre-rilascio mutabile | Testare le correzioni che sono arrivate al ramo di rilascio attivo ma non sono ancora in un rilascio stabile                                     |
| `:main` / `:main-web`           | ramo `main`                            | Puntatore di sviluppo mutabile  | Solo test di sviluppo e integrazione                                                                                                             |

#### Fornitori di sessioni web: le immagini `-web`

Ogni canale sopra funge anche da tag `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), creato dalla fase `runner-web` — la stessa immagine più Playwright e un browser Chromium. Viene spedita l'immagine semplice** senza** Cromo; `gemini-web`, `claude-web` e `claude-turnstile` ne hanno bisogno.

Il fallimento è differito, non al momento dell'avvio: questi fornitori elencano i loro modelli e vengono visualizzati come connessi nella dashboard, e solo la prima richiesta fallisce con

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Se usi questi provider, tira il tag `-web` del canale su cui sei già su — non cambia nient'altro. In un'installazione npm/CLI (nessuna immagine Docker ), il pezzo mancante equivalente è il binario del browser: esegui `npx playwright install chromium` sull'host.

#### Utilizzando il canale di pre-release

Il canale `next` viene ricostruito a ogni push al ramo `release/v*` predefinito corrente e viene pubblicato sia per AMD64 che ARM64. I rami di manutenzione più vecchi non possono sovrascriverlo. Il canale fornisce un'immagine estraibile per le correzioni che sono state unite nel ramo di rilascio attivo prima che il successivo tag stable venga tagliato.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Per Docker Compose, sovrascrivi il tag immagine utilizzato dal profilo selezionato, quindi estrai e ricrea il servizio:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Sicurezza e rollback

`next` è un canale pre-release mobile. Può cambiare con qualsiasi push al ramo di rilascio attivo e lo è** non supportato per l'uso in produzione** . Blocca il digest dell'immagine mentre valuti una build specifica:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Prima del test, eseguire il backup del volume di dati OmniRoute o della directory dei dati montata su bind. Per eseguire il rollback, ripristina la versione stabile o il digest utilizzato in precedenza e ricrea il contenitore:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Una build del ramo di rilascio non può mai spostare `latest`; solo una versione semantica stabile idonea può promuovere il puntatore stabile. Le immagini `next` mantengono l'ispezione dell'immagine di rilascio e bloccano il cancello di vulnerabilità CRITICA.

**`latest` non è una garanzia valutaria per Git.** Le correzioni unite su `main` o sul ramo `release/v*` attivo lo sono** non** in `:latest` finché non viene pubblicata un'immagine SemVer stabile e il processo di pubblicazione promuove `:latest` (stesso digest di SemVer). Se `latest` sembra bloccato mentre GitHub mostra già la correzione, estrarre `:next` per testare il ramo di rilascio o attendere il tag SemVer.

| Vuoi                                                                    | Utilizzo                                 |
| ----------------------------------------------------------------------- | ---------------------------------------- |
| GitOps /produzione che non deve derivare                                | Pin `:X.Y.Z` (o il digest dell'immagine) |
| Segui le scuderie pubblicate e accetta una ricreazione ad ogni rilascio | `:latest`                                |
| Prova i commit `release/v*` inediti                                     | `:next` (non produzione)                 |
| Prova `main`                                                            | `:main` (non produzione)                 |

## Aggiornamenti della dashboard in Docker

Un container creato da un'immagine pubblicata non può sostituire sé stesso. Quando OmniRoute rileva di essere in esecuzione all'interno di un container (nessun checkout `.git`, non un'installazione npm), il banner di aggiornamento della dashboard principale mostra il comando host da eseguire anziché le istruzioni npm/git, con un pulsante per copiarlo:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Il nome del servizio deriva da `AUTO_UPDATE_SERVICE` (valore predefinito `omniroute`, il servizio in `docker-compose.selfhost.yml`). `pull` aggiorna solo un tag mobile (`latest`, `next`); con un tag `:X.Y.Z` fissato, modificare prima il tag.

### Aggiornamenti con un clic tramite un file trigger sull'host

Per mantenere operativo **Aggiorna ora** senza montare `/var/run/docker.sock` (che concede al container l'accesso root all'host — vedere l'avviso relativo al profilo `cli` qui sopra), impostare `DOCKER_UPDATE_TRIGGER_FILE` sul servizio OmniRoute ed eseguire un watcher sull'host:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Il percorso deve trovarsi all'interno di `DATA_DIR` (i valori relativi vengono risolti rispetto a tale directory); qualsiasi altro percorso viene rifiutato. **Aggiorna ora** scrive quindi `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` in quel file, risponde con `202` e la dashboard interroga periodicamente `/api/system/version` finché la nuova versione non è attiva, quindi si ricarica. In questa modalità OmniRoute non esegue mai una shell o un comando Docker. Come per ogni azione di aggiornamento, la richiesta viene accettata solo da client loopback/LAN.

Una directory dati montata tramite bind fornisce all'host un percorso stabile da monitorare. Unità `systemd` di esempio (adattare `/srv/omniroute` alla directory contenente il file compose e `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Monitora le richieste di aggiornamento dalla dashboard di OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Scarica e ricrea il container OmniRoute

[Service]
Type=oneshot
WorkingDirectory=/srv/omniroute
ExecStartPre=/usr/bin/rm -f /srv/omniroute/data/update/docker-update.request
ExecStart=/bin/sh -c 'docker compose pull omniroute || (sleep 15 && docker compose pull omniroute)'
ExecStart=/usr/bin/docker compose up -d --force-recreate omniroute
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now omniroute-update.path
```

Il servizio rimuove la richiesta prima del pull, in modo che un'esecuzione non riuscita non generi un ciclo. Senza `DOCKER_UPDATE_TRIGGER_FILE`, la dashboard mantiene il flusso con comando manuale.

## Disponibilità: SQLite predefinito è a replica singola

Stock Docker / Kubernetes OmniRoute è** un processo Node + uno scrittore SQLite** . L'elevata disponibilità lo è** non supportato** su quella topologia.

| Vincolo                              | Conseguenza                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Replica unica                        | Fare** non** scalare le distribuzioni di stock puntando le repliche su un file SQLite. SQLite serializza le scritture, ma i limiti e le cache locali del processo di OmniRoute non sono coordinati e il ripristino di un database può lasciare che un altro processo scriva nel vecchio file. Sui volumi di rete come NFS o CIFS, il file può ancora essere danneggiato. |
| Ricrea/ricomincia                    | **Interruzione totale** di SSE in volo, sessioni del dashboard e stato in memoria. Ogni client connesso cade. Le nuove richieste durante la finestra dell'endpoint vuoto ottengono un proxy inverso**`502 Bad Gateway: Unknown error`** , non OmniRoute JSON — i client non sono in grado di distinguerlo da un errore del provider (#11015).                            |
| Stesso ciclo di eventi di `/healthz` | Un catalogo occupato o un tick di compressione possono ritardare le sonde. In Kubernetes, un breve timeout di attività può causare il riavvio del kubelet** soltanto** replica.                                                                                                                                                                                          |

**Matrice della sonda** (vedi anche [raccomandazioni sulla sonda Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sonda          | Bersaglio                                               | Non utilizzare                                                      |
| -------------- | ------------------------------------------------------- | ------------------------------------------------------------------- |
| Vivacità       | TCP su `PORT` (default `20128`), o soft HTTP `/healthz` | `/api/monitoring/health`                                            |
| Prontezza      | HTTP `GET /healthz`                                     | Timeout stretti che trattano il ciclo di eventi occupato come morto |
| Profondo/umani | `/api/monitoring/health`                                | Liveness kubelet automatizzato                                      |

**Aggiornamenti:** aspettarsi che ogni sessione venga interrotta. Prosciuga i clienti se puoi; non è previsto alcun aggiornamento progressivo su SQLite predefinito. Le policy di riavvio Docker riavviano un contenitore che esce. Un `HEALTHCHECK` che riporta `unhealthy` non riavvia di per sé un contenitore in esecuzione.

I manifest già pronti e un grafico Helm sono disponibili in `deploy/kubernetes/` e `deploy/helm/omniroute/` — consulta la [guida alla distribuzione di Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Snippet Kubernetes per a** replica unica** (La ricreazione è obbligatoria; non sollevare `replicas` contro un file SQLite ):

```yaml
spec:
  replicas: 1
  strategy:
    type: Recreate
  template:
    spec:
      terminationGracePeriodSeconds: 90
      containers:
        - name: omniroute
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sleep", "15"]
          readinessProbe:
            httpGet:
              path: /healthz
              port: 20128
            periodSeconds: 5
          livenessProbe:
            tcpSocket:
              port: 20128
            periodSeconds: 20
```

`preStop` sleep consente a kube di eliminare gli endpoint del servizio prima di SIGTERM** nuovo** il traffico smette di colpire il processo morente. In volo `/v1/responses` SSE viene prosciugato fino a `SHUTDOWN_TIMEOUT_MS` (default 30) tramite contratti di locazione di ammissione pesanti (#11015). Le nuove richieste che raggiungono ancora il processo ricevono `503` + `Retry-After: 5`. L'opzione Ricrea intervallo endpoint vuoto finché la sostituzione non è pronta rimane un'interruzione grave — che è la topologia SQLite, non un'errata configurazione della sonda.

Postgres esterno / HA multi-scrittore lo è** non** un percorso documentato delle scorte. Se hai bisogno HA, mantieni una singola replica o esegui una topologia che il progetto ha testato e documentato separatamente. L'opera Postgres/MySQL vive in [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Fino a quando non verrà spedito, l'unico modo supportato per moltiplicarsi** grande** La capacità `/v1/responses` è N processi indipendenti (sezione successiva), non `replicas > 1` su un volume.

## Scale-out: N processi indipendenti

### proprietà della rotazione del token Codex

Le copie di un account Codex non devono consumare in modo indipendente il token di aggiornamento monouso. Sulle istanze che utilizzano solo credenziali sincronizzate, imposta `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Lasciarlo non impostato sul proprietario a rotazione singola. Ogni processo necessita ancora del proprio `DATA_DIR`; questa opzione non condivide SQLite né fornisce la sincronizzazione dei token o un blocco distribuito.

L'istanza passiva rilegge la connessione quando è necessario un aggiornamento e adotta solo un token di accesso diverso e non scaduto. In caso contrario, l'aggiornamento viene disabilitato senza scadenza o disattivazione della connessione o conteggio di un errore dell'interruttore di aggiornamento. I veri errori di autenticazione upstream utilizzano ancora la normale contabilità degli errori, il raffreddamento esponenziale e il normale errore del client; la disattivazione dell'account rimane permanente. Sincronizza i token ruotati del proprietario prima che i token di accesso scadano (il tempo di aggiornamento proattivo predefinito è di cinque minuti) o reimporta il file di autenticazione Codex. Le importazioni passive archiviano i token forniti senza convalidarli nell'endpoint del token. L'aggiornamento manuale dashboard/API restituisce `409 refresh_disabled`; i nuovi accessi OAuth rimangono invariati. Vedere [riferimento all'ambiente](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

One Node process is** one V8 heap** . Due ~ 3 MiB / ~ 750k-token coding-agent sovrapposti `POST /v1/responses` (RTK + Caveman) interrompono quell'heap a ~ 12 Gi (`FATAL ERROR: Reached heap limit`) e possono OOM un 16 Gi cgroup. See [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). That measurement is a** memory-budget** attenzione, non un prodotto hard-max di due lunghi `/v1/responses` simultanei. L'ammissione alla chat pesante è controllata da un budget di byte di acquisizione derivato automaticamente (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) dimensionato dallo stesso soffitto V8/cgroup — sovrascrivendolo verso l'alto (o impostando il limite di conteggio delle richieste `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` legacy) su un processo già dimensionato reintroduce l'interruzione. Le piccole chat, `/healthz`, `/v1/models` e MCP lo sono** non** in that cap.

### Un processo: più di due lunghi `/v1/responses`

UN** salutare** processo (heap sotto `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, predefinito `0.75`)** Maggio** eseguire più di due `POST /v1/responses` lunghi simultanei quando il budget di byte in volo a livello di processo (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) ha ancora spazio. I corpi pari o superiori `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (default 256 KiB) accettano lo stesso lease pesante delle richieste pesanti per la struttura e utilizzano lo stesso escape [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Decine di client long SSE simultanei (gli operatori spesso ne hanno bisogno 40-50) sono a** memory-budget** domanda — size heap + primary/headroom slot + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — non è un limite di prodotto rigido “max 2”. Un heap sotto pressione perde comunque `503` riprovabile, quindi #7849 non ritorna.

A** moltiplicare i cumuli** (vecchi spazi V8 indipendenti)** Oggi** :

| Fare                                                                                                                                                         | Non farlo                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Correre** N containers/pods** , each with its** Proprio** `DATA_DIR` / volume                                                                                | Imposta `replicas > 1` rispetto a un file SQLite                           |
| Dimensioni pesanti in volo + headroom salutare dal budget heap / byte in volo; 1–2 è il valore predefinito #7849 conservativo, non un prodotto difficile max | Assegnare a un processo 8 × RAM e un limite di conteggio illimitato        |
| Opzionale: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` per** contatori delle quote condivise**                                                      | Trattare Redis come SQLite — condiviso non lo è                            |
| Duplica i segreti del provider in ogni istanza (o accetta dashboard partizionati)                                                                            | È previsto un dashboard/un registro delle chiamate tra le istanze          |
| Frontale con qualsiasi bilanciatore di carico; è sufficiente appiccicoso tramite chiave API o sessione                                                       | Richiedere un middleware sensibile alle dimensioni specifico del fornitore |

L'affinità tra sessione e account può anche essere condivisa tramite Redis: imposta `OMNIROUTE_SESSION_AFFINITY_STORE=redis` e `REDIS_URL` su ciascun processo, con lo stesso `REDIS_KEY_PREFIX` e un'impostazione `sessionAffinityTtlMs` positiva. I pin risolvono le identità degli account di utilizzo con hash sulla connessione locale idonea di ciascun processo, quindi gli account OAuth con metadati di identità corrispondenti non devono necessariamente avere una connessione IDs corrispondente. Le identità note degli account hanno la precedenza sulle IDs locali contraddittorie nella risoluzione dei pin e nello sfratto custodito; i record senza identità (o i chiamanti di sfratto senza identità) mantengono l'eredità ID guard. Gli account senza un'identità di utilizzo stabile richiedono comunque la corrispondenza IDs. Gli errori Redis o le chiamate superiori a 100 ms ricadono su SQLite locale. Ogni affinity store Redis limita le operazioni in sospeso a 8, ignora Redis immediatamente quando è pieno e rilascia gli slot solo quando il lavoro sottostante viene risolto, non alla scadenza del chiamante. Durante un'interruzione Redis non esiste una verità condivisa: ogni istanza ritorna alla propria affinità locale, le sessioni possono essere nuovamente bloccate una volta per istanza e le istanze possono divergere. La viscosità riconverge tramite Redis quando viene ripristinata. I limiti di timeout dell'attesa, non un EVAL inviato, che potrebbe arrivare dopo il fallback. Le scritture di routing confrontano il valore esatto osservato dalla decisione di routing, non una nuova lettura in tempo di mutazione; un'osservazione mancata o un'osservazione di fallback SQLite viene confrontata come una chiave Redis assente. I pin obsoleti vengono sostituiti in uno CAS, quindi un comando tardivo non può sostituire o eliminare un pin nuovo e diverso. Redis legge atomicamente restituisce il valore e il server rimanente TTL; PTTL positivo (o nessuna scadenza) determina la vitalità, non il timestamp JSON dello scrittore o l'orologio del lettore. Gli snapshot locali associano lo TTL rimanente a una scadenza locale; le chiavi JSON esistenti rimangono leggibili e i loro byte grezzi vengono conservati per CAS. Redis è l'unica fonte di verità mentre risponde. Gli aggiornamenti, i tocchi e le eliminazioni condivisi confermati rimuovono la voce locale, non installarla o aggiornarla mai. SQLite sul percorso Redis contiene solo le decisioni di fallback di questa istanza da errori Redis, timeout o saturazione di ammissione, limitate a TTL come prima. Un pin locale mancante in seguito a un'interruzione successiva costa una nuova scelta (un errore nella cache dei prompt), non un account sbagliato o sfrattato. Gli upsert rifiutati restituiscono atomicamente il vincitore condiviso e il suo TTL rimanente: la selezione ordinaria ricontrolla la scadenza locale mappata e utilizza un vincitore idoneo ancora in vita, toccando l'utilizzo e registrandosi per quell'account senza un'altra scrittura condivisa. Se non è disponibile, la selezione mantiene il candidato locale, lascia invariato il pin condiviso ed emette un messaggio di debug. Rifiutato CAS non scrive SQLite; Errori Redis, timeout o saturazione dell'ammissione applicano invece l'operazione locale esistente. Se la risposta di una mutazione inviata arriva dopo il timeout (accettata, rifiutata o errore), un confronto ed eliminazione sincrono di valori serializzati esatti rimuove solo la riga di fallback di timeout identico al byte. Non c'è attesa tra il confronto e la cancellazione; viene conservata una scrittura di interruzione più recente. Lo sfratto custodito rimuove il pin locale dell'account fallito anche con Redis inattivo e lo pulisce di nuovo dopo aver confermato lo sfratto condiviso. Le risposte condivise precedenti in sospeso non possono ripristinare un pin locale eliminato perché i successi condivisi non scrivono mai SQLite. Un fallback successivo all'interruzione può eseguire il repin di un account; una scrittura condivisa accettata successivamente esiste solo in Redis. I fallimenti Redis non consultano lo stato di fallback locale. Con il driver spento, i pin appena selezionati mantengono la tradizionale forma SQLite JSON a quattro campi; solo il routing Redis aggiunge l'identità dell'account con hash. I pin precaricati vengono ricontrollati al limite di scadenza. La selezione Redis non lease rilegge l'archivio, ma la pianificazione sincrona del lease può comunque utilizzare un pin sfrattato tra prefetch e pianificazione (una finestra di massimo sforzo accettata). Un impegno di lease non può cambiare account dopo una richiesta durevole: in caso di inserimento rifiutato mantiene il candidato dichiarato solo per quella richiesta e lascia intatto il vincitore condiviso, quindi l'accordo tra le istanze è limitato a quel percorso. Il resto della tabella è ancora valido: non condivide la persistenza della sessione combinata, i pin di svolta Codex nativi, i semafori degli account, i blocchi, i limiti di spesa, la configurazione o i registri delle chiamate.

Hardware: `/v1/responses` lungo simultaneo per istanza è a** bilancio della memoria** domanda (heap + inflight-byte / #10110). `N` `DATA_DIR` indipendenti moltiplica ancora gli heap: l'host RAM deve coprire `N × cgroup`, non "un pod da 16 Gi con N = 8". Mai `replicas > 1` su un file SQLite.

Componi uno schizzo (due cumuli, due volumi — non `deploy.replicas: 2`):

```yaml
services:
  omniroute-a:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-a-data:/app/data]
    ports: ["20128:20128"]
  omniroute-b:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-b-data:/app/data]
    ports: ["20138:20128"]
volumes:
  omniroute-a-data:
  omniroute-b-data:
```

La densità durante il processo (compressione dell'isolato HTTP ) è [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Un cluster logico sullo stato durevole condiviso è [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini errori regionali all'interno di Docker

Google AI Studio / Gemini API può restituire HTTP 400 con FAILED_PRECONDITION e `User location is not supported for the API use.` Una richiesta riuscita sull'host non dimostra che il contenitore utilizza lo stesso percorso in uscita. L'ordinamento DNS, la connettività IPv4/IPv6, il routing VPN e i proxy configurati possono differire. Controlla [le regioni supportate da Google](https://ai.google.dev/gemini-api/docs/available-regions) e il percorso di connessione effettivo; questo errore da solo non identifica una chiave API errata.

### Preferire un proxy specifico per la connessione

Utilizza [la configurazione proxy per connessione](../ops/PROXY_GUIDE.md#4-level-proxy-system) di OmniRoute per la connessione Gemini interessata, quindi ripeti** Prova connessione** e una piccola richiesta con lo stesso modello. Ciò mantiene la modifica del routing nell'ambito di tale connessione. Verificare che il proxy sia raggiungibile dal contenitore e che la connessione lo selezioni effettivamente. La modifica del percorso non garantisce l'ammissibilità regionale a monte.

### Confronta la rete host e quella dei contenitori

Mantieni la chiave, il modello e la richiesta identici quando confronti i risultati autenticati; non incollare mai credenziali, password proxy o intestazioni di autorizzazione complete in un problema. Per prima cosa controlla quali famiglie di indirizzi offre il risolutore OS, utilizzando lo stesso comando sull'host e all'interno del contenitore:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Sostituisci `omniroute` con il servizio che esegui (ad esempio `omniroute-web`). Questi comandi stampano famiglie di indirizzi senza credenziali o indirizzi IP. Un `6` restituito mostra solo un risultato IPv6 DNS : lo fa** non** dimostrare un percorso IPv6 utilizzabile o un accesso API. Dove è installato `curl`, confrontare `curl -4 -I https://generativelanguage.googleapis.com` con `curl -6 -I https://generativelanguage.googleapis.com` in entrambi gli ambienti. Una risposta HTTP dimostra la connettività per quella sonda, anche se si tratta di un errore non autenticato; solo la richiesta del modello autenticato verifica l'idoneità Gemini.

### Alternativa a livello di host: IPv6 funzionante e politica di risoluzione

Il giornalista di [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) ha ripristinato l'accesso al proprio ambiente abilitando il contenitore IPv6 e modificando la selezione dell'indirizzo glibc. Trattatelo come un'alternativa specifica per l'ambiente. Conferma il funzionamento dell'host IPv6, del contenitore egress/routing e delle regole del firewall prima di modificare le preferenze del risolutore. Un indirizzo ULA privato di per sé non stabilisce la connettività IPv6 pubblica.

Per i servizi già collegati alla rete predefinita di Compose, questo frammento abilita IPv6 su quella rete; conserva il resto del servizio, delle porte, dei volumi e della configurazione:

```yaml
networks:
  default:
    enable_ipv6: true
```

Per una rete denominata, abilitarla sulla rete a cui si unisce effettivamente il servizio. Docker può allocare una sottorete ULA ; seleziona una sottorete esplicita e non sovrapposta solo quando la tua rete lo richiede. Consulta le opzioni [di rete Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) e [Componi rete](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Su un** immagine basata su glibc** , `/etc/gai.conf` può modificare la selezione dell'indirizzo. L'attuale repository Dockerfile utilizza Debian; le immagini personalizzate basate su Musl non condividono questo meccanismo. La modifica segnalata modifica l'etichetta ULA da `label fc00::/7 6` a `label fc00::/7 1`. Inizia dalla tabella delle policy completa dell'immagine e preserva le altre voci: l'aggiunta di una voce `label` o `precedence` sostituisce quella tabella predefinita, quindi un file contenente solo la riga modificata non è sufficiente. Il [riferimento alla configurazione di glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) documenta questa semantica. Eseguire il bind-mount del file rivisto in sola lettura su `/etc/gai.conf` e ricreare il servizio per applicarlo.

Ciò modifica la selezione dell'indirizzo OS per** tutto il traffico in uscita in quel contenitore** . Non obbliga tutte le applicazioni a scegliere IPv6: anche l'ordine DNS del nodo e la selezione della connessione sono importanti. In particolare, `--dns-result-order=ipv4first` preferisce IPv4 e non è un rimedio al fallimento IPv4-only. Vedi [Ordinamento del nodo DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Testa nuovamente Gemini e gli altri tuoi fornitori dopo qualsiasi modifica a livello di host. Per eseguire il rollback, rimuovere il montaggio `gai.conf` personalizzato, ripristinare la configurazione di rete precedente e ricreare service/network interessato durante una finestra di manutenzione. La ricreazione di una rete può interrompere altri contenitori ad essa collegati; non eliminare il volume di dati persistenti.

## Note importanti

- **Modalità WAL di SQLite:** è necessario consentire a `docker stop` di completarsi, affinché OmniRoute possa eseguire il checkpoint delle modifiche più recenti in `storage.sqlite`. I file Compose inclusi impostano già un periodo di tolleranza per l'arresto di 40 secondi. Se esegui direttamente l'immagine, mantieni `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** impostalo su `true` se i backup periodici/pre-scrittura sono gestiti esternamente. Le migrazioni di database esistenti richiedono comunque uno snapshot di sicurezza durevole dedicato e una protezione per le migrazioni massive.
- **Persistenza dei dati:** monta sempre un volume in `/app/data` per conservare database, chiavi e configurazioni tra i riavvii del container.
- **Configurazione della porta:** sovrascrivi la variabile d'ambiente `PORT` per modificare la porta predefinita `20128`.

## Vedi anche

- [Guida alla distribuzione su VM](../ops/VM_DEPLOYMENT_GUIDE.md) — Configurazione di VM + nginx + Cloudflare
- [Guida alla distribuzione su Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Distribuzione su Fly.io
- [Configurazione dell'ambiente](../reference/ENVIRONMENT.md) — Riferimento completo per `.env`
