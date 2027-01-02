# 🐳 Docker Guide — OmniRoute (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Potpuna referenca za implementaciju putem Dockera. Za brzi početak pogledajte [Docker odjeljak u README-u](../README.md#-docker).

## Sadržaj

- [Quick Run](#quick-run)
- [Sa datotekom okruženja](#with-environment-file)
- [Docker Compose](#docker-compose)
- [Dostupni profili](#available-profiles)
- [Očvršćavanje u kontejneru](#container-hardening)
- [Konfiguriranje host CLI alata kada OmniRoute radi u Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [Production Compose](#production-compose)
- [Dockerfile Stages](#dockerfile-stages)
- [Kritične varijable okruženja](#critical-environment-variables)
- [Docker Compose with Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare brzi tunel](#cloudflare-quick-tunnel)
- [Image Tags](#image-tags)
- [Ažuriranja kontrolne table u Docker](#dashboard-updates-in-docker)
- [Dostupnost: default SQLite je jedna replika](#availability-default-sqlite-is-single-replica)
- [Gemini regionalne greške unutar Docker](#gemini-regional-errors-inside-docker)
- [Važne napomene](#important-notes)

---

## Quick Run

> **Self-host u jednoj komandi?** Pogledajte [Vodič za samo-host](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (objavljena slika + Redis, samo povratna petlja, bez izbora profila). Brzi rad ispod je put sa jednim kontejnerom za korisnike koji već pokreću Redis negdje drugdje.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Sa datotekom okruženja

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
# Osnovni profil (bez CLI alata)
docker compose --profile base up -d

# CLI profil (ugrađeni Claude Code, Codex i OpenClaw)
docker compose --profile cli up -d

# Profil hosta (prvenstveno za Linux; montira CLI izvršne datoteke hosta samo za čitanje)
docker compose --profile host up -d

# Web profil (Chromium/Playwright za pružaoce web sesija)
docker compose --profile web up -d

# Kombinirajte CLI i CLIProxyAPI pomoćni kontejner
docker compose --profile cli --profile cliproxyapi up -d
```

## Dostupni profili

OmniRoute isporučuje Compose profile za glavne vrste implementacije. Odaberite onaj koji odgovara vašem okruženju.

| Profil          | Usluga           | Kada koristiti                                                                                                                                                   | Naredba                                      |
| --------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (zadano) | `omniroute-base` | Server bez grafičkog interfejsa / minimalno izvršno okruženje, bez uključenih CLI alata pružalaca                                                                | `docker compose --profile base up -d`        |
| `cli`           | `omniroute-cli`  | Agentski tokovi rada koji pozivaju `omniroute providers/setup/doctor` i uključene CLI alate (Codex, Claude Code, Droid, OpenClaw)                                | `docker compose --profile cli up -d`         |
| `host`          | `omniroute-host` | Linux hostovi kojima je potreban pristup CLI alatima hosta nalik opciji `network_mode`, montiranjem `~/.local/bin`, `~/.codex`, `~/.claude` itd. samo za čitanje | `docker compose --profile host up -d`        |
| `cliproxyapi`   | `cliproxyapi`    | Pokrenite pomoćni kontejner [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) na portu `8317` za posredovanje prema nadređenim CLI servisima           | `docker compose --profile cliproxyapi up -d` |
| `web`           | `omniroute-web`  | Pružaoci web sesija kojima je potreban preglednik: `gemini-web`, `claude-web`, `claude-turnstile` (gradi `runner-web`, Chromium je uključen)                     | `docker compose --profile web up -d`         |

> Moguće je kombinirati više profila: `docker compose --profile cli --profile cliproxyapi up -d`.

## Očvršćavanje u kontejneru

Usluge aplikacije `base`, `web`, `cli` i `host` u `docker-compose.yml` koriste `cap_drop: [ALL]` i `no-new-privileges:true` sigurnosnu opciju. Slika radi kao `node` korisnik bez root prava i sluša na visokim portovima, tako da joj nisu potrebne Linux mogućnosti. Sigurnosna opcija sprječava procese da steknu privilegije putem setuid binarnih datoteka.

Samo `cli` profil montira Docker utičnicu za automatsko ažuriranje. Pogledajte [Escape hatch: konfigurirajte vlastiti CLIs kontejnera](#escape-hatch-configure-the-containers-own-clis-use-sparingly) za sigurnosne implikacije.

U korijenski sistem datoteka se može pisati po defaultu. `cli` profil upisuje CLI konfiguraciju i kešira u kućni direktorij kontejnera, `web` profil pohranjuje stanje Chromium sesije, a Next.js runtime može pisati kešove izvan `/app/data`.

Da biste isprobali root fajl sistem samo za čitanje sa `base` profilom, sačuvajte ovo kao `docker-compose.override.yml` pored `docker-compose.yml`. Compose automatski čita zaobilaženje.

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

Postojeći `/app/data` nosač ostaje upisan. Testirajte svoje radno opterećenje prije korištenja ovog nadjačavanja u produkciji, jer će možda trebati pisati na druge staze.

## Konfiguriranje host CLI alata kada OmniRoute radi u Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` i kontrolne ploče** Sačuvaj konfiguraciju** dugme za pisanje svih datoteka kao što je `~/.codex/*.config.toml`. Te staze znače samo nešto na mašini gde CLI zapravo radi. Pokrenite ih unutar kontejnera i zapis će doći u vlastiti dom kontejnera (`/home/node` — slika pokreće `USER node`), gdje ga nijedan host CLI nikada neće pročitati i gdje se odbacuje u trenutku kada se kontejner ponovo kreira.

OmniRoute detektuje ovo i odbija pisanje sa uputstvima umesto da prijavi uspeh koji ne možete koristiti: CLI izlazi iz `2`, a API odgovara `422` sa `containerEphemeralTarget: true`.

### Preporučeno: pokrenite CLI na hostu, OmniRoute u Docker

Kontejner služi API; CLI konfigurira vaše host alate.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Ovo je pravi izbor kada Codex, Claude Code, Cursor ili slično rade na vašem laptopu — što je uobičajeno podešavanje.

### Alternativa: bind-mount host config dirs (`host` profil)

Ako želite da sam kontejner napiše vašu konfiguraciju hosta, montirajte direktorije i usmjerite `CLI_CONFIG_HOME` na korijen montiranja. `host` profil već radi ovo:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Povezivanje je ono što putanju čini pouzdanom: OmniRoute čita `/proc/self/mountinfo` i dozvoljava upisivanje u montirane staze (i u direktorije čija su djeca montirana, što je upravo `/host-home` oblik iznad) dok i dalje odbija one nemontirane.

### Otvor za bijeg: konfigurirajte vlastiti CLIs kontejnera (koristite štedljivo)

Kada CLIs stvarno živi unutar kontejnera ( `cli` profil), upisivanje je namjerno. Proslijedite `--allow-container-write` bilo kojoj `setup-*` komandi ili postavite `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` za server. Upisivanje se nastavlja s upozorenjem da neće preživjeti kontejner.

> **Sigurnosno upozorenje — `cli` profil + `docker.sock` nosač.** `cli` profil povezuje `/var/run/docker.sock` tako da automatski ažuriranje unutar kontejnera može ponovo kreirati stog iz host demona (`src/lib/system/autoUpdate.ts` provjerava taj socket i preskače Docker putanju kada je odsutan). Ta utičnica je** granica povjerenja host-root** : sve što može doći do njega pokreće host Docker demon jer root — može kreirati, pregledati, zaustaviti i ukloniti bilo koji kontejner na hostu. implikacije:
>
> 1. **Nikada ne izlažite port `cli` profila mreži.** Objavite ga na `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — LAN-dostupni `cli` profil pretvara bilo koji RCE na nivou kontrolne ploče u potpuni kompromis hosta. 2.** Nemojte vezivati nikakve dodatne direktorije hosta u `cli` profil.** Docker socket plus bilo koje daljnje montiranje daje kontejneru puni read/write vašem sistemu datoteka i konfiguraciji hosta. Ako vam je potreban alat da vidite projekat, pokrenite ga lokalno sa CLI binarnim — nemojte ga montirati u `cli` kontejner.
>
> Ako vam nije potrebno automatsko ažuriranje unutar kontejnera, ostavite `cli` profil isključen (`COMPOSE_PROFILES=core,redis` ili kraće). Ostali profili ne montiraju Docker utičnicu.
>
> Pogledajte `docs/security/MITM-TPROXY-DECRYPT.md` (git; nije kompajliran u `/docs`) za povezani model prijetnje oko MITM i `docs/security/SUPPLY_CHAIN.md` za `codex`/`claude-code`/`droid`/`openclaw` binarni lanac porijekla.

## Redis Sidecar

OmniRoute se oslanja na Redis za distribuirani limitator brzine i dijeljeni keš. Servis `redis` je **uvijek definisan** u datoteci `docker-compose.yml` (nije ograničen profilom) i pokreće se zajedno sa svakim drugim profilom.

| Detalj                 | Vrijednost                                |
| ---------------------- | ----------------------------------------- |
| Slika                  | `redis:7-alpine`                          |
| Naziv kontejnera       | `omniroute-redis`                         |
| Interni port           | `6379`                                    |
| Port hosta (zamjena)   | `REDIS_PORT` (zadano je `6379`)           |
| Adresa hosta (zamjena) | `REDIS_BIND_HOST` (zadano je `127.0.0.1`) |
| Volumen                | `omniroute-redis-data` → `/data`          |
| Provjera ispravnosti   | `redis-cli ping` (interval od 10 s)       |

Povezane varijable okruženja:

- `REDIS_URL` — string veze koji se prosljeđuje aplikaciji (zadano je `redis://redis:6379`).
- `REDIS_PORT` — mapiranje porta na strani hosta za Redis kontejner.
- `REDIS_BIND_HOST` — interfejs hosta na kojem se port objavljuje. Zadano je `127.0.0.1`.

> **Zašto je zadana povratna petlja:** sidecar se pokreće bez opcije `requirepass`, a kontejneri
> aplikacije pristupaju mu preko compose mreže (`redis:6379`) — objavljeni port služi
> samo za alate na strani hosta (`redis-cli`, lokalni `npm run dev`). Objavljivanje na
> `0.0.0.0` izložilo bi Redis bez autentifikacije svakom hostu na vašoj lokalnoj mreži. Ako postavite
> `REDIS_BIND_HOST=0.0.0.0`, također dodajte `--requirepass` u `command:` servisa.

**Onemogućavanje Redisa** se ne preporučuje (limitator brzine će prijeći na rezervno rješenje u memoriji). Ako to ipak morate učiniti, uklonite/komentarišite blok servisa `redis:` u datoteci `docker-compose.yml` ili ga skalirajte na nulu:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

`memory` profil pokreće Qdrant kao opciono skladište vektora. Pogledajte [Memorijski sistem](../frameworks/MEMORY.md) da biste saznali kada ga koristiti.

Novoj instalaciji nije potreban dodatni korak: `docker compose --profile memory up -d` kreira prazan volumen.

### Nadogradnja postojećeg Qdrant volumena

Qdrant ne podržava preskakanje sporednih verzija na jednom čvoru: svaki početak migrira pohranu iz prethodne manje verzije. Pokretanje trenutne slike na starijem volumenu može se zaustaviti pri pokretanju sa `Failed to read segment state`. Pređite `omniroute-qdrant-data` volumenom kroz najnoviju zakrpu za svaki manji prije nego što započnete novu datoteku za sastavljanje.

1. Zaustavite prikolicu i sačuvajte kopiju volumena u trenutnom direktoriju:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Pokrenite svaku verziju jednom, redom. Petlja se zaustavlja na prvoj verziji koja se ne pokreće ili nije spremna:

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

3. Ponovo pokrenite prikolicu: `docker compose --profile memory up -d`.

Preskočite verzije na kojima je vaš volumen već radio. OmniRoute v3.8.55 i ranije isporučeni Qdrant v1.12.4, a v3.8.56 isporučeni v1.17.1; petlja počinje na v1.17.1 jer otvara skladište napisano od v1.12.4.

Ako korak ne uspije, uklonite `qdrant-upgrade` kontejner i vratite `qdrant-storage.tgz` u volumen prije nego što pokušate ponovo. OmniRoute u međuvremenu nastavlja raditi: preuzimanje se vraća u lokalnu prodavnicu kada Qdrant nije dostupan.

## Production Compose

Za izolirani proizvodni snimak koji radi uz dev, koristite `docker-compose.prod.yml`.

| Detalj                          | Vrijednost                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| File                            | `docker-compose.prod.yml`                                                          |
| Zadani port na kontrolnoj tabli | `PROD_DASHBOARD_PORT=20130` (mapirano na interni `${DASHBOARD_PORT:-20128}`)       |
| Zadani API port                 | `PROD_API_PORT=20131`                                                              |
| Slika                           | `omniroute:prod` (izgrađen od `runner-cli` mete)                                   |
| Redis kontejner                 | `omniroute-redis-prod` (`redis:8.8.6`, namjenski `redis-prod-data` volumen)        |
| Obim podataka                   | `omniroute-prod-data` (nazvan, opstao tokom rekonstrukcije)                        |
| Zdravstveni pregledi            | `node healthcheck.mjs` + `redis-cli ping`, sa `depends_on` gated na Redis zdravlje |

Kako koristiti:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

prod stack radi paralelno sa dev compose (različiti nazivi kontejnera, portovi i volumeni), tako da možete nastaviti iterirati lokalno dok proizvodnja traje.

## Dockerfile Stages

Repozitorijum šalje višestepeni Dockerfile (`Dockerfile`). Izložene su četiri faze; odaberite pravi `target` za vaš slučaj upotrebe.

| Stage         | Osnovna slika         | Svrha                                                                                                                                                                                                                                                                                     |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Instalira deps (`npm ci --legacy-peer-deps`) i pokreće `npm run build` (Turbopack po defaultu — vidi resurse za vrijeme izgradnje ispod)                                                                                                                                                  |
| `runner-base` | `node:26-trixie-slim` | Vrijeme izvođenja proizvodnje sa samostalnim izlazom Next.js.** Nema provajdera CLIs u paketu.**                                                                                                                                                                                          |
| `runner-cli`  | `runner-base`         | Dodaje `git`, `docker.io`, `docker-compose` i globalni CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Odaberite ovo za agentske tokove posla.**                                                                                                               |
| `runner-web`  | `runner-base`         | Dodaje Playwright + Chromium pretraživač (`--with-deps`) za dobavljače web sesija: `gemini-web`, `claude-web`, `claude-turnstile`.** Odaberite ovo kada koristite te provajdere** — obična slika ne uspijeva u trenutku zahtjeva bez nje (pogledajte `-web` napomenu pod Kanali izdanja). |

Izgradite određeni cilj ručno:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Kaljena (DHI) varijanta

`Dockerfile.hardened` je slika za uključivanje samo za proxy implementacije. Kopira OmniRoute aplikaciju iz `runner-base` slike u Docker hardened Images (DHI) node zakačene u digest i radi kao UID/GID `1000:1000`. Varijanta još nema objavljenu oznaku. Izgradite ga lokalno nakon prijave na `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Vrijeme izvođenja se isporučuje bez shell-a, npm-a, libsecret-a ili provajdera u paketu CLIs. Funkcije koje pokreću te CLIs, instaliraju ugrađene usluge putem npm-a, čitaju Linux privezak ključeva putem libsecret-a ili pokreću komande kroz `sh` su nedostupne. Ponovo izgradite i ponovo postavite sa hosta da ažurirate sliku. Kontrolna tabla ga ne može ažurirati na mjestu. Slika preskače `check-permissions.sh`, tako da ne upozorava na volumen podataka koji se ne može pisati niti primjenjuje promjene baznog puta izvođenja.

### Resursi za vrijeme izgradnje

Tri build arga kontrolišu koliko košta `builder` faza. Oni su samo za vrijeme izgradnje. — `OMNIROUTE_MEMORY_MB` (ispod) je zasebno, runtime dugme.

| Build arg                   | Default | Efekat                                                                                          |
| --------------------------- | ------- | ----------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`     | `0` gradi s webpackom: niža vršna memorija, sporija. `1` se odlučuje za Turbopack.              |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`  | V8 plafon gomile (`--max-old-space-size`) za stvoreni `next build`.                             |
| `OMNIROUTE_BUILD_WORKERS`   | `2`     | Feeds `CIRCLE_NODE_TOTAL`; Sljedeće izvodi `workers = N - 1` za prikupljanje podataka stranica. |

`OMNIROUTE_BUILD_WORKERS` je onaj koji treba dizati na velikom graditelju i onaj na koga posumnja kada ograničena građa umre** poslije** `✓ Compiled successfully`. Svaki radnik podataka stranica je svoj vlastiti proces, kao i sam roditelj `next build` ; živa VPS reprodukcija (izdanje #7518) mjerila je vrh svakog procesa RSS na ~ 4,5 GB neovisno o `NODE_OPTIONS` zastavici hrpe (Turbopack se kompilira u native/Rust memoriji izvan V8 hrpe). Podrazumevana veličina `2` (→ 1 radnik, ukupno 2 procesa) je veličine za 16 GB / 4 vCPU pokretača koje hostuje GitHub koje koristi cevovod za objavljivanje. Na `8` (→ 7 radnika) tom trkaču je ponestalo memorije i buildkit nije uspio u koraku sa `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 radnika) i dalje se nije uklapao kada je RSS po procesu izmjeren direktno umjesto da se zaključi. `tests/unit/docker-build-memory-budget.test.ts` vrši aritmetiku u odnosu na izmjerenu cifru i ne uspijeva ako bilo koje dugme preraste trkač.

Turbopack kompilira u izvornu Rust memoriju koja živi** vani** V8 hrpa, tako da ga `OMNIROUTE_BUILD_MEMORY_MB` ne ograničava. Na hostu sa plafonom memorije build se zatim SIGKILLed od strane OOM killer-a bez ikakvog teksta greške — jednostavno se zaustavlja u sredini `Creating an optimized production build`, što se čita kao hang, a ne kao nedostatak memorije. Zato je `Dockerfile` zadano postavljen na webpack (`OMNIROUTE_USE_TURBOPACK=0`), za razliku od `npm run dev` / `npm run build`, gdje je Turbopack zadani kod: goli `docker build .` bez arga za izgradnju (ono što pokreću željeznica i drugi hostovi jednim klikom) ne smije tiho umrijeti na gradilištu ograničenom memorijom. Objavljene slike već eksplicitno prolaze `OMNIROUTE_USE_TURBOPACK=0` u `docker-publish.yml`. Na builderu sa dosta RAM, odaberite Turbopack za bržu gradnju:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` je omogućen, tako da `next build` pokreće roditelj** i** radni proces i svaki posebno poštuje `OMNIROUTE_BUILD_MEMORY_MB`. Dimenzionirajte plafon kontejnera iznad otprilike dvostruko veće vrijednosti, a ne jednom.

Izmjereno na ovom stablu (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler   | Plafon kontejnera | Rezultat                               |
| --------- | ----------------- | -------------------------------------- |
| Turbopack | 8 GiB / 16 GiB    | OOM-ubio oboje, tiho                   |
| webpack   | 8 GiB             | build worker SIGKILLed                 |
| webpack   | 12 GiB            | uspio, dostigao je vrhunac na 11,1 GiB |

### Runtime defaults

Zadane postavke izvozi `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Ponašanje memorije u Docker:

- Slika postavlja `OMNIROUTE_MEMORY_MB=1024` i iz nje izvodi `NODE_OPTIONS=--max-old-space-size=1024`.
- Stvarni proces servera pokreće samostalni pokretač, koji čita `OMNIROUTE_MEMORY_MB` i dodaje `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Čvor koristi posljednju ponovljenu `--max-old-space-size` vrijednost, tako da postavljanje `OMNIROUTE_MEMORY_MB` kontrolira efektivno Docker ograničenje hrpe.
- Budući da ga slika uvijek postavlja, lanserov vlastiti RAM kalibrirani rezervni postav nikada se ne primjenjuje pod Docker. Eksplicitno ga povećajte za radno opterećenje (tabela ispod). `2048` je još uvijek premali za agenta za kodiranje `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Vrijeme izvođenja RAM za agente za kodiranje

Zadana vrijednost 1 GiB Docker je dashboard/light-chat pod, a ne veličina proizvodnje. Duga `POST /v1/responses` tijela (stotine poruka, desetine alata) zadržavaju više grafova u memoriji tokom kompresije. Dva preklapajuća zahtjeva ~ 3 MiB / ~ 750k-token prekinula su V8 na** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) i pogodio cgroup od 16 GiB OOM. Vidi [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Veličina** cgroup `--memory` iznad gomile** — izvorni baferi, SQLite i međuprodukti kompresije nalaze se izvan V8.

| Opterećenje posla                            | `OMNIROUTE_MEMORY_MB`     | Kontejner / cgroup   | Bilješke                                                                             |
| -------------------------------------------- | ------------------------- | -------------------- | ------------------------------------------------------------------------------------ |
| Kontrolna tabla, jedan lagani razgovor       | `1024` (zadana slika)     | ≥2 GiB               |                                                                                      |
| Jedan agent za kodiranje (Claude/Codex/Grok) | `8192`                    | ≥10 GiB              | Tipična `/v1/responses` za jednu sesiju                                              |
| Dvije istovremene duge `/v1/responses`       | `10240`–`12288`           | ≥12–16 GiB           | Izmjereno prekidanje V8 na ~ 12 GiB hrpi                                             |
| Tri + istovremena duga konteksta             | nemojte na jednom procesu | serialize / more RAM | Zadani prijem u teškoj kategoriji je 1 u letu; podizanje bez RAM ponovo uvodi prekid |

`omniroute serve` na golom metalu kalibrira ~ 35% RAM (zategnuto `[512, 4096]`) kada je `OMNIROUTE_MEMORY_MB`** unset** . Docker uvijek postavlja `1024`, tako da se kalibracija nikada ne izvodi u službenoj slici.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kritične varijable okruženja

Pored zadanih vrijednosti dokumentovanih u [ENVIRONMENT.md](../reference/ENVIRONMENT.md), sljedeće varijable su najvažnije pri pokretanju unutar Dockera:

| Varijabla                     | Svrha                                                                                                                                                                                                                                                                                     | Zadana vrijednost                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Dijeljena tajna za WebSocket most. **Obavezna u produkciji** — postavite je na snažan nasumični niz znakova.                                                                                                                                                                              | nije postavljeno (mora se navesti) |
| `REDIS_URL`                   | Niz za povezivanje s pozadinskim sistemom za ograničavanje brzine / keširanje                                                                                                                                                                                                             | `redis://redis:6379`               |
| `REDIS_PORT`                  | Port na strani hosta za uključeni Redis kontejner                                                                                                                                                                                                                                         | `6379`                             |
| `REDIS_BIND_HOST`             | Mrežno sučelje hosta na kojem se objavljuje uključeni Redis port (povratna petlja, osim ako dodate AUTH)                                                                                                                                                                                  | `127.0.0.1`                        |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Putanja na hostu montirana u profil `cli` na `/workspace/omniroute` za tokove rada samostalnog ažuriranja                                                                                                                                                                                 | `.` (trenutni direktorij)          |
| `OMNIROUTE_MEMORY_MB`         | Ograničenje Node heap memorije tokom izvršavanja za Docker samostalni server; nadjačava zadanu vrijednost slike navedenu iznad. Agenti za kodiranje: `8192`+ (pogledajte [RAM tokom izvršavanja](#runtime-ram-for-coding-agents)).                                                        | `1024`                             |
| `DASHBOARD_PORT` / `API_PORT` | Nadjačava izložene portove za kontrolnu ploču (20128) i API (20129)                                                                                                                                                                                                                       | `20128` / `20129`                  |
| `APP_BIND_HOST`               | Mrežno sučelje hosta na kojem docker-compose objavljuje portove kontrolne ploče/API-ja/live-WS-a. Kada je `REQUIRE_API_KEY=false` (zadano), `0.0.0.0` izlaže anonimni `/v1` proxy lokalnoj mreži — proširite pristup samo uz `REQUIRE_API_KEY=true` ili reverzni proxy ispred aplikacije. | `127.0.0.1`                        |
| `CLIPROXY_BIND_HOST`          | Mrežno sučelje hosta na kojem docker-compose objavljuje pomoćni kontejner `cliproxyapi` — njegov volumen podataka sadrži pristupne podatke pružatelja usluga.                                                                                                                             | `127.0.0.1`                        |
| `OMNIROUTE_PLUGINS_DIR`       | Direktorij koji skener dodataka tokom izvršavanja čita i u koji instalira dodatke. Postavite ga kada su dodaci montirani povezivanjem: zadana vrijednost prati `HOME`, koji slika ne mora izvoziti.                                                                                       | `~/.omniroute/plugins`             |
| `OMNIROUTE_BASE_PATH`         | URL podputanja kada je aplikacija objavljena iza reverznog proxyja (npr. `/omniroute`)                                                                                                                                                                                                    | _(prazno = korijen)_               |
| `NEXT_PUBLIC_BASE_URL`        | Javno ishodište preglednika uključujući podputanju (npr. `https://host/omniroute`)                                                                                                                                                                                                        | nije postavljeno                   |
| `PROD_DASHBOARD_PORT`         | Port kontrolne ploče na strani hosta za `docker-compose.prod.yml`                                                                                                                                                                                                                         | `20130`                            |
| `CLIPROXYAPI_PORT`            | Port na strani hosta za pomoćni kontejner `cliproxyapi`                                                                                                                                                                                                                                   | `8317`                             |

## Obrnuti proxy na podputu (Traefik / nginx)

Next.js `basePath` is compiled into the standalone bundle. OmniRoute records the baked value in a sentinel file at the app root (written during `npm run build`; read by `scripts/docker/ensure-docker-base-path.mjs`) and compares it with `OMNIROUTE_BASE_PATH` when the container starts. When they differ and the image was built for the domain root, the entrypoint rewrites the standalone manifests, the embedded `basePath`/`assetPrefix` literals (Next 16 renders SSR asset URLs from `assetPrefix` alone — the patcher mirrors the subpath into it), the baked `/_next/static` asset URLs (client-reference manifests, media imports, prerendered error pages) and the client `process.env` shim before `node dev/run-standalone.mjs` runs.

### Compose build (preporučeno)

Postavite obje varijable u `.env`, a zatim ponovo izgradite tako da se slika i vrijeme izvođenja slažu:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` prosljeđuje `OMNIROUTE_BASE_PATH` kao Docker build-arg i kao varijablu okruženja za izvršavanje.

### Unaprijed izgrađena root slika + runtime subpath

Objavljene `cheaperinference/omniroute:*` slike su napravljene za korijen domene. Još uvijek možete postaviti `OMNIROUTE_BASE_PATH` u vrijeme izvođenja; kontejner zakrpi paket jednom prilikom pokretanja. Uparite ga s odgovarajućim javnim porijeklom:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Konfigurirajte obrnuti proxy za prosljeđivanje** puna** vanjski put (ne uklanjajte prefiks). Traefik bi trebao usmjeriti `PathPrefix(`/omniroute `)` do kontejnera bez `StripPrefix`, tako da Next.js prima `/omniroute/...` i opslužuje sredstva od `/omniroute/_next/...`.

Docker healthcheck ispituje laganu krajnju tačku životnog ciklusa `/healthz` s prefiksom aktivnog `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` ostaje dostupan za human/dashboard dijagnostiku; da biste kontejner HEALTHCHECK usmjerili natrag na njega (na primjer za duboko provođenje zdravlja), postavite `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Taj put je a** duboko** provjerite ( sažetak nadzora DB + ) — prikladno za Docker-ov rijetki `HEALTHCHECK` ako se ponovo odlučite, ali** ne** za Kubernetes `livenessProbe` intervale.

Za orkestratore (Kubernetes, Nomad, itd.):

| Sonda                | Prefer                                                                | Izbjegavajte                                                      |
| -------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Živost               | HTTP `GET /livez`, ili TCP na glavnom portu (`PORT`, default `20128`) | `/api/monitoring/health` kao živost                               |
| Spremnost            | HTTP `GET /healthz`                                                   | Kratki tajm-auti koji tretiraju zauzetu petlju događaja kao mrtvu |
| Duboko / crna kutija | `/api/monitoring/health`                                              | —                                                                 |

`/healthz` prijavljuje životni ciklus procesa (`ok` / `starting` / `stopping`). `/livez` je samo proces-živ (200 kad god se rukovalac može pokrenuti; ne čeka na spremnost). Oba se i dalje izvode u istoj petlji događaja čvora kao i rukovanje zahtjevima, tako da katalog vezan za CPU ili rad na kompresiji ih može odgoditi — zauzet ≠ mrtvim. Radije TCP živost ako HTTP sonde istekne. Puno navođenje sonde: [Vodič za praćenje — Preporuke Kubernetes sonde](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute se može bezbedno otkriti korišćenjem Caddy-jevog automatskog obezbeđivanja SSL. Osigurajte DNS A zapis vaše domene ukazuje na IP vašeg servera.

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

Caddy postavlja standardna zaglavlja za prosljeđivanje za uzvodni kontejner. OmniRoute koristi `NEXT_PUBLIC_BASE_URL` kao kanonsko javno poreklo za OAuth povratne pozive i generisane javne veze; autentificirani zapisi na kontrolnoj tabli koriste zahtjeve istog porijekla plus CSRF zaštitu vezanu za sesiju. Omogućite `OMNIROUTE_TRUST_PROXY` samo za napredne implementacije gdje namjerno želite da OmniRoute izvede javno porijeklo iz pouzdanih proslijeđenih zaglavlja umjesto eksplicitne konfiguracije.

## Cloudflare brzi tunel

Podrška kontrolne table za implementacije Docker uključuje jedan klik**Cloudflare Brzi tunel** na `Dashboard → Endpoints`. Prvo omogućavanje preuzima `cloudflared` samo kada je potrebno, pokreće privremeni tunel do vaše trenutne `/v1` krajnje tačke i prikazuje generisani `https://*.trycloudflare.com/v1` URL direktno ispod vašeg normalnog javnog URL.

Paneli tunela krajnje tačke (Cloudflare, Tailscale, ngrok) mogu se prikazati ili sakriti od `Settings → Appearance` bez promjene aktivnog stanja tunela.

### Tunnel Notes

- Quick Tunnel URLs su privremeni i mijenjaju se nakon svakog ponovnog pokretanja.
- Brzi tuneli se ne vraćaju automatski nakon ponovnog pokretanja OmniRoute ili kontejnera. Ponovo ih omogućite na kontrolnoj tabli kada je potrebno.
- Upravljana instalacija trenutno podržava Linux, macOS i Windows na `x64` / `arm64`.
- Upravljani brzi tuneli su podrazumevani na HTTP/2 transport kako bi se izbegla bučna upozorenja QUIC UDP bafera u ograničenim okruženjima kontejnera. Postavite `CLOUDFLARED_PROTOCOL=quic` ili `auto` ako želite drugačiji transport.
- Docker slike skupljaju korijene sistema CA i prosljeđuju ih upravljanom `cloudflared`, čime se izbjegavaju greške TLS povjerenja kada se tunel pokrene unutar kontejnera.
- Postavite `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` ako želite da OmniRoute koristi postojeću binarnu datoteku umjesto da je preuzima.

## Image Tags

| Slika                        | Tag      | Veličina             | Opis                                                   |
| ---------------------------- | -------- | -------------------- | ------------------------------------------------------ |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB komprimiran | Najviša** objavljeno** stabilan SemVer (ne git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB komprimiran | Zakačite ovu klasu oznaka za GitOps                    |

Iste slike se objavljuju u tri repozitorijuma, sa istim pregledima po arhitekturi: `cheaperinference/omniroute` (Docker Hub, Cheaper Inference organizacija, od 3.8.53 nadalje), `ghcr.io/cheaper-inference/omniroute` i naslijeđeni `diegosouzapw/omniroute`, koji čuva svoju povijest povlačenja i još uvijek prima svako izdanje. Postojeće `diegosouzapw/omniroute` implementacije se stalno ažuriraju; mijenjanje naziva slike je opciono. `:next` / `:next-web` kanal prije izdanja ispod je objavljen samo za `diegosouzapw/omniroute` i GHCR.

Manifest na više platformi: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker automatski bira odgovarajuću arhitekturu; proslijedite `--platform linux/amd64` ako trebate prisiliti AMD64 emulaciju na ARM hostovima.

### Release Channels

OmniRoute objavljuje zasebne Docker kanale za stabilna izdanja, aktivno testiranje grane izdanja i razvojne verzije.

| Kanal                           | Izvor                                  | Promjenjivost                             | Preporučena upotreba                                                                                                          |
| ------------------------------- | -------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned release               | Nepromenljivo                             | Proizvodne implementacije koje pričvršćuju točno izdanje                                                                      |
| `:latest` / `:latest-web`       | Najviša** objavljeno** stabilna SemVer | Promjenjivi stabilni pokazivač            | Prati stabilna izdanja** poslije** SemVer publish posao — radi** ne** pratiti `main` ili neobjavljena `release/v*` urezivanja |
| `:next` / `:next-web`           | Trenutna zadana grana `release/v*`     | Promjenjivi pokazivač prije objavljivanja | Testiranje popravaka koji su stigli na granu aktivnog izdanja, ali još nisu u stabilnom izdanju                               |
| `:main` / `:main-web`           | `main` branch                          | Promjenjivi razvojni pokazivač            | Samo razvojno i integracijsko testiranje                                                                                      |

#### Pružaoci web sesija: `-web` slike

Svaki kanal iznad se udvostručuje kao `-web` oznaka (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), izgrađena od `runner-web` faze — iste slike plus Playwright i Chromium pretraživač. Obična slika se šalje** bez** hrom; `gemini-web`, `claude-web` i `claude-turnstile` trebaju.

Greška je odgođena, a ne vrijeme pokretanja: ti provajderi navode svoje modele i prikazuju se kao povezani na kontrolnoj tabli, a samo prvi zahtjev ne uspijeva sa

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Ako koristite te provajdere, povucite `-web` oznaku kanala na kojem se već nalazite — ništa drugo se ne mijenja. U npm/CLI instalaciji (bez Docker slike), ekvivalentni dio koji nedostaje je binarni pretraživač: pokrenite `npx playwright install chromium` na hostu.

#### Korištenje kanala prije objavljivanja

`next` kanal se ponovo gradi pri svakom guranju na trenutnu zadanu `release/v*` granu i objavljuje se i za AMD64 i ARM64. Starije grane održavanja ne mogu ga prepisati. Kanal pruža sliku koja se može povući za popravke koji su se spojili u granu aktivnog oslobađanja prije nego što se isječe sljedeća stabilna oznaka.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Za Docker Compose, nadjačajte oznaku slike koju koristi odabrani profil, a zatim povucite i ponovo kreirajte uslugu:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Sigurnost i povratak

`next` je plutajući kanal prije objavljivanja. Može se promijeniti na bilo kojem guranju na granu aktivnog izdanja i jest** nije podržano za proizvodnu upotrebu** . Zakačite sažetak slike dok procjenjujete određenu konstrukciju:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Prije testiranja, napravite sigurnosnu kopiju volumena podataka OmniRoute ili direktorija podataka montiranog na vezanje. Za povratak, vratite prethodno korištenu stabilnu verziju ili sažeti i ponovno kreirajte spremnik:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Izgradnja grane izdanja nikada ne može pomjeriti `latest`; samo prihvatljiva stabilna semantička verzija može promovirati stabilni pokazivač. `next` slike zadržavaju inspekciju slike oslobađanja i blokiraju kapiju KRITIČNE ranjivosti.

**`latest` nije valutna garancija za git.** Spojeni popravci na `main` ili na aktivnoj `release/v*` grani su** ne** u `:latest` dok se ne objavi stabilna SemVer slika i posao objavljivanja promovira `:latest` (isti sažetak kao i SemVer). Ako `latest` izgleda zamrznuto dok GitHub već pokazuje popravak, povucite `:next` da testirate granu oslobađanja ili pričekajte SemVer oznaku.

| Ti želiš                                                                  | Koristi                               |
| ------------------------------------------------------------------------- | ------------------------------------- |
| GitOps /proizvodnja koja ne smije driftati                                | Zakačite `:X.Y.Z` (ili sažetak slike) |
| Pratite objavljene štale i prihvatite ponovno kreiranje na svakom izdanju | `:latest`                             |
| Testirajte neobjavljena `release/v*` urezivanja                           | `:next` (nije proizvodnja)            |
| Test `main`                                                               | `:main` (nije proizvodnja)            |

## Ažuriranja kontrolne ploče u Dockeru

Kontejner iz objavljene slike ne može zamijeniti sam sebe. Kada OmniRoute otkrije da se izvršava unutar
kontejnera (nema `.git` radne kopije i nije npm instalacija), baner za ažuriranje na početnoj kontrolnoj ploči prikazuje
naredbu koju treba pokrenuti na hostu umjesto npm/git uputa, zajedno s dugmetom za kopiranje:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Naziv servisa dolazi iz `AUTO_UPDATE_SERVICE` (zadano je `omniroute`, servis u
`docker-compose.selfhost.yml`). `pull` pomjera samo promjenjivu oznaku (`latest`, `next`); ako koristite fiksiranu
oznaku `:X.Y.Z`, prvo uredite oznaku.

### Ažuriranja jednim klikom pomoću datoteke okidača na hostu

Da bi opcija **Ažuriraj sada** nastavila raditi bez montiranja `/var/run/docker.sock` (što kontejneru daje
root pristup hostu — pogledajte upozorenje za profil `cli` iznad), postavite `DOCKER_UPDATE_TRIGGER_FILE` na
OmniRoute servisu i pokrenite nadzornik na hostu:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Putanja mora biti unutar `DATA_DIR` (relativne vrijednosti razrješavaju se u odnosu na njega); sve ostalo se
odbija. **Ažuriraj sada** zatim zapisuje `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` u tu
datoteku, odgovara statusom `202`, a kontrolna ploča periodično provjerava `/api/system/version` dok nova verzija ne postane aktivna
i zatim se ponovo učitava. OmniRoute u ovom režimu nikada ne pokreće shell ili Docker naredbu. Kao i kod svake radnje
ažuriranja, zahtjev se prihvata samo od loopback/LAN klijenata.

Direktorij podataka montiran pomoću bind mounta daje hostu stabilnu putanju za nadzor. Primjeri `systemd` jedinica
(prilagodite `/srv/omniroute` direktoriju koji sadrži vašu compose datoteku i `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Nadziranje zahtjeva za ažuriranje iz OmniRoute kontrolne ploče

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Preuzimanje i ponovno kreiranje OmniRoute kontejnera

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

Servis uklanja zahtjev prije preuzimanja kako se neuspjelo izvršavanje ne bi ponavljalo u petlji. Bez
`DOCKER_UPDATE_TRIGGER_FILE` kontrolna ploča zadržava postupak s ručnom naredbom.

## Dostupnost: default SQLite je jedna replika

Stock Docker / Kubernetes OmniRoute je** jedan čvor proces + jedan SQLite pisac** . Visoka dostupnost je** nije podržano** na toj topologiji.

| Ograničenje                         | Posljedica                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jedna replika                       | Uradi** ne** skalirajte raspoređivanje zaliha usmjeravajući replike na jednu SQLite datoteku. SQLite serijalizuje zapise, ali OmniRoute-ova lokalna ograničenja i keš memorije nisu koordinirani, a vraćanje baze podataka može ostaviti drugi proces upisivanje u staru datoteku. Na mrežnim volumenima kao što su NFS ili CIFS, datoteka i dalje može biti oštećena. |
| Ponovo kreirajte / ponovo pokrenite | **Puni prekid** SSE u letu, sesije nadzorne ploče i stanje u memoriji. Svaki povezani klijent pada. Novi zahtjevi tokom prozora prazne krajnje tačke dobijaju reverse-proxy**`502 Bad Gateway: Unknown error`** , a ne OmniRoute JSON — klijenti ne mogu razlikovati ovo od greške provajdera (#11015).                                                                |
| Ista petlja događaja kao `/healthz` | Zauzet katalog ili kvačica kompresije mogu odgoditi sonde. U Kubernetesu, kratko vrijeme trajanja može uzrokovati da kubelet ponovo pokrene** samo** replika.                                                                                                                                                                                                          |

**Matrica sonde** (vidi i [preporuke Kubernetes sonde](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sonda          | Target                                                   | Nemojte koristiti                                                 |
| -------------- | -------------------------------------------------------- | ----------------------------------------------------------------- |
| Živost         | TCP na `PORT` (zadano `20128`), ili meki HTTP `/healthz` | `/api/monitoring/health`                                          |
| Spremnost      | HTTP `GET /healthz`                                      | Kratki tajm-auti koji tretiraju zauzetu petlju događaja kao mrtvu |
| Duboko / ljudi | `/api/monitoring/health`                                 | Automatizovana živost kubeleta                                    |

**Nadogradnje:** očekujte pad svake sesije. Ispraznite klijente ako možete; nema tekućeg ažuriranja za default SQLite. Docker politike ponovnog pokretanja ponovo pokreću kontejner koji izlazi. `HEALTHCHECK` izvješćivanje `unhealthy` ne ponovno pokreće pokrenuti kontejner.

Gotovi manifesti i Helm grafikon uživo u `deploy/kubernetes/` i `deploy/helm/omniroute/` — pogledajte [vodič za implementaciju Kubernetesa](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetes isječak za a** pojedinačna replika** (Ponovno kreiranje je potrebno; nemojte podizati `replicas` na jednu SQLite datoteku):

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

`preStop` sleep omogućava kube-u da ispusti krajnje tačke usluge prije SIGTERM a** novo** saobraćaj prestaje da utiče na proces odumiranja. U toku leta `/v1/responses` SSE se iscrpljuje do `SHUTDOWN_TIMEOUT_MS` (podrazumevano 30s) putem zakupa teške kategorije (#11015). Novi zahtjevi koji još uvijek stignu do procesa dobivaju `503` + `Retry-After: 5`. Ponovo kreirajte prazninu krajnje tačke dok zamjena ne bude spremna ostaje teški prekid — koji je SQLite topologija, a ne pogrešna konfiguracija sonde.

Vanjski Postgres / multi-pisač HA je** ne** dokumentovani put zaliha. Ako vam je potreban HA, zadržite jednu repliku ili pokrenite topologiju koju je projekat testirao i posebno dokumentovao. Postgres/MySQL posao živi u [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Dok se to ne isporuči, jedini podržani način množenja** veliki** `/v1/responses` kapacitet je N nezavisnih procesa (sljedeći odjeljak), a ne `replicas > 1` na jednom volumenu.

## Scale-out: N nezavisnih procesa

### vlasništvo rotacije Codex tokena

Kopije jednog Codex naloga ne smiju samostalno konzumirati njegov token za osvježavanje za jednokratnu upotrebu. Na instancama koje koriste samo sinkronizirane vjerodajnice, postavite `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Ostavite ga nepodešenim na vlasniku jedne rotacije. Svaki proces još uvijek treba svoj vlastiti `DATA_DIR`; ova opcija niti dijeli SQLite niti isporučuje sinhronizaciju tokena ili distribuirano zaključavanje.

Pasivna instanca ponovo čita vezu kada je potrebno osvježavanje i usvaja samo drugačiji, neistekli pristupni token. U suprotnom je osvježavanje onemogućeno bez isteka ili deaktiviranja veze ili računanja neuspjeha prekidača osvježavanja. Pravi kvarovi uzvodne autentifikacije i dalje koriste uobičajeno obračunavanje grešaka, eksponencijalno hlađenje i normalnu grešku klijenta; deaktivacija računa ostaje trajna. Sinhronizirajte vlasničke rotirane tokene prije isteka tokena pristupa (podrazumevano proaktivno osvježavanje je pet minuta) ili ponovo uvezite Codex auth datoteku. Pasivni uvozi pohranjuju isporučene tokene bez njihove validacije na krajnjoj točki tokena. Ručno dashboard/API osvježavanje vraća `409 refresh_disabled`; nove OAuth prijave su nepromijenjene. Vidi [referencu okoline](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Proces One Node je** jedna V8 hrpa** . Dva preklapajuća ~ 3 MiB / ~ 750k-token kodirajući agent `POST /v1/responses` (RTK + Caveman) prekidaju tu hrpu na ~ 12 Gi (`FATAL ERROR: Reached heap limit`) i mogu OOM cgrupu od 16 Gi. Vidi [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). To mjerenje je a** memorijski budžet** upozorenje, nije proizvod hard-max od dva istodobna duga `/v1/responses`. Prijem teškog ćaskanja je ograničen automatski izvedenim budžetom bajtova za unos (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) veličine istog V8/cgroup plafona — koji ga nadjačava (ili postavlja naslijeđeno `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` ograničenje broja zahtjeva) u procesu već veličine ponovo uvodi prekid. Mali razgovori, `/healthz`, `/v1/models` i MCP su** ne** u toj kapi.

### Jedan proces: više od dva duga `/v1/responses`

A** zdravo** proces (gomila ispod `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, default `0.75`)** svibanj** pokrenite više od dva istovremena duga `POST /v1/responses` kada budžet inflight bajtova za cijeli proces (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) još uvijek ima mjesta. Tijela na ili iznad `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (podrazumevano 256 KiB) uzimaju isti zakup teške kategorije kao i zahtjevi sa teškim strukturom i koriste isti [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` izlaz (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Desetine istovremenih dugih SSE klijenata (operatorima je često potrebno 40-50) je a** memorijski budžet** pitanje — veličina hrpe + primary/headroom slotova + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — nije tvrdo ograničenje proizvoda od “max 2”. Pritisnuta hrpa se i dalje odbacuje sa `503` koji se može ponoviti tako da se #7849 ne vraća.

To** umnožiti hrpe** (nezavisni V8 stari prostori)** danas** :

| Uradi                                                                                                                                                   | Nemoj                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Trči** N containers/pods** , svaki sa svojim** vlastiti** `DATA_DIR` / volumen                                                                          | Postavite `replicas > 1` na jednu SQLite datoteku                                  |
| Veličina teška u letu + Health-Headroom iz gomile / inflight-byte budžeta; 1–2 je konzervativna zadana vrijednost #7849, a ne maksimalni tvrdi proizvod | Dajte jednom procesu 8 × RAM i neograničeno ograničenje brojanja                   |
| Opciono: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` for** dijeljeni brojači kvota**                                                           | Tretirajte Redis kao zajednički SQLite — to nije                                   |
| Duplicirajte tajne dobavljača u svaku instancu (ili prihvatite particionirane nadzorne ploče)                                                           | Očekujte jednu kontrolnu tablu / jednu evidenciju poziva na svim instancama        |
| Prednji sa bilo kojim balansom opterećenja; sticky by API key ili session je dovoljan                                                                   | Zahtijevate međuverski program koji je svjestan veličine specifičnog za dobavljača |

Afinitet sesije prema računu također se može dijeliti putem Redis: postavite `OMNIROUTE_SESSION_AFFINITY_STORE=redis` i `REDIS_URL` na svaki proces, s istim `REDIS_KEY_PREFIX` i pozitivnim `sessionAffinityTtlMs` postavkom. Pinovi razrješuju heširane identitete računa za korištenje na odgovarajuću lokalnu vezu svakog procesa, tako da OAuth nalozi s odgovarajućim metapodacima identiteta ne moraju imati odgovarajuću vezu IDs. Poznati identiteti naloga imaju prednost u odnosu na kontradiktorne lokalne IDs u rezoluciji pinova i zaštićenom izbacivanju; zapisi bez identiteta (ili pozivaoci za deložaciju bez identiteta) zadržavaju naslijeđeni ID guard. Nalozi bez stabilnog identiteta upotrebe i dalje zahtijevaju podudaranje IDs. Redis greške ili pozivi koji prelaze 100 ms vraćaju se na lokalni SQLite. Svaka Redis prodavnica afiniteta ograničava neizvršene operacije na 8, zaobilazi Redis odmah kada je puna i otpušta slotove samo kada se osnovni posao poravna, a ne u krajnjem roku pozivaoca. Tokom Redis nestanka nema zajedničke istine: svaka instanca se vraća na svoj lokalni afinitet, sesije se mogu ponovo zakačiti jednom po instanci, a instance se mogu razlikovati. Ljepljivost ponovo konvergira kroz Redis kada se oporavi. Vremensko ograničenje ograničava čekanje, a ne poslani EVAL, koji može sletjeti nakon zamjene. Upisi o usmjeravanju uspoređuju tačnu vrijednost uočenu odlukom o usmjeravanju, a ne čitanje svježeg vremena mutacije; uočeni promašaj ili SQLite rezervno posmatranje se upoređuje kao odsutan Redis ključ. Zastarjeli pinovi se zamjenjuju u jednom CAS, tako da kasna komanda ne može zamijeniti ili izbrisati noviji, drugačiji pin. Redis čita atomski vraća vrijednost i preostali server TTL; pozitivan PTTL (ili bez isteka) određuje životnost, a ne JSON vremenska oznaka pisca ili sat čitaoca. Lokalni snimci mapiraju preostali TTL u lokalni rok; postojeći JSON ključevi ostaju čitljivi i njihovi neobrađeni bajtovi se zadržavaju za CAS. Redis je jedini izvor istine dok odgovara. Potvrđeni zajednički dodaci, dodiri i brisanja uklanjaju lokalni unos, nikada ga ne instalirajte ili osvježite. SQLite na Redis stazi sadrži samo rezervne odluke ove instance od Redis grešaka, vremenskih ograničenja ili zasićenja prijema, TTL-ograničeno kao i prije. Lokalni pin koji nedostaje u kasnijem prekidu košta jedan novi odabir (jedan promašaj prompt-cache), a ne pogrešan ili izbačen račun. Odbijeni upserti vraćaju zajedničkog pobjednika i njegov preostali TTL atomski: obična selekcija ponovo provjerava mapirani lokalni rok i koristi još živog kvalifikovanog pobjednika, dodirujući korištenje i prijavljivanje za taj račun bez drugog zajedničkog pisanja. Ako je nedostupan, odabir zadržava lokalnog kandidata, ostavlja zajednički pin nepromijenjen i emituje jednu poruku za otklanjanje grešaka. Odbijen CAS ne piše SQLite; Redis greške, vremenska ograničenja ili zasićenje prijema umjesto toga primjenjuju postojeću lokalnu operaciju. Ako odgovor poslane mutacije stigne nakon isteka (prihvaćeno, odbijeno ili greška), sinhrono tačno poređenje i brisanje serijskih vrijednosti uklanja samo rezervni red isteka identičnog bajta. Između tog poređenja i brisanja nema čekanja; novije upisivanje prekida je sačuvano. Zaštićeno izbacivanje uklanja vlastiti lokalni pin neuspjelog naloga čak i kada je Redis isključen, i ponovo ga čisti nakon potvrđenog zajedničkog izbacivanja. Raniji zajednički odgovori na čekanju ne mogu vratiti izbačeni lokalni pin jer zajednički uspjesi nikada ne pišu SQLite. Kasniji rezervni ispad može ponovo otvoriti račun; kasnije prihvaćeno zajedničko upisivanje postoji samo u Redis. Redis promašaji ne konsultuju lokalno rezervno stanje. Sa isključenim drajverom, novoizabrani pinovi zadržavaju naslijeđeni oblik SQLite JSON sa četiri polja; samo Redis rutiranje dodaje heširani identitet naloga. Unaprijed dohvaćeni pinovi se ponovo provjeravaju na granici isteka. Redis izbor bez zakupa ponovo čita radnju, ali sinhrono planiranje zakupa i dalje može koristiti pin koji je izbačen između prethodnog preuzimanja i planiranja (prihvaćeni prozor najboljeg truda). Obaveza zakupa ne može zamijeniti račune nakon trajnog potraživanja: na odbijenom upsert zadržava traženog kandidata samo za taj zahtjev i ostavlja zajedničkog pobjednika netaknutim, tako da je sporazum među instancama ograničen na tom putu. Ostatak tabele još uvijek vrijedi: ovo ne dijeli ljepljivost kombinirane sesije, izvorne Codex okretne pinove, semafore računa, blokade, ograničenja potrošnje, konfiguraciju ili evidenciju poziva.

Hardver: po instanci istovremeni dugi `/v1/responses` je a** memorijski budžet** pitanje (gomila + inflight-byte / #10110). `N` nezavisni `DATA_DIR` i dalje množe hrpe: host RAM mora pokriti `N × cgroup`, a ne "jedan 16 Gi pod sa N = 8." Nikada nemojte `replicas > 1` na jednoj SQLite datoteci.

Sastavite skicu (dve hrpe, dva toma — ne `deploy.replicas: 2`):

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

Gustoća u procesu (kompresija sa HTTP izolata) je [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Jedan logički klaster na zajedničkom trajnom stanju je [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini regionalne greške unutar Docker

Google AI Studio / Gemini API može vratiti HTTP 400 sa FAILED_PRECONDITION i `User location is not supported for the API use.` Uspješan zahtjev na hostu ne dokazuje da kontejner koristi istu izlaznu rutu. DNS poredak, IPv4/IPv6 povezanost, VPN rutiranje i konfigurirani proksiji mogu se razlikovati. Provjerite [Google podržane regije](https://ai.google.dev/gemini-api/docs/available-regions) kao i stvarnu rutu veze; sama ova greška ne identifikuje loš API ključ.

### Preferirajte proxy specifičan za vezu

Koristite OmniRoute-ovu [proxy konfiguraciju po konekciji](../ops/PROXY_GUIDE.md#4-level-proxy-system) za zahvaćenu Gemini, a zatim ponovite** Test Connection** i mali zahtjev sa istim modelom. Ovo zadržava promjenu usmjeravanja u opsegu do te veze. Provjerite je li proxy dostupan iz kontejnera i da li ga veza zaista odabire. Promjena rute ne garantuje uzvodno regionalnu podobnost.

### Uporedite host i kontejnersko umrežavanje

Neka ključ, model i zahtjev budu identični kada upoređujete potvrđene rezultate; nikada ne lijepite vjerodajnice, proxy lozinke ili kompletna zaglavlja autorizacije u problem. Prvo provjerite koje porodice adresa nudi OS resolver, koristeći istu komandu na hostu i unutar kontejnera:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Zamijenite `omniroute` uslugom koju pokrećete (na primjer, `omniroute-web`). Ove komande štampaju porodice adresa bez akreditiva ili IP adresa. Vraćeni `6` pokazuje samo IPv6 DNS rezultat: ima** ne** dokazati korisnu IPv6 rutu ili API pristup. Gdje je instaliran `curl`, uporedite `curl -4 -I https://generativelanguage.googleapis.com` sa `curl -6 -I https://generativelanguage.googleapis.com` u oba okruženja. HTTP odgovor dokazuje povezanost za tu sondu, čak i ako se radi o grešci bez autentifikacije; samo provjereni zahtjev za modelom testira Gemini podobnost.

### Alternativa na nivou hosta: radna politika IPv6 i rezolvera

Izvještač [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) je obnovio pristup svom okruženju tako što je omogućio kontejner IPv6 i promijenio odabir glibc adrese. Tretirajte ovo kao alternativu specifičnu za okruženje. Potvrdite radni host IPv6, kontejner egress/routing i pravila zaštitnog zida prije podešavanja preferencija rezolvera. Privatna ULA adresa sama po sebi ne uspostavlja javnu IPv6 konekciju.

Za usluge koje su već priključene na zadanu mrežu Compose, ovaj fragment omogućava IPv6 na toj mreži; zadržati ostatak svoje usluge, portove, volumene i konfiguraciju:

```yaml
networks:
  default:
    enable_ipv6: true
```

Za imenovanu mrežu, omogućite je na mreži kojoj se usluga zapravo pridružuje. Docker može dodijeliti ULA podmrežu; odaberite eksplicitnu podmrežu koja se ne preklapa samo kada to vaša mreža zahtijeva. Pogledajte [opcije](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) [Docker IPv6 umrežavanje](https://docs.docker.com/engine/daemon/ipv6/) i Sastavljanje mreže.

Na a** slika zasnovana na glibc-u** , `/etc/gai.conf` može promijeniti odabir adrese. Dockerfile trenutnog spremišta koristi Debian; prilagođene slike zasnovane na musl-u ne dijele ovaj mehanizam. Prijavljeno podešavanje mijenja ULA oznaku iz `label fc00::/7 6` u `label fc00::/7 1`. Počnite od kompletne tabele smernica slike i sačuvajte njene ostale unose: dodavanje `label` ili `precedence` unosa zamenjuje tu podrazumevanu tabelu, tako da datoteka koja sadrži samo promenjenu liniju nije dovoljna. [Referenca za konfiguraciju glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumentira tu semantiku. Povežite pregledanu datoteku samo za čitanje na `/etc/gai.conf` i ponovo kreirajte uslugu da biste je primijenili.

Ovo mijenja odabir OS adrese za** sav odlazni promet u tom kontejneru** . Ne prisiljava svaku aplikaciju da odabere IPv6: DNS redoslijed čvora i odabir veze su također važni. Konkretno, `--dns-result-order=ipv4first` preferira IPv4 i nije lijek za IPv4-only neuspjeh. Pogledajte [Redoslijed čvorova DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Ponovo testirajte Gemini i vaše druge provajdere nakon bilo kakve promjene na nivou hosta. Za povratak, uklonite prilagođeni `gai.conf` nosač, vratite prethodnu mrežnu konfiguraciju i ponovo kreirajte pogođeni service/network tokom perioda održavanja. Ponovno kreiranje mreže može prekinuti druge kontejnere koji su joj povezani; nemojte brisati trajni volumen podataka.

## Važne napomene

- **SQLite WAL način rada:** Treba omogućiti da se `docker stop` završi kako bi OmniRoute mogao zapisati najnovije promjene nazad u `storage.sqlite` putem kontrolne tačke. Priložene Compose datoteke već postavljaju period odgode zaustavljanja na 40 s. Ako direktno pokrećete sliku, zadržite `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Postavite na `true` ako se rutinskim sigurnosnim kopijama/sigurnosnim kopijama prije zapisivanja upravlja eksterno. Migracije postojeće baze podataka i dalje zahtijevaju vlastiti trajni sigurnosni snimak i zaštitu od masovne migracije.
- **Trajnost podataka:** Uvijek montirajte volumen na `/app/data` kako biste sačuvali bazu podataka, ključeve i konfiguracije između ponovnih pokretanja kontejnera.
- **Konfiguracija porta:** Nadjačajte varijablu okruženja `PORT` kako biste promijenili zadani port `20128`.

## Pogledajte također

- [Vodič za implementaciju na VM-u](../ops/VM_DEPLOYMENT_GUIDE.md) — Postavljanje VM-a, nginx-a i Cloudflarea
- [Vodič za implementaciju na Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Implementacija na Fly.io
- [Konfiguracija okruženja](../reference/ENVIRONMENT.md) — Potpuna referenca za `.env`
