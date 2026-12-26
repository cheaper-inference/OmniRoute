# 🐳 Docker Guide — OmniRoute (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Docker उपयोजनाचा संपूर्ण संदर्भ. जलद प्रारंभासाठी, [README मधील Docker विभाग](../README.md#-docker) पहा.

## सामग्री सारणी

- [जलद धाव](#quick-run)
- [पर्यावरण फाइलसह](#with-environment-file)
- [Docker तयार करा](#docker-compose)
- [उपलब्ध प्रोफाइल](#available-profiles)
- [कंटेनर कडक होणे](#container-hardening)
- [जेव्हा OmniRoute Docker मध्ये चालते तेव्हा होस्ट CLI टूल्स कॉन्फिगर करणे](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis साइडकार](#redis-sidecar)
- [Qdrant साइडकार](#qdrant-sidecar)
- [उत्पादन रचना](#production-compose)
- [डॉकरफाइल टप्पे](#dockerfile-stages)
- [गंभीर पर्यावरण परिवर्तने](#critical-environment-variables)
- [Docker कॅडीसह रचना करा (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare जलद बोगदा](#cloudflare-quick-tunnel)
- [प्रतिमा टॅग](#image-tags)
- [Docker मध्ये डॅशबोर्ड अद्यतने](#dashboard-updates-in-docker)
- [उपलब्धता: डीफॉल्ट SQLite एकल-प्रतिकृती आहे](#availability-default-sqlite-is-single-replica)
- [Gemini Docker मध्ये प्रादेशिक त्रुटी](#gemini-regional-errors-inside-docker)
- [महत्वाच्या नोट्स](#important-notes)

---

## जलद धाव

> **एका आदेशात सेल्फ-होस्ट?** [सेल्फ-होस्ट मार्गदर्शक](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (प्रकाशित प्रतिमा + Redis, लूपबॅक-केवळ, प्रोफाइल पर्याय नाही) पहा. खाली दिलेला क्विक रन हा एकल-कंटेनर मार्ग आहे ज्या वापरकर्त्यांनी आधीच इतरत्र Redis चालवले आहे.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## पर्यावरण फाइलसह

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
# मूलभूत प्रोफाइल (CLI साधने नाहीत)
docker compose --profile base up -d

# CLI प्रोफाइल (Claude Code, Codex, OpenClaw अंगभूत)
docker compose --profile cli up -d

# होस्ट प्रोफाइल (प्रामुख्याने Linux साठी; होस्ट CLI बायनरी केवळ-वाचनीय स्वरूपात माउंट करते)
docker compose --profile host up -d

# वेब प्रोफाइल (वेब-सत्र प्रदात्यांसाठी Chromium/Playwright)
docker compose --profile web up -d

# CLI + CLIProxyAPI साइडकार एकत्र करा
docker compose --profile cli --profile cliproxyapi up -d
```

## उपलब्ध प्रोफाइल्स

OmniRoute मध्ये प्रमुख उपयोजन प्रकारांसाठी Compose प्रोफाइल्स समाविष्ट आहेत. तुमच्या पर्यावरणाशी जुळणारे प्रोफाइल निवडा.

| प्रोफाइल         | सेवा              | कधी वापरावे                                                                                                                         | कमांड                                         |
| --------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (डीफॉल्ट) | `omniroute-base` | हेडलेस सर्व्हर / किमान रनटाइम, कोणतेही प्रदाता CLI सोबत समाविष्ट नाहीत                                                                    | `docker compose --profile base up -d`        |
| `cli`           | `omniroute-cli`  | `omniroute providers/setup/doctor` आणि सोबत समाविष्ट CLI (Codex, Claude Code, Droid, OpenClaw) वापरणारे एजंटिक कार्यप्रवाह              | `docker compose --profile cli up -d`         |
| `host`          | `omniroute-host` | `~/.local/bin`, `~/.codex`, `~/.claude` इत्यादी केवळ-वाचनीय स्वरूपात माउंट करून होस्ट CLI मध्ये `network_mode`-सदृश प्रवेश हवा असलेले Linux होस्ट | `docker compose --profile host up -d`        |
| `cliproxyapi`   | `cliproxyapi`    | अपस्ट्रीम CLI प्रॉक्सीकरणासाठी पोर्ट `8317` वर [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) साइडकार चालवा                | `docker compose --profile cliproxyapi up -d` |
| `web`           | `omniroute-web`  | ब्राउझर आवश्यक असलेले वेब-सत्र प्रदाते: `gemini-web`, `claude-web`, `claude-turnstile` (`runner-web` बिल्ड करते, Chromium समाविष्ट)           | `docker compose --profile web up -d`         |

> एकाधिक प्रोफाइल्स एकत्र वापरता येतात: `docker compose --profile cli --profile cliproxyapi up -d`.

## कंटेनर कडक होणे

`docker-compose.yml` मधील `base`, `web`, `cli` आणि `host` ॲप सेवा `cap_drop: [ALL]` आणि `no-new-privileges:true` सुरक्षा पर्याय वापरतात. प्रतिमा नॉन-रूट वापरकर्ता `node` म्हणून चालते आणि उच्च पोर्टवर ऐकते, म्हणून तिला Linux क्षमतेची आवश्यकता नाही. सुरक्षा पर्याय सेटुइड बायनरीद्वारे विशेषाधिकार मिळविण्यापासून प्रक्रियांना प्रतिबंधित करतो.

स्वयं-अपडेटरसाठी फक्त `cli` प्रोफाइल Docker सॉकेट माउंट करते. [एस्केप हॅच पहा: सुरक्षा परिणामांसाठी कंटेनरचे स्वतःचे CLIs कॉन्फिगर करा](#escape-hatch-configure-the-containers-own-clis-use-sparingly).

रूट फाइल सिस्टम डीफॉल्टनुसार लिहिण्यायोग्य राहते. `cli` प्रोफाइल कंटेनरच्या होम डिरेक्टरीमध्ये CLI कॉन्फिगरेशन आणि कॅशे लिहिते, `web` प्रोफाइल Chromium सत्र स्थिती संग्रहित करते आणि Next.js रनटाइम `/app/data` बाहेर कॅशे लिहू शकते.

`base` प्रोफाइलसह केवळ-वाचनीय रूट फाइलप्रणाली वापरून पाहण्यासाठी, हे `docker-compose.yml` च्या पुढे `docker-compose.override.yml` म्हणून जतन करा. कंपोझ आपोआप ओव्हरराइड वाचते.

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

विद्यमान `/app/data` माउंट लिहिण्यायोग्य राहतो. प्रोडक्शनमध्ये हे ओव्हरराइड वापरण्यापूर्वी तुमच्या वर्कलोडची चाचणी घ्या, कारण त्याला इतर मार्गांवर लिहावे लागेल.

## OmniRoute Docker मध्ये चालत असताना होस्ट CLI साधने कॉन्फिगर करणे

`omniroute setup-codex`, `setup-claude`, `config set <tool>` आणि डॅशबोर्डचे
**कॉन्फिग जतन करा** बटण हे सर्व `~/.codex/*.config.toml` सारख्या फाइल्स लिहितात. त्या पाथना
फक्त CLI प्रत्यक्षात ज्या मशीनवर चालते तिथेच अर्थ असतो. त्या कंटेनरच्या आत
चालवल्यास, लेखन कंटेनरच्या स्वतःच्या होममध्ये (`/home/node` —
इमेज `USER node` म्हणून चालते) होते, जिथून कोणताही होस्ट CLI ते कधीही वाचणार नाही आणि कंटेनर
पुन्हा तयार केल्याच्या क्षणी ते हटवले जाते.

OmniRoute हे ओळखते आणि तुम्हाला वापरता न येणारे यश नोंदवण्याऐवजी
सूचनांसह लेखनास नकार देते: CLI `2` सह बंद होते आणि API
`containerEphemeralTarget: true` सह `422` प्रतिसाद देते.

### शिफारस केलेली पद्धत: CLI होस्टवर आणि OmniRoute Docker मध्ये चालवा

कंटेनर API उपलब्ध करून देतो; CLI तुमची होस्ट साधने कॉन्फिगर करतो.

```bash
docker compose --profile base up -d

npm install -g omniroute
omniroute connect http://localhost:20128   # CLI ला कंटेनरकडे निर्देशित करा
omniroute setup-codex                      # तुमच्या होस्टवरील वास्तविक ~/.codex मध्ये लिहिते
```

Codex, Claude Code, Cursor किंवा तत्सम साधने तुमच्या
लॅपटॉपवर चालत असतील तेव्हा हा योग्य पर्याय आहे — आणि हीच नेहमीची मांडणी असते.

### पर्याय: होस्ट कॉन्फिग डिरेक्टरी bind-mount करा (`host` प्रोफाइल)

कंटेनरनेच तुमचे होस्ट कॉन्फिग लिहावे असे तुम्हाला वाटत असल्यास,
डिरेक्टरी माउंट करा आणि `CLI_CONFIG_HOME` ला माउंट रूटकडे निर्देशित करा. `host` प्रोफाइल
हे आधीच करते:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

bind mount मुळेच पाथ विश्वासार्ह बनतो: OmniRoute
`/proc/self/mountinfo` वाचते आणि माउंट केलेल्या पाथवर (तसेच ज्यांच्या
चाइल्ड डिरेक्टरी माउंट आहेत अशा डिरेक्टरींवर, जी वरील `/host-home` ची नेमकी रचना आहे) लेखनास अनुमती देते, तसेच
माउंट न केलेल्या पाथना नकार देणे सुरू ठेवते.

### पर्यायी मार्ग: कंटेनरचे स्वतःचे CLI कॉन्फिगर करा (मर्यादितपणे वापरा)

CLI खरोखरच कंटेनरमध्ये असतील (`cli` प्रोफाइल), तर लेखन
हेतुपुरस्सर असते. कोणत्याही `setup-*` कमांडला `--allow-container-write` द्या किंवा
सर्व्हरसाठी `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` सेट करा. कंटेनर हटवल्यानंतर
लेखन टिकणार नाही, अशा इशाऱ्यासह ते पुढे सुरू राहते.

> **सुरक्षा इशारा — `cli` प्रोफाइल + `docker.sock` माउंट.**
> कंटेनरमधील auto-updater ला होस्ट daemon वरून stack पुन्हा तयार करता यावा म्हणून
> `cli` प्रोफाइल `/var/run/docker.sock` bind-mount करते
> (`src/lib/system/autoUpdate.ts` त्या socket चा शोध घेते आणि तो
> अनुपस्थित असल्यास Docker पाथ वगळते). तो socket ही **host-root विश्वासाची
> सीमा** आहे: त्यापर्यंत पोहोचू शकणारी कोणतीही गोष्ट root म्हणून होस्ट Docker daemon
> नियंत्रित करते — ती होस्टवरील कोणताही कंटेनर तयार करू, तपासू, थांबवू आणि काढून टाकू शकते.
> याचे परिणाम:
>
> 1. **`cli` प्रोफाइलचा पोर्ट नेटवर्कवर कधीही उघडा करू नका.** तो
>    `127.0.0.1` वर प्रकाशित करा (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`)
>    — LAN वरून उपलब्ध असलेले `cli` प्रोफाइल कोणत्याही dashboard-स्तरीय RCE चे
>    संपूर्ण होस्ट ताब्यात घेण्यात रूपांतर करते.
> 2. **`cli` प्रोफाइलमध्ये कोणत्याही अतिरिक्त होस्ट डिरेक्टरी bind करू नका.**
>    Docker socket सोबत आणखी कोणतेही माउंट असल्यास कंटेनरला तुमच्या
>    फाइलसिस्टम आणि होस्ट कॉन्फिगवर पूर्ण read/write प्रवेश मिळतो. एखाद्या साधनाला
>    प्रकल्प पाहण्याची आवश्यकता असल्यास, ते CLI binary सह स्थानिकरीत्या चालवा — ते
>    `cli` कंटेनरमध्ये माउंट करू नका.
>
> तुम्हाला कंटेनरमधील auto-update ची आवश्यकता नसल्यास, `cli` प्रोफाइल बंदच ठेवा
> (`COMPOSE_PROFILES=core,redis` किंवा त्यापेक्षा लहान). इतर प्रोफाइल
> Docker socket माउंट करत नाहीत.
>
> MITM संबंधित धोका मॉडेलसाठी `docs/security/MITM-TPROXY-DECRYPT.md` (git; `/docs` मध्ये संकलित केलेले नाही) पहा
> आणि `codex`/`claude-code`/`droid`/`openclaw` binary उगम-साखळीसाठी
> `docs/security/SUPPLY_CHAIN.md` पहा.

## Redis साइडकार

OmniRoute वितरित दर-मर्यादक आणि सामायिक कॅशेसाठी Redis वर अवलंबून आहे. `redis` सेवा `docker-compose.yml` मध्ये **नेहमी परिभाषित केलेली असते** (तिच्यावर कोणतेही प्रोफाइल गेट नाही) आणि ती इतर कोणत्याही प्रोफाइलसोबत सुरू होते.

| तपशील                | मूल्य                                    |
| -------------------- | -------------------------------------- |
| इमेज                  | `redis:7-alpine`                       |
| कंटेनरचे नाव            | `omniroute-redis`                      |
| अंतर्गत पोर्ट           | `6379`                                 |
| होस्ट पोर्ट (ओव्हरराइड) | `REDIS_PORT` (डीफॉल्ट `6379`)           |
| होस्ट बाइंड (ओव्हरराइड) | `REDIS_BIND_HOST` (डीफॉल्ट `127.0.0.1`) |
| व्हॉल्यूम               | `omniroute-redis-data` → `/data`       |
| आरोग्य तपासणी         | `redis-cli ping` (10s अंतराने)           |

संबंधित पर्यावरणीय चल:

- `REDIS_URL` — अॅपमध्ये अंतःक्षेपित केलेली कनेक्शन स्ट्रिंग (डीफॉल्टनुसार `redis://redis:6379`).
- `REDIS_PORT` — Redis कंटेनरसाठी होस्ट-बाजूचे पोर्ट मॅपिंग.
- `REDIS_BIND_HOST` — पोर्ट ज्या होस्ट इंटरफेसवर प्रकाशित केला जातो तो इंटरफेस. डीफॉल्ट `127.0.0.1`.

> **डीफॉल्टनुसार लूपबॅक का वापरला जातो:** साइडकार `requirepass` शिवाय चालतो आणि अॅप
> कंटेनर कंपोज नेटवर्कवरून (`redis:6379`) त्याच्याशी जोडले जातात — प्रकाशित पोर्ट
> केवळ होस्ट-बाजूच्या साधनांसाठी (`redis-cli`, स्थानिक `npm run dev`) उपलब्ध आहे.
> `0.0.0.0` वर प्रकाशित केल्यास प्रमाणीकरण नसलेला Redis तुमच्या LAN वरील प्रत्येक
> होस्टसमोर उघड होईल. तुम्ही `REDIS_BIND_HOST=0.0.0.0` सेट केल्यास, सेवा `command:`
> मध्ये `--requirepass` देखील जोडा.

**Redis अक्षम करण्याची** शिफारस केली जात नाही (दर-मर्यादक इन-मेमरी फॉलबॅकवर अवनत होईल). ते करणे आवश्यक असल्यास, `docker-compose.yml` मधील `redis:` सेवा ब्लॉक काढून टाका/कॉमेंट करा किंवा ती शून्यापर्यंत स्केल करा:

```bash
docker compose up -d --scale redis=0
```

## Qdrant साइडकार

`memory` प्रोफाइल Qdrant पर्यायी वेक्टर स्टोअर म्हणून चालवते. [मेमरी सिस्टीम](../frameworks/MEMORY.md) कधी वापरायची ते पहा.

नवीन स्थापनेसाठी कोणत्याही अतिरिक्त चरणांची आवश्यकता नाही: `docker compose --profile memory up -d` रिक्त व्हॉल्यूम तयार करते.

### विद्यमान Qdrant व्हॉल्यूम अपग्रेड करत आहे

Qdrant एकाच नोडवर किरकोळ आवृत्त्या वगळण्यास समर्थन देत नाही: प्रत्येक प्रारंभ मागील मायनरमधून स्टोरेज स्थलांतरित करतो. जुन्या व्हॉल्यूमवर वर्तमान प्रतिमा सुरू करणे `Failed to read segment state` सह स्टार्टअपवर थांबू शकते. तुम्ही नवीन कंपोझ फाइल सुरू करण्यापूर्वी प्रत्येक मायनरच्या नवीनतम पॅचद्वारे `omniroute-qdrant-data` व्हॉल्यूम स्टेप करा.

1. साइडकार थांबवा आणि वर्तमान निर्देशिकेत व्हॉल्यूमची एक प्रत जतन करा:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. क्रमाने प्रत्येक आवृत्ती एकदाच सुरू करा. लूप पहिल्या आवृत्तीवर थांबतो जी सुरू होत नाही किंवा तयार होत नाही:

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

3. साइडकार पुन्हा सुरू करा: `docker compose --profile memory up -d`.

तुमचा व्हॉल्यूम आधीच चालू असलेल्या आवृत्त्या वगळा. OmniRoute v3.8.55 आणि पूर्वी पाठवलेले Qdrant v1.12.4, आणि v3.8.56 पाठवलेले v1.17.1; लूप v1.17.1 पासून सुरू होते कारण ते v1.12.4 ने लिहिलेले स्टोरेज उघडते.

एखादे पाऊल अयशस्वी झाल्यास, `qdrant-upgrade` कंटेनर काढा आणि पुन्हा प्रयत्न करण्यापूर्वी `qdrant-storage.tgz` व्हॉल्यूममध्ये पुनर्संचयित करा. दरम्यान OmniRoute काम करत राहते: जेव्हा Qdrant अगम्य असते तेव्हा पुनर्प्राप्ती स्थानिक स्टोअरमध्ये येते.

## उत्पादन रचना

dev च्या बाजूने चालणाऱ्या वेगळ्या उत्पादन स्नॅपशॉटसाठी, `docker-compose.prod.yml` वापरा.

| तपशील              | मूल्य                                                                             |
| ------------------ | ------------------------------------------------------------------------------- |
| फाईल               | `docker-compose.prod.yml`                                                       |
| डीफॉल्ट डॅशबोर्ड पोर्ट | `PROD_DASHBOARD_PORT=20130` (अंतर्गत `${DASHBOARD_PORT:-20128}` वर मॅप केलेले)        |
| डीफॉल्ट API पोर्ट    | `PROD_API_PORT=20131`                                                           |
| प्रतिमा             | `omniroute:prod` ( `runner-cli` लक्ष्यापासून तयार केलेले)                             |
| Redis कंटेनर         | `omniroute-redis-prod` (`redis:8.8.6`, समर्पित `redis-prod-data` खंड)             |
| डेटा व्हॉल्यूम         | `omniroute-prod-data` (नाव दिलेले, पुनर्बांधणीमध्ये कायम)                              |
| आरोग्य तपासणी       | `node healthcheck.mjs` + `redis-cli ping`, Redis आरोग्यावर `depends_on` gated सह |

कसे वापरावे:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

प्रोड स्टॅक डेव्ह कंपोझ (भिन्न कंटेनरची नावे, पोर्ट आणि व्हॉल्यूम) च्या समांतर चालतो, त्यामुळे उत्पादन चालू असताना तुम्ही स्थानिक पातळीवर पुनरावृत्ती सुरू ठेवू शकता.

## डॉकरफाइल टप्पे

रेपॉजिटरी एक मल्टी-स्टेज डॉकरफाइल (`Dockerfile`) पाठवते. चार टप्पे उघड आहेत; तुमच्या वापरासाठी योग्य `target` निवडा.

| स्टेज           | मूळ प्रतिमा             | उद्देश                                                                                                                                                                                                                                           |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | deps (`npm ci --legacy-peer-deps`) स्थापित करते आणि `npm run build` चालवते (Turbopack बाय डीफॉल्ट — खाली बिल्ड-टाइम संसाधने पहा)                                                                                                                      |
| `runner-base` | `node:26-trixie-slim` | Next.js स्टँडअलोन आउटपुटसह उत्पादन रनटाइम.** कोणताही प्रदाता CLIs बंडल केलेला नाही.**                                                                                                                                                                  |
| `runner-cli`  | `runner-base`         | `git`, `docker.io`, `docker-compose` आणि जागतिक CLIs जोडते : `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** एजंटिक वर्कफ्लोसाठी हे निवडा.**                                                                                   |
| `runner-web`  | `runner-base`         | वेब-सत्र प्रदात्यांसाठी Playwright + एक Chromium ब्राउझर (`--with-deps`) जोडते: `gemini-web`, `claude-web`, `claude-turnstile`.** तुम्ही ते प्रदाते वापरता तेव्हा हे निवडा** — साधी प्रतिमा विनंतीच्या वेळी त्याशिवाय अयशस्वी होते (रिलीज चॅनेल अंतर्गत `-web` नोट पहा). |

एक विशिष्ट लक्ष्य व्यक्तिचलितपणे तयार करा:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### बिल्ड-टाइम संसाधने

तीन बिल्ड आर्ग्स `builder` स्टेजची किंमत नियंत्रित करतात. ते बिल्ड-टाइम आहेत फक्त — `OMNIROUTE_MEMORY_MB` (खाली) एक वेगळा, रनटाइम नॉब आहे.

| arg तयार करा                | डीफॉल्ट | प्रभाव                                                                       |
| --------------------------- | ------ | --------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0` वेबपॅकसह तयार करते: लोअर पीक मेमरी, हळू. `1` Turbopack मध्ये निवड करतो.        |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | तयार केलेल्या `next build` साठी V8 हीप सीलिंग (`--max-old-space-size`) .        |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | फीड `CIRCLE_NODE_TOTAL`; पुढे पृष्ठ-डेटा संकलनासाठी `workers = N - 1` प्राप्त होतो. |

`OMNIROUTE_BUILD_WORKERS` हा मोठ्या बिल्डरवर उठवणारा आणि अडथळा निर्माण झालेला मरण पावल्यावर संशय घेणारा आहे** नंतर** `✓ Compiled successfully` प्रत्येक पृष्ठ-डेटा कार्यकर्ता ही स्वतःची प्रक्रिया आहे, आणि त्याचप्रमाणे पालक `next build` देखील आहे; थेट VPS पुनरुत्पादन (इश्यू #7518) ने प्रत्येक प्रक्रियेचे पीक RSS ~ 4.5 GB वर `NODE_OPTIONS` ढीग ध्वजापासून स्वतंत्रपणे मोजले (Turbopack V8 हीपच्या बाहेर native/Rust मेमरीमध्ये संकलित करते). `2` चे डीफॉल्ट (→ 1 कार्यकर्ता, 2 प्रक्रिया एकूण) 16 GB / 4 vCPU GitHub-होस्ट केलेल्या धावपटूंसाठी आकारले जातात जे प्रकाशन पाइपलाइन वापरतात. `8` (→ 7 कामगार) वर धावपटूची मेमरी संपली आणि बिल्डकिटने `ResourceExhausted: ... cannot allocate memory` बरोबरची पायरी अयशस्वी केली; `3` (→ 2 कामगार) अद्याप बसत नाहीत एकदा प्रति-प्रक्रिया RSS अनुमान काढण्याऐवजी थेट मोजमाप केली गेली. `tests/unit/docker-build-memory-budget.test.ts` मोजलेल्या आकृतीच्या विरूद्ध अंकगणित करते आणि जर एकतर नॉब धावपटूला मागे टाकत असेल तर तो अपयशी ठरतो.

Turbopack मूळ रस्ट मेमरीमध्ये संकलित करते जी जिवंत आहे** बाहेर** V8 हीप, त्यामुळे `OMNIROUTE_BUILD_MEMORY_MB` त्याला बांधत नाही. मेमरी सीलिंग असलेल्या होस्टवर OOM किलर द्वारे बिल्डला SIGKILLed जाते ज्यामध्ये अजिबात एरर मजकूर नसतो — ते फक्त मध्य `Creating an optimized production build` थांबते, जे मेमरीबाहेर पडण्याऐवजी हँगसारखे वाचते. म्हणूनच `npm run dev` / `npm run build` विपरीत `Dockerfile` वेबपॅक (`OMNIROUTE_USE_TURBOPACK=0`) वर डीफॉल्ट होते, जेथे Turbopack हा कोड डीफॉल्ट असतो: एक बेअर `docker build .` ज्यामध्ये बिल्ड आर्ग्स नसतात (रेल्वे आणि इतर वन-क्लिक होस्ट चालवतात) मेमरी-कॅप्ड बिल्डरवर शांतपणे मरू नये. प्रकाशित प्रतिमा आधीच `docker-publish.yml` मध्ये स्पष्टपणे `OMNIROUTE_USE_TURBOPACK=0` पास करतात. भरपूर RAM असलेल्या बिल्डरवर, जलद बिल्डसाठी Turbopack निवड करा:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` सक्षम आहे, म्हणून `next build` पालक चालवते** आणि** एक कार्यकर्ता प्रक्रिया आणि प्रत्येक स्वतंत्रपणे `OMNIROUTE_BUILD_MEMORY_MB` सन्मान करतो. कंटेनरच्या कमाल मर्यादेचा आकार एकदा नव्हे तर त्या मूल्याच्या अंदाजे दुप्पट करा.

या झाडावर मोजलेले (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| बंडलर      | कंटेनर कमाल मर्यादा | परिणाम                     |
| --------- | ---------------- | -------------------------- |
| Turbopack | 8 GiB / 16 GiB   | OOM- दोघांनाही मारले, शांतपणे  |
| वेबपॅक      | 8 GiB            | कामगार SIGKILLed तयार करा  |
| वेबपॅक      | 12 GiB           | यशस्वी, 11.1 GiB वर पोहोचला |

### रनटाइम डीफॉल्ट

`runner-base` द्वारे निर्यात केलेले डीफॉल्ट : `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Docker मध्ये मेमरी वर्तन:

- प्रतिमा `OMNIROUTE_MEMORY_MB=1024` सेट करते आणि त्यातून `NODE_OPTIONS=--max-old-space-size=1024` मिळवते.
- वास्तविक सर्व्हर प्रक्रिया स्टँडअलोन लाँचरद्वारे सुरू केली जाते, जी `OMNIROUTE_MEMORY_MB` वाचते आणि `--max-old-space-size=<OMNIROUTE_MEMORY_MB>` जोडते.
- नोड शेवटचे पुनरावृत्ती केलेले `--max-old-space-size` मूल्य वापरते, म्हणून `OMNIROUTE_MEMORY_MB` सेट करणे प्रभावी Docker हीप मर्यादा नियंत्रित करते.
- प्रतिमा नेहमी सेट करत असल्यामुळे, लाँचरचा स्वतःचा RAM-कॅलिब्रेटेड फॉलबॅक कधीही Docker अंतर्गत लागू होत नाही. वर्कलोडसाठी ते स्पष्टपणे वाढवा (खालील सारणी). कोडिंग-एजंट `/v1/responses` साठी `2048` अजूनही खूप लहान आहे.

<a id="runtime-ram-for-coding-agents"></a>

### कोडिंग एजंटसाठी रनटाइम RAM

1 GiB Docker डीफॉल्ट एक dashboard/light-chat मजला आहे, उत्पादन आकार नाही. लांब `POST /v1/responses` बॉडी (शेकडो संदेश, दहापट टूल्स) कॉम्प्रेशन दरम्यान अनेक इन-मेमरी आलेख राखून ठेवतात. दोन ओव्हरलॅपिंग ~ 3 MiB / ~ 750k-टोकन विनंत्यांनी V8 येथे रद्द केला आहे** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) आणि 16 GiB cgroup OOM देखील दाबा. [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) पहा.

आकार** cgroup `--memory` ढिगाऱ्याच्या वर** — नेटिव्ह बफर, SQLite आणि कॉम्प्रेशन इंटरमीडिएट्स V8 च्या बाहेर बसतात.

| कामाचा ताण                       | `OMNIROUTE_MEMORY_MB` | कंटेनर / cgroup        | नोट्स                                                                  |
| -------------------------------- | --------------------- | -------------------- | --------------------------------------------------------------------- |
| डॅशबोर्ड, एक हलकी गप्पा             | `1024` (इमेज डीफॉल्ट)   | ≥2 GiB               |                                                                       |
| एक कोडिंग एजंट (Claude/Codex/Grok) | `8192`                | ≥10 GiB              | ठराविक एकल-सत्र `/v1/responses`                                        |
| दोन समवर्ती लांब `/v1/responses`   | `10240`–`12288`       | ≥12–16 GiB           | ~ 12 GiB ढीग येथे मोजलेले V8 निरस्त केले                                     |
| तीन + समवर्ती दीर्घ संदर्भ           | एका प्रक्रियेवर करू नका   | serialize / अधिक RAM | डिफॉल्ट हेवीवेट प्रवेश 1 इन-फ्लाइट आहे; RAM शिवाय ते वाढवणे गर्भपात पुन्हा सुरू करते |

बेअर मेटलवरील `omniroute serve` चे RAM (क्लॅम्प्ड `[512, 4096]`) ~ 35% कॅलिब्रेट करते जेव्हा `OMNIROUTE_MEMORY_MB` असते** अनसेट** . Docker नेहमी `1024` सेट करते, जेणेकरून कॅलिब्रेशन कधीही अधिकृत प्रतिमेमध्ये चालत नाही.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## महत्त्वाचे पर्यावरण चल

[ENVIRONMENT.md](../reference/ENVIRONMENT.md) मध्ये दस्तऐवजीकरण केलेल्या डीफॉल्ट्सव्यतिरिक्त, Docker अंतर्गत चालवताना खालील चल सर्वाधिक महत्त्वाचे आहेत:

| चल                            | उद्देश                                                                                                                                                                                                                                                  | डीफॉल्ट                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket ब्रिजसाठी सामायिक गुप्त मूल्य. **उत्पादन वातावरणात आवश्यक** — एक मजबूत यादृच्छिक स्ट्रिंग सेट करा.                                                                                                                                                        | सेट केलेले नाही (द्यावे लागेल) |
| `REDIS_URL`                   | दर मर्यादक / कॅश बॅकएंडसाठी कनेक्शन स्ट्रिंग                                                                                                                                                                                                                   | `redis://redis:6379`    |
| `REDIS_PORT`                  | समाविष्ट Redis कंटेनरसाठी होस्ट-साइड पोर्ट                                                                                                                                                                                                                 | `6379`                  |
| `REDIS_BIND_HOST`             | समाविष्ट Redis पोर्ट ज्या होस्ट इंटरफेसवर प्रकाशित केला जातो तो इंटरफेस (तुम्ही AUTH जोडत नाही तोपर्यंत लूपबॅक)                                                                                                                                                       | `127.0.0.1`             |
| `AUTO_UPDATE_HOST_REPO_DIR`   | स्वयं-अद्यतन कार्यप्रवाहांसाठी `cli` प्रोफाइलमध्ये `/workspace/omniroute` येथे माउंट केलेला होस्ट पथ                                                                                                                                                                 | `.` (सध्याची निर्देशिका)   |
| `OMNIROUTE_MEMORY_MB`         | Docker स्वतंत्र सर्व्हरसाठी रनटाइम Node हीपची कमाल मर्यादा; वरील इमेज डीफॉल्ट अधिलिखित करते. कोडिंग एजंट्स: `8192`+ ([रनटाइम RAM](#runtime-ram-for-coding-agents) पहा).                                                                                           | `1024`                  |
| `DASHBOARD_PORT` / `API_PORT` | डॅशबोर्ड (20128) आणि API (20129) साठी उघडे केलेले पोर्ट अधिलिखित करते                                                                                                                                                                                         | `20128` / `20129`       |
| `APP_BIND_HOST`               | docker-compose डॅशबोर्ड/API/live-WS पोर्ट ज्या होस्ट इंटरफेसवर प्रकाशित करते तो इंटरफेस. `REQUIRE_API_KEY=false` (डीफॉल्ट) असल्यास, `0.0.0.0` अनामिक `/v1` प्रॉक्सी LAN समोर उघड करते — केवळ `REQUIRE_API_KEY=true` असल्यास किंवा पुढे रिव्हर्स प्रॉक्सी असल्यासच व्याप्ती वाढवा. | `127.0.0.1`             |
| `CLIPROXY_BIND_HOST`          | docker-compose ज्या होस्ट इंटरफेसवर `cliproxyapi` साइडकार प्रकाशित करते तो इंटरफेस — त्याच्या डेटा व्हॉल्यूममध्ये प्रदाता क्रेडेन्शियल्स साठवली जातात.                                                                                                                      | `127.0.0.1`             |
| `OMNIROUTE_PLUGINS_DIR`       | रनटाइम प्लगइन स्कॅनर ज्या निर्देशिकेतून वाचतो आणि ज्यामध्ये स्थापित करतो ती निर्देशिका. प्लगइन्स bind-mounted केलेले असताना ती सेट करा: डीफॉल्ट `HOME` चे अनुसरण करते, जे इमेजने एक्सपोर्ट केलेले असेलच असे नाही.                                                                       | `~/.omniroute/plugins`  |
| `OMNIROUTE_BASE_PATH`         | ॲप रिव्हर्स प्रॉक्सीच्या मागे प्रकाशित केलेले असताना वापरला जाणारा URL उपपथ (उदा. `/omniroute`)                                                                                                                                                                 | _(रिक्त = रूट)_           |
| `NEXT_PUBLIC_BASE_URL`        | उपपथासह सार्वजनिक ब्राउझर ओरिजिन (उदा. `https://host/omniroute`)                                                                                                                                                                                        | सेट केलेले नाही             |
| `PROD_DASHBOARD_PORT`         | `docker-compose.prod.yml` साठी होस्ट-साइड डॅशबोर्ड पोर्ट                                                                                                                                                                                                  | `20130`                 |
| `CLIPROXYAPI_PORT`            | `cliproxyapi` साइडकारसाठी होस्ट-साइड पोर्ट                                                                                                                                                                                                              | `8317`                  |

## सबपाथवर रिव्हर्स प्रॉक्सी (Traefik / nginx)

Next.js `basePath` स्टँडअलोन बंडलमध्ये संकलित केले आहे. OmniRoute ॲप रूटवर सेंटिनेल फाइलमध्ये बेक केलेले मूल्य रेकॉर्ड करते ( `npm run build` दरम्यान लिहिलेले; `scripts/docker/ensure-docker-base-path.mjs` द्वारे वाचलेले) आणि कंटेनर सुरू झाल्यावर `OMNIROUTE_BASE_PATH` शी तुलना करते. जेव्हा ते वेगळे होतात आणि डोमेन रूटसाठी प्रतिमा तयार केली गेली होती, तेव्हा एंट्रीपॉइंट स्टँडअलोन मॅनिफेस्ट, एम्बेडेड `basePath`/`assetPrefix` लिटरल्स पुन्हा लिहितो (पुढील 16 `assetPrefix` वरून SSR मालमत्ता URLs रेंडर करते — पॅचर त्यामध्ये सबपाथ मिरर करते), `/_next/static` म्हणून URLs, मीडिया इंपोर्ट्स, प्रीरेंडर एरर पेज) आणि `node dev/run-standalone.mjs` रन होण्यापूर्वी क्लायंट `process.env` shim.

### रचना तयार करा (शिफारस केलेले)

दोन्ही व्हेरिएबल्स `.env` मध्ये सेट करा, नंतर पुन्हा तयार करा जेणेकरून प्रतिमा आणि रनटाइम सहमत होईल:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` `OMNIROUTE_BASE_PATH` Docker बिल्ड-आर्ग म्हणून आणि रनटाइम पर्यावरण व्हेरिएबल म्हणून फॉरवर्ड करते.

### पूर्व-निर्मित रूट प्रतिमा + रनटाइम सबपाथ

प्रकाशित `cheaperinference/omniroute:*` प्रतिमा डोमेन रूटसाठी तयार केल्या आहेत. तुम्ही अजूनही रनटाइमवर `OMNIROUTE_BASE_PATH` सेट करू शकता; एकदा स्टार्टअप झाल्यावर कंटेनर बंडलला पॅच करतो. ते जुळणाऱ्या सार्वजनिक उत्पत्तीसह पेअर करा:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

फॉरवर्ड करण्यासाठी रिव्हर्स प्रॉक्सी कॉन्फिगर करा** पूर्ण** बाह्य मार्ग (उपसर्ग काढून टाकू नका). ट्रॅफिकने `PathPrefix(`/omniroute `)` ला कंटेनरमध्ये `StripPrefix` शिवाय रूट केले पाहिजे, म्हणून Next.js `/omniroute/...` मिळते आणि `/omniroute/_next/...` कडून मालमत्ता प्रदान करते.

Docker हेल्थचेक सक्रिय `OMNIROUTE_BASE_PATH` सह उपसर्ग असलेल्या लाइटवेट `/healthz` लाइफसायकल एंडपॉइंटची तपासणी करते. human/dashboard निदानासाठी `/api/monitoring/health` उपलब्ध आहे; कंटेनर HEALTHCHECK त्याच्याकडे परत निर्देशित करण्यासाठी (उदाहरणार्थ सखोल आरोग्य अंमलबजावणीसाठी), `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health` सेट करा. तो मार्ग म्हणजे ए** खोल** तपासा (DB + मॉनिटरिंग सारांश) — Docker च्या क्वचित `HEALTHCHECK` साठी योग्य आहे जर तुम्ही पुन्हा निवड केली तर, परंतु** नाही** Kubernetes `livenessProbe` अंतरासाठी.

वाद्यवृंदांसाठी (कुबर्नेट्स, भटक्या इ.):

| तपास          | प्राधान्य द्या                                                     | टाळा                                     |
| ------------- | --------------------------------------------------------------- | ---------------------------------------- |
| जिवंतपणा       | मुख्य पोर्टवर HTTP `GET /livez`, किंवा TCP (`PORT`, डीफॉल्ट `20128`) | जिवंतपणा म्हणून `/api/monitoring/health`    |
| तत्परता        | HTTP `GET /healthz`                                             | टाइट टाइमआउट जे इव्हेंट-लूप व्यस्तांना मृत मानतात |
| खोल / ब्लॅकबॉक्स | `/api/monitoring/health`                                        | —                                        |

`/healthz` अहवाल प्रक्रिया जीवनचक्र (`ok` / `starting` / `stopping`). `/livez` केवळ प्रक्रिया-जिवंत आहे (200 जेव्हा हँडलर चालवू शकतो; तो तयारीची वाट पाहत नाही). दोन्ही अजूनही विनंती हाताळणी सारख्याच नोड इव्हेंट लूपवर चालतात, त्यामुळे CPU-बद्ध कॅटलॉग किंवा कॉम्प्रेशन कार्य त्यांना — व्यस्त ≠ मृत विलंब करू शकते. जर HTTP वेळ संपली तर TCP जिवंतपणाला प्राधान्य द्या. संपूर्ण तपासणी मार्गदर्शन: [मॉनिटरिंग मार्गदर्शक — कुबर्नेट्स प्रोब शिफारसी](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker कॅडीसह तयार करा (HTTPS ऑटो-टीएलएस)

Caddy च्या स्वयंचलित SSL तरतूदीचा वापर करून OmniRoute सुरक्षितपणे उघड केले जाऊ शकते. तुमच्या डोमेनचे DNS A रेकॉर्ड तुमच्या सर्व्हरच्या IP कडे निर्देश करत असल्याची खात्री करा.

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

कॅडी अपस्ट्रीम कंटेनरसाठी मानक फॉरवर्डिंग शीर्षलेख सेट करते. OmniRoute OAuth कॉलबॅक आणि जनरेट केलेल्या सार्वजनिक लिंक्ससाठी `NEXT_PUBLIC_BASE_URL` वापर प्रामाणिक सार्वजनिक मूळ म्हणून करते; प्रमाणीकृत डॅशबोर्ड लेखन समान-मूळ विनंत्या आणि सत्र-बाउंड CSRF संरक्षण वापरतो. केवळ प्रगत उपयोजनांसाठी `OMNIROUTE_TRUST_PROXY` सक्षम करा जिथे तुम्हाला OmniRoute सुस्पष्ट कॉन्फिगरेशनऐवजी विश्वासार्ह फॉरवर्ड केलेल्या शीर्षलेखांमधून सार्वजनिक उत्पत्ती मिळवावी अशी तुमची इच्छा आहे.

## Cloudflare Quick Tunnel

Docker डिप्लॉयमेंटसाठीच्या डॅशबोर्ड समर्थनामध्ये `Dashboard → Endpoints` वर एका क्लिकने वापरता येणारा **Cloudflare Quick Tunnel** समाविष्ट आहे. प्रथमच सक्षम केल्यावर, गरज असेल तेव्हाच `cloudflared` डाउनलोड केले जाते, तुमच्या सध्याच्या `/v1` एंडपॉइंटसाठी तात्पुरता टनेल सुरू केला जातो आणि व्युत्पन्न केलेला `https://*.trycloudflare.com/v1` URL तुमच्या नेहमीच्या सार्वजनिक URL च्या थेट खाली दाखवला जातो.

सक्रिय टनेलची स्थिती न बदलता एंडपॉइंट टनेल पॅनेल्स (Cloudflare, Tailscale, ngrok) `Settings → Appearance` मधून दाखवता किंवा लपवता येतात.

### टनेलविषयी नोंदी

- Quick Tunnel URL तात्पुरते असतात आणि प्रत्येक रीस्टार्टनंतर बदलतात.
- OmniRoute किंवा कंटेनर रीस्टार्ट झाल्यानंतर Quick Tunnels आपोआप पुनर्स्थापित होत नाहीत. गरज असेल तेव्हा डॅशबोर्डमधून ते पुन्हा सक्षम करा.
- व्यवस्थापित इन्स्टॉल सध्या `x64` / `arm64` वरील Linux, macOS आणि Windows ला समर्थन देते.
- मर्यादित कंटेनर वातावरणात आवाज करणारे QUIC UDP बफर इशारे टाळण्यासाठी व्यवस्थापित Quick Tunnels डीफॉल्टनुसार HTTP/2 ट्रान्सपोर्ट वापरतात. वेगळा ट्रान्सपोर्ट हवा असल्यास `CLOUDFLARED_PROTOCOL=quic` किंवा `auto` सेट करा.
- Docker इमेजेसमध्ये सिस्टीम CA रूट्स समाविष्ट असतात आणि त्या व्यवस्थापित `cloudflared` कडे पाठवल्या जातात, ज्यामुळे कंटेनरमध्ये टनेल बूटस्ट्रॅप होताना TLS विश्वासासंबंधी अपयश टळते.
- OmniRoute ने डाउनलोड करण्याऐवजी आधीपासून अस्तित्वात असलेली बायनरी वापरावी असे वाटत असल्यास `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` सेट करा.

## प्रतिमा टॅग

| प्रतिमा                       | टॅग करा   | आकार           | वर्णन                                             |
| ---------------------------- | -------- | -------------- | ------------------------------------------------ |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB संकुचित | सर्वोच्च** प्रकाशित** स्थिर SemVer (git `main` नाही) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB संकुचित | GitOps साठी टॅगचा हा वर्ग पिन करा                  |

समान प्रति-आर्किटेक्चर डायजेस्टसह समान प्रतिमा तीन रिपॉझिटरीजमध्ये प्रकाशित केल्या जातात: `cheaperinference/omniroute` (Docker हब, स्वस्त अनुमान संस्था, 3.8.53 पासून), `ghcr.io/cheaper-inference/omniroute` आणि लीगेसी `diegosouzapw/omniroute`, जे त्याचा पुल इतिहास ठेवते आणि तरीही प्रत्येक प्रकाशन प्राप्त करते. विद्यमान `diegosouzapw/omniroute` उपयोजने अद्ययावत होत राहतात; प्रतिमेचे नाव बदलणे ऐच्छिक आहे. खालील `:next` / `:next-web` प्री-रिलीझ चॅनेल केवळ `diegosouzapw/omniroute` आणि GHCR वर प्रकाशित केले आहे.

मल्टी-प्लॅटफॉर्म मॅनिफेस्ट: `linux/amd64` + `linux/arm64` नेटिव्ह (Apple Silicon, AWS Graviton, Raspberry Pi). Docker जुळणारे आर्किटेक्चर आपोआप निवडते; जर तुम्हाला ARM होस्ट्सवर AMD64 इम्युलेशन सक्तीची गरज असेल तर `--platform linux/amd64` पास करा.

<a id="release-channels"></a>

### चॅनेल रिलीज करा

OmniRoute स्थिर प्रकाशन, सक्रिय प्रकाशन-शाखा चाचणी आणि विकास बिल्डसाठी स्वतंत्र Docker चॅनेल प्रकाशित करते.

| चॅनेल                             | स्त्रोत                           | परिवर्तनशीलता              | शिफारस केलेला वापर                                                                                                    |
| ------------------------------- | ------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned प्रकाशन         | अपरिवर्तनीय                | उत्पादन उपयोजन जे अचूक रिलीझ पिन करतात                                                                                 |
| `:latest` / `:latest-web`       | सर्वोच्च** प्रकाशित** स्थिर SemVer  | बदलण्यायोग्य स्थिर पॉइंटर     | स्थिर प्रकाशनांचे अनुसरण करते** नंतर** SemVer पब्लिश जॉब — करते** नाही** `main` किंवा अप्रकाशित `release/v*` कमिटचा मागोवा घ्या |
| `:next` / `:next-web`           | वर्तमान डीफॉल्ट `release/v*` शाखा | परिवर्तनीय प्री-रिलीझ पॉइंटर | चाचणी निराकरणे जे सक्रिय प्रकाशन शाखेत उतरले आहेत परंतु अद्याप स्थिर प्रकाशनात नाहीत                                            |
| `:main` / `:main-web`           | `main` शाखा                     | परिवर्तनीय विकास निर्देशक    | केवळ विकास आणि एकत्रीकरण चाचणी                                                                                        |

#### वेब-सत्र प्रदाता: `-web` प्रतिमा

वरील प्रत्येक चॅनेल `-web` टॅग (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`) म्हणून दुप्पट होते , `runner-web` स्टेज — समान प्रतिमा अधिक Playwright आणि क्रोमियम ब्राउझरमधून तयार केले जाते. साधा प्रतिमा जहाजे** शिवाय** क्रोमियम; `gemini-web`, `claude-web` आणि `claude-turnstile` त्याची गरज आहे.

अपयश पुढे ढकलले आहे, स्टार्टअप-वेळ नाही: ते प्रदाते त्यांचे मॉडेल सूचीबद्ध करतात आणि डॅशबोर्डमध्ये कनेक्ट केलेले दर्शवतात आणि फक्त पहिली विनंती अयशस्वी होते

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

तुम्ही ते प्रदाते वापरत असल्यास, तुम्ही आधीपासून — वर असलेल्या चॅनेलचा `-web` टॅग खेचून घ्या, बाकी काहीही बदलत नाही. npm/CLI इंस्टॉलवर ( Docker प्रतिमा नाही), समतुल्य गहाळ तुकडा ब्राउझर बायनरी आहे: होस्टवर `npx playwright install chromium` चालवा.

#### प्री-रिलीझ चॅनेल वापरणे

सध्याच्या डीफॉल्ट `release/v*` शाखेच्या प्रत्येक पुशवर `next` चॅनेल पुनर्निर्मित केले जाते आणि AMD64 आणि ARM64 दोन्हीसाठी प्रकाशित केले जाते. जुन्या देखभाल शाखा ते अधिलिखित करू शकत नाहीत. पुढील स्थिर टॅग कापण्यापूर्वी सक्रिय प्रकाशन शाखेत विलीन झालेल्या निराकरणासाठी चॅनेल एक ओढण्यायोग्य प्रतिमा प्रदान करते.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Docker कम्पोजसाठी, निवडलेल्या प्रोफाइलद्वारे वापरलेला इमेज टॅग ओव्हरराइड करा, नंतर सेवा खेचून पुन्हा तयार करा:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### सुरक्षितता आणि रोलबॅक

`next` एक फ्लोटिंग प्री-रिलीझ चॅनेल आहे. ते सक्रिय प्रकाशन शाखेत कोणत्याही पुशवर बदलू शकते आणि आहे** उत्पादन वापरासाठी समर्थित नाही** . विशिष्ट बिल्डचे मूल्यांकन करताना इमेज डायजेस्ट पिन करा:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

चाचणी करण्यापूर्वी, OmniRoute डेटा व्हॉल्यूम किंवा बाइंड-माउंट डेटा निर्देशिकाचा बॅकअप घ्या. रोल बॅक करण्यासाठी, पूर्वी वापरलेली स्थिर आवृत्ती पुनर्संचयित करा किंवा डायजेस्ट करा आणि कंटेनर पुन्हा तयार करा:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

प्रकाशन-शाखा बिल्ड कधीही `latest` हलवू शकत नाही; केवळ एक पात्र स्थिर सिमेंटिक आवृत्ती स्थिर पॉइंटरला प्रोत्साहन देऊ शकते. `next` प्रतिमा रिलीझ प्रतिमा तपासणी आणि CRITICAL-असुरक्षा गेट अवरोधित करते.

**`latest` ही गिटसाठी चलन हमी नाही.** `main` वर किंवा सक्रिय `release/v*` शाखेवर विलीन केलेले निराकरण आहेत** नाही** `:latest` मध्ये एक स्थिर SemVer प्रतिमा प्रकाशित होईपर्यंत आणि प्रकाशन कार्य `:latest` (त्या SemVer प्रमाणेच डायजेस्ट) ला प्रोत्साहन देते. GitHub आधीच फिक्स दाखवत असताना `latest` गोठलेला दिसत असल्यास, रिलीझ शाखेची चाचणी घेण्यासाठी `:next` खेचा किंवा SemVer टॅगची प्रतीक्षा करा.

| तुम्हाला पाहिजे                                            | वापरा                          |
| ------------------------------------------------------- | ------------------------------ |
| GitOps / उत्पादन जे वाहून जाऊ नये                           | पिन `:X.Y.Z` (किंवा इमेज डायजेस्ट) |
| प्रकाशित स्टेबलचे अनुसरण करा आणि प्रत्येक रिलीझवर पुन्हा तयार करा | `:latest`                      |
| चाचणी अप्रकाशित `release/v*` कमिट                        | `:next` (उत्पादन नाही)          |
| चाचणी `main`                                            | `:main` (उत्पादन नाही)          |

## Docker मधील डॅशबोर्ड अद्यतने

प्रकाशित इमेजचा कंटेनर स्वतःला बदलू शकत नाही. OmniRoute ला तो कंटेनरमध्ये चालत असल्याचे आढळल्यास (`.git` checkout नाही आणि npm install नाही), मुख्य डॅशबोर्डवरील अद्यतन बॅनर npm/git सूचनांऐवजी होस्टवर चालवायची कमांड कॉपी बटणासह दाखवतो:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

सेवेचे नाव `AUTO_UPDATE_SERVICE` मधून येते (डीफॉल्ट `omniroute`, म्हणजे `docker-compose.selfhost.yml` मधील सेवा). `pull` फक्त बदलणारा टॅग (`latest`, `next`) पुढे नेतो; निश्चित केलेला `:X.Y.Z` टॅग असल्यास, आधी टॅग संपादित करा.

### होस्ट ट्रिगर फाइलसह एका क्लिकमध्ये अद्यतने

`/var/run/docker.sock` माउंट न करता **आता अद्यतनित करा** कार्यरत ठेवण्यासाठी (ते कंटेनरला होस्टवर root प्रवेश देते — वरील `cli` प्रोफाइलची चेतावणी पहा), OmniRoute सेवेवर `DOCKER_UPDATE_TRIGGER_FILE` सेट करा आणि होस्टवर वॉचर चालवा:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

पथ `DATA_DIR` च्या आत असणे आवश्यक आहे (सापेक्ष मूल्ये त्याच्या संदर्भात सोडवली जातात); इतर कोणताही पथ नाकारला जातो. त्यानंतर **आता अद्यतनित करा** त्या फाइलमध्ये `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` लिहिते, `202` प्रतिसाद देते आणि नवीन आवृत्ती कार्यरत होऊन पृष्ठ रीलोड होईपर्यंत डॅशबोर्ड `/api/system/version` चे पोलिंग करतो. या मोडमध्ये OmniRoute कधीही shell किंवा Docker कमांड चालवत नाही. प्रत्येक अद्यतन क्रियेप्रमाणे, विनंती केवळ loopback/LAN क्लायंटकडूनच स्वीकारली जाते.

bind-mounted डेटा निर्देशिकेमुळे होस्टला निरीक्षण करण्यासाठी स्थिर पथ मिळतो. नमुना `systemd` युनिट्स (`/srv/omniroute` ऐवजी तुमची compose फाइल आणि `data/` असलेली निर्देशिका वापरा):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=OmniRoute डॅशबोर्ड अद्यतन विनंत्यांवर लक्ष ठेवा

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=OmniRoute कंटेनर पुल करून पुन्हा तयार करा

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

अयशस्वी रनची पुनरावृत्ती होऊ नये म्हणून सेवा पुल करण्यापूर्वी विनंती काढून टाकते. `DOCKER_UPDATE_TRIGGER_FILE` नसल्यास डॅशबोर्ड मॅन्युअल कमांड प्रवाह कायम ठेवतो.

## उपलब्धता: डीफॉल्ट SQLite एकल-प्रतिकृती आहे

स्टॉक Docker / Kubernetes OmniRoute आहे** एक नोड प्रक्रिया + एक SQLite लेखक** . उच्च उपलब्धता आहे** समर्थित नाही** त्या टोपोलॉजी वर.

| बंधन                                           | परिणाम                                                                                                                                                                                                                                                               |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| एकच लेखक                                       | करा** नाही** एकाच SQLite फाइलवर अनेक प्रतिकृती चालवा. ते DB भ्रष्ट करते.                                                                                                                                                                                                    |
| पुन्हा तयार करा / पुन्हा सुरू करा / HEALTHCHECK किल | **पूर्ण आउटेज** इन-फ्लाइट SSE, डॅशबोर्ड सत्रे आणि इन-मेमरी स्थिती. प्रत्येक कनेक्ट केलेला क्लायंट ड्रॉप होतो. रिक्त-अंतिमबिंदू विंडो दरम्यान नवीन विनंत्या रिव्हर्स-प्रॉक्सी मिळवतात**`502 Bad Gateway: Unknown error`** , OmniRoute नाही JSON — क्लायंट हे प्रदाता अपयश (#11015) पासून वेगळे करू शकत नाहीत. |
| `/healthz` प्रमाणेच इव्हेंट लूप                     | व्यस्त कॅटलॉग किंवा कॉम्प्रेशन टिक प्रोबला विलंब करू शकते; एक लहान कालबाह्य नंतर रीस्टार्ट होते** फक्त** प्रतिकृती                                                                                                                                                                      |

**प्रोब मॅट्रिक्स** ( [कुबर्नेट्स प्रोब शिफारशी](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) देखील पहा):

| तपास       | लक्ष्य                                                      | वापरू नका                                 |
| ---------- | --------------------------------------------------------- | ---------------------------------------- |
| जिवंतपणा    | TCP वर `PORT` (डिफॉल्ट `20128`), किंवा सॉफ्ट HTTP `/healthz` | `/api/monitoring/health`                 |
| तत्परता     | HTTP `GET /healthz`                                       | टाइट टाइमआउट जे इव्हेंट-लूप व्यस्तांना मृत मानतात |
| खोल / मानव | `/api/monitoring/health`                                  | स्वयंचलित कुबेलेट जिवंतपणा                     |

**अपग्रेड:** प्रत्येक सत्र कमी होण्याची अपेक्षा करा. शक्य असल्यास ग्राहकांना काढून टाका; डीफॉल्ट SQLite वर रोलिंग अपडेट नाही. कंपोझ `restart: unless-stopped` plus Docker `HEALTHCHECK` देखील फक्त प्रक्रिया बदलेल जेव्हा कंटेनर अस्वास्थ्यकर — समान स्फोट त्रिज्या असेल.

तयार मॅनिफेस्ट आणि हेल्म चार्ट `deploy/kubernetes/` आणि `deploy/helm/omniroute/` — मध्ये राहतात [, Kubernetes उपयोजन मार्गदर्शक](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) पहा.

कुबर्नेट्स स्निपेट साठी a** एकल प्रतिकृती** (पुन्हा तयार करणे आवश्यक आहे; एका SQLite फाइलवर `replicas` वाढवू नका):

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

`preStop` स्लीप क्यूबला SIGTERM च्या आधी सर्व्हिस एंडपॉइंट्स टाकू देते** नवीन** वाहतूक थांबते मृत्यू प्रक्रियेला मारणे. इन-फ्लाइट `/v1/responses` SSE हेवीवेट प्रवेश लीज (#11015) द्वारे `SHUTDOWN_TIMEOUT_MS` (डिफॉल्ट 30s) पर्यंत काढून टाकले जाते. नवीन विनंत्या ज्या अद्याप प्रक्रियेपर्यंत पोहोचतात त्यांना `503` + `Retry-After: 5` मिळते. रिक्रिएट एम्प्टी-एंडपॉईंट गॅप रिप्लेसमेंट रेडी होईपर्यंत हार्ड आउटेज — राहते जे SQLite टोपोलॉजी आहे, प्रोब चुकीचे कॉन्फिगरेशन नाही.

बाह्य Postgres / बहु-लेखक HA आहे** नाही** एक दस्तऐवजीकरण स्टॉक मार्ग. तुम्हाला HA आवश्यकता असल्यास, एकच प्रतिकृती ठेवा किंवा प्रकल्पाने चाचणी केलेली आणि स्वतंत्रपणे दस्तऐवजीकरण केलेली टोपोलॉजी चालवा. Postgres/MySQL कार्य [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) मध्ये राहतात. ते जहाजे पर्यंत, गुणाकार करण्यासाठी एकमेव समर्थित मार्ग** मोठे** `/v1/responses` क्षमता N स्वतंत्र प्रक्रिया आहे (पुढील विभाग), एका खंडावर `replicas > 1` नाही.

## स्केल-आउट: एन स्वतंत्र प्रक्रिया

### Codex टोकन रोटेशन मालकी

एका Codex खात्याच्या प्रती स्वतंत्रपणे त्याचे एकल-वापर रिफ्रेश टोकन वापरू नयेत. केवळ सिंक्रोनाइझ केलेल्या क्रेडेंशियल्सचा वापर करणाऱ्या उदाहरणांवर, `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (उर्फ `cx`) सेट करा. एकल रोटेशन मालकावर ते सेट न करता सोडा. प्रत्येक प्रक्रियेला अजूनही स्वतःचे `DATA_DIR` आवश्यक आहे; हा पर्याय SQLite शेअर करत नाही किंवा टोकन सिंक्रोनाइझेशन किंवा वितरित लॉक पुरवत नाही.

जेव्हा रीफ्रेश आवश्यक असेल तेव्हा निष्क्रिय उदाहरण कनेक्शन पुन्हा वाचते आणि फक्त भिन्न, कालबाह्य प्रवेश टोकन स्वीकारते. अन्यथा कनेक्शन कालबाह्य किंवा निष्क्रिय न करता किंवा रिफ्रेश-ब्रेकर अयशस्वी झाल्याशिवाय रिफ्रेश अक्षम केले जाते. वास्तविक अपस्ट्रीम ऑथेंटिकेशन अयशस्वी अजूनही सामान्य अपयश लेखांकन, घातांकीय कूलडाउन आणि सामान्य क्लायंट त्रुटी वापरतात; खाते निष्क्रिय करणे कायम आहे. प्रवेश टोकन कालबाह्य होण्यापूर्वी मालकाचे फिरवलेले टोकन सिंक्रोनाइझ करा (डीफॉल्ट प्रोएक्टिव्ह रिफ्रेश लीड पाच मिनिटे आहे), किंवा Codex प्रमाणीकरण फाइल पुन्हा आयात करा. निष्क्रिय आयात टोकन एंडपॉईंटवर प्रमाणित न करता पुरवठा केलेले टोकन संग्रहित करतात. मॅन्युअल dashboard/API रिफ्रेश `409 refresh_disabled` परत करते; नवीन OAuth लॉगिन अपरिवर्तित आहेत. [पर्यावरण संदर्भ](../reference/ENVIRONMENT.md#passive-codex-token-refresh) पहा.

एक नोड प्रक्रिया आहे** एक V8 ढीग** . दोन ओव्हरलॅपिंग ~ 3 MiB / ~ 750k-टोकन कोडिंग-एजंट `POST /v1/responses` (RTK + Caveman) ~ 12 Gi (`FATAL ERROR: Reached heap limit`) वर त्या ढिगाचा निरस्त करतात आणि 16 Gi cgroup OOM करू शकतात. [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) पहा. ते मोजमाप अ** मेमरी-बजेट** चेतावणी, दोन समवर्ती लांब `/v1/responses` चे उत्पादन हार्ड-मॅक्स नाही. हेवीवेट चॅट ॲडमिशन स्वयं-व्युत्पन्न इंजेस्ट बाइट बजेट (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) द्वारे केले जाते जे त्याच V8/cgroup कमाल मर्यादा — वरून वरच्या दिशेने ओव्हरराइड करते (किंवा लेगसी `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` विनंती-गणना कॅप सेट करणे) आधीच आकाराच्या प्रक्रियेवर गर्भपात पुन्हा सुरू करते. स्मॉल चॅट्स, `/healthz`, `/v1/models` आणि MCP आहेत** नाही** त्या टोपीमध्ये.

### एक-प्रक्रिया: दोनपेक्षा जास्त लांब `/v1/responses`

ए** निरोगी** प्रक्रिया ( `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO` खाली ढीग, डीफॉल्ट `0.75`)** मे** जेव्हा प्रक्रिया-व्यापी इनफ्लाइट-बाइट बजेट (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) मध्ये अजूनही जागा असते तेव्हा दोन समवर्ती लांब `POST /v1/responses` चालवा. `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (डिफॉल्ट 256 KiB) वर किंवा त्यावरील संस्था स्ट्रक्चर-हेवी विनंत्यांप्रमाणेच हेवीवेट लीज घेतात आणि समान [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` एस्केप (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`) वापरतात. दहापट समवर्ती लांब SSE क्लायंट (ऑपरेटरला अनेकदा 40-50 आवश्यक असतात) a** मेमरी-बजेट** प्रश्न — आकार ढीग + primary/headroom स्लॉट + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — कठोर "कमाल 2" उत्पादन मर्यादा नाही. दबाव असलेला ढीग अजूनही पुन्हा प्रयत्न करण्यायोग्य `503` सह शेड करतो त्यामुळे #7849 परत येत नाही.

ला** ढीग गुणाकार करा** (स्वतंत्र V8 जुन्या-जागा)** आज** :

| करा                                                                                                         | करू नका                                        |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| धावा** एन containers/pods** , प्रत्येक त्याच्यासह** स्वतःचे** `DATA_DIR` / खंड                                      | एका SQLite फाइलवर `replicas > 1` सेट करा       |
| ढीग / इनफ्लाइट-बाइट बजेटमधून हेवी इन-फ्लाइट + हेल्दी-हेडरूम; 1–2 हे पुराणमतवादी #7849 डीफॉल्ट आहे, हार्ड उत्पादन कमाल नाही | एक प्रक्रिया 8 × RAM आणि एक अमर्याद गणना कॅप द्या  |
| पर्यायी: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL`** सामायिक कोटा काउंटर**                         | Redis सामायिक SQLite — प्रमाणे वागवा ते नाही     |
| प्रत्येक घटनामध्ये डुप्लिकेट प्रदाता गुपिते (किंवा विभाजित डॅशबोर्ड स्वीकारा)                                              | संपूर्ण घटनांमध्ये एक डॅशबोर्ड / एक कॉल-लॉग अपेक्षित आहे |
| कोणत्याही लोड बॅलन्सरसह समोर; API की किंवा सत्राद्वारे चिकटविणे पुरेसे आहे                                              | विक्रेता-विशिष्ट आकार-जागरूक मिडलवेअर आवश्यक आहे     |

सेशन-टू-अकाउंट ॲफिनिटी Redis द्वारे देखील शेअर केली जाऊ शकते : प्रत्येक प्रक्रियेवर समान `REDIS_KEY_PREFIX` आणि सकारात्मक `sessionAffinityTtlMs` सेटिंगसह `OMNIROUTE_SESSION_AFFINITY_STORE=redis` आणि `REDIS_URL` सेट करा. पिन प्रत्येक प्रक्रियेच्या पात्र स्थानिक कनेक्शनसाठी हॅश केलेल्या वापर-खाते ओळखींचे निराकरण करतात, म्हणून जुळणारे ओळख मेटाडेटा असलेल्या OAuth खात्यांमध्ये जुळणारे कनेक्शन IDs असणे आवश्यक नाही. पिन रिझोल्यूशन आणि संरक्षित निष्कासन मध्ये परस्परविरोधी स्थानिक IDs वर ज्ञात खाते ओळखींना प्राधान्य दिले जाते; ओळख नसलेल्या नोंदी (किंवा ओळख नसताना बेदखल कॉल करणारे) वारसा ID गार्ड राखून ठेवतात. स्थिर वापर ओळख नसलेल्या खात्यांना अजूनही जुळणारे IDs आवश्यक आहे. Redis त्रुटी किंवा 100 ms पेक्षा जास्त कॉल स्थानिक SQLite वर परत येतात. प्रत्येक Redis ॲफिनिटी स्टोअर थकबाकी असलेल्या ऑपरेशन्स 8 वाजता कॅप करतो, Redis पूर्ण भरल्यावर लगेचच बायपास करतो आणि कॉलरच्या अंतिम मुदतीवर नव्हे तर अंतर्निहित काम पूर्ण झाल्यावरच स्लॉट सोडतो. Redis आउटेज दरम्यान कोणतेही सामायिक सत्य नाही: प्रत्येक घटना त्याच्या स्वतःच्या स्थानिक आत्मीयतेवर परत येते, प्रत्येक उदाहरणात सत्रे पुन्हा पिन होऊ शकतात आणि उदाहरणे वेगळे होऊ शकतात. चिकटपणा Redis द्वारे पुन्हा एकत्रित होतो जेव्हा तो पुनर्प्राप्त होतो. कालबाह्यता प्रतीक्षा करते, पाठवलेले EVAL नाही, जे फॉलबॅक नंतर येऊ शकते. राउटिंग राइट्स राउटिंग निर्णयाद्वारे निरीक्षण केलेल्या अचूक मूल्याची तुलना करतात, नवीन उत्परिवर्तन-वेळ वाचत नाहीत; निरीक्षण केलेले चुकणे किंवा SQLite फॉलबॅक निरीक्षणाची तुलना अनुपस्थित Redis की म्हणून केली जाते. अप्रचलित पिन एका CAS मध्ये बदलल्या जातात, त्यामुळे लेट कमांड नवीन, भिन्न पिन बदलू किंवा हटवू शकत नाही. Redis वाचन अणुरीत्या मूल्य आणि उर्वरित सर्व्हर TTL परत करते; सकारात्मक PTTL (किंवा कालबाह्यता नाही) जिवंतपणा निर्धारित करते, लेखकाचा JSON टाइमस्टॅम्प किंवा वाचकाचे घड्याळ नाही. स्थानिक स्नॅपशॉट नकाशा जे स्थानिक अंतिम मुदतीपर्यंत TTL शिल्लक आहे; विद्यमान JSON की वाचनीय राहतात आणि त्यांचे कच्चे बाइट्स CAS साठी राखून ठेवले जातात. Redis हे उत्तर देत असताना सत्याचा एकमेव स्त्रोत आहे. पुष्टी केलेले शेअर केलेले अप्सर्ट, टच आणि डिलीट स्थानिक एंट्री काढून टाकतात, ती कधीही स्थापित किंवा रीफ्रेश करू नका. Redis मार्गावरील SQLite मध्ये Redis त्रुटी, कालबाह्यता किंवा प्रवेश संपृक्तता, पूर्वीप्रमाणेच TTL-बाउंडेड या उदाहरणाचे स्वतःचे फॉलबॅक निर्णय आहेत. नंतरच्या आउटेजवर गहाळ झालेल्या लोकल पिनसाठी एक नवीन पिक (एक प्रॉम्प्ट-कॅशे मिस) खर्च येतो, चुकीचे किंवा निष्कासित खाते नाही. नाकारलेले अप्सर्ट सामायिक विजेते आणि त्याचे उर्वरित TTL आण्विकरित्या परत करतात: सामान्य निवड मॅप केलेल्या स्थानिक अंतिम मुदतीची पुनर्तपासणी करते आणि स्थिर-लाइव्ह पात्र विजेत्याचा वापर करते, वापरास स्पर्श करते आणि दुसऱ्या सामायिक लेखनाशिवाय त्या खात्यासाठी लॉगिंग करते. ते अनुपलब्ध असल्यास, निवड स्थानिक उमेदवार ठेवते, शेअर केलेला पिन अपरिवर्तित ठेवते आणि एक डीबग संदेश उत्सर्जित करते. नाकारलेले CAS SQLite लिहित नाही; Redis त्रुटी, कालबाह्यता किंवा प्रवेश संपृक्तता त्याऐवजी विद्यमान स्थानिक ऑपरेशन लागू करतात. पाठवलेल्या उत्परिवर्तनाचे उत्तर कालबाह्य झाल्यानंतर (स्वीकारलेले, नाकारलेले किंवा त्रुटी) आल्यास, सिंक्रोनस अचूक अनुक्रमित-मूल्य तुलना-आणि-हटवणे केवळ बाइट-समान टाइमआउट फॉलबॅक पंक्ती काढून टाकते. ती तुलना आणि हटवणे यात काही वाट नाही; नवीन आउटेज लेखन जतन केले आहे. संरक्षित निष्कासन अयशस्वी खात्याचा स्वतःचा स्थानिक पिन Redis डाउन करून देखील काढून टाकते आणि सामायिक निष्कासन पुष्टी केल्यानंतर ते पुन्हा साफ करते. पूर्वीची शेअर केलेली प्रलंबित प्रत्युत्तरे बेदखल केलेली स्थानिक पिन पुनर्संचयित करू शकत नाहीत कारण सामायिक यश कधीही SQLite लिहित नाहीत. नंतरचे आउटेज फॉलबॅक खाते पुन्हा चालू करू शकते; नंतर स्वीकारलेले सामायिक लेखन फक्त Redis मध्ये अस्तित्वात आहे. Redis misses स्थानिक फॉलबॅक राज्याचा सल्ला घेऊ नका. ड्रायव्हर बंद असताना, नव्याने निवडलेल्या पिन लेगेसी फोर-फील्ड SQLite JSON आकार राखून ठेवतात; फक्त Redis राउटिंग हॅश केलेले खाते ओळख जोडते. प्रीफेच केलेले पिन त्यांच्या एक्सपायरी सीमेवर पुन्हा तपासले जातात. Redis नॉन-लीज सिलेक्शन स्टोअर पुन्हा वाचते, परंतु सिंक्रोनस लीज प्लॅनिंग अद्याप प्रीफेच आणि प्लॅनिंग (एक स्वीकारलेली सर्वोत्तम-प्रयत्न विंडो) दरम्यान बाहेर काढलेला पिन वापरू शकते. लीज कमिट टिकाऊ दाव्यानंतर खाती बदलू शकत नाही: नाकारलेल्या अप्सर्टवर ते दावा केलेल्या उमेदवाराला फक्त त्या विनंतीसाठी ठेवते आणि सामायिक विजेत्याला अस्पर्श ठेवते, त्यामुळे सर्व उदाहरणे त्या मार्गावर करारबद्ध असतात. उर्वरित सारणी अजूनही लागू आहे: हे कॉम्बो सत्र चिकटपणा, मूळ Codex टर्न पिन, खाते सेमाफोर्स, लॉकआउट्स, खर्च मर्यादा, कॉन्फिगरेशन किंवा कॉल लॉग शेअर करत नाही.

हार्डवेअर: प्रति-इंस्टन्स समवर्ती लाँग `/v1/responses` आहे** मेमरी-बजेट** प्रश्न (हेप + इनफ्लाइट-बाइट / #10110) `N` स्वतंत्र `DATA_DIR` s अजूनही गुणाकार ढीग: होस्ट RAM `N × cgroup` कव्हर केले पाहिजे, "N = 8 सह एक 16 Gi पॉड नाही." एका SQLite फाईलवर कधीही `replicas > 1` नका.

स्केच तयार करा (दोन ढीग, दोन खंड — `deploy.replicas: 2` नाही):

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

इन-प्रोसेस घनता ( HTTP पृथक्करणावरील कॉम्प्रेशन) [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) आहे. शेअर्ड ड्युरेबल स्टेटवरील एक लॉजिकल क्लस्टर [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) आहे.

## Gemini Docker मध्ये प्रादेशिक त्रुटी

Google AI स्टुडिओ / Gemini API FAILED_PRECONDITION आणि `User location is not supported for the API use.` सह HTTP 400 परत करू शकतो होस्टवरील यशस्वी विनंती कंटेनर समान आउटबाउंड मार्ग वापरत असल्याचे सिद्ध करत नाही. DNS ऑर्डरिंग, IPv4/IPv6 कनेक्टिव्हिटी, VPN राउटिंग आणि कॉन्फिगर केलेले प्रॉक्सी वेगळे असू शकतात. [Google चे समर्थित प्रदेश](https://ai.google.dev/gemini-api/docs/available-regions) तसेच वास्तविक कनेक्शन मार्ग तपासा; ही त्रुटी केवळ खराब API की ओळखत नाही.

### कनेक्शन-विशिष्ट प्रॉक्सीला प्राधान्य द्या

प्रभावित Gemini कनेक्शनसाठी OmniRoute चे [प्रति-कनेक्शन प्रॉक्सी कॉन्फिगरेशन](../ops/PROXY_GUIDE.md#4-level-proxy-system) वापरा, नंतर पुन्हा करा** चाचणी कनेक्शन** आणि त्याच मॉडेलसह एक लहान विनंती. हे त्या कनेक्शनसाठी राउटिंग बदल स्कोप्ड ठेवते. कंटेनरमधून प्रॉक्सी पोहोचण्यायोग्य असल्याचे सत्यापित करा आणि कनेक्शन खरोखरच ते निवडते. मार्ग बदलल्याने अपस्ट्रीम प्रादेशिक पात्रतेची हमी मिळत नाही.

### होस्ट आणि कंटेनर नेटवर्किंगची तुलना करा

प्रमाणीकृत परिणामांची तुलना करताना की, मॉडेल आणि विनंती समान ठेवा; क्रेडेंशियल्स, प्रॉक्सी पासवर्ड किंवा संपूर्ण अधिकृतता शीर्षलेख कधीही पेस्ट करू नका. प्रथम होस्टवर आणि कंटेनरच्या आत समान कमांड वापरून OS रिझॉल्व्हर कोणत्या कुटुंबांना ऑफर करतो ते पाहा:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

तुम्ही चालवत असलेल्या सेवेसह `omniroute` बदला (उदाहरणार्थ, `omniroute-web`). हे आदेश क्रेडेन्शियल्स किंवा IP पत्त्याशिवाय पत्ते कुटुंबांना मुद्रित करतात. परत आलेला `6` फक्त IPv6 DNS परिणाम दर्शवितो: असे होते** नाही** वापरण्यायोग्य IPv6 मार्ग किंवा API प्रवेश सिद्ध करा. जेथे `curl` स्थापित केले आहे, दोन्ही वातावरणात `curl -4 -I https://generativelanguage.googleapis.com` `curl -6 -I https://generativelanguage.googleapis.com` सह तुलना करा. HTTP प्रतिसाद त्या प्रोबसाठी कनेक्टिव्हिटी सिद्ध करतो, जरी ती अनधिकृत त्रुटी असली तरीही; केवळ प्रमाणीकृत मॉडेल विनंती Gemini पात्रतेची चाचणी घेते.

### होस्ट-स्तरीय पर्यायी: कार्यरत IPv6 आणि निराकरण धोरण

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) च्या रिपोर्टरने कंटेनर IPv6 सक्षम करून आणि glibc पत्ता निवड बदलून त्यांच्या वातावरणात प्रवेश पुनर्संचयित केला. हे पर्यावरण-विशिष्ट पर्याय म्हणून हाताळा. रिझॉल्व्हर प्राधान्ये समायोजित करण्यापूर्वी कार्यरत होस्ट IPv6, कंटेनर egress/routing आणि फायरवॉल नियमांची पुष्टी करा. खाजगी ULA पत्ता स्वतःच सार्वजनिक IPv6 कनेक्टिव्हिटी स्थापित करत नाही.

कंपोजच्या डीफॉल्ट नेटवर्कशी आधीच संलग्न असलेल्या सेवांसाठी, हा भाग त्या नेटवर्कवर IPv6 सक्षम करतो; तुमची उर्वरित सेवा, पोर्ट, व्हॉल्यूम आणि कॉन्फिगरेशन राखून ठेवा:

```yaml
networks:
  default:
    enable_ipv6: true
```

नामांकित नेटवर्कसाठी, सेवा प्रत्यक्षात सामील होणाऱ्या नेटवर्कवर सक्षम करा. Docker ULA सबनेट वाटप करू शकते; तुमच्या नेटवर्कला आवश्यक असेल तेव्हाच एक स्पष्ट, नॉन-ओव्हरलॅपिंग सबनेट निवडा. [Docker IPv6 नेटवर्किंग](https://docs.docker.com/engine/daemon/ipv6/) आणि [कंपोझ नेटवर्क पर्याय](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) पहा.

वर ए** glibc-आधारित प्रतिमा** , `/etc/gai.conf` पत्ता निवड बदलू शकते. वर्तमान रेपॉजिटरी डॉकरफाइल डेबियन वापरते; सानुकूल मसल-आधारित प्रतिमा ही यंत्रणा सामायिक करत नाहीत. नोंदवलेले समायोजन ULA लेबल `label fc00::/7 6` वरून `label fc00::/7 1` मध्ये बदलते. प्रतिमेच्या संपूर्ण धोरण सारणीपासून प्रारंभ करा आणि त्याच्या इतर नोंदी जतन करा: `label` किंवा `precedence` एंट्री जोडणे त्या डीफॉल्ट टेबलची जागा घेते, त्यामुळे केवळ बदललेली ओळ असलेली फाइल अपुरी आहे. [glibc कॉन्फिगरेशन संदर्भ](https://github.com/bminor/glibc/blob/master/posix/gai.conf) त्या शब्दार्थांचे दस्तऐवज करते. `/etc/gai.conf` वर पुनरावलोकन केलेली फाईल केवळ-वाचनीय बांधा-माउंट करा आणि ती लागू करण्यासाठी सेवा पुन्हा तयार करा.

हे साठी OS पत्ता निवड बदलते** त्या कंटेनरमधील सर्व आउटबाउंड रहदारी** . हे प्रत्येक ऍप्लिकेशनला IPv6 निवडण्याची सक्ती करत नाही : नोडचा DNS ऑर्डर आणि कनेक्शनची निवड देखील महत्त्वाची आहे. विशेषतः, `--dns-result-order=ipv4first` IPv4 प्राधान्य देते आणि IPv4-only अयशस्वी होण्यासाठी उपाय नाही. [नोड DNS ऑर्डरिंग](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder) पहा.

कोणत्याही होस्ट-स्तरीय बदलानंतर Gemini आणि तुमच्या इतर प्रदात्यांची पुन्हा चाचणी करा. रोल बॅक करण्यासाठी, सानुकूल `gai.conf` माउंट काढा, मागील नेटवर्क कॉन्फिगरेशन पुनर्संचयित करा आणि देखभाल विंडो दरम्यान प्रभावित service/network पुन्हा तयार करा. नेटवर्क पुन्हा तयार केल्याने त्यास जोडलेल्या इतर कंटेनरमध्ये व्यत्यय येऊ शकतो; पर्सिस्टंट डेटा व्हॉल्यूम हटवू नका.

## महत्त्वाच्या नोंदी

- **SQLite WAL मोड:** OmniRoute ला नवीनतम बदल `storage.sqlite` मध्ये चेकपॉइंट करता यावेत यासाठी `docker stop` पूर्ण होऊ द्यावे. समाविष्ट केलेल्या Compose फाइल्समध्ये आधीच 40s चा स्टॉप ग्रेस पीरियड सेट केलेला आहे. तुम्ही इमेज थेट चालवत असल्यास, `--stop-timeout 40` कायम ठेवा.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** नियमित/लेखनापूर्वीचे बॅकअप बाह्यरीत्या व्यवस्थापित केले जात असल्यास हे `true` वर सेट करा. विद्यमान डेटाबेसच्या माइग्रेशनसाठी तरीही स्वतंत्र टिकाऊ सुरक्षा स्नॅपशॉट आणि मोठ्या प्रमाणावरील माइग्रेशनसाठी संरक्षक उपाय आवश्यक आहेत.
- **डेटा सातत्य:** कंटेनर रीस्टार्टदरम्यान तुमचा डेटाबेस, की आणि कॉन्फिगरेशन टिकवून ठेवण्यासाठी नेहमी `/app/data` वर व्हॉल्यूम माउंट करा.
- **पोर्ट कॉन्फिगरेशन:** डीफॉल्ट `20128` पोर्ट बदलण्यासाठी `PORT` एन्व्हायर्नमेंट व्हेरिएबल ओव्हरराइड करा.

## हे देखील पहा

- [VM डिप्लॉयमेंट मार्गदर्शक](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare सेटअप
- [Fly.io डिप्लॉयमेंट मार्गदर्शक](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Fly.io वर डिप्लॉय करा
- [एन्व्हायर्नमेंट कॉन्फिगरेशन](../reference/ENVIRONMENT.md) — संपूर्ण `.env` संदर्भ
