# Quality Gates Reference (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

이 문서는 OmniRoute의 모든 CI 품질 게이트에 대한 공식 참조 문서입니다.
각 게이트의 설명, 검증 대상, 실행되는 CI 작업, 래칫 기준선 또는 통과/실패 정책의 사용 여부,
빌드 차단 여부 또는 권고 사항인지 여부를 설명합니다.

간략한 요약과 허용 목록 정책은 `AGENTS.md`의 "Quality Gates & Ratchets" 섹션을
참조하세요. 동일한 시스템에 대한 중요도 평가, 성숙도 분류 및 도구에 구애받지 않는
복제 계획은 [Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md)을 참조하세요.

---

## 게이트 인벤토리 및 실행 프로필

### 후보 승인

CI 및 Quality Gates 워크플로는 각각 안정적인 판정인 `Gate / CI`와
`Gate / Quality`를 출력합니다. 버전이 지정된 승인 정책은 모든 업스트림 작업을 필수 또는 권고로 열거합니다. 적용 가능한 필수 작업은 성공해야 합니다. 누락, 취소, 건너뜀, 대기 중 및 알 수 없는 결과로는 PASS를 확정할 수 없습니다. 유효한 docs-only 또는 catalog-only 분류를 통해 코드 레인을 적용할 수 없게 만들 수 있습니다.
코드가 없는 PR은 대신 조건 `pr-without-code`의 `test-doc-pinned` 작업을 충족해야 합니다.
초안 PR은 승인된 후보가 아닙니다. `hotfix` 레이블은 증거 요건을 면제하지 않습니다.

두 워크플로 모두 main/release 브랜치로 향하는 PR, `main`으로의 푸시, 수동 디스패치 및
merge-group 이벤트를 대상으로 합니다. 푸시, 디스패치 및 merge-group은 전체 선택을 실행합니다.
`release/**`로의 푸시는 이를 시작하지 않습니다(2026-10-18). 각 변경 사항은 이미 PR에서 매트릭스를 실행했으며,
병합된 조합은 Release-Green의 작업입니다(`docs/ops/RUNNER_BOX.md` → Hosted lane).
포크와 merge group은 원래 self-hosted 러너를 선택하는 작업에도 hosted 러너를 사용합니다.
롤아웃 전에 충분한 hosted 용량을 확인해야 합니다.

일반 PR은 빠른 선택을 실행합니다. 승인 정책의 `full-code` 레인
(package artifact, Electron smoke, Bun SQLite, ecosystem 및 protocol clients)은 Mergify 큐 초안 또는 전체 실행에서만 실행됩니다.
`gh workflow run ci.yml --ref <branch>`. 통합 스위트(`test-integration`, 두 개의 샤드)는
2026-11-28에 해당 레인에서 빠져나와 모든 준비된 코드 PR에서 실행됩니다. omni-queue 배치에서만 실행되던 동안에는,
통합 테스트를 깨뜨린 PR이 자체적으로는 green이고 배치에서는 red가 되었습니다.

브라우저 E2E(`test-e2e`, 9개 샤드, 조건 `e2e-surface`)도 같은 이유로
2026-11-29에 해당 레인에서 빠져나왔습니다. #21442는 대시보드 모달을 변경했고, 자체 CI에서는 E2E를 건너뛰었지만
omni-queue 배치에서는 스펙 하나가 실패했습니다. 전체 실행에서는 tests-only가 아닌 코드가 포함된 모든 diff에 대해 여전히 이를 실행합니다.
준비된 PR은 diff가 E2E surface를 건드릴 때 이를 실행하며, `Gate / CI`가 이를 요구합니다. 그 밖의 PR은 이를 건너뜁니다.
surface는 하나의 분류기 출력인 `e2eSurface`입니다
(`scripts/quality/classify-pr-changes.mjs`의 `touchesE2eSurface()`). 이 값은 작업의
`if`와 승인 조건 모두에서 읽습니다. 이 값은 PR이 base tip 위에서 변경하는 내용을 읽습니다. 즉, 실행이 체크아웃하는
merge commit의 파일을 첫 번째 부모와 비교합니다
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from`과 함께 전달됨). 다른 플래그는
`base.sha..head.sha`를 읽습니다. PR이 base보다 뒤처진 경우 이 diff에는 브랜치 지점 이후 base가 변경한 내용이
역순으로도 나열됩니다(#21344, 103개 커밋 뒤처짐: 8개에 비해 333개 파일). merge
commit의 목록을 읽을 수 없으면 `e2eSurface`는 `true`입니다. surface는 다음과 같습니다.

- 인터페이스: `ui` 변경 도메인(`src/app/(dashboard)/**` 및
  `src/shared/components/**`), `src/app/api/**`를 제외하고 route handler도 제외한 나머지
  `src/app/**`(대시보드 외부의 페이지, 레이아웃, `globals.css`, 오류 페이지), 그리고 벤더링된 kit인
  `packages/ui-kit/**`. 각각의 경우 테스트와 문서는 제외합니다.
- 모든 페이지가 거치는 항목: `src/proxy.ts` 및 `src/server/authz/**`(authz
  파이프라인은 `/login`으로 가는 경로를 포함해 모든 페이지에 대한 접근을 결정함), `next.config.*`,
  `postcss.config.*`, `package-lock.json`(`next`, `react` 또는 `@playwright/test`의
  업데이트는 앱이나 스위트 자체의 러너를 변경함), `src/i18n/request.ts` 및
  `src/i18n/routeNamespaces.generated.json`. 테스트와 문서는 제외합니다.
- 스위트 자체의 파일: 해당 위치의 `*.test.*` 파일을 제외한 `tests/e2e/**` (`ecosystem`,
  `protocol-clients` 및 `system-failover`은 다른 작업에 속함. Playwright의 `testMatch`는
  `**/*.spec.ts`이므로 해당하는 것은 스펙과 스펙이 가져오는 인접 모듈임),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` 및 `scripts/dev/run-next-playwright.mjs`(서버
  Playwright가 시작하는 서버).

다음 항목은 의도적으로 제외되므로, 이러한 PR은 여전히 omni-queue 배치에서 먼저 E2E 스펙을 충족합니다.

- `package.json`만 변경하는 경우: 해당 스크립트는 자주 변경되지만 앱을 변경하지 않습니다(의존성 업데이트는
  `package-lock.json`도 변경하며, 이는 포함됨).
- `public/**`: 서버가 있는 그대로 제공하는 정적 파일.
- `src/i18n/messages/**`: catalog-only diff는 코드가 아니므로 E2E 작업에 필요한 빌드가
  실행되지 않으며, 번역 작업은 릴리스에 속함.
