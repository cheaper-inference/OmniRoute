# Repository Map (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **어디에 사는지: 한 줄 목적으로 추적되는 모든 최상위 디렉터리 및 루트 파일.**
>
> 이 지도를 사용하여 코드베이스를 탐색한 다음 전용 문서 링크를 따라가세요. 파일 수는 `git ls-files` 에서 가져오며 거의 모든 릴리스마다 변경됩니다. 그것들을 규모의 순서로 취급하십시오.

## 최상위 트리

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

로컬, 생성 또는 개인 경로(모두 gitignored, 커밋되지 않음, 추가 설명 없음):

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

## 루트 파일

기능별로 그룹화된 저장소 루트(`git ls-files | grep -v /`)의 모든 추적 파일입니다.

### 프로젝트 문서

| 파일                     | 목적                                                           |
| ------------------------ | -------------------------------------------------------------- |
| `README.md`              | 랜딩 페이지: 기능 개요, 빠른 시작, 설치 방법                   |
| `CHANGELOG.md`           | 릴리스별 변경 로그( `changelog.d/` 의 조각이 여기에 접혀 있음) |
| `ROADMAP.md`             | 공개 로드맵                                                    |
| `LICENSE`                | MIT 라이센스                                                   |
| `THIRD_PARTY_NOTICES.md` | 번들로 제공되는 타사 코드(예: wreq-js 바인딩)에 대한 알림      |
| `CONTRIBUTING.md`        | 기여자 가이드: 설정, 기존 커밋, 테스트 매트릭스, PR 흐름       |
| `SECURITY.md`            | 취약점 보고 정책                                               |
| `CODE_OF_CONDUCT.md`     | 커뮤니티 행동 기대치                                           |
| `llm.txt`                | LLM 크롤러 및 보조자를 위한 일반 텍스트 프로젝트 요약          |

### AI 보조 지침

| 파일        | 목적                                                                     |
| ----------- | ------------------------------------------------------------------------ |
| `AGENTS.md` | 모든 AI 어시스턴트를 위한 단일 정보 소스: 규칙, 품질 게이트, 엄격한 규칙 |
| `CLAUDE.md` | Claude Code 관련 델타; 수입 `AGENTS.md`                                  |
| `GEMINI.md` | 쌍둥이자리 특정 델타; 다시 `AGENTS.md` 를 가리킨다                       |

설명하는 코드 옆에는 중첩된 가이드 `open-sse/services/AGENTS.md` 및 `src/lib/db/AGENTS.md` 도 있습니다.

### 패키지 매니페스트 및 노드 도구 모음

| 파일                       | 목적                                                                      |
| -------------------------- | ------------------------------------------------------------------------- |
| `package.json`             | npm 매니페스트: 스크립트, 종속성, `engines`, `workspaces`, 게시된 `files` |
| `package-lock.json`        | 잠긴 종속성 트리                                                          |
| `pnpm-workspace.yaml`      | pnpm 작업공간 목록(`packages/*`, `open-sse`) 및 기본 빌드 허용 목록       |
| `.npmrc` / `.npmignore`    | npm 구성 및 게시 제외                                                     |
| `.node-version` / `.nvmrc` | 버전 관리자를 위한 노드 버전 핀                                           |
| `flake.nix` / `flake.lock` | Nix 개발 셸 및 잠금                                                       |
| `Makefile`                 | npm 스크립트에 위임하는 `make` 단축키                                     |

### TypeScript, Next.js 및 문서 빌드

