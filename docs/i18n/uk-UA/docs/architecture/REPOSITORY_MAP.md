# Repository Map (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Що живе, де: кожен відстежуваний каталог верхнього рівня та кореневий файл із метою в один рядок.**
>
> Скористайтеся цією картою, щоб знайти шлях до кодової бази, а потім перейдіть за посиланнями на відповідні документи. Кількість файлів надходить від `git ls-files` та змінюється майже з кожним випуском. Розглядайте їх як порядки величин.

## Дерево верхнього рівня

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

Локальні, згенеровані або приватні шляхи (усі ігноруються, ніколи не фіксуються, не описуються далі):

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

## Кореневі файли

Усі відстежувані файли в корені сховища (`git ls-files | grep -v /`), згруповані за функціями.

### Проектна документація

| Файл                     | призначення                                                                      |
| ------------------------ | -------------------------------------------------------------------------------- |
| `README.md`              | Цільова сторінка: огляд функцій, швидкий старт, способи встановлення             |
| `CHANGELOG.md`           | Журнал змін для кожного випуску (фрагменти з `changelog.d/` зібрані тут)         |
| `ROADMAP.md`             | Громадська дорожня карта                                                         |
| `LICENSE`                | ліцензія MIT                                                                     |
| `THIRD_PARTY_NOTICES.md` | Примітки щодо пакетного коду третьої сторони (наприклад, прив’язки wreq-js)      |
| `CONTRIBUTING.md`        | Посібник для учасників: налаштування, звичайні коміти, тестова матриця, потік PR |
| `SECURITY.md`            | Політика звітування про вразливості                                              |
| `CODE_OF_CONDUCT.md`     | Очікування поведінки спільноти                                                   |
| `llm.txt`                | Звичайний текстовий опис проекту для сканерів і помічників LLM                   |

### Інструкції AI-помічника

| Файл        | призначення                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Єдине джерело правди для кожного помічника AI : умовності, обмеження якості, жорсткі правила |
| `CLAUDE.md` | Claude Code– питомі дельти; імпортує `AGENTS.md`                                             |
| `GEMINI.md` | Специфічні для Близнюків дельти; вказує назад на `AGENTS.md`                                 |

Вкладені напрямні також існують поруч із кодом, який вони описують: `open-sse/services/AGENTS.md` та `src/lib/db/AGENTS.md`.

### Маніфести пакетів і інструментарій Node

| Файл                       | призначення                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `package.json`             | Маніфест npm: скрипти, залежності, `engines`, `workspaces`, опублікований `files`         |
| `package-lock.json`        | Заблоковане дерево залежностей                                                            |
| `pnpm-workspace.yaml`      | список робочої області pnpm (`packages/*`, `open-sse`) і список дозволених власних збірок |
| `.npmrc` / `.npmignore`    | конфігурація npm і виключення публікації                                                  |
| `.node-version` / `.nvmrc` | Піни версії вузла для менеджерів версій                                                   |
| `flake.nix` / `flake.lock` | Оболонка розробника Nix та її блокування                                                  |
| `Makefile`                 | ярлики `make`, які делегують сценарії npm                                                 |

### TypeScript, Next.js і збірка документів

