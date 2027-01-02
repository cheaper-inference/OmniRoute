# Repository Map (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Шта где живи: сваки праћени директоријум највишег нивоа и основни фајл, са сврхом у једном реду.**
>
> Користите ову мапу да бисте се снашли у бази кодова, а затим пратите везе до наменских докумената. Број датотека долази од `git ls-files` и мења се са скоро сваким издањем. Третирајте их као редове величине.

## Дрво највишег нивоа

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

Локалне, генерисане или приватне путање (све занемарене, никада урезане, нису даље описане):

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

## Роот датотеке

Све праћене датотеке у корену спремишта (`git ls-files | grep -v /`), груписане по функцији.

### Пројектна документација

| Филе                     | сврха                                                                          |
| ------------------------ | ------------------------------------------------------------------------------ |
| `README.md`              | Одредишна страница: преглед функција, брзи почетак, методе инсталације         |
| `CHANGELOG.md`           | Дневник промена по издању (фрагменти из `changelog.d/` су пресавијени овде)    |
| `ROADMAP.md`             | Јавни путоказ                                                                  |
| `LICENSE`                | MIT лиценце                                                                    |
| `THIRD_PARTY_NOTICES.md` | Обавештења о пакету кода треће стране (на пример, врек-јс везе)                |
| `CONTRIBUTING.md`        | Водич за сараднике: подешавање, конвенционална урезивања, тест матрица, PR ток |
| `SECURITY.md`            | Политика пријављивања рањивости                                                |
| `CODE_OF_CONDUCT.md`     | Очекивања понашања у заједници                                                 |
| `llm.txt`                | Резиме пројекта у једноставном тексту за LLM пописиваче и помоћнике            |

### Инструкције за АИ помоћника

| Филе        | сврха                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------- |
| `AGENTS.md` | Једини извор истине за сваког AI асистента: конвенције, капије квалитета, строга правила |
| `CLAUDE.md` | Claude Code– специфичне делте; увози `AGENTS.md`                                         |
| `GEMINI.md` | Делте специфичне за Близанце; указује на `AGENTS.md`                                     |

Угнежђени водичи такође постоје поред кода који описују: `open-sse/services/AGENTS.md` и `src/lib/db/AGENTS.md`.

### Манифести пакета и ланац алата Ноде

| Филе                       | сврха                                                                                        |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `package.json`             | нпм манифест: скрипте, зависности, `engines`, `workspaces`, објављен `files`                 |
| `package-lock.json`        | Закључано стабло зависности                                                                  |
| `pnpm-workspace.yaml`      | пнпм листа радних простора (`packages/*`, `open-sse`) и листа дозвољених за изворну изградњу |
| `.npmrc` / `.npmignore`    | нпм конфигурацију и објављивање изузетака                                                    |
| `.node-version` / `.nvmrc` | Пинови верзије чвора за менаџере верзија                                                     |
| `flake.nix` / `flake.lock` | Ник дев схелл и њена брава                                                                   |
| `Makefile`                 | `make` пречице које делегирају нпм скрипте                                                   |

### TypeScript, Next.js и доцс буилд

