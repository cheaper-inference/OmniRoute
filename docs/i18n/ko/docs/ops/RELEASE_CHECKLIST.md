# Release Checklist (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> 자동화를 위해 Claude Code skills를 활용하는 간소화된 릴리스 흐름입니다.
>
> **릴리스 사이에 queue/branch를 green 상태로 유지하세요:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) 참고
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> 이를 주기적으로 실행하고 — 특히 이 체크리스트를 실행하기 전에 실행하면 — 릴리스 PR이 처음부터 green 상태로 시작합니다.

## TL;DR

```bash
# 1. 버전 업데이트 + CHANGELOG 생성 (skill)
/version-bump-cc patch    # 또는 minor/major

# 2. 로컬에서 품질 게이트 실행
npm run check              # lint + tests
npm run test:coverage      # 전체 커버리지 게이트 (60/60/60/60)

# 3. 빌드 및 스모크 테스트
npm run build
npm run test:e2e           # 선택 사항이지만 권장

# 4. 릴리스 생성 (skill)
/generate-release-cc

# 5. 배포 (skill)
/deploy-vps-both-cc        # 또는 akamai-cc / local-cc

# 6. 릴리스 증적 수집 (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51부터 기본값) — 요청 시 staged, 대체 수단으로 direct

`npm-publish.yml`은 기본적으로 **npm Trusted Publishing (OIDC)** 을 통해 게시합니다.
`stage-npm` job(github-hosted)은 GitHub의 id-token을 해당 실행을 위한 단기 npm
자격 증명으로 교환합니다. 따라서 저장소 secrets에 장기 npm token이나 2FA 프롬프트가
필요하지 않으며 provenance가 첨부됩니다.
이는 2FA를 건너뛰는 token이 폐기되는 현재 npm 제재에 대한 우회 수단입니다.
token이 유출되어도 단독으로 게시할 수 없다는 WS1.3 보장을 유지하면서,
v3.8.48까지 프로젝트가 사용하던 완전 자동화 흐름을 복원합니다.

**일회성 설정(owner):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). 이 설정이 존재하기 전에는 자동 단계가 `ENEEDAUTH`와 함께 실패합니다.
`publish_mode=staged`(아래 참조) 또는 `direct`로 다시 dispatch하세요.

게시하지 않고 tarball과 설치 matrix를 검증하려면 candidate ref에서 `dry_run=true`로
`npm-publish.yml`을 dispatch하세요. 실행 summary에 SHA-256이 기록됩니다.

### Staged publishing (요청 시 — `publish_mode=staged`)

npm-publish workflow는 더 이상 직접 게시하지 않습니다. 먼저 packed tarball을
부팅하고(`check:pack-boot`), 그다음 `npm stage publish`를 실행합니다. 정확한 bytes는
registry에 보관되지만, **owner가 승인하기 전까지 설치할 수 없습니다.**
human 2FA 게이트는 proof 이전이 아니라 이후로 이동했습니다.

**workflow가 green 상태가 된 후 owner의 흐름:**

1. `npm stage list omniroute` — stage id를 찾습니다(workflow summary에도 출력됨).
2. staged bytes를 검증합니다(권장): `npm stage download <id>`를 실행한 다음,
   다운로드한 tarball을 임시 prefix에 설치하고 부팅합니다(`npm run check:pack-boot`는
   CI에서 동일한 pack→install→boot verdict를 자동화합니다).
3. `npm stage approve <id>` — 2FA 프롬프트가 곧 publish입니다. `npm stage reject <id>`는 폐기합니다.
4. 게시 후 net: 게시 후 verifier(v3.8.49 계획의 WS1.4)는 public registry에서
   게시된 버전을 clean container에 설치하고 부팅합니다.

**긴급 대체 수단:** `workflow_dispatch`에서 `publish_mode=direct`를 사용하면
기존의 즉시 `npm publish`로 복원됩니다(스테이징 자체에 문제가 있는 경우에만 사용하고,
그 이유를 기록하세요).

**일회성 강화(owner, npmjs.com):** `omniroute`의 Trusted Publisher를
stage-only mode로 구성하여 유출된 장기 token으로 어디서든 `npm publish`를 직접
실행할 수 없도록 하세요 — CI는 stage만 수행할 수 있고, owner의 2FA만 릴리스를
실행합니다.

**손상된 artifact 대응 절차(변경 없음):** 기본 대응으로
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"`를 사용하세요
(몇 분 내 처리 가능하며 되돌릴 수 있음). `npm unpublish`는 72시간 이내이고
dependent가 없는 기간에만 사용하며, 첫 번째 조치로 사용하지 마세요. Docker에서는
version tag를 절대 다시 작성하지 마세요 — rollback은 `latest`를 마지막으로 정상인
digest로 다시 지정하는 것입니다.

