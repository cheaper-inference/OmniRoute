# Contributing to OmniRoute (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## 개발 설정

### 전제조건

- **Node.js** `>=22.22.2 <23` 또는 `>=24.0.0 <27` (권장: 24 LTS)
- **npm** 10 +

> **Node 24를 사용하는 Windows :** 현재 24 LTS 패치 릴리스(최소 24.20.0)를 사용하십시오. 이전 릴리스는 `--test-force-exit` 프로세스를 닫을 때 성공적인 테스트 후에 중단될 수 있습니다. Node의 [Windows libuv 수정](https://github.com/nodejs/node/pull/61999) 사항은 이 런타임 충돌을 해결합니다. 테스트 어설션과 실행기 종료 확인을 활성화된 상태로 유지합니다.

- **힘내**

### 복제 및 설치

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

설치를 위해 자체 종속성 트리가 있는 체크아웃을 사용하세요. CI 의 npm 버전을 일치시키려면 [config/ci/toolchain.json](../../../config/ci/toolchain.json) 의 핀을 사용하세요.

`setup:dev` 잠긴 Bun 실행 파일을 준비하고, 설치된 기본 런타임을 확인하고, `.env` 동기화하고, Husky 후크를 설치합니다. 통합 제품군을 로컬로 실행하기 전에 OpenCode 실행 파일을 준비하십시오.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### 환경 변수

템플릿에서 `.env` 생성하거나 누락된 항목을 추가하려면 `npm run env:sync` 실행하세요. 새로운 환경을 위한 머신 ID 솔트를 생성하고 기존 값을 유지합니다. 서버는 처음 시작할 때 JWT 및 API 키 비밀을 프로비저닝합니다.

개발을 위한 주요 변수:

| 변하기 쉬운            | 개발 기본값              | 설명                                                                                                                 |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | 서버 포트                                                                                                            |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | 프론트엔드용 기본 URL                                                                                                |
| `JWT_SECRET`           | (시작 시 생성됨)         | JWT 서명 비밀                                                                                                        |
| `INITIAL_PASSWORD`     | _(설정되지 않음)_        | 선택적인 최초 부팅 비밀번호; 온보딩 마법사를 설정하지 않은 상태로 둡니다(로그 오프 루프백의 일회성 부트스트랩 토큰). |
| `APP_LOG_LEVEL`        | `info`                   | 로그 상세 수준                                                                                                       |

### 대시보드 설정

대시보드는 환경 변수를 통해 구성할 수도 있는 기능에 대한 UI 토글을 제공합니다.

| 설정 위치   | 비녀장          | 설명                        |
| ----------- | --------------- | --------------------------- |
| 설정 → 고급 | 디버그 모드     | 디버그 요청 로그 활성화(UI) |
| 설정 → 일반 | 사이드바 가시성 | Show/hide 사이드바 섹션     |

이러한 설정은 데이터베이스에 저장되고 다시 시작해도 지속되며 설정 시 env var 기본값을 재정의합니다.

### 로컬로 실행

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

기여자 빌드는 컴파일 전용 유효성 검사를 수행합니다. 독립 실행형 배포판을 어셈블하거나 선택적 기본 패키징 자산을 빌드하지 않습니다. 배송 가능한 번들의 유효성을 검사해야 하는 경우 일반 프로덕션 빌드를 사용하세요.

### 출력 레이아웃 빌드

| 예배 규칙서 | 내용물                                                           | 추적됨 |
| ----------- | ---------------------------------------------------------------- | ------ |
| `src/`      | 애플리케이션 소스(TypeScript / TSX)                              | 예     |
| `.build/`   | 중간체 — `next build` 출력 (gitignored, `distDir = .build/next`) | 아니요 |
| `dist/`     | `assembleStandalone` 가 조립한 배송 가능한 번들 — (gitignored)   | 아니요 |

빌드 파이프라인은 단일 패스입니다.

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` 먼저 두 디렉터리를 모두 정리하고 배포 무결성 감시자로 `dist/BUILD_SHA` (= `git rev-parse --short HEAD`)를 기록합니다.

`npm run build:contributor` 백엔드 전용 빌드 프로필을 사용합니다. 빌드하는 동안 대시보드 UI 파일을 일시적으로 스텁하고, API 경로 핸들러를 유지하며, 빌드 후 원본 파일을 복원합니다. 대시보드 UI 영향을 미치는 변경 사항이나 전체 릴리스 검증에는 `npm run build` 사용하십시오. 기여자 프로필은 릴리스 빌드를 대체하지 않습니다.

> **VPS 배포 참고 사항:** 원격 이미지 디렉토리 `/usr/lib/node_modules/omniroute/app/` 는 변경되지 않습니다. 배포 기술은 `dist/` 의 내용을 rsync합니다. 저장소 내 빌드 출력 경로만 이동되었습니다(`app/` → `dist/`).

기본 URLs:

- **계기반** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git 워크플로

> ⚠️ **절대로 `main`에 직접 커밋하지 마세요.** 항상 기능 브랜치를 사용하세요.
>
> **PR 베이스:** `main`이 아니라 현재 활성화된 `release/vX.Y.Z` 브랜치를 대상으로 지정하세요.
> 브랜치별 릴리스 + 배포 시 태그 지정 모델에 대한 자세한 내용은
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md)를 참조하세요.

```bash
# 활성 릴리스의 최신 지점에서 브랜치 생성(예: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... 변경 사항 적용 ...
git commit -m "feat: 변경 사항 설명"
git push -u origin feat/your-feature-name
# base = release/v3.8.49로 Pull Request 열기
```

### 브랜치 명명 규칙

| 접두사      | 용도             |
| ----------- | ---------------- |
| `feat/`     | 새로운 기능      |
| `fix/`      | 버그 수정        |
| `refactor/` | 코드 구조 재구성 |
| `docs/`     | 문서 변경        |
| `test/`     | 테스트 추가/수정 |
| `chore/`    | 도구, CI, 종속성 |

### 커밋 메시지

[Conventional Commits](https://www.conventionalcommits.org/)를 따르세요.

```
feat: 공급자 호출에 서킷 브레이커 추가
fix: JWT 시크릿 검증의 엣지 케이스 해결
docs: PII 보호 내용을 SECURITY.md에 추가
test: 관측 가능성 단위 테스트 추가
refactor(db): 속도 제한 테이블 통합
```

스코프(v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## 테스트 실행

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

적용 범위 참고사항:

- `npm run test:coverage` `c8` 실행하기 전에 `coverage/` 지웁니다. 이는 기본 단위 테스트 모음에 대한 소스 범위를 측정하고 `tests/**` 제외하며 `open-sse/**` 포함합니다.
- `--check-coverage` 플래그는 60%를 적용합니다 statements/lines/functions/branches. 이는 풀 요청을 결정하는 기준이 아니라 [`AGENTS.md`](../../../AGENTS.md) 의 엄격한 규칙 9의 절대 바닥입니다.
- 차단 막대는 적용 범위 래칫입니다. CI 에 의해 판단되는 [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) 의 `coverage.*` 측정항목입니다.** 적용 범위** 확인하다. 문서가 아닌 해당 파일에서 현재 값을 읽습니다. 릴리스에서는 `npm run quality:ratchet -- --update` 로 값을 강화합니다. 60% 바닥을 통과하는 실행은 여전히 래칫에 실패할 수 있습니다.
- 일반적인 개발 시스템에서는 모놀리식 `npm run test:coverage` 완료되지 않을 수 있습니다. 전체 제품군은 수십 기가바이트의 원시 V8 적용 범위를 작성하고 `c8` 실행이 끝나면 이를 모두 접습니다. CI 그런 식으로 실행하지 않습니다. 각 유닛 샤드는 자체 적용 범위를 접고 적용 범위 작업은 샤드 결과를 하나의 보고서( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), "유닛 적용 범위: 샤드당 병합" 및 " 적용 범위 래칫 실행 in `test-coverage`" 섹션)로 결합합니다.
- 풀 요청을 결정하는 결과를 읽으려면** 적용 범위** 확인하다. 작업 요약에는 적용 범위 보고서와 래칫 결과가 포함되며, `coverage-report` 아티팩트는 `coverage-summary.json` 및 `coverage-report.md` 보유합니다. 작업은 모든 단위 샤드가 실행되고 통과된 경우에만 실행됩니다. 풀 요청 초안에서 CI 는 코드 변경 사항이 없는 것으로 분류하거나 빨간색 샤드 이후에** 적용 범위** 요약이나 아티팩트 없이 건너뛴 것으로 표시됩니다. 코드를 변경하고 이 저장소의 분기에서 열린 비초안 풀 요청에서**PR 적용 범위 설명** Job은 보고서를 댓글로 게시합니다. Coverage가 실행되지 않은 경우 해당 주석에는 Coverage Artifact를 사용할 수 없다고 표시됩니다.
- PR `src/`, `open-sse/`, `electron/` 또는 `bin/` 의 프로덕션 코드를 변경하는 경우 동일한 PR 에서 자동화된 테스트를 추가하거나 업데이트해야 합니다.
- `npm run coverage:report` 최신 적용 범위 실행에서 자세한 파일별 보고서를 인쇄합니다.
- `npm run test:coverage:legacy` 과거 비교를 위해 이전 측정항목을 유지합니다.
- 단계적 적용 범위 개선 로드맵은 `docs/ops/COVERAGE_PLAN.md` 참조하세요.

### 풀 리퀘스트 요구 사항

PR 열기 전에 [Contribution Golden Path를](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) 사용하여 변경한 내용에 대해 집중 루프를 실행하세요. 전체 유닛 제품군( CI 에서 샤딩됨, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) 참조), Vitest, 적용 범위 플로어 및 래칫(위의 " 적용 범위 참고 사항" 참조) 및 프로덕션 빌드는 CI 의 책임입니다 — 를 로컬에서 실행하면 PR 검사가 아직 제공하지 않은 신호가 추가되지 않으며, 더 작은 시스템에서는 호스트(#8084)를 포화시킬 수 있습니다.

- 변경사항을 적용하는 테스트 파일을 실행하십시오: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` 실행
- 프로덕션 코드가 변경될 때마다 동일한 PR 에 자동화된 테스트를 포함하거나 업데이트합니다.
- `node:test` 파일에서 첫 번째 `test()` / `describe()` 앞에 모든 최상위 `await` (예: `await import(...)`)를 배치합니다. `--test-force-exit` 아래에 등록된 테스트는 자동으로 실행될 수 없습니다(#18045, `npm run check:test-tla-order` 에 의해 시행됨).
- 프로덕션 코드가 변경되면 PR 설명에 변경되거나 추가된 테스트 파일을 포함합니다.
- CI 에서 프로젝트 비밀이 구성된 경우 PR 에서 SonarQube 결과를 확인하세요.

현재 테스트 상태:** 122개의 단위 테스트 파일** 피복:

- 공급자 번역기 및 형식 변환
- 속도 제한, 회로 차단기 및 복원력
- 의미론적 캐시, 멱등성, 진행률 추적
- 데이터베이스 작업 및 스키마(21개 DB 모듈)
- OAuth 흐름 및 인증
- API 엔드포인트 검증(Zod v4)
- MCP 서버 도구 및 범위 적용
- 메모리 및 스킬 시스템

---

## 코드 스타일

- **ESLint** — 커밋하기 전에 `npm run lint` 실행
- **Prettier** — 커밋 시 `lint-staged`를 통해 자동 포맷팅(들여쓰기 2칸, 세미콜론, 큰따옴표, 줄 너비 100자, es5 후행 쉼표)
- **TypeScript** — 모든 `src/` 코드는 `.ts`/`.tsx`를 사용하고, `open-sse/`는 `.ts`/`.js`를 사용하며, TSDoc(`@param`, `@returns`, `@throws`)으로 문서화
- **`eval()` 금지** — ESLint에서 `no-eval`, `no-implied-eval`, `no-new-func` 규칙 적용
- **Zod 검증** — 모든 API 입력 검증에 Zod v4 스키마 사용
- **명명 규칙**: 파일 = camelCase/kebab-case, 컴포넌트 = PascalCase, 상수 = UPPER_SNAKE

### 오류 처리 / 빈 catch 블록

`catch`를 설명 없이 두지 마세요. 다음 두 범주 중 하나로 분류하세요(“SSE 스트림에서 오류를 절대 조용히 무시하지 않는다”는 엄격한 규칙을 구체화합니다).

- **의도적인 경우(자체적인 최선형 정리/텔레메트리)** — 여기서의 실패는 예상된 것이며
  무해합니다. 로깅 없이 한 줄의 근거 설명 주석을 추가하세요(모든 요청에 대한 로깅으로
  발생하는 잡음을 방지하기 위한 규칙입니다).

  ```ts
  } catch {} // 클라이언트 연결 해제 후 이미 닫힌 컨트롤러를 닫는 것은 예상된 동작입니다
  ```

- **로그를 남겨야 하는 경우(외부/호출자가 제공한 코드이거나, 오류 무시가 제어 흐름을 변경하는 경우)** — `catch`를
  유지하되(스트림을 중단시키지 않도록 함), 실패를 발견할 수 있도록 맥락이 포함된
  `console.debug`/`warn` 로그를 출력하세요.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure 콜백 오류:", e);
  }
  ```

적용 예시는 `open-sse/utils/stream.ts` 및 `open-sse/utils/streamHandler.ts`를 참조하세요.

---

## 프로젝트 구조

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

## 새 Provider 추가

### 1단계: Provider 상수 등록

`src/shared/constants/providers.ts`에 추가합니다. 모듈 로드 시 Zod로 검증됩니다.

### 2단계: Executor 추가(사용자 지정 로직이 필요한 경우)

기본 executor를 확장하여 `open-sse/executors/your-provider.ts`에 executor를 생성합니다.

### 3단계: Translator 추가(OpenAI 형식이 아닌 경우)

`open-sse/translator/`에 요청/응답 translator를 생성합니다.

### 4단계: OAuth 구성 추가(OAuth 기반인 경우)

`src/lib/oauth/constants/oauth.ts`에 OAuth 자격 증명을 추가하고 `src/lib/oauth/services/`에 서비스를 추가합니다.

업스트림 provider가 공개 CLI/브라우저 번들 내에 공개 OAuth client_id/secret 또는 Firebase Web API 키를 배포하는 경우, 이를 문자열 리터럴로 **삽입하지 마세요**. `open-sse/utils/publicCreds.ts`의 `resolvePublicCred()`를 사용하고 `EMBEDDED_DEFAULTS`에 마스킹된 바이트 항목을 추가하세요. 반드시 따라야 하는 전체 워크플로는 [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)에 문서화되어 있습니다.

handler/executor 내부에서 클라이언트에 전달되는 오류 메시지는 `open-sse/utils/error.ts`의 `buildErrorBody()` / `sanitizeErrorMessage()`를 반드시 거쳐야 합니다. 원시 `err.stack` 또는 `err.message`를 Response 본문에 절대로 넣지 마세요. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)를 참조하세요.

### 5단계: 모델 등록

`open-sse/config/providerRegistry.ts`에 모델 정의를 추가합니다.

### 6단계: 테스트 추가

최소한 다음 항목을 다루는 단위 테스트를 `tests/unit/`에 작성합니다.

- Provider 등록
- 요청/응답 변환
- 오류 처리

---

## 10분 안에 무료 요금제를 수정하세요

1. 공급자의 공식 페이지를 엽니다. 변경 사항을 표시하는 문장 또는 JSON 필드를 복사합니다.
2. `open-sse/config/freeModelCatalog.data.ts` 에서 행을 찾습니다. 필요에 따라 `monthlyTokens`, `freeType` 또는 IDs 업데이트합니다. URL, 날짜 및 인용문으로 `// evidence:` 주석을 업데이트합니다. `FREE_CATALOG_CURATED_AT` 소스를 확인한 날짜로 설정하세요.
3. 여전히 무료 액세스를 허용하는 행의 경우 업데이트된 공급자와 모델 IDs 및 공식 소스 URL 사용하여 도우미를 실행하세요.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` 의 `evidence` 배열에 JSON 추가하고 해당 행의 모든 항목을 바꿉니다. 요청된 경우 소스 발췌문, 요약, 제한 사항, 이름 또는 GitHub 핸들로 모든 `TODO` 채웁니다. 행의 이전 키가 있는 경우 `debt` 에서 제거합니다. 제거되거나, 이름이 바뀌거나, `discontinued` 로 표시된 모델 IDs 에 대한 오래된 레코드를 제거합니다.

4. 동일한 PR 에서 `scripts/quality/catalog-drift/manifest.json` 의 공급자 프로브를 업데이트합니다. 해당하는 경우 예상 문구 또는 JSON 어설션, `excerpt.sha256_16` 및 `backs` 업데이트합니다. 공급자에게 프로브가 없는 경우 프로브를 추가하세요. 공급자 자체 도메인의 페이지 또는 API 에 공개 GET 사용하십시오. 오늘의 소스가 카탈로그와 모순되고 수정 사항이 기다려야 한다면 이를 숨기기 위해 `backs` 변경하지 마십시오. 문제와 PR 설명에서 그렇게 말하십시오. 문제가 완료된 것으로 종료된 후에도 프로브가 여전히 동일한 변경 사항을 감지하는 경우 감지기는 프로브가 여전히 이전 기준을 보고 있다고 설명합니다.
5. 두 검사를 모두 실행합니다.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR 를 열고 설명에 `Closes #<issue>` 추가합니다.

[무료 요금제 변경 사항을 보고하세요](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). 이슈 쓰기가 활성화되면 일일 감지기가 누구나 선택할 수 있는 `catalog-drift` 이슈를 엽니다.

---

## Pull 리퀘스트 체크리스트

- [ ] 테스트 통과 (`npm test`)
- [ ] 린팅 통과 (`npm run lint`)
- [ ] 빌드 성공 (`npm run build`)
- [ ] 새로운 공개 함수 및 인터페이스에 TypeScript 타입 추가
- [ ] 하드코딩된 시크릿 또는 대체 값 없음
- [ ] 공개 업스트림 자격 증명은 리터럴로 지정하지 않고 `resolvePublicCred()`를 통해 포함(참조: [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md))
- [ ] 오류 응답은 `buildErrorBody()` / `sanitizeErrorMessage()`를 통해 처리 — 응답 본문에 원시 스택 트레이스 포함 금지(참조: [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] 셸 명령어(`exec` / `spawn`)는 문자열 보간이 아닌 `env`를 통해 런타임 값을 전달
- [ ] 모든 입력을 Zod 스키마로 검증
- [ ] 사용자에게 영향을 주는 변경 사항의 경우 `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` 아래에 변경 로그 **조각** 추가(참조: [`changelog.d/README.md`](../../../changelog.d/README.md)) — `CHANGELOG.md`를 직접 편집하지 말 것. 조각은 릴리스 시점에 통합되며 PR 간 충돌이 발생하지 않음
- [ ] 문서 업데이트(해당하는 경우)
- [ ] 새로운 CodeQL / Secret-Scanning 경고가 생성되지 않았거나, 각 경고를 관련 `docs/security/` 문서를 참조한 기술적 근거와 함께 해제
- [ ] 하위 프로세스를 생성하는 라우트(`/api/mcp/`, `/api/cli-tools/runtime/`)를 `src/server/authz/routeGuard.ts`에서 `isLocalOnlyPath()`로 분류 — [엄격 규칙 #15](docs/security/ROUTE_GUARD_TIERS.md) 참조
- [ ] 커밋 메시지에 AI/봇 `Co-authored-by` 트레일러 포함 금지(엄격 규칙 #16) — 작업이 재사용된 인간 협업자는 표준 `Co-authored-by: Name <email>` 트레일러로 크레딧 표기

---

## 릴리스

릴리스는 `/generate-release` 워크플로를 통해 관리됩니다. 새 GitHub 릴리스가 생성되면 GitHub Actions를 통해 패키지가 **자동으로 npm에 게시됩니다**.

VPS 배포에는 `npm run build`가 아닌 `npm run build:release`를 사용하세요. 이 명령은 클린
재빌드를 수행하고, 번들을 `dist/`에 구성하며, `dist/BUILD_SHA` 센티널 파일을 작성합니다.
그런 다음 `dist/`를 원격 `app/` 디렉터리에 rsync하는 `/deploy-vps-*-cc` 스킬을 사용하세요.

---

## 도움 받기

- **건축학** : [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) 참조
- **API 참조** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) 참조
- **보안 문서** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **운영 문서** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **문제** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
