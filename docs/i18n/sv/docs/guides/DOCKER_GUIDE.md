# 🐳 Docker Guide — OmniRoute (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Fullständig referens för Docker-distribution. För en snabbstart, se [Docker-avsnittet i README](../README.md#-docker).

## Innehållsförteckning

- [Snabbkörning](#quick-run)
- [Med miljöfil](#with-environment-file)
- [Docker Komponera](#docker-compose)
- [Tillgängliga profiler](#available-profiles)
- [Behållarhärdning](#container-hardening)
- [Konfigurera värd CLI-verktyg när OmniRoute körs i Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis sidovagn](#redis-sidecar)
- [Qdrant sidovagn](#qdrant-sidecar)
- [Produktion Skriv](#production-compose)
- [Dockerfile-stadier](#dockerfile-stages)
- [Kritiska miljövariabler](#critical-environment-variables)
- [Docker Komponera med Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Quick Tunnel](#cloudflare-quick-tunnel)
- [Bild Taggar](#image-tags)
- [Dashboard-uppdateringar i Docker](#dashboard-updates-in-docker)
- [Tillgänglighet: standard SQLite är en kopia](#availability-default-sqlite-is-single-replica)
- [Gemini regionala fel inuti Docker](#gemini-regional-errors-inside-docker)
- [Viktiga anmärkningar](#important-notes)

---

## Snabbkörning

> **Självvärd i ett kommando?** Se [Self-Host Guide](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (publicerad bild + Redis, loopback endast, inget profilval). Snabbkörningen nedan är sökvägen för en behållare för användare som redan kör Redis någon annanstans.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Med miljöfil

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
# Basprofil (inga CLI-verktyg)
docker compose --profile base up -d

# CLI-profil (Claude Code, Codex och OpenClaw inbyggda)
docker compose --profile cli up -d

# Värdprofil (främst för Linux; monterar värdens CLI-binärfiler skrivskyddat)
docker compose --profile host up -d

# Webbprofil (Chromium/Playwright för leverantörer med webbsessioner)
docker compose --profile web up -d

# Kombinera CLI + CLIProxyAPI-sidecar
docker compose --profile cli --profile cliproxyapi up -d
```

## Tillgängliga profiler

OmniRoute tillhandahåller Compose-profiler för de huvudsakliga distributionsvarianterna. Välj den som passar din miljö.

| Profil            | Tjänst           | När den ska användas                                                                                                                                          | Kommando                                     |
| ----------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (standard) | `omniroute-base` | Headless-server/minimal körmiljö, inga CLI-verktyg för leverantörer medföljer                                                                                 | `docker compose --profile base up -d`        |
| `cli`             | `omniroute-cli`  | Agentbaserade arbetsflöden som anropar `omniroute providers/setup/doctor` och medföljande CLI-verktyg (Codex, Claude Code, Droid, OpenClaw)                   | `docker compose --profile cli up -d`         |
| `host`            | `omniroute-host` | Linux-värdar som vill ha `network_mode`-liknande åtkomst till värdens CLI-verktyg genom att montera `~/.local/bin`, `~/.codex`, `~/.claude` osv. skrivskyddat | `docker compose --profile host up -d`        |
| `cliproxyapi`     | `cliproxyapi`    | Kör [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) som sidecar på port `8317` för proxyhantering till uppströms CLI-verktyg                      | `docker compose --profile cliproxyapi up -d` |
| `web`             | `omniroute-web`  | Leverantörer med webbsessioner som behöver en webbläsare: `gemini-web`, `claude-web`, `claude-turnstile` (bygger `runner-web`, Chromium ingår)                | `docker compose --profile web up -d`         |

> Flera profiler kan kombineras: `docker compose --profile cli --profile cliproxyapi up -d`.

## Behållarhärdning

Apptjänsterna `base`, `web`, `cli` och `host` i `docker-compose.yml` använder `cap_drop: [ALL]` och säkerhetsalternativet `no-new-privileges:true`. Bilden körs som icke-rootanvändaren `node` och lyssnar på höga portar, så den behöver inga Linux funktioner. Säkerhetsalternativet förhindrar processer från att få privilegier genom setuid-binärer.

Endast `cli` profilen monterar Docker -uttaget för den automatiska uppdateringen. Se [Escape hatch: konfigurera containerns egen CLIs](#escape-hatch-configure-the-containers-own-clis-use-sparingly) för säkerhetskonsekvenserna.

Rotfilsystemet förblir skrivbart som standard. `cli` profilen skriver CLI -konfiguration och cachar i containerns hemkatalog, `web` profilen lagrar Chromium-sessionstillstånd och Next.js runtime kan skriva cachar utanför `/app/data`.

För att prova ett skrivskyddat rotfilsystem med `base` profilen, spara detta som `docker-compose.override.yml` bredvid `docker-compose.yml`. Compose läser åsidosättningen automatiskt.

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

Det befintliga `/app/data` fästet förblir skrivbart. Testa din arbetsbelastning innan du använder denna åsidosättning i produktionen, eftersom den kan behöva skriva till andra sökvägar.

## Konfigurera värd CLI-verktyg när OmniRoute körs i Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` och instrumentpanelens** Spara konfiguration** knapp alla skrivfiler som `~/.codex/*.config.toml`. Dessa vägar betyder bara något på maskinen där CLI faktiskt körs. Kör dem inuti behållaren och skrivningen landar i behållarens eget hem (`/home/node` — bilden körs `USER node`), där ingen värd CLI någonsin kommer att läsa den och där den kasseras i det ögonblick då behållaren återskapas.

OmniRoute upptäcker detta och vägrar skriva med instruktioner istället för att rapportera en framgång som du inte kan använda: CLI avslutar `2` och API svarar `422` med `containerEphemeralTarget: true`.

### Rekommenderas: kör CLI på värden, OmniRoute i Docker

Behållaren tjänar API; CLI konfigurerar dina värdverktyg.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Detta är rätt val när Codex, Claude Code, Cursor eller liknande körs på din bärbara dator — vilket är den vanliga inställningen.

### Alternativ: bind-montera värdkonfigurationen dirs (`host` profil)

Om du vill att själva behållaren ska skriva din värdkonfiguration, montera katalogerna i och peka `CLI_CONFIG_HOME` på monteringsroten. `host` profilen gör redan detta:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

En bind-montering är det som gör sökvägen pålitlig: OmniRoute läser `/proc/self/mountinfo` och tillåter skrivningar till monterade sökvägar (och till kataloger vars underordnade är monterade, vilket är exakt `/host-home` formen ovan) samtidigt som de vägrar omonterade.

### Utrymningslucka: konfigurera containerns egen CLIs (använd sparsamt)

När CLIs verkligen bor inuti behållaren ( `cli` profilen), är skrivningen avsiktlig. Skicka `--allow-container-write` till valfritt `setup-*`-kommando, eller ställ in `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` för servern. Skrivningen fortsätter med en varning om att den inte kommer att överleva behållaren.

> **Säkerhetsvarning — `cli` profil + `docker.sock` fäste.** `cli` profilen bind-mounts `/var/run/docker.sock` så att den automatiska uppdateringsprogrammet i behållaren kan återskapa stacken från värddemonen (`src/lib/system/autoUpdate.ts` söker efter den socket och hoppar över Docker sökvägen när den saknas). Det uttaget är** en värdrotsförtroendegräns** : allt som kan nå den driver värdens Docker-demon som root — den kan skapa, inspektera, stoppa och ta bort alla behållare på värden. Implikationer:
>
> 1. **Utsätt aldrig `cli`-profilens port för nätverket.** Publicera den på `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — en `cli`-profil som kan nås via LAN förvandlar vilken RCE som helst på instrumentpanelsnivå till fullständig värdkompromiss. 2.** Bind inte några extra värdkataloger till `cli` profilen.** Docker socket plus eventuell ytterligare montering ger behållaren full read/write till ditt filsystem och värdkonfiguration. Om du behöver ett verktyg för att se ett projekt, kör det lokalt med CLI binära — montera det inte i `cli` behållaren.
>
> Om du inte behöver automatisk uppdatering i behållaren, lämna `cli`-profilen avstängd (`COMPOSE_PROFILES=core,redis` eller kortare). De andra profilerna monterar inte Docker uttaget.
>
> Se `docs/security/MITM-TPROXY-DECRYPT.md` (git; inte kompilerad till `/docs`) för den relaterade hotmodellen kring MITM, och `docs/security/SUPPLY_CHAIN.md` för den binära härkomstkedjan `codex`/`claude-code`/`droid`/`openclaw`.

## Redis-sidecar

OmniRoute förlitar sig på Redis för den distribuerade hastighetsbegränsaren och den delade cachen. Tjänsten `redis` är **alltid definierad** i `docker-compose.yml` (den är inte begränsad till någon profil) och startar tillsammans med alla andra profiler.

| Detalj                       | Värde                                         |
| ---------------------------- | --------------------------------------------- |
| Avbildning                   | `redis:7-alpine`                              |
| Behållarnamn                 | `omniroute-redis`                             |
| Intern port                  | `6379`                                        |
| Värdport (åsidosättning)     | `REDIS_PORT` (standardvärde `6379`)           |
| Värdbindning (åsidosättning) | `REDIS_BIND_HOST` (standardvärde `127.0.0.1`) |
| Volym                        | `omniroute-redis-data` → `/data`              |
| Hälsokontroll                | `redis-cli ping` (10 s intervall)             |

Relaterade miljövariabler:

- `REDIS_URL` — anslutningssträng som injiceras i appen (`redis://redis:6379` som standard).
- `REDIS_PORT` — portmappning på värdsidan för Redis-behållaren.
- `REDIS_BIND_HOST` — värdgränssnittet som porten publiceras på. Standardvärdet är `127.0.0.1`.

> **Varför loopback används som standard:** sidecar-behållaren körs utan `requirepass`, och appens
> behållare når den via Compose-nätverket (`redis:6379`) — den publicerade porten finns
> endast för verktyg på värdsidan (`redis-cli`, ett lokalt `npm run dev`). Publicering på
> `0.0.0.0` skulle exponera en Redis-instans utan autentisering för alla värdar i ditt lokala nätverk. Om du anger
> `REDIS_BIND_HOST=0.0.0.0` ska du även lägga till `--requirepass` i tjänstens `command:`.

**Att inaktivera Redis** rekommenderas inte (hastighetsbegränsaren degraderas till en reservlösning i minnet). Om du måste göra det kan du antingen ta bort eller kommentera tjänstblocket `redis:` i `docker-compose.yml` eller skala ned det till noll:

```bash
docker compose up -d --scale redis=0
```

## Qdrant sidovagn

`memory` profilen kör Qdrant som ett valfritt vektorlager. Se [Minnessystem](../frameworks/MEMORY.md) för när du ska använda det.

En ny installation behöver inget extra steg: `docker compose --profile memory up -d` skapar en tom volym.

### Uppgradering av en befintlig Qdrant volym

Qdrant stöder inte att hoppa över mindre versioner på en enda nod: varje start migrerar lagringen från den tidigare mindre. Att starta den aktuella bilden på en äldre volym kan stoppas vid start med `Failed to read segment state`. Stega `omniroute-qdrant-data` volymen genom den senaste patchen för varje moll innan du startar den nya kompositionsfilen.

1. Stoppa sidovagnen och spara en kopia av volymen i den aktuella katalogen:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Starta varje version en gång, i ordning. Slingan stannar vid den första versionen som inte startar eller inte blir klar:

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

3. Starta sidovagnen igen: `docker compose --profile memory up -d`.

Hoppa över de versioner som din volym redan har körts på. OmniRoute v3.8.55 och tidigare skickade Qdrant v1.12.4 och v3.8.56 skickade v1.17.1; loopen börjar vid v1.17.1 eftersom den öppnar lagring skriven av v1.12.4.

Om ett steg misslyckas, ta bort `qdrant-upgrade` behållaren och återställ `qdrant-storage.tgz` till volymen innan du försöker igen. OmniRoute fortsätter att fungera under tiden: hämtning faller tillbaka till den lokala butiken när Qdrant inte går att nå.

## Produktion Skriv

För en isolerad produktionsögonblicksbild som körs tillsammans med dev, använd `docker-compose.prod.yml`.

| Detalj                             | Värde                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------- |
| Fil                                | `docker-compose.prod.yml`                                                        |
| Standard port på instrumentpanelen | `PROD_DASHBOARD_PORT=20130` (mappad till intern `${DASHBOARD_PORT:-20128}`)      |
| Standard API port                  | `PROD_API_PORT=20131`                                                            |
| Bild                               | `omniroute:prod` (byggd från `runner-cli` mål)                                   |
| Redis behållare                    | `omniroute-redis-prod` (`redis:8.8.6`, dedikerad `redis-prod-data`-volym)        |
| Datavolym                          | `omniroute-prod-data` (namngiven, kvarstod över ombyggnader)                     |
| Hälsokontroller                    | `node healthcheck.mjs` + `redis-cli ping`, med `depends_on` gated på Redis hälsa |

Hur man använder:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Prod-stacken körs parallellt med dev compose (olika containernamn, portar och volymer), så att du kan fortsätta att iterera lokalt medan produktionen är uppe.

## Dockerfile-stadier

Förvaret skickar en flerstegs Dockerfile (`Dockerfile`). Fyra stadier exponeras; välj rätt `target` för ditt användningsfall.

| Etapp         | Basbild               | Ändamål                                                                                                                                                                                                                                                                                               |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Installerar deps (`npm ci --legacy-peer-deps`) och kör `npm run build` (Turbopack som standard — se Byggtidsresurser nedan)                                                                                                                                                                           |
| `runner-base` | `node:26-trixie-slim` | Produktionskörning med Next.js fristående utgång.** Ingen leverantör CLIs medföljer.**                                                                                                                                                                                                                |
| `runner-cli`  | `runner-base`         | Lägger till `git`, `docker.io`, `docker-compose` och global CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Välj detta för agentiska arbetsflöden.**                                                                                                                       |
| `runner-web`  | `runner-base`         | Lägger till Playwright + en Chromium-webbläsare (`--with-deps`) för webbsessionsleverantörer: `gemini-web`, `claude-web`, `claude-turnstile`.** Välj detta när du använder dessa leverantörer** — den vanliga bilden misslyckas vid begäran utan den (se `-web`-anteckningen under Release Channels). |

Bygg ett specifikt mål manuellt:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Härdad (DHI) variant

`Dockerfile.hardened` är en opt-in-bild för implementeringar av endast proxy. Den kopierar OmniRoute applikationen från en `runner-base` bild till en sammanfattningsstiftad Docker Hardened Images (DHI) Node runtime och körs som UID/GID `1000:1000`. Varianten har ingen publicerad tagg ännu. Bygg den lokalt efter att ha loggat in på `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Körtiden skickas utan skal, npm, libsecret eller medföljande leverantör CLIs. Funktioner som startar dessa CLIs, installerar inbäddade tjänster via npm, läser Linux-nyckelringen via libsecret eller kör kommandon genom `sh` är inte tillgängliga. Bygg om och distribuera om från värden för att uppdatera bilden. Instrumentpanelen kan inte uppdatera den på plats. Bilden hoppar över `check-permissions.sh`, så den varnar inte om en oskrivbar datavolym eller tillämpar runtime-basvägändringar.

### Byggtidsresurser

Tre build-arg styr vad `builder` steget kostar. De är bara byggtid — `OMNIROUTE_MEMORY_MB` (nedan) är en separat, runtime-ratt.

| Bygg arg                    | Standard | Effekt                                                                           |
| --------------------------- | -------- | -------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`      | `0` bygger med webpack: lägre toppminne, långsammare. `1` väljer Turbopack.      |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`   | V8 heap-tak (`--max-old-space-size`) för den skapade `next build`.               |
| `OMNIROUTE_BUILD_WORKERS`   | `2`      | Matar `CIRCLE_NODE_TOTAL`; Next härleder `workers = N - 1` för siddatainsamling. |

`OMNIROUTE_BUILD_WORKERS` är den som höjer på en stor byggare och den som ska misstänkas när en begränsad byggnad dör** efter** `✓ Compiled successfully`. Varje siddataarbetare är sin egen process, och så är den överordnade `next build` själv; en live VPS reproduktion (issue #7518) mätte varje processs topp RSS vid ~ 4,5 GB oberoende av `NODE_OPTIONS` högflaggan (Turbopack kompilerar i native/Rust-minne utanför V8-högen). Standardinställningen för `2` (→ 1 arbetare, 2 processer totalt) är dimensionerad för de 16 GB / 4 vCPU GitHub-värdade löparna som publiceringspipelinen använder. Vid `8` (→ 7 arbetare) fick den löparen slut på minne och buildkit misslyckades steget med `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 arbetare) passade fortfarande inte när RSS per process mättes direkt istället för att antas. `tests/unit/docker-build-memory-budget.test.ts` gör aritmetiken mot den uppmätta siffran och misslyckas om endera knappen växer ur löparen.

Turbopack sammanställer i inhemskt Rustminne som lever** utanför** V8-högen, så `OMNIROUTE_BUILD_MEMORY_MB` binder den inte. På en värd med ett minnestak är byggnaden sedan SIGKILLed av OOM mördaren utan någon feltext alls — den stoppar helt enkelt mitt i `Creating an optimized production build`, vilket läses som ett häng snarare än ett slut på minnet. Det är därför som `Dockerfile` är förvald till webpack (`OMNIROUTE_USE_TURBOPACK=0`), till skillnad från `npm run dev` / `npm run build`, där Turbopack är standardkod: en blottad `docker build .` utan build-arg (vad Railway och andra enklicksvärdar kör) får inte dö tyst på en minnesbegränsad byggare. De publicerade bilderna passerar redan `OMNIROUTE_USE_TURBOPACK=0` explicit i `docker-publish.yml`. På en byggare med mycket RAM, välj Turbopack för ett snabbare bygge:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` är aktiverat, så `next build` kör en förälder** och** en arbetsprocess och var och en hedrar `OMNIROUTE_BUILD_MEMORY_MB` separat. Storleken på behållarens tak över ungefär det dubbla värdet, inte en gång.

Uppmätt på detta träd (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler   | Containertak   | Resultat                            |
| --------- | -------------- | ----------------------------------- |
| Turbopack | 8 GiB / 16 GiB | OOM-dödad på båda, tyst             |
| webbpaket | 8 GiB          | bygga arbetare SIGKILLed            |
| webbpaket | 12 GiB         | lyckades, nådde en topp på 11,1 GiB |

### Runtime standardinställningar

Standarder som exporteras av `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Minnesbeteende i Docker:

- Bilden sätter `OMNIROUTE_MEMORY_MB=1024` och härleder `NODE_OPTIONS=--max-old-space-size=1024` från den.
- Själva serverprocessen startas av den fristående startprogrammet, som läser `OMNIROUTE_MEMORY_MB` och lägger till `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Noden använder det senast upprepade `--max-old-space-size` värdet, så inställningen av `OMNIROUTE_MEMORY_MB` styr den effektiva Docker höggränsen.
- Eftersom bilden alltid ställer in det gäller aldrig startprogrammets egen RAM-kalibrerade reserv under Docker. Höj den uttryckligen för arbetsbelastningen (tabell nedan). `2048` är fortfarande för liten för kodningsagenten `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Runtime RAM för kodningsagenter

Standardvärdet för 1 GiB Docker är ett dashboard/light-chat golv, inte en produktionsstorlek. Långa `POST /v1/responses` kroppar (hundratals meddelanden, tiotals verktyg) behåller flera grafer i minnet under komprimering. Två överlappande ~ 3 MiB / ~ 750k-token-förfrågningar har avbrutit V8 vid en** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) och träffade även en 16 GiB cgroup OOM. Se [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Storlek** cgroup `--memory` ovanför högen** — inbyggda buffertar, SQLite och komprimeringsmellanprodukter sitter utanför V8.

| Arbetsbelastning                     | `OMNIROUTE_MEMORY_MB` | Behållare/cgroup      | Anteckningar                                                                              |
| ------------------------------------ | --------------------- | --------------------- | ----------------------------------------------------------------------------------------- |
| Instrumentpanel, en lätt chatt       | `1024` (standardbild) | ≥2 GiB                |                                                                                           |
| En kodningsagent (Claude/Codex/Grok) | `8192`                | ≥10 GiB               | Typisk ensession `/v1/responses`                                                          |
| Två samtidiga långa `/v1/responses`  | `10240`–`12288`       | ≥12–16 GiB            | Uppmätt V8 avbryter vid ~ 12 GiB heap                                                     |
| Tre + samtidiga långa sammanhang     | inte på en process    | serialisera / mer RAM | Standardinträde för tungvikt är 1 under flygning; att höja den utan RAM återinför aborten |

`omniroute serve` på bar metall kalibrerar ~ 35 % av RAM (klämd `[512, 4096]`) när `OMNIROUTE_MEMORY_MB` är** avstängd** . Docker ställer alltid in `1024`, så att kalibrering aldrig körs i den officiella bilden.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kritiska miljövariabler

Utöver standardvärdena som dokumenteras i [ENVIRONMENT.md](../reference/ENVIRONMENT.md) är följande variabler viktigast vid körning under Docker:

| Variabel                      | Syfte                                                                                                                                                                                                                                                                              | Standardvärde            |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Delad hemlighet för WebSocket-bryggan. **Krävs i produktion** — ange en stark slumpmässig sträng.                                                                                                                                                                                  | ej angivet (måste anges) |
| `REDIS_URL`                   | Anslutningssträng för backend-tjänsten för hastighetsbegränsning/cache                                                                                                                                                                                                             | `redis://redis:6379`     |
| `REDIS_PORT`                  | Port på värddatorn för den medföljande Redis-containern                                                                                                                                                                                                                            | `6379`                   |
| `REDIS_BIND_HOST`             | Värdgränssnittet som den medföljande Redis-porten publiceras på (loopback om du inte lägger till AUTH)                                                                                                                                                                             | `127.0.0.1`              |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Sökväg på värddatorn som monteras i profilen `cli` vid `/workspace/omniroute` för arbetsflöden för självuppdatering                                                                                                                                                                | `.` (aktuell katalog)    |
| `OMNIROUTE_MEMORY_MB`         | Övre gräns för Nodes heap-minne vid körning av den fristående Docker-servern; åsidosätter avbildningens standardvärde ovan. Kodningsagenter: `8192`+ (se [RAM vid körning](#runtime-ram-for-coding-agents)).                                                                       | `1024`                   |
| `DASHBOARD_PORT` / `API_PORT` | Åsidosätter exponerade portar för kontrollpanelen (20128) och API:t (20129)                                                                                                                                                                                                        | `20128` / `20129`        |
| `APP_BIND_HOST`               | Värdgränssnittet som docker-compose publicerar portarna för kontrollpanelen/API:t/live-WS på. Med `REQUIRE_API_KEY=false` (standardvärdet) exponerar `0.0.0.0` den anonyma `/v1`-proxyn för LAN-nätverket — utöka endast med `REQUIRE_API_KEY=true` eller en omvänd proxy framför. | `127.0.0.1`              |
| `CLIPROXY_BIND_HOST`          | Värdgränssnittet som docker-compose publicerar sidovagnen `cliproxyapi` på — dess datavolym innehåller leverantörsinloggningsuppgifter.                                                                                                                                            | `127.0.0.1`              |
| `OMNIROUTE_PLUGINS_DIR`       | Katalogen som insticksskannerfunktionen läser från och installerar i vid körning. Ange den när insticksmoduler bind-monteras: standardvärdet följer `HOME`, som en avbildning inte nödvändigtvis exporterar.                                                                       | `~/.omniroute/plugins`   |
| `OMNIROUTE_BASE_PATH`         | URL-undersökväg när appen publiceras bakom en omvänd proxy (t.ex. `/omniroute`)                                                                                                                                                                                                    | _(tomt = rot)_           |
| `NEXT_PUBLIC_BASE_URL`        | Publikt webbläsarursprung inklusive undersökvägen (t.ex. `https://host/omniroute`)                                                                                                                                                                                                 | ej angivet               |
| `PROD_DASHBOARD_PORT`         | Port på värddatorn för kontrollpanelen i `docker-compose.prod.yml`                                                                                                                                                                                                                 | `20130`                  |
| `CLIPROXYAPI_PORT`            | Port på värddatorn för sidovagnen `cliproxyapi`                                                                                                                                                                                                                                    | `8317`                   |

## Omvänd proxy på en undersökväg (Traefik / nginx)

Next.js `basePath` is compiled into the standalone bundle. OmniRoute records the baked value in a sentinel file at the app root (written during `npm run build`; read by `scripts/docker/ensure-docker-base-path.mjs`) and compares it with `OMNIROUTE_BASE_PATH` when the container starts. When they differ and the image was built for the domain root, the entrypoint rewrites the standalone manifests, the embedded `basePath`/`assetPrefix` literals (Next 16 renders SSR asset URLs from `assetPrefix` alone — the patcher mirrors the subpath into it), the baked `/_next/static` asset URLs (client-reference manifests, media imports, prerendered error pages) and the client `process.env` shim before `node dev/run-standalone.mjs` runs.

### Skriv konstruktion (rekommenderas)

Ställ in båda variablerna i `.env` och bygg sedan om så att bilden och körtiden överensstämmer:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` vidarebefordrar `OMNIROUTE_BASE_PATH` som en Docker build-arg och som en runtime-miljövariabel.

### Förbyggd rotbild + runtime subpath

Publicerade `cheaperinference/omniroute:*` bilder är byggda för domänroten. Du kan fortfarande ställa in `OMNIROUTE_BASE_PATH` vid körning; behållaren lappar paketet en gång vid start. Para ihop det med det matchande offentliga ursprunget:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Konfigurera omvänd proxy för att vidarebefordra** full** extern sökväg (ta inte bort prefixet). Traefik bör dirigera `PathPrefix(`/omniroute `)` till behållaren utan `StripPrefix`, så Next.js tar emot `/omniroute/...` och betjänar tillgångar från `/omniroute/_next/...`.

Docker -hälsokontrollen undersöker den lätta `/healthz` livscykelslutpunkten med prefixet den aktiva `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` förblir tillgänglig för human/dashboard -diagnostik; för att rikta behållaren HEALTHCHECK tillbaka mot den (till exempel för djupgående hälsotillsyn), ställ in `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Den vägen är en** djup** kontrollera (DB + övervakningssammanfattning) — lämpligt för Docker sällsynta `HEALTHCHECK` om du väljer in igen, men** inte** för Kubernetes `livenessProbe` intervaller.

För orkestratorer (Kubernetes, Nomad, etc.):

| Sond            | Föredra                                                               | Undvika                                                      |
| --------------- | --------------------------------------------------------------------- | ------------------------------------------------------------ |
| Livlighet       | HTTP `GET /livez` eller TCP på huvudporten (`PORT`, standard `20128`) | `/api/monitoring/health` som livlighet                       |
| Beredskap       | HTTP `GET /healthz`                                                   | Snäva timeouts som behandlar händelseslinga upptagen som död |
| Djup / blackbox | `/api/monitoring/health`                                              | —                                                            |

`/healthz` rapporterar processlivscykeln (`ok` / `starting` / `stopping`). `/livez` är endast process-live (200 när hanteraren kan köra; den väntar inte på beredskap). Båda körs fortfarande på samma Node-händelseloop som förfrågningshantering, så CPU-bunden katalog eller komprimeringsarbete kan försena dem — busy ≠ döda. Föredrar TCP liveness om HTTP sonder tar timeout. Fullständig sondvägledning: [Övervakningsguide — Kubernetes sondrekommendationer](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute kan exponeras säkert med Caddies automatiska SSL provisionering. Se till att din domäns DNS A-post pekar på din servers IP.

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

Caddy ställer in standardsändningshuvuden för uppströmsbehållaren. OmniRoute använder `NEXT_PUBLIC_BASE_URL` som kanoniskt offentligt ursprung för OAuth återuppringningar och genererade publika länkar; autentiserade instrumentpanelsskrivningar använder samma ursprungsbegäranden plus sessionsbundet CSRF skydd. Aktivera endast `OMNIROUTE_TRUST_PROXY` för avancerade distributioner där du avsiktligt vill att OmniRoute ska härleda det offentliga ursprunget från betrodda vidarebefordrade rubriker istället för explicit konfiguration.

## Cloudflare Quick Tunnel

Stöd för Docker-distributioner i instrumentpanelen omfattar en **Cloudflare Quick Tunnel** med ett klick under `Dashboard → Endpoints`. Vid den första aktiveringen hämtas `cloudflared` endast när det behövs, en tillfällig tunnel till din aktuella `/v1`-slutpunkt startas och den genererade URL:en `https://*.trycloudflare.com/v1` visas direkt under din vanliga offentliga URL.

Tunnelpaneler för slutpunkter (Cloudflare, Tailscale, ngrok) kan visas eller döljas under `Settings → Appearance` utan att det aktiva tunneltillståndet ändras.

### Information om tunnlar

- URL:er för Quick Tunnel är tillfälliga och ändras efter varje omstart.
- Quick Tunnels återställs inte automatiskt efter en omstart av OmniRoute eller behållaren. Aktivera dem igen från instrumentpanelen när det behövs.
- Hanterad installation stöder för närvarande Linux, macOS och Windows på `x64` / `arm64`.
- Hanterade Quick Tunnels använder som standard HTTP/2-transport för att undvika störande varningar om QUIC UDP-buffertar i begränsade behållarmiljöer. Ange `CLOUDFLARED_PROTOCOL=quic` eller `auto` om du vill använda en annan transport.
- Docker-avbildningar inkluderar systemets CA-rotcertifikat och skickar dem till hanterade `cloudflared`, vilket förhindrar TLS-förtroendefel när tunneln initieras inuti behållaren.
- Ange `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` om du vill att OmniRoute ska använda en befintlig binärfil i stället för att hämta en.

## Bild Taggar

| Bild                         | Märka    | Storlek              | Beskrivning                                           |
| ---------------------------- | -------- | -------------------- | ----------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB komprimerad | Högsta** publiceras** stabil SemVer (inte git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB komprimerad | Fäst denna taggklass för GitOps                       |

Samma bilder publiceras till tre arkiv, med samma sammanfattningar per arkitektur: `cheaperinference/omniroute` (Docker Hub, Cheaper Inference-organisationen, från 3.8.53 och framåt), `ghcr.io/cheaper-inference/omniroute` och den äldre `diegosouzapw/omniroute`, som behåller sin pull-historik och fortfarande tar emot varje release. Befintliga `diegosouzapw/omniroute` distributioner fortsätter att uppdateras; att byta bildnamn är valfritt. `:next` / `:next-web` förhandskanalen nedan publiceras endast till `diegosouzapw/omniroute` och GHCR.

Multiplattformsmanifest: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker väljer den matchande arkitekturen automatiskt; skicka `--platform linux/amd64` om du behöver tvinga AMD64 emulering på ARM värdar.

<a id="release-channels"></a>

### Släpp kanaler

OmniRoute publicerar separata Docker kanaler för stabila utgåvor, aktiva utgåvan-grentestning och utvecklingsbyggen.

| Kanal                           | Källa                                | Föränderlighet                     | Rekommenderad användning                                                                                                    |
| ------------------------------- | ------------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned släpp               | Oföränderlig                       | Produktionsdistributioner som fäster en exakt version                                                                       |
| `:latest` / `:latest-web`       | Högsta** publiceras** stabil SemVer  | Föränderlig stabil pekare          | Följer stabila releaser** efter** ett SemVer publicera jobb — gör** inte** spåra `main` eller outgivna `release/v*` commits |
| `:next` / `:next-web`           | Nuvarande standard `release/v*` gren | Föränderlig pekare för pre-release | Testar korrigeringar som har landat på den aktiva releasegrenen men som ännu inte är i en stabil release                    |
| `:main` / `:main-web`           | `main` gren                          | Föränderlig utvecklingspekare      | Endast utvecklings- och integrationstestning                                                                                |

#### Web-sessionsleverantörer: `-web` bilderna

Varje kanal ovan fungerar som en `-web` tagg (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), byggd från `runner-web` steget — samma bild plus Playwright och en Chromium-webbläsare. Den enkla bilden skickas** utan** Krom; `gemini-web`, `claude-web` och `claude-turnstile` behöver det.

Felet är uppskjutet, inte starttid: dessa leverantörer listar sina modeller och visas som anslutna i instrumentpanelen, och endast den första begäran misslyckas med

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Om du använder dessa leverantörer, dra `-web` taggen för kanalen du redan är på — ingenting annat förändras. På en npm/CLI installation (ingen Docker bild) är den motsvarande saknade biten webbläsarens binära: kör `npx playwright install chromium` på värden.

#### Använder pre-release-kanalen

`next` kanalen byggs om vid varje push till den nuvarande standard `release/v*` -grenen och publiceras för både AMD64 och ARM64. Äldre underhållsgrenar kan inte skriva över det. Kanalen ger en dragbar bild för fixar som har slagits samman i den aktiva releasegrenen innan nästa stabila tagg klipps.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

För Docker Compose, åsidosätt bildtaggen som används av den valda profilen, dra sedan och återskapa tjänsten:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Säkerhet och rollback

`next` är en flytande pre-release-kanal. Den kan ändras vid valfri tryckning till den aktiva frigöringsgrenen och är** stöds inte för produktionsanvändning** . Fäst bildsammandraget medan du utvärderar ett specifikt bygge:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Innan du testar, säkerhetskopiera OmniRoute datavolymen eller bindmonterad datakatalog. För att rulla tillbaka, återställ den tidigare använda stabila versionen eller sammanfatta och återskapa behållaren:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

En release-branch build kan aldrig flytta `latest`; endast en kvalificerad stabil semantisk version kan främja den stabila pekaren. `next` bilderna behåller inspektionen av releasebilden och blockerar CRITICAL-vulnerability gate.

**`latest` är inte en valutagaranti för git.** Sammanslagna fixar på `main` eller på den aktiva `release/v*` -grenen är** inte** i `:latest` tills en stabil SemVer bild publiceras och publiceringsjobbet främjar `:latest` (samma sammanfattning som den SemVer). Om `latest` ser fruset ut medan GitHub redan visar fixen, dra i `:next` för att testa releasegrenen eller vänta på SemVer taggen.

| Du vill                                                               | Använda                               |
| --------------------------------------------------------------------- | ------------------------------------- |
| GitOps / produktion som inte får driva                                | Pin `:X.Y.Z` (eller bildsammandraget) |
| Följ publicerade stall och acceptera en återskapande på varje release | `:latest`                             |
| Testa osläppta `release/v*` commits                                   | `:next` (inte produktion)             |
| Testa `main`                                                          | `:main` (inte produktion)             |

## Uppdateringar från instrumentpanelen i Docker

En container från en publicerad avbildning kan inte ersätta sig själv. När OmniRoute upptäcker att det körs inuti en
container (ingen `.git`-utcheckning, inte en npm-installation) visar uppdateringsbannern på startsidans instrumentpanel
värdkommandot som ska köras i stället för npm/git-instruktionerna, tillsammans med en kopieringsknapp:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Tjänstnamnet kommer från `AUTO_UPDATE_SERVICE` (standardvärdet är `omniroute`, tjänsten i
`docker-compose.selfhost.yml`). `pull` flyttar endast en flytande tagg (`latest`, `next`); med en fixerad
`:X.Y.Z`-tagg måste du först ändra taggen.

### Uppdateringar med ett klick via en utlösningsfil på värden

För att **Uppdatera nu** ska fortsätta fungera utan att `/var/run/docker.sock` monteras (vilket ger containern
root-åtkomst på värden — se varningen för `cli`-profilen ovan), anger du `DOCKER_UPDATE_TRIGGER_FILE` för
OmniRoute-tjänsten och kör en bevakare på värden:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Sökvägen måste finnas inuti `DATA_DIR` (relativa värden matchas mot den); allt annat
avvisas. **Uppdatera nu** skriver sedan `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` till den
filen, svarar med `202` och instrumentpanelen anropar regelbundet `/api/system/version` tills den nya versionen är aktiv
och läser sedan in sidan igen. OmniRoute kör aldrig ett skal- eller Docker-kommando i det här läget. Precis som för alla
uppdateringsåtgärder godtas begäran endast från loopback-/LAN-klienter.

En bind-monterad datakatalog ger värden en stabil sökväg att bevaka. Exempel på `systemd`-enheter
(anpassa `/srv/omniroute` till katalogen som innehåller din compose-fil och `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Bevaka uppdateringsbegäranden från OmniRoutes instrumentpanel

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Hämta och återskapa OmniRoute-containern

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

Tjänsten tar bort begäran före hämtningen så att en misslyckad körning inte skapar en loop. Utan
`DOCKER_UPDATE_TRIGGER_FILE` behåller instrumentpanelen det manuella kommandoflödet.

## Tillgänglighet: standard SQLite är en kopia

Lager Docker / Kubernetes OmniRoute är** en nodprocess + en SQLite skrivare** . Hög tillgänglighet är** stöds inte** på den topologin.

| Tvång                             | Följd                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enstaka replika                   | Do** inte** skala lagerdistributioner genom att peka repliker på en SQLite-fil. SQLite serialiserar skrivningar, men OmniRoute processlokala gränser och cachar är inte samordnade, och återställning av en databas kan lämna en annan process att skriva till den gamla filen. På nätverksvolymer som NFS eller CIFS, kan filen fortfarande vara skadad. |
| Återskapa / starta om             | **Fullt avbrott** av SSE under flygning, dashboardsessioner och minnestillstånd. Varje ansluten klient tappar. Nya förfrågningar under det tomma slutpunktsfönstret får en omvänd proxy**`502 Bad Gateway: Unknown error`** , inte OmniRoute JSON —-klienter kan inte skilja detta från ett leverantörsfel (#11015).                                      |
| Samma händelseloop som `/healthz` | En upptagen katalog eller kompressionsbocka kan fördröja sonder. I Kubernetes kan en kort liveness timeout få kubelet att starta om** endast** kopia.                                                                                                                                                                                                     |

**Sondmatris** (se även [Kubernetes sondrekommendationer](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sond             | Mål                                                          | Använd inte                                                  |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| Livlighet        | TCP på `PORT` (standard `20128`), eller mjuk HTTP `/healthz` | `/api/monitoring/health`                                     |
| Beredskap        | HTTP `GET /healthz`                                          | Snäva timeouts som behandlar händelseslinga upptagen som död |
| Djup / människor | `/api/monitoring/health`                                     | Automatiserad kubelet livlighet                              |

**Uppgraderingar:** förvänta dig att varje session minskar. Dränera kunder om du kan; det finns ingen rullande uppdatering på standard SQLite. Docker omstartspolicyer starta om en behållare som avslutas. En `HEALTHCHECK`-rapporterande `unhealthy` startar inte i sig om en körande behållare.

Färdiga manifest och ett Helm-diagram live i `deploy/kubernetes/` och `deploy/helm/omniroute/` — se [Kubernetes distributionsguide](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetes-utdrag för en** enstaka replika** (Återskapa krävs; höj inte `replicas` mot en SQLite-fil):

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

`preStop` sleep låter kube släppa tjänstens slutpunkter före SIGTERM så** ny** trafiken slutar drabba den döende processen. `/v1/responses` SSE under flygning dräneras upp till `SHUTDOWN_TIMEOUT_MS` (standard 30s) via tungviktsleasingavtal (#11015). Nya förfrågningar som fortfarande når processen får `503` + `Retry-After: 5`. Återskapa tomt slutpunktsgap tills ersättningen är klar förblir ett hårt avbrott — som är SQLite-topologin, inte en felkonfiguration av sond.

Extern Postgres / multi-writer HA är** inte** en dokumenterad lagerbana. Om du behöver HA, behåll en enstaka replik eller kör en topologi som projektet har testat och dokumenterat separat. Postgres/MySQL verket bor i [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Tills det skickas, det enda stödda sättet att föröka sig** stor** `/v1/responses` kapaciteten är N oberoende processer (nästa avsnitt), inte `replicas > 1` på en volym.

## Skala ut: N oberoende processer

### Codex token rotation ägande

Kopior av ett Codex konto får inte självständigt konsumera dess engångsuppdateringstoken. På instanser som bara använder synkroniserade autentiseringsuppgifter, ställ in `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Lämna den oinställd på ägaren av en rotation. Varje process behöver fortfarande sin egen `DATA_DIR`; det här alternativet delar varken SQLite eller tillhandahåller tokensynkronisering eller ett distribuerat lås.

Den passiva instansen läser om anslutningen när en uppdatering behövs och antar endast en annan, ej utgången åtkomsttoken. Annars inaktiveras uppdateringen utan att upphöra eller inaktivera anslutningen eller räkna ett uppdateringsbrytarfel. Verkliga uppströms autentiseringsfel använder fortfarande normal felredovisning, exponentiell nedkylning och det normala klientfelet; avaktivering av kontot förblir permanent. Synkronisera ägarens roterade tokens innan åtkomsttokens löper ut (standard proaktiv uppdateringsavledning är fem minuter), eller importera om Codex auth-filen. Passiv import lagrar de medföljande tokens utan att validera dem vid token-slutpunkten. Manuell dashboard/API refresh returnerar `409 refresh_disabled`; nya OAuth inloggningar är oförändrade. Se [miljöreferens](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

En nodprocess är** en V8-hög** . Två överlappande ~ 3 MiB / ~ 750k-token kodningsagent `POST /v1/responses` (RTK + Caveman) avbryter den högen vid ~ 12 Gi (`FATAL ERROR: Reached heap limit`) och kan OOM en 16 Gi cgrupp. Se [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Det måttet är en** minnesbudget** varning, inte en produkt hård-max på två samtidiga långa `/v1/responses`. Tungviktschatt-tillträde är gated av en automatiskt härledd intag-byte-budget (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) storleksmässigt från samma V8/cgroup tak — som åsidosätter den uppåt (eller ställer in det äldre `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` -begäranräkningstaket) på en process av redan storlek återinför avbrytningen. Små chattar, `/healthz`, `/v1/models` och MCP är** inte** i den mössan.

### En process: mer än två långa `/v1/responses`

A** hälsosam** process (hög under `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, standard `0.75`)** maj** kör mer än två samtidiga långa `POST /v1/responses` när den processomfattande inflight-byte-budgeten (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) fortfarande har utrymme. Organer på eller över `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (standard 256 KiB) tar samma tungviktsleasing som strukturtunga förfrågningar och använder samma [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Tiotals samtidiga långa SSE klienter (operatörer behöver ofta 40–50) är en** minnesbudget** fråga — size heap + primary/headroom slots + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — inte en hård produktgräns för "max 2". En pressad hög fälls fortfarande med återförsökbar `503` så att #7849 inte kommer tillbaka.

Till** multiplicera högar** (oberoende V8 old-spaces)** i dag** :

| Do                                                                                                                                                  | Gör inte det                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Sikt** N containers/pods** , var och en med sin** egen** `DATA_DIR` / volym                                                                         | Ställ in `replicas > 1` mot en SQLite fil                      |
| Storlek på tunga + friska höjder under flygning från hög / inflight-byte budget; 1–2 är den konservativa #7849 standarden, inte en hård produkt max | Ge en process 8 × RAM och ett obegränsat räknetak              |
| Valfritt: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` för** delade kvoträknare**                                                           | Behandla Redis som delad SQLite — är det inte                  |
| Duplicera leverantörshemligheter i varje instans (eller acceptera partitionerade instrumentpaneler)                                                 | Räkna med en instrumentpanel/en samtalslogg över instanser     |
| Fram med valfri lastbalanserare; sticky by API key eller session räcker                                                                             | Kräv en leverantörsspecifik storleksmedveten mellanprogramvara |

Session-till-konto-affinitet kan också delas via Redis: ställ in `OMNIROUTE_SESSION_AFFINITY_STORE=redis` och `REDIS_URL` på varje process, med samma `REDIS_KEY_PREFIX` och en positiv `sessionAffinityTtlMs` inställning. Pins löser hashade användningskontoidentiteter till varje processs kvalificerade lokala anslutning, så OAuth konton med matchande identitetsmetadata behöver inte ha matchande anslutning IDs. Kända kontoidentiteter har företräde framför motsägelsefulla lokala IDs i pinupplösning och bevakad vräkning; poster utan identitet (eller vräkningsuppringare utan identitet) behåller den äldre ID vakten. Konton utan en stabil användningsidentitet kräver fortfarande matchning av IDs. Redis fel eller samtal som överstiger 100 ms faller tillbaka till lokala SQLite. Varje Redis -affinitetsbutik begränsar utestående operationer till 8, förbigår Redis omedelbart när den är full, och släpper platser endast när det underliggande arbetet ordnar sig, inte vid deadline för uppringaren. Under ett Redis avbrott finns det ingen delad sanning: varje instans faller tillbaka till sin egen lokala affinitet, sessioner kan fästa igen en gång per instans och instanser kan skilja sig åt. Stickiness återkonvergerar genom Redis när den återhämtar sig. Timeoutgränsen väntar, inte en sänd EVAL, som kan landa efter fallback. Routingskrivningar jämför det exakta värdet som observerats av routingbeslutet, inte en ny läsning av mutationstid; en observerad miss eller en SQLite reservobservation jämförs med en frånvarande Redis nyckel. Föråldrade stift ersätts i en CAS, så ett sent kommando kan inte ersätta eller ta bort ett nyare, annorlunda stift. Redis läser atomiskt returnerar värdet och återstående server TTL; positiv PTTL (eller inget utgångsdatum) bestämmer livlighet, inte skribentens JSON tidsstämpel eller läsarens klocka. Lokala ögonblicksbilder kartlägger den återstående TTL till en lokal deadline; befintliga JSON nycklar förblir läsbara och deras råa byte behålls för CAS. Redis är den enda källan till sanning medan den svarar. Bekräftade delade upserts, beröringar och raderingar tar bort den lokala posten, installera eller uppdatera den aldrig. SQLite på Redis vägen innehåller endast den här instansens egna reservbeslut från Redis fel, timeouts eller tillträdesmättnad, TTL-begränsade som tidigare. En saknad lokal pin vid ett senare avbrott kostar ett nytt val (en prompt-cache miss), inte ett fel eller vräkt konto. Avvisade upserts returnerar den delade vinnaren och dess återstående TTL atomärt: ordinarie urval kontrollerar igen den mappade lokala deadline och använder en fortfarande levande kvalificerad vinnare, rör användning och loggning för det kontot utan en annan delad skrivning. Om den inte är tillgänglig behåller urvalet den lokala kandidaten, lämnar den delade pinkoden oförändrad och skickar ett felsökningsmeddelande. Avvisad CAS skriver inte SQLite; Redis fel, timeouts eller antagningsmättnad tillämpar den befintliga lokala operationen istället. Om en sänd mutations svar kommer efter timeout (accepterat, avvisat eller fel), tar ett synkront exakt serialiserat värde jämför-och-ta bort endast den byte-identiska timeout-fallback-raden. Det finns ingen väntan mellan den jämförelsen och raderingen; en nyare avbrottsskrivning bevaras. Guarded eviction tar bort det misslyckade kontots egen lokala pin även med Redis nere, och rensar den igen efter bekräftad delad vräkning. Väntande tidigare delade svar kan inte återställa en vräkt lokal pin eftersom delade framgångar aldrig skriver SQLite. Ett senare avbrott kan återställa ett konto; en senare accepterad delad skrivning finns endast i Redis. Redis missar konsulterar inte lokal reservtillstånd. Med föraren avstängd behåller nyvalda stift den äldre fyrfältsformen SQLite JSON ; endast Redis routing lägger till den hashade kontoidentiteten. Förhämtade stift kontrolleras igen vid deras utgångsgräns. Redis icke-lease-val läser om butiken, men synkron hyresavtalsplanering kan fortfarande använda en pin som vräkts mellan förhämtning och planering (ett accepterat fönster för bästa ansträngning). Ett leasingåtagande kan inte byta konto efter ett varaktigt anspråk: vid avvisad uppsägning behåller den den anspråkade kandidaten endast för den begäran och lämnar den delade vinnaren oberörd, så överenskommelsen mellan instanserna är begränsad på den vägen. Resten av tabellen gäller fortfarande: detta delar inte combo session stickiness, inbyggda Codex turn pins, kontosemaforer, lockouter, utgiftsgränser, konfiguration eller samtalsloggar.

Hårdvara: per instans samtidig lång `/v1/responses` är en** minnesbudget** fråga (heap + inflight-byte / #10110). `N` oberoende `DATA_DIR` multiplicerar fortfarande högar: värd RAM måste täcka `N × cgroup`, inte "en 16 Gi pod med N = 8." Aldrig `replicas > 1` på en SQLite fil.

Komponera skiss (två högar, två volymer — inte `deploy.replicas: 2`):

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

Densitet under processen (komprimering av HTTP isolatet) är [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Ett logiskt kluster i delat hållbart tillstånd är [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini regionala fel inuti Docker

Google AI Studio / Gemini API kan returnera HTTP 400 med FAILED_PRECONDITION och `User location is not supported for the API use.` En lyckad begäran på värden bevisar inte att behållaren använder samma utgående rutt. DNS -beställning, IPv4/IPv6 anslutning, VPN routing och konfigurerade proxyservrar kan skilja sig åt. Kontrollera [Google stödda regioner](https://ai.google.dev/gemini-api/docs/available-regions) samt den faktiska anslutningsvägen; Detta fel identifierar inte enbart en dålig API nyckel.

### Föredrar en anslutningsspecifik proxy

Använd OmniRoute[proxykonfiguration per anslutning](../ops/PROXY_GUIDE.md#4-level-proxy-system) för den berörda Gemini anslutningen och upprepa sedan** Testa anslutningen** och en liten förfrågan med samma modell. Detta håller routingändringen inriktad på den anslutningen. Kontrollera att proxyn är tillgänglig från behållaren och att anslutningen verkligen väljer den. Att ändra sträckan garanterar inte uppströms regional behörighet.

### Jämför värd- och containernätverk

Håll nyckeln, modellen och begäran identiska när du jämför autentiserade resultat; klistra aldrig in autentiseringsuppgifter, proxylösenord eller fullständiga auktoriseringsrubriker i ett problem. Inspektera först vilka adressfamiljer OS resolvern erbjuder, med samma kommando på värden och inuti behållaren:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Ersätt `omniroute` med tjänsten du kör (till exempel `omniroute-web`). Dessa kommandon skriver ut adressfamiljer utan autentiseringsuppgifter eller IP adresser. En returnerad `6` visar bara ett IPv6 DNS -resultat: det gör det** inte** bevisa en användbar IPv6 rutt eller API åtkomst. Där `curl` är installerat, jämför `curl -4 -I https://generativelanguage.googleapis.com` med `curl -6 -I https://generativelanguage.googleapis.com` i båda miljöerna. Ett HTTP svar bevisar anslutning för den sonden, även om det är ett oautentiserat fel; endast den autentiserade modellbegäran testar Gemini kvalificering.

### Alternativ på värdnivå: fungerande IPv6 och resolverpolicy

Reportern för [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) återställde åtkomst i sin miljö genom att aktivera container IPv6 och ändra val av glibc-adress. Behandla detta som ett miljöspecifikt alternativ. Bekräfta fungerande värd IPv6, container egress/routing och brandväggsregler innan du justerar resolverinställningarna. En privat ULA -adress i sig upprättar inte offentlig IPv6 anslutning.

För tjänster som redan är kopplade till Composes standardnätverk, aktiverar detta fragment IPv6 på det nätverket; behålla resten av din tjänst, portar, volymer och konfiguration:

```yaml
networks:
  default:
    enable_ipv6: true
```

För ett namngivet nätverk, aktivera det på nätverket som tjänsten faktiskt ansluter till. Docker kan allokera ett ULA undernät; välj ett explicit, icke-överlappande subnät endast när ditt nätverk kräver det. Se [Docker IPv6 nätverk](https://docs.docker.com/engine/daemon/ipv6/) och [Skriv nätverksalternativ](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

På en** glibc-baserad bild** , `/etc/gai.conf` kan ändra adressval. Det nuvarande förvaret Dockerfile använder Debian; anpassade musl-baserade bilder delar inte denna mekanism. Den rapporterade justeringen ändrar ULA etiketten från `label fc00::/7 6` till `label fc00::/7 1`. Börja från bildens fullständiga policytabell och bevara dess andra poster: att lägga till en `label` eller `precedence` -post ersätter den standardtabellen, så en fil som bara innehåller den ändrade raden är otillräcklig. [Glibc-konfigurationsreferensen](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumenterar denna semantik. Bind-montera den granskade filen skrivskyddad på `/etc/gai.conf` och återskapa tjänsten för att tillämpa den.

Detta ändrar OS -adressval för** all utgående trafik i den containern** . Det tvingar inte alla program att välja IPv6: Nodens DNS ordning och val av anslutning spelar också roll. I synnerhet föredrar `--dns-result-order=ipv4first` IPv4 och är inte ett botemedel mot ett IPv4-only fel. Se [Node DNS beställning](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Testa Gemini och dina andra leverantörer igen efter en förändring på värdnivå. För att rulla tillbaka, ta bort det anpassade `gai.conf` fästet, återställ den tidigare nätverkskonfigurationen och återskapa den berörda service/network under ett underhållsfönster. Att återskapa ett nätverk kan avbryta andra behållare som är anslutna till det; ta inte bort den beständiga datavolymen.

## Viktiga anmärkningar

- **SQLite WAL-läge:** `docker stop` bör tillåtas slutföras så att OmniRoute kan skriva tillbaka de senaste ändringarna till `storage.sqlite` via en kontrollpunkt. De medföljande Compose-filerna anger redan en stopptidsfrist på 40 sekunder. Om du kör avbildningen direkt ska du behålla `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Ange `true` om rutinmässiga säkerhetskopior och säkerhetskopior före skrivning hanteras externt. Migreringar av befintliga databaser kräver fortfarande en egen beständig säkerhetsögonblicksbild och ett skydd för massmigrering.
- **Databeständighet:** Montera alltid en volym till `/app/data` för att bevara databasen, nycklarna och konfigurationerna mellan omstarter av containern.
- **Portkonfiguration:** Åsidosätt miljövariabeln `PORT` för att ändra standardporten `20128`.

## Se även

- [Guide för VM-distribution](../ops/VM_DEPLOYMENT_GUIDE.md) — Konfiguration av VM + nginx + Cloudflare
- [Distributionsguide för Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Distribuera till Fly.io
- [Miljökonfiguration](../reference/ENVIRONMENT.md) — Fullständig referens för `.env`
