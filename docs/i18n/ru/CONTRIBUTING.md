# Contributing to OmniRoute (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Настройка разработки

### Предварительные условия

- **Node.js** `>=22.22.2 <23` или `>=24.0.0 <27` (рекомендуется: 24 LTS)
- **НПМ** 10 +

> **Windows с узлом 24:** используйте текущую версию патча LTS 24 (не ниже 24.20.0). Более ранние выпуски могут прерываться после успешных тестов, когда `--test-force-exit` закрывает процесс. [Исправление Windows libuv](https://github.com/nodejs/node/pull/61999) от Node устраняет этот сбой во время выполнения; оставьте тестовые утверждения и проверки выхода бегуна включенными.

- **Гит**

### Клонировать и установить

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Для установки используйте кассу с собственным деревом зависимостей. Чтобы соответствовать версии npm CI, используйте вывод в [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` подготавливает заблокированный исполняемый файл Bun, проверяет установленные собственные среды выполнения, синхронизирует `.env` и устанавливает перехватчики Husky. Подготовьте исполняемый файл OpenCode перед локальным запуском пакета интеграции.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Переменные среды

Запустите `npm run env:sync`, чтобы создать `.env` из шаблона или добавить недостающие записи. Он генерирует соль машины ID для новой среды и сохраняет существующие значения. Сервер предоставляет секретные ключи JWT и API при первом запуске.

Ключевые переменные для развития:

| Переменная             | Разработка по умолчанию    | Описание                                                                                                                                                    |
| ---------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                    | Порт сервера                                                                                                                                                |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`   | Базовый URL для фронтенда                                                                                                                                   |
| `JWT_SECRET`           | (генерируется при запуске) | секрет подписи JWT                                                                                                                                          |
| `INITIAL_PASSWORD`     | _(не установлено)_         | Необязательный пароль первой загрузки; оставьте не настроенным для мастера подключения (одноразовый токен начальной загрузки в журналах без обратной связи) |
| `APP_LOG_LEVEL`        | `info`                     | Уровень детализации журнала                                                                                                                                 |

### Настройки панели управления

На панели мониторинга предусмотрены переключатели UI для функций, которые также можно настроить с помощью переменных среды:

| Настройка местоположения | Переключать              | Описание                               |
| ------------------------ | ------------------------ | -------------------------------------- |
| Настройки → Расширенные  | Режим отладки            | Включить журналы запросов отладки (UI) |
| Настройки → Общие        | Видимость боковой панели | Разделы боковой панели Show/hide       |

Эти настройки хранятся в базе данных и сохраняются при перезапусках, переопределяя значения по умолчанию для env var, если они установлены.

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

Сборка участника выполняет проверку только при компиляции: она не собирает автономный дистрибутив и не создает дополнительные собственные ресурсы упаковки. Используйте обычную производственную сборку, когда вам нужно проверить поставляемый пакет.

### Создание макета вывода

| Каталог   | Содержание                                                                         | Отслеживается |
| --------- | ---------------------------------------------------------------------------------- | ------------- |
| `src/`    | Источник приложения (TypeScript / TSX)                                             | Да            |
| `.build/` | Промежуточные выходные данные — `next build` (gitignored, `distDir = .build/next`) | Нет           |
| `dist/`   | Поставляемый комплект — собранный `assembleStandalone` (gitignored)                | Нет           |

Конвейер сборки представляет собой один проход:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` дополнительно сначала очищает оба каталога и записывает `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) в качестве датчика целостности развертывания.

`npm run build:contributor` использует профиль сборки только для серверной части. Он временно заглушает файлы UI панели мониторинга во время сборки, сохраняет обработчики маршрутов API и восстанавливает исходные файлы после сборки. Используйте `npm run build` для изменений, влияющих на панель мониторинга UI, или для полной проверки выпуска; профиль участника не заменяет сборку выпуска.

> **Примечание по развертыванию VPS :** каталог удаленного образа `/usr/lib/node_modules/omniroute/app/` не изменился. Навыки развертывания синхронизируют с ним содержимое `dist/`. Перемещен только выходной путь сборки в репозитории (`app/` → `dist/`).

URLs по умолчанию:

- **Панель управления** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Рабочий процесс Git

> ⚠️ **НИКОГДА не выполняйте коммиты напрямую в `main`.** Всегда используйте функциональные ветки.
>
> **Базовая ветка PR:** указывайте в качестве целевой активную ветку `release/vX.Y.Z` (не `main`). Подробнее о
> модели «отдельная ветка для каждого выпуска + тег при выпуске» см. в
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Создайте ветку от последнего коммита активной ветки выпуска (пример: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... внесите изменения ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Откройте Pull Request с базовой веткой release/v3.8.49
```

### Именование веток

| Префикс     | Назначение                    |
| ----------- | ----------------------------- |
| `feat/`     | Новые функции                 |
| `fix/`      | Исправления ошибок            |
| `refactor/` | Реструктуризация кода         |
| `docs/`     | Изменения документации        |
| `test/`     | Добавление/исправление тестов |
| `chore/`    | Инструменты, CI, зависимости  |

### Сообщения коммитов

Следуйте спецификации [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: добавить автоматический выключатель для вызовов провайдера
fix: устранить пограничный случай проверки секрета JWT
docs: обновить SECURITY.md, добавив защиту PII
test: добавить модульные тесты наблюдаемости
refactor(db): консолидировать таблицы ограничения частоты запросов
```

Области (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Запуск тестов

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

Примечания к покрытию:

- `npm run test:coverage` очищает `coverage/` перед запуском `c8`. Он измеряет покрытие источника для основного набора модульных тестов, исключает `tests/**` и включает `open-sse/**`.
- Его флаги `--check-coverage` обеспечивают 60% statements/lines/functions/branches. Это абсолютный нижний предел жесткого правила 9 в [`AGENTS.md`](../../../AGENTS.md), а не полоса, которая определяет запрос на включение.
- Полоса блокировки — это храповик покрытия: метрики `coverage.*` в [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), оцененные по CI** Покрытие** проверять. Считайте текущие значения из этого файла, а не из документа: в релизе они ужесточены с помощью `npm run quality:ratchet -- --update`. Пробег, преодолевший 60%-ный уровень, все равно может выйти из строя.
- На типичной машине разработки монолитный `npm run test:coverage` может не завершиться. Весь пакет записывает десятки гигабайт необработанного покрытия V8, а `c8` сворачивает все это в конце выполнения. CI не запускает это таким образом. Каждый сегмент подразделения складывает свое собственное покрытие, а задание «Покрытие» объединяет результаты сегментов в один отчет ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), разделы «Покрытие единицы: объединено для каждого сегмента» и «Храповик покрытия выполняется в `test-coverage`»).
- Чтобы прочитать результат, определяющий запрос на включение, откройте его** Покрытие** проверять. Сводка задания содержит отчет о покрытии и результат храповика, а артефакт `coverage-report` содержит `coverage-summary.json` и `coverage-report.md`. Задание запускается только тогда, когда каждый фрагмент модуля запущен и пройден. В черновом запросе на включение, в запросе на включение CI классифицируется как не имеющий изменений кода или после красного сегмента,** Покрытие** отображается как пропущенный, без сводки или артефактов. В запросе на извлечение без черновика, который изменяет код и был открыт из ветки этого репозитория,** Комментарий к покрытию PR** job публикует отчет в виде комментария. Когда покрытие не запускалось, в этом комментарии говорится, что артефакт покрытия недоступен.
- Если PR меняет производственный код в `src/`, `open-sse/`, `electron/` или `bin/`, он должен добавить или обновить автоматические тесты в том же PR
- `npm run coverage:report` распечатывает подробный пофайловый отчет из последнего прогона покрытия.
- `npm run test:coverage:legacy` сохраняет старую метрику для исторического сравнения
- См. `docs/ops/COVERAGE_PLAN.md` для ознакомления с планом поэтапного улучшения покрытия.

### Требования к запросу на включение

Прежде чем открывать PR, используйте [Золотой путь вклада](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), чтобы запустить сфокусированный цикл для того, что вы изменили. Полный набор модулей (сегментированный в CI, см. [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, минимальный уровень покрытия и храповик (см. «Примечания о покрытии» выше), а также производственная сборка являются ответственностью CI— запускающий их локально, не добавляет никакого сигнала, который проверки PR уже не дадут вам, а на небольших машинах это может перегрузить хост (#8084):

- Запустите тестовые файлы, соответствующие вашим изменениям: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Запустить `npm run lint`
- Включайте или обновляйте автоматические тесты в одном и том же PR при каждом изменении производственного кода.
- В файлах `node:test` поместите каждый `await` верхнего уровня (например, `await import(...)`) перед первым `test()` / `describe()`: в `--test-force-exit` тесты, зарегистрированные после него, никогда не смогут выполняться автоматически (#18045; принудительно выполняется `npm run check:test-tla-order`).
- Включите измененные или добавленные тестовые файлы в описание PR при изменении производственного кода.
- Проверьте результат SonarQube на PR, когда секреты проекта настроены в CI

Текущий статус теста:** 122 файла модульных тестов** покрытие:

- Переводчики провайдеров и конвертация форматов
- Ограничение скорости, автоматический выключатель и устойчивость
- Семантический кеш, идемпотентность, отслеживание прогресса
- Операции и схема базы данных (21 модуль DB )
- потоки OAuth и аутентификация
- Проверка конечной точки API (Zod v4)
- Инструменты сервера MCP и обеспечение соблюдения границ
- Системы памяти и навыков

---

## Стиль кода

- **ESLint** — запускайте `npm run lint` перед коммитом
- **Prettier** — автоматическое форматирование через `lint-staged` при коммите (2 пробела, точки с запятой, двойные кавычки, ширина 100 символов, завершающие запятые в стиле es5)
- **TypeScript** — весь код в `src/` использует `.ts`/`.tsx`; `open-sse/` использует `.ts`/`.js`; документируйте с помощью TSDoc (`@param`, `@returns`, `@throws`)
- **Без `eval()`** — ESLint обеспечивает соблюдение правил `no-eval`, `no-implied-eval`, `no-new-func`
- **Валидация с помощью Zod** — используйте схемы Zod v4 для валидации всех входных данных API
- **Именование**: файлы = camelCase/kebab-case, компоненты = PascalCase, константы = UPPER_SNAKE

### Обработка ошибок / пустые блоки catch

Никогда не оставляйте `catch` без объяснения. Относите его к одной из двух категорий (это
практическое применение строгого правила «никогда не игнорировать ошибки в потоках SSE без уведомления»):

- **Преднамеренно (наша собственная очистка/телеметрия по принципу максимальных усилий)** — сбой здесь ожидаем
  и безвреден; добавьте однострочный комментарий с обоснованием, без логирования (это соглашение
  позволяет избежать шума от логирования при каждом запросе).

  ```ts
  } catch {} // закрытие уже закрытого контроллера после отключения клиента ожидаемо
  ```

- **Следует логировать (внешний/предоставленный вызывающей стороной код либо игнорирование изменяет поток управления)** — сохраните
  `catch` (никогда не позволяйте ему нарушить поток), но добавьте контекстный вызов `console.debug`/`warn`, чтобы
  сбой можно было обнаружить.

  ```ts
  } catch (e) {
    console.debug("[STREAM] ошибка обратного вызова onFailure:", e);
  }
  ```

Практические примеры см. в `open-sse/utils/stream.ts` и `open-sse/utils/streamHandler.ts`.

---

## Структура проекта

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

## Добавление нового провайдера

### Шаг 1: Зарегистрируйте константы провайдера

Добавьте их в `src/shared/constants/providers.ts` — валидация с помощью Zod выполняется при загрузке модуля.

### Шаг 2: Добавьте исполнитель (если требуется пользовательская логика)

Создайте исполнитель в `open-sse/executors/your-provider.ts`, расширяющий базовый исполнитель.

### Шаг 3: Добавьте преобразователь (если формат не соответствует OpenAI)

Создайте преобразователи запросов и ответов в `open-sse/translator/`.

### Шаг 4: Добавьте конфигурацию OAuth (если используется OAuth)

Добавьте учетные данные OAuth в `src/lib/oauth/constants/oauth.ts`, а сервис — в `src/lib/oauth/services/`.

Если вышестоящий провайдер распространяет публичный OAuth client_id/secret или ключ Firebase Web API в составе своего общедоступного CLI / браузерного пакета, **не** встраивайте его как строковый литерал. Используйте `resolvePublicCred()` из `open-sse/utils/publicCreds.ts` и добавьте запись с маскированными байтами в `EMBEDDED_DEFAULTS`. Полный обязательный рабочий процесс описан в [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

В обработчиках/исполнителях сообщения об ошибках, передаваемые клиенту, должны обрабатываться через `buildErrorBody()` / `sanitizeErrorMessage()` из `open-sse/utils/error.ts` — никогда не помещайте необработанные `err.stack` или `err.message` в тело Response. См. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Шаг 5: Зарегистрируйте модели

Добавьте определения моделей в `open-sse/config/providerRegistry.ts`.

### Шаг 6: Добавьте тесты

Напишите модульные тесты в `tests/unit/`, охватывающие как минимум:

- Регистрацию провайдера
- Преобразование запросов/ответов
- Обработку ошибок

---

## Исправьте бесплатный план за 10 минут

1. Откройте официальную страницу провайдера. Скопируйте предложение или поле JSON, в котором показано изменение.
2. Найдите строку в `open-sse/config/freeModelCatalog.data.ts`. При необходимости обновите `monthlyTokens`, `freeType` или IDs. Обновите комментарий `// evidence:`, указав URL, дату и цитату. Установите `FREE_CATALOG_CURATED_AT` на дату, когда вы проверили источник.
3. Для строки, которая по-прежнему предоставляет бесплатный доступ, запустите помощник с обновленным поставщиком и моделью IDs и официальным исходным кодом URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Добавьте JSON в массив `evidence` в `config/quality/free-catalog-evidence.json`, заменив любую запись в этой строке. Заполните каждый `TODO` выдержкой из источника, если требуется, кратким описанием, ограничениями и вашим именем или дескриптором GitHub. Удалите старый ключ строки из `debt`, если он присутствует. Удалите устаревшие записи для модели IDs, которые были удалены, переименованы или отмечены как `discontinued`.

4. В том же PR обновите зонд провайдера в `scripts/quality/catalog-drift/manifest.json`. Обновите ожидаемую фразу или утверждение JSON, `excerpt.sha256_16` и `backs` если применимо. Добавьте зонд, если у провайдера его нет. Используйте общедоступный GET для страницы или API в собственном домене провайдера. Если сегодняшний исходный код противоречит каталогу и исправление придется подождать, не меняйте `backs`, чтобы скрыть его. Так и написано в теме и в описании PR. Если зонд по-прежнему обнаруживает то же изменение после закрытия задачи как завершенной, детектор отмечает, что зонд все еще видит старую базовую линию.
5. Запустите обе проверки.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Откройте PR и добавьте `Closes #<issue>` в его описание.

[Сообщите об изменении бесплатного плана](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Если запись проблем включена, ежедневный детектор открывает проблемы `catalog-drift`, которые может найти каждый.

---

## Контрольный список запроса на включение

- [ ] Тесты пройдены (`npm test`)
- [ ] Проходы для линтинга (`npm run lint`)
- [ ] Сборка прошла успешно (`npm run build`)
- [ ] добавлены типы TypeScript для новых общедоступных функций и интерфейсов.
- [ ] Никаких жестко запрограммированных секретов или резервных значений.
- [ ] Публичные учетные данные восходящего потока, встроенные через `resolvePublicCred()` (см. [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), а не в виде литералов.
- [ ] Ответы об ошибках направляются через `buildErrorBody()` / `sanitizeErrorMessage()` — в телах ответов не отображаются необработанные трассировки стека (см. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ).
- [ ] Команды оболочки (`exec` / `spawn`) передают значения времени выполнения через `env`, а не через интерполяцию строк.
- [ ] Все входные данные проверены с помощью схем Zod
- [ ] Журнал изменений** фрагмент** добавлено в `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` для изменений, касающихся пользователя (см. [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** нет** редактировать `CHANGELOG.md` напрямую; фрагменты агрегируются во время выпуска и никогда не конфликтуют между PRs
- [ ] Обновлена документация (если применимо)
- [ ] Новые оповещения CodeQL /секретного сканирования не открывались, или каждое из них было отклонено с техническим обоснованием со ссылкой на соответствующий документ `docs/security/`
- [ ] Маршруты, порождающие дочерние процессы (`/api/mcp/`, `/api/cli-tools/runtime/`), классифицируемые как `isLocalOnlyPath()` в `src/server/authz/routeGuard.ts` — см. [жесткое правило #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Отсутствие трейлеров AI/bot `Co-authored-by` в сообщениях о фиксации (жесткое правило #16) Соавторам — чья работа используется повторно, присваиваются стандартные трейлеры `Co-authored-by: Name <email>`

---

## Выпуск релизов

Управление релизами осуществляется с помощью рабочего процесса `/generate-release`. При создании нового релиза GitHub пакет **автоматически публикуется в npm** с помощью GitHub Actions.

Для развёртывания на VPS используйте `npm run build:release` (а не `npm run build`) — эта команда выполняет чистую
пересборку, формирует пакет в `dist/` и записывает сигнальный файл `dist/BUILD_SHA`.
Затем используйте навыки `/deploy-vps-*-cc`, которые синхронизируют `dist/` с удалённым каталогом `app/` с помощью rsync.

---

## Получение помощи

- **Архитектура** : См [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Ссылка API** : см [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Документы по безопасности** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Операционная документация** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Проблемы** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
