# Contributing to OmniRoute (Български)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Настройка на разработката

### Предпоставки

- **Node.js** `>=22.22.2 <23` или `>=24.0.0 <27` (препоръчително: 24 LTS)
- **npm** 10 +

> **Windows с възел 24:** използвайте текущата версия на корекцията 24 LTS (поне 24.20.0). По-ранните версии могат да прекъснат след успешни тестове, когато `--test-force-exit` затвори процеса. [Корекцията на Windows libuv](https://github.com/nodejs/node/pull/61999) на Node адресира този срив по време на изпълнение; поддържайте тестовите твърдения и проверките за излизане от бегача активирани.

- **Git**

### Клониране и инсталиране

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Използвайте проверка със собствено дърво на зависимости за инсталиране. За да съответствате на npm версията на CI, използвайте щифта в [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` подготвя заключения изпълним файл Bun, проверява инсталираните нативни среди за изпълнение, синхронизира `.env` и инсталира кукички на Husky. Подгответе изпълнимия файл OpenCode, преди да стартирате пакета за интегриране локално.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Променливи на средата

Стартирайте `npm run env:sync`, за да създадете `.env` от шаблона или да добавите липсващи записи. Той генерира машината ID сол за нова среда и запазва съществуващите стойности. Сървърът осигурява ключовите тайни JWT и API при първо стартиране.

Ключови променливи за развитие:

| Променлива             | Разработка по подразбиране | Описание                                                                                                                                                                |
| ---------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                    | Сървърен порт                                                                                                                                                           |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`   | Основен URL за интерфейс                                                                                                                                                |
| `JWT_SECRET`           | (генериран при стартиране) | тайна за подписване на JWT                                                                                                                                              |
| `INITIAL_PASSWORD`     | _(незададено)_             | Незадължителна парола за първо зареждане; оставете ненастроено за съветника за интегриране (еднократен токен за стартиране в регистрационни файлове без обратна връзка) |
| `APP_LOG_LEVEL`        | `info`                     | Ниво на подробност на регистрационния файл                                                                                                                              |

### Настройки на таблото за управление

Таблото за управление предоставя UI превключватели за функции, които също могат да бъдат конфигурирани чрез променливи на средата:

| Задаване на местоположение | Превключване                    | Описание                                                                           |
| -------------------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| Настройки → Разширени      | Режим за отстраняване на грешки | Активиране на регистрационните файлове на исканията за отстраняване на грешки (UI) |
| Настройки → Общи           | Видимост на страничната лента   | секции на страничната лента Show/hide                                              |

Тези настройки се съхраняват в базата данни и се запазват при рестартиране, като заменят настройките по подразбиране env var, когато са зададени.

### Работи локално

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

Компилацията на сътрудника извършва валидиране само за компилиране: тя не асемблира самостоятелната дистрибуция или не изгражда незадължителни собствени опаковъчни активи. Използвайте обичайната производствена компилация, когато трябва да потвърдите пакета, който може да бъде изпратен.

### Изграждане на изходно оформление

| Справочник | Съдържание                                                                   | Проследен |
| ---------- | ---------------------------------------------------------------------------- | --------- |
| `src/`     | Източник на приложение (TypeScript / TSX)                                    | да        |
| `.build/`  | Междинни продукти — `next build` изход (gitignored, `distDir = .build/next`) | не        |
| `dist/`    | Подлежащ на доставка пакет — сглобен от `assembleStandalone` (gitignored)    | не        |

Конвейерът за изграждане е с едно преминаване:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` допълнително първо почиства и двете директории и записва `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) като страж за цялост на разгръщане.

`npm run build:contributor` използва профил за компилация само за бекенда. Той временно заглушава UI файловете на таблото за управление, докато компилира, запазва манипулаторите API маршрути и възстановява оригиналните файлове след компилацията. Използвайте `npm run build` за промени, които засягат таблото за управление UI или за пълно валидиране на версията; профилът на сътрудник не е заместител на компилацията на изданието.

> **бележка за внедряване VPS :** отдалечената директория с изображения `/usr/lib/node_modules/omniroute/app/` е непроменена. Уменията за разгръщане rsync съдържанието на `dist/` в него. Преместен е само изходният път на компилация в репо (`app/` → `dist/`).

URLs по подразбиране:

- **Табло за управление** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Работен процес с Git

> ⚠️ **НИКОГА не правете commit директно в `main`.** Винаги използвайте feature клонове.
>
> **Основа на PR:** насочете го към активния клон `release/vX.Y.Z` (не към `main`). Вижте
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) за модела
> с отделен клон за всяка версия и tag при издаване.

