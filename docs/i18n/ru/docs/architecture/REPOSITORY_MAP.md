# Repository Map (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Что и где находится: каждый отслеживаемый каталог верхнего уровня и корневой файл с однострочной целью.**
>
> Используйте эту карту, чтобы ориентироваться в базе кода, а затем следуйте ссылкам на специальную документацию. Количество файлов берется из `git ls-files` и меняется почти с каждым выпуском. Относитесь к ним как к порядкам величин.

## Дерево верхнего уровня

```
OmniRoute/
├── src/              # Next.js 16 app: dashboard, /api and /v1 routes, server libs, domain, i18n
├── open-sse/         # Streaming engine workspace (@omniroute/open-sse): handlers, executors, translator, services, MCP server
├── packages/         # npm workspaces: ui-kit (vendored Keak CI UI Kit) and browser-pool
├── @omniroute/       # Separately published npm packages (OpenCode plugins and provider)
├── bin/              # Published `omniroute` CLI, MCP/bridge entry points, self-host ops scripts (*.sh)
├── electron/         # Desktop app (Electron main/preload + helpers + icons)
├── public/           # Static assets served by Next.js (provider logos, PWA icons, sw.js, openapi.yaml copy)
├── skills/           # Agent Skills (SKILL.md) served by /api/agent-skills, MCP and A2A
├── tests/            # All test suites: unit, integration, e2e, homolog, fixtures, snapshots
├── scripts/          # Build, quality gates, i18n, release, ops, perf and one-off scripts (allow-listed subfolders)
├── config/           # Versioned config: i18n, payload rules, CLI manifest, quality-gate baselines, release inventories
├── changelog.d/      # Per-PR changelog fragments, aggregated into CHANGELOG.md at release time
├── docs/             # Public documentation (served at /docs via Fumadocs) + translated mirrors in docs/i18n/
├── examples/         # Example plugins and quickstart clients
├── deploy/           # Kubernetes deployment: Helm chart + Kustomize base/overlays
├── docker/           # Auxiliary container images (not the main image, which is the root Dockerfile)
├── contrib/          # Community recipes: Podman quadlets, VPS compose, Windows launchers, session-sync note
├── .github/          # GitHub Actions workflows, composite actions, issue/PR templates, CODEOWNERS, labels
├── .husky/           # Tracked git hooks: commit-msg, pre-commit, pre-push
├── .vale/            # Vale prose-lint vocabulary (styles/Vocab/OmniRoute/accept.txt)
├── .vscode/          # Shared VS Code workspace settings (settings.json)
└── (root files — see below)
```

Локальные, сгенерированные или частные пути (все игнорируются git, никогда не фиксируются, далее не описываются):

```
node_modules/            # npm dependencies
.build/                  # Next.js build output (default distDir .build/next, see next.config.mjs)
dist/                    # npm staging directory assembled by scripts/build/prepublish.ts
.source/                 # fumadocs-mdx output that feeds the /docs viewer
.husky/_/                # Husky runtime generated on install (core.hooksPath target)
coverage/ logs/ test-results/ playwright-report/   # coverage, runtime logs, Playwright output
.env                     # local secrets generated from .env.example
_*/                      # private local-only folders (anchored /_* ignore); never tracked
.claude/ .agents/        # local AI-assistant state and skills; never tracked
```

---

## Корневые файлы

Все отслеживаемые файлы в корне репозитория (`git ls-files | grep -v /`), сгруппированные по функциям.

### Проектная документация

| Файл                     | Цель                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `README.md`              | Целевая страница: обзор функций, быстрый старт, способы установки                       |
| `CHANGELOG.md`           | Журнал изменений для каждого выпуска (фрагменты из `changelog.d/` собраны здесь)        |
| `ROADMAP.md`             | Общественная дорожная карта                                                             |
| `LICENSE`                | лицензия MIT                                                                            |
| `THIRD_PARTY_NOTICES.md` | Уведомления о связанном стороннем коде (например, привязках wreq-js)                    |
| `CONTRIBUTING.md`        | Руководство для участников: настройка, обычные фиксации, матрица тестирования, поток PR |
| `SECURITY.md`            | Политика сообщения об уязвимостях                                                       |
| `CODE_OF_CONDUCT.md`     | Ожидания от поведения сообщества                                                        |
| `llm.txt`                | Краткое описание проекта в виде простого текста для сканеров и помощников LLM           |

### Инструкции AI-помощника

| Файл        | Цель                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------ |
| `AGENTS.md` | Единый источник истины для каждого помощника AI : соглашения, контроль качества, жесткие правила |
| `CLAUDE.md` | Claude Code– конкретные дельты; импортирует `AGENTS.md`                                          |
| `GEMINI.md` | Дельты, характерные для Близнецов; указывает на `AGENTS.md`                                      |

Рядом с кодом, который они описывают, также существуют вложенные руководства: `open-sse/services/AGENTS.md` и `src/lib/db/AGENTS.md`.

### Манифесты пакетов и набор инструментов Node

| Файл                       | Цель                                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------ |
| `package.json`             | Манифест npm: скрипты, зависимости, `engines`, `workspaces`, опубликованный `files`              |
| `package-lock.json`        | Заблокированное дерево зависимостей                                                              |
| `pnpm-workspace.yaml`      | список рабочих пространств pnpm (`packages/*`, `open-sse`) и список разрешений встроенной сборки |
| `.npmrc` / `.npmignore`    | Конфигурация npm и исключения публикации                                                         |
| `.node-version` / `.nvmrc` | Пины версии узла для менеджеров версий                                                           |
| `flake.nix` / `flake.lock` | Оболочка Nix dev и ее блокировка                                                                 |
| `Makefile`                 | Ярлыки `make`, которые делегируют скриптам npm                                                   |