**Docker Hub `latest`(모든 stable SemVer publish에서 필수):**
`docker-publish` workflow는 **`X.Y.Z`와, `should-promote-latest.sh`가 이것이 가장
높은 stable SemVer라고 판단하는 경우 `:latest`를 모두** 동일한 digest로 tag해야 합니다.
job 후에는 Hub `latest` digest가 새 SemVer digest와 일치하고 `last_updated`가
변경되어야 합니다. 릴리스 노트가 git에만 존재하는 수정 사항을 언급하는 동안
`:latest`를 이전 build에 남겨두지 마세요. Compose quickstart는 `:latest`를 사용하고,
GitOps는 계속 `X.Y.Z`를 pin해야 합니다. [Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) 및 #10317을 참고하세요.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub는
repository를 namespace 간에 이동할 수 없으므로 `diegosouzapw/omniroute`는 pull
history와 모든 release를 유지합니다. `docker-publish`의 `mirror-org-dockerhub` job은
각 released version(및 promoted된 경우 `:latest`)을
`ghcr.io/cheaper-inference/omniroute`에서 organization repository로 복사합니다.
이 작업에는 `DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets가 필요합니다. 이 secrets가 없으면 job은
"Docker Hub org mirror skipped" warning과 함께 green 상태를 유지하며 다른 registry는
정상적으로 publish됩니다. 나중에 released version을 게시하려면
**Actions → Mirror Docker image to the Docker Hub org → Run workflow**를 실행하고
`version=X.Y.Z`를 지정하세요(가장 높은 stable version인 경우 `promote_latest`도 지정).
기존 images를 복사할 뿐 rebuild는 수행하지 않습니다. 해당 repository의 Docker Hub
overview는 수동으로 설정합니다. 이를 수정하는 API가 Organization Access Token을
거부하기 때문입니다.

동일한 workflow는 2027-06-30까지 모든 release를 legacy GHCR package
`ghcr.io/diegosouzapw/omniroute`에도 복사합니다. 따라서 여기에 계속 pin된 설치도
업데이트됩니다. 해당 index에는 "moved to `ghcr.io/cheaper-inference/omniroute`"라는
description이 포함됩니다. 이 작업에는 `GHCR_LEGACY_TOKEN` secret이 필요합니다
(`diegosouzapw`의 `write:packages` 권한이 있는 classic personal access token).
이 token이 없으면 "Legacy GHCR mirror skipped" warning과 함께 해당 job이 skip됩니다.

## Hotfix 빠른 경로 (레이블 `hotfix`)

`hotfix` 레이블이 지정된 PR은 대규모 CI 매트릭스(9-샤드 E2E, 커버리지 래칫,
quality-gate, quality-extended)를 건너뛰고 빠르고 신호가 높은 게이트인 build,
unit shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
및 tarball 부트 스모크(`check:pack-boot`)를 유지합니다. 목표는 약 33분 대신
≤15분 내에 통과 상태가 되는 것입니다.

**진입 정책 — 네 가지 모두 필수 (Chromium/VS Code/Node 비상 경로를 모델로 함):**

1. **심각도**: 프로덕션이 중단된 상태 — 게시된 아티팩트가 부팅 시 크래시하거나 /
   보안 수정이거나 / 해당 릴리스의 모든 사용자가 영향을 받는 경우입니다. "중요함"은 "중단됨"이 아닙니다.
2. **권한**: 리포지토리 소유자만 `hotfix` 레이블을 적용합니다. 레이블 자체가 승인입니다 — 캠페인 PR에 절대
   직접 적용하지 마세요.
3. **증거**: PR 본문에 이전의 완전히 통과한 대규모 실행(건너뛴 작업이 재검증할 스위트)과 수정 사항 자체의
   실패 후 통과 테스트 링크가 있어야 합니다.
4. **범위**: 체리픽 전용 — 최소한의 수정만 허용하며, 리팩터링이나 부수적인 변경은 허용하지 않습니다.

건너뛴 커버리지/래칫 영역은 릴리스 브랜치에서 다음 전체 실행 시 재검증됩니다
(지속적인 release-green) — 이 경로는 WAITING을 건너뛸 뿐, 검증을 건너뛰지 않습니다.
테스트 전용 diff(`tests/` 아래의 모든 파일이며 `tests/e2e/` 아래는 없음)는 레이블 없이
자동으로 E2E 매트릭스를 건너뜁니다.

## 상세 체크리스트

### 릴리스 전

- [ ] 이 릴리스를 대상으로 한 모든 PR이 `release/vX.Y.0`에 병합됨
- [ ] 이 버전에 대한 모든 미해결 Linear/issue 항목이 종료되었거나 다음 마일스톤으로 이동됨
- [ ] `release/vX.Y.0` 브랜치의 CI가 통과함
- [ ] 코드에 `TODO(release)` 마커가 없음: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker 기본 이미지가 최신 상태임 (현재 `node:24.15.0-trixie-slim`)

### 버전 및 변경 로그

- [ ] `/version-bump-cc <patch|minor|major>` 실행 (Claude Code skill)
  - `package.json`, `electron/package.json`의 버전을 올림
  - 마지막 태그 이후 git 커밋으로부터 `CHANGELOG.md`를 재생성함
  - README.md 배지를 업데이트함
- [ ] `CHANGELOG.md`를 수동으로 검토하고 필요한 경우 커밋 메시지를 정리함
- [ ] `CHANGELOG.md`의 최신 semver 섹션이 `package.json` 버전과 일치함
- [ ] 향후 작업을 위해 `## [Unreleased]`를 첫 번째 변경 로그 섹션으로 유지함
- [ ] `docs/openapi.yaml` 업데이트 → `info.version`이 `package.json` 버전과 일치해야 함

