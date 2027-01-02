# 🐳 Docker Guide — OmniRoute (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> מדריך עזר מלא לפריסה באמצעות Docker. להתחלה מהירה, ראו את [סעיף Docker ב-README](../README.md#-docker).

## תוֹכֶן הָעִניָנִים

- [ריצה מהירה](#quick-run)
- [עם קובץ סביבה](#with-environment-file)
- [Docker Compose](#docker-compose)
- [פרופילים זמינים](#available-profiles)
- [התקשות מיכל](#container-hardening)
- [הגדרת כלי CLI מארח כאשר OmniRoute פועל ב- Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [הפקה חיבור](#production-compose)
- [Dockerfile Stages](#dockerfile-stages)
- [משתני סביבה קריטיים](#critical-environment-variables)
- [Docker Compose with Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare המנהרה המהירה](#cloudflare-quick-tunnel)
- [תגיות תמונה](#image-tags)
- [עדכוני לוח המחוונים ב- Docker](#dashboard-updates-in-docker)
- [זמינות: ברירת המחדל SQLite היא עותק יחיד](#availability-default-sqlite-is-single-replica)
- [שגיאות אזוריות Gemini בתוך Docker](#gemini-regional-errors-inside-docker)
- [הערות חשובות](#important-notes)

---

## ריצה מהירה

> **אירוח עצמי בפקודה אחת?** עיין [במדריך לארח עצמי](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (תמונה שפורסמה + Redis, לולאה-בחור בלבד, ללא בחירה בפרופיל). ההפעלה המהירה למטה היא הנתיב עם מיכל יחיד עבור משתמשים שכבר מריצים Redis במקום אחר.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## עם קובץ סביבה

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
# פרופיל בסיס (ללא כלי CLI)
docker compose --profile base up -d

# פרופיל CLI (כולל Claude Code, Codex ו-OpenClaw)
docker compose --profile cli up -d

# פרופיל מארח (מותאם בעיקר ל-Linux; מעגן את קובצי ההרצה של כלי ה-CLI מהמארח לקריאה בלבד)
docker compose --profile host up -d

# פרופיל Web (Chromium/Playwright עבור ספקים המבוססים על הפעלת Web)
docker compose --profile web up -d

# שילוב CLI עם Sidecar של CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## פרופילים זמינים

OmniRoute מספק פרופילי Compose עבור תצורות הפריסה העיקריות. בחרו את הפרופיל המתאים לסביבה שלכם.

| פרופיל              | שירות            | מתי להשתמש                                                                                                                           | פקודה                                        |
| ------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `base` (ברירת מחדל) | `omniroute-base` | שרת ללא ממשק גרפי / סביבת הרצה מינימלית, ללא כלי CLI של ספקים בחבילה                                                                 | `docker compose --profile base up -d`        |
| `cli`               | `omniroute-cli`  | תהליכי עבודה סוכניתיים שקוראים ל-`omniroute providers/setup/doctor` ולכלי CLI כלולים (Codex, Claude Code, Droid, OpenClaw)           | `docker compose --profile cli up -d`         |
| `host`              | `omniroute-host` | מארחי Linux שרוצים גישה דמוית `network_mode` לכלי CLI במארח באמצעות עיגון `~/.local/bin`,‏ `~/.codex`,‏ `~/.claude` וכו' לקריאה בלבד | `docker compose --profile host up -d`        |
| `cliproxyapi`       | `cliproxyapi`    | הפעלת ה-Sidecar של [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) ביציאה `8317` לצורך תיווך CLI במעלה הזרם              | `docker compose --profile cliproxyapi up -d` |
| `web`               | `omniroute-web`  | ספקים מבוססי הפעלת Web שזקוקים לדפדפן: `gemini-web`,‏ `claude-web`,‏ `claude-turnstile` (בונה את `runner-web`, כולל Chromium)        | `docker compose --profile web up -d`         |

> ניתן לשלב מספר פרופילים: `docker compose --profile cli --profile cliproxyapi up -d`.

## התקשות מיכל

שירותי האפליקציה `base`, `web`, `cli` ו- `host` ב- `docker-compose.yml` משתמשים ב- `cap_drop: [ALL]` ובאפשרות האבטחה `no-new-privileges:true`. התמונה פועלת כמשתמש הלא-שורש `node` ומאזינה ביציאות גבוהות, כך שהיא לא זקוקה ליכולות Linux. אפשרות האבטחה מונעת מתהליכים לקבל הרשאות באמצעות קבצים בינאריים של setuid.

רק פרופיל `cli` מעלה את שקע Docker עבור העדכון האוטומטי. ראה [Escape hatch: הגדר את CLIs של המכולה](#escape-hatch-configure-the-containers-own-clis-use-sparingly) עבור השלכות האבטחה.

מערכת הקבצים הבסיסית נשארת ניתנת לכתיבה כברירת מחדל. פרופיל `cli` כותב את תצורת CLI ומטמונים בספריית הבית של המכולה, פרופיל `web` מאחסן את מצב ההפעלה של Chromium, וזמן הריצה Next.js יכול לכתוב מטמונים מחוץ `/app/data`.

כדי לנסות מערכת קבצים לקריאה בלבד עם פרופיל `base`, שמור את זה כ- `docker-compose.override.yml` ליד `docker-compose.yml`. Compose קורא את העקיפה באופן אוטומטי.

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

תושבת `/app/data` הקיימת נשארת ניתנת לכתיבה. בדוק את עומס העבודה שלך לפני השימוש בעקיפה זו בייצור, מכיוון שייתכן שיהיה צורך לכתוב לנתיבים אחרים.

## הגדרת כלי CLI מארח כאשר OmniRoute פועל ב- Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` ושל לוח המחוונים** שמור תצורה** כפתור כל כותב קבצים כמו `~/.codex/*.config.toml`. הנתיבים האלה אומרים רק משהו במכונה שבה ה- CLI פועל בפועל. הפעל אותם בתוך הקונטיינר והכתובת נוחתת בביתו של המיכל עצמו (`/home/node` — the image runs `USER node`), היכן שאף CLI מארח לא יקרא אותו לעולם והיכן הוא מושלך ברגע שהמכל נוצר מחדש.

OmniRoute מזהה זאת ומסרבת לכתוב עם הוראות במקום לדווח על הצלחה שאינך יכול להשתמש בה: ה- CLI יוצא `2`, וה- API עונה `422` ב- `containerEphemeralTarget: true`.

### מומלץ: הפעל את CLI על המארח, OmniRoute ב- Docker

המכולה משרתת את API; ה- CLI מגדיר את כלי המארח שלך.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

זו הבחירה הנכונה כאשר Codex, Claude Code, Cursor או דומים פועלים על המחשב הנייד — שלך שזו ההגדרה הרגילה.

### אלטרנטיבה: הרכיבו את תצורת המארח (פרופיל `host` )

אם אתה רוצה שהמכל עצמו יכתוב את תצורת המארח שלך, טען את הספריות פנימה והצביע על `CLI_CONFIG_HOME` על שורש ה-mount. פרופיל `host` כבר עושה את זה:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

mount binding הוא מה שהופך את הנתיב לאמין: OmniRoute קורא `/proc/self/mountinfo` ומאפשר כתיבה לנתיבים רכובים (ולספריות שהילדים שלהן הם mounts, שזו בדיוק צורת `/host-home` שלמעלה) תוך כדי סירוב לא-רכובים.

### פתח מילוט: הגדר את CLIs של המכולה (השתמש במשורה)

כאשר ה- CLIs באמת חי בתוך המיכל (פרופיל `cli` ), הכתיבה היא מכוונת. העבר `--allow-container-write` לכל פקודת `setup-*`, או הגדר `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` עבור השרת. הכתיבה ממשיכה עם אזהרה שהוא לא ישרוד את המכולה.

> **אזהרת אבטחה — `cli` profile + `docker.sock` mount.** פרופיל `cli` מתחבר ל- `/var/run/docker.sock` כך שהעדכון האוטומטי בתוך המיכל יכול ליצור מחדש את המחסנית מהדמון המארח (`src/lib/system/autoUpdate.ts` בודק עבור השקע הזה ומדלג על נתיב Docker כאשר הוא נעדר). השקע הזה הוא** גבול אמון מארח-שורש** : כל דבר שיכול להגיע אליו מניע את הדמון Docker המארח בתור root — הוא יכול ליצור, לבדוק, לעצור ולהסיר כל מיכל במארח. השלכות:
>
> 1. **לעולם אל תחשוף את היציאה של פרופיל `cli` לרשת.** פרסם אותו ב- `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — פרופיל `cli` הנגיש באמצעות LAN הופך כל RCE ברמת לוח המחוונים לפשרה מארח מלאה. 2.** אין לאגד שום ספריות מארח נוספות לפרופיל `cli`.** שקע Docker בתוספת כל הרכבה נוספת מעניק למכל read/write מלא למערכת הקבצים ולתצורת המארח שלך. אם אתה צריך כלי כדי לראות פרויקט, הפעל אותו באופן מקומי עם CLI binary — אל תעלה אותו לתוך מיכל `cli`.
>
> אם אינך זקוק לעדכון אוטומטי בתוך המיכל, השאר את פרופיל `cli` כבוי (`COMPOSE_PROFILES=core,redis` או קצר יותר). הפרופילים האחרים אינם מרכיבים את שקע Docker.
>
> ראה `docs/security/MITM-TPROXY-DECRYPT.md` (git; לא הידור ל- `/docs`) עבור מודל האיום הקשור סביב MITM, ו- `docs/security/SUPPLY_CHAIN.md` עבור שרשרת המוצא הבינארית `codex`/`claude-code`/`droid`/`openclaw`.

## שירות Redis נלווה

OmniRoute מסתמך על Redis עבור מגביל הקצב המבוזר והמטמון המשותף. השירות `redis` מוגדר **תמיד** ב-`docker-compose.yml` (אין לו שער פרופיל), והוא מופעל לצד כל פרופיל אחר.

| פרט                 | ערך                                             |
| ------------------- | ----------------------------------------------- |
| תמונה               | `redis:7-alpine`                                |
| שם הקונטיינר        | `omniroute-redis`                               |
| פורט פנימי          | `6379`                                          |
| פורט המארח (דריסה)  | `REDIS_PORT` (ברירת המחדל היא `6379`)           |
| כתובת המארח (דריסה) | `REDIS_BIND_HOST` (ברירת המחדל היא `127.0.0.1`) |
| אמצעי אחסון         | `omniroute-redis-data` → `/data`                |
| בדיקת תקינות        | `redis-cli ping` (מרווח של 10 שניות)            |

משתני סביבה קשורים:

- `REDIS_URL` — מחרוזת החיבור המוזרקת ליישום (`redis://redis:6379` כברירת מחדל).
- `REDIS_PORT` — מיפוי הפורט בצד המארח עבור קונטיינר Redis.
- `REDIS_BIND_HOST` — ממשק המארח שבו הפורט מתפרסם. ברירת המחדל היא `127.0.0.1`.

> **מדוע ברירת המחדל היא ממשק הלולאה החוזרת:** השירות הנלווה פועל ללא `requirepass`, וקונטיינרי
> היישום ניגשים אליו דרך רשת Compose (`redis:6379`) — הפורט המתפרסם קיים רק עבור כלי עבודה
> בצד המארח (`redis-cli`, או `npm run dev` מקומי). פרסום ב-`0.0.0.0` יחשוף Redis ללא אימות
> לכל מארח ברשת המקומית שלכם. אם תגדירו `REDIS_BIND_HOST=0.0.0.0`, הוסיפו גם
> `--requirepass` אל `command:` של השירות.

**לא מומלץ להשבית את Redis** (מגביל הקצב יעבור למנגנון גיבוי בזיכרון בלבד). אם אתם חייבים לעשות זאת, הסירו את בלוק השירות `redis:` מ-`docker-compose.yml` או הפכו אותו להערה, לחלופין הגדירו את מספר המופעים שלו לאפס:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

פרופיל `memory` מפעיל Qdrant כחנות וקטורית אופציונלית. ראה [מערכת זיכרון](../frameworks/MEMORY.md) מתי להשתמש בה.

התקנה חדשה אינה זקוקה לשלב נוסף: `docker compose --profile memory up -d` יוצר נפח ריק.

### שדרוג כרך Qdrant קיים

Qdrant אינו תומך בדילוג על גרסאות משניות בצומת בודד: כל התחלה מעבירה את האחסון מהקטנה הקודמת. הפעלת התמונה הנוכחית בנפח ישן יותר יכולה להפסיק עם ההפעלה עם `Failed to read segment state`. שלב את עוצמת הקול `omniroute-qdrant-data` דרך התיקון האחרון של כל קטין לפני שתתחיל את קובץ הכתיבה החדש.

1. עצור את הצד ושמור עותק של אמצעי האחסון בספרייה הנוכחית:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. התחל כל גרסה פעם אחת, לפי הסדר. הלולאה נעצרת בגרסה הראשונה שלא מתחילה או לא הופכת מוכנה:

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

3. הפעל שוב את הקרון הצדדי: `docker compose --profile memory up -d`.

דלג על הגרסאות שהנפח שלך כבר רץ עליהן. OmniRoute v3.8.55 וקודם לכן נשלחו Qdrant v1.12.4, ו-v3.8.56 נשלחו v1.17.1; הלולאה מתחילה בגרסה 1.17.1 מכיוון שהיא פותחת אחסון שנכתב על ידי v1.12.4.

אם שלב נכשל, הסר את מיכל `qdrant-upgrade` ושחזר `qdrant-storage.tgz` לאמצעי האחסון לפני שתנסה שוב. OmniRoute ממשיך לעבוד בינתיים: השליפה חוזרת לחנות המקומית כאשר לא ניתן להגיע Qdrant.

## הפקה חיבור

לתמונת מצב ייצור מבודדת הפועלת לצד ה-dev, השתמש `docker-compose.prod.yml`.

| פְּרָט                               | עֵרֶך                                                                              |
| --------------------------------- | -------------------------------------------------------------------------------- |
| קוֹבֶץ                              | `docker-compose.prod.yml`                                                        |
| יציאת ברירת המחדל של לוח המחוונים | `PROD_DASHBOARD_PORT=20130` (ממוה ל- `${DASHBOARD_PORT:-20128}` פנימי)           |
| ברירת המחדל של יציאת API          | `PROD_API_PORT=20131`                                                            |
| תְמוּנָה                             | `omniroute:prod` (נבנה מ- `runner-cli` target)                                   |
| Redis                             | `omniroute-redis-prod` (`redis:8.8.6`, נפח `redis-prod-data` ייעודי)             |
| נפח נתונים                        | `omniroute-prod-data` (שם, נמשך לאורך כל הבנייה מחדש)                            |
| בדיקות בריאות                     | `node healthcheck.mjs` + `redis-cli ping`, עם `depends_on` gated on Redis health |

כיצד להשתמש:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

ערימת ה-Prod פועלת במקביל ל-dev compose (שמות מיכלים, יציאות ונפחים שונים), כך שתוכל להמשיך לבצע איטרציה מקומית בזמן שהייצור נשאר.

## Dockerfile Stages

המאגר שולח Dockerfile רב-שלבי (`Dockerfile`). נחשפים ארבעה שלבים; בחר את `target` המתאים למקרה השימוש שלך.

| שָׁלָב           | תמונת בסיס            | מַטָרָה                                                                                                                                                                                                                                               |
| ------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | מתקין deps (`npm ci --legacy-peer-deps`) ומפעיל `npm run build` (Turbopack כברירת מחדל — ראה משאבים בזמן בנייה למטה)                                                                                                                               |
| `runner-base` | `node:26-trixie-slim` | זמן ייצור עם פלט Next.js העצמאי.** אין ספק CLIs ארוז.**                                                                                                                                                                                            |
| `runner-cli`  | `runner-base`         | מוסיף `git`, `docker.io`, `docker-compose` ו- CLIs גלובלי: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** בחר את זה עבור זרימות עבודה סוכניות.**                                                                             |
| `runner-web`  | `runner-base`         | מוסיף Playwright + דפדפן Chromium (`--with-deps`) עבור ספקי הפעלה באינטרנט: `gemini-web`, `claude-web`, `claude-turnstile`.** בחר באפשרות זו כאשר אתה משתמש בספקים אלה** — התמונה הפשוטה נכשלת בזמן בקשה בלעדיה (ראה הערת `-web` תחת ערוצי שחרור). |

בנה יעד ספציפי באופן ידני:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### גרסה מוקשה (DHI).

`Dockerfile.hardened` היא תמונת הסכמה לפריסות פרוקסי בלבד. הוא מעתיק את יישום OmniRoute מתמונת `runner-base` ל- Docker Hardened Images (DHI) Node מוצמד זמן ריצה ופועל כ- UID/GID `1000:1000`. לגרסה אין תג שפורסם עדיין. בנה אותו באופן מקומי לאחר כניסה ל- `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

זמן הריצה נשלח ללא מעטפת, npm, libsecret או ספק חבילה CLIs. תכונות שמשיקות את CLIs האלה, מתקינות שירותים משובצים דרך npm, קוראים את מחזיק המפתחות Linux דרך libsecret, או מפעילים פקודות דרך `sh` אינן זמינות. בנה מחדש ופריסה מחדש מהמארח כדי לעדכן את התמונה. לוח המחוונים לא יכול לעדכן אותו במקום. התמונה מדלגת על `check-permissions.sh`, כך שהיא לא מזהירה על נפח נתונים בלתי ניתן לכתיבה או להחיל שינויים בנתיב הבסיס בזמן ריצה.

### משאבים בזמן בנייה

שלושה ארג'ים לבנות שולטות בעלות שלב `builder`. הם בזמן בנייה רק — `OMNIROUTE_MEMORY_MB` (להלן) הוא כפתור נפרד, זמן ריצה.

| בנה ארג                     | בְּרִירַת מֶחדָל | אֵפֶקְט                                                                          |
| --------------------------- | ---------- | ----------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`        | `0` בונה עם webpack: זיכרון שיא נמוך יותר, איטי יותר. `1` מצטרף ל- Turbopack. |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`     | תקרת ערימה V8 (`--max-old-space-size`) עבור `next build` שהולידה.             |
| `OMNIROUTE_BUILD_WORKERS`   | `2`        | מאכיל `CIRCLE_NODE_TOTAL`; Next מפיקה `workers = N - 1` לאיסוף נתוני עמוד.    |

`OMNIROUTE_BUILD_WORKERS` הוא זה שיעלה על בנאי גדול וזה שחושד כשמבנה מוגבל מת** לְאַחַר** `✓ Compiled successfully`. כל עובד דפי נתונים הוא תהליך משלו, וכך גם האב `next build` עצמו; רפרודוקציה חיה VPS (בעיה #7518) מדדה את שיא RSS של כל תהליך ב- ~ 4.5 GB ללא תלות בדגל `NODE_OPTIONS` heap (Turbopack קומפילציה בזיכרון native/Rust מחוץ ל-V8 heap). ברירת המחדל של `2` (→ 1 עובד, 2 תהליכים בסך הכל) היא בגודל של 16 GB / 4 vCPU GitHub המתארחים בהם צינור הפרסום משתמש. ב- `8` (→ 7 עובדים) לאותו ראנר נגמר הזיכרון וה-buildkit נכשל בשלב עם `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 עובדים) עדיין לא התאימו ברגע שה- RSS לכל תהליך נמדד ישירות במקום להסיק. `tests/unit/docker-build-memory-budget.test.ts` עושה את החשבון מול הנתון הנמדד ונכשל אם אחד הכפתורים גדל מהרץ.

Turbopack מלקט בזיכרון חלודה מקורי שחי** בָּחוּץ** ערימת ה-V8, אז `OMNIROUTE_BUILD_MEMORY_MB` לא כובל אותה. במארח עם תקרת זיכרון ה-build אז הוא SIGKILLed על ידי ה- OOM killer ללא טקסט שגיאה בכלל — הוא פשוט מפסיק באמצע `Creating an optimized production build`, שנקרא כמו תלייה ולא מחוץ לזיכרון. זו הסיבה שה- `Dockerfile` הוא ברירת המחדל ל-webpack (`OMNIROUTE_USE_TURBOPACK=0`), שלא כמו `npm run dev` / `npm run build`, שבו Turbopack הוא ברירת המחדל של הקוד: `docker build .` חשוף ללא args build (מה ש-Railway ומארחים אחרים בלחיצה אחת מריצים) אסור למות בשקט על בונה עם מכסת זיכרון. התמונות שפורסמו כבר עוברות `OMNIROUTE_USE_TURBOPACK=0` במפורש ב- `docker-publish.yml`. בבונה עם הרבה RAM, הצטרף ל- Turbopack לבנייה מהירה יותר:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` מופעל, אז `next build` מפעיל הורה** ו** תהליך עובד וכל אחד מכבד את `OMNIROUTE_BUILD_MEMORY_MB` בנפרד. גודל תקרת המיכל מעל בערך פי שניים מהערך הזה, לא פעם אחת.

נמדד על העץ הזה (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| באנדלר        | תקרת מיכל      | תוֹצָאָה                        |
| ------------- | -------------- | ---------------------------- |
| Turbopack     | 8 GiB / 16 GiB | OOM-הרוג בשניהם, בשקט        |
| חבילת אינטרנט | 8 GiB          | לבנות עובד SIGKILLed         |
| חבילת אינטרנט | 12 GiB         | הצליח, הגיע לשיא של 11.1 GiB |

### ברירת מחדל של זמן ריצה

ברירות מחדל מיוצאות על ידי `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

התנהגות זיכרון ב- Docker:

- התמונה מגדירה `OMNIROUTE_MEMORY_MB=1024` ומפיקה ממנה `NODE_OPTIONS=--max-old-space-size=1024`.
- תהליך השרת בפועל מופעל על ידי המשגר העצמאי, שקורא `OMNIROUTE_MEMORY_MB` ומוסיף `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- הצומת משתמש בערך `--max-old-space-size` החוזר האחרון, כך שהגדרת `OMNIROUTE_MEMORY_MB` שולטת במגבלה האפקטיבית Docker heap.
- מכיוון שהתמונה תמיד מגדירה את זה, ה-fallback מכויל RAM משלו של המשגר לעולם לא חל תחת Docker. הרם אותו במפורש עבור עומס העבודה (טבלה למטה). `2048` עדיין קטן מדי עבור סוכן הקידוד `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### זמן ריצה RAM עבור סוכני קידוד

ברירת המחדל של 1 GiB Docker היא רצפת dashboard/light-chat, לא גודל ייצור. גופי `POST /v1/responses` ארוכים (מאות הודעות, עשרות כלים) שומרים על גרפים מרובים בזיכרון במהלך הדחיסה. שתי בקשות חופפות ~ 3 MiB / ~ 750k-token ביטלו את V8 בשעה** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) וגם פגע ב-16 GiB cgroup OOM. ראה [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

גוֹדֶל** cgroup `--memory` מעל הערימה** מאגרים מקוריים של —, SQLite ותוצרי ביניים דחיסה יושבים מחוץ ל-V8.

| עומס עבודה                         | `OMNIROUTE_MEMORY_MB`        | מיכל / cgroup   | הערות                                                                         |
| ---------------------------------- | ---------------------------- | --------------- | ----------------------------------------------------------------------------- |
| לוח מחוונים, צ'אט קל אחד           | `1024` (ברירת מחדל של תמונה) | ≥2 GiB          |                                                                               |
| סוכן קידוד אחד (Claude/Codex/Grok) | `8192`                       | ≥10 GiB         | `/v1/responses` אופייני למפגש בודד                                            |
| שני `/v1/responses` ארוכים במקביל  | `10240`–`12288`              | ≥12–16 GiB      | נמדד V8 לבטל בערימת ~ 12 GiB                                                  |
| שלושה + ארוכים במקביל              | לא על תהליך אחד              | סדרה / יותר RAM | ברירת המחדל של קבלה במשקל כבד היא 1 בטיסה; העלאתו ללא RAM מציגה מחדש את ההפלה |

`omniroute serve` על מתכת חשופה מכייל ~ 35% של RAM (clamped `[512, 4096]`) כאשר `OMNIROUTE_MEMORY_MB` הוא** לא מוגדר** . Docker תמיד מגדיר `1024`, כך שהכיול לעולם אינו פועל בתמונה הרשמית.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## משתני סביבה קריטיים

מעבר לברירות המחדל המתועדות ב-[ENVIRONMENT.md](../reference/ENVIRONMENT.md), המשתנים הבאים הם החשובים ביותר בעת הפעלה תחת Docker:

| משתנה                         | מטרה                                                                                                                                                                                                                                                               | ברירת מחדל             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | סוד משותף עבור גשר ה-WebSocket. **נדרש בסביבת ייצור** — יש להגדיר מחרוזת אקראית חזקה.                                                                                                                                                                              | לא מוגדר (יש לספק ערך) |
| `REDIS_URL`                   | מחרוזת חיבור עבור מגביל הקצב / מנגנון המטמון                                                                                                                                                                                                                       | `redis://redis:6379`   |
| `REDIS_PORT`                  | הפורט בצד המארח עבור קונטיינר Redis המצורף                                                                                                                                                                                                                         | `6379`                 |
| `REDIS_BIND_HOST`             | ממשק המארח שבו מתפרסם הפורט של Redis המצורף (ממשק לולאה חוזרת, אלא אם מוסיפים AUTH)                                                                                                                                                                                | `127.0.0.1`            |
| `AUTO_UPDATE_HOST_REPO_DIR`   | נתיב במארח שממופה אל פרופיל `cli` ב-`/workspace/omniroute` עבור תהליכי עדכון עצמי                                                                                                                                                                                  | `.` (התיקייה הנוכחית)  |
| `OMNIROUTE_MEMORY_MB`         | תקרת ערימת Node בזמן ריצה עבור שרת Docker העצמאי; עוקף את ברירת המחדל של קובץ האימג' שמופיעה לעיל. עבור סוכני קידוד: `8192` ומעלה (ראו [זיכרון RAM בזמן ריצה](#runtime-ram-for-coding-agents)).                                                                    | `1024`                 |
| `DASHBOARD_PORT` / `API_PORT` | עוקף את הפורטים החשופים עבור לוח המחוונים (20128) וה-API ‏(20129)                                                                                                                                                                                                  | `20128` / `20129`      |
| `APP_BIND_HOST`               | ממשק המארח שבו docker-compose מפרסם את הפורטים של לוח המחוונים, ה-API וה-WS בזמן אמת. כאשר `REQUIRE_API_KEY=false` (ברירת המחדל), `0.0.0.0` חושף את פרוקסי `/v1` האנונימי לרשת המקומית — יש להרחיב את החשיפה רק עם `REQUIRE_API_KEY=true` או עם פרוקסי הפוך בחזית. | `127.0.0.1`            |
| `CLIPROXY_BIND_HOST`          | ממשק המארח שבו docker-compose מפרסם את ה-sidecar מסוג `cliproxyapi` — אמצעי האחסון שלו מכיל את פרטי ההזדהות של הספק.                                                                                                                                               | `127.0.0.1`            |
| `OMNIROUTE_PLUGINS_DIR`       | התיקייה שסורק התוספים בזמן ריצה קורא ממנה ומתקין אליה. יש להגדיר אותה כאשר תוספים ממופים באמצעות bind mount: ברירת המחדל נגזרת מ-`HOME`, שאימג' אינו מחויב לייצא.                                                                                                  | `~/.omniroute/plugins` |
| `OMNIROUTE_BASE_PATH`         | תת-נתיב URL כאשר היישום מפורסם מאחורי פרוקסי הפוך (למשל `/omniroute`)                                                                                                                                                                                              | _(ריק = שורש)_         |
| `NEXT_PUBLIC_BASE_URL`        | מקור ציבורי עבור הדפדפן, כולל תת-הנתיב (למשל `https://host/omniroute`)                                                                                                                                                                                             | לא מוגדר               |
| `PROD_DASHBOARD_PORT`         | הפורט בצד המארח עבור לוח המחוונים של `docker-compose.prod.yml`                                                                                                                                                                                                     | `20130`                |
| `CLIPROXYAPI_PORT`            | הפורט בצד המארח עבור ה-sidecar מסוג `cliproxyapi`                                                                                                                                                                                                                  | `8317`                 |

## פרוקסי הפוך על נתיב משנה (Traefik / nginx)

Next.js `basePath` מורכב לתוך החבילה העצמאית. OmniRoute מתעד את הערך האפוי בקובץ זקיף בשורש האפליקציה (נכתב במהלך `npm run build`; נקרא על ידי `scripts/docker/ensure-docker-base-path.mjs`) ומשווה אותו ל- `OMNIROUTE_BASE_PATH` כאשר המיכל מתחיל. כאשר הם שונים והתמונה נבנתה עבור שורש הדומיין, נקודת הכניסה משכתבת את המניפסטים העצמאיים, את ה- `basePath`/`assetPrefix` המשובצים (הבא 16 מעבד SSR asset URLs מ- `assetPrefix` בלבד — התיקון משקף את תת-הנתיב לתוכו), את ה- `/_next/static` asset אפוי URLs, rendered media preference (cl, rendered media; client `process.env` shim לפני `node dev/run-standalone.mjs` פועל.

### מבנה חיבור (מומלץ)

הגדר את שני המשתנים ב- `.env` ולאחר מכן בנה מחדש כך שהתמונה וזמן הריצה יסכימו:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` מעביר `OMNIROUTE_BASE_PATH` כ- Docker build-arg וכמשתנה סביבת זמן ריצה.

### תת נתיב זמן ריצה + תמונת שורש בנויה מראש

תמונות `cheaperinference/omniroute:*` שפורסמו בנויות עבור שורש הדומיין. אתה עדיין יכול להגדיר `OMNIROUTE_BASE_PATH` בזמן ריצה; המיכל מתקן את החבילה פעם אחת בעת ההפעלה. הצמד אותו למקור הציבורי התואם:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

הגדר את ה-proxy ההפוך כדי להעביר את** מָלֵא** נתיב חיצוני (אל תסיר את הקידומת). Traefik צריך לנתב את `PathPrefix(`/omniroute `)` לקונטיינר ללא `StripPrefix`, אז Next.js מקבל `/omniroute/...` ומשרת נכסים מ- `/omniroute/_next/...`.

בדיקת הבריאות Docker בודקת את נקודת הקצה הקלת משקל של מחזור החיים `/healthz` עם קידומת `OMNIROUTE_BASE_PATH` הפעיל. `/api/monitoring/health` נשאר זמין עבור אבחון human/dashboard ; כדי להפנות אליו את המכולה HEALTHCHECK (לדוגמה לאכיפת בריאות עמוקה), הגדר את `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. השביל הזה הוא א** עָמוֹק** בדוק ( תקציר ניטור DB + ) — מתאים ל- `HEALTHCHECK` נדיר של Docker אם תצטרף שוב, אבל** לֹא** עבור מרווחי Kubernetes `livenessProbe`.

עבור מתזמרים (Kubernetes, Nomad וכו'):

| בְּדִיקָה           | לְהַעֲדִיף                                                               | לְהִמָנַע                                           |
| --------------- | -------------------------------------------------------------------- | ----------------------------------------------- |
| חיים            | HTTP `GET /livez`, או TCP ביציאה הראשית (`PORT`, ברירת מחדל `20128`) | `/api/monitoring/health` כחיות                  |
| נְכוֹנוּת          | HTTP `GET /healthz`                                                  | פסקי זמן צמודים שמתייחסים לאירוע לולאה תפוס כמת |
| Deep / Blackbox | `/api/monitoring/health`                                             | —                                               |

`/healthz` מדווח על מחזור החיים של תהליך (`ok` / `starting` / `stopping`). `/livez` הוא תהליך חי בלבד (200 בכל פעם שהמטפל יכול לרוץ; הוא לא ממתין למוכנות). שניהם עדיין פועלים על אותה לולאת אירועי Node כטיפול בבקשות, כך שעבודת קטלוג או דחיסה קשורה ל-CPU יכולה לעכב את מותם — busy ≠. העדיפו חיוניות TCP אם פסק זמן של בדיקות HTTP. הנחיית בדיקה מלאה: [מדריך ניטור — Kubernetes המלצות בדיקה](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compose with Caddy (HTTPS Auto-TLS)

ניתן לחשוף OmniRoute בצורה מאובטחת באמצעות הקצאת SSL האוטומטית של Caddy. ודא שרשומה DNS A של הדומיין שלך מפנה ל- IP של השרת שלך.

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

Caddy מגדיר את כותרות ההעברה הסטנדרטיות עבור המכולה במעלה הזרם. OmniRoute משתמש ב- `NEXT_PUBLIC_BASE_URL` כמקור הציבורי הקנוני להתקשרות חוזרת OAuth וקישורים ציבוריים שנוצרו; כתיבת לוח מחוונים מאומתת משתמשת בבקשות מאותו מקור בתוספת הגנת CSRF הקשורה להפעלה. אפשר `OMNIROUTE_TRUST_PROXY` רק עבור פריסות מתקדמות שבהן אתה רוצה בכוונה OmniRoute יגזור את המקור הציבורי מכותרות מועברות מהימנות במקום תצורה מפורשת.

## מנהרה מהירה של Cloudflare

התמיכה בלוח הבקרה עבור פריסות Docker כוללת **מנהרה מהירה של Cloudflare** בלחיצה אחת תחת `Dashboard → Endpoints`. בהפעלה הראשונה, `cloudflared` יורד רק בעת הצורך, מופעלת מנהרה זמנית לנקודת הקצה הנוכחית שלכם ב-`/v1`, וכתובת ה-URL שנוצרה בתבנית `https://*.trycloudflare.com/v1` מוצגת ישירות מתחת לכתובת ה-URL הציבורית הרגילה שלכם.

ניתן להציג או להסתיר את חלוניות המנהרות של נקודות הקצה (Cloudflare, Tailscale, ngrok) דרך `Settings → Appearance` מבלי לשנות את מצב המנהרה הפעילה.

### הערות על מנהרות

- כתובות URL של מנהרות מהירות הן זמניות ומשתנות לאחר כל הפעלה מחדש.
- מנהרות מהירות אינן משוחזרות אוטומטית לאחר הפעלה מחדש של OmniRoute או של הקונטיינר. הפעילו אותן מחדש מלוח הבקרה בעת הצורך.
- ההתקנה המנוהלת תומכת כעת ב-Linux, ב-macOS וב-Windows בארכיטקטורות `x64` / `arm64`.
- מנהרות מהירות מנוהלות משתמשות כברירת מחדל בתעבורת HTTP/2 כדי להימנע מאזהרות רועשות בנוגע למאגר UDP של QUIC בסביבות קונטיינרים מוגבלות. הגדירו `CLOUDFLARED_PROTOCOL=quic` או `auto` אם אתם מעוניינים בתעבורה אחרת.
- תמונות Docker כוללות אישורי CA בסיסיים של המערכת ומעבירות אותם ל-`cloudflared` המנוהל, וכך נמנעים כשלים באמון TLS כאשר המנהרה מאותחלת בתוך הקונטיינר.
- הגדירו `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` אם ברצונכם ש-OmniRoute ישתמש בקובץ בינארי קיים במקום להוריד קובץ חדש.

## תגיות תמונה

| תְמוּנָה                        | תָג       | גוֹדֶל          | תֵאוּר                                           |
| ---------------------------- | -------- | ------------- | ---------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB דחוס | הֲכִי גָבוֹהַ** פורסם** SemVer יציב (לא git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB דחוס | הצמד מחלקה זו של תג עבור GitOps                |

אותן תמונות מתפרסמות בשלושה מאגרים, עם אותם תקצירים לכל ארכיטקטורה: `cheaperinference/omniroute` (Docker Hub, ארגון Cheaper Inference, מ-3.8.53 ואילך), `ghcr.io/cheaper-inference/omniroute` וה- `diegosouzapw/omniroute` מדור קודם, ששומר על היסטוריית המשיכה שלו ועדיין מקבל כל מהדורה. פריסות `diegosouzapw/omniroute` קיימות ממשיכות להתעדכן; החלפת שם התמונה היא אופציונלית. ערוץ `:next` / `:next-web` לפני ההפצה למטה מפורסם ל- `diegosouzapw/omniroute` ו- GHCR בלבד.

מניפסט מרובה פלטפורמות: `linux/amd64` + `linux/arm64` native (Apple Silicon, AWS Graviton, Raspberry Pi). Docker בוחר את הארכיטקטורה המתאימה באופן אוטומטי; העבר `--platform linux/amd64` אם אתה צריך לכפות אמולציית AMD64 על מארחי ARM.

<a id="release-channels"></a>

### שחרור ערוצים

OmniRoute מפרסמת ערוצי Docker נפרדים עבור מהדורות יציבות, בדיקות סניף מהדורות אקטיביות ובניית פיתוחים.

| עָרוּץ                            | מָקוֹר                                  | השתנות                       | שימוש מומלץ                                                                                                          |
| ------------------------------- | ------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | שחרור Signed/versioned                | בלתי ניתן לשינוי             | פריסות ייצור שמצמידות גרסה מדויקת                                                                                    |
| `:latest` / `:latest-web`       | הֲכִי גָבוֹהַ** פורסם** SemVer יציב        | מצביע יציב ניתן לשינוי       | עוקב אחר מהדורות יציבות** לְאַחַר** עבודה SemVer לפרסם — עושה** לֹא** עקוב אחר `main` או commits `release/v*` שלא פורסמו |
| `:next` / `:next-web`           | ברירת המחדל הנוכחית סניף `release/v*` | מצביע טרום שחרור ניתן לשינוי | תיקוני בדיקה שנחתו על ענף השחרור הפעיל אך עדיין אינם במהדורה יציבה                                                   |
| `:main` / `:main-web`           | סניף `main`                           | מצביע פיתוח ניתן לשינוי      | בדיקות פיתוח ואינטגרציה בלבד                                                                                         |

#### ספקי הפעלות אינטרנט: תמונות `-web`

כל ערוץ למעלה משמש כתג `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), בנוי משלב `runner-web` — אותה תמונה בתוספת Playwright ודפדפן Chromium. התמונה הפשוטה נשלחת** לְלֹא** כְּרוֹם; `gemini-web`, `claude-web` ו- `claude-turnstile` צריכים את זה.

הכשל נדחה, לא זמן ההפעלה: אותם ספקים מפרטים את הדגמים שלהם ומציגים כמחוברים בלוח המחוונים, ורק הבקשה הראשונה נכשלת עם

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

אם אתה משתמש בספקים האלה, משוך את תג `-web` של הערוץ שבו אתה כבר נמצא ב- — שום דבר אחר לא משתנה. בהתקנת npm/CLI (ללא תמונת Docker ), החלק החסר המקביל הוא הדפדפן הבינארי: הרץ `npx playwright install chromium` על המארח.

#### שימוש בערוץ טרום-הפצה

ערוץ `next` נבנה מחדש בכל דחיפה לסניף ברירת המחדל הנוכחי `release/v*` ומתפרסם הן עבור AMD64 והן ARM64. ענפי תחזוקה ישנים יותר אינם יכולים לדרוס אותו. הערוץ מספק תמונה ניתנת למשיכה עבור תיקונים שהתמזגו בענף השחרור הפעיל לפני חיתוך התג היציב הבא.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

עבור Docker Compose, עוקף את תג התמונה המשמש את הפרופיל הנבחר, ולאחר מכן משוך וצור מחדש את השירות:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### בטיחות והחזרה לאחור

`next` הוא ערוץ טרום שחרור צף. זה עשוי להשתנות בכל דחיפה לסניף השחרור הפעיל והוא** לא נתמך לשימוש בייצור** . הצמד את תקציר התמונה בעת הערכת מבנה ספציפי:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

לפני הבדיקה, גבה את נפח הנתונים OmniRoute או ספריית הנתונים המותאמים ל-bind. כדי לחזור אחורה, שחזר את הגרסה היציבה בעבר או עכל וצור מחדש את המיכל:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

מבנה ענף שחרור לעולם לא יכול להזיז `latest`; רק גרסה סמנטית יציבה מתאימה עשויה לקדם את המצביע היציב. תמונות `next` שומרות על בדיקת תמונת השחרור וחוסמות שער CRITICAL-vulnerability.

**`latest` אינה ערובה למטבע עבור git.** תיקונים ממוזגים ב- `main` או בענף `release/v*` הפעיל הם** לֹא** ב- `:latest` עד שתתפרסם תמונת SemVer יציבה ועבודת הפרסום תקדם `:latest` (אותו תקציר כמו ה- SemVer הזה). אם `latest` נראה קפוא בזמן ש- GitHub כבר מציג את התיקון, משוך `:next` כדי לבדוק את ענף השחרור או המתן לתג SemVer.

| אתה רוצה                                      | לְהִשְׁתַמֵשׁ                         |
| --------------------------------------------- | ------------------------------ |
| GitOps / הפקה שאסור להיסחף                    | Pin `:X.Y.Z` (או תקציר התמונה) |
| עקוב אחר אורוות שפורסמו וקבל שחזור בכל מהדורה | `:latest`                      |
| בדוק מתחייב `release/v*` שלא פורסם            | `:next` (לא ייצור)             |
| בדוק `main`                                   | `:main` (לא ייצור)             |

## עדכוני לוח הבקרה ב-Docker

קונטיינר שנוצר מתמונה שפורסמה אינו יכול להחליף את עצמו. כאשר OmniRoute מזהה שהוא פועל בתוך
קונטיינר (ללא עותק עבודה של `.git` ושלא כהתקנת npm), כרזת העדכון בלוח הבקרה הראשי מציגה את
פקודת המארח שיש להריץ במקום הוראות npm/git, יחד עם לחצן העתקה:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

שם השירות מגיע מ-`AUTO_UPDATE_SERVICE` (ברירת המחדל היא `omniroute`, השירות שבקובץ
`docker-compose.selfhost.yml`). הפקודה `pull` מקדמת רק תג צף (`latest`, `next`); בעת שימוש בתג
מקובע מסוג `:X.Y.Z`, יש לערוך תחילה את התג.

### עדכונים בלחיצה אחת באמצעות קובץ טריגר במארח

כדי לאפשר ל-**עדכון עכשיו** להמשיך לפעול בלי לעגן את `/var/run/docker.sock` (פעולה שמעניקה לקונטיינר
הרשאות root במארח — ראו את האזהרה לגבי פרופיל `cli` לעיל), הגדירו את `DOCKER_UPDATE_TRIGGER_FILE` בשירות
OmniRoute והפעילו תוכנת מעקב במארח:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

הנתיב חייב להיות בתוך `DATA_DIR` (ערכים יחסיים מחושבים ביחס אליו); כל נתיב אחר
נדחה. לאחר מכן, **עדכון עכשיו** כותב `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` לקובץ
הזה, מחזיר `202`, ולוח הבקרה מתשאל את `/api/system/version` עד שהגרסה החדשה פעילה
ואז נטען מחדש. במצב זה OmniRoute לעולם אינו מריץ מעטפת או פקודת Docker. כמו בכל פעולת
עדכון, הבקשה מתקבלת רק מלקוחות loopback/LAN.

ספריית נתונים המעוגנת באמצעות bind mount מספקת למארח נתיב יציב למעקב. יחידות `systemd` לדוגמה
(התאימו את `/srv/omniroute` לספרייה שמכילה את קובץ ה-compose ואת `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Watch for OmniRoute dashboard update requests

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Pull and recreate the OmniRoute container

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

השירות מסיר את הבקשה לפני משיכת התמונה, כך שהרצה שנכשלה לא תיכנס ללולאה. ללא
`DOCKER_UPDATE_TRIGGER_FILE`, לוח הבקרה ממשיך להשתמש בתהליך הפקודות הידני.

## זמינות: ברירת המחדל SQLite היא עותק יחיד

מלאי Docker / Kubernetes OmniRoute הוא** תהליך צומת אחד + כותב SQLite אחד** . זמינות גבוהה היא** לא נתמך** על הטופולוגיה ההיא.

| כְּפִיָה                            | תוֹצָאָה                                                                                                                                                                                                                                                                                               |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| העתק בודד                       | לַעֲשׂוֹת** לֹא** קנה מידה של פריסות מלאי על ידי הצבעה של העתקים על קובץ SQLite אחד. SQLite מסדרת כתיבה, אבל המגבלות והמטמון של תהליך-מקומי של OmniRoute אינם מתואמים, ושחזור מסד נתונים יכול להשאיר תהליך נוסף כתיבת תהליך לקובץ הישן. באמצעי אחסון ברשת כגון NFS או CIFS, הקובץ עדיין יכול להיות פגום. |
| צור מחדש / הפעל מחדש            | **הפסקה מלאה** של SSE בטיסה, הפעלות של לוח המחוונים ומצב בזיכרון. כל לקוח מחובר נופל. בקשות חדשות במהלך חלון נקודת הקצה הריקה מקבלים פרוקסי הפוך**`502 Bad Gateway: Unknown error`** , לא OmniRoute JSON — לקוחות לא יכולים להבחין בין זה לבין כשל בספק (#11015).                                   |
| אותה לולאת אירוע כמו `/healthz` | קטלוג עמוס או סימון דחיסה עלולים לעכב בדיקות. ב-Kubernetes, פסק זמן קצר של חיים יכול לגרום ל-kubelet להפעיל מחדש את** רַק** הֶעתֵק מְדוּיָק.                                                                                                                                                              |

**מטריצת בדיקה** (ראה גם [המלצות בדיקה של Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| בְּדִיקָה          | יַעַד                                                       | אין להשתמש                                      |
| -------------- | --------------------------------------------------------- | ----------------------------------------------- |
| חיים           | TCP על `PORT` (ברירת מחדל `20128`), או HTTP `/healthz` רך | `/api/monitoring/health`                        |
| נְכוֹנוּת         | HTTP `GET /healthz`                                       | פסקי זמן צמודים שמתייחסים לאירוע לולאה תפוס כמת |
| עמוק / בני אדם | `/api/monitoring/health`                                  | חיוניות קובלת אוטומטית                          |

**שדרוגים:** מצפים שכל פגישה תרד. לרוקן לקוחות אם אתה יכול; אין עדכון מתגלגל על ברירת המחדל SQLite. מדיניות ההפעלה מחדש Docker הפעל מחדש מיכל שיוצא. `HEALTHCHECK` דיווח `unhealthy` אינו כשלעצמו מפעיל מחדש קונטיינר פועל.

מניפסטים מוכנים ותרשים Helm בשידור חי ב- `deploy/kubernetes/` ו- `deploy/helm/omniroute/` — עיין [במדריך הפריסה של Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

קטע Kubernetes עבור א** העתק בודד** (צריך ליצור מחדש; אין להעלות `replicas` כנגד קובץ SQLite אחד):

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

`preStop` sleep מאפשר ל-kube להוריד את נקודות הקצה של השירות לפני SIGTERM** חָדָשׁ** התנועה מפסיקה לפגוע בתהליך הגוסס. בטיסות `/v1/responses` SSE מתנקז עד `SHUTDOWN_TIMEOUT_MS` (ברירת מחדל של 30s) באמצעות חוזי קבלה במשקל כבד (#11015). בקשות חדשות שעדיין מגיעות לתהליך מקבלות `503` + `Retry-After: 5`. הפער מחדש של נקודת קצה ריקה עד שההחלפה תהיה מוכנה נותרה הפסקה קשה — שהיא טופולוגיית SQLite, לא תצורת בדיקה שגויה.

Postgres חיצוני / multi-writer HA הוא** לֹא** נתיב מלאי מתועד. אם אתה צריך HA, שמור העתק בודד או הפעל טופולוגיה שהפרויקט נבדק ותיעד בנפרד. עבודת Postgres/MySQL גרה ב- [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). עד שזה יישלח, הדרך הנתמכת היחידה להתרבות** גָדוֹל** קיבולת `/v1/responses` היא N תהליכים עצמאיים (הסעיף הבא), לא `replicas > 1` על כרך אחד.

## קנה מידה: N תהליכים עצמאיים

### בעלות על סיבוב אסימון Codex

עותקים של חשבון Codex אחד אינם חייבים לצרוך באופן עצמאי את אסימון הרענון החד פעמי שלו. במופעים שצורכים רק אישורים מסונכרנים, הגדר `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (כינוי `cx`). השאר אותו לא מוגדר על הבעלים של הסיבוב היחיד. כל תהליך עדיין צריך `DATA_DIR` משלו; אפשרות זו אינה חולקת SQLite ואינה מספקת סנכרון אסימונים או נעילה מבוזרת.

המופע הפסיבי קורא מחדש את החיבור כאשר יש צורך ברענון ומאמץ רק אסימון גישה אחר שלא פג. אחרת, הרענון מושבת מבלי לפוג או לבטל את החיבור או לספור כשל מפסק הרענון. כשלי אימות אמיתיים במעלה הזרם עדיין משתמשים בחשבונאות כשלים רגילה, צינון אקספוננציאלי ובשגיאת הלקוח הרגילה; השבתת החשבון נשארת לצמיתות. סנכרן את האסימונים המסובבים של הבעלים לפני שפג תוקפם של אסימוני הגישה (ברירת המחדל של הפקת הרענון הפרואקטיבית היא חמש דקות), או ייבא מחדש את קובץ Codex Auth. יבוא פסיבי מאחסן את האסימונים שסופקו מבלי לאמת אותם בנקודת הקצה של האסימון. רענון dashboard/API ידני מחזיר את `409 refresh_disabled`; כניסות OAuth חדשות לא השתנו. ראה [התייחסות לסביבה](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

תהליך צומת אחד הוא** ערימת V8 אחת** . שניים חופפים ~ 3 MiB / ~ 750k-token-coding agent `POST /v1/responses` (RTK + Caveman) מבטלים את הערימה הזו ב- ~ 12 Gi (`FATAL ERROR: Reached heap limit`) ויכולים OOM ל-16 Gi cgroup. ראה [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). המדידה הזו היא א** זיכרון-תקציב** אזהרה, לא מוצר hard-max של שניים בו-זמנית ארוכה `/v1/responses`. כניסת צ'אט במשקל כבד מסודרת על ידי תקציב בייט אינטגרציה הנגזר אוטומטית (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) בגודל מאותה תקרה V8/cgroup — עוקף אותו כלפי מעלה (או הגדרת מכסת ספירת בקשות `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` מדור קודם) בתהליך שכבר גודלו כבר מציג את ההפסקה. צ'אטים קטנים, `/healthz`, `/v1/models` ו- MCP הם** לֹא** בכובע הזה.

### תהליך אחד: יותר משני `/v1/responses` ארוכים

א** בָּרִיא** תהליך (ערימה מתחת ל- `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, ברירת המחדל `0.75`)** מַאִי** להריץ יותר משני `POST /v1/responses` ארוכים בו-זמנית כאשר לתקציב בתים בטיסה (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) בכל התהליך יש עדיין מקום. גופים בגובה `OMNIROUTE_CHAT_LARGE_BODY_BYTES` או מעל (ברירת מחדל 256 KiB) לוקחים את אותה חכירה כבדה כמו בקשות כבדות מבנה ומשתמשות באותו [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). עשרות לקוחות SSE ארוכים במקביל (המפעילים צריכים לעתים קרובות 40–50) הוא א** זיכרון-תקציב** שאלה גודל — heap + primary/headroom חריצים + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — לא מגבלת מוצר קשה "מקסימום 2". ערימה בלחץ עדיין נשפכת עם `503` שניתן לנסות שוב אז #7849 לא חוזר.

אֶל** להרבות ערימות** (חללי V8 עצמאיים)** הַיוֹם** :

| לַעֲשׂוֹת                                                                                                     | אל תעשה                                             |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| לָרוּץ** נ containers/pods** , כל אחד עם שלו** שֶׁלוֹ** `DATA_DIR` / נפח                                       | הגדר `replicas > 1` כנגד קובץ SQLite אחד            |
| גודל כבד + בריא-מרווח ראש מתקציב ערימה/בייט בטיסה; 1–2 הוא ברירת המחדל השמרנית #7849, לא מקסימום מוצר קשה | תן לתהליך אחד 8 × RAM ומכסת ספירה בלתי מוגבלת       |
| אופציונלי: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` עבור** מוני מכסות משותפים**               | התייחס Redis כאל SQLite — משותף, זה לא              |
| שכפל סודות ספק לכל מופע (או קבל לוחות מחוונים מחולקים)                                                    | צפו ללוח מחוונים אחד / יומן שיחות אחד על פני מופעים |
| חזית עם כל מאזן עומסים; דביק על ידי מקש API או סשן זה מספיק                                               | דרוש תוכנת ביניים המודעת לגודל ספציפי לספק          |

ניתן לשתף זיקה בין הפעלה לחשבון גם באמצעות Redis: הגדר `OMNIROUTE_SESSION_AFFINITY_STORE=redis` ו- `REDIS_URL` בכל תהליך, עם אותו `REDIS_KEY_PREFIX` והגדרת `sessionAffinityTtlMs` חיובית. סיכות פותרות זהויות של חשבון שימוש גיבוב לחיבור המקומי הכשיר של כל תהליך, כך שחשבונות OAuth עם מטא-נתונים של זהות תואמים אינם צריכים להיות בעלי חיבור תואם IDs. זהויות חשבון ידועות עדיפות על פני IDs מקומי סותר ברזולוציית סיכות ובפינוי מוגן; רשומות ללא זהות (או מתקשרים לפינוי ללא זהות) שומרים על משמר ID מדור קודם. חשבונות ללא זהות שימוש יציבה עדיין דורשים התאמת IDs. שגיאות Redis או שיחות העולות על 100 ms נופלות בחזרה ל- SQLite המקומי. כל חנות זיקה של Redis מגדירה פעולות יוצאות דופן ב-8, עוקפת Redis מיד כשהיא מלאה, ומשחררת משבצות רק כשהעבודה הבסיסית מסתיימת, לא במועד האחרון של המתקשר. במהלך הפסקת Redis אין אמת משותפת: כל מופע חוזר לזיקה המקומית שלו, הפעלות עשויות להצמיד מחדש פעם אחת בכל מופע, ומופעים עשויים להתפצל. הדביקות מתכנסת מחדש דרך Redis כאשר היא מתאוששת. גבולות הזמן הקצוב ממתינים, לא שלח EVAL, שעלול לנחות לאחר החזרה. כתיבת ניתוב משווה את הערך המדויק שנצפה על ידי החלטת הניתוב, לא קריאה חדשה בזמן המוטציה; החמצה נצפתה או תצפית ניתנת להשוואה של SQLite כמפתח Redis נעדר. סיכות מיושנות מוחלפות ב- CAS אחד, כך שפקודה מאוחרת לא יכולה להחליף או למחוק סיכה חדשה יותר ושונה. Redis קורא באופן אטומי מחזיר את הערך ואת השרת הנותר TTL; PTTL חיובי (או ללא תפוגה) קובע את החיים, לא חותמת JSON של הכותב או השעון של הקורא. צילומי מצב מקומיים ממפים את TTL שנותר לתאריך יעד מקומי; מפתחות JSON קיימים נשארים קריאים והבתים הגולמיים שלהם נשמרים עבור CAS. Redis הוא המקור היחיד של האמת בזמן שהוא עונה. העליות, נגיעות ומחיקות משותפות שאושרו מסירות את הערך המקומי, לעולם אל תתקין או תרענן אותו. SQLite בנתיב Redis מחזיק רק את החלטות הנפילה של מופע זה משלו משגיאות Redis, פסקי זמן או רווית קבלה, מוגבלת TTL כמו קודם. סיכה מקומית חסרה בהפסקה מאוחרת יותר עולה בחירה חדשה אחת (החמצה אחת של הנחיה-מטמון), לא חשבון שגוי או פונה. העליות שנדחו מחזירות את הזוכה המשותף ואת TTL הנותר שלו מבחינה אטומית: בחירה רגילה בודקת מחדש את המועד האחרון המקומי הממופת ומשתמשת בזוכה זכאי עדיין חי, נוגעת בשימוש וברישום עבור חשבון זה ללא כתיבה משותפת נוספת. אם הוא לא זמין, הבחירה שומרת על המועמד המקומי, משאירה את הסיכה המשותפת ללא שינוי ופולטת הודעת ניפוי באגים אחת. דחוי CAS לא כותב SQLite; שגיאות Redis, פסקי זמן או רוויה בכניסה להחיל את הפעולה המקומית הקיימת במקום זאת. אם תשובת מוטציה שנשלחה מגיעה לאחר פסק זמן (התקבלה, נדחתה או שגיאה), השווה-ומחיקה של ערך סידורי מדויק מסיר רק את שורת פסק-זמן זהה ל-bytes. אין לחכות בין ההשוואה הזו לבין המחיקה; כתיבת הפסקה חדשה יותר נשמרת. פינוי שמור מסיר את הסיכה המקומית של החשבון הכושל אפילו עם Redis למטה, ומנקה אותו שוב לאחר פינוי משותף שאושר. ממתינים לתשובות משותפות קודמות לא ניתן לשחזר סיכה מקומית שסולקה מכיוון שהצלחות משותפות לעולם לא כותבות SQLite. הפסקה מאוחרת יותר יכולה להצמיד חשבון מחדש; כתיבה משותפת שהתקבלה מאוחר יותר קיימת רק ב- Redis. מתפסים Redis אין להתייעץ עם מדינת החזרה המקומית. כשהנהג כבוי, פינים שנבחרו לאחרונה שומרים על צורת SQLite JSON עם ארבעה שדות מדור קודם; רק ניתוב Redis מוסיף את זהות החשבון המגובב. סיכות שנשלפו מראש נבדקות מחדש בגבול התפוגה שלהן. בחירה ללא חכירה Redis קוראת מחדש את החנות, אך תכנון שכירות סינכרוני עדיין יכול להשתמש בסיכה שפונה בין אחזור מראש לתכנון (חלון מקובל של מאמץ מיטבי). התחייבות לחכירה אינה יכולה להחליף חשבונות לאחר תביעה מתמשכת: בהעלאה שנדחתה היא שומרת על המועמד הנטען עבור בקשה זו בלבד ומשאירה את הזוכה המשותף ללא נגיעה, כך שהסכמה בין המקרים מוגבלת לנתיב זה. שאר הטבלה עדיין חלה: זה לא חולק דביקות של הפעלה משולבת, סיכות סיבוב Codex מקוריות, סמפורות חשבון, נעילות, מגבלות הוצאות, תצורה או יומני שיחות.

חומרה: לכל מופע בו זמנית `/v1/responses` ארוך הוא a** זיכרון-תקציב** שאלה (heap + inflight-byte / #10110). `N` עצמאיים `DATA_DIR` עדיין מכפילים ערימות: המארח RAM חייב לכסות `N × cgroup`, לא "תרמיל אחד של 16 Gi עם N = 8." לעולם אין `replicas > 1` על קובץ SQLite אחד.

חיבור סקיצה (שתי ערימות, שני כרכים — לא `deploy.replicas: 2`):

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

צפיפות בתהליך (דחיסה מחוץ ל- HTTP isolate) היא [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). אשכול לוגי אחד במצב עמיד משותף הוא [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## שגיאות אזוריות Gemini בתוך Docker

Google AI Studio / Gemini API יכול להחזיר HTTP 400 עם FAILED_PRECONDITION ו- `User location is not supported for the API use.` בקשה מוצלחת על המארח אינה מוכיחה שהמכולה משתמשת באותו מסלול יוצא. הזמנת DNS, קישוריות IPv4/IPv6, ניתוב VPN ופרוקסי מוגדרים יכולים להיות שונים. בדוק [את האזורים הנתמכים של Google](https://ai.google.dev/gemini-api/docs/available-regions) וכן את נתיב החיבור בפועל; שגיאה זו לבדה אינה מזהה מפתח API גרוע.

### העדיפו פרוקסי ספציפי לחיבור

השתמש [בתצורת ה-proxy לכל חיבור](../ops/PROXY_GUIDE.md#4-level-proxy-system) של OmniRoute עבור חיבור Gemini המושפע, ולאחר מכן חזור** בדיקת חיבור** ובקשה קטנה עם אותו דגם. זה שומר על הטווח של שינוי הניתוב לחיבור זה. ודא שה-proxy נגיש מהמכולה, ושהחיבור באמת בוחר אותו. שינוי המסלול אינו מבטיח זכאות אזורית במעלה הזרם.

### השווה בין רשת מארח למכולות

שמור על המפתח, הדגם והבקשה זהים בעת השוואת תוצאות מאומתות; לעולם אל תדביק אישורים, סיסמאות פרוקסי או כותרות הרשאות מלאות בבעיה. ראשית בדוק אילו משפחות כתובות מציע ה- OS resolver, באמצעות אותה פקודה על המארח ובתוך הקונטיינר:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

החלף `omniroute` בשירות שאתה מפעיל (לדוגמה, `omniroute-web`). פקודות אלו מדפיסות משפחות כתובות ללא אישורים או כתובות IP. `6` שהוחזר מראה רק תוצאת IPv6 DNS : הוא כן** לֹא** להוכיח נתיב IPv6 שמיש או גישת API. במקום שבו מותקן `curl`, השווה `curl -4 -I https://generativelanguage.googleapis.com` עם `curl -6 -I https://generativelanguage.googleapis.com` בשתי הסביבות. תגובת HTTP מוכיחה קישוריות עבור אותו בדיקה, גם אם זו שגיאה לא מאומתת; רק בקשת הדגם המאומת בודקת את זכאות Gemini.

### אלטרנטיבה ברמת המארח: מדיניות IPv6 ו-Resolver פועלת

הכתב של [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) החזיר את הגישה לסביבתם על ידי הפעלת ה- IPv6 של מיכל ושינוי בחירת כתובת glibc. התייחס לזה כאל חלופה ספציפית לסביבה. אשר את כללי המארח העובד IPv6, container egress/routing וחומת אש לפני התאמת העדפות הפותר. כתובת ULA פרטית בפני עצמה אינה מייצרת קישוריות IPv6 ציבורית.

עבור שירותים שכבר מחוברים לרשת ברירת המחדל של Compose, קטע זה מאפשר IPv6 ברשת זו; שמור על שאר השירות, היציאות, אמצעי האחסון והתצורה שלך:

```yaml
networks:
  default:
    enable_ipv6: true
```

עבור רשת בעלת שם, הפעל אותה ברשת שאליה השירות מצטרף בפועל. Docker יכול להקצות תת-רשת ULA ; בחר רשת משנה מפורשת שאינה חופפת רק כאשר הרשת שלך דורשת זאת. ראה אפשרויות [רשת Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) [וחיבור רשת](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

על א** תמונה מבוססת glibc** , `/etc/gai.conf` יכול לשנות את בחירת הכתובת. המאגר הנוכחי Dockerfile משתמש בדביאן; תמונות מבוססות musl מותאמות אישית אינן חולקות מנגנון זה. ההתאמה המדווחת משנה את תווית ULA מ- `label fc00::/7 6` ל- `label fc00::/7 1`. התחל מטבלת המדיניות המלאה של התמונה ושמר את הערכים האחרים שלה: הוספת ערך `label` או `precedence` מחליפה את טבלת ברירת המחדל, כך שקובץ המכיל רק את השורה שהשתנתה אינו מספיק. [הפניה לתצורת glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) מתעדת את הסמנטיקה הזו. התקן את הקובץ הנבדק לקריאה בלבד ב- `/etc/gai.conf` וצור מחדש את השירות כדי להחיל אותו.

זה משנה את בחירת כתובת OS עבור** כל התעבורה היוצאת באותו מיכל** . זה לא מאלץ כל אפליקציה לבחור IPv6: סדר DNS ובחירת החיבורים של Node גם הם חשובים. בפרט, `--dns-result-order=ipv4first` מעדיף IPv4 ואינו תרופה לכשל IPv4-only. ראה [סדר Node DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

בדוק מחדש Gemini ואת הספקים האחרים שלך לאחר כל שינוי ברמת המארח. כדי לחזור אחורה, הסר את תושבת ה- `gai.conf` המותאמת אישית, שחזר את תצורת הרשת הקודמת וצור מחדש את service/network המושפע במהלך חלון תחזוקה. יצירה מחדש של רשת יכולה להפריע למכולות אחרות המחוברות אליה; אל תמחק את נפח הנתונים הקבוע.

## הערות חשובות

- **מצב WAL של SQLite:** יש לאפשר ל-`docker stop` להסתיים, כדי ש-OmniRoute יוכל לבצע checkpoint של השינויים האחרונים בחזרה אל `storage.sqlite`. קובצי ה-Compose המצורפים כבר מגדירים תקופת חסד של 40 שניות לעצירה. אם אתם מריצים את ה-image ישירות, השאירו את `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** הגדירו ל-`true` אם גיבויים שגרתיים/לפני כתיבה מנוהלים חיצונית. מיגרציות של מסדי נתונים קיימים עדיין דורשות תמונת מצב עמידה משלהן לצורכי בטיחות ואמצעי הגנה למיגרציה המונית.
- **שמירת נתונים:** תמיד חברו volume אל `/app/data` כדי לשמר את מסד הנתונים, המפתחות והתצורות שלכם בין הפעלות מחדש של הקונטיינר.
- **תצורת פורט:** דרסו את משתנה הסביבה `PORT` כדי לשנות את פורט ברירת המחדל `20128`.

## ראו גם

- [מדריך פריסה ב-VM](../ops/VM_DEPLOYMENT_GUIDE.md) — הגדרת VM + nginx + Cloudflare
- [מדריך פריסה ב-Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — פריסה אל Fly.io
- [תצורת סביבה](../reference/ENVIRONMENT.md) — תיעוד מלא של `.env`
