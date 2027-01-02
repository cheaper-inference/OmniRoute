# Repository Map (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Какво живее къде: всяка проследена директория от най-високо ниво и основен файл с цел от един ред.**
>
> Използвайте тази карта, за да се ориентирате в кодовата база, след което следвайте връзките към съответните документи. Броят на файловете идва от `git ls-files` и се променя с почти всяко издание. Отнасяйте се към тях като към порядъци.

## Дърво от най-високо ниво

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

Локални, генерирани или частни пътища (всички игнорирани, никога не ангажирани, неописани допълнително):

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

## Коренни файлове

Всички проследени файлове в корена на хранилището (`git ls-files | grep -v /`), групирани по функция.

### Проектна документация

| Файл                     | Цел                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `README.md`              | Целева страница: преглед на функциите, бърз старт, методи за инсталиране                   |
| `CHANGELOG.md`           | Регистър на промените за всяко издание (фрагменти от `changelog.d/` са сгънати тук)        |
| `ROADMAP.md`             | Публична пътна карта                                                                       |
| `LICENSE`                | MIT лиценз                                                                                 |
| `THIRD_PARTY_NOTICES.md` | Бележки за пакетен код на трети страни (например обвързванията wreq-js)                    |
| `CONTRIBUTING.md`        | Ръководство за сътрудник: настройка, конвенционални ангажименти, тестова матрица, PR поток |
| `SECURITY.md`            | Политика за докладване на уязвимости                                                       |
| `CODE_OF_CONDUCT.md`     | Очаквания за поведение на общността                                                        |
| `llm.txt`                | Резюме на проекта в обикновен текст за LLM роботи и асистенти                              |

### Инструкции за AI-асистент

| Файл        | Цел                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Един източник на истина за всеки AI асистент: конвенции, прегради за качество, твърди правила |
| `CLAUDE.md` | Claude Code– специфични делти; импортира `AGENTS.md`                                          |
| `GEMINI.md` | Специфични за Близнаци делти; сочи обратно към `AGENTS.md`                                    |

Вложени ръководства също съществуват до кода, който описват: `open-sse/services/AGENTS.md` и `src/lib/db/AGENTS.md`.

### Манифести на пакети и инструментална верига Node

| Файл                       | Цел                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `package.json`             | npm манифест: скриптове, зависимости, `engines`, `workspaces`, публикуван `files`                       |
| `package-lock.json`        | Заключено дърво на зависимостите                                                                        |
| `pnpm-workspace.yaml`      | pnpm списък с работни пространства (`packages/*`, `open-sse`) и списък с разрешени собствени компилации |
| `.npmrc` / `.npmignore`    | npm конфигурация и изключения за публикуване                                                            |
| `.node-version` / `.nvmrc` | Пинове на версия на възел за мениджъри на версии                                                        |
| `flake.nix` / `flake.lock` | Nix dev shell и неговото заключване                                                                     |
| `Makefile`                 | `make` преки пътища, които делегират на npm скриптовете                                                 |

### TypeScript, Next.js и компилация на документи