### 코드 품질

- [ ] `npm run lint` — 오류 0개 (경고는 기존 항목)
- [ ] `npm run typecheck:core` — 문제 없음
- [ ] `npm run typecheck:noimplicit:core` — 문제 없음 (strict)
- [ ] `npm run check:cycles:ratchet` — 고정된 `metrics.cycles` 상한 이내 (`check:cycles`를 단독으로 실행하면 모든 사이클에서 1로 종료됨, #15281)
- [ ] `npm run check:any-budget:t11` — 예산 이내
- [ ] `npm run check:route-validation:t06` — 문제 없음
- [ ] `npm run check:node-runtime` — 지원 런타임 하한 충족 (`src/shared/utils/nodeRuntimeSupport.ts`의 `SUPPORTED_NODE_RANGE`에 따라 `>=22.22.2 <23`, `>=24.0.0 <27`; `package.json`의 `engines`와 일치)

### 테스트

- [ ] `npm run test:unit` — 통과
- [ ] `npm run test:vitest` — 통과 (MCP 서버, autoCombo, 캐시)
- [ ] `npm run test:coverage` — 60/60/60/60 게이트 충족 (문장/라인/함수/분기)
- [ ] `npm run test:integration` — 통과 (변경 사항이 DB / 핸들러에 영향을 주는 경우)
- [ ] `npm run test:combo:matrix` — 통과 (콤보 전략 매트릭스: 공개 라우팅 전략 22개의 선택 결정을 결정론적으로 검증함; 콤보 라우팅, 전략 해석 또는 폴백 로직을 변경할 때 실행)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **선택 사항/수동 실행** (게이트가 적용된 실제 업스트림 스모크 테스트; VPS `root@192.168.0.15`에서 읽기 전용 DB 스냅샷을 가져옴; 실제 공급자를 호출하고 크레딧을 사용함; CI에서는 실행되지 않음; 게이트 없이 정상적으로 건너뜀)
- [ ] `npm run test:combo:live:vps` — **선택 사항/수동 실행** (Phase-3 VPS 라이브 스모크 테스트: 일반 Node ESM을 통해 라이브 `.15` 서버에 대해 7개의 HTTP 시나리오 실행; `ssh root@192.168.0.15` 필요; `__live_test__*` 콤보만 생성/삭제함; 실제 공급자를 호출함; CI에서는 실행되지 않음)
- [ ] `npm run test:e2e` — 통과 (UI 변경)
- [ ] `npm run test:protocols:e2e` — 통과 (MCP/A2A 변경)
- [ ] `npm run test:ecosystem` — 통과

### Hooks (Husky 검증)

Husky 훅은 `.husky/`에 있으며 git 작업 시 자동으로 실행됩니다.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** 빠른 결정론적 게이트 — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13 활성화됨). 의도적으로 `test:unit`을 제외함 (느림; CI의 `test-unit` 작업에서 처리됨).
  - 릴리스 브랜치를 푸시하기 전에 `npm run test:unit`을 수동으로 실행하세요.

훅이 실패하면 `--no-verify`로 우회하지 말고 근본 원인을 수정하세요.

### Conventional Commits

릴리스 대상인 모든 커밋은 `type(scope): subject` 형식을 따라야 합니다.

**유효한 유형:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**유효한 범위:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

호환성이 깨지는 변경: `BREAKING CHANGE:` 푸터를 추가하거나 scope 뒤에 `!`를 추가합니다 (예: `feat(api)!: drop /v0`).

### 문서

- [ ] `npm run check:docs-sync` 통과 (pre-commit에서 자동 실행)
- [ ] `npm run check:docs-all` 통과. 해당 advisory `check:deprecated-versions`는 OmniRoute에 명시적으로 귀속된 버전(3.6.x 이하)을 플래그하고 날짜는 무시합니다.
- [ ] `npm run check:env-doc-sync`가 0으로 종료 — 코드 ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` 환경 변수 계약이 유지됨
- [ ] `npm run check:doc-links`가 0으로 종료 — 구조 조정 후 손상된 내부 마크다운 참조가 없음
- [ ] `docs/architecture/ARCHITECTURE.md`에서 스토리지/런타임 불일치 검토
- [ ] `docs/guides/TROUBLESHOOTING.md`에서 환경 변수 및 운영 불일치 검토
- [ ] `.env.example`이 변경된 경우: `docs/reference/ENVIRONMENT.md` 업데이트
- [ ] 새 기능에 UI가 있는 경우: `docs/guides/USER_GUIDE.md`에 해당 기능 언급
- [ ] 새 기능에 API가 있는 경우: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` 업데이트
- [ ] 새 기능이 모듈인 경우: 전용 `docs/<MODULE>.md`가 존재
- [ ] 호환성이 깨지는 변경인 경우: `docs/guides/TROUBLESHOOTING.md`에 마이그레이션 참고 사항 추가