| Филе                                      | сврха                                                                               |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Основна TypeScript конфигурација и алијаси путање (`@/*`, `@omniroute/open-sse`)    |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` слице                                                      |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (строги `noImplicitAny`) рез                    |
| `tsconfig.typecheck-api.json`             | Срез за проверу типа АПИ-руте (`scripts/check/check-api-typecheck.mjs`)             |
| `tsconfig.typecheck-dashboard.json`       | Исечак за проверу типа контролне табле (`npm run check:dashboard-typecheck`)        |
| `tsconfig.build.json`                     | Провера врсте производње (`npm run typecheck:build`, `check:build-typecheck`)       |
| `tsconfig.mitm.json`                      | MITM буилд конфигурацију коју користи `scripts/build/buildMitm.mjs`                 |
| `next.config.mjs`                         | конфигурација Next.js 16 (самостални излаз, псеудоними буилд-профила)               |
| `source.config.ts`                        | Фумадоцс `defineDocs` конфигурација: које `docs/` секције се компајлирају у `/docs` |
| `postcss.config.mjs`                      | PostCSS / Tailwind цевовод                                                          |

### Линт и форматирање

| Филе                                      | сврха                                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Главна ESLint равна конфигурација (`npm run lint`, са `config/quality/eslint-suppressions.json`)          |
| `eslint.complexity-ratchets.config.mjs`   | Самостална конфигурација коју користе системи сложености и когнитивне сложености у једном ESLint пролазу  |
| `eslint.complexity.config.mjs`            | Самостална конфигурација са само језгром `complexity` + `max-lines-per-function` (користи се у тестовима) |
| `prettier.config.mjs` / `.prettierignore` | Prettier правила и искључења                                                                              |
| `.editorconfig`                           | Подразумеване поставке уређивача (увлачење 2 размака)                                                     |
| `.markdownlint.json`                      | Саветодавни маркдовн линт (`npm run lint:md`), датотеке које прескаче у `.markdownlint-cli2.jsonc`        |
| `.vale.ini`                               | Саветодавни прозни линт (`npm run lint:prose`), речник у `.vale/`                                         |

### Тестови, евалуација и покривеност

| Филе                          | сврха                                                                                                 |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | јсдом Vitest пакет: `npm run test:vitest:ui` (контролна табла `.tsx`, куке, memory/skills тестови)    |
| `vitest.mcp.config.ts`        | Ноде Vitest пакет: `npm run test:vitest` (MCP сервер, autoCombo, цомбо, API `.spec.ts`)               |
| `vitest.quarantine.config.ts` | Покреће датотеке у карантину наведене у `config/quality/vitest-exclusions.json`                       |
| `vitest.e2e-live.config.ts`   | Vitest апартмани за ливе сервер (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                         |
| `stryker.conf.mjs`            | Стрикер тестирање мутације (`npm run test:mutation`; израчунава `tap.testFiles` из `mutate`)          |
| `stryker.disablebail.mjs`     | Стрикер варијанта без кауције, за мерење вишка теста                                                  |
| `promptfooconfig.yaml`        | промптфоо ЛЛМ-безбедносни пакет                                                                       |
| `codecov.yml`                 | Цодецов подешавања покривености закрпе                                                                |

### Docker и распоређивање

| Филе                              | сврха                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Вишестепена слика (`builder` → `runner-base` → `runner-web` / `runner-cli*`)                   |
| `Dockerfile.bun`                  | Алтернативна слика у Bun рунтиме-у (направио `docker-publish.yml`)                             |
| `docker-compose.yml`              | Подразумевано састављање са профилима (база, веб, цли, хост, меморија, цлипрокиапи,…)          |
| `docker-compose.prod.yml`         | Одвојена инстанца производног снимка на порту 20130                                            |
| `docker-compose.selfhost.yml`     | Самостални хост са повратном петљом са једном командом (упарује се са `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute разговара са Ollama изворним домаћином                                        |
| `.dockerignore`                   | Docker буилд-цонтект екцлусионс                                                                |
| `fly.toml`                        | Конфигурација апликације Фли.ио (порт 20128, волумен `/data` )                                 |

### Ботови за безбедност, ланац снабдевања и спремишта

| Филе                                         | сврха                                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | правила тајног скенирања гитлеакса и листе дозвољених                                 |
| `.trivyignore`                               | Супресије прихватљивог ризика за скенирање слике контејнера                           |
| `.zizmor.yml`                                | зизмор GitHub Ацтионс сецурити-аудит цонфиг                                           |
| `socket.yml`                                 | Конфигурација апликације Соцкет.дев (путања игнорише; није CI капија)                 |
| `sonar-project.properties`                   | конфигурација SonarQube/SonarCloud пројекта                                           |
| `knip.json`                                  | Книп неискоришћену files/exports/deps конфигурацију (феедс `npm run check:dead-code`) |
| `.size-limit.json`                           | Буџети величине пакета                                                                |
| `.mergify.yml`                               | Обједини конфигурацију реда за стапање                                                |
| `.coderabbit.yaml`                           | конфигурација за преглед CodeRabbit                                                   |
| `.cbmignore`                                 | Игнорирајте листу за индекс кода цодебасе-мемори-мцп                                  |
| `.gitignore` / `.gitattributes` / `.mailmap` | Занемарите правила, завршетке LF реда за скрипте, канонске идентитете аутора          |

### Шаблони окружења, стање и фидови

| Филе                        | сврха                                                                       |
| --------------------------- | --------------------------------------------------------------------------- |
| `.env.example`              | Шаблон је копиран у `.env` при првој инсталацији; референтна листа енв варс |
| `.env.selfhost.example`     | Шаблон за `docker-compose.selfhost.yml`                                     |
| `.env.homolog.example`      | Шаблон за хомологациони тркач (`npm run homolog`)                           |
| `.env.devin-bridge.example` | Пример енв датотеке за подешавање Devin моста                               |
| `.i18n-state.json`          | Инкрементално стање превода (изворни хешови по документу и локалитету)      |
| `news.json`                 | Локализовани фид најава (шема в2) чита контролна табла                      |

---

## `src/` — Next.js апликација

Око 4.550 праћених датотека. Псеудоним за путању `@/*` → `src/*`.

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

