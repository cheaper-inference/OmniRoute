# 🐳 Docker Guide — OmniRoute (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Täielik Dockeriga juurutamise teatmik. Kiireks alustamiseks vaadake [README Dockerit käsitlevat jaotist](../README.md#-docker).

## Sisukord

- [Kiire jooks](#quick-run)
- [Keskkonnafailiga](#with-environment-file)
- [Docker Koosta](#docker-compose)
- [Saadaolevad profiilid](#available-profiles)
- [Konteinerite kõvenemine](#container-hardening)
- [Hosti CLI tööriistade konfigureerimine, kui OmniRoute töötab Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis külgkorv](#redis-sidecar)
- [Qdrant külgkorv](#qdrant-sidecar)
- [Tootmine Koosta](#production-compose)
- [Dockerfile'i etapid](#dockerfile-stages)
- [Kriitilised keskkonnamuutujad](#critical-environment-variables)
- [Docker Loo koos Caddyga (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Quick Tunnel](#cloudflare-quick-tunnel)
- [Pildisildid](#image-tags)
- [Armatuurlaua värskendused Docker](#dashboard-updates-in-docker)
- [Kättesaadavus: vaikimisi SQLite on ühe koopia](#availability-default-sqlite-is-single-replica)
- [Gemini piirkondlikud vead Docker s](#gemini-regional-errors-inside-docker)
- [Olulised märkused](#important-notes)

---

## Kiire jooks

> **Ise majutada ühes käsus?** Vaadake [isehosti juhendit](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (avaldatud pilt + Redis, ainult tagasisilmus, profiilivalikut pole). Allolev kiirkäivitus on ühe konteineri tee kasutajatele, kes juba käitavad Redis mujal.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Keskkonnafailiga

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
# Põhiprofiil (ilma CLI-tööriistadeta)
docker compose --profile base up -d

# CLI-profiil (sisseehitatud Claude Code, Codex ja OpenClaw)
docker compose --profile cli up -d

# Hosti profiil (eelkõige Linuxile; ühendab hosti CLI-binaarfailid kirjutuskaitstult)
docker compose --profile host up -d

# Veebiprofiil (Chromium/Playwright veebiseansi pakkujate jaoks)
docker compose --profile web up -d

# CLI ja CLIProxyAPI külgkonteineri kombineerimine
docker compose --profile cli --profile cliproxyapi up -d
```

## Saadaolevad profiilid

OmniRoute sisaldab peamiste juurutusviiside jaoks Compose'i profiile. Valige oma keskkonnale sobiv profiil.

| Profiil            | Teenus           | Millal kasutada                                                                                                                                        | Käsk                                         |
| ------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `base` (vaikimisi) | `omniroute-base` | Kasutajaliideseta server / minimaalne käituskeskkond, pakkujate CLI-sid pole kaasas                                                                    | `docker compose --profile base up -d`        |
| `cli`              | `omniroute-cli`  | Agenttöövood, mis kutsuvad välja `omniroute providers/setup/doctor`, ja kaasasolevad CLI-d (Codex, Claude Code, Droid, OpenClaw)                       | `docker compose --profile cli up -d`         |
| `host`             | `omniroute-host` | Linuxi hostid, mis soovivad hosti CLI-dele `network_mode`-laadset juurdepääsu, ühendades `~/.local/bin`, `~/.codex`, `~/.claude` jne kirjutuskaitstult | `docker compose --profile host up -d`        |
| `cliproxyapi`      | `cliproxyapi`    | [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) külgkonteineri käitamine pordil `8317` ülesvoolu CLI-puhverserveri jaoks                   | `docker compose --profile cliproxyapi up -d` |
| `web`              | `omniroute-web`  | Brauserit vajavad veebiseansi pakkujad: `gemini-web`, `claude-web`, `claude-turnstile` (ehitab `runner-web`; Chromium on kaasas)                       | `docker compose --profile web up -d`         |

> Mitut profiili saab kombineerida: `docker compose --profile cli --profile cliproxyapi up -d`.

## Konteinerite kõvenemine

Rakenduste `base`, `web`, `cli` ja `host` teenused `docker-compose.yml` kasutavad `cap_drop: [ALL]` ja `no-new-privileges:true` turvavalikut. Pilt töötab mitte-juurkasutajana `node` ja kuulab kõrgetel portidel, seega ei vaja see Linux võimalusi. Turvasuvand takistab protsessidel setuid-binaarfailide kaudu õiguste omandamist.

Ainult `cli` profiil kinnitab Docker pesa automaatse värskendaja jaoks. Vaadake jaotist [Escape Hatch: konfigureerige konteineri enda CLIs](#escape-hatch-configure-the-containers-own-clis-use-sparingly) turvamõjude jaoks.

Juurfailisüsteem jääb vaikimisi kirjutatavaks. `cli` profiil kirjutab CLI konfiguratsiooni ja vahemälud konteineri kodukataloogi, `web` profiil salvestab Chromiumi seansi oleku ja Next.js käitusaeg saab kirjutada vahemälu väljaspool `/app/data`.

Kui soovite proovida `base` profiiliga kirjutuskaitstud juurfailisüsteemi, salvestage see `docker-compose.yml` kõrval `docker-compose.override.yml` na. Koosta loeb alistamise automaatselt.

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

Olemasolev `/app/data` kinnitus jääb kirjutatavaks. Enne selle alistamise kasutamist tootmises testige oma töökoormust, kuna see võib vajada kirjutamist teistele teedele.

## Hosti CLI tööriistade konfigureerimine, kui OmniRoute töötab Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` ja armatuurlaud** Salvesta konfiguratsioon** nuppu kõik kirjutavad failid nagu `~/.codex/*.config.toml`. Need teed tähendavad ainult midagi masinas, kus CLI tegelikult jookseb. Käivitage need konteineris ja kirjutamine jõuab konteineri koju (`/home/node` — pilt jookseb `USER node`), kus ükski host CLI seda kunagi ei loe ja kus see visatakse konteineri uuesti loomise hetkel kõrvale.

OmniRoute tuvastab selle ja keeldub kirjutamast koos juhistega, selle asemel et teatada õnnestumisest, mida te ei saa kasutada: CLI väljub `2` ja API vastab `422` käsuga `containerEphemeralTarget: true`.

### Soovitatav: käivitage hostis CLI, OmniRoute-s Docker

Mahuti teenindab API; CLI konfigureerib teie hostitööriistad.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

See on õige valik, kui Codex, Claude Code, Cursor või muu sarnane töötab teie sülearvutis — mis on tavaline seadistus.

### Alternatiiv: ühendage hosti konfiguratsioonikataloogid (`host` profiil)

Kui soovite, et konteiner ise kirjutaks teie hosti konfiguratsiooni, ühendage kataloogid ja suunake `CLI_CONFIG_HOME` paigaldusjuurele. `host` profiil juba teeb seda:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Sidumine muudab tee usaldusväärseks: OmniRoute loeb `/proc/self/mountinfo` ja lubab kirjutada ühendatud teedele (ja kataloogidesse, mille lapsed on ühendatud, mis on täpselt ülaltoodud `/host-home` kuju), keeldudes siiski ühendamata teedest.

### Escape luuk: konfigureerige konteineri enda CLIs (kasutage säästlikult)

Kui CLIs on tõesti konteineris ( `cli` profiil), on kirjutamine tahtlik. Edastage `--allow-container-write` mis tahes `setup-*` käsule või määrake serveri jaoks `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true`. Kirjutamine jätkub hoiatusega, et see ei jää konteinerisse üle.

> **Turvahoiatus — `cli` profiil + `docker.sock` kinnitus.** `cli` profiil seob `/var/run/docker.sock`, et konteinerisisene automaatvärskendusseade saaks virna hostdeemonist uuesti luua (`src/lib/system/autoUpdate.ts` otsib selle pesa ja jätab Docker tee vahele, kui see puudub). See pistikupesa on** host-root usalduspiir** : kõik, mis selleni jõuab, juhib hosti Docker deemonit root — mida see saab luua, kontrollida, peatada ja eemaldada mis tahes hostil olevad konteinerid. Mõju:
>
> 1. **Ärge kunagi jätke `cli` profiili porti võrku.** Avalda see saidil `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — LAN-ühendusega `cli` profiil muudab mis tahes armatuurlaua tasemel RCE täielikuks hosti kompromissiks. 2.** Ärge siduge `cli` profiili täiendavaid hostikatalooge.** Docker pesa ja kõik muud kinnitused annavad konteinerile täieliku read/write teie failisüsteemi ja hosti konfiguratsiooni jaoks. Kui vajate projekti vaatamiseks tööriista, käivitage see kohapeal CLI binaarkoodiga — ärge ühendage seda `cli` konteinerisse.
>
> Kui te ei vaja konteinerisisene automaatset värskendamist, jätke `cli` profiil välja (`COMPOSE_PROFILES=core,redis` või lühem). Teised profiilid ei paigalda Docker pesa.
>
> Vt `docs/security/MITM-TPROXY-DECRYPT.md` (git; pole kompileeritud `/docs`) seotud ohumudeli MITM kohta ja `docs/security/SUPPLY_CHAIN.md` binaarse päritoluahela `codex`/`claude-code`/`droid`/`openclaw` kohta.

## Redis-külgkonteiner

OmniRoute kasutab Redist hajutatud päringusageduse piiraja ja jagatud vahemälu toetamiseks. Teenus `redis` on failis `docker-compose.yml` **alati määratletud** (sellel puudub profiilipiirang) ning see käivitub koos mis tahes muu profiiliga.

| Üksikasjad                  | Väärtus                                   |
| --------------------------- | ----------------------------------------- |
| Tõmmis                      | `redis:7-alpine`                          |
| Konteineri nimi             | `omniroute-redis`                         |
| Sisemine port               | `6379`                                    |
| Hostport (ülekirjutatav)    | `REDIS_PORT` (vaikimisi `6379`)           |
| Hostiliides (ülekirjutatav) | `REDIS_BIND_HOST` (vaikimisi `127.0.0.1`) |
| Andmeköide                  | `omniroute-redis-data` → `/data`          |
| Tervisekontroll             | `redis-cli ping` (10 s intervall)         |

Seotud keskkonnamuutujad:

- `REDIS_URL` — rakendusse sisestatav ühendusstring (vaikimisi `redis://redis:6379`).
- `REDIS_PORT` — Redis-konteineri hostipoolse pordivastenduse port.
- `REDIS_BIND_HOST` — hostiliides, millel port avaldatakse. Vaikimisi `127.0.0.1`.

> **Miks kasutatakse vaikimisi loopback-liidest:** külgkonteiner töötab ilma suvandita `requirepass` ja rakenduse
> konteinerid pääsevad sellele ligi compose'i võrgu kaudu (`redis:6379`) — avaldatud port on
> mõeldud ainult hostipoolsetele tööriistadele (`redis-cli`, kohalik `npm run dev`). Pordi avaldamine aadressil
> `0.0.0.0` muudaks autentimata Redise kättesaadavaks kõigile teie kohtvõrgu hostidele. Kui määrate
> `REDIS_BIND_HOST=0.0.0.0`, lisage teenuse väljale `command:` ka `--requirepass`.

**Redise keelamine** pole soovitatav (päringusageduse piiraja lülitub piiratud funktsionaalsusega mälupõhisele varulahendusele). Kui see on siiski vajalik, eemaldage või kommenteerige teenuseplokk `redis:` failis `docker-compose.yml` või vähendage selle eksemplaride arv nullini:

```bash
docker compose up -d --scale redis=0
```

## Qdrant külgkorv

`memory` profiil käitab Qdrant-d valikulise vektorite salvestusena. Vaadake jaotist [Mälusüsteem](../frameworks/MEMORY.md), millal seda kasutada.

Uus installimine ei vaja täiendavat sammu: `docker compose --profile memory up -d` loob tühja helitugevuse.

### Olemasoleva Qdrant helitugevuse täiendamine

Qdrant ei toeta kõrvalversioonide vahelejätmist ühes sõlmes: iga algus migreerib salvestusruumi eelmisest kõrvalversioonist. Praeguse pildi käivitamine vanemal köitel võib peatada käivitamisel `Failed to read segment state` abil. Enne uue koostamisfaili käivitamist liikuge `omniroute-qdrant-data`-köide läbi iga molli uusima paiga.

1. Peatage külgkorv ja salvestage köite koopia praegusesse kataloogi:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Käivitage iga versiooni üks kord, järjekorras. Silmus peatub esimese versiooni juures, mis ei käivitu või ei saa valmis:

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

3. Käivitage külgkorv uuesti: `docker compose --profile memory up -d`.

Jätke vahele versioonid, millel teie helitugevus on juba töötanud. OmniRoute v3.8.55 ja varem tarnitud Qdrant v1.12.4 ja v3.8.56 tarnitud v1.17.1; tsükkel algab versioonist 1.17.1, kuna see avab versiooniga 1.12.4 kirjutatud salvestusruumi.

Kui mõni samm ebaõnnestub, eemaldage `qdrant-upgrade` konteiner ja taastage `qdrant-storage.tgz` enne uuesti proovimist. OmniRoute töötab samal ajal: kui Qdrant pole kättesaamatu, langeb allalaadimine tagasi kohalikku poodi.

## Tootmine Koosta

Koos arendajaga töötava isoleeritud tootmise hetketõmmise jaoks kasutage `docker-compose.prod.yml`.

| Detail                      | Väärtus                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------- |
| Fail                        | `docker-compose.prod.yml`                                                               |
| Vaikimisi armatuurlaua port | `PROD_DASHBOARD_PORT=20130` (kaardistatud sisemisele `${DASHBOARD_PORT:-20128}`)        |
| Vaikimisi API port          | `PROD_API_PORT=20131`                                                                   |
| Pilt                        | `omniroute:prod` (ehitatud `runner-cli` sihtmärgist)                                    |
| Redis konteiner             | `omniroute-redis-prod` (`redis:8.8.6`, spetsiaalne `redis-prod-data` helitugevus)       |
| Andmemaht                   | `omniroute-prod-data` (nimega, püsis üle ümberehituste)                                 |
| Tervisekontrollid           | `node healthcheck.mjs` + `redis-cli ping`, mille `depends_on` on seotud Redis tervisega |

Kuidas kasutada:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Prod-pinn töötab paralleelselt arendaja koostamisega (erinevad konteinerite nimed, pordid ja mahud), nii et saate jätkata kohapeal itereerimist, kuni tootmine seisab.

## Dockerfile'i etapid

Hoidla tarnib mitmeastmelist Dockerfile'i (`Dockerfile`). Paljastatud on neli etappi; valige oma kasutusjuhtumi jaoks õige `target`.

| Lava          | Põhipilt              | Eesmärk                                                                                                                                                                                                                                                                             |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Installib deps (`npm ci --legacy-peer-deps`) ja käivitab `npm run build` (Turbopack vaikimisi — vt allpool ehitusaja ressursse)                                                                                                                                                     |
| `runner-base` | `node:26-trixie-slim` | Tootmisaeg koos Next.js eraldiseisva väljundiga.** Pakkuja CLIs komplekteeritud pole.**                                                                                                                                                                                             |
| `runner-cli`  | `runner-base`         | Lisab `git`, `docker.io`, `docker-compose` ja globaalse CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Valige see agentide töövoogude jaoks.**                                                                                                          |
| `runner-web`  | `runner-base`         | Lisab Playwright + Chromiumi brauseri (`--with-deps`) veebiseansi pakkujatele: `gemini-web`, `claude-web`, `claude-turnstile`.** Valige see, kui kasutate neid teenusepakkujaid** — tavaline pilt nurjub taotluse ajal ilma selleta (vt `-web` märkust jaotises Väljalaskekanalid). |

Konkreetse sihtmärgi loomine käsitsi:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Karastatud (DHI) variant

`Dockerfile.hardened` on lubatud pilt ainult puhverserveri juurutamiseks. See kopeerib OmniRoute rakenduse `runner-base` kujutisest kokkuvõttega kinnitatud Docker kõvastatud kujutisteks (DHI) sõlme käitusajaks ja töötab kui UID/GID `1000:1000`. Variantil pole veel avaldatud silti. Ehitage see kohapeal pärast `dhi.io`-sse sisselogimist.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Käitusaeg tarnitakse ilma kesta, npm-i, libsecreti või komplekteeritud pakkujata CLIs. Funktsioonid, mis käivitavad need CLIs, installivad manustatud teenuseid npm kaudu, loevad Linux võtmehoidjat libsecreti kaudu või käitavad käske `sh` kaudu, pole saadaval. Kujutise värskendamiseks ehitage uuesti üles ja juurutage see hostist ümber. Armatuurlaud ei saa seda paigas värskendada. Pilt jätab vahele `check-permissions.sh`, nii et see ei hoiata kirjutamatu andmemahu eest ega rakenda käitusaja baastee muudatusi.

### Ehitusaja ressursid

Kolm ehitusargumenti juhivad `builder` etapi maksumust. Need on ainult ehitusaegsed. — `OMNIROUTE_MEMORY_MB` (allpool) on eraldi käitusaegne nupp.

| Ehita arg                   | Vaikimisi | Mõju                                                                                   |
| --------------------------- | --------- | -------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`       | `0` ehitab veebipaketiga: väiksem tippmälu, aeglasem. `1` valib Turbopack.             |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`    | V8 kuhja lagi (`--max-old-space-size`) kudenud `next build` jaoks .                    |
| `OMNIROUTE_BUILD_WORKERS`   | `2`       | Toidab `CIRCLE_NODE_TOTAL`; Järgmine tuletab `workers = N - 1` leheandmete kogumiseks. |

`OMNIROUTE_BUILD_WORKERS` on see, kes kasvatab suure ehitaja peal ja keda kahtlustab, kui piiratud ehitus sureb** pärast** `✓ Compiled successfully`. Iga leheandmete töötaja on oma protsess, nagu ka ülem `next build` ise; reaalajas VPS reprodutseerimine (probleem #7518) mõõtis iga protsessi tippu RSS ~ 4,5 GB juures, sõltumata `NODE_OPTIONS` kuhja lipust (Turbopack kompileerib native/Rust mälus väljaspool V8 hunnikut). Vaikimisi `2` (→ 1 töötaja, kokku 2 protsessi) on määratud 16 GB / 4 vCPU GitHubi hostitud jooksja jaoks, mida avaldamise konveier kasutab. `8` (→ 7 töötajat) juures sai sellel jooksjal mälu otsa ja buildkit ebaõnnestus sammuga `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 töötajat) ei sobinud ikka veel, kui protsessi RSS mõõdeti tuletamise asemel otse. `tests/unit/docker-build-memory-budget.test.ts` teeb aritmeetika mõõdetud figuuri suhtes ja ebaõnnestub, kui kumbki nupp jooksjast välja kasvab.

Turbopack koostab native Rust mälu, mis elab** väljaspool** V8 hunnik, nii et `OMNIROUTE_BUILD_MEMORY_MB` ei seo seda. Mälu ülemmääraga hosti puhul SIGKILLed OOM killer teeb konstruktsiooni ilma veatekstita. — see lihtsalt peatub `Creating an optimized production build` keskel, mis loeb pigem hangu kui mälu otsas. Sellepärast on `Dockerfile` vaikimisi veebipakett (`OMNIROUTE_USE_TURBOPACK=0`), erinevalt `npm run dev` / `npm run build`, kus Turbopack on koodi vaikeväärtus: tühi `docker build .`, millel puuduvad ehitusargid (mida Raudtee ja muud ühe klõpsuga hostid töötavad), ei tohi vaikselt surra mälupiiranguga ehitajal. Avaldatud pildid läbivad `OMNIROUTE_USE_TURBOPACK=0` juba selgesõnaliselt `docker-publish.yml`. Rohke RAM ehitaja puhul valige kiiremaks ehitamiseks Turbopack :

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` on lubatud, nii et `next build` käitab vanemat** ja** töötaja protsess ja igaüks austab `OMNIROUTE_BUILD_MEMORY_MB` eraldi. Suurendage konteineri ülemmäära umbes kaks korda, mitte üks kord.

Sellel puul mõõdetuna (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler   | Konteinerite lagi | Tulemus                                |
| --------- | ----------------- | -------------------------------------- |
| Turbopack | 8 GiB / 16 GiB    | OOM-tappis mõlema juures, vaikselt     |
| veebipakk | 8 GiB             | ehitustööline SIGKILLed                |
| veebipakk | 12 GiB            | õnnestus, saavutas haripunkti 11,1 GiB |

### Käitusaja vaikesätted

`runner-base` eksporditud vaikeväärtused: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Mälu käitumine Docker:

- Pilt määrab `OMNIROUTE_MEMORY_MB=1024` ja tuletab sellest `NODE_OPTIONS=--max-old-space-size=1024`.
- Tegeliku serveriprotsessi käivitab iseseisev käivitaja, mis loeb `OMNIROUTE_MEMORY_MB` ja lisab `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Sõlm kasutab viimast korduvat `--max-old-space-size` väärtust, seega juhib `OMNIROUTE_MEMORY_MB` seadistus efektiivset Docker kuhja piirangut.
- Kuna pilt määrab selle alati, ei kehti Docker all kunagi käivitusprogrammi enda RAM-kalibreeritud tagavara. Tõstke seda töökoormuse jaoks selgesõnaliselt (tabel allpool). `2048` on kodeerimisagendi `/v1/responses` jaoks endiselt liiga väike.

<a id="runtime-ram-for-coding-agents"></a>

### Kodeerivate ainete käitusaegne RAM

Vaikimisi 1 GiB Docker on dashboard/light-chat põrand, mitte tootmismaht. Pikad `POST /v1/responses` kehad (sadu sõnumeid, kümneid tööriistu) säilitavad tihendamise ajal mitu mälus olevat graafikut. Kaks kattuvat ~ 3 MiB / ~ 750 000 märgi taotlust katkestasid V8** 12 GiB** vana tühik (`FATAL ERROR: Reached heap limit`) ja tabas ka 16 GiB cgruppi OOM. Vaadake [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Suurus** cgroup `--memory` kuhja kohal** — loomulikud puhvrid, SQLite ja tihendamise vaheühendid asuvad väljaspool V8.

| Töökoormus                             | `OMNIROUTE_MEMORY_MB`     | Konteiner / cgrupp   | Märkmed                                                                           |
| -------------------------------------- | ------------------------- | -------------------- | --------------------------------------------------------------------------------- |
| Armatuurlaud, üks kerge vestlus        | `1024` (pildi vaikeseade) | ≥2 GiB               |                                                                                   |
| Üks kodeeriv agent (Claude/Codex/Grok) | `8192`                    | ≥10 GiB              | Tüüpiline ühe seansi `/v1/responses`                                              |
| Kaks samaaegset pikka `/v1/responses`  | `10240`–`12288`           | ≥12–16 GiB           | Mõõdetud V8 katkestus ~ 12 GiB kuhja juures                                       |
| Kolm + samaaegset pikka konteksti      | ärge tehke ühte protsessi | serialize / more RAM | Vaikimisi raskekaalu luba on 1 lennu ajal; selle ilma RAM tõstmine taastab abordi |

`omniroute serve` paljas metallil kalibreerib ~ 35% RAM (klambriga `[512, 4096]`), kui `OMNIROUTE_MEMORY_MB` on** määramata** . Docker määrab alati `1024`, nii et kalibreerimine ei toimu kunagi ametlikus pildis.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kriitilised keskkonnamuutujad

Lisaks failis [ENVIRONMENT.md](../reference/ENVIRONMENT.md) dokumenteeritud vaikeväärtustele on Dockeris käitamisel kõige olulisemad järgmised muutujad:

| Muutuja                       | Otstarve                                                                                                                                                                                                                                                                                                      | Vaikeväärtus              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocketi silla jagatud saladus. **Tootmiskeskkonnas nõutav** — määrake tugev juhuslik string.                                                                                                                                                                                                               | määramata (tuleb määrata) |
| `REDIS_URL`                   | Kiirusepiiraja / vahemälu taustteenuse ühendusstring                                                                                                                                                                                                                                                          | `redis://redis:6379`      |
| `REDIS_PORT`                  | Komplekti kuuluva Redise konteineri hostipoolne port                                                                                                                                                                                                                                                          | `6379`                    |
| `REDIS_BIND_HOST`             | Hostiliides, millel komplekti kuuluva Redise port avaldatakse (tagasisideaadress, kui te ei lisa autentimist)                                                                                                                                                                                                 | `127.0.0.1`               |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Hosti tee, mis ühendatakse isevärskenduse töövoogude jaoks `cli` profiilis asukohta `/workspace/omniroute`                                                                                                                                                                                                    | `.` (praegune kataloog)   |
| `OMNIROUTE_MEMORY_MB`         | Dockeris töötava autonoomse serveri Node'i kuhjamälu ülempiir käitusajal; alistab ülaltoodud tõmmise vaikeväärtuse. Programmeerimisagendid: `8192`+ (vt [käitusaegne muutmälu](#runtime-ram-for-coding-agents)).                                                                                              | `1024`                    |
| `DASHBOARD_PORT` / `API_PORT` | Alistab juhtpaneeli (20128) ja API (20129) avaldatud pordid                                                                                                                                                                                                                                                   | `20128` / `20129`         |
| `APP_BIND_HOST`               | Hostiliides, millel docker-compose avaldab juhtpaneeli/API/live-WS-i pordid. Väärtusega `REQUIRE_API_KEY=false` (vaikeväärtus) teeb `0.0.0.0` anonüümse `/v1` puhverserveri kohtvõrgule kättesaadavaks — laiendage juurdepääsu ainult väärtusega `REQUIRE_API_KEY=true` või eespaikneva pöördpuhverserveriga. | `127.0.0.1`               |
| `CLIPROXY_BIND_HOST`          | Hostiliides, millel docker-compose avaldab `cliproxyapi` kaaskonteineri — selle andmeköide sisaldab teenusepakkuja identimisteavet.                                                                                                                                                                           | `127.0.0.1`               |
| `OMNIROUTE_PLUGINS_DIR`       | Kataloog, mida käitusaegne pistikprogrammide skanner loeb ja kuhu see pistikprogramme installib. Määrake see, kui pistikprogrammid ühendatakse sidumishaakena: vaikeväärtus järgib muutujat `HOME`, mida tõmmis ei pruugi eksportida.                                                                         | `~/.omniroute/plugins`    |
| `OMNIROUTE_BASE_PATH`         | URL-i alamtee, kui rakendus avaldatakse pöördpuhverserveri taga (nt `/omniroute`)                                                                                                                                                                                                                             | _(tühi = juur)_           |
| `NEXT_PUBLIC_BASE_URL`        | Avalik brauseri lähtekoht koos alamteega (nt `https://host/omniroute`)                                                                                                                                                                                                                                        | määramata                 |
| `PROD_DASHBOARD_PORT`         | Faili `docker-compose.prod.yml` hostipoolne juhtpaneeli port                                                                                                                                                                                                                                                  | `20130`                   |
| `CLIPROXYAPI_PORT`            | Kaaskonteineri `cliproxyapi` hostipoolne port                                                                                                                                                                                                                                                                 | `8317`                    |

## Pöördpuhverserver alamteel (Traefik / nginx)

Next.js `basePath` on koostatud eraldiseisvaks kogumiks. OmniRoute salvestab küpsetatud väärtuse sentinel-faili rakenduse juurtes (kirjutatakse `npm run build` ajal; loeb `scripts/docker/ensure-docker-base-path.mjs`) ja võrdleb seda `OMNIROUTE_BASE_PATH` kui konteiner käivitub. Kui need erinevad ja pilt on loodud domeeni juure jaoks, kirjutab sisestuspunkt ümber eraldiseisvad manifestid, manustatud `basePath`/`assetPrefix` -literaalid (järgmised 16 renderdab SSR vara URLs ainult `assetPrefix` — plaaster peegeldab sellesse URLs ), küpsetatud `/_next/static` varade manifests preferenced, import leheküljed) ja klient `process.env` shim enne `node dev/run-standalone.mjs` käitamist.

### Koosta järg (soovitatav)

Määrake mõlemad muutujad `.env`, seejärel ehitage uuesti nii, et pilt ja käitusaeg ühtivad:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` edastab `OMNIROUTE_BASE_PATH` d Docker build-arg-ina ja käituskeskkonna muutujana.

### Eelehitatud juurkujutis + käitusaja alamtee

Avaldatud `cheaperinference/omniroute:*` kujutised on loodud domeeni juure jaoks. `OMNIROUTE_BASE_PATH` saate siiski määrata käitusajal; konteiner paikab komplekti käivitamisel üks kord. Siduge see sobiva avaliku päritoluga:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Konfigureerige pöördpuhverserveri edastamiseks** täis** välistee (ära eemalda eesliidet). Traefik peaks suunama `PathPrefix(`/omniroute `)` konteinerisse ilma `StripPrefix`, nii et Next.js võtab vastu `/omniroute/...` ja teenindab `/omniroute/_next/...` i varasid.

Docker tervisekontroll uurib kerge `/healthz` elutsükli lõpp-punkti, mille eesliide on aktiivne `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` jääb human/dashboard diagnostika jaoks kättesaadavaks; konteineri HEALTHCHECK sellele tagasi suunamiseks (näiteks sügavamaks tervisekontrolliks), määrake `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. See tee on a** sügav** kontrollige (DB + monitooringu kokkuvõte) — sobib Docker harvaesineva `HEALTHCHECK` jaoks, kui lubate uuesti, kuid** mitte** Kubernetes `livenessProbe` intervallidele.

Orkestritele (Kubernetes, Nomad jne):

| Sond             | Eelista                                                          | Vältida                                                              |
| ---------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| Elavdus          | HTTP `GET /livez` või TCP põhipordis (`PORT`, vaikimisi `20128`) | `/api/monitoring/health` kui elavus                                  |
| Valmisolek       | HTTP `GET /healthz`                                              | Tihedad ajalõpud, mis käsitlevad sündmusetsüklit hõivatud kui surnud |
| Sügav / blackbox | `/api/monitoring/health`                                         | —                                                                    |

`/healthz` teatab protsessi elutsüklist (`ok` / `starting` / `stopping`). `/livez` on ainult protsessi elus (200 alati, kui töötleja saab käivitada; see ei oota valmisolekut). Mõlemad töötavad endiselt samas sõlme sündmuste tsüklis nagu päringu käsitlemine, nii et CPU-ga seotud kataloog või tihendustööd võivad — hõivatud ≠ surnud edasi lükata. Kui HTTP sondid aeguvad, eelistage TCP elavust. Täielikud sondi juhised: [seirejuhend — Kubernetese sondi soovitused](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Loo koos Caddyga (HTTPS Auto-TLS)

OmniRoute saab Caddy automaatse SSL varustamise abil turvaliselt paljastada. Veenduge, et teie domeeni DNS A kirje osutaks teie serveri IP.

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

Caddy määrab ülesvoolu konteineri jaoks standardsed edasisaatmispäised. OmniRoute kasutab `NEXT_PUBLIC_BASE_URL` OAuth tagasihelistamiste ja loodud avalike linkide kanoonilise avaliku lähtekohana; Autenditud armatuurlaua kirjutised kasutavad sama päritolu päringuid pluss seansiga seotud CSRF kaitse. Lubage `OMNIROUTE_TRUST_PROXY` ainult täpsemate juurutuste jaoks, kui soovite, et OmniRoute tuletaks avaliku päritolu usaldusväärsetest edasisaadetud päistest selgesõnalise konfiguratsiooni asemel.

## Cloudflare Quick Tunnel

Dockeri juurutuste töölauatugi sisaldab ühe klõpsuga **Cloudflare Quick Tunnelit** lehel `Dashboard → Endpoints`. Esmakordsel lubamisel laaditakse `cloudflared` alla ainult vajaduse korral, käivitatakse ajutine tunnel teie praeguse `/v1` lõpp-punktini ning genereeritud `https://*.trycloudflare.com/v1` URL kuvatakse otse teie tavapärase avaliku URL-i all.

Lõpp-punktide tunnelipaneele (Cloudflare, Tailscale, ngrok) saab lehel `Settings → Appearance` kuvada või peita ilma aktiivse tunneli olekut muutmata.

### Märkused tunneli kohta

- Quick Tunneli URL-id on ajutised ja muutuvad pärast iga taaskäivitust.
- Quick Tunneleid ei taastata pärast OmniRoute'i või konteineri taaskäivitamist automaatselt. Vajaduse korral lubage need töölaualt uuesti.
- Hallatud installimine toetab praegu Linuxit, macOS-i ja Windowsi arhitektuuridel `x64` / `arm64`.
- Hallatud Quick Tunnelid kasutavad vaikimisi HTTP/2 transporti, et vältida piiratud konteinerikeskkondades QUIC UDP puhvri häirivaid hoiatusi. Kui soovite muud transporti, määrake `CLOUDFLARED_PROTOCOL=quic` või `auto`.
- Dockeri tõmmised sisaldavad süsteemi CA-juursertifikaate ja edastavad need hallatud `cloudflared`-ile, mis väldib TLS-i usaldusvigu tunneli konteineris käivitamisel.
- Kui soovite, et OmniRoute kasutaks allalaadimise asemel olemasolevat binaarfaili, määrake `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`.

## Pildisildid

| Pilt                         | Tag      | Suurus              | Kirjeldus                                                 |
| ---------------------------- | -------- | ------------------- | --------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB tihendatud | Kõrgeim** avaldatud** stabiilne SemVer (mitte git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB tihendatud | Kinnitage selle klassi silt GitOps jaoks                  |

Samad pildid avaldatakse kolmes hoidlas, samade arhitektuuripõhiste kokkuvõtetega: `cheaperinference/omniroute` (Docker Hub, organisatsioon Cheaper Inference, alates 3.8.53), `ghcr.io/cheaper-inference/omniroute` ja pärand `diegosouzapw/omniroute`, mis säilitab oma tõmbeajaloo ja saab endiselt kõik väljalasked. Olemasolevaid `diegosouzapw/omniroute` juurutusi uuendatakse pidevalt; pildi nime vahetamine on valikuline. Allolev `:next` / `:next-web` väljalaskeeelne kanal avaldatakse ainult `diegosouzapw/omniroute` ja GHCR jaoks.

Mitme platvormi manifest: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker valib sobiva arhitektuuri automaatselt; edastage `--platform linux/amd64`, kui peate ARM hostidel AMD64 emulatsiooni sundima.

<a id="release-channels"></a>

### Väljalaskekanalid

OmniRoute avaldab eraldi Docker kanalid stabiilsete väljaannete, aktiivse väljalaskeharu testimise ja arendusversioonide jaoks.

| Kanal                           | Allikas                                | Muutuvus                      | Soovitatav kasutamine                                                                                                                |
| ------------------------------- | -------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `:<version>` / `:<version>-web` | Signed/versioned väljalase             | Muutumatu                     | Tootmisjuurutused, mis kinnitavad täpse versiooni                                                                                    |
| `:latest` / `:latest-web`       | Kõrgeim** avaldatud** stabiilne SemVer | Muutuva stabiilne osuti       | Järgib stabiilseid väljalaseid** pärast** SemVer avaldamistöö, mida — teeb** mitte** rada `main` või avaldamata `release/v*` commits |
| `:next` / `:next-web`           | Praegune vaikimisi `release/v*` haru   | Muutuva väljalaskeeelne osuti | Testitakse parandusi, mis on jõudnud aktiivse väljalaske harusse, kuid pole veel stabiilses versioonis                               |
| `:main` / `:main-web`           | `main` filiaal                         | Muutuv arendusnäidik          | Ainult arendus- ja integratsioonitestid                                                                                              |

#### Veebisessiooni pakkujad: `-web` pildid

Iga ülaltoodud kanal toimib `-web` märgendina (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), mis on koostatud `runner-web` etapist — sama pildi pluss Playwright ja Chromiumi brauserist. Tavaline pilt saadetakse** ilma** kroom; `gemini-web`, `claude-web` ja `claude-turnstile` vajavad seda.

Tõrge lükatakse edasi, mitte käivitusaeg: need pakkujad loetlevad oma mudelid ja kuvavad armatuurlaual ühendatuna ning ainult esimene taotlus ebaõnnestub

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Kui kasutate neid teenusepakkujaid, tõmmake selle kanali `-web` silt, mida olete juba — midagi muud ei muutu. npm/CLI -installi puhul (ilma Docker kujutiseta) on samaväärne puuduv osa brauseri binaarfail: käivitage hostis `npx playwright install chromium`.

#### Väljalaskeeelse kanali kasutamine

`next` kanal ehitatakse igal tõukel ümber praegusele `release/v*` vaikeharule ja avaldatakse nii AMD64 kui ka ARM64 jaoks. Vanemad hooldusharud ei saa seda üle kirjutada. Kanal pakub tõmbatavat pilti paranduste jaoks, mis on enne järgmise stabiilse sildi lõikamist aktiivse väljalaskeharuga liidetud.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Rakenduse Docker Compose puhul alistage valitud profiilis kasutatav pildimärgend, seejärel tõmmake ja looge teenus uuesti:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Ohutus ja tagasipööramine

`next` on ujuv eelväljalaskekanal. See võib muutuda igal vajutamisel aktiivse vabastusharule ja on** tootmist ei toetata** . Kinnitage pildi kokkuvõte konkreetse järgu hindamisel:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Enne testimist varundage OmniRoute andmemaht või sideühendusega andmekataloog. Tagasipööramiseks taastage varem kasutatud stabiilne versioon või seedige ja looge konteiner uuesti.

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Vabastusharu ehitamine ei saa kunagi liigutada `latest`; stabiilset osutit võib edendada ainult sobiv stabiilne semantiline versioon. `next` pildid säilitavad väljalaskekujutise kontrolli ja blokeerivad KRIITILISE haavatavuse värava.

**`latest` ei ole giti valuutagarantii.** Ühendatud parandused `main` või aktiivses `release/v*` -harus on** mitte** `:latest` kuni avaldatakse stabiilne SemVer pilt ja avaldamistöö edendab `:latest` (sama kokkuvõte mis sellel SemVer). Kui `latest` näib olevat külmunud, samas kui GitHub juba näitab parandust, tõmmake väljalaskeharu testimiseks `:next` või oodake SemVer silti.

| Sa tahad                                                               | Kasuta                                   |
| ---------------------------------------------------------------------- | ---------------------------------------- |
| GitOps / toodang, mis ei tohi triivida                                 | Kinnitage `:X.Y.Z` (või pildi kokkuvõte) |
| Järgige avaldatud stalle ja nõustuge iga väljalaskega uuesti loomisega | `:latest`                                |
| Testige avaldamata `release/v*` toimeid                                | `:next` (mitte tootmine)                 |
| Testi `main`                                                           | `:main` (mitte tootmine)                 |

## Juhtpaneeli uuendused Dockeris

Avaldatud tõmmisest loodud konteiner ei saa iseennast asendada. Kui OmniRoute tuvastab, et see töötab
konteineris (puudub `.git`-väljavõte ja tegemist pole npm-i installiga), kuvab avalehe juhtpaneeli uuendusriba
npm-i/git-i juhiste asemel käivitatavat hostikäsku koos kopeerimisnupuga:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Teenuse nimi pärineb muutujast `AUTO_UPDATE_SERVICE` (vaikeväärtus on `omniroute`, faili
`docker-compose.selfhost.yml` teenus). `pull` uuendab ainult liikuvat silti (`latest`, `next`); fikseeritud
`:X.Y.Z` sildi korral muutke esmalt silti.

### Ühe klõpsuga uuendused hosti päästikufaili abil

Et **Uuenda kohe** töötaks ilma `/var/run/docker.sock`-i haakimata (mis annab konteinerile
hostis juurkasutaja õigused — vt eespool olevat `cli` profiili hoiatust), määrake OmniRoute’i teenuses
`DOCKER_UPDATE_TRIGGER_FILE` ja käivitage hostis jälgija:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Tee peab asuma kataloogis `DATA_DIR` (suhtelised väärtused lahendatakse selle suhtes); kõik muu
lükatakse tagasi. Seejärel kirjutab **Uuenda kohe** sellesse faili
`{ "requestedAt": "...", "targetVersion": "X.Y.Z" }`, vastab koodiga `202` ning juhtpaneel küsitleb
aadressi `/api/system/version`, kuni uus versioon töötab, ja laadib lehe uuesti. Selles režiimis ei
käivita OmniRoute kunagi kesta- ega Dockeri käsku. Nagu kõigi uuendamistoimingute puhul, võetakse
taotlus vastu ainult tagasisideahela-/LAN-klientidelt.

Sidushaagitud andmekataloog annab hostile jälgimiseks püsiva tee. `systemd` näidisüksused
(kohandage `/srv/omniroute` kataloogiks, mis sisaldab teie compose-faili ja kataloogi `data/`):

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

Teenus eemaldab taotluse enne tõmbamist, et nurjunud käivitus ei jääks korduma. Ilma
`DOCKER_UPDATE_TRIGGER_FILE`-ita säilitab juhtpaneel käsitsi käskude töövoo.

## Kättesaadavus: vaikimisi SQLite on ühe koopia

Stock Docker / Kubernetes OmniRoute on** üks sõlm töötleb + üks SQLite kirjutaja** . Kõrge kättesaadavus on** ei toetata** sellel topoloogial.

| Piirang                              | Tagajärg                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Üksik koopia                         | Tee** mitte** mastaabis lao juurutusi, suunates koopiad ühele SQLite failile. SQLite serialiseerib kirjutisi, kuid OmniRoute protsessi-kohalikud piirangud ja vahemälud ei ole kooskõlastatud ning andmebaasi taastamine võib jätta teise protsessi kirjutamise vanasse faili. Võrguköidetel, nagu NFS või CIFS, võib fail siiski rikutud olla. |
| Loo uuesti / taaskäivitage           | **Täielik katkestus** SSE, armatuurlaua seansside ja mälu oleku kohta. Iga ühendatud klient langeb. Uued päringud tühja lõpp-punkti akna ajal saavad pöördpuhverserveri**`502 Bad Gateway: Unknown error`** , mitte OmniRoute JSON — kliendid ei suuda seda teenusepakkuja tõrkest (#11015) eristada.                                           |
| Sama sündmusetsükkel nagu `/healthz` | Hõivatud kataloog või tihendusmärk võib sondi andmist edasi lükata. Kubernetesis võib lühike elavuse ajalõpp põhjustada kubeleti taaskäivitamise** ainult** koopia.                                                                                                                                                                             |

**Sondi maatriks** (vt ka [Kubernetese sondi soovitusi](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sond             | Sihtmärk                                                 | Ärge kasutage                                                        |
| ---------------- | -------------------------------------------------------- | -------------------------------------------------------------------- |
| Elavdus          | TCP `PORT` (vaikimisi `20128`) või pehme HTTP `/healthz` | `/api/monitoring/health`                                             |
| Valmisolek       | HTTP `GET /healthz`                                      | Tihedad ajalõpud, mis käsitlevad sündmusetsüklit hõivatud kui surnud |
| Sügav / inimesed | `/api/monitoring/health`                                 | Automatiseeritud kubeleti elavus                                     |

**Uuendused:** eeldada, et iga seanss langeb. Kui saate, tühjendage kliendid; SQLite vaikevärskendust ei toimu. Docker taaskäivituspoliitika taaskäivitab väljuva konteineri. `HEALTHCHECK` aruandlus `unhealthy` ei taaskäivita iseenesest töötavat konteinerit.

Valmis manifestid ja Helmi diagramm reaalajas `deploy/kubernetes/` ja `deploy/helm/omniroute/` — puhul vaadake [Kubernetese juurutusjuhendit](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetesi katkend a** üksik koopia** (Nõutav on uuesti loomine; ärge tõstke `replicas` ühe SQLite faili vastu):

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

`preStop` sleep laseb kube'il loobuda teenuse lõpp-punktidest enne SIGTERM d nii** uus** liiklus lakkab tabamast surevat protsessi. Lennu ajal `/v1/responses` SSE tühjendatakse kuni `SHUTDOWN_TIMEOUT_MS` (vaikimisi 30 s) raskekaalu sissepääsulepingute (#11015) kaudu. Uued taotlused, mis ikka protsessi jõuavad, saavad `503` + `Retry-After: 5`. Tühja lõpp-punkti tühiku taasloomine, kuni asendus on valmis, jääb raskeks katkestuseks — mis on SQLite topoloogia, mitte sondi vale konfiguratsioon.

Väline Postgres / mitmekirjutaja HA on** mitte** dokumenteeritud aktsiatee. Kui vajate HA, säilitage üks koopia või käivitage topoloogia, mida projekt on eraldi testinud ja dokumenteerinud. Postgres/MySQL teos elab [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Kuni selle tarnimiseni on ainus toetatud viis paljundamiseks** suur** `/v1/responses` võimsus on N sõltumatut protsessi (järgmine jaotis), mitte `replicas > 1` ühel köitel.

## Scale-out: N sõltumatut protsessi

### Codex märgi rotatsiooni omandiõigus

Ühe Codex konto koopiad ei tohi selle ühekordselt kasutatavat värskendusluba iseseisvalt tarbida. Juhtudel, mis tarbivad ainult sünkroonitud mandaate, määrake `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Jätke see ühe pööramise omanikule määramata. Iga protsess vajab ikkagi oma `DATA_DIR`; see suvand ei jaga SQLite ega paku lubade sünkroonimist ega hajutatud lukku.

Passiivne eksemplar loeb ühenduse uuesti, kui on vaja värskendust, ja võtab kasutusele ainult erineva, aegumata juurdepääsuloa. Vastasel juhul on värskendamine keelatud ilma ühendust aegumata või desaktiveerimata või värskenduslüliti tõrkeid arvestamata. Tõelised ülesvoolu autentimise tõrked kasutavad endiselt tavalist rikete arvestust, eksponentsiaalset jahtumist ja tavalist kliendi viga; konto deaktiveerimine jääb püsivaks. Sünkroonige omaniku pööratud märgid enne juurdepääsulubade aegumist (vaikimisi ennetav värskendusviis on viis minutit) või importige Codex autentimisfail uuesti. Passiivne import salvestab tarnitud märgid ilma neid loa lõpp-punktis kinnitamata. Manuaalne dashboard/API refresh tagastab `409 refresh_disabled`; uued OAuth sisselogimised on muutumatud. Vaata [keskkonnaviiteid](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

One Node protsess on** üks V8 hunnik** . Kaks kattuvat ~ 3 MiB / ~ 750k-märgiga kodeerimisagent `POST /v1/responses` (RTK + Caveman) katkestavad selle kuhja ~ 12 Gi (`FATAL ERROR: Reached heap limit`) juures ja võivad OOM 16 Gi crühma. Vaadake [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). See mõõtmine on a** mälu-eelarve** hoiatus, mitte toote hard-max kahe samaaegse pika `/v1/responses`. Raskekaalulise vestluse lubamist piirab automaatselt tuletatud sisestusbaitide eelarve (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`), mille suurus on sama V8/cgroup ülemmäära järgi. — alistamine seda ülespoole (või pärand `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` päringute arvu ülemmäära määramine) juba suure protsessi korral taastab katkestamise. Väikesed vestlused, `/healthz`, `/v1/models` ja MCP on** mitte** selles korgis.

### Üks protsess: rohkem kui kaks pikka `/v1/responses`

A** terve** protsess (hunnik allpool `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, vaikimisi `0.75`)** võib** käitage rohkem kui kahte samaaegset pikka `POST /v1/responses` kui kogu protsessi hõlmavas lennubaidieelarves (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) on veel ruumi. Kehad, mille väärtus on `OMNIROUTE_CHAT_LARGE_BODY_BYTES` või kõrgem (vaikeväärtus 256 KiB), võtavad sama raskekaalu rendilepingu kui struktuursed päringud ja kasutavad sama [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` põgenemist (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Kümned samaaegsed pikad SSE kliendid (operaatorid vajavad sageli 40–50) on a** mälu-eelarve** küsimus — suurus hunnik + primary/headroom pesad + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — ei ole range "max 2" tootelimiit. Survehunnik kaob endiselt uuesti proovitava `503`, nii et #7849 ei naase.

To** hunnikuid korrutada** (iseseisvad V8 vanad ruumid)** täna** :

| Tee                                                                                                                                   | Ärge tehke                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Jookse** N containers/pods** , igaühel oma** oma** `DATA_DIR` / maht                                                                  | Määra `replicas > 1` ühe SQLite faili vastu                  |
| Suurus raske lennu ajal + terve pearuumi kuhja / lennubaidi eelarvest; 1–2 on konservatiivne #7849 vaikeväärtus, mitte kõva toote max | Andke ühele protsessile 8 × RAM ja piiramatu arvu ülempiir   |
| Valikuline: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` jaoks** jagatud kvoodiloendurid**                                    | Kohtle Redis jagatud SQLite — see pole nii                   |
| Dubleerige pakkuja saladused igasse eksemplari (või aktsepteerige partitsioonidega armatuurlaudu)                                     | Kõigil juhtudel on oodata ühte armatuurlauda / ühte kõnelogi |
| Esiosa mis tahes koormuse tasakaalustajaga; kleepuv API klahvi või seansi abil piisab                                                 | Nõua müüjaspetsiifilist suurusteadlikku vahevara             |

Seansi ja konto afiinsust saab jagada ka Redis kaudu: määrake igale protsessile `OMNIROUTE_SESSION_AFFINITY_STORE=redis` ja `REDIS_URL` sama `REDIS_KEY_PREFIX` ja positiivse `sessionAffinityTtlMs` sätetega. Nööpnõelad lahendavad räsistatud kasutuskonto identiteedid iga protsessi sobiliku kohaliku ühenduse jaoks, seega ei pea OAuth kontodel, millel on identiteedi metaandmed, olema vastavat ühendust IDs. Tuntud konto identiteedid on tihvtide eraldusvõimes ja valvatud väljatõstmises ülimuslikud vastuolulise kohaliku IDs ees; identiteedita kirjed (või identiteedita väljatõstmise helistajad) säilitavad ID pärandkaitse. Stabiilse kasutusidentiteedita kontod nõuavad siiski IDs sobitamist. Redis vead või üle 100 ms kõned langevad tagasi kohalikule SQLite. Iga Redis afiinsussalv seab silmapaistvate toimingute piiriks 8, möödub Redis kohe, kui see on täis, ja vabastab teenindusajad alles siis, kui aluseks olev töö laheneb, mitte helistaja tähtajal. Redis katkestuse ajal pole jagatud tõde: iga eksemplar langeb tagasi oma kohaliku afiinsusega, seansid võivad eksemplari kohta kord uuesti kinnitada ja eksemplarid võivad erineda. Kleepuvus koondub uuesti läbi Redis, kui see taastub. Ajalõpu piirid ootavad, mitte saadetud EVAL, mis võib pärast tagasilööki maanduda. Marsruutimise kirjutised võrdlevad marsruutimise otsusega täheldatud täpset väärtust, mitte värsket mutatsiooniaja lugemist; täheldatud möödalaskmist või SQLite varuvaatlust võrreldakse Redis klahvi puudumisega. Vananenud tihvtid asendatakse ühes CAS, nii et hilinenud käsk ei saa asendada ega kustutada uuemat erinevat tihvti. Redis loeb atomaarselt tagastab väärtuse ja ülejäänud serveri TTL; positiivne PTTL (või aegumise puudumine) määrab elavuse, mitte kirjutaja JSON ajatempel või lugeja kell. Kohalikud hetktõmmised kaardistavad selle järelejäänud TTL kohaliku tähtajani; olemasolevad JSON -klahvid jäävad loetavaks ja nende töötlemata baidid säilitatakse CAS jaoks. Redis on ainus tõe allikas, kui see vastab. Kinnitatud jagatud muudatused, puudutused ja kustutamised eemaldavad kohaliku kirje, ei installi ega värskenda seda kunagi. SQLite Redis -teel sisaldab ainult selle eksemplari enda varuotsuseid Redis vigadest, ajalõppudest või lubamisküllastusest, nagu varemgi. Hilisema katkestuse korral puuduv kohalik nööpnõel maksab ühe uue valiku (ühe kiire vahemälu vahele jätmise), mitte vale või välja tõstetud konto eest. Tagasilükatud muudatused tagastavad jagatud võitja ja selle järelejäänud TTL aatomiliselt: tavaline valik kontrollib uuesti kaardistatud kohalikku tähtaega ja kasutab endiselt elavat sobivat võitjat, puudutades selle konto kasutust ja sisselogimist ilma teise jagatud kirjutamiseta. Kui see pole saadaval, säilitab valik kohaliku kandidaadi, jätab jagatud nööpnõela muutmata ja saadab ühe silumissõnumi. Tagasilükatud CAS ei kirjuta SQLite; Redis vead, ajalõpud või sissepääsu küllastus rakendavad selle asemel olemasolevat kohalikku operatsiooni. Kui saadetud mutatsiooni vastus saabub pärast ajalõpu (aktsepteeritud, tagasi lükatud või viga), eemaldab sünkroonne täpne jadaväärtusega võrdlemine ja kustutamine ainult baididentse ajalõpu tagavararea. Selle võrdluse ja kustutamise vahel ei ole vaja oodata; säilib uuem katkestuskiri. Valvega väljatõstmine eemaldab ebaõnnestunud konto kohaliku PIN-koodi isegi siis, kui Redis on alla lülitatud, ja puhastab selle uuesti pärast kinnitatud jagatud väljatõstmist. Varasemate jagatud vastuste ootel ei saa välja tõstetud kohalikku PIN-koodi taastada, sest jagatud õnnestumiste puhul ei kirjutata kunagi SQLite. Hilisem katkestus võib konto uuesti avada; hiljem aktsepteeritud jagatud kirjutamine on olemas ainult Redis. Redis miss ei konsulteeri kohaliku varuseisundiga. Kui draiver on välja lülitatud, säilitavad äsja valitud tihvtid neljaväljaga SQLite JSON pärandkuju; ainult Redis marsruutimine lisab räsikonto identiteedi. Eellaaditud tihvtid kontrollitakse uuesti nende aegumispiiril. Redis mitteliisingu valik loeb poodi uuesti, kuid sünkroonrendi planeerimisel saab siiski kasutada eellaadimise ja planeerimise vahelt välja tõstetud nööpnõela (aktsepteeritud parima jõupingutuse aken). Liisingukohustus ei saa pärast püsivat nõuet kontot vahetada: tagasilükatud muudatuse korral säilitab see taotletud kandidaadi ainult selle taotluse jaoks ja jätab jagatud võitja puutumata, nii et eksemplaridevaheline kokkulepe on sellel teel piiratud. Ülejäänud tabel kehtib endiselt: see ei jaga kombineeritud seansi kleepuvust, natiivseid Codex nööpnõelu, konto semafoore, lukustusi, kululimiite, konfiguratsiooni ega kõneloge.

Riistvara: eksemplari samaaegne pikk `/v1/responses` on a** mälu-eelarve** küsimus (kuhja + inflight-byte / #10110). `N` sõltumatud `DATA_DIR`-d korrutavad endiselt hunnikuid: host RAM peab katma `N × cgroup`, mitte "üks 16 Gi pod koos N = 8". Ärge kunagi `replicas > 1` d ühel SQLite failil.

Koostage visand (kaks hunnikut, kaks köidet — mitte `deploy.replicas: 2`):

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

Protsessi tihedus ( HTTP isolaadi kokkusurumine) on [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Üks loogiline klaster jagatud püsivas olekus on [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini piirkondlikud vead Docker s

Google AI Studio / Gemini API saab tagastada HTTP 400 koos FAILED_PRECONDITION ja `User location is not supported for the API use.` Edukas päring hostis ei tõenda, et konteiner kasutab sama väljuvat marsruuti. DNS -järjestus, IPv4/IPv6 -ühenduvus, VPN marsruutimine ja konfigureeritud puhverserverid võivad erineda. Kontrollige [Google toetatud piirkondi](https://ai.google.dev/gemini-api/docs/available-regions) ja tegelikku ühenduse marsruuti; see viga üksi ei tuvasta halba API võtit.

### Eelista ühendusepõhist puhverserverit

Kasutage mõjutatud Gemini ühenduse jaoks OmniRoute[ühendusepõhist puhverserveri konfiguratsiooni](../ops/PROXY_GUIDE.md#4-level-proxy-system), seejärel korrake** Testi ühendus** ja väike palve sama mudeliga. See hoiab marsruutimise muudatuse hõlmatuna sellele ühendusele. Veenduge, et puhverserver oleks konteinerist kättesaadav ja ühendus tõesti selle valib. Marsruudi muutmine ei taga ülesvoolu piirkondlikku abikõlblikkust.

### Võrrelge hosti ja konteineri võrku

Hoidke autentitud tulemuste võrdlemisel võti, mudel ja päring identsed; Ärge kunagi kleepige probleemisse mandaate, puhverserveri paroole ega täielikke autoriseerimispäiseid. Esmalt kontrollige, milliseid aadressiperekondi OS lahendaja pakub, kasutades hostis ja konteineris sama käsku:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Asendage `omniroute` teie käitatava teenusega (näiteks `omniroute-web`). Need käsud prindivad aadresside perekonnad ilma mandaatide või IP -aadressideta. Tagastatud `6` näitab ainult IPv6 DNS tulemust: see on nii** mitte** tõestage kasutatav IPv6 marsruut või API juurdepääs. Kui `curl` on installitud, võrrelge `curl -4 -I https://generativelanguage.googleapis.com` ja `curl -6 -I https://generativelanguage.googleapis.com` mõlemas keskkonnas. HTTP vastus tõestab selle sondi ühenduvust, isegi kui tegemist on autentimata veaga; ainult autentitud mudelipäring testib Gemini sobivust.

### Hostitaseme alternatiiv: töötav IPv6 ja lahendaja poliitika

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) reporter taastas juurdepääsu nende keskkonnale, lubades konteineri IPv6 ja muutes glibc aadressi valikut. Käsitlege seda keskkonnaspetsiifilise alternatiivina. Enne lahendaja eelistuste kohandamist kinnitage töötav host IPv6, konteiner egress/routing ja tulemüürireeglid. Privaatne ULA -aadress iseenesest ei loo avalikku IPv6 ühenduvust.

Teenuste puhul, mis on juba Compose'i vaikevõrguga ühendatud, lubab see fragment selles võrgus IPv6 ; säilitage ülejäänud teenus, pordid, helitugevused ja konfiguratsioon:

```yaml
networks:
  default:
    enable_ipv6: true
```

Nimega võrgu puhul lubage see võrgus, millega teenus tegelikult liitub. Docker eraldada ULA alamvõrgu; valige selgesõnaline, mittekattuv alamvõrk ainult siis, kui teie võrk seda nõuab. Vaadake jaotisi [Docker IPv6 võrgundus](https://docs.docker.com/engine/daemon/ipv6/) ja [Võrgu koostamise valikud](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

On a** glibc-põhine pilt** , `/etc/gai.conf` saab aadressi valikut muuta. Praegune hoidla Dockerfile kasutab Debianit; kohandatud muslipõhised pildid seda mehhanismi ei jaga. Teatatud korrigeerimine muudab ULA sildi `label fc00::/7 6` asemel `label fc00::/7 1`. Alustage pildi täielikust poliitikatabelist ja säilitage selle muud kirjed: `label` või `precedence` kirje lisamine asendab selle vaiketabeli, seega ei piisa ainult muudetud rida sisaldavast failist. [Glibc konfiguratsiooni viide](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumenteerib selle semantika. Ühendage ülevaadatud fail kirjutuskaitstud failiga `/etc/gai.conf` -s ja looge teenus selle rakendamiseks uuesti.

See muudab OS aadressi valikut** kogu väljuv liiklus selles konteineris** . See ei sunni iga rakendust IPv6 valima: sõlme DNS järjekord ja ühenduse valik on samuti olulised. Eelkõige eelistab `--dns-result-order=ipv4first` IPv4 ja see ei ole vahend IPv4-only rikke korral. Vaadake [jaotist Sõlme DNS tellimine](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Pärast hostitaseme muudatusi testige Gemini ja teisi teenusepakkujaid uuesti. Tagasipööramiseks eemaldage kohandatud `gai.conf` -kinnitus, taastage eelmine võrgukonfiguratsioon ja looge hooldusakna ajal mõjutatud service/network uuesti. Võrgu taasloomine võib katkestada teised sellega ühendatud konteinerid; ärge kustutage püsivat andmemahtu.

## Olulised märkused

- **SQLite'i WAL-režiim:** Käsul `docker stop` tuleks lasta lõpuni töötada, et OmniRoute saaks viimased muudatused kontrollpunktina tagasi faili `storage.sqlite` kirjutada. Kaasasolevates Compose'i failides on juba määratud 40-sekundiline peatamise ajapikendus. Kui käitate tõmmist otse, säilitage `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Määrake väärtuseks `true`, kui korrapäraseid/kirjutamiseelseid varukoopiaid hallatakse väliselt. Olemasoleva andmebaasi migreerimine nõuab endiselt eraldi püsivat turvatõmmist ja massmigreerimise kaitset.
- **Andmete säilitamine:** Andmebaasi, võtmete ja konfiguratsioonide säilitamiseks konteineri taaskäivituste vahel ühendage alati köide asukohta `/app/data`.
- **Pordi konfiguratsioon:** Vaikimisi kasutatava pordi `20128` muutmiseks kirjutage keskkonnamuutuja `PORT` üle.

## Vaata ka

- [VM-i juurutamisjuhend](../ops/VM_DEPLOYMENT_GUIDE.md) — VM-i + nginxi + Cloudflare'i seadistamine
- [Fly.io juurutamisjuhend](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Juurutamine Fly.io-sse
- [Keskkonna konfiguratsioon](../reference/ENVIRONMENT.md) — Täielik `.env`-faili viide
