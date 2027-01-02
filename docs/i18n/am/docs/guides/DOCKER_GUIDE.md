# 🐳 Docker Guide — OmniRoute (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> የተሟላ የDocker ማሰማሪያ ማጣቀሻ። በፍጥነት ለመጀመር፣ [የREADME Docker ክፍልን](../README.md#-docker) ይመልከቱ።

## ማውጫ

- [ፈጣን ሩጫ](#quick-run)
- [ከአካባቢ ፋይል ጋር](#with-environment-file)
- [Docker ጻፍ](#docker-compose)
- [የሚገኙ መገለጫዎች](#available-profiles)
- [ኮንቴይነር ማጠንከሪያ](#container-hardening)
- [OmniRoute በ Docker ውስጥ ሲሰራ የአስተናጋጅ CLI መሳሪያዎችን በማዋቀር ላይ](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [የምርት አዘጋጅ](#production-compose)
- [Dockerfile ደረጃዎች](#dockerfile-stages)
- [ወሳኝ የአካባቢ ተለዋዋጮች](#critical-environment-variables)
- [Docker ከካዲ ጋር ፃፍ (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare ፈጣን መሿለኪያ](#cloudflare-quick-tunnel)
- [የምስል መለያዎች](#image-tags)
- [የዳሽቦርድ ዝመናዎች በ Docker](#dashboard-updates-in-docker)
- [ተገኝነት፡ ነባሪ SQLite ነጠላ-ብዜት ነው።](#availability-default-sqlite-is-single-replica)
- [Gemini ክልላዊ ስህተቶች Docker ውስጥ](#gemini-regional-errors-inside-docker)
- [ጠቃሚ ማስታወሻዎች](#important-notes)

---

## ፈጣን ሩጫ

> **በአንድ ትዕዛዝ ውስጥ እራስን ማስተናገድ?** [የራስ አስተናጋጅ መመሪያ](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` ይመልከቱ (የታተመ ምስል + Redis፣ loopback-only፣ ምንም የመገለጫ ምርጫ የለም)። ከዚህ በታች ያለው ፈጣን ሩጫ በሌላ ቦታ Redis ለሚያሄዱ ተጠቃሚዎች ባለአንድ ኮንቴነር መንገድ ነው።

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## ከአካባቢ ፋይል ጋር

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
# መሠረታዊ መገለጫ (የCLI መሣሪያዎች የሉትም)
docker compose --profile base up -d

# የCLI መገለጫ (Claude Code፣ Codex፣ OpenClaw አብረው የተካተቱ)
docker compose --profile cli up -d

# የአስተናጋጅ መገለጫ (በዋነኝነት ለLinux፤ የአስተናጋጁን CLI binaries ለንባብ ብቻ ያገናኛል)
docker compose --profile host up -d

# የድር መገለጫ (ለድር-session አቅራቢዎች Chromium/Playwright)
docker compose --profile web up -d

# CLI + CLIProxyAPI sidecarን ያጣምሩ
docker compose --profile cli --profile cliproxyapi up -d
```

## የሚገኙ መገለጫዎች

OmniRoute ለዋና ዋና የማሰማሪያ ቅርጾች የCompose መገለጫዎችን ይዞ ይመጣል። ከአካባቢዎ ጋር የሚዛመደውን ይምረጡ።

| መገለጫ          | አገልግሎት           | መቼ መጠቀም እንዳለብዎ                                                                                                              | ትዕዛዝ                                         |
| ------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (ነባሪ)  | `omniroute-base` | Headless server / አነስተኛ runtime፣ ምንም የአቅራቢ CLIዎች አብረው አልተካተቱም                                                               | `docker compose --profile base up -d`        |
| `cli`         | `omniroute-cli`  | `omniroute providers/setup/doctor`ን እና አብረው የተካተቱ CLIዎችን (Codex፣ Claude Code፣ Droid፣ OpenClaw) የሚጠሩ የagentic የሥራ ፍሰቶች       | `docker compose --profile cli up -d`         |
| `host`        | `omniroute-host` | `~/.local/bin`፣ `~/.codex`፣ `~/.claude`፣ ወዘተን ለንባብ ብቻ በማገናኘት ወደ አስተናጋጁ CLIዎች `network_mode`-የሚመስል መዳረሻ የሚፈልጉ የLinux አስተናጋጆች | `docker compose --profile host up -d`        |
| `cliproxyapi` | `cliproxyapi`    | ለupstream CLI proxying [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) sidecarን በport `8317` ላይ ያስኪዱ            | `docker compose --profile cliproxyapi up -d` |
| `web`         | `omniroute-web`  | Browser የሚያስፈልጋቸው የድር-session አቅራቢዎች፦ `gemini-web`፣ `claude-web`፣ `claude-turnstile` (`runner-web`ን ይገነባል፣ Chromium ተካትቷል)  | `docker compose --profile web up -d`         |

> በርካታ መገለጫዎችን ማጣመር ይቻላል፦ `docker compose --profile cli --profile cliproxyapi up -d`።

## ኮንቴይነር ማጠንከሪያ

በ `docker-compose.yml` ውስጥ ያለው `base`፣ `web`፣ `cli` እና `host` መተግበሪያ አገልግሎቶች `cap_drop: [ALL]` እና የ `no-new-privileges:true` የደህንነት አማራጩን ይጠቀማሉ። ምስሉ ስር ያልሆነ ተጠቃሚ `node` ሆኖ ይሰራል እና በከፍተኛ ወደቦች ላይ ያዳምጣል፣ ስለዚህ ምንም Linux ችሎታዎች አያስፈልገውም። የደህንነት አማራጩ ሂደቶች በሴቱይድ ሁለትዮሾች በኩል መብቶችን እንዳያገኙ ይከላከላል።

ለራስ-አዘምን የ `cli` መገለጫ ብቻ የ Docker ሶኬትን ይጭናል። [Escape hatchን ይመልከቱ፡ ለደህንነት አንድምታው የእቃውን የራሱን CLIs ያዋቅሩ](#escape-hatch-configure-the-containers-own-clis-use-sparingly) ።

የስር ፋይል ስርዓቱ በነባሪነት ሊፃፍ ይችላል። የ `cli` መገለጫ CLI ውቅረትን እና መሸጎጫዎችን በመያዣው የቤት ማውጫ ውስጥ ይጽፋል፣ የ `web` መገለጫ የChromium ክፍለ ጊዜ ሁኔታን ያከማቻል እና የ Next.js ጊዜ ከ `/app/data` ውጭ መሸጎጫዎችን ይጽፋል።

ተነባቢ-ብቻ ስርወ ፋይል ስርዓትን ከ `base` ፕሮፋይል ጋር ለመሞከር ይህንን እንደ `docker-compose.override.yml` ከ `docker-compose.yml` ቀጥሎ ያስቀምጡት። መፃፍ በራስ ሰር መሻርን ያነባል።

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

ያለው `/app/data` ተራራ መፃፍ የሚችል ሆኖ ይቆያል። ይህንን መሻር በምርት ውስጥ ከመጠቀምዎ በፊት የስራ ጫናዎን ይፈትሹ፣ ምክንያቱም ወደ ሌሎች ዱካዎች መጻፍ ያስፈልገው ይሆናል።

## OmniRoute በ Docker ውስጥ ሲሰራ የአስተናጋጅ CLI መሳሪያዎችን በማዋቀር ላይ

`omniroute setup-codex`, `setup-claude`, `config set <tool>` እና ዳሽቦርድ** ውቅረት አስቀምጥ** አዝራሩ ሁሉንም እንደ `~/.codex/*.config.toml` ያሉ ፋይሎችን ይፃፉ። እነዚያ መንገዶች ማለት CLI በትክክል በሚሠራበት ማሽን ላይ የሆነ ነገር ብቻ ነው። በመያዣው ውስጥ ያካሂዷቸው እና መጻፊያው በእቃ መያዣው በራሱ ቤት (`/home/node` — ምስሉ `USER node` ይሰራል)፣ ማንም አስተናጋጅ CLI የማያነብበት እና መያዣው በተፈጠረ ቅጽበት የሚጣልበት።

OmniRoute ይህንን ፈልጎ ያገኛል እና ሊጠቀሙበት የማይችሉትን ስኬት ሪፖርት ከማድረግ ይልቅ በመመሪያው መፃፍን ውድቅ ያደርጋል CLI `2` ይወጣል እና API `422` በ `containerEphemeralTarget: true` ይመልሳል።

### የሚመከር CLI በአስተናጋጁ ላይ ያሂዱ፣ OmniRoute በ Docker

መያዣው API ያገለግላል; CLI የአስተናጋጅ መሳሪያዎችን ያዋቅራል።

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

ይህ ትክክለኛው ምርጫ ነው Codex, Claude Code, Cursor ወይም ተመሳሳይ በላፕቶፕዎ — ላይ ሲሮጡ ይህም የተለመደው መቼት ነው።

### አማራጭ፡ የአስተናጋጁ ውቅረት ዲርስን (`host` profile) ማሰር

መያዣው ራሱ የአስተናጋጅ ውቅረትዎን እንዲጽፍ ከፈለጉ ማውጫዎቹን ወደ ውስጥ ይጫኑ እና `CLI_CONFIG_HOME` በ mount root ላይ ያመልክቱ። የ `host` መገለጫ አስቀድሞ ይህንን ያደርጋል፡-

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

የታሰረ ተራራ ማለት መንገዱን ታማኝ የሚያደርገው OmniRoute `/proc/self/mountinfo` በማንበብ ለተሰቀሉ ዱካዎች (እና ልጆቻቸው mounts ወደሆኑ ማውጫዎች፣ ይህም በትክክል ከላይ ያለው የ `/host-home` ቅርፅ ነው) እንዲጽፍ ያስችለዋል፣ ያልተሰቀሉትን ግን እምቢ አለ።

### Escape hatch፡ መያዣውን የራሱን CLIs ያዋቅሩ (በጥቂቱ ይጠቀሙ)

CLIs በእቃ መያዣው ውስጥ (የ `cli` መገለጫ) ውስጥ ሲኖር፣ ጽሑፉ ሆን ተብሎ የተደረገ ነው። `--allow-container-write` ወደ ማንኛውም `setup-*` ትዕዛዝ ይለፉ፣ ወይም `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` ለአገልጋዩ ያዘጋጁ። ጽሑፉ ከመያዣው እንደማይተርፍ በማስጠንቀቅ ይቀጥላል።

> **የደህንነት ማስጠንቀቂያ — `cli` መገለጫ + `docker.sock` ተራራ።** የ `cli` ፕሮፋይል ማሰር `/var/run/docker.sock` ስለዚህ የውስጠ-ኮንቴይነር ራስ-አፕዴይ ቁልል ከአስተናጋጁ ዴሞን (`src/lib/system/autoUpdate.ts` ለዚያ ሶኬት ይመረምራል እና በማይኖርበት ጊዜ የ Docker መንገድን ይዘላል)። ያ ሶኬት ነው።** አስተናጋጅ-ሥር እምነት ድንበር** ሊደርስበት የሚችል ማንኛውም ነገር አስተናጋጁ Docker daemon እንደ root — በአስተናጋጁ ላይ ያለውን ማንኛውንም ኮንቴይነር ሊፈጥር፣መፈተሽ፣ ማቆም እና ማስወገድ ይችላል። አንድምታ፡-
>
> 1. **የ `cli` መገለጫ ወደብ በጭራሽ ለአውታረ መረቡ አታጋልጥ።** በ `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — ላይ አትም በ LAN ሊደረስ የሚችል `cli` መገለጫ ማንኛውንም የዳሽቦርድ ደረጃ RCE ወደ ሙሉ አስተናጋጅ ስምምነት ይለውጣል። 2.** ምንም ተጨማሪ የአስተናጋጅ ማውጫዎችን ወደ `cli` መገለጫ አታስሩ።** የ Docker ሶኬት እና ሌላ ማንኛውም ተራራ እቃውን ሙሉ read/write ለፋይል ሲስተምዎ እና አስተናጋጁ ውቅር ይሰጠዋል። አንድን ፕሮጀክት ለማየት መሳሪያ ከፈለጉ፣ በ CLI ሁለትዮሽ — ወደ `cli` ኮንቴይነር አይጫኑት።
>
> የውስጠ-ኮንቴይነር ራስ-ዝማኔ ካላስፈለገዎት `cli` ፕሮፋይሉን ጠፍቶ ይተዉት (`COMPOSE_PROFILES=core,redis` ወይም አጭር)። ሌሎቹ መገለጫዎች የ Docker ሶኬትን አይጫኑም.
>
> በ MITM ዙሪያ ያለውን ተዛማጅ የማስፈራሪያ ሞዴል፣ እና `docs/security/SUPPLY_CHAIN.md` ለ `codex`/`claude-code`/`droid`/`openclaw` ሁለትዮሽ የፕሮቨንስ ሰንሰለት ይመልከቱ `docs/security/MITM-TPROXY-DECRYPT.md` (git; ወደ `/docs` አልተጠናቀረም)።

## Redis Sidecar

OmniRoute የተሰራጨውን የፍጥነት ገዳቢ እና የጋራ መሸጎጫ ለመደገፍ Redis ላይ ይመረኮዛል። የ`redis` አገልግሎት በ`docker-compose.yml` ውስጥ **ሁልጊዜ ይገለጻል** (የመገለጫ ገደብ የለውም)፣ እና ከማንኛውም ሌላ መገለጫ ጋር አብሮ ይጀምራል።

| ዝርዝር                    | እሴት                                  |
| ----------------------- | ------------------------------------ |
| ምስል                     | `redis:7-alpine`                     |
| የኮንቴይነር ስም              | `omniroute-redis`                    |
| ውስጣዊ ወደብ                | `6379`                               |
| የአስተናጋጅ ወደብ (ሊተካ የሚችል)  | `REDIS_PORT` (ነባሪው `6379`)           |
| የአስተናጋጅ ማሰሪያ (ሊተካ የሚችል) | `REDIS_BIND_HOST` (ነባሪው `127.0.0.1`) |
| የውሂብ ጥራዝ                | `omniroute-redis-data` → `/data`     |
| የጤና ምርመራ                | `redis-cli ping` (በየ10s ልዩነት)        |

ተዛማጅ የአካባቢ ተለዋዋጮች፦

- `REDIS_URL` — ወደ መተግበሪያው የሚገባ የግንኙነት ሕብረቁምፊ (በነባሪ `redis://redis:6379`)።
- `REDIS_PORT` — ለRedis ኮንቴይነር የአስተናጋጅ-ወገን የወደብ ማዛመጃ።
- `REDIS_BIND_HOST` — ወደቡ የሚታተምበት የአስተናጋጅ በይነገጽ። ነባሪው `127.0.0.1` ነው።

> **በነባሪ loopback የሆነበት ምክንያት፦** sidecar ያለ `requirepass` ይሰራል፣ እና የመተግበሪያው
> ኮንቴይነሮች በcompose አውታረ መረብ (`redis:6379`) በኩል ይደርሱበታል — የታተመው ወደብ
> ለአስተናጋጅ-ወገን መሣሪያዎች (`redis-cli`፣ አካባቢያዊ `npm run dev`) ብቻ ነው። በ
> `0.0.0.0` ላይ ማተም ማረጋገጫ የሌለውን Redis በLANዎ ላይ ላለ እያንዳንዱ አስተናጋጅ
> ያጋልጣል። `REDIS_BIND_HOST=0.0.0.0` ካዘጋጁ፣ `--requirepass`ንም ወደ አገልግሎቱ `command:` ያክሉ።

**Redisን ማሰናከል** አይመከርም (የፍጥነት ገዳቢው ወደ የማህደረ ትውስታ አማራጭ ያሽቆለቁላል)። የግድ ከሆነ፣ በ`docker-compose.yml` ውስጥ ያለውን የ`redis:` አገልግሎት ብሎክ ያስወግዱ/አስተያየት ያድርጉበት፣ ወይም ወደ ዜሮ ያመጣጥኑት፦

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

የ `memory` መገለጫ Qdrant እንደ አማራጭ የቬክተር ማከማቻ ያሄዳል። መቼ እንደሚጠቀሙበት [የማህደረ ትውስታ ስርዓትን](../frameworks/MEMORY.md) ይመልከቱ።

አዲስ ጭነት ምንም ተጨማሪ እርምጃ አያስፈልገውም `docker compose --profile memory up -d` ባዶ ድምጽ ይፈጥራል።

### ያለውን Qdrant መጠን በማሻሻል ላይ

Qdrant በነጠላ መስቀለኛ መንገድ ላይ ትናንሽ ስሪቶችን መዝለልን አይደግፍም፡ እያንዳንዱ ጅምር ማከማቻውን ከቀድሞው ትንሽ ያፈልሳል። የአሁኑን ምስል በአሮጌው ድምጽ መጀመር በ `Failed to read segment state` ሲጀመር ሊቆም ይችላል። አዲሱን የአጻጻፍ ፋይል ከመጀመርዎ በፊት `omniroute-qdrant-data` ድምጽን በእያንዳንዱ ትንሽ ልጅ የቅርብ ጊዜ ፕላስተር በኩል ደረጃ ያድርጉ።

1. የጎን መኪናውን ያቁሙ እና የድምጽ ቅጂውን አሁን ባለው ማውጫ ውስጥ ያስቀምጡ፡-

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. በቅደም ተከተል እያንዳንዱን ስሪት አንድ ጊዜ ይጀምሩ። ሉፕ በማይጀምር ወይም ዝግጁ ባልሆነ የመጀመሪያው ስሪት ላይ ይቆማል፡-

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

3. የጎን መኪናውን እንደገና ይጀምሩ: `docker compose --profile memory up -d`.

ድምጽህ አስቀድሞ የሮባቸውን ስሪቶች ዝለል። OmniRoute v3.8.55 እና ቀደም ሲል Qdrant v1.12.4, እና v3.8.56 ተልኳል v1.17.1; loop በ v1.17.1 ይጀምራል ምክንያቱም በ v1.12.4 የተፃፈ ማከማቻ ስለሚከፍት ነው።

አንድ እርምጃ ካልተሳካ፣ እንደገና ከመሞከርዎ በፊት የ `qdrant-upgrade` መያዣውን ያስወግዱ እና `qdrant-storage.tgz` ወደ ድምጹ ይመልሱ። OmniRoute እስከዚያው መስራቱን ይቀጥላል Qdrant በማይደረስበት ጊዜ መልሶ ማግኘት ወደ አካባቢያዊ መደብር ይመለሳል።

## የምርት አዘጋጅ

ለገለልተኛ የምርት ቅጽበታዊ ገጽ እይታ ከዴቭ ጋር እየሄደ፣ `docker-compose.prod.yml` ይጠቀሙ።

| ዝርዝር          | ዋጋ                                                                          |
| ------------- | --------------------------------------------------------------------------- |
| ፋይል           | `docker-compose.prod.yml`                                                   |
| ነባሪ ዳሽቦርድ ወደብ | `PROD_DASHBOARD_PORT=20130` (ወደ ውስጣዊ `${DASHBOARD_PORT:-20128}` የተቀረጸ)      |
| ነባሪ API ወደብ   | `PROD_API_PORT=20131`                                                       |
| ምስል           | `omniroute:prod` (ከ `runner-cli` ኢላማ የተሰራ)                                  |
| Redis መያዣ     | `omniroute-redis-prod` (`redis:8.8.6`፣ የተወሰነ `redis-prod-data` መጠን)         |
| የውሂብ መጠን      | `omniroute-prod-data` (የተሰየመ፣ በመልሶ ግንባታዎች ላይ የቀጠለ)                          |
| የጤና ምርመራዎች    | `node healthcheck.mjs` + `redis-cli ping`፣ `depends_on` በ Redis ጤና ላይ የተከለለ |

እንዴት መጠቀም እንደሚቻል፡-

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

የፕሮድ ቁልል ከዴቭ ጥንቅር (የተለያዩ የመያዣ ስሞች፣ ወደቦች እና ጥራዞች) ጋር በትይዩ ነው የሚሰራው፣ ስለዚህ ምርቱ በሚቆይበት ጊዜ በአገር ውስጥ መደጋገሙን መቀጠል ይችላሉ።

## Dockerfile ደረጃዎች

ማከማቻው ባለብዙ ደረጃ Dockerfile (`Dockerfile`) ይልካል። አራት ደረጃዎች ይጋለጣሉ; ለአጠቃቀም ጉዳይዎ ትክክለኛውን `target` ይምረጡ።

| ደረጃ           | የመሠረት ምስል             | ዓላማ                                                                                                                                                                                                                     |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | deps (`npm ci --legacy-peer-deps`) ይጭናል እና `npm run build` ያስኬዳል (Turbopack በነባሪነት — የግንባታ ጊዜ መርጃዎችን ከዚህ በታች ይመልከቱ)                                                                                                     |
| `runner-base` | `node:26-trixie-slim` | የማምረቻ አሂድ ጊዜ በ Next.js ራሱን የቻለ ውፅዓት።** ምንም አቅራቢ CLIs የተጠቀለለ የለም።**                                                                                                                                                      |
| `runner-cli`  | `runner-base`         | `git`, `docker.io`, `docker-compose` እና ግሎባል CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw` ይጨምራል።** ይህንን ለወኪል የስራ ፍሰቶች ይምረጡ።**                                                                |
| `runner-web`  | `runner-base`         | ለድር ክፍለ ጊዜ አቅራቢዎች Playwright + a Chromium አሳሽ (`--with-deps`) ያክላል `gemini-web`፣ `claude-web`፣ `claude-turnstile`።** እነዚህን አቅራቢዎች ሲጠቀሙ ይህንን ይምረጡ** — ምስሉ ሳይኖር በተጠየቀ ጊዜ አይሳካም (በመለቀቅ ቻናሎች ስር ያለውን የ `-web` ማስታወሻ ይመልከቱ)። |

አንድ የተወሰነ ግብ በእጅ ይገንቡ፡-

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### የደነደነ (DHI) ተለዋጭ

`Dockerfile.hardened` ለፕሮክሲ-ብቻ ማሰማራት የመርጦ መግቢያ ምስል ነው። የ OmniRoute አፕሊኬሽኑን ከ `runner-base` ምስል ወደ መፍጨት ወደተሰኩ Docker Hardened Images (DHI) የመስቀለኛ መንገድ አሂድ ጊዜ ይገለብጣል እና እንደ UID/GID `1000:1000` ይሰራል። ልዩነቱ እስካሁን የታተመ መለያ የለውም። ወደ `dhi.io` ከገቡ በኋላ በአካባቢው ይገንቡ።

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

የሩጫ ሰዓቱ ያለ ሼል፣ npm፣ libsecret ወይም ጥቅል አቅራቢ CLIs ይልካል። እነዚያን CLIs የሚያስጀምሩ፣ የተከተቱ አገልግሎቶችን በ npm የሚጭኑ፣ Linux keychain በlibsecret በኩል የሚያነቡ ወይም በ `sh` በኩል ትዕዛዞችን የሚያስኬዱ ባህሪያት አይገኙም። ምስሉን ለማዘመን ከአስተናጋጁ እንደገና ይገንቡ እና ያቀናብሩ። ዳሽቦርዱ በቦታው ማዘመን አይችልም። ምስሉ `check-permissions.sh` ይዘልላል፣ ስለዚህ ስለማይፃፍ የውሂብ መጠን አያስጠነቅቅም ወይም የአሂድ ጊዜ የመሠረት ዱካ ለውጦችን አይተገበርም።

### የግንባታ ጊዜ ሀብቶች

ሶስት ግንባታ አርጎች የ `builder` ደረጃ ወጪዎችን ይቆጣጠራሉ። የግንባታ ጊዜ ብቻ — `OMNIROUTE_MEMORY_MB` (ከታች) የተለየ፣ የአሂድ ጊዜ ቁልፍ ነው።

| አርግን ይገንቡ                   | ነባሪ    | ውጤት                                                                  |
| --------------------------- | ------ | -------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0` በድር ጥቅል ይገነባል፡ ዝቅተኛ ከፍተኛ ማህደረ ትውስታ፣ ቀርፋፋ። `1` ወደ Turbopack መርጧል። |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | V8 ክምር ጣሪያ (`--max-old-space-size`) ለተፈጠረው `next build`.             |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | `CIRCLE_NODE_TOTAL` ይመገባል; ቀጥሎ ለገጽ-መረጃ መሰብሰብ `workers = N - 1` ያመጣል። |

`OMNIROUTE_BUILD_WORKERS` ትልቅ ግንበኛ ላይ የሚያነሳው እና የተገደበ ግንብ ሲሞት የሚጠራጠር ነው።** በኋላ** `✓ Compiled successfully`. እያንዳንዱ ገጽ-ዳታ ሠራተኛ የራሱ ሂደት ነው, እና ወላጅ `next build` ራሱ ነው; የቀጥታ VPS መባዛት (እትም #7518) የእያንዳንዱን ሂደት ከፍተኛ RSS በ ~ 4.5 GB `NODE_OPTIONS` ክምር ባንዲራ ነፃ በሆነ መልኩ ለካ (Turbopack በ native/Rust ማህደረ ትውስታ ከV8 ቁልል ውጭ ያጠናቅራል)። የ `2` ነባሪ (→ 1 ሠራተኛ፣ አጠቃላይ 2 ሂደቶች) ለ16 GB /4 vCPU GitHub የሚስተናገዱ የቧንቧ መስመር ሯጮች መጠን ነው። በ `8` (→ 7 ሠራተኞች) ያ ሯጭ የማስታወስ ችሎታው አልቆበታል እና የግንባታ ኪት በ `ResourceExhausted: ... cannot allocate memory` ደረጃውን ወድቋል። `3` (→ 2 ሠራተኞች) በአንድ ሂደት RSS ከመገመት ይልቅ በቀጥታ ከተለካ በኋላ አሁንም አልገባም። `tests/unit/docker-build-memory-budget.test.ts` ሒሳቡን በሚለካው አሃዝ ላይ ይሰራል እና የትኛውም እንቡጥ ሯጩን ካደገ አይሳካም።

Turbopack የሚኖረውን የዝገት ትውስታን ያጠናቅራል።** ውጭ** የ V8 ክምር፣ ስለዚህ `OMNIROUTE_BUILD_MEMORY_MB` አያስረውም። የማስታወሻ ጣሪያ ባለው አስተናጋጅ ላይ ግንባታው SIGKILLed በ OOM ገዳይ ምንም ስህተት የሌለበት ጽሑፍ በጭራሽ — በቀላሉ መሃል `Creating an optimized production build` ይቆማል፣ ይህም ከማስታወስ ውጭ ሳይሆን እንደ ማንጠልጠያ ይነበባል። ለዚያም ነው `Dockerfile` ወደ ዌብፓክ (`OMNIROUTE_USE_TURBOPACK=0`) የገባው፣ እንደ `npm run dev` / `npm run build` ሳይሆን፣ Turbopack የኮድ ነባሪ በሆነበት፡ ባዶ `docker build .` ምንም ግንባታ አርግስ የሌለው (ባቡር እና ሌሎች የአንድ ጠቅታ አስተናጋጆች የሚያሄዱት) ማህደረ ትውስታ ባለ ገንቢ ላይ በጸጥታ መሞት የለበትም። የታተሙት ምስሎች ቀድሞውኑ `OMNIROUTE_USE_TURBOPACK=0` በ `docker-publish.yml` ውስጥ በግልጽ ያልፋሉ። ብዙ RAM ባለው ግንበኛ ላይ ለፈጣን ግንባታ ወደ Turbopack ይምረጡ

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` ነቅቷል፣ ስለዚህ `next build` ወላጅ ይሰራል** እና** የሰራተኛ ሂደት እና እያንዳንዱ `OMNIROUTE_BUILD_MEMORY_MB` ለየብቻ ያከብራል። የመያዣውን ጣሪያ ከዋጋው በግምት በእጥፍ በላይ ያድርጉት ፣ አንድ ጊዜ አይደለም።

በዚህ ዛፍ ላይ ይለካል (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| ቅርቅብ       | የመያዣ ጣሪያ       | ውጤት                        |
| ---------- | -------------- | -------------------------- |
| Turbopack  | 8 GiB / 16 GiB | OOM-በፀጥታ በሁለቱም ተገደለ        |
| የድረ-ገጽ ጥቅል | 8 GiB          | ሠራተኛ SIGKILLed መገንባት       |
| የድረ-ገጽ ጥቅል | 12 GiB         | ተሳክቷል፣ ከፍተኛው 11.1 GiB ደርሷል |

### የአሂድ ጊዜ ነባሪዎች

ነባሪዎች በ `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations` ወደ ውጭ ይላካሉ.

የማስታወስ ባህሪ በ Docker;

- ምስሉ `OMNIROUTE_MEMORY_MB=1024` ያዘጋጃል እና ከእሱ `NODE_OPTIONS=--max-old-space-size=1024` ያገኛል።
- ትክክለኛው የአገልጋይ ሂደት የሚጀምረው ለብቻው ማስጀመሪያ ነው፣ እሱም `OMNIROUTE_MEMORY_MB` በማንበብ እና `--max-old-space-size=<OMNIROUTE_MEMORY_MB>` ይጨምራል።
- መስቀለኛ መንገድ የመጨረሻውን የተደጋገመ `--max-old-space-size` እሴት ይጠቀማል፣ ስለዚህ `OMNIROUTE_MEMORY_MB` ማቀናበር ውጤታማ Docker ክምር ገደብ ይቆጣጠራል።
- ምስሉ ሁል ጊዜ ስለሚያስቀምጠው፣ የአስጀማሪው በራሱ RAM-callibrated fallback Docker በሚለው ስር ፈጽሞ አይተገበርም። ለሥራው ጫና (ከዚህ በታች ሠንጠረዥ) በግልጽ ያሳድጉ. `2048` አሁንም ለኮዲንግ-ወኪል `/v1/responses` በጣም ትንሽ ነው።

<a id="runtime-ram-for-coding-agents"></a>

### የሩጫ ጊዜ RAM ለኮድ ወኪሎች

የ1 GiB Docker ነባሪ የ dashboard/light-chat ወለል እንጂ የምርት መጠን አይደለም። ረጅም `POST /v1/responses` አካላት (በመቶዎች የሚቆጠሩ መልእክቶች፣ አስር መሳሪያዎች) በሚጨመቁበት ጊዜ ብዙ የማስታወሻ ግራፎችን ይይዛሉ። ሁለት ተደራራቢ ~ 3 MiB / ~ 750k-ቶከን ጥያቄዎች V8ን በኤ አቋርጠዋል።** 12 GiB** የድሮ ቦታ (`FATAL ERROR: Reached heap limit`) እና እንዲሁም 16 GiB cgroup OOM ን መታ። [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) ተመልከት.

መጠን** cgroup `--memory` ከቁልል በላይ** — ቤተኛ ቋጠሮዎች፣ SQLite እና መጭመቂያ መካከለኛ ከV8 ውጪ ተቀምጠዋል።

| የሥራ ጫና                          | `OMNIROUTE_MEMORY_MB` | መያዣ / ስብስብ       | ማስታወሻዎች                                                          |
| ------------------------------- | --------------------- | ---------------- | ---------------------------------------------------------------- |
| ዳሽቦርድ፣ አንድ ቀላል ውይይት             | `1024` (የምስል ነባሪ)     | ≥2 GiB           |                                                                  |
| አንድ የኮድ ወኪል (Claude/Codex/Grok) | `8192`                | ≥10 GiB          | የተለመደ ነጠላ ክፍለ ጊዜ `/v1/responses`                                 |
| ሁለት ተመሳሳይ ረጅም `/v1/responses`   | `10240`–`12288`       | ≥12–16 GiB       | የሚለካው V8 ውርጃ በ ~ 12 GiB ክምር                                      |
| ሶስት + በተመሳሳይ ረጅም አውዶች           | በአንድ ሂደት ላይ አታድርጉ     | ተከታታይ / ተጨማሪ RAM | ነባሪው የከባድ ሚዛን መግቢያ 1 በበረራ ላይ ነው; ያለ RAM ማሳደግ ውርጃውን እንደገና ያስተዋውቃል |

`omniroute serve` በባዶ ብረት ይለካል ~ 35% የ RAM (የተጨመቀ `[512, 4096]`) `OMNIROUTE_MEMORY_MB` ሲሆን** አልተዋቀረም።** . Docker ሁል ጊዜ `1024` ያዘጋጃል፣ ስለዚህም መለካት በኦፊሴላዊው ምስል ውስጥ በጭራሽ አይሰራም።

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## ወሳኝ የአካባቢ ተለዋዋጮች

በ[ENVIRONMENT.md](../reference/ENVIRONMENT.md) ውስጥ ከተመዘገቡት ነባሪዎች በተጨማሪ፣ በDocker ስር ሲሰሩ የሚከተሉት ተለዋዋጮች ከሁሉም የበለጠ አስፈላጊ ናቸው፦

| ተለዋዋጭ                         | ዓላማ                                                                                                                                                                                                                                | ነባሪ                    |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | ለWebSocket bridge የሚያገለግል የጋራ ሚስጥር። **በproduction ውስጥ ያስፈልጋል** — ወደ ጠንካራ የዘፈቀደ ሕብረቁምፊ ያዘጋጁት።                                                                                                                                       | አልተዘጋጀም (መቅረብ አለበት)    |
| `REDIS_URL`                   | ለrate limiter / cache backend የግንኙነት ሕብረቁምፊ                                                                                                                                                                                        | `redis://redis:6379`   |
| `REDIS_PORT`                  | ለተካተተው Redis container የhost-side port                                                                                                                                                                                             | `6379`                 |
| `REDIS_BIND_HOST`             | የተካተተው Redis port የሚታተምበት host interface (AUTH ካላከሉ በስተቀር loopback)                                                                                                                                                                | `127.0.0.1`            |
| `AUTO_UPDATE_HOST_REPO_DIR`   | ለself-update workflows በ`cli` profile ውስጥ በ`/workspace/omniroute` ላይ የሚሰቀል host path                                                                                                                                               | `.` (የአሁኑ directory)   |
| `OMNIROUTE_MEMORY_MB`         | ለDocker standalone server የruntime Node heap ከፍተኛ ገደብ፤ ከላይ ያለውን የimage ነባሪ ይተካል። ለcoding agents፦ `8192`+ ([runtime RAM](#runtime-ram-for-coding-agents)ን ይመልከቱ)።                                                                   | `1024`                 |
| `DASHBOARD_PORT` / `API_PORT` | ለdashboard (20128) እና API (20129) የተጋለጡ portsን ይተኩ                                                                                                                                                                                 | `20128` / `20129`      |
| `APP_BIND_HOST`               | docker-compose የdashboard/API/live-WS portsን የሚያትምበት host interface። `REQUIRE_API_KEY=false` (ነባሪው) ሲሆን፣ `0.0.0.0` ማንነት ማረጋገጫ የሌለውን `/v1` proxy ለLAN ያጋልጣል — `REQUIRE_API_KEY=true` ሲሆን ወይም ከፊት ለፊት reverse proxy ሲኖር ብቻ ወሰኑን ያስፉ። | `127.0.0.1`            |
| `CLIPROXY_BIND_HOST`          | docker-compose የ`cliproxyapi` sidecarን የሚያትምበት host interface — የውሂብ volumeው የprovider ማረጋገጫ መረጃዎችን ይይዛል።                                                                                                                          | `127.0.0.1`            |
| `OMNIROUTE_PLUGINS_DIR`       | የruntime plugin scanner የሚያነብበትና የሚጭንበት directory። plugins በbind mount ሲደረጉ ያዘጋጁት፦ ነባሪው `HOME`ን ይከተላል፣ image ደግሞ ይህን ወደ ውጭ ላይልክ ይችላል።                                                                                              | `~/.omniroute/plugins` |
| `OMNIROUTE_BASE_PATH`         | appው ከreverse proxy በስተጀርባ ሲታተም የURL subpath (ለምሳሌ፣ `/omniroute`)                                                                                                                                                                  | _(ባዶ = root)_          |
| `NEXT_PUBLIC_BASE_URL`        | subpathን ጨምሮ የይፋ browser origin (ለምሳሌ፣ `https://host/omniroute`)                                                                                                                                                                   | አልተዘጋጀም                |
| `PROD_DASHBOARD_PORT`         | ለ`docker-compose.prod.yml` የhost-side dashboard port                                                                                                                                                                               | `20130`                |
| `CLIPROXYAPI_PORT`            | ለ`cliproxyapi` sidecar የhost-side port                                                                                                                                                                                             | `8317`                 |

## በንዑስ ዱካ ላይ ተገላቢጦሽ (Traefik/nginx)

Next.js `basePath` ራሱን የቻለ ጥቅል ውስጥ ተሰብስቧል። OmniRoute የተጋገረውን እሴት በሴንቲነል ፋይል በመተግበሪያው ስር ይመዘግባል (በ `npm run build` ጊዜ የተጻፈ ፣ በ `scripts/docker/ensure-docker-base-path.mjs` የተነበበ) እና መያዣው ሲጀመር ከ `OMNIROUTE_BASE_PATH` ጋር ያነፃፅራል። ሲለያዩ እና ምስሉ ለጎራ ስር ሲሰራ፣ የመግቢያ ነጥቡ ራሱን የቻለ መገለጫዎችን፣ የተከተተውን `basePath`/`assetPrefix` ቀጥተኛዎችን (በቀጣይ 16 SSR asset URLs ከ `assetPrefix` ብቻ — በውስጡ ንዑስ ዱካውን ያንጸባርቃል)፣ የተጋገረው `/_next/static` ንብረት URLs (የደንበኛ ማጣቀሻ እና የማስመጣት ዝርዝር መግለጫ) `node dev/run-standalone.mjs` ከመሮጥ በፊት `process.env`.

### ግንባታ አዘጋጅ (የሚመከር)

ሁለቱንም ተለዋዋጮች በ `.env` ያቀናብሩ እና ምስሉ እና የአሂድ ጊዜ እንዲስማሙ እንደገና ይገንቡ

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` `OMNIROUTE_BASE_PATH` እንደ Docker ግንባታ-arg እና እንደ የአሂድ አከባቢ ተለዋዋጭ ያስተላልፋል።

### ቅድመ-የተሰራ ስር ምስል + የአሂድ ጊዜ ንዑስ መንገድ

የታተሙ `cheaperinference/omniroute:*` ምስሎች ለጎራ ስር የተሰሩ ናቸው። አሁንም በ runtime ላይ `OMNIROUTE_BASE_PATH` ማዘጋጀት ይችላሉ; መያዣው በሚነሳበት ጊዜ ጥቅሉን አንድ ጊዜ ያስተካክላል። ከተዛማጅ ህዝባዊ መነሻ ጋር አጣምሩት፡-

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

ለማስተላለፍ የተገላቢጦሹን ፕሮክሲ ያዋቅሩ** ሙሉ** ውጫዊ መንገድ (ቅድመ-ቅጥያውን አይነቅፉ). Traefik `PathPrefix(`/omniroute `)` ወደ መያዣው ያለ `StripPrefix` ማምራት አለበት፣ስለዚህ Next.js `/omniroute/...` ይቀበላል እና ንብረቶችን ከ `/omniroute/_next/...` ያቀርባል።

የ Docker የጤና ቼክ ቀላል ክብደት ያለው `/healthz` የሕይወት ዑደት የመጨረሻ ነጥብ ከገባሪው `OMNIROUTE_BASE_PATH` ጋር ቅድመ ቅጥያውን ይመረምራል። `/api/monitoring/health` ለ human/dashboard ምርመራዎች ይገኛል; መያዣውን ወደ እሱ ለመመለስ HEALTHCHECK (ለምሳሌ ጥልቅ የጤና ማስፈጸሚያ)፣ `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health` ያዘጋጁ። ያ መንገድ ሀ** ጥልቅ** ቼክ (DB + የክትትል ማጠቃለያ) — ለ Docker ተደጋጋሚ ያልሆነ `HEALTHCHECK` ተገቢ ነው፣ ነገር ግን ተመልሰው ከገቡ** አይደለም** ለ Kubernetes `livenessProbe` ክፍተቶች.

ለኦርኬስትራዎች (ኩበርኔትስ፣ ዘላን፣ ወዘተ)፡-

| መርማሪ          | እመርጣለሁ።                                                      | አስወግዱ                                 |
| ------------- | ------------------------------------------------------------ | ------------------------------------- |
| መኖር           | HTTP `GET /livez`፣ ወይም TCP በዋናው ወደብ ላይ (`PORT`፣ ነባሪ `20128`) | `/api/monitoring/health` እንደ መኖር      |
| ዝግጁነት         | HTTP `GET /healthz`                                          | የክስተት-ሉፕን እንደ ሞተ የሚቆጥሩ ጥብቅ የጊዜ ማብቂያዎች |
| ጥልቅ / ጥቁር ሳጥን | `/api/monitoring/health`                                     | —                                     |

`/healthz` የሂደቱን የህይወት ዑደት (`ok` / `starting` / `stopping`) ሪፖርት ያደርጋል። `/livez` በሂደት-ህያው ብቻ ነው (ተቆጣጣሪው በሚሰራበት ጊዜ ሁሉ 200; ዝግጁነት አይጠብቅም)። ሁለቱም አሁንም እንደ የጥያቄ አያያዝ በተመሳሳይ የኖድ ክስተት ዑደት ይሰራሉ፣ ስለዚህ በሲፒዩ የታሰረ ካታሎግ ወይም የማመቅ ስራ — ስራ የበዛባቸው ≠ እንዲሞቱ ሊያዘገያቸው ይችላል። HTTP ጊዜው ካለፈበት TCP ህያውነትን ይምረጡ። ሙሉ የምርመራ መመሪያ [፡ የክትትል መመሪያ — Kubernetes የመርማሪ ምክሮች](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ።

## Docker በ Caddy ጻፍ (HTTPS Auto-TLS)

የ Caddy አውቶማቲክ SSL አቅርቦትን በመጠቀም OmniRoute ደህንነቱ በተጠበቀ ሁኔታ ሊጋለጥ ይችላል። የጎራዎን DNS ያረጋግጡ ሪከርድ ወደ አገልጋይዎ IP።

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

ካዲ ለላይኛው መያዣ መደበኛ የማስተላለፊያ ራስጌዎችን ያዘጋጃል። OmniRoute `NEXT_PUBLIC_BASE_URL` እንደ ቀኖናዊ የህዝብ ምንጭ ለ OAuth ጥሪ መልሶች እና ለተፈጠሩ የህዝብ ማገናኛዎች ይጠቀማል። የተረጋገጠ ዳሽቦርድ ይጽፋል ተመሳሳይ መነሻ ጥያቄዎችን እና ከክፍለ ጊዜ ጋር የተያያዘ CSRF ጥበቃን ይጠቀሙ። ሆን ብለው OmniRoute ከግልጽ ውቅር ይልቅ የህዝብ ምንጭን ከታመኑ የተላለፉ ራስጌዎች እንዲያገኝ ለፈለጋችሁበት የላቀ ስምሪት `OMNIROUTE_TRUST_PROXY` ያንቁ።

## Cloudflare Quick Tunnel

ለDocker ስምሪቶች የዳሽቦርድ ድጋፍ በ`Dashboard → Endpoints` ላይ በአንድ ጠቅታ የሚነቃ **Cloudflare Quick Tunnel**ን ያካትታል። መጀመሪያ ሲነቃ `cloudflared`ን አስፈላጊ ሲሆን ብቻ ያወርዳል፣ ወደ የአሁኑ `/v1` የመጨረሻ ነጥብዎ ጊዜያዊ ዋሻ ያስጀምራል፣ እንዲሁም የተፈጠረውን `https://*.trycloudflare.com/v1` URL በመደበኛው ይፋዊ URLዎ ስር በቀጥታ ያሳያል።

የመጨረሻ ነጥብ ዋሻ ፓነሎች (Cloudflare፣ Tailscale፣ ngrok) ንቁ የዋሻ ሁኔታን ሳይቀይሩ ከ`Settings → Appearance` ሊታዩ ወይም ሊደበቁ ይችላሉ።

### የዋሻ ማስታወሻዎች

- Quick Tunnel URLs ጊዜያዊ ሲሆኑ ከእያንዳንዱ ዳግም ማስጀመር በኋላ ይቀየራሉ።
- Quick Tunnels ከOmniRoute ወይም ከኮንቴይነር ዳግም ማስጀመር በኋላ በራስ-ሰር አይመለሱም። ሲያስፈልግ ከዳሽቦርዱ ዳግም ያንቋቸው።
- የሚተዳደረው ጭነት በአሁኑ ጊዜ Linux፣ macOS እና Windowsን በ`x64` / `arm64` ይደግፋል።
- የሚተዳደሩ Quick Tunnels በተገደቡ የኮንቴይነር አካባቢዎች ውስጥ ጫጫታ ያላቸውን የQUIC UDP ቋት ማስጠንቀቂያዎች ለማስወገድ በነባሪ HTTP/2 ማጓጓዣን ይጠቀማሉ። የተለየ ማጓጓዣ ከፈለጉ `CLOUDFLARED_PROTOCOL=quic` ወይም `auto` ያዘጋጁ።
- Docker ምስሎች የስርዓት CA ስሮችን ያካትታሉ እና ወደሚተዳደረው `cloudflared` ያስተላልፏቸዋል፤ ይህም ዋሻው በኮንቴይነሩ ውስጥ ሲነሳ የTLS እምነት ውድቀቶችን ያስወግዳል።
- OmniRoute አዲስ ፋይል ከማውረድ ይልቅ አስቀድሞ ያለ binaryን እንዲጠቀም ከፈለጉ `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` ያዘጋጁ።

## የምስል መለያዎች

| ምስል                          | መለያ      | መጠን           | መግለጫ                                          |
| ---------------------------- | -------- | ------------- | --------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB የታመቀ | ከፍተኛ** የታተመ** የተረጋጋ SemVer (git `main` አይደለም) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB የታመቀ | ይህን የመለያ ክፍል ለ GitOps ይሰኩት                    |

ተመሳሳይ ምስሎች ለሶስት ማከማቻዎች ታትመዋል፣ በየአርኪቴክቸር መፍቻዎች ተመሳሳይ ናቸው `cheaperinference/omniroute` (Docker Hub፣ the Cheaper Inference organization, from 3.8.53 on), `ghcr.io/cheaper-inference/omniroute` እና the legacy `diegosouzapw/omniroute`, እሱም የመሳብ ታሪኩን የሚይዝ እና አሁንም እያንዳንዱን ልቀት የሚቀበል። ነባር `diegosouzapw/omniroute` ማሰማራቶች ማዘመን ይቀጥላሉ; የምስሉን ስም መቀየር አማራጭ ነው። ከታች ያለው `:next` / `:next-web` የቅድመ-መለቀቅ ቻናል ለ `diegosouzapw/omniroute` እና GHCR ብቻ ታትሟል።

ባለብዙ ፕላትፎርም አንጸባራቂ `linux/amd64` + `linux/arm64` ቤተኛ (Apple Silicon፣ AWS Graviton፣ Raspberry Pi)። Docker የሚዛመደውን አርክቴክቸር በራስ ሰር ይመርጣል; በ ARM አስተናጋጆች ላይ AMD64 emulation ማስገደድ ከፈለጉ `--platform linux/amd64` ን ማለፍ።

<a id="release-channels"></a>

### ቻናሎችን ልቀቅ

OmniRoute ለተረጋጋ ልቀቶች፣ ገባሪ ልቀት-ቅርንጫፍ ሙከራ እና ለግንባታ ግንባታዎች የተለየ Docker ቻናሎችን ያትማል።

| ቻናል                             | ምንጭ                         | ተለዋዋጭነት               | የሚመከር አጠቃቀም                                                                                          |
| ------------------------------- | --------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned መልቀቅ       | የማይለወጥ                | ትክክለኛ ልቀት የሚሰካ የምርት ስምሪት                                                                             |
| `:latest` / `:latest-web`       | ከፍተኛ** የታተመ** የተረጋጋ SemVer  | ተለዋዋጭ የተረጋጋ ጠቋሚ       | የተረጋጋ ልቀቶችን ይከተላል** በኋላ** SemVer የማተም ስራ — ይሰራል** አይደለም** `main` ይከታተሉ ወይም ያልተለቀቀ `release/v*` ይፈጽማል |
| `:next` / `:next-web`           | የአሁኑ ነባሪ `release/v*` ቅርንጫፍ | ሊለወጥ የሚችል ቅድመ-ልቀት ጠቋሚ | በነቃ የተለቀቀው ቅርንጫፍ ላይ ያረፉ ነገር ግን በተረጋጋ ልቀት ውስጥ ያልነበሩ የፍተሻ ጥገናዎች                                        |
| `:main` / `:main-web`           | `main` ቅርንጫፍ                | ተለዋዋጭ የእድገት ጠቋሚ       | ልማት እና ውህደት ሙከራ ብቻ                                                                                   |

#### የድር ክፍለ ጊዜ አቅራቢዎች፡ የ `-web` ምስሎች

ከላይ ያለው እያንዳንዱ ቻናል እንደ `-web` መለያ (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), ከ `runner-web` ደረጃ — ተመሳሳይ ምስል እና Playwright እና Chromium አሳሽ የተሰራ ነው። ግልጽ ምስል መርከቦች** ያለ** Chromium; `gemini-web`, `claude-web` እና `claude-turnstile` ያስፈልጋቸዋል.

አለመሳካቱ የሚዘገይ እንጂ የሚጀመርበት ጊዜ አይደለም፡ እነዚያ አቅራቢዎች ሞዴሎቻቸውን ይዘረዝራሉ እና በዳሽቦርድ ውስጥ እንደተገናኙ ያሳያሉ፣ እና የመጀመሪያው ጥያቄ ብቻ ነው የሚቀረው

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

እነዚያን አቅራቢዎች ከተጠቀሙ በ — ላይ ያሉበትን ቻናል `-web` ታግ ይጎትቱ ሌላ ምንም ለውጥ የለም። በ npm/CLI ጫኝ (ምንም Docker ምስል የለም)፣ ተመጣጣኝ የጎደለው ቁራጭ የአሳሽ ሁለትዮሽ ነው `npx playwright install chromium` በአስተናጋጁ ላይ ያሂዱ።

#### የቅድመ-መለቀቅ ጣቢያን በመጠቀም

`next` ቻናል በእያንዳንዱ ግፊት ወደ የአሁኑ `release/v*` ቅርንጫፍ እንደገና ይገነባል እና ለ AMD64 እና ARM64 ታትሟል። የቆዩ የጥገና ቅርንጫፎች እንደገና ሊጽፉት አይችሉም. ቻናሉ ቀጣዩ የተረጋጋ መለያ ከመቁረጡ በፊት ወደ ንቁ የመልቀቂያ ቅርንጫፍ ለተቀላቀሉ ጥገናዎች ሊጎተት የሚችል ምስል ያቀርባል።

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

ለ Docker Compose፣ የተመረጠው መገለጫ የተጠቀመበትን የምስል መለያ ይሽረው፣ ከዚያ ይጎትቱ እና አገልግሎቱን እንደገና ይፍጠሩ

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### ደህንነት እና መልሶ መመለስ

`next` ተንሳፋፊ የቅድመ-መለቀቅ ቻናል ነው። በማንኛውም ግፊት ወደ ንቁ የመልቀቂያ ቅርንጫፍ ሊለወጥ ይችላል እና ነው።** ለምርት አገልግሎት አይደገፍም** . አንድን የተወሰነ ግንባታ በሚገመግሙበት ጊዜ የምስሉን መፍጨት ይሰኩት፡-

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

ከመሞከርዎ በፊት፣ የ OmniRoute ውሂብ መጠንን ወይም የታሰረውን የውሂብ ማውጫን ምትኬ ያስቀምጡ። ለመመለስ፣ ከዚህ ቀደም ጥቅም ላይ የዋለውን የተረጋጋ ስሪት ወደነበረበት መመለስ ወይም መፍጨት እና መያዣውን እንደገና ይፍጠሩ፡

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

የመልቀቂያ-ቅርንጫፍ ግንባታ `latest` ፈጽሞ ማንቀሳቀስ አይችልም; ብቁ የሆነ የተረጋጋ የትርጉም ስሪት ብቻ የተረጋጋ ጠቋሚውን ሊያበረታታ ይችላል። የ `next` ምስሎቹ የሚለቀቀውን ምስል ፍተሻ ያቆያሉ እና ወሳኝ-የተጋላጭነት በርን ይዘጋሉ።

**`latest` ለ git የምንዛሪ ዋስትና አይደለም።** በ `main` ላይ ወይም ንቁ በሆነው `release/v*` ቅርንጫፍ ላይ የተዋሃዱ ጥገናዎች አሉ።** አይደለም** በ `:latest` ውስጥ የተረጋጋ SemVer ምስል እስኪታተም ድረስ እና የማተም ስራ `:latest` (ከዚያ SemVer ጋር ተመሳሳይ መፍጨት) ያስተዋውቃል። `latest` አስቀድሞ ማስተካከያውን በሚያሳይበት ጊዜ GitHub የቀዘቀዘ ከመሰለ፣ የሚለቀቀውን ቅርንጫፉን ለመፈተሽ `:next` ይጎትቱ ወይም የ SemVer መለያን ይጠብቁ።

| ትፈልጋለህ                                          | ተጠቀም                        |
| ----------------------------------------------- | --------------------------- |
| GitOps / መንሸራተት የሌለበት ምርት                       | ፒን `:X.Y.Z` (ወይም የምስል መፍጨት) |
| የታተሙ ማረጋጊያዎችን ይከተሉ እና በእያንዳንዱ ልቀት ላይ እንደገና ይፍጠሩ | `:latest`                   |
| ያልተለቀቀ `release/v*` ይፈጽማል                       | `:next` (አመራረት አይደለም)       |
| `main`                                          | `:main` (አመራረት አይደለም)       |

## በDocker ውስጥ የዳሽቦርድ ዝማኔዎች

ከታተመ image የተፈጠረ container ራሱን መተካት አይችልም። OmniRoute በcontainer ውስጥ እየሰራ መሆኑን (`.git` checkout የሌለውና npm install ያልሆነ) ሲያውቅ፣ በመነሻ ዳሽቦርድ ላይ ያለው የዝማኔ ማስታወቂያ ከnpm/git መመሪያዎች ይልቅ በhost ላይ መስራት ያለበትን ትዕዛዝ ከቅጂ አዝራር ጋር ያሳያል፦

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

የservice ስሙ ከ`AUTO_UPDATE_SERVICE` ይመጣል (ነባሪው `omniroute` ሲሆን፣ ይህም በ`docker-compose.selfhost.yml` ውስጥ ያለው service ነው)። `pull` የሚያዘምነው ተንሳፋፊ tag (`latest`፣ `next`) ብቻ ነው፤ ቋሚ በሆነ `:X.Y.Z` tag ሲጠቀሙ መጀመሪያ tag-ውን ያርትዑ።

### በhost trigger file አማካኝነት የአንድ-ጠቅታ ዝማኔዎች

`/var/run/docker.sock`ን mount ሳያደርጉ **Update Now** እንዲሰራ ለማድረግ (ይህም container-ው በhost ላይ root ሥልጣን እንዲኖረው ያደርጋል — ከላይ ያለውን የ`cli` profile ማስጠንቀቂያ ይመልከቱ)፣ በOmniRoute service ላይ `DOCKER_UPDATE_TRIGGER_FILE`ን ያቀናብሩና በhost ላይ watcher ያስኪዱ፦

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

path-ው በ`DATA_DIR` ውስጥ መሆን አለበት (አንጻራዊ እሴቶች ከዚሁ አንጻር ይፈታሉ)፤ ሌላ ማንኛውም ቦታ ውድቅ ይደረጋል። ከዚያ **Update Now** ወደዚያ file `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` ይጽፋል፣ `202` ምላሽ ይሰጣል፣ እና ዳሽቦርዱ አዲሱ version እስኪሰራ ድረስ `/api/system/version`ን በተደጋጋሚ ይፈትሻል፤ ከዚያም እንደገና ይጫናል። በዚህ mode ውስጥ OmniRoute ፈጽሞ shell ወይም Docker ትዕዛዝ አያስኬድም። እንደማንኛውም የዝማኔ እርምጃ፣ ጥያቄው ተቀባይነት የሚያገኘው ከloopback/LAN clients ብቻ ነው።

በbind mount የተደረገ data directory host-ው የሚከታተለው የተረጋጋ path ይሰጠዋል። የ`systemd` units ምሳሌዎች (`/srv/omniroute`ን compose file-ዎን እና `data/`ን ወደያዘው directory ያስተካክሉ)፦

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=የOmniRoute ዳሽቦርድ የዝማኔ ጥያቄዎችን ተከታተል

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=የOmniRoute containerን pull አድርግና እንደገና ፍጠር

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

ያልተሳካ አሂድ ወደ loop እንዳይገባ፣ service-ው pull ከማድረጉ በፊት ጥያቄውን ያስወግዳል። `DOCKER_UPDATE_TRIGGER_FILE` ከሌለ ዳሽቦርዱ በእጅ የሚሰራውን የትዕዛዝ ሂደት ይቀጥላል።

## ተገኝነት፡ ነባሪ SQLite ነጠላ-ብዜት ነው።

የአክሲዮን Docker / Kubernetes OmniRoute ነው።** አንድ መስቀለኛ ሂደት + አንድ SQLite ጸሐፊ** . ከፍተኛ አቅርቦት ነው።** አይደገፍም።** በዚያ ቶፖሎጂ ላይ.

| ገደብ                            | መዘዝ                                                                                                                                                                                                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ነጠላ ቅጂ                         | መ ስ ራ ት** አይደለም** ቅጂዎችን ወደ አንድ SQLite ፋይል በመጠቆም የአክሲዮን ማሰማራቶችን ልኬት። SQLite serializes ይጽፋል፣ ነገር ግን የ OmniRoute ሂደት-አካባቢያዊ ገደቦች እና መሸጎጫዎች የተቀናጁ አይደሉም፣ እና የውሂብ ጎታ ወደነበረበት መመለስ ሌላ ሂደትን ወደ አሮጌው ፋይል መፃፍ ሊተው ይችላል። እንደ NFS ወይም CIFS ባሉ የአውታረ መረብ መጠኖች ፋይሉ አሁንም ሊበላሽ ይችላል። |
| እንደገና ፍጠር / እንደገና አስጀምር        | **ሙሉ መቋረጥ** የበረራ ውስጥ SSE፣ ዳሽቦርድ ክፍለ ጊዜዎች እና የማህደረ ትውስታ ሁኔታ። እያንዳንዱ የተገናኘ ደንበኛ ይወድቃል። በባዶ-ፍጻሜ መስኮቱ ወቅት አዲስ ጥያቄዎች ተገላቢጦሽ ተኪ ያገኛሉ**`502 Bad Gateway: Unknown error`** ፣ OmniRoute JSON — አይደለም ደንበኞች ይህንን ከአቅራቢ ውድቀት (#11015) መለየት አይችሉም።                                 |
| እንደ `/healthz` ተመሳሳይ የክስተት ዑደት | ሥራ የበዛበት ካታሎግ ወይም የመጨመቂያ ምልክት መመርመሪያዎችን ሊያዘገይ ይችላል። በኩበርኔትስ ውስጥ፣ የአጭር ጊዜ የመቆየት ጊዜ ማብቂያ ኩቤሌቱን እንደገና እንዲጀምር ሊያደርግ ይችላል።** ብቻ** ግልባጭ                                                                                                                                      |

**የፍተሻ ማትሪክስ** (በተጨማሪ [የኩበርኔትስ የምርመራ ምክሮችን](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ይመልከቱ)

| መርማሪ      | ዒላማ                                                  | አይጠቀሙ                                 |
| --------- | ---------------------------------------------------- | ------------------------------------- |
| መኖር       | TCP በ `PORT` (ነባሪ `20128`)፣ ወይም ለስላሳ HTTP `/healthz` | `/api/monitoring/health`              |
| ዝግጁነት     | HTTP `GET /healthz`                                  | የክስተት-ሉፕን እንደ ሞተ የሚቆጥሩ ጥብቅ የጊዜ ማብቂያዎች |
| ጥልቅ / ሰዎች | `/api/monitoring/health`                             | አውቶሜትድ kubelet ህያውነት                  |

**ማሻሻያዎች፡** እያንዳንዱ ክፍለ ጊዜ እንደሚቀንስ ይጠብቁ. ከቻሉ ደንበኞችን አፍስሱ; በነባሪ SQLite ላይ ምንም የሚንከባለል ዝማኔ የለም። Docker እንደገና ማስጀመር ፖሊሲዎች የሚወጣውን መያዣ እንደገና ያስጀምራሉ. `HEALTHCHECK` ሪፖርት የሚያደርግ `unhealthy` በራሱ የሚሮጥ መያዣን እንደገና አያስጀምርም።

ዝግጁ የሆኑ መግለጫዎች እና የ Helm ገበታ በ `deploy/kubernetes/` እና `deploy/helm/omniroute/` — ቀጥታ ስርጭት [የኩበርኔትስ ማሰማራት መመሪያን](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) ይመልከቱ።

ኩበርኔትስ ቅንጭብጭብ ለ** ነጠላ ቅጂ** (ዳግም መፍጠር ያስፈልጋል፡ በአንድ SQLite ፋይል ላይ `replicas` ከፍ አታድርጉ)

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

`preStop` እንቅልፍ kube እንዲጥል ያስችለዋል የአገልግሎት የመጨረሻ ነጥቦች ከ SIGTERM በፊት** አዲስ** ትራፊክ ወደ ሞት ሂደት መምታት ያቆማል። በበረራ ላይ `/v1/responses` SSE እስከ `SHUTDOWN_TIMEOUT_MS` (ነባሪ 30ዎች) በከባድ ክብደት ቅበላ ሊዝ (#11015) በኩል ይፈስሳል። አሁንም ወደ ሂደቱ የሚደርሱ አዳዲስ ጥያቄዎች `503` + `Retry-After: 5` ያገኛሉ። ተተኪው ዝግጁ እስኪሆን ድረስ ባዶ-መጨረሻ ነጥብ ክፍተቱን እንደገና ይፍጠሩ የ SQLite ቶፖሎጂ እንጂ የመመርመሪያ ስህተት ውቅረት አይደለም —

ውጫዊ Postgres / ባለብዙ ጸሃፊ HA ነው።** አይደለም** የተመዘገበ የአክሲዮን መንገድ. HA ከፈለጉ፣ ነጠላ ቅጂ ያስቀምጡ ወይም ፕሮጀክቱ የፈተነውን እና በተናጠል የመዘገበውን ቶፖሎጂ ያካሂዱ። የ Postgres/MySQL ስራ በ [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) ውስጥ ይኖራል. እስከዚያ መርከቦች ድረስ፣ ብቸኛው የሚደገፍ መንገድ ማባዛት።** ትልቅ** `/v1/responses` አቅም N ገለልተኛ ሂደቶች ነው (ቀጣዩ ክፍል)፣ በአንድ ጥራዝ ላይ `replicas > 1` አይደለም።

## ልኬት-ውጭ: N ገለልተኛ ሂደቶች

### Codex ማስመሰያ ማሽከርከር ባለቤትነት

የአንድ Codex መለያ ቅጂዎች አንድ ጊዜ ጥቅም ላይ የሚውሉ የማደሻ ማስመሰያዎችን በራሳቸው መብላት የለባቸውም። የተመሳሰለ ምስክርነቶችን በሚጠቀሙባቸው አጋጣሚዎች፣ `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (ተለዋጭ ስም `cx`) ያዘጋጁ። በነጠላ ማዞሪያ ባለቤት ላይ እንዳልተዋቀረ ይተዉት። እያንዳንዱ ሂደት አሁንም የራሱ `DATA_DIR` ያስፈልገዋል; ይህ አማራጭ SQLite አያጋራም ወይም የማስመሰያ ማመሳሰልን ወይም የተከፋፈለ መቆለፊያን አያቀርብም።

ተገብሮ ምሳሌው ማደስ ሲያስፈልግ ግንኙነቱን እንደገና ያነብባል እና የተለየ፣ ጊዜው ያላለፈበት የመዳረሻ ማስመሰያ ብቻ ይቀበላል። ያለበለዚያ ማደስ ግንኙነቱን ሳያልቅ ወይም ሳያቦዝን ወይም የማደስ ሰባሪ አለመሳካቱን ሳይቆጥር ተሰናክሏል። እውነተኛ ወደላይ የማረጋገጫ አለመሳካቶች አሁንም መደበኛ ውድቀት የሂሳብ, ገላጭ ማቀዝቀዣ እና መደበኛ ደንበኛ ስህተት; የመለያ መጥፋት በቋሚነት ይቆያል። የመዳረሻ ቶከኖች ከማብቃታቸው በፊት የባለቤቱን የተሽከረከሩ ቶከኖች ያመሳስሉ (ነባሪው ንቁ የማደስ መሪ አምስት ደቂቃ ነው) ወይም የ Codex auth ፋይልን እንደገና ያስመጡ። ተገብሮ ከውጭ የሚገቡ ቶከኖች በቶከን መጨረሻ ነጥብ ላይ ሳያረጋግጡ ያከማቻሉ። በእጅ dashboard/API አድስ `409 refresh_disabled` ይመልሳል; አዲስ OAuth መግቢያዎች አልተለወጡም። [የአካባቢ ማጣቀሻ](../reference/ENVIRONMENT.md#passive-codex-token-refresh) ይመልከቱ.

አንድ የመስቀለኛ መንገድ ሂደት ነው።** አንድ V8 ክምር** . ሁለት ተደራራቢ ~ 3 MiB / ~ 750k-ቶከን ኮድ-ወኪል `POST /v1/responses` (RTK + Caveman) ያንን ክምር በ ~ 12 Gi (`FATAL ERROR: Reached heap limit`) አስወገደ እና OOM a 16 Gi ግሩፕ። [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) ይመልከቱ። ያ መለኪያ ሀ** ትውስታ-በጀት** ማስጠንቀቂያ፣ ከፍተኛ የሁለት ጊዜ ረጅም `/v1/responses` ምርት አይደለም። የከባድ ክብደት ቻት መግቢያ በራስ የመነጨ የኢንጀስት ባይት ባጀት (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`፣ `src/shared/middleware/admissionBudget.ts`) መጠን ከዛው V8/cgroup ጣሪያ — ወደ ላይ የሚሽረው (ወይም የቅርስ `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` የጥያቄ ቆጠራ ካፕ በማዘጋጀት) ቀድሞውኑ መጠን ባለው ሂደት ውርጃውን እንደገና ያስተዋውቃል። ትናንሽ ቻቶች፣ `/healthz`፣ `/v1/models` እና MCP ናቸው።** አይደለም** በዚያ ቆብ ውስጥ.

### አንድ-ሂደት: ከሁለት በላይ ረጅም `/v1/responses`

ሀ** ጤናማ** ሂደት (ከዝቃ በታች `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`፣ ነባሪ `0.75`)** ግንቦት** ሂደቱ-ሰፊ የበረራ-ባይት ባጀት (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) አሁንም ቦታ ሲኖረው ከሁለት በላይ በአንድ ጊዜ ረጅም `POST /v1/responses` ያሂዱ። በ `OMNIROUTE_CHAT_LARGE_BODY_BYTES` ላይ ወይም ከዚያ በላይ የሆኑ አካላት (ነባሪ 256 KiB) ልክ እንደ መዋቅር-ከባድ ጥያቄዎች ተመሳሳይ የከባድ ሚዛን ኪራይ ውል ወስደዋል እና ተመሳሳይ [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` ማምለጫ (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`) ይጠቀማሉ። በአስርዎች የሚቆጠሩ በተመሳሳይ ረጅም SSE ደንበኞች (ኦፕሬተሮች ብዙውን ጊዜ ከ40-50 ያስፈልጋቸዋል) ሀ** ትውስታ-በጀት** ጥያቄ — መጠን ክምር + primary/headroom ቦታዎች + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — ከባድ "ከፍተኛ 2" የምርት ገደብ አይደለም. የግፊት ክምር አሁንም እንደገና ሊሞከር በሚችል `503` ስለሚፈስ #7849 አይመለስም።

ለ** ክምርን ማባዛት** (ገለልተኛ V8 አሮጌ-ክፍተት)** ዛሬ** :

| መ ስ ራ ት                                                                                       | አትሥራ                                          |
| --------------------------------------------------------------------------------------------- | --------------------------------------------- |
| ሩጡ** N containers/pods** , እያንዳንዱ የራሱ ጋር** የራሱ** `DATA_DIR` / ድምጽ                             | በአንድ SQLite ፋይል ላይ `replicas > 1` አዘጋጅ        |
| መጠን ከባድ በበረራ + ጤናማ-ዋና ክፍል ከ ክምር / በረራ-ባይት በጀት; 1–2 ወግ አጥባቂ #7849 ነባሪ እንጂ ጠንካራ ምርት ከፍተኛ አይደለም። | አንድ ሂደት 8 × RAM እና ያልተገደበ ቆጠራ ይስጡ             |
| አማራጭ `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` ለ** የጋራ ኮታ ቆጣሪዎች**                  | Redis እንደተጋራ SQLite — እንዳልሆነ አድርገው ይያዙት።      |
| በእያንዳንዱ ምሳሌ ውስጥ የአቅራቢውን ሚስጥሮች ያባዙ (ወይም የተከፋፈሉ ዳሽቦርዶችን ይቀበሉ)                                   | በአንድ ዳሽቦርድ/አንድ የጥሪ ምዝግብ ማስታወሻ በአጋጣሚዎች ላይ ይጠብቁ |
| ከማንኛውም ጭነት ሚዛን ጋር ፊት ለፊት; የሚለጠፍ በ API ቁልፍ ወይም ክፍለ ጊዜ በቂ ነው።                                   | የተወሰነ መጠን ያለው አቅራቢ መካከለኛ ዌር ጠይቅ               |

የክፍለ-ጊዜ-መለያ ዝምድና በ Redis በኩል ሊጋራ ይችላል፡ በእያንዳንዱ ሂደት ላይ `OMNIROUTE_SESSION_AFFINITY_STORE=redis` እና `REDIS_URL` ያዘጋጁ፣ በተመሳሳዩ `REDIS_KEY_PREFIX` እና አወንታዊ `sessionAffinityTtlMs` መቼት። ፒኖች የአጠቃቀም-መለያ ማንነቶችን ለእያንዳንዱ ሂደት ብቁ አካባቢያዊ ግንኙነትን ይፈታሉ፣ ስለዚህ OAuth መለያዎች ተዛማጅ የማንነት ዲበ ውሂብ ተዛማጅ ግንኙነት IDs አያስፈልጋቸውም። የታወቁ የመለያ መታወቂያዎች ከአካባቢያዊ IDs በተቃራኒ በፒን መፍታት እና ጥበቃ የሚደረግለት ማስወጣት ይቀድማሉ። ያለማንነት መዝገቦች (ወይም ማንነታቸው ሳይታወቅ ከቤት ማስወጣት ደዋዮች) ID ጥበቃን ያቆያሉ። የተረጋጋ የአጠቃቀም መለያ የሌላቸው መለያዎች አሁንም ተዛማጅ IDs ያስፈልጋቸዋል። Redis ስህተቶች ወይም ጥሪዎች ከ100 ms በላይ ወደ አካባቢያዊ SQLite ይመለሳሉ። እያንዳንዱ Redis ዝምድና መደብር በ 8 ላይ አስደናቂ ስራዎችን ይሸፍናል ፣ ሲሞላ ወዲያውኑ Redis ያልፋል እና ክፍተቶችን የሚለቀቀው መሰረታዊ ስራው ሲጠናቀቅ ብቻ ነው እንጂ በተጠራው የመጨረሻ ቀን አይደለም። በ Redis ማቋረጥ ወቅት ምንም የተጋራ እውነት የለም፡ እያንዳንዱ ምሳሌ ወደ የራሱ አካባቢያዊ ዝምድና ይመለሳል፣ ክፍለ-ጊዜዎች በምሳሌ አንድ ጊዜ እንደገና ሊሰኩ ይችላሉ፣ እና አጋጣሚዎች ሊለያዩ ይችላሉ። ተለጣፊነት ሲያገግም በ Redis በኩል እንደገና ይሰበሰባል። የጊዜ ማብቂያው መጠበቅን ይገድባል እንጂ የተላከ EVAL አይደለም፣ ይህም ከመውደቅ በኋላ ሊያርፍ ይችላል። ማዘዋወር ይጽፋል በማዘዋወር ውሳኔ የተመለከተውን ትክክለኛ ዋጋ ያወዳድሩ እንጂ አዲስ ሚውቴሽን-ጊዜ ንባብ አይደለም፤ የታየ ሚስ ወይም የ SQLite ውድቀት ምልከታ ከማይገኝ Redis ቁልፍ ጋር ያወዳድራል። ያረጁ ፒኖች በአንድ CAS ይተካሉ፣ ስለዚህ ዘግይቶ ያለፈ ትእዛዝ አዲስ፣ የተለየ ፒን መተካት ወይም መሰረዝ አይችልም። Redis በአቶሚክ ያነባል እሴቱን እና የቀረውን አገልጋይ TTL ይመልሱ; አዎንታዊ PTTL (ወይም ምንም የማለፊያ ጊዜ) መኖርን ይወስናል እንጂ የጸሐፊውን JSON የጊዜ ማህተም ወይም የአንባቢውን ሰዓት አይደለም። የቀረው TTL ወደ አካባቢያዊ ቀነ ገደብ የሚቀረው የአካባቢ ቅጽበተ-ፎቶዎች ካርታ; አሁን ያሉት JSON ቁልፎች ሊነበቡ የሚችሉ ናቸው እና ጥሬ ባይታቸው ለ CAS ይቆያሉ። Redis ሲመልስ ብቸኛው የእውነት ምንጭ ነው። የተረጋገጡ የተጋሩ ማሻሻያዎች፣ ንክኪዎች እና ሰርዝዎች አካባቢያዊ ግቤትን ያስወግዱት፣ በጭራሽ አይጭኑት ወይም አያድሱት። SQLite በ Redis መንገድ ላይ የዚህ ምሳሌ የራሱን የውድቀት ውሳኔዎች ከ Redis ስህተቶች፣ የጊዜ ማብቂያዎች ወይም የመግቢያ ሙሌት፣ እንደበፊቱ በቲቲኤል የተገደበ ውሳኔዎችን ብቻ ይይዛል። በኋለኛው መቋረጥ ላይ የጠፋ አካባቢያዊ ፒን አንድ አዲስ ምርጫ (አንድ ፈጣን መሸጎጫ ማጣት) ያስከፍላል፣ የተሳሳተ ወይም የተባረረ መለያ አይደለም። ውድቅ የተደረጉ አስተያየቶች የጋራ አሸናፊውን እና ቀሪውን TTL በአቶሚክ ይመለሳሉ፡ ተራ ምርጫ በካርታው ላይ የተቀመጠውን የአካባቢ ቀነ-ገደብ እንደገና ይፈትሽ እና አሁንም በህይወት ያለ ብቁ አሸናፊ ይጠቀማል፣ አጠቃቀምን ነካ እና ለዛ መለያ ያለ ሌላ የጋራ ፅሁፍ መግባት። የማይገኝ ከሆነ ምርጫው የአካባቢውን እጩ ያቆያል፣ የተጋራው ፒን ሳይለወጥ ይተዋል እና አንድ የማረም መልእክት ያስተላልፋል። ውድቅ የተደረገ CAS SQLite አይጽፍም; Redis ስህተቶች፣ የጊዜ ማብቂያዎች ወይም የመግቢያ ሙሌት በምትኩ ያለውን የአካባቢ ስራ ይተገበራሉ። የተላከ ሚውቴሽን ምላሽ ጊዜው ካለፈ በኋላ (ተቀባይነት ያለው፣ ውድቅ ወይም ስህተት) ከደረሰ፣ የተመሳሰለ ትክክለኛ ተከታታይ-እሴት ማወዳደር-እና-ሰርዝ የባይት-ተመሳሳይ የጊዜ ማብቂያ የመመለሻ ረድፍ ብቻ ያስወግዳል። በዚያ ንጽጽር እና ስረዛ መካከል ምንም መጠበቅ የለም; አዲስ የተዘጋ ጽሑፍ ተጠብቆ ይቆያል። ጥበቃ የሚደረግለት ማስወጣት ያልተሳካው መለያ የራሱ አካባቢያዊ ፒን Redis ዝቅ እያለ እንኳን ያስወግዳል እና የጋራ ማስወጣት ከተረጋገጠ በኋላ እንደገና ያጸዳዋል። ቀደም የተጋሩ ምላሾች በመጠባበቅ ላይ ያሉ የተባረሩ አካባቢያዊ ፒን ወደነበሩበት መመለስ አይችሉም ምክንያቱም የጋራ ስኬቶች SQLite ፈጽሞ አይጽፉም። በኋላ የተቋረጠ ውድቀት መለያን እንደገና ሊያስተካክል ይችላል; በኋላ ተቀባይነት ያለው የጋራ ጽሁፍ በ Redis ውስጥ ብቻ ይኖራል. Redis ያመለጡ የአካባቢ መውደቅ ሁኔታን አያማክሩም። ነጂው ሲጠፋ፣ አዲስ የተመረጡ ፒኖች የባለአራት መስክ SQLite JSON ቅርፅን ይዘው ይቆያሉ፤ Redis ራውቲንግ ብቻ የሃሽ መለያ ማንነትን ይጨምራል። ቀድሞ የተዘጋጁ ፒኖች ጊዜው የሚያበቃበት ድንበራቸው ላይ እንደገና ተረጋግጧል። Redis የሊዝ ያልሆነ ምርጫ መደብሩን በድጋሚ ያነባል፣ ነገር ግን የተመሳሰለ የሊዝ እቅድ አሁንም በቅድመ-ፈች እና በእቅድ መካከል የተባረረ ፒን መጠቀም ይችላል (ተቀባይነት ያለው ምርጥ ጥረት መስኮት)። የሊዝ ውል ከዘላቂ የይገባኛል ጥያቄ በኋላ ሂሳቡን መቀየር አይችልም፡ ውድቅ ከተደረገ በኋላ የይገባኛል ጥያቄ የቀረበለትን እጩ ለጥያቄው ብቻ ያቆየዋል እና የተጋራውን አሸናፊ ሳይነካ ይተወዋል፣ ስለዚህ የሁኔታዎች ስምምነት በዚያ መንገድ ላይ የተገደበ ነው። የቀረው ሠንጠረዡ አሁንም ይሠራል፡ ይህ ጥምር ክፍለ ጊዜ ተጣባቂነት፣ ቤተኛ Codex መታጠፊያ ፒን ፣ የመለያ ሴማፎሮች ፣ መቆለፊያዎች ፣ ገደቦች ፣ ውቅር ወይም የጥሪ ምዝግብ ማስታወሻዎችን አያጋራም።

ሃርድዌር፡ በአንድ ጊዜ በተመሳሳይ ረጅም `/v1/responses` ሀ** ትውስታ-በጀት** ጥያቄ (ክምር + inflight-byte / #10110)። `N` ገለልተኛ `DATA_DIR` s አሁንም ክምርን ያበዛል፡ አስተናጋጅ RAM `N × cgroup` መሸፈን አለበት እንጂ “አንድ 16 Gi pod with N = 8” አይደለም። በአንድ SQLite ፋይል ላይ በጭራሽ `replicas > 1` አታድርጉ።

ንድፍ ጻፍ (ሁለት ክምር፣ ሁለት ጥራዞች — አይደለም `deploy.replicas: 2`):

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

በሂደት ላይ ያለ ጥግግት ( HTTP ማግለል መጨናነቅ) [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) ነው። በጋራ የሚበረክት ሁኔታ ላይ አንድ ምክንያታዊ ዘለላ [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) ነው።

## Gemini ክልላዊ ስህተቶች Docker ውስጥ

Google AI Studio / Gemini API HTTP 400ን በ FAILED_PRECONDITION እና `User location is not supported for the API use.` መመለስ ይችላል በአስተናጋጁ ላይ የተሳካ ጥያቄ መያዣው ተመሳሳይ የወጪ መንገድ መጠቀሙን አያረጋግጥም። DNS ማዘዝ፣ IPv4/IPv6 ግንኙነት፣ VPN ራውቲንግ እና የተዋቀሩ ፕሮክሲዎች ሊለያዩ ይችላሉ። [የ Google የሚደገፉ ክልሎችን](https://ai.google.dev/gemini-api/docs/available-regions) እንዲሁም ትክክለኛውን የግንኙነት መስመር ያረጋግጡ; ይህ ስህተት ብቻ መጥፎ API ቁልፍን አይለይም።

### ግንኙነት-ተኮር ተኪ ይምረጡ

ለተጎዳው Gemini ግንኙነት OmniRoute's [per-connection proxy ውቅርን](../ops/PROXY_GUIDE.md#4-level-proxy-system) ተጠቀም እና እንደገና ድገም።** ግንኙነትን ይሞክሩ** እና ተመሳሳይ ሞዴል ያለው ትንሽ ጥያቄ. ይህ የማስተላለፊያ ለውጡ ለዚያ ግንኙነት እንዲሰፋ ያደርገዋል። ተኪው ከመያዣው ውስጥ ሊደረስበት የሚችል መሆኑን እና ግንኙነቱ በትክክል እንደመረጠው ያረጋግጡ። መንገዱን መቀየር ወደላይ የክልል ብቁነት ዋስትና አይሰጥም።

### የአስተናጋጅ እና የመያዣ ኔትወርክን ያወዳድሩ

የተረጋገጡ ውጤቶችን ሲያወዳድሩ ቁልፉን, ሞዴል እና ጥያቄን አንድ አይነት ያቆዩ; ምስክርነቶችን፣ የተኪ የይለፍ ቃሎችን ወይም የፈቃድ ራስጌዎችን በአንድ ጉዳይ ላይ በጭራሽ አይለጥፉ። በመጀመሪያ OS ፈላጊው የትኛውን ቤተሰብ አድራሻ እንደሚያቀርብ መርምር፣ በአስተናጋጁ እና በመያዣው ውስጥ ያለውን ተመሳሳይ ትዕዛዝ በመጠቀም፡-

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

እርስዎ በሚያሄዱት አገልግሎት (ለምሳሌ `omniroute-web`) `omniroute` ። እነዚህ ትዕዛዞች የአድራሻ ቤተሰቦችን ያለ ምስክርነቶች ወይም IP አድራሻዎች ያትማሉ። የተመለሰ `6` የ IPv6 DNS ውጤት ብቻ ያሳያል፡ ያደርጋል** አይደለም** ጥቅም ላይ ሊውል የሚችል IPv6 መንገድ ወይም API መዳረሻ ያረጋግጡ። `curl` በተጫነበት ቦታ፣ በሁለቱም አካባቢዎች `curl -4 -I https://generativelanguage.googleapis.com` ከ `curl -6 -I https://generativelanguage.googleapis.com` ጋር ያወዳድሩ። የ HTTP ምላሽ ያልተረጋገጠ ስህተት ቢሆንም ለዚያ መፈተሻ ግንኙነትን ያረጋግጣል። የተረጋገጠው የሞዴል ጥያቄ ብቻ Gemini ብቁነትን ይፈትሻል።

### የአስተናጋጅ ደረጃ አማራጭ፡ የሚሰራ IPv6 እና ፈቺ ፖሊሲ

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) ዘጋቢ ኮንቴነር IPv6 ን በማንቃት እና የglibc አድራሻ ምርጫን በመቀየር በአካባቢያቸው ያለውን ተደራሽነት መልሷል። ይህንን እንደ አካባቢ-ተኮር አማራጭ አድርገው ይያዙት። የመፍትሄ አማራጮችን ከማስተካከልዎ በፊት የሚሰራ አስተናጋጅ IPv6፣የኮንቴይነር egress/routing እና የፋየርዎል ህጎችን ያረጋግጡ። የግል ULA አድራሻ በራሱ የወል IPv6 ግንኙነትን አይመሰርትም።

ቀድሞውኑ ከ Compose's ነባሪ አውታረ መረብ ጋር ለተያያዙ አገልግሎቶች፣ ይህ ቁራጭ በዚያ አውታረ መረብ ላይ IPv6 ያስችለዋል። የቀረውን አገልግሎትህን፣ ወደቦችህን፣ ጥራዞችህን እና ውቅረትህን አቆይ፡

```yaml
networks:
  default:
    enable_ipv6: true
```

ለተሰየመ አውታረ መረብ፣ አገልግሎቱ በትክክል በሚቀላቀለው አውታረ መረብ ላይ አንቃው። Docker የ ULA ንዑስ መረብን መመደብ ይችላል; አውታረ መረብዎ ሲፈልግ ብቻ ግልጽ፣ የማይደራረብ ንዑስ መረብ ይምረጡ። [Docker IPv6 አውታረ መረብን](https://docs.docker.com/engine/daemon/ipv6/) ይመልከቱ እና [የአውታረ መረብ አማራጮችን ይጻፉ](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) ።

በ** በglibc ላይ የተመሠረተ ምስል** , `/etc/gai.conf` የአድራሻ ምርጫን ሊለውጥ ይችላል. የአሁኑ ማከማቻ Dockerfile Debian ይጠቀማል; በሙስል ላይ የተመሰረቱ ምስሎች ይህንን ዘዴ አይጋሩም። ሪፖርት የተደረገው ማስተካከያ የ ULA መለያውን ከ `label fc00::/7 6` ወደ `label fc00::/7 1` ይለውጠዋል። ከምስሉ የተሟላ የመመሪያ ሠንጠረዥ ይጀምሩ እና ሌሎች ግቤቶችን ያስቀምጡ `label` ወይም `precedence` ማስገባት ነባሪውን ሰንጠረዥ ይተካዋል፣ ስለዚህ የተቀየረውን መስመር ብቻ የያዘ ፋይል በቂ አይደለም። የ [glibc ውቅር ማመሳከሪያ](https://github.com/bminor/glibc/blob/master/posix/gai.conf) እነዚያን የትርጉም ጽሑፎች ሰነድቷል። የተገመገመውን ፋይል ተነባቢ-ብቻ በ `/etc/gai.conf` አስረው እና እሱን ለመተግበር አገልግሎቱን እንደገና ይፍጠሩ።

ይህ OS አድራሻ ምርጫን ይለውጣል** በዚያ መያዣ ውስጥ ሁሉም የወጪ ትራፊክ** . እያንዳንዱ መተግበሪያ IPv6 እንዲመርጥ አያስገድድም: የመስቀለኛ መንገድ DNS ቅደም ተከተል እና የግንኙነት ምርጫም አስፈላጊ ነው. በተለይም `--dns-result-order=ipv4first` IPv4 ይመርጣል እና ለ IPv4-only ውድቀት መፍትሄ አይሆንም። [መስቀለኛ መንገድ DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder) ይመልከቱ።

ከማንኛውም የአስተናጋጅ ደረጃ ለውጥ በኋላ Gemini እና ሌሎች አቅራቢዎችዎን እንደገና ይሞክሩ። መልሶ ለመንከባለል፣ ብጁ `gai.conf` ተራራን ያስወግዱ፣ የቀደመውን የአውታረ መረብ ውቅር ወደነበረበት ይመልሱ እና በጥገና መስኮት ወቅት የተጎዳውን service/network ይፍጠሩ። አውታረ መረብን እንደገና መፍጠር ከእሱ ጋር የተያያዙ ሌሎች መያዣዎችን ሊያቋርጥ ይችላል; የማያቋርጥ የውሂብ መጠን አይሰርዙ.

## ጠቃሚ ማስታወሻዎች

- **SQLite WAL ሁነታ፦** OmniRoute የቅርብ ጊዜ ለውጦችን ወደ `storage.sqlite` መልሶ checkpoint ማድረግ እንዲችል `docker stop` እስኪጠናቀቅ መፍቀድ አለብዎት። አብረው የቀረቡት Compose ፋይሎች የ40s የማቆሚያ የእፎይታ ጊዜን አስቀድመው አዘጋጅተዋል። image-ውን በቀጥታ የሚያስኬዱ ከሆነ `--stop-timeout 40`ን ይጠቀሙ።
- **`DISABLE_SQLITE_AUTO_BACKUP`፦** መደበኛ/ከመጻፍ በፊት የሚደረጉ backup-ዎች በውጫዊ መንገድ የሚተዳደሩ ከሆነ ወደ `true` ያዘጋጁት። የነባር database ሽግግሮች አሁንም የራሳቸውን ዘላቂ የደህንነት snapshot እና የጅምላ ሽግግር መከላከያ ይፈልጋሉ።
- **የውሂብ ቋሚነት፦** በcontainer ዳግም ማስጀመሮች መካከል database-ዎን፣ ቁልፎችዎን እና ውቅሮችዎን ለማቆየት ሁልጊዜ volumeን ወደ `/app/data` mount ያድርጉ።
- **የPort ውቅር፦** ነባሪውን `20128` port ለመቀየር `PORT` environment variableን override ያድርጉ።

## በተጨማሪ ይመልከቱ

- [የVM ማሰማሪያ መመሪያ](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare ማዋቀር
- [የFly.io ማሰማሪያ መመሪያ](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — ወደ Fly.io ማሰማራት
- [የEnvironment ውቅር](../reference/ENVIRONMENT.md) — የተሟላ `.env` ማጣቀሻ
