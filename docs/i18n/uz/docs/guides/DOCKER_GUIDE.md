# 🐳 Docker Guide — OmniRoute (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Docker yordamida joylashtirish bo‘yicha to‘liq ma’lumotnoma. Tezkor boshlash uchun [README faylidagi Docker bo‘limi](../README.md#-docker) bilan tanishing.

## Mundarija

- [Tez yugurish](#quick-run)
- [Atrof-muhit fayli bilan](#with-environment-file)
- [Docker Yozish](#docker-compose)
- [Mavjud profillar](#available-profiles)
- [Konteynerning qattiqlashishi](#container-hardening)
- [OmniRoute Docker da ishlayotganida xost CLI vositalarini sozlash](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Qdrant Sidecar](#qdrant-sidecar)
- [Ishlab chiqarish kompozitsiyasi](#production-compose)
- [Dockerfayl bosqichlari](#dockerfile-stages)
- [Muhitning muhim o'zgaruvchilari](#critical-environment-variables)
- [Docker Caddy bilan yozish (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Tez tunnel](#cloudflare-quick-tunnel)
- [Rasm teglari](#image-tags)
- [Docker da boshqaruv paneli yangilanishlari](#dashboard-updates-in-docker)
- [Mavjudligi: standart SQLite bitta nusxali](#availability-default-sqlite-is-single-replica)
- [Docker ichidagi Gemini mintaqaviy xatolar](#gemini-regional-errors-inside-docker)
- [Muhim eslatmalar](#important-notes)

---

## Tez yugurish

> **O'z-o'zidan mezbon bitta buyruqdami?** See the [Self-Host Guide](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (published image + Redis, loopback-only, no profile choice). The Quick Run below is the single-container path for users who already run Redis elsewhere.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Atrof-muhit fayli bilan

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
# Asosiy profil (CLI vositalarisiz)
docker compose --profile base up -d

# CLI profili (Claude Code, Codex, OpenClaw ichiga o‘rnatilgan)
docker compose --profile cli up -d

# Host profili (avvalo Linux uchun; host CLI binar fayllarini faqat o‘qish rejimida ulaydi)
docker compose --profile host up -d

# Web profili (veb-sessiya provayderlari uchun Chromium/Playwright)
docker compose --profile web up -d

# CLI va CLIProxyAPI yordamchi konteynerini birlashtirish
docker compose --profile cli --profile cliproxyapi up -d
```

## Mavjud profillar

OmniRoute asosiy joylashtirish shakllari uchun Compose profillari bilan taqdim etiladi. Muhitingizga mos profilni tanlang.

| Profil            | Xizmat           | Qachon foydalanish kerak                                                                                                                                                | Buyruq                                       |
| ----------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (standart) | `omniroute-base` | Interfeyssiz server / minimal ish muhiti, provayder CLI vositalari qo‘shilmagan                                                                                         | `docker compose --profile base up -d`        |
| `cli`             | `omniroute-cli`  | `omniroute providers/setup/doctor` va ichiga o‘rnatilgan CLI vositalarini (Codex, Claude Code, Droid, OpenClaw) chaqiradigan agentli ish jarayonlari                    | `docker compose --profile cli up -d`         |
| `host`            | `omniroute-host` | `~/.local/bin`, `~/.codex`, `~/.claude` va boshqalarni faqat o‘qish rejimida ulash orqali host CLI vositalariga `network_mode` kabi kirishni xohlaydigan Linux hostlari | `docker compose --profile host up -d`        |
| `cliproxyapi`     | `cliproxyapi`    | Yuqori oqimdagi CLI proksilash uchun [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) yordamchi konteynerini `8317` portida ishga tushirish                  | `docker compose --profile cliproxyapi up -d` |
| `web`             | `omniroute-web`  | Brauzer talab qiladigan veb-sessiya provayderlari: `gemini-web`, `claude-web`, `claude-turnstile` (`runner-web` yig‘iladi, Chromium kiritilgan)                         | `docker compose --profile web up -d`         |

> Bir nechta profilni birlashtirish mumkin: `docker compose --profile cli --profile cliproxyapi up -d`.

## Konteynerning qattiqlashishi

`docker-compose.yml` -dagi `base`, `web`, `cli` va `host` ilova xizmatlari `cap_drop: [ALL]` va `no-new-privileges:true` xavfsizlik variantidan foydalanadi. Tasvir root bo'lmagan foydalanuvchi `node` sifatida ishlaydi va yuqori portlarda tinglaydi, shuning uchun u Linux imkoniyatlariga muhtoj emas. Xavfsizlik parametri o'rnatilgan ikkilik fayllar orqali jarayonlarning imtiyozlarga ega bo'lishini oldini oladi.

Faqat `cli` profili avtomatik yangilash uchun Docker rozetkasini o'rnatadi. [Escape lyukiga qarang: Xavfsizlik oqibatlari uchun konteynerning o'z CLIs sozlang](#escape-hatch-configure-the-containers-own-clis-use-sparingly).

Ildiz fayl tizimi sukut bo'yicha yozilishi mumkin bo'lib qoladi. `cli` profili CLI konfiguratsiyasi va keshlarini konteynerning uy katalogiga yozadi, `web` profili Chromium seans holatini saqlaydi va Next.js ish vaqti `/app/data` tashqarida keshlarni yozishi mumkin.

`base` profili bilan faqat oʻqish uchun moʻljallangan ildiz fayl tizimini sinash uchun buni `docker-compose.yml` yonidagi `docker-compose.override.yml` sifatida saqlang. Yozish avtomatik ravishda bekor qilishni o'qiydi.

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

Mavjud `/app/data` to'plami yozilishi mumkin bo'lib qoladi. Ushbu bekor qilishni ishlab chiqarishda ishlatishdan oldin ish yukingizni sinab ko'ring, chunki u boshqa yo'llarga yozish kerak bo'lishi mumkin.

## OmniRoute Docker’da ishlaganda host CLI vositalarini sozlash

`omniroute setup-codex`, `setup-claude`, `config set <tool>` va boshqaruv panelidagi
**Konfiguratsiyani saqlash** tugmasi `~/.codex/*.config.toml` kabi fayllarga yozadi. Bu yoʻllar
faqat CLI amalda ishlayotgan kompyuterda maʼnoga ega. Ularni konteyner ichida
ishga tushirsangiz, yozuv konteynerning oʻz uy katalogiga (`/home/node` —
tasvir `USER node` bilan ishlaydi) tushadi; hostdagi hech bir CLI uni hech qachon oʻqimaydi va
konteyner qayta yaratilishi bilan u yoʻq qilinadi.

OmniRoute buni aniqlaydi va foydalana olmaydigan muvaffaqiyat haqida
xabar berish oʻrniga, koʻrsatmalar bilan yozishni rad etadi: CLI `2` kodi bilan yakunlanadi,
API esa `containerEphemeralTarget: true` bilan `422` javobini qaytaradi.

### Tavsiya etiladi: CLI’ni hostda, OmniRoute’ni Docker’da ishga tushiring

Konteyner API’ga xizmat koʻrsatadi; CLI esa hostdagi vositalaringizni sozlaydi.

```bash
docker compose --profile base up -d

npm install -g omniroute
omniroute connect http://localhost:20128   # CLI’ni konteynerga yoʻnaltiring
omniroute setup-codex                      # hostdagi haqiqiy ~/.codex katalogiga yozadi
```

Codex, Claude Code, Cursor yoki shunga oʻxshash vositalar noutbukingizda ishlasa,
bu toʻgʻri tanlovdir — odatda aynan shunday sozlama qoʻllanadi.

### Muqobil usul: host konfiguratsiya kataloglarini bind-mount qiling (`host` profili)

Agar konteynerning oʻzi host konfiguratsiyasiga yozishini istasangiz,
kataloglarni ulab, `CLI_CONFIG_HOME` qiymatini ulashning ildiz katalogiga yoʻnaltiring. `host` profili
buni allaqachon bajaradi:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Yoʻlni ishonchli qiladigan narsa bind mount hisoblanadi: OmniRoute
`/proc/self/mountinfo` faylini oʻqiydi va ulangan yoʻllarga (shuningdek,
ichki kataloglari ulangan kataloglarga — yuqoridagi `/host-home` tuzilmasi aynan shunday)
yozishga ruxsat beradi, ulanmagan yoʻllarga yozishni esa rad etishda davom etadi.

### Favqulodda yechim: konteynerning oʻz CLI vositalarini sozlash (ehtiyotkorlik bilan foydalaning)

CLI vositalari haqiqatan ham konteyner ichida joylashgan boʻlsa (`cli` profili), yozish
ataylab amalga oshiriladi. Istalgan `setup-*` buyrugʻiga `--allow-container-write` parametrini uzating
yoki server uchun `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` qiymatini oʻrnating. Yozish
konteynerdan uzoqroq saqlanmasligi haqidagi ogohlantirish bilan davom etadi.

> **Xavfsizlik ogohlantirishi — `cli` profili + `docker.sock` ulanishi.**
> Konteyner ichidagi avtomatik yangilagich stekni host demoni orqali qayta yarata olishi uchun
> `cli` profili `/var/run/docker.sock` faylini bind-mount qiladi
> (`src/lib/system/autoUpdate.ts` ushbu soket mavjudligini tekshiradi va u
> boʻlmasa Docker yoʻlini chetlab oʻtadi). Bu soket **host root huquqlariga ishonch
> chegarasi** hisoblanadi: unga kira oladigan har qanday narsa hostdagi Docker demonini
> root sifatida boshqaradi — u hostdagi istalgan konteynerni yaratishi, tekshirishi,
> toʻxtatishi va oʻchirishi mumkin.
> Oqibatlari:
>
> 1. **`cli` profilining portini hech qachon tarmoqqa ochmang.** Uni
>    `127.0.0.1` manzilida eʼlon qiling (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`)
>    — LAN orqali kirish mumkin boʻlgan `cli` profili boshqaruv paneli darajasidagi har qanday RCE’ni
>    hostning toʻliq buzib kirilishiga aylantiradi.
> 2. **`cli` profiliga boshqa hech qanday host katalogini bind-mount qilmang.**
>    Docker soketi va har qanday qoʻshimcha ulanish konteynerga fayl tizimingiz hamda host
>    konfiguratsiyangizga toʻliq oʻqish/yozish imkonini beradi. Agar vosita loyihani
>    koʻrishi kerak boʻlsa, uni CLI binar fayli orqali mahalliy ishga tushiring — loyihani
>    `cli` konteyneriga ulamang.
>
> Agar konteyner ichida avtomatik yangilash kerak boʻlmasa, `cli` profilini oʻchirilgan holda qoldiring
> (`COMPOSE_PROFILES=core,redis` yoki qisqaroq variant). Boshqa profillar
> Docker soketini ulamaydi.
>
> MITM bilan bogʻliq tahdid modeli uchun `docs/security/MITM-TPROXY-DECRYPT.md` fayliga (git’da mavjud; `/docs` ichiga kompilyatsiya qilinmaydi),
> `codex`/`claude-code`/`droid`/`openclaw` binar fayllarining kelib chiqish zanjiri uchun esa
> `docs/security/SUPPLY_CHAIN.md` fayliga qarang.

## Redis Sidecar

OmniRoute taqsimlangan soʻrovlar tezligi cheklagichi va umumiy keshni taʼminlash uchun Redisʼga tayanadi. `redis` xizmati `docker-compose.yml` faylida **har doim belgilangan** (unda profil cheklovi yoʻq) va istalgan boshqa profil bilan birga ishga tushadi.

| Tafsilot                           | Qiymat                                           |
| ---------------------------------- | ------------------------------------------------ |
| Tasvir                             | `redis:7-alpine`                                 |
| Konteyner nomi                     | `omniroute-redis`                                |
| Ichki port                         | `6379`                                           |
| Xost porti (qayta belgilash)       | `REDIS_PORT` (standart qiymati `6379`)           |
| Xost bogʻlanishi (qayta belgilash) | `REDIS_BIND_HOST` (standart qiymati `127.0.0.1`) |
| Jild                               | `omniroute-redis-data` → `/data`                 |
| Holat tekshiruvi                   | `redis-cli ping` (10s interval)                  |

Tegishli muhit oʻzgaruvchilari:

- `REDIS_URL` — ilovaga kiritiladigan ulanish satri (standart qiymati `redis://redis:6379`).
- `REDIS_PORT` — Redis konteyneri uchun xost tomonidagi port xaritalanishi.
- `REDIS_BIND_HOST` — port eʼlon qilinadigan xost interfeysi. Standart qiymati `127.0.0.1`.

> **Nega standart holatda loopback ishlatiladi:** sidecar `requirepass`siz ishlaydi va ilova
> konteynerlari unga compose tarmogʻi (`redis:6379`) orqali ulanadi — eʼlon qilingan port
> faqat xost tomonidagi vositalar (`redis-cli`, mahalliy `npm run dev`) uchun kerak.
> `0.0.0.0` manzilida eʼlon qilish autentifikatsiyasiz Redisʼni LAN tarmogʻingizdagi barcha
> xostlarga ochib qoʻyadi. Agar `REDIS_BIND_HOST=0.0.0.0` qiymatini oʻrnatsangiz,
> xizmatning `command:` qatoriga `--requirepass` parametrini ham qoʻshing.

**Redisʼni oʻchirib qoʻyish** tavsiya etilmaydi (soʻrovlar tezligi cheklagichi xotiradagi zaxira mexanizmiga oʻtib, imkoniyatlari pasayadi). Agar bunga majbur boʻlsangiz, `docker-compose.yml` faylidagi `redis:` xizmat blokini olib tashlang/izohga aylantiring yoki uni nolga masshtablang:

```bash
docker compose up -d --scale redis=0
```

## Qdrant Sidecar

`memory` profili ixtiyoriy vektor do'koni sifatida Qdrant ishlaydi. Qachon foydalanishni bilish uchun [Xotira tizimiga](../frameworks/MEMORY.md) qarang.

Yangi o'rnatish uchun qo'shimcha qadam kerak emas: `docker compose --profile memory up -d` bo'sh hajm yaratadi.

### Mavjud Qdrant hajmi yangilanmoqda

Qdrant bitta tugundagi kichik versiyalarni o'tkazib yuborishni qo'llab-quvvatlamaydi: har bir boshlang'ich saqlashni oldingi minordan ko'chiradi. Joriy tasvirni eskiroq hajmda boshlash `Failed to read segment state` bilan ishga tushirilganda to'xtatilishi mumkin. Yangi yaratish faylini boshlashdan oldin har bir kichikning so'nggi yamog'i orqali `omniroute-qdrant-data` hajmini qadam qo'ying.

1. Yan vagonni to'xtating va tovushning nusxasini joriy katalogga saqlang:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Har bir versiyani bir martadan boshlang. Loop boshlanmagan yoki tayyor bo'lmagan birinchi versiyada to'xtaydi:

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

3. Yan vagonni yana ishga tushiring: `docker compose --profile memory up -d`.

Ovozingiz allaqachon ishga tushirilgan versiyalarni o'tkazib yuboring. OmniRoute v3.8.55 va undan oldingi versiyalari Qdrant v1.12.4 va v3.8.56 jo‘natilgan v1.17.1; loop v1.17.1 da boshlanadi, chunki u v1.12.4 tomonidan yozilgan xotirani ochadi.

Agar qadam bajarilmasa, qayta urinishdan oldin `qdrant-upgrade` konteynerini olib tashlang va `qdrant-storage.tgz` ovoz balandligiga tiklang. Bu orada OmniRoute ishlashda davom etadi: Qdrant kirish imkoni bo'lmaganda, qidirish mahalliy do'konga qaytariladi.

## Ishlab chiqarish kompozitsiyasi

Dev bilan birga ishlaydigan izolyatsiya qilingan ishlab chiqarish surati uchun `docker-compose.prod.yml` foydalaning.

| Tafsilot                        | Qiymat                                                                                |
| ------------------------------- | ------------------------------------------------------------------------------------- |
| Fayl                            | `docker-compose.prod.yml`                                                             |
| Standart boshqaruv paneli porti | `PROD_DASHBOARD_PORT=20130` (ichki `${DASHBOARD_PORT:-20128}` bilan taqqoslangan)     |
| Standart API porti              | `PROD_API_PORT=20131`                                                                 |
| Rasm                            | `omniroute:prod` ( `runner-cli` maqsadi asosida yaratilgan)                           |
| Redis konteyneri                | `omniroute-redis-prod` (`redis:8.8.6`, ajratilgan `redis-prod-data` hajmi)            |
| Ma'lumotlar hajmi               | `omniroute-prod-data` (nomlangan, qayta qurishda davom etgan)                         |
| Sog'liqni saqlash tekshiruvlari | `node healthcheck.mjs` + `redis-cli ping`, `depends_on` bilan Redis sog'lig'iga gated |

Qanday foydalaniladi:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Mahsulotlar to'plami ishlab chiqaruvchi tuzilmasi bilan parallel ravishda ishlaydi (turli konteyner nomlari, portlar va hajmlar), shuning uchun ishlab chiqarish davom etayotganda mahalliy ravishda takrorlashni davom ettirishingiz mumkin.

## Dockerfayl bosqichlari

Repozitoriy ko'p bosqichli Dockerfile (`Dockerfile`) ni yuboradi. To'rt bosqich ochiladi; foydalanish holatlaringiz uchun to'g'ri `target` tanlang.

| Bosqich       | Asosiy rasm           | Maqsad                                                                                                                                                                                                                                                                                               |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Deps (`npm ci --legacy-peer-deps`) ni o'rnatadi va `npm run build` ishga tushiradi ( sukut bo'yicha Turbopack — quyida Qurilish vaqti resurslariga qarang)                                                                                                                                           |
| `runner-base` | `node:26-trixie-slim` | Next.js mustaqil chiqishi bilan ishlab chiqarish muddati.** Hech qanday CLIs provayderi to'plamlanmagan.**                                                                                                                                                                                           |
| `runner-cli`  | `runner-base`         | `git`, `docker.io`, `docker-compose` va global CLIs qo'shadi : `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Agentlik ish oqimlari uchun buni tanlang.**                                                                                                                      |
| `runner-web`  | `runner-base`         | Veb-sessiya provayderlari uchun Playwright + Chromium brauzerini (`--with-deps`) qo‘shadi: `gemini-web`, `claude-web`, `claude-turnstile`.** Ushbu provayderlardan foydalanganda buni tanlang** — oddiy tasvir so'rov vaqtida bajarilmaydi (chiqarish kanallari ostidagi `-web` eslatmasiga qarang). |

Muayyan maqsadni qo'lda yarating:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Qurilish vaqti resurslari

Uchta qurilish arglari `builder` bosqichining narxini nazorat qiladi. Ular faqat qurilish vaqti — `OMNIROUTE_MEMORY_MB` (pastda) alohida, ish vaqti tugmasi.

| arg ni yarating             | Standart | Effekt                                                                                                         |
| --------------------------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`      | `0` veb-paket bilan tuziladi: eng past xotira, sekinroq. `1` Turbopack ni tanlaydi.                            |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`   | V8 to'p ship (`--max-old-space-size`) yumurtlamaya `next build` uchun.                                         |
| `OMNIROUTE_BUILD_WORKERS`   | `2`      | `CIRCLE_NODE_TOTAL` oziqlantiradi; Keyingi sahifa ma'lumotlarini yig'ish uchun `workers = N - 1` hosil qiladi. |

`OMNIROUTE_BUILD_WORKERS` - bu katta quruvchiga ko'tariladigan va cheklangan qurilish o'lganida shubhalanadigan kishi** keyin** `✓ Compiled successfully`. Har bir sahifa-ma'lumotlar ishchisi o'ziga xos jarayondir va ota `next build` o'zi ham shunday; jonli VPS reproduktsiyasi ( #7518 muammosi) har bir jarayonning RSS cho'qqisini `NODE_OPTIONS` uyasi bayrog'idan mustaqil ~ 4,5 GB da o'lchadi (Turbopack V8 uyasidan tashqari native/Rust xotirasida kompilyatsiya qiladi). Birlamchi `2` (→ 1 ishchi, jami 2 jarayon) nashr qilish quvuri ishlatadigan 16 GB / 4 vCPU GitHub-hostlangan yuguruvchilar uchun o‘lchamli. `8` da (→ 7 ishchi) bu yuguruvchining xotirasi tugab qoldi va buildkit `ResourceExhausted: ... cannot allocate memory` bilan qadamni bajara olmadi; `3` (→ 2 ishchi) har bir jarayon uchun RSS xulosa chiqarish o'rniga to'g'ridan-to'g'ri o'lchanganidan keyin ham mos kelmadi. `tests/unit/docker-build-memory-budget.test.ts` o'lchangan raqamga qarshi arifmetikani bajaradi va agar tugma yuguruvchidan kattaroq bo'lsa, muvaffaqiyatsiz bo'ladi.

Turbopack yashaydigan mahalliy Rust xotirasida kompilyatsiya qiladi** tashqarida** V8 to'plami, shuning uchun `OMNIROUTE_BUILD_MEMORY_MB` uni bog'lamaydi. Xotira shiftiga ega bo'lgan xostda konstruktsiya OOM killer tomonidan SIGKILLed bo'lib, hech qanday xato matni yo'q — u shunchaki o'rta `Creating an optimized production build` to'xtatadi, bu esa xotiradan ko'ra osilgan kabi o'qiladi. Shuning uchun `Dockerfile` sukut bo'yicha webpack (`OMNIROUTE_USE_TURBOPACK=0`) ga o'rnatiladi, `npm run dev` / `npm run build` dan farqli o'laroq, bu erda Turbopack sukut bo'yicha kod hisoblanadi: qurish arglari bo'lmagan yalang'och `docker build .` (Temir yo'l va boshqa bir marta bosiladigan xostlar ishlaydi) xotirasi cheklangan quruvchida jimgina o'lib ketmasligi kerak. Chop etilgan tasvirlar allaqachon `OMNIROUTE_USE_TURBOPACK=0` `docker-publish.yml` aniq o'tadi. Ko'p RAM bo'lgan quruvchida tezroq qurish uchun Turbopack tanlang:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` yoqilgan, shuning uchun `next build` ota-onani boshqaradi** va** bir ishchi jarayoni va har biri alohida `OMNIROUTE_BUILD_MEMORY_MB` hurmat qiladi. Idishning shiftini bir marta emas, balki ikki baravar kattaroq o'lchamda.

Ushbu daraxtda o'lchangan (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Bundler   | Konteyner shifti | Natija                                              |
| --------- | ---------------- | --------------------------------------------------- |
| Turbopack | 8 GiB / 16 GiB   | OOM ikkalasida ham jimgina o'ldirilgan              |
| veb-paket | 8 GiB            | ishchi SIGKILLed qurish                             |
| veb-paket | 12 GiB           | muvaffaqiyatga erishdi, 11,1 GiB cho'qqisiga chiqdi |

### Ish vaqti standartlari

`runner-base` tomonidan eksport qilingan standart qiymatlar: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Docker-da xotira harakati:

- Rasm `OMNIROUTE_MEMORY_MB=1024` o'rnatadi va undan `NODE_OPTIONS=--max-old-space-size=1024` hosil qiladi.
- Haqiqiy server jarayoni `OMNIROUTE_MEMORY_MB` o'qiydi va `--max-old-space-size=<OMNIROUTE_MEMORY_MB>` qo'shadigan mustaqil ishga tushirgich tomonidan boshlanadi.
- Tugun oxirgi takrorlangan `--max-old-space-size` qiymatidan foydalanadi, shuning uchun `OMNIROUTE_MEMORY_MB` o'rnatilishi samarali Docker yig'ish chegarasini boshqaradi.
- Tasvir har doim uni o'rnatganligi sababli, ishga tushirgichning o'z RAM-kalibrlangan zaxirasi hech qachon Docker ostida qo'llanilmaydi. Ish yuki uchun uni aniq ko'taring (quyidagi jadval). `2048` kodlash agenti `/v1/responses` uchun hali juda kichik.

<a id="runtime-ram-for-coding-agents"></a>

### Kodlash agentlari uchun ish vaqti RAM

1 GiB Docker standarti ishlab chiqarish hajmi emas, balki dashboard/light-chat qavatdir. Uzoq `POST /v1/responses` jismlar (yuzlab xabarlar, o'nlab vositalar) siqish vaqtida bir nechta xotiradagi grafiklarni saqlaydi. Ikkita bir-biriga o'xshash ~ 3 MiB / ~ 750k token so'rovlari V8ni bir vaqtning o'zida bekor qildi.** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) va shuningdek, 16 GiB cgroup OOM urdi. [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) ga qarang.

Hajmi** cgroup `--memory` to'pning ustida** — mahalliy buferlari, SQLite va siqish vositachilari V8 dan tashqarida joylashgan.

| Ish yuki                                        | `OMNIROUTE_MEMORY_MB`   | Konteyner / guruh            | Eslatmalar                                                                                       |
| ----------------------------------------------- | ----------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| Boshqaruv paneli, bitta yorug'lik suhbati       | `1024` (asl rasm)       | ≥2 GiB                       |                                                                                                  |
| Bitta kodlash agenti (Claude/Codex/Grok)        | `8192`                  | ≥10 GiB                      | Oddiy bir seansli `/v1/responses`                                                                |
| Bir vaqtning o'zida ikkita uzun `/v1/responses` | `10240`–`12288`         | ≥12–16 GiB                   | ~ 12 GiB uyasida o'lchangan V8 bekor qilish                                                      |
| Uch + bir vaqtda uzoq kontekst                  | bitta jarayonda qilmang | serializatsiya / ko'proq RAM | Birlamchi og'ir vazn toifasiga kirish - 1 ta parvoz; uni RAM ko'tarish abortni qaytadan kiritadi |

Yalang'och metalldagi `omniroute serve` `OMNIROUTE_MEMORY_MB` bo'lganda ~ ning 35% RAM (qisqichli `[512, 4096]`) ni kalibrlaydi** sozlanmagan** . Docker har doim `1024` o'rnatadi, shuning uchun kalibrlash hech qachon rasmiy tasvirda ishlamaydi.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Muhim muhit o‘zgaruvchilari

[ENVIRONMENT.md](../reference/ENVIRONMENT.md) faylida hujjatlashtirilgan standart sozlamalardan tashqari, Docker ostida ishga tushirishda quyidagi o‘zgaruvchilar eng muhim hisoblanadi:

| O‘zgaruvchi                   | Maqsadi                                                                                                                                                                                                                                                                            | Standart qiymat                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket ko‘prigi uchun umumiy maxfiy kalit. **Ishlab chiqarish muhitida talab qilinadi** — kuchli tasodifiy satrga o‘rnating.                                                                                                                                                    | o‘rnatilmagan (berilishi shart) |
| `REDIS_URL`                   | So‘rovlar chastotasini cheklovchi / kesh serveri uchun ulanish satri                                                                                                                                                                                                               | `redis://redis:6379`            |
| `REDIS_PORT`                  | Birga taqdim etiladigan Redis konteyneri uchun xost tomonidagi port                                                                                                                                                                                                                | `6379`                          |
| `REDIS_BIND_HOST`             | Birga taqdim etiladigan Redis porti e’lon qilinadigan xost interfeysi (AUTH qo‘shmaguningizcha loopback)                                                                                                                                                                           | `127.0.0.1`                     |
| `AUTO_UPDATE_HOST_REPO_DIR`   | O‘zini yangilash jarayonlari uchun `cli` profiliga `/workspace/omniroute` manzilida ulangan xost yo‘li                                                                                                                                                                             | `.` (joriy katalog)             |
| `OMNIROUTE_MEMORY_MB`         | Docker avtonom serveri uchun Node heap xotirasining ishlash vaqtidagi yuqori chegarasi; yuqoridagi obraz standart qiymatini bekor qiladi. Dasturlash agentlari: `8192`+ ([ishlash vaqtidagi RAM](#runtime-ram-for-coding-agents) bo‘limiga qarang).                                | `1024`                          |
| `DASHBOARD_PORT` / `API_PORT` | Boshqaruv paneli (20128) va API (20129) uchun ochiq portlarni o‘zgartirish                                                                                                                                                                                                         | `20128` / `20129`               |
| `APP_BIND_HOST`               | docker-compose boshqaruv paneli/API/jonli WS portlarini e’lon qiladigan xost interfeysi. `REQUIRE_API_KEY=false` (standart) bo‘lsa, `0.0.0.0` anonim `/v1` proksisini LAN uchun ochadi — faqat `REQUIRE_API_KEY=true` bilan yoki oldida teskari proksi mavjud bo‘lsa kengaytiring. | `127.0.0.1`                     |
| `CLIPROXY_BIND_HOST`          | docker-compose `cliproxyapi` yordamchi konteynerini e’lon qiladigan xost interfeysi — uning ma’lumotlar jildida provayder hisob ma’lumotlari saqlanadi.                                                                                                                            | `127.0.0.1`                     |
| `OMNIROUTE_PLUGINS_DIR`       | Ishlash vaqtidagi plagin skaneri o‘qiydigan va plaginlarni o‘rnatadigan katalog. Plaginlar bind-mount orqali ulanganida uni belgilang: standart qiymat `HOME` ga bog‘liq, obraz esa uni eksport qilmasligi mumkin.                                                                 | `~/.omniroute/plugins`          |
| `OMNIROUTE_BASE_PATH`         | Ilova teskari proksi ortida e’lon qilingandagi URL quyi yo‘li (masalan, `/omniroute`)                                                                                                                                                                                              | _(bo‘sh = ildiz)_               |
| `NEXT_PUBLIC_BASE_URL`        | Quyi yo‘lni o‘z ichiga olgan ommaviy brauzer manbasi (masalan, `https://host/omniroute`)                                                                                                                                                                                           | o‘rnatilmagan                   |
| `PROD_DASHBOARD_PORT`         | `docker-compose.prod.yml` uchun xost tomonidagi boshqaruv paneli porti                                                                                                                                                                                                             | `20130`                         |
| `CLIPROXYAPI_PORT`            | `cliproxyapi` yordamchi konteyneri uchun xost tomonidagi port                                                                                                                                                                                                                      | `8317`                          |

## Subpathdagi teskari proksi (Traefik / nginx)

Next.js `basePath` mustaqil to'plamga tuzilgan. OmniRoute pishirilgan qiymatni ilova ildizidagi sentinel faylida qayd etadi ( `npm run build` davomida yozilgan; `scripts/docker/ensure-docker-base-path.mjs` tomonidan o‘qiladi) va konteyner ishga tushganda uni `OMNIROUTE_BASE_PATH` bilan solishtiradi. Ular bir-biridan farq qilganda va tasvir domen ildizi uchun qurilgan bo‘lsa, kirish nuqtasi mustaqil manifestlarni, o‘rnatilgan `basePath`/`assetPrefix` literallarini qayta yozadi (Keyingi 16 SSR asset URLs `assetPrefix` dan faqat — ko‘rsatadi, `/_next/static` unga pastki yo‘lni aks ettiradi), pishgan media URLs, importz-manifests, oldindan berilgan xato sahifalari) va mijoz `process.env` shim `node dev/run-standalone.mjs` ishga tushishidan oldin.

### Qurilish yaratish (tavsiya etiladi)

Ikkala o'zgaruvchini `.env` ga o'rnating, so'ngra tasvir va ish vaqti mos kelishi uchun qayta tiklang:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` `OMNIROUTE_BASE_PATH` Docker build-arg va ish vaqti muhiti o‘zgaruvchisi sifatida oldinga siljitadi.

### Oldindan yaratilgan ildiz tasviri + ish vaqti subpath

Chop etilgan `cheaperinference/omniroute:*` tasvirlari domen ildizi uchun qurilgan. Siz hali ham ish vaqtida `OMNIROUTE_BASE_PATH` o'rnatishingiz mumkin; konteyner ishga tushirilganda paketni bir marta yamaladi. Uni mos keladigan umumiy manba bilan bog'lang:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Yo‘naltirish uchun teskari proksi-serverni sozlang** to'la** tashqi yo'l (prefiksni olib tashlamang). Traefik `PathPrefix(`/omniroute `)` `StripPrefix` holda konteynerga yo'naltirishi kerak, shuning uchun Next.js `/omniroute/...` oladi va `/omniroute/_next/...` dan aktivlarga xizmat qiladi.

Docker Healthcheck faol `OMNIROUTE_BASE_PATH` prefiksli engil `/healthz` hayotiy tsiklining yakuniy nuqtasini tekshiradi. `/api/monitoring/health` human/dashboard diagnostikasi uchun mavjud bo'lib qoladi; HEALTHCHECK konteynerini unga qaratish uchun (masalan, chuqur sog'liqni saqlashni ta'minlash uchun), `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health` o'rnating. Bu yo'l a** chuqur** tekshiring (DB + monitoringi xulosasi) — Docker ning kamdan-kam uchraydigan `HEALTHCHECK` uchun mos keladi, lekin agar siz qaytadan kirsangiz** emas** Kubernetes `livenessProbe` oraliqlari uchun.

Orkestrlar uchun (Kubernetes, Nomad va boshqalar):

| Prob               | Afzal                                                                 | Qochish                                                        |
| ------------------ | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| Jonlilik           | HTTP `GET /livez` yoki asosiy portdagi TCP (`PORT`, standart `20128`) | `/api/monitoring/health` tiriklik sifatida                     |
| Tayyorlik          | HTTP `GET /healthz`                                                   | Hodisa-loop bandini o'lik deb hisoblaydigan qattiq taym-autlar |
| Chuqur / qora quti | `/api/monitoring/health`                                              | —                                                              |

`/healthz` jarayonning hayot aylanishi haqida hisobot beradi (`ok` / `starting` / `stopping`). `/livez` faqat jarayon uchun jonli (ishlovchi har doim ishga tushishi mumkin bo'lganda 200 ta; u tayyor bo'lishini kutmaydi). Ikkalasi ham so'rovni ko'rib chiqish kabi bir xil Node hodisalar tsiklida ishlaydi, shuning uchun protsessor bilan bog'langan katalog yoki siqish ishi ularni — band ≠ o'lik bilan kechiktirishi mumkin. Agar HTTP problari vaqti tugasa, TCP jonliligiga ustunlik bering. To'liq tekshiruv yo'riqnomasi: [Monitoring qo'llanmasi — Kubernetes prob tavsiyalari](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Caddy bilan yozish (HTTPS Auto-TLS)

OmniRoute Caddy ning avtomatik SSL provayderi yordamida xavfsiz tarzda ochilishi mumkin. Domeningizning DNS A yozuvi serveringiz IP ga ishora qilishiga ishonch hosil qiling.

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

Caddy yuqoridagi konteyner uchun standart uzatish sarlavhalarini o'rnatadi. OmniRoute OAuth qayta qo'ng'iroqlari va yaratilgan umumiy havolalar uchun kanonik ommaviy manba sifatida `NEXT_PUBLIC_BASE_URL` foydalanadi; autentifikatsiya qilingan asboblar paneli yozuvlari bir xil kelib chiqish so'rovlaridan va seansga bog'langan CSRF himoyasidan foydalanadi. `OMNIROUTE_TRUST_PROXY` OmniRoute aniq konfiguratsiya oʻrniga ishonchli yoʻnaltirilgan sarlavhalardan umumiy manba olishini ataylab xohlaganingizda kengaytirilgan oʻrnatishlar uchun yoqing.

## Cloudflare Quick Tunnel

Docker joylashtirishlari uchun boshqaruv paneli `Dashboard → Endpoints` sahifasida bir marta bosish orqali ishga tushiriladigan **Cloudflare Quick Tunnel** imkoniyatini oʻz ichiga oladi. Birinchi marta yoqilganda `cloudflared` faqat zarur boʻlgandagina yuklab olinadi, joriy `/v1` endpoint’ingizga vaqtinchalik tunnel ishga tushiriladi va yaratilgan `https://*.trycloudflare.com/v1` URL manzili odatiy ommaviy URL manzilingiz ostida koʻrsatiladi.

Endpoint tunnel panellarini (Cloudflare, Tailscale, ngrok) faol tunnel holatini oʻzgartirmasdan `Settings → Appearance` orqali koʻrsatish yoki yashirish mumkin.

### Tunnel boʻyicha eslatmalar

- Quick Tunnel URL manzillari vaqtinchalik boʻlib, har bir qayta ishga tushirishdan keyin oʻzgaradi.
- OmniRoute yoki konteyner qayta ishga tushirilgandan keyin Quick Tunnel’lar avtomatik tiklanmaydi. Zarur boʻlganda ularni boshqaruv panelidan qayta yoqing.
- Boshqariladigan oʻrnatish hozirda `x64` / `arm64` arxitekturalaridagi Linux, macOS va Windows tizimlarini qoʻllab-quvvatlaydi.
- Boshqariladigan Quick Tunnel’lar cheklangan konteyner muhitlarida shovqinli QUIC UDP buferi ogohlantirishlarining oldini olish uchun standart holatda HTTP/2 transportidan foydalanadi. Boshqa transportdan foydalanmoqchi boʻlsangiz, `CLOUDFLARED_PROTOCOL=quic` yoki `auto` qiymatini oʻrnating.
- Docker tasvirlari tizim CA ildiz sertifikatlarini oʻz ichiga oladi va ularni boshqariladigan `cloudflared` jarayoniga uzatadi, bu tunnel konteyner ichida ishga tushirilganda TLS ishonch xatolarining oldini oladi.
- OmniRoute yangi nusxani yuklab olish oʻrniga mavjud bajariladigan fayldan foydalanishini istasangiz, `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` qiymatini oʻrnating.

## Rasm teglari

| Rasm                         | teg      | Hajmi             | Tavsif                                                         |
| ---------------------------- | -------- | ----------------- | -------------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB siqilgan | Eng yuqori** nashr etilgan** barqaror SemVer (git `main` emas) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB siqilgan | GitOps uchun ushbu teg sinfini mahkamlang                      |

Xuddi shu tasvirlar uchta repozitoriyda, bir xil arxitektura dayjestlari bilan chop etiladi: `cheaperinference/omniroute` (Docker Hub, Arzon xulosalar tashkiloti, 3.8.53 dan boshlab), `ghcr.io/cheaper-inference/omniroute` va eskirgan `diegosouzapw/omniroute` oʻzining tortishish tarixini saqlaydi va hali ham har bir nashrni oladi. Mavjud `diegosouzapw/omniroute` joylashtirishlari yangilanib turadi; tasvir nomini almashtirish ixtiyoriy. Quyidagi `:next` / `:next-web` pre-reliz kanali faqat `diegosouzapw/omniroute` va GHCR uchun nashr etiladi.

Ko'p platformali manifest: `linux/amd64` + `linux/arm64` mahalliy (Apple Silicon, AWS Graviton, Raspberry Pi). Docker mos keladigan arxitekturani avtomatik ravishda tanlaydi; ARM xostlarida AMD64 emulyatsiyasini majburlash kerak bo'lsa, `--platform linux/amd64` dan o'ting.

<a id="release-channels"></a>

### Kanallarni chiqarish

OmniRoute barqaror relizlar, faol relizlar-tarmoq sinovlari va ishlab chiqish tuzilmalari uchun alohida Docker kanallarini nashr etadi.

| Kanal                           | Manba                                        | O'zgaruvchanlik                                 | Tavsiya etilgan foydalanish                                                                                                                                       |
| ------------------------------- | -------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned nashri                      | O'zgarmas                                       | Aniq relizni o'rnatadigan ishlab chiqarishni joylashtirish                                                                                                        |
| `:latest` / `:latest-web`       | Eng yuqori** nashr etilgan** barqaror SemVer | O'zgaruvchan barqaror ko'rsatkich               | Barqaror nashrlarni kuzatib boradi** keyin** a SemVer nashr qilish ishni — qiladi** emas** `main` yoki chiqarilmagan `release/v*` majburiyatlarini kuzatib boring |
| `:next` / `:next-web`           | Hozirgi standart `release/v*` filiali        | Chiqarilishdan oldingi o'zgaruvchan ko'rsatgich | Faol reliz bo'limiga tushgan, ammo hali barqaror versiyada bo'lmagan tuzatishlar sinovdan o'tkazilmoqda                                                           |
| `:main` / `:main-web`           | `main` filiali                               | O'zgaruvchan rivojlanish ko'rsatkichi           | Faqat ishlab chiqish va integratsiya testlari                                                                                                                     |

#### Veb-sessiya provayderlari: `-web` tasvirlari

Yuqoridagi har bir kanal `-web` yorlig'i (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`) sifatida ishlaydi, `runner-web` bosqichidan — bir xil tasvir va Playwright va Chromium brauzeri bilan qurilgan. Oddiy tasvir yuboriladi** holda** Chromium; `gemini-web`, `claude-web` va `claude-turnstile` ga kerak.

Muvaffaqiyatsizlik kechiktirildi, ishga tushirish vaqti emas: bu provayderlar o'z modellarini ro'yxatga oladi va asboblar panelida ulanganini ko'rsatadi va faqat birinchi so'rov bajarilmaydi.

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Agar siz ushbu provayderlardan foydalansangiz, — da bo'lgan kanalingizning `-web` tegini torting, boshqa hech narsa o'zgarmaydi. npm/CLI o'rnatishda ( Docker tasviri yo'q) ekvivalent etishmayotgan bo'lak brauzerning binari hisoblanadi: hostda `npx playwright install chromium` ishga tushiring.

#### Chiqarishdan oldingi kanaldan foydalanish

`next` kanali joriy standart `release/v*` bo'limiga har bir surishda qayta quriladi va AMD64 va ARM64 uchun chop etiladi. Eski texnik xizmat ko'rsatish shoxlari uni qayta yoza olmaydi. Kanal keyingi barqaror teg kesilgunga qadar faol reliz filialiga birlashtirilgan tuzatishlar uchun tortiladigan tasvirni taqdim etadi.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Docker Compose uchun tanlangan profil tomonidan ishlatiladigan rasm tegini bekor qiling, keyin torting va xizmatni qayta yarating:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Xavfsizlik va orqaga qaytish

`next` - suzuvchi pre-reliz kanali. U faol reliz bo'limiga har qanday surishda o'zgarishi mumkin va shunday bo'ladi** ishlab chiqarishda foydalanish uchun qo'llab-quvvatlanmaydi** . Muayyan tuzilishni baholashda tasvir dayjestini mahkamlang:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Sinovdan oldin OmniRoute ma'lumotlar hajmi yoki bog'langan ma'lumotlar katalogining zaxira nusxasini yarating. Orqaga qaytarish uchun avval ishlatilgan barqaror versiyani tiklang yoki konteynerni hazm qiling va qayta yarating:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Reliz filiali qurilishi hech qachon `latest` ko'chira olmaydi; faqat tegishli barqaror semantik versiya barqaror ko'rsatkichni targ'ib qilishi mumkin. `next` tasvirlari reliz tasvirini tekshirishni va CRITICAL zaiflik eshigini bloklashni saqlaydi.

**`latest` git uchun valyuta kafolati emas.** `main` yoki faol `release/v*` filialida birlashtirilgan tuzatishlar mavjud** emas** `:latest` ichida barqaror SemVer tasviri nashr etilgunga qadar va nashr qilish ishi `:latest` targ‘ib qilmaguncha (bu SemVer bilan bir xil digest). Agar GitHub allaqachon tuzatishni ko'rsatayotganda `latest` muzlatib ko'rinsa, chiqarish novdasini sinab ko'rish uchun `:next` torting yoki SemVer tegini kuting.

| Siz xohlaysiz                                                                             | Foydalanish                         |
| ----------------------------------------------------------------------------------------- | ----------------------------------- |
| GitOps / drift bo'lmasligi kerak bo'lgan ishlab chiqarish                                 | Pin `:X.Y.Z` (yoki tasvir dayjesti) |
| Nashr etilgan otxonalarni kuzatib boring va har bir nashrda qayta yaratishni qabul qiling | `:latest`                           |
| Chiqarilmagan `release/v*` majburiyatlarini sinab ko'ring                                 | `:next` (ishlab chiqarish emas)     |
| Test `main`                                                                               | `:main` (ishlab chiqarish emas)     |

## Dockerʼda boshqaruv paneli yangilanishlari

Eʼlon qilingan obraz konteyneri oʻzini oʻzi almashtira olmaydi. OmniRoute konteyner ichida ishlayotganini aniqlasa (`.git` checkout mavjud emas va npm orqali oʻrnatilmagan boʻlsa), bosh boshqaruv panelidagi yangilanish banneri npm/git koʻrsatmalari oʻrniga ishga tushirilishi kerak boʻlgan host buyrugʻini nusxalash tugmasi bilan koʻrsatadi:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

Xizmat nomi `AUTO_UPDATE_SERVICE` dan olinadi (standart qiymat — `omniroute`, yaʼni `docker-compose.selfhost.yml` ichidagi xizmat). `pull` faqat oʻzgaruvchan tegni (`latest`, `next`) yangilaydi; mahkamlangan `:X.Y.Z` tegi ishlatilsa, avval tegni tahrirlang.

### Host trigger fayli orqali bir bosishda yangilash

`/var/run/docker.sock` faylini mount qilmasdan **Hozir yangilash** funksiyasini ishlatish uchun (uni mount qilish konteynerga hostdagi root huquqini beradi — yuqoridagi `cli` profiliga oid ogohlantirishga qarang), OmniRoute xizmatida `DOCKER_UPDATE_TRIGGER_FILE` ni belgilang va hostda kuzatuvchini ishga tushiring:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Yoʻl `DATA_DIR` ichida boʻlishi shart (nisbiy qiymatlar unga nisbatan aniqlanadi); boshqa barcha yoʻllar rad etiladi. Shundan soʻng **Hozir yangilash** ushbu faylga `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` yozadi, `202` javobini qaytaradi va boshqaruv paneli yangi versiya ishga tushgunicha `/api/system/version` manzilini soʻrab turadi, keyin esa qayta yuklanadi. Bu rejimda OmniRoute hech qachon shell yoki Docker buyrugʻini ishga tushirmaydi. Boshqa barcha yangilash amallaridagi kabi, soʻrov faqat loopback/LAN mijozlaridan qabul qilinadi.

Bind orqali mount qilingan maʼlumotlar katalogi hostga kuzatish uchun barqaror yoʻl beradi. Namunaviy `systemd` unitlari (`/srv/omniroute` ni compose faylingiz va `data/` joylashgan katalogga moslang):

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

Xizmat olishdan oldin soʻrovni oʻchiradi, shu sababli muvaffaqiyatsiz bajarilish siklga tushib qolmaydi. `DOCKER_UPDATE_TRIGGER_FILE` belgilanmasa, boshqaruv paneli qoʻlda bajariladigan buyruq jarayonidan foydalanishda davom etadi.

## Mavjudligi: standart SQLite bitta nusxali

Birja Docker / Kubernetes OmniRoute hisoblanadi** bitta tugun jarayoni + bitta SQLite yozuvchi** . Mavjudligi yuqori** qo'llab-quvvatlanmaydi** bu topologiyada.

| Cheklov                                                        | Natija                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yagona yozuvchi                                                | Do** emas** bir xil SQLite fayliga qarshi bir nechta replikalarni ishga tushiring. Bu DB ni buzadi.                                                                                                                                                                                                                       |
| Qayta yaratish / qayta ishga tushirish / HEALTHCHECK o'ldirish | **To'liq uzilish** parvozdagi SSE, asboblar paneli seanslari va xotira holati. Har bir ulangan mijoz tushadi. Bo'sh so'nggi nuqta oynasidagi yangi so'rovlar teskari proksini oladi**`502 Bad Gateway: Unknown error`** , OmniRoute emas JSON — mijozlar buni provayderning ishlamay qolishi (#11015) dan ajrata olmaydi. |
| `/healthz` bilan bir xil hodisa tsikli                         | Band bo'lgan katalog yoki siqish belgisi probalarni kechiktirishi mumkin; qisqa vaqt tugashidan so'ng uni qayta ishga tushiradi** faqat** replika.                                                                                                                                                                        |

**Prob matritsasi** (shuningdek qarang: [Kubernetes tekshiruvi tavsiyalari](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Prob             | Maqsad                                                        | foydalanmang                                                   |
| ---------------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
| Jonlilik         | TCP da `PORT` (standart `20128`) yoki yumshoq HTTP `/healthz` | `/api/monitoring/health`                                       |
| Tayyorlik        | HTTP `GET /healthz`                                           | Hodisa-loop bandini o'lik deb hisoblaydigan qattiq taym-autlar |
| Chuqur / odamlar | `/api/monitoring/health`                                      | Avtomatlashtirilgan kubelet jonliligi                          |

**Yangilanishlar:** har bir seans tushishini kuting. Iloji bo'lsa, mijozlarni to'kib tashlang; standart SQLite hech qanday yangilanish yo'q. Compose `restart: unless-stopped` plus Docker `HEALTHCHECK` ham konteyner Nosog'lom — bir xil portlash radiusi bo'lganda yagona jarayonni almashtiradi.

Tayyor manifestlar va Helm diagrammasi `deploy/kubernetes/` va `deploy/helm/omniroute/` — -da yashaydi, [Kubernetesni joylashtirish bo'yicha qo'llanmaga](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) qarang.

a uchun Kubernetes parchasi** bitta nusxa** (Qayta yaratish kerak; bitta SQLite faylga nisbatan `replicas` ko'tarmang):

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

`preStop` uyqusi kube xizmatining so'nggi nuqtalarini SIGTERM oldin tushirishga imkon beradi** yangi** trafik o'lish jarayoniga urishni to'xtatadi. Parvozdagi `/v1/responses` SSE og'ir vaznli kirish ijarasi (#11015) orqali `SHUTDOWN_TIMEOUT_MS` gacha (standart 30s) sarflanadi. Jarayonga yetib boradigan yangi so'rovlar `503` + `Retry-After: 5` oladi. O'zgartirish tayyor bo'lgunga qadar qayta yaratish bo'sh so'nggi nuqta bo'shlig'i prob noto'g'ri konfiguratsiyasi emas, balki SQLite topologiyasi bo'lgan qattiq uzilish — bo'lib qoladi.

Tashqi Postgres / ko'p yozuvchi HA hisoblanadi** emas** hujjatlashtirilgan zaxira yo'li. Agar sizga HA kerak bo'lsa, bitta nusxani saqlang yoki loyiha sinovdan o'tkazgan va alohida hujjatlashtirilgan topologiyani ishga tushiring. Postgres/MySQL ishi [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) da yashaydi. Bu kemalar qadar, ko'paytirishning yagona qo'llab-quvvatlanadigan usuli** katta** `/v1/responses` sig'imi N mustaqil jarayon (keyingi bo'lim), bir jilddagi `replicas > 1` emas.

## Kengaytirish: N mustaqil jarayon

### Codex token aylanish egaligi

Bitta Codex hisobining nusxalari uning bir martalik yangilanish tokenini mustaqil ravishda iste'mol qilmasligi kerak. Faqat sinxronlashtirilgan hisobga olish ma'lumotlarini iste'mol qiladigan holatlarda `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (taxallus `cx`) ni o'rnating. Yagona aylanish egasida uni sozlanmagan holda qoldiring. Har bir jarayon uchun hali ham o'z `DATA_DIR` kerak; bu parametr na SQLite ulashmaydi, na token sinxronizatsiyasini yoki taqsimlangan qulfni ta'minlamaydi.

Passiv misol yangilash kerak bo'lganda ulanishni qayta o'qiydi va faqat boshqa, muddati tugamagan kirish tokenini qabul qiladi. Aks holda, ulanish muddati tugamasdan yoki o'chirilmasdan yoki yangilash-to'xtatuvchining xatosini hisoblamasdan yangilash o'chiriladi. Haqiqiy yuqori oqim autentifikatsiya xatoliklari hali ham oddiy nosozlik hisobi, eksponensial sovutish va oddiy mijoz xatosidan foydalanadi; hisobni o'chirish doimiy bo'lib qoladi. Kirish tokenlari muddati tugashidan oldin egasining aylantirilgan tokenlarini sinxronlashtiring (standart proaktiv yangilash muddati besh daqiqa) yoki Codex auth faylini qayta import qiling. Passiv importlar taqdim etilgan tokenlarni tokenning oxirgi nuqtasida tasdiqlamasdan saqlaydi. Qo'lda dashboard/API yangilash `409 refresh_disabled` ni qaytaradi; yangi OAuth loginlari o'zgarmadi. [Atrof-muhit ma'lumotnomasiga](../reference/ENVIRONMENT.md#passive-codex-token-refresh) qarang.

Bitta tugun jarayoni** bitta V8 to'plami** . Ikkita bir-biriga o'xshash ~ 3 MiB / ~ 750k-token kodlash agenti `POST /v1/responses` (RTK + Caveman) bu yig'ilishni ~ 12 Gi (`FATAL ERROR: Reached heap limit`) da bekor qiladi va 16 Gi cguruhni OOM qilishi mumkin. [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) qarang. Bu o'lchov a** xotira byudjeti** ogohlantirish, ikki bir vaqtda uzoq `/v1/responses` bir mahsulot qattiq-max emas. Og'ir vaznli chatga kirish o'sha V8/cgroup shiftidan — o'lchamiga ega bo'lgan avtomatik qabul qilingan bayt byudjeti (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) bilan bog'lanadi va uni yuqoriga ko'tarib (yoki eski `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` so'rovlar soni chegarasini o'rnatish) allaqachon o'lchamdagi jarayonda bekor qilishni qaytadan kiritadi. Kichik chatlar, `/healthz`, `/v1/models` va MCP** emas** o'sha qopqoqda.

### Bitta jarayon: ikkitadan ortiq uzun `/v1/responses`

A** sog'lom** jarayon ( `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO` ostidagi yig'ma, standart `0.75`)** mumkin** jarayon boʻyicha parvoz-bayt byudjeti (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) hali ham joy boʻlsa, bir vaqtning oʻzida ikkitadan ortiq uzun `POST /v1/responses` ishga tushiring. `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (standart 256 KiB) yoki undan yuqori bo‘lgan jismlar tuzilmaviy talablar bilan bir xil og‘ir vaznli ijarani oladi va bir xil [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` escape (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`) dan foydalanadi. Bir vaqtning o'zida o'nlab uzoq SSE mijozlari (operatorlar ko'pincha 40-50 talab qiladi) - bu** xotira byudjeti** savol — hajmi uymoq + primary/headroom uyalar + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — emas qattiq "max 2" mahsulot chegarasi. Bosim ostidagi to'p hali ham qayta urinib ko'riladigan `503` bilan to'kiladi, shuning uchun #7849 qaytmaydi.

Kimga** to'plamlarni ko'paytiring** (mustaqil V8 eski joylar)** bugun** :

| Do                                                                                                                                           | Bunday qilma                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Yugurish** N containers/pods** , har biri o'z bilan** o'z** `DATA_DIR` / hajm                                                                | `replicas > 1` bitta SQLite fayliga o'rnating                                  |
| Hajmi og'ir in-flight + sog'lom-headroom dan to'p/inflight-bayt byudjet; 1–2 - konservativ #7849 sukut bo'lib, qattiq mahsulot maksimal emas | Bitta jarayonga 8 × RAM va cheksiz hisoblash boshini bering                    |
| Majburiy emas: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` uchun** umumiy kvota hisoblagichlari**                                   | Redis umumiy SQLite — sifatida munosabatda bo'ling                             |
| Har bir misol uchun provayder sirlarini takrorlang (yoki bo'lingan asboblar panelini qabul qiling)                                           | Bitta boshqaruv paneli / bitta qo'ng'iroqlar jurnalini misollar bo'ylab kuting |
| Har qanday yuk balansi bilan old; API kaliti yoki sessiya tomonidan yopishqoqlik etarli                                                      | Sotuvchiga xos o'lchamni biladigan o'rta dasturni talab qiling                 |

Seansdan hisobga yaqinlik Redis orqali ham bo'lishi mumkin: har bir jarayon uchun bir xil `REDIS_KEY_PREFIX` va ijobiy `sessionAffinityTtlMs` sozlamasi bilan `OMNIROUTE_SESSION_AFFINITY_STORE=redis` va `REDIS_URL` ni o'rnating. Pinlar har bir jarayonning tegishli mahalliy ulanishiga xeshlangan foydalanish hisobi identifikatorlarini hal qiladi, shuning uchun identifikator metamaʼlumotlariga mos keladigan OAuth hisoblarida mos keladigan IDs ulanishi boʻlishi shart emas. Ma'lum hisob identifikatorlari qarama-qarshi mahalliy IDs ko'ra PIN o'lchamlari va qo'riqlanadigan ko'chirishda ustunlik qiladi; identifikatorsiz yozuvlar (yoki identifikatorsiz qo'ng'iroq qiluvchilarni ko'chirish) meros ID qo'riqchisini saqlab qoladi. Barqaror foydalanish identifikatoriga ega bo'lmagan hisoblar hali ham mos keladigan IDs talab qiladi. Redis xatolari yoki 100 ms dan ortiq qo'ng'iroqlar mahalliy SQLite ga qaytadi. Har bir Redis yaqinlik do‘koni ajoyib operatsiyalarni 8 ga cheklaydi, to‘lganida darhol Redis chetlab o‘tadi va qo‘ng‘iroq qiluvchining oxirgi muddatida emas, faqat asosiy ish joyida bo‘lganda slotlarni chiqaradi. Redis uzilishi paytida umumiy haqiqat yo'q: har bir misol o'zining mahalliy yaqinligiga qaytadi, seanslar har bir misol uchun bir marta qayta tiklanishi mumkin va misollar bir-biridan farq qilishi mumkin. Yopishqoqlik tiklanganda Redis orqali qaytadan birlashadi. Vaqt tugashi kutish chegarasi, yuborilgan EVAL emas, bu esa qaytadan keyin tushishi mumkin. Marshrutlash yozuvlari yangi mutatsiya vaqtini o'qish emas, balki marshrutlash qarori tomonidan kuzatilgan aniq qiymatni solishtiradi; kuzatilgan miss yoki SQLite qayta kuzatuvi yo'q Redis kaliti sifatida taqqoslanadi. Eskirgan pinlar bir CAS almashtiriladi, shuning uchun kechikkan buyruq yangi, boshqa pinni almashtira olmaydi yoki o'chira olmaydi. Redis o'qiydi atomik qiymatni qaytaradi va qolgan server TTL; ijobiy PTTL (yoki muddati tugamagan) yozuvchining JSON vaqt tamg'asi yoki o'quvchi soatini emas, balki tiriklikni belgilaydi. Mahalliy snapshotlar TTL mahalliy muddatgacha qolgan xarita; mavjud JSON kalitlari o'qilishi mumkin bo'lib qoladi va ularning xom baytlari CAS uchun saqlanadi. Redis javob berayotganda haqiqatning yagona manbaidir. Tasdiqlangan umumiy qo'shimchalar, teginishlar va o'chirishlar mahalliy yozuvni olib tashlaydi, uni hech qachon o'rnatmang yoki yangilamang. Redis yo'lidagi SQLite faqat ushbu misolning Redis xatolari, taym-autlar yoki kirish to'yinganligidan kelib chiqqan o'zining qayta qarorlarini saqlaydi, avvalgidek TTL bilan chegaralangan. Keyinchalik uzilishda etishmayotgan mahalliy pin noto'g'ri yoki chiqarib tashlangan hisob uchun emas, balki bitta yangi tanlash (bir tezkor kesh o'tkazib yuborish) turadi. Rad etilgan qo'shimchalar umumiy g'olibni va uning qolgan TTL atomik tarzda qaytaradi: oddiy tanlov xaritada ko'rsatilgan mahalliy muddatni qayta tekshiradi va jonli g'olibni ishlatadi, foydalanishga tegadi va boshqa umumiy yozishsiz ushbu hisob qaydnomasiga kiradi. Agar u mavjud bo'lmasa, tanlov mahalliy nomzodni saqlab qoladi, umumiy pinni o'zgarishsiz qoldiradi va bitta disk raskadrovka xabarini chiqaradi. Rad etilgan CAS SQLite yozmaydi; Redis xatolar, vaqt tugashi yoki qabul qilishning to'yinganligi o'rniga mavjud mahalliy operatsiyani qo'llaydi. Agar yuborilgan mutatsiyaning javobi vaqt tugashidan keyin (qabul qilingan, rad etilgan yoki xato) kelsa, sinxronlashtirilgan aniq ketma-ketlashtirilgan qiymat solishtirish va o'chirish faqat baytga teng bo'lgan kutish vaqtining zaxira qatorini olib tashlaydi. Bu taqqoslash va o'chirish o'rtasida hech qanday kutish yo'q; yangi uzilish yozuvi saqlanadi. Himoyalangan ko‘chirish, hatto Redis pastga tushsa ham, muvaffaqiyatsiz hisobning o‘z mahalliy pinini olib tashlaydi va umumiy ko‘chirish tasdiqlangandan keyin uni yana tozalaydi. Kutilayotgan oldingi umumiy javoblar olib tashlangan mahalliy pinni tiklay olmaydi, chunki umumiy muvaffaqiyatlar hech qachon SQLite yozmaydi. Keyinchalik uzilishlar hisobni qayta tiklashi mumkin; keyinchalik qabul qilingan umumiy yozish faqat Redis da mavjud. Redis misses mahalliy zaxira holatiga murojaat qilmaydi. Drayv o'chirilgan bo'lsa, yangi tanlangan pinlar eski to'rt maydonli SQLite JSON shaklini saqlab qoladi; faqat Redis marshrutlash xeshlangan hisob identifikatorini qo'shadi. Oldindan olingan pinlar amal qilish muddati tugashi bilan qayta tekshiriladi. Redis ijarasiz tanlovi do'konni qayta o'qiydi, lekin sinxron ijarani rejalashtirish hali ham oldindan yuklash va rejalashtirish o'rtasida chiqarilgan pinni ishlatishi mumkin (qabul qilingan eng yaxshi harakat oynasi). Ijara majburiyati uzoq muddatli da'vodan keyin hisoblarni almashtira olmaydi: rad etilgan taqdirda u faqat ushbu so'rov uchun da'vo qilingan nomzodni saqlab qoladi va umumiy g'olibni daxlsiz qoldiradi, shuning uchun misollar bo'yicha kelishuv shu yo'lda chegaralanadi. Jadvalning qolgan qismi hali ham amal qiladi: bu kombinatsiyalangan seansning yopishqoqligi, mahalliy Codex burilish pinlari, hisob semaforlari, blokirovkalar, sarflanish cheklovlari, konfiguratsiya yoki qo'ng'iroqlar jurnallarini baham ko'rmaydi.

Uskuna: har bir misol uchun bir vaqtda uzun `/v1/responses` - a** xotira byudjeti** savol (uyma + inflight-byte / #10110). `N` mustaqil `DATA_DIR` s hali ham to‘plarni ko‘paytiradi: xost RAM “N = 8 bo‘lgan bitta 16 Gi pod”ni emas, balki `N × cgroup` qamrab olishi kerak. Hech qachon bitta SQLite faylida `replicas > 1`.

Eskizni tuzing (ikkita to'plam, ikki jild — emas `deploy.replicas: 2`):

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

Jarayondagi zichlik ( HTTP izolyatsiyasini siqish) [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) teng. Umumiy chidamli holatdagi mantiqiy klasterlardan biri [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) dir.

## Docker ichidagi Gemini mintaqaviy xatolar

Google AI Studio / Gemini API FAILED_PRECONDITION va `User location is not supported for the API use.` bilan HTTP 400 ni qaytarishi mumkin Xostdagi muvaffaqiyatli so‘rov konteyner bir xil chiqish marshrutidan foydalanishini isbotlamaydi. DNS tartibi, IPv4/IPv6 ulanishi, VPN marshrutlash va sozlangan proksi-serverlar farq qilishi mumkin. [Google ning qo'llab-quvvatlanadigan hududlarini](https://ai.google.dev/gemini-api/docs/available-regions) va haqiqiy ulanish yo'lini tekshiring; bu xatoning o'zi yomon API kalitini aniqlamaydi.

### Ulanish uchun maxsus proksi-serverni afzal ko'ring

Zararlangan Gemini ulanishi uchun OmniRoute ning [proksi-server konfiguratsiyasidan](../ops/PROXY_GUIDE.md#4-level-proxy-system) foydalaning va keyin takrorlang.** Sinov ulanishi** va bir xil modelga ega bo'lgan kichik so'rov. Bu o'sha ulanish uchun marshrut o'zgarishini saqlab qoladi. Proksi-serverga konteynerdan kirish mumkinligini va ulanish haqiqatan ham uni tanlaganligini tekshiring. Marshrutni o'zgartirish yuqori oqim mintaqaviy muvofiqligini kafolatlamaydi.

### Xost va konteyner tarmoqlarini solishtiring

Autentifikatsiya qilingan natijalarni taqqoslashda kalit, model va so‘rovni bir xilda saqlang; hech qachon hisob ma'lumotlarini, proksi-server parollarini yoki to'liq avtorizatsiya sarlavhalarini muammoga joylashtirmang. Avval xost va konteyner ichida bir xil buyruqdan foydalanib, OS resolver qaysi oilalar manzilini taklif qilishini tekshiring:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

`omniroute` o'zingiz ishlatadigan xizmat bilan almashtiring (masalan, `omniroute-web`). Ushbu buyruqlar manzillar oilalarini hisob ma'lumotlari yoki IP manzillarisiz chop etadi. Qaytarilgan `6` faqat IPv6 DNS natijasini ko'rsatadi: shunday qiladi** emas** foydalanish mumkin IPv6 marshruti yoki API kirishni isbotlash. `curl` o'rnatilgan joyda, ikkala muhitda `curl -4 -I https://generativelanguage.googleapis.com` bilan `curl -6 -I https://generativelanguage.googleapis.com` ni solishtiring. HTTP javobi, autentifikatsiya qilinmagan xato bo'lsa ham, ushbu tekshiruv uchun ulanishni isbotlaydi; faqat autentifikatsiya qilingan model so'rovi Gemini muvofiqligini tekshiradi.

### Xost darajasidagi muqobil: ishlaydigan IPv6 va rezolyutsiya siyosati

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) muxbiri IPv6 konteynerini yoqish va glibc manzilini tanlashni o'zgartirish orqali o'z muhitiga kirishni tikladi. Buni atrof-muhitga xos alternativa sifatida ko'ring. Resolver parametrlarini sozlashdan oldin ishchi xost IPv6, konteyner egress/routing va xavfsizlik devori qoidalarini tasdiqlang. Shaxsiy ULA manzili o'z-o'zidan umumiy IPv6 ulanishini o'rnatmaydi.

Compose standart tarmog‘iga allaqachon biriktirilgan xizmatlar uchun ushbu fragment o‘sha tarmoqdagi IPv6 yoqadi; xizmatingiz, portlar, hajmlar va konfiguratsiyaning qolgan qismini saqlab qoling:

```yaml
networks:
  default:
    enable_ipv6: true
```

Nomlangan tarmoq uchun uni xizmat haqiqatda qo'shiladigan tarmoqda yoqing. Docker ULA pastki tarmog'ini ajratishi mumkin; aniq, bir-biriga mos kelmaydigan pastki tarmoqni faqat sizning tarmog'ingiz talab qilganda tanlang. [Docker IPv6 networking](https://docs.docker.com/engine/daemon/ipv6/) va [Compose network options-ga](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) qarang.

a kuni** glibc-ga asoslangan rasm** , `/etc/gai.conf` manzil tanlashni o'zgartirishi mumkin. Joriy Dockerfile ombori Debian'dan foydalanadi; maxsus musl asoslangan tasvirlar bu mexanizmni baham emas. Xabar qilingan sozlash ULA yorlig'ini `label fc00::/7 6` dan `label fc00::/7 1` ga o'zgartiradi. Tasvirning to'liq siyosat jadvalidan boshlang va uning boshqa yozuvlarini saqlang: `label` yoki `precedence` yozuvini qo'shish ushbu standart jadvalni almashtiradi, shuning uchun faqat o'zgartirilgan qatorni o'z ichiga olgan fayl etarli emas. [Glibc konfiguratsiya ma'lumotnomasi](https://github.com/bminor/glibc/blob/master/posix/gai.conf) ushbu semantikani hujjatlashtiradi. Ko'rib chiqilgan faylni faqat o'qish uchun `/etc/gai.conf` da bog'lang va uni qo'llash uchun xizmatni qayta yarating.

Bu OS manzili tanlovini o'zgartiradi** ushbu konteynerdagi barcha chiquvchi trafik** . Bu har bir ilovani IPv6 tanlashga majburlamaydi: Tugunning DNS tartibi va ulanish tanlovi ham muhim. Xususan, `--dns-result-order=ipv4first` IPv4 afzal ko'radi va IPv4-only muvaffaqiyatsizligi uchun vosita emas. [Node DNS buyurtmasiga](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder) qarang.

Xost darajasidagi har qanday o'zgarishlardan keyin Gemini va boshqa provayderlaringizni qayta sinovdan o'tkazing. Orqaga qaytarish uchun maxsus `gai.conf` o'rnatish moslamasini olib tashlang, oldingi tarmoq konfiguratsiyasini tiklang va ta'sirlangan service/network parvarishlash oynasida qayta yarating. Tarmoqni qayta yaratish unga biriktirilgan boshqa konteynerlarni to'xtatishi mumkin; doimiy ma'lumotlar hajmini o'chirmang.

## Muhim eslatmalar

- **SQLite WAL rejimi:** OmniRoute eng soʻnggi oʻzgarishlarni `storage.sqlite` fayliga checkpoint qilishi uchun `docker stop` buyrugʻiga yakunlanish imkonini berish kerak. Toʻplamdagi Compose fayllarida toʻxtatish uchun 40 soniyalik imtiyozli muddat allaqachon belgilangan. Agar tasvirni bevosita ishga tushirsangiz, `--stop-timeout 40` parametrini saqlang.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Muntazam/yozishdan oldingi zaxira nusxalari tashqi vositalar orqali boshqarilsa, `true` qiymatini belgilang. Mavjud maʼlumotlar bazasi migratsiyalari uchun hamon alohida ishonchli xavfsizlik nusxasi va ommaviy migratsiyadan himoya mexanizmi talab qilinadi.
- **Maʼlumotlarni doimiy saqlash:** Konteyner qayta ishga tushirilganda maʼlumotlar bazasi, kalitlar va konfiguratsiyalarni saqlab qolish uchun har doim `/app/data` manziliga hajm ulang.
- **Port konfiguratsiyasi:** Standart `20128` portini oʻzgartirish uchun `PORT` muhit oʻzgaruvchisini qayta belgilang.

## Shuningdek qarang

- [VMʼga joylashtirish qoʻllanmasi](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare sozlamalari
- [Fly.ioʼga joylashtirish qoʻllanmasi](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Fly.ioʼga joylashtirish
- [Muhit konfiguratsiyasi](../reference/ENVIRONMENT.md) — Toʻliq `.env` maʼlumotnomasi
