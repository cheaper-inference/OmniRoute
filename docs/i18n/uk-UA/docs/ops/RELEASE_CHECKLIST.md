# Release Checklist (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Спрощений потік випусків, який використовує навички коду Claude для автоматизації.
>
> **Зберігайте queue/branch зеленим між випусками:** див. [RELEASE_GREEN.md](./RELEASE_GREEN.md) (сімейство `/green-prs` + `npm run check:release-green` + `/babysit` + щовечора). Запуск цього періодично — і особливо** раніше** цей контрольний список — робить випуск PR зеленим.

## Коротко

```bash
# 1. Підвищте версію та згенеруйте CHANGELOG (навичка)
/version-bump-cc patch    # або minor/major

# 2. Локально виконайте перевірку якості
npm run check              # лінтинг + тести
npm run test:coverage      # повна перевірка покриття (60/60/60/60)

# 3. Зберіть і виконайте димове тестування
npm run build
npm run test:e2e           # необов’язково, але рекомендовано

# 4. Згенеруйте випуск (навичка)
/generate-release-cc

# 5. Розгорніть (навичка)
/deploy-vps-both-cc        # або akamai-cc / local-cc

# 6. Зберіть підтвердження випуску (навичка)
/capture-release-evidences-cc
```

## npm Trusted Publishing (за замовчуванням, починаючи з версії 3.8.51) — поетапно за запитом, пряме як запасний варіант

`npm-publish.yml` публікує через** npm Trusted Publishing (OIDC)** за замовчуванням: завдання `stage-npm` (розміщене на github) обмінює id-токен GitHub на короткочасні облікові дані npm для запуску — У секретах сховища немає довготривалого маркера npm, немає підказки 2FA, походження додається. Це обхід санкцій npm тепер, коли токени, які пропускають 2FA, припиняються; він відновлює повністю автоматичний потік, який проект мав до версії 3.8.48, зберігаючи гарантію WS1.3 (маркер, що витік, не може опублікувати сам — немає маркера).

**Одноразове налаштування (власник):** npmjs.com → package `omniroute` → Settings → _Trusted Publisher_ → GitHub: власник `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (середовище: немає). Поки це не існує, автоматичний крок не виконується за допомогою `ENEEDAUTH`: повторна відправка за допомогою `publish_mode=staged` (нижче) або `direct`.

**Обов’язково перед кожним тегом:** відправити `npm-publish.yml` з `dry_run=true` під час останнього коміту. Він збирає, пакує, завантажує та встановлює tar-архів так само, як це робить публікація, без публікації; підсумок виконання записує SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Зелений** означає, що `publish` та кожна ланка `validate-npm-install` виконані успішно, а завдання публікації пропущено.
- **Червоний** означає відсутність тегу: виправте гілку релізу та відрепетируйте нову голову.
- Проведіть повторну репетицію, якщо надісланий файл змінився з моменту репетиції або коли йому минуло більше 24 годин: `npm install` вирішує діапазони залежностей у день запуску.
- Тег переходить до фіксації `main`. Запустіть `git fetch origin main`. Якщо `git diff --name-only <rehearsed commit> origin/main` містить список файлів, які надсилаються, повторіть також `main` (`--ref main`).

### Поетапна публікація (за запитом — `publish_mode=staged`)

Робочий процес npm-publish більше не публікує безпосередньо: він завантажує упакований архів (`check:pack-boot`), а потім запускає `npm stage publish` — точні байти зберігаються в реєстрі,** не встановлюється** до погодження власника. Ворота 2FA для людини перемістилися до AFTER доказу, а не до нього.

**Потік власника після того, як робочий процес стане зеленим:**

1. `npm stage list omniroute` — знайти ідентифікатор етапу (також надрукований у підсумку робочого процесу).
2. Перевірте поетапні байти (рекомендовано): `npm stage download <id>`, потім встановіть завантажений архів у тимчасовий префікс і завантажте його (`npm run check:pack-boot` автоматизує той самий пакет → інсталювати → вердикт завантаження в CI).
3. `npm stage approve <id>` — підказка 2FA IS публікація. `npm stage reject <id>` відкидає.
4. Мережа після публікації: перевірка після публікації (WS1.4 плану v3.8.49) встановлює опубліковану версію з публічного реєстру в чистий контейнер і завантажує її.

**Екстрений резерв:** `workflow_dispatch` з `publish_mode=direct` відновлює застарілий негайний `npm publish` (використовуйте, лише якщо сама постановка працює неправильно; запишіть, чому).

**Одноразове загартування (власник, npmjs.com):** налаштуйте Trusted Publisher для `omniroute` лише в режимі етапу, щоб витік довгоживучого токена не міг `npm publish` безпосередньо з будь-якого місця, де — CI може лише етап; лише випуски 2FA власника.

**Посібник зламаних артефактів (без змін):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` як рефлекс за замовчуванням (хвилини, оборотний); `npm unpublish` лише у вікні 72h/no-dependents і ніколи як перший хід. Docker: ніколи не переписуйте тег версії — rollback — це перевказування `latest` на останній якісний дайджест.

