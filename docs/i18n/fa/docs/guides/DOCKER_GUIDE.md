# 🐳 Docker Guide — OmniRoute (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> مرجع کامل استقرار Docker. برای شروع سریع، به [بخش Docker در README](../README.md#-docker) مراجعه کنید.

## فهرست مطالب

- [اجرای سریع](#quick-run)
- [با فایل محیطی](#with-environment-file)
- [Docker آهنگسازی](#docker-compose)
- [نمایه های موجود](#available-profiles)
- [سخت شدن ظرف](#container-hardening)
- [پیکربندی ابزار CLI میزبان زمانی که OmniRoute در Docker اجرا می شود](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis سایدکار](#redis-sidecar)
- [Qdrant سایدکار](#qdrant-sidecar)
- [تولید آهنگسازی](#production-compose)
- [مراحل Dockerfile](#dockerfile-stages)
- [متغیرهای محیطی بحرانی](#critical-environment-variables)
- [Docker Compose with Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [تونل سریع Cloudflare](#cloudflare-quick-tunnel)
- [برچسب های تصویر](#image-tags)
- [به روز رسانی داشبورد در Docker](#dashboard-updates-in-docker)
- [در دسترس بودن: پیشفرض SQLite یک کپی است](#availability-default-sqlite-is-single-replica)
- [خطاهای منطقه ای Gemini در داخل Docker](#gemini-regional-errors-inside-docker)
- [نکات مهم](#important-notes)

---

## اجرای سریع

> **میزبانی خود در یک دستور؟** [راهنمای میزبانی خود](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (تصویر منتشر شده + Redis، فقط با حلقه برگشتی، بدون انتخاب نمایه) را ببینید. Quick Run زیر مسیر تک کانتینری برای کاربرانی است که قبلا Redis در جاهای دیگر اجرا کرده اند.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## با فایل محیطی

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
# پروفایل پایه (بدون ابزارهای CLI)
docker compose --profile base up -d

# پروفایل CLI (با Claude Code، Codex و OpenClaw داخلی)
docker compose --profile cli up -d

# پروفایل میزبان (در درجه اول برای Linux؛ باینریهای CLI میزبان را بهصورت فقطخواندنی mount میکند)
docker compose --profile host up -d

# پروفایل وب (Chromium/Playwright برای ارائهدهندگان مبتنی بر نشست وب)
docker compose --profile web up -d

# ترکیب CLI و سرویس جانبی CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## پروفایلهای موجود

OmniRoute برای الگوهای اصلی استقرار، پروفایلهای Compose ارائه میکند. پروفایلی را انتخاب کنید که با محیط شما مطابقت دارد.

| پروفایل         | سرویس            | زمان استفاده                                                                                                                                                  | فرمان                                        |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (پیشفرض) | `omniroute-base` | سرور بدون رابط گرافیکی / محیط اجرای حداقلی، بدون CLIهای ارائهدهندگان                                                                                          | `docker compose --profile base up -d`        |
| `cli`           | `omniroute-cli`  | گردشکارهای عاملی که `omniroute providers/setup/doctor` و CLIهای همراه (Codex، Claude Code، Droid، OpenClaw) را فراخوانی میکنند                                | `docker compose --profile cli up -d`         |
| `host`          | `omniroute-host` | میزبانهای Linux که میخواهند با mount کردن فقطخواندنی `~/.local/bin`، `~/.codex`، `~/.claude` و غیره، دسترسی مشابه `network_mode` به CLIهای میزبان داشته باشند | `docker compose --profile host up -d`        |
| `cliproxyapi`   | `cliproxyapi`    | اجرای سرویس جانبی [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) روی پورت `8317` برای پروکسیکردن CLI بالادستی                                    | `docker compose --profile cliproxyapi up -d` |
| `web`           | `omniroute-web`  | ارائهدهندگان نشست وب که به مرورگر نیاز دارند: `gemini-web`، `claude-web`، `claude-turnstile` (ساخت `runner-web`، شامل Chromium)                               | `docker compose --profile web up -d`         |

> میتوان چندین پروفایل را با هم ترکیب کرد: `docker compose --profile cli --profile cliproxyapi up -d`.

## سخت شدن ظرف

سرویسهای برنامه `base`، `web`، `cli` و `host` در `docker-compose.yml` `cap_drop: [ALL]` و گزینه امنیتی `no-new-privileges:true` استفاده میکنند. تصویر به عنوان کاربر غیر ریشه `node` اجرا می شود و در پورت های بالا گوش می دهد، بنابراین نیازی به قابلیت Linux ندارد. گزینه امنیتی مانع از به دست آوردن امتیازات فرآیندها از طریق باینری های setuid می شود.

فقط نمایه `cli` سوکت Docker را برای بهروزرسانی خودکار نصب میکند. [دریچه Escape را ببینید: CLIs خود کانتینر را برای پیامدهای امنیتی پیکربندی کنید](#escape-hatch-configure-the-containers-own-clis-use-sparingly).

فایل سیستم ریشه به طور پیش فرض قابل نوشتن باقی می ماند. نمایه `cli` پیکربندی CLI و حافظه پنهان را در فهرست اصلی کانتینر مینویسد، نمایه `web` وضعیت جلسه Chromium را ذخیره میکند و زمان اجرا Next.js میتواند حافظههای پنهان را خارج از `/app/data` بنویسد.

برای امتحان یک سیستم فایل روت فقط خواندنی با نمایه `base` ، آن را به عنوان `docker-compose.override.yml` در کنار `docker-compose.yml` ذخیره کنید. نوشتن، لغو را به طور خودکار می خواند.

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

mount `/app/data` موجود قابل نوشتن باقی می ماند. قبل از استفاده از این لغو در تولید، حجم کاری خود را آزمایش کنید، زیرا ممکن است نیاز به نوشتن در مسیرهای دیگر داشته باشد.

## پیکربندی ابزار CLI میزبان زمانی که OmniRoute در Docker اجرا می شود

`omniroute setup-codex`، `setup-claude`، `config set <tool>` و داشبورد** ذخیره تنظیمات** دکمه نوشتن همه فایل ها مانند `~/.codex/*.config.toml`. این مسیرها فقط به معنای چیزی در ماشینی هستند که در آن CLI در واقع اجرا می شود. آنها را در داخل ظرف اجرا کنید و نوشتن در خانه خود ظرف قرار می گیرد (`/home/node` — تصویر `USER node` اجرا می شود)، جایی که هیچ میزبان CLI آن را نمی خواند و در لحظه ای که ظرف دوباره ایجاد می شود دور انداخته می شود.

OmniRoute این را تشخیص میدهد و به جای گزارش موفقیتی که نمیتوانید از آن استفاده کنید، نوشتن را با دستورالعملها رد میکند: CLI از `2` خارج میشود و API `422` با `containerEphemeralTarget: true` پاسخ میدهد.

### توصیه می شود: CLI را روی هاست اجرا کنید، OmniRoute در Docker اجرا کنید

ظرف خدمت API; CLI ابزار میزبان شما را پیکربندی می کند.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

هنگامی که Codex، Claude Code، Cursor یا موارد مشابه در لپتاپ — اجرا میشوند، این انتخاب مناسبی است که راهاندازی معمولی است.

### گزینه دیگر: پیوندهای متصل به پیکربندی میزبان (پروفایل `host` )

اگر میخواهید خود کانتینر پیکربندی میزبان شما را بنویسد، دایرکتوریها را در آن mount کرده و `CLI_CONFIG_HOME` در ریشه mount قرار دهید. نمایه `host` قبلاً این کار را انجام می دهد:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

یک bind mount چیزی است که مسیر را قابل اعتماد میکند: OmniRoute `/proc/self/mountinfo` میخواند و اجازه میدهد در مسیرهای نصبشده (و به دایرکتوریهایی که فرزندان آنها mount هستند، که دقیقاً شکل `/host-home` بالا هستند) بنویسد، در حالی که هنوز از راههای نصب نشده امتناع میکند.

### دریچه فرار: CLIs خود کانتینر را پیکربندی کنید (به مقدار کم استفاده کنید)

هنگامی که CLIs واقعاً در داخل ظرف (نمایه `cli` ) زندگی می کند، نوشتن عمدی است. `--allow-container-write` به هر دستور `setup-*` منتقل کنید یا `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` برای سرور تنظیم کنید. نوشتن با یک هشدار ادامه مییابد که از کانتینر جان سالم به در نخواهد برد.

> **هشدار امنیتی — `cli` مشخصات + `docker.sock` mount.** نمایه `cli` `/var/run/docker.sock` را متصل میکند، بنابراین بهروزرسانی خودکار درون کانتینر میتواند پشته را از شبح میزبان دوباره ایجاد کند (کاوشگر `src/lib/system/autoUpdate.ts` برای آن سوکت و از مسیر Docker در صورت عدم وجود آن رد میشود). آن سوکت است** یک مرز اعتماد ریشه میزبان** : هر چیزی که بتواند به آن برسد، دیمون Docker میزبان را بهعنوان root — هدایت میکند که میتواند هر محفظه روی میزبان را ایجاد، بازرسی، متوقف و حذف کند. پیامدها:
>
> 1. **هرگز پورت پروفایل `cli` را در معرض شبکه قرار ندهید.** آن را در `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) منتشر کنید — یک نمایه `cli` قابل دسترسی با LAN، هر RCE در سطح داشبورد را به سازش کامل میزبان تبدیل میکند. 2.** هیچ دایرکتوری میزبان اضافی را به نمایه `cli` متصل نکنید.** سوکت Docker به علاوه هر مانت دیگر به کانتینر read/write کامل را به پیکربندی سیستم فایل و میزبان شما میدهد. اگر برای دیدن یک پروژه به ابزاری نیاز دارید، آن را به صورت محلی با CLI باینری — اجرا کنید و آن را در ظرف `cli` نصب نکنید.
>
> اگر به بهروزرسانی خودکار درون کانتینر نیاز ندارید، نمایه `cli` را خاموش بگذارید (`COMPOSE_PROFILES=core,redis` یا کوتاهتر). پروفیل های دیگر سوکت Docker را سوار نمی کنند.
>
> برای مدل تهدید مرتبط در اطراف MITM `docs/security/MITM-TPROXY-DECRYPT.md` (git؛ به `/docs` کامپایل نشده) و برای زنجیره منشأ دودویی `codex`/`claude-code`/`droid`/`openclaw` `docs/security/SUPPLY_CHAIN.md` مراجعه کنید.

## سایدکار Redis

OmniRoute برای پشتیبانی از محدودکنندهٔ نرخ توزیعشده و کش اشتراکی به Redis متکی است. سرویس `redis` **همیشه** در `docker-compose.yml` تعریف شده است (هیچ محدودیت پروفایلی ندارد) و همراه با هر پروفایل دیگری اجرا میشود.

| جزئیات                   | مقدار                                        |
| ------------------------ | -------------------------------------------- |
| ایمیج                    | `redis:7-alpine`                             |
| نام کانتینر              | `omniroute-redis`                            |
| پورت داخلی               | `6379`                                       |
| پورت میزبان (قابل تغییر) | `REDIS_PORT` (مقدار پیشفرض `6379`)           |
| رابط میزبان (قابل تغییر) | `REDIS_BIND_HOST` (مقدار پیشفرض `127.0.0.1`) |
| والیوم                   | `omniroute-redis-data` → `/data`             |
| بررسی سلامت              | `redis-cli ping` (با فاصلهٔ زمانی 10 ثانیه)   |

متغیرهای محیطی مرتبط:

- `REDIS_URL` — رشتهٔ اتصال تزریقشده به برنامه (بهطور پیشفرض `redis://redis:6379`).
- `REDIS_PORT` — نگاشت پورت سمت میزبان برای کانتینر Redis.
- `REDIS_BIND_HOST` — رابط میزبانی که پورت روی آن منتشر میشود. مقدار پیشفرض `127.0.0.1` است.

> **دلیل استفادهٔ پیشفرض از رابط loopback:** سایدکار بدون `requirepass` اجرا میشود و کانتینرهای
> برنامه از طریق شبکهٔ compose به آن دسترسی دارند (`redis:6379`) — پورت منتشرشده فقط برای
> ابزارهای سمت میزبان (`redis-cli` و اجرای محلی `npm run dev`) در نظر گرفته شده است. انتشار روی
> `0.0.0.0` یک Redis بدون احراز هویت را در معرض دسترسی تمام میزبانهای شبکهٔ LAN شما قرار میدهد. اگر
> `REDIS_BIND_HOST=0.0.0.0` را تنظیم میکنید، `--requirepass` را نیز به `command:` سرویس اضافه کنید.

**غیرفعالکردن Redis** توصیه نمیشود (محدودکنندهٔ نرخ به حالت جایگزین درونحافظهای تنزل پیدا میکند). اگر ناچار به این کار هستید، بلوک سرویس `redis:` را در `docker-compose.yml` حذف/کامنت کنید یا مقیاس آن را به صفر کاهش دهید:

```bash
docker compose up -d --scale redis=0
```

## Qdrant سایدکار

نمایه `memory` Qdrant به عنوان یک ذخیره بردار اختیاری اجرا می کند. برای اطلاع از زمان استفاده از آن به [سیستم حافظه](../frameworks/MEMORY.md) مراجعه کنید.

نصب جدید نیازی به مرحله اضافی ندارد: `docker compose --profile memory up -d` یک حجم خالی ایجاد می کند.

### ارتقاء حجم Qdrant موجود

Qdrant از رد شدن از نسخههای فرعی در یک گره پشتیبانی نمیکند: هر شروع فضای ذخیرهسازی را از مینور قبلی منتقل میکند. شروع تصویر فعلی در یک حجم قدیمی تر می تواند در راه اندازی با `Failed to read segment state` متوقف شود. قبل از شروع فایل نوشتن جدید، حجم `omniroute-qdrant-data` را از آخرین پچ هر مینور عبور دهید.

1. سایدکار را متوقف کنید و یک کپی از حجم را در فهرست فعلی ذخیره کنید:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. هر نسخه را یکبار به ترتیب شروع کنید. حلقه در اولین نسخه ای که شروع نمی شود یا آماده نمی شود متوقف می شود:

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

3. دوباره راه اندازی کنید: `docker compose --profile memory up -d`.

از نسخههایی که حجم شما قبلاً اجرا شده است صرفنظر کنید. OmniRoute نسخه 3.8.55 و نسخه قبلی Qdrant نسخه 1.12.4 و نسخه 3.8.56 نسخه 1.17.1 ارسال شد. حلقه از v1.17.1 شروع می شود زیرا فضای ذخیره سازی نوشته شده توسط v1.12.4 را باز می کند.

اگر مرحله ای ناموفق بود، محفظه `qdrant-upgrade` را بردارید و قبل از اینکه دوباره امتحان کنید، `qdrant-storage.tgz` به حجم بازگردانید. OmniRoute در عین حال به کار خود ادامه میدهد: زمانی که Qdrant غیرقابل دسترسی باشد، بازیابی به فروشگاه محلی بازمیگردد.

## تولید آهنگسازی

برای یک عکس فوری تولید ایزوله که در کنار dev اجرا می شود، `docker-compose.prod.yml` استفاده کنید.

| جزئیات               | ارزش                                                                            |
| -------------------- | ------------------------------------------------------------------------------- |
| فایل                 | `docker-compose.prod.yml`                                                       |
| پورت پیش فرض داشبورد | `PROD_DASHBOARD_PORT=20130` (نگاشت به `${DASHBOARD_PORT:-20128}` داخلی)         |
| پورت پیش فرض API     | `PROD_API_PORT=20131`                                                           |
| تصویر                | `omniroute:prod` (ساخته شده از هدف `runner-cli` )                               |
| ظرف Redis            | `omniroute-redis-prod` (`redis:8.8.6`، جلد اختصاصی `redis-prod-data` )          |
| حجم داده ها          | `omniroute-prod-data` (نامگذاری شده، در طول بازسازی ها ادامه داشت)              |
| بررسی های سلامت      | `node healthcheck.mjs` + `redis-cli ping`، با `depends_on` دردار بر Redis سلامت |

نحوه استفاده:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

پشته پرود به موازات برنامه توسعه (نام کانتینرها، پورتها و حجمهای مختلف) اجرا میشود، بنابراین میتوانید تا زمانی که تولید ادامه دارد، به صورت محلی به تکرار ادامه دهید.

## مراحل Dockerfile

مخزن یک Dockerfile چند مرحله ای (`Dockerfile`) را ارسال می کند. چهار مرحله در معرض. `target` مناسب را برای مورد استفاده خود انتخاب کنید.

| مرحله         | تصویر پایه            | هدف                                                                                                                                                                                                                                                                                                                    |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | deps (`npm ci --legacy-peer-deps`) را نصب می کند و `npm run build` را اجرا می کند (Turbopack به طور پیش فرض — به منابع زمان ساخت در زیر مراجعه کنید)                                                                                                                                                                   |
| `runner-base` | `node:26-trixie-slim` | زمان اجرای تولید با خروجی مستقل Next.js.** هیچ ارائه دهنده CLIs همراه نیست.**                                                                                                                                                                                                                                          |
| `runner-cli`  | `runner-base`         | `git`, `docker.io`, `docker-compose` و CLIs جهانی را اضافه می کند : `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** این را برای گردش کار عاملی انتخاب کنید.**                                                                                                                                     |
| `runner-web`  | `runner-base`         | Playwright + یک مرورگر Chromium (`--with-deps`) را برای ارائه دهندگان جلسات وب اضافه می کند: `gemini-web`، `claude-web`، `claude-turnstile`.** وقتی از آن ارائه دهندگان استفاده می کنید، این را انتخاب کنید** — تصویر ساده در زمان درخواست بدون آن از کار می افتد (به یادداشت `-web` در کانال های انتشار مراجعه کنید). |

یک هدف خاص را به صورت دستی بسازید:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### نوع سخت شده (DHI).

`Dockerfile.hardened` یک تصویر انتخابی برای استقرار فقط پروکسی است. این برنامه برنامه OmniRoute را از یک تصویر `runner-base` در زمان اجرا گره Docker Hardened Images (DHI) با پین شده کپی می کند و به صورت UID/GID `1000:1000` اجرا می شود. این نوع هنوز هیچ برچسب منتشر شده ای ندارد. پس از ورود به `dhi.io` آن را به صورت محلی بسازید.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

زمان اجرا بدون پوسته، npm، libsecret یا ارائهدهنده همراه CLIs ارسال میشود. ویژگیهایی که آن CLIs را راهاندازی میکنند، سرویسهای جاسازی شده را از طریق npm نصب میکنند، زنجیره کلید Linux را از طریق libsecret میخوانند، یا دستورات را از طریق `sh` اجرا میکنند، در دسترس نیستند. برای به روز رسانی تصویر، از هاست دوباره بسازید و مجدداً نصب کنید. داشبورد نمی تواند آن را در جای خود به روز کند. تصویر `check-permissions.sh` رد میکند، بنابراین در مورد حجم داده غیرقابل نوشتن هشدار نمیدهد یا تغییرات مسیر پایه زمان اجرا را اعمال نمیکند.

### منابع زمان ساخت

سه آرگ ساخت، هزینه مرحله `builder` را کنترل می کنند. آنها فقط زمان ساخت هستند — `OMNIROUTE_MEMORY_MB` (در زیر) یک دکمه زمان اجرا جداگانه است.

| ارگ بسازید                  | پیش فرض | اثر                                                                                             |
| --------------------------- | ------- | ----------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`     | `0` با بسته وب ساخته می شود: حافظه اوج کمتر، کندتر. `1` Turbopack را انتخاب می کند.             |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`  | سقف پشته V8 (`--max-old-space-size`) برای تخم ریزی `next build`.                                |
| `OMNIROUTE_BUILD_WORKERS`   | `2`     | تغذیه `CIRCLE_NODE_TOTAL`; بعد `workers = N - 1` را برای جمع آوری داده های صفحه استخراج می کند. |

`OMNIROUTE_BUILD_WORKERS` کسی است که بر سر یک سازنده بزرگ مطرح می شود و زمانی که یک ساختمان محدود می میرد مشکوک می شود.** بعد از** `✓ Compiled successfully`. هر page-data worker فرآیند خودش است و `next build` والد نیز همینطور است. یک بازتولید زنده VPS (تصویر #7518) پیک RSS هر فرآیند را در ~ 4.5 GB مستقل از پرچم هیپ `NODE_OPTIONS` اندازهگیری کرد (Turbopack در حافظه native/Rust خارج از پشته V8 جمعآوری میشود). اندازه پیشفرض `2` (→ 1 worker، 2 process در مجموع) برای 16 GB / 4 vCPU اجراکننده میزبان GitHub که خط لوله انتشار استفاده میکند اندازهگیری شده است. در `8` (کارگر → 7) حافظه آن رانر تمام شد و کیت ساخت در مرحله با `ResourceExhausted: ... cannot allocate memory` شکست خورد. `3` (کارگران → 2) زمانی که RSS در هر فرآیند بهجای استنباط مستقیماً اندازهگیری شد، باز هم مطابقت نداشت. `tests/unit/docker-build-memory-budget.test.ts` محاسبه را در برابر شکل اندازهگیری شده انجام میدهد و اگر هر یک از دستگیرهها از دونده بیشتر شود، از کار میافتد.

Turbopack در حافظه بومی Rust که زنده است کامپایل می کند** خارج** پشته V8، بنابراین `OMNIROUTE_BUILD_MEMORY_MB` آن را محدود نمی کند. در میزبانی با سقف حافظه، ساخت پس از آن توسط OOM killer بدون هیچ متن خطایی SIGKILLed میشود — به سادگی mid-`Creating an optimized production build` متوقف میشود، که بهجای حافظهای خارج از حافظه خوانده میشود. به همین دلیل است که `Dockerfile` بر خلاف `npm run dev` / `npm run build` که Turbopack پیشفرض کد است، روی پک وب (`OMNIROUTE_USE_TURBOPACK=0`) پیشفرض میشود: یک `docker build .` خالی و بدون ارگهای ساخت (چیزی که Railway و سایر میزبانهای یک کلیک اجرا میکنند) نباید در یک سازنده با حافظهدار بیصدا بمیرد. تصاویر منتشر شده در حال حاضر `OMNIROUTE_USE_TURBOPACK=0` به صراحت در `docker-publish.yml` ارسال می کنند. در سازندهای با RAM فراوان، برای ساخت سریعتر Turbopack را انتخاب کنید:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` فعال است، بنابراین `next build` یک والد را اجرا می کند** و** یک فرآیند کارگری و هر کدام به طور جداگانه `OMNIROUTE_BUILD_MEMORY_MB` ارج می نهند. سقف کانتینر را تقریباً دو برابر این مقدار، نه یک بار، بالاتر از آن اندازه کنید.

اندازه گیری شده روی این درخت (`--target runner-base`، `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| باندلر    | سقف کانتینر    | نتیجه                                |
| --------- | -------------- | ------------------------------------ |
| Turbopack | 8 GiB / 16 GiB | OOM در هر دو، بی سر و صدا کشته شد    |
| بسته وب   | 8 GiB          | ساخت کارگر SIGKILLed                 |
| بسته وب   | 12 GiB         | موفق شد، در 11.1 GiB به اوج خود رسید |

### پیش فرض زمان اجرا

پیش فرض های صادر شده توسط `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

رفتار حافظه در Docker:

- تصویر `OMNIROUTE_MEMORY_MB=1024` را تنظیم می کند و `NODE_OPTIONS=--max-old-space-size=1024` را از آن استخراج می کند.
- فرآیند واقعی سرور توسط لانچر مستقل شروع می شود که `OMNIROUTE_MEMORY_MB` می خواند و `--max-old-space-size=<OMNIROUTE_MEMORY_MB>` را اضافه می کند.
- Node از آخرین مقدار `--max-old-space-size` مکرر استفاده می کند، بنابراین تنظیم `OMNIROUTE_MEMORY_MB` محدودیت موثر heap Docker را کنترل می کند.
- از آنجایی که تصویر همیشه آن را تنظیم میکند، بک کالیبرهشده با RAM خود راهانداز هرگز تحت Docker اعمال نمیشود. آن را به صراحت برای حجم کاری بالا ببرید (جدول زیر). `2048` هنوز برای عامل کدگذاری `/v1/responses` بسیار کوچک است.

<a id="runtime-ram-for-coding-agents"></a>

### زمان اجرا RAM برای عوامل برنامه نویسی

پیش فرض 1 GiB Docker یک کف dashboard/light-chat است، نه اندازه تولید. بدنههای طولانی `POST /v1/responses` (صدها پیام، دهها ابزار) چندین نمودار در حافظه را در طول فشردهسازی حفظ میکنند. دو درخواست همپوشانی ~ 3 MiB / ~ 750k توکن V8 در یک** 12 GiB** Old-space (`FATAL ERROR: Reached heap limit`) و همچنین یک cgroup OOM 16 GiB زد. [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) ببینید.

اندازه** cgroup `--memory` بالای پشته** بافرهای اصلی —، SQLite و واسطه های فشرده سازی خارج از V8 قرار دارند.

| حجم کار                             | `OMNIROUTE_MEMORY_MB`     | کانتینر / cgroup       | یادداشت ها                                                                                   |
| ----------------------------------- | ------------------------- | ---------------------- | -------------------------------------------------------------------------------------------- |
| داشبورد، یک چت سبک                  | `1024` (پیشفرض تصویر)     | ≥2 GiB                 |                                                                                              |
| یک عامل کدگذاری (Claude/Codex/Grok) | `8192`                    | ≥10 GiB                | `/v1/responses` معمولی تک جلسه ای                                                            |
| دو `/v1/responses` طولانی همزمان    | `10240`–`12288`           | ≥12–16 GiB             | قطع V8 اندازهگیری شده در پشته ~ 12 GiB                                                       |
| سه + زمینه طولانی همزمان            | روی یک فرآیند انجام ندهید | سریال سازی / RAM بیشتر | پذیرش پیش فرض سنگین وزن 1 در حین پرواز است. بالا بردن آن بدون RAM سقط را دوباره معرفی می کند |

`omniroute serve` روی فلز لخت ~ 35٪ RAM ( `[512, 4096]` گیرهدار) را کالیبره میکند وقتی `OMNIROUTE_MEMORY_MB` است** تنظیم نشده** . Docker همیشه `1024` را تنظیم می کند، به طوری که کالیبراسیون هرگز در تصویر رسمی اجرا نمی شود.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## متغیرهای حیاتی محیطی

علاوه بر مقادیر پیشفرض مستندشده در [ENVIRONMENT.md](../reference/ENVIRONMENT.md)، متغیرهای زیر هنگام اجرا تحت Docker بیشترین اهمیت را دارند:

| متغیر                         | کاربرد                                                                                                                                                                                                                                                                                     | مقدار پیشفرض               |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | راز مشترک برای پل WebSocket. **در محیط تولید الزامی است** — آن را روی یک رشته تصادفی قوی تنظیم کنید.                                                                                                                                                                                       | تنظیمنشده (باید ارائه شود) |
| `REDIS_URL`                   | رشته اتصال برای محدودکننده نرخ / بکاند کش                                                                                                                                                                                                                                                  | `redis://redis:6379`       |
| `REDIS_PORT`                  | پورت سمت میزبان برای کانتینر Redis همراه                                                                                                                                                                                                                                                   | `6379`                     |
| `REDIS_BIND_HOST`             | رابط میزبان که پورت Redis همراه روی آن منتشر میشود (loopback، مگر اینکه AUTH را اضافه کنید)                                                                                                                                                                                                | `127.0.0.1`                |
| `AUTO_UPDATE_HOST_REPO_DIR`   | مسیر میزبان که برای گردشکارهای بهروزرسانی خودکار، در پروفایل `cli` روی `/workspace/omniroute` متصل میشود                                                                                                                                                                                   | `.` (دایرکتوری فعلی)       |
| `OMNIROUTE_MEMORY_MB`         | سقف heap زمان اجرای Node برای سرور مستقل Docker؛ مقدار پیشفرض ایمیج در بالا را بازنویسی میکند. عاملهای کدنویسی: `8192`+ (به [RAM زمان اجرا](#runtime-ram-for-coding-agents) مراجعه کنید).                                                                                                  | `1024`                     |
| `DASHBOARD_PORT` / `API_PORT` | بازنویسی پورتهای در معرض دسترس برای داشبورد (20128) و API (20129)                                                                                                                                                                                                                          | `20128` / `20129`          |
| `APP_BIND_HOST`               | رابط میزبانی که docker-compose پورتهای داشبورد/API/live-WS را روی آن منتشر میکند. با `REQUIRE_API_KEY=false` (مقدار پیشفرض)، `0.0.0.0` پراکسی ناشناس `/v1` را در معرض LAN قرار میدهد — تنها در صورت `REQUIRE_API_KEY=true` یا وجود یک پراکسی معکوس در جلوی آن، دامنه دسترسی را گسترش دهید. | `127.0.0.1`                |
| `CLIPROXY_BIND_HOST`          | رابط میزبانی که docker-compose سرویس جانبی `cliproxyapi` را روی آن منتشر میکند — volume داده آن حاوی اطلاعات اعتبارسنجی ارائهدهنده است.                                                                                                                                                    | `127.0.0.1`                |
| `OMNIROUTE_PLUGINS_DIR`       | دایرکتوریای که اسکنر افزونه زمان اجرا از آن میخواند و افزونهها را در آن نصب میکند. هنگامی که افزونهها بهصورت bind-mount متصل شدهاند، آن را تنظیم کنید: مقدار پیشفرض از `HOME` پیروی میکند که ممکن است یک ایمیج آن را export نکند.                                                          | `~/.omniroute/plugins`     |
| `OMNIROUTE_BASE_PATH`         | زیرمسیر URL هنگامی که برنامه پشت یک پراکسی معکوس منتشر میشود (برای مثال، `/omniroute`)                                                                                                                                                                                                     | _(خالی = ریشه)_            |
| `NEXT_PUBLIC_BASE_URL`        | مبدأ عمومی مرورگر، شامل زیرمسیر (برای مثال، `https://host/omniroute`)                                                                                                                                                                                                                      | تنظیمنشده                  |
| `PROD_DASHBOARD_PORT`         | پورت داشبورد سمت میزبان برای `docker-compose.prod.yml`                                                                                                                                                                                                                                     | `20130`                    |
| `CLIPROXYAPI_PORT`            | پورت سمت میزبان برای سرویس جانبی `cliproxyapi`                                                                                                                                                                                                                                             | `8317`                     |

## پروکسی معکوس در یک مسیر فرعی (Traefik / nginx)

Next.js `basePath` is compiled into the standalone bundle. OmniRoute records the baked value in a sentinel file at the app root (written during `npm run build`; read by `scripts/docker/ensure-docker-base-path.mjs`) and compares it with `OMNIROUTE_BASE_PATH` when the container starts. When they differ and the image was built for the domain root, the entrypoint rewrites the standalone manifests, the embedded `basePath`/`assetPrefix` literals (Next 16 renders SSR asset URLs from `assetPrefix` alone — the patcher mirrors the subpath into it), the baked `/_next/static` asset URLs (client-reference manifests, media imports, prerendered error pages) and the client `process.env` shim before `node dev/run-standalone.mjs` runs.

### نوشتن ساخت (توصیه می شود)

هر دو متغیر را در `.env` تنظیم کنید، سپس دوباره بسازید تا تصویر و زمان اجرا مطابقت داشته باشند:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` `OMNIROUTE_BASE_PATH` بهعنوان یک Docker build-arg و بهعنوان متغیر محیط زمان اجرا جلو میبرد.

### زیرمسیر زمان اجرا + تصویر ریشه از پیش ساخته شده است

تصاویر منتشر شده `cheaperinference/omniroute:*` برای ریشه دامنه ساخته شده اند. هنوز هم می توانید `OMNIROUTE_BASE_PATH` در زمان اجرا تنظیم کنید. ظرف یک بار در هنگام راه اندازی بسته را وصله می کند. آن را با منشا عمومی منطبق جفت کنید:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

پروکسی معکوس را برای ارسال آن پیکربندی کنید** پر** مسیر خارجی (پیشوند را حذف نکنید). Traefik باید `PathPrefix(`/omniroute `)` را به کانتینر بدون `StripPrefix` هدایت کند، بنابراین Next.js `/omniroute/...` دریافت کرده و داراییها را از `/omniroute/_next/...` ارائه میکند.

بررسی سلامت Docker نقطه پایانی چرخه عمر سبک وزن `/healthz` را که پیشوند `OMNIROUTE_BASE_PATH` فعال دارد، بررسی می کند. `/api/monitoring/health` برای تشخیص human/dashboard موجود است. برای نشان دادن ظرف HEALTHCHECK به سمت آن (مثلاً برای اجرای سلامت عمیق)، `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health` را تنظیم کنید. آن مسیر یک است** عمیق** بررسی کنید (خلاصه نظارت DB + ) — مناسب برای Docker نادر `HEALTHCHECK` اگر دوباره انتخاب کنید، اما** نه** برای فواصل `livenessProbe` Kubernetes.

برای ارکسترها (Kubernetes، Nomad و غیره):

| کاوشگر           | ترجیح دادن                                                     | اجتناب کنید                                                  |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------------ |
| سرزندگی          | HTTP `GET /livez` یا TCP در پورت اصلی (`PORT`، `20128` پیشفرض) | `/api/monitoring/health` به عنوان زنده بودن                  |
| آمادگی           | HTTP `GET /healthz`                                            | تایم اوتهای فشرده که حلقه رویداد را بهعنوان مرده تلقی میکنند |
| عمیق / جعبه سیاه | `/api/monitoring/health`                                       | —                                                            |

`/healthz` چرخه حیات فرآیند را گزارش می دهد (`ok` / `starting` / `stopping`). `/livez` فقط فرآیند زنده است (200 هر زمان که کنترل کننده بتواند اجرا کند؛ منتظر آمادگی نمی ماند). هر دو هنوز در همان حلقه رویداد Node به عنوان رسیدگی به درخواست اجرا میشوند، بنابراین کاتالوگ یا فشردهسازی محدود به CPU میتواند آنها را — busy ≠ dead به تاخیر بیاندازد. اگر HTTP زمان پایان را بررسی کند، زنده بودن TCP را ترجیح دهید. راهنمای کامل کاوشگر: [راهنمای نظارت — توصیههای کاوشگر Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute می توان با استفاده از تامین خودکار SSL Caddy به طور ایمن در معرض دید قرار داد. اطمینان حاصل کنید که DNS A رکورد دامنه شما به IP سرور شما اشاره دارد.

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

Caddy هدرهای ارسال استاندارد را برای کانتینر بالادست تنظیم می کند. OmniRoute `NEXT_PUBLIC_BASE_URL` به عنوان مبدأ عمومی متعارف برای تماسهای OAuth و پیوندهای عمومی تولید شده استفاده میکند. نوشته های داشبورد احراز هویت شده با استفاده از درخواست های منشأ یکسان به علاوه حفاظت CSRF محدود به جلسه. فقط برای استقرارهای پیشرفته `OMNIROUTE_TRUST_PROXY` فعال کنید که عمداً میخواهید OmniRoute به جای پیکربندی صریح، منشاء عمومی را از سرصفحههای ارسالشده مطمئن استخراج کند.

## تونل سریع Cloudflare

پشتیبانی داشبورد برای استقرارهای Docker شامل یک **تونل سریع Cloudflare** با یک کلیک در `Dashboard → Endpoints` است. نخستین فعالسازی، `cloudflared` را فقط در صورت نیاز دانلود میکند، یک تونل موقت به endpoint فعلی `/v1` شما راهاندازی میکند و URL تولیدشده `https://*.trycloudflare.com/v1` را مستقیماً زیر URL عمومی معمول شما نمایش میدهد.

پنلهای تونل endpoint ‏(Cloudflare، Tailscale، ngrok) را میتوان از `Settings → Appearance` بدون تغییر وضعیت تونل فعال نمایش داد یا پنهان کرد.

### نکات تونل

- URLهای تونل سریع موقتی هستند و پس از هر راهاندازی مجدد تغییر میکنند.
- تونلهای سریع پس از راهاندازی مجدد OmniRoute یا کانتینر بهطور خودکار بازیابی نمیشوند. در صورت نیاز، آنها را از داشبورد دوباره فعال کنید.
- نصب مدیریتشده در حال حاضر از Linux، macOS و Windows روی `x64` / `arm64` پشتیبانی میکند.
- تونلهای سریع مدیریتشده بهطور پیشفرض از انتقال HTTP/2 استفاده میکنند تا از هشدارهای پرسروصدای بافر UDP مربوط به QUIC در محیطهای کانتینری دارای محدودیت جلوگیری شود. اگر انتقال دیگری میخواهید، `CLOUDFLARED_PROTOCOL=quic` یا `auto` را تنظیم کنید.
- imageهای Docker شامل ریشههای CA سیستم هستند و آنها را به `cloudflared` مدیریتشده منتقل میکنند؛ این کار از خطاهای اعتماد TLS هنگام راهاندازی اولیه تونل درون کانتینر جلوگیری میکند.
- اگر میخواهید OmniRoute بهجای دانلود، از یک فایل باینری موجود استفاده کند، `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` را تنظیم کنید.

## برچسب های تصویر

| تصویر                        | برچسب بزنید | اندازه         | توضیحات                                                  |
| ---------------------------- | ----------- | -------------- | -------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest`    | ~ 530 MB فشرده | بالاترین** منتشر شده است** SemVer پایدار (نه git `main`) |
| `cheaperinference/omniroute` | `3.8.54`    | ~ 530 MB فشرده | این کلاس از تگ را برای GitOps پین کنید                   |

همین تصاویر در سه مخزن، با خلاصههای هر معماری یکسان منتشر میشوند: `cheaperinference/omniroute` (Docker Hub، سازمان استنتاج ارزانتر، از 3.8.53 به بعد)، `ghcr.io/cheaper-inference/omniroute` و `diegosouzapw/omniroute` میراث، که تاریخچه کشش خود را حفظ میکند و همچنان هر نسخه را دریافت میکند. استقرارهای موجود `diegosouzapw/omniroute` به روز می شوند. تغییر نام تصویر اختیاری است. کانال پیش انتشار `:next` / `:next-web` زیر فقط برای `diegosouzapw/omniroute` و GHCR منتشر شده است.

مانیفست چند پلتفرمی: `linux/amd64` + `linux/arm64` بومی (Apple Silicon، AWS Graviton، Raspberry Pi). Docker معماری مطابق را به طور خودکار انتخاب می کند. اگر نیاز به تقلید AMD64 در میزبان ARM دارید، `--platform linux/amd64` پاس کنید.

<a id="release-channels"></a>

### کانال های انتشار

OmniRoute کانالهای Docker جداگانهای را برای نسخههای پایدار، آزمایش شاخه انتشار فعال و ساختهای توسعه منتشر میکند.

| کانال                           | منبع                                   | تغییرپذیری                      | استفاده توصیه شده                                                                                                                     |
| ------------------------------- | -------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | انتشار Signed/versioned                | تغییرناپذیر                     | استقرارهای تولیدی که انتشار دقیق را پین می کنند                                                                                       |
| `:latest` / `:latest-web`       | بالاترین** منتشر شده است** ثابت SemVer | نشانگر پایدار قابل تغییر        | انتشارات پایدار را دنبال می کند** بعد از** یک کار انتشار SemVer — انجام می دهد** نه** `main` یا `release/v*` منتشر نشده را دنبال کنید |
| `:next` / `:next-web`           | شعبه پیش فرض فعلی `release/v*`         | نشانگر پیش از انتشار قابل تغییر | تعمیرات آزمایشی که در شاخه انتشار فعال قرار گرفته اند اما هنوز در نسخه پایدار نیستند                                                  |
| `:main` / `:main-web`           | شعبه `main`                            | نشانگر توسعه قابل تغییر         | فقط تست توسعه و ادغام                                                                                                                 |

#### ارائه دهندگان جلسات وب: تصاویر `-web`

هر کانال بالا به عنوان یک برچسب `-web` دو برابر می شود (`:latest-web`، `:<version>-web`، `:next-web`، `:main-web`)، که از مرحله `runner-web` — همان تصویر به اضافه Playwright و یک مرورگر Chromium ساخته شده است. تصویر ساده ارسال می شود** بدون** کروم؛ `gemini-web`، `claude-web` و `claude-turnstile` به آن نیاز دارند.

خرابی به تعویق افتاده است، نه زمان راه اندازی: این ارائه دهندگان مدل های خود را فهرست می کنند و در داشبورد به عنوان متصل نشان می دهند، و تنها درخواست اول با شکست مواجه می شود.

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

اگر از آن ارائه دهندگان استفاده می کنید، تگ `-web` کانالی را که قبلاً در — هستید بکشید، هیچ چیز دیگری تغییر نمی کند. در نصب npm/CLI (بدون تصویر Docker )، قطعه معادل گمشده باینری مرورگر است: `npx playwright install chromium` روی هاست اجرا کنید.

#### با استفاده از کانال پیش از انتشار

کانال `next` در هر فشار به شعبه پیشفرض `release/v*` فعلی بازسازی میشود و برای AMD64 و ARM64 منتشر میشود. شاخه های تعمیر و نگهداری قدیمی نمی توانند آن را بازنویسی کنند. این کانال یک تصویر قابل کشش برای اصلاحاتی ارائه می دهد که قبل از قطع شدن تگ پایدار بعدی در شاخه انتشار فعال ادغام شده اند.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

برای Docker Compose، تگ تصویر استفاده شده توسط نمایه انتخاب شده را لغو کنید، سپس سرویس را بکشید و دوباره ایجاد کنید:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### ایمنی و عقبگرد

`next` یک کانال پیش از انتشار شناور است. ممکن است در هر فشاری به شاخه انتشار فعال تغییر کند و است** برای استفاده در تولید پشتیبانی نمی شود** . هنگام ارزیابی یک ساخت خاص، خلاصه تصویر را پین کنید:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

قبل از آزمایش، از حجم دادههای OmniRoute یا فهرست دادههای نصبشده در bind پشتیبانگیری کنید. برای بازگرداندن، نسخه پایدار استفاده شده قبلی را بازیابی یا هضم کنید و ظرف را دوباره بسازید:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

یک ساخت شاخه آزاد هرگز نمی تواند `latest` جابجا کند. فقط یک نسخه معنایی پایدار واجد شرایط ممکن است نشانگر پایدار را ارتقا دهد. تصاویر `next` بازرسی تصویر انتشار را حفظ میکنند و دروازه آسیبپذیری بحرانی را مسدود میکنند.

**`latest` ضمانت ارزی برای git نیست.** رفع ادغام شده در `main` یا در شاخه `release/v*` فعال هستند** نه** در `:latest` تا زمانی که یک تصویر ثابت SemVer منتشر شود و شغل انتشار `:latest` را تبلیغ کند (همانند خلاصه آن SemVer). اگر `latest` منجمد به نظر میرسد در حالی که GitHub از قبل رفع را نشان میدهد، `:next` بکشید تا شاخه انتشار را آزمایش کنید یا منتظر برچسب SemVer باشید.

| شما می خواهید                                                     | استفاده کنید                  |
| ----------------------------------------------------------------- | ----------------------------- |
| GitOps / تولیدی که نباید رانش شود                                 | پین `:X.Y.Z` (یا خلاصه تصویر) |
| اصطبل های منتشر شده را دنبال کنید و در هر نسخه یک بازسازی بپذیرید | `:latest`                     |
| آزمایشهای منتشر نشده `release/v*`                                 | `:next` (نه تولید)            |
| `main` را تست کنید                                                | `:main` (نه تولید)            |

## بهروزرسانیهای داشبورد در Docker

یک کانتینر مبتنی بر ایمیج منتشرشده نمیتواند خودش را جایگزین کند. وقتی OmniRoute تشخیص میدهد که داخل یک
کانتینر اجرا میشود (بدون checkout از `.git` و نه بهصورت نصب npm)، بنر بهروزرسانی داشبورد اصلی، بهجای
دستورالعملهای npm/git، فرمانی را که باید روی میزبان اجرا شود همراه با یک دکمهٔ کپی نمایش میدهد:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

نام سرویس از `AUTO_UPDATE_SERVICE` گرفته میشود (مقدار پیشفرض `omniroute` است؛ همان سرویس موجود در
`docker-compose.selfhost.yml`). دستور `pull` فقط یک تگ شناور (`latest`، `next`) را جابهجا میکند؛ در صورت استفاده از
تگ ثابت `:X.Y.Z`، ابتدا تگ را ویرایش کنید.

### بهروزرسانیهای تککلیکی با فایل محرک روی میزبان

برای فعال نگه داشتن **اکنون بهروزرسانی شود** بدون mount کردن `/var/run/docker.sock` (که دسترسی
root میزبان را به کانتینر میدهد — هشدار پروفایل `cli` در بالا را ببینید)، `DOCKER_UPDATE_TRIGGER_FILE` را روی
سرویس OmniRoute تنظیم کرده و یک watcher روی میزبان اجرا کنید:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

مسیر باید داخل `DATA_DIR` باشد (مقادیر نسبی بر اساس آن resolve میشوند)؛ هر مسیر دیگری
رد میشود. سپس **اکنون بهروزرسانی شود** مقدار `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` را در آن
فایل مینویسد، با `202` پاسخ میدهد و داشبورد تا زمانی که نسخهٔ جدید فعال شود، `/api/system/version` را
poll کرده و سپس صفحه را دوباره بارگذاری میکند. OmniRoute در این حالت هرگز shell یا فرمان Docker اجرا نمیکند. مانند همهٔ
عملیات بهروزرسانی، درخواست فقط از کلاینتهای loopback/LAN پذیرفته میشود.

یک دایرکتوری دادهٔ bind-mounted، مسیری پایدار برای پایش در اختیار میزبان قرار میدهد. نمونه واحدهای `systemd`
(مسیر `/srv/omniroute` را با دایرکتوری حاوی فایل compose و `data/` خود تطبیق دهید):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=پایش درخواستهای بهروزرسانی داشبورد OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=دریافت ایمیج و ایجاد مجدد کانتینر OmniRoute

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

سرویس پیش از pull کردن، درخواست را حذف میکند تا اجرای ناموفق وارد حلقه نشود. بدون
`DOCKER_UPDATE_TRIGGER_FILE`، داشبورد روند فرمان دستی را حفظ میکند.

## در دسترس بودن: پیشفرض SQLite یک کپی است

سهام Docker / Kubernetes OmniRoute است** یک Node process + یک SQLite writer** . در دسترس بودن بالا است** پشتیبانی نمی شود** در آن توپولوژی

| محدودیت                      | نتیجه                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| تک ماکت                      | انجام دهید** نه** استقرار سهام را با نشان دادن کپی ها به یک فایل SQLite مقیاس کنید. SQLite نوشتهها را سریالسازی میکند، اما محدودیتهای محلی فرآیند و حافظه پنهان OmniRoute هماهنگ نیستند و بازیابی یک پایگاه داده میتواند نوشتن فرآیند دیگری را به فایل قدیمی واگذار کند. در حجم های شبکه مانند NFS یا CIFS، فایل همچنان می تواند خراب باشد. |
| ایجاد مجدد / راه اندازی مجدد | **قطعی کامل** از SSE در پرواز، جلسات داشبورد، و وضعیت حافظه. هر مشتری متصل کاهش می یابد. درخواست های جدید در طول پنجره خالی نقطه پایانی یک پروکسی معکوس دریافت می کنند**`502 Bad Gateway: Unknown error`** ، مشتریان OmniRoute JSON — نمی توانند این را از خرابی ارائه دهنده (#11015) تشخیص دهند.                                           |
| حلقه رویداد مشابه `/healthz` | کاتالوگ شلوغ یا تیک فشرده می تواند پروب ها را به تاخیر بیندازد. در Kubernetes، یک وقفه کوتاه زنده میتواند باعث راهاندازی مجدد kubelet شود** فقط** ماکت                                                                                                                                                                                      |

**ماتریس پروب** (همچنین [به توصیه های کاوشگر Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) مراجعه کنید):

| کاوشگر       | هدف                                                     | استفاده نکنید                                                |
| ------------ | ------------------------------------------------------- | ------------------------------------------------------------ |
| سرزندگی      | TCP روی `PORT` (پیشفرض `20128`)، یا نرم HTTP `/healthz` | `/api/monitoring/health`                                     |
| آمادگی       | HTTP `GET /healthz`                                     | تایم اوتهای فشرده که حلقه رویداد را بهعنوان مرده تلقی میکنند |
| عمیق / انسان | `/api/monitoring/health`                                | زنده بودن کوبلت خودکار                                       |

**ارتقاء:** انتظار داشته باشید که هر جلسه کاهش یابد. اگر می توانید مشتریان را تخلیه کنید. هیچ بهروزرسانی در حال پیشفرض SQLite وجود ندارد. سیاستهای راهاندازی مجدد Docker محفظهای را راهاندازی مجدد میکند که خارج میشود. `unhealthy` گزارشدهنده `HEALTHCHECK` به خودی خود یک کانتینر در حال اجرا را راهاندازی مجدد نمیکند.

مانیفستهای آماده و نمودار Helm زنده در `deploy/kubernetes/` و `deploy/helm/omniroute/` — به [راهنمای استقرار Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) مراجعه کنید.

قطعه Kubernetes برای a** تک ماکت** (بازسازی لازم است؛ `replicas` در برابر یک فایل SQLite مطرح نکنید):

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

خواب `preStop` به Kube اجازه میدهد تا نقاط پایانی سرویس را قبل از SIGTERM رها کند** جدید** ترافیک روند مرگ را متوقف می کند. `/v1/responses` SSE در پرواز تا `SHUTDOWN_TIMEOUT_MS` (پیشفرض 30 ثانیه) از طریق اجاره نامههای سنگین وزن (#11015) تخلیه میشود. درخواستهای جدیدی که هنوز به فرآیند میرسند `503` + `Retry-After: 5` دریافت میکنند. شکاف خالی نقطه پایانی دوباره ایجاد شود تا زمانی که جایگزین آماده شود، یک — قطعی سخت باقی میماند که توپولوژی SQLite است، نه یک پیکربندی اشتباه پروب.

Postgres خارجی / چندنویسنده HA است** نه** یک مسیر سهام مستند اگر به HA نیاز دارید، یک ماکت را نگه دارید یا توپولوژی را که پروژه آزمایش و مستند کرده است به طور جداگانه اجرا کنید. کار Postgres/MySQL در [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) سکونت دارد . تا زمانی که کشتی، تنها راه پشتیبانی شده برای تکثیر** بزرگ** ظرفیت `/v1/responses` N فرآیند مستقل است (بخش بعدی)، نه `replicas > 1` در یک حجم.

## Scale out: N فرآیند مستقل

### مالکیت چرخش نشانه Codex

کپی های یک حساب Codex نباید به طور مستقل توکن تازه سازی یکبار مصرف آن را مصرف کنند. در مواردی که فقط اعتبارنامههای همگامسازی شده را مصرف میکنند، `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (مستعار `cx`) را تنظیم کنید. آن را روی مالک چرخش تنظیم نشده بگذارید. هر فرآیند همچنان به `DATA_DIR` خود نیاز دارد. این گزینه نه SQLite را به اشتراک می گذارد و نه همگام سازی توکن یا یک قفل توزیع شده را تامین می کند.

نمونه غیرفعال زمانی که نیاز به بهروزرسانی باشد، اتصال را دوباره میخواند و فقط یک نشانه دسترسی متفاوت و منقضی نشده را میپذیرد. در غیر این صورت رفرش بدون منقضی شدن یا غیرفعال کردن اتصال یا شمارش خرابی رفرش شکن غیرفعال می شود. خرابیهای واقعی احراز هویت بالادستی همچنان از حسابداری شکست عادی، خنک شدن نمایی و خطای مشتری عادی استفاده میکنند. غیرفعال کردن حساب دائمی است. قبل از منقضی شدن نشانههای دسترسی، توکنهای چرخانده مالک را همگامسازی کنید (سرنخ پیشفرض تازهسازی فعال پنج دقیقه است)، یا فایل تأیید Codex را دوباره وارد کنید. واردات غیرفعال توکن های عرضه شده را بدون اعتبارسنجی در نقطه پایانی توکن ذخیره می کند. رفرش دستی dashboard/API `409 refresh_disabled` را برمی گرداند. لاگین های جدید OAuth بدون تغییر هستند. [مرجع محیط را](../reference/ENVIRONMENT.md#passive-codex-token-refresh) ببینید.

فرآیند یک گره است** یک پشته V8** . دو همپوشانی ~ 3 MiB / ~ 750k-token-coding-agent `POST /v1/responses` (RTK + Caveman) آن پشته را در ~ 12 Gi (`FATAL ERROR: Reached heap limit`) لغو میکنند و میتوانند یک cgroup 16 Gi را OOM. [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) ببینید. آن اندازه گیری الف است** حافظه-بودجه** هشدار، محصول هارد حداکثر دو `/v1/responses` طولانی نیست. پذیرش چت سنگین توسط یک بودجه بایت ورودی بهدستآمده خودکار (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`، `src/shared/middleware/admissionBudget.ts`) با اندازه همان سقف V8/cgroup — محدود میشود که آن را به سمت بالا نادیده میگیرد (یا تنظیم سقف تعداد درخواست `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` قدیمی) در فرآیندی با اندازه قبلی، توقف را دوباره معرفی میکند. چت های کوچک، `/healthz`، `/v1/models` و MCP هستند** نه** در آن کلاه

### یک فرآیند: بیش از دو `/v1/responses` طولانی

الف** سالم** فرآیند (هپ زیر `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`، `0.75` پیشفرض)** می** بیش از دو `POST /v1/responses` طولانی همزمان اجرا کنید، زمانی که بودجه بایت بایتی در کل فرآیند (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) هنوز جا دارد. بدنههایی در یا بالاتر از `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (پیشفرض 256 KiB) همان اجاره سنگین وزن را به عنوان درخواستهای ساختاری سنگین میگیرند و از همان [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`) استفاده میکنند. دهها مشتری طولانی SSE همزمان (اپراتورها اغلب به 40 تا 50 نیاز دارند) a** حافظه-بودجه** سوال — اندازه پشته + primary/headroom اسلات + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — محدودیت محصول "حداکثر 2" سخت نیست. یک پشته تحت فشار همچنان با `503` قابل آزمایش مجدد می ریزد بنابراین #7849 برنمی گردد.

به** توده ها را ضرب کنید** (فضاهای قدیمی V8 مستقل)** امروز** :

| انجام دهید                                                                                                                    | نکن                                                            |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| اجرا کنید** ن containers/pods** ، هر کدام با خود** خود** `DATA_DIR` / حجم                                                     | `replicas > 1` در برابر یک فایل SQLite تنظیم کنید              |
| اندازه سنگین در پرواز + سالم-سرفصل از بودجه هیپ/بایت در هنگام پرواز. 1-2 پیش فرض محافظه کارانه #7849 است، نه حداکثر محصول سخت | به یک فرآیند 8 × RAM و یک سرپوش شمارش نامحدود بدهید            |
| اختیاری: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` برای** شمارنده سهمیه مشترک**                                    | Redis به عنوان SQLite — مشترک رفتار کنید که اینطور نیست        |
| اسرار ارائه دهنده را در هر نمونه کپی کنید (یا داشبوردهای پارتیشن بندی شده را بپذیرید)                                         | انتظار یک داشبورد / یک ثبت تماس در همه نمونه ها را داشته باشید |
| جلو با هر متعادل کننده بار; چسباندن توسط کلید API یا جلسه کافی است                                                            | به یک میانافزار آگاه از اندازه فروشنده خاص نیاز دارید          |

وابستگی جلسه به حساب را می توان از طریق Redis نیز به اشتراک گذاشت: `OMNIROUTE_SESSION_AFFINITY_STORE=redis` و `REDIS_URL` را در هر فرآیند، با `REDIS_KEY_PREFIX` یکسان و تنظیم `sessionAffinityTtlMs` مثبت تنظیم کنید. پینها هویتهای حساب کاربری هششده را برای اتصال محلی واجد شرایط هر فرآیند حل میکنند، بنابراین حسابهای OAuth با فراداده هویت منطبق نیازی به اتصال منطبق IDs ندارند. هویتهای حسابهای شناختهشده در تفکیک پین و بیرون راندن محافظت شده بر IDs محلی متناقض اولویت دارند. سوابق بدون هویت (یا اخراج کنندگان بدون هویت) نگهبان قدیمی ID را حفظ می کنند. حسابهای بدون هویت کاربری پایدار همچنان به IDs منطبق نیاز دارند. خطاهای Redis یا تماسهای بیش از 100 میلیثانیه به SQLite محلی بازمیگردند. هر فروشگاه افینیتی Redis عملیات برجسته را روی 8 میبندد، بلافاصله پس از پر شدن، Redis دور میزند و فقط زمانی که کار اصلی حل شود، نه در مهلت تماس گیرنده، شکافها را آزاد میکند. در طول قطع Redis هیچ حقیقت مشترکی وجود ندارد: هر نمونه به وابستگی محلی خود برمیگردد، جلسات ممکن است یک بار در هر نمونه دوباره پین شوند و نمونهها ممکن است متفاوت باشند. هنگامی که بهبود می یابد چسبندگی مجدداً از طریق Redis همگرا می شود. مهلت زمانی محدود به انتظار است، نه یک EVAL ارسال شده، که ممکن است پس از بازگشت به زمین بیفتد. نوشتههای مسیریابی، مقدار دقیق مشاهدهشده توسط تصمیم مسیریابی را مقایسه میکند، نه یک زمان خواندن جهش تازه. یک خطا مشاهده شده یا یک مشاهده بازگشتی SQLite به عنوان یک کلید Redis غایب مقایسه می شود. پین های منسوخ شده در یک CAS جایگزین می شوند، بنابراین یک دستور دیرهنگام نمی تواند یک پین جدیدتر و متفاوت را جایگزین یا حذف کند. Redis به صورت اتمی مقدار برگردانده شده و سرور باقیمانده TTL می خواند. PTTL مثبت (یا بدون انقضا) زنده بودن را تعیین می کند، نه مهر زمانی JSON نویسنده یا ساعت خواننده. عکسهای فوری محلی باقیمانده TTL را به یک مهلت محلی نشان میدهند. کلیدهای JSON موجود قابل خواندن باقی می مانند و بایت های خام آنها برای CAS حفظ می شود. Redis تنها منبع حقیقت است در حالی که پاسخ می دهد. موارد تایید شده به اشتراک گذاشته شده، لمس و حذف ورودی محلی را حذف می کنند، هرگز آن را نصب یا تازه سازی نکنید. SQLite در مسیر Redis فقط تصمیمات بازگشتی خود این نمونه را از خطاهای Redis ، وقفه های زمانی یا اشباع پذیرش، مانند قبل با TTL محدود می کند. یک پین محلی از دست رفته در قطعی بعدی هزینه یک انتخاب جدید (یک خطای حافظه پنهان) دارد، نه یک حساب اشتباه یا خارج شده. برنده های رد شده برنده مشترک و TTL باقیمانده آن را به صورت اتمی برمی گرداند: انتخاب معمولی ضرب الاجل محلی ترسیم شده را دوباره بررسی می کند و از یک برنده واجد شرایط هنوز زنده استفاده می کند، استفاده و ثبت نام برای آن حساب را بدون نوشتن مشترک دیگری لمس می کند. اگر در دسترس نباشد، انتخاب نامزد محلی را نگه میدارد، پین مشترک را بدون تغییر میگذارد و یک پیام اشکالزدایی را منتشر میکند. رد شده CAS نمینویسد SQLite; خطاهای Redis ، وقفه های زمانی یا اشباع پذیرش، به جای آن عملیات محلی موجود را اعمال می کنند. اگر پاسخ جهش ارسالی پس از مهلت زمانی دریافت شود (پذیرفته، رد یا خطا)، یک مقایسه و حذف دقیق مقدار سریالی همزمان، فقط ردیف بازگشتی زمانبندی مشابه با بایت را حذف میکند. هیچ انتظاری بین آن مقایسه و حذف وجود ندارد. نوشته قطعی جدیدتر حفظ شده است. اخراج محافظت شده پین محلی اکانت ناموفق خود را حتی با پایین بودن Redis حذف میکند و پس از تایید اخراج مشترک دوباره آن را پاک میکند. پاسخهای به اشتراکگذاشتهشده قبلی نمیتوانند پین محلی خارجشده را بازیابی کنند زیرا موفقیتهای مشترک هرگز SQLite نمینویسند. قطعی مجدد می تواند یک حساب کاربری را مجدداً تنظیم کند. نوشتن مشترک پذیرفته شده بعدی فقط در Redis وجود دارد. خطاهای Redis از وضعیت بازگشتی محلی استفاده نمی کنند. با خاموش بودن درایور، پینهای تازه انتخاب شده، شکل SQLite JSON چهار میدانی را حفظ میکنند. فقط مسیریابی Redis هویت حساب هش شده را اضافه می کند. پین های از پیش واکشی شده در مرز انقضا دوباره بررسی می شوند. انتخاب غیراجارهای Redis فروشگاه را دوباره میخواند، اما برنامهریزی اجاره همزمان همچنان میتواند از پین خارج شده بین واکشی اولیه و برنامهریزی (یک پنجره پذیرفتهشده بهترین تلاش) استفاده کند. تعهد اجاره نمیتواند پس از ادعای بادوام، حسابها را تغییر دهد: در صورت رد درخواست، نامزد مورد ادعا را فقط برای آن درخواست نگه میدارد و برنده مشترک را دست نخورده میگذارد، بنابراین توافق بین نمونهها در آن مسیر محدود میشود. بقیه جدول همچنان اعمال میشود: این چسبندگی جلسه ترکیبی، پینهای نوبتی Codex بومی، سمافورهای حساب، قفلها، محدودیتهای هزینه، پیکربندی یا گزارش تماس را به اشتراک نمیگذارد.

سخت افزار: `/v1/responses` طولانی همزمان در هر نمونه یک است** حافظه-بودجه** سوال (heap + inflight-byte / #10110). `N` مستقل `DATA_DIR` هنوز هم انبوهها را ضرب میکند: RAM میزبان باید `N × cgroup` را پوشش دهد، نه "یک غلاف 16 Gi با N = 8." هرگز روی یک فایل SQLite `replicas > 1`.

طرحی را بنویسید (دو پشته، دو جلد — نه `deploy.replicas: 2`):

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

چگالی در فرآیند (فشرده سازی جدایه HTTP ) [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) است. یک خوشه منطقی در حالت بادوام مشترک [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) است.

## خطاهای منطقه ای Gemini در داخل Docker

Google AI Studio / Gemini API میتواند HTTP 400 را با FAILED_PRECONDITION و `User location is not supported for the API use.` برگرداند یک درخواست موفقیتآمیز از میزبان ثابت نمیکند که کانتینر از مسیر خروجی یکسانی استفاده میکند. ترتیب DNS ، اتصال IPv4/IPv6 ، مسیریابی VPN و پراکسی های پیکربندی شده می توانند متفاوت باشند. [مناطق پشتیبانی شده Google](https://ai.google.dev/gemini-api/docs/available-regions) و همچنین مسیر اتصال واقعی را بررسی کنید. این خطا به تنهایی یک کلید API بد را شناسایی نمی کند.

### یک پروکسی مخصوص اتصال را ترجیح دهید

[از پیکربندی پراکسی](../ops/PROXY_GUIDE.md#4-level-proxy-system) OmniRoute برای اتصال Gemini آسیب دیده استفاده کنید، سپس تکرار کنید** تست اتصال** و یه درخواست کوچیک با همین مدل. این تغییر مسیریابی را در محدوده آن اتصال نگه می دارد. بررسی کنید که پروکسی از کانتینر قابل دسترسی باشد و اتصال واقعاً آن را انتخاب کند. تغییر مسیر واجد شرایط بودن منطقه بالادست را تضمین نمی کند.

### شبکه میزبان و کانتینر را مقایسه کنید

هنگام مقایسه نتایج احراز هویت شده، کلید، مدل و درخواست را یکسان نگه دارید. هرگز اعتبارنامه ها، گذرواژه های پروکسی یا سرصفحه های مجوز کامل را در یک مشکل قرار ندهید. ابتدا با استفاده از دستور مشابه در هاست و داخل کانتینر، خانوادههایی را که حلکننده OS ارائه میدهد، بررسی کنید:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

`omniroute` با سرویسی که اجرا می کنید جایگزین کنید (مثلا `omniroute-web`). این دستورات خانواده آدرس را بدون اعتبار یا آدرس IP چاپ می کنند. یک `6` برگشتی فقط یک نتیجه IPv6 DNS را نشان میدهد: این کار را میکند** نه** یک مسیر IPv6 یا دسترسی API قابل استفاده را ثابت کنید. جایی که `curl` نصب شده است، `curl -4 -I https://generativelanguage.googleapis.com` با `curl -6 -I https://generativelanguage.googleapis.com` در هر دو محیط مقایسه کنید. یک پاسخ HTTP اتصال آن کاوشگر را ثابت می کند، حتی اگر یک خطای تایید نشده باشد. فقط درخواست مدل تایید شده واجد شرایط بودن Gemini را آزمایش می کند.

### جایگزین سطح میزبان: سیاست IPv6 و حلکننده کار میکند

گزارشگر [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) با فعال کردن ظرف IPv6 و تغییر انتخاب آدرس glibc، دسترسی به محیط خود را بازیابی کرد. این را به عنوان یک جایگزین خاص محیطی در نظر بگیرید. قبل از تنظیم اولویتهای حلکننده، قوانین IPv6 میزبان، egress/routing کانتینر و فایروال را تأیید کنید. یک آدرس ULA خصوصی به خودی خود اتصال عمومی IPv6 را ایجاد نمی کند.

برای سرویسهایی که قبلاً به شبکه پیشفرض Compose متصل شدهاند، این قطعه IPv6 در آن شبکه فعال میکند. بقیه خدمات، پورت ها، حجم ها و پیکربندی خود را حفظ کنید:

```yaml
networks:
  default:
    enable_ipv6: true
```

برای یک شبکه با نام، آن را در شبکه ای که سرویس واقعاً به آن می پیوندد، فعال کنید. Docker می تواند یک زیرشبکه ULA را اختصاص دهد. تنها زمانی که شبکه شما به آن نیاز دارد، یک زیرشبکه صریح و بدون همپوشانی را انتخاب کنید. به گزینه های [شبکه Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) و [Compose network](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) مراجعه کنید.

در یک** تصویر مبتنی بر glibc** ، `/etc/gai.conf` می تواند انتخاب آدرس را تغییر دهد. مخزن فعلی Dockerfile از دبیان استفاده می کند. تصاویر سفارشی مبتنی بر musl این مکانیسم را به اشتراک نمی گذارند. تنظیم گزارش شده برچسب ULA را از `label fc00::/7 6` به `label fc00::/7 1` تغییر می دهد. از جدول سیاست کامل تصویر شروع کنید و ورودیهای دیگر آن را حفظ کنید: افزودن یک ورودی `label` یا `precedence` جایگزین جدول پیشفرض میشود، بنابراین فایلی که فقط حاوی خط تغییر یافته باشد کافی نیست. [مرجع پیکربندی glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) این معناشناسی را مستند می کند. فایل بررسی شده فقط خواندنی را در `/etc/gai.conf` متصل کنید و سرویس را دوباره ایجاد کنید تا آن را اعمال کنید.

این انتخاب آدرس OS را برای** تمام ترافیک خروجی در آن کانتینر** . هر برنامه ای را مجبور به انتخاب IPv6 نمی کند: ترتیب DNS Node و انتخاب اتصال نیز مهم است. به ویژه، `--dns-result-order=ipv4first` IPv4 ترجیح می دهد و چاره ای برای شکست IPv4-only نیست. [به سفارش Node DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder) مراجعه کنید.

پس از هر تغییری در سطح میزبان، Gemini و سایر ارائه دهندگان خود را مجدداً آزمایش کنید. برای عقب نشینی، نصب `gai.conf` سفارشی را بردارید، پیکربندی شبکه قبلی را بازیابی کنید و service/network آسیب دیده را در طول یک پنجره تعمیر و نگهداری دوباره ایجاد کنید. ایجاد مجدد یک شبکه می تواند سایر کانتینرهای متصل به آن را قطع کند. حجم داده های دائمی را حذف نکنید.

## نکات مهم

- **حالت WAL در SQLite:** باید اجازه دهید `docker stop` کامل شود تا OmniRoute بتواند آخرین تغییرات را در `storage.sqlite` ثبت کند. فایلهای Compose ارائهشده از قبل یک دوره مهلت توقف 40 ثانیهای تنظیم کردهاند. اگر ایمیج را مستقیماً اجرا میکنید، `--stop-timeout 40` را حفظ کنید.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** اگر پشتیبانگیریهای دورهای/پیش از نوشتن بهصورت خارجی مدیریت میشوند، آن را روی `true` تنظیم کنید. مهاجرت پایگاههای داده موجود همچنان به یک اسنپشات ایمنی پایدار مختص خود و محافظ مهاجرت انبوه نیاز دارد.
- **ماندگاری دادهها:** همیشه یک ولوم را در `/app/data` مانت کنید تا پایگاه داده، کلیدها و پیکربندیهای شما پس از راهاندازی مجدد کانتینر حفظ شوند.
- **پیکربندی پورت:** برای تغییر پورت پیشفرض `20128`، متغیر محیطی `PORT` را بازنویسی کنید.

## همچنین ببینید

- [راهنمای استقرار VM](../ops/VM_DEPLOYMENT_GUIDE.md) — راهاندازی VM + nginx + Cloudflare
- [راهنمای استقرار Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — استقرار در Fly.io
- [پیکربندی محیط](../reference/ENVIRONMENT.md) — مرجع کامل `.env`