### `src/app/` — рутер за апликације

| Пут                                                                 | сврха                                                                                                                                                                                     |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Јавни API компатибилан са ОпенАИ: ћаскање, довршетак, одговори, поруке, уграђивање, слике, аудио, видео снимци, музика, преранжирање, модерације, претрага, датотеке, групе, вс, модели,… |
| `app/api/v1beta/`                                                   | Крајње тачке у стилу Близанаца                                                                                                                                                            |
| `app/api/` (друге фасцикле)                                         | Руте управљања и администрације: провајдери, комбинације, подешавања, кључеви, употреба, евиденција, мцп, а2а, ацп, меморија, вештине, евалс, веб-хукови, тунели, додаци, радари, алати,… |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — види [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                |
| `app/api/tools/traffic-inspector/`                                  | Саобраћајни инспектор REST API — види [TRAFFIC_INSPECTOR.мд](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                          |
| `app/(dashboard)/dashboard/`                                        | Једна фасцикла по одељку контролне табле (провајдери, комбинације, евиденције, употреба, трошкови, кеш меморија, компресија, меморија, игралиште, алати за претрагу, подешавања, алати,…) |
| `app/(dashboard)/home/`                                             | Почетни екран и његови виџети                                                                                                                                                             |
| `app/docs/`                                                         | Прегледач докумената који приказује Фумадоцс одељке наведене у `source.config.ts`                                                                                                         |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Роот изглед, роот унос (преусмеравања), PWA манифест, глобални CSS                                                                                                                        |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Границе грешака и резерве                                                                                                                                                                 |

API руте прате `Route → CORS → Zod validation → optional auth → policy → handler`; види [ARCHITECTURE.md](ARCHITECTURE.md) и [API_REFERENCE.мд](../reference/API_REFERENCE.md).

Радарски екрани су подразумевано видљиви. Синхронизација фида почиње након сагласности са екрана Радар или Фрее Тиерс. Погледајте [Активирање радара](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — серверске библиотеке

Отприлике 90 подфолдера плус око 90 модула највишег нивоа. Главне групе:

| Подручје                    | Фасцикле / датотеке                                                                                                 | Дубоко роњење                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| База података               | `db/` — модули домена, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                              | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.мд](../ops/DATABASE_GUIDE.md)                                            |
| Коришћење, квота и потрошња | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.мд](../routing/QUOTA_SHARE.md), [COST_TRACKING.мд](../guides/COST_TRACKING.md)                                                    |
| Провајдери и модели         | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth и акредитиве          | `oauth/` (провајдери/, услуге/, утилс/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                   | `resolvePublicCred()` (документ оператера, није јавно објављен)                                                                                |
| Безбедност и управљање      | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Карактеристике агента       | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.мд](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Додаци и услуге             | `plugins/`, `services/` (инсталатери уграђених услуга и супервизор)                                                 | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Рутирање и отпорност        | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.мд](RESILIENCE_GUIDE.md)                                                                                                     |
| Проксији и умрежавање       | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, тунелски модули                                | [PROXY_GUIDE.мд](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.мд](../ops/TUNNELS_GUIDE.md)                                                           |
| Послови и заказивање        | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Уочљивост и извоз           | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI и IDE интеграција       | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Извори контекста            | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.мд](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Остале карактеристике       | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.мд](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Модули највишег нивоа које вреди знати:

| Филе                                                           | сврха                                                                 |
| -------------------------------------------------------------- | --------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Кеширање одговора и идемпотенција                                     |
| `webhookDispatcher.ts`                                         | Испорука веб-хука са потписом ХМАЦ-а                                  |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Менаџери тунела                                                       |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Провере здравља акредитива у позадини и коло за освежавање            |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Дезинфекциона средства за стримовање одговора                         |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Животни циклус процеса                                                |
| `*.stub.ts`                                                    | Стубови профила за изградњу замењени псеудонимима у `next.config.mjs` |

### `src/lib/db/` — база података

| Пут                   | сврха                                                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` синглетон (WAL дневник)                                                                              |
| `db/migrations/`      | Нумерисане, идемпотентне `.sql` миграције (291 фајл у време писања; `check-migration-numbering.mjs` чувари нумерисање) |
| `db/migrationRunner/` | Миграциони тркач                                                                                                       |
| `db/adapters/`        | SQLite драјвер адаптери (better-sqlite3, ноде:склите, бун:склите, sql.js)                                              |
| `db/repositories/`    | имплементације SQLite спремишта (комбо, унапред подешена игралишта, конфигурација рутирања)                            |
| `db/<domain>.ts`      | Око 231 модула домена (провајдери, комбинације, apiKeys, подешавања, употреба,…) — их увек увози директно              |

### `src/domain/`, `src/server/`, `src/shared/`

| Пут                                                            | сврха                                                                                                                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Мотор политике                                                                                                                                           |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Резервне одлуке, политика закључавања, правила о трошковима                                                                                              |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Квота кеш меморије и постојаност снимака                                                                                                                 |
| `domain/assessment/`                                           | Процена модела (процењивач, категоризатор, самоисцелитељ)                                                                                                |
| `server/authz/`                                                | Ауторизација цевовода и заштита руте (`routeGuard.ts`) — види [AUTHZ_GUIDE.мд](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.мд](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS оригин резолуција и CORS — види [CORS.md](../security/CORS.md)                                                                             |
| `server/ws/`                                                   | Жива контролна табла WebSocket сервер                                                                                                                    |
| `shared/components/`                                           | Компоненте контролне табле и адаптери преко `packages/ui-kit` — погледајте [DESIGN_SYSTEM.мд](DESIGN_SYSTEM.md)                                          |
| `shared/constants/`                                            | Каталог провајдера (`providers.ts`), стратегије рутирања, CLI алати, мапа икона, упстреам заглавља денилист,…                                            |
| `shared/validation/`                                           | Zod шеме и помоћници за валидацију                                                                                                                       |
| `shared/utils/`                                                | Прекидач, АПИ кључ аутх, временска ограничења преузимања, заставице функција,…                                                                           |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Међуопрема за приступ ћаскању, мрежни помоћници, клијентске услуге, React куке                                                                           |

---

## `open-sse/` — стреаминг енгине радни простор

нпм радни простор `@omniroute/open-sse` (око 2.390 праћених датотека). Он обавља обраду захтева и извршавање провајдера. Преглед: [OPEN_SSE_ARCHITECTURE.мд](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Пут                                                                                            | Сврха                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Комбиноване стратегије рутирања — види [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                       |
| `autoCombo/`                                                                                   | Ауто-Цомбо бодовање и пакети режима                                                                                                                                    |
| `accountFallback.ts` + `accountFallback/`                                                      | Хлађење везе и закључавање модела — види [RESILIENCE_GUIDE.мд](RESILIENCE_GUIDE.md)                                                                                    |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Праћење ограничења брзине и рашчлањивање заглавља                                                                                                                      |
| `compression/`                                                                                 | Компресијски мотори (`engines/`), пакети правила (`rules/`), `eval/`, `harness/`, `riskGate/` — погледајте [COMPRESSION_GUIDE.мд](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Освежавање токена, обрачун употребе, кеширање, приступне траке, скупови сесија, Codex налози, помоћници за рутирање                                                    |
| `__tests__/`                                                                                   | Колоцирани Vitest апартмани (сакупљени у Vitest конфигурацијама)                                                                                                       |
| `AGENTS.md`                                                                                    | Водич за агенте за ову фасциклу                                                                                                                                        |

Узорак: велики модул `X.ts` поред фасцикле `X/` значи да је модул подељен на мање датотеке (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Пут                   | Сврха                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `server.ts`           | животни циклус MCP сервера                                                                     |
| `httpTransport.ts`    | Стреамабле HTTP и SSE транспорти                                                               |
| `scopeEnforcement.ts` | Провере опсега по алату                                                                        |
| `audit.ts`            | Евидентирање ревизије позива на алат                                                           |
| `schemas/`            | Дефиниције алата и опсег                                                                       |
| `tools/`              | Имплементације алата (памћење, вештине, компресија,…)                                          |
| `toolSearch/`         | Претрага алата                                                                                 |
| `README.md`           | Напомене о интерној архитектури; цео каталог је у [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — нпм радни простори

| Пут                      | Сврха                                                                                                                                                                                                                                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: испоручени снимак комплета Кеак CI UI, који се користи као извор. `UPSTREAM.md` прикачује упстреам урезивање, `PATCHES.md` наводи локалне закрпе. `src/` синхронизује само `scripts/dev/sync-ui-kit.sh` и чува га `npm run check:ui-kit-snapshot`. Види [DESIGN_SYSTEM.мд](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: интерфејси претраживача и имплементација (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Листед ин `workspaces`; рунтиме претраживач претраживач који користи гатеваи живи у `open-sse/services/`                                                   |

## `@omniroute/` — засебно објављени пакети

Ово нису нпм радни простори. Сваки има свој `package.json` и лоцкфиле; фасцикла се испоручује у `omniroute` тарбалл-у (`files: ["@omniroute/"]`).

| Пут                              | Сврха                                                                                                                                    |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode додатак (откривање модела, `/connect` аутх); користи `omniroute setup-opencode` — види [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode додатак за в2 Промисе API — види [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                       |
| `@omniroute/opencode-provider/`  | Генератор статичке конфигурације; означен као застарео у сопственом `package.json` у корист `opencode-plugin`                            |

---

## `bin/` — CLI и опс скрипте

| Пут                                                                         | Сврха                                                                                                                   |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Главни CLI унос (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                         |
| `reset-password.mjs`                                                        | `omniroute-reset-password` бинари                                                                                       |
| `mcp-server.mjs`                                                            | MCP стдио улазна тачка                                                                                                  |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Помоћни мост / MCP улазне тачке                                                                                         |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM ресолве кука која мапира псеудониме путање тсцонфиг за глобалне инсталације                                         |
| `nodeRuntimeSupport.mjs`                                                    | Подржана провера верзије Node.js                                                                                        |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Скрипте за опоравак од инцидената које сами хостују (дели `_ops-common.sh`)                                             |
| `cold-start-bench.sh`                                                       | Бенцхмарк хладног старта — види [PERF_BASELINE.мд](../ops/PERF_BASELINE.md)                                             |
| `cli/commands/`                                                             | Један модул по CLI команди (око 100, укључујући `setup-*` интеграције)                                                  |
| `cli/api-commands/`                                                         | Генерисано из `docs/openapi.yaml` од стране `npm run build:cli-api` — не уређуј                                         |
| `cli/locales/`                                                              | CLI каталози порука (67 језика)                                                                                         |
| `cli/tui/`, `cli/tui-components/`                                           | Терминал UI                                                                                                             |
| `cli/tray/`                                                                 | Системска трака и аутоматско покретање (Windows PowerShell бацкенд, системска трака на macOS/Linux)                     |
| `cli/runtime/`                                                              | Нативна резолуција времена извршавања (`sqliteRuntime.mjs`, `magicBytes.mjs`), супервизор процеса                       |
| `cli/*.mjs`                                                                 | Дељени помоћници (аргс, API клијент, директоријум података, енкрипција, продавница провајдера, продавница подешавања,…) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI интерни елементи и конвенције                                                                                       |

Види [CLI-TOOLS.md](../reference/CLI-TOOLS.md) и [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — десктоп апликација

| Пут                                                        | Сврха                                                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `main.js`                                                  | Electron главни процес (прозор, уграђени сервер, трака, ажурирања)                       |
| `preload.js`                                               | IPC мост изложен рендереру                                                               |
| `lib/`                                                     | Животни циклус прозора, спремност сервера, надзор здравља, преференције удаљеног сервера |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Прозор са одзивом удаљеног сервера                                                       |
| `processTree.js`, `sqlite-inspection.js`                   | Помагачи за чишћење дечјих процеса и SQLite инспекцију                                   |
| `package.json` / `package-lock.json`                       | елецтрон-буилдер цонфиг и Electron зависности                                            |
| `assets/`                                                  | Иконе апликација и траке (`.ico`, `.icns`, `.png`)                                       |
| `README.md`                                                | Унутрашње белешке — види [ELECTRON_GUIDE.мд](../guides/ELECTRON_GUIDE.md)                |

## `public/` — статичка средства

| Пут                                         | Сврха                                                                                                                      |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Логотипи провајдера учитани ид (`/providers/<id>.svg`); провенијенција у `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Иконе претраживача и PWA                                                                                                   |
| `sw.js`                                     | Сервисни радник — види [PWA_GUIDE.мд](../guides/PWA_GUIDE.md)                                                              |
| `openapi.yaml`                              | Копија `docs/openapi.yaml` коју генерише `npm run gen:public-openapi`                                                      |
| `images/`, `sponsors/`, `deyin.svg`         | Дијаграми низа, спонзорски банер, README уметничка дела                                                                    |

## `skills/` — Вештине агента

46 вештина, по једна фасцикла са `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), плус `skills/README.md`. `src/lib/agentSkills/catalog.ts` их чита током извршавања и излаже их преко `/api/agent-skills`, MCP и A2A. Већина манифеста је генерисана помоћу `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` проверава одступање). Види [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — градња, капије и алати

Око 435 праћених фајлова. Нове скрипте иду у једну од поддиректорија које `AGENTS.md` дозвољава; једнократни код иде у `scripts/ad-hoc/`.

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

Често коришћене улазне тачке:

| Скрипта                                                             | Сврха                                                                                        |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` тркач                                                            |
| `build/build-next-isolated.mjs`                                     | Гради Next.js након изворне провере зависности у `npm run build` и `npm run build:fast`      |
| `build/colocate-standalone.mjs`                                     | Групује самосталне раднике након што Next.js успе у `npm run build`                          |
| `build/prepublish.ts`                                               | `npm run build:cli`: саставља нпм `dist/`                                                    |
| `build/postinstall.mjs`                                             | нпм `postinstall` кука                                                                       |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                 |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (регенерише PROVIDER_REFERENCE.мд)                          |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (генерира `src/app/docs/lib/openapi.generated.ts`)                      |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (огледала докумената)                                                     |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                    |
| `release/aggregate-changelog.mjs`                                   | Преклапа `changelog.d/` фрагменте у `CHANGELOG.md`                                           |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (капија тачности документа)                                  |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (блокира праћене роот `_*` путање)                         |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (метричка чегрта против `config/quality/`)                         |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                           |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                       |
| `dev/new-worktree.sh`                                               | Креира изоловано стабло развоја — види [WORKTREE_ISOLATION.мд](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Синхронизује `packages/ui-kit/src` са закаченим узводним урезивањем                          |

Инвентар и политике капије: [QUALITY_GATES.мд](QUALITY_GATES.md).

## `config/` — верзионисана конфигурација и стање капије

| Пут                                      | Сврха                                                                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Подржани локалитети (извор броја језика) и њихова шема                                                                                |
| `payloadRules.json`                      | Правила упстреам корисног оптерећења (`open-sse/services/payloadRules.ts`)                                                            |
| `cli-tools-manifest.json`                | Манифест интеграбилних CLI алата (`bin/cli/cli-manifest.mjs`)                                                                         |
| `alibaba-free-tier-allowlist.json`       | Alibaba листа дозвољених модела слободног нивоа                                                                                       |
| `ci/toolchain.json`                      | CI тоолцхаин верзије                                                                                                                  |
| `quality/quality-baseline.json`          | Мултиметричка основна линија (покриће, упозорења, дуплирање,…)                                                                        |
| `quality/*-baseline.json`                | Замрзнуте основне линије за појединачне капије (сложеност, дуплирање, величина датотеке, делови за проверу типа, откривање тестова,…) |
| `quality/*-allowlist.json`               | Листе дозвољених излаза (зависности, лиценце, AI атрибуција, заборављени тестови,…)                                                   |
| `quality/eslint-suppressions.json`       | Замрзнуте ESLint потискивања које примењује `npm run lint`                                                                            |
| `quality/gate-manifest.json`             | `scripts/quality/gate-manifest.mjs` је проверио манифест капије                                                                       |
| `quality/vitest-exclusions.json`         | Карантински инвентар за `vitest.quarantine.config.ts`                                                                                 |
| `quality/release-acceptance.schema.json` | Шема доказа о ослобађању и прихватању — види [QUALITY_EVIDENCE_CONTRACT.мд](QUALITY_EVIDENCE_CONTRACT.md)                             |
| `release/`                               | Усклађивање дневника промена и изворни манифест врек-јс, инвентар лиценце и обавештења                                                |

## `changelog.d/` — фрагменти дневника измена

PR додаје један фрагмент уместо да уређује `CHANGELOG.md`: `features/`, `fixes/` или `maintenance/`, под називом `<PR-number>-<slug>.md`. У време ослобађања `scripts/release/aggregate-changelog.mjs` их савија у `CHANGELOG.md` и брише их; `npm run check:changelog-integrity` их потврђује. Детаљи у `changelog.d/README.md`.

---

## `docs/` — јавна документација

Одељци наведени у `source.config.ts` компајлирају се на `/docs` сајт (са изузетим неколико безбедносних страница само за оператере); `docs/meta.json` поставља редослед бочне траке. Почните од [README.md](../README.md).

| Пут                   | Садржај                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`    | Брзи почетак, само-хост, провајдери, бесплатни нивои, Ауто-Цомбо и водичи за веб-колачиће                                                                     |
| `guides/`             | Водичи за оператере и програмере: подешавање, Docker, Electron, PWA, Термук, CLIs, и18н, решавање проблема, упутство за употребу                              |
| `architecture/`       | Архитектура, референце кодне базе, рецепти за модификацију, аутхз, отпорност, капије квалитета, систем дизајна, ова мапа                                      |
| `reference/`          | API референца, варијабле окружења, ознаке функција, CLI алати, бесплатни нивои, генерисана референца провајдера, уклоњени провајдери                          |
| `frameworks/`         | MCP, A2A, ACP, вештине, меморија, додаци, агенти у облаку, веб хоокови, евалс, извоз дневника, радар, игралиште,…                                             |
| `routing/`            | Аутоматско комбиновање, replay/routing образложења, удео квота, лествица претплате, строга нулта цена,…                                                       |
| `security/`           | Заштитне ограде, уклањање грешака, CORS, SSO, излазна политика, нивои заштите руте, ланац снабдевања,…                                                        |
| `compression/`        | Водич за компресију, машине, RTK, формат правила, језички пакети, уређивање контекста                                                                         |
| `ops/`                | Ток издања, гранање, обједињавање, примена (VM, Фли.ио, Кубернетес), база података, проксији, стабла рада, детаљи чврстих правила                             |
| `providers/`          | Водичи по добављачима (Цлауде Цоде, ChatGPT Веб, Cursor, GitHub Copilot, …)                                                                                   |
| `comparison/`         | OmniRoute у поређењу са алтернативама                                                                                                                         |
| `integrations/`       | Белешке о интеграцији (фал.аи нативе, MarkItDown MCP); није компајлиран у `/docs`                                                                             |
| `openapi.yaml`        | OpenAPI соурце; храни `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` и `bin/cli/api-commands/`                                                |
| `diagrams/`           | Извори сирене (`.mmd`), приказани SVGs (`exported/`) и README SVGs из `scripts/docs/gen-readme-*`                                                             |
| `assets/`             | Језик-застава SVGs и друга README средства                                                                                                                    |
| `screenshots/`        | Снимци екрана које користе README и водичи                                                                                                                    |
| `i18n/`               | Преведена огледала: један фолдер по локалу (66) са основним документима и `docs/` подскупом; производи `npm run i18n:run` — види [I18N.md](../guides/I18N.md) |
| `*.md` највишег нивоа | `README.md` (доц индекс), `DEVELOPER-ENVIRONMENT.md` и неколико самосталних белешки                                                                           |

Кључне улазне тачке: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.мд](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.мд](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.мд](../reference/PROVIDER_REFERENCE.md) (генерисано помоћу `npm run gen:provider-reference`).

---

## `tests/` — тест пакети

Око 9.670 праћених датотека. Тестне датотеке припадају овде, а не у корену пројекта. Изузеци: `__tests__/` фасцикле које се налазе заједно у `src/` и `open-sse/` које прикупљају Vitest конфигурације.

| Пут                                                    | Садржај                                                                                                                                                                                    | Руннер                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Јединични тестови (преко 9.000 датотека): многи на највишем нивоу, плус фасцикле домена (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Ноде тест руннер (`npm run test:unit`); `*.tsx` преко `test:vitest:ui`                  |
| `tests/unit/serial/`                                   | Тестови осетљиви на ЦПУ се покрећу уз истовременост 1                                                                                                                                      | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest апартмани унутар стабла јединица                                                                                                                                                    | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Мулти-модул и DB интеграцијски тестови; `combo-matrix/`, `combo-live/`, `services/`                                                                                                        | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + ливе суите `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                        | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` против покренуте инстанце                                                                                                                                                 | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Хомологациони пакети (`api/`, `ui/` са сопственом Playwright конфигурацијом)                                                                                                               | `npm run homolog` — види [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                      |
| `tests/load/`                                          | Учитај и потопи скрипте (к6)                                                                                                                                                               | Ноћни радни ток отпорности                                                              |
| `tests/_setup/`                                        | `--import` / сетуп датотеке (изоловани директоријум података, излазни чувар, Vitest UI полифили)                                                                                           | Оптерећени од стране тркача                                                             |
| `tests/_helpers/`, `tests/helpers/`                    | Заједнички тестови помагачи (златни снимци, сесија управљања,…)                                                                                                                            | Увезено тестовима                                                                       |
| `tests/fixtures/`                                      | Подаци о уређајима и уређаји за подређене процесе                                                                                                                                          | Увезено тестовима                                                                       |
| `tests/snapshots/`                                     | Златне датотеке за `tests/helpers/goldenSnapshot.ts`                                                                                                                                       | Увезено тестовима                                                                       |
| `tests/manual/`                                        | `.http` датотеке за ручне REST позиве                                                                                                                                                      | Мануал                                                                                  |
| `tests/security/`                                      | Скрипте безбедносне љуске                                                                                                                                                                  | Приручници / уређаји за тестирање јединица                                              |
| `tests/types/`                                         | Уговори на нивоу типа                                                                                                                                                                      | —                                                                                       |

Пуна матрица: `CONTRIBUTING.md` → "Тестови у раду" и [COVERAGE_PLAN.мд](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Кубернетес

| Пут                                                | сврха                                                                                                              |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `deploy/helm/omniroute/`                           | Хелм графикон (`Chart.yaml`, `values.yaml`, шаблони за примену, сервис, улаз, PVC, тајна, цонфигмап)               |
| `deploy/kubernetes/base/`                          | Прилагодите базу (именски простор, имплементација, услуга, PVC, цонфигмап, мрежна политика, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Прекривачи специфични за кластер (класа складиштења, ресурси, сонде)                                               |
| `deploy/kubernetes/components/`                    | Омогућите Ингресс за ингресс-нгинк или Траефик, сваки са својим NetworkPolicy дозвољеним правилом                  |

Види [KUBERNETES_DEPLOYMENT_GUIDE.мд](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — помоћне слике

| Пут                                 | Сврха                                                                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Слика претраживача без главе са CDP проки за ChatGPT Веб екецутор — види [CHATGPT_WEB.мд](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin бридге слика, компонујте фајл, моцкс и мрежни чувар                                                              |
| `docker/vnc-browser/`               | Цхромиум са VNC за интерактивне сесије прегледача                                                                      |

Главна слика је корен `Dockerfile`; види [DOCKER_GUIDE.мд](../guides/DOCKER_GUIDE.md).

## `contrib/` — рецепти заједнице (нису званично подржани)

| Пут                     | Сврха                                                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Подман квадлети (контејнер, волумен, мрежа, Redis)                                                                                                 |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                |
| `contrib/windows/`      | `.bat` покретачи за покретање са Windows касе                                                                                                      |
| `contrib/session-sync/` | README за проширење прегледача за синхронизацију сесије треће стране — погледајте [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Пут                             | Сврха                                                                     |
| ------------------------------- | ------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Минимални командни додатак — види [PLUGINS.md](../frameworks/PLUGINS.md)  |
| `examples/plugins/`             | Примери додатака: лангфусе, рекуест-логгер, тхеме-манагер, велцоме-баннер |
| `examples/quickstart/`          | Исечци клијента: цурл, Node.js (акиос), PHP, Питхон                       |

---

## `.github/` — GitHub интеграција

| Пут                                                          | Сврха                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), безбедносна скенирања (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), заказани `nightly-*.yml` пакети, објављивање (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), издавање и одржавање |
| `.github/actions/npm-ci-retry/`                              | Композитна радња: `npm ci` са кешом и покушај поново                                                                                                                                                                                                                    |
| `.github/actions/prepare-unit-storage/`                      | Композитна радња: ослобађа простор на диску покретача, а затим инсталира зависности                                                                                                                                                                                     |
| `.github/ISSUE_TEMPLATE/`                                    | Обрасци проблема са грешком, карактеристикама и покривеношћу теста                                                                                                                                                                                                      |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Подразумевани PR шаблон плус bugfix/feature варијанте                                                                                                                                                                                                                   |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Власници кодова, спонзорске везе, ажурирања зависности                                                                                                                                                                                                                  |
| `.github/labels.yml`                                         | Дефиниције ознака које примењује `npm run labels:sync`                                                                                                                                                                                                                  |
| `.github/copilot-instructions.md`                            | GitHub Copilot инструкције (површина инструкција агента)                                                                                                                                                                                                                |

CI мапа послова: [QUALITY_GATES.мд](QUALITY_GATES.md).

## `.husky/` — гит хоокс

| Филе         | Сврха                                                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Гит провера идентитета, уоквирени линт, манифест капије, синхронизација докумената, било који буџет, мерача типа, праћени артефакти и провере снимака уи-кита |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` на поруци урезивања                                                                                                  |
| `pre-push`   | Намерно светло: PATH/npm провера исправности која излази из 0                                                                                                 |

Време извођења куке у `.husky/_/` се генерише приликом инсталације и не прати се.

---

## Савети за навигацију

- **Нови сарадник?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.мд](CODEBASE_DOCUMENTATION.md).
- **Промена нечег уобичајеног** (провајдер, рута, DB модул, MCP алат, A2A вештина)? Пратите [MODIFICATION_SCENARIOS.мд](MODIFICATION_SCENARIOS.md).
- **Додавање провајдера?** Прво проверите [REMOVED_PROVIDERS.мд](../reference/REMOVED_PROVIDERS.md), а затим унакрсно проверите [PROVIDER_REFERENCE.мд](../reference/PROVIDER_REFERENCE.md).
- **Трчање локално?** [SETUP_GUIDE.мд](../guides/SETUP_GUIDE.md).
- **Распоређивање?** [DOCKER_GUIDE.мд](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.мд](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.мд](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.мд](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.мд](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Ослобађање?** [RELEASE_CHECKLIST.мд](../ops/RELEASE_CHECKLIST.md).
- **Квалитетна капија није успела?** [QUALITY_GATES.мд](QUALITY_GATES.md) и [QUALITY_GATE_PLAYBOOK.мд](../ops/QUALITY_GATE_PLAYBOOK.md).
