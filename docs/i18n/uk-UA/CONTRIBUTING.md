# Contributing to OmniRoute (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Налаштування розробки

### передумови

- **Node.js** `>=22.22.2 <23` або `>=24.0.0 <27` (рекомендовано: 24 LTS)
- **npm** 10 +

> **Windows з вузлом 24:** використовуйте поточний випуск патча 24 LTS (принаймні 24.20.0). Попередні випуски можуть перериватися після успішних тестів, коли `--test-force-exit` закриває процес. [Виправлення Node Windows libuv](https://github.com/nodejs/node/pull/61999) усуває цей збій під час виконання; увімкніть тестові твердження та перевірки виходу з програми.

- **Git**

### Клонувати та встановити

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Для встановлення використовуйте перевірку з власним деревом залежностей. Щоб відповідати версії npm CI, використовуйте pin у [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` готує заблокований виконуваний файл Bun, перевіряє встановлені нативні середовища виконання, синхронізує `.env` і встановлює хуки Husky. Підготуйте виконуваний файл OpenCode перед запуском пакета інтеграції локально.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Змінні середовища

Запустіть `npm run env:sync`, щоб створити `.env` із шаблону або додати відсутні записи. Він генерує сіль машини ID для нового середовища та зберігає існуючі значення. Сервер надає секретні ключі JWT і API під час першого запуску.

Ключові змінні для розвитку:

| змінна                 | Розробка за замовчуванням     | опис                                                                                                                                                     |
| ---------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                       | Порт сервера                                                                                                                                             |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`      | База URL для інтерфейсу                                                                                                                                  |
| `JWT_SECRET`           | (генерується під час запуску) | секрет підпису JWT                                                                                                                                       |
| `INITIAL_PASSWORD`     | _(не встановлено)_            | Додатковий пароль першого завантаження; залиште не налаштованим для майстра адаптації (одноразовий маркер початкового завантаження в журналах без петлі) |
| `APP_LOG_LEVEL`        | `info`                        | Рівень докладності журналу                                                                                                                               |

### Налаштування інформаційної панелі

Інформаційна панель містить перемикачі UI для функцій, які також можна налаштувати за допомогою змінних середовища:

| Налаштування місцезнаходження | Перемикач               | опис                                        |
| ----------------------------- | ----------------------- | ------------------------------------------- |
| Налаштування → Advanced       | Режим налагодження      | Увімкнути журнали запитів налагодження (UI) |
| Налаштування → Загальні       | Видимість бічної панелі | розділи бічної панелі Show/hide             |

Ці параметри зберігаються в базі даних і зберігаються під час перезапусків, замінюючи значення за замовчуванням env var, якщо встановлено.

### Запуск локально

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

Збірка учасника виконує перевірку лише для компіляції: вона не збирає окремий дистрибутив і не збирає додаткові власні ресурси пакування. Використовуйте звичайну виробничу збірку, коли вам потрібно перевірити комплект для доставки.

### Побудувати вихідний макет

| Довідник  | Зміст                                                                     | Відстежується |
| --------- | ------------------------------------------------------------------------- | ------------- |
| `src/`    | Джерело програми (TypeScript / TSX)                                       | так           |
| `.build/` | Проміжні — `next build` вихід (gitignored, `distDir = .build/next`)       | немає         |
| `dist/`   | Пакет — який можна відправити, зібраний `assembleStandalone` (gitignored) | немає         |

Конвеєр збірки виконується за один прохід:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` додатково спочатку очищає обидва каталоги та записує `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) як контроль цілісності розгортання.

`npm run build:contributor` використовує профіль збірки лише для серверної частини. Він тимчасово закриває файли UI панелі інструментів під час створення, зберігає обробники маршрутів API і відновлює вихідні файли після збирання. Використовуйте `npm run build` для змін, які впливають на інформаційну панель UI, або для повної перевірки випуску; профіль учасника не є заміною збірці випуску.

> **примітка щодо розгортання VPS :** каталог віддаленого зображення `/usr/lib/node_modules/omniroute/app/` не змінено. Навички розгортання rsync вміст `dist/` у нього. Переміщено лише вихідний шлях збірки в сховищі (`app/` → `dist/`).

Типовий URLs:

- **Приладова панель** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Робочий процес Git

> ⚠️ **НІКОЛИ не виконуйте коміти безпосередньо в `main`.** Завжди використовуйте гілки функціональності.
>
> **Базова гілка PR:** вибирайте активну гілку `release/vX.Y.Z` (а не `main`). Див.
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md), щоб дізнатися про
> модель з окремою гілкою для кожного випуску та створенням тегу під час випуску.

