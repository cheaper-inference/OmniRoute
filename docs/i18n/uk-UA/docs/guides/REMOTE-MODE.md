# Remote Mode (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Запустіть `omniroute` CLI на своєму ноутбуці, тоді як сам OmniRoute працює в іншому місці ( VPS, домашній сервер, інша машина у вашій мережі Tailnet). Ви входите один раз за допомогою `omniroute connect`, а потім команди CLI націлені на цей віддалений сервер. — ті самі команди, той самий вихід, щойно виконаний на віддаленому сервері. Деякі можуть діяти лише на машині, на якій вони працюють: див. [Команди, які залишаються на вашій машині](#commands-that-stay-on-your-machine).

Другого інструменту для встановлення немає: віддалений режим — це звичайний режим `omniroute` CLI plus** маркери доступу** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Як це працює

```
ваш ноутбук                             віддалений OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (пароль → токен)           │
│  контекст: vps     │ ───────────────►  │ створює токен доступу з        │
│  baseUrl, токен    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ обмеженою областю дії; кожен   │
│ записує конфігурації│ ◄───────────────  │ маршрут керування перевіряється│
│ ЛОКАЛЬНО           │                   │ згідно з областю дії токена    │
└────────────────────┘                   └───────────────────────────────┘
```

- **Контексти** зберігають по одному серверу (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` перемикає активний сервер; `default` — локальний.
- **Токени доступу** (`oma_live_…`) авторизують команди керування. Вони
  відрізняються від API-ключів для інференсу (`sk-…`, які використовуються для `/v1/chat/completions`).
- На сервері зберігається лише SHA-256-хеш токена. Токен у відкритому вигляді показується
  **лише один раз** під час створення.

---

## Підключення

### З паролем керування (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Потік паролів карбує an** адмін** маркер за замовчуванням (у вас є пароль, тому ви вже маєте повний контроль). Downscope з `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Параметри: `--port <p>` (якщо хост не має), `--name <ctx>` (назва контексту), `--scope read|write|admin`. Повний URL враховується як є: `omniroute connect https://omni.example.com`.

Якщо на сервері ввімкнено двофакторну автентифікацію на інформаційній панелі (Settings → Security), лише пароль не вводиться: CLI запитує код із програми автентифікації (або код відновлення). Передайте його спочатку разом із `--totp <code>` для неінтерактивного використання.

Потік паролів відповідає політиці входу на інформаційну панель. Якщо OIDC є єдиним шляхом входу або ввімкнено вхід лише за ключем доступу, `omniroute connect` відхиляється за допомогою `403` так само, як і пароль для входу на інформаційну панель; у режимі лише доступу він все ще працює з самого хоста. Натомість використовуйте попередньо згенерований маркер (наступний розділ).

### З попередньо згенерованим маркером

Згенеруйте токен із обмеженою областю на інформаційній панелі (або за допомогою `omniroute tokens create`) і вставте його — пароль не потрібен:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI перевіряє його через `GET /api/cli/whoami` і зберігає як активний контекст.

---

## Області застосування

Три рівні, ієрархічні (`admin ⊃ write ⊃ read`):

| Область застосування | Може зробити                                                                           |
| -------------------- | -------------------------------------------------------------------------------------- |
| `read`               | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`              |
| `write`              | читати**+** configure/apply — `setup-codex`, `config set`, комбо                       |
| `admin`              | писати**+** керувати — `tokens` CRUD, додавати постачальників, послуги, політику, oaut |

Сервер визначає обсяг, потрібний для кожного маршруту, з методу HTTP (`GET` → читання, мутації → запис) плюс білий список адміністратора для чутливих поверхонь (`/api/cli/tokens`, `/api/providers` і `/api/provider-nodes` мутації, `/api/oauth`, `/api/services`, …). Перегляньте [автентифікацію керування](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Маркер із недостатнім обсягом отримує `403` із чітким повідомленням.

> Маршрути, які породжують процеси (`/api/services/*`, `/api/mcp/*`, …), залишаються** лише петлевий** — віддалений маркер ніколи не зможе досягти їх, незалежно від обсягу.

---

## Команди, які залишаються на вашій машині

Ці команди працюють з базою даних, файлами або процесами машини, на якій вони виконуються:

| Команда                                                                                                                                                            | Для віддаленого сервера використовуйте                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` досягає його для сумісного вузла) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                       |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                          |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                         |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                              |
| `status`                                                                                                                                                           | `health`                                                                 |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | та сама команда на цій машині                                            |

Коли ви називаєте віддалений сервер за допомогою `--context` або `--base-url`, вони зупиняються, нічого не змінюють і друкують команду для використання замість цього. Коли воно надходить лише з активного контексту або середовища, `keys add`, `keys list`, `keys remove` та `providers rotate` також зупиняються; інші діють на вашій машині і говорять про це.

Команди `keys add`, `keys list`, `keys remove`, `providers rotate` і `combo` звертаються до бази даних вашого комп’ютера лише тоді, коли метою є власний сервер вашого комп’ютера, і цей сервер вимкнено. Три команди `keys` також виконують це, коли сервер не має потрібного маршруту. Власний сервер вашої машини означає петлеву адресу на `PORT` (за замовчуванням `20128`), `DASHBOARD_PORT` або `API_PORT`. Будь-який інший петлевий порт може бути тунелем до віддаленого сервера, тому він вважається одним. Тунель на одному з власних портів вашої машини неможливо розрізнити: закрийте його, перш ніж виконувати ці команди.

Якщо ви змінюєте `PORT` після збереження контексту, контекст `default` зберігає старий порт і також вважається віддаленим сервером. Збережіть контекст із новим портом і перейдіть до нього:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Підключення Antigravity у віддаленому встановленні

Antigravity використовує екран згоди Google типу firstparty/nativeapp. Google
надає код авторизації лише тоді, коли **циклічне перенаправлення**
(`http://127.0.0.1:<port>/callback`) **доступне з браузера, у якому
підтверджується вхід**. У разі встановлення на віддаленому VPS ця циклічна адреса
належить серверу, а не вашому комп’ютеру, тому екран згоди **зависає назавжди й
ніколи не повертає код** — у звичайному резервному варіанті «вставте URL зворотного
виклику» немає чого вставляти. (Це обмеження з боку Google: таке саме зависання
виникає в будь-якому проксі, що використовує вбудований настільний клієнт
Antigravity, а не лише в OmniRoute.)

Панель керування виявляє це до того, як ви застрягнете: якщо відкрити **Providers → Antigravity →
Connect** з адреси, відмінної від localhost, загальне повідомлення «скопіюйте URL
зворотного виклику» буде замінено двома наведеними нижче рішеннями, у кожному з
яких уже вказано ваш хост і порт. (Адреса локальної мережі також враховується —
для цього зворотного виклику `192.168.x.x` не є localhost.)

Існує два підтримувані способи підключити Antigravity до віддаленого OmniRoute.

### Варіант A — локальний помічник входу (рекомендовано)

Запустіть OAuth на **власному комп’ютері**, де доступна адреса `127.0.0.1`. Помічник
взаємодіє з Google безпосередньо, тому надання згоди завершується там, де версія
з панелі керування не може цього зробити.

**Якщо ви вже підключені** (`omniroute connect <host>`), нічого копіювати
не потрібно — помічник сам передасть облікові дані цьому встановленню:

```bash
# На вашому ЛОКАЛЬНОМУ комп’ютері (потрібні Node.js і браузер):
omniroute connect 192.168.0.15        # один раз — створює токен контексту з правами адміністратора
npx omniroute login antigravity
#   ↳ відкриває екран згоди Google, перехоплює зворотний виклик на локальному циклічному порту,
#     обмінює його та надсилає облікові дані методом POST до активного контексту:
#
#   Antigravity підключено за адресою http://192.168.0.15:20128 (підключення abc123).
#   Нічого вставляти не потрібно — цей термінал можна закрити.
```

Надсилання відбувається автоматично щоразу, коли активний контекст указує на інший
комп’ютер. Примусово ввімкніть або вимкніть його за допомогою `--push` / `--no-push`
або виберіть конкретний контекст за допомогою `--context <name>`.

**Якщо ваш комп’ютер не може підключитися до VPS** (через брандмауер, відсутність
SSH або ізольоване робоче місце), помічник усе одно працюватиме — фактично йому
_потрібен_ лише Google. Використайте `--no-push` або просто дозвольте надсиланню
завершитися помилкою: замість скасування вже завершеної авторизації помічник
повернеться до виведення блоба.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Потім у **віддаленій** панелі керування відкрийте **Providers → Antigravity → Connect**
і вставте блоб `omniroute-cred-v1.…` у поле **Step 2** (воно приймає як URL
зворотного виклику, так і блоб облікових даних). OmniRoute декодує його, виконає
налаштування Cloud Code на сервері та збереже підключення.

> Блоб містить токен оновлення — поводьтеся з ним як із паролем. У разі надсилання
> він одноразово передається через автентифіковане з’єднання вашого контексту; у
> разі вставлення — через з’єднання з панеллю керування. В обох випадках він
> зберігається в зашифрованому вигляді, а в разі успішного надсилання ніколи не
> виводиться у ваш термінал.

Прапорці: `--no-browser` (вивести URL замість автоматичного відкриття), `--port <n>`
(зафіксувати циклічний порт), `--timeout <ms>`, `--push` / `--no-push` (перевизначити
автоматичне доставлення), `--context <name>` (вибрати конкретний контекст).

### Варіант B — тунель локального переспрямування SSH

Якщо у вас є SSH-доступ до VPS, перенаправте порт панелі керування, щоб циклічний
зворотний виклик повертався на сервер через тунель:

```bash
# На вашому ЛОКАЛЬНОМУ комп’ютері:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# потім відкрийте http://localhost:20128 у ЛОКАЛЬНОМУ браузері та підключіть Antigravity
# у звичайний спосіб — перенаправлення 127.0.0.1:20128/callback тепер досягає VPS через SSH.
```

Оскільки ви відкриваєте панель керування за адресою `localhost:20128`, надання
згоди Google завершується, а зворотний виклик доставляється на сервер через той
самий тунель — блоб не потрібен. Не закривайте тунель, доки підключення не стане
активним.

На відміну від наведених нижче провайдерів із фіксованою циклічною адресою,
**тут достатньо одного перенаправлення**: зворотний виклик Antigravity проходить
через сам порт панелі керування, тому не потрібно створювати тунель для другого
порту, специфічного для провайдера.

> Повністю безінтерфейсною альтернативою (без помічника й тунелю) є налаштування
> **власних** облікових даних Google OAuth для вебзастосунку та загальнодоступного
> базового URL; див. змінні середовища OAuth цього провайдера. Для двох наведених
> вище варіантів додаткове налаштування Google не потрібне.

---

## Підключення Codex / Grok під час віддаленої інсталяції (провайдери з фіксованою петлею)

Codex, xAI (`xai-oauth`) і Grok CLI (`grok-cli`) реєструють a** фіксований** loopback `redirect_uri` за допомогою програми OAuth. OmniRoute не може змінити його — провайдер завжди надсилає браузер назад на ту саму жорстко закодовану адресу:

| Провайдер   | Виправлено зворотний виклик, на який провайдер перенаправляє |
| ----------- | ------------------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`                        |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                            |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                            |

`localhost` там означає** машина, на якій працює браузер** , а сервер зворотного виклику PKCE OmniRoute слухає** сервера** петлевий. Відкрийте інформаційну панель за адресою LAN наприклад `http://192.168.0.15:20128` і вони ніколи не зустрінуться: код авторизації доставляється на `localhost:1455` вашого власного ноутбука, де нічого не прослуховується, і постачальник не вдається ввійти, не виявляючи помилки.

Інформаційна панель виявляє це перед тим, як відкрити спливаюче вікно, і показує команду тунелю замість того, щоб дозволити невдале входу (#8046).

### Виправте — вперед** обидва** порти

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Потрібні два пересилання, і пересилання лише одного все одно не вдається:

- **`20128`** (порт приладової панелі) робить джерело справжнім локальним хостом, що змушує OmniRoute запускати сервер зворотного виклику PKCE взагалі — джерело LAN ніколи не досягає цієї гілки.
- **`1455`** (фіксований порт зворотного виклику постачальника) – це місце, куди повертається браузер; він повинен тунелюватися через петлю сервера.

Замініть `1455` на `56121`/`56122` під час підключення xAI або Grok CLI, а також `20128` на ваш фактичний порт приладової панелі. Тримайте тунель відкритим, доки з’єднання не стане активним.

> **Немає доступу SSH ?** Codex і Grok CLI також приймають вставлений маркер —** Вставте ключ API** /** Імпорт auth.json** у діалоговому вікні підключення. Цей шлях не має зворотного виклику, тому він працює з будь-якого джерела. Codex додатково приймає маркер відкритого доступу або сеансовий blob `~/.codex/auth.json`. Непрозорий особистий маркер доступу Codex (`at-...`) входить у** Маркер доступу** вкладка. Обліковий запис перевіряється перед збереженням токена. Токен має обмежений термін служби, і його слід обертати, навіть якщо емітент не пропонує закінчення терміну дії. Видалення локального підключення не скасовує вихідний маркер. Відкликайте його в <https://chatgpt.com/admin/access-tokens>. Це сумісність з офіційними обліковими даними для надійного приватного розгортання, а не схвалення. Спеціальна сторінка маркера доступу наразі описує робочі області Business і Enterprise; загальні документи автентифікації Codex все ще описують Enterprise.

---

## Керування токенами

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ виводить секрет ЛИШЕ раз: скопіюйте його зараз
omniroute tokens list                 # замаскований вивід: id, назва, scope, префікс, статус, строк дії
omniroute tokens revoke <id|prefix>   # відкликати негайно
omniroute tokens scopes               # пояснити три області доступу
```

Команди `tokens` вимагають облікових даних із правами **admin**. Токени також можна створювати й відкликати
на панелі керування: **Налаштування → Access Tokens** (створення, відкликання, копіювання один раз).

Токен ніколи не може отримати більше прав, ніж має його творець. Токен з областю `admin` може
створити лише оператор: сеанс панелі, локальний CLI на самому сервері або `omniroute connect` з паролем.
Машинні облікові дані (токен доступу `admin` або ключ API з областю `manage`/`admin`) можуть створювати
лише токени з областями `write` і `read`. Запит на `--scope admin` повертає `403`. Вимкнення входу
не відкриває видачу токенів: токен доступу будь-якої області є обліковими даними, які приймають
маршрути, що завжди вимагають автентифікації, тож анонімний виклик отримує `401` за будь-якої області.

---

## Налаштування кодування CLI з віддаленого каталогу

`omniroute configure` читає** активних серверів** живий каталог моделей і записує конфігурацію** ваш** машина.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Засіб вибору зберігає лише модель IDs (ніколи URLs або облікові дані) у локальному файлі `model-preferences.json`, з оглядом на контекст і ціль CLI. Вибране відображається перед останніми вибраними; використовуйте `--unfavorite`, щоб видалити вибрану модель зі списку context/target.

Написаний профіль посилається на ключ виведення env var (`OMNIROUTE_API_KEY`) — секрет ніколи не записується на диск. Для одноразового базового налаштування Codex (блок `[model_providers.omniroute]` ) див. [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Запуск CLI на віддаленому пристрої (конфігурація не написана)

`omniroute run <target>` також враховує активний контекст: віддалений базовий URL і облікові дані контексту вводяться лише в створений процес.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Цілі: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (одне джерело: `bin/cli/cli-manifest.mjs`). Qwen та Gemini працюють із тимчасовим ізольованим домом, який видаляється під час виходу, тому запуск ніколи не торкається — і не просочується до — вашої персональної конфігурації інструменту.

### Команди налаштування для кожного CLI

Кожен підтримуваний CLI має команду віддаленого налаштування (усі враховують активний контекст, або `--remote <url> --api-key <key>`). Інструменту потрібен ключ API, оскільки маркер доступу не для моделей. Команди, які зберігають ключ у налаштуваннях інструменту, беруть першу з них, яка існує: `--api-key`, ключ API збережений у контексті, `OMNIROUTE_API_KEY`.

| CLI         | Команда                    | Що пише                                                                                                                                                                     |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | профілі `~/.codex/<name>.config.toml` (на модель)                                                                                                                           |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (для кожної моделі)                                                                                                               |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — `omniroute` openai-сумісний постачальник з кожною моделлю каталогу (запустіть `opencode -m omniroute/<model>`)                         |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (режим CLI ) + друкує налаштування розширення коду VS для вставлення (сумісний з OpenAI, Base URL** без** `/v1`)                 |
| Код кіло    | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Код `kilocode.*` налаштування — OpenAI-сумісний, Base URL** з** `/v1`                                                            |
| Продовжити  | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** з** `/v1`, ключ через `${{ secrets.OMNIROUTE_API_KEY }}`                         |
| Cursor      | `omniroute setup-cursor`   | друкує кроки в програмі (Налаштування → Моделі → Перевизначити OpenAI База URL** з** `/v1` + ключ + модель). конфігурація Cursor є непрозорою лише для панелі чату SQLite — |
| Ру код      | `omniroute setup-roo`      | записує Roo import JSON (`~/.omniroute/roo-settings.json`) + встановлює `roo-cline.autoImportSettingsPath` + друкує кроки UI (сумісні з OpenAI, Base URL** з** `/v1`)       |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` постачальник, `base_url`** з** `/v1`, ключ через `$OMNIROUTE_API_KEY`                                                        |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** з** `/v1`, ключ, прочитаний Zed із `$OMNIROUTE_API_KEY` (ніколи не пишеться)     |
| Гусак       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** без** `/v1` + `GOOSE_MODEL`) + env рецепт                                                          |
| Айдер       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** без** `/v1` + `model: openai/<id>`) + env recipe (`aider --message --yes`)                                                         |
| Код Qwen    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` запис + `OMNIROUTE_API_KEY` у `~/.qwen/.env`                                                                             |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode також має багатший** плагін** інтеграція: `omniroute setup opencode` (тепер віддалено через `--remote`) встановлює `@omniroute/opencode-plugin`. `setup-opencode` — це легка альтернатива, сумісна з openai. На ключ API посилається через `{env:OMNIROUTE_API_KEY}` — ніколи не записується на диск.
>
> На OpenCode v2 замість цього використовуйте `@omniroute/opencode-plugin-v2` : той самий каталог, інший договір завантажувача. Він зчитує ключ із власного сховища облікових даних OpenCode під час інтеграції, тому віддалений шлюз взагалі не потребує ключа в `opencode.json`.

---

## Керування контекстами (перемикання між серверами)

А** контекст** це збережений сервер (baseUrl + credential + scope). `omniroute connect` створює один і робить його активним; відтоді команди націлені на нього. Керуйте ними та перемикайтеся між ними за допомогою `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Перемикання серверів** Команди — слідують активному контексту, за винятком [тих, які залишаються на вашій машині](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Виберіть сервер однієї команди** без перемикання. `--context` називає збережений сервер, `--base-url` приймає будь-яку адресу, а `--api-key` є ключем для надсилання. Вони працюють до і після команди:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Порядок такий: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, активний контекст. `launch`, `launch-codex`, `fcc-claude` і команди `setup-*` не читають `OMNIROUTE_BASE_URL`. У команді, яка також має `--port`, `--base-url` і `--context` перемагають.
- Облікові дані контексту надходять лише на сервер цього контексту.
- Порожнє значення та незбережений контекст є помилками, і запит не надсилається.
- Команда, яка надсилає зміни на інший сервер або просить вас підтвердити їх, спочатку друкує адресу на stderr: `Server: https://staging.example.com:20128`. `--quiet` приховує це.
- Кілька команд використовують одне з цих імен для чогось іншого. Після `nodes add` `--base-url` — адреса вузла; після `cost` `--api-key` показує лише ключ із таким ім’ям або ідентифікатором. Перед командою обидва все одно вибирають сервер і ключ.

**Додайте контекст вручну** (замість `connect`), перевірте або перейменуйте:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Видалити контекст** — запитує підтвердження; передайте `--yes`, щоб пропустити його (потрібно для сценаріїв / неінтерактивних оболонок, які інакше безпечно відхиляються):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) неможливо видалити. Видалення активного контексту повертається до `default`. Порада: видалення контексту лише видаляє** місцевий** збережені облікові дані — відкликає маркер на сервері за допомогою `omniroute tokens revoke <id>`, щоб фактично припинити доступ.

**Експорт / імпорт** контексти (наприклад, щоб переміщати їх між машинами). Під час експорту за замовчуванням облікові дані пропускаються, включно з обліковими даними, які зберігаються резервним файлом. Використовуйте `--include-secrets` явно, коли потрібна портативна резервна копія з обліковими даними:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` розпізнає посилання на ланцюжок ключів перед експортом і завершується помилкою, якщо будь-які облікові дані, на які посилаються, неможливо прочитати. `--no-secrets` завжди має пріоритет. Файли експорту записуються атомарно в режимі `0600`. Розглядайте явний секретний експорт як секретний матеріал. У безголових системах без придатного для використання брелка OS CLI повертається до `config.json` із режимом `0600` і друкує одноразове попередження; експорт за замовчуванням залишається відредагованим у цьому режимі.

---

## Швидка наскрізна перевірка

Готовий до копіювання життєвий цикл для перевірки віддаленого налаштування з нуля: підключення, створення
токена з обмеженою областю доступу, спрямування команди, повернення назад і видалення налаштування. Замініть
`192.168.0.15` на ім’я хоста/IP-адресу вашого сервера (Tailscale, LAN або загальнодоступну
URL-адресу `https://…`).

```bash
# 1. Підключення (пароль → токен адміністратора, збережений як контекст, що стає активним)
omniroute connect 192.168.0.15                 # або: --key oma_live_xxxx  (без пароля)
omniroute contexts current                     # показує віддалений сервер і область доступу

# 2. Використання — тепер команди керування виконуються на віддаленому сервері
omniroute tokens create --name laptop --scope read   # створити токен із вужчою областю доступу
omniroute tokens list                                 # замаскований список із віддаленого сервера

# 3. Перемикання туди й назад
omniroute contexts use default                 # → локальний сервер
omniroute contexts use 192-168-0-15            # → знову віддалений сервер (назва з `contexts list`)

# 4. Видалення налаштування. ПРИМІТКА: `contexts remove` видаляє лише ЛОКАЛЬНІ облікові дані —
#    ця команда НЕ відкликає токен на сервері. Спочатку відкличте його на сервері, якщо
#    потрібно фактично скасувати доступ.
omniroute tokens revoke <id|prefix>            # скасовує доступ на сервері
omniroute contexts remove 192-168-0-15 --yes   # видалити локальний контекст (навіть якщо він активний → повернення до default), без запиту
```

> `--yes` робить `contexts remove` неінтерактивною командою (обов’язково для скриптів/CI; без
> цього неінтерактивна оболонка безпечно відхилить операцію замість зависання). Після видалення
> **активного** контексту автоматично виконується повернення до `default`.

---

## Примітки щодо безпеки

- Відкритий текст токена показується лише один раз; зберігається тільки хеш SHA-256 (так само, як для ключів API).
- `omniroute connect` повторно використовує блокування після спроб підбору облікових даних для входу та журналювання аудиту.
- Для передавання даних надавайте перевагу HTTPS або Tailnet; для адреси без зазначення протоколу за замовчуванням використовується `http://`
  для зручності роботи в LAN/Tailscale — для TLS передайте повну URL-адресу `https://…`.
- Рекомендований локальний файл контекстів — `~/.omniroute/config.json` (`chmod 600`),
  що містить лише `credentialRef`; сам токен зберігається у сховищі облікових даних ОС
  (`keytar`) і ніколи не виводиться в журнали. Безінтерфейсні інсталяції без
  працездатного нативного сховища облікових даних використовують той самий файл із правами
  `0600` як явно визначений резервний варіант і одноразово
  виводять попередження. Після встановлення бекенду сховища облікових даних скористайтеся
  `omniroute contexts migrate --yes`.

---

## Кінцеві точки API (довідка)

| Метод  | Маршрут               | Автентифікація              | Область                        |
| ------ | --------------------- | --------------------------- | ------------------------------ |
| POST   | `/api/cli/connect`    | пароль; 2FA, якщо ввімкнено | — (публічна, захищена паролем) |
| GET    | `/api/cli/whoami`     | токен доступу               | read                           |
| GET    | `/api/cli/tokens`     | токен доступу               | admin                          |
| POST   | `/api/cli/tokens`     | токен доступу               | admin                          |
| DELETE | `/api/cli/tokens/:id` | токен доступу               | admin                          |

Див. [openapi.yaml](../openapi.yaml), щоб переглянути повні схеми.