### i18n

- [ ] `npm run i18n:check`가 0으로 종료 — 번역 상태(`.i18n-state.json`)가 원본 문서와 동기화됨 (strict 모드에서 드리프트된 원본이 없음; warn-mode advisory는 마지막 순간의 문서 수정에 허용되지만, 태그 생성 전에는 0이어야 함)
- [ ] `npm run i18n:check-ui-coverage`가 0으로 종료 — 모든 UI 로케일이 80% 커버리지 하한 이상
- [ ] `npm run i18n:sync-ui:dry`가 66개 대상 로케일 전체에서 누락된 키 0개를 보고 (원본인 `en`을 제외한 모든 로케일)
- [ ] 원본 영어 문서가 변경된 경우, 태그 생성 전에 `npm run i18n:run` 실행 (`.env`에 `OMNIROUTE_TRANSLATION_API_KEY` 필요)
- [ ] 번역 기여가 사소한 경우 다음 릴리스로 미룰 수 있음 (CHANGELOG에 기록)

### 데이터베이스 마이그레이션

- [ ] `src/lib/db/migrations/`에 새 파일이 있는 경우:
  - [ ] 각 마이그레이션은 멱등성 보장 (`CREATE TABLE IF NOT EXISTS` 등)
  - [ ] 마이그레이션이 트랜잭션으로 래핑됨
  - [ ] 올바르게 번호가 지정됨 (시퀀스에 누락 없음)
- [ ] 새로 설치한 환경에서 테스트: `~/.omniroute/omniroute.db`를 삭제하고 `npm run dev` 실행
- [ ] 기존 설치 환경에서 테스트: DB를 백업하고 마이그레이션을 실행한 후 스키마 확인
- [ ] 마이그레이션에서 테이블을 다시 작성하는 경우 WAL 파일(`-wal`, `-shm`)이 올바르게 처리됨

### 프로바이더 카탈로그 (Zod 검증)

- [ ] `src/shared/constants/providers.ts` Zod 스키마가 로드 시 유효함
  - [ ] 모든 프로바이더에 필수 필드(`id`, `label`, `kind` 등)가 있음
  - [ ] 새 무료 프로바이더에 `freeNote`가 제공됨
  - [ ] OAuth 프로바이더에 `src/lib/oauth/constants/oauth.ts`에 등록된 `oauthConfig`가 있음
- [ ] 새 프로바이더를 추가한 경우: `open-sse/executors/`에 해당 executor가 있음
- [ ] OpenAI 형식이 아닌 경우: `open-sse/translator/`에 translator가 있음
- [ ] 모델이 `open-sse/config/providerRegistry.ts`에 등록됨
- [ ] `tests/unit/`의 단위 테스트에서 프로바이더 분류 및 라우팅을 다룸

### 데스크톱 (Electron)

`electron/`이 변경된 경우:

- [ ] `npm run electron:smoke:packaged` 통과
- [ ] `:win`, `:mac`, `:linux` 중 하나 이상에 대해 빌드 테스트
- [ ] 코드 서명 인증서가 만료되지 않음 (서명하는 경우)
- [ ] `electron/package.json` 버전이 루트 `package.json`과 일치
- [ ] `stable`로 릴리스하는 경우 자동 업데이트 채널 포인터 업데이트

### 빌드 레이아웃

리포지토리는 서로 다른 세 개의 출력 디렉터리를 사용합니다 — 절대 혼동하지 마세요:

| 디렉터리  | 용도                                               | 추적 여부           |
| --------- | -------------------------------------------------- | ------------------- |
| `src/`    | 애플리케이션 소스 (TypeScript / TSX)               | 예                  |
| `.build/` | 빌드 중간 산출물 — `next build` 출력 (`distDir`)   | 아니요 (gitignored) |
| `dist/`   | 배포 가능한 npm 번들 — `assembleStandalone`이 조립 | 아니요 (gitignored) |

> **운영자 참고:** 원격 VPS 이미지 디렉터리는 계속 `/usr/lib/node_modules/omniroute/app/`입니다.
> 변경된 것은 **리포지토리 내부** 빌드 출력뿐입니다 (`app/` → `dist/`). 배포 skill은
> `dist/` 내용을 원격 `app/` 디렉터리로 rsync하므로 VPS 경로를 변경할 필요가 없습니다.

**단일 빌드 흐름:**

