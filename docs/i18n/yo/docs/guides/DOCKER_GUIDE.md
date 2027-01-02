# 🐳 Docker Guide — OmniRoute (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Ìtọ́kasí pípé fún ìmúṣiṣẹ́ Docker. Fún ìbẹ̀rẹ̀ kíákíá, wo [abala Docker nínú README](../README.md#-docker).

## Atọka akoonu

- [Awọn ọna Ṣiṣe](#quick-run)
- [Pẹlu Faili Ayika](#with-environment-file)
- [Docker Kọ](#docker-compose)
- [Awọn profaili to wa](#available-profiles)
- [Apoti lile](#container-hardening)
- [Ṣiṣeto awọn irinṣẹ CLI agbalejo nigbati OmniRoute nṣiṣẹ ni Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [Ṣiṣejade Ṣiṣejade](#production-compose)
- [Awọn ipele Dockerfile](#dockerfile-stages)
- [Lominu ni Ayika oniyipada](#critical-environment-variables)
- [Docker Kọ pẹlu Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Quick Eefin](#cloudflare-quick-tunnel)
- [Aworan Tags](#image-tags)
- [Awọn imudojuiwọn Dasibodu ni Docker](#dashboard-updates-in-docker)
- [Wiwa: aiyipada SQLite jẹ ẹda-ẹyọkan](#availability-default-sqlite-is-single-replica)
- [awọn aṣiṣe agbegbe Gemini inu Docker](#gemini-regional-errors-inside-docker)
- [Awọn akọsilẹ pataki](#important-notes)

---

## Awọn ọna Ṣiṣe

> **Gbalejo ara-ẹni ni aṣẹ kan?** Wo [Itọsọna Olugbalejo ara-ẹni](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (aworan ti a tẹjade + Redis, loopback-nikan, ko si yiyan profaili). Ṣiṣe kiakia ni isalẹ ni ọna apo-ẹyọkan fun awọn olumulo ti o ti ṣiṣẹ Redis tẹlẹ ni ibomiiran.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Pẹlu Faili Ayika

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
# Profile ìpìlẹ̀ (kò ní àwọn irinṣẹ́ CLI)
docker compose --profile base up -d

# Profile CLI (Claude Code, Codex, OpenClaw wà nínú rẹ̀)
docker compose --profile cli up -d

# Profile host (Linux ní àkọ́kọ́; ó so àwọn binary CLI host pọ̀ gẹ́gẹ́ bí kíkà-nìkan)
docker compose --profile host up -d

# Profile wẹ́ẹ̀bù (Chromium/Playwright fún àwọn provider session wẹ́ẹ̀bù)
docker compose --profile web up -d

# Darapọ̀ CLI + CLIProxyAPI sidecar
docker compose --profile cli --profile cliproxyapi up -d
```

## Àwọn Profile Tó Wà

OmniRoute ní àwọn profile Compose fún àwọn ìrísí ìmúṣiṣẹ́ pàtàkì. Yan èyí tó bá àyíká rẹ mu.

| Profile           | Service          | Ìgbà tí o yẹ kí o lò ó                                                                                                                                        | Àṣẹ                                          |
| ----------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (àìyípadà) | `omniroute-base` | Server aláìní interface / runtime kékeré jù, kò sí àwọn CLI provider tí a fi sínú rẹ̀                                                                          | `docker compose --profile base up -d`        |
| `cli`             | `omniroute-cli`  | Àwọn workflow agentic tó ń pe `omniroute providers/setup/doctor` àti àwọn CLI tí a fi sínú rẹ̀ (Codex, Claude Code, Droid, OpenClaw)                           | `docker compose --profile cli up -d`         |
| `host`            | `omniroute-host` | Àwọn host Linux tó fẹ́ ààyè ìráyèṣe bíi `network_mode` sí àwọn CLI host nípa sísopọ̀ `~/.local/bin`, `~/.codex`, `~/.claude`, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ gẹ́gẹ́ bí kíkà-nìkan | `docker compose --profile host up -d`        |
| `cliproxyapi`     | `cliproxyapi`    | Ṣiṣẹ́ [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) sidecar lórí port `8317` fún proxy CLI upstream                                              | `docker compose --profile cliproxyapi up -d` |
| `web`             | `omniroute-web`  | Àwọn provider session wẹ́ẹ̀bù tó nílò browser: `gemini-web`, `claude-web`, `claude-turnstile` (ó build `runner-web`, Chromium wà nínú rẹ̀)                       | `docker compose --profile web up -d`         |

> A lè darapọ̀ ọ̀pọ̀ profile: `docker compose --profile cli --profile cliproxyapi up -d`.

## Apoti lile

Awọn iṣẹ `base`, `web`, `cli`, ati awọn iṣẹ app `host` ni `docker-compose.yml` lo `cap_drop: [ALL]` ati aṣayan aabo `no-new-privileges:true`. Aworan naa n ṣiṣẹ bi olumulo ti kii ṣe root `node` ati tẹtisi lori awọn ebute oko oju omi giga, nitorinaa ko nilo awọn agbara Linux. Aṣayan aabo ṣe idiwọ awọn ilana lati ni awọn anfani nipasẹ awọn alakomeji setuid.

Profaili `cli` nikan gbe soke Docker soke fun imudojuiwọn adaṣe. Wo [Escape hatch: tunto CLIs tirẹ](#escape-hatch-configure-the-containers-own-clis-use-sparingly) fun awọn ilolu aabo.

Eto faili gbongbo duro ni kikọ nipasẹ aiyipada. Profaili `cli` kọ iṣeto CLI ati awọn caches ninu iwe ilana ile ti eiyan, profaili `web` n tọju ipo igba Chromium, ati akoko asiko Next.js le kọ awọn caches ni ita `/app/data`.

Lati gbiyanju eto faili gbongbo kika-nikan pẹlu profaili `base`, fi eyi pamọ bi `docker-compose.override.yml` lẹgbẹẹ `docker-compose.yml`. Ṣajọ kika ifasilẹ naa laifọwọyi.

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

Oke `/app/data` ti o wa tẹlẹ duro ni kikọ. Ṣe idanwo fifuye iṣẹ rẹ ṣaaju lilo ifasilẹ yii ni iṣelọpọ, nitori o le nilo lati kọ si awọn ọna miiran.

## Ṣiṣeto awọn irinṣẹ CLI agbalejo nigbati OmniRoute nṣiṣẹ ni Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` ati dasibodu naa** Fipamọ atunto** bọtini gbogbo kọ awọn faili bi `~/.codex/*.config.toml`. Awọn ọna yẹn nikan tumọ si nkankan lori ẹrọ nibiti CLI n ṣiṣẹ gangan. Ṣiṣe wọn sinu apoti ati awọn ilẹ kikọ ni ile ti ara eiyan naa (`/home/node` — aworan naa nṣiṣẹ `USER node`), nibiti ko si CLI agbalejo ti yoo ka a ati nibiti o ti sọ silẹ ni akoko ti a ti tun eiyan naa pada.

OmniRoute ṣe awari eyi o kọ kikọ pẹlu awọn ilana dipo ijabọ aṣeyọri ti o ko le lo: CLI jade `2`, ati API dahun `422` pẹlu `containerEphemeralTarget: true`.

### Ti ṣe iṣeduro: ṣiṣe CLI lori agbalejo, OmniRoute ni Docker

Epo naa n sin API; CLI tunto awọn irinṣẹ ogun rẹ.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Eyi ni yiyan ti o tọ nigbati Codex, Claude Code, Cursor tabi iru ṣiṣe lori kọǹpútà alágbèéká rẹ — eyiti o jẹ iṣeto deede.

### Yiyan: dè-Moke awọn ogun konfigi dirs (profaili `host` )

Ti o ba fẹ ki eiyan naa funrararẹ lati kọ atunto olupin rẹ, gbe awọn ilana sinu ati tọka `CLI_CONFIG_HOME` ni gbongbo oke. Profaili `host` ti ṣe eyi tẹlẹ:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Oke asopọ ni ohun ti o jẹ ki ọna naa ni igbẹkẹle: OmniRoute ka `/proc/self/mountinfo` ati ki o gba awọn kọwe si awọn ọna ti a gbe soke (ati si awọn ilana ti awọn ọmọ ti wa ni agbeko, eyi ti o jẹ gangan `/host-home` apẹrẹ loke) lakoko ti o tun kọ awọn ti a ko gbe.

### Sa niyeon: tunto CLIs ti ara eiyan naa (lo ni kukuru)

Nigbati CLIs n gbe nitootọ inu eiyan naa (profaili `cli` ), kikọ jẹ imomose. Kọ `--allow-container-write` si eyikeyi aṣẹ `setup-*`, tabi ṣeto `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` fun olupin naa. Ikọwe naa tẹsiwaju pẹlu ikilọ pe kii yoo ye eiyan naa.

> **Ikilọ aabo — `cli` profaili + `docker.sock` òke.** Profaili `cli` di-soke `/var/run/docker.sock` nitorinaa imudojuiwọn adaṣe inu inu le ṣe atunṣe akopọ lati daemon agbalejo (`src/lib/system/autoUpdate.ts` probes fun iho yẹn ati fo ọna Docker nigbati ko si). Ti o iho ni** a ogun-root igbekele ààlà** : ohunkohun ti o le de ọdọ rẹ iwakọ Docker daemon ogun bi root — o le ṣẹda, ṣayẹwo, da ati yọ eyikeyi eiyan lori awọn ogun. Awọn itumọ:
>
> 1. **Maṣe fi ibudo profaili `cli` han si nẹtiwọọki.** Ṣe atẹjade lori `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — profaili `cli` ti o le de ọdọ LAN yi iyipada ipele-dasibodu RCE eyikeyi sinu adehun agbalejo ni kikun. 2.** Ma ṣe so eyikeyi afikun awọn ilana agbalejo sinu profaili `cli`.** Soketi Docker pẹlu eyikeyi oke siwaju yoo fun eiyan ni kikun read/write si faili faili rẹ ati atunto agbalejo. Ti o ba nilo ohun elo kan lati rii iṣẹ akanṣe kan, ṣiṣẹ ni agbegbe pẹlu CLI alakomeji — ma ṣe gbe e sinu apoti `cli`.
>
> Ti o ko ba nilo imudojuiwọn aifọwọyi inu-eiyan, fi profaili `cli` silẹ (`COMPOSE_PROFILES=core,redis` tabi kuru). Awọn profaili miiran ko gbe iho Docker soke.
>
> Wo `docs/security/MITM-TPROXY-DECRYPT.md` (git; ko ṣe akojọpọ sinu `/docs`) fun awoṣe irokeke ti o jọmọ ni ayika MITM, ati `docs/security/SUPPLY_CHAIN.md` fun `codex`/`claude-code`/`droid`/`openclaw` alakomeji provenance pq.

## Redis Sidecar

OmniRoute gbára lé Redis láti ṣe àtìlẹ́yìn fún olùdínwọ̀n ìwọ̀n lílò tí a pín káàkiri àti cache tí a pín. A máa ń ṣàlàyé iṣẹ́ `redis` **ní gbogbo ìgbà** nínú `docker-compose.yml` (kò ní ìdènà profile kankan), ó sì máa ń bẹ̀rẹ̀ pẹ̀lú profile èyíkéyìí mìíràn.

| Àlàyé               | Iye                                         |
| ------------------- | ------------------------------------------- |
| Image               | `redis:7-alpine`                            |
| Orúkọ container     | `omniroute-redis`                           |
| Port inú            | `6379`                                      |
| Port host (àtúnṣe)  | `REDIS_PORT` (àkọ́kọ́ rẹ̀ ni `6379`)           |
| Ìsopọ̀ host (àtúnṣe) | `REDIS_BIND_HOST` (àkọ́kọ́ rẹ̀ ni `127.0.0.1`) |
| Volume              | `omniroute-redis-data` → `/data`            |
| Àyẹ̀wò ìlera         | `redis-cli ping` (àárín ìṣẹ́jú-àáyá 10)      |

Àwọn environment variable tó ní í ṣe pẹ̀lú rẹ̀:

- `REDIS_URL` — connection string tí a fi sínú app náà (`redis://redis:6379` nípa àkọ́kọ́).
- `REDIS_PORT` — ìtọ́ka port ní ẹ̀gbẹ́ host fún container Redis.
- `REDIS_BIND_HOST` — interface host tí a tẹ port náà jáde sí. Àkọ́kọ́ rẹ̀ ni `127.0.0.1`.

> **Ìdí tí loopback fi jẹ́ àkọ́kọ́:** sidecar náà ń ṣiṣẹ́ láìsí `requirepass`, àwọn
> container app sì ń dé ọ̀dọ̀ rẹ̀ lórí compose network (`redis:6379`) — port tí a tẹ̀ jáde
> wà fún àwọn irinṣẹ́ ẹ̀gbẹ́ host nìkan (`redis-cli`, `npm run dev` ti agbègbè). Títẹ̀ ẹ́ jáde lórí
> `0.0.0.0` yóò fi Redis tí kò ní ìfàṣẹsí hàn sí gbogbo host lórí LAN rẹ. Tí o bá ṣètò
> `REDIS_BIND_HOST=0.0.0.0`, tún fi `--requirepass` kun `command:` iṣẹ́ náà.

A kò dámọ̀ràn **pípa Redis** (olùdínwọ̀n ìwọ̀n lílò yóò sọ̀kalẹ̀ sí àṣàyàn àfirọ́pò inú memory). Tí o bá ní láti ṣe bẹ́ẹ̀, yọ tàbí sọ block iṣẹ́ `redis:` di comment nínú `docker-compose.yml`, tàbí ṣe scale rẹ̀ sí òdo:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

Profaili `memory` nṣiṣẹ Qdrant gẹgẹbi ile itaja fekito yiyan. Wo Eto [iranti](../frameworks/MEMORY.md) fun igba lati lo.

Fifi sori tuntun ko nilo igbesẹ afikun: `docker compose --profile memory up -d` ṣẹda iwọn didun ṣofo.

### Igbegasoke iwọn didun Qdrant ti o wa tẹlẹ

Qdrant ko ṣe atilẹyin fo awọn ẹya kekere lori ipade kan: ibẹrẹ kọọkan n ṣikiri ibi ipamọ lati ọdọ kekere ti tẹlẹ. Bibẹrẹ aworan lọwọlọwọ lori iwọn didun agbalagba le da duro ni ibẹrẹ pẹlu `Failed to read segment state`. Ṣe igbesẹ iwọn didun `omniroute-qdrant-data` nipasẹ alemo tuntun ti kekere kọọkan ṣaaju ki o to bẹrẹ faili kikọ tuntun.

1. Duro ọkọ ayọkẹlẹ ẹgbẹ ki o fi ẹda iwọn didun pamọ sinu itọsọna lọwọlọwọ:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Bẹrẹ kọọkan ti ikede lẹẹkan, ni ibere. Loop naa duro ni ẹya akọkọ ti ko bẹrẹ tabi ko ṣetan:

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

3. Bẹrẹ ẹgbẹ-ẹgbẹ lẹẹkansi: `docker compose --profile memory up -d`.

Rekọja awọn ẹya ti iwọn rẹ ti ṣiṣẹ tẹlẹ. OmniRoute v3.8.55 ati awọn ti tẹlẹ bawa Qdrant v1.12.4, ati v3.8.56 bawa v1.17.1; lupu bẹrẹ ni v1.17.1 nitori pe o ṣii ibi ipamọ ti a kọ nipasẹ v1.12.4.

Ti igbesẹ kan ba kuna, yọ apoti `qdrant-upgrade` kuro ki o mu `qdrant-storage.tgz` pada si iwọn didun ṣaaju ki o to gbiyanju lẹẹkansi. OmniRoute n ṣiṣẹ lọwọ lakoko: igbapada ṣubu pada si ile itaja agbegbe nigbati Qdrant ko le de ọdọ.

## Ṣiṣejade Ṣiṣejade

Fun aworan iṣelọpọ ti o ya sọtọ ti n ṣiṣẹ lẹgbẹẹ dev, lo `docker-compose.prod.yml`.

| Ẹ̀kúnrẹ́rẹ́                | Iye                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Faili                   | `docker-compose.prod.yml`                                                           |
| Aiyipada Dasibodu ibudo | `PROD_DASHBOARD_PORT=20130` (a ya aworan si `${DASHBOARD_PORT:-20128}` inu)         |
| Ibudo API aiyipada      | `PROD_API_PORT=20131`                                                               |
| Aworan                  | `omniroute:prod` (ti a ṣe lati ibi-afẹde `runner-cli` )                             |
| Redis eiyan             | `omniroute-redis-prod` (`redis:8.8.6`, iwọn didun `redis-prod-data` igbẹhin)        |
| Iwọn data               | `omniroute-prod-data` (ti a npè ni, tẹsiwaju kọja awọn atunṣe)                      |
| Awọn ayẹwo ilera        | `node healthcheck.mjs` + `redis-cli ping`, pẹlu `depends_on` gated lori Redis ilera |

Bi o ṣe le lo:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Akopọ prod n ṣiṣẹ ni afiwe pẹlu dev compose (awọn orukọ apoti oriṣiriṣi, awọn ebute oko oju omi, ati awọn iwọn didun), nitorinaa o le tẹsiwaju aṣetunṣe ni agbegbe lakoko ti iṣelọpọ duro.

## Awọn ipele Dockerfile

Ibi ipamọ naa n gbe Dockerfile ipele-pupọ (`Dockerfile`). Awọn ipele mẹrin ti farahan; mu `target` ọtun fun ọran lilo rẹ.

| Ipele         | Aworan mimọ           | Idi                                                                                                                                                                                                                                                                                 |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Ṣe fifi sori ẹrọ deps (`npm ci --legacy-peer-deps`) ati ṣiṣe `npm run build` (Turbopack nipasẹ aiyipada — wo awọn orisun akoko Kọ ni isalẹ)                                                                                                                                         |
| `runner-base` | `node:26-trixie-slim` | Akoko ṣiṣe iṣelọpọ pẹlu iṣelọpọ imurasilẹ Next.js.** Ko si olupese CLIs dipọ.**                                                                                                                                                                                                     |
| `runner-cli`  | `runner-base`         | Ṣe afikun `git`, `docker.io`, `docker-compose` ati CLIs agbaye: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Yan eyi fun awọn ṣiṣan iṣẹ aṣoju.**                                                                                                            |
| `runner-web`  | `runner-base`         | Ṣafikun Playwright + aṣawakiri Chromium kan (`--with-deps`) fun awọn olupese igba wẹẹbu: `gemini-web`, `claude-web`, `claude-turnstile`.** Mu eyi nigbati o ba lo awọn olupese naa** — aworan itele naa kuna ni akoko ibeere laisi rẹ (wo akọsilẹ `-web` labẹ Awọn ikanni Tu silẹ). |

Kọ ibi-afẹde kan pato pẹlu ọwọ:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Àiya (DHI) iyatọ

`Dockerfile.hardened` jẹ aworan ijade fun awọn imuṣiṣẹ aṣoju-nikan. O ṣe idaako ohun elo OmniRoute lati aworan `runner-base` sinu pinni-pinni Docker Hardened Images (DHI) Node asiko ṣiṣe ati ṣiṣe bi UID/GID `1000:1000`. Iyatọ naa ko ni tag ti a tẹjade sibẹsibẹ. Kọ ni agbegbe lẹhin ti o wọle si `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Awọn ọkọ oju-omi akoko asiko laisi ikarahun, npm, libsecret, tabi olupese ti o ṣajọpọ CLIs. Awọn ẹya ti o ṣe ifilọlẹ CLIs wọnyẹn, fi awọn iṣẹ ifibọ sori ẹrọ nipasẹ npm, ka Linux keychain nipasẹ libsecret, tabi ṣiṣe awọn aṣẹ nipasẹ `sh` ko si. Tunṣe ati tunṣe lati ọdọ agbalejo lati ṣe imudojuiwọn aworan naa. Dasibodu ko le mu dojuiwọn ni aaye. Aworan naa fo `check-permissions.sh`, nitorina ko ṣe kilọ nipa iwọn didun data ti a ko kọ tabi lo awọn ayipada ipilẹ-akoko asiko-ṣiṣe.

### Kọ-akoko oro

Mẹta kọ awọn args ṣakoso kini awọn idiyele ipele `builder`. Wọn jẹ akoko-kikọ nikan — `OMNIROUTE_MEMORY_MB` (isalẹ) jẹ lọtọ, koko asiko.

| Kọ arg                      | Aiyipada | Ipa                                                                                           |
| --------------------------- | -------- | --------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`      | `0` kọ pẹlu apo-iwe wẹẹbu: iranti tente oke kekere, o lọra. `1` jade sinu Turbopack.          |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`   | V8 òkìtì òkìtì (`--max-old-space-size`) fún `next build` ti a ti fọ́.                          |
| `OMNIROUTE_BUILD_WORKERS`   | `2`      | Awọn ifunni `CIRCLE_NODE_TOTAL`; Nigbamii ti n gba `workers = N - 1` fun gbigba data oju-iwe. |

`OMNIROUTE_BUILD_WORKERS` ni ẹni lati gbe soke lori akọle nla ati ọkan lati fura nigbati ile ti o ni ihamọ ba ku** lẹhin** `✓ Compiled successfully`. Oṣiṣẹ data oju-iwe kọọkan jẹ ilana tirẹ, ati bẹ naa obi `next build` funrararẹ; ẹda VPS laaye kan (ọrọ #7518) ṣe iwọn RSS ti ilana kọọkan ni ~ 4.5 GB ni ominira ti asia okiti `NODE_OPTIONS` (Turbopack ṣe akopọ ni iranti native/Rust ni ita òkiti V8). Aiyipada ti `2` (osise → 1, lapapọ awọn ilana 2) jẹ iwọn fun awọn asare 16 GB /4 vCPU GitHub ti o gbalejo ti nlo opo gigun ti epo. Ni `8` (awọn oṣiṣẹ → 7) ti olusare ti pari iranti ati buildkit kuna igbesẹ pẹlu `ResourceExhausted: ... cannot allocate memory`; `3` (awọn oṣiṣẹ → 2) ko ni ibamu ni kete ti a ti wọn RSS ilana fun-ila taara dipo ti oye. `tests/unit/docker-build-memory-budget.test.ts` ṣe isiro lodi si nọmba ti wọn wọn ko si kuna ti boya koko ba dagba ju olusare.

Turbopack ṣe akopọ ni iranti ipata abinibi ti o ngbe** ita** òkiti V8, nitorina `OMNIROUTE_BUILD_MEMORY_MB` ko ni dè e. Lori agbalejo kan pẹlu orule iranti itumọ naa jẹ SIGKILLed nipasẹ apaniyan OOM laisi ọrọ aṣiṣe ni gbogbo — o kan duro aarin-`Creating an optimized production build`, eyiti o ka bi idorikodo dipo iranti-jade. Ti o ni idi ti awọn aiyipada `Dockerfile` si webpack (`OMNIROUTE_USE_TURBOPACK=0`), ko dabi `npm run dev` / `npm run build`, nibiti Turbopack jẹ aiyipada koodu: `docker build .` igboro ti ko ni awọn args kọ (kini Railway ati awọn ọmọ-ogun titẹ-ọkan miiran nṣiṣẹ) ko gbọdọ ku ni ipalọlọ lori akọle ti o ni iranti. Awọn aworan ti a tẹjade tẹlẹ kọja `OMNIROUTE_USE_TURBOPACK=0` ni gbangba ni `docker-publish.yml`. Lori olupilẹṣẹ pẹlu ọpọlọpọ RAM, jade sinu Turbopack fun kikọ yiyara:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` ti ṣiṣẹ, nitorina `next build` nṣiṣẹ obi kan** ati** ilana oṣiṣẹ ati ọkọọkan ọlá `OMNIROUTE_BUILD_MEMORY_MB` lọtọ. Ṣe iwọn aja eiyan loke aijọju lẹmeji iye yẹn, kii ṣe lẹẹkan.

Tiwọn lori igi yii (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler   | Aja aja        | Abajade                        |
| --------- | -------------- | ------------------------------ |
| Turbopack | 8 GiB / 16 GiB | OOM-pa ni mejeji, ipalọlọ      |
| apo wẹẹbu | 8 GiB          | kọ osise SIGKILLed             |
| apo wẹẹbu | 12 GiB         | ṣe aṣeyọri, peaked ni 11.1 GiB |

### Awọn aiyipada asiko-ṣiṣe

Awọn aiyipada ti a gbejade nipasẹ `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Iwa iranti ni Docker:

- Aworan naa ṣeto `OMNIROUTE_MEMORY_MB=1024` o si gba `NODE_OPTIONS=--max-old-space-size=1024` lati ọdọ rẹ.
- Ilana olupin gangan ti bẹrẹ nipasẹ olupilẹṣẹ imurasilẹ, eyiti o ka `OMNIROUTE_MEMORY_MB` ati fikun `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Node nlo iye `--max-old-space-size` ti o kẹhin ti o kẹhin, nitorina eto `OMNIROUTE_MEMORY_MB` n ṣakoso opin okiti Docker ti o munadoko.
- Nitoripe aworan nigbagbogbo ṣeto rẹ, ifilọlẹ ti ararẹ RAM-calibrated fallback ko kan labẹ Docker. Gbe soke ni gbangba fun fifuye iṣẹ (tabili ni isalẹ). `2048` tun kere ju fun aṣoju koodu `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Akoko ṣiṣe RAM fun awọn aṣoju ifaminsi

1 GiB Docker aiyipada jẹ ilẹ dashboard/light-chat kan, kii ṣe iwọn iṣelọpọ kan. Awọn ara `POST /v1/responses` gigun (awọn ọgọọgọrun ti awọn ifiranṣẹ, awọn mewa ti awọn irinṣẹ) ṣe idaduro ọpọ awọn aworan inu-iranti lakoko funmorawon. Awọn ibeere ami-ami ~ 3 MiB / ~ 750k meji ti fagile V8 ni a** 12 GiB** aaye atijọ (`FATAL ERROR: Reached heap limit`) ati tun lu 16 GiB cgroup OOM. Wo [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Iwọn** cgroup `--memory` loke okiti** — awọn buffers abinibi, SQLite, ati awọn agbedemeji funmorawon joko ni ita V8.

| Agbara iṣẹ                             | `OMNIROUTE_MEMORY_MB`    | Apoti / akojọpọ     | Awọn akọsilẹ                                                                                |
| -------------------------------------- | ------------------------ | ------------------- | ------------------------------------------------------------------------------------------- |
| Dasibodu, ọkan ina iwiregbe            | `1024` (aiyipada aworan) | ≥2 GiB              |                                                                                             |
| Aṣoju ifaminsi kan (Claude/Codex/Grok) | `8192`                   | ≥10 GiB             | Aṣoju igba-ọkan `/v1/responses`                                                             |
| Meji nigbakanna gun `/v1/responses`    | `10240`–`12288`          | ≥12–16 GiB          | Tiwọn V8 abort ni ~ 12 GiB òkiti                                                            |
| Meta + igbakanna gun àrà               | ma ṣe lori ilana kan     | serialize / diẹ RAM | Gbigba iwuwo iwuwo aiyipada jẹ 1 ninu ọkọ ofurufu; igbega o lai RAM reintroduces awọn abort |

`omniroute serve` lori awọn calibrates irin igboro ~ 35% ti RAM (clamped `[512, 4096]`) nigbati `OMNIROUTE_MEMORY_MB` jẹ** unset** . Docker nigbagbogbo ṣeto `1024`, ki odiwọn ko ṣiṣẹ ni aworan osise.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Àwọn Àyípadà Àyíká Pàtàkì

Ní àfikún sí àwọn iye àìyípadà tí a ṣàkọsílẹ̀ sínú [ENVIRONMENT.md](../reference/ENVIRONMENT.md), àwọn àyípadà wọ̀nyí ṣe pàtàkì jù lọ nígbà tí a bá ń ṣiṣẹ́ lábẹ́ Docker:

| Àyípadà                       | Ète                                                                                                                                                                                                                                                   | Iye àìyípadà                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Àṣírí tí a pín fún afárá WebSocket. **Ó jẹ́ dandan ní production** — ṣètò rẹ̀ sí okùn aláìlétò tó lágbára.                                                                                                                                              | kò tíì ṣètò (a gbọ́dọ̀ pèsè rẹ̀) |
| `REDIS_URL`                   | Okùn ìsopọ̀ fún olùdínwọ̀n ìwọ̀n ìbéèrè / ibi ìpamọ́ cache                                                                                                                                                                                                | `redis://redis:6379`          |
| `REDIS_PORT`                  | Port ẹ̀gbẹ́ host fún container Redis tó wà nínú àkójọpọ̀                                                                                                                                                                                                 | `6379`                        |
| `REDIS_BIND_HOST`             | Interface host tí a tẹ̀jáde port Redis tó wà nínú àkójọpọ̀ sí (loopback àyàfi tí o bá fi AUTH kún un)                                                                                                                                                   | `127.0.0.1`                   |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Path host tí a mount sínú profile `cli` ní `/workspace/omniroute` fún àwọn ìṣàn-iṣẹ́ ìmúdójúìwọ̀n ara-ẹni                                                                                                                                               | `.` (directory lọ́wọ́lọ́wọ́)      |
| `OMNIROUTE_MEMORY_MB`         | Òpin heap Node ní àkókò iṣẹ́ fún server Docker standalone; ó borí iye àìyípadà image tó wà lókè. Àwọn agent tó ń kọ code: `8192`+ (wo [RAM ní àkókò iṣẹ́](#runtime-ram-for-coding-agents)).                                                             | `1024`                        |
| `DASHBOARD_PORT` / `API_PORT` | Borí àwọn port tí a ṣí síta fún dashboard (20128) àti API (20129)                                                                                                                                                                                     | `20128` / `20129`             |
| `APP_BIND_HOST`               | Interface host tí docker-compose ń tẹ̀jáde dashboard/API/àwọn port live-WS sí. Pẹ̀lú `REQUIRE_API_KEY=false` (iye àìyípadà), `0.0.0.0` ń ṣí proxy `/v1` aláìlórúkọ sí LAN — mú un gbòòrò nìkan pẹ̀lú `REQUIRE_API_KEY=true` tàbí reverse proxy ní iwájú. | `127.0.0.1`                   |
| `CLIPROXY_BIND_HOST`          | Interface host tí docker-compose ń tẹ̀jáde sidecar `cliproxyapi` sí — data volume rẹ̀ ni àwọn ẹ̀rí ìdánimọ̀ provider wà.                                                                                                                                  | `127.0.0.1`                   |
| `OMNIROUTE_PLUGINS_DIR`       | Directory tí scanner plugin ní àkókò iṣẹ́ ń kà, tí ó sì ń fi àwọn plugin sí. Ṣètò rẹ̀ nígbà tí a bá bind-mount àwọn plugin: iye àìyípadà ń tẹ̀lé `HOME`, èyí tí image kan lè má ṣe export.                                                               | `~/.omniroute/plugins`        |
| `OMNIROUTE_BASE_PATH`         | Subpath URL nígbà tí a bá tẹ̀jáde app lẹ́yìn reverse proxy (fún àpẹẹrẹ, `/omniroute`)                                                                                                                                                                   | _(òfo = root)_                |
| `NEXT_PUBLIC_BASE_URL`        | Origin browser gbogbogbò tó ní subpath nínú (fún àpẹẹrẹ, `https://host/omniroute`)                                                                                                                                                                    | kò tíì ṣètò                   |
| `PROD_DASHBOARD_PORT`         | Port dashboard ẹ̀gbẹ́ host fún `docker-compose.prod.yml`                                                                                                                                                                                                | `20130`                       |
| `CLIPROXYAPI_PORT`            | Port ẹ̀gbẹ́ host fún sidecar `cliproxyapi`                                                                                                                                                                                                              | `8317`                        |

## Aṣoju yiyipada lori ọna-ọna kan (Traefik / nginx)

Next.js `basePath` is compiled into the standalone bundle. OmniRoute records the baked value in a sentinel file at the app root (written during `npm run build`; read by `scripts/docker/ensure-docker-base-path.mjs`) and compares it with `OMNIROUTE_BASE_PATH` when the container starts. When they differ and the image was built for the domain root, the entrypoint rewrites the standalone manifests, the embedded `basePath`/`assetPrefix` literals (Next 16 renders SSR asset URLs from `assetPrefix` alone — the patcher mirrors the subpath into it), the baked `/_next/static` asset URLs (client-reference manifests, media imports, prerendered error pages) and the client `process.env` shim before `node dev/run-standalone.mjs` runs.

### Kọ kikọ (a ṣe iṣeduro)

Ṣeto awọn oniyipada mejeeji ni `.env`, lẹhinna tun ṣe ki aworan naa ati akoko asiko gba:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` siwaju `OMNIROUTE_BASE_PATH` bi Docker Kọ-arg ati bi oniyipada ayika asiko.

### Aworan root ti a ti kọ tẹlẹ + asiko ṣiṣe subpath

Awọn aworan `cheaperinference/omniroute:*` ti a tẹjade jẹ itumọ fun gbongbo agbegbe naa. O tun le ṣeto `OMNIROUTE_BASE_PATH` ni akoko asiko; eiyan abulẹ awọn lapapo lẹẹkan lori ibẹrẹ. Papọ pẹlu orisun ti gbogbo eniyan ti o baamu:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Tunto aṣoju yiyipada lati dari awọn** kun** ona ita (maṣe yọ ìpele). Traefik yẹ ki o dari `PathPrefix(`/ omniroute `)` si apoti laisi `StripPrefix`, nitorina Next.js gba `/omniroute/...` ati ṣiṣe awọn ohun-ini lati `/omniroute/_next/...`.

Ṣiṣayẹwo ilera Docker ṣe iwadii aaye ipari ipari igbesi aye `/healthz` iwuwo fẹẹrẹ pẹlu `OMNIROUTE_BASE_PATH` ti nṣiṣe lọwọ. `/api/monitoring/health` wa fun awọn iwadii human/dashboard ; lati tọka apoti HEALTHCHECK pada si (fun apẹẹrẹ fun imuse ilera ti o jinlẹ), ṣeto `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Ọna naa jẹ a** jin** ṣayẹwo (akojọ ibojuwo DB + ) — yẹ fun Docker `HEALTHCHECK` ti o ba jade pada, ṣugbọn** kii ṣe** fun Kubernetes `livenessProbe` awọn aaye arin.

Fun awọn akọrin (Kubernetes, Nomad, ati bẹbẹ lọ):

| Iwadi            | Fẹ                                                                      | Yẹra fun                                          |
| ---------------- | ----------------------------------------------------------------------- | ------------------------------------------------- |
| Igbesi aye       | HTTP `GET /livez`, tabi TCP lori ibudo akọkọ (`PORT`, aiyipada `20128`) | `/api/monitoring/health` bi liveness              |
| Imurasilẹ        | HTTP `GET /healthz`                                                     | Awọn akoko wiwọ ti o tọju iṣẹlẹ-lupu nšišẹ bi okú |
| Jin / apoti dudu | `/api/monitoring/health`                                                | —                                                 |

`/healthz` ṣe ijabọ ilana igbesi aye (`ok` / `starting` / `stopping`). `/livez` jẹ ilana-laaye nikan (200 nigbakugba ti olutọju le ṣiṣẹ; ko duro fun imurasilẹ). Awọn mejeeji tun ṣiṣẹ lori lupu iṣẹlẹ Node kanna bi mimu ibeere, nitorinaa katalogi ti o ni asopọ Sipiyu tabi iṣẹ funmorawon le ṣe idaduro wọn — nšišẹ ≠ ti ku. Fẹ igbesi aye TCP ti akoko ṣiṣewadii HTTP ba jade. Itọsọna iwadii ni kikun: [Itọsọna abojuto — Kubernetes awọn iṣeduro iwadii](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Kọ pẹlu Caddy (HTTPS Auto-TLS)

OmniRoute le ṣe afihan ni aabo ni lilo ipese SSL laifọwọyi ti Caddy. Rii daju pe DNS ti agbegbe rẹ Awọn aaye igbasilẹ kan si IP olupin rẹ.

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

Caddy ṣeto awọn akọle firanšẹ siwaju boṣewa fun eiyan ti oke. OmniRoute nlo `NEXT_PUBLIC_BASE_URL` gẹgẹbi ipilẹṣẹ gbangba ti canonical fun OAuth callbacks ati awọn ọna asopọ ti gbogbo eniyan ti ipilẹṣẹ; Dasibodu ti a fọwọsi kọwe lo awọn ibeere orisun-kanna pẹlu aabo CSRF igba-igba. Mu `OMNIROUTE_TRUST_PROXY` ṣiṣẹ nikan fun awọn imuṣiṣẹ ilọsiwaju nibiti o ti mọọmọ fẹ OmniRoute lati gba orisun ti gbogbo eniyan lati awọn akọle ti o gbẹkẹle dipo iṣeto ni gbangba.

## Cloudflare Quick Tunnel

Àtìlẹ́yìn dashboard fún àwọn ìmúṣiṣẹ́ Docker ní **Cloudflare Quick Tunnel** tí a lè ṣiṣẹ́ pẹ̀lú títẹ̀ ẹ̀ẹ̀kan ní `Dashboard → Endpoints`. Ṣíṣe é fún ìgbà àkọ́kọ́ yóò ṣe ìgbàsílẹ̀ `cloudflared` nígbà tí a bá nílò rẹ̀ nìkan, bẹ̀rẹ̀ tunnel ìgbà díẹ̀ sí endpoint `/v1` rẹ lọ́wọ́lọ́wọ́, yóò sì fi URL `https://*.trycloudflare.com/v1` tí a ṣẹ̀dá hàn ní tààrà lábẹ́ URL gbogbogbò rẹ déédéé.

A lè fi àwọn paneli tunnel endpoint (Cloudflare, Tailscale, ngrok) hàn tàbí fi wọ́n pamọ́ láti `Settings → Appearance` láìyí ipò tunnel tó ń ṣiṣẹ́ padà.

### Àwọn Àkíyèsí Tunnel

- Àwọn URL Quick Tunnel jẹ́ ti ìgbà díẹ̀, wọ́n sì máa ń yí padà lẹ́yìn gbogbo ìbẹ̀rẹ̀ tuntun.
- A kì í dá àwọn Quick Tunnel padà láìfọwọ́yí lẹ́yìn ìbẹ̀rẹ̀ tuntun OmniRoute tàbí container. Ṣe wọ́n ṣiṣẹ́ lẹ́ẹ̀kan sí i láti dashboard nígbà tí a bá nílò wọn.
- Ìfisórí tí a ń ṣàkóso ń ṣe àtìlẹ́yìn fún Linux, macOS, àti Windows lórí `x64` / `arm64` lọ́wọ́lọ́wọ́.
- Àwọn Quick Tunnel tí a ń ṣàkóso máa ń lo ìgbékalẹ̀ HTTP/2 gẹ́gẹ́ bí àtúnṣe àkọ́kọ́ láti yẹra fún àwọn ìkìlọ̀ buffer QUIC UDP aláriwo nínú àwọn àyíká container tí a ní ààlà. Ṣètò `CLOUDFLARED_PROTOCOL=quic` tàbí `auto` bí o bá fẹ́ ìgbékalẹ̀ mìíràn.
- Àwọn image Docker ní àwọn gbòǹgbò CA ètò nínú, wọ́n sì ń fi wọ́n ránṣẹ́ sí `cloudflared` tí a ń ṣàkóso, èyí tó ń dènà ìkùnà ìgbẹ́kẹ̀lé TLS nígbà tí tunnel bá ń bẹ̀rẹ̀ nínú container.
- Ṣètò `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` bí o bá fẹ́ kí OmniRoute lo binary tó ti wà tẹ́lẹ̀ dípò ṣíṣe ìgbàsílẹ̀ tuntun.

## Aworan Tags

| Aworan                       | Tag      | Iwọn                            | Apejuwe                                                         |
| ---------------------------- | -------- | ------------------------------- | --------------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB fisinuirindigbindigbin | Ti o ga julọ** atejade** SemVer iduroṣinṣin (kii ṣe git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB fisinuirindigbindigbin | Pin kilasi tag yii fun GitOps                                   |

Awọn aworan kanna ni a tẹjade si awọn ibi-ipamọ mẹta, pẹlu awọn idawọle ti ile-iṣọkan kanna: `cheaperinference/omniroute` (Docker Hub, agbari Inference ti o din owo, lati 3.8.53 lori), `ghcr.io/cheaper-inference/omniroute` ati ogún `diegosouzapw/omniroute`, eyiti o tọju itan-akọọlẹ fa rẹ ati tun gba gbogbo idasilẹ. Awọn imuṣiṣẹ `diegosouzapw/omniroute` ti o wa tẹlẹ tọju imudojuiwọn; yiyipada orukọ aworan jẹ iyan. ikanni itusilẹ ṣaaju `:next` / `:next-web` ni isalẹ jẹ atẹjade si `diegosouzapw/omniroute` ati GHCR nikan.

Afihan ọpọlọpọ-Syeed: `linux/amd64` + `linux/arm64` abinibi (Apple Silicon, AWS Graviton, Rasipibẹri Pi). Docker yan faaji ti o baamu laifọwọyi; kọja `--platform linux/amd64` ti o ba nilo lati fi agbara mu apẹẹrẹ AMD64 lori awọn ogun ARM.

<a id="release-channels"></a>

### Tu awọn ikanni

OmniRoute ṣe atẹjade awọn ikanni Docker lọtọ fun awọn idasilẹ iduroṣinṣin, idanwo-itusilẹ ti nṣiṣe lọwọ, ati awọn kikọ idagbasoke.

| ikanni                          | Orisun                                      | Iyipada                      | Iṣeduro lilo                                                                                                                        |
| ------------------------------- | ------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned silẹ                       | Aileyipada                   | Awọn imuṣiṣẹ iṣelọpọ ti o pin idasilẹ gangan                                                                                        |
| `:latest` / `:latest-web`       | Ti o ga julọ** atejade** SemVer idurosinsin | Atọka iduroṣinṣin mutable    | Tẹle awọn idasilẹ iduroṣinṣin** lẹhin** a SemVer atejade ise — ṣe** kii ṣe** orin `main` tabi awọn iṣẹ `release/v*` ti a ko tu silẹ |
| `:next` / `:next-web`           | Ẹka `release/v*` aiyipada lọwọlọwọ          | Atọka itusilẹ ti o le yipada | Awọn atunṣe idanwo ti o ti de lori ẹka itusilẹ ti nṣiṣe lọwọ ṣugbọn ko tii wa ni idasilẹ iduroṣinṣin                                |
| `:main` / `:main-web`           | ẹka `main`                                  | Atọka idagbasoke iyipada     | Idagbasoke ati idanwo iṣọpọ nikan                                                                                                   |

#### Awọn olupese aaye ayelujara: awọn aworan `-web`

Gbogbo ikanni ti o wa loke ni ilọpo meji bi tag `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), ti a ṣe lati ipele `runner-web` — aworan kanna pẹlu Playwright ati aṣawakiri Chromium kan. Awọn ọkọ oju-omi aworan itele** laisi** Chromium; `gemini-web`, `claude-web` ati `claude-turnstile` nilo rẹ.

Ikuna naa ti da duro, kii ṣe akoko ibẹrẹ: awọn olupese wọnyẹn ṣe atokọ awọn awoṣe wọn ati ṣafihan bi a ti sopọ ninu dasibodu, ati pe ibeere akọkọ nikan kuna pẹlu

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Ti o ba lo awọn olupese wọnyẹn, fa aami `-web` ti ikanni ti o ti wa tẹlẹ lori — ko si ohun miiran ti o yipada. Lori fifi sori npm/CLI (ko si aworan Docker ), nkan ti o padanu deede ni alakomeji aṣawakiri: ṣiṣe `npx playwright install chromium` lori agbalejo naa.

#### Lilo ikanni iṣaaju-itusilẹ

Ikanni `next` ti tun ṣe lori gbogbo titari si ẹka aiyipada `release/v*` lọwọlọwọ ati pe o jẹ atẹjade fun mejeeji AMD64 ati ARM64. Awọn ẹka itọju agbalagba ko le ṣe atunkọ rẹ. Ikanni naa n pese aworan ti o le fa fun awọn atunṣe ti o ti dapọ si ẹka idasilẹ ti nṣiṣe lọwọ ṣaaju ki o to ge aami iduro ti o tẹle.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Fun Docker Ṣajọ, fagile aami aworan ti o lo nipasẹ profaili ti o yan, lẹhinna fa ati tun iṣẹ naa ṣe:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Ailewu ati rollback

`next` jẹ ikanni itusilẹ to leefofo loju omi. O le yipada lori eyikeyi titari si ẹka idasilẹ ti nṣiṣe lọwọ ati pe o jẹ** ko ṣe atilẹyin fun lilo iṣelọpọ** . Pin ohun kikọ silẹ aworan lakoko ti o n ṣe iṣiro kikọ kan pato:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Ṣaaju idanwo, ṣe afẹyinti iwọn didun data OmniRoute tabi itọsọna data ti a fi dipọ. Lati yi pada, mu pada ẹya iduro ti o ti lo tẹlẹ tabi daajẹ ki o tun ṣe eiyan naa:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Ẹka-itusilẹ ko le gbe `latest` lailai; Ẹya atunmọ iduro ti o yẹ nikan le ṣe igbega itọka iduroṣinṣin. Awọn aworan `next` ni idaduro ayewo aworan itusilẹ ati dinamọ ẹnu-ọna ailagbara-CIRITICAL.

**`latest` kii ṣe iṣeduro owo fun git.** Awọn atunṣe ti a dapọ lori `main` tabi lori ẹka `release/v*` ti nṣiṣe lọwọ jẹ** kii ṣe** ni `:latest` titi aworan SemVer iduroṣinṣin yoo fi gbejade ati pe iṣẹ atẹjade n ṣe agbega `:latest` (idasilẹ kanna bii SemVer yẹn). Ti `latest` ba dabi didi nigba ti GitHub ti ṣe afihan atunṣe tẹlẹ, fa `:next` lati ṣe idanwo ẹka idasilẹ tabi duro de aami SemVer.

| O fẹ                                                           | Lo                                  |
| -------------------------------------------------------------- | ----------------------------------- |
| GitOps / iṣelọpọ ti ko gbọdọ fiseete                           | Pin `:X.Y.Z` (tabi aworan daijesti) |
| Tẹle awọn iduro ti a tẹjade ati gba atunda lori itusilẹ kọọkan | `:latest`                           |
| Ṣe idanwo awọn iṣẹ `release/v*` ti a ko tu silẹ                | `:next` (kii ṣe iṣelọpọ)            |
| `main`                                                         | `:main` (kii ṣe iṣelọpọ)            |

## Àwọn ìmúdójúìwọ̀n Dashboard nínú Docker

Container àwòrán tí a ti tẹ̀jáde kò lè rọ́pò ara rẹ̀. Nígbà tí OmniRoute bá ṣàwárí pé òun ń ṣiṣẹ́ nínú
container kan (kò sí checkout `.git`, kì í ṣe ìfisórí npm), àsìá ìmúdójúìwọ̀n dashboard ojúlé yóò fi
àṣẹ host tí a ó ṣiṣẹ́ hàn dípò àwọn ìtọ́ni npm/git, pẹ̀lú bọ́tìnì ìṣàdàkọ:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Orúkọ service náà wá láti `AUTO_UPDATE_SERVICE` (àkọ́kọ́bẹ̀rẹ̀ jẹ́ `omniroute`, service tó wà nínú
`docker-compose.selfhost.yml`). `pull` kàn ń ṣí àmì tó ń yípadà (`latest`, `next`); pẹ̀lú àmì
`:X.Y.Z` tí a ti dè mọ́ ẹ̀yà kan, kọ́kọ́ ṣàtúnṣe àmì náà.

### Àwọn ìmúdójúìwọ̀n ọlọ́kan-tẹ̀ pẹ̀lú fáìlì ìmúnṣiṣẹ́ host

Láti jẹ́ kí **Ṣe Ìmúdójúìwọ̀n Báyìí** máa ṣiṣẹ́ láì gbe `/var/run/docker.sock` sókè (èyí tó ń fún container
ní àṣẹ root lórí host — wo ìkìlọ̀ profile `cli` lókè), ṣètò `DOCKER_UPDATE_TRIGGER_FILE` lórí
service OmniRoute kí o sì ṣiṣẹ́ olùṣọ́ kan lórí host:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Ọ̀nà náà gbọ́dọ̀ wà nínú `DATA_DIR` (àwọn iye ìbátan máa ń yanjú ní ìbámu pẹ̀lú rẹ̀); ohunkóhun mìíràn ni a
ó kọ̀. **Ṣe Ìmúdójúìwọ̀n Báyìí** yóò kọ `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` sínú
fáìlì náà, dáhùn pẹ̀lú `202`, dashboard náà yóò sì máa ṣàyẹ̀wò `/api/system/version` títí ẹ̀yà tuntun
yóò fi bẹ̀rẹ̀ sí í ṣiṣẹ́, lẹ́yìn náà yóò tún kojú. OmniRoute kì í ṣiṣẹ́ shell tàbí àṣẹ Docker rárá ní ipò yìí. Gẹ́gẹ́ bí gbogbo
ìgbésẹ̀ ìmúdójúìwọ̀n, àwọn client loopback/LAN nìkan ni a ti ń gba ìbéèrè náà lọ́wọ́ wọn.

Ìtọ́kasí data tí a so mọ́ bind ń fún host ní ọ̀nà tó dúró ṣinṣin láti máa ṣọ́. Àwọn unit `systemd` àpẹẹrẹ
(ṣàtúnṣe `/srv/omniroute` sí ìtọ́kasí tó ní fáìlì compose rẹ àti `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Ṣọ́ àwọn ìbéèrè ìmúdójúìwọ̀n dashboard OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Fa container OmniRoute kalẹ̀ kí o sì tún un ṣẹ̀dá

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

Service náà máa ń yọ ìbéèrè náà kúrò kí ó tó fa àwòrán náà kalẹ̀, kí ìṣiṣẹ́ tó kùnà má bà á lọ sínú ìyípo. Láìsí
`DOCKER_UPDATE_TRIGGER_FILE`, dashboard náà yóò tẹ̀síwájú pẹ̀lú ìlànà àṣẹ ọwọ́.

## Wiwa: aiyipada SQLite jẹ ẹda-ẹyọkan

Iṣura Docker / Kubernetes OmniRoute jẹ** Ilana Node kan + ọkan SQLite onkqwe** . Ga wiwa ni** ko ni atilẹyin** lori topology yẹn.

| Ihamọ                          | Abajade                                                                                                                                                                                                                                                                                                         |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Àdàkọ ẹyọkan                   | Ṣe** kii ṣe** irẹjẹ awọn imuṣiṣẹ ọja nipa sisọ awọn ẹda si faili SQLite kan. SQLite serializes kọwe, ṣugbọn awọn opin ilana-ilana OmniRoute ati awọn caches ko ni ipoidojuko, ati mimu-pada sipo data le fi ilana miiran silẹ si faili atijọ. Lori awọn iwọn nẹtiwọki bii NFS tabi CIFS, faili naa tun le bajẹ. |
| Tun / tun bẹrẹ                 | **Ilọkuro ni kikun** ti SSE in-flight, awọn akoko dasibodu, ati ipo iranti. Gbogbo ti sopọ ni ose silẹ. Awọn ibeere titun lakoko ferese opin-opin gba aṣoju-pada**`502 Bad Gateway: Unknown error`** , kii ṣe awọn onibara OmniRoute JSON — ko le ṣe iyatọ eyi lati ikuna olupese (#11015).                     |
| Lupu iṣẹlẹ kanna bi `/healthz` | Katalogi nšišẹ tabi ami funmorawon le ṣe idaduro awọn iwadii. Ni Kubernetes, akoko igbesi aye kukuru kan le fa ki kubelet tun bẹrẹ** nikan** ajọra.                                                                                                                                                             |

**Matrix ibere** (wo tun [Kubernetes awọn iṣeduro iwadii](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Iwadii       | Àfojúsùn                                                 | Maṣe lo                                           |
| ------------ | -------------------------------------------------------- | ------------------------------------------------- |
| Igbesi aye   | TCP on `PORT` (default `20128`), or soft HTTP `/healthz` | `/api/monitoring/health`                          |
| Imurasilẹ    | HTTP `GET /healthz`                                      | Awọn akoko wiwọ ti o tọju iṣẹlẹ-lupu nšišẹ bi okú |
| Jin / eniyan | `/api/monitoring/health`                                 | Aládàáṣiṣẹ kubelet liveness                       |

**Awọn ilọsiwaju:** reti gbogbo igba lati ju silẹ. Sisan awọn onibara ti o ba le; ko si imudojuiwọn yiyi lori aiyipada SQLite. Docker tun bẹrẹ awọn ilana tun bẹrẹ apoti kan ti o jade. Ijabọ `HEALTHCHECK` `unhealthy` ko ṣe funrarẹ tun bẹrẹ eiyan nṣiṣẹ.

Awọn ifihan ti o ti ṣetan ati iwe aworan Helm kan n gbe ni `deploy/kubernetes/` ati `deploy/helm/omniroute/` — wo [itọsọna imuṣiṣẹ Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Kubernetes snippet fun a** nikan ajọra** (Atunse nilo; maṣe gbe `replicas` ga si faili SQLite kan):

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

`preStop` sun jẹ ki kube ju awọn aaye ipari Iṣẹ silẹ ṣaaju SIGTERM bẹ** titun** ijabọ duro kọlu ilana ti o ku. Ninu ọkọ ofurufu `/v1/responses` SSE ti wa ni imugbẹ to `SHUTDOWN_TIMEOUT_MS` (aiyipada 30s) nipasẹ awọn iyalo gbigba iwuwo iwuwo (#11015). Awọn ibeere tuntun ti o tun de ilana naa gba `503` + `Retry-After: 5`. Tun aafo opin-ofo ti o ṣofo titi di igba ti rirọpo yoo Ti ṣetan maa wa jade kuro ni lile — ti o jẹ SQLite topology, kii ṣe ṣiṣapẹrẹ aṣiṣe.

Ita Postgres / olona-onkqwe HA ni** kii ṣe** ọna iṣura ti o ni akọsilẹ. Ti o ba nilo HA, tọju ajọra ẹyọkan tabi ṣiṣẹ topology ti iṣẹ akanṣe ti ni idanwo ati ti ṣe akọsilẹ lọtọ. Ise Postgres/MySQL n gbe ni [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Titi di awọn ọkọ oju omi yẹn, ọna atilẹyin nikan lati pọ si** nla** agbara `/v1/responses` jẹ awọn ilana ominira N (apakan atẹle), kii ṣe `replicas > 1` lori iwọn didun kan.

## Asekale-jade: N ominira lakọkọ

### Codex àmi iyipo nini

Awọn ẹda ti akọọlẹ Codex kan ko gbọdọ jẹ ni ominira lilo aami isọdọtun lilo ẹyọkan. Lori awọn iṣẹlẹ ti o jẹ awọn iwe-ẹri amuṣiṣẹpọ nikan, ṣeto `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (inagijẹ `cx`). Fi silẹ ni aifọwọyi lori oniyi iyipo ẹyọkan. Ilana kọọkan tun nilo `DATA_DIR` tirẹ; aṣayan yii ko pin SQLite tabi pese amuṣiṣẹpọ ami tabi titiipa pinpin.

Apeere palolo naa tun ka asopọ naa nigbati o nilo isọdọtun ati gba iyatọ nikan, ami iwọle ti ko pari. Bibẹẹkọ isọdọtun jẹ alaabo laisi ipari tabi mu asopọ ṣiṣẹ tabi kika ikuna isọdọtun. Awọn ikuna ifitonileti oke gidi tun lo iṣiro ikuna deede, itutu agbaiye ati aṣiṣe alabara deede; deactivation iroyin si maa wa yẹ. Muṣiṣẹpọ awọn ami yiyi ti oniwun ṣaaju ki awọn ami iraye si pari (asiwaju isọdọtun alafaramo aiyipada jẹ iṣẹju marun), tabi tun gbe faili Codex auth wọle. Awọn agbewọle agbewọle palolo tọju awọn ami ti a pese laisi ifọwọsi wọn ni aaye ipari ami. Afọwọṣe dashboard/API sọtun pada `409 refresh_disabled`; titun OAuth wiwọle ko yipada. Wo [itọkasi ayika](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Ilana Node kan jẹ** òkiti V8 kan** . Meji agbekọja ~ 3 MiB / ~ 750k-token ifaminsi-aṣoju `POST /v1/responses` (RTK + Caveman) abort ti okiti ni ~ 12 Gi (`FATAL ERROR: Reached heap limit`) ati ki o le OOM a 16 Gi akojọpọ. Wo [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Wiwọn yẹn jẹ a** iranti-isuna** ikilọ, kii ṣe ọja lile-max ti awọn akoko gigun `/v1/responses` meji nigbakanna. Gbigbawọle iwiregbe iwuwo iwuwo jẹ titọ nipasẹ iṣuna baiti ingest ti a yọ jade laifọwọyi (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) ti o jẹ lati iru — aja V8/cgroup kanna ti o bori rẹ si oke (tabi ṣeto ohun-ini `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` ìbéèrè-ka fila) lori ilana ti o ni iwọn tẹlẹ yoo tun bẹrẹ iṣẹyun naa. Awọn ibaraẹnisọrọ kekere, `/healthz`, `/v1/models`, ati MCP jẹ** kii ṣe** ninu fila yẹn.

### Ọkan-ilana: diẹ ẹ sii ju meji gun `/v1/responses`

A** ni ilera** ilana (okiti ni isalẹ `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, aiyipada `0.75`)** le** ṣiṣe diẹ sii ju meji `POST /v1/responses` gigun nigbakanna nigbati ilana-jakejado inflight-baiti isuna (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) ṣi ni yara. Awọn ara ti o wa ni tabi loke `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (aiyipada 256 KiB) gba iyalo iwuwo iwuwo kanna gẹgẹbi awọn ibeere eto-eru ati lo ona abayo [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` kanna (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Awọn mewa ti awọn onibara SSE gigun nigbakanna (awọn oniṣẹ nigbagbogbo nilo 40-50) jẹ a** iranti-isuna** ibeere — iwọn òkiti + primary/headroom + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — ko kan lile "max 2" ọja iye to. Òkiti tí a tẹ̀ mọ́lẹ̀ ṣì ń ta sílẹ̀ pẹ̀lú `503` tí a tún lè gbìyànjú kí #7849 má bàa padà.

Si** isodipupo òkiti** (awọn aye atijọ V8 ominira)** loni** :

| Ṣe                                                                                                                             | Maṣe ṣe                                           |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| Ṣiṣe** N containers/pods** , kọọkan pẹlu awọn oniwe-** ti ara** `DATA_DIR` / iwọn didun                                        | Ṣeto `replicas > 1` lodi si faili SQLite kan      |
| Iwọn wuwo ni-flight + ilera-headroom lati òkiti / inflight-baiti isuna; 1–2 jẹ aiyipada #7849 Konsafetifu, kii ṣe max ọja lile | Fun ilana kan 8 × RAM ati fila kika ti ko ni opin |
| Iyan: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` fun** pín ipin ounka**                                              | Toju Redis bi pín SQLite — kii ṣe                 |
| Ṣe pidánpidán awọn aṣiri olupese sinu apẹẹrẹ kọọkan (tabi gba awọn dasibodu ti a pin)                                          | Reti dasibodu kan / ipe-ipe kan kọja awọn iṣẹlẹ   |
| Iwaju pẹlu eyikeyi fifuye iwọntunwọnsi; alalepo nipasẹ bọtini API tabi igba ti to                                              | Beere ẹrọ agbedemeji onijaja kan pato iwọn-mọ     |

Ibaṣepọ-si-iroyin tun le pin nipasẹ Redis: ṣeto `OMNIROUTE_SESSION_AFFINITY_STORE=redis` ati `REDIS_URL` lori ilana kọọkan, pẹlu `REDIS_KEY_PREFIX` kanna ati eto `sessionAffinityTtlMs` rere kan. Awọn pinni yanju awọn idamọ lilo-iroyin hashed si asopọ agbegbe ti o yẹ fun ilana kọọkan, nitorinaa awọn akọọlẹ OAuth pẹlu metadata idanimo ti o baamu ko nilo asopọ IDs ti o baamu. Awọn idanimọ akọọlẹ ti a mọ ni iṣaaju lori ilodi si IDs agbegbe ni ipinnu pin ati itusilẹ idaabobo; awọn igbasilẹ laisi idanimọ (tabi awọn olupe ilekuro laisi idanimọ) ni idaduro ẹṣọ ID julọ. Awọn akọọlẹ laisi idanimọ lilo iduroṣinṣin tun nilo IDs ti o baamu. awọn aṣiṣe Redis tabi awọn ipe ti o ju 100 ms ṣubu pada si SQLite agbegbe. Ile-itaja ijora Redis kọọkan ni awọn iṣẹ ṣiṣe to dayato si ni 8, o kọja Redis lẹsẹkẹsẹ nigbati o ba kun, o si tu awọn iho silẹ nikan nigbati iṣẹ abẹlẹ ba yanju, kii ṣe ni akoko ipari olupe. Lakoko ijade Redis ko si otitọ pinpin: apẹẹrẹ kọọkan ṣubu si isunmọ agbegbe tirẹ, awọn akoko le tun pin lẹẹkan fun apẹẹrẹ, ati awọn iṣẹlẹ le yato. Lilepo tun-converges nipasẹ Redis nigbati o ba bọsipọ. Awọn aala akoko akoko idaduro, kii ṣe EVAL ti a firanṣẹ, eyiti o le de lẹhin isubu. Awọn kikọ ipa ọna ṣe afiwe iye deede ti a ṣe akiyesi nipasẹ ipinnu ipa-ọna, kii ṣe akoko iyipada-akoko tuntun ka; miss akiyesi tabi akiyesi fallback SQLite ṣe afiwe bi bọtini Redis ti ko si. Atijo pinni ti wa ni rọpo ninu ọkan CAS, ki a pẹ pipaṣẹ ko le ropo tabi pa a Opo, o yatọ si pin. Redis ka atomically da iye pada ati olupin ti o ku TTL; PTTL rere (tabi ko si ipari) pinnu igbesi aye, kii ṣe akoko JSON onkọwe tabi aago oluka. Awọn aworan aworan agbegbe ti o ku TTL si akoko ipari agbegbe; awọn bọtini JSON ti o wa tẹlẹ wa ni kika ati pe awọn baiti aise wọn wa ni idaduro fun CAS. Redis nikan ni orisun ti otitọ nigba ti o dahun. Awọn iṣagbega pinpin timo, awọn fọwọkan ati piparẹ kuro ni titẹsi agbegbe, ma fi sori ẹrọ tabi sọtun. SQLite lori ọna Redis nikan ni awọn ipinnu ifẹhinti ti ararẹ lati awọn aṣiṣe Redis, awọn akoko ipari tabi itẹlọrun gbigba, TTL-opin bi iṣaaju. Pinni agbegbe ti o nsọnu lori ijade nigbamii jẹ idiyele yiyan tuntun kan (apadanu kaṣe-kiakia kan), kii ṣe aṣiṣe tabi akọọlẹ jade kuro. Awọn iṣipopada ti a kọ silẹ da olubori ti o pin pada ati TTL to ku ni atomiki: yiyan lasan tun ṣayẹwo akoko ipari agbegbe ti o ya aworan ati lo olubori ti o yẹ laaye, lilo ifọwọkan ati wíwọlé fun akọọlẹ yẹn laisi kikọ pinpin miiran. Ti ko ba si, yiyan ntọju oludije agbegbe, fi PIN ti o pin silẹ ko yipada ati gbejade ifiranṣẹ yokokoro kan. CAS ti a kọ ko kọ SQLite; awọn aṣiṣe Redis, awọn akoko ipari tabi itẹlọrun gbigba wọle lo iṣẹ agbegbe ti o wa dipo. Ti idahun iyipada ti a fi ranṣẹ ba de lẹhin igbati akoko bati (gba, kọ tabi aṣiṣe), imuṣiṣẹpọ deede-iye serialized-afiwe-ati-paarẹ yọkuro nikan baiti-aami-ipin akoko isubu. Ko si idaduro laarin afiwe ati piparẹ naa; kikọ outage tuntun ti wa ni ipamọ. Iyọkuro ti o ni aabo yọkuro pinni agbegbe ti o kuna paapaa pẹlu Redis si isalẹ, o si sọ di mimọ lẹẹkansi lẹhin idasile pinpin pinpin. Ni isunmọtosi awọn idahun pinpin iṣaaju ko le mu pada pin agbegbe ti o jade kuro nitori awọn aṣeyọri pinpin ko kọ SQLite rara. A nigbamii outage fallback le repin ohun iroyin; kikọ pinpin ti o gba nigbamii wa nikan ni Redis. awọn padanu Redis ko ṣe kan si ipo idapada agbegbe. Pẹlu awakọ ti o wa ni pipa, awọn pinni tuntun ti a yan ni idaduro apẹrẹ aaye mẹrin SQLite JSON ; afisona Redis nikan ṣe afikun idanimọ hashed. Awọn pinni ti a ti ṣaju tẹlẹ jẹ ayẹwo ni opin opin ipari wọn. Redis yiyan ti kii ṣe iyalo tun ka ile itaja naa, ṣugbọn igbero yiyalo amuṣiṣẹpọ tun le lo PIN ti o jade laarin prefetch ati igbogun (winse igbiyanju ti o dara julọ ti o gba). Iwe adehun yiyalo ko le yi awọn akọọlẹ pada lẹhin ibeere ti o tọ: lori ifisilẹ ti a kọ silẹ o tọju oludije ti o beere fun ibeere yẹn nikan o fi olubori ti o pin silẹ laifọwọkan, nitorinaa adehun kọja awọn iṣẹlẹ jẹ opin si ọna yẹn. Awọn iyokù ti awọn tabili si tun kan: yi ko ni pin konbo igba stickiness, abinibi Codex tan pinni, semaphores iroyin, lockouts, na ifilelẹ, iṣeto ni tabi ipe àkọọlẹ.

Hardware: fun apẹẹrẹ nigbakanna gun `/v1/responses` jẹ a** iranti-isuna** ibeere (òkiti + inflight-baiti / #10110). `N` olominira `DATA_DIR` s tun n pọ si awọn òkiti: RAM agbalejo gbọdọ bo `N × cgroup`, kii ṣe “ọkan 16 Gi pod pẹlu N = 8.” Maṣe `replicas > 1` lori faili SQLite kan.

Kọ apẹrẹ (òkiti meji, awọn ipele meji — kii ṣe `deploy.replicas: 2`):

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

iwuwo inu ilana (funmorawon kuro ni sọtọ HTTP ) jẹ [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Iṣupọ ọgbọn kan lori ipinlẹ ti o tọ pinpin ni [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## awọn aṣiṣe agbegbe Gemini inu Docker

Google AI Studio / Gemini API le da HTTP 400 pada pẹlu FAILED_PRECONDITION ati `User location is not supported for the API use.` Ibeere aṣeyọri lori agbalejo ko jẹri pe eiyan naa nlo ipa ọna ijade kanna. pipaṣẹ DNS, asopọ IPv4/IPv6, ipa ọna VPN ati awọn aṣoju iṣeto le yatọ. Ṣayẹwo [awọn agbegbe ti o ni atilẹyin Google](https://ai.google.dev/gemini-api/docs/available-regions) gẹgẹbi ọna asopọ gangan; aṣiṣe yii nikan ko ṣe idanimọ bọtini API buburu kan.

### Fẹ aṣoju-ọna asopọ kan pato

Lo [iṣeto aṣoju-asopọ](../ops/PROXY_GUIDE.md#4-level-proxy-system) OmniRoute's fun asopọ Gemini ti o kan, lẹhinna tun ṣe** Igbeyewo Asopọmọra** ati ibeere kekere kan pẹlu awoṣe kanna. Eyi jẹ ki iyipada ipa-ọna jẹ dopin si asopọ yẹn. Daju pe aṣoju le de ọdọ lati inu eiyan, ati pe asopọ naa yan gaan. Yiyipada ipa-ọna ko ṣe iṣeduro ipolowo yiyan agbegbe.

### Afiwe ogun ati eiyan Nẹtiwọki

Jeki bọtini, awoṣe ati ibeere kanna nigbati o ba ṣe afiwe awọn abajade ti o jẹri; maṣe lẹẹmọ awọn iwe-ẹri, awọn ọrọ igbaniwọle aṣoju tabi awọn akọle aṣẹ pipe sinu ọran kan. Ṣayẹwo akọkọ eyiti o koju awọn idile ti olupinpin OS nfunni, ni lilo aṣẹ kanna lori agbalejo ati inu eiyan naa:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Rọpo `omniroute` pẹlu iṣẹ ti o nṣiṣẹ (fun apẹẹrẹ, `omniroute-web`). Awọn aṣẹ wọnyi tẹjade awọn idile adirẹsi laisi awọn iwe-ẹri tabi awọn adirẹsi IP. `6` ti o pada nikan fihan abajade IPv6 DNS kan: o ṣe** kii ṣe** jẹri ọna IPv6 ti o wulo tabi iraye API. Nibiti a ti fi `curl` sori ẹrọ, ṣe afiwe `curl -4 -I https://generativelanguage.googleapis.com` pẹlu `curl -6 -I https://generativelanguage.googleapis.com` ni awọn agbegbe mejeeji. Idahun HTTP ṣe afihan asopọmọra fun iwadii yẹn, paapaa ti o jẹ aṣiṣe ti ko ni ijẹrisi; nikan ibeere awoṣe ti o jẹri ṣe idanwo yiyẹyẹ Gemini.

### Yiyan ipele-ogun: IPv6 ṣiṣẹ ati eto imulo ipinnu

Onirohin ti [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) mu iwọle pada si agbegbe wọn nipa ṣiṣe IPv6 apoti ati yiyipada yiyan adirẹsi glibc. Toju eyi bi yiyan-pato ayika. Jẹrisi IPv6 agbalejo iṣẹ, egress/routing eiyan ati awọn ofin ogiriina ṣaaju ṣiṣe atunṣe awọn ayanfẹ ipinnu. Adirẹsi ULA ikọkọ funrararẹ ko ṣe agbekalẹ asopọ IPv6 ti gbogbo eniyan.

Fun awọn iṣẹ ti o ti somọ tẹlẹ nẹtiwọọki aiyipada Compose, ajẹkù yii jẹ ki IPv6 ṣiṣẹ lori nẹtiwọọki yẹn; idaduro iṣẹ iyokù rẹ, awọn ibudo, awọn iwọn ati iṣeto:

```yaml
networks:
  default:
    enable_ipv6: true
```

Fun nẹtiwọọki ti a npè ni, jẹ ki o ṣiṣẹ lori nẹtiwọọki iṣẹ naa n darapọ mọ. Docker le soto a ULA subnet; yan fojuhan, subnet ti kii ṣe agbekọja nikan nigbati nẹtiwọki rẹ ba nilo rẹ. Wo [Docker IPv6 nẹtiwọki](https://docs.docker.com/engine/daemon/ipv6/) ati [Kọ awọn aṣayan nẹtiwọki](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Lori a** glibc-orisun aworan** , `/etc/gai.conf` le yi yiyan adirẹsi pada. Dockerfile ti o wa lọwọlọwọ nlo Debian; awọn aworan orisun musl aṣa ko pin ilana yii. Atunse ti a royin yi aami ULA pada lati `label fc00::/7 6` si `label fc00::/7 1`. Bẹrẹ lati tabili eto imulo pipe ti aworan naa ki o tọju awọn titẹ sii miiran: fifi `label` kan tabi titẹsi `precedence` rọpo tabili aiyipada yẹn, nitorinaa faili ti o ni laini iyipada nikan ko to. [Itọkasi atunto glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) ṣe awọn iwe atunmọ wọnyẹn. Di-fi faili ti a ṣe atunyẹwo kika-nikan ni `/etc/gai.conf` ki o tun iṣẹ naa ṣe lati lo.

Eyi yipada yiyan adirẹsi OS fun** gbogbo ijabọ ti njade ni apoti yẹn** . Ko fi ipa mu gbogbo ohun elo lati yan IPv6: Node's DNS order ati yiyan asopọ tun ṣe pataki. Ni pataki, `--dns-result-order=ipv4first` fẹran IPv4 ati pe kii ṣe atunṣe fun ikuna IPv4-only. Wo [Node DNS pipaṣẹ](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Tun idanwo Gemini ati awọn olupese rẹ miiran lẹhin iyipada ipele-ogun eyikeyi. Lati yi pada, yọ aṣa `gai.conf` òke, mu pada awọn ti tẹlẹ nẹtiwọki iṣeto ni ki o si tun awọn service/network fowo nigba kan window itọju. Nẹtiwọọki atunda le ṣe idiwọ awọn apoti miiran ti o somọ; maṣe pa iwọn didun data ti o duro.

## Àwọn Àkíyèsí Pàtàkì

- **Ipo WAL SQLite:** Ó yẹ kí a jẹ́ kí `docker stop` parí kí OmniRoute lè ṣe checkpoint àwọn ìyípadà tuntun padà sínú `storage.sqlite`. Àwọn fáìlì Compose tí a ṣàkójọpọ̀ mọ́ ọn ti ṣètò àkókò ìdádúró-ọ̀fẹ́ sí 40s tẹ́lẹ̀. Tí o bá ń ṣiṣẹ́ image náà ní tààrà, fi `--stop-timeout 40` sílẹ̀.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Ṣètò rẹ̀ sí `true` tí a bá ń ṣàkóso àwọn backup àkókò-dé-àkókò/kíkọ-ṣáájú níta. Àwọn migration fún database tó ti wà ṣì nílò snapshot ààbò tó lágbára tiwọn àti guard fún mass-migration.
- **Ìtọ́jú Data:** Máa mount volume sí `/app/data` nígbà gbogbo láti tọ́jú database, àwọn key, àti àwọn configuration rẹ ní gbogbo ìgbà tí container bá tún bẹ̀rẹ̀.
- **Ìṣètò Port:** Ṣàtúnṣe environment variable `PORT` láti yí port àiyipada `20128` padà.

## Tún Wo

- [Ìtọ́sọ́nà Deployment VM](../ops/VM_DEPLOYMENT_GUIDE.md) — Ìṣètò VM + nginx + Cloudflare
- [Ìtọ́sọ́nà Deployment Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Ṣe deployment sí Fly.io
- [Config Environment](../reference/ENVIRONMENT.md) — Àlàyé `.env` tó péye