### TypeScript, Next.js и сборка документации

| Файл                                      | Цель                                                                               |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Базовая конфигурация TypeScript и псевдонимы путей (`@/*`, `@omniroute/open-sse`)  |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` кусочек                                                   |
| `tsconfig.typecheck-noimplicit-core.json` | фрагмент `npm run typecheck:noimplicit:core` (строгий `noImplicitAny`)             |
| `tsconfig.typecheck-api.json`             | Срез проверки типа API-маршрута (`scripts/check/check-api-typecheck.mjs`)          |
| `tsconfig.typecheck-dashboard.json`       | Срез проверки типа информационной панели (`npm run check:dashboard-typecheck`)     |
| `tsconfig.build.json`                     | Проверка типа продукции (`npm run typecheck:build`, `check:build-typecheck`)       |
| `tsconfig.mitm.json`                      | Конфигурация сборки MITM используемая `scripts/build/buildMitm.mjs`                |
| `next.config.mjs`                         | Конфигурация Next.js 16 (автономный вывод, псевдонимы профилей сборки)             |
| `source.config.ts`                        | Конфигурация Fumadocs `defineDocs` : какие разделы `docs/` компилируются в `/docs` |
| `postcss.config.mjs`                      | конвейер PostCSS / Tailwind                                                        |

### Линт и форматирование

| Файл                                      | Цель                                                                                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `eslint.config.mjs`                       | Основная плоская конфигурация ESLint (`npm run lint`, с `config/quality/eslint-suppressions.json`)           |
| `eslint.complexity-ratchets.config.mjs`   | Автономная конфигурация, используемая храповиками сложности и когнитивной сложности за один проход ESLint    |
| `eslint.complexity.config.mjs`            | Автономная конфигурация только с ядром `complexity` + `max-lines-per-function` (используется в тестах)       |
| `prettier.config.mjs` / `.prettierignore` | правила и исключения Prettier                                                                                |
| `.editorconfig`                           | Значения редактора по умолчанию (отступ в 2 пробела)                                                         |
| `.markdownlint.json`                      | Консультативный анализ уценки (`npm run lint:md`), файлы, которые он пропускает в `.markdownlint-cli2.jsonc` |
| `.vale.ini`                               | Консультативный прозаический ворс (`npm run lint:prose`), словарь в `.vale/`                                 |

### Тесты, оценка и покрытие

| Файл                          | Цель                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` (панель мониторинга `.tsx`, хуки, тесты memory/skills )   |
| `vitest.mcp.config.ts`        | Пакет Node Vitest : `npm run test:vitest` (сервер MCP, autoCombo, комбо, API `.spec.ts`)               |
| `vitest.quarantine.config.ts` | Запускает помещенные в карантин файлы, перечисленные в `config/quality/vitest-exclusions.json`         |
| `vitest.e2e-live.config.ts`   | Пакеты Vitest для живых серверов (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                          |
| `stryker.conf.mjs`            | Тестирование мутаций Страйкера (`npm run test:mutation`; вычисляет `tap.testFiles` из `mutate`)        |
| `stryker.disablebail.mjs`     | Вариант Stryker без залога, для измерения избыточности испытаний                                       |
| `promptfooconfig.yaml`        | Promptfoo Пакет LLM-безопасности                                                                       |
| `codecov.yml`                 | Настройки покрытия исправлений Codecov                                                                 |

### Docker и развертывание

| Файл                              | Цель                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Многоэтапное изображение (`builder` → `runner-base` → `runner-web` / `runner-cli*`)         |
| `Dockerfile.bun`                  | Альтернативный образ среды выполнения Bun (создан `docker-publish.yml`)                     |
| `docker-compose.yml`              | Создание по умолчанию с профилями (база, веб, cli, хост, память, cliproxyapi,…)             |
| `docker-compose.prod.yml`         | Отдельный экземпляр производственного моментального снимка на порту 20130.                  |
| `docker-compose.selfhost.yml`     | Самостоятельный хостинг с обратной связью одной командой (в паре с `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute разговаривает с Ollama, родным для хоста                                   |
| `.dockerignore`                   | исключения контекста сборки Docker                                                          |
| `fly.toml`                        | Конфигурация приложения Fly.io (порт 20128, том `/data` )                                   |

### Боты безопасности, цепочки поставок и репозитория

| Файл                                         | Цель                                                                                      |
| -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | правила и белые списки секретного сканирования gitleaks                                   |
| `.trivyignore`                               | Подавление допустимых рисков для сканирования образа контейнера                           |
| `.zizmor.yml`                                | zizmor GitHub Действия конфигурация аудита безопасности                                   |
| `socket.yml`                                 | Конфигурация приложения Socket.dev (путь игнорируется, а не шлюз CI )                     |
| `sonar-project.properties`                   | конфигурация проекта SonarQube/SonarCloud                                                 |
| `knip.json`                                  | Удалить неиспользуемую конфигурацию files/exports/deps (каналы `npm run check:dead-code`) |
| `.size-limit.json`                           | Пакетные бюджеты                                                                          |
| `.mergify.yml`                               | Конфигурация очереди слияния Mergify                                                      |
| `.coderabbit.yaml`                           | конфигурация проверки CodeRabbit                                                          |
| `.cbmignore`                                 | Список игнорирования для индекса кода codebase-memory-mcp                                 |
| `.gitignore` / `.gitattributes` / `.mailmap` | Игнорировать правила, окончания строк LF для скриптов, канонические личности авторов.     |

### Шаблоны среды, состояние и каналы

| Файл                        | Цель                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `.env.example`              | Шаблон скопирован в `.env` при первой установке; справочный список переменных окружения |
| `.env.selfhost.example`     | Шаблон для `docker-compose.selfhost.yml`                                                |
| `.env.homolog.example`      | Шаблон для бегуна омологации (`npm run homolog`)                                        |
| `.env.devin-bridge.example` | Пример env-файла для настройки моста Devin                                              |
| `.i18n-state.json`          | Инкрементное состояние перевода (хэши источника для каждого документа и локали)         |
| `news.json`                 | Локализованный канал объявлений (схема v2), считываемый с панели управления             |

---

## Приложение `src/` — Next.js

Около 4550 отслеживаемых файлов. Псевдоним пути `@/*` → `src/*`.

```
src/
├── app/                  # App Router: pages, layouts and route handlers (file-convention loaded)
│   ├── (dashboard)/      # Route group for the dashboard: dashboard/<section>/ pages + home widgets
│   ├── api/              # HTTP routes: v1/ (OpenAI-compatible), v1beta/ (Gemini-style), management routes
│   ├── docs/             # Embedded docs viewer (lib/openapi.generated.ts is generated)
│   ├── a2a/ .well-known/ # A2A JSON-RPC entry point and Agent Card discovery
│   ├── healthz/ livez/ readyz/ status/   # Health probes and status page
│   ├── landing/ login/ auth/ authorize/ callback/ connect/   # Public, auth and OAuth pages
│   ├── miniapp/          # Telegram Mini App page
│   └── 400/ … 503/       # Static HTTP error pages
├── lib/                  # Server-side libraries and domain modules (largest folder)
├── shared/               # Code shared by server and client: components, constants, validation, utils
├── sse/                  # Next.js side of the SSE pipeline: handlers/ (chat*), services/ (auth, leases, quotas)
├── mitm/                 # MITM / TPROXY capture: cert/, dns/, handlers/, targets/, inspector/, tproxy/ (C addon)
├── server/               # Server-only: authz/ (route guard pipeline), auth/, cors/, origin/, ws/
├── domain/               # Policy engine, fallback, cost rules, lockout, quota cache, assessment/
├── i18n/                 # next-intl: messages/ (67 locales), global-error-messages/ (generated), routeNamespaces.generated.json
├── store/                # Zustand client stores (theme, notifications, …)
├── hooks/                # Client hooks (live dashboard, compression preview, breaker health)
├── types/                # Ambient and shared type declarations
├── models/               # Compatibility barrel re-exporting db functions
├── middleware/           # promptInjectionGuard.ts (facade over the guardrail system)
├── scripts/              # backfillAggregation.ts (`npm run backfill-aggregation`)
├── proxy.ts              # Next.js 16 proxy: headless gate + authz pipeline for dashboard, /api and /v1-style paths
├── instrumentation.ts    # Next.js instrumentation hook (delegates Node-only work)
└── instrumentation-node.ts   # Node-only startup work
```

### `src/app/` — Маршрутизатор приложений

| Путь                                                                | Цель                                                                                                                                                                                                      |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Публичный OpenAI-совместимый API: чат, дополнения, ответы, сообщения, встраивания, изображения, аудио, видео, музыка, изменение рейтинга, модерация, поиск, файлы, пакеты, ws, модели,…                   |
| `app/api/v1beta/`                                                   | Конечные точки в стиле Gemini                                                                                                                                                                             |
| `app/api/` (другие папки)                                           | Маршруты управления и администрирования: поставщики, комбинации, настройки, ключи, использование, журналы, mcp, a2a, acp, память, навыки, оценки, веб-перехватчики, туннели, плагины, радар, инструменты… |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — см [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                  |
| `app/api/tools/traffic-inspector/`                                  | Инспектор дорожного движения REST API — см. [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                    |
| `app/(dashboard)/dashboard/`                                        | Одна папка на каждый раздел панели управления (провайдеры, комбинации, журналы, использование, затраты, кеш, сжатие, память, игровая площадка, инструменты поиска, настройки, инструменты и т. д.)        |
| `app/(dashboard)/home/`                                             | Главный экран и его виджеты                                                                                                                                                                               |
| `app/docs/`                                                         | Средство просмотра документов, отображающее разделы Fumadocs, перечисленные в `source.config.ts`                                                                                                          |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Корневой макет, корневая запись (перенаправление), манифест PWA, глобальный CSS                                                                                                                           |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Границы ошибок и резервные варианты                                                                                                                                                                       |

Маршруты API следуют `Route → CORS → Zod validation → optional auth → policy → handler`; см. [ARCHITECTURE.md](ARCHITECTURE.md) и [API_REFERENCE](../reference/API_REFERENCE.md)

Экраны радара видимы по умолчанию. Синхронизация каналов начинается после получения согласия на экране радара или уровней бесплатного пользования. См. [Активация радара](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### Библиотеки сервера `src/lib/` —

Примерно 90 подпапок плюс около 90 модулей верхнего уровня. Основные группы:

| Область                        | Папки/файлы                                                                                                         | Глубокое погружение                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| База данных                    | Модули домена `db/` —, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                              | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE](../ops/DATABASE_GUIDE.md)                                               |
| Использование, квота и расходы | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Провайдеры и модели            | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth и учетные данные         | `oauth/` (поставщики/, услуги/, утилиты/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                 | `resolvePublicCred()` (документ оператора, не предоставляется публично)                                                                        |
| Безопасность и управление      | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Возможности агента             | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Плагины и сервисы              | `plugins/`, `services/` (установщики встроенных сервисов и супервизор)                                              | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Маршрутизация и устойчивость   | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Прокси и сеть                  | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, туннельные модули                              | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Вакансии и планирование        | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Наблюдаемость и экспорт        | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| интеграция CLI и IDE           | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Источники контекста            | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Другие особенности             | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO](../frameworks/PLAYGROUND_STUDIO.md)                                                    |

Модули верхнего уровня, которые стоит знать:

| Файл                                                           | Цель                                                                 |
| -------------------------------------------------------------- | -------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Кэширование ответов и идемпотентность                                |
| `webhookDispatcher.ts`                                         | Доставка веб-перехватчика, подписанного HMAC                         |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Менеджеры туннелей                                                   |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Фоновые проверки работоспособности учетных данных и схема обновления |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Дезинфицирующие средства потокового ответа                           |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Жизненный цикл процесса                                              |
| `*.stub.ts`                                                    | Заглушки профиля сборки заменены псевдонимами в `next.config.mjs`    |

### база данных `src/lib/db/` —

| Путь                  | Цель                                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` синглтон (ведение журнала WAL )                                                                                  |
| `db/migrations/`      | Пронумерованные идемпотентные миграции `.sql` (291 файл на момент написания; нумерация с помощью `check-migration-numbering.mjs` ) |
| `db/migrationRunner/` | Бегун по миграции                                                                                                                  |
| `db/adapters/`        | Адаптеры драйвера SQLite (better-sqlite3, node:sqlite, Bun:sqlite, sql.js)                                                         |
| `db/repositories/`    | Реализации репозитория SQLite (комбо, пресеты игровой площадки, конфигурация маршрутизации)                                        |
| `db/<domain>.ts`      | Около 231 модуля домена (провайдеры, комбинации, apiKeys, настройки, использование и т. д.) — всегда импортирует их напрямую.      |

### `src/domain/`, `src/server/`, `src/shared/`

| Путь                                                           | Цель                                                                                                                                                |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Механизм политики                                                                                                                                   |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Решения об отступлении, политика блокировки, правила затрат                                                                                         |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Кэш квот и сохранение моментальных снимков                                                                                                          |
| `domain/assessment/`                                           | Модельная оценка (оценщик, классификатор, самоисцелитель)                                                                                           |
| `server/authz/`                                                | Конвейер авторизации и защита маршрута (`routeGuard.ts`) — см. [AUTHZ_GUIDE](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Разрешение происхождения Public/MCP/WS и CORS — см [CORS.md](../security/CORS.md)                                                                   |
| `server/ws/`                                                   | Живая панель мониторинга сервера WebSocket                                                                                                          |
| `shared/components/`                                           | Компоненты информационной панели и адаптеры для `packages/ui-kit` — см. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                        |
| `shared/constants/`                                            | Каталог провайдеров (`providers.ts`), стратегии маршрутизации, инструменты CLI, карта значков, список запрещенных заголовков восходящего потока,…   |
| `shared/validation/`                                           | схемы Zod и помощники проверки                                                                                                                      |
| `shared/utils/`                                                | Автоматический выключатель, аутентификация с помощью API-ключа, таймауты выборки, флаги функций и т. д.                                             |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Промежуточное ПО для доступа в чат, сетевые помощники, клиентские службы, перехватчики React                                                        |

---

## `open-sse/` Рабочая область потокового движка —

рабочее пространство npm `@omniroute/open-sse` (около 2390 отслеживаемых файлов). Он выполняет обработку запросов и выполнение поставщика. Обзор: [OPEN_SSE_ARCHITECTURE](../frameworks/OPEN_SSE_ARCHITECTURE.md)

```
open-sse/
├── handlers/       # Request handlers: chatCore.ts + chatCore/, responses, embeddings, audio, imageGeneration/,
│                   #   videoGeneration/, search/, fal/, mediaGeneration/, sseParser/, responseSanitizer/, …
├── executors/      # Provider-specific HTTP dispatch, registered in executors/registry.ts; base/ holds shared recovery helpers
├── translator/     # Format conversion: request/, response/, helpers/, image/, registry.ts, bootstrap.ts
├── transformer/    # responsesTransformer.ts (Responses API ↔ Chat Completions TransformStream)
├── services/       # Combo routing, rate limits, fallback, caching, usage, token refresh, compression (see below)
├── config/         # Provider registry (config/providers/registry/<id>/), constants, model/media registries
├── mcp-server/     # MCP server: tools/, schemas/, toolSearch/, transports, audit, scopes, __tests__/
├── utils/          # Stream, error, TLS, proxy-fetch and logging utilities
├── vendor/         # codex-chatgpt-web/ — vendored adapter (provenance in vendor.json)
├── lib/            # DeepSeek proof-of-work worker and hash
├── shared/         # zedAuth.ts
├── index.ts        # Workspace entry
└── package.json · tsconfig.json · types.d.ts
```

### `open-sse/services/`

| Путь                                                                                           | Цель                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Стратегии комбинированной маршрутизации — см. [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                     |
| `autoCombo/`                                                                                   | Автоматическое комбинирование очков и пакетов режимов                                                                                                       |
| `accountFallback.ts` + `accountFallback/`                                                      | Время восстановления соединения и блокировка модели — см. [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                        |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Отслеживание ограничения скорости и анализ заголовков                                                                                                       |
| `compression/`                                                                                 | Механизмы сжатия (`engines/`), пакеты правил (`rules/`), `eval/`, `harness/`, `riskGate/` — см [.COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Обновление токенов, учет использования, кеширование, полосы доступа, пулы сеансов, учетные записи Codex, помощники маршрутизации                            |
| `__tests__/`                                                                                   | Совместно расположенные пакеты Vitest (собранные конфигурациями Vitest )                                                                                    |
| `AGENTS.md`                                                                                    | Руководство агента для этой папки                                                                                                                           |

Шаблон: большой модуль `X.ts` рядом с папкой `X/` означает, что модуль был разделен на более мелкие файлы (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Путь                  | Цель                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------- |
| `server.ts`           | Жизненный цикл сервера MCP                                                                                    |
| `httpTransport.ts`    | Потоковые транспорты HTTP и SSE                                                                               |
| `scopeEnforcement.ts` | Проверка объема каждого инструмента                                                                           |
| `audit.ts`            | Журналирование аудита вызовов инструментов                                                                    |
| `schemas/`            | Определения и области применения инструментов                                                                 |
| `tools/`              | Реализации инструментов (память, навыки, сжатие,…)                                                            |
| `toolSearch/`         | Поиск инструмента                                                                                             |
| `README.md`           | Примечания по внутренней архитектуре; полный каталог находится в [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## Рабочие области npm `packages/` —

| Путь                     | Цель                                                                                                                                                                                                                                                                                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: поставляемый снимок комплекта Keak CI UI Kit, используемый в качестве источника. `UPSTREAM.md` фиксирует восходящий коммит, `PATCHES.md` перечисляет локальные исправления. `src/` синхронизируется только `scripts/dev/sync-ui-kit.sh` и охраняется `npm run check:ui-kit-snapshot`. См. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: интерфейсы и реализация пула браузеров (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Перечислено в `workspaces`; пул браузеров времени выполнения, используемый шлюзом, находится в `open-sse/services/`                                                                            |

## `@omniroute/` — отдельно публикуемые пакеты

Это не рабочие области npm. У каждого есть свой `package.json` и файл блокировки; папка поставляется в архиве `omniroute` (`files: ["@omniroute/"]`).

| Путь                             | Цель                                                                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | плагин OpenCode (обнаружение модели, аутентификация `/connect` ); используется `omniroute setup-opencode` — см [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | Плагин OpenCode для Promise v2 API — см [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                                        |
| `@omniroute/opencode-provider/`  | Генератор статических конфигов; помечен как устаревший в собственном `package.json` в пользу `opencode-plugin`                                          |

---

## `bin/` — CLI и сценарии ops

| Путь                                                                        | Цель                                                                                                        |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Основная запись CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                         |
| `reset-password.mjs`                                                        | `omniroute-reset-password` двоичный файл                                                                    |
| `mcp-server.mjs`                                                            | точка входа MCP stdio                                                                                       |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Вспомогательный мост / точки входа MCP                                                                      |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | Перехватчик разрешения ESM, который сопоставляет псевдонимы путей tsconfig для глобальных установок         |
| `nodeRuntimeSupport.mjs`                                                    | Поддерживаемая проверка версии Node.js                                                                      |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Самостоятельные сценарии восстановления после инцидентов (поделиться `_ops-common.sh`)                      |
| `cold-start-bench.sh`                                                       | Тест холодного запуска — см. [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                    |
| `cli/commands/`                                                             | Один модуль на команду CLI (около 100, включая интеграцию `setup-*` )                                       |
| `cli/api-commands/`                                                         | Сгенерировано из `docs/openapi.yaml` пользователем `npm run build:cli-api` — не редактировать               |
| `cli/locales/`                                                              | Каталоги сообщений CLI (67 языков)                                                                          |
| `cli/tui/`, `cli/tui-components/`                                           | Терминал UI                                                                                                 |
| `cli/tray/`                                                                 | Системный трей и автозапуск (серверная часть Windows PowerShell, системный трей на macOS/Linux)             |
| `cli/runtime/`                                                              | Собственное разрешение во время выполнения (`sqliteRuntime.mjs`, `magicBytes.mjs`), диспетчер процессов     |
| `cli/*.mjs`                                                                 | Общие помощники (args, клиент API, каталог данных, шифрование, хранилище поставщиков, хранилище настроек,…) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | Внутреннее устройство и соглашения CLI                                                                      |

См. [CLI-TOOLS.md](../reference/CLI-TOOLS.md) и [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## настольное приложение `electron/` —

| Путь                                                       | Цель                                                                                              |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `main.js`                                                  | Основной процесс Electron (окно, встроенный сервер, трей, обновления)                             |
| `preload.js`                                               | Мост IPC доступен рендереру                                                                       |
| `lib/`                                                     | Жизненный цикл окна, готовность сервера, контроль работоспособности, настройки удаленного сервера |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Окно подсказки удаленного сервера                                                                 |
| `processTree.js`, `sqlite-inspection.js`                   | Помощники по очистке дочерних процессов и проверке SQLite                                         |
| `package.json` / `package-lock.json`                       | Конфигурация электронного строителя и зависимости Electron                                        |
| `assets/`                                                  | Значки приложений и лотка (`.ico`, `.icns`, `.png`)                                               |
| `README.md`                                                | Внутренние примечания — см. [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                      |

## статические ресурсы `public/` —

| Путь                                        | Цель                                                                                                                                      |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Логотипы провайдера, загруженные по идентификатору (`/providers/<id>.svg`); Провенанс в `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Значки браузера и PWA                                                                                                                     |
| `sw.js`                                     | Сервисный работник — см. [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                           |
| `openapi.yaml`                              | Копия `docs/openapi.yaml` созданная `npm run gen:public-openapi`                                                                          |
| `images/`, `sponsors/`, `deyin.svg`         | Диаграммы многоуровневого потока, баннер спонсора, изображение README                                                                     |

## `skills/` — Навыки агента

46 навыков, по одной папке с `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), плюс `skills/README.md`. `src/lib/agentSkills/catalog.ts` считывает их во время выполнения и предоставляет их через `/api/agent-skills`, MCP и A2A. Большинство манифестов генерируется с помощью `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` проверяет наличие отклонений). См. [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — сборка, ворота и инструменты

Около 435 отслеживаемых файлов. Новые сценарии помещаются в одну из подпапок, разрешенных `AGENTS.md`; одноразовый код находится в `scripts/ad-hoc/`.

```
scripts/
├── check-permissions.sh   # Container ENTRYPOINT (copied to /app by the Dockerfile)
├── postinstall.mjs        # Native-runtime warm-up run after scripts/build/postinstall.mjs
├── start-ws-server.mjs    # Starts the live-dashboard WebSocket server as a separate process
├── build/                 # Build, standalone assembly, npm pack/publish, postinstall, MITM, Electron prep
├── check/                 # Quality gates behind most `npm run check:*` scripts; lib/ holds shared helpers
├── quality/               # Ratchets, gate manifest, impact map, mutation tooling, release acceptance
├── ci/                    # Steps invoked only by workflows (Docker publish, Release-Green, scanners)
├── dev/                   # Dev runners (run-next, Playwright/protocol/ecosystem runners) and runtime helpers shipped in the package
├── docs/                  # README SVG/diagram generators, OpenAPI module, provider reference, wiki sync
├── i18n/                  # UI and docs translation pipeline, coverage checks, glossary/, lib/
├── release/               # Changelog aggregation, contributors, merge train, LTS cut, publish verification
├── ops/                   # Canary deploy, OpenCode free relay, runner janitor, allowlist sync
├── perf/                  # Benchmarks and one-off performance A/B scripts
├── cli/                   # CLI tooling (API-command generator, SSO, CLI smoke tests, media MCP)
├── homolog/               # Homologation against a running instance + promptfoo config generation
├── features/              # Feature-triage engine and its lib/
├── router-eval/           # Offline router evaluation (`npm run eval:router*`)
├── compression/           # Compression benchmark (`npm run bench:compression`, runs on Bun)
├── compression-eval/      # Compression quality evaluation (`npm run eval:compression`)
├── devin-bridge/          # Shell entry points for the Devin bridge (build, launch, tests)
├── docker/                # Base-path patching for the standalone server inside containers
├── integrations/          # MarkItDown MCP launchers — see docs/integrations/MARKITDOWN_MCP.md
├── launchers/             # Double-click launchers and desktop-shortcut creators (Windows/macOS/Linux)
├── packs/                 # Optional-pack manifest and installer (shipped in the npm package)
├── test/                  # Live smoke scripts (combo-live, OpenCode/ChatGPT Web)
├── sre/                   # On-call rotation, log redaction, TCP close analyzer
├── vps/                   # Start/stop the release runner
├── skills/                # Agent Skills generator CLI
├── research/              # Free-tier budget card SVG generator
└── ad-hoc/                # One-shot diagnostics and migrations
```

Часто используемые точки входа:

| Скрипт                                                              | Цель                                                                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `dev/run-next.mjs`                                                  | бегун `npm run dev` / `npm start`                                                                            |
| `build/build-next-isolated.mjs`                                     | Собирает Next.js после встроенной проверки зависимостей в `npm run build` и `npm run build:fast`             |
| `build/colocate-standalone.mjs`                                     | Объединение автономных рабочих процессов после успеха Next.js в `npm run build`                              |
| `build/prepublish.ts`                                               | `npm run build:cli`: собирает npm `dist/`                                                                    |
| `build/postinstall.mjs`                                             | перехватчик npm `postinstall`                                                                                |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                                 |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (восстанавливает PROVIDER_REFERENCE.md)                                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (генерирует `src/app/docs/lib/openapi.generated.ts`)                                    |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (зеркала документов)                                                                      |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                    |
| `release/aggregate-changelog.mjs`                                   | Складывает фрагменты `changelog.d/` в `CHANGELOG.md`                                                         |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (ворота точности документа)                                                  |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (блокирует отслеживаемые корневые пути `_*` )                              |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (метрическая трещотка против `config/quality/`)                                    |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                           |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                       |
| `dev/new-worktree.sh`                                               | Создает изолированное рабочее дерево разработки — см. [WORKTREE_ISOLATION.md.](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Синхронизирует `packages/ui-kit/src` с закрепленным восходящим коммитом                                      |

Инвентаризация и политика ворот: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` конфигурация версий — и состояние шлюза

| Путь                                     | Цель                                                                                                                                              |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Поддерживаемые локали (источник количества локалей) и их схема.                                                                                   |
| `payloadRules.json`                      | Правила полезной нагрузки восходящего потока (`open-sse/services/payloadRules.ts`)                                                                |
| `cli-tools-manifest.json`                | Манифест интегрируемых инструментов CLI (`bin/cli/cli-manifest.mjs`)                                                                              |
| `alibaba-free-tier-allowlist.json`       | Белый список моделей бесплатного уровня Alibaba                                                                                                   |
| `ci/toolchain.json`                      | Версии набора инструментов CI                                                                                                                     |
| `quality/quality-baseline.json`          | Базовый уровень по мультиметрическому храповому механизму (охват, предупреждения, дублирование и т. д.)                                           |
| `quality/*-baseline.json`                | Замороженные базовые показатели для отдельных элементов (сложность, дублирование, размер файла, срезы проверки типов, обнаружение тестов и т. д.) |
| `quality/*-allowlist.json`               | Списки разрешенных шлюзов (зависимости, лицензии, атрибуция AI, тесты «забытый брат» и т. д.)                                                     |
| `quality/eslint-suppressions.json`       | Замороженные подавления ESLint, применяемые `npm run lint`                                                                                        |
| `quality/gate-manifest.json`             | Манифест шлюза проверен `scripts/quality/gate-manifest.mjs`                                                                                       |
| `quality/vitest-exclusions.json`         | Карантинный инвентарь для `vitest.quarantine.config.ts`                                                                                           |
| `quality/release-acceptance.schema.json` | Схема свидетельства о выпуске-приемке — см. [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                          |
| `release/`                               | Согласование журнала изменений и собственный манифест wreq-js, перечень лицензий и уведомления.                                                   |

## `changelog.d/` фрагменты журнала изменений —

PR добавляет один фрагмент вместо редактирования `CHANGELOG.md`: `features/`, `fixes/` или `maintenance/` с именем `<PR-number>-<slug>.md`. Во время выпуска `scripts/release/aggregate-changelog.mjs` сворачивает их в `CHANGELOG.md` и удаляет; `npm run check:changelog-integrity` проверяет их. Подробности в `changelog.d/README.md`.

---

## общедоступная документация `docs/` —

Разделы, перечисленные в `source.config.ts` компилируются в сайт `/docs` (за исключением нескольких страниц безопасности, доступных только для оператора); `docs/meta.json` устанавливает порядок боковой панели. Начните с [README.md](../README.md).

| Путь                   | Содержание                                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getting-started/`     | Быстрый старт, самостоятельное размещение, поставщики, уровни бесплатного пользования, автоматическое комбинирование и руководства по веб-куки.                                |
| `guides/`              | Руководства оператора и разработчика: настройка, Docker, Electron, PWA, Termux, CLIs, i18n, устранение неполадок, руководство пользователя                                     |
| `architecture/`        | Архитектура, ссылка на кодовую базу, рецепты модификации, аутентификация, устойчивость, контроль качества, система проектирования, эта карта                                   |
| `reference/`           | ссылка на API, переменные среды, флаги функций, инструменты CLI, уровни бесплатного пользования, созданная ссылка на поставщика, удаленные поставщики                          |
| `frameworks/`          | MCP, A2A, ACP, навыки, память, плагины, облачные агенты, веб-перехватчики, оценки, экспорт журналов, радар, игровая площадка, …                                                |
| `routing/`             | Авто-комбинирование, рассуждение replay/routing, доля квот, лестница подписки, строгая нулевая стоимость,…                                                                     |
| `security/`            | Ограждения, очистка ошибок, CORS, SSO, выходная политика, уровни защиты маршрутов, цепочка поставок,…                                                                          |
| `compression/`         | Руководство по сжатию, механизмы, RTK, формат правил, языковые пакеты, редактирование контекста                                                                                |
| `ops/`                 | Поток выпуска, ветвление, поезд слияния, развертывание (VM, Fly.io, Kubernetes), база данных, прокси, рабочие деревья, подробности жестких правил                              |
| `providers/`           | Руководства для каждого поставщика (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                       |
| `comparison/`          | OmniRoute по сравнению с альтернативами                                                                                                                                        |
| `integrations/`        | Примечания по интеграции (родной fal.ai, MarkItDown MCP); не скомпилирован в `/docs`                                                                                           |
| `openapi.yaml`         | источник OpenAPI ; подает `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` и `bin/cli/api-commands/`                                                             |
| `diagrams/`            | Исходники русалок (`.mmd`), рендеринг SVGs (`exported/`) и README SVGs из `scripts/docs/gen-readme-*`                                                                          |
| `assets/`              | Языковой флаг SVGs и другие ресурсы README                                                                                                                                     |
| `screenshots/`         | Скриншоты, используемые README, и руководства                                                                                                                                  |
| `i18n/`                | Переведенные зеркала: по одной папке для каждой локали (66) с корневыми документами и подмножеством `docs/` ; произведено `npm run i18n:run` — см [I18N.md](../guides/I18N.md) |
| `*.md` верхнего уровня | `README.md` (указатель документа), `DEVELOPER-ENVIRONMENT.md` и несколько отдельных заметок                                                                                    |

Ключевые точки входа: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE](../reference/PROVIDER_REFERENCE.md) (генерируются `npm run gen:provider-reference`).

---

## комплекты тестов `tests/` —

Около 9670 отслеживаемых файлов. Тестовые файлы находятся здесь, а не в корне проекта. Исключения: совмещенные папки `__tests__/` в `src/` и `open-sse/`, которые собираются конфигурациями Vitest.

| Путь                                                   | Содержание                                                                                                                                                                             | бегун                                                                                   |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Модульные тесты (более 9000 файлов): многие на верхнем уровне, а также папки домена (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Средство запуска тестов узла (`npm run test:unit`); `*.tsx` через `test:vitest:ui`      |
| `tests/unit/serial/`                                   | Тесты, чувствительные к ЦП, выполняются с параллелизмом 1                                                                                                                              | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suites внутри дерева юнитов                                                                                                                                                     | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Интеграционные тесты мультимодулей и DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                  | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live suites `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                   | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` для работающего экземпляра                                                                                                                                            | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Пакеты омологации (`api/`, `ui/` с собственной конфигурацией Playwright )                                                                                                              | `npm run homolog` — см [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                        |
| `tests/load/`                                          | Загрузка и загрузка скриптов (k6)                                                                                                                                                      | Ночной рабочий процесс устойчивости                                                     |
| `tests/_setup/`                                        | `--import` /файлы настройки (каталог изолированных данных, защита выхода, полифилы Vitest UI )                                                                                         | Загружено бегунами                                                                      |
| `tests/_helpers/`, `tests/helpers/`                    | Общие помощники по тестированию (золотые снимки, сеанс управления и т. д.)                                                                                                             | Импортировано тестами                                                                   |
| `tests/fixtures/`                                      | Данные фикстур и фикстуры дочерних процессов                                                                                                                                           | Импортировано тестами                                                                   |
| `tests/snapshots/`                                     | Золотые файлы для `tests/helpers/goldenSnapshot.ts`                                                                                                                                    | Импортировано тестами                                                                   |
| `tests/manual/`                                        | файлы `.http` для ручных вызовов REST                                                                                                                                                  | Руководство                                                                             |
| `tests/security/`                                      | Скрипты оболочки безопасности                                                                                                                                                          | Ручные/юнит-тестовые приспособления                                                     |
| `tests/types/`                                         | Условия контракта на уровне типа                                                                                                                                                       | —                                                                                       |

Полная матрица: `CONTRIBUTING.md` → «Выполнение тестов» и [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Кубернетес

| Путь                                               | Цель                                                                                                               |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `deploy/helm/omniroute/`                           | Хелм-диаграмма (`Chart.yaml`, `values.yaml`, шаблоны для развертывания, службы, входа, PVC, secret, configmap)     |
| `deploy/kubernetes/base/`                          | Настройка базы (пространство имен, развертывание, сервис, PVC, configmap, сетевая политика, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Наложения, специфичные для кластера (класс хранилища, ресурсы, зонды)                                              |
| `deploy/kubernetes/components/`                    | Включите Ingress для ingress-nginx или Traefik, каждый из которых имеет свое правило разрешения NetworkPolicy      |

См. [KUBERNETES_DEPLOYMENT_GUIDE](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)

## вспомогательные изображения `docker/` —

| Путь                                | Цель                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Безголовый образ браузера с прокси-сервером CDP для веб-исполнителя ChatGPT — см. [CHATGPT_WEB](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Образ моста Devin, создание файла, макеты и защита сети                                                                      |
| `docker/vnc-browser/`               | Chromium с VNC для интерактивных сеансов браузера                                                                            |

Основное изображение — корень `Dockerfile`; см. [DOCKER_GUIDE](../guides/DOCKER_GUIDE.md)

## Рецепты сообщества `contrib/` — (официально не поддерживаются)

| Путь                    | Цель                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Квадлеты Podman (контейнер, том, сеть, Redis)                                                                                               |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                         |
| `contrib/windows/`      | Программы запуска `.bat` для запуска из кассы Windows                                                                                       |
| `contrib/session-sync/` | README для стороннего расширения браузера для синхронизации сеансов. — см. [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Путь                            | Цель                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Минимальный командный плагин — см. [PLUGINS.md](../frameworks/PLUGINS.md)              |
| `examples/plugins/`             | Примеры плагинов: langfuse, регистратор запросов, менеджер тем, приветственный баннер. |
| `examples/quickstart/`          | Клиентские фрагменты: Curl, Node.js (axios), PHP, Python                               |

---

## `.github/` — интеграция GitHub

| Путь                                                         | Цель                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), сканирование безопасности (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), запланированные пакеты `nightly-*.yml`, публикация (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), рабочие процессы выпуска и обслуживания. |
| `.github/actions/npm-ci-retry/`                              | Составное действие: `npm ci` с кешем и повтором                                                                                                                                                                                                                                                       |
| `.github/actions/prepare-unit-storage/`                      | Составное действие: освобождает место на диске бегуна, затем устанавливает зависимости.                                                                                                                                                                                                               |
| `.github/ISSUE_TEMPLATE/`                                    | Формы проблем с ошибками, функциями и покрытием тестов                                                                                                                                                                                                                                                |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Шаблон PR по умолчанию плюс варианты bugfix/feature                                                                                                                                                                                                                                                   |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Владельцы кода, спонсорские ссылки, обновления зависимостей                                                                                                                                                                                                                                           |
| `.github/labels.yml`                                         | Определения меток, применяемые `npm run labels:sync`                                                                                                                                                                                                                                                  |
| `.github/copilot-instructions.md`                            | инструкции GitHub Copilot (поверхность инструкций агента)                                                                                                                                                                                                                                             |

Карта вакансий CI : [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git-хуки

| Файл         | Цель                                                                                                                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Проверка идентичности Git, lint-staged, Gate Manifest, синхронизация документов, любой бюджет, храповой механизм масштабирования типов, отслеживаемые артефакты и проверки снимков ui-kit |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` в сообщении о фиксации                                                                                                                           |
| `pre-push`   | Намеренно легкий: проверка работоспособности PATH/npm, которая завершает 0                                                                                                                |

Среда выполнения перехватчика в `.husky/_/` создается при установке и не отслеживается.

---

## Советы по навигации

- **Новый участник?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Изменение чего-то общего** (поставщик, маршрут, модуль DB, инструмент MCP, навык A2A )? Следуйте [MODIFICATION_SCENARIOS](MODIFICATION_SCENARIOS.md)
- **Добавляем провайдера?** Сначала проверьте [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), затем перепроверьте [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Работаете локально?** [SETUP_GUIDE](../guides/SETUP_GUIDE.md)
- **Развертывание?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Выпускаем?** [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- **Качественные ворота вышли из строя?** [QUALITY_GATES](QUALITY_GATES.md) и [QUALITY_GATE_PLAYBOOK](../ops/QUALITY_GATE_PLAYBOOK.md)