- 해당 경로 외부의 공유 훅과 스토어: import graph 없이는 이를 구분할 경로 접두사가 없음.
- 백엔드 코드: `src/app/api/**` 및 `src/app/**` 아래의 다른 위치에 있는 모든 Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`). 예를 들어 `src/app/a2a/route.ts`와
  `src/app/healthz/route.ts`가 해당합니다. `src/app/(dashboard)/**` 아래의 handler는
  `ui` 도메인에 계속 포함됩니다.

이 조건으로 인해 `Gate / CI` 전에 9개 샤드를 충족해야 하는 PR은 surface에 해당하는 기능 PR 외에도 다음과 같습니다.

- draft에서 벗어난 후의 `main` 릴리스 PR: 해당 merge commit에는 전체 주기의 내용이 포함됨.
- `main`을 다음 `release/vX.Y.Z`에 병합하는 sync-back PR: 병합 결과에 인터페이스 파일 또는 위 항목 중 하나가 포함됨.
- `config/quality/e2e-timings.json`을 변경하는 `chore/derived-refresh`의 로봇 PR.

각 JSON 영수증은 체크아웃된 SHA, 워크플로 실행 및 시도를 식별합니다.
CLI는 체크아웃/event SHA 불일치를 거부합니다. 워크플로 테스트는 verdict 작업의
`needs` 목록에 정책 멤버십을 연결하므로 새 레인이나 제거된 레인이 조용히 사라질 수 없습니다.
영수증은 자체 워크플로를 대상으로 하며, 게시, 배포 또는 기존 권고 스캐너의 내부 동작은 대상으로 하지 않습니다.
브랜치 규칙에서 두 검사 이름을 활성화하는 것은 별도의 관리 변경입니다. 이러한 작업을 추가한다고 해서 브랜치가
자동으로 보호되는 것은 아닙니다.

### 병합 큐

> **2026-11-19: Mergify 병합 큐가 폐기됨** (소유자 결정). `.mergify.yml`은 더 이상 큐를
> 정의하지 않으며 pull request를 병합하거나 다시 작성하는 Mergify 명령을 거부합니다.
> 릴리스 PR은 omni-queue가 라이브 모드로 실행될 때까지 저장소 규칙 집합
> "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`)에 따라
> 수동으로 병합하고, 그 이후에는 omni-queue를 통해 병합합니다
> ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). 아래에 설명된 Mergify 초안 처리 워크플로는
> 여전히 `ci.yml`과 `quality.yml`에 있지만, 이제는 Mergify 초안이 더 이상 열리지 않습니다.

`queue` 레이블은 PR을 Mergify 큐(`.mergify.yml`)로 보냅니다. Mergify는
`mergify/merge-queue/` 브랜치에 초안 PR을 열고, CI는 해당 브랜치에서 전체 선택 항목을
실행하며, `Gate / CI`, `Gate / Quality` 및 `Merge integrity (changelog + generated skills)`가
통과하면 원래 PR이 병합됩니다.

큐에서 제거된 후에는 push가 항상 PR을 다시 큐에 넣지는 않습니다. PR에
`@mergifyio queue`를 댓글로 남기세요.

### PR 제목/본문 편집 및 대상 변경

`ci.yml`, `quality.yml` 및 `api-route-typecheck.yml`은 GitHub가 서로 다른 두 가지 경우에
보내는 `pull_request` `edited` 이벤트를 수신합니다.

- **기본 브랜치 변경** (모든 릴리스 동결 시점의 대상 변경). 이벤트에는
  `changes.base`가 포함됩니다. 실행은 `synchronize`와 동일하게 새 기본 브랜치에서 헤드를
  검증하며 공유 동시성 그룹에서 실행되므로, 이전 기본 브랜치의 오래된 실행을 취소합니다.
- **제목 또는 본문 편집** (`changes.title` 또는 `changes.body`, `changes.base`는 없음).
  봇은 pull request마다 여러 번 편집합니다. Mergify는 초안에 큐 요약을 작성하고,
  CodeRabbit은 자체 요약을 작성하며, Blacksmith 앱은 자체 푸터를 작성합니다. 이러한 실행은
  자체 동시성 그룹(`-metadata-edit-<run_id>`)을 사용하므로 동일한 헤드에서 실제 실행을
  취소할 수 없으며, 모든 작업이 `Merge integrity`를 포함해 건너뜁니다. 실행 결과는
  `skipped`가 됩니다.

어떤 변경도 지정하지 않는 `edited` 이벤트는 모든 항목을 실행합니다.

건너뛴 작업의 이름은 평가되지 않은 `name:` 표현식으로 지정되므로, 소비자가 이름으로
검사 결과를 읽는 각 작업(`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`)에는 표현식 이름이 있습니다. 그러면 편집 실행에서 건너뛴
작업은 필요한 이름을 절대 갖지 않으며, 실제 실행의 검사는 브랜치 규칙, Mergify 및
omni-queue에 대해 해당 이름을 가진 최신 검사로 유지됩니다. 필요한 이름을 가진 건너뛴
검사는 브랜치 규칙에는 통과로, Mergify에는 실패로 읽히며, 이로 인해 한 번은
(2026-11-04) #18961이 큐에서 제거되었습니다. omni-queue는 `skipped`로 결론 난 실행이
해당 헤드의 실제 실행을 대체하도록 허용하지 않습니다
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
이 계약은 `tests/unit/ci-mergify-candidate.test.mjs` 및
`tests/unit/merge-queue/workflows.test.mjs`에서 고정되어 있습니다.

### acceptance 리듀서에 보존된 증거

`scripts/quality/validate-release-acceptance.mjs`는 제공된 계획과 매니페스트를
축약하며, 해당 계획이 전체 릴리스 파이프라인을 포함하는지는 확립하지 않습니다.
보고서는 해당 계획이 `VERIFIED`인 경우에도 명시적으로 `releaseAcceptance: false`를
설정합니다. `release-acceptance.yml` 워크플로는 여전히 실제 빌드, 패키지, 부팅 또는
프로모션 영수증이 아닌 섀도 픽스처를 사용합니다.

CLI는 보존된 증거를 검증하려면 `--evidence-root`를 요구합니다. 파일은
`<evidence-root>/<artifact_id>/<member>`로 확인되고 SHA-256으로 해시됩니다. 증거가 없는
PASS 레코드, 누락되거나 변경된 파일, 안전하지 않은 경로 또는 심볼릭 링크가 있으면
검증이 차단됩니다. 누락된 파일은 비어 있지만 성공한 로그와 동등하지 않습니다. 기존의
SHA/run/attempt 검사도 독립적으로 유지됩니다. 바이트가 일치하더라도 오래된 영수증을
구제할 수 없습니다. 파일 무결성은 실행의 진위성이나 아티팩트 프로모션의 증명이 아닙니다.

### 정적 검사 인벤토리

버전이 지정된 npm-alias 인벤토리와 정적 검사 구성원 정보는
`config/quality/gate-manifest.json`에 있습니다. `npm run check:gate-manifest`를 실행하여
스크립트 이름과 정확한 명령을 `package.json`과 대조해 검증하세요. 추가, 제거 및 명령
변경은 로컬 훅과 CI의 변경 분류 작업 모두를 실패시킵니다. 별칭은 워크플로 작업,
매트릭스 인스턴스 또는 테스트 케이스가 아니므로, 이러한 수를 서로 바꿔 사용할 수 있는
것처럼 제시해서는 안 됩니다.

`npm run quality:scan -- --list` 또는 `npm run quality:scan:fast -- --list`를 사용하여
실행하지 않고 선택된 별칭을 확인하세요. 실행기는 npm 진입점을 호출하므로 런타임
(구성된 경우 Bun 포함)이 유지됩니다. 매니페스트는 해당 프로필 외부의 별칭을 별도로
호출되는 것으로 기록하며, 유지 관리 명령은 읽기 전용 검사 프로필에서 금지됩니다.

이러한 프로필은 정적 검사만 다룹니다. 제품 테스트, 커버리지, 패키징, 외부 검사 또는
후보의 전체 릴리스 acceptance를 인증하지 않습니다. 워크플로 진입 허용은 연결된
`config/quality/admission-policy.json` 및 `scripts/quality/admission-verdict.mjs`를
사용합니다. 릴리스 옵저버 프로필은 별도로 유지되므로 해당 프로필에 적용되는 검사와
영수증을 독립적으로 확인하세요. 전체 옵저버의 정적 명령은
`config/quality/release-green-static-profile.json`에 선언되어 있으며, 여기에는
`audit:deps`, mutation-test 선택 및 번역 검사가 포함됩니다. 로더는 npm 명령을
package.json 및 모델링된 CI/Quality 선언과 대조해 검증하며, 셸 토큰을 인수로 실행하는
대신 변경을 거부합니다. 필요한 스캐너의 SKIP/INCOMPLETE 출력으로는 PASS를 확립할 수
없습니다. 프로필은 외부 제외 항목을 기록하며 호스팅된 커버리지, 테스트 매트릭스,
패키지 또는 배포 증거를 대체하지 않습니다. 아래의 설명 인벤토리는 참고용일 뿐, 실제로
게이트가 실행되었다는 증거가 아닙니다.

스크립트는 `scripts/check/`(정책 게이트) 및 `scripts/quality/`(래칫 엔진)에 있습니다.
CI의 단일 기준 소스는 `.github/workflows/ci.yml`입니다.

### 릴리스 PR 빠른 경로 (`quality.yml`)

`.github/workflows/quality.yml`은 main/release PR, `main`으로의 푸시,
dispatch 및 merge groups에서 CI를 보완합니다. PR에서는 경로 필터가 적용된 빠른 검사를 사용합니다. 영구적으로
비활성화된 중복 빌드는 제거되었으며, 실제 빌드/패키지/부트 검사는 CI에 남아 있습니다.
단위 테스트 스위트와 vitest는 CI에서만 실행됩니다(`Unit Tests (N/16)` 및 `Vitest`).

| Job                                              | Scope                                                                                                  | Blocking      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------- |
| `Docs Gates (fast-path)`                         | 문서/코드 PR; API 문서 참조 및 docs-all                                                                | 예            |
| `Fast Quality Gates`                             | 코드 PR; ci.yml 작업이 실행하지 않는 정적 검사, 새 코드 ratchet, TS7 ratchet, 누락된 동료 테스트(권고) | 예            |
| `Impacted unit tests (TIA shadow)`               | 코드 PR; 변경 사항의 영향을 받는 단위 테스트, #8084의 근거로 사용(`Gate / Quality` 외부)               | 아니요        |
| `Merge integrity (changelog + generated skills)` | 초안이 아닌 PR; changelog 및 생성된 스킬 동기화                                                        | 예, 포크 포함 |

#### 누락된 동료 테스트 보고서

`npm run check:forgotten-sibling-tests`는 `Fast Quality Gates`의 권고 단계로 실행되며,
테스트 영향 맵에서 사용하는 import resolver를 재사용합니다.
변경된 각 프로덕션 모듈에 대해 후보 테스트가 풀 리퀘스트 diff에 없을 경우 결정론적인
`changed module/symbol -> static consumer -> candidate sibling test` 체인을 보고합니다. Markdown 요약과 JSON 결과는
차단 롤아웃 전에 조정할 수 있도록 `forgotten-sibling-tests` 워크플로 아티팩트로 보존됩니다.

Barrel 재내보내기와 동적 import는 확인 진단에만 사용되며, 차단 findings를 생성하지 않습니다. 검토된 예외는
`config/quality/forgotten-sibling-allowlist.json`에 있습니다. 각 항목에는 소비자와 후보
테스트를 명시하고, 구체적인 근거를 제시하며, GitHub 이슈 또는 풀 리퀘스트 링크를 포함해야 합니다. 형식이 잘못된 항목은
안전하게 실패합니다. 예외로 삭제된 후보 테스트나 `.skip`/`.todo`를 추가하는 diff를 억제할 수는 없습니다.
단정 약화 및 기타 마스킹은 독립적으로 차단하는 `check:test-masking` 게이트가 담당합니다.

### 작업: `lint`

`main` 또는 `release/**`로 향하는 허용된 PR에서 코드 변경이 있을 때 실행됩니다. 실패하면 병합을 차단합니다.

| 스크립트 (`npm run ...`)          | 검증 항목                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 차단 여부                            |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `check:node-runtime`              | Node.js 버전이 지원 범위 내에 있는지 확인                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 예                                   |
| `check:cycles`                    | `src/` + `open-sse/` 전체에서의 순환 임포트(AST 기반, tsconfig `paths` 확인). 순환이 하나라도 존재하면 항상 종료 코드 1을 반환하고(Since #15281 이후 fail-closed) SCC를 나열합니다. `check:cycles:ratchet`(CI에서 실행)는 `quality-baseline.json`의 `metrics.cycles` 상한을 초과하면 차단합니다 — 현재 값은 14이며, `direction: down`이므로 감소만 가능합니다(#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 예 (래칫)                            |
| `check:boundary`                  | `open-sse → src` 결합: 엔진에서 앱으로의 파일 간 고유 임포트(`scripts/quality/measure-boundary.mjs`; 엣지 목록은 v4 코어/모듈 분리 개선 작업 백로그입니다). 기본 실행은 권고 보고서입니다(`quality:boundary`와 동일). `check:boundary:ratchet`(CI에서 실행되며 `quality.yml` 빠른 게이트 래칫 루프에도 포함됨)는 `quality-baseline.json`의 `metrics.boundaryOpenSseToSrc` 상한을 초과하면 차단합니다 — 측정된 771을 기준으로 설정되었고 `direction: down`입니다. `--update`는 값만 낮출 수 있으며, PR에서는 기준 브랜치 상대값으로 계산됩니다(`--base-ref`, 아래 참조)                                                                                                                                                                                                                                                                                                                                                                        | 예 (래칫)                            |
| `check:route-validation:t06`      | 모든 라우트에 Zod 스키마가 있는지 확인(계층 6 정책)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 예                                   |
| `check:any-budget:t11`            | `@ts-expect-error // any` 개수가 예산을 초과하지 않음(Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 예                                   |
| `check:provider-consistency`      | `providers.ts`의 모든 provider에 `providerRegistry.ts`의 일치하는 항목이 있음(허용 목록 내에서 그 반대도 성립)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 예                                   |
| `check:model-lifecycle`           | 수동으로 관리되는 세 개의 라우팅 테이블이 체크인된 수명 주기 스냅샷(#11503)과 일관성을 유지함: `FITNESS_TABLE`(`taskFitness.ts`)은 `REGISTRY`가 라우팅할 수 있는 은퇴한 id에 점수를 부여하지 않음; 모든 `BUILT_IN_ALIASES` 대상이 `REGISTRY`에 존재하고 은퇴한 id 스냅샷에는 없음; `REGISTRY`에 여전히 있는 모든 은퇴한 id는 전달되거나 `allowedRetiredInCatalog`에 나열됨; 또한 해당 스냅샷에서 `DEFAULT_DEGRADATION_MAP`의 소스나 대상이 은퇴한 것으로 나타나지 않음. 이는 모델이 현재 라이브 업스트림에서 제공되고 있음을 증명하지는 않음. 오프라인 — `npm run quality:refresh-model-lifecycle`(네트워크 사용; CI에 연결되지 않음)로 수동 갱신되는 `config/quality/model-lifecycle.json`과 비교함. `allowedRetiredInCatalog`는 소진을 위한 래칫이므로 추적 이슈가 있을 때만 항목을 추가해야 함.                                                                                                                                            | 예                                   |
| `check:fetch-targets`             | 클라이언트 측 `src/`의 모든 `fetch("/api/...")`가 실제 `route.ts`로 확인됨                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 예                                   |
| `check:deps`                      | 저장소의 모든 `package.json`에 걸쳐 `npm install` 가능한 모든 종속성이 `dependency-allowlist.json`에 있음; 새로 추가된 고정되지 않은 패키지 또는 슬롭스쿼팅된 패키지가 플래그로 표시됨                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 예                                   |
| `audit:deps`                      | 5개의 독립적인 lockfile(루트, Electron, OpenCode 플러그인 v1/v2 및 provider)에 대한 npm audit. 높음 및 심각 수준의 권고는 해당 루트의 `package.json` 또는 `package-lock.json`을 변경하는 pull request와 모든 비-PR 실행(야간 Release-Green이 base-red를 엶)을 차단하며, 다른 pull request에는 경고가 표시됨. `check:vuln-ratchet`와 공유되는 `config/quality/dependency-audit-exceptions.json`의 검토 완료 및 만료 기한이 있는 예외를 통해 개발 전용 패키지의 나열된 비심각 권고를 허용할 수 있음. 아래의 "종속성 권고 예외"를 참조할 것. 감사가 누락되었거나 실패하면 INCOMPLETE로 처리되어 차단됨. 범위별 lock 해시와 보고서가 보존됨.                                                                                                                                                                                                                                                                                                      | 예                                   |
| `check:lockfile`                  | `package-lock.json` 무결성 — https 레지스트리, 무결성 해시, 호스트 재정의 없음                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 예                                   |
| `check:licenses`                  | 프로덕션 종속성에 대한 SPDX 라이선스 허용 목록                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 예                                   |
| `check:tracked-artifacts`         | 빌드 아티팩트 / 커밋된 `node_modules` 심볼릭 링크 없음 (husky pre-commit에서도 실행됨; pre-push는 의도적으로 간소화됨 — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 예                                   |
| `check:ai-attribution`            | PR 커밋, 제목 또는 본문에 AI/봇 `Co-Authored-By` 트레일러 또는 AI 생성 푸터 없음 — 하드 규칙 #16 (`quality.yml`의 PR→`release/**`용 fast-gates 루프에 포함 — 이벤트 페이로드를 읽으며 PR이 아니면 아무 작업도 하지 않음 — 그리고 PR→`main`용 `ci.yml` lint의 PR 전용 단계; husky `commit-msg` 훅에서도 실행됨; 사람 공동 작성자는 허용됨; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:vitest-exclusions`         | 모든 Vitest 제외 항목은 추적 이슈를 명시하고 `config/quality/vitest-exclusions.json`에 있어야 함 (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 예                                   |
| `check:file-size`                 | 소스 파일 (`.ts`/`.tsx`는 `src/`, `open-sse/`, `electron/`, `bin/`에 있음)은 `cap` 이내로 유지하고, 테스트 파일 (`*.test.ts(x)`)은 `testCap` 이내로 유지함; `file-size-baseline.json`에서 동결된 파일 (`frozen` / `testFrozen`)은 기록된 크기를 초과하여 증가해서는 안 됨                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 예                                   |
| `check:error-helper`              | executors/handlers의 오류 응답은 `buildErrorBody()` / `sanitizeErrorMessage()`를 사용합니다(Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 예                                   |
| `check:migration-numbering`       | 마이그레이션 파일 이름: 기존 `001`–`241` 시리즈는 동결되며 새 파일은 `YYYYMMDDHHMMSS_<description>.sql` 형식입니다. PR 베이스와 비교하여 삭제된 마이그레이션, 호환성 항목 없이 이름이 변경된 마이그레이션, 그리고 최종 스키마가 교환 법칙을 만족하지 않는 순서가 잘못되었거나 수정된 마이그레이션을 거부합니다. 또한 커밋에서 `src/lib/db/migrations/` 아래의 파일이 스테이징되면 husky pre-commit 훅에서도 실행됩니다(이름, 중복 및 동결된 시리즈만 검사하며, 베이스와의 비교는 CI에서 수행 — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | `publicCreds.ts` 외부에는 리터럴 OAuth `client_id`/`client_secret` 또는 Firebase Web 키가 없습니다(Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 예                                   |
| `check:db-rules`                  | `src/lib/db/` 모듈 외부에는 원시 SQL이 없으며, `localDb.ts`에서 barrel-import를 사용하지 않습니다(Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 예                                   |
| `check:known-symbols`             | 디스패치 테이블에 등록된 provider executors, routing strategies 및 translators가 디스크의 파일과 일치하며, 고립되었거나 선언되지 않은 심볼이 없습니다                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 예                                   |
| `check:route-guard-membership`    | 자식 프로세스를 생성하는 모든 route는 `isLocalOnlyPath()`로 분류됩니다(Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 예                                   |
| `check:test-discovery`            | 저장소의 모든 `*.test.ts` / `*.spec.ts` 파일이 하나 이상의 테스트 러너에 의해 수집됩니다(래칫: `test-discovery-baseline.json`의 고아 목록은 줄어들기만 할 수 있음)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 예                                   |
| `check:test-tla-order`            | `tests/unit` 아래의 어떤 `node:test` 파일도 테스트를 등록하고 최상위 수준의 `await`를 실행한 다음 추가 테스트를 등록하지 않습니다(#18045; 래칫: `test-tla-order-allowlist.json`은 줄어들기만 할 수 있음)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 예                                   |
| `check:agent-skills-sync`         | 생성된 agent-skills 아티팩트가 소스 카탈로그와 일치합니다(드리프트 없음). 릴리스 모드는 모든 스킬을 확인하고, 기능 PR(`pr` 모드)은 생성된 텍스트를 수정하는 스킬만 확인합니다 — [생성된 파일 및 파생 기준선](#generated-files-and-derived-baselines-written-at-release) 참조                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:provider-asset-provenance` | 제공자 로고/에셋에 기록된 출처 항목이 있습니다                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `lint:json`                       | JSON 구성 파일이 파싱되고 저장소 린트 규칙을 충족합니다                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `typecheck:core`                  | 오류 없이 TypeScript를 컴파일합니다(권고 수준의 경고만 허용)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 예                                   |
| `typecheck:noimplicit:core`       | 엄격한 `noImplicitAny` — 향후 적용을 위한 검사이며, 기존 호출 지점 중 다수에 아직 어노테이션이 필요함                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | **권고** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `src/app/(dashboard)/**` 범위로 한정된 `tsc` (#7033) — `typecheck:core`의 엄선된 27개 파일 허용 목록에는 대시보드 TSX가 포함되어 있지 않고, `next.config.mjs`에서 `ignoreBuildErrors: true`를 설정하므로 `next build`도 타입 검사를 수행하지 않음. 따라서 고립된 식별자 회귀(#6625/#6909)가 CI에서 감지되지 않았음. 고정된 파일별/TS 코드별 개수 기준선(`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols`와 동일한 오래된 기준선 적용 패턴)과 비교하여 차이를 확인함 — 기준선에 기록된 개수를 초과하는 새로운 오류만 게이트를 실패시키며, 기존 오류가 수정되면 `--update`로 기준선을 낮출 수 있음.                                                                                                                                                                                                                                                                                                                    | 예                                   |
| `check:build-typecheck`           | `tsconfig.build.json`(`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`)을 대상으로 하는 전체 앱 프로덕션 타입 검사로, `typecheck:core`의 27개 파일 허용 목록과 대시보드 게이트에서 다루지 않는 범위를 검사함. `config/quality/build-typecheck-baseline.json`과 비교하여 차이를 확인하며, 새로운 파일별·코드별 쌍이 추가되거나 개수가 증가하면 실패하고, 개수가 감소하면 기준선을 낮추도록 요청함. 실행에 새로운 쌍이나 증가한 쌍이 포함되어 있으면 `--force-regressions`를 전달하지 않는 한 `--update`가 거부되며, 새로 무시된 파일이 있으면 `--force-nocheck`를 전달하지 않는 한 거부되므로, 통과를 위해 기준선의 범위를 넓히는 것과 영구적으로 무시하도록 허용하는 것은 서로 분리된 의도적 작업임. 단독 `--force`는 거부됨. 또한 `@ts-nocheck`를 사용하는 파일은 진단을 전혀 보고하지 않아 모든 게이트에서 보이지 않게 될 수 있으므로, `config/quality/ts-nocheck-baseline.json`을 기준으로 빌드 범위에서 이를 검사함. | 예                                   |

#### 두 타입 검사 프로그램은 서로 다른 결과를 냅니다

`typecheck:core`와 `check:build-typecheck`는 서로 다른 옵션으로 서로 다른
프로그램을 컴파일하므로, 동일한 파일이 한쪽에서는 문제가 없고 다른 쪽에서는
오류로 가득할 수 있습니다.

`tsconfig.build.json`은 `"strict": false`로 설정되어 있으므로 `noImplicitAny`가
꺼져 있습니다. core 설정은 더 엄격한 옵션을 사용하여 엄선된 27개 파일 허용 목록을
컴파일하고 각 항목의 import 그래프를 따라가므로, 빌드 프로그램에 전혀 나타나지
않는 파일도 여기에서는 검사됩니다.

파일이 타입 지정되었는지를 판단할 때 이 차이는 중요합니다. **`check:build-typecheck`에서
진단이 0개라고 해서 0개라는 의미는 아닙니다.** 26개 파일에서
`@ts-nocheck`를 제거한 결과, 빌드 프로그램에서는 23개가 문제가 없었지만 그중
16개에서는 엄격한 프로그램에서 약 120개의 implicit-any 오류가 나타났습니다.
파일이 깨끗하다고 판단하기 전에 두 검사 모두 확인하십시오.

### 작업: `quality-gate`

`lint` 이후에 실행되며(`lint` 작업의 ESLint 보고서를 읽음), 단위 테스트 샤드 및
`test-coverage`와 병렬로 실행됩니다. 커버리지가 완료될 때까지 기다리지 않습니다.
실패하면 병합을 차단합니다.

| 스크립트                     | 검증                                                                                                                                                           | 차단 여부               |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | `quality-metrics.json` 생성 (린트 작업 보고서의 ESLint 경고/오류 수, OpenAPI 및 i18n UI 커버리지 포함; 이 작업에는 커버리지 보고서 없음)                       | 예 (ratchet의 upstream) |
| `quality:ratchet`            | `quality-baseline.json`의 `coverage.*`를 제외한 각 메트릭이 회귀하지 않았는지 확인 (`--allow-missing --except coverage.`; ESLint 경고 ≤ 기준선)                | 예                      |
| `check:duplication`          | 코드 중복(jscpd@4)이 `quality-baseline.json`의 기준선을 초과하지 않음                                                                                          | 예                      |
| `check:complexity`           | 파일 수준의 순환 복잡도가 상한을 초과하지 않음 (핵심 ESLint `complexity` + `max-lines-per-function`)                                                           | 예                      |
| `check:cognitive-complexity` | 인지 복잡도 ratchet (`eslint-plugin-sonarjs`) — 별도의 ESLint 실행; CI에서는 둘 다 단일 `check:complexity-ratchets` 단계로 병합하여 실행                       | 예                      |
| `check:dead-code`            | 사용하지 않는 export / 파일 ratchet(knip)이 기준선 대비 회귀하지 않음                                                                                          | 예                      |
| `check:compression-budget`   | 압축 벤치마크 예산 — 엔진별 토큰 절감 하한이 회귀하지 않음                                                                                                     | 예                      |
| `check:type-coverage`        | 타입 지정 비율 ratchet(`type-coverage`)이 회귀하지 않음; 대부분 `typecheck:noimplicit:core`를 포괄함                                                           | 예                      |
| `check:codeql-ratchet`       | 열려 있는 CodeQL 경고 수가 회귀하지 않음 (`gh api`를 통해 읽음; 토큰이 없으면 정상적으로 건너뜀) — 새로 고침 주기와 수동 트리거는 아래의 "CodeQL ratchet" 참조 | 예                      |
| `check:type-scale-ratchet`   | Kit 타입 스케일: 12px 미만 크기와 `src/` 내 `font-bold`는 감소하기만 함 (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook에도 포함              | 예                      |

#### 커버리지 ratchet은 `test-coverage`에서 실행됩니다

`quality-baseline.json`의 `coverage.*` 메트릭은 `quality-gate`에서 평가하지 않습니다.  
`test-coverage` 작업("Coverage")이 병합된 보고서를 빌드하는 단계(`coverage/coverage-summary.json`) 직후에 자체적으로 평가합니다.

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>`는 이름이 접두사로 시작하는 메트릭을 유지하고, `--except <prefix>`는
  나머지 모든 메트릭을 유지합니다 (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`를
  사용하면 collector는 커버리지 요약만 읽고 다른 항목은 읽지 않습니다. 즉 ESLint 순회와 lint
  artifact가 모두 없으므로 `test-coverage`는 `lint`에 의존하지 않습니다.
- `test-coverage`에서 실행되는 작업은 엄격합니다. `--allow-missing`가 없으므로 보고서에
  포함되지 않은 기준선의 `coverage.*` 메트릭은 작업을 실패시킵니다. 기준선 메트릭을 하나도
  선택하지 않는 필터(접두사의 오타)는 메트릭 0개로 통과하지 않고 2로 종료됩니다.
- 기준선의 모든 메트릭은 정확히 두 작업 중 하나에서 평가됩니다.
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs`는 기준선과 `ci.yml`을 읽고
  두 슬라이스가 겹치거나 메트릭을 누락하면 실패합니다.

분할하는 이유: 이전에는 `quality-gate`가 커버리지 요약을 읽기 위해 `test-coverage`가
끝날 때까지 기다렸으므로 전체 작업이 CI critical path의 마지막에 배치되었으며,
`--allow-missing`으로 인해 커버리지 보고서가 없을 경우 커버리지 ratchet이 건너뛰어졌습니다.
이제 결정론적 ratchet은 unit shard 또는 커버리지 작업에서 실제로 발생한 결과를 실행합니다.
커버리지 회귀가 발생하면 `test-coverage` 작업("Coverage")이 실패하며, 더 이상
"Quality Ratchet"이 실패하지 않습니다.

#### 단위 커버리지: shard별 병합

각 `test-unit` shard는 자체 raw V8 커버리지를 접고, `test-coverage`는 16개의
결과를 평가를 결정하는 보고서로 접습니다. 모든 이벤트(풀 리퀘스트, push, omni-queue
candidate, `merge_group`, dispatch)에서 다음이 수행됩니다.

- 각 shard는 raw V8 커버리지를 사용하여 테스트 스위트를 실행하고, 이를 봉인한 다음(`prepare-v8-coverage.mjs pack`),
  봉인된 artifact를 하나의 부분 aggregate로 접고(`prepare-v8-coverage.mjs merge-shard`,
  admission, verification 및 fold에 `prepare`가 사용하는 절차 적용), 이를
  `coverage-partial-<attempt>-<shard>`로 업로드합니다. 부분 결과에는 접는 데 사용된 봉인된
  raw manifest(`pack-manifest.json`, byte 단위로 동일)가 포함됩니다. 성공한 shard는 그 외에는
  아무것도 업로드하지 않으며, 실패한 shard는 raw 파일을
  `failed-unit-coverage-<attempt>-<shard>`로 계속 업로드합니다.
- `test-coverage`는 `select-v8-coverage.mjs <receipt> 16
partial`을 사용하여 각 shard의 producer를 선택하고(해당 shard의 최신 시도이며, packaging,
  merge 및 upload 단계가 완료된 성공한 시도: 자체 receipt 정책
  `v8-shard-partial-provenance-v1`에 따라 raw artifact가 따르는 규칙), artifact id로
  16개의 partial을 다운로드하고, 이를 접은 다음(`prepare-v8-coverage.mjs combine`),
  위의 임계값과 커버리지 ratchet을 적용하여 c8 보고서를 렌더링합니다.

허용하지 않는 방식으로 실패한다. `combine`은 partial이 누락되었거나 다른
attempt, run 또는 candidate에 속하거나, 변경되었거나(패킹된 해시 또는 원시 해시가
달라졌거나), partial의 이름을 가진 raw artifact이거나, receipt가 선택한 것이 아니거나,
다른 것들과 다른 checkout root 아래에서 병합되었거나, 자신이 포함한 sealed manifest와
다른 raw 입력, 바이트 또는 candidate 소스를 명시하면 c8이 실행되기 전에 작업을
중지한다. `prepare`와 `merge-shard`는 raw artifact의 이름을 가진 partial을 거부하며,
예상되는 모든 shard는 instrumented coverage를 가져와야 한다. sealed manifest에 대한
검사는 선언적이다. partial과 partial이 포함한 manifest가 서로 일치한다는 것을 증명할
뿐이며, partial이 해당 raw 파일에서 접혀 만들어졌다는 것을 증명하지는 않는다. 따라서
일치하는 manifest로 다시 위조하고 봉인한 partial은, 이전에 위조된 raw artifact가
통과했던 것처럼 통과한다. `tests/unit/build/v8-shard-partials.test.mjs`와
`tests/unit/build/v8-partial-selection.test.mjs`가 이러한 거부 동작을 고정하며,
`tests/unit/build/ci-coverage-per-shard.test.mjs`가 workflow를 고정하고 해당 단계를
처음부터 끝까지 실행한다.

실제 실행(46251359087 및 46277472990)에서 측정한 결과, partial의 크기는 25–29 MB로,
shard의 raw artifact가 차지하던 2.6–2.8 GB보다 작았다. shard 하나의 실행 시간은
40–70초 늘어난다. `merge-shard`는 55–90초가 걸렸고, 이를 대체한 raw 업로드는
15–26초가 걸렸다. merge를 내부에서 실행한 shard 중 가장 느린 것은 27.8분이 걸렸으며,
모든 이벤트에서 `test-unit` 제한인 35분보다 약 7분 짧았다. merge 단계에는 두 개의
상한이 있으므로, merge가 멈추면 단계는 실패하고 shard는 여전히 raw 파일을 보존한다.
명령은 작업의 셸 내부에서 `timeout --kill-after=30s 300` 아래 실행되며, 단계의
6분 `timeout-minutes`는 runner agent의 최종 안전장치로 유지된다. shard 3의 candidate
b156이 멈췄을 때에는 agent의 상한만으로는 중단되지 않았다(작업 142010779551은
30분 후 작업 제한에 도달해 취소됨). 각 V8 isolate의 힙은 2048 MB이며, 주 스레드와
최대 4개의 검증 스레드는 runner의 16 GB 안에 머문다. 각 스레드에 8192 MB를
허용하던 경우에는 40 GB가 필요했다. 시간은 `test-coverage`에서 다시 절약된다. 이제
raw artifact를 다운로드하지 않고(126–259초, 21.8 GB 대신 partial 211 MB), 먼저
runner 디스크를 비우지도 않으며(52–147초, 해당 단계 실행 전 호스팅 runner에는
87 GB의 여유 공간이 있었음), 711–764초가 걸리던 raw fold도 실행하지 않는다.
`combine`에는 26–29초가 걸렸다.

**수치에서의 한 가지 변경 사항.** shard별 fold는 모든 raw 입력의 전체 fold와 모든
함수의 모든 offset에서 실행 횟수가 일치한다(해당 실행에서 87,079개 함수를 비교했으며,
횟수가 다른 함수는 하나도 없었다). statements, lines 및 functions도 마찬가지로
동일했다. 다만 인접한 범위가 중첩되는 방식은 일치하지 않는다. merge library는
각 단계에서 동일한 횟수의 인접 범위를 결합하므로, 중첩 방식은 샘플이 만나는 순서에
따라 달라지며 c8은 범위마다 하나의 branch를 센다. 해당 실행에서 shard별 fold는
covered branch를 1,360개 더 세었고 전체 branch도 1,359개 더 세었다. 84.86%가
84.93%(+0.07 point)가 되었다. 이는 노이즈가 아니라 방법이 한 번 변경된 결과다.
동일한 입력을 전체 fold에서 재정렬했을 때, raw 파일 159개를 표본으로 한
10,838개 중 branch 수의 변화는 최대 5개였다. coverage ratchet은 이 변경으로
이동하지 않는다. `coverage.branches`(baseline 65.08, 방향 up)는 감소할 때만
실패하며, `_policy.requireTighten`이 `false`인 동안(velocity phase)
`--require-tighten`은 advisory이기 때문이다. baseline은 이 변경으로 갱신되지 않고,
release가 다시 측정한다.

**전환 결정 방법.** 전환 전까지 pull request에서는 shard별 merge를 전체 fold 옆에서
shadow 모드로 실행했으며, `scripts/ci/compare-v8-coverage-shadow.mjs`가 둘을
비교했다(artifact `coverage-shadow-compare`, 14일 동안 보관). 이 도구의
`acceptable`은 branch 총계가 측정된 순서 노이즈(참조값의 0.05%) 이내에 있어야 한다는
조건도 요구했다. 그러나 위의 중첩 방식 차이는 설계상 이 범위를 초과하므로, 전환의
기준은 `equivalent`이다. 즉 동일한 입력, 스크립트, 함수 및 source map을 사용하고,
모든 offset에서 횟수가 동일하며, statements, lines 및 functions가 동일해야 한다.
전체 fold(`prepare`; kind을 지정하지 않을 때에도 `select-v8-coverage.mjs`가 계속
제공함)와 비교 기능은 로컬 사용을 위해 유지된다. 동일한 sealed raw artifact를 두
방식으로 fold한 뒤 비교할 수 있다.

**알려진 제한.** partial에는 transform evidence가 없으므로, `combine`은 한 shard의
source 레이아웃을 다른 shard에 투영할 수 없다. 따라서 서로 다른 checkout root 아래에서
병합된 partial을 사전에 거부한다(`partial-checkout-roots-differ`). 호스팅 runner는
하나의 경로 아래에서 checkout하므로 그곳의 shard들은 서로 달라지지 않는다. pull
request의 test shard를 self-hosted 슬롯으로 보내는 repository variable(2026-10-28
이후 꺼져 있음)은 서로 다른 경로에서 실행한다. 이를 켜면 partial이 해당 evidence를
포함할 때까지 모든 해당 pull request의 Coverage job이 이 거부로 실패한다
(`docs/ops/RUNNER_BOX.md`).

실행 횟수를 변경하는 것으로 알려진 한 가지 경우가 있다. block 상세 정보 없이
함수 수준의 샘플이 횟수를 포함하는 경우다. V8은 실행된 적이 전혀 없을 때에만 block
상세 정보가 없는 함수를 보고하며, 실제 함수 샘플 171,000개에서 횟수를 포함한 샘플은
하나도 나타나지 않았다. incremental merge는 그러한 샘플 두 개가 처음 만났을 때의
횟수를 유지하므로, 결과는 어떤 샘플이 먼저 만나는지에 따라 달라진다.

### 작업: `quality-extended`

작업 수준의 `continue-on-error`가 없는 혼합 작업이다. `--ratchet`을 전달하는 단계는
`quality-baseline.json`과 비교한 측정 회귀가 있으면 작업을 실패시킨다.
`check:circular-deps`와 scanner 설치 단계만 advisory이다(단계 수준의
`continue-on-error: true`). 외부 scanner는 `gh release download`를 통해 설치된다.
gitleaks가 없으면 `check:secrets`는 스스로 건너뛰고(exit 0), 측정값이 없으면
`check:vuln-ratchet`, `check:workflows` 및 `check:openapi-breaking`은 허용하지 않는
방식으로 실패한다.

| Script                   | 검증 내용                                                                                                                                                                                                | 차단 여부                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `check:circular-deps`    | 순환 종속성 없음 (dpdm)                                                                                                                                                                                  | **권고**                              |
| `check:bundle-size`      | 번들 크기가 상한을 초과하지 않음; 측정할 수 없는 크기도 실패로 처리                                                                                                                                      | **--ratchet 사용 시 차단**            |
| `check:secrets`          | 비밀 정보 스캔 (gitleaks) — 바이너리가 없으면 건너뜀                                                                                                                                                     | **--ratchet 사용 시 차단**            |
| `check:vuln-ratchet`     | 종속성 취약점 (osv-scanner)이 회귀하지 않음 — 측정되지 않은 경우 `--ratchet`은 INCOMPLETE로 실패 (종료 코드 2)                                                                                           | **--ratchet 사용 시 차단**            |
| `check:workflows`        | 워크플로 린트 (actionlint + zizmor); 스캐너가 없거나 손상된 경우, 보고서가 유효하지 않은 경우 또는 ratchet 기준선이 없는 경우 INCOMPLETE로 실패. 유효한 발견 사항은 선택한 엄격/권고/ratchet 정책을 따름 | 실행 필수; CI에서 zizmor ratchet 차단 |
| `check:openapi-breaking` | 고정된 이벤트 커밋에 대한 공개 API 계약 검사 (PR 병합 기준, 푸시 이전 커밋, merge-group 기준 커밋; 예약/수동 실행 시 checkout 첫 번째 부모); 필수 측정에 실패하면 폐쇄적으로 실패 처리                   | **--ratchet 사용 시 차단**            |

### 작업: `docs-sync-strict`

`main` 또는 `release/**`로 병합이 허용된 PR에서 문서 또는 코드가 변경되면 실행됩니다. 실패 시 병합을 차단합니다.  
`quality.yml`의 `docs-gates` 작업도 해당 변경 사항에 대해 `check:docs-all`을 실행합니다.

| 스크립트                       | 검증 내용                                                                                                                                                                 | 차단 여부                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | 아래의 6개 하위 게이트를 순차적으로 실행하는 메타 게이트                                                                                                                  | 예                          |
| ↳ `check:docs-sync`            | CHANGELOG 및 OpenAPI 버전 일관성, PR에서 루트를 수정한 경우 엄격한 `llm.txt` 미러 검사, 릴리스 모드에서 전체 미러 검사                                                    | 예                          |
| ↳ `check:docs-counts`          | 본문의 수치 (공급자 수, 마이그레이션 수 등). 두 가지 모드: 기능 PR에서는 `pr`, 그 외에는 `release` — 아래의 "파생 값" 참조                                                | 예                          |
| ↳ `check:env-doc-sync`         | `.env.example`의 모든 환경 변수가 문서 표에 기록되어 있고 그 반대도 성립하는지 검사                                                                                       | 예                          |
| ↳ `check:deprecated-versions`  | OmniRoute에 명시적으로 귀속된 버전 (3.6.x 이하)을 표시합니다. 날짜는 무시합니다.                                                                                          | `--strict` 사용 시에만      |
| ↳ `check:doc-links`            | 문서의 내부 마크다운 링크가 실제 파일로 연결되는지 검사 (`[text]`/`(path)` 형식)                                                                                          | 예                          |
| ↳ `check:fabricated-docs`      | 문서에 인용된 경로, 환경 변수, CLI 명령, 훅 이름 및 파일 경로가 코드베이스에 존재하는지 검사합니다. `--strict`를 통한 하드 게이트이며, 플래그가 없으면 소프트 실패합니다. | CI에서 `--strict`를 통한 예 |
| `check:cli-i18n`               | CLI `t()` 키가 `bin/cli/locales/en.json`에 존재하는지 검사 (두 모드 모두); `en.json`과의 pt-BR / zh-CN / zh-TW 일치 여부는 릴리스 모드에서만 검사                         | 예                          |
| `check:openapi-coverage`       | OpenAPI 사양이 실제 경로 중 ratchet으로 설정된 최소 기준 이상을 포함하는지 검사                                                                                           | 예                          |
| `check:openapi-security-tiers` | `openapi.yaml`의 보안 등급 주석이 `routeGuard.ts`의 분류와 일치하는지 검사                                                                                                | **권고**                    |
| `check:openapi-routes`         | `openapi.yaml`의 모든 경로가 실제 `route.ts`로 연결되는지 검사 (환각 방지)                                                                                                | 예                          |
| `check:docs-symbols`           | `docs/**/*.md`의 모든 `/api/...` 참조가 실제 `route.ts`로 연결되는지 검사 (환각 방지)                                                                                     | 예                          |
| `i18n translation drift`       | `docs/i18n/**` 미러와 `.i18n-state.json` 비교 — PR에서는 권고 사항 (번역 웨이브에서 미러를 새로 고침), 푸시 및 야간 실행에서는 엄격하게 적용                              | PR에서는 **권고**           |

#### 번역 미러는 파생 파일입니다 (PR 모드와 릴리스 모드)

번역 웨이브(`docs/i18n-*` / `chore/i18n-*`, 예약된
`i18n-mirror-refresh.yml` 포함)와 릴리스 새로 고침은 번역된 미러와 `.i18n-state.json`을 다시 작성합니다.
루트 `llm.txt`를 변경하는 기능 PR은 기계적으로 생성된 사본도 함께 커밋합니다. 미러 게이트는
`scripts/check/lib/gateMode.mjs`를 통해 다음 순서로 모드를 결정합니다. `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, 그다음 Actions 이벤트입니다. 로컬 실행의 기본값은 `release`입니다.

- `check:docs-sync`는 모든 검사를 release 모드로 실행합니다. PR 모드는 package.json/OpenAPI
  버전, 루트 CHANGELOG 제목 및 대체된 문서를 검사합니다. `config/quality/derived-paths/*.json`에서
  번역 작성자로 선언된 헤드 브랜치는 두 미러 검사를 모두 엄격하게 실행합니다. `llm.txt` 또는 그 사본을
  수정하는 PR은 엄격한 `llm.txt` 검사를 실행하며, 번역된 CHANGELOG 미러를 수정하는 PR은 엄격한
  CHANGELOG 검사를 실행합니다. 두 문서 작업은 Actions PR 병합 커밋의 첫 번째 부모를 diff 기준으로
  사용합니다. PR에서 루트 `llm.txt`를 변경할 때는 `node scripts/i18n/sync-llm-mirrors.mjs`를
  실행하고 그 출력을 루트 변경과 함께 커밋합니다. 그 외 PR에서는 모든 미러가 존재하고 각 미러가
  `---` 구분자를 유지하며 루트 본문 또는 대부분의 미러가 공유하는 본문을 포함하는 경우, 일관성 검사가
  상속된 `llm.txt` 불일치를 허용합니다.
- `check:pr-derived-paths`는 커밋된 사본이 기본 버전에서 복사기가 생성한 출력과 일치하고 로케일
  헤더도 포함하는 경우, 루트 `llm.txt` 변경과 함께 이러한 기계적 사본을 허용합니다. 다른 번역은
  기존 파생 제품군 규칙을 따릅니다.
- 일반적인 로컬 실행의 기본값은 release 모드이므로, 기본 브랜치에서 상속된 오래된 미러가 번역 웨이브가
  실행될 때까지 이후의 모든 커밋을 차단하는 일을 방지하기 위해 pre-commit 훅은
  `check-docs-sync.mjs --mode=pr`을 실행합니다. 동일한 규칙이 Husky 훅에서 실행되는 모드 인식 게이트에도
  적용되며, 훅은 `--mode=pr`을 전달하고 release 모드 실행은 엄격한 판정을 제공합니다.
- 미러 콘텐츠 단위 테스트(`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release 모드는 모든 로케일을 검증합니다. PR 모드는
  `.i18n-state.json`에 따라 영어 소스와 현재 일치하는 미러만 검증하며(전체 파일 해시 또는 테스트가
  고정한 섹션의 기록된 섹션 해시), 오래된 미러는 이유와 함께 건너뜁니다.
  `target_hash` 출처 검사는 두 모드 모두에서 모든 로케일에 대해 실행됩니다. 최신 상태 여부는 각
  `## ` 섹션별로 관리되며 단위 도구 `run-translation.mjs`가 해시를 계산합니다. 긴 섹션(이 파일의
  게이트 목록은 파일의 약 절반에 해당함)은 해당 섹션을 조금이라도 수정하면 그 미러가 오래된 상태가
  된다는 뜻이며, 다음 웨이브가 실행될 때까지 PR 모드 검증에서 건너뜁니다. 영어 소스에 더 이상
  존재하지 않는 앵커는 전체 파일 비교로 대체됩니다.
- `i18n translation drift` — PR에서는 권고 수준으로, push, nightly 및 릴리스 생성 시점에는
  엄격하게 실행되므로 오래된 미러가 릴리스에 포함될 수 없습니다.

`scripts/i18n/sync-llm-mirrors.mjs`(`syncLlmMirrors()`로도 내보내며 `--dry-run` 지원)는 소스가
변경된 PR에서 `llm.txt` 미러를 다시 작성합니다. 릴리스 새로 고침, 번역 웨이브 및 예약된
`i18n-mirror-refresh.yml`도 이를 실행합니다. 예약된 새로 고침은 dry run으로 상속된 불일치를 감지하고
`check:docs-all` 전에 사본을 동기화합니다.

`docs/diagrams/` 아래의 README SVG 12개는 생성 파일입니다(`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams`로 모두 다시 생성). 각각에는 바이트 비교 단위 테스트
(`tests/unit/docs/readme-*-svg.test.ts`, 작업 `test-unit`)가 있으며, release 모드에서 커밋된 파일이
오래된 경우 실패합니다. PR에서는 `check:generated-artifacts`가 PR에서 수정한 SVG를 판정하고 기본
브랜치의 불일치는 릴리스 새로 고침에 맡깁니다([생성 파일 및 릴리스 시 작성되는 파생 기준선](#generated-files-and-derived-baselines-written-at-release) 참조). 또한 `check:docs-counts`는
`<text>` 노드에서 정식 숫자를 읽습니다. 따라서 외곽선 처리 단계는 외곽선 처리된 모든 문자열을
파일 안에 보이지 않는 `<text>`로 유지합니다. SVG 정식 숫자 검사는
`SVG_DIAGRAM_FILES`(`scripts/check/check-docs-counts-sync.mjs`)에 나열된 파일을 읽습니다:
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, 그리고 `public/images/tier-flow-dark.svg`와 `tier-flow-light.svg`입니다.
free-forever, catalog-entry, recurring-pool 및 scoring-factors 주장은
`promise-pillars.svg`, `free-tier-budget.svg` 및 `strategies-grid.svg`도 읽습니다. 이러한
생성기가 그리는 수치(provider 총수, MCP 도구 수, 라우팅 전략 수, free-forever provider 수 등)는
리터럴에서 가져오는 것이 아니라 `scripts/docs/readmeFacts.mjs`를 통해 사실 스냅샷
`docs/reference/derived-facts.json`에서 가져옵니다. 따라서 어느 브랜치에서든 다이어그램을 다시
생성하면 커밋된 파일이 재현됩니다. `free-tier-budget.svg`는 동일한 스냅샷
(`code.freeTierBudget`, facts probe가 기록한 카탈로그 요약)에서 행을 그리므로,
`FREE_MODEL_BUDGETS`를 변경하면 CI를 실패시키는 대신 다음 새로 고침에서 카드에 반영됩니다.

### 파생 값: `pr` 및 `release` 게이트 모드

기능 PR은 기본 브랜치의 상태에 의존하는 값을 절대 작성하지 않습니다(provider, migration,
MCP 도구 및 전략 수, README SVG 숫자, facts 스냅샷). 이 값들은 하나의 단계에서 모두 다시 계산하며,
릴리스와 nightly 파생 새로 고침 PR이 `npm run release:refresh-derived`를 실행합니다. 따라서
**릴리스 사이에는 기본 브랜치가 의도적으로 실제 코드보다 뒤처져 있으며**, 형제 PR에서 provider가
추가된 이후 트리를 실제 코드와 비교하는 게이트나 테스트는 모든 PR에서 실패하게 됩니다. 그러므로
파생 값을 판정하는 게이트는 `scripts/check/lib/gateMode.mjs`가 결정하는 두 모드 중 하나로 실행됩니다
(처음 일치하는 항목 우선):

1. 명령줄에서 `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` 환경 변수(`pr` 또는 `release`);
3. GitHub Actions 이벤트에서 자동으로 결정: head가 `release/v*`가 아닌 `pull_request`,
   `merge_group` 또는 `omni-queue/**`로의 push → `pr`; 그 외 모든 경우(push, schedule,
   dispatch, 릴리스 PR `release/v* → main`, 모든 로컬 실행) → `release`.

각 모드에서 `check:docs-counts`(`scripts/check/check-docs-counts-sync.mjs`)가 실패하는 경우:

| 모드      | 실패하는 경우                                                                                                                                                                                                                                                                                                                                                                                | 라이브 팩트 필요 여부 |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | 트리에서 수집한 팩트와의 모든 검사 및 엄격한 일치(`gate`가 항상 사용하던 동작): 오래된 카운트, 버전, 커버리지 하한 또는 SVG 숫자는 STRICT 드리프트로 간주                                                                                                                                                                                                                                    | 예                    |
| `pr`      | 변경으로 인해 발생한 항목만 동일한 클레임 추출기로 PR 베이스와 비교하여 검사: (1) 해당 검사 및 파일에 대해 베이스에 존재하지 않았던 관리 값이 변경된 경우("PR이 관리되는 숫자를 편집함 — 해당 줄을 베이스 텍스트로 복원"); (2) 베이스에 있던 필수 클레임이 head에서 사라진 경우. 팩트가 필요 없는 콘텐츠 불변 조건은 `release` 모드와 동일하게 실행되며, 릴리스 전용 검사는 나열된 후 건너뜀 | 아니요                |

에이전트 지침 파일에는 파생 카운트가 전혀 없습니다. `AGENTS.md`, `llm.txt`(및
`docs/i18n/*/llm.txt` 사본), bs `AGENTS.md` 포크,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` 및 모든 `skills/*/SKILL.md`는 소스(예:
`src/shared/constants/routingStrategies.ts`의 `ROUTING_STRATEGY_VALUES`)와
`npm run facts`를 대신 참조합니다. 불변 조건인 "No derived counts (agent-instruction file …)"은
두 모드 모두에서 해당 파일에 카운트(프로바이더, 마이그레이션, MCP 도구 및 스코프,
라우팅 전략, 스코어링 요소, 모드 팩)가 있으면 실패하므로, 릴리스 새로 고침에서 지침 파일을
다시 작성할 필요가 없습니다.