**Docker Hub `latest` (обов’язковий для кожної стабільної публікації SemVer ):** робочий процес `docker-publish` повинен мати теги** обидва** `X.Y.Z` і, коли `should-promote-latest.sh` погоджується, це найвищий стабільний SemVer, `:latest` з** той самий дайджест** . Після роботи: Дайджест концентратора `latest` дорівнює новому дайджесту SemVer і переміщеному `last_updated`. Не залишайте `:latest` у старішій збірці, поки в примітках до випуску йдеться про виправлення, які існують лише в git. Створення коротких інструкцій use `:latest`; GitOps має продовжувати закріплювати `X.Y.Z`. Перегляньте [канали випуску Docker](../guides/DOCKER_GUIDE.md#release-channels) і #10317.

**Організаційний репозиторій Docker Hub (`cheaperinference/omniroute`):** Docker Hub не може переміщувати репозиторій між просторами імен, тому `diegosouzapw/omniroute` зберігає свою історію залучення та кожен випуск, а завдання `mirror-org-dockerhub` `docker-publish` копіює кожну випущену версію (і `:latest` якщо вона підвищена) із `ghcr.io/cheaper-inference/omniroute` до репозиторію організації. Для цього потрібні секрети `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; без них завдання залишається зеленим із попередженням «Docker Hub org дзеркало пропущено», а інші реєстри публікуються нормально. Щоб пізніше опублікувати там випущену версію, запустіть** Дії → Дзеркало зображення Docker у Docker Hub org → Виконати робочий процес** з `version=X.Y.Z` (і `promote_latest` для найвищої стабільної версії): він копіює існуючі зображення, без перебудови. Огляд Docker Hub цього сховища встановлюється вручну: API, який його редагує, відхиляє маркери доступу організації. Вставте вміст `deploy/dockerhub/README.md`, того самого файлу, який робочий процес публікації надсилає до `diegosouzapw/omniroute`.

Той самий робочий процес також копіює кожен випуск до застарілого пакета GHCR `ghcr.io/diegosouzapw/omniroute` до 2027-06-30, тому встановлення, які все ще закріплені на ньому, продовжують оновлюватися; його індекс містить опис "переміщено до `ghcr.io/cheaper-inference/omniroute`". Йому потрібен секрет `GHCR_LEGACY_TOKEN` (класичний особистий маркер доступу `diegosouzapw` із `write:packages`); без нього це завдання пропускається з попередженням «Застаріле дзеркало GHCR пропущено».

### Зображення кандидата на заморожений випуск

`docker-publish` пропускає надсилання до гілки випуску, коли вона перестає бути гілкою за замовчуванням. Перш ніж додавати теги, запустіть вручну**Docker зображення кандидата** з `ref` встановленим на гілку замороженого випуску або повну фіксацію SHA. Робочий процес створює зображення, перевіряє реєстраційні дані та ключі доступу та за замовчуванням зберігає зображення як 3-денний артефакт без його публікації.

### Зображення торгової площадки DigitalOcean

Щойно робочий процес досягне гілки за замовчуванням, [робочий процес зображень DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) може бути успішним** Опублікувати в Docker Hub** запустити стабільний тег. Змінна сховища `DO_MARKETPLACE_AUTO` за замовчуванням відправляється вручну, лише якщо не встановлено або `off`. Використовуйте `build` для знімка та димовий тест HTTPS або `submit`, щоб також надіслати перевірений знімок на перевірку. Автоматичний запуск пропускає версії з наявним знімком.

Вручну надішліть випускну версію для відновлення. Стандартні збірки та димові тести `submit=false` ; `submit=true` також подає. Обидва тригери вимагають відповідних дайджестів для тегу випуску та `cheaperinference/omniroute:latest`. Перегляньте [набір зображень](../../deploy/digitalocean/README.md) для підтвердження облікових даних і списку.

## Швидкий шлях для термінових виправлень (мітка `hotfix`)

PR із міткою `hotfix` пропускає важку матрицю CI (9-сегментний E2E, контрольне підвищення покриття,
quality-gate, quality-extended) і зберігає швидкі та високоінформативні перевірки: збирання,
сегменти модульних тестів, інтеграційні тести, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
і перевірку запуску з tarball (`check:pack-boot`). Мета: зелений статус за ≤15 хв замість ~33 хв.

**Політика допуску — усі чотири умови обов’язкові (за зразком екстрених шляхів Chromium/VS Code/Node):**

1. **Критичність**: продакшн зламаний — опублікований артефакт аварійно завершується під час запуску /
   виправлення безпеки / проблема зачіпає кожного користувача релізу. «Важливо» не означає «зламано».
2. **Повноваження**: лише власник репозиторію застосовує мітку `hotfix`. Мітка Є
   схваленням — її ніколи не можна самостійно застосовувати до PR кампанії.
3. **Докази**: тіло PR містить посилання на попередній повністю зелений важкий запуск (набір,
   який повторно перевірили б пропущені завдання), а також на власний тест виправлення, що спочатку завершується невдало, а потім успішно.
4. **Обсяг**: лише cherry-pick — мінімальне виправлення, без рефакторингу та супутніх змін.

Пропущена поверхня перевірки покриття/контрольного підвищення повторно перевіряється наступним повним запуском у
гілці релізу (безперервно зелений реліз) — цей шлях пропускає ОЧІКУВАННЯ, але ніколи не перевірку.
Зміни лише в тестах (усі файли в `tests/`, жодного в `tests/e2e/`) автоматично пропускають матрицю E2E
без будь-якої мітки.

## Детальний контрольний список

### Попередній випуск

- [ ] Усі PRs націлені на цей випуск, об’єднано з `release/vX.Y.0`
- [ ] Усі відкриті елементи Linear/issue для цієї версії закрито або перенесено на наступний етап
- [ ] CI зелений на гілці `release/vX.Y.0`
- [ ] У коді немає маркерів `TODO(release)` : `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` базовий образ оновлений (наразі `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Версія та журнал змін

- [ ] Виконати `/version-bump-cc <patch|minor|major>` (навик Claude Code )
  - Шишки `package.json`, `electron/package.json`
  - Відновлює `CHANGELOG.md` з git-комітів після останнього тегу
  - Оновлення значків README.md
- [ ] Перегляньте вручну CHANGELOG.md та очистіть повідомлення комітів, якщо потрібно
- [ ] Переконайтеся, що останній розділ semver у `CHANGELOG.md` відповідає версії `package.json`
- [ ] Зберігайте `## [Unreleased]` як перший розділ журналу змін для майбутньої роботи
- [ ] Оновлення `docs/openapi.yaml` → `info.version` має відповідати версії `package.json`

### Якість коду

- [ ] `npm run lint` — 0 помилок (попередження вже існують)
- [ ] `npm run typecheck:core` — чистий
- [ ] `npm run typecheck:noimplicit:core` — чистий (суворий)
- [ ] `npm run check:cycles:ratchet` — в межах замороженої стелі `metrics.cycles` (голий `check:cycles` виходить 1 у будь-якому циклі, #15281)
- [ ] `npm run check:any-budget:t11` — в межах бюджету
- [ ] `npm run check:route-validation:t06` — чистий
- [ ] `npm run check:node-runtime` — підтримує мінімальний рівень виконання (`>=22.22.2 <23`, `>=24.0.0 <27`, за `SUPPORTED_NODE_RANGE` у `src/shared/utils/nodeRuntimeSupport.ts`; узгоджено з `package.json` `engines`)

### Тестування

- [ ] `npm run test:unit` — пас
- [ ] `npm run test:vitest` — pass (сервер MCP, autoCombo, кеш)
- [ ] `npm run test:coverage` — гейт 60/60/60/60 задоволений (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (якщо зміни торкаються DB / обробники)
- [ ] `npm run test:combo:matrix` — pass (матриця комбінованої стратегії: детерміновано підтверджує рішення щодо вибору всіх 22 загальнодоступних стратегій маршрутизації; запускається, коли торкається комбінованої маршрутизації, вирішення стратегії або резервної логіки)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (закритий реальний висхідний дим; створює знімок DB лише для читання з VPS `root@192.168.0.15`; звертається до реальних постачальників, коштує кредитів; ніколи не запускається в CI; пропускає чисто без шлюзу)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 сценаріїв HTTP проти живого сервера `.15` через звичайний вузол ESM; потрібен `ssh root@192.168.0.15`; creates/deletes лише комбінації `__live_test__*` ; вражає реальних постачальників; ніколи не працює в CI)
- [ ] `npm run test:e2e` — pass (UI зміни)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A зміни)
- [ ] `npm run test:ecosystem` — пас

### Гачки (перевірено Husky)

Хуки Husky живуть у `.husky/` та запускаються автоматично під час операцій git.

- **попередньо здійснити:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **попередній натискання:** швидкі детерміновані ворота — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (активовано 2026-06-13). Навмисно виключає `test:unit` (повільний; покривається завданням CI `test-unit` ).
  - Запустіть `npm run test:unit` вручну, перш ніж натискати випускні гілки.

Якщо підхоплення не вдається: виправте основну проблему, не обходьте її за допомогою `--no-verify`.

### Звичайні коміти

Усі пов’язані з випуском коміти мають відповідати формату `type(scope): subject`.

**Дійсні типи:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Дійсні області:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Ключові зміни: додайте нижній колонтитул `BREAKING CHANGE:` або `!` після області (наприклад, `feat(api)!: drop /v0`).

### Документація

- [ ] `npm run check:docs-sync` проходить (автоматичний запуск шляхом попередньої фіксації)
- [ ] `npm run check:docs-all` проходить. Його консультативний `check:deprecated-versions` позначає версії, явно пов’язані з OmniRoute (3.6.x і раніше), і ігнорує дати.
- [ ] `npm run check:env-doc-sync` виходить 0 — код ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env контракт незмінний
- [ ] `npm run check:doc-links` виходить 0 — немає зламаних внутрішніх посилань на розцінку після реструктуризації
- [ ] `docs/architecture/ARCHITECTURE.md` перевірено на дрейф storage/runtime
- [ ] `docs/guides/TROUBLESHOOTING.md` перевірено на змінну env та операційний дрейф
- [ ] Якщо `.env.example` змінено: `docs/reference/ENVIRONMENT.md` оновлено
- [ ] Якщо нова функція має UI: `docs/guides/USER_GUIDE.md` згадує про це
- [ ] Якщо нова функція має API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` оновлено
- [ ] Якщо новою функцією є модуль: виділений `docs/<MODULE>.md` існує
- [ ] Якщо порушується зміна: `docs/guides/TROUBLESHOOTING.md` має примітку щодо міграції

### i18n

- [ ] `npm run i18n:check` виходить зі стану перекладу 0 — (`.i18n-state.json`) синхронізовано з вихідними документами (немає дрейфованих джерел у строгому режимі; рекомендації щодо режиму попередження прийнятні для редагування документа в останню хвилину, але має бути 0 перед позначенням)
- [ ] `npm run i18n:check-ui-coverage` виходить з 0 — у кожній локалі UI на рівні 80% покриття або вище
- [ ] `npm run i18n:sync-ui:dry` повідомляє про 0 відсутніх ключів у всіх 66 цільових локалях (кожній локалі, крім джерела `en` )
- [ ] Якщо вихідні документи англійською мовою змінено, запустіть `npm run i18n:run` (потрібно `OMNIROUTE_TRANSLATION_API_KEY` у `.env`) перед додаванням тегів
- [ ] Внески перекладу можуть бути відкладені до наступного випуску, якщо вони незначні (відстежити в CHANGELOG)

### Міграція бази даних

- [ ] Якщо `src/lib/db/migrations/` має нові файли:
  - [ ] Кожна міграція є ідемпотентною (`CREATE TABLE IF NOT EXISTS` тощо)
  - [ ] Міграції, загорнуті в транзакції
  - [ ] Пронумеровано правильно (без пропусків у послідовності)
- [ ] Перевірте нову установку: видаліть `~/.omniroute/omniroute.db` та запустіть `npm run dev`
- [ ] Перевірте наявну інсталяцію: створіть резервну копію DB, запустіть міграцію, перевірте схему
- [ ] Файли WAL (`-wal`, `-shm`) обробляються правильно, якщо міграція переписує таблиці

### Каталог постачальників (перевірено Zod)

- [ ] `src/shared/constants/providers.ts` Zod схема дійсна під час завантаження
  - [ ] Усі постачальники мають обов’язкові поля (`id`, `label`, `kind` тощо)
  - [ ] `freeNote` для нових безкоштовних постачальників
  - [ ] Постачальники OAuth мають `oauthConfig` зареєстрований у `src/lib/oauth/constants/oauth.ts`
- [ ] Якщо додано нового постачальника: відповідний виконавець у `open-sse/executors/`
- [ ] Якщо формат не OpenAI: перекладач у `open-sse/translator/`
- [ ] Моделі, зареєстровані в `open-sse/config/providerRegistry.ts`
- [ ] Модульні тести в `tests/unit/` охоплюють класифікацію постачальників і маршрутизацію

### Робочий стіл (Electron)

Якщо `electron/` змінився:

- [ ] `npm run electron:smoke:packaged` проходить
- [ ] Збірки перевірені для принаймні одного з `:win`, `:mac`, `:linux`
- [ ] Термін дії сертифікатів підпису коду не закінчився (якщо підписується)
- [ ] версія `electron/package.json` відповідає кореневій `package.json`
- [ ] Покажчик каналу автоматичного оновлення оновлюється, якщо випускається для `stable`

### Побудувати макет

Репозиторій використовує три різні вихідні каталоги — ніколи їх не плутайте:

| Довідник  | призначення                                                      | Відстежено?     |
| --------- | ---------------------------------------------------------------- | --------------- |
| `src/`    | Джерело програми (TypeScript / TSX)                              | так             |
| `.build/` | Збірка проміжних продуктів — `next build` вихід (`distDir`)      | Ні (gitignored) |
| `dist/`   | Пакет npm — який можна відправити, зібраний `assembleStandalone` | Ні (gitignored) |

> **Примітка оператора:** віддалений каталог зображень VPS залишається `/usr/lib/node_modules/omniroute/app/`. Тільки** в репо** Вивід збірки переміщено (`app/` → `dist/`). Вміст `dist/` rsync навичок розгортання у віддаленому `app/` dir — не вимагає змін шляху VPS.

**Потік однієї збірки:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Зробіть NOT запустіть `npm run build` а потім окремий `npm run build:cli` для розгортання — використовуйте `npm run build:release` який виконує чисту перебудову + sentinel однією командою.

### Перевірка артефакту

- [ ] `npm run build:release` вдається, а `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` чистий — без `app.__qa_backup`, `scripts/scratch`, `package-lock.json` чи інших локальних залишків
- [ ] `dist/server.js` існує після збірки
- [ ] Необов’язковий локальний запакований пакет виконання: `npm run dev:candidate -- validate` після `npm run dev:candidate -- build` завантажує упакований архів на ізольованому `DATA_DIR` і перевіряє `/api/health` + `/v1/models` (див. [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Позначення та випуск

- [ ] Перед об’єднанням випуску PR: кожна нога** Перевірка встановлення Docker** вдався на голову. Закриття PR скасовує виконання, які все ще знаходяться в черзі або виконуються
- [ ] Перед тегом: репетиція `npm-publish.yml` (`dry_run=true`) зелена для фіксації тегу ( [деталі](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] На голові випуску PR завдання `Lint`, `Build` і `Unit Tests` завершилися як `success`. `Gate / CI` також проходить, коли їх було пропущено
- [ ] Після злиття запустіть `git fetch origin main` та порівняйте файли: `git diff --name-only <release PR head> origin/main`. Відсутність виведення означає, що `main` має ті самі файли, що й PR. Перед тегом чекайте кожного завдання запуску `main`, тому що деякі виконуються лише там, наприклад `Ecosystem E2E` і `Electron Package Smoke`. Виняток становлять `Unit Tests`, які вже передали PR, і завдання, які їх потребують: `Coverage`, `SonarQube`, `Gate / CI` і `CI Dashboard`. Прочитайте їх, коли цикл закінчиться. Червоне завдання зупиняє тег, доки хтось його не прочитає. Будь-який вихід означає очікування всього прогону. У будь-якому випадку репетиція npm і встановлення Docker вище залишаються необхідними
- [ ] Запустіть `/generate-release-cc` (уміння Claude Code ):
  - Створює тег `vX.Y.Z`
  - Штовхає тег і гілку
  - Відкриває випуск GitHub з тілом журналу змін
  - Підключає інсталятори Electron (якщо вбудовані)

Статистика випуску надходить із `CHANGELOG.md` тегу, тому перед позначенням перевірте його підсумки. Орган, складений до останнього звірки, може мати інші пункти. Відобразіть обидва файли разом** після позначення** , і зупинити, якщо відтворення не вдається. Повна книга може перевищувати ліміт тіла GitHub у 125 000 символів, тому він додається до вкладення, а тіло зберігає підібрану чернетку з позначеною статистикою.

- [ ] Або вручну:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Третій аргумент — підібрана чернетка Markdown: примітки до оновлення, основні моменти та титри. Без нього в тілі є лише позначена тегами статистика та вказівник на вкладення.

Використовуйте новий вихідний каталог. Чернетка має містити один розділ `Release by the numbers` з обома рядками учасників. Якщо присутня його суміжна мітка `Entries by type`, за нею має слідувати її таблиця. Програма візуалізації замінює згенеровані таблиці версією з тегами та зберігає навколишні виділення; він ніколи не читає журнал змін робочого дерева та не перераховує підсумки учасників. Перед публікацією або оновленням випуску GitHub перевірте відтворене тіло та ресурс. Не публікуйте попередній проект.

### Розгорнути

Розгорніть навички, використовуючи легкий потік rsync — no `npm pack`, no `npm i -g`:

- [ ] Використовуйте навик розгортання, який відповідає меті:
  - `/deploy-vps-local-cc` — локальний VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — обидва
- [ ] Перед розгортанням підтвердьте `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Збірка має працювати там, де є реальна `node_modules` (основна перевірка або робоче дерево `npm ci`'d — NOT робоче дерево із символічним посиланням)
- [ ] Розгорнутий екземпляр димового тесту:
  - Відкрийте `/dashboard/health` → перевірте рядок версії, що відповідає випуску
  - Запустіть запит `/v1/chat/completions` до відомого постачальника
  - Переконайтеся, що `/api/monitoring/health` повертає автоматичні вимикачі `CLOSED`
  - Підтвердження відповіді транспорту MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Після звільнення

- [ ] Перш ніж відкривати PR, який повертає `main` до наступної гілки випуску, запустіть правило каталогу, з яким зіткнеться PR. Запустіть його на власній гілці PR(на гілці випуску він друкує `SKIP`), з `BASE_SHA` встановленим на кінці гілки випуску: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, потім знову з `--catalog=cli`. Відкрийте PR готовий для перегляду, а не як чернетку
- [ ] Виконати `/capture-release-evidences-cc` (навик Claude Code )
  - Захоплює WebP screenshots/recordings нових функцій
  - Додається до приміток до випуску / допису в блозі
- [ ] Оновлення GitHub Обговорення / Discord з повідомленням про випуск
- [ ] Відкрити віху для наступної версії
- [ ] Якщо критично: закріпіть обговорення або опублікуйте в `news.json` для банера в програмі

### Радарний відкритий пусковий затвор

Оголошення Radar навмисно фіксується за допомогою `active: false`. Активація є окремою зміною після підтвердження кожного пункту нижче:

- [ ] Усі складені Radar PRs об’єднані, а наконечник звільнення CI зелений
- [ ] Розгорніть і підтвердьте, що екрани Radar видимі за замовчуванням, а синхронізація стрічки неактивна, доки не буде згода
- [ ] Дим `GET /planos`, `/termos`, `/privacidade` і `/reembolso` на вказаному хості Radar
- [ ] Запис оператора identity/contact/address та схвалений власником юридичний огляд у приватній службі
- [ ] Виконуйте Stripe Checkout і підписаний вебхук лише в тестовому режимі
- [ ] Виконайте одну зашифровану транзакційну доставку електронної пошти за допомогою затвердженого sender/domain
- [ ] Підтвердьте відновлення з резервної копії та одне контрольоване дослідження з обмеженим бюджетом
- [ ] Затвердьте політику перевірки BRL/PIX, перш ніж приймати докази пожертвувань
- [ ] Увімкніть публічну перевірку лише після попередніх воріт, а потім активуйте новий `news.json` ID
- [ ] Перевірте, чи домашній банер використовує локалізовану копію та новий ID з’являється знову після того, як старий ID буде закрито

## Smoke-тест вбудованих сервісів (v3.8.4+)

Перед випуском будь-якого релізу, що містить зміни у вбудованих сервісах, перевірте:

### Запуск із новою БД (виявляє конфлікти міграцій — додано після термінового виправлення v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — зачекайте 10 с на запуск
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` повертає `"9router"` (НЕ 404, НЕ 500). Це підтверджує, що міграцію `071_services.sql` застосовано, а рядок додано.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` повертає 3 рядки.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` повертає 2 рядки (підтверджує застосування `070_webhooks_kind_metadata.sql`).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` виконується успішно — захищає від майбутніх конфліктів.

### 9Router

- [ ] `POST /api/services/9router/install` повертає 200 з `installedVersion` менш ніж за 2 хв
- [ ] `POST /api/services/9router/start` повертає 200 і `state: "running"` менш ніж за 30 с
- [ ] `GET /api/services/9router/status` повідомляє `health: "healthy"`
- [ ] `POST /v1/chat/completions` із `"model": "9router/auto/..."` повертає 200 (наскрізна маршрутизація через 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` відображає нативний інтерфейс 9Router усередині проксі (без прямого iframe на `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` повертає `{ keyRotated: true }`, а сервіс коректно перезапускається
- [ ] `POST /api/services/9router/stop` повертає 200 і `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` повертає потік SSE з подією `snapshot`, що містить останні рядки
- [ ] Встановлення в середовищі без `npm` у PATH повертає 500 зі зрозумілим повідомленням про помилку (без трасування стека)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` повертає 200 менш ніж за 2 хв
- [ ] `POST /api/services/cliproxy/start` повертає 200 і `state: "running"` менш ніж за 30 с
- [ ] `GET /api/services/cliproxy/status` повідомляє `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` повертає 200 і `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` повертає потік SSE

### Регресія безпеки

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` повертає `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` повертає `403 LOCAL_ONLY`
- [ ] Відповіді з помилками від `/api/services/*` не містять `err.stack` або абсолютних шляхів до файлів

## v3.8.0 перевірки +

Перед надсиланням будь-якої версії v3.8.x перевірте ці додаткові елементи:

- [ ] `omniroute --tray` завантажується на macOS (systray2 встановлено в `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` завантажується на Linux (потрібно DISPLAY; витончена помилка, якщо не встановлено)
- [ ] `omniroute --tray` завантажується на Windows (PowerShell NotifyIcon, без додаткових двійкових файлів)
- [ ] `omniroute config tray enable` створює запис автозапуску; disable видаляє його
- [ ] `npm install -g omniroute@<this-version>` запускається після встановлення без фатального виходу
- [ ] Шлях оновлення зберігає додаткові параметри: `omniroute update --apply` та засіб автоматичного оновлення запускають `npm install -g … --include=optional` щоб `optionalDependencies` (better-sqlite3, keytar і стек llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) пережили оновлення. Для рівня ultra `modelPath` SLM також потрібна модель tinybert, яка автоматично завантажується в `${DATA_DIR}/models/llmlingua` під час першого використання. Після інсталяції (`scripts/build/colocateOptionals.mjs`) потім розміщує опціональне закриття SLM у `dist/node_modules`, щоб робоча програма розв’язувала екземпляр SINGLE `@huggingface/transformers` ^4.3.2 — Автономна трасування об’єднує лише трансформатори, а не динамічно імпортовані опції, тож без цього робоча програма завантажувала б llmlingua-2 проти кореневих трансформаторів, а рівень SLM мовчки відкривався з помилкою.
- [ ] `omniroute status` працює без `.env` (шлях маркера CLI, лише петля)
- [ ] `curl http://localhost:20128/api/shutdown` повертає 401 (завжди захищений маршрут)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` повертає 401 (захист петлі)
- [ ] SQLite runtime перетворюється на `bundled` під час першого запуску (в комплекті двійковий файл дійсний для платформи)
- [ ] SQLite runtime повертається до `runtime`, коли `node_modules/better-sqlite3` видаляється
- [ ] Розумний фільтр MCP стискає реальний вихідний сигнал `playwright-mcp browser_snapshot` (зниження ≥ на 50%)
- [ ] Усі 10 файлів `skills/omniroute*/SKILL.md` доступні для доступу через raw GitHub URL
- [ ] Майстер адаптації показує крок огляду рівня «Як це працює» під час нового налаштування
- [ ] Віджет рівня покриття домашньої інформаційної панелі показує кількість configured/active

---

## 3.9.0 LTS cut (перевірено в 3.8.58)

Після v3.8.59 наступною версією є 3.9.0, і її кінчик стає двома довготривалими гілками: `stable/v3` (лінія v3 LTS, npm `latest`) і `develop` (v4, перенесено на 4.0.0, npm `nightly`). Модель branch/channel, порт пересилання та мітки знаходяться в [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; план знаходиться в [ROADMAP](../../ROADMAP.md) (Фаза 3). Розріз виконується один раз; 3.8.58 репетирує це кінець до кінця на розгалуженні, а 3.8.59 завершується [контрольним списком GO/NO-GO](./LTS_GO_NO_GO.md).

### Сухий запуск (тільки для читання, безпечний у будь-який час)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` нічого не виконує: він читає git і `gh` і друкує всю послідовність попередніх умов — (джерело вирішує, вихідний репозиторій має повну історію — неглибокий клон не може надіслати `stable/v3`, приймаюча сторона відхиляє пакет на першому прищепленому батьківському пристрої, тому вирізається з повного клону або `git fetch --unshallow origin` існує перший попередній тег —, `package.json` є цільовою версією, проблема `release-freeze` відкрита, не відкрито `Release branch not green` проблема в існуючій гілці випуску — гілка, яка не існує, повідомляє, `?` невідомий, ніколи не зелений — omni-queue передає випуск PRs (G11: `config/merge-queue/config.json` дійсний, його `bases` керує гілкою випуску, `mode` `live`, його мітка існує), набір правил `release/*` все ще блокує видалення та примусове надсилання, а `stable/v3` і `develop` ще не існують), два кроки гілки, які тригери бездіяльного робочого процесу та умови `if:` стають істинними (і залишаються обмеженими змінною сховища або закріпленими на канонічному сховищі), очікувані теги dist (`latest` → 3.9.0, `next` і `nightly` пусті) і відкат. Вихід `0` = `RESULT: READY`, `1` = помилка передумови блокування (`✗`), помилка використання `2` =. `--advisory <id,...>` знижує рівень перевірки до попередження (`!`), не приховуючи його.

Запустіть суху перевірку справжнього вирізу, поки заморожування випуску 3.9.0 ще відкрито — гілки створюються після тегу та до того, як фаза 12c зніме заморожування.

### 3.8.58 репетиція (лише вилка)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Commit bump для розробки створено за допомогою git plumbing (робоче дерево не торкається) і зіштовхує ті самі п’ять файлів, що й коміт для відкриття циклу: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` і `docs/openapi.yaml`. Розділ `[4.0.0]` CHANGELOG і його дзеркала i18n відкриваються на `develop` пізніше, перед його першим PR. Сценарій ніколи не змінює npm dist-tags — rehearse ті на скретч-пакеті.

### PR попередній перегляд артефакту (збірка один раз, просування тих самих байтів)

`.github/workflows/preview-artifact.yml` створює один робочий архів із заголовка PR і перевіряє цю точну збірку (зріз #8084 (a)). Лише PRs у тому самому сховищі; нічого не публікується.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Запуск виконує `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, пакує архів, запускає `npm run check:pack-boot` (фейкові секрети, ефемерні дані dir), повторно запаковує та виходить з ладу, якщо дайджест не ідентичний, потім записує `artifact-identity.json` (головний SHA, базовий SHA, хеш файлу блокування, платформа, арка, вузол ABI, бандлер, політика збірки — `scripts/release/artifact-identity.mjs`) і засвідчує архів в окремій роботі. Просування попереднього перегляду означає встановлення цього архіву: ніколи не перезбирайте з джерела.

### Версія (3.9.0, після GO)

1. GO записаний у [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` друкує `RESULT: READY`.
3. Створіть гілки на `origin` вручну за допомогою команд, що сухий запуск друкує — сценарій відмовляється надсилати на `origin`. Щоб повторно використати перевірений комміт розробки, спочатку запустіть репетицію `--execute` на підказці 3.9.0 проти вашого форка; він друкує обидва SHAs, і ті самі коміти можна надсилати:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Захистіть `stable/v3` та `develop` (черга злиття наборів правил + ) до появи першого PR.
5. Сплячі робочі процеси вмикаються через існування гілки: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) і `nightly-v4-build.yml` (builds `develop`). Перед запуском встановіть секрет репозиторію `secrets.FORWARD_PORT_TOKEN` (тобто CI працює на прямому порту PRs); нічна публікація залишається вимкненою, доки власник не встановить для змінної сховища `vars.NIGHTLY_PUBLISH` значення `true`, а npm Trusted Publishing прийме `nightly-v4-build.yml`. Роздільна здатність каналу – `scripts/release/dist-tag.mjs`, той самий резольвер, який використовує `npm-publish.yml`.
6. Перевірте канали: `npm view omniroute dist-tags --json` показує `latest` = 3.9.0 і не показує `next` / `nightly` до публікації v4.
7. Відкат, якщо потрібно: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` та `npm dist-tag add omniroute@3.8.59 latest`.

---

## Відкочування

Якщо випуск має критичну проблему:

1. `gh release edit vX.Y.Z --prerelease` (позначає як не найновіший)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (лише якщо користувачі ще не почали його використовувати)
3. Або: термінове виправлення в `release/vX.Y.0` → випуск виправлення `vX.Y.(Z+1)`
4. Негайно повідомте про це в GitHub Discussions і Discord

## Суворі правила

- Ніколи не робіть коміти безпосередньо в `main`
- Ніколи не використовуйте `git push --force` для гілок `main` або `release/*`
- Ніколи не пропускайте хуки Husky (`--no-verify`)
- Ніколи не додавайте до комітів секрети, облікові дані або файли `.env`
- Покриття має залишатися ≥60/60/60/60 (оператори/рядки/функції/гілки)
- Завжди додавайте або оновлюйте тести під час зміни робочого коду в `src/`, `open-sse/`, `electron/` або `bin/`

## Автоматизована перевірка синхронізації

Перед відкриттям PR запустіть локально перевірку синхронізації документації:

```bash
npm run check:docs-sync
```

CI також виконує цю перевірку в `.github/workflows/ci.yml` (завдання lint).