```bash
# Створіть гілку від останнього коміту активної гілки випуску (приклад: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... внесіть зміни ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Відкрийте Pull Request із базовою гілкою release/v3.8.49
```

### Іменування гілок

| Префікс     | Призначення                  |
| ----------- | ---------------------------- |
| `feat/`     | Нові функції                 |
| `fix/`      | Виправлення помилок          |
| `refactor/` | Реструктуризація коду        |
| `docs/`     | Зміни в документації         |
| `test/`     | Додавання/виправлення тестів |
| `chore/`    | Інструменти, CI, залежності  |

### Повідомлення комітів

Дотримуйтеся специфікації [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Області (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Виконання тестів

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Примітки щодо покриття:

- `npm run test:coverage` очищає `coverage/` перед запуском `c8`. Він вимірює охоплення вихідного коду для набору тестів основного модуля, виключає `tests/**` і включає `open-sse/**`.
- Його прапорці `--check-coverage` забезпечують 60% statements/lines/functions/branches. Це абсолютний рівень Жорсткого правила 9 у [`AGENTS.md`](../../../AGENTS.md), а не смуга, яка приймає рішення щодо запиту на отримання.
- Блокуюча смуга – це храповий механізм покриття: показники `coverage.*` в [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), оцінені за CI** Покриття** перевірити. Зчитуйте поточні значення з цього файлу, а не з документа: випуск посилює їх за допомогою `npm run quality:ratchet -- --update`. Пробіг, який долає межу 60%, все ще може вийти з ладу.
- На типовій машині розробки монолітний `npm run test:coverage` може не закінчитися. Весь пакет записує десятки гігабайт необробленого покриття V8, і `c8` згортає все це в кінці циклу. CI не запускає це таким чином. Кожен шард блоку згортає власне покриття, а завдання «Покриття» об’єднує результати шарду в один звіт ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), розділи «Покриття блоку: об’єднане на сегмент» і «Храповий механізм покриття працює в `test-coverage`»).
- Щоб прочитати результат, який визначає запит на отримання, відкрийте його** Покриття** перевірити. Підсумок завдання містить звіт про покриття та результат храповика, а артефакт `coverage-report` містить `coverage-summary.json` і `coverage-report.md`. Завдання виконується лише тоді, коли кожен шард блоку виконано та пройдено. У чернетці запиту на отримання, у запиті на отримання CI класифікує як без змін коду, або після червоного шарда,** Покриття** відображається як пропущене, без підсумку чи артефакту. У нечернетковому запиті на отримання, який змінює код і був відкритий із гілки цього сховища,** Коментар щодо покриття PR** робота розміщує звіт як коментар. Коли покриття не запускається, цей коментар говорить, що артефакт покриття був недоступний.
- Якщо PR змінює робочий код у `src/`, `open-sse/`, `electron/` або `bin/`, він має додати або оновити автоматичні тести в тому самому PR
- `npm run coverage:report` друкує докладний звіт по файлах з останнього циклу покриття
- `npm run test:coverage:legacy` зберігає стару метрику для історичного порівняння
- Перегляньте дорожню карту поетапного покращення покриття `docs/ops/COVERAGE_PLAN.md`

### Вимоги до запиту на отримання