```
npm run build:release
  └─ rm -rf .build dist          (정리)
  └─ next build → .build/next/   (중간 산출물)
  └─ assembleStandalone          (standalone + static + public + natives를 dist/로 복사)
  └─ dist/BUILD_SHA 작성         (HEAD 센티널)
```

배포를 위해 `npm run build` 실행 후 별도로 `npm run build:cli`를 실행하지 마세요 — 한 번의 명령으로 정리된 재빌드와 센티널을 수행하는 `npm run build:release`를 사용하세요.

### 산출물 검증

- [ ] `npm run build:release` 성공 및 `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact`가 깨끗함 — `app.__qa_backup`, `scripts/scratch`, `package-lock.json` 또는 기타 로컬 잔여물이 없음
- [ ] 빌드 후 `dist/server.js`가 존재
- [ ] 선택적 로컬 패키징 런타임 스모크: `npm run dev:candidate -- build` 실행 후 `npm run dev:candidate -- validate`를 실행하면 격리된 `DATA_DIR`에서 패키징된 tarball을 부팅하고 `/api/health` + `/v1/models`를 확인합니다 (자세한 내용은 [기여 골든 패스](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop))

### 태그 생성 및 릴리스

- [ ] `/generate-release-cc` 실행 (Claude Code skill):
  - `vX.Y.Z` 태그 생성
  - 태그와 브랜치 푸시
  - 변경 로그 본문으로 GitHub Release 생성
  - Electron 설치 프로그램 첨부 (빌드된 경우)
- [ ] 또는 수동 실행:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### 배포

배포 skill은 가벼운 rsync 흐름을 사용합니다 — `npm pack`이나 `npm i -g`를 사용하지 않습니다:

- [ ] 대상에 맞는 배포 스킬을 사용합니다:
  - `/deploy-vps-local-cc` — 로컬 VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — 둘 다
- [ ] 배포 전에 `dist/BUILD_SHA` == `git rev-parse --short HEAD`인지 확인합니다
- [ ] `node_modules`가 실제로 존재하는 곳에서 빌드해야 합니다(메인 체크아웃 또는 `npm ci`가 실행된 worktree — 심볼릭 링크된 worktree는 사용하지 않음)
- [ ] 배포된 인스턴스를 스모크 테스트합니다:
  - `/dashboard/health` 열기 → 버전 문자열이 릴리스와 일치하는지 확인
  - 알려진 공급자를 대상으로 `/v1/chat/completions` 요청 실행
  - `/api/monitoring/health`가 `CLOSED` 회로 차단기를 반환하는지 확인
  - MCP 전송이 응답하는지 확인(`/mcp` HTTP, `/mcp-sse` SSE)

### 릴리스 후

- [ ] `/capture-release-evidences-cc` 실행(Claude Code 스킬)
  - 새 기능의 WebP 스크린샷/녹화 캡처
  - 릴리스 노트 / 블로그 게시물에 첨부
- [ ] 릴리스 공지를 GitHub Discussions / Discord에 게시
- [ ] 다음 버전을 위한 마일스톤 생성
- [ ] 중요 릴리스인 경우: 토론을 고정하거나 인앱 배너용 `news.json`에 게시

### Radar 공개 출시 게이트

Radar 공지는 의도적으로 `active: false`로 커밋되어 있습니다. 다음 모든 항목이 입증된 후 별도의 변경을 통해 활성화합니다:

- [ ] 누적된 모든 Radar PR이 병합되고 릴리스 기준 CI가 통과함
- [ ] 배포 후 Radar 화면이 기본적으로 표시되고 피드 동기화가 옵트인 전까지 유휴 상태인지 확인
- [ ] 지정된 Radar 호스트에서 `GET /planos`, `/termos`, `/privacidade`, `/reembolso`를 스모크 테스트
- [ ] 운영자 신원/연락처/주소와 소유자가 승인한 법률 검토를 비공개 서비스에 기록
- [ ] 테스트 모드에서만 Stripe Checkout 및 서명된 웹훅 실행
- [ ] 승인된 발신자/도메인으로 암호화된 트랜잭션 이메일 전송 1건 실행
- [ ] 백업 복원을 입증하고, 감독하에 예산이 제한된 연구 실행 1건 수행
- [ ] 기부 증거를 수락하기 전에 BRL/PIX 검토 정책 승인
- [ ] 앞선 게이트를 통과한 후에만 공개 Checkout을 활성화하고, 새 `news.json` ID 활성화
- [ ] Home 배너가 현지화된 문구를 사용하는지 확인하고, 이전 ID를 해제한 후 새 ID가 다시 표시되는지 확인

## 임베디드 서비스 스모크 테스트 (v3.8.4+)

임베디드 서비스 변경 사항이 포함된 릴리스를 제공하기 전에 다음을 확인합니다.

