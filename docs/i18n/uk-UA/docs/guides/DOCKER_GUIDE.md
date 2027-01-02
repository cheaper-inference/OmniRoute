# 🐳 Docker Guide — OmniRoute (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Повний довідник із розгортання Docker. Для швидкого старту див. [розділ Docker у README](../README.md#-docker).

## Зміст

- [Швидкий біг](#quick-run)
- [З файлом середовища](#with-environment-file)
- [Docker Створити](#docker-compose)
- [Доступні профілі](#available-profiles)
- [Гартування тари](#container-hardening)
- [Налаштування інструментів хоста CLI, коли OmniRoute працює в Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [Виробництво Скласти](#production-compose)
- [Етапи Dockerfile](#dockerfile-stages)
- [Критичні змінні середовища](#critical-environment-variables)
- [Docker Compose with Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Швидкий тунель Cloudflare](#cloudflare-quick-tunnel)
- [Теги зображень](#image-tags)
- [Оновлення інформаційної панелі в Docker](#dashboard-updates-in-docker)
- [Доступність: за замовчуванням SQLite має одну репліку](#availability-default-sqlite-is-single-replica)
- [регіональні помилки Gemini всередині Docker](#gemini-regional-errors-inside-docker)
- [Важливі зауваження](#important-notes)

---

## Швидкий біг

> **Саморозміщення в одній команді?** Див. [Посібник із самостійного розміщення](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (опубліковано зображення + Redis, лише замикання, без вибору профілю). Швидкий запуск нижче — це шлях з одним контейнером для користувачів, які вже запускають Redis деінде.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## З файлом середовища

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
# Базовий профіль (без інструментів CLI)
docker compose --profile base up -d

# Профіль CLI (вбудовані Claude Code, Codex, OpenClaw)
docker compose --profile cli up -d

# Профіль хоста (передусім для Linux; монтує бінарні файли CLI хоста лише для читання)
docker compose --profile host up -d

# Вебпрофіль (Chromium/Playwright для постачальників вебсеансів)
docker compose --profile web up -d

# Поєднання CLI + допоміжного контейнера CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## Доступні профілі

OmniRoute постачається з профілями Compose для основних варіантів розгортання. Виберіть той, що відповідає вашому середовищу.

| Профіль              | Сервіс           | Коли використовувати                                                                                                                                    | Команда                                      |
| -------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (стандартний) | `omniroute-base` | Безголовий сервер / мінімальне середовище виконання без включених CLI постачальників                                                                    | `docker compose --profile base up -d`        |
| `cli`                | `omniroute-cli`  | Агентні робочі процеси, які викликають `omniroute providers/setup/doctor` і вбудовані CLI (Codex, Claude Code, Droid, OpenClaw)                         | `docker compose --profile cli up -d`         |
| `host`               | `omniroute-host` | Хости Linux, яким потрібен доступ до CLI хоста на кшталт `network_mode` шляхом монтування `~/.local/bin`, `~/.codex`, `~/.claude` тощо лише для читання | `docker compose --profile host up -d`        |
| `cliproxyapi`        | `cliproxyapi`    | Запуск допоміжного контейнера [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) на порту `8317` для проксування до зовнішніх CLI              | `docker compose --profile cliproxyapi up -d` |
| `web`                | `omniroute-web`  | Постачальники вебсеансів, яким потрібен браузер: `gemini-web`, `claude-web`, `claude-turnstile` (збирає `runner-web`, Chromium включено)                | `docker compose --profile web up -d`         |

> Можна поєднувати кілька профілів: `docker compose --profile cli --profile cliproxyapi up -d`.

## Гартування тари

Служби додатків `base`, `web`, `cli` і `host` у `docker-compose.yml` використовують `cap_drop: [ALL]` і параметр безпеки `no-new-privileges:true`. Образ запускається як некореневий користувач `node` і прослуховує на високих портах, тому йому не потрібні можливості Linux. Параметр безпеки не дозволяє процесам отримати привілеї через двійкові файли setuid.

Лише профіль `cli` монтує сокет Docker для автоматичного оновлення. Перегляньте [розділ Escape hatch: налаштуйте власний CLIs контейнера](#escape-hatch-configure-the-containers-own-clis-use-sparingly) щодо наслідків безпеки.

Коренева файлова система за замовчуванням залишається доступною для запису. Профіль `cli` записує конфігурацію CLI і кешує в домашній каталог контейнера, профіль `web` зберігає стан сеансу Chromium, а середовище виконання Next.js може записувати кеші за межами `/app/data`.

Щоб спробувати кореневу файлову систему лише для читання з профілем `base`, збережіть це як `docker-compose.override.yml` поруч із `docker-compose.yml`. Compose автоматично зчитує перевизначення.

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

Існуюче монтування `/app/data` залишається доступним для запису. Перевірте своє робоче навантаження, перш ніж використовувати це перевизначення у виробництві, оскільки йому може знадобитися запис в інші шляхи.

## Налаштування інструментів хоста CLI, коли OmniRoute працює в Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` і інформаційну панель** Зберегти конфігурацію** кнопка всі записи файлів, як `~/.codex/*.config.toml`. Ці шляхи означають лише щось на машині, де насправді працює CLI. Запустіть їх усередині контейнера, і запис потрапить у власний будинок контейнера (`/home/node` — зображення запускається `USER node`), де жоден хост CLI ніколи не прочитає його, і де він буде відкинутий у момент, коли контейнер буде створено заново.

OmniRoute виявляє це та відмовляється записувати з інструкціями замість того, щоб повідомити про успіх, який ви не можете використати: CLI завершує роботу `2`, а API відповідає `422` за допомогою `containerEphemeralTarget: true`.

### Рекомендовано: запустіть CLI на хості, OmniRoute у Docker

Контейнер обслуговує API; CLI налаштовує інструменти вашого хоста.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Це правильний вибір, коли Codex, Claude Code, Cursor або подібні працюють на вашому ноутбуці —, що є звичайним налаштуванням.

### Альтернатива: прив’язати каталоги конфігурації хоста (профіль `host` )

Якщо ви бажаєте, щоб контейнер сам записував вашу конфігурацію хоста, змонтуйте каталоги та вкажіть `CLI_CONFIG_HOME` в корені монтування. Профіль `host` вже робить це:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Прив’язане монтування – це те, що робить шлях надійним: OmniRoute читає `/proc/self/mountinfo` і дозволяє записувати до змонтованих шляхів (і до каталогів, дочірніми є монтуваннями, що є точною формою `/host-home` вище), але все ще відмовляється від немонтованих шляхів.

### Вихідний люк: налаштуйте власний CLIs контейнера (використовуйте економно)

Коли CLIs справді живе всередині контейнера (профіль `cli` ), запис є навмисним. Передайте `--allow-container-write` будь-якій команді `setup-*` або встановіть `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` для сервера. Запис продовжується з попередженням, що він не переживе контейнер.

> **Попередження безпеки — `cli` профіль + `docker.sock` монт.** Профіль `cli` прив’язує `/var/run/docker.sock`, щоб засіб автоматичного оновлення в контейнері міг відтворити стек із демона хоста (`src/lib/system/autoUpdate.ts` перевіряє цей сокет і пропускає шлях Docker, якщо його немає). Це розетка** межа довіри хост-корінь** : все, що може досягти його, керує демоном хоста Docker оскільки root — може створювати, перевіряти, зупиняти та видаляти будь-який контейнер на хості. Наслідки:
>
> 1. **Ніколи не відкривайте порт профілю `cli` для мережі.** Опублікуйте його на `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — доступний через локальну мережу профіль `cli` перетворює будь-який RCE на рівні інформаційної панелі на повний компромет. 2.** Не прив’язуйте додаткові каталоги хостів до профілю `cli`.** Сокет Docker плюс будь-яке подальше монтування дає контейнеру повний read/write для вашої файлової системи та конфігурації хоста. Якщо вам потрібен інструмент для перегляду проекту, запустіть його локально за допомогою двійкового файлу CLI — не монтуйте його в контейнер `cli`.
>
> Якщо вам не потрібне автоматичне оновлення в контейнері, залиште профіль `cli` вимкненим (`COMPOSE_PROFILES=core,redis` або коротше). Інші профілі не монтують розетку Docker.
>
> Див. `docs/security/MITM-TPROXY-DECRYPT.md` (git; не скомпільовано в `/docs`) для пов’язаної моделі загрози навколо MITM та `docs/security/SUPPLY_CHAIN.md` для бінарного ланцюга походження `codex`/`claude-code`/`droid`/`openclaw`.

## Сайдкар Redis

OmniRoute використовує Redis як основу для розподіленого обмежувача частоти запитів і спільного кешу. Сервіс `redis` **завжди визначено** у `docker-compose.yml` (він не має обмеження профілем) і запускається разом із будь-яким іншим профілем.

| Деталь                           | Значення                               |
| -------------------------------- | -------------------------------------- |
| Образ                            | `redis:7-alpine`                       |
| Ім’я контейнера                  | `omniroute-redis`                      |
| Внутрішній порт                  | `6379`                                 |
| Порт хоста (перевизначення)      | `REDIS_PORT` (типово `6379`)           |
| Прив’язка хоста (перевизначення) | `REDIS_BIND_HOST` (типово `127.0.0.1`) |
| Том                              | `omniroute-redis-data` → `/data`       |
| Перевірка працездатності         | `redis-cli ping` (інтервал 10 с)       |

Пов’язані змінні середовища:

- `REDIS_URL` — рядок підключення, що передається застосунку (типово `redis://redis:6379`).
- `REDIS_PORT` — зіставлення порту хоста для контейнера Redis.
- `REDIS_BIND_HOST` — інтерфейс хоста, на якому публікується порт. Типове значення — `127.0.0.1`.

> **Чому типово використовується інтерфейс зворотного зв’язку:** сайдкар працює без `requirepass`, а контейнери
> застосунку звертаються до нього через мережу compose (`redis:6379`) — опублікований порт
> потрібен лише для інструментів на боці хоста (`redis-cli`, локального `npm run dev`). Публікація на
> `0.0.0.0` відкрила б доступ до Redis без автентифікації для кожного хоста у вашій локальній мережі. Якщо ви встановлюєте
> `REDIS_BIND_HOST=0.0.0.0`, також додайте `--requirepass` до `command:` сервісу.

**Вимикати Redis** не рекомендовано (обмежувач частоти запитів перейде до резервного режиму в пам’яті). Якщо це необхідно, видаліть або закоментуйте блок сервісу `redis:` у `docker-compose.yml` чи масштабуйте його до нуля:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

Профіль `memory` запускає Qdrant як додаткове векторне сховище. Див. [Систему пам’яті](../frameworks/MEMORY.md), щоб дізнатися, коли її використовувати.

Нова інсталяція не потребує додаткових кроків: `docker compose --profile memory up -d` створює порожній том.

### Оновлення існуючого тому Qdrant

Qdrant не підтримує пропуск проміжних версій на одному вузлі: кожен запуск переміщує сховище з попереднього другорядного. Запуск поточного образу на старішому тому може припинитися під час запуску за допомогою `Failed to read segment state`. Перед початком створення нового файлу створюйте том `omniroute-qdrant-data` через останній патч кожного другорядного.

1. Зупиніть коляску та збережіть копію тому в поточному каталозі:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Запустіть кожну версію один раз по порядку. Цикл зупиняється на першій версії, яка не запускається або не стає готовою:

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

3. Запустіть коляску знову: `docker compose --profile memory up -d`.

Пропустіть версії, на яких уже працює ваш том. OmniRoute v3.8.55 і раніше поставляється Qdrant v1.12.4 і v3.8.56 поставляється v1.17.1; цикл починається з v1.17.1, оскільки він відкриває сховище, написане v1.12.4.

Якщо крок не вдасться, видаліть контейнер `qdrant-upgrade` та відновіть `qdrant-storage.tgz` у тому, перш ніж повторити спробу. OmniRoute тим часом продовжує працювати: пошук повертається до локального магазину, коли Qdrant недоступний.

## Виробництво Скласти

Для ізольованого робочого знімка, що працює разом із dev, використовуйте `docker-compose.prod.yml`.

| Деталь                                  | Значення                                                                              |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| Файл                                    | `docker-compose.prod.yml`                                                             |
| Порт приладової панелі за замовчуванням | `PROD_DASHBOARD_PORT=20130` (відображається на внутрішній `${DASHBOARD_PORT:-20128}`) |
| Порт API за замовчуванням               | `PROD_API_PORT=20131`                                                                 |
| Зображення                              | `omniroute:prod` (створено з цілі `runner-cli` )                                      |
| контейнер Redis                         | `omniroute-redis-prod` (`redis:8.8.6`, виділений том `redis-prod-data` )              |
| Обсяг даних                             | `omniroute-prod-data` (іменований, зберігається під час перебудов)                    |
| Перевірки стану здоров'я                | `node healthcheck.mjs` + `redis-cli ping`, з `depends_on` закритим на здоров’я Redis  |

Як використовувати:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Стек продукту працює паралельно з компонуванням розробника (різні імена контейнерів, порти та томи), тому ви можете продовжувати локальні ітерації, поки робочий процес не працює.

## Етапи Dockerfile

Репозиторій надсилає багатоетапний Dockerfile (`Dockerfile`). Виявлено чотири етапи; виберіть правильний `target` для вашого випадку використання.

| етап          | Базове зображення     | призначення                                                                                                                                                                                                                                                                                                  |
| ------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `builder`     | `node:26-trixie-slim` | Встановлює deps (`npm ci --legacy-peer-deps`) і запускає `npm run build` (Turbopack за замовчуванням — див. Ресурси часу збірки нижче)                                                                                                                                                                       |
| `runner-base` | `node:26-trixie-slim` | Робочий час виконання з автономним виходом Next.js.** Немає постачальника CLIs в комплекті.**                                                                                                                                                                                                                |
| `runner-cli`  | `runner-base`         | Додає `git`, `docker.io`, `docker-compose` і глобальний CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Виберіть це для агентських робочих процесів.**                                                                                                                            |
| `runner-web`  | `runner-base`         | Додає Playwright + браузер Chromium (`--with-deps`) для постачальників веб-сеансів: `gemini-web`, `claude-web`, `claude-turnstile`.** Виберіть це, якщо користуєтеся цими постачальниками** — звичайне зображення не виконується під час запиту без нього (див. примітку `-web` у розділі «Канали випуску»). |

Створіть певну ціль вручну:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Загартований (DHI) варіант

`Dockerfile.hardened` — це зображення для підключення до розгортання лише проксі. Він копіює програму OmniRoute із образу `runner-base` у закріплене дайджестом Docker Hardened Images (DHI) Node runtime і працює як UID/GID `1000:1000`. Варіант ще не має опублікованого тегу. Створіть його локально після входу в `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

Середовище виконання постачається без оболонки, npm, libsecret або пакетного постачальника CLIs. Функції, які запускають ці CLIs, встановлюють вбудовані служби через npm, читають зв’язку ключів Linux через libsecret або виконують команди через `sh` недоступні. Перебудуйте та повторно розгорніть із хосту, щоб оновити образ. Інформаційна панель не може оновити його на місці. Зображення пропускає `check-permissions.sh`, тому воно не попереджає про обсяг даних, який неможливо записати, і не застосовує зміни базового шляху під час виконання.

### Ресурси часу створення

Три аргументи збірки контролюють вартість етапу `builder`. Вони призначені лише під час збирання — `OMNIROUTE_MEMORY_MB` (нижче) — це окрема ручка під час виконання.

| Побудувати арг              | За замовчуванням | Ефект                                                                                                  |
| --------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------ |
| `OMNIROUTE_USE_TURBOPACK`   | `0`              | `0` збирається за допомогою webpack: менша пікова пам’ять, повільніше. `1` підключається до Turbopack. |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`           | V8 купа стелі (`--max-old-space-size`) для породженого `next build`.                                   |
| `OMNIROUTE_BUILD_WORKERS`   | `2`              | Подає `CIRCLE_NODE_TOTAL`; Далі отримує `workers = N - 1` для збору даних сторінки.                    |

`OMNIROUTE_BUILD_WORKERS` — це той, який потрібно підвищити на великому будівельнику, і той, кого підозрюють, коли обмежена збірка вмирає** після** `✓ Compiled successfully`. Кожен процес обробки даних сторінки є окремим процесом, як і сам батьківський `next build` ; живе відтворення VPS (проблема #7518) виміряло пік RSS кожного процесу на ~ 4,5 GB незалежно від прапора купи `NODE_OPTIONS` (Turbopack компілюється в пам’яті native/Rust поза купою V8). За замовчуванням `2` (→ 1 робочий, 2 процеси загалом) призначено для 16 GB / 4 vCPU бігунів, розміщених на GitHub, які використовує конвеєр публікації. У `8` (→ 7 робочих) цьому бігуну не вистачило пам’яті, і buildkit не виконав крок з `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 робочих) все ще не підходили, коли RSS для кожного процесу було виміряно безпосередньо замість висновку. `tests/unit/docker-build-memory-budget.test.ts` виконує арифметику щодо виміряної цифри та не виконується, якщо будь-яка ручка переростає бігун.

Turbopack компілюється у рідній пам’яті Rust, яка живе** назовні** купа V8, тому `OMNIROUTE_BUILD_MEMORY_MB` не обмежує її. На хості зі стелею пам’яті збірка виконується SIGKILLed за допомогою OOM killer без жодного тексту помилки — він просто зупиняється в середині `Creating an optimized production build`, що читається як зависання, а не брак пам’яті. Ось чому `Dockerfile` за замовчуванням має webpack (`OMNIROUTE_USE_TURBOPACK=0`), на відміну від `npm run dev` / `npm run build`, де Turbopack є кодом за замовчуванням: чистий `docker build .` без аргументів побудови (те, що запускають Railway та інші хости, які запускаються одним клацанням миші) не повинен мовчки померти на компонувальникі з обмеженою пам’яттю. Опубліковані зображення вже явно передають `OMNIROUTE_USE_TURBOPACK=0` у `docker-publish.yml`. На конструкторі з великою кількістю RAM виберіть Turbopack для швидшої збірки:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` увімкнено, тому `next build` запускає батьківський елемент** і** робочий процес, і кожен вшановує `OMNIROUTE_BUILD_MEMORY_MB` окремо. Розмір стелі контейнера повинен бути приблизно вдвічі вище, а не один раз.

Виміряно на цьому дереві (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Пакетувальник | Стеля контейнера | Результат                                |
| ------------- | ---------------- | ---------------------------------------- |
| Turbopack     | 8 GiB / 16 GiB   | ООМ-вбив на обох, мовчки                 |
| webpack       | 8 GiB            | build worker SIGKILLed                   |
| webpack       | 12 GiB           | вдалося, досягнувши максимуму в 11,1 GiB |

### Стандартні параметри часу виконання

Типові значення, експортовані `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Поведінка пам'яті в Docker:

- Зображення встановлює `OMNIROUTE_MEMORY_MB=1024` та отримує з нього `NODE_OPTIONS=--max-old-space-size=1024`.
- Фактичний серверний процес запускається автономним засобом запуску, який читає `OMNIROUTE_MEMORY_MB` та додає `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- Node використовує останнє повторюване значення `--max-old-space-size`, тому налаштування `OMNIROUTE_MEMORY_MB` контролює ефективне обмеження купи Docker.
- Оскільки образ завжди встановлює його, власний калібрований за допомогою ОЗП запасний засіб запуску ніколи не застосовується під Docker. Підніміть його явно для робочого навантаження (таблиця нижче). `2048` все ще замалий для агента кодування `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Час виконання RAM для агентів кодування

1 GiB Docker за замовчуванням — це мінімальний рівень dashboard/light-chat, а не робочий розмір. Довгі тіла `POST /v1/responses` (сотні повідомлень, десятки інструментів) зберігають кілька графів у пам’яті під час стиснення. Два запити ~ 3 MiB / ~ 750k-токенів, що перекриваються, призупинили V8 на** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`), а також 16 GiB cgroup OOM. Дивіться [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Розмір** cgroup `--memory` над купою** рідні буфери —, SQLite і проміжні компоненти стиснення знаходяться поза V8.

| навантаження                             | `OMNIROUTE_MEMORY_MB`                | Контейнер/cgroup       | Примітки                                                                                                         |
| ---------------------------------------- | ------------------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Інформаційна панель, один легкий чат     | `1024` (зображення за замовчуванням) | ≥2 GiB                 |                                                                                                                  |
| Один агент кодування (Claude/Codex/Grok) | `8192`                               | ≥10 GiB                | Типовий односеансний `/v1/responses`                                                                             |
| Два одночасних довгих `/v1/responses`    | `10240`–`12288`                      | ≥12–16 GiB             | Виміряне переривання V8 у ~ 12 GiB                                                                               |
| Три одночасних довгих контексти +        | не на одному процесі                 | serialize / більше RAM | Допуск у важку вагу за замовчуванням становить 1 у польоті; підвищення його без RAM повторно вводить переривання |

`omniroute serve` на голому металі калібрує ~ 35% від RAM (затиснутий `[512, 4096]`), коли `OMNIROUTE_MEMORY_MB`** не встановлено** . Docker завжди встановлює `1024`, щоб калібрування ніколи не запускалося в офіційному образі.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Критичні змінні середовища

Окрім типових значень, задокументованих у [ENVIRONMENT.md](../reference/ENVIRONMENT.md), під час роботи в Docker найважливішими є такі змінні:

| Змінна                        | Призначення                                                                                                                                                                                                                                                                                 | Типове значення              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Спільний секрет для мосту WebSocket. **Обов’язковий у виробничому середовищі** — задайте надійний випадковий рядок.                                                                                                                                                                         | не задано (потрібно вказати) |
| `REDIS_URL`                   | Рядок підключення до серверної частини обмежувача частоти запитів / кешу                                                                                                                                                                                                                    | `redis://redis:6379`         |
| `REDIS_PORT`                  | Порт хоста для контейнера Redis, що входить до комплекту                                                                                                                                                                                                                                    | `6379`                       |
| `REDIS_BIND_HOST`             | Інтерфейс хоста, на якому публікується порт Redis із комплекту (loopback, якщо ви не додасте AUTH)                                                                                                                                                                                          | `127.0.0.1`                  |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Шлях на хості, змонтований у профіль `cli` за адресою `/workspace/omniroute` для робочих процесів самооновлення                                                                                                                                                                             | `.` (поточний каталог)       |
| `OMNIROUTE_MEMORY_MB`         | Граничний розмір купи Node під час виконання для автономного сервера Docker; перевизначає наведене вище типове значення образу. Агенти програмування: `8192`+ (див. [оперативна пам’ять середовища виконання](#runtime-ram-for-coding-agents)).                                             | `1024`                       |
| `DASHBOARD_PORT` / `API_PORT` | Перевизначає відкриті порти для панелі керування (20128) та API (20129)                                                                                                                                                                                                                     | `20128` / `20129`            |
| `APP_BIND_HOST`               | Інтерфейс хоста, на якому docker-compose публікує порти панелі керування/API/live-WS. Якщо `REQUIRE_API_KEY=false` (типове значення), `0.0.0.0` відкриває анонімний проксі `/v1` для локальної мережі — розширюйте доступ лише з `REQUIRE_API_KEY=true` або за наявності зворотного проксі. | `127.0.0.1`                  |
| `CLIPROXY_BIND_HOST`          | Інтерфейс хоста, на якому docker-compose публікує допоміжний контейнер `cliproxyapi` — його том даних містить облікові дані постачальника.                                                                                                                                                  | `127.0.0.1`                  |
| `OMNIROUTE_PLUGINS_DIR`       | Каталог, який сканер плагінів середовища виконання зчитує та використовує для встановлення. Задайте його, коли плагіни монтуються через bind mount: типове значення залежить від `HOME`, яку образ може не експортувати.                                                                    | `~/.omniroute/plugins`       |
| `OMNIROUTE_BASE_PATH`         | Підшлях URL, коли застосунок опубліковано за зворотним проксі (наприклад, `/omniroute`)                                                                                                                                                                                                     | _(порожньо = корінь)_        |
| `NEXT_PUBLIC_BASE_URL`        | Загальнодоступний origin браузера, включно з підшляхом (наприклад, `https://host/omniroute`)                                                                                                                                                                                                | не задано                    |
| `PROD_DASHBOARD_PORT`         | Порт панелі керування на стороні хоста для `docker-compose.prod.yml`                                                                                                                                                                                                                        | `20130`                      |
| `CLIPROXYAPI_PORT`            | Порт на стороні хоста для допоміжного контейнера `cliproxyapi`                                                                                                                                                                                                                              | `8317`                       |

## Зворотний проксі на підшляху (Traefik / nginx)

Next.js `basePath` скомпільовано в окремий пакет. OmniRoute записує запечене значення у дозорний файл у корені програми (записується під час `npm run build`; читається `scripts/docker/ensure-docker-base-path.mjs`) і порівнює його з `OMNIROUTE_BASE_PATH` під час запуску контейнера. Коли вони відрізняються, а образ було створено для кореня домену, точка входу переписує автономні маніфести, вбудовані літерали `basePath`/`assetPrefix` (наступні 16 рендерять SSR ресурс URLs лише з `assetPrefix` — патчер відображає підшлях до нього), запечений ресурс `/_next/static` URLs (маніфести посилання на клієнта, імпорт медіафайлів, попередньо відрендерені сторінки помилок) і клієнт `process.env` shim перед запуском `node dev/run-standalone.mjs`.

### Створити збірку (рекомендовано)

Встановіть обидві змінні в `.env`, а потім перебудуйте, щоб образ і середовище виконання узгоджувалися:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` пересилає `OMNIROUTE_BASE_PATH` як Docker build-arg і як змінну середовища виконання.

### Підшлях до попередньо зібраного кореневого образу +

Опубліковані зображення `cheaperinference/omniroute:*` створено для кореня домену. Ви все ще можете встановити `OMNIROUTE_BASE_PATH` під час виконання; контейнер виправляє пакет один раз під час запуску. Поєднайте його з відповідним публічним джерелом:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Налаштуйте зворотний проксі для пересилання** повний** зовнішній шлях (не знімайте префікс). Traefik має скеровувати `PathPrefix(`/omniroute `)` до контейнера без `StripPrefix`, тому Next.js отримує `/omniroute/...` та обслуговує активи від `/omniroute/_next/...`.

Перевірка працездатності Docker перевіряє полегшену кінцеву точку життєвого циклу `/healthz` із префіксом active `OMNIROUTE_BASE_PATH`. `/api/monitoring/health` залишається доступним для діагностики human/dashboard ; щоб спрямувати контейнер HEALTHCHECK назад на нього (наприклад, для глибокого контролю за здоров’ям), встановіть `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Цей шлях є a** глибокий** перевірити (DB + моніторинговий підсумок) — підходить для Docker нечасто `HEALTHCHECK` якщо ви знову ввімкнете, але** ні** для інтервалів Kubernetes `livenessProbe`.

Для оркестрантів (Kubernetes, Nomad тощо):

| Зонд                   | Віддаю перевагу                                                                 | Уникайте                                                           |
| ---------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Жвавість               | HTTP `GET /livez` або TCP на головному порту (`PORT`, за замовчуванням `20128`) | `/api/monitoring/health` як жвавість                               |
| Готовність             | HTTP `GET /healthz`                                                             | Короткі тайм-аути, які вважають, що цикл подій зайнятий як мертвий |
| Глибокий / чорний ящик | `/api/monitoring/health`                                                        | —                                                                  |

`/healthz` звітує про життєвий цикл процесу (`ok` / `starting` / `stopping`). `/livez` є лише активним процесом (200 щоразу, коли обробник може працювати; він не чекає готовності). Обидва все ще працюють у тому самому циклі подій Node, що й обробка запитів, тому пов’язаний з ЦП каталог або робота зі стисненням може затримати їх — busy ≠ dead. Віддавайте перевагу живості TCP якщо тайм-аут зондів HTTP. Повні вказівки щодо зондування: [Керівництво з моніторингу — Рекомендації щодо зондування Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

OmniRoute можна безпечно відкрити за допомогою автоматичної підготовки SSL Caddy. Переконайтеся, що запис DNS A вашого домену вказує на IP вашого сервера.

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

Caddy встановлює стандартні заголовки пересилання для верхнього контейнера. OmniRoute використовує `NEXT_PUBLIC_BASE_URL` як канонічне загальнодоступне джерело для зворотних викликів OAuth і згенерованих загальнодоступних посилань; автентифіковані записи на інформаційній панелі використовують запити того самого джерела, а також пов’язаний із сеансом захист CSRF. Увімкніть `OMNIROUTE_TRUST_PROXY` лише для розширених розгортань, де ви навмисно хочете, щоб OmniRoute отримував загальнодоступне джерело з надійних перенаправлених заголовків замість явної конфігурації.

## Швидкий тунель Cloudflare

Підтримка панелі керування для розгортань Docker включає **Cloudflare Quick Tunnel**, який можна запустити одним натисканням у `Dashboard → Endpoints`. Під час першого ввімкнення `cloudflared` завантажується лише за потреби, запускається тимчасовий тунель до вашої поточної кінцевої точки `/v1`, а згенерована URL-адреса `https://*.trycloudflare.com/v1` відображається безпосередньо під вашою звичайною публічною URL-адресою.

Панелі тунелів кінцевих точок (Cloudflare, Tailscale, ngrok) можна показувати або приховувати через `Settings → Appearance`, не змінюючи стан активного тунелю.

### Примітки щодо тунелю

- URL-адреси Quick Tunnel є тимчасовими та змінюються після кожного перезапуску.
- Quick Tunnels не відновлюються автоматично після перезапуску OmniRoute або контейнера. За потреби повторно ввімкніть їх із панелі керування.
- Кероване встановлення наразі підтримує Linux, macOS і Windows на `x64` / `arm64`.
- Керовані Quick Tunnels за замовчуванням використовують транспорт HTTP/2, щоб уникнути надмірних попереджень про буфер UDP для QUIC в обмежених контейнерних середовищах. Установіть `CLOUDFLARED_PROTOCOL=quic` або `auto`, якщо потрібен інший транспорт.
- Образи Docker містять системні кореневі сертифікати CA та передають їх керованому `cloudflared`, що запобігає помилкам довіри TLS під час початкового запуску тунелю всередині контейнера.
- Установіть `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`, якщо хочете, щоб OmniRoute використовував наявний виконуваний файл замість завантаження нового.

## Теги зображень

| Зображення                   | Тег      | Розмір             | опис                                                        |
| ---------------------------- | -------- | ------------------ | ----------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB стиснутий | Найвищий** опубліковано** стабільний SemVer (не git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB стиснутий | Закріпіть цей клас тегів для GitOps                         |

Ті самі зображення публікуються в трьох репозиторіях з однаковими дайджестами для кожної архітектури: `cheaperinference/omniroute` (Docker Hub, організація Cheaper Inference, починаючи з 3.8.53), `ghcr.io/cheaper-inference/omniroute` і застарілий `diegosouzapw/omniroute`, який зберігає свою історію витягувань і продовжує отримувати кожен випуск. Існуючі розгортання `diegosouzapw/omniroute` постійно оновлюються; перемикати назву зображення необов’язково. Канал попередньої версії `:next` / `:next-web`, наведений нижче, опубліковано лише для `diegosouzapw/omniroute` і GHCR.

Мультиплатформний маніфест: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker автоматично вибирає відповідну архітектуру; передайте `--platform linux/amd64` якщо вам потрібно примусово запустити емуляцію AMD64 на хостах ARM.

<a id="release-channels"></a>

### Канали випуску

OmniRoute публікує окремі канали Docker для стабільних випусків, активного тестування гілок випуску та збірок для розробки.

| Канал                           | Джерело                                     | Мінливість                      | Рекомендоване застосування                                                                                                                                |
| ------------------------------- | ------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | випуск Signed/versioned                     | Незмінний                       | Виробничі розгортання, які закріплюють точний випуск                                                                                                      |
| `:latest` / `:latest-web`       | Найвищий** опубліковано** стабільний SemVer | Змінний стабільний покажчик     | Слідкує за стабільними випусками** після** завдання для публікації SemVer яке виконує —** ні** відстежувати `main` або неопубліковані коміти `release/v*` |
| `:next` / `:next-web`           | Поточна гілка `release/v*` за умовчанням    | Змінний покажчик перед випуском | Тестування виправлень, які потрапили в гілку активного випуску, але ще не в стабільному випуску                                                           |
| `:main` / `:main-web`           | гілка `main`                                | Змінний покажчик розвитку       | Лише тестування розробки та інтеграції                                                                                                                    |

#### Провайдери веб-сесій: зображення `-web`

Кожен вищезазначений канал виконує функцію тегу `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), створеного з етапу `runner-web` — того самого зображення плюс Playwright і браузер Chromium. Звичайне зображення кораблів** без** хром; `gemini-web`, `claude-web` і `claude-turnstile` це потрібно.

Помилка відкладена, а не під час запуску: ці постачальники перелічують свої моделі та відображаються як підключені на інформаційній панелі, і лише перший запит завершується помилкою з

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Якщо ви користуєтеся цими провайдерами, витягніть тег `-web` каналу, на якому ви вже перебуваєте, — більше нічого не зміниться. Під час інсталяції npm/CLI (без зображення Docker ) еквівалентною відсутньою частиною є двійковий файл браузера: запустіть `npx playwright install chromium` на хості.

#### Використання каналу попередньої версії

Канал `next` перебудовується під час кожного натискання на поточну гілку `release/v*` за замовчуванням і публікується як для AMD64 так і для ARM64. Старі гілки обслуговування не можуть перезаписати його. Канал надає зображення, яке можна витягнути, для виправлень, які об’єднано в гілку активного випуску, перш ніж буде вирізано наступний стабільний тег.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Для Docker Compose замініть тег зображення, який використовується вибраним профілем, а потім витягніть і повторно створіть службу:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Безпека і відкат

`next` — це плаваючий канал попередньої версії. Він може змінитися під час будь-якого натискання на гілку активного випуску, і є** не підтримується для виробничого використання** . Закріпіть дайджест зображення під час оцінки конкретної збірки:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Перед тестуванням зробіть резервну копію тома даних OmniRoute або підключеного каталогу даних. Щоб повернути назад, відновіть раніше використовувану стабільну версію або дайджест і повторно створіть контейнер:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Збірка реліз-гілки ніколи не може перемістити `latest`; тільки прийнятна стабільна семантична версія може просувати стабільний покажчик. Зображення `next` зберігають перевірку образу випуску та блокування КРИТИЧНОЇ вразливості.

**`latest` не є валютною гарантією для git.** Об’єднані виправлення на `main` або на активній гілці `release/v*` є** ні** у `:latest` доки не буде опубліковано стабільний образ SemVer і завдання публікації не сприятиме `:latest` (той самий дайджест, що й SemVer). Якщо `latest` виглядає замороженим, а GitHub вже показує виправлення, витягніть `:next`, щоб перевірити гілку випуску, або зачекайте на тег SemVer.

| Ви хочете                                                                                        | використання                                 |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| GitOps / виробництво, яке не повинно дрейфувати                                                  | Закріпити `:X.Y.Z` (або дайджест зображення) |
| Слідкуйте за опублікованими стабільними версіями та приймайте повторне створення кожного випуску | `:latest`                                    |
| Тестуйте невипущені коміти `release/v*`                                                          | `:next` (не виробництво)                     |
| Тест `main`                                                                                      | `:main` (не виробництво)                     |

## Оновлення панелі керування в Docker

Контейнер, створений з опублікованого образу, не може замінити сам себе. Коли OmniRoute виявляє, що працює всередині
контейнера (немає робочої копії `.git`, це не встановлення через npm), банер оновлення на головній панелі керування показує
команду, яку потрібно виконати на хості, замість інструкцій npm/git, а також кнопку копіювання:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Назва сервісу береться з `AUTO_UPDATE_SERVICE` (за замовчуванням `omniroute` — сервіс у
`docker-compose.selfhost.yml`). `pull` оновлює лише рухомий тег (`latest`, `next`); якщо використовується зафіксований
тег `:X.Y.Z`, спочатку змініть його.

### Оновлення одним натисканням за допомогою тригерного файлу на хості

Щоб кнопка **Оновити зараз** продовжувала працювати без монтування `/var/run/docker.sock` (що надає контейнеру
root-доступ до хоста — див. попередження щодо профілю `cli` вище), задайте `DOCKER_UPDATE_TRIGGER_FILE` для сервісу
OmniRoute і запустіть спостерігач на хості:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Шлях має бути всередині `DATA_DIR` (відносні значення обчислюються відносно нього); усі інші шляхи
відхиляються. Після цього кнопка **Оновити зараз** записує `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` у цей
файл, повертає відповідь `202`, а панель керування опитує `/api/system/version`, доки нова версія не запрацює,
після чого перезавантажується. У цьому режимі OmniRoute ніколи не виконує команди оболонки або Docker. Як і для будь-якої дії
оновлення, запит приймається лише від клієнтів у loopback/LAN.

Каталог даних, змонтований через bind mount, надає хосту стабільний шлях для спостереження. Приклади модулів `systemd`
(замініть `/srv/omniroute` на каталог, що містить ваш compose-файл і `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Стежити за запитами на оновлення з панелі керування OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Завантажити та повторно створити контейнер OmniRoute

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

Сервіс видаляє запит перед завантаженням образу, тому невдалий запуск не спричиняє зациклення. Без
`DOCKER_UPDATE_TRIGGER_FILE` панель керування й надалі використовує сценарій із ручним виконанням команди.

## Доступність: за замовчуванням SQLite має одну репліку

Stock Docker / Kubernetes OmniRoute є** один процес Node + один запис SQLite** . Висока доступність є** не підтримується** на цій топології.

| обмеження                             | наслідок                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Одиночна репліка                      | робити** ні** масштабувати розгортання запасів, спрямовуючи репліки на один файл SQLite. SQLite серіалізує записи, але локальні обмеження процесу та кеші OmniRoute не узгоджені, і відновлення бази даних може залишити інший процес запису в старий файл. На мережевих томах, таких як NFS або CIFS, файл може бути пошкоджений.       |
| Повторне створення / перезапуск       | **Повне відключення** SSE під час польоту, сеансів приладової панелі та стану в пам’яті. Кожен підключений клієнт відключається. Нові запити під час вікна пустої кінцевої точки отримують зворотний проксі**`502 Bad Gateway: Unknown error`** , а не OmniRoute JSON — клієнти не можуть відрізнити це від збою постачальника (#11015). |
| Той самий цикл подій, що й `/healthz` | Завантажений каталог або стиснення можуть затримувати зонди. У Kubernetes короткий тайм-аут живучості може призвести до перезапуску kubelet** тільки** репліка.                                                                                                                                                                          |

**Матриця зонда** (див. також [рекомендації щодо зонда Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Зонд          | Цільова                                                             | Не використовувати                                                 |
| ------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Жвавість      | TCP на `PORT` (за замовчуванням `20128`) або м’який HTTP `/healthz` | `/api/monitoring/health`                                           |
| Готовність    | HTTP `GET /healthz`                                                 | Короткі тайм-аути, які вважають, що цикл подій зайнятий як мертвий |
| Глибина / люд | `/api/monitoring/health`                                            | Живучість автоматизованого kubelet                                 |

**Оновлення:** очікувати падіння кожного сеансу. Злийте клієнтів, якщо можете; немає постійного оновлення для SQLite за замовчуванням. політики перезапуску Docker перезапускають контейнер, який завершує роботу. Звіт `HEALTHCHECK` `unhealthy` сам по собі не перезапускає запущений контейнер.

Готові маніфести та діаграма Helm доступні в `deploy/kubernetes/` та `deploy/helm/omniroute/` — див. [посібник із розгортання Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Фрагмент Kubernetes для a** одна репліка** (Потрібне повторне створення; не створюйте `replicas` для одного файлу SQLite ):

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

`preStop` sleep дозволяє kube видаляти кінцеві точки служби перед SIGTERM так** новий** рух зупиняється, вражаючи процес вмирання. Під час польоту `/v1/responses` SSE витрачається до `SHUTDOWN_TIMEOUT_MS` (за замовчуванням 30 с) через оренду надлишкового доступу (#11015). Нові запити, які все ще досягають процесу, отримують `503` + `Retry-After: 5`. Проміжок «Відтворити порожню кінцеву точку», доки заміна не стане готовою, залишається важким збоєм — який є топологією SQLite, а не неправильною конфігурацією зонда.

Зовнішній Postgres / багатозаписний HA є** ні** задокументований запасний шлях. Якщо вам потрібен HA, збережіть одну репліку або запустіть топологію, яку проект перевірив і задокументував окремо. Робота Postgres/MySQL живе в [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Поки це кораблі, єдиний підтримуваний спосіб розмноження** великий** Ємність `/v1/responses` — це N незалежних процесів (наступний розділ), а не `replicas > 1` на один том.

## Масштабування: N незалежних процесів

### право власності на ротацію токенів Codex

Копії одного облікового запису Codex не повинні самостійно використовувати його одноразовий маркер оновлення. Для екземплярів, які використовують лише синхронізовані облікові дані, установіть `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (псевдонім `cx`). Залиште його не встановленим для власника єдиної ротації. Кожен процес потребує власного `DATA_DIR`; цей параметр не надає спільний доступ SQLite і не забезпечує синхронізацію маркерів чи розподілене блокування.

Пасивний екземпляр повторно зчитує з’єднання, коли потрібне оновлення, і приймає лише інший, непрострочений маркер доступу. В іншому випадку оновлення буде вимкнено без закінчення терміну дії або дезактивації з’єднання чи підрахунку помилки вимикача оновлення. Справжні помилки автентифікації вгорі все ще використовують звичайний облік помилок, експоненціальне відновлення та звичайну помилку клієнта; деактивація облікового запису залишається постійною. Синхронізуйте повернуті маркери власника до закінчення терміну дії маркерів доступу (за умовчанням проактивне оновлення становить п’ять хвилин) або повторно імпортуйте файл автентифікації Codex. Пасивний імпорт зберігає надані маркери без перевірки їх у кінцевій точці маркера. Ручне оновлення dashboard/API повертає `409 refresh_disabled`; нові логіни для входу OAuth не змінюються. Див. [посилання на середовище](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Один процес Node є** одна купа V8** . Два агенти кодування ~ 3 MiB / ~ 750k-токенів `POST /v1/responses` (RTK + Caveman) переривають цю купу на ~ 12 Gi (`FATAL ERROR: Reached heap limit`) і можуть OOM 16 Gi cgroup. Дивіться [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Це вимірювання є a** пам'ять-бюджет** попередження, а не продукт hard-max двох одночасних довгих `/v1/responses`. Допуск у важкий чат обмежується автоматично отриманим байтовим бюджетом прийому (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) розміром від тієї самої межі V8/cgroup — перекриває його вгору (або встановлює застаріле обмеження кількості запитів `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` ) для процесу вже заданого розміру, що повторно вводить переривання. Невеликі чати, `/healthz`, `/v1/models` і MCP є** ні** в цій кепці.

### Однопроцесний: більше двох довгих `/v1/responses`

А** здоровий** процес (купа нижче `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, за замовчуванням `0.75`)** травень** запустіть більше двох одночасних довгих `POST /v1/responses`, коли в бюджеті всього процесу (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) ще є місце. Тіла на `OMNIROUTE_CHAT_LARGE_BODY_BYTES` або вище (за замовчуванням 256 KiB) беруть ту саму важку оренду, що й запити з великою структурою, і використовують той самий вихід [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Десятки одночасних довгих клієнтів SSE (операторам часто потрібно 40–50) — це a** пам'ять-бюджет** питання — розмір купи + primary/headroom слоти + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — не жорстке обмеження «макс. 2» продукту. Натиснута купа все ще скидається за допомогою `503` який можна повторити, тому #7849 не повертається.

до** множити купи** (незалежні старі простори V8)** сьогодні** :

| робити                                                                                                                                       | не треба                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| бігти** N containers/pods** , кожен зі своїм** власні** `DATA_DIR` / обсяг                                                                   | Встановити `replicas > 1` для одного файлу SQLite                             |
| Розмір важкий in-flight + -headroom from heap/flight-byte budget; 1–2 — це консервативне значення за замовчуванням #7849, а не жорсткий макс | Надайте одному процесу 8 × RAM і необмежену кількість                         |
| Додатково: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` для** лічильники спільних квот**                                             | Розглядайте Redis як спільний SQLite — яким це не так                         |
| Дублюйте секрети постачальника в кожному екземплярі (або приймайте розділені інформаційні панелі)                                            | Очікуйте одну інформаційну панель / один журнал викликів для всіх екземплярів |
| Передня з будь-яким балансиром навантаження; липкий за допомогою ключа API або сесії достатньо                                               | Потрібне проміжне програмне забезпечення, що відповідає розміру постачальника |

Спорідненість сеансу з обліковим записом також можна поділити через Redis: установіть `OMNIROUTE_SESSION_AFFINITY_STORE=redis` і `REDIS_URL` для кожного процесу з однаковим `REDIS_KEY_PREFIX` і позитивним налаштуванням `sessionAffinityTtlMs`. Піни розв’язують хешовані ідентифікаційні дані облікових записів використання для відповідного локального з’єднання кожного процесу, тому облікові записи OAuth із відповідними метаданими ідентичності не потребують відповідного з’єднання IDs. Відомі ідентифікатори облікових записів мають перевагу над суперечливими локальними IDs у роздільній здатності PIN-коду та захищеному виселенні; записи без ідентичності (або вигнання абонентів без ідентичності) зберігають застарілий ID guard. Облікові записи без стабільного ідентифікатора використання все одно потребують відповідності IDs. помилки Redis або виклики, що перевищують 100 мс, повертаються до локального SQLite. Кожне сховище зв’язків Redis обмежує невиконані операції до 8, обходить Redis негайно, коли він заповнений, і звільняє слоти лише тоді, коли базова робота встановлюється, а не в крайній термін виклику. Під час збою Redis немає спільної правди: кожен екземпляр повертається до своєї локальної приналежності, сеанси можуть повторно закріплюватися один раз на екземпляр, а екземпляри можуть розходитися. Липкість знову конвергує через Redis, коли вона відновлюється. Тайм-аут обмежує очікування, а не надісланий EVAL, який може прийти після резервного варіанту. Записи маршрутизації порівнюють точне значення, яке спостерігається рішенням маршрутизації, а не нове читання часу мутації; спостережуваний промах або резервне спостереження SQLite порівнюється як відсутність ключа Redis. Застарілі піни замінюються в одному CAS, тому пізня команда не може замінити або видалити новіший інший пін. Redis читає атомарно, повертає значення та залишок сервера TTL; позитивний PTTL (або відсутність терміну дії) визначає життєдіяльність, а не позначку часу JSON автора чи годинник читача. Локальні знімки відображають цей залишок TTL у локальний кінцевий термін; існуючі ключі JSON залишаються доступними для читання, а їхні необроблені байти зберігаються для CAS. Redis є єдиним джерелом правди, поки відповідає. Підтверджені спільні зміни, торкання та видалення видаляють локальний запис, ніколи не встановлюють і не оновлюють його. SQLite на шляху Redis зберігає лише власні резервні рішення цього екземпляра від помилок Redis, тайм-аутів або насичення доступу, обмеженого TTL, як і раніше. Відсутність локального PIN-коду під час пізнішого збою коштує одного нового вибору (одного промаху оперативного кешу), а не неправильного або видаленого облікового запису. Відхилені upserts повертають спільний переможець і його решту TTL атомарно: звичайний вибір повторно перевіряє відображений локальний крайній термін і використовує ще живого прийнятного переможця, торкаючись використання та реєстрації для цього облікового запису без іншого спільного запису. Якщо він недоступний, вибір зберігає локального кандидата, залишає спільний PIN-код без змін і видає одне повідомлення про налагодження. Відхилений CAS не пише SQLite; помилки Redis, тайм-аути або перенасичення доступу застосовують замість цього існуючу локальну операцію. Якщо відповідь на надіслану мутацію надходить після тайм-ауту (прийнято, відхилено чи помилка), синхронне порівняння та видалення точного серіалізованого значення видаляє лише байт-ідентичний запасний рядок тайм-ауту. Немає очікування між цим порівнянням і видаленням; новіший запис про збій зберігається. Захищене вилучення видаляє власний локальний PIN-код невдалого облікового запису, навіть якщо Redis вимкнено, і очищає його знову після підтвердженого спільного виселення. Очікуючі попередні спільні відповіді не можуть відновити видалений локальний PIN-код, оскільки спільні успішні повідомлення ніколи не записують SQLite. Пізніше відключення може повторно закріпити обліковий запис; пізніше прийнятий спільний запис існує лише в Redis. Redis пропускає не звертатися до локального резервного стану. Якщо драйвер вимкнено, нещодавно вибрані кегли зберігають застарілу чотирипольову форму SQLite JSON ; лише маршрутизація Redis додає хешований обліковий запис. Попередньо вибрані піни повторно перевіряються на межі терміну дії. Вибір без оренди Redis повторно зчитує сховище, але синхронне планування оренди все ще може використовувати пін-код, видалений між попередньою вибіркою та плануванням (прийняте вікно найкращих зусиль). Комміт оренди не може перемикати облікові записи після довгострокової претензії: у випадку відхиленого upsert він зберігає заявленого кандидата лише для цього запиту та не торкається спільного переможця, тому узгодження між екземплярами обмежене цим шляхом. Інші частини таблиці все ще застосовуються: це не поділяє липкість комбінованого сеансу, рідні шпильки повороту Codex, семафори облікових записів, блокування, ліміти витрат, конфігурацію чи журнали викликів.

Апаратне забезпечення: паралельний довгий `/v1/responses` для кожного екземпляра є a** пам'ять-бюджет** запитання (куча + inflight-byte / #10110). `N` незалежний `DATA_DIR` все ще множить купи: хост RAM повинен покривати `N × cgroup`, а не «один 16 Gi pod з N = 8». Ніколи не `replicas > 1` для одного файлу SQLite.

Складіть ескіз (дві купи, два томи — а не `deploy.replicas: 2`):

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

Щільність у процесі (стиснення ізоляту HTTP ) становить [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Одним з логічних кластерів у спільному тривалому стані є [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## регіональні помилки Gemini всередині Docker

Google AI Studio / Gemini API може повертати HTTP 400 за допомогою FAILED_PRECONDITION і `User location is not supported for the API use.` Успішний запит на хості не доводить, що контейнер використовує той самий вихідний маршрут. порядок DNS, з’єднання IPv4/IPv6, маршрутизація VPN і налаштовані проксі можуть відрізнятися. Перевірте [регіони, які підтримує Google,](https://ai.google.dev/gemini-api/docs/available-regions) а також фактичний маршрут підключення; сама по собі ця помилка не визначає неправильний ключ API.

### Віддавайте перевагу проксі-серверу, що залежить від підключення

Використовуйте конфігурацію проксі-сервера OmniRoute для [кожного з’єднання](../ops/PROXY_GUIDE.md#4-level-proxy-system) для проблемного з’єднання Gemini, а потім повторіть** Тестове підключення** і маленьке прохання з такою ж моделлю. Це зберігає зміну маршрутизації в межах цього з’єднання. Переконайтеся, що проксі-сервер доступний із контейнера та що підключення справді вибирає його. Зміна маршруту не гарантує регіональної відповідності вище за течією.

### Порівняйте мережу хоста та контейнера

Зберігайте ключ, модель і запит ідентичними під час порівняння автентифікованих результатів; ніколи не вставляйте облікові дані, паролі проксі або повні заголовки авторизації в проблему. Спочатку перевірте, які родини адрес пропонує розпізнавач OS, використовуючи ту саму команду на хості та всередині контейнера:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Замініть `omniroute` на службу, яку ви запускаєте (наприклад, `omniroute-web`). Ці команди друкують родини адрес без облікових даних або адрес IP. Повернений `6` показує лише результат IPv6 DNS : це так** ні** підтвердити придатний маршрут IPv6 або доступ до API. Якщо встановлено `curl`, порівняйте `curl -4 -I https://generativelanguage.googleapis.com` із `curl -6 -I https://generativelanguage.googleapis.com` в обох середовищах. Відповідь HTTP підтверджує підключення для цього зонду, навіть якщо це неавтентифікована помилка; лише автентифікований запит моделі перевіряє відповідність Gemini.

### Альтернатива на рівні хоста: робоча політика IPv6 та резольвера

Репортер [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) відновив доступ у своєму середовищі, увімкнувши контейнер IPv6 і змінивши вибір адреси glibc. Розглядайте це як альтернативу, що залежить від середовища. Підтвердьте працездатність хосту IPv6, контейнера egress/routing і правил брандмауера, перш ніж налаштовувати параметри резолвера. Приватна адреса ULA сама по собі не встановлює публічне з’єднання IPv6.

Для служб, уже підключених до мережі Compose за замовчуванням, цей фрагмент увімкне IPv6 у цій мережі; збережіть решту ваших послуг, портів, томів і конфігурації:

```yaml
networks:
  default:
    enable_ipv6: true
```

Для іменованої мережі ввімкніть її в мережі, до якої служба фактично приєднується. Docker може виділити підмережу ULA ; вибирайте явну підмережу, яка не перекривається, лише якщо це потрібно вашій мережі. Перегляньте параметри мережі [Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) і [Compose](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

На а** зображення на основі glibc** , `/etc/gai.conf` може змінити вибір адреси. Поточний репозиторій Dockerfile використовує Debian; Користувацькі зображення на основі musl не використовують цей механізм. Повідомлене коригування змінює мітку ULA з `label fc00::/7 6` на `label fc00::/7 1`. Почніть із повної таблиці політики зображення та збережіть її інші записи: додавання запису `label` або `precedence` замінює цю таблицю за замовчуванням, тому файлу, який містить лише змінений рядок, недостатньо. [Посилання на налаштування glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) документує цю семантику. Прив’яжіть перевірений файл лише для читання до `/etc/gai.conf` і повторно створіть службу, щоб застосувати його.

Це змінює вибір адреси OS для** весь вихідний трафік у цьому контейнері** . Це не змушує кожну програму вибирати IPv6: порядок DNS вузла та вибір підключення також мають значення. Зокрема, `--dns-result-order=ipv4first` надає перевагу IPv4 і не є засобом від збою IPv4-only. Див. [Впорядкування вузла DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Повторно протестуйте Gemini та інших ваших провайдерів після будь-якої зміни рівня хосту. Щоб виконати відкат, видаліть спеціальне монтування `gai.conf`, відновіть попередню мережеву конфігурацію та повторно створіть уражений service/network під час періоду обслуговування. Повторне створення мережі може перервати роботу інших контейнерів, приєднаних до неї; не видаляйте постійний том даних.

## Важливі примітки

- **Режим WAL у SQLite:** Команда `docker stop` повинна мати змогу завершити роботу, щоб OmniRoute міг записати останні зміни з контрольної точки назад у `storage.sqlite`. Файли Compose, що входять до комплекту, уже встановлюють 40-секундний пільговий період для зупинки. Якщо ви запускаєте образ безпосередньо, використовуйте `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Установіть значення `true`, якщо планове резервне копіювання та резервне копіювання перед записом виконуються зовнішніми засобами. Міграції наявної бази даних усе одно потребують власного надійного знімка для безпеки та захисту від масової міграції.
- **Збереження даних:** Завжди монтуйте том у `/app/data`, щоб зберігати базу даних, ключі та конфігурації після перезапусків контейнера.
- **Налаштування порту:** Перевизначте змінну середовища `PORT`, щоб змінити стандартний порт `20128`.

## Дивіться також

- [Посібник із розгортання на VM](../ops/VM_DEPLOYMENT_GUIDE.md) — налаштування VM + nginx + Cloudflare
- [Посібник із розгортання на Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — розгортання на Fly.io
- [Налаштування середовища](../reference/ENVIRONMENT.md) — повний довідник щодо `.env`