| 파일                                      | 목적                                                                    |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| `tsconfig.json`                           | 기본 TypeScript 구성 및 경로 별칭(`@/*`, `@omniroute/open-sse`)         |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` 슬라이스                                       |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (엄격한 `noImplicitAny`) 슬라이스   |
| `tsconfig.typecheck-api.json`             | API 경로 유형 검사 슬라이스(`scripts/check/check-api-typecheck.mjs`)    |
| `tsconfig.typecheck-dashboard.json`       | 대시보드 유형 검사 슬라이스(`npm run check:dashboard-typecheck`)        |
| `tsconfig.build.json`                     | 생산 유형 확인(`npm run typecheck:build`, `check:build-typecheck`)      |
| `tsconfig.mitm.json`                      | `scripts/build/buildMitm.mjs` 에서 사용하는 MITM 빌드 구성              |
| `next.config.mjs`                         | Next.js 16 구성(독립형 출력, 빌드 프로필 별칭)                          |
| `source.config.ts`                        | Fumadocs `defineDocs` 구성: 어떤 `docs/` 섹션이 `/docs` 로 컴파일되는지 |
| `postcss.config.mjs`                      | PostCSS / Tailwind 파이프라인                                           |

### 린트 및 서식 지정

| 파일                                      | 목적                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | 기본 ESLint 플랫 구성(`npm run lint`, `config/quality/eslint-suppressions.json` 포함) |
| `eslint.complexity-ratchets.config.mjs`   | 하나의 ESLint 패스에서 복잡성 및 인지 복잡성 래칫이 사용하는 독립형 구성              |
| `eslint.complexity.config.mjs`            | 코어 `complexity` + `max-lines-per-function` 만 있는 독립형 구성(테스트에 사용됨)     |
| `prettier.config.mjs` / `.prettierignore` | Prettier 규칙 및 제외                                                                 |
| `.editorconfig`                           | 편집기 기본값(공백 2칸 들여쓰기)                                                      |
| `.markdownlint.json`                      | 권고 마크다운 린트(`npm run lint:md`)                                                 |
| `.vale.ini`                               | 자문 산문 린트(`npm run lint:prose`), `.vale/` 의 어휘                                |

### 테스트, 평가 및 적용 범위

| 파일                          | 목적                                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest 제품군: `npm run test:vitest:ui` (대시보드 `.tsx`, 후크, memory/skills 테스트)    |
| `vitest.mcp.config.ts`        | 노드 Vitest 제품군: `npm run test:vitest` (MCP 서버, autoCombo, 콤보, API `.spec.ts`)          |
| `vitest.quarantine.config.ts` | `config/quality/vitest-exclusions.json` 에 나열된 격리된 파일을 실행합니다.                    |
| `vitest.e2e-live.config.ts`   | 라이브 서버 Vitest 제품군(`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                  |
| `stryker.conf.mjs`            | Stryker 돌연변이 테스트(`npm run test:mutation`; `mutate` 에서 `tap.testFiles` 계산)           |
| `stryker.disablebail.mjs`     | 테스트 중복 측정을 위한 보석금 없는 Stryker 변형                                               |
| `promptfooconfig.yaml`        | Promptfoo LLM 보안 제품군                                                                      |
| `codecov.yml`                 | Codecov 패치 적용 범위 설정                                                                    |

### Docker 및 배포

| 파일                              | 목적                                                                     |
| --------------------------------- | ------------------------------------------------------------------------ |
| `Dockerfile`                      | 다단계 이미지(`builder` → `runner-base` → `runner-web` / `runner-cli*`)  |
| `Dockerfile.bun`                  | Bun 런타임의 대체 이미지( `docker-publish.yml` 로 구축)                  |
| `docker-compose.yml`              | 프로필(기본, 웹, cli, 호스트, 메모리, Cliproxyapi 등)을 사용한 기본 작성 |
| `docker-compose.prod.yml`         | 포트 20130의 별도 프로덕션-스냅샷 인스턴스                               |
| `docker-compose.selfhost.yml`     | 단일 명령 루프백 자체 호스트( `.env.selfhost.example` 와 쌍)             |
| `docker-compose.ollama-local.yml` | 호스트 네이티브 Ollama 와 대화하는 Docker OmniRoute                      |
| `.dockerignore`                   | Docker 빌드 컨텍스트 제외                                                |
| `fly.toml`                        | Fly.io 앱 구성(포트 20128, `/data` 볼륨)                                 |

### 보안, 공급망 및 저장소 봇

| 파일                                         | 목적                                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------ |
| `.gitleaks.toml`                             | gitleaks 비밀 스캔 규칙 및 허용 목록                                                 |
| `.trivyignore`                               | 컨테이너 이미지 스캔에 대한 허용된 위험 억제                                         |
| `.zizmor.yml`                                | zizmor GitHub 작업 보안 감사 구성                                                    |
| `socket.yml`                                 | Socket.dev 앱 구성(경로 무시, CI 게이트 아님)                                        |
| `sonar-project.properties`                   | SonarQube/SonarCloud 프로젝트 구성                                                   |
| `knip.json`                                  | 사용되지 않은 files/exports/deps 구성을 잘라냅니다( `npm run check:dead-code` 피드). |
| `.size-limit.json`                           | 번들 규모 예산                                                                       |
| `.mergify.yml`                               | 병합 대기열 구성 병합                                                                |
| `.coderabbit.yaml`                           | CodeRabbit 검토 구성                                                                 |
| `.cbmignore`                                 | codebase-memory-mcp 코드 인덱스에 대한 무시 목록                                     |
| `.gitignore` / `.gitattributes` / `.mailmap` | 규칙 무시, 스크립트의 LF 줄 끝, 정식 작성자 신원                                     |

### 환경 템플릿, 상태 및 피드