| Файл                                      | призначення                                                                        |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Базова конфігурація TypeScript та псевдоніми шляхів (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | зріз `npm run typecheck:core`                                                      |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (суворий `noImplicitAny`) фрагмент             |
| `tsconfig.typecheck-api.json`             | Зріз перевірки типу маршруту API (`scripts/check/check-api-typecheck.mjs`)         |
| `tsconfig.typecheck-dashboard.json`       | Зріз перевірки типу інформаційної панелі (`npm run check:dashboard-typecheck`)     |
| `tsconfig.build.json`                     | Перевірка типу виробництва (`npm run typecheck:build`, `check:build-typecheck`)    |
| `tsconfig.mitm.json`                      | конфігурація збірки MITM, яку використовує `scripts/build/buildMitm.mjs`           |
| `next.config.mjs`                         | конфігурація Next.js 16 (автономний вихід, псевдоніми профілів збірки)             |
| `source.config.ts`                        | Конфігурація Fumadocs `defineDocs` : які розділи `docs/` компілюються в `/docs`    |
| `postcss.config.mjs`                      | трубопровід PostCSS / Tailwind                                                     |

### Лінт і форматування

| Файл                                      | призначення                                                                                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Основна плоска конфігурація ESLint (`npm run lint`, із `config/quality/eslint-suppressions.json`)                   |
| `eslint.complexity-ratchets.config.mjs`   | Автономна конфігурація, яка використовується тріскачками складності та когнітивної складності за один прохід ESLint |
| `eslint.complexity.config.mjs`            | Автономна конфігурація лише з ядром `complexity` + `max-lines-per-function` (використовується в тестах)             |
| `prettier.config.mjs` / `.prettierignore` | правила та винятки Prettier                                                                                         |
| `.editorconfig`                           | Стандартні параметри редактора (відступ 2 пробіли)                                                                  |
| `.markdownlint.json`                      | Консультаційна розцінка lint (`npm run lint:md`), файли, які він пропускає в `.markdownlint-cli2.jsonc`             |
| `.vale.ini`                               | Консультативна проза lint (`npm run lint:prose`), лексика в `.vale/`                                                |

### Тести, оцінка та покриття

| Файл                          | призначення                                                                                               |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | пакет jsdom Vitest : `npm run test:vitest:ui` (інформаційна панель `.tsx`, хуки, тести memory/skills )    |
| `vitest.mcp.config.ts`        | Набір вузлів Vitest : `npm run test:vitest` (сервер MCP, autoCombo, комбо, API `.spec.ts`)                |
| `vitest.quarantine.config.ts` | Запускає файли в карантині, перелічені в `config/quality/vitest-exclusions.json`                          |
| `vitest.e2e-live.config.ts`   | Комплекти Vitest для живих серверів (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                             |
| `stryker.conf.mjs`            | Перевірка мутацій Stryker (`npm run test:mutation`; обчислює `tap.testFiles` із `mutate`)                 |
| `stryker.disablebail.mjs`     | Варіант Stryker без застави, для вимірювання тестової надлишковості                                       |
| `promptfooconfig.yaml`        | promptfoo LLM-пакет безпеки                                                                               |
| `codecov.yml`                 | Параметри покриття патчів Codecov                                                                         |

### Docker та розгортання

| Файл                              | призначення                                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Багатоетапне зображення (`builder` → `runner-base` → `runner-web` / `runner-cli*`)     |
| `Dockerfile.bun`                  | Альтернативне зображення в середовищі виконання Bun (створено `docker-publish.yml`)    |
| `docker-compose.yml`              | Створення за замовчуванням із профілями (base, web, cli, host, memory, cliproxyapi, …) |
| `docker-compose.prod.yml`         | Окремий екземпляр робочого знімка на порту 20130                                       |
| `docker-compose.selfhost.yml`     | Однокомандний loopback self-host (пари з `.env.selfhost.example`)                      |
| `docker-compose.ollama-local.yml` | Docker OmniRoute спілкується з рідним хостом Ollama                                    |
| `.dockerignore`                   | Виключення контексту збірки Docker                                                     |
| `fly.toml`                        | Конфігурація програми Fly.io (порт 20128, том `/data` )                                |

### Боти безпеки, ланцюга поставок і сховища

| Файл                                         | призначення                                                                               |
| -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | правила секретного сканування gitleaks і списки дозволених                                |
| `.trivyignore`                               | Придушення прийнятного ризику для сканування зображення контейнера                        |
| `.zizmor.yml`                                | zizmor GitHub Конфігурація аудиту безпеки дій                                             |
| `socket.yml`                                 | Конфігурація програми Socket.dev (шлях ігнорується; не ворота CI )                        |
| `sonar-project.properties`                   | Конфігурація проекту SonarQube/SonarCloud                                                 |
| `knip.json`                                  | Кніп невикористаної конфігурації files/exports/deps (подає `npm run check:dead-code`)     |
| `.size-limit.json`                           | Пакетні бюджети                                                                           |
| `.mergify.yml`                               | Конфігурація черги злиття Mergify                                                         |
| `.coderabbit.yaml`                           | конфігурація перегляду CodeRabbit                                                         |
| `.cbmignore`                                 | Список ігнорування для індексу коду codebase-memory-mcp                                   |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ігнорувати правила, закінчення рядків LF для сценаріїв, ідентифікатори канонічних авторів |

### Шаблони середовища, стан і канали

| Файл                        | призначення                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `.env.example`              | Шаблон скопійовано в `.env` під час першого встановлення; список посилань env vars |
| `.env.selfhost.example`     | Шаблон для `docker-compose.selfhost.yml`                                           |
| `.env.homolog.example`      | Шаблон для омологаційного бігуна (`npm run homolog`)                               |
| `.env.devin-bridge.example` | Приклад файлу env для налаштування мосту Devin                                     |
| `.i18n-state.json`          | Стан інкрементного перекладу (геші джерела для кожного документа та мови)          |
| `news.json`                 | Локалізована стрічка оголошень (схема версії 2), яку читає інформаційна панель     |

---

## `src/` — Next.js додаток

Близько 4550 відстежених файлів. Псевдонім шляху `@/*` → `src/*`.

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

### Маршрутизатор програми `src/app/` —

| шлях                                                                | призначення                                                                                                                                                                                     |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Загальнодоступний API, сумісний з OpenAI: чат, завершення, відповіді, повідомлення, вставки, зображення, аудіо, відео, музика, зміна рейтингу, модерація, пошук, файли, пакети, ws, моделі, …   |
| `app/api/v1beta/`                                                   | Кінцеві точки в стилі Gemini                                                                                                                                                                    |
| `app/api/` (інші папки)                                             | Маршрути керування та адміністрування: провайдери, комбо, налаштування, ключі, використання, журнали, mcp, a2a, acp, пам’ять, навички, оцінки, веб-хуки, тунелі, плагіни, радар, інструменти, … |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — див [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                       |
| `app/api/tools/traffic-inspector/`                                  | Інспектор руху REST API — див [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                        |
| `app/(dashboard)/dashboard/`                                        | Одна папка на розділ інформаційної панелі (постачальники, комбо, журнали, використання, витрати, кеш, стиснення, пам’ять, ігровий майданчик, інструменти пошуку, налаштування, інструменти, …)  |
| `app/(dashboard)/home/`                                             | Головний екран і його віджети                                                                                                                                                                   |
| `app/docs/`                                                         | Переглядач документів, що відображає розділи Fumadocs, перелічені в `source.config.ts`                                                                                                          |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Кореневе розташування, кореневий запис (перенаправлення), маніфест PWA, глобальний CSS                                                                                                          |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Межі помилок і резервні варіанти                                                                                                                                                                |

маршрути API слідують `Route → CORS → Zod validation → optional auth → policy → handler`; див. [ARCHITECTURE.md](ARCHITECTURE.md) і [API_REFERENCE.md](../reference/API_REFERENCE.md).

Екрани радарів видимі за замовчуванням. Синхронізація каналу починається після згоди на екрані Radar або Free Tiers. Дивіться [активацію радара](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### серверні бібліотеки `src/lib/` —

Приблизно 90 вкладених папок плюс близько 90 модулів верхнього рівня. Основні групи:

| Площа                          | Папки/файли                                                                                                         | Глибоке занурення                                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| База даних                     | `db/` модулі домену —, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                              | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Використання, квота та витрати | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Провайдери та моделі           | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth та облікові дані         | `oauth/` (постачальники/, послуги/, утиліти/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`             | `resolvePublicCred()` (документ оператора, не подається публічно)                                                                              |
| Безпека та управління          | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Особливості агента             | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Плагіни та сервіси             | `plugins/`, `services/` (встановлювачі вбудованих служб і наглядач)                                                 | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Маршрутизація та стійкість     | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Проксі та мережі               | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, тунельні модулі                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Вакансії та планування         | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Спостережливість і експорт     | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| інтеграція CLI та IDE          | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Джерела контексту              | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Інші особливості               | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Модулі верхнього рівня, які варто знати:

| Файл                                                           | призначення                                                        |
| -------------------------------------------------------------- | ------------------------------------------------------------------ |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Кешування відповіді та ідемпотентність                             |
| `webhookDispatcher.ts`                                         | Доставка вебхуку з підписом HMAC                                   |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Менеджери тунелів                                                  |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Фонові перевірки облікових даних і схема оновлення                 |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Дезінфікуючі засоби потокової відповіді                            |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Життєвий цикл процесу                                              |
| `*.stub.ts`                                                    | Заглушки профілю збірки, замінені псевдонімами в `next.config.mjs` |

### база даних `src/lib/db/` —

| шлях                  | призначення                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `db/core.ts`          | `getDbInstance()` singleton (журналування WAL )                                                                                |
| `db/migrations/`      | Пронумеровані, ідемпотентні міграції `.sql` (291 файл на момент написання; `check-migration-numbering.mjs` охороняє нумерацію) |
| `db/migrationRunner/` | Бігун міграції                                                                                                                 |
| `db/adapters/`        | адаптери драйверів SQLite (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                    |
| `db/repositories/`    | реалізації репозиторію SQLite (комбінації, налаштування ігрового майданчика, конфігурація маршрутизації)                       |
| `db/<domain>.ts`      | Близько 231 модуля домену (постачальники, комбо, apiKeys, налаштування, використання, …) — завжди імпортує їх безпосередньо    |

### `src/domain/`, `src/server/`, `src/shared/`

| шлях                                                           | призначення                                                                                                                                                |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Механізм політики                                                                                                                                          |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Запасні рішення, політика блокування, правила витрат                                                                                                       |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Квота кеш-пам’яті та збереження знімків                                                                                                                    |
| `domain/assessment/`                                           | Модель оцінювання (оцінювач, категоризатор, самозцілення)                                                                                                  |
| `server/authz/`                                                | Конвеєр авторизації та захист маршруту (`routeGuard.ts`) — див. [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS вихідна роздільна здатність і CORS — див [CORS.md](../security/CORS.md)                                                                      |
| `server/ws/`                                                   | Сервер WebSocket на інформаційній панелі                                                                                                                   |
| `shared/components/`                                           | Компоненти приладової панелі та адаптери через `packages/ui-kit` — див. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                               |
| `shared/constants/`                                            | Каталог провайдерів (`providers.ts`), стратегії маршрутизації, інструменти CLI, карта значків, список заборонених заголовків, …                            |
| `shared/validation/`                                           | схеми Zod та помічники перевірки                                                                                                                           |
| `shared/utils/`                                                | Автоматичний вимикач, автентифікація ключа API, тайм-аути отримання, позначки функцій, …                                                                   |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Проміжне програмне забезпечення для доступу до чату, мережеві помічники, клієнтські служби, зв’язки React                                                  |

---

## `open-sse/` — потокова робоча область двигуна

npm workspace `@omniroute/open-sse` (близько 2390 відстежених файлів). Він виконує обробку запитів і виконання провайдера. Огляд: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| шлях                                                                                           | призначення                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Стратегії комбінованої маршрутизації — див. [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                           |
| `autoCombo/`                                                                                   | Auto-Combo підрахунок очок і пакети режимів                                                                                                                     |
| `accountFallback.ts` + `accountFallback/`                                                      | Перезарядка підключення та блокування моделі — див. [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                  |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Відстеження обмеження швидкості та аналіз заголовка                                                                                                             |
| `compression/`                                                                                 | Механізми стиснення (`engines/`), пакети правил (`rules/`), `eval/`, `harness/`, `riskGate/` — див [.COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Оновлення маркерів, облік використання, кешування, доріжки доступу, пули сеансів, облікові записи Codex, помічники маршрутизації                                |
| `__tests__/`                                                                                   | Спільно розташовані пакети Vitest (зібрані конфігураціями Vitest )                                                                                              |
| `AGENTS.md`                                                                                    | Керівництво агента для цієї папки                                                                                                                               |

Шаблон: великий модуль `X.ts` поруч із папкою `X/` означає, що модуль було розділено на менші файли (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| шлях                  | призначення                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `server.ts`           | життєвий цикл сервера MCP                                                                                        |
| `httpTransport.ts`    | Потокові транспорти HTTP та SSE                                                                                  |
| `scopeEnforcement.ts` | Перевірки обсягу інструментів                                                                                    |
| `audit.ts`            | Журнал аудиту викликів інструментів                                                                              |
| `schemas/`            | Визначення інструментів і області застосування                                                                   |
| `tools/`              | Реалізація інструментів (пам’ять, навички, стиснення, …)                                                         |
| `toolSearch/`         | Пошук інструментів                                                                                               |
| `README.md`           | Примітки щодо внутрішньої архітектури; повний каталог знаходиться в [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## робочі області `packages/` — npm

| шлях                     | призначення                                                                                                                                                                                                                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: миттєвий знімок Keak CI UI Kit, який використовується як джерело. `UPSTREAM.md` закріплює вихідний коміт, `PATCHES.md` перераховує локальні патчі. `src/` синхронізується лише `scripts/dev/sync-ui-kit.sh` і охороняється `npm run check:ui-kit-snapshot`. Дивіться [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: інтерфейси пулу браузера та реалізація (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Перераховано в `workspaces`; пул браузера під час виконання, який використовується шлюзом, знаходиться в `open-sse/services/`                                             |

## `@omniroute/` — окремо опубліковані пакети

Це не робочі області npm. Кожен має власний `package.json` та файл блокування; папка надсилається в архів `omniroute` (`files: ["@omniroute/"]`).

| шлях                             | призначення                                                                                                                                                |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | плагін OpenCode (виявлення моделі, автентифікація `/connect` ); використовується `omniroute setup-opencode` — див [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | плагін OpenCode для v2 Promise API — див [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                                          |
| `@omniroute/opencode-provider/`  | Статичний генератор конфігурації; позначено як застаріле у власному `package.json` на користь `opencode-plugin`                                            |

---

## `bin/` — CLI і сценарії ops

| шлях                                                                        | призначення                                                                                                 |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Основний запис CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                          |
| `reset-password.mjs`                                                        | двійковий файл `omniroute-reset-password`                                                                   |
| `mcp-server.mjs`                                                            | точка входу MCP stdio                                                                                       |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Допоміжний міст / точки входу MCP                                                                           |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM resolve hook, який відображає псевдоніми шляху tsconfig для глобальних установок                        |
| `nodeRuntimeSupport.mjs`                                                    | Підтримується перевірка версії Node.js                                                                      |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Сценарії відновлення інцидентів на самому хості (поділитися `_ops-common.sh`)                               |
| `cold-start-bench.sh`                                                       | Тест холодного запуску — див. [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                   |
| `cli/commands/`                                                             | Один модуль на команду CLI (близько 100, включаючи інтеграцію `setup-*` )                                   |
| `cli/api-commands/`                                                         | Згенеровано з `docs/openapi.yaml` за допомогою `npm run build:cli-api` — не редагувати                      |
| `cli/locales/`                                                              | каталоги повідомлень CLI (67 локалей)                                                                       |
| `cli/tui/`, `cli/tui-components/`                                           | Термінал UI                                                                                                 |
| `cli/tray/`                                                                 | Системний лоток і автозапуск (сервер Windows PowerShell, системний лоток на macOS/Linux)                    |
| `cli/runtime/`                                                              | Рідна роздільна здатність під час виконання (`sqliteRuntime.mjs`, `magicBytes.mjs`), супервізор процесу     |
| `cli/*.mjs`                                                                 | Спільні помічники (args, клієнт API, каталог даних, шифрування, сховище провайдера, сховище налаштувань, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | внутрішні елементи та угоди CLI                                                                             |

Див. [CLI-TOOLS.md](../reference/CLI-TOOLS.md) і [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — настільна програма

| шлях                                                       | призначення                                                                                        |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `main.js`                                                  | Основний процес Electron (вікно, вбудований сервер, трей, оновлення)                               |
| `preload.js`                                               | міст IPC, відкритий для рендерера                                                                  |
| `lib/`                                                     | Життєвий цикл вікна, готовність сервера, контроль за працездатністю, параметри віддаленого сервера |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Вікно підказки віддаленого сервера                                                                 |
| `processTree.js`, `sqlite-inspection.js`                   | Помічники очищення дочірнього процесу та перевірки SQLite                                          |
| `package.json` / `package-lock.json`                       | конфігурація electron-builder і залежності Electron                                                |
| `assets/`                                                  | Піктограми програми та трея (`.ico`, `.icns`, `.png`)                                              |
| `README.md`                                                | Внутрішні примітки — див. [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                         |

## `public/` — статичні ресурси

| шлях                                        | призначення                                                                                                                                     |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Логотипи постачальників, завантажені за ідентифікатором (`/providers/<id>.svg`); походження в `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Значки браузера та PWA                                                                                                                          |
| `sw.js`                                     | Service Worker — див. [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                                    |
| `openapi.yaml`                              | Копія `docs/openapi.yaml` згенерована `npm run gen:public-openapi`                                                                              |
| `images/`, `sponsors/`, `deyin.svg`         | Діаграми рівня потоку, банер спонсора, зображення README                                                                                        |

## `skills/` — Навички агента

46 навичок, по одній папці з `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), плюс `skills/README.md`. `src/lib/agentSkills/catalog.ts` зчитує їх під час виконання та надає через `/api/agent-skills`, MCP та A2A. Більшість маніфестів генерує `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` перевіряє дрейф). Дивіться [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — збірка, ворота та інструменти

Близько 435 відстежених файлів. Нові сценарії зберігаються в одній із підпапок, дозволених `AGENTS.md`; одноразовий код міститься в `scripts/ad-hoc/`.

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

Точки входу, які часто використовуються:

| Сценарій                                                            | призначення                                                                                            |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` бігун                                                                      |
| `build/build-next-isolated.mjs`                                     | Створює Next.js після власної перевірки залежностей у `npm run build` і `npm run build:fast`           |
| `build/colocate-standalone.mjs`                                     | Об’єднує автономні робочі групи після того, як Next.js досягає успіху в `npm run build`                |
| `build/prepublish.ts`                                               | `npm run build:cli`: збирає npm `dist/`                                                                |
| `build/postinstall.mjs`                                             | гачок npm `postinstall`                                                                                |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                           |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (відновлює PROVIDER_REFERENCE.md)                                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (генерує `src/app/docs/lib/openapi.generated.ts`)                                 |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (дзеркала документів)                                                               |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                              |
| `release/aggregate-changelog.mjs`                                   | Згортає фрагменти `changelog.d/` у `CHANGELOG.md`                                                      |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (строма точності документа)                                            |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (блокує відстежувані кореневі шляхи `_*` )                           |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (метрична тріскачка проти `config/quality/`)                                 |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                     |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                 |
| `dev/new-worktree.sh`                                               | Створює ізольоване робоче дерево розробки — див. [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Синхронізує `packages/ui-kit/src` із закріпленим вихідним комітом                                      |

Перелік воріт і політика: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` конфігурація — з версіями та стан воріт

| шлях                                     | призначення                                                                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Підтримувані локалі (джерело підрахунку локалей) та їх схема                                                                |
| `payloadRules.json`                      | Правила корисного навантаження вгорі (`open-sse/services/payloadRules.ts`)                                                  |
| `cli-tools-manifest.json`                | Маніфест інтегрованих інструментів CLI (`bin/cli/cli-manifest.mjs`)                                                         |
| `alibaba-free-tier-allowlist.json`       | Безкоштовний список моделей Alibaba                                                                                         |
| `ci/toolchain.json`                      | версії інструментарію CI                                                                                                    |
| `quality/quality-baseline.json`          | Багатометрична базова лінія храпового механізму (покриття, попередження, дублювання, …)                                     |
| `quality/*-baseline.json`                | Заморожені базові лінії для окремих воріт (складність, дублювання, розмір файлу, зрізи перевірки типу, виявлення тестів, …) |
| `quality/*-allowlist.json`               | Списки дозволених шлюзів (залежності, ліцензії, атрибуція AI, тести забутого брата тощо)                                    |
| `quality/eslint-suppressions.json`       | Заморожені придушення ESLint, застосовані `npm run lint`                                                                    |
| `quality/gate-manifest.json`             | Маніфест шлюзу перевірено `scripts/quality/gate-manifest.mjs`                                                               |
| `quality/vitest-exclusions.json`         | Карантинна інвентаризація для `vitest.quarantine.config.ts`                                                                 |
| `quality/release-acceptance.schema.json` | Схему підтвердження випуску-прийняття — див. [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                   |
| `release/`                               | Узгодження журналу змін і власний маніфест wreq-js, перелік ліцензій і сповіщень                                            |

## `changelog.d/` — фрагменти журналу змін

PR додає один фрагмент замість редагування `CHANGELOG.md`: `features/`, `fixes/` або `maintenance/` з назвою `<PR-number>-<slug>.md`. Під час випуску `scripts/release/aggregate-changelog.mjs` згортає їх у `CHANGELOG.md` і видаляє; `npm run check:changelog-integrity` перевіряє їх. Подробиці в `changelog.d/README.md`.

---

## `docs/` — публічна документація

Розділи, перелічені в `source.config.ts` компілюються на сайті `/docs` (за винятком кількох сторінок безпеки лише для оператора); `docs/meta.json` встановлює порядок бічної панелі. Почніть з [README.md](../README.md).

| шлях                   | Зміст                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getting-started/`     | Швидкий старт, самостійне розміщення, постачальники, безкоштовні рівні, Auto-Combo та веб-посібники з файлів cookie                                                      |
| `guides/`              | Посібники для оператора та розробника: налаштування, Docker, Electron, PWA, Termux, CLIs, i18n, усунення несправностей, посібник користувача                             |
| `architecture/`        | Архітектура, посилання на кодову базу, рецепти модифікації, автентифікація, стійкість, якісні ворота, система дизайну, ця карта                                          |
| `reference/`           | посилання на API, змінні середовища, позначки функцій, інструменти CLI, безкоштовні рівні, створене посилання на постачальника, видалені постачальники                   |
| `frameworks/`          | MCP, A2A, ACP, навички, пам’ять, плагіни, хмарні агенти, веб-хуки, оцінки, експорт журналів, Radar, Playground, …                                                        |
| `routing/`             | Auto-Combo, міркування replay/routing, розподіл квот, сходинка підписки, сувора нульова вартість, …                                                                      |
| `security/`            | Огородження, очищення від помилок, CORS, SSO, політика виходу, рівні охорони маршруту, ланцюг поставок, …                                                                |
| `compression/`         | Посібник зі стиснення, механізми, RTK, формат правил, мовні пакети, редагування контексту                                                                                |
| `ops/`                 | Потік випусків, розгалуження, злиття, розгортання (VM, Fly.io, Kubernetes), база даних, проксі, робочі дерева, деталі жорстких правил                                    |
| `providers/`           | Посібники для кожного постачальника (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                |
| `comparison/`          | OmniRoute порівняно з альтернативами                                                                                                                                     |
| `integrations/`        | Примітки щодо інтеграції (власний fal.ai, MarkItDown MCP); не скомпільовано в `/docs`                                                                                    |
| `openapi.yaml`         | джерело OpenAPI ; канали `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` і `bin/cli/api-commands/`                                                        |
| `diagrams/`            | Джерела Mermaid (`.mmd`), відтворені SVGs (`exported/`) і README SVGs з `scripts/docs/gen-readme-*`                                                                      |
| `assets/`              | Language-flag SVGs та інші ресурси README                                                                                                                                |
| `screenshots/`         | Скріншоти, використані README та посібниками                                                                                                                             |
| `i18n/`                | Перекладені дзеркала: одна папка для кожної мови (66) із кореневими документами та підмножиною `docs/` ; створений `npm run i18n:run` — див [I18N.md](../guides/I18N.md) |
| `*.md` верхнього рівня | `README.md` (індекс документів), `DEVELOPER-ENVIRONMENT.md` і кілька окремих нотаток                                                                                     |

Ключові точки входу: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (згенеровано `npm run gen:provider-reference`).

---

## набори тестів `tests/` —

Близько 9670 відстежених файлів. Тестові файли належать тут, а не в корені проекту. Винятки: папки `__tests__/` розташовані разом у `src/` і `open-sse/`, які збирають конфігурації Vitest.

| шлях                                                   | Зміст                                                                                                                                                                               | бігун                                                                                   |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Модульні тести (понад 9000 файлів): багато на верхньому рівні, плюс папки домену (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Виконувач тестів вузлів (`npm run test:unit`); `*.tsx` через `test:vitest:ui`           |
| `tests/unit/serial/`                                   | Тести, чутливі до ЦП, виконуються з паралелізмом 1                                                                                                                                  | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | набори Vitest всередині дерева одиниць                                                                                                                                              | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Багатомодульні та інтеграційні тести DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                               | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live suites `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` проти запущеного екземпляра                                                                                                                                        | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Комплекти омологації (`api/`, `ui/` з власною конфігурацією Playwright )                                                                                                            | `npm run homolog` — див [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                       |
| `tests/load/`                                          | Скрипти завантаження та витримки (k6)                                                                                                                                               | Нічний робочий процес стійкості                                                         |
| `tests/_setup/`                                        | файли `--import` / налаштувань (каталог ізольованих даних, захист виходу, полізаповнення Vitest UI )                                                                                | Завантажений бігунами                                                                   |
| `tests/_helpers/`, `tests/helpers/`                    | Спільні помічники тестування (золоті знімки, сеанс керування, …)                                                                                                                    | Імпортований за тестами                                                                 |
| `tests/fixtures/`                                      | Дані фікстур і фікстури дочірніх процесів                                                                                                                                           | Імпортований за тестами                                                                 |
| `tests/snapshots/`                                     | Золоті файли для `tests/helpers/goldenSnapshot.ts`                                                                                                                                  | Імпортований за тестами                                                                 |
| `tests/manual/`                                        | файли `.http` для ручних викликів REST                                                                                                                                              | Інструкція                                                                              |
| `tests/security/`                                      | Скрипти оболонки безпеки                                                                                                                                                            | Пристосування для ручного / модульного тестування                                       |
| `tests/types/`                                         | Контракти на рівні типу                                                                                                                                                             | —                                                                                       |

Повна матриця: `CONTRIBUTING.md` → «Виконання тестів» і [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| шлях                                               | призначення                                                                                                             |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm chart (`Chart.yaml`, `values.yaml`, шаблони для розгортання, сервіс, вхід, PVC, секрет, configmap)                 |
| `deploy/kubernetes/base/`                          | Налаштувати базу (простір імен, розгортання, сервіс, PVC, конфігураційна карта, політика мережі, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Кластерні накладання (клас зберігання, ресурси, зонди)                                                                  |
| `deploy/kubernetes/components/`                    | Увімкніть Ingress для ingress-nginx або Traefik, кожен зі своїм правилом дозволу NetworkPolicy                          |

Перегляньте [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — допоміжні зображення

| шлях                                | призначення                                                                                                          |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Безголовий образ браузера з проксі CDP для веб-виконавця ChatGPT — див [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin bridge image, compose file, mocks and network guard                                                            |
| `docker/vnc-browser/`               | Chromium із VNC для інтерактивних сеансів браузера                                                                   |

Основним зображенням є корінь `Dockerfile`; див. [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — community recipes (офіційно не підтримується)

| шлях                    | призначення                                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Квадлети Podman (контейнер, том, мережа, Redis)                                                                                              |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                          |
| `contrib/windows/`      | засоби запуску `.bat` для запуску з каси Windows                                                                                             |
| `contrib/session-sync/` | README для стороннього розширення браузера для синхронізації сеансів — див. [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| шлях                            | призначення                                                                |
| ------------------------------- | -------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Плагін мінімальної команди — див. [PLUGINS.md](../frameworks/PLUGINS.md)   |
| `examples/plugins/`             | Приклади плагінів: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Фрагменти клієнта: curl, Node.js (axios), PHP, Python                      |

---

## `.github/` — GitHub інтеграція

| шлях                                                         | призначення                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), сканування безпеки (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), заплановані пакети `nightly-*.yml`, публікація (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), робочі процеси випуску та обслуговування |
| `.github/actions/npm-ci-retry/`                              | Композитна дія: `npm ci` з кешуванням і повторною спробою                                                                                                                                                                                                                                  |
| `.github/actions/prepare-unit-storage/`                      | Композитна дія: звільняє місце на диску програми запуску, а потім встановлює залежності                                                                                                                                                                                                    |
| `.github/ISSUE_TEMPLATE/`                                    | Форми проблем із помилками, функціями та тестами                                                                                                                                                                                                                                           |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Стандартний шаблон PR плюс варіанти bugfix/feature                                                                                                                                                                                                                                         |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Власники коду, спонсорські посилання, оновлення залежностей                                                                                                                                                                                                                                |
| `.github/labels.yml`                                         | Визначення міток, застосовані `npm run labels:sync`                                                                                                                                                                                                                                        |
| `.github/copilot-instructions.md`                            | інструкції GitHub Copilot (поверхня інструкцій агента)                                                                                                                                                                                                                                     |

карта вакансій CI : [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git хуки

| Файл         | призначення                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git identity check, lint-staged, gate manifest, docs Sync, any-budget, type-scale ratchet, tracked-artifacts and ui-kit snapshot checks |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` на повідомлення фіксації                                                                       |
| `pre-push`   | Навмисне світло: перевірка працездатності PATH/npm, яка виходить із 0                                                                   |

Час виконання підключення в `.husky/_/` генерується під час встановлення та не відстежується.

---

## Навігаційні поради

- **Новий учасник?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Зміна чогось звичайного** (провайдер, маршрут, модуль DB, інструмент MCP, уміння A2A )? Слідкуйте за [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Додавання постачальника?** Спочатку перевірте [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), а потім перехресну перевірку [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Ви працюєте локально?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Розгортання?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Звільнення?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Якісні ворота вийшли з ладу?** [QUALITY_GATES.md](QUALITY_GATES.md) і [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).
