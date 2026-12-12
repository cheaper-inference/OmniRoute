# Developer environment notes (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ця сторінка пояснює локальну поведінку `.env` у проєкті та порядок роботи з файлами середовища й секретами під час розробки OmniRoute.

## Налаштування каси

Виконайте ці команди в касі з власним деревом залежностей.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Сценарій налаштування готує профіль `root-dev`, перевіряє встановлені залежності, синхронізує `.env` із `.env.example` і встановлює Husky. Запустіть `npm run env:sync` знову після внесення змін до шаблону. Існуючі цінності зберігаються.

CI встановлюється разом з `npm ci --ignore-scripts` і використовує [переглянуту політику](../config/quality/npm-install-scripts.json) для завдань, які потребують Bun або OpenCode. Він запускає власні перевірки під час виконання та синхронізує `.env` як для нових установок, так і для відновлених кешів залежностей. Щоб побачити, який хук вибирає профіль, запустіть `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Ключові моменти:

- `.gitignore` сховища вже ігнорує файли `.env*` (див. запис `.gitignore` ). Не видаляйте та не змінюйте це правило, якщо ви не збираєтеся навмисно зафіксувати певний приклад файлу та не маєте для цього задокументований процес.
- Якщо справжній секрет випадково зафіксовано в репозиторії, негайно rotate/revoke облікові дані та видаліть їх з історії сховища (наприклад, за допомогою `git filter-repo` або еквівалентного процесу виправлення). Якщо вам потрібна допомога, зверніться до власника security/contact.
- Для CI та виробництва використовуйте секрети CI або диспетчер секретів (секрети дій GitHub, сховище ключів Azure, сховище HashiCorp тощо), а не фіксуйте секрети у файлах.

## Рекомендований локальний робочий процес

- Зберігайте `.env` лише у своєму локальному робочому середовищі. Використовуйте `.env.example` (уже доданий до репозиторію), щоб документувати обов’язкові змінні та прийнятні приклади значень.
- Під час локального запуску тестів, які потребують значень, подібних до секретів, віддавайте перевагу синтетичним заповнювачам або тимчасовим ключам, згенерованим під час виконання, а не справжнім обліковим даним.
- Додавайте короткий коментар до тестів, які використовують заповнювачі, щоб рецензенти розуміли, що тестові дані є синтетичними.

## Примітки щодо сканерів

- Деякі скомпільовані або бінарні ресурси (наприклад, вбудовані WASM-об’єкти у форматі base64) можуть містити ASCII-підрядки, схожі на облікові дані, через що можуть спрацьовувати текстові сканери секретів. Якщо ці ресурси є легітимними, додайте їх до списку дозволених у сканері або виключіть відповідні каталоги в конфігурації сканера.

## Якщо ви виявили витік

1. Негайно замініть або відкличте ключ.
2. Видаліть секрет з історії та, за потреби, примусово відправте очищену гілку.
3. Повідомте супроводжувачів і дотримуйтеся контрольного списку реагування на інциденти вашої організації.