### 새 DB 부팅 (마이그레이션 충돌 감지 — v3.8.4 핫픽스 이후 추가)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — 부팅을 위해 10초 대기
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'`이 `"9router"`를 반환하는지 확인 (404 아님, 500 아님). 마이그레이션 `071_services.sql`이 적용되고 행이 시드되었는지 확인합니다.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"`이 3개 행을 반환하는지 확인합니다.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"`가 2개 행을 반환하는지 확인합니다 (`070_webhooks_kind_metadata.sql`이 적용되었는지 검증).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts`가 통과하는지 확인 — 향후 충돌을 방지합니다.

### 9Router

- [ ] `POST /api/services/9router/install`이 2분 이내에 `installedVersion`과 함께 200을 반환하는지 확인
- [ ] `POST /api/services/9router/start`가 30초 이내에 200 및 `state: "running"`을 반환하는지 확인
- [ ] `GET /api/services/9router/status`가 `health: "healthy"`를 보고하는지 확인
- [ ] `"model": "9router/auto/..."`를 사용한 `POST /v1/chat/completions`가 200을 반환하는지 확인 (9Router를 통한 엔드투엔드 라우팅)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard`가 프록시 내부에 9Router 네이티브 UI를 렌더링하는지 확인 (직접적인 `127.0.0.1:port` iframe 없음)
- [ ] `POST /api/services/9router/rotate-key`가 `{ keyRotated: true }`를 반환하고 서비스가 정상적으로 재시작되는지 확인
- [ ] `POST /api/services/9router/stop`이 200 및 `state: "stopped"`를 반환하는지 확인
- [ ] `GET /api/services/9router/logs?tail=50`이 최근 행을 포함하는 `snapshot` 이벤트가 있는 SSE 스트림을 반환하는지 확인
- [ ] PATH에 `npm`이 없는 환경에서 설치할 경우 스택 트레이스가 아닌 친화적인 오류 메시지와 함께 500을 반환하는지 확인

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install`이 2분 이내에 200을 반환하는지 확인
- [ ] `POST /api/services/cliproxy/start`가 30초 이내에 200 및 `state: "running"`을 반환하는지 확인
- [ ] `GET /api/services/cliproxy/status`가 `health: "healthy"`를 보고하는지 확인
- [ ] `POST /api/services/cliproxy/stop`이 200 및 `state: "stopped"`를 반환하는지 확인
- [ ] `GET /api/services/cliproxy/logs?tail=50`이 SSE 스트림을 반환하는지 확인

### 보안 회귀 테스트

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start`가 `403 LOCAL_ONLY`를 반환하는지 확인
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start`가 `403 LOCAL_ONLY`를 반환하는지 확인
- [ ] `/api/services/*`의 오류 응답에 `err.stack` 또는 절대 파일 경로가 포함되지 않는지 확인

## v3.8.0+ 확인 항목

v3.8.x 릴리스를 제공하기 전에 다음 추가 항목을 확인합니다.

- [ ] `omniroute --tray`가 macOS에서 부팅되는지 확인 (`~/.omniroute/runtime/`에 systray2 설치)
- [ ] `omniroute --tray`가 Linux에서 부팅되는지 확인 (DISPLAY 필요; 설정되지 않은 경우 정상적으로 오류 처리)
- [ ] `omniroute --tray`가 Windows에서 부팅되는지 확인 (PowerShell NotifyIcon, 추가 바이너리 없음)
- [ ] `omniroute config tray enable`이 자동 시작 항목을 생성하고, 비활성화하면 제거하는지 확인
- [ ] `npm install -g omniroute@<this-version>`이 치명적인 종료 없이 postinstall을 실행하는지 확인
- [ ] 업데이트 경로에서 선택적 종속성이 유지되는지 확인: `omniroute update --apply` 및 자동 업데이트 프로그램이
      `npm install -g … --include=optional`을 실행하여 `optionalDependencies`(better-sqlite3,
      keytar, tls-client 및 llmlingua SLM 스택: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`)이 업데이트 후에도 유지되어야 합니다. ultra `modelPath` SLM 계층에는
      tinybert 모델도 필요하며, 최초 사용 시 `${DATA_DIR}/models/llmlingua`에 자동으로 다운로드됩니다. Postinstall
      (`scripts/build/colocateOptionals.mjs`)은 이후 SLM 선택적 종속성 폐쇄를
      `dist/node_modules`에 함께 배치하여 워커가 단일 `@huggingface/transformers` ^4.2.0
      인스턴스를 확인하도록 합니다 — 독립 실행형 trace 번들은 transformers만 포함하고 동적으로 가져오는
      선택적 종속성은 포함하지 않으므로, 이 과정이 없으면 워커가 루트의 transformers를 사용하여
      llmlingua-2를 로드하고 SLM 계층이 조용히 fail-open됩니다.
- [ ] `.env` 없이도 `omniroute status`가 작동하는지 확인 (CLI 토큰 경로, loopback 전용)
- [ ] `curl http://localhost:20128/api/shutdown`이 401을 반환하는지 확인 (항상 보호되는 경로)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse`가 401을 반환하는지 확인 (loopback 가드)
- [ ] 최초 실행 시 SQLite 런타임이 `bundled`로 확인되는지 확인 (플랫폼에 맞는 bundled 바이너리 유효)
- [ ] `node_modules/better-sqlite3`를 삭제하면 SQLite 런타임이 `runtime`으로 폴백되는지 확인
- [ ] Smart MCP 필터가 실제 `playwright-mcp browser_snapshot` 출력을 압축하는지 확인 (50% 이상 감소)
- [ ] `skills/omniroute*/SKILL.md` 파일 10개 모두 raw GitHub URL을 통해 공개적으로 가져올 수 있는지 확인
- [ ] 새로 설정할 때 온보딩 마법사에 "How It Works" 계층 투어 단계가 표시되는지 확인
- [ ] 홈 대시보드 계층 범위 위젯에 구성됨/활성 개수가 표시되는지 확인

---

## 3.9.0 LTS 분기 생성 (3.8.58에서 리허설)

v3.8.59 이후의 다음 버전은 3.9.0이며, 이 버전의 끝점에서 장기 유지 브랜치 두 개가 생성됩니다:
`stable/v3` (v3 LTS 라인, npm `latest`) 및 `develop` (v4, 4.0.0으로 증가, npm
`nightly`). 브랜치/채널 모델, forward-port 및 레이블은
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md)에 있으며, 계획은 [ROADMAP](../../ROADMAP.md)의
3단계에 있습니다. 분기 생성은 한 번만 실행됩니다.
3.8.58에서는 포크에서 처음부터 끝까지 리허설하고, 3.8.59에서는
[LTS GO/NO-GO 체크리스트](./LTS_GO_NO_GO.md)로 마무리합니다.

