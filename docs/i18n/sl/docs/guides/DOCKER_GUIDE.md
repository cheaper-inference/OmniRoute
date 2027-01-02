# 🐳 Docker Guide — OmniRoute (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Celoten referenčni priročnik za namestitev z Dockerjem. Za hiter začetek glejte [razdelek o Dockerju v datoteki README](../README.md#-docker).

## Kazalo

- [Hitri tek](#quick-run)
- [Z datoteko okolja](#with-environment-file)
- [Docker Sestavi](#docker-compose)
- [Razpoložljivi profili](#available-profiles)
- [Utrjevanje posode](#container-hardening)
- [Konfiguriranje orodij gostitelja CLI, ko se OmniRoute izvaja v Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [Produkcija Compose](#production-compose)
- [Stopnje Dockerfile](#dockerfile-stages)
- [Kritične spremenljivke okolja](#critical-environment-variables)
- [Docker Sestavi s Caddyjem (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare hitri tunel](#cloudflare-quick-tunnel)
- [Oznake slik](#image-tags)
- [Posodobitve nadzorne plošče v Docker](#dashboard-updates-in-docker)
- [Razpoložljivost: privzeti SQLite je ena replika](#availability-default-sqlite-is-single-replica)
- [regionalne napake Gemini znotraj Docker](#gemini-regional-errors-inside-docker)
- [Pomembne opombe](#important-notes)

---

## Hitri tek

> **Samostojno gostovanje v enem ukazu?** Oglejte si [Vodnik za samostojno gostovanje](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (objavljena slika + Redis, samo povratna zanka, brez izbire profila). Spodnji hitri zagon je pot z enim vsebnikom za uporabnike, ki že izvajajo Redis drugje.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Z datoteko okolja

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
# Osnovni profil (brez orodij CLI)
docker compose --profile base up -d

# Profil CLI (vgrajeni Claude Code, Codex in OpenClaw)
docker compose --profile cli up -d

# Gostiteljski profil (prednostno za Linux; gostiteljske izvedljive datoteke CLI priklopi samo za branje)
docker compose --profile host up -d

# Spletni profil (Chromium/Playwright za ponudnike spletnih sej)
docker compose --profile web up -d

# Združite CLI in stranski vsebnik CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## Razpoložljivi profili

OmniRoute vključuje profile Compose za glavne načine namestitve. Izberite tistega, ki ustreza vašemu okolju.

| Profil            | Storitev         | Kdaj ga uporabiti                                                                                                                                               | Ukaz                                         |
| ----------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (privzeto) | `omniroute-base` | Brezglavi strežnik/minimalno izvajalno okolje, brez vključenih orodij CLI ponudnikov                                                                            | `docker compose --profile base up -d`        |
| `cli`             | `omniroute-cli`  | Agentski delovni tokovi, ki kličejo `omniroute providers/setup/doctor`, in vključena orodja CLI (Codex, Claude Code, Droid, OpenClaw)                           | `docker compose --profile cli up -d`         |
| `host`            | `omniroute-host` | Gostitelji Linux, ki želijo dostop do gostiteljskih orodij CLI, podoben `network_mode`, s priklopom `~/.local/bin`, `~/.codex`, `~/.claude` itd. samo za branje | `docker compose --profile host up -d`        |
| `cliproxyapi`     | `cliproxyapi`    | Zagon stranskega vsebnika [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) na vratih `8317` za posredovanje v nadrejeni posredniški strežnik CLI     | `docker compose --profile cliproxyapi up -d` |
| `web`             | `omniroute-web`  | Ponudniki spletnih sej, ki potrebujejo brskalnik: `gemini-web`, `claude-web`, `claude-turnstile` (zgradi `runner-web`, Chromium je vključen)                    | `docker compose --profile web up -d`         |

> Kombinirati je mogoče več profilov: `docker compose --profile cli --profile cliproxyapi up -d`.

## Utrjevanje posode

Storitve aplikacij `base`, `web`, `cli` in `host` v `docker-compose.yml` uporabljajo `cap_drop: [ALL]` in varnostno možnost `no-new-privileges:true`. Slika se izvaja kot nekorenski uporabnik `node` in posluša na visokih vratih, zato ne potrebuje zmožnosti Linux. Varnostna možnost preprečuje, da bi procesi pridobili privilegije prek binarnih datotek setuid.

Samo profil `cli` namesti vtičnico Docker za samodejno posodabljanje. Glejte [Escape hatch: konfigurirajte lastni CLIs vsebnika](#escape-hatch-configure-the-containers-own-clis-use-sparingly) za varnostne posledice.

Korenski datotečni sistem ostane privzeto zapisljiv. Profil `cli` zapiše konfiguracijo CLI in predpomni v domači imenik vsebnika, profil `web` shrani stanje seje Chromium, izvajalno okolje Next.js pa lahko zapiše predpomnilnike zunaj `/app/data`.

Če želite preizkusiti korenski datotečni sistem samo za branje s profilom `base`, shranite to kot `docker-compose.override.yml` poleg `docker-compose.yml`. Compose samodejno prebere preglasitev.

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

Obstoječi nosilec `/app/data` ostane zapisljiv. Preizkusite svojo delovno obremenitev, preden uporabite to preglasitev v proizvodnji, saj bo morda morala pisati na druge poti.

## Konfiguriranje orodij gostitelja CLI, ko se OmniRoute izvaja v Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` in nadzorne plošče** Shrani konfiguracijo** gumb za pisanje datotek, kot je `~/.codex/*.config.toml`. Te poti nekaj pomenijo samo na stroju, kjer CLI dejansko teče. Zaženite jih znotraj vsebnika in pisanje pristane v lastnem domu vsebnika (`/home/node` — slika teče `USER node`), kjer ga noben gostitelj CLI ne bo nikoli prebral in kjer se zavrže v trenutku, ko je vsebnik znova ustvarjen.

OmniRoute to zazna in zavrne pisanje z navodili namesto poročanja o uspehu, ki ga ne morete uporabiti: CLI zapusti `2` in API odgovori `422` z `containerEphemeralTarget: true`.

### Priporočeno: zaženite CLI na gostitelju, OmniRoute v Docker

Vsebnik služi API; CLI konfigurira vaša gostiteljska orodja.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

To je prava izbira, ko se Codex, Claude Code, Cursor ali podobno izvajajo na vašem prenosniku —, kar je običajna nastavitev.

### Alternativa: povezava namesti konfiguracijske imenike gostitelja (profil `host` )

Če želite, da vsebnik sam zapiše vašo konfiguracijo gostitelja, namestite imenike in usmerite `CLI_CONFIG_HOME` na koren namestitve. Profil `host` to že počne:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Vezana montaža je tisto, zaradi česar je pot zaupanja vredna: OmniRoute bere `/proc/self/mountinfo` in dovoljuje pisanje v nameščene poti (in v imenike, katerih otroci so nameščeni, kar je natanko zgornja oblika `/host-home` ), medtem ko še vedno zavrača nepritrjene.

### Escape hatch: konfigurirajte lasten CLIs vsebnika (uporabljajte zmerno)

Ko CLIs resnično živi znotraj vsebnika (profil `cli` ), je pisanje namerno. Posredujte `--allow-container-write` kateremu koli ukazu `setup-*` ali nastavite `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` za strežnik. Pisanje se nadaljuje z opozorilom, da ne bo preživel vsebnika.

> **Varnostno opozorilo — `cli` profil + `docker.sock` nosilec.** Profil `cli` veže `/var/run/docker.sock` tako da lahko samodejni posodobitveni program v vsebniku znova ustvari sklad iz demona gostitelja (`src/lib/system/autoUpdate.ts` preišče to vtičnico in preskoči pot Docker, ko je ni). Ta vtičnica je** meja zaupanja gostitelj-koren** : vse, kar ga doseže, poganja demon Docker gostitelja kot root —, ki lahko ustvari, pregleda, ustavi in odstrani kateri koli vsebnik na gostitelju. Posledice:
>
> 1. **Vrat profila `cli` nikoli ne izpostavljajte omrežju.** Objavi na `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — profil `cli`, ki je dosegljiv v LAN, spremeni kateri koli RCE na ravni nadzorne plošče v popoln kompromis gostitelja. 2.** Ne povezujte dodatnih gostiteljskih imenikov v profil `cli`.** Vtičnica Docker in kakršna koli nadaljnja montaža daje vsebniku poln read/write v vaš datotečni sistem in konfiguracijo gostitelja. Če potrebujete orodje za ogled projekta, ga zaženite lokalno z binarnim CLI — ga ne namestite v vsebnik `cli`.
>
> Če ne potrebujete samodejne posodobitve v vsebniku, pustite profil `cli` izklopljen (`COMPOSE_PROFILES=core,redis` ali krajše). Ostali profili ne montirajo vtičnice Docker.
>
> Oglejte si `docs/security/MITM-TPROXY-DECRYPT.md` (git; ni prevedeno v `/docs`) za sorodni model grožnje okoli MITM in `docs/security/SUPPLY_CHAIN.md` za binarno verigo izvora `codex`/`claude-code`/`droid`/`openclaw`.

## Spremljevalni vsebnik Redis

OmniRoute uporablja Redis za podporo porazdeljenemu omejevalniku hitrosti in skupnemu predpomnilniku. Storitev `redis` je **vedno definirana** v datoteki `docker-compose.yml` (ni omejena s profilom) in se zažene skupaj s katerim koli drugim profilom.

| Podrobnost                 | Vrednost                                 |
| -------------------------- | ---------------------------------------- |
| Slika                      | `redis:7-alpine`                         |
| Ime vsebnika               | `omniroute-redis`                        |
| Notranja vrata             | `6379`                                   |
| Vrata gostitelja (prepis)  | `REDIS_PORT` (privzeto `6379`)           |
| Vezava gostitelja (prepis) | `REDIS_BIND_HOST` (privzeto `127.0.0.1`) |
| Nosilec                    | `omniroute-redis-data` → `/data`         |
| Preverjanje stanja         | `redis-cli ping` (interval 10 s)         |

Povezane okoljske spremenljivke:

- `REDIS_URL` — povezovalni niz, posredovan aplikaciji (privzeto `redis://redis:6379`).
- `REDIS_PORT` — preslikava vrat na strani gostitelja za vsebnik Redis.
- `REDIS_BIND_HOST` — gostiteljski vmesnik, na katerem so objavljena vrata. Privzeta vrednost je `127.0.0.1`.

> **Zakaj je privzeto uporabljen povratnozančni vmesnik:** spremljevalni vsebnik se izvaja brez možnosti `requirepass`,
> vsebniki aplikacije pa do njega dostopajo prek omrežja Compose (`redis:6379`) — objavljena vrata
> so namenjena samo orodjem na strani gostitelja (`redis-cli`, lokalni `npm run dev`). Objava na
> `0.0.0.0` bi neoverjen Redis izpostavila vsakemu gostitelju v vašem omrežju LAN. Če nastavite
> `REDIS_BIND_HOST=0.0.0.0`, dodajte tudi `--requirepass` v `command:` storitve.

**Onemogočanje Redisa** ni priporočljivo (omejevalnik hitrosti bo prešel na manj zmogljivo nadomestno rešitev v pomnilniku). Če ga morate onemogočiti, odstranite ali zakomentirajte blok storitve `redis:` v datoteki `docker-compose.yml` oziroma zmanjšajte število primerkov na nič:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

Profil `memory` izvaja Qdrant kot izbirno vektorsko shrambo. Glejte [Pomnilniški sistem](../frameworks/MEMORY.md) za informacije o tem, kdaj ga uporabiti.

Nova namestitev ne potrebuje nobenega dodatnega koraka: `docker compose --profile memory up -d` ustvari prazen nosilec.

### Nadgradnja obstoječega nosilca Qdrant

Qdrant ne podpira preskoka podrazličic na enem vozlišču: vsak zagon preseli shrambo iz prejšnje podrazličice. Zagon trenutne slike na starejšem nosilcu se lahko ustavi ob zagonu z `Failed to read segment state`. Preden začnete ustvarjati novo datoteko za sestavljanje, prestopite nosilec `omniroute-qdrant-data` skozi najnovejši popravek vsakega pomožnega.

1. Ustavite stransko prikolico in shranite kopijo nosilca v trenutni imenik:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Začnite vsako različico enkrat po vrstnem redu. Zanka se ustavi pri prvi različici, ki se ne zažene ali ni pripravljena:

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

3. Znova zaženite prikolico: `docker compose --profile memory up -d`.

Preskočite različice, na katerih se vaš nosilec že izvaja. OmniRoute v3.8.55 in starejše dobavljene Qdrant v1.12.4 in v3.8.56 dobavljene v1.17.1; zanka se začne pri v1.17.1, ker odpre shrambo, ki jo je napisal v1.12.4.

Če korak ne uspe, odstranite vsebnik `qdrant-upgrade` in obnovite `qdrant-storage.tgz` v nosilec, preden poskusite znova. OmniRoute medtem še naprej deluje: iskanje se vrne v lokalno trgovino, ko Qdrant ni dosegljiv.

## Produkcija Compose

Za izoliran produkcijski posnetek, ki teče skupaj z razvijalcem, uporabite `docker-compose.prod.yml`.

| Podrobnost                     | Vrednost                                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------- |
| Datoteka                       | `docker-compose.prod.yml`                                                                    |
| Privzeta vrata nadzorne plošče | `PROD_DASHBOARD_PORT=20130` (preslikano v notranji `${DASHBOARD_PORT:-20128}`)               |
| Privzeta vrata API             | `PROD_API_PORT=20131`                                                                        |
| Slika                          | `omniroute:prod` (zgrajen iz cilja `runner-cli` )                                            |
| posoda Redis                   | `omniroute-redis-prod` (`redis:8.8.6`, namenski nosilec `redis-prod-data` )                  |
| Količina podatkov              | `omniroute-prod-data` (poimenovan, vztrajal med vnovičnimi izgradnjami)                      |
| Zdravstveni pregledi           | `node healthcheck.mjs` + `redis-cli ping`, pri čemer je `depends_on` omejen na zdravje Redis |

Kako uporabljati:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Prod stack teče vzporedno s sestavljanjem za razvijalce (različna imena vsebnikov, vrata in nosilci), tako da lahko še naprej ponavljate lokalno, medtem ko proizvodnja ne deluje.

## Stopnje Dockerfile

Repozitorij pošilja večstopenjsko datoteko Docker (`Dockerfile`). Izpostavljene so štiri stopnje; izberite pravi `target` za vaš primer uporabe.

| Oder          | Osnovna slika         | Namen                                                                                                                                                                                                                                                                   |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Namesti deps (`npm ci --legacy-peer-deps`) in zažene `npm run build` (Turbopack privzeto — glejte vire za čas gradnje spodaj)                                                                                                                                           |
| `runner-base` | `node:26-trixie-slim` | Proizvodni čas izvajanja s samostojnim izhodom Next.js.** Ni ponudnika CLIs v paketu.**                                                                                                                                                                                 |
| `runner-cli`  | `runner-base`         | Doda `git`, `docker.io`, `docker-compose` in globalni CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Izberite to za agentske poteke dela.**                                                                                                 |
| `runner-web`  | `runner-base`         | Doda Playwright + brskalnik Chromium (`--with-deps`) za ponudnike spletnih sej: `gemini-web`, `claude-web`, `claude-turnstile`.** To izberite, ko uporabljate te ponudnike** — navadna slika ne uspe ob času zahteve brez nje (glejte opombo `-web` pod kanali izdaje). |

Ročno sestavite določen cilj:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Utrjena (DHI) varianta

`Dockerfile.hardened` je izbirna slika za uvedbe samo proxy. Kopira aplikacijo OmniRoute iz slike `runner-base` v izvajalno okolje vozlišča utrjenih slik Docker (DHI), pripetega z izvlečkom, in deluje kot UID/GID `1000:1000`. Različica še nima objavljene oznake. Zgradite ga lokalno po prijavi v `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Izvajalno okolje je dobavljeno brez lupine, npm, libsecret ali paketnega ponudnika CLIs. Funkcije, ki zaženejo te CLIs, nameščajo vdelane storitve prek npm, berejo Linux keychain prek libsecret ali izvajajo ukaze prek `sh` niso na voljo. Znova zgradite in ponovno razporedite iz gostitelja, da posodobite sliko. Nadzorna plošča ga ne more posodobiti na mestu. Slika preskoči `check-permissions.sh`, zato ne opozori na nezapisljivo količino podatkov ali uporabi sprememb osnovne poti med izvajanjem.

### Viri časa gradnje

Trije argumenti gradnje nadzorujejo stroške stopnje `builder`. So samo v času gradnje — `OMNIROUTE_MEMORY_MB` (spodaj) je ločen gumb za čas izvajanja.

| Gradi arg                   | Privzeto | Učinek                                                                                         |
| --------------------------- | -------- | ---------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`      | `0` gradi s spletnim paketom: nižji konični pomnilnik, počasnejši. `1` se odloči za Turbopack. |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`   | Zgornja meja kopice V8 (`--max-old-space-size`) za sproženi `next build`.                      |
| `OMNIROUTE_BUILD_WORKERS`   | `2`      | Viri `CIRCLE_NODE_TOTAL`; Naprej izpelje `workers = N - 1` za zbiranje podatkov strani.        |

`OMNIROUTE_BUILD_WORKERS` je tisti, ki se dvigne pri velikem graditelju, in tisti, na katerega se sumi, ko omejena zgradba umre** po** `✓ Compiled successfully`. Vsak podatkovni delavec strani je svoj proces, prav tako nadrejeni `next build` sam; reprodukcija VPS v živo (težava #7518) je izmerila vrh RSS vsakega procesa pri ~ 4,5 GB neodvisno od zastavice kopice `NODE_OPTIONS` (Turbopack prevaja v pomnilnik native/Rust zunaj kopice V8). Privzeta vrednost `2` (1 delavec →, skupaj 2 procesa) je prilagojena za 16 izvajalcev GB / 4 vCPU ki jih gosti GitHub, ki jih uporablja cevovod za objavo. Pri `8` (→ 7 delavcev) je temu izvajalcu zmanjkalo pomnilnika in buildkit ni opravil koraka z `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 delavca) še vedno ni ustrezal, potem ko je bil RSS na proces izmerjen neposredno namesto sklepanja. `tests/unit/docker-build-memory-budget.test.ts` izvede aritmetiko glede na izmerjeno številko in ne uspe, če kateri koli gumb preraste tekač.

Turbopack prevaja v izvorni pomnilnik Rust, ki živi** zunaj** kup V8, zato ga `OMNIROUTE_BUILD_MEMORY_MB` ne omejuje. Na gostitelju z zgornjo mejo pomnilnika gradnjo nato SIGKILLed izvede uničevalec OOM brez nikakršnega besedila napake — se preprosto ustavi sredi `Creating an optimized production build`, kar se bere kot zastoj in ne kot zmanjkalo pomnilnika. Zato je `Dockerfile` privzeto nastavljen na webpack (`OMNIROUTE_USE_TURBOPACK=0`), za razliko od `npm run dev` / `npm run build`, kjer je Turbopack privzeta koda: goli `docker build .` brez argov za gradnjo (kar izvajajo Railway in drugi gostitelji z enim klikom) ne sme tiho umreti v gradilniku z omejenim pomnilnikom. Objavljene slike že izrecno prehajajo `OMNIROUTE_USE_TURBOPACK=0` v `docker-publish.yml`. Na gradilniku z veliko RAM se odločite za Turbopack za hitrejšo gradnjo:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` je omogočen, zato `next build` izvaja nadrejenega** in** delavski proces in vsak posebej spoštuje `OMNIROUTE_BUILD_MEMORY_MB`. Velikost stropa zabojnika naj bo približno dvakratna, ne enkrat.

Izmerjeno na tem drevesu (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler       | Strop kontejnerja | Rezultat                         |
| ------------- | ----------------- | -------------------------------- |
| Turbopack     | 8 GiB / 16 GiB    | OOM-ubil pri obeh, tiho          |
| spletni paket | 8 GiB             | gradbeni delavec SIGKILLed       |
| spletni paket | 12 GiB            | uspelo, dosegel vrh pri 11,1 GiB |

### Privzete nastavitve časa izvajanja

Privzete vrednosti, ki jih izvozi `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Obnašanje pomnilnika v Docker:

- Slika nastavi `OMNIROUTE_MEMORY_MB=1024` in iz njega izpelje `NODE_OPTIONS=--max-old-space-size=1024`.
- Dejanski proces strežnika zažene samostojni zaganjalnik, ki prebere `OMNIROUTE_MEMORY_MB` in doda `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Vozlišče uporablja zadnjo ponovljeno vrednost `--max-old-space-size`, zato nastavitev `OMNIROUTE_MEMORY_MB` nadzoruje efektivno omejitev kopice Docker.
- Ker ga slika vedno nastavi, lastna nadomestna rešitev zaganjalnika, umerjena z RAM-om, nikoli ne velja pod Docker. Povečajte ga izrecno za delovno obremenitev (tabela spodaj). `2048` je še vedno premajhen za kodirnega agenta `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Izvajalni čas RAM za agente za kodiranje

Privzeta vrednost 1 GiB Docker je nadstropje dashboard/light-chat, ne velikost proizvodnje. Dolga telesa `POST /v1/responses` (na stotine sporočil, na desetine orodij) med stiskanjem ohranijo več grafov v pomnilniku. Dve prekrivajoči se zahtevi za žeton ~ 3 MiB / ~ 750k sta prekinili V8 ob** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) in prav tako zadel 16 GiB cgroup OOM. Glej [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Velikost** cgroup `--memory` nad kopico** izvorni medpomnilniki —, SQLite in vmesni deli za stiskanje so zunaj V8.

| Delovna obremenitev                  | `OMNIROUTE_MEMORY_MB`   | Vsebnik / cgroup     | Opombe                                                                                      |
| ------------------------------------ | ----------------------- | -------------------- | ------------------------------------------------------------------------------------------- |
| Nadzorna plošča, en lahkoten klepet  | `1024` (privzeta slika) | ≥2 GiB               |                                                                                             |
| En kodirni agent (Claude/Codex/Grok) | `8192`                  | ≥10 GiB              | Tipična `/v1/responses` z eno sejo                                                          |
| Dva sočasna dolga `/v1/responses`    | `10240`–`12288`         | ≥12–16 GiB           | Izmerjena prekinitev V8 pri ~ 12 GiB                                                        |
| Trije + sočasni dolgi konteksti      | ne na enem procesu      | serialize / more RAM | Privzeti sprejem za težke kategorije je 1 med letom; dvig brez RAM ponovno uvede prekinitev |

`omniroute serve` na goli kovini kalibrira ~ 35 % RAM (vpet `[512, 4096]`), ko je `OMNIROUTE_MEMORY_MB`** nenastavljeno** . Docker vedno nastavi `1024`, tako da se kalibracija nikoli ne izvaja v uradni podobi.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kritične okoljske spremenljivke

Poleg privzetih vrednosti, dokumentiranih v [ENVIRONMENT.md](../reference/ENVIRONMENT.md), so pri izvajanju v okolju Docker najpomembnejše naslednje spremenljivke:

| Spremenljivka                 | Namen                                                                                                                                                                                                                                                                                                    | Privzeto                       |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Skupna skrivnost za most WebSocket. **Obvezna v produkciji** — nastavite jo na močan naključni niz.                                                                                                                                                                                                      | ni nastavljeno (treba navesti) |
| `REDIS_URL`                   | Povezovalni niz za omejevalnik hitrosti / zaledni sistem predpomnilnika                                                                                                                                                                                                                                  | `redis://redis:6379`           |
| `REDIS_PORT`                  | Vrata na gostiteljski strani za priloženi vsebnik Redis                                                                                                                                                                                                                                                  | `6379`                         |
| `REDIS_BIND_HOST`             | Gostiteljski vmesnik, na katerem so objavljena vrata priloženega vsebnika Redis (povratna zanka, razen če dodate AUTH)                                                                                                                                                                                   | `127.0.0.1`                    |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Pot gostitelja, vpeta v profil `cli` na `/workspace/omniroute` za poteke dela samodejnega posodabljanja                                                                                                                                                                                                  | `.` (trenutni imenik)          |
| `OMNIROUTE_MEMORY_MB`         | Omejitev kopice Node med izvajanjem za samostojni strežnik Docker; preglasi zgornjo privzeto vrednost slike. Agenti za programiranje: `8192`+ (glejte [pomnilnik RAM med izvajanjem](#runtime-ram-for-coding-agents)).                                                                                   | `1024`                         |
| `DASHBOARD_PORT` / `API_PORT` | Preglasi izpostavljena vrata za nadzorno ploščo (20128) in API (20129)                                                                                                                                                                                                                                   | `20128` / `20129`              |
| `APP_BIND_HOST`               | Gostiteljski vmesnik, na katerem docker-compose objavi vrata nadzorne plošče/API/live-WS. Če je `REQUIRE_API_KEY=false` (privzeto), `0.0.0.0` izpostavi anonimni posredniški strežnik `/v1` omrežju LAN — obseg razširite le z `REQUIRE_API_KEY=true` ali s povratnim posredniškim strežnikom pred njim. | `127.0.0.1`                    |
| `CLIPROXY_BIND_HOST`          | Gostiteljski vmesnik, na katerem docker-compose objavi stranski vsebnik `cliproxyapi` — njegov podatkovni nosilec vsebuje poverilnice ponudnika.                                                                                                                                                         | `127.0.0.1`                    |
| `OMNIROUTE_PLUGINS_DIR`       | Imenik, ki ga pregledovalnik vtičnikov med izvajanjem prebere in vanj namešča vtičnike. Nastavite ga, ko so vtičniki vpeti z vezavno vpeto točko: privzeta vrednost sledi `HOME`, ki ga slika morda ne izvozi.                                                                                           | `~/.omniroute/plugins`         |
| `OMNIROUTE_BASE_PATH`         | Podpot URL-ja, ko je aplikacija objavljena za povratnim posredniškim strežnikom (npr. `/omniroute`)                                                                                                                                                                                                      | _(prazno = korenska pot)_      |
| `NEXT_PUBLIC_BASE_URL`        | Javni izvor brskalnika, vključno s podpotjo (npr. `https://host/omniroute`)                                                                                                                                                                                                                              | ni nastavljeno                 |
| `PROD_DASHBOARD_PORT`         | Vrata nadzorne plošče na gostiteljski strani za `docker-compose.prod.yml`                                                                                                                                                                                                                                | `20130`                        |
| `CLIPROXYAPI_PORT`            | Vrata na gostiteljski strani za stranski vsebnik `cliproxyapi`                                                                                                                                                                                                                                           | `8317`                         |

## Povratni proxy na podpoti (Traefik / nginx)

Next.js `basePath` je preveden v samostojni sveženj. OmniRoute zabeleži pečeno vrednost v datoteko sentinel v korenu aplikacije (napisano med `npm run build`; prebere `scripts/docker/ensure-docker-base-path.mjs`) in jo primerja z `OMNIROUTE_BASE_PATH`, ko se vsebnik zažene. Ko se razlikujejo in je bila slika zgrajena za koren domene, vstopna točka prepiše samostojne manifeste, vdelane literale `basePath`/`assetPrefix` (naslednjih 16 upodobi SSR sredstvo URLs iz samega `assetPrefix` — popravljalec zrcali podpot vanj), pečeno sredstvo `/_next/static` URLs (manifesti sklicevanja odjemalca, uvozi medijev, vnaprej upodobljene strani z napakami) in odjemalca `process.env` shim pred zagonom `node dev/run-standalone.mjs`.

### Ustvari sestavo (priporočeno)

Nastavite obe spremenljivki v `.env`, nato znova sestavite, da se slika in izvajalno okolje ujemata:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` posreduje `OMNIROUTE_BASE_PATH` kot Docker build-arg in kot spremenljivko izvajalnega okolja.

### Vnaprej zgrajena korenska slika + izvajalna podpot

Objavljene slike `cheaperinference/omniroute:*` so izdelane za koren domene. Še vedno lahko nastavite `OMNIROUTE_BASE_PATH` med izvajanjem; vsebnik popravi sveženj enkrat ob zagonu. Seznanite ga z ustreznim javnim izvorom:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Konfigurirajte obratni proxy za posredovanje** poln** zunanja pot (ne odstranjujte predpone). Traefik bi moral usmeriti `PathPrefix(`/omniroute `)` v vsebnik brez `StripPrefix`, tako da Next.js prejme `/omniroute/...` in streže sredstva iz `/omniroute/_next/...`.

Zdravstveni pregled Docker preverja končno točko življenjskega cikla lahkega `/healthz` s predpono aktivno `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` ostaja na voljo za diagnostiko human/dashboard ; če želite vsebnik HEALTHCHECK usmeriti nazaj nanj (na primer za globoko uveljavljanje zdravja), nastavite `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Ta pot je a** globoko** preverite (DB + povzetek spremljanja) — primerno za Docker redko `HEALTHCHECK` če se ponovno odločite, vendar** ne** za intervale Kubernetes `livenessProbe`.

Za orkestratorje (Kubernetes, Nomad itd.):

| Sonda                 | Raje                                                                   | Izogibajte se                                                    |
| --------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Živahnost             | HTTP `GET /livez` ali TCP na glavnih vratih (`PORT`, privzeto `20128`) | `/api/monitoring/health` kot živahnost                           |
| Pripravljenost        | HTTP `GET /healthz`                                                    | Kratke časovne omejitve, ki zanko dogodkov obravnavajo kot mrtvo |
| Globoka / črna škatla | `/api/monitoring/health`                                               | —                                                                |

`/healthz` poroča o življenjskem ciklu procesa (`ok` / `starting` / `stopping`). `/livez` je samo procesno živ (200, kadar se lahko izvajalec zažene; ne čaka na pripravljenost). Oba se še vedno izvajata v isti zanki dogodkov Node kot obravnavanje zahtev, zato lahko katalog ali stiskanje, vezano na CPE, povzročijo zamudo — busy ≠ dead. Raje TCP liveness, če sonde HTTP potečejo. Celotno vodenje sonde: [Vodnik za spremljanje — Priporočila sonde Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute je mogoče varno izpostaviti s Caddyjevim samodejnim zagotavljanjem SSL. Zagotovite, da zapis DNS A vaše domene kaže na IP vašega strežnika.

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

Caddy nastavi standardne glave za posredovanje za zabojnik navzgor. OmniRoute uporablja `NEXT_PUBLIC_BASE_URL` kot kanonični javni izvor za povratne klice OAuth in ustvarjene javne povezave; overjeno pisanje na nadzorno ploščo uporablja zahteve istega izvora in zaščito CSRF vezano na sejo. Omogočite `OMNIROUTE_TRUST_PROXY` samo za napredne uvedbe, kjer namenoma želite, da OmniRoute izpelje javni izvor iz zaupanja vrednih posredovanih glav namesto izrecne konfiguracije.

## Cloudflare hitri tunel

Podpora na nadzorni plošči za uvedbe Docker vključuje en klik**Cloudflare hitri tunel** na `Dashboard → Endpoints`. Prvi omogoči prenose `cloudflared` samo, ko je to potrebno, zažene začasni tunel do vaše trenutne končne točke `/v1` in prikaže ustvarjeni `https://*.trycloudflare.com/v1` URL neposredno pod vašim običajnim javnim URL.

Plošče tunela končne točke (Cloudflare, Tailscale, ngrok) je mogoče prikazati ali skriti pred `Settings → Appearance` brez spreminjanja aktivnega stanja tunela.

### Tunnel Notes

- Quick Tunnel URLs je začasen in se spremeni po vsakem ponovnem zagonu.
- Hitri tuneli se po ponovnem zagonu OmniRoute ali vsebnika ne obnovijo samodejno. Po potrebi jih znova omogočite na nadzorni plošči.
- Upravljana namestitev trenutno podpira Linux, macOS in Windows na `x64` / `arm64`.
- Upravljani hitri tuneli privzeto uporabljajo HTTP/2 transport, da se izognejo hrupnim opozorilom medpomnilnika QUIC UDP v omejenih vsebniških okoljih. Nastavite `CLOUDFLARED_PROTOCOL=quic` ali `auto`, če želite drugačen prevoz.
- Docker slike združijo sistemske korenine CA in jih posredujejo upravljanemu `cloudflared`, ki se izogne napakam zaupanja TLS, ko se tunel zažene znotraj vsebnika.
- Nastavite `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` če želite, da OmniRoute namesto prenosa uporablja obstoječo dvojiško datoteko.

## Oznake slik

| Slika                        | Oznaka   | Velikost          | Opis                                                    |
| ---------------------------- | -------- | ----------------- | ------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB stisnjen | Najvišje** objavljeno** stabilen SemVer (ne git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB stisnjen | Pripni ta razred oznake za GitOps                       |

Iste slike so objavljene v treh repozitorijih z enakimi izvlečki za vsako arhitekturo: `cheaperinference/omniroute` (Docker Hub, organizacija Cheaper Inference, od 3.8.53 naprej), `ghcr.io/cheaper-inference/omniroute` in stari `diegosouzapw/omniroute`, ki hrani svojo zgodovino umika in še vedno prejme vsako izdajo. Obstoječe uvedbe `diegosouzapw/omniroute` se nenehno posodabljajo; zamenjava imena slike ni obvezna. Spodnji kanal pred izdajo `:next` / `:next-web` je objavljen samo v `diegosouzapw/omniroute` in GHCR.

Manifest za več platform: izvorni `linux/amd64` + `linux/arm64` (Apple Silicon, AWS Graviton, Raspberry Pi). Docker samodejno izbere ustrezno arhitekturo; prenesite `--platform linux/amd64`, če morate vsiliti emulacijo AMD64 na gostiteljih ARM.

<a id="release-channels"></a>

### Sprostite kanale

OmniRoute objavlja ločene kanale Docker za stabilne izdaje, aktivno testiranje veje izdaje in razvojne gradnje.

| Kanal                           | Vir                                     | Spremenljivost                  | Priporočena uporaba                                                                                                   |
| ------------------------------- | --------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | izdaja Signed/versioned                 | Nespremenljivo                  | Produkcijske uvedbe, ki določajo natančno izdajo                                                                      |
| `:latest` / `:latest-web`       | Najvišje** objavljeno** stabilen SemVer | Spremenljiv stabilni kazalec    | Sledi stabilnim izdajam** po** objavo SemVer opravi —** ne** sledenje `main` ali neobjavljenim `release/v*` povezavam |
| `:next` / `:next-web`           | Trenutna privzeta veja `release/v*`     | Spremenljiv kazalec pred izdajo | Testiranje popravkov, ki so pristali na veji aktivne izdaje, vendar še niso v stabilni izdaji                         |
| `:main` / `:main-web`           | podružnica `main`                       | Spremenljiv razvojni kazalec    | Samo razvojno in integracijsko testiranje                                                                             |

#### Ponudniki spletnih sej: slike `-web`

Vsak zgornji kanal deluje kot oznaka `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), zgrajena iz stopnje `runner-web` — iste slike plus Playwright in brskalnik Chromium. Pošilja se navadna slika** brez** krom; `gemini-web`, `claude-web` in `claude-turnstile` ga potrebujejo.

Napaka je odložena, ne ob času zagona: ti ponudniki navedejo svoje modele in se na nadzorni plošči prikažejo kot povezani, in samo prva zahteva ne uspe z

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Če uporabljate te ponudnike, potegnite oznako `-web` kanala, na katerem ste že — nič drugega se ne spremeni. Pri namestitvi npm/CLI (brez slike Docker ) je enakovreden manjkajoči del dvojiška datoteka brskalnika: zaženite `npx playwright install chromium` na gostitelju.

#### Uporaba kanala pred izdajo

Kanal `next` se znova zgradi ob vsakem pritisku na trenutno privzeto vejo `release/v*` in je objavljen za AMD64 in ARM64. Starejše vzdrževalne veje ga ne morejo prepisati. Kanal zagotavlja sliko, ki jo je mogoče izvleči, za popravke, ki so bili združeni v vejo aktivne izdaje, preden se izreže naslednja stabilna oznaka.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Za Docker Compose preglasite slikovno oznako, ki jo uporablja izbrani profil, nato povlecite in znova ustvarite storitev:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Varnost in povrnitev nazaj

`next` je plavajoči kanal pred objavo. Lahko se spremeni ob katerem koli pritisku na vejo za aktivno izdajo in je** ni podprt za produkcijsko uporabo** . Pripnite izvleček slike med ocenjevanjem določene zgradbe:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Pred testiranjem naredite varnostno kopijo podatkovnega nosilca OmniRoute ali podatkovnega imenika, nameščenega na povezovanje. Če se želite vrniti nazaj, obnovite predhodno uporabljeno stabilno različico ali predelajte in znova ustvarite vsebnik:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Zgradba veje za izdajo nikoli ne more premakniti `latest`; samo primerna stabilna semantična različica lahko spodbuja stabilni kazalec. Slike `next` ohranijo pregled slike za izdajo in blokirajo vrata KRITIČNE ranljivosti.

**`latest` ni garancija valute za git.** Združeni popravki na `main` ali na aktivni veji `release/v*` so** ne** v `:latest`, dokler ni objavljena stabilna slika SemVer in opravilo objave ne promovira `:latest` (isti izvleček kot ta SemVer). Če je `latest` videti zamrznjen, medtem ko GitHub že prikazuje popravek, povlecite `:next`, da preizkusite vejo izdaje, ali počakajte na oznako SemVer.

| hočeš                                                                       | Uporaba                              |
| --------------------------------------------------------------------------- | ------------------------------------ |
| GitOps / proizvodnja, ki ne sme zanesti                                     | Pripni `:X.Y.Z` (ali povzetek slike) |
| Sledite objavljenim hlevom in sprejmite ponovno ustvarjanje ob vsaki izdaji | `:latest`                            |
| Preizkusite neobjavljene obveznosti `release/v*`                            | `:next` (ni proizvodnja)             |
| Test `main`                                                                 | `:main` (ni proizvodnja)             |

## Posodobitve nadzorne plošče v Dockerju

Vsebnik iz objavljene slike ne more zamenjati samega sebe. Ko OmniRoute zazna, da se izvaja znotraj
vsebnika (brez delovne kopije `.git` in ne kot namestitev npm), pasica za posodobitve na domači nadzorni plošči namesto navodil za npm/git prikaže
ukaz, ki ga je treba izvesti na gostitelju, skupaj z gumbom za kopiranje:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Ime storitve določa `AUTO_UPDATE_SERVICE` (privzeto `omniroute`, storitev v
`docker-compose.selfhost.yml`). `pull` posodobi samo plavajočo oznako (`latest`, `next`); pri pripeti
oznaki `:X.Y.Z` morate najprej urediti oznako.

### Posodobitve z enim klikom prek sprožilne datoteke na gostitelju

Če želite ohraniti delovanje možnosti **Posodobi zdaj**, ne da bi priklopili `/var/run/docker.sock` (kar vsebniku
omogoči korenski dostop do gostitelja — glejte zgornje opozorilo za profil `cli`), v storitvi
OmniRoute nastavite `DOCKER_UPDATE_TRIGGER_FILE` in na gostitelju zaženite nadzornik:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Pot mora biti znotraj `DATA_DIR` (relativne vrednosti se razrešijo glede nanj); vse drugo je
zavrnjeno. Možnost **Posodobi zdaj** nato v to datoteko zapiše `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }`,
vrne odgovor `202`, nadzorna plošča pa preverja `/api/system/version`, dokler ni nova različica
aktivna, nato pa se znova naloži. OmniRoute v tem načinu nikoli ne izvede lupinskega ukaza ali ukaza Docker.
Kot pri vsakem dejanju posodobitve je zahteva sprejeta samo od odjemalcev iz povratne zanke/LAN-a.

Podatkovni imenik, priklopljen z vezanim priklopom, gostitelju zagotavlja stabilno pot za spremljanje. Primeri enot `systemd`
(prilagodite `/srv/omniroute` imeniku, ki vsebuje vašo datoteko compose in `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Spremljaj zahteve za posodobitev z nadzorne plošče OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Prenesi in znova ustvari vsebnik OmniRoute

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

Storitev pred prenosom odstrani zahtevo, da se neuspešen zagon ne bi ponavljal v zanki. Brez
`DOCKER_UPDATE_TRIGGER_FILE` nadzorna plošča ohrani ročni postopek z ukazom.

## Razpoložljivost: privzeti SQLite je ena replika

Stock Docker / Kubernetes OmniRoute je** en proces vozlišča + en zapisovalnik SQLite** . Visoka razpoložljivost je** ni podprto** na to topologijo.

| Omejitev                           | Posledica                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Posamezna replika                  | naredi** ne** razširite uvedbe zalog z usmerjanjem replik v eno datoteko SQLite. SQLite zapise serializira, vendar lokalne procesne omejitve in predpomnilniki OmniRoute niso usklajeni in obnovitev baze podatkov lahko pusti drugemu procesu pisanje v staro datoteko. Na omrežnih nosilcih, kot sta NFS ali CIFS, je lahko datoteka še vedno poškodovana. |
| Ponovno ustvarite / znova zaženite | **Popolni izpad** SSE med letom, sej nadzorne plošče in stanja v pomnilniku. Vsaka povezana stranka odpade. Nove zahteve med oknom prazne končne točke dobijo povratni proxy**`502 Bad Gateway: Unknown error`** , ne OmniRoute JSON — odjemalci tega ne morejo razlikovati od napake ponudnika (#11015).                                                    |
| Ista zanka dogodkov kot `/healthz` | Zaseden katalog ali stiskanje lahko zakasnita sonde. V Kubernetesu lahko kratka časovna omejitev delovanja povzroči, da se kubelet znova zažene** samo** replika.                                                                                                                                                                                            |

**Matrica sonde** (glejte tudi [priporočila sonde Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sonda            | Tarča                                                      | Ne uporabljajte                                                  |
| ---------------- | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| Živahnost        | TCP na `PORT` (privzeto `20128`) ali mehko HTTP `/healthz` | `/api/monitoring/health`                                         |
| Pripravljenost   | HTTP `GET /healthz`                                        | Kratke časovne omejitve, ki zanko dogodkov obravnavajo kot mrtvo |
| Globoko / ljudje | `/api/monitoring/health`                                   | Avtomatizirano kubelet liveness                                  |

**Nadgradnje:** pričakujte, da bo vsaka seja padla. Izčrpajte stranke, če lahko; na privzeti SQLite ni tekoče posodobitve. pravilniki ponovnega zagona Docker znova zaženejo vsebnik, ki se zapre. `HEALTHCHECK` ki poroča `unhealthy` sam po sebi ne zažene znova delujočega vsebnika.

Pripravljeni manifesti in grafikon Helm v živo v `deploy/kubernetes/` in `deploy/helm/omniroute/` — glejte [vodnik za uvajanje Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Delček Kubernetes za a** ena replika** (Potrebno je ponovno ustvarjanje; ne dvignite `replicas` za eno datoteko SQLite ):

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

`preStop` spanje omogoča, da kube spusti storitvene končne točke pred SIGTERM torej** novo** promet ustavi proces umiranja. `/v1/responses` SSE med letom se izčrpa do `SHUTDOWN_TIMEOUT_MS` (privzeto 30 s) prek težkih vstopnih zakupov (#11015). Nove zahteve, ki še vedno dosežejo proces, dobijo `503` + `Retry-After: 5`. Vrzel Znova ustvari prazno končno točko, dokler zamenjava ni pripravljena, ostane močan izpad —, ki je topologija SQLite, ne napačna konfiguracija sonde.

Zunanji Postgres /večzapisovalni HA je** ne** dokumentirana zaloga. Če potrebujete HA, obdržite eno repliko ali zaženite topologijo, ki jo je projekt preizkusil in dokumentiral ločeno. Delo Postgres/MySQL živi v [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Dokler se to ne pošlje, je edini podprt način razmnoževanja** velik** Zmogljivost `/v1/responses` je N neodvisnih procesov (naslednji razdelek), ne `replicas > 1` na enem nosilcu.

## Razširitev: N neodvisnih procesov

### lastništvo rotacije žetona Codex

Kopije enega računa Codex ne smejo neodvisno porabiti njegovega žetona za osvežitev za enkratno uporabo. Na primerkih, ki uporabljajo samo sinhronizirane poverilnice, nastavite `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Pustite ga nenastavljenega pri lastniku ene rotacije. Vsak proces še vedno potrebuje svoj `DATA_DIR`; ta možnost niti ne deli SQLite niti ne zagotavlja sinhronizacije žetonov ali porazdeljenega zaklepanja.

Pasivni primerek ponovno prebere povezavo, ko je potrebna osvežitev, in sprejme samo drugačen žeton dostopa, ki še ni potekel. V nasprotnem primeru je osvežitev onemogočena, ne da bi potekla ali deaktivirala povezavo ali štela napako prekinitve osvežitve. Resnične napake pri preverjanju pristnosti navzgor še vedno uporabljajo običajno obračunavanje napak, eksponentno ohlajanje in običajno napako odjemalca; deaktivacija računa ostane trajna. Sinhronizirajte zasukane žetone lastnika, preden žetoni za dostop potečejo (privzeta prednost proaktivne osvežitve je pet minut) ali znova uvozite datoteko za preverjanje Codex. Pasivni uvozi shranijo dobavljene žetone, ne da bi jih preverili na končni točki žetona. Ročna osvežitev dashboard/API vrne `409 refresh_disabled`; nove prijave OAuth so nespremenjene. Glej [referenco okolja](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

En proces Node je** ena kopica V8** . Dva prekrivajoča se agenta za kodiranje ~ 3 MiB / ~ 750k-žetonov `POST /v1/responses` (RTK + Caveman) prekineta to kopico pri ~ 12 Gi (`FATAL ERROR: Reached heap limit`) in lahko OOM 16 Gi cgroup. Glej [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Ta meritev je a** pomnilniški proračun** opozorilo, ne izdelek hard-max dveh sočasnih dolgih `/v1/responses`. Sprejem težkega klepeta je omejen s samodejno izpeljanim proračunom za vnos bajtov (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`), ki je odmerjen od iste zgornje meje V8/cgroup, ki ga — preglasi navzgor (ali nastavi zgornjo omejitev števila zahtev `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` ) v procesu že velikosti, ki ponovno uvede prekinitev. Mali klepeti, `/healthz`, `/v1/models` in MCP so** ne** v tej kapici.

### En proces: več kot dva dolga `/v1/responses`

A** zdravo** proces (kup pod `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, privzeto `0.75`)** maj** zaženite več kot dva hkratna dolga `POST /v1/responses` ko je proračun v bajtu za celoten proces (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) še dovolj prostora. Telesa na ali nad `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (privzeto 256 KiB) vzamejo enak težki zakup kot strukturno težke zahteve in uporabljajo isti umik [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Na desetine sočasnih dolgih odjemalcev SSE (operaterji pogosto potrebujejo 40–50) je a** pomnilniški proračun** vprašanje — velikost kopice + primary/headroom reže + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — ni trda omejitev izdelka »največ 2«. Kopica pod pritiskom se še vedno razprši z `503` ki ga je mogoče znova poskusiti, tako da se #7849 ne vrne.

Za** množijo kupe** (neodvisni stari prostori V8)** danes** :

| naredi                                                                                                                                                 | ne                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Teči** N containers/pods** , vsak s svojim** lasten** `DATA_DIR` / glasnost                                                                            | Nastavite `replicas > 1` proti eni datoteki SQLite                                    |
| Velikost težka med letom + zdrav prostor za višino iz kopice / proračun v bajtih med letom; 1–2 je konzervativna privzeta vrednost #7849, ne trdi maks | Enemu procesu dajte 8 × RAM in neomejeno zgornjo mejo števila                         |
| Izbirno: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` za** skupni števci kvot**                                                                | Obravnavajte Redis kot skupno SQLite — ni                                             |
| Podvojene skrivnosti ponudnika v vsako instanco (ali sprejmite particionirane nadzorne plošče)                                                         | Pričakujte eno nadzorno ploščo/en dnevnik klicev v vseh instancah                     |
| Spredaj s katerim koli izravnalnikom obremenitve; dovolj je sticky z ključem API ali sejo                                                              | Zahtevajte vmesno programsko opremo, specifično za prodajalca, ki se zaveda velikosti |

Afiniteto med sejo in računom lahko delite tudi prek Redis: nastavite `OMNIROUTE_SESSION_AFFINITY_STORE=redis` in `REDIS_URL` za vsak proces z enakim `REDIS_KEY_PREFIX` in pozitivno nastavitvijo `sessionAffinityTtlMs`. Zatiči razrešijo zgoščene identitete uporabniških računov v primerno lokalno povezavo vsakega procesa, zato računom OAuth z ujemajočimi se metapodatki o identiteti ni treba imeti ujemajoče se povezave IDs. Znane identitete računov imajo prednost pred protislovnimi lokalnimi IDs pri ločljivosti pinov in varovani izselitvi; zapisi brez identitete (ali klicatelji izselitve brez identitete) ohranijo podedovano zaščito ID. Računi brez stabilne identitete uporabe še vedno zahtevajo ujemanje IDs. napake Redis ali klici, ki presegajo 100 ms, se vrnejo na lokalni SQLite. Vsaka shramba afinitete Redis omeji odprte operacije na 8, zaobide Redis takoj, ko je polna, in sprosti reže šele, ko se osnovno delo poravna, ne ob roku klicatelja. Med izpadom Redis ni skupne resnice: vsak primerek se vrne k svoji lokalni afiniteti, seje se lahko znova pripnejo enkrat na primerek in primerki se lahko razlikujejo. Lepljivost se ponovno konvergira skozi Redis, ko si opomore. Časovna omejitev omejuje čakanje in ne poslanega EVAL, ki lahko pristane po nadomestnem delu. Zapisi pri usmerjanju primerjajo natančno vrednost, opaženo z odločitvijo o usmerjanju, ne novo branje časa mutacije; opazovano zgrešeno ali nadomestno opazovanje SQLite se primerja z odsotnim ključem Redis. Zastareli zatiči so zamenjani v enem CAS, zato pozen ukaz ne more nadomestiti ali izbrisati novejšega, drugačnega zatiča. Redis bere atomsko vrne vrednost in preostali strežnik TTL; pozitiven PTTL (ali brez izteka) določa živost, ne pisateljev časovni žig JSON ali bralčeva ura. Lokalni posnetki preslikajo preostali TTL v lokalni rok; obstoječi ključi JSON ostanejo berljivi in njihovi neobdelani bajti se ohranijo za CAS. Redis je edini vir resnice, medtem ko odgovarja. Potrjene skupne vstavitve, dotiki in izbrisi odstranijo lokalni vnos, nikoli ga ne namestijo ali osvežijo. SQLite na poti Redis vsebuje samo lastne nadomestne odločitve tega primerka zaradi napak Redis, časovnih omejitev ali nasičenosti sprejema, omejeno na TTL kot prej. Manjkajoči lokalni pin ob kasnejšem izpadu stane en nov izbor (en zgrešen pozivni predpomnilnik), ne napačen ali izločen račun. Zavrnjeni upserti vrnejo zmagovalca v skupni rabi in njegov preostali TTL atomsko: običajni izbor ponovno preveri preslikani lokalni rok in uporabi še vedno živega upravičenega zmagovalca, pri čemer se dotakne uporabe in beleženja za ta račun brez drugega pisanja v skupni rabi. Če ni na voljo, izbira obdrži lokalnega kandidata, pusti pin v skupni rabi nespremenjen in odda eno sporočilo o odpravljanju napak. Zavrnjen CAS ne piše SQLite; Redis napake, časovne omejitve ali nasičenost sprejema namesto tega uporabi obstoječo lokalno operacijo. Če odgovor poslane mutacije prispe po časovni omejitvi (sprejeto, zavrnjeno ali napaka), sinhrona primerjava in brisanje natančnih serializiranih vrednosti odstrani samo bajtno identično nadomestno vrstico časovne omejitve. Med to primerjavo in brisanjem ni čakanja; novejši zapis izpada je ohranjen. Varovana izselitev odstrani lastni lokalni pin neuspešnega računa, tudi ko je Redis izključen, in ga znova očisti po potrjeni skupni izselitvi. Čakajoči prejšnji odgovori v skupni rabi ne morejo obnoviti izločenega lokalnega žebljička, ker skupni uspehi nikoli ne napišejo SQLite. Kasnejši nadomestni izpad lahko znova pripne račun; pozneje sprejeto skupno pisanje obstaja samo v Redis. Redis zgreši, ne posvetujte se z lokalnim rezervnim stanjem. Ko je gonilnik izklopljen, na novo izbrani keglji ohranijo staro obliko štirih polj SQLite JSON ; samo usmerjanje Redis doda zgoščeno identiteto računa. Vnaprej pridobljeni žebljički se ponovno preverijo na meji njihove veljavnosti. Izbira brez zakupa Redis ponovno prebere trgovino, vendar lahko sinhrono načrtovanje zakupa še vedno uporablja žebljiček, izločen med vnaprejšnjim prenosom in načrtovanjem (sprejeto okno najboljšega napora). Obveza zakupa ne more preklopiti med računi po trajni zahtevi: pri zavrnjeni vstavitvi obdrži zahtevanega kandidata samo za to zahtevo in pusti skupnega zmagovalca nedotaknjenega, tako da je dogovor med primerki omejen na to pot. Preostali del tabele še vedno velja: to ne deli lepljivosti kombinirane seje, izvornih žebljičkov Codex turn, semaforjev računov, zaklepanja, omejitev porabe, konfiguracije ali dnevnikov klicev.

Strojna oprema: sočasni dolgi `/v1/responses` na primerek je a** pomnilniški proračun** vprašanje (kup + inflight-byte / #10110). `N` neodvisen `DATA_DIR` s še vedno pomnoži kopice: gostitelj RAM mora pokrivati `N × cgroup`, ne pa "en 16 Gi pod z N = 8." Nikoli ne `replicas > 1` na eno datoteko SQLite.

Sestavite skico (dva kupa, dva zvezka — ne `deploy.replicas: 2`):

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

Gostota med postopkom (stiskanje z izolata HTTP ) je [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Ena logična gruča v trajnem stanju v skupni rabi je [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## regionalne napake Gemini znotraj Docker

Google AI Studio / Gemini API lahko vrne HTTP 400 z FAILED_PRECONDITION in `User location is not supported for the API use.` Uspešna zahteva na gostitelju ne dokazuje, da vsebnik uporablja isto izhodno pot. Naročanje DNS, povezljivost IPv4/IPv6, usmerjanje VPN in konfigurirani posredniki se lahko razlikujejo. Preverite [regije, ki jih podpira Google](https://ai.google.dev/gemini-api/docs/available-regions), kot tudi dejansko pot povezave; sama ta napaka ne identificira slabega ključa API.

### Dajte prednost proxyju, specifičnemu za povezavo

Uporabite [konfiguracijo proxyja za posamezno povezavo](../ops/PROXY_GUIDE.md#4-level-proxy-system) OmniRoute za prizadeto povezavo Gemini, nato ponovite** Testna povezava** in majhna prošnja za isti model. To ohranja spremembo usmerjanja v obsegu te povezave. Preverite, ali je proxy dosegljiv iz vsebnika in ali ga povezava res izbere. Sprememba poti ne zagotavlja regionalne upravičenosti navzgor po toku.

### Primerjajte gostiteljsko in vsebniško omrežje

Pri primerjavi overjenih rezultatov naj bodo ključ, model in zahteva enaki; nikoli ne prilepite poverilnic, proxy gesel ali celotnih avtorizacijskih glav v težavo. Najprej preglejte, katere družine naslovov ponuja razreševalec OS, z uporabo istega ukaza na gostitelju in znotraj vsebnika:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Zamenjajte `omniroute` s storitvijo, ki jo izvajate (na primer `omniroute-web`). Ti ukazi natisnejo družine naslovov brez poverilnic ali naslovov IP. Vrnjeni `6` prikazuje le rezultat IPv6 DNS : prikazuje** ne** dokazati uporabno pot IPv6 ali dostop API. Kjer je nameščen `curl`, primerjajte `curl -4 -I https://generativelanguage.googleapis.com` z `curl -6 -I https://generativelanguage.googleapis.com` v obeh okoljih. Odgovor HTTP dokazuje povezljivost za to sondo, tudi če gre za nepreverjeno napako; samo overjena zahteva modela preizkusi primernost Gemini.

### Alternativa na ravni gostitelja: delujoča politika IPv6 in razreševalca

Poročevalec [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) je obnovil dostop v svojem okolju tako, da je omogočil vsebnik IPv6 in spremenil izbiro naslova glibc. Obravnavajte to kot alternativo, specifično za okolje. Potrdite delujoč gostitelj IPv6, vsebnik egress/routing in pravila požarnega zidu, preden prilagodite nastavitve razreševalnika. Zasebni naslov ULA sam po sebi ne vzpostavi javne povezave IPv6.

Za storitve, ki so že povezane s privzetim omrežjem Compose, ta fragment omogoča IPv6 v tem omrežju; ohranite preostalo storitev, vrata, količine in konfiguracijo:

```yaml
networks:
  default:
    enable_ipv6: true
```

Za imenovano omrežje ga omogočite v omrežju, ki se mu storitev dejansko pridruži. Docker lahko dodeli podomrežje ULA ; izberite eksplicitno podomrežje, ki se ne prekriva, le kadar to zahteva vaše omrežje. Glejte omrežne [možnosti](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) [Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) in Compose networking.

Na a** slika, ki temelji na glibc** , `/etc/gai.conf` lahko spremeni izbiro naslova. Trenutni repozitorij Dockerfile uporablja Debian; slike po meri, ki temeljijo na musl, nimajo tega mehanizma. Sporočena prilagoditev spremeni oznako ULA iz `label fc00::/7 6` v `label fc00::/7 1`. Začnite s celotno tabelo pravilnikov slike in ohranite njene druge vnose: dodajanje vnosa `label` ali `precedence` nadomesti to privzeto tabelo, zato datoteka, ki vsebuje samo spremenjeno vrstico, ne zadošča. [Referenca konfiguracije glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumentira to semantiko. Povežite pregledano datoteko samo za branje na `/etc/gai.conf` in znova ustvarite storitev, da jo uporabite.

To spremeni izbiro naslova OS za** ves izhodni promet v tem vsebniku** . Ne prisili vsake aplikacije, da izbere IPv6: pomembna sta tudi vrstni red DNS in izbira povezave Node. Zlasti `--dns-result-order=ipv4first` daje prednost IPv4 in ni zdravilo za napako IPv4-only. Glejte [Naročanje vozlišča DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Po vsaki spremembi na ravni gostitelja ponovno preizkusite Gemini in druge ponudnike. Za vrnitev nazaj odstranite nastavek `gai.conf` po meri, obnovite prejšnjo omrežno konfiguracijo in znova ustvarite prizadeti service/network med vzdrževalnim obdobjem. Ponovno ustvarjanje omrežja lahko prekine druge vsebnike, ki so nanj priključeni; ne izbrišite obstojnega obsega podatkov.

## Pomembne opombe

- **Način WAL za SQLite:** Ukazu `docker stop` je treba omogočiti, da se dokonča, da lahko OmniRoute zapiše najnovejše spremembe nazaj v `storage.sqlite` prek kontrolne točke. Priložene datoteke Compose že nastavijo 40-sekundno obdobje za ustavitev. Če sliko zaganjate neposredno, ohranite `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Nastavite na `true`, če se rutinske varnostne kopije oziroma varnostne kopije pred zapisovanjem upravljajo zunanje. Selitve obstoječe podatkovne zbirke še vedno zahtevajo lasten trajen varnostni posnetek in zaščito pred množično selitvijo.
- **Trajnost podatkov:** Vedno priklopite nosilec na `/app/data`, da ohranite podatkovno zbirko, ključe in konfiguracije med ponovnimi zagoni vsebnika.
- **Konfiguracija vrat:** Če želite spremeniti privzeta vrata `20128`, preglasite okoljsko spremenljivko `PORT`.

## Glejte tudi

- [Vodnik za uvedbo v VM](../ops/VM_DEPLOYMENT_GUIDE.md) — nastavitev VM + nginx + Cloudflare
- [Vodnik za uvedbo v Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — uvedba v Fly.io
- [Konfiguracija okolja](../reference/ENVIRONMENT.md) — popoln pregled `.env`
