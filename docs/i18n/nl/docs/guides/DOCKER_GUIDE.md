# 🐳 Docker Guide — OmniRoute (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Volledige referentie voor Docker-implementatie. Zie voor een snelle start de [Docker-sectie van de README](../README.md#-docker).

## Inhoudsopgave

- [Snel rennen](#quick-run)
- [Met omgevingsbestand](#with-environment-file)
- [Docker Componeren](#docker-compose)
- [Beschikbare profielen](#available-profiles)
- [Verharding van de container](#container-hardening)
- [Host CLI tools configureren wanneer OmniRoute in Docker draait](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Zijspan](#redis-sidecar)
- [Qdrant Zijspan](#qdrant-sidecar)
- [Productie Componeren](#production-compose)
- [Dockerfile-fasen](#dockerfile-stages)
- [Kritieke omgevingsvariabelen](#critical-environment-variables)
- [Docker Componeren met Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Snelle tunnel](#cloudflare-quick-tunnel)
- [Afbeeldingstags](#image-tags)
- [Dashboard-updates in Docker](#dashboard-updates-in-docker)
- [Beschikbaarheid: standaard SQLite is een enkele replica](#availability-default-sqlite-is-single-replica)
- [Gemini regionale fouten binnen Docker](#gemini-regional-errors-inside-docker)
- [Belangrijke opmerkingen](#important-notes)

---

## Snel rennen

> **Zelf hosten in één opdracht?** Zie de [Self-Host Guide](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (gepubliceerde afbeelding + Redis, alleen loopback, geen profielkeuze). De onderstaande Quick Run is het pad met één container voor gebruikers die Redis al elders uitvoeren.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Met omgevingsbestand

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
# Basisprofiel (geen CLI-tools)
docker compose --profile base up -d

# CLI-profiel (Claude Code, Codex en OpenClaw ingebouwd)
docker compose --profile cli up -d

# Hostprofiel (primair voor Linux; koppelt CLI-binaire bestanden van de host als alleen-lezen)
docker compose --profile host up -d

# Webprofiel (Chromium/Playwright voor websessieproviders)
docker compose --profile web up -d

# Combineer CLI + CLIProxyAPI-sidecar
docker compose --profile cli --profile cliproxyapi up -d
```

## Beschikbare profielen

OmniRoute levert Compose-profielen voor de belangrijkste implementatievormen. Kies het profiel dat bij uw omgeving past.

| Profiel            | Service          | Wanneer te gebruiken                                                                                                                                 | Opdracht                                     |
| ------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (standaard) | `omniroute-base` | Headless server/minimale runtime, zonder meegeleverde provider-CLI's                                                                                 | `docker compose --profile base up -d`        |
| `cli`              | `omniroute-cli`  | Agentische workflows die `omniroute providers/setup/doctor` en meegeleverde CLI's (Codex, Claude Code, Droid, OpenClaw) aanroepen                    | `docker compose --profile cli up -d`         |
| `host`             | `omniroute-host` | Linux-hosts die `network_mode`-achtige toegang tot host-CLI's willen door `~/.local/bin`, `~/.codex`, `~/.claude`, enz. als alleen-lezen te koppelen | `docker compose --profile host up -d`        |
| `cliproxyapi`      | `cliproxyapi`    | Voer de [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)-sidecar uit op poort `8317` voor upstream CLI-proxying                           | `docker compose --profile cliproxyapi up -d` |
| `web`              | `omniroute-web`  | Websessieproviders die een browser nodig hebben: `gemini-web`, `claude-web`, `claude-turnstile` (bouwt `runner-web`, inclusief Chromium)             | `docker compose --profile web up -d`         |

> Meerdere profielen kunnen worden gecombineerd: `docker compose --profile cli --profile cliproxyapi up -d`.

## Verharding van de container

De `base`, `web`, `cli` en `host` appservices in `docker-compose.yml` gebruiken `cap_drop: [ALL]` en de `no-new-privileges:true` -beveiligingsoptie. De image draait als de niet-rootgebruiker `node` en luistert op hoge poorten, dus er zijn geen Linux mogelijkheden nodig. De beveiligingsoptie voorkomt dat processen privileges verkrijgen via setuid binaire bestanden.

Alleen het `cli` profiel koppelt de Docker socket voor de auto-updater. Zie [Escape hatch: configureer de eigen CLIs van de container](#escape-hatch-configure-the-containers-own-clis-use-sparingly) voor de beveiligingsimplicaties.

Het rootbestandssysteem blijft standaard beschrijfbaar. Het `cli` profiel schrijft CLI -configuratie en caches in de thuismap van de container, het `web` profiel slaat de Chromium-sessiestatus op, en de Next.js runtime kan caches buiten `/app/data` schrijven.

Om een alleen-lezen rootbestandssysteem met het `base` profiel te proberen, slaat u dit op als `docker-compose.override.yml` naast `docker-compose.yml`. Compose leest de overschrijving automatisch.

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

De bestaande `/app/data` mount blijft beschrijfbaar. Test uw werkbelasting voordat u deze overschrijving in productie gebruikt, omdat deze mogelijk naar andere paden moet schrijven.

## Host CLI tools configureren wanneer OmniRoute in Docker draait

`omniroute setup-codex`, `setup-claude`, `config set <tool>` en de dashboards** Configuratie opslaan** knop alle schrijfbestanden zoals `~/.codex/*.config.toml`. Die paden betekenen alleen iets op de machine waarop de CLI daadwerkelijk draait. Voer ze uit in de container en het schrijfwerk belandt in het eigen huis van de container (`/home/node` — de afbeelding draait `USER node`), waar geen enkele host CLI het ooit zal lezen en waar het wordt weggegooid op het moment dat de container opnieuw wordt gemaakt.

OmniRoute detecteert dit en weigert het schrijven met instructies in plaats van een succes te melden dat u niet kunt gebruiken: de CLI verlaat `2` en de API antwoordt `422` met `containerEphemeralTarget: true`.

### Aanbevolen: voer de CLI uit op de host, OmniRoute in Docker

De container bedient de API; de CLI configureert uw hosttools.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Dit is de juiste keuze als Codex, Claude Code, Cursor of iets dergelijks op uw laptop — draait, wat de gebruikelijke configuratie is.

### Alternatief: bind de hostconfiguratie-directory's (`host` profiel)

Als je wilt dat de container zelf je hostconfiguratie schrijft, mount dan de mappen en wijs `CLI_CONFIG_HOME` naar de mount root. Het `host` profiel doet dit al:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Een bind mount maakt het pad betrouwbaar: OmniRoute leest `/proc/self/mountinfo` en maakt schrijven naar aangekoppelde paden mogelijk (en naar mappen waarvan de kinderen mounts zijn, wat precies de `/host-home` vorm hierboven is), terwijl nog steeds niet-gemounte paden worden geweigerd.

### Ontsnappingsluik: configureer de eigen CLIs van de container (spaarzaam gebruiken)

Wanneer de CLIs echt in de container leven (het `cli` profiel), is het schrijven opzettelijk. Geef `--allow-container-write` door aan een willekeurige `setup-*`-opdracht, of stel `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` voor de server. Het schrijven gaat verder met een waarschuwing dat het de container niet zal overleven.

> **Beveiligingswaarschuwing — `cli` profiel + `docker.sock` mount.** Het `cli` profiel koppelt `/var/run/docker.sock` aan, zodat de auto-updater in de container de stapel opnieuw kan maken van de host-daemon (`src/lib/system/autoUpdate.ts` zoekt naar die socket en slaat het Docker pad over als het afwezig is). Dat stopcontact is** een host-root-vertrouwensgrens** : alles dat het kan bereiken, drijft de host Docker-daemon aan als root — het kan elke container op de host maken, inspecteren, stoppen en verwijderen. Implicaties:
>
> 1. **Stel de poort van `cli` profiel nooit bloot aan het netwerk.** Publiceer het op `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — een LAN-bereikbaar `cli` profiel verandert elke RCE op dashboardniveau in een volledig hostcompromis. 2.** Bind geen extra hostmappen aan het `cli` profiel.** De Docker socket plus eventuele verdere mounts geven de container volledige read/write voor uw bestandssysteem en hostconfiguratie. Als je een tool nodig hebt om een project te zien, voer het dan lokaal uit met de binaire CLI — en koppel het niet in de `cli` container.
>
> Als u geen automatische update in de container nodig heeft, laat u het `cli` profiel uitgeschakeld (`COMPOSE_PROFILES=core,redis` of korter). De overige profielen monteren de Docker socket niet.
>
> Zie `docs/security/MITM-TPROXY-DECRYPT.md` (git; niet gecompileerd in `/docs`) voor het gerelateerde bedreigingsmodel rond MITM, en `docs/security/SUPPLY_CHAIN.md` voor de `codex`/`claude-code`/`droid`/`openclaw` binaire herkomstketen.

## Redis-sidecar

OmniRoute gebruikt Redis als basis voor de gedistribueerde snelheidsbegrenzer en gedeelde cache. De `redis`-service is **altijd gedefinieerd** in `docker-compose.yml` (deze heeft geen profielbeperking) en wordt samen met elk ander profiel gestart.

| Detail                       | Waarde                                    |
| ---------------------------- | ----------------------------------------- |
| Image                        | `redis:7-alpine`                          |
| Containernaam                | `omniroute-redis`                         |
| Interne poort                | `6379`                                    |
| Hostpoort (overschrijving)   | `REDIS_PORT` (standaard `6379`)           |
| Hostbinding (overschrijving) | `REDIS_BIND_HOST` (standaard `127.0.0.1`) |
| Volume                       | `omniroute-redis-data` → `/data`          |
| Statuscontrole               | `redis-cli ping` (interval van 10 s)      |

Gerelateerde omgevingsvariabelen:

- `REDIS_URL` — verbindingsreeks die in de app wordt geïnjecteerd (standaard `redis://redis:6379`).
- `REDIS_PORT` — poorttoewijzing aan de hostzijde voor de Redis-container.
- `REDIS_BIND_HOST` — hostinterface waarop de poort wordt gepubliceerd. Standaard `127.0.0.1`.

> **Waarom standaard loopback:** de sidecar wordt zonder `requirepass` uitgevoerd en de
> app-containers bereiken deze via het Compose-netwerk (`redis:6379`) — de gepubliceerde poort is
> uitsluitend bedoeld voor hulpprogramma's aan de hostzijde (`redis-cli`, een lokale `npm run dev`). Publicatie op
> `0.0.0.0` zou een niet-geverifieerde Redis beschikbaar maken voor elke host in je LAN. Als je
> `REDIS_BIND_HOST=0.0.0.0` instelt, voeg dan ook `--requirepass` toe aan de `command:` van de service.

**Redis uitschakelen** wordt niet aanbevolen (de snelheidsbegrenzer schakelt dan terug naar een minder robuuste fallback in het geheugen). Als het toch nodig is, verwijder dan het `redis:`-serviceblok in `docker-compose.yml` of zet het in commentaar, of schaal het naar nul:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Zijspan

Het `memory` profiel voert Qdrant uit als een optionele vectoropslag. Zie [Geheugensysteem](../frameworks/MEMORY.md) voor wanneer u het moet gebruiken.

Een nieuwe installatie vergt geen extra stap: `docker compose --profile memory up -d` creëert een leeg volume.

### Een bestaand Qdrant-volume upgraden

Qdrant biedt geen ondersteuning voor het overslaan van secundaire versies op één knooppunt: bij elke start wordt de opslag van de vorige minor gemigreerd. Het starten van de huidige image op een ouder volume kan stoppen bij het opstarten met `Failed to read segment state`. Stap het `omniroute-qdrant-data` volume door de nieuwste patch van elke minor voordat u het nieuwe compose-bestand start.

1. Stop de zijspan en sla een kopie van het volume op in de huidige map:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Start elke versie één keer, in volgorde. De lus stopt bij de eerste versie die niet start of niet gereed wordt:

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

3. Start het zijspan opnieuw: `docker compose --profile memory up -d`.

Sla de versies over waarop uw volume al draait. OmniRoute v3.8.55 en eerder geleverd Qdrant v1.12.4, en v3.8.56 geleverd v1.17.1; de lus begint bij v1.17.1 omdat deze opslag opent die is geschreven door v1.12.4.

Als een stap mislukt, verwijder dan de `qdrant-upgrade` container en herstel `qdrant-storage.tgz` in het volume voordat u het opnieuw probeert. OmniRoute blijft ondertussen werken: het ophalen valt terug naar de lokale winkel wanneer Qdrant onbereikbaar is.

## Productie Componeren

Gebruik `docker-compose.prod.yml` voor een geïsoleerde productiemomentopname die naast dev wordt uitgevoerd.

| Detail                   | Waarde                                                                          |
| ------------------------ | ------------------------------------------------------------------------------- |
| Bestand                  | `docker-compose.prod.yml`                                                       |
| Standaard dashboardpoort | `PROD_DASHBOARD_PORT=20130` (toegewezen aan interne `${DASHBOARD_PORT:-20128}`) |
| Standaard API poort      | `PROD_API_PORT=20131`                                                           |
| Afbeelding               | `omniroute:prod` (opgebouwd uit `runner-cli` doel)                              |
| Redis container          | `omniroute-redis-prod` (`redis:8.8.6`, speciaal `redis-prod-data` volume)       |
| Gegevensvolume           | `omniroute-prod-data` (genoemd, bleef bestaan bij herbouwingen)                 |
| Gezondheidscontroles     | `node healthcheck.mjs` + `redis-cli ping`, met `depends_on` op Redis gezondheid |

Hoe te gebruiken:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

De prod-stack loopt parallel met de dev compose (verschillende containernamen, ports en volumes), zodat u lokaal kunt blijven itereren terwijl de productie op gang blijft.

## Dockerfile-fasen

De repository verzendt een Dockerfile met meerdere fasen (`Dockerfile`). Er worden vier stadia belicht; kies de juiste `target` voor uw gebruiksscenario.

| Fase          | Basisafbeelding       | Doel                                                                                                                                                                                                                                                                                      |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Installeert deps (`npm ci --legacy-peer-deps`) en voert `npm run build` uit (Turbopack standaard — zie Build-time bronnen hieronder)                                                                                                                                                      |
| `runner-base` | `node:26-trixie-slim` | Productieruntime met de Next.js standalone uitvoer.** Geen aanbieder CLIs gebundeld.**                                                                                                                                                                                                    |
| `runner-cli`  | `runner-base`         | Voegt `git`, `docker.io`, `docker-compose` en globale CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Kies dit voor agentworkflows.**                                                                                                                          |
| `runner-web`  | `runner-base`         | Voegt Playwright + een Chromium-browser (`--with-deps`) toe voor websessieproviders: `gemini-web`, `claude-web`, `claude-turnstile`.** Kies dit wanneer u deze providers gebruikt** — de gewone afbeelding mislukt op verzoek zonder deze (zie de `-web` opmerking onder Releasekanalen). |

Bouw handmatig een specifiek doel:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Geharde (DHI) variant

`Dockerfile.hardened` is een opt-in-image voor implementaties met alleen proxy's. Het kopieert de OmniRoute-applicatie van een `runner-base` image naar een in de digest vastgezette Docker Hardened Images (DHI) Node-runtime en draait als UID/GID `1000:1000`. De variant heeft nog geen gepubliceerde tag. Bouw het lokaal na het inloggen op `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

De runtime wordt geleverd zonder shell, npm, libsecret of gebundelde provider CLIs. Functies die deze CLIs starten, ingebedde services installeren via npm, de Linux sleutelhanger lezen via libsecret of opdrachten uitvoeren via `sh` zijn niet beschikbaar. Herbouw en implementeer opnieuw vanaf de host om de image bij te werken. Het dashboard kan het niet op zijn plaats bijwerken. De afbeelding slaat `check-permissions.sh` over, zodat er geen waarschuwing wordt gegeven over een onschrijfbaar gegevensvolume en er geen wijzigingen in het runtime-basispad worden toegepast.

### Bouwtijdbronnen

Drie build-args bepalen wat de `builder` fase kost. Ze zijn alleen voor buildtime. — `OMNIROUTE_MEMORY_MB` (hieronder) is een aparte runtime-knop.

| Bouw arg                    | Standaard | Effect                                                                                                         |
| --------------------------- | --------- | -------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`       | `0` bouwt met webpack: lager piekgeheugen, langzamer. `1` kiest voor Turbopack.                                |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`    | V8 hoopplafond (`--max-old-space-size`) voor de voortgebrachte `next build`.                                   |
| `OMNIROUTE_BUILD_WORKERS`   | `2`       | Feeds `CIRCLE_NODE_TOTAL`; Vervolgens wordt `workers = N - 1` afgeleid voor het verzamelen van paginagegevens. |

`OMNIROUTE_BUILD_WORKERS` is degene die moet raisen bij een grote bouwer en degene die vermoedt wanneer een beperkte build sterft** na** `✓ Compiled successfully`. Elke paginagegevenswerker is zijn eigen proces, en dat geldt ook voor de bovenliggende `next build` zelf; een live VPS reproductie (probleem #7518) mat de piek RSS van elk proces op ~ 4,5 GB onafhankelijk van de `NODE_OPTIONS` heap-vlag (Turbopack compileert in native/Rust-geheugen buiten de V8-heap). De standaardwaarde van `2` (→ 1 worker, 2 processen in totaal) is geschikt voor de 16 GB /4 vCPU door GitHub gehoste runners die de publicatiepijplijn gebruikt. Bij `8` (→ 7 werkers) had die runner onvoldoende geheugen en buildkit faalde in de stap met `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 werknemers) paste nog steeds niet toen de RSS per proces direct werd gemeten in plaats van afgeleid. `tests/unit/docker-build-memory-budget.test.ts` voert de berekeningen uit op basis van het gemeten cijfer en faalt als een van de knoppen de hardloper ontgroeit.

Turbopack compileert in het oorspronkelijke Rust-geheugen dat leeft** buiten** de V8-heap, dus `OMNIROUTE_BUILD_MEMORY_MB` begrenst deze niet. Op een host met een geheugenplafond wordt de build vervolgens SIGKILLed door de OOM killer zonder helemaal geen fouttekst. — stopt gewoon halverwege `Creating an optimized production build`, wat leest als een vastlopen in plaats van als een tekort aan geheugen. Dat is de reden waarom de `Dockerfile` standaard is ingesteld op webpack (`OMNIROUTE_USE_TURBOPACK=0`), in tegenstelling tot `npm run dev` / `npm run build`, waarbij Turbopack de standaardcode is: een kale `docker build .` zonder build-args (wat Railway en andere één-klik-hosts uitvoeren) mag niet stil sterven op een bouwer met een geheugenlimiet. De gepubliceerde afbeeldingen passeren `OMNIROUTE_USE_TURBOPACK=0` al expliciet in `docker-publish.yml`. Kies voor een bouwer met veel RAM voor Turbopack voor een snellere build:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` is ingeschakeld, dus `next build` voert een ouder uit** En** een werkproces en elk eert `OMNIROUTE_BUILD_MEMORY_MB` afzonderlijk. Maak het containerplafond groter dan ongeveer twee keer die waarde, niet één keer.

Gemeten aan deze boom (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundelaar | Plafond van container | Resultaat                       |
| --------- | --------------------- | ------------------------------- |
| Turbopack | 8 GiB / 16 GiB        | OOM-gedood bij beide, in stilte |
| webpakket | 8 GiB                 | bouwwerker SIGKILLed            |
| webpakket | 12 GiB                | geslaagd, piekte op 11,1 GiB    |

### Runtime-standaardinstellingen

Standaardwaarden geëxporteerd door `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Geheugengedrag in Docker:

- Het beeld stelt `OMNIROUTE_MEMORY_MB=1024` in en leidt daaruit `NODE_OPTIONS=--max-old-space-size=1024` af.
- Het eigenlijke serverproces wordt gestart door het zelfstandige opstartprogramma, dat `OMNIROUTE_MEMORY_MB` leest en `--max-old-space-size=<OMNIROUTE_MEMORY_MB>` toevoegt.
- Knooppunt gebruikt de laatste herhaalde `--max-old-space-size` waarde, dus het instellen `OMNIROUTE_MEMORY_MB` bepaalt de effectieve Docker heaplimiet.
- Omdat de afbeelding dit altijd instelt, is de eigen RAM-gekalibreerde fallback van de launcher nooit van toepassing onder Docker. Verhoog dit expliciet voor de werklast (tabel hieronder). `2048` is nog steeds te klein voor codeeragent `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Runtime RAM voor codeeragenten

De standaardwaarde van 1 GiB Docker is een dashboard/light-chat vloer, geen productiegrootte. Lange `POST /v1/responses` teksten (honderden berichten, tientallen tools) behouden tijdens de compressie meerdere grafieken in het geheugen. Twee overlappende ~ 3 MiB / ~ 750k-tokenverzoeken hebben V8 afgebroken op een** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) en raakte ook een 16 GiB cgroup OOM. Zie [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Maat** cgroep `--memory` boven de hoop** — native buffers, SQLite en compressietussenproducten bevinden zich buiten V8.

| Werklast                                 | `OMNIROUTE_MEMORY_MB`         | Container / cgroep      | Opmerkingen                                                                                                                  |
| ---------------------------------------- | ----------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Dashboard, één licht praatje             | `1024` (standaard afbeelding) | ≥2 GiB                  |                                                                                                                              |
| Eén codeermiddel (Claude/Codex/Grok)     | `8192`                        | ≥10 GiB                 | Typische `/v1/responses` met één sessie                                                                                      |
| Twee gelijktijdige lange `/v1/responses` | `10240`–`12288`               | ≥12–16 GiB              | Gemeten V8-afbreking op ~ 12 GiB-heap                                                                                        |
| Drie + gelijktijdige lange contexten     | niet op één proces            | serialiseren / meer RAM | De standaardtoelating voor zwaargewichten is 1 tijdens de vlucht; het verhogen ervan zonder RAM herintroduceert het afbreken |

`omniroute serve` op blank metaal kalibreert ~ 35% van RAM (geklemd `[512, 4096]`) wanneer `OMNIROUTE_MEMORY_MB` is** uitgeschakeld** . Docker stelt altijd `1024` in, zodat de kalibratie nooit in de officiële afbeelding wordt uitgevoerd.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kritieke omgevingsvariabelen

Naast de standaardwaarden die zijn gedocumenteerd in [ENVIRONMENT.md](../reference/ENVIRONMENT.md), zijn de volgende variabelen het belangrijkst bij uitvoering onder Docker:

| Variabele                     | Doel                                                                                                                                                                                                                                                                           | Standaardwaarde                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Gedeeld geheim voor de WebSocket-bridge. **Vereist in productie** — stel dit in op een sterke willekeurige tekenreeks.                                                                                                                                                         | niet ingesteld (moet worden opgegeven) |
| `REDIS_URL`                   | Verbindingsreeks voor de backend van de rate limiter/cache                                                                                                                                                                                                                     | `redis://redis:6379`                   |
| `REDIS_PORT`                  | Hostpoort voor de meegeleverde Redis-container                                                                                                                                                                                                                                 | `6379`                                 |
| `REDIS_BIND_HOST`             | Hostinterface waarop de meegeleverde Redis-poort wordt gepubliceerd (loopback, tenzij u AUTH toevoegt)                                                                                                                                                                         | `127.0.0.1`                            |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Hostpad dat in het `cli`-profiel wordt gekoppeld aan `/workspace/omniroute` voor zelfupdateworkflows                                                                                                                                                                           | `.` (huidige map)                      |
| `OMNIROUTE_MEMORY_MB`         | Maximale Node-heapgrootte tijdens runtime voor de zelfstandige Docker-server; overschrijft de bovenstaande standaardwaarde van de image. Programmeeragents: `8192`+ (zie [runtime-RAM](#runtime-ram-for-coding-agents)).                                                       | `1024`                                 |
| `DASHBOARD_PORT` / `API_PORT` | Overschrijft de blootgestelde poorten voor het dashboard (20128) en de API (20129)                                                                                                                                                                                             | `20128` / `20129`                      |
| `APP_BIND_HOST`               | Hostinterface waarop docker-compose de dashboard-/API-/live-WS-poorten publiceert. Met `REQUIRE_API_KEY=false` (de standaardinstelling) stelt `0.0.0.0` de anonieme `/v1`-proxy bloot aan het LAN — verruim dit alleen met `REQUIRE_API_KEY=true` of een reverse proxy ervoor. | `127.0.0.1`                            |
| `CLIPROXY_BIND_HOST`          | Hostinterface waarop docker-compose de `cliproxyapi`-sidecar publiceert — het datavolume ervan bevat de inloggegevens van providers.                                                                                                                                           | `127.0.0.1`                            |
| `OMNIROUTE_PLUGINS_DIR`       | Map die door de runtime-plug-inscanner wordt gelezen en waarin deze installeert. Stel deze in wanneer plug-ins via bind mounts worden gekoppeld: de standaardwaarde volgt `HOME`, die niet noodzakelijk door een image wordt geëxporteerd.                                     | `~/.omniroute/plugins`                 |
| `OMNIROUTE_BASE_PATH`         | URL-subpad wanneer de app achter een reverse proxy wordt gepubliceerd (bijv. `/omniroute`)                                                                                                                                                                                     | _(leeg = hoofdpad)_                    |
| `NEXT_PUBLIC_BASE_URL`        | Openbare browser-origin inclusief het subpad (bijv. `https://host/omniroute`)                                                                                                                                                                                                  | niet ingesteld                         |
| `PROD_DASHBOARD_PORT`         | Dashboardpoort aan de hostzijde voor `docker-compose.prod.yml`                                                                                                                                                                                                                 | `20130`                                |
| `CLIPROXYAPI_PORT`            | Hostpoort voor de `cliproxyapi`-sidecar                                                                                                                                                                                                                                        | `8317`                                 |

## Omgekeerde proxy op een subpad (Traefik / nginx)

Next.js `basePath` wordt gecompileerd in de zelfstandige bundel. OmniRoute registreert de gebakken waarde in een Sentinel-bestand in de app-root (geschreven tijdens `npm run build`; gelezen door `scripts/docker/ensure-docker-base-path.mjs`) en vergelijkt deze met `OMNIROUTE_BASE_PATH` wanneer de container start. Wanneer ze verschillen en de afbeelding is gebouwd voor de domeinroot, herschrijft het toegangspunt de zelfstandige manifesten, de ingebedde `basePath`/`assetPrefix` -literals (volgende 16 geeft SSR asset URLs van alleen `assetPrefix` — de patcher spiegelt het subpad erin), de gebakken `/_next/static` asset URLs (clientreferentiemanifesten, media-importen, vooraf weergegeven foutpagina's) en de client `process.env` shim voordat `node dev/run-standalone.mjs` wordt uitgevoerd.

### Build samenstellen (aanbevolen)

Stel beide variabelen in `.env` in en bouw vervolgens opnieuw op zodat de afbeelding en de runtime overeenkomen:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` stuurt `OMNIROUTE_BASE_PATH` door als een Docker build-arg en als een runtime-omgevingsvariabele.

### Vooraf gebouwd hoofdimage + runtime-subpad

Gepubliceerde `cheaperinference/omniroute:*` -afbeeldingen zijn gebouwd voor de domeinroot. Je kunt `OMNIROUTE_BASE_PATH` nog steeds tijdens runtime instellen; de container patcht de bundel één keer bij het opstarten. Combineer het met de bijpassende openbare oorsprong:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Configureer de omgekeerde proxy om het bestand door te sturen** vol** extern pad (verwijder het voorvoegsel niet). Traefik moet `PathPrefix(`/omniroute `)` naar de container routeren zonder `StripPrefix`, zodat Next.js `/omniroute/...` ontvangt en activa van `/omniroute/_next/...` bedient.

De Docker gezondheidscontrole onderzoekt het lichtgewicht `/healthz` levenscycluseindpunt, voorafgegaan door de actieve `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` blijft beschikbaar voor human/dashboard -diagnostiek; om de container HEALTHCHECK er weer naar te verwijzen (bijvoorbeeld voor diepgaande gezondheidshandhaving), stelt u `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health` in. Dat pad is een** diep** check (DB + monitoring samenvatting) — geschikt voor de zeldzame `HEALTHCHECK` van Docker als u zich weer aanmeldt, maar** niet** voor Kubernetes `livenessProbe` intervallen.

Voor orkestrators (Kubernetes, Nomad, etc.):

| Doorvragen         | De voorkeur geven aan                                                 | Voorkomen                                                 |
| ------------------ | --------------------------------------------------------------------- | --------------------------------------------------------- |
| Levendigheid       | HTTP `GET /livez` of TCP op de hoofdpoort (`PORT`, standaard `20128`) | `/api/monitoring/health` als levendigheid                 |
| Bereidheid         | HTTP `GET /healthz`                                                   | Strakke time-outs die event-loop busy als dood beschouwen |
| Diep / zwarte doos | `/api/monitoring/health`                                              | —                                                         |

`/healthz` rapporteert proceslevenscyclus (`ok` / `starting` / `stopping`). `/livez` is alleen proces-levend (200 wanneer de handler kan draaien; hij wacht niet op gereedheid). Beide draaien nog steeds op dezelfde Node-gebeurtenislus als aanvraagafhandeling, dus CPU-gebonden catalogus- of compressiewerk kan ze vertragen — busy ≠ dead. Geef de voorkeur aan TCP levendheid als HTTP een time-out ondervindt. Volledige begeleiding bij sondes: [Monitoringhandleiding — Kubernetes-sondeaanbevelingen](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Componeren met Caddy (HTTPS Auto-TLS)

OmniRoute kan veilig worden blootgesteld met behulp van Caddy's automatische SSL provisioning. Zorg ervoor dat DNS A-record van uw domein verwijst naar IP van uw server.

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

Caddy stelt de standaard forwarding headers in voor de upstream container. OmniRoute gebruikt `NEXT_PUBLIC_BASE_URL` als de canonieke publieke bron voor OAuth callbacks en gegenereerde publieke links; Geauthenticeerde dashboardschrijfbewerkingen maken gebruik van verzoeken van dezelfde oorsprong plus sessiegebonden CSRF bescherming. Schakel `OMNIROUTE_TRUST_PROXY` alleen in voor geavanceerde implementaties waarbij u opzettelijk wilt dat OmniRoute de openbare oorsprong afleidt van vertrouwde doorgestuurde headers in plaats van expliciete configuratie.

## Cloudflare Quick Tunnel

Dashboardondersteuning voor Docker-implementaties omvat een met één klik te activeren **Cloudflare Quick Tunnel** op `Dashboard → Endpoints`. Bij de eerste activering wordt `cloudflared` alleen gedownload wanneer dat nodig is, wordt een tijdelijke tunnel naar je huidige `/v1`-endpoint gestart en wordt de gegenereerde `https://*.trycloudflare.com/v1`-URL direct onder je normale openbare URL weergegeven.

Tunnelpanelen voor endpoints (Cloudflare, Tailscale, ngrok) kunnen via `Settings → Appearance` worden weergegeven of verborgen zonder de status van actieve tunnels te wijzigen.

### Opmerkingen over tunnels

- Quick Tunnel-URL's zijn tijdelijk en veranderen na elke herstart.
- Quick Tunnels worden niet automatisch hersteld na een herstart van OmniRoute of de container. Schakel ze indien nodig opnieuw in via het dashboard.
- Beheerde installatie ondersteunt momenteel Linux, macOS en Windows op `x64` / `arm64`.
- Beheerde Quick Tunnels gebruiken standaard HTTP/2-transport om luidruchtige waarschuwingen over QUIC UDP-buffers in beperkte containeromgevingen te voorkomen. Stel `CLOUDFLARED_PROTOCOL=quic` of `auto` in als je een ander transport wilt.
- Docker-images bevatten systeem-CA-rootcertificaten en geven deze door aan de beheerde `cloudflared`, waardoor TLS-vertrouwensfouten worden voorkomen wanneer de tunnel binnen de container wordt geïnitialiseerd.
- Stel `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` in als je wilt dat OmniRoute een bestaand binair bestand gebruikt in plaats van er een te downloaden.

## Afbeeldingstags

| Afbeelding                   | Label    | Maat                   | Beschrijving                                               |
| ---------------------------- | -------- | ---------------------- | ---------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB gecomprimeerd | Hoogste** gepubliceerd** stabiele SemVer (niet git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB gecomprimeerd | Pin deze klasse tags voor GitOps                           |

Dezelfde afbeeldingen worden gepubliceerd in drie repository's, met dezelfde samenvattingen per architectuur: `cheaperinference/omniroute` (Docker Hub, de Cheaper Inference-organisatie, vanaf 3.8.53), `ghcr.io/cheaper-inference/omniroute` en de oudere `diegosouzapw/omniroute`, die zijn pull-geschiedenis behoudt en nog steeds elke release ontvangt. Bestaande `diegosouzapw/omniroute` -implementaties blijven updaten; het wijzigen van de afbeeldingsnaam is optioneel. Het `:next` / `:next-web` pre-releasekanaal hieronder is alleen gepubliceerd op `diegosouzapw/omniroute` en GHCR.

Multi-platform manifest: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker selecteert automatisch de bijpassende architectuur; geef `--platform linux/amd64` door als je AMD64 -emulatie op ARM hosts moet forceren.

<a id="release-channels"></a>

### Kanalen vrijgeven

OmniRoute publiceert afzonderlijke Docker kanalen voor stabiele releases, actieve release-branch-tests en ontwikkelingsbuilds.

| Kanaal                          | Bron                                     | Veranderlijkheid                    | Aanbevolen gebruik                                                                                                                   |
| ------------------------------- | ---------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `:<version>` / `:<version>-web` | Signed/versioned vrijgave                | Onveranderlijk                      | Productie-implementaties die een exacte release vastleggen                                                                           |
| `:latest` / `:latest-web`       | Hoogste** gepubliceerd** stabiele SemVer | Veranderlijke stabiele wijzer       | Volgt stabiele releases** na** een SemVer -publicatietaak die — doet** niet** volg `main` of niet-uitgebrachte `release/v*` -commits |
| `:next` / `:next-web`           | Huidige standaard `release/v*` tak       | Veranderlijke pre-release-aanwijzer | Het testen van fixes die op de actieve release-branch zijn beland, maar nog niet in een stabiele release zijn                        |
| `:main` / `:main-web`           | `main` filiaal                           | Veranderlijke ontwikkelingswijzer   | Alleen ontwikkelings- en integratietesten                                                                                            |

#### Websessieaanbieders: de `-web` afbeeldingen

Elk kanaal hierboven fungeert ook als een `-web` tag (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), opgebouwd uit de `runner-web` fase — dezelfde afbeelding plus Playwright en een Chromium-browser. Het gewone beeld wordt verzonden** zonder** Chroom; `gemini-web`, `claude-web` en `claude-turnstile` hebben het nodig.

De mislukking wordt uitgesteld, niet de opstarttijd: deze providers vermelden hun modellen en geven aan dat ze verbonden zijn in het dashboard, en alleen het eerste verzoek mislukt

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Als je die providers gebruikt, trek dan de `-web` tag van de zender waar je al op zit, — verandert er verder niets. Bij een npm/CLI installatie (geen Docker image) is het equivalente ontbrekende stuk het binaire browserbestand: voer `npx playwright install chromium` uit op de host.

#### Het pre-releasekanaal gebruiken

Het `next` kanaal wordt bij elke push naar de huidige standaard `release/v*` vertakking opnieuw opgebouwd en wordt gepubliceerd voor zowel AMD64 als ARM64. Oudere onderhoudstakken kunnen het niet overschrijven. Het kanaal biedt een ophaalbare afbeelding voor fixes die zijn samengevoegd in de actieve release-vertakking voordat de volgende stabiele tag wordt geknipt.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Voor Docker Compose overschrijft u de afbeeldingstag die door het geselecteerde profiel wordt gebruikt, haalt u vervolgens de service op en maakt u deze opnieuw:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Veiligheid en terugdraaien

`next` is een zwevend pre-releasekanaal. Het kan veranderen bij elke push naar de actieve release-tak en dat is ook zo** niet ondersteund voor productiegebruik** . Zet de afbeeldingssamenvatting vast terwijl u een specifieke build evalueert:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Maak vóór het testen een back-up van het OmniRoute gegevensvolume of de aan de bind gekoppelde gegevensmap. Om terug te draaien, herstelt u de eerder gebruikte stabiele versie of verteert u de container en maakt u deze opnieuw:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Een release-branch-build kan `latest` nooit verplaatsen; alleen een in aanmerking komende stabiele semantische versie mag de stabiele aanwijzer promoten. De `next` images behouden de release-image-inspectie en blokkeren de KRITIEKE kwetsbaarheidspoort.

**`latest` is geen valutagarantie voor git.** Samengevoegde fixes op `main` of op de actieve `release/v*` branch zijn dat wel** niet** in `:latest` totdat een stabiele SemVer afbeelding is gepubliceerd en de publicatietaak `:latest` promoot (dezelfde samenvatting als die SemVer). Als `latest` bevroren lijkt terwijl GitHub de oplossing al toont, trek dan aan `:next` om de release branch te testen of wacht op de SemVer tag.

| Jij wilt                                                                   | Gebruik                                   |
| -------------------------------------------------------------------------- | ----------------------------------------- |
| GitOps / productie die niet mag afdrijven                                  | Pin `:X.Y.Z` (of de afbeeldingsoverzicht) |
| Volg gepubliceerde stallen en accepteer een nieuwe versie bij elke release | `:latest`                                 |
| Test niet-vrijgegeven `release/v*` -commits                                | `:next` (niet productie)                  |
| Test `main`                                                                | `:main` (niet productie)                  |

## Dashboardupdates in Docker

Een container op basis van een gepubliceerde image kan zichzelf niet vervangen. Wanneer OmniRoute detecteert dat het in een container wordt uitgevoerd (geen `.git`-checkout en geen npm-installatie), toont de updatebanner op het startdashboard de hostopdracht die moet worden uitgevoerd in plaats van de npm/git-instructies, met een kopieerknop:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

De servicenaam is afkomstig uit `AUTO_UPDATE_SERVICE` (standaard `omniroute`, de service in
`docker-compose.selfhost.yml`). `pull` verplaatst alleen een zwevende tag (`latest`, `next`); bij een vastgezette
`:X.Y.Z`-tag moet u eerst de tag aanpassen.

### Updates met één klik via een triggerbestand op de host

Om **Nu bijwerken** te laten werken zonder `/var/run/docker.sock` te mounten (wat de container
roottoegang tot de host geeft — zie de waarschuwing bij het `cli`-profiel hierboven), stelt u `DOCKER_UPDATE_TRIGGER_FILE` in voor de
OmniRoute-service en voert u een watcher uit op de host:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Het pad moet zich binnen `DATA_DIR` bevinden (relatieve waarden worden ten opzichte daarvan omgezet); alle andere paden worden
geweigerd. **Nu bijwerken** schrijft vervolgens `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` naar dat
bestand, antwoordt met `202` en het dashboard vraagt `/api/system/version` herhaaldelijk op totdat de nieuwe versie actief is,
waarna het opnieuw wordt geladen. OmniRoute voert in deze modus nooit een shell- of Docker-opdracht uit. Net als bij elke
updateactie wordt het verzoek alleen geaccepteerd van loopback-/LAN-clients.

Een via bind-mount gekoppelde gegevensmap biedt de host een stabiel pad om te bewaken. Voorbeeldunits voor `systemd`
(pas `/srv/omniroute` aan naar de map met uw compose-bestand en `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Watch for OmniRoute dashboard update requests

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Pull and recreate the OmniRoute container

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

De service verwijdert het verzoek vóór het ophalen, zodat een mislukte uitvoering niet in een lus terechtkomt. Zonder
`DOCKER_UPDATE_TRIGGER_FILE` behoudt het dashboard de handmatige opdrachtprocedure.

## Beschikbaarheid: standaard SQLite is een enkele replica

Voorraad Docker / Kubernetes OmniRoute is** één knooppuntproces + één SQLite-schrijver** . Hoge beschikbaarheid wel** niet ondersteund** op die topologie.

| Beperking                              | Gevolg                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enkele replica                         | Doen** niet** schaal voorraadimplementaties door replica's naar één SQLite bestand te verwijzen. SQLite serialiseert schrijfbewerkingen, maar de proces-lokale limieten en caches van OmniRoute zijn niet gecoördineerd, en het herstellen van een database kan ertoe leiden dat een ander proces naar het oude bestand schrijft. Op netwerkvolumes zoals NFS of CIFS kan het bestand nog steeds beschadigd zijn. |
| Opnieuw maken/herstarten               | **Volledige storing** van SSE tijdens de vlucht, dashboardsessies en status in het geheugen. Elke verbonden client valt weg. Nieuwe aanvragen tijdens het lege eindpuntvenster krijgen een omgekeerde proxy**`502 Bad Gateway: Unknown error`** , niet OmniRoute JSON —-clients kunnen dit niet onderscheiden van een providerfout (#11015).                                                                      |
| Dezelfde gebeurtenislus als `/healthz` | Een drukke catalogus of compressietik kan sondes vertragen. In Kubernetes kan een korte liveness-time-out ervoor zorgen dat de kubelet het bestand opnieuw opstart** alleen** replica.                                                                                                                                                                                                                            |

**Sondematrix** (zie ook [Kubernetes-sondeaanbevelingen](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Doorvragen    | Doel                                                         | Niet gebruiken                                            |
| ------------- | ------------------------------------------------------------ | --------------------------------------------------------- |
| Levendigheid  | TCP op `PORT` (standaard `20128`), of zachte HTTP `/healthz` | `/api/monitoring/health`                                  |
| Bereidheid    | HTTP `GET /healthz`                                          | Strakke time-outs die event-loop busy als dood beschouwen |
| Diep / mensen | `/api/monitoring/health`                                     | Geautomatiseerde kubelet-levendigheid                     |

**Upgrades:** verwacht dat elke sessie afneemt. Laat klanten leeglopen als je kunt; er is geen rollende update voor standaard SQLite. Docker restart-beleid herstart een container die wordt afgesloten. Een `HEALTHCHECK`-rapportage `unhealthy` herstart niet vanzelf een actieve container.

Kant-en-klare manifesten en een Helm-diagram live in `deploy/kubernetes/` en `deploy/helm/omniroute/` — zie de [Kubernetes-implementatiehandleiding](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetes-fragment voor a** enkele replica** (Opnieuw maken is vereist; verhoog `replicas` niet tegen één SQLite bestand):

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

`preStop` sleep kan Kube service-eindpunten laten vallen vóór SIGTERM so** nieuw** het verkeer stopt met het stervensproces. `/v1/responses` SSE tijdens de vlucht wordt leeggemaakt tot `SHUTDOWN_TIMEOUT_MS` (standaard 30s) via zwaargewicht toegangsleaseovereenkomsten (#11015). Nieuwe verzoeken die nog steeds het proces bereiken, krijgen `503` + `Retry-After: 5`. Het gat voor het opnieuw maken van een leeg eindpunt totdat de vervanging gereed is, blijft een — storing die de SQLite-topologie is, en geen foutieve configuratie van de probe.

Externe Postgres / multi-writer HA is** niet** een gedocumenteerd voorraadpad. Als je HA nodig hebt, bewaar dan een enkele replica of voer een topologie uit die het project afzonderlijk heeft getest en gedocumenteerd. Het Postgres/MySQL werk leeft in [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Totdat dit wordt verzonden, is dit de enige ondersteunde manier om te vermenigvuldigen** groot** `/v1/responses` capaciteit is N onafhankelijke processen (volgende sectie), niet `replicas > 1` op één volume.

## Uitschalen: N onafhankelijke processen

### Codex tokenrotatie-eigendom

Kopieën van één Codex -account mogen niet onafhankelijk het vernieuwingstoken voor eenmalig gebruik gebruiken. Voor instanties die alleen gesynchroniseerde referenties gebruiken, stelt `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`) in. Laat het uitgeschakeld voor de eigenaar van één rotatie. Elk proces heeft nog steeds zijn eigen `DATA_DIR` nodig; deze optie deelt SQLite niet en biedt ook geen tokensynchronisatie of een gedistribueerd slot.

De passieve instantie leest de verbinding opnieuw wanneer vernieuwing nodig is en gebruikt alleen een ander, niet-verlopen toegangstoken. Anders wordt vernieuwing uitgeschakeld zonder dat de verbinding verloopt of wordt gedeactiveerd, of zonder dat er een vernieuwingsonderbrekingsfout wordt geteld. Echte upstream-authenticatiefouten maken nog steeds gebruik van normale foutaccounting, exponentiële cooldown en de normale clientfout; accountdeactivering blijft permanent. Synchroniseer de geroteerde tokens van de eigenaar voordat de toegangstokens verlopen (de standaard proactieve vernieuwingstermijn is vijf minuten), of importeer het Codex authenticatiebestand opnieuw. Bij passieve import worden de geleverde tokens opgeslagen zonder deze te valideren op het tokeneindpunt. Handmatig dashboard/API vernieuwen retourneert `409 refresh_disabled`; nieuwe OAuth logins zijn ongewijzigd. Zie [omgevingsreferentie](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Eén knooppuntproces is** één V8-hoop** . Twee overlappende ~ 3 MiB / ~ 750k-token coderingsagent `POST /v1/responses` (RTK + Caveman) breken die heap af op ~ 12 Gi (`FATAL ERROR: Reached heap limit`) en kunnen OOM een 16 Gi cgroup. Zie [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Die meting is a** geheugenbudget** waarschuwing, geen product hard-max van twee gelijktijdige lange `/v1/responses`. Toegang tot zware chats wordt afgesloten door een automatisch afgeleid ingest-bytebudget (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) met een grootte vanaf datzelfde V8/cgroup plafond. — overschrijft dit naar boven (of door het instellen van de oude `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` -limiet voor het aantal verzoeken) op een proces dat al zo groot is, wordt het afbreken opnieuw geïntroduceerd. Kleine chats, `/healthz`, `/v1/models` en MCP zijn dat wel** niet** in dat kapje.

### Eén proces: meer dan twee lange `/v1/responses`

A** gezond** proces (heap onder `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, standaard `0.75`)** kunnen** meer dan twee gelijktijdige lange `POST /v1/responses` uitvoeren wanneer het procesbrede inflight-bytebudget (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) nog ruimte heeft. Lichamen op of boven `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (standaard 256 KiB) nemen dezelfde zwaargewicht-lease als structuurzware verzoeken en gebruiken dezelfde [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Tientallen gelijktijdige lange SSE clients (operators hebben er vaak 40-50 nodig) zijn a** geheugenbudget** vraag — size heap + primary/headroom slots + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — geen harde “max 2” productlimiet. Een onder druk staande heap verliest nog steeds met opnieuw te proberen `503` zodat #7849 niet terugkeert.

Naar** hoopjes vermenigvuldigen** (onafhankelijke V8 oude ruimtes)** Vandaag** :

| Doen                                                                                                                                                    | Niet doen                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Loop** N containers/pods** , elk met zijn** eigen** `DATA_DIR` /volume                                                                                  | Stel `replicas > 1` in tegen één SQLite bestand                 |
| Grootte zwaar tijdens de vlucht + gezonde hoofdruimte vanaf heap / inflight-byte budget; 1–2 is de conservatieve #7849 standaard, geen hard product max | Geef één proces 8 × RAM en een onbegrensde tellimiet            |
| Optioneel: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` voor** gedeelde quotatellers**                                                          | Behandel Redis als gedeelde SQLite — is dat niet                |
| Dupliceer providergeheimen in elke instantie (of accepteer gepartitioneerde dashboards)                                                                 | Verwacht één dashboard / één oproeplogboek voor alle instanties |
| Front met elke load balancer; sticky via API -sleutel of sessie is voldoende                                                                            | Vereist een leverancierspecifieke, groottebewuste middleware    |

Affiniteit tussen sessie en account kan ook worden gedeeld via Redis: stel `OMNIROUTE_SESSION_AFFINITY_STORE=redis` en `REDIS_URL` in voor elk proces, met dezelfde `REDIS_KEY_PREFIX` en een positieve `sessionAffinityTtlMs` instelling. Pins zetten gehashte gebruiksaccountidentiteiten om naar de in aanmerking komende lokale verbinding van elk proces, dus OAuth accounts met overeenkomende identiteitsmetagegevens hoeven geen overeenkomende verbinding IDs te hebben. Bekende accountidentiteiten hebben voorrang op tegenstrijdige lokale IDs bij pinresolutie en bewaakte uitzetting; records zonder identiteit (of uitzettingsbellers zonder identiteit) behouden de oude ID bewaker. Accounts zonder een stabiele gebruiksidentiteit vereisen nog steeds het matchen van IDs. Redis fouten of oproepen die langer duren dan 100 ms vallen terug op de lokale SQLite. Elke Redis affiniteitsopslag beperkt uitstaande operaties tot 8, omzeilt Redis onmiddellijk wanneer deze vol is, en geeft slots alleen vrij wanneer het onderliggende werk is afgehandeld, niet op de deadline van de beller. Tijdens een Redis -storing is er geen gedeelde waarheid: elke instantie valt terug op zijn eigen lokale affiniteit, sessies kunnen één keer per instantie opnieuw worden vastgezet en instanties kunnen uiteenlopen. De plakkerigheid convergeert opnieuw via Redis wanneer het herstelt. De time-out beperkt zich tot wachten, niet tot een verzonden EVAL, die na een terugval kan landen. Routing writes vergelijken de exacte waarde die wordt waargenomen door de routeringsbeslissing, en niet een nieuwe mutatietijd-lezing; een waargenomen misser of een SQLite fallback-observatie wordt vergeleken als een afwezige Redis sleutel. Verouderde pinnen worden in één CAS vervangen, dus een laat commando kan een nieuwere, andere pin niet vervangen of verwijderen. Redis leest atomisch de waarde en resterende server TTL terug; positieve PTTL (of geen vervaldatum) bepaalt de levendigheid, niet de JSON tijdstempel van de schrijver of de klok van de lezer. Lokale snapshots brengen de resterende TTL in kaart met een lokale deadline; bestaande JSON sleutels blijven leesbaar en hun onbewerkte bytes blijven behouden voor CAS. Redis is de enige bron van waarheid terwijl het antwoord geeft. Bevestigde gedeelde ups, aanrakingen en verwijderingen verwijderen het lokale item, installeren of vernieuwen het nooit. SQLite op het Redis pad bevat alleen de eigen terugvalbeslissingen van deze instantie op basis van Redis fouten, time-outs of toelatingsverzadiging, net als voorheen TTL-begrensd. Een ontbrekende lokale pincode bij een latere storing kost één nieuwe keuze (één prompt-cache-misser), niet een verkeerd of verwijderd account. Afgewezen upserts retourneren de gedeelde winnaar en de resterende TTL atomair: gewone selectie controleert de in kaart gebrachte lokale deadline opnieuw en gebruikt een nog levende in aanmerking komende winnaar, waarbij gebruik en loggen voor dat account wordt aangeraakt zonder nog een gedeelde schrijfactie. Als deze niet beschikbaar is, behoudt selectie de lokale kandidaat, laat de gedeelde pincode ongewijzigd en verzendt één foutopsporingsbericht. Afgewezen CAS schrijft geen SQLite; Redis fouten, time-outs of toegangsverzadiging passen in plaats daarvan de bestaande lokale bewerking toe. Als het antwoord van een verzonden mutatie na een time-out arriveert (geaccepteerd, afgewezen of fout), verwijdert een synchrone, exacte geserialiseerde waarde vergelijken en verwijderen alleen de byte-identieke time-out-fallback-rij. Er is geen wachttijd tussen die vergelijking en verwijdering; een nieuwere schrijffout blijft behouden. Bewaakte uitzetting verwijdert de eigen lokale pincode van het mislukte account, zelfs als Redis uitgeschakeld is, en ruimt deze opnieuw op na bevestigde gedeelde uitzetting. In afwachting van eerdere gedeelde antwoorden kan een verwijderde lokale pincode niet worden hersteld, omdat gedeelde successen nooit SQLite schrijven. Een latere terugval bij een storing kan een account opnieuw pinnen; een later geaccepteerd gedeeld schrijven bestaat alleen in Redis. Redis missers raadplegen de lokale fallback-status niet. Als de driver uitgeschakeld is, behouden de nieuw geselecteerde pinnen de oude SQLite JSON vorm met vier velden; alleen Redis routering voegt de gehashte accountidentiteit toe. Vooraf opgehaalde pins worden opnieuw gecontroleerd op de vervaldatum. Redis niet-leaseselectie leest de winkel opnieuw, maar synchrone leaseplanning kan nog steeds een pin gebruiken die is verwijderd tussen prefetch en planning (een geaccepteerd best-effort-venster). Een lease-commit kan niet van account wisselen na een duurzame claim: bij afgewezen aanvragen behoudt het alleen de geclaimde kandidaat voor dat verzoek en laat de gedeelde winnaar onaangetast, dus de overeenstemming tussen instanties is op dat pad begrensd. De rest van de tabel is nog steeds van toepassing: dit deelt niet de plakkerigheid van combo-sessies, native Codex -turn-pins, account-semaforen, uitsluitingen, bestedingslimieten, configuratie- of oproeplogboeken.

Hardware: gelijktijdige lange `/v1/responses` per exemplaar is a** geheugenbudget** vraag (heap + inflight-byte / #10110). `N` onafhankelijke `DATA_DIR`'s vermenigvuldigen nog steeds heaps: host RAM moet `N × cgroup` bestrijken, niet "één 16 Gi-pod met N = 8." Nooit `replicas > 1` op één SQLite bestand.

Stel een schets samen (twee stapels, twee delen — en niet `deploy.replicas: 2`):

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

De dichtheid tijdens het proces (compressie van het HTTP isolaat) is [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Eén logisch cluster op een gedeelde duurzame staat is [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini regionale fouten binnen Docker

Google AI Studio / Gemini API kan HTTP 400 retourneren met FAILED_PRECONDITION en `User location is not supported for the API use.` Een succesvol verzoek op de host bewijst niet dat de container dezelfde uitgaande route gebruikt. DNS -bestelling, IPv4/IPv6 connectiviteit, VPN routering en geconfigureerde proxy's kunnen verschillen. Controleer [de ondersteunde regio's van Google](https://ai.google.dev/gemini-api/docs/available-regions), evenals de daadwerkelijke verbindingsroute; deze fout alleen identificeert geen slechte API sleutel.

### Geef de voorkeur aan een verbindingsspecifieke proxy

Gebruik OmniRoute's [proxyconfiguratie per verbinding](../ops/PROXY_GUIDE.md#4-level-proxy-system) voor de betreffende Gemini verbinding en herhaal dit vervolgens** Verbinding testen** en een klein verzoek met hetzelfde model. Hierdoor blijft de routeringswijziging beperkt tot die verbinding. Controleer of de proxy bereikbaar is vanuit de container en dat de verbinding deze daadwerkelijk selecteert. Het wijzigen van de route garandeert geen stroomopwaartse regionale geschiktheid.

### Vergelijk host- en containernetwerken

Houd de sleutel, het model en het verzoek identiek bij het vergelijken van geauthenticeerde resultaten; plak nooit inloggegevens, proxywachtwoorden of volledige autorisatieheaders in een probleem. Inspecteer eerst welke adresfamilies de OS resolver aanbiedt, met behulp van dezelfde opdracht op de host en in de container:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Vervang `omniroute` door de service die u uitvoert (bijvoorbeeld `omniroute-web`). Met deze opdrachten worden adresfamilies afgedrukt zonder inloggegevens of IP adressen. Een geretourneerde `6` toont alleen een IPv6 DNS -resultaat: dat is ook zo** niet** een bruikbare IPv6 route of API toegang bewijzen. Waar `curl` is geïnstalleerd, vergelijk `curl -4 -I https://generativelanguage.googleapis.com` met `curl -6 -I https://generativelanguage.googleapis.com` in beide omgevingen. Een HTTP antwoord bewijst de connectiviteit voor die sonde, zelfs als het een niet-geverifieerde fout is; alleen het geverifieerde modelverzoek test de geschiktheid Gemini.

### Alternatief op hostniveau: werkend IPv6 en oplosserbeleid

De verslaggever van [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) herstelde de toegang in hun omgeving door container IPv6 in te schakelen en de glibc-adresselectie te wijzigen. Beschouw dit als een omgevingsspecifiek alternatief. Bevestig de werkende host IPv6, container egress/routing en firewallregels voordat u de voorkeuren van de oplosser aanpast. Een privé ULA -adres brengt op zichzelf geen openbare IPv6 connectiviteit tot stand.

Voor services die al aan het standaardnetwerk van Compose zijn gekoppeld, schakelt dit fragment IPv6 op dat netwerk in; behoud de rest van uw service, poorten, volumes en configuratie:

```yaml
networks:
  default:
    enable_ipv6: true
```

Voor een benoemd netwerk schakelt u dit in op het netwerk waar de service daadwerkelijk verbinding mee maakt. Docker kan een ULA subnet toewijzen; selecteer alleen een expliciet, niet-overlappend subnet als uw netwerk dit vereist. Zie [Docker IPv6 netwerken](https://docs.docker.com/engine/daemon/ipv6/) en [Netwerkopties samenstellen](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Op een** glibc-gebaseerd beeld** , `/etc/gai.conf` kan de adresselectie wijzigen. De huidige repository Dockerfile gebruikt Debian; aangepaste op musl gebaseerde afbeeldingen delen dit mechanisme niet. Door de gerapporteerde aanpassing verandert het ULA label van `label fc00::/7 6` in `label fc00::/7 1`. Begin met de volledige beleidstabel van de afbeelding en behoud de andere items: het toevoegen van een `label` of `precedence` -item vervangt die standaardtabel, dus een bestand dat alleen de gewijzigde regel bevat, is onvoldoende. De [glibc-configuratiereferentie](https://github.com/bminor/glibc/blob/master/posix/gai.conf) documenteert deze semantiek. Bind het beoordeelde bestand alleen-lezen aan op `/etc/gai.conf` en maak de service opnieuw om deze toe te passen.

Dit verandert OS adresselectie voor** al het uitgaande verkeer in die container** . Het dwingt niet elke applicatie om IPv6 te kiezen: DNS volgorde en verbindingsselectie van het knooppunt zijn ook van belang. In het bijzonder geeft `--dns-result-order=ipv4first` de voorkeur aan IPv4 en is het geen remedie voor een mislukking IPv4-only. Zie [Knooppunt DNS bestellen](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Test Gemini en uw andere providers opnieuw na elke wijziging op hostniveau. Om terug te draaien, verwijdert u de aangepaste `gai.conf` koppeling, herstelt u de vorige netwerkconfiguratie en maakt u de betreffende service/network opnieuw aan tijdens een onderhoudsperiode. Het opnieuw creëren van een netwerk kan andere daaraan gekoppelde containers onderbreken; verwijder het permanente gegevensvolume niet.

## Belangrijke opmerkingen

- **SQLite WAL-modus:** `docker stop` moet de tijd krijgen om te voltooien, zodat OmniRoute de laatste wijzigingen vanuit het WAL-bestand kan checkpointen naar `storage.sqlite`. In de meegeleverde Compose-bestanden is al een respijtperiode van 40 seconden voor het stoppen ingesteld. Als je de image rechtstreeks uitvoert, behoud dan `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Stel dit in op `true` als reguliere backups en backups vóór schrijfbewerkingen extern worden beheerd. Migraties van bestaande databases vereisen nog steeds een eigen duurzame veiligheidsmomentopname en beveiliging tegen massamigratie.
- **Gegevenspersistentie:** Koppel altijd een volume aan `/app/data` om je database, sleutels en configuraties te behouden wanneer containers opnieuw worden gestart.
- **Poortconfiguratie:** Overschrijf de omgevingsvariabele `PORT` om de standaardpoort `20128` te wijzigen.

## Zie ook

- [Handleiding voor VM-implementatie](../ops/VM_DEPLOYMENT_GUIDE.md) — Installatie met VM + nginx + Cloudflare
- [Handleiding voor implementatie op Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Implementeren op Fly.io
- [Omgevingsconfiguratie](../reference/ENVIRONMENT.md) — Volledig `.env`-overzicht