`pr` 모드에서는 작성자 브랜치가 관리 값을 편집할 수 있습니다: `chore/derived-*`(야간 새로 고침
PR), `release/v*`, 번역 웨이브 `docs/i18n-*` 및 `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). 큐 배치(`merge_group`, Mergify 초안,
`omni-queue/**`)는 게이트가 이미 PR별로 판단한 PR을 합산하므로 다시 판단하지 않습니다.

종료 코드: `0` 정상 · `1` STRICT 드리프트(`--strict` 사용 시 소프트 드리프트 포함) 또는 관리 값
위반 · `2` 인프라 오류 — 코드 팩트를 수집할 수 없음(tsx 프로브 실패 또는 시간 초과; 시간 제한은
`OMNIROUTE_FACTS_TIMEOUT_MS`이며 기본값은 600000ms) 또는 CI에서 PR diff 베이스를 확인할 수 없음.
종료 코드 2는 문서 불일치가 아닙니다. 작업을 다시 실행하거나 환경을 수정하십시오.

각 모드가 실행되는 위치:

| 위치                                                                                           | 모드                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 기능 PR — `ci.yml` 작업 `docs-sync-strict`, `quality.yml` 단계 "Docs accuracy"                 | `pr` (자동); 작업은 `BASE_SHA`로 base를 전달하고 `fetch-depth: 2`로 체크아웃                                                                                                                            |
| `merge_group`, `omni-queue/**` 후보, 병합 트레인의 전체 게이트 목록                            | `pr`                                                                                                                                                                                                    |
| 릴리스 PR (`release/v* → main`), 푸시, 예약 및 수동 실행                                       | `release`                                                                                                                                                                                               |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                   | HARD 항목은 `OMNIROUTE_GATE_MODE=pr`로 실행 ("base가 중단을 일으켰는가?"); DRIFT 항목 `derived-refresh`는 `npm run release:refresh-derived -- --check`를 실행 (엄격한 뷰이며 base-red를 절대 열지 않음) |
| Release (`/generate-release` 단계 0a 및 1; skill 연결은 별도의 소유자 승인 변경 사항)          | `npm run release:refresh-derived`가 파생 파일을 작성하고, 릴리스 PR 자체의 검사가 `release` 모드로 실행됨                                                                                               |
| `nightly-derived-refresh.yml` (매일, 가장 높은 `release/vX.Y.Z`, release-freeze 중에는 건너뜀) | `npm run release:refresh-derived -- --profile=nightly`; 차이가 있으면 `chore/derived-refresh`에서 PR 하나를 유지하며 절대 병합하지 않음                                                                 |

이를 수행하는 명령은 다음과 같습니다.

- `npm run facts`는 모든 파생 수치를 JSON으로 출력합니다 (`scripts/release/facts.mjs`).
  `--key=code.mcpTools`는 하나의 값을 출력하고, `--snapshot`은 라이브 트리 대신 커밋된 스냅샷을 읽습니다. facts를 수집할 수 없으면 종료 코드 2를 반환합니다.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`)는 파생 파일을 한 번의 실행으로 다음 순서에 따라 다시 계산합니다 (`--only=`에 사용하는 단계 ID): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (스냅샷), `docker-pulls`, `numbers`
  (counts 게이트의 재작성 계획을 문서에 적용한 후 해당 문서의 `docs/i18n/` 미러에도 적용), `readme-diagrams`,
  `skills` (생성된 `SKILL.md`), `e2e-timings` (트리에
  `syncE2eTimings`가 포함될 때까지 건너뜀), `ui-keys` (`en.json`에서 삭제된 키를 정리하고, `--rewritten-since=<ref>` — 기본값은 `origin/main` — 를 사용하면 마지막 릴리스 이후 다시 작성된 영어 값을 다시 대기열에 추가합니다. 값은 환경 또는 `.env`에 구성된 백엔드 (`OMNIROUTE_TRANSLATION_*`, 해당 키만 읽음)나 Google 엔진을 사용해 같은 실행에서 번역됩니다. 백엔드가 없으면 `__MISSING__` 마커를 절대 작성하지 않습니다. 릴리스 프로필은 실패하고, nightly는 해당 키를 건너뛰며, `--allow-untranslated`는 의도적으로 이를 작성합니다), `llm-mirrors` 및 `verify-generated` (작성 후 릴리스 모드의 `check:generated-artifacts`와 `check:agent-skills-sync`가 통과해야 하며, `--check`에서는 건너뛰고 `--only`에서 제외된 경우에도 건너뜁니다. 실패 시 종료 코드 2). `changelog` 단계는 선택 사항입니다 (`--with-changelog`, 릴리스 프로필에서만 사용). `--profile=nightly`는 버전 명시를 절대 변경하지 않습니다. `-- --check`를 사용하면 아무것도 작성하지 않으며, 변경될 파일이나 수동 편집이 필요한 관리 값이 하나라도 있으면 종료 코드 1로 종료하고 둘 다 나열합니다. 인프라 오류 시 종료 코드 2로 종료합니다. `--json`은 결과를 JSON으로 출력합니다. `docker-pulls` 단계는 Docker Hub에서 `diegosouzapw/omniroute`와 `cheaperinference/omniroute`의 pull 수를 합산하고 형식이 지정된 배지를 `docs/badges/docker-pulls.json`에 작성합니다. 이 단계는 `--check`에서 건너뛰며, Docker Hub 요청이 실패해도 기존 배지 파일을 그대로 유지한 채 새로 고침을 계속합니다.
- `docs/reference/derived-facts.json`은 마지막 새로 고침에서 사용한 facts의 스냅샷입니다. 새로 고침만 이 파일에 작성합니다. README SVG 생성기는 이를 읽으며, PR 단계의 단위 테스트는 라이브 코드가 아니라 커밋된 문서와 생성된 파일을 이 파일과 비교합니다. 테스트 모음에서 라이브 비교를 수행하는 유일한 부분은 `tests/unit/check-docs-counts-sync.test.ts`의 "릴리스 새로 고침이 사이클을 닫는지"입니다. 라이브 facts를 사용하고 새로 고침의 재작성 계획을 메모리에 적용했을 때 보고하지 않은 STRICT 차이가 남지 않으며, 다시 계획해도 아무것도 변경되지 않아야 합니다.

로컬에서 재현하려면 다음을 실행합니다 (로컬 실행은 기본적으로 `release`를 사용합니다).

```bash
npm run check:docs-counts                                       # release: 엄격 모드, 라이브 facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # 기능 PR이 평가되는 기준
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # 릴리스에서 재작성될 항목
```

확인 가능한 base가 없으면 (`BASE_SHA`/`BASE_REF`가 없고 로컬에 `origin/release/v<version>`도 없는 경우) 로컬
`pr` 실행은 경고를 출력하고 실패하는 대신 diff를 건너뜁니다.

### 작업: `i18n-ui-coverage`

| 스크립트                          | 검증                                                                                                                                                                                                 | 차단 여부          |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `check-ui-keys-coverage` (인라인) | UI i18n 키 커버리지가 ≥ 65%인지                                                                                                                                                                      | 예 (두 모드 모두)  |
| `check:ui-icu`                    | 모든 UI 카탈로그의 모든 메시지가 `IntlMessageFormat`으로 컴파일되는지                                                                                                                                | 예 (두 모드 모두)  |
| `check-ui-value-drift` (인라인)   | 다시 작성된 영어 **값**이 오래된 번역을 남기지 않는지                                                                                                                                                | 예 (릴리스 모드만) |
| `check-new-key-coverage` (인라인) | **새로운** 영어 키가 모든 로케일에서 번역되었는지 — `__MISSING__:` 마커가 거부되는지                                                                                                                 | 예 (릴리스 모드만) |
| `check-key-completeness` (인라인) | 모든 UI 카탈로그가 (그리고 `--catalog=cli`인 경우 모든 CLI 카탈로그가) `en.json`의 키 집합과 정확히 일치하는지; `pr` 모드에서는 각 카탈로그가 머지 베이스에서 PR이 변경한 자체 카탈로그와 비교되는지 | 예 (두 모드 모두)  |
| `check-translation-ratio`         | 로케일별 실제 번역 비율(영어와 동일함 / 플레이스홀더 / 누락 항목이 허용 목록 외부에 존재함)이 `config/quality/i18n-translation-baseline.json` + 여유분을 초과하지 않는지                             | 예 (릴리스 모드만) |

`fetch-depth: 0`이 필요합니다 — 값 변경 게이트가 머지 베이스와 비교하여 `en.json`의 차이를 계산합니다.

**두 모드(2026-11-13부터).** 기능 PR은 `en.json`(및
`bin/cli/locales/en.json`)의 키를 추가하거나 다시 작성하고 다른 로케일은 변경하지 않습니다.
`check:pr-derived-paths`(`pr-test-policy` 작업, `config/quality/derived-paths/translation.json`
제품군)는 이를 수행하는 기능 PR을 실패시킵니다. 다른 로케일은
`scripts/i18n/sync-ui-keys.mjs`의 `syncUiKeys()`를 호출하는
`release:refresh-derived`를 통해 릴리스마다 한 번 완료하거나 번역 웨이브를 통해 완료합니다
(누락된 키 추가, 삭제된 키 제거, 다시 작성된 영어의 번역을 `rewrittenSinceRef`로 표시,
번역). 게이트는 `scripts/check/lib/gateMode.mjs`에서 모드를 읽습니다. `pr` 모드(기능 PR,
`merge_group`, `omni-queue/**`)에서는 위의 릴리스 모드 게이트가
`SKIP reason=pr-mode`를 출력하고 0으로 종료합니다. `release` 모드(릴리스 PR,
`main`에 대한 푸시, `workflow_dispatch`, 로컬 실행)에서는 이전과 같이 엄격하게 적용되며,
릴리스 PR에서는 차이를 인식하는 게이트에 `BASE_REF=origin/main`이 설정되어
이번 주기에 추가되거나 다시 작성된 모든 키를 판단합니다. `--mode=pr`을 사용하면 기능 PR의
결과를 로컬에서 미리 확인할 수 있습니다.

`pr` 모드에서 로케일 카탈로그를 여전히 변경하는 PR(번역 웨이브, 릴리스 새로 고침,
번역 전용 수정)은 건너뛰지 않습니다. `check-key-completeness`는
(`scripts/i18n/lib/touched-catalogs.mjs`를 통해) 변경된 각 카탈로그를 머지 베이스의
동일한 카탈로그와 비교하여, 카탈로그에서 삭제된 키, `en.json`에 없는 키, 실제 번역에서
`__MISSING__:` 마커 또는 영어 텍스트로 변경된 항목, 또는 PR이 건드리지 않은 영어 문자열의
플레이스홀더/태그를 더 이상 보간하지 않는 값을 발견하면 실패합니다. PR에서 새로 추가된
카탈로그는 전체 `en.json` 키 집합을 포함해야 합니다. 이를 통해 PR이 변경한 카탈로그에
대해 비율 및 CLI 패리티 게이트가 확인할 사항을 검사합니다.

로케일 패리티 단위 테스트(`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`)는 `tests/_helpers/localeParityMode.ts`를 통해 동일한 모드를
따릅니다. `pr` 모드에서는 키 패리티 어설션을 건너뛰고, 머지 베이스 이후 영어가 변경된
키의 플레이스홀더 패리티는 릴리스 새로 고침에 맡깁니다(단위 테스트 작업의 얕은
체크아웃에서 이를 읽을 수 없는 경우에는 모든 키). 이 헬퍼는 **유일하게 승인된**
모드 조건부 건너뛰기입니다. `check:test-masking`은 `.skip(` 및 `{ skip: true }`를
집계하지만, 헬퍼가 반환하는 계산된 `{ skip: "<reason>" }`은 집계하지 않습니다.
따라서 `tests/unit/locale-parity-mode.test.ts`는 이를 사용할 수 있는 테스트 목록을
고정합니다 — 하나를 추가하려면 해당 목록을 검토하여 수정해야 합니다.

#### `check-ui-value-drift` — 오래된 번역 게이트

다른 게이트가 구조적으로 확인할 수 없는 한 가지 i18n 회귀를 포착합니다. 영어 값이 다시
작성되었는데 이전 영어에서 파생된 번역이 그대로 남아 비영어권 사용자가 확신에 찬 표현의
이제는 잘못된 문구를 계속 읽게 되는 경우입니다.

이 기능은 실제로 배포되었습니다. Antigravity 로그인 헬퍼가 추가될 때
`oauthModal.googleOAuthWarning`이 다시 작성되었고(#5203), **43개 로케일 중 39개**가
운영자에게 "전체 URL을 복사하여 아래에 붙여넣으라"고 안내하는 텍스트를 그대로 유지했습니다.
이는 해당 제공업체에서는 완료할 수 없는 흐름이었습니다. 다음 이유로 #8463까지 발견되지 않았습니다.

- `sync-ui-keys`는 **없는** 키만 보완하며, **오래된** 키는 보완하지 않습니다.
- `check-ui-keys-coverage`는 키 _존재 여부_를 집계하므로 오래된 번역도 커버된 것으로 계산합니다.
- `check-translation-drift`는 문서 미러인 `docs/i18n/<locale>/**.md`를 추적하며 —
  `src/i18n/messages/*.json`은 전혀 읽지 않습니다. 이 검사는 `docs-sync-strict` 작업에서
  실행되며, PR에서는 권고 수준이고 푸시 및 야간 실행에서는 엄격하게 적용됩니다. 번역 웨이브는
  미러를 새로 고치며 기능 PR은 새로 고치지 않습니다.

**기준선에 의존하지 않는 변경 감지 방식입니다.** 병합 기준점의 `en.json`과
작업 트리를 비교합니다. 영어 값이 변경된 모든 키에 대해, 아직 변경되지 않은 번역을
유지하고 있는 로케일은 오래된 상태로 간주됩니다. 이는 의도적으로 **기존 부채를
동결**합니다. 변경 사항만으로는 오래된 번역이 어떤 영어 문구에서 비롯되었는지
확인할 수 없으므로, 이 게이트는 현재 변경 사항이 건드린 부분만 판단합니다. 대안인
키별 해시 기준선은 약 600KB의 생성 파일이 필요하며, 이는 기존 기준선 중 가장 큰
파일의 3배이고 모든 i18n PR에서 변경 사항을 만들어 냅니다.

이를 충족하는 방법은 두 가지입니다.

1. 영향을 받는 번역을 업데이트하거나,
2. `__MISSING__:<new english>`로 설정합니다. 그러면 런타임이 수정된 영어 문구를
   제공합니다(`src/i18n/request.ts::deepMergeFallback`, #7258). 또한 해당 키는 번역
   대기열에 추가됩니다.

문자열의 **의미**가 변경된 경우에는 **키 이름을 변경하는 것**을 우선하세요. 새 키는
오래된 번역을 상속할 수 없습니다. #8463에서 사용한 패턴입니다.

```bash
npm run i18n:check-value-drift          # 엄격 모드(CI에서 실행)
npm run i18n:check-value-drift:warn     # 보고만 수행
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

기준 카탈로그를 읽을 수 없는 경우(기준 ref가 없는 shallow clone), `check-openapi-breaking`과
동일하게 `SKIP reason=base-unresolved`와 함께 종료 코드 0으로 종료됩니다. 릴리스 모드에서만
적용됩니다. 기능 PR은 영어 문구를 다시 작성하고 종료하며, 릴리스 새로 고침 단계에서 남아 있는
번역을 표시합니다(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, 동일한
`findStaleTranslations` 사용).

### 작업: `i18n`

전체 i18n 검증 매트릭스(로케일당 하나의 작업)입니다. 전체 작업은 참고용입니다.

| 스크립트                        | 검증 항목            | 차단 여부                                         |
| ------------------------------- | -------------------- | ------------------------------------------------- |
| `validate_translation.py quick` | 로케일별 번역 완전성 | **참고용**(전체 작업에 `continue-on-error: true`) |

### 작업: `pr-test-policy`

풀 리퀘스트에서만 실행됩니다.

| 스크립트               | 검증 항목                                                                                                                           | 차단 여부 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, 또는 `bin/`의 프로덕션 코드를 변경하는 PR에는 테스트가 포함되거나 업데이트되어야 함(하드 규칙 #8) | 예        |
| `check:test-masking`   | 변경된 테스트 파일이 순 어서트 수를 줄이거나 `assert.ok(true)` 항등식을 추가하지 않는지 확인                                        | 예        |
| `check:pr-evidence`    | PR 본문에 변경 사항에 대한 테스트/VPS 근거가 인용되어 있는지 확인(하드 규칙 #18을 PR 본문 검색으로 자동화 — 취약하며 Backlog 참고)  | 예        |

### 작업: `test-vitest`

`build` 후 실행됩니다. 실패하면 병합을 차단합니다.

| 스위트           | 검증 항목                                           | 차단 여부                                                                                    |
| ---------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP 서버(110개 도구), autoCombo, 캐시 — vitest 러너 | 예                                                                                           |
| `test:vitest:ui` | UI 컴포넌트 테스트 — vitest 러너                    | **차단** — 기존 실패는 `vitest.config.ts`에서 명시적으로 제외되며, 새 실패는 작업을 실패시킴 |

### 작업: `test-doc-pinned`

문서 또는 메시지 카탈로그를 변경하는 코드가 없는 풀 리퀘스트에서 실행됩니다
(`code != 'true'`이고 `docs == 'true'` 또는 `i18n == 'true'`). 실패하면 병합을 차단합니다
(작업의 `if`와 동일한 허용 조건 `pr-without-code`를 사용).

이러한 PR은 단위 테스트, Vitest 및 통합 작업을 건너뛰지만, 일부 테스트는 문서나
카탈로그를 파일로 읽습니다(`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28까지는 이러한 테스트가 omni-queue 배치에서만
실행되었으며, 문서 PR 하나가 테스트 하나를 실패시키면 전체 배치가 실패했습니다.

| 스크립트                                      | 수행 내용                                                                                                                        |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 변경된 문서나 카탈로그, 또는 이를 포함하는 디렉터리를 명시하는 추적된 테스트 파일을 나열                                         |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json`에서 읽은 `test:unit:ci:shard`, `test:integration:ci`, `test:vitest`, `test:vitest:ui`의 명령으로 해당 목록을 실행 |

변경된 파일은 풀 리퀘스트의 병합 커밋에서 읽습니다. 즉, 병합 커밋의 첫 번째 부모와
병합 커밋을 비교합니다(`git diff --name-only --no-renames HEAD^1 HEAD`). 이는 기준
tip 위에 PR이 변경한 내용을 의미하며, 이름 변경의 경우 양쪽 경로를 모두 포함합니다.
작업은 이벤트 SHA를 사용하지 않고 아무것도 가져오지 않으며, 체크아웃이 두 부모를
가진 병합이 아니면 실패합니다.

테스트는 경로 리터럴, import(상대 경로 또는 `@/` 및
`@omniroute/open-sse/` 별칭을 통한 import), 또는 보간이 포함된 템플릿으로 파일을
명시할 수 있습니다. 이때 정적 디렉터리 부분도 적용됩니다(`docs/i18n/${locale}/...`는
`docs/i18n`을 명시). 헬퍼는 한 단계까지 추적합니다. 즉, 변경된 파일을 명시하는
`tests/` 또는 `scripts/` 아래의 테스트가 아닌 모듈은 이를 import하거나 해당 경로를
명시하는 모든 테스트를 고정합니다. 선택 과정은 테스트를 실행하는 쪽으로 보수적으로
동작합니다. 이 작업의 어떤 스위트도 수집하지 않는 파일(e2e 스펙 또는 하위 패키지의
테스트)은 작업 요약에 나열되지만 실행하지 않습니다.

빈 선택은 설치가 시작되기 전에 작업을 종료합니다. diff에 코드가 포함된 경우 작업은 다음을 건너뜁니다.
단위, Vitest 및 통합 작업은 모든 테스트를 실행합니다.

선택 항목이 여전히 확인할 수 없으므로 배치에서만 실행되는 항목은 다음과 같습니다.

- 두 개 이상의 헬퍼 모듈을 거쳐 도달하는 문서(헬퍼의 헬퍼);
- 테스트가 스크립트 경로를 리터럴로 지정하지 않고 생성한 스크립트가 읽는 문서 또는 테스트가 가져오는
  `src/`나 `open-sse/` 아래의 모듈.

### 야간 워크플로(예약 실행, 참고용)

이 워크플로는 cron 일정(`workflow_dispatch` 포함)에 따라 실행되며 PR에서는 실행되지 않습니다. 모두 참고용입니다.

| 워크플로               | 검증                                                                                                                                                         | 차단 여부  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `nightly-property`     | 무작위 시드와 높은 실행 횟수를 사용하는 fast-check 속성 테스트                                                                                               | **참고용** |
| `nightly-resilience`   | 힙 증가 게이트, 장애 주입 카오스 테스트, k6 부하/지속성 테스트                                                                                               | **참고용** |
| `nightly-llm-security` | promptfoo 인젝션 가드(차단 모드) + garak 프로브(프로바이더 시크릿이 없으면 건너뜀)                                                                           | **참고용** |
| `nightly-schemathesis` | `docs/openapi.yaml`을 사용해 실행 중인 OmniRoute를 대상으로 수행하는 OpenAPI 계약 퍼징(schemathesis) — 사양 위반/처리되지 않은 500 오류를 발견함(Fase 8 B.4) | **참고용** |
| `nightly-mutation`     | 빠른 단위 테스트 레인에 대한 Stryker 변이 테스트 점수 — 살아남은 변이는 취약한 assert를 드러냄                                                               | **참고용** |
| `nightly-compat`       | 지원되는 `engines.node` 범위 전반의 Node 엔진 호환성 매트릭스                                                                                                | **참고용** |

성능 기준선(힙, TTFB, 빌드 시간)은 기록되지만 게이트로 사용되지는 않습니다. [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md)(`npm run perf:lts-baseline`)를 참조하세요.

---

## 속도 단계(2026-08-30 → v4.0 LTS): 모든 기준선이 20% 느슨해짐

소유자 결정(2026-08-30): v4.0 모듈화까지는 부채 한도를 유지하는 것보다 배송 속도가 더 중요합니다. 모든** 숫자** 래칫 기준선은 한 번의 감사 가능한 통과에서 20% 느슨해졌으며 단계는 `config/quality/quality-baseline.json` 에 선언되었습니다.

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| 무엇이 바뀌었나                                                                                                                                                        | 어디                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — 낮을수록 좋음 카운트 × 1.2, 높을수록 좋음 백분율 ÷ 1.2 (커버리지 하한 60 유지, `eslintErrors` 유지 0, `eslintWarnings` 0 → 동결 억제 카운트의 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` 참고는 → 이후의 모든 내용을 나열합니다)          |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, 모든 `frozen[*]` / `testFrozen[*]` 라인 캡 × 1.2                                                                                                     | `file-size-baseline.json`                                                                              |
| 파일별/TS 코드별 수는 × 1.2입니다.                                                                                                                                     | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` 자문이 되고 `_policy.requireTighten === false` 는 자문이 됩니다.                                                                                   | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| 야간 `bank-ratchet-shrinks` 일시 중지(측정된 축소를 저장하고 헤드룸을 취소함)                                                                                          | `.github/workflows/nightly-release-green.yml`                                                          |

허용 목록(`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, ...)은 다음과 같습니다.** ~ 아니다** 예산은 건드리지 않았습니다. Pass/fail 정책 게이트(비밀, SQL 규칙, docs/env 계약, i18n 패리티, 단위 테스트)는 변경되지 않습니다. — 빨간색 테스트는 여전히 빨간색 테스트입니다.

**압형**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — 원샷 이완(`scripts/quality/relax-baselines.mjs`); 같은 메모로 두 번 실행하는 것을 거부합니다.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — 는 CI 와 같은 방식으로 모든 숫자 게이트를 측정하고 게이트당 남은 헤드룸(`scripts/quality/baseline-headroom.mjs`)을 인쇄합니다. 야간 `baseline-headroom` 작업은 워크플로 실행 요약에 테이블을 게시하고 해당 JSON/Markdown 보고서를 `baseline-headroom-<run_id>` 로 업로드하여 90일 동안 보관합니다. 경고 및 위험 행은 한도의 10% 이내이거나 이미 초과한 게이트를 식별합니다. 예산 소모에 대한 조기 경고로 이 보고서를 검토하세요. 문제가 있는 게이트의 `_rebaseline_*` 노트를 검사합니다. 해당 작업은 더 이상 영구적인 문제를 생성하거나 업데이트하지 않습니다. #12149 이전 보고서 기록을 보존합니다.

**2026년 8월 30일 이후 새 코드 모드(Clean-as-You-Code) —, PR 빠른 경로만 해당**

`pull_request` 이벤트에서 `quality.yml` `--base-ref <PR base SHA>` `check:file-size`, `check:complexity-ratchets` 및 `check:dead-code` 로 전달합니다. `check:complexity-ratchets` 및 `check:dead-code` 의 경우 게이트는 HEAD 병합 기반과 비교합니다.** PR 가 건드린 파일로 제한됨** (`scripts/check/newCodeMode.mjs`: 병합 기반은 일회용 `git worktree` 에서 구체화되고 ESLint/knip 그곳에서 실행되며 HEAD 에서는 파일별 수가 다릅니다.)

- **블로킹** — PR 는 변경된 파일(로그의 `complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` )에 cyclomatic/cognitive 위반 또는 데드 내보내기를 추가했습니다.
- **자문** — 전체 합계와 고정된 기준선 비교. 상속된 드리프트는 결코 무고한 PR 빨간색으로 만들지 않습니다. 릴리스 조정 시 드리프트가 다시 동결되고 헤드룸 작업에서 감시됩니다.

`check:file-size` 자체 용어(`scripts/check/check-file-size.mjs`, #8522)에 따라 기본 참조를 사용합니다. 트리의 모든 소스 및 테스트 파일을 확인하고, `git show` 사용하여 PR 기본에서 각 줄 수를 읽고, 파일이 기준 상한(기준선 외부 파일의 경우 `frozen` / `testFrozen` 또는 `cap` / `testCap` ) 및 기본 크기보다 큰 경우에만 실패합니다. 따라서 이미 베이스에 표류한 파일은 무고한 PR 레드화하지 않습니다.

`check:boundary:ratchet` 단일 숫자(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`)에 동일한 규칙을 적용합니다. PR 이벤트에서 `quality.yml` fast-gates와 `ci.yml` lint 작업은 모두 PR 베이스 SHA 를 전달하고 기본 커밋은 `git archive` 내보내기에서 측정되며 `open-sse → src` 에지 개수가 `metrics.boundaryOpenSseToSrc` 및 기본 개수보다 큰 경우에만 PR 실패합니다. 천장 위의 베이스 드리프트가 보고되지만(`base drift herdado`) 무고한 PR 은 빨간색으로 표시되지 않습니다. push → main은 절대 상한선을 유지하고, 확인할 수 없는 기본 SHA 경고와 함께 다시 그 상한선으로 돌아갑니다. 상대적 실패 시 게이트는 판정 전에 베이스에 없는 최대 10개의 가져오기 에지를 `[boundary] new edge: <from> → <to>` 로 나열하고 생략된 수를 보고합니다. GitHub Actions에서 나열된 각 가장자리는 해당 경로가 200자 표시 제한 내에 있고 레거시 `##[` 작업 흐름 명령 마커가 없을 때 가져오기 파일에 연결된 오류 주석도 생성합니다.

옴니 큐 후보( `omni-queue/**` 에 대한 푸시, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) 참조)는 풀 요청과 동일한 처리를 받습니다. 두 워크플로 모두 후보 기반(`needs.changes.outputs.candidateBase`)을 `--base-ref` 로 전달하고 `check:ts7-diagnostics-ratchet` 도 이에 대해 실행됩니다. 두 개의 새로운 코드 게이트의 경우 비교 기준은 상위 병합 커밋의 첫 번째 상위가 아닌 SHA 자체이므로 배치의 모든 풀 요청이 판단됩니다.

`workflow_dispatch` 실행, 릴리스-그린 스윕 및 야간 헤드룸 작업에는 PR 기반이 없으며 절대(글로벌) 비교를 유지합니다. 적용 범위, 복제 및 유형 적용 범위는 현재 전 세계적으로 유지됩니다(그들의 도구는 파일별 diff를 저렴하게 생성하지 않음). 동일한 처리에 대한 — 후보입니다.

**v4.0에서 단계 종료(LTS = "정상으로 돌아가지" 않고 이전보다 더 엄격해짐)**

1. 순수한 `release/v4.0.0` 팁: 기록을 위한 `npm run quality:headroom --json`, 그런 다음 `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, 각 유형 검사 게이트의 `--update` — 모든 기준선은 측정된 값으로 떨어집니다.
2. `quality-baseline.json` 에서 `_policy` 삭제하고( `--require-tighten` 및 야간 뱅킹을 다시 준비), `check-openapi-coverage.mjs` 에서 `THRESHOLD = 36` (또는 그 이상)를 복원합니다.
3. 모듈화가 성과를 거둔 측정 범위 이상으로 강화합니다. 파일 크기 `cap` 1000(또는 800)으로 되돌리고, 적용 범위는 + 5, 모듈화된 패키지에 대한 데드 익스포트는 0입니다.

## 래칫 기준선 (`quality-baseline.json`)

래칫 엔진 (`scripts/quality/check-quality-ratchet.mjs`)은 `quality-baseline.json`을 읽고
새로 수집된 `quality-metrics.json`과 비교합니다. 엡실론을 초과하여 회귀하는 메트릭이 있으면
빌드가 실패합니다. `ci.yml`에서 엔진은 기준선의 서로 겹치지 않는 두 슬라이스에 대해 두 번 실행됩니다.
`test-coverage`에서는 `--only coverage.`를, `quality-gate`에서는 `--except coverage.`를 사용합니다
([커버리지 래칫은 `test-coverage`에서 실행됨](#the-coverage-ratchet-runs-in-test-coverage) 참조).

현재 추적되는 메트릭:

| 메트릭                | 방향   | 의미                            |
| --------------------- | ------ | ------------------------------- |
| `eslintWarnings`      | `down` | ESLint 경고 수가 증가하면 안 됨 |
| `coverage.statements` | `up`   | 구문 커버리지가 하락하면 안 됨  |
| `coverage.lines`      | `up`   | 라인 커버리지가 하락하면 안 됨  |
| `coverage.functions`  | `up`   | 함수 커버리지가 하락하면 안 됨  |
| `coverage.branches`   | `up`   | 분기 커버리지가 하락하면 안 됨  |

진정한 개선 후 기준선을 업데이트하려면:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` 플래그는 현재 측정된 값을 `quality-baseline.json`에 기록합니다.
개선 사항을 반영하는 것은 기능 PR의 작업이 아니라 릴리스/나이트리 작업입니다. `--require-tighten`
(Fase 6A.5)은 릴리스 모드(push, schedule, 릴리스 PR, 로컬 실행)에서만 반영되지 않은 개선 사항을
실패 처리합니다. 기능 PR(`pr` 게이트 모드)에서는 개선 사항을 정보로 출력하고 통과시키며,
두 모드 모두에서 회귀는 실패 처리합니다. 속도 단계에서는 어디서나 자문 수준으로 동작합니다
(`_policy.requireTighten: false`). 자세한 내용은
[생성 파일 및 릴리스 시 작성되는 파생 기준선](#generated-files-and-derived-baselines-written-at-release)을 참조하세요.

### CodeQL 래칫: 갱신 주기 및 수동 트리거

**범위.** 풀 리퀘스트에서 (`ci.yml` → `quality-gate` 및
`quality.yml` → `lint-guard`의 `CODEQL_RATCHET_SCOPE: auto`) 게이트는 PR이 도입한 항목을 판단합니다.
즉, PR 자체의 분석(`refs/pull/N/head`, 헤드 커밋 기준)에서 열려 있으며 기본 브랜치에는 열려 있지 않은
경고를 대상으로 합니다. PR이 하나 이상의 경고를 도입하고 기본 개수와 도입된 경고의 합이
`metrics.codeqlAlerts.value`를 초과할 때만 실패합니다. 헤드 분석을 위해
`CODEQL_RATCHET_WAIT_SECONDS`(두 워크플로 모두 900; `--wait`가 이를 우선함)만큼 기다리며,
60초마다 폴링합니다. 5xx 오류는 한 번 재시도합니다. 분석이 없거나 다른 API 오류가 발생하면
아래의 릴리스 범위로 대체하고 로그에 이를 표시합니다. 기본 브랜치가 이미 한도를 초과한 경우,
PR 범위는 PR 검사에 `::warning` 주석("release over the CodeQL ceiling: N > M")을 출력하지만
PR을 실패시키지는 않습니다. 다음 명령으로 로컬에서 PR 판정을 재현할 수 있습니다:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**릴리스 범위가 차단하는 위치.** 릴리스 범위는 기본 브랜치의 열려 있는 경고를 한도와 비교합니다.
`main`으로 푸시할 때만 차단합니다. `ci.yml`과 `quality.yml`은 `main` 및 `omni-queue/**`에 대해서만
푸시 시 실행되고, 단계는 omni-queue 후보에서 `continue-on-error`이며, Release-Green은 이를
DRIFT 항목으로 기록합니다. DRIFT 항목은 base-red를 열지 않습니다. 따라서 `main`에 병합되기 전에는
릴리스가 한도를 초과해도 아무것도 차단되지 않습니다. 경고 5개인 기준선에 각각 하나의 경고를 추가한
두 PR은 모두 통과하고, 릴리스는 빨간색 검사 없이 7개에 도달하며 이후 PR에 `::warning`만 표시됩니다.
선택적으로 활성화하는 `validate-release-green.mjs --codeql-hard`(기본값은 꺼짐; 소유자의 판단에 따름)는
측정된 개수가 한도를 초과할 경우 HARD로 처리하여 병합을 보류하는 base-red 이슈를 엽니다.
측정을 건너뛴 경우에는 DRIFT로 남습니다. `nightly-release-green.yml`에서 이를 활성화하려면
검증 단계에 `security-events: read`와 `GH_TOKEN`도 필요합니다. 이것들이 없으면 래칫은 건너뛰고
항목에 "not measured"가 보고됩니다.

릴리스 범위는 **PR마다가 아니라 일정에 따라 갱신되는 리포지토리 상태를 읽습니다.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup`은
`state: configured`, `schedule: weekly`를 보고합니다. 이는 푸시마다 수행되는 분석이 아니라
GitHub의 기본 설정 스캔입니다. 따라서 경고를 **수정**한 PR이 병합된 후에도 다음 예약 스캔이
실행될 때까지 릴리스 범위는 더 높은 이전 개수를 계속 읽습니다. 열린 PR은 PR 범위에서 판정되므로
오래된 릴리스 개수로 인해 더 이상 빨간색 상태가 되지 않습니다.

**수동 갱신**: `gh workflow run codeql.yml --ref release/vX.Y.Z`는 분석을 다시 실행하고
몇 분 내에 경고를 다시 게시합니다. 먼저 `.github/workflows/codeql.yml`을 읽으세요.
헤더에는 이 워크플로가 **GitHub의 "default setup"과 충돌하기 때문에**
`workflow_dispatch` 전용이라는 설명이 있습니다
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
`push`/`pull_request`/`schedule` 트리거를 복원하려면 먼저 **소유자의 작업이 필요합니다**:
Settings → Code security → CodeQL: Default → Advanced. 해당 전환 없이 `schedule:` 트리거를
추가하지 마세요. 실패하는 실행만 발생합니다.

**개수가 감소한 후 기준선을 강화하세요** — `node scripts/check/check-codeql-ratchet.mjs
--update`는 새로 측정된 개수를 `quality-baseline.json` →
`metrics.codeqlAlerts.value`에 기록하여, 래칫이 이전 한도까지의 회귀를 조용히 허용하지 않도록 합니다.
작업 예시(2026-09-02/03): PR #12502가 실제 경고 7개를 수정했고(측정된 열려 있는 경고 13 → 6),
PR #12530이 이에 맞춰 고정된 기준선을 11 → 6으로 강화했으며, 이후 남은 6개도 경고별 근거를
기록하여 0개로 해제했습니다.

**해제 여부는 운영자의 판단입니다(Hard Rule #14)** — 해제 주석에 기술적 근거를 기록하지 않고
CodeQL 경고를 해제하지 마세요. 업스트림 프로토콜 요구 사항에는 `won't fix`, 테스트 픽스처에는
`used in tests`, CodeQL이 감지할 수 없는 새니타이저에는 `false positive`를 사용합니다
(선례: `docs/security/ERROR_SANITIZATION.md`).

---

## 테스트 재시도 정책 (WS5.4, v3.8.49)

재시도는 전역 일괄 적용이 아니라 러너별로 적용합니다. 전역 일괄 재시도는 실제 회귀를
감지할 수 없는 플래키 테스트로 바꿉니다.

| 러너             | 정책                                                                                                                   | 이유                                                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI에서만 `retries: 2`를 적용하고, `trace: on-first-retry`를 사용합니다.                                                | 브라우저/네트워크 타이밍은 실제로 비결정적입니다. 트레이스가 포함된 재시도는 플래키 테스트를 진단 가능한 아티팩트로 바꿉니다. |
| Vitest           | 전역 재시작 없음. 플래키 테스트로 입증된 경우 명시적인 테스트별 재시도를 적용합니다(PR에서 변경 사항을 확인하고 검토). | 격리 목록을 저장소에 유지하여 불투명하게 관리되지 않도록 합니다.                                                              |
| node:test (unit) | 재시도하지 않습니다. 절대로 재시도하지 않습니다.                                                                       | 플래키한 단위 테스트는 테스트 자체의 버그입니다. 다시 실행하지 말고 수정해야 합니다.                                          |

플래키 텔레메트리가 수집되면(WS5.2/5.3) 목표 SLO는 테스트별 플래키 비율 <1%
("지금 수정" 기준), 파이프라인별 통과율 ≥95%입니다. 업계 참고 값이며 —
자체 측정 결과를 기준으로 재조정합니다.

## 릴리스 수준 래칫 드리프트 (WS5.5, v3.8.49)

래칫(파일 크기, 복잡도, eslint 경고)이 순수 릴리스 팁에서 회귀한 경우,
즉 병합의 조합으로 인해 회귀가 발생했지만 개별 PR 브랜치에서는 어느 것도
단독으로 회귀를 재현하지 못하는 경우, 수정 책임은 **릴리스 캡틴에게 있으며, 릴리스 브랜치에서 한 번만**
수행합니다. 추출/리팩터링을 우선하고, 문서화된 근거 항목이 있을 때만 기준선을 재설정합니다.
조합 드리프트를 기여자의 PR에 전가하지 말고, PR별로 기준선을 재설정하지 마십시오
(그렇게 하면 실제 회귀가 숨겨집니다). 먼저 구분하십시오. 자신의 PR이 원인이라고 가정하기 전에
프로브 worktree에서 순수 팁을 기준으로 실패를 재현해야 합니다.

## 생성된 파일 및 파생 기준선(릴리스 시 작성)

계획 2026-11-13("파생 숫자와 텍스트는 릴리스 시에만 확인"): 기능 PR은
**소스** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, 스킬 카탈로그,
무료 티어 카탈로그, 새로운 e2e 사양 — 을 변경합니다. 이 PR은 해당 소스에서 계산되는 파일을
재생성하지 않으며, 측정된 개선 사항을 기준선에 반영하지도 않습니다. 이러한 파일은
릴리스 새로 고침(`release:refresh-derived`) 또는 야간 새로 고침 PR에 의해 한 번 다시 작성됩니다.
이전에는 모든 자매 PR이 자체적으로 재생성된 사본을 포함했고, 다음 병합과 충돌했습니다
(2026-11-13: 열려 있는 PR 321개 중 30개가 `PROVIDER_REFERENCE.md`를 다시 작성했고, 26~28개가
README 다이어그램을 다시 작성했습니다).

**가드.** `check:pr-derived-paths`(`pr-test-policy` 작업)는
`config/quality/derived-paths/`의 한 패밀리에 속한 파일을 건드리는 기능 PR을 실패 처리합니다:

| 패밀리      | 파일                                                                                                                                                                                                                                       | 다시 작성하는 도구                                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; 생성된 README SVG 12개; `skills/*/references/**`; 사용자 지정 블록이 없는 `SKILL.md` 파일 | `release:refresh-derived`(facts, docker-pulls), `node scripts/release/reach-facts.mjs`(야간), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                          | `balance-e2e-shards.mjs --sync`(`syncE2eTimings()`)                                                                                                                                 |

작성자(`release/v*`, `chore/derived-*`, 기준선의 경우 `chore/bank-ratchet-*`)는 예외이며,
한 패밀리와 그 동반 항목만 변경하는 PR도 예외입니다(`generated`의 경우 생성기 스크립트, 해당
테스트, 에이전트 스킬 입력 — `src/shared/constants/agentSkills.ts`, 직접 작성한 `skills/**`
문서, `docs/openapi.yaml` — 및 `changelog.d/**`). 예를 들어 hero 레이아웃 변경과 이에 따라
재생성된 SVG, 또는 테스트가 재생성된 `SKILL.md` 파일을 읽는 스킬 수정이 이에 해당합니다.
직접 작성한 `<!-- skill:custom-start -->` 블록이 있는 `SKILL.md`는 패밀리에 포함되지 않습니다.
해당 사용자 지정 블록은 기능 옆에서 계속 편집할 수 있습니다.

고아 정리는 패밀리 기준으로도 판단하지 않습니다. 병합 기준에 해당 미러가 있었고 `<doc>`가 PR의
헤드에 더 이상 존재하지 않는 경우, PR은 `docs/i18n/<locale>/<doc>`를 삭제할 수 있으며,
`sources`에서 해당 문서를 제거하기 위한 목적으로만 `.i18n-state.json`을 편집할 수 있습니다.
가드는 이러한 파일을 `orphan-cleanup` 아래에 나열합니다. 아직 존재하는 문서의 미러를 삭제하는
것은 계속 위반입니다. 해당 상태를 추적하는 다른 파이프라인이 없고, `llm.txt` 및
`CHANGELOG.md` 미러에는 자체 작성자가 있기 때문입니다.

**게이트 모드별 검사**(`scripts/check/lib/gateMode.mjs`; 헬퍼
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                | `pr` (feature PR, queue batch)                                                                                                                                                                          |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | 모든 skill은 generator 출력과 일치해야 함                                    | 생성된 텍스트(custom block 외부) 또는 PR에서 수정한 `references/`에 해당하는 skill만 검사하며, 그 외에는 `SKIP reason=pr-mode`                                                                          |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | 모든 SVG는 generator와 일치해야 하며, 모든 spec에는 timings 항목이 있어야 함 | PR에서 수정한 artifact만 검사하며, 나머지는 `SKIP reason=pr-mode`; diff base가 없으면 모든 artifact를 판정함(fail-closed)                                                                               |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | 모든 SVG                                                                     | base가 확인되는 경우 PR에서 수정한 SVG만 검사함. `test-unit`의 얕은 PR checkout에는 base가 없으므로 해당 테스트는 `SKIP reason=base-unresolved`로 건너뛰고, 비교는 `check:generated-artifacts`가 담당함 |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | 모든 spec에는 항목이 있어야 함                                               | SVG 테스트와 동일한 규칙을 따름(새 spec은 median weight로 실행됨)                                                                                                                                       |
| `check-quality-ratchet.mjs --require-tighten`                               | 은행에 기록되지 않은 개선은 실패함(`_policy` 제외)                           | 개선 사항은 보고만 하며 절대 실패시키지 않음. regression은 여전히 실패함                                                                                                                                |

Release 모드는 분리 이전에 이 검사들이 사용하던 verdict, exit code 및 메시지를 유지하며, 최대
한 줄만 추가되어 확인된 모드를 표시함(`[agent-skills-sync] mode=release (auto: local run)`).
테스트는 node:test의 `{ skip: releaseOnlyUnlessTouched(...) }` 옵션을 통해 건너뛰며, 이 옵션은
`check:test-masking`이 report-only 블록에 나열함(`.skip(`도 아니고 `{ skip: true }`도 아니므로
hard skip으로 간주되지 않음). `check:generated-artifacts`는 base를 확인할 수 있는 곳에서 실행됨:
job `lint`(`fetch-depth: 0`)에서 `check:agent-skills-sync` 바로 다음에 실행됨. 로컬에서는
`npm run check:generated-artifacts -- --mode=pr`를 실행하여 PR에서 해당 단계가 판정하는 항목을 확인할
수 있음. `check:docs-counts`의 provider-total 교차 검증("Provider reference total (doc vs live modules)")은
counts gate의 일부이며 해당 gate 자체의 모드를 따름.

의도적으로 어느 family에도 속하지 않는 항목: 사람이 결정하는 policy 파일(`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`)과 feature
PR에서 코드와 함께 수정해야 할 수 있는 ceiling(`quality-baseline.json` metric 항목,
typecheck/file-size/complexity baseline, `eslint-suppressions.json` — PR에서 고정된 위반을
수정하면 pre-commit ESLint 실행에서 정리됨). `src/i18n/routeNamespaces.generated.json`도
생성되지만 feature PR에 유지됨. 앱이 이를 런타임에 import하므로 refresh를 기다릴 수 없기 때문임.

## 래칫 축소분 반영 — 하향 방향 (#8584)

래칫은 절반만 자동화되어 있으며, 그것도 잘못된 절반입니다. 상한을 **높이는** 것은
10초면 끝나는 수동 JSON 편집이며, 실패한 PR의 차단을 해제하는 가장 빠른 방법입니다.
상한을 **낮추려면** 누군가 `--update`를 실행하고 결과를 커밋해야 합니다. 하지만
`bank-ratchet-shrinks` 작업이 추가되기 전까지 이를 실행하는 워크플로는 없었습니다.
측정된 결과(2026-07-25): 800줄 신규 파일 상한 이하인 동결 파일이 이미 18개였고, 최악은
132배였습니다(`src/shared/validation/schemas.ts`, 19줄 파일에 2,523 상한 적용).
복잡도 상한은 약 37개의 기준선 재설정 메모에 걸쳐 `1794 → 2169`로 증가했으며,
감소는 정확히 한 번(−1)이었습니다. 또한 "다음 주기에 `--update`로 강화"한다는 문구는
31번 작성되었지만 실제로 이행된 것은 한 번뿐이었습니다. 상한이 그 상한을 발생시킨
코드보다 오래 남으면, 완료된 모든 분해 작업이 해당 파일을 다음에 편집하는 사람을 위한
증가 허용량으로 조용히 바뀝니다.

`nightly-release-green.yml` → **`bank-ratchet-shrinks`** 작업이 이 루프를 닫습니다.

|           |                                                                                                |
| --------- | ---------------------------------------------------------------------------------------------- |
| 실행 조건 | `schedule`(하루 3회) + `workflow_dispatch` — 의도적으로 `push`에서는 실행하지 않음             |
| 측정 대상 | 가장 높은 `release/vX.Y.Z`, `release-green`과 동일한 해석 방식 및 주입 방지 장치 적용          |
| 기록 내용 | `check:file-size --update` 및 `check:complexity-ratchets --update`(둘 다 설계상 축소만 가능)   |
| 검증 방법 | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                       |
| 제공 방식 | 릴리스 브랜치를 대상으로 항상 최신 상태인 PR 하나 — 강제 업데이트하며, 중복 PR을 생성하지 않음 |

축소분 반영은 지연 시간 요구사항이 없으므로 푸시별이 아니라 일괄 처리합니다
(8시간 이내에 축소분이 반영되면 충분합니다). 반면 병합별 실행은 병합 작업이 집중되는 동안
PR 브랜치를 반복해서 다시 빌드하고 매번 전체 ESLint 순회 비용을 발생시킵니다.
감지는 계속 푸시 시점(`release-green`)에 수행하며, 반영만 일괄 처리합니다.

### 안전성 검증기

이 작업은 사람의 개입 없이 기준선에 기록하므로, 이를 안전하게 만드는 것은
`verify-ratchet-bank.mjs`입니다. 이 스크립트는 `--update` 실행 후의 트리를 `HEAD`와
비교하며, 모든 변경이 다음 중 하나에 해당하지 않으면 **커밋이 생성되기 전에 작업을 중단**하여
PR도 열지 않습니다.

- `frozen` / `testFrozen` 숫자 항목의 값이 **낮아지거나** 항목이 **제거됨**
- `complexity-baseline.json` → `count`가 **낮아짐**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value`가 **낮아짐**

그 밖의 모든 변경은 실패합니다. 숫자를 높이거나, 항목을 추가하거나, `cap`/`testCap`을 변경하거나,
`_rebaseline_*` 메모를 삭제/재작성하는 경우가 이에 해당합니다. 이러한 메모는 각 상한이 존재하는
이유를 보여 주는 감사 추적 기록이며, 파일 항목과 동일한 `frozen` 객체 안에 저장됩니다.
상한을 높일 수 있는 봇은 현 상태보다 명백히 더 나쁩니다. 회귀 방지 테스트:
`tests/unit/verify-ratchet-bank.test.ts`.

이 작업은 절대로 `release/*`에 푸시하지 않습니다. PR은 사람이 병합하므로,
잘못된 측정값이 검토 없이 반영될 수 없습니다.

## 허용 목록 정책

기존 위반에 대해 실패할 수 없는 모든 게이트는 고정된 허용 목록(예: `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`)을 사용합니다. 정책은 다음과 같습니다.

**근본 원인을 수정하세요. 위반 사항이 이미 존재하고 동일한 PR 에서 수정할 수 없는 경우에만 허용 목록을 사용하세요.**

허용 목록에 항목을 추가하는 경우:

1. 이유와 함께 설명을 포함하세요.
2. 추적 문제를 참조하세요(예: `// #3498 — Phase 2 feature, not yet implemented`).
3. 위반을 수정하는 동일한 PR 에서 항목을 제거합니다. — 더 이상 활성 위반을 억제하지 않는 오래된 항목은 그 자체로 결함입니다(6A.3 오래된 시행은 일단 구현되면 고아 허용 목록 항목에 대한 게이트를 실패하게 됩니다).

하다** ~ 아니다** 테스트를 더 빠르게 통과하려면 허용 목록 항목을 추가하세요. 허용 목록이 늘어나는 녹색 게이트는 품질에 대한 잘못된 인식입니다.

### PR 의 게이트가 실패하는 경우

1. **게이트 출력을 주의 깊게 읽으십시오.** — 어떤 파일이나 기호가 규칙을 위반했는지 정확하게 알려줍니다.
2. **위반 사항을 수정하세요.** 대부분의 — 는 코드가 정확하자마자 통과하는 결정론적 파일 시스템 검사입니다.
3. **위반사항이 이미 존재하는 경우** (즉, 소개하지 않았지만 이제 게이트에서 다룹니다.): 근거 설명과 추적 문제가 포함된 허용 목록 항목을 추가합니다.
4. **게이트가 래칫인 경우** (적용 범위, ESLint 경고, 중복, 복잡성): 변경으로 인해 측정항목이 더 나빠졌습니다. 근본적인 문제를 해결하거나, 변경이 의도적이며 메트릭 성능 저하가 허용되는 경우 `npm run quality:ratchet -- --update` (드물게) 실행합니다. — 하지만 PR 설명에 그 이유를 문서화하세요.
5. **자문 게이트** (`continue-on-error: true`)는 정보용 — 이며 병합을 차단하지 않지만 CI 요약에 나타납니다. 어쨌든 문제를 해결하세요.

---

## 새 게이트 추가하기

1. `scripts/check/check-<name>.mjs`(또는 `.ts`)를 생성합니다. 정책 게이트는 0/1로 종료됩니다.
   래칫 방식의 게이트는 `collect-metrics.mjs`를 통해 `quality-metrics.json`에 지표를 출력합니다.
2. `package.json`에 `"check:<name>": "node scripts/check/check-<name>.mjs"`를 추가합니다.
3. `.github/workflows/ci.yml`의 적절한 작업 아래에 연결합니다
   (정책 → `lint` 또는 `docs-sync-strict`, 래칫 → `quality-gate`).
4. 허용 목록이 있는 경우 오래된 항목이 자동으로 감지되도록
   `scripts/check/lib/allowlist.mjs`의 `reportStaleEntries()`를 적용합니다.
5. 게이트의 감지 로직을 다루는 테스트를 `tests/unit/build/`에 작성합니다.
6. 이 문서를 업데이트합니다(관련 작업 표에 행을 추가합니다).

---

## 에이전트 도구: LSP-in-the-loop(선택 사항)

CI 게이트 외에도 OmniRoute는 **선택 사항**인 `agent-lsp` 스캐폴드
(프로젝트 수준의 `.mcp.json`, 7단계 작업 15)를 제공합니다. `.mcp.json`을 생성하여
코딩 에이전트에 TypeScript 언어 서버를 노출하면, 에이전트가 코드를 작성하기 **전에** 심볼과
진단을 확인할 수 있습니다. 이는 `typecheck:core`를 보완하는 사전 컴파일 방식으로,
"존재하지 않는 심볼을 지어내는" 오류를 원천적으로 줄여 줍니다. 의도적으로 자동 로드되지 않으며
(MCP↔LSP 브리지는 직접 선택하고 검증해야 함), 잘못된 항목이 있더라도 연결 오류만 기록될 뿐
세션이 중단되지는 않습니다.

---

## 합리화 백로그 (ROI 검토 — 9단계 3차 웨이브)

이 목록은 2026-06-17에 `ci.yml`과 대조하여 정리되었습니다 (이전 버전에는
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`가 누락되어 있었습니다). 대조된 집합을
ROI 관점에서 검토한 결과 다음과 같은 합리화 후보를 식별했습니다. **병합은 기계적인 CI
변경이며, 전환/삭제는 운영자에게 유보된 정책 결정입니다.** 아래 항목은 아직 적용되지
않았습니다.

**위에서 문서화되지 않은 항목** (권고 사항, 낮은 신호): `docs-lint` 작업
(markdownlint + Vale, 작업 전체에 `continue-on-error` 적용)과 독립 실행형 스캐너 워크플로
`semgrep.yml` / `codeql.yml` / `scorecard.yml`입니다. `semgrepFindings: 0`은
`quality-baseline.json`에 있지만 `ci.yml`의 차단 래칫에는 연결되어 있지 않습니다 — 이
지표는 현재 고립되어 있습니다.

### 병합 / 중복 제거 (기계적, 위험도 낮음)

각 후보는 2026-06-17에 실제 게이트 상태를 기준으로 검증되었습니다(신뢰하되 검증).
몇 가지 "명백한" 병합은 부채를 숨기고 있는 것으로 드러났으며 **깔끔한 대체 적용이
아닙니다.**

- **`check:docs-sync`가 두 번 실행됨** — `lint` 작업에서 독립적으로 실행되고, 다시 `check:docs-all` 내부(`docs-sync-strict`)와 husky 사전 커밋 훅에서 실행됩니다. ✅ **완료** — 독립적인 `lint` 호출을 제거했습니다.
- **CVE 스캔** — ❌ **깔끔한 병합이 아닙니다.** `audit:deps`는 높은 수준 및 치명적인 권고를 차단하며(비-PR 실행 및 종속성 매니페스트를 변경하는 풀 리퀘스트에서) 다섯 개의 모든 잠금 파일에 걸쳐 불완전한 감사를 차단합니다. `check:vuln-ratchet` (osv)은 체크인된 기준선과 비교한 _회귀_에서 실패하고, 필요한 경우 측정값 누락을 거부합니다. 고정된 npm 심각도 임계값, 독립적인 패키지 감사 증빙, OSV 기준선 검사를 모두 유지하려면 둘 다 유지하십시오.

### 종속성 권고 예외

`config/quality/dependency-audit-exceptions.json`에는 수정 사항을 적용할 수 없는 동안
`audit:deps` 및 `check:vuln-ratchet`이 제외하는 권고가 저장됩니다
(`scripts/lib/dependency-audit-exceptions.mjs`).
각 항목은 특정 버전 미만의 패키지 하나, 해당 항목이 적용되는 GHSA ID, 해당 패키지를
필요로 할 수 있는 허용된 개발 부모, `expiresAt`, 추적 이슈 및 사유를 지정합니다. 항목은
다음 조건을 모두 만족하는 동안에만 적용됩니다.

- 해당 잠금 파일에서 수정 버전 미만인 패키지의 모든 사본이 `dev: true`이고 나열된 개발 부모에 의해서만 필요해야 합니다(프로덕션 경로가 있으면 게이트가 실패함).
- 권고가 나열되어 있고 치명적이지 않아야 합니다(새 권고 또는 치명적 권고는 여전히 차단함).
- 만료되지 않았으며, `retireWhenLatest`의 최신 릴리스가 아직 수정된 메이저 버전에 의존하지 않아야 합니다.

항목을 추가하거나 연장하는 것은 소유자의 결정입니다. 현재 항목: 8.0.0 미만의
`tar` (#21921).

- **순환 감지** — ✅ **완료** (#15159 G-01/G-02). 여기의 기존 텍스트는 `check:cycles`를 "녹색의 엄선된" 게이트라고 부르며, `check:circular-deps` (dpdm)가 91개의 순환을 보고했기 때문에 차단 상태로 유지해야 한다고 정당화했습니다. 해당 녹색 상태는 **거짓 녹색**이었습니다. `check:cycles`는 5개 하위 디렉터리(450개 파일)만 스캔하고 정적 `import|export … from`만 매칭했으며, 모든 `@/` 및 `@omniroute/open-sse/` 지정자를 제거했기 때문에 저장소를 지배하는 동적 import + 별칭 순환을 발견할 수 없었습니다. 수정됨: 이제 게이트는 `src` + `open-sse`(5023개 파일)를 순회하고 TypeScript AST에서 지정자를 수집하므로 `import("…")`는 집계하고 타입 위치의 `typeof import("…")`는 집계하지 않으며, tsconfig `paths`를 해석합니다. 순환은 0이 아니라 **14개**를 찾습니다. 기존 순환 14개는 게이트 PR에서 수정할 수 없으므로 `check:cycles`는 이제 **래칫**입니다(`--ratchet`, `quality-baseline.json`의 `metrics.cycles.value = 14` 상한, `direction: down`) — _회귀_를 차단하며 개수는 감소하기만 할 수 있습니다. CI는 `npm run check:cycles:ratchet`을 실행합니다. 소진 작업은 **A-01**과 함께 진행됩니다. `check:circular-deps` (dpdm)는 더 폭넓은 2차 의견으로 권고 상태를 유지합니다.
- **복잡도** — ✅ **완료** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): 하나의 ESLint 순회에서 ruleId별로 집계하므로 순환 복잡도와 max-lines 및 인지 복잡도 기준선이 서로 독립적으로 유지됩니다. 개별 `check:complexity` / `check:cognitive-complexity`는 로컬 `--update`용으로 유지됩니다.
- **`/api` 환각 방지** — ✅ **완료** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`의 FS 목록을 한 번 생성하며, openapi-routes와 docs-symbols는 계속 독립적으로 보고합니다. 개별 항목은 로컬 실행용으로 유지됩니다.
- **`check:node-runtime`이 11개 작업에서 실행됨** — ⚠️ **ROI가 낮음.** 각각 별도의 러너이며 검사는 1초 미만입니다. 작업별 저비용 보호 장치를 잃는 대가로 총 절약 시간은 약 10초에 불과합니다. 변경 작업을 수행할 가치가 없습니다.
- **CI lint의 `typecheck:noimplicit:core`** — ✅ **lint 작업에서 제거됨** (권고 상태의 `continue-on-error`였음). 차단되는 타입 표면은 `typecheck:core` + `check:type-coverage`입니다. 로컬 스크립트는 유지됩니다.

### 전환 / 결정 (운영자 정책)

- `check:openapi-security-tiers` (권고) — ❌ **깔끔하게 전환할 수 없습니다.** 종료 코드는 0이지만 `LOCAL_ONLY_API_PREFIXES` 아래의 여러 `traffic-inspector` 라우트에 `x-loopback-only: true` 주석이 없다고 경고합니다. 이를 강제하려면 먼저 `openapi.yaml`에 해당 주석을 추가해야 합니다.
- `typecheck:noimplicit:core` (권고) — 차단되는 `check:type-coverage` 래칫으로 대부분 대체됩니다. 래칫으로 전환하거나 중복되는 두 번째 `tsc` 패스를 삭제하십시오.
- `test:vitest:ui` (현재 **차단 상태**) — 기존 실패는 `vitest.config.ts`에서 `// #8618` 추적 주석과 함께 명시적으로 제외되어 있으며, 새로운 실패는 작업을 실패시킵니다.
- `check:secrets` (gitleaks, 문서화된 오탐 3건에서 동결된 차단 래칫) — 3건을 허용 목록에 추가하여 0건에 도달하게 하거나 권고 상태로 낮추십시오. GitHub 기본 시크릿 스캔 및 `check:public-creds`와 중복됩니다.
- `check:pr-evidence` (차단 상태, PR 본문 문구를 grep함) — 오탐 위험이 높습니다. 삭제하면 Hard Rule #18 적용이 약화되므로, 이는 실제 정책 결정이 필요합니다.
- `semgrep` (권고 상태의 독립 실행형) — OWASP 패밀리에 대해 CodeQL과 중복됩니다. 기준선을 래칫에 연결하거나 삭제하십시오.

## 관련 문서

- 공급망(출처, SBOM, Trivy, 스코어카드): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — 키 세트 패리티 게이트

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, 작업 `i18n-ui-coverage`). 모든 `src/i18n/messages/<locale>.json` 의 리프 키 세트를 `en.json` 와 비교하고 키가 추가된 시점에 관계없이 리프가 없거나 추가된 리프에서는 실패합니다. `__MISSING__:` 자리 표시자는 존재하는 것으로 간주됩니다(그 내용은 비율 게이트의 업무입니다). 이는 두 개의 diff-based/percentage 게이트를 완전히 보완한 것입니다. `check-ui-keys-coverage` 로케일당 80% 플로어를 적용하고( ~ 13,000개 중 43개의 부재 키는 여전히 99.7%를 읽음) `check-new-key-coverage` PR 가 `en.json` 에 추가한 키만 판단합니다. 로케일 배치는 분기가 잘린 날의 `en.json` 에서 생성되고 베이스가 키를 계속 추가하는 동안 며칠 동안 변환됩니다. 배치 PR 키 자체를 추가하지 않으므로 배치 1(#13044)이 9개 로케일에서 43개의 키가 부족하고 배치 2(#13660)가 8개(2026-09-15)에서 10개의 키가 부족할 때 두 형제 모두 침묵을 지켰습니다. `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` 로 빨간색을 수정합니다. `extra` 리프는 소스가 그것을 떨어뜨렸다는 것을 의미합니다. — `sync-ui-keys` 그것을 떨어뜨렸습니다(`--prune-extra`, 기본값). `--warn` 실패 없이 보고합니다. `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`)에 대해 동일한 비교를 실행합니다. 두 단계 모두 작업 `i18n-ui-coverage` 에 있습니다. 절대 검사는 릴리스 모드에만 해당됩니다. PR 기능은 `SKIP reason=pr-mode` 확인하고 수정 사항은 릴리스 새로 고침 또는 번역 웨이브에서 실행되며 PR 기능에서는 실행되지 않습니다. 로케일 카탈로그를 변경하는 PR 는 대신 병합 기반에 대해 각각을 판단합니다(작업 `i18n-ui-coverage` 아래의 "두 가지 모드" 참조).

#### `check-new-key-coverage` — 새 키 i18n 게이트

`check-ui-value-drift` 의 형제. 그것은 영어 값을 포착합니다.** 다시 쓴** 번역은 남겨졌지만; 이건 영어 키를 잡아요.** 추가됨** 일부 로케일에서는 수신되지 않았습니다.

`check-ui-keys-coverage` 이 클래스를 볼 수 없습니다. 로케일별로 바닥 백분율을 적용하고 ~ 13,000개 중 11개의 키가 없으면 적용 범위가 99.9%로 유지됩니다. 언어당 백분율은 "이 기능은 번역되지 않은 상태로 배송됨"을 표현할 수 없습니다. — 전체 기능은 텍스트 없이 새 로케일에 제공될 수 있으며 숫자를 절대 이동할 수 없습니다.

인코딩된 사건: 오케스트레이션 캔버스의 3단계에서는 당시 존재했던 42개 로케일에 걸쳐 11개의 키를 번역했습니다. 몇 시간 후 EU 언어 배치(#13044)는 저장소를 51개 로케일로 가져갔고 9명의 신규 사용자(`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`)는 이를 받지 못했습니다. `deepMergeFallback` 키가 없는 것을 영어로 대체하므로 실패 모드는 공백 UI — real이 아닌 번역되지 않은 UI 이었으며 구성에 따라 침묵했습니다.

그 형제처럼** 차이점 인식** , 병합 기반의 영어를 작업 트리와 비교하므로 기존 간격은 동결된 상태로 유지되며 게이트를 켜기 위해 마이그레이션이 필요하지 않습니다.

**`__MISSING__:<english>` 마커는 이를 만족하지 않습니다(2026-09-17 이후).** 2026년 9월 16일의 8개 기능 PRs 61개의 키를 추가하고 번역하는 대신 65개의 로케일 모두에 마커를 스탬프할 때까지 런타임은 영어 — 수정하기 위해 문서화된 지연 — 였습니다. 이 게이트는 모든 키를 허용하고 아무것도 PRs 를 차단하지 않았으며 차단 실제 번역 비율 게이트는 모든 사람을 위한 릴리스 팁에서 실패했습니다(pt-BR 3.2% > 2.5% + 0.5). 이제 마커는 번역이 없는 것으로 판단됩니다. 2026년 11월 13일 이후에만 릴리스 모드: PR 기능은 `SKIP reason=pr-mode` 확인하고 릴리스 PR (`BASE_REF=origin/main`)에서는 게이트가 사이클에 추가된 모든 키를 판단합니다. 릴리스 새로 고침 또는 `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` 사용한 변환 웨이브 또는 `npm run i18n:translate-new-keys` 과 병렬로 모든 로케일의 빨간색을 수정합니다(`scripts/i18n/translate-new-keys.sh`, 분리 안전, `OMNIROUTE_TRANSLATION_*` env 없이 시작을 거부함). 영어로 유지되어야 하는 키(고정된 product/engine/flag 이름)는 `scripts/i18n/untranslatable-keys.json` 에 속하며 결코 마커 뒤에 속하지 않습니다. `vi` 마커를 완전히 금지합니다(`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — 주차 테스트 게이트

`vitest.config.ts` 의 `exclude` 목록에 있는 파일은 실행되지 않는 테스트이며 트리를 읽는 사람에게는 적용되는 것처럼 보입니다. `// #8618 — pre-existing failure; remove this exclusion when fixed` 댓글 뒤에는 62개의 파일이 축적되어 있습니다. 문제 #8618 2026년 8월 11일에 종료되었으며 추적한 목록은 45개 항목에서 62개 항목으로 늘어났으며 각각의 새로운 항목은 죽은 문제를 가리키는 주석을 상속했습니다. 최종적으로 파일별로 목록을 측정했을 때(#13204),** 62개 중 51개가 소스 변경 없이 현재 트리에 대해 전달되었습니다.** .

게이트에는 (a) 추적 문제의 이름을 지정하고 (b) 측정된 상태와 함께 `config/quality/vitest-exclusions.json` 에 표시하기 위해 실제 파일로 확인되는 모든 제외가 필요하므로 하나를 추가하는 것은 60개 항목 배열에서 한 줄을 더 추가하는 것이 아니라 전용 파일에서 검토 가능한 diff입니다. ~ 10분의 비용이 들고 정기적인 작업에 속하는 제외된 테스트 — 의도적으로 다시 실행하지 않습니다. 재고는 각각이 마지막으로 측정된 시기를 기록합니다.
