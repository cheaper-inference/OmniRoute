# 🐳 Docker Guide — OmniRoute (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Täydellinen Docker-käyttöönoton viiteopas. Pika-aloitusohjeet ovat [README-tiedoston Docker-osiossa](../README.md#-docker).

## Sisällysluettelo

- [Pikajuoksu](#quick-run)
- [Ympäristötiedoston kanssa](#with-environment-file)
- [Docker Kirjoita](#docker-compose)
- [Käytettävissä olevat profiilit](#available-profiles)
- [Säiliön kovettuminen](#container-hardening)
- [Isäntä- CLI työkalujen määrittäminen, kun OmniRoute toimii Docker ssä](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sivuvaunu](#redis-sidecar)
- [Qdrant Sivuvaunu](#qdrant-sidecar)
- [Tuotanto Säveltää](#production-compose)
- [Dockerfile-vaiheet](#dockerfile-stages)
- [Kriittiset ympäristömuuttujat](#critical-environment-variables)
- [Docker Säveltä Caddyn kanssa (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Quick Tunnel](#cloudflare-quick-tunnel)
- [Kuvatunnisteet](#image-tags)
- [Kojelaudan päivitykset Docker](#dashboard-updates-in-docker)
- [Saatavuus: oletus SQLite on yksikopio](#availability-default-sqlite-is-single-replica)
- [Gemini alueellisia virheitä Docker sisällä](#gemini-regional-errors-inside-docker)
- [Tärkeitä huomautuksia](#important-notes)

---

## Pikajuoksu

> **Itseisäntä yhdessä komennossa?** Katso [Self-Host Guide](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (julkaistu kuva + Redis, vain silmukka, ei profiilivalintaa). Alla oleva Quick Run on yhden säilön polku käyttäjille, jotka jo suorittavat Redis muualla.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Ympäristötiedoston kanssa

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
# Perusprofiili (ei CLI-työkaluja)
docker compose --profile base up -d

# CLI-profiili (Claude Code, Codex ja OpenClaw sisäänrakennettuina)
docker compose --profile cli up -d

# Isäntäprofiili (ensisijaisesti Linuxille; liittää isäntäjärjestelmän CLI-binäärit vain luku -tilassa)
docker compose --profile host up -d

# Verkkoprofiili (Chromium/Playwright verkkoistuntoja käyttäville palveluntarjoajille)
docker compose --profile web up -d

# Yhdistä CLI ja CLIProxyAPI-sivukontti
docker compose --profile cli --profile cliproxyapi up -d
```

## Käytettävissä olevat profiilit

OmniRoute sisältää Compose-profiilit yleisimpiä käyttöönottotapoja varten. Valitse ympäristöösi sopiva profiili.

| Profiili        | Palvelu          | Käyttötilanne                                                                                                                                                                  | Komento                                      |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `base` (oletus) | `omniroute-base` | Graafisetta käyttöliittymää käyttämätön palvelin / minimaalinen ajoympäristö, ei sisällytettyjä palveluntarjoajien CLI-työkaluja                                               | `docker compose --profile base up -d`        |
| `cli`           | `omniroute-cli`  | Agenttipohjaiset työnkulut, jotka kutsuvat komentoja `omniroute providers/setup/doctor` ja sisällytettyjä CLI-työkaluja (Codex, Claude Code, Droid, OpenClaw)                  | `docker compose --profile cli up -d`         |
| `host`          | `omniroute-host` | Linux-isännät, jotka haluavat `network_mode`-tyyppisen pääsyn isännän CLI-työkaluihin liittämällä `~/.local/bin`-, `~/.codex`-, `~/.claude`-hakemistot jne. vain luku -tilassa | `docker compose --profile host up -d`        |
| `cliproxyapi`   | `cliproxyapi`    | Suorita [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)-sivukontti portissa `8317` ylätason CLI-välitystä varten                                                   | `docker compose --profile cliproxyapi up -d` |
| `web`           | `omniroute-web`  | Selainta tarvitsevat verkkoistuntopalveluntarjoajat: `gemini-web`, `claude-web`, `claude-turnstile` (koostaa `runner-web`-vaiheen, Chromium sisältyy)                          | `docker compose --profile web up -d`         |

> Useita profiileja voi yhdistää: `docker compose --profile cli --profile cliproxyapi up -d`.

## Säiliön kovettuminen

`docker-compose.yml` : `base`, `web`, `cli` ja `host` -sovelluspalvelut käyttävät `cap_drop: [ALL]` ja `no-new-privileges:true` -suojausvaihtoehtoa. Kuva toimii ei-root-käyttäjänä `node` ja kuuntelee korkeita portteja, joten se ei tarvitse Linux -ominaisuuksia. Suojausvaihtoehto estää prosesseja saamasta oikeuksia setuid-binäärien kautta.

Vain `cli` profiili kiinnittää automaattisen päivityksen Docker -liittimen. Katso kohta [Escape Hatch: määritä säilön oma CLIs](#escape-hatch-configure-the-containers-own-clis-use-sparingly) tietoturvavaikutuksista.

Päätiedostojärjestelmä pysyy oletusarvoisesti kirjoitettavana. `cli` profiili kirjoittaa CLI -määritykset ja välimuistit säilön kotihakemistoon, `web` profiili tallentaa Chromium-istunnon tilan ja Next.js ajoaika voi kirjoittaa välimuistia `/app/data` ulkopuolelle.

Jos haluat kokeilla vain luku -tilassa olevaa juuritiedostojärjestelmää `base` profiililla, tallenna tämä nimellä `docker-compose.override.yml` kohdan `docker-compose.yml` viereen. Compose lukee ohituksen automaattisesti.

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

Nykyinen `/app/data` kiinnitys pysyy kirjoitettavana. Testaa työkuormasi ennen kuin käytät tätä ohitusta tuotannossa, koska se saattaa joutua kirjoittamaan muille poluille.

## Isäntä- CLI työkalujen määrittäminen, kun OmniRoute toimii Docker ssä

`omniroute setup-codex`, `setup-claude`, `config set <tool>` ja kojelauta** Tallenna konfiguraatio** painiketta kaikki kirjoittaa tiedostot, kuten `~/.codex/*.config.toml`. Nämä polut tarkoittavat vain jotain koneessa, jossa CLI todella kulkee. Suorita ne säiliön sisällä ja kirjoitus laskeutuu säilön omaan kotiin (`/home/node` — kuva toimii `USER node`), jossa mikään isäntä CLI ei koskaan lue sitä ja missä se hylätään heti, kun säilö luodaan uudelleen.

OmniRoute havaitsee tämän ja kieltäytyy kirjoittamasta ohjeilla sen sijaan, että raportoiisi onnistumisesta, jota et voi käyttää: CLI poistuu kentästä `2` ja API vastaa `422` :llä `containerEphemeralTarget: true`.

### Suositus: suorita CLI isännässä, OmniRoute Docker:ssä

Säiliö palvelee API; CLI määrittää isäntätyökalusi.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Tämä on oikea valinta, kun Codex, Claude Code, Cursor tai vastaava toimii kannettavassasi — joka on tavallinen asennus.

### Vaihtoehto: liitä isäntäasetushakemistot (`host` profiili)

Jos haluat säilön itse kirjoittavan isäntäkokoonpanosi, liitä hakemistot sisään ja osoita `CLI_CONFIG_HOME` asennusjuureen. `host` profiili tekee jo tämän:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Sidosliitos tekee polusta luotettavan: OmniRoute lukee `/proc/self/mountinfo` ja sallii kirjoituksen liitettyihin polkuihin (ja hakemistoihin, joiden lapset ovat liitettyjä polkuja, mikä on täsmälleen yllä oleva `/host-home` muoto), mutta silti kieltäytyy liittämättömistä.

### Escape Hatch: määritä säilön oma CLIs (käytä säästeliäästi)

Kun CLIs todella elää säiliön sisällä ( `cli` profiili), kirjoitus on tarkoituksellista. Välitä `--allow-container-write` mille tahansa `setup-*`-komennolle tai aseta `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` palvelimelle. Kirjoitus jatkuu varoituksella, että se ei selviä säilöstä.

> **Turvavaroitus — `cli` profiili + `docker.sock` kiinnitys.** `cli`-profiili sitoo `/var/run/docker.sock`, jotta säilön sisäinen automaattinen päivitysohjelma voi luoda pinon uudelleen isäntädaemonista (`src/lib/system/autoUpdate.ts` etsii kyseistä liitäntää ja ohittaa Docker-polun, kun sitä ei ole). Tuo pistorasia on** isäntä-juuren luottamusraja** : kaikki, mikä voi saavuttaa sen, ajaa isäntä Docker-daemonia pääkäyttäjänä —, joka voi luoda, tarkastaa, pysäyttää ja poistaa minkä tahansa kontin isännässä. Vaikutukset:
>
> 1. **Älä koskaan altista `cli`-profiilin porttia verkkoon.** Julkaise se `127.0.0.1` ssä (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — LAN-yhteydellä saavutettava `cli` profiili muuttaa minkä tahansa kojelautatason RCE täydelliseksi isäntäkompromissiksi. 2.** Älä sido ylimääräisiä isäntähakemistoja `cli` profiiliin.** Docker-kanta ja muut liitännät antavat säiliön täyden read/write tiedostojärjestelmällesi ja isäntäkokoonpanollesi. Jos tarvitset työkalun nähdäksesi projektin, suorita se paikallisesti CLI binaarisella — älä liitä sitä `cli` säiliöön.
>
> Jos et tarvitse säilön sisäistä automaattista päivitystä, jätä `cli` profiili pois päältä (`COMPOSE_PROFILES=core,redis` tai lyhyempi). Muut profiilit eivät kiinnitä Docker liitäntää.
>
> Katso `docs/security/MITM-TPROXY-DECRYPT.md` (git; ei ole käännetty `/docs` ksi) liittyvää uhkamallia MITM ympärille ja `docs/security/SUPPLY_CHAIN.md` binaarista alkuperäketjua `codex`/`claude-code`/`droid`/`openclaw`.

## Redis-sivuvaunu

OmniRoute käyttää Redisiä hajautetun nopeusrajoittimen ja jaetun välimuistin taustajärjestelmänä. `redis`-palvelu on **aina määritetty** tiedostossa `docker-compose.yml` (sillä ei ole profiilirajoitusta), ja se käynnistyy minkä tahansa muun profiilin rinnalla.

| Tieto                  | Arvo                                       |
| ---------------------- | ------------------------------------------ |
| Levykuva               | `redis:7-alpine`                           |
| Säilön nimi            | `omniroute-redis`                          |
| Sisäinen portti        | `6379`                                     |
| Isäntäportti (ohitus)  | `REDIS_PORT` (oletuksena `6379`)           |
| Isäntäsidonta (ohitus) | `REDIS_BIND_HOST` (oletuksena `127.0.0.1`) |
| Taltio                 | `omniroute-redis-data` → `/data`           |
| Terveystarkistus       | `redis-cli ping` (10 s:n välein)           |

Liittyvät ympäristömuuttujat:

- `REDIS_URL` — sovellukseen syötettävä yhteysmerkkijono (oletuksena `redis://redis:6379`).
- `REDIS_PORT` — Redis-säilön isäntäpuolen porttimääritys.
- `REDIS_BIND_HOST` — isäntäverkkoliitäntä, jossa portti julkaistaan. Oletuksena `127.0.0.1`.

> **Miksi oletuksena loopback:** sivuvaunu suoritetaan ilman `requirepass`-asetusta, ja sovellussäilöt
> käyttävät sitä compose-verkon kautta (`redis:6379`) — julkaistu portti on tarkoitettu
> vain isäntäpuolen työkaluille (`redis-cli`, paikallinen `npm run dev`). Julkaiseminen osoitteessa
> `0.0.0.0` altistaisi todentamattoman Redis-palvelimen kaikille lähiverkkosi laitteille. Jos asetat
> `REDIS_BIND_HOST=0.0.0.0`, lisää myös `--requirepass` palvelun `command:`-määritykseen.

**Redisin poistamista käytöstä** ei suositella (nopeusrajoitin siirtyy käyttämään heikompaa muistinsisäistä vararatkaisua). Jos se on välttämätöntä, poista `redis:`-palvelulohko tiedostosta `docker-compose.yml`, kommentoi se pois tai skaalaa palvelu nollaan:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sivuvaunu

`memory` profiili käyttää Qdrant tä valinnaisena vektorivarastona. Katso [Muistijärjestelmä](../frameworks/MEMORY.md), milloin sitä käytetään.

Uusi asennus ei vaadi ylimääräistä vaihetta: `docker compose --profile memory up -d` luo tyhjän taltion.

### Nykyisen Qdrant-taltion päivittäminen

Qdrant ei tue sivuversioiden ohittamista yhdessä solmussa: jokainen aloitus siirtää tallennustilan edellisestä sivuversiosta. Nykyisen kuvan käynnistäminen vanhemmalla taltiolla voi pysähtyä käynnistyksen yhteydessä `Failed to read segment state` llä. Astu `omniroute-qdrant-data`-taltio läpi kunkin molliversion viimeisimmän korjaustiedoston läpi ennen kuin aloitat uuden kirjoitustiedoston.

1. Pysäytä sivuvaunu ja tallenna kopio asemasta nykyiseen hakemistoon:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Käynnistä jokainen versio kerran järjestyksessä. Silmukka pysähtyy ensimmäiseen versioon, joka ei käynnisty tai ole valmis:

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

3. Käynnistä sivuvaunu uudelleen: `docker compose --profile memory up -d`.

Ohita versiot, joilla äänenvoimakkuus on jo käynnissä. OmniRoute v3.8.55 ja aikaisemmin toimitettu Qdrant v1.12.4 ja v3.8.56 toimitettu v1.17.1; silmukka alkaa versiosta 1.17.1, koska se avaa v1.12.4:n kirjoittaman tallennustilan.

Jos jokin vaihe epäonnistuu, poista `qdrant-upgrade` säiliö ja palauta `qdrant-storage.tgz` taltioon ennen kuin yrität uudelleen. OmniRoute jatkaa toimintaansa sillä välin: haku palautuu paikalliseen kauppaan, kun Qdrant ei ole tavoitettavissa.

## Tuotanto Säveltää

Käytä `docker-compose.prod.yml` eristetyn tuotannon tilannekuvan saamiseksi kehittäjän rinnalla.

| Yksityiskohta           | Arvo                                                                                |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Tiedosto                | `docker-compose.prod.yml`                                                           |
| Kojelaudan oletusportti | `PROD_DASHBOARD_PORT=20130` (kartoitettu sisäiseen `${DASHBOARD_PORT:-20128}`:hen)  |
| Oletus API portti       | `PROD_API_PORT=20131`                                                               |
| Kuva                    | `omniroute:prod` (rakennettu `runner-cli` kohteesta)                                |
| Redis kontti            | `omniroute-redis-prod` (`redis:8.8.6`, omistettu `redis-prod-data` tilavuus)        |
| Tietojen määrä          | `omniroute-prod-data` (nimeltään, säilyi läpi uusintojen)                           |
| Terveystarkastukset     | `node healthcheck.mjs` + `redis-cli ping`, `depends_on` aidatulla Redis terveydellä |

Käyttöohjeet:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Tuotantopino toimii rinnakkain kehitystyön kanssa (eri säilön nimet, portit ja volyymit), joten voit jatkaa iterointia paikallisesti tuotannon jatkuessa.

## Dockerfile-vaiheet

Arkisto toimittaa monivaiheisen Docker-tiedoston (`Dockerfile`). Neljä vaihetta on esillä; Valitse oikea `target` käyttötapauksiisi.

| Vaihe         | Peruskuva             | Tarkoitus                                                                                                                                                                                                                                                                                     |
| ------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Asentaa deps:n (`npm ci --legacy-peer-deps`) ja suorittaa `npm run build` (Turbopack oletuksena — katso rakennusaikaresurssit alla)                                                                                                                                                           |
| `runner-base` | `node:26-trixie-slim` | Tuotannon suoritusaika erillisellä Next.js lähdöllä.** Ei palveluntarjoajan CLIs pakettia.**                                                                                                                                                                                                  |
| `runner-cli`  | `runner-base`         | Lisää `git`, `docker.io`, `docker-compose` ja globaalin CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Valitse tämä agenttityönkulkua varten.**                                                                                                                   |
| `runner-web`  | `runner-base`         | Lisää Playwright + Chromium-selaimen (`--with-deps`) verkkoistuntojen tarjoajille: `gemini-web`, `claude-web`, `claude-turnstile`.** Valitse tämä, kun käytät näitä palveluntarjoajia** — tavallinen kuva epäonnistuu pyynnöstä ilman sitä (katso `-web` huomautus kohdassa Julkaisukanavat). |

Luo tietty kohde manuaalisesti:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Karkaistu (DHI) variantti

`Dockerfile.hardened` on valinnainen imago vain välityspalvelinkäyttöön. Se kopioi OmniRoute-sovelluksen `runner-base`-kuvasta tiivistettyyn Docker Hardened Images (DHI) -solmun suoritustilaan ja toimii nimellä UID/GID `1000:1000`. Variantilla ei ole vielä julkaistua tunnistetta. Rakenna se paikallisesti kirjautuessasi sisään `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Suoritusaika toimitetaan ilman komentotulkkia, npm:tä, libsecretiä tai niputettua palveluntarjoajaa CLIs. Ominaisuudet, jotka käynnistävät CLIs, asentavat sulautettuja palveluita npm:n kautta, lukevat Linux-avainnipun libsecretin kautta tai suorittavat komentoja `sh` kautta, eivät ole käytettävissä. Päivitä kuva rakentamalla ja asentamalla se uudelleen isännästä. Kojelauta ei voi päivittää sitä paikalleen. Kuva ohittaa `check-permissions.sh`, joten se ei varoita kirjoittamattomasta tietomäärästä tai käytä ajonaikaisia peruspolun muutoksia.

### Rakennusaikaresurssit

Kolme rakennusargumenttia hallitsee `builder` lavan hintaa. Ne ovat vain rakennusaikaisia. — `OMNIROUTE_MEMORY_MB` (alla) on erillinen ajonaikainen nuppi.

| Rakenna arg                 | Oletus | Vaikutus                                                                                              |
| --------------------------- | ------ | ----------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0` rakentaa verkkopaketin avulla: pienempi huippumuisti, hitaampi. `1` valitsee Turbopack:n.         |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | V8 kasan katto (`--max-old-space-size`) syntyneelle `next build`: lle .                               |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | Syötteet `CIRCLE_NODE_TOTAL`; Seuraavaksi johdetaan `workers = N - 1` sivutietojen keräämistä varten. |

`OMNIROUTE_BUILD_WORKERS` on se, joka kasvattaa suuren rakentajan varassa ja joka epäilee, kun rajoitettu rakenne kuolee** jälkeen** `✓ Compiled successfully`. Jokainen sivutietotyöntekijä on oma prosessinsa, samoin kuin emo- `next build` itse; elävä VPS-toisto (ongelma #7518) mittasi kunkin prosessin huipun RSS arvolla ~ 4,5 GB riippumatta `NODE_OPTIONS`-keon lipusta (Turbopack kääntää native/Rust muistiin V8-keon ulkopuolella). Oletusarvo `2` (→ 1 työntekijä, yhteensä 2 prosessia) on mitoitettu julkaisuputken käyttämille 16 GB / 4 vCPU GitHub-isännöidylle juoksijalle. Kohdassa `8` (→ 7 työntekijää) tuon juoksijan muisti loppui ja buildkit epäonnistui vaiheessa `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 työntekijää) ei vieläkään sopinut, kun prosessikohtainen RSS mitattiin suoraan päätelmien sijaan. `tests/unit/docker-build-memory-budget.test.ts` suorittaa aritmeettisen laskennan mitattua lukua vastaan ja epäonnistuu, jos jompikumpi nuppi kasvaa juoksijan ulkopuolelle.

Turbopack kokoaa alkuperäiseen ruosteen muistiin, joka elää** ulkopuolella** V8-kasa, joten `OMNIROUTE_BUILD_MEMORY_MB` ei sido sitä. Isännässä, jossa on muistikatto OOM killer SIGKILLed kooppaa ilman virhetekstiä. — se yksinkertaisesti pysähtyy `Creating an optimized production build` puoliväliin, mikä on pikemminkin jumittua kuin muistin loppumista. Tästä syystä `Dockerfile` on oletuksena webpack (`OMNIROUTE_USE_TURBOPACK=0`), toisin kuin `npm run dev` / `npm run build`, jossa Turbopack on oletuskoodi: paljas `docker build .`, jossa ei ole koontiargeja (mitä Railway ja muut yhden napsautuksen isännät suorittavat) ei saa kuolla hiljaa muistirajoitteisessa rakentajassa. Julkaistut kuvat ohittavat jo `OMNIROUTE_USE_TURBOPACK=0` nimenomaisesti `docker-publish.yml` ssä. Rakennustyökalussa, jossa on runsaasti RAM, valitse Turbopack nopeampaa rakentamista varten:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` on käytössä, joten `next build` suorittaa ylätason** ja** työntekijäprosessi ja jokainen kunnioittaa `OMNIROUTE_BUILD_MEMORY_MB` erikseen. Kokoa säiliön katto noin kaksinkertaiseksi, ei kerran.

Tästä puusta mitattuna (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler       | Kontin katto   | Tulos                         |
| ------------- | -------------- | ----------------------------- |
| Turbopack     | 8 GiB / 16 GiB | OOM tappoi molemmissa, hiljaa |
| verkkopaketti | 8 GiB          | rakentaa työntekijä SIGKILLed |
| verkkopaketti | 12 GiB         | onnistui, huippu oli 11,1 GiB |

### Ajonaikaiset oletusasetukset

`runner-base`:n viemät oletukset: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Muistin käyttäytyminen Docker:

- Kuva asettaa `OMNIROUTE_MEMORY_MB=1024` ja johtaa `NODE_OPTIONS=--max-old-space-size=1024` siitä.
- Varsinaisen palvelinprosessin käynnistää erillinen käynnistysohjelma, joka lukee `OMNIROUTE_MEMORY_MB` ja liittää `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Solmu käyttää viimeistä toistettua `--max-old-space-size` arvoa, joten `OMNIROUTE_MEMORY_MB`-asetus ohjaa tehollista Docker-keon rajaa.
- Koska kuva määrittää sen aina, kantoraketin oma RAM-kalibroitu varatoiminto ei ole koskaan voimassa Docker-kohdassa. Nosta sitä nimenomaisesti työmäärän mukaan (taulukko alla). `2048` on edelleen liian pieni koodausagentille `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Ajonaikainen RAM koodausagenteille

Oletusarvo 1 GiB Docker on dashboard/light-chat lattia, ei tuotantokoko. Pitkät `POST /v1/responses` kappaleet (satoja viestejä, kymmeniä työkaluja) säilyttävät useita muistissa olevia kuvaajia pakkauksen aikana. Kaksi päällekkäistä ~ 3 MiB / ~ 750k-token -pyyntöä on keskeyttänyt V8:n** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) ja osui myös 16 GiB cgroup OOM. Katso [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Koko** cgroup `--memory` kasan yläpuolella** — alkuperäiset puskurit, SQLite ja pakkausvälituotteet ovat V8:n ulkopuolella.

| Työmäärä                                | `OMNIROUTE_MEMORY_MB`     | Säiliö / cryhmä       | Huomautuksia                                                                                             |
| --------------------------------------- | ------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------- |
| Kojelauta, yksi kevyt keskustelu        | `1024` (kuvan oletusarvo) | ≥2 GiB                |                                                                                                          |
| Yksi koodausagentti (Claude/Codex/Grok) | `8192`                    | ≥10 GiB               | Tyypillinen yhden istunnon `/v1/responses`                                                               |
| Kaksi yhtä aikaa pitkää `/v1/responses` | `10240`–`12288`           | ≥12–16 GiB            | Mitattu V8-katkos ~ 12 GiB-kasalla                                                                       |
| Kolme + yhtä aikaa pitkää kontekstia    | älä käytä yhtä prosessia  | serialize / lisää RAM | Raskaan sarjan oletuspääsy on 1 lennon aikana; sen nostaminen ilman RAM ottaa abortin uudelleen käyttöön |

`omniroute serve` paljaalla metallilla kalibroi ~ 35 % RAM (puristettu `[512, 4096]`), kun `OMNIROUTE_MEMORY_MB` on** pois päältä** . Docker asettaa aina `1024`, joten kalibrointi ei koskaan suorita virallisessa kuvassa.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Kriittiset ympäristömuuttujat

Tiedostossa [ENVIRONMENT.md](../reference/ENVIRONMENT.md) dokumentoitujen oletusarvojen lisäksi seuraavat muuttujat ovat tärkeimpiä Docker-ympäristössä:

| Muuttuja                      | Tarkoitus                                                                                                                                                                                                                                                                                                             | Oletusarvo                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket-sillan jaettu salaisuus. **Pakollinen tuotannossa** — aseta arvoksi vahva satunnainen merkkijono.                                                                                                                                                                                                           | ei asetettu (on annettava) |
| `REDIS_URL`                   | Nopeusrajoittimen / välimuistin taustajärjestelmän yhteysmerkkijono                                                                                                                                                                                                                                                   | `redis://redis:6379`       |
| `REDIS_PORT`                  | Isäntäpuolen portti mukana toimitetulle Redis-säilölle                                                                                                                                                                                                                                                                | `6379`                     |
| `REDIS_BIND_HOST`             | Isäntärajapinta, jossa mukana toimitetun Redis-säilön portti julkaistaan (loopback, ellet lisää AUTH-todennusta)                                                                                                                                                                                                      | `127.0.0.1`                |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Isäntäpolku, joka liitetään `cli`-profiilissa polkuun `/workspace/omniroute` itsepäivityksen työnkulkuja varten                                                                                                                                                                                                       | `.` (nykyinen hakemisto)   |
| `OMNIROUTE_MEMORY_MB`         | Dockerin itsenäisen palvelimen Node-keon enimmäiskoko ajon aikana; ohittaa yllä olevan levykuvan oletusarvon. Koodausagentit: `8192`+ (katso [ajonaikainen RAM-muisti](#runtime-ram-for-coding-agents)).                                                                                                              | `1024`                     |
| `DASHBOARD_PORT` / `API_PORT` | Ohittaa hallintapaneelin (20128) ja API:n (20129) julkaistut portit                                                                                                                                                                                                                                                   | `20128` / `20129`          |
| `APP_BIND_HOST`               | Isäntärajapinta, jossa docker-compose julkaisee hallintapaneelin, API:n ja reaaliaikaisen WebSocketin portit. Kun `REQUIRE_API_KEY=false` (oletus), `0.0.0.0` altistaa anonyymin `/v1`-välityspalvelimen lähiverkolle — laajenna kuuntelua vain, kun `REQUIRE_API_KEY=true` tai edessä on käänteinen välityspalvelin. | `127.0.0.1`                |
| `CLIPROXY_BIND_HOST`          | Isäntärajapinta, jossa docker-compose julkaisee `cliproxyapi`-sivusäilön — sen datataltion sisältämät palveluntarjoajan tunnistetiedot.                                                                                                                                                                               | `127.0.0.1`                |
| `OMNIROUTE_PLUGINS_DIR`       | Hakemisto, jota ajonaikainen liitännäisskanneri lukee ja johon se asentaa liitännäiset. Aseta se, kun liitännäiset liitetään bind-mountilla: oletusarvo seuraa `HOME`-muuttujaa, jota levykuvan ei tarvitse viedä ympäristöön.                                                                                        | `~/.omniroute/plugins`     |
| `OMNIROUTE_BASE_PATH`         | URL-alipolku, kun sovellus julkaistaan käänteisen välityspalvelimen takana (esim. `/omniroute`)                                                                                                                                                                                                                       | _(tyhjä = juuri)_          |
| `NEXT_PUBLIC_BASE_URL`        | Julkinen selainlähtöosoite alipolkuineen (esim. `https://host/omniroute`)                                                                                                                                                                                                                                             | ei asetettu                |
| `PROD_DASHBOARD_PORT`         | Isäntäpuolen hallintapaneeliportti tiedostolle `docker-compose.prod.yml`                                                                                                                                                                                                                                              | `20130`                    |
| `CLIPROXYAPI_PORT`            | Isäntäpuolen portti `cliproxyapi`-sivusäilölle                                                                                                                                                                                                                                                                        | `8317`                     |

## Käänteinen välityspalvelin alipolulla (Traefik / nginx)

Next.js `basePath` on käännetty erilliseksi nipuksi. OmniRoute tallentaa baked-arvon sentinel-tiedostoon sovelluksen juuressa (kirjoitetaan `npm run build` aikana; lukee `scripts/docker/ensure-docker-base-path.mjs`) ja vertaa sitä `OMNIROUTE_BASE_PATH` ään, kun säiliö käynnistyy. Kun ne eroavat toisistaan ja kuva on rakennettu verkkotunnuksen juurelle, aloituspiste kirjoittaa uudelleen itsenäiset manifestit, upotetut `basePath`/`assetPrefix` -literaalit (seuraavat 16 renderöi SSR -resurssin URLs pelkästä `assetPrefix` :sta — korjaustiedosto peilaa alipolun siihen), URLs `/_next/static` -resurssit prefererede,rende-media sivut) ja asiakas `process.env` shim ennen `node dev/run-standalone.mjs` suorittamista.

### Luo rakenne (suositus)

Aseta molemmat muuttujat `.env` ssa ja rakenna sitten uudelleen niin, että kuva ja suoritusaika sopivat:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` välittää `OMNIROUTE_BASE_PATH` n Docker build-arg:na ja ajonaikaisena ympäristömuuttujana.

### Valmiiksi rakennettu juurikuva + ajonaikainen alipolku

Julkaistut `cheaperinference/omniroute:*` -kuvat on rakennettu verkkotunnuksen juurelle. Voit silti asettaa `OMNIROUTE_BASE_PATH` n ajon aikana; kontti korjaa nipun kerran käynnistyksen yhteydessä. Yhdistä se vastaavaan julkiseen alkuperään:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Määritä käänteinen välityspalvelin välittämään** koko** ulkoinen polku (älä poista etuliitettä). Traefikin tulisi reitittää `PathPrefix(`/omniroute `)` säiliöön ilman `StripPrefix`, joten Next.js vastaanottaa `/omniroute/...` ja palvelee resursseja `/omniroute/_next/...` ltä.

Docker terveystarkastus tutkii kevyen `/healthz` elinkaaren päätepisteen, jonka etuliitteenä on aktiivinen `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` on edelleen käytettävissä human/dashboard -diagnostiikassa; osoittaaksesi säiliön HEALTHCHECK takaisin siihen (esimerkiksi syvällistä terveydenhuollon valvontaa varten), aseta `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Se polku on a** syvä** tarkista (DB + seurantayhteenveto) — sopii Docker: n harvoin `HEALTHCHECK` jos otat takaisin käyttöön , mutta** ei** Kubernetes `livenessProbe` -väleille.

Orkestereille (Kubernetes, Nomad jne.):

| Koetin          | mieluummin                                                     | Välttää                                                                  |
| --------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Elävyyttä       | HTTP `GET /livez` tai TCP pääportissa (`PORT`, oletus `20128`) | `/api/monitoring/health` eloisuutena                                     |
| Valmius         | HTTP `GET /healthz`                                            | Tiukat aikakatkaisut, jotka pitävät tapahtumasilmukan kiirettä kuolleina |
| Deep / blackbox | `/api/monitoring/health`                                       | —                                                                        |

`/healthz` raportoi prosessin elinkaaren (`ok` / `starting` / `stopping`). `/livez` on vain prosessi-alive (200 aina kun käsittelijä voi suorittaa; se ei odota valmiutta). Molemmat toimivat edelleen samassa Node-tapahtumasilmukassa kuin pyyntöjen käsittely, joten CPU-sidottu luettelo tai pakkaustyö voi viivyttää niitä — kiireisen ≠ dead. Valitse TCP eloisuus, jos HTTP anturit aikakatkaisivat. Täydellinen anturin opastus: [Valvontaopas — Kubernetes anturisuositukset](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute voidaan paljastaa turvallisesti Caddyn automaattisen SSL provision avulla. Varmista, että verkkotunnuksesi DNS A -tietue osoittaa palvelimesi IP.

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

Caddy asettaa normaalit edelleenlähetysotsikot ylävirran säilöön. OmniRoute käyttää `NEXT_PUBLIC_BASE_URL` OAuth takaisinkutsujen ja luotujen julkisten linkkien kanonisena julkisena alkuperänä; todennettu kojelautakirjoitus käyttää samaa alkuperää olevia pyyntöjä sekä istuntoon sidottua CSRF suojausta. Ota `OMNIROUTE_TRUST_PROXY` käyttöön vain edistyneissä käyttöönotoissa, joissa haluat tarkoituksella OmniRoute johtavan julkisen alkuperän luotetuista edelleenlähetetyistä otsikoista nimenomaisen määrityksen sijaan.

## Cloudflare Quick Tunnel

Docker-käyttöönottojen hallintapaneelituki sisältää yhdellä napsautuksella käyttöönotettavan **Cloudflare Quick Tunnel** -toiminnon kohdassa `Dashboard → Endpoints`. Ensimmäisellä käyttöönotolla `cloudflared` ladataan vain tarvittaessa, nykyiseen `/v1`-päätepisteeseesi käynnistetään väliaikainen tunneli ja luotu `https://*.trycloudflare.com/v1`-URL-osoite näytetään suoraan tavallisen julkisen URL-osoitteesi alapuolella.

Päätepisteiden tunnelipaneelit (Cloudflare, Tailscale, ngrok) voidaan näyttää tai piilottaa kohdasta `Settings → Appearance` muuttamatta aktiivisen tunnelin tilaa.

### Tunnelia koskevat huomautukset

- Quick Tunnel -URL-osoitteet ovat väliaikaisia ja vaihtuvat jokaisen uudelleenkäynnistyksen jälkeen.
- Quick Tunnel -tunneleita ei palauteta automaattisesti OmniRouten tai säilön uudelleenkäynnistyksen jälkeen. Ota ne tarvittaessa uudelleen käyttöön hallintapaneelista.
- Hallittu asennus tukee tällä hetkellä Linuxia, macOS:ää ja Windowsia `x64`- ja `arm64`-arkkitehtuureilla.
- Hallitut Quick Tunnel -tunnelit käyttävät oletusarvoisesti HTTP/2-siirtotapaa, jotta rajoitetuissa säilöympäristöissä vältetään meluisat QUICin UDP-puskurivaroitukset. Aseta `CLOUDFLARED_PROTOCOL=quic` tai `auto`, jos haluat käyttää muuta siirtotapaa.
- Docker-levykuvat sisältävät järjestelmän CA-juurivarmenteet ja välittävät ne hallitulle `cloudflared`-ohjelmalle, mikä estää TLS-luottamusvirheet tunnelin alustuksen aikana säilön sisällä.
- Aseta `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`, jos haluat OmniRouten käyttävän olemassa olevaa binääritiedostoa uuden lataamisen sijaan.

## Kuvatunnisteet

| Kuva                         | Tag      | Koko             | Kuvaus                                             |
| ---------------------------- | -------- | ---------------- | -------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB pakattu | Korkein** julkaistu** vakaa SemVer (ei git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB pakattu | Kiinnitä tämän luokan tunniste GitOps              |

Samat kuvat julkaistaan kolmeen arkistoon samoilla arkkitehtuurikohtaisilla tiivisteillä: `cheaperinference/omniroute` (Docker Hub, Cheaper Inference -organisaatio 3.8.53 alkaen), `ghcr.io/cheaper-inference/omniroute` ja vanha `diegosouzapw/omniroute`, joka säilyttää vetohistoriansa ja vastaanottaa silti jokaisen julkaisun. Nykyiset `diegosouzapw/omniroute` asennukset päivittyvät jatkuvasti; kuvan nimen vaihtaminen on valinnaista. Alla oleva `:next` / `:next-web` esijulkaisukanava julkaistaan vain `diegosouzapw/omniroute` lle ja GHCR.

Monen alustan manifesti: `linux/amd64` + `linux/arm64` natiivi (Apple Silicon, AWS Graviton, Raspberry Pi). Docker valitsee sopivan arkkitehtuurin automaattisesti; ohita `--platform linux/amd64` jos sinun on pakotettava AMD64 -emulointi ARM -isäntään.

<a id="release-channels"></a>

### Julkaisukanavat

OmniRoute julkaisee erilliset Docker kanavat vakaille julkaisuille, aktiiviselle julkaisuhaaratestaukselle ja kehitysversioille.

| kanava                          | Lähde                                       | Muuttuvuus                            | Suositeltu käyttö                                                                                                                   |
| ------------------------------- | ------------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned julkaisu                   | Muuttumaton                           | Tuotantoasennukset, jotka kiinnittävät tarkan julkaisun                                                                             |
| `:latest` / `:latest-web`       | Korkein** julkaistu** vakaa SemVer          | Vaihteleva vakaa osoitin              | Seuraa vakaita julkaisuja** jälkeen** SemVer -julkaisutyö, jonka — tekee** ei** seurata `main` tai julkaisematonta `release/v*` :tä |
| `:next` / `:next-web`           | Nykyinen oletusarvoinen `release/v*` -haara | Vaihteleva julkaisua edeltävä osoitin | Testataan korjauksia, jotka ovat päätyneet aktiivisen julkaisun haaraan, mutta eivät vielä ole vakaassa julkaisussa                 |
| `:main` / `:main-web`           | `main` haara                                | Muuttuva kehitysosoitin               | Vain kehitys- ja integrointitestaus                                                                                                 |

#### Web-istunnon tarjoajat: `-web` kuvat

Jokainen yllä oleva kanava toimii `-web` -tunnisteena (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), joka on rakennettu `runner-web` -vaiheesta — samasta kuvasta plus Playwright ja Chromium-selain. Tavallinen kuva toimitetaan** ilman** Kromi; `gemini-web`, `claude-web` ja `claude-turnstile` tarvitsevat sitä.

Vika viivästyy, ei käynnistysaikaa: nämä palveluntarjoajat luetteloivat mallinsa ja näyttävät yhdistettyinä kojelautaan, ja vain ensimmäinen pyyntö epäonnistuu

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Jos käytät näitä palveluntarjoajia, vedä sen kanavan `-web` tunniste, jossa olet jo — mikään muu ei muutu. npm/CLI asennuksessa (ei Docker -kuvaa) vastaava puuttuva osa on selaimen binaari: suorita `npx playwright install chromium` isännässä.

#### Ennakkojulkaisukanavan käyttö

`next` kanava rakennetaan uudelleen jokaisella painalluksella nykyiseen `release/v*` oletushaaraan ja julkaistaan sekä AMD64 että ARM64 lle. Vanhemmat ylläpitohaarat eivät voi korvata sitä. Kanava tarjoaa vedettävän kuvan korjauksille, jotka ovat sulautuneet aktiiviseen julkaisuhaaran ennen seuraavan vakaan tagin leikkaamista.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Jos käytät Docker Composea, ohita valitun profiilin käyttämä kuvatunniste, vedä ja luo palvelu uudelleen:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Turvallisuus ja palautus

`next` on kelluva esijulkaisukanava. Se voi muuttua millä tahansa painalluksella aktiiviselle vapautushaaralle ja on** ei tueta tuotantokäyttöä** . Kiinnitä kuvakooste arvioidessasi tiettyä koontiversiota:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Varmuuskopioi OmniRoute datavolyymi tai sidottuun tietohakemistoon ennen testausta. Peruuta palauttamalla aiemmin käytetty vakaa versio tai tiivistä ja luo säilö uudelleen:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Release-haara rakennus ei voi koskaan siirtää `latest`; vain kelvollinen vakaa semanttinen versio voi edistää vakaata osoitinta. `next` -kuvat säilyttävät julkaisukuvan tarkastuksen ja estävät KRIITTINEN haavoittuvuusportin.

**`latest` ei ole valuuttatakuu gitille.** Yhdistetyt korjaukset `main` ssä tai aktiivisessa `release/v*` haarassa ovat** ei** `:latest` ssä, kunnes vakaa SemVer kuva julkaistaan ja julkaisutyö edistää `:latest` (sama tiivistelmä kuin SemVer). Jos `latest` näyttää jäätyneeltä, kun GitHub näyttää jo korjauksen, testaa vapautushaara vetämällä `:next` tai odota SemVer tunnistetta.

| Haluat                                                                      | Käyttää                                   |
| --------------------------------------------------------------------------- | ----------------------------------------- |
| GitOps / tuotanto, joka ei saa ajautua                                      | Kiinnitä `:X.Y.Z` (tai kuvan tiivistelmä) |
| Seuraa julkaistuja tallia ja hyväksy uudelleenluonti jokaisessa julkaisussa | `:latest`                                 |
| Testaa julkaisemattomia `release/v*` -sitoumuksia                           | `:next` (ei tuotanto)                     |
| Testaa `main`                                                               | `:main` (ei tuotanto)                     |

## Hallintapaneelin päivitykset Dockerissa

Julkaistusta näköistiedostosta luotu kontti ei voi korvata itseään. Kun OmniRoute havaitsee toimivansa
kontissa (ei `.git`-työkopiota eikä npm-asennusta), etusivun hallintapaneelin päivitysbanneri näyttää
npm/git-ohjeiden sijaan isännässä suoritettavan komennon sekä kopiointipainikkeen:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Palvelun nimi tulee `AUTO_UPDATE_SERVICE`-muuttujasta (oletus on `omniroute`, joka on
`docker-compose.selfhost.yml`-tiedoston palvelu). `pull` siirtää vain muuttuvaa tunnistetta (`latest`, `next`); jos käytössä on kiinnitetty
`:X.Y.Z`-tunniste, muokkaa tunnistetta ensin.

### Yhden napsautuksen päivitykset isännän laukaisutiedostolla

Jotta **Päivitä nyt** toimii ilman `/var/run/docker.sock`-liitosta (joka antaa kontille
root-oikeudet isäntään — katso yllä oleva `cli`-profiilin varoitus), aseta `DOCKER_UPDATE_TRIGGER_FILE`
OmniRoute-palvelulle ja suorita isännässä tarkkailija:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Polun on sijaittava `DATA_DIR`-hakemiston sisällä (suhteelliset arvot ratkaistaan sen suhteen); kaikki muu
hylätään. **Päivitä nyt** kirjoittaa tämän jälkeen tiedostoon `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }`,
vastaa tilakoodilla `202`, ja hallintapaneeli kysyy `/api/system/version`-päätepistettä toistuvasti, kunnes uusi versio on käytössä,
ja lataa sitten sivun uudelleen. OmniRoute ei koskaan suorita tässä tilassa komentotulkkia tai Docker-komentoa. Kuten kaikki päivitystoiminnot,
pyyntö hyväksytään vain loopback-/LAN-asiakkailta.

Bind-liitetty datahakemisto tarjoaa isännälle vakaan tarkkailtavan polun. Esimerkkejä `systemd`-yksiköistä
(vaihda `/srv/omniroute` hakemistoksi, joka sisältää compose-tiedostosi ja `data/`-hakemiston):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Tarkkaile OmniRoute-hallintapaneelin päivityspyyntöjä

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Lataa OmniRoute-kontin näköistiedosto ja luo kontti uudelleen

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

Palvelu poistaa pyynnön ennen näköistiedoston lataamista, jotta epäonnistunut suoritus ei jää silmukkaan. Ilman
`DOCKER_UPDATE_TRIGGER_FILE`-muuttujaa hallintapaneeli säilyttää manuaalisen komentotyönkulun.

## Saatavuus: oletus SQLite on yksikopio

Varasto Docker / Kubernetes OmniRoute on** yksi solmuprosessi + yksi SQLite-kirjoitin** . Korkea saatavuus on** ei tueta** tuossa topologiassa.

| Rajoitus                               | Seuraus                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yksittäinen kopio                      | Tehdä** ei** skaalata varaston käyttöönottoja osoittamalla replikoita yhteen SQLite tiedostoon. SQLite sarjoittaa kirjoitukset, mutta OmniRoute:n prosessin paikallisia rajoituksia ja välimuistia ei koordinoida, ja tietokannan palauttaminen voi jättää toisen prosessin kirjoittamisen vanhaan tiedostoon. Verkkolevyillä, kuten NFS tai CIFS, tiedosto voi silti olla vioittunut. |
| Luo uudelleen / käynnistä uudelleen    | **Täysi katkos** lennon SSE, kojelautaistunnot ja muistitila. Jokainen yhdistetty asiakas putoaa. Uudet pyynnöt tyhjän päätepisteen ikkunan aikana saavat käänteisen välityspalvelimen**`502 Bad Gateway: Unknown error`** , ei OmniRoute JSON —-asiakkaat eivät voi erottaa tätä palveluntarjoajan virheestä (#11015).                                                                |
| Sama tapahtumasilmukka kuin `/healthz` | Kiireinen luettelo tai pakkausrasti voi viivästyttää mittauksia. Kubernetesissa lyhyt elävyyden aikakatkaisu voi saada kubeletin käynnistymään uudelleen** vain** kopio.                                                                                                                                                                                                               |

**Anturin matriisi** (katso myös [Kubernetes-luotaimen suositukset](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Koetin         | Kohde                                                    | Älä käytä                                                                |
| -------------- | -------------------------------------------------------- | ------------------------------------------------------------------------ |
| Elävyyttä      | TCP on `PORT` (default `20128`), or soft HTTP `/healthz` | `/api/monitoring/health`                                                 |
| Valmius        | HTTP `GET /healthz`                                      | Tiukat aikakatkaisut, jotka pitävät tapahtumasilmukan kiirettä kuolleina |
| Syvä / ihmiset | `/api/monitoring/health`                                 | Automatisoitu kubelet-eloisuus                                           |

**Päivitykset:** odottaa jokaisen istunnon putoavan. Tyhjennä asiakkaat, jos voit; oletus- SQLite ssa ei ole jatkuvaa päivitystä. Docker uudelleenkäynnistyskäytännöt käynnistävät uudelleen poistuvan säilön. `HEALTHCHECK`-raportoiva `unhealthy` ei itse käynnistä uudelleen käynnissä olevaa säilöä.

Valmiit luettelot ja Helm-kaavio reaaliaikaisesti `deploy/kubernetes/` ja `deploy/helm/omniroute/` — ssä katso [Kubernetes-käyttöopas](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetes-katkelma a** yksi kopio** (Uudelleenluo vaaditaan; älä nosta `replicas` yhtä SQLite tiedostoa vastaan):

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

`preStop` sleep antaa kuben pudottaa palvelun päätepisteet ennen SIGTERM tä niin** uusi** liikenne lakkaa koskettamasta kuolettavaa prosessia. Lennon aikana `/v1/responses` SSE tyhjennetään `SHUTDOWN_TIMEOUT_MS` asti (oletus 30s) raskaan sarjan pääsymaksujen (#11015) kautta. Uudet pyynnöt, jotka edelleen saavuttavat prosessin, saavat `503` + `Retry-After: 5`. Luo tyhjän päätepisteen väli uudelleen, kunnes korvaaminen on Valmis, pysyy kovana katkos —, joka on SQLite-topologia, ei mittausvirhe.

Ulkoinen Postgres / monikirjoitin HA on** ei** dokumentoitu osakepolku. Jos tarvitset HA, säilytä yksi replika tai suorita topologia, jonka projekti on testannut ja dokumentoinut erikseen. Postgres/MySQL-teos asuu [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Kunnes se toimitetaan, ainoa tuettu tapa kertoa** suuri** `/v1/responses` kapasiteetti on N riippumatonta prosessia (seuraava osa), ei `replicas > 1` yhdellä taltiolla.

## Scale-out: N itsenäistä prosessia

### Codex token rotation omistus

Yhden Codex tilin kopiot eivät saa kuluttaa itsenäisesti sen kertakäyttöistä päivitystunnusta. Tapauksissa, jotka kuluttavat vain synkronoituja tunnistetietoja, aseta `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Jätä se määrittämättä yhden kierron omistajalle. Jokainen prosessi tarvitsee edelleen oman `DATA_DIR`:n; tämä vaihtoehto ei jaa SQLite eikä tarjoa tunnuksen synkronointia tai hajautettua lukitusta.

Passiivinen ilmentymä lukee yhteyden uudelleen, kun päivitystä tarvitaan, ja ottaa käyttöön vain erilaisen, vanhentumattoman käyttöoikeustunnuksen. Muussa tapauksessa päivitys poistetaan käytöstä ilman, että yhteys vanhenee tai deaktivoidaan tai lasketaan päivityksen katkaisijan vika. Todellisissa alkupään todennusvirheissä käytetään edelleen normaalia vikalaskentaa, eksponentiaalista jäähdytystä ja normaalia asiakasvirhettä; tilin deaktivointi pysyy pysyvänä. Synkronoi omistajan kierretyt tunnukset ennen kuin käyttöoikeudet vanhenevat (oletusarvoinen ennakoiva päivitysjohto on viisi minuuttia) tai tuo Codex auth-tiedosto uudelleen. Passiivinen tuonti tallentaa toimitetut tunnukset vahvistamatta niitä tunnuksen päätepisteessä. Manuaalinen dashboard/API refresh palauttaa `409 refresh_disabled`; uudet OAuth -kirjautumiset ovat ennallaan. Katso [ympäristöviite](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

One Node -prosessi on** yksi V8-kasa** . Kaksi päällekkäistä ~ 3 MiB / ~ 750k-tokenin koodausagenttia `POST /v1/responses` (RTK + Caveman) katkaisee keon ~ 12 Gi:ssä (`FATAL ERROR: Reached heap limit`) ja voi OOM 16 Gi:n c-ryhmän. Katso [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Tuo mitta on a** muisti-budjetti** varoitus, ei tuote hard-max kahden samanaikaisen pitkän `/v1/responses`. Raskaan keskustelun sisäänpääsy on aidattu automaattisesti johdetulla sisäänottotavubudjetilla (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`), joka on koottu samasta V8/cgroup katosta. — ohittaa sen ylöspäin (tai vanhan `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` -pyyntömäärärajan asettaminen) jo kokoiselle prosessille palauttaa keskeytyksen. Pienet chatit, `/healthz`, `/v1/models` ja MCP ovat** ei** tuossa korkissa.

### Yksi prosessi: yli kaksi pitkää `/v1/responses`

A** terveitä** prosessi (kaso `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`:n alapuolella, oletus `0.75`)** voi** ajaa enemmän kuin kaksi yhtä aikaa pitkää `POST /v1/responses`, kun prosessin laajuisessa lentotavubudjetissa (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) on vielä tilaa. `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (oletusarvo 256 KiB) tai sen yläpuolella olevat rungot ottavat saman raskaan vuokrasopimuksen kuin rakenteen vaativat pyynnöt ja käyttävät samaa [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` -pakoa (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Kymmeniä samanaikaisia pitkiä SSE asiakkaita (operaattorit tarvitsevat usein 40–50) on a** muisti-budjetti** kysymys — koko pino + primary/headroom paikat + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — ei kova "max 2" tuoteraja. Painettu kasa irtoaa edelleen uudelleenyritettävästä `503`, joten #7849 ei palaa.

Vastaanottaja** moninkertaistaa kasoja** (itsenäiset V8 vanhat tilat)** tänään** :

| Tehdä                                                                                                                                | Älä                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Juokse** N containers/pods** , jokaisella sen kanssa** oma** `DATA_DIR` / tilavuus                                                   | Aseta `replicas > 1` yhtä SQLite tiedostoa vastaan                 |
| Koko raskas lennon aikana + terve päätila keon / lennon tavu budjetista; 1–2 on konservatiivinen #7849 oletusarvo, ei kova tuote max | Anna yhdelle prosessille 8 × RAM ja rajoittamaton määräraja        |
| Valinnainen: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` for** jaetut kiintiötaskurit**                                     | Käsittele Redis jaettuna SQLite — se ei ole                        |
| Kopioi palveluntarjoajan salaisuudet jokaiseen esiintymään (tai hyväksy osioidut kojelaudat)                                         | Odotettavissa on yksi kojelauta / yksi puheluloki eri esiintymissä |
| Edessä millä tahansa kuormantasauslaitteella; sticky by API -näppäin tai istunto riittää                                             | Vaadi toimittajakohtaista kokotietoista väliohjelmistoa            |

Istunnon ja tilin välinen affiniteetti voidaan jakaa myös Redis kautta: aseta `OMNIROUTE_SESSION_AFFINITY_STORE=redis` ja `REDIS_URL` jokaiselle prosessille samalla `REDIS_KEY_PREFIX` llä ja positiivisella `sessionAffinityTtlMs` asetuksella. Pin-koodit ratkaisevat tiivistetyt käyttötili-identiteetit kunkin prosessin kelvolliseen paikalliseen yhteyteen, joten OAuth -tileillä, joilla on vastaavat identiteetin metatiedot, ei tarvitse olla vastaavaa yhteyttä IDs. Tunnetut tili-identiteetit ovat etusijalla ristiriitaisiin paikallisiin IDs nähden nastan resoluutiossa ja vartioidussa häätössä; tietueet ilman henkilöllisyyttä (tai häätöpuhelut ilman henkilöllisyyttä) säilyttävät vanhan ID suojan. Tilit, joilla ei ole vakaata käyttöidentiteettiä, vaativat edelleen vastaavan IDs. Redis virheet tai 100 ms ylittävät puhelut palautuvat paikalliseen SQLite. Jokainen Redis -affiniteettikauppa rajoittaa erinomaiset toiminnot arvoon 8, ohittaa Redis heti, kun se on täynnä, ja vapauttaa paikat vain, kun taustalla oleva työ selviää, ei soittajan määräajan kuluessa. Redis -katkoksen aikana ei ole jaettua totuutta: jokainen ilmentymä palautuu omaan paikalliseen sukulaisuuteensa, istunnot voivat kiinnittyä uudelleen kerran ilmentymää kohti ja esiintymät voivat poiketa toisistaan. Tahmeus konvergoi uudelleen Redis kautta, kun se palautuu. Aikakatkaisu rajoittaa odottamista, ei lähetetty EVAL, joka voi laskeutua varauksen jälkeen. Reitityskirjoitukset vertaavat reitityspäätöksen havaitsemaa tarkkaa arvoa, eivät tuoretta mutaatioajan lukua; havaittu ohitus tai SQLite varahavainto verrataan puuttuvaksi Redis avaimeksi. Vanhentuneet nastat korvataan yhdessä CAS ssä, joten myöhäinen komento ei voi korvata tai poistaa uudempaa, erilaista nastaa. Redis lukee atomisesti palauttaa arvon ja jäljellä olevan palvelimen TTL; positiivinen PTTL (tai ei vanhenemista) määrittää elävyyden, ei kirjoittajan JSON aikaleima tai lukijan kello. Paikalliset tilannekuvat kartoittavat jäljellä olevan TTL paikalliseen määräaikaan; olemassa olevat JSON -avaimet pysyvät luettavissa ja niiden raakatavut säilytetään CAS lle. Redis on ainoa totuuden lähde, kun se vastaa. Vahvistetut jaetut virheet, kosketukset ja poistot poistavat paikallisen merkinnän, älä koskaan asenna tai päivitä sitä. SQLite Redis -polulla sisältää vain tämän ilmentymän omat varapäätökset Redis virheistä, aikakatkaisuista tai sisäänpääsyn kyllästymisestä, TTL-rajoitettuna kuten ennenkin. Puuttuva paikallinen PIN-koodi myöhemmän katkoksen yhteydessä maksaa yhden uuden valinnan (yksi välimuistin puuttuminen), ei väärästä tai häädystä tilistä. Hylätyt upserts palauttaa jaetun voittajan ja sen jäljellä olevan TTL atomimaisesti: tavallinen valinta tarkistaa uudelleen kartoitetun paikallisen määräajan ja käyttää edelleen elävää kelvollista voittajaa koskettaen kyseisen tilin käyttöä ja kirjaamista ilman toista jaettua kirjoitusta. Jos se ei ole käytettävissä, valinta säilyttää paikallisen ehdokkaan, jättää jaetun PIN-koodin ennalleen ja lähettää yhden virheenkorjausviestin. Hylätty CAS ei kirjoita SQLite; Redis virheet, aikakatkaisut tai pääsykylläisyys käyttävät sen sijaan olemassa olevaa paikallista toimintaa. Jos lähetetyn mutaation vastaus saapuu aikakatkaisun jälkeen (hyväksytty, hylätty tai virheellinen), synkroninen täsmällinen sarjoitetun arvon vertailu-ja-poisto poistaa vain tavuidenttisen aikakatkaisun vararivin. Tämän vertailun ja poistamisen välillä ei ole odottelua; uudempi katkoskirjoitus säilyy. Vartioitu häätö poistaa epäonnistuneen tilin oman paikallisen PIN-koodin, vaikka Redis on alhaalla, ja puhdistaa sen uudelleen vahvistetun jaetun häätön jälkeen. Odottavat aiemmat jaetut vastaukset eivät voi palauttaa häädettyä paikallista merkkiä, koska jaetut onnistumiset eivät koskaan kirjoita SQLite. Myöhempi käyttökatkos voi palauttaa tilin; myöhemmin hyväksytty jaettu kirjoitus on olemassa vain Redis ssä . Redis miss ei ota yhteyttä paikalliseen varatilaan. Kun ohjain on pois päältä, äskettäin valitut nastat säilyttävät vanhan nelikentän SQLite JSON -muodon; vain Redis reititys lisää tiivistetyn tilin identiteetin. Esihaedut nastat tarkistetaan uudelleen niiden vanhentumisrajalla. Redis ei-vuokrausvalinta lukee myymälän uudelleen, mutta synkronisessa vuokrasopimuksessa voidaan silti käyttää nastaa, joka on häädetty esihaun ja suunnittelun välillä (hyväksytty parhaan mahdollisen ikkuna). Vuokrasitoumus ei voi vaihtaa tiliä kestävän vaatimuksen jälkeen: hylätyssä lisäsitoumuksessa se säilyttää vain kyseisen pyynnön vaatiman ehdokkaan ja jättää jaetun voittajan koskemattomaksi, joten tapausten välinen sopimus on rajoitettu tälle polulle. Taulukon loput pätevät edelleen: tämä ei jaa yhdistelmäistunnon tarttuvuutta, alkuperäisiä Codex -käännösnastioita, tilin semaforeja, lukituksia, kulutusrajoja, konfiguraatioita tai puhelulokeja.

Laitteisto: esiintymää kohden samanaikainen pitkä `/v1/responses` on a** muisti-budjetti** kysymys (heap + inflight-byte / #10110). `N` riippumattomat `DATA_DIR` luvut kertovat edelleen kasoista: isäntä RAM on katettava `N × cgroup`, ei "yksi 16 Gi pod, jossa on N = 8". Älä koskaan `replicas > 1` yhdessä SQLite tiedostossa.

Luo luonnos (kaksi kasaa, kaksi osaa — ei `deploy.replicas: 2`):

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

Prosessinaikainen tiheys ( HTTP isolaatin puristus) on [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Yksi looginen klusteri jaetussa kestävässä tilassa on [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## Gemini alueellisia virheitä Docker sisällä

Google AI Studio / Gemini API voi palauttaa HTTP 400:n kanssa FAILED_PRECONDITION ja `User location is not supported for the API use.` Onnistunut pyyntö isännässä ei todista, että säilö käyttää samaa lähtevää reittiä. DNS -järjestys, IPv4/IPv6 -yhteys, VPN -reititys ja määritetyt välityspalvelimet voivat vaihdella. Tarkista [Google:n tuetut alueet](https://ai.google.dev/gemini-api/docs/available-regions) sekä todellinen yhteysreitti; tämä virhe ei yksin tunnista huonoa API avainta.

### Valitse yhteyskohtainen välityspalvelin

Käytä OmniRoute:n [yhteyskohtaista välityspalvelinkokoonpanoa](../ops/PROXY_GUIDE.md#4-level-proxy-system) kyseiselle Gemini yhteydelle ja toista sitten** Testaa yhteys** ja pieni pyyntö samasta mallista. Tämä pitää reitityksen muutoksen kohdistuvan kyseiseen yhteyteen. Varmista, että välityspalvelin on tavoitettavissa säilöstä ja että yhteys todella valitsee sen. Reitin muuttaminen ei takaa yläjuoksun alueellista kelpoisuutta.

### Vertaa isäntä- ja konttiverkkoa

Pidä avain, malli ja pyyntö identtisinä verrattaessa todennettuja tuloksia; Älä koskaan liitä tunnistetietoja, välityspalvelimen salasanoja tai täydellisiä valtuutusotsikoita ongelmaan. Tarkista ensin, mitä osoiteperheitä OS resolver tarjoaa käyttämällä samaa komentoa isännässä ja säilön sisällä:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Korvaa `omniroute` suorittamallasi palvelulla (esimerkiksi `omniroute-web`). Nämä komennot tulostavat osoiteperheitä ilman valtuustietoja tai IP -osoitteita. Palautettu `6` näyttää vain IPv6 DNS -tuloksen: se näyttää** ei** todista käyttökelpoinen IPv6 reitti tai API yhteys. Jos `curl` on asennettu, vertaa `curl -4 -I https://generativelanguage.googleapis.com` :tä `curl -6 -I https://generativelanguage.googleapis.com` molemmissa ympäristöissä. HTTP vastaus todistaa kyseisen anturin liitettävyyden, vaikka kyseessä olisikin todentamaton virhe. vain todennettu mallipyyntö testaa Gemini -kelpoisuuden.

### Isäntätason vaihtoehto: toimiva IPv6 ja ratkaistava käytäntö

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) toimittaja palautti pääsyn ympäristöönsä ottamalla käyttöön kontin IPv6 ja muuttamalla glibc-osoitteen valintaa. Käsittele tätä ympäristökohtaisena vaihtoehtona. Vahvista toimiva isäntä IPv6, kontti egress/routing ja palomuurisäännöt ennen kuin muutat ratkaisun asetuksia. Yksityinen ULA -osoite ei itsessään muodosta julkista IPv6 yhteyttä.

Palveluille, jotka on jo liitetty Composen oletusverkkoon, tämä fragmentti mahdollistaa IPv6 kyseisessä verkossa; Säilytä loput palveluistasi, porteistasi, volyymeistäsi ja kokoonpanostasi:

```yaml
networks:
  default:
    enable_ipv6: true
```

Jos kyseessä on nimetty verkko, ota se käyttöön verkossa, johon palvelu todella liittyy. Docker voi varata ULA aliverkon; Valitse eksplisiittinen, ei-päällekkäinen aliverkko vain, kun verkkosi vaatii sitä. Katso [Docker IPv6 -verkko](https://docs.docker.com/engine/daemon/ipv6/) ja [Luo verkkoasetukset](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

On a** glibc-pohjainen kuva** , `/etc/gai.conf` voi muuttaa osoitteen valintaa. Nykyinen arkisto Dockerfile käyttää Debiania; mukautetut muslipohjaiset kuvat eivät jaa tätä mekanismia. Raportoitu säätö muuttaa ULA tunnisteen `label fc00::/7 6` stä `label fc00::/7 1`:ksi. Aloita kuvan täydellisestä käytäntötaulukosta ja säilytä sen muut merkinnät: `label` tai `precedence` -merkinnän lisääminen korvaa oletustaulukon, joten vain muutetun rivin sisältävä tiedosto ei riitä. [glibc-määritysviite](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumentoi nämä semantiikka. Liitä tarkistettu tiedosto vain luku -muotoon `/etc/gai.conf` :ssä ja luo palvelu uudelleen sen käyttämiseksi.

Tämä muuttaa OS -osoitteen valintaa** kaikki lähtevä liikenne kyseisessä säilössä** . Se ei pakota jokaista sovellusta valitsemaan IPv6:tä: Solmun DNS järjestys ja yhteysvalinta ovat myös tärkeitä. Erityisesti `--dns-result-order=ipv4first` suosii IPv4, eikä se ole lääke IPv4-only virheeseen. Katso [Node DNS tilaus](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Testaa Gemini ja muut palveluntarjoajasi uudelleen minkä tahansa isäntätason muutoksen jälkeen. Peruuttaaksesi poista mukautettu `gai.conf` -kiinnitys, palauta edellinen verkkokokoonpano ja luo ongelmallinen service/network uudelleen huoltoikkunan aikana. Verkon uudelleenluominen voi keskeyttää muut siihen liitetyt kontit; älä poista pysyvää datamäärää.

## Tärkeitä huomioita

- **SQLite WAL -tila:** Komennon `docker stop` suorittamisen on annettava päättyä, jotta OmniRoute voi tehdä tarkistuspisteen ja kirjoittaa uusimmat muutokset takaisin `storage.sqlite`-tiedostoon. Mukana toimitetuissa Compose-tiedostoissa pysäytyksen lisäajaksi on jo asetettu 40 s. Jos suoritat levykuvan suoraan, säilytä asetus `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Aseta arvoksi `true`, jos säännöllisiä tai kirjoitusta edeltäviä varmuuskopioita hallitaan ulkoisesti. Olemassa olevien tietokantojen migraatiot edellyttävät silti omaa pysyvää turvakopiota ja massamigraation suojausta.
- **Tietojen säilyvyys:** Liitä aina taltio polkuun `/app/data`, jotta tietokanta, avaimet ja määritykset säilyvät säiliön uudelleenkäynnistysten yhteydessä.
- **Portin määritys:** Muuta oletusporttia `20128` ohittamalla ympäristömuuttujan `PORT` arvo.

## Katso myös

- [Virtuaalikoneen käyttöönotto-opas](../ops/VM_DEPLOYMENT_GUIDE.md) — Virtuaalikoneen, nginxin ja Cloudflaren määritys
- [Fly.io-käyttöönotto-opas](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Käyttöönotto Fly.io-palvelussa
- [Ympäristömääritykset](../reference/ENVIRONMENT.md) — Täydellinen `.env`-viite