| Файл                                      | Цел                                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Основна TypeScript конфигурация и псевдоними на пътя (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` парче                                                      |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (строг `noImplicitAny`) срез                    |
| `tsconfig.typecheck-api.json`             | Срез за проверка на типа на API-маршрут (`scripts/check/check-api-typecheck.mjs`)   |
| `tsconfig.typecheck-dashboard.json`       | Срез за проверка на типа на таблото (`npm run check:dashboard-typecheck`)           |
| `tsconfig.build.json`                     | Типова проверка на продукцията (`npm run typecheck:build`, `check:build-typecheck`) |
| `tsconfig.mitm.json`                      | конфигурация за изграждане на MITM използвана от `scripts/build/buildMitm.mjs`      |
| `next.config.mjs`                         | Next.js 16 конфигурация (самостоятелен изход, псевдоними на профил за изграждане)   |
| `source.config.ts`                        | Fumadocs `defineDocs` config: кои `docs/` секции се компилират в `/docs`            |
| `postcss.config.mjs`                      | PostCSS / Tailwind тръбопровод                                                      |

### Линт и форматиране

| Файл                                      | Цел                                                                                                               |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Основна ESLint плоска конфигурация (`npm run lint`, с `config/quality/eslint-suppressions.json`)                  |
| `eslint.complexity-ratchets.config.mjs`   | Самостоятелна конфигурация, използвана от тресчотките за сложност и когнитивна сложност в едно ESLint преминаване |
| `eslint.complexity.config.mjs`            | Самостоятелна конфигурация само с ядро `complexity` + `max-lines-per-function` (използвано от тестове)            |
| `prettier.config.mjs` / `.prettierignore` | Prettier правила и изключения                                                                                     |
| `.editorconfig`                           | Стандартни настройки на редактора (отстъп с 2 интервала)                                                          |
| `.markdownlint.json`                      | Консултативен маркдаун lint (`npm run lint:md`), файлове, които пропуска в `.markdownlint-cli2.jsonc`             |
| `.vale.ini`                               | Консултативна проза lint (`npm run lint:prose`), лексика в `.vale/`                                               |

### Тестове, оценка и покритие

| Файл                          | Цел                                                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest пакет: `npm run test:vitest:ui` (табло за управление `.tsx`, кукички, memory/skills тестове) |
| `vitest.mcp.config.ts`        | Нод Vitest пакет: `npm run test:vitest` (MCP сървър, autoCombo, комбо, API `.spec.ts`)                    |
| `vitest.quarantine.config.ts` | Изпълнява файловете под карантина, изброени в `config/quality/vitest-exclusions.json`                     |
| `vitest.e2e-live.config.ts`   | Vitest пакети за сървър на живо (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)     |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                             |
| `stryker.conf.mjs`            | Тестване на мутации на Stryker (`npm run test:mutation`; изчислява `tap.testFiles` от `mutate`)           |
| `stryker.disablebail.mjs`     | Вариант Stryker без гаранция, за измерване на излишък от тестове                                          |
| `promptfooconfig.yaml`        | promptfoo LLM пакет за сигурност                                                                          |
| `codecov.yml`                 | Настройки за покритие на корекция на Codecov                                                              |

### Docker и внедряване

| Файл                              | Цел                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Многоетапно изображение (`builder` → `runner-base` → `runner-web` / `runner-cli*`)    |
| `Dockerfile.bun`                  | Алтернативно изображение в Bun runtime (създадено от `docker-publish.yml`)            |
| `docker-compose.yml`              | Създаване по подразбиране с профили (база, уеб, cli, хост, памет, cliproxyapi, …)     |
| `docker-compose.prod.yml`         | Отделен екземпляр за производствена снимка на порт 20130                              |
| `docker-compose.selfhost.yml`     | Самостоятелен хост с обратна връзка с една команда (двойки с `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute говори с роден хост Ollama                                           |
| `.dockerignore`                   | Docker изключения от контекст на изграждане                                           |
| `fly.toml`                        | Конфигурация на приложението Fly.io (порт 20128, обем `/data` )                       |

### Ботове за сигурност, верига за доставки и хранилища

| Файл                                         | Цел                                                                                            |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks правила за тайно сканиране и списъци с разрешени                                      |
| `.trivyignore`                               | Потискане на приет риск за сканиране на изображение на контейнер                               |
| `.zizmor.yml`                                | zizmor GitHub Конфиг. сигурност-одит на действията                                             |
| `socket.yml`                                 | Конфигурация на приложението Socket.dev (пътят игнорира; не е CI порта)                        |
| `sonar-project.properties`                   | SonarQube/SonarCloud конфигурация на проект                                                    |
| `knip.json`                                  | Отрежете неизползваната конфигурация files/exports/deps (подава `npm run check:dead-code`)     |
| `.size-limit.json`                           | Бюджети с размер на пакет                                                                      |
| `.mergify.yml`                               | Конфигурация на Mergify merge-queue                                                            |
| `.coderabbit.yaml`                           | CodeRabbit преглед на конфигурацията                                                           |
| `.cbmignore`                                 | Списък за игнориране за кодовия индекс на codebase-memory-mcp                                  |
| `.gitignore` / `.gitattributes` / `.mailmap` | Правила за игнориране, завършвания на LF редове за скриптове, самоличности на канонични автори |

### Шаблони за среда, състояние и канали

| Файл                        | Цел                                                                               |
| --------------------------- | --------------------------------------------------------------------------------- |
| `.env.example`              | Шаблонът е копиран в `.env` при първото инсталиране; справочен списък на env vars |
| `.env.selfhost.example`     | Шаблон за `docker-compose.selfhost.yml`                                           |
| `.env.homolog.example`      | Шаблон за хомологационния бегач (`npm run homolog`)                               |
| `.env.devin-bridge.example` | Примерен env файл за настройка на Devin мост                                      |
| `.i18n-state.json`          | Състояние на инкрементален превод (изходни хешове за документ и локал)            |
| `news.json`                 | Локализирана емисия за съобщения (схема v2), прочетена от таблото за управление   |

---

## `src/` — Next.js приложение

Около 4550 проследени файла. Псевдоним на пътя `@/*` → `src/*`.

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

### `src/app/` — App рутер

| Пътека                                                              | Цел                                                                                                                                                                                                               |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Публична OpenAI-съвместима API: чат, завършвания, отговори, съобщения, вграждания, изображения, аудио, видеоклипове, музика, прекласиране, модериране, търсене, файлове, партиди, ws, модели, …                   |
| `app/api/v1beta/`                                                   | Крайни точки в стил Близнаци                                                                                                                                                                                      |
| `app/api/` (други папки)                                            | Маршрути за управление и администриране: доставчици, комбинации, настройки, ключове, използване, регистрационни файлове, mcp, a2a, acp, памет, умения, оценки, уебкукички, тунели, плъгини, радар, инструменти, … |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — виж [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                         |
| `app/api/tools/traffic-inspector/`                                  | Инспектор на трафика REST API — вижте [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                  |
| `app/(dashboard)/dashboard/`                                        | Една папка на раздел на таблото (доставчици, комбинации, регистрационни файлове, използване, разходи, кеш, компресия, памет, игрална площадка, инструменти за търсене, настройки, инструменти, …)                 |
| `app/(dashboard)/home/`                                             | Начален екран и неговите уиджети                                                                                                                                                                                  |
| `app/docs/`                                                         | Преглед на документи, изобразяващ секциите на Fumadocs, изброени в `source.config.ts`                                                                                                                             |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Основно оформление, коренно въвеждане (пренасочвания), PWA манифест, глобален CSS                                                                                                                                 |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Граници на грешки и резервни варианти                                                                                                                                                                             |

API маршрутите следват `Route → CORS → Zod validation → optional auth → policy → handler`; вижте [ARCHITECTURE.md](ARCHITECTURE.md) и [API_REFERENCE.md](../reference/API_REFERENCE.md).

Радарните екрани са видими по подразбиране. Синхронизирането на емисията започва след съгласие от екрана с радар или безплатни нива. Вижте [Активиране на радар](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — сървърни библиотеки

Приблизително 90 подпапки плюс около 90 модула от най-високо ниво. Основни групи:

| Площ                           | Папки / файлове                                                                                                     | Дълбоко гмуркане                                                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| База данни                     | `db/` — домейн модули, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                              | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Използване, квота и разходи    | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Доставчици и модели            | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth и идентификационни данни | `oauth/` (доставчици/, услуги/, помощни средства/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`        | `resolvePublicCred()` (документ на оператора, не се обслужва публично)                                                                         |
| Безопасност и управление       | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Функции на агента              | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Плъгини и услуги               | `plugins/`, `services/` (инсталатори и надзорник на вградени услуги)                                                | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Маршрутизиране и устойчивост   | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Проксита и работа в мрежа      | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, тунелни модули                                 | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Работни места и планиране      | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Наблюдаемост и експорт         | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI и IDE интеграция           | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Контекстни източници           | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Други функции                  | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Модули от най-високо ниво, които си струва да знаете:

| Файл                                                           | Цел                                                                                 |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Кеширане на отговор и идемпотентност                                                |
| `webhookDispatcher.ts`                                         | Подписана от HMAC доставка на webhook                                               |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Мениджъри на тунели                                                                 |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Проверки на изправността на фоновите идентификационни данни и верига за опресняване |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Дезинфектанти за отговор на поточно предаване                                       |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Жизнен цикъл на процеса                                                             |
| `*.stub.ts`                                                    | Мъничетата на профил на компилация, сменени с псевдоними в `next.config.mjs`        |

### `src/lib/db/` — база данни

| Пътека                | Цел                                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL журналиране)                                                                                 |
| `db/migrations/`      | Номерирани, идемпотентни `.sql` миграции (291 файла към момента на писане; `check-migration-numbering.mjs` пази номерирането) |
| `db/migrationRunner/` | Миграционен бегач                                                                                                             |
| `db/adapters/`        | SQLite драйверни адаптери (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                   |
| `db/repositories/`    | внедрявания на SQLite хранилище (комбинации, предварително зададени детски площадки, конфигурация за маршрутизиране)          |
| `db/<domain>.ts`      | Около 231 домейн модула (доставчици, комбинации, apiKeys, настройки, използване, …) — винаги ги импортира директно            |

### `src/domain/`, `src/server/`, `src/shared/`

| Пътека                                                         | Цел                                                                                                                                                                 |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Правилник                                                                                                                                                           |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Резервни решения, политика за блокиране, правила за разходите                                                                                                       |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Квота кеш и постоянство на моментна снимка                                                                                                                          |
| `domain/assessment/`                                           | Оценка на модела (оценител, категоризатор, самолечител)                                                                                                             |
| `server/authz/`                                                | Тръбопровод за оторизация и защита на маршрута (`routeGuard.ts`) — вижте [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS произход резолюция и CORS — вижте [CORS.md](../security/CORS.md)                                                                                      |
| `server/ws/`                                                   | WebSocket сървър на таблото за управление на живо                                                                                                                   |
| `shared/components/`                                           | Компоненти и адаптери на таблото за `packages/ui-kit` — вижте [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                                  |
| `shared/constants/`                                            | Каталог на доставчика (`providers.ts`), стратегии за маршрутизиране, CLI инструменти, карта с икони, списък за отказ на заглавка нагоре по веригата, …              |
| `shared/validation/`                                           | Zod схеми и помощници за валидиране                                                                                                                                 |
| `shared/utils/`                                                | Прекъсвач, удостоверяване на API-ключ, времеви изчаквания за извличане, флагове за функции, ...                                                                     |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Мидълуер за достъп до чат, мрежови помощници, клиентски услуги, React куки                                                                                          |

---

## `open-sse/` — работно пространство на стрийминг машина

npm workspace `@omniroute/open-sse` (около 2390 проследени файла). Той извършва обработката на заявките и изпълнението на доставчика. Преглед: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Пътека                                                                                         | Цел                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Комбинирани стратегии за маршрутизиране — вижте [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                           |
| `autoCombo/`                                                                                   | Автоматично комбо точкуване и пакети с режими                                                                                                                       |
| `accountFallback.ts` + `accountFallback/`                                                      | Време за охлаждане на връзката и заключване на модела — вижте [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                            |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Проследяване на ограничение на скоростта и анализ на заглавка                                                                                                       |
| `compression/`                                                                                 | Машини за компресия (`engines/`), пакети с правила (`rules/`), `eval/`, `harness/`, `riskGate/` — вижте [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Опресняване на токени, отчитане на използването, кеширане, ленти за приемане, пулове на сесии, Codex акаунти, помощници за маршрутизиране                           |
| `__tests__/`                                                                                   | Съвместно разположени Vitest пакети (събрани от конфигурациите на Vitest )                                                                                          |
| `AGENTS.md`                                                                                    | Ръководство на агента за тази папка                                                                                                                                 |

Образец: голям модул `X.ts` до папка `X/` означава, че модулът е бил разделен на по-малки файлове (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Пътека                | Цел                                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `server.ts`           | жизнен цикъл MCP сървър                                                                             |
| `httpTransport.ts`    | Поточно предаване HTTP и SSE                                                                        |
| `scopeEnforcement.ts` | Проверки на обхвата на всеки инструмент                                                             |
| `audit.ts`            | Одитно регистриране на извикване на инструмент                                                      |
| `schemas/`            | Дефиниции и обхват на инструменти                                                                   |
| `tools/`              | Реализации на инструменти (памет, умения, компресия, ...)                                           |
| `toolSearch/`         | Търсене на инструменти                                                                              |
| `README.md`           | Бележки за вътрешната архитектура; пълният каталог е в [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm работни пространства

| Пътека                   | Цел                                                                                                                                                                                                                                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: доставена моментна снимка на комплекта Keak CI UI, използван като източник. `UPSTREAM.md` закрепва ангажимента нагоре по веригата, `PATCHES.md` изброява локални кръпки. `src/` се синхронизира само от `scripts/dev/sync-ui-kit.sh` и се пази от `npm run check:ui-kit-snapshot`. Вижте [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: интерфейси и реализация на браузър-пул (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Посочен в `workspaces`; пулът на браузъра по време на изпълнение, използван от шлюза, живее в `open-sse/services/`                                                                            |

## `@omniroute/` — отделно публикувани пакети

Това не са npm работни пространства. Всеки има свой собствен `package.json` и заключващ файл; папката се изпраща в `omniroute` tarball (`files: ["@omniroute/"]`).

| Пътека                           | Цел                                                                                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode плъгин (откриване на модел, `/connect` auth); използван от `omniroute setup-opencode` — вижте [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode плъгин за v2 Promise API — вижте [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                              |
| `@omniroute/opencode-provider/`  | Генератор на статична конфигурация; маркиран като остарял в собствената си `package.json` в полза на `opencode-plugin`                          |

---

## `bin/` — CLI и ops скриптове

| Пътека                                                                      | Цел                                                                                                                              |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Основен запис в CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                              |
| `reset-password.mjs`                                                        | `omniroute-reset-password` двоичен файл                                                                                          |
| `mcp-server.mjs`                                                            | MCP stdio входна точка                                                                                                           |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Спомагателни входни точки на мост / MCP                                                                                          |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM resolve hook, който картографира псевдоними на tsconfig пътища за глобални инсталации                                        |
| `nodeRuntimeSupport.mjs`                                                    | Поддържана проверка на версията Node.js                                                                                          |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Скриптове за самостоятелно хостване за възстановяване на инциденти (споделяне на `_ops-common.sh`)                               |
| `cold-start-bench.sh`                                                       | Бенчмарк за студен старт — вижте [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                                     |
| `cli/commands/`                                                             | Един модул на CLI команда (около 100, включително `setup-*` интеграциите)                                                        |
| `cli/api-commands/`                                                         | Генерирано от `docs/openapi.yaml` от `npm run build:cli-api` — не редактирайте                                                   |
| `cli/locales/`                                                              | CLI каталози със съобщения (67 локализации)                                                                                      |
| `cli/tui/`, `cli/tui-components/`                                           | Терминал UI                                                                                                                      |
| `cli/tray/`                                                                 | Системна област и автоматично стартиране (Windows PowerShell бекенд, системна лента на macOS/Linux)                              |
| `cli/runtime/`                                                              | Естествена резолюция по време на изпълнение (`sqliteRuntime.mjs`, `magicBytes.mjs`), надзорник на процеси                        |
| `cli/*.mjs`                                                                 | Споделени помощници (аргументи, API клиент, директория на данни, криптиране, хранилище на доставчика, хранилище за настройки, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI вътрешни елементи и конвенции                                                                                                |

Вижте [CLI-TOOLS.md](../reference/CLI-TOOLS.md) и [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — настолно приложение

| Пътека                                                     | Цел                                                                                                                |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `main.js`                                                  | Electron основен процес (прозорец, вграден сървър, трей, актуализации)                                             |
| `preload.js`                                               | IPC мост, изложен на рендера                                                                                       |
| `lib/`                                                     | Жизнен цикъл на прозореца, готовност на сървъра, куче за наблюдение на здравето, предпочитания за отдалечен сървър |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Прозорец с подкана за отдалечен сървър                                                                             |
| `processTree.js`, `sqlite-inspection.js`                   | Помощници за почистване на дъщерен процес и проверка SQLite                                                        |
| `package.json` / `package-lock.json`                       | config-builder и зависимости Electron                                                                              |
| `assets/`                                                  | Икони на приложения и панел (`.ico`, `.icns`, `.png`)                                                              |
| `README.md`                                                | Вътрешни бележки — вижте [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                                          |

## `public/` — статични активи

| Пътека                                      | Цел                                                                                                                      |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `providers/`                                | Лого на доставчика, заредени по id (`/providers/<id>.svg`); произход в `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Икони за браузър и PWA                                                                                                   |
| `sw.js`                                     | Service worker — вижте [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                            |
| `openapi.yaml`                              | Копие на `docs/openapi.yaml` генерирано от `npm run gen:public-openapi`                                                  |
| `images/`, `sponsors/`, `deyin.svg`         | Диаграми на потока от нива, банер на спонсор, произведение на изкуството README                                          |

## `skills/` — Умения на агента

46 умения, по една папка със `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), плюс `skills/README.md`. `src/lib/agentSkills/catalog.ts` ги чете по време на изпълнение и ги излага чрез `/api/agent-skills`, MCP и A2A. Повечето манифести се генерират от `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` проверява за дрейф). Вижте [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — конструкция, врати и инструменти

Около 435 проследени файла. Новите скриптове отиват в една от подпапките, разрешени от `AGENTS.md`; еднократният код влиза в `scripts/ad-hoc/`.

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

Често използвани входни точки:

| Скрипт                                                              | Цел                                                                                                         |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` бегач                                                                           |
| `build/build-next-isolated.mjs`                                     | Създава Next.js след естествената проверка на зависимостта в `npm run build` и `npm run build:fast`         |
| `build/colocate-standalone.mjs`                                     | Групира самостоятелни работници, след като Next.js успее в `npm run build`                                  |
| `build/prepublish.ts`                                               | `npm run build:cli`: сглобява npm `dist/`                                                                   |
| `build/postinstall.mjs`                                             | npm `postinstall` кука                                                                                      |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                                |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (регенерира PROVIDER_REFERENCE.md)                                         |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (генерира `src/app/docs/lib/openapi.generated.ts`)                                     |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (огледала на документи)                                                                  |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                   |
| `release/aggregate-changelog.mjs`                                   | Сгъва `changelog.d/` фрагменти в `CHANGELOG.md`                                                             |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (врата за точност на документа)                                             |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (блокира проследяваните главни `_*` пътища)                               |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (метрична тресчотка срещу `config/quality/`)                                      |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                          |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                      |
| `dev/new-worktree.sh`                                               | Създава изолирано работно дърво за разработка — вижте [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Синхронизира `packages/ui-kit/src` към фиксиран ангажимент нагоре по веригата                               |

Инвентаризация и политики на вратата: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — версияна конфигурация и състояние на порта

| Пътека                                   | Цел                                                                                                                                    |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Поддържани локали (източник на броя на локалите) и тяхната схема                                                                       |
| `payloadRules.json`                      | Правила за полезен товар нагоре по веригата (`open-sse/services/payloadRules.ts`)                                                      |
| `cli-tools-manifest.json`                | Манифест на интегрируеми CLI инструменти (`bin/cli/cli-manifest.mjs`)                                                                  |
| `alibaba-free-tier-allowlist.json`       | Alibaba свободен списък с разрешени модели на ниво                                                                                     |
| `ci/toolchain.json`                      | CI toolchain версии                                                                                                                    |
| `quality/quality-baseline.json`          | Мултиметрична базова линия на тресчотка (покритие, предупреждения, дублиране, ...)                                                     |
| `quality/*-baseline.json`                | Замразени базови линии за отделни портове (сложност, дублиране, размер на файла, срезове за проверка на типа, откриване на тестове, …) |
| `quality/*-allowlist.json`               | Gate разрешени списъци (зависимости, лицензи, AI приписване, тестове за забравени братя, …)                                            |
| `quality/eslint-suppressions.json`       | Замразени ESLint потискания, прилагани от `npm run lint`                                                                               |
| `quality/gate-manifest.json`             | Манифестът на вратата е проверен от `scripts/quality/gate-manifest.mjs`                                                                |
| `quality/vitest-exclusions.json`         | Карантинен инвентар за `vitest.quarantine.config.ts`                                                                                   |
| `quality/release-acceptance.schema.json` | Схема за доказателство за освобождаване-приемане — вижте [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                  |
| `release/`                               | Съпоставяне на регистъра на промените и родния манифест на wreq-js, инвентаризация на лицензи и известия                               |

## `changelog.d/` — фрагменти от регистъра на промените

PR добавя един фрагмент вместо да редактира `CHANGELOG.md`: `features/`, `fixes/` или `maintenance/`, наречен `<PR-number>-<slug>.md`. При освобождаване `scripts/release/aggregate-changelog.mjs` ги сгъва в `CHANGELOG.md` и ги изтрива; `npm run check:changelog-integrity` ги валидира. Подробности в `changelog.d/README.md`.

---

## `docs/` — публична документация

Секциите, изброени в `source.config.ts` се компилират в сайта `/docs` (с изключение на няколко страници за сигурност само за оператор); `docs/meta.json` задава реда на страничната лента. Започнете от [README.md](../README.md).

| Пътека                    | Съдържание                                                                                                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`        | Бърз старт, самостоятелно хостване, доставчици, безплатни нива, Auto-Combo и ръководства за уеб-бисквитки                                                              |
| `guides/`                 | Ръководства за оператора и разработчиците: настройка, Docker, Electron, PWA, Termux, CLIs, i18n, отстраняване на неизправности, ръководство за потребителя             |
| `architecture/`           | Архитектура, препратка към кодова база, рецепти за модификация, authz, устойчивост, качествени порти, система за проектиране, тази карта                               |
| `reference/`              | API справка, променливи на средата, флагове на функции, CLI инструменти, безплатни нива, генерирана справка за доставчик, премахнати доставчици                        |
| `frameworks/`             | MCP, A2A, ACP, умения, памет, плъгини, облачни агенти, уебкукички, оценки, експортиране на регистрационни файлове, радар, игрална площадка, …                          |
| `routing/`                | Автоматично комбиниране, разсъждение replay/routing, споделяне на квота, стълба за абонамент, стриктна нулева цена, …                                                  |
| `security/`               | Парапети, дезинфекция на грешки, CORS, SSO, политика за излизане, нива на защита на маршрута, верига за доставки, …                                                    |
| `compression/`            | Ръководство за компресиране, двигатели, RTK, формат на правило, езикови пакети, редактиране на контекст                                                                |
| `ops/`                    | Поток на освобождаване, разклоняване, влак за сливане, внедряване (VM, Fly.io, Kubernetes), база данни, прокси сървъри, работни дървета, подробности за твърди правила |
| `providers/`              | Ръководства за всеки доставчик (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                   |
| `comparison/`             | OmniRoute в сравнение с алтернативите                                                                                                                                  |
| `integrations/`           | Бележки за интегриране (фал.ai роден, MarkItDown MCP); не е компилиран в `/docs`                                                                                       |
| `openapi.yaml`            | OpenAPI източник; захранва `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` и `bin/cli/api-commands/`                                                    |
| `diagrams/`               | Източници на русалки (`.mmd`), изобразени SVGs (`exported/`) и README SVGs от `scripts/docs/gen-readme-*`                                                              |
| `assets/`                 | Езиков флаг SVGs и други README активи                                                                                                                                 |
| `screenshots/`            | Екранни снимки, използвани от README и ръководствата                                                                                                                   |
| `i18n/`                   | Преведени огледала: една папка на локал (66) с основни документи и подмножество `docs/` ; произведени от `npm run i18n:run` — вижте [I18N.md](../guides/I18N.md)       |
| `*.md` от най-високо ниво | `README.md` (doc индекс), `DEVELOPER-ENVIRONMENT.md` и няколко самостоятелни бележки                                                                                   |

Ключови входни точки: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (генерирани от `npm run gen:provider-reference`).

---

## `tests/` — тестови пакети

Около 9670 проследени файла. Тестовите файлове принадлежат тук, а не в корена на проекта. Изключения: съвместно разположените `__tests__/` папки в `src/` и `open-sse/`, които Vitest конфигурациите събират.

| Пътека                                                 | Съдържание                                                                                                                                                                           | бегач                                                                                   |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Единични тестове (над 9000 файла): много на най-високо ниво, плюс папки на домейн (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Node test runner (`npm run test:unit`); `*.tsx` чрез `test:vitest:ui`                   |
| `tests/unit/serial/`                                   | Тестовете, чувствителни към процесора, се изпълняват с паралелност 1                                                                                                                 | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest пакети в дървото на единиците                                                                                                                                                 | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Многомодулни и DB интеграционни тестове; `combo-matrix/`, `combo-live/`, `services/`                                                                                                 | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + пакети на живо `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                              | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` срещу работещ екземпляр                                                                                                                                             | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Хомологационни пакети (`api/`, `ui/` със собствена Playwright конфигурация)                                                                                                          | `npm run homolog` — виж [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                       |
| `tests/load/`                                          | Зареждане и попълване на скриптове (k6)                                                                                                                                              | Нощен работен процес за устойчивост                                                     |
| `tests/_setup/`                                        | `--import` / файлове за настройка (директория с изолирани данни, защита на излизане, Vitest UI полифили)                                                                             | Заредени от бегачите                                                                    |
| `tests/_helpers/`, `tests/helpers/`                    | Споделени помощни средства за тестване (златни моментни снимки, сесия за управление, ...)                                                                                            | Внесено чрез тестове                                                                    |
| `tests/fixtures/`                                      | Данни за приспособления и приспособления за дъщерни процеси                                                                                                                          | Внесено чрез тестове                                                                    |
| `tests/snapshots/`                                     | Златни файлове за `tests/helpers/goldenSnapshot.ts`                                                                                                                                  | Внесено чрез тестове                                                                    |
| `tests/manual/`                                        | `.http` файлове за ръчни REST повиквания                                                                                                                                             | Наръчник                                                                                |
| `tests/security/`                                      | Скриптове за сигурност                                                                                                                                                               | Приспособления за ръчно/единично тестване                                               |
| `tests/types/`                                         | Договори на ниво тип                                                                                                                                                                 | —                                                                                       |

Пълна матрица: `CONTRIBUTING.md` → "Извършване на тестове" и [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Пътека                                             | Цел                                                                                                                          |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm диаграма (`Chart.yaml`, `values.yaml`, шаблони за внедряване, услуга, вход, PVC, секрет, configmap)                     |
| `deploy/kubernetes/base/`                          | Персонализирайте базата (пространство от имена, внедряване, услуга, PVC, configmap, мрежова политика, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Специфични за клъстер наслагвания (клас на съхранение, ресурси, сонди)                                                       |
| `deploy/kubernetes/components/`                    | Включване на Ingress за ingress-nginx или Traefik, всеки със своето правило за разрешаване NetworkPolicy                     |

Вижте [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — спомагателни изображения

| Пътека                              | Цел                                                                                                                           |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Безглаво изображение на браузър с CDP прокси за ChatGPT уеб изпълнителя — вижте [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin мостово изображение, съставяне на файл, подигравки и защита на мрежата                                                  |
| `docker/vnc-browser/`               | Chromium със VNC за интерактивни сесии на браузъра                                                                            |

Основното изображение е коренът `Dockerfile`; вижте [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — общностни рецепти (не се поддържат официално)

| Пътека                  | Цел                                                                                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman quadlets (контейнер, том, мрежа, Redis)                                                                                                       |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                  |
| `contrib/windows/`      | `.bat` стартери за стартиране от Windows каса                                                                                                        |
| `contrib/session-sync/` | README за разширение на браузъра за синхронизиране на сесии на трета страна — вижте [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Пътека                          | Цел                                                                        |
| ------------------------------- | -------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Плъгин за минимална команда — вижте [PLUGINS.md](../frameworks/PLUGINS.md) |
| `examples/plugins/`             | Примерни плъгини: langfuse, request-logger, theme-manager, welcome-banner  |
| `examples/quickstart/`          | Клиентски фрагменти: curl, Node.js (axios), PHP, Python                    |

---

## `.github/` — GitHub интеграция

| Пътека                                                       | Цел                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), сканирания за сигурност (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), планирани `nightly-*.yml` пакети, публикуване (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), работни процеси за освобождаване и поддръжка |
| `.github/actions/npm-ci-retry/`                              | Съставно действие: `npm ci` с кеш и повторен опит                                                                                                                                                                                                                                                  |
| `.github/actions/prepare-unit-storage/`                      | Съставно действие: освобождава дисково пространство на runner, след което инсталира зависимости                                                                                                                                                                                                    |
| `.github/ISSUE_TEMPLATE/`                                    | Формуляри за проблеми с грешки, функции и тестово покритие                                                                                                                                                                                                                                         |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Стандартен PR шаблон плюс bugfix/feature варианти                                                                                                                                                                                                                                                  |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Собственици на кодове, връзки за спонсорство, актуализации на зависимости                                                                                                                                                                                                                          |
| `.github/labels.yml`                                         | Дефиниции на етикети, приложени от `npm run labels:sync`                                                                                                                                                                                                                                           |
| `.github/copilot-instructions.md`                            | GitHub Copilot инструкции (повърхност на агент-инструкция)                                                                                                                                                                                                                                         |

CI карта на работата: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git куки

| Файл         | Цел                                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git identity check, lint-staged, gate manifest, docs sync, any-budget, type-scale ratchet, tracked-artifacts и ui-kit snapshot проверки |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` на съобщението за ангажиране                                                                   |
| `pre-push`   | Умишлено свети: PATH/npm проверка на разума, която излиза от 0                                                                          |

Времето за изпълнение на кука в `.husky/_/` се генерира при инсталиране и не се проследява.

---

## Съвети за навигация

- **Нов сътрудник?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Промяна на нещо обичайно** (доставчик, маршрут, DB модул, MCP инструмент, A2A умение)? Следвайте [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Добавяне на доставчик?** Първо проверете [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), след това кръстосана проверка [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Работите локално?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Внедряване?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Освобождаване?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Качествена порта не успя?** [QUALITY_GATES.md](QUALITY_GATES.md) и [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).