Перш ніж відкривати PR, використовуйте [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), щоб запустити сфокусований цикл для того, що ви змінили. Повний набір пристроїв (розрізнений у CI, див. [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, підлога покриття та храповик (див. «Примітки щодо покриття» вище), а також виробнича збірка є відповідальністю CI. Запускаючи їх локально, — не додає жодних сигналів, які перевірки PR ще не дадуть вам, а на менших машинах це може перенаситити хост (#8084):

- Запустіть тестові файли, які охоплюють вашу зміну: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Запустіть `npm run lint`
- Включайте або оновлюйте автоматизовані тести в той самий PR щоразу, коли змінюється робочий код
- У файлах `node:test` розміщуйте кожен `await` верхнього рівня (наприклад, `await import(...)`) перед першим `test()` / `describe()`: у `--test-force-exit` тести, зареєстровані після нього, ніколи не можуть запускатися тихо (#18045; примусово виконується `npm run check:test-tla-order`)
- Включіть змінені або додані тестові файли в опис PR, коли змінено робочий код
- Перевірте результат SonarQube на PR, коли секрети проекту налаштовано в CI

Поточний статус тесту:** 122 файли модульних тестів** покриття:

- Перекладачі постачальників і перетворення форматів
- Обмеження швидкості, автоматичний вимикач і стійкість
- Семантичний кеш, ідемпотентність, відстеження прогресу
- Операції з базою даних і схема (21 модуль DB )
- потоки OAuth та автентифікація
- Перевірка кінцевої точки API (Zod v4)
- Серверні інструменти MCP та забезпечення застосування
- Системи пам'яті та навичок

---

## Стиль коду

- **ESLint** — запускайте `npm run lint` перед комітом
- **Prettier** — автоматичне форматування через `lint-staged` під час коміту (2 пробіли, крапки з комою, подвійні лапки, ширина 100 символів, кінцеві коми в стилі es5)
- **TypeScript** — увесь код у `src/` використовує `.ts`/`.tsx`; `open-sse/` використовує `.ts`/`.js`; документуйте за допомогою TSDoc (`@param`, `@returns`, `@throws`)
- **Без `eval()`** — ESLint застосовує правила `no-eval`, `no-implied-eval`, `no-new-func`
- **Валідація Zod** — використовуйте схеми Zod v4 для валідації всіх вхідних даних API
- **Іменування**: файли = camelCase/kebab-case, компоненти = PascalCase, константи = UPPER_SNAKE

### Обробка помилок / порожні блоки catch

Ніколи не залишайте `catch` без пояснення. Віднесіть його до однієї з двох категорій (це практичне втілення суворого правила «ніколи мовчки не ігнорувати помилки в потоках SSE»):

- **Навмисно (наше власне очищення/телеметрія за принципом best-effort)** — помилка тут очікувана й нешкідлива; додайте однорядковий коментар із поясненням, без журналювання (ця домовленість дає змогу уникнути шуму від журналювання кожного запиту).

  ```ts
  } catch {} // закриття вже закритого контролера після від’єднання клієнта є очікуваним
  ```

- **Слід журналювати (зовнішній/наданий викликачем код або ігнорування змінює потік керування)** — залиште `catch` (ніколи не дозволяйте йому перервати потік), але виведіть контекстне повідомлення через `console.debug`/`warn`, щоб помилку можна було виявити.

  ```ts
  } catch (e) {
    console.debug("[STREAM] помилка зворотного виклику onFailure:", e);
  }
  ```

Приклади застосування див. у `open-sse/utils/stream.ts` і `open-sse/utils/streamHandler.ts`.

---

## Структура проекту

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Додавання нового провайдера

### Крок 1: Зареєструйте константи провайдера

Додайте їх до `src/shared/constants/providers.ts` — валідація за допомогою Zod виконується під час завантаження модуля.

### Крок 2: Додайте виконавець (якщо потрібна власна логіка)

Створіть виконавець у `open-sse/executors/your-provider.ts`, успадкувавши його від базового виконавця.

### Крок 3: Додайте транслятор (якщо формат відрізняється від OpenAI)

Створіть транслятори запитів і відповідей у `open-sse/translator/`.

### Крок 4: Додайте конфігурацію OAuth (якщо використовується OAuth)

Додайте облікові дані OAuth до `src/lib/oauth/constants/oauth.ts`, а сервіс — до `src/lib/oauth/services/`.

Якщо upstream-провайдер поширює публічний OAuth client_id/secret або ключ Firebase Web API у своєму публічному CLI / браузерному пакеті, **не** вбудовуйте його як рядковий літерал. Використовуйте `resolvePublicCred()` з `open-sse/utils/publicCreds.ts` і додайте запис із замаскованими байтами до `EMBEDDED_DEFAULTS`. Повний обов’язковий робочий процес задокументовано в [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Усередині обробників/виконавців повідомлення про помилки, що надходять клієнту, мають проходити через `buildErrorBody()` / `sanitizeErrorMessage()` з `open-sse/utils/error.ts` — ніколи не додавайте необроблені `err.stack` або `err.message` до тіла Response. Див. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Крок 5: Зареєструйте моделі

Додайте визначення моделей до `open-sse/config/providerRegistry.ts`.

### Крок 6: Додайте тести

Напишіть модульні тести в `tests/unit/`, які щонайменше охоплюють:

- Реєстрацію провайдера
- Трансляцію запитів і відповідей
- Обробку помилок

---

## Виправте безкоштовний план за 10 хвилин

1. Відкрийте офіційну сторінку провайдера. Скопіюйте речення або поле JSON, яке показує зміну.
2. Знайдіть рядок у `open-sse/config/freeModelCatalog.data.ts`. За потреби оновіть `monthlyTokens`, `freeType` або IDs. Оновіть коментар `// evidence:` додавши URL, дату та цитату. Встановіть для `FREE_CATALOG_CURATED_AT` дату перевірки джерела.
3. Для рядка, який все ще надає вільний доступ, запустіть помічник з оновленим постачальником і моделлю IDs та офіційним джерелом URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Додайте JSON до масиву `evidence` у `config/quality/free-catalog-evidence.json`, замінивши будь-який запис для цього рядка. Заповніть кожен `TODO` уривком з джерела, якщо потрібно, підсумком, обмеженнями та вашим ім’ям або описом GitHub. Видаліть старий ключ рядка з `debt`, якщо він є. Видаліть застарілі записи для моделі IDs, які були видалені, перейменовані або позначені як `discontinued`.

4. У тому ж PR оновіть зонд провайдера в `scripts/quality/catalog-drift/manifest.json`. Оновіть очікувану фразу або твердження JSON, `excerpt.sha256_16` і `backs` якщо це можливо. Додайте зонд, якщо його немає у постачальника. Використовуйте загальнодоступний GET для сторінки або API у власному домені постачальника. Якщо сьогоднішнє джерело суперечить каталогу і виправлення має почекати, не змінюйте `backs` щоб приховати його. Скажіть про це в випуску та в описі PR. Якщо зонд все ще виявляє ту саму зміну після того, як проблему закрито як завершену, детектор коментує, що зонд все ще бачить стару базову лінію.
5. Виконайте обидві перевірки.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Відкрийте PR та додайте `Closes #<issue>` до його опису.

[Повідомте про зміну безкоштовного плану](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Коли ввімкнено запис проблем, щоденний детектор відкриває проблеми `catalog-drift`, які може виявити кожен.

---

## Контрольний список запитів на отримання

- [ ] Тести пройдено (`npm test`)
- [ ] Лінтинг пропуски (`npm run lint`)
- [ ] Збірка успішна (`npm run build`)
- [ ] додано типи TypeScript для нових публічних функцій та інтерфейсів
- [ ] Жодних жорстко закодованих секретів чи резервних значень
- [ ] Загальнодоступні облікові дані, вбудовані через `resolvePublicCred()` (див. [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), ніколи не як літерали
- [ ] Відповіді про помилки маршрутизуються через `buildErrorBody()` / `sanitizeErrorMessage()` — без необроблених трас стека в тілах відповідей (див. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Команди оболонки (`exec` / `spawn`) передають значення часу виконання через `env`, а не через інтерполяцію рядків
- [ ] Усі вхідні дані перевірено за допомогою схем Zod
- [ ] Журнал змін** фрагмент** додано в `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` для змін, спрямованих на користувача (див. [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** ні** безпосередньо редагувати `CHANGELOG.md` ; фрагменти агрегуються під час випуску та ніколи не конфліктують між PRs
- [ ] Оновлена документація (якщо є)
- [ ] Нові сповіщення CodeQL /секретного сканування не відкриваються, або кожне з них відхилено з технічним обґрунтуванням із посиланням на відповідний документ `docs/security/`
- [ ] Маршрути, які породжують дочірні процеси (`/api/mcp/`, `/api/cli-tools/runtime/`), класифіковані як `isLocalOnlyPath()` у `src/server/authz/routeGuard.ts` — див. [жорстке правило #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Жодних трейлерів AI/bot `Co-authored-by` у повідомленнях комітів (Жорстке правило #16) Люди-співпрацювачі —, чия робота повторно використовується, зараховуються до стандартних трейлерів `Co-authored-by: Name <email>`

---

## Випуск релізів

Керування релізами здійснюється через робочий процес `/generate-release`. Коли створюється новий реліз GitHub, пакет **автоматично публікується в npm** за допомогою GitHub Actions.

Для розгортання на VPS використовуйте `npm run build:release` (не `npm run build`) — ця команда виконує чисту
повторну збірку, формує пакет у `dist/` і записує сигнальний файл `dist/BUILD_SHA`.
Потім використовуйте навички `/deploy-vps-*-cc`, які синхронізують `dist/` із віддаленим каталогом `app/` за допомогою rsync.

---

## Отримання допомоги

- **Архітектура** : див [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Довідник API** : див [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Документи безпеки** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Операційна документація** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Питання** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
