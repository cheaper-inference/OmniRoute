# 🐳 Docker Guide — OmniRoute (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Docker کی تنصیب کا مکمل حوالہ۔ فوری آغاز کے لیے [README کا Docker سیکشن](../README.md#-docker) دیکھیں۔

## مندرجات کا جدول

- [فوری رن](#quick-run)
- [ماحولیات فائل کے ساتھ](#with-environment-file)
- [Docker کمپوز](#docker-compose)
- [دستیاب پروفائلز](#available-profiles)
- [کنٹینر سخت کرنا](#container-hardening)
- [جب OmniRoute Docker میں چلتا ہے تو میزبان CLI ٹولز کو ترتیب دینا](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis سائڈکار](#redis-sidecar)
- [Qdrant سائڈکار](#qdrant-sidecar)
- [پروڈکشن کمپوز](#production-compose)
- [ڈاکر فائل کے مراحل](#dockerfile-stages)
- [اہم ماحولیاتی متغیرات](#critical-environment-variables)
- [Docker کیڈی کے ساتھ کمپوز کریں (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare کوئیک ٹنل](#cloudflare-quick-tunnel)
- [تصویری ٹیگز](#image-tags)
- [Docker میں ڈیش بورڈ اپ ڈیٹس](#dashboard-updates-in-docker)
- [دستیابی: پہلے سے طے شدہ SQLite سنگل ریپلیکا ہے۔](#availability-default-sqlite-is-single-replica)
- [Gemini Docker کے اندر علاقائی غلطیاں](#gemini-regional-errors-inside-docker)
- [اہم نوٹس](#important-notes)

---

## فوری رن

> **ایک کمانڈ میں خود میزبان؟** [سیلف ہوسٹ گائیڈ](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` دیکھیں (شائع شدہ تصویر + Redis, loopback-only، پروفائل کا کوئی انتخاب نہیں)۔ نیچے دی گئی کوئیک رن ان صارفین کے لیے سنگل کنٹینر کا راستہ ہے جو پہلے ہی کہیں اور Redis چلا رہے ہیں۔

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## ماحولیات فائل کے ساتھ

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
# بنیادی پروفائل (کوئی CLI ٹولز نہیں)
docker compose --profile base up -d

# CLI پروفائل (Claude Code، Codex، OpenClaw پہلے سے شامل ہیں)
docker compose --profile cli up -d

# ہوسٹ پروفائل (بنیادی طور پر Linux کے لیے؛ ہوسٹ CLI بائنریز کو صرف پڑھنے کی اجازت کے ساتھ ماؤنٹ کرتا ہے)
docker compose --profile host up -d

# ویب پروفائل (ویب سیشن فراہم کنندگان کے لیے Chromium/Playwright)
docker compose --profile web up -d

# CLI + CLIProxyAPI سائڈکار یکجا کریں
docker compose --profile cli --profile cliproxyapi up -d
```

## دستیاب پروفائلز

OmniRoute تنصیب کی بنیادی اقسام کے لیے Compose پروفائلز فراہم کرتا ہے۔ اپنے ماحول سے مطابقت رکھنے والا پروفائل منتخب کریں۔

| پروفائل         | سروس             | کب استعمال کریں                                                                                                                                              | کمانڈ                                        |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `base` (ڈیفالٹ) | `omniroute-base` | ہیڈ لیس سرور / کم سے کم رن ٹائم، فراہم کنندہ کے کوئی CLIs شامل نہیں                                                                                          | `docker compose --profile base up -d`        |
| `cli`           | `omniroute-cli`  | ایجنٹ پر مبنی ورک فلو جو `omniroute providers/setup/doctor` اور شامل شدہ CLIs (Codex، Claude Code، Droid، OpenClaw) کو کال کرتے ہیں                          | `docker compose --profile cli up -d`         |
| `host`          | `omniroute-host` | ایسے Linux ہوسٹس جو `~/.local/bin`، `~/.codex`، `~/.claude` وغیرہ کو صرف پڑھنے کی اجازت کے ساتھ ماؤنٹ کر کے ہوسٹ CLIs تک `network_mode` جیسی رسائی چاہتے ہیں | `docker compose --profile host up -d`        |
| `cliproxyapi`   | `cliproxyapi`    | اپ اسٹریم CLI پراکسی کے لیے پورٹ `8317` پر [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) سائڈکار چلائیں                                        | `docker compose --profile cliproxyapi up -d` |
| `web`           | `omniroute-web`  | ایسے ویب سیشن فراہم کنندگان جنہیں براؤزر درکار ہے: `gemini-web`، `claude-web`، `claude-turnstile` (`runner-web` بناتا ہے، Chromium شامل ہے)                  | `docker compose --profile web up -d`         |

> متعدد پروفائلز یکجا کیے جا سکتے ہیں: `docker compose --profile cli --profile cliproxyapi up -d`۔

## کنٹینر سخت کرنا

`docker-compose.yml` میں `base`، `web`، `cli`، اور `host` ایپ سروسز `cap_drop: [ALL]` اور `no-new-privileges:true` سیکیورٹی آپشن استعمال کرتی ہیں۔ تصویر غیر روٹ صارف `node` کے طور پر چلتی ہے اور اونچی بندرگاہوں پر سنتی ہے، لہذا اسے Linux صلاحیتوں کی ضرورت نہیں ہے۔ حفاظتی آپشن عمل کو سیٹوئڈ بائنریز کے ذریعے مراعات حاصل کرنے سے روکتا ہے۔

صرف `cli` پروفائل خودکار اپڈیٹر کے لیے Docker ساکٹ کو ماؤنٹ کرتا ہے۔ [Escape hatch دیکھیں: حفاظتی مضمرات کے لیے کنٹینر کے اپنے CLIs ترتیب دیں](#escape-hatch-configure-the-containers-own-clis-use-sparingly) ۔

روٹ فائل سسٹم بطور ڈیفالٹ قابل تحریر رہتا ہے۔ `cli` پروفائل CLI کنفیگریشن اور کیشز کو کنٹینر کی ہوم ڈائرکٹری میں لکھتا ہے، `web` پروفائل Chromium سیشن اسٹیٹ کو اسٹور کرتا ہے، اور Next.js رن ٹائم `/app/data` سے باہر کیشز لکھ سکتا ہے۔

`base` پروفائل کے ساتھ صرف پڑھنے کے لیے روٹ فائل سسٹم کو آزمانے کے لیے، اسے `docker-compose.yml` کے آگے `docker-compose.override.yml` کے بطور محفوظ کریں۔ تحریر اوور رائڈ کو خود بخود پڑھتا ہے۔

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

موجودہ `/app/data` ماؤنٹ قابل تحریر رہتا ہے۔ پروڈکشن میں اس اوور رائڈ کو استعمال کرنے سے پہلے اپنے کام کے بوجھ کی جانچ کریں، کیونکہ اسے دوسرے راستوں پر لکھنے کی ضرورت پڑ سکتی ہے۔

## جب OmniRoute Docker میں چلتا ہے تو میزبان CLI ٹولز کو ترتیب دینا

`omniroute setup-codex`، `setup-claude`، `config set <tool>` اور ڈیش بورڈز** ترتیب کو محفوظ کریں۔** بٹن تمام فائلیں لکھیں جیسے `~/.codex/*.config.toml`۔ ان راستوں کا مطلب صرف مشین پر کچھ ہے جہاں CLI دراصل چلتا ہے۔ انہیں کنٹینر کے اندر چلائیں اور کنٹینر کے اپنے گھر میں لکھیں (`/home/node` — the image run `USER node`)، جہاں کوئی میزبان CLI اسے کبھی نہیں پڑھے گا اور جہاں کنٹینر کو دوبارہ بنانے کے وقت اسے ضائع کر دیا جائے گا۔

OmniRoute اس کا پتہ لگاتا ہے اور کسی کامیابی کی اطلاع دینے کے بجائے ہدایات کے ساتھ لکھنے سے انکار کرتا ہے جسے آپ استعمال نہیں کرسکتے ہیں: CLI `2` سے باہر نکلتا ہے، اور API `containerEphemeralTarget: true` کے ساتھ `422` جواب دیتا ہے۔

### تجویز کردہ: میزبان پر CLI، Docker میں OmniRoute چلائیں۔

کنٹینر API خدمت کرتا ہے؛ CLI آپ کے میزبان ٹولز کو ترتیب دیتا ہے۔

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

جب آپ کے لیپ ٹاپ — پر Codex، Claude Code، Cursor یا اس سے ملتی جلتی چلائی جائیں تو یہ صحیح انتخاب ہے جو کہ معمول کا سیٹ اپ ہے۔

### متبادل: ہوسٹ کنفیگریشن ڈائرز کو بائنڈ ماؤنٹ کریں (`host` پروفائل)

اگر آپ چاہتے ہیں کہ کنٹینر خود آپ کی میزبان کنفیگریشن لکھے، ڈائرکٹریز کو ماؤنٹ کریں اور `CLI_CONFIG_HOME` ماؤنٹ روٹ پر رکھیں۔ `host` پروفائل پہلے ہی یہ کرتا ہے:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

بائنڈ ماؤنٹ وہ ہے جو راستے کو قابل اعتماد بناتا ہے: OmniRoute `/proc/self/mountinfo` پڑھتا ہے اور ماؤنٹڈ پاتھز (اور ان ڈائرکٹریوں کو جن کے بچے ماؤنٹ ہوتے ہیں، جو بالکل اوپر `/host-home` شکل ہے) لکھنے کی اجازت دیتا ہے جبکہ پھر بھی ان ماؤنٹ شدہ راستوں سے انکار کرتا ہے۔

### فرار ہیچ: کنٹینر کا اپنا CLIs ترتیب دیں (تھوڑے سے استعمال کریں)

جب CLIs حقیقی طور پر کنٹینر ( `cli` پروفائل) کے اندر رہتا ہے، تو لکھنا جان بوجھ کر ہوتا ہے۔ `--allow-container-write` کسی بھی `setup-*` کمانڈ پر دیں، یا سرور کے لیے `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` سیٹ کریں۔ تحریر ایک انتباہ کے ساتھ آگے بڑھتی ہے کہ یہ کنٹینر میں زندہ نہیں رہے گا۔

> **سیکیورٹی وارننگ — `cli` پروفائل + `docker.sock` ماؤنٹ۔** `cli` پروفائل `/var/run/docker.sock` کو بائنڈ ماؤنٹ کرتا ہے تاکہ ان کنٹینر آٹو اپڈیٹر میزبان ڈیمون سے اسٹیک کو دوبارہ بنا سکتا ہے (اس ساکٹ کے لیے `src/lib/system/autoUpdate.ts` تحقیقات کرتا ہے اور Docker راستے کو چھوڑ دیتا ہے جب یہ غائب ہو)۔ وہ ساکٹ ہے۔** ایک میزبان جڑ اعتماد کی حد** : کوئی بھی چیز جو اس تک پہنچ سکتی ہے میزبان Docker ڈیمون کو روٹ — کے طور پر چلاتی ہے یہ میزبان پر موجود کسی بھی کنٹینر کو تخلیق، معائنہ، روک اور ہٹا سکتا ہے۔ مضمرات:
>
> 1. **نیٹ ورک پر `cli` پروفائل کی بندرگاہ کو کبھی بھی ظاہر نہ کریں۔** اسے `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — پر شائع کریں LAN کے قابل رسائی `cli` پروفائل کسی بھی ڈیش بورڈ سطح کے RCE کو مکمل میزبان سمجھوتہ میں بدل دیتا ہے۔ 2.** `cli` پروفائل میں کسی بھی اضافی میزبان ڈائریکٹری کو پابند نہ کریں۔** Docker ساکٹ کے علاوہ مزید کوئی بھی ماؤنٹ کنٹینر کو آپ کے فائل سسٹم اور ہوسٹ کنفیگریشن کو مکمل read/write دیتا ہے۔ اگر آپ کو کسی پروجیکٹ کو دیکھنے کے لیے کسی ٹول کی ضرورت ہو تو اسے مقامی طور پر CLI بائنری — کے ساتھ چلائیں اسے `cli` کنٹینر میں نہ لگائیں۔
>
> اگر آپ کو کنٹینر میں آٹو اپ ڈیٹ کی ضرورت نہیں ہے، تو `cli` پروفائل کو بند کر دیں (`COMPOSE_PROFILES=core,redis` یا چھوٹا)۔ دوسرے پروفائلز Docker ساکٹ کو نہیں لگاتے ہیں۔
>
> MITM کے ارد گرد متعلقہ خطرے کے ماڈل کے لیے `docs/security/MITM-TPROXY-DECRYPT.md` (git؛ `/docs` میں مرتب نہیں کیا گیا) اور `codex`/`claude-code`/`droid`/`openclaw` بائنری پرووینس چین کے لیے `docs/security/SUPPLY_CHAIN.md` دیکھیں۔

## Redis سائیڈکار

OmniRoute تقسیم شدہ ریٹ لمیٹر اور مشترکہ کیش کے لیے Redis پر انحصار کرتا ہے۔ `redis` سروس `docker-compose.yml` میں **ہمیشہ متعین ہوتی ہے** (اس پر کوئی پروفائل پابندی نہیں) اور کسی بھی دوسرے پروفائل کے ساتھ شروع ہو جاتی ہے۔

| تفصیل                   | قدر                                    |
| ----------------------- | -------------------------------------- |
| امیج                    | `redis:7-alpine`                       |
| کنٹینر کا نام           | `omniroute-redis`                      |
| اندرونی پورٹ            | `6379`                                 |
| ہوسٹ پورٹ (اوور رائیڈ)  | `REDIS_PORT` (ڈیفالٹ `6379`)           |
| ہوسٹ بائنڈ (اوور رائیڈ) | `REDIS_BIND_HOST` (ڈیفالٹ `127.0.0.1`) |
| والیوم                  | `omniroute-redis-data` → `/data`       |
| صحت کی جانچ             | `redis-cli ping` (10s وقفہ)            |

متعلقہ ماحولیاتی متغیرات:

- `REDIS_URL` — ایپ میں داخل کی جانے والی کنکشن اسٹرنگ (ڈیفالٹ `redis://redis:6379`)۔
- `REDIS_PORT` — Redis کنٹینر کے لیے ہوسٹ سائیڈ پورٹ میپنگ۔
- `REDIS_BIND_HOST` — وہ ہوسٹ انٹرفیس جس پر پورٹ شائع کیا جاتا ہے۔ ڈیفالٹ `127.0.0.1` ہے۔

> **ڈیفالٹ طور پر لوپ بیک کیوں:** سائیڈکار `requirepass` کے بغیر چلتا ہے، اور ایپ
> کنٹینرز کمپوز نیٹ ورک (`redis:6379`) کے ذریعے اس تک پہنچتے ہیں — شائع شدہ پورٹ
> صرف ہوسٹ سائیڈ ٹولنگ (`redis-cli`، مقامی `npm run dev`) کے لیے موجود ہے۔ اسے
> `0.0.0.0` پر شائع کرنے سے بغیر تصدیق والا Redis آپ کے LAN کے ہر ہوسٹ کے سامنے ظاہر ہو جائے گا۔ اگر آپ
> `REDIS_BIND_HOST=0.0.0.0` مقرر کریں، تو سروس کے `command:` میں `--requirepass` بھی شامل کریں۔

**Redis کو غیر فعال کرنے** کی سفارش نہیں کی جاتی (ریٹ لمیٹر اِن میموری فال بیک پر منتقل ہو کر محدود کارکردگی دکھائے گا)۔ اگر ایسا کرنا ضروری ہو، تو `docker-compose.yml` میں موجود `redis:` سروس بلاک کو ہٹا دیں/کمنٹ کر دیں یا اسے صفر تک اسکیل کر دیں:

```bash
docker compose up -d --scale redis=0
```

## Qdrant سائڈکار

`memory` پروفائل Qdrant اختیاری ویکٹر اسٹور کے طور پر چلاتا ہے۔ اسے کب استعمال کرنا ہے اس کے لیے [میموری سسٹم](../frameworks/MEMORY.md) دیکھیں۔

ایک نئی تنصیب کو کسی اضافی قدم کی ضرورت نہیں ہے: `docker compose --profile memory up -d` ایک خالی حجم بناتا ہے۔

### موجودہ Qdrant والیوم کو اپ گریڈ کرنا

Qdrant ایک نوڈ پر معمولی ورژن کو چھوڑنے کی حمایت نہیں کرتا ہے: ہر ایک آغاز پچھلے مائنر سے اسٹوریج کو منتقل کرتا ہے۔ موجودہ تصویر کو پرانے والیوم پر شروع کرنا `Failed to read segment state` کے ساتھ شروع ہونے پر رک سکتا ہے۔ نئی کمپوز فائل شروع کرنے سے پہلے ہر نابالغ کے تازہ ترین پیچ کے ذریعے `omniroute-qdrant-data` والیوم کو آگے بڑھائیں۔

1. سائڈ کار کو روکیں اور موجودہ ڈائرکٹری میں والیوم کی ایک کاپی محفوظ کریں:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. ہر ورژن کو ایک بار ترتیب سے شروع کریں۔ لوپ پہلے ورژن پر رک جاتا ہے جو شروع نہیں ہوتا یا تیار نہیں ہوتا:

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

3. سائڈ کار دوبارہ شروع کریں: `docker compose --profile memory up -d`۔

ان ورژنز کو چھوڑیں جن پر آپ کا والیوم پہلے ہی چل چکا ہے۔ OmniRoute v3.8.55 اور پہلے بھیجے گئے Qdrant v1.12.4، اور v3.8.56 بھیجے گئے v1.17.1؛ لوپ v1.17.1 سے شروع ہوتا ہے کیونکہ یہ v1.12.4 کے ذریعہ لکھی گئی اسٹوریج کو کھولتا ہے۔

اگر کوئی مرحلہ ناکام ہو جاتا ہے تو، دوبارہ کوشش کرنے سے پہلے `qdrant-upgrade` کنٹینر کو ہٹا دیں اور `qdrant-storage.tgz` والیوم میں بحال کریں۔ اس دوران OmniRoute کام کرتا رہتا ہے: جب Qdrant ناقابل رسائی ہو تو بازیافت دوبارہ مقامی اسٹور پر آتی ہے۔

## پروڈکشن کمپوز

dev کے ساتھ چلنے والے الگ تھلگ پروڈکشن اسنیپ شاٹ کے لیے، `docker-compose.prod.yml` استعمال کریں۔

| تفصیل                | قدر                                                                                |
| -------------------- | ---------------------------------------------------------------------------------- |
| فائل                 | `docker-compose.prod.yml`                                                          |
| ڈیفالٹ ڈیش بورڈ پورٹ | `PROD_DASHBOARD_PORT=20130` (اندرونی `${DASHBOARD_PORT:-20128}` پر نقشہ بنایا گیا) |
| ڈیفالٹ API پورٹ      | `PROD_API_PORT=20131`                                                              |
| تصویر                | `omniroute:prod` ( `runner-cli` ہدف سے بنایا گیا)                                  |
| Redis کنٹینر         | `omniroute-redis-prod` (`redis:8.8.6`, وقف شدہ `redis-prod-data` والیوم)           |
| ڈیٹا کا حجم          | `omniroute-prod-data` (نام دیا گیا، تعمیر نو میں برقرار)                           |
| ہیلتھ چیکس           | `node healthcheck.mjs` + `redis-cli ping`، `depends_on` کے ساتھ Redis صحت پر گیٹڈ  |

استعمال کرنے کا طریقہ:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

پروڈ اسٹیک ڈیو کمپوز (مختلف کنٹینر کے نام، پورٹس، اور جلدوں) کے متوازی طور پر چلتا ہے، لہذا آپ مقامی طور پر اعادہ کرتے رہ سکتے ہیں جب تک کہ پیداوار جاری رہتی ہے۔

## ڈاکر فائل کے مراحل

ذخیرہ ایک ملٹی اسٹیج ڈاکر فائل (`Dockerfile`) بھیجتا ہے۔ چار مراحل سامنے آئے ہیں۔ اپنے استعمال کے کیس کے لیے صحیح `target` انتخاب کریں۔

| اسٹیج         | بنیادی تصویر          | مقصد                                                                                                                                                                                                                                                                                                             |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | deps (`npm ci --legacy-peer-deps`) کو انسٹال کرتا ہے اور `npm run build` چلاتا ہے (Turbopack بذریعہ ڈیفالٹ — ذیل میں بلڈ ٹائم وسائل دیکھیں)                                                                                                                                                                      |
| `runner-base` | `node:26-trixie-slim` | Next.js اسٹینڈ آؤٹ پٹ کے ساتھ پروڈکشن رن ٹائم۔** کوئی فراہم کنندہ CLIs بنڈل نہیں ہے۔**                                                                                                                                                                                                                           |
| `runner-cli`  | `runner-base`         | `git`, `docker.io`, `docker-compose` اور عالمی CLIs شامل کرتا ہے : `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`** ایجنٹ ورک فلو کے لیے اسے چنیں۔**                                                                                                                                          |
| `runner-web`  | `runner-base`         | ویب سیشن فراہم کرنے والوں کے لیے Playwright + ایک Chromium براؤزر (`--with-deps`) شامل کرتا ہے: `gemini-web`, `claude-web`, `claude-turnstile`۔** جب آپ ان فراہم کنندگان کا استعمال کرتے ہیں تو اسے منتخب کریں۔** — سادہ تصویر درخواست کے وقت اس کے بغیر ناکام ہوجاتی ہے (ریلیز چینلز کے تحت `-web` نوٹ دیکھیں)۔ |

دستی طور پر ایک مخصوص ہدف بنائیں:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### سخت (DHI) قسم

`Dockerfile.hardened` صرف پراکسی تعیناتیوں کے لیے ایک آپٹ ان امیج ہے۔ یہ OmniRoute ایپلیکیشن کو `runner-base` امیج سے ڈائجسٹ پن کی گئی Docker Hardened Images (DHI) نوڈ رن ٹائم میں کاپی کرتا ہے اور UID/GID `1000:1000` کے طور پر چلتا ہے۔ ویرینٹ کا ابھی تک کوئی شائع شدہ ٹیگ نہیں ہے۔ `dhi.io` میں لاگ ان ہونے کے بعد اسے مقامی طور پر بنائیں۔

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

رن ٹائم جہاز بغیر کسی شیل، npm، libsecret، یا بنڈل فراہم کنندہ CLIs۔ وہ خصوصیات جو ان CLIs لانچ کرتی ہیں، npm کے ذریعے ایمبیڈڈ سروسز انسٹال کرتی ہیں، Linux کیچین کو libsecret کے ذریعے پڑھتی ہیں، یا `sh` کے ذریعے کمانڈ چلاتی ہیں وہ دستیاب نہیں ہیں۔ تصویر کو اپ ڈیٹ کرنے کے لیے میزبان سے دوبارہ بنائیں اور دوبارہ تعینات کریں۔ ڈیش بورڈ اسے اپنی جگہ پر اپ ڈیٹ نہیں کر سکتا۔ تصویر `check-permissions.sh` چھوڑ دیتی ہے، لہذا یہ ناقابل تحریر ڈیٹا والیوم کے بارے میں انتباہ نہیں کرتی ہے یا رن ٹائم بیس پاتھ تبدیلیاں لاگو نہیں کرتی ہے۔

### تعمیراتی وقت کے وسائل

تین بلڈ آرگس کنٹرول کرتے ہیں کہ `builder` اسٹیج کی کیا قیمت ہے۔ وہ تعمیر وقت ہیں صرف — `OMNIROUTE_MEMORY_MB` (نیچے) ایک الگ، رن ٹائم نوب ہے۔

| آرگ بنائیں                  | طے شدہ | اثر                                                                                        |
| --------------------------- | ------ | ------------------------------------------------------------------------------------------ |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0` ویب پیک کے ساتھ بناتا ہے: نچلی چوٹی میموری، سست۔ `1` Turbopack میں آپٹ کرتا ہے۔        |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | پیدا شدہ `next build` کے لیے V8 ہیپ سیلنگ (`--max-old-space-size`)۔                        |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | `CIRCLE_NODE_TOTAL` فیڈ ; اگلا صفحہ ڈیٹا اکٹھا کرنے کے لیے `workers = N - 1` حاصل کرتا ہے۔ |

`OMNIROUTE_BUILD_WORKERS` وہ ہے جو کسی بڑے بلڈر پر اٹھائے اور جب کسی مجبور عمارت کے مرنے پر شک کیا جائے** کے بعد** `✓ Compiled successfully` ہر صفحہ ڈیٹا ورکر کا اپنا عمل ہے، اور اسی طرح پیرنٹ `next build` خود بھی ہے۔ ایک براہ راست VPS پنروتپادن (مسئلہ #7518) نے ہر عمل کی چوٹی RSS پیمائش ~ 4.5 GB پر `NODE_OPTIONS` ہیپ فلیگ سے آزاد (Turbopack V8 ہیپ کے باہر native/Rust میموری میں مرتب کرتا ہے)۔ `2` کا ڈیفالٹ (→ 1 کارکن، 2 عمل کل) 16 GB / 4 vCPU GitHub کے میزبان رنرز کے لیے ہے جو اشاعت پائپ لائن استعمال کرتے ہیں۔ `8` (→ 7 ورکرز) پر وہ رنر میموری سے باہر ہو گیا اور بلڈ کٹ `ResourceExhausted: ... cannot allocate memory` کے ساتھ قدم میں ناکام ہو گیا۔ `3` (→ 2 کارکنان) پھر بھی فٹ نہیں ہوئے جب فی پروسیس RSS قیاس کی بجائے براہ راست ماپا گیا۔ `tests/unit/docker-build-memory-budget.test.ts` پیمائش شدہ اعداد و شمار کے خلاف ریاضی کرتا ہے اور ناکام ہوجاتا ہے اگر کوئی نوب رنر سے آگے بڑھ جائے۔

Turbopack مقامی زنگ میموری میں مرتب کرتا ہے جو زندہ رہتی ہے۔** باہر** V8 ہیپ، تو `OMNIROUTE_BUILD_MEMORY_MB` اسے پابند نہیں کرتا۔ میموری سیلنگ والے میزبان پر تعمیر کو OOM قاتل کے ذریعہ SIGKILLed ہے جس میں کوئی غلطی متن نہیں ہوتا ہے — یہ صرف وسط `Creating an optimized production build` روک دیتا ہے، جو میموری سے باہر ہونے کے بجائے ہینگ کی طرح پڑھتا ہے۔ اسی لیے `Dockerfile` پہلے سے طے شدہ webpack (`OMNIROUTE_USE_TURBOPACK=0`)، `npm run dev` / `npm run build` کے برعکس، جہاں Turbopack کوڈ ڈیفالٹ ہے: ایک ننگا `docker build .` جس میں کوئی بلڈ آرگز نہیں ہے (جو ریلوے اور دوسرے ایک کلک کے میزبان چلاتے ہیں) میموری کیپڈ بلڈر پر خاموشی سے نہیں مرنا چاہیے۔ شائع شدہ تصاویر پہلے ہی `docker-publish.yml` میں واضح طور پر `OMNIROUTE_USE_TURBOPACK=0` سے گزر رہی ہیں۔ RAM کی کافی مقدار والے بلڈر پر، تیز تر تعمیر کے لیے Turbopack کا انتخاب کریں:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` فعال ہے، لہذا `next build` والدین کو چلاتا ہے۔** اور** ایک کارکن کا عمل اور ہر ایک `OMNIROUTE_BUILD_MEMORY_MB` الگ الگ اعزاز دیتا ہے۔ کنٹینر کی چھت کا سائز اس قدر سے تقریباً دو گنا اوپر رکھیں، ایک بار نہیں۔

اس درخت پر ماپا (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| بنڈلر     | کنٹینر کی چھت  | نتیجہ                             |
| --------- | -------------- | --------------------------------- |
| Turbopack | 8 GiB / 16 GiB | OOM- دونوں پر خاموشی سے مارا گیا۔ |
| ویب پیک   | 8 GiB          | کارکن SIGKILLed کی تعمیر          |
| ویب پیک   | 12 GiB         | کامیاب، 11.1 GiB پر پہنچ گیا۔     |

### رن ٹائم ڈیفالٹس

`runner-base` کے ذریعے برآمد شدہ ڈیفالٹس : `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`

Docker میں یادداشت کا برتاؤ:

- تصویر `OMNIROUTE_MEMORY_MB=1024` تعین کرتی ہے اور اس سے `NODE_OPTIONS=--max-old-space-size=1024` اخذ کرتی ہے۔
- اصل سرور کا عمل اسٹینڈ لون لانچر سے شروع ہوتا ہے، جو `OMNIROUTE_MEMORY_MB` پڑھتا ہے اور `--max-old-space-size=<OMNIROUTE_MEMORY_MB>` جوڑتا ہے۔
- نوڈ آخری بار دہرائی جانے والی `--max-old-space-size` قدر کا استعمال کرتا ہے، لہذا `OMNIROUTE_MEMORY_MB` ترتیب مؤثر Docker ہیپ کی حد کو کنٹرول کرتی ہے۔
- چونکہ تصویر ہمیشہ اسے سیٹ کرتی ہے، لانچر کا اپنا RAM-calibrated فال بیک کبھی Docker کے تحت لاگو نہیں ہوتا ہے۔ کام کے بوجھ کے لیے اسے واضح طور پر بڑھائیں (نیچے دی گئی جدول)۔ کوڈنگ ایجنٹ `/v1/responses` کے لیے `2048` ابھی بھی بہت چھوٹا ہے۔

<a id="runtime-ram-for-coding-agents"></a>

### کوڈنگ ایجنٹس کے لیے رن ٹائم RAM

1 GiB Docker ڈیفالٹ ایک dashboard/light-chat فلور ہے، پیداوار کا سائز نہیں۔ لمبی `POST /v1/responses` باڈیز (سینکڑوں پیغامات، دسیوں ٹولز) کمپریشن کے دوران متعدد ان میموری گرافس کو برقرار رکھتی ہیں۔ دو اوور لیپنگ ~ 3 MiB / ~ 750k-ٹوکن درخواستوں نے V8 کو ایک پر ختم کر دیا ہے** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) اور 16 GiB cgroup OOM بھی مارا ۔ [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) دیکھیں۔

سائز** cgroup `--memory` ہیپ کے اوپر** — مقامی بفرز، SQLite، اور کمپریشن انٹرمیڈیٹس V8 کے باہر بیٹھتے ہیں۔

| کام کا بوجھ                         | `OMNIROUTE_MEMORY_MB` | کنٹینر / سی گروپ     | نوٹس                                                                                              |
| ----------------------------------- | --------------------- | -------------------- | ------------------------------------------------------------------------------------------------- |
| ڈیش بورڈ، ایک ہلکی بات چیت          | `1024` (تصویر ڈیفالٹ) | ≥2 GiB               |                                                                                                   |
| ایک کوڈنگ ایجنٹ (Claude/Codex/Grok) | `8192`                | ≥10 GiB              | عام سنگل سیشن `/v1/responses`                                                                     |
| دو کنسرنٹ لمبا `/v1/responses`      | `10240`–`12288`       | ≥12–16 GiB           | ~ 12 GiB ہیپ پر V8 کو ناپا گیا۔                                                                   |
| تین + سمورتی طویل سیاق و سباق       | ایک عمل پر مت کرو     | serialize / مزید RAM | پہلے سے طے شدہ ہیوی ویٹ داخلہ پرواز میں 1 ہے۔ RAM کے بغیر اسے اٹھانا اسقاط کو دوبارہ پیش کرتا ہے۔ |

ننگی دھات پر `omniroute serve` ~ کا 35% RAM (کلیمپڈ `[512, 4096]`) کو کیلیبریٹ کرتا ہے جب `OMNIROUTE_MEMORY_MB` ہوتا ہے** غیر سیٹ** . Docker ہمیشہ `1024` سیٹ کرتا ہے، تاکہ انشانکن کبھی بھی آفیشل امیج میں نہ چلے۔

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## اہم Environment Variables

[ENVIRONMENT.md](../reference/ENVIRONMENT.md) میں دستاویزی defaults کے علاوہ، Docker کے تحت چلاتے وقت درج ذیل variables سب سے زیادہ اہم ہیں:

| Variable                      | مقصد                                                                                                                                                                                                                                                                                           | Default                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket bridge کے لیے مشترکہ secret۔ **production میں درکار ہے** — اسے ایک مضبوط random string پر سیٹ کریں۔                                                                                                                                                                                  | سیٹ نہیں (فراہم کرنا ضروری ہے) |
| `REDIS_URL`                   | rate limiter / cache backend کے لیے connection string                                                                                                                                                                                                                                          | `redis://redis:6379`           |
| `REDIS_PORT`                  | شامل شدہ Redis container کے لیے host-side port                                                                                                                                                                                                                                                 | `6379`                         |
| `REDIS_BIND_HOST`             | وہ host interface جس پر شامل شدہ Redis port شائع کیا جاتا ہے (جب تک آپ AUTH شامل نہ کریں، loopback)                                                                                                                                                                                            | `127.0.0.1`                    |
| `AUTO_UPDATE_HOST_REPO_DIR`   | self-update workflows کے لیے `/workspace/omniroute` پر `cli` profile میں mount کیا جانے والا host path                                                                                                                                                                                         | `.` (موجودہ directory)         |
| `OMNIROUTE_MEMORY_MB`         | Docker standalone server کے لیے runtime Node heap کی بالائی حد؛ اوپر دی گئی image default کو override کرتی ہے۔ Coding agents: `8192`+ ([runtime RAM](#runtime-ram-for-coding-agents) دیکھیں)۔                                                                                                  | `1024`                         |
| `DASHBOARD_PORT` / `API_PORT` | dashboard (20128) اور API (20129) کے exposed ports کو override کریں                                                                                                                                                                                                                            | `20128` / `20129`              |
| `APP_BIND_HOST`               | وہ host interface جس پر docker-compose، dashboard/API/live-WS ports شائع کرتا ہے۔ `REQUIRE_API_KEY=false` (default) کے ساتھ، `0.0.0.0` گمنام `/v1` proxy کو LAN کے لیے قابلِ رسائی بناتا ہے — رسائی صرف `REQUIRE_API_KEY=true` کے ساتھ یا سامنے reverse proxy موجود ہونے کی صورت میں وسیع کریں۔ | `127.0.0.1`                    |
| `CLIPROXY_BIND_HOST`          | وہ host interface جس پر docker-compose، `cliproxyapi` sidecar شائع کرتا ہے — اس کے data volume میں provider credentials محفوظ ہوتے ہیں۔                                                                                                                                                        | `127.0.0.1`                    |
| `OMNIROUTE_PLUGINS_DIR`       | وہ directory جسے runtime plugin scanner پڑھتا ہے اور جس میں plugins install کرتا ہے۔ جب plugins کو bind-mount کیا گیا ہو تو اسے سیٹ کریں: default، `HOME` کی پیروی کرتا ہے، جسے کسی image کے لیے export کرنا ضروری نہیں۔                                                                       | `~/.omniroute/plugins`         |
| `OMNIROUTE_BASE_PATH`         | جب app کو reverse proxy کے پیچھے publish کیا جائے تو URL subpath (مثلاً `/omniroute`)                                                                                                                                                                                                           | _(خالی = root)_                |
| `NEXT_PUBLIC_BASE_URL`        | subpath سمیت public browser origin (مثلاً `https://host/omniroute`)                                                                                                                                                                                                                             | سیٹ نہیں                       |
| `PROD_DASHBOARD_PORT`         | `docker-compose.prod.yml` کے لیے host-side dashboard port                                                                                                                                                                                                                                      | `20130`                        |
| `CLIPROXYAPI_PORT`            | `cliproxyapi` sidecar کے لیے host-side port                                                                                                                                                                                                                                                    | `8317`                         |

## سب پاتھ پر ریورس پراکسی (Traefik/nginx)

Next.js `basePath` اسٹینڈ اسٹون بنڈل میں مرتب کیا گیا ہے۔ OmniRoute ایپ روٹ پر ایک سینٹینیل فائل میں بیکڈ ویلیو کو ریکارڈ کرتا ہے ( `npm run build` کے دوران لکھا جاتا ہے؛ `scripts/docker/ensure-docker-base-path.mjs` کے ذریعہ پڑھا جاتا ہے) اور کنٹینر شروع ہونے پر اس کا `OMNIROUTE_BASE_PATH` سے موازنہ کرتا ہے۔ جب وہ مختلف ہوتے ہیں اور تصویر ڈومین روٹ کے لیے بنائی گئی تھی، انٹری پوائنٹ اسٹینڈ لون مینی فیسٹ کو دوبارہ لکھتا ہے، ایمبیڈڈ `basePath`/`assetPrefix` لٹریلز (اگلا 16 SSR asset URLs `assetPrefix` اکیلے — سے پیش کرتا ہے، پیچر اس میں سب پاتھ کو `/_next/static` دیتا URLs ) مینی فیسٹس، میڈیا امپورٹس، پہلے سے تیار کردہ ایرر پیجز) اور `node dev/run-standalone.mjs` چلنے سے پہلے کلائنٹ `process.env` shim۔

### کمپوز بلڈ (تجویز کردہ)

دونوں متغیرات کو `.env` میں سیٹ کریں، پھر دوبارہ بنائیں تاکہ امیج اور رن ٹائم متفق ہوں:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` `OMNIROUTE_BASE_PATH` بطور Docker build-arg اور رن ٹائم ماحول کے متغیر کے طور پر آگے بڑھاتا ہے۔

### پہلے سے تعمیر شدہ روٹ امیج + رن ٹائم سب پاتھ

شائع شدہ `cheaperinference/omniroute:*` تصاویر ڈومین روٹ کے لیے بنائی گئی ہیں۔ آپ اب بھی رن ٹائم پر `OMNIROUTE_BASE_PATH` سیٹ کر سکتے ہیں۔ کنٹینر ایک بار شروع ہونے پر بنڈل کو پیچ کرتا ہے۔ اسے مماثل عوامی اصل کے ساتھ جوڑیں:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

آگے بڑھانے کے لیے ریورس پراکسی کو کنفیگر کریں۔** مکمل** بیرونی راستہ (سابقہ نہ اتاریں)۔ Traefik کو `PathPrefix(`/omniroute `)` `StripPrefix` کے بغیر کنٹینر تک لے جانا چاہئے، لہذا Next.js `/omniroute/...` وصول کرتا ہے اور `/omniroute/_next/...` سے اثاثے پیش کرتا ہے۔

Docker ہیلتھ چیک ہلکے وزن کے `/healthz` لائف سائیکل اینڈ پوائنٹ کی تحقیقات کرتا ہے جس کا سابقہ فعال `OMNIROUTE_BASE_PATH` کے ساتھ ہوتا ہے۔ `/api/monitoring/health` human/dashboard تشخیص کے لیے دستیاب ہے۔ کنٹینر HEALTHCHECK واپس اس کی طرف اشارہ کرنے کے لیے (مثال کے طور پر گہری صحت کے نفاذ کے لیے)، `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health` سیٹ کریں۔ وہ راستہ a** گہرا** چیک کریں (DB + مانیٹرنگ کا خلاصہ) — Docker کے غیر معمولی `HEALTHCHECK` کے لیے موزوں ہے اگر آپ دوبارہ آپٹ ان کرتے ہیں، لیکن** نہیں** Kubernetes `livenessProbe` وقفوں کے لیے۔

آرکیسٹریٹرز کے لیے (Kubernetes، Nomad، وغیرہ):

| تحقیقات        | ترجیح دیں۔                                                     | اجتناب کریں۔                                        |
| -------------- | -------------------------------------------------------------- | --------------------------------------------------- |
| زندہ دلی       | HTTP `GET /livez`، یا TCP مین پورٹ پر (`PORT`، ڈیفالٹ `20128`) | زندہ رہنے کے طور پر `/api/monitoring/health`        |
| تیاری          | HTTP `GET /healthz`                                            | سخت ٹائم آؤٹ جو ایونٹ لوپ مصروف کو مردہ سمجھتے ہیں۔ |
| گہرا/بلیک باکس | `/api/monitoring/health`                                       | —                                                   |

`/healthz` رپورٹس پروسیس لائف سائیکل (`ok` / `starting` / `stopping`)۔ `/livez` صرف عمل کے لیے زندہ ہے (200 جب بھی ہینڈلر چل سکتا ہے؛ یہ تیاری کا انتظار نہیں کرتا)۔ دونوں اب بھی درخواست ہینڈلنگ کے طور پر ایک ہی نوڈ ایونٹ لوپ پر چلتے ہیں، لہذا CPU- پابند کیٹلاگ یا کمپریشن کام ان کو — مصروف ≠ ڈیڈ میں تاخیر کر سکتا ہے۔ اگر HTTP وقت ختم ہو جائے تو TCP زندہ رہنے کو ترجیح دیں۔ مکمل تحقیقاتی رہنمائی: [مانیٹرنگ گائیڈ — Kubernetes تحقیقات کی سفارشات](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ۔

## Docker کیڈی کے ساتھ کمپوز کریں (HTTPS آٹو-TLS)

OmniRoute Caddy کی خودکار SSL پروویژننگ کا استعمال کرتے ہوئے محفوظ طریقے سے بے نقاب کیا جا سکتا ہے۔ یقینی بنائیں کہ آپ کے ڈومین کا DNS A ریکارڈ آپ کے سرور کے IP کی طرف اشارہ کرتا ہے۔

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

Caddy اپ اسٹریم کنٹینر کے لیے معیاری فارورڈنگ ہیڈر سیٹ کرتا ہے۔ OmniRoute OAuth کال بیکس اور جنریٹڈ پبلک لنکس کے لیے `NEXT_PUBLIC_BASE_URL` کیننیکل پبلک اصل کے طور پر استعمال کرتا ہے۔ توثیق شدہ ڈیش بورڈ رائٹ ایک ہی اصل کی درخواستوں کے علاوہ سیشن کے پابند CSRF تحفظ کا استعمال کرتا ہے۔ صرف اعلی درجے کی تعیناتیوں کے لیے `OMNIROUTE_TRUST_PROXY` فعال کریں جہاں آپ جان بوجھ کر OmniRoute واضح کنفیگریشن کے بجائے قابل اعتماد فارورڈڈ ہیڈرز سے عوامی اصل حاصل کرنا چاہتے ہیں۔

## Cloudflare فوری ٹنل

Docker تعیناتیوں کے لیے ڈیش بورڈ سپورٹ میں `Dashboard → Endpoints` پر ایک کلک والا **Cloudflare فوری ٹنل** شامل ہے۔ پہلی مرتبہ فعال کرنے پر `cloudflared` صرف ضرورت کے وقت ڈاؤن لوڈ ہوتا ہے، آپ کے موجودہ `/v1` اینڈ پوائنٹ کے لیے ایک عارضی ٹنل شروع کرتا ہے، اور تیار کردہ `https://*.trycloudflare.com/v1` URL آپ کے عام عوامی URL کے عین نیچے دکھاتا ہے۔

اینڈ پوائنٹ ٹنل پینلز (Cloudflare، Tailscale، ngrok) کو فعال ٹنل کی حالت تبدیل کیے بغیر `Settings → Appearance` سے دکھایا یا چھپایا جا سکتا ہے۔

### ٹنل کے نوٹس

- فوری ٹنل URLs عارضی ہوتے ہیں اور ہر ری اسٹارٹ کے بعد تبدیل ہو جاتے ہیں۔
- OmniRoute یا کنٹینر کے ری اسٹارٹ کے بعد فوری ٹنلز خودکار طور پر بحال نہیں ہوتے۔ ضرورت پڑنے پر انہیں ڈیش بورڈ سے دوبارہ فعال کریں۔
- منظم انسٹال فی الحال Linux، macOS، اور Windows پر `x64` / `arm64` کو سپورٹ کرتا ہے۔
- محدود کنٹینر ماحول میں شور پیدا کرنے والی QUIC UDP بفر وارننگز سے بچنے کے لیے منظم فوری ٹنلز بطور ڈیفالٹ HTTP/2 ٹرانسپورٹ استعمال کرتے ہیں۔ اگر آپ کوئی مختلف ٹرانسپورٹ چاہتے ہیں تو `CLOUDFLARED_PROTOCOL=quic` یا `auto` مقرر کریں۔
- Docker امیجز سسٹم CA روٹس کو بنڈل کرتی ہیں اور انہیں منظم `cloudflared` تک پہنچاتی ہیں، جس سے کنٹینر کے اندر ٹنل بوٹ اسٹریپ ہونے کے دوران TLS اعتماد کی ناکامیوں سے بچا جا سکتا ہے۔
- اگر آپ چاہتے ہیں کہ OmniRoute کسی بائنری کو ڈاؤن لوڈ کرنے کے بجائے پہلے سے موجود بائنری استعمال کرے تو `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` مقرر کریں۔

## تصویری ٹیگز

| تصویر                        | ٹیگ      | سائز             | تفصیل                                                  |
| ---------------------------- | -------- | ---------------- | ------------------------------------------------------ |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB کمپریسڈ | سب سے زیادہ** شائع** مستحکم SemVer ( git `main` نہیں ) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB کمپریسڈ | GitOps کے لیے ٹیگ کی اس کلاس کو پن کریں۔               |

وہی تصاویر تین ذخیروں میں شائع کی جاتی ہیں، ایک ہی فی آرکیٹیکچر ڈائجسٹ کے ساتھ: `cheaperinference/omniroute` (Docker Hub، The Cheaper Inference Organization, from 3.8.53 on)، `ghcr.io/cheaper-inference/omniroute` اور legacy `diegosouzapw/omniroute`، جو اپنی پل ہسٹری کو برقرار رکھتی ہے اور پھر بھی ہر ریلیز کو وصول کرتی ہے۔ موجودہ `diegosouzapw/omniroute` تعیناتیاں اپ ڈیٹ ہوتی رہتی ہیں۔ تصویر کے نام کو تبدیل کرنا اختیاری ہے۔ ذیل میں `:next` / `:next-web` پری ریلیز چینل صرف `diegosouzapw/omniroute` اور GHCR پر شائع کیا گیا ہے۔

ملٹی پلیٹ فارم مینی فیسٹ: `linux/amd64` + `linux/arm64` مقامی (Apple Silicon, AWS Graviton, Raspberry Pi)۔ Docker مماثل فن تعمیر کو خود بخود منتخب کرتا ہے۔ اگر آپ کو ARM میزبانوں پر AMD64 ایمولیشن کو مجبور کرنے کی ضرورت ہو تو `--platform linux/amd64` پاس کریں۔

<a id="release-channels"></a>

### ریلیز چینلز

OmniRoute مستحکم ریلیزز، فعال ریلیز برانچ ٹیسٹنگ، اور ڈیولپمنٹ کی تعمیر کے لیے علیحدہ Docker چینلز شائع کرتا ہے۔

| چینل                            | ماخذ                               | تغیر پذیری۔                 | تجویز کردہ استعمال                                                                                                                            |
| ------------------------------- | ---------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned رہائی             | ناقابل تغیر                 | پیداواری تعیناتیاں جو ایک درست ریلیز کو پن کرتی ہیں۔                                                                                          |
| `:latest` / `:latest-web`       | سب سے زیادہ** شائع** مستحکم SemVer | متغیر مستحکم پوائنٹر        | مستحکم ریلیز کی پیروی کرتا ہے۔** کے بعد** SemVer شائع کرنے والا کام — کرتا ہے۔** نہیں** `main` یا غیر جاری شدہ `release/v*` کمٹ کو ٹریک کریں۔ |
| `:next` / `:next-web`           | موجودہ ڈیفالٹ `release/v*` برانچ   | تغیر پذیر پری ریلیز پوائنٹر | جانچ کی اصلاحات جو فعال ریلیز برانچ پر اتری ہیں لیکن ابھی تک مستحکم ریلیز میں نہیں ہیں۔                                                       |
| `:main` / `:main-web`           | `main` شاخ                         | تغیر پذیر ترقی پوائنٹر      | صرف ترقی اور انضمام کی جانچ                                                                                                                   |

#### ویب سیشن فراہم کرنے والے: `-web` امیجز

اوپر والا ہر چینل `-web` ٹیگ (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`) کے طور پر دگنا ہو جاتا ہے، `runner-web` سٹیج — اسی تصویر کے علاوہ Playwright اور ایک Chromium براؤزر سے بنایا گیا ہے۔ سادہ تصویر بحری جہاز** بغیر** کرومیم؛ `gemini-web`، `claude-web` اور `claude-turnstile` اس کی ضرورت ہے۔

ناکامی موخر کر دی جاتی ہے، آغاز کا وقت نہیں: وہ فراہم کنندگان اپنے ماڈلز کی فہرست بناتے ہیں اور ڈیش بورڈ میں منسلک کے طور پر دکھاتے ہیں، اور صرف پہلی درخواست ناکام ہو جاتی ہے۔

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

اگر آپ ان فراہم کنندگان کو استعمال کرتے ہیں، تو اس چینل کے `-web` ٹیگ کو کھینچیں جو آپ پہلے سے ہی — پر ہیں اور کچھ نہیں بدلتا۔ npm/CLI انسٹال پر (کوئی Docker امیج نہیں)، مساوی گمشدہ ٹکڑا براؤزر بائنری ہے: میزبان پر `npx playwright install chromium` چلائیں۔

#### پری ریلیز چینل کا استعمال

`next` چینل کو موجودہ ڈیفالٹ `release/v*` برانچ کے ہر دھکے پر دوبارہ بنایا جاتا ہے اور AMD64 اور ARM64 دونوں کے لیے شائع کیا جاتا ہے۔ پرانی دیکھ بھال کی شاخیں اسے اوور رائٹ نہیں کر سکتیں۔ چینل ان اصلاحات کے لیے کھینچنے کے قابل امیج فراہم کرتا ہے جو اگلا مستحکم ٹیگ کاٹنے سے پہلے فعال ریلیز برانچ میں ضم ہو گیا ہے۔

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Docker کمپوز کے لیے، منتخب پروفائل کے ذریعے استعمال کیے گئے تصویری ٹیگ کو اوور رائیڈ کریں، پھر سروس کو کھینچ کر دوبارہ بنائیں:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### حفاظت اور رول بیک

`next` ایک تیرتا ہوا پری ریلیز چینل ہے۔ یہ فعال ریلیز برانچ میں کسی بھی دباؤ پر تبدیل ہوسکتا ہے اور ہے۔** پیداوار کے استعمال کے لیے تعاون یافتہ نہیں ہے۔** . کسی مخصوص تعمیر کا جائزہ لیتے ہوئے امیج ڈائجسٹ کو پن کریں:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

جانچ کرنے سے پہلے، OmniRoute ڈیٹا والیوم یا بائنڈ ماونٹڈ ڈیٹا ڈائرکٹری کا بیک اپ لیں۔ رول بیک کرنے کے لیے، پہلے استعمال شدہ مستحکم ورژن کو بحال کریں یا ڈائجسٹ کریں اور کنٹینر کو دوبارہ بنائیں:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

ریلیز برانچ کی تعمیر کبھی بھی `latest` منتقل نہیں کر سکتی۔ صرف ایک اہل مستحکم سیمنٹک ورژن ہی مستحکم پوائنٹر کو فروغ دے سکتا ہے۔ `next` امیجز ریلیز امیج انسپیکشن کو برقرار رکھتی ہیں اور CRITICAL-Vulnerability گیٹ کو بلاک کرتی ہیں۔

**`latest` گٹ کے لیے کرنسی کی ضمانت نہیں ہے۔** `main` پر یا فعال `release/v*` برانچ پر ضم شدہ اصلاحات ہیں۔** نہیں** `:latest` میں جب تک کہ ایک مستحکم SemVer امیج شائع نہ ہو جائے اور publish جاب `:latest` فروغ نہ دے (اس SemVer جیسا ڈائجسٹ)۔ اگر `latest` منجمد نظر آتا ہے جبکہ GitHub پہلے سے ہی فکس دکھاتا ہے، `:next` ریلیز برانچ کی جانچ کرنے کے لیے کھینچیں یا SemVer ٹیگ کا انتظار کریں۔

| آپ چاہتے ہیں                                                         | استعمال کریں۔                |
| -------------------------------------------------------------------- | ---------------------------- |
| GitOps / پیداوار جو بہہ نہیں جانا چاہئے۔                             | پن `:X.Y.Z` (یا امیج ڈائجسٹ) |
| شائع شدہ اصطبل کی پیروی کریں اور ہر ریلیز پر دوبارہ تخلیق قبول کریں۔ | `:latest`                    |
| غیر جاری شدہ `release/v*` کمٹ کی جانچ کریں۔                          | `:next` (پیداوار نہیں)       |
| ٹیسٹ `main`                                                          | `:main` (پیداوار نہیں)       |

## Docker میں ڈیش بورڈ کی اپ ڈیٹس

شائع شدہ امیج کا کنٹینر خود کو تبدیل نہیں کر سکتا۔ جب OmniRoute یہ شناخت کرتا ہے کہ وہ کسی
کنٹینر کے اندر چل رہا ہے (کوئی `.git` چیک آؤٹ نہیں، npm انسٹال نہیں)، تو ہوم ڈیش بورڈ کا اپ ڈیٹ بینر
npm/git ہدایات کے بجائے چلانے کے لیے ہوسٹ کمانڈ دکھاتا ہے، نیز کاپی بٹن بھی فراہم کرتا ہے:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

سروس کا نام `AUTO_UPDATE_SERVICE` سے آتا ہے (ڈیفالٹ `omniroute`، یعنی
`docker-compose.selfhost.yml` میں موجود سروس)۔ `pull` صرف ایک فلوٹنگ ٹیگ (`latest`، `next`) کو آگے بڑھاتا ہے؛
مقررہ `:X.Y.Z` ٹیگ کی صورت میں پہلے ٹیگ میں ترمیم کریں۔

### ہوسٹ ٹرگر فائل کے ساتھ ایک کلک اپ ڈیٹس

`/var/run/docker.sock` کو ماؤنٹ کیے بغیر **Update Now** کو فعال رکھنے کے لیے (جو کنٹینر کو
ہوسٹ پر روٹ رسائی دیتا ہے — اوپر `cli` پروفائل کا انتباہ دیکھیں)، OmniRoute سروس پر
`DOCKER_UPDATE_TRIGGER_FILE` سیٹ کریں اور ہوسٹ پر ایک واچر چلائیں:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

پاتھ کا `DATA_DIR` کے اندر ہونا ضروری ہے (نسبتی قدریں اسی کے لحاظ سے حل ہوتی ہیں)؛ اس کے علاوہ ہر چیز
مسترد کر دی جاتی ہے۔ اس کے بعد **Update Now** اس فائل میں `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }`
لکھتا ہے، `202` کے ساتھ جواب دیتا ہے، اور ڈیش بورڈ `/api/system/version` کو اس وقت تک پول کرتا ہے جب تک نیا ورژن
فعال نہ ہو جائے، پھر دوبارہ لوڈ ہوتا ہے۔ اس موڈ میں OmniRoute کبھی کوئی شیل یا Docker کمانڈ نہیں چلاتا۔
ہر اپ ڈیٹ کارروائی کی طرح، درخواست صرف لوپ بیک/LAN کلائنٹس سے قبول کی جاتی ہے۔

بائنڈ ماؤنٹ شدہ ڈیٹا ڈائریکٹری ہوسٹ کو نگرانی کے لیے ایک مستقل پاتھ فراہم کرتی ہے۔ نمونہ `systemd` یونٹس
(`/srv/omniroute` کو اس ڈائریکٹری کے مطابق تبدیل کریں جس میں آپ کی compose فائل اور `data/` موجود ہیں):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=OmniRoute ڈیش بورڈ کی اپ ڈیٹ درخواستوں کی نگرانی کریں

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=OmniRoute کنٹینر کو پل کرکے دوبارہ بنائیں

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

سروس پل کرنے سے پہلے درخواست کو ہٹا دیتی ہے تاکہ ناکام رن مسلسل لوپ نہ کرے۔
`DOCKER_UPDATE_TRIGGER_FILE` کے بغیر ڈیش بورڈ دستی کمانڈ کا طریقۂ کار برقرار رکھتا ہے۔

## دستیابی: پہلے سے طے شدہ SQLite سنگل ریپلیکا ہے۔

اسٹاک Docker / Kubernetes OmniRoute ہے** ایک نوڈ عمل + ایک SQLite مصنف** . اعلی دستیابی ہے** حمایت نہیں کی** اس ٹوپولوجی پر

| پابندی                            | نتیجہ                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| سنگل نقل                          | کرو** نہیں** ایک SQLite فائل پر نقلیں اشارہ کرکے اسٹاک کی تعیناتیوں کو پیمانہ کریں۔ SQLite serializes writes، لیکن OmniRoute کی پروسیس کی مقامی حدود اور کیچز کو مربوط نہیں کیا گیا ہے، اور ڈیٹا بیس کو بحال کرنے سے پرانی فائل میں ایک اور عمل رائٹنگ چھوڑ سکتا ہے۔ نیٹ ورک والیومز جیسے کہ NFS یا CIFS پر، فائل اب بھی کرپٹ ہو سکتی ہے۔ |
| دوبارہ بنائیں / دوبارہ شروع کریں۔ | **مکمل بندش** ان فلائٹ SSE، ڈیش بورڈ سیشنز، اور ان میموری حالت کا۔ ہر منسلک کلائنٹ گر جاتا ہے۔ خالی اختتامی نقطہ ونڈو کے دوران نئی درخواستوں کو ریورس پراکسی ملتی ہے۔**`502 Bad Gateway: Unknown error`** ، OmniRoute نہیں JSON — کلائنٹ اسے فراہم کنندہ کی ناکامی (#11015) سے ممتاز نہیں کر سکتے ہیں۔                                    |
| `/healthz` جیسا ہی ایونٹ لوپ      | ایک مصروف کیٹلاگ یا کمپریشن ٹک تحقیقات میں تاخیر کر سکتا ہے۔ Kubernetes میں، ایک مختصر لائیونس ٹائم آؤٹ کبلیٹ کو دوبارہ شروع کرنے کا سبب بن سکتا ہے۔** صرف** نقل                                                                                                                                                                          |

**پروب میٹرکس** ( [کوبرنیٹس کی تحقیقات کی سفارشات](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) بھی دیکھیں):

| تحقیقات      | ہدف                                                            | استعمال نہ کریں۔                                    |
| ------------ | -------------------------------------------------------------- | --------------------------------------------------- |
| زندہ دلی     | TCP پر `PORT` (پہلے سے طے شدہ `20128`)، یا نرم HTTP `/healthz` | `/api/monitoring/health`                            |
| تیاری        | HTTP `GET /healthz`                                            | سخت ٹائم آؤٹ جو ایونٹ لوپ مصروف کو مردہ سمجھتے ہیں۔ |
| گہری / انسان | `/api/monitoring/health`                                       | خودکار کبلیٹ زندہ دلی                               |

**اپ گریڈ:** ہر سیشن میں کمی کی توقع ہے. اگر آپ کر سکتے ہیں تو گاہکوں کو نکالیں؛ ڈیفالٹ SQLite پر کوئی رولنگ اپ ڈیٹ نہیں ہے۔ Docker دوبارہ شروع کرنے کی پالیسیاں ایک کنٹینر کو دوبارہ شروع کرتی ہیں جو باہر نکلتا ہے۔ ایک `HEALTHCHECK` رپورٹنگ `unhealthy` خود سے چلنے والے کنٹینر کو دوبارہ شروع نہیں کرتا ہے۔

تیار شدہ مینی فیسٹ اور ہیلم چارٹ `deploy/kubernetes/` اور `deploy/helm/omniroute/` — میں رہتے ہیں [Kubernetes کی تعیناتی گائیڈ](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) دیکھیں۔

ایک کے لیے Kubernetes کا ٹکڑا** واحد نقل** (دوبارہ بنانا ضروری ہے؛ ایک SQLite فائل کے خلاف `replicas` نہ اٹھائیں):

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

`preStop` سلیپ کیوب کو SIGTERM سے پہلے سروس اینڈ پوائنٹس چھوڑنے دیتا ہے۔** نیا** ٹریفک موت کے عمل کو مارنا بند کر دیتی ہے۔ ان فلائٹ `/v1/responses` SSE ہیوی ویٹ داخلہ لیز (#11015) کے ذریعے `SHUTDOWN_TIMEOUT_MS` (پہلے سے طے شدہ 30s) تک نکالا جاتا ہے۔ نئی درخواستیں جو ابھی تک عمل تک پہنچتی ہیں `503` + `Retry-After: 5` حاصل کرتی ہیں۔ ریکریٹ ایمپٹی اینڈ پوائنٹ گیپ اس وقت تک جب تک کہ متبادل تیار نہ ہو ایک مشکل بند — رہتا ہے جو کہ SQLite ٹوپولوجی ہے نہ کہ پروب کی غلط تشکیل۔

خارجی Postgres / کثیر مصنف HA ہے** نہیں** ایک دستاویزی اسٹاک کا راستہ۔ اگر آپ کو HA کی ضرورت ہے تو، ایک ہی نقل رکھیں یا ایک ٹوپولوجی چلائیں جس نے پروجیکٹ کا تجربہ کیا ہے اور الگ سے دستاویز کیا ہے۔ Postgres/MySQL کام [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) میں رہتا ہے۔ جب تک کہ بحری جہاز، ضرب کرنے کا واحد سہارا راستہ** بڑا** `/v1/responses` صلاحیت N آزاد عمل ہے (اگلا حصہ)، ایک حجم پر `replicas > 1` نہیں۔

## اسکیل آؤٹ: N آزاد عمل

### Codex ٹوکن گردش کی ملکیت

ایک Codex اکاؤنٹ کی کاپیاں آزادانہ طور پر اس کا واحد استعمال ریفریش ٹوکن استعمال نہیں کرنا چاہیے۔ ایسی مثالوں پر جو صرف مطابقت پذیر اسناد استعمال کرتے ہیں، `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (عرف `cx`) سیٹ کریں۔ اسے واحد گردش کے مالک پر سیٹ کیے چھوڑ دیں۔ ہر عمل کو اب بھی اس کی اپنی `DATA_DIR` کی ضرورت ہے۔ یہ آپشن نہ تو SQLite شیئر کرتا ہے اور نہ ہی ٹوکن سنکرونائزیشن یا تقسیم شدہ لاک فراہم کرتا ہے۔

غیر فعال مثال کنکشن کو دوبارہ پڑھتی ہے جب ریفریش کی ضرورت ہوتی ہے اور صرف ایک مختلف، غیر ختم شدہ رسائی ٹوکن کو اپناتا ہے۔ بصورت دیگر کنکشن کی میعاد ختم یا غیر فعال کیے بغیر یا ریفریش بریکر کی ناکامی کو شمار کیے بغیر ریفریش کو غیر فعال کردیا جاتا ہے۔ حقیقی اپ اسٹریم تصدیق کی ناکامیاں اب بھی عام ناکامی اکاؤنٹنگ، ایکسپونینشل کولڈاؤن اور عام کلائنٹ کی غلطی کا استعمال کرتی ہیں۔ اکاؤنٹ کو غیر فعال کرنا مستقل رہتا ہے۔ رسائی ٹوکنز کی میعاد ختم ہونے سے پہلے مالک کے گھمائے ہوئے ٹوکنز کو سنکرونائز کریں (پہلے سے طے شدہ پروایکٹو ریفریش لیڈ پانچ منٹ ہے) یا Codex auth فائل کو دوبارہ درآمد کریں۔ غیر فعال درآمدات فراہم کردہ ٹوکنز کو ٹوکن اینڈ پوائنٹ پر توثیق کیے بغیر اسٹور کرتی ہیں۔ دستی dashboard/API ریفریش `409 refresh_disabled` واپس کرتا ہے؛ نئے OAuth لاگ ان میں کوئی تبدیلی نہیں ہے۔ [ماحولیاتی حوالہ](../reference/ENVIRONMENT.md#passive-codex-token-refresh) دیکھیں۔

ایک نوڈ عمل ہے۔** ایک V8 ڈھیر** . دو اوور لیپنگ ~ 3 MiB / ~ 750k-token کوڈنگ ایجنٹ `POST /v1/responses` (RTK + Caveman) اس ہیپ کو ~ 12 Gi (`FATAL ERROR: Reached heap limit`) پر روک دیتے ہیں اور 16 Gi cgroup کو OOM کر سکتے ہیں۔ [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) دیکھیں۔ وہ پیمائش ہے a** میموری بجٹ** انتباہ، دو کنکرنٹ لمبے `/v1/responses` کی پروڈکٹ ہارڈ میکس نہیں۔ ہیوی ویٹ چیٹ میں داخلہ ایک خود کار طریقے سے حاصل کردہ انجسٹ بائٹ بجٹ (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) کے ذریعے کیا جاتا ہے جس کا سائز اسی V8/cgroup سیلنگ — سے ہوتا ہے جو پہلے سے ہی سائز کے عمل پر اسے اوپر کی طرف اوور رائیڈ کرتا ہے (یا لیگیسی `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` ریکوسٹ کاؤنٹ کیپ سیٹ کرتا ہے) اسقاط کو دوبارہ پیش کرتا ہے۔ چھوٹی چیٹس، `/healthz`، `/v1/models`، اور MCP ہیں۔** نہیں** اس ٹوپی میں.

### ایک عمل: دو سے زیادہ طویل `/v1/responses`

اے** صحت مند** عمل ( `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO` کے نیچے ڈھیر، ڈیفالٹ `0.75`)** ہو سکتا ہے** دو سے زیادہ کنکرنٹ لانگ `POST /v1/responses` چلائیں جب پروسیس وائڈ انفلائٹ بائٹ بجٹ (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) میں ابھی بھی گنجائش موجود ہو۔ `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (پہلے سے طے شدہ 256 KiB) پر یا اس سے اوپر کی باڈیز وہی ہیوی ویٹ لیز لیتی ہیں جیسا کہ ڈھانچہ بھاری درخواستیں اور وہی [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`) استعمال کرتی ہیں۔ دسیوں ایک ساتھ طویل SSE کلائنٹس (آپریٹرز کو اکثر 40-50 کی ضرورت ہوتی ہے) a** میموری بجٹ** سوال — سائز ہیپ + primary/headroom سلاٹس + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — مشکل "زیادہ سے زیادہ 2" مصنوعات کی حد نہیں ہے۔ ایک دباؤ والا ڈھیر اب بھی دوبارہ قابل کوشش `503` کے ساتھ بہہ جاتا ہے لہذا #7849 واپس نہیں آتا ہے۔

کو** ڈھیروں کو ضرب دیں** (آزاد V8 پرانی جگہیں)** آج** :

| کرو                                                                                                                                    | مت کرو                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| دوڑو** ن containers/pods** ، ہر ایک اس کے ساتھ** اپنے** `DATA_DIR` /حجم                                                                | ایک SQLite فائل کے خلاف `replicas > 1` سیٹ کریں۔           |
| ڈھیر / inflight-byte بجٹ سے بھاری ان فلائٹ + صحت مند ہیڈ روم کا سائز؛ 1–2 قدامت پسند #7849 ڈیفالٹ ہے، مشکل پروڈکٹ زیادہ سے زیادہ نہیں۔ | ایک عمل کو 8 × RAM اور ایک غیر محدود گنتی کیپ دیں۔         |
| اختیاری: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` کے لیے** مشترکہ کوٹہ کاؤنٹرز**                                           | Redis کے ساتھ مشترکہ SQLite — جیسا سلوک کریں ایسا نہیں ہے۔ |
| ہر ایک مثال میں فراہم کنندہ کے راز کی نقل تیار کریں (یا تقسیم شدہ ڈیش بورڈز کو قبول کریں)                                              | تمام مثالوں میں ایک ڈیش بورڈ / ایک کال لاگ کی توقع کریں۔   |
| کسی بھی لوڈ بیلنسر کے ساتھ سامنے؛ API کلید یا سیشن کی طرف سے چپچپا کافی ہے                                                             | ایک وینڈر مخصوص سائز سے آگاہ مڈل ویئر کی ضرورت ہے۔         |

سیشن ٹو اکاؤنٹ وابستگی کو Redis کے ذریعے بھی شیئر کیا جا سکتا ہے : ہر عمل پر `OMNIROUTE_SESSION_AFFINITY_STORE=redis` اور `REDIS_URL` سیٹ کریں، اسی `REDIS_KEY_PREFIX` اور مثبت `sessionAffinityTtlMs` سیٹنگ کے ساتھ۔ پن ہر عمل کے اہل مقامی کنکشن کے لیے ہیش شدہ استعمال کے اکاؤنٹ کی شناخت کو حل کرتے ہیں، اس لیے مماثل شناختی میٹا ڈیٹا والے OAuth اکاؤنٹس کو مماثل کنکشن IDs کی ضرورت نہیں ہے۔ معلوم اکاؤنٹ کی شناخت پن ریزولوشن اور محافظ بے دخلی میں متضاد مقامی IDs پر فوقیت رکھتی ہے۔ بغیر شناخت کے ریکارڈ (یا شناخت کے بغیر بے دخلی کرنے والے) میراثی ID گارڈ کو برقرار رکھتے ہیں۔ مستحکم استعمال کی شناخت کے بغیر اکاؤنٹس کو اب بھی مماثل IDs کی ضرورت ہے۔ Redis غلطیاں یا 100 ms سے زیادہ کالیں مقامی SQLite میں واپس آتی ہیں۔ ہر Redis affinity سٹور بقایا آپریشنز کو 8 تک محدود کرتا ہے، مکمل ہونے پر فوری طور پر Redis نظرانداز کرتا ہے، اور سلاٹ صرف اس وقت جاری کرتا ہے جب بنیادی کام ختم ہو جائے، نہ کہ کالر کی آخری تاریخ پر۔ Redis بندش کے دوران کوئی مشترکہ سچائی نہیں ہے: ہر ایک مثال اس کی اپنی مقامی وابستگی پر واپس آتی ہے، سیشن فی مثال میں ایک بار دوبارہ پن کر سکتے ہیں، اور مثالیں مختلف ہو سکتی ہیں۔ جب یہ ٹھیک ہو جاتا ہے تو Redis کے ذریعے چپچپا دوبارہ تبدیل ہو جاتا ہے۔ ٹائم آؤٹ انتظار کا پابند ہے، نہ کہ بھیجے گئے EVAL، جو فال بیک کے بعد اتر سکتا ہے۔ روٹنگ رائٹنگز روٹنگ کے فیصلے کے ذریعہ مشاہدہ کی گئی عین قدر کا موازنہ کرتی ہیں، نہ کہ کسی تازہ میوٹیشن ٹائم کو پڑھا جاتا ہے۔ مشاہدہ شدہ مس یا SQLite فال بیک مشاہدہ کا موازنہ غیر حاضر Redis کلید کے طور پر کیا جاتا ہے۔ متروک پنوں کو ایک CAS میں تبدیل کیا جاتا ہے، لہذا دیر سے کمانڈ کسی نئے، مختلف پن کو تبدیل یا حذف نہیں کر سکتی۔ Redis ریڈز جوہری طور پر قدر واپس کرتا ہے اور باقی سرور TTL؛ مثبت PTTL (یا ایکسپائری نہیں) زندہ دلی کا تعین کرتا ہے، مصنف کا JSON ٹائم اسٹیمپ یا ریڈر کی گھڑی نہیں۔ مقامی سنیپ شاٹس کا نقشہ جو کہ مقامی ڈیڈ لائن تک TTL باقی ہے؛ موجودہ JSON کیز پڑھنے کے قابل رہتی ہیں اور ان کی خام بائٹس CAS کے لیے برقرار رہتی ہیں۔ Redis سچائی کا واحد ذریعہ ہے جبکہ یہ جواب دیتا ہے۔ تصدیق شدہ مشترکہ اپسرٹس، ٹچز اور ڈیلیٹ مقامی اندراج کو ہٹا دیتے ہیں، اسے کبھی بھی انسٹال یا ریفریش نہ کریں۔ Redis پاتھ پر SQLite میں Redis غلطیوں، ٹائم آؤٹس یا ایڈمیشن سیچوریشن سے صرف اس مثال کے اپنے فال بیک فیصلے ہوتے ہیں، جو پہلے کی طرح TTL کے پابند ہیں۔ بعد کی بندش پر گمشدہ مقامی پن کی قیمت ایک تازہ انتخاب (ایک پرامپٹ کیش مس) ہے، غلط یا بے دخل شدہ اکاؤنٹ نہیں۔ مسترد شدہ اپسرٹس مشترکہ فاتح اور اس کے بقیہ TTL جوہری طور پر واپس کرتے ہیں: عام انتخاب میپ شدہ مقامی ڈیڈ لائن کی دوبارہ جانچ پڑتال کرتا ہے اور ایک اب بھی زندہ رہنے کے اہل فاتح کا استعمال کرتا ہے، استعمال کو چھوتا ہے اور اس اکاؤنٹ کے لیے کسی اور مشترکہ تحریر کے بغیر لاگ ان ہوتا ہے۔ اگر یہ دستیاب نہیں ہے تو، انتخاب مقامی امیدوار کو برقرار رکھتا ہے، مشترکہ پن کو بغیر کسی تبدیلی کے چھوڑ دیتا ہے اور ایک ڈیبگ پیغام کو خارج کرتا ہے۔ مسترد شدہ CAS SQLite نہیں لکھتا؛ Redis غلطیاں، ٹائم آؤٹ یا داخلہ سنترپتی اس کی بجائے موجودہ مقامی آپریشن کو لاگو کریں۔ اگر بھیجے گئے اتپریورتن کا جواب ٹائم آؤٹ (قبول، مسترد یا غلطی) کے بعد آتا ہے، تو ایک ہم وقت ساز عین مطابق سیریلائزڈ ویلیو کا موازنہ اور ڈیلیٹ صرف بائٹ ایک جیسی ٹائم آؤٹ فال بیک قطار کو ہٹاتا ہے۔ اس موازنہ اور حذف کے درمیان کوئی انتظار نہیں ہے۔ ایک نئی بندش تحریر محفوظ ہے۔ محافظ بے دخلی ناکام اکاؤنٹ کے اپنے مقامی پن کو Redis ڈاؤن کے ساتھ ہٹاتا ہے، اور مشترکہ بے دخلی کی تصدیق کے بعد اسے دوبارہ صاف کرتا ہے۔ پہلے کے زیر التواء مشترکہ جوابات بے دخل شدہ مقامی پن کو بحال نہیں کرسکتے ہیں کیونکہ مشترکہ کامیابیاں کبھی SQLite نہیں لکھتی ہیں۔ بعد میں بندش کا فال بیک ایک اکاؤنٹ کو دوبارہ بنا سکتا ہے۔ بعد میں قبول شدہ مشترکہ تحریر صرف Redis میں موجود ہے۔ Redis misses مقامی فال بیک ریاست سے مشورہ نہ کریں۔ ڈرائیور کے بند ہونے کے ساتھ، نئے منتخب کردہ پنوں نے میراثی چار فیلڈ SQLite JSON شکل برقرار رکھی ہے۔ صرف Redis روٹنگ ہیشڈ اکاؤنٹ کی شناخت کو شامل کرتی ہے۔ پہلے سے تیار شدہ پنوں کو ان کی میعاد ختم ہونے کی حد پر دوبارہ چیک کیا جاتا ہے۔ Redis نان لیز سلیکشن اسٹور کو دوبارہ پڑھتا ہے، لیکن ہم وقت ساز لیز پلاننگ اب بھی پریفچ اور پلاننگ (ایک قبول شدہ بہترین کوشش ونڈو) کے درمیان بے دخل کردہ پن کا استعمال کر سکتی ہے۔ لیز کمٹ ایک پائیدار دعوے کے بعد اکاؤنٹس کو تبدیل نہیں کر سکتا: مسترد ہونے پر یہ دعویٰ کردہ امیدوار کو صرف اس درخواست کے لیے رکھتا ہے اور مشترکہ فاتح کو اچھوت چھوڑ دیتا ہے، اس لیے تمام صورتوں میں معاہدہ اس راستے پر پابند ہے۔ باقی ٹیبل اب بھی لاگو ہوتا ہے: اس میں کومبو سیشن کی چپچپاگی، مقامی Codex ٹرن پن، اکاؤنٹ کے سیمفورس، لاک آؤٹ، خرچ کی حد، کنفیگریشن یا کال لاگز کا اشتراک نہیں ہوتا ہے۔

ہارڈ ویئر: فی مثال کنکرنٹ لانگ `/v1/responses` a ہے۔** میموری بجٹ** سوال (ہیپ + inflight-byte / #10110)۔ `N` independent `DATA_DIR` s اب بھی ملٹی پلائی ہیپس: میزبان RAM `N × cgroup` کا احاطہ کرنا چاہیے، "N = 8 کے ساتھ ایک 16 Gi pod" نہیں۔ ایک SQLite فائل پر کبھی `replicas > 1` نہ کریں۔

خاکہ تحریر کریں (دو ہیپس، دو جلدیں — نہیں `deploy.replicas: 2`):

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

عمل میں ہونے والی کثافت ( HTTP الگ تھلگ سے کمپریشن) [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) ہے۔ مشترکہ پائیدار حالت پر ایک منطقی کلسٹر ہے [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) ۔

## Gemini Docker کے اندر علاقائی غلطیاں

Google AI اسٹوڈیو / Gemini API HTTP 400 کو FAILED_PRECONDITION اور `User location is not supported for the API use.` کے ساتھ واپس کر سکتا ہے میزبان پر ایک کامیاب درخواست یہ ثابت نہیں کرتی ہے کہ کنٹینر وہی باہر جانے والا راستہ استعمال کرتا ہے۔ DNS آرڈرنگ، IPv4/IPv6 کنیکٹیویٹی، VPN روٹنگ اور کنفیگرڈ پراکسی مختلف ہو سکتے ہیں۔ [Google کے تعاون یافتہ علاقوں](https://ai.google.dev/gemini-api/docs/available-regions) کے ساتھ ساتھ اصل کنکشن روٹ کو بھی چیک کریں۔ یہ غلطی صرف ایک خراب API کلید کی شناخت نہیں کرتی ہے۔

### کنکشن کے لیے مخصوص پراکسی کو ترجیح دیں۔

متاثرہ Gemini کنکشن کے لیے OmniRoute کی [فی کنکشن پراکسی کنفیگریشن](../ops/PROXY_GUIDE.md#4-level-proxy-system) استعمال کریں، پھر دہرائیں** ٹیسٹ کنکشن** اور اسی ماڈل کے ساتھ ایک چھوٹی سی درخواست۔ یہ روٹنگ کی تبدیلی کو اس کنکشن تک محدود رکھتا ہے۔ تصدیق کریں کہ پراکسی کنٹینر سے قابل رسائی ہے، اور کنکشن واقعی اسے منتخب کرتا ہے۔ راستے کو تبدیل کرنا اپ اسٹریم علاقائی اہلیت کی ضمانت نہیں دیتا ہے۔

### میزبان اور کنٹینر نیٹ ورکنگ کا موازنہ کریں۔

تصدیق شدہ نتائج کا موازنہ کرتے وقت کلید، ماڈل اور درخواست کو یکساں رکھیں۔ کبھی بھی اسناد، پراکسی پاس ورڈز یا مکمل اجازت کے ہیڈر کو کسی مسئلے میں چسپاں نہ کریں۔ پہلے معائنہ کریں کہ OS ریزولور کن خاندانوں کو ایڈریس پیش کرتا ہے، اسی کمانڈ کو میزبان پر اور کنٹینر کے اندر استعمال کرتے ہوئے:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

`omniroute` اس سروس سے تبدیل کریں جو آپ چلاتے ہیں (مثال کے طور پر، `omniroute-web`)۔ یہ کمانڈز فیملیز کو بغیر اسناد یا IP ایڈریس کے پرنٹ کرتی ہیں۔ لوٹا ہوا `6` صرف IPv6 DNS نتیجہ دکھاتا ہے: ایسا ہوتا ہے۔** نہیں** قابل استعمال IPv6 روٹ یا API رسائی ثابت کریں۔ جہاں `curl` انسٹال ہے، دونوں ماحول میں `curl -4 -I https://generativelanguage.googleapis.com` `curl -6 -I https://generativelanguage.googleapis.com` کے ساتھ موازنہ کریں۔ ایک HTTP جواب اس تحقیقات کے لیے رابطے کو ثابت کرتا ہے، چاہے یہ ایک غیر تصدیق شدہ غلطی ہو۔ صرف تصدیق شدہ ماڈل کی درخواست Gemini اہلیت کی جانچ کرتی ہے۔

### میزبان سطح کا متبادل: ورکنگ IPv6 اور حل کرنے والی پالیسی

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) کے رپورٹر نے کنٹینر IPv6 کو فعال کرکے اور glibc ایڈریس سلیکشن کو تبدیل کرکے اپنے ماحول میں رسائی بحال کی۔ اسے ماحول کے لیے مخصوص متبادل کے طور پر دیکھیں۔ حل کرنے والے کی ترجیحات کو ایڈجسٹ کرنے سے پہلے ورکنگ ہوسٹ IPv6، کنٹینر egress/routing اور فائر وال کے اصولوں کی تصدیق کریں۔ ایک نجی ULA ایڈریس بذات خود عوامی IPv6 رابطہ قائم نہیں کرتا ہے۔

کمپوز کے پہلے سے طے شدہ نیٹ ورک سے منسلک خدمات کے لیے، یہ ٹکڑا اس نیٹ ورک پر IPv6 فعال کرتا ہے۔ اپنی بقیہ سروس، پورٹس، حجم اور کنفیگریشن کو برقرار رکھیں:

```yaml
networks:
  default:
    enable_ipv6: true
```

ایک نامزد نیٹ ورک کے لیے، اسے نیٹ ورک پر فعال کریں جو سروس اصل میں شامل ہوتی ہے۔ Docker ULA سب نیٹ مختص کر سکتا ہے۔ ایک واضح، غیر اوورلیپنگ سب نیٹ صرف اس وقت منتخب کریں جب آپ کے نیٹ ورک کو اس کی ضرورت ہو۔ [Docker IPv6 نیٹ ورکنگ](https://docs.docker.com/engine/daemon/ipv6/) اور [کمپوز نیٹ ورک کے اختیارات](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) دیکھیں۔

پر a** glibc پر مبنی تصویر** ، `/etc/gai.conf` ایڈریس کا انتخاب تبدیل کر سکتا ہے۔ موجودہ ذخیرہ ڈاکر فائل ڈیبیان کا استعمال کرتا ہے۔ اپنی مرضی کے مطابق مسل پر مبنی تصاویر اس طریقہ کار کا اشتراک نہیں کرتی ہیں۔ رپورٹ کردہ ایڈجسٹمنٹ ULA لیبل کو `label fc00::/7 6` سے `label fc00::/7 1` میں تبدیل کر دیتی ہے۔ تصویر کے مکمل پالیسی ٹیبل سے شروع کریں اور اس کے دیگر اندراجات کو محفوظ کریں: `label` یا `precedence` اندراج شامل کرنے سے پہلے سے طے شدہ ٹیبل کی جگہ آجاتی ہے، اس لیے صرف تبدیل شدہ لائن پر مشتمل فائل ناکافی ہے۔ [glibc کنفیگریشن کا حوالہ](https://github.com/bminor/glibc/blob/master/posix/gai.conf) ان الفاظ کی دستاویز کرتا ہے۔ `/etc/gai.conf` پر صرف پڑھنے کے لیے نظرثانی شدہ فائل کو بائنڈ ماؤنٹ کریں اور اسے لاگو کرنے کے لیے سروس کو دوبارہ بنائیں۔

یہ OS ایڈریس کے انتخاب کو تبدیل کرتا ہے۔** اس کنٹینر میں تمام آؤٹ باؤنڈ ٹریفک** . یہ ہر ایپلیکیشن کو IPv6 انتخاب کرنے پر مجبور نہیں کرتا: نوڈ کا DNS آرڈر اور کنکشن کا انتخاب بھی اہمیت رکھتا ہے۔ خاص طور پر، `--dns-result-order=ipv4first` IPv4 ترجیح دیتا ہے اور یہ IPv4-only ناکامی کا علاج نہیں ہے۔ [Node DNS آرڈرنگ](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder) دیکھیں۔

میزبان کی سطح کی کسی بھی تبدیلی کے بعد Gemini اور اپنے دوسرے فراہم کنندگان کی دوبارہ جانچ کریں۔ رول بیک کرنے کے لیے، اپنی مرضی کے مطابق `gai.conf` ماؤنٹ کو ہٹائیں، نیٹ ورک کی پچھلی ترتیب کو بحال کریں اور بحالی ونڈو کے دوران متاثرہ service/network دوبارہ بنائیں۔ نیٹ ورک کو دوبارہ بنانا اس سے منسلک دوسرے کنٹینرز میں خلل ڈال سکتا ہے۔ مستقل ڈیٹا والیوم کو حذف نہ کریں۔

## اہم نوٹس

- **SQLite WAL موڈ:** `docker stop` کو مکمل ہونے دیا جانا چاہیے تاکہ OmniRoute تازہ ترین تبدیلیوں کو واپس `storage.sqlite` میں چیک پوائنٹ کر سکے۔ شامل کردہ Compose فائلیں پہلے ہی 40s کا اسٹاپ گریس پیریڈ مقرر کرتی ہیں۔ اگر آپ امیج کو براہِ راست چلاتے ہیں تو `--stop-timeout 40` برقرار رکھیں۔
- **`DISABLE_SQLITE_AUTO_BACKUP`:** اگر معمول کے/لکھنے سے پہلے کے بیک اپس کا انتظام بیرونی طور پر کیا جاتا ہے تو اسے `true` پر سیٹ کریں۔ موجودہ ڈیٹابیس کی مائیگریشنز کے لیے اب بھی ان کا اپنا پائیدار حفاظتی اسنیپ شاٹ اور بڑے پیمانے کی مائیگریشن کا حفاظتی کنٹرول درکار ہے۔
- **ڈیٹا کا برقرار رہنا:** کنٹینر کے دوبارہ شروع ہونے کے بعد بھی اپنے ڈیٹابیس، کلیدوں اور کنفیگریشنز کو برقرار رکھنے کے لیے ہمیشہ `/app/data` پر ایک والیوم ماؤنٹ کریں۔
- **پورٹ کی کنفیگریشن:** ڈیفالٹ `20128` پورٹ کو تبدیل کرنے کے لیے `PORT` انوائرمنٹ ویری ایبل کو اوور رائیڈ کریں۔

## مزید دیکھیں

- [VM تعیناتی گائیڈ](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare سیٹ اپ
- [Fly.io تعیناتی گائیڈ](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Fly.io پر تعینات کریں
- [انوائرمنٹ کنفیگریشن](../reference/ENVIRONMENT.md) — `.env` کا مکمل حوالہ