```bash
# Създайте клон от върха на активния release клон (пример: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... направете промените ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Отворете Pull Request с base = release/v3.8.49
```

### Именуване на клонове

| Префикс     | Предназначение               |
| ----------- | ---------------------------- |
| `feat/`     | Нови функционалности         |
| `fix/`      | Корекции на грешки           |
| `refactor/` | Преструктуриране на кода     |
| `docs/`     | Промени в документацията     |
| `test/`     | Добавяне/корекции на тестове |
| `chore/`    | Инструменти, CI, зависимости |

### Съобщения за commit

Следвайте [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Обхвати (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Изпълнение на тестове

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

Бележки за покритието:

- `npm run test:coverage` изчиства `coverage/` преди да стартира `c8`. Той измерва покритието на източника за тестовия пакет на основната единица, изключва `tests/**` и включва `open-sse/**`.
- Неговите `--check-coverage` флагове налагат 60% statements/lines/functions/branches. Това е абсолютната граница на Твърдо правило 9 в [`AGENTS.md`](../../../AGENTS.md), а не лентата, която решава заявка за изтегляне.
- Блокиращата лента е тресчотката на покритието: показателите `coverage.*` в [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), оценени от CI** Покритие** проверка. Прочетете текущите стойности от този файл, а не от документ: изданието ги затяга с `npm run quality:ratchet -- --update`. Пробег, който преминава пода от 60%, все още може да провали тресчотката.
- На типична машина за разработка монолитната `npm run test:coverage` може да не завърши. Целият пакет записва десетки гигабайти необработено V8 покритие и `c8` го сгъва всичко в края на цикъла. CI не го изпълнява по този начин. Всеки шард на единица сгъва собственото си покритие и заданието за покритие комбинира резултатите от сегмента в един отчет ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), раздели „Покритие на единица: обединено на шард“ и „Работката за покритие работи в `test-coverage`“).
- За да прочетете резултата, който решава заявка за изтегляне, отворете я** Покритие** проверка. Резюмето на заданието съдържа отчета за покритието и резултата от трептене, а `coverage-report` артефактът съдържа `coverage-summary.json` и `coverage-report.md`. Задачата се изпълнява само когато всеки сегмент на единица се изпълнява и преминава. При чернова на заявка за изтегляне, при заявка за изтегляне CI класифицира като без промени в кода или след червен сегмент,** Покритие** се показва като пропуснато, без резюме или артефакт. При заявка за изтегляне без чернова, която променя кода и е отворена от клон на това хранилище, the** Коментар за покритието PR** работа публикува отчета като коментар. Когато покритието не се изпълнява, този коментар казва, че артефактът на покритие не е бил наличен.
- Ако PR промени производствения код в `src/`, `open-sse/`, `electron/` или `bin/`, той трябва да добави или актуализира автоматизирани тестове в същия PR
- `npm run coverage:report` отпечатва подробния отчет файл по файл от последното изпълнение на покритието
- `npm run test:coverage:legacy` запазва по-старата метрика за историческо сравнение
- Вижте `docs/ops/COVERAGE_PLAN.md` за пътната карта за поетапно подобряване на покритието

### Изисквания за заявка за изтегляне

