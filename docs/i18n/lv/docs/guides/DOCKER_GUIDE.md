# 🐳 Docker Guide — OmniRoute (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Pilnīga Docker izvietošanas uzziņa. Lai ātri sāktu darbu, skatiet [README Docker sadaļu](../README.md#-docker).

## Satura rādītājs

- [Ātrais skrējiens](#quick-run)
- [Ar vides failu](#with-environment-file)
- [Docker Rakstīt](#docker-compose)
- [Pieejamie profili](#available-profiles)
- [Konteinera sacietēšana](#container-hardening)
- [Resursdatora CLI rīku konfigurēšana, kad OmniRoute darbojas Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis blakusvāģis](#redis-sidecar)
- [Qdrant blakusvāģis](#qdrant-sidecar)
- [Ražošana Sastādīt](#production-compose)
- [Dockerfile posmi](#dockerfile-stages)
- [Kritiskie vides mainīgie](#critical-environment-variables)
- [Docker komponēt ar Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Ātrais tunelis](#cloudflare-quick-tunnel)
- [Attēlu atzīmes](#image-tags)
- [Informācijas paneļa atjauninājumi Docker](#dashboard-updates-in-docker)
- [Pieejamība: noklusējuma SQLite ir viena kopija](#availability-default-sqlite-is-single-replica)
- [Gemini reģionālās kļūdas Docker iekšienē](#gemini-regional-errors-inside-docker)
- [Svarīgas piezīmes](#important-notes)

---

## Ātrais skrējiens

> **Pašapkalpošanās vienā komandā?** Skatiet [Self-Host Guide](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (publicēts attēls + Redis, tikai cilpa, nav profila izvēles). Tālāk sniegtā Quick Run ir viena konteinera ceļš lietotājiem, kuri jau izmanto Redis citur.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Ar vides failu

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
# Pamata profils (bez CLI rīkiem)
docker compose --profile base up -d

# CLI profils (iebūvēti Claude Code, Codex un OpenClaw)
docker compose --profile cli up -d

# Resursdatora profils (galvenokārt Linux videi; montē resursdatora CLI bināros failus tikai lasīšanas režīmā)
docker compose --profile host up -d

# Tīmekļa profils (Chromium/Playwright tīmekļa sesiju nodrošinātājiem)
docker compose --profile web up -d

# Apvienojiet CLI un CLIProxyAPI blakuskonteineru
docker compose --profile cli --profile cliproxyapi up -d
```

## Pieejamie profili

OmniRoute ietver Compose profilus galvenajiem izvietošanas variantiem. Izvēlieties savai videi atbilstošo.

| Profils              | Pakalpojums      | Kad izmantot                                                                                                                                                   | Komanda                                      |
| -------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (noklusējuma) | `omniroute-base` | Bezgalvas serveris / minimāla izpildvide bez komplektācijā iekļautiem nodrošinātāju CLI                                                                        | `docker compose --profile base up -d`        |
| `cli`                | `omniroute-cli`  | Aģentu darbplūsmas, kas izsauc `omniroute providers/setup/doctor`, un komplektācijā iekļautie CLI (Codex, Claude Code, Droid, OpenClaw)                        | `docker compose --profile cli up -d`         |
| `host`               | `omniroute-host` | Linux resursdatori, kuri vēlas `network_mode` līdzīgu piekļuvi resursdatora CLI, montējot `~/.local/bin`, `~/.codex`, `~/.claude` u.c. tikai lasīšanas režīmā  | `docker compose --profile host up -d`        |
| `cliproxyapi`        | `cliproxyapi`    | Palaidiet [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) blakuskonteineru portā `8317` augšupstraumes CLI starpniekservera nodrošināšanai         | `docker compose --profile cliproxyapi up -d` |
| `web`                | `omniroute-web`  | Tīmekļa sesiju nodrošinātāji, kuriem nepieciešama pārlūkprogramma: `gemini-web`, `claude-web`, `claude-turnstile` (izveido `runner-web`; Chromium ir iekļauts) | `docker compose --profile web up -d`         |

> Var apvienot vairākus profilus: `docker compose --profile cli --profile cliproxyapi up -d`.

## Konteinera sacietēšana

`base`, `web`, `cli` un `host` lietotņu pakalpojumi pakalpojumā `docker-compose.yml` izmanto `cap_drop: [ALL]` un `no-new-privileges:true` drošības opciju. Attēls darbojas kā lietotājs, kas nav saknes lietotājs `node`, un klausās augstos portos, tāpēc tam nav nepieciešamas Linux iespējas. Drošības opcija neļauj procesiem iegūt privilēģijas, izmantojot setuid bināros failus.

Tikai `cli` profils montē Docker ligzdu automātiskajam atjauninātājam. Skatiet [sadaļu Escape Hatch: konfigurējiet paša konteinera CLIs,](#escape-hatch-configure-the-containers-own-clis-use-sparingly) lai uzzinātu par drošības aspektiem.

Saknes failu sistēma pēc noklusējuma paliek rakstāma. `cli` profils ieraksta CLI konfigurāciju un kešatmiņas konteinera sākuma direktorijā, `web` profils saglabā Chromium sesijas stāvokli, un Next.js izpildlaiks var ierakstīt kešatmiņas ārpus `/app/data`.

Lai izmēģinātu tikai lasāmu saknes failu sistēmu ar `base` profilu, saglabājiet to kā `docker-compose.override.yml` blakus `docker-compose.yml`. Compose nolasa ignorēšanu automātiski.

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

Esošais `/app/data` stiprinājums paliek rakstāms. Pirms šīs ignorēšanas izmantošanas ražošanā pārbaudiet savu darba slodzi, jo tai var būt nepieciešams rakstīt uz citiem ceļiem.

## Resursdatora CLI rīku konfigurēšana, kad OmniRoute darbojas Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` un informācijas panelis** Saglabāt konfigurāciju** poga visi rakstiet failus, piemēram `~/.codex/*.config.toml`. Šie ceļi nozīmē tikai kaut ko uz mašīnas, kur CLI faktiski darbojas. Palaidiet tos konteinerā, un ieraksts nonāk konteinera mājā (`/home/node` — attēls tiek palaists `USER node`), kur neviens saimniekdators CLI to nekad nelasīs un kur tas tiek izmests konteinera atjaunošanas brīdī.

OmniRoute to nosaka un atsakās no rakstīšanas ar instrukcijām, tā vietā, lai ziņotu par panākumiem, ko nevarat izmantot: CLI iziet no `2`, un API atbild `422` ar `containerEphemeralTarget: true`.

### Ieteicams: palaidiet CLI resursdatorā, OmniRoute Docker

Konteiners kalpo API; CLI konfigurē jūsu resursdatora rīkus.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Šī ir pareizā izvēle, ja Codex, Claude Code, Cursor vai līdzīgi darbojas jūsu klēpjdatorā — kas ir parasta iestatīšana.

### Alternatīva: savienojiet un pievienojiet saimniekdatora konfigurācijas direktorijus (`host` profils)

Ja vēlaties, lai konteiners pats rakstītu jūsu resursdatora konfigurāciju, pievienojiet direktorijus un norādiet `CLI_CONFIG_HOME` pie montāžas saknes. `host` profils jau dara to:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Saistīšanas stiprinājums ir tas, kas padara ceļu uzticamu: OmniRoute nolasa `/proc/self/mountinfo` un ļauj rakstīt uz pievienotajiem ceļiem (un direktorijiem, kuru atvases ir stiprinājumi, kas ir tieši `/host-home` forma iepriekš), vienlaikus atsakoties no nemontētiem ceļiem.

### Escape lūka: konfigurējiet paša konteinera CLIs (izmantojiet taupīgi)

Ja CLIs patiešām atrodas konteinerā ( `cli` profilā), rakstīšana ir tīša. Nododiet `--allow-container-write` jebkurai `setup-*` komandai vai iestatiet serverim `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true`. Rakstīšana turpinās ar brīdinājumu, ka tas neizdzīvos konteinerā.

> **Drošības brīdinājums — `cli` profils + `docker.sock` stiprinājums.** `cli` profils piesaista `/var/run/docker.sock`, lai konteinerā iebūvētais automātiskais atjauninātājs varētu atkārtoti izveidot steku no saimniekdēmona (`src/lib/system/autoUpdate.ts` meklē šo ligzdu un izlaiž Docker ceļu, ja tā nav). Tā ligzda ir** saimniekdatora saknes uzticības robeža** : viss, kas to var sasniegt, vada resursdatora Docker dēmonu kā root — tas var izveidot, pārbaudīt, apturēt un noņemt jebkuru resursdatora konteineru. Sekas:
>
> 1. **Nekad nepakļaujiet `cli` profila portu tīklam.** Publicējiet to vietnē `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — LAN sasniedzams `cli` profils pārvērš jebkuru informācijas paneļa līmeņa RCE par pilnu resursdatora kompromisu. 2.** Neiesaistiet `cli` profilā nekādus papildu resursdatora direktorijus.** Docker ligzda un jebkurš cits stiprinājums nodrošina konteinera pilnu read/write failu sistēmai un resursdatora konfigurācijai. Ja jums ir nepieciešams rīks, lai skatītu projektu, palaidiet to lokāli ar CLI bināro — nemontējiet to `cli` konteinerā.
>
> Ja jums nav nepieciešama automātiskā atjaunināšana konteinerā, atstājiet `cli` profilu izslēgtu (`COMPOSE_PROFILES=core,redis` vai īsāku). Pārējie profili nemontē Docker ligzdu.
>
> Skatiet `docs/security/MITM-TPROXY-DECRYPT.md` (git; nav apkopots `/docs`), lai uzzinātu par saistīto draudu modeli ap MITM, un `docs/security/SUPPLY_CHAIN.md` par `codex`/`claude-code`/`droid`/`openclaw` bināro izcelsmes ķēdi.

## Redis blakusprocesa konteiners

OmniRoute izmanto Redis kā izkliedētā pieprasījumu biežuma ierobežotāja un koplietotās kešatmiņas pamatu. Pakalpojums `redis` ir **vienmēr definēts** failā `docker-compose.yml` (tam nav profila ierobežojuma), un tas tiek palaists kopā ar jebkuru citu profilu.

| Informācija                          | Vērtība                                         |
| ------------------------------------ | ----------------------------------------------- |
| Attēls                               | `redis:7-alpine`                                |
| Konteinera nosaukums                 | `omniroute-redis`                               |
| Iekšējais ports                      | `6379`                                          |
| Resursdatora ports (pārrakstāms)     | `REDIS_PORT` (pēc noklusējuma `6379`)           |
| Resursdatora piesaiste (pārrakstāma) | `REDIS_BIND_HOST` (pēc noklusējuma `127.0.0.1`) |
| Sējums                               | `omniroute-redis-data` → `/data`                |
| Veselības pārbaude                   | `redis-cli ping` (10 s intervāls)               |

Saistītie vides mainīgie:

- `REDIS_URL` — lietotnē ievadītā savienojuma virkne (pēc noklusējuma `redis://redis:6379`).
- `REDIS_PORT` — Redis konteinera resursdatora puses porta kartējums.
- `REDIS_BIND_HOST` — resursdatora saskarne, kurā ports tiek publicēts. Pēc noklusējuma `127.0.0.1`.

> **Kāpēc pēc noklusējuma tiek izmantota atgriezeniskās cilpas saskarne:** blakusprocesa konteiners darbojas bez `requirepass`, un lietotnes
> konteineri tam piekļūst, izmantojot compose tīklu (`redis:6379`) — publicētais ports ir
> paredzēts tikai resursdatora puses rīkiem (`redis-cli`, lokālai `npm run dev` izpildei). Publicēšana
> adresē `0.0.0.0` padarītu Redis bez autentifikācijas pieejamu visiem jūsu LAN resursdatoriem. Ja iestatāt
> `REDIS_BIND_HOST=0.0.0.0`, pakalpojuma laukam `command:` pievienojiet arī `--requirepass`.

**Redis atspējošana** nav ieteicama (pieprasījumu biežuma ierobežotājs pāries uz mazāk efektīvu rezerves režīmu atmiņā). Ja tas tomēr nepieciešams, noņemiet vai aizkomentējiet pakalpojuma `redis:` bloku failā `docker-compose.yml` vai mērogojiet to līdz nullei:

```bash
docker compose up -d --scale redis=0
```

## Qdrant blakusvāģis

`memory` profils palaiž Qdrant kā izvēles vektoru krātuvi. Skatiet [Atmiņas sistēma](../frameworks/MEMORY.md), lai uzzinātu, kad to izmantot.

Jaunai instalācijai nav jāveic papildu darbība: `docker compose --profile memory up -d` izveido tukšu sējumu.

### Esoša Qdrant apjoma jaunināšana

Qdrant neatbalsta mazāko versiju izlaišanu vienā mezglā: katrs starts migrē krātuvi no iepriekšējās mazās versijas. Pašreizējā attēla palaišana vecākā sējumā var beigties, startējot ar `Failed to read segment state`. Pirms jaunā rakstīšanas faila palaišanas pārejiet uz `omniroute-qdrant-data` sējumu, izmantojot katras minoritātes jaunāko ielāpu.

1. Apturiet blakusvāģi un saglabājiet sējuma kopiju pašreizējā direktorijā:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Sāciet katru versiju vienu reizi, secībā. Cilpa apstājas pie pirmās versijas, kas nesākas vai nav gatava:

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

3. Iedarbiniet blakusvāģi vēlreiz: `docker compose --profile memory up -d`.

Izlaidiet versijas, kurās jūsu sējums jau ir palaists. OmniRoute v3.8.55 un agrāk piegādātas Qdrant v1.12.4 un v3.8.56 piegādātas v1.17.1; cilpa sākas ar v1.17.1, jo tiek atvērta v1.12.4 rakstītā krātuve.

Ja darbība neizdodas, pirms mēģināt vēlreiz, izņemiet `qdrant-upgrade` konteineru un atjaunojiet `qdrant-storage.tgz` sējumā. Pa to laiku OmniRoute turpina darboties: izguve atgriežas vietējā veikalā, kad Qdrant nav sasniedzams.

## Ražošana Sastādīt

Izolētam ražošanas momentuzņēmumam, kas darbojas kopā ar izstrādātāju, izmantojiet `docker-compose.prod.yml`.

| Detaļas                               | Vērtība                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------ |
| Fails                                 | `docker-compose.prod.yml`                                                            |
| Noklusējuma informācijas paneļa ports | `PROD_DASHBOARD_PORT=20130` (kartēts ar iekšējo `${DASHBOARD_PORT:-20128}`)          |
| Noklusējuma API ports                 | `PROD_API_PORT=20131`                                                                |
| Attēls                                | `omniroute:prod` (būvēts no `runner-cli` mērķa)                                      |
| Redis konteiners                      | `omniroute-redis-prod` (`redis:8.8.6`, īpašs `redis-prod-data` apjoms)               |
| Datu apjoms                           | `omniroute-prod-data` (nosaukts, pastāvēja pārbūvēšanas laikā)                       |
| Veselības pārbaudes                   | `node healthcheck.mjs` + `redis-cli ping`, ar `depends_on` ierobežotu Redis veselību |

Kā lietot:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Prod steks darbojas paralēli izstrādātāja sastādīšanai (dažādi konteineru nosaukumi, porti un apjomi), lai jūs varētu turpināt iterāciju lokāli, kamēr ražošana turpinās.

## Dockerfile posmi

Repozitorijs nosūta daudzpakāpju Dockerfile (`Dockerfile`). Ir pakļauti četri posmi; izvēlieties savam lietošanas gadījumam pareizo `target`.

| Skatuves      | Pamata attēls         | Mērķis                                                                                                                                                                                                                                                                                                                 |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Instalē deps (`npm ci --legacy-peer-deps`) un palaiž `npm run build` (Turbopack pēc noklusējuma — skatiet tālāk sadaļu Būvlaika resursi)                                                                                                                                                                               |
| `runner-base` | `node:26-trixie-slim` | Ražošanas laiks ar Next.js atsevišķu izvadi.** Neviens pakalpojumu sniedzējs CLIs nav komplektēts.**                                                                                                                                                                                                                   |
| `runner-cli`  | `runner-base`         | Pievieno `git`, `docker.io`, `docker-compose` un globālo CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Izvēlieties šo aģentu darbplūsmām.**                                                                                                                                               |
| `runner-web`  | `runner-base`         | Pievieno Playwright + Chromium pārlūkprogrammu (`--with-deps`) tīmekļa sesiju nodrošinātājiem: `gemini-web`, `claude-web`, `claude-turnstile`.** Izvēlieties šo, kad izmantojat šos pakalpojumu sniedzējus** — vienkāršais attēls pēc pieprasījuma neizdodas bez tā (skatiet `-web` piezīmi sadaļā Izlaišanas kanāli). |

Manuāli izveidojiet konkrētu mērķi:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Rūdīts (DHI) variants

`Dockerfile.hardened` ir izvēles attēls tikai starpniekservera izvietošanai. Tā kopē OmniRoute lietojumprogrammu no `runner-base` attēla īssavilkuma piespraustos Docker rūdītajos attēlos (DHI) mezgla izpildlaikā un darbojas kā UID/GID `1000:1000`. Variantam vēl nav publicēta atzīme. Izveidojiet to lokāli pēc pieteikšanās `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Izpildlaiks tiek piegādāts bez čaulas, npm, libsecret vai komplektētā nodrošinātāja CLIs. Funkcijas, kas palaiž šos CLIs, instalē iegultos pakalpojumus, izmantojot npm, nolasa Linux atslēgu ķēdi, izmantojot libsecret, vai izpilda komandas, izmantojot `sh` nav pieejamas. Pārbūvējiet un atkārtoti izvietojiet no saimniekdatora, lai atjauninātu attēlu. Informācijas panelis nevar to atjaunināt vietā. Attēlā tiek izlaists `check-permissions.sh`, tāpēc tas nebrīdina par neierakstāmu datu apjomu un neveic izpildlaika bāzes ceļa izmaiņas.

### Veidošanas laika resursi

Trīs būves args kontrolē `builder` skatuves izmaksas. Tie ir tikai izveides laikā, — `OMNIROUTE_MEMORY_MB` (zemāk) ir atsevišķa izpildlaika poga.

| Veidot arg                  | Noklusējums | Efekts                                                                                |
| --------------------------- | ----------- | ------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`         | `0` veido ar tīmekļa pakotni: mazāka maksimālā atmiņa, lēnāka. `1` izvēlas Turbopack. |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`      | V8 kaudzes griesti (`--max-old-space-size`) radītajam `next build`.                   |
| `OMNIROUTE_BUILD_WORKERS`   | `2`         | Baro `CIRCLE_NODE_TOTAL`; Tālāk tiek iegūts `workers = N - 1` lapas datu apkopošanai. |

`OMNIROUTE_BUILD_WORKERS` ir tas, kurš jāaudzina par lielu celtnieku, un tas, kuram ir aizdomas, kad ierobežota konstrukcija nomirst** pēc** `✓ Compiled successfully`. Katrs lapas datu darbinieks ir savs process, tāpat arī pats vecākais `next build` ; dzīvā VPS reprodukcija (izdevums #7518) mērīja katra procesa maksimumu RSS pie ~ 4,5 GB neatkarīgi no `NODE_OPTIONS` kaudzes karoga (Turbopack apkopo native/Rust atmiņā ārpus V8 kaudzes). Noklusējuma `2` (→ 1 darbinieks, kopā 2 procesi) izmērs ir paredzēts 16 GB /4 vCPU GitHub mitinātajiem skrējējiem, ko izmanto publicēšanas konveijers. Pie `8` (→ 7 darbinieki) šim skrējējam pietrūka atmiņas, un buildkit neizdevās soli ar `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 darbinieki) joprojām neatbilst, kad katra procesa RSS tika mērīts tieši, nevis secināts. `tests/unit/docker-build-memory-budget.test.ts` veic aritmētiku pret izmērīto skaitli un neizdodas, ja kāda no pogām pārspēj skrējēju.

Turbopack apkopo dzimtajā Rust atmiņā, kas dzīvo** ārpusē** V8 kaudze, tāpēc `OMNIROUTE_BUILD_MEMORY_MB` to nesaista. Uz resursdatora ar atmiņas griestiem OOM slepkava pēc tam SIGKILLed bez kļūdas teksta. — tas vienkārši apstājas `Creating an optimized production build` vidū, kas drīzāk skan kā pakārts, nevis atmiņas trūkums. Tāpēc `Dockerfile` noklusējuma iestatījums ir tīmekļa pakotne (`OMNIROUTE_USE_TURBOPACK=0`), atšķirībā no `npm run dev` / `npm run build`, kur Turbopack ir noklusētais kods: tukšs `docker build .` bez build arg (ko palaiž Railway un citi viena klikšķa saimnieki) nedrīkst klusi nomirt veidotājā ar ierobežotu atmiņu. Publicētie attēli jau skaidri iziet `OMNIROUTE_USE_TURBOPACK=0` `docker-publish.yml`. Veidotājam ar lielu RAM izvēli izvēlieties Turbopack, lai ātrāk veidotu:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` ir iespējots, tāpēc `next build` vada vecāku** un** strādnieku process un katrs godina `OMNIROUTE_BUILD_MEMORY_MB` atsevišķi. Konteinera griestu izmērs ir aptuveni divas reizes lielāks par šo vērtību, nevis vienu reizi.

Mērīts uz šī koka (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler         | Konteineru griesti | Rezultāts                             |
| --------------- | ------------------ | ------------------------------------- |
| Turbopack       | 8 GiB / 16 GiB     | OOM-nogalināja abos, klusi            |
| tīmekļa pakotne | 8 GiB              | celt strādnieks SIGKILLed             |
| tīmekļa pakotne | 12 GiB             | izdevās, sasniedza maksimumu 11,1 GiB |

### Izpildlaika noklusējuma iestatījumi

`runner-base` eksportētie noklusējuma iestatījumi: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Atmiņas uzvedība Docker:

- Attēls nosaka `OMNIROUTE_MEMORY_MB=1024` un no tā iegūst `NODE_OPTIONS=--max-old-space-size=1024`.
- Faktisko servera procesu sāk atsevišķs palaidējs, kas nolasa `OMNIROUTE_MEMORY_MB` un pievieno `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Mezgls izmanto pēdējo atkārtoto `--max-old-space-size` vērtību, tāpēc `OMNIROUTE_MEMORY_MB` iestatīšana kontrolē efektīvo Docker kaudzes ierobežojumu.
- Tā kā attēls vienmēr to nosaka, paša palaišanas programmas RAM kalibrētais atkāpšanās punkts nekad netiek lietots zem Docker. Palieliniet to tieši darba slodzei (tabula zemāk). `2048` joprojām ir pārāk mazs kodēšanas aģentam `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Izpildlaika RAM kodēšanas aģentiem

1 GiB Docker noklusējuma vērtība ir dashboard/light-chat grīda, nevis ražošanas lielums. Garie `POST /v1/responses` korpusi (simtiem ziņojumu, desmitiem rīku) saspiešanas laikā saglabā vairākus atmiņā esošos grafikus. Divi pārklājoši ~ 3 MiB / ~ 750k marķiera pieprasījumi ir pārtraucuši V8** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`), kā arī trāpīja 16 GiB cgroup OOM. Skatiet [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Izmērs** cgroup `--memory` virs kaudzes** — vietējie buferi, SQLite un saspiešanas starpprodukti atrodas ārpus V8.

| Darba slodze                                 | `OMNIROUTE_MEMORY_MB`       | Konteiners/cgrupa       | Piezīmes                                                                                                |
| -------------------------------------------- | --------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------- |
| Informācijas panelis, viena viegla tērzēšana | `1024` (attēla noklusējums) | ≥2 GiB                  |                                                                                                         |
| Viens kodēšanas aģents (Claude/Codex/Grok)   | `8192`                      | ≥10 GiB                 | Tipisks vienas sesijas `/v1/responses`                                                                  |
| Divas vienlaikus garas `/v1/responses`       | `10240`–`12288`             | ≥12–16 GiB              | Izmērītais V8 pārtraukums pie ~ 12 GiB kaudzes                                                          |
| Trīs + vienlaicīgi garie konteksti           | nedariet vienu procesu      | serializēt / vairāk RAM | Noklusējuma smagsvara uzņemšana ir 1 lidojuma laikā; paaugstinot to bez RAM, atkal tiek ieviests aborts |

`omniroute serve` uz tukša metāla kalibrē ~ 35% no RAM (saspiests `[512, 4096]`), kad `OMNIROUTE_MEMORY_MB` ir** atiestatīts** . Docker vienmēr iestata `1024`, lai kalibrēšana nekad netiktu veikta oficiālajā attēlā.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kritiskie vides mainīgie

Papildus noklusējuma iestatījumiem, kas dokumentēti failā [ENVIRONMENT.md](../reference/ENVIRONMENT.md), darbībā ar Docker vissvarīgākie ir tālāk norādītie mainīgie:

| Mainīgais                     | Nolūks                                                                                                                                                                                                                                                                                                       | Noklusējums                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket tilta koplietojamais noslēpums. **Obligāts produkcijas vidē** — iestatiet to kā drošu nejaušu virkni.                                                                                                                                                                                              | nav iestatīts (jānorāda obligāti) |
| `REDIS_URL`                   | Savienojuma virkne ātruma ierobežotāja/kešatmiņas aizmugursistēmai                                                                                                                                                                                                                                           | `redis://redis:6379`              |
| `REDIS_PORT`                  | Resursdatora puses ports komplektā iekļautajam Redis konteineram                                                                                                                                                                                                                                             | `6379`                            |
| `REDIS_BIND_HOST`             | Resursdatora saskarne, kurā tiek publicēts komplektā iekļautais Redis ports (atgriezeniskās cilpas saskarne, ja vien nepievienojat AUTH)                                                                                                                                                                     | `127.0.0.1`                       |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Resursdatora ceļš, kas pašatjaunināšanas darbplūsmām profilā `cli` tiek montēts kā `/workspace/omniroute`                                                                                                                                                                                                    | `.` (pašreizējais direktorijs)    |
| `OMNIROUTE_MEMORY_MB`         | Node izpildlaika kaudzes ierobežojums Docker savrupajam serverim; pārraksta iepriekš norādīto attēla noklusējumu. Programmēšanas aģentiem: `8192`+ (skatiet [izpildlaika RAM](#runtime-ram-for-coding-agents)).                                                                                              | `1024`                            |
| `DASHBOARD_PORT` / `API_PORT` | Pārraksta informācijas paneļa (20128) un API (20129) eksponētos portus                                                                                                                                                                                                                                       | `20128` / `20129`                 |
| `APP_BIND_HOST`               | Resursdatora saskarne, kurā docker-compose publicē informācijas paneļa/API/tiešsaistes WS portus. Ar `REQUIRE_API_KEY=false` (noklusējums) `0.0.0.0` eksponē anonīmo `/v1` starpniekserveri LAN tīklā — paplašiniet piekļuvi tikai ar `REQUIRE_API_KEY=true` vai priekšā novietotu reverso starpniekserveri. | `127.0.0.1`                       |
| `CLIPROXY_BIND_HOST`          | Resursdatora saskarne, kurā docker-compose publicē `cliproxyapi` blakuskonteineru — tā datu sējumā tiek glabāti pakalpojumu sniedzēju akreditācijas dati.                                                                                                                                                    | `127.0.0.1`                       |
| `OMNIROUTE_PLUGINS_DIR`       | Direktorijs, kuru izpildlaika spraudņu skeneris nolasa un kurā instalē spraudņus. Iestatiet to, ja spraudņi ir montēti ar saistījuma montējumu: noklusējums seko `HOME`, kuru attēls var arī neeksportēt.                                                                                                    | `~/.omniroute/plugins`            |
| `OMNIROUTE_BASE_PATH`         | URL apakšceļš, ja lietotne ir publicēta aiz reversā starpniekservera (piemēram, `/omniroute`)                                                                                                                                                                                                                | _(tukšs = sakne)_                 |
| `NEXT_PUBLIC_BASE_URL`        | Publiskā pārlūkprogrammas izcelsme, ieskaitot apakšceļu (piemēram, `https://host/omniroute`)                                                                                                                                                                                                                 | nav iestatīts                     |
| `PROD_DASHBOARD_PORT`         | Resursdatora puses informācijas paneļa ports failam `docker-compose.prod.yml`                                                                                                                                                                                                                                | `20130`                           |
| `CLIPROXYAPI_PORT`            | Resursdatora puses ports `cliproxyapi` blakuskonteineram                                                                                                                                                                                                                                                     | `8317`                            |

## Reversais starpniekserveris apakšceļā (Traefik/nginx)

Next.js `basePath` ir apkopots atsevišķā komplektā. OmniRoute ieraksta izcepto vērtību sargdatnē lietotnes saknē (rakstīta `npm run build` laikā; lasa `scripts/docker/ensure-docker-base-path.mjs`) un salīdzina to ar `OMNIROUTE_BASE_PATH` kad konteiners sākas. Ja tie atšķiras un attēls ir izveidots domēna saknei, ievades punkts pārraksta savrupos manifestus, iegultos `basePath`/`assetPrefix` literāļus (nākamie 16 atveido SSR īpašumu URLs no `assetPrefix` tikai — ielāps atspoguļo apakšceļu tajā), iestrādāto `/_next/static` URLs, preferences, imports, renderered lapas) un klients `process.env` shim pirms `node dev/run-standalone.mjs` palaišanas.

### Rakstīt būvējumu (ieteicams)

Iestatiet abus mainīgos `.env` un pēc tam izveidojiet no jauna, lai attēls un izpildlaiks sakristu:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` pārsūta `OMNIROUTE_BASE_PATH` kā Docker build-arg un kā izpildlaika vides mainīgo.

### Iepriekš izveidots saknes attēla + izpildlaika apakšceļš

Publicētie `cheaperinference/omniroute:*` attēli ir izveidoti domēna saknei. Jūs joprojām varat iestatīt `OMNIROUTE_BASE_PATH` izpildlaikā; konteiners vienreiz ielāpi komplektu palaišanas laikā. Savienojiet to ar atbilstošu publisko izcelsmi:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Konfigurējiet apgriezto starpniekserveri, lai pārsūtītu** pilns** ārējais ceļš (nenoņemiet prefiksu). Traefik ir jānovirza `PathPrefix(`/omniroute `)` uz konteineru bez `StripPrefix`, lai Next.js saņemtu `/omniroute/...` un apkalpotu līdzekļus no `/omniroute/_next/...`.

Docker veselības pārbaude pārbauda vieglā `/healthz` dzīves cikla beigu punktu, kura prefikss ir aktīvs `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` paliek pieejams human/dashboard diagnostikai; lai novirzītu konteineru HEALTHCHECK atpakaļ uz to (piemēram, lai nodrošinātu dziļu veselības aizsardzību), iestatiet `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Šis ceļš ir a** dziļi** pārbaudiet (DB + monitoringa kopsavilkums) — piemērots Docker retajam `HEALTHCHECK`, ja atkal izvēlaties, bet** nē** par Kubernetes `livenessProbe` intervāliem.

Orķestratoriem (Kubernetes, Nomad u.c.):

| Zonde               | Dod priekšroku                                                          | Izvairieties                                                   |
| ------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------- |
| Dzīvīgums           | HTTP `GET /livez` vai TCP galvenajā portā (`PORT`, noklusējuma `20128`) | `/api/monitoring/health` kā dzīvīgums                          |
| Gatavība            | HTTP `GET /healthz`                                                     | Īsi noildzes, kas uzskata, ka notikumu cikls aizņemts kā miris |
| Dziļa / melnā kaste | `/api/monitoring/health`                                                | —                                                              |

`/healthz` ziņo par procesa dzīves ciklu (`ok` / `starting` / `stopping`). `/livez` ir process-alive tikai (200 vienmēr, kad apstrādātājs var palaist; tas negaida gatavību). Abi joprojām darbojas tajā pašā Node notikumu cilpā kā pieprasījumu apstrāde, tāpēc ar CPU saistīts katalogs vai saspiešanas darbs var aizkavēt tos — aizņemts ≠ dead. Ja HTTP zondes taimauts, dodiet priekšroku TCP dzīvīgumam. Pilnas zondes norādes: [uzraudzības rokasgrāmata — Kubernetes zondes ieteikumi](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute var droši eksponēt, izmantojot Caddy automātisko SSL nodrošināšanu. Pārliecinieties, vai jūsu domēna DNS A ieraksts norāda uz jūsu servera IP.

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

Caddy iestata standarta pārsūtīšanas galvenes augšpus konteineram. OmniRoute izmanto `NEXT_PUBLIC_BASE_URL` kā kanonisko publisko izcelsmi OAuth atzvanīšanai un ģenerētajām publiskajām saitēm; autentificēta informācijas paneļa rakstīšana izmanto vienas izcelsmes pieprasījumus, kā arī sesijas CSRF aizsardzību. Iespējojiet `OMNIROUTE_TRUST_PROXY` tikai uzlabotajām izvietošanām, kurās apzināti vēlaties, lai OmniRoute publisko izcelsmi iegūtu no uzticamām pārsūtītajām galvenēm, nevis precīzas konfigurācijas.

## Cloudflare Quick Tunnel

Docker izvietojumu informācijas paneļa atbalsts ietver ar vienu klikšķi aktivizējamu **Cloudflare Quick Tunnel** sadaļā `Dashboard → Endpoints`. Pirmās iespējošanas laikā `cloudflared` tiek lejupielādēts tikai tad, kad tas ir nepieciešams, tiek palaists pagaidu tunelis uz jūsu pašreizējo `/v1` galapunktu, un ģenerētais `https://*.trycloudflare.com/v1` URL tiek parādīts tieši zem jūsu parastā publiskā URL.

Galapunktu tuneļu paneļus (Cloudflare, Tailscale, ngrok) var parādīt vai paslēpt sadaļā `Settings → Appearance`, nemainot aktīvā tuneļa stāvokli.

### Piezīmes par tuneļiem

- Quick Tunnel URL ir pagaidu adreses un mainās pēc katras restartēšanas.
- Quick Tunnel netiek automātiski atjaunoti pēc OmniRoute vai konteinera restartēšanas. Kad nepieciešams, atkārtoti iespējojiet tos informācijas panelī.
- Pārvaldītā instalēšana pašlaik atbalsta Linux, macOS un Windows platformās `x64` / `arm64`.
- Pārvaldītie Quick Tunnel pēc noklusējuma izmanto HTTP/2 transportu, lai ierobežotās konteineru vidēs izvairītos no traucējošiem QUIC UDP bufera brīdinājumiem. Iestatiet `CLOUDFLARED_PROTOCOL=quic` vai `auto`, ja vēlaties izmantot citu transportu.
- Docker attēli ietver sistēmas CA saknes un nodod tās pārvaldītajam `cloudflared`, tādējādi novēršot TLS uzticamības kļūmes, kad tunelis tiek inicializēts konteinerā.
- Iestatiet `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`, ja vēlaties, lai OmniRoute izmantotu esošu bināro failu, nevis to lejupielādētu.

## Attēlu atzīmes

| Attēls                       | Tag      | Izmērs             | Apraksts                                                   |
| ---------------------------- | -------- | ------------------ | ---------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB saspiests | Augstākais** publicēts** stabils SemVer (nevis git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB saspiests | Piespraudiet šīs klases tagu GitOps                        |

Vieni un tie paši attēli tiek publicēti trīs krātuvēs ar vienādiem arhitektūras īssavilkumiem: `cheaperinference/omniroute` (Docker Hub, Cheaper Inference organizācija, sākot no 3.8.53), `ghcr.io/cheaper-inference/omniroute` un mantotajā `diegosouzapw/omniroute`, kas saglabā savu piesaistes vēsturi un joprojām saņem katru izlaidumu. Esošie `diegosouzapw/omniroute` izvietojumi tiek pastāvīgi atjaunināti; attēla nosaukuma maiņa nav obligāta. Tālāk norādītais `:next` / `:next-web` pirmsizlaides kanāls ir publicēts tikai `diegosouzapw/omniroute` un GHCR.

Vairāku platformu manifests: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker automātiski atlasa atbilstošo arhitektūru; nododiet `--platform linux/amd64`, ja nepieciešams piespiest AMD64 emulāciju ARM saimniekiem.

<a id="release-channels"></a>

### Izlaiduma kanāli

OmniRoute publicē atsevišķus Docker kanālus stabiliem laidieniem, aktīvai izlaišanas filiāles testēšanai un izstrādes versijām.

| Kanāls                          | Avots                                       | Mainīgums                      | Ieteicamā lietošana                                                                                                            |
| ------------------------------- | ------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `:<version>` / `:<version>-web` | Signed/versioned izlaidums                  | Nemainīgs                      | Ražošanas izvietošana, kas piestiprina precīzu laidienu                                                                        |
| `:latest` / `:latest-web`       | Augstākais** publicēts** stabils SemVer     | Mainīgs stabils rādītājs       | Seko stabiliem izlaidumiem** pēc** a SemVer publicēt darbu — dara** nē** izsekot `main` vai neizlaisto `release/v*` apņemšanos |
| `:next` / `:next-web`           | Pašreizējā noklusējuma `release/v*` filiāle | Maināms pirmsizlaides rādītājs | Tiek pārbaudīti labojumi, kas ir nonākuši aktīvā laidiena zarā, bet vēl nav stabilā laidienā                                   |
| `:main` / `:main-web`           | `main` filiāle                              | Mainīgs attīstības rādītājs    | Tikai izstrādes un integrācijas testēšana                                                                                      |

#### Tīmekļa sesiju nodrošinātāji: `-web` attēli

Katrs iepriekš minētais kanāls darbojas kā `-web` tags (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), kas izveidots no `runner-web` stadijas — vienāda attēla plus Playwright un Chromium pārlūkprogrammas. Vienkāršais attēls tiek nosūtīts** bez** hroms; `gemini-web`, `claude-web` un `claude-turnstile` tas ir vajadzīgs.

Kļūme tiek atlikta, nevis palaišanas laiks: šie pakalpojumu sniedzēji uzskaita savus modeļus un parāda kā savienotus informācijas panelī, un tikai pirmais pieprasījums neizdodas

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Ja izmantojat šos pakalpojumu sniedzējus, izvelciet tā kanāla `-web` tagu, kuru jau izmantojat — nekas cits nemainās. npm/CLI instalācijā (nav Docker attēla) līdzvērtīgs trūkstošais elements ir pārlūkprogrammas binārais fails: palaidiet `npx playwright install chromium` resursdatorā.

#### Pirmsizlaides kanāla izmantošana

`next` kanāls tiek pārbūvēts katrā nospiešanas reizē uz pašreizējo noklusējuma `release/v*` atzaru un tiek publicēts gan AMD64 gan ARM64. Vecākas apkopes filiāles to nevar pārrakstīt. Kanāls nodrošina izvelkamu attēlu labojumiem, kas ir sapludināti aktīvajā izlaišanas zarā, pirms tiek izgriezts nākamais stabilais tags.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Izmantojot Docker Compose, ignorējiet attēla tagu, ko izmanto atlasītais profils, pēc tam izvelciet un izveidojiet pakalpojumu no jauna:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Drošība un atgriešana

`next` ir peldošs pirmsizlaides kanāls. Tas var mainīties jebkurā nospiežot uz aktīvās atbrīvošanas filiāli un ir** netiek atbalstīts izmantošanai ražošanā** . Piespraudiet attēla īssavilkumu, izvērtējot konkrētu būvējumu:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Pirms testēšanas dublējiet OmniRoute datu apjomu vai saistītu datu direktoriju. Lai atgrieztu atpakaļ, atjaunojiet iepriekš izmantoto stabilo versiju vai iznīciniet un izveidojiet konteineru no jauna:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Atbrīvošanas atzara konstrukcija nekad nevar pārvietot `latest`; tikai piemērota stabila semantiskā versija var veicināt stabilu rādītāju. `next` attēli saglabā atbrīvošanas attēla pārbaudi un bloķē KRITISKĀS ievainojamības vārtus.

**`latest` nav valūtas garantija git.** Apvienotie labojumi `main` vai aktīvajā `release/v*` atzarā ir** nē** `:latest` līdz tiek publicēts stabils SemVer attēls un publicēšanas uzdevums reklamē `:latest` (tāds pats īssavilkums kā šim SemVer). Ja `latest` izskatās iesaldēts, bet GitHub jau parāda labojumu, velciet `:next`, lai pārbaudītu izlaišanas atzaru, vai gaidiet SemVer tagu.

| Jūs vēlaties                                                                  | Izmantot                                     |
| ----------------------------------------------------------------------------- | -------------------------------------------- |
| GitOps / ražošana, kas nedrīkst dreifēt                                       | Piespraust `:X.Y.Z` (vai attēla īssavilkumu) |
| Sekojiet publicētajiem staļļiem un pieņemiet atkārtotu izveidi katrā laidienā | `:latest`                                    |
| Izmēģināt neizlaistās `release/v*` saistības                                  | `:next` (nav ražošana)                       |
| Pārbaudi `main`                                                               | `:main` (nav ražošana)                       |

## Informācijas paneļa atjauninājumi Docker vidē

No publicēta attēla palaists konteiners nevar pats sevi aizstāt. Kad OmniRoute nosaka, ka tas darbojas
konteinerā (nav `.git` darba kopijas un tā nav npm instalācija), sākuma informācijas paneļa atjauninājumu reklāmkarogs npm/git norādījumu vietā parāda
resursdatorā izpildāmo komandu kopā ar kopēšanas pogu:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Pakalpojuma nosaukums tiek iegūts no `AUTO_UPDATE_SERVICE` (noklusējums ir `omniroute` — pakalpojums failā
`docker-compose.selfhost.yml`). `pull` pārvieto tikai mainīgu tagu (`latest`, `next`); ja izmantojat fiksētu
`:X.Y.Z` tagu, vispirms rediģējiet tagu.

### Atjaunināšana ar vienu klikšķi, izmantojot resursdatora trigera failu

Lai saglabātu **Atjaunināt tūlīt** darbību, nemontējot `/var/run/docker.sock` (kas konteineram piešķir
root piekļuvi resursdatoram — skatiet iepriekš minēto `cli` profila brīdinājumu), OmniRoute pakalpojumam iestatiet `DOCKER_UPDATE_TRIGGER_FILE`
un resursdatorā palaidiet pārraugu:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Ceļam jāatrodas mapē `DATA_DIR` (relatīvās vērtības tiek atrisinātas attiecībā pret to); visi pārējie ceļi tiek
noraidīti. Pēc tam **Atjaunināt tūlīt** šajā failā ieraksta `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }`,
atbild ar `202`, un informācijas panelis periodiski pārbauda `/api/system/version`, līdz jaunā versija sāk darboties,
un pārlādējas. Šajā režīmā OmniRoute nekad nepalaiž čaulas vai Docker komandu. Tāpat kā ikviena atjaunināšanas
darbība, pieprasījums tiek pieņemts tikai no atgriezeniskās cilpas/LAN klientiem.

Ar bind montēts datu direktorijs nodrošina resursdatoram stabilu pārraugāmo ceļu. `systemd` vienību piemēri
(pielāgojiet `/srv/omniroute`, norādot direktoriju, kurā atrodas jūsu compose fails un `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Pārraudzīt OmniRoute informācijas paneļa atjaunināšanas pieprasījumus

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Lejupielādēt un atkārtoti izveidot OmniRoute konteineru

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

Pakalpojums pirms attēla lejupielādes dzēš pieprasījumu, lai neveiksmīga izpilde neradītu ciklu. Ja
`DOCKER_UPDATE_TRIGGER_FILE` nav iestatīts, informācijas panelī tiek saglabāta manuālo komandu darbplūsma.

## Pieejamība: noklusējuma SQLite ir viena kopija

Stock Docker / Kubernetes OmniRoute ir** viens mezgls process + viens SQLite rakstītājs** . Augsta pieejamība ir** nav atbalstīts** par šo topoloģiju.

| Ierobežojums                           | Sekas                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Viena kopija                           | Dariet** nē** mērogojiet krājumu izvietošanu, norādot replikas uz vienu SQLite failu. SQLite serializē rakstīšanu, bet OmniRoute procesa lokālie ierobežojumi un kešatmiņas nav saskaņoti, un datu bāzes atjaunošana var atstāt citu procesu rakstīšanu vecajā failā. Tīkla apjomos, piemēram, NFS vai CIFS, fails joprojām var būt bojāts. |
| Atkārtoti izveidot / restartēt         | **Pilns pārtraukums** SSE lidojuma laikā, informācijas paneļa sesijām un atmiņas stāvokli. Katrs savienotais klients pazūd. Jauni pieprasījumi tukšā beigu punkta logā saņem reverso starpniekserveri**`502 Bad Gateway: Unknown error`** , nevis OmniRoute JSON — klienti nevar to atšķirt no pakalpojumu sniedzēja kļūmes (#11015).       |
| Tāda pati notikumu cilpa kā `/healthz` | Aizņemts katalogs vai saspiešanas atzīme var aizkavēt zondes. Programmā Kubernetes īss dzīvības noildze var izraisīt kubelet restartēšanu** tikai** replika.                                                                                                                                                                                |

**Zondes matrica** (skatiet arī [Kubernetes zondes ieteikumus](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Zonde           | Mērķis                                                           | Nelietot                                                       |
| --------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- |
| Dzīvīgums       | TCP uz `PORT` (noklusējuma `20128`) vai mīkstais HTTP `/healthz` | `/api/monitoring/health`                                       |
| Gatavība        | HTTP `GET /healthz`                                              | Īsi noildzes, kas uzskata, ka notikumu cikls aizņemts kā miris |
| Dziļi / cilvēki | `/api/monitoring/health`                                         | Automatizēts kubelet dzīvīgums                                 |

**Jauninājumi:** sagaidiet, ka katra sesija samazināsies. Ja iespējams, iztukšojiet klientus; noklusējuma SQLite nav mainīga atjauninājuma. Docker restart politikas restartējiet konteineru, kas iziet. `HEALTHCHECK` atskaites `unhealthy` pati par sevi nerestartē darbojošos konteineru.

Gatavus manifestus un Helm diagrammu tiešraidē `deploy/kubernetes/` un `deploy/helm/omniroute/` — skatiet [Kubernetes izvietošanas rokasgrāmatā](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetes fragments a** viena kopija** (Nepieciešama atkārtota izveide; nepalieliniet `replicas` pret vienu SQLite failu):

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

`preStop` sleep ļauj kube nomest pakalpojuma galapunktus pirms SIGTERM so** jauns** satiksme pārstāj ietekmēt mirstošo procesu. Lidojuma laikā `/v1/responses` SSE tiek iztukšots līdz `SHUTDOWN_TIMEOUT_MS` (noklusējums 30 s), izmantojot smagsvara ieejas nomas līgumus (#11015). Jauni pieprasījumi, kas joprojām sasniedz procesu, saņem `503` + `Retry-After: 5`. Atkārtoti izveidot tukšā beigu punkta atstarpi, līdz nomaiņa ir gatava, joprojām ir smags pārtraukums — kas ir SQLite topoloģija, nevis zondes nepareiza konfigurācija.

Ārējais Postgres / vairāku rakstītāju HA ir** nē** dokumentēts akciju ceļš. Ja jums ir nepieciešams HA, saglabājiet vienu kopiju vai palaidiet topoloģiju, ko projekts ir pārbaudījis un dokumentējis atsevišķi. Postgres/MySQL darbs dzīvo [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Līdz brīdim, kad tas tiek piegādāts, vienīgais atbalstītais veids, kā pavairot** liels** `/v1/responses` jauda ir N neatkarīgi procesi (nākamā sadaļa), nevis `replicas > 1` vienā sējumā.

## Mērogošana: N neatkarīgi procesi

### Codex marķiera rotācijas īpašumtiesības

Viena Codex konta kopijas nedrīkst neatkarīgi patērēt tā vienreizējās lietošanas atsvaidzināšanas pilnvaru. Gadījumos, kas patērē tikai sinhronizētus akreditācijas datus, iestatiet `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Atstājiet to neiestatītu viena rotācijas īpašniekam. Katram procesam joprojām ir nepieciešams savs `DATA_DIR`; šī opcija nedz koplieto SQLite, nedz nodrošina marķiera sinhronizāciju vai izplatītu bloķēšanu.

Pasīvā instance atkārtoti nolasa savienojumu, kad ir nepieciešama atsvaidzināšana, un pieņem tikai citu, beztermiņa piekļuves pilnvaru. Pretējā gadījumā atsvaidzināšana tiek atspējota, nepabeidzot vai deaktivizējot savienojumu vai neskaitot atsvaidzināšanas pārtraukuma kļūmi. Reālas augšupējas autentifikācijas kļūmes joprojām izmanto parasto kļūdu uzskaiti, eksponenciālu dzesēšanu un parasto klienta kļūdu; konta deaktivizēšana paliek neatgriezeniska. Sinhronizējiet īpašnieka pagrieztos marķierus, pirms beidzas piekļuves pilnvaras (noklusējuma proaktīvās atsvaidzināšanas iespēja ir piecas minūtes) vai atkārtoti importējiet Codex auth failu. Pasīvais imports saglabā piegādātos marķierus, nepārbaudot tos marķiera galapunktā. Manuālā dashboard/API atsvaidzināšana atgriež `409 refresh_disabled`; jaunie OAuth logins ir nemainīgi. Skatīt [vides atsauci](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

One Node process ir** viena V8 kaudze** . Divi pārklājoši ~ 3 MiB / ~ 750k marķiera kodēšanas aģents `POST /v1/responses` (RTK + Caveman ) pārtrauc šo kaudzi pie ~ 12 Gi (`FATAL ERROR: Reached heap limit`) un var OOM 16 Gi cgrupu. Skatiet [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Šis mērījums ir a** atmiņa-budžets** brīdinājums, nevis produkts hard-max divu vienlaicīgu garu `/v1/responses`. Liela apjoma tērzēšanas atļauju ierobežo automātiski atvasināts saņemšanas baitu budžets (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`), kura lielums ir no tā paša V8/cgroup griestiem — ignorējot to uz augšu (vai iestatot mantoto `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` pieprasījumu skaita ierobežojumu) jau apjomīgam procesam, atkārtoti ievieš pārtraukšanu. Mazās tērzēšanas sarunas, `/healthz`, `/v1/models` un MCP ir** nē** tajā vāciņā.

### Viens process: vairāk nekā divas garas `/v1/responses`

A** vesels** process (kaudze zem `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, noklusējuma `0.75`)** var** palaist vairāk nekā divus garus `POST /v1/responses` vienlaikus, ja procesa mēroga lidojuma baitu budžetā (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) vēl ir vietas. Iestādes, kuru vērtība ir `OMNIROUTE_CHAT_LARGE_BODY_BYTES` vai augstāka (noklusējuma 256 KiB), tiek izmantota tāda pati smagsvara noma kā struktūras smagajiem pieprasījumiem un izmanto to pašu [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Desmitiem vienlaicīgu garo SSE klientu (operatoriem bieži ir nepieciešami 40–50) ir a** atmiņa-budžets** jautājums — izmēra kaudzes + primary/headroom slots + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — nav stingri “maksimāli 2” produktu ierobežojums. Spiediena kaudze joprojām izplūst ar atkārtoti izmēģināmu `503`, tāpēc #7849 neatgriežas.

Uz** reizināt kaudzes** (neatkarīgas V8 vecās telpas)** šodien** :

| Dariet                                                                                                                                                         | Nedrīkst                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Skrien** N containers/pods** , katrs ar savu** pašu** `DATA_DIR` / apjoms                                                                                      | Iestatiet `replicas > 1` pret vienu SQLite failu                        |
| Liels lielums lidojuma laikā + veselīgs augstums no kaudzes / lidojuma baitu budžeta; 1–2 ir konservatīva #7849 noklusējuma vērtība, nevis cietā produkta maks | Vienam procesam piešķiriet 8 × RAM un neierobežotu skaita ierobežojumu  |
| Pēc izvēles: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` for** koplietojamo kvotu skaitītāji**                                                        | Uztveriet Redis kā kopīgu SQLite — tas tā nav                           |
| Dublējiet nodrošinātāja noslēpumus katrā instancē (vai akceptējiet sadalītos informācijas paneļus)                                                             | Sagaidiet vienu informācijas paneli/vienu zvanu žurnālu visos gadījumos |
| Priekšpuse ar jebkuru slodzes balansētāju; Pietiek ar sticky by API taustiņu vai sesiju                                                                        | Nepieciešama pārdevējam noteikta izmēra starpprogrammatūra              |

Sesijas un konta radniecību var arī kopīgot, izmantojot Redis: katram procesam iestatiet `OMNIROUTE_SESSION_AFFINITY_STORE=redis` un `REDIS_URL` ar vienādu `REDIS_KEY_PREFIX` un pozitīvu `sessionAffinityTtlMs` iestatījumu. Piespraudes atrisina jauktās lietošanas konta identitātes katra procesa piemērotajam lokālajam savienojumam, tāpēc OAuth kontiem ar atbilstošiem identitātes metadatiem nav jābūt atbilstošam savienojumam IDs. Zināmās konta identitātes ir svarīgākas par pretrunīgo vietējo IDs tapas izšķirtspējā un apsargātā izlikšanā; ieraksti bez identitātes (vai izlikšanas zvanītāji bez identitātes) saglabā mantoto ID aizsargu. Kontiem bez stabilas lietošanas identitātes joprojām ir nepieciešama atbilstība IDs. Redis kļūdas vai zvani, kas pārsniedz 100 ms, tiek atgriezti vietējā SQLite. Katrs Redis affinity veikals nodrošina izcilu darbību maksimālo apjomu 8, Redis apiet uzreiz, kad tas ir pilns, un atbrīvo laika nišas tikai tad, kad tiek atrisināts pamatā esošais darbs, nevis zvanītāja termiņā. Redis darbības pārtraukuma laikā nav kopīgas patiesības: katrs gadījums atgriežas pie savas vietējās radniecības, sesijas var atkārtoti piespraust katrā gadījumā un gadījumi var atšķirties. Lipīgums atkal saplūst caur Redis kad tas atjaunojas. Noildze gaida, nevis nosūtīts EVAL, kas var nokrist pēc atkāpšanās. Maršrutēšanas raksti salīdzina precīzu vērtību, kas novērota maršrutēšanas lēmumā, nevis jaunu mutācijas laika nolasījumu; novērots garām vai SQLite atkāpšanās novērojums tiek salīdzināts ar neesošu Redis taustiņu. Novecojušas tapas tiek aizstātas ar vienu CAS, tāpēc novēlota komanda nevar aizstāt vai izdzēst jaunāku, atšķirīgu tapu. Redis nolasa atomiski atgriež vērtību un atlikušo serveri TTL; pozitīvs PTTL (vai bez derīguma termiņa beigām) nosaka dzīvīgumu, nevis rakstītāja JSON laika zīmogs vai lasītāja pulkstenis. Vietējie momentuzņēmumi kartē atlikušo TTL līdz vietējam termiņam; esošās JSON atslēgas paliek lasāmas, un to neapstrādātie baiti tiek saglabāti CAS. Redis ir vienīgais patiesības avots, kamēr tas sniedz atbildes. Apstiprinātie kopīgotie pārkāpumi, pieskārieni un dzēšana noņem vietējo ierakstu, nekad to neinstalējiet un neatsvaidziniet. SQLite Redis ceļā satur tikai šīs instances atkāpšanās lēmumus no Redis kļūdām, taimautiem vai piesātinājuma ar TTL, kā iepriekš. Trūkst vietējās piespraudes vēlākā pārtraukumā maksā vienu jaunu izvēli (vienu tūlītēju kešatmiņas izlaišanu), nevis nepareizu vai izliktu kontu. Noraidītās izmaiņas atgriež koplietoto uzvarētāju un tā atlikušo TTL atomāri: parastā atlase atkārtoti pārbauda kartēto lokālo termiņu un izmanto joprojām pastāvošu piemērotu uzvarētāju, pieskaroties šī konta lietojumam un reģistrēšanai bez citas koplietotas rakstīšanas. Ja tas nav pieejams, atlase saglabā vietējo kandidātu, koplietojamo spraudni atstāj nemainīgu un izstaro vienu atkļūdošanas ziņojumu. Noraidīts CAS neraksta SQLite; Redis kļūdas, taimauta vai piekļuves piesātinājuma gadījumā tā vietā tiek piemērota esošā vietējā darbība. Ja atbilde uz nosūtīto mutāciju tiek saņemta pēc taimauta (pieņemta, noraidīta vai kļūda), sinhronā precīzā serializētās vērtības salīdzināšanas un dzēšanas funkcija noņem tikai baitam identisku taimauta atkāpšanās rindu. Starp šo salīdzināšanu un dzēšanu nav jāgaida; tiek saglabāts jaunāks pārtraukuma raksts. Apsargāta izlikšana noņem neveiksmīgā konta lokālo spraudni pat tad, ja Redis ir nolaists, un pēc apstiprinātas koplietošanas izlikšanas tas tiek notīrīts vēlreiz. Ja tiek gaidītas iepriekš sniegtās koplietotās atbildes, nevar atjaunot izlikto lokālo spraudni, jo kopīgos panākumos nekad netiek ierakstīts SQLite. Vēlāka pārtraukuma atkāpšanās var atkārtoti izveidot kontu; vēlāk pieņemts koplietots raksts pastāv tikai Redis. Redis miss nav konsultēties ar vietējo atkāpšanās stāvokli. Ja draiveris ir izslēgts, tikko atlasītās tapas saglabā mantoto četru lauku SQLite JSON formu; tikai Redis maršrutēšana pievieno jauktā konta identitāti. Iepriekš iegūtās tapas tiek atkārtoti pārbaudītas to derīguma termiņa beigās. Redis atlase, kas nav saistīta ar nomu, atkārtoti nolasa veikalu, taču sinhronā nomas plānošanā joprojām var izmantot tapu, kas tiek izlikta starp sākotnējo ielādi un plānošanu (pieņemts labākās piepūles logs). Nomas saistības nevar pārslēgt kontus pēc ilgstošas prasības: noraidīšanas gadījumā tā patur tikai pieprasīto kandidātu šim pieprasījumam un neskar koplietoto uzvarētāju, tāpēc vienošanās starp gadījumiem ir ierobežota. Pārējā tabula joprojām ir spēkā: tajā netiek kopīgota kombinētās sesijas stabilitāte, vietējās Codex pagrieziena tapas, konta semafori, bloķēšanas gadījumi, tēriņu ierobežojumi, konfigurācijas vai zvanu žurnāli.

Aparatūra: vienā instancē vienlaicīga garā `/v1/responses` ir a** atmiņa-budžets** jautājums (heap + inflight-byte / #10110). `N` neatkarīgie `DATA_DIR` joprojām vairo kaudzes: resursdatoram RAM ir jāaptver `N × cgroup`, nevis "vienam 16 Gi pod ar N = 8". Nekad `replicas > 1` vienā SQLite failā.

Izveidojiet skici (divas kaudzes, divi sējumi — nevis `deploy.replicas: 2`):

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

Procesa blīvums ( HTTP izolāta saspiešana) ir [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Viena loģiskā kopa koplietojamā ilgstošā stāvoklī ir [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini reģionālās kļūdas Docker iekšienē

Google AI Studio / Gemini API var atgriezt HTTP 400 ar FAILED_PRECONDITION un `User location is not supported for the API use.` Veiksmīgs pieprasījums resursdatorā nepierāda, ka konteiners izmanto to pašu izejošo maršrutu. DNS pasūtīšana, IPv4/IPv6 savienojamība, VPN maršrutēšana un konfigurētie starpniekserveri var atšķirties. Pārbaudiet [Google atbalstītos reģionus](https://ai.google.dev/gemini-api/docs/available-regions), kā arī faktisko savienojuma maršrutu; šī kļūda vien nenorāda sliktu API atslēgu.

### Dodiet priekšroku savienojumam raksturīgam starpniekserveram

Izmantojiet OmniRoute[katra savienojuma starpniekservera konfigurāciju](../ops/PROXY_GUIDE.md#4-level-proxy-system) ietekmētajam Gemini savienojumam, pēc tam atkārtojiet** Pārbaudīt savienojumu** un neliels pieprasījums ar tādu pašu modeli. Tādējādi maršrutēšanas izmaiņas tiek attiecinātas uz šo savienojumu. Pārbaudiet, vai starpniekserveris ir sasniedzams no konteinera un vai savienojums to patiešām atlasa. Maršruta maiņa negarantē augšteces reģionālo atbilstību.

### Salīdziniet resursdatora un konteineru tīklus

Salīdzinot autentificētos rezultātus, saglabājiet atslēgu, modeli un pieprasījumu identisku; nekad neielīmējiet akreditācijas datus, starpniekservera paroles vai pilnīgas autorizācijas galvenes. Vispirms pārbaudiet, kuras adrešu saimes piedāvā OS solver, izmantojot to pašu komandu resursdatorā un konteinera iekšpusē:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Aizstājiet `omniroute` ar pakalpojumu, kuru izmantojat (piemēram, `omniroute-web`). Šīs komandas drukā adrešu saimes bez akreditācijas datiem vai IP adresēm. Atgrieztais `6` parāda tikai IPv6 DNS rezultātu: tā ir** nē** pierādīt izmantojamu IPv6 maršrutu vai API piekļuvi. Kur ir instalēts `curl`, salīdziniet `curl -4 -I https://generativelanguage.googleapis.com` ar `curl -6 -I https://generativelanguage.googleapis.com` abās vidēs. HTTP atbilde pierāda savienojamību šai zondei, pat ja tā ir neautentificēta kļūda; tikai autentificēta modeļa pieprasījums pārbauda Gemini piemērotību.

### Resursdatora līmeņa alternatīva: darba IPv6 un atrisinātāja politika

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) reportieris atjaunoja piekļuvi viņu vidē, iespējojot konteineru IPv6 un mainot glibc adreses atlasi. Uztveriet to kā videi specifisku alternatīvu. Pirms risinātāja preferenču pielāgošanas apstipriniet strādājošā resursdatora IPv6, konteinera egress/routing un ugunsmūra noteikumus. Privāta ULA adrese pati par sevi nenodrošina publisku IPv6 savienojumu.

Pakalpojumiem, kas jau ir pievienoti Compose noklusējuma tīklam, šis fragments iespējo IPv6 šajā tīklā; saglabāt pārējo pakalpojumu, portus, apjomus un konfigurāciju:

```yaml
networks:
  default:
    enable_ipv6: true
```

Nosauktam tīklam iespējojiet to tīklā, kuram pakalpojums faktiski pievienojas. Docker var piešķirt ULA apakštīklu; atlasiet skaidru apakštīklu, kas nepārklājas tikai tad, ja tas ir nepieciešams jūsu tīklam. Skatiet sadaļu [Docker IPv6 tīklošana](https://docs.docker.com/engine/daemon/ipv6/) un [tīkla izveides opcijas](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Uz a** uz glibc balstīts attēls** , `/etc/gai.conf` var mainīt adreses izvēli. Pašreizējā repozitorija Dockerfile izmanto Debian; pielāgotiem musulmaņu attēliem šis mehānisms nav kopīgs. Paziņotā korekcija maina ULA apzīmējumu no `label fc00::/7 6` uz `label fc00::/7 1`. Sāciet no attēla pilnās politikas tabulas un saglabājiet citus tā ierakstus: `label` vai `precedence` ieraksta pievienošana aizstāj šo noklusējuma tabulu, tāpēc nepietiek ar failu, kurā ir tikai mainītā rinda. [Glibc konfigurācijas atsauce](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumentē šo semantiku. Saistējiet pārskatīto failu tikai lasāmu vietnē `/etc/gai.conf` un atkārtoti izveidojiet pakalpojumu, lai to lietotu.

Tas maina OS adreses atlasi** visa izejošā datplūsma šajā konteinerā** . Tas neliek katrai lietojumprogrammai izvēlēties IPv6: nozīme ir arī mezgla DNS secībai un savienojuma izvēlei. Jo īpaši `--dns-result-order=ipv4first` dod priekšroku IPv4 un nav līdzeklis IPv4-only kļūmes gadījumā. Skatiet [mezglu DNS pasūtīšanu](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Atkārtoti pārbaudiet Gemini un citus pakalpojumu sniedzējus pēc resursdatora līmeņa izmaiņām. Lai atsauktu atpakaļ, noņemiet pielāgoto `gai.conf` stiprinājumu, atjaunojiet iepriekšējo tīkla konfigurāciju un apkopes loga laikā atkārtoti izveidojiet ietekmēto service/network. Atkārtoti izveidojot tīklu, var tikt pārtraukti citi tam pievienotie konteineri; neizdzēsiet pastāvīgo datu apjomu.

## Svarīgas piezīmes

- **SQLite WAL režīms:** Komandai `docker stop` jāļauj pabeigt darbību, lai OmniRoute varētu kontrolpunktā ierakstīt jaunākās izmaiņas atpakaļ failā `storage.sqlite`. Komplektācijā iekļautajos Compose failos jau ir iestatīts 40 s apturēšanas labvēlības periods. Ja palaižat attēlu tieši, saglabājiet `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Iestatiet uz `true`, ja regulārās/pirmsieraksta dublējumkopijas tiek pārvaldītas ārēji. Esošas datubāzes migrācijām joprojām ir nepieciešams atsevišķs ilglaicīgi glabājams drošības momentuzņēmums un masveida migrācijas aizsardzība.
- **Datu pastāvīga glabāšana:** Vienmēr montējiet sējumu uz `/app/data`, lai saglabātu datubāzi, atslēgas un konfigurācijas arī pēc konteineru restartēšanas.
- **Porta konfigurācija:** Pārrakstiet vides mainīgo `PORT`, lai mainītu noklusējuma portu `20128`.

## Skatiet arī

- [VM izvietošanas ceļvedis](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare iestatīšana
- [Fly.io izvietošanas ceļvedis](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Izvietošana platformā Fly.io
- [Vides konfigurācija](../reference/ENVIRONMENT.md) — Pilna `.env` uzziņa