| 파일                        | 목적                                                                  |
| --------------------------- | --------------------------------------------------------------------- |
| `.env.example`              | 처음 설치 시 템플릿이 `.env` 에 복사되었습니다. 환경 변수의 참조 목록 |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml` 용 템플릿                               |
| `.env.homolog.example`      | 승인 실행자를 위한 템플릿(`npm run homolog`)                          |
| `.env.devin-bridge.example` | Devin 브리지 설정을 위한 예제 env 파일                                |
| `.i18n-state.json`          | 증분 번역 상태(문서 및 로캘별 소스 해시)                              |
| `news.json`                 | 대시보드에서 읽은 현지화된 공지 피드(스키마 v2)                       |

---

## `src/` — Next.js 애플리케이션

약 4,550개의 추적 파일. 경로 별칭 `@/*` → `src/*`.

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

### `src/app/` — 앱 라우터

| 길                                                                  | 목적                                                                                                                                   |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | 공개 OpenAI 호환 API: 채팅, 완료, 응답, 메시지, 임베딩, 이미지, 오디오, 비디오, 음악, 순위 재지정, 조정, 검색, 파일, 배치, ws, 모델, … |
| `app/api/v1beta/`                                                   | Gemini 스타일 엔드포인트                                                                                                               |
| `app/api/` (다른 폴더)                                              | 관리 및 관리 경로: 공급자, 콤보, 설정, 키, 사용법, 로그, mcp, a2a, acp, 메모리, 기술, 평가, 웹후크, 터널, 플러그인, 레이더, 도구, …    |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                  |
| `app/api/tools/traffic-inspector/`                                  | 교통 검사기 REST API — [TRAFFIC_INSPECTOR.md 참조](../frameworks/TRAFFIC_INSPECTOR.md)                                                 |
| `app/(dashboard)/dashboard/`                                        | 대시보드 섹션당 하나의 폴더(공급자, 콤보, 로그, 사용량, 비용, 캐시, 압축, 메모리, 플레이그라운드, 검색 도구, 설정, 도구 등)            |
| `app/(dashboard)/home/`                                             | 홈 화면 및 위젯                                                                                                                        |
| `app/docs/`                                                         | `source.config.ts` 에 나열된 Fumadocs 섹션을 렌더링하는 Docs 뷰어                                                                      |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | 루트 레이아웃, 루트 항목(리디렉션), PWA 매니페스트, 전역 CSS                                                                           |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | 오류 경계 및 대체                                                                                                                      |

API 경로는 `Route → CORS → Zod validation → optional auth → policy → handler` 따릅니다. [ARCHITECTURE.md](ARCHITECTURE.md) 및 [API_REFERENCE.md를](../reference/API_REFERENCE.md) 참조하세요.

레이더 화면은 기본적으로 표시됩니다. 피드 동기화는 레이더 또는 무료 계층 화면에서 동의한 후에 시작됩니다. [레이더 활성화를](../frameworks/RADAR.md#flag-radar_enabled-default-off) 참조하세요.

### `src/lib/` — 서버 라이브러리

대략 90개의 하위 폴더와 약 90개의 최상위 모듈. 주요 그룹:

| 영역                    | 폴더/파일                                                                                                           | 심층 분석                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 데이터 베이스           | `db/` — 도메인 모듈, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                                | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| 사용량, 할당량 및 지출  | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| 공급자 및 모델          | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth 및 자격 증명      | `oauth/` (공급자/, 서비스/, 유틸리티/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                    | `resolvePublicCred()` (운영자 문서, 공개적으로 제공되지 않음)                                                                                  |
| 안전 및 거버넌스        | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| 에이전트 기능           | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| 플러그인 및 서비스      | `plugins/`, `services/` (내장형 서비스 설치 프로그램 및 감독자)                                                     | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| 라우팅 및 복원력        | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE](RESILIENCE_GUIDE.md)                                                                                                        |
| 프록시 및 네트워킹      | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, 터널 모듈                                      | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| 작업 및 일정            | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| 관찰 가능성 및 내보내기 | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI 및 IDE 통합         | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| 컨텍스트 소스           | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                                  |
| 기타 기능               | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

알아야 할 최상위 모듈:

| 파일                                                           | 목적                                                  |
| -------------------------------------------------------------- | ----------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | 응답 캐싱 및 멱등성                                   |
| `webhookDispatcher.ts`                                         | HMAC 서명된 웹훅 전달                                 |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | 터널 관리자                                           |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | 백그라운드 자격 증명 상태 확인 및 새로 고침 회로      |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | 스트리밍 응답 소독제                                  |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | 프로세스 수명주기                                     |
| `*.stub.ts`                                                    | `next.config.mjs` 의 별칭으로 교체된 빌드 프로필 스텁 |

### `src/lib/db/` — 데이터베이스

| 길                    | 목적                                                                                                           |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` 싱글턴(WAL 저널링)                                                                           |
| `db/migrations/`      | 번호가 매겨진 멱등성 `.sql` 마이그레이션(작성 당시 236개 파일, `check-migration-numbering.mjs` 가드 번호 지정) |
| `db/migrationRunner/` | 마이그레이션 실행기                                                                                            |
| `db/adapters/`        | SQLite 드라이버 어댑터(better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                        |
| `db/repositories/`    | SQLite 저장소 구현(콤보, 놀이터 사전 설정, 라우팅 구성)                                                        |
| `db/<domain>.ts`      | 약 175개의 도메인 모듈(공급자, 콤보, apiKeys, 설정, 사용법 등) — 항상 이러한 모듈을 직접 가져옵니다.           |

### `src/domain/`, `src/server/`, `src/shared/`

| 길                                                             | 목적                                                                                                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | 정책 엔진                                                                                                                                       |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | 대체 결정, 잠금 정책, 비용 규칙                                                                                                                 |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | 할당량 캐시 및 스냅샷 지속성                                                                                                                    |
| `domain/assessment/`                                           | 모델 평가(평가자, 분류기, 자가 치유기)                                                                                                          |
| `server/authz/`                                                | 인증 파이프라인 및 경로 보호(`routeGuard.ts`) — [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) 참조 |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS 원점 해상도 및 CORS — [CORS.md](../security/CORS.md)                                                                              |
| `server/ws/`                                                   | 라이브 대시보드 WebSocket 서버                                                                                                                  |
| `shared/components/`                                           | `packages/ui-kit` — 를 통한 대시보드 구성 요소 및 어댑터는 [DESIGN_SYSTEM.md를](DESIGN_SYSTEM.md) 참조하세요.                                   |
| `shared/constants/`                                            | 공급자 카탈로그(`providers.ts`), 라우팅 전략, CLI 도구, 아이콘 맵, 업스트림 헤더 거부 목록, …                                                   |
| `shared/validation/`                                           | Zod 스키마 및 유효성 검사 도우미                                                                                                                |
| `shared/utils/`                                                | 회로 차단기, API 키 인증, 가져오기 시간 초과, 기능 플래그 등                                                                                    |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | 채팅 허용 미들웨어, 네트워크 도우미, 클라이언트 서비스, React 후크                                                                              |

---

## `open-sse/` — 스트리밍 엔진 작업 공간

npm 작업 공간 `@omniroute/open-sse` (추적 파일 약 2,390개). 요청 처리 및 공급자 실행을 수행합니다. 개요: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| 길                                                                                             | 목적                                                                                                                                          |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | 콤보 라우팅 전략 — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) 참조                                                                             |
| `autoCombo/`                                                                                   | 자동 콤보 채점 및 모드 팩                                                                                                                     |
| `accountFallback.ts` + `accountFallback/`                                                      | 연결 쿨다운 및 모델 잠금 — [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md) 참조                                                                    |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | 속도 제한 추적 및 헤더 구문 분석                                                                                                              |
| `compression/`                                                                                 | 압축 엔진(`engines/`), 규칙 팩(`rules/`), `eval/`, `harness/`, `riskGate/` — [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) 참조 |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | 토큰 새로 고침, 사용량 계산, 캐싱, 허용 레인, 세션 풀, Codex 계정, 라우팅 도우미                                                              |
| `__tests__/`                                                                                   | 공동 배치된 Vitest 제품군( Vitest 구성으로 수집)                                                                                              |
| `AGENTS.md`                                                                                    | 이 폴더에 대한 에이전트 가이드                                                                                                                |

패턴: `X/` 폴더 옆에 있는 큰 모듈 `X.ts` 모듈이 더 작은 파일(`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`)로 분할되었음을 의미합니다.

### `open-sse/mcp-server/`

| 길                    | 목적                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------- |
| `server.ts`           | MCP 서버 수명주기                                                                               |
| `httpTransport.ts`    | 스트리밍 가능한 HTTP 및 SSE 전송                                                                |
| `scopeEnforcement.ts` | 도구별 범위 확인                                                                                |
| `audit.ts`            | 도구 호출 감사 로깅                                                                             |
| `schemas/`            | 도구 정의 및 범위                                                                               |
| `tools/`              | 도구 구현(메모리, 기술, 압축 등)                                                                |
| `toolSearch/`         | 도구 검색                                                                                       |
| `README.md`           | 내부 아키텍처 참고사항 전체 카탈로그는 [MCP-SERVER.md](../frameworks/MCP-SERVER.md) 에 있습니다 |

---

## `packages/` — npm 작업 공간

| 길                       | 목적                                                                                                                                                                                                                                                                                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: 소스로 사용되는 Keak CI UI 키트의 공급업체 스냅샷입니다. `UPSTREAM.md` 업스트림 커밋을 고정하고, `PATCHES.md` 로컬 패치를 나열합니다. `src/` 는 `scripts/dev/sync-ui-kit.sh` 에 의해서만 동기화되고 `npm run check:ui-kit-snapshot` 에 의해 보호됩니다. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) 참조 |
| `packages/browser-pool/` | `@omniroute/browser-pool`: 브라우저 풀 인터페이스 및 구현(`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). `workspaces` 에 나열됨; 게이트웨이에서 사용하는 런타임 브라우저 풀은 `open-sse/services/` 에 있습니다.                                                                     |

## `@omniroute/` — 별도로 게시된 패키지

이는 npm 작업공간이 아닙니다. 각각에는 자체 `package.json` 및 잠금 파일이 있습니다. 폴더는 `omniroute` tarball(`files: ["@omniroute/"]`)에 포함되어 있습니다.

| 길                               | 목적                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `@omniroute/opencode-plugin/`    | OpenCode 플러그인(모델 검색, `/connect` 인증); `omniroute setup-opencode` 에서 사용 — [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | v2 Promise용 OpenCode 플러그인 API — [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md) 참조                             |
| `@omniroute/opencode-provider/`  | 정적 구성 생성기; `opencode-plugin` 를 위해 자체 `package.json` 에서는 더 이상 사용되지 않는 것으로 표시되었습니다.            |

---

## `bin/` — CLI 및 ops 스크립트

| 길                                                                          | 목적                                                                                      |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | 기본 CLI 항목(`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)              |
| `reset-password.mjs`                                                        | `omniroute-reset-password` 바이너리                                                       |
| `mcp-server.mjs`                                                            | MCP stdio 진입점                                                                          |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | 보조교 / MCP 진입점                                                                       |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | 전역 설치를 위해 tsconfig 경로 별칭을 매핑하는 ESM 해결 후크                              |
| `nodeRuntimeSupport.mjs`                                                    | 지원되는 Node.js 버전 확인                                                                |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | 자체 호스트 사고 복구 스크립트( `_ops-common.sh` 공유)                                    |
| `cold-start-bench.sh`                                                       | 콜드 스타트 벤치마크 — [PERF_BASELINE.md](../ops/PERF_BASELINE.md) 참조                   |
| `cli/commands/`                                                             | CLI 명령당 하나의 모듈( `setup-*` 통합을 포함하여 약 100개)                               |
| `cli/api-commands/`                                                         | `npm run build:cli-api` 에 의해 `docs/openapi.yaml` 에서 생성됨 — 편집하지 않음           |
| `cli/locales/`                                                              | CLI 메시지 카탈로그(67개 로케일)                                                          |
| `cli/tui/`, `cli/tui-components/`                                           | 터미널 UI                                                                                 |
| `cli/tray/`                                                                 | 시스템 트레이 및 자동 시작(Windows PowerShell 백엔드, macOS/Linux 의 시스템 트레이)       |
| `cli/runtime/`                                                              | 기본 런타임 해상도(`sqliteRuntime.mjs`, `magicBytes.mjs`), 프로세스 감독자                |
| `cli/*.mjs`                                                                 | 공유 도우미(args, API 클라이언트, 데이터 디렉토리, 암호화, 공급자 저장소, 설정 저장소 등) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI 내부 및 규칙                                                                          |

[CLI-TOOLS.md](../reference/CLI-TOOLS.md) 및 [CLI-COMPANION.md](../guides/CLI-COMPANION.md) 참조하세요.

## `electron/` — 데스크탑 앱

| 길                                                         | 목적                                                                   |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `main.js`                                                  | Electron 기본 프로세스(창, 내장 서버, 트레이, 업데이트)                |
| `preload.js`                                               | 렌더러에 노출된 IPC 브리지                                             |
| `lib/`                                                     | 창 수명 주기, 서버 준비 상태, 상태 감시, 원격 서버 기본 설정           |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | 원격 서버 프롬프트 창                                                  |
| `processTree.js`, `sqlite-inspection.js`                   | 하위 프로세스 정리 및 SQLite 검사 도우미                               |
| `package.json` / `package-lock.json`                       | 전자 빌더 구성 및 Electron 종속성                                      |
| `assets/`                                                  | 앱 및 트레이 아이콘(`.ico`, `.icns`, `.png`)                           |
| `README.md`                                                | 내부 참고 사항 — [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md) 참조 |

## `public/` — 정적 자산

| 길                                          | 목적                                                                                                     |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `providers/`                                | ID(`/providers/<id>.svg`)로 로드된 공급자 로고 `config/quality/provider-assets-provenance.jsonl` 의 출처 |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | 브라우저 및 PWA 아이콘                                                                                   |
| `sw.js`                                     | 서비스 워커 — [PWA_GUIDE.md](../guides/PWA_GUIDE.md) 참조                                                |
| `openapi.yaml`                              | `npm run gen:public-openapi` 에 의해 생성된 `docs/openapi.yaml` 복사본                                   |
| `images/`, `sponsors/`, `deyin.svg`         | 계층 흐름 다이어그램, 스폰서 배너, README 아트워크                                                       |

## `skills/` — 에이전트 기술

46개 스킬, 각각 `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`)와 `skills/README.md` 포함된 폴더 1개. `src/lib/agentSkills/catalog.ts` 런타임에 이를 읽고 `/api/agent-skills`, MCP 및 A2A 통해 노출합니다. 대부분의 매니페스트는 `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`, `npm run check:agent-skills-sync` 드리프트 확인)에 의해 생성됩니다. [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md) 참조하세요.

---

## `scripts/` — 빌드, 게이트 및 툴링

약 435개의 추적 파일. 새 스크립트는 `AGENTS.md` 에서 허용하는 하위 폴더 중 하나에 들어갑니다. 일회용 코드는 `scripts/ad-hoc/` 에 들어갑니다.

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

자주 사용되는 진입점:

| 스크립트                                                            | 목적                                                                                                     |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` 러너                                                                         |
| `build/build-next-isolated.mjs`                                     | `npm run build` 및 `npm run build:fast` 에서 기본 종속성 검사 후 Next.js 빌드합니다.                     |
| `build/colocate-standalone.mjs`                                     | Next.js `npm run build` 에서 성공한 후 독립 실행형 작업자를 번들로 묶습니다.                             |
| `build/prepublish.ts`                                               | `npm run build:cli`: npm `dist/` 어셈블합니다.                                                           |
| `build/postinstall.mjs`                                             | npm `postinstall` 후크                                                                                   |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                             |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` ( PROVIDER_REFERENCE.md 재생성)                                         |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` ( `src/app/docs/lib/openapi.generated.ts` 생성 )                                    |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (문서 미러)                                                                           |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                |
| `release/aggregate-changelog.mjs`                                   | `changelog.d/` 조각을 `CHANGELOG.md` 로 접습니다.                                                        |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (문서 정확도 게이트)                                                     |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (추적된 루트 `_*` 경로 차단)                                           |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` ( `config/quality/` 에 대한 미터법 래칫)                                       |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                       |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                   |
| `dev/new-worktree.sh`                                               | 격리된 개발 작업 트리 — 를 만듭니다. [WORKTREE_ISOLATION.md를](../ops/WORKTREE_ISOLATION.md) 참조하세요. |
| `dev/sync-ui-kit.sh`                                                | `packages/ui-kit/src` 고정된 업스트림 커밋에 동기화합니다.                                               |

게이트 인벤토리 및 정책: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — 버전 구성 및 게이트 상태

| 길                                       | 목적                                                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | 지원되는 로케일(로케일 수의 소스) 및 해당 스키마                                            |
| `payloadRules.json`                      | 업스트림 페이로드 규칙(`open-sse/services/payloadRules.ts`)                                 |
| `cli-tools-manifest.json`                | 통합 가능한 CLI 도구 매니페스트(`bin/cli/cli-manifest.mjs`)                                 |
| `alibaba-free-tier-allowlist.json`       | Alibaba 무료 계층 모델 허용 목록                                                            |
| `ci/toolchain.json`                      | CI 툴체인 버전                                                                              |
| `quality/quality-baseline.json`          | 다중 측정 래칫 기준(적용 범위, 경고, 중복 등)                                               |
| `quality/*-baseline.json`                | 개별 게이트에 대한 고정 기준선(복잡성, 중복, 파일 크기, 유형 검사 슬라이스, 테스트 검색 등) |
| `quality/*-allowlist.json`               | 게이트 허용 목록(종속성, 라이선스, AI 속성, 잊혀진 형제 테스트 등)                          |
| `quality/eslint-suppressions.json`       | `npm run lint` 에 의해 적용되는 고정된 ESLint 억제                                          |
| `quality/gate-manifest.json`             | `scripts/quality/gate-manifest.mjs` 로 확인한 게이트 매니페스트                             |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` 에 대한 격리 인벤토리                                         |
| `quality/skill-templates/`               | `scripts/quality/check-skill-contract.mjs` 로 확인한 표준 SKILL.md 템플릿                   |
| `quality/release-acceptance.schema.json` | 릴리스 승인 증거 스키마 — [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md) 참조 |
| `release/`                               | 변경 로그 조정 및 wreq-js 기본 매니페스트, 라이선스 인벤토리 및 알림                        |

## `changelog.d/` — 변경 로그 조각

PR `CHANGELOG.md` 편집하는 대신 `<PR-number>-<slug>.md` 라는 이름의 `features/`, `fixes/` 또는 `maintenance/` 조각 하나를 추가합니다. 릴리스 시간에 `scripts/release/aggregate-changelog.mjs` 이를 `CHANGELOG.md` 로 접고 삭제합니다. `npm run check:changelog-integrity` 이를 검증합니다. 자세한 내용은 `changelog.d/README.md` 에 있습니다.

---

## `docs/` — 공개 문서

`source.config.ts` 에 나열된 섹션은 `/docs` 사이트로 컴파일됩니다(일부 운영자 전용 보안 페이지 제외). `docs/meta.json` 사이드바 순서를 설정합니다. [README.md](../README.md) 에서 시작하세요.

| 길                 | 내용물                                                                                                                                             |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/` | 빠른 시작, 셀프 호스트, 공급자, 무료 계층, 자동 콤보 및 웹 쿠키 가이드                                                                             |
| `guides/`          | 운영자 및 개발자 가이드: 설정, Docker, Electron, PWA, Termux, CLIs, i18n, 문제 해결, 사용자 가이드                                                 |
| `architecture/`    | 아키텍처, 코드베이스 참조, 수정 레시피, 인증, 탄력성, 품질 게이트, 디자인 시스템, 이 지도                                                          |
| `reference/`       | API 참조, 환경 변수, 기능 플래그, CLI 도구, 무료 계층, 생성된 공급자 참조, 제거된 공급자                                                           |
| `frameworks/`      | MCP, A2A, ACP, 기술, 메모리, 플러그인, 클라우드 에이전트, 웹후크, 평가, 로그 내보내기, 레이더, 플레이그라운드, …                                   |
| `routing/`         | 자동 콤보, replay/routing 추론, 할당량 공유, 구독 사다리, 엄격한 제로 비용, …                                                                      |
| `security/`        | 가드레일, 오류 삭제, CORS, SSO, 송신 정책, 경로 보호 계층, 공급망, …                                                                               |
| `compression/`     | 압축 가이드, 엔진, RTK, 규칙 형식, 언어 팩, 컨텍스트 편집                                                                                          |
| `ops/`             | 릴리스 흐름, 분기, 병합 트레인, 배포(VM, Fly.io, Kubernetes), 데이터베이스, 프록시, 작업 트리, 엄격한 규칙 세부 정보                               |
| `providers/`       | 공급자별 가이드(Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                               |
| `comparison/`      | OmniRoute 와 대안 비교                                                                                                                             |
| `integrations/`    | 통합 참고사항(fal.ai 기본, MarkItDown MCP) `/docs` 로 컴파일되지 않음                                                                              |
| `openapi.yaml`     | OpenAPI 소스; `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` 및 `bin/cli/api-commands/` 피드                                       |
| `diagrams/`        | 인어 소스(`.mmd`), `scripts/docs/gen-readme-*` 에서 렌더링된 SVGs (`exported/`) 및 README SVGs                                                     |
| `assets/`          | 언어 플래그 SVGs 및 기타 README 자산                                                                                                               |
| `screenshots/`     | README 및 가이드에서 사용하는 스크린샷                                                                                                             |
| `i18n/`            | 번역된 미러: 루트 문서와 `docs/` 하위 집합이 있는 로케일당 하나의 폴더(66개) `npm run i18n:run` 에 의해 생성됨 — [I18N.md](../guides/I18N.md) 참조 |
| 최상위 `*.md`      | `README.md` (문서 색인), `DEVELOPER-ENVIRONMENT.md` 및 몇 가지 독립형 메모                                                                         |

주요 진입점: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) ( `npm run gen:provider-reference` 에서 생성).

---

## `tests/` — 테스트 스위트

약 9,670개의 추적 파일. 테스트 파일은 프로젝트 루트가 아닌 여기에 속합니다. 예외: Vitest 구성이 수집하는 `src/` 및 `open-sse/` 에 함께 위치한 `__tests__/` 폴더.

| 길                                                     | 내용물                                                                                                                                                                | 달리는 사람                                                                             |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | 단위 테스트(9,000개 이상의 파일): 최상위 수준의 다수 및 도메인 폴더(`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | 노드 테스트 실행기(`npm run test:unit`); `test:vitest:ui` 통한 `*.tsx`                  |
| `tests/unit/serial/`                                   | 동시성 1로 실행되는 CPU 민감성 테스트                                                                                                                                 | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | 유닛 트리 내부의 Vitest 제품군                                                                                                                                        | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | 다중 모듈 및 DB 통합 테스트 `combo-matrix/`, `combo-live/`, `services/`                                                                                               | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + 라이브 스위트 `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | 실행 중인 인스턴스에 대한 `*.live.test.ts`                                                                                                                            | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | 승인 제품군(자체 Playwright 구성을 갖춘 `api/`, `ui/` )                                                                                                               | `npm run homolog` — see [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                       |
| `tests/load/`                                          | 스크립트 로드 및 흡수(k6)                                                                                                                                             | 야간 복원력 워크플로                                                                    |
| `tests/_setup/`                                        | `--import` / 설정 파일(격리된 데이터 디렉토리, 송신 가드, Vitest UI 폴리필)                                                                                           | 주자들에 의해 로드됨                                                                    |
| `tests/_helpers/`, `tests/helpers/`                    | 공유 테스트 도우미(골든 스냅샷, 관리 세션 등)                                                                                                                         | 테스트를 통해 가져옴                                                                    |
| `tests/fixtures/`                                      | 픽스처 데이터 및 하위 프로세스 픽스처                                                                                                                                 | 테스트를 통해 가져옴                                                                    |
| `tests/snapshots/`                                     | `tests/helpers/goldenSnapshot.ts` 용 골든 파일                                                                                                                        | 테스트를 통해 가져옴                                                                    |
| `tests/manual/`                                        | 수동 REST 호출을 위한 `.http` 파일                                                                                                                                    | 수동                                                                                    |
| `tests/security/`                                      | 보안 셸 스크립트                                                                                                                                                      | 수동/단위 테스트 설비                                                                   |
| `tests/types/`                                         | 유형별 계약 체결                                                                                                                                                      | —                                                                                       |

전체 행렬: `CONTRIBUTING.md` → "테스트 실행" 및 [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — 쿠버네티스

| 길                                                 | 목적                                                                                      |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm 차트(`Chart.yaml`, `values.yaml`, 배포용 템플릿, 서비스, 수신, PVC, 비밀, configmap) |
| `deploy/kubernetes/base/`                          | Kustomize 기반(네임스페이스, 배포, 서비스, PVC, configmap, `secret.example.yaml`)         |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | 클러스터별 오버레이(수신, 스토리지 클래스, 리소스, 프로브)                                |

[KUBERNETES_DEPLOYMENT_GUIDE.md 를](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) 참조하세요.

## `docker/` — 보조 이미지

| 길                                  | 목적                                                                                                                   |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | ChatGPT 웹 실행기 zqc용 CDP 프록시가 포함된 헤드리스 브라우저 이미지 — [CHATGPT_WEB](../providers/CHATGPT_WEB.md) 참조 |
| `docker/devin-bridge/`              | Devin 브리지 이미지, 파일 작성, 모의 및 네트워크 가드                                                                  |
| `docker/vnc-browser/`               | 대화형 브라우저 세션을 위한 VNC 포함된 Chromium                                                                        |

기본 이미지는 루트 `Dockerfile` 입니다. [DOCKER_GUIDE.md를](../guides/DOCKER_GUIDE.md) 참조하세요.

## `contrib/` — 커뮤니티 레시피(공식적으로 지원되지 않음)

| 길                      | 목적                                                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman 쿼드렛(컨테이너, 볼륨, 네트워크, Redis)                                                                       |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                  |
| `contrib/windows/`      | Windows 체크아웃에서 실행하기 위한 `.bat` 실행기                                                                     |
| `contrib/session-sync/` | 타사 세션 동기화 브라우저 확장을 위한 README — [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) 참조 |

## `examples/`

| 길                              | 목적                                                                   |
| ------------------------------- | ---------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | 최소 명령 플러그인 — [PLUGINS.md](../frameworks/PLUGINS.md) 참조       |
| `examples/plugins/`             | 예제 플러그인: langfuse, request-logger, theme-manager, Welcome-banner |
| `examples/quickstart/`          | 클라이언트 조각: 컬, Node.js (axios), PHP, Python                      |

---

## `.github/` — GitHub 통합

| 길                                                           | 목적                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), 보안 검사(`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), 예약된 `nightly-*.yml` 제품군, 게시(`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), 릴리스 및 유지 관리 워크플로 |
| `.github/actions/npm-ci-retry/`                              | 복합 작업: 캐시 및 재시도가 포함된 `npm ci`                                                                                                                                                                                                              |
| `.github/actions/prepare-unit-storage/`                      | 복합 작업: 러너 디스크 공간을 확보한 다음 종속성을 설치합니다.                                                                                                                                                                                           |
| `.github/ISSUE_TEMPLATE/`                                    | 버그, 기능 및 테스트 범위 문제 양식                                                                                                                                                                                                                      |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | 기본 PR 템플릿과 bugfix/feature 변형                                                                                                                                                                                                                     |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | 코드 소유자, 후원 링크, 종속성 업데이트                                                                                                                                                                                                                  |
| `.github/labels.yml`                                         | `npm run labels:sync` 가 적용한 라벨 정의                                                                                                                                                                                                                |
| `.github/copilot-instructions.md`                            | GitHub Copilot 지침(에이전트 지침 표면)                                                                                                                                                                                                                  |

CI 작업 맵: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git 후크

| 파일         | 목적                                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git 신원 확인, Lint-staged, 게이트 매니페스트, 문서 동기화, 모든 예산, 유형 규모 래칫, 추적된 아티팩트 및 ui-kit 스냅샷 확인 |
| `commit-msg` | 커밋 메시지의 `scripts/check/check-ai-attribution.mjs`                                                                       |
| `pre-push`   | 의도적으로 밝게: 0을 종료하는 PATH/npm 온전성 검사                                                                           |

`.husky/_/` 의 후크 런타임은 설치 시 생성되며 추적되지 않습니다.

---

## 탐색 팁

- **새로운 기여자이신가요?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **일반적인 것을 바꾸다** (공급자, 경로, DB 모듈, MCP 도구, A2A 기술)? [MODIFICATION_SCENARIOS.md 를](MODIFICATION_SCENARIOS.md) 따르십시오.
- **제공업체를 추가하시겠습니까?** [REMOVED_PROVIDERS.md 를](../reference/REMOVED_PROVIDERS.md) 먼저 확인한 다음 [PROVIDER_REFERENCE.md 를](../reference/PROVIDER_REFERENCE.md) 교차 확인하세요.
- **로컬로 실행 중이신가요?** [SETUP_GUIDE](../guides/SETUP_GUIDE.md).
- **배포 중이신가요?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **출시?** [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md).
- **품질 게이트가 실패했나요?** [QUALITY_GATES.md](QUALITY_GATES.md) 및 [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).