Преди да отворите PR, използвайте [Златния път на приноса,](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) за да стартирате фокусирания цикъл за това, което сте променили. Пълният комплект единици (разделен в CI, вижте [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, подът на покритието и тресчотката (вижте „Бележки за покритието“ по-горе) и производствената компилация са отговорност на CI— изпълнявайки ги локално, не добавя сигнал, който PR проверките вече няма да ви дадат, а на по-малки машини може да насити хоста (#8084):

- Стартирайте тестовите файлове, които покриват вашата промяна: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Стартирайте `npm run lint`
- Включете или актуализирайте автоматизирани тестове в една и съща PR при всяка промяна на производствения код
- Във файловете `node:test` поставете всеки `await` от най-високо ниво (като `await import(...)`) преди първия `test()` / `describe()`: под `--test-force-exit`, тестовете, регистрирани след него, никога не могат тихо да се изпълняват (#18045; наложено от `npm run check:test-tla-order`)
- Включете променените или добавени тестови файлове в описанието на PR при промяна на производствения код
- Проверете резултата SonarQube в PR, когато тайните на проекта са конфигурирани в CI

Текущо състояние на теста:** 122 тестови файла на единица** покритие:

- Преводачи на доставчици и конвертиране на формати
- Ограничаване на скоростта, прекъсвач и устойчивост
- Семантичен кеш, идемпотентност, проследяване на напредъка
- Операции с бази данни и схема (21 DB модула)
- OAuth потоци и удостоверяване
- валидиране API крайна точка (Zod v4)
- MCP сървърни инструменти и прилагане на обхват
- Системи за памет и умения

---

## Стил на кода

- **ESLint** — Изпълнете `npm run lint` преди commit
- **Prettier** — Автоматично форматиране чрез `lint-staged` при commit (2 интервала, точки и запетаи, двойни кавички, ширина 100 знака, завършващи запетаи по es5)
- **TypeScript** — Целият код в `src/` използва `.ts`/`.tsx`; `open-sse/` използва `.ts`/`.js`; документирайте с TSDoc (`@param`, `@returns`, `@throws`)
- **Без `eval()`** — ESLint налага `no-eval`, `no-implied-eval`, `no-new-func`
- **Валидиране със Zod** — Използвайте схеми на Zod v4 за валидиране на всички входни данни на API
- **Именуване**: файлове = camelCase/kebab-case, компоненти = PascalCase, константи = UPPER_SNAKE

### Обработка на грешки / празни catch блокове

Никога не оставяйте `catch` без обяснение. Класифицирайте го в една от две категории (това прилага на практика
строгото правило „никога не игнорирайте безмълвно грешки в SSE потоци“):

- **Преднамерено (наше собствено почистване/телеметрия на принципа „полагане на максимални усилия“)** — неуспехът тук е очакван и
  безвреден; добавете едноредов коментар с обосновка, без логване (логването при всяка заявка е
  шумът, който тази конвенция избягва).

  ```ts
  } catch {} // затварянето на вече затворен контролер след прекъсване на връзката от клиента е очаквано
  ```

- **Трябва да се логва (външен/предоставен от извикващия код или игнорирането променя потока на управление)** — запазете
  `catch` (никога не му позволявайте да прекъсне потока), но изведете контекстуално съобщение чрез `console.debug`/`warn`, за да може
  грешката да бъде открита.

  ```ts
  } catch (e) {
    console.debug("[STREAM] грешка в обратното извикване onFailure:", e);
  }
  ```

Вижте `open-sse/utils/stream.ts` и `open-sse/utils/streamHandler.ts` за приложени примери.

---

## Структура на проекта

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

## Добавяне на нов доставчик

### Стъпка 1: Регистриране на константите на доставчика

Добавете ги в `src/shared/constants/providers.ts` — валидират се чрез Zod при зареждане на модула.

### Стъпка 2: Добавяне на изпълнител (ако е необходима персонализирана логика)

Създайте изпълнител в `open-sse/executors/your-provider.ts`, който разширява базовия изпълнител.

### Стъпка 3: Добавяне на преобразувател (ако форматът не е OpenAI)

Създайте преобразуватели за заявки/отговори в `open-sse/translator/`.

### Стъпка 4: Добавяне на OAuth конфигурация (ако се използва OAuth)

Добавете OAuth идентификационните данни в `src/lib/oauth/constants/oauth.ts` и услуга в `src/lib/oauth/services/`.

Ако доставчикът нагоре по веригата разпространява публичен OAuth client_id/secret или Firebase Web API ключ в своя публичен CLI / браузърен пакет, **не** го вграждайте като низов литерал. Използвайте `resolvePublicCred()` от `open-sse/utils/publicCreds.ts` и добавете маскиран запис от байтове към `EMBEDDED_DEFAULTS`. Пълният задължителен работен процес е документиран в [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

В обработващите функции/изпълнителите съобщенията за грешки, които достигат до клиента, трябва да преминават през `buildErrorBody()` / `sanitizeErrorMessage()` от `open-sse/utils/error.ts` — никога не поставяйте необработени `err.stack` или `err.message` в тялото на Response. Вижте [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Стъпка 5: Регистриране на модели

Добавете дефинициите на моделите в `open-sse/config/providerRegistry.ts`.

### Стъпка 6: Добавяне на тестове

Напишете модулни тестове в `tests/unit/`, които покриват най-малко:

- Регистрирането на доставчика
- Преобразуването на заявки/отговори
- Обработката на грешки

---

## Коригирайте безплатен план за 10 минути

1. Отворете официалната страница на доставчика. Копирайте изречението или JSON полето, което показва промяната.
2. Намерете реда в `open-sse/config/freeModelCatalog.data.ts`. Актуализирайте `monthlyTokens`, `freeType` или IDs, ако е необходимо. Актуализирайте `// evidence:` коментара с URL, дата и цитат. Задайте `FREE_CATALOG_CURATED_AT` на датата, на която сте проверили източника.
3. За ред, който все още предоставя безплатен достъп, стартирайте помощника с актуализирания доставчик и модел IDs и официалния източник URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Добавете JSON към масива `evidence` в `config/quality/free-catalog-evidence.json`, като замените всеки запис за този ред. Попълнете всеки `TODO` с извадка от източника, ако е поискано, резюме, ограниченията и вашето име или GitHub манипулатор. Премахнете стария ключ на реда от `debt`, ако има такъв. Премахване на остарели записи за модел IDs, които са премахнати, преименувани или маркирани `discontinued`.

4. В същия PR актуализирайте сондата на доставчика в `scripts/quality/catalog-drift/manifest.json`. Актуализирайте очакваната фраза или JSON твърдение, `excerpt.sha256_16` и `backs` както е приложимо. Добавете сонда, ако доставчикът няма такава. Използвайте публичен GET към страница или API в собствения домейн на доставчика. Ако днешният източник противоречи на каталога и корекцията трябва да изчака, не променяйте `backs` за да го скриете. Кажете го в броя и в описанието PR. Ако сондата все още открива същата промяна, след като проблемът е приключен като завършен, детекторът коментира, че сондата все още вижда старата базова линия.
5. Изпълнете и двете проверки.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Отворете PR и добавете `Closes #<issue>` към описанието му.

[Подайте сигнал за промяна на безплатен план](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Когато писането на проблеми е активирано, ежедневният детектор отваря `catalog-drift` проблеми, които всеки може да засече.

---

## Контролен списък за заявка за изтегляне

- [ ] Тестовете са преминали (`npm test`)
- [ ] Линтинг пропуски (`npm run lint`)
- [ ] Изграждането е успешно (`npm run build`)
- [ ] добавени типове TypeScript за нови публични функции и интерфейси
- [ ] Без твърдо кодирани тайни или резервни стойности
- [ ] Публични идентификационни данни нагоре, вградени чрез `resolvePublicCred()` (вижте [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), никога като литерали
- [ ] Маршрут на отговорите за грешка през `buildErrorBody()` / `sanitizeErrorMessage()` — няма необработени следи на стека в телата на отговора (вижте [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Командите на Shell (`exec` / `spawn`) предават стойности по време на изпълнение чрез `env`, а не чрез интерполация на низ
- [ ] Всички въведени данни са валидирани с Zod схеми
- [ ] Дневник на промените** фрагмент** добавен под `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` за промени, обърнати към потребителя (вижте [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** не** редактирайте директно `CHANGELOG.md` ; фрагментите се агрегират по време на освобождаване и никога не влизат в конфликт между PRs
- [ ] Актуализирана документация (ако е приложимо)
- [ ] Няма отворени нови сигнали CodeQL /тайно сканиране или всяко от тях е отхвърлено с техническа обосновка, препращаща към съответния `docs/security/` документ
- [ ] Маршрути, които раждат дъщерни процеси (`/api/mcp/`, `/api/cli-tools/runtime/`), класифицирани като `isLocalOnlyPath()` в `src/server/authz/routeGuard.ts` — вижте [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Без AI/bot `Co-authored-by` трейлъри в съобщенията за ангажиране (твърдо правило #16) — човешки сътрудници, чиято работа се използва повторно, се кредитират със стандартни `Co-authored-by: Name <email>` трейлъри

---

## Публикуване на версии

Версиите се управляват чрез работния процес `/generate-release`. Когато бъде създадена нова версия в GitHub, пакетът се **публикува автоматично в npm** чрез GitHub Actions.

За внедряване на VPS използвайте `npm run build:release` (а не `npm run build`) — командата извършва чисто
повторно компилиране, сглобява пакета в `dist/` и записва контролния файл `dist/BUILD_SHA`.
След това използвайте уменията `/deploy-vps-*-cc`, които синхронизират чрез rsync `dist/` с отдалечената директория `app/`.

---

## Получаване на помощ

- **Архитектура** : Вижте [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **справка API** : Вижте [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Документи за сигурност** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Оперативни документи** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Проблеми** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