### 드라이 런 (읽기 전용, 언제든 안전하게 실행 가능)

```bash
npm run release:dry-run-lts-cut                       # 실제 분기 생성: HEAD에서 3.9.0, 이전 태그는 v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # 소스 커밋 고정
```

`scripts/release/dry-run-lts-cut.mjs`는 아무것도 실행하지 않습니다. git과
`gh`를 읽고 전체 시퀀스를 출력합니다 — 사전 조건(소스 확인, 소스 저장소에 전체 이력이
있는지 확인 — 얕은 클론은 `stable/v3`를 푸시할 수 없습니다. 수신 측에서 첫 번째 graft된
부모에서 pack을 거부하므로 전체 클론에서 분기 생성 작업을 실행하거나 먼저
`git fetch --unshallow origin`을 실행해야 합니다 — 이전
태그 존재 여부, `package.json`이 대상 버전인지 여부, `release-freeze` 이슈가 열려 있는지,
기존 릴리스 브랜치에 열린 `Release branch not green` 이슈가 없는지
확인 — 존재하지 않는 브랜치는 `?` 알 수 없음으로 보고되며, 절대 green으로
보고되지 않음 — omni-queue가 릴리스 PR을 병합하는지 확인(G11:
`config/merge-queue/config.json`이 유효하고, 해당 `bases`가 릴리스 브랜치를
관리하며, `mode`가 `live`이고, 해당 레이블이 존재함), `release/*` 규칙 집합이
여전히 삭제와 강제 푸시를 차단하는지 확인, 그리고
`stable/v3`와 `develop`이 아직 존재하지 않는지 확인), 두 브랜치 단계,
어떤 dormant-workflow 트리거와 `if:` 조건이 참이 되는지(그리고 어떤 조건이
저장소 변수에 의해 계속 제한되거나 정식 저장소에 고정되는지), 예상되는 dist-tag
(`latest` → 3.9.0, `next` 및 `nightly`는 비어 있음) 및 롤백을 출력합니다.
종료 코드 `0` = `RESULT: READY`, `1` = 차단 사전 조건 실패(`✗`),
`2` = 사용법 오류입니다. `--advisory <id,...>`는 검사를 경고(`!`)로
낮추지만 해당 검사를 숨기지는 않습니다.

3.9.0 릴리스 동결이 아직 열려 있는 동안 실제 분기 생성 작업의 드라이 런을 실행하세요 —
브랜치는 태그 생성 후, 12c 단계에서 동결을 해제하기 전에 생성됩니다.

### 3.8.58 리허설 (포크에서만)

```bash
# 1. 리허설 매개변수를 사용하여 현재 끝점에서 드라이 런
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK 원격 저장소를 대상으로 실행 (origin 또는 URL이 정식 저장소인 모든 원격 저장소는
#    거부됨; 각 단계에서 터미널을 통해 확인을 요청함)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. 포크에서 dormant workflow를 실행 (드라이 런에서 정식 저장소 고정이 보고된 경우
#    workflow_dispatch 사용), 그런 다음 롤백
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop 증가 커밋은 git plumbing을 사용하여 생성되며(working tree에는 아무런 변경도
가하지 않음), cycle-open 커밋과 동일한 다음 5개 파일을 증가시킵니다:
`package.json`, `open-sse/package.json`, `electron/package.json`,
`package-lock.json` 및 `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG 섹션과 해당 i18n 미러는 이후 `develop`에서 첫 번째 PR을 생성하기 전에
열립니다. 이 스크립트는 npm dist-tag를 절대 변경하지 않습니다 — dist-tag는
스크래치 패키지에서 리허설하세요.

