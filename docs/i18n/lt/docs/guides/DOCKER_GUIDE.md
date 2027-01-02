# 🐳 Docker Guide — OmniRoute (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Išsami „Docker“ diegimo dokumentacija. Norėdami greitai pradėti, žr. [README „Docker“ skyrių](../README.md#-docker).

## Turinys

- [Greitas bėgimas](#quick-run)
- [Su aplinkos failu](#with-environment-file)
- [Docker Sukurti](#docker-compose)
- [Galimi profiliai](#available-profiles)
- [Talpyklos grūdinimas](#container-hardening)
- [Pagrindinio CLI įrankių konfigūravimas, kai OmniRoute veikia Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis priekaba](#redis-sidecar)
- [Qdrant priekaba](#qdrant-sidecar)
- [Produkcija Sukurti](#production-compose)
- [Dockerfile etapai](#dockerfile-stages)
- [Kritiniai aplinkos kintamieji](#critical-environment-variables)
- [Docker Compose with Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare greitasis tunelis](#cloudflare-quick-tunnel)
- [Vaizdo žymos](#image-tags)
- [Prietaisų skydelio atnaujinimai Docker](#dashboard-updates-in-docker)
- [Prieinamumas: numatytasis SQLite yra vienos replikos](#availability-default-sqlite-is-single-replica)
- [Gemini regioninės klaidos Docker viduje](#gemini-regional-errors-inside-docker)
- [Svarbios pastabos](#important-notes)

---

## Greitas bėgimas

> **Savarankiškas šeimininkas vienoje komandoje?** Žr. [savarankiško prieglobos vadovą](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (paskelbtas vaizdas + Redis, tik grįžtamasis ryšys, profilio pasirinkimo nėra). Toliau pateikiamas „Quick Run“ yra vieno sudėtinio rodinio kelias naudotojams, kurie jau vykdo Redis kitur.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Su aplinkos failu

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
# Bazinis profilis (be CLI įrankių)
docker compose --profile base up -d

# CLI profilis (integruoti Claude Code, Codex, OpenClaw)
docker compose --profile cli up -d

# Pagrindinio kompiuterio profilis (pirmiausia skirtas Linux; pagrindinio kompiuterio CLI vykdomieji failai prijungiami tik skaitymo režimu)
docker compose --profile host up -d

# Žiniatinklio profilis (Chromium/Playwright žiniatinklio seansų teikėjams)
docker compose --profile web up -d

# CLI ir CLIProxyAPI pagalbinio konteinerio derinys
docker compose --profile cli --profile cliproxyapi up -d
```

## Galimi profiliai

„OmniRoute“ pateikia „Compose“ profilius pagrindiniams diegimo variantams. Pasirinkite jūsų aplinką atitinkantį profilį.

| Profilis             | Paslauga         | Kada naudoti                                                                                                                                                                                          | Komanda                                      |
| -------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (numatytasis) | `omniroute-base` | Serveris be grafinės sąsajos / minimali vykdymo aplinka, be įtrauktų teikėjų CLI                                                                                                                      | `docker compose --profile base up -d`        |
| `cli`                | `omniroute-cli`  | Agentinės darbo eigos, iškviečiančios `omniroute providers/setup/doctor`, ir įtraukti CLI (Codex, Claude Code, Droid, OpenClaw)                                                                       | `docker compose --profile cli up -d`         |
| `host`               | `omniroute-host` | „Linux“ pagrindiniai kompiuteriai, kuriems reikia į `network_mode` panašios prieigos prie pagrindinio kompiuterio CLI, prijungiant `~/.local/bin`, `~/.codex`, `~/.claude` ir kt. tik skaitymo režimu | `docker compose --profile host up -d`        |
| `cliproxyapi`        | `cliproxyapi`    | Paleiskite [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) pagalbinį konteinerį per prievadą `8317`, skirtą tarpiniam CLI ryšiui su aukštesnio lygio paslaugomis                          | `docker compose --profile cliproxyapi up -d` |
| `web`                | `omniroute-web`  | Žiniatinklio seansų teikėjai, kuriems reikia naršyklės: `gemini-web`, `claude-web`, `claude-turnstile` (sukuriamas `runner-web`, įtrauktas Chromium)                                                  | `docker compose --profile web up -d`         |

> Galima derinti kelis profilius: `docker compose --profile cli --profile cliproxyapi up -d`.

## Talpyklos grūdinimas

`base`, `web`, `cli` ir `host` programų paslaugos `docker-compose.yml` naudoja `cap_drop: [ALL]` ir `no-new-privileges:true` saugos parinktį. Vaizdas veikia kaip ne root naudotojas `node` ir klausosi per aukštus prievadus, todėl jam nereikia Linux galimybių. Saugos parinktis neleidžia procesams įgyti privilegijų per setuid dvejetainius failus.

Tik `cli` profilis tvirtina Docker lizdą automatiniam atnaujinimui. Žr. [Escape Hatch: sukonfigūruokite konteinerio CLIs](#escape-hatch-configure-the-containers-own-clis-use-sparingly) kad sužinotumėte apie saugumą.

Pagal numatytuosius nustatymus šakninė failų sistema lieka rašoma. `cli` profilis įrašo CLI konfigūraciją ir talpyklas į sudėtinio rodinio pagrindinį katalogą, `web` profilis išsaugo Chromium seanso būseną, o Next.js vykdymo laikas gali įrašyti talpyklas už `/app/data`.

Norėdami išbandyti tik skaitomą šakninę failų sistemą su `base` profiliu, išsaugokite tai kaip `docker-compose.override.yml` šalia `docker-compose.yml`. Compose nuskaito nepaisymą automatiškai.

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

Esamas `/app/data` laikiklis lieka rašomas. Prieš naudodami šį nepaisymą gamyboje, patikrinkite darbo krūvį, nes gali reikėti rašyti kitais keliais.

## Pagrindinio CLI įrankių konfigūravimas, kai OmniRoute veikia Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` ir prietaisų skydelis** Išsaugoti konfigūraciją** mygtuką visi rašyti failus, pvz. `~/.codex/*.config.toml`. Tie keliai reiškia tik kažką mašinoje, kur CLI iš tikrųjų veikia. Vykdykite juos konteinerio viduje ir rašymas atsidurs paties sudėtinio rodinio namuose (`/home/node` — vaizdas rodomas `USER node`), kur joks pagrindinis CLI jo niekada neperskaitys ir kur jis bus išmestas, kai konteineris atkuriamas iš naujo.

OmniRoute tai aptinka ir atsisako rašymo su instrukcijomis, užuot pranešęs apie sėkmę, kurios negalite naudoti: CLI išeina iš `2`, o API atsako `422` su `containerEphemeralTarget: true`.

### Rekomenduojama: paleiskite CLI pagrindiniame kompiuteryje, OmniRoute - Docker

Konteineris tarnauja API; CLI sukonfigūruoja jūsų pagrindinio kompiuterio įrankius.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Tai yra teisingas pasirinkimas, kai Codex, Claude Code, Cursor ar panašiai veikia jūsų nešiojamajame kompiuteryje — kuri yra įprasta sąranka.

### Alternatyva: prijunkite pagrindinio kompiuterio konfigūracijos katalogus (`host` profilis)

Jei norite, kad konteineris pats parašytų jūsų pagrindinio kompiuterio konfigūraciją, sujunkite katalogus ir nukreipkite `CLI_CONFIG_HOME` į prijungimo šaknį. `host` profilis jau daro tai:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Surišimas yra tai, kas daro kelią patikimu: OmniRoute nuskaito `/proc/self/mountinfo` ir leidžia rašyti į prijungtus kelius (ir į katalogus, kurių vaikai yra prijungti, o tai tiksliai atitinka aukščiau pateiktą `/host-home` formą), tačiau vis tiek atsisako nesujungtų.

### Pabėgimo liukas: sukonfigūruokite savo konteinerio CLIs (naudokite taupiai)

Kai CLIs tikrai yra konteinerio viduje ( `cli` profilyje), rašymas yra tyčinis. Perduokite `--allow-container-write` bet kuriai `setup-*` komandai arba nustatykite serverio `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true`. Rašymas tęsiamas su įspėjimu, kad jis neišgyvens konteinerio.

> **Apsaugos įspėjimas — `cli` profilis + `docker.sock` tvirtinimas.** `cli` profilis suriša `/var/run/docker.sock`, kad talpykloje esantis automatinis naujinimas galėtų atkurti krūvą iš pagrindinio demono (`src/lib/system/autoUpdate.ts` ieško to lizdo ir praleidžia Docker kelią, kai jo nėra). Tas lizdas yra** šeimininko ir šaknies pasitikėjimo riba** : viskas, kas gali jį pasiekti, valdo pagrindinio kompiuterio Docker demoną kaip root — kurį jis gali sukurti, patikrinti, sustabdyti ir pašalinti bet kokį pagrindinio kompiuterio konteinerį. Pasekmės:
>
> 1. **Never expose the `cli` profile's port to the network.** Publish it on `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — a LAN-reachable `cli` profile turns any dashboard-level RCE into full host compromise. 2. **Do not bind any extra host directories into the `cli` profile.** The Docker socket plus any further mount gives the container full read/write to your filesystem and host config. If you need a tool to see a project, run it locally with the CLI binary — do not mount it into the `cli` container.
>
> Jei jums nereikia automatinio atnaujinimo talpykloje, palikite `cli` profilį išjungtą (`COMPOSE_PROFILES=core,redis` arba trumpesnį). Kiti profiliai nemontuoja Docker lizdo.
>
> Žr. `docs/security/MITM-TPROXY-DECRYPT.md` (git; nesudaryta į `/docs`), kad sužinotumėte apie susijusį grėsmės modelį aplink MITM, o `docs/security/SUPPLY_CHAIN.md` apie dvejetainę kilmės grandinę `codex`/`claude-code`/`droid`/`openclaw`.

## Redis pagalbinis konteineris

„OmniRoute“ naudoja Redis paskirstytojo užklausų dažnio ribotuvo ir bendrinamos talpyklos veikimui užtikrinti. `redis` paslauga yra **visada apibrėžta** faile `docker-compose.yml` (jai netaikomas joks profilis) ir paleidžiama kartu su bet kuriuo kitu profiliu.

| Išsami informacija                             | Reikšmė                                              |
| ---------------------------------------------- | ---------------------------------------------------- |
| Atvaizdas                                      | `redis:7-alpine`                                     |
| Konteinerio pavadinimas                        | `omniroute-redis`                                    |
| Vidinis prievadas                              | `6379`                                               |
| Pagrindinio kompiuterio prievadas (keičiamas)  | `REDIS_PORT` (numatytoji reikšmė – `6379`)           |
| Pagrindinio kompiuterio susiejimas (keičiamas) | `REDIS_BIND_HOST` (numatytoji reikšmė – `127.0.0.1`) |
| Tomas                                          | `omniroute-redis-data` → `/data`                     |
| Veikimo patikra                                | `redis-cli ping` (10 sek. intervalas)                |

Susiję aplinkos kintamieji:

- `REDIS_URL` — į programą perduodama prisijungimo eilutė (numatytoji reikšmė – `redis://redis:6379`).
- `REDIS_PORT` — pagrindinio kompiuterio prievadas, susiejamas su Redis konteineriu.
- `REDIS_BIND_HOST` — pagrindinio kompiuterio sąsaja, kurioje paskelbiamas prievadas. Numatytoji reikšmė – `127.0.0.1`.

> **Kodėl pagal numatytuosius nustatymus naudojama grįžtamojo ryšio sąsaja:** pagalbinis konteineris veikia be `requirepass`, o programos
> konteineriai jį pasiekia per compose tinklą (`redis:6379`) — paskelbtas prievadas
> skirtas tik pagrindinio kompiuterio įrankiams (`redis-cli`, vietiniam `npm run dev`). Paskelbus jį
> sąsajoje `0.0.0.0`, autentifikavimo nereikalaujantis Redis būtų pasiekiamas visiems jūsų LAN pagrindiniams kompiuteriams. Jei nustatote
> `REDIS_BIND_HOST=0.0.0.0`, prie paslaugos `command:` taip pat pridėkite `--requirepass`.

**Išjungti Redis** nerekomenduojama (užklausų dažnio ribotuvas persijungs į mažiau funkcionalų atmintyje veikiantį atsarginį mechanizmą). Jei tai būtina, pašalinkite arba užkomentuokite `redis:` paslaugos bloką faile `docker-compose.yml`, arba sumažinkite jos egzempliorių skaičių iki nulio:

```bash
docker compose up -d --scale redis=0
```

## Qdrant priekaba

`memory` profilyje veikia Qdrant kaip pasirenkama vektorių saugykla. Žr. [Atminties sistema](../frameworks/MEMORY.md), kada ją naudoti.

Naujam diegimui nereikia atlikti jokių papildomų veiksmų: `docker compose --profile memory up -d` sukuria tuščią tomą.

### Esamo Qdrant tomo atnaujinimas

Qdrant nepalaiko šalutinių versijų praleidimo viename mazge: kiekviena pradžia perkelia saugyklą iš ankstesnės papildomos. Dabartinio vaizdo paleidimas senesniame tome gali sustoti paleidžiant naudojant `Failed to read segment state`. Prieš pradėdami naują kūrimo failą, peržiūrėkite `omniroute-qdrant-data` tomą per naujausią kiekvienos minoro pataisą.

1. Sustabdykite šoninę priekabą ir išsaugokite tomo kopiją dabartiniame kataloge:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Kiekvieną versiją paleiskite vieną kartą iš eilės. Ciklas sustoja prie pirmosios versijos, kuri neprasideda arba nėra paruošta:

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

3. Vėl užveskite šoninę priekabą: `docker compose --profile memory up -d`.

Praleiskite versijas, kuriose jūsų garsas jau buvo paleistas. OmniRoute v3.8.55 ir anksčiau pristatyta Qdrant v1.12.4 ir v3.8.56, išsiųsta v1.17.1; ciklas prasideda v1.17.1, nes atidaroma saugykla, parašyta v1.12.4.

Jei veiksmas nepavyksta, prieš bandydami dar kartą išimkite `qdrant-upgrade` konteinerį ir atkurkite `qdrant-storage.tgz` į tomą. Tuo tarpu OmniRoute veikia toliau: gavimas grįžta į vietinę parduotuvę, kai Qdrant nepasiekiamas.

## Produkcija Sukurti

Jei norite sukurti atskirą gamybos momentinę nuotrauką, veikiančią kartu su dev, naudokite `docker-compose.prod.yml`.

| Detalė                                   | Vertė                                                                              |
| ---------------------------------------- | ---------------------------------------------------------------------------------- |
| Failas                                   | `docker-compose.prod.yml`                                                          |
| Numatytasis prietaisų skydelio prievadas | `PROD_DASHBOARD_PORT=20130` (priskirtas vidiniam `${DASHBOARD_PORT:-20128}`)       |
| Numatytasis API prievadas                | `PROD_API_PORT=20131`                                                              |
| Vaizdas                                  | `omniroute:prod` (sukurta iš `runner-cli` taikinio)                                |
| Redis konteineris                        | `omniroute-redis-prod` (`redis:8.8.6`, skirtas `redis-prod-data` tomas)            |
| Duomenų apimtis                          | `omniroute-prod-data` (pavadintas, išliko per visą perstatymą)                     |
| Sveikatos patikrinimai                   | `node healthcheck.mjs` + `redis-cli ping`, su `depends_on` ribojama Redis sveikata |

Kaip naudoti:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Gamybos rinkinys veikia lygiagrečiai su kūrėjo kūrimu (skirtingi konteinerių pavadinimai, prievadai ir apimtis), todėl galite tęsti kartojimą vietoje, kol gamyba nenutrūksta.

## Dockerfile etapai

Saugykla pristato kelių pakopų Dockerfile (`Dockerfile`). Atskleidžiami keturi etapai; pasirinkite tinkamą `target` savo naudojimo atvejui.

| Scena         | Bazinis vaizdas       | Tikslas                                                                                                                                                                                                                                                                                     |
| ------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Įdiegia deps (`npm ci --legacy-peer-deps`) ir paleidžia `npm run build` (Turbopack pagal numatytuosius nustatymus — žr. toliau pateiktus kūrimo laiko išteklius)                                                                                                                            |
| `runner-base` | `node:26-trixie-slim` | Gamybos vykdymo laikas su atskira Next.js išvestimi.** Jokio CLIs teikėjo komplekte nėra.**                                                                                                                                                                                                 |
| `runner-cli`  | `runner-base`         | Prideda `git`, `docker.io`, `docker-compose` ir visuotinį CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Pasirinkite tai agentų darbo eigoms.**                                                                                                                 |
| `runner-web`  | `runner-base`         | Prideda Playwright + Chromium naršyklę (`--with-deps`), skirtą žiniatinklio seansų teikėjams: `gemini-web`, `claude-web`, `claude-turnstile`.** Pasirinkite tai, kai naudojatės tais teikėjais** — paprastas vaizdas sugenda paprašius be jo (žr. `-web` pastabą dalyje Išleidimo kanalai). |

Sukurkite konkretų tikslą rankiniu būdu:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Grūdintas (DHI) variantas

`Dockerfile.hardened` yra pasirenkamas vaizdas, skirtas tik tarpiniam serveriui. Jis nukopijuoja OmniRoute programą iš `runner-base` vaizdo į santrauką prisegtus Docker sugriežtintus vaizdus (DHI) Mazgo vykdymo laiką ir veikia kaip UID/GID `1000:1000`. Variantas dar nepaskelbtas žymos. Sukurkite jį vietoje prisijungę prie `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Vykdymo laikas pristatomas be apvalkalo, npm, libsecret arba paketinio teikėjo CLIs. Funkcijos, kurios paleidžia tas CLIs, įdiegia įterptąsias paslaugas per npm, nuskaito Linux raktų pakabuką per libsecret arba paleidžia komandas per `sh` nepasiekiamos. Atnaujinkite ir perdiekite iš pagrindinio kompiuterio, kad atnaujintumėte vaizdą. Prietaisų skydelis negali jo atnaujinti vietoje. Vaizdas praleidžia `check-permissions.sh`, todėl neįspėja apie neįrašomą duomenų kiekį ir netaiko vykdymo laiko bazinio kelio pakeitimų.

### Sukūrimo laiko ištekliai

Trys pastatymo argai kontroliuoja, kiek kainuoja `builder` scena. Jie skirti tik kūrimo laikui. — `OMNIROUTE_MEMORY_MB` (toliau) yra atskira vykdymo rankenėlė.

| Sukurti arg                 | Numatytoji | Efektas                                                                                               |
| --------------------------- | ---------- | ----------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`        | `0` kuria naudojant žiniatinklio paketą: mažesnė maksimali atmintis, lėčiau. `1` pasirenka Turbopack. |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`     | V8 krūvos lubos (`--max-old-space-size`) pagimdytam `next build`.                                     |
| `OMNIROUTE_BUILD_WORKERS`   | `2`        | Maitina `CIRCLE_NODE_TOTAL`; Toliau gaunamas `workers = N - 1` puslapio duomenų rinkimui.             |

`OMNIROUTE_BUILD_WORKERS` yra tas, kuris užaugina didelį statybininką ir gali įtarti, kai suvaržytas statinys miršta** po to** `✓ Compiled successfully`. Kiekvienas puslapio duomenų darbuotojas yra atskiras procesas, kaip ir pats pirminis `next build` ; gyvas VPS atkūrimas (problema #7518) matavo kiekvieno proceso piką RSS ties ~ 4,5 GB nepriklausomai nuo `NODE_OPTIONS` krūvos vėliavėlės (Turbopack kompiliuoja native/Rust atmintyje už V8 krūvos ribų). Numatytasis `2` (→ 1 darbuotojas, iš viso 2 procesai) yra pritaikytas 16 GB / 4 vCPU GitHub prieglobos vykdytojams, kuriuos naudoja publikavimo dujotiekis. `8` (→ 7 darbuotojai) tam bėgikui pritrūko atminties ir buildkit nepavyko atlikti žingsnio su `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 darbuotojai) vis tiek netilpo, kai proceso RSS buvo išmatuotas tiesiogiai, o ne padaryta išvada. `tests/unit/docker-build-memory-budget.test.ts` atlieka aritmetiką pagal išmatuotą skaičių ir nepavyksta, jei kuri nors rankenėlė perauga bėgiką.

Turbopack compiles in native Rust memory that lives **outside** the V8 heap, so `OMNIROUTE_BUILD_MEMORY_MB` does not bound it. On a host with a memory ceiling the build is then SIGKILLed by the OOM killer with no error text at all — it simply stops mid-`Creating an optimized production build`, which reads like a hang rather than an out-of-memory. That is why the `Dockerfile` defaults to webpack (`OMNIROUTE_USE_TURBOPACK=0`), unlike `npm run dev` / `npm run build`, where Turbopack is the code default: a bare `docker build .` with no build args (what Railway and other one-click hosts run) must not die silently on a memory-capped builder. The published images already pass `OMNIROUTE_USE_TURBOPACK=0` explicitly in `docker-publish.yml`. On a builder with plenty of RAM, opt into Turbopack for a faster build:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` įjungtas, todėl `next build` vykdo pirminę funkciją** ir** darbuotojo procesas ir kiekvienas pagerbiamas `OMNIROUTE_BUILD_MEMORY_MB` atskirai. Padidinkite konteinerio lubas maždaug dvigubai daugiau nei vieną kartą.

Išmatuota ant šio medžio (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler              | Konteinerio lubos | Rezultatas                    |
| -------------------- | ----------------- | ----------------------------- |
| Turbopack            | 8 GiB / 16 GiB    | OOM-nužudė abu, tyliai        |
| internetinis paketas | 8 GiB             | statyti darbininkas SIGKILLed |
| internetinis paketas | 12 GiB            | pavyko, pasiekė 11,1 GiB piką |

### Vykdymo laiko numatytieji nustatymai

Numatytieji nustatymai, kuriuos eksportuoja `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Atminties elgsena Docker:

- Vaizdas nustato `OMNIROUTE_MEMORY_MB=1024` ir iš jo išveda `NODE_OPTIONS=--max-old-space-size=1024`.
- Faktinį serverio procesą pradeda atskira paleidimo priemonė, kuri nuskaito `OMNIROUTE_MEMORY_MB` ir prideda `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Mazgas naudoja paskutinę kartotinę `--max-old-space-size` reikšmę, todėl `OMNIROUTE_MEMORY_MB` nustatymas valdo veiksmingą Docker krūvos ribą.
- Kadangi vaizdas visada jį nustato, paleidimo priemonės RAM sukalibruotas atsarginis režimas niekada netaikomas Docker. Aiškiai padidinkite jį darbo krūviui (lentelė toliau). `2048` vis dar per mažas kodavimo agentui `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Kodavimo agentų vykdymo laikas RAM

Numatytasis 1 GiB Docker yra dashboard/light-chat grindys, o ne gamybos dydis. Ilgi `POST /v1/responses` korpusai (šimtai pranešimų, dešimtys įrankių) suspaudimo metu išsaugo keletą atmintyje esančių grafikų. Dvi persidengiančios ~ 3 MiB / ~ 750k žetonų užklausos nutraukė V8** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) ir taip pat pataikė į 16 GiB cgroup OOM. Žiūrėkite [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Dydis** cgroup `--memory` virš krūvos** — vietiniai buferiai, SQLite ir suspaudimo tarpiniai elementai yra už V8 ribų.

| Darbo krūvis                                | `OMNIROUTE_MEMORY_MB`        | Konteineris / cgrupė       | Pastabos                                                                                       |
| ------------------------------------------- | ---------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------- |
| Prietaisų skydelis, vienas lengvas pokalbis | `1024` (numatytasis vaizdas) | ≥2 GiB                     |                                                                                                |
| Vienas kodavimo agentas (Claude/Codex/Grok) | `8192`                       | ≥10 GiB                    | Tipiškas vieno seanso `/v1/responses`                                                          |
| Du kartu ilgi `/v1/responses`               | `10240`–`12288`              | ≥12–16 GiB                 | Išmatuotas V8 nutraukimas ties ~ 12 GiB krūva                                                  |
| Trys + vienu metu ilgieji kontekstai        | nedarykite vieno proceso     | serializuoti / daugiau RAM | Numatytasis sunkiasvorių priėmimas yra 1 skrydžio metu; jį pakėlus be RAM vėl įvedamas abortas |

`omniroute serve` ant pliko metalo kalibruoja ~ 35 % RAM (prispaustas `[512, 4096]`), kai `OMNIROUTE_MEMORY_MB` yra** nenustatyta** . Docker visada nustato `1024`, kad kalibravimas niekada nebūtų vykdomas oficialiame vaizde.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kritiniai aplinkos kintamieji

Be numatytųjų reikšmių, aprašytų faile [ENVIRONMENT.md](../reference/ENVIRONMENT.md), paleidžiant su Docker svarbiausi yra šie kintamieji:

| Kintamasis                    | Paskirtis                                                                                                                                                                                                                                                                                                                                    | Numatytoji reikšmė            |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Bendra WebSocket tilto slapta reikšmė. **Būtina gamybinėje aplinkoje** — nustatykite stiprią atsitiktinę eilutę.                                                                                                                                                                                                                             | nenustatyta (būtina pateikti) |
| `REDIS_URL`                   | Ryšio eilutė, skirta užklausų dažnio ribotuvo / podėlio vidinei sistemai                                                                                                                                                                                                                                                                     | `redis://redis:6379`          |
| `REDIS_PORT`                  | Pagrindinio kompiuterio prievadas, skirtas įtrauktam Redis konteineriui                                                                                                                                                                                                                                                                      | `6379`                        |
| `REDIS_BIND_HOST`             | Pagrindinio kompiuterio sąsaja, kurioje skelbiamas įtraukto Redis konteinerio prievadas (grįžtamojo ryšio sąsaja, nebent pridėsite AUTH)                                                                                                                                                                                                     | `127.0.0.1`                   |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Pagrindinio kompiuterio kelias, prijungiamas prie `cli` profilio kaip `/workspace/omniroute` ir naudojamas savaiminio atnaujinimo procesams                                                                                                                                                                                                  | `.` (dabartinis katalogas)    |
| `OMNIROUTE_MEMORY_MB`         | Node vykdymo aplinkos kaupo riba, skirta autonominiam Docker serveriui; pakeičia pirmiau nurodytą numatytąją atvaizdo reikšmę. Programavimo agentams: `8192`+ (žr. [vykdymo aplinkos RAM](#runtime-ram-for-coding-agents)).                                                                                                                  | `1024`                        |
| `DASHBOARD_PORT` / `API_PORT` | Pakeičia atvertus prievadus, skirtus valdymo skydeliui (20128) ir API (20129)                                                                                                                                                                                                                                                                | `20128` / `20129`             |
| `APP_BIND_HOST`               | Pagrindinio kompiuterio sąsaja, kurioje docker-compose skelbia valdymo skydelio / API / tiesioginio WS prievadus. Kai `REQUIRE_API_KEY=false` (numatytoji reikšmė), `0.0.0.0` atveria anoniminį `/v1` tarpinį serverį LAN tinkle — išplėskite prieigą tik naudodami `REQUIRE_API_KEY=true` arba priešais esantį atvirkštinį tarpinį serverį. | `127.0.0.1`                   |
| `CLIPROXY_BIND_HOST`          | Pagrindinio kompiuterio sąsaja, kurioje docker-compose skelbia `cliproxyapi` pagalbinį konteinerį — jo duomenų tome saugomi teikėjo prisijungimo duomenys.                                                                                                                                                                                   | `127.0.0.1`                   |
| `OMNIROUTE_PLUGINS_DIR`       | Katalogas, kurį vykdymo aplinkos papildinių skaitytuvas tikrina ir į kurį diegia papildinius. Nustatykite jį, kai papildiniai prijungiami naudojant susietąjį prijungimą: numatytoji reikšmė priklauso nuo `HOME`, kurio atvaizdas nebūtinai eksportuoja.                                                                                    | `~/.omniroute/plugins`        |
| `OMNIROUTE_BASE_PATH`         | URL pokelis, kai programa publikuojama už atvirkštinio tarpinio serverio (pvz., `/omniroute`)                                                                                                                                                                                                                                                | _(tuščia = šaknis)_           |
| `NEXT_PUBLIC_BASE_URL`        | Viešoji naršyklės kilmė, įskaitant pokelį (pvz., `https://host/omniroute`)                                                                                                                                                                                                                                                                   | nenustatyta                   |
| `PROD_DASHBOARD_PORT`         | Pagrindinio kompiuterio valdymo skydelio prievadas, skirtas `docker-compose.prod.yml`                                                                                                                                                                                                                                                        | `20130`                       |
| `CLIPROXYAPI_PORT`            | Pagrindinio kompiuterio prievadas, skirtas `cliproxyapi` pagalbiniam konteineriui                                                                                                                                                                                                                                                            | `8317`                        |

## Atvirkštinis tarpinis serveris antriniame kelyje (Traefik / nginx)

Next.js `basePath` is compiled into the standalone bundle. OmniRoute records the baked value in a sentinel file at the app root (written during `npm run build`; read by `scripts/docker/ensure-docker-base-path.mjs`) and compares it with `OMNIROUTE_BASE_PATH` when the container starts. When they differ and the image was built for the domain root, the entrypoint rewrites the standalone manifests, the embedded `basePath`/`assetPrefix` literals (Next 16 renders SSR asset URLs from `assetPrefix` alone — the patcher mirrors the subpath into it), the baked `/_next/static` asset URLs (client-reference manifests, media imports, prerendered error pages) and the client `process.env` shim before `node dev/run-standalone.mjs` runs.

### Sukurti konstrukcija (rekomenduojama)

Nustatykite abu kintamuosius `.env`, tada sukurkite iš naujo, kad vaizdas ir vykdymo laikas atitiktų:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` persiunčia `OMNIROUTE_BASE_PATH` kaip Docker build-arg ir kaip vykdymo aplinkos kintamąjį.

### Iš anksto sukurtas šakninis vaizdas + vykdymo laikas

Paskelbti `cheaperinference/omniroute:*` vaizdai yra sukurti domeno šaknims. Vis tiek galite nustatyti `OMNIROUTE_BASE_PATH` vykdymo metu; konteineris vieną kartą užtaiso paketą paleidžiant. Susiekite jį su atitinkama viešąja kilme:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Sukonfigūruokite atvirkštinį tarpinį serverį, kad persiųstumėte** pilnas** išorinis kelias (nenuimkite priešdėlio). Traefik turėtų nukreipti `PathPrefix(`/omniroute `)` į konteinerį be `StripPrefix`, todėl Next.js gauna `/omniroute/...` ir aptarnauja išteklius iš `/omniroute/_next/...`.

Docker sveikatos patikrinimas tiria lengvą `/healthz` gyvavimo ciklo galinį tašką, prieš kurį yra aktyvus `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` lieka prieinamas human/dashboard diagnostikai; norėdami nukreipti konteinerį HEALTHCHECK atgal į jį (pavyzdžiui, kad būtų užtikrintas gilus sveikatos patikrinimas), nustatykite `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Tas kelias yra a** giliai** patikrinkite (DB + stebėjimo santrauka) — tinka retai Docker `HEALTHCHECK` jei vėl pasirinksite, bet** ne** Kubernetes `livenessProbe` intervalams.

Orkestrams („Kubernetes“, „Nomad“ ir kt.):

| Zondas          | Pirmenybė                                                                       | Venkite                                                              |
| --------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Gyvumas         | HTTP `GET /livez` arba TCP pagrindiniame prievade (`PORT`, numatytasis `20128`) | `/api/monitoring/health` kaip gyvumas                                |
| Pasirengimas    | HTTP `GET /healthz`                                                             | Trumpas skirtasis laikas, dėl kurio įvykių ciklas užimtas kaip miręs |
| Deep / blackbox | `/api/monitoring/health`                                                        | —                                                                    |

`/healthz` praneša apie proceso gyvavimo ciklą (`ok` / `starting` / `stopping`). `/livez` yra tik proceso gyvas (200, kai tvarkytojas gali paleisti; jis nelaukia, kol bus parengtas). Abu vis dar veikia toje pačioje Mazgo įvykių cikle kaip ir užklausų apdorojimas, todėl CPU susietas katalogas arba glaudinimo darbai gali ≠ jų —. Pirmenybę teikite TCP gyvumui, jei baigiasi HTTP zondų laikas. Visos zondo gairės: [Stebėjimo vadovas — Kubernetes zondo rekomendacijos](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute galima saugiai atskleisti naudojant Caddy automatinį SSL aprūpinimą. Įsitikinkite, kad jūsų domeno DNS A įrašas nurodo jūsų serverio IP.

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

„Caddy“ nustato standartines priešsrovinio sudėtinio rodinio persiuntimo antraštes. OmniRoute naudoja `NEXT_PUBLIC_BASE_URL` kaip kanoninę viešąją OAuth skambučių ir generuojamų viešųjų nuorodų pradžią; autentifikuotas prietaisų skydelio rašymas naudoja tos pačios kilmės užklausas ir su seansu susietą CSRF apsaugą. Įgalinkite `OMNIROUTE_TRUST_PROXY` tik išplėstiniams diegimams, kai tyčia norite, kad OmniRoute gautų viešąją kilmę iš patikimų persiųstų antraščių, o ne iš aiškios konfigūracijos.

## Cloudflare Quick Tunnel

Docker diegimų valdymo skydelyje, adresu `Dashboard → Endpoints`, galima vienu spustelėjimu įjungti **Cloudflare Quick Tunnel**. Pirmą kartą įjungus `cloudflared` atsisiunčiamas tik prireikus, paleidžiamas laikinas tunelis į dabartinį jūsų `/v1` galinį tašką, o sugeneruotas `https://*.trycloudflare.com/v1` URL rodomas tiesiai po įprastu viešuoju URL.

Galinių taškų tunelių skydelius (Cloudflare, Tailscale, ngrok) galima rodyti arba slėpti per `Settings → Appearance`, nekeičiant aktyvaus tunelio būsenos.

### Pastabos apie tunelius

- Quick Tunnel URL yra laikini ir pasikeičia po kiekvieno paleidimo iš naujo.
- Quick Tunnel nėra automatiškai atkuriami iš naujo paleidus OmniRoute arba konteinerį. Prireikus juos vėl įjunkite valdymo skydelyje.
- Valdomas diegimas šiuo metu palaiko Linux, macOS ir Windows `x64` / `arm64` platformose.
- Valdomi Quick Tunnel pagal numatytuosius nustatymus naudoja HTTP/2 perdavimo protokolą, kad ribotose konteinerių aplinkose būtų išvengta triukšmingų QUIC UDP buferio įspėjimų. Jei norite naudoti kitą perdavimo protokolą, nustatykite `CLOUDFLARED_PROTOCOL=quic` arba `auto`.
- Docker atvaizduose įtraukti sistemos šakniniai CA sertifikatai, kurie perduodami valdomam `cloudflared`, todėl išvengiama TLS pasitikėjimo klaidų, kai tunelis inicijuojamas konteineryje.
- Jei norite, kad OmniRoute naudotų esamą vykdomąjį failą, užuot jį atsisiuntęs, nustatykite `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`.

## Vaizdo žymos

| Vaizdas                      | Žyma     | Dydis               | Aprašymas                                                  |
| ---------------------------- | -------- | ------------------- | ---------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB suspaustas | Aukščiausias** paskelbta** stabilus SemVer (ne git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB suspaustas | Prisekite šios klasės GitOps žymą                          |

Tie patys vaizdai skelbiami trijose saugyklose su tomis pačiomis architektūrinėmis santraukomis: `cheaperinference/omniroute` (Docker Hub, pigesnių išvadų organizacija, nuo 3.8.53), `ghcr.io/cheaper-inference/omniroute` ir senoji `diegosouzapw/omniroute`, kuri saugo savo ištraukimo istoriją ir vis tiek gauna kiekvieną leidimą. Esami `diegosouzapw/omniroute` diegimai nuolat atnaujinami; pakeisti vaizdo pavadinimą yra neprivaloma. Toliau pateiktas `:next` / `:next-web` išankstinio leidimo kanalas skelbiamas tik `diegosouzapw/omniroute` ir GHCR.

Kelių platformų manifestas: `linux/amd64` + `linux/arm64` native („Apple Silicon“, AWS Graviton“, „Raspberry Pi“). Docker automatiškai parenka atitinkamą architektūrą; perduoti `--platform linux/amd64` jei reikia priverstinai AMD64 emuliaciją ARM pagrindiniuose kompiuteriuose.

<a id="release-channels"></a>

### Išleidimo kanalai

OmniRoute skelbia atskirus Docker kanalus, skirtus stabiliems leidimams, aktyviam leidimo šakos testavimui ir kūrimo versijoms.

| Kanalas                         | Šaltinis                                     | Kintamumas                              | Rekomenduojamas naudojimas                                                                                                           |
| ------------------------------- | -------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `:<version>` / `:<version>-web` | Signed/versioned išleidimas                  | Nekintama                               | Gamybos diegimas, pririšantis tikslų leidimą                                                                                         |
| `:latest` / `:latest-web`       | Aukščiausias** paskelbta** stabilus SemVer   | Kintama stabili rodyklė                 | Seka stabilius leidimus** po to** SemVer publikavimo darbas — daro** ne** sekti `main` arba neišleistus `release/v*` įsipareigojimus |
| `:next` / `:next-web`           | Dabartinis numatytasis `release/v*` filialas | Keičiamas išankstinio išleidimo rodyklė | Tikrinamos pataisos, kurios atsidūrė aktyvaus leidimo šakoje, bet dar nėra stabilios                                                 |
| `:main` / `:main-web`           | `main` filialas                              | Kintamos plėtros rodyklė                | Tik kūrimo ir integravimo testavimas                                                                                                 |

#### Interneto seansų teikėjai: `-web` vaizdai

Kiekvienas aukščiau pateiktas kanalas veikia kaip `-web` žyma (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), sukurta iš `runner-web` etapo — tas pats vaizdas, Playwright ir Chromium naršyklė. Paprastas vaizdas pristatomas** be** Chromas; `gemini-web`, `claude-web` ir `claude-turnstile` to reikia.

Gedimas atidėtas, o ne paleidimo laikas: tie teikėjai pateikia savo modelių sąrašą ir prietaisų skydelyje rodo, kad jie yra prijungti, o tik pirmoji užklausa nepavyksta

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Jei naudojate tuos teikėjus, ištraukite kanalo `-web` žymą, kurioje jau esate — niekas daugiau nesikeičia. Diegiant npm/CLI (nėra Docker vaizdo), atitinkama trūkstama dalis yra naršyklės dvejetainis failas: paleiskite `npx playwright install chromium` pagrindiniame kompiuteryje.

#### Naudojant išankstinio leidimo kanalą

`next` kanalas atkuriamas kiekvieną kartą paspaudus į dabartinę numatytąją `release/v*` šaką ir skelbiamas tiek AMD64, tiek ARM64. Senesnės priežiūros šakos negali jos perrašyti. Kanalas pateikia ištraukiamą vaizdą pataisymams, kurie susiliejo į aktyvaus leidimo šaką prieš išpjaunant kitą stabilią žymą.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Jei naudojate Docker Compose, nepaisykite vaizdo žymos, kurią naudoja pasirinktas profilis, tada patraukite ir iš naujo sukurkite paslaugą:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Saugumas ir atsukimas

`next` yra plaukiojantis išankstinio leidimo kanalas. Jis gali pasikeisti bet kuriuo paspaudus aktyvaus atleidimo šaką ir yra** nepalaikomas gamybiniam naudojimui** . Prisekite vaizdo santrauką vertindami konkrečią versiją:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Prieš bandydami sukurkite atsarginę OmniRoute duomenų apimties arba įrišimo būdu prijungtų duomenų katalogo kopiją. Norėdami atšaukti, atkurkite anksčiau naudotą stabilią versiją arba sutraukite ir iš naujo sukurkite sudėtinį rodinį:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Atleidimo šakos konstrukcija niekada negali perkelti `latest`; stabilią žymeklį gali reklamuoti tik tinkama stabili semantinė versija. `next` vaizdai išlaiko išleidimo vaizdo patikrinimą ir blokuoja KRITINIO pažeidžiamumo vartus.

**`latest` nėra valiutos garantija git.** Sujungti `main` arba aktyvios `release/v*` šakos pataisymai yra** ne** `:latest` kol bus paskelbtas stabilus SemVer vaizdas ir paskelbimo užduotis reklamuos `:latest` (tas pats santrauka kaip ir SemVer). Jei `latest` atrodo sustingęs, o GitHub jau rodo pataisymą, patraukite `:next`, kad patikrintumėte išleidimo šaką arba palaukite SemVer žymos.

| Tu nori                                                                    | Naudokite                                 |
| -------------------------------------------------------------------------- | ----------------------------------------- |
| GitOps / gamyba, kuri neturi dreifuoti                                     | Prisegti `:X.Y.Z` (arba vaizdo santrauką) |
| Stebėkite paskelbtas arklides ir sutikite su kiekvieno leidimo atnaujinimu | `:latest`                                 |
| Išbandyti neišleistus `release/v*` įsipareigojimus                         | `:next` (ne gamyba)                       |
| Išbandyk `main`                                                            | `:main` (ne gamyba)                       |

## Valdymo skydelio naujinimai Docker aplinkoje

Iš publikuoto atvaizdo paleistas konteineris negali pakeisti pats savęs. Kai OmniRoute aptinka, kad veikia
konteineryje (nėra `.git` darbinės kopijos ir tai nėra npm diegimas), pagrindinio valdymo skydelio naujinimo juostoje vietoje npm/git instrukcijų rodomas
pagrindiniame kompiuteryje vykdytinas nurodymas su kopijavimo mygtuku:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Paslaugos pavadinimas gaunamas iš `AUTO_UPDATE_SERVICE` (numatytoji reikšmė – `omniroute`, t. y. paslauga faile
`docker-compose.selfhost.yml`). `pull` atnaujina tik slankiąją žymą (`latest`, `next`); jei naudojama fiksuota
`:X.Y.Z` žyma, pirmiausia ją pakeiskite.

### Naujinimai vienu spustelėjimu naudojant pagrindinio kompiuterio aktyviklio failą

Kad funkcija **Naujinti dabar** veiktų neprijungus `/var/run/docker.sock` (tai konteineriui suteikia
root prieigą pagrindiniame kompiuteryje – žr. anksčiau pateiktą `cli` profilio įspėjimą), OmniRoute paslaugai nustatykite `DOCKER_UPDATE_TRIGGER_FILE`, o
pagrindiniame kompiuteryje paleiskite stebėjimo procesą:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Kelias turi būti `DATA_DIR` viduje (santykinės reikšmės interpretuojamos jo atžvilgiu); visi kiti keliai
atmetami. Tuomet funkcija **Naujinti dabar** į tą failą įrašo `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }`,
grąžina `202`, o valdymo skydelis periodiškai tikrina `/api/system/version`, kol paleidžiama nauja versija,
ir persikrauna. Šiuo režimu OmniRoute niekada nevykdo apvalkalo ar Docker komandų. Kaip ir atliekant bet kurį naujinimo
veiksmą, užklausa priimama tik iš loopback/LAN klientų.

Naudojant susietai prijungtą duomenų katalogą, pagrindiniame kompiuteryje gaunamas stabilus stebėtinas kelias. Pavyzdiniai `systemd` moduliai
(pakeiskite `/srv/omniroute` į katalogą, kuriame yra jūsų compose failas ir `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Stebėti OmniRoute valdymo skydelio naujinimo užklausas

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Atsisiųsti ir iš naujo sukurti OmniRoute konteinerį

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

Prieš atsisiųsdama paslauga pašalina užklausą, kad nesėkmingas vykdymas nesikartotų cikliškai. Jei
`DOCKER_UPDATE_TRIGGER_FILE` nenustatytas, valdymo skydelyje išlieka rankinių komandų eiga.

## Prieinamumas: numatytasis SQLite yra vienos replikos

Akcijų Docker / Kubernetes OmniRoute yra** vienas mazgas apdoroja + vieną SQLite rašytoją** . Didelis prieinamumas yra** nepalaikoma** toje topologijoje.

| Apribojimas                            | Pasekmė                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Viena kopija                           | Daryk** ne** padidinti atsargų diegimą nukreipdami kopijas į vieną SQLite failą. SQLite serializuoja rašymą, tačiau OmniRoute procesų vietos ribos ir talpyklos nėra suderintos, o atkūrus duomenų bazę gali likti kitas procesas, rašomas į seną failą. Tinklo tomuose, pvz. NFS arba CIFS, failas vis tiek gali būti sugadintas.       |
| Sukurti iš naujo / paleisti iš naujo   | **Visiškas išjungimas** SSE skrydžio metu, prietaisų skydelio seansų ir atminties būsenos. Kiekvienas prijungtas klientas nukrenta. Naujos užklausos tuščiame galutinio taško lange gauna atvirkštinį tarpinį serverį**`502 Bad Gateway: Unknown error`** , ne OmniRoute JSON — klientai negali to atskirti nuo teikėjo gedimo (#11015). |
| Tas pats įvykio ciklas kaip `/healthz` | Užimtas katalogas arba suspaudimo varnelė gali atidėti zondavimą. „Kubernetes“ sistemoje dėl trumpo veikimo skirtojo laiko kubeletas gali būti paleistas iš naujo** tik** replika.                                                                                                                                                       |

**Zondo matrica** (taip pat žr. [Kubernetes zondo rekomendacijas](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Zondas          | Tikslas                                                            | Nenaudoti                                                            |
| --------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Gyvumas         | TCP ant `PORT` (numatytasis `20128`) arba minkštas HTTP `/healthz` | `/api/monitoring/health`                                             |
| Pasirengimas    | HTTP `GET /healthz`                                                | Trumpas skirtasis laikas, dėl kurio įvykių ciklas užimtas kaip miręs |
| Giliai / žmonės | `/api/monitoring/health`                                           | Automatizuotas kubeleto gyvumas                                      |

**Atnaujinimai:** tikisi, kad kiekviena sesija sumažės. Jei galite, nusausinkite klientus; nėra atnaujinamo numatytojo SQLite atnaujinimo. Docker paleidimo politika iš naujo paleidžia konteinerį, kuris išeina. `HEALTHCHECK` ataskaitas teikiantis `unhealthy` pats savaime iš naujo nepaleidžia veikiančio sudėtinio rodinio.

Paruoštus aprašus ir vairo diagramą tiesiogiai `deploy/kubernetes/` ir `deploy/helm/omniroute/` — žr. [Kubernetes diegimo vadove](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

„Kubernetes“ fragmentas, skirtas a** viena kopija** (Reikia sukurti iš naujo; nekelkite `replicas` prieš vieną SQLite failą):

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

`preStop` sleep“ leidžia „kube“ atsisakyti paslaugų galinių taškų prieš SIGTERM.** naujas** eismas nustoja smogti mirštančiam procesui. Skrydžio metu `/v1/responses` SSE išleidžiamas iki `SHUTDOWN_TIMEOUT_MS` (numatytasis 30 s) pagal sunkiasvorių įleidimo nuomos sutartis (#11015). Naujos užklausos, kurios vis dar pasiekia procesą, gauna `503` + `Retry-After: 5`. Atkurti tuščio galinio taško tarpą, kol pakeitimas bus paruoštas, išlieka sunkiu gedimu — kuris yra SQLite topologija, o ne zondo klaidinga konfigūracija.

Išorinis Postgres / multi-writer HA yra** ne** dokumentais patvirtintas atsargų kelias. Jei jums reikia HA, pasilikite vieną kopiją arba paleiskite topologiją, kurią projektas išbandė ir dokumentavo atskirai. Postgres/MySQL darbas gyvena [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Iki to laiko vienintelis palaikomas būdas daugintis** didelis** `/v1/responses` talpa yra N nepriklausomų procesų (kitas skyrius), o ne `replicas > 1` viename tome.

## Padidinimas: N nepriklausomų procesų

### Codex token rotation nuosavybės teisė

Vienos Codex paskyros kopijos negali atskirai sunaudoti jos vienkartinio atnaujinimo prieigos rakto. Tais atvejais, kai naudojami tik sinchronizuoti kredencialai, nustatykite `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Palikite jį nenustatytą vieno sukimosi savininkui. Kiekvienam procesui vis tiek reikia savo `DATA_DIR`; ši parinktis nebendrina SQLite ir neteikia prieigos rakto sinchronizavimo ar paskirstyto užrakto.

Pasyvus egzempliorius perskaito ryšį, kai reikia atnaujinti, ir priima tik kitą, nepasibaigusį prieigos raktą. Kitu atveju atnaujinimas išjungiamas nenutrūkus ar neišaktyvinus ryšio arba neįskaičiuojant atnaujinimo pertraukiklio gedimo. Tikrosios tiekėjų autentifikavimo nesėkmės vis dar naudoja įprastą gedimų apskaitą, eksponentinį atšalimą ir įprastą kliento klaidą; paskyros išjungimas išlieka visam laikui. Sinchronizuokite savininko pasuktus prieigos raktus prieš pasibaigiant prieigos prieigos raktų galiojimo laikui (numatytasis aktyvus atnaujinimas yra penkios minutės) arba iš naujo importuokite Codex auth failą. Pasyvus importavimas saugo pateiktus prieigos raktus nepatvirtindamas jų prieigos rakto galutiniame taške. Rankinis dashboard/API atnaujinimas grąžina `409 refresh_disabled`; nauji OAuth prisijungimai nepakitę. Žr. [aplinkos nuorodą](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

„One Node“ procesas yra** viena V8 krūva** . Du persidengiantys ~ 3 MiB / ~ 750k žetonų kodavimo agentas `POST /v1/responses` (RTK + Caveman) nutraukia tą krūvą esant ~ 12 Gi (`FATAL ERROR: Reached heap limit`) ir gali OOM 16 Gi cgrupę. Žiūrėkite [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Tas matavimas yra a** atmintis-biudžetas** įspėjimas, o ne produktas hard-max iš dviejų vienu metu vykstančių ilgų `/v1/responses`. Sunkusis pokalbių priėmimas yra apribotas automatiškai gaunamu apdorojimo baitų biudžetu (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`), kurio dydis yra tas pats V8/cgroup lubos — nepaisydamas jo aukštyn (arba nustačius seną `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` užklausų skaičiaus ribą) jau tokio dydžio procese, vėl įvedamas nutraukimas. Maži pokalbiai, `/healthz`, `/v1/models` ir MCP yra** ne** toje kepure.

### Vienas procesas: daugiau nei du ilgi `/v1/responses`

A** sveikas** procesas (krūva žemiau `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, numatytasis `0.75`)** gali** paleiskite daugiau nei du ilgus `POST /v1/responses` vienu metu, kai viso proceso skrydžio baitų biudžete (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) dar yra vietos. Korpusai, esantys arba didesni už `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (numatytasis 256 KiB), nuomojami taip pat, kaip ir sudėtingos struktūros užklausos, ir naudoja tą patį [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` pabėgimą (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Dešimtys vienu metu veikiančių ilgų SSE klientų (operatoriams dažnai reikia 40–50) yra a** atmintis-biudžetas** klausimas — dydžio krūva + primary/headroom lizdai + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — nėra griežta „max 2“ produkto riba. Slėgio krūva vis tiek išsilieja su pakartotinai bandomu `503`, todėl #7849 negrįžta.

Į** dauginti krūvas** (nepriklausomos V8 senosios erdvės)** šiandien** :

| Daryk                                                                                                                                                 | Negalima                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Bėk** N containers/pods** , kiekvienas su savo** savo** `DATA_DIR` / tūris                                                                            | Nustatykite `replicas > 1` prieš vieną SQLite failą                                      |
| Didelio dydžio skrydžio metu + sveikas aukštis iš krūvos / skrydžio baito biudžeto; 1–2 yra konservatyvus #7849 numatytasis, o ne kieto produkto maks | Suteikite vienam procesui 8 × RAM ir neribotą skaičiavimo ribą                           |
| Pasirenkama: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` for** bendrų kvotų skaitikliai**                                                    | Laikykite Redis kaip bendrą SQLite — tai nėra                                            |
| Dubliuoti teikėjo paslaptis kiekviename egzemplioriuje (arba priimti suskirstytas informacijos suvestines)                                            | Tikėtis vienos informacijos suvestinės / vieno skambučių žurnalo visuose egzemplioriuose |
| Priekyje su bet kokiu apkrovos balansuotoju; Užtenka lipnios pagal API klavišą arba seansą                                                            | Reikalauti pardavėjo dydžio tarpinės programinės įrangos                                 |

Seanso ir paskyros giminingumas taip pat gali būti bendrinamas per Redis: kiekvienam procesui nustatykite `OMNIROUTE_SESSION_AFFINITY_STORE=redis` ir `REDIS_URL` su tuo pačiu `REDIS_KEY_PREFIX` ir teigiamu `sessionAffinityTtlMs` nustatymu. Smeigtukai išsprendžia maišos naudojimo paskyros tapatybes kiekvienam procesui tinkamam vietiniam ryšiui, todėl OAuth paskyrose su atitinkančiais tapatybės metaduomenimis nereikia turėti atitinkamo ryšio IDs. Žinomos paskyros tapatybės turi viršenybę prieš prieštaraujančią vietinę IDs kaiščio skiriamąją gebą ir apsaugotą iškeldinimą; įrašai be tapatybės (arba iškeldinami skambintojai be tapatybės) išlaiko seną ID apsaugą. Paskyroms be stabilios naudojimo tapatybės vis tiek reikia atitikti IDs. Redis klaidos arba skambučiai, viršijantys 100 ms, grįžta į vietinį SQLite. Kiekviena Redis affinity store apriboja neįvykdytas operacijas iki 8, apeina Redis iš karto, kai pilna, ir atlaisvina laiko tarpsnius tik tada, kai baigiasi pagrindinis darbas, o ne skambinančiojo termino pabaigoje. Per Redis nutrūkimą nėra bendros tiesos: kiekvienas egzempliorius grįžta į savo vietinį giminingumą, seansai gali būti pakartotinai prisegti vieną kartą ir egzemplioriai gali skirtis. Lipnumas vėl susilieja per Redis kai atsistato. Laukia skirtasis laikas, o ne išsiųstas EVAL, kuris gali nusileisti po atsarginės dalies. Maršruto rašymas lygina tikslią reikšmę, pastebėtą priimant sprendimą dėl nukreipimo, o ne naują mutacijos laiko skaitymą; pastebėtas praleidimas arba SQLite atsarginis stebėjimas palyginamas su neesančiu Redis klavišu. Pasenę kaiščiai pakeičiami vienu CAS, todėl pavėluota komanda negali pakeisti ar ištrinti naujesnio kito kaiščio. Redis nuskaito atomiškai grąžina reikšmę ir likusį serverį TTL; teigiamas PTTL (arba be galiojimo pabaigos) lemia gyvumą, o ne rašytojo JSON laiko žyma ar skaitytojo laikrodis. Vietos momentinės nuotraukos priskiria tą likusią TTL vietiniam terminui; esami JSON raktai išlieka įskaitomi, o jų neapdoroti baitai išsaugomi CAS. Redis yra vienintelis tiesos šaltinis, kol jis atsako. Patvirtinti bendrinami pakeitimai, palietimai ir ištrynimai pašalina vietinį įrašą, niekada jo neįdiekite ir neatnaujinkite. SQLite Redis kelyje turi tik šio egzemplioriaus atsarginius sprendimus dėl Redis klaidų, skirtojo laiko arba priėmimo prisotinimo, kaip ir anksčiau, apribota TTL. Trūksta vietinio PIN kodo vėlesnio gedimo metu kainuoja vieną naują pasirinkimą (vieną greitą talpyklos praleidimą), o ne neteisingą ar iškeltą paskyrą. Atmesti papildymai grąžina bendrinamą laimėtoją ir likusį TTL : įprasta atranka dar kartą patikrina susietą vietinį terminą ir naudoja vis dar gyvą tinkamą laimėtoją, paliečiant tos paskyros naudojimą ir registravimą be kito bendro rašymo. Jei jis nepasiekiamas, pasirinkus išlaikomas vietinis kandidatas, bendrai naudojamas PIN kodas paliekamas nepakeistas ir išsiunčiamas vienas derinimo pranešimas. Atmestas CAS nerašo SQLite; Redis klaidos, skirtasis laikas arba priėmimo prisotinimas taiko esamą vietinę operaciją. Jei išsiųstos mutacijos atsakymas gaunamas pasibaigus skirtajam laikui (priimta, atmesta arba klaida), sinchroninis tikslios serijinės vertės palyginimas ir ištrynimas pašalina tik baitui identišką skirtojo laiko atsarginę eilutę. Tarp šio palyginimo ir ištrynimo nereikia laukti; išsaugomas naujesnis gedimo raštas. Apsaugotas iškeldinimas pašalina nepavykusios paskyros vietinį PIN kodą, net jei Redis nuleistas, ir vėl išvalo jį patvirtinus bendrąjį iškeldinimą. Laukiama ankstesnių bendrinamų atsakymų negali atkurti iškeldinto vietinio PIN kodo, nes bendri pasisekimai niekada nerašo SQLite. Vėlesnis gedimo atsarginis atšaukimas gali atkurti paskyrą; vėliau priimtas bendras rašymas egzistuoja tik Redis. Redis misses nesikreipia į vietinę atsarginę būseną. Kai tvarkyklė išjungta, naujai pasirinkti kaiščiai išlaiko seną keturių laukų SQLite JSON formą; tik Redis maršrutizacija prideda maišos paskyros tapatybę. Iš anksto gauti kaiščiai dar kartą tikrinami pasibaigus jų galiojimo laikui. Redis ne nuomos pasirinkimas iš naujo nuskaito parduotuvę, tačiau planuojant sinchroninę nuomą vis tiek galima naudoti kaištį, iškeltą tarp išankstinio gavimo ir planavimo (priimtas geriausių pastangų langas). Nuomos įsipareigojimas negali pakeisti paskyrų po ilgalaikės pretenzijos: atmetus papildymą, jis išlaiko pretenziją tik tos užklausos kandidatą ir nepaliečia bendrinamo laimėtojo, todėl susitarimas tarp atvejų yra ribojamas šiuo keliu. Likusi lentelės dalis vis dar galioja: nebendrinamas kombinuotųjų seansų klampumas, vietiniai Codex posūkio kaiščiai, paskyros semaforai, blokavimai, išlaidų limitai, konfigūracija ar skambučių žurnalai.

Techninė įranga: vienu metu vienu metu esantis ilgas `/v1/responses` yra a** atmintis-biudžetas** klausimas (heap + inflight-byte / #10110). `N` nepriklausomas `DATA_DIR` s vis tiek daugina krūvas: pagrindinis RAM turi apimti `N × cgroup`, o ne „vieną 16 Gi pod su N = 8“. Niekada `replicas > 1` viename SQLite faile.

Sukurkite eskizą (dvi krūvos, du tomai — ne `deploy.replicas: 2`):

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

Proceso tankis (suspaudimas nuo HTTP izoliato) yra [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Vienas loginis klasteris bendroje patvarioje būsenoje yra [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini regioninės klaidos Docker viduje

Google AI Studio / Gemini API gali grąžinti HTTP 400 su FAILED_PRECONDITION ir `User location is not supported for the API use.` Sėkminga užklausa pagrindiniame kompiuteryje neįrodo, kad konteineris naudoja tą patį išvykimo maršrutą. DNS tvarka, IPv4/IPv6 ryšys, VPN maršrutas ir sukonfigūruoti tarpiniai serveriai gali skirtis. Patikrinkite [Google palaikomus regionus](https://ai.google.dev/gemini-api/docs/available-regions) ir tikrąjį ryšio maršrutą; Vien ši klaida nenustato blogo API rakto.

### Pirmenybę teikite konkretaus ryšio tarpiniam serveriui

Paveiktam Gemini ryšiui naudokite OmniRoute[tarpinio serverio konfigūraciją](../ops/PROXY_GUIDE.md#4-level-proxy-system), tada pakartokite** Bandomasis ryšys** ir mažas prašymas su tuo pačiu modeliu. Taip maršruto parinkimo pakeitimas bus taikomas šiam ryšiui. Patikrinkite, ar tarpinis serveris pasiekiamas iš konteinerio ir ar ryšys tikrai jį pasirenka. Maršruto pakeitimas negarantuoja regioninio tinkamumo prieš srovę.

### Palyginkite pagrindinio kompiuterio ir konteinerio tinklą

Lyginant autentifikuotus rezultatus, raktas, modelis ir užklausa turi būti identiški; Niekada į problemą neįklijuokite kredencialų, tarpinio serverio slaptažodžių ar pilnų įgaliojimų antraščių. Pirmiausia patikrinkite, kurias adresų šeimas siūlo OS solver, naudodami tą pačią komandą pagrindiniame kompiuteryje ir konteinerio viduje:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Pakeiskite `omniroute` į jūsų vykdomą paslaugą (pvz., `omniroute-web`). Šios komandos spausdina adresų šeimas be kredencialų arba IP adresų. Grąžintas `6` rodo tik IPv6 DNS rezultatą: taip** ne** įrodyti tinkamą IPv6 maršrutą arba API prieigą. Ten, kur įdiegtas `curl`, palyginkite `curl -4 -I https://generativelanguage.googleapis.com` su `curl -6 -I https://generativelanguage.googleapis.com` abiejose aplinkose. HTTP atsakymas įrodo šio zondo ryšį, net jei tai neautentizuota klaida; Tik autentifikuoto modelio užklausa tikrina Gemini tinkamumą.

### Alternatyva prieglobos lygyje: veikianti IPv6 ir sprendiklio politika

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) reporteris atkūrė prieigą prie savo aplinkos, įjungdamas konteinerį IPv6 ir pakeisdamas „glibc“ adreso pasirinkimą. Laikykite tai kaip su aplinka susijusią alternatyvą. Patvirtinkite veikiančio pagrindinio kompiuterio IPv6, konteinerio egress/routing ir ugniasienės taisykles prieš koreguodami sprendiklio nuostatas. Pats privatus ULA adresas nesukuria viešojo IPv6 ryšio.

Paslaugoms, kurios jau prijungtos prie numatytojo „Compose“ tinklo, šis fragmentas įgalina IPv6 tame tinkle; išlaikyti likusią paslaugą, prievadus, apimtis ir konfigūraciją:

```yaml
networks:
  default:
    enable_ipv6: true
```

Pavadintam tinklui įjunkite jį tinkle, prie kurio paslauga iš tikrųjų prisijungia. Docker gali skirti ULA potinklį; pasirinkite aiškų, nepersidengiantį potinklį tik tada, kai to reikia jūsų tinklui. Žr. [Docker IPv6 tinklo kūrimas](https://docs.docker.com/engine/daemon/ipv6/) ir [tinklo kūrimo parinktis](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Ant a** glibc pagrindu sukurtas vaizdas** , `/etc/gai.conf` gali pakeisti adreso pasirinkimą. Dabartinė saugykla Dockerfile naudoja Debian; pasirinktiniai musliniai vaizdai neturi šio mechanizmo. Pateiktas koregavimas pakeičia ULA etiketę iš `label fc00::/7 6` į `label fc00::/7 1`. Pradėkite nuo visos vaizdo strategijos lentelės ir išsaugokite kitus jo įrašus: pridėjus `label` arba `precedence` įrašą, ši numatytoji lentelė pakeičiama, todėl failo, kuriame yra tik pakeista eilutė, nepakanka. [Glibc konfigūracijos nuoroda](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumentuoja tą semantiką. Prijunkite peržiūrėtą failą tik skaitymui `/etc/gai.conf` ir iš naujo sukurkite paslaugą, kad ją pritaikytumėte.

Tai pakeičia OS adreso pasirinkimą** visas išeinantis srautas tame konteineryje** . Tai neverčia kiekvienos programos pasirinkti IPv6: mazgo DNS tvarka ir ryšio pasirinkimas taip pat svarbūs. Visų pirma, `--dns-result-order=ipv4first` teikia pirmenybę IPv4 ir nėra vaistas nuo IPv4-only gedimo. Žr. [mazgo DNS užsakymas](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Pakeitę pagrindinio kompiuterio lygį iš naujo išbandykite Gemini ir kitus savo teikėjus. Norėdami atšaukti, pašalinkite pasirinktinį `gai.conf` laikiklį, atkurkite ankstesnę tinklo konfigūraciją ir per priežiūros langą iš naujo sukurkite paveiktą service/network. Tinklo atkūrimas gali nutraukti kitus prie jo prijungtus konteinerius; neištrinkite nuolatinio duomenų kiekio.

## Svarbios pastabos

- **SQLite WAL režimas:** reikia leisti `docker stop` komandai užbaigti darbą, kad OmniRoute galėtų įrašyti naujausius pakeitimus atgal į `storage.sqlite` per kontrolinio taško operaciją. Pridėtuose Compose failuose jau nustatytas 40 s sustabdymo atidėjimo laikotarpis. Jei paleidžiate atvaizdą tiesiogiai, išlaikykite `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** nustatykite į `true`, jei įprastos / prieš rašymą atliekamos atsarginės kopijos tvarkomos išoriškai. Esamos duomenų bazės perkėlimams vis tiek reikia atskiros patvarios saugos momentinės kopijos ir masinio perkėlimo apsaugos.
- **Duomenų išlaikymas:** visada prijunkite tomą prie `/app/data`, kad duomenų bazė, raktai ir konfigūracijos išliktų konteinerį paleidus iš naujo.
- **Prievado konfigūracija:** perrašykite aplinkos kintamąjį `PORT`, kad pakeistumėte numatytąjį `20128` prievadą.

## Taip pat žr.

- [VM diegimo vadovas](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare sąranka
- [Fly.io diegimo vadovas](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — diegimas į Fly.io
- [Aplinkos konfigūracija](../reference/ENVIRONMENT.md) — išsami `.env` nuoroda