### PR 미리 보기 아티팩트 (한 번 빌드하고 동일한 바이트를 승격)

`.github/workflows/preview-artifact.yml`은 PR 헤드에서 하나의 프로덕션 tarball을
빌드하고 동일한 빌드를 검증합니다(#8084 슬라이스 (a)). 동일 저장소의 PR만
대상으로 하며, 아무것도 게시하지 않습니다.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # 또는 preview-artifact 레이블 추가
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # 미리 보기 설치
```

실행 과정에서는 `npm ci`, `npm run build:release`,
`npm run check:pack-artifact`를 실행하고 tarball을 패키징한 뒤,
`npm run check:pack-boot`(가짜 시크릿, 임시 데이터 디렉터리)를 실행합니다. 그런 다음
다시 패키징하고 다이제스트가 동일하지 않으면 실패합니다. 이후
`artifact-identity.json`(헤드 SHA, 베이스 SHA, lockfile 해시, 플랫폼, 아키텍처,
Node ABI, 번들러, 빌드 정책 —
`scripts/release/artifact-identity.mjs`)을 기록하고 별도의 작업에서 tarball을
증명합니다. 미리 보기 버전을 승격한다는 것은 해당 tarball을 설치하는 것을 의미합니다.
소스에서 절대 다시 빌드하지 마세요.

### 분기 생성 (3.9.0, GO 이후)

1. GO를 [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md)에 기록합니다.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0`을 실행하여 `RESULT: READY`가
   출력되는지 확인합니다.
3. 드라이 런에서 출력하는 명령을 사용하여 `origin`에 수동으로 브랜치를 생성합니다 —
   스크립트는 `origin`으로 푸시하는 것을 거부합니다. 검토된 develop 커밋을 재사용하려면
   먼저 포크를 대상으로 3.9.0 끝점에서 `--execute` 리허설을 실행하세요. 이 명령은
   두 SHA를 출력하며, 동일한 커밋을 푸시할 수 있습니다:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. 첫 번째 PR이 도착하기 전에 `stable/v3` 및 `develop`을 보호합니다(규칙 집합 + 병합 큐).
5. 비활성화된 워크플로는 브랜치가 존재하면 활성화됩니다: `forward-port.yml`(`stable/v3`에
   푸시), `validate-stable-pr.yml`(`stable/v3` 대상 PR), `nightly-v4-build.yml`
   (`develop` 빌드). 정식 운영을 시작하기 전에 저장소 시크릿 `secrets.FORWARD_PORT_TOKEN`을
   설정해야 합니다(그래야 CI가 포워드 포트 PR에서 실행됨). 야간 퍼블리싱은 소유자가 저장소
   변수 `vars.NIGHTLY_PUBLISH`를 `true`로 설정하고 npm Trusted Publishing이
   `nightly-v4-build.yml`을 승인할 때까지 비활성 상태로 유지됩니다. 채널 확인 로직은
   `scripts/release/dist-tag.mjs`에 있으며, `npm-publish.yml`에서도 동일한 확인 로직을
   사용합니다.
6. 채널을 확인합니다: `npm view omniroute dist-tags --json`의 `latest`가 3.9.0으로 표시되고 v4가
   퍼블리시될 때까지 `next` / `nightly`가 없어야 합니다.
7. 필요한 경우 롤백합니다: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   및 `npm dist-tag add omniroute@3.8.59 latest`.

---

## 롤백

릴리스에 치명적인 문제가 있는 경우:

1. `gh release edit vX.Y.Z --prerelease` (최신 릴리스가 아닌 것으로 표시)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (아직 사용자가 채택하지 않은 경우에만)
3. 또는: `release/vX.Y.0`에서 핫픽스 → 패치 릴리스 `vX.Y.(Z+1)`
4. GitHub Discussions와 Discord를 통해 즉시 알립니다

## 엄격한 규칙

- `main`에 직접 커밋하지 않습니다
- `main` 또는 `release/*` 브랜치에 `git push --force`를 사용하지 않습니다
- Husky 훅을 건너뛰지 않습니다 (`--no-verify`)
- 시크릿, 자격 증명 또는 `.env` 파일을 커밋하지 않습니다
- 커버리지는 ≥60/60/60/60(문장/라인/함수/분기)을 유지해야 합니다
- `src/`, `open-sse/`, `electron/` 또는 `bin/`의 프로덕션 코드를 변경할 때는 항상 테스트를 포함하거나 업데이트합니다

## 자동 동기화 검사

PR을 열기 전에 로컬에서 문서 동기화 가드를 실행합니다:

```bash
npm run check:docs-sync
```

CI에서도 `.github/workflows/ci.yml`의 lint 작업에서 이 검사를 실행합니다.
